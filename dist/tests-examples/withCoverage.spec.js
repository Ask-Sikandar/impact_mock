"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// file: tests/target_function.test.ts
const vitest_1 = require("vitest");
const fileName_1 = require("../src/pages/fileName");
(0, vitest_1.describe)('target_function', () => {
    (0, vitest_1.it)('classifies negative numbers', () => {
        (0, vitest_1.expect)((0, fileName_1.target_function)(-5)).toBe('negative');
    });
    (0, vitest_1.it)('classifies zero', () => {
        (0, vitest_1.expect)((0, fileName_1.target_function)(0)).toBe('zero');
    });
    (0, vitest_1.it)('classifies one', () => {
        (0, vitest_1.expect)((0, fileName_1.target_function)(1)).toBe('one');
    });
    (0, vitest_1.it)('classifies two', () => {
        (0, vitest_1.expect)((0, fileName_1.target_function)(2)).toBe('two');
    });
    (0, vitest_1.it)('classifies small numbers', () => {
        (0, vitest_1.expect)((0, fileName_1.target_function)(5)).toBe('small number');
    });
    (0, vitest_1.it)('classifies medium numbers', () => {
        (0, vitest_1.expect)((0, fileName_1.target_function)(50)).toBe('medium number');
    });
    (0, vitest_1.it)('classifies large numbers', () => {
        (0, vitest_1.expect)((0, fileName_1.target_function)(500)).toBe('large number');
    });
});
