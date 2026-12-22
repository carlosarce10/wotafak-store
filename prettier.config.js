// Sin código propio del que sacar el estilo (proyecto nuevo): el de los demás
// proyectos personales de React y el del plugin frontend-standards (D-1).
/** @type {import('prettier').Config} */
export default {
  semi: true,
  singleQuote: true,
  trailingComma: 'all',
  printWidth: 100,
  plugins: ['@ianvs/prettier-plugin-sort-imports'],
  importOrder: ['<BUILTIN_MODULES>', '<THIRD_PARTY_MODULES>', '^@/', '^[.]'],
};
