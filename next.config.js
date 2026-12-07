/** @type {import('next').NextConfig} */
const nextConfig = {
  // 기안문 작성기: /gian 주소로 public/gian/index.html 보여주기
  async rewrites() {
    return [{ source: "/gian", destination: "/gian/index.html" }];
  },
};
module.exports = nextConfig;
