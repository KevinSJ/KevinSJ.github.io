import{M as e,P as t,k as n,y as r}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{c as i,n as a,u as o}from"./use-theme-DhsjZbrd.js";import{t as s}from"./use-rtl-BBZmRy3c.js";import{a as c}from"./resolve-slot-BFXBVpe1.js";import{t as l}from"./use-config-DExXFrz7.js";import{t as u}from"./use-css-vars-class-BbDgGg-c.js";import{n as d}from"./light-CZEvx-5J.js";var f=i(`statistic`,[o(`label`,`
 font-weight: var(--n-label-font-weight);
 transition: .3s color var(--n-bezier);
 font-size: var(--n-label-font-size);
 color: var(--n-label-text-color);
 `),i(`statistic-value`,`
 margin-top: 4px;
 font-weight: var(--n-value-font-weight);
 `,[o(`prefix`,`
 margin: 0 4px 0 0;
 font-size: var(--n-value-font-size);
 transition: .3s color var(--n-bezier);
 color: var(--n-value-prefix-text-color);
 `,[i(`icon`,{verticalAlign:`-0.125em`})]),o(`content`,`
 font-size: var(--n-value-font-size);
 transition: .3s color var(--n-bezier);
 color: var(--n-value-text-color);
 `),o(`suffix`,`
 margin: 0 0 0 4px;
 font-size: var(--n-value-font-size);
 transition: .3s color var(--n-bezier);
 color: var(--n-value-suffix-text-color);
 `,[i(`icon`,{verticalAlign:`-0.125em`})])])]);t();var p=n({name:`Statistic`,props:Object.assign(Object.assign({},a.props),{tabularNums:Boolean,label:String,value:[String,Number]}),slots:Object,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:n,mergedRtlRef:i}=l(e),o=a(`Statistic`,`-statistic`,f,d,e,t),c=s(`Statistic`,i,t),p=r(()=>{let{self:{labelFontWeight:e,valueFontSize:t,valueFontWeight:n,valuePrefixTextColor:r,labelTextColor:i,valueSuffixTextColor:a,valueTextColor:s,labelFontSize:c},common:{cubicBezierEaseInOut:l}}=o.value;return{"--n-bezier":l,"--n-label-font-size":c,"--n-label-font-weight":e,"--n-label-text-color":i,"--n-value-font-weight":n,"--n-value-font-size":t,"--n-value-prefix-text-color":r,"--n-value-suffix-text-color":a,"--n-value-text-color":s}}),m=n?u(`statistic`,void 0,p,e):void 0;return{rtlEnabled:c,mergedClsPrefix:t,cssVars:n?void 0:p,themeClass:m?.themeClass,onRender:m?.onRender}},render(){var t;let{mergedClsPrefix:n,$slots:{default:r,label:i,prefix:a,suffix:o}}=this;return(t=this.onRender)==null||t.call(this),e(`div`,{class:[`${n}-statistic`,this.themeClass,this.rtlEnabled&&`${n}-statistic--rtl`],style:this.cssVars},c(i,t=>e(`div`,{class:`${n}-statistic__label`},this.label||t)),e(`div`,{class:`${n}-statistic-value`,style:{fontVariantNumeric:this.tabularNums?`tabular-nums`:``}},c(a,t=>t&&e(`span`,{class:`${n}-statistic-value__prefix`},t)),this.value===void 0?c(r,t=>t&&e(`span`,{class:`${n}-statistic-value__content`},t)):e(`span`,{class:`${n}-statistic-value__content`},this.value),c(o,t=>t&&e(`span`,{class:`${n}-statistic-value__suffix`},t))))}});export{p as t};