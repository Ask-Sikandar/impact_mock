module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: [
    "**/tests/test-steps/auth_*.steps.ts"
  ],
  transform: {
    '^.+\.ts$': 'ts-jest',
  },
  // Enable code coverage collection
  collectCoverage: true,
  // Specify the directory where coverage reports will be outputted
  coverageDirectory: "coverage",
  // Optional: Specify coverage reporters (e.g., text, lcov, json)
  coverageReporters: ["text", "lcov", "json"],
  setupFilesAfterEnv: ["./jest.setup.ts"],
}; 