// 精简示例：SEO meta 与 PWA 配置片段（非完整工程配置）
const SITE_URL = process.env.NUXT_PUBLIC_SITE_URL || 'https://toolbox.moongligth.site'

export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      title: '翼羽工具箱 - 免费在线工具箱（纯前端 / 免注册）',
      meta: [
        { name: 'description', content: '150+ 款免费在线工具，浏览器本地计算，文件不上传服务器，免注册、无广告，支持 PWA 安装到桌面。' },
        { name: 'keywords', content: '在线工具,工具箱,JSON格式化,图片压缩,PDF工具,加密解密,在线计算器,免费工具' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: SITE_URL },
        { property: 'og:title', content: '翼羽工具箱 - 免费在线工具箱' },
        { property: 'og:image', content: SITE_URL + '/og-default.png' },
        { name: 'theme-color', content: '#2563EB' }
      ],
      link: [
        { rel: 'canonical', href: SITE_URL },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'apple-touch-icon', href: '/pwa-192.png' }
      ]
    }
  },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/sitemap'],
  site: { url: SITE_URL },
  runtimeConfig: { public: { siteUrl: SITE_URL } }
})
