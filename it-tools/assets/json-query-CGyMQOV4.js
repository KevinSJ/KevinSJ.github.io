import{o as e}from"./rolldown-runtime-DAXXjFlN.js";import{$t as t,C as n,D as r,Dt as i,E as a,Ft as o,K as s,P as c,b as l,ft as u,it as d,k as f,lt as p,vt as m,y as h}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{t as g}from"./dist-CcFCmzk9.js";import{t as _}from"./a-CpxpTD8L.js";import{r as v}from"./queryParams-DkoWOHGA.js";import{t as y}from"./c-input-text-DH5WQWi7.js";import{t as b}from"./validation-DLwAYDb-.js";import{n as x}from"./vue-i18n.runtime-DYrrSVxH.js";import{t as S}from"./c-card-DkjiuZGo.js";import{t as C}from"./CodeBlockCopyable-DBm3WD69.js";import{n as w}from"./jsonquery-DZOz5bb7.js";c(),p(),o();var T=e(g(),1),E={"mb-2":``,flex:``,"justify-center":``},D=2,O=f({__name:`json-query`,setup(e){let{t:o}=x(),c=v({tool:`json-query`,name:`q`,defaultValue:`
  .friends 
    | filter(.city == "New York") 
    | sort(.age) 
    | pick(.name, .age)
`}),f=m(`{
  "friends": [
    { "name": "Chris", "age": 23, "city": "New York" },
    { "name": "Emily", "age": 19, "city": "Atlanta" },
    { "name": "Joe", "age": 32, "city": "New York" },
    { "name": "Kevin", "age": 19, "city": "Atlanta" },
    { "name": "Michelle", "age": 27, "city": "Los Angeles" },
    { "name": "Robert", "age": 45, "city": "Manhattan" },
    { "name": "Sarah", "age": 31, "city": "New York" }
  ]
}`),p=h(()=>{try{let e=JSON.parseBigNum(f.value);return JSON.stringify(w(e,c.value),null,D)}catch(e){return e.toString()}}),g=b({source:f,rules:[{validator:e=>T.default.parse(e),message:o(`tools.json-query.texts.message-provided-json-is-not-valid`)}]});return(e,m)=>{let h=y,v=_,b=S,x=C;return s(),n(`div`,null,[r(b,{title:i(o)(`tools.json-query.texts.title-input`),"mb-2":``},{default:d(()=>[r(h,{value:i(c),"onUpdate:value":m[0]||=e=>u(c)?c.value=e:null,label:i(o)(`tools.json-query.texts.label-json-query`),placeholder:i(o)(`tools.json-query.texts.placeholder-put-your-json-query-string-here`),"mb-2":``},null,8,[`value`,`label`,`placeholder`]),l(`div`,E,[r(v,{target:`_blank`,href:`https://jsonquerylang.org/docs/`},{default:d(()=>[a(t(i(o)(`tools.json-query.texts.tag-see-json-query-lang-documentation`)),1)]),_:1})]),r(h,{value:i(f),"onUpdate:value":m[1]||=e=>u(f)?f.value=e:null,label:i(o)(`tools.json-query.texts.label-json`),multiline:``,placeholder:i(o)(`tools.json-query.texts.placeholder-put-your-json-here`),rows:`5`,validation:i(g),"mb-2":``},null,8,[`value`,`label`,`placeholder`,`validation`])]),_:1},8,[`title`]),r(b,{title:i(o)(`tools.json-query.texts.title-result`)},{default:d(()=>[r(x,{value:i(p),language:`json`},null,8,[`value`])]),_:1},8,[`title`])])}}});export{O as default};