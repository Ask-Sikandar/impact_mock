"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jest_cucumber_1 = require("jest-cucumber");
(0, jest_cucumber_1.setJestCucumberConfiguration)({
    runner: {
        describe: global.describe,
        test: global.test,
    },
});
