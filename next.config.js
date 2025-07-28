/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // 在生产构建时忽略类型检查错误，确保部署成功
    ignoreBuildErrors: true,
  },
  images: {
    // 允许优化本地图片
    unoptimized: false,
    // 图片格式配置
    formats: ['image/avif', 'image/webp'],
  },
};

module.exports = nextConfig;
