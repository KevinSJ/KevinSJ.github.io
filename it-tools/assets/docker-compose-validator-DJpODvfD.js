import{o as e}from"./rolldown-runtime-DAXXjFlN.js";import{$t as t,C as n,D as r,Dt as i,E as a,Ft as o,J as s,K as c,P as l,S as u,b as d,ft as f,it as p,k as m,lt as h,m as g,vt as _,x as v,y}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{t as b}from"./Alert-DYc0Zl85.js";import{t as x}from"./a-CpxpTD8L.js";import{n as S}from"./vue-i18n.runtime-DYrrSVxH.js";import{t as C}from"./c-label-Cfp74AiJ.js";import{t as w}from"./c-monaco-editor-BGS8R8qg.js";import{t as T}from"./composeverter-CS3hZ9zr.js";l(),h(),o();var E=e(T(),1),D={relative:``,"w-full":``},O={key:0},k={key:1},A=m({__name:`docker-compose-validator`,setup(e){let{t:o}=S(),l=_(`version: '3.3'
services:
    nginx:
        ports:
            - '80:80'
        volumes:
            - '/var/run/docker.sock:/tmp/docker.sock:ro'
        restart: always
        logging:
            options:
                max-size: 1g
        image: nginx`),m=y(()=>{try{return(0,E.validateDockerComposeToCommonSpec)(l.value)}catch(e){return e.toString().split(`
`).map(e=>({line:-1,message:e,helpLink:``}))}}),h=y(()=>m.value),T={automaticLayout:!0,formatOnType:!0,formatOnPaste:!0};return(e,m)=>{let _=w,y=C,S=x,E=b;return c(),n(`div`,null,[r(y,{label:i(o)(`tools.docker-compose-validator.texts.label-paste-your-docker-compose-file-content`)},{default:p(()=>[d(`div`,D,[r(_,{value:i(l),"onUpdate:value":m[0]||=e=>f(l)?l.value=e:null,theme:`vs-dark`,language:`yaml`,height:`250px`,options:T},null,8,[`value`])])]),_:1},8,[`label`]),i(h).length>0?(c(),n(`div`,O,[r(E,{title:i(o)(`tools.docker-compose-validator.texts.title-the-following-errors-occured`),type:`error`,"mt-5":``},{default:p(()=>[d(`ul`,null,[(c(!0),n(g,null,s(i(h),(e,r)=>(c(),n(`li`,{key:r},[a(t(e.message)+` (`,1),e.helpLink?(c(),v(S,{key:0,target:`_blank`,rel:`noreferer noopener`},{default:p(()=>[a(t(i(o)(`tools.docker-compose-validator.texts.tag-see-docker-compose-help`)),1)]),_:1})):u(``,!0),a(t(i(o)(`tools.docker-compose-validator.texts.tag-`)),1)]))),128))])]),_:1},8,[`title`])])):(c(),n(`div`,k,[r(E,{type:`success`,"mt-5":``},{default:p(()=>[a(t(i(o)(`tools.docker-compose-validator.texts.tag-validation-successful`)),1)]),_:1})]))])}}});export{A as default};