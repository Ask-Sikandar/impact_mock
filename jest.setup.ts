import { setJestCucumberConfiguration } from 'jest-cucumber';

setJestCucumberConfiguration({
  runner: {
    describe: global.describe,
    test: global.test,
  },
}); 