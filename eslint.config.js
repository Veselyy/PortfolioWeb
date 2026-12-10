import reactConfig from 'vesely-dev-config/eslint/react';
import importX from 'eslint-plugin-import-x';

export default [
  ...reactConfig,
  {
    // Node also resolves packages from node_modules in parent folders, so an import missing from
    // package.json can work locally and then fail on Netlify / CI. Catch it here instead.
    plugins: { 'import-x': importX },
    rules: { 'import-x/no-extraneous-dependencies': 'error' },
  },
  {
    // Vendored shadcn/ui components export their cva variants next to the component.
    files: ['src/components/ui/**/*.tsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    // Playwright fixtures hand a value to the test by calling `use(value)`. The React rule
    // matches on the name alone, so it reads that as a hook called outside a component.
    // Nothing under test/e2e is React.
    files: ['test/e2e/**/*.ts'],
    rules: { 'react-hooks/rules-of-hooks': 'off' },
  },
];
