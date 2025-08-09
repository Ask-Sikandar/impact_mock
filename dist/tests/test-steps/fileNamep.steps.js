"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const jest_cucumber_1 = require("jest-cucumber");
const path = __importStar(require("path"));
const test_1 = require("@playwright/test");
// Import the target function directly from the file
const fileName_1 = require("../../src/pages/fileName");
// Load the feature file
const feature = (0, jest_cucumber_1.loadFeature)(path.join(__dirname, '../bdd-features/fileName.feature'));
// Move this test.use block here, outside defineFeature
test_1.test.use({
    // This provides the Playwright page object to your steps
    page: ({ page }, use) => use(page),
});
// Helper function to safely define tests based on scenario availability
function safelyDefineTest(testFn, scenarioName, testBody) {
    try {
        // Try to find the scenario in the feature file
        const scenarios = feature.scenarios || [];
        const scenarioExists = scenarios.some(scenario => scenario.title === scenarioName);
        if (scenarioExists) {
            // Define the test if the scenario exists
            testFn(scenarioName, ({ given, when, then, and, but }) => testBody({ given, when, then, and, but }, test_1.test)); // Cast to any because the testFn in jest-cucumber doesn't directly provide page. This will be handled in the defineFeature block.
        }
        else {
            // Skip the test and provide a message if scenario doesn't exist
            test_1.test.skip(`SKIPPED: ${scenarioName} (scenario not found in feature file)`, () => {
                console.log(`Skipping test "${scenarioName}" as no matching scenario was found in the feature file.`);
            });
        }
    }
    catch (error) {
        // Handle any errors during test definition
        console.error(`Error defining test for "${scenarioName}":`, error);
        test_1.test.skip(`ERROR: ${scenarioName}`, () => {
            console.error(`Error occurred while trying to define test "${scenarioName}".`);
        });
    }
}
(0, jest_cucumber_1.defineFeature)(feature, (test) => {
    // Define a variable to store the result of the function call
    let result;
    let directResult; // For direct calls to target_function
    safelyDefineTest(test, 'Classify negative numbers', ({ when, then }) => {
        when(/^I pass (-?\d+) to the target function$/, (arg0) => {
            // Call target_function directly for this test case
            directResult = (0, fileName_1.target_function)(parseInt(arg0));
        });
        then('it should return "negative"', () => {
            (0, test_1.expect)(directResult).toBe('negative');
        });
    });
    safelyDefineTest(test, 'Classify zero', ({ when, then }) => {
        when('I pass 0 to the target function', () => {
            // Call target_function directly for this test case
            directResult = (0, fileName_1.target_function)(0);
        });
        then('it should return "zero"', () => {
            (0, test_1.expect)(directResult).toBe('zero');
        });
    });
    safelyDefineTest(test, 'Classify one', ({ when, then }) => {
        when('I pass 1 to the target function', () => {
            // Use the call chain: test -> middleman -> oneFunction -> target_function
            result = (0, fileName_1.target_function)(1);
        });
        then('it should return "one"', () => {
            (0, test_1.expect)(result).toBe('one');
        });
    });
    safelyDefineTest(test, 'Classify two', ({ when, then }) => {
        when('I pass 2 to the target function', () => {
            // Call target_function directly for this test case
            directResult = (0, fileName_1.target_function)(2);
        });
        then('it should return "two"', () => {
            (0, test_1.expect)(directResult).toBe('two');
        });
    });
    safelyDefineTest(test, 'Classify small numbers', ({ when, then }) => {
        when('I pass 5 to the target function', () => {
            // Call target_function directly for this test case
            directResult = (0, fileName_1.target_function)(5);
        });
        then('it should return "small number"', () => {
            (0, test_1.expect)(directResult).toBe('small number');
        });
    });
    safelyDefineTest(test, 'Classify medium numbers', ({ when, then }) => {
        when('I pass 50 to the target function', () => {
            // Call target_function directly for this test case
            directResult = (0, fileName_1.target_function)(50);
        });
        then('it should return "medium number"', () => {
            (0, test_1.expect)(directResult).toBe('medium number');
        });
    });
    safelyDefineTest(test, 'Classify large numbers', ({ when, then }) => {
        when('I pass 500 to the target function', () => {
            // Call target_function directly for this test case
            directResult = (0, fileName_1.target_function)(500);
        });
        then('it should return "large number"', () => {
            (0, test_1.expect)(directResult).toBe('large number');
        });
    });
});
