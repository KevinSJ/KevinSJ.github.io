import{o as e}from"./rolldown-runtime-DAXXjFlN.js";import{Dt as t,K as n,P as r,k as i,lt as a,x as o}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{t as s}from"./dist-CcFCmzk9.js";import{n as c}from"./vue-i18n.runtime-DYrrSVxH.js";import{t as l}from"./defaults-CYWGbL02.js";import{t as u}from"./FormatTransformer-zHBYZ8O7.js";import{t as d}from"./jsonar-mod-BUA2uG26.js";r(),a();var f=e(d(),1),p=e(s(),1),m=`{
  a:"b", 
  arr: [1, "2"], 
  nested: {
    c:12, 
    d: "az"
  }
}`,h=i({__name:`json-to-php-array`,setup(e){let{t:r}=c();function i(e){return l(()=>f.arrify(p.default.parse(e),{prettify:!0}),``)}let a=[{validator:e=>p.default.parse(e),message:r(`tools.json-to-php-array.texts.message-provided-json-is-not-valid`)}];return(e,s)=>{let c=u;return n(),o(c,{"input-label":t(r)(`tools.json-to-php-array.texts.input-label-your-json`),"input-default":m,"input-placeholder":t(r)(`tools.json-to-php-array.texts.input-placeholder-paste-your-json-here`),"output-label":t(r)(`tools.json-to-php-array.texts.output-label-php-array-version`),"input-validation-rules":a,transformer:i},null,8,[`input-label`,`input-placeholder`,`output-label`])}}});export{h as default};