import type { BlockDefinition, CanvasBlockInstance } from '@/types/block'

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function renderBlock(
  instance: CanvasBlockInstance,
  definition: BlockDefinition
): string {
  let html = definition.template

  for (const key of Object.keys(definition.props)) {
    const value = instance.props[key] ?? definition.props[key]?.default ?? ''
    html = html.replaceAll(`{{${key}}}`, escapeHtml(value))
  }

  return html.replace(/{{\s*[^}]+\s*}}/g, '')
}

export function generateHtml(
  blocks: CanvasBlockInstance[],
  getDefinition: (id: string) => BlockDefinition | undefined
): string {
  const renderedBlocks = blocks
    .map((block) => {
      const definition = getDefinition(block.blockId)
      if (!definition) {
        return ''
      }

      return `
        <tr>
          <td style="padding:0;margin:0;">
            ${renderBlock(block, definition)}
          </td>
        </tr>
      `
    })
    .join('')

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Email</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f4;">
    <tr>
      <td align="center" style="padding:20px 0;">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;">
          ${renderedBlocks}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export function downloadHtml(html: string, filename = 'email.html'): void {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}
