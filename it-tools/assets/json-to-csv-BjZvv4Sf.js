import{o as e}from"./rolldown-runtime-DAXXjFlN.js";import{Dt as t,K as n,P as r,k as i,lt as a,x as o}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{t as s}from"./dist-CcFCmzk9.js";import{n as c}from"./vue-i18n.runtime-DYrrSVxH.js";import{t as l}from"./defaults-CYWGbL02.js";import{t as u}from"./FormatTransformer-zHBYZ8O7.js";import{t as d}from"./dist-B7S-HhaK.js";var f=e(s(),1);function p({array:e}){let t=new Set;return e.forEach(e=>Object.keys(d(e)).forEach(e=>t.add(e))),Array.from(t)}function m(e){if(e===null)return`null`;if(e===void 0)return``;let t=String(e);return/[",\r\n]/.test(t)?`"${t.replace(/"/g,`""`)}"`:t}function h({arrayOrObject:e}){let t=Array.isArray(e)?e:[e],n=p({array:t}),r=t.map(e=>n.map(t=>m(d(e)[t])));return[n.map(m).join(`,`),...r].join(`
`)}r(),a();var g=`[
   {
      "Age": 18,
      "Country": "Germany",
      "Gender": "Male",
      "Purchased": "N",
      "Salary": 20000
   },
   {
      "Age": 19,
      "Country": "France",
      "Gender": "Female",
      "Purchased": "N",
      "Salary": 22000
   },
   {
      "Age": 20,
      "Country": "England",
      "Gender": "Female",
      "Purchased": "N",
      "Salary": 24000
   }
]`,_=i({__name:`json-to-csv`,setup(e){let{t:r}=c();function i(e){return l(()=>e===``?``:h({arrayOrObject:JSON.parseBigNum(e)}),``)}let a=[{validator:e=>e===``||f.default.parse(e),message:r(`tools.json-to-csv.texts.message-provided-json-is-not-valid`)}];return(e,s)=>{let c=u;return n(),o(c,{"input-label":t(r)(`tools.json-to-csv.texts.input-label-your-raw-json`),"input-default":g,"input-placeholder":t(r)(`tools.json-to-csv.texts.input-placeholder-paste-your-raw-json-here`),"output-label":t(r)(`tools.json-to-csv.texts.output-label-csv-version-of-your-json`),"input-validation-rules":a,transformer:i,"download-file-name":`output.csv`},null,8,[`input-label`,`input-placeholder`,`output-label`])}}});export{_ as default};