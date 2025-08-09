// file: tests/target_function.test.ts
import { describe, it, expect } from 'vitest';
import { target_function } from '../src/pages/fileName';

describe('target_function', () => {
  it('classifies negative numbers', () => {
    expect(target_function(-5)).toBe('negative');
  });

  it('classifies zero', () => {
    expect(target_function(0)).toBe('zero');
  });

  it('classifies one', () => {
    expect(target_function(1)).toBe('one');
  });

  it('classifies two', () => {
    expect(target_function(2)).toBe('two');
  });

  it('classifies small numbers', () => {
    expect(target_function(5)).toBe('small number');
  });

  it('classifies medium numbers', () => {
    expect(target_function(50)).toBe('medium number');
  });

  it('classifies large numbers', () => {
    expect(target_function(500)).toBe('large number');
  });
});
