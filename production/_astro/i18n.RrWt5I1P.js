import{r as c}from"./index.DhY--VwN.js";var l={exports:{}},o={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w;function E(){if(w)return o;w=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function a(i,n,t){var s=null;if(t!==void 0&&(s=""+t),n.key!==void 0&&(s=""+n.key),"key"in n){t={};for(var u in n)u!=="key"&&(t[u]=n[u])}else t=n;return n=t.ref,{$$typeof:r,type:i,key:s,ref:n!==void 0?n:null,props:t}}return o.Fragment=e,o.jsx=a,o.jsxs=a,o}var f;function h(){return f||(f=1,l.exports=E()),l.exports}var x=h();const m="unixwin-lang",d="unixwin:lang-change";function p(){if(typeof window>"u")return"en";const e=new URLSearchParams(window.location.search).get("lang");if(e==="zh"||e==="en")return e;const a=window.localStorage.getItem(m);return a==="zh"||a==="en"?a:"en"}function v(r){if(typeof window>"u")return;window.localStorage.setItem(m,r),document.documentElement.lang=r==="zh"?"zh-CN":"en";const e=new URL(window.location.href);r==="en"?e.searchParams.delete("lang"):e.searchParams.set("lang",r),window.history.replaceState({},"",e.toString()),window.dispatchEvent(new CustomEvent(d,{detail:r}))}function g(){const[r,e]=c.useState("en");return c.useEffect(()=>{const a=p();e(a),document.documentElement.lang=a==="zh"?"zh-CN":"en";const i=n=>{const t=n;(t.detail==="en"||t.detail==="zh")&&e(t.detail)};return window.addEventListener(d,i),()=>window.removeEventListener(d,i)},[]),[r,v]}export{x as j,g as u};
