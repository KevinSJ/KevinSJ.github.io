import{M as e,P as t,k as n,y as r}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{c as i,n as a,p as o,s,u as c}from"./use-theme-DhsjZbrd.js";import{t as l}from"./use-config-DExXFrz7.js";import{t as u}from"./use-css-vars-class-BbDgGg-c.js";import{t as d}from"./use-locale-PKpCAWpN.js";import{n as f}from"./replaceable-DxPUHPx2.js";import{t as p}from"./light-B2ryVNTN.js";t();var m=n({name:`Empty`,render(){return e(`svg`,{viewBox:`0 0 28 28`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},e(`path`,{d:`M26 7.5C26 11.0899 23.0899 14 19.5 14C15.9101 14 13 11.0899 13 7.5C13 3.91015 15.9101 1 19.5 1C23.0899 1 26 3.91015 26 7.5ZM16.8536 4.14645C16.6583 3.95118 16.3417 3.95118 16.1464 4.14645C15.9512 4.34171 15.9512 4.65829 16.1464 4.85355L18.7929 7.5L16.1464 10.1464C15.9512 10.3417 15.9512 10.6583 16.1464 10.8536C16.3417 11.0488 16.6583 11.0488 16.8536 10.8536L19.5 8.20711L22.1464 10.8536C22.3417 11.0488 22.6583 11.0488 22.8536 10.8536C23.0488 10.6583 23.0488 10.3417 22.8536 10.1464L20.2071 7.5L22.8536 4.85355C23.0488 4.65829 23.0488 4.34171 22.8536 4.14645C22.6583 3.95118 22.3417 3.95118 22.1464 4.14645L19.5 6.79289L16.8536 4.14645Z`,fill:`currentColor`}),e(`path`,{d:`M25 22.75V12.5991C24.5572 13.0765 24.053 13.4961 23.5 13.8454V16H17.5L17.3982 16.0068C17.0322 16.0565 16.75 16.3703 16.75 16.75C16.75 18.2688 15.5188 19.5 14 19.5C12.4812 19.5 11.25 18.2688 11.25 16.75L11.2432 16.6482C11.1935 16.2822 10.8797 16 10.5 16H4.5V7.25C4.5 6.2835 5.2835 5.5 6.25 5.5H12.2696C12.4146 4.97463 12.6153 4.47237 12.865 4H6.25C4.45507 4 3 5.45507 3 7.25V22.75C3 24.5449 4.45507 26 6.25 26H21.75C23.5449 26 25 24.5449 25 22.75ZM4.5 22.75V17.5H9.81597L9.85751 17.7041C10.2905 19.5919 11.9808 21 14 21L14.215 20.9947C16.2095 20.8953 17.842 19.4209 18.184 17.5H23.5V22.75C23.5 23.7165 22.7165 24.5 21.75 24.5H6.25C5.2835 24.5 4.5 23.7165 4.5 22.75Z`,fill:`currentColor`}))}}),h=i(`empty`,`
 display: flex;
 flex-direction: column;
 align-items: center;
 font-size: var(--n-font-size);
`,[c(`icon`,`
 width: var(--n-icon-size);
 height: var(--n-icon-size);
 font-size: var(--n-icon-size);
 line-height: var(--n-icon-size);
 color: var(--n-icon-color);
 transition:
 color .3s var(--n-bezier);
 `,[s(`+`,[c(`description`,`
 margin-top: 8px;
 `)])]),c(`description`,`
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `),c(`extra`,`
 text-align: center;
 transition: color .3s var(--n-bezier);
 margin-top: 12px;
 color: var(--n-extra-text-color);
 `)]);t();var g=n({name:`Empty`,props:Object.assign(Object.assign({},a.props),{description:String,showDescription:{type:Boolean,default:!0},showIcon:{type:Boolean,default:!0},size:{type:String,default:`medium`},renderIcon:Function}),slots:Object,setup(t){let{mergedClsPrefixRef:n,inlineThemeDisabled:i,mergedComponentPropsRef:s}=l(t),c=a(`Empty`,`-empty`,h,p,t,n),{localeRef:f}=d(`Empty`),g=r(()=>t.description??s?.value?.Empty?.description),_=r(()=>s?.value?.Empty?.renderIcon||(()=>e(m,null))),v=r(()=>{let{size:e}=t,{common:{cubicBezierEaseInOut:n},self:{[o(`iconSize`,e)]:r,[o(`fontSize`,e)]:i,textColor:a,iconColor:s,extraTextColor:l}}=c.value;return{"--n-icon-size":r,"--n-font-size":i,"--n-bezier":n,"--n-text-color":a,"--n-icon-color":s,"--n-extra-text-color":l}}),y=i?u(`empty`,r(()=>{let e=``,{size:n}=t;return e+=n[0],e}),v,t):void 0;return{mergedClsPrefix:n,mergedRenderIcon:_,localizedDescription:r(()=>g.value||f.value.description),cssVars:i?void 0:v,themeClass:y?.themeClass,onRender:y?.onRender}},render(){let{$slots:t,mergedClsPrefix:n,onRender:r}=this;return r?.(),e(`div`,{class:[`${n}-empty`,this.themeClass],style:this.cssVars},this.showIcon?e(`div`,{class:`${n}-empty__icon`},t.icon?t.icon():e(f,{clsPrefix:n},{default:this.mergedRenderIcon})):null,this.showDescription?e(`div`,{class:`${n}-empty__description`},t.default?t.default():this.localizedDescription):null,t.extra?e(`div`,{class:`${n}-empty__extra`},t.extra()):null)}});export{g as t};