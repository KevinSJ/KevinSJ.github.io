import{$t as e,C as t,Dt as n,E as r,Ft as i,G as a,K as o,P as s,R as c,S as l,W as u,b as d,it as f,k as p,lt as m,m as h,vt as g,x as _}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{t as v}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as y}from"./c-button-CiRXARSn.js";import{n as b}from"./vue-i18n.runtime-DYrrSVxH.js";s(),m(),i();var x={class:`flex flex-col`},S=[`title`],C=`
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    html, body {
      margin: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
      outline: none;
    }
  </style>
</head>
<body tabindex="0">
<script>
(function () {
  const colors = ["#ffffff", "#000000", "#ff0000", "#00ff00", "#0000ff"];
  let i = 0;
  function setColor() {
    document.body.style.background = colors[i];
  }
  function next() {
    i = (i + 1) % colors.length;
    setColor();
  }
  function prev() {
    i = (i - 1 + colors.length) % colors.length;
    setColor();
  }
  function focusBody() {
    document.body.focus();
  }
  setColor();
  focusBody();
  document.body.addEventListener("click", () => {
    focusBody();
    next();
  });
  document.addEventListener("fullscreenchange", focusBody);
  document.addEventListener("keydown", (e) => {
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
      case " ":
        e.preventDefault();
        next();
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        prev();
        break;
    }
  });
})();
<\/script>
</body>
</html>
`,w=v(p({__name:`dead-pixel`,setup(i){let{t:s}=b(),p=g(!1),m=g(null);async function v(){p.value=!0,await c();let e=m.value;e&&(e.onload=async()=>{try{await e.requestFullscreen()}catch(e){console.warn(`Fullscreen failed`,e)}})}function w(){!document.fullscreenElement&&p.value&&(p.value=!1)}return u(()=>{document.addEventListener(`fullscreenchange`,w)}),a(()=>{document.removeEventListener(`fullscreenchange`,w)}),(i,a)=>{let c=y;return o(),t(h,null,[d(`div`,x,[d(`p`,null,e(n(s)(`tools.dead-pixel.texts.tag-keyboard-shortcuts`)),1),d(`ul`,null,[d(`li`,null,[d(`strong`,null,e(n(s)(`tools.dead-pixel.texts.tag-arrow-right-arrow-down-space`)),1),r(e(n(s)(`tools.dead-pixel.texts.tag-next-color`)),1)]),d(`li`,null,[d(`strong`,null,e(n(s)(`tools.dead-pixel.texts.tag-arrow-left-arrow-up`)),1),r(e(n(s)(`tools.dead-pixel.texts.tag-previous-color`)),1)]),d(`li`,null,[d(`strong`,null,e(n(s)(`tools.dead-pixel.texts.tag-esc`)),1),r(e(n(s)(`tools.dead-pixel.texts.tag-exit-dead-pixel-mode`)),1)])]),p.value?l(``,!0):(o(),_(c,{key:0,class:`mx-auto`,onClick:v},{default:f(()=>[r(e(n(s)(`tools.dead-pixel.texts.tag-start-dead-pixel`)),1)]),_:1}))]),p.value?(o(),t(`iframe`,{key:0,ref_key:`iframeRef`,ref:m,title:n(s)(`tools.dead-pixel.texts.title-dead-pixel-iframe`),class:`dead-pixel-iframe`,srcdoc:C,allow:`fullscreen`},null,8,S)):l(``,!0)],64)}}}),[[`__scopeId`,`data-v-cf285d4a`]]);export{w as default};