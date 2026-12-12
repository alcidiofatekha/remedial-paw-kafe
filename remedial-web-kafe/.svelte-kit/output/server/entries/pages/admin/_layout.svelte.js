import "clsx";
import { p as pop, a as push } from "../../../chunks/index.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils2.js";
import "@sveltejs/kit/internal/server";
import "../../../chunks/root.js";
import "../../../chunks/state.svelte.js";
function _layout($$payload, $$props) {
  push();
  let { children } = $$props;
  {
    $$payload.out += "<!--[!-->";
    $$payload.out += `<p>Memeriksa sesi admin...</p>`;
  }
  $$payload.out += `<!--]-->`;
  pop();
}
export {
  _layout as default
};
