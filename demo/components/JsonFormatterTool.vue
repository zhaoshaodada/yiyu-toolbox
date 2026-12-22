<script setup lang="ts">
// 代表性示例：纯前端 JSON 格式化工具（真实工具组件风格，简化版）
import { ref, computed } from 'vue'

const input = ref('')
const indent = ref(2)
const error = ref('')

const output = computed(() => {
  error.value = ''
  if (!input.value.trim()) return ''
  try {
    return JSON.stringify(JSON.parse(input.value), null, indent.value)
  } catch (e) {
    error.value = 'JSON 解析失败：' + (e as Error).message
    return ''
  }
})

const stats = computed(() => ({
  chars: input.value.length,
  lines: output.value ? output.value.split('\n').length : 0
}))

function copy() {
  if (output.value) navigator.clipboard.writeText(output.value)
}
function clear() { input.value = ''; error.value = '' }
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center gap-3">
      <label class="text-sm text-slate-600">缩进</label>
      <select v-model.number="indent" class="border rounded px-2 py-1 text-sm">
        <option :value="2">2 空格</option>
        <option :value="4">4 空格</option>
        <option :value="0">压缩</option>
      </select>
      <button class="px-3 py-1 text-sm rounded bg-blue-600 text-white" @click="copy">复制结果</button>
      <button class="px-3 py-1 text-sm rounded border" @click="clear">清空</button>
    </div>

    <div class="grid md:grid-cols-2 gap-4">
      <textarea
        v-model="input"
        class="w-full h-72 p-3 border rounded font-mono text-sm"
        placeholder="粘贴 JSON 文本…"
      />
      <pre class="w-full h-72 p-3 border rounded bg-slate-50 overflow-auto font-mono text-sm">{{ output }}</pre>
    </div>

    <p v-if="error" class="text-sm text-red-600">{{ error }}</p>
    <p class="text-xs text-slate-500">输入 {{ stats.chars }} 字符 · 输出 {{ stats.lines }} 行 · 全部在浏览器本地计算，文件不上传</p>
  </div>
</template>
