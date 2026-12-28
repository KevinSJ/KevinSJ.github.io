import{$t as e,C as t,D as n,Dt as r,Ft as i,K as a,P as o,b as s,it as c,k as l,lt as u,vt as d,x as f}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{t as p}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{n as m}from"./vue-i18n.runtime-DYrrSVxH.js";import{t as h}from"./c-card-DkjiuZGo.js";import{t as g}from"./c-markdown-CkhGPwe6.js";import{t as _}from"./c-buttons-select-B8KHUVjY.js";import{t as v}from"./c-diff-editor-BLe_mjm0.js";var y=`# Release notes

## Added

- JSON export for reports
- Keyboard shortcuts for navigation
- Markdown table previews

## Fixed

- Preserve whitespace in code blocks

## Plugin support

| user | host | plugin |
| --- | --- | --- |
| mysql.infoschema | localhost | caching_sha2_password |
| mysql.session | localhost | caching_sha2_password |
| mysql.sys | localhost | caching_sha2_password |

\`inline code\` stays readable in preview mode.
`,b=`# Release notes

## Added

- JSON and CSV export for reports
- Keyboard shortcuts for navigation
- Dark mode support for charts
- Markdown table previews

## Fixed

- Preserve whitespace in fenced code blocks

## Plugin support

| user | host | plugin |
| --- | --- | --- |
| mysql.session | localhost | caching_sha2_password |
| mysql.sys | localhost | caching_sha2_password |

\`\`\`sql
select user, host, plugin
from mysql.user;
\`\`\`
`;o(),u(),i();var x={class:`markdown-diff-tool`},S={flex:``,"justify-center":``,"mb-4":``},C={class:`markdown-preview-grid`},w={class:`markdown-preview-pane`,"data-test-id":`source-markdown-preview`},T={class:`markdown-preview-pane`,"data-test-id":`modified-markdown-preview`},E=p(l({__name:`markdown-diff`,setup(i){let{t:o}=m(),l=d(`code`),u=d(y),p=d(b),E=[{label:o(`tools.markdown-diff.texts.label-code`),value:`code`},{label:o(`tools.markdown-diff.texts.label-preview`),value:`preview`}];return(i,d)=>{let m=_,y=v,b=h,D=g;return a(),t(`div`,x,[s(`div`,S,[n(m,{value:l.value,"onUpdate:value":d[0]||=e=>l.value=e,options:E,size:`small`},null,8,[`value`])]),l.value===`code`?(a(),f(b,{key:0,"w-full":``,"important:flex-1":``,"important:pa-0":``},{default:c(()=>[n(y,{original:u.value,"onUpdate:original":d[1]||=e=>u.value=e,modified:p.value,"onUpdate:modified":d[2]||=e=>p.value=e,"test-id":`markdown-diff-editor`,language:`markdown`,height:`clamp(620px, 72vh, 820px)`},null,8,[`original`,`modified`])]),_:1})):(a(),f(b,{key:1,"data-test-id":`markdown-preview`,"w-full":``},{default:c(()=>[s(`div`,C,[s(`section`,null,[s(`h3`,null,e(r(o)(`tools.markdown-diff.texts.tag-source-markdown`)),1),s(`div`,w,[n(D,{markdown:u.value},null,8,[`markdown`])])]),s(`section`,null,[s(`h3`,null,e(r(o)(`tools.markdown-diff.texts.tag-modified-markdown`)),1),s(`div`,T,[n(D,{markdown:p.value},null,8,[`markdown`])])])])]),_:1}))])}}}),[[`__scopeId`,`data-v-334c61e7`]]);export{E as default};