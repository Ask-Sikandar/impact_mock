"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.target_function = target_function;
function target_function(input) {
    if (input < 0) {
        return 'negative';
    }
    if (input === 0) {
        return 'zero';
    }
    if (input === 1) {
        return 'one';
    }
    if (input === 2) {
        return 'two';
    }
    if (input < 10) {
        return 'small number';
    }
    if (input < 100) {
        return 'medium number';
    }
    return 'large number';
}
