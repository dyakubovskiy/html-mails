import type { BlockDefinition } from '@/types/block'

export const textBlock: BlockDefinition = {
  id: 'default-text',
  name: 'Текст',
  category: 'content',
  thumbnail: '📝',
  props: {
    content: {
      type: 'text',
      label: 'Текст',
      default: 'Введите текст блока',
      placeholder: 'Текст блока'
    },
    fontSize: {
      type: 'text',
      label: 'Размер шрифта',
      default: '16px',
      placeholder: '16px'
    },
    color: {
      type: 'color',
      label: 'Цвет текста',
      default: '#111827'
    },
    bgColor: {
      type: 'color',
      label: 'Фон',
      default: '#ffffff'
    }
  },
  template: `
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:{{bgColor}};">
      <tr>
        <td style="padding:24px 32px;">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:{{fontSize}};line-height:1.7;color:{{color}};">{{content}}</div>
        </td>
      </tr>
    </table>
  `
}
