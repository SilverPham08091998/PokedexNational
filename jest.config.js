module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.(ts|tsx|js|jsx)$': ['babel-jest', { configFile: './babel.config.js' }],
  },
  testMatch: ['**/__tests__/**/*.test.ts', '**/__tests__/**/*.test.tsx'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  transformIgnorePatterns: [
    'node_modules/(?!(' +
      'react-native' +
      '|@react-native(-community)?' +
      '|expo(nent)?' +
      '|@expo(nent)?/.*' +
      '|@gorhom/.*' +
      ')/)',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@domain$': '<rootDir>/src/domain',
    '^@domain/(.*)$': '<rootDir>/src/domain/$1',
    '^@application$': '<rootDir>/src/application',
    '^@application/(.*)$': '<rootDir>/src/application/$1',
    '^@infrastructure$': '<rootDir>/src/infrastructure',
    '^@infrastructure/(.*)$': '<rootDir>/src/infrastructure/$1',
    '^@presentation$': '<rootDir>/src/presentation',
    '^@presentation/(.*)$': '<rootDir>/src/presentation/$1',
    '^@redux$': '<rootDir>/src/redux',
    '^@redux/(.*)$': '<rootDir>/src/redux/$1',
    '^@commons$': '<rootDir>/src/commons',
    '^@commons/(.*)$': '<rootDir>/src/commons/$1',
    '^@config$': '<rootDir>/src/config',
    '^@config/(.*)$': '<rootDir>/src/config/$1',
    '^@utils$': '<rootDir>/src/utils',
    '^@utils/(.*)$': '<rootDir>/src/utils/$1',
    '^@lib$': '<rootDir>/src/lib',
    '^@lib/(.*)$': '<rootDir>/src/lib/$1',
    '^@di$': '<rootDir>/src/di',
    '^@di/(.*)$': '<rootDir>/src/di/$1',
    '^@assets$': '<rootDir>/src/assets',
    '^@assets/(.*)$': '<rootDir>/src/assets/$1',
    '^@locales$': '<rootDir>/src/locales',
    '^@locales/(.*)$': '<rootDir>/src/locales/$1',
    '\\.(png|jpg|jpeg|gif|svg)$': '<rootDir>/src/__mocks__/fileMock.js',
    '^react-native-mmkv$': '<rootDir>/src/__mocks__/react-native-mmkv.ts',
    '^react-native-reanimated$': '<rootDir>/src/__mocks__/react-native-reanimated.ts',
    '^react-native$': '<rootDir>/src/__mocks__/react-native.ts',
  },
  collectCoverageFrom: [
    'src/redux/pokemon/actions.ts',
    'src/redux/pokemon/reducer.ts',
    'src/redux/auth/actions.ts',
    'src/redux/auth/reducer.ts',
    'src/redux/gameData/actions.ts',
    'src/redux/gameData/reducer.ts',
    'src/application/usecases/**/*.ts',
    'src/utils/validation.ts',
    'src/utils/responsive.ts',
    'src/commons/pokemonTypes.ts',
    'src/domain/entities/Region.ts',
    '!src/**/*.d.ts',
    '!src/**/index.ts',
  ],
  coverageThreshold: {
    global: {
      lines: 90,
      branches: 90,
      functions: 90,
      statements: 90,
    },
  },
  coverageReporters: ['text', 'lcov', 'html'],
};
