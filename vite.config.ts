import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';
import tsconfigPaths from 'vite-tsconfig-paths';

// https://vitejs.dev/config/
// GitHub Pages 部署在子路径 /仓库名/ 下，用环境变量 BASE_PATH 传进来；
// 本地开发 / Vercel 保持默认的 '/'。
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tsconfigPaths(), svgr()],
});
