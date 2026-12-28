import{$t as e,D as t,Dt as n,E as r,Ft as i,K as a,P as o,ft as s,it as c,k as l,lt as u,vt as d,x as f}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{t as p}from"./FormItem-C3Hhsz1c.js";import{t as m}from"./Tree-DBjBWI3g.js";import{t as h}from"./TextareaCopyable-CyjuCNUa.js";import{n as g,t as _}from"./Upload-DaPmoUbR.js";import{t as v}from"./Input-DAmGRxh1.js";import{t as y}from"./Button-D0XH9hMX.js";import{t as b}from"./Card-BEqaHAFi.js";import{t as x}from"./Checkbox-TEazH2ZA.js";import{t as S}from"./RadioGroup-Cq5bwnst.js";import{t as C}from"./RadioButton-Cm3L55dZ.js";import{t as w}from"./Space-BJn5lNP7.js";import{t as T}from"./text-DGv8zuFh.js";import{i as E}from"./queryParams-DkoWOHGA.js";import{n as D}from"./vue-i18n.runtime-DYrrSVxH.js";o(),u(),i();var O=l({__name:`pack-files-for-ai`,setup(i){let{t:o}=D(),l=d([]),u=d([]),O=E({name:`fmt`,storageName:`pack-ai:f`,defaultValue:`markdown`}),k=E({name:`incl`,storageName:`pack-ai:i`,defaultValue:``}),A=E({name:`excl`,storageName:`pack-ai:e`,defaultValue:``}),j=E({name:`summary`,storageName:`pack-ai:s`,defaultValue:!0}),M=E({name:`dirstruct`,storageName:`pack-ai:d`,defaultValue:!0}),N=E({name:`linenums`,storageName:`pack-ai:l`,defaultValue:!1}),P=E({name:`empty`,storageName:`pack-ai:y`,defaultValue:!1}),F=E({name:`comments`,storageName:`pack-ai:c`,defaultValue:!1}),I=d(!1),L=d(``);function R({fileList:e}){l.value=e,u.value=V(e)}function z(e,t=``){return Object.entries(e).map(([e,n])=>({label:e,key:t+e,children:n?z(n,`${t+e}/`):void 0}))}function B(e){return(e.fullPath||e.name).replace(/^[/\\]/g,``)}function V(e){let t={};return e.forEach(e=>{let n=B(e).split(`/`),r=t;n.forEach((e,t)=>{r[e]||(r[e]=t===n.length-1?null:{}),r=r[e]})}),z(t)}async function H(){let e=l.value.filter(e=>{let t=B(e),n=k.value?new RegExp(k.value).test(t):!0,r=A.value?new RegExp(A.value).test(t):!1;return n&&!r});O.value===`xml`?L.value=await W(e):L.value=await G(e)}async function U(e){return K(await e.file?.text?.()||``,e.name.split(`.`).slice(-1)[0]||`txt`,{numberLines:N.value,removeEmptyLines:P.value,removeComments:F.value})}async function W(e){let t=`
<directory_structure>
${e.map(e=>`  ${B(e)}`).join(`
`)}
</directory_structure>
`,n=`
<files>
This section contains the contents of the repository's files.

${(await Promise.all(e.map(async e=>`<file path="${B(e)}">\n${await U(e)}\n</file>`))).join(`
`)}
</files>
`;return`${j.value?`
This file is a merged representation of the entire codebase, combined into a single document by Repomix.
The content has been processed where security check has been disabled.

<file_summary>{{ t('tools.pack-files-for-ai.texts.tag-this-section-contains-a-summary-of-this-file') }}<purpose>
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.
</purpose>

<file_format>
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  - File path as an attribute
  - Full contents of the file
</file_format>

<usage_guidelines>
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.
</usage_guidelines>

<notes>
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Security check has been disabled - content may contain sensitive information
- Files are sorted by Git change count (files with more changes are at the bottom)
</notes>

</file_summary>
`:``}\n${M.value?t:``}\n${n}`.trim()}async function G(e){let t=`
# Directory Structure
\`\`\`
${e.map(e=>`- ${B(e)}`).join(`
`)}
\`\`\`
`,n=`
# Files

${(await Promise.all(e.map(async e=>`## File: ${B(e)}\n\`\`\`\n${await U(e)}\n\`\`\``))).join(`
`)}
`;return`${j.value?`
This file is a merged representation of the entire codebase, combined into a single document by Repomix.
The content has been processed where security check has been disabled.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Security check has been disabled - content may contain sensitive information
- Files are sorted by Git change count (files with more changes are at the bottom)
`:``}\n${M.value?t:``}\n${n}`.trim()}function K(e,t,n={}){let r=e.split(/\r?\n/);if(n.removeComments){let n={js:[/(\/\/.*$)/gm,/(\/\*[\s\S]*?\*\/)/gm],ts:[/(\/\/.*$)/gm,/(\/\*[\s\S]*?\*\/)/gm],java:[/(\/\/.*$)/gm,/(\/\*[\s\S]*?\*\/)/gm],cpp:[/(\/\/.*$)/gm,/(\/\*[\s\S]*?\*\/)/gm],c:[/(\/\/.*$)/gm,/(\/\*[\s\S]*?\*\/)/gm],cs:[/(\/\/.*$)/gm,/(\/\*[\s\S]*?\*\/)/gm],vb:[/('.*$)/gm,/(REM\s.*$)/gi],py:[/(#.*$)/gm],rb:[/(#.*$)/gm],php:[/(\/\/.*$)/gm,/(\/\*[\s\S]*?\*\/)/gm,/(#.*$)/gm],swift:[/(\/\/.*$)/gm,/(\/\*[\s\S]*?\*\/)/gm],go:[/(\/\/.*$)/gm,/(\/\*[\s\S]*?\*\/)/gm],rs:[/(\/\/.*$)/gm,/(\/\*[\s\S]*?\*\/)/gm],sh:[/(#.*$)/gm]}[t.replace(/^\./,``).toLowerCase()];if(n){for(let t of n)e=e.replace(t,``);r=e.split(/\r?\n/)}}return n.removeEmptyLines&&(r=r.filter(e=>e.trim()!==``)),n.numberLines&&(r=r.map((e,t)=>`${t+1}: ${e}`)),r.join(`
`)}return(i,l)=>{let d=T,E=g,D=_,z=x,B=w,V=m,U=p,W=v,G=b,K=C,q=S,J=y,Y=h;return a(),f(G,{title:n(o)(`tools.pack-files-for-ai.texts.title-repomix-like-ai-pack-generator`)},{default:c(()=>[t(D,{multiple:``,"directory-dnd":``,"mb-1":``,"show-file-list":n(I),onChange:R},{default:c(()=>[t(E,null,{default:c(()=>[t(d,{style:{"font-size":`16px`}},{default:c(()=>[r(e(n(o)(`tools.pack-files-for-ai.texts.tag-click-or-drag-code-source-files-or-folder-to-this-area-to-add-to-package`)),1)]),_:1})]),_:1})]),_:1},8,[`show-file-list`]),t(B,{justify:`center`,"mb-2":``},{default:c(()=>[t(z,{checked:n(I),"onUpdate:checked":l[0]||=e=>s(I)?I.value=e:null},{default:c(()=>[r(e(n(o)(`tools.pack-files-for-ai.texts.tag-show-uploaded-files`)),1)]),_:1},8,[`checked`])]),_:1}),t(U,{label:n(o)(`tools.pack-files-for-ai.texts.label-directory-structure`)},{default:c(()=>[t(V,{data:n(u),"block-line":``},null,8,[`data`])]),_:1},8,[`label`]),t(U,{label:n(o)(`tools.pack-files-for-ai.texts.label-include-files-regexp`),"label-placement":`left`},{default:c(()=>[t(W,{value:n(k),"onUpdate:value":l[1]||=e=>s(k)?k.value=e:null,placeholder:n(o)(`tools.pack-files-for-ai.texts.placeholder-include-pattern-regexp`)},null,8,[`value`,`placeholder`])]),_:1},8,[`label`]),t(U,{label:n(o)(`tools.pack-files-for-ai.texts.label-exclude-files-regexp`),"label-placement":`left`},{default:c(()=>[t(W,{value:n(A),"onUpdate:value":l[2]||=e=>s(A)?A.value=e:null,placeholder:n(o)(`tools.pack-files-for-ai.texts.placeholder-exclude-pattern-regexp`),style:{"margin-top":`8px`}},null,8,[`value`,`placeholder`])]),_:1},8,[`label`]),t(G,{title:n(o)(`tools.pack-files-for-ai.texts.title-options`),"mb-2":``},{default:c(()=>[t(B,{justify:`space-evenly`},{default:c(()=>[t(z,{checked:n(j),"onUpdate:checked":l[3]||=e=>s(j)?j.value=e:null},{default:c(()=>[r(e(n(o)(`tools.pack-files-for-ai.texts.tag-include-file-summary`)),1)]),_:1},8,[`checked`]),t(z,{checked:n(M),"onUpdate:checked":l[4]||=e=>s(M)?M.value=e:null},{default:c(()=>[r(e(n(o)(`tools.pack-files-for-ai.texts.tag-include-directory-structure`)),1)]),_:1},8,[`checked`]),t(z,{checked:n(N),"onUpdate:checked":l[5]||=e=>s(N)?N.value=e:null},{default:c(()=>[r(e(n(o)(`tools.pack-files-for-ai.texts.tag-show-line-numbers`)),1)]),_:1},8,[`checked`]),t(z,{checked:n(P),"onUpdate:checked":l[6]||=e=>s(P)?P.value=e:null},{default:c(()=>[r(e(n(o)(`tools.pack-files-for-ai.texts.tag-remove-empty-lines`)),1)]),_:1},8,[`checked`]),t(z,{checked:n(F),"onUpdate:checked":l[7]||=e=>s(F)?F.value=e:null},{default:c(()=>[r(e(n(o)(`tools.pack-files-for-ai.texts.tag-remove-comments`)),1)]),_:1},8,[`checked`])]),_:1})]),_:1},8,[`title`]),t(B,{justify:`center`},{default:c(()=>[t(U,{label:n(o)(`tools.pack-files-for-ai.texts.label-output-format`),"label-placement":`left`},{default:c(()=>[t(q,{value:n(O),"onUpdate:value":l[8]||=e=>s(O)?O.value=e:null},{default:c(()=>[t(K,{label:n(o)(`tools.pack-files-for-ai.texts.label-xml`),value:`xml`},null,8,[`label`]),t(K,{label:n(o)(`tools.pack-files-for-ai.texts.label-markdown`),value:`markdown`},null,8,[`label`])]),_:1},8,[`value`])]),_:1},8,[`label`])]),_:1}),t(B,{justify:`center`},{default:c(()=>[t(J,{"mb-1":``,onClick:H},{default:c(()=>[r(` Generate `+e(n(O).toUpperCase()),1)]),_:1})]),_:1}),t(Y,{label:n(o)(`tools.pack-files-for-ai.texts.label-output-preview`),download:``,"download-file-name":`output.${n(O)===`xml`?`.xml`:`.md`}`,value:n(L),language:n(O)},null,8,[`label`,`download-file-name`,`value`,`language`])]),_:1},8,[`title`])}}});export{O as default};