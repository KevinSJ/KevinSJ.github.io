import{o as e}from"./rolldown-runtime-DAXXjFlN.js";import{Dt as t,K as n,P as r,k as i,lt as a,x as o}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{n as s}from"./vue-i18n.runtime-DYrrSVxH.js";import{t as c}from"./defaults-CYWGbL02.js";import{t as l}from"./FormatTransformer-zHBYZ8O7.js";import{t as u}from"./jsonar-mod-BUA2uG26.js";r(),a();var d=e(u(),1),f=`array(
  "a" => "b",
  "arr" => array(
    1,
    "2"
  ),
  "nested" => array(
    "c" => 12,
    "d" => "az"
  )
);`,p=i({__name:`php-array-to-json`,setup(e){let{t:r}=s();function i(e){return c(()=>JSON.stringify(d.parse(e),null,2),``)}let a=[{validator:e=>e===``||d.parse(e),message:r(`tools.php-array-to-json.texts.message-provided-php-array-is-not-valid`)}];return(e,s)=>{let c=l;return n(),o(c,{"input-label":t(r)(`tools.php-array-to-json.texts.input-label-your-php-array`),"input-default":f,"input-placeholder":t(r)(`tools.php-array-to-json.texts.input-placeholder-paste-your-php-array-here`),"output-label":t(r)(`tools.php-array-to-json.texts.output-label-json-version`),"output-language":`json`,"input-validation-rules":a,transformer:i},null,8,[`input-label`,`input-placeholder`,`output-label`])}}});export{p as default};