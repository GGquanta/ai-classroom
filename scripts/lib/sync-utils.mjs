/** @param {unknown} value */
export function isProtectedFlag(value) {
  return value === true || value === 'true'
}

/** @param {string} value */
export function stripQuotes(value) {
  return value.replace(/^["']+|["']+$/g, '')
}

/** @typedef {{ id: string, label: string, dir: string, description?: string, color?: string }} Category */

/** @param {string} raw */
export function parseCategoriesYaml(raw) {
  const categories = []
  let current = /** @type {Partial<Category>} */ ({})

  for (const line of raw.split('\n')) {
    const trimmed = line.trim()
    if (trimmed.startsWith('- id:')) {
      if (current.id) categories.push(/** @type {Category} */ (current))
      current = { id: trimmed.slice(5).trim() }
    } else if (trimmed.startsWith('label:')) {
      current.label = trimmed.slice(6).trim()
    } else if (trimmed.startsWith('dir:')) {
      current.dir = trimmed.slice(4).trim()
    } else if (trimmed.startsWith('description:')) {
      current.description = trimmed.slice(12).trim()
    } else if (trimmed.startsWith('color:')) {
      current.color = stripQuotes(trimmed.slice(6).trim())
    }
  }
  if (current.id) categories.push(/** @type {Category} */ (current))
  return { categories }
}

/**
 * @param {string} content
 * @returns {{ meta: Record<string, string | string[] | boolean>, body: string }}
 */
export function parseFrontmatter(content) {
  // Windows CRLF 下 `.` 不匹配 `\r`，`key: value\r` 会整行解析失败
  const normalized = content.replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { meta: {}, body: content }

  /** @type {Record<string, string | string[] | boolean>} */
  const meta = {}
  let currentKey = ''
  /** @type {string[]} */
  let listItems = []

  for (const line of match[1].split('\n')) {
    const listMatch = line.match(/^\s+-\s+(.+)$/)
    if (listMatch && currentKey) {
      listItems.push(listMatch[1].trim().replace(/^["']|["']$/g, ''))
      continue
    }
    if (listItems.length && currentKey) {
      meta[currentKey] = listItems
      listItems = []
    }
    const kv = line.match(/^(\w+):\s*(.*)$/)
    if (!kv) continue
    currentKey = kv[1]
    const value = kv[2].trim()
    if (!value) {
      listItems = []
      continue
    }
    if (value === 'true') meta[currentKey] = true
    else if (value === 'false') meta[currentKey] = false
    else meta[currentKey] = value.replace(/^["']|["']$/g, '')
    currentKey = ''
  }
  if (listItems.length && currentKey) meta[currentKey] = listItems

  return { meta, body: match[2] }
}

/**
 * @param {Record<string, string | string[] | boolean>} meta
 * @param {string} slug
 * @param {string} categoryId
 */
export function serializeFrontmatter(meta, slug, categoryId) {
  const lines = ['---']
  const order = ['title', 'description', 'author', 'date', 'category', 'tags', 'cover', 'coverTone', 'protected', 'featured', 'sidebar', 'aside']
  const merged = {
    sidebar: false,
    aside: true,
    category: categoryId,
    ...meta,
  }

  for (const key of order) {
    if (merged[key] === undefined) continue
    const val = merged[key]
    if (Array.isArray(val)) {
      lines.push(`${key}:`)
      for (const item of val) lines.push(`  - ${item}`)
    } else {
      lines.push(`${key}: ${val}`)
    }
  }

  for (const [key, val] of Object.entries(merged)) {
    if (order.includes(key)) continue
    if (Array.isArray(val)) {
      lines.push(`${key}:`)
      for (const item of val) lines.push(`  - ${item}`)
    } else {
      lines.push(`${key}: ${val}`)
    }
  }

  lines.push('---', '')
  return lines.join('\n')
}

/**
 * @param {string} body
 * @param {string} slug
 */
export function rewriteImagePaths(body, slug) {
  return body
    .replace(/!\[([^\]]*)\]\(images\//g, `![$1](/assets/${slug}/`)
    .replace(/!\[([^\]]*)\]\(\.\/images\//g, `![$1](/assets/${slug}/`)
    .replace(/!\[([^\]]*)\]\(\.\.\/\.\.\/assets\//g, `![$1](/assets/`)
}

/**
 * 移除文章导出 Markdown 中依赖 VitePress 运行时的 Vue 代码，
 * 使其可作为静态文件被下载、复制或输入给 AI。
 * @param {string} body
 */
export function sanitizeArticleSource(body) {
  const fences = []
  const masked = body.replace(/```[\s\S]*?```/g, (block) => {
    const token = `\u0000FENCE${fences.length}\u0000`
    fences.push(block)
    return token
  })
  const cleaned = masked
    .replace(/<script\s+setup\b[^>]*>[\s\S]*?<\/script>\s*/g, '')
    .replace(/<[A-Z][A-Za-z0-9]*(?:\s+[^>]*)?\s*\/>\s*/g, '')
  return cleaned.replace(/\u0000FENCE(\d+)\u0000/g, (_, index) => fences[Number(index)])
}

/**
 * @param {string} body
 */
export function extractTitleFromBody(body) {
  const match = body.match(/^#\s+(.+)$/m)
  return match ? match[1].trim() : '未命名文章'
}

/**
 * @param {string} body
 */
export function extractDescription(body) {
  const paragraphs = body
    .split('\n')
    .filter((line) => line.trim() && !line.startsWith('#') && !line.startsWith('!') && !line.startsWith('>'))
  const text = paragraphs.find((p) => p.length > 20) ?? paragraphs[0] ?? ''
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').slice(0, 120)
}
