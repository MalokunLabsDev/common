import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'formatters/currency': 'src/formatters/currency.ts',
    'formatters/text': 'src/formatters/text.ts',
    'formatters/url': 'src/formatters/url.ts',
    'utils/array': 'src/utils/array.ts',
    'utils/object': 'src/utils/object.ts',
    'utils/date': 'src/utils/date.ts',
    'utils/validation': 'src/utils/validation.ts',
    'utils/helpers': 'src/utils/helpers.ts',
  },
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  splitting: false,
  treeshake: true,
});
