const processENV = process.env.TEST_ENV
const env = processENV || 'default'
console.log('Test Environment is: ' + env)

const config = {
    apiUrl: 'https://conduit-api.bondaracademy.com/api',
    userEmail: 'jpqa@test.com',
    userPassword: 'Piano123'
}

if (env == 'qa') {
    config.userEmail = 'jpqa@qatest.com',
        config.userPassword = 'PianoQA'
}

if (env == 'prod') {
    config.userEmail = 'jpqa@production.com',
        config.userPassword = 'PianoProduction'
}

export { config }