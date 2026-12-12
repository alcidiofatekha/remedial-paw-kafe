import { b as attr, e as escape_html, p as pop, a as push } from "../../../chunks/index.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils2.js";
import "@sveltejs/kit/internal/server";
import "../../../chunks/root.js";
import "../../../chunks/state.svelte.js";
function _page($$payload, $$props) {
  push();
  let email = "admin@kafe.com", password = "", busy = false;
  $$payload.out += `<div class="auth svelte-1qg9znv"><p class="eyebrow svelte-1qg9znv">KOPI RUANG / STAFF ACCESS</p><h1 class="svelte-1qg9znv">Selamat <em class="svelte-1qg9znv">datang.</em></h1><p class="svelte-1qg9znv">Masuk untuk mengelola katalog dan ketersediaan menu.</p><form class="svelte-1qg9znv"><label class="svelte-1qg9znv">Email<input type="email"${attr("value", email)} required class="svelte-1qg9znv"></label><label class="svelte-1qg9znv">Password<input type="password"${attr("value", password)} required placeholder="Masukkan password" class="svelte-1qg9znv"></label><button${attr("disabled", busy, true)} class="svelte-1qg9znv">${escape_html("MASUK KE DASHBOARD ↗")}</button></form>`;
  {
    $$payload.out += "<!--[!-->";
  }
  $$payload.out += `<!--]--><small class="svelte-1qg9znv">Demo akun: admin@kafe.com / rahasia123</small></div>`;
  pop();
}
export {
  _page as default
};
