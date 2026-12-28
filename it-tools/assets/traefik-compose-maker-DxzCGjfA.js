import{D as e,Dt as t,K as n,P as r,S as i,it as a,k as o,lt as s,vt as c,x as l,y as u}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{t as d}from"./FormItem-C3Hhsz1c.js";import{t as f}from"./TextareaCopyable-CyjuCNUa.js";import{t as p}from"./Input-DAmGRxh1.js";import{t as m}from"./Card-BEqaHAFi.js";import{t as h}from"./Space-BJn5lNP7.js";import{t as g}from"./Switch-BDiMbupp.js";import{t as _}from"./Form-D_Z328iA.js";import{n as v}from"./vue-i18n.runtime-DYrrSVxH.js";import{t as y}from"./n-input-number-i18n-DOHNCxeH.js";function b(e){return e.proxiedServiceName===``||e.proxiedServiceImage===``||e.proxiedServiceHostName===``?``:`
version: "3.3"
services:
  traefik:
    image: "traefik:v2.11"
    container_name: "traefik"
    command:
      ${e.logDebug?`- "--log.level=DEBUG"`:``}
      - "--api=true"
      - "--providers.docker=true"
      - "--providers.docker.exposedbydefault=false"
      - "--entrypoints.web.address=:80"
      - "--entrypoints.websecure.address=:443"
      - "--certificatesresolvers.${e.certResolverName}.acme.httpchallenge=true"
      - "--certificatesresolvers.${e.certResolverName}.acme.httpchallenge.entrypoint=web"
      ${e.letEncryptTest?`- "--certificatesresolvers.${e.certResolverName}.acme.caserver=https://acme-staging-v02.api.letsencrypt.org/directory"`:``}
      - "--certificatesresolvers.${e.certResolverName}.acme.email=${e.postmasterEmail}"
      - "--certificatesresolvers.${e.certResolverName}.acme.storage=/letsencrypt/acme.json"
    labels:
      ${e.dashboard?`
      - "traefik.http.routers.dashboard.rule=Host(\`${e.traefikDashboardHostName}\`) && (PathPrefix('/api') || PathPrefix('/dashboard'))"
      - "traefik.http.routers.dashboard.service=api@internal"
      - "traefik.http.routers.dashboard.middlewares=auth"
      - "traefik.http.middlewares.auth.basicauth.users=${e.dashboardUserAndPass}"
      `:``}
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - "./letsencrypt:/letsencrypt"
      - "/var/run/docker.sock:/var/run/docker.sock:ro"

  ${e.proxiedServiceName}:
    image: ${e.proxiedServiceImage}
    labels:
      - "traefik.enable=true"
      - "traefik.http.middlewares.${e.proxiedServiceName}-redirect.redirectscheme.scheme=https"
      - "traefik.http.middlewares.${e.proxiedServiceName}-redirect.redirectscheme.permanent=true"
      ${e.loadBalance?`- "traefik.http.services.${e.proxiedServiceName}.loadbalancer.server.port=${e.proxiedServiceLoadBalancePort}"`:``}
      - "traefik.http.routers.${e.proxiedServiceName}.rule=Host(\`${e.proxiedServiceHostName}\`)"
      - "traefik.http.routers.${e.proxiedServiceName}.entrypoints=web"
      - "traefik.http.routers.${e.proxiedServiceName}-secure.rule=Host(\`${e.proxiedServiceHostName}\`)"
      - "traefik.http.routers.${e.proxiedServiceName}-secure.entrypoints=websecure"
      - "traefik.http.routers.${e.proxiedServiceName}-secure.tls=true"
      - "traefik.http.routers.${e.proxiedServiceName}-secure.tls.certresolver=${e.certResolverName}"
      `}r(),s();var x=o({__name:`traefik-compose-maker`,setup(r){let{t:o}=v(),s=c({logDebug:!1,certResolverName:``,postmasterEmail:``,letEncryptTest:!1,dashboard:!1,traefikDashboardHostName:``,dashboardUserAndPass:``,proxiedServiceName:``,proxiedServiceImage:``,proxiedServiceLoadBalancePort:80,proxiedServiceHostName:``,loadBalance:!1}),x=u(()=>b(s.value));return(r,c)=>{let u=p,v=d,b=y,S=g,C=h,w=f,T=m,E=_;return n(),l(T,{title:t(o)(`tools.traefik-compose-maker.texts.title-traefik-docker-compose-generator`)},{default:a(()=>[e(E,{model:t(s),"label-placement":`left`},{default:a(()=>[e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-proxied-service-name`)},{default:a(()=>[e(u,{value:t(s).proxiedServiceName,"onUpdate:value":c[0]||=e=>t(s).proxiedServiceName=e,placeholder:t(o)(`tools.traefik-compose-maker.texts.placeholder-enter-service-name`)},null,8,[`value`,`placeholder`])]),_:1},8,[`label`]),e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-proxied-service-image`)},{default:a(()=>[e(u,{value:t(s).proxiedServiceImage,"onUpdate:value":c[1]||=e=>t(s).proxiedServiceImage=e,placeholder:t(o)(`tools.traefik-compose-maker.texts.placeholder-enter-image-name`)},null,8,[`value`,`placeholder`])]),_:1},8,[`label`]),e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-proxied-service-host-name`)},{default:a(()=>[e(u,{value:t(s).proxiedServiceHostName,"onUpdate:value":c[2]||=e=>t(s).proxiedServiceHostName=e,placeholder:t(o)(`tools.traefik-compose-maker.texts.placeholder-enter-service-hostname`)},null,8,[`value`,`placeholder`])]),_:1},8,[`label`]),e(C,null,{default:a(()=>[e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-proxied-service-load-balancer-port`)},{default:a(()=>[e(b,{value:t(s).proxiedServiceLoadBalancePort,"onUpdate:value":c[3]||=e=>t(s).proxiedServiceLoadBalancePort=e,placeholder:t(o)(`tools.traefik-compose-maker.texts.placeholder-enter-port`)},null,8,[`value`,`placeholder`])]),_:1},8,[`label`]),e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-enable-load-balancer`)},{default:a(()=>[e(S,{value:t(s).loadBalance,"onUpdate:value":c[4]||=e=>t(s).loadBalance=e},null,8,[`value`])]),_:1},8,[`label`])]),_:1}),e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-cert-resolver-name`)},{default:a(()=>[e(u,{value:t(s).certResolverName,"onUpdate:value":c[5]||=e=>t(s).certResolverName=e,placeholder:t(o)(`tools.traefik-compose-maker.texts.placeholder-enter-cert-resolver-name`)},null,8,[`value`,`placeholder`])]),_:1},8,[`label`]),e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-postmaster-email`)},{default:a(()=>[e(u,{value:t(s).postmasterEmail,"onUpdate:value":c[6]||=e=>t(s).postmasterEmail=e,placeholder:t(o)(`tools.traefik-compose-maker.texts.placeholder-enter-email`)},null,8,[`value`,`placeholder`])]),_:1},8,[`label`]),e(C,null,{default:a(()=>[e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-let-s-encrypt-test-mode`)},{default:a(()=>[e(S,{value:t(s).letEncryptTest,"onUpdate:value":c[7]||=e=>t(s).letEncryptTest=e},null,8,[`value`])]),_:1},8,[`label`]),e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-enable-dashboard`)},{default:a(()=>[e(S,{value:t(s).dashboard,"onUpdate:value":c[8]||=e=>t(s).dashboard=e},null,8,[`value`])]),_:1},8,[`label`]),e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-log-level-debug`)},{default:a(()=>[e(S,{value:t(s).logDebug,"onUpdate:value":c[9]||=e=>t(s).logDebug=e},null,8,[`value`])]),_:1},8,[`label`])]),_:1}),e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-traefik-dashboard-host-name`)},{default:a(()=>[e(u,{value:t(s).traefikDashboardHostName,"onUpdate:value":c[10]||=e=>t(s).traefikDashboardHostName=e,placeholder:t(o)(`tools.traefik-compose-maker.texts.placeholder-enter-dashboard-host-name`)},null,8,[`value`,`placeholder`])]),_:1},8,[`label`]),e(v,{label:t(o)(`tools.traefik-compose-maker.texts.label-dashboard-user-and-password`)},{default:a(()=>[e(u,{value:t(s).dashboardUserAndPass,"onUpdate:value":c[11]||=e=>t(s).dashboardUserAndPass=e,placeholder:t(o)(`tools.traefik-compose-maker.texts.placeholder-user-password`)},null,8,[`value`,`placeholder`])]),_:1},8,[`label`]),t(x)?(n(),l(T,{key:0,title:t(o)(`tools.traefik-compose-maker.texts.title-generated-compose-entry`)},{default:a(()=>[e(w,{value:t(x),language:`yaml`},null,8,[`value`])]),_:1},8,[`title`])):i(``,!0)]),_:1},8,[`model`])]),_:1},8,[`title`])}}});export{x as default};