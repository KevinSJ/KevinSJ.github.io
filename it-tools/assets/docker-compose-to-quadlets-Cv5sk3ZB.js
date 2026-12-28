import{$t as e,C as t,D as n,Dt as r,E as i,Ft as a,J as o,K as s,P as c,S as l,b as u,it as d,k as f,lt as p,m,vt as h,x as g,y as _}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{t as v}from"./FormItem-C3Hhsz1c.js";import{t as y}from"./Select-DRE7uj15.js";import{t as b}from"./TextareaCopyable-CyjuCNUa.js";import{t as x}from"./Input-DAmGRxh1.js";import{t as S}from"./Divider-DE_K_rAJ.js";import{t as C}from"./DynamicTags-Dz51TgSx.js";import{n as w}from"./vue-i18n.runtime-DYrrSVxH.js";import{t as T}from"./c-card-DkjiuZGo.js";import{t as E}from"./InputCopyable-DppZulN_.js";import{t as D}from"./c-label-Cfp74AiJ.js";import{t as O}from"./c-alert-Bng6o9mg.js";import{t as k}from"./c-monaco-editor-BGS8R8qg.js";import{t as A}from"./src-CnRjrbX9.js";c(),p(),a();var j={relative:``,"w-full":``},M=f({__name:`docker-compose-to-quadlets`,setup(a){let{t:c}=w(),f=h({compose:`
version: '3.8'
services:
  web:
    image: nginx:alpine
    ports:
      - "8080:80"
    environment:
      NODE_ENV: production
    depends_on:
      - db
      
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: myapp
    volumes:
      - db_data:/var/lib/postgresql/data

volumes:
  db_data:
`,unit:{description:`My Application Stack`,after:[`network-online.target`],wants:[`network-online.target`]},service:{restart:`always`},install:{wantedBy:[`multi-user.target`]}}),p=[{label:c(`tools.docker-compose-to-quadlets.texts.label-no`),value:`no`},{label:c(`tools.docker-compose-to-quadlets.texts.label-always`),value:`always`},{label:c(`tools.docker-compose-to-quadlets.texts.label-on-failure`),value:`on-failure`}],M=new A,N=_(()=>{try{return{quadlets:M.composeToQuadlet(f.value.compose.trim(),{unit:f.value.unit,service:f.value.service,install:f.value.install}),errors:``}}catch(e){return{quadlets:[],errors:e.toString()}}}),P={automaticLayout:!0,formatOnType:!0,formatOnPaste:!0};return(a,h)=>{let _=k,w=D,A=x,M=v,F=C,I=y,L=T,R=S,z=E,B=O;return s(),t(`div`,null,[n(w,{label:r(c)(`tools.docker-compose-to-quadlets.texts.label-paste-your-docker-compose-file-content-here`),"mb-2":``},{default:d(()=>[u(`div`,j,[n(_,{value:r(f).compose,"onUpdate:value":h[0]||=e=>r(f).compose=e,theme:`vs-dark`,language:`yaml`,height:`250px`,options:P},null,8,[`value`])])]),_:1},8,[`label`]),n(L,{title:r(c)(`tools.docker-compose-to-quadlets.texts.title-options`)},{default:d(()=>[n(M,{label:r(c)(`tools.docker-compose-to-quadlets.texts.label-description`),"label-placement":`left`},{default:d(()=>[n(A,{value:r(f).unit.description,"onUpdate:value":h[1]||=e=>r(f).unit.description=e},null,8,[`value`])]),_:1},8,[`label`]),n(M,{label:r(c)(`tools.docker-compose-to-quadlets.texts.label-after-targets`),"label-placement":`left`},{default:d(()=>[n(F,{value:r(f).unit.after,"onUpdate:value":h[2]||=e=>r(f).unit.after=e},null,8,[`value`])]),_:1},8,[`label`]),n(M,{label:r(c)(`tools.docker-compose-to-quadlets.texts.label-wants-targets`),"label-placement":`left`},{default:d(()=>[n(F,{value:r(f).unit.wants,"onUpdate:value":h[3]||=e=>r(f).unit.wants=e},null,8,[`value`])]),_:1},8,[`label`]),n(M,{label:r(c)(`tools.docker-compose-to-quadlets.texts.label-restart-policy`),"label-placement":`left`},{default:d(()=>[n(I,{value:r(f).service.restart,"onUpdate:value":h[4]||=e=>r(f).service.restart=e,options:p},null,8,[`value`])]),_:1},8,[`label`]),n(M,{label:r(c)(`tools.docker-compose-to-quadlets.texts.label-wantedby`),"label-placement":`left`},{default:d(()=>[n(F,{value:r(f).install.wantedBy,"onUpdate:value":h[5]||=e=>r(f).install.wantedBy=e},null,8,[`value`])]),_:1},8,[`label`])]),_:1},8,[`title`]),n(R),(s(!0),t(m,null,o(r(N).quadlets,({filename:e,content:t})=>(s(),g(L,{key:e,title:`Quadlet file: ${e}`},{default:d(()=>[n(z,{label:r(c)(`tools.docker-compose-to-quadlets.texts.label-typical-storage-location`),"label-placement":`left`,value:`/etc/containers/systemd/${e}`},null,8,[`label`,`value`]),n(b,{value:t,language:`ini`,"download-file-name":e},null,8,[`value`,`download-file-name`])]),_:2},1032,[`title`]))),128)),r(N).errors?(s(),g(B,{key:0,"mt-1":``,"text-center":``,type:`error`},{default:d(()=>[i(e(r(N).errors),1)]),_:1})):l(``,!0)])}}});export{M as default};