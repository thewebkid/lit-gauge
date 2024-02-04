import { playwrightLauncher } from '@web/test-runner-playwright';

export default {
  files: 'test/**/*.test.js',
  nodeResolve: true,
  coverage: true,
  coverageConfig: {
    include: ['src/**/*.js'],
    exclude: ['src/my-type.js'],
  },
  browsers: [
    playwrightLauncher({ product: 'chromium' }),
  ],
};
