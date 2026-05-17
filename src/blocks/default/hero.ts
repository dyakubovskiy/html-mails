import type { BlockDefinition } from '@/types/block'

export const heroBlock: BlockDefinition = {
  id: 'default-hero',
  name: 'Hero Banner',
  category: 'content',
  thumbnail: '🚀',
  props: {
    title: {
      type: 'text',
      label: 'Заголовок',
      default: 'Заголовок письма',
      placeholder: 'Заголовок'
    },
    subtitle: {
      type: 'text',
      label: 'Подзаголовок',
      default: 'Короткое описание предложения',
      placeholder: 'Подзаголовок'
    },
    buttonText: {
      type: 'text',
      label: 'Текст кнопки',
      default: 'Подробнее',
      placeholder: 'Подробнее'
    },
    buttonUrl: {
      type: 'text',
      label: 'Ссылка кнопки',
      default: 'https://example.com',
      placeholder: 'https://'
    },
    buttonColor: {
      type: 'color',
      label: 'Цвет кнопки',
      default: '#6366f1'
    },
    bgColor: {
      type: 'color',
      label: 'Фон',
      default: '#f8fafc'
    }
  },
  template: `
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:{{bgColor}};">
      <tr>
        <td style="padding:40px 32px;text-align:center;">
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:28px;line-height:1.2;font-weight:bold;color:#111827;margin-bottom:12px;">{{title}}</div>
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#4b5563;margin-bottom:24px;">{{subtitle}}</div>
          <a href="{{buttonUrl}}" style="display:inline-block;background-color:{{buttonColor}};color:#ffffff;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;padding:14px 28px;border-radius:6px;">{{buttonText}}</a>
        </td>
      </tr>
    </table>
  `
}
