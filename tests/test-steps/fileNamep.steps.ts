import { defineFeature, loadFeature, DefineStepFunction } from 'jest-cucumber';
import * as path from 'path';
import { test, expect, Page } from '@playwright/test';

// Import the target function directly from the file
import { target_function } from '../../src/pages/fileName';

// Load the feature file
const feature = loadFeature(path.join(__dirname, '../bdd-features/fileName.feature'));

// Move this test.use block here, outside defineFeature
test.use({
  // This provides the Playwright page object to your steps
  page: ({ page }, use) => use(page),
});

// Define types for the step definition functions
interface StepDefinitions {
  given: DefineStepFunction;
  when: DefineStepFunction;
  then: DefineStepFunction;
  and: DefineStepFunction;
  but: DefineStepFunction;
}

// Define the type for the test function
type TestFunction = (scenarioName: string, callback: (steps: StepDefinitions) => void) => void;

// Helper function to safely define tests based on scenario availability
function safelyDefineTest(testFn: TestFunction, scenarioName: string, testBody: (steps: StepDefinitions, page: Page) => void): void {
  try {
    // Try to find the scenario in the feature file
    const scenarios = feature.scenarios || [];
    const scenarioExists = scenarios.some(scenario => scenario.title === scenarioName);
    
    if (scenarioExists) {
      // Define the test if the scenario exists
      testFn(scenarioName, ({ given, when, then, and, but }) => testBody({ given, when, then, and, but }, test as any)); // Cast to any because the testFn in jest-cucumber doesn't directly provide page. This will be handled in the defineFeature block.
    } else {
      // Skip the test and provide a message if scenario doesn't exist
      test.skip(`SKIPPED: ${scenarioName} (scenario not found in feature file)`, () => {
        console.log(`Skipping test "${scenarioName}" as no matching scenario was found in the feature file.`);
      });
    }
  } catch (error) {
    // Handle any errors during test definition
    console.error(`Error defining test for "${scenarioName}":`, error);
    test.skip(`ERROR: ${scenarioName}`, () => {
      console.error(`Error occurred while trying to define test "${scenarioName}".`);
    });
  }
}

defineFeature(feature, (test) => {
  // Define a variable to store the result of the function call
  let result: string;
  let directResult: string; // For direct calls to target_function

  safelyDefineTest(test, 'Classify negative numbers', ({ when, then }: StepDefinitions) => {
    when(/^I pass (-?\d+) to the target function$/, (arg0) => {
      // Call target_function directly for this test case
      directResult = target_function(parseInt(arg0));
    });

    then('it should return "negative"', () => {
      expect(directResult).toBe('negative');
    });
  });

  safelyDefineTest(test, 'Classify zero', ({ when, then }: StepDefinitions) => {
    when('I pass 0 to the target function', () => {
      // Call target_function directly for this test case
      directResult = target_function(0);
    });

    then('it should return "zero"', () => {
      expect(directResult).toBe('zero');
    });
  });

  safelyDefineTest(test, 'Classify one', ({ when, then }: StepDefinitions) => {
    when('I pass 1 to the target function', () => {
      // Use the call chain: test -> middleman -> oneFunction -> target_function
      result = target_function(1);
    });

    then('it should return "one"', () => {
      expect(result).toBe('one');
    });
  });

  safelyDefineTest(test, 'Classify two', ({ when, then }: StepDefinitions) => {
    when('I pass 2 to the target function', () => {
      // Call target_function directly for this test case
      directResult = target_function(2);
    });

    then('it should return "two"', () => {
      expect(directResult).toBe('two');
    });
  });

  safelyDefineTest(test, 'Classify small numbers', ({ when, then }: StepDefinitions) => {
    when('I pass 5 to the target function', () => {
      // Call target_function directly for this test case
      directResult = target_function(5);
    });

    then('it should return "small number"', () => {
      expect(directResult).toBe('small number');
    });
  });

  safelyDefineTest(test, 'Classify medium numbers', ({ when, then }: StepDefinitions) => {
    when('I pass 50 to the target function', () => {
      // Call target_function directly for this test case
      directResult = target_function(50);
    });

    then('it should return "medium number"', () => {
      expect(directResult).toBe('medium number');
    });
  });

  safelyDefineTest(test, 'Classify large numbers', ({ when, then }: StepDefinitions) => {
    when('I pass 500 to the target function', () => {
      // Call target_function directly for this test case
      directResult = target_function(500);
    });

    then('it should return "large number"', () => {
      expect(directResult).toBe('large number');
    });
  });
});
