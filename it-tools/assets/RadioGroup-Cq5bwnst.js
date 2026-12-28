import{Ct as e,F as t,M as n,P as r,k as i,lt as a,q as o,vt as s,y as c}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{c as l,d as u,f as d,n as f,p,s as m,u as h}from"./use-theme-DhsjZbrd.js";import{t as g}from"./use-rtl-BBZmRy3c.js";import{t as _}from"./use-memo-CVY-m55F.js";import{t as v}from"./use-merged-state-CdGQFudn.js";import{t as y}from"./create-injection-key-Dfvzj6n2.js";import{t as b}from"./call-fCmD0dxi.js";import{t as x}from"./flatten-CSkGBdKx.js";import{t as S}from"./get-slot-6kXJmSMP.js";import{t as C}from"./use-config-DExXFrz7.js";import{t as w}from"./use-css-vars-class-BbDgGg-c.js";import{n as T}from"./use-form-item-B5ThJwlR.js";import{t as E}from"./light-EnHGsqt0.js";r(),a();var D={name:String,value:{type:[String,Number,Boolean],default:`on`},checked:{type:Boolean,default:void 0},defaultChecked:Boolean,disabled:{type:Boolean,default:void 0},label:String,size:String,onUpdateChecked:[Function,Array],"onUpdate:checked":[Function,Array],checkedValue:{type:Boolean,default:void 0}},O=y(`n-radio-group`);function k(n){let r=t(O,null),{mergedClsPrefixRef:i,mergedComponentPropsRef:a}=C(n),o=T(n,{mergedSize(e){let{size:t}=n;if(t!==void 0)return t;if(r){let{mergedSizeRef:{value:e}}=r;if(e!==void 0)return e}return e?e.mergedSize.value:a?.value?.Radio?.size||`medium`},mergedDisabled(e){return!!(n.disabled||r?.disabledRef.value||e?.disabled.value)}}),{mergedSizeRef:c,mergedDisabledRef:l}=o,u=s(null),d=s(null),f=s(n.defaultChecked),p=v(e(n,`checked`),f),m=_(()=>r?r.valueRef.value===n.value:p.value),h=_(()=>{let{name:e}=n;if(e!==void 0)return e;if(r)return r.nameRef.value}),g=s(!1);function y(){if(r){let{doUpdateValue:e}=r,{value:t}=n;b(e,t)}else{let{onUpdateChecked:e,"onUpdate:checked":t}=n,{nTriggerFormInput:r,nTriggerFormChange:i}=o;e&&b(e,!0),t&&b(t,!0),r(),i(),f.value=!0}}function x(){l.value||m.value||y()}function S(){x(),u.value&&(u.value.checked=m.value)}function w(){g.value=!1}function E(){g.value=!0}return{mergedClsPrefix:r?r.mergedClsPrefixRef:i,inputRef:u,labelRef:d,mergedName:h,mergedDisabled:l,renderSafeChecked:m,focus:g,mergedSize:c,handleRadioInputChange:S,handleRadioInputBlur:w,handleRadioInputFocus:E}}var A=l(`radio-group`,`
 display: inline-block;
 font-size: var(--n-font-size);
`,[h(`splitor`,`
 display: inline-block;
 vertical-align: bottom;
 width: 1px;
 transition:
 background-color .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 background: var(--n-button-border-color);
 `,[u(`checked`,{backgroundColor:`var(--n-button-border-color-active)`}),u(`disabled`,{opacity:`var(--n-opacity-disabled)`})]),u(`button-group`,`
 white-space: nowrap;
 height: var(--n-height);
 line-height: var(--n-height);
 `,[l(`radio-button`,{height:`var(--n-height)`,lineHeight:`var(--n-height)`}),h(`splitor`,{height:`var(--n-height)`})]),l(`radio-button`,`
 vertical-align: bottom;
 outline: none;
 position: relative;
 user-select: none;
 -webkit-user-select: none;
 display: inline-block;
 box-sizing: border-box;
 padding-left: 14px;
 padding-right: 14px;
 white-space: nowrap;
 transition:
 background-color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 border-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 background: var(--n-button-color);
 color: var(--n-button-text-color);
 border-top: 1px solid var(--n-button-border-color);
 border-bottom: 1px solid var(--n-button-border-color);
 `,[l(`radio-input`,`
 pointer-events: none;
 position: absolute;
 border: 0;
 border-radius: inherit;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 opacity: 0;
 z-index: 1;
 `),h(`state-border`,`
 z-index: 1;
 pointer-events: none;
 position: absolute;
 box-shadow: var(--n-button-box-shadow);
 transition: box-shadow .3s var(--n-bezier);
 left: -1px;
 bottom: -1px;
 right: -1px;
 top: -1px;
 `),m(`&:first-child`,`
 border-top-left-radius: var(--n-button-border-radius);
 border-bottom-left-radius: var(--n-button-border-radius);
 border-left: 1px solid var(--n-button-border-color);
 `,[h(`state-border`,`
 border-top-left-radius: var(--n-button-border-radius);
 border-bottom-left-radius: var(--n-button-border-radius);
 `)]),m(`&:last-child`,`
 border-top-right-radius: var(--n-button-border-radius);
 border-bottom-right-radius: var(--n-button-border-radius);
 border-right: 1px solid var(--n-button-border-color);
 `,[h(`state-border`,`
 border-top-right-radius: var(--n-button-border-radius);
 border-bottom-right-radius: var(--n-button-border-radius);
 `)]),d(`disabled`,`
 cursor: pointer;
 `,[m(`&:hover`,[h(`state-border`,`
 transition: box-shadow .3s var(--n-bezier);
 box-shadow: var(--n-button-box-shadow-hover);
 `),d(`checked`,{color:`var(--n-button-text-color-hover)`})]),u(`focus`,[m(`&:not(:active)`,[h(`state-border`,{boxShadow:`var(--n-button-box-shadow-focus)`})])])]),u(`checked`,`
 background: var(--n-button-color-active);
 color: var(--n-button-text-color-active);
 border-color: var(--n-button-border-color-active);
 `),u(`disabled`,`
 cursor: not-allowed;
 opacity: var(--n-opacity-disabled);
 `)])]);r(),a();function j(e,t,r){let i=[],a=!1;for(let o=0;o<e.length;++o){let s=e[o],c=s.type?.name;c===`RadioButton`&&(a=!0);let l=s.props;if(c!==`RadioButton`){i.push(s);continue}if(o===0)i.push(s);else{let e=i[i.length-1].props,a=t===e.value,o=e.disabled,c=t===l.value,u=l.disabled,d=(a?2:0)+ +!o,f=(c?2:0)+ +!u,p={[`${r}-radio-group__splitor--disabled`]:o,[`${r}-radio-group__splitor--checked`]:a},m={[`${r}-radio-group__splitor--disabled`]:u,[`${r}-radio-group__splitor--checked`]:c},h=d<f?m:p;i.push(n(`div`,{class:[`${r}-radio-group__splitor`,h]}),s)}}return{children:i,isButtonGroup:a}}var M=i({name:`RadioGroup`,props:Object.assign(Object.assign({},f.props),{name:String,value:[String,Number,Boolean],defaultValue:{type:[String,Number,Boolean],default:null},size:String,disabled:{type:Boolean,default:void 0},"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array]}),setup(t){let n=s(null),{mergedSizeRef:r,mergedDisabledRef:i,nTriggerFormChange:a,nTriggerFormInput:l,nTriggerFormBlur:u,nTriggerFormFocus:d}=T(t),{mergedClsPrefixRef:m,inlineThemeDisabled:h,mergedRtlRef:_}=C(t),y=f(`Radio`,`-radio-group`,A,E,t,m),x=s(t.defaultValue),S=v(e(t,`value`),x);function D(e){let{onUpdateValue:n,"onUpdate:value":r}=t;n&&b(n,e),r&&b(r,e),x.value=e,a(),l()}function k(e){let{value:t}=n;t&&(t.contains(e.relatedTarget)||d())}function j(e){let{value:t}=n;t&&(t.contains(e.relatedTarget)||u())}o(O,{mergedClsPrefixRef:m,nameRef:e(t,`name`),valueRef:S,disabledRef:i,mergedSizeRef:r,doUpdateValue:D});let M=g(`Radio`,_,m),N=c(()=>{let{value:e}=r,{common:{cubicBezierEaseInOut:t},self:{buttonBorderColor:n,buttonBorderColorActive:i,buttonBorderRadius:a,buttonBoxShadow:o,buttonBoxShadowFocus:s,buttonBoxShadowHover:c,buttonColor:l,buttonColorActive:u,buttonTextColor:d,buttonTextColorActive:f,buttonTextColorHover:m,opacityDisabled:h,[p(`buttonHeight`,e)]:g,[p(`fontSize`,e)]:_}}=y.value;return{"--n-font-size":_,"--n-bezier":t,"--n-button-border-color":n,"--n-button-border-color-active":i,"--n-button-border-radius":a,"--n-button-box-shadow":o,"--n-button-box-shadow-focus":s,"--n-button-box-shadow-hover":c,"--n-button-color":l,"--n-button-color-active":u,"--n-button-text-color":d,"--n-button-text-color-hover":m,"--n-button-text-color-active":f,"--n-height":g,"--n-opacity-disabled":h}}),P=h?w(`radio-group`,c(()=>r.value[0]),N,t):void 0;return{selfElRef:n,rtlEnabled:M,mergedClsPrefix:m,mergedValue:S,handleFocusout:j,handleFocusin:k,cssVars:h?void 0:N,themeClass:P?.themeClass,onRender:P?.onRender}},render(){var e;let{mergedValue:t,mergedClsPrefix:r,handleFocusin:i,handleFocusout:a}=this,{children:o,isButtonGroup:s}=j(x(S(this)),t,r);return(e=this.onRender)==null||e.call(this),n(`div`,{onFocusin:i,onFocusout:a,ref:`selfElRef`,class:[`${r}-radio-group`,this.rtlEnabled&&`${r}-radio-group--rtl`,this.themeClass,s&&`${r}-radio-group--button-group`],style:this.cssVars},o)}});export{D as n,k as r,M as t};