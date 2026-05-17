import type { BlockDefinition, JsonImportResult, PropDefinition } from '@/types/block'

const allowedPropTypes = new Set(['text', 'color', 'image'] as const)

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function validatePropDefinition(propKey: string, value: unknown): string | null {
  if (!isObject(value)) {
    return `Проп "${propKey}" должен быть объектом.`
  }

  if (typeof value.type !== 'string' || !allowedPropTypes.has(value.type as PropDefinition['type'])) {
    return `Тип пропа '${String(value.type ?? '')}' не поддерживается. Доступные типы: text, color, image.`
  }

  if (typeof value.label !== 'string' || !value.label.trim()) {
    return `Проп "${propKey}" должен содержать поле label.`
  }

  if (typeof value.default !== 'string') {
    return `Проп "${propKey}" должен содержать строковое поле default.`
  }

  return null
}

function validateBlockDefinition(candidate: unknown, existingIds: Set<string>): { block?: BlockDefinition; error?: string } {
  if (!isObject(candidate)) {
    return { error: 'Блок должен быть объектом.' }
  }

  if (typeof candidate.id !== 'string' || !candidate.id.trim()) {
    return { error: 'Блок должен содержать поле `id`.' }
  }

  if (existingIds.has(candidate.id)) {
    return { error: `Блок с id '${candidate.id}' уже существует.` }
  }

  if (typeof candidate.name !== 'string' || !candidate.name.trim()) {
    return { error: 'Блок должен содержать поле `name`.' }
  }

  if (typeof candidate.template !== 'string' || !candidate.template.trim()) {
    return { error: 'Блок должен содержать поле `template`.' }
  }

  if (!isObject(candidate.props)) {
    return { error: 'Блок должен содержать поле `props`.' }
  }

  const category = candidate.category
  if (category !== 'layout' && category !== 'content' && category !== 'media' && category !== 'utility') {
    return { error: 'Поле `category` должно быть одним из: layout, content, media, utility.' }
  }

  if (typeof candidate.thumbnail !== 'string' || !candidate.thumbnail.trim()) {
    return { error: 'Блок должен содержать поле `thumbnail`.' }
  }

  for (const [propKey, propValue] of Object.entries(candidate.props)) {
    const propError = validatePropDefinition(propKey, propValue)
    if (propError) {
      return { error: propError }
    }
  }

  return {
    block: {
      id: candidate.id,
      name: candidate.name,
      category,
      thumbnail: candidate.thumbnail,
      props: candidate.props as Record<string, PropDefinition>,
      template: candidate.template
    }
  }
}

export function parseAndValidate(raw: string, existingIds: Set<string> = new Set()): JsonImportResult {
  let parsed: unknown

  try {
    parsed = JSON.parse(raw)
  } catch {
    return { success: false, error: 'Некорректный JSON. Проверьте синтаксис.' }
  }

  const items = Array.isArray(parsed) ? parsed : [parsed]
  const nextExistingIds = new Set(existingIds)
  const blocks: BlockDefinition[] = []

  for (const item of items) {
    const result = validateBlockDefinition(item, nextExistingIds)
    if (result.error) {
      return { success: false, error: result.error }
    }

    if (result.block) {
      blocks.push(result.block)
      nextExistingIds.add(result.block.id)
    }
  }

  return { success: true, blocks }
}
