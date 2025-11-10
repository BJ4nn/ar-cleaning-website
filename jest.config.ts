import nextJest from "next/jest";

const createJestConfig = nextJest({ dir: "./" });

const config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^.+\\.module\\.(css|sass|scss)$": "<rootDir>/src/test/__mocks__/styleMock.js",
    "^.+\\.(css|sass|scss)$": "<rootDir>/src/test/__mocks__/styleMock.js",
    "^.+\\.(png|jpe?g|gif|webp|avif|svg)$": "<rootDir>/src/test/__mocks__/fileMock.js",
    "^@/(.*)$": "<rootDir>/$1",
  },
};

export default createJestConfig(config);
