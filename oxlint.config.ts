import { defineConfig } from 'oxlint'
import core from 'ultracite/oxlint/core'

// shadcn-cssinjs extends the React, Next.js, and Vitest presets too; Remix 3 components are not
// React, so only the core rules apply here.
export default defineConfig({
  extends: [core],
  ignorePatterns: [
    '.agents/**',
    '.claude/**',
    '.cursor/**',
    'app/ui/icons.tsx',
    'app/ui/site/audio.ts',
    'app/ui/site/haptics.ts',
    'app/ui/site/sounds.ts',
  ],
  rules: {
    // Remix style (see the remix skill): `let` for locals, function declarations for components
    // and helpers (hoisted, so use before definition is fine), one-line `if` returns.
    'prefer-const': 'off',
    'func-style': 'off',
    'no-use-before-define': 'off',
    curly: 'off',
    // `import { css, type Handle }` is the convention across app/ and the Remix docs.
    'import/consistent-type-specifier-style': 'off',
    // Key order is meaningful: css() declarations cascade in order, and component props, registry
    // items, and route maps follow their shadcn/Remix order.
    'sort-keys': 'off',
    // shadcn's API declares empty prop interfaces (`interface InputProps extends Props<'input'> {}`).
    '@typescript-eslint/no-empty-interface': 'off',
    '@typescript-eslint/no-empty-object-type': 'off',
  },
})
