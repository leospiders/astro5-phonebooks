import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_Bc7WdYXW.mjs';
import { manifest } from './manifest_C-8NRMl2.mjs';

const serverIslandMap = new Map([
	['PhoneSales', () => import('./chunks/PhoneSales_B3_tsd6E.mjs')],
	['BuyButton', () => import('./chunks/BuyButton_CW65w9EB.mjs')],
]);;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/celular/_id_.astro.mjs');
const _page2 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/.pnpm/astro@5.13.9_@types+node@24_e3e9681080bd9bb432581fae464162df/node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/celular/[id].astro", _page1],
    ["src/pages/index.astro", _page2]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./_noop-actions.mjs'),
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "middlewareSecret": "c5195f02-daa2-4695-93ed-28c845c3e2e3",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) ;

export { __astrojsSsrVirtualEntry as default, pageMap };
