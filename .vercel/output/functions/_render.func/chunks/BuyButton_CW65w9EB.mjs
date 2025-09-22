import { c as createComponent, a as createAstro, m as maybeRenderHead, d as addAttribute, b as renderTemplate } from './astro/server_D3xO1h2R.mjs';

const $$Astro = createAstro();
const $$BuyButton = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BuyButton;
  const BOLIVIA = "ES";
  const country = Astro2.request.headers.get("X-Vercel-IP-Country") ?? "ES";
  const storeCountry = country == BOLIVIA ? "bolivia" : "usa";
  const countryName = country == BOLIVIA ? "Bolivia" : "Estados unidos";
  const { buy } = Astro2.props;
  const url = buy[storeCountry];
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(url, "href")}>Comprar en ${countryName}</a>`;
}, "D:/DevProjects/libreria/src/components/BuyButton.astro", void 0);

const $$file = "D:/DevProjects/libreria/src/components/BuyButton.astro";
const $$url = undefined;

export { $$BuyButton as default, $$file as file, $$url as url };
