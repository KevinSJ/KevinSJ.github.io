import{M as e,P as t,k as n,y as r}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{c as i,d as a,n as o,p as s}from"./use-theme-DhsjZbrd.js";import{t as c}from"./use-compitable-Bk-MfS5r.js";import{t as l}from"./use-config-DExXFrz7.js";import{t as u}from"./use-css-vars-class-BbDgGg-c.js";import{n as d}from"./light-DiyLcpKh.js";var f=i(`text`,`
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
`,[a(`strong`,`
 font-weight: var(--n-font-weight-strong);
 `),a(`italic`,{fontStyle:`italic`}),a(`underline`,{textDecoration:`underline`}),a(`code`,`
 line-height: 1.4;
 display: inline-block;
 font-family: var(--n-font-famliy-mono);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 box-sizing: border-box;
 padding: .05em .35em 0 .35em;
 border-radius: var(--n-code-border-radius);
 font-size: .9em;
 color: var(--n-code-text-color);
 background-color: var(--n-code-color);
 border: var(--n-code-border);
 `)]);t();var p=n({name:`Text`,props:Object.assign(Object.assign({},o.props),{code:Boolean,type:{type:String,default:`default`},delete:Boolean,strong:Boolean,italic:Boolean,underline:Boolean,depth:[String,Number],tag:String,as:{type:String,validator:()=>!0,default:void 0}}),setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:n}=l(e),i=o(`Typography`,`-text`,f,d,e,t),a=r(()=>{let{depth:t,type:n}=e,r=n==="default"?t===void 0?`textColor`:`textColor${t}Depth`:s(`textColor`,n),{common:{fontWeightStrong:a,fontFamilyMono:o,cubicBezierEaseInOut:c},self:{codeTextColor:l,codeBorderRadius:u,codeColor:d,codeBorder:f,[r]:p}}=i.value;return{"--n-bezier":c,"--n-text-color":p,"--n-font-weight-strong":a,"--n-font-famliy-mono":o,"--n-code-border-radius":u,"--n-code-text-color":l,"--n-code-color":d,"--n-code-border":f}}),p=n?u(`text`,r(()=>`${e.type[0]}${e.depth||``}`),a,e):void 0;return{mergedClsPrefix:t,compitableTag:c(e,[`as`,`tag`]),cssVars:n?void 0:a,themeClass:p?.themeClass,onRender:p?.onRender}},render(){var t,n;let{mergedClsPrefix:r}=this;(t=this.onRender)==null||t.call(this);let i=[`${r}-text`,this.themeClass,{[`${r}-text--code`]:this.code,[`${r}-text--delete`]:this.delete,[`${r}-text--strong`]:this.strong,[`${r}-text--italic`]:this.italic,[`${r}-text--underline`]:this.underline}],a=(n=this.$slots).default?.call(n);return this.code?e(`code`,{class:i,style:this.cssVars},this.delete?e(`del`,null,a):a):this.delete?e(`del`,{class:i,style:this.cssVars},a):e(this.compitableTag||`span`,{class:i,style:this.cssVars},a)}});export{p as t};