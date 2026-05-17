import type { BlockDefinition } from '@/types/block'

export const footerBlock: BlockDefinition = {
  id: 'default-footer',
  name: 'Футер',
  category: 'layout',
  thumbnail: '📎',
  props: {
    companyName: {
      type: 'text',
      label: 'Компания',
      default: 'Компания',
      placeholder: 'Компания'
    },
    address: {
      type: 'text',
      label: 'Адрес',
      default: 'Москва, ул. Примерная, 1',
      placeholder: 'Адрес'
    },
    unsubscribeUrl: {
      type: 'text',
      label: 'Ссылка отписки',
      default: 'https://example.com/unsubscribe',
      placeholder: 'https://'
    },
    bgColor: {
      type: 'color',
      label: 'Фон',
      default: '#f9fafb'
    },
    textColor: {
      type: 'color',
      label: 'Цвет текста',
      default: '#6b7280'
    }
  },
  template: `
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:{{bgColor}};">
      <tr>
        <td style="padding:24px 32px;text-align:center;">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:{{textColor}};margin-bottom:8px;">{{companyName}}</div>
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:{{textColor}};margin-bottom:8px;">{{address}}</div>
          <a href="{{unsubscribeUrl}}" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:{{textColor}};text-decoration:underline;">Отписаться</a>
        </td>
      </tr>
    </table>
  `
}
