import type { BlockDefinition } from '@/types/block'

export const dividerBlock: BlockDefinition = {
  id: 'default-divider',
  name: 'Разделитель',
  category: 'utility',
  thumbnail: '➖',
  props: {
    color: {
      type: 'color',
      label: 'Цвет',
      default: '#e5e7eb'
    },
    thickness: {
      type: 'text',
      label: 'Толщина',
      default: '1px',
      placeholder: '1px'
    },
    margin: {
      type: 'text',
      label: 'Отступ',
      default: '20px',
      placeholder: '20px'
    }
  },
  template: `
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td style="padding:{{margin}} 32px;">
          <div style="border-top:{{thickness}} solid {{color}};line-height:0;font-size:0;">&nbsp;</div>
        </td>
      </tr>
    </table>
  `
}
