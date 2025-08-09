"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const fileName_1 = require("../../src/pages/fileName");
test_1.test.describe('Target Function Classification', () => {
    (0, test_1.test)('should classify negative numbers correctly', (_a) => __awaiter(void 0, [_a], void 0, function* ({}) {
        const result = (0, fileName_1.target_function)(-5);
        (0, test_1.expect)(result).toBe('negative');
    }));
    (0, test_1.test)('should classify zero correctly', (_a) => __awaiter(void 0, [_a], void 0, function* ({}) {
        const result = (0, fileName_1.target_function)(0);
        (0, test_1.expect)(result).toBe('zero');
    }));
    (0, test_1.test)('should classify one correctly', (_a) => __awaiter(void 0, [_a], void 0, function* ({}) {
        const result = (0, fileName_1.target_function)(1);
        (0, test_1.expect)(result).toBe('one');
    }));
    (0, test_1.test)('should classify two correctly', (_a) => __awaiter(void 0, [_a], void 0, function* ({}) {
        const result = (0, fileName_1.target_function)(2);
        (0, test_1.expect)(result).toBe('two');
    }));
    (0, test_1.test)('should classify small numbers correctly', (_a) => __awaiter(void 0, [_a], void 0, function* ({}) {
        const result = (0, fileName_1.target_function)(5);
        (0, test_1.expect)(result).toBe('small number');
    }));
    (0, test_1.test)('should classify medium numbers correctly', (_a) => __awaiter(void 0, [_a], void 0, function* ({}) {
        const result = (0, fileName_1.target_function)(50);
        (0, test_1.expect)(result).toBe('medium number');
    }));
    (0, test_1.test)('should classify large numbers correctly', (_a) => __awaiter(void 0, [_a], void 0, function* ({}) {
        const result = (0, fileName_1.target_function)(500);
        (0, test_1.expect)(result).toBe('large number');
    }));
});
