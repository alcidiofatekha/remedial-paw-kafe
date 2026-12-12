import { i as attr_class, e as escape_html, p as pop, a as push, b as attr, c as ensure_array_like } from "../../../chunks/index.js";
function MenuCard($$payload, $$props) {
  push();
  let { menu } = $$props;
  const available = menu.stok > 0;
  $$payload.out += `<article${attr_class("menu-card svelte-1be9kbe", void 0, { "empty": !available })}><div class="card-top svelte-1be9kbe"><span>${escape_html(menu.kategori)}</span><b class="svelte-1be9kbe">${escape_html(available ? `STOK ${menu.stok}` : "HABIS")}</b></div> <div class="dish-mark svelte-1be9kbe">${escape_html(menu.kategori === "Makanan" ? "✳" : "◉")}</div> <h3 class="svelte-1be9kbe">${escape_html(menu.nama)}</h3> <div class="card-bottom svelte-1be9kbe"><strong class="svelte-1be9kbe">Rp ${escape_html(menu.harga.toLocaleString("id-ID"))}</strong><small class="svelte-1be9kbe">${escape_html(available ? "Tersedia hari ini" : "Segera hadir kembali")}</small></div></article>`;
  pop();
}
function _page($$payload, $$props) {
  push();
  let menus = [];
  let search = "";
  let category = "Semua";
  const filtered = menus.filter((m) => m.nama.toLowerCase().includes(search.toLowerCase()) && category === "Semua");
  $$payload.out += `<div class="page-title svelte-1752hme"><div><p class="eyebrow svelte-1752hme">OUR SELECTION / 2026</p><h1 class="svelte-1752hme">Menu <em class="svelte-1752hme">pilihan.</em></h1><p class="svelte-1752hme">Diracik setiap hari, disajikan untuk menemani harimu.</p></div><span${attr_class("status svelte-1752hme", void 0, { "offline": true })}>${escape_html("● MODE OFFLINE")}</span></div> <div class="filters svelte-1752hme"><input placeholder="Cari minuman atau makanan..."${attr("value", search)} class="svelte-1752hme"><select class="svelte-1752hme"><option>Semua</option><option>Kopi</option><option>Non-Kopi</option><option>Makanan</option></select></div> <p class="count svelte-1752hme">${escape_html("Memuat menu...")}</p> `;
  if (filtered.length) {
    $$payload.out += "<!--[-->";
    const each_array = ensure_array_like(filtered);
    $$payload.out += `<div class="grid svelte-1752hme"><!--[-->`;
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let item = each_array[$$index];
      MenuCard($$payload, { menu: item });
    }
    $$payload.out += `<!--]--></div>`;
  } else {
    $$payload.out += "<!--[!-->";
    $$payload.out += `<div class="empty svelte-1752hme">Belum ada menu yang sesuai dengan pencarian.</div>`;
  }
  $$payload.out += `<!--]-->`;
  pop();
}
export {
  _page as default
};
