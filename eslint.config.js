import js from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tailwindcss from 'eslint-plugin-tailwindcss'
import { defineConfig } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  { ignores: ['dist', 'eslint.config.js'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-refresh': reactRefresh,
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn'],
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
  reactHooks.configs.flat.recommended,
  eslintConfigPrettier,
  {
    plugins: {
      tailwindcss: tailwindcss,
    },
    rules: {
      'tailwindcss/no-custom-classname': [
        'warn',
        {
          config: './tailwind.config.js',
          callees: ['classnames', 'clsx', 'cn'],
          whitelist: [
            'bg-primary',
            'text-primary',
            'border-primary',
            'bg-error',
            'text-error',
            'border-error',
          ],
        },
      ],
    },
  },
])
