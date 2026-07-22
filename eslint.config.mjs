import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = [
  ...nextVitals,
  {
    ignores: ['.next/**', 'out/**', 'node_modules/**', 'ds-src/**', 'ds-bundle/**'],
  },
]

export default eslintConfig
