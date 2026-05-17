import type { BlockDefinition } from '@/types/block'

export const buttonBlock: BlockDefinition = {
  id: 'default-button',
  name: 'Кнопка',
  category: 'content',
  thumbnail: '🔘',
  props: {
    text: {
      type: 'text',
      label: 'Текст кнопки',
      default: 'Нажмите здесь',
      placeholder: 'Текст кнопки'
    },
    url: {
      type: 'text',
      label: 'Ссылка',
      default: 'https://example.com',
      placeholder: 'https://'
    },
    bgColor: {
      type: 'color',
      label: 'Цвет кнопки',
      default: '#6366f1'
    },
    textColor: {
      type: 'color',
      label: 'Цвет текста',
      default: '#ffffff'
    },
    align: {
      type: 'text',
      label: 'Выравнивание',
      default: 'center',
      placeholder: 'center'
    }
  },
  template: `
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td align="{{align}}" style="padding:16px 32px;">
          <a href="{{url}}" style="display:inline-block;padding:14px 32px;background-color:{{bgColor}};color:{{textColor}};text-decoration:none;border-radius:6px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;">{{text}}</a>
        </td>
      </tr>
    </table>
  `
}
