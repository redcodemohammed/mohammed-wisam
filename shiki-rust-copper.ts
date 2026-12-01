import type { ThemeRegistration } from 'shiki'

/**
 * Code highlighting for the notes, using the same palette as the hero code panel
 * (see the --color-syn-* tokens in app/assets/css/main.css).
 */
export default {
  name: 'rust-copper',
  type: 'dark',
  colors: {
    'editor.background': '#0b0807',
    'editor.foreground': '#d6c7b8'
  },
  tokenColors: [
    { settings: { foreground: '#d6c7b8' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#958a80', fontStyle: 'italic' } },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.other', 'keyword.operator.new', 'variable.language.self', 'variable.language.this', 'constant.language.boolean'],
      settings: { foreground: '#fb7a3c' }
    },
    {
      scope: ['entity.name.type', 'entity.name.class', 'entity.name.struct', 'entity.name.enum', 'entity.name.trait', 'entity.name.interface', 'support.type', 'support.class', 'entity.other.inherited-class', 'storage.type.primitive', 'entity.name.function', 'support.function', 'meta.function-call entity.name.function'],
      settings: { foreground: '#e5b567' }
    },
    { scope: ['string', 'string.quoted', 'string.template', 'markup.inline.raw', 'constant.character'], settings: { foreground: '#b5c878' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.other', 'variable.other.constant'], settings: { foreground: '#ffa36f' } },
    { scope: ['entity.name.function.macro', 'support.macro', 'meta.attribute', 'entity.other.attribute-name', 'punctuation.definition.attribute'], settings: { foreground: '#7fc8a9' } },
    { scope: ['entity.name.lifetime', 'storage.modifier.lifetime', 'punctuation.definition.lifetime'], settings: { foreground: '#7aa2d6', fontStyle: 'italic' } },
    { scope: ['entity.name.tag', 'support.type.property-name', 'variable.other.property', 'meta.object-literal.key'], settings: { foreground: '#ffc8a6' } },
    { scope: ['punctuation', 'keyword.operator', 'meta.brace'], settings: { foreground: '#a89d93' } },
    { scope: ['markup.inserted', 'punctuation.definition.inserted'], settings: { foreground: '#8fbf6a' } },
    { scope: ['markup.deleted', 'punctuation.definition.deleted', 'invalid'], settings: { foreground: '#f2685c' } },
    { scope: ['markup.heading', 'entity.name.section'], settings: { foreground: '#fb7a3c', fontStyle: 'bold' } }
  ]
} satisfies ThemeRegistration
