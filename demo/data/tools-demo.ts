// 工具目录数据结构示例（20 个真实工具名）
export interface ToolItem {
  id: string          // URL slug，如 /tools/json-formatter
  name: string        // 展示名称
  category: string    // 分类 id
  description: string // 一句话简介，用于详情页 description
  keywords?: string[] // 长尾关键词
}

export interface ToolCategory {
  id: string
  name: string
  icon: string
}

export const demoCategories: ToolCategory[] = [
  { id: 'dev', name: '开发工具', icon: 'code' },
  { id: 'img', name: '图片工具', icon: 'image' },
  { id: 'text', name: '文本工具', icon: 'text' },
  { id: 'pdf', name: 'PDF 工具', icon: 'file' },
  { id: 'crypto', name: '加密工具', icon: 'lock' }
]

export const demoTools: ToolItem[] = [
  { id: 'json-formatter', name: 'JSON 格式化', category: 'dev', description: '在线格式化、压缩、校验 JSON 数据', keywords: ['json格式化', 'json校验'] },
  { id: 'base64', name: 'Base64 编解码', category: 'dev', description: '文本与 Base64 互相转换' },
  { id: 'timestamp', name: '时间戳转换', category: 'dev', description: 'Unix 时间戳与日期时间互转' },
  { id: 'regex-tester', name: '正则表达式测试', category: 'dev', description: '在线调试正则表达式并高亮匹配结果' },
  { id: 'qrcode-gen', name: '二维码生成', category: 'dev', description: '把文本或链接生成二维码图片' },
  { id: 'image-compress', name: '图片压缩', category: 'img', description: '浏览器本地压缩图片，不上传文件' },
  { id: 'image-watermark', name: '图片加水印', category: 'img', description: '给图片添加文字或图片水印' },
  { id: 'image-convert', name: '图片格式转换', category: 'img', description: 'PNG / JPG / WebP 格式互转' },
  { id: 'char-count', name: '字符统计', category: 'text', description: '统计字数、字符数、行数与词频' },
  { id: 'text-dedupe', name: '文本去重', category: 'text', description: '按行去除重复内容并排序' },
  { id: 'pinyin', name: '拼音转换器', category: 'text', description: '汉字转拼音，支持声调与多音字' },
  { id: 'unicode-convert', name: 'Unicode 互转', category: 'text', description: '中文与 Unicode 编码互相转换' },
  { id: 'image-to-pdf', name: '图片转 PDF', category: 'pdf', description: '多张图片合并为一个 PDF 文件' },
  { id: 'pdf-merge', name: 'PDF 合并', category: 'pdf', description: '把多个 PDF 合并成单个文件' },
  { id: 'pdf-to-word', name: 'PDF 转 Word', category: 'pdf', description: '提取文字型 PDF 的文本并生成 docx' },
  { id: 'md5', name: 'MD5 哈希', category: 'crypto', description: '计算文本或文件的 MD5 摘要' },
  { id: 'sha256', name: 'SHA256 哈希', category: 'crypto', description: '计算 SHA256 摘要，本地完成' },
  { id: 'unit-convert', name: '单位换算', category: 'util', description: '长度、重量、面积等单位换算' },
  { id: 'bmi', name: 'BMI 计算器', category: 'health', description: '计算身体质量指数并给出参考范围' },
  { id: 'desk-pet', name: '桌面小猫', category: 'fun', description: '可拖拽投喂的 Q 版桌宠小工具' }
]

// 线上完整目录含 155 款工具 / 15 大分类，此处仅作结构示例。
