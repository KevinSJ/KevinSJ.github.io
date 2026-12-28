import{M as e,P as t,k as n,y as r}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{_ as i,c as a,d as o,n as s,p as c,s as l}from"./use-theme-DhsjZbrd.js";import{t as u}from"./format-length-D2OO_crk.js";import{t as d}from"./use-config-DExXFrz7.js";import{t as f}from"./use-css-vars-class-BbDgGg-c.js";import{n as p}from"./replaceable-DxPUHPx2.js";import{i as m,n as h,r as g,t as _}from"./Warning-52nlv2DT.js";import{t as v}from"./light-DlZ2BD0c.js";t();var y={success:e(h,null),error:e(m,null),warning:e(_,null),info:e(g,null)},b=n({name:`ProgressCircle`,props:{clsPrefix:{type:String,required:!0},status:{type:String,required:!0},strokeWidth:{type:Number,required:!0},fillColor:[String,Object],railColor:String,railStyle:[String,Object],percentage:{type:Number,default:0},offsetDegree:{type:Number,default:0},showIndicator:{type:Boolean,required:!0},indicatorTextColor:String,unit:String,viewBoxWidth:{type:Number,required:!0},gapDegree:{type:Number,required:!0},gapOffsetDegree:{type:Number,default:0}},setup(t,{slots:n}){let a=r(()=>{let e=`gradient`,{fillColor:n}=t;return typeof n==`object`?`${e}-${i(JSON.stringify(n))}`:e});function o(e,n,r,i){let{gapDegree:o,viewBoxWidth:s,strokeWidth:c}=t,l=50+c/2,u=`M ${l},${l} m 0,50
      a 50,50 0 1 1 0,-100
      a 50,50 0 1 1 0,100`,d=Math.PI*2*50;return{pathString:u,pathStyle:{stroke:i===`rail`?r:typeof t.fillColor==`object`?`url(#${a.value})`:r,strokeDasharray:`${Math.min(e,100)/100*(d-o)}px ${s*8}px`,strokeDashoffset:`-${o/2}px`,transformOrigin:n?`center`:void 0,transform:n?`rotate(${n}deg)`:void 0}}}let s=()=>{let n=typeof t.fillColor==`object`,r=n?t.fillColor.stops[0]:``,i=n?t.fillColor.stops[1]:``;return n&&e(`defs`,null,e(`linearGradient`,{id:a.value,x1:`0%`,y1:`100%`,x2:`100%`,y2:`0%`},e(`stop`,{offset:`0%`,"stop-color":r}),e(`stop`,{offset:`100%`,"stop-color":i})))};return()=>{let{fillColor:r,railColor:i,strokeWidth:a,offsetDegree:c,status:l,percentage:u,showIndicator:d,indicatorTextColor:f,unit:m,gapOffsetDegree:h,clsPrefix:g}=t,{pathString:_,pathStyle:v}=o(100,0,i,`rail`),{pathString:b,pathStyle:x}=o(u,c,r,`fill`),S=100+a;return e(`div`,{class:`${g}-progress-content`,role:`none`},e(`div`,{class:`${g}-progress-graph`,"aria-hidden":!0},e(`div`,{class:`${g}-progress-graph-circle`,style:{transform:h?`rotate(${h}deg)`:void 0}},e(`svg`,{viewBox:`0 0 ${S} ${S}`},s(),e(`g`,null,e(`path`,{class:`${g}-progress-graph-circle-rail`,d:_,"stroke-width":a,"stroke-linecap":`round`,fill:`none`,style:v})),e(`g`,null,e(`path`,{class:[`${g}-progress-graph-circle-fill`,u===0&&`${g}-progress-graph-circle-fill--empty`],d:b,"stroke-width":a,"stroke-linecap":`round`,fill:`none`,style:x}))))),d?e(`div`,null,n.default?e(`div`,{class:`${g}-progress-custom-content`,role:`none`},n.default()):l==="default"?e(`div`,{class:`${g}-progress-text`,style:{color:f},role:`none`},e(`span`,{class:`${g}-progress-text__percentage`},u),e(`span`,{class:`${g}-progress-text__unit`},m)):e(`div`,{class:`${g}-progress-icon`,"aria-hidden":!0},e(p,{clsPrefix:g},{default:()=>y[l]}))):null)}}});t();var x={success:e(h,null),error:e(m,null),warning:e(_,null),info:e(g,null)},S=n({name:`ProgressLine`,props:{clsPrefix:{type:String,required:!0},percentage:{type:Number,default:0},railColor:String,railStyle:[String,Object],fillColor:[String,Object],status:{type:String,required:!0},indicatorPlacement:{type:String,required:!0},indicatorTextColor:String,unit:{type:String,default:`%`},processing:{type:Boolean,required:!0},showIndicator:{type:Boolean,required:!0},height:[String,Number],railBorderRadius:[String,Number],fillBorderRadius:[String,Number]},setup(t,{slots:n}){let i=r(()=>u(t.height)),a=r(()=>typeof t.fillColor==`object`?`linear-gradient(to right, ${t.fillColor?.stops[0]} , ${t.fillColor?.stops[1]})`:t.fillColor),o=r(()=>t.railBorderRadius===void 0?t.height===void 0?``:u(t.height,{c:.5}):u(t.railBorderRadius)),s=r(()=>t.fillBorderRadius===void 0?t.railBorderRadius===void 0?t.height===void 0?``:u(t.height,{c:.5}):u(t.railBorderRadius):u(t.fillBorderRadius));return()=>{let{indicatorPlacement:r,railColor:c,railStyle:l,percentage:u,unit:d,indicatorTextColor:f,status:m,showIndicator:h,processing:g,clsPrefix:_}=t;return e(`div`,{class:`${_}-progress-content`,role:`none`},e(`div`,{class:`${_}-progress-graph`,"aria-hidden":!0},e(`div`,{class:[`${_}-progress-graph-line`,{[`${_}-progress-graph-line--indicator-${r}`]:!0}]},e(`div`,{class:`${_}-progress-graph-line-rail`,style:[{backgroundColor:c,height:i.value,borderRadius:o.value},l]},e(`div`,{class:[`${_}-progress-graph-line-fill`,g&&`${_}-progress-graph-line-fill--processing`],style:{maxWidth:`${t.percentage}%`,background:a.value,height:i.value,lineHeight:i.value,borderRadius:s.value}},r===`inside`?e(`div`,{class:`${_}-progress-graph-line-indicator`,style:{color:f}},n.default?n.default():`${u}${d}`):null)))),h&&r===`outside`?e(`div`,null,n.default?e(`div`,{class:`${_}-progress-custom-content`,style:{color:f},role:`none`},n.default()):m==="default"?e(`div`,{role:`none`,class:`${_}-progress-icon ${_}-progress-icon--as-text`,style:{color:f}},u,d):e(`div`,{class:`${_}-progress-icon`,"aria-hidden":!0},e(p,{clsPrefix:_},{default:()=>x[m]}))):null)}}});t();function C(e,t,n=100){return`m ${n/2} ${n/2-e} a ${e} ${e} 0 1 1 0 ${2*e} a ${e} ${e} 0 1 1 0 -${2*e}`}var w=n({name:`ProgressMultipleCircle`,props:{clsPrefix:{type:String,required:!0},viewBoxWidth:{type:Number,required:!0},percentage:{type:Array,default:[0]},strokeWidth:{type:Number,required:!0},circleGap:{type:Number,required:!0},showIndicator:{type:Boolean,required:!0},fillColor:{type:Array,default:()=>[]},railColor:{type:Array,default:()=>[]},railStyle:{type:Array,default:()=>[]}},setup(t,{slots:n}){let i=r(()=>t.percentage.map((e,n)=>`${Math.PI*e/100*(t.viewBoxWidth/2-t.strokeWidth/2*(1+2*n)-t.circleGap*n)*2}, ${t.viewBoxWidth*8}`)),a=(n,r)=>{let i=t.fillColor[r],a=typeof i==`object`?i.stops[0]:``,o=typeof i==`object`?i.stops[1]:``;return typeof t.fillColor[r]==`object`&&e(`linearGradient`,{id:`gradient-${r}`,x1:`100%`,y1:`0%`,x2:`0%`,y2:`100%`},e(`stop`,{offset:`0%`,"stop-color":a}),e(`stop`,{offset:`100%`,"stop-color":o}))};return()=>{let{viewBoxWidth:r,strokeWidth:o,circleGap:s,showIndicator:c,fillColor:l,railColor:u,railStyle:d,percentage:f,clsPrefix:p}=t;return e(`div`,{class:`${p}-progress-content`,role:`none`},e(`div`,{class:`${p}-progress-graph`,"aria-hidden":!0},e(`div`,{class:`${p}-progress-graph-circle`},e(`svg`,{viewBox:`0 0 ${r} ${r}`},e(`defs`,null,f.map((e,t)=>a(e,t))),f.map((t,n)=>e(`g`,{key:n},e(`path`,{class:`${p}-progress-graph-circle-rail`,d:C(r/2-o/2*(1+2*n)-s*n,o,r),"stroke-width":o,"stroke-linecap":`round`,fill:`none`,style:[{strokeDashoffset:0,stroke:u[n]},d[n]]}),e(`path`,{class:[`${p}-progress-graph-circle-fill`,t===0&&`${p}-progress-graph-circle-fill--empty`],d:C(r/2-o/2*(1+2*n)-s*n,o,r),"stroke-width":o,"stroke-linecap":`round`,fill:`none`,style:{strokeDasharray:i.value[n],strokeDashoffset:0,stroke:typeof l[n]==`object`?`url(#gradient-${n})`:l[n]}})))))),c&&n.default?e(`div`,null,e(`div`,{class:`${p}-progress-text`},n.default())):null)}}}),T=l([a(`progress`,{display:`inline-block`},[a(`progress-icon`,`
 color: var(--n-icon-color);
 transition: color .3s var(--n-bezier);
 `),o(`line`,`
 width: 100%;
 display: block;
 `,[a(`progress-content`,`
 display: flex;
 align-items: center;
 `,[a(`progress-graph`,{flex:1})]),a(`progress-custom-content`,{marginLeft:`14px`}),a(`progress-icon`,`
 width: 30px;
 padding-left: 14px;
 height: var(--n-icon-size-line);
 line-height: var(--n-icon-size-line);
 font-size: var(--n-icon-size-line);
 `,[o(`as-text`,`
 color: var(--n-text-color-line-outer);
 text-align: center;
 width: 40px;
 font-size: var(--n-font-size);
 padding-left: 4px;
 transition: color .3s var(--n-bezier);
 `)])]),o(`circle, dashboard`,{width:`120px`},[a(`progress-custom-content`,`
 position: absolute;
 left: 50%;
 top: 50%;
 transform: translateX(-50%) translateY(-50%);
 display: flex;
 align-items: center;
 justify-content: center;
 `),a(`progress-text`,`
 position: absolute;
 left: 50%;
 top: 50%;
 transform: translateX(-50%) translateY(-50%);
 display: flex;
 align-items: center;
 color: inherit;
 font-size: var(--n-font-size-circle);
 color: var(--n-text-color-circle);
 font-weight: var(--n-font-weight-circle);
 transition: color .3s var(--n-bezier);
 white-space: nowrap;
 `),a(`progress-icon`,`
 position: absolute;
 left: 50%;
 top: 50%;
 transform: translateX(-50%) translateY(-50%);
 display: flex;
 align-items: center;
 color: var(--n-icon-color);
 font-size: var(--n-icon-size-circle);
 `)]),o(`multiple-circle`,`
 width: 200px;
 color: inherit;
 `,[a(`progress-text`,`
 font-weight: var(--n-font-weight-circle);
 color: var(--n-text-color-circle);
 position: absolute;
 left: 50%;
 top: 50%;
 transform: translateX(-50%) translateY(-50%);
 display: flex;
 align-items: center;
 justify-content: center;
 transition: color .3s var(--n-bezier);
 `)]),a(`progress-content`,{position:`relative`}),a(`progress-graph`,{position:`relative`},[a(`progress-graph-circle`,[l(`svg`,{verticalAlign:`bottom`}),a(`progress-graph-circle-fill`,`
 stroke: var(--n-fill-color);
 transition:
 opacity .3s var(--n-bezier),
 stroke .3s var(--n-bezier),
 stroke-dasharray .3s var(--n-bezier);
 `,[o(`empty`,{opacity:0})]),a(`progress-graph-circle-rail`,`
 transition: stroke .3s var(--n-bezier);
 overflow: hidden;
 stroke: var(--n-rail-color);
 `)]),a(`progress-graph-line`,[o(`indicator-inside`,[a(`progress-graph-line-rail`,`
 height: 16px;
 line-height: 16px;
 border-radius: 10px;
 `,[a(`progress-graph-line-fill`,`
 height: inherit;
 border-radius: 10px;
 `),a(`progress-graph-line-indicator`,`
 background: #0000;
 white-space: nowrap;
 text-align: right;
 margin-left: 14px;
 margin-right: 14px;
 height: inherit;
 font-size: 12px;
 color: var(--n-text-color-line-inner);
 transition: color .3s var(--n-bezier);
 `)])]),o(`indicator-inside-label`,`
 height: 16px;
 display: flex;
 align-items: center;
 `,[a(`progress-graph-line-rail`,`
 flex: 1;
 transition: background-color .3s var(--n-bezier);
 `),a(`progress-graph-line-indicator`,`
 background: var(--n-fill-color);
 font-size: 12px;
 transform: translateZ(0);
 display: flex;
 vertical-align: middle;
 height: 16px;
 line-height: 16px;
 padding: 0 10px;
 border-radius: 10px;
 position: absolute;
 white-space: nowrap;
 color: var(--n-text-color-line-inner);
 transition:
 right .2s var(--n-bezier),
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `)]),a(`progress-graph-line-rail`,`
 position: relative;
 overflow: hidden;
 height: var(--n-rail-height);
 border-radius: 5px;
 background-color: var(--n-rail-color);
 transition: background-color .3s var(--n-bezier);
 `,[a(`progress-graph-line-fill`,`
 background: var(--n-fill-color);
 position: relative;
 border-radius: 5px;
 height: inherit;
 width: 100%;
 max-width: 0%;
 transition:
 background-color .3s var(--n-bezier),
 max-width .2s var(--n-bezier);
 `,[o(`processing`,[l(`&::after`,`
 content: "";
 background-image: var(--n-line-bg-processing);
 animation: progress-processing-animation 2s var(--n-bezier) infinite;
 `)])])])])])]),l(`@keyframes progress-processing-animation`,`
 0% {
 position: absolute;
 left: 0;
 top: 0;
 bottom: 0;
 right: 100%;
 opacity: 1;
 }
 66% {
 position: absolute;
 left: 0;
 top: 0;
 bottom: 0;
 right: 0;
 opacity: 0;
 }
 100% {
 position: absolute;
 left: 0;
 top: 0;
 bottom: 0;
 right: 0;
 opacity: 0;
 }
 `)]);t();var E=n({name:`Progress`,props:Object.assign(Object.assign({},s.props),{processing:Boolean,type:{type:String,default:`line`},gapDegree:Number,gapOffsetDegree:Number,status:{type:String,default:`default`},railColor:[String,Array],railStyle:[String,Array],color:[String,Array,Object],viewBoxWidth:{type:Number,default:100},strokeWidth:{type:Number,default:7},percentage:[Number,Array],unit:{type:String,default:`%`},showIndicator:{type:Boolean,default:!0},indicatorPosition:{type:String,default:`outside`},indicatorPlacement:{type:String,default:`outside`},indicatorTextColor:String,circleGap:{type:Number,default:1},height:Number,borderRadius:[String,Number],fillBorderRadius:[String,Number],offsetDegree:Number}),setup(e){let t=r(()=>e.indicatorPlacement||e.indicatorPosition),n=r(()=>{if(e.gapDegree||e.gapDegree===0)return e.gapDegree;if(e.type===`dashboard`)return 75}),{mergedClsPrefixRef:i,inlineThemeDisabled:a}=d(e),o=s(`Progress`,`-progress`,T,v,e,i),l=r(()=>{let{status:t}=e,{common:{cubicBezierEaseInOut:n},self:{fontSize:r,fontSizeCircle:i,railColor:a,railHeight:s,iconSizeCircle:l,iconSizeLine:u,textColorCircle:d,textColorLineInner:f,textColorLineOuter:p,lineBgProcessing:m,fontWeightCircle:h,[c(`iconColor`,t)]:g,[c(`fillColor`,t)]:_}}=o.value;return{"--n-bezier":n,"--n-fill-color":_,"--n-font-size":r,"--n-font-size-circle":i,"--n-font-weight-circle":h,"--n-icon-color":g,"--n-icon-size-circle":l,"--n-icon-size-line":u,"--n-line-bg-processing":m,"--n-rail-color":a,"--n-rail-height":s,"--n-text-color-circle":d,"--n-text-color-line-inner":f,"--n-text-color-line-outer":p}}),u=a?f(`progress`,r(()=>e.status[0]),l,e):void 0;return{mergedClsPrefix:i,mergedIndicatorPlacement:t,gapDeg:n,cssVars:a?void 0:l,themeClass:u?.themeClass,onRender:u?.onRender}},render(){let{type:t,cssVars:n,indicatorTextColor:r,showIndicator:i,status:a,railColor:o,railStyle:s,color:c,percentage:l,viewBoxWidth:u,strokeWidth:d,mergedIndicatorPlacement:f,unit:p,borderRadius:m,fillBorderRadius:h,height:g,processing:_,circleGap:v,mergedClsPrefix:y,gapDeg:x,gapOffsetDegree:C,themeClass:T,$slots:E,onRender:D}=this;return D?.(),e(`div`,{class:[T,`${y}-progress`,`${y}-progress--${t}`,`${y}-progress--${a}`],style:n,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":l,role:t===`circle`||t===`line`||t===`dashboard`?`progressbar`:`none`},t===`circle`||t===`dashboard`?e(b,{clsPrefix:y,status:a,showIndicator:i,indicatorTextColor:r,railColor:o,fillColor:c,railStyle:s,offsetDegree:this.offsetDegree,percentage:l,viewBoxWidth:u,strokeWidth:d,gapDegree:x===void 0?t===`dashboard`?75:0:x,gapOffsetDegree:C,unit:p},E):t===`line`?e(S,{clsPrefix:y,status:a,showIndicator:i,indicatorTextColor:r,railColor:o,fillColor:c,railStyle:s,percentage:l,processing:_,indicatorPlacement:f,unit:p,fillBorderRadius:h,railBorderRadius:m,height:g},E):t===`multiple-circle`?e(w,{clsPrefix:y,strokeWidth:d,railColor:o,fillColor:c,railStyle:s,viewBoxWidth:u,percentage:l,showIndicator:i,circleGap:v},E):null)}});export{E as t};