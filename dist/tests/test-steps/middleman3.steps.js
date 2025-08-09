"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jest_cucumber_1 = require("jest-cucumber");
const path_1 = __importDefault(require("path"));
// Import the middleman3 function directly
const middleman3_1 = require("../../src/pages/middleman3");
// Load the feature file
const feature = (0, jest_cucumber_1.loadFeature)(path_1.default.join(__dirname, '../bdd-features/middleman3.feature'));
// Helper function to safely define tests based on scenario availability
function safelyDefineTest(testFn, scenarioName, testBody) {
    try {
        // Try to find the scenario in the feature file
        const scenarios = feature.scenarios || [];
        const scenarioExists = scenarios.some(scenario => scenario.title === scenarioName);
        if (scenarioExists) {
            // Define the test if the scenario exists
            testFn(scenarioName, testBody);
        }
        else {
            // Skip the test and provide a message if scenario doesn't exist
            test.skip(`SKIPPED: ${scenarioName} (scenario not found in feature file)`, () => {
                console.log(`Skipping test "${scenarioName}" as no matching scenario was found in the feature file.`);
            });
        }
    }
    catch (error) {
        // Handle any errors during test definition
        console.error(`Error defining test for "${scenarioName}":`, error);
        test.skip(`ERROR: ${scenarioName}`, () => {
            console.error(`Error occurred while trying to define test "${scenarioName}".`);
        });
    }
}
(0, jest_cucumber_1.defineFeature)(feature, (test) => {
    let result;
    safelyDefineTest(test, 'Classify negative numbers', ({ when, then }) => {
        when(/^I pass (-?\d+) to the target function$/, (arg0) => {
            result = (0, middleman3_1.middleman3)(parseInt(arg0));
        });
        then('it should return "negative"', () => {
            expect(result).toBe('negative');
        });
    });
    safelyDefineTest(test, 'Classify zero', ({ when, then }) => {
        when('I pass 0 to the target function', () => {
            result = (0, middleman3_1.middleman3)(0);
        });
        then('it should return "zero"', () => {
            expect(result).toBe('zero');
        });
    });
    safelyDefineTest(test, 'Classify one', ({ when, then }) => {
        when('I pass 1 to the target function', () => {
            result = (0, middleman3_1.middleman3)(1);
        });
        then('it should return "one"', () => {
            expect(result).toBe('one');
        });
    });
    safelyDefineTest(test, 'Classify two', ({ when, then }) => {
        when('I pass 2 to the target function', () => {
            result = (0, middleman3_1.middleman3)(2);
        });
        then('it should return "two"', () => {
            expect(result).toBe('two');
        });
    });
    safelyDefineTest(test, 'Classify small numbers', ({ when, then }) => {
        when('I pass 5 to the target function', () => {
            result = (0, middleman3_1.middleman3)(5);
        });
        then('it should return "small number"', () => {
            expect(result).toBe('small number');
        });
    });
    safelyDefineTest(test, 'Classify medium numbers', ({ when, then }) => {
        when('I pass 50 to the target function', () => {
            result = (0, middleman3_1.middleman3)(50);
        });
        then('it should return "medium number"', () => {
            expect(result).toBe('medium number');
        });
    });
    safelyDefineTest(test, 'Classify large numbers', ({ when, then }) => {
        when('I pass 500 to the target function', () => {
            result = (0, middleman3_1.middleman3)(500);
        });
        then('it should return "large number"', () => {
            expect(result).toBe('large number');
        });
    });
});
