import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['node_modules', 'test-results', 'playwright-report'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
);
