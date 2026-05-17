export type PropType = 'text' | 'color' | 'image'

export interface PropDefinition {
  type: PropType
  label: string
  default: string
  placeholder?: string
}

export interface BlockDefinition {
  id: string
  name: string
  category: 'layout' | 'content' | 'media' | 'utility'
  thumbnail: string
  props: Record<string, PropDefinition>
  template: string
}

export interface CanvasBlockInstance {
  instanceId: string
  blockId: string
  props: Record<string, string>
}

export interface JsonImportResult {
  success: boolean
  blocks?: BlockDefinition[]
  error?: string
}

export interface CanvasState {
  blocks: CanvasBlockInstance[]
  lastSaved: string
}
