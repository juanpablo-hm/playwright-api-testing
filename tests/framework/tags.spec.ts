import { test } from '../../utils/fixtures'
import { expect } from '../../utils/custom-expect'

test('GET Test Tags', async ({ api }) => {
    const response = await api
        .path('/tags')
        .getRequest(200)
    expect(response.tags[0]).shouldEqual("Test")
    expect(response.tags.length).shouldBeLessThanOrEqual(10)
})
