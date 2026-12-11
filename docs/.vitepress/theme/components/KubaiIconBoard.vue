<script setup lang="ts">
import { onMounted } from 'vue'

const CDN = 'https://cdn.jsdelivr.net/npm/kubai-icons@0/dist/cdn/element.js'

const icons = [
  { name: 'folder', label: '文件夹', color: '#5393FF' },
  { name: 'mail', label: '邮件', color: '#F43F5E' },
  { name: 'calendar', label: '日历', color: '#22C55E' },
  { name: 'lock', label: '锁', color: '#F97316' },
  { name: 'bell', label: '铃铛', color: '#8B5CF6' },
  { name: 'trash', label: '删除', color: '#0EA5E9' },
]

onMounted(() => {
  if (document.querySelector('script[data-kubai-icons]')) return
  const script = document.createElement('script')
  script.type = 'module'
  script.src = CDN
  script.dataset.kubaiIcons = ''
  document.head.appendChild(script)
})
</script>

<template>
  <div class="kubai-board">
    <p>鼠标放上去看动作。</p>
    <ul>
      <li v-for="icon in icons" :key="icon.name">
        <kubai-icon :name="icon.name" :color="icon.color" size="40" :label="icon.label" />
        <span>{{ icon.label }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.kubai-board {
  margin: 1.25rem 0 1.5rem;
  padding: 16px 18px 18px;
  border: 1px solid var(--mooc-border, #e8ecf1);
  border-radius: 16px;
  background: var(--mooc-surface, #fff);
}

.kubai-board p {
  margin: 0;
  color: var(--mooc-muted, #64748b);
  font-size: 13px;
}

.kubai-board ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 4px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}

.kubai-board li {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 76px;
  padding: 8px 0 4px;
  border-radius: 12px;
}

.kubai-board li:hover {
  background: var(--mooc-primary-soft, rgba(11, 92, 171, 0.08));
}

.kubai-board li span {
  color: var(--mooc-muted, #64748b);
  font-size: 12px;
  line-height: 1.3;
}
</style>
