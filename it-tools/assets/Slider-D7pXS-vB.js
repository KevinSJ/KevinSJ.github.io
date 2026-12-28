import{Ct as e,H as t,M as n,P as r,R as i,V as a,i as o,k as s,lt as c,t as l,tt as u,vt as d,y as f}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{c as p,d as m,h,m as g,n as _,s as v,u as y}from"./use-theme-DhsjZbrd.js";import{t as b}from"./light-CLwlD-S_.js";import{n as x,t as S}from"./delegate-CJ0pWS92.js";import{t as C}from"./use-merged-state-CdGQFudn.js";import{t as w}from"./use-is-mounted-DNb1Dvbn.js";import{i as T,n as E,r as D,t as O}from"./Follower-BPLDfX1F.js";import{t as k}from"./call-fCmD0dxi.js";import{r as A}from"./resolve-slot-BFXBVpe1.js";import{t as ee}from"./use-config-DExXFrz7.js";import{t as j}from"./use-css-vars-class-BbDgGg-c.js";import{n as te}from"./use-form-item-B5ThJwlR.js";import{t as M}from"./fade-in-scale-up.cssr-B_bhh4NU.js";import{t as N}from"./_common-dGl-dGqd.js";function P(e){let{railColor:t,primaryColor:n,baseColor:r,cardColor:i,modalColor:a,popoverColor:o,borderRadius:s,fontSize:c,opacityDisabled:l}=e;return Object.assign(Object.assign({},N),{fontSize:c,markFontSize:c,railColor:t,railColorHover:t,fillColor:n,fillColorHover:n,opacityDisabled:l,handleColor:`#FFF`,dotColor:i,dotColorModal:a,dotColorPopover:o,handleBoxShadow:`0 1px 4px 0 rgba(0, 0, 0, 0.3), inset 0 0 1px 0 rgba(0, 0, 0, 0.05)`,handleBoxShadowHover:`0 1px 4px 0 rgba(0, 0, 0, 0.3), inset 0 0 1px 0 rgba(0, 0, 0, 0.05)`,handleBoxShadowActive:`0 1px 4px 0 rgba(0, 0, 0, 0.3), inset 0 0 1px 0 rgba(0, 0, 0, 0.05)`,handleBoxShadowFocus:`0 1px 4px 0 rgba(0, 0, 0, 0.3), inset 0 0 1px 0 rgba(0, 0, 0, 0.05)`,indicatorColor:`rgba(0, 0, 0, .85)`,indicatorBoxShadow:`0 2px 8px 0 rgba(0, 0, 0, 0.12)`,indicatorTextColor:r,indicatorBorderRadius:s,dotBorder:`2px solid ${t}`,dotBorderActive:`2px solid ${n}`,dotBoxShadow:``})}var ne={name:`Slider`,common:b,self:P},re=v([p(`slider`,`
 display: block;
 padding: calc((var(--n-handle-size) - var(--n-rail-height)) / 2) 0;
 position: relative;
 z-index: 0;
 width: 100%;
 cursor: pointer;
 user-select: none;
 -webkit-user-select: none;
 `,[m(`reverse`,[p(`slider-handles`,[p(`slider-handle-wrapper`,`
 transform: translate(50%, -50%);
 `)]),p(`slider-dots`,[p(`slider-dot`,`
 transform: translateX(50%, -50%);
 `)]),m(`vertical`,[p(`slider-handles`,[p(`slider-handle-wrapper`,`
 transform: translate(-50%, -50%);
 `)]),p(`slider-marks`,[p(`slider-mark`,`
 transform: translateY(calc(-50% + var(--n-dot-height) / 2));
 `)]),p(`slider-dots`,[p(`slider-dot`,`
 transform: translateX(-50%) translateY(0);
 `)])])]),m(`vertical`,`
 box-sizing: content-box;
 padding: 0 calc((var(--n-handle-size) - var(--n-rail-height)) / 2);
 width: var(--n-rail-width-vertical);
 height: 100%;
 `,[p(`slider-handles`,`
 top: calc(var(--n-handle-size) / 2);
 right: 0;
 bottom: calc(var(--n-handle-size) / 2);
 left: 0;
 `,[p(`slider-handle-wrapper`,`
 top: unset;
 left: 50%;
 transform: translate(-50%, 50%);
 `)]),p(`slider-rail`,`
 height: 100%;
 `,[y(`fill`,`
 top: unset;
 right: 0;
 bottom: unset;
 left: 0;
 `)]),m(`with-mark`,`
 width: var(--n-rail-width-vertical);
 margin: 0 32px 0 8px;
 `),p(`slider-marks`,`
 top: calc(var(--n-handle-size) / 2);
 right: unset;
 bottom: calc(var(--n-handle-size) / 2);
 left: 22px;
 font-size: var(--n-mark-font-size);
 `,[p(`slider-mark`,`
 transform: translateY(50%);
 white-space: nowrap;
 `)]),p(`slider-dots`,`
 top: calc(var(--n-handle-size) / 2);
 right: unset;
 bottom: calc(var(--n-handle-size) / 2);
 left: 50%;
 `,[p(`slider-dot`,`
 transform: translateX(-50%) translateY(50%);
 `)])]),m(`disabled`,`
 cursor: not-allowed;
 opacity: var(--n-opacity-disabled);
 `,[p(`slider-handle`,`
 cursor: not-allowed;
 `)]),m(`with-mark`,`
 width: 100%;
 margin: 8px 0 32px 0;
 `),v(`&:hover`,[p(`slider-rail`,{backgroundColor:`var(--n-rail-color-hover)`},[y(`fill`,{backgroundColor:`var(--n-fill-color-hover)`})]),p(`slider-handle`,{boxShadow:`var(--n-handle-box-shadow-hover)`})]),m(`active`,[p(`slider-rail`,{backgroundColor:`var(--n-rail-color-hover)`},[y(`fill`,{backgroundColor:`var(--n-fill-color-hover)`})]),p(`slider-handle`,{boxShadow:`var(--n-handle-box-shadow-hover)`})]),p(`slider-marks`,`
 position: absolute;
 top: 18px;
 left: calc(var(--n-handle-size) / 2);
 right: calc(var(--n-handle-size) / 2);
 `,[p(`slider-mark`,`
 position: absolute;
 transform: translateX(-50%);
 white-space: nowrap;
 `)]),p(`slider-rail`,`
 width: 100%;
 position: relative;
 height: var(--n-rail-height);
 background-color: var(--n-rail-color);
 transition: background-color .3s var(--n-bezier);
 border-radius: calc(var(--n-rail-height) / 2);
 `,[y(`fill`,`
 position: absolute;
 top: 0;
 bottom: 0;
 border-radius: calc(var(--n-rail-height) / 2);
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-fill-color);
 `)]),p(`slider-handles`,`
 position: absolute;
 top: 0;
 right: calc(var(--n-handle-size) / 2);
 bottom: 0;
 left: calc(var(--n-handle-size) / 2);
 `,[p(`slider-handle-wrapper`,`
 outline: none;
 position: absolute;
 top: 50%;
 transform: translate(-50%, -50%);
 cursor: pointer;
 display: flex;
 `,[p(`slider-handle`,`
 height: var(--n-handle-size);
 width: var(--n-handle-size);
 border-radius: 50%;
 overflow: hidden;
 transition: box-shadow .2s var(--n-bezier), background-color .3s var(--n-bezier);
 background-color: var(--n-handle-color);
 box-shadow: var(--n-handle-box-shadow);
 `,[v(`&:hover`,`
 box-shadow: var(--n-handle-box-shadow-hover);
 `)]),v(`&:focus`,[p(`slider-handle`,`
 box-shadow: var(--n-handle-box-shadow-focus);
 `,[v(`&:hover`,`
 box-shadow: var(--n-handle-box-shadow-active);
 `)])])])]),p(`slider-dots`,`
 position: absolute;
 top: 50%;
 left: calc(var(--n-handle-size) / 2);
 right: calc(var(--n-handle-size) / 2);
 `,[m(`transition-disabled`,[p(`slider-dot`,`transition: none;`)]),p(`slider-dot`,`
 transition:
 border-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 position: absolute;
 transform: translate(-50%, -50%);
 height: var(--n-dot-height);
 width: var(--n-dot-width);
 border-radius: var(--n-dot-border-radius);
 overflow: hidden;
 box-sizing: border-box;
 border: var(--n-dot-border);
 background-color: var(--n-dot-color);
 `,[m(`active`,`border: var(--n-dot-border-active);`)])])]),p(`slider-handle-indicator`,`
 font-size: var(--n-font-size);
 padding: 6px 10px;
 border-radius: var(--n-indicator-border-radius);
 color: var(--n-indicator-text-color);
 background-color: var(--n-indicator-color);
 box-shadow: var(--n-indicator-box-shadow);
 `,[M()]),p(`slider-handle-indicator`,`
 font-size: var(--n-font-size);
 padding: 6px 10px;
 border-radius: var(--n-indicator-border-radius);
 color: var(--n-indicator-text-color);
 background-color: var(--n-indicator-color);
 box-shadow: var(--n-indicator-box-shadow);
 `,[m(`top`,`
 margin-bottom: 12px;
 `),m(`right`,`
 margin-left: 12px;
 `),m(`bottom`,`
 margin-top: 12px;
 `),m(`left`,`
 margin-right: 12px;
 `),M()]),g(p(`slider`,[p(`slider-dot`,`background-color: var(--n-dot-color-modal);`)])),h(p(`slider`,[p(`slider-dot`,`background-color: var(--n-dot-color-popover);`)]))]);r();function ie(e){return window.TouchEvent&&e instanceof window.TouchEvent}function F(){let e=new Map;return t(()=>{e.clear()}),[e,t=>n=>{e.set(t,n)}]}r(),c(),o();var ae=0,I=s({name:`Slider`,props:Object.assign(Object.assign({},_.props),{to:T.propTo,defaultValue:{type:[Number,Array],default:0},marks:Object,disabled:{type:Boolean,default:void 0},formatTooltip:Function,keyboard:{type:Boolean,default:!0},min:{type:Number,default:0},max:{type:Number,default:100},step:{type:[Number,String],default:1},range:Boolean,value:[Number,Array],placement:String,showTooltip:{type:Boolean,default:void 0},tooltip:{type:Boolean,default:!0},vertical:Boolean,reverse:Boolean,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onDragstart:[Function],onDragend:[Function]}),slots:Object,setup(t){let{mergedClsPrefixRef:n,namespaceRef:r,inlineThemeDisabled:o}=ee(t),s=_(`Slider`,`-slider`,re,ne,t,n),c=d(null),[l,p]=F(),[m,h]=F(),g=d(new Set),v=te(t),{mergedDisabledRef:y}=v,b=f(()=>{let{step:e}=t;if(Number(e)<=0||e===`mark`)return 0;let n=e.toString(),r=0;return n.includes(`.`)&&(r=n.length-n.indexOf(`.`)-1),r}),E=d(t.defaultValue),D=C(e(t,`value`),E),O=f(()=>{let{value:e}=D;return(t.range?e:[e]).map(K)}),A=f(()=>O.value.length>2),M=f(()=>t.placement===void 0?t.vertical?`right`:`top`:t.placement),N=f(()=>{let{marks:e}=t;return e?Object.keys(e).map(Number.parseFloat):null}),P=d(-1),I=d(-1),L=d(-1),R=d(!1),z=d(!1),B=f(()=>{let{vertical:e,reverse:n}=t;return e?n?`top`:`bottom`:n?`right`:`left`}),oe=f(()=>{if(A.value)return;let e=O.value,n=q(t.range?Math.min(...e):t.min),r=q(t.range?Math.max(...e):e[0]),{value:i}=B;return t.vertical?{[i]:`${n}%`,height:`${r-n}%`}:{[i]:`${n}%`,width:`${r-n}%`}}),se=f(()=>{let e=[],{marks:n}=t;if(n){let r=O.value.slice();r.sort((e,t)=>e-t);let{value:i}=B,{value:a}=A,{range:o}=t,s=a?()=>!1:e=>o?e>=r[0]&&e<=r[r.length-1]:e<=r[0];for(let t of Object.keys(n)){let r=Number(t);e.push({active:s(r),key:r,label:n[t],style:{[i]:`${q(r)}%`}})}}return e});function ce(e,t){let n=q(e),{value:r}=B;return{[r]:`${n}%`,zIndex:+(t===P.value)}}function V(e){return t.showTooltip||L.value===e||P.value===e&&R.value}function le(e){return R.value?!(P.value===e&&I.value===e):!0}function ue(e){var t;~e&&(P.value=e,(t=l.get(e))==null||t.focus())}function de(){m.forEach((e,t)=>{V(t)&&e.syncPosition()})}function H(e){let{"onUpdate:value":n,onUpdateValue:r}=t,{nTriggerFormInput:i,nTriggerFormChange:a}=v;r&&k(r,e),n&&k(n,e),E.value=e,i(),a()}function U(e){let{range:n}=t;if(n){if(Array.isArray(e)){let{value:t}=O;e.join()!==t.join()&&H(e)}}else Array.isArray(e)||O.value[0]!==e&&H(e)}function W(e,n){if(t.range){let t=O.value.slice();t.splice(n,1,e),U(t)}else U(e)}function G(e,n,r){let i=r!==void 0;r||=e-n>0?1:-1;let a=N.value||[],{step:o}=t;if(o===`mark`){let t=J(e,a.concat(n),i?r:void 0);return t?t.value:n}if(o<=0)return n;let{value:s}=b,c;if(i){let e=Number((n/o).toFixed(s)),t=Math.floor(e),i=e>t?t:t-1,l=e<t?t:t+1;c=J(n,[Number((i*o).toFixed(s)),Number((l*o).toFixed(s)),...a],r)}else{let t=pe(e);c=J(e,[...a,t])}return c?K(c.value):n}function K(e){return Math.min(t.max,Math.max(t.min,e))}function q(e){let{max:n,min:r}=t;return(e-r)/(n-r)*100}function fe(e){let{max:n,min:r}=t;return r+(n-r)*e}function pe(e){let{step:n,min:r}=t;if(Number(n)<=0||n===`mark`)return e;let i=Math.round((e-r)/n)*n+r;return Number(i.toFixed(b.value))}function J(e,t=N.value,n){if(!t?.length)return null;let r=null,i=-1;for(;++i<t.length;){let a=t[i]-e,o=Math.abs(a);(n===void 0||a*n>0)&&(r===null||o<r.distance)&&(r={index:i,distance:o,value:t[i]})}return r}function Y(e){let n=c.value;if(!n)return;let r=ie(e)?e.touches[0]:e,i=n.getBoundingClientRect(),a;return a=t.vertical?(i.bottom-r.clientY)/i.height:(r.clientX-i.left)/i.width,t.reverse&&(a=1-a),fe(a)}function me(e){if(y.value||!t.keyboard)return;let{vertical:n,reverse:r}=t;switch(e.key){case`ArrowUp`:e.preventDefault(),X(n&&r?-1:1);break;case`ArrowRight`:e.preventDefault(),X(!n&&r?-1:1);break;case`ArrowDown`:e.preventDefault(),X(n&&r?1:-1);break;case`ArrowLeft`:e.preventDefault(),X(!n&&r?1:-1);break}}function X(e){let n=P.value;if(n===-1)return;let{step:r}=t,i=O.value[n];W(G(Number(r)<=0||r===`mark`?i:i+r*e,i,e>0?1:-1),n)}function he(e){if(y.value||!ie(e)&&e.button!==ae)return;let n=Y(e);if(n===void 0)return;let r=O.value.slice(),i=t.range?J(n,r)?.index??-1:0;i!==-1&&(e.preventDefault(),ue(i),ge(),W(G(n,O.value[i]),i))}function ge(){R.value||(R.value=!0,t.onDragstart&&k(t.onDragstart),x(`touchend`,document,$),x(`mouseup`,document,$),x(`touchmove`,document,Q),x(`mousemove`,document,Q))}function Z(){R.value&&(R.value=!1,t.onDragend&&k(t.onDragend),S(`touchend`,document,$),S(`mouseup`,document,$),S(`touchmove`,document,Q),S(`mousemove`,document,Q))}function Q(e){let{value:t}=P;if(!R.value||t===-1){Z();return}let n=Y(e);n!==void 0&&W(G(n,O.value[t]),t)}function $(){Z()}function _e(e){P.value=e,y.value||(L.value=e)}function ve(e){P.value===e&&(P.value=-1,Z()),L.value===e&&(L.value=-1)}function ye(e){L.value=e}function be(e){L.value===e&&(L.value=-1)}u(P,(e,t)=>void i(()=>I.value=t)),u(D,()=>{if(t.marks){if(z.value)return;z.value=!0,i(()=>{z.value=!1})}i(de)}),a(()=>{Z()});let xe=f(()=>{let{self:{markFontSize:e,railColor:t,railColorHover:n,fillColor:r,fillColorHover:i,handleColor:a,opacityDisabled:o,dotColor:c,dotColorModal:l,handleBoxShadow:u,handleBoxShadowHover:d,handleBoxShadowActive:f,handleBoxShadowFocus:p,dotBorder:m,dotBoxShadow:h,railHeight:g,railWidthVertical:_,handleSize:v,dotHeight:y,dotWidth:b,dotBorderRadius:x,fontSize:S,dotBorderActive:C,dotColorPopover:w},common:{cubicBezierEaseInOut:T}}=s.value;return{"--n-bezier":T,"--n-dot-border":m,"--n-dot-border-active":C,"--n-dot-border-radius":x,"--n-dot-box-shadow":h,"--n-dot-color":c,"--n-dot-color-modal":l,"--n-dot-color-popover":w,"--n-dot-height":y,"--n-dot-width":b,"--n-fill-color":r,"--n-fill-color-hover":i,"--n-font-size":S,"--n-handle-box-shadow":u,"--n-handle-box-shadow-active":f,"--n-handle-box-shadow-focus":p,"--n-handle-box-shadow-hover":d,"--n-handle-color":a,"--n-handle-size":v,"--n-opacity-disabled":o,"--n-rail-color":t,"--n-rail-color-hover":n,"--n-rail-height":g,"--n-rail-width-vertical":_,"--n-mark-font-size":e}}),Se=o?j(`slider`,void 0,xe,t):void 0,Ce=f(()=>{let{self:{fontSize:e,indicatorColor:t,indicatorBoxShadow:n,indicatorTextColor:r,indicatorBorderRadius:i}}=s.value;return{"--n-font-size":e,"--n-indicator-border-radius":i,"--n-indicator-box-shadow":n,"--n-indicator-color":t,"--n-indicator-text-color":r}}),we=o?j(`slider-indicator`,void 0,Ce,t):void 0;return{mergedClsPrefix:n,namespace:r,uncontrolledValue:E,mergedValue:D,mergedDisabled:y,mergedPlacement:M,isMounted:w(),adjustedTo:T(t),dotTransitionDisabled:z,markInfos:se,isShowTooltip:V,shouldKeepTooltipTransition:le,handleRailRef:c,setHandleRefs:p,setFollowerRefs:h,fillStyle:oe,getHandleStyle:ce,activeIndex:P,arrifiedValues:O,followerEnabledIndexSet:g,handleRailMouseDown:he,handleHandleFocus:_e,handleHandleBlur:ve,handleHandleMouseEnter:ye,handleHandleMouseLeave:be,handleRailKeyDown:me,indicatorCssVars:o?void 0:Ce,indicatorThemeClass:we?.themeClass,indicatorOnRender:we?.onRender,cssVars:o?void 0:xe,themeClass:Se?.themeClass,onRender:Se?.onRender}},render(){var e;let{mergedClsPrefix:t,themeClass:r,formatTooltip:i}=this;return(e=this.onRender)==null||e.call(this),n(`div`,{class:[`${t}-slider`,r,{[`${t}-slider--disabled`]:this.mergedDisabled,[`${t}-slider--active`]:this.activeIndex!==-1,[`${t}-slider--with-mark`]:this.marks,[`${t}-slider--vertical`]:this.vertical,[`${t}-slider--reverse`]:this.reverse}],style:this.cssVars,onKeydown:this.handleRailKeyDown,onMousedown:this.handleRailMouseDown,onTouchstart:this.handleRailMouseDown},n(`div`,{class:`${t}-slider-rail`},n(`div`,{class:`${t}-slider-rail__fill`,style:this.fillStyle}),this.marks?n(`div`,{class:[`${t}-slider-dots`,this.dotTransitionDisabled&&`${t}-slider-dots--transition-disabled`]},this.markInfos.map(e=>n(`div`,{key:e.key,class:[`${t}-slider-dot`,{[`${t}-slider-dot--active`]:e.active}],style:e.style}))):null,n(`div`,{ref:`handleRailRef`,class:`${t}-slider-handles`},this.arrifiedValues.map((e,r)=>{let a=this.isShowTooltip(r);return n(D,null,{default:()=>[n(E,null,{default:()=>n(`div`,{ref:this.setHandleRefs(r),class:`${t}-slider-handle-wrapper`,tabindex:this.mergedDisabled?-1:0,role:`slider`,"aria-valuenow":e,"aria-valuemin":this.min,"aria-valuemax":this.max,"aria-orientation":this.vertical?`vertical`:`horizontal`,"aria-disabled":this.disabled,style:this.getHandleStyle(e,r),onFocus:()=>{this.handleHandleFocus(r)},onBlur:()=>{this.handleHandleBlur(r)},onMouseenter:()=>{this.handleHandleMouseEnter(r)},onMouseleave:()=>{this.handleHandleMouseLeave(r)}},A(this.$slots.thumb,()=>[n(`div`,{class:`${t}-slider-handle`})]))}),this.tooltip&&n(O,{ref:this.setFollowerRefs(r),show:a,to:this.adjustedTo,enabled:this.showTooltip&&!this.range||this.followerEnabledIndexSet.has(r),teleportDisabled:this.adjustedTo===T.tdkey,placement:this.mergedPlacement,containerClass:this.namespace},{default:()=>n(l,{name:`fade-in-scale-up-transition`,appear:this.isMounted,css:this.shouldKeepTooltipTransition(r),onEnter:()=>{this.followerEnabledIndexSet.add(r)},onAfterLeave:()=>{this.followerEnabledIndexSet.delete(r)}},{default:()=>{var r;return a?((r=this.indicatorOnRender)==null||r.call(this),n(`div`,{class:[`${t}-slider-handle-indicator`,this.indicatorThemeClass,`${t}-slider-handle-indicator--${this.mergedPlacement}`],style:this.indicatorCssVars},typeof i==`function`?i(e):e)):null}})})]})})),this.marks?n(`div`,{class:`${t}-slider-marks`},this.markInfos.map(e=>n(`div`,{key:e.key,class:`${t}-slider-mark`,style:e.style},typeof e.label==`function`?e.label():e.label))):null))}});export{I as t};