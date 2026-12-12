import { e as escape_html, b as attr, c as ensure_array_like, p as pop, a as push } from "../../../../chunks/index.js";
function _page($$payload, $$props) {
  push();
  let rows = [], busy = false, errors = [];
  let nama = "", harga = 15e3, stok = 10;
  $$payload.out += `<div class="admin-grid svelte-1rrzibk"><section class="form-panel svelte-1rrzibk"><p class="eyebrow svelte-1rrzibk">MENU EDITOR / ${escape_html("NEW ITEM")}</p><h2 class="svelte-1rrzibk">${escape_html("Tambah menu")}</h2><form novalidate class="svelte-1rrzibk"><label class="svelte-1rrzibk">Nama menu<input${attr("value", nama)} placeholder="Contoh: Es Kopi Aren" class="svelte-1rrzibk"></label><label class="svelte-1rrzibk">Kategori<select class="svelte-1rrzibk"><option>Kopi</option><option>Non-Kopi</option><option>Makanan</option></select></label><div class="twocol svelte-1rrzibk"><label class="svelte-1rrzibk">Harga (Rp)<input type="number"${attr("value", harga)} class="svelte-1rrzibk"></label><label class="svelte-1rrzibk">Stok<input type="number"${attr("value", stok)} class="svelte-1rrzibk"></label></div><button${attr("disabled", busy, true)} class="svelte-1rrzibk">${escape_html("TAMBAH MENU ↗")}</button>`;
  {
    $$payload.out += "<!--[!-->";
  }
  $$payload.out += `<!--]--></form>`;
  {
    $$payload.out += "<!--[!-->";
  }
  $$payload.out += `<!--]-->`;
  if (errors.length) {
    $$payload.out += "<!--[-->";
    const each_array = ensure_array_like(errors);
    $$payload.out += `<ul class="errors svelte-1rrzibk"><!--[-->`;
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let er = each_array[$$index];
      $$payload.out += `<li><b>${escape_html(er.field)}</b>: ${escape_html(er.message)}</li>`;
    }
    $$payload.out += `<!--]--></ul>`;
  } else {
    $$payload.out += "<!--[!-->";
  }
  $$payload.out += `<!--]--></section> <section class="list-panel svelte-1rrzibk"><div class="list-head svelte-1rrzibk"><div><p class="eyebrow svelte-1rrzibk">LIVE INVENTORY</p><h2 class="svelte-1rrzibk">Daftar menu</h2></div><span class="svelte-1rrzibk">${escape_html(rows.length)} ITEM</span></div>`;
  {
    $$payload.out += "<!--[-->";
    $$payload.out += `<p>Memuat data...</p>`;
  }
  $$payload.out += `<!--]--></section></div>`;
  pop();
}
export {
  _page as default
};
