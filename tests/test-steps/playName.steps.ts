import { test, expect } from '@playwright/test';
import { target_function } from '../../src/pages/fileName';

test.describe('Target Function Classification', () => {
  test('should classify negative numbers correctly', async ({}) => {
    const result = target_function(-5);
    expect(result).toBe('negative');
  });

  test('should classify zero correctly', async ({}) => {
    const result = target_function(0);
    expect(result).toBe('zero');
  });

  test('should classify one correctly', async ({}) => {
    const result = target_function(1);
    expect(result).toBe('one');
  });

  test('should classify two correctly', async ({}) => {
    const result = target_function(2);
    expect(result).toBe('two');
  });

  test('should classify small numbers correctly', async ({}) => {
    const result = target_function(5);
    expect(result).toBe('small number');
  });

  test('should classify medium numbers correctly', async ({}) => {
    const result = target_function(50);
    expect(result).toBe('medium number');
  });

  test('should classify large numbers correctly', async ({}) => {
    const result = target_function(500);
    expect(result).toBe('large number');
  });
}); 