import { h as head, p as pop, a as push } from "../../chunks/index.js";
import "@sveltejs/kit/internal";
import "../../chunks/exports.js";
import "../../chunks/utils2.js";
import "clsx";
import "@sveltejs/kit/internal/server";
import "../../chunks/root.js";
import "../../chunks/state.svelte.js";
function _layout($$payload, $$props) {
  push();
  let { children } = $$props;
  head($$payload, ($$payload2) => {
    $$payload2.out += `<meta name="theme-color" content="#f4efe6"><meta name="description" content="KOPI RUANG coffee and kitchen">`;
  });
  $$payload.out += `<header class="site-header svelte-rk22rv"><a class="brand svelte-rk22rv" href="/"><span class="brand-icon svelte-rk22rv">KR</span><span>KOPI RUANG<small class="svelte-rk22rv">COFFEE &amp; KITCHEN</small></span></a> <nav class="svelte-rk22rv"><a href="/" class="svelte-rk22rv">Beranda</a><a href="/menu" class="svelte-rk22rv">Menu</a>`;
  {
    $$payload.out += "<!--[!-->";
    $$payload.out += `<a class="login-link svelte-rk22rv" href="/login">Masuk Admin ↗</a>`;
  }
  $$payload.out += `<!--]--></nav></header> <main class="svelte-rk22rv">`;
  children($$payload);
  $$payload.out += `<!----></main> <footer class="svelte-rk22rv"><span>KOPI RUANG © 2026</span><span>BREWED WITH INTENTION.</span></footer>`;
  pop();
}
export {
  _layout as default
};
