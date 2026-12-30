import{c as n}from"./createLucideIcon.D56z8Kjj.js";import{u as m,j as t}from"./i18n.RrWt5I1P.js";import{c as i}from"./utils.CBfrqCZ4.js";import{r}from"./index.DhY--VwN.js";import{B as d}from"./button.PmOSx0o_.js";/**
 * @license lucide-react v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],T=n("github",h);/**
 * @license lucide-react v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],g=n("moon",u);/**
 * @license lucide-react v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],p=n("sun",k),j=()=>{const[a,s]=m(),o=[{value:"en",label:"EN"},{value:"zh",label:"中文"}];return t.jsx("div",{role:"group","aria-label":"Language switcher",className:"bg-muted/70 inline-flex h-8 items-center rounded-lg border p-0.5 text-xs font-medium",children:o.map(e=>t.jsx("button",{type:"button",onClick:()=>s(e.value),"aria-pressed":a===e.value,className:i("rounded-md px-2 py-1 transition-colors",a===e.value?"bg-background text-foreground shadow-2xs":"text-muted-foreground hover:text-foreground"),children:e.label},e.value))})},N=()=>{const[a,s]=r.useState("light");r.useEffect(()=>{const e=localStorage.getItem("theme"),l=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",c=e||l;s(c),document.documentElement.classList.toggle("dark",c==="dark")},[]);const o=()=>{const e=a==="light"?"dark":"light";s(e),document.documentElement.classList.toggle("dark"),localStorage.setItem("theme",e)};return t.jsxs(d,{variant:"outline",size:"icon",className:"size-8",onClick:o,children:[t.jsx(p,{className:"size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90"}),t.jsx(g,{className:"absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"}),t.jsx("span",{className:"sr-only",children:"Toggle theme"})]})};export{T as G,j as L,N as T};
