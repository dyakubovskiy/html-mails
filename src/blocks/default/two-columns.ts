import type { BlockDefinition } from '@/types/block'

export const twoColumnsBlock: BlockDefinition = {
  id: 'default-two-columns',
  name: 'Две колонки',
  category: 'layout',
  thumbnail: '2️⃣',
  props: {
    leftText: {
      type: 'text',
      label: 'Левый текст',
      default: 'Левая колонка',
      placeholder: 'Левый текст'
    },
    rightText: {
      type: 'text',
      label: 'Правый текст',
      default: 'Правая колонка',
      placeholder: 'Правый текст'
    },
    leftImage: {
      type: 'image',
      label: 'Левая картинка',
      default: 'https://placehold.co/260x180',
      placeholder: 'https://'
    },
    rightImage: {
      type: 'image',
      label: 'Правая картинка',
      default: 'https://placehold.co/260x180',
      placeholder: 'https://'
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
        <td style="padding:24px 20px;">
          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td width="50%" valign="top" style="padding-right:8px;">
                <img src="{{leftImage}}" alt="Левая колонка" style="display:block;width:100%;max-width:100%;height:auto;border:0;margin-bottom:12px;" />
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#111827;">{{leftText}}</div>
              </td>
              <td width="50%" valign="top" style="padding-left:8px;">
                <img src="{{rightImage}}" alt="Правая колонка" style="display:block;width:100%;max-width:100%;height:auto;border:0;margin-bottom:12px;" />
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#111827;">{{rightText}}</div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  `
}
