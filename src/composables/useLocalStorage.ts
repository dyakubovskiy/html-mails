import type { CanvasState } from '@/types/block'

const CANVAS_KEY = 'email-constructor-canvas'
const CUSTOM_BLOCKS_KEY = 'email-constructor-custom-blocks'

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

function readJson<T>(key: string): T | null {
  if (!isBrowser()) {
    return null
  }

  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) {
      return null
    }

    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function writeJson(key: string, value: unknown): void {
  if (!isBrowser()) {
    return
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // noop
  }
}

export function saveCanvasState(state: CanvasState): void {
  writeJson(CANVAS_KEY, state)
}

export function loadCanvasState(): CanvasState | null {
  return readJson<CanvasState>(CANVAS_KEY)
}

export function clearCanvasState(): void {
  if (!isBrowser()) {
    return
  }

  try {
    window.localStorage.removeItem(CANVAS_KEY)
  } catch {
    // noop
  }
}

export function saveCustomBlocksState(blocks: unknown[]): void {
  writeJson(CUSTOM_BLOCKS_KEY, blocks)
}

export function loadCustomBlocksState(): unknown[] | null {
  return readJson<unknown[]>(CUSTOM_BLOCKS_KEY)
}

export function clearCustomBlocksState(): void {
  if (!isBrowser()) {
    return
  }

  try {
    window.localStorage.removeItem(CUSTOM_BLOCKS_KEY)
  } catch {
    // noop
  }
}
