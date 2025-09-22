import { c as createComponent, m as maybeRenderHead, b as renderTemplate } from './astro/server_D3xO1h2R.mjs';
import { a as setOnSetGetEnv } from './runtime_x9uYhqlb.mjs';

/* eslint-disable @typescript-eslint/no-unused-vars */
// @ts-check

setOnSetGetEnv(() => {
	
});
const SCORE_API_ENDPOINT = "https://www.random.org/integers/?num=1&min=1500&max=5000&col=1&base=10&format=plain&rnd=new";

const $$PhoneSales = createComponent(async ($$result, $$props, $$slots) => {
  const res = fetch(SCORE_API_ENDPOINT);
  const scoreValue = await res.catch();
  return renderTemplate`${maybeRenderHead()}<span class="text-xs" id="score">
Ventas: ${scoreValue.text()} </span>`;
}, "D:/DevProjects/libreria/src/components/PhoneSales.astro", void 0);

const $$file = "D:/DevProjects/libreria/src/components/PhoneSales.astro";
const $$url = undefined;

export { $$PhoneSales as default, $$file as file, $$url as url };
