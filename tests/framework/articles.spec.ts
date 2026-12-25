import { test } from '../../utils/fixtures'
import { expect } from '@playwright/test'
import { APILogger } from '../../utils/logger'

let authToken: string

test.beforeAll('Get Token', async ({ api }) => {
    const tokenResponse = await api
        .path('/users/login')
        .body({ "user": { "email": "jpqa@test.com", "password": "Piano123" } })
        .postRequest(200)
    authToken = `Token ${tokenResponse.user.token}`
})

test('logger', () => {
    const logger = new APILogger
    const logger2 = new APILogger
    logger.logRequest('GET', 'https://test.com/api', {Authorization: 'token'}, {foo: 'bar'})
    logger.logResponse(200, {foo: 'bar'})
    logger2.logRequest('POST', 'https://test.com/api123', {Authorization: 'token'}, {foo: 'bars'})
    logger2.logResponse(204, {foo: 'bar'})
    const logs = logger.getRecentLogs()
    const logs2 = logger2.getRecentLogs()
    console.log(logs)
    console.log(logs2)
})

test('GET all Articles', async ({ api }) => {
    const response = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .getRequest(200)
    expect(response.articles.length).toBeLessThanOrEqual(10)
    expect(response.articlesCount).toEqual(10)
})

test('Create and Delete Article', async ({ api }) => {
    const createArticleResponse = await api
        .path('/articles')
        .headers({ Authorization: authToken })
        .body({ "article": { "title": "TestPostman TWO", "description": "Test Postman Description", "body": "Test psotman cool body", "tagList": ["cool"] } })
        .postRequest(201)
    expect(createArticleResponse.article.title).toEqual('TestPostman TWO')
    const slugId = createArticleResponse.article.slug

    const articlesResponse = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .headers({ Authorization: authToken })
        .getRequest(200)
    expect(articlesResponse.articles[0].title).toEqual('TestPostman TWO')

    await api
        .path(`/articles/${slugId}`)
        .headers({ Authorization: authToken })
        .deleteRequest(204)

    const articlesResponseTwo = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .headers({ Authorization: authToken })
        .getRequest(200)
    expect(articlesResponseTwo.articles[0].title).not.toEqual('TestPostman TWO')
})

test('Create Update and Delete Article', async ({ api }) => {
    const createArticleResponse = await api
        .path('/articles')
        .headers({ Authorization: authToken })
        .body({ "article": { "title": "TestPostman NEW API TWO", "description": "Test Postman Description", "body": "Test psotman cool body", "tagList": ["cool"] } })
        .postRequest(201)
    expect(createArticleResponse.article.title).toEqual('TestPostman NEW API TWO')
    const slugId = createArticleResponse.article.slug

    const updateArticleResponse = await api
        .path(`/articles/${slugId}`)
        .headers({ Authorization: authToken })
        .body({ "article": { "title": "Modified TestPostman NEW API TWO", "description": "Test Postman Description", "body": "Test psotman cool body", "tagList": ["cool"] } })
        .putRequest(200)
    expect(updateArticleResponse.article.title).toEqual('Modified TestPostman NEW API TWO')
    const newSlugId = updateArticleResponse.article.slug    

    const articlesResponse = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .headers({ Authorization: authToken })
        .getRequest(200)
    expect(articlesResponse.articles[0].title).toEqual('Modified TestPostman NEW API TWO')

    await api
        .path(`/articles/${newSlugId}`)
        .headers({ Authorization: authToken })
        .deleteRequest(204)

    const articlesResponseTwo = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .headers({ Authorization: authToken })
        .getRequest(200)
    expect(articlesResponseTwo.articles[0].title).not.toEqual('Modified TestPostman NEW API TWO')
})
