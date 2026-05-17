import type { BlockDefinition } from '@/types/block'

export const headerBlock: BlockDefinition = {
  id: 'default-header',
  name: 'Шапка',
  category: 'layout',
  thumbnail: '🧾',
  props: {
    logoUrl: {
      type: 'image',
      label: 'URL логотипа',
      default: 'https://placehold.co/120x40?text=Logo',
      placeholder: 'https://'
    },
    companyName: {
      type: 'text',
      label: 'Название компании',
      default: 'Компания',
      placeholder: 'Название компании'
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
        <td style="padding:24px;text-align:center;border-bottom:1px solid #e5e7eb;">
          <img src="{{logoUrl}}" alt="{{companyName}}" width="120" style="display:block;margin:0 auto 12px auto;max-width:120px;height:auto;" />
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:bold;color:#111827;">{{companyName}}</div>
        </td>
      </tr>
    </table>
  `
}
