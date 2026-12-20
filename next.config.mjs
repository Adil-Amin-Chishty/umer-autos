const pages = process.env.GITHUB_PAGES === 'true';
const config = {
  ...(pages ? { output: 'export', basePath: '/umer-autos', trailingSlash: true } : {}),
  turbopack: { root: process.cwd() },
};
export default config;
