import{Ct as e,F as t,L as n,M as r,P as i,i as a,k as o,lt as s,m as c,q as l,t as u,tt as d,vt as f,y as p}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{c as m,d as h,f as g,n as _,p as v,s as y,t as b,u as x}from"./use-theme-DhsjZbrd.js";import{t as S}from"./happens-in-D4nrdV77.js";import{n as C}from"./Scrollbar-DLoTxDsS.js";import{n as w,t as T}from"./light-CLwlD-S_.js";import{t as E}from"./use-memo-CVY-m55F.js";import{t as D}from"./use-merged-state-CdGQFudn.js";import{t as O}from"./use-keyboard-KCzPL3Q4.js";import{t as k}from"./create-injection-key-Dfvzj6n2.js";import{n as A,r as j,t as M}from"./Follower-BPLDfX1F.js";import{a as N,l as P,o as F}from"./src-Cwj2xWmE.js";import{i as I,n as L,r as R,t as z}from"./Popover-Bto7bo9n.js";import{t as ee}from"./keep-yLD2jc9V.js";import{r as te}from"./warn-Dor1LvN9.js";import{t as B}from"./call-fCmD0dxi.js";import{t as V}from"./render-Bj-ayM-d.js";import{t as ne}from"./use-config-DExXFrz7.js";import{t as H}from"./use-css-vars-class-BbDgGg-c.js";import{t as re}from"./ChevronRight-BswItrAn.js";import{t as ie}from"./create-BK3ok1dh.js";import{t as ae}from"./fade-in-scale-up.cssr-B_bhh4NU.js";import{t as oe}from"./Icon-jhP4ecdF.js";s(),i();function se(e,t,n){if(!t)return e;let r=f(e.value),i=null;return d(e,e=>{i!==null&&window.clearTimeout(i),e===!0?n&&!n.value?r.value=!0:i=window.setTimeout(()=>{r.value=!0},t):r.value=!1}),r}function U(e){return t=>{t?e.value=t.$el:e.value=null}}var ce={padding:`4px 0`,optionIconSizeSmall:`14px`,optionIconSizeMedium:`16px`,optionIconSizeLarge:`16px`,optionIconSizeHuge:`18px`,optionSuffixWidthSmall:`14px`,optionSuffixWidthMedium:`14px`,optionSuffixWidthLarge:`16px`,optionSuffixWidthHuge:`16px`,optionIconSuffixWidthSmall:`32px`,optionIconSuffixWidthMedium:`32px`,optionIconSuffixWidthLarge:`36px`,optionIconSuffixWidthHuge:`36px`,optionPrefixWidthSmall:`14px`,optionPrefixWidthMedium:`14px`,optionPrefixWidthLarge:`16px`,optionPrefixWidthHuge:`16px`,optionIconPrefixWidthSmall:`36px`,optionIconPrefixWidthMedium:`36px`,optionIconPrefixWidthLarge:`40px`,optionIconPrefixWidthHuge:`40px`};function W(e){let{primaryColor:t,textColor2:n,dividerColor:r,hoverColor:i,popoverColor:a,invertedColor:o,borderRadius:s,fontSizeSmall:c,fontSizeMedium:l,fontSizeLarge:u,fontSizeHuge:d,heightSmall:f,heightMedium:p,heightLarge:m,heightHuge:h,textColor3:g,opacityDisabled:_}=e;return Object.assign(Object.assign({},ce),{optionHeightSmall:f,optionHeightMedium:p,optionHeightLarge:m,optionHeightHuge:h,borderRadius:s,fontSizeSmall:c,fontSizeMedium:l,fontSizeLarge:u,fontSizeHuge:d,optionTextColor:n,optionTextColorHover:n,optionTextColorActive:t,optionTextColorChildActive:t,color:a,dividerColor:r,suffixColor:n,prefixColor:n,optionColorHover:i,optionColorActive:w(t,{alpha:.1}),groupHeaderTextColor:g,optionTextColorInverted:`#BBB`,optionTextColorHoverInverted:`#FFF`,optionTextColorActiveInverted:`#FFF`,optionTextColorChildActiveInverted:`#FFF`,colorInverted:o,dividerColorInverted:`#BBB`,suffixColorInverted:`#BBB`,prefixColorInverted:`#BBB`,optionColorHoverInverted:t,optionColorActiveInverted:t,groupHeaderTextColorInverted:`#AAA`,optionOpacityDisabled:_})}var G=b({name:`Dropdown`,common:T,peers:{Popover:I},self:W}),K=k(`n-dropdown-menu`),q=k(`n-dropdown`),J=k(`n-dropdown-option`);i();var Y=o({name:`DropdownDivider`,props:{clsPrefix:{type:String,required:!0}},render(){return r(`div`,{class:`${this.clsPrefix}-dropdown-divider`})}});i();var le=o({name:`DropdownGroupHeader`,props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(){let{showIconRef:e,hasSubmenuRef:n}=t(K),{renderLabelRef:r,labelFieldRef:i,nodePropsRef:a,renderOptionRef:o}=t(q);return{labelField:i,showIcon:e,hasSubmenu:n,renderLabel:r,nodeProps:a,renderOption:o}},render(){let{clsPrefix:e,hasSubmenu:t,showIcon:n,nodeProps:i,renderLabel:a,renderOption:o}=this,{rawNode:s}=this.tmNode,c=r(`div`,Object.assign({class:`${e}-dropdown-option`},i?.(s)),r(`div`,{class:`${e}-dropdown-option-body ${e}-dropdown-option-body--group`},r(`div`,{"data-dropdown-option":!0,class:[`${e}-dropdown-option-body__prefix`,n&&`${e}-dropdown-option-body__prefix--show-icon`]},V(s.icon)),r(`div`,{class:`${e}-dropdown-option-body__label`,"data-dropdown-option":!0},a?a(s):V(s.title??s[this.labelField])),r(`div`,{class:[`${e}-dropdown-option-body__suffix`,t&&`${e}-dropdown-option-body__suffix--has-submenu`],"data-dropdown-option":!0})));return o?o({node:c,option:s}):c}});function X(e,t){return e.type===`submenu`||e.type===void 0&&e[t]!==void 0}function ue(e){return e.type===`group`}function Z(e){return e.type===`divider`}function de(e){return e.type===`render`}i(),s(),a();var Q=o({name:`DropdownOption`,props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0},parentKey:{type:[String,Number],default:null},placement:{type:String,default:`right-start`},props:Object,scrollable:Boolean},setup(e){let n=t(q),{hoverKeyRef:r,keyboardKeyRef:i,lastToggledSubmenuKeyRef:a,pendingKeyPathRef:o,activeKeyPathRef:s,animatedRef:c,mergedShowRef:u,renderLabelRef:d,renderIconRef:m,labelFieldRef:h,childrenFieldRef:g,renderOptionRef:_,nodePropsRef:v,menuPropsRef:y}=n,b=t(J,null),x=t(K),C=t(N),w=p(()=>e.tmNode.rawNode),T=p(()=>{let{value:t}=g;return X(e.tmNode.rawNode,t)}),D=p(()=>{let{disabled:t}=e.tmNode;return t}),O=se(p(()=>{if(!T.value)return!1;let{key:t,disabled:n}=e.tmNode;if(n)return!1;let{value:s}=r,{value:c}=i,{value:l}=a,{value:u}=o;return s===null?c===null?l===null?!1:u.includes(t):u.includes(t)&&u[u.length-1]!==t:u.includes(t)}),300,p(()=>i.value===null&&!c.value)),k=p(()=>!!b?.enteringSubmenuRef.value),A=f(!1);l(J,{enteringSubmenuRef:A});function j(){A.value=!0}function M(){A.value=!1}function P(){let{parentKey:t,tmNode:n}=e;n.disabled||u.value&&(a.value=t,i.value=null,r.value=n.key)}function F(){let{tmNode:t}=e;t.disabled||u.value&&r.value!==t.key&&P()}function I(t){if(e.tmNode.disabled||!u.value)return;let{relatedTarget:n}=t;n&&!S({target:n},`dropdownOption`)&&!S({target:n},`scrollbarRail`)&&(r.value=null)}function L(){let{value:t}=T,{tmNode:r}=e;u.value&&!t&&!r.disabled&&(n.doSelect(r.key,r.rawNode),n.doUpdateShow(!1))}return{labelField:h,renderLabel:d,renderIcon:m,siblingHasIcon:x.showIconRef,siblingHasSubmenu:x.hasSubmenuRef,menuProps:y,popoverBody:C,animated:c,mergedShowSubmenu:p(()=>O.value&&!k.value),rawNode:w,hasSubmenu:T,pending:E(()=>{let{value:t}=o,{key:n}=e.tmNode;return t.includes(n)}),childActive:E(()=>{let{value:t}=s,{key:n}=e.tmNode,r=t.findIndex(e=>n===e);return r===-1?!1:r<t.length-1}),active:E(()=>{let{value:t}=s,{key:n}=e.tmNode,r=t.findIndex(e=>n===e);return r===-1?!1:r===t.length-1}),mergedDisabled:D,renderOption:_,nodeProps:v,handleClick:L,handleMouseMove:F,handleMouseEnter:P,handleMouseLeave:I,handleSubmenuBeforeEnter:j,handleSubmenuAfterEnter:M}},render(){let{animated:e,rawNode:t,mergedShowSubmenu:i,clsPrefix:a,siblingHasIcon:o,siblingHasSubmenu:s,renderLabel:c,renderIcon:l,renderOption:d,nodeProps:f,props:p,scrollable:m}=this,h=null;if(i){let e=this.menuProps?.call(this,t,t.children);h=r($,Object.assign({},e,{clsPrefix:a,scrollable:this.scrollable,tmNodes:this.tmNode.children,parentKey:this.tmNode.key}))}let g={class:[`${a}-dropdown-option-body`,this.pending&&`${a}-dropdown-option-body--pending`,this.active&&`${a}-dropdown-option-body--active`,this.childActive&&`${a}-dropdown-option-body--child-active`,this.mergedDisabled&&`${a}-dropdown-option-body--disabled`],onMousemove:this.handleMouseMove,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onClick:this.handleClick},_=f?.(t),v=r(`div`,Object.assign({class:[`${a}-dropdown-option`,_?.class],"data-dropdown-option":!0},_),r(`div`,n(g,p),[r(`div`,{class:[`${a}-dropdown-option-body__prefix`,o&&`${a}-dropdown-option-body__prefix--show-icon`]},[l?l(t):V(t.icon)]),r(`div`,{"data-dropdown-option":!0,class:`${a}-dropdown-option-body__label`},c?c(t):V(t[this.labelField]??t.title)),r(`div`,{"data-dropdown-option":!0,class:[`${a}-dropdown-option-body__suffix`,s&&`${a}-dropdown-option-body__suffix--has-submenu`]},this.hasSubmenu?r(oe,null,{default:()=>r(re,null)}):null)]),this.hasSubmenu?r(j,null,{default:()=>[r(A,null,{default:()=>r(`div`,{class:`${a}-dropdown-offset-container`},r(M,{show:this.mergedShowSubmenu,placement:this.placement,to:m&&this.popoverBody||void 0,teleportDisabled:!m},{default:()=>r(`div`,{class:`${a}-dropdown-menu-wrapper`},e?r(u,{onBeforeEnter:this.handleSubmenuBeforeEnter,onAfterEnter:this.handleSubmenuAfterEnter,name:`fade-in-scale-up-transition`,appear:!0},{default:()=>h}):h)}))})]}):null);return d?d({node:v,option:t}):v}});i();var fe=o({name:`NDropdownGroup`,props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0},parentKey:{type:[String,Number],default:null}},render(){let{tmNode:e,parentKey:t,clsPrefix:n}=this,{children:i}=e;return r(c,null,r(le,{clsPrefix:n,tmNode:e,key:e.key}),i?.map(e=>{let{rawNode:i}=e;return i.show===!1?null:Z(i)?r(Y,{clsPrefix:n,key:e.key}):e.isGroup?(te(`dropdown`,"`group` node is not allowed to be put in `group` node."),null):r(Q,{clsPrefix:n,tmNode:e,parentKey:t,key:e.key})}))}});i();var pe=o({name:`DropdownRenderOption`,props:{tmNode:{type:Object,required:!0}},render(){let{rawNode:{render:e,props:t}}=this.tmNode;return r(`div`,t,[e?.()])}});i(),s();var $=o({name:`DropdownMenu`,props:{scrollable:Boolean,showArrow:Boolean,arrowStyle:[String,Object],clsPrefix:{type:String,required:!0},tmNodes:{type:Array,default:()=>[]},parentKey:{type:[String,Number],default:null}},setup(e){let{renderIconRef:n,childrenFieldRef:r}=t(q);l(K,{showIconRef:p(()=>{let t=n.value;return e.tmNodes.some(e=>{if(e.isGroup)return e.children?.some(({rawNode:e})=>t?t(e):e.icon);let{rawNode:n}=e;return t?t(n):n.icon})}),hasSubmenuRef:p(()=>{let{value:t}=r;return e.tmNodes.some(e=>{if(e.isGroup)return e.children?.some(({rawNode:e})=>X(e,t));let{rawNode:n}=e;return X(n,t)})})});let i=f(null);return l(F,null),l(P,null),l(N,i),{bodyRef:i}},render(){let{parentKey:e,clsPrefix:t,scrollable:n}=this,i=this.tmNodes.map(i=>{let{rawNode:a}=i;return a.show===!1?null:de(a)?r(pe,{tmNode:i,key:i.key}):Z(a)?r(Y,{clsPrefix:t,key:i.key}):ue(a)?r(fe,{clsPrefix:t,tmNode:i,parentKey:e,key:i.key}):r(Q,{clsPrefix:t,tmNode:i,parentKey:e,key:i.key,props:a.props,scrollable:n})});return r(`div`,{class:[`${t}-dropdown-menu`,n&&`${t}-dropdown-menu--scrollable`],ref:`bodyRef`},n?r(C,{contentClass:`${t}-dropdown-menu__content`},{default:()=>i}):i,this.showArrow?R({clsPrefix:t,arrowStyle:this.arrowStyle,arrowClass:void 0,arrowWrapperClass:void 0,arrowWrapperStyle:void 0}):null)}}),me=m(`dropdown-menu`,`
 transform-origin: var(--v-transform-origin);
 background-color: var(--n-color);
 border-radius: var(--n-border-radius);
 box-shadow: var(--n-box-shadow);
 position: relative;
 transition:
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
`,[ae(),m(`dropdown-option`,`
 position: relative;
 `,[y(`a`,`
 text-decoration: none;
 color: inherit;
 outline: none;
 `,[y(`&::before`,`
 content: "";
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 `)]),m(`dropdown-option-body`,`
 display: flex;
 cursor: pointer;
 position: relative;
 height: var(--n-option-height);
 line-height: var(--n-option-height);
 font-size: var(--n-font-size);
 color: var(--n-option-text-color);
 transition: color .3s var(--n-bezier);
 `,[y(`&::before`,`
 content: "";
 position: absolute;
 top: 0;
 bottom: 0;
 left: 4px;
 right: 4px;
 transition: background-color .3s var(--n-bezier);
 border-radius: var(--n-border-radius);
 `),g(`disabled`,[h(`pending`,`
 color: var(--n-option-text-color-hover);
 `,[x(`prefix, suffix`,`
 color: var(--n-option-text-color-hover);
 `),y(`&::before`,`background-color: var(--n-option-color-hover);`)]),h(`active`,`
 color: var(--n-option-text-color-active);
 `,[x(`prefix, suffix`,`
 color: var(--n-option-text-color-active);
 `),y(`&::before`,`background-color: var(--n-option-color-active);`)]),h(`child-active`,`
 color: var(--n-option-text-color-child-active);
 `,[x(`prefix, suffix`,`
 color: var(--n-option-text-color-child-active);
 `)])]),h(`disabled`,`
 cursor: not-allowed;
 opacity: var(--n-option-opacity-disabled);
 `),h(`group`,`
 font-size: calc(var(--n-font-size) - 1px);
 color: var(--n-group-header-text-color);
 `,[x(`prefix`,`
 width: calc(var(--n-option-prefix-width) / 2);
 `,[h(`show-icon`,`
 width: calc(var(--n-option-icon-prefix-width) / 2);
 `)])]),x(`prefix`,`
 width: var(--n-option-prefix-width);
 display: flex;
 justify-content: center;
 align-items: center;
 color: var(--n-prefix-color);
 transition: color .3s var(--n-bezier);
 z-index: 1;
 `,[h(`show-icon`,`
 width: var(--n-option-icon-prefix-width);
 `),m(`icon`,`
 font-size: var(--n-option-icon-size);
 `)]),x(`label`,`
 white-space: nowrap;
 flex: 1;
 z-index: 1;
 `),x(`suffix`,`
 box-sizing: border-box;
 flex-grow: 0;
 flex-shrink: 0;
 display: flex;
 justify-content: flex-end;
 align-items: center;
 min-width: var(--n-option-suffix-width);
 padding: 0 8px;
 transition: color .3s var(--n-bezier);
 color: var(--n-suffix-color);
 z-index: 1;
 `,[h(`has-submenu`,`
 width: var(--n-option-icon-suffix-width);
 `),m(`icon`,`
 font-size: var(--n-option-icon-size);
 `)]),m(`dropdown-menu`,`pointer-events: all;`)]),m(`dropdown-offset-container`,`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: -4px;
 bottom: -4px;
 `)]),m(`dropdown-divider`,`
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-divider-color);
 height: 1px;
 margin: 4px 0;
 `),m(`dropdown-menu-wrapper`,`
 transform-origin: var(--v-transform-origin);
 width: fit-content;
 `),y(`>`,[m(`scrollbar`,`
 height: inherit;
 max-height: inherit;
 `)]),g(`scrollable`,`
 padding: var(--n-padding);
 `),h(`scrollable`,[x(`content`,`
 padding: var(--n-padding);
 `)])]);i(),s();var he={animated:{type:Boolean,default:!0},keyboard:{type:Boolean,default:!0},size:String,inverted:Boolean,placement:{type:String,default:`bottom`},onSelect:[Function,Array],options:{type:Array,default:()=>[]},menuProps:Function,showArrow:Boolean,renderLabel:Function,renderIcon:Function,renderOption:Function,nodeProps:Function,labelField:{type:String,default:`label`},keyField:{type:String,default:`key`},childrenField:{type:String,default:`children`},value:[String,Number]},ge=Object.keys(L),_e=o({name:`Dropdown`,inheritAttrs:!1,props:Object.assign(Object.assign(Object.assign({},L),he),_.props),setup(t){let n=f(!1),r=D(e(t,`show`),n),i=p(()=>{let{keyField:e,childrenField:n}=t;return ie(t.options,{getKey(t){return t[e]},getDisabled(e){return e.disabled===!0},getIgnored(e){return e.type===`divider`||e.type===`render`},getChildren(e){return e[n]}})}),a=p(()=>i.value.treeNodes),o=f(null),s=f(null),c=f(null),u=p(()=>o.value??s.value??c.value??null),m=p(()=>i.value.getPath(u.value).keyPath),h=p(()=>i.value.getPath(t.value).keyPath),g=E(()=>t.keyboard&&r.value);O({keydown:{ArrowUp:{prevent:!0,handler:N},ArrowRight:{prevent:!0,handler:M},ArrowDown:{prevent:!0,handler:P},ArrowLeft:{prevent:!0,handler:j},Enter:{prevent:!0,handler:F},Escape:A}},g);let{mergedClsPrefixRef:y,inlineThemeDisabled:b,mergedComponentPropsRef:x}=ne(t),S=p(()=>t.size||x?.value?.Dropdown?.size||`medium`),C=_(`Dropdown`,`-dropdown`,me,G,t,y);l(q,{labelFieldRef:e(t,`labelField`),childrenFieldRef:e(t,`childrenField`),renderLabelRef:e(t,`renderLabel`),renderIconRef:e(t,`renderIcon`),hoverKeyRef:o,keyboardKeyRef:s,lastToggledSubmenuKeyRef:c,pendingKeyPathRef:m,activeKeyPathRef:h,animatedRef:e(t,`animated`),mergedShowRef:r,nodePropsRef:e(t,`nodeProps`),renderOptionRef:e(t,`renderOption`),menuPropsRef:e(t,`menuProps`),doSelect:w,doUpdateShow:T}),d(r,e=>{!t.animated&&!e&&k()});function w(e,n){let{onSelect:r}=t;r&&B(r,e,n)}function T(e){let{"onUpdate:show":r,onUpdateShow:i}=t;r&&B(r,e),i&&B(i,e),n.value=e}function k(){o.value=null,s.value=null,c.value=null}function A(){T(!1)}function j(){L(`left`)}function M(){L(`right`)}function N(){L(`up`)}function P(){L(`down`)}function F(){let e=I();e?.isLeaf&&r.value&&(w(e.key,e.rawNode),T(!1))}function I(){let{value:e}=i,{value:t}=u;return!e||t===null?null:e.getNode(t)??null}function L(e){let{value:t}=u,{value:{getFirstAvailableNode:n}}=i,r=null;if(t===null){let e=n();e!==null&&(r=e.key)}else{let t=I();if(t){let n;switch(e){case`down`:n=t.getNext();break;case`up`:n=t.getPrev();break;case`right`:n=t.getChild();break;case`left`:n=t.getParent();break}n&&(r=n.key)}}r!==null&&(o.value=null,s.value=r)}let R=p(()=>{let{inverted:e}=t,n=S.value,{common:{cubicBezierEaseInOut:r},self:i}=C.value,{padding:a,dividerColor:o,borderRadius:s,optionOpacityDisabled:c,[v(`optionIconSuffixWidth`,n)]:l,[v(`optionSuffixWidth`,n)]:u,[v(`optionIconPrefixWidth`,n)]:d,[v(`optionPrefixWidth`,n)]:f,[v(`fontSize`,n)]:p,[v(`optionHeight`,n)]:m,[v(`optionIconSize`,n)]:h}=i,g={"--n-bezier":r,"--n-font-size":p,"--n-padding":a,"--n-border-radius":s,"--n-option-height":m,"--n-option-prefix-width":f,"--n-option-icon-prefix-width":d,"--n-option-suffix-width":u,"--n-option-icon-suffix-width":l,"--n-option-icon-size":h,"--n-divider-color":o,"--n-option-opacity-disabled":c};return e?(g[`--n-color`]=i.colorInverted,g[`--n-option-color-hover`]=i.optionColorHoverInverted,g[`--n-option-color-active`]=i.optionColorActiveInverted,g[`--n-option-text-color`]=i.optionTextColorInverted,g[`--n-option-text-color-hover`]=i.optionTextColorHoverInverted,g[`--n-option-text-color-active`]=i.optionTextColorActiveInverted,g[`--n-option-text-color-child-active`]=i.optionTextColorChildActiveInverted,g[`--n-prefix-color`]=i.prefixColorInverted,g[`--n-suffix-color`]=i.suffixColorInverted,g[`--n-group-header-text-color`]=i.groupHeaderTextColorInverted):(g[`--n-color`]=i.color,g[`--n-option-color-hover`]=i.optionColorHover,g[`--n-option-color-active`]=i.optionColorActive,g[`--n-option-text-color`]=i.optionTextColor,g[`--n-option-text-color-hover`]=i.optionTextColorHover,g[`--n-option-text-color-active`]=i.optionTextColorActive,g[`--n-option-text-color-child-active`]=i.optionTextColorChildActive,g[`--n-prefix-color`]=i.prefixColor,g[`--n-suffix-color`]=i.suffixColor,g[`--n-group-header-text-color`]=i.groupHeaderTextColor),g}),z=b?H(`dropdown`,p(()=>`${S.value[0]}${t.inverted?`i`:``}`),R,t):void 0;return{mergedClsPrefix:y,mergedTheme:C,mergedSize:S,tmNodes:a,mergedShow:r,handleAfterLeave:()=>{t.animated&&k()},doUpdateShow:T,cssVars:b?void 0:R,themeClass:z?.themeClass,onRender:z?.onRender}},render(){let e=(e,t,i,a,o)=>{var s;let{mergedClsPrefix:c,menuProps:l}=this;(s=this.onRender)==null||s.call(this);let u=l?.(void 0,this.tmNodes.map(e=>e.rawNode))||{},d={ref:U(t),class:[e,`${c}-dropdown`,`${c}-dropdown--${this.mergedSize}-size`,this.themeClass],clsPrefix:c,tmNodes:this.tmNodes,style:[...i,this.cssVars],showArrow:this.showArrow,arrowStyle:this.arrowStyle,scrollable:this.scrollable,onMouseenter:a,onMouseleave:o};return r($,n(this.$attrs,d,u))},{mergedTheme:t}=this,i={show:this.mergedShow,theme:t.peers.Popover,themeOverrides:t.peerOverrides.Popover,internalOnAfterLeave:this.handleAfterLeave,internalRenderBody:e,onUpdateShow:this.doUpdateShow,"onUpdate:show":void 0};return r(z,Object.assign({},ee(this.$props,ge),i),{trigger:()=>{var e;return(e=this.$slots).default?.call(e)}})}});export{U as i,G as n,W as r,_e as t};