window.__ModuleLoader__.load({id:'dsh-muse-code',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var cc=Object.create;var la=Object.defineProperty;var uc=Object.getOwnPropertyDescriptor;var dc=Object.getOwnPropertyNames;var fc=Object.getPrototypeOf,mc=Object.prototype.hasOwnProperty;var ro=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(r){throw n=[r],r}};var ms=(e,t)=>{for(var n in t)la(e,n,{get:t[n],enumerable:!0})},hs=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of dc(t))!mc.call(e,a)&&a!==n&&la(e,a,{get:()=>t[a],enumerable:!(r=uc(t,a))||r.enumerable});return e};var ps=(e,t,n)=>(n=e!=null?cc(fc(e)):{},hs(t||!e||!e.__esModule?la(n,"default",{value:e,enumerable:!0}):n,e)),hc=e=>hs(la({},"__esModule",{value:!0}),e);var ks={};ms(ks,{announce:()=>xc,prepareAnnouncements:()=>wc,setAnnouncer:()=>vc});function vc(e){da=e}function ao(e,t){let n=xs.get(e);n||xs.set(e,n={});let r=n[t];if(r?.isConnected)return r;let a=e.createElement("div");return a.setAttribute("role",t==="assertive"?"alert":"status"),a.setAttribute("aria-live",t),a.setAttribute("aria-atomic","true"),a.setAttribute("data-ui-sdk-announcer",t==="assertive"?"assertive":""),a.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",e.body.append(a),n[t]=a,a}function wc(e){da||!e.body||(ao(e,"polite"),ao(e,"assertive"))}function xc(e,{priority:t="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!e)return;if(da)return da(e,t);if(!n?.body)return;let r=ao(n,t);r.textContent="",clearTimeout(ys[t]),ys[t]=setTimeout(()=>{r.textContent=e},100)}var xs,da,ys,Ss=ro(()=>{xs=new WeakMap,ys={}});function Us(e){if(io.has(e))return io.get(e);let t;for(let r=e;r&&!t;r=r.defaultView?.frameElement?.ownerDocument)t=r.head?.querySelector('meta[property="csp-nonce"]');let n=t?t.nonce||t.getAttribute("nonce")||"":null;return io.set(e,n),n}function Lc(e,t,n){if(!e.head)return;let r=e.defaultView;Us(e)===""&&r&&"adoptedStyleSheets"in e?Ac(e,r,t,n):Nc(e,t,n)}function Nc(e,t,n){let r=e.getElementById(t);if(r){if(lo.get(r)===n)return;r.textContent!==n&&(r.textContent=n),lo.set(r,n);return}let a=e.createElement("style");a.id=t;let o=Us(e);o&&(a.nonce=o),a.textContent=n,lo.set(a,n);let s=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');s.length?s[s.length-1].after(a):e.head.prepend(a)}function Ac(e,t,n,r){let a=$s().get(e);a||$s().set(e,a=new Map);let o=a.get(n);o||a.set(n,o={sheet:new t.CSSStyleSheet,css:""}),o.css!==r&&(o.sheet.replaceSync(r),o.css=r),e.adoptedStyleSheets.includes(o.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,o.sheet])}function Hs(e){Lc(e,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}var $s,io,lo,qs=ro(()=>{$s=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,io=new WeakMap;lo=new WeakMap});function Xs(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function Vs(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var Ks=ro(()=>{});var $f={};ms($f,{__test:()=>Wf,apply:()=>Of,inject:()=>Gf});module.exports=hc($f);var kr=require("react");var ca=e=>e.isTrusted;function pc(e){for(let t=e.parentElement;t;t=t.parentElement){if(!(t instanceof HTMLFieldSetElement)||!t.disabled)continue;if(!t.querySelector(":scope > legend")?.contains(e))return!0}return!1}var gs=new WeakMap;function gc(e,t){let n,r,a=!0,o=()=>{if(r){r.disconnect();for(let l=e.parentElement;l?.closest("fieldset");l=l.parentElement)r.observe(l,{childList:!0,attributeFilter:["disabled"]})}let i=pc(e);i!==n&&t(n=i)},s=()=>{a&&(typeof MutationObserver<"u"&&(r=new MutationObserver(o)),o(),gs.set(e,o))};return e.isConnected?s():queueMicrotask(s),()=>{a=!1,r?.disconnect(),gs.delete(e)}}var Mr=e=>e.disabled||e.formDisabled,bs=(e,t)=>gc(e,n=>t.set({formDisabled:n}));var Jt=!1;function vs(e,t){return e}var ws=()=>!1;var bc=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),lr;function ua(e,t){if(lr==="agent")return lr;if(bc.has(e))return"programmatic";if(t){let n=t();return n==="programmatic"&&lr?lr:n}return lr??"programmatic"}function cr(e,t){let n=lr;lr=e;try{return t()}finally{lr=n}}var yc="Loading",kc=1e3,Sc=new WeakSet;var Mc=e=>!!e&&typeof e.then=="function"&&!Sc.has(e),Ec=Symbol("canceled action");function Ms(e,t,n){let r=s=>{n.failed(s)},a=()=>cr(t,n.done),o;try{o=e({source:t})}catch(s){return r(s)}if(o!==Ec){if(!Mc(o))return a();n.pending(!0),o.then(()=>{n.pending(!1),a()},s=>{n.pending(!1),r(s)})}}function Es(e,t){let n=()=>{let s=e.options().pendingAnnouncement??yc;Promise.resolve().then(()=>(Ss(),ks)).then(({announce:i})=>a&&i(s),()=>{})},r,a=!1,o=e.store.subscribe(()=>{let s=t();s!==a&&(a=s,clearTimeout(r),s&&(r=setTimeout(n,kc)))});e.onDestroy(()=>{a=!1,clearTimeout(r),o()})}function fa(e){return e.tagName==="BUTTON"?"button":e.matches("a[href]")?"link":"other"}function Rs(e){return{role:(t,n)=>e(t,n)==="other"?"button":void 0,roles:["button"]}}function Ts(e,t){let n=e==="button",r=e==="unknown",a=n||r,o=t.disabled&&!t.focusable,i=o&&!a?"-1":e==="other"?"0":void 0;return{type:a?t.type:void 0,disabled:a&&o?"":void 0,"aria-disabled":t.disabled&&(r||!(n&&o))?"true":void 0,tabindex:t.tabindex??i}}function Cs(e,t){ca(e)?cr("keyboard",()=>t.click()):t.click()}function Ls(e,t){e.target!==t||fa(t)!=="other"||(e.key==="Enter"?(e.preventDefault(),e.repeat||Cs(e,t)):e.key===" "&&e.preventDefault())}function Ns(e,t){e.target===t&&e.key===" "&&fa(t)==="other"&&Cs(e,t)}var Gr=new WeakMap,ur,ma=!1,As=0;function Fs(e){As++;try{e()}finally{As--}}function Bs(e){let t=ur,n={starts:[]};ur=n;let r;try{r=e()}finally{ur=t}return Gr.set(r,n),t?t.starts.push(()=>(Or(r),()=>Wr(r))):!ma&&typeof document<"u"&&Or(r),r}function oo(e){let t=ma;ma=!0;try{return e()}finally{ma=t}}function ha(e){ur?ur.starts.push(e):Jt&&void 0}function zs(e,t){let n=ur,r={starts:[]};ur=r;try{t()}finally{ur=n}let a=Gr.get(e);if(a){a.starts.push(...r.starts);for(let o of a.stops?r.starts:[]){let s=o();s&&a.stops.push(s)}}}function Or(e){let t=Gr.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let r of t.starts){let a=r();a&&n.push(a)}}function Wr(e){let t=Gr.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(r=>r()))}function Ds(e){Wr(e),Gr.delete(e)}var Rc=Symbol.for("ui-sdk.controller.attach"),Tc=Symbol.for("ui-sdk.controller.detach");function Is(e,t){e?.[Rc]?.(t)}function _s(e,t){e?.[Tc]?.(t)}function Os(e,t){let n=e.options().controller,r=!1;ha(()=>(r=!0,Is(n,t),()=>{r=!1,_s(n,t)})),e.onOptions(({controller:a})=>{a!==n&&(_s(n,t),n=a,r&&Is(a,t))})}var Cc=new WeakMap;function Gs(e,t,n,r){let a=Cc.get(e);if(!a)return n;let o=n??{};for(let s of a){if(!n&&s.from==="state")continue;let i={...r,...o},l=s.from==="state"?e.view(i,()=>s.derive(i)):s.derive(o,r,t);o={...o};for(let c of s.keys)l&&c in l?o[c]=l[c]:s.from==="state"&&(o[c]=i[c])}return n||Object.keys(o).length?o:void 0}var pa=new Set;function Ws(e){pa.add(e),queueMicrotask(()=>{pa.delete(e)&&e()})}function so(){for(let e of pa)pa.delete(e),e()}qs();Ks();var ga=new WeakSet;function Hn(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||ga.has(e)||ga.has(t)?!1:e.every((n,r)=>Object.is(n,t[r]))}var js=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function uo(e,t){return co(e,t,void 0)}function co(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(js(e)&&js(t)))return!1;if(n){for(let o=0;o<n.length;o+=2)if(n[o]===e&&n[o+1]===t)return!0}let a=n??[];a.push(e,t);try{if(r){let l=e,c=t;if(l.length!==c.length||ga.has(l)||ga.has(c))return!1;for(let f=0;f<l.length;f++)if(!co(l[f],c[f],a))return!1;return!0}let o=e,s=t,i=Object.keys(o);if(i.length!==Object.keys(s).length)return!1;for(let l of i)if(!(l in s)||!co(o[l],s[l],a))return!1;return!0}finally{a.length-=2}}function Ys(e,t){let n=e,r=0,a=0,o,s,i=!1,l,c=new Set,f=new Map,m,g={get(){return l??b()},set(k,P=!1){if(o&&!P&&!i){let S=b();if(S!==n){let w={...S};for(let G in k)delete w[G];g.set(w,!0)}}let x=[];for(let S in k)Hn(n[S],k[S])||x.push(S);if(!x.length)return;let h=n;n={...n,...k};let v=x.every(S=>t.includes(S));y(x,h,v,P)},subscribe(k){return c.add(k),()=>{c.delete(k)}},setFanout(k){m=k},follow(k){o=k},view(k,P){let x=l;l=k;try{return P()}finally{l=x}}};function b(){if(!o||i)return n;i=!0;let k;try{k=o(n)}finally{i=!1}if(!k)return n;if(s?.state===n&&s.over===k)return s.result;let P=n;for(let x in k)if(!Hn(n[x],k[x])){P={...n,...k};break}return s={state:n,over:k,result:P},P}function y(k,P,x,h){x||r++,h||a++;let v=S=>S(x,h,k);c.forEach(v);for(let[S,w]of f)(!k.length||k.some(G=>!Object.hasOwn(S,G)))&&w.forEach(v);m?.(k,P,v)}return br.set(g,{state:()=>n,renders:()=>r,writes:()=>a,touch:()=>y([],n,!1,!1),skipping:f}),g}var br=new WeakMap;function Zs(e,t,n){return Pc(br.get(e).skipping,t,n)}function Pc(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}var $r=e=>br.get(e).state();var ba=e=>br.get(e).renders(),Qs=(e,t)=>{br.set(e,br.get(t))},Js=e=>br.get(e).touch();var dr=e=>e.owner,On=e=>dr(e).slots[e.slot],Er=(e,t)=>({id:e.id,key:e.key,props:t,api:e.api}),ei=(e,t=e.props)=>({el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api});function ri(e){let{parts:t}=e.owner,n=`${e.slot}:${e.key}`;t.has(n)||t.set(n,e),e.leases++;let r=!0;return()=>{if(!r||(r=!1,--e.leases))return;let{owner:a}=e;a.released.length||queueMicrotask(()=>oi(a)),a.released.push(e)}}function ai(e){let{owner:t}=e;t.released.length||queueMicrotask(()=>oi(t)),t.released.push(e)}function oi(e){for(let t of e.released){let n=`${t.slot}:${t.key}`;!t.leases&&e.parts.get(n)===t&&e.parts.delete(n)}e.released=[]}function Ur(e,t=e.props,n=e.store.get()){let r=On(e),a=Er(e,t),o=r.attrs?.(n,a),s=r.role,i=typeof s=="function"?s(n,a):s;Jt&&(e.slot,dr(e).label,e.id,r.live?.read(n,a),void 0);let{name:l}=dr(e),c={"data-slot":e.slot==="root"?l:`${l}-${e.slot}`,...s===void 0?void 0:{role:i},...o};return s!==void 0&&(c.role=i),Dc(e,c)}var Fc=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function mo(e,t){let n;for(let r in e)e[r]!==void 0&&Fc.has(r)&&t(r)&&((n??={...e})[r]=void 0);return n??e}function va(e,t=e.props,n=e.store.get()){return On(e).state?.(n,Er(e,t))??{}}function Hr(e,t=e.props,n=e.store.get()){return On(e).present?.(n,Er(e,t))??!0}var ho=e=>On(e).direct?.names,po=(e,t=e.props)=>On(e).selects?.selection(e,t)??"";var Bc={};function go(e,t,n=e.props){let r=On(e).selects,a=[ri(e),r?r.subscribe(e,t,n):Zs(e.store,Bc,t)];return()=>a.forEach(o=>o())}function wa(e){let{on:t,press:n}=On(e),r={};for(let a in t){let o=t[a];r[a]=s=>{s.defaultPrevented||Wc(s)||(dr(e).sleeping?.wake(),o(s,ei(e)))}}return typeof n=="function"&&!r.click&&(r.click=a=>{a.defaultPrevented||(dr(e).sleeping?.wake(),n(ei(e),a))}),r}function bo(e,t){e.props!==t&&(e.props=t,vo(e))}function vo(e){e.propsListeners?.forEach(t=>t())}var ti=new WeakMap;function zc(e){let t=On(e),n=ti.get(t);return n===void 0&&(n=!!t.attrs&&"hidden"in t.attrs(e.store.get(),Er(e,e.props)),ti.set(t,n)),n}function si(e,t,n={by:"core"}){let r=e,{parts:a}=r.owner,o=`${e.slot}:${e.key}`;if(!e.el&&(a.get(o)??r)===r&&(a.delete(o),a.set(o,r)),Jt){ii(e,e.el,t);let{focus:g}=On(e);typeof g=="function"&&g(e.store.get(),Er(e,e.props)),e.slot,dr(e).label,e.id}let s={};e.el=t,r.binding=s;let i=[ri(r)];zc(e)&&Hs(t.ownerDocument);for(let[g,b]of Object.entries(wa(e)))(n.by==="core"||n.attaches!=="all"&&!n.attaches.includes(g))&&i.push(Xs(t,g,b));let l=On(e);l.live&&i.push(l.live.attach(e,t)),n.by==="framework"&&l.direct&&i.push(l.direct.attach(e,t));let c=l.asleep?.(t,e);c&&i.push(c);let f=()=>{let g=l.bind?.(t,e);g&&i.push(g)},{sleeping:m}=r.owner;return m&&l.bind?(m.binds.add(f),i.push(()=>m.binds.delete(f))):f(),l.attrs&&typeof MutationObserver<"u"&&i.push(_c(r,t)),()=>{i.forEach(g=>g()),r.binding===s&&(e.el=r.binding=void 0,r.own!==void 0&&fo(r))}}function ii(e,t,n){!e.key||!t||t===n||queueMicrotask(()=>{if(e.el!==n||!t.isConnected||!n.isConnected)return;let{parts:r,label:a}=dr(e);for(let o of r.values())if(o.el===t)return;`${e.slot}${e.key}`,e.id})}function xa(e,t){let n=e;if(n.ref)return n.ref;let r=null,a=()=>{};return n.ref=o=>{o!==r&&(Jt&&o&&ii(e,r,o),a(),r=o,a=o?si(e,o,t):()=>{})}}var ni=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],li=e=>On(e).attrs?.(e.store.get(),Er(e,{...e.props,id:void 0})).id;function Dc(e,t){let{owner:n}=e;if(!n.named?.size||!ni.some(o=>t[o]))return t;let r=Ic(n,e.store);if(!r.size)return t;let a={...t};for(let o of ni){let s=a[o];s&&(a[o]=s.split(" ").map(i=>r.get(i)??i).join(" "))}return a}function Ic(e,t){let n=ba(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let a of e.named){let o=li(a);o!==void 0&&o!==a.own&&r.set(o,a.own)}return e.aliases={version:n,map:r},r}function _c(e,t){(t.hasAttribute("id")||e.own!==void 0)&&fo(e);let n=new MutationObserver(()=>fo(e));return n.observe(t,{attributeFilter:["id"]}),()=>n.disconnect()}function fo(e){let{owner:t}=e;t.unread||(t.unread=new Set,Ws(()=>Oc(t,e.store))),t.unread.add(e)}function Oc(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let a of n)r=ci(a,a.el&&Gc(a.el))||r;r&&Js(t)}var Gc=e=>e.localName==="form"?e.getAttribute("id"):e.id;function wo(e,t){e.el||typeof t!="string"||!On(e).attrs||ci(e,t)&&(dr(e).renamed=!0)}function ci(e,t){let n=li(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:a}=e;return e.own=r,a.named??=new Set,r===void 0?a.named.delete(e):a.named.add(e),a.aliases=void 0,n!==void 0}function Wc(e){return(e.type==="keydown"||e.type==="keyup")&&Vs(e)}var xo={},qr=new Set,$c=new WeakMap;function ui(e,t,n){let r,a,o=()=>{r?.(),r=void 0,a&&qr.delete(a),a=void 0};ha(()=>{if(xo.add)r=xo.add(e,t,n);else if(typeof document<"u"&&(qr.add(a=new WeakRef(e)),$c.set(e,()=>r=xo.add?.(e,t,n)),qr.size%1e3===0))for(let s of qr)s.deref()||qr.delete(s);return o})}function fi(e){let t=e.slots(s=>s),n=e.name,r=e.label??n;Jt&&void 0;let a=s=>{let i=s,l=s.id,c=Ys({...e.state(i),...e.sync?.(i)},e.live??[]),f=[],m=[],g={component:r,id:l},b=Jt?(e.controlled??["open","value","checked"]).filter(A=>A in c.get()):[];Jt&&void 0;let y=Object.create(Jt?vs(t,g):t),k=new Set;function P(A){k.has(A)||(k.add(A),Object.assign(y,A.slots),J(),A.extend?.(_))}let x={name:n,label:r,slots:y,parts:new Map,released:[]},{parts:h}=x;function v(A={}){return A.id??(A.value==null?"":String(A.value))}let S;function w(A,I={},N=!1){let O=v(I),le=`${A}:${O}`,ce=h.get(le);if(!ce)h.set(le,ce={slot:A,key:O,id:l,get api(){return _},store:c,props:I,el:void 0,owner:x,leases:0}),N&&ai(ce);else if(N)return ce;return ce.props=I,vo(ce),ce}function G(A,I){if(I===void 0){for(let O of h.values())if(O.slot===A&&O.el?.isConnected)return O.el;return}let N=h.get(`${A}:${I}`)?.el;return N?.isConnected?N:void 0}let j={id:l,label:r,store:c,options:()=>i,onOptions:A=>m.push(A),onDestroy:A=>f.push(A),parts:()=>h.values(),element:G,props:(A,I="")=>{let N=S?.[A];return N&&v(N)===I?N:h.get(`${A}:${I}`)?.props}},_;function V(){if(_=e.api(j),Os(j,_),Jt)for(let A of e.agent?.actions??[])typeof _[A]!="function"&&(`${A}`,void 0)}function J(){let{sleeping:A}=x;if(A){x.sleeping=void 0,zs(Q,V);for(let I of[...A.binds])I()}}e.asleep?.(i)?x.sleeping={wake:J,binds:new Set}:V();let ae=!1,D=!1,M=!1,q=(A,I)=>Gs(c,A,e.sync?.(A),I),Q={types:void 0,name:n,id:l,get:c.get,subscribe:c.subscribe,get api(){return J(),_},part:w,use:P,preview(A){let I=q({...A,id:l},c.get()),N=c.get();for(let O in I)if(!Hn(N[O],I[O]))return{...N,...I}},view(A,I,N){let O=S;S=N;try{return c.view(A,I)}finally{S=O}},setOptions(A){let I=$r(c),N=A.id===l?A:{...A,id:l},O=Jt&&D?q(N,I):void 0;i=N,Jt&&void 0,x.sleeping&&!e.asleep(i)&&J();let le=q(i,I);if(Jt&&O){let z=Hc(O,le);z.length&&({...g},void 0)}let ce;ae=!0;try{for(let K of m)ce=K(i,le)??ce;let z=$r(c)===I?le:q(i,$r(c));z&&cr(ce,()=>c.set(z,!0))}finally{ae=!1}},startState:A=>e.state({...A,id:l}),follow(A){D=!0;let I,N,O=(le=$r(c),ce)=>{if(ce)return q({...ce,id:l},le);if(M)return N;let z=A();return(I?.options!==z||I.state!==le)&&(I={options:z,state:le},N=q({...z,id:l},le)),N};return c.follow(O),Jt&&c.subscribe((le,ce,z)=>{ae&&!ce&&!ws()&&({...g,keys:[...z]},void 0)}),O},destroy(){M||(M=!0,Ds(Q),Fs(()=>f.forEach(A=>A())),Jt&&({...g},void 0))}};return Qs(Q,c),ui(Q,h,e),Jt&&({...g},void 0),Q},o=s=>Bs(()=>a(s));return Object.defineProperty(o,"name",{value:n}),Object.assign(o,{options:e.options,slots:t})}function Hc(e,t){let n=e,r=t??{};return[...new Set([...Object.keys(n),...Object.keys(r)])].filter(o=>!Hn(n[o],r[o]))}var di=new WeakMap;function yo(e){let t=di.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,o.props??{}]))},di.set(e,t)}return t}var Xr=e=>ba(e);function Xc(e,t,n,r,a){Jt&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(n)} (${r}, ${a})`)}function mi(e,t,n,r){let a=r.source??ua(r.reason);Jt&&(e.label,e.id,r.reason,void 0),Xc(e,t,n,r.reason,a)}var Mo="pointer",ko=!1,hi=!1;var Eo=!1,Vr="mouse",So=!1,Vc=()=>So=!1,ya=null,Kc=()=>ya=null;function bi(e){e.key!=="Enter"&&e.key!==" "||(ya=e.target,setTimeout(Kc))}function jc(e){bi(e),Eo=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(Mo="keyboard")}function pi(e){if(Mo="pointer",Eo=!1,!("pointerType"in e)){So||(Vr="touch");return}So=!0,setTimeout(Vc);let t=e.pointerType;Vr=xi(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function vi(){ko||typeof document>"u"||(ko=!0,document.addEventListener("keydown",jc,!0),document.addEventListener("keyup",bi,!0),document.addEventListener("pointerdown",pi,!0),document.addEventListener("touchstart",pi,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(Eo=!0)}))}function wi(){ko||hi||(hi=!0,queueMicrotask(vi))}function xi(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function Yc(e){return e.detail>0?Vr:!!ya&&ya.contains(e.target)?"keyboard":"virtual"}var gi=()=>Mo==="keyboard"?"keyboard":Vr;function yi(e){if(vi(),!e)return gi();if(!ca(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return Yc(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?xi(e)?"virtual":t:"button"in e?Vr:gi()}var Zc=(e,t)=>ua(e,t&&(()=>yi(t)));function ki(){return wi(),Zc}function Qc(e){let{store:t,options:n}=e,r=ki(),a=(o,s,i)=>{Hn(t.get()[o],s)||(t.set({[o]:s}),mi(e,o,s,{reason:"action",source:i}))};return Es(e,()=>t.get().pending),{internal:{press(o,s=i=>n().action?.(o,i)){let i=t.get();if(Mr(i)||i.pending)return o?.preventDefault();let l=r("action",o);a("error",void 0,l),Ms(s,l,{pending:c=>a("pending",c,l),done:()=>{},failed:c=>a("error",c,l)})}}}}var Jc=Qc,eu=fi({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button",element:"unknown",pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button"}),api:e=>Jc(e),slots:e=>({root:e({...Rs(t=>t.element),focus:"tab-stop",state:t=>({disabled:Mr(t),pending:t.pending,error:t.error}),attrs:t=>({...Ts(t.element,{type:t.type,disabled:Mr(t),focusable:t.focusableWhenDisabled}),...t.pending&&!Mr(t)&&{"aria-disabled":"true"},"aria-busy":t.pending?"true":void 0,"data-disabled":Mr(t)?"":void 0,"data-pending":t.pending?"":void 0}),press:({api:t},n)=>t.internal.press(n),on:{keydown:(t,{el:n})=>Ls(t,n),keyup:(t,{el:n})=>Ns(t,n)},bind(t,{store:n}){return n.set({element:fa(t)}),bs(t,n)}})})}),Si=eu;var bt=ps(require("react"),1);var ka=ps(require("react"),1);function tu(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function To(...e){let t={};for(let n of e)for(let r in n){let a=n[r];if(a===void 0)continue;let o=t[r];o===void 0?t[r]=a:r==="className"&&o?t.className=`${o} ${a}`:r==="style"&&o?t.style=nu(o,a):r==="ref"&&o?t.ref=Ei(o,a):/^on[A-Z]/.test(r)&&typeof o=="function"&&typeof a=="function"?t[r]=(...s)=>{a(...s),tu(s[0])||o(...s)}:t[r]=a}return t}function nu(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let n=(r,a)=>typeof r=="function"?r(a):r;return r=>({...n(e,r),...n(t,r)})}var Mi=new WeakMap;function Ro(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function Ei(e,t){if(!e||!t)return e??t;let n=Mi.get(e);n||Mi.set(e,n=new WeakMap);let r=n.get(t);return r||(r=a=>{let o=[Ro(e,a),Ro(t,a)];return()=>o.forEach((s,i)=>typeof s=="function"?s():Ro(i?t:e,null))},n.set(t,r)),r}function Co(e){let t=e,n=t;for(;n?.$$typeof===Symbol.for("react.lazy");)t=n._init(n._payload),n=t;return t}function Sa(e,t,n,r={}){if(typeof t.className=="function"&&(t={...t,className:t.className(r)}),typeof t.style=="function"&&(t={...t,style:t.style(r)}),typeof t.children=="function"&&(t={...t,children:t.children(r)}),typeof n=="function")return n(t,r);let a=Co(n);return a?ka.cloneElement(a,To(t,a.props)):ka.createElement(e,t)}var Li=require("react/jsx-runtime"),Ni=(e,t="")=>Object.fromEntries(e.split(" ").map(n=>[n.toLowerCase(),t+n])),Ai={class:"className",for:"htmlFor",checked:"defaultChecked",...Ni("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},ru=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),Ma=new Map;function au(e){let t=Ma.get(e);if(t)return t;t={};for(let n of e.split(";")){let r=n.indexOf(":");if(r===-1)continue;let a=n.slice(0,r).trim();t[a.startsWith("--")?a:a.replace(/-(\w)/g,(o,s)=>s.toUpperCase())]=n.slice(r+1).trim()}return Ma.size>=500&&Ma.clear(),Ma.set(e,t),t}var Pi=Object.assign(Ni("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),Fi={by:"framework",attaches:Object.keys(Pi)};function ou(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[Ai[n]??n]=ru.has(n)?!0:n==="style"?au(r):r)}return t}function Bi(e,t){let n=`ui-sdk-${bt.useId()}`,r=(y={})=>oo(()=>e({...t,...y,controller:void 0,id:n})),[a,o]=bt.useState(()=>r());bt.useLayoutEffect(()=>Or(a),[a]);let s={...t,id:n},i=lu(t),l=a.get(),c=Ao(i,()=>a.preview(s)),f=c&&{options:s,outers:i,base:l,state:c,handed:!1,pending:new Set};bt.useLayoutEffect(()=>{su(a,s,f,i)});let m=bt.useRef({mounted:0,destroyed:!1});bt.useEffect(()=>{let y=m.current;return y.mounted++,Kr.delete(a),Ri?.unregister(y),y.destroyed&&(y.destroyed=!1,o(r(du(e,a,t)))),()=>{y.mounted--,queueMicrotask(()=>{if(y.mounted||y.destroyed)return;Wr(a);let k=()=>{y.destroyed=!0,a.destroy()};Fo.has(a)?Bo(a)?uu(a,k):k():Ri?.register(y,a,y)})}},[a]),bt.useEffect(()=>so());let g=bt.useMemo(()=>({primitive:e,instance:a,get state(){return Po(this)},get api(){return a.api}}),[a]);if(!f)return g;let b=cu(g,{});return jr.set(b,f),b}var jr=new WeakMap,Ea;function su(e,t,n,r){n&&(n.handed=!0);let a=Ea;Ea=n;try{Ao(r,()=>e.setOptions(t))}finally{Ea=a}}var iu=new WeakMap;function lu(e){let t;for(let n in e){let r=iu.get(e[n]);r&&(t??=[]).push(r)}return t}function Ao(e,t){if(!e)return t();let n=t;for(let r of e){let a=n;n=()=>Ra(r,a)}return n()}function cu(e,t){let n=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>Po(n),enumerable:!0}}),r=jr.get(e);return r&&jr.set(n,r),n}function Po(e){let{instance:t}=e,n=t.get(),r=jr.get(e);return!r||r.handed?n:(r.base!==n&&(r.base=n,r.state=Ao(r.outers,()=>t.preview(r.options))),r.state??n)}function Ra(e,t,n){let r=Po(e);return r===e.instance.get()&&!n?t(r):e.instance.view(r,()=>t(r),n)}var Fo=new WeakMap,Bo=e=>!!Fo.get(e)?.isConnected,Ri=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),Kr=new Map,Lo;function uu(e,t){Kr.set(e,t),Lo??=setInterval(()=>{for(let[n,r]of Kr)Bo(n)||(Kr.delete(n),r());Kr.size||(clearInterval(Lo),Lo=void 0)},1e3)}function du(e,t,n){let r=yo(e).options,a=t.get(),o={};for(let s in a){let i=`default${s[0].toUpperCase()}${s.slice(1)}`;i in r&&n[s]===void 0&&(o[i]=a[s])}return o}var Ti=new WeakMap;function fu(e){let t=Ti.get(e);if(t)return t;let n=xa(e,Fi),r=!1;return t=a=>{if(r=!a,a)return n(a);queueMicrotask(()=>{r&&n(null)})},Ti.set(e,t),t}function mu(e,t,n,r){wo(e,n.id);let a={};for(let[s,i]of Object.entries(wa(e))){let l=Pi[s];l&&(a[l]=c=>{i(c.nativeEvent),c.nativeEvent.defaultPrevented&&!c.isDefaultPrevented()&&c.preventDefault()})}let o=mo(Ur(e,t,r),s=>n[Ai[s]??s]!=null);return To(a,n,ou(o),{id:n.id,ref:fu(e)})}function hu(e,t,n=[]){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>e[a]===t[a]||n.includes(a))}var No=new WeakMap;function pu(e,t){for(let n in{...e,...t})if(!(typeof e[n]=="function"&&typeof t[n]=="function")&&!Hn(e[n],t[n]))return!0;return!1}function gu(e,t,n,r){let{instance:a}=e,[,o]=bt.useReducer(b=>b+1,0),s=a.part(t,n,!0),i=Ra(e,b=>({handle:e,around:r,props:n,snapshot:va(s,n,b),read:new Set,attrs:Ur(s,n,b),present:Hr(s,n,b),version:Xr(a)}),r),l=new Proxy(i.snapshot,{get(b,y){return typeof y=="string"&&i.read.add(y),b[y]}}),c=bt.useRef(i),f=jr.get(e);f&&!f.handed&&f.pending.add(c);let m=bt.useCallback((b,y=!1)=>{let k=c.current;Ra(k.handle,x=>{if(k.read.size){let v=va(s,k.props,x);for(let S of k.read)if(!uo(v[S],k.snapshot[S]))return k.snapshot=v,!0}let h=Hr(s,k.props,x);return h!==k.present?!0:Xr(a)===k.version&&!y?!1:(k.version=Xr(a),h&&!hu(Ur(s,k.props,x),k.attrs,b?void 0:ho(s)))},k.around)&&o()},[a,s]);bt.useLayoutEffect(()=>{let b=s.props!==n&&pu(s.props,n);bo(s,n),f?.pending.delete(c),s.el&&!Bo(a)&&Fo.set(a,s.el),c.current=i,m(!0),b&&No.get(a)?.forEach(y=>y())});let g=po(s,n);return bt.useLayoutEffect(()=>{let b=()=>m(!0,!0),y=No.get(a);y||No.set(a,y=new Set),y.add(b);let k=go(s,()=>{Ea?.pending.has(c)||m(!1)},c.current.props);return()=>{y.delete(b),k()}},[s,g,m]),l}var Ci=new WeakMap;function bu(e){let t=Ci.get(e);return t||Ci.set(e,t={context:bt.createContext(null),provides:new Set,keyed:new Set}),t}function zi(e,t,n,r={},a="div"){let o=typeof e=="function"?e:e.primitive,{context:s,provides:i,keyed:l}=bu(o),c=bt.useContext(s),f=typeof e=="function"?c?.handle:e;if(!f)throw new Error(`The ${o.name} ${t} part must be used inside its root.`);let{render:m,...g}=r,b=bt.useMemo(()=>({handle:f,around:{}}),[f]),y=c?.handle===f?c:b,k=l.has(t)?{...n,value:n.id}:n,P=i.has(t)?{handle:f,around:{...y.around,[t]:k},shown:{...y.shown,[t]:n}}:y,x=gu(f,t,n,P.shown),h=f.instance.part(t,n,!0);bt.useLayoutEffect(()=>()=>xa(h,Fi)(null),[h]);let v=Ra(f,w=>{if(!Hr(h,n,w))return;let G=Co(m),j=bt.isValidElement(G)?G.props.id:void 0,_=j===void 0?g:{...g,id:j};return mu(h,n,_,w)},P.shown),S=v?Sa(a,v,m,x):null;return P===c?S:(0,Li.jsx)(s.Provider,{value:P,children:S})}function Di({disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a,onClick:o,render:s,...i}){let l=Bi(Si,{disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a}),c=f=>{l.api.internal.press(f.nativeEvent,m=>o?.(f,m)),f.nativeEvent.defaultPrevented&&!f.isDefaultPrevented()&&f.preventDefault()};return zi(l,"root",{},{...i,render:(f,m)=>Sa("button",{...f,onClick:c},s,m)},"button")}var ta=require("react");var Qt=require("react");var Yr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function fr(e,t){let n=[],r=0,a=0;for(let o=0;o<e.length;o++){let s=e[o];s==="("?r++:s===")"?r--:s===t&&r===0&&(n.push(e.slice(a,o)),a=o+1)}return n.push(e.slice(a)),n.map(o=>o.trim()).filter(Boolean)}var Zr=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Rr(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?Zr(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Io(e,t,n){let[r,a,o,s]=fr(e," ");return s?[r==="right"?t-Rr(a,t):Rr(a,t),o==="bottom"?n-Rr(s,n):Rr(s,n)]:((r==="top"||r==="bottom"||a==="left"||a==="right")&&([r,a]=[a,r]),[Rr(r,t),Rr(a,n)])}var Ii=new WeakMap;function Tr(e,t=""){let n=Ii.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let o=a.getContext("2d",{willReadFrequently:!0});o&&(o.drawImage(e,0,0,1,1),o.getImageData(0,0,1,1),r=!0)}catch{}return Ii.set(e,{key:t,ok:r}),r}var zo=new WeakMap;function _o(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=zo.get(e);if(!n){let r=n=new Set;zo.set(e,r),e.addEventListener("load",()=>{zo.delete(e),r.forEach(a=>a())},{once:!0})}return n.add(t),!1}var vu=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},Ta=new Map;function qi(e){let t=Ta.get(e);return t||(Ta.size>200&&Ta.clear(),t=new Image,vu(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,Ta.set(e,t)),t}function _i(e,t,n,r,a,o,s){let i=s.objectFit,l=a.w,c=a.h;if(i!=="fill"){let b=Math.min(a.w/n,a.h/r),y=i==="cover"?Math.max(a.w/n,a.h/r):i==="none"?1:i==="scale-down"?Math.min(1,b):b;l=n*y,c=r*y}let[f,m]=Io(s.objectPosition,a.w-l,a.h-c),g=o>0||l>a.w+.5||c>a.h+.5;g&&(e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o),e.clip()),e.drawImage(t,a.x+f,a.y+m,l,c),g&&e.restore()}var Oi=new WeakMap,Gi=!1;function wu(e,t,n,r,a,o){if(Gi)return;let s=`${n}|${o}|${Math.round(r.w)}x${Math.round(r.h)}`,i=Oi.get(t);if(!i||i.key!==s){let l=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],f=[l,...l.querySelectorAll("*")];c.forEach((g,b)=>{let y=getComputedStyle(g),k=f[b];k.removeAttribute("class"),k.style.fill=y.fill,k.style.stroke=y.stroke,k.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(r.w)),l.setAttribute("height",String(r.h)),l.style.color=n;let m=new Image;m.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,i={key:s,image:m},Oi.set(t,i)}_o(i.image,a)&&(Tr(i.image)?e.drawImage(i.image,r.x,r.y,r.w,r.h):Gi=!0)}function Wi(e,t){let n=[];for(let r of e){let a=fr(r," "),o=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)o.unshift(a.pop());if(!a.length)continue;let s=a.join(" ").replace(/currentcolor/gi,t);o.length||n.push({color:s,at:null,px:!1});for(let i of o)n.push({color:s,at:parseFloat(i),px:i.endsWith("px")})}return n.length>1?n:null}function xu(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let a=!!r[1],o=fr(r[3],","),s=o[0]??"",i=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=i===""&&s!=="";if(r[2]==="linear"){let y=Math.PI,k="",P=l;if(/^to\s/.test(i)){let h=/top/.test(i)?"t":/bottom/.test(i)?"b":"",v=/left/.test(i)?"l":/right/.test(i)?"r":"";h&&v?k=h+v:y={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[h||v]??Math.PI,P=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(i)){let h=parseFloat(i);y=i.endsWith("turn")?h*Math.PI*2:i.endsWith("grad")?h*Math.PI/200:i.endsWith("rad")?h:h*Math.PI/180,P=!0}let x=Wi(P?o.slice(1):o,t);return x&&{kind:"linear",repeating:a,stops:x,angle:y,corner:k}}let c=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(i),[f="",m="center"]=c?i.split(/\s*\bat\s+/):[],g=f.match(/-?[\d.]+(px|%)/g)??[],b=Wi(c?o.slice(1):o,t);return b&&{kind:"radial",repeating:a,stops:b,circle:/circle/.test(f)||g.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:g,at:m}}var Ca=new Map;function yu(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=Ca.get(n);return r||(Ca.size>300&&Ca.clear(),r=fr(t,",").map(a=>xu(a,e.color)),Ca.set(n,r)),r}function $i(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Ui(e,t,n,r=1){let a=e.map(f=>f.at===null?null:f.px?f.at/Math.max(t,1e-6):f.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let f=1;f<a.length;f++){if(a[f]===null){let m=f;for(;a[m]===null;)m++;let g=a[f-1],b=Math.max(a[m],g);for(let y=f;y<m;y++)a[y]=g+(b-g)*(y-f+1)/(m-f+1)}a[f]=Math.max(a[f],a[f-1])}let o=[];e.forEach((f,m)=>{let g=a[m],b=e[m-1],y=e[m+1],k=!Yr(f.color),P=k&&!!b&&Yr(b.color),x=k&&!!y&&Yr(y.color);P&&o.push([g,$i(b.color)]),x&&o.push([g,$i(y.color)]),!P&&!x&&o.push([g,f.color])});let s=o[0][0],i=o[o.length-1][0],l=i-s;if(n&&l>1e-4){let f=Math.floor(-s/l),m=Math.ceil((r-s)/l)-f;if(m>200)return null;let g=o;o=[];for(let b=f;b<f+m;b++)for(let[y,k]of g)o.push([y+b*l,k]);s+=f*l,i=s+m*l}let c=Math.max(i-s,.02/Math.max(t,1e-6));return{from:s,to:s+c,stops:o.map(([f,m])=>[Math.min(1,Math.max(0,(f-s)/c)),m])}}function ku(e,t,n,r){if(t.kind==="linear"){let y=t.angle;if(t.corner){let G=Math.atan2(r,n);y={tr:G,br:Math.PI-G,bl:Math.PI+G,tl:-G}[t.corner]??G}let k=Math.sin(y),P=Math.cos(y),x=Math.abs(n*k)+Math.abs(r*P),h=Ui(t.stops,x,t.repeating);if(!h)return;let v=G=>n/2+k*x*(G-.5),S=G=>r/2-P*x*(G-.5),w=e.createLinearGradient(v(h.from),S(h.from),v(h.to),S(h.to));for(let[G,j]of h.stops)w.addColorStop(G,j);e.fillStyle=w,e.fillRect(0,0,n,r);return}let[a,o]=Io(t.at,n,r),s=[Math.abs(a),Math.abs(n-a)],i=[Math.abs(o),Math.abs(r-o)],l=t.extent.startsWith("closest")?Math.min:Math.max,c=l(...s),f=l(...i);if(t.size.length?(c=Zr(t.size[0],n),f=t.size[1]?Zr(t.size[1],r):c):t.circle?c=f=t.extent.endsWith("corner")?Math.hypot(c,f):l(c,f):t.extent.endsWith("corner")&&(c*=Math.SQRT2,f*=Math.SQRT2),c<.01||f<.01)return;let m=Ui(t.stops,c,t.repeating,Math.hypot(Math.max(...s)/c,Math.max(...i)/f));if(!m)return;let g=Math.max(0,c*m.from),b=e.createRadialGradient(0,0,g,0,0,Math.max(c*m.to,g+.001));for(let[y,k]of m.stops)b.addColorStop(y,k);e.save(),e.translate(a,o),e.scale(1,f/c),e.fillStyle=b,e.fillRect(-a,-o*c/f,n,r*c/f),e.restore()}function Su(e,t,n,r,a){let o=yu(t),s=fr(t.backgroundSize,","),i=fr(t.backgroundPosition,","),l=fr(t.backgroundRepeat,",");for(let c=o.length-1;c>=0;c--){let f=o[c];if(!f)continue;let m=null,g=n.w,b=n.h;if(f.kind==="url"){if(m=qi(f.src),!_o(m,a)||!Tr(m))continue;g=m.naturalWidth,b=m.naturalHeight}let y=s[c%s.length]??"auto";if(y==="cover"||y==="contain"){let D=(y==="cover"?Math.max:Math.min)(n.w/g,n.h/b);g*=D,b*=D}else{let[D="auto",M="auto"]=fr(y," "),q=g/b;D!=="auto"&&(g=Zr(D,n.w)),M!=="auto"&&(b=Zr(M,n.h)),m&&D!=="auto"&&M==="auto"&&(b=g/q),m&&D==="auto"&&M!=="auto"&&(g=b*q)}if(!(g>=.5&&b>=.5))continue;let[k,P]=Io(i[c%i.length]??"0% 0%",n.w-g,n.h-b),x=l[c%l.length]??"repeat",[h,v=h]=x.split(" "),S=x!=="repeat-y"&&h!=="no-repeat",w=x!=="repeat-x"&&v!=="no-repeat",G=n.x+k,j=n.y+P,_=S?Math.floor((r.x-G)/g):0,V=S?Math.floor((r.x+r.w-G-.01)/g):0,J=w?Math.floor((r.y-j)/b):0,ae=w?Math.floor((r.y+r.h-j-.01)/b):0;if(!((V-_+1)*(ae-J+1)>400))try{for(let D=J;D<=ae;D++)for(let M=_;M<=V;M++)e.save(),e.translate(G+M*g,j+D*b),m?e.drawImage(m,0,0,g,b):ku(e,f,g,b),e.restore()}catch{e.restore()}}}function Mu(e,t,n,r,a,o,s,i){let l=t.textContent??"",c=l.replace(/\s+/g," ").trim();if(!c)return;i.selectNodeContents(t);let f=[...i.getClientRects()].filter(v=>v.width>.5);if(!f.some(s))return;let m=n.textTransform;m==="uppercase"?c=c.toLocaleUpperCase(o):m==="lowercase"?c=c.toLocaleLowerCase(o):m==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(v,S,w)=>S+w.toUpperCase()));let g=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=g?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let b=e.measureText("Hg\u0130\u015F"),y=b.fontBoundingBoxAscent,k=b.fontBoundingBoxDescent,P=e.measureText(" ").width,x=c.split(" "),h=0;f.forEach((v,S)=>{let w="";if(S===f.length-1)w=x.slice(h).join(" ");else for(;h<x.length;){let _=w?`${w} ${x[h]}`:x[h];if(w&&e.measureText(_).width>v.width+1)break;w=_,h++}if(!w||!s(v))return;let G=S===0&&!g&&/^\s/.test(l)&&v.width-e.measureText(w).width>P*.5?P:0,j=v.top-a+(v.height-(y+k))/2+y;e.fillText(w,v.left-r+G,j)})}var ar;function Eu(e,t,n,r){let a=e.getTransform(),o=a.a,s=a.d,i=Math.max(0,Math.floor(t.x*o+a.e)),l=Math.max(0,Math.floor(t.y*s+a.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*o+a.e))-i,f=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s+a.f))-l;if(c<1||f<1)return;let m=Math.ceil(r*o*3);ar??=document.createElement("canvas"),ar.width=c+2*m,ar.height=f+2*m;let g=ar.getContext("2d");g&&(g.imageSmoothingEnabled=!1,g.drawImage(e.canvas,i,l,c,f,m,m,c,f),g.drawImage(ar,m,m,1,f,0,m,m,f),g.drawImage(ar,m+c-1,m,1,f,m+c,m,m,f),g.drawImage(ar,0,m,c+2*m,1,0,0,c+2*m,m),g.drawImage(ar,0,m+f-1,c+2*m,1,0,m+f,c+2*m,m),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(i,l,c,f),e.filter=`blur(${r*o}px)`,e.drawImage(ar,i-m,l-m),e.restore())}function Ru(e,t){let n=e.position!=="static",r=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function Tu(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let k=new Path2D;return k.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),k}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[a,o=""]=r[1].split(/\s+round\s+/),s=(k,P)=>k.endsWith("%")?parseFloat(k)/100*P:parseFloat(k)||0,i=a.trim().split(/\s+/),l=s(i[0],t.h),c=s(i[1]??i[0],t.w),f=s(i[2]??i[0],t.h),m=s(i[3]??i[1]??i[0],t.w),g=Math.max(0,t.w-m-c),b=Math.max(0,t.h-l-f),y=new Path2D;return y.roundRect(t.x+m,t.y+l,g,b,Math.min(o?s(o.trim().split(/\s+/)[0],Math.min(g,b)):0,g/2,b/2)),y}var Hi=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Do;function Cu(e){if(Do?.of===e)return Do.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Do={of:e,is:t},t}function Zn(e,t,n){let{origin:r,region:a,pinnedIn:o,skip:s,onStale:i,cacheKey:l=document.documentElement.className,found:c}=n,f=r.left,m=r.top,g=[],b=h=>!a||h.right>a.left&&h.left<a.right&&h.bottom>a.top&&h.top<a.bottom,y=Cu(document.documentElement.lang),k=document.createRange(),P=(h,v,S=!1,w=getComputedStyle(h),G)=>{if(s?.(h)||w.display==="none"||w.visibility==="hidden")return;let j=v*Number(w.opacity);if(j<.01)return;if(!S&&h!==t&&(w.position==="fixed"||w.position==="sticky")){g.push({element:h,opacity:v}),c?.pinned.push(h);return}let _=()=>{let D=/flex|grid/.test(w.display),M=[];for(let q of h.childNodes){if(!(q instanceof Element)){M.push({node:q,childStyle:null,layer:1,z:0});continue}let Q=getComputedStyle(q),A;if(Q.position!=="fixed"&&Q.position!=="sticky"&&Q.display!=="contents"&&(A=q.getBoundingClientRect(),Hi(A)||!b(A)))continue;let[I,N]=Ru(Q,D);M.push({node:q,childStyle:Q,layer:I,z:N,rect:A})}M.sort((q,Q)=>q.layer-Q.layer||q.z-Q.z);for(let{node:q,childStyle:Q,rect:A}of M)Q?P(q,j,!1,Q,A):q.nodeType===Node.TEXT_NODE&&(e.globalAlpha=j,Mu(e,q,w,f,m,y,b,k))};if(w.display==="contents"){_();return}let V=G??h.getBoundingClientRect();if(Hi(V)||!b(V))return;if(c){if(S)c.touched=!0;else if(!c.loose){let D=h.style;c.loose=w.animationName!=="none"||w.backgroundImage!=="none"&&w.backgroundAttachment.includes("fixed")||!!D&&!!(D.transform||D.translate||D.rotate||D.scale)}}let J={x:V.left-f,y:V.top-m,w:V.width,h:V.height},ae=Tu(w.clipPath,J);ae&&(e.save(),e.clip(ae));try{x(h,w,V,J,j,_)}finally{ae&&e.restore()}},x=(h,v,S,w,G,j)=>{let _=Math.min(parseFloat(v.borderTopLeftRadius)||0,S.width/2,S.height/2),V=/blur\(([\d.]+)px\)/.exec(v.backdropFilter);V&&Eu(e,w,_,Number(V[1])),e.globalAlpha=G;let J=v.backgroundClip!=="text";if(J&&Yr(v.backgroundColor)&&(e.beginPath(),e.roundRect(w.x,w.y,w.w,w.h,_),e.fillStyle=v.backgroundColor,e.fill()),J&&v.backgroundImage!=="none"){let M={...w};a&&(M.x=Math.max(w.x,a.left-f),M.y=Math.max(w.y,a.top-m),M.w=Math.min(w.x+w.w,a.right-f)-M.x,M.h=Math.min(w.y+w.h,a.bottom-m)-M.y);let q=v.backgroundAttachment.includes("fixed")?{x:-f,y:-m,w:innerWidth,h:innerHeight}:w;e.save(),e.beginPath(),e.roundRect(w.x,w.y,w.w,w.h,_),e.clip(),Su(e,v,q,M,i),e.restore()}let ae=parseFloat(v.borderTopWidth)||0;if(ae>0&&v.borderTopStyle!=="none"&&Yr(v.borderTopColor)&&(e.beginPath(),e.roundRect(w.x+ae/2,w.y+ae/2,w.w-ae,w.h-ae,Math.max(0,_-ae/2)),e.lineWidth=ae,e.strokeStyle=v.borderTopColor,e.setLineDash(v.borderTopStyle==="dashed"?[4,3]:[]),e.stroke(),e.setLineDash([])),h instanceof SVGSVGElement){wu(e,h,v.color,w,i,l);return}if(h instanceof HTMLCanvasElement){h.width&&h.height&&Tr(h)&&e.drawImage(h,w.x,w.y,w.w,w.h);return}if(h instanceof HTMLImageElement){let M=h.currentSrc||h.src;if(!M)return;let q=h.complete&&h.naturalWidth&&Tr(h,M)?h:qi(M);_o(q,i)&&Tr(q,M)&&_i(e,q,q.naturalWidth,q.naturalHeight,w,_,v);return}if(h instanceof HTMLVideoElement){h.readyState>=2&&h.videoWidth&&Tr(h,h.currentSrc)&&_i(e,h,h.videoWidth,h.videoHeight,w,_,v);return}let D=h!==t&&v.overflow!=="visible"&&h!==document.body&&h!==document.documentElement;D&&(e.save(),e.beginPath(),e.roundRect(w.x,w.y,w.w,w.h,_),e.clip()),j(),D&&e.restore()};P(t,1);for(let h=0;h<g.length;h++){if(o){let v=g[h].element.getBoundingClientRect();if(!(v.right>o.left&&v.left<o.right&&v.bottom>o.top&&v.top<o.bottom))continue}P(g[h].element,g[h].opacity,!0)}e.globalAlpha=1}function La(e,t,n,r,a){Zn(e,t,{...a,origin:n,region:{left:n.left-r,top:n.top-r,right:n.left+n.width+r,bottom:n.top+n.height+r}})}function Wt(e,t,{omega:n,zeta:r},a){let o=e.x-t;if(r>.9995){let l=e.v+n*o,c=Math.exp(-n*a);e.x=t+(o+l*a)*c,e.v=(e.v-n*l*a)*c}else{let l=n*Math.sqrt(1-r*r),c=(e.v+r*n*o)/l,f=Math.exp(-r*n*a),m=Math.cos(l*a),g=Math.sin(l*a),b=(o*m+c*g)*f;e.x=t+b,e.v=f*l*(c*m-o*g)-r*n*b}let s=Math.max(1,Math.abs(t)),i=Math.abs(e.x-t)<5e-4*s&&Math.abs(e.v)<.005*s;return i&&(e.x=t,e.v=0),!i}var Qr={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},dt={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Go={...Qr,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Lu={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Xi={...Qr,stack:3.5,hold:.5},bh={...Go,stack:Xi.stack,hold:Xi.hold},wn={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},mn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Et={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Qn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Wo(e){return Qn.on?Math.min(Math.max(Qn.reach*e,Qn.reachMin),Math.max(Qn.reachMin,Qn.reachMax)):0}var qn={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Oo=new WeakSet;var ji=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Vi(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var pt=(e,t,n)=>e+(t-e)*n,Y=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),zn=(e,t,n)=>{let r=Y((n-e)/(t-e));return r*r*(3-2*r)},or=(e,t,n)=>[pt(e[0],t[0],n),pt(e[1],t[1],n),pt(e[2],t[2],n)],Yi=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,Nu=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function mr(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(Nu(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Cr=120,Ki=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Au=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Pu=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function Fu(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(u,d)=>{let C=t.createShader(u);return C?(t.shaderSource(C,d),t.compileShader(C),C):null},r=n(t.VERTEX_SHADER,Au),a=n(t.FRAGMENT_SHADER,Pu),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){for(let u of[r,a])t.getShaderParameter(u,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(u));return null}t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i=()=>{let u=document.createElement("canvas");return{canvas:u,ctx:u.getContext("2d")}},l=u=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,u?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=u=>{let d=t.createTexture();return t.bindTexture(t.TEXTURE_2D,d),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),l(u),u&&t.generateMipmap(t.TEXTURE_2D),d},f=i(),m=(u,d,C,E)=>{let p=d.width,R=d.height;if(!u.tex||u.w!==p||u.h!==R?(u.tex&&t.deleteTexture(u.tex),u.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,u.tex),l(C),t.texStorage2D(t.TEXTURE_2D,C?Math.floor(Math.log2(Math.max(p,R)))+1:1,t.RGBA8,p,R),u.w=p,u.h=R,E=null):t.bindTexture(t.TEXTURE_2D,u.tex),E&&f.ctx){let L=Math.min(p,Math.max(f.canvas.width,E.w)),X=Math.min(R,Math.max(f.canvas.height,E.h));(f.canvas.width!==L||f.canvas.height!==X)&&(f.canvas.width=L,f.canvas.height=X),E={x:Math.min(E.x,p-L),y:Math.min(E.y,R-X),w:L,h:X};let U=f.ctx;U.globalCompositeOperation="copy",U.imageSmoothingEnabled=!1,U.drawImage(d,E.x,E.y,E.w,E.h,0,0,E.w,E.h),t.texSubImage2D(t.TEXTURE_2D,0,E.x,R-E.y-E.h,t.RGBA,t.UNSIGNED_BYTE,f.canvas)}else E=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,d);return C&&t.generateMipmap(t.TEXTURE_2D),E??null},g=i(),b=i();if(!g.ctx||!b.ctx)return null;let y=12,k=new Map,P=0,x=(u,d)=>{let C=i();return C.canvas.width=u,C.canvas.height=d,C},h=(u,d,C,E)=>{let p=`${u}x${d}|${C}x${E}`,R=k.get(p);if(!R){if(k.size>=y){let L="",X=1/0;for(let[te,F]of k)F.used<X&&([L,X]=[te,F.used]);let U=k.get(L);for(let te of U?[U.back,U.front]:[])te&&(te.canvas.width=te.canvas.height=0);k.delete(L)}k.set(p,R={back:x(u,d),front:null,used:0})}return C&&!R.front&&(R.front=x(C,E)),R.used=++P,R},v={most:2},S=(u,d)=>{let C=u.refraction;if(!C||u.blob?.material||Y(C.blurMix??1)<1)return 0;let E=Math.max(0,C.blur??0)*Math.min(1,Math.max(.05,u.tune?.frostEdge??1))*d;return E>0?Y(Math.floor(Math.log2(E*.8)-.5),0,v.most):0},w=new Map,G=i();if(!G.ctx)return null;let j=[],_=new Map,V=.5,J=400,ae=2e3,D=!1,M=!1,q={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,q.front),t.activeTexture(t.TEXTURE0);let Q=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(o,"uBack"),0),t.uniform1i(t.getUniformLocation(o,"uFront"),1),t.uniform1i(t.getUniformLocation(o,"uAround"),2);let A={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(o,"uFrostPic"),3);let I=t.getUniformLocation(o,"uFrostPass"),N=0,O={tex:null,fbo:null,w:0,h:0,broken:!1},le=(u,d)=>{if(O.broken)return!1;if(O.tex&&O.w>=u&&O.h>=d)return!0;let C=Math.max(O.w,u),E=Math.max(O.h,d);return O.tex&&t.deleteTexture(O.tex),O.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,O.tex),l(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,C,E),O.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,O.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,O.tex,0),O.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),O.w=C,O.h=E,!O.broken},ce=new Map,z=u=>(ce.has(u)||ce.set(u,t.getUniformLocation(o,u)),ce.get(u)??null),K=[],fe=[],ke=[],T=(u,d,C,E,p)=>{fe.push(u),ke.push(C===void 0?1:E===void 0?2:p===void 0?3:4),K.push(d,C??0,E??0,p??0)},ee=new Map,xe=()=>{for(let u=0;u<fe.length;u++){let d=u*4,C=K[d],E=K[d+1],p=K[d+2],R=K[d+3],L=ee.get(fe[u]);if(L&&L[0]===C&&L[1]===E&&L[2]===p&&L[3]===R)continue;L?[L[0],L[1],L[2],L[3]]=[C,E,p,R]:ee.set(fe[u],L=[C,E,p,R]);let X=z(fe[u]);ke[u]===1?t.uniform1f(X,C):ke[u]===2?t.uniform2f(X,C,E):ke[u]===3?t.uniform3f(X,C,E,p):t.uniform4f(X,C,E,p,R)}},he=new WeakMap,qe=new Set,Ne=window.matchMedia("(prefers-reduced-motion: reduce)"),Ye=!1,yt=document.createElement("canvas");yt.width=yt.height=1;let $=yt.getContext("2d",{willReadFrequently:!0}),H=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ue=new Map,gt=u=>{if(!$)return[1,1,1,1];let d=H.test(u)&&!/currentcolor/i.test(u),C=d?ue.get(u):void 0;if(C)return[C[0],C[1],C[2],C[3]];let E=document.createElement("span");E.style.color=u,document.body.appendChild(E);let p=getComputedStyle(E).color;E.remove(),$.clearRect(0,0,1,1),$.fillStyle=p,$.fillRect(0,0,1,1);let[R,L,X,U]=$.getImageData(0,0,1,1).data;return d&&(ue.size>400&&ue.clear(),ue.set(u,[R/255,L/255,X/255,U/255])),[R/255,L/255,X/255,U/255]},ze={x:0,y:0,active:!1,moved:!1,mix:0},Xe={x:0,y:0,over:null,id:-1},Ze=new Map,et=!1,At=u=>u.canvas.parentElement,en=u=>!!u.blob&&Math.abs(Xe.x-(u.sx-u.bodyX+u.blob.x))<=u.blob.hx&&Math.abs(Xe.y-(u.sy+u.blob.y))<=u.blob.hy,st=(u,d)=>{if((Math.abs(Xe.x-d.sx)>d.hx||Math.abs(Xe.y-d.sy)>d.hy)&&!en(d))return!1;if(d.free)return!0;let C=At(u);return!!C&&Xe.over instanceof Node&&C.contains(Xe.over)&&!C.matches(':disabled, [data-disabled], [aria-disabled="true"]')},We=u=>{let d=At(u);for(let[C,E]of Ze){let p=At(C);if(C!==u&&!E.free&&C.visible&&d&&p&&p!==d&&d.contains(p)&&st(C,E))return!1}return!0},kt=(u,d,C)=>{let E=Ze.get(u);if(!E)return!1;let p=E.press||E.key,R=wn.on&&p?wn.press:0;if(C){let L=E.glow.x!==R;return E.glow.x=R,E.glow.v=0,L}return Wt(E.glow,R,p?{omega:2*Math.PI/Math.max(wn.rise,.01),zeta:Y(1-wn.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(wn.fade,.01),zeta:1},d)},it=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",vt=new Map,Xt=(u,d=!1)=>{if(d)return{...Xt(u),...Lu};if(u<=0)return Qr;if(u>=1)return Go;let C={...Qr};for(let E of Object.keys(C))C[E]=pt(Qr[E],Go[E],u);return C},Ut=(u,d,C,E,p,R=!1,L=!1)=>{let X=At(u);if(!X)return null;let U=vt.get(u);U||vt.set(u,U={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let te=X.getBoundingClientRect();U.glow.x<.08&&(U.spread.x=U.spread.v=0),U.x=d===void 0?0:Y(d-(te.left+te.width/2),-te.width/2,te.width/2),U.y=C===void 0?0:Y(C-(te.top+te.height/2),-te.height/2,te.height/2),U.choice=!!E,U.halo=R,U.brief=L,U.height=(E??p??X).offsetHeight,U.small=E?0:1-zn(2,2.4,(p??X).offsetWidth/Math.max(U.height,1));let F=Xt(U.small,U.brief);return U.level=Math.min(Math.max(U.glow.x,0)+(E?F.select:1),F.stack),U.hold=F.hold,Qe(),U},Fe=(u,d,C)=>{let E=vt.get(u);if(!E)return!1;if(C){let te=E.glow.x!==0;return E.glow.x=E.glow.v=E.spread.x=E.spread.v=E.hold=0,te}let p=E.by!==-1||E.key||E.hold>0,R=E.hold>0;E.hold=Math.max(0,E.hold-d);let L=Xt(E.small,E.brief),X=Wt(E.glow,p?E.level:0,{omega:p?L.riseSpeed:L.fadeSpeed,zeta:1},d),U=Wt(E.spread,p||E.glow.x>.004?1:0,{omega:L.spreadSpeed,zeta:1},d);return R||X||U&&E.glow.x>.004},wt=u=>{let d=vt.get(u);if(!d||d.glow.x<=.004)return;let C=Xt(d.small,d.brief),E=Math.max(.5,u.grow??1),p=Y(d.spread.x),R=d.choice?C.selectReach+C.selectSpread*p:C.reach+C.spread*p;return{x:d.x/E,y:d.y/E,r:d.height*R,amount:Math.max(0,d.glow.x)*C.amount,blob:1,halo:d.halo?{around:"body",amount:C.halo}:void 0}},Pt=new Map,Mn=u=>{let d=Pt.get(u);return d||Pt.set(u,d={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),d},Vt=(u,d)=>{let C=u.getBoundingClientRect();return{x:C.left+C.width/2-d.x.x,y:C.top+C.height/2-d.y.x}},An=(u,d)=>{d.by=null,u.held=!1},En=(u,d,C)=>{let E=Pt.get(u);if(!E&&u.grow===void 0)return!1;let p=At(u);if(!p)return!1;let R=E??Mn(u);R.by&&(u.pull!==!0||!Et.on)&&An(u,R);let L=1,X=1,U=!1;if(C)R.x.x=R.x.v=R.y.x=R.y.v=R.driftX=R.driftY=0;else if(R.by||R.x.x!==0||R.y.x!==0||R.x.v!==0||R.y.v!==0||R.driftX!==0||R.driftY!==0){let Ot=Math.max(p.offsetWidth,1),Gt=Math.max(p.offsetHeight,1),Ct=Math.max(Ot,Gt),Dt=Ct<=Et.smallUntil,je=0,Z=0,W=R.by;if(W){let me=Vt(p,R),Ue=Dt?W.nowX-W.x-(me.x-W.cx):W.nowX-Y(W.nowX,me.x-Ot/2,me.x+Ot/2),Me=Dt?W.nowY-W.y-(me.y-W.cy):W.nowY-Y(W.nowY,me.y-Gt/2,me.y+Gt/2),Ge=Dt?Et.smallReach+Et.smallReachPerPx*Ct:Math.min(Et.reachMax,Et.reach+Et.reachPerPx*Ct);je=Vi(Ue,Ge,Et.resistance),Z=Vi(Me,Ge,Et.resistance),d>0&&(R.driftX+=((me.x-W.lastX)/d-R.driftX)*Math.min(1,d*Et.driftIn),R.driftY+=((me.y-W.lastY)/d-R.driftY)*Math.min(1,d*Et.driftIn)),W.lastX=me.x,W.lastY=me.y}else R.driftX=Math.abs(R.driftX)<1?0:R.driftX*Math.exp(-d*Et.driftOut),R.driftY=Math.abs(R.driftY)<1?0:R.driftY*Math.exp(-d*Et.driftOut);let se=W?{omega:2*Math.PI/(Et.follow+Et.followPerPx*W.size),zeta:1}:{omega:2*Math.PI/Et.release,zeta:1-Et.releaseBounce},Te=Wt(R.x,je,se,d),$e=Wt(R.y,Z,se,d),Je=Dt?Et.smallStretchMax:Et.stretchMax,ie=(me,Ue,Me)=>Math.min(Je,Et.stretch*Math.abs(me.x)/Ue+Et.stretchPerSpeed*Math.abs(me.v)+Et.stretchPerDrift*Math.abs(Me)),lt=ie(R.x,Ot,R.driftX),De=ie(R.y,Gt,R.driftY);L=(1+lt)/Math.sqrt(1+De),X=(1+De)/Math.sqrt(1+lt),U=!!W||Te||$e||R.driftX!==0||R.driftY!==0}let te=Math.abs(R.x.x)>.01||Math.abs(R.y.x)>.01,F=`${R.x.x.toFixed(3)}px`,Ce=`${R.y.x.toFixed(3)}px`,ye=te?R.own?`calc(${R.own[0]} + ${F}) calc(${R.own[1]??"0px"} + ${Ce})`:`${F} ${Ce}`:"",oe=u.grow??1,Ke=Math.abs(L-1)<1e-4&&Math.abs(X-1)<1e-4,Tt=Ke?oe===1?"":oe.toFixed(4):`${(oe*L).toFixed(5)} ${(oe*X).toFixed(5)}`;(ye!==R.moved||Tt!==R.scaled)&&(U=!0),ye!==R.moved&&(p.style.translate=R.moved=ye),Tt!==R.scaled&&(p.style.scale=R.scaled=Tt);let be=u.pulled??(u.pulled={x:0,y:0,sx:1,sy:1});return be.x=te?R.x.x:0,be.y=te?R.y.x:0,be.sx=Ke?1:L,be.sy=Ke?1:X,U},B=u=>{let d=ze.x-u.screenX,C=ze.y-u.screenY,E=Math.hypot(d,C),p=u.cursorLight?ze.mix:0;return{aim:p>0&&E>.5?Math.round(Math.atan2(C,d)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:p}},Re=(u,d)=>{let C=wn.on&&d.pointerLight!==!1?Y(u.glow.x):0;if(C<=0)return null;let E=.2126*d.surface[0]+.7152*d.surface[1]+.0722*d.surface[2],p=u.onBlob&&u.blob?Math.max(u.blob.hx,u.blob.hy):Math.max(d.hx,d.hy),R=Y(wn.size*2*p,wn.sizeMin,Math.max(wn.sizeMin,wn.sizeMax));return[u.x,u.y,R,C*Y(pt(wn.strengthDark,wn.strength,zn(.25,.6,E)))]},de=4,Oe=Array.from({length:de},(u,d)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(C=>`${C}[${d}]`)),_e=Array.from({length:de},(u,d)=>`uNearPair[${d}]`),tt=Oe[0].length*4+2,pe=u=>u.refraction?u.strength*Math.max(0,u.tune?.mirror??1)*Y((1-u.refraction.frost)/.4):0,Se=u=>{let d=u.reflection?Y(u.reflection.height*dt.reach,dt.reachMin,Math.max(dt.reachMin,dt.reachMax)):0;return{deep:Math.max(.01,dt.depth)*Math.max(1,Math.min(u.hx,u.hy,d||1/0)),reach:pe(u)>0&&u.reflection?d:0,soft:Math.max(0,dt.soft)*d}},ge=new Map,ft=new Set,Ft=!1,Rn=(u,d)=>{let C=At(u);if(!C||!d||d.width<2||d.height<2)return null;let E=d.scale&&d.scale>0?d.scale:1,p=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)),R=d.refraction?(d.band??0)*d.unit:0;return{v:u,m:d,host:C,g:E,sx:d.screenX,sy:d.screenY,x:d.screenX+d.bodyX*E,y:d.screenY,hx:Math.max(d.hx,.5*d.unit)*E,hy:Math.max(d.hy,.5*d.unit)*E,r:p*E,fr:Math.min(Math.max(p,R),Math.max(0,Math.min(d.hx,d.hy)-.5))*E,rest:Cr*d.unit*E,du:d.unit*E}},un=(u,d,C,E,p)=>{let R=1/u.du,L=d.m,X=L.refraction,U=L.border?Math.max(0,L.borderWidth??1):0,te=L.border??L.color;p.push((d.x-u.sx)*R,(d.y-u.sy)*R,d.hx*R,d.hy*R),p.push(d.r*R,d.fr*R,Math.max(C*R,.001),Math.max(L.bevel,2)*d.du*R),p.push(L.color[0],L.color[1],L.color[2],X?Y(X.frost):0),p.push(te[0],te[1],te[2],U>0?Y(L.borderAlpha??1):0),p.push((X?.refract??0)*d.du*R,X?1:0,U*d.g*R,B(L).aim),p.push(L.shadow*L.strength,L.shadowSoftness*d.du*R,L.shadowOffset*d.du*R,d.du*R);let F=Se(L),Ce=pe(u.m);p.push(F.deep*d.g*R,F.reach*d.g*R,F.soft*d.g*R,Ce>0?pe(L)/Ce:0);let ye=L.glow??wt(d.v);ye?p.push((d.sx+ye.x*d.g-u.sx)*R,(d.sy+ye.y*d.g-u.sy)*R,ye.r*d.g*R,Math.max(0,ye.amount)):p.push(0,0,1,0);let oe=Ze.get(d.v),Ke=oe?Re(oe,L):null;Ke?p.push((d.sx+Ke[0]*d.g-u.sx)*R,(d.sy+Ke[1]*d.g-u.sy)*R,Ke[2]*d.g*R,Ke[3]):p.push(0,0,1,0),p.push(u.host.compareDocumentPosition(d.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,E)},Pe=u=>{let d=[],C=new Set;for(let L of qe){if(L.button!==!0||!L.visible)continue;C.add(L);let X=u.get(L);X===void 0&&u.set(L,X=L.lens(!1));let U=Rn(L,X);U&&d.push(U)}ft=C;let E=new Set,p=new Set,R=new Set;for(let L of d){let X=[];for(let ye of d){if(ye===L||L.host.contains(ye.host)||ye.host.contains(L.host))continue;let oe=Wo(Math.min(L.rest,ye.rest));if(oe<=0)continue;let Ke=Math.max(Math.abs(ye.x-L.x)-L.hx-ye.hx,Math.abs(ye.y-L.y)-L.hy-ye.hy),Tt=oe*(1-zn(.5,1,Ke/oe));Tt>.05&&X.push({b:ye,gap:Ke,k:Tt,join:(1-zn(oe/4,oe/2,Ke))*Y(Qn.light)})}X.sort((ye,oe)=>ye.gap-oe.gap);let U=[],te=[];for(let{b:ye,k:oe,join:Ke}of X.slice(0,de))un(L,ye,oe,Ke,U),te.push(ye.host);let F=ge.get(L.v);((F?.length??0)!==U.length||U.some((ye,oe)=>ye!==F[oe]))&&E.add(L.v),U.length?(ge.set(L.v,U),R.add(L.v)):ge.delete(L.v);let Ce=L.v.near??[];(Ce.length!==te.length||te.some(ye=>!Ce.includes(ye)))&&(L.v.near=te.length?te:void 0,p.add(L.v))}for(let L of[...ge.keys()])R.has(L)||(ge.delete(L),E.add(L));return{changed:E,regrouped:p}},Kt={grain:32,most:.85},Rt=(u,d,C,E,p,R)=>{let L=d.refraction;if(!L?.part||R||(L.blur??0)>0||(L.radial??0)>0||L.bezel&&L.bezel.depth>0||L.magnify<=-1||d.blob||d.droplet&&d.droplet.r>0||d.droplets?.length||u.button===!0&&Qn.on&&ge.get(u)?.length)return null;let X=d.unit,U=L.magnify>=0?1:1/(1+L.magnify),te=Math.max(d.hx,X/2)+2,F=Math.max(d.hy,X/2)+2,Ce=Math.abs(L.refract)*(1+.35*Math.abs(L.dispersion))*X,ye=Math.max(L.blurCenter,L.blurEdge)+Math.log2(Math.max(X*C/2.27,.001)),oe=2**(Math.ceil(Math.max(ye,0))+2)+4,Ke=(Ct,Dt,je)=>{let Z=Math.max(0,Math.floor(Y(Ct*C,0,je)-oe)),W=Math.min(je,Math.ceil(Y(Dt*C,0,je)+oe)),se=Math.min(je,Math.ceil((W-Z)/Kt.grain)*Kt.grain);return[Math.max(0,Math.min(Z,je-se)),se]},[Tt,be]=Ke(d.cx+Math.min(0,U*(d.bodyX-te))-Ce,d.cx+Math.max(0,U*(d.bodyX+te))+Ce,E),[Ot,Gt]=Ke(d.cy-U*F-Ce,d.cy+U*F+Ce,p);return be*Gt<Kt.most*E*p?{x:Tt,y:Ot,w:be,h:Gt}:null},St=(u,d)=>!u||!!d&&u.x<=d.x&&u.y<=d.y&&u.x+u.w>=d.x+d.w&&u.y+u.h>=d.y+d.h,Ht={pad:3,most:.85},Bt=(u,d,C,E,p,R)=>{if(p||R||u.blob||u.droplet&&u.droplet.r>0||u.droplets?.length)return null;let L=u.unit,X=Math.max(u.hx/L,.5),U=Math.max(u.hy/L,.5),te=X,F=U,Ce=U;if(u.shadow*u.strength>0){let Ct=u.shadowSoftness,Dt=u.shadowOffset;if(!(Ct>0)||!Number.isFinite(Dt))return null;te=X+1.5*Ct,F=U+Math.max(0,Ct-Dt,1.5*Ct-1.6*Dt),Ce=U+Math.max(0,Ct+Dt,1.5*Ct+1.6*Dt)}let ye=L*d,oe=(u.cx+u.bodyX)/L,Ke=u.cy/L,Tt=Math.max(0,Math.floor((oe-te)*ye)-Ht.pad),be=Math.min(C,Math.ceil((oe+te)*ye)+Ht.pad),Ot=Math.max(0,Math.floor((Ke-F)*ye)-Ht.pad),Gt=Math.min(E,Math.ceil((Ke+Ce)*ye)+Ht.pad);return be>Tt&&Gt>Ot&&(be-Tt)*(Gt-Ot)<Ht.most*C*E?{x:Tt,y:Ot,w:be-Tt,h:Gt-Ot}:null},jt=(u,d,C,E)=>{let p=E!==void 0?E:u.lens(d),R=he.get(u);if(R||he.set(u,R={sent:[],box:""}),!p||p.width<2||p.height<2){u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height),R.sent.length=0;return}let L=`${p.left}|${p.top}|${p.width}|${p.height}`;if(L!==R.box){R.box=L;let ne=u.canvas.style;ne.left=`${p.left}px`,ne.top=`${p.top}px`,ne.width=`${p.width}px`,ne.height=`${p.height}px`}let X=Math.min(window.devicePixelRatio||1,2),U=Math.max(2,Math.round(p.width*X)),te=Math.max(2,Math.round(p.height*X));(u.canvas.width!==U||u.canvas.height!==te)&&(u.canvas.width=U,u.canvas.height=te,R.sent.length=0);let F=p.unit,Ce=p.refraction,ye=!0,oe,Ke,Tt=!!Ce&&Ce.paint.length>1,be=S(p,X),Ot=Ce?.part?Rt(u,p,X,U,te,be):null;if(Ce){oe=w.get(u),oe||w.set(u,oe={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let ne=performance.now(),xt=oe.w===U&&oe.h===te&&oe.skip===be,ut=St(oe.held,Ot);if(ye=!C&&xt&&ut&&ne-oe.at<Q,!ye){let ct=be?Math.max(2,Math.ceil(U/2**be)):U,Nn=be?Math.max(2,Math.ceil(te/2**be)):te,Zt=h(ct,Nn,Tt?U:0,Tt?te:0);Zt.back.ctx.setTransform(1,0,0,1,0,0),Zt.back.ctx.clearRect(0,0,ct,Nn),be?Zt.back.ctx.setTransform(ct/p.width,0,0,Nn/p.height,0,0):Zt.back.ctx.setTransform(X,0,0,X,0,0),Tt&&Zt.front&&(Zt.front.ctx.setTransform(1,0,0,1,0,0),Zt.front.ctx.clearRect(0,0,U,te),Zt.front.ctx.setTransform(X,0,0,X,0,0)),ye=Ce.paint(Zt.back.ctx,(Zt.front??b).ctx)===!1&&xt&&ut,ye||(Ke=Zt,oe.w=U,oe.h=te,oe.skip=be,oe.at=ne)}}K.length=fe.length=ke.length=0;let Gt=Ce?Y((1-Ce.frost)/.4):0,Ct=p.strength*Math.max(0,p.tune?.mirror??1)*Gt,Dt=Ct>.001?p.reflection:void 0;if(d&&p.reflection&&!Dt){let ne=_.get(u);ne&&(ne.due=!0)}let je;if(Dt){let ne=_.get(u);ne||_.set(u,ne={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let xt=ne,ut=Y(Dt.height*dt.reach,dt.reachMin,Math.max(dt.reachMin,dt.reachMax)),ct=Math.max(2,Math.ceil((p.width+2*ut)*V)),Nn=Math.max(2,Math.ceil((p.height+2*ut)*V)),Zt=performance.now();if((d||Dt.live&&C||ne.w!==ct||ne.h!==Nn||ne.reach!==ut)&&(ne.due=!0),ne.due&&ne.w&&D&&!Dt.live&&Zt-ne.at<ae)ne.busy=!0;else if(ne.due&&ne.w&&Zt-ne.at<J)ne.timer||(ne.timer=window.setTimeout(()=>{xt.timer=0,_.get(u)===xt&&(u.repaint=!0,Qe())},J-(Zt-ne.at)));else if(ne.due){ne.due=!1,(G.canvas.width!==ct||G.canvas.height!==Nn)&&(G.canvas.width=ct,G.canvas.height=Nn);let vn=G.ctx;vn.setTransform(1,0,0,1,0,0),vn.clearRect(0,0,ct,Nn),vn.setTransform(V,0,0,V,ut*V,ut*V),Dt.paint(vn,ut),je=ne,ne.w=ct,ne.h=Nn,ne.at=Zt,ne.left=p.left,ne.top=p.top,ne.reach=ut,j.push(ne),ye=!1}T("uAroundBox",(ne.left-p.left-ne.reach)/F,(ne.top-p.top-ne.reach)/F,ne.w/V/F,ne.h/V/F),T("uAroundScale",V*F),T("uReach",ut/F)}else T("uAroundBox",0,0,1,1),T("uAroundScale",1),T("uReach",0);T("uTextured",Ce?1:0),T("uRefract",Ce?.refract??0),T("uMag",Ce?.magnify??0),T("uDisp",Ce?.dispersion??0),T("uBlurCenter",Ce?.blurCenter??0),T("uBlurEdge",Ce?.blurEdge??0),T("uBlurShift",Math.log2(Math.max(F*X/2.27,.001))),T("uFrost",Ce?.frost??0),T("uBackSkip",be),T("uFrostBlur",Math.max(0,Ce?.blur??0)/F),T("uFrostMix",Y(Ce?.blurMix??1));let Z=Math.max(0,Ce?.radial??0);T("uRadial",Z*window.innerWidth/F,Z*window.innerHeight/F);let W=Ce?.bezel&&Ce.bezel.depth>0?Ce.bezel:void 0;T("uBezel",W?W.depth/F:0,W?W.bend/F:0,W?Y(W.zoom??1,.25,8):1,W?Math.max(0,W.split??0):0),T("uBezelShine",W?Y(W.shine??0):0),T("uCssPx",1/F),T("uSize",U,te),T("uUnit",F*X),T("uDevicePx",1/(F*X)),T("uCenter",p.cx/F,p.cy/F),T("uHalf",Math.max(p.hx/F,.5),Math.max(p.hy/F,.5));let se=Math.max(0,Math.min(p.radius,p.hx-.5,p.hy-.5)/F);T("uRadius",se);let Te=Ce?W?W.depth/F:p.band??0:0;T("uBand",Te);let $e=ne=>Math.min(Math.max(ne,Te),Math.max(0,(Math.min(p.hx,p.hy)-.5)/F));T("uFieldRadius",$e(se));let[Je,ie,lt,De]=p.corners?p.corners.map(ne=>Math.max(0,Math.min(ne,p.hx-.5,p.hy-.5)/F)):[se,se,se,se];T("uCorners",Je,ie,lt,De),T("uFieldCorners",$e(Je),$e(ie),$e(lt),$e(De)),T("uBodyX",p.bodyX/F),T("uDrop",(p.droplet?.x??0)/F,(p.droplet?.r??0)/F,(p.droplet?.k??0)/F);let me=p.droplets,Ue=me?Math.min(Ki.length,me.length):0;T("uDropCount",Ue);for(let ne=0;ne<Ue;ne++)T(Ki[ne],me[ne].x/F,me[ne].y/F,me[ne].r/F,me[ne].k/F);let Me=p.blob;T("uBlob",(Me?.x??0)/F,(Me?.y??0)/F,(Me?.hx??0)/F,(Me?.hy??0)/F),T("uBlobShape",(Me?.r??0)/F,(Me?.k??0)/F),T("uBlobNeck",(Me?.neck?.x??0)/F,(Me?.neck?.w??0)/F),T("uBlobFade",Me?.fade?.amount??0,Me?.fade?.reach??.5);let Ge=Me?.material;T("uBlobMat",Y(Ge?.frost??0),Math.max(0,Ge?.blur??0)/F,Math.max(.05,Ge?.bendCurve??1.6),.35*Math.max(.05,Ge?.bendDepth??1)),T("uBlobLine",Math.max(0,Ge?.borderWidth??0)/F,Y(Ge?.borderAlpha??0),Ge?1:0,Y(Ge?.borderShade??1));let at=Ge?.color??p.color;T("uBlobLook",at[0],at[1],at[2],Math.max(0,Ge?.saturation??p.tune?.saturation??1)),T("uBevel",Math.max(p.bevel,2));let Ve=p.tune??{};T("uRim",.55*p.strength*(Ve.rim??1)),T("uCaustic",.08*p.strength*(Ve.caustic??1)),T("uInner",.1*p.strength*(Ve.inner??1)),T("uTopRefl",.3*p.strength*(Ve.reflection??1)),T("uTopBase",.02*p.strength*(Ve.reflection??1)),T("uRimWidth",Math.max(.05,Ve.rimWidth??1)),T("uFresnel",.02*(Ve.fresnel??1));let nt=p.reflection?Y(p.reflection.height*dt.reach,dt.reachMin,Math.max(dt.reachMin,dt.reachMax)):0,gn=Math.max(.01,dt.depth)*Math.max(1,Math.min(p.hx,p.hy,nt||1/0))/F;T("uMirror",Y(dt.line)*Ct,dt.band*Ct,gn,Y(dt.dim)),T("uSoft",Math.max(0,dt.soft)*nt/F);let bn=Math.max(dt.near+dt.mid+dt.far,.001);T("uSeen",dt.near/bn,dt.mid/bn,dt.far/bn,Math.max(0,dt.gain)),T("uBounce",Math.max(0,dt.bounce),Y(dt.tint)*Gt),T("uFall",Math.max(.05,dt.fall)),T("uUnder",Math.max(0,dt.under),Math.max(dt.under+.001,dt.underFull)),T("uBendCurve",Math.max(.05,Ve.bendCurve??1.6)),T("uEdgeBand",.35*Math.max(.05,Ve.bendDepth??1)),T("uSaturation",Math.max(0,Ve.saturation??1)),T("uFrostEdge",Math.max(.05,Ve.frostEdge??1)),T("uShadow",p.shadow*p.strength),T("uShadowSoft",p.shadowSoftness),T("uShadowOffset",p.shadowOffset),T("uShadowFlush",p.shadowFlush?1:0),T("uSurface",...p.surface),T("uColor",...p.color),T("uEdgeClear",p.edgeClear),T("uBorder",...p.border??p.color);let Tn=p.outline&&p.outline.alpha>0?Math.max(0,p.outline.width):0;T("uBorderWidth",p.border?(Math.max(0,p.borderWidth??1)+Tn)/F:0),T("uOutline",...p.outline?.color??p.color,Tn?Y(p.outline.alpha):0),T("uOutlineWidth",Tn/F),T("uBorderAlpha",Y(p.borderAlpha??1));let{aim:_n,mix:jn}=B(p);T("uLightDir",Math.cos(_n),Math.sin(_n)),T("uLightMix",jn);let nn=p.glow??wt(u);T("uGlow",(nn?.x??0)/F,(nn?.y??0)/F,(nn?.r??0)/F,Math.max(0,nn?.amount??0)),T("uGlowHalo",nn?.halo?nn.halo.around==="blob"&&Me?2:1:0,Y(nn?.halo?.amount??0)),T("uGlowBlob",Y(nn?.blob??1));let ot=Ze.get(u),Cn=p.lightOf&&p.lightOf!==u?Ze.get(p.lightOf):void 0;if(Cn)ot={...Cn,x:Cn.x+Cn.sx-Cn.bodyX-p.screenX,y:Cn.y+Cn.sy-p.screenY};else if(wn.on&&p.pointerLight!==!1){if(!ot){let xt=At(u);ot={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!xt&&getComputedStyle(xt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Ze.set(u,ot)}ot.sx=p.screenX+p.bodyX,ot.sy=p.screenY,ot.hx=p.hx,ot.hy=p.hy,ot.bodyX=p.bodyX,ot.blob=Me?{x:Me.x,y:Me.y,hx:Me.hx,hy:Me.hy}:null;let ne=ot.press||Xe.id!==-1&&st(u,ot)&&We(u);ne!==ot.press&&(et=!0,ne&&(ot.x=Xe.x-p.screenX,ot.y=Xe.y-p.screenY,ot.onBlob=en(ot)&&(Math.abs(Xe.x-ot.sx)>ot.hx||Math.abs(Xe.y-ot.sy)>ot.hy))),ot.press=ne}let Ln=ot?Re(ot,p):null;Ln?T("uLight",Ln[0]/F,Ln[1]/F,Ln[2]/F,Ln[3]):T("uLight",0,0,1,0);let Fn=u.button===!0&&Qn.on?ge.get(u):void 0,fn=Fn?Math.min(de,Fn.length/tt):0;T("uNearCount",fn),fn&&T("uNearFade",Math.max(.01,Qn.lightFade));for(let ne=0;ne<fn;ne++){let xt=Oe[ne];for(let ut=0;ut<xt.length;ut++){let ct=ne*tt+ut*4;T(xt[ut],Fn[ct],Fn[ct+1],Fn[ct+2],Fn[ct+3])}T(_e[ne],Fn[ne*tt+tt-2],Fn[ne*tt+tt-1])}if(ye&&R.sent.length===K.length&&K.every((ne,xt)=>ne===R.sent[xt]))return;R.sent=K.slice(),(e.width<U||e.height<te)&&(e.width=Math.max(e.width,U),e.height=Math.max(e.height,te)),t.viewport(0,0,U,te),t.activeTexture(t.TEXTURE0),oe&&Ke?oe.held=m(oe.back,Ke.back.canvas,!0,Ot):t.bindTexture(t.TEXTURE_2D,oe?.back.tex??q.back),t.activeTexture(t.TEXTURE1),oe&&Ke?.front&&Tt?m(oe.front,Ke.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,Tt&&oe?.front.tex||q.front),t.activeTexture(t.TEXTURE2),je?m(je.pic,G.canvas,!0):t.bindTexture(t.TEXTURE_2D,Dt&&_.get(u)?.pic.tex||q.back),xe();let Yt=Ce&&!Me?.material?Math.max(0,Ce.blur??0)*Math.min(1,Math.max(.05,Ve.frostEdge??1))*X:0,It=Yt>=A.sigma&&4*p.hx*p.hy*X*X>=A.area?Math.min(A.most,Math.floor(Yt/A.texel)):0,mt=It>=2?Math.ceil(U/It)+1:0,Bn=It>=2?Math.ceil(te/It)+1:0;if(It>=2&&le(mt,Bn)){let ne=1/(It*O.w),xt=1/(It*O.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,q.front),t.bindFramebuffer(t.FRAMEBUFFER,O.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,mt,Bn),t.uniform4f(I,1,It,ne,xt),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,U,te),t.bindTexture(t.TEXTURE_2D,O.tex),t.uniform4f(I,2,It,ne,xt),N=2}else N&&(t.uniform4f(I,0,1,0,0),N=0);let Mt=Bt(p,X,U,te,fn,!!nn?.halo);Mt&&(t.enable(t.SCISSOR_TEST),t.scissor(Mt.x,te-Mt.y-Mt.h,Mt.w,Mt.h)),t.drawArrays(t.TRIANGLES,0,3),u.ctx.clearRect(0,0,U,te),Mt?(t.disable(t.SCISSOR_TEST),u.ctx.drawImage(e,Mt.x,e.height-te+Mt.y,Mt.w,Mt.h,Mt.x,Mt.y,Mt.w,Mt.h)):u.ctx.drawImage(e,0,e.height-te,U,te,0,0,U,te),u.drawn?.()},pn=new Set,dn=u=>{let d=!1;for(let C of[...pn])C(u)?d=!0:pn.delete(C);return d},tn=!1,Pn=0,rn=u=>{let d=Pn?Math.min((u-Pn)/1e3,.03333333333333333):.016666666666666666;Pn=u,tn=dn(d),tn?requestAnimationFrame(rn):Pn=0},Dn=()=>{tn||!pn.size||(tn=!0,requestAnimationFrame(rn))},an=0,on=0,Xn=u=>{if(an=0,Ye)return;let d=on?Math.min((u-on)/1e3,1/30):1/60;on=u;let C=Ne.matches,E=ze.active&&!C?1:0,p=ze.mix;ze.mix+=(E-ze.mix)*Math.min(1,d*6),Math.abs(ze.mix-E)<.002&&(ze.mix=E);let R=ze.moved||ze.mix!==p;ze.moved=!1;let L=ze.mix!==E;D=M||L,dn(d)&&(L=D=!0);let X=Qn.on;if(!X&&ge.size){for(let F of ge.keys())F.near=void 0,F.dirty=!0;ge.clear()}let U=[],te=Ft;Ft=!1;for(let F of qe){let Ce=F.step(d,C),ye=En(F,d,C),oe=Ce||ye,Ke=kt(F,d,C),Tt=Fe(F,d,C),be=Ke||Tt;(oe||be)&&(L=D=!0);let Ot=X&&F.button===!0;if(Ot&&F.visible!==ft.has(F)&&(te=!0),!F.visible)continue;let Gt=F.repaint===!0;if(oe||be||F.dirty||Gt||R){let Ct=F.dirty;F.dirty=!1,F.repaint=!1,Ot?U.push({v:F,refresh:Ct,repaint:oe||Ct||Gt}):jt(F,Ct,oe||Ct||Gt)}}if(X&&(U.length||te)){let F=new Map;for(let oe of U)F.set(oe.v,oe.v.lens(oe.refresh));let{changed:Ce,regrouped:ye}=Pe(F);for(let oe of U)jt(oe.v,oe.refresh,oe.repaint||ye.has(oe.v),F.get(oe.v));for(let oe of Ce)oe.visible&&!U.some(Ke=>Ke.v===oe)&&jt(oe,!1,ye.has(oe),F.get(oe))}if(et&&(L=!0),et=!1,L)for(let F of j)F.busy=!0;if(j.length=0,M=L,L)Qe();else{an||(on=0);let F=!1;for(let[Ce,ye]of _)ye.busy&&(ye.busy=!1,ye.due=!0,ye.at=0,Ce.repaint=!0,F=!0);F&&Qe()}},Qe=()=>{!an&&!Ye&&(an=requestAnimationFrame(Xn))},zt=()=>{for(let u of qe)u.dirty=!0;Qe()};window.addEventListener("pointermove",u=>{u.pointerType==="mouse"&&(ze.x=u.clientX,ze.y=u.clientY,ze.active=!0,ze.moved=!0,Qe())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{ze.active=!1,ze.moved=!0,Qe()}),window.addEventListener("pointerdown",u=>{if(!Et.on||u.button!==0||Ne.matches||!(u.target instanceof Node)||Oo.has(u))return;let d=null,C=null;for(let R of qe){let L=At(R);if(!(R.pull!==!0||!L||!L.contains(u.target)||L.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Pt.get(R)?.by)return;(!C||C.contains(L))&&(d=R,C=L)}}if(!d||!C)return;let E=Mn(d);if(!E.moved){let R=getComputedStyle(C).translate;E.own=!R||R==="none"?null:R.split(" ")}let p=Vt(C,E);E.by={id:u.pointerId,x:u.clientX,y:u.clientY,nowX:u.clientX,nowY:u.clientY,cx:p.x,cy:p.y,lastX:p.x,lastY:p.y,size:Math.max(C.offsetWidth,C.offsetHeight)},E.driftX=E.driftY=0,d.held=!0,Qe()},{passive:!0,capture:!0}),window.addEventListener("pointermove",u=>{for(let d of Pt.values())d.by?.id===u.pointerId&&(d.by.nowX=u.clientX,d.by.nowY=u.clientY,Qe())},{passive:!0,capture:!0});let tr=u=>{for(let[d,C]of Pt)C.by?.id===u.pointerId&&(An(d,C),Qe())};window.addEventListener("pointerup",tr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",tr,{passive:!0,capture:!0});let In=()=>{ze.moved=!0,Qe()};window.addEventListener("pointermove",u=>{!wn.on||u.pointerId!==Xe.id||(Xe.x=u.clientX,Xe.y=u.clientY,Xe.over=u.target,In())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{!wn.on||u.button!==0||Oo.has(u)||(Xe.x=u.clientX,Xe.y=u.clientY,Xe.over=u.target,Xe.id=u.pointerId,In())},{passive:!0,capture:!0});let nr=u=>{if(u.pointerId===Xe.id){Xe.id=-1;for(let d of Ze.values())d.press=!1;In()}};window.addEventListener("pointerup",nr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",nr,{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{if(u.button!==0||Oo.has(u)||!(u.target instanceof Node))return;let d=u.target instanceof Element?u.target.closest(it):null,C=d&&!d.matches('[data-disabled], [aria-disabled="true"]')?d:null,E=null,p=null;for(let L of qe){let X=At(L);!X||X.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(L.button===!0?!(L.pressArea??X).contains(u.target):!C||L.choices===!1||!L.visible||!X.contains(C))||(!p||p.contains(X))&&(E=L,p=X)}let R=E&&Ut(E,u.clientX,u.clientY,E.button===!0?void 0:C??void 0);R&&(R.by=u.pointerId)},{passive:!0,capture:!0});let Vn=u=>{for(let d of vt.values())d.by===u.pointerId&&(d.by=-1,Qe())};window.addEventListener("pointerup",Vn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Vn,{passive:!0,capture:!0});let Kn=u=>{if(u.key!==" "&&u.key!=="Enter")return;let d=u.type==="keydown";if(d&&u.repeat)return;if(!d){for(let X of vt.values())X.key=!1;return Qe()}let C=document.activeElement;if(!C)return;let E=C.closest(it),p=E&&!E.matches('[data-disabled], [aria-disabled="true"]')?E:null,R=null,L=null;for(let X of qe){let U=At(X);if(!(!U||U.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(X.button===!0){if(!C.contains(X.canvas))continue;let te=Ut(X);te&&(te.key=!0)}else p&&X.choices!==!1&&X.visible&&U.contains(p)&&(!L||L.contains(U))&&(R=X,L=U)}if(R&&p){let X=p.getBoundingClientRect(),U=Ut(R,X.left+X.width/2,X.top+X.height/2,p);U&&(U.key=!0)}Qe()};window.addEventListener("keydown",Kn,!0),window.addEventListener("keyup",Kn,!0),window.addEventListener("focusout",()=>{for(let u of vt.values())u.key=!1;Qe()},!0);let rr=u=>{if(u.key!==" "&&u.key!=="Enter")return;let d=u.type==="keydown";if(d&&(!wn.on||u.repeat))return;let C=document.activeElement;for(let[E,p]of Ze){let R=d&&!p.free&&!!C&&C.contains(E.canvas);R&&!p.key&&!p.press&&(p.x=p.bodyX,p.y=0),p.key=R}Qe()};return window.addEventListener("keydown",rr,!0),window.addEventListener("keyup",rr,!0),window.addEventListener("focusout",()=>{for(let u of Ze.values())u.key=!1;Qe()},!0),new MutationObserver(zt).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(zt).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",zt),window.addEventListener("resize",zt,{passive:!0}),e.addEventListener("webglcontextlost",()=>{Ye=!0;for(let u of qe)u.lost(),u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height);for(let[u,d]of Pt){let C=At(u);u.held=!1,C&&d.moved&&(C.style.translate=""),C&&d.scaled&&(C.style.scale="")}Pt.clear(),Dn(),Na=void 0}),{add:u=>{qe.add(u),Ft=!0,Qe()},remove:u=>{qe.delete(u),Ze.delete(u),vt.delete(u),u.button===!0&&(Ft=!0,Qe()),ge.delete(u),ft.delete(u),u.near=void 0;let d=Pt.get(u);if(d){Pt.delete(u),u.held=!1;let p=At(u);p&&d.moved&&(p.style.translate=""),p&&d.scaled&&(p.style.scale="")}let C=_.get(u);C&&(_.delete(u),clearTimeout(C.timer),t.deleteTexture(C.pic.tex));let E=w.get(u);E&&(w.delete(u),t.deleteTexture(E.back.tex),t.deleteTexture(E.front.tex))},wake:Qe,light:(u,d)=>{u.button===!0||d?.press?Ut(u,void 0,void 0,void 0,d?.on,d?.press===!0&&u.button!==!0,d?.brief):Ut(u,void 0,void 0,d?.on??At(u)??void 0,void 0,!1,d?.brief)},lit:u=>(vt.get(u)?.glow.x??0)>.004||(Ze.get(u)?.glow.x??0)>.004,drive:u=>(pn.add(u),Ye?Dn():Qe(),()=>{pn.delete(u)}),resolveColor:gt}}var Na;function sr(){return typeof window>"u"?null:(Na===void 0&&(Na=Fu()),Na)}var sn=require("react/jsx-runtime"),Zi=1.08,Bu=1.04,Qi=.08,zu=6,Du=.25,Ji=new WeakMap;var el=.16,tl=.15,Aa={x:24,y:20},Jr={amount:.5,in:30,out:5,even:4,back:12},Pa={after:120,apart:50},nl=0,rl=0;function Iu(e,t){let n=()=>{let r=Math.max(nl,rl+Pa.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));nl=performance.now()+Pa.apart,e(0),t()};e(window.setTimeout(n,Pa.after))}var $o=24,Uo=128,_u=`
${ji}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function Ho(e,t){if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((a,o)=>Ho(a,t[o]));if(!(0,Qt.isValidElement)(e)||!(0,Qt.isValidElement)(t)||e.type!==t.type||e.key!==t.key)return!1;let n=e.props,r=t.props;for(let a of new Set([...Object.keys(n),...Object.keys(r)])){let o=n[a],s=r[a];if(a==="children"){if(!Ho(o,s))return!1}else if((a==="icon"||(o===null||typeof o!="object")&&typeof o!="function"||(s===null||typeof s!="object")&&typeof s!="function")&&!Object.is(o,s)&&!(typeof o=="function"&&typeof s=="function"))return!1}return!0}function ea({children:e}){let[t,n]=(0,Qt.useState)({look:e,turn:0}),r=Array.isArray(e);if(!r&&!Ho(t.look,e)&&n({look:e,turn:t.turn+1}),r)return(0,sn.jsx)(sn.Fragment,{children:e.map((a,o)=>(0,sn.jsx)(ea,{children:a},o))});if(t.turn===0||e===null||e===void 0||typeof e=="boolean")return(0,sn.jsx)(sn.Fragment,{children:e});if(typeof e=="string"||typeof e=="number"){let a=String(e);return(0,sn.jsxs)(sn.Fragment,{children:[(0,sn.jsx)("span",{"aria-hidden":!0,children:Array.from(a,(o,s)=>(0,sn.jsx)("span",{"data-glass-letter":"",style:{"--glass-c":s},children:o},s))},t.turn),(0,sn.jsx)("span",{className:"sr-only",children:a})]})}return(0,sn.jsx)("span",{"data-glass-in":"",style:{display:"inline-flex"},children:e},t.turn)}function qo(){return(0,sn.jsx)("style",{href:"liquid-glass",precedence:"default",children:_u})}function Fa({material:e="clear",droplet:t="none",tint:n=.6,blur:r=0,backdrop:a,live:o=!1,slack:s=0,except:i,trigger:l,disabled:c=!1,swell:f=!0,pulse:m,pulseHold:g,pull:b=!0,restHeight:y,optics:k}){let P=(0,Qt.useRef)(null),x=(0,Qt.useRef)(t);x.current=t;let h=Math.max(0,typeof s=="number"?s:s.x??0),v=Math.max(0,typeof s=="number"?s:s.y??0),S=typeof s=="object"&&!!s.fixedWidth,w=(0,Qt.useRef)({tint:n,blur:r,optics:k,restHeight:y});w.current={tint:n,blur:r,optics:k,restHeight:y};let G=(0,Qt.useRef)(null);(0,Qt.useEffect)(()=>G.current?.(),[t,n,r,k,y]);let j=(0,Qt.useRef)(null),_=(0,Qt.useRef)(g);_.current=g;let V=(0,Qt.useRef)(null),J=(0,Qt.useRef)(t);(0,Qt.useEffect)(()=>{let D=J.current;J.current=t,D!==t&&D!=="none"&&t!=="none"&&V.current?.()},[t]);let ae=(0,Qt.useRef)(m);return(0,Qt.useEffect)(()=>{Object.is(ae.current,m)||(ae.current=m,j.current?.())},[m]),(0,Qt.useEffect)(()=>{let D=P.current,M=D?.parentElement,q=D?.getContext("2d"),Q=c?null:sr();if(!D||!M||!q||!Q)return;let A=e==="clear",I=0,N=0,O=!1,le=null,ce=null,z=[1,1,1],K=[[1,1,1],[1,1,1]],fe=null,ke=1,T=null,ee=!1,xe=1,he=!1,qe=!1,Ne=!1,Ye=!1,yt=!1,$={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},H={x:0,v:0},ue={x:0,v:0},gt={x:0,v:0},ze={x:1,v:0},Xe={x:0,v:0},Ze=[],et=[],At=(Pe,Kt,Rt,St)=>{let Ht=`${Kt.toFixed(1)}|${Rt.toFixed(3)}|${St.toFixed(3)}`;if(et[Pe]===Ht)return;et[Pe]=Ht;let Bt=Ze[Pe].el.style;Bt.setProperty("--glass-drop-x",`${Kt.toFixed(1)}px`),Bt.setProperty("--glass-drop-size",Rt.toFixed(3)),Bt.setProperty("--glass-drop-out",St.toFixed(3))},en=0,st=0,We=[],kt=0,it=0,vt=0,Xt=!1,Ut=()=>{Xt=!1,Ye?(ue.v+=Aa.x,gt.v+=Aa.y):vt=el},Fe=0,wt=0,Pt="",Mn="",Vt="",An=Pe=>{Pt!==Pe&&(Pt=Pe,Pe?M.style.setProperty("--glass-bend",Pe):M.style.removeProperty("--glass-bend"))},En=()=>1+2*zu/Math.max(I,1),B={canvas:D,ctx:q,dirty:!0,visible:!1,button:f,pull:b&&f,grow:1,step:(Pe,Kt)=>{if(Kt){H.x=ue.x=gt.x=H.v=ue.v=gt.v=0,Xe.x=O&&x.current==="apart"?1:0,Xe.v=0;for(let Qe of We)Qe.x=Xe.x,Qe.v=0;return kt=Xe.x?0:1,wt=Ye?1:0,it=vt=Fe=0,Xt=!1,An(""),ze.x=1,B.grow=1,xe!==1&&(B.dirty=!0),xe=1,!1}let Rt=it>0;it=Math.max(0,it-Pe);let St=vt>0;vt=Math.max(0,vt-Pe);let Ht=Ye||Rt||St?1:0,Bt=Ne||f&&B.held===!0||Rt,jt=Bt?Math.min(Zi,En()):Ht?Math.min(Bu,En()):1,pn=Wt(H,Bt?1:0,mn.press,Pe),dn=Wt(ue,Ht,mn.hoverX,Pe),tn=Wt(gt,Ht,mn.hoverY,Pe),Pn=Wt(ze,jt,mn.press,Pe),rn=x.current==="apart"&&B.visible&&!Ne,Dn=Ze.length>0,an=O?Wt(Xe,rn?1:0,Dn?rn?mn.budBody:mn.budIn:rn?mn.dropletOut:mn.dropletIn,Pe):!1;st=Dn&&rn?st+Pe:0;for(let Qe=0;Qe<Ze.length;Qe++){let zt=rn&&st>=qn.wait+(Qe?qn.lead+(Qe-1)*qn.stagger:0);(Wt(We[Qe]??={x:0,v:0},zt?1:0,zt?mn.budOut:mn.budIn,Pe)||rn&&!zt)&&(an=!0)}kt=Y(kt+(rn?-1:1)*Pe*12),Xt&&(rn||Xe.x<tl)&&Ut(),Fe=Y(Fe+((Rt?1:0)-Fe)*Math.min(1,Pe*(Rt?Jr.in:Jr.out))),!Rt&&Fe<.004&&(Fe=0),wt=Y(wt+(Ht-wt)*Math.min(1,Pe*(Ht>wt?Jr.even:Jr.back)));let on=Fe*Jr.amount*2*Qi;An(Fe?`${(1+on*(ue.x-wt)*N/Math.max(I,1)).toFixed(4)} ${(1+on*(gt.x-wt)).toFixed(4)}`:""),B.grow=ze.x;let Xn=1-xe>.004;return xe=Xn?xe+(1-xe)*Math.min(1,Pe*14):1,pn||dn||tn||Pn||an||Rt||St||Xt||Fe>0||Xn||A&&o&&B.visible},lens:Pe=>{if(Pe){I=M.offsetWidth,N=M.offsetHeight;let je=getComputedStyle(M),Z=ie=>ie.endsWith("%")?Math.min(I,N)*parseFloat(ie)/100:parseFloat(ie)||0,W=Z(je.borderTopLeftRadius);le=W>=Math.min(I,N)/2-.5?null:W;let se=[W,Z(je.borderTopRightRadius),Z(je.borderBottomRightRadius),Z(je.borderBottomLeftRadius)];ce=le!==null&&se.some(ie=>Math.abs(ie-W)>.01)?se:null;let Te=O,$e=x.current==="none"?[]:[...M.children].filter(ie=>ie.hasAttribute("data-glass-drop"));O=$e.length>0,Ze=$e.length>1?$e.map(ie=>({x:ie.offsetLeft+M.clientLeft+ie.offsetWidth/2-I/2,y:ie.offsetTop+M.clientTop+ie.offsetHeight/2-N/2,r:ie.offsetWidth/2,el:ie})).sort((ie,lt)=>ie.x-lt.x).slice(0,4):[],et.length=0,en=Ze.length?Math.max(0,I/2-(Ze[0].x-Ze[0].r-Math.max(0,Ze[1].x-Ze[1].r-Ze[0].x-Ze[0].r))):0,O!==Te&&Q.wake();let Je=Q.resolveColor(mr(M.parentElement));if(z=[Je[0],Je[1],Je[2]],A){let ie=w.current.optics,lt=.2126*z[0]+.7152*z[1]+.0722*z[2],De=ie?.tintColor||getComputedStyle(M).getPropertyValue("--glass-tint").trim()||(lt>.5?"":ie?.dark?.tintColor??""),me=De?Q.resolveColor(De):null,Ue=me?[me[0],me[1],me[2]]:lt>.5?[1,1,1]:[0,0,0],Me=.2126*Ue[0]+.7152*Ue[1]+.0722*Ue[2]>.5?"light":"dark";M.dataset.glassTone!==Me&&(M.dataset.glassTone=Me),ee=Me==="dark",K=[Ue,Ue];let Ge=ee?{...ie,...ie?.dark}:ie,at=Ge?.borderColor&&(Ge.borderAlpha??0)>0?Q.resolveColor(Ge.borderColor):null;fe=at?[[at[0],at[1],at[2]],[at[0],at[1],at[2]]]:null,ke=at?Y((Ge?.borderAlpha??0)*at[3]):1;let Ve=(Ge?.outlineAlpha??0)>0?Q.resolveColor(Ge?.outlineColor||"#000000"):null;T=Ve?{color:[Ve[0],Ve[1],Ve[2]],alpha:Y((Ge?.outlineAlpha??0)*Ve[3])}:null,xe=1,qe=!0}else{let ie="glassReady"in M.dataset,lt=M.style.transition;M.style.transition="none",ie&&delete M.dataset.glassReady;let De=getComputedStyle(M),me=Q.resolveColor(De.backgroundColor),Ue=De.borderTopStyle==="solid"&&parseFloat(De.borderTopWidth)||0,Me=Q.resolveColor(De.borderTopColor),Ge=De.backgroundImage!=="none"||De.borderTopStyle!=="solid"&&De.borderTopStyle!=="none";ie&&(M.dataset.glassReady="",getComputedStyle(M).backgroundColor),M.style.transition=lt;let at=or(z,[me[0],me[1],me[2]],me[3]),Ve=Ue>0&&Me[3]>.02?or(at,[Me[0],Me[1],Me[2]],Me[3]):null;he=Ge||me[3]<.02&&!Ve;let nt=qe?or(K[0],K[1],xe):at,gn=qe&&fe?or(fe[0],fe[1],xe):Ve??at,bn=qe&&(nt.some((Tn,_n)=>Math.abs(Tn-at[_n])>.004)||!!fe!=!!Ve);K=[nt,at],fe=Ve?[gn,Ve]:null,xe=bn?0:1,qe=!0,bn&&Q.wake()}}if(I<2||N<2)return null;if(he)return yt&&(yt=!1,delete M.dataset.glassReady),null;let Kt=Y(H.x,-.12,1.15),Rt=Math.max(.5,ze.x),St=pt(1,Math.min(Zi,En()),Kt)/Rt,Ht=N*Qi/Rt,Bt=Ze.length>0,jt=O?Y(Xe.x,0,Bt?1.2:1.06):0,pn=Bt?en*jt:N*(1+Du)*jt,dn=Math.max(1,w.current.restHeight??N),tn=N/2*St+Ht*gt.x,Pn=(I/2-N/2)*St+Ht*pt(ue.x-gt.x,ue.x*.5,zn(0,.15,jt)),rn=Bt?Math.ceil((Ze[Ze.length-1].x-(I/2-en))*qn.overshoot)+2:0,Dn=Math.max(I/2*St+Ht*ue.x,!Bt&&jt>.001?Pn+tn:0),an=B.pulled?.sx??1,on=B.pulled?.sy??1,Xn=an===1&&on===1?0:Math.max(I,N)<=Et.smallUntil?Et.smallStretchMax:Et.stretchMax,Qe=f?Math.ceil(Wo(N)/4)+3:0,zt=w.current.optics,tr=(zt?.shadow??1)>0,In=(f?34:34*.6)*Math.max(.05,zt?.shadowSoftness??1)*1.5,nr=((f?22:22*.5)*Math.max(0,zt?.shadowOffset??1)*1.6+In)/Cr,Vn=tr&&(zt?.shadowSoftness??1)>1?Math.ceil(dn*In/Cr)+8:0,Kn=zt?.bendMode!=="bezel"?0:zt.bendDepth===void 0?Math.min(.3*Math.min(I,N),36):Y(zt.bendDepth)*Math.min(I,N)/2,rr=Kn>0?{depth:Kn,bend:(zt?.refraction??2)*.5*Kn,zoom:zt?.zoom,split:.2*Math.max(0,zt?.dispersion??.6),shine:zt?.rimShine}:void 0,u=rr&&rr.bend<0?Math.ceil(-rr.bend)+2:0,d=Math.max(8,Math.ceil(Dn*(1+Xn)-I/2+2),Qe,rn,Vn,u),C=Math.max(10,Math.ceil(tn*(1+Xn)-N/2+2),Qe,Math.ceil(Vn/3),u),E=Math.max(tr?Math.round(dn*Math.max(.8,nr+.08)+4)+(Vn?8:0):C,u),p=C+(h>0||v>0?($o-(Math.ceil(N)+C+E)%$o)%$o:0),R=h>0&&!S?(Uo-(Math.ceil(I)+2*d)%Uo)%Uo:0,L=`${d+I/2}px ${p+N/2}px`,X=an===1&&on===1?"":`${(1/an).toFixed(6)} ${(1/on).toFixed(6)}`;(X!==Mn||X&&L!==Vt)&&(D.style.transformOrigin=Vt=L,D.style.scale=Mn=X);let U=M.getBoundingClientRect(),te=Y(H.x),F=dn/Cr,Ce=pt(Cr*.42,62,te),ye=le===null?999:le*(tn/(N/2)),oe=ce?ce.map(je=>je*(tn/(N/2))):void 0,{tint:Ke,blur:Tt,optics:be}=w.current,Ot=Math.max(Y(be?.light??1,0,3),1e-4),Gt=N*.34*on*zn(0,.15,jt)*(1-zn(.8,1,jt)),Ct=Math.hypot(tn*on,pn*St*an/2)-tn*on,Dt=Bt?Ze.flatMap((je,Z)=>{let W=Math.min(We[Z]?.x??0,1+qn.overshoot),se=pt(qn.seed,1,zn(0,Math.min(1,qn.grown+Z*qn.grownStep),W)),Te=pt(pt(Ze[0].x,je.x,Y(qn.from)),je.x,W);if(At(Z,Te-je.x,se,Y(W)),W<=.001)return[];let $e=dn*qn.softness*zn(0,.15,W)*(1-zn(.8,1,W));return[{x:Te,y:je.y,r:je.r*se,k:$e*(1-.6*kt)}]}):void 0;return{left:-d-M.clientLeft,top:-p-M.clientTop,width:I+2*d+R,height:N+p+E,unit:F,cx:d+I/2,cy:p+N/2,hx:((I/2-pn/2)*St+Ht*ue.x)*an,hy:tn*on,radius:ye,corners:oe,bodyX:-pn/2*St*an,droplets:Dt,droplet:!Bt&&jt>.001?{x:Pn*an,r:tn*on,k:pt(Gt,Math.min(Gt,4*Ct),kt)}:void 0,bevel:(le===null?Ce:Math.min(Ce,ye/F*1.2))*Math.max(.05,be?.bevel??1),band:le===null||O?void 0:Ce*.35*Math.max(.05,be?.bendDepth??1),shadow:.12*pt(.55,1,te)*Math.max(0,be?.shadow??1)/Ot,shadowSoftness:34*pt(.6,1,te)*Math.max(.05,be?.shadowSoftness??1),shadowOffset:22*pt(.5,1,te)*Math.max(0,be?.shadowOffset??1),shadowFlush:be?.shadowFlush,strength:Ot,tune:be&&{rim:be.rim,rimWidth:be.rimWidth,fresnel:be.fresnel,inner:be.inner,reflection:be.reflection,caustic:be.caustic,mirror:be.mirror,bendCurve:be.bendCurve,bendDepth:be.bendDepth,saturation:be.saturation,frostEdge:be.frostEdge},color:or(K[0],K[1],xe),border:fe?or(fe[0],fe[1],xe):void 0,borderAlpha:A?ke:void 0,borderWidth:A?be?.borderWidth:void 0,outline:A&&T?{...T,width:Math.max(0,be?.outlineWidth??1)}:void 0,surface:z,edgeClear:.2,cursorLight:be?.cursorLight??!0,pointerLight:!0,reflection:A?{height:dn,live:o,paint:(je,Z)=>{let W=M.getBoundingClientRect(),se={left:W.left+(W.width-I)/2-d,top:W.top+(W.height-N)/2-p,width:I+2*d+R,height:N+p+E};La(je,(a?M.closest(a):null)??document.body,se,Z,{skip:Te=>Te===M||Te.hasAttribute("data-glass-skip")||!!i&&Te.matches(i),onStale:de})}}:void 0,refraction:A?{paint:je=>{je.translate(d,p);let Z=Yi(z),W=Z!==$.fill;$.fill=Z,je.fillStyle=Z,je.fillRect(-d,-p,I+2*d+R,N+p+E);let se=(a?M.closest(a):null)??document.body,Te=M.getBoundingClientRect(),$e=Te.left+(Te.width-I)/2,Je=Te.top+(Te.height-N)/2,ie=je.canvas,lt=`${ie.width}:${ie.height}:${Math.round($e*2)}:${Math.round(Je*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,De=performance.now();$.ctx||($.ctx=$.canvas.getContext("2d"));let me={left:$e-d,top:Je-p,right:$e+I+d,bottom:Je+N+E},Ue=$e-$.lx+scrollX-$.sx,Me=Je-$.ly+scrollY-$.sy,Ge=$.pinned.filter(Yt=>{let It=Yt.getBoundingClientRect();return It.width>0&&It.height>0&&It.right>me.left&&It.left<me.right&&It.bottom>me.top&&It.top<me.bottom}),at=scrollX===$.sx&&scrollY===$.sy?Ge.every(Yt=>$.painted.includes(Yt)):$.rigid&&!Ge.length&&!$.pins.some(Yt=>Yt.right>Ue-d&&Yt.left<Ue+I+d&&Yt.bottom>Me-p&&Yt.top<Me+N+E),Ve=!o&&at&&$.size===`${ie.width}:${ie.height}`&&Math.abs(Ue)<.05&&Math.abs(Me)<.05,nt=je.getTransform(),gn=lt!==$.key,bn=!o&&$.ex+$.ey>0&&at&&nt.a===$.a&&nt.d===$.d&&Ue-d>$.box.left-.05&&Me-p>$.box.top-.05&&Ue+I+d<$.box.right+.05&&Me+N+E<$.box.bottom+.05,Tn=$.scrolled;$.scrolled=!1,$.near!==B.near&&($.near=B.near,$.stale=!0);let _n=De-$.at>(o?12:120),jn=Ve&&Tn,nn=!!$.ctx&&($.stale||(bn?W:gn&&!Ve||_n&&!jn));if(clearTimeout($.timer),$.timer=0,$.ctx&&nn){$.stale=!1,$.key=lt,$.at=De,$.size=`${ie.width}:${ie.height}`,$.lx=$e,$.ly=Je,$.sx=scrollX,$.sy=scrollY;let Yt=o?0:h,It=o?0:v,mt=Math.round(Yt*nt.a),Bn=Math.round(It*nt.d);$.ex=mt,$.ey=Bn,$.a=nt.a,$.d=nt.d,$.e=nt.e,$.f=nt.f,$.box={left:-d-Yt,top:-p-It,right:I+d+Yt,bottom:N+E+It};let Mt={left:me.left-Yt,top:me.top-It,right:me.right+Yt,bottom:me.bottom+It};($.canvas.width!==ie.width+2*mt||$.canvas.height!==ie.height+2*Bn)&&($.canvas.width=ie.width+2*mt,$.canvas.height=ie.height+2*Bn);let ne=$.ctx;ne.setTransform(1,0,0,1,0,0),ne.clearRect(0,0,$.canvas.width,$.canvas.height),ne.setTransform(nt.a,nt.b,nt.c,nt.d,nt.e+mt,nt.f+Bn);let xt={pinned:[],touched:!1,loose:!1};Zn(ne,se,{origin:{left:$e,top:Je},region:Mt,pinnedIn:me,skip:ut=>ut===M||ut.hasAttribute("data-glass-skip")||!!B.near?.includes(ut)||!!i&&ut.matches(i),onStale:()=>{$.stale=!0,B.dirty=!0,Q.wake()},found:xt}),$.pinned=xt.pinned,$.rigid=!xt.loose,$.painted=[],$.pins=[];for(let ut of xt.touched?xt.pinned:[]){let ct=ut.getBoundingClientRect();ct.width>0&&ct.height>0&&ct.right>me.left&&ct.left<me.right&&ct.bottom>me.top&&ct.top<me.bottom&&($.painted.push(ut),$.pins.push({left:ct.left-$e,top:ct.top-Je,right:ct.right-$e,bottom:ct.bottom-Je}))}}je.save(),je.setTransform(1,0,0,1,0,0);let ot=bn&&!nn,Cn=ot?-Math.round($.ex+$.a*Ue+$.e-nt.e):-$.ex,Ln=ot?-Math.round($.ey+$.d*Me+$.f-nt.f):-$.ey;je.drawImage($.canvas,Cn,Ln),je.restore(),(ot?!Ve||!Tn&&De-$.at>Pa.after:jn&&_n&&!nn)&&Iu(Yt=>$.timer=Yt,()=>{$.stale=!0,B.repaint=!0,Q.wake()});let Fn=`${ie.width}:${ie.height}:${Cn}:${Ln}`,fn=Fn!==$.read;return $.read=Fn,ot&&fn&&(rl=De),nn||W||fn},refract:pt(44,37,te)*Math.max(0,be?.refraction??1),magnify:Math.max(0,be?.magnify??0),dispersion:Math.max(0,be?.dispersion??.12),blurCenter:Math.max(0,be?.clearBlur??.35),blurEdge:Math.max(0,be?.clearBlurEdge??2.2),frost:Y(ee?be?.dark?.tint??Ke:Ke),blur:Tt,blurMix:be?.frostMix,radial:be?.bendMode==="radial"?.065*Math.max(0,be?.refraction??1):void 0,bezel:rr}:void 0,screenX:U.left+U.width/2,screenY:U.top+U.height/2,scale:U.width/Math.max(I*an,.001)}},drawn:()=>{yt||(yt=!0,M.dataset.glassReady="")},lost:()=>{delete M.dataset.glassReady,B.grow=1}},Re=()=>M.matches(":disabled, [aria-disabled='true']"),de=()=>{B.dirty=!0,Q.wake()};G.current=de,V.current=()=>{!f||M.matches(":disabled")||(O&&x.current==="merged"&&Xe.x>=tl?Xt=!0:Ut(),de())},j.current=()=>{!f||M.matches(":disabled")||(Ye&&(ue.v+=Aa.x,gt.v+=Aa.y),it=Math.max(0,_.current??el),Q.light(B),de())},Ji.set(M,()=>{Q.light(B),de()});let Oe=()=>Ji.delete(M),_e=()=>{!f||Re()||(Ne=!0,Q.wake())},tt=()=>{Ne=!1,Q.wake()},pe=Pe=>{!f||Pe.pointerType!=="mouse"||Re()||(Ye=!0,de())},Se=()=>{Ne=!1,Ye=!1,de()},ge=(l?M.closest(l):null)??M;ge!==M&&(B.pressArea=ge),ge.addEventListener("pointerdown",_e),ge.addEventListener("pointerup",tt),ge.addEventListener("pointercancel",tt),ge.addEventListener("pointerenter",pe),ge.addEventListener("pointerleave",Se);let ft=new IntersectionObserver(([Pe])=>{B.visible=Pe.isIntersecting,de()});ft.observe(M);let Ft=new ResizeObserver(de);Ft.observe(M),M.addEventListener("glass-measure",de);let Rn=new MutationObserver(de);Rn.observe(M,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let un=Pe=>{let Kt=Pe.target instanceof Element?Pe.target:null;if(!Kt)$.scrolled=!0;else if(Kt.contains(M))$.stale=!0;else{let Rt=Kt.getBoundingClientRect(),St=D.getBoundingClientRect();if(!(Rt.right>St.left&&Rt.left<St.right&&Rt.bottom>St.top&&Rt.top<St.bottom))return}B.repaint=!0,Q.wake()};return A&&addEventListener("scroll",un,{passive:!0,capture:!0}),Q.add(B),()=>{Q.remove(B),clearTimeout($.timer),q.clearRect(0,0,D.width,D.height),ft.disconnect(),Ft.disconnect(),M.removeEventListener("glass-measure",de),Rn.disconnect(),removeEventListener("scroll",un,{capture:!0}),ge.removeEventListener("pointerdown",_e),ge.removeEventListener("pointerup",tt),ge.removeEventListener("pointercancel",tt),ge.removeEventListener("pointerenter",pe),ge.removeEventListener("pointerleave",Se),delete M.dataset.glassReady,delete M.dataset.glassTone,M.style.removeProperty("--glass-bend");for(let Pe of Ze)for(let Kt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Pe.el.style.removeProperty(Kt);D.style.scale="",G.current=null,j.current=null,V.current=null,Oe()}},[e,a,o,h,v,S,i,l,c,f,b]),(0,sn.jsxs)(sn.Fragment,{children:[(0,sn.jsx)(qo,{}),(0,sn.jsx)("canvas",{ref:P,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var Jn=require("react/jsx-runtime"),Ou={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},Gu={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function vr({children:e,material:t="clear",size:n="md",icon:r,iconPosition:a="end",tint:o,pull:s=!0,asChild:i=!1,tempo:l,className:c="",type:f="button",...m}){let g=i?`${ta.Children.only(e).props.className??""} ${c}`:c,y=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(g)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Ou[n]} ${Gu[t]}`,k=P=>(0,Jn.jsxs)(Jn.Fragment,{children:[(0,Jn.jsx)(Fa,{material:t,tint:o,pull:s}),r&&a==="start"&&(0,Jn.jsx)(ea,{children:r}),(0,Jn.jsx)(ea,{children:P}),r&&a==="end"&&(0,Jn.jsx)(ea,{children:r})]});if(i){let P=ta.Children.only(e);return(0,ta.cloneElement)(P,{...m,"data-glass-host":"","data-glass-tempo":l,className:`${y} ${P.props.className??""} ${c}`},k(P.props.children))}return(0,Jn.jsx)(Di,{"data-glass-host":"","data-glass-tempo":l,type:f,className:`${y} ${c}`,...m,children:k(e)})}var Ba=require("react"),$t="/plugins/dsh-muse-code",na;async function al(e){return na?na.request(e):(await fetch(e,{credentials:"same-origin",cache:"no-store"})).json()}function Wu(e,t,n){let r=(typeof t=="string"&&t!==""?t:"text").split(".");if(r.length>24||["itemId","revision","kind"].includes(r[0])||r.some(s=>["","__proto__","constructor","prototype"].includes(s)||/^\d+$/.test(s)&&Number(s)>=4096))return;let a=e;for(let s=0;s<r.length-1;s+=1){let i=r[s],l=/^\d+$/.test(r[s+1]),c=a[i];a[i]=Array.isArray(c)?c.slice():c!==null&&typeof c=="object"?{...c}:l?[]:{},a=a[i]}let o=r[r.length-1];if(/^\d+$/.test(o)){if(!Array.isArray(a))return;a[Number(o)]=String(a[Number(o)]??"")+n;return}a[o]=String(a[o]??"")+n}var ol=new Set(["reminderChild","hookRun","monitorFeed","scheduledFire","damagedRange"]),rt={snapshot:{enabled:!1,status:"off",session:null,items:[],approvals:[],questions:[],usage:null,lastTurn:null,lastError:null,budget:null},listeners:new Set,source:void 0,opening:!1,tabId:void 0,openPanel:()=>{},closePanel:()=>{},get(){return this.snapshot},subscribe(e){return this.listeners.add(e),this.connect(),()=>{this.listeners.delete(e)}},set(e){this.snapshot=e;for(let t of[...this.listeners])t(e)},patch(e){this.set({...this.snapshot,...e})},connect(){if(na||this.source!==void 0)return;let e=new EventSource($t+"/events");this.source=e,e.onerror=()=>this.patch({disconnected:!0}),e.onopen=()=>this.patch({disconnected:!1}),e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}this.apply(n)}},apply(e){let t=this.snapshot;if(e.type==="snapshot"){let n={...t,...e.snapshot};t.session?.sessionId!==n.session?.sessionId&&(n.historyError=null,n.historySaved=null);let r=t.enabled;this.set(n),n.enabled&&!r&&this.opening===!1&&this.openPanel();return}if(e.type==="history"){if(!t.session||e.sessionId!==t.session.sessionId)return;this.patch({historyAuto:e.auto??t.historyAuto,historySaved:e.saved??t.historySaved,historyError:e.error??null});return}if(e.type==="open-panel"){this.openPanel();return}if(e.type==="enabled"){let n=t.enabled;this.patch({enabled:e.enabled,lastError:e.enabled?null:t.lastError}),e.enabled&&!n&&this.openPanel(),e.enabled||this.closePanel();return}if(e.type==="status"){if(e.status==="off"){this.patch({status:"off",enabled:!1,session:null,historyAuto:!1,historyError:null,historySaved:null,items:[],usage:null,lastTurn:null,approvals:[],questions:[],lastError:e.error??null});return}this.patch({status:e.status,lastError:e.error??t.lastError});return}if(e.type==="usage"){this.patch({usage:e.usage});return}if(e.type==="budget"){this.patch({budget:e.budget});return}if(e.type==="turn"){let n=e.turn===null||e.turn===void 0?void 0:e.turn.terminal;this.patch({lastTurn:e.turn,lastError:n==="completed"||n?.status==="completed"?null:t.lastError});return}if(e.type==="item"){let n=t.items.slice(),r=n.findIndex(a=>a.itemId===e.item.itemId);r>=0?n[r]=e.item:(n.push(e.item),n.length>400&&n.shift()),this.patch({items:n});return}if(e.type==="delta"){let n=t.items.slice(),r=n.findIndex(o=>o.itemId===e.itemId);if(r<0)return;let a={...n[r]};Wu(a,e.field,e.delta),n[r]=a,this.patch({items:n});return}if(e.type==="approval"){let n=t.approvals.filter(r=>r.approvalId!==e.approval.approvalId);n.push(e.approval),this.patch({approvals:n});return}if(e.type==="approval-resolved"){this.patch({approvals:t.approvals.filter(n=>n.approvalId!==e.approvalId)});return}if(e.type==="question"){let n=t.questions.filter(r=>r.userInputId!==e.question.userInputId);n.push(e.question),this.patch({questions:n});return}e.type==="question-settled"&&this.patch({questions:t.questions.filter(n=>n.userInputId!==e.userInputId)})}};async function Lt(e,t){if(na){let a=await na.request(e,t??{});if(a?.ok!==!0)throw new Error(String(a?.error??"\u672C\u673A\u8BF7\u6C42\u5931\u8D25"));return a}let n=await fetch(e,{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json","x-muse-code":"1"},body:JSON.stringify(t??{})}),r=await n.json().catch(()=>({}));if(!n.ok||r?.ok!==!0)throw new Error(String(r?.error??`HTTP ${n.status}`));return r}function Gn(e){let t=Number(e);return Number.isFinite(t)?Math.abs(t)<.01&&t!==0?`$${t.toFixed(4)}`:`$${t.toFixed(2)}`:"$?"}function hr(){let[e,t]=(0,Ba.useState)(rt.get());return(0,Ba.useEffect)(()=>(t(rt.get()),rt.subscribe(t)),[]),e}var er=require("react");var yn=require("react"),Bl=require("react-dom");var hn={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},$u=120,Uu=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Hu=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,za=.19;function qu(e,t,n,r){let a=i=>i*e*Math.exp(-i/n)+t*Math.exp(-2*i/n);if(e*n/Math.E+t*Math.exp(-96/n)<za)return 0;if(a(r)>=za)return r;let o=Math.min(n,r);if(a(o)<za)return o;let s=r;for(let i=0;i<24;i++){let l=(o+s)/2;a(l)>=za?o=l:s=l}return s}var Lr;function il(){if(Lr!==void 0)return Lr;Lr=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),r=n.getContext("2d");if(!t||!r)return null;let a=(f,m)=>{let g=t.createShader(f);return g?(t.shaderSource(g,m),t.compileShader(g),g):null},o=a(t.VERTEX_SHADER,Uu),s=a(t.FRAGMENT_SHADER,Hu),i=t.createProgram();if(!o||!s||!i)return null;if(t.attachShader(i,o),t.attachShader(i,s),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS)){for(let f of[o,s])t.getShaderParameter(f,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(f));return null}t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let l=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(i,"uPage"),0);let c={};for(let f of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])c[f]=t.getUniformLocation(i,f);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{Nr?.end(),Lr=null}),Lr={canvas:e,gl:t,at:c,tex:null,tw:0,th:0,picture:n,ctx:r},Lr}var Nr=null;function Xu(e,t,n,r){if(!Vu())return null;let a=sr(),o=il();if(!a||!o)return null;let{canvas:s,gl:i,at:l,picture:c,ctx:f}=o,m=Math.max(120,t.span??hn.span),g=m*hn.reach,b=Math.max(0,Math.floor(e.x-g)),y=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-g)),k=Math.min(innerWidth,Math.ceil(e.x+g)),P=Math.min(innerHeight,Math.ceil(e.y+g)),x=k-b,h=P-y;if(x<8||h<8)return null;let v=Math.min(2,devicePixelRatio||1),S=Nr?.gather??0;Nr?.end();let w=T=>T.hasAttribute("data-glass-skip")||!!t.skip?.(T),G=!1,j=()=>{G=!1,f.setTransform(v,0,0,v,0,0),f.fillStyle=mr(document.body),f.fillRect(0,0,x,h),Zn(f,document.body,{origin:{left:b,top:y},region:{left:b,top:y,right:k,bottom:P},skip:w,onStale:()=>{G=!0}}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,c),i.generateMipmap(i.TEXTURE_2D)},_=()=>document.getAnimations().some(T=>{if(T.playState!=="running")return!1;let ee=T.effect?.target;if(!ee)return!1;for(let he=ee;he;he=he.parentElement)if(w(he))return!1;let xe=ee.getBoundingClientRect();return xe.width>0&&xe.height>0&&xe.right>b&&xe.left<k&&xe.bottom>y&&xe.top<P});c.width=Math.round(x*v),c.height=Math.round(h*v),s.width=c.width,s.height=c.height,s.style.left=`${b}px`,s.style.top=`${y}px`,s.style.width=`${x}px`,s.style.height=`${h}px`,i.viewport(0,0,s.width,s.height),i.activeTexture(i.TEXTURE0),!o.tex||o.tw!==c.width||o.th!==c.height?(o.tex&&i.deleteTexture(o.tex),o.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,o.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(c.width,c.height)))+1,i.RGBA8,c.width,c.height),o.tw=c.width,o.th=c.height):i.bindTexture(i.TEXTURE_2D,o.tex),j();let V=performance.now(),J=Y(m/600,.25,1),ae=.5*g/Math.sqrt(hn.tight);i.uniform2f(l.uRes,x,h),i.uniform1f(l.uDpr,v),i.uniform2f(l.uO,e.x-b,e.y-y),i.uniform1f(l.uSpan,m),i.uniform1f(l.uReach,g),i.uniform1f(l.uScale,J),i.uniform1f(l.uWidth,ae);let D=hn.pull,M=hn.falloff*m,q=(t.haze??hn.haze)*J;i.uniform2f(l.uLean,D,hn.falloff),i.uniform4f(l.uWave,t.haze??hn.haze,hn.crest,hn.trough,hn.wake),i.uniform1f(l.uSplit,hn.split);let Q=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,A="",I=()=>{let T=t.keep?.getBoundingClientRect(),ee=T?`${T.left},${T.top},${T.width},${T.height}`:"";!T||ee===A||(A=ee,i.uniform4f(l.uKeep,T.left+T.width/2-b,T.top+T.height/2-y,T.width/2,T.height/2),i.uniform1f(l.uKeepR,Math.min(T.width/2,T.height/2,Q)))};i.uniform4f(l.uKeep,0,0,0,0),i.uniform1f(l.uKeepR,0),I();let N=performance.now(),O=!1,le=()=>{},ce=()=>{O||(O=!0,le(),removeEventListener("scroll",z,{capture:!0}),removeEventListener("resize",ce),s.remove(),Nr===K&&(Nr=null))},z=()=>{r?.()||ce()},K={end:ce,gather:S};Nr=K;let fe=!0,ke=()=>{if(O)return!1;let T=performance.now();r?.()||(G?j():T-V>=$u&&(V=T,_()&&j())),t.keep?.isConnected&&!r?.()&&I();let ee=n(T-N,S,g);if(!ee)return ce(),!1;K.gather=ee.gather;let xe=ee.ring>0?g:qu(Math.abs(ee.gather)*D,Math.abs(ee.haze)*q,M,g);if(xe<=0)return fe||(fe=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;fe=!1,i.uniform1f(l.uGather,ee.gather),i.uniform1f(l.uHaze,ee.haze),i.uniform1f(l.uFront,ee.front),i.uniform1f(l.uRing,ee.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let he=Math.max(0,Math.floor((e.x-b-xe-1)*v)),qe=Math.min(s.width,Math.ceil((e.x-b+xe+1)*v)),Ne=Math.max(0,Math.floor((e.y-y-xe-1)*v)),Ye=Math.min(s.height,Math.ceil((e.y-y+xe+1)*v)),yt=qe-he<s.width||Ye-Ne<s.height;return yt&&(i.enable(i.SCISSOR_TEST),i.scissor(he,s.height-Ye,Math.max(0,qe-he),Math.max(0,Ye-Ne))),i.drawArrays(i.TRIANGLES,0,3),yt&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",z,{capture:!0,passive:!0}),addEventListener("resize",ce),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(s),le=a.drive(ke),{end:ce,canvas:s}}function Vu(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!sr()&&!!il()}var sl=2;function ll(e,t={}){let n=0,r=0,a=0,o=0,s=!1,i=Xu(e,t,(l,c,f)=>({gather:n,haze:r,front:a*f,ring:o}),()=>s);return i&&{lean:(l,c=l)=>{n=Y(l,0,sl),r=Y(c)},ripple:(l,c)=>{a=Y(l),o=Y(c,0,sl)},still:()=>{s=!0},end:i.end,canvas:i.canvas}}var cl={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function fl(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:cl.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:cl.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Vo(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function Ko(e,t,n,r){let a=(o,s,i)=>{let l=1-o;return 3*l*l*o*s+3*l*o*o*i+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let s=0,i=1;for(let l=0;l<24;l++){let c=(s+i)/2;a(c,e,n)<o?s=c:i=c}return a((s+i)/2,t,r)}}var ml=Ko(.22,1,.36,1),ra=[.22,1,.36,1],ul=ml;function Ku(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,a=e.easeY2??1;return t===.22&&n===1&&r===.36&&a===1?ml:((t!==ra[0]||n!==ra[1]||r!==ra[2]||a!==ra[3])&&(ra=[t,n,r,a],ul=Ko(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),a)),ul)}var dl=Ko(.42,0,.58,1),xn=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function jo(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Ar=60,ju=1.4,Yu=.22,Zu=.5,Qu=100,Ju=.45,ed=.2,td=.55;function hl(e,t,n,r,a,o,s){let i=Vo(a),l=Math.min(Math.max(e,0),1)*i,c=l-a.anticipation,f=xn(0,Math.max(a.anticipation,.001),l),m=Math.min(Math.max(c/a.travel,0),1),g=Ku(a)(m),b=a.type==="center",y=a.type==="horizontal",k=b?1:ju,P=t.x+t.w/2,x=t.y+t.h/2,h=Math.min(t.w,t.h)/2,v=y?t.h:t.w,S=b?0:Math.max(0,v/2-h),w=y?Math.PI/2:0,G=Math.cos(w),j=Math.sin(w),_=0;if(!b&&o){let ke=y?o.y-x:o.x-P;_=Math.min(Math.max(ke/Math.max(v/2,1),-1),1)}let V=_*v/2*a.orientation,J=_*a.orientation*Ju,ae=w+J,D=xn(0,.45,g),M=Math.cos(ae),q=Math.sin(ae),Q=0;for(let ke=0;ke<4;ke++){let T=(ke&1?n:0)-P-V*G,ee=(ke&2?r:0)-x-V*j;Q=Math.max(Q,Math.hypot((M*T+q*ee)*k,-q*T+M*ee))}let A=Q+(a.swell+Ar)*k,I=1-xn(ed,td,m),N=h+Math.max(a.launchGap,0),O=c<0?N+a.inhale*(1-f):N+(A+Qu-N)*g,le=Math.min(Zu*Math.max(a.gatherGlow,0),1),ce=h-a.rimSoftness,z=Q+(a.rimSoftness+a.swell)*k,K=s??jo(),fe=xn(0,.1,g);return K.ox=P+V*fe*G,K.oy=x+V*fe*j,K.tilt=w+J*fe,K.spine=S*(1-D),K.radius=O,K.moved=g,K.squash=1+(k-1)*xn(0,.5,g),K.time=l,K.energy=xn(0,.05,m)*I,K.swell=a.swell*xn(0,.3,g),K.width=n,K.height=r,K.gravity=a.pull*f*(1-xn(0,Yu,c)),K.glow=c<0?le*f:(le+(1-le)*xn(0,.07,m))*I,K.clearRadius=ce+(z-ce)*dl((c-a.linger)/Math.max(a.rimFade,.01)),K.hairClearRadius=ce+(z-ce)*dl((c-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),K.rim=a.rimStrength*xn(0,.1,m)*(1-xn(.9,1,l/i)),K.sparkle=xn(0,Math.max(a.anticipation,.001)*.35,l),K.flying=Math.max(c,0),K.launched=c>0,K.hasCleared=O>A,K.ring=b,K.sideways=y,K.hold=b?h:0,K}var wr=7,nd=new Float32Array(wr*3),Xo=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function pl(e,t,n,r,a){let o=Math.max(t/2-r,0),s=Math.max(n/2-r,0),i=4*(o+s+.5*Math.PI*r),l=nd;for(let c=0;c<wr;c++){let f=Xo(c,12.9898,1.3),m=Xo(c,78.233,4.1),g=Xo(c,39.425,2.7),b=i*(c+.35*f)/wr+e*(-22+44*m)*(1+2*a),y=i/wr*(.2+.25*g),k=(.25+.3*a)*Math.sin(e*(1.1+1.2*f)*(1+a)+c*2.4);l[c*3]=b,l[c*3+1]=y,l[c*3+2]=(.2+2.6*m)*(1+k)}return l}var rd=.22,ad=.3,Da=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function gl(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,a=s=>r*s%1,o=a(.5497004779);t.push({index:r,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*a(.6457513111)),size:e.particleSize*(.55+.45*o*o),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return t}function bl(e,t,n,r,a={x:0,y:0,a:0}){let o=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),s=e.brightness*(.7+.3*o),i=Math.min(Math.max(r.particleSpread,0),1),l=n.x+n.w/2,c=n.y+n.h/2;if(!t.launched){let v=t.time/e.hop+e.hopOffset,S=Math.floor(v),w=v-S,G=xn(0,.25,w)*(1-xn(.55,1,w)),j=1-xn(r.anticipation*.75,r.anticipation,t.time),_=t.sparkle*G*j*s*r.gatherDots;if(t.ring){let K=Da(e.index,S,1)*2*Math.PI,fe=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,T=fe+Math.max(r.particleReach-fe,0)*Da(e.index,S,2)-r.particleFlight*w*w;return a.x=l+Math.cos(K)*T,a.y=c+Math.sin(K)*T,a.a=_,a}let V=(t.sideways?n.h:n.w)/2,J=(t.sideways?n.w:n.h)/2,ae=(Da(e.index,S,1)*2-1)*(V+24),D=r.particleGap+r.particleFlight,M=D+Math.max(r.particleReach-D,0)*Da(e.index,S,2),q=Math.min(n.w,n.h)/2,Q=J+M,A=Math.min(Math.max(ae,-V+q),V-q),I=t.sideways?l+Q:l+ae,N=t.sideways?c+ae:c-Q,O=(t.sideways?l+J:l+A)-I,le=(t.sideways?c+A:c-J)-N,ce=Math.max(Math.hypot(O,le),1),z=r.particleFlight*w*w;return a.x=I+O/ce*z,a.y=N+le/ce*z,a.a=_,a}let m=(1-xn(e.life*.55,e.life,t.flying))*s,g=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let v=Math.min(n.w,n.h)/2,S=v+((t.radius-v)*e.pace+e.drift*t.flying)*i,w=Math.cos(e.heading),G=Math.sin(e.heading);return a.x=t.ox+w*S-G*g,a.y=t.oy+G*S+w*g,a.a=m,a}let b=Math.min(n.w,n.h)/2,y=1+rd*t.moved*e.pace*i,k=e.column*(t.sideways?n.h:n.w)/2*y+g,P=(b+(t.radius-b)*e.pace*i)*(1-ad*e.column*e.column)+e.drift*t.flying*i,x=Math.cos(t.tilt),h=Math.sin(t.tilt);return a.x=t.ox+x*k+h*P,a.y=t.oy+h*k-x*P,a.a=m,a}function Ia(e){let t=l=>{let c=l/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[n,r,a]=[t(e[0]),t(e[1]),t(e[2])],o=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*a),s=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*a),i=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*i,1.9779984951*o-2.428592205*s+.4505937099*i,.0259040371*o+.7827717662*s-.808675766*i]}var Yo=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,od=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,sd=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,id=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${wr}];
out vec4 outColor;

const float coverZone = ${Ar.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${wr}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,ld=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,cd=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;function vl(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function _a(e,t,n){let r=e.createProgram();if(e.attachShader(r,vl(e,e.VERTEX_SHADER,t)),e.attachShader(r,vl(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"link");let a=new Map;return{p:r,loc:s=>(a.has(s)||a.set(s,e.getUniformLocation(r,s)),a.get(s))}}var ud=["uC0","uC1","uC2","uR0","uR1","uR2"],xr=7;function wl(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var Oa=class{constructor(t,n={}){this.canvas=t;this.alpha=!!n.alpha;let r=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=_a(r,Yo,id),this.blur=_a(r,Yo,od),this.copy=_a(r,Yo,sd),this.dot=_a(r,ld,cd),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,n,r,a=!1){let o=this.gl,s=o.createTexture();return o.bindTexture(o.TEXTURE_2D,s),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),a&&o.generateMipmap(o.TEXTURE_2D),s}target(t,n){let r=this.gl,a=this.texture(t,n),o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a,0),{tex:a,fb:o,w:t,h:n}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let n=this.gl;n.useProgram(t.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(t,n,r,a,o){let s=this.gl,i=n/this.sizePt.w,l=a*i,c=Math.max(1,Math.round(l/5)),f=Math.max(1,Math.round(n/c)),m=Math.max(1,Math.round(r/c)),g=o;(!g||g.w!==f||g.h!==m)&&(this.drop(g),g=this.target(f,m));let b=this.scratch(f,m);s.viewport(0,0,f,m),s.bindFramebuffer(s.FRAMEBUFFER,g.fb),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t),s.useProgram(this.copy.p),s.uniform1i(this.copy.loc("uTex"),0),s.uniform1f(this.copy.loc("uLod"),Math.log2(c)),this.quadDraw(this.copy);let y=l/c;return s.useProgram(this.blur.p),s.uniform1i(this.blur.loc("uTex"),0),s.uniform1f(this.blur.loc("uSigma"),Math.max(y,.01)),s.bindFramebuffer(s.FRAMEBUFFER,b.fb),s.bindTexture(s.TEXTURE_2D,g.tex),s.uniform2f(this.blur.loc("uStep"),1/f,0),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,g.fb),s.bindTexture(s.TEXTURE_2D,b.tex),s.uniform2f(this.blur.loc("uStep"),0,1/m),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,null),g}scratches=new Map;scratch(t,n){let r=`${t}x${n}`,a=this.scratches.get(r);return a||(a=this.target(t,n),this.scratches.set(r,a)),a}setScreen(t,n,r,a,o="content"){if(!this.ok)return;let s=this.gl,{w:i,h:l}=wl(t);this.sizePt.w=n,this.sizePt.h=r;let c=this.screens[o];c&&(c.w!==i||c.h!==l)&&(this.dropScreen(c),c=null),c?(s.bindTexture(s.TEXTURE_2D,c.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)):c={sharp:this.texture(i,l,t,!0),near:null,far:null,w:i,h:l},c.near=this.blurred(c.sharp,c.w,c.h,xr,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(a,xr),c.far),this.screens[o]=c,this.farBlur=a}setSize(t,n){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(n,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,n,r,a){if(!this.ok)return;let o=this.screens[t];if(!o)return;let{w:s,h:i}=wl(n);if(r<0||a<0||r+s>o.w||a+i>o.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,o.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,r,a,l.RGBA,l.UNSIGNED_BYTE,n),l.generateMipmap(l.TEXTURE_2D)}reblur(t){if(!this.ok)return;let n=this.screens[t];n&&(n.near=this.blurred(n.sharp,n.w,n.h,xr,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,xr),n.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(t,xr),n.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,n,r,a,o={}){if(!this.ok)return;let s=this.screens.content;if(!s&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let i=o.same?s:this.screens.revealed??s,l=this.gl,c=this.canvas.width,f=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,c,f),l.disable(l.BLEND);let m=this.main;l.useProgram(m.p);let g=s?null:this.blankTexture();for(let S=0;S<6;S++){let w=S<3?s:i,G=w?S%3===0?w.sharp:S%3===1?w.near.tex:w.far.tex:g;l.activeTexture(l.TEXTURE0+S),l.bindTexture(l.TEXTURE_2D,G),l.uniform1i(m.loc(ud[S]),S)}l.uniform2f(m.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(m.loc("uPx"),c,f);let b=!!t;if(l.uniform1i(m.loc("uLive"),b?1:0),!t){l.uniform1i(m.loc("uRevealed"),0),this.quadDraw(m);return}let y=s?Math.min(Math.max(o.gain??1,0),1):0,k=t.energy*y,P=t.gravity*y,x=this.field;x[0]=t.ox,x[1]=t.oy,x[2]=t.spine,x[3]=t.radius,x[4]=t.squash,x[5]=t.time,x[6]=k,x[7]=t.swell,x[8]=t.width,x[9]=t.height,x[10]=P,x[11]=t.glow,x[12]=t.clearRadius,x[13]=t.rim,x[14]=t.tilt,x[15]=t.ring?1:0,x[16]=t.hold,x[17]=t.launched?1:0,x[18]=t.hairClearRadius,l.uniform1fv(m.loc("uF"),x);let h=k>0;l.uniform1i(m.loc("uContent"),t.hasCleared?0:1),l.uniform1i(m.loc("uRevealed"),t.launched?1:0),l.uniform1i(m.loc("uLens"),h||P>0?1:0),l.uniform1i(m.loc("uSame"),o.same||i===s?1:0),l.uniform1i(m.loc("uRound"),o.round?1:0),l.uniform1f(m.loc("uFloor"),Math.min(Math.max(o.floor??(this.alpha?0:1),0),1)),l.uniform1f(m.loc("uRelease"),Math.max(o.release??0,0)),l.uniform1f(m.loc("uAmplitude"),n.amplitude),l.uniform1f(m.loc("uLensWidth"),n.lensWidth),l.uniform1f(m.loc("uAberration"),n.aberration),l.uniform1f(m.loc("uBlur"),h?Math.max(n.blur,xr):0),l.uniform1f(m.loc("uBlurAhead"),n.blurAhead),l.uniform1f(m.loc("uBlurBehind"),n.blurBehind),l.uniform1f(m.loc("uNear"),xr);let v=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let S=0;S<v;S++)this.pal.set(Ia(n.palette.colors[S]),S*3);this.ahead.set(Ia(n.palette.ahead)),this.behind.set(Ia(n.palette.behind))}if(l.uniform3fv(m.loc("uPal"),this.pal),l.uniform1i(m.loc("uPalCount"),Math.max(v,1)),l.uniform3fv(m.loc("uAhead"),this.ahead),l.uniform3fv(m.loc("uBehind"),this.behind),l.uniform1f(m.loc("uLead"),n.lead),l.uniform1f(m.loc("uTail"),n.tail),l.uniform1f(m.loc("uStrength"),n.strength),l.uniform1f(m.loc("uRimWidth"),n.rimWidth),l.uniform1f(m.loc("uRimSoftness"),n.rimSoftness),l.uniform1f(m.loc("uCorner"),n.cornerRadius),l.uniform1f(m.loc("uUneven"),n.rimUnevenness),l.uniform1f(m.loc("uPulse"),n.rimPulse),l.uniform1f(m.loc("uHairW"),n.hairlineWidth),l.uniform1f(m.loc("uHairO"),n.hairlineOpacity),l.uniform1f(m.loc("uHairWhite"),n.hairlineWhite),l.uniform3fv(m.loc("uLumps"),r),this.quadDraw(m),a&&a.count>0){let S=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(S.p),l.uniform2f(S.loc("uSize"),this.sizePt.w,this.sizePt.h);let w=c/this.sizePt.w;l.uniform1f(S.loc("uScale"),w),l.uniform1f(S.loc("uPoint"),Math.ceil((n.particleSize+1)*w)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(l.bufferData(l.ARRAY_BUFFER,a.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=a.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,a.data,0,a.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,a.count),l.disable(l.BLEND)}}prime(t,n,r,a,o={}){if(!this.ok)return;let s=this.gl;s.enable(s.SCISSOR_TEST),s.scissor(0,0,1,1),this.render(t,n,r,a,o),s.disable(s.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(n.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};var dd=["top","bottom","left","right","center"],yl={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},fd=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,kl=200,Wa=["pointerdown","wheel","keydown"],md=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,hd=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,Pr;function pd(){if(Pr!==void 0)return Pr;Pr=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=(l,c)=>{let f=t.createShader(l);return f?(t.shaderSource(f,c),t.compileShader(f),f):null},r=n(t.VERTEX_SHADER,md),a=n(t.FRAGMENT_SHADER,hd),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(a)),null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])i[l]=t.getUniformLocation(o,l);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),Pr=void 0}),Sl(),Pr={canvas:e,gl:t,at:i,hue:Math.random()*.4,born:performance.now()},Pr}function Sl(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=fd,document.head.appendChild(e)}function $a(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let a=getComputedStyle(n),o=a.getPropertyValue("view-transition-name");o&&o!=="none"&&(n.setAttribute("data-sweep-unnamed",""),e.add(n)),r=a.display!=="none"}n=r?t.nextNode():gd(t)}}function gd(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function Ml(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}var aa,bd=393*852,vd=9e6,wd={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function xd(){if(aa!==void 0)return aa;aa=null;let e=document.createElement("canvas"),t=new Oa(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener("webglcontextlost",()=>{e.remove();for(let a of r.pictures)a.remove();aa=void 0}),Sl();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let o=a.sheet;o&&(o.insertRule("html[data-sweep]::view-transition-old(root) {}",0),o.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[o.cssRules[0],o.cssRules[1]])}catch{}return aa=r,r}var yd=e=>{let[t,n,r]=Rl(e);return[t*255,n*255,r*255]},Ga=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function kd(e,t){if(e){let[r,a,o,s]=[0,1,2,3].map(i=>yd(e[i%e.length]));return{colors:[a,o,r,s,a,Ga(o,s,.5),Ga(a,r,.5)],ahead:s,behind:r}}let n=r=>[0,1,2].map(a=>Y(t.a[a]+t.b[a]*Math.cos(2*Math.PI*(t.c[a]*r+t.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:Ga(n(.2),[255,255,255],.45),behind:Ga(n(.7),[0,0,0],.3)}}function Sd({point:e,keep:t,under:n,span:r,above:a,work:o,change:s,S:i,from:l,colors:c,taken:f,engine:m,w:g}){yr=!0;let b=t instanceof HTMLElement?t:null,y=b?.contains(document.activeElement)?document.activeElement:null;b&&(b.inert=!0);let k=()=>{!b||!b.inert||(b.inert=!1,y?.isConnected&&document.activeElement===document.body&&y.focus({preventScroll:!0}))},{canvas:P,renderer:x,pictures:h}=g,v=document.documentElement,S=innerWidth,w=innerHeight,G=f?.lean.canvas.isConnected?f:null,j=G?G.lean:Cl(e,r,t,a),_=G?.gather??0,V=G?.haze??0,J=Ll(t,e,i.sink,_),ae=()=>i.beat>0?Fr(i.beat):void 0,D=l==="center",M=D?"center":l==="left"||l==="right"?"horizontal":"vertical",q=l==="right",Q=l==="top",A=Y(Math.sqrt(S*w/bd),.6,2.2),I=S/A,N=w/A,O=fl(M),le=O;for(let[B,Re]of Object.entries({...wd,...i.wave}))typeof Re=="number"&&Number.isFinite(Re)&&(le[B]=Re);O.palette=kd(c,i.palette),O.cornerRadius=0,O.hairlineWidth/=Math.sqrt(A),O.particleSize/=Math.sqrt(A);let ce=Vo(O),z=gl(O),K={data:new Float32Array(z.length*3),count:0},fe=jo(),ke={x:0,y:0,a:0},T=D&&n?.isConnected?n.getBoundingClientRect():null,ee=q?S-e.x:e.x,xe=Q?w-e.y:e.y,he;if(D)he=T&&T.width>0?{x:T.left,y:T.top,w:T.width,h:T.height}:{x:ee-29*A,y:xe-29*A,w:58*A,h:58*A};else if(M==="horizontal"){let B=Math.min(w*.5,240*A);he={x:-20*A,y:xe-B/2,w:40*A,h:B}}else{let B=Math.min(S-48*A,345*A);he={x:ee-B/2,y:w-20*A,w:B,h:40*A}}let qe={x:he.x/A,y:he.y/A,w:he.w/A,h:he.h/A},Ne=Math.min(2,devicePixelRatio||1,Math.sqrt(vd/(S*w))),Ye=Math.max(1,Math.round(S*Ne)),yt=Math.max(1,Math.round(w*Ne)),$=B=>B.hasAttribute("data-glass-skip")||B===t,H=(B,Re)=>{let de=h[B];de.isConnected||document.body.appendChild(de),(de.width!==Ye||de.height!==yt)&&(de.width=Ye,de.height=yt);let Oe=de.getContext("2d");return Oe?(Oe.setTransform(q?-Ne:Ne,0,0,Q?-Ne:Ne,q?Ye:0,Q?yt:0),Oe.globalAlpha=1,Oe.fillStyle=mr(document.body),Oe.fillRect(0,0,S,w),Zn(Oe,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:S,bottom:w},skip:$}),x.setScreen(de,I,N,O.blur,Re),!0):!1};P.width=Ye,P.height=yt,P.style.width=`${S}px`,P.style.height=`${w}px`,P.style.transform=q||Q?`scale(${q?-1:1}, ${Q?-1:1})`:"",x.clear();let ue=(B=0,Re=0)=>{let de=fe.radius-Ar;if(de<=0)return"none";let Oe=[],_e=(Se,ge)=>Oe.push(`${(Se-B).toFixed(1)}px ${(ge-Re).toFixed(1)}px`);for(let[Se,ge]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])_e(Se*S,ge*w);let tt=Math.cos(fe.tilt),pe=Math.sin(fe.tilt);for(let Se=0;Se<=56;Se++){let ge=Se/56*Math.PI*2,ft=((Math.cos(ge)>=0?fe.spine:-fe.spine)+de*Math.cos(ge))/fe.squash,Ft=de*Math.sin(ge),Rn=(fe.ox+tt*ft-pe*Ft)*A,un=(fe.oy+pe*ft+tt*Ft)*A;_e(q?S-Rn:Rn,Q?w-un:un)}return`polygon(evenodd, ${Oe.join(", ")})`},gt=Ar+O.swell+12,ze="waiting",Xe=performance.now(),Ze=0,et=0,At=0,en=1,st={gather:_,haze:V},We=!1,kt=null,it=null,vt=new Set,Xt=()=>{for(let B of g.cut??[])B.style.clipPath=""},Ut=()=>{let B=!!kt&&!fe.hasCleared;kt?.skipTransition(),j?.end(),j=null,k(),B&&We&&(We=!1,H(1,"content"))},Fe=B=>{Ut(),B instanceof PointerEvent&&B.isPrimary&&B.button===0&&Tl(B)},wt=()=>{kt=null,it?.cancel(),it=null,Xt();for(let B of Wa)removeEventListener(B,Fe,!0);v.removeAttribute("data-sweep"),Ml(vt),t?.removeAttribute("data-sweep-kept"),ze==="run"&&Ut()},Pt=()=>{At=performance.now(),en=st.gather,ze="run"},Mn=B=>B.catch(()=>{}).then(()=>{Ut(),We=!1,H(0,"content"),requestAnimationFrame(Pt)}),Vt=()=>{ze="turn",j?.still(),H(0,"content"),document.body.appendChild(P),$a(vt),v.setAttribute("data-sweep",""),T&&t?.setAttribute("data-sweep-kept","");let B=Promise.resolve(),Re=!1,de=document.startViewTransition(async()=>{B=Promise.resolve().then(s),Re=!await Promise.race([B.then(()=>!0,()=>!0),Fr(kl).then(()=>!1)]),Re||(We=H(1,"revealed"),$a(vt))});kt=de,de.finished.catch(()=>{}).then(wt),de.ready.then(()=>{if(Re){de.skipTransition(),Mn(B);return}if(T)try{it=v.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),it.pause()}catch{}for(let Oe of Wa)addEventListener(Oe,Fe,{capture:!0,passive:!0});Pt()},()=>{Mn(B)})},An=()=>{j?.end(),j=null,J.end(),kt?.skipTransition(),Xt(),x.lost||x.clear(),P.remove(),yr=!1,k()};Promise.all([o,Fr(i.gather)]).then(ae).then(()=>{Ze=performance.now(),et=st.gather,ze="snap"},An);let En=T?Math.max(...[T.left,T.right].flatMap(B=>[T.top,T.bottom].map(Re=>Math.hypot(B-(T.left+T.width/2),Re-(T.top+T.height/2))))):0;return m.drive(()=>{if(!yr)return!1;let B=performance.now(),{gather:Re,haze:de}=st;if(ze==="waiting"||ze==="snap"){let Oe=Y((B-Xe)/(i.gather+i.beat));if(Re=_+Math.max(0,i.hold-_)*Wn(Oe)*Oe,de=V,ze==="snap"){let _e=Math.max(i.strike,et),tt=_e>0?i.snap*(1-et/_e):0,pe=tt>0?Y((B-Ze)/tt):1;if(Re=et+(_e-et)*El(pe),de=V+(1-V)*Wn(pe),pe>=1)return st={gather:Re,haze:de},j?.lean(Re,de),J.to(Re),Vt(),!0}}else if(ze==="run"){if(x.lost)return An(),!1;let Oe=B-At,_e=Y(Oe/(ce*1e3)),tt=Math.max(0,1-Oe/Math.max(1,i.letGo))**2;if(Re=en*tt,de=Math.min(1,en)*tt,_e>=1)return An(),!1;if(hl(_e,qe,I,N,O,null,fe),kt){if(fe.hasCleared)Ut();else if(g.cut){g.cut[0].style.clipPath=ue();let Se=j?.canvas.getBoundingClientRect();g.cut[1].style.clipPath=Se?ue(Se.left,Se.top):""}it&&(it.currentTime=Wn(Y((fe.radius*A-En-24)/(.3*w)))*1e3)}let pe=0;for(let Se of z)bl(Se,fe,qe,O,ke),!(ke.a<=.002)&&(K.data[pe*3]=ke.x,K.data[pe*3+1]=ke.y,K.data[pe*3+2]=Math.floor(Se.size*10)+Math.min(ke.a,.999),pe++);K.count=pe,x.setSize(I,N),x.setBlur(O.blur),x.render(fe,O,pl(_e*ce,I,N,0,O.rimPulse),K,{floor:0,gain:1,round:!0,same:!We,release:We?gt:0})}return st={gather:Re,haze:de},j?.lean(Re,de),J.to(Re),!0}),!0}var Wn=e=>e*e*(3-2*e),El=e=>1-(1-e)**3,Rl=e=>{let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Fr=e=>new Promise(t=>setTimeout(t,e));function Tl(e){let t=a=>{if(r(),a.target!==document.documentElement)return;let o=document.elementFromPoint(e.clientX,e.clientY);!(o instanceof HTMLElement)||o===document.documentElement||(a.stopImmediatePropagation(),o.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),o.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}function Md({zone:e,along:t,lag:n,center:r,sideways:a,far:o}){let l=n+e,c=Math.ceil((l+e+1.5*t)/4),f=c*4,m=document.createElement("canvas");m.width=a?c:96,m.height=a?96:c;let g=m.getContext("2d");if(!g)return null;let b=g.createImageData(m.width,m.height);for(let P=0;P<96;P++){let x=Y(((P+.5)/96-r)/.5,-1,1),h=l-n*x*x;for(let v=0;v<c;v++){let S=Y(((v+.5)*4-h+e)/(2*e)),w=o?c-1-v:v;b.data[(a?P*m.width+w:w*m.width+P)*4+3]=Math.round(255*S*S*(3-2*S))}}g.putImageData(b,0,0);let y=m.toDataURL("image/png"),k=new Image;return k.src=y,k.decode?.().catch(()=>{}),{url:y,length:f,crest:l,read:k}}var yr=!1,Ed=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Cl=(e,t,n,r)=>ll(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(a=>a===n)});function Ll(e,t,n,r){let a=n>0&&e instanceof HTMLElement?e:null;if(!a)return{to:i=>{},end:()=>{}};let o=a.getBoundingClientRect(),s={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${t.x-o.left}px ${t.y-o.top}px`,{to:i=>{a.style.transform=`scale(${(1/(1+n*hn.pull*Math.max(0,i-r))).toFixed(4)})`},end:()=>{a.style.transformOrigin=s.origin,a.style.transform=s.transform}}}var xl=null;function Nl({at:e,keep:t,under:n=t,span:r,above:a,tune:o,work:s,change:i,...l}){let c={...yl,...o},f=l.from??c.from,m=l.colors!==void 0?l.colors:c.colors,g=xl;xl=null;let b=Ed()&&!yr?sr():null,y=b&&c.look==="wave"?xd():null;if(b&&y)return Sd({point:e,keep:t,under:n,span:r,above:a,work:s,change:i,S:c,from:f,colors:m?.length?m:null,taken:g,engine:b,w:y});let k=b&&pd();if(!b||!k)return g?.lean.end(),!1;yr=!0;let P=t instanceof HTMLElement?t:null,x=P?.contains(document.activeElement)?document.activeElement:null;P&&(P.inert=!0);let{canvas:h,gl:v,at:S}=k,w=document.documentElement,G=innerWidth,j=innerHeight,_=Math.min(2,devicePixelRatio||1),V=g?.lean.canvas.isConnected?g:null,J=V?V.lean:Cl(e,r,t,a),ae=V?.gather??0,D=V?.haze??0,M=Ll(t,e,c.sink,ae),q=()=>c.beat>0?Fr(c.beat):void 0,Q=m?.length?m:null,A=f==="center",I=f==="left"||f==="right",N=f==="bottom"||f==="right",O=c.wake>0&&!!Q,le=Math.max(.2,c.linger),ce=O?le:Math.max(.2,Math.sqrt(4.6/c.tight)),z=Math.hypot(Math.max(e.x,G-e.x),Math.max(e.y,j-e.y))/j,K=A?{start:0,end:z+ce}:{start:-.2,end:1+ce+c.curve},fe=Y(I?e.y/j:e.x/G),ke=(B,Re)=>{let de=N?1-Re:Re;return I?[de*G,B*j]:[B*G,de*j]},T=(B,Re=0,de=0)=>{let Oe=K.start+(K.end-K.start)*B,_e=[],tt=(pe,Se)=>_e.push(`${(pe-Re).toFixed(1)}px ${(Se-de).toFixed(1)}px`);if(A){let pe=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[Se,ge]of pe)tt(Se*G,ge*j);for(let Se=0;Se<=48;Se++){let ge=Se/48*Math.PI*2;tt(e.x+Math.cos(ge)*Oe*j,e.y+Math.sin(ge)*Oe*j)}return`polygon(evenodd, ${_e.join(", ")})`}for(let pe=0;pe<=32;pe++){let Se=-.02+1.04*pe/32,ge=Y((Se-fe)/.5,-1,1);tt(...ke(Se,Oe-c.curve*ge*ge))}return tt(...ke(1.02,Oe+3)),tt(...ke(-.02,Oe+3)),`polygon(${_e.join(", ")})`},ee=I?G:j,xe=A?0:Math.max(0,c.soft)*.5*ee/Math.sqrt(c.tight),he=xe>0?Md({zone:xe,along:ee,lag:c.curve*ee,center:fe,sideways:I,far:N}):null,qe=((A?z:1+c.curve+xe/ee)-K.start)/(K.end-K.start);h.width=Math.round(G*_),h.height=Math.round(j*_),h.style.width=`${G}px`,h.style.height=`${j}px`,v.viewport(0,0,h.width,h.height),v.uniform2f(S.uRes,h.width,h.height),v.uniform1f(S.uTight,c.tight),v.uniform2f(S.uTravel,K.start,K.end),v.uniform1f(S.uHue,k.hue),v.uniform1f(S.uBrightness,w.getAttribute("data-theme")==="dark"?c.dim:c.brightness),v.uniform1f(S.uSwell,c.swell),v.uniform1f(S.uCurve,c.curve),v.uniform1f(S.uCenter,fe),v.uniform1f(S.uFrom,dd.indexOf(f)),v.uniform2f(S.uOrigin,e.x*_,e.y*_),v.uniform1f(S.uEdge,c.edge*_),v.uniform1f(S.uTones,c.tones),v.uniform1f(S.uWake,c.wake*_),v.uniform1f(S.uLine,Math.max(.5,c.line)*_),v.uniform1f(S.uDots,c.dots),v.uniform1f(S.uDpr,_),v.uniform1f(S.uLinger,le);let Ne=A&&n?n.getBoundingClientRect():null,Ye=()=>{let B=n?.isConnected?n.getBoundingClientRect():null;if(!n||!B||B.width<=0)return;let Re=Math.min(B.width/2,B.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);v.uniform4f(S.uUnder,(B.left+B.width/2)*_,(B.top+B.height/2)*_,B.width/2*_,B.height/2*_),v.uniform1f(S.uUnderR,Re*_)};v.uniform4f(S.uUnder,0,0,0,0),Ne&&Ye();let yt=Ne?Math.max(Math.hypot(Ne.left-e.x,Ne.top-e.y),Math.hypot(Ne.right-e.x,Ne.top-e.y),Math.hypot(Ne.left-e.x,Ne.bottom-e.y),Math.hypot(Ne.right-e.x,Ne.bottom-e.y)):0,$=[(yt+24)/(K.end*j),(yt+24)/(K.end*j)+.3/K.end].map(B=>Y(B,0,.98)),H=B=>1-Wn(Y((B-$[0])/Math.max(.001,$[1]-$[0])));if(v.uniform1f(S.uStops,Q?1:0),Q)for(let B=0;B<4;B++)v.uniform3f(S[`uC${B}`],...Rl(Q[B%Q.length]));let{a:ue,b:gt,c:ze,d:Xe}=c.palette;v.uniform3f(S.uPalA,ue[0],ue[1],ue[2]),v.uniform3f(S.uPalB,gt[0],gt[1],gt[2]),v.uniform3f(S.uPalC,ze[0],ze[1],ze[2]),v.uniform3f(S.uPalD,Xe[0],Xe[1],Xe[2]),v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT),document.body.appendChild(h);let Ze=c.hold>=c.strike,et="waiting",At=performance.now(),en=0,st=0,We=0,kt=1,it=1,vt={gather:ae,haze:D,progress:0,strength:0},Xt=null,Ut=[],Fe=new Set,wt=()=>{Xt?.skipTransition(),J?.end(),J=null},Pt=B=>{wt(),B instanceof PointerEvent&&B.isPrimary&&B.button===0&&Tl(B)},Mn=()=>{Xt=null;for(let B of Ut)B.cancel();Ut=[];for(let B of Wa)removeEventListener(B,Pt,!0);w.removeAttribute("data-sweep"),Ml(Fe),t?.removeAttribute("data-sweep-kept"),et==="run"&&wt()},Vt=()=>{We=performance.now(),kt=vt.strength,it=vt.gather,et="run"},An=()=>{et="turn",J?.still(),$a(Fe),w.setAttribute("data-sweep",""),Ne&&t?.setAttribute("data-sweep-kept","");let B=Promise.resolve(),Re=!1,de=document.startViewTransition(async()=>{B=Promise.resolve().then(i),Re=!await Promise.race([B.then(()=>!0,()=>!0),Fr(kl).then(()=>!1)]),Re||$a(Fe)});Xt=de,de.finished.catch(()=>{}).then(Mn),de.ready.then(()=>{if(Re){de.skipTransition(),B.catch(()=>{}).then(()=>{wt(),requestAnimationFrame(Vt)});return}let Oe=(Se,ge=0,ft=0)=>{try{let Ft=w.animate({clipPath:[T(0,ge,ft),T(1,ge,ft)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Se});Ft.pause(),Ut.push(Ft)}catch{}},_e=(Se,ge=0,ft=0)=>{if(!he)return!1;try{let Ft=Kt=>{let Rt=(K.start+(K.end-K.start)*Kt)*ee-he.crest,St=N?ee-Rt-he.length:Rt;return I?`${(St-ge).toFixed(1)}px ${-ft}px`:`${-ge}px ${(St-ft).toFixed(1)}px`},Rn=I?`${he.length}px ${j}px`:`${G}px ${he.length}px`,un=`url("${he.url}")`,Pe=w.animate({maskImage:[un,un],maskSize:[Rn,Rn],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Ft(0),Ft(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Se});return Pe.pause(),Ut.push(Pe),!0}catch{return!1}},tt=(Se,ge=0,ft=0)=>{_e(Se,ge,ft)||Oe(Se,ge,ft)};tt("::view-transition-old(root)");let pe=J?.canvas.getBoundingClientRect();if(pe&&tt("::view-transition-new(sweep-lean)",pe.left,pe.top),Ne)try{let Se=w.animate({opacity:[1,1,0,0],offset:[0,$[0],$[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});Se.pause(),Ut.push(Se)}catch{}for(let Se of Wa)addEventListener(Se,Pt,{capture:!0,passive:!0});Vt()},()=>B.catch(()=>{}).then(()=>{wt(),Vt()}))},En=()=>{J?.end(),J=null,M.end(),Xt?.skipTransition(),h.remove(),yr=!1,P&&(P.inert=!1,x?.isConnected&&document.activeElement===document.body&&x.focus({preventScroll:!0}))};return Promise.all([s,Fr(c.gather)]).then(q).then(()=>{en=performance.now(),st=vt.gather,et="snap"},En),b.drive(()=>{if(!yr)return!1;let B=performance.now(),{gather:Re,haze:de,progress:Oe,strength:_e}=vt,tt={along:0,ring:0};if(et==="waiting"||et==="snap"){let pe=Y((B-At)/(c.gather+c.beat));if(Re=ae+Math.max(0,c.hold-ae)*Wn(pe)*pe,de=Ze?Math.max(D,Math.min(1,Re)):D,_e=(Ze?1:.55)*Wn(pe),Oe=c.peek*Wn(pe),et==="snap"){let Se=Math.max(c.strike,st),ge=Se>0?c.snap*(1-st/Se):0,ft=ge>0?Y((B-en)/ge):1;Re=st+(Se-st)*El(ft),de=D+(1-D)*Wn(ft),_e=Math.max(_e,Wn(ft)),ft>=1&&An()}}else if(et==="run"){let pe=B-We,Se=Y(pe/c.run),ge=Math.max(0,1-pe/c.release)**2;Re=it*ge,de=Math.min(1,it)*ge;let ft=c.rippleRun>0?Y(pe/c.rippleRun):1;tt={along:hn.peek+(1-hn.peek)*(1-(1-ft)**2.4),ring:c.ripple*(1-ft)**1.2*Wn(Y(pe/c.ramp))},Oe=c.peek+(1-c.peek)*(1-(1-Se)**2.4),_e=(O?1-Wn(Y((Se-.7)/.3)):(1-Se)**1.2)*(kt+(1-kt)*Wn(Y(pe/c.ramp)));for(let Ft of Ut)Ft.currentTime=Y(Oe)*1e3;if(Xt&&Oe>=qe&&wt(),Se>=1)return En(),!1}return vt={gather:Re,haze:de,progress:Oe,strength:_e},J?.lean(Re,de),M.to(Re),J?.ripple(tt.along,tt.ring),v.uniform1f(S.uTime,(B-k.born)/1e3),v.uniform1f(S.uProgress,Oe),v.uniform1f(S.uAlpha,Y(_e*c.alpha,0,1.5)),v.uniform1f(S.uUnderA,et==="run"?H(Oe):1),v.uniform1f(S.uDusk,Y(c.dusk)*Y(Re)),Ne&&Ye(),v.clear(v.COLOR_BUFFER_BIT),v.drawArrays(v.TRIANGLE_STRIP,0,4),!0}),!0}function Al(e,t=yl.from){let n=e.getBoundingClientRect(),r=t==="center"&&e.matches('[role="slider"]'),a={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},o=0;for(let f of document.querySelectorAll("[data-sweep-above]"))o=Math.max(o,f.getBoundingClientRect().bottom);let s=o<a.y?o:0,i=t==="top"?{x:a.x,y:s}:t==="bottom"?{x:a.x,y:innerHeight}:t==="left"?{x:0,y:a.y}:t==="right"?{x:innerWidth,y:a.y}:a,l=t==="center"&&o<a.y?(a.y-o)/hn.reach:1/0,c=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:i,keep:e.closest("[data-sweep-keep]")??e,under:c,span:Math.min(innerWidth,innerHeight,l),above:s,from:t}}var Nt=require("react/jsx-runtime"),Rd={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},Td=3,Cd={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},Pl={duration:.25,gap:.01},Ld=.25,Nd=.54,Ad=.6,Pd=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,Ua=e=>`linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,Fd={maskImage:`${Ua("to right")},${Ua("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${Ua("to right")},${Ua("to bottom")}`,WebkitMaskComposite:"source-in"},Fl={scale:"var(--glass-bend, 1)"},Zo="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",Qo={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},Bd=()=>(0,Nt.jsxs)("svg",{...Qo,strokeWidth:"2",children:[(0,Nt.jsx)("path",{d:"M4 12h14"}),(0,Nt.jsx)("path",{d:"m11 5 7 7-7 7"})]}),zd=()=>(0,Nt.jsx)("svg",{...Qo,strokeWidth:"2.5","data-glass-spin":"",children:(0,Nt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),Dd=()=>(0,Nt.jsx)("svg",{...Qo,strokeWidth:"2.5",children:(0,Nt.jsx)("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function zl({children:e,onAction:t,onActionError:n,pendingLabel:r,successLabel:a,errorLabel:o,resetAfter:s=0,resetKey:i,icon:l,sweep:c=!1,material:f="clear",size:m="md",tint:g,disabled:b=!1,className:y="",type:k="button",...P}){let x=Rd[m],[h,v]=(0,yn.useState)("idle"),[S,w]=(0,yn.useState)(!1),[G,j]=(0,yn.useState)(!1),[_,V]=(0,yn.useState)(),[J,ae]=(0,yn.useState)(0),D=(0,yn.useRef)(null),M=(0,yn.useRef)(!0),q=h==="pending"?r??e:h==="success"?a??e:S?o??e:e;(0,yn.useEffect)(()=>{let z=D.current;if(!z)return;let K=new ResizeObserver(()=>V(z.offsetWidth));return K.observe(z),()=>K.disconnect()},[]),(0,yn.useEffect)(()=>(M.current=!0,()=>{M.current=!1}),[]),(0,yn.useEffect)(()=>{if(h!=="success"||!s)return;let z=setTimeout(()=>v("idle"),s);return()=>clearTimeout(z)},[h,s]);let Q=(0,yn.useRef)(0),A=(0,yn.useRef)(i);(0,yn.useEffect)(()=>{Object.is(A.current,i)||(A.current=i,Q.current++,v("idle"),w(!1))},[i]);let I=z=>{if(h!=="idle"||b)return;let K=++Q.current,fe=()=>M.current&&K===Q.current;j(!0),w(!1),v("pending");let ke=new Promise(Ne=>Ne(t())),T=()=>{fe()&&(v("success"),ae(Ne=>Ne+1))},ee=Ne=>{fe()&&(v("idle"),w(!0)),n?.(Ne)},xe=c===!0?{}:c||null;if(!xe)return void ke.then(T,ee);let he=()=>{let Ne;return(0,Bl.flushSync)(()=>{T(),Ne=xe.change?.()}),Ne},qe=Al(z,xe.from);f==="clear"&&(qe.under=null),Nl({...qe,colors:xe.colors,tune:xe.tune,work:ke,change:he})?ke.catch(ee):ke.then(he,ee)},N=G?{"data-glass-in":""}:{},O=typeof q=="string",le=G?O?Pl.duration+Pl.gap*Math.max(0,Array.from(q).length-1):Ld:0,ce=Math.max(le,G?Nd:0)+Ad;return(0,Nt.jsxs)("button",{type:k,"data-glass-host":"","data-glass-tempo":"quick","data-state":h,"aria-busy":h==="pending","aria-disabled":h!=="idle"||void 0,disabled:b,onClick:z=>I(z.currentTarget),style:{paddingRight:x.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${x.host} ${Cd[f]} ${y}`,...P,children:[(0,Nt.jsx)(Fa,{material:f,tint:g,droplet:h==="idle"?"apart":"merged",pulse:J,pulseHold:ce}),(0,Nt.jsx)("style",{href:"liquid-glass-letters",precedence:"default",children:Pd}),(0,Nt.jsxs)("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${Zo}`,style:{width:_,...Fd,...Fl},children:[(0,Nt.jsx)("span",{ref:D,className:"invisible absolute",children:q}),O?(0,Nt.jsx)("span",{children:Array.from(q,(z,K)=>(0,Nt.jsx)("span",{...G?{"data-glass-letter":""}:{},style:{"--glass-c":K},children:z},K))},h):(0,Nt.jsx)("span",{...N,children:q},h)]}),(0,Nt.jsx)("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${Zo}`,style:{width:h==="idle"?x.apart-x.merged:0}}),h==="idle"&&(0,Nt.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:x.cap}}),(0,Nt.jsx)("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${Zo} ${x.drop}`,style:{...Fl,translate:h==="idle"?void 0:`${-Td}px`},children:(0,Nt.jsx)("span",{className:"flex",...N,children:h==="pending"?(0,Nt.jsx)(zd,{}):h==="success"?(0,Nt.jsx)(Dd,{}):l??(0,Nt.jsx)(Bd,{})},h)}),(0,Nt.jsx)("span",{className:"sr-only",children:e}),(0,Nt.jsx)("span",{role:"status",className:"sr-only",children:h==="pending"?r??"":h==="success"?a??"":S?o??"":""})]})}var kn=require("react");var ht=require("react/jsx-runtime"),ns=80,Ha={speed:.6,from:.5,window:80},qa=ns*1.35/120,Dl=.12,Id=.2,_d=.12,Od={omega:17,zeta:.8},Gd=.2,Wd=.74,$d=.043,Ud=1.35,Hd=.8,qd={omega:24,zeta:.32},Xd=.78,Jo=16,Vd=.75,Kd=1.15,jd=.2,Yd=.6,Zd="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",Qd=.8,Jd=6,Xa="inset(8px 0 round 999px)",ef=.9,tf=4200,oa={seconds:2,spread:2,reach:75},nf=e=>{let t=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*oa.spread*e}px 100% no-repeat`;return{mask:t,WebkitMask:t}},rf=.6,af={omega:18,zeta:1},es={omega:40,zeta:1},of={omega:20,zeta:1},sf={omega:30,zeta:1},Il=.25,_l=4,lf=.75,cf=.09,Ol=.12,uf=29,df=18.7,ff=.99,mf={omega:13.4,zeta:1},hf={omega:22,zeta:.75},pf={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},rs={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},gf=[9.5,5.5,16,12,9.5,18.5],bf=[4.5,12.75,10.5,18.75,19.5,5.25],ts=e=>{let t=gf.map((n,r)=>+pt(n,bf[r],e).toFixed(2));return`M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`},vf=()=>(0,ht.jsx)("svg",{...rs,strokeWidth:"2.5","data-glass-spin":"",children:(0,ht.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function Va({children:e,onConfirm:t,onConfirmError:n,pendingLabel:r,successLabel:a,errorLabel:o,threshold:s=.9,resetAfter:i=0,hint:l=!0,shimmer:c=!0,icon:f,size:m="md",fillClassName:g="bg-[#3291FF] text-white",fill:b=!0,mirror:y=!1,disabled:k=!1,className:P=""}){let x=pf[m],[h,v]=(0,kn.useState)("idle"),[S,w]=(0,kn.useState)(!1),[G,j]=(0,kn.useState)(!1),_=(0,kn.useRef)(null),V=(0,kn.useRef)(null),J=(0,kn.useRef)(null),ae=(0,kn.useRef)(!0),D=(0,kn.useRef)(""),M=z=>{v("idle"),w(z),J.current?.unlock()},q=async()=>{j(!0),w(!1),v("pending");try{await t(),ae.current&&v("success")}catch(z){ae.current&&M(!0),n?.(z)}},Q=S?o??e:e,A=c&&!S&&!k,I=(0,kn.useRef)({run:q,threshold:s,hint:l,disabled:k,state:h,fill:b,mirror:y,shimmers:A});I.current={run:q,threshold:s,hint:l,disabled:k,state:h,fill:b,mirror:y,shimmers:A},(0,kn.useEffect)(()=>(ae.current=!0,()=>{ae.current=!1}),[]),(0,kn.useEffect)(()=>J.current?.wake(),[h,A]),(0,kn.useEffect)(()=>{if(h!=="success"||!i)return;let z=setTimeout(()=>M(!1),i);return()=>clearTimeout(z)},[h,i]),(0,kn.useEffect)(()=>{let z=_.current,K=V.current,fe=K?.getContext("2d");if(!z||!K||!fe)return;let ke=Z=>z.querySelector(`[data-glass-slide="${Z}"]`),T=ke("track"),ee=ke("bed"),xe=ke("label"),he=ke("fill"),qe=ke("copy"),Ne=ke("status"),Ye=ke("thumb"),yt=ke("disc"),$=ke("done"),H=ke("mark"),ue=ke("glyph"),gt=ke("spinner"),ze=ke("check");if(!T||!ee||!xe||!he||!qe||!Ne||!Ye||!yt||!$||!H||!gt||!ze)return;let Xe=H.querySelector('[data-glass-slide="ink"]'),Ze=ze.querySelector("path"),et=sr(),At=window.matchMedia("(prefers-reduced-motion: reduce)"),en=0,st=0,We=0,kt=0,it=1,vt=[1,1,1],Xt=[.2,.57,1],Ut=[1,1,1],Fe="none",wt=I.current.state!=="idle",Pt=wt,Mn=!1,Vt=0,An=0,En=-1,B=[],Re=0,de=0,Oe=!1,_e=!1,tt="",pe={x:0,v:0},Se={x:0,v:0},ge=1,ft=1,Ft=0,Rn={x:0,v:0},un=8,Pe=8,Kt=!1,Rt="",St=!1,Ht=!1,Bt={x:0,v:0},jt={x:wt?1:0,v:0},pn={x:0,v:0},dn={x:0,v:0},tn={x:0,v:0},Pn={x:0,v:0},rn={x:0,v:0},Dn={x:0,v:0},an=I.current.state==="success",on="",Xn=!1,Qe=!1,zt=[],tr=()=>{let Z=ke("band"),W=Z?.firstElementChild,se=!!Z&&!!W&&I.current.shimmers&&F.visible&&!Xn&&!At.matches;if(se===Qe||(Qe=se,zt.forEach(ie=>ie.cancel()),zt=[],!se||!Z||!W))return;let Te=`translateX(${oa.reach}%)`,$e=`translateX(${-oa.reach}%)`,Je={duration:oa.seconds*1e3,iterations:1/0};zt=[Z.animate({transform:[$e,Te]},Je),W.animate({transform:[Te,$e]},Je)]},In=null,nr=null,Vn="",Kn=()=>{Vn=""},rr=(Z,W)=>{let se=Qe?ke("band"):null,Te=se?.firstElementChild;if(!se||!Te)return;let $e=Te.getBoundingClientRect(),Je=se.getBoundingClientRect(),ie=Math.ceil($e.width),lt=Math.ceil($e.height),De=(In??=document.createElement("canvas")).getContext("2d"),me=(nr??=document.createElement("canvas")).getContext("2d");if(!De||!me||!ie||!lt)return;let Ue=Math.min(2,window.devicePixelRatio||1);In.width=Math.ceil(ie*Ue),In.height=Math.ceil(lt*Ue);let Me=getComputedStyle(Te),Ge=`${ie}|${lt}|${Ue}|${Te.textContent}|${Me.color}|${Me.font}|${Me.letterSpacing}|${Me.textTransform}|${Me.direction}|${document.documentElement.lang}`;Ge!==Vn&&(Vn=Ge,nr.width=In.width,nr.height=In.height,me.setTransform(Ue,0,0,Ue,0,0),Zn(me,Te,{origin:$e})),De.drawImage(nr,0,0),De.setTransform(Ue,0,0,Ue,0,0);let at=Je.left+Je.width/2-$e.left,Ve=oa.spread*(Te.textContent??"").length,nt=De.createLinearGradient(at-Ve,0,at+Ve,0);if(nt.addColorStop(0,"rgba(0,0,0,0)"),nt.addColorStop(.5,"#000"),nt.addColorStop(1,"rgba(0,0,0,0)"),De.globalCompositeOperation="destination-in",De.fillStyle=nt,De.fillRect(0,0,ie,lt),Z.save(),Rt!=="hidden"){let gn=he.getBoundingClientRect().right-W.left;Z.beginPath(),Z.rect(gn,-1e4,2e4,2e4),Z.clip()}Z.globalAlpha=Number(xe.style.opacity||1),Z.drawImage(In,$e.left-W.left,$e.top-W.top,ie,lt),Z.restore()},u=()=>{if(en=z.offsetWidth,st=z.offsetHeight,We=Ye.offsetWidth,kt=(st-We)/2,it=Math.max(1,en-st),un=Math.max(0,-ee.offsetTop),Pe=Math.max(0,kt-he.offsetTop),z.style.setProperty("--glass-slide-ink",getComputedStyle(he).color),qe.style.width=`${en-st}px`,Pt&&Fe==="none"&&(pe.x=Se.x=it),et){let Z=et.resolveColor(getComputedStyle(yt).backgroundColor);vt=[Z[0],Z[1],Z[2]];let W=et.resolveColor(getComputedStyle($).backgroundColor);Xt=[W[0],W[1],W[2]];let se=et.resolveColor(mr(z.parentElement));Ut=[se[0],se[1],se[2]]}},d=()=>{let Z=Y(pe.x/it),W=Y(jt.x),se=W*it,Te=We/2,$e=Fe==="drag"?0:Math.max(0,-pe.x),Je=Math.min(jd,Kd*$e/We),ie=Math.max(pe.x,-(kt+Te*Je));Ft=ie;let lt=Math.min(0,Ft+Te*Je),De=Math.max(0,Se.x-se-lt),me=Math.max(0,Ft-se-lt),Ue=me-De,Me=12*Z,Ge=Y(Math.abs(pe.v)/(22*We)),at=Math.min(Jo,Vd*Math.min(kt,Math.max(0,-ie))),Ve=Math.min(Jo,Xd*Math.max(0,ie-it));ge=(1+Id*Ge)*(1-Je)*(1+Ol*rn.x),ft=(1-_d*Ge)*(1+Yd*Je)*(1+Ol*Dn.x),yt.style.scale=Math.abs(ge-1)>.004||Math.abs(ft-1)>.004?`${ge.toFixed(3)} ${ft.toFixed(3)}`:"";let nt=String(+((1-.7*Z)*(1-zn(0,1/3,W))).toFixed(3)),gn=Math.max(0,Rn.x)*$d*st*(1+Hd*Ge),bn=Ud*We/2;Ye.style.translate=`${Ft.toFixed(2)}px`,T.style.left=`${(se-at).toFixed(2)}px`,T.style.right=`${(-Ve).toFixed(2)}px`,he.style.translate=`${(se+lt).toFixed(2)}px`,he.style.width=`${(Math.max(De,me)+We).toFixed(2)}px`;let Tn=gn*Qd;if(Ue>.5||Tn>.02){let mt=De+Te,Bn=me+Te,Mt=Yn=>Tn*Math.exp(-(((Yn-Bn)/bn)**2)),ne=Math.max(1,Math.round((mt-Te)/6)),xt="",ut="";for(let Yn=0;Yn<=ne;Yn++){let ir=Te+(mt-Te)*Yn/ne,_r=Mt(ir);xt+=`L${ir.toFixed(1)} ${(Pe-_r).toFixed(2)}`,ut=`L${ir.toFixed(1)} ${(Pe+We+_r).toFixed(2)}${ut}`}let ct=mt,Nn="",Zt="";if(Ue>.5){let Yn=Math.min(Gd*Ue,Wd*Te),ir=(mt+Ue/2).toFixed(1),_r=(Pe+Yn).toFixed(2),fs=(Pe+We-Yn).toFixed(2);Nn=`C${ir} ${_r} ${ir} ${_r} ${Bn.toFixed(1)} ${(Pe-Mt(Bn)).toFixed(2)}`,Zt=`C${ir} ${fs} ${ir} ${fs} ${mt.toFixed(1)} ${(Pe+We+Mt(mt)).toFixed(2)}`,ct=Bn}let vn=Mt(Te),Sr=Mt(ct),Ir=Yn=>`A${Te} ${(Te+Yn).toFixed(2)} 0 0 1 `;he.style.clipPath=`path('M${Te} ${(Pe-vn).toFixed(2)}${xt}${Nn}${Ir(Sr)}${ct.toFixed(1)} ${(Pe+We+Sr).toFixed(2)}${Zt}${ut}${Ir(vn)}${Te} ${(Pe-vn).toFixed(2)}Z')`,Kt=!0}else Kt&&(he.style.clipPath=Xa,Kt=!1);let _n=Math.max(De,me)-.5,jn=I.current.fill?pt(_e?Y(Bt.x):0,1,Y(_n/Jd)):0,nn=jn<.01?"hidden":jn>.99?"":String(+jn.toFixed(3));nn!==Rt&&(Rt=nn,he.style.visibility=nn==="hidden"?"hidden":"",he.style.opacity=nn==="hidden"?"":nn);let ot=en-se+at+Ve;if(gn>.02&&ot-st>1){let mt=st/2,Bn=kt+Ft+We/2-se+at,Mt=vn=>gn*Math.exp(-(((vn-Bn)/bn)**2)),ne=Math.max(2,Math.round((ot-st)/6)),xt="",ut="";for(let vn=0;vn<=ne;vn++){let Sr=mt+(ot-st)*vn/ne,Ir=Mt(Sr);xt+=`L${Sr.toFixed(1)} ${(un-Ir).toFixed(2)}`,ut=`L${Sr.toFixed(1)} ${(un+st+Ir).toFixed(2)}${ut}`}let ct=Mt(mt),Nn=Mt(ot-mt),Zt=vn=>`A${mt} ${(mt+vn).toFixed(2)} 0 0 1 `;ee.style.clipPath=`path('M${mt} ${(un-ct).toFixed(2)}${xt}${Zt(Nn)}${(ot-mt).toFixed(1)} ${(un+st+Nn).toFixed(2)}${ut}${Zt(ct)}${mt} ${(un-ct).toFixed(2)}Z')`,Ht=!0}else Ht&&(ee.style.clipPath=Xa,Ht=!1);xe.style.translate=`${Me.toFixed(2)}px`,xe.style.opacity=nt,Xn=+nt<.01,qe.style.translate=`${(Me-se-lt).toFixed(2)}px`,qe.style.opacity=nt,Ne.style.opacity=String(+zn(.5,1,W).toFixed(3));let Cn=+Y(pn.x).toFixed(3),Ln=+Y(dn.x).toFixed(3),Fn=+Y(tn.x).toFixed(3),fn=+Y(Pn.x).toFixed(3),Yt=`${Cn} ${Ln} ${Fn} ${fn} ${_e}`;if(Yt!==on){if(on=Yt,$.style.opacity=_e?"0":String(+Math.sqrt(Ln).toFixed(3)),ee.style.opacity=Ln>0?String(+(1-Ln).toFixed(3)):"",yt.style.opacity=Ln>0&&!_e?String(+(1-Ln).toFixed(3)):"",H.style.opacity=String(+((1-Cn)*(1-fn)).toFixed(3)),gt.style.opacity=String(Cn),ze.style.opacity=String(+((1-Cn)*fn).toFixed(3)),Xe&&Ze){let mt=ts(Fn);Xe.setAttribute("d",mt),Ze.setAttribute("d",mt)}else if(ue){let mt=fn>0&&fn<1;ue.style.scale=mt?String(+pt(1,Il,fn).toFixed(3)):"",ue.style.filter=mt?`blur(${+(_l*fn).toFixed(2)}px)`:"",ze.style.scale=mt?String(+pt(Il,1,fn).toFixed(3)):"",ze.style.filter=mt?`blur(${+(_l*(1-fn)).toFixed(2)}px)`:""}}let It=String(Math.round(Z*100));It!==tt&&z.setAttribute("aria-valuenow",tt=It)},C=()=>{_e&&(_e=!1,Bt.x=Bt.v=0,delete z.dataset.glassMoving,delete z.dataset.glassTraveling,F.dirty=!0)},E=()=>{_e||!et||!F.visible||At.matches||(u(),_e=!0)},p=()=>{wt=!0,Fe="none",z.style.cursor=""},R=(Z,W)=>{let se=wt?it:0;Fe==="drag"?se=Vt<0?kt*Vt/(We/2-Vt):Math.min(Vt,it):Fe==="keys"?se=de*it:Fe==="hold"&&(Re=W?1:Math.min(1,Re+Z/ef),se=Re*it,Re>=1&&p());let Te=!1;if(W)pe.x=Se.x=se,pe.v=Se.v=Rn.x=Rn.v=0,C();else{let Ve=Fe==="drag"||Fe==="hold";Fe!=="none"&&(St=!1);let nt=Wt(pe,se,Ve?mn.drag:St?hf:mn.slide,Z);nt||(St=!1);let gn=_e&&(Ve||Math.abs(pe.x-se)>We*.06),bn=_e&&Wt(Bt,gn?1:0,mn.press,Z);if(_e){let jn=wt&&Fe==="none"&&!I.current.fill&&Bt.x>.5;!gn&&!jn?delete z.dataset.glassTraveling:"glassMoving"in z.dataset&&(z.dataset.glassTraveling="")}let Tn=Wt(Se,pe.x,Od,Z),_n=Wt(Rn,Ve?1:0,qd,Z);Te=nt||bn||Tn||_n}wt&&!Pt&&!Mn&&Math.abs(pe.x-it)<=We*.06&&(Pt=!0,Oe=!0,I.current.run());let $e=Pt?1:0,Je=!1;W?(jt.x=$e,jt.v=0):Je=Wt(jt,$e,mf,Z);let ie=!1;Mn&&jt.x<=cf&&(Mn=wt=!1,ie=St=!0);let lt=I.current.state,De=lt==="success"&&Fe==="none"&&jt.x>ff;De&&!an&&!W&&(rn.v+=uf,Dn.v+=df,et?.light(F,{on:yt,press:!0,brief:!0})),an=De;let me=lt==="pending"&&jt.x>rf?1:0,Ue=De||lt!=="success"&&dn.x>.5&&jt.x>lf?1:0,Me=De?1:0,Ge=!1;if(W)pn.x=me,dn.x=Pn.x=Ue,tn.x=Me,rn.x=Dn.x=0,pn.v=dn.v=tn.v=Pn.v=rn.v=Dn.v=0;else{let Ve=Wt(pn,me,me?af:es,Z),nt=Wt(dn,Ue,es,Z),gn=Wt(tn,Me,of,Z),bn=Wt(Pn,Ue,Xe?es:sf,Z),Tn=Wt(rn,0,mn.hoverX,Z),_n=Wt(Dn,0,mn.hoverY,Z);Ge=Ve||nt||gn||bn||Tn||_n}d(),tr();let at=Qe&&_e&&Bt.x>.05;return Te||Je||Ge||ie||at||Fe==="hold"&&!W},L=0,X=0,U=Z=>{L=0;let W=X?Math.min((Z-X)/1e3,1/30):1/60;X=Z,R(W,At.matches)?L=requestAnimationFrame(U):X=0},te=()=>{et?et.wake():L||(L=requestAnimationFrame(U))},F={canvas:K,ctx:fe,dirty:!1,visible:!1,step:R,lens:Z=>{if(!_e||!et)return null;Z&&(u(),Kn());let W=Y(Bt.x,-.12,1.15),se=Y(Bt.x),Te=1-se,$e=I.current.state!=="idle"?72:0,Je=Math.round(We*.75+12)+Jo+$e,ie=Math.round(We*.3+6)+$e,lt=Math.round(We*1.1+8)+$e,De=z.getBoundingClientRect(),me=kt+Ft+We/2,Ue=et;return{left:-Je,top:-ie,width:en+2*Je,height:st+ie+lt,unit:We/ns,cx:Je+me,cy:ie+st/2,hx:We/2*(1+Dl*W)*ge,hy:We/2*(1+Dl*W)*ft,radius:999,bodyX:0,bevel:pt(ns*.42,62*qa,se),shadow:.12*pt(.55,1,se),shadowSoftness:34*qa*pt(.6,1,se),shadowOffset:22*qa*pt(.5,1,se),strength:1,color:or(vt,Xt,Y(dn.x)),surface:Ut,edgeClear:0,refraction:{paint:Me=>{Me.translate(Je,ie),Zn(Me,z,{origin:De,skip:Ge=>Ge===K||Ge===Ye||Ge.dataset.glassSlide==="band",onStale:()=>{F.dirty=!0,Ue.wake()}}),rr(Me,De)},refract:pt(6,37,se)*qa*pt(.06,1,se),magnify:.12*se,dispersion:.12*se,blurCenter:pt(.35,4,Te),blurEdge:pt(2.2,4,Te),frost:Te,part:!0},cursorLight:!0,pointerLight:!0,reflection:I.current.mirror?{height:We,paint:(Me,Ge)=>{La(Me,document.body,{left:De.left-Je,top:De.top-ie,width:en+2*Je,height:st+ie+lt},Ge,{skip:at=>at===K||at===Ye||at.hasAttribute("data-glass-skip"),onStale:()=>{F.dirty=!0,Ue.wake()}})}}:void 0,screenX:De.left+me,screenY:De.top+st/2}},drawn:()=>{!_e||"glassMoving"in z.dataset||(z.dataset.glassMoving="",(Fe!=="none"||Bt.x>.05)&&(z.dataset.glassTraveling=""))},lost:()=>{et=null,C(),te()}},Ce=()=>!wt&&!I.current.disabled&&I.current.state==="idle",ye=Z=>Z.clientX-z.getBoundingClientRect().left,oe=Z=>{if(Fe!=="drag"||Z.pointerId!==En)return;Vt=ye(Z)-An;let W=Z.timeStamp;for(B.push({x:Vt,t:W});B.length>2&&W-B[0].t>Ha.window;)B.shift();Vt>=it&&p(),te()},Ke=Z=>{if(Fe!=="drag"||Z.pointerId!==En)return;En=-1,z.style.cursor="";let W=Y(Vt,0,it)/it,se=B[0],Te=se&&Z.timeStamp-se.t>0&&Z.timeStamp-se.t<=Ha.window*2?(Vt-se.x)/(Z.timeStamp-se.t):0;B=[],Z.type==="pointerup"&&(W>=I.current.threshold||W>=Ha.from&&Te>=Ha.speed)?p():Fe="none",te()},Tt=Z=>{if(Z.button!==0||Fe==="drag"||!Ce())return;let W=ye(Z),se=kt+pe.x;if(!(W<se-10||W>se+We+10)){Oe=!0,Fe="drag",En=Z.pointerId,An=W-pe.x,Vt=pe.x,B=[{x:pe.x,t:Z.timeStamp}];try{z.setPointerCapture(Z.pointerId)}catch{}z.style.cursor="grabbing",E(),te()}},be=Z=>{if(!Ce())return;let W=Z.key,se=W==="ArrowRight"||W==="ArrowUp"?.1:W==="ArrowLeft"||W==="ArrowDown"?-.1:W==="PageUp"?.25:W==="PageDown"?-.25:0,Te=W===" "||W==="Enter";!se&&!Te&&W!=="Home"&&W!=="End"||(Z.preventDefault(),!(Fe==="drag"||Te&&Z.repeat)&&(Oe=!0,Te?(Fe="hold",Re=Y(pe.x/it)):(de=W==="Home"?0:W==="End"?1:Y((Fe==="keys"?de:0)+se),Fe="keys",de>=.999?p():de<=.001&&(Fe="none")),E(),te()))},Ot=()=>{Fe!=="hold"&&Fe!=="keys"||(Fe="none",te())},Gt=Z=>{Fe==="hold"&&(Z.key===" "||Z.key==="Enter")&&Ot()};J.current={unlock:()=>{wt&&(Pt=!1,Mn=!0,Fe="none",te())},wake:()=>{tr(),te()}},z.addEventListener("pointerdown",Tt),z.addEventListener("pointermove",oe),z.addEventListener("pointerup",Ke),z.addEventListener("pointercancel",Ke),z.addEventListener("keydown",be),z.addEventListener("keyup",Gt),z.addEventListener("blur",Ot);let Ct=new IntersectionObserver(([Z])=>{F.visible=Z.isIntersecting,F.visible&&(E(),F.dirty=!0,te()),tr()});Ct.observe(z);let Dt=new ResizeObserver(()=>{u(),d(),_e&&(F.dirty=!0),te()});Dt.observe(z),document.fonts?.addEventListener("loadingdone",Kn);let je=setInterval(()=>{Oe||!I.current.hint||!Ce()||Fe!=="none"||!F.visible||At.matches||document.hidden||(pe.v=8*We,te())},tf);return u(),d(),et?.add(F),()=>{et?.remove(F),cancelAnimationFrame(L),clearInterval(je),zt.forEach(Z=>Z.cancel()),fe.clearRect(0,0,K.width,K.height),Ct.disconnect(),Dt.disconnect(),document.fonts?.removeEventListener("loadingdone",Kn),z.removeEventListener("pointerdown",Tt),z.removeEventListener("pointermove",oe),z.removeEventListener("pointerup",Ke),z.removeEventListener("pointercancel",Ke),z.removeEventListener("keydown",be),z.removeEventListener("keyup",Gt),z.removeEventListener("blur",Ot),z.style.cursor="",delete z.dataset.glassMoving,delete z.dataset.glassTraveling,z.style.removeProperty("--glass-slide-ink"),J.current=null}},[]);let N=G?{"data-glass-in":""}:{},O=h==="pending"?r??"":h==="success"?a??"":"";O&&(D.current=O);let le="absolute flex items-center justify-center overflow-hidden px-2",ce="absolute inset-0 flex items-center justify-center opacity-0";return(0,ht.jsxs)("div",{ref:_,role:"slider",tabIndex:k?-1:0,"aria-label":e,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":h==="idle"?0:100,"aria-valuetext":O||void 0,"aria-busy":h==="pending","aria-disabled":k||h!=="idle"||void 0,"data-glass-host":"","data-state":h,"data-disabled":k?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${x.host} ${P}`,children:[(0,ht.jsx)(qo,{}),(0,ht.jsx)("canvas",{ref:V,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,ht.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[(0,ht.jsx)("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:Xa}}),(0,ht.jsx)("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${g}`}),(0,ht.jsx)("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:(0,ht.jsx)("span",{...N,children:D.current},D.current)})]}),(0,ht.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${le} inset-y-0 right-0 ${x.label} ${S?"text-red-600 dark:text-red-400":""}`,children:A?(0,ht.jsxs)("span",{className:"relative",children:[(0,ht.jsx)("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:Q}),(0,ht.jsx)("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:nf(Q.length),children:(0,ht.jsx)("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:Q})})]}):Q}),(0,ht.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${x.fill} ${g}`,style:{clipPath:Xa},children:(0,ht.jsx)("span",{"data-glass-slide":"copy",className:`${le} top-1 ${x.copy}`,children:Q})}),(0,ht.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${b?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${x.thumb}`,children:[(0,ht.jsx)("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),(0,ht.jsx)("span",{"data-glass-slide":"mark",className:`relative flex ${y?Zd:""}`,children:(0,ht.jsx)("span",{"data-glass-slide":"glyph",className:"flex",children:f??(0,ht.jsx)("svg",{...rs,strokeWidth:"2.25",children:(0,ht.jsx)("path",{"data-glass-slide":"ink",d:ts(0)})})})}),(0,ht.jsx)("span",{"data-glass-slide":"spinner",className:ce,children:(0,ht.jsx)(vf,{})}),(0,ht.jsx)("span",{"data-glass-slide":"check",className:`${ce} text-[color:var(--glass-slide-ink)]`,children:(0,ht.jsx)("svg",{...rs,strokeWidth:f?2.5:2.25,children:(0,ht.jsx)("path",{d:ts(1)})})})]}),(0,ht.jsx)("span",{role:"status",className:"sr-only",children:O||(S?o??"":"")})]})}var Le=require("react/jsx-runtime");function wf(e){if(e==null)return"\u672A\u77E5\u64CD\u4F5C";let t=e.kind==="shell"?e.command:e.kind==="fileAccess"?e.path:e.kind==="network"?[e.host,e.port].filter(n=>n!==void 0).join(":"):e.target??e.toolName??e.path??"";return String(t??e.kind??"")}function Ka({approval:e}){let[t,n]=(0,er.useState)(""),[r,a]=(0,er.useState)(""),[o,s]=(0,er.useState)(""),i=Array.isArray(e.choices)?e.choices:[],l=i.some(f=>f.acceptsFeedback===!0),c=f=>(n(f.choiceId),a(""),Lt($t+"/approval",{approvalId:e.approvalId,choiceId:f.choiceId,requirementId:e.requirementId,feedback:f.acceptsFeedback===!0&&o!==""?o:void 0}).catch(m=>a(m instanceof Error?m.message:String(m))).finally(()=>n("")));return(0,Le.jsxs)("div",{className:"mc-card",children:[(0,Le.jsx)("div",{className:"mc-card-title",children:`\u9700\u8981\u4F60\u6279\u51C6\uFF1A${String(e.toolName??"")}`}),(0,Le.jsx)("div",{className:"mc-card-body",children:wf(e.subject)}),l?(0,Le.jsx)("input",{className:"mc-input","aria-label":"\u62D2\u7EDD\u8BF4\u660E\uFF08\u53EF\u9009\uFF09",placeholder:"\u53EF\u9009\uFF1A\u62D2\u7EDD\u65F6\u7ED9 Muse \u7684\u8BF4\u660E",value:o,onChange:f=>s(f.target.value)}):null,(0,Le.jsx)("div",{className:"mc-card-actions",children:i.map(f=>{let m=String(f.decision??"").startsWith("denied");return(0,Le.jsx)(vr,{size:"sm",material:"tinted",className:m?"bg-rose-600 text-white":"bg-blue-600 text-white",disabled:t!=="",onClick:()=>c(f),children:t===f.choiceId?"\u63D0\u4EA4\u4E2D\u2026":String(f.label??f.decision)},f.choiceId)})}),r===""?null:(0,Le.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function ja({question:e}){let[t,n]=(0,er.useState)(!1),[r,a]=(0,er.useState)(""),[o,s]=(0,er.useState)({}),i=Array.isArray(e.questions)?e.questions:[],l=(x,h)=>s(v=>({...v,[x]:h})),c=x=>x?.selection?.mode==="multiple"&&(x.options??[]).length>0,f=x=>{let h=x?.selection?.minSelections;return typeof h=="number"&&h>=0?h:1},m=x=>{let h=x?.selection?.maxSelections;return typeof h=="number"&&h>0?h:void 0},g=x=>{let h=o[x.id];return h===void 0?!1:h.kind==="multiple"?h.labels.length>=f(x):h.kind==="text"?h.value.trim()!=="":typeof h.label=="string"&&h.label!==""},b=i.length>0&&i.every(g),y=(x,h)=>{if(t)return;if(!c(x)){l(x.id,{kind:"single",label:h.label});return}let v=o[x.id]?.kind==="multiple"?o[x.id].labels:[],S=v.includes(h.label),w=S?v.filter(j=>j!==h.label):[...v,h.label],G=m(x);!S&&G!==void 0&&w.length>G||l(x.id,{kind:"multiple",labels:w})},k=(x,h)=>{let v=o[x.id];return v===void 0?!1:v.kind==="multiple"?v.labels.includes(h.label):v.kind==="single"&&v.label===h.label},P=()=>{if(t||!b)return Promise.resolve();let x=i.map(h=>{let v=o[h.id];return v.kind==="multiple"?{questionId:h.id,selectedLabels:v.labels}:v.kind==="text"?{questionId:h.id,freeText:v.value.trim()}:{questionId:h.id,selectedLabel:v.label}});return n(!0),a(""),Lt($t+"/answer",{userInputId:e.userInputId,answers:x}).catch(h=>{throw a(h instanceof Error?h.message:String(h)),h}).finally(()=>n(!1))};return(0,Le.jsxs)("div",{className:"mc-card","data-kind":"question",children:[(0,Le.jsx)("div",{className:"mc-card-title",children:i.length>1?`Muse \u5728\u95EE\u4F60\uFF08${i.length} \u4E2A\u95EE\u9898\uFF09`:"Muse \u5728\u95EE\u4F60"}),i.map(x=>{let h=c(x),v=m(x),S=(x.options??[]).length===0?"":h?`\u53EF\u591A\u9009${v===void 0?"":`\uFF08\u6700\u591A ${v} \u9879\uFF09`}`:"\u5355\u9009";return(0,Le.jsxs)("div",{className:"mc-card",children:[(0,Le.jsx)("div",{className:"mc-card-body",children:`${x.header??""} ${x.question??""}`.trim()}),S===""?null:(0,Le.jsx)("div",{className:"mc-who",children:S}),(x.options??[]).length>0?(0,Le.jsx)("div",{className:"mc-card-actions",children:(x.options??[]).map(w=>(0,Le.jsx)(vr,{size:"sm","aria-pressed":k(x,w),...k(x,w)?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:t,onClick:()=>y(x,w),children:String(w.label)},w.label))}):(0,Le.jsx)("input",{className:"mc-input","aria-label":x.question??"\u56DE\u7B54",placeholder:"\u8F93\u5165\u56DE\u7B54",value:o[x.id]?.kind==="text"?o[x.id].value:"",onChange:w=>l(x.id,{kind:"text",value:w.target.value}),onKeyDown:w=>{w.key!=="Enter"||w.nativeEvent?.isComposing||(w.preventDefault(),P().catch(()=>{}))}})]},x.id)}),(0,Le.jsxs)("div",{className:"mc-card-actions",children:[(0,Le.jsx)(zl,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:t||!b,pendingLabel:"\u63D0\u4EA4\u4E2D",successLabel:"\u5DF2\u63D0\u4EA4",resetAfter:1400,onAction:()=>P(),onActionError:x=>a(x instanceof Error?x.message:String(x)),children:"\u63D0\u4EA4\u56DE\u7B54"}),b||i.length===0?null:(0,Le.jsx)("span",{className:"mc-hint",children:"\u6BCF\u4E2A\u95EE\u9898\u90FD\u9009\u597D\u540E\u518D\u4E00\u8D77\u63D0\u4EA4"})]}),r===""?null:(0,Le.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function xf({probe:e}){if(e==null)return null;if(e.phase==="running")return(0,Le.jsx)("div",{className:"mc-warn-body",children:"\u6B63\u5728\u8FD0\u884C muse sandbox windows check\uFF08\u53EA\u8BFB\uFF0C\u6700\u957F 20 \u79D2\uFF09\u2026"});if(e.phase==="error")return(0,Le.jsx)("div",{className:"mc-error",role:"alert",children:e.message});let t=e.exitCode===null||e.exitCode===void 0?"\u547D\u4EE4\u5DF2\u7ED3\u675F\uFF08\u672A\u62A5\u544A\u9000\u51FA\u7801\uFF09":`\u9000\u51FA\u7801 ${e.exitCode}`,n=e.stdout===""&&e.stderr==="";return(0,Le.jsxs)("div",{className:"mc-warn-body",children:[(0,Le.jsx)("div",{className:"mc-probe-meta",children:`${t}${typeof e.durationMs=="number"?` \xB7 ${e.durationMs} ms`:""}`}),e.stdout===""?null:(0,Le.jsx)("pre",{className:"mc-probe-out",children:e.stdout}),e.stderr===""?null:(0,Le.jsx)("pre",{className:"mc-probe-err",children:e.stderr}),n?(0,Le.jsx)("div",{children:"\uFF08\u547D\u4EE4\u6CA1\u6709\u8F93\u51FA\uFF09"}):null]})}var Gl={userNamespacesDenied:"\u7CFB\u7EDF\u7981\u6B62\u4E86\u975E\u7279\u6743\u7528\u6237\u547D\u540D\u7A7A\u95F4\uFF0CLinux \u6C99\u7BB1\u4F9D\u8D56\u5B83\u3002\u8BF7\u8BA9\u7BA1\u7406\u5458\u653E\u5F00\u6B64\u9650\u5236\u540E\u91CD\u542F Muse\u3002",bubblewrapUnavailable:"\u6CA1\u6709\u627E\u5230\u53EF\u7528\u7684 bubblewrap\u3002\u8BF7\u7528\u7CFB\u7EDF\u5305\u7BA1\u7406\u5668\u5B89\u88C5 bubblewrap \u540E\u91CD\u542F Muse\u3002",setupRequired:"\u6C99\u7BB1\u5C1A\u672A\u5B8C\u6210\u521D\u59CB\u5316\u3002\u8BF7\u6309 Muse \u7684\u63D0\u793A\u5B8C\u6210\u8BBE\u7F6E\u540E\u91CD\u542F Muse\u3002"};function Ya(){let e=hr(),[t,n]=(0,er.useState)(!1),[r,a]=(0,er.useState)(""),[o,s]=(0,er.useState)(null),i=e.host,l=async b=>{n(!0),a("");try{return await Lt($t+"/options",{disableSandbox:b}),{ok:!0}}catch(y){return a(y instanceof Error?y.message:String(y)),{ok:!1,error:y}}finally{n(!1)}},c=()=>{o!==null&&o.phase==="running"||(s({phase:"running"}),Lt($t+"/sandbox-check",{}).then(b=>s({phase:"done",stdout:String(b?.stdout??""),stderr:String(b?.stderr??""),exitCode:typeof b?.exitCode=="number"?b.exitCode:null,durationMs:typeof b?.durationMs=="number"?b.durationMs:void 0,passed:b?.passed===!0})).catch(b=>s({phase:"error",message:b instanceof Error?b.message:String(b)})))};if(i==null)return null;if(e.disableSandbox===!0)return(0,Le.jsxs)("div",{className:"mc-warn","data-tone":"danger",children:[(0,Le.jsx)("div",{className:"mc-warn-title",children:"\u65E0\u6C99\u7BB1\u6A21\u5F0F\u5DF2\u5F00\u542F"}),(0,Le.jsx)("div",{className:"mc-warn-body",children:"Muse \u7684\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u9010\u6761\u8BF7\u6C42\u5BA1\u6279\u3002\u53EA\u5728\u4F60\u4FE1\u4EFB\u5F53\u524D\u4EFB\u52A1\u65F6\u4FDD\u6301\u5F00\u542F\u3002"}),(0,Le.jsx)("div",{className:"mc-warn-actions",children:(0,Le.jsx)(vr,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:t,onClick:()=>l(!1),children:t?"\u5207\u6362\u4E2D\u2026":"\u5173\u95ED\u65E0\u6C99\u7BB1\u6A21\u5F0F"})}),r===""?null:(0,Le.jsx)("div",{className:"mc-error",role:"alert",children:r})]});if(i.sandbox==="available")return null;let f=i.sandboxReason===null||i.sandboxReason===void 0?"":` (${i.sandboxReason})`,m=o!==null&&o.phase==="running",g=String(i.platformFamily??"").includes("win");return(0,Le.jsxs)("div",{className:"mc-warn",children:[(0,Le.jsx)("div",{className:"mc-warn-title",children:"Muse \u65E0\u6CD5\u5728\u672C\u673A\u542F\u7528\u6C99\u7BB1"}),(0,Le.jsx)("div",{className:"mc-warn-body",children:`sandboxAvailability = ${String(i.sandbox??"unavailable")}${f}\uFF1AMuse \u7684 shell \u5DE5\u5177\u4F1A\u76F4\u63A5\u5931\u8D25\u3002`}),Gl[i.sandboxReason]?(0,Le.jsx)("div",{className:"mc-warn-body",children:Gl[i.sandboxReason]}):null,(0,Le.jsxs)("div",{className:"mc-warn-body",children:["\u300C\u68C0\u6D4B\u6C99\u7BB1\u300D\u4F1A\u8FD0\u884C\u53EA\u8BFB\u7684 ",(0,Le.jsx)("code",{children:"muse sandbox windows check"})," \u5E76\u539F\u6837\u663E\u793A\u8F93\u51FA",g?(0,Le.jsxs)(Le.Fragment,{children:["\uFF1B\u4FEE\u590D\u5B89\u88C5\u4EA7\u7269\u8BF7\u8FD0\u884C ",(0,Le.jsx)("code",{children:"muse sandbox windows setup"}),"\u3002"]}):(0,Le.jsx)(Le.Fragment,{children:"\uFF08Windows \u6C99\u7BB1\u68C0\u67E5\u547D\u4EE4\uFF0C\u975E Windows \u5E73\u53F0\u4F1A\u5982\u5B9E\u62A5\u544A\u4E0D\u9700\u8981 Windows\uFF09\u3002"})]}),(0,Le.jsx)("div",{className:"mc-warn-body",children:"\u6CE8\u610F\uFF1Acheck \u6821\u9A8C\u7684\u662F\u5B89\u88C5\u4EA7\u7269\uFF08backend / runner_trusted / sandbox_users_ready / wfp_ready \u7B49\uFF09\uFF1B serve \u5728 initialize \u65F6\u4F1A\u6309\u8FD0\u884C\u65F6\u5224\u5B9A\u53E6\u7B97\u4E00\u6B21 sandboxAvailability\uFF0C\u4E8C\u8005\u53EF\u80FD\u4E0D\u4E00\u81F4\u2014\u2014check \u5168\u7EFF\u4E5F\u4E0D\u7B49\u4E8E serve \u53EF\u7528\u3002"}),(0,Le.jsx)(xf,{probe:o}),(0,Le.jsx)("div",{className:"mc-warn-actions",children:(0,Le.jsx)(vr,{size:"sm",disabled:m,onClick:()=>c(),children:m?"\u68C0\u6D4B\u4E2D\u2026":"\u68C0\u6D4B\u6C99\u7BB1"})}),(0,Le.jsx)("div",{className:"mc-warn-body",children:"\u5F00\u542F\u540E\u6CA1\u6709\u6C99\u7BB1\uFF0C\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\u4E14\u4E0D\u9010\u6761\u5BA1\u6279\u3002\u4E0B\u9762\u6ED1\u52A8\u786E\u8BA4\u624D\u4F1A\u5F00\u542F\uFF1A"}),(0,Le.jsx)(Va,{size:"sm",pendingLabel:"\u5F00\u542F\u4E2D",successLabel:"\u5DF2\u5F00\u542F",errorLabel:"\u5F00\u542F\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>l(!0).then(b=>{if(!b.ok)throw b.error}),onConfirmError:b=>a(b instanceof Error?b.message:String(b)),children:"\u6ED1\u52A8\u5F00\u542F\u65E0\u6C99\u7BB1\u6A21\u5F0F\uFF08\u5371\u9669\uFF09"}),r===""?null:(0,Le.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}var pr=require("react");var Wl=require("react"),ln=require("react/jsx-runtime"),yf={history:"M3 4v5h5M3.5 9A9 9 0 1 1 3 15m9-8v5l3.5 2",resume:"M4 10a8.5 8.5 0 1 1 .9 7M3 4v6h6m2-2 5.5 4-5.5 4Z",refresh:"M20 5v5h-5M4 19v-5h5M4.2 9a8.2 8.2 0 0 1 15.4-.5M19.8 15a8.2 8.2 0 0 1-15.4.5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",pin:"m15 3 6 6-3 1-4 5 1 3-9-9 3 1 5-4 1-3ZM10 14l-7 7",edit:"M14 5l5 5m-2-8 5 5-13 13-6 1 1-6L17 2Z",trash:"M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7",download:"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",save:"M5 3h11l4 4v14H4V3h1ZM8 3v6h8V3M8 21v-8h8v8",conversation:"M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-6 4V5a1 1 0 0 1 1-1ZM8 9h8m-8 4h5",settings:"M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",folder:"M3 7V5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18",model:"m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5L3 7m9 5v10M7.5 4.5l9 5",mode:"M12 2 3.5 5.5V11c0 5 4.7 9 8.5 11 3.8-2 8.5-6 8.5-11V5.5ZM8.5 12l2.5 2.5 5-5",effort:"m14 2-11 12h8l-1 8 11-12h-8Z",key:"M15.5 15a6.5 6.5 0 1 0-6.2-4.5L2 18v4h4v-3h3v-3l1.9-1.9A6.5 6.5 0 0 0 15.5 15ZM17 7.5h.1",budget:"M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v3m4 4h-5a2 2 0 0 0 0 5h5",down:"m6 9 6 6 6-6",up:"M12 20V4m-7 7 7-7 7 7",back:"M20 12H4m7-7-7 7 7 7",insert:"M18 18 6 6m0 10V6h10",copy:"M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1",check:"m4 12 5 5L20 6",close:"M6 6l12 12M6 18 18 6",diff:"M4 4h16v16H4zM8 9h8m-4-2v4m-4 4h8",search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",test:"M8 3h8m-6 0v7L4 19q-1 2 1 2h14q2 0 1-2l-6-9V3M8 14h8",stop:"M5 5h14v14H5z",jump:"M12 4v16m-6-6 6 6 6-6",terminal:"m4 5 7 7-7 7m9-1h7"};function Ae({name:e,size:t=16}){return(0,ln.jsx)("svg",{"aria-hidden":!0,width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:(0,ln.jsx)("path",{d:yf[e]})})}function Za(){return(0,ln.jsx)("span",{"aria-hidden":!0,className:"mc-mark",children:(0,ln.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",width:"100%",height:"100%",children:[(0,ln.jsx)("path",{d:"M5 18V6l7 7 7-7v12",stroke:"white",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round"}),(0,ln.jsx)("circle",{cx:"19",cy:"18",r:"1.7",fill:"white"})]})})}function $l(){let e=(0,Wl.useId)();return(0,ln.jsxs)("svg",{"aria-hidden":!0,className:"mc-wave",viewBox:"0 0 320 96",fill:"none",children:[(0,ln.jsx)("defs",{children:(0,ln.jsxs)("linearGradient",{id:e,children:[(0,ln.jsx)("stop",{stopColor:"#5266ff",stopOpacity:"0"}),(0,ln.jsx)("stop",{offset:".32",stopColor:"#756aff"}),(0,ln.jsx)("stop",{offset:".55",stopColor:"#3489ff"}),(0,ln.jsx)("stop",{offset:".73",stopColor:"#0ebacb"}),(0,ln.jsx)("stop",{offset:"1",stopColor:"#0ebacb",stopOpacity:"0"})]})}),(0,ln.jsx)("g",{stroke:"url(#"+e+")",strokeWidth:".9",children:Array.from({length:26},(t,n)=>{let r=n/25;return(0,ln.jsx)("path",{opacity:.38+.42*r,d:["M 0 49 C 50 49",58+r*19,69-12*r,98+r*14,28+42*r,"S",142+r*16,53-94*r,173+r*15,58-20*r,"S",230+r*10,23+65*r,254+r*12,40+11*r,"Q 288 46 320 47"].join(" ")},n)})})]})}var He=require("react/jsx-runtime"),kf=[5,10,25,50,100];function Sf(e){switch(e){case"config":return"\u63D2\u4EF6\u914D\u7F6E\uFF08cordis.patch.yml\uFF09";case"panel":return"\u9762\u677F\u91CC\u4FDD\u5B58\u7684\u503C";case"ledger":return"\u672C\u5730\u8D26\u672C";case"default":return"\u9ED8\u8BA4\u503C $10";default:return"\u672C\u5730\u8D26\u672C"}}function Qa({budget:e,desktop:t=!1}){let[n,r]=(0,pr.useState)(t),[a,o]=(0,pr.useState)(t),[s,i]=(0,pr.useState)(""),[l,c]=(0,pr.useState)(""),[f,m]=(0,pr.useState)(""),g=Number(e?.capUsd??0);if((0,pr.useEffect)(()=>{i(String(g))},[g]),e==null)return null;let b=e.locked===!0,y=Number(e.capUsd??0),k=Number(e.spentUsd??0),P=Number(e.remainingUsd??0),x=Number(e.reservedUsd??0),h=y>0?Math.max(0,Math.min(1,k/y)):0,v=b?"danger":e.status==="near"?"warn":"ok",S=n||b,w=a||b,G=async(D,M)=>{if(l!=="")return{ok:!0,skipped:!0};c(D),m("");try{let q=await Lt($t+"/budget",M);return q?.budget!==void 0&&rt.patch({budget:q.budget}),{ok:!0}}catch(q){return m(q instanceof Error?q.message:String(q)),{ok:!1,error:q}}finally{c("")}},j=D=>G("set-cap",{action:"set-cap",capUsd:D}),_=()=>{let D=Number(s);return!Number.isFinite(D)||D<=0||D>1e5?(m("\u4E0A\u9650\u5FC5\u987B\u662F 0 \u5230 100000 \u4E4B\u95F4\u7684\u6570\u5B57"),Promise.resolve({ok:!1})):j(D)},V=Math.max(100,Math.ceil(y)||100),J=Math.max(1,Math.min(V,Math.round(Number(s)||y||10))),ae=(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(Ae,{name:"budget",size:16}),(0,He.jsx)("span",{className:"mc-budget-title",children:"\u82B1\u8D39 "+Gn(k)+" / "+Gn(y)}),(0,He.jsx)("span",{className:"mc-budget-track","aria-hidden":!0,children:(0,He.jsx)("span",{className:"mc-budget-fill",style:{width:h*100+"%"}})}),(0,He.jsx)("span",{className:"mc-budget-remain",children:"\u5269\u4F59 "+Gn(P)}),!b&&(0,He.jsx)(Ae,{name:"down",size:14})]});return(0,He.jsxs)("section",{"aria-label":"\u82B1\u8D39\u62A4\u680F",className:"mc-budget","data-tone":v,"data-open":w,children:[b?(0,He.jsx)("div",{className:"mc-budget-head",children:ae}):(0,He.jsx)("button",{type:"button",className:"mc-btn mc-budget-head","data-fold":"\u82B1\u8D39","aria-expanded":w,"aria-controls":w?"mc-fold-budget":void 0,onClick:()=>o(!a),children:ae}),w?(0,He.jsxs)("div",{id:"mc-fold-budget",className:"mc-fold-body",children:[(0,He.jsxs)("div",{className:"mc-budget-sub",children:[(0,He.jsxs)("span",{children:["\u5B89\u5168\u9884\u7559 ",(0,He.jsx)("strong",{children:Gn(x)})]}),(0,He.jsxs)("span",{children:[e.calls??0," \u6B21\u8C03\u7528"]}),e.agentUsd>0&&(0,He.jsxs)("span",{children:["\u542B\u5B50\u4EE3\u7406\u7EA6 ",Gn(e.agentUsd)]}),(0,He.jsxs)("span",{children:["\u4E0A\u9650\u6765\u81EA",Sf(e.capSource)]})]}),b&&(0,He.jsxs)("div",{className:"mc-warn-body",role:"alert",children:[e.lockedReason??"\u5DF2\u8FBE\u5230\u82B1\u8D39\u4E0A\u9650\u3002",e.lockedCode!=="ledger-corrupt"&&" \u8BF7\u5C06\u4E0A\u9650\u8C03\u81F3\u8DB3\u4EE5\u8986\u76D6\u5DF2\u82B1\u8D39\u548C\u5B89\u5168\u9884\u7559\u7684\u91D1\u989D\uFF0C\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002"]}),S?(0,He.jsxs)(He.Fragment,{children:[e.capSource==="config"?(0,He.jsx)("div",{className:"mc-hint",children:"\u91CD\u542F\u65F6\u4F1A\u6062\u590D\u914D\u7F6E\u4E2D\u7684 capUsd\u3002\u8981\u6C38\u4E45\u8C03\u6574\uFF0C\u8BF7\u5728 cordis.patch.yml \u91CC\u6539\u4E0A\u9650\u3002"}):null,(0,He.jsxs)("div",{className:"mc-presets",children:[(0,He.jsx)("span",{className:"mc-hint",children:"\u4E0A\u9650"}),kf.map(D=>(0,He.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":y===D,disabled:l!=="",onClick:()=>j(D),children:`$${D}`},D))]}),(0,He.jsx)("div",{className:"mc-hint",children:"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09"}),(0,He.jsxs)("div",{className:"mc-cap-row",children:[(0,He.jsx)("input",{type:"range",className:"mc-range","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09\u6ED1\u6746",min:1,max:V,step:1,value:J,disabled:l!=="",onChange:D=>i(D.target.value)}),(0,He.jsx)("div",{className:"mc-cap-input",children:(0,He.jsx)("input",{className:"mc-input",type:"number",step:"0.01",min:"0.01","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",value:s,disabled:l!=="",onChange:D=>i(D.target.value)})})]}),(0,He.jsxs)("div",{className:"mc-budget-actions",children:[(0,He.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:l!=="",onClick:()=>_(),children:l==="set-cap"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u4E0A\u9650"}),(0,He.jsx)(Va,{size:"sm",disabled:l!=="",pendingLabel:"\u91CD\u7F6E\u4E2D",successLabel:"\u5DF2\u91CD\u7F6E",errorLabel:"\u91CD\u7F6E\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>G("reset",{action:"reset",confirm:!0}).then(D=>{if(!D.ok)throw D.error}),onConfirmError:D=>m(D instanceof Error?D.message:String(D)),children:"\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55"})]})]}):(0,He.jsxs)("div",{className:"mc-budget-hint",children:[(0,He.jsx)("span",{children:`\u4E0A\u9650 ${Gn(y)}\uFF0C\u53EF\u968F\u65F6\u8C03\u6574`}),(0,He.jsx)("button",{type:"button",className:"mc-btn",disabled:l!=="",onClick:()=>r(!0),children:"\u8C03\u6574\u4E0A\u9650"})]}),(0,He.jsx)("div",{className:"mc-hint",children:t?"\u82B1\u8D39\u5728\u6B64\u684C\u9762\u5E94\u7528\u5185\u7D2F\u8BA1\u3002\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u5F53\u524D\u4F1A\u8BDD\uFF0C\u4E0D\u5F71\u54CD\u5355\u72EC\u542F\u52A8\u7684\u5176\u4ED6 Muse \u8FDB\u7A0B\u3002":"\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u6B64\u63D2\u4EF6\u7684 Muse \u4F1A\u8BDD\u3002\u7EC8\u7AEF\u91CC\u5355\u72EC\u542F\u52A8\u7684 Muse \u4E0D\u53D7\u5F71\u54CD\u3002"})]}):null,f===""?null:(0,He.jsx)("div",{className:"mc-error",role:"alert",children:f})]})}var Sn=require("react");var Ee=require("react/jsx-runtime"),Ul=[{value:"",short:"\u9ED8\u8BA4"},{value:"none",short:"\u65E0"},{value:"minimal",short:"\u6781\u7B80"},{value:"low",short:"\u4F4E"},{value:"medium",short:"\u4E2D"},{value:"high",short:"\u9AD8"},{value:"xhigh",short:"\u8D85\u9AD8"},{value:"max",short:"\u6700\u5927"},{value:"ultra",short:"\u62C9\u6EE1"}],Ja=[{value:"onRequest",label:"\u6309\u9700\u5BA1\u6279\uFF08\u9ED8\u8BA4\uFF09",short:"\u6309\u9700\u5BA1\u6279"},{value:"promptUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u8BE2\u95EE",short:"\u672A\u5339\u914D\u8BE2\u95EE"},{value:"allowAll",label:"\u5168\u90E8\u5141\u8BB8\uFF08\u4E0D\u8BE2\u95EE\uFF09",short:"\u5168\u90E8\u5141\u8BB8"},{value:"denyUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u62D2\u7EDD",short:"\u672A\u5339\u914D\u62D2\u7EDD"}];function sa({id:e,title:t,summary:n,open:r,onToggle:a,children:o}){let s=e.slice(8);return(0,Ee.jsxs)("section",{className:"mc-fold","data-open":r,children:[(0,Ee.jsxs)("button",{type:"button",className:"mc-btn mc-fold-head","data-fold":t,"aria-expanded":r,"aria-controls":r?e:void 0,onClick:a,children:[(0,Ee.jsx)(Ae,{name:s==="workspace"?"folder":s,size:18}),(0,Ee.jsx)("span",{className:"mc-fold-title",children:t}),(0,Ee.jsx)("span",{className:"mc-fold-summary",title:n,children:n||"\u9ED8\u8BA4"}),(0,Ee.jsx)(Ae,{name:"down",size:15})]}),r&&(0,Ee.jsx)("div",{className:"mc-fold-body",id:e,children:o})]})}function eo({sessionId:e,initial:t,desktop:n}){let r=hr(),[a,o]=(0,Sn.useState)(""),[s,i]=(0,Sn.useState)(""),[l,c]=(0,Sn.useState)(null),[f,m]=(0,Sn.useState)(""),[g,b]=(0,Sn.useState)(!1),[y,k]=(0,Sn.useState)(t),[P,x]=(0,Sn.useState)(r.session?.workspaceRoot??r.workspacePref??""),[h,v]=(0,Sn.useState)(!1),S=H=>{k(y===H?"":H),o(""),H==="workspace"&&x(A??""),(H!=="key"||y==="key")&&m("")},[w,G]=(0,Sn.useState)(!1),[j,_]=(0,Sn.useState)(""),V=(0,Sn.useRef)(null);(0,Sn.useEffect)(()=>{document.activeElement===document.body&&V.current&&V.current.querySelector('[aria-expanded="true"]')?.focus({preventScroll:!0})},[h,w,g]),(0,Sn.useEffect)(()=>{let H=!0;return al($t+"/auth").then(ue=>{H&&ue?.ok===!0&&c({envKeyPresent:ue.status?.envKeyPresent===!0,stored:ue.status?.stored===!0})}).catch(()=>{}),()=>{H=!1}},[]);let J=r.budget,ae=Array.isArray(J?.models)?J.models:[],D=r.session?.modelId??null,M=r.modelIdPref??null,q=r.session?.approvalMode,Q=r.status==="running",A=r.session?.workspaceRoot??r.workspacePref??null,I=r.workspacePinned??null,N=Q||r.status==="starting"||r.approvals.length>0||r.questions.length>0,O=q!=null,le=D??M??ae.find(H=>H.isDefault)?.modelId??ae[0]?.modelId??"",ce=ae.map(H=>({value:H.modelId,label:String(H.modelId)}));le!==""&&!ce.some(H=>H.value===le)&&ce.push({value:le,label:`${le}\uFF08\u5F53\u524D\uFF09`});let z=ae.find(H=>H.modelId===le),K=async H=>{if(!(w||N)){G(!0),_("");try{let ue=await Lt($t+"/workspace",{path:H,sessionId:e});ue.snapshot!==void 0&&(rt.patch(ue.snapshot),x(ue.snapshot.workspacePref??""))}catch(ue){_(ue instanceof Error?ue.message:String(ue))}finally{G(!1)}}},fe=r.effort??r.session?.reasoningEffort??r.effortPref??"",ke=async(H,ue)=>{if(!h){v(!0),o("");try{let gt=await Lt($t+"/"+H,ue);gt?.snapshot&&rt.patch(gt.snapshot),H==="model"&&i("")}catch(gt){o(gt instanceof Error?gt.message:String(gt))}finally{v(!1)}}},T=H=>{H&&H!==le&&!Q&&ke("model",{modelId:H})},ee=H=>{H!==q&&ke("mode",{mode:H})},xe=H=>{H!==fe&&ke("effort",{effort:H})},he=()=>T(s.trim()),qe=()=>{let H=f.trim();H===""||g||(b(!0),o(""),Lt($t+"/auth",{action:"set",apiKey:H}).then(ue=>{m(""),ue?.status!==void 0&&c({envKeyPresent:ue.status.envKeyPresent===!0,stored:ue.status.stored===!0})}).catch(ue=>o(ue instanceof Error?ue.message:String(ue))).finally(()=>b(!1)))},Ne=()=>{g||(b(!0),o(""),Lt($t+"/auth",{action:"clear"}).then(H=>{H?.status!==void 0&&c({envKeyPresent:H.status.envKeyPresent===!0,stored:H.status.stored===!0})}).catch(H=>o(H instanceof Error?H.message:String(H))).finally(()=>b(!1)))},Ye=Ja.find(H=>H.value===q)?.short??"",yt=Ul.find(H=>H.value===fe)?.short??fe,$=l===null?"\u72B6\u6001\u672A\u77E5\u2026":l.envKeyPresent?"\u73AF\u5883\u53D8\u91CF\u5DF2\u8BBE\u7F6E":l.stored?"\u5DF2\u4FDD\u5B58":"\u672A\u4FDD\u5B58";return(0,Ee.jsxs)("div",{className:"mc-mode",ref:V,children:[(0,Ee.jsx)("div",{className:"mc-section-title",children:"\u5DE5\u4F5C\u73AF\u5883"}),(0,Ee.jsxs)("div",{className:"mc-mode-inner",children:[(0,Ee.jsx)(sa,{id:"mc-fold-workspace",title:"\u5DE5\u4F5C\u533A",summary:n?n.workspace||"\u5C1A\u672A\u9009\u62E9":I===null?"\u8DDF\u968F DSH":A,open:y==="workspace",onToggle:()=>S("workspace"),children:n?(0,Ee.jsxs)(Ee.Fragment,{children:[n.workspace&&(0,Ee.jsx)("div",{className:"mc-mode-hint",children:n.workspace}),(0,Ee.jsx)("div",{className:"mc-opt-row",children:(0,Ee.jsxs)("button",{type:"button",className:"mc-btn","data-desktop":"settings-folder",disabled:!n.canChoose,onClick:n.chooseFolder,children:[(0,Ee.jsx)(Ae,{name:"folder"}),n.workspace?"\u5207\u6362\u9879\u76EE":"\u9009\u62E9\u9879\u76EE\u6587\u4EF6\u5939"]})}),(0,Ee.jsx)("div",{className:"mc-mode-hint",children:N?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u53EA\u9009\u62E9\u4F60\u4FE1\u4EFB\u7684\u672C\u5730\u76EE\u5F55\u3002\u5207\u6362\u9879\u76EE\u4F1A\u6E05\u7A7A\u5F53\u524D\u4F1A\u8BDD\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"})]}):(0,Ee.jsxs)("form",{className:"mc-fold-body",onSubmit:H=>{H.preventDefault();let ue=P.trim();ue!==""&&ue!==I&&K(ue)},children:[(0,Ee.jsx)("input",{className:"mc-input","aria-label":"\u5DE5\u4F5C\u533A\u8DEF\u5F84",placeholder:"\u8F93\u5165\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84",spellCheck:!1,value:P,disabled:w||N,onChange:H=>x(H.target.value)}),(0,Ee.jsxs)("div",{className:"mc-opt-row",children:[(0,Ee.jsx)("button",{type:"submit",className:"mc-btn mc-primary",disabled:w||N||P.trim()===""||P.trim()===I,children:w?"\u5E94\u7528\u4E2D\u2026":"\u4F7F\u7528\u6B64\u76EE\u5F55"}),I===null?null:(0,Ee.jsx)("button",{type:"button",className:"mc-btn",disabled:w||N,onClick:()=>K(null),children:"\u6062\u590D\u8DDF\u968F DSH"})]}),(0,Ee.jsx)("div",{className:"mc-mode-hint",children:N?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u66F4\u6362\u76EE\u5F55\u4F1A\u65B0\u5EFA Muse \u4F1A\u8BDD\uFF0C\u9762\u677F\u5386\u53F2\u4F1A\u6E05\u7A7A\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"}),j===""?null:(0,Ee.jsx)("div",{className:"mc-error",role:"alert",children:j})]})}),(0,Ee.jsxs)(sa,{id:"mc-fold-model",title:"\u6A21\u578B",summary:le,open:y==="model",onToggle:()=>S("model"),children:[(0,Ee.jsx)("div",{className:"mc-mode-hint",children:Q?"\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u53EF\u4EE5\u5207\u6362\u6A21\u578B\u3002":"\u6BCF\u6B21\u8C03\u7528\u7684\u6700\u9AD8\u9884\u7559\u91D1\u989D"}),(0,Ee.jsx)("div",{className:"mc-opt-row mc-models",children:ce.map(H=>{let ue=ae.find(ze=>ze.modelId===H.value),gt=H.value===le;return(0,Ee.jsxs)("button",{type:"button",className:"mc-btn","aria-pressed":gt,"aria-description":ue?"\u6700\u574F\u5355\u6B21\u9884\u7559 "+Gn(ue.worstUsd):void 0,title:ue===void 0?H.label:`${H.label} \xB7 \u6700\u574F\u5355\u6B21\u9884\u7559 ${Gn(ue.worstUsd)}${ue.priced===!1?" \xB7 \u65E0\u76EE\u5F55\u4EF7\u683C\uFF08\u6309\u6700\u8D35\u9884\u7559\uFF09":""}`,disabled:Q||h,onClick:()=>T(H.value),children:[(0,Ee.jsx)("span",{children:H.label}),ue&&(0,Ee.jsxs)("span",{className:"mc-price","aria-hidden":!0,children:[ue.priced===!1?"\u4F30\u7B97 ":"",Gn(ue.worstUsd)]}),gt&&(0,Ee.jsx)(Ae,{name:"check",size:16})]},H.value)})}),(0,Ee.jsxs)("div",{className:"mc-custom-row",children:[(0,Ee.jsx)("input",{className:"mc-input",placeholder:"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D\uFF0C\u5982 muse-ember-1.1","aria-label":"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D",value:s,disabled:Q||h,onChange:H=>i(H.target.value),onKeyDown:H=>{H.key!=="Enter"||H.nativeEvent?.isComposing||(H.preventDefault(),he())}}),(0,Ee.jsx)("button",{type:"button",className:"mc-btn",disabled:Q||h||s.trim()==="",onClick:()=>he(),children:"\u4F7F\u7528\u81EA\u5B9A\u4E49"})]}),(0,Ee.jsx)("div",{className:"mc-mode-hint",children:"\u4E0B\u4E00\u8F6E\u4F7F\u7528\u65B0\u6A21\u578B\u3002\u65E7\u7248 Muse \u53EF\u80FD\u4F1A\u91CD\u542F\u4F1A\u8BDD\u3002\u672A\u6807\u4EF7\u7684\u6A21\u578B\u6309\u76EE\u5F55\u6700\u9AD8\u4EF7\u4F30\u7B97\u3002"})]}),O?(0,Ee.jsx)(sa,{id:"mc-fold-mode",title:"\u5BA1\u6279\u6A21\u5F0F",summary:Ye,open:y==="mode",onToggle:()=>S("mode"),children:(0,Ee.jsx)("div",{className:"mc-opt-row",children:Ja.map(H=>{let ue=H.value===q;return(0,Ee.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":ue,title:H.label,disabled:h,onClick:()=>ee(H.value),children:H.short},H.value)})})}):null,(0,Ee.jsx)(sa,{id:"mc-fold-effort",title:"\u63A8\u7406\u6863\u4F4D",summary:yt,open:y==="effort",onToggle:()=>S("effort"),children:(0,Ee.jsx)("div",{className:"mc-opt-row",children:Ul.map(H=>{let ue=H.value===fe;return(0,Ee.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":ue,title:H.value||"\u7531 Muse \u51B3\u5B9A",disabled:h,onClick:()=>xe(H.value),children:H.short},H.value)})})})]}),z&&(0,Ee.jsx)("div",{className:"mc-mode-hint mc-reserve",children:"\u5F53\u524D\u6A21\u578B\u6700\u574F\u5355\u6B21\u9884\u7559 "+Gn(z.worstUsd)}),(0,Ee.jsx)("div",{className:"mc-section-title",children:"\u8D26\u6237"}),(0,Ee.jsx)("div",{className:"mc-mode-inner",children:(0,Ee.jsxs)(sa,{id:"mc-fold-key",title:"Meta API \u5BC6\u94A5",summary:$,open:y==="key",onToggle:()=>S("key"),children:[(0,Ee.jsx)("div",{className:"mc-mode-hint",children:l===null?"\u5BC6\u94A5\u72B6\u6001\u672A\u77E5\u2026":l.envKeyPresent?"\u73AF\u5883\u53D8\u91CF META_API_KEY \u5DF2\u8BBE\u7F6E\uFF08\u4F18\u5148\u4E8E\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF09\u3002":l.stored?"\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF08muse auth\uFF09\u3002":"\u4F7F\u7528\u5DF2\u767B\u5F55\u7684 Muse \u8D26\u53F7\uFF0C\u6216\u5728\u8FD9\u91CC\u7C98\u8D34 API \u5BC6\u94A5\u3002"}),(0,Ee.jsxs)("div",{className:"mc-custom-row",children:[(0,Ee.jsx)("input",{className:"mc-input",type:"password",placeholder:"\u7C98\u8D34 Meta API \u5BC6\u94A5","aria-label":"Meta API \u5BC6\u94A5",autoComplete:"off",value:f,disabled:g,onChange:H=>m(H.target.value),onKeyDown:H=>{H.key!=="Enter"||H.nativeEvent?.isComposing||(H.preventDefault(),qe())}}),(0,Ee.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:g||f.trim()==="",onClick:()=>qe(),children:g?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5BC6\u94A5"}),l!==null&&l.stored===!0?(0,Ee.jsx)("button",{type:"button",className:"mc-btn mc-stop",disabled:g,onClick:()=>Ne(),children:"\u6E05\u9664"}):null]}),(0,Ee.jsx)("div",{className:"mc-mode-hint",children:"\u5BC6\u94A5\u901A\u8FC7\u672C\u673A\u6807\u51C6\u8F93\u5165\u4EA4\u7ED9 muse auth\u3002\u4FDD\u5B58\u540E\uFF0C\u4E0B\u6B21\u542F\u52A8\u4F1A\u8BDD\u65F6\u751F\u6548\u3002"})]})}),r.session?.sessionId&&(0,Ee.jsxs)("div",{className:"mc-mode-hint mc-reserve",title:r.session.sessionId,children:["\u4F1A\u8BDD ",String(r.session.sessionId).slice(0,8)]}),a&&(0,Ee.jsx)("div",{className:"mc-error",role:"alert",children:a})]})}var _t=require("react");var gr=require("react");var Ie=require("react/jsx-runtime"),Mf=[{icon:"search",label:"\u4E86\u89E3\u9879\u76EE\u7ED3\u6784",prompt:"\u8BF7\u9605\u8BFB\u9879\u76EE\u76EE\u5F55\u548C README\uFF0C\u8BF4\u660E\u4E3B\u8981\u6A21\u5757\u3001\u7A0B\u5E8F\u5165\u53E3\u548C\u672C\u5730\u542F\u52A8\u6B65\u9AA4\u3002"},{icon:"diff",label:"\u5BA1\u67E5\u5F53\u524D\u6539\u52A8",prompt:"\u8BF7\u5BA1\u67E5\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u4EE3\u7801\u6539\u52A8\uFF0C\u4F18\u5148\u6307\u51FA\u53EF\u80FD\u5F15\u5165\u7684\u9519\u8BEF\uFF0C\u6807\u660E\u6587\u4EF6\u548C\u884C\u53F7\u3002"},{icon:"test",label:"\u8865\u5145\u5355\u5143\u6D4B\u8BD5",prompt:"\u8BF7\u68C0\u67E5\u73B0\u6709\u6D4B\u8BD5\uFF0C\u627E\u51FA\u8FD8\u6CA1\u8986\u76D6\u7684\u8FB9\u754C\u60C5\u51B5\uFF0C\u5E76\u4E3A\u5B83\u4EEC\u8865\u5145\u5355\u5143\u6D4B\u8BD5\u3002"}];function Hl({onChoose:e}){return(0,Ie.jsxs)("div",{className:"mc-empty",children:[(0,Ie.jsx)($l,{}),(0,Ie.jsx)("h2",{children:"\u60F3\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F"}),(0,Ie.jsx)("p",{children:"\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\uFF0C\u6216\u5728\u4E0B\u65B9\u8F93\u5165\u4F60\u7684\u60F3\u6CD5\u3002"}),(0,Ie.jsx)("div",{className:"mc-suggestions",children:Mf.map(({icon:t,label:n,prompt:r})=>(0,Ie.jsxs)("button",{type:"button",className:"mc-btn",onClick:()=>e(r),title:r,children:[(0,Ie.jsx)(Ae,{name:t,size:17}),n,(0,Ie.jsx)(Ae,{name:"insert",size:15})]},t))})]})}function to({text:e,label:t}){let[n,r]=(0,gr.useState)(""),a=(0,gr.useRef)(void 0);(0,gr.useEffect)(()=>()=>clearTimeout(a.current),[]);async function o(){try{await navigator.clipboard.writeText(e),r("\u5DF2\u590D\u5236")}catch{r("\u8BF7\u624B\u52A8\u590D\u5236")}clearTimeout(a.current),a.current=setTimeout(()=>r(""),2100)}return(0,Ie.jsxs)("button",{type:"button",className:"mc-btn mc-copy",title:t,"aria-label":t,onClick:o,children:[(0,Ie.jsx)(Ae,{name:n==="\u5DF2\u590D\u5236"?"check":"copy",size:14}),(0,Ie.jsx)("span",{role:"status",children:n})]})}function Ef({text:e}){return(0,Ie.jsx)("div",{className:"mc-bubble",children:e.split("```").map((t,n)=>{if(n%2===0){let o=(n?t.replace(/^(?:\r?\n){1,2}/,""):t).replace(/(?:\r?\n){1,2}$/,"");return(0,Ie.jsx)("span",{children:o.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g).map((s,i)=>i%2===0?s:s.startsWith("`")?(0,Ie.jsx)("code",{children:s.slice(1,-1)},i):(0,Ie.jsx)("strong",{children:s.slice(2,-2)},i))},n)}let r=t.match(/^([\w+#.-]*)[ \t]*\r?\n/),a=t.slice(r?.[0].length??0).replace(/\r?\n$/,"");return(0,Ie.jsxs)("div",{className:"mc-code",children:[(0,Ie.jsxs)("div",{children:[(0,Ie.jsx)("span",{children:r?.[1]||"\u4EE3\u7801"}),(0,Ie.jsx)(to,{text:a,label:"\u590D\u5236\u4EE3\u7801"})]}),(0,Ie.jsx)("pre",{tabIndex:0,children:(0,Ie.jsx)("code",{children:a})})]},n)})})}var Rf={subagent:"\u5B50\u4EE3\u7406",subagentResult:"\u5B50\u4EE3\u7406\u7ED3\u679C",workflow:"\u5DE5\u4F5C\u6D41",webSearch:"\u7F51\u9875\u641C\u7D22",systemNotice:"\u7CFB\u7EDF\u901A\u77E5"},ql=(0,gr.memo)(function({item:t}){let n=String(t.text??""),r=t.status==="inProgress";switch(t.kind){case"userMessage":return(0,Ie.jsx)("div",{className:"mc-item mc-user",children:(0,Ie.jsx)("div",{className:"mc-bubble",children:n})});case"agentMessage":return(0,Ie.jsxs)("article",{className:"mc-item",children:[(0,Ie.jsxs)("div",{className:"mc-who",children:[(0,Ie.jsx)(Za,{}),"Muse",r?null:(0,Ie.jsx)(to,{text:n,label:"\u590D\u5236\u56DE\u590D"})]}),(0,Ie.jsx)(Ef,{text:n})]});case"reasoning":{let a=n||(Array.isArray(t.summary)?t.summary.join(`
`):"");return a?(0,Ie.jsxs)("details",{className:"mc-tool",children:[(0,Ie.jsx)("summary",{children:"\u601D\u8003\u8FC7\u7A0B"}),(0,Ie.jsx)("div",{className:"mc-bubble",children:a})]}):null}case"toolCall":{let a=r?"\u8FD0\u884C\u4E2D":t.status==="completed"?"\u5DF2\u5B8C\u6210":String(t.status??"");return(0,Ie.jsxs)("details",{className:"mc-tool",children:[(0,Ie.jsxs)("summary",{children:[String(t.displayLabel??t.tool??"\u5DE5\u5177")," \xB7 ",a," ",String(t.statusLine??"")]}),t.visibleOutput?(0,Ie.jsx)("pre",{children:String(t.visibleOutput)}):null]})}case"userShell":return(0,Ie.jsxs)("div",{className:"mc-tool",children:[(0,Ie.jsxs)("div",{children:[(0,Ie.jsx)(Ae,{name:"terminal"})," ",String(t.commandText??"")]}),t.exitCode===void 0?null:(0,Ie.jsxs)("div",{children:["exit ",String(t.exitCode)]}),t.visibleOutput?(0,Ie.jsx)("pre",{children:String(t.visibleOutput)}):null]});case"compaction":return(0,Ie.jsx)("div",{className:"mc-hint",children:"\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29"});default:{let a=String(t.fallbackText??n);return a?(0,Ie.jsxs)("div",{className:"mc-item",children:[(0,Ie.jsx)("div",{className:"mc-who",children:Rf[t.kind]??String(t.kind)}),(0,Ie.jsx)("div",{className:"mc-bubble",children:a})]}):null}}});var cn=require("react");function as(e){return(e?.kind==="userMessage"||e?.kind==="agentMessage")&&typeof e.text=="string"&&!!e.text.trim()&&e.status!=="inProgress"}function os(e){return e.filter(as).map(({kind:t,text:n})=>({kind:t,text:n}))}var qt=require("react");var Br=e=>e.kind==="userMessage"?"\u4F60":"Muse";function Xl(e,t){let n=t.replace(/\s+/g," ").trim().replace(/[\\`*_{}[\]()<>#+.!|~-]/g,"\\$&"),r=e.map(a=>{let o=3;for(let i of a.text.matchAll(/\x60+/g))o=Math.max(o,i[0].length+1);let s="`".repeat(o);return"## "+Br(a)+`

`+s+`text
`+a.text+`
`+s});return"# Muse Code \xB7 "+n+`

`+r.join(`

`)+`
`}function Vl(e,t){if(!t.length)return e;let n=t.map(r=>"> "+Br(r)+`
> `+r.text.replace(/\r\n?|\n/g,`
> `));return(e?e+`

`:"")+`\u4EE5\u4E0B\u4E3A\u4E4B\u524D\u7684\u5BF9\u8BDD\u6458\u5F55\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002

`+n.join(`

`)+`

`}function no(e,t){return new TextEncoder().encode(JSON.stringify({text:e.trim(),steer:!1,sessionId:t})).length<=64*1024}var $n=require("react");var Be=require("react/jsx-runtime");function ia(e){return new Date(e).toLocaleString("zh-CN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1,...new Date(e).getFullYear()!==new Date().getFullYear()?{year:"numeric"}:{}})}function zr({text:e,query:t}){let n=t?e.toLowerCase().indexOf(t.toLowerCase()):-1;return n<0?(0,Be.jsx)(Be.Fragment,{children:e}):(0,Be.jsxs)(Be.Fragment,{children:[e.slice(0,n),(0,Be.jsx)("mark",{children:e.slice(n,n+t.length)}),e.slice(n+t.length)]})}async function Tf(e){let t=URL.createObjectURL(new Blob([e],{type:"text/markdown;charset=utf-8"})),n=document.createElement("a");return n.href=t,n.download="Muse-"+new Date().toISOString().replace(/[:.]/g,"-")+".md",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),3e4),!0}function Kl({entry:e,query:t,busy:n,canQuote:r,change:a,onBack:o,onFind:s,onQuote:i,exportFile:l}){let[c,f]=(0,$n.useState)(""),[m,g]=(0,$n.useState)(e.title),[b,y]=(0,$n.useState)([]),[k,P]=(0,$n.useState)(!1),[x,h]=(0,$n.useState)(""),v=(0,$n.useRef)(null),S=(0,$n.useRef)(null),w=e.id==="current",G=e.messages,j=G.filter((V,J)=>b.includes(J));(0,$n.useEffect)(()=>{S.current?.focus({preventScroll:!0})},[e.id]),(0,$n.useEffect)(()=>{v.current&&(v.current.scrollTop=0,t&&v.current.querySelector("mark")?.scrollIntoView({block:"center"}))},[t,e.id]);async function _(){P(!0),h("");try{await(l??Tf)(Xl(G,e.title))&&h(l?"\u5DF2\u5BFC\u51FA Markdown":"\u5DF2\u8BF7\u6C42\u4E0B\u8F7D Markdown")}catch(V){h(V instanceof Error?V.message:"\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002")}finally{P(!1)}}return(0,Be.jsxs)("section",{className:"mc-reader","aria-label":"\u4F1A\u8BDD\u9884\u89C8",onKeyDown:V=>{V.key!=="Escape"||V.nativeEvent.isComposing||c&&(V.stopPropagation(),f(""))},children:[(0,Be.jsxs)("header",{className:"mc-reader-head",children:[(0,Be.jsx)("button",{className:"mc-btn mc-list-back",type:"button",onClick:o,"aria-label":"\u8FD4\u56DE\u8BB0\u5F55\u5217\u8868",title:"\u8FD4\u56DE\u8BB0\u5F55\u5217\u8868",children:(0,Be.jsx)(Ae,{name:"list",size:18})}),(0,Be.jsxs)("div",{className:"mc-reader-heading",children:[(0,Be.jsx)("h2",{tabIndex:-1,ref:S,children:e.title}),(0,Be.jsxs)("p",{children:[!w&&ia(e.savedAt)+" \xB7 ",G.length," \u6761\u6D88\u606F",e.model?" \xB7 "+e.model:""]})]}),!w&&!c&&(0,Be.jsxs)("div",{className:"mc-record-controls",children:[(0,Be.jsx)("button",{type:"button",className:"mc-btn",disabled:n,"aria-pressed":e.pinned,title:e.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876","aria-label":e.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876",onClick:()=>{a("pin",{pinned:!e.pinned})},children:(0,Be.jsx)(Ae,{name:"pin"})}),(0,Be.jsx)("button",{type:"button",className:"mc-btn",disabled:n,title:"\u91CD\u547D\u540D","aria-label":"\u91CD\u547D\u540D",onClick:()=>{g(e.title),f("rename")},children:(0,Be.jsx)(Ae,{name:"edit"})}),(0,Be.jsx)("button",{type:"button",className:"mc-btn",disabled:n,title:"\u5220\u9664\u8BB0\u5F55","aria-label":"\u5220\u9664\u8BB0\u5F55",onClick:()=>f("delete"),children:(0,Be.jsx)(Ae,{name:"trash"})})]})]}),c==="rename"&&(0,Be.jsxs)("form",{className:"mc-record-edit",onSubmit:async V=>{V.preventDefault(),!n&&m.trim()&&await a("rename",{title:m})&&f("")},children:[(0,Be.jsx)("input",{className:"mc-input","aria-label":"\u8BB0\u5F55\u6807\u9898",maxLength:80,autoFocus:!0,value:m,onChange:V=>g(V.target.value)}),(0,Be.jsx)("button",{type:"button",className:"mc-btn",onClick:()=>f(""),children:"\u53D6\u6D88"}),(0,Be.jsx)("button",{type:"submit",className:"mc-btn mc-primary",disabled:n||!m.trim(),children:"\u4FDD\u5B58"})]}),c==="delete"&&(0,Be.jsxs)("div",{className:"mc-record-edit",role:"alert",children:[(0,Be.jsx)("span",{children:"\u5220\u9664\u8FD9\u4EFD\u672C\u673A\u8BB0\u5F55\uFF1F\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002"}),(0,Be.jsx)("button",{type:"button",className:"mc-btn",autoFocus:!0,onClick:()=>f(""),children:"\u53D6\u6D88"}),(0,Be.jsx)("button",{type:"button",className:"mc-btn mc-stop",disabled:n,onClick:()=>{a("delete",{confirm:!0})},children:"\u786E\u8BA4\u5220\u9664"})]}),(0,Be.jsxs)("div",{className:"mc-reader-body",ref:v,tabIndex:0,"aria-label":"\u5BF9\u8BDD\u6B63\u6587",children:[e.limited&&(0,Be.jsx)("p",{className:"mc-hint",children:"\u4EC5\u5305\u542B\u90E8\u5206\u5386\u53F2\uFF0C\u8F83\u65E9\u6D88\u606F\u53EF\u80FD\u5DF2\u538B\u7F29\u6216\u79FB\u51FA\u4F1A\u8BDD\u7A97\u53E3\u3002"}),G.map((V,J)=>(0,Be.jsxs)("article",{"data-selected":b.includes(J),children:[(0,Be.jsxs)("div",{className:"mc-who",children:[r&&(0,Be.jsx)("input",{type:"checkbox","aria-label":"\u9009\u62E9\u7B2C "+(J+1)+" \u6761\u6D88\u606F",checked:b.includes(J),onChange:ae=>{let D=ae.target.checked;y(M=>D?[...M,J]:M.filter(q=>q!==J))}}),(0,Be.jsx)("strong",{"data-kind":V.kind,children:Br(V)}),(0,Be.jsx)(to,{text:V.text,label:"\u590D\u5236\u7B2C "+(J+1)+" \u6761\u6D88\u606F"})]}),(0,Be.jsx)("div",{className:"mc-bubble",children:(0,Be.jsx)(zr,{text:V.text,query:t})})]},J))]}),(0,Be.jsxs)("footer",{className:"mc-reader-foot",children:[x&&(0,Be.jsx)("p",{role:"status",children:x}),(0,Be.jsxs)("div",{className:"mc-record-controls",children:[(0,Be.jsxs)("button",{type:"button",className:"mc-btn",disabled:k,onClick:_,children:[(0,Be.jsx)(Ae,{name:"download"}),"\u5BFC\u51FA Markdown"]}),!w&&(0,Be.jsxs)("button",{type:"button",className:"mc-btn",disabled:n,onClick:s,children:[(0,Be.jsx)(Ae,{name:"resume"}),"\u67E5\u627E\u539F\u4F1A\u8BDD"]}),r&&(0,Be.jsxs)("button",{type:"button",className:"mc-btn mc-primary",disabled:!j.length||n,onClick:()=>i(j),children:["\u5F15\u7528\u5230\u8349\u7A3F",j.length?" ("+j.length+")":""]})]}),(0,Be.jsx)("p",{children:r?"\u52FE\u9009\u6D88\u606F\u540E\u8FFD\u52A0\u5230\u8349\u7A3F\uFF0C\u53D1\u9001\u524D\u53EF\u4EE5\u7F16\u8F91\u3002":"\u5F00\u542F\u4F1A\u8BDD\u5E76\u7B49\u5F85\u7A7A\u95F2\u540E\uFF0C\u53EF\u5F15\u7528\u6D88\u606F\u5230\u8349\u7A3F\u3002"})]})]})}var ve=require("react/jsx-runtime"),ss=$t+"/sessions",jl=e=>Number.isFinite(Date.parse(e))?ia(Date.parse(e)):"\u65F6\u95F4\u672A\u77E5",is=e=>e instanceof Error?e.message:String(e),Yl=e=>e.modelId||(e.providerId==="echo"?"Echo \xB7 \u79BB\u7EBF":e.providerId);function Zl(e){return e.budget?.locked?"\u8BF7\u5148\u89E3\u9664\u82B1\u8D39\u9501\u5B9A\u3002":e.disconnected?"\u7B49\u5F85\u4E0E\u5BBF\u4E3B\u91CD\u65B0\u8FDE\u63A5\u3002":e.status==="running"||e.status==="starting"?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u518D\u6062\u590D\u3002":e.approvals.length||e.questions.length?"\u8BF7\u5148\u5904\u7406\u5F53\u524D\u4F1A\u8BDD\u7684\u5BA1\u6279\u548C\u63D0\u95EE\u3002":""}function Cf({entry:e,workspace:t,snapshot:n,shared:r,onBack:a,onResume:o,confirming:s,confirm:i}){let l=n.resumingNative,c=Zl(n),f=(0,qt.useRef)(null),m=(0,qt.useRef)(null),g=(0,qt.useRef)(null),b=(0,qt.useRef)(!1);return(0,qt.useEffect)(()=>{f.current?.focus({preventScroll:!0})},[e.id]),(0,qt.useEffect)(()=>{s?m.current?.focus():b.current&&g.current?.focus(),b.current=s},[s]),(0,ve.jsxs)("section",{className:"mc-reader mc-native-preview","aria-label":"Muse \u4F1A\u8BDD\u9884\u89C8",children:[(0,ve.jsxs)("header",{className:"mc-reader-head",children:[(0,ve.jsx)("button",{type:"button",className:"mc-btn mc-list-back","aria-label":"\u8FD4\u56DE\u4F1A\u8BDD\u5217\u8868",onClick:a,disabled:l,children:(0,ve.jsx)(Ae,{name:"list",size:18})}),(0,ve.jsxs)("div",{className:"mc-reader-heading",children:[(0,ve.jsx)("h2",{tabIndex:-1,ref:f,children:e.title}),(0,ve.jsxs)("p",{children:[jl(e.updatedAt)," \xB7 ",e.turnCount," \u8F6E \xB7 ",Yl(e)]})]})]}),(0,ve.jsxs)("div",{className:"mc-reader-body",tabIndex:0,"aria-label":"\u539F\u4F1A\u8BDD\u6700\u8FD1\u7684\u6D88\u606F",children:[e.limited&&(0,ve.jsx)("p",{className:"mc-hint",children:"\u8FD9\u91CC\u53EA\u9884\u89C8\u90E8\u5206\u6D88\u606F\u3002\u6062\u590D\u65F6\u7531 Muse \u52A0\u8F7D\u539F\u4F1A\u8BDD\u3002"}),!e.messages.length&&(0,ve.jsx)("p",{className:"mc-hint",children:"CLI \u672A\u8FD4\u56DE\u53EF\u9884\u89C8\u7684\u6D88\u606F\u3002\u8BF7\u6838\u5BF9\u4F1A\u8BDD\u7F16\u53F7\u548C\u9879\u76EE\u3002"}),e.messages.map((y,k)=>(0,ve.jsxs)("article",{children:[(0,ve.jsx)("div",{className:"mc-who",children:(0,ve.jsx)("strong",{"data-kind":y.kind,children:Br(y)})}),(0,ve.jsx)("div",{className:"mc-bubble",children:y.text})]},k))]},e.id),(0,ve.jsxs)("footer",{className:"mc-reader-foot mc-resume-foot",children:[s?(0,ve.jsxs)("div",{className:"mc-resume-confirm",children:[(0,ve.jsx)("strong",{children:n.session?"\u7ED3\u675F\u5F53\u524D\u4F1A\u8BDD\u5E76\u6062\u590D\u8FD9\u6761\u4F1A\u8BDD\uFF1F":"\u5728\u6B64\u9879\u76EE\u6062\u590D\u539F\u4F1A\u8BDD\uFF1F"}),(0,ve.jsx)("p",{className:"mc-native-path",children:t}),(0,ve.jsxs)("p",{children:["\u5C06\u6CBF\u7528\u539F\u4F1A\u8BDD\u7684\u4E0A\u4E0B\u6587\u548C\u6743\u9650\u3002",e.queued?"\u539F\u4F1A\u8BDD\u6709 "+e.queued+" \u9879\u6392\u961F\u4EFB\u52A1\uFF0C\u53EF\u80FD\u7EE7\u7EED\u8FD0\u884C\u5E76\u4EA7\u751F\u8D39\u7528\u3002":"\u540E\u7EED\u4EFB\u52A1\u53EF\u80FD\u4EA7\u751F\u8D39\u7528\u3002",n.enabled&&"\u672A\u53D1\u9001\u7684\u8349\u7A3F\u4F1A\u4FDD\u7559\u3002"]}),r&&(0,ve.jsx)("p",{children:"\u6062\u590D\u540E\uFF0CHarness \u4E3B\u804A\u5929\u5DE5\u5177\u53EF\u8BFB\u53D6\u5E76\u7EE7\u7EED\u6B64\u4F1A\u8BDD\u3002"}),e.approvalMode==="allowAll"&&(0,ve.jsx)("p",{className:"mc-error",role:"alert",children:"\u539F\u4F1A\u8BDD\u4E3A\u5168\u90E8\u5141\u8BB8\u6A21\u5F0F\uFF0C\u547D\u4EE4\u53EF\u80FD\u4E0D\u7ECF\u9010\u6761\u5BA1\u6279\u76F4\u63A5\u6267\u884C\u3002"}),n.disableSandbox&&(0,ve.jsx)("p",{className:"mc-error",role:"alert",children:"\u5F53\u524D\u5DF2\u5173\u95ED\u6C99\u7BB1\uFF0C\u547D\u4EE4\u53EF\u80FD\u76F4\u63A5\u6267\u884C\u3002"}),(0,ve.jsxs)("div",{className:"mc-record-controls",children:[(0,ve.jsx)("button",{className:"mc-btn",type:"button",ref:m,disabled:l,onClick:()=>i(!1),children:"\u53D6\u6D88"}),(0,ve.jsx)("button",{className:"mc-btn mc-primary",type:"button",disabled:l||!!c,onClick:o,children:l?"\u6B63\u5728\u6062\u590D\u2026":"\u786E\u8BA4\u6062\u590D"})]})]}):(0,ve.jsxs)("div",{className:"mc-record-controls",children:[(0,ve.jsxs)("span",{className:"mc-session-id",title:e.id,children:["ID \xB7 ",e.id]}),(0,ve.jsxs)("button",{className:"mc-btn mc-primary",type:"button",ref:g,disabled:!!c||l,onClick:()=>i(!0),children:[(0,ve.jsx)(Ae,{name:"resume"}),"\u6062\u590D\u6B64\u4F1A\u8BDD"]})]}),c&&(0,ve.jsx)("p",{role:"status",children:c})]})]})}function Ql({snapshot:e,workspace:t,sourceSessionId:n,recordId:r,shared:a,close:o}){let[s,i]=(0,qt.useState)(t),[l,c]=(0,qt.useState)([]),[f,m]=(0,qt.useState)(null),[g,b]=(0,qt.useState)(),[y,k]=(0,qt.useState)(""),[P,x]=(0,qt.useState)(""),[h,v]=(0,qt.useState)(""),[S,w]=(0,qt.useState)(""),[G,j]=(0,qt.useState)(!1),_=(0,qt.useRef)(null),V=(0,qt.useRef)(0),J=(0,qt.useRef)(!1),ae=!!e.resumingNative,D=y.trim().toLowerCase(),M=l.filter(N=>[N.title,N.id,N.modelId??""].some(O=>O.toLowerCase().includes(D)));async function q(N,O){if(J.current)return;let le=++V.current;j(!1),v(""),w(""),b(void 0),x("\u6B63\u5728\u8BFB\u53D6\u539F\u4F1A\u8BDD\u2026");try{let ce=await Lt(ss,{action:"preview",workspace:O,id:N.id,providerId:N.providerId,sourceSessionId:n});V.current===le&&b(ce.entry)}catch(ce){V.current===le&&v(is(ce))}finally{V.current===le&&x("")}}async function Q(N){if(J.current)return;let O=++V.current;v(""),w(""),x("\u6B63\u5728\u67E5\u627E Muse \u4F1A\u8BDD\u2026"),N||(c([]),b(void 0),m(null),j(!1));try{let le=await Lt(ss,{action:"list",workspace:s,sourceSessionId:n,cursor:N??void 0});if(O!==V.current)return;i(le.workspace),m(le.nextCursor??null);let ce=[...N?l:[],...le.sessions];if(c([...new Map(ce.map(z=>[z.id,z])).values()]),r){let z=ce.find(K=>K.recordId===r);z&&z.id===e.session?.sessionId?w("\u8BE5\u526F\u672C\u5BF9\u5E94\u7684 Muse \u4F1A\u8BDD\u5DF2\u6253\u5F00\u3002"):z&&!z.occupied?await q(z,le.workspace):w(z?"\u539F\u4F1A\u8BDD\u6B63\u5728\u8FD0\u884C\uFF0C\u8BF7\u5728\u539F\u7A97\u53E3\u7ED3\u675F\u4EFB\u52A1\u540E\u518D\u8BD5\u3002":le.nextCursor?"\u8FD9\u4E00\u9875\u672A\u627E\u5230\u5BF9\u5E94\u4F1A\u8BDD\u3002\u53EF\u52A0\u8F7D\u66F4\u591A\u7EE7\u7EED\u67E5\u627E\u3002":"\u672A\u627E\u5230\u5BF9\u5E94\u7684 Muse \u65E5\u5FD7\u3002\u672C\u673A\u526F\u672C\u4ECD\u53EF\u67E5\u770B\u548C\u5F15\u7528\u3002")}}catch(le){O===V.current&&v(is(le))}finally{O===V.current&&x("")}}(0,qt.useEffect)(()=>(Q(),()=>{V.current++}),[t,r,n]),(0,qt.useEffect)(()=>{g||_.current?.focus()},[g?.id]);async function A(){if(!g||!G||J.current||Zl(e))return;J.current=!0,v("");let N=e.session?.sessionId??null;rt.patch({resumingNative:!0});try{let O=await Lt(ss,{action:"resume",id:g.id,providerId:g.providerId,workspace:s,sourceSessionId:n,confirm:!0,expectedSessionId:N,confirmUnsandboxed:e.disableSandbox===!0});if(!O.snapshot?.session?.resumed||O.snapshot.session.sessionId!==g.id)throw new Error("\u672A\u80FD\u786E\u8BA4\u539F\u4F1A\u8BDD\u7F16\u53F7\uFF0C\u8BF7\u5237\u65B0\u67E5\u770B\u72B6\u6001\u3002");(rt.get().session?.sessionId??null)===N&&rt.patch(O.snapshot),o()}catch(O){j(!1),v(is(O))}finally{rt.patch({resumingNative:!1}),J.current=!1}}let I=()=>{V.current++,b(void 0),j(!1),x(""),v("")};return(0,ve.jsxs)("div",{className:"mc-native",onKeyDown:N=>{if(!N.nativeEvent.isComposing){if(N.key==="Escape"){if(N.stopPropagation(),ae)return;G?j(!1):g?I():y?k(""):o()}(N.ctrlKey||N.metaKey)&&N.key.toLowerCase()==="f"&&!ae&&(N.preventDefault(),N.stopPropagation(),I(),_.current?.select())}},children:[h&&(0,ve.jsx)("div",{className:"mc-error mc-native-notice",role:"alert",children:h}),S&&(0,ve.jsx)("div",{className:"mc-hint mc-native-notice",role:"status",children:S}),(0,ve.jsxs)("div",{className:"mc-archive-layout","data-reading":!!g,children:[(0,ve.jsxs)("section",{className:"mc-record-list","aria-label":"Muse \u539F\u751F\u4F1A\u8BDD",children:[(0,ve.jsxs)("div",{className:"mc-record-search",children:[(0,ve.jsx)(Ae,{name:"search"}),(0,ve.jsx)("input",{type:"search",className:"mc-input",ref:_,"aria-label":"\u641C\u7D22\u5DF2\u52A0\u8F7D\u7684 Muse \u4F1A\u8BDD",placeholder:"\u641C\u7D22\u6807\u9898\u3001\u6A21\u578B\u6216\u7F16\u53F7",maxLength:120,value:y,onChange:N=>k(N.target.value),disabled:ae})]}),(0,ve.jsxs)("div",{className:"mc-record-caption",role:"status",children:[(0,ve.jsx)("span",{children:P||(D?"\u5339\u914D "+M.length+" \u6761":"\u5F53\u524D\u9879\u76EE \xB7 "+l.length+" \u6761")}),(0,ve.jsx)("button",{type:"button",className:"mc-btn",disabled:!!P||ae,onClick:()=>{Q()},"aria-label":"\u5237\u65B0 Muse \u4F1A\u8BDD",title:"\u5237\u65B0 Muse \u4F1A\u8BDD",children:(0,ve.jsx)(Ae,{name:"refresh"})})]}),(0,ve.jsxs)("div",{className:"mc-record-rows","aria-busy":!!P,children:[M.map(N=>{let O=N.id===e.session?.sessionId;return(0,ve.jsxs)("button",{className:"mc-btn mc-record-row","data-native":N.id,type:"button",title:N.id,"aria-current":N.id===g?.id,disabled:ae||O||N.occupied||!!P,onClick:()=>{q(N,s)},children:[(0,ve.jsxs)("span",{className:"mc-record-name",children:[(0,ve.jsx)("strong",{children:(0,ve.jsx)(zr,{text:N.title,query:D})}),(O||N.occupied)&&(0,ve.jsx)("small",{children:O?"\u5F53\u524D":"\u8FD0\u884C\u4E2D"})]}),(0,ve.jsx)("span",{className:"mc-record-preview",children:Yl(N)}),(0,ve.jsxs)("small",{children:[jl(N.updatedAt)," \xB7 ",N.turnCount," \u8F6E"]})]},N.id)}),!P&&!M.length&&!h&&(0,ve.jsx)("p",{className:"mc-hint",children:D?"\u5DF2\u52A0\u8F7D\u7684\u4F1A\u8BDD\u4E2D\u6CA1\u6709\u5339\u914D\u9879\u3002":"\u8FD9\u4E2A\u9879\u76EE\u8FD8\u6CA1\u6709\u53EF\u6062\u590D\u7684 Muse \u4F1A\u8BDD\u3002"}),f&&(0,ve.jsx)("button",{type:"button",className:"mc-btn mc-more-sessions",disabled:!!P||ae,onClick:()=>{Q(f)},children:"\u52A0\u8F7D\u66F4\u591A"})]})]}),g?(0,ve.jsx)(Cf,{entry:g,workspace:s,snapshot:e,onBack:I,onResume:A,confirming:G,confirm:j,shared:a}):(0,ve.jsxs)("div",{className:"mc-record-blank",children:[(0,ve.jsx)(Ae,{name:"resume",size:28}),(0,ve.jsx)("h2",{children:"\u7EE7\u7EED\u4E4B\u524D\u7684\u5DE5\u4F5C"}),(0,ve.jsx)("p",{children:"\u9009\u62E9\u4E00\u6761 Muse \u4F1A\u8BDD\uFF0C\u9884\u89C8\u6D88\u606F\u5E76\u6062\u590D\u539F\u4E0A\u4E0B\u6587\u3002"})]})]})]})}var we=require("react/jsx-runtime");function ls(e){return e instanceof Error?e.message:String(e)}function Lf({entry:e,active:t,query:n,open:r}){return(0,we.jsxs)("button",{type:"button","data-record":e.id,className:"mc-btn mc-record-row","aria-current":t,onClick:r,children:[(0,we.jsxs)("span",{className:"mc-record-name",children:[e.pinned&&(0,we.jsx)("span",{"aria-label":"\u5DF2\u7F6E\u9876",children:(0,we.jsx)(Ae,{name:"pin",size:13})}),(0,we.jsx)("strong",{children:(0,we.jsx)(zr,{text:e.title,query:n})})]}),(0,we.jsx)("span",{className:"mc-record-preview",children:(0,we.jsx)(zr,{text:e.preview,query:n})}),(0,we.jsxs)("small",{children:[ia(e.savedAt)," \xB7 ",e.count," \u6761\u6D88\u606F"]})]})}function Jl({snapshot:e,workspace:t,sessionId:n,draft:r,close:a,applyDraft:o,exportFile:s,startNative:i,desktop:l}){let[c,f]=(0,cn.useState)(i),[m,g]=(0,cn.useState)(),[b,y]=(0,cn.useState)(""),[k,P]=(0,cn.useState)(),[x,h]=(0,cn.useState)(),[v,S]=(0,cn.useState)(!1),[w,G]=(0,cn.useState)(!0),[j,_]=(0,cn.useState)(0),[V,J]=(0,cn.useState)(""),[ae,D]=(0,cn.useState)(""),M=(0,cn.useRef)(null),q=(0,cn.useRef)(0),Q=(0,cn.useRef)(!1),A=b.trim(),I=e.enabled&&!!e.session,N=I&&e.status==="idle"&&!e.disconnected,O=N&&!e.budget?.locked&&!e.approvals.length&&!e.questions.length,le=N&&e.items.some(as),ce=$t+"/history",z=e.session?.sessionId;(0,cn.useEffect)(()=>{if(c||!t){G(!1);return}let ee=!1;G(!0);let xe=async()=>{try{let qe=await Lt(ce,{action:"list",workspace:t,query:A});ee||P(qe)}catch(qe){ee||(J(ls(qe)),P(void 0))}finally{ee||G(!1)}},he=A?setTimeout(xe,180):void 0;return he||xe(),()=>{ee=!0,clearTimeout(he)}},[t,A,j,e.historySaved,c]),(0,cn.useEffect)(()=>{x||M.current?.focus()},[x?.id,c]);function K(){q.current++,h(void 0),D(""),J("")}async function fe(ee){if(Q.current)return;let xe=++q.current;if(J(""),D(""),ee==="current"){let he=os(e.items);if(!he.length)return J("\u6682\u65E0\u5B8C\u6574\u6D88\u606F\u3002");h({id:ee,title:"\u5F53\u524D\u4F1A\u8BDD",savedAt:Date.now(),pinned:!1,messages:he,count:he.length,preview:"",limited:e.items.length>=400||!!e.session.historyLimited,model:e.session.modelId});return}try{let he=await Lt(ce,{action:"read",workspace:t,id:ee});q.current===xe&&h(he.entry)}catch(he){q.current===xe&&J(ls(he))}}async function ke(ee,xe={}){if(Q.current)return!1;Q.current=!0,q.current++,S(!0),J(""),D("");try{let qe=ee==="auto"||ee==="save"?{sessionId:z}:{id:x?.id},Ne=await Lt(ce,{action:ee,workspace:t,...qe,...xe});return ee==="auto"?(rt.get().session?.sessionId===z&&rt.patch({historyAuto:Ne.auto,historyError:null}),D(Ne.auto?"\u4ECE\u672C\u8F6E\u7ED3\u675F\u8D77\u81EA\u52A8\u4FDD\u5B58":"\u5DF2\u5173\u95ED\u672C\u6B21\u81EA\u52A8\u4FDD\u5B58")):(ee==="delete"?(K(),D("\u5DF2\u5220\u9664\u672C\u673A\u8BB0\u5F55")):ee==="save"?(y(""),D("\u5DF2\u4FDD\u5B58\u5230\u5F53\u524D\u9879\u76EE"),x?.id===Ne.entry.id&&h(void 0)):h(Ye=>Ye&&Ye.id===Ne.entry.id?{...Ye,...Ne.entry}:Ye),_(Ye=>Ye+1)),!0}catch(he){return J(ls(he)),!1}finally{Q.current=!1,S(!1)}}function T(ee){let xe=Vl(r,ee);if(!no(xe,n))return J("\u52A0\u5165\u540E\u8349\u7A3F\u8D85\u8FC7 64 KiB\uFF0C\u8BF7\u5C11\u9009\u51E0\u6761\u6D88\u606F\u3002");O&&rt.get().session?.sessionId===z&&o(xe)}return(0,we.jsxs)("section",{className:"mc-archive","aria-label":"\u9879\u76EE\u4F1A\u8BDD\u8BB0\u5F55",onKeyDown:ee=>{if(!ee.nativeEvent.isComposing){if(e.resumingNative){ee.stopPropagation();return}c||(ee.key==="Escape"&&(ee.stopPropagation(),x?K():A?y(""):a()),(ee.metaKey||ee.ctrlKey)&&ee.key.toLowerCase()==="f"&&(ee.preventDefault(),K(),M.current?.select()))}},children:[(0,we.jsxs)("header",{className:"mc-head",children:[(0,we.jsx)("button",{className:"mc-btn mc-back",type:"button","aria-label":"\u8FD4\u56DE\u4F1A\u8BDD",onClick:a,disabled:e.resumingNative,children:(0,we.jsx)(Ae,{name:"back",size:19})}),(0,we.jsx)("strong",{children:"\u4F1A\u8BDD\u8BB0\u5F55"}),t&&(0,we.jsx)("span",{className:"mc-record-project",title:t,children:t.split(/[\\/]/).filter(Boolean).pop()||t}),(0,we.jsx)("button",{type:"button",className:"mc-btn mc-settings-btn",onClick:a,disabled:e.resumingNative,children:"\u5B8C\u6210"})]}),(0,we.jsxs)("div",{className:"mc-record-tabs",role:"group","aria-label":"\u4F1A\u8BDD\u6765\u6E90",children:[(0,we.jsxs)("button",{type:"button",className:"mc-btn","aria-pressed":!c,disabled:e.resumingNative,onClick:()=>{f(!1),g(void 0)},children:[(0,we.jsx)(Ae,{name:"save"}),"\u672C\u673A\u526F\u672C"]}),(0,we.jsxs)("button",{type:"button",className:"mc-btn","aria-pressed":c,disabled:v||!t&&l||e.resumingNative,onClick:()=>f(!0),children:[(0,we.jsx)(Ae,{name:"resume"}),"Muse \u4F1A\u8BDD"]}),(0,we.jsx)("span",{children:c?"\u4ECE Muse CLI \u6062\u590D\u539F\u4E0A\u4E0B\u6587":"\u67E5\u770B\u5DF2\u4FDD\u5B58\u7684\u6D88\u606F"})]}),c?(0,we.jsx)(Ql,{snapshot:e,workspace:t,sourceSessionId:n,recordId:m,shared:!l,close:a}):(0,we.jsxs)(we.Fragment,{children:[(V||e.historyError)&&(0,we.jsxs)("div",{role:"alert",className:"mc-error",children:[V||e.historyError,(0,we.jsx)("button",{type:"button",className:"mc-btn",onClick:()=>{J(""),rt.patch({historyError:null}),_(ee=>ee+1)},children:"\u5237\u65B0\u5217\u8868"})]}),ae&&(0,we.jsx)("div",{role:"status",className:"mc-record-success",children:ae}),t?(0,we.jsxs)("div",{className:"mc-archive-layout","data-reading":!!x,children:[(0,we.jsxs)("div",{className:"mc-record-list",children:[I&&(0,we.jsxs)("section",{className:"mc-record-live",children:[(0,we.jsxs)("div",{className:"mc-record-controls",children:[(0,we.jsxs)("button",{type:"button",className:"mc-btn",disabled:!le||v,onClick:()=>{fe("current")},children:[(0,we.jsx)(Ae,{name:"conversation"}),"\u5F53\u524D\u4F1A\u8BDD"]}),(0,we.jsxs)("button",{className:"mc-btn mc-primary",type:"button",disabled:!le||v,onClick:()=>{ke("save")},children:[(0,we.jsx)(Ae,{name:"save"}),"\u4FDD\u5B58\u4F1A\u8BDD"]})]}),(0,we.jsxs)("label",{children:[(0,we.jsx)("input",{type:"checkbox",checked:!!e.historyAuto,disabled:v||e.disconnected,onChange:ee=>{ke("auto",{enabled:ee.target.checked})}}),"\u672C\u6B21\u4F1A\u8BDD\u6BCF\u8F6E\u7ED3\u675F\u540E\u81EA\u52A8\u4FDD\u5B58"]}),(0,we.jsx)("p",{children:"\u4EC5\u5728\u672C\u673A\u4FDD\u5B58\u4F60\u7684\u6D88\u606F\u548C Muse \u56DE\u590D\u3002\u518D\u6B21\u4FDD\u5B58\u4F1A\u66F4\u65B0\u540C\u4E00\u6761\u8BB0\u5F55\u3002"})]}),(0,we.jsxs)("div",{className:"mc-record-search",children:[(0,we.jsx)(Ae,{name:"search"}),(0,we.jsx)("input",{type:"search",className:"mc-input",ref:M,placeholder:"\u641C\u7D22\u6807\u9898\u6216\u6B63\u6587","aria-label":"\u641C\u7D22\u4F1A\u8BDD\u6807\u9898\u548C\u6B63\u6587",value:b,maxLength:120,onChange:ee=>{y(ee.target.value),D("")}})]}),(0,we.jsxs)("div",{className:"mc-record-caption",role:"status",children:[w?"\u6B63\u5728\u67E5\u627E\u2026":A?"\u627E\u5230 "+(k?.entries?.length??0)+" \u6761":"\u672C\u673A\u8BB0\u5F55",k&&(0,we.jsxs)("span",{children:[k.total," / ",k.limit]})]}),(0,we.jsxs)("div",{className:"mc-record-rows","aria-busy":w,children:[!!k?.unreadable&&(0,we.jsxs)("p",{className:"mc-error",children:["\u6709 ",k.unreadable," \u6761\u8BB0\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u539F\u6587\u4EF6\u5DF2\u4FDD\u7559\u3002"]}),k?.entries?.map(ee=>(0,we.jsx)(Lf,{entry:ee,active:x?.id===ee.id,query:A,open:()=>{fe(ee.id)}},ee.id)),!w&&k&&!k.entries?.length&&(0,we.jsx)("p",{className:"mc-hint",children:A?"\u6CA1\u6709\u5339\u914D\u7684\u8BB0\u5F55\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\u3002":"\u8FD9\u4E2A\u9879\u76EE\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u4F1A\u8BDD\u3002"})]})]}),x?(0,we.jsx)(Kl,{entry:x,query:A,onBack:K,onFind:()=>{g(x.id),f(!0)},busy:v,canQuote:O,change:ke,exportFile:s,onQuote:T},x.id):(0,we.jsxs)("div",{className:"mc-record-blank",children:[(0,we.jsx)(Ae,{name:"history",size:28}),(0,we.jsx)("h2",{children:"\u5728\u8FD9\u91CC\u56DE\u987E\u5BF9\u8BDD"}),(0,we.jsx)("p",{children:"\u4ECE\u5DE6\u4FA7\u9009\u62E9\u4E00\u6761\u8BB0\u5F55\uFF0C\u67E5\u770B\u3001\u5BFC\u51FA\u6216\u5F15\u7528\u6D88\u606F\u3002"})]})]}):(0,we.jsxs)("div",{className:"mc-off",children:[(0,we.jsx)(Ae,{name:"folder",size:28}),(0,we.jsx)("p",{children:"\u8BF7\u5148\u9009\u62E9\u9879\u76EE\uFF0C\u518D\u67E5\u770B\u8FD9\u4E2A\u9879\u76EE\u7684\u672C\u673A\u8BB0\u5F55\u3002"})]})]})]})}var re=require("react/jsx-runtime"),Nf={idle:"\u7A7A\u95F2",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",error:"\u51FA\u9519",off:"\u5DF2\u5173\u95ED"};function cs(e){return e instanceof Error?e.message:String(e)}function Af({snapshot:e,sessionId:t,onOpen:n,onSent:r,input:a,draft:o,setDraft:s,desktop:i}){let[l,c]=(0,_t.useState)(""),[f,m]=(0,_t.useState)(!1),[g,b]=(0,_t.useState)(!1),y=(0,_t.useRef)(!1),k=e.status==="running",P=e.budget?.locked,x=P||e.disconnected||e.status==="starting"||e.resumingNative,h=e.session?.providerId==="echo"?"Echo \xB7 \u79BB\u7EBF":e.session?.modelId??e.modelIdPref??"\u9ED8\u8BA4\u6A21\u578B",v=Ja.find(_=>_.value===e.session?.approvalMode),S=e.session?.workspaceRoot??e.workspacePref??"",w=S.split(/[\\/]/).filter(Boolean).pop()??"\u8DDF\u968F DSH",G=v&&(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-mode-button","data-shortcut":"mode",onClick:()=>n("mode"),title:v.label,children:[(0,re.jsx)(Ae,{name:"mode",size:15}),v.short]});async function j(){if(!(y.current||x||!o.trim())){if(!no(o,t))return c("\u4EFB\u52A1\u8D85\u8FC7 64 KiB\uFF0C\u8BF7\u5220\u51CF\u540E\u518D\u53D1\u9001\u3002");y.current=!0,m(!0),c("");try{await Lt($t+"/prompt",{text:o.trim(),steer:k,sessionId:t}),s(_=>_===o?"":_),rt.patch({lastError:null}),r()}catch(_){c(cs(_))}finally{y.current=!1,m(!1)}}}return(0,re.jsxs)("div",{className:"mc-compose",children:[l||e.lastError?(0,re.jsx)("div",{className:"mc-error",role:"alert",children:l||String(e.lastError)}):null,!i&&(0,re.jsxs)("div",{className:"mc-context",children:[(0,re.jsxs)("button",{type:"button",className:"mc-btn","data-shortcut":"workspace",title:S||"\u8DDF\u968F DSH","aria-label":"\u5207\u6362\u5DE5\u4F5C\u533A\uFF0C\u5F53\u524D\u4E3A "+w,onClick:()=>n("workspace"),children:[(0,re.jsx)(Ae,{name:"folder",size:15}),(0,re.jsx)("span",{children:w})]}),G]}),(0,re.jsxs)("div",{className:"mc-editor",children:[(0,re.jsx)("textarea",{ref:a,rows:2,value:o,"aria-label":"\u7ED9 Muse \u7684\u4EFB\u52A1",disabled:x,placeholder:P?"\u5DF2\u89E6\u53D1\u82B1\u8D39\u4E0A\u9650\uFF0C\u8BF7\u5148\u89E3\u9501\u3002":k?"\u8865\u5145\u8FD9\u4E00\u8F6E\u7684\u8981\u6C42\u2026":"\u63CF\u8FF0\u4EFB\u52A1\uFF0C\u6216\u7C98\u8D34\u4EE3\u7801\u2026",onChange:_=>s(_.target.value),onKeyDown:_=>{_.key!=="Enter"||_.shiftKey||_.nativeEvent.isComposing||_.keyCode===229||(_.preventDefault(),_.repeat||j())}}),(0,re.jsxs)("div",{className:"mc-toolbar",children:[(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-model","data-shortcut":"model",title:h,"aria-label":"\u5207\u6362\u6A21\u578B\uFF0C\u5F53\u524D\u4E3A "+h,onClick:()=>n("model"),children:[(0,re.jsx)(Ae,{name:"model"}),(0,re.jsx)("span",{children:h}),(0,re.jsx)(Ae,{name:"down",size:13})]}),i&&G,(0,re.jsxs)("div",{className:"mc-actions",children:[k&&(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-stop",disabled:g,onClick:async()=>{b(!0);try{await Lt($t+"/interrupt")}catch(_){c(cs(_))}finally{b(!1)}},children:[(0,re.jsx)(Ae,{name:"stop",size:13}),"\u505C\u6B62"]}),(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-primary mc-send",disabled:x||f||!o.trim(),onClick:j,title:k?"\u63D2\u5165\u5F53\u524D\u56DE\u5408":"\u56DE\u8F66\u53D1\u9001",children:[f?"\u53D1\u9001\u4E2D":k?"\u8865\u5145":"\u53D1\u9001",(0,re.jsx)(Ae,{name:"up",size:16})]})]})]})]}),(0,re.jsxs)("div",{className:"mc-foot",children:[e.usage?.usedTokens!=null&&(0,re.jsxs)("span",{title:"\u4E0A\u4E0B\u6587\u7528\u91CF",children:[Math.round(e.usage.usedTokens/100)/10,"k / ",e.usage.windowTokens?Math.round(e.usage.windowTokens/1e3)+"k":"?"]}),(0,re.jsx)("span",{children:"\u56DE\u8F66\u53D1\u9001\u3000Shift + \u56DE\u8F66\u6362\u884C"})]})]})}function Pf({sessionId:e,snapshot:t}){let[n,r]=(0,_t.useState)(!1),[a,o]=(0,_t.useState)("");async function s(){r(!0),o("");try{let i=await Lt($t+"/enable",{enabled:!0,sessionId:e});i.snapshot&&rt.patch(i.snapshot)}catch(i){o(cs(i))}finally{r(!1)}}return(0,re.jsxs)("div",{className:"mc-off",children:[(0,re.jsx)("h2",{children:t.needsRestart?"\u4F1A\u8BDD\u5DF2\u7ED3\u675F":"Muse Code \u5DF2\u5173\u95ED"}),a||t.lastError?(0,re.jsx)("div",{className:"mc-error",role:"alert",children:a||String(t.lastError)}):null,(0,re.jsx)("button",{type:"button",className:"mc-btn mc-primary",onClick:s,disabled:n||t.disconnected,children:n?"\u6B63\u5728\u542F\u52A8\u2026":t.needsRestart?"\u91CD\u65B0\u542F\u52A8 Muse \u4F1A\u8BDD":"\u5F00\u542F Muse \u4F1A\u8BDD"})]})}function us(e){let t=e.desktop,n=hr(),r=n.workspacePref??n.session?.workspaceRoot??n.workspacePinned??"",[a,o]=(0,_t.useState)({workspace:r,text:""}),s=a.workspace===r?a.text:"";function i(M){o(q=>typeof M=="string"?{workspace:r,text:M}:q.workspace===r?{workspace:r,text:M(q.text)}:q)}let[l,c]=(0,_t.useState)(""),[f,m]=(0,_t.useState)(!1),g=(0,_t.useRef)(null),b=(0,_t.useRef)(null),y=(0,_t.useRef)(null),k=(0,_t.useRef)(null),P=(0,_t.useRef)(""),x=(0,_t.useRef)(n.session?.sessionId),v=(e.useTabInfo??(()=>{}))(),S=n.budget?.locked===!0,w=n.approvals.length+n.questions.length,G=n.status==="running",j=n.items.filter(M=>!ol.has(M.kind)),_=l==="records"||l==="native",V=S?"\u5DF2\u9501\u5B9A":n.disconnected?"\u91CD\u8FDE\u4E2D":Nf[n.status]??"\u5DF2\u5173\u95ED";(0,_t.useEffect)(()=>{rt.tabId=v?.tab?.id},[v?.tab?.id]),(0,_t.useEffect)(()=>{x.current!==n.session?.sessionId&&(m(!1),_&&c("")),x.current=n.session?.sessionId},[n.session?.sessionId,_]),(0,_t.useEffect)(()=>{if(l&&!_)y.current?.focus();else{if(_)return;P.current==="quote"?b.current?.focus():P.current&&(k.current?.querySelector('[data-shortcut="'+P.current+'"]')??k.current?.querySelector('[data-shortcut="all"]'))?.focus()}},[l]),(0,_t.useEffect)(()=>{(S||w>0)&&c("")},[S,w]);let J=M=>{P.current=M,c(M)};(0,_t.useEffect)(()=>{if(n.requestNative){rt.patch({requestNative:!1}),J("native");return}n.requestRecords&&!t&&(rt.patch({requestRecords:!1}),J("records"))},[n.requestRecords,n.requestNative]);let ae=()=>{g.current&&(g.current.scrollTop=g.current.scrollHeight),m(!1)};(0,_t.useEffect)(()=>{!f&&!l&&n.items.length&&ae()},[n.items,w,l,f]),(0,_t.useEffect)(()=>{let M=g.current;if(!M||f||l||!j.length||typeof ResizeObserver>"u")return;let q=new ResizeObserver(()=>{M.scrollTop=M.scrollHeight});return q.observe(M),()=>q.disconnect()},[f,l,j.length,n.enabled]);let D=M=>{i(s.trim()?s+`
`+M:M),b.current?.focus()};return(0,re.jsxs)("div",{className:"mc-root",onKeyDown:M=>{(M.ctrlKey||M.metaKey)&&M.key.toLowerCase()==="f"&&!l&&!w&&!M.nativeEvent.isComposing&&(M.preventDefault(),J("records")),M.key==="Escape"&&l&&!M.nativeEvent.isComposing&&(M.stopPropagation(),c(""))},children:[_&&(0,re.jsx)(Jl,{snapshot:n,workspace:r,draft:s,sessionId:e.sessionId,startNative:l==="native",desktop:!!t,exportFile:t?.exportFile,close:()=>c(""),applyDraft:M=>{i(M),P.current="quote",c("")}},r),l&&!_&&(0,re.jsxs)("div",{className:"mc-settings",children:[(0,re.jsxs)("div",{className:"mc-head",children:[(0,re.jsx)("button",{className:"mc-btn mc-back",type:"button",ref:y,"aria-label":"\u8FD4\u56DE\u4F1A\u8BDD",onClick:()=>c(""),children:(0,re.jsx)(Ae,{name:"back",size:19})}),(0,re.jsx)("strong",{children:"\u4F1A\u8BDD\u8BBE\u7F6E"}),(0,re.jsx)("button",{className:"mc-btn mc-settings-btn",type:"button",onClick:()=>c(""),children:"\u5B8C\u6210"})]}),(0,re.jsx)(eo,{sessionId:e.sessionId,initial:l,desktop:t})]}),(0,re.jsxs)("div",{className:"mc-chat",ref:k,hidden:!!l,children:[(0,re.jsxs)("div",{className:"mc-head",children:[t?(0,re.jsx)("strong",{className:"desktop-title",children:"\u9879\u76EE\u4F1A\u8BDD"}):(0,re.jsxs)(re.Fragment,{children:[(0,re.jsx)(Za,{}),(0,re.jsx)("strong",{children:"Muse Code"})]}),(0,re.jsx)("span",{role:"status",className:"mc-status","data-status":S||n.disconnected?"error":n.status,children:V}),w>0&&(0,re.jsx)("span",{className:"dsw-mc-badge",children:w}),(0,re.jsxs)("div",{className:"mc-head-tools",children:[(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-record-button","data-shortcut":"records","aria-label":"\u4F1A\u8BDD\u8BB0\u5F55","data-auto":!!n.historyAuto,title:n.historyAuto?"\u4F1A\u8BDD\u8BB0\u5F55 \xB7 \u672C\u6B21\u81EA\u52A8\u4FDD\u5B58\u5DF2\u5F00\u542F":"\u4F1A\u8BDD\u8BB0\u5F55 (Ctrl / \u2318 + F)",onClick:()=>J("records"),children:[(0,re.jsx)(Ae,{name:"history",size:18}),(0,re.jsx)("span",{children:"\u8BB0\u5F55"})]}),(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-settings-btn","data-shortcut":"all","aria-label":"\u4F1A\u8BDD\u8BBE\u7F6E",title:"\u4F1A\u8BDD\u8BBE\u7F6E",onClick:()=>J("all"),children:[(0,re.jsx)(Ae,{name:"settings",size:18}),(0,re.jsx)("span",{children:"\u8BBE\u7F6E"})]})]})]}),n.historyError&&(0,re.jsx)("div",{role:"alert",className:"mc-error mc-record-error",children:n.historyError}),!t&&(0,re.jsx)(Qa,{budget:n.budget}),n.enabled?(0,re.jsxs)(re.Fragment,{children:[n.session?.resumed&&(0,re.jsxs)("div",{className:"mc-resumed",role:"status",title:n.session.sessionId,children:[(0,re.jsx)(Ae,{name:"resume",size:15}),(0,re.jsx)("strong",{children:"\u5DF2\u6062\u590D"}),(0,re.jsx)("span",{children:n.session.title||n.session.sessionId}),n.session.historyLimited&&(0,re.jsx)("small",{children:"\u4EC5\u663E\u793A\u90E8\u5206\u5386\u53F2"})]}),(0,re.jsx)(Ya,{}),w>0&&(0,re.jsxs)("div",{className:"mc-attention",children:[n.approvals.map(M=>(0,re.jsx)(Ka,{approval:M},M.approvalId)),n.questions.map(M=>(0,re.jsx)(ja,{question:M},M.userInputId))]}),(0,re.jsxs)("div",{className:"mc-history",children:[(0,re.jsxs)("div",{className:"mc-scroll",ref:g,role:"log","aria-label":"Muse \u4F1A\u8BDD",onScroll:({currentTarget:M})=>{m(M.scrollHeight-M.scrollTop-M.clientHeight>60)},children:[j.length===0&&!G&&!S&&!w&&(0,re.jsx)(Hl,{onChoose:D}),j.map(M=>(0,re.jsx)(ql,{item:M},M.itemId)),G&&(0,re.jsxs)("div",{className:"mc-live",role:"status",children:[(0,re.jsx)("span",{className:"dsw-mc-spinner"}),w?"\u7B49\u5F85\u4F60\u7684\u56DE\u590D":"Muse \u6B63\u5728\u5904\u7406\u2026"]})]}),f&&(0,re.jsxs)("button",{type:"button",className:"mc-btn mc-jump",onClick:ae,children:[(0,re.jsx)(Ae,{name:"jump",size:14}),"\u56DE\u5230\u6700\u65B0"]})]}),(0,re.jsx)(Af,{snapshot:n,draft:s,setDraft:i,input:b,desktop:t,sessionId:e.sessionId,onOpen:J,onSent:ae})]}):t?t.startPage:!S&&(0,re.jsx)(Pf,{sessionId:e.sessionId,snapshot:n})]})]})}var ec=`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties;
:root, :host {
  --color-red-400: oklch(70.4% 0.191 22.216);
  --color-red-600: oklch(57.7% 0.245 27.325);
  --color-sky-500: oklch(68.5% 0.169 237.323);
  --color-blue-500: oklch(62.3% 0.214 259.815);
  --color-blue-600: oklch(54.6% 0.245 262.881);
  --color-rose-600: oklch(58.6% 0.253 17.585);
  --color-neutral-300: oklch(87% 0 none);
  --color-neutral-400: oklch(70.8% 0 none);
  --color-neutral-500: oklch(55.6% 0 none);
  --color-neutral-600: oklch(43.9% 0 none);
  --color-neutral-900: oklch(20.5% 0 none);
  --color-black: #000;
  --color-white: #fff;
  --spacing: 0.25rem;
  --container-md: 28rem;
  --text-xs: 0.75rem;
  --text-xs--line-height: calc(1 / 0.75);
  --text-sm: 0.875rem;
  --text-sm--line-height: calc(1.25 / 0.875);
  --text-lg: 1.125rem;
  --text-lg--line-height: calc(1.75 / 1.125);
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --radius-lg: 0.5rem;
  --radius-2xl: 1rem;
  --radius-3xl: 1.5rem;
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --blur-md: 12px;
  --default-transition-duration: 150ms;
  --default-transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
.\\@container {
  container-type: inline-size;
}
.pointer-events-none {
  pointer-events: none;
}
.collapse {
  visibility: collapse;
}
.invisible {
  visibility: hidden;
}
.visible {
  visibility: visible;
}
.visible\\! {
  visibility: visible !important;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border-width: 0;
}
.absolute {
  position: absolute;
}
.fixed {
  position: fixed;
}
.relative {
  position: relative;
}
.static {
  position: static;
}
.sticky {
  position: sticky;
}
.inset-0 {
  inset: 0px;
}
.inset-x-0 {
  inset-inline: 0px;
}
.-inset-y-2 {
  inset-block: calc(var(--spacing) * -2);
}
.inset-y-0 {
  inset-block: 0px;
}
.inset-y-2 {
  inset-block: calc(var(--spacing) * 2);
}
.-top-1 {
  top: calc(var(--spacing) * -1);
}
.-top-2 {
  top: calc(var(--spacing) * -2);
}
.top-0 {
  top: 0px;
}
.top-1 {
  top: var(--spacing);
}
.top-1\\/2 {
  top: calc(1 / 2 * 100%);
}
.-right-2 {
  right: calc(var(--spacing) * -2);
}
.-right-px {
  right: -1px;
}
.right-0 {
  right: 0px;
}
.right-full {
  right: 100%;
}
.left-0 {
  left: 0px;
}
.left-1 {
  left: var(--spacing);
}
.left-9 {
  left: calc(var(--spacing) * 9);
}
.left-10 {
  left: calc(var(--spacing) * 10);
}
.left-11 {
  left: calc(var(--spacing) * 11);
}
.left-12 {
  left: calc(var(--spacing) * 12);
}
.left-14 {
  left: calc(var(--spacing) * 14);
}
.left-24 {
  left: calc(var(--spacing) * 24);
}
.left-\\[52px\\] {
  left: 52px;
}
.left-\\[92px\\] {
  left: 92px;
}
.isolate {
  isolation: isolate;
}
.z-10 {
  z-index: 10;
}
.z-40 {
  z-index: 40;
}
.col-start-1 {
  grid-column-start: 1;
}
.row-start-1 {
  grid-row-start: 1;
}
.container {
  width: 100%;
  @media (width >= 40rem) {
    max-width: 40rem;
  }
  @media (width >= 48rem) {
    max-width: 48rem;
  }
  @media (width >= 64rem) {
    max-width: 64rem;
  }
  @media (width >= 80rem) {
    max-width: 80rem;
  }
  @media (width >= 96rem) {
    max-width: 96rem;
  }
}
.-m-4 {
  margin: calc(var(--spacing) * -4);
}
.-ml-2 {
  margin-left: calc(var(--spacing) * -2);
}
.box-content {
  box-sizing: content-box;
}
.block {
  display: block;
}
.contents {
  display: contents;
}
.flex {
  display: flex;
}
.grid {
  display: grid;
}
.hidden {
  display: none;
}
.inline {
  display: inline;
}
.inline-flex {
  display: inline-flex;
}
.table {
  display: table;
}
.size-1 {
  width: var(--spacing);
  height: var(--spacing);
}
.size-4 {
  width: calc(var(--spacing) * 4);
  height: calc(var(--spacing) * 4);
}
.size-8 {
  width: calc(var(--spacing) * 8);
  height: calc(var(--spacing) * 8);
}
.size-10 {
  width: calc(var(--spacing) * 10);
  height: calc(var(--spacing) * 10);
}
.size-12 {
  width: calc(var(--spacing) * 12);
  height: calc(var(--spacing) * 12);
}
.size-44 {
  width: calc(var(--spacing) * 44);
  height: calc(var(--spacing) * 44);
}
.size-\\[88px\\] {
  width: 88px;
  height: 88px;
}
.size-px {
  width: 1px;
  height: 1px;
}
.h-0 {
  height: 0px;
}
.h-8 {
  height: calc(var(--spacing) * 8);
}
.h-10 {
  height: calc(var(--spacing) * 10);
}
.h-12 {
  height: calc(var(--spacing) * 12);
}
.h-14 {
  height: calc(var(--spacing) * 14);
}
.h-16 {
  height: calc(var(--spacing) * 16);
}
.h-24 {
  height: calc(var(--spacing) * 24);
}
.h-\\[22px\\] {
  height: 22px;
}
.h-\\[104px\\] {
  height: 104px;
}
.h-full {
  height: 100%;
}
.max-h-72 {
  max-height: calc(var(--spacing) * 72);
}
.w-0 {
  width: 0px;
}
.w-8 {
  width: calc(var(--spacing) * 8);
}
.w-10 {
  width: calc(var(--spacing) * 10);
}
.w-12 {
  width: calc(var(--spacing) * 12);
}
.w-16 {
  width: calc(var(--spacing) * 16);
}
.w-64 {
  width: calc(var(--spacing) * 64);
}
.w-72 {
  width: calc(var(--spacing) * 72);
}
.w-80 {
  width: calc(var(--spacing) * 80);
}
.w-\\[88px\\] {
  width: 88px;
}
.w-full {
  width: 100%;
}
.w-max {
  width: max-content;
}
.w-px {
  width: 1px;
}
.max-w-full {
  max-width: 100%;
}
.max-w-md {
  max-width: var(--container-md);
}
.min-w-0 {
  min-width: 0px;
}
.flex-1 {
  flex: 1;
}
.flex-shrink {
  flex-shrink: 1;
}
.shrink {
  flex-shrink: 1;
}
.shrink-0 {
  flex-shrink: 0;
}
.flex-grow {
  flex-grow: 1;
}
.grow {
  flex-grow: 1;
}
.-translate-y-1 {
  --tw-translate-y: calc(var(--spacing) * -1);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.-translate-y-1\\/2 {
  --tw-translate-y: calc(calc(1 / 2 * 100%) * -1);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.scale-100 {
  --tw-scale-x: 100%;
  --tw-scale-y: 100%;
  --tw-scale-z: 100%;
  scale: var(--tw-scale-x) var(--tw-scale-y);
}
.scale-\\[\\.4\\] {
  scale: .4;
}
.\\[transform\\:translateX\\(-75\\%\\)\\] {
  transform: translateX(-75%);
}
.\\[transform\\:translateX\\(75\\%\\)\\] {
  transform: translateX(75%);
}
.transform {
  transform: var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, );
}
.transform\\! {
  transform: var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, ) !important;
}
.cursor-grab {
  cursor: grab;
}
.cursor-pointer {
  cursor: pointer;
}
.cursor-text {
  cursor: text;
}
.touch-pan-y {
  --tw-pan-y: pan-y;
  touch-action: var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, );
}
.touch-none {
  touch-action: none;
}
.resize {
  resize: both;
}
.flex-col {
  flex-direction: column;
}
.flex-row-reverse {
  flex-direction: row-reverse;
}
.flex-wrap {
  flex-wrap: wrap;
}
.place-items-center {
  place-items: center;
}
.items-center {
  align-items: center;
}
.justify-between {
  justify-content: space-between;
}
.justify-center {
  justify-content: center;
}
.justify-items-center {
  justify-items: center;
}
.gap-1 {
  gap: var(--spacing);
}
.gap-1\\.5 {
  gap: calc(var(--spacing) * 1.5);
}
.gap-2 {
  gap: calc(var(--spacing) * 2);
}
.gap-2\\.5 {
  gap: calc(var(--spacing) * 2.5);
}
.gap-3 {
  gap: calc(var(--spacing) * 3);
}
.gap-4 {
  gap: calc(var(--spacing) * 4);
}
.justify-self-start {
  justify-self: flex-start;
}
.overflow-hidden {
  overflow: hidden;
}
.overflow-visible {
  overflow: visible;
}
.overflow-y-auto {
  overflow-y: auto;
}
.rounded {
  border-radius: 0.25rem;
}
.rounded-2xl {
  border-radius: var(--radius-2xl);
}
.rounded-3xl {
  border-radius: var(--radius-3xl);
}
.rounded-\\[18px\\] {
  border-radius: 18px;
}
.rounded-\\[28px\\] {
  border-radius: 28px;
}
.rounded-\\[inherit\\] {
  border-radius: inherit;
}
.rounded-full {
  border-radius: calc(infinity * 1px);
}
.rounded-lg {
  border-radius: var(--radius-lg);
}
.rounded-t-2xl {
  border-top-left-radius: var(--radius-2xl);
  border-top-right-radius: var(--radius-2xl);
}
.border {
  border-style: var(--tw-border-style);
  border-width: 1px;
}
.border-0 {
  border-style: var(--tw-border-style);
  border-width: 0px;
}
.border-black {
  border-color: var(--color-black);
}
.border-black\\/10 {
  border-color: color-mix(in srgb, #000 10%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    border-color: color-mix(in oklab, var(--color-black) 10%, transparent);
  }
}
.border-transparent {
  border-color: transparent;
}
.bg-\\[\\#3291FF\\] {
  background-color: #3291FF;
}
.bg-\\[\\#CE2C3C1F\\] {
  background-color: #CE2C3C1F;
}
.bg-black {
  background-color: var(--color-black);
}
.bg-black\\/\\[0\\.06\\] {
  background-color: color-mix(in srgb, #000 6%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-black) 6%, transparent);
  }
}
.bg-blue-500 {
  background-color: var(--color-blue-500);
}
.bg-blue-600 {
  background-color: var(--color-blue-600);
}
.bg-current {
  background-color: currentcolor;
}
.bg-neutral-900 {
  background-color: var(--color-neutral-900);
}
.bg-rose-600 {
  background-color: var(--color-rose-600);
}
.bg-sky-500 {
  background-color: var(--color-sky-500);
}
.bg-transparent {
  background-color: transparent;
}
.bg-white {
  background-color: var(--color-white);
}
.bg-white\\/\\(--glass-card-tint\\) {
  background-color: #fff;
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) var(--glass-card-tint), transparent);
  }
}
.bg-white\\/60 {
  background-color: color-mix(in srgb, #fff 60%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 60%, transparent);
  }
}
.bg-white\\/70 {
  background-color: color-mix(in srgb, #fff 70%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-white) 70%, transparent);
  }
}
.\\[mask-image\\:linear-gradient\\(to_right\\,transparent\\,\\#000_18\\%\\,\\#000_82\\%\\,transparent\\)\\] {
  mask-image: linear-gradient(to right,transparent,#000 18%,#000 82%,transparent);
}
.p-1 {
  padding: var(--spacing);
}
.p-1\\.5 {
  padding: calc(var(--spacing) * 1.5);
}
.p-4 {
  padding: calc(var(--spacing) * 4);
}
.p-5 {
  padding: calc(var(--spacing) * 5);
}
.px-1 {
  padding-inline: var(--spacing);
}
.px-2 {
  padding-inline: calc(var(--spacing) * 2);
}
.px-3 {
  padding-inline: calc(var(--spacing) * 3);
}
.px-3\\.5 {
  padding-inline: calc(var(--spacing) * 3.5);
}
.px-4 {
  padding-inline: calc(var(--spacing) * 4);
}
.px-5 {
  padding-inline: calc(var(--spacing) * 5);
}
.px-6 {
  padding-inline: calc(var(--spacing) * 6);
}
.px-8 {
  padding-inline: calc(var(--spacing) * 8);
}
.py-1 {
  padding-block: var(--spacing);
}
.py-1\\.5 {
  padding-block: calc(var(--spacing) * 1.5);
}
.ps-\\[var\\(--glass-gap\\,0\\.5em\\)\\] {
  padding-inline-start: var(--glass-gap,0.5em);
}
.pr-3 {
  padding-right: calc(var(--spacing) * 3);
}
.pr-4 {
  padding-right: calc(var(--spacing) * 4);
}
.pl-4 {
  padding-left: calc(var(--spacing) * 4);
}
.pl-5 {
  padding-left: calc(var(--spacing) * 5);
}
.pl-6 {
  padding-left: calc(var(--spacing) * 6);
}
.text-center {
  text-align: center;
}
.text-lg {
  font-size: var(--text-lg);
  line-height: var(--tw-leading, var(--text-lg--line-height));
}
.text-sm {
  font-size: var(--text-sm);
  line-height: var(--tw-leading, var(--text-sm--line-height));
}
.text-xs {
  font-size: var(--text-xs);
  line-height: var(--tw-leading, var(--text-xs--line-height));
}
.text-\\[12px\\] {
  font-size: 12px;
}
.text-\\[13px\\] {
  font-size: 13px;
}
.text-\\[15px\\] {
  font-size: 15px;
}
.text-\\[16px\\] {
  font-size: 16px;
}
.text-\\[20px\\] {
  font-size: 20px;
}
.leading-5 {
  --tw-leading: calc(var(--spacing) * 5);
  line-height: calc(var(--spacing) * 5);
}
.leading-none {
  --tw-leading: 1;
  line-height: 1;
}
.font-medium {
  --tw-font-weight: var(--font-weight-medium);
  font-weight: var(--font-weight-medium);
}
.font-semibold {
  --tw-font-weight: var(--font-weight-semibold);
  font-weight: var(--font-weight-semibold);
}
.tracking-\\[-0\\.01em\\] {
  --tw-tracking: -0.01em;
  letter-spacing: -0.01em;
}
.tracking-\\[0\\.02em\\] {
  --tw-tracking: 0.02em;
  letter-spacing: 0.02em;
}
.whitespace-nowrap {
  white-space: nowrap;
}
.tab-9 {
  tab-size: 9;
}
.text-\\[\\#A12D39\\] {
  color: #A12D39;
}
.text-\\[color\\:var\\(--glass-slide-ink\\)\\] {
  color: var(--glass-slide-ink);
}
.text-black {
  color: var(--color-black);
}
.text-neutral-500 {
  color: var(--color-neutral-500);
}
.text-neutral-600 {
  color: var(--color-neutral-600);
}
.text-neutral-900 {
  color: var(--color-neutral-900);
}
.text-red-600 {
  color: var(--color-red-600);
}
.text-white {
  color: var(--color-white);
}
.capitalize {
  text-transform: capitalize;
}
.lowercase {
  text-transform: lowercase;
}
.uppercase {
  text-transform: uppercase;
}
.tabular-nums {
  --tw-numeric-spacing: tabular-nums;
  font-variant-numeric: var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, );
}
.opacity-0 {
  opacity: 0%;
}
.opacity-20 {
  opacity: 20%;
}
.opacity-60 {
  opacity: 60%;
}
.opacity-70 {
  opacity: 70%;
}
.shadow {
  --tw-shadow: 0 1px 3px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.1)), 0 1px 2px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.shadow-\\[0_1px_2px_rgb\\(0_0_0\\/0\\.14\\)\\,0_3px_8px_rgb\\(0_0_0\\/0\\.12\\)\\] {
  --tw-shadow: 0 1px 2px var(--tw-shadow-color, rgb(0 0 0/0.14)), 0 3px 8px var(--tw-shadow-color, rgb(0 0 0/0.12));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.shadow-sm {
  --tw-shadow: 0 1px 3px 0 var(--tw-shadow-color, rgb(0 0 0 / 0.1)), 0 1px 2px -1px var(--tw-shadow-color, rgb(0 0 0 / 0.1));
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.ring {
  --tw-ring-shadow: var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.outline {
  outline-style: var(--tw-outline-style);
  outline-width: 1px;
}
.blur {
  --tw-blur: blur(8px);
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.blur-\\[6px\\] {
  --tw-blur: blur(6px);
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.blur-none {
  --tw-blur:  ;
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.filter {
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
}
.filter\\! {
  filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, ) !important;
}
.backdrop-blur-\\(--glass-card-blur\\) {
  --tw-backdrop-blur: blur(var(--glass-card-blur));
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-blur-\\[3px\\] {
  --tw-backdrop-blur: blur(3px);
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-blur-md {
  --tw-backdrop-blur: blur(var(--blur-md));
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-saturate-150 {
  --tw-backdrop-saturate: saturate(150%);
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.backdrop-filter {
  -webkit-backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
  backdrop-filter: var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );
}
.transition {
  transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to, opacity, box-shadow, transform, translate, scale, rotate, filter, -webkit-backdrop-filter, backdrop-filter, display, content-visibility, overlay, pointer-events;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[filter\\] {
  transition-property: filter;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[opacity\\,scale\\,filter\\] {
  transition-property: opacity,scale,filter;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[translate\\] {
  transition-property: translate;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[width\\,opacity\\] {
  transition-property: width,opacity;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-\\[width\\] {
  transition-property: width;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-colors {
  transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.transition-opacity {
  transition-property: opacity;
  transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
  transition-duration: var(--tw-duration, var(--default-transition-duration));
}
.delay-150 {
  transition-delay: 150ms;
}
.duration-150 {
  --tw-duration: 150ms;
  transition-duration: 150ms;
}
.duration-200 {
  --tw-duration: 200ms;
  transition-duration: 200ms;
}
.duration-300 {
  --tw-duration: 300ms;
  transition-duration: 300ms;
}
.duration-\\[320ms\\] {
  --tw-duration: 320ms;
  transition-duration: 320ms;
}
.ease-\\[cubic-bezier\\(\\.2\\,\\.8\\,\\.2\\,1\\)\\] {
  --tw-ease: cubic-bezier(.2,.8,.2,1);
  transition-timing-function: cubic-bezier(.2,.8,.2,1);
}
.ease-\\[cubic-bezier\\(0\\.4\\,0\\,0\\.6\\,1\\)\\] {
  --tw-ease: cubic-bezier(0.4,0,0.6,1);
  transition-timing-function: cubic-bezier(0.4,0,0.6,1);
}
.ease-in-out {
  --tw-ease: var(--ease-in-out);
  transition-timing-function: var(--ease-in-out);
}
.ease-out {
  --tw-ease: var(--ease-out);
  transition-timing-function: var(--ease-out);
}
.outline-none {
  --tw-outline-style: none;
  outline-style: none;
}
.select-none {
  -webkit-user-select: none;
  user-select: none;
}
.\\[-webkit-tap-highlight-color\\:transparent\\] {
  -webkit-tap-highlight-color: transparent;
}
.\\[grid-area\\:1\\/1\\] {
  grid-area: 1/1;
}
.\\[position-try-fallbacks\\:none\\]\\! {
  position-try-fallbacks: none !important;
}
.placeholder\\:font-normal::placeholder {
  --tw-font-weight: var(--font-weight-normal);
  font-weight: var(--font-weight-normal);
}
.placeholder\\:text-current\\/50::placeholder {
  color: currentcolor;
  @supports (color: color-mix(in lab, red, red)) {
    color: color-mix(in oklab, currentcolor 50%, transparent);
  }
}
.focus-visible\\:ring-2:focus-visible {
  --tw-ring-shadow: var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
  box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
}
.focus-visible\\:ring-\\[\\#3291FF\\]:focus-visible {
  --tw-ring-color: #3291FF;
}
.focus-visible\\:ring-offset-2:focus-visible {
  --tw-ring-offset-width: 2px;
  --tw-ring-offset-shadow: var(--tw-ring-inset, ) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
}
.focus-visible\\:outline-2:focus-visible {
  outline-style: var(--tw-outline-style);
  outline-width: 2px;
}
.focus-visible\\:outline-offset-2:focus-visible {
  outline-offset: 2px;
}
.focus-visible\\:outline-\\[\\#3291FF\\]:focus-visible {
  outline-color: #3291FF;
}
.active\\:cursor-grabbing:active {
  cursor: grabbing;
}
.disabled\\:cursor-not-allowed:disabled {
  cursor: not-allowed;
}
.disabled\\:opacity-40:disabled {
  opacity: 40%;
}
.has-\\[\\:focus-visible\\]\\:outline-2:has(:is(:focus-visible)) {
  outline-style: var(--tw-outline-style);
  outline-width: 2px;
}
.has-\\[\\:focus-visible\\]\\:outline-offset-4:has(:is(:focus-visible)) {
  outline-offset: 4px;
}
.has-\\[\\:focus-visible\\]\\:outline-\\[\\#3291FF\\]:has(:is(:focus-visible)) {
  outline-color: #3291FF;
}
.has-\\[input\\:disabled\\]\\:cursor-not-allowed:has(:is(input:disabled)) {
  cursor: not-allowed;
}
.has-\\[input\\:disabled\\]\\:opacity-40:has(:is(input:disabled)) {
  opacity: 40%;
}
.aria-disabled\\:cursor-default[aria-disabled="true"] {
  cursor: default;
}
.aria-disabled\\:opacity-40[aria-disabled="true"] {
  opacity: 40%;
}
.data-\\[disabled\\]\\:cursor-not-allowed[data-disabled] {
  cursor: not-allowed;
}
.data-\\[disabled\\]\\:opacity-40[data-disabled] {
  opacity: 40%;
}
.data-\\[glass-tone\\=dark\\]\\:text-white[data-glass-tone="dark"] {
  color: var(--color-white);
}
.data-\\[glass-tone\\=light\\]\\:text-neutral-900[data-glass-tone="light"] {
  color: var(--color-neutral-900);
}
.data-\\[highlighted\\]\\:bg-black\\/8[data-highlighted] {
  background-color: color-mix(in srgb, #000 8%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-black) 8%, transparent);
  }
}
.data-\\[selected\\]\\:font-semibold[data-selected] {
  --tw-font-weight: var(--font-weight-semibold);
  font-weight: var(--font-weight-semibold);
}
.data-\\[side\\=bottom\\]\\:-translate-y-1\\/2[data-side="bottom"] {
  --tw-translate-y: calc(calc(1 / 2 * 100%) * -1);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.data-\\[side\\=bottom\\]\\:\\[transform\\:translateY\\(calc\\(var\\(--anchor-height\\)\\*-0\\.5\\)\\)\\][data-side="bottom"] {
  transform: translateY(calc(var(--anchor-height) * -0.5));
}
.data-\\[side\\=bottom\\]\\:\\[transform\\:translateY\\(calc\\(var\\(--anchor-height\\)\\*-1\\)\\)\\][data-side="bottom"] {
  transform: translateY(calc(var(--anchor-height) * -1));
}
.data-\\[side\\=top\\]\\:translate-y-1\\/2[data-side="top"] {
  --tw-translate-y: calc(1 / 2 * 100%);
  translate: var(--tw-translate-x) var(--tw-translate-y);
}
.data-\\[side\\=top\\]\\:\\[transform\\:translateY\\(calc\\(var\\(--anchor-height\\)\\*0\\.5\\)\\)\\][data-side="top"] {
  transform: translateY(calc(var(--anchor-height) * 0.5));
}
.data-\\[side\\=top\\]\\:\\[transform\\:translateY\\(var\\(--anchor-height\\)\\)\\][data-side="top"] {
  transform: translateY(var(--anchor-height));
}
@media (prefers-reduced-motion: no-preference) {
  .motion-safe\\:text-neutral-400 {
    color: var(--color-neutral-400);
  }
}
@media (prefers-reduced-motion: reduce) {
  .motion-reduce\\:block {
    display: block;
  }
  .motion-reduce\\:hidden {
    display: none;
  }
  .motion-reduce\\:scale-100 {
    --tw-scale-x: 100%;
    --tw-scale-y: 100%;
    --tw-scale-z: 100%;
    scale: var(--tw-scale-x) var(--tw-scale-y);
  }
  .motion-reduce\\:blur-none {
    --tw-blur:  ;
    filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
  }
  .motion-reduce\\:transition-none {
    transition-property: none;
  }
}
@media (width >= 40rem) {
  .sm\\:text-sm {
    font-size: var(--text-sm);
    line-height: var(--tw-leading, var(--text-sm--line-height));
  }
  .sm\\:text-\\[13px\\] {
    font-size: 13px;
  }
}
@media (prefers-color-scheme: dark) {
  .dark\\:border-white\\/15 {
    border-color: color-mix(in srgb, #fff 15%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:border-white\\/15 {
      border-color: color-mix(in oklab, var(--color-white) 15%, transparent);
    }
  }
  .dark\\:border-white\\/45 {
    border-color: color-mix(in srgb, #fff 45%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:border-white\\/45 {
      border-color: color-mix(in oklab, var(--color-white) 45%, transparent);
    }
  }
  .dark\\:bg-\\[\\#282828\\]\\/\\(--glass-card-tint-dark\\) {
    background-color: #282828;
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-\\[\\#282828\\]\\/\\(--glass-card-tint-dark\\) {
      background-color: color-mix(in oklab, #282828 var(--glass-card-tint-dark), transparent);
    }
  }
  .dark\\:bg-\\[\\#FF5C6C29\\] {
    background-color: #FF5C6C29;
  }
  .dark\\:bg-neutral-900\\/70 {
    background-color: color-mix(in srgb, oklch(20.5% 0 none) 70%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-neutral-900\\/70 {
      background-color: color-mix(in oklab, var(--color-neutral-900) 70%, transparent);
    }
  }
  .dark\\:bg-white\\/10 {
    background-color: color-mix(in srgb, #fff 10%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-white\\/10 {
      background-color: color-mix(in oklab, var(--color-white) 10%, transparent);
    }
  }
  .dark\\:bg-white\\/\\[0\\.1\\] {
    background-color: color-mix(in srgb, #fff 10%, transparent);
  }
  @supports (color: color-mix(in lab, red, red)) {
    .dark\\:bg-white\\/\\[0\\.1\\] {
      background-color: color-mix(in oklab, var(--color-white) 10%, transparent);
    }
  }
  .dark\\:text-\\[\\#FFA3AC\\] {
    color: #FFA3AC;
  }
  .dark\\:text-neutral-300 {
    color: var(--color-neutral-300);
  }
  .dark\\:text-red-400 {
    color: var(--color-red-400);
  }
  .dark\\:text-white {
    color: var(--color-white);
  }
  .dark\\:data-\\[highlighted\\]\\:bg-white\\/12[data-highlighted] {
    background-color: color-mix(in srgb, #fff 12%, transparent);
    @supports (color: color-mix(in lab, red, red)) {
      background-color: color-mix(in oklab, var(--color-white) 12%, transparent);
    }
  }
  @media (prefers-reduced-motion: no-preference) {
    .dark\\:motion-safe\\:text-neutral-500 {
      color: var(--color-neutral-500);
    }
  }
}
.\\[\\&_svg\\]\\:size-3\\.5 svg {
  width: calc(var(--spacing) * 3.5);
  height: calc(var(--spacing) * 3.5);
}
.\\[\\&_svg\\]\\:size-4 svg {
  width: calc(var(--spacing) * 4);
  height: calc(var(--spacing) * 4);
}
.\\[\\&_svg\\]\\:size-5 svg {
  width: calc(var(--spacing) * 5);
  height: calc(var(--spacing) * 5);
}
.\\[\\&_svg\\]\\:size-8 svg {
  width: calc(var(--spacing) * 8);
  height: calc(var(--spacing) * 8);
}
.\\[\\&_svg\\]\\:size-\\[18px\\] svg {
  width: 18px;
  height: 18px;
}
.\\[\\&_svg\\]\\:shrink-0 svg {
  flex-shrink: 0;
}
:where(.\\[\\:where\\(\\&\\)\\]\\:text-white) {
  color: var(--color-white);
}
[data-glass-moving] .\\[\\[data-glass-moving\\]_\\&\\]\\:opacity-0 {
  opacity: 0%;
}
[data-glass-traveling] .\\[\\[data-glass-traveling\\]_\\&\\]\\:text-\\[color\\:var\\(--glass-slide-ink\\)\\] {
  color: var(--glass-slide-ink);
}
[data-glass-traveling] .\\[\\[data-glass-traveling\\]_\\&\\]\\:\\[filter\\:drop-shadow\\(0_0_5px_rgb\\(255_255_255\\/0\\.35\\)\\)\\] {
  filter: drop-shadow(0 0 5px rgb(255 255 255/0.35));
}
@media (prefers-color-scheme: dark) {
  [data-glass-traveling] .dark\\:\\[\\[data-glass-traveling\\]_\\&\\]\\:text-white {
    color: var(--color-white);
  }
}
@property --tw-translate-x {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-translate-y {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-translate-z {
  syntax: "*";
  inherits: false;
  initial-value: 0;
}
@property --tw-scale-x {
  syntax: "*";
  inherits: false;
  initial-value: 1;
}
@property --tw-scale-y {
  syntax: "*";
  inherits: false;
  initial-value: 1;
}
@property --tw-scale-z {
  syntax: "*";
  inherits: false;
  initial-value: 1;
}
@property --tw-rotate-x {
  syntax: "*";
  inherits: false;
}
@property --tw-rotate-y {
  syntax: "*";
  inherits: false;
}
@property --tw-rotate-z {
  syntax: "*";
  inherits: false;
}
@property --tw-skew-x {
  syntax: "*";
  inherits: false;
}
@property --tw-skew-y {
  syntax: "*";
  inherits: false;
}
@property --tw-pan-x {
  syntax: "*";
  inherits: false;
}
@property --tw-pan-y {
  syntax: "*";
  inherits: false;
}
@property --tw-pinch-zoom {
  syntax: "*";
  inherits: false;
}
@property --tw-border-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}
@property --tw-leading {
  syntax: "*";
  inherits: false;
}
@property --tw-font-weight {
  syntax: "*";
  inherits: false;
}
@property --tw-tracking {
  syntax: "*";
  inherits: false;
}
@property --tw-ordinal {
  syntax: "*";
  inherits: false;
}
@property --tw-slashed-zero {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-figure {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-spacing {
  syntax: "*";
  inherits: false;
}
@property --tw-numeric-fraction {
  syntax: "*";
  inherits: false;
}
@property --tw-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-inset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-inset-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-inset-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-ring-color {
  syntax: "*";
  inherits: false;
}
@property --tw-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-inset-ring-color {
  syntax: "*";
  inherits: false;
}
@property --tw-inset-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-ring-inset {
  syntax: "*";
  inherits: false;
}
@property --tw-ring-offset-width {
  syntax: "<length>";
  inherits: false;
  initial-value: 0px;
}
@property --tw-ring-offset-color {
  syntax: "*";
  inherits: false;
  initial-value: #fff;
}
@property --tw-ring-offset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}
@property --tw-outline-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}
@property --tw-blur {
  syntax: "*";
  inherits: false;
}
@property --tw-brightness {
  syntax: "*";
  inherits: false;
}
@property --tw-contrast {
  syntax: "*";
  inherits: false;
}
@property --tw-grayscale {
  syntax: "*";
  inherits: false;
}
@property --tw-hue-rotate {
  syntax: "*";
  inherits: false;
}
@property --tw-invert {
  syntax: "*";
  inherits: false;
}
@property --tw-opacity {
  syntax: "*";
  inherits: false;
}
@property --tw-saturate {
  syntax: "*";
  inherits: false;
}
@property --tw-sepia {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow-color {
  syntax: "*";
  inherits: false;
}
@property --tw-drop-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}
@property --tw-drop-shadow-size {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-blur {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-brightness {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-contrast {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-grayscale {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-hue-rotate {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-invert {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-opacity {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-saturate {
  syntax: "*";
  inherits: false;
}
@property --tw-backdrop-sepia {
  syntax: "*";
  inherits: false;
}
@property --tw-duration {
  syntax: "*";
  inherits: false;
}
@property --tw-ease {
  syntax: "*";
  inherits: false;
}
@layer properties {
  @supports ((-webkit-hyphens: none) and (not (margin-trim: block))) or ((-moz-orient: inline) and (not (color:rgb(from red r g b)))) {
    *, ::before, ::after, ::backdrop {
      --tw-translate-x: 0;
      --tw-translate-y: 0;
      --tw-translate-z: 0;
      --tw-scale-x: 1;
      --tw-scale-y: 1;
      --tw-scale-z: 1;
      --tw-rotate-x: initial;
      --tw-rotate-y: initial;
      --tw-rotate-z: initial;
      --tw-skew-x: initial;
      --tw-skew-y: initial;
      --tw-pan-x: initial;
      --tw-pan-y: initial;
      --tw-pinch-zoom: initial;
      --tw-border-style: solid;
      --tw-leading: initial;
      --tw-font-weight: initial;
      --tw-tracking: initial;
      --tw-ordinal: initial;
      --tw-slashed-zero: initial;
      --tw-numeric-figure: initial;
      --tw-numeric-spacing: initial;
      --tw-numeric-fraction: initial;
      --tw-shadow: 0 0 #0000;
      --tw-shadow-color: initial;
      --tw-shadow-alpha: 100%;
      --tw-inset-shadow: 0 0 #0000;
      --tw-inset-shadow-color: initial;
      --tw-inset-shadow-alpha: 100%;
      --tw-ring-color: initial;
      --tw-ring-shadow: 0 0 #0000;
      --tw-inset-ring-color: initial;
      --tw-inset-ring-shadow: 0 0 #0000;
      --tw-ring-inset: initial;
      --tw-ring-offset-width: 0px;
      --tw-ring-offset-color: #fff;
      --tw-ring-offset-shadow: 0 0 #0000;
      --tw-outline-style: solid;
      --tw-blur: initial;
      --tw-brightness: initial;
      --tw-contrast: initial;
      --tw-grayscale: initial;
      --tw-hue-rotate: initial;
      --tw-invert: initial;
      --tw-opacity: initial;
      --tw-saturate: initial;
      --tw-sepia: initial;
      --tw-drop-shadow: initial;
      --tw-drop-shadow-color: initial;
      --tw-drop-shadow-alpha: 100%;
      --tw-drop-shadow-size: initial;
      --tw-backdrop-blur: initial;
      --tw-backdrop-brightness: initial;
      --tw-backdrop-contrast: initial;
      --tw-backdrop-grayscale: initial;
      --tw-backdrop-hue-rotate: initial;
      --tw-backdrop-invert: initial;
      --tw-backdrop-opacity: initial;
      --tw-backdrop-saturate: initial;
      --tw-backdrop-sepia: initial;
      --tw-duration: initial;
      --tw-ease: initial;
    }
  }
}
`;var tc=`.dsw-mc-toggle-wrap { display: inline-flex; align-items: center; }
.dsw-mc-badge {
	min-width: 15px; height: 15px; padding: 0 4px; border-radius: 8px; background: #d9a441; color: #1b1300;
	font-size: 10px; line-height: 15px; text-align: center; font-weight: 700;
}
.dsw-mc-spinner { width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid color-mix(in srgb, currentColor 30%, transparent); border-top-color: currentColor; animation: dsw-mc-spin 720ms linear infinite; flex: none; }
@keyframes dsw-mc-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .dsw-mc-spinner { animation-duration: 2s; } }

/* Let DSH supply the text and surface colours. Secondary shades mix with
   the host foreground so a custom DSH theme still has legible controls. */
.mc-root, .mc-root *, .mc-root *::before, .mc-root *::after,
.dsw-mc-toggle-wrap, .dsw-mc-toggle-wrap * { box-sizing: border-box; }
.mc-root {
	--ink: var(--dsw-alias-label-primary, #192334);
	--muted: color-mix(in srgb, var(--ink) 66%, transparent);
	--line: color-mix(in srgb, var(--ink) 11%, transparent);
	--edge: color-mix(in srgb, var(--ink) 18%, transparent);
	--tint: color-mix(in srgb, var(--ink) 3.6%, transparent);
	--hover: color-mix(in srgb, var(--ink) 6%, transparent);
	--paper: var(--dsw-alias-bg-l1, #fff);
	--accent: #255bd6;
	--primary: #255de8;
	--success: #117756;
	--danger: #bf3648;
	--warn: #966000;
	--wash: color-mix(in srgb, var(--accent) 8%, transparent);
	--mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
	--pad: clamp(12px, 4cqi, 22px);
	color: var(--ink); font-size: 13px; line-height: 1.55; container: muse / inline-size;
	min-width: 0; height: 100%; overflow: hidden; overflow-wrap: anywhere; isolation: isolate;
}
/* DSH sets color-scheme on the document, including manual overrides. */
@supports (color: light-dark(black, white)) {
	.mc-root {
		--accent: light-dark(#255bd6, #8ab8ff);
		--success: light-dark(#117756, #6bd8b2);
		--danger: light-dark(#ba3245, #ff939c);
		--warn: light-dark(#926000, #f5c16e);
		--paper: light-dark(#fff, #22252a);
	}

}
.mc-root [hidden] { display: none !important; }
.mc-root svg { flex: none; display: block; }
.mc-root h2, .mc-root p, .mc-root pre { margin: 0; }
.mc-root h2 { font-size: 19px; font-weight: 640; letter-spacing: -.02em; color: var(--ink); }
.mc-root .mc-btn {
	font: inherit; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
	min-height: 32px; padding: 5px 9px; max-width: 100%; min-width: 0;
	background: none; border: 1px solid transparent; color: inherit; border-radius: 8px; cursor: pointer;
	line-height: 1.4; transition: background-color .14s, color .14s, border-color .14s;
}
.mc-root .mc-btn:enabled:hover { background-color: var(--hover); color: var(--ink); }
.mc-root .mc-btn:disabled, .mc-root .mc-input:disabled { opacity: .55; cursor: not-allowed; }
.mc-root .mc-btn:focus-visible, .mc-root summary:focus-visible, .mc-input:focus-visible {
	outline: 2px solid var(--accent); outline-offset: 1px;
}
.mc-root .mc-primary, .mc-root .mc-primary:enabled:hover { color: #fff; background: var(--primary); font-weight: 550; }
.mc-root .mc-primary:enabled:hover { background: #184cca; }
.mc-root .mc-stop, .mc-root .mc-stop:enabled:hover { color: var(--danger); background: color-mix(in srgb, var(--danger) 9%, transparent); }
.mc-chat, .mc-settings {
	display: flex; flex-direction: column; height: 100%; min-height: 0;
	overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain;
}
.mc-head, .mc-context, .mc-foot, .mc-toolbar, .mc-who, .mc-actions, .mc-live { display: flex; align-items: center; gap: 8px; }
.mc-head { padding: 12px var(--pad) 8px; flex: none; }
.mc-mark {
	display: inline-flex; flex: none; width: 26px; height: 26px; padding: 1px; border-radius: 8px;
	background: linear-gradient(130deg, #6b58ed 2%, #3968ed 42%, #10b5bf 100%);
}
.mc-head strong { font-size: 15px; font-weight: 670; letter-spacing: -.025em; white-space: nowrap; }
.mc-root .mc-settings-btn { margin-left: auto; margin-right: -7px; font-size: 12px; color: var(--muted); }
.mc-status { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; white-space: nowrap; color: var(--muted); }
.mc-status::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.mc-status[data-status="idle"] { color: var(--success); }
.mc-status[data-status="running"], .mc-status[data-status="starting"] { color: var(--accent); }
.mc-status[data-status="error"] { color: var(--danger); }

/* One disclosure takes the whole budget row, including the progress track. */
.mc-budget {
	--meter: var(--accent); flex: none; margin: 0 var(--pad); font-size: 12px; font-variant-numeric: tabular-nums;
	border-bottom: 1px solid var(--line); padding-bottom: 8px;
}
.mc-budget[data-tone="danger"] { --meter: var(--danger); }
.mc-budget[data-tone="warn"] { --meter: var(--warn); }
.mc-root .mc-budget-head {
	display: flex; align-items: center; gap: 8px; text-align: left; font-weight: 500;
	width: 100%; padding: 4px 0; color: var(--muted); min-height: 30px;
}
.mc-root .mc-budget-head:enabled:hover { background: none; color: var(--accent); }
.mc-budget-head > svg:first-child { color: var(--meter); }
.mc-budget-title { color: var(--ink); }
.mc-budget:not([data-tone="ok"]) .mc-budget-title, .mc-budget .mc-warn-body { color: var(--meter); }
.mc-budget-track { flex: 1; height: 4px; background: var(--line); border-radius: 4px; overflow: hidden; }
.mc-budget-fill { display: block; height: 100%; background: var(--meter); border-radius: inherit; transition: width .25s; }
.mc-budget-remain { margin-left: auto; }
.mc-budget[data-open="true"] .mc-budget-head > svg:last-child,
.mc-fold[data-open="true"] .mc-fold-head > svg:last-child { transform: rotate(180deg); }
.mc-budget .mc-fold-body { padding: 8px 0; }
.mc-budget-sub, .mc-budget-hint, .mc-budget-actions, .mc-presets, .mc-cap-row {
	display: flex; align-items: center; flex-wrap: wrap; gap: 8px; color: var(--muted);
}
.mc-budget-sub { justify-content: space-between; }
.mc-budget-sub strong { color: var(--ink); }
.mc-budget-hint { justify-content: space-between; }
.mc-budget-hint .mc-btn { color: var(--accent); background: var(--wash); }
.mc-presets .mc-btn { flex: 1 0 auto; padding-inline: 8px; }
.mc-budget-actions > [role="slider"] { flex: 1 1 200px; min-width: 0; }
.mc-range { flex: 1; min-width: 72px; accent-color: var(--primary); cursor: pointer; }
.mc-cap-input { flex: 0 1 108px; }

/* The transcript scrolls independently. Tool output stays bounded. */
.mc-history { flex: 1 1 0; position: relative; container: history / size; min-height: 100px; min-width: 0; }
.mc-scroll {
	display: flex; flex-direction: column; gap: 20px; height: 100%; min-height: 0;
	overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; padding: 20px var(--pad);
}
.mc-scroll > * { flex: none; min-width: 0; }
.mc-empty, .mc-off { margin: auto; text-align: center; width: min(100%, 336px); }
.mc-root .mc-wave { width: 100%; height: auto; margin: 0 auto 8px; }
.mc-empty p { margin-top: 6px; color: var(--muted); font-size: 12.5px; }
.mc-suggestions { display: grid; gap: 8px; margin: 22px auto 12px; max-width: 280px; }
.mc-suggestions .mc-btn { gap: 12px; min-height: 42px; padding: 10px 14px; border: 1px solid var(--line); border-radius: 10px; }
.mc-suggestions .mc-btn:enabled:hover { border-color: color-mix(in srgb, var(--accent) 38%, transparent); background: var(--wash); }
.mc-suggestions svg:first-child { color: var(--accent); }
.mc-suggestions svg:last-child { margin-left: auto; color: var(--muted); }
.mc-off { display: grid; justify-items: center; gap: 14px; padding: 20px; }
.mc-item { font-size: 14px; line-height: 1.75; }
.mc-user { align-self: flex-end; max-width: 91%; }
.mc-bubble { white-space: pre-wrap; overflow-wrap: anywhere; }
.mc-user .mc-bubble { background: var(--wash); border-radius: 14px 14px 4px 14px; padding: 9px 14px; }
.mc-who { font-size: 13px; font-weight: 620; margin-bottom: 7px; }
.mc-who .mc-mark { width: 20px; height: 20px; border-radius: 6px; }
.mc-root .mc-copy { margin-left: auto; font-size: 11.5px; padding: 4px; min-height: 26px; color: var(--muted); }
.mc-copy span:empty { display: none; }
.mc-bubble code, .mc-tool pre, .mc-probe-out, .mc-probe-err { font-family: var(--mono); font-size: .91em; }
.mc-bubble span code { padding: .12em .3em; border-radius: 4px; background: var(--hover); }
.mc-code, .mc-tool { background: var(--tint); border: 1px solid var(--line); border-radius: 10px; overflow: hidden; }
.mc-code { white-space: normal; margin-block: 12px; }
.mc-code > div { display: flex; align-items: center; padding: 3px 10px 3px 14px; font: 12px var(--mono); color: var(--muted); border-bottom: 1px solid var(--line); }
.mc-code pre { tab-size: 4; padding: 12px 14px; overflow: auto; white-space: pre; font: inherit; max-height: 360px; }
.mc-tool { padding: 10px 12px; font-size: 12px; color: var(--muted); }
.mc-tool summary { cursor: pointer; }
.mc-tool pre, .mc-probe-out, .mc-probe-err { margin-top: 8px; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 220px; overflow: auto; }
.mc-tool > div { display: flex; align-items: center; gap: 6px; }
.mc-live { color: var(--accent); font-size: 12px; }
.mc-root .mc-jump {
	position: absolute; left: 50%; transform: translateX(-50%); bottom: 8px;
	font-size: 12px; color: var(--accent); background: var(--paper); border-color: var(--line);
	border-radius: 24px; box-shadow: 0 3px 10px #14264c12;
}

/* Composer and context shortcuts */
.mc-compose { flex: none; padding: 0 var(--pad) 10px; }
.mc-context, .mc-foot { flex-wrap: wrap; color: var(--muted); font-size: 12px; }
.mc-context { justify-content: space-between; margin: 0 -6px 4px; }
.mc-context .mc-btn { padding: 4px 6px; }
.mc-context > :first-child { flex: 0 1 auto; max-width: 60%; }
.mc-context span, .mc-model span, .mc-fold-summary { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.mc-editor {
	border: 1px solid var(--edge); padding: 12px 10px 10px; border-radius: 15px;
	box-shadow: 0 2px 8px rgba(20,38,76,.045);
}
.mc-editor:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--wash); }
.mc-editor textarea {
	display: block; resize: none; font: inherit; font-size: 14px; line-height: 1.6;
	min-height: 54px; max-height: 160px; field-sizing: content; width: 100%;
	padding: 0 4px; margin: 0; color: var(--ink); background: none; border: 0; outline: none;
}
.mc-editor textarea::placeholder, .mc-input::placeholder { color: var(--muted); }
.mc-toolbar { justify-content: space-between; margin-top: 6px; }
.mc-toolbar .mc-btn { font-size: 12px; }
.mc-root .mc-model { padding: 4px; color: var(--muted); text-align: left; }
.mc-actions { flex: none; gap: 4px; margin-left: auto; }
.mc-toolbar .mc-send { flex: none; border-radius: 9px; min-height: 32px; white-space: nowrap; padding: 6px 10px; }
.mc-foot { margin: 8px 2px 0; font-size: 11px; }
.mc-foot > :last-child { margin-left: auto; }

/* Settings and pending requests */
.mc-settings .mc-head { padding-block: 12px; border-bottom: 1px solid var(--line); }
.mc-settings .mc-back { margin-left: -8px; }
.mc-settings .mc-settings-btn { color: var(--accent); font-size: 13px; }
.mc-mode { padding: 0 var(--pad) 24px; overflow-y: auto; min-height: 0; }
.mc-section-title { margin: 20px 0 8px; color: var(--muted); font-size: 12px; font-weight: 560; }
.mc-mode-inner { border: 1px solid var(--line); border-radius: 12px; }
.mc-fold + .mc-fold { border-top: 1px solid var(--line); }
.mc-fold .mc-fold-head { width: 100%; gap: 10px; padding: 14px 12px; border: 0; text-align: left; }
.mc-fold-head > svg { color: var(--muted); }
.mc-fold-title { flex: none; font-size: 13px; font-weight: 550; }
.mc-fold-summary { color: var(--muted); font-size: 12px; margin-left: auto; }
.mc-fold[data-open="true"] .mc-fold-head > svg, .mc-fold[data-open="true"] .mc-fold-title { color: var(--accent); }
.mc-fold-body { display: flex; flex-direction: column; gap: 10px; }
.mc-fold > .mc-fold-body { padding: 0 12px 14px; }
.mc-opt-row, .mc-custom-row, .mc-card-actions, .mc-warn-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
.mc-fold-body .mc-btn:not(.mc-primary, .mc-stop) { border-color: var(--line); }
.mc-opt-row .mc-btn, .mc-custom-row .mc-btn { font-size: 12px; }
.mc-fold-body .mc-btn[aria-pressed="true"] {
	background: var(--wash); border-color: color-mix(in srgb, var(--accent) 36%, transparent);
	color: var(--accent); font-weight: 550;
}
.mc-models { display: grid; grid-template-columns: minmax(0, 1fr); }
.mc-models .mc-btn { text-align: left; justify-content: flex-start; flex-wrap: wrap; min-height: 36px; }
.mc-price { margin-left: auto; font-variant-numeric: tabular-nums; font-size: 11.5px; color: var(--muted); }
.mc-models .mc-btn[aria-pressed="true"] .mc-price { color: inherit; }
.mc-custom-row .mc-input { flex: 1 1 120px; }
.mc-input {
	min-height: 34px; width: 100%; min-width: 0; border: 1px solid var(--edge); border-radius: 8px;
	background: var(--tint); color: inherit; font: inherit; padding: 6px 10px;
}
.mc-hint, .mc-mode-hint { color: var(--muted); font-size: 12px; }
.mc-reserve { margin-top: 10px; }
.mc-error, .mc-probe-err { color: var(--danger); white-space: pre-wrap; max-height: 140px; overflow: auto; margin: 6px 0; }
.mc-attention, .mc-warn { margin: 12px var(--pad) 0; max-height: 44%; flex: none; overflow: auto; }
.mc-card, .mc-warn { display: flex; flex-direction: column; gap: 8px; border: 1px solid var(--edge); padding: 12px; border-radius: 10px; }
.mc-card + .mc-card { margin-top: 8px; }
.mc-card .mc-card { border: 0; padding: 4px 0; margin: 0; }
.mc-card-title, .mc-warn-title { font-weight: 600; }
.mc-card-body, .mc-warn-body { white-space: pre-wrap; }
.mc-warn { color: var(--warn); background: color-mix(in srgb, var(--warn) 6%, transparent); font-size: 12px; }
.mc-warn[data-tone="danger"] { color: var(--danger); }
.mc-warn > *, .mc-warn [role="slider"] { flex-shrink: 0; }
.mc-card, .mc-warn, .mc-budget { min-width: 0; }
.mc-card .box-content { box-sizing: content-box; }
@container history (max-height: 345px) {
	.mc-root .mc-wave { display: none; }
	.mc-suggestions { margin: 12px auto 0; }
}
@container history (max-height: 255px) {
	.mc-empty h2, .mc-empty p { display: none; }
	.mc-suggestions .mc-btn { min-height: 34px; padding: 6px 12px; }
	.mc-suggestions { margin: 0 auto; }
}
@container muse (max-width: 350px) {
	.mc-head { gap: 6px; }
	.mc-head .mc-settings-btn > span, .mc-budget-track { display: none; }
	.mc-root .mc-budget-head { flex-wrap: wrap; font-size: 11.5px; gap: 5px; }
	.mc-toolbar:has(.mc-stop) { flex-wrap: wrap; }
	.mc-context > :first-child { max-width: 50%; }
	.mc-fold .mc-fold-head { gap: 6px; padding-inline: 9px; }
	.mc-fold > .mc-fold-body { padding-inline: 9px; }
}
@container muse (max-width: 270px) {
	.mc-head { flex-wrap: wrap; padding-block: 8px; }
	.mc-head strong { font-size: 14px; }
	.mc-budget-head > svg:first-child, .mc-context .mc-btn:nth-child(2) svg { display: none; }
	.mc-root .mc-budget-head { font-size: 11px; }
	.mc-fold .mc-fold-title { font-size: 12px; }
	.mc-fold-head > svg:first-child { display: none; }
	.mc-status { font-size: 11px; }

	.mc-foot { font-size: 10.5px; }
	.mc-code pre { font-size: 12px; white-space: pre-wrap; overflow-wrap: anywhere; }
}
@media (prefers-reduced-motion: reduce) {
	.mc-root *, .dsw-mc-spinner { animation: none !important; transition: none !important; }
}
`;var nc=`/* Project records share the panel's type, colour and focus tokens. */
.dsw-mc-records {
	display: inline-flex; align-items: center; justify-content: center; width: 28px;
	border: none; background: none; cursor: pointer; color: inherit; border-radius: 8px;
}
.dsw-mc-records:hover { background: color-mix(in srgb, currentColor 7%, transparent); }
.dsw-mc-records:focus-visible { outline: 2px solid currentColor; }
.mc-head-tools, .mc-record-controls, .mc-record-edit, .mc-record-name,
.mc-record-caption, .mc-reader-head, .mc-record-live label {
	display: flex; gap: 8px; align-items: center;
}
.mc-head-tools { margin-left: auto; gap: 2px; }
.mc-head-tools .mc-btn { font-size: 12px; color: var(--muted); }
.mc-head-tools .mc-record-button[data-auto="true"] { color: var(--success); }
.mc-head-tools .mc-record-button[data-auto="true"]::after {
	content: ""; width: 6px; height: 6px; background: var(--success); border-radius: 50%;
}
.mc-archive { display: flex; flex-direction: column; height: 100%; min-width: 0; }
.mc-archive > .mc-head { border-bottom: 1px solid var(--line); }
.mc-record-project, .mc-record-name strong, .mc-record-preview {
	min-width: 0; white-space: nowrap; text-overflow: ellipsis; overflow: hidden;
}
.mc-record-project { color: var(--muted); font-size: 12px; }
.mc-record-tabs, .mc-resumed, .mc-native { display: flex; min-width: 0; }
.mc-record-tabs {
	flex: none; align-items: center; gap: 6px; padding: 10px 16px;
	border-bottom: 1px solid var(--line);
}
.mc-record-tabs .mc-btn { color: var(--muted); font-size: 13px; font-weight: 550; white-space: nowrap; }
.mc-record-tabs .mc-btn[aria-pressed="true"] { color: var(--accent); background: var(--wash); }
.mc-record-tabs > span { color: var(--muted); margin-left: auto; font-size: 12px; }
.mc-native { flex-direction: column; min-height: 0; flex: 1; }
.mc-native-notice { margin: 0; padding: 10px 16px; background: var(--tint); max-height: 25%; overflow: auto; }
.mc-native .mc-record-caption { padding: 8px 16px 4px; }
.mc-native .mc-record-caption .mc-btn { margin-right: -8px; }
.mc-native .mc-record-name small { margin-left: auto; color: var(--accent); white-space: nowrap; }
.mc-native .mc-more-sessions { color: var(--accent); font-size: 13px; width: 100%; }
.mc-native .mc-reader-head { align-items: flex-start; }
.mc-native .mc-reader-heading h2 { max-height: 4.5em; overflow: auto; }
.mc-native .mc-reader-body { min-height: 84px; }
.mc-native .mc-hint { padding: 8px 12px; }
.mc-native .mc-resume-foot { padding-top: 14px; }
.mc-native .mc-resume-foot .mc-record-controls { margin: 0; gap: 10px; }
.mc-session-id { font: 11.5px/1.6 var(--mono); color: var(--muted); overflow-wrap: anywhere; user-select: all; }
.mc-resume-confirm { font-size: 13px; }
.mc-resume-confirm .mc-record-controls { padding-top: 12px; justify-content: flex-end; }
.mc-resume-confirm .mc-native-path { font-family: var(--mono); color: var(--ink); max-height: 54px; overflow: auto; }
.mc-resume-confirm .mc-error { color: var(--danger); }
.mc-resumed {
	align-items: center; gap: 6px; padding: 8px var(--pad); flex: none;
	background: var(--wash); color: var(--accent); font-size: 12px;
}
.mc-resumed strong, .mc-resumed small { flex: none; }
.mc-resumed span { color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mc-resumed small { font-size: 11px; color: var(--muted); margin-left: auto; }
@container muse (max-width: 490px) {
	.mc-record-tabs { padding: 8px 12px; }
	.mc-record-tabs > span { display: none; }
	.mc-record-tabs .mc-btn { flex: 1; }
	.mc-resume-foot .mc-btn.mc-primary { min-height: 36px; }
	.mc-native .mc-reader-body article { padding-block: 8px; }
}
@container muse (max-width: 300px) {
	.mc-record-tabs .mc-btn { padding-inline: 5px; font-size: 12px; }
	.mc-record-tabs .mc-btn svg { display: none; }
}
.mc-record-success, .mc-archive > .mc-error, .mc-record-error {
	flex: none; padding: 8px var(--pad); margin: 0; font-size: 12px; background: var(--tint);
}
.mc-record-success { color: var(--success); }
.mc-archive-layout { display: grid; flex: 1; min-height: 0; grid-template-columns: clamp(252px, 34%, 320px) minmax(0, 1fr); }
.mc-record-list, .mc-reader {
	display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: auto;
	overscroll-behavior: contain; scrollbar-width: thin;
}
.mc-record-list { border-right: 1px solid var(--line); }
.mc-record-list > *, .mc-reader > * { flex: none; }
.mc-record-live { border-bottom: 1px solid var(--line); padding: 16px; }
.mc-record-live .mc-record-controls { justify-content: space-between; margin-left: -8px; }
.mc-record-live .mc-btn { font-size: 13px; }
.mc-record-live label { cursor: pointer; font-size: 12px; margin-top: 14px; }
.mc-archive input[type="checkbox"] { cursor: pointer; margin: 0; width: 15px; height: 15px; accent-color: var(--primary); }
.mc-record-live p, .mc-reader p, .mc-record-caption, .mc-record-preview, .mc-record-row small, .mc-record-blank p {
	color: var(--muted); font-size: 12px; line-height: 1.6;
}
.mc-record-live p { margin-top: 8px; }
.mc-record-search { position: relative; margin: 16px 16px 0; }
.mc-record-search svg { position: absolute; top: calc(50% - 8px); left: 11px; color: var(--muted); }
.mc-record-search input { padding-left: 34px; min-height: 36px; font-size: 13px; }
.mc-record-caption { justify-content: space-between; padding: 16px 18px 8px; font-weight: 560; }
.mc-record-caption span { font-weight: 400; font-variant-numeric: tabular-nums; }
.mc-record-rows, .mc-reader-body { scrollbar-width: thin; flex: 1 1 auto; min-height: 112px; overflow: auto; }
.mc-record-rows { padding: 0 8px 12px; }
.mc-record-rows .mc-hint, .mc-record-rows .mc-error { padding: 12px; }
.mc-root .mc-record-row {
	gap: 5px; width: 100%; flex-direction: column; align-items: stretch; text-align: left;
	padding: 12px; margin: 0 0 4px; font-size: 13px; overflow: hidden;
}
.mc-root .mc-record-row[aria-current="true"] { background: var(--wash); }
.mc-record-name { gap: 6px; }
.mc-record-name strong { font-weight: 600; }
.mc-record-name svg, .mc-record-row[aria-current="true"] strong { color: var(--accent); }
.mc-record-row small { font-size: 11px; }
.mc-archive mark { background: color-mix(in srgb, #f7c652 40%, transparent); color: inherit; border-radius: 3px; }
.mc-record-blank {
	margin: auto; padding: 24px; display: flex; flex-direction: column; align-items: center;
	gap: 8px; text-align: center;
}
.mc-record-blank svg { color: var(--accent); margin-bottom: 8px; }
.mc-record-blank h2 { font-size: 17px; }
.mc-reader-head { gap: 8px; flex-wrap: wrap; padding: 18px 20px; border-bottom: 1px solid var(--line); }
.mc-reader-heading { flex: 1 1 136px; min-width: 0; }
.mc-reader-heading h2 { font-size: 16px; line-height: 1.5; }
.mc-reader-heading p { margin-top: 3px; }
.mc-reader-head .mc-record-controls { margin-left: auto; gap: 2px; }
.mc-reader-head .mc-btn { padding: 6px; color: var(--muted); }
.mc-reader-head .mc-btn[aria-pressed="true"] { color: var(--accent); background: var(--wash); }
.mc-reader .mc-list-back { display: none; }
.mc-record-edit { padding: 12px 16px; border-bottom: 1px solid var(--line); }
.mc-record-edit .mc-btn { flex: none; font-size: 13px; }
.mc-record-edit span { flex: 1; font-size: 13px; }
.mc-reader-body { padding: 12px; }
.mc-reader-body article { padding: 12px; border-radius: 10px; }
.mc-reader-body article[data-selected="true"] { background: var(--wash); }
.mc-reader-body article + article { margin-top: 6px; }
.mc-reader-body .mc-who { font-size: 13px; }
.mc-reader-body [data-kind="agentMessage"] { color: var(--accent); }
.mc-reader-body .mc-bubble { font-size: 14px; line-height: 1.75; }
.mc-reader-foot { padding: 12px 20px 16px; border-top: 1px solid var(--line); }
.mc-reader-foot .mc-record-controls { justify-content: space-between; flex-wrap: wrap; gap: 4px; margin-left: -8px; }
.mc-reader-foot .mc-btn { font-size: 13px; }
.mc-reader-foot p { margin-top: 6px; }
.mc-reader-foot [role="status"] { color: var(--accent); margin: 0 0 8px; }
@container muse (max-width: 676px) {
	.mc-archive-layout { grid-template-columns: minmax(0, 1fr); }
	.mc-archive-layout[data-reading="true"] .mc-record-list, .mc-record-blank { display: none; }
	.mc-record-list { border-right: 0; }
	.mc-reader .mc-list-back { display: flex; }
	.mc-reader-head, .mc-reader-foot { padding: 12px 14px; }
	.mc-reader-body { padding: 6px; }
	.mc-reader-head .mc-record-controls { gap: 4px; }
}
@container muse (max-width: 390px) {
	.mc-head-tools .mc-btn > span { display: none; }
	.mc-head-tools .mc-btn { padding-inline: 7px; }
	.mc-reader-head { padding-inline: 8px; }
	.mc-reader-heading h2 { font-size: 14px; }
	.mc-record-edit { flex-wrap: wrap; justify-content: flex-end; }
	.mc-record-edit .mc-input, .mc-record-edit span { flex: 1 1 100%; }
	.mc-reader-foot .mc-btn { font-size: 12px; padding-inline: 7px; }
}
`;var Un=require("react/jsx-runtime"),rc="conversation.input.left",Df="dsh-muse-code-toggle",ac="muse-code",ic="muse-code",oc="dsh-muse-code/panel.css";function If(){return(0,Un.jsxs)("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",children:[(0,Un.jsx)("path",{d:"M2.6 13V4.2c0-.7.8-1 1.3-.55L8 7.9l4.1-4.25c.5-.52 1.3-.15 1.3.55V13",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}),(0,Un.jsx)("circle",{cx:13.1,cy:12.4,r:1.2,fill:"currentColor"})]})}function lc(e){let t=hr(),[n,r]=(0,kr.useState)(!1),[a,o]=(0,kr.useState)(""),s=t.enabled===!0,i=t.approvals.length+t.questions.length,l=t.budget!==null&&t.budget!==void 0&&t.budget.locked===!0,c=e?.sessionId;(0,kr.useEffect)(()=>{rt.openPanel=()=>Dr(),rt.closePanel=()=>sc(),t.enabled&&Dr()},[]);let f=(0,kr.useCallback)(()=>{if(n||t.resumingNative)return Promise.resolve();if(l&&!s)return Dr(),Promise.resolve();let g=!s;return r(!0),o(""),Lt($t+"/enable",{enabled:g,sessionId:c}).then(b=>{let y=b?.snapshot;y!==void 0&&rt.set({...rt.get(),...y}),g?Dr():sc()}).catch(b=>{let y=b instanceof Error?b.message:String(b);o(y),rt.patch({lastError:y}),Dr()}).finally(()=>r(!1))},[n,s,c,l,t.resumingNative]),m=n?"\u6B63\u5728\u542F\u52A8 Muse Code\u2026":a!==""?`Muse Code \u5F00\u5173\u5931\u8D25\uFF1A${a}`:l?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF1AMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u9762\u677F\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002":s?"Muse Code \u5DF2\u5F00\u542F\uFF1A\u53F3\u4FA7\u8FB9\u680F\u663E\u793A\u5B9E\u65F6\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002":"Muse Code \u5DF2\u5173\u95ED\u3002\u70B9\u51FB\u5F00\u542F\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u4F7F\u7528 Muse Code\u3002";return(0,Un.jsxs)("span",{className:"dsw-mc-toggle-wrap",children:[(0,Un.jsxs)(vr,{size:"sm","aria-pressed":s,title:m,disabled:n||t.resumingNative,icon:n?(0,Un.jsx)("span",{className:"dsw-mc-spinner"}):(0,Un.jsx)(If,{}),iconPosition:"start",...l?{material:"tinted",className:"border-0 bg-rose-600 text-white"}:s?{material:"tinted",className:"border-0 bg-blue-600 text-white"}:{},onClick:()=>f(),children:["Muse",i>0?(0,Un.jsx)("span",{className:"dsw-mc-badge",children:String(i)}):null]}),!s&&(0,Un.jsx)("button",{type:"button",className:"dsw-mc-records",title:"\u67E5\u770B\u672C\u673A\u8BB0\u5F55\u6216\u6062\u590D Muse \u4F1A\u8BDD","aria-label":"\u67E5\u770B Muse \u4F1A\u8BDD\u8BB0\u5F55",disabled:n||t.resumingNative,onClick:()=>{rt.patch(t.workspacePref?{requestRecords:!0}:{requestNative:!0}),Dr()},children:(0,Un.jsx)(Ae,{name:"history",size:16})})]})}function Dr(){try{ds.get("sidebarRight")?.openTab?.(ic,{params:{}})}catch(e){console.warn("[dsh-muse-code] openTab failed",e)}}function sc(){try{let e=ds.get("sidebarRight");rt.tabId!==void 0&&e?.close?.(rt.tabId)}catch(e){console.warn("[dsh-muse-code] close failed",e)}}var ds;function _f(){if(document.getElementById(oc)!==null)return()=>{};let e=document.createElement("style");return e.id=oc,e.textContent=[ec,tc,nc].join(`
`),document.head.appendChild(e),()=>{e.remove()}}function Of(e){ds=e,e.effect(_f,"muse-code styles"),e.effect(()=>()=>{rt.source?.close(),rt.source=void 0},"muse-code sse"),e.slots.inject(rc,()=>e.slots.register({name:rc,id:Df,order:-100},lc)),e.inject(["sidebarRightTabs"],t=>{let n=t.get("sidebarRightTabs");n!==void 0&&e.effect(()=>n.register({id:ac,kind:ic,keepMounted:!0,priority:"extension",title:()=>"Muse Code"}),"muse-code tab type")}),e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:ac,inject:t=>({sessionId:t})},us))}var Gf=["slots"],Wf={store:rt,Toggle:lc,Panel:us,ApprovalCard:Ka,QuestionCard:ja,BudgetBar:Qa,SandboxNotice:Ya,SettingsStrip:eo};

return module.exports;}})
