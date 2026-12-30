import{j as t}from"./i18n.RrWt5I1P.js";import{r as x}from"./index.DhY--VwN.js";import{B as h}from"./button.PmOSx0o_.js";import{c as d}from"./utils.CBfrqCZ4.js";import{c as s}from"./createLucideIcon.D56z8Kjj.js";/**
 * @license lucide-react v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],y=s("check",l);/**
 * @license lucide-react v0.545.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],f=s("copy",u);function _({text:o,copyLabel:c,copiedLabel:r,className:a,variant:n="outline",size:i="sm"}){const[p,e]=x.useState(!1),m=async()=>{try{await navigator.clipboard.writeText(o),e(!0),setTimeout(()=>e(!1),1800)}catch{}};return t.jsx(h,{type:"button",variant:n,size:i,onClick:m,className:d("h-7 shrink-0 gap-1.5 px-2.5 font-mono text-xs",a),children:p?t.jsxs(t.Fragment,{children:[t.jsx(y,{className:"size-3.5 text-emerald-500"}),t.jsx("span",{children:r})]}):t.jsxs(t.Fragment,{children:[t.jsx(f,{className:"size-3.5"}),t.jsx("span",{children:c})]})})}export{_ as C};
