import { test } from '../../utils/fixtures'
import { expect } from '../../utils/custom-expect'

let authToken: string

test.beforeAll('Get Token', async ({ api, config }) => {
    const tokenResponse = await api
        .path('/users/login')
        .body({ "user": { "email": config.userEmail, "password": config.userPassword } })
        .postRequest(200)
    authToken = `Token ${tokenResponse.user.token}`
})

test('GET all Articles', async ({ api }) => {
    const response = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .getRequest(200)
    expect(response.articles.length).shouldBeLessThanOrEqual(10)
    expect(response.articlesCount).shouldEqual(10)
})

test('Create and Delete Article', async ({ api }) => {
    const createArticleResponse = await api
        .path('/articles')
        .headers({ Authorization: authToken })
        .body({ "article": { "title": "TestPostman TWO", "description": "Test Postman Description", "body": "Test psotman cool body", "tagList": ["cool"] } })
        .postRequest(201)
    expect(createArticleResponse.article.title).shouldEqual('TestPostman TWO')
    const slugId = createArticleResponse.article.slug

    const articlesResponse = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .headers({ Authorization: authToken })
        .getRequest(200)
    expect(articlesResponse.articles[0].title).shouldEqual('TestPostman TWO')

    await api
        .path(`/articles/${slugId}`)
        .headers({ Authorization: authToken })
        .deleteRequest(204)

    const articlesResponseTwo = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .headers({ Authorization: authToken })
        .getRequest(200)
    expect(articlesResponseTwo.articles[0].title).not.shouldEqual('TestPostman TWO')
})

test('Create Update and Delete Article', async ({ api }) => {
    const createArticleResponse = await api
        .path('/articles')
        .headers({ Authorization: authToken })
        .body({ "article": { "title": "TestPostman NEW API TWO", "description": "Test Postman Description", "body": "Test psotman cool body", "tagList": ["cool"] } })
        .postRequest(201)
    expect(createArticleResponse.article.title).shouldEqual('TestPostman NEW API TWO')
    const slugId = createArticleResponse.article.slug

    const updateArticleResponse = await api
        .path(`/articles/${slugId}`)
        .headers({ Authorization: authToken })
        .body({ "article": { "title": "Modified TestPostman NEW API TWO", "description": "Test Postman Description", "body": "Test psotman cool body", "tagList": ["cool"] } })
        .putRequest(200)
    expect(updateArticleResponse.article.title).shouldEqual('Modified TestPostman NEW API TWO')
    const newSlugId = updateArticleResponse.article.slug

    const articlesResponse = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .headers({ Authorization: authToken })
        .getRequest(200)
    expect(articlesResponse.articles[0].title).shouldEqual('Modified TestPostman NEW API TWO')

    await api
        .path(`/articles/${newSlugId}`)
        .headers({ Authorization: authToken })
        .deleteRequest(204)

    const articlesResponseTwo = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .headers({ Authorization: authToken })
        .getRequest(200)
    expect(articlesResponseTwo.articles[0].title).not.shouldEqual('Modified TestPostman NEW API TWO')
})
