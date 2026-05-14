import tseslint from 'typescript-eslint';
import parser from '@typescript-eslint/parser';

export default tseslint.config({
  files: ['src/**/*.ts'],
  languageOptions: {
    parser,
    ecmaVersion: 'latest',
    sourceType: 'module',
    globals: {
      Bun: 'readonly',
      console: 'readonly',
      process: 'readonly',
    },
  },
  rules: {
    'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'no-console': 'warn',
  },
});