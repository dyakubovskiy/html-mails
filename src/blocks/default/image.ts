import type { BlockDefinition } from '@/types/block'

export const imageBlock: BlockDefinition = {
  id: 'default-image',
  name: 'Изображение',
  category: 'media',
  thumbnail: '🖼️',
  props: {
    src: {
      type: 'image',
      label: 'URL изображения',
      default: 'https://placehold.co/600x300',
      placeholder: 'https://'
    },
    alt: {
      type: 'text',
      label: 'Alt текст',
      default: 'Изображение',
      placeholder: 'Описание изображения'
    },
    linkUrl: {
      type: 'text',
      label: 'Ссылка',
      default: '',
      placeholder: 'https://'
    },
    width: {
      type: 'text',
      label: 'Ширина',
      default: '100%',
      placeholder: '100%'
    }
  },
  template: `
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td style="padding:24px 32px;text-align:center;">
          <a href="{{linkUrl}}" style="text-decoration:none;color:inherit;">
            <img src="{{src}}" alt="{{alt}}" width="{{width}}" style="display:block;width:100%;max-width:100%;height:auto;border:0;" />
          </a>
        </td>
      </tr>
    </table>
  `
}
