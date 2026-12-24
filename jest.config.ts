/** @jest-config-loader ts-node */

import type { Config } from 'jest';

const config: Config = {
  verbose: true,
  preset: 'ts-jest',
  transform: {
    '^.+\\.(ts|tsx)?$': 'ts-jest',
  },
  testEnvironment: "jsdom",
  setupFiles: ['./test/setupFiles.ts'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': '<rootDir>/test/styleMock.ts',
    '\\.(jpg|jpeg|png|webp)$': '<rootDir>/test/imageMock.ts',
  },
};

export default config;