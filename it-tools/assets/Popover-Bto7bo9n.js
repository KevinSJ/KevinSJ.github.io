import{Ct as e,F as t,L as n,M as r,P as i,V as a,_ as o,at as s,i as c,k as l,lt as u,m as d,nt as f,q as p,t as m,tt as h,u as g,v as _,vt as v,y}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{c as b,d as x,f as S,l as C,n as w,s as T,t as E,u as D}from"./use-theme-DhsjZbrd.js";import{t as ee}from"./use-rtl-BBZmRy3c.js";import{a as O,n as k}from"./Scrollbar-DLoTxDsS.js";import{t as A}from"./light-CLwlD-S_.js";import{n as j,t as M}from"./delegate-CJ0pWS92.js";import{t as N}from"./use-memo-CVY-m55F.js";import{t as te}from"./use-merged-state-CdGQFudn.js";import{t as P}from"./use-is-mounted-DNb1Dvbn.js";import{t as F}from"./use-compitable-Bk-MfS5r.js";import{i as I,n as L,r as R,t as z}from"./Follower-BPLDfX1F.js";import{a as ne,l as re,n as B,o as ie}from"./src-Cwj2xWmE.js";import{t as ae}from"./clickoutside-EYrQQIK3.js";import{i as oe,n as se,t as ce}from"./keep-yLD2jc9V.js";import{t as V}from"./format-length-D2OO_crk.js";import{t as H}from"./call-fCmD0dxi.js";import{a as U,n as W}from"./resolve-slot-BFXBVpe1.js";import{t as le}from"./use-config-DExXFrz7.js";import{t as ue}from"./use-css-vars-class-BbDgGg-c.js";import{t as de}from"./map-Dzm-gGp9.js";import{t as fe}from"./light-DA38hYdJ.js";var G=`@@mmoContext`,pe={mounted(e,{value:t}){e[G]={handler:void 0},typeof t==`function`&&(e[G].handler=t,j(`mousemoveoutside`,e,t))},updated(e,{value:t}){let n=e[G];typeof t==`function`?n.handler?n.handler!==t&&(M(`mousemoveoutside`,e,n.handler),n.handler=t,j(`mousemoveoutside`,e,t)):(e[G].handler=t,j(`mousemoveoutside`,e,t)):n.handler&&=(M(`mousemoveoutside`,e,n.handler),void 0)},unmounted(e){let{handler:t}=e[G];t&&M(`mousemoveoutside`,e,t),e[G].handler=void 0}},K;function me(){return K===void 0&&(K=navigator.userAgent.includes(`Node.js`)||navigator.userAgent.includes(`jsdom`)),K}var he={space:`6px`,spaceArrow:`10px`,arrowOffset:`10px`,arrowOffsetVertical:`10px`,arrowHeight:`6px`,padding:`8px 14px`};function q(e){let{boxShadow2:t,popoverColor:n,textColor2:r,borderRadius:i,fontSize:a,dividerColor:o}=e;return Object.assign(Object.assign({},he),{fontSize:a,borderRadius:i,color:n,dividerColor:o,textColor:r,boxShadow:t})}var J=E({name:`Popover`,common:A,peers:{Scrollbar:fe},self:q}),Y={top:`bottom`,bottom:`top`,left:`right`,right:`left`},X=`var(--n-arrow-height) * 1.414`,ge=T([b(`popover`,`
 transition:
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 position: relative;
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 box-shadow: var(--n-box-shadow);
 word-break: break-word;
 `,[T(`>`,[b(`scrollbar`,`
 height: inherit;
 max-height: inherit;
 `)]),S(`raw`,`
 background-color: var(--n-color);
 border-radius: var(--n-border-radius);
 `,[S(`scrollable`,[S(`show-header-or-footer`,`padding: var(--n-padding);`)])]),D(`header`,`
 padding: var(--n-padding);
 border-bottom: 1px solid var(--n-divider-color);
 transition: border-color .3s var(--n-bezier);
 `),D(`footer`,`
 padding: var(--n-padding);
 border-top: 1px solid var(--n-divider-color);
 transition: border-color .3s var(--n-bezier);
 `),x(`scrollable, show-header-or-footer`,[D(`content`,`
 padding: var(--n-padding);
 `)])]),b(`popover-shared`,`
 transform-origin: inherit;
 `,[b(`popover-arrow-wrapper`,`
 position: absolute;
 overflow: hidden;
 pointer-events: none;
 `,[b(`popover-arrow`,`
 transition: background-color .3s var(--n-bezier);
 position: absolute;
 display: block;
 width: calc(${X});
 height: calc(${X});
 box-shadow: 0 0 8px 0 rgba(0, 0, 0, .12);
 transform: rotate(45deg);
 background-color: var(--n-color);
 pointer-events: all;
 `)]),T(`&.popover-transition-enter-from, &.popover-transition-leave-to`,`
 opacity: 0;
 transform: scale(.85);
 `),T(`&.popover-transition-enter-to, &.popover-transition-leave-from`,`
 transform: scale(1);
 opacity: 1;
 `),T(`&.popover-transition-enter-active`,`
 transition:
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .15s var(--n-bezier-ease-out),
 transform .15s var(--n-bezier-ease-out);
 `),T(`&.popover-transition-leave-active`,`
 transition:
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .15s var(--n-bezier-ease-in),
 transform .15s var(--n-bezier-ease-in);
 `)]),Q(`top-start`,`
 top: calc(${X} / -2);
 left: calc(${Z(`top-start`)} - var(--v-offset-left));
 `),Q(`top`,`
 top: calc(${X} / -2);
 transform: translateX(calc(${X} / -2)) rotate(45deg);
 left: 50%;
 `),Q(`top-end`,`
 top: calc(${X} / -2);
 right: calc(${Z(`top-end`)} + var(--v-offset-left));
 `),Q(`bottom-start`,`
 bottom: calc(${X} / -2);
 left: calc(${Z(`bottom-start`)} - var(--v-offset-left));
 `),Q(`bottom`,`
 bottom: calc(${X} / -2);
 transform: translateX(calc(${X} / -2)) rotate(45deg);
 left: 50%;
 `),Q(`bottom-end`,`
 bottom: calc(${X} / -2);
 right: calc(${Z(`bottom-end`)} + var(--v-offset-left));
 `),Q(`left-start`,`
 left: calc(${X} / -2);
 top: calc(${Z(`left-start`)} - var(--v-offset-top));
 `),Q(`left`,`
 left: calc(${X} / -2);
 transform: translateY(calc(${X} / -2)) rotate(45deg);
 top: 50%;
 `),Q(`left-end`,`
 left: calc(${X} / -2);
 bottom: calc(${Z(`left-end`)} + var(--v-offset-top));
 `),Q(`right-start`,`
 right: calc(${X} / -2);
 top: calc(${Z(`right-start`)} - var(--v-offset-top));
 `),Q(`right`,`
 right: calc(${X} / -2);
 transform: translateY(calc(${X} / -2)) rotate(45deg);
 top: 50%;
 `),Q(`right-end`,`
 right: calc(${X} / -2);
 bottom: calc(${Z(`right-end`)} + var(--v-offset-top));
 `),...de({top:[`right-start`,`left-start`],right:[`top-end`,`bottom-end`],bottom:[`right-end`,`left-end`],left:[`top-start`,`bottom-start`]},(e,t)=>{let n=[`right`,`left`].includes(t),r=n?`width`:`height`;return e.map(e=>{let i=e.split(`-`)[1]===`end`,a=`calc((${`var(--v-target-${r}, 0px)`} - ${X}) / 2)`,o=Z(e);return T(`[v-placement="${e}"] >`,[b(`popover-shared`,[x(`center-arrow`,[b(`popover-arrow`,`${t}: calc(max(${a}, ${o}) ${i?`+`:`-`} var(--v-offset-${n?`left`:`top`}));`)])])])})})]);function Z(e){return[`top`,`bottom`].includes(e.split(`-`)[0])?`var(--n-arrow-offset)`:`var(--n-arrow-offset-vertical)`}function Q(e,t){let n=e.split(`-`)[0],r=[`top`,`bottom`].includes(n)?`height: var(--n-space-arrow);`:`width: var(--n-space-arrow);`;return T(`[v-placement="${e}"] >`,[b(`popover-shared`,`
 margin-${Y[n]}: var(--n-space);
 `,[x(`show-arrow`,`
 margin-${Y[n]}: var(--n-space-arrow);
 `),x(`overlap`,`
 margin: 0;
 `),C(`popover-arrow-wrapper`,`
 right: 0;
 left: 0;
 top: 0;
 bottom: 0;
 ${n}: 100%;
 ${Y[n]}: auto;
 ${r}
 `,[b(`popover-arrow`,t)])])])}i(),u(),c();var _e=Object.assign(Object.assign({},w.props),{to:I.propTo,show:Boolean,trigger:String,showArrow:Boolean,delay:Number,duration:Number,raw:Boolean,arrowPointToCenter:Boolean,arrowClass:String,arrowStyle:[String,Object],arrowWrapperClass:String,arrowWrapperStyle:[String,Object],displayDirective:String,x:Number,y:Number,flip:Boolean,overlap:Boolean,placement:String,width:[Number,String],keepAliveOnHover:Boolean,scrollable:Boolean,contentClass:String,contentStyle:[Object,String],headerClass:String,headerStyle:[Object,String],footerClass:String,footerStyle:[Object,String],internalDeactivateImmediately:Boolean,animated:Boolean,onClickoutside:Function,internalTrapFocus:Boolean,internalOnAfterLeave:Function,minWidth:Number,maxWidth:Number});function $({arrowClass:e,arrowStyle:t,arrowWrapperClass:n,arrowWrapperStyle:i,clsPrefix:a}){return r(`div`,{key:`__popover-arrow__`,style:i,class:[`${a}-popover-arrow-wrapper`,n]},r(`div`,{class:[`${a}-popover-arrow`,e],style:t}))}var ve=l({name:`PopoverBody`,inheritAttrs:!1,props:_e,setup(i,{slots:o,attrs:c}){let{namespaceRef:l,mergedClsPrefixRef:u,inlineThemeDisabled:m,mergedRtlRef:_}=le(i),b=w(`Popover`,`-popover`,ge,J,i,u),x=ee(`Popover`,_,u),S=v(null),C=t(`NPopover`),T=v(null),E=v(i.show),D=v(!1);f(()=>{let{show:e}=i;e&&!me()&&!i.internalDeactivateImmediately&&(D.value=!0)});let A=y(()=>{let{trigger:e,onClickoutside:t}=i,n=[],{positionManuallyRef:{value:r}}=C;return r||(e===`click`&&!t&&n.push([ae,R,void 0,{capture:!0}]),e===`hover`&&n.push([pe,L])),t&&n.push([ae,R,void 0,{capture:!0}]),(i.displayDirective===`show`||i.animated&&D.value)&&n.push([g,i.show]),n}),j=y(()=>{let{common:{cubicBezierEaseInOut:e,cubicBezierEaseIn:t,cubicBezierEaseOut:n},self:{space:r,spaceArrow:i,padding:a,fontSize:o,textColor:s,dividerColor:c,color:l,boxShadow:u,borderRadius:d,arrowHeight:f,arrowOffset:p,arrowOffsetVertical:m}}=b.value;return{"--n-box-shadow":u,"--n-bezier":e,"--n-bezier-ease-in":t,"--n-bezier-ease-out":n,"--n-font-size":o,"--n-text-color":s,"--n-color":l,"--n-divider-color":c,"--n-border-radius":d,"--n-arrow-height":f,"--n-arrow-offset":p,"--n-arrow-offset-vertical":m,"--n-padding":a,"--n-space":r,"--n-space-arrow":i}}),M=y(()=>{let e=i.width===`trigger`?void 0:V(i.width),t=[];e&&t.push({width:e});let{maxWidth:n,minWidth:r}=i;return n&&t.push({maxWidth:V(n)}),r&&t.push({maxWidth:V(r)}),m||t.push(j.value),t}),N=m?ue(`popover`,void 0,j,i):void 0;C.setBodyInstance({syncPosition:te}),a(()=>{C.setBodyInstance(null)}),h(e(i,`show`),e=>{i.animated||(e?E.value=!0:E.value=!1)});function te(){var e;(e=S.value)==null||e.syncPosition()}function P(e){i.trigger===`hover`&&i.keepAliveOnHover&&i.show&&C.handleMouseEnter(e)}function F(e){i.trigger===`hover`&&i.keepAliveOnHover&&C.handleMouseLeave(e)}function L(e){i.trigger===`hover`&&!z().contains(O(e))&&C.handleMouseMoveOutside(e)}function R(e){(i.trigger===`click`&&!z().contains(O(e))||i.onClickoutside)&&C.handleClickOutside(e)}function z(){return C.getTriggerElement()}p(ne,T),p(re,null),p(ie,null);function B(){if(N?.onRender(),!(i.displayDirective===`show`||i.show||i.animated&&D.value))return null;let e,t=C.internalRenderBodyRef.value,{value:a}=u;if(t)e=t([`${a}-popover-shared`,x?.value&&`${a}-popover--rtl`,N?.themeClass.value,i.overlap&&`${a}-popover-shared--overlap`,i.showArrow&&`${a}-popover-shared--show-arrow`,i.arrowPointToCenter&&`${a}-popover-shared--center-arrow`],T,M.value,P,F);else{let{value:t}=C.extraClassRef,{internalTrapFocus:s}=i,l=!W(o.header)||!W(o.footer),u=()=>{let e=l?r(d,null,U(o.header,e=>e?r(`div`,{class:[`${a}-popover__header`,i.headerClass],style:i.headerStyle},e):null),U(o.default,e=>e?r(`div`,{class:[`${a}-popover__content`,i.contentClass],style:i.contentStyle},o):null),U(o.footer,e=>e?r(`div`,{class:[`${a}-popover__footer`,i.footerClass],style:i.footerStyle},e):null)):i.scrollable?o.default?.call(o):r(`div`,{class:[`${a}-popover__content`,i.contentClass],style:i.contentStyle},o);return[i.scrollable?r(k,{themeOverrides:b.value.peerOverrides.Scrollbar,theme:b.value.peers.Scrollbar,contentClass:l?void 0:`${a}-popover__content ${i.contentClass??``}`,contentStyle:l?void 0:i.contentStyle},{default:()=>e}):e,i.showArrow?$({arrowClass:i.arrowClass,arrowStyle:i.arrowStyle,arrowWrapperClass:i.arrowWrapperClass,arrowWrapperStyle:i.arrowWrapperStyle,clsPrefix:a}):null]};e=r(`div`,n({class:[`${a}-popover`,`${a}-popover-shared`,x?.value&&`${a}-popover--rtl`,N?.themeClass.value,t.map(e=>`${a}-${e}`),{[`${a}-popover--scrollable`]:i.scrollable,[`${a}-popover--show-header-or-footer`]:l,[`${a}-popover--raw`]:i.raw,[`${a}-popover-shared--overlap`]:i.overlap,[`${a}-popover-shared--show-arrow`]:i.showArrow,[`${a}-popover-shared--center-arrow`]:i.arrowPointToCenter}],ref:T,style:M.value,onKeydown:C.handleKeydown,onMouseenter:P,onMouseleave:F},c),s?r(oe,{active:i.show,autoFocus:!0},{default:u}):u())}return s(e,A.value)}return{displayed:D,namespace:l,isMounted:C.isMountedRef,zIndex:C.zIndexRef,followerRef:S,adjustedTo:I(i),followerEnabled:E,renderContentNode:B}},render(){return r(z,{ref:`followerRef`,zIndex:this.zIndex,show:this.show,enabled:this.followerEnabled,to:this.adjustedTo,x:this.x,y:this.y,flip:this.flip,placement:this.placement,containerClass:this.namespace,overlap:this.overlap,width:this.width===`trigger`?`target`:void 0,teleportDisabled:this.adjustedTo===I.tdkey},{default:()=>this.animated?r(m,{name:`popover-transition`,appear:this.isMounted,onEnter:()=>{this.followerEnabled=!0},onAfterLeave:()=>{var e;(e=this.internalOnAfterLeave)==null||e.call(this),this.followerEnabled=!1,this.displayed=!1}},{default:this.renderContentNode}):this.renderContentNode()})}});i(),u();var ye=Object.keys(_e),be={focus:[`onFocus`,`onBlur`],click:[`onClick`],hover:[`onMouseenter`,`onMouseleave`],manual:[],nested:[`onFocus`,`onBlur`,`onMouseenter`,`onMouseleave`,`onClick`]};function xe(e,t,n){be[t].forEach(t=>{e.props?e.props=Object.assign({},e.props):e.props={};let r=e.props[t],i=n[t];r?e.props[t]=(...e)=>{r(...e),i(...e)}:e.props[t]=i})}var Se={show:{type:Boolean,default:void 0},defaultShow:Boolean,showArrow:{type:Boolean,default:!0},trigger:{type:String,default:`hover`},delay:{type:Number,default:100},duration:{type:Number,default:100},raw:Boolean,placement:{type:String,default:`top`},x:Number,y:Number,arrowPointToCenter:Boolean,disabled:Boolean,getDisabled:Function,displayDirective:{type:String,default:`if`},arrowClass:String,arrowStyle:[String,Object],arrowWrapperClass:String,arrowWrapperStyle:[String,Object],flip:{type:Boolean,default:!0},animated:{type:Boolean,default:!0},width:{type:[Number,String],default:void 0},overlap:Boolean,keepAliveOnHover:{type:Boolean,default:!0},zIndex:Number,to:I.propTo,scrollable:Boolean,contentClass:String,contentStyle:[Object,String],headerClass:String,headerStyle:[Object,String],footerClass:String,footerStyle:[Object,String],onClickoutside:Function,"onUpdate:show":[Function,Array],onUpdateShow:[Function,Array],internalDeactivateImmediately:Boolean,internalSyncTargetWithParent:Boolean,internalInheritedEventHandlers:{type:Array,default:()=>[]},internalTrapFocus:Boolean,internalExtraClass:{type:Array,default:()=>[]},onShow:[Function,Array],onHide:[Function,Array],arrow:{type:Boolean,default:void 0},minWidth:Number,maxWidth:Number},Ce=l({name:`Popover`,inheritAttrs:!1,props:Object.assign(Object.assign(Object.assign({},w.props),Se),{internalOnAfterLeave:Function,internalRenderBody:Function}),slots:Object,__popover__:!0,setup(t){let n=P(),r=v(null),i=y(()=>t.show),a=v(t.defaultShow),o=te(i,a),s=N(()=>t.disabled?!1:o.value),c=()=>{if(t.disabled)return!0;let{getDisabled:e}=t;return!!e?.()},l=()=>c()?!1:o.value,u=F(t,[`arrow`,`showArrow`]),d=y(()=>t.overlap?!1:u.value),m=null,h=v(null),g=v(null),_=N(()=>t.x!==void 0&&t.y!==void 0);function b(e){let{"onUpdate:show":n,onUpdateShow:r,onShow:i,onHide:o}=t;a.value=e,n&&H(n,e),r&&H(r,e),e&&i&&H(i,!0),e&&o&&H(o,!1)}function x(){m&&m.syncPosition()}function S(){let{value:e}=h;e&&(window.clearTimeout(e),h.value=null)}function C(){let{value:e}=g;e&&(window.clearTimeout(e),g.value=null)}function w(){let e=c();if(t.trigger===`focus`&&!e){if(l())return;b(!0)}}function T(){let e=c();if(t.trigger===`focus`&&!e){if(!l())return;b(!1)}}function E(){let e=c();if(t.trigger===`hover`&&!e){if(C(),h.value!==null||l())return;let e=()=>{b(!0),h.value=null},{delay:n}=t;n===0?e():h.value=window.setTimeout(e,n)}}function D(){let e=c();if(t.trigger===`hover`&&!e){if(S(),g.value!==null||!l())return;let e=()=>{b(!1),g.value=null},{duration:n}=t;n===0?e():g.value=window.setTimeout(e,n)}}function ee(){D()}function O(e){var n;l()&&(t.trigger===`click`&&(S(),C(),b(!1)),(n=t.onClickoutside)==null||n.call(t,e))}function k(){t.trigger===`click`&&!c()&&(S(),C(),b(!l()))}function A(e){t.internalTrapFocus&&e.key===`Escape`&&(S(),C(),b(!1))}function j(e){a.value=e}function M(){return r.value?.targetRef}function I(e){m=e}return p(`NPopover`,{getTriggerElement:M,handleKeydown:A,handleMouseEnter:E,handleMouseLeave:D,handleClickOutside:O,handleMouseMoveOutside:ee,setBodyInstance:I,positionManuallyRef:_,isMountedRef:n,zIndexRef:e(t,`zIndex`),extraClassRef:e(t,`internalExtraClass`),internalRenderBodyRef:e(t,`internalRenderBody`)}),f(()=>{o.value&&c()&&b(!1)}),{binderInstRef:r,positionManually:_,mergedShowConsideringDisabledProp:s,uncontrolledShow:a,mergedShowArrow:d,getMergedShow:l,setShow:j,handleClick:k,handleMouseEnter:E,handleMouseLeave:D,handleFocus:w,handleBlur:T,syncPosition:x}},render(){let{positionManually:e,$slots:t}=this,n,i=!1;if(!e&&(n=se(t,`trigger`),n)){n=_(n),n=n.type===o?r(`span`,[n]):n;let t={onClick:this.handleClick,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onFocus:this.handleFocus,onBlur:this.handleBlur};if(n.type?.__popover__)i=!0,n.props||={internalSyncTargetWithParent:!0,internalInheritedEventHandlers:[]},n.props.internalSyncTargetWithParent=!0,n.props.internalInheritedEventHandlers?n.props.internalInheritedEventHandlers=[t,...n.props.internalInheritedEventHandlers]:n.props.internalInheritedEventHandlers=[t];else{let{internalInheritedEventHandlers:r}=this,i=[t,...r];xe(n,r?`nested`:e?`manual`:this.trigger,{onBlur:e=>{i.forEach(t=>{t.onBlur(e)})},onFocus:e=>{i.forEach(t=>{t.onFocus(e)})},onClick:e=>{i.forEach(t=>{t.onClick(e)})},onMouseenter:e=>{i.forEach(t=>{t.onMouseenter(e)})},onMouseleave:e=>{i.forEach(t=>{t.onMouseleave(e)})}})}}return r(R,{ref:`binderInstRef`,syncTarget:!i,syncTargetWithParent:this.internalSyncTargetWithParent},{default:()=>{this.mergedShowConsideringDisabledProp;let t=this.getMergedShow();return[this.internalTrapFocus&&t?s(r(`div`,{style:{position:`fixed`,top:0,right:0,bottom:0,left:0}}),[[B,{enabled:t,zIndex:this.zIndex}]]):null,e?null:r(L,null,{default:()=>n}),r(ve,ce(this.$props,ye,Object.assign(Object.assign({},this.$attrs),{showArrow:this.mergedShowArrow,show:t})),{default:()=>{var e;return(e=this.$slots).default?.call(e)},header:()=>{var e;return(e=this.$slots).header?.call(e)},footer:()=>{var e;return(e=this.$slots).footer?.call(e)}})]}})}});export{q as a,J as i,Se as n,$ as r,Ce as t};