// No Twoslash code annotations in this talk. Use the installed FloatingVue directly
// so its current VMenu implementation does not need the old Popper mixin.
export default {
  resolve: { alias: { '@shikijs/vitepress-twoslash/client': 'floating-vue' } },
  build: { emptyOutDir: true },
  plugins: [{
    name: 'clean-slidev-html',
    transformIndexHtml: {
      order: 'post',
      handler: html => html.replace(/[\t ]+$/gm, ''),
    },
  }],
}
