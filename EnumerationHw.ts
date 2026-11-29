export {}

enum Environment {
    LOCAL,
    DEVELOPMENT,
    STAGING,
    PRODUCTION
}

function runTests(testEnvironment: Environment): void {
    console.log(`Environment in which the tests are running is ${Environment[testEnvironment]}`);
}

runTests(Environment.LOCAL)
runTests(Environment.DEVELOPMENT)
runTests(Environment.STAGING)
runTests(Environment.PRODUCTION)

/* Output: 
Environment in which the tests are running is LOCAL
Environment in which the tests are running is DEVELOPMENT
Environment in which the tests are running is STAGING
Environment in which the tests are running is PRODUCTION */