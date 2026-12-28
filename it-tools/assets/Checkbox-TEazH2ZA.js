import{Ct as e,F as t,M as n,P as r,k as i,lt as a,q as o,vt as s,y as c}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{c as l,d as u,h as d,m as f,n as p,p as m,s as h,u as g}from"./use-theme-DhsjZbrd.js";import{t as _}from"./use-rtl-BBZmRy3c.js";import{t as v}from"./misc-DDs3MKLt.js";import{n as y}from"./delegate-CJ0pWS92.js";import{t as b}from"./use-memo-CVY-m55F.js";import{t as x}from"./use-merged-state-CdGQFudn.js";import{t as S}from"./create-injection-key-Dfvzj6n2.js";import{t as C}from"./call-fCmD0dxi.js";import{a as w}from"./resolve-slot-BFXBVpe1.js";import{t as T}from"./use-config-DExXFrz7.js";import{t as E}from"./use-css-vars-class-BbDgGg-c.js";import{n as D}from"./use-form-item-B5ThJwlR.js";import{n as O,t as k}from"./icon-switch.cssr-CqOx4K6f.js";import{t as A}from"./light-D9RPDeCi.js";r(),a();var j=S(`n-checkbox-group`),M=i({name:`CheckboxGroup`,props:{min:Number,max:Number,size:String,value:Array,defaultValue:{type:Array,default:null},disabled:{type:Boolean,default:void 0},"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onChange:[Function,Array]},setup(t){let{mergedClsPrefixRef:n}=T(t),r=D(t),{mergedSizeRef:i,mergedDisabledRef:a}=r,l=s(t.defaultValue),u=x(c(()=>t.value),l),d=c(()=>u.value?.length||0),f=c(()=>Array.isArray(u.value)?new Set(u.value):new Set);function p(e,n){let{nTriggerFormInput:i,nTriggerFormChange:a}=r,{onChange:o,"onUpdate:value":s,onUpdateValue:c}=t;if(Array.isArray(u.value)){let t=Array.from(u.value),r=t.findIndex(e=>e===n);e?~r||(t.push(n),c&&C(c,t,{actionType:`check`,value:n}),s&&C(s,t,{actionType:`check`,value:n}),i(),a(),l.value=t,o&&C(o,t)):~r&&(t.splice(r,1),c&&C(c,t,{actionType:`uncheck`,value:n}),s&&C(s,t,{actionType:`uncheck`,value:n}),o&&C(o,t),l.value=t,i(),a())}else e?(c&&C(c,[n],{actionType:`check`,value:n}),s&&C(s,[n],{actionType:`check`,value:n}),o&&C(o,[n]),l.value=[n],i(),a()):(c&&C(c,[],{actionType:`uncheck`,value:n}),s&&C(s,[],{actionType:`uncheck`,value:n}),o&&C(o,[]),l.value=[],i(),a())}return o(j,{checkedCountRef:d,maxRef:e(t,`max`),minRef:e(t,`min`),valueSetRef:f,disabledRef:a,mergedSizeRef:i,toggleCheckbox:p}),{mergedClsPrefix:n}},render(){return n(`div`,{class:`${this.mergedClsPrefix}-checkbox-group`,role:`group`},this.$slots)}});r();var N=()=>n(`svg`,{viewBox:`0 0 64 64`,class:`check-icon`},n(`path`,{d:`M50.42,16.76L22.34,39.45l-8.1-11.46c-1.12-1.58-3.3-1.96-4.88-0.84c-1.58,1.12-1.95,3.3-0.84,4.88l10.26,14.51  c0.56,0.79,1.42,1.31,2.38,1.45c0.16,0.02,0.32,0.03,0.48,0.03c0.8,0,1.57-0.27,2.2-0.78l30.99-25.03c1.5-1.21,1.74-3.42,0.52-4.92  C54.13,15.78,51.93,15.55,50.42,16.76z`}));r();var P=()=>n(`svg`,{viewBox:`0 0 100 100`,class:`line-icon`},n(`path`,{d:`M80.2,55.5H21.4c-2.8,0-5.1-2.5-5.1-5.5l0,0c0-3,2.3-5.5,5.1-5.5h58.7c2.8,0,5.1,2.5,5.1,5.5l0,0C85.2,53.1,82.9,55.5,80.2,55.5z`})),F=h([l(`checkbox`,`
 font-size: var(--n-font-size);
 outline: none;
 cursor: pointer;
 display: inline-flex;
 flex-wrap: nowrap;
 align-items: flex-start;
 word-break: break-word;
 line-height: var(--n-size);
 --n-merged-color-table: var(--n-color-table);
 `,[u(`show-label`,`line-height: var(--n-label-line-height);`),h(`&:hover`,[l(`checkbox-box`,[g(`border`,`border: var(--n-border-checked);`)])]),h(`&:focus:not(:active)`,[l(`checkbox-box`,[g(`border`,`
 border: var(--n-border-focus);
 box-shadow: var(--n-box-shadow-focus);
 `)])]),u(`inside-table`,[l(`checkbox-box`,`
 background-color: var(--n-merged-color-table);
 `)]),u(`checked`,[l(`checkbox-box`,`
 background-color: var(--n-color-checked);
 `,[l(`checkbox-icon`,[h(`.check-icon`,`
 opacity: 1;
 transform: scale(1);
 `)])])]),u(`indeterminate`,[l(`checkbox-box`,[l(`checkbox-icon`,[h(`.check-icon`,`
 opacity: 0;
 transform: scale(.5);
 `),h(`.line-icon`,`
 opacity: 1;
 transform: scale(1);
 `)])])]),u(`checked, indeterminate`,[h(`&:focus:not(:active)`,[l(`checkbox-box`,[g(`border`,`
 border: var(--n-border-checked);
 box-shadow: var(--n-box-shadow-focus);
 `)])]),l(`checkbox-box`,`
 background-color: var(--n-color-checked);
 border-left: 0;
 border-top: 0;
 `,[g(`border`,{border:`var(--n-border-checked)`})])]),u(`disabled`,{cursor:`not-allowed`},[u(`checked`,[l(`checkbox-box`,`
 background-color: var(--n-color-disabled-checked);
 `,[g(`border`,{border:`var(--n-border-disabled-checked)`}),l(`checkbox-icon`,[h(`.check-icon, .line-icon`,{fill:`var(--n-check-mark-color-disabled-checked)`})])])]),l(`checkbox-box`,`
 background-color: var(--n-color-disabled);
 `,[g(`border`,`
 border: var(--n-border-disabled);
 `),l(`checkbox-icon`,[h(`.check-icon, .line-icon`,`
 fill: var(--n-check-mark-color-disabled);
 `)])]),g(`label`,`
 color: var(--n-text-color-disabled);
 `)]),l(`checkbox-box-wrapper`,`
 position: relative;
 width: var(--n-size);
 flex-shrink: 0;
 flex-grow: 0;
 user-select: none;
 -webkit-user-select: none;
 `),l(`checkbox-box`,`
 position: absolute;
 left: 0;
 top: 50%;
 transform: translateY(-50%);
 height: var(--n-size);
 width: var(--n-size);
 display: inline-block;
 box-sizing: border-box;
 border-radius: var(--n-border-radius);
 background-color: var(--n-color);
 transition: background-color 0.3s var(--n-bezier);
 `,[g(`border`,`
 transition:
 border-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 border-radius: inherit;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border: var(--n-border);
 `),l(`checkbox-icon`,`
 display: flex;
 align-items: center;
 justify-content: center;
 position: absolute;
 left: 1px;
 right: 1px;
 top: 1px;
 bottom: 1px;
 `,[h(`.check-icon, .line-icon`,`
 width: 100%;
 fill: var(--n-check-mark-color);
 opacity: 0;
 transform: scale(0.5);
 transform-origin: center;
 transition:
 fill 0.3s var(--n-bezier),
 transform 0.3s var(--n-bezier),
 opacity 0.3s var(--n-bezier),
 border-color 0.3s var(--n-bezier);
 `),k({left:`1px`,top:`1px`})])]),g(`label`,`
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 user-select: none;
 -webkit-user-select: none;
 padding: var(--n-label-padding);
 font-weight: var(--n-label-font-weight);
 `,[h(`&:empty`,{display:`none`})])]),f(l(`checkbox`,`
 --n-merged-color-table: var(--n-color-table-modal);
 `)),d(l(`checkbox`,`
 --n-merged-color-table: var(--n-color-table-popover);
 `))]);r(),a();var I=i({name:`Checkbox`,props:Object.assign(Object.assign({},p.props),{size:String,checked:{type:[Boolean,String,Number],default:void 0},defaultChecked:{type:[Boolean,String,Number],default:!1},value:[String,Number],disabled:{type:Boolean,default:void 0},indeterminate:Boolean,label:String,focusable:{type:Boolean,default:!0},checkedValue:{type:[Boolean,String,Number],default:!0},uncheckedValue:{type:[Boolean,String,Number],default:!1},"onUpdate:checked":[Function,Array],onUpdateChecked:[Function,Array],privateInsideTable:Boolean,onChange:[Function,Array]}),setup(n){let r=t(j,null),i=s(null),{mergedClsPrefixRef:a,inlineThemeDisabled:o,mergedRtlRef:l,mergedComponentPropsRef:u}=T(n),d=s(n.defaultChecked),f=x(e(n,`checked`),d),h=b(()=>{if(r){let e=r.valueSetRef.value;return e&&n.value!==void 0?e.has(n.value):!1}else return f.value===n.checkedValue}),g=D(n,{mergedSize(e){let{size:t}=n;if(t!==void 0)return t;if(r){let{value:e}=r.mergedSizeRef;if(e!==void 0)return e}if(e){let{mergedSize:t}=e;if(t!==void 0)return t.value}return u?.value?.Checkbox?.size||`medium`},mergedDisabled(e){let{disabled:t}=n;if(t!==void 0)return t;if(r){if(r.disabledRef.value)return!0;let{maxRef:{value:e},checkedCountRef:t}=r;if(e!==void 0&&t.value>=e&&!h.value)return!0;let{minRef:{value:n}}=r;if(n!==void 0&&t.value<=n&&h.value)return!0}return e?e.disabled.value:!1}}),{mergedDisabledRef:y,mergedSizeRef:S}=g,w=p(`Checkbox`,`-checkbox`,F,A,n,a);function O(e){if(r&&n.value!==void 0)r.toggleCheckbox(!h.value,n.value);else{let{onChange:t,"onUpdate:checked":r,onUpdateChecked:i}=n,{nTriggerFormInput:a,nTriggerFormChange:o}=g,s=h.value?n.uncheckedValue:n.checkedValue;r&&C(r,s,e),i&&C(i,s,e),t&&C(t,s,e),a(),o(),d.value=s}}function k(e){y.value||O(e)}function M(e){if(!y.value)switch(e.key){case` `:case`Enter`:O(e)}}function N(e){switch(e.key){case` `:e.preventDefault()}}let P={focus:()=>{var e;(e=i.value)==null||e.focus()},blur:()=>{var e;(e=i.value)==null||e.blur()}},I=_(`Checkbox`,l,a),L=c(()=>{let{value:e}=S,{common:{cubicBezierEaseInOut:t},self:{borderRadius:n,color:r,colorChecked:i,colorDisabled:a,colorTableHeader:o,colorTableHeaderModal:s,colorTableHeaderPopover:c,checkMarkColor:l,checkMarkColorDisabled:u,border:d,borderFocus:f,borderDisabled:p,borderChecked:h,boxShadowFocus:g,textColor:_,textColorDisabled:v,checkMarkColorDisabledChecked:y,colorDisabledChecked:b,borderDisabledChecked:x,labelPadding:C,labelLineHeight:T,labelFontWeight:E,[m(`fontSize`,e)]:D,[m(`size`,e)]:O}}=w.value;return{"--n-label-line-height":T,"--n-label-font-weight":E,"--n-size":O,"--n-bezier":t,"--n-border-radius":n,"--n-border":d,"--n-border-checked":h,"--n-border-focus":f,"--n-border-disabled":p,"--n-border-disabled-checked":x,"--n-box-shadow-focus":g,"--n-color":r,"--n-color-checked":i,"--n-color-table":o,"--n-color-table-modal":s,"--n-color-table-popover":c,"--n-color-disabled":a,"--n-color-disabled-checked":b,"--n-text-color":_,"--n-text-color-disabled":v,"--n-check-mark-color":l,"--n-check-mark-color-disabled":u,"--n-check-mark-color-disabled-checked":y,"--n-font-size":D,"--n-label-padding":C}}),R=o?E(`checkbox`,c(()=>S.value[0]),L,n):void 0;return Object.assign(g,P,{rtlEnabled:I,selfRef:i,mergedClsPrefix:a,mergedDisabled:y,renderedChecked:h,mergedTheme:w,labelId:v(),handleClick:k,handleKeyUp:M,handleKeyDown:N,cssVars:o?void 0:L,themeClass:R?.themeClass,onRender:R?.onRender})},render(){var e;let{$slots:t,renderedChecked:r,mergedDisabled:i,indeterminate:a,privateInsideTable:o,cssVars:s,labelId:c,label:l,mergedClsPrefix:u,focusable:d,handleKeyUp:f,handleKeyDown:p,handleClick:m}=this;(e=this.onRender)==null||e.call(this);let h=w(t.default,e=>l||e?n(`span`,{class:`${u}-checkbox__label`,id:c},l||e):null);return n(`div`,{ref:`selfRef`,class:[`${u}-checkbox`,this.themeClass,this.rtlEnabled&&`${u}-checkbox--rtl`,r&&`${u}-checkbox--checked`,i&&`${u}-checkbox--disabled`,a&&`${u}-checkbox--indeterminate`,o&&`${u}-checkbox--inside-table`,h&&`${u}-checkbox--show-label`],tabindex:i||!d?void 0:0,role:`checkbox`,"aria-checked":a?`mixed`:r,"aria-labelledby":c,style:s,onKeyup:f,onKeydown:p,onClick:m,onMousedown:()=>{y(`selectstart`,window,e=>{e.preventDefault()},{once:!0})}},n(`div`,{class:`${u}-checkbox-box-wrapper`},`\xA0`,n(`div`,{class:`${u}-checkbox-box`},n(O,null,{default:()=>this.indeterminate?n(`div`,{key:`indeterminate`,class:`${u}-checkbox-icon`},P()):n(`div`,{key:`check`,class:`${u}-checkbox-icon`},N())}),n(`div`,{class:`${u}-checkbox-box__border`}))),h)}});export{M as n,I as t};