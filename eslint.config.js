// https://docs.expo.dev/guides/using-eslint/
const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

module.exports = defineConfig([
  globalIgnores(['dist/*', '.expo/*']),
  expoConfig,
  eslintPluginPrettierRecommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: __dirname } },
    rules: {
      // Needs type information, which the Expo config doesn't use: catches failures nobody would see.
      '@typescript-eslint/no-floating-promises': 'error',
    },
  },
  { files: ['src/**/*.test.ts'], rules: { '@typescript-eslint/no-require-imports': 'off' } },
]);
