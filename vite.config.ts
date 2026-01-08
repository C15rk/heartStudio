import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    // 关键：设置为相对路径，适配 GitHub Pages 的子目录结构
    base: './', 
    define: {
      // 关键：在构建时将 process.env.API_KEY 替换为实际的字符串值
      // 这样代码中的 "process.env.API_KEY" 就会变成 "AIzaSy..."
      'process.env.API_KEY': JSON.stringify(env.VITE_API_KEY || process.env.API_KEY || ''),
      // 防止其他库使用 process.env 时报错
      'process.env': {},
    },
  };
});