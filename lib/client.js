window.__ModuleLoader__.load({id:'dsh-muse-code',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var vc=Object.create;var da=Object.defineProperty;var wc=Object.getOwnPropertyDescriptor;var xc=Object.getOwnPropertyNames;var yc=Object.getPrototypeOf,kc=Object.prototype.hasOwnProperty;var oo=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(r){throw n=[r],r}};var gs=(e,t)=>{for(var n in t)da(e,n,{get:t[n],enumerable:!0})},bs=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of xc(t))!kc.call(e,a)&&a!==n&&da(e,a,{get:()=>t[a],enumerable:!(r=wc(t,a))||r.enumerable});return e};var vs=(e,t,n)=>(n=e!=null?vc(yc(e)):{},bs(t||!e||!e.__esModule?da(n,"default",{value:e,enumerable:!0}):n,e)),Sc=e=>bs(da({},"__esModule",{value:!0}),e);var Es={};gs(Es,{announce:()=>Nc,prepareAnnouncements:()=>Tc,setAnnouncer:()=>Cc});function Cc(e){pa=e}function so(e,t){let n=Ss.get(e);n||Ss.set(e,n={});let r=n[t];if(r?.isConnected)return r;let a=e.createElement("div");return a.setAttribute("role",t==="assertive"?"alert":"status"),a.setAttribute("aria-live",t),a.setAttribute("aria-atomic","true"),a.setAttribute("data-ui-sdk-announcer",t==="assertive"?"assertive":""),a.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",e.body.append(a),n[t]=a,a}function Tc(e){pa||!e.body||(so(e,"polite"),so(e,"assertive"))}function Nc(e,{priority:t="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!e)return;if(pa)return pa(e,t);if(!n?.body)return;let r=so(n,t);r.textContent="",clearTimeout(Ms[t]),Ms[t]=setTimeout(()=>{r.textContent=e},100)}var Ss,pa,Ms,Rs=oo(()=>{Ss=new WeakMap,Ms={}});function Xs(e){if(co.has(e))return co.get(e);let t;for(let r=e;r&&!t;r=r.defaultView?.frameElement?.ownerDocument)t=r.head?.querySelector('meta[property="csp-nonce"]');let n=t?t.nonce||t.getAttribute("nonce")||"":null;return co.set(e,n),n}function _c(e,t,n){if(!e.head)return;let r=e.defaultView;Xs(e)===""&&r&&"adoptedStyleSheets"in e?$c(e,r,t,n):Oc(e,t,n)}function Oc(e,t,n){let r=e.getElementById(t);if(r){if(uo.get(r)===n)return;r.textContent!==n&&(r.textContent=n),uo.set(r,n);return}let a=e.createElement("style");a.id=t;let o=Xs(e);o&&(a.nonce=o),a.textContent=n,uo.set(a,n);let s=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');s.length?s[s.length-1].after(a):e.head.prepend(a)}function $c(e,t,n,r){let a=qs().get(e);a||qs().set(e,a=new Map);let o=a.get(n);o||a.set(n,o={sheet:new t.CSSStyleSheet,css:""}),o.css!==r&&(o.sheet.replaceSync(r),o.css=r),e.adoptedStyleSheets.includes(o.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,o.sheet])}function Vs(e){_c(e,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}var qs,co,uo,Ks=oo(()=>{qs=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,co=new WeakMap;uo=new WeakMap});function js(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function Ys(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var Zs=oo(()=>{});var df={};gs(df,{__test:()=>uf,apply:()=>lf,inject:()=>cf});module.exports=Sc(df);var Sr=require("react");var ma=e=>e.isTrusted;function Mc(e){for(let t=e.parentElement;t;t=t.parentElement){if(!(t instanceof HTMLFieldSetElement)||!t.disabled)continue;if(!t.querySelector(":scope > legend")?.contains(e))return!0}return!1}var ws=new WeakMap;function Ec(e,t){let n,r,a=!0,o=()=>{if(r){r.disconnect();for(let l=e.parentElement;l?.closest("fieldset");l=l.parentElement)r.observe(l,{childList:!0,attributeFilter:["disabled"]})}let i=Mc(e);i!==n&&t(n=i)},s=()=>{a&&(typeof MutationObserver<"u"&&(r=new MutationObserver(o)),o(),ws.set(e,o))};return e.isConnected?s():queueMicrotask(s),()=>{a=!1,r?.disconnect(),ws.delete(e)}}var Er=e=>e.disabled||e.formDisabled,xs=(e,t)=>Ec(e,n=>t.set({formDisabled:n}));var en=!1;function ys(e,t){return e}var ks=()=>!1;var Rc=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),ur;function fa(e,t){if(ur==="agent")return ur;if(Rc.has(e))return"programmatic";if(t){let n=t();return n==="programmatic"&&ur?ur:n}return ur??"programmatic"}function dr(e,t){let n=ur;ur=e;try{return t()}finally{ur=n}}var Ac="Loading",Lc=1e3,Pc=new WeakSet;var Fc=e=>!!e&&typeof e.then=="function"&&!Pc.has(e),zc=Symbol("canceled action");function Cs(e,t,n){let r=s=>{n.failed(s)},a=()=>dr(t,n.done),o;try{o=e({source:t})}catch(s){return r(s)}if(o!==zc){if(!Fc(o))return a();n.pending(!0),o.then(()=>{n.pending(!1),a()},s=>{n.pending(!1),r(s)})}}function Ts(e,t){let n=()=>{let s=e.options().pendingAnnouncement??Ac;Promise.resolve().then(()=>(Rs(),Es)).then(({announce:i})=>a&&i(s),()=>{})},r,a=!1,o=e.store.subscribe(()=>{let s=t();s!==a&&(a=s,clearTimeout(r),s&&(r=setTimeout(n,Lc)))});e.onDestroy(()=>{a=!1,clearTimeout(r),o()})}function ha(e){return e.tagName==="BUTTON"?"button":e.matches("a[href]")?"link":"other"}function Ns(e){return{role:(t,n)=>e(t,n)==="other"?"button":void 0,roles:["button"]}}function As(e,t){let n=e==="button",r=e==="unknown",a=n||r,o=t.disabled&&!t.focusable,i=o&&!a?"-1":e==="other"?"0":void 0;return{type:a?t.type:void 0,disabled:a&&o?"":void 0,"aria-disabled":t.disabled&&(r||!(n&&o))?"true":void 0,tabindex:t.tabindex??i}}function Ls(e,t){ma(e)?dr("keyboard",()=>t.click()):t.click()}function Ps(e,t){e.target!==t||ha(t)!=="other"||(e.key==="Enter"?(e.preventDefault(),e.repeat||Ls(e,t)):e.key===" "&&e.preventDefault())}function Fs(e,t){e.target===t&&e.key===" "&&ha(t)==="other"&&Ls(e,t)}var Ur=new WeakMap,mr,ga=!1,zs=0;function Is(e){zs++;try{e()}finally{zs--}}function Ds(e){let t=mr,n={starts:[]};mr=n;let r;try{r=e()}finally{mr=t}return Ur.set(r,n),t?t.starts.push(()=>(Wr(r),()=>Hr(r))):!ga&&typeof document<"u"&&Wr(r),r}function io(e){let t=ga;ga=!0;try{return e()}finally{ga=t}}function ba(e){mr?mr.starts.push(e):en&&void 0}function _s(e,t){let n=mr,r={starts:[]};mr=r;try{t()}finally{mr=n}let a=Ur.get(e);if(a){a.starts.push(...r.starts);for(let o of a.stops?r.starts:[]){let s=o();s&&a.stops.push(s)}}}function Wr(e){let t=Ur.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let r of t.starts){let a=r();a&&n.push(a)}}function Hr(e){let t=Ur.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(r=>r()))}function Os(e){Hr(e),Ur.delete(e)}var Bc=Symbol.for("ui-sdk.controller.attach"),Ic=Symbol.for("ui-sdk.controller.detach");function $s(e,t){e?.[Bc]?.(t)}function Gs(e,t){e?.[Ic]?.(t)}function Ws(e,t){let n=e.options().controller,r=!1;ba(()=>(r=!0,$s(n,t),()=>{r=!1,Gs(n,t)})),e.onOptions(({controller:a})=>{a!==n&&(Gs(n,t),n=a,r&&$s(a,t))})}var Dc=new WeakMap;function Us(e,t,n,r){let a=Dc.get(e);if(!a)return n;let o=n??{};for(let s of a){if(!n&&s.from==="state")continue;let i={...r,...o},l=s.from==="state"?e.view(i,()=>s.derive(i)):s.derive(o,r,t);o={...o};for(let c of s.keys)l&&c in l?o[c]=l[c]:s.from==="state"&&(o[c]=i[c])}return n||Object.keys(o).length?o:void 0}var va=new Set;function Hs(e){va.add(e),queueMicrotask(()=>{va.delete(e)&&e()})}function lo(){for(let e of va)va.delete(e),e()}Ks();Zs();var wa=new WeakSet;function Hn(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||wa.has(e)||wa.has(t)?!1:e.every((n,r)=>Object.is(n,t[r]))}var Qs=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function fo(e,t){return mo(e,t,void 0)}function mo(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(Qs(e)&&Qs(t)))return!1;if(n){for(let o=0;o<n.length;o+=2)if(n[o]===e&&n[o+1]===t)return!0}let a=n??[];a.push(e,t);try{if(r){let l=e,c=t;if(l.length!==c.length||wa.has(l)||wa.has(c))return!1;for(let m=0;m<l.length;m++)if(!mo(l[m],c[m],a))return!1;return!0}let o=e,s=t,i=Object.keys(o);if(i.length!==Object.keys(s).length)return!1;for(let l of i)if(!(l in s)||!mo(o[l],s[l],a))return!1;return!0}finally{a.length-=2}}function Js(e,t){let n=e,r=0,a=0,o,s,i=!1,l,c=new Set,m=new Map,d,g={get(){return l??b()},set(k,B=!1){if(o&&!B&&!i){let S=b();if(S!==n){let x={...S};for(let U in k)delete x[U];g.set(x,!0)}}let v=[];for(let S in k)Hn(n[S],k[S])||v.push(S);if(!v.length)return;let p=n;n={...n,...k};let w=v.every(S=>t.includes(S));y(v,p,w,B)},subscribe(k){return c.add(k),()=>{c.delete(k)}},setFanout(k){d=k},follow(k){o=k},view(k,B){let v=l;l=k;try{return B()}finally{l=v}}};function b(){if(!o||i)return n;i=!0;let k;try{k=o(n)}finally{i=!1}if(!k)return n;if(s?.state===n&&s.over===k)return s.result;let B=n;for(let v in k)if(!Hn(n[v],k[v])){B={...n,...k};break}return s={state:n,over:k,result:B},B}function y(k,B,v,p){v||r++,p||a++;let w=S=>S(v,p,k);c.forEach(w);for(let[S,x]of m)(!k.length||k.some(U=>!Object.hasOwn(S,U)))&&x.forEach(w);d?.(k,B,w)}return br.set(g,{state:()=>n,renders:()=>r,writes:()=>a,touch:()=>y([],n,!1,!1),skipping:m}),g}var br=new WeakMap;function ei(e,t,n){return Gc(br.get(e).skipping,t,n)}function Gc(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}var qr=e=>br.get(e).state();var xa=e=>br.get(e).renders(),ti=(e,t)=>{br.set(e,br.get(t))},ni=e=>br.get(e).touch();var fr=e=>e.owner,$n=e=>fr(e).slots[e.slot],Rr=(e,t)=>({id:e.id,key:e.key,props:t,api:e.api}),ri=(e,t=e.props)=>({el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api});function si(e){let{parts:t}=e.owner,n=`${e.slot}:${e.key}`;t.has(n)||t.set(n,e),e.leases++;let r=!0;return()=>{if(!r||(r=!1,--e.leases))return;let{owner:a}=e;a.released.length||queueMicrotask(()=>li(a)),a.released.push(e)}}function ii(e){let{owner:t}=e;t.released.length||queueMicrotask(()=>li(t)),t.released.push(e)}function li(e){for(let t of e.released){let n=`${t.slot}:${t.key}`;!t.leases&&e.parts.get(n)===t&&e.parts.delete(n)}e.released=[]}function Xr(e,t=e.props,n=e.store.get()){let r=$n(e),a=Rr(e,t),o=r.attrs?.(n,a),s=r.role,i=typeof s=="function"?s(n,a):s;en&&(e.slot,fr(e).label,e.id,r.live?.read(n,a),void 0);let{name:l}=fr(e),c={"data-slot":e.slot==="root"?l:`${l}-${e.slot}`,...s===void 0?void 0:{role:i},...o};return s!==void 0&&(c.role=i),qc(e,c)}var Wc=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function ho(e,t){let n;for(let r in e)e[r]!==void 0&&Wc.has(r)&&t(r)&&((n??={...e})[r]=void 0);return n??e}function ya(e,t=e.props,n=e.store.get()){return $n(e).state?.(n,Rr(e,t))??{}}function Vr(e,t=e.props,n=e.store.get()){return $n(e).present?.(n,Rr(e,t))??!0}var go=e=>$n(e).direct?.names,bo=(e,t=e.props)=>$n(e).selects?.selection(e,t)??"";var Uc={};function vo(e,t,n=e.props){let r=$n(e).selects,a=[si(e),r?r.subscribe(e,t,n):ei(e.store,Uc,t)];return()=>a.forEach(o=>o())}function ka(e){let{on:t,press:n}=$n(e),r={};for(let a in t){let o=t[a];r[a]=s=>{s.defaultPrevented||Yc(s)||(fr(e).sleeping?.wake(),o(s,ri(e)))}}return typeof n=="function"&&!r.click&&(r.click=a=>{a.defaultPrevented||(fr(e).sleeping?.wake(),n(ri(e),a))}),r}function wo(e,t){e.props!==t&&(e.props=t,xo(e))}function xo(e){e.propsListeners?.forEach(t=>t())}var ai=new WeakMap;function Hc(e){let t=$n(e),n=ai.get(t);return n===void 0&&(n=!!t.attrs&&"hidden"in t.attrs(e.store.get(),Rr(e,e.props)),ai.set(t,n)),n}function ci(e,t,n={by:"core"}){let r=e,{parts:a}=r.owner,o=`${e.slot}:${e.key}`;if(!e.el&&(a.get(o)??r)===r&&(a.delete(o),a.set(o,r)),en){ui(e,e.el,t);let{focus:g}=$n(e);typeof g=="function"&&g(e.store.get(),Rr(e,e.props)),e.slot,fr(e).label,e.id}let s={};e.el=t,r.binding=s;let i=[si(r)];Hc(e)&&Vs(t.ownerDocument);for(let[g,b]of Object.entries(ka(e)))(n.by==="core"||n.attaches!=="all"&&!n.attaches.includes(g))&&i.push(js(t,g,b));let l=$n(e);l.live&&i.push(l.live.attach(e,t)),n.by==="framework"&&l.direct&&i.push(l.direct.attach(e,t));let c=l.asleep?.(t,e);c&&i.push(c);let m=()=>{let g=l.bind?.(t,e);g&&i.push(g)},{sleeping:d}=r.owner;return d&&l.bind?(d.binds.add(m),i.push(()=>d.binds.delete(m))):m(),l.attrs&&typeof MutationObserver<"u"&&i.push(Vc(r,t)),()=>{i.forEach(g=>g()),r.binding===s&&(e.el=r.binding=void 0,r.own!==void 0&&po(r))}}function ui(e,t,n){!e.key||!t||t===n||queueMicrotask(()=>{if(e.el!==n||!t.isConnected||!n.isConnected)return;let{parts:r,label:a}=fr(e);for(let o of r.values())if(o.el===t)return;`${e.slot}${e.key}`,e.id})}function Sa(e,t){let n=e;if(n.ref)return n.ref;let r=null,a=()=>{};return n.ref=o=>{o!==r&&(en&&o&&ui(e,r,o),a(),r=o,a=o?ci(e,o,t):()=>{})}}var oi=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],di=e=>$n(e).attrs?.(e.store.get(),Rr(e,{...e.props,id:void 0})).id;function qc(e,t){let{owner:n}=e;if(!n.named?.size||!oi.some(o=>t[o]))return t;let r=Xc(n,e.store);if(!r.size)return t;let a={...t};for(let o of oi){let s=a[o];s&&(a[o]=s.split(" ").map(i=>r.get(i)??i).join(" "))}return a}function Xc(e,t){let n=xa(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let a of e.named){let o=di(a);o!==void 0&&o!==a.own&&r.set(o,a.own)}return e.aliases={version:n,map:r},r}function Vc(e,t){(t.hasAttribute("id")||e.own!==void 0)&&po(e);let n=new MutationObserver(()=>po(e));return n.observe(t,{attributeFilter:["id"]}),()=>n.disconnect()}function po(e){let{owner:t}=e;t.unread||(t.unread=new Set,Hs(()=>Kc(t,e.store))),t.unread.add(e)}function Kc(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let a of n)r=mi(a,a.el&&jc(a.el))||r;r&&ni(t)}var jc=e=>e.localName==="form"?e.getAttribute("id"):e.id;function yo(e,t){e.el||typeof t!="string"||!$n(e).attrs||mi(e,t)&&(fr(e).renamed=!0)}function mi(e,t){let n=di(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:a}=e;return e.own=r,a.named??=new Set,r===void 0?a.named.delete(e):a.named.add(e),a.aliases=void 0,n!==void 0}function Yc(e){return(e.type==="keydown"||e.type==="keyup")&&Ys(e)}var ko={},Kr=new Set,Zc=new WeakMap;function fi(e,t,n){let r,a,o=()=>{r?.(),r=void 0,a&&Kr.delete(a),a=void 0};ba(()=>{if(ko.add)r=ko.add(e,t,n);else if(typeof document<"u"&&(Kr.add(a=new WeakRef(e)),Zc.set(e,()=>r=ko.add?.(e,t,n)),Kr.size%1e3===0))for(let s of Kr)s.deref()||Kr.delete(s);return o})}function hi(e){let t=e.slots(s=>s),n=e.name,r=e.label??n;en&&void 0;let a=s=>{let i=s,l=s.id,c=Js({...e.state(i),...e.sync?.(i)},e.live??[]),m=[],d=[],g={component:r,id:l},b=en?(e.controlled??["open","value","checked"]).filter(M=>M in c.get()):[];en&&void 0;let y=Object.create(en?ys(t,g):t),k=new Set;function B(M){k.has(M)||(k.add(M),Object.assign(y,M.slots),ee(),M.extend?.(J))}let v={name:n,label:r,slots:y,parts:new Map,released:[]},{parts:p}=v;function w(M={}){return M.id??(M.value==null?"":String(M.value))}let S;function x(M,D={},A=!1){let I=w(D),ge=`${M}:${I}`,F=p.get(ge);if(!F)p.set(ge,F={slot:M,key:I,id:l,get api(){return J},store:c,props:D,el:void 0,owner:v,leases:0}),A&&ii(F);else if(A)return F;return F.props=D,xo(F),F}function U(M,D){if(D===void 0){for(let I of p.values())if(I.slot===M&&I.el?.isConnected)return I.el;return}let A=p.get(`${M}:${D}`)?.el;return A?.isConnected?A:void 0}let Q={id:l,label:r,store:c,options:()=>i,onOptions:M=>d.push(M),onDestroy:M=>m.push(M),parts:()=>p.values(),element:U,props:(M,D="")=>{let A=S?.[M];return A&&w(A)===D?A:p.get(`${M}:${D}`)?.props}},J;function W(){if(J=e.api(Q),Ws(Q,J),en)for(let M of e.agent?.actions??[])typeof J[M]!="function"&&(`${M}`,void 0)}function ee(){let{sleeping:M}=v;if(M){v.sleeping=void 0,_s(j,W);for(let D of[...M.binds])D()}}e.asleep?.(i)?v.sleeping={wake:ee,binds:new Set}:W();let le=!1,X=!1,z=!1,oe=(M,D)=>Us(c,M,e.sync?.(M),D),j={types:void 0,name:n,id:l,get:c.get,subscribe:c.subscribe,get api(){return ee(),J},part:x,use:B,preview(M){let D=oe({...M,id:l},c.get()),A=c.get();for(let I in D)if(!Hn(A[I],D[I]))return{...A,...D}},view(M,D,A){let I=S;S=A;try{return c.view(M,D)}finally{S=I}},setOptions(M){let D=qr(c),A=M.id===l?M:{...M,id:l},I=en&&X?oe(A,D):void 0;i=A,en&&void 0,v.sleeping&&!e.asleep(i)&&ee();let ge=oe(i,D);if(en&&I){let L=Jc(I,ge);L.length&&({...g},void 0)}let F;le=!0;try{for(let O of d)F=O(i,ge)??F;let L=qr(c)===D?ge:oe(i,qr(c));L&&dr(F,()=>c.set(L,!0))}finally{le=!1}},startState:M=>e.state({...M,id:l}),follow(M){X=!0;let D,A,I=(ge=qr(c),F)=>{if(F)return oe({...F,id:l},ge);if(z)return A;let L=M();return(D?.options!==L||D.state!==ge)&&(D={options:L,state:ge},A=oe({...L,id:l},ge)),A};return c.follow(I),en&&c.subscribe((ge,F,L)=>{le&&!F&&!ks()&&({...g,keys:[...L]},void 0)}),I},destroy(){z||(z=!0,Os(j),Is(()=>m.forEach(M=>M())),en&&({...g},void 0))}};return ti(j,c),fi(j,p,e),en&&({...g},void 0),j},o=s=>Ds(()=>a(s));return Object.defineProperty(o,"name",{value:n}),Object.assign(o,{options:e.options,slots:t})}function Jc(e,t){let n=e,r=t??{};return[...new Set([...Object.keys(n),...Object.keys(r)])].filter(o=>!Hn(n[o],r[o]))}var pi=new WeakMap;function So(e){let t=pi.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(r).map(([a,o])=>[a,o.props??{}]))},pi.set(e,t)}return t}var jr=e=>xa(e);function tu(e,t,n,r,a){en&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(n)} (${r}, ${a})`)}function gi(e,t,n,r){let a=r.source??fa(r.reason);en&&(e.label,e.id,r.reason,void 0),tu(e,t,n,r.reason,a)}var Ro="pointer",Mo=!1,bi=!1;var Co=!1,Yr="mouse",Eo=!1,nu=()=>Eo=!1,Ma=null,ru=()=>Ma=null;function xi(e){e.key!=="Enter"&&e.key!==" "||(Ma=e.target,setTimeout(ru))}function au(e){xi(e),Co=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(Ro="keyboard")}function vi(e){if(Ro="pointer",Co=!1,!("pointerType"in e)){Eo||(Yr="touch");return}Eo=!0,setTimeout(nu);let t=e.pointerType;Yr=Si(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function yi(){Mo||typeof document>"u"||(Mo=!0,document.addEventListener("keydown",au,!0),document.addEventListener("keyup",xi,!0),document.addEventListener("pointerdown",vi,!0),document.addEventListener("touchstart",vi,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(Co=!0)}))}function ki(){Mo||bi||(bi=!0,queueMicrotask(yi))}function Si(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function ou(e){return e.detail>0?Yr:!!Ma&&Ma.contains(e.target)?"keyboard":"virtual"}var wi=()=>Ro==="keyboard"?"keyboard":Yr;function Mi(e){if(yi(),!e)return wi();if(!ma(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return ou(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?Si(e)?"virtual":t:"button"in e?Yr:wi()}var su=(e,t)=>fa(e,t&&(()=>Mi(t)));function Ei(){return ki(),su}function iu(e){let{store:t,options:n}=e,r=Ei(),a=(o,s,i)=>{Hn(t.get()[o],s)||(t.set({[o]:s}),gi(e,o,s,{reason:"action",source:i}))};return Ts(e,()=>t.get().pending),{internal:{press(o,s=i=>n().action?.(o,i)){let i=t.get();if(Er(i)||i.pending)return o?.preventDefault();let l=r("action",o);a("error",void 0,l),Cs(s,l,{pending:c=>a("pending",c,l),done:()=>{},failed:c=>a("error",c,l)})}}}}var lu=iu,cu=hi({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button",element:"unknown",pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button"}),api:e=>lu(e),slots:e=>({root:e({...Ns(t=>t.element),focus:"tab-stop",state:t=>({disabled:Er(t),pending:t.pending,error:t.error}),attrs:t=>({...As(t.element,{type:t.type,disabled:Er(t),focusable:t.focusableWhenDisabled}),...t.pending&&!Er(t)&&{"aria-disabled":"true"},"aria-busy":t.pending?"true":void 0,"data-disabled":Er(t)?"":void 0,"data-pending":t.pending?"":void 0}),press:({api:t},n)=>t.internal.press(n),on:{keydown:(t,{el:n})=>Ps(t,n),keyup:(t,{el:n})=>Fs(t,n)},bind(t,{store:n}){return n.set({element:ha(t)}),xs(t,n)}})})}),Ri=cu;var kt=vs(require("react"),1);var Ea=vs(require("react"),1);function uu(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function No(...e){let t={};for(let n of e)for(let r in n){let a=n[r];if(a===void 0)continue;let o=t[r];o===void 0?t[r]=a:r==="className"&&o?t.className=`${o} ${a}`:r==="style"&&o?t.style=du(o,a):r==="ref"&&o?t.ref=Ti(o,a):/^on[A-Z]/.test(r)&&typeof o=="function"&&typeof a=="function"?t[r]=(...s)=>{a(...s),uu(s[0])||o(...s)}:t[r]=a}return t}function du(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let n=(r,a)=>typeof r=="function"?r(a):r;return r=>({...n(e,r),...n(t,r)})}var Ci=new WeakMap;function To(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function Ti(e,t){if(!e||!t)return e??t;let n=Ci.get(e);n||Ci.set(e,n=new WeakMap);let r=n.get(t);return r||(r=a=>{let o=[To(e,a),To(t,a)];return()=>o.forEach((s,i)=>typeof s=="function"?s():To(i?t:e,null))},n.set(t,r)),r}function Ao(e){let t=e,n=t;for(;n?.$$typeof===Symbol.for("react.lazy");)t=n._init(n._payload),n=t;return t}function Ra(e,t,n,r={}){if(typeof t.className=="function"&&(t={...t,className:t.className(r)}),typeof t.style=="function"&&(t={...t,style:t.style(r)}),typeof t.children=="function"&&(t={...t,children:t.children(r)}),typeof n=="function")return n(t,r);let a=Ao(n);return a?Ea.cloneElement(a,No(t,a.props)):Ea.createElement(e,t)}var Pi=require("react/jsx-runtime"),Fi=(e,t="")=>Object.fromEntries(e.split(" ").map(n=>[n.toLowerCase(),t+n])),zi={class:"className",for:"htmlFor",checked:"defaultChecked",...Fi("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},mu=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),Ca=new Map;function fu(e){let t=Ca.get(e);if(t)return t;t={};for(let n of e.split(";")){let r=n.indexOf(":");if(r===-1)continue;let a=n.slice(0,r).trim();t[a.startsWith("--")?a:a.replace(/-(\w)/g,(o,s)=>s.toUpperCase())]=n.slice(r+1).trim()}return Ca.size>=500&&Ca.clear(),Ca.set(e,t),t}var Bi=Object.assign(Fi("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),Ii={by:"framework",attaches:Object.keys(Bi)};function pu(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[zi[n]??n]=mu.has(n)?!0:n==="style"?fu(r):r)}return t}function Di(e,t){let n=`ui-sdk-${kt.useId()}`,r=(y={})=>io(()=>e({...t,...y,controller:void 0,id:n})),[a,o]=kt.useState(()=>r());kt.useLayoutEffect(()=>Wr(a),[a]);let s={...t,id:n},i=bu(t),l=a.get(),c=Fo(i,()=>a.preview(s)),m=c&&{options:s,outers:i,base:l,state:c,handed:!1,pending:new Set};kt.useLayoutEffect(()=>{hu(a,s,m,i)});let d=kt.useRef({mounted:0,destroyed:!1});kt.useEffect(()=>{let y=d.current;return y.mounted++,Zr.delete(a),Ni?.unregister(y),y.destroyed&&(y.destroyed=!1,o(r(xu(e,a,t)))),()=>{y.mounted--,queueMicrotask(()=>{if(y.mounted||y.destroyed)return;Hr(a);let k=()=>{y.destroyed=!0,a.destroy()};Bo.has(a)?Io(a)?wu(a,k):k():Ni?.register(y,a,y)})}},[a]),kt.useEffect(()=>lo());let g=kt.useMemo(()=>({primitive:e,instance:a,get state(){return zo(this)},get api(){return a.api}}),[a]);if(!m)return g;let b=vu(g,{});return Qr.set(b,m),b}var Qr=new WeakMap,Ta;function hu(e,t,n,r){n&&(n.handed=!0);let a=Ta;Ta=n;try{Fo(r,()=>e.setOptions(t))}finally{Ta=a}}var gu=new WeakMap;function bu(e){let t;for(let n in e){let r=gu.get(e[n]);r&&(t??=[]).push(r)}return t}function Fo(e,t){if(!e)return t();let n=t;for(let r of e){let a=n;n=()=>Na(r,a)}return n()}function vu(e,t){let n=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>zo(n),enumerable:!0}}),r=Qr.get(e);return r&&Qr.set(n,r),n}function zo(e){let{instance:t}=e,n=t.get(),r=Qr.get(e);return!r||r.handed?n:(r.base!==n&&(r.base=n,r.state=Fo(r.outers,()=>t.preview(r.options))),r.state??n)}function Na(e,t,n){let r=zo(e);return r===e.instance.get()&&!n?t(r):e.instance.view(r,()=>t(r),n)}var Bo=new WeakMap,Io=e=>!!Bo.get(e)?.isConnected,Ni=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),Zr=new Map,Lo;function wu(e,t){Zr.set(e,t),Lo??=setInterval(()=>{for(let[n,r]of Zr)Io(n)||(Zr.delete(n),r());Zr.size||(clearInterval(Lo),Lo=void 0)},1e3)}function xu(e,t,n){let r=So(e).options,a=t.get(),o={};for(let s in a){let i=`default${s[0].toUpperCase()}${s.slice(1)}`;i in r&&n[s]===void 0&&(o[i]=a[s])}return o}var Ai=new WeakMap;function yu(e){let t=Ai.get(e);if(t)return t;let n=Sa(e,Ii),r=!1;return t=a=>{if(r=!a,a)return n(a);queueMicrotask(()=>{r&&n(null)})},Ai.set(e,t),t}function ku(e,t,n,r){yo(e,n.id);let a={};for(let[s,i]of Object.entries(ka(e))){let l=Bi[s];l&&(a[l]=c=>{i(c.nativeEvent),c.nativeEvent.defaultPrevented&&!c.isDefaultPrevented()&&c.preventDefault()})}let o=ho(Xr(e,t,r),s=>n[zi[s]??s]!=null);return No(a,n,pu(o),{id:n.id,ref:yu(e)})}function Su(e,t,n=[]){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>e[a]===t[a]||n.includes(a))}var Po=new WeakMap;function Mu(e,t){for(let n in{...e,...t})if(!(typeof e[n]=="function"&&typeof t[n]=="function")&&!Hn(e[n],t[n]))return!0;return!1}function Eu(e,t,n,r){let{instance:a}=e,[,o]=kt.useReducer(b=>b+1,0),s=a.part(t,n,!0),i=Na(e,b=>({handle:e,around:r,props:n,snapshot:ya(s,n,b),read:new Set,attrs:Xr(s,n,b),present:Vr(s,n,b),version:jr(a)}),r),l=new Proxy(i.snapshot,{get(b,y){return typeof y=="string"&&i.read.add(y),b[y]}}),c=kt.useRef(i),m=Qr.get(e);m&&!m.handed&&m.pending.add(c);let d=kt.useCallback((b,y=!1)=>{let k=c.current;Na(k.handle,v=>{if(k.read.size){let w=ya(s,k.props,v);for(let S of k.read)if(!fo(w[S],k.snapshot[S]))return k.snapshot=w,!0}let p=Vr(s,k.props,v);return p!==k.present?!0:jr(a)===k.version&&!y?!1:(k.version=jr(a),p&&!Su(Xr(s,k.props,v),k.attrs,b?void 0:go(s)))},k.around)&&o()},[a,s]);kt.useLayoutEffect(()=>{let b=s.props!==n&&Mu(s.props,n);wo(s,n),m?.pending.delete(c),s.el&&!Io(a)&&Bo.set(a,s.el),c.current=i,d(!0),b&&Po.get(a)?.forEach(y=>y())});let g=bo(s,n);return kt.useLayoutEffect(()=>{let b=()=>d(!0,!0),y=Po.get(a);y||Po.set(a,y=new Set),y.add(b);let k=vo(s,()=>{Ta?.pending.has(c)||d(!1)},c.current.props);return()=>{y.delete(b),k()}},[s,g,d]),l}var Li=new WeakMap;function Ru(e){let t=Li.get(e);return t||Li.set(e,t={context:kt.createContext(null),provides:new Set,keyed:new Set}),t}function _i(e,t,n,r={},a="div"){let o=typeof e=="function"?e:e.primitive,{context:s,provides:i,keyed:l}=Ru(o),c=kt.useContext(s),m=typeof e=="function"?c?.handle:e;if(!m)throw new Error(`The ${o.name} ${t} part must be used inside its root.`);let{render:d,...g}=r,b=kt.useMemo(()=>({handle:m,around:{}}),[m]),y=c?.handle===m?c:b,k=l.has(t)?{...n,value:n.id}:n,B=i.has(t)?{handle:m,around:{...y.around,[t]:k},shown:{...y.shown,[t]:n}}:y,v=Eu(m,t,n,B.shown),p=m.instance.part(t,n,!0);kt.useLayoutEffect(()=>()=>Sa(p,Ii)(null),[p]);let w=Na(m,x=>{if(!Vr(p,n,x))return;let U=Ao(d),Q=kt.isValidElement(U)?U.props.id:void 0,J=Q===void 0?g:{...g,id:Q};return ku(p,n,J,x)},B.shown),S=w?Ra(a,w,d,v):null;return B===c?S:(0,Pi.jsx)(s.Provider,{value:B,children:S})}function Oi({disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a,onClick:o,render:s,...i}){let l=Di(Ri,{disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:a}),c=m=>{l.api.internal.press(m.nativeEvent,d=>o?.(m,d)),m.nativeEvent.defaultPrevented&&!m.isDefaultPrevented()&&m.preventDefault()};return _i(l,"root",{},{...i,render:(m,d)=>Ra("button",{...m,onClick:c},s,d)},"button")}var aa=require("react");var Qt=require("react");var Jr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function pr(e,t){let n=[],r=0,a=0;for(let o=0;o<e.length;o++){let s=e[o];s==="("?r++:s===")"?r--:s===t&&r===0&&(n.push(e.slice(a,o)),a=o+1)}return n.push(e.slice(a)),n.map(o=>o.trim()).filter(Boolean)}var ea=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Cr(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?ea(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Oo(e,t,n){let[r,a,o,s]=pr(e," ");return s?[r==="right"?t-Cr(a,t):Cr(a,t),o==="bottom"?n-Cr(s,n):Cr(s,n)]:((r==="top"||r==="bottom"||a==="left"||a==="right")&&([r,a]=[a,r]),[Cr(r,t),Cr(a,n)])}var $i=new WeakMap;function Tr(e,t=""){let n=$i.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let o=a.getContext("2d",{willReadFrequently:!0});o&&(o.drawImage(e,0,0,1,1),o.getImageData(0,0,1,1),r=!0)}catch{}return $i.set(e,{key:t,ok:r}),r}var Do=new WeakMap;function $o(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=Do.get(e);if(!n){let r=n=new Set;Do.set(e,r),e.addEventListener("load",()=>{Do.delete(e),r.forEach(a=>a())},{once:!0})}return n.add(t),!1}var Cu=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},Aa=new Map;function Ki(e){let t=Aa.get(e);return t||(Aa.size>200&&Aa.clear(),t=new Image,Cu(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,Aa.set(e,t)),t}function Gi(e,t,n,r,a,o,s){let i=s.objectFit,l=a.w,c=a.h;if(i!=="fill"){let b=Math.min(a.w/n,a.h/r),y=i==="cover"?Math.max(a.w/n,a.h/r):i==="none"?1:i==="scale-down"?Math.min(1,b):b;l=n*y,c=r*y}let[m,d]=Oo(s.objectPosition,a.w-l,a.h-c),g=o>0||l>a.w+.5||c>a.h+.5;g&&(e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o),e.clip()),e.drawImage(t,a.x+m,a.y+d,l,c),g&&e.restore()}var Wi=new WeakMap,Ui=!1;function Tu(e,t,n,r,a,o){if(Ui)return;let s=`${n}|${o}|${Math.round(r.w)}x${Math.round(r.h)}`,i=Wi.get(t);if(!i||i.key!==s){let l=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],m=[l,...l.querySelectorAll("*")];c.forEach((g,b)=>{let y=getComputedStyle(g),k=m[b];k.removeAttribute("class"),k.style.fill=y.fill,k.style.stroke=y.stroke,k.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(r.w)),l.setAttribute("height",String(r.h)),l.style.color=n;let d=new Image;d.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,i={key:s,image:d},Wi.set(t,i)}$o(i.image,a)&&(Tr(i.image)?e.drawImage(i.image,r.x,r.y,r.w,r.h):Ui=!0)}function Hi(e,t){let n=[];for(let r of e){let a=pr(r," "),o=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)o.unshift(a.pop());if(!a.length)continue;let s=a.join(" ").replace(/currentcolor/gi,t);o.length||n.push({color:s,at:null,px:!1});for(let i of o)n.push({color:s,at:parseFloat(i),px:i.endsWith("px")})}return n.length>1?n:null}function Nu(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let a=!!r[1],o=pr(r[3],","),s=o[0]??"",i=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=i===""&&s!=="";if(r[2]==="linear"){let y=Math.PI,k="",B=l;if(/^to\s/.test(i)){let p=/top/.test(i)?"t":/bottom/.test(i)?"b":"",w=/left/.test(i)?"l":/right/.test(i)?"r":"";p&&w?k=p+w:y={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[p||w]??Math.PI,B=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(i)){let p=parseFloat(i);y=i.endsWith("turn")?p*Math.PI*2:i.endsWith("grad")?p*Math.PI/200:i.endsWith("rad")?p:p*Math.PI/180,B=!0}let v=Hi(B?o.slice(1):o,t);return v&&{kind:"linear",repeating:a,stops:v,angle:y,corner:k}}let c=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(i),[m="",d="center"]=c?i.split(/\s*\bat\s+/):[],g=m.match(/-?[\d.]+(px|%)/g)??[],b=Hi(c?o.slice(1):o,t);return b&&{kind:"radial",repeating:a,stops:b,circle:/circle/.test(m)||g.length===1,extent:/(closest|farthest)-(side|corner)/.exec(m)?.[0]??"farthest-corner",size:g,at:d}}var La=new Map;function Au(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=La.get(n);return r||(La.size>300&&La.clear(),r=pr(t,",").map(a=>Nu(a,e.color)),La.set(n,r)),r}function qi(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Xi(e,t,n,r=1){let a=e.map(m=>m.at===null?null:m.px?m.at/Math.max(t,1e-6):m.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let m=1;m<a.length;m++){if(a[m]===null){let d=m;for(;a[d]===null;)d++;let g=a[m-1],b=Math.max(a[d],g);for(let y=m;y<d;y++)a[y]=g+(b-g)*(y-m+1)/(d-m+1)}a[m]=Math.max(a[m],a[m-1])}let o=[];e.forEach((m,d)=>{let g=a[d],b=e[d-1],y=e[d+1],k=!Jr(m.color),B=k&&!!b&&Jr(b.color),v=k&&!!y&&Jr(y.color);B&&o.push([g,qi(b.color)]),v&&o.push([g,qi(y.color)]),!B&&!v&&o.push([g,m.color])});let s=o[0][0],i=o[o.length-1][0],l=i-s;if(n&&l>1e-4){let m=Math.floor(-s/l),d=Math.ceil((r-s)/l)-m;if(d>200)return null;let g=o;o=[];for(let b=m;b<m+d;b++)for(let[y,k]of g)o.push([y+b*l,k]);s+=m*l,i=s+d*l}let c=Math.max(i-s,.02/Math.max(t,1e-6));return{from:s,to:s+c,stops:o.map(([m,d])=>[Math.min(1,Math.max(0,(m-s)/c)),d])}}function Lu(e,t,n,r){if(t.kind==="linear"){let y=t.angle;if(t.corner){let U=Math.atan2(r,n);y={tr:U,br:Math.PI-U,bl:Math.PI+U,tl:-U}[t.corner]??U}let k=Math.sin(y),B=Math.cos(y),v=Math.abs(n*k)+Math.abs(r*B),p=Xi(t.stops,v,t.repeating);if(!p)return;let w=U=>n/2+k*v*(U-.5),S=U=>r/2-B*v*(U-.5),x=e.createLinearGradient(w(p.from),S(p.from),w(p.to),S(p.to));for(let[U,Q]of p.stops)x.addColorStop(U,Q);e.fillStyle=x,e.fillRect(0,0,n,r);return}let[a,o]=Oo(t.at,n,r),s=[Math.abs(a),Math.abs(n-a)],i=[Math.abs(o),Math.abs(r-o)],l=t.extent.startsWith("closest")?Math.min:Math.max,c=l(...s),m=l(...i);if(t.size.length?(c=ea(t.size[0],n),m=t.size[1]?ea(t.size[1],r):c):t.circle?c=m=t.extent.endsWith("corner")?Math.hypot(c,m):l(c,m):t.extent.endsWith("corner")&&(c*=Math.SQRT2,m*=Math.SQRT2),c<.01||m<.01)return;let d=Xi(t.stops,c,t.repeating,Math.hypot(Math.max(...s)/c,Math.max(...i)/m));if(!d)return;let g=Math.max(0,c*d.from),b=e.createRadialGradient(0,0,g,0,0,Math.max(c*d.to,g+.001));for(let[y,k]of d.stops)b.addColorStop(y,k);e.save(),e.translate(a,o),e.scale(1,m/c),e.fillStyle=b,e.fillRect(-a,-o*c/m,n,r*c/m),e.restore()}function Pu(e,t,n,r,a){let o=Au(t),s=pr(t.backgroundSize,","),i=pr(t.backgroundPosition,","),l=pr(t.backgroundRepeat,",");for(let c=o.length-1;c>=0;c--){let m=o[c];if(!m)continue;let d=null,g=n.w,b=n.h;if(m.kind==="url"){if(d=Ki(m.src),!$o(d,a)||!Tr(d))continue;g=d.naturalWidth,b=d.naturalHeight}let y=s[c%s.length]??"auto";if(y==="cover"||y==="contain"){let X=(y==="cover"?Math.max:Math.min)(n.w/g,n.h/b);g*=X,b*=X}else{let[X="auto",z="auto"]=pr(y," "),oe=g/b;X!=="auto"&&(g=ea(X,n.w)),z!=="auto"&&(b=ea(z,n.h)),d&&X!=="auto"&&z==="auto"&&(b=g/oe),d&&X==="auto"&&z!=="auto"&&(g=b*oe)}if(!(g>=.5&&b>=.5))continue;let[k,B]=Oo(i[c%i.length]??"0% 0%",n.w-g,n.h-b),v=l[c%l.length]??"repeat",[p,w=p]=v.split(" "),S=v!=="repeat-y"&&p!=="no-repeat",x=v!=="repeat-x"&&w!=="no-repeat",U=n.x+k,Q=n.y+B,J=S?Math.floor((r.x-U)/g):0,W=S?Math.floor((r.x+r.w-U-.01)/g):0,ee=x?Math.floor((r.y-Q)/b):0,le=x?Math.floor((r.y+r.h-Q-.01)/b):0;if(!((W-J+1)*(le-ee+1)>400))try{for(let X=ee;X<=le;X++)for(let z=J;z<=W;z++)e.save(),e.translate(U+z*g,Q+X*b),d?e.drawImage(d,0,0,g,b):Lu(e,m,g,b),e.restore()}catch{e.restore()}}}function Fu(e,t,n,r,a,o,s,i){let l=t.textContent??"",c=l.replace(/\s+/g," ").trim();if(!c)return;i.selectNodeContents(t);let m=[...i.getClientRects()].filter(w=>w.width>.5);if(!m.some(s))return;let d=n.textTransform;d==="uppercase"?c=c.toLocaleUpperCase(o):d==="lowercase"?c=c.toLocaleLowerCase(o):d==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(w,S,x)=>S+x.toUpperCase()));let g=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=g?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let b=e.measureText("Hg\u0130\u015F"),y=b.fontBoundingBoxAscent,k=b.fontBoundingBoxDescent,B=e.measureText(" ").width,v=c.split(" "),p=0;m.forEach((w,S)=>{let x="";if(S===m.length-1)x=v.slice(p).join(" ");else for(;p<v.length;){let J=x?`${x} ${v[p]}`:v[p];if(x&&e.measureText(J).width>w.width+1)break;x=J,p++}if(!x||!s(w))return;let U=S===0&&!g&&/^\s/.test(l)&&w.width-e.measureText(x).width>B*.5?B:0,Q=w.top-a+(w.height-(y+k))/2+y;e.fillText(x,w.left-r+U,Q)})}var ar;function zu(e,t,n,r){let a=e.getTransform(),o=a.a,s=a.d,i=Math.max(0,Math.floor(t.x*o+a.e)),l=Math.max(0,Math.floor(t.y*s+a.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*o+a.e))-i,m=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s+a.f))-l;if(c<1||m<1)return;let d=Math.ceil(r*o*3);ar??=document.createElement("canvas"),ar.width=c+2*d,ar.height=m+2*d;let g=ar.getContext("2d");g&&(g.imageSmoothingEnabled=!1,g.drawImage(e.canvas,i,l,c,m,d,d,c,m),g.drawImage(ar,d,d,1,m,0,d,d,m),g.drawImage(ar,d+c-1,d,1,m,d+c,d,d,m),g.drawImage(ar,0,d,c+2*d,1,0,0,c+2*d,d),g.drawImage(ar,0,d+m-1,c+2*d,1,0,d+m,c+2*d,d),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(i,l,c,m),e.filter=`blur(${r*o}px)`,e.drawImage(ar,i-d,l-d),e.restore())}function Bu(e,t){let n=e.position!=="static",r=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function Iu(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let k=new Path2D;return k.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),k}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[a,o=""]=r[1].split(/\s+round\s+/),s=(k,B)=>k.endsWith("%")?parseFloat(k)/100*B:parseFloat(k)||0,i=a.trim().split(/\s+/),l=s(i[0],t.h),c=s(i[1]??i[0],t.w),m=s(i[2]??i[0],t.h),d=s(i[3]??i[1]??i[0],t.w),g=Math.max(0,t.w-d-c),b=Math.max(0,t.h-l-m),y=new Path2D;return y.roundRect(t.x+d,t.y+l,g,b,Math.min(o?s(o.trim().split(/\s+/)[0],Math.min(g,b)):0,g/2,b/2)),y}var Vi=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,_o;function Du(e){if(_o?.of===e)return _o.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return _o={of:e,is:t},t}function Zn(e,t,n){let{origin:r,region:a,pinnedIn:o,skip:s,onStale:i,cacheKey:l=document.documentElement.className,found:c}=n,m=r.left,d=r.top,g=[],b=p=>!a||p.right>a.left&&p.left<a.right&&p.bottom>a.top&&p.top<a.bottom,y=Du(document.documentElement.lang),k=document.createRange(),B=(p,w,S=!1,x=getComputedStyle(p),U)=>{if(s?.(p)||x.display==="none"||x.visibility==="hidden")return;let Q=w*Number(x.opacity);if(Q<.01)return;if(!S&&p!==t&&(x.position==="fixed"||x.position==="sticky")){g.push({element:p,opacity:w}),c?.pinned.push(p);return}let J=()=>{let X=/flex|grid/.test(x.display),z=[];for(let oe of p.childNodes){if(!(oe instanceof Element)){z.push({node:oe,childStyle:null,layer:1,z:0});continue}let j=getComputedStyle(oe),M;if(j.position!=="fixed"&&j.position!=="sticky"&&j.display!=="contents"&&(M=oe.getBoundingClientRect(),Vi(M)||!b(M)))continue;let[D,A]=Bu(j,X);z.push({node:oe,childStyle:j,layer:D,z:A,rect:M})}z.sort((oe,j)=>oe.layer-j.layer||oe.z-j.z);for(let{node:oe,childStyle:j,rect:M}of z)j?B(oe,Q,!1,j,M):oe.nodeType===Node.TEXT_NODE&&(e.globalAlpha=Q,Fu(e,oe,x,m,d,y,b,k))};if(x.display==="contents"){J();return}let W=U??p.getBoundingClientRect();if(Vi(W)||!b(W))return;if(c){if(S)c.touched=!0;else if(!c.loose){let X=p.style;c.loose=x.animationName!=="none"||x.backgroundImage!=="none"&&x.backgroundAttachment.includes("fixed")||!!X&&!!(X.transform||X.translate||X.rotate||X.scale)}}let ee={x:W.left-m,y:W.top-d,w:W.width,h:W.height},le=Iu(x.clipPath,ee);le&&(e.save(),e.clip(le));try{v(p,x,W,ee,Q,J)}finally{le&&e.restore()}},v=(p,w,S,x,U,Q)=>{let J=Math.min(parseFloat(w.borderTopLeftRadius)||0,S.width/2,S.height/2),W=/blur\(([\d.]+)px\)/.exec(w.backdropFilter);W&&zu(e,x,J,Number(W[1])),e.globalAlpha=U;let ee=w.backgroundClip!=="text";if(ee&&Jr(w.backgroundColor)&&(e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,J),e.fillStyle=w.backgroundColor,e.fill()),ee&&w.backgroundImage!=="none"){let z={...x};a&&(z.x=Math.max(x.x,a.left-m),z.y=Math.max(x.y,a.top-d),z.w=Math.min(x.x+x.w,a.right-m)-z.x,z.h=Math.min(x.y+x.h,a.bottom-d)-z.y);let oe=w.backgroundAttachment.includes("fixed")?{x:-m,y:-d,w:innerWidth,h:innerHeight}:x;e.save(),e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,J),e.clip(),Pu(e,w,oe,z,i),e.restore()}let le=parseFloat(w.borderTopWidth)||0;if(le>0&&w.borderTopStyle!=="none"&&Jr(w.borderTopColor)&&(e.beginPath(),e.roundRect(x.x+le/2,x.y+le/2,x.w-le,x.h-le,Math.max(0,J-le/2)),e.lineWidth=le,e.strokeStyle=w.borderTopColor,e.setLineDash(w.borderTopStyle==="dashed"?[4,3]:[]),e.stroke(),e.setLineDash([])),p instanceof SVGSVGElement){Tu(e,p,w.color,x,i,l);return}if(p instanceof HTMLCanvasElement){p.width&&p.height&&Tr(p)&&e.drawImage(p,x.x,x.y,x.w,x.h);return}if(p instanceof HTMLImageElement){let z=p.currentSrc||p.src;if(!z)return;let oe=p.complete&&p.naturalWidth&&Tr(p,z)?p:Ki(z);$o(oe,i)&&Tr(oe,z)&&Gi(e,oe,oe.naturalWidth,oe.naturalHeight,x,J,w);return}if(p instanceof HTMLVideoElement){p.readyState>=2&&p.videoWidth&&Tr(p,p.currentSrc)&&Gi(e,p,p.videoWidth,p.videoHeight,x,J,w);return}let X=p!==t&&w.overflow!=="visible"&&p!==document.body&&p!==document.documentElement;X&&(e.save(),e.beginPath(),e.roundRect(x.x,x.y,x.w,x.h,J),e.clip()),Q(),X&&e.restore()};B(t,1);for(let p=0;p<g.length;p++){if(o){let w=g[p].element.getBoundingClientRect();if(!(w.right>o.left&&w.left<o.right&&w.bottom>o.top&&w.top<o.bottom))continue}B(g[p].element,g[p].opacity,!0)}e.globalAlpha=1}function Pa(e,t,n,r,a){Zn(e,t,{...a,origin:n,region:{left:n.left-r,top:n.top-r,right:n.left+n.width+r,bottom:n.top+n.height+r}})}function Ut(e,t,{omega:n,zeta:r},a){let o=e.x-t;if(r>.9995){let l=e.v+n*o,c=Math.exp(-n*a);e.x=t+(o+l*a)*c,e.v=(e.v-n*l*a)*c}else{let l=n*Math.sqrt(1-r*r),c=(e.v+r*n*o)/l,m=Math.exp(-r*n*a),d=Math.cos(l*a),g=Math.sin(l*a),b=(o*d+c*g)*m;e.x=t+b,e.v=m*l*(c*d-o*g)-r*n*b}let s=Math.max(1,Math.abs(t)),i=Math.abs(e.x-t)<5e-4*s&&Math.abs(e.v)<.005*s;return i&&(e.x=t,e.v=0),!i}var ta={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},pt={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Wo={...ta,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},_u={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},ji={...ta,stack:3.5,hold:.5},$p={...Wo,stack:ji.stack,hold:ji.hold},yn={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},hn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},At={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Qn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Uo(e){return Qn.on?Math.min(Math.max(Qn.reach*e,Qn.reachMin),Math.max(Qn.reachMin,Qn.reachMax)):0}var qn={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Go=new WeakSet;var Qi=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Yi(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var wt=(e,t,n)=>e+(t-e)*n,te=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Bn=(e,t,n)=>{let r=te((n-e)/(t-e));return r*r*(3-2*r)},or=(e,t,n)=>[wt(e[0],t[0],n),wt(e[1],t[1],n),wt(e[2],t[2],n)],Ji=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,Ou=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function hr(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(Ou(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Nr=120,Zi=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],$u=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Gu=`#version 300 es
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
`;function Wu(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(u,f)=>{let T=t.createShader(u);return T?(t.shaderSource(T,f),t.compileShader(T),T):null},r=n(t.VERTEX_SHADER,$u),a=n(t.FRAGMENT_SHADER,Gu),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){for(let u of[r,a])t.getShaderParameter(u,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(u));return null}t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i=()=>{let u=document.createElement("canvas");return{canvas:u,ctx:u.getContext("2d")}},l=u=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,u?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=u=>{let f=t.createTexture();return t.bindTexture(t.TEXTURE_2D,f),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),l(u),u&&t.generateMipmap(t.TEXTURE_2D),f},m=i(),d=(u,f,T,R)=>{let h=f.width,C=f.height;if(!u.tex||u.w!==h||u.h!==C?(u.tex&&t.deleteTexture(u.tex),u.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,u.tex),l(T),t.texStorage2D(t.TEXTURE_2D,T?Math.floor(Math.log2(Math.max(h,C)))+1:1,t.RGBA8,h,C),u.w=h,u.h=C,R=null):t.bindTexture(t.TEXTURE_2D,u.tex),R&&m.ctx){let N=Math.min(h,Math.max(m.canvas.width,R.w)),Y=Math.min(C,Math.max(m.canvas.height,R.h));(m.canvas.width!==N||m.canvas.height!==Y)&&(m.canvas.width=N,m.canvas.height=Y),R={x:Math.min(R.x,h-N),y:Math.min(R.y,C-Y),w:N,h:Y};let K=m.ctx;K.globalCompositeOperation="copy",K.imageSmoothingEnabled=!1,K.drawImage(f,R.x,R.y,R.w,R.h,0,0,R.w,R.h),t.texSubImage2D(t.TEXTURE_2D,0,R.x,C-R.y-R.h,t.RGBA,t.UNSIGNED_BYTE,m.canvas)}else R=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,f);return T&&t.generateMipmap(t.TEXTURE_2D),R??null},g=i(),b=i();if(!g.ctx||!b.ctx)return null;let y=12,k=new Map,B=0,v=(u,f)=>{let T=i();return T.canvas.width=u,T.canvas.height=f,T},p=(u,f,T,R)=>{let h=`${u}x${f}|${T}x${R}`,C=k.get(h);if(!C){if(k.size>=y){let N="",Y=1/0;for(let[se,_]of k)_.used<Y&&([N,Y]=[se,_.used]);let K=k.get(N);for(let se of K?[K.back,K.front]:[])se&&(se.canvas.width=se.canvas.height=0);k.delete(N)}k.set(h,C={back:v(u,f),front:null,used:0})}return T&&!C.front&&(C.front=v(T,R)),C.used=++B,C},w={most:2},S=(u,f)=>{let T=u.refraction;if(!T||u.blob?.material||te(T.blurMix??1)<1)return 0;let R=Math.max(0,T.blur??0)*Math.min(1,Math.max(.05,u.tune?.frostEdge??1))*f;return R>0?te(Math.floor(Math.log2(R*.8)-.5),0,w.most):0},x=new Map,U=i();if(!U.ctx)return null;let Q=[],J=new Map,W=.5,ee=400,le=2e3,X=!1,z=!1,oe={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,oe.front),t.activeTexture(t.TEXTURE0);let j=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(o,"uBack"),0),t.uniform1i(t.getUniformLocation(o,"uFront"),1),t.uniform1i(t.getUniformLocation(o,"uAround"),2);let M={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(o,"uFrostPic"),3);let D=t.getUniformLocation(o,"uFrostPass"),A=0,I={tex:null,fbo:null,w:0,h:0,broken:!1},ge=(u,f)=>{if(I.broken)return!1;if(I.tex&&I.w>=u&&I.h>=f)return!0;let T=Math.max(I.w,u),R=Math.max(I.h,f);return I.tex&&t.deleteTexture(I.tex),I.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,I.tex),l(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,T,R),I.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,I.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,I.tex,0),I.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),I.w=T,I.h=R,!I.broken},F=new Map,L=u=>(F.has(u)||F.set(u,t.getUniformLocation(o,u)),F.get(u)??null),O=[],fe=[],be=[],E=(u,f,T,R,h)=>{fe.push(u),be.push(T===void 0?1:R===void 0?2:h===void 0?3:4),O.push(f,T??0,R??0,h??0)},ne=new Map,ve=()=>{for(let u=0;u<fe.length;u++){let f=u*4,T=O[f],R=O[f+1],h=O[f+2],C=O[f+3],N=ne.get(fe[u]);if(N&&N[0]===T&&N[1]===R&&N[2]===h&&N[3]===C)continue;N?[N[0],N[1],N[2],N[3]]=[T,R,h,C]:ne.set(fe[u],N=[T,R,h,C]);let Y=L(fe[u]);be[u]===1?t.uniform1f(Y,T):be[u]===2?t.uniform2f(Y,T,R):be[u]===3?t.uniform3f(Y,T,R,h):t.uniform4f(Y,T,R,h,C)}},G=new WeakMap,ce=new Set,Me=window.matchMedia("(prefers-reduced-motion: reduce)"),_e=!1,tt=document.createElement("canvas");tt.width=tt.height=1;let H=tt.getContext("2d",{willReadFrequently:!0}),Xt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,xt=new Map,Jt=u=>{if(!H)return[1,1,1,1];let f=Xt.test(u)&&!/currentcolor/i.test(u),T=f?xt.get(u):void 0;if(T)return[T[0],T[1],T[2],T[3]];let R=document.createElement("span");R.style.color=u,document.body.appendChild(R);let h=getComputedStyle(R).color;R.remove(),H.clearRect(0,0,1,1),H.fillStyle=h,H.fillRect(0,0,1,1);let[C,N,Y,K]=H.getImageData(0,0,1,1).data;return f&&(xt.size>400&&xt.clear(),xt.set(u,[C/255,N/255,Y/255,K/255])),[C/255,N/255,Y/255,K/255]},Oe={x:0,y:0,active:!1,moved:!1,mix:0},We={x:0,y:0,over:null,id:-1},Xe=new Map,Ye=!1,Rt=u=>u.canvas.parentElement,Vt=u=>!!u.blob&&Math.abs(We.x-(u.sx-u.bodyX+u.blob.x))<=u.blob.hx&&Math.abs(We.y-(u.sy+u.blob.y))<=u.blob.hy,at=(u,f)=>{if((Math.abs(We.x-f.sx)>f.hx||Math.abs(We.y-f.sy)>f.hy)&&!Vt(f))return!1;if(f.free)return!0;let T=Rt(u);return!!T&&We.over instanceof Node&&T.contains(We.over)&&!T.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ue=u=>{let f=Rt(u);for(let[T,R]of Xe){let h=Rt(T);if(T!==u&&!R.free&&T.visible&&f&&h&&h!==f&&f.contains(h)&&at(T,R))return!1}return!0},yt=(u,f,T)=>{let R=Xe.get(u);if(!R)return!1;let h=R.press||R.key,C=yn.on&&h?yn.press:0;if(T){let N=R.glow.x!==C;return R.glow.x=C,R.glow.v=0,N}return Ut(R.glow,C,h?{omega:2*Math.PI/Math.max(yn.rise,.01),zeta:te(1-yn.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(yn.fade,.01),zeta:1},f)},nt=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",mt=new Map,P=(u,f=!1)=>{if(f)return{...P(u),..._u};if(u<=0)return ta;if(u>=1)return Wo;let T={...ta};for(let R of Object.keys(T))T[R]=wt(ta[R],Wo[R],u);return T},me=(u,f,T,R,h,C=!1,N=!1)=>{let Y=Rt(u);if(!Y)return null;let K=mt.get(u);K||mt.set(u,K={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let se=Y.getBoundingClientRect();K.glow.x<.08&&(K.spread.x=K.spread.v=0),K.x=f===void 0?0:te(f-(se.left+se.width/2),-se.width/2,se.width/2),K.y=T===void 0?0:te(T-(se.top+se.height/2),-se.height/2,se.height/2),K.choice=!!R,K.halo=C,K.brief=N,K.height=(R??h??Y).offsetHeight,K.small=R?0:1-Bn(2,2.4,(h??Y).offsetWidth/Math.max(K.height,1));let _=P(K.small,K.brief);return K.level=Math.min(Math.max(K.glow.x,0)+(R?_.select:1),_.stack),K.hold=_.hold,Je(),K},we=(u,f,T)=>{let R=mt.get(u);if(!R)return!1;if(T){let se=R.glow.x!==0;return R.glow.x=R.glow.v=R.spread.x=R.spread.v=R.hold=0,se}let h=R.by!==-1||R.key||R.hold>0,C=R.hold>0;R.hold=Math.max(0,R.hold-f);let N=P(R.small,R.brief),Y=Ut(R.glow,h?R.level:0,{omega:h?N.riseSpeed:N.fadeSpeed,zeta:1},f),K=Ut(R.spread,h||R.glow.x>.004?1:0,{omega:N.spreadSpeed,zeta:1},f);return C||Y||K&&R.glow.x>.004},vt=u=>{let f=mt.get(u);if(!f||f.glow.x<=.004)return;let T=P(f.small,f.brief),R=Math.max(.5,u.grow??1),h=te(f.spread.x),C=f.choice?T.selectReach+T.selectSpread*h:T.reach+T.spread*h;return{x:f.x/R,y:f.y/R,r:f.height*C,amount:Math.max(0,f.glow.x)*T.amount,blob:1,halo:f.halo?{around:"body",amount:T.halo}:void 0}},Ct=new Map,tn=u=>{let f=Ct.get(u);return f||Ct.set(u,f={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),f},$t=(u,f)=>{let T=u.getBoundingClientRect();return{x:T.left+T.width/2-f.x.x,y:T.top+T.height/2-f.y.x}},Ln=(u,f)=>{f.by=null,u.held=!1},En=(u,f,T)=>{let R=Ct.get(u);if(!R&&u.grow===void 0)return!1;let h=Rt(u);if(!h)return!1;let C=R??tn(u);C.by&&(u.pull!==!0||!At.on)&&Ln(u,C);let N=1,Y=1,K=!1;if(T)C.x.x=C.x.v=C.y.x=C.y.v=C.driftX=C.driftY=0;else if(C.by||C.x.x!==0||C.y.x!==0||C.x.v!==0||C.y.v!==0||C.driftX!==0||C.driftY!==0){let Gt=Math.max(h.offsetWidth,1),Wt=Math.max(h.offsetHeight,1),Ft=Math.max(Gt,Wt),_t=Ft<=At.smallUntil,Qe=0,re=0,q=C.by;if(q){let xe=$t(h,C),Ke=_t?q.nowX-q.x-(xe.x-q.cx):q.nowX-te(q.nowX,xe.x-Gt/2,xe.x+Gt/2),Ae=_t?q.nowY-q.y-(xe.y-q.cy):q.nowY-te(q.nowY,xe.y-Wt/2,xe.y+Wt/2),qe=_t?At.smallReach+At.smallReachPerPx*Ft:Math.min(At.reachMax,At.reach+At.reachPerPx*Ft);Qe=Yi(Ke,qe,At.resistance),re=Yi(Ae,qe,At.resistance),f>0&&(C.driftX+=((xe.x-q.lastX)/f-C.driftX)*Math.min(1,f*At.driftIn),C.driftY+=((xe.y-q.lastY)/f-C.driftY)*Math.min(1,f*At.driftIn)),q.lastX=xe.x,q.lastY=xe.y}else C.driftX=Math.abs(C.driftX)<1?0:C.driftX*Math.exp(-f*At.driftOut),C.driftY=Math.abs(C.driftY)<1?0:C.driftY*Math.exp(-f*At.driftOut);let de=q?{omega:2*Math.PI/(At.follow+At.followPerPx*q.size),zeta:1}:{omega:2*Math.PI/At.release,zeta:1-At.releaseBounce},Pe=Ut(C.x,Qe,de,f),Ve=Ut(C.y,re,de,f),et=_t?At.smallStretchMax:At.stretchMax,pe=(xe,Ke,Ae)=>Math.min(et,At.stretch*Math.abs(xe.x)/Ke+At.stretchPerSpeed*Math.abs(xe.v)+At.stretchPerDrift*Math.abs(Ae)),ut=pe(C.x,Gt,C.driftX),$e=pe(C.y,Wt,C.driftY);N=(1+ut)/Math.sqrt(1+$e),Y=(1+$e)/Math.sqrt(1+ut),K=!!q||Pe||Ve||C.driftX!==0||C.driftY!==0}let se=Math.abs(C.x.x)>.01||Math.abs(C.y.x)>.01,_=`${C.x.x.toFixed(3)}px`,Fe=`${C.y.x.toFixed(3)}px`,Te=se?C.own?`calc(${C.own[0]} + ${_}) calc(${C.own[1]??"0px"} + ${Fe})`:`${_} ${Fe}`:"",ue=u.grow??1,Ze=Math.abs(N-1)<1e-4&&Math.abs(Y-1)<1e-4,Pt=Ze?ue===1?"":ue.toFixed(4):`${(ue*N).toFixed(5)} ${(ue*Y).toFixed(5)}`;(Te!==C.moved||Pt!==C.scaled)&&(K=!0),Te!==C.moved&&(h.style.translate=C.moved=Te),Pt!==C.scaled&&(h.style.scale=C.scaled=Pt);let Ee=u.pulled??(u.pulled={x:0,y:0,sx:1,sy:1});return Ee.x=se?C.x.x:0,Ee.y=se?C.y.x:0,Ee.sx=Ze?1:N,Ee.sy=Ze?1:Y,K},$=u=>{let f=Oe.x-u.screenX,T=Oe.y-u.screenY,R=Math.hypot(f,T),h=u.cursorLight?Oe.mix:0;return{aim:h>0&&R>.5?Math.round(Math.atan2(T,f)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:h}},Le=(u,f)=>{let T=yn.on&&f.pointerLight!==!1?te(u.glow.x):0;if(T<=0)return null;let R=.2126*f.surface[0]+.7152*f.surface[1]+.0722*f.surface[2],h=u.onBlob&&u.blob?Math.max(u.blob.hx,u.blob.hy):Math.max(f.hx,f.hy),C=te(yn.size*2*h,yn.sizeMin,Math.max(yn.sizeMin,yn.sizeMax));return[u.x,u.y,C,T*te(wt(yn.strengthDark,yn.strength,Bn(.25,.6,R)))]},he=4,He=Array.from({length:he},(u,f)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(T=>`${T}[${f}]`)),Ge=Array.from({length:he},(u,f)=>`uNearPair[${f}]`),ot=He[0].length*4+2,ye=u=>u.refraction?u.strength*Math.max(0,u.tune?.mirror??1)*te((1-u.refraction.frost)/.4):0,Ne=u=>{let f=u.reflection?te(u.reflection.height*pt.reach,pt.reachMin,Math.max(pt.reachMin,pt.reachMax)):0;return{deep:Math.max(.01,pt.depth)*Math.max(1,Math.min(u.hx,u.hy,f||1/0)),reach:ye(u)>0&&u.reflection?f:0,soft:Math.max(0,pt.soft)*f}},ke=new Map,ht=new Set,Bt=!1,Rn=(u,f)=>{let T=Rt(u);if(!T||!f||f.width<2||f.height<2)return null;let R=f.scale&&f.scale>0?f.scale:1,h=Math.max(0,Math.min(f.radius,f.hx-.5,f.hy-.5)),C=f.refraction?(f.band??0)*f.unit:0;return{v:u,m:f,host:T,g:R,sx:f.screenX,sy:f.screenY,x:f.screenX+f.bodyX*R,y:f.screenY,hx:Math.max(f.hx,.5*f.unit)*R,hy:Math.max(f.hy,.5*f.unit)*R,r:h*R,fr:Math.min(Math.max(h,C),Math.max(0,Math.min(f.hx,f.hy)-.5))*R,rest:Nr*f.unit*R,du:f.unit*R}},mn=(u,f,T,R,h)=>{let C=1/u.du,N=f.m,Y=N.refraction,K=N.border?Math.max(0,N.borderWidth??1):0,se=N.border??N.color;h.push((f.x-u.sx)*C,(f.y-u.sy)*C,f.hx*C,f.hy*C),h.push(f.r*C,f.fr*C,Math.max(T*C,.001),Math.max(N.bevel,2)*f.du*C),h.push(N.color[0],N.color[1],N.color[2],Y?te(Y.frost):0),h.push(se[0],se[1],se[2],K>0?te(N.borderAlpha??1):0),h.push((Y?.refract??0)*f.du*C,Y?1:0,K*f.g*C,$(N).aim),h.push(N.shadow*N.strength,N.shadowSoftness*f.du*C,N.shadowOffset*f.du*C,f.du*C);let _=Ne(N),Fe=ye(u.m);h.push(_.deep*f.g*C,_.reach*f.g*C,_.soft*f.g*C,Fe>0?ye(N)/Fe:0);let Te=N.glow??vt(f.v);Te?h.push((f.sx+Te.x*f.g-u.sx)*C,(f.sy+Te.y*f.g-u.sy)*C,Te.r*f.g*C,Math.max(0,Te.amount)):h.push(0,0,1,0);let ue=Xe.get(f.v),Ze=ue?Le(ue,N):null;Ze?h.push((f.sx+Ze[0]*f.g-u.sx)*C,(f.sy+Ze[1]*f.g-u.sy)*C,Ze[2]*f.g*C,Ze[3]):h.push(0,0,1,0),h.push(u.host.compareDocumentPosition(f.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,R)},Ie=u=>{let f=[],T=new Set;for(let N of ce){if(N.button!==!0||!N.visible)continue;T.add(N);let Y=u.get(N);Y===void 0&&u.set(N,Y=N.lens(!1));let K=Rn(N,Y);K&&f.push(K)}ht=T;let R=new Set,h=new Set,C=new Set;for(let N of f){let Y=[];for(let Te of f){if(Te===N||N.host.contains(Te.host)||Te.host.contains(N.host))continue;let ue=Uo(Math.min(N.rest,Te.rest));if(ue<=0)continue;let Ze=Math.max(Math.abs(Te.x-N.x)-N.hx-Te.hx,Math.abs(Te.y-N.y)-N.hy-Te.hy),Pt=ue*(1-Bn(.5,1,Ze/ue));Pt>.05&&Y.push({b:Te,gap:Ze,k:Pt,join:(1-Bn(ue/4,ue/2,Ze))*te(Qn.light)})}Y.sort((Te,ue)=>Te.gap-ue.gap);let K=[],se=[];for(let{b:Te,k:ue,join:Ze}of Y.slice(0,he))mn(N,Te,ue,Ze,K),se.push(Te.host);let _=ke.get(N.v);((_?.length??0)!==K.length||K.some((Te,ue)=>Te!==_[ue]))&&R.add(N.v),K.length?(ke.set(N.v,K),C.add(N.v)):ke.delete(N.v);let Fe=N.v.near??[];(Fe.length!==se.length||se.some(Te=>!Fe.includes(Te)))&&(N.v.near=se.length?se:void 0,h.add(N.v))}for(let N of[...ke.keys()])C.has(N)||(ke.delete(N),R.add(N));return{changed:R,regrouped:h}},Kt={grain:32,most:.85},Lt=(u,f,T,R,h,C)=>{let N=f.refraction;if(!N?.part||C||(N.blur??0)>0||(N.radial??0)>0||N.bezel&&N.bezel.depth>0||N.magnify<=-1||f.blob||f.droplet&&f.droplet.r>0||f.droplets?.length||u.button===!0&&Qn.on&&ke.get(u)?.length)return null;let Y=f.unit,K=N.magnify>=0?1:1/(1+N.magnify),se=Math.max(f.hx,Y/2)+2,_=Math.max(f.hy,Y/2)+2,Fe=Math.abs(N.refract)*(1+.35*Math.abs(N.dispersion))*Y,Te=Math.max(N.blurCenter,N.blurEdge)+Math.log2(Math.max(Y*T/2.27,.001)),ue=2**(Math.ceil(Math.max(Te,0))+2)+4,Ze=(Ft,_t,Qe)=>{let re=Math.max(0,Math.floor(te(Ft*T,0,Qe)-ue)),q=Math.min(Qe,Math.ceil(te(_t*T,0,Qe)+ue)),de=Math.min(Qe,Math.ceil((q-re)/Kt.grain)*Kt.grain);return[Math.max(0,Math.min(re,Qe-de)),de]},[Pt,Ee]=Ze(f.cx+Math.min(0,K*(f.bodyX-se))-Fe,f.cx+Math.max(0,K*(f.bodyX+se))+Fe,R),[Gt,Wt]=Ze(f.cy-K*_-Fe,f.cy+K*_+Fe,h);return Ee*Wt<Kt.most*R*h?{x:Pt,y:Gt,w:Ee,h:Wt}:null},Tt=(u,f)=>!u||!!f&&u.x<=f.x&&u.y<=f.y&&u.x+u.w>=f.x+f.w&&u.y+u.h>=f.y+f.h,Ht={pad:3,most:.85},It=(u,f,T,R,h,C)=>{if(h||C||u.blob||u.droplet&&u.droplet.r>0||u.droplets?.length)return null;let N=u.unit,Y=Math.max(u.hx/N,.5),K=Math.max(u.hy/N,.5),se=Y,_=K,Fe=K;if(u.shadow*u.strength>0){let Ft=u.shadowSoftness,_t=u.shadowOffset;if(!(Ft>0)||!Number.isFinite(_t))return null;se=Y+1.5*Ft,_=K+Math.max(0,Ft-_t,1.5*Ft-1.6*_t),Fe=K+Math.max(0,Ft+_t,1.5*Ft+1.6*_t)}let Te=N*f,ue=(u.cx+u.bodyX)/N,Ze=u.cy/N,Pt=Math.max(0,Math.floor((ue-se)*Te)-Ht.pad),Ee=Math.min(T,Math.ceil((ue+se)*Te)+Ht.pad),Gt=Math.max(0,Math.floor((Ze-_)*Te)-Ht.pad),Wt=Math.min(R,Math.ceil((Ze+Fe)*Te)+Ht.pad);return Ee>Pt&&Wt>Gt&&(Ee-Pt)*(Wt-Gt)<Ht.most*T*R?{x:Pt,y:Gt,w:Ee-Pt,h:Wt-Gt}:null},jt=(u,f,T,R)=>{let h=R!==void 0?R:u.lens(f),C=G.get(u);if(C||G.set(u,C={sent:[],box:""}),!h||h.width<2||h.height<2){u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height),C.sent.length=0;return}let N=`${h.left}|${h.top}|${h.width}|${h.height}`;if(N!==C.box){C.box=N;let ie=u.canvas.style;ie.left=`${h.left}px`,ie.top=`${h.top}px`,ie.width=`${h.width}px`,ie.height=`${h.height}px`}let Y=Math.min(window.devicePixelRatio||1,2),K=Math.max(2,Math.round(h.width*Y)),se=Math.max(2,Math.round(h.height*Y));(u.canvas.width!==K||u.canvas.height!==se)&&(u.canvas.width=K,u.canvas.height=se,C.sent.length=0);let _=h.unit,Fe=h.refraction,Te=!0,ue,Ze,Pt=!!Fe&&Fe.paint.length>1,Ee=S(h,Y),Gt=Fe?.part?Lt(u,h,Y,K,se,Ee):null;if(Fe){ue=x.get(u),ue||x.set(u,ue={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let ie=performance.now(),Mt=ue.w===K&&ue.h===se&&ue.skip===Ee,ft=Tt(ue.held,Gt);if(Te=!T&&Mt&&ft&&ie-ue.at<j,!Te){let dt=Ee?Math.max(2,Math.ceil(K/2**Ee)):K,An=Ee?Math.max(2,Math.ceil(se/2**Ee)):se,Zt=p(dt,An,Pt?K:0,Pt?se:0);Zt.back.ctx.setTransform(1,0,0,1,0,0),Zt.back.ctx.clearRect(0,0,dt,An),Ee?Zt.back.ctx.setTransform(dt/h.width,0,0,An/h.height,0,0):Zt.back.ctx.setTransform(Y,0,0,Y,0,0),Pt&&Zt.front&&(Zt.front.ctx.setTransform(1,0,0,1,0,0),Zt.front.ctx.clearRect(0,0,K,se),Zt.front.ctx.setTransform(Y,0,0,Y,0,0)),Te=Fe.paint(Zt.back.ctx,(Zt.front??b).ctx)===!1&&Mt&&ft,Te||(Ze=Zt,ue.w=K,ue.h=se,ue.skip=Ee,ue.at=ie)}}O.length=fe.length=be.length=0;let Wt=Fe?te((1-Fe.frost)/.4):0,Ft=h.strength*Math.max(0,h.tune?.mirror??1)*Wt,_t=Ft>.001?h.reflection:void 0;if(f&&h.reflection&&!_t){let ie=J.get(u);ie&&(ie.due=!0)}let Qe;if(_t){let ie=J.get(u);ie||J.set(u,ie={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let Mt=ie,ft=te(_t.height*pt.reach,pt.reachMin,Math.max(pt.reachMin,pt.reachMax)),dt=Math.max(2,Math.ceil((h.width+2*ft)*W)),An=Math.max(2,Math.ceil((h.height+2*ft)*W)),Zt=performance.now();if((f||_t.live&&T||ie.w!==dt||ie.h!==An||ie.reach!==ft)&&(ie.due=!0),ie.due&&ie.w&&X&&!_t.live&&Zt-ie.at<le)ie.busy=!0;else if(ie.due&&ie.w&&Zt-ie.at<ee)ie.timer||(ie.timer=window.setTimeout(()=>{Mt.timer=0,J.get(u)===Mt&&(u.repaint=!0,Je())},ee-(Zt-ie.at)));else if(ie.due){ie.due=!1,(U.canvas.width!==dt||U.canvas.height!==An)&&(U.canvas.width=dt,U.canvas.height=An);let xn=U.ctx;xn.setTransform(1,0,0,1,0,0),xn.clearRect(0,0,dt,An),xn.setTransform(W,0,0,W,ft*W,ft*W),_t.paint(xn,ft),Qe=ie,ie.w=dt,ie.h=An,ie.at=Zt,ie.left=h.left,ie.top=h.top,ie.reach=ft,Q.push(ie),Te=!1}E("uAroundBox",(ie.left-h.left-ie.reach)/_,(ie.top-h.top-ie.reach)/_,ie.w/W/_,ie.h/W/_),E("uAroundScale",W*_),E("uReach",ft/_)}else E("uAroundBox",0,0,1,1),E("uAroundScale",1),E("uReach",0);E("uTextured",Fe?1:0),E("uRefract",Fe?.refract??0),E("uMag",Fe?.magnify??0),E("uDisp",Fe?.dispersion??0),E("uBlurCenter",Fe?.blurCenter??0),E("uBlurEdge",Fe?.blurEdge??0),E("uBlurShift",Math.log2(Math.max(_*Y/2.27,.001))),E("uFrost",Fe?.frost??0),E("uBackSkip",Ee),E("uFrostBlur",Math.max(0,Fe?.blur??0)/_),E("uFrostMix",te(Fe?.blurMix??1));let re=Math.max(0,Fe?.radial??0);E("uRadial",re*window.innerWidth/_,re*window.innerHeight/_);let q=Fe?.bezel&&Fe.bezel.depth>0?Fe.bezel:void 0;E("uBezel",q?q.depth/_:0,q?q.bend/_:0,q?te(q.zoom??1,.25,8):1,q?Math.max(0,q.split??0):0),E("uBezelShine",q?te(q.shine??0):0),E("uCssPx",1/_),E("uSize",K,se),E("uUnit",_*Y),E("uDevicePx",1/(_*Y)),E("uCenter",h.cx/_,h.cy/_),E("uHalf",Math.max(h.hx/_,.5),Math.max(h.hy/_,.5));let de=Math.max(0,Math.min(h.radius,h.hx-.5,h.hy-.5)/_);E("uRadius",de);let Pe=Fe?q?q.depth/_:h.band??0:0;E("uBand",Pe);let Ve=ie=>Math.min(Math.max(ie,Pe),Math.max(0,(Math.min(h.hx,h.hy)-.5)/_));E("uFieldRadius",Ve(de));let[et,pe,ut,$e]=h.corners?h.corners.map(ie=>Math.max(0,Math.min(ie,h.hx-.5,h.hy-.5)/_)):[de,de,de,de];E("uCorners",et,pe,ut,$e),E("uFieldCorners",Ve(et),Ve(pe),Ve(ut),Ve($e)),E("uBodyX",h.bodyX/_),E("uDrop",(h.droplet?.x??0)/_,(h.droplet?.r??0)/_,(h.droplet?.k??0)/_);let xe=h.droplets,Ke=xe?Math.min(Zi.length,xe.length):0;E("uDropCount",Ke);for(let ie=0;ie<Ke;ie++)E(Zi[ie],xe[ie].x/_,xe[ie].y/_,xe[ie].r/_,xe[ie].k/_);let Ae=h.blob;E("uBlob",(Ae?.x??0)/_,(Ae?.y??0)/_,(Ae?.hx??0)/_,(Ae?.hy??0)/_),E("uBlobShape",(Ae?.r??0)/_,(Ae?.k??0)/_),E("uBlobNeck",(Ae?.neck?.x??0)/_,(Ae?.neck?.w??0)/_),E("uBlobFade",Ae?.fade?.amount??0,Ae?.fade?.reach??.5);let qe=Ae?.material;E("uBlobMat",te(qe?.frost??0),Math.max(0,qe?.blur??0)/_,Math.max(.05,qe?.bendCurve??1.6),.35*Math.max(.05,qe?.bendDepth??1)),E("uBlobLine",Math.max(0,qe?.borderWidth??0)/_,te(qe?.borderAlpha??0),qe?1:0,te(qe?.borderShade??1));let it=qe?.color??h.color;E("uBlobLook",it[0],it[1],it[2],Math.max(0,qe?.saturation??h.tune?.saturation??1)),E("uBevel",Math.max(h.bevel,2));let je=h.tune??{};E("uRim",.55*h.strength*(je.rim??1)),E("uCaustic",.08*h.strength*(je.caustic??1)),E("uInner",.1*h.strength*(je.inner??1)),E("uTopRefl",.3*h.strength*(je.reflection??1)),E("uTopBase",.02*h.strength*(je.reflection??1)),E("uRimWidth",Math.max(.05,je.rimWidth??1)),E("uFresnel",.02*(je.fresnel??1));let st=h.reflection?te(h.reflection.height*pt.reach,pt.reachMin,Math.max(pt.reachMin,pt.reachMax)):0,vn=Math.max(.01,pt.depth)*Math.max(1,Math.min(h.hx,h.hy,st||1/0))/_;E("uMirror",te(pt.line)*Ft,pt.band*Ft,vn,te(pt.dim)),E("uSoft",Math.max(0,pt.soft)*st/_);let wn=Math.max(pt.near+pt.mid+pt.far,.001);E("uSeen",pt.near/wn,pt.mid/wn,pt.far/wn,Math.max(0,pt.gain)),E("uBounce",Math.max(0,pt.bounce),te(pt.tint)*Wt),E("uFall",Math.max(.05,pt.fall)),E("uUnder",Math.max(0,pt.under),Math.max(pt.under+.001,pt.underFull)),E("uBendCurve",Math.max(.05,je.bendCurve??1.6)),E("uEdgeBand",.35*Math.max(.05,je.bendDepth??1)),E("uSaturation",Math.max(0,je.saturation??1)),E("uFrostEdge",Math.max(.05,je.frostEdge??1)),E("uShadow",h.shadow*h.strength),E("uShadowSoft",h.shadowSoftness),E("uShadowOffset",h.shadowOffset),E("uShadowFlush",h.shadowFlush?1:0),E("uSurface",...h.surface),E("uColor",...h.color),E("uEdgeClear",h.edgeClear),E("uBorder",...h.border??h.color);let Cn=h.outline&&h.outline.alpha>0?Math.max(0,h.outline.width):0;E("uBorderWidth",h.border?(Math.max(0,h.borderWidth??1)+Cn)/_:0),E("uOutline",...h.outline?.color??h.color,Cn?te(h.outline.alpha):0),E("uOutlineWidth",Cn/_),E("uBorderAlpha",te(h.borderAlpha??1));let{aim:On,mix:jn}=$(h);E("uLightDir",Math.cos(On),Math.sin(On)),E("uLightMix",jn);let rn=h.glow??vt(u);E("uGlow",(rn?.x??0)/_,(rn?.y??0)/_,(rn?.r??0)/_,Math.max(0,rn?.amount??0)),E("uGlowHalo",rn?.halo?rn.halo.around==="blob"&&Ae?2:1:0,te(rn?.halo?.amount??0)),E("uGlowBlob",te(rn?.blob??1));let lt=Xe.get(u),Tn=h.lightOf&&h.lightOf!==u?Xe.get(h.lightOf):void 0;if(Tn)lt={...Tn,x:Tn.x+Tn.sx-Tn.bodyX-h.screenX,y:Tn.y+Tn.sy-h.screenY};else if(yn.on&&h.pointerLight!==!1){if(!lt){let Mt=Rt(u);lt={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Mt&&getComputedStyle(Mt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Xe.set(u,lt)}lt.sx=h.screenX+h.bodyX,lt.sy=h.screenY,lt.hx=h.hx,lt.hy=h.hy,lt.bodyX=h.bodyX,lt.blob=Ae?{x:Ae.x,y:Ae.y,hx:Ae.hx,hy:Ae.hy}:null;let ie=lt.press||We.id!==-1&&at(u,lt)&&Ue(u);ie!==lt.press&&(Ye=!0,ie&&(lt.x=We.x-h.screenX,lt.y=We.y-h.screenY,lt.onBlob=Vt(lt)&&(Math.abs(We.x-lt.sx)>lt.hx||Math.abs(We.y-lt.sy)>lt.hy))),lt.press=ie}let Nn=lt?Le(lt,h):null;Nn?E("uLight",Nn[0]/_,Nn[1]/_,Nn[2]/_,Nn[3]):E("uLight",0,0,1,0);let Fn=u.button===!0&&Qn.on?ke.get(u):void 0,pn=Fn?Math.min(he,Fn.length/ot):0;E("uNearCount",pn),pn&&E("uNearFade",Math.max(.01,Qn.lightFade));for(let ie=0;ie<pn;ie++){let Mt=He[ie];for(let ft=0;ft<Mt.length;ft++){let dt=ie*ot+ft*4;E(Mt[ft],Fn[dt],Fn[dt+1],Fn[dt+2],Fn[dt+3])}E(Ge[ie],Fn[ie*ot+ot-2],Fn[ie*ot+ot-1])}if(Te&&C.sent.length===O.length&&O.every((ie,Mt)=>ie===C.sent[Mt]))return;C.sent=O.slice(),(e.width<K||e.height<se)&&(e.width=Math.max(e.width,K),e.height=Math.max(e.height,se)),t.viewport(0,0,K,se),t.activeTexture(t.TEXTURE0),ue&&Ze?ue.held=d(ue.back,Ze.back.canvas,!0,Gt):t.bindTexture(t.TEXTURE_2D,ue?.back.tex??oe.back),t.activeTexture(t.TEXTURE1),ue&&Ze?.front&&Pt?d(ue.front,Ze.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,Pt&&ue?.front.tex||oe.front),t.activeTexture(t.TEXTURE2),Qe?d(Qe.pic,U.canvas,!0):t.bindTexture(t.TEXTURE_2D,_t&&J.get(u)?.pic.tex||oe.back),ve();let Yt=Fe&&!Ae?.material?Math.max(0,Fe.blur??0)*Math.min(1,Math.max(.05,je.frostEdge??1))*Y:0,Ot=Yt>=M.sigma&&4*h.hx*h.hy*Y*Y>=M.area?Math.min(M.most,Math.floor(Yt/M.texel)):0,gt=Ot>=2?Math.ceil(K/Ot)+1:0,zn=Ot>=2?Math.ceil(se/Ot)+1:0;if(Ot>=2&&ge(gt,zn)){let ie=1/(Ot*I.w),Mt=1/(Ot*I.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,oe.front),t.bindFramebuffer(t.FRAMEBUFFER,I.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,gt,zn),t.uniform4f(D,1,Ot,ie,Mt),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,K,se),t.bindTexture(t.TEXTURE_2D,I.tex),t.uniform4f(D,2,Ot,ie,Mt),A=2}else A&&(t.uniform4f(D,0,1,0,0),A=0);let Nt=It(h,Y,K,se,pn,!!rn?.halo);Nt&&(t.enable(t.SCISSOR_TEST),t.scissor(Nt.x,se-Nt.y-Nt.h,Nt.w,Nt.h)),t.drawArrays(t.TRIANGLES,0,3),u.ctx.clearRect(0,0,K,se),Nt?(t.disable(t.SCISSOR_TEST),u.ctx.drawImage(e,Nt.x,e.height-se+Nt.y,Nt.w,Nt.h,Nt.x,Nt.y,Nt.w,Nt.h)):u.ctx.drawImage(e,0,e.height-se,K,se,0,0,K,se),u.drawn?.()},bn=new Set,fn=u=>{let f=!1;for(let T of[...bn])T(u)?f=!0:bn.delete(T);return f},nn=!1,Pn=0,an=u=>{let f=Pn?Math.min((u-Pn)/1e3,.03333333333333333):.016666666666666666;Pn=u,nn=fn(f),nn?requestAnimationFrame(an):Pn=0},Dn=()=>{nn||!bn.size||(nn=!0,requestAnimationFrame(an))},on=0,sn=0,Xn=u=>{if(on=0,_e)return;let f=sn?Math.min((u-sn)/1e3,1/30):1/60;sn=u;let T=Me.matches,R=Oe.active&&!T?1:0,h=Oe.mix;Oe.mix+=(R-Oe.mix)*Math.min(1,f*6),Math.abs(Oe.mix-R)<.002&&(Oe.mix=R);let C=Oe.moved||Oe.mix!==h;Oe.moved=!1;let N=Oe.mix!==R;X=z||N,fn(f)&&(N=X=!0);let Y=Qn.on;if(!Y&&ke.size){for(let _ of ke.keys())_.near=void 0,_.dirty=!0;ke.clear()}let K=[],se=Bt;Bt=!1;for(let _ of ce){let Fe=_.step(f,T),Te=En(_,f,T),ue=Fe||Te,Ze=yt(_,f,T),Pt=we(_,f,T),Ee=Ze||Pt;(ue||Ee)&&(N=X=!0);let Gt=Y&&_.button===!0;if(Gt&&_.visible!==ht.has(_)&&(se=!0),!_.visible)continue;let Wt=_.repaint===!0;if(ue||Ee||_.dirty||Wt||C){let Ft=_.dirty;_.dirty=!1,_.repaint=!1,Gt?K.push({v:_,refresh:Ft,repaint:ue||Ft||Wt}):jt(_,Ft,ue||Ft||Wt)}}if(Y&&(K.length||se)){let _=new Map;for(let ue of K)_.set(ue.v,ue.v.lens(ue.refresh));let{changed:Fe,regrouped:Te}=Ie(_);for(let ue of K)jt(ue.v,ue.refresh,ue.repaint||Te.has(ue.v),_.get(ue.v));for(let ue of Fe)ue.visible&&!K.some(Ze=>Ze.v===ue)&&jt(ue,!1,Te.has(ue),_.get(ue))}if(Ye&&(N=!0),Ye=!1,N)for(let _ of Q)_.busy=!0;if(Q.length=0,z=N,N)Je();else{on||(sn=0);let _=!1;for(let[Fe,Te]of J)Te.busy&&(Te.busy=!1,Te.due=!0,Te.at=0,Fe.repaint=!0,_=!0);_&&Je()}},Je=()=>{!on&&!_e&&(on=requestAnimationFrame(Xn))},Dt=()=>{for(let u of ce)u.dirty=!0;Je()};window.addEventListener("pointermove",u=>{u.pointerType==="mouse"&&(Oe.x=u.clientX,Oe.y=u.clientY,Oe.active=!0,Oe.moved=!0,Je())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Oe.active=!1,Oe.moved=!0,Je()}),window.addEventListener("pointerdown",u=>{if(!At.on||u.button!==0||Me.matches||!(u.target instanceof Node)||Go.has(u))return;let f=null,T=null;for(let C of ce){let N=Rt(C);if(!(C.pull!==!0||!N||!N.contains(u.target)||N.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Ct.get(C)?.by)return;(!T||T.contains(N))&&(f=C,T=N)}}if(!f||!T)return;let R=tn(f);if(!R.moved){let C=getComputedStyle(T).translate;R.own=!C||C==="none"?null:C.split(" ")}let h=$t(T,R);R.by={id:u.pointerId,x:u.clientX,y:u.clientY,nowX:u.clientX,nowY:u.clientY,cx:h.x,cy:h.y,lastX:h.x,lastY:h.y,size:Math.max(T.offsetWidth,T.offsetHeight)},R.driftX=R.driftY=0,f.held=!0,Je()},{passive:!0,capture:!0}),window.addEventListener("pointermove",u=>{for(let f of Ct.values())f.by?.id===u.pointerId&&(f.by.nowX=u.clientX,f.by.nowY=u.clientY,Je())},{passive:!0,capture:!0});let tr=u=>{for(let[f,T]of Ct)T.by?.id===u.pointerId&&(Ln(f,T),Je())};window.addEventListener("pointerup",tr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",tr,{passive:!0,capture:!0});let _n=()=>{Oe.moved=!0,Je()};window.addEventListener("pointermove",u=>{!yn.on||u.pointerId!==We.id||(We.x=u.clientX,We.y=u.clientY,We.over=u.target,_n())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{!yn.on||u.button!==0||Go.has(u)||(We.x=u.clientX,We.y=u.clientY,We.over=u.target,We.id=u.pointerId,_n())},{passive:!0,capture:!0});let nr=u=>{if(u.pointerId===We.id){We.id=-1;for(let f of Xe.values())f.press=!1;_n()}};window.addEventListener("pointerup",nr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",nr,{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{if(u.button!==0||Go.has(u)||!(u.target instanceof Node))return;let f=u.target instanceof Element?u.target.closest(nt):null,T=f&&!f.matches('[data-disabled], [aria-disabled="true"]')?f:null,R=null,h=null;for(let N of ce){let Y=Rt(N);!Y||Y.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(N.button===!0?!(N.pressArea??Y).contains(u.target):!T||N.choices===!1||!N.visible||!Y.contains(T))||(!h||h.contains(Y))&&(R=N,h=Y)}let C=R&&me(R,u.clientX,u.clientY,R.button===!0?void 0:T??void 0);C&&(C.by=u.pointerId)},{passive:!0,capture:!0});let Vn=u=>{for(let f of mt.values())f.by===u.pointerId&&(f.by=-1,Je())};window.addEventListener("pointerup",Vn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Vn,{passive:!0,capture:!0});let Kn=u=>{if(u.key!==" "&&u.key!=="Enter")return;let f=u.type==="keydown";if(f&&u.repeat)return;if(!f){for(let Y of mt.values())Y.key=!1;return Je()}let T=document.activeElement;if(!T)return;let R=T.closest(nt),h=R&&!R.matches('[data-disabled], [aria-disabled="true"]')?R:null,C=null,N=null;for(let Y of ce){let K=Rt(Y);if(!(!K||K.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(Y.button===!0){if(!T.contains(Y.canvas))continue;let se=me(Y);se&&(se.key=!0)}else h&&Y.choices!==!1&&Y.visible&&K.contains(h)&&(!N||N.contains(K))&&(C=Y,N=K)}if(C&&h){let Y=h.getBoundingClientRect(),K=me(C,Y.left+Y.width/2,Y.top+Y.height/2,h);K&&(K.key=!0)}Je()};window.addEventListener("keydown",Kn,!0),window.addEventListener("keyup",Kn,!0),window.addEventListener("focusout",()=>{for(let u of mt.values())u.key=!1;Je()},!0);let rr=u=>{if(u.key!==" "&&u.key!=="Enter")return;let f=u.type==="keydown";if(f&&(!yn.on||u.repeat))return;let T=document.activeElement;for(let[R,h]of Xe){let C=f&&!h.free&&!!T&&T.contains(R.canvas);C&&!h.key&&!h.press&&(h.x=h.bodyX,h.y=0),h.key=C}Je()};return window.addEventListener("keydown",rr,!0),window.addEventListener("keyup",rr,!0),window.addEventListener("focusout",()=>{for(let u of Xe.values())u.key=!1;Je()},!0),new MutationObserver(Dt).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Dt).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Dt),window.addEventListener("resize",Dt,{passive:!0}),e.addEventListener("webglcontextlost",()=>{_e=!0;for(let u of ce)u.lost(),u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height);for(let[u,f]of Ct){let T=Rt(u);u.held=!1,T&&f.moved&&(T.style.translate=""),T&&f.scaled&&(T.style.scale="")}Ct.clear(),Dn(),Fa=void 0}),{add:u=>{ce.add(u),Bt=!0,Je()},remove:u=>{ce.delete(u),Xe.delete(u),mt.delete(u),u.button===!0&&(Bt=!0,Je()),ke.delete(u),ht.delete(u),u.near=void 0;let f=Ct.get(u);if(f){Ct.delete(u),u.held=!1;let h=Rt(u);h&&f.moved&&(h.style.translate=""),h&&f.scaled&&(h.style.scale="")}let T=J.get(u);T&&(J.delete(u),clearTimeout(T.timer),t.deleteTexture(T.pic.tex));let R=x.get(u);R&&(x.delete(u),t.deleteTexture(R.back.tex),t.deleteTexture(R.front.tex))},wake:Je,light:(u,f)=>{u.button===!0||f?.press?me(u,void 0,void 0,void 0,f?.on,f?.press===!0&&u.button!==!0,f?.brief):me(u,void 0,void 0,f?.on??Rt(u)??void 0,void 0,!1,f?.brief)},lit:u=>(mt.get(u)?.glow.x??0)>.004||(Xe.get(u)?.glow.x??0)>.004,drive:u=>(bn.add(u),_e?Dn():Je(),()=>{bn.delete(u)}),resolveColor:Jt}}var Fa;function sr(){return typeof window>"u"?null:(Fa===void 0&&(Fa=Wu()),Fa)}var ln=require("react/jsx-runtime"),el=1.08,Uu=1.04,tl=.08,Hu=6,qu=.25,nl=new WeakMap;var rl=.16,al=.15,za={x:24,y:20},na={amount:.5,in:30,out:5,even:4,back:12},Ba={after:120,apart:50},ol=0,sl=0;function Xu(e,t){let n=()=>{let r=Math.max(ol,sl+Ba.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));ol=performance.now()+Ba.apart,e(0),t()};e(window.setTimeout(n,Ba.after))}var Ho=24,qo=128,Vu=`
${Qi}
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
`;function Xo(e,t){if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((a,o)=>Xo(a,t[o]));if(!(0,Qt.isValidElement)(e)||!(0,Qt.isValidElement)(t)||e.type!==t.type||e.key!==t.key)return!1;let n=e.props,r=t.props;for(let a of new Set([...Object.keys(n),...Object.keys(r)])){let o=n[a],s=r[a];if(a==="children"){if(!Xo(o,s))return!1}else if((a==="icon"||(o===null||typeof o!="object")&&typeof o!="function"||(s===null||typeof s!="object")&&typeof s!="function")&&!Object.is(o,s)&&!(typeof o=="function"&&typeof s=="function"))return!1}return!0}function ra({children:e}){let[t,n]=(0,Qt.useState)({look:e,turn:0}),r=Array.isArray(e);if(!r&&!Xo(t.look,e)&&n({look:e,turn:t.turn+1}),r)return(0,ln.jsx)(ln.Fragment,{children:e.map((a,o)=>(0,ln.jsx)(ra,{children:a},o))});if(t.turn===0||e===null||e===void 0||typeof e=="boolean")return(0,ln.jsx)(ln.Fragment,{children:e});if(typeof e=="string"||typeof e=="number"){let a=String(e);return(0,ln.jsxs)(ln.Fragment,{children:[(0,ln.jsx)("span",{"aria-hidden":!0,children:Array.from(a,(o,s)=>(0,ln.jsx)("span",{"data-glass-letter":"",style:{"--glass-c":s},children:o},s))},t.turn),(0,ln.jsx)("span",{className:"sr-only",children:a})]})}return(0,ln.jsx)("span",{"data-glass-in":"",style:{display:"inline-flex"},children:e},t.turn)}function Vo(){return(0,ln.jsx)("style",{href:"liquid-glass",precedence:"default",children:Vu})}function Ia({material:e="clear",droplet:t="none",tint:n=.6,blur:r=0,backdrop:a,live:o=!1,slack:s=0,except:i,trigger:l,disabled:c=!1,swell:m=!0,pulse:d,pulseHold:g,pull:b=!0,restHeight:y,optics:k}){let B=(0,Qt.useRef)(null),v=(0,Qt.useRef)(t);v.current=t;let p=Math.max(0,typeof s=="number"?s:s.x??0),w=Math.max(0,typeof s=="number"?s:s.y??0),S=typeof s=="object"&&!!s.fixedWidth,x=(0,Qt.useRef)({tint:n,blur:r,optics:k,restHeight:y});x.current={tint:n,blur:r,optics:k,restHeight:y};let U=(0,Qt.useRef)(null);(0,Qt.useEffect)(()=>U.current?.(),[t,n,r,k,y]);let Q=(0,Qt.useRef)(null),J=(0,Qt.useRef)(g);J.current=g;let W=(0,Qt.useRef)(null),ee=(0,Qt.useRef)(t);(0,Qt.useEffect)(()=>{let X=ee.current;ee.current=t,X!==t&&X!=="none"&&t!=="none"&&W.current?.()},[t]);let le=(0,Qt.useRef)(d);return(0,Qt.useEffect)(()=>{Object.is(le.current,d)||(le.current=d,Q.current?.())},[d]),(0,Qt.useEffect)(()=>{let X=B.current,z=X?.parentElement,oe=X?.getContext("2d"),j=c?null:sr();if(!X||!z||!oe||!j)return;let M=e==="clear",D=0,A=0,I=!1,ge=null,F=null,L=[1,1,1],O=[[1,1,1],[1,1,1]],fe=null,be=1,E=null,ne=!1,ve=1,G=!1,ce=!1,Me=!1,_e=!1,tt=!1,H={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Xt={x:0,v:0},xt={x:0,v:0},Jt={x:0,v:0},Oe={x:1,v:0},We={x:0,v:0},Xe=[],Ye=[],Rt=(Ie,Kt,Lt,Tt)=>{let Ht=`${Kt.toFixed(1)}|${Lt.toFixed(3)}|${Tt.toFixed(3)}`;if(Ye[Ie]===Ht)return;Ye[Ie]=Ht;let It=Xe[Ie].el.style;It.setProperty("--glass-drop-x",`${Kt.toFixed(1)}px`),It.setProperty("--glass-drop-size",Lt.toFixed(3)),It.setProperty("--glass-drop-out",Tt.toFixed(3))},Vt=0,at=0,Ue=[],yt=0,nt=0,mt=0,P=!1,me=()=>{P=!1,_e?(xt.v+=za.x,Jt.v+=za.y):mt=rl},we=0,vt=0,Ct="",tn="",$t="",Ln=Ie=>{Ct!==Ie&&(Ct=Ie,Ie?z.style.setProperty("--glass-bend",Ie):z.style.removeProperty("--glass-bend"))},En=()=>1+2*Hu/Math.max(D,1),$={canvas:X,ctx:oe,dirty:!0,visible:!1,button:m,pull:b&&m,grow:1,step:(Ie,Kt)=>{if(Kt){Xt.x=xt.x=Jt.x=Xt.v=xt.v=Jt.v=0,We.x=I&&v.current==="apart"?1:0,We.v=0;for(let Je of Ue)Je.x=We.x,Je.v=0;return yt=We.x?0:1,vt=_e?1:0,nt=mt=we=0,P=!1,Ln(""),Oe.x=1,$.grow=1,ve!==1&&($.dirty=!0),ve=1,!1}let Lt=nt>0;nt=Math.max(0,nt-Ie);let Tt=mt>0;mt=Math.max(0,mt-Ie);let Ht=_e||Lt||Tt?1:0,It=Me||m&&$.held===!0||Lt,jt=It?Math.min(el,En()):Ht?Math.min(Uu,En()):1,bn=Ut(Xt,It?1:0,hn.press,Ie),fn=Ut(xt,Ht,hn.hoverX,Ie),nn=Ut(Jt,Ht,hn.hoverY,Ie),Pn=Ut(Oe,jt,hn.press,Ie),an=v.current==="apart"&&$.visible&&!Me,Dn=Xe.length>0,on=I?Ut(We,an?1:0,Dn?an?hn.budBody:hn.budIn:an?hn.dropletOut:hn.dropletIn,Ie):!1;at=Dn&&an?at+Ie:0;for(let Je=0;Je<Xe.length;Je++){let Dt=an&&at>=qn.wait+(Je?qn.lead+(Je-1)*qn.stagger:0);(Ut(Ue[Je]??={x:0,v:0},Dt?1:0,Dt?hn.budOut:hn.budIn,Ie)||an&&!Dt)&&(on=!0)}yt=te(yt+(an?-1:1)*Ie*12),P&&(an||We.x<al)&&me(),we=te(we+((Lt?1:0)-we)*Math.min(1,Ie*(Lt?na.in:na.out))),!Lt&&we<.004&&(we=0),vt=te(vt+(Ht-vt)*Math.min(1,Ie*(Ht>vt?na.even:na.back)));let sn=we*na.amount*2*tl;Ln(we?`${(1+sn*(xt.x-vt)*A/Math.max(D,1)).toFixed(4)} ${(1+sn*(Jt.x-vt)).toFixed(4)}`:""),$.grow=Oe.x;let Xn=1-ve>.004;return ve=Xn?ve+(1-ve)*Math.min(1,Ie*14):1,bn||fn||nn||Pn||on||Lt||Tt||P||we>0||Xn||M&&o&&$.visible},lens:Ie=>{if(Ie){D=z.offsetWidth,A=z.offsetHeight;let Qe=getComputedStyle(z),re=pe=>pe.endsWith("%")?Math.min(D,A)*parseFloat(pe)/100:parseFloat(pe)||0,q=re(Qe.borderTopLeftRadius);ge=q>=Math.min(D,A)/2-.5?null:q;let de=[q,re(Qe.borderTopRightRadius),re(Qe.borderBottomRightRadius),re(Qe.borderBottomLeftRadius)];F=ge!==null&&de.some(pe=>Math.abs(pe-q)>.01)?de:null;let Pe=I,Ve=v.current==="none"?[]:[...z.children].filter(pe=>pe.hasAttribute("data-glass-drop"));I=Ve.length>0,Xe=Ve.length>1?Ve.map(pe=>({x:pe.offsetLeft+z.clientLeft+pe.offsetWidth/2-D/2,y:pe.offsetTop+z.clientTop+pe.offsetHeight/2-A/2,r:pe.offsetWidth/2,el:pe})).sort((pe,ut)=>pe.x-ut.x).slice(0,4):[],Ye.length=0,Vt=Xe.length?Math.max(0,D/2-(Xe[0].x-Xe[0].r-Math.max(0,Xe[1].x-Xe[1].r-Xe[0].x-Xe[0].r))):0,I!==Pe&&j.wake();let et=j.resolveColor(hr(z.parentElement));if(L=[et[0],et[1],et[2]],M){let pe=x.current.optics,ut=.2126*L[0]+.7152*L[1]+.0722*L[2],$e=pe?.tintColor||getComputedStyle(z).getPropertyValue("--glass-tint").trim()||(ut>.5?"":pe?.dark?.tintColor??""),xe=$e?j.resolveColor($e):null,Ke=xe?[xe[0],xe[1],xe[2]]:ut>.5?[1,1,1]:[0,0,0],Ae=.2126*Ke[0]+.7152*Ke[1]+.0722*Ke[2]>.5?"light":"dark";z.dataset.glassTone!==Ae&&(z.dataset.glassTone=Ae),ne=Ae==="dark",O=[Ke,Ke];let qe=ne?{...pe,...pe?.dark}:pe,it=qe?.borderColor&&(qe.borderAlpha??0)>0?j.resolveColor(qe.borderColor):null;fe=it?[[it[0],it[1],it[2]],[it[0],it[1],it[2]]]:null,be=it?te((qe?.borderAlpha??0)*it[3]):1;let je=(qe?.outlineAlpha??0)>0?j.resolveColor(qe?.outlineColor||"#000000"):null;E=je?{color:[je[0],je[1],je[2]],alpha:te((qe?.outlineAlpha??0)*je[3])}:null,ve=1,ce=!0}else{let pe="glassReady"in z.dataset,ut=z.style.transition;z.style.transition="none",pe&&delete z.dataset.glassReady;let $e=getComputedStyle(z),xe=j.resolveColor($e.backgroundColor),Ke=$e.borderTopStyle==="solid"&&parseFloat($e.borderTopWidth)||0,Ae=j.resolveColor($e.borderTopColor),qe=$e.backgroundImage!=="none"||$e.borderTopStyle!=="solid"&&$e.borderTopStyle!=="none";pe&&(z.dataset.glassReady="",getComputedStyle(z).backgroundColor),z.style.transition=ut;let it=or(L,[xe[0],xe[1],xe[2]],xe[3]),je=Ke>0&&Ae[3]>.02?or(it,[Ae[0],Ae[1],Ae[2]],Ae[3]):null;G=qe||xe[3]<.02&&!je;let st=ce?or(O[0],O[1],ve):it,vn=ce&&fe?or(fe[0],fe[1],ve):je??it,wn=ce&&(st.some((Cn,On)=>Math.abs(Cn-it[On])>.004)||!!fe!=!!je);O=[st,it],fe=je?[vn,je]:null,ve=wn?0:1,ce=!0,wn&&j.wake()}}if(D<2||A<2)return null;if(G)return tt&&(tt=!1,delete z.dataset.glassReady),null;let Kt=te(Xt.x,-.12,1.15),Lt=Math.max(.5,Oe.x),Tt=wt(1,Math.min(el,En()),Kt)/Lt,Ht=A*tl/Lt,It=Xe.length>0,jt=I?te(We.x,0,It?1.2:1.06):0,bn=It?Vt*jt:A*(1+qu)*jt,fn=Math.max(1,x.current.restHeight??A),nn=A/2*Tt+Ht*Jt.x,Pn=(D/2-A/2)*Tt+Ht*wt(xt.x-Jt.x,xt.x*.5,Bn(0,.15,jt)),an=It?Math.ceil((Xe[Xe.length-1].x-(D/2-Vt))*qn.overshoot)+2:0,Dn=Math.max(D/2*Tt+Ht*xt.x,!It&&jt>.001?Pn+nn:0),on=$.pulled?.sx??1,sn=$.pulled?.sy??1,Xn=on===1&&sn===1?0:Math.max(D,A)<=At.smallUntil?At.smallStretchMax:At.stretchMax,Je=m?Math.ceil(Uo(A)/4)+3:0,Dt=x.current.optics,tr=(Dt?.shadow??1)>0,_n=(m?34:34*.6)*Math.max(.05,Dt?.shadowSoftness??1)*1.5,nr=((m?22:22*.5)*Math.max(0,Dt?.shadowOffset??1)*1.6+_n)/Nr,Vn=tr&&(Dt?.shadowSoftness??1)>1?Math.ceil(fn*_n/Nr)+8:0,Kn=Dt?.bendMode!=="bezel"?0:Dt.bendDepth===void 0?Math.min(.3*Math.min(D,A),36):te(Dt.bendDepth)*Math.min(D,A)/2,rr=Kn>0?{depth:Kn,bend:(Dt?.refraction??2)*.5*Kn,zoom:Dt?.zoom,split:.2*Math.max(0,Dt?.dispersion??.6),shine:Dt?.rimShine}:void 0,u=rr&&rr.bend<0?Math.ceil(-rr.bend)+2:0,f=Math.max(8,Math.ceil(Dn*(1+Xn)-D/2+2),Je,an,Vn,u),T=Math.max(10,Math.ceil(nn*(1+Xn)-A/2+2),Je,Math.ceil(Vn/3),u),R=Math.max(tr?Math.round(fn*Math.max(.8,nr+.08)+4)+(Vn?8:0):T,u),h=T+(p>0||w>0?(Ho-(Math.ceil(A)+T+R)%Ho)%Ho:0),C=p>0&&!S?(qo-(Math.ceil(D)+2*f)%qo)%qo:0,N=`${f+D/2}px ${h+A/2}px`,Y=on===1&&sn===1?"":`${(1/on).toFixed(6)} ${(1/sn).toFixed(6)}`;(Y!==tn||Y&&N!==$t)&&(X.style.transformOrigin=$t=N,X.style.scale=tn=Y);let K=z.getBoundingClientRect(),se=te(Xt.x),_=fn/Nr,Fe=wt(Nr*.42,62,se),Te=ge===null?999:ge*(nn/(A/2)),ue=F?F.map(Qe=>Qe*(nn/(A/2))):void 0,{tint:Ze,blur:Pt,optics:Ee}=x.current,Gt=Math.max(te(Ee?.light??1,0,3),1e-4),Wt=A*.34*sn*Bn(0,.15,jt)*(1-Bn(.8,1,jt)),Ft=Math.hypot(nn*sn,bn*Tt*on/2)-nn*sn,_t=It?Xe.flatMap((Qe,re)=>{let q=Math.min(Ue[re]?.x??0,1+qn.overshoot),de=wt(qn.seed,1,Bn(0,Math.min(1,qn.grown+re*qn.grownStep),q)),Pe=wt(wt(Xe[0].x,Qe.x,te(qn.from)),Qe.x,q);if(Rt(re,Pe-Qe.x,de,te(q)),q<=.001)return[];let Ve=fn*qn.softness*Bn(0,.15,q)*(1-Bn(.8,1,q));return[{x:Pe,y:Qe.y,r:Qe.r*de,k:Ve*(1-.6*yt)}]}):void 0;return{left:-f-z.clientLeft,top:-h-z.clientTop,width:D+2*f+C,height:A+h+R,unit:_,cx:f+D/2,cy:h+A/2,hx:((D/2-bn/2)*Tt+Ht*xt.x)*on,hy:nn*sn,radius:Te,corners:ue,bodyX:-bn/2*Tt*on,droplets:_t,droplet:!It&&jt>.001?{x:Pn*on,r:nn*sn,k:wt(Wt,Math.min(Wt,4*Ft),yt)}:void 0,bevel:(ge===null?Fe:Math.min(Fe,Te/_*1.2))*Math.max(.05,Ee?.bevel??1),band:ge===null||I?void 0:Fe*.35*Math.max(.05,Ee?.bendDepth??1),shadow:.12*wt(.55,1,se)*Math.max(0,Ee?.shadow??1)/Gt,shadowSoftness:34*wt(.6,1,se)*Math.max(.05,Ee?.shadowSoftness??1),shadowOffset:22*wt(.5,1,se)*Math.max(0,Ee?.shadowOffset??1),shadowFlush:Ee?.shadowFlush,strength:Gt,tune:Ee&&{rim:Ee.rim,rimWidth:Ee.rimWidth,fresnel:Ee.fresnel,inner:Ee.inner,reflection:Ee.reflection,caustic:Ee.caustic,mirror:Ee.mirror,bendCurve:Ee.bendCurve,bendDepth:Ee.bendDepth,saturation:Ee.saturation,frostEdge:Ee.frostEdge},color:or(O[0],O[1],ve),border:fe?or(fe[0],fe[1],ve):void 0,borderAlpha:M?be:void 0,borderWidth:M?Ee?.borderWidth:void 0,outline:M&&E?{...E,width:Math.max(0,Ee?.outlineWidth??1)}:void 0,surface:L,edgeClear:.2,cursorLight:Ee?.cursorLight??!0,pointerLight:!0,reflection:M?{height:fn,live:o,paint:(Qe,re)=>{let q=z.getBoundingClientRect(),de={left:q.left+(q.width-D)/2-f,top:q.top+(q.height-A)/2-h,width:D+2*f+C,height:A+h+R};Pa(Qe,(a?z.closest(a):null)??document.body,de,re,{skip:Pe=>Pe===z||Pe.hasAttribute("data-glass-skip")||!!i&&Pe.matches(i),onStale:he})}}:void 0,refraction:M?{paint:Qe=>{Qe.translate(f,h);let re=Ji(L),q=re!==H.fill;H.fill=re,Qe.fillStyle=re,Qe.fillRect(-f,-h,D+2*f+C,A+h+R);let de=(a?z.closest(a):null)??document.body,Pe=z.getBoundingClientRect(),Ve=Pe.left+(Pe.width-D)/2,et=Pe.top+(Pe.height-A)/2,pe=Qe.canvas,ut=`${pe.width}:${pe.height}:${Math.round(Ve*2)}:${Math.round(et*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,$e=performance.now();H.ctx||(H.ctx=H.canvas.getContext("2d"));let xe={left:Ve-f,top:et-h,right:Ve+D+f,bottom:et+A+R},Ke=Ve-H.lx+scrollX-H.sx,Ae=et-H.ly+scrollY-H.sy,qe=H.pinned.filter(Yt=>{let Ot=Yt.getBoundingClientRect();return Ot.width>0&&Ot.height>0&&Ot.right>xe.left&&Ot.left<xe.right&&Ot.bottom>xe.top&&Ot.top<xe.bottom}),it=scrollX===H.sx&&scrollY===H.sy?qe.every(Yt=>H.painted.includes(Yt)):H.rigid&&!qe.length&&!H.pins.some(Yt=>Yt.right>Ke-f&&Yt.left<Ke+D+f&&Yt.bottom>Ae-h&&Yt.top<Ae+A+R),je=!o&&it&&H.size===`${pe.width}:${pe.height}`&&Math.abs(Ke)<.05&&Math.abs(Ae)<.05,st=Qe.getTransform(),vn=ut!==H.key,wn=!o&&H.ex+H.ey>0&&it&&st.a===H.a&&st.d===H.d&&Ke-f>H.box.left-.05&&Ae-h>H.box.top-.05&&Ke+D+f<H.box.right+.05&&Ae+A+R<H.box.bottom+.05,Cn=H.scrolled;H.scrolled=!1,H.near!==$.near&&(H.near=$.near,H.stale=!0);let On=$e-H.at>(o?12:120),jn=je&&Cn,rn=!!H.ctx&&(H.stale||(wn?q:vn&&!je||On&&!jn));if(clearTimeout(H.timer),H.timer=0,H.ctx&&rn){H.stale=!1,H.key=ut,H.at=$e,H.size=`${pe.width}:${pe.height}`,H.lx=Ve,H.ly=et,H.sx=scrollX,H.sy=scrollY;let Yt=o?0:p,Ot=o?0:w,gt=Math.round(Yt*st.a),zn=Math.round(Ot*st.d);H.ex=gt,H.ey=zn,H.a=st.a,H.d=st.d,H.e=st.e,H.f=st.f,H.box={left:-f-Yt,top:-h-Ot,right:D+f+Yt,bottom:A+R+Ot};let Nt={left:xe.left-Yt,top:xe.top-Ot,right:xe.right+Yt,bottom:xe.bottom+Ot};(H.canvas.width!==pe.width+2*gt||H.canvas.height!==pe.height+2*zn)&&(H.canvas.width=pe.width+2*gt,H.canvas.height=pe.height+2*zn);let ie=H.ctx;ie.setTransform(1,0,0,1,0,0),ie.clearRect(0,0,H.canvas.width,H.canvas.height),ie.setTransform(st.a,st.b,st.c,st.d,st.e+gt,st.f+zn);let Mt={pinned:[],touched:!1,loose:!1};Zn(ie,de,{origin:{left:Ve,top:et},region:Nt,pinnedIn:xe,skip:ft=>ft===z||ft.hasAttribute("data-glass-skip")||!!$.near?.includes(ft)||!!i&&ft.matches(i),onStale:()=>{H.stale=!0,$.dirty=!0,j.wake()},found:Mt}),H.pinned=Mt.pinned,H.rigid=!Mt.loose,H.painted=[],H.pins=[];for(let ft of Mt.touched?Mt.pinned:[]){let dt=ft.getBoundingClientRect();dt.width>0&&dt.height>0&&dt.right>xe.left&&dt.left<xe.right&&dt.bottom>xe.top&&dt.top<xe.bottom&&(H.painted.push(ft),H.pins.push({left:dt.left-Ve,top:dt.top-et,right:dt.right-Ve,bottom:dt.bottom-et}))}}Qe.save(),Qe.setTransform(1,0,0,1,0,0);let lt=wn&&!rn,Tn=lt?-Math.round(H.ex+H.a*Ke+H.e-st.e):-H.ex,Nn=lt?-Math.round(H.ey+H.d*Ae+H.f-st.f):-H.ey;Qe.drawImage(H.canvas,Tn,Nn),Qe.restore(),(lt?!je||!Cn&&$e-H.at>Ba.after:jn&&On&&!rn)&&Xu(Yt=>H.timer=Yt,()=>{H.stale=!0,$.repaint=!0,j.wake()});let Fn=`${pe.width}:${pe.height}:${Tn}:${Nn}`,pn=Fn!==H.read;return H.read=Fn,lt&&pn&&(sl=$e),rn||q||pn},refract:wt(44,37,se)*Math.max(0,Ee?.refraction??1),magnify:Math.max(0,Ee?.magnify??0),dispersion:Math.max(0,Ee?.dispersion??.12),blurCenter:Math.max(0,Ee?.clearBlur??.35),blurEdge:Math.max(0,Ee?.clearBlurEdge??2.2),frost:te(ne?Ee?.dark?.tint??Ze:Ze),blur:Pt,blurMix:Ee?.frostMix,radial:Ee?.bendMode==="radial"?.065*Math.max(0,Ee?.refraction??1):void 0,bezel:rr}:void 0,screenX:K.left+K.width/2,screenY:K.top+K.height/2,scale:K.width/Math.max(D*on,.001)}},drawn:()=>{tt||(tt=!0,z.dataset.glassReady="")},lost:()=>{delete z.dataset.glassReady,$.grow=1}},Le=()=>z.matches(":disabled, [aria-disabled='true']"),he=()=>{$.dirty=!0,j.wake()};U.current=he,W.current=()=>{!m||z.matches(":disabled")||(I&&v.current==="merged"&&We.x>=al?P=!0:me(),he())},Q.current=()=>{!m||z.matches(":disabled")||(_e&&(xt.v+=za.x,Jt.v+=za.y),nt=Math.max(0,J.current??rl),j.light($),he())},nl.set(z,()=>{j.light($),he()});let He=()=>nl.delete(z),Ge=()=>{!m||Le()||(Me=!0,j.wake())},ot=()=>{Me=!1,j.wake()},ye=Ie=>{!m||Ie.pointerType!=="mouse"||Le()||(_e=!0,he())},Ne=()=>{Me=!1,_e=!1,he()},ke=(l?z.closest(l):null)??z;ke!==z&&($.pressArea=ke),ke.addEventListener("pointerdown",Ge),ke.addEventListener("pointerup",ot),ke.addEventListener("pointercancel",ot),ke.addEventListener("pointerenter",ye),ke.addEventListener("pointerleave",Ne);let ht=new IntersectionObserver(([Ie])=>{$.visible=Ie.isIntersecting,he()});ht.observe(z);let Bt=new ResizeObserver(he);Bt.observe(z),z.addEventListener("glass-measure",he);let Rn=new MutationObserver(he);Rn.observe(z,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let mn=Ie=>{let Kt=Ie.target instanceof Element?Ie.target:null;if(!Kt)H.scrolled=!0;else if(Kt.contains(z))H.stale=!0;else{let Lt=Kt.getBoundingClientRect(),Tt=X.getBoundingClientRect();if(!(Lt.right>Tt.left&&Lt.left<Tt.right&&Lt.bottom>Tt.top&&Lt.top<Tt.bottom))return}$.repaint=!0,j.wake()};return M&&addEventListener("scroll",mn,{passive:!0,capture:!0}),j.add($),()=>{j.remove($),clearTimeout(H.timer),oe.clearRect(0,0,X.width,X.height),ht.disconnect(),Bt.disconnect(),z.removeEventListener("glass-measure",he),Rn.disconnect(),removeEventListener("scroll",mn,{capture:!0}),ke.removeEventListener("pointerdown",Ge),ke.removeEventListener("pointerup",ot),ke.removeEventListener("pointercancel",ot),ke.removeEventListener("pointerenter",ye),ke.removeEventListener("pointerleave",Ne),delete z.dataset.glassReady,delete z.dataset.glassTone,z.style.removeProperty("--glass-bend");for(let Ie of Xe)for(let Kt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Ie.el.style.removeProperty(Kt);X.style.scale="",U.current=null,Q.current=null,W.current=null,He()}},[e,a,o,p,w,S,i,l,c,m,b]),(0,ln.jsxs)(ln.Fragment,{children:[(0,ln.jsx)(Vo,{}),(0,ln.jsx)("canvas",{ref:B,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var Jn=require("react/jsx-runtime"),Ku={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},ju={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function vr({children:e,material:t="clear",size:n="md",icon:r,iconPosition:a="end",tint:o,pull:s=!0,asChild:i=!1,tempo:l,className:c="",type:m="button",...d}){let g=i?`${aa.Children.only(e).props.className??""} ${c}`:c,y=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(g)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Ku[n]} ${ju[t]}`,k=B=>(0,Jn.jsxs)(Jn.Fragment,{children:[(0,Jn.jsx)(Ia,{material:t,tint:o,pull:s}),r&&a==="start"&&(0,Jn.jsx)(ra,{children:r}),(0,Jn.jsx)(ra,{children:B}),r&&a==="end"&&(0,Jn.jsx)(ra,{children:r})]});if(i){let B=aa.Children.only(e);return(0,aa.cloneElement)(B,{...d,"data-glass-host":"","data-glass-tempo":l,className:`${y} ${B.props.className??""} ${c}`},k(B.props.children))}return(0,Jn.jsx)(Oi,{"data-glass-host":"","data-glass-tempo":l,type:m,className:`${y} ${c}`,...d,children:k(e)})}var Da=require("react"),Et="/plugins/dsh-muse-code",oa;async function Ko(e){return oa?oa.request(e):(await fetch(e,{credentials:"same-origin",cache:"no-store"})).json()}function Yu(e,t,n){let r=(typeof t=="string"&&t!==""?t:"text").split(".");if(r.length>24||["itemId","revision","kind"].includes(r[0])||r.some(s=>["","__proto__","constructor","prototype"].includes(s)||/^\d+$/.test(s)&&Number(s)>=4096))return;let a=e;for(let s=0;s<r.length-1;s+=1){let i=r[s],l=/^\d+$/.test(r[s+1]),c=a[i];a[i]=Array.isArray(c)?c.slice():c!==null&&typeof c=="object"?{...c}:l?[]:{},a=a[i]}let o=r[r.length-1];if(/^\d+$/.test(o)){if(!Array.isArray(a))return;a[Number(o)]=String(a[Number(o)]??"")+n;return}a[o]=String(a[o]??"")+n}var il=new Set(["reminderChild","hookRun","monitorFeed","scheduledFire","damagedRange"]),rt={snapshot:{enabled:!1,status:"off",session:null,items:[],approvals:[],questions:[],usage:null,lastTurn:null,lastError:null,budget:null},listeners:new Set,source:void 0,opening:!1,tabId:void 0,openPanel:()=>{},closePanel:()=>{},get(){return this.snapshot},subscribe(e){return this.listeners.add(e),this.connect(),()=>{this.listeners.delete(e)}},set(e){this.snapshot=e;for(let t of[...this.listeners])t(e)},patch(e){this.set({...this.snapshot,...e})},connect(){if(oa||this.source!==void 0)return;let e=new EventSource(Et+"/events");this.source=e,e.onerror=()=>this.patch({disconnected:!0}),e.onopen=()=>this.patch({disconnected:!1}),e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}this.apply(n)}},apply(e){let t=this.snapshot;if(e.type==="snapshot"){let n={...t,...e.snapshot};t.session?.sessionId!==n.session?.sessionId&&(n.historyError=null,n.historySaved=null);let r=t.enabled;this.set(n),n.enabled&&!r&&this.opening===!1&&this.openPanel();return}if(e.type==="history"){if(!t.session||e.sessionId!==t.session.sessionId)return;this.patch({historyAuto:e.auto??t.historyAuto,historySaved:e.saved??t.historySaved,historyError:e.error??null});return}if(e.type==="open-panel"){this.openPanel();return}if(e.type==="enabled"){let n=t.enabled;this.patch({enabled:e.enabled,lastError:e.enabled?null:t.lastError}),e.enabled&&!n&&this.openPanel(),e.enabled||this.closePanel();return}if(e.type==="status"){if(e.status==="off"){this.patch({status:"off",enabled:!1,session:null,historyAuto:!1,historyError:null,historySaved:null,items:[],usage:null,lastTurn:null,approvals:[],questions:[],lastError:e.error??null});return}this.patch({status:e.status,lastError:e.error??t.lastError});return}if(e.type==="usage"){this.patch({usage:e.usage});return}if(e.type==="budget"){this.patch({budget:e.budget});return}if(e.type==="turn"){let n=e.turn===null||e.turn===void 0?void 0:e.turn.terminal;this.patch({lastTurn:e.turn,lastError:n==="completed"||n?.status==="completed"?null:t.lastError});return}if(e.type==="item"){let n=t.items.slice(),r=n.findIndex(a=>a.itemId===e.item.itemId);r>=0?n[r]=e.item:(n.push(e.item),n.length>400&&n.shift()),this.patch({items:n});return}if(e.type==="delta"){let n=t.items.slice(),r=n.findIndex(o=>o.itemId===e.itemId);if(r<0)return;let a={...n[r]};Yu(a,e.field,e.delta),n[r]=a,this.patch({items:n});return}if(e.type==="approval"){let n=t.approvals.filter(r=>r.approvalId!==e.approval.approvalId);n.push(e.approval),this.patch({approvals:n});return}if(e.type==="approval-resolved"){this.patch({approvals:t.approvals.filter(n=>n.approvalId!==e.approvalId)});return}if(e.type==="question"){let n=t.questions.filter(r=>r.userInputId!==e.question.userInputId);n.push(e.question),this.patch({questions:n});return}e.type==="question-settled"&&this.patch({questions:t.questions.filter(n=>n.userInputId!==e.userInputId)})}};async function St(e,t){if(oa){let a=await oa.request(e,t??{});if(a?.ok!==!0)throw new Error(String(a?.error??"\u672C\u673A\u8BF7\u6C42\u5931\u8D25"));return a}let n=await fetch(e,{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json","x-muse-code":"1"},body:JSON.stringify(t??{})}),r=await n.json().catch(()=>({}));if(!n.ok||r?.ok!==!0)throw new Error(String(r?.error??`HTTP ${n.status}`));return r}function In(e){let t=Number(e);return Number.isFinite(t)?Math.abs(t)<.01&&t!==0?`$${t.toFixed(4)}`:`$${t.toFixed(2)}`:"$?"}function gr(){let[e,t]=(0,Da.useState)(rt.get());return(0,Da.useEffect)(()=>(t(rt.get()),rt.subscribe(t)),[]),e}var er=require("react");var Sn=require("react"),Il=require("react-dom");var gn={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Zu=120,Qu=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ju=`#version 300 es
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
}`,_a=.19;function ed(e,t,n,r){let a=i=>i*e*Math.exp(-i/n)+t*Math.exp(-2*i/n);if(e*n/Math.E+t*Math.exp(-96/n)<_a)return 0;if(a(r)>=_a)return r;let o=Math.min(n,r);if(a(o)<_a)return o;let s=r;for(let i=0;i<24;i++){let l=(o+s)/2;a(l)>=_a?o=l:s=l}return s}var Ar;function cl(){if(Ar!==void 0)return Ar;Ar=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),r=n.getContext("2d");if(!t||!r)return null;let a=(m,d)=>{let g=t.createShader(m);return g?(t.shaderSource(g,d),t.compileShader(g),g):null},o=a(t.VERTEX_SHADER,Qu),s=a(t.FRAGMENT_SHADER,Ju),i=t.createProgram();if(!o||!s||!i)return null;if(t.attachShader(i,o),t.attachShader(i,s),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS)){for(let m of[o,s])t.getShaderParameter(m,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(m));return null}t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let l=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(i,"uPage"),0);let c={};for(let m of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])c[m]=t.getUniformLocation(i,m);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{Lr?.end(),Ar=null}),Ar={canvas:e,gl:t,at:c,tex:null,tw:0,th:0,picture:n,ctx:r},Ar}var Lr=null;function td(e,t,n,r){if(!nd())return null;let a=sr(),o=cl();if(!a||!o)return null;let{canvas:s,gl:i,at:l,picture:c,ctx:m}=o,d=Math.max(120,t.span??gn.span),g=d*gn.reach,b=Math.max(0,Math.floor(e.x-g)),y=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-g)),k=Math.min(innerWidth,Math.ceil(e.x+g)),B=Math.min(innerHeight,Math.ceil(e.y+g)),v=k-b,p=B-y;if(v<8||p<8)return null;let w=Math.min(2,devicePixelRatio||1),S=Lr?.gather??0;Lr?.end();let x=E=>E.hasAttribute("data-glass-skip")||!!t.skip?.(E),U=!1,Q=()=>{U=!1,m.setTransform(w,0,0,w,0,0),m.fillStyle=hr(document.body),m.fillRect(0,0,v,p),Zn(m,document.body,{origin:{left:b,top:y},region:{left:b,top:y,right:k,bottom:B},skip:x,onStale:()=>{U=!0}}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,c),i.generateMipmap(i.TEXTURE_2D)},J=()=>document.getAnimations().some(E=>{if(E.playState!=="running")return!1;let ne=E.effect?.target;if(!ne)return!1;for(let G=ne;G;G=G.parentElement)if(x(G))return!1;let ve=ne.getBoundingClientRect();return ve.width>0&&ve.height>0&&ve.right>b&&ve.left<k&&ve.bottom>y&&ve.top<B});c.width=Math.round(v*w),c.height=Math.round(p*w),s.width=c.width,s.height=c.height,s.style.left=`${b}px`,s.style.top=`${y}px`,s.style.width=`${v}px`,s.style.height=`${p}px`,i.viewport(0,0,s.width,s.height),i.activeTexture(i.TEXTURE0),!o.tex||o.tw!==c.width||o.th!==c.height?(o.tex&&i.deleteTexture(o.tex),o.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,o.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(c.width,c.height)))+1,i.RGBA8,c.width,c.height),o.tw=c.width,o.th=c.height):i.bindTexture(i.TEXTURE_2D,o.tex),Q();let W=performance.now(),ee=te(d/600,.25,1),le=.5*g/Math.sqrt(gn.tight);i.uniform2f(l.uRes,v,p),i.uniform1f(l.uDpr,w),i.uniform2f(l.uO,e.x-b,e.y-y),i.uniform1f(l.uSpan,d),i.uniform1f(l.uReach,g),i.uniform1f(l.uScale,ee),i.uniform1f(l.uWidth,le);let X=gn.pull,z=gn.falloff*d,oe=(t.haze??gn.haze)*ee;i.uniform2f(l.uLean,X,gn.falloff),i.uniform4f(l.uWave,t.haze??gn.haze,gn.crest,gn.trough,gn.wake),i.uniform1f(l.uSplit,gn.split);let j=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,M="",D=()=>{let E=t.keep?.getBoundingClientRect(),ne=E?`${E.left},${E.top},${E.width},${E.height}`:"";!E||ne===M||(M=ne,i.uniform4f(l.uKeep,E.left+E.width/2-b,E.top+E.height/2-y,E.width/2,E.height/2),i.uniform1f(l.uKeepR,Math.min(E.width/2,E.height/2,j)))};i.uniform4f(l.uKeep,0,0,0,0),i.uniform1f(l.uKeepR,0),D();let A=performance.now(),I=!1,ge=()=>{},F=()=>{I||(I=!0,ge(),removeEventListener("scroll",L,{capture:!0}),removeEventListener("resize",F),s.remove(),Lr===O&&(Lr=null))},L=()=>{r?.()||F()},O={end:F,gather:S};Lr=O;let fe=!0,be=()=>{if(I)return!1;let E=performance.now();r?.()||(U?Q():E-W>=Zu&&(W=E,J()&&Q())),t.keep?.isConnected&&!r?.()&&D();let ne=n(E-A,S,g);if(!ne)return F(),!1;O.gather=ne.gather;let ve=ne.ring>0?g:ed(Math.abs(ne.gather)*X,Math.abs(ne.haze)*oe,z,g);if(ve<=0)return fe||(fe=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;fe=!1,i.uniform1f(l.uGather,ne.gather),i.uniform1f(l.uHaze,ne.haze),i.uniform1f(l.uFront,ne.front),i.uniform1f(l.uRing,ne.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let G=Math.max(0,Math.floor((e.x-b-ve-1)*w)),ce=Math.min(s.width,Math.ceil((e.x-b+ve+1)*w)),Me=Math.max(0,Math.floor((e.y-y-ve-1)*w)),_e=Math.min(s.height,Math.ceil((e.y-y+ve+1)*w)),tt=ce-G<s.width||_e-Me<s.height;return tt&&(i.enable(i.SCISSOR_TEST),i.scissor(G,s.height-_e,Math.max(0,ce-G),Math.max(0,_e-Me))),i.drawArrays(i.TRIANGLES,0,3),tt&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",L,{capture:!0,passive:!0}),addEventListener("resize",F),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(s),ge=a.drive(be),{end:F,canvas:s}}function nd(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!sr()&&!!cl()}var ll=2;function ul(e,t={}){let n=0,r=0,a=0,o=0,s=!1,i=td(e,t,(l,c,m)=>({gather:n,haze:r,front:a*m,ring:o}),()=>s);return i&&{lean:(l,c=l)=>{n=te(l,0,ll),r=te(c)},ripple:(l,c)=>{a=te(l),o=te(c,0,ll)},still:()=>{s=!0},end:i.end,canvas:i.canvas}}var dl={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function pl(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:dl.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:dl.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Yo(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function Zo(e,t,n,r){let a=(o,s,i)=>{let l=1-o;return 3*l*l*o*s+3*l*o*o*i+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let s=0,i=1;for(let l=0;l<24;l++){let c=(s+i)/2;a(c,e,n)<o?s=c:i=c}return a((s+i)/2,t,r)}}var hl=Zo(.22,1,.36,1),sa=[.22,1,.36,1],ml=hl;function rd(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,a=e.easeY2??1;return t===.22&&n===1&&r===.36&&a===1?hl:((t!==sa[0]||n!==sa[1]||r!==sa[2]||a!==sa[3])&&(sa=[t,n,r,a],ml=Zo(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),a)),ml)}var fl=Zo(.42,0,.58,1),kn=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function Qo(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Pr=60,ad=1.4,od=.22,sd=.5,id=100,ld=.45,cd=.2,ud=.55;function gl(e,t,n,r,a,o,s){let i=Yo(a),l=Math.min(Math.max(e,0),1)*i,c=l-a.anticipation,m=kn(0,Math.max(a.anticipation,.001),l),d=Math.min(Math.max(c/a.travel,0),1),g=rd(a)(d),b=a.type==="center",y=a.type==="horizontal",k=b?1:ad,B=t.x+t.w/2,v=t.y+t.h/2,p=Math.min(t.w,t.h)/2,w=y?t.h:t.w,S=b?0:Math.max(0,w/2-p),x=y?Math.PI/2:0,U=Math.cos(x),Q=Math.sin(x),J=0;if(!b&&o){let be=y?o.y-v:o.x-B;J=Math.min(Math.max(be/Math.max(w/2,1),-1),1)}let W=J*w/2*a.orientation,ee=J*a.orientation*ld,le=x+ee,X=kn(0,.45,g),z=Math.cos(le),oe=Math.sin(le),j=0;for(let be=0;be<4;be++){let E=(be&1?n:0)-B-W*U,ne=(be&2?r:0)-v-W*Q;j=Math.max(j,Math.hypot((z*E+oe*ne)*k,-oe*E+z*ne))}let M=j+(a.swell+Pr)*k,D=1-kn(cd,ud,d),A=p+Math.max(a.launchGap,0),I=c<0?A+a.inhale*(1-m):A+(M+id-A)*g,ge=Math.min(sd*Math.max(a.gatherGlow,0),1),F=p-a.rimSoftness,L=j+(a.rimSoftness+a.swell)*k,O=s??Qo(),fe=kn(0,.1,g);return O.ox=B+W*fe*U,O.oy=v+W*fe*Q,O.tilt=x+ee*fe,O.spine=S*(1-X),O.radius=I,O.moved=g,O.squash=1+(k-1)*kn(0,.5,g),O.time=l,O.energy=kn(0,.05,d)*D,O.swell=a.swell*kn(0,.3,g),O.width=n,O.height=r,O.gravity=a.pull*m*(1-kn(0,od,c)),O.glow=c<0?ge*m:(ge+(1-ge)*kn(0,.07,d))*D,O.clearRadius=F+(L-F)*fl((c-a.linger)/Math.max(a.rimFade,.01)),O.hairClearRadius=F+(L-F)*fl((c-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),O.rim=a.rimStrength*kn(0,.1,d)*(1-kn(.9,1,l/i)),O.sparkle=kn(0,Math.max(a.anticipation,.001)*.35,l),O.flying=Math.max(c,0),O.launched=c>0,O.hasCleared=I>M,O.ring=b,O.sideways=y,O.hold=b?p:0,O}var wr=7,dd=new Float32Array(wr*3),jo=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function bl(e,t,n,r,a){let o=Math.max(t/2-r,0),s=Math.max(n/2-r,0),i=4*(o+s+.5*Math.PI*r),l=dd;for(let c=0;c<wr;c++){let m=jo(c,12.9898,1.3),d=jo(c,78.233,4.1),g=jo(c,39.425,2.7),b=i*(c+.35*m)/wr+e*(-22+44*d)*(1+2*a),y=i/wr*(.2+.25*g),k=(.25+.3*a)*Math.sin(e*(1.1+1.2*m)*(1+a)+c*2.4);l[c*3]=b,l[c*3+1]=y,l[c*3+2]=(.2+2.6*d)*(1+k)}return l}var md=.22,fd=.3,Oa=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function vl(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,a=s=>r*s%1,o=a(.5497004779);t.push({index:r,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*a(.6457513111)),size:e.particleSize*(.55+.45*o*o),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return t}function wl(e,t,n,r,a={x:0,y:0,a:0}){let o=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),s=e.brightness*(.7+.3*o),i=Math.min(Math.max(r.particleSpread,0),1),l=n.x+n.w/2,c=n.y+n.h/2;if(!t.launched){let w=t.time/e.hop+e.hopOffset,S=Math.floor(w),x=w-S,U=kn(0,.25,x)*(1-kn(.55,1,x)),Q=1-kn(r.anticipation*.75,r.anticipation,t.time),J=t.sparkle*U*Q*s*r.gatherDots;if(t.ring){let O=Oa(e.index,S,1)*2*Math.PI,fe=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,E=fe+Math.max(r.particleReach-fe,0)*Oa(e.index,S,2)-r.particleFlight*x*x;return a.x=l+Math.cos(O)*E,a.y=c+Math.sin(O)*E,a.a=J,a}let W=(t.sideways?n.h:n.w)/2,ee=(t.sideways?n.w:n.h)/2,le=(Oa(e.index,S,1)*2-1)*(W+24),X=r.particleGap+r.particleFlight,z=X+Math.max(r.particleReach-X,0)*Oa(e.index,S,2),oe=Math.min(n.w,n.h)/2,j=ee+z,M=Math.min(Math.max(le,-W+oe),W-oe),D=t.sideways?l+j:l+le,A=t.sideways?c+le:c-j,I=(t.sideways?l+ee:l+M)-D,ge=(t.sideways?c+M:c-ee)-A,F=Math.max(Math.hypot(I,ge),1),L=r.particleFlight*x*x;return a.x=D+I/F*L,a.y=A+ge/F*L,a.a=J,a}let d=(1-kn(e.life*.55,e.life,t.flying))*s,g=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let w=Math.min(n.w,n.h)/2,S=w+((t.radius-w)*e.pace+e.drift*t.flying)*i,x=Math.cos(e.heading),U=Math.sin(e.heading);return a.x=t.ox+x*S-U*g,a.y=t.oy+U*S+x*g,a.a=d,a}let b=Math.min(n.w,n.h)/2,y=1+md*t.moved*e.pace*i,k=e.column*(t.sideways?n.h:n.w)/2*y+g,B=(b+(t.radius-b)*e.pace*i)*(1-fd*e.column*e.column)+e.drift*t.flying*i,v=Math.cos(t.tilt),p=Math.sin(t.tilt);return a.x=t.ox+v*k+p*B,a.y=t.oy+p*k-v*B,a.a=d,a}function $a(e){let t=l=>{let c=l/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[n,r,a]=[t(e[0]),t(e[1]),t(e[2])],o=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*a),s=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*a),i=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*i,1.9779984951*o-2.428592205*s+.4505937099*i,.0259040371*o+.7827717662*s-.808675766*i]}var Jo=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,pd=`#version 300 es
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
}`,hd=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,gd=`#version 300 es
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

const float coverZone = ${Pr.toFixed(1)};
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
}`,bd=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,vd=`#version 300 es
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
}`;function xl(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function Ga(e,t,n){let r=e.createProgram();if(e.attachShader(r,xl(e,e.VERTEX_SHADER,t)),e.attachShader(r,xl(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"link");let a=new Map;return{p:r,loc:s=>(a.has(s)||a.set(s,e.getUniformLocation(r,s)),a.get(s))}}var wd=["uC0","uC1","uC2","uR0","uR1","uR2"],xr=7;function yl(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var Wa=class{constructor(t,n={}){this.canvas=t;this.alpha=!!n.alpha;let r=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Ga(r,Jo,gd),this.blur=Ga(r,Jo,pd),this.copy=Ga(r,Jo,hd),this.dot=Ga(r,bd,vd),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,n,r,a=!1){let o=this.gl,s=o.createTexture();return o.bindTexture(o.TEXTURE_2D,s),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),a&&o.generateMipmap(o.TEXTURE_2D),s}target(t,n){let r=this.gl,a=this.texture(t,n),o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a,0),{tex:a,fb:o,w:t,h:n}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let n=this.gl;n.useProgram(t.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(t,n,r,a,o){let s=this.gl,i=n/this.sizePt.w,l=a*i,c=Math.max(1,Math.round(l/5)),m=Math.max(1,Math.round(n/c)),d=Math.max(1,Math.round(r/c)),g=o;(!g||g.w!==m||g.h!==d)&&(this.drop(g),g=this.target(m,d));let b=this.scratch(m,d);s.viewport(0,0,m,d),s.bindFramebuffer(s.FRAMEBUFFER,g.fb),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t),s.useProgram(this.copy.p),s.uniform1i(this.copy.loc("uTex"),0),s.uniform1f(this.copy.loc("uLod"),Math.log2(c)),this.quadDraw(this.copy);let y=l/c;return s.useProgram(this.blur.p),s.uniform1i(this.blur.loc("uTex"),0),s.uniform1f(this.blur.loc("uSigma"),Math.max(y,.01)),s.bindFramebuffer(s.FRAMEBUFFER,b.fb),s.bindTexture(s.TEXTURE_2D,g.tex),s.uniform2f(this.blur.loc("uStep"),1/m,0),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,g.fb),s.bindTexture(s.TEXTURE_2D,b.tex),s.uniform2f(this.blur.loc("uStep"),0,1/d),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,null),g}scratches=new Map;scratch(t,n){let r=`${t}x${n}`,a=this.scratches.get(r);return a||(a=this.target(t,n),this.scratches.set(r,a)),a}setScreen(t,n,r,a,o="content"){if(!this.ok)return;let s=this.gl,{w:i,h:l}=yl(t);this.sizePt.w=n,this.sizePt.h=r;let c=this.screens[o];c&&(c.w!==i||c.h!==l)&&(this.dropScreen(c),c=null),c?(s.bindTexture(s.TEXTURE_2D,c.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)):c={sharp:this.texture(i,l,t,!0),near:null,far:null,w:i,h:l},c.near=this.blurred(c.sharp,c.w,c.h,xr,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(a,xr),c.far),this.screens[o]=c,this.farBlur=a}setSize(t,n){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(n,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,n,r,a){if(!this.ok)return;let o=this.screens[t];if(!o)return;let{w:s,h:i}=yl(n);if(r<0||a<0||r+s>o.w||a+i>o.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,o.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,r,a,l.RGBA,l.UNSIGNED_BYTE,n),l.generateMipmap(l.TEXTURE_2D)}reblur(t){if(!this.ok)return;let n=this.screens[t];n&&(n.near=this.blurred(n.sharp,n.w,n.h,xr,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,xr),n.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(t,xr),n.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,n,r,a,o={}){if(!this.ok)return;let s=this.screens.content;if(!s&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let i=o.same?s:this.screens.revealed??s,l=this.gl,c=this.canvas.width,m=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,c,m),l.disable(l.BLEND);let d=this.main;l.useProgram(d.p);let g=s?null:this.blankTexture();for(let S=0;S<6;S++){let x=S<3?s:i,U=x?S%3===0?x.sharp:S%3===1?x.near.tex:x.far.tex:g;l.activeTexture(l.TEXTURE0+S),l.bindTexture(l.TEXTURE_2D,U),l.uniform1i(d.loc(wd[S]),S)}l.uniform2f(d.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(d.loc("uPx"),c,m);let b=!!t;if(l.uniform1i(d.loc("uLive"),b?1:0),!t){l.uniform1i(d.loc("uRevealed"),0),this.quadDraw(d);return}let y=s?Math.min(Math.max(o.gain??1,0),1):0,k=t.energy*y,B=t.gravity*y,v=this.field;v[0]=t.ox,v[1]=t.oy,v[2]=t.spine,v[3]=t.radius,v[4]=t.squash,v[5]=t.time,v[6]=k,v[7]=t.swell,v[8]=t.width,v[9]=t.height,v[10]=B,v[11]=t.glow,v[12]=t.clearRadius,v[13]=t.rim,v[14]=t.tilt,v[15]=t.ring?1:0,v[16]=t.hold,v[17]=t.launched?1:0,v[18]=t.hairClearRadius,l.uniform1fv(d.loc("uF"),v);let p=k>0;l.uniform1i(d.loc("uContent"),t.hasCleared?0:1),l.uniform1i(d.loc("uRevealed"),t.launched?1:0),l.uniform1i(d.loc("uLens"),p||B>0?1:0),l.uniform1i(d.loc("uSame"),o.same||i===s?1:0),l.uniform1i(d.loc("uRound"),o.round?1:0),l.uniform1f(d.loc("uFloor"),Math.min(Math.max(o.floor??(this.alpha?0:1),0),1)),l.uniform1f(d.loc("uRelease"),Math.max(o.release??0,0)),l.uniform1f(d.loc("uAmplitude"),n.amplitude),l.uniform1f(d.loc("uLensWidth"),n.lensWidth),l.uniform1f(d.loc("uAberration"),n.aberration),l.uniform1f(d.loc("uBlur"),p?Math.max(n.blur,xr):0),l.uniform1f(d.loc("uBlurAhead"),n.blurAhead),l.uniform1f(d.loc("uBlurBehind"),n.blurBehind),l.uniform1f(d.loc("uNear"),xr);let w=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let S=0;S<w;S++)this.pal.set($a(n.palette.colors[S]),S*3);this.ahead.set($a(n.palette.ahead)),this.behind.set($a(n.palette.behind))}if(l.uniform3fv(d.loc("uPal"),this.pal),l.uniform1i(d.loc("uPalCount"),Math.max(w,1)),l.uniform3fv(d.loc("uAhead"),this.ahead),l.uniform3fv(d.loc("uBehind"),this.behind),l.uniform1f(d.loc("uLead"),n.lead),l.uniform1f(d.loc("uTail"),n.tail),l.uniform1f(d.loc("uStrength"),n.strength),l.uniform1f(d.loc("uRimWidth"),n.rimWidth),l.uniform1f(d.loc("uRimSoftness"),n.rimSoftness),l.uniform1f(d.loc("uCorner"),n.cornerRadius),l.uniform1f(d.loc("uUneven"),n.rimUnevenness),l.uniform1f(d.loc("uPulse"),n.rimPulse),l.uniform1f(d.loc("uHairW"),n.hairlineWidth),l.uniform1f(d.loc("uHairO"),n.hairlineOpacity),l.uniform1f(d.loc("uHairWhite"),n.hairlineWhite),l.uniform3fv(d.loc("uLumps"),r),this.quadDraw(d),a&&a.count>0){let S=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(S.p),l.uniform2f(S.loc("uSize"),this.sizePt.w,this.sizePt.h);let x=c/this.sizePt.w;l.uniform1f(S.loc("uScale"),x),l.uniform1f(S.loc("uPoint"),Math.ceil((n.particleSize+1)*x)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(l.bufferData(l.ARRAY_BUFFER,a.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=a.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,a.data,0,a.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,a.count),l.disable(l.BLEND)}}prime(t,n,r,a,o={}){if(!this.ok)return;let s=this.gl;s.enable(s.SCISSOR_TEST),s.scissor(0,0,1,1),this.render(t,n,r,a,o),s.disable(s.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(n.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};var xd=["top","bottom","left","right","center"],Sl={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},yd=`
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
`,Ml=200,Ha=["pointerdown","wheel","keydown"],kd=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,Sd=`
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
}`,Fr;function Md(){if(Fr!==void 0)return Fr;Fr=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=(l,c)=>{let m=t.createShader(l);return m?(t.shaderSource(m,c),t.compileShader(m),m):null},r=n(t.VERTEX_SHADER,kd),a=n(t.FRAGMENT_SHADER,Sd),o=t.createProgram();if(!r||!a||!o)return null;if(t.attachShader(o,r),t.attachShader(o,a),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(a)),null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let s=t.getAttribLocation(o,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])i[l]=t.getUniformLocation(o,l);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),Fr=void 0}),El(),Fr={canvas:e,gl:t,at:i,hue:Math.random()*.4,born:performance.now()},Fr}function El(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=yd,document.head.appendChild(e)}function qa(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let a=getComputedStyle(n),o=a.getPropertyValue("view-transition-name");o&&o!=="none"&&(n.setAttribute("data-sweep-unnamed",""),e.add(n)),r=a.display!=="none"}n=r?t.nextNode():Ed(t)}}function Ed(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function Rl(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}var ia,Rd=393*852,Cd=9e6,Td={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Nd(){if(ia!==void 0)return ia;ia=null;let e=document.createElement("canvas"),t=new Wa(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener("webglcontextlost",()=>{e.remove();for(let a of r.pictures)a.remove();ia=void 0}),El();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let o=a.sheet;o&&(o.insertRule("html[data-sweep]::view-transition-old(root) {}",0),o.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[o.cssRules[0],o.cssRules[1]])}catch{}return ia=r,r}var Ad=e=>{let[t,n,r]=Tl(e);return[t*255,n*255,r*255]},Ua=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function Ld(e,t){if(e){let[r,a,o,s]=[0,1,2,3].map(i=>Ad(e[i%e.length]));return{colors:[a,o,r,s,a,Ua(o,s,.5),Ua(a,r,.5)],ahead:s,behind:r}}let n=r=>[0,1,2].map(a=>te(t.a[a]+t.b[a]*Math.cos(2*Math.PI*(t.c[a]*r+t.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:Ua(n(.2),[255,255,255],.45),behind:Ua(n(.7),[0,0,0],.3)}}function Pd({point:e,keep:t,under:n,span:r,above:a,work:o,change:s,S:i,from:l,colors:c,taken:m,engine:d,w:g}){yr=!0;let b=t instanceof HTMLElement?t:null,y=b?.contains(document.activeElement)?document.activeElement:null;b&&(b.inert=!0);let k=()=>{!b||!b.inert||(b.inert=!1,y?.isConnected&&document.activeElement===document.body&&y.focus({preventScroll:!0}))},{canvas:B,renderer:v,pictures:p}=g,w=document.documentElement,S=innerWidth,x=innerHeight,U=m?.lean.canvas.isConnected?m:null,Q=U?U.lean:Al(e,r,t,a),J=U?.gather??0,W=U?.haze??0,ee=Ll(t,e,i.sink,J),le=()=>i.beat>0?zr(i.beat):void 0,X=l==="center",z=X?"center":l==="left"||l==="right"?"horizontal":"vertical",oe=l==="right",j=l==="top",M=te(Math.sqrt(S*x/Rd),.6,2.2),D=S/M,A=x/M,I=pl(z),ge=I;for(let[$,Le]of Object.entries({...Td,...i.wave}))typeof Le=="number"&&Number.isFinite(Le)&&(ge[$]=Le);I.palette=Ld(c,i.palette),I.cornerRadius=0,I.hairlineWidth/=Math.sqrt(M),I.particleSize/=Math.sqrt(M);let F=Yo(I),L=vl(I),O={data:new Float32Array(L.length*3),count:0},fe=Qo(),be={x:0,y:0,a:0},E=X&&n?.isConnected?n.getBoundingClientRect():null,ne=oe?S-e.x:e.x,ve=j?x-e.y:e.y,G;if(X)G=E&&E.width>0?{x:E.left,y:E.top,w:E.width,h:E.height}:{x:ne-29*M,y:ve-29*M,w:58*M,h:58*M};else if(z==="horizontal"){let $=Math.min(x*.5,240*M);G={x:-20*M,y:ve-$/2,w:40*M,h:$}}else{let $=Math.min(S-48*M,345*M);G={x:ne-$/2,y:x-20*M,w:$,h:40*M}}let ce={x:G.x/M,y:G.y/M,w:G.w/M,h:G.h/M},Me=Math.min(2,devicePixelRatio||1,Math.sqrt(Cd/(S*x))),_e=Math.max(1,Math.round(S*Me)),tt=Math.max(1,Math.round(x*Me)),H=$=>$.hasAttribute("data-glass-skip")||$===t,Xt=($,Le)=>{let he=p[$];he.isConnected||document.body.appendChild(he),(he.width!==_e||he.height!==tt)&&(he.width=_e,he.height=tt);let He=he.getContext("2d");return He?(He.setTransform(oe?-Me:Me,0,0,j?-Me:Me,oe?_e:0,j?tt:0),He.globalAlpha=1,He.fillStyle=hr(document.body),He.fillRect(0,0,S,x),Zn(He,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:S,bottom:x},skip:H}),v.setScreen(he,D,A,I.blur,Le),!0):!1};B.width=_e,B.height=tt,B.style.width=`${S}px`,B.style.height=`${x}px`,B.style.transform=oe||j?`scale(${oe?-1:1}, ${j?-1:1})`:"",v.clear();let xt=($=0,Le=0)=>{let he=fe.radius-Pr;if(he<=0)return"none";let He=[],Ge=(Ne,ke)=>He.push(`${(Ne-$).toFixed(1)}px ${(ke-Le).toFixed(1)}px`);for(let[Ne,ke]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Ge(Ne*S,ke*x);let ot=Math.cos(fe.tilt),ye=Math.sin(fe.tilt);for(let Ne=0;Ne<=56;Ne++){let ke=Ne/56*Math.PI*2,ht=((Math.cos(ke)>=0?fe.spine:-fe.spine)+he*Math.cos(ke))/fe.squash,Bt=he*Math.sin(ke),Rn=(fe.ox+ot*ht-ye*Bt)*M,mn=(fe.oy+ye*ht+ot*Bt)*M;Ge(oe?S-Rn:Rn,j?x-mn:mn)}return`polygon(evenodd, ${He.join(", ")})`},Jt=Pr+I.swell+12,Oe="waiting",We=performance.now(),Xe=0,Ye=0,Rt=0,Vt=1,at={gather:J,haze:W},Ue=!1,yt=null,nt=null,mt=new Set,P=()=>{for(let $ of g.cut??[])$.style.clipPath=""},me=()=>{let $=!!yt&&!fe.hasCleared;yt?.skipTransition(),Q?.end(),Q=null,k(),$&&Ue&&(Ue=!1,Xt(1,"content"))},we=$=>{me(),$ instanceof PointerEvent&&$.isPrimary&&$.button===0&&Nl($)},vt=()=>{yt=null,nt?.cancel(),nt=null,P();for(let $ of Ha)removeEventListener($,we,!0);w.removeAttribute("data-sweep"),Rl(mt),t?.removeAttribute("data-sweep-kept"),Oe==="run"&&me()},Ct=()=>{Rt=performance.now(),Vt=at.gather,Oe="run"},tn=$=>$.catch(()=>{}).then(()=>{me(),Ue=!1,Xt(0,"content"),requestAnimationFrame(Ct)}),$t=()=>{Oe="turn",Q?.still(),Xt(0,"content"),document.body.appendChild(B),qa(mt),w.setAttribute("data-sweep",""),E&&t?.setAttribute("data-sweep-kept","");let $=Promise.resolve(),Le=!1,he=document.startViewTransition(async()=>{$=Promise.resolve().then(s),Le=!await Promise.race([$.then(()=>!0,()=>!0),zr(Ml).then(()=>!1)]),Le||(Ue=Xt(1,"revealed"),qa(mt))});yt=he,he.finished.catch(()=>{}).then(vt),he.ready.then(()=>{if(Le){he.skipTransition(),tn($);return}if(E)try{nt=w.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),nt.pause()}catch{}for(let He of Ha)addEventListener(He,we,{capture:!0,passive:!0});Ct()},()=>{tn($)})},Ln=()=>{Q?.end(),Q=null,ee.end(),yt?.skipTransition(),P(),v.lost||v.clear(),B.remove(),yr=!1,k()};Promise.all([o,zr(i.gather)]).then(le).then(()=>{Xe=performance.now(),Ye=at.gather,Oe="snap"},Ln);let En=E?Math.max(...[E.left,E.right].flatMap($=>[E.top,E.bottom].map(Le=>Math.hypot($-(E.left+E.width/2),Le-(E.top+E.height/2))))):0;return d.drive(()=>{if(!yr)return!1;let $=performance.now(),{gather:Le,haze:he}=at;if(Oe==="waiting"||Oe==="snap"){let He=te(($-We)/(i.gather+i.beat));if(Le=J+Math.max(0,i.hold-J)*Gn(He)*He,he=W,Oe==="snap"){let Ge=Math.max(i.strike,Ye),ot=Ge>0?i.snap*(1-Ye/Ge):0,ye=ot>0?te(($-Xe)/ot):1;if(Le=Ye+(Ge-Ye)*Cl(ye),he=W+(1-W)*Gn(ye),ye>=1)return at={gather:Le,haze:he},Q?.lean(Le,he),ee.to(Le),$t(),!0}}else if(Oe==="run"){if(v.lost)return Ln(),!1;let He=$-Rt,Ge=te(He/(F*1e3)),ot=Math.max(0,1-He/Math.max(1,i.letGo))**2;if(Le=Vt*ot,he=Math.min(1,Vt)*ot,Ge>=1)return Ln(),!1;if(gl(Ge,ce,D,A,I,null,fe),yt){if(fe.hasCleared)me();else if(g.cut){g.cut[0].style.clipPath=xt();let Ne=Q?.canvas.getBoundingClientRect();g.cut[1].style.clipPath=Ne?xt(Ne.left,Ne.top):""}nt&&(nt.currentTime=Gn(te((fe.radius*M-En-24)/(.3*x)))*1e3)}let ye=0;for(let Ne of L)wl(Ne,fe,ce,I,be),!(be.a<=.002)&&(O.data[ye*3]=be.x,O.data[ye*3+1]=be.y,O.data[ye*3+2]=Math.floor(Ne.size*10)+Math.min(be.a,.999),ye++);O.count=ye,v.setSize(D,A),v.setBlur(I.blur),v.render(fe,I,bl(Ge*F,D,A,0,I.rimPulse),O,{floor:0,gain:1,round:!0,same:!Ue,release:Ue?Jt:0})}return at={gather:Le,haze:he},Q?.lean(Le,he),ee.to(Le),!0}),!0}var Gn=e=>e*e*(3-2*e),Cl=e=>1-(1-e)**3,Tl=e=>{let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},zr=e=>new Promise(t=>setTimeout(t,e));function Nl(e){let t=a=>{if(r(),a.target!==document.documentElement)return;let o=document.elementFromPoint(e.clientX,e.clientY);!(o instanceof HTMLElement)||o===document.documentElement||(a.stopImmediatePropagation(),o.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),o.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}function Fd({zone:e,along:t,lag:n,center:r,sideways:a,far:o}){let l=n+e,c=Math.ceil((l+e+1.5*t)/4),m=c*4,d=document.createElement("canvas");d.width=a?c:96,d.height=a?96:c;let g=d.getContext("2d");if(!g)return null;let b=g.createImageData(d.width,d.height);for(let B=0;B<96;B++){let v=te(((B+.5)/96-r)/.5,-1,1),p=l-n*v*v;for(let w=0;w<c;w++){let S=te(((w+.5)*4-p+e)/(2*e)),x=o?c-1-w:w;b.data[(a?B*d.width+x:x*d.width+B)*4+3]=Math.round(255*S*S*(3-2*S))}}g.putImageData(b,0,0);let y=d.toDataURL("image/png"),k=new Image;return k.src=y,k.decode?.().catch(()=>{}),{url:y,length:m,crest:l,read:k}}var yr=!1,zd=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Al=(e,t,n,r)=>ul(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(a=>a===n)});function Ll(e,t,n,r){let a=n>0&&e instanceof HTMLElement?e:null;if(!a)return{to:i=>{},end:()=>{}};let o=a.getBoundingClientRect(),s={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${t.x-o.left}px ${t.y-o.top}px`,{to:i=>{a.style.transform=`scale(${(1/(1+n*gn.pull*Math.max(0,i-r))).toFixed(4)})`},end:()=>{a.style.transformOrigin=s.origin,a.style.transform=s.transform}}}var kl=null;function Pl({at:e,keep:t,under:n=t,span:r,above:a,tune:o,work:s,change:i,...l}){let c={...Sl,...o},m=l.from??c.from,d=l.colors!==void 0?l.colors:c.colors,g=kl;kl=null;let b=zd()&&!yr?sr():null,y=b&&c.look==="wave"?Nd():null;if(b&&y)return Pd({point:e,keep:t,under:n,span:r,above:a,work:s,change:i,S:c,from:m,colors:d?.length?d:null,taken:g,engine:b,w:y});let k=b&&Md();if(!b||!k)return g?.lean.end(),!1;yr=!0;let B=t instanceof HTMLElement?t:null,v=B?.contains(document.activeElement)?document.activeElement:null;B&&(B.inert=!0);let{canvas:p,gl:w,at:S}=k,x=document.documentElement,U=innerWidth,Q=innerHeight,J=Math.min(2,devicePixelRatio||1),W=g?.lean.canvas.isConnected?g:null,ee=W?W.lean:Al(e,r,t,a),le=W?.gather??0,X=W?.haze??0,z=Ll(t,e,c.sink,le),oe=()=>c.beat>0?zr(c.beat):void 0,j=d?.length?d:null,M=m==="center",D=m==="left"||m==="right",A=m==="bottom"||m==="right",I=c.wake>0&&!!j,ge=Math.max(.2,c.linger),F=I?ge:Math.max(.2,Math.sqrt(4.6/c.tight)),L=Math.hypot(Math.max(e.x,U-e.x),Math.max(e.y,Q-e.y))/Q,O=M?{start:0,end:L+F}:{start:-.2,end:1+F+c.curve},fe=te(D?e.y/Q:e.x/U),be=($,Le)=>{let he=A?1-Le:Le;return D?[he*U,$*Q]:[$*U,he*Q]},E=($,Le=0,he=0)=>{let He=O.start+(O.end-O.start)*$,Ge=[],ot=(ye,Ne)=>Ge.push(`${(ye-Le).toFixed(1)}px ${(Ne-he).toFixed(1)}px`);if(M){let ye=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[Ne,ke]of ye)ot(Ne*U,ke*Q);for(let Ne=0;Ne<=48;Ne++){let ke=Ne/48*Math.PI*2;ot(e.x+Math.cos(ke)*He*Q,e.y+Math.sin(ke)*He*Q)}return`polygon(evenodd, ${Ge.join(", ")})`}for(let ye=0;ye<=32;ye++){let Ne=-.02+1.04*ye/32,ke=te((Ne-fe)/.5,-1,1);ot(...be(Ne,He-c.curve*ke*ke))}return ot(...be(1.02,He+3)),ot(...be(-.02,He+3)),`polygon(${Ge.join(", ")})`},ne=D?U:Q,ve=M?0:Math.max(0,c.soft)*.5*ne/Math.sqrt(c.tight),G=ve>0?Fd({zone:ve,along:ne,lag:c.curve*ne,center:fe,sideways:D,far:A}):null,ce=((M?L:1+c.curve+ve/ne)-O.start)/(O.end-O.start);p.width=Math.round(U*J),p.height=Math.round(Q*J),p.style.width=`${U}px`,p.style.height=`${Q}px`,w.viewport(0,0,p.width,p.height),w.uniform2f(S.uRes,p.width,p.height),w.uniform1f(S.uTight,c.tight),w.uniform2f(S.uTravel,O.start,O.end),w.uniform1f(S.uHue,k.hue),w.uniform1f(S.uBrightness,x.getAttribute("data-theme")==="dark"?c.dim:c.brightness),w.uniform1f(S.uSwell,c.swell),w.uniform1f(S.uCurve,c.curve),w.uniform1f(S.uCenter,fe),w.uniform1f(S.uFrom,xd.indexOf(m)),w.uniform2f(S.uOrigin,e.x*J,e.y*J),w.uniform1f(S.uEdge,c.edge*J),w.uniform1f(S.uTones,c.tones),w.uniform1f(S.uWake,c.wake*J),w.uniform1f(S.uLine,Math.max(.5,c.line)*J),w.uniform1f(S.uDots,c.dots),w.uniform1f(S.uDpr,J),w.uniform1f(S.uLinger,ge);let Me=M&&n?n.getBoundingClientRect():null,_e=()=>{let $=n?.isConnected?n.getBoundingClientRect():null;if(!n||!$||$.width<=0)return;let Le=Math.min($.width/2,$.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);w.uniform4f(S.uUnder,($.left+$.width/2)*J,($.top+$.height/2)*J,$.width/2*J,$.height/2*J),w.uniform1f(S.uUnderR,Le*J)};w.uniform4f(S.uUnder,0,0,0,0),Me&&_e();let tt=Me?Math.max(Math.hypot(Me.left-e.x,Me.top-e.y),Math.hypot(Me.right-e.x,Me.top-e.y),Math.hypot(Me.left-e.x,Me.bottom-e.y),Math.hypot(Me.right-e.x,Me.bottom-e.y)):0,H=[(tt+24)/(O.end*Q),(tt+24)/(O.end*Q)+.3/O.end].map($=>te($,0,.98)),Xt=$=>1-Gn(te(($-H[0])/Math.max(.001,H[1]-H[0])));if(w.uniform1f(S.uStops,j?1:0),j)for(let $=0;$<4;$++)w.uniform3f(S[`uC${$}`],...Tl(j[$%j.length]));let{a:xt,b:Jt,c:Oe,d:We}=c.palette;w.uniform3f(S.uPalA,xt[0],xt[1],xt[2]),w.uniform3f(S.uPalB,Jt[0],Jt[1],Jt[2]),w.uniform3f(S.uPalC,Oe[0],Oe[1],Oe[2]),w.uniform3f(S.uPalD,We[0],We[1],We[2]),w.clearColor(0,0,0,0),w.clear(w.COLOR_BUFFER_BIT),document.body.appendChild(p);let Xe=c.hold>=c.strike,Ye="waiting",Rt=performance.now(),Vt=0,at=0,Ue=0,yt=1,nt=1,mt={gather:le,haze:X,progress:0,strength:0},P=null,me=[],we=new Set,vt=()=>{P?.skipTransition(),ee?.end(),ee=null},Ct=$=>{vt(),$ instanceof PointerEvent&&$.isPrimary&&$.button===0&&Nl($)},tn=()=>{P=null;for(let $ of me)$.cancel();me=[];for(let $ of Ha)removeEventListener($,Ct,!0);x.removeAttribute("data-sweep"),Rl(we),t?.removeAttribute("data-sweep-kept"),Ye==="run"&&vt()},$t=()=>{Ue=performance.now(),yt=mt.strength,nt=mt.gather,Ye="run"},Ln=()=>{Ye="turn",ee?.still(),qa(we),x.setAttribute("data-sweep",""),Me&&t?.setAttribute("data-sweep-kept","");let $=Promise.resolve(),Le=!1,he=document.startViewTransition(async()=>{$=Promise.resolve().then(i),Le=!await Promise.race([$.then(()=>!0,()=>!0),zr(Ml).then(()=>!1)]),Le||qa(we)});P=he,he.finished.catch(()=>{}).then(tn),he.ready.then(()=>{if(Le){he.skipTransition(),$.catch(()=>{}).then(()=>{vt(),requestAnimationFrame($t)});return}let He=(Ne,ke=0,ht=0)=>{try{let Bt=x.animate({clipPath:[E(0,ke,ht),E(1,ke,ht)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Ne});Bt.pause(),me.push(Bt)}catch{}},Ge=(Ne,ke=0,ht=0)=>{if(!G)return!1;try{let Bt=Kt=>{let Lt=(O.start+(O.end-O.start)*Kt)*ne-G.crest,Tt=A?ne-Lt-G.length:Lt;return D?`${(Tt-ke).toFixed(1)}px ${-ht}px`:`${-ke}px ${(Tt-ht).toFixed(1)}px`},Rn=D?`${G.length}px ${Q}px`:`${U}px ${G.length}px`,mn=`url("${G.url}")`,Ie=x.animate({maskImage:[mn,mn],maskSize:[Rn,Rn],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Bt(0),Bt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Ne});return Ie.pause(),me.push(Ie),!0}catch{return!1}},ot=(Ne,ke=0,ht=0)=>{Ge(Ne,ke,ht)||He(Ne,ke,ht)};ot("::view-transition-old(root)");let ye=ee?.canvas.getBoundingClientRect();if(ye&&ot("::view-transition-new(sweep-lean)",ye.left,ye.top),Me)try{let Ne=x.animate({opacity:[1,1,0,0],offset:[0,H[0],H[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});Ne.pause(),me.push(Ne)}catch{}for(let Ne of Ha)addEventListener(Ne,Ct,{capture:!0,passive:!0});$t()},()=>$.catch(()=>{}).then(()=>{vt(),$t()}))},En=()=>{ee?.end(),ee=null,z.end(),P?.skipTransition(),p.remove(),yr=!1,B&&(B.inert=!1,v?.isConnected&&document.activeElement===document.body&&v.focus({preventScroll:!0}))};return Promise.all([s,zr(c.gather)]).then(oe).then(()=>{Vt=performance.now(),at=mt.gather,Ye="snap"},En),b.drive(()=>{if(!yr)return!1;let $=performance.now(),{gather:Le,haze:he,progress:He,strength:Ge}=mt,ot={along:0,ring:0};if(Ye==="waiting"||Ye==="snap"){let ye=te(($-Rt)/(c.gather+c.beat));if(Le=le+Math.max(0,c.hold-le)*Gn(ye)*ye,he=Xe?Math.max(X,Math.min(1,Le)):X,Ge=(Xe?1:.55)*Gn(ye),He=c.peek*Gn(ye),Ye==="snap"){let Ne=Math.max(c.strike,at),ke=Ne>0?c.snap*(1-at/Ne):0,ht=ke>0?te(($-Vt)/ke):1;Le=at+(Ne-at)*Cl(ht),he=X+(1-X)*Gn(ht),Ge=Math.max(Ge,Gn(ht)),ht>=1&&Ln()}}else if(Ye==="run"){let ye=$-Ue,Ne=te(ye/c.run),ke=Math.max(0,1-ye/c.release)**2;Le=nt*ke,he=Math.min(1,nt)*ke;let ht=c.rippleRun>0?te(ye/c.rippleRun):1;ot={along:gn.peek+(1-gn.peek)*(1-(1-ht)**2.4),ring:c.ripple*(1-ht)**1.2*Gn(te(ye/c.ramp))},He=c.peek+(1-c.peek)*(1-(1-Ne)**2.4),Ge=(I?1-Gn(te((Ne-.7)/.3)):(1-Ne)**1.2)*(yt+(1-yt)*Gn(te(ye/c.ramp)));for(let Bt of me)Bt.currentTime=te(He)*1e3;if(P&&He>=ce&&vt(),Ne>=1)return En(),!1}return mt={gather:Le,haze:he,progress:He,strength:Ge},ee?.lean(Le,he),z.to(Le),ee?.ripple(ot.along,ot.ring),w.uniform1f(S.uTime,($-k.born)/1e3),w.uniform1f(S.uProgress,He),w.uniform1f(S.uAlpha,te(Ge*c.alpha,0,1.5)),w.uniform1f(S.uUnderA,Ye==="run"?Xt(He):1),w.uniform1f(S.uDusk,te(c.dusk)*te(Le)),Me&&_e(),w.clear(w.COLOR_BUFFER_BIT),w.drawArrays(w.TRIANGLE_STRIP,0,4),!0}),!0}function Fl(e,t=Sl.from){let n=e.getBoundingClientRect(),r=t==="center"&&e.matches('[role="slider"]'),a={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},o=0;for(let m of document.querySelectorAll("[data-sweep-above]"))o=Math.max(o,m.getBoundingClientRect().bottom);let s=o<a.y?o:0,i=t==="top"?{x:a.x,y:s}:t==="bottom"?{x:a.x,y:innerHeight}:t==="left"?{x:0,y:a.y}:t==="right"?{x:innerWidth,y:a.y}:a,l=t==="center"&&o<a.y?(a.y-o)/gn.reach:1/0,c=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:i,keep:e.closest("[data-sweep-keep]")??e,under:c,span:Math.min(innerWidth,innerHeight,l),above:s,from:t}}var zt=require("react/jsx-runtime"),Bd={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},Id=3,Dd={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},zl={duration:.25,gap:.01},_d=.25,Od=.54,$d=.6,Gd=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,Xa=e=>`linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,Wd={maskImage:`${Xa("to right")},${Xa("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${Xa("to right")},${Xa("to bottom")}`,WebkitMaskComposite:"source-in"},Bl={scale:"var(--glass-bend, 1)"},es="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",ts={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},Ud=()=>(0,zt.jsxs)("svg",{...ts,strokeWidth:"2",children:[(0,zt.jsx)("path",{d:"M4 12h14"}),(0,zt.jsx)("path",{d:"m11 5 7 7-7 7"})]}),Hd=()=>(0,zt.jsx)("svg",{...ts,strokeWidth:"2.5","data-glass-spin":"",children:(0,zt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),qd=()=>(0,zt.jsx)("svg",{...ts,strokeWidth:"2.5",children:(0,zt.jsx)("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function Dl({children:e,onAction:t,onActionError:n,pendingLabel:r,successLabel:a,errorLabel:o,resetAfter:s=0,resetKey:i,icon:l,sweep:c=!1,material:m="clear",size:d="md",tint:g,disabled:b=!1,className:y="",type:k="button",...B}){let v=Bd[d],[p,w]=(0,Sn.useState)("idle"),[S,x]=(0,Sn.useState)(!1),[U,Q]=(0,Sn.useState)(!1),[J,W]=(0,Sn.useState)(),[ee,le]=(0,Sn.useState)(0),X=(0,Sn.useRef)(null),z=(0,Sn.useRef)(!0),oe=p==="pending"?r??e:p==="success"?a??e:S?o??e:e;(0,Sn.useEffect)(()=>{let L=X.current;if(!L)return;let O=new ResizeObserver(()=>W(L.offsetWidth));return O.observe(L),()=>O.disconnect()},[]),(0,Sn.useEffect)(()=>(z.current=!0,()=>{z.current=!1}),[]),(0,Sn.useEffect)(()=>{if(p!=="success"||!s)return;let L=setTimeout(()=>w("idle"),s);return()=>clearTimeout(L)},[p,s]);let j=(0,Sn.useRef)(0),M=(0,Sn.useRef)(i);(0,Sn.useEffect)(()=>{Object.is(M.current,i)||(M.current=i,j.current++,w("idle"),x(!1))},[i]);let D=L=>{if(p!=="idle"||b)return;let O=++j.current,fe=()=>z.current&&O===j.current;Q(!0),x(!1),w("pending");let be=new Promise(Me=>Me(t())),E=()=>{fe()&&(w("success"),le(Me=>Me+1))},ne=Me=>{fe()&&(w("idle"),x(!0)),n?.(Me)},ve=c===!0?{}:c||null;if(!ve)return void be.then(E,ne);let G=()=>{let Me;return(0,Il.flushSync)(()=>{E(),Me=ve.change?.()}),Me},ce=Fl(L,ve.from);m==="clear"&&(ce.under=null),Pl({...ce,colors:ve.colors,tune:ve.tune,work:be,change:G})?be.catch(ne):be.then(G,ne)},A=U?{"data-glass-in":""}:{},I=typeof oe=="string",ge=U?I?zl.duration+zl.gap*Math.max(0,Array.from(oe).length-1):_d:0,F=Math.max(ge,U?Od:0)+$d;return(0,zt.jsxs)("button",{type:k,"data-glass-host":"","data-glass-tempo":"quick","data-state":p,"aria-busy":p==="pending","aria-disabled":p!=="idle"||void 0,disabled:b,onClick:L=>D(L.currentTarget),style:{paddingRight:v.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${v.host} ${Dd[m]} ${y}`,...B,children:[(0,zt.jsx)(Ia,{material:m,tint:g,droplet:p==="idle"?"apart":"merged",pulse:ee,pulseHold:F}),(0,zt.jsx)("style",{href:"liquid-glass-letters",precedence:"default",children:Gd}),(0,zt.jsxs)("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${es}`,style:{width:J,...Wd,...Bl},children:[(0,zt.jsx)("span",{ref:X,className:"invisible absolute",children:oe}),I?(0,zt.jsx)("span",{children:Array.from(oe,(L,O)=>(0,zt.jsx)("span",{...U?{"data-glass-letter":""}:{},style:{"--glass-c":O},children:L},O))},p):(0,zt.jsx)("span",{...A,children:oe},p)]}),(0,zt.jsx)("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${es}`,style:{width:p==="idle"?v.apart-v.merged:0}}),p==="idle"&&(0,zt.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:v.cap}}),(0,zt.jsx)("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${es} ${v.drop}`,style:{...Bl,translate:p==="idle"?void 0:`${-Id}px`},children:(0,zt.jsx)("span",{className:"flex",...A,children:p==="pending"?(0,zt.jsx)(Hd,{}):p==="success"?(0,zt.jsx)(qd,{}):l??(0,zt.jsx)(Ud,{})},p)}),(0,zt.jsx)("span",{className:"sr-only",children:e}),(0,zt.jsx)("span",{role:"status",className:"sr-only",children:p==="pending"?r??"":p==="success"?a??"":S?o??"":""})]})}var Mn=require("react");var bt=require("react/jsx-runtime"),os=80,Va={speed:.6,from:.5,window:80},Ka=os*1.35/120,_l=.12,Xd=.2,Vd=.12,Kd={omega:17,zeta:.8},jd=.2,Yd=.74,Zd=.043,Qd=1.35,Jd=.8,em={omega:24,zeta:.32},tm=.78,ns=16,nm=.75,rm=1.15,am=.2,om=.6,sm="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",im=.8,lm=6,ja="inset(8px 0 round 999px)",cm=.9,um=4200,la={seconds:2,spread:2,reach:75},dm=e=>{let t=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*la.spread*e}px 100% no-repeat`;return{mask:t,WebkitMask:t}},mm=.6,fm={omega:18,zeta:1},rs={omega:40,zeta:1},pm={omega:20,zeta:1},hm={omega:30,zeta:1},Ol=.25,$l=4,gm=.75,bm=.09,Gl=.12,vm=29,wm=18.7,xm=.99,ym={omega:13.4,zeta:1},km={omega:22,zeta:.75},Sm={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},ss={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},Mm=[9.5,5.5,16,12,9.5,18.5],Em=[4.5,12.75,10.5,18.75,19.5,5.25],as=e=>{let t=Mm.map((n,r)=>+wt(n,Em[r],e).toFixed(2));return`M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`},Rm=()=>(0,bt.jsx)("svg",{...ss,strokeWidth:"2.5","data-glass-spin":"",children:(0,bt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function Ya({children:e,onConfirm:t,onConfirmError:n,pendingLabel:r,successLabel:a,errorLabel:o,threshold:s=.9,resetAfter:i=0,hint:l=!0,shimmer:c=!0,icon:m,size:d="md",fillClassName:g="bg-[#3291FF] text-white",fill:b=!0,mirror:y=!1,disabled:k=!1,className:B=""}){let v=Sm[d],[p,w]=(0,Mn.useState)("idle"),[S,x]=(0,Mn.useState)(!1),[U,Q]=(0,Mn.useState)(!1),J=(0,Mn.useRef)(null),W=(0,Mn.useRef)(null),ee=(0,Mn.useRef)(null),le=(0,Mn.useRef)(!0),X=(0,Mn.useRef)(""),z=L=>{w("idle"),x(L),ee.current?.unlock()},oe=async()=>{Q(!0),x(!1),w("pending");try{await t(),le.current&&w("success")}catch(L){le.current&&z(!0),n?.(L)}},j=S?o??e:e,M=c&&!S&&!k,D=(0,Mn.useRef)({run:oe,threshold:s,hint:l,disabled:k,state:p,fill:b,mirror:y,shimmers:M});D.current={run:oe,threshold:s,hint:l,disabled:k,state:p,fill:b,mirror:y,shimmers:M},(0,Mn.useEffect)(()=>(le.current=!0,()=>{le.current=!1}),[]),(0,Mn.useEffect)(()=>ee.current?.wake(),[p,M]),(0,Mn.useEffect)(()=>{if(p!=="success"||!i)return;let L=setTimeout(()=>z(!1),i);return()=>clearTimeout(L)},[p,i]),(0,Mn.useEffect)(()=>{let L=J.current,O=W.current,fe=O?.getContext("2d");if(!L||!O||!fe)return;let be=re=>L.querySelector(`[data-glass-slide="${re}"]`),E=be("track"),ne=be("bed"),ve=be("label"),G=be("fill"),ce=be("copy"),Me=be("status"),_e=be("thumb"),tt=be("disc"),H=be("done"),Xt=be("mark"),xt=be("glyph"),Jt=be("spinner"),Oe=be("check");if(!E||!ne||!ve||!G||!ce||!Me||!_e||!tt||!H||!Xt||!Jt||!Oe)return;let We=Xt.querySelector('[data-glass-slide="ink"]'),Xe=Oe.querySelector("path"),Ye=sr(),Rt=window.matchMedia("(prefers-reduced-motion: reduce)"),Vt=0,at=0,Ue=0,yt=0,nt=1,mt=[1,1,1],P=[.2,.57,1],me=[1,1,1],we="none",vt=D.current.state!=="idle",Ct=vt,tn=!1,$t=0,Ln=0,En=-1,$=[],Le=0,he=0,He=!1,Ge=!1,ot="",ye={x:0,v:0},Ne={x:0,v:0},ke=1,ht=1,Bt=0,Rn={x:0,v:0},mn=8,Ie=8,Kt=!1,Lt="",Tt=!1,Ht=!1,It={x:0,v:0},jt={x:vt?1:0,v:0},bn={x:0,v:0},fn={x:0,v:0},nn={x:0,v:0},Pn={x:0,v:0},an={x:0,v:0},Dn={x:0,v:0},on=D.current.state==="success",sn="",Xn=!1,Je=!1,Dt=[],tr=()=>{let re=be("band"),q=re?.firstElementChild,de=!!re&&!!q&&D.current.shimmers&&_.visible&&!Xn&&!Rt.matches;if(de===Je||(Je=de,Dt.forEach(pe=>pe.cancel()),Dt=[],!de||!re||!q))return;let Pe=`translateX(${la.reach}%)`,Ve=`translateX(${-la.reach}%)`,et={duration:la.seconds*1e3,iterations:1/0};Dt=[re.animate({transform:[Ve,Pe]},et),q.animate({transform:[Pe,Ve]},et)]},_n=null,nr=null,Vn="",Kn=()=>{Vn=""},rr=(re,q)=>{let de=Je?be("band"):null,Pe=de?.firstElementChild;if(!de||!Pe)return;let Ve=Pe.getBoundingClientRect(),et=de.getBoundingClientRect(),pe=Math.ceil(Ve.width),ut=Math.ceil(Ve.height),$e=(_n??=document.createElement("canvas")).getContext("2d"),xe=(nr??=document.createElement("canvas")).getContext("2d");if(!$e||!xe||!pe||!ut)return;let Ke=Math.min(2,window.devicePixelRatio||1);_n.width=Math.ceil(pe*Ke),_n.height=Math.ceil(ut*Ke);let Ae=getComputedStyle(Pe),qe=`${pe}|${ut}|${Ke}|${Pe.textContent}|${Ae.color}|${Ae.font}|${Ae.letterSpacing}|${Ae.textTransform}|${Ae.direction}|${document.documentElement.lang}`;qe!==Vn&&(Vn=qe,nr.width=_n.width,nr.height=_n.height,xe.setTransform(Ke,0,0,Ke,0,0),Zn(xe,Pe,{origin:Ve})),$e.drawImage(nr,0,0),$e.setTransform(Ke,0,0,Ke,0,0);let it=et.left+et.width/2-Ve.left,je=la.spread*(Pe.textContent??"").length,st=$e.createLinearGradient(it-je,0,it+je,0);if(st.addColorStop(0,"rgba(0,0,0,0)"),st.addColorStop(.5,"#000"),st.addColorStop(1,"rgba(0,0,0,0)"),$e.globalCompositeOperation="destination-in",$e.fillStyle=st,$e.fillRect(0,0,pe,ut),re.save(),Lt!=="hidden"){let vn=G.getBoundingClientRect().right-q.left;re.beginPath(),re.rect(vn,-1e4,2e4,2e4),re.clip()}re.globalAlpha=Number(ve.style.opacity||1),re.drawImage(_n,Ve.left-q.left,Ve.top-q.top,pe,ut),re.restore()},u=()=>{if(Vt=L.offsetWidth,at=L.offsetHeight,Ue=_e.offsetWidth,yt=(at-Ue)/2,nt=Math.max(1,Vt-at),mn=Math.max(0,-ne.offsetTop),Ie=Math.max(0,yt-G.offsetTop),L.style.setProperty("--glass-slide-ink",getComputedStyle(G).color),ce.style.width=`${Vt-at}px`,Ct&&we==="none"&&(ye.x=Ne.x=nt),Ye){let re=Ye.resolveColor(getComputedStyle(tt).backgroundColor);mt=[re[0],re[1],re[2]];let q=Ye.resolveColor(getComputedStyle(H).backgroundColor);P=[q[0],q[1],q[2]];let de=Ye.resolveColor(hr(L.parentElement));me=[de[0],de[1],de[2]]}},f=()=>{let re=te(ye.x/nt),q=te(jt.x),de=q*nt,Pe=Ue/2,Ve=we==="drag"?0:Math.max(0,-ye.x),et=Math.min(am,rm*Ve/Ue),pe=Math.max(ye.x,-(yt+Pe*et));Bt=pe;let ut=Math.min(0,Bt+Pe*et),$e=Math.max(0,Ne.x-de-ut),xe=Math.max(0,Bt-de-ut),Ke=xe-$e,Ae=12*re,qe=te(Math.abs(ye.v)/(22*Ue)),it=Math.min(ns,nm*Math.min(yt,Math.max(0,-pe))),je=Math.min(ns,tm*Math.max(0,pe-nt));ke=(1+Xd*qe)*(1-et)*(1+Gl*an.x),ht=(1-Vd*qe)*(1+om*et)*(1+Gl*Dn.x),tt.style.scale=Math.abs(ke-1)>.004||Math.abs(ht-1)>.004?`${ke.toFixed(3)} ${ht.toFixed(3)}`:"";let st=String(+((1-.7*re)*(1-Bn(0,1/3,q))).toFixed(3)),vn=Math.max(0,Rn.x)*Zd*at*(1+Jd*qe),wn=Qd*Ue/2;_e.style.translate=`${Bt.toFixed(2)}px`,E.style.left=`${(de-it).toFixed(2)}px`,E.style.right=`${(-je).toFixed(2)}px`,G.style.translate=`${(de+ut).toFixed(2)}px`,G.style.width=`${(Math.max($e,xe)+Ue).toFixed(2)}px`;let Cn=vn*im;if(Ke>.5||Cn>.02){let gt=$e+Pe,zn=xe+Pe,Nt=Yn=>Cn*Math.exp(-(((Yn-zn)/wn)**2)),ie=Math.max(1,Math.round((gt-Pe)/6)),Mt="",ft="";for(let Yn=0;Yn<=ie;Yn++){let cr=Pe+(gt-Pe)*Yn/ie,Gr=Nt(cr);Mt+=`L${cr.toFixed(1)} ${(Ie-Gr).toFixed(2)}`,ft=`L${cr.toFixed(1)} ${(Ie+Ue+Gr).toFixed(2)}${ft}`}let dt=gt,An="",Zt="";if(Ke>.5){let Yn=Math.min(jd*Ke,Yd*Pe),cr=(gt+Ke/2).toFixed(1),Gr=(Ie+Yn).toFixed(2),hs=(Ie+Ue-Yn).toFixed(2);An=`C${cr} ${Gr} ${cr} ${Gr} ${zn.toFixed(1)} ${(Ie-Nt(zn)).toFixed(2)}`,Zt=`C${cr} ${hs} ${cr} ${hs} ${gt.toFixed(1)} ${(Ie+Ue+Nt(gt)).toFixed(2)}`,dt=zn}let xn=Nt(Pe),Mr=Nt(dt),$r=Yn=>`A${Pe} ${(Pe+Yn).toFixed(2)} 0 0 1 `;G.style.clipPath=`path('M${Pe} ${(Ie-xn).toFixed(2)}${Mt}${An}${$r(Mr)}${dt.toFixed(1)} ${(Ie+Ue+Mr).toFixed(2)}${Zt}${ft}${$r(xn)}${Pe} ${(Ie-xn).toFixed(2)}Z')`,Kt=!0}else Kt&&(G.style.clipPath=ja,Kt=!1);let On=Math.max($e,xe)-.5,jn=D.current.fill?wt(Ge?te(It.x):0,1,te(On/lm)):0,rn=jn<.01?"hidden":jn>.99?"":String(+jn.toFixed(3));rn!==Lt&&(Lt=rn,G.style.visibility=rn==="hidden"?"hidden":"",G.style.opacity=rn==="hidden"?"":rn);let lt=Vt-de+it+je;if(vn>.02&&lt-at>1){let gt=at/2,zn=yt+Bt+Ue/2-de+it,Nt=xn=>vn*Math.exp(-(((xn-zn)/wn)**2)),ie=Math.max(2,Math.round((lt-at)/6)),Mt="",ft="";for(let xn=0;xn<=ie;xn++){let Mr=gt+(lt-at)*xn/ie,$r=Nt(Mr);Mt+=`L${Mr.toFixed(1)} ${(mn-$r).toFixed(2)}`,ft=`L${Mr.toFixed(1)} ${(mn+at+$r).toFixed(2)}${ft}`}let dt=Nt(gt),An=Nt(lt-gt),Zt=xn=>`A${gt} ${(gt+xn).toFixed(2)} 0 0 1 `;ne.style.clipPath=`path('M${gt} ${(mn-dt).toFixed(2)}${Mt}${Zt(An)}${(lt-gt).toFixed(1)} ${(mn+at+An).toFixed(2)}${ft}${Zt(dt)}${gt} ${(mn-dt).toFixed(2)}Z')`,Ht=!0}else Ht&&(ne.style.clipPath=ja,Ht=!1);ve.style.translate=`${Ae.toFixed(2)}px`,ve.style.opacity=st,Xn=+st<.01,ce.style.translate=`${(Ae-de-ut).toFixed(2)}px`,ce.style.opacity=st,Me.style.opacity=String(+Bn(.5,1,q).toFixed(3));let Tn=+te(bn.x).toFixed(3),Nn=+te(fn.x).toFixed(3),Fn=+te(nn.x).toFixed(3),pn=+te(Pn.x).toFixed(3),Yt=`${Tn} ${Nn} ${Fn} ${pn} ${Ge}`;if(Yt!==sn){if(sn=Yt,H.style.opacity=Ge?"0":String(+Math.sqrt(Nn).toFixed(3)),ne.style.opacity=Nn>0?String(+(1-Nn).toFixed(3)):"",tt.style.opacity=Nn>0&&!Ge?String(+(1-Nn).toFixed(3)):"",Xt.style.opacity=String(+((1-Tn)*(1-pn)).toFixed(3)),Jt.style.opacity=String(Tn),Oe.style.opacity=String(+((1-Tn)*pn).toFixed(3)),We&&Xe){let gt=as(Fn);We.setAttribute("d",gt),Xe.setAttribute("d",gt)}else if(xt){let gt=pn>0&&pn<1;xt.style.scale=gt?String(+wt(1,Ol,pn).toFixed(3)):"",xt.style.filter=gt?`blur(${+($l*pn).toFixed(2)}px)`:"",Oe.style.scale=gt?String(+wt(Ol,1,pn).toFixed(3)):"",Oe.style.filter=gt?`blur(${+($l*(1-pn)).toFixed(2)}px)`:""}}let Ot=String(Math.round(re*100));Ot!==ot&&L.setAttribute("aria-valuenow",ot=Ot)},T=()=>{Ge&&(Ge=!1,It.x=It.v=0,delete L.dataset.glassMoving,delete L.dataset.glassTraveling,_.dirty=!0)},R=()=>{Ge||!Ye||!_.visible||Rt.matches||(u(),Ge=!0)},h=()=>{vt=!0,we="none",L.style.cursor=""},C=(re,q)=>{let de=vt?nt:0;we==="drag"?de=$t<0?yt*$t/(Ue/2-$t):Math.min($t,nt):we==="keys"?de=he*nt:we==="hold"&&(Le=q?1:Math.min(1,Le+re/cm),de=Le*nt,Le>=1&&h());let Pe=!1;if(q)ye.x=Ne.x=de,ye.v=Ne.v=Rn.x=Rn.v=0,T();else{let je=we==="drag"||we==="hold";we!=="none"&&(Tt=!1);let st=Ut(ye,de,je?hn.drag:Tt?km:hn.slide,re);st||(Tt=!1);let vn=Ge&&(je||Math.abs(ye.x-de)>Ue*.06),wn=Ge&&Ut(It,vn?1:0,hn.press,re);if(Ge){let jn=vt&&we==="none"&&!D.current.fill&&It.x>.5;!vn&&!jn?delete L.dataset.glassTraveling:"glassMoving"in L.dataset&&(L.dataset.glassTraveling="")}let Cn=Ut(Ne,ye.x,Kd,re),On=Ut(Rn,je?1:0,em,re);Pe=st||wn||Cn||On}vt&&!Ct&&!tn&&Math.abs(ye.x-nt)<=Ue*.06&&(Ct=!0,He=!0,D.current.run());let Ve=Ct?1:0,et=!1;q?(jt.x=Ve,jt.v=0):et=Ut(jt,Ve,ym,re);let pe=!1;tn&&jt.x<=bm&&(tn=vt=!1,pe=Tt=!0);let ut=D.current.state,$e=ut==="success"&&we==="none"&&jt.x>xm;$e&&!on&&!q&&(an.v+=vm,Dn.v+=wm,Ye?.light(_,{on:tt,press:!0,brief:!0})),on=$e;let xe=ut==="pending"&&jt.x>mm?1:0,Ke=$e||ut!=="success"&&fn.x>.5&&jt.x>gm?1:0,Ae=$e?1:0,qe=!1;if(q)bn.x=xe,fn.x=Pn.x=Ke,nn.x=Ae,an.x=Dn.x=0,bn.v=fn.v=nn.v=Pn.v=an.v=Dn.v=0;else{let je=Ut(bn,xe,xe?fm:rs,re),st=Ut(fn,Ke,rs,re),vn=Ut(nn,Ae,pm,re),wn=Ut(Pn,Ke,We?rs:hm,re),Cn=Ut(an,0,hn.hoverX,re),On=Ut(Dn,0,hn.hoverY,re);qe=je||st||vn||wn||Cn||On}f(),tr();let it=Je&&Ge&&It.x>.05;return Pe||et||qe||pe||it||we==="hold"&&!q},N=0,Y=0,K=re=>{N=0;let q=Y?Math.min((re-Y)/1e3,1/30):1/60;Y=re,C(q,Rt.matches)?N=requestAnimationFrame(K):Y=0},se=()=>{Ye?Ye.wake():N||(N=requestAnimationFrame(K))},_={canvas:O,ctx:fe,dirty:!1,visible:!1,step:C,lens:re=>{if(!Ge||!Ye)return null;re&&(u(),Kn());let q=te(It.x,-.12,1.15),de=te(It.x),Pe=1-de,Ve=D.current.state!=="idle"?72:0,et=Math.round(Ue*.75+12)+ns+Ve,pe=Math.round(Ue*.3+6)+Ve,ut=Math.round(Ue*1.1+8)+Ve,$e=L.getBoundingClientRect(),xe=yt+Bt+Ue/2,Ke=Ye;return{left:-et,top:-pe,width:Vt+2*et,height:at+pe+ut,unit:Ue/os,cx:et+xe,cy:pe+at/2,hx:Ue/2*(1+_l*q)*ke,hy:Ue/2*(1+_l*q)*ht,radius:999,bodyX:0,bevel:wt(os*.42,62*Ka,de),shadow:.12*wt(.55,1,de),shadowSoftness:34*Ka*wt(.6,1,de),shadowOffset:22*Ka*wt(.5,1,de),strength:1,color:or(mt,P,te(fn.x)),surface:me,edgeClear:0,refraction:{paint:Ae=>{Ae.translate(et,pe),Zn(Ae,L,{origin:$e,skip:qe=>qe===O||qe===_e||qe.dataset.glassSlide==="band",onStale:()=>{_.dirty=!0,Ke.wake()}}),rr(Ae,$e)},refract:wt(6,37,de)*Ka*wt(.06,1,de),magnify:.12*de,dispersion:.12*de,blurCenter:wt(.35,4,Pe),blurEdge:wt(2.2,4,Pe),frost:Pe,part:!0},cursorLight:!0,pointerLight:!0,reflection:D.current.mirror?{height:Ue,paint:(Ae,qe)=>{Pa(Ae,document.body,{left:$e.left-et,top:$e.top-pe,width:Vt+2*et,height:at+pe+ut},qe,{skip:it=>it===O||it===_e||it.hasAttribute("data-glass-skip"),onStale:()=>{_.dirty=!0,Ke.wake()}})}}:void 0,screenX:$e.left+xe,screenY:$e.top+at/2}},drawn:()=>{!Ge||"glassMoving"in L.dataset||(L.dataset.glassMoving="",(we!=="none"||It.x>.05)&&(L.dataset.glassTraveling=""))},lost:()=>{Ye=null,T(),se()}},Fe=()=>!vt&&!D.current.disabled&&D.current.state==="idle",Te=re=>re.clientX-L.getBoundingClientRect().left,ue=re=>{if(we!=="drag"||re.pointerId!==En)return;$t=Te(re)-Ln;let q=re.timeStamp;for($.push({x:$t,t:q});$.length>2&&q-$[0].t>Va.window;)$.shift();$t>=nt&&h(),se()},Ze=re=>{if(we!=="drag"||re.pointerId!==En)return;En=-1,L.style.cursor="";let q=te($t,0,nt)/nt,de=$[0],Pe=de&&re.timeStamp-de.t>0&&re.timeStamp-de.t<=Va.window*2?($t-de.x)/(re.timeStamp-de.t):0;$=[],re.type==="pointerup"&&(q>=D.current.threshold||q>=Va.from&&Pe>=Va.speed)?h():we="none",se()},Pt=re=>{if(re.button!==0||we==="drag"||!Fe())return;let q=Te(re),de=yt+ye.x;if(!(q<de-10||q>de+Ue+10)){He=!0,we="drag",En=re.pointerId,Ln=q-ye.x,$t=ye.x,$=[{x:ye.x,t:re.timeStamp}];try{L.setPointerCapture(re.pointerId)}catch{}L.style.cursor="grabbing",R(),se()}},Ee=re=>{if(!Fe())return;let q=re.key,de=q==="ArrowRight"||q==="ArrowUp"?.1:q==="ArrowLeft"||q==="ArrowDown"?-.1:q==="PageUp"?.25:q==="PageDown"?-.25:0,Pe=q===" "||q==="Enter";!de&&!Pe&&q!=="Home"&&q!=="End"||(re.preventDefault(),!(we==="drag"||Pe&&re.repeat)&&(He=!0,Pe?(we="hold",Le=te(ye.x/nt)):(he=q==="Home"?0:q==="End"?1:te((we==="keys"?he:0)+de),we="keys",he>=.999?h():he<=.001&&(we="none")),R(),se()))},Gt=()=>{we!=="hold"&&we!=="keys"||(we="none",se())},Wt=re=>{we==="hold"&&(re.key===" "||re.key==="Enter")&&Gt()};ee.current={unlock:()=>{vt&&(Ct=!1,tn=!0,we="none",se())},wake:()=>{tr(),se()}},L.addEventListener("pointerdown",Pt),L.addEventListener("pointermove",ue),L.addEventListener("pointerup",Ze),L.addEventListener("pointercancel",Ze),L.addEventListener("keydown",Ee),L.addEventListener("keyup",Wt),L.addEventListener("blur",Gt);let Ft=new IntersectionObserver(([re])=>{_.visible=re.isIntersecting,_.visible&&(R(),_.dirty=!0,se()),tr()});Ft.observe(L);let _t=new ResizeObserver(()=>{u(),f(),Ge&&(_.dirty=!0),se()});_t.observe(L),document.fonts?.addEventListener("loadingdone",Kn);let Qe=setInterval(()=>{He||!D.current.hint||!Fe()||we!=="none"||!_.visible||Rt.matches||document.hidden||(ye.v=8*Ue,se())},um);return u(),f(),Ye?.add(_),()=>{Ye?.remove(_),cancelAnimationFrame(N),clearInterval(Qe),Dt.forEach(re=>re.cancel()),fe.clearRect(0,0,O.width,O.height),Ft.disconnect(),_t.disconnect(),document.fonts?.removeEventListener("loadingdone",Kn),L.removeEventListener("pointerdown",Pt),L.removeEventListener("pointermove",ue),L.removeEventListener("pointerup",Ze),L.removeEventListener("pointercancel",Ze),L.removeEventListener("keydown",Ee),L.removeEventListener("keyup",Wt),L.removeEventListener("blur",Gt),L.style.cursor="",delete L.dataset.glassMoving,delete L.dataset.glassTraveling,L.style.removeProperty("--glass-slide-ink"),ee.current=null}},[]);let A=U?{"data-glass-in":""}:{},I=p==="pending"?r??"":p==="success"?a??"":"";I&&(X.current=I);let ge="absolute flex items-center justify-center overflow-hidden px-2",F="absolute inset-0 flex items-center justify-center opacity-0";return(0,bt.jsxs)("div",{ref:J,role:"slider",tabIndex:k?-1:0,"aria-label":e,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":p==="idle"?0:100,"aria-valuetext":I||void 0,"aria-busy":p==="pending","aria-disabled":k||p!=="idle"||void 0,"data-glass-host":"","data-state":p,"data-disabled":k?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${v.host} ${B}`,children:[(0,bt.jsx)(Vo,{}),(0,bt.jsx)("canvas",{ref:W,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,bt.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[(0,bt.jsx)("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:ja}}),(0,bt.jsx)("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${g}`}),(0,bt.jsx)("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:(0,bt.jsx)("span",{...A,children:X.current},X.current)})]}),(0,bt.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${ge} inset-y-0 right-0 ${v.label} ${S?"text-red-600 dark:text-red-400":""}`,children:M?(0,bt.jsxs)("span",{className:"relative",children:[(0,bt.jsx)("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:j}),(0,bt.jsx)("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:dm(j.length),children:(0,bt.jsx)("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:j})})]}):j}),(0,bt.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${v.fill} ${g}`,style:{clipPath:ja},children:(0,bt.jsx)("span",{"data-glass-slide":"copy",className:`${ge} top-1 ${v.copy}`,children:j})}),(0,bt.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${b?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${v.thumb}`,children:[(0,bt.jsx)("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),(0,bt.jsx)("span",{"data-glass-slide":"mark",className:`relative flex ${y?sm:""}`,children:(0,bt.jsx)("span",{"data-glass-slide":"glyph",className:"flex",children:m??(0,bt.jsx)("svg",{...ss,strokeWidth:"2.25",children:(0,bt.jsx)("path",{"data-glass-slide":"ink",d:as(0)})})})}),(0,bt.jsx)("span",{"data-glass-slide":"spinner",className:F,children:(0,bt.jsx)(Rm,{})}),(0,bt.jsx)("span",{"data-glass-slide":"check",className:`${F} text-[color:var(--glass-slide-ink)]`,children:(0,bt.jsx)("svg",{...ss,strokeWidth:m?2.5:2.25,children:(0,bt.jsx)("path",{d:as(1)})})})]}),(0,bt.jsx)("span",{role:"status",className:"sr-only",children:I||(S?o??"":"")})]})}var ze=require("react/jsx-runtime");function Cm(e){if(e==null)return"\u672A\u77E5\u64CD\u4F5C";let t=e.kind==="shell"?e.command:e.kind==="fileAccess"?e.path:e.kind==="network"?[e.host,e.port].filter(n=>n!==void 0).join(":"):e.target??e.toolName??e.path??"";return String(t??e.kind??"")}function Za({approval:e}){let[t,n]=(0,er.useState)(""),[r,a]=(0,er.useState)(""),[o,s]=(0,er.useState)(""),i=Array.isArray(e.choices)?e.choices:[],l=i.some(m=>m.acceptsFeedback===!0),c=m=>(n(m.choiceId),a(""),St(Et+"/approval",{approvalId:e.approvalId,choiceId:m.choiceId,requirementId:e.requirementId,feedback:m.acceptsFeedback===!0&&o!==""?o:void 0}).catch(d=>a(d instanceof Error?d.message:String(d))).finally(()=>n("")));return(0,ze.jsxs)("div",{className:"mc-card",children:[(0,ze.jsx)("div",{className:"mc-card-title",children:`\u9700\u8981\u4F60\u6279\u51C6\uFF1A${String(e.toolName??"")}`}),(0,ze.jsx)("div",{className:"mc-card-body",children:Cm(e.subject)}),l?(0,ze.jsx)("input",{className:"mc-input","aria-label":"\u62D2\u7EDD\u8BF4\u660E\uFF08\u53EF\u9009\uFF09",placeholder:"\u53EF\u9009\uFF1A\u62D2\u7EDD\u65F6\u7ED9 Muse \u7684\u8BF4\u660E",value:o,onChange:m=>s(m.target.value)}):null,(0,ze.jsx)("div",{className:"mc-card-actions",children:i.map(m=>{let d=String(m.decision??"").startsWith("denied");return(0,ze.jsx)(vr,{size:"sm",material:"tinted",className:d?"bg-rose-600 text-white":"bg-blue-600 text-white",disabled:t!=="",onClick:()=>c(m),children:t===m.choiceId?"\u63D0\u4EA4\u4E2D\u2026":String(m.label??m.decision)},m.choiceId)})}),r===""?null:(0,ze.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function Qa({question:e}){let[t,n]=(0,er.useState)(!1),[r,a]=(0,er.useState)(""),[o,s]=(0,er.useState)({}),i=Array.isArray(e.questions)?e.questions:[],l=(v,p)=>s(w=>({...w,[v]:p})),c=v=>v?.selection?.mode==="multiple"&&(v.options??[]).length>0,m=v=>{let p=v?.selection?.minSelections;return typeof p=="number"&&p>=0?p:1},d=v=>{let p=v?.selection?.maxSelections;return typeof p=="number"&&p>0?p:void 0},g=v=>{let p=o[v.id];return p===void 0?!1:p.kind==="multiple"?p.labels.length>=m(v):p.kind==="text"?p.value.trim()!=="":typeof p.label=="string"&&p.label!==""},b=i.length>0&&i.every(g),y=(v,p)=>{if(t)return;if(!c(v)){l(v.id,{kind:"single",label:p.label});return}let w=o[v.id]?.kind==="multiple"?o[v.id].labels:[],S=w.includes(p.label),x=S?w.filter(Q=>Q!==p.label):[...w,p.label],U=d(v);!S&&U!==void 0&&x.length>U||l(v.id,{kind:"multiple",labels:x})},k=(v,p)=>{let w=o[v.id];return w===void 0?!1:w.kind==="multiple"?w.labels.includes(p.label):w.kind==="single"&&w.label===p.label},B=()=>{if(t||!b)return Promise.resolve();let v=i.map(p=>{let w=o[p.id];return w.kind==="multiple"?{questionId:p.id,selectedLabels:w.labels}:w.kind==="text"?{questionId:p.id,freeText:w.value.trim()}:{questionId:p.id,selectedLabel:w.label}});return n(!0),a(""),St(Et+"/answer",{userInputId:e.userInputId,answers:v}).catch(p=>{throw a(p instanceof Error?p.message:String(p)),p}).finally(()=>n(!1))};return(0,ze.jsxs)("div",{className:"mc-card","data-kind":"question",children:[(0,ze.jsx)("div",{className:"mc-card-title",children:i.length>1?`Muse \u5728\u95EE\u4F60\uFF08${i.length} \u4E2A\u95EE\u9898\uFF09`:"Muse \u5728\u95EE\u4F60"}),i.map(v=>{let p=c(v),w=d(v),S=(v.options??[]).length===0?"":p?`\u53EF\u591A\u9009${w===void 0?"":`\uFF08\u6700\u591A ${w} \u9879\uFF09`}`:"\u5355\u9009";return(0,ze.jsxs)("div",{className:"mc-card",children:[(0,ze.jsx)("div",{className:"mc-card-body",children:`${v.header??""} ${v.question??""}`.trim()}),S===""?null:(0,ze.jsx)("div",{className:"mc-who",children:S}),(v.options??[]).length>0?(0,ze.jsx)("div",{className:"mc-card-actions",children:(v.options??[]).map(x=>(0,ze.jsx)(vr,{size:"sm","aria-pressed":k(v,x),...k(v,x)?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:t,onClick:()=>y(v,x),children:String(x.label)},x.label))}):(0,ze.jsx)("input",{className:"mc-input","aria-label":v.question??"\u56DE\u7B54",placeholder:"\u8F93\u5165\u56DE\u7B54",value:o[v.id]?.kind==="text"?o[v.id].value:"",onChange:x=>l(v.id,{kind:"text",value:x.target.value}),onKeyDown:x=>{x.key!=="Enter"||x.nativeEvent?.isComposing||(x.preventDefault(),B().catch(()=>{}))}})]},v.id)}),(0,ze.jsxs)("div",{className:"mc-card-actions",children:[(0,ze.jsx)(Dl,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:t||!b,pendingLabel:"\u63D0\u4EA4\u4E2D",successLabel:"\u5DF2\u63D0\u4EA4",resetAfter:1400,onAction:()=>B(),onActionError:v=>a(v instanceof Error?v.message:String(v)),children:"\u63D0\u4EA4\u56DE\u7B54"}),b||i.length===0?null:(0,ze.jsx)("span",{className:"mc-hint",children:"\u6BCF\u4E2A\u95EE\u9898\u90FD\u9009\u597D\u540E\u518D\u4E00\u8D77\u63D0\u4EA4"})]}),r===""?null:(0,ze.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function Tm({probe:e}){if(e==null)return null;if(e.phase==="running")return(0,ze.jsx)("div",{className:"mc-warn-body",children:"\u6B63\u5728\u8FD0\u884C muse sandbox windows check\uFF08\u53EA\u8BFB\uFF0C\u6700\u957F 20 \u79D2\uFF09\u2026"});if(e.phase==="error")return(0,ze.jsx)("div",{className:"mc-error",role:"alert",children:e.message});let t=e.exitCode===null||e.exitCode===void 0?"\u547D\u4EE4\u5DF2\u7ED3\u675F\uFF08\u672A\u62A5\u544A\u9000\u51FA\u7801\uFF09":`\u9000\u51FA\u7801 ${e.exitCode}`,n=e.stdout===""&&e.stderr==="";return(0,ze.jsxs)("div",{className:"mc-warn-body",children:[(0,ze.jsx)("div",{className:"mc-probe-meta",children:`${t}${typeof e.durationMs=="number"?` \xB7 ${e.durationMs} ms`:""}`}),e.stdout===""?null:(0,ze.jsx)("pre",{className:"mc-probe-out",children:e.stdout}),e.stderr===""?null:(0,ze.jsx)("pre",{className:"mc-probe-err",children:e.stderr}),n?(0,ze.jsx)("div",{children:"\uFF08\u547D\u4EE4\u6CA1\u6709\u8F93\u51FA\uFF09"}):null]})}var Wl={userNamespacesDenied:"\u7CFB\u7EDF\u7981\u6B62\u4E86\u975E\u7279\u6743\u7528\u6237\u547D\u540D\u7A7A\u95F4\uFF0CLinux \u6C99\u7BB1\u4F9D\u8D56\u5B83\u3002\u8BF7\u8BA9\u7BA1\u7406\u5458\u653E\u5F00\u6B64\u9650\u5236\u540E\u91CD\u542F Muse\u3002",bubblewrapUnavailable:"\u6CA1\u6709\u627E\u5230\u53EF\u7528\u7684 bubblewrap\u3002\u8BF7\u7528\u7CFB\u7EDF\u5305\u7BA1\u7406\u5668\u5B89\u88C5 bubblewrap \u540E\u91CD\u542F Muse\u3002",setupRequired:"\u6C99\u7BB1\u5C1A\u672A\u5B8C\u6210\u521D\u59CB\u5316\u3002\u8BF7\u6309 Muse \u7684\u63D0\u793A\u5B8C\u6210\u8BBE\u7F6E\u540E\u91CD\u542F Muse\u3002"};function Ja(){let e=gr(),[t,n]=(0,er.useState)(!1),[r,a]=(0,er.useState)(""),[o,s]=(0,er.useState)(null),i=e.host,l=async b=>{n(!0),a("");try{return await St(Et+"/options",{disableSandbox:b}),{ok:!0}}catch(y){return a(y instanceof Error?y.message:String(y)),{ok:!1,error:y}}finally{n(!1)}},c=()=>{o!==null&&o.phase==="running"||(s({phase:"running"}),St(Et+"/sandbox-check",{}).then(b=>s({phase:"done",stdout:String(b?.stdout??""),stderr:String(b?.stderr??""),exitCode:typeof b?.exitCode=="number"?b.exitCode:null,durationMs:typeof b?.durationMs=="number"?b.durationMs:void 0,passed:b?.passed===!0})).catch(b=>s({phase:"error",message:b instanceof Error?b.message:String(b)})))};if(i==null)return null;if(e.disableSandbox===!0)return(0,ze.jsxs)("div",{className:"mc-warn","data-tone":"danger",children:[(0,ze.jsx)("div",{className:"mc-warn-title",children:"\u65E0\u6C99\u7BB1\u6A21\u5F0F\u5DF2\u5F00\u542F"}),(0,ze.jsx)("div",{className:"mc-warn-body",children:"Muse \u7684\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u9010\u6761\u8BF7\u6C42\u5BA1\u6279\u3002\u53EA\u5728\u4F60\u4FE1\u4EFB\u5F53\u524D\u4EFB\u52A1\u65F6\u4FDD\u6301\u5F00\u542F\u3002"}),(0,ze.jsx)("div",{className:"mc-warn-actions",children:(0,ze.jsx)(vr,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:t,onClick:()=>l(!1),children:t?"\u5207\u6362\u4E2D\u2026":"\u5173\u95ED\u65E0\u6C99\u7BB1\u6A21\u5F0F"})}),r===""?null:(0,ze.jsx)("div",{className:"mc-error",role:"alert",children:r})]});if(i.sandbox==="available")return null;let m=i.sandboxReason===null||i.sandboxReason===void 0?"":` (${i.sandboxReason})`,d=o!==null&&o.phase==="running",g=String(i.platformFamily??"").includes("win");return(0,ze.jsxs)("div",{className:"mc-warn",children:[(0,ze.jsx)("div",{className:"mc-warn-title",children:"Muse \u65E0\u6CD5\u5728\u672C\u673A\u542F\u7528\u6C99\u7BB1"}),(0,ze.jsx)("div",{className:"mc-warn-body",children:`sandboxAvailability = ${String(i.sandbox??"unavailable")}${m}\uFF1AMuse \u7684 shell \u5DE5\u5177\u4F1A\u76F4\u63A5\u5931\u8D25\u3002`}),Wl[i.sandboxReason]?(0,ze.jsx)("div",{className:"mc-warn-body",children:Wl[i.sandboxReason]}):null,(0,ze.jsxs)("div",{className:"mc-warn-body",children:["\u300C\u68C0\u6D4B\u6C99\u7BB1\u300D\u4F1A\u8FD0\u884C\u53EA\u8BFB\u7684 ",(0,ze.jsx)("code",{children:"muse sandbox windows check"})," \u5E76\u539F\u6837\u663E\u793A\u8F93\u51FA",g?(0,ze.jsxs)(ze.Fragment,{children:["\uFF1B\u4FEE\u590D\u5B89\u88C5\u4EA7\u7269\u8BF7\u8FD0\u884C ",(0,ze.jsx)("code",{children:"muse sandbox windows setup"}),"\u3002"]}):(0,ze.jsx)(ze.Fragment,{children:"\uFF08Windows \u6C99\u7BB1\u68C0\u67E5\u547D\u4EE4\uFF0C\u975E Windows \u5E73\u53F0\u4F1A\u5982\u5B9E\u62A5\u544A\u4E0D\u9700\u8981 Windows\uFF09\u3002"})]}),(0,ze.jsx)("div",{className:"mc-warn-body",children:"\u6CE8\u610F\uFF1Acheck \u6821\u9A8C\u7684\u662F\u5B89\u88C5\u4EA7\u7269\uFF08backend / runner_trusted / sandbox_users_ready / wfp_ready \u7B49\uFF09\uFF1B serve \u5728 initialize \u65F6\u4F1A\u6309\u8FD0\u884C\u65F6\u5224\u5B9A\u53E6\u7B97\u4E00\u6B21 sandboxAvailability\uFF0C\u4E8C\u8005\u53EF\u80FD\u4E0D\u4E00\u81F4\u2014\u2014check \u5168\u7EFF\u4E5F\u4E0D\u7B49\u4E8E serve \u53EF\u7528\u3002"}),(0,ze.jsx)(Tm,{probe:o}),(0,ze.jsx)("div",{className:"mc-warn-actions",children:(0,ze.jsx)(vr,{size:"sm",disabled:d,onClick:()=>c(),children:d?"\u68C0\u6D4B\u4E2D\u2026":"\u68C0\u6D4B\u6C99\u7BB1"})}),(0,ze.jsx)("div",{className:"mc-warn-body",children:"\u5F00\u542F\u540E\u6CA1\u6709\u6C99\u7BB1\uFF0C\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\u4E14\u4E0D\u9010\u6761\u5BA1\u6279\u3002\u4E0B\u9762\u6ED1\u52A8\u786E\u8BA4\u624D\u4F1A\u5F00\u542F\uFF1A"}),(0,ze.jsx)(Ya,{size:"sm",pendingLabel:"\u5F00\u542F\u4E2D",successLabel:"\u5DF2\u5F00\u542F",errorLabel:"\u5F00\u542F\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>l(!0).then(b=>{if(!b.ok)throw b.error}),onConfirmError:b=>a(b instanceof Error?b.message:String(b)),children:"\u6ED1\u52A8\u5F00\u542F\u65E0\u6C99\u7BB1\u6A21\u5F0F\uFF08\u5371\u9669\uFF09"}),r===""?null:(0,ze.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}var ir=require("react");var Ul=require("react"),un=require("react/jsx-runtime"),Nm={star:"M12 2.5 14.96 8.56 21.65 9.51 16.8 14.22 17.97 20.9 12 17.74 6.03 20.9 7.2 14.22 2.35 9.51 9.04 8.56Z",history:"M3 4v5h5M3.5 9A9 9 0 1 1 3 15m9-8v5l3.5 2",resume:"M4 10a8.5 8.5 0 1 1 .9 7M3 4v6h6m2-2 5.5 4-5.5 4Z",refresh:"M20 5v5h-5M4 19v-5h5M4.2 9a8.2 8.2 0 0 1 15.4-.5M19.8 15a8.2 8.2 0 0 1-15.4.5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",pin:"m15 3 6 6-3 1-4 5 1 3-9-9 3 1 5-4 1-3ZM10 14l-7 7",edit:"M14 5l5 5m-2-8 5 5-13 13-6 1 1-6L17 2Z",trash:"M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7",download:"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",save:"M5 3h11l4 4v14H4V3h1ZM8 3v6h8V3M8 21v-8h8v8",conversation:"M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-6 4V5a1 1 0 0 1 1-1ZM8 9h8m-8 4h5",settings:"M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",folder:"M3 7V5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18",model:"m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5L3 7m9 5v10M7.5 4.5l9 5",mode:"M12 2 3.5 5.5V11c0 5 4.7 9 8.5 11 3.8-2 8.5-6 8.5-11V5.5ZM8.5 12l2.5 2.5 5-5",effort:"m14 2-11 12h8l-1 8 11-12h-8Z",key:"M15.5 15a6.5 6.5 0 1 0-6.2-4.5L2 18v4h4v-3h3v-3l1.9-1.9A6.5 6.5 0 0 0 15.5 15ZM17 7.5h.1",budget:"M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v3m4 4h-5a2 2 0 0 0 0 5h5",down:"m6 9 6 6 6-6",up:"M12 20V4m-7 7 7-7 7 7",back:"M20 12H4m7-7-7 7 7 7",insert:"M18 18 6 6m0 10V6h10",copy:"M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1",check:"m4 12 5 5L20 6",close:"M6 6l12 12M6 18 18 6",diff:"M4 4h16v16H4zM8 9h8m-4-2v4m-4 4h8",search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",test:"M8 3h8m-6 0v7L4 19q-1 2 1 2h14q2 0 1-2l-6-9V3M8 14h8",stop:"M5 5h14v14H5z",jump:"M12 4v16m-6-6 6 6 6-6",terminal:"m4 5 7 7-7 7m9-1h7",cli:"M4 5h16v14H4zM8 10l3 2-3 2m5 0h3",link:"M14 5h5v5m0-5-7 7m-2-5H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-4",send:"M4 12 20 4l-4 16-4-6-8-2Z",quote:"M7 7h4v5l-2 4H6l2-4H7zm8 0h4v5l-2 4h-3l2-4h-1z",file:"M6 3h8l4 4v14H6zM14 3v4h4"};function Se({name:e,size:t=16}){return(0,un.jsx)("svg",{"aria-hidden":!0,width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:(0,un.jsx)("path",{d:Nm[e]})})}function eo(){return(0,un.jsx)("span",{"aria-hidden":!0,className:"mc-mark",children:(0,un.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",width:"100%",height:"100%",children:[(0,un.jsx)("path",{d:"M5 18V6l7 7 7-7v12",stroke:"white",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round"}),(0,un.jsx)("circle",{cx:"19",cy:"18",r:"1.7",fill:"white"})]})})}function Hl(){let e=(0,Ul.useId)();return(0,un.jsxs)("svg",{"aria-hidden":!0,className:"mc-wave",viewBox:"0 0 320 96",fill:"none",children:[(0,un.jsx)("defs",{children:(0,un.jsxs)("linearGradient",{id:e,children:[(0,un.jsx)("stop",{stopColor:"#5266ff",stopOpacity:"0"}),(0,un.jsx)("stop",{offset:".32",stopColor:"#756aff"}),(0,un.jsx)("stop",{offset:".55",stopColor:"#3489ff"}),(0,un.jsx)("stop",{offset:".73",stopColor:"#0ebacb"}),(0,un.jsx)("stop",{offset:"1",stopColor:"#0ebacb",stopOpacity:"0"})]})}),(0,un.jsx)("g",{stroke:"url(#"+e+")",strokeWidth:".9",children:Array.from({length:26},(t,n)=>{let r=n/25;return(0,un.jsx)("path",{opacity:.38+.42*r,d:["M 0 49 C 50 49",58+r*19,69-12*r,98+r*14,28+42*r,"S",142+r*16,53-94*r,173+r*15,58-20*r,"S",230+r*10,23+65*r,254+r*12,40+11*r,"Q 288 46 320 47"].join(" ")},n)})})]})}var Be=require("react/jsx-runtime"),Am=[5,10,25,50,100];function Lm(e,t){switch(e){case"config":return t?"\u63D2\u4EF6\u914D\u7F6E":"\u63D2\u4EF6\u914D\u7F6E\uFF08cordis.patch.yml\uFF09";case"panel":return"\u9762\u677F\u91CC\u4FDD\u5B58\u7684\u503C";case"ledger":return"\u672C\u5730\u8D26\u672C";case"default":return"\u9ED8\u8BA4\u503C $10";default:return"\u672C\u5730\u8D26\u672C"}}function to({budget:e,desktop:t=!1,antigravity:n=!1,forceOpenKey:r=0}){let a=t||n,[o,s]=(0,ir.useState)(t),[i,l]=(0,ir.useState)(t),[c,m]=(0,ir.useState)(""),[d,g]=(0,ir.useState)(""),[b,y]=(0,ir.useState)("");(0,ir.useEffect)(()=>{r>0&&(l(!0),s(!0))},[r]);let k=Number(e?.capUsd??0);if((0,ir.useEffect)(()=>{m(String(k))},[k]),e==null)return null;let B=e.locked===!0,v=Number(e.capUsd??0),p=Number(e.spentUsd??0),w=Number(e.remainingUsd??0),S=Number(e.reservedUsd??0),x=v>0?Math.max(0,Math.min(1,p/v)):0,U=B?"danger":e.status==="near"?"warn":"ok",Q=Array.isArray(e.topSessions)?e.topSessions:[],J=o||B,W=i||B,ee=async(M,D)=>{if(d!=="")return{ok:!0,skipped:!0};g(M),y("");try{let A=await St(Et+"/budget",D);return A?.budget!==void 0&&rt.patch({budget:A.budget}),{ok:!0}}catch(A){return y(A instanceof Error?A.message:String(A)),{ok:!1,error:A}}finally{g("")}},le=M=>ee("set-cap",{action:"set-cap",capUsd:M}),X=()=>{let M=Number(c);return!Number.isFinite(M)||M<=0||M>1e5?(y("\u4E0A\u9650\u5FC5\u987B\u662F 0 \u5230 100000 \u4E4B\u95F4\u7684\u6570\u5B57"),Promise.resolve({ok:!1})):le(M)},z=Math.max(100,Math.ceil(v)||100),oe=Math.max(1,Math.min(z,Math.round(Number(c)||v||10))),j=(0,Be.jsxs)(Be.Fragment,{children:[(0,Be.jsx)(Se,{name:"budget",size:16}),(0,Be.jsx)("span",{className:"mc-budget-title",children:"\u82B1\u8D39 "+In(p)+" / "+In(v)}),(0,Be.jsx)("span",{className:"mc-budget-track","aria-hidden":!0,children:(0,Be.jsx)("span",{className:"mc-budget-fill",style:{width:x*100+"%"}})}),(0,Be.jsx)("span",{className:"mc-budget-remain",children:"\u5269\u4F59 "+In(w)}),!B&&(0,Be.jsx)(Se,{name:"down",size:14})]});return(0,Be.jsxs)("section",{"aria-label":"\u82B1\u8D39\u62A4\u680F",className:"mc-budget","data-tone":U,"data-open":W,children:[B?(0,Be.jsx)("div",{className:"mc-budget-head",children:j}):(0,Be.jsx)("button",{type:"button",className:"mc-btn mc-budget-head","data-fold":"\u82B1\u8D39","aria-expanded":W,"aria-controls":W?"mc-fold-budget":void 0,onClick:()=>l(!i),children:j}),W?(0,Be.jsxs)("div",{id:"mc-fold-budget",className:"mc-fold-body",children:[(0,Be.jsxs)("div",{className:"mc-budget-sub",children:[(0,Be.jsxs)("span",{children:["\u5B89\u5168\u9884\u7559 ",(0,Be.jsx)("strong",{children:In(S)})]}),(0,Be.jsxs)("span",{children:[e.calls??0," \u6B21\u8C03\u7528"]}),e.agentUsd>0&&(0,Be.jsxs)("span",{children:["\u542B\u5B50\u4EE3\u7406\u7EA6 ",In(e.agentUsd)]}),(0,Be.jsxs)("span",{children:["\u4E0A\u9650\u6765\u81EA",Lm(e.capSource,a)]})]}),e.catalogOk===!1&&(0,Be.jsxs)("div",{className:"mc-warn-body mc-budget-catalog",role:"alert",children:[(0,Be.jsx)("span",{children:"\u672A\u8BFB\u53D6\u5230\u6A21\u578B\u4EF7\u683C\u76EE\u5F55\uFF0C\u65B0\u8C03\u7528\u5DF2\u6682\u505C\uFF08fail-closed\uFF09\u3002"}),(0,Be.jsxs)("button",{type:"button",className:"mc-btn",disabled:d!=="",onClick:()=>{ee("reload-catalog",{action:"reload-catalog"})},children:[(0,Be.jsx)(Se,{name:"refresh",size:14}),d==="reload-catalog"?"\u91CD\u8F7D\u4E2D\u2026":"\u91CD\u65B0\u52A0\u8F7D\u4EF7\u683C\u76EE\u5F55"]})]}),B&&(0,Be.jsxs)("div",{className:"mc-warn-body",role:"alert",children:[e.lockedReason??"\u5DF2\u8FBE\u5230\u82B1\u8D39\u4E0A\u9650\u3002",e.lockedCode!=="ledger-corrupt"&&" \u8BF7\u5C06\u4E0A\u9650\u8C03\u81F3\u8DB3\u4EE5\u8986\u76D6\u5DF2\u82B1\u8D39\u548C\u5B89\u5168\u9884\u7559\u7684\u91D1\u989D\uFF0C\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002"]}),J?(0,Be.jsxs)(Be.Fragment,{children:[e.capSource==="config"?(0,Be.jsx)("div",{className:"mc-hint",children:a?"\u91CD\u542F\u65F6\u4F1A\u6062\u590D\u914D\u7F6E\u6587\u4EF6\u4E2D\u7684 capUsd\u3002":"\u91CD\u542F\u65F6\u4F1A\u6062\u590D\u914D\u7F6E\u4E2D\u7684 capUsd\u3002\u8981\u6C38\u4E45\u8C03\u6574\uFF0C\u8BF7\u5728 cordis.patch.yml \u91CC\u6539\u4E0A\u9650\u3002"}):null,(0,Be.jsxs)("div",{className:"mc-presets",children:[(0,Be.jsx)("span",{className:"mc-hint",children:"\u4E0A\u9650"}),Am.map(M=>(0,Be.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":v===M,disabled:d!=="",onClick:()=>le(M),children:`$${M}`},M))]}),(0,Be.jsx)("div",{className:"mc-hint",children:"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09"}),(0,Be.jsxs)("div",{className:"mc-cap-row",children:[(0,Be.jsx)("input",{type:"range",className:"mc-range","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09\u6ED1\u6746",min:1,max:z,step:1,value:oe,disabled:d!=="",onChange:M=>m(M.target.value)}),(0,Be.jsx)("div",{className:"mc-cap-input",children:(0,Be.jsx)("input",{className:"mc-input",type:"number",step:"0.01",min:"0.01","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",value:c,disabled:d!=="",onChange:M=>m(M.target.value)})})]}),(0,Be.jsxs)("div",{className:"mc-budget-actions",children:[(0,Be.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:d!=="",onClick:()=>X(),children:d==="set-cap"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u4E0A\u9650"}),(0,Be.jsx)(Ya,{size:"sm",disabled:d!=="",pendingLabel:"\u91CD\u7F6E\u4E2D",successLabel:"\u5DF2\u91CD\u7F6E",errorLabel:"\u91CD\u7F6E\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>ee("reset",{action:"reset",confirm:!0}).then(M=>{if(!M.ok)throw M.error}),onConfirmError:M=>y(M instanceof Error?M.message:String(M)),children:"\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55"})]})]}):(0,Be.jsxs)("div",{className:"mc-budget-hint",children:[(0,Be.jsx)("span",{children:`\u4E0A\u9650 ${In(v)}\uFF0C\u53EF\u968F\u65F6\u8C03\u6574`}),(0,Be.jsx)("button",{type:"button",className:"mc-btn",disabled:d!=="",onClick:()=>s(!0),children:"\u8C03\u6574\u4E0A\u9650"})]}),Q.length>0&&(0,Be.jsxs)("details",{className:"mc-budget-sessions",children:[(0,Be.jsxs)("summary",{children:["\u6309\u4F1A\u8BDD\u82B1\u8D39\u6392\u884C\uFF08\u5171 ",e.sessionCount??Q.length," \u4E2A\u4F1A\u8BDD\uFF09"]}),(0,Be.jsx)("ul",{children:Q.map(M=>(0,Be.jsxs)("li",{children:[(0,Be.jsx)("code",{title:M.sessionId,children:String(M.sessionId).slice(0,12)}),(0,Be.jsxs)("span",{children:[M.calls??0," \u6B21"]}),(0,Be.jsx)("strong",{children:In(M.spentUsd)})]},M.sessionId))})]}),(0,Be.jsx)("div",{className:"mc-hint",children:t?"\u82B1\u8D39\u5728\u6B64\u684C\u9762\u5E94\u7528\u5185\u7D2F\u8BA1\u3002\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u5F53\u524D\u4F1A\u8BDD\uFF0C\u4E0D\u5F71\u54CD\u5355\u72EC\u542F\u52A8\u7684\u5176\u4ED6 Muse \u8FDB\u7A0B\u3002":n?"\u82B1\u8D39\u5728\u6B64 Antigravity \u63D2\u4EF6\u5185\u72EC\u7ACB\u7D2F\u8BA1\u3002\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u5F53\u524D\u4F1A\u8BDD\uFF0C\u4E0D\u5F71\u54CD\u7EC8\u7AEF\u91CC\u7684 Muse\u3002":"\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u6B64\u63D2\u4EF6\u7684 Muse \u4F1A\u8BDD\u3002\u7EC8\u7AEF\u91CC\u5355\u72EC\u542F\u52A8\u7684 Muse \u4E0D\u53D7\u5F71\u54CD\u3002"})]}):null,b===""?null:(0,Be.jsx)("div",{className:"mc-error",role:"alert",children:b})]})}var cn=require("react");var V=require("react/jsx-runtime"),ql=[{value:"",short:"\u9ED8\u8BA4"},{value:"none",short:"\u65E0"},{value:"minimal",short:"\u6781\u7B80"},{value:"low",short:"\u4F4E"},{value:"medium",short:"\u4E2D"},{value:"high",short:"\u9AD8"},{value:"xhigh",short:"\u8D85\u9AD8"},{value:"max",short:"\u6700\u5927"},{value:"ultra",short:"\u62C9\u6EE1"}],no=[{value:"onRequest",label:"\u6309\u9700\u5BA1\u6279\uFF08\u9ED8\u8BA4\uFF09",short:"\u6309\u9700\u5BA1\u6279"},{value:"promptUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u8BE2\u95EE",short:"\u672A\u5339\u914D\u8BE2\u95EE"},{value:"allowAll",label:"\u5168\u90E8\u5141\u8BB8\uFF08\u4E0D\u8BE2\u95EE\uFF09",short:"\u5168\u90E8\u5141\u8BB8"},{value:"denyUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u62D2\u7EDD",short:"\u672A\u5339\u914D\u62D2\u7EDD"}];function Pm(e){let t=Number(e);return!Number.isFinite(t)||t<=0?"":t>=99e4?`${Math.round(t/1e6*10)/10}M ctx`:t>=1e3?`${Math.round(t/1e3)}k ctx`:`${Math.round(t)} ctx`}function Xl(e){return e.split(/[\\/]/).filter(Boolean).pop()??e}function Br({id:e,title:t,summary:n,open:r,onToggle:a,children:o}){let s=e.slice(8);return(0,V.jsxs)("section",{className:"mc-fold","data-open":r,children:[(0,V.jsxs)("button",{type:"button",className:"mc-btn mc-fold-head","data-fold":t,"aria-expanded":r,"aria-controls":r?e:void 0,onClick:a,children:[(0,V.jsx)(Se,{name:s==="workspace"?"folder":s,size:18}),(0,V.jsx)("span",{className:"mc-fold-title",children:t}),(0,V.jsx)("span",{className:"mc-fold-summary",title:n,children:n||"\u9ED8\u8BA4"}),(0,V.jsx)(Se,{name:"down",size:15})]}),r&&(0,V.jsx)("div",{className:"mc-fold-body",id:e,children:o})]})}function ro({sessionId:e,initial:t,desktop:n,antigravity:r}){let a=gr(),[o,s]=(0,cn.useState)(""),[i,l]=(0,cn.useState)(""),[c,m]=(0,cn.useState)(null),[d,g]=(0,cn.useState)(null),[b,y]=(0,cn.useState)(!1),[k,B]=(0,cn.useState)(""),[v,p]=(0,cn.useState)(""),[w,S]=(0,cn.useState)(!1),[x,U]=(0,cn.useState)(t),[Q,J]=(0,cn.useState)(a.session?.workspaceRoot??a.workspacePref??""),[W,ee]=(0,cn.useState)(!1),le=P=>{let me=x!==P;U(me?P:""),s(""),P==="workspace"&&J(fe??""),(P!=="key"||x==="key")&&p(""),P==="cli"&&me&&!d&&!b&&D()},[X,z]=(0,cn.useState)(!1),[oe,j]=(0,cn.useState)(""),M=(0,cn.useRef)(null);(0,cn.useEffect)(()=>{document.activeElement===document.body&&M.current&&M.current.querySelector('[aria-expanded="true"]')?.focus({preventScroll:!0})},[W,X,w]),(0,cn.useEffect)(()=>{let P=!0;return Ko(Et+"/auth").then(me=>{P&&me?.ok===!0&&m({envKeyPresent:me.status?.envKeyPresent===!0,stored:me.status?.stored===!0})}).catch(()=>{}),()=>{P=!1}},[]);async function D(){y(!0),B("");try{let P=await Ko(Et+"/cli-info");P?.ok===!0?(g(P.cli),P.cli?.auth&&m({envKeyPresent:P.cli.auth.envKeyPresent===!0,stored:P.cli.auth.stored===!0})):B(String(P?.error??"\u65E0\u6CD5\u8BFB\u53D6 CLI \u8BCA\u65AD\u4FE1\u606F"))}catch(P){B(P instanceof Error?P.message:String(P))}finally{y(!1)}}let A=a.budget,I=Array.isArray(A?.models)?A.models:[],ge=a.session?.modelId??null,F=a.modelIdPref??null,L=a.session?.approvalMode,O=a.status==="running",fe=a.session?.workspaceRoot??a.workspacePref??null,be=a.workspacePinned??null,E=Array.isArray(a.recentWorkspaces)?a.recentWorkspaces.filter(P=>typeof P=="string"&&P!==fe):[],ne=O||a.status==="starting"||a.approvals.length>0||a.questions.length>0,ve=L!=null,G=ge??F??I.find(P=>P.isDefault)?.modelId??I[0]?.modelId??"",ce=I.map(P=>({value:P.modelId,label:String(P.modelId)}));G!==""&&!ce.some(P=>P.value===G)&&ce.push({value:G,label:`${G}\uFF08\u5F53\u524D\uFF09`});let Me=I.find(P=>P.modelId===G),_e=Array.isArray(Me?.efforts)&&Me.efforts.length>0?new Set(Me.efforts):null,tt=async P=>{if(!(X||ne)){z(!0),j("");try{let me=await St(Et+"/workspace",{path:P,sessionId:e});me.snapshot!==void 0&&(rt.patch(me.snapshot),J(me.snapshot.workspacePref??""))}catch(me){j(me instanceof Error?me.message:String(me))}finally{z(!1)}}},H=a.effort??a.session?.reasoningEffort??a.effortPref??"",Xt=async(P,me)=>{if(!W){ee(!0),s("");try{let we=await St(Et+"/"+P,me);we?.snapshot&&rt.patch(we.snapshot),P==="model"&&l("")}catch(we){s(we instanceof Error?we.message:String(we))}finally{ee(!1)}}},xt=P=>{P&&P!==G&&!O&&Xt("model",{modelId:P})},Jt=P=>{P!==L&&Xt("mode",{mode:P})},Oe=P=>{P!==H&&Xt("effort",{effort:P})},We=()=>xt(i.trim()),Xe=()=>{let P=v.trim();P===""||w||(S(!0),s(""),St(Et+"/auth",{action:"set",apiKey:P}).then(me=>{p(""),me?.status!==void 0&&m({envKeyPresent:me.status.envKeyPresent===!0,stored:me.status.stored===!0})}).catch(me=>s(me instanceof Error?me.message:String(me))).finally(()=>S(!1)))},Ye=()=>{w||(S(!0),s(""),St(Et+"/auth",{action:"clear"}).then(P=>{P?.status!==void 0&&m({envKeyPresent:P.status.envKeyPresent===!0,stored:P.status.stored===!0})}).catch(P=>s(P instanceof Error?P.message:String(P))).finally(()=>S(!1)))},Rt=no.find(P=>P.value===L)?.short??"",Vt=ql.find(P=>P.value===H)?.short??H,at=c===null?"\u72B6\u6001\u672A\u77E5\u2026":c.envKeyPresent?"\u73AF\u5883\u53D8\u91CF\u5DF2\u8BBE\u7F6E":c.stored?"\u5DF2\u4FDD\u5B58":"\u672A\u4FDD\u5B58",Ue=n?n.workspace||"\u5C1A\u672A\u9009\u62E9":r?fe||"\u5C1A\u672A\u9009\u62E9":be===null?"\u8DDF\u968F DSH":fe,yt=d?.version?`v${d.version}`:a.host?.version?`v${a.host.version}`:"\u67E5\u770B",nt=d?.allowance,mt=Array.isArray(d?.runningSessions)?d.runningSessions:[];return(0,V.jsxs)("div",{className:"mc-mode",ref:M,children:[(0,V.jsx)("div",{className:"mc-section-title",children:"\u5DE5\u4F5C\u73AF\u5883"}),(0,V.jsxs)("div",{className:"mc-mode-inner",children:[(0,V.jsx)(Br,{id:"mc-fold-workspace",title:"\u5DE5\u4F5C\u533A",summary:Ue,open:x==="workspace",onToggle:()=>le("workspace"),children:n?(0,V.jsxs)(V.Fragment,{children:[n.workspace&&(0,V.jsx)("div",{className:"mc-mode-hint",children:n.workspace}),(0,V.jsx)("div",{className:"mc-opt-row",children:(0,V.jsxs)("button",{type:"button",className:"mc-btn","data-desktop":"settings-folder",disabled:!n.canChoose,onClick:n.chooseFolder,children:[(0,V.jsx)(Se,{name:"folder"}),n.workspace?"\u5207\u6362\u9879\u76EE":"\u9009\u62E9\u9879\u76EE\u6587\u4EF6\u5939"]})}),E.length>0&&(0,V.jsxs)("div",{className:"mc-recent-block",children:[(0,V.jsx)("div",{className:"mc-mode-hint",children:"\u6700\u8FD1\u9879\u76EE"}),(0,V.jsx)("div",{className:"mc-opt-row mc-recent-chips",children:E.slice(0,6).map(P=>(0,V.jsxs)("button",{type:"button",className:"mc-btn mc-recent-chip",title:P,disabled:!n.canChoose,onClick:()=>n.selectRecent?n.selectRecent(P):n.chooseFolder(),children:[(0,V.jsx)(Se,{name:"folder",size:14}),(0,V.jsx)("span",{children:Xl(P)})]},P))})]}),(0,V.jsx)("div",{className:"mc-mode-hint",children:ne?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u53EA\u9009\u62E9\u4F60\u4FE1\u4EFB\u7684\u672C\u5730\u76EE\u5F55\u3002\u5207\u6362\u9879\u76EE\u4F1A\u6E05\u7A7A\u5F53\u524D\u4F1A\u8BDD\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"})]}):(0,V.jsxs)("form",{className:"mc-fold-body",onSubmit:P=>{P.preventDefault();let me=Q.trim();me!==""&&me!==be&&tt(me)},children:[(0,V.jsx)("input",{className:"mc-input","aria-label":"\u5DE5\u4F5C\u533A\u8DEF\u5F84",placeholder:"\u8F93\u5165\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84",spellCheck:!1,value:Q,disabled:X||ne,onChange:P=>J(P.target.value)}),(0,V.jsxs)("div",{className:"mc-opt-row",children:[(0,V.jsx)("button",{type:"submit",className:"mc-btn mc-primary",disabled:X||ne||Q.trim()===""||Q.trim()===be,children:X?"\u5E94\u7528\u4E2D\u2026":"\u4F7F\u7528\u6B64\u76EE\u5F55"}),!r&&be!==null?(0,V.jsx)("button",{type:"button",className:"mc-btn",disabled:X||ne,onClick:()=>tt(null),children:"\u6062\u590D\u8DDF\u968F DSH"}):null]}),E.length>0&&(0,V.jsxs)("div",{className:"mc-recent-block",children:[(0,V.jsx)("div",{className:"mc-mode-hint",children:"\u6700\u8FD1\u9879\u76EE"}),(0,V.jsx)("div",{className:"mc-opt-row mc-recent-chips",children:E.slice(0,6).map(P=>(0,V.jsxs)("button",{type:"button",className:"mc-btn mc-recent-chip",title:P,disabled:X||ne,onClick:()=>{tt(P)},children:[(0,V.jsx)(Se,{name:"folder",size:14}),(0,V.jsx)("span",{children:Xl(P)})]},P))})]}),(0,V.jsx)("div",{className:"mc-mode-hint",children:ne?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u66F4\u6362\u76EE\u5F55\u4F1A\u65B0\u5EFA Muse \u4F1A\u8BDD\uFF0C\u9762\u677F\u5386\u53F2\u4F1A\u6E05\u7A7A\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"}),oe===""?null:(0,V.jsx)("div",{className:"mc-error",role:"alert",children:oe})]})}),(0,V.jsxs)(Br,{id:"mc-fold-model",title:"\u6A21\u578B",summary:G,open:x==="model",onToggle:()=>le("model"),children:[(0,V.jsx)("div",{className:"mc-mode-hint",children:O?"\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u53EF\u4EE5\u5207\u6362\u6A21\u578B\u3002":"\u6BCF\u6B21\u8C03\u7528\u7684\u6700\u9AD8\u9884\u7559\u91D1\u989D"}),(0,V.jsx)("div",{className:"mc-opt-row mc-models",children:ce.map(P=>{let me=I.find($t=>$t.modelId===P.value),we=P.value===G,vt=Pm(me?.contextLimit),Ct=me?.cachedUsd!=null?`\u7F13\u5B58 ${In(me.cachedUsd)}/M`:"",tn=[vt,Ct].filter(Boolean).join(" \xB7 ");return(0,V.jsxs)("button",{type:"button",className:"mc-btn mc-model-option","aria-pressed":we,"aria-description":me?"\u6700\u574F\u5355\u6B21\u9884\u7559 "+In(me.worstUsd):void 0,title:me===void 0?P.label:`${P.label}${tn?` \xB7 ${tn}`:""} \xB7 \u6700\u574F\u5355\u6B21\u9884\u7559 ${In(me.worstUsd)}${me.priced===!1?" \xB7 \u65E0\u76EE\u5F55\u4EF7\u683C\uFF08\u6309\u6700\u8D35\u9884\u7559\uFF09":""}`,disabled:O||W,onClick:()=>xt(P.value),children:[(0,V.jsxs)("span",{className:"mc-model-name",children:[(0,V.jsx)("span",{children:P.label}),me?.isCurrent&&(0,V.jsx)("small",{className:"mc-pill","aria-hidden":!0,children:"\u5F53\u524D"}),me?.priced===!1&&(0,V.jsx)("small",{className:"mc-pill","data-tone":"warn","aria-hidden":!0,children:"\u672A\u6807\u4EF7"})]}),tn&&(0,V.jsx)("small",{className:"mc-model-meta","aria-hidden":!0,children:tn}),me&&(0,V.jsxs)("span",{className:"mc-price","aria-hidden":!0,children:[me.priced===!1?"\u4F30\u7B97 ":"",In(me.worstUsd)]}),we&&(0,V.jsx)(Se,{name:"check",size:16})]},P.value)})}),(0,V.jsxs)("div",{className:"mc-custom-row",children:[(0,V.jsx)("input",{className:"mc-input",placeholder:"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D\uFF0C\u5982 muse-ember-1.1","aria-label":"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D",value:i,disabled:O||W,onChange:P=>l(P.target.value),onKeyDown:P=>{P.key!=="Enter"||P.nativeEvent?.isComposing||(P.preventDefault(),We())}}),(0,V.jsx)("button",{type:"button",className:"mc-btn",disabled:O||W||i.trim()==="",onClick:()=>We(),children:"\u4F7F\u7528\u81EA\u5B9A\u4E49"})]}),(0,V.jsx)("div",{className:"mc-mode-hint",children:"\u4E0B\u4E00\u8F6E\u4F7F\u7528\u65B0\u6A21\u578B\u3002\u65E7\u7248 Muse \u53EF\u80FD\u4F1A\u91CD\u542F\u4F1A\u8BDD\u3002\u672A\u6807\u4EF7\u7684\u6A21\u578B\u6309\u76EE\u5F55\u6700\u9AD8\u4EF7\u4F30\u7B97\u3002"})]}),ve?(0,V.jsx)(Br,{id:"mc-fold-mode",title:"\u5BA1\u6279\u6A21\u5F0F",summary:Rt,open:x==="mode",onToggle:()=>le("mode"),children:(0,V.jsx)("div",{className:"mc-opt-row",children:no.map(P=>{let me=P.value===L;return(0,V.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":me,title:P.label,disabled:W,onClick:()=>Jt(P.value),children:P.short},P.value)})})}):null,(0,V.jsxs)(Br,{id:"mc-fold-effort",title:"\u63A8\u7406\u6863\u4F4D",summary:Vt,open:x==="effort",onToggle:()=>le("effort"),children:[(0,V.jsx)("div",{className:"mc-opt-row",children:ql.map(P=>{let me=P.value===H,we=!_e||P.value===""||_e.has(P.value);return(0,V.jsx)("button",{type:"button",className:"mc-btn mc-effort-chip","data-supported":we,"aria-pressed":me,title:(P.value||"\u7531 Muse \u51B3\u5B9A")+(_e&&P.value?we?"\uFF08\u6A21\u578B\u76EE\u5F55\u5DF2\u58F0\u660E\uFF09":"\uFF08\u5F53\u524D\u6A21\u578B\u76EE\u5F55\u672A\u5217\u51FA\uFF09":""),disabled:W,onClick:()=>Oe(P.value),children:P.short},P.value)})}),_e&&(0,V.jsxs)("div",{className:"mc-mode-hint",children:["\u76EE\u5F55\u58F0\u660E\u652F\u6301\uFF1A",Array.from(_e).join(" / ")]})]})]}),Me&&(0,V.jsx)("div",{className:"mc-mode-hint mc-reserve",children:"\u5F53\u524D\u6A21\u578B\u6700\u574F\u5355\u6B21\u9884\u7559 "+In(Me.worstUsd)}),(0,V.jsx)("div",{className:"mc-section-title",children:"\u8D26\u6237\u4E0E\u8BCA\u65AD"}),(0,V.jsxs)("div",{className:"mc-mode-inner",children:[(0,V.jsxs)(Br,{id:"mc-fold-key",title:"Meta API \u5BC6\u94A5",summary:at,open:x==="key",onToggle:()=>le("key"),children:[(0,V.jsx)("div",{className:"mc-mode-hint",children:c===null?"\u5BC6\u94A5\u72B6\u6001\u672A\u77E5\u2026":c.envKeyPresent?"\u73AF\u5883\u53D8\u91CF META_API_KEY \u5DF2\u8BBE\u7F6E\uFF08\u4F18\u5148\u4E8E\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF09\u3002":c.stored?"\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF08muse auth\uFF09\u3002":"\u4F7F\u7528\u5DF2\u767B\u5F55\u7684 Muse \u8D26\u53F7\uFF0C\u6216\u5728\u8FD9\u91CC\u7C98\u8D34 API \u5BC6\u94A5\u3002"}),(0,V.jsxs)("div",{className:"mc-custom-row",children:[(0,V.jsx)("input",{className:"mc-input",type:"password",placeholder:"\u7C98\u8D34 Meta API \u5BC6\u94A5","aria-label":"Meta API \u5BC6\u94A5",autoComplete:"off",value:v,disabled:w,onChange:P=>p(P.target.value),onKeyDown:P=>{P.key!=="Enter"||P.nativeEvent?.isComposing||(P.preventDefault(),Xe())}}),(0,V.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:w||v.trim()==="",onClick:()=>Xe(),children:w?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5BC6\u94A5"}),c!==null&&c.stored===!0?(0,V.jsx)("button",{type:"button",className:"mc-btn mc-stop",disabled:w,onClick:()=>Ye(),children:"\u6E05\u9664"}):null]}),(0,V.jsx)("div",{className:"mc-mode-hint",children:"\u5BC6\u94A5\u901A\u8FC7\u672C\u673A\u6807\u51C6\u8F93\u5165\u4EA4\u7ED9 muse auth\u3002\u4FDD\u5B58\u540E\uFF0C\u4E0B\u6B21\u542F\u52A8\u4F1A\u8BDD\u65F6\u751F\u6548\u3002"})]}),(0,V.jsxs)(Br,{id:"mc-fold-cli",title:"CLI \u4E0E\u8BCA\u65AD",summary:yt,open:x==="cli",onToggle:()=>le("cli"),children:[(0,V.jsx)("div",{className:"mc-opt-row",children:(0,V.jsxs)("button",{type:"button",className:"mc-btn",disabled:b,onClick:()=>{D()},children:[(0,V.jsx)(Se,{name:"refresh",size:14}),b?"\u68C0\u6D4B\u4E2D\u2026":"\u5237\u65B0\u8BCA\u65AD"]})}),k&&(0,V.jsx)("div",{className:"mc-error",role:"alert",children:k}),d&&(0,V.jsxs)("div",{className:"mc-cli-grid",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("span",{children:"CLI \u7248\u672C"}),(0,V.jsx)("strong",{children:d.version||"\u672A\u68C0\u6D4B\u5230"})]}),(0,V.jsxs)("div",{children:[(0,V.jsx)("span",{children:"\u542F\u52A8\u65B9\u5F0F"}),(0,V.jsx)("strong",{children:d.kind||"\u672A\u77E5"})]}),(0,V.jsxs)("div",{children:[(0,V.jsx)("span",{children:"\u51ED\u636E\u72B6\u6001"}),(0,V.jsx)("strong",{children:d.auth?.envKeyPresent?"META_API_KEY":d.auth?.stored?"muse auth":"\u8D26\u53F7\u767B\u5F55/\u672A\u5B58"})]}),d.path&&(0,V.jsxs)("div",{className:"mc-cli-wide",children:[(0,V.jsx)("span",{children:"\u8DEF\u5F84"}),(0,V.jsx)("code",{title:d.path,children:d.path})]}),d.error&&(0,V.jsx)("div",{className:"mc-cli-wide mc-error",children:d.error}),nt&&(0,V.jsxs)("div",{className:"mc-cli-wide",children:[(0,V.jsx)("span",{children:"\u8BA2\u9605\u989D\u5EA6"}),(0,V.jsx)("pre",{className:"mc-cli-json",children:JSON.stringify(nt,null,2).slice(0,600)})]}),mt.length>0&&(0,V.jsxs)("div",{className:"mc-cli-wide",children:[(0,V.jsxs)("span",{children:["\u672C\u673A\u8FD0\u884C\u4E2D\u7684 Muse \u4F1A\u8BDD\uFF08",mt.length,"\uFF09"]}),(0,V.jsx)("ul",{className:"mc-cli-sessions",children:mt.slice(0,8).map(P=>(0,V.jsxs)("li",{children:[(0,V.jsx)("code",{children:String(P.sessionId??"").slice(0,8)}),(0,V.jsx)("span",{children:P.workspaceLabel||P.name||"\u672A\u547D\u540D"})]},P.sessionId??P.name))})]})]}),!d&&!b&&!k&&(0,V.jsx)("div",{className:"mc-mode-hint",children:"\u70B9\u51FB\u300C\u5237\u65B0\u8BCA\u65AD\u300D\u8FD0\u884C\u53EA\u8BFB\u7248\u672C\u3001\u989D\u5EA6\u4E0E\u672C\u673A\u4F1A\u8BDD\u68C0\u67E5\u3002"})]})]}),a.session?.sessionId&&(0,V.jsxs)("div",{className:"mc-mode-hint mc-reserve",title:a.session.sessionId,children:["\u4F1A\u8BDD ",String(a.session.sessionId).slice(0,8)]}),o&&(0,V.jsx)("div",{className:"mc-error",role:"alert",children:o})]})}var ct=require("react");var is="https://github.com/FelixJiashengFu/light-muse-code";var lr=require("react");var ae=require("react/jsx-runtime"),Fm=[{icon:"search",label:"\u4E86\u89E3\u9879\u76EE\u7ED3\u6784",prompt:"\u8BF7\u9605\u8BFB\u9879\u76EE\u76EE\u5F55\u548C README\uFF0C\u8BF4\u660E\u4E3B\u8981\u6A21\u5757\u3001\u7A0B\u5E8F\u5165\u53E3\u548C\u672C\u5730\u542F\u52A8\u6B65\u9AA4\u3002"},{icon:"diff",label:"\u5BA1\u67E5\u5F53\u524D\u6539\u52A8",prompt:"\u8BF7\u5BA1\u67E5\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u4EE3\u7801\u6539\u52A8\uFF0C\u4F18\u5148\u6307\u51FA\u53EF\u80FD\u5F15\u5165\u7684\u9519\u8BEF\uFF0C\u6807\u660E\u6587\u4EF6\u548C\u884C\u53F7\u3002"},{icon:"test",label:"\u8865\u5145\u5355\u5143\u6D4B\u8BD5",prompt:"\u8BF7\u68C0\u67E5\u73B0\u6709\u6D4B\u8BD5\uFF0C\u627E\u51FA\u8FD8\u6CA1\u8986\u76D6\u7684\u8FB9\u754C\u60C5\u51B5\uFF0C\u5E76\u4E3A\u5B83\u4EEC\u8865\u5145\u5355\u5143\u6D4B\u8BD5\u3002"}];function Yl({onChoose:e}){return(0,ae.jsxs)("div",{className:"mc-empty",children:[(0,ae.jsx)(Hl,{}),(0,ae.jsx)("h2",{children:"\u60F3\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F"}),(0,ae.jsx)("p",{children:"\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\uFF0C\u6216\u5728\u4E0B\u65B9\u8F93\u5165\u4F60\u7684\u60F3\u6CD5\u3002"}),(0,ae.jsx)("div",{className:"mc-suggestions",children:Fm.map(({icon:t,label:n,prompt:r})=>(0,ae.jsxs)("button",{type:"button",className:"mc-btn",onClick:()=>e(r),title:r,children:[(0,ae.jsx)(Se,{name:t,size:17}),n,(0,ae.jsx)(Se,{name:"insert",size:15})]},t))})]})}function Ir({text:e,label:t}){let[n,r]=(0,lr.useState)(""),a=(0,lr.useRef)(void 0);(0,lr.useEffect)(()=>()=>clearTimeout(a.current),[]);async function o(){try{await navigator.clipboard.writeText(e),r("\u5DF2\u590D\u5236")}catch{r("\u8BF7\u624B\u52A8\u590D\u5236")}clearTimeout(a.current),a.current=setTimeout(()=>r(""),2100)}return(0,ae.jsxs)("button",{type:"button",className:"mc-btn mc-copy",title:t,"aria-label":t,onClick:o,children:[(0,ae.jsx)(Se,{name:n==="\u5DF2\u590D\u5236"?"check":"copy",size:14}),(0,ae.jsx)("span",{role:"status",children:n})]})}var Vl=/\.(?:[cm]?[jt]sx?|mjs|cjs|rs|toml|jsonc?|ya?ml|md|mdx|css|scss|html?|svg|py|go|java|kt|swift|c|cc|cpp|h|hpp|sh|zsh|fish|ps1|sql|lock|txt|env|cfg|ini|xml)$/i,zm=/^https?:\/\/[^\s<>"'`]+$/i,Bm=/^https?:\/\/[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*(?::\d{1,5})?(?:[/?#][^\s<>"'`]*)?$/i;function Im(e){let t=e.trim();if(!t||t.length>260||/\s/.test(t)||/^https?:\/\//i.test(t))return null;let n=t.match(/^(.+?)(?::(\d+)(?::\d+)?)?$/);if(!n)return null;let r=n[1],a=n[2]?Number(n[2]):void 0;return!r.includes("/")&&!r.includes("\\")&&!Vl.test(r)||r.startsWith("-")||r.startsWith("--")||!Vl.test(r)?null:{path:r,line:Number.isFinite(a)&&a>0?a:void 0}}function Dm(e){let t=e.trim();if(!zm.test(t))return null;if(typeof URL!="function")return Bm.test(t)?t:null;try{let n=new URL(t);return n.protocol==="http:"||n.protocol==="https:"?n.href:null}catch{return null}}function kr(e,t,n="in"){let r=[],a=/(`[^`\n]+`|\[[^\]\n]+\]\([^)\s]+\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+(?<!\s)\*)/g,o=0,s=0,i;for(;(i=a.exec(e))!==null;){i.index>o&&r.push(e.slice(o,i.index));let l=i[0],c=`${n}-${s++}`;if(l.startsWith("`")){let m=l.slice(1,-1),d=t?.onOpenFile?Im(m):null;d?r.push((0,ae.jsx)("button",{type:"button",className:"mc-file-chip",title:`\u6253\u5F00\u6587\u4EF6 ${d.path}${d.line?`:${d.line}`:""}`,onClick:()=>t?.onOpenFile?.(d.path,d.line),children:(0,ae.jsx)("code",{children:m})},c)):r.push((0,ae.jsx)("code",{children:m},c))}else if(l.startsWith("[")){let m=l.match(/^\[([^\]\n]+)\]\(([^)\s]+)\)$/),d=m?Dm(m[2]):null;m&&d?r.push((0,ae.jsx)("a",{className:"mc-link",href:d,target:"_blank",rel:"noopener noreferrer",onClick:t?.onOpenLink?g=>{g.preventDefault(),t.onOpenLink?.(d)}:void 0,children:m[1]},c)):r.push(l)}else l.startsWith("**")?r.push((0,ae.jsx)("strong",{children:l.slice(2,-2)},c)):l.startsWith("~~")?r.push((0,ae.jsx)("del",{children:l.slice(2,-2)},c)):l.startsWith("*")?r.push((0,ae.jsx)("em",{children:l.slice(1,-1)},c)):r.push(l);o=i.index+l.length}return o<e.length&&r.push(e.slice(o)),r}function Kl(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(t=>t.trim())}function jl(e){return/^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(e)}function _m(e,t,n){let r=e.split(/\r?\n/),a=[],o=0,s=0;for(;o<r.length;){let i=r[o];if(!i.trim()){o++;continue}let l=`${n}-${s++}`,c=i.match(/^(#{1,4})\s+(.+)$/);if(c){let d=c[1].length,g=d===1?"h3":d===2?"h4":"h5";a.push((0,ae.jsx)(g,{className:`mc-md-h mc-md-h${d}`,children:kr(c[2],t,l)},l)),o++;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(i)){a.push((0,ae.jsx)("hr",{className:"mc-md-hr"},l)),o++;continue}if(i.includes("|")&&o+1<r.length&&jl(r[o+1])){let d=Kl(i);o+=2;let g=[];for(;o<r.length&&r[o].trim()&&r[o].includes("|");)g.push(Kl(r[o])),o++;a.push((0,ae.jsx)("div",{className:"mc-table-wrap",children:(0,ae.jsxs)("table",{className:"mc-table",children:[(0,ae.jsx)("thead",{children:(0,ae.jsx)("tr",{children:d.map((b,y)=>(0,ae.jsx)("th",{children:kr(b,t,`${l}-th-${y}`)},y))})}),(0,ae.jsx)("tbody",{children:g.map((b,y)=>(0,ae.jsx)("tr",{children:d.map((k,B)=>(0,ae.jsx)("td",{children:kr(b[B]??"",t,`${l}-r${y}c${B}`)},B))},y))})]})},l));continue}if(/^\s*>\s?/.test(i)){let d=[];for(;o<r.length&&/^\s*>\s?/.test(r[o]);)d.push(r[o].replace(/^\s*>\s?/,"")),o++;a.push((0,ae.jsx)("blockquote",{className:"mc-md-quote",children:d.map((g,b)=>(0,ae.jsxs)("span",{children:[b>0&&(0,ae.jsx)("br",{}),kr(g,t,`${l}-q${b}`)]},b))},l));continue}if(/^\s*[-*+]\s+/.test(i)){let d=[];for(;o<r.length&&/^\s*[-*+]\s+/.test(r[o]);)d.push(r[o].replace(/^\s*[-*+]\s+/,"")),o++;a.push((0,ae.jsx)("ul",{className:"mc-md-list",children:d.map((g,b)=>(0,ae.jsx)("li",{children:kr(g,t,`${l}-li${b}`)},b))},l));continue}if(/^\s*\d+\.\s+/.test(i)){let d=[];for(;o<r.length&&/^\s*\d+\.\s+/.test(r[o]);)d.push(r[o].replace(/^\s*\d+\.\s+/,"")),o++;a.push((0,ae.jsx)("ol",{className:"mc-md-list mc-md-ol",children:d.map((g,b)=>(0,ae.jsx)("li",{children:kr(g,t,`${l}-ol${b}`)},b))},l));continue}let m=[];for(;o<r.length&&r[o].trim()&&!/^(#{1,4})\s+/.test(r[o])&&!/^\s*(?:---|\*\*\*|___)\s*$/.test(r[o])&&!/^\s*>\s?/.test(r[o])&&!/^\s*[-*+]\s+/.test(r[o])&&!/^\s*\d+\.\s+/.test(r[o])&&!(r[o].includes("|")&&o+1<r.length&&jl(r[o+1]));)m.push(r[o]),o++;a.push((0,ae.jsx)("p",{className:"mc-md-p",children:m.map((d,g)=>(0,ae.jsxs)("span",{children:[g>0&&(0,ae.jsx)("br",{}),kr(d,t,`${l}-p${g}`)]},g))},l))}return a}var Om=28;function $m({lang:e,code:t}){let n=t?t.split(`
`).length:0,r=n>Om,[a,o]=(0,lr.useState)(!r);return(0,ae.jsxs)("div",{className:"mc-code","data-collapsed":r&&!a,children:[(0,ae.jsxs)("div",{children:[(0,ae.jsx)("span",{children:e||"\u4EE3\u7801"}),n>0&&(0,ae.jsxs)("small",{className:"mc-code-meta",children:[n," \u884C"]}),(0,ae.jsxs)("span",{className:"mc-code-tools",children:[r&&(0,ae.jsx)("button",{type:"button",className:"mc-btn mc-code-toggle",onClick:()=>o(!a),children:a?"\u6536\u8D77":"\u5C55\u5F00"}),(0,ae.jsx)(Ir,{text:t,label:"\u590D\u5236\u4EE3\u7801"})]})]}),(0,ae.jsx)("pre",{tabIndex:0,children:(0,ae.jsx)("code",{children:t})})]})}function Gm({text:e,actions:t}){let n=e.split("```");return(0,ae.jsx)("div",{className:"mc-bubble mc-md",children:n.map((r,a)=>{if(a%2===0){let i=(a?r.replace(/^(?:\r?\n){1,2}/,""):r).replace(/(?:\r?\n){1,2}$/,"");return i.trim()?(0,ae.jsx)("div",{className:"mc-md-segment",children:_m(i,t,`b${a}`)},a):null}let o=r.match(/^([\w+#.-]*)[ \t]*\r?\n/),s=r.slice(o?.[0].length??0).replace(/\r?\n$/,"");return(0,ae.jsx)($m,{lang:o?.[1]||"",code:s},a)})})}var Wm={subagent:"\u5B50\u4EE3\u7406",subagentResult:"\u5B50\u4EE3\u7406\u7ED3\u679C",workflow:"\u5DE5\u4F5C\u6D41",webSearch:"\u7F51\u9875\u641C\u7D22",systemNotice:"\u7CFB\u7EDF\u901A\u77E5"},Zl=(0,lr.memo)(function({item:t,actions:n}){let r=String(t.text??""),a=t.status==="inProgress";switch(t.kind){case"userMessage":return(0,ae.jsx)("div",{className:"mc-item mc-user",children:(0,ae.jsx)("div",{className:"mc-bubble",children:r})});case"agentMessage":return(0,ae.jsxs)("article",{className:"mc-item",children:[(0,ae.jsxs)("div",{className:"mc-who",children:[(0,ae.jsx)(eo,{}),"Muse",!a&&(0,ae.jsxs)("span",{className:"mc-msg-tools",children:[n?.onQuote&&(0,ae.jsxs)("button",{type:"button",className:"mc-btn mc-msg-action",title:"\u5F15\u7528\u5230 Muse \u8349\u7A3F","aria-label":"\u5F15\u7528\u5230\u8349\u7A3F",onClick:()=>n.onQuote?.(r),children:[(0,ae.jsx)(Se,{name:"quote",size:13}),"\u5F15\u7528"]}),n?.onAttachContext&&(0,ae.jsxs)("button",{type:"button",className:"mc-btn mc-msg-action",title:"\u4F5C\u4E3A\u4E0A\u4E0B\u6587\u9644\u52A0\u5230 Antigravity \u5BF9\u8BDD","aria-label":"\u5F15\u7528\u5230\u5BF9\u8BDD",onClick:()=>n.onAttachContext?.(r),children:[(0,ae.jsx)(Se,{name:"insert",size:13}),"\u5F15\u7528\u5230\u5BF9\u8BDD"]}),n?.onSendToChat&&(0,ae.jsxs)("button",{type:"button",className:"mc-btn mc-msg-action",title:"\u53D1\u9001\u6458\u8981\u7ED9 Antigravity \u5BF9\u8BDD","aria-label":"\u53D1\u7ED9 Antigravity",onClick:()=>n.onSendToChat?.(r),children:[(0,ae.jsx)(Se,{name:"send",size:13}),"\u53D1\u7ED9 Antigravity"]}),(0,ae.jsx)(Ir,{text:r,label:"\u590D\u5236\u56DE\u590D"})]})]}),(0,ae.jsx)(Gm,{text:r,actions:n})]});case"reasoning":{let o=r||(Array.isArray(t.summary)?t.summary.join(`
`):"");return o?(0,ae.jsxs)("details",{className:"mc-tool mc-reasoning",children:[(0,ae.jsxs)("summary",{children:["\u601D\u8003\u8FC7\u7A0B",o.length>0?(0,ae.jsxs)("small",{className:"mc-tool-meta",children:[o.length," \u5B57"]}):null]}),(0,ae.jsx)("div",{className:"mc-bubble",children:o})]}):null}case"toolCall":{let o=String(t.status??""),s=a?"\u8FD0\u884C\u4E2D":o==="completed"?"\u5DF2\u5B8C\u6210":o==="failed"||o==="denied"||o==="error"?"\u5931\u8D25":o,i=a?"running":o==="completed"?"ok":o==="failed"||o==="denied"||o==="error"?"error":"neutral",l=t.visibleOutput?String(t.visibleOutput):"";return(0,ae.jsxs)("details",{className:"mc-tool","data-state":i,children:[(0,ae.jsxs)("summary",{children:[(0,ae.jsx)("span",{className:"mc-tool-badge","data-state":i,children:s}),(0,ae.jsx)("span",{className:"mc-tool-title",children:String(t.displayLabel??t.tool??"\u5DE5\u5177")}),t.statusLine?(0,ae.jsx)("span",{className:"mc-tool-line",children:String(t.statusLine)}):null]}),l?(0,ae.jsxs)("div",{className:"mc-tool-output",children:[(0,ae.jsx)(Ir,{text:l,label:"\u590D\u5236\u5DE5\u5177\u8F93\u51FA"}),(0,ae.jsx)("pre",{children:l})]}):null]})}case"userShell":{let o=t.exitCode,s=o===0,i=t.visibleOutput?String(t.visibleOutput):"";return(0,ae.jsxs)("div",{className:"mc-tool mc-shell","data-state":o===void 0?"neutral":s?"ok":"error",children:[(0,ae.jsxs)("div",{className:"mc-shell-head",children:[(0,ae.jsx)(Se,{name:"terminal",size:14}),(0,ae.jsx)("code",{children:String(t.commandText??"")}),o!==void 0&&(0,ae.jsxs)("span",{className:"mc-tool-badge","data-state":s?"ok":"error",children:["exit ",String(o)]})]}),i?(0,ae.jsxs)("div",{className:"mc-tool-output",children:[(0,ae.jsx)(Ir,{text:i,label:"\u590D\u5236\u7EC8\u7AEF\u8F93\u51FA"}),(0,ae.jsx)("pre",{children:i})]}):null]})}case"compaction":return(0,ae.jsx)("div",{className:"mc-hint mc-compaction",children:"\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29"});default:{let o=String(t.fallbackText??r);return o?(0,ae.jsxs)("div",{className:"mc-item",children:[(0,ae.jsx)("div",{className:"mc-who",children:Wm[t.kind]??String(t.kind)}),(0,ae.jsx)("div",{className:"mc-bubble",children:o})]}):null}}});var dn=require("react");function ls(e){return(e?.kind==="userMessage"||e?.kind==="agentMessage")&&typeof e.text=="string"&&!!e.text.trim()&&e.status!=="inProgress"}function cs(e){return e.filter(ls).map(({kind:t,text:n})=>({kind:t,text:n}))}var qt=require("react");var Dr=e=>e.kind==="userMessage"?"\u4F60":"Muse";function Ql(e,t){let n=t.replace(/\s+/g," ").trim().replace(/[\\`*_{}[\]()<>#+.!|~-]/g,"\\$&"),r=e.map(a=>{let o=3;for(let i of a.text.matchAll(/\x60+/g))o=Math.max(o,i[0].length+1);let s="`".repeat(o);return"## "+Dr(a)+`

`+s+`text
`+a.text+`
`+s});return"# Muse Code \xB7 "+n+`

`+r.join(`

`)+`
`}function Jl(e,t){if(!t.length)return e;let n=t.map(r=>"> "+Dr(r)+`
> `+r.text.replace(/\r\n?|\n/g,`
> `));return(e?e+`

`:"")+`\u4EE5\u4E0B\u4E3A\u4E4B\u524D\u7684\u5BF9\u8BDD\u6458\u5F55\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002

`+n.join(`

`)+`

`}function ao(e,t){return new TextEncoder().encode(JSON.stringify({text:e.trim(),steer:!1,sessionId:t})).length<=64*1024}var Wn=require("react");var De=require("react/jsx-runtime");function ca(e){return new Date(e).toLocaleString("zh-CN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1,...new Date(e).getFullYear()!==new Date().getFullYear()?{year:"numeric"}:{}})}function _r({text:e,query:t}){let n=t?e.toLowerCase().indexOf(t.toLowerCase()):-1;return n<0?(0,De.jsx)(De.Fragment,{children:e}):(0,De.jsxs)(De.Fragment,{children:[e.slice(0,n),(0,De.jsx)("mark",{children:e.slice(n,n+t.length)}),e.slice(n+t.length)]})}async function Um(e){let t=URL.createObjectURL(new Blob([e],{type:"text/markdown;charset=utf-8"})),n=document.createElement("a");return n.href=t,n.download="Muse-"+new Date().toISOString().replace(/[:.]/g,"-")+".md",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),3e4),!0}function ec({entry:e,query:t,busy:n,canQuote:r,change:a,onBack:o,onFind:s,onQuote:i,exportFile:l}){let[c,m]=(0,Wn.useState)(""),[d,g]=(0,Wn.useState)(e.title),[b,y]=(0,Wn.useState)([]),[k,B]=(0,Wn.useState)(!1),[v,p]=(0,Wn.useState)(""),w=(0,Wn.useRef)(null),S=(0,Wn.useRef)(null),x=e.id==="current",U=e.messages,Q=U.filter((W,ee)=>b.includes(ee));(0,Wn.useEffect)(()=>{S.current?.focus({preventScroll:!0})},[e.id]),(0,Wn.useEffect)(()=>{w.current&&(w.current.scrollTop=0,t&&w.current.querySelector("mark")?.scrollIntoView({block:"center"}))},[t,e.id]);async function J(){B(!0),p("");try{await(l??Um)(Ql(U,e.title))&&p(l?"\u5DF2\u5BFC\u51FA Markdown":"\u5DF2\u8BF7\u6C42\u4E0B\u8F7D Markdown")}catch(W){p(W instanceof Error?W.message:"\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002")}finally{B(!1)}}return(0,De.jsxs)("section",{className:"mc-reader","aria-label":"\u4F1A\u8BDD\u9884\u89C8",onKeyDown:W=>{W.key!=="Escape"||W.nativeEvent.isComposing||c&&(W.stopPropagation(),m(""))},children:[(0,De.jsxs)("header",{className:"mc-reader-head",children:[(0,De.jsx)("button",{className:"mc-btn mc-list-back",type:"button",onClick:o,"aria-label":"\u8FD4\u56DE\u8BB0\u5F55\u5217\u8868",title:"\u8FD4\u56DE\u8BB0\u5F55\u5217\u8868",children:(0,De.jsx)(Se,{name:"list",size:18})}),(0,De.jsxs)("div",{className:"mc-reader-heading",children:[(0,De.jsx)("h2",{tabIndex:-1,ref:S,children:e.title}),(0,De.jsxs)("p",{children:[!x&&ca(e.savedAt)+" \xB7 ",U.length," \u6761\u6D88\u606F",e.model?" \xB7 "+e.model:""]})]}),!x&&!c&&(0,De.jsxs)("div",{className:"mc-record-controls",children:[(0,De.jsx)("button",{type:"button",className:"mc-btn",disabled:n,"aria-pressed":e.pinned,title:e.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876","aria-label":e.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876",onClick:()=>{a("pin",{pinned:!e.pinned})},children:(0,De.jsx)(Se,{name:"pin"})}),(0,De.jsx)("button",{type:"button",className:"mc-btn",disabled:n,title:"\u91CD\u547D\u540D","aria-label":"\u91CD\u547D\u540D",onClick:()=>{g(e.title),m("rename")},children:(0,De.jsx)(Se,{name:"edit"})}),(0,De.jsx)("button",{type:"button",className:"mc-btn",disabled:n,title:"\u5220\u9664\u8BB0\u5F55","aria-label":"\u5220\u9664\u8BB0\u5F55",onClick:()=>m("delete"),children:(0,De.jsx)(Se,{name:"trash"})})]})]}),c==="rename"&&(0,De.jsxs)("form",{className:"mc-record-edit",onSubmit:async W=>{W.preventDefault(),!n&&d.trim()&&await a("rename",{title:d})&&m("")},children:[(0,De.jsx)("input",{className:"mc-input","aria-label":"\u8BB0\u5F55\u6807\u9898",maxLength:80,autoFocus:!0,value:d,onChange:W=>g(W.target.value)}),(0,De.jsx)("button",{type:"button",className:"mc-btn",onClick:()=>m(""),children:"\u53D6\u6D88"}),(0,De.jsx)("button",{type:"submit",className:"mc-btn mc-primary",disabled:n||!d.trim(),children:"\u4FDD\u5B58"})]}),c==="delete"&&(0,De.jsxs)("div",{className:"mc-record-edit",role:"alert",children:[(0,De.jsx)("span",{children:"\u5220\u9664\u8FD9\u4EFD\u672C\u673A\u8BB0\u5F55\uFF1F\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002"}),(0,De.jsx)("button",{type:"button",className:"mc-btn",autoFocus:!0,onClick:()=>m(""),children:"\u53D6\u6D88"}),(0,De.jsx)("button",{type:"button",className:"mc-btn mc-stop",disabled:n,onClick:()=>{a("delete",{confirm:!0})},children:"\u786E\u8BA4\u5220\u9664"})]}),(0,De.jsxs)("div",{className:"mc-reader-body",ref:w,tabIndex:0,"aria-label":"\u5BF9\u8BDD\u6B63\u6587",children:[e.limited&&(0,De.jsx)("p",{className:"mc-hint",children:"\u4EC5\u5305\u542B\u90E8\u5206\u5386\u53F2\uFF0C\u8F83\u65E9\u6D88\u606F\u53EF\u80FD\u5DF2\u538B\u7F29\u6216\u79FB\u51FA\u4F1A\u8BDD\u7A97\u53E3\u3002"}),U.map((W,ee)=>(0,De.jsxs)("article",{"data-selected":b.includes(ee),children:[(0,De.jsxs)("div",{className:"mc-who",children:[r&&(0,De.jsx)("input",{type:"checkbox","aria-label":"\u9009\u62E9\u7B2C "+(ee+1)+" \u6761\u6D88\u606F",checked:b.includes(ee),onChange:le=>{let X=le.target.checked;y(z=>X?[...z,ee]:z.filter(oe=>oe!==ee))}}),(0,De.jsx)("strong",{"data-kind":W.kind,children:Dr(W)}),(0,De.jsx)(Ir,{text:W.text,label:"\u590D\u5236\u7B2C "+(ee+1)+" \u6761\u6D88\u606F"})]}),(0,De.jsx)("div",{className:"mc-bubble",children:(0,De.jsx)(_r,{text:W.text,query:t})})]},ee))]}),(0,De.jsxs)("footer",{className:"mc-reader-foot",children:[v&&(0,De.jsx)("p",{role:"status",children:v}),(0,De.jsxs)("div",{className:"mc-record-controls",children:[(0,De.jsxs)("button",{type:"button",className:"mc-btn",disabled:k,onClick:J,children:[(0,De.jsx)(Se,{name:"download"}),"\u5BFC\u51FA Markdown"]}),!x&&(0,De.jsxs)("button",{type:"button",className:"mc-btn",disabled:n,onClick:s,children:[(0,De.jsx)(Se,{name:"resume"}),"\u67E5\u627E\u539F\u4F1A\u8BDD"]}),r&&(0,De.jsxs)("button",{type:"button",className:"mc-btn mc-primary",disabled:!Q.length||n,onClick:()=>i(Q),children:["\u5F15\u7528\u5230\u8349\u7A3F",Q.length?" ("+Q.length+")":""]})]}),(0,De.jsx)("p",{children:r?"\u52FE\u9009\u6D88\u606F\u540E\u8FFD\u52A0\u5230\u8349\u7A3F\uFF0C\u53D1\u9001\u524D\u53EF\u4EE5\u7F16\u8F91\u3002":"\u5F00\u542F\u4F1A\u8BDD\u5E76\u7B49\u5F85\u7A7A\u95F2\u540E\uFF0C\u53EF\u5F15\u7528\u6D88\u606F\u5230\u8349\u7A3F\u3002"})]})]})}var Re=require("react/jsx-runtime"),us=Et+"/sessions",tc=e=>Number.isFinite(Date.parse(e))?ca(Date.parse(e)):"\u65F6\u95F4\u672A\u77E5",ds=e=>e instanceof Error?e.message:String(e),nc=e=>e.modelId||(e.providerId==="echo"?"Echo \xB7 \u79BB\u7EBF":e.providerId);function rc(e){return e.budget?.locked?"\u8BF7\u5148\u89E3\u9664\u82B1\u8D39\u9501\u5B9A\u3002":e.disconnected?"\u7B49\u5F85\u4E0E\u5BBF\u4E3B\u91CD\u65B0\u8FDE\u63A5\u3002":e.status==="running"||e.status==="starting"?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u518D\u6062\u590D\u3002":e.approvals.length||e.questions.length?"\u8BF7\u5148\u5904\u7406\u5F53\u524D\u4F1A\u8BDD\u7684\u5BA1\u6279\u548C\u63D0\u95EE\u3002":""}function Hm({entry:e,workspace:t,snapshot:n,shared:r,onBack:a,onResume:o,confirming:s,confirm:i}){let l=n.resumingNative,c=rc(n),m=(0,qt.useRef)(null),d=(0,qt.useRef)(null),g=(0,qt.useRef)(null),b=(0,qt.useRef)(!1);return(0,qt.useEffect)(()=>{m.current?.focus({preventScroll:!0})},[e.id]),(0,qt.useEffect)(()=>{s?d.current?.focus():b.current&&g.current?.focus(),b.current=s},[s]),(0,Re.jsxs)("section",{className:"mc-reader mc-native-preview","aria-label":"Muse \u4F1A\u8BDD\u9884\u89C8",children:[(0,Re.jsxs)("header",{className:"mc-reader-head",children:[(0,Re.jsx)("button",{type:"button",className:"mc-btn mc-list-back","aria-label":"\u8FD4\u56DE\u4F1A\u8BDD\u5217\u8868",onClick:a,disabled:l,children:(0,Re.jsx)(Se,{name:"list",size:18})}),(0,Re.jsxs)("div",{className:"mc-reader-heading",children:[(0,Re.jsx)("h2",{tabIndex:-1,ref:m,children:e.title}),(0,Re.jsxs)("p",{children:[tc(e.updatedAt)," \xB7 ",e.turnCount," \u8F6E \xB7 ",nc(e)]})]})]}),(0,Re.jsxs)("div",{className:"mc-reader-body",tabIndex:0,"aria-label":"\u539F\u4F1A\u8BDD\u6700\u8FD1\u7684\u6D88\u606F",children:[e.limited&&(0,Re.jsx)("p",{className:"mc-hint",children:"\u8FD9\u91CC\u53EA\u9884\u89C8\u90E8\u5206\u6D88\u606F\u3002\u6062\u590D\u65F6\u7531 Muse \u52A0\u8F7D\u539F\u4F1A\u8BDD\u3002"}),!e.messages.length&&(0,Re.jsx)("p",{className:"mc-hint",children:"CLI \u672A\u8FD4\u56DE\u53EF\u9884\u89C8\u7684\u6D88\u606F\u3002\u8BF7\u6838\u5BF9\u4F1A\u8BDD\u7F16\u53F7\u548C\u9879\u76EE\u3002"}),e.messages.map((y,k)=>(0,Re.jsxs)("article",{children:[(0,Re.jsx)("div",{className:"mc-who",children:(0,Re.jsx)("strong",{"data-kind":y.kind,children:Dr(y)})}),(0,Re.jsx)("div",{className:"mc-bubble",children:y.text})]},k))]},e.id),(0,Re.jsxs)("footer",{className:"mc-reader-foot mc-resume-foot",children:[s?(0,Re.jsxs)("div",{className:"mc-resume-confirm",children:[(0,Re.jsx)("strong",{children:n.session?"\u7ED3\u675F\u5F53\u524D\u4F1A\u8BDD\u5E76\u6062\u590D\u8FD9\u6761\u4F1A\u8BDD\uFF1F":"\u5728\u6B64\u9879\u76EE\u6062\u590D\u539F\u4F1A\u8BDD\uFF1F"}),(0,Re.jsx)("p",{className:"mc-native-path",children:t}),(0,Re.jsxs)("p",{children:["\u5C06\u6CBF\u7528\u539F\u4F1A\u8BDD\u7684\u4E0A\u4E0B\u6587\u548C\u6743\u9650\u3002",e.queued?"\u539F\u4F1A\u8BDD\u6709 "+e.queued+" \u9879\u6392\u961F\u4EFB\u52A1\uFF0C\u53EF\u80FD\u7EE7\u7EED\u8FD0\u884C\u5E76\u4EA7\u751F\u8D39\u7528\u3002":"\u540E\u7EED\u4EFB\u52A1\u53EF\u80FD\u4EA7\u751F\u8D39\u7528\u3002",n.enabled&&"\u672A\u53D1\u9001\u7684\u8349\u7A3F\u4F1A\u4FDD\u7559\u3002"]}),r&&(0,Re.jsx)("p",{children:"\u6062\u590D\u540E\uFF0CHarness \u4E3B\u804A\u5929\u5DE5\u5177\u53EF\u8BFB\u53D6\u5E76\u7EE7\u7EED\u6B64\u4F1A\u8BDD\u3002"}),e.approvalMode==="allowAll"&&(0,Re.jsx)("p",{className:"mc-error",role:"alert",children:"\u539F\u4F1A\u8BDD\u4E3A\u5168\u90E8\u5141\u8BB8\u6A21\u5F0F\uFF0C\u547D\u4EE4\u53EF\u80FD\u4E0D\u7ECF\u9010\u6761\u5BA1\u6279\u76F4\u63A5\u6267\u884C\u3002"}),n.disableSandbox&&(0,Re.jsx)("p",{className:"mc-error",role:"alert",children:"\u5F53\u524D\u5DF2\u5173\u95ED\u6C99\u7BB1\uFF0C\u547D\u4EE4\u53EF\u80FD\u76F4\u63A5\u6267\u884C\u3002"}),(0,Re.jsxs)("div",{className:"mc-record-controls",children:[(0,Re.jsx)("button",{className:"mc-btn",type:"button",ref:d,disabled:l,onClick:()=>i(!1),children:"\u53D6\u6D88"}),(0,Re.jsx)("button",{className:"mc-btn mc-primary",type:"button",disabled:l||!!c,onClick:o,children:l?"\u6B63\u5728\u6062\u590D\u2026":"\u786E\u8BA4\u6062\u590D"})]})]}):(0,Re.jsxs)("div",{className:"mc-record-controls",children:[(0,Re.jsxs)("span",{className:"mc-session-id",title:e.id,children:["ID \xB7 ",e.id]}),(0,Re.jsxs)("button",{className:"mc-btn mc-primary",type:"button",ref:g,disabled:!!c||l,onClick:()=>i(!0),children:[(0,Re.jsx)(Se,{name:"resume"}),"\u6062\u590D\u6B64\u4F1A\u8BDD"]})]}),c&&(0,Re.jsx)("p",{role:"status",children:c})]})]})}function ac({snapshot:e,workspace:t,sourceSessionId:n,recordId:r,shared:a,close:o}){let[s,i]=(0,qt.useState)(t),[l,c]=(0,qt.useState)([]),[m,d]=(0,qt.useState)(null),[g,b]=(0,qt.useState)(),[y,k]=(0,qt.useState)(""),[B,v]=(0,qt.useState)(""),[p,w]=(0,qt.useState)(""),[S,x]=(0,qt.useState)(""),[U,Q]=(0,qt.useState)(!1),J=(0,qt.useRef)(null),W=(0,qt.useRef)(0),ee=(0,qt.useRef)(!1),le=!!e.resumingNative,X=y.trim().toLowerCase(),z=l.filter(A=>[A.title,A.id,A.modelId??""].some(I=>I.toLowerCase().includes(X)));async function oe(A,I){if(ee.current)return;let ge=++W.current;Q(!1),w(""),x(""),b(void 0),v("\u6B63\u5728\u8BFB\u53D6\u539F\u4F1A\u8BDD\u2026");try{let F=await St(us,{action:"preview",workspace:I,id:A.id,providerId:A.providerId,sourceSessionId:n});W.current===ge&&b(F.entry)}catch(F){W.current===ge&&w(ds(F))}finally{W.current===ge&&v("")}}async function j(A){if(ee.current)return;let I=++W.current;w(""),x(""),v("\u6B63\u5728\u67E5\u627E Muse \u4F1A\u8BDD\u2026"),A||(c([]),b(void 0),d(null),Q(!1));try{let ge=await St(us,{action:"list",workspace:s,sourceSessionId:n,cursor:A??void 0});if(I!==W.current)return;i(ge.workspace),d(ge.nextCursor??null);let F=[...A?l:[],...ge.sessions];if(c([...new Map(F.map(L=>[L.id,L])).values()]),r){let L=F.find(O=>O.recordId===r);L&&L.id===e.session?.sessionId?x("\u8BE5\u526F\u672C\u5BF9\u5E94\u7684 Muse \u4F1A\u8BDD\u5DF2\u6253\u5F00\u3002"):L&&!L.occupied?await oe(L,ge.workspace):x(L?"\u539F\u4F1A\u8BDD\u6B63\u5728\u8FD0\u884C\uFF0C\u8BF7\u5728\u539F\u7A97\u53E3\u7ED3\u675F\u4EFB\u52A1\u540E\u518D\u8BD5\u3002":ge.nextCursor?"\u8FD9\u4E00\u9875\u672A\u627E\u5230\u5BF9\u5E94\u4F1A\u8BDD\u3002\u53EF\u52A0\u8F7D\u66F4\u591A\u7EE7\u7EED\u67E5\u627E\u3002":"\u672A\u627E\u5230\u5BF9\u5E94\u7684 Muse \u65E5\u5FD7\u3002\u672C\u673A\u526F\u672C\u4ECD\u53EF\u67E5\u770B\u548C\u5F15\u7528\u3002")}}catch(ge){I===W.current&&w(ds(ge))}finally{I===W.current&&v("")}}(0,qt.useEffect)(()=>(j(),()=>{W.current++}),[t,r,n]),(0,qt.useEffect)(()=>{g||J.current?.focus()},[g?.id]);async function M(){if(!g||!U||ee.current||rc(e))return;ee.current=!0,w("");let A=e.session?.sessionId??null;rt.patch({resumingNative:!0});try{let I=await St(us,{action:"resume",id:g.id,providerId:g.providerId,workspace:s,sourceSessionId:n,confirm:!0,expectedSessionId:A,confirmUnsandboxed:e.disableSandbox===!0});if(!I.snapshot?.session?.resumed||I.snapshot.session.sessionId!==g.id)throw new Error("\u672A\u80FD\u786E\u8BA4\u539F\u4F1A\u8BDD\u7F16\u53F7\uFF0C\u8BF7\u5237\u65B0\u67E5\u770B\u72B6\u6001\u3002");(rt.get().session?.sessionId??null)===A&&rt.patch(I.snapshot)}catch(I){Q(!1),w(ds(I))}finally{rt.patch({resumingNative:!1}),ee.current=!1}}let D=()=>{W.current++,b(void 0),Q(!1),v(""),w("")};return(0,Re.jsxs)("div",{className:"mc-native",onKeyDown:A=>{if(!A.nativeEvent.isComposing){if(A.key==="Escape"){if(A.stopPropagation(),le)return;U?Q(!1):g?D():y?k(""):o()}(A.ctrlKey||A.metaKey)&&A.key.toLowerCase()==="f"&&!le&&(A.preventDefault(),A.stopPropagation(),D(),J.current?.select())}},children:[p&&(0,Re.jsx)("div",{className:"mc-error mc-native-notice",role:"alert",children:p}),S&&(0,Re.jsx)("div",{className:"mc-hint mc-native-notice",role:"status",children:S}),(0,Re.jsxs)("div",{className:"mc-archive-layout","data-reading":!!g,children:[(0,Re.jsxs)("section",{className:"mc-record-list","aria-label":"Muse \u539F\u751F\u4F1A\u8BDD",children:[(0,Re.jsxs)("div",{className:"mc-record-search",children:[(0,Re.jsx)(Se,{name:"search"}),(0,Re.jsx)("input",{type:"search",className:"mc-input",ref:J,"aria-label":"\u641C\u7D22\u5DF2\u52A0\u8F7D\u7684 Muse \u4F1A\u8BDD",placeholder:"\u641C\u7D22\u6807\u9898\u3001\u6A21\u578B\u6216\u7F16\u53F7",maxLength:120,value:y,onChange:A=>k(A.target.value),disabled:le})]}),(0,Re.jsxs)("div",{className:"mc-record-caption",role:"status",children:[(0,Re.jsx)("span",{children:B||(X?"\u5339\u914D "+z.length+" \u6761":"\u5F53\u524D\u9879\u76EE \xB7 "+l.length+" \u6761")}),(0,Re.jsx)("button",{type:"button",className:"mc-btn",disabled:!!B||le,onClick:()=>{j()},"aria-label":"\u5237\u65B0 Muse \u4F1A\u8BDD",title:"\u5237\u65B0 Muse \u4F1A\u8BDD",children:(0,Re.jsx)(Se,{name:"refresh"})})]}),(0,Re.jsxs)("div",{className:"mc-record-rows","aria-busy":!!B,children:[z.map(A=>{let I=A.id===e.session?.sessionId;return(0,Re.jsxs)("button",{className:"mc-btn mc-record-row","data-native":A.id,type:"button",title:A.id,"aria-current":A.id===g?.id,disabled:le||I||A.occupied||!!B,onClick:()=>{oe(A,s)},children:[(0,Re.jsxs)("span",{className:"mc-record-name",children:[(0,Re.jsx)("strong",{children:(0,Re.jsx)(_r,{text:A.title,query:X})}),(I||A.occupied)&&(0,Re.jsx)("small",{children:I?"\u5F53\u524D":"\u8FD0\u884C\u4E2D"})]}),(0,Re.jsx)("span",{className:"mc-record-preview",children:nc(A)}),(0,Re.jsxs)("small",{children:[tc(A.updatedAt)," \xB7 ",A.turnCount," \u8F6E"]})]},A.id)}),!B&&!z.length&&!p&&(0,Re.jsx)("p",{className:"mc-hint",children:X?"\u5DF2\u52A0\u8F7D\u7684\u4F1A\u8BDD\u4E2D\u6CA1\u6709\u5339\u914D\u9879\u3002":"\u8FD9\u4E2A\u9879\u76EE\u8FD8\u6CA1\u6709\u53EF\u6062\u590D\u7684 Muse \u4F1A\u8BDD\u3002"}),m&&(0,Re.jsx)("button",{type:"button",className:"mc-btn mc-more-sessions",disabled:!!B||le,onClick:()=>{j(m)},children:"\u52A0\u8F7D\u66F4\u591A"})]})]}),g?(0,Re.jsx)(Hm,{entry:g,workspace:s,snapshot:e,onBack:D,onResume:M,confirming:U,confirm:Q,shared:a}):(0,Re.jsxs)("div",{className:"mc-record-blank",children:[(0,Re.jsx)(Se,{name:"resume",size:28}),(0,Re.jsx)("h2",{children:"\u7EE7\u7EED\u4E4B\u524D\u7684\u5DE5\u4F5C"}),(0,Re.jsx)("p",{children:"\u9009\u62E9\u4E00\u6761 Muse \u4F1A\u8BDD\uFF0C\u9884\u89C8\u6D88\u606F\u5E76\u6062\u590D\u539F\u4E0A\u4E0B\u6587\u3002"})]})]})]})}var Ce=require("react/jsx-runtime");function ms(e){return e instanceof Error?e.message:String(e)}function qm({entry:e,active:t,query:n,open:r}){return(0,Ce.jsxs)("button",{type:"button","data-record":e.id,className:"mc-btn mc-record-row","aria-current":t,onClick:r,children:[(0,Ce.jsxs)("span",{className:"mc-record-name",children:[e.pinned&&(0,Ce.jsx)("span",{"aria-label":"\u5DF2\u7F6E\u9876",children:(0,Ce.jsx)(Se,{name:"pin",size:13})}),(0,Ce.jsx)("strong",{children:(0,Ce.jsx)(_r,{text:e.title,query:n})})]}),(0,Ce.jsx)("span",{className:"mc-record-preview",children:(0,Ce.jsx)(_r,{text:e.preview,query:n})}),(0,Ce.jsxs)("small",{children:[ca(e.savedAt)," \xB7 ",e.count," \u6761\u6D88\u606F"]})]})}function oc({snapshot:e,workspace:t,sessionId:n,draft:r,close:a,applyDraft:o,exportFile:s,startNative:i,desktop:l}){let[c,m]=(0,dn.useState)(i),[d,g]=(0,dn.useState)(),[b,y]=(0,dn.useState)(""),[k,B]=(0,dn.useState)(),[v,p]=(0,dn.useState)(),[w,S]=(0,dn.useState)(!1),[x,U]=(0,dn.useState)(!0),[Q,J]=(0,dn.useState)(0),[W,ee]=(0,dn.useState)(""),[le,X]=(0,dn.useState)(""),z=(0,dn.useRef)(null),oe=(0,dn.useRef)(0),j=(0,dn.useRef)(!1),M=b.trim(),D=e.enabled&&!!e.session,A=D&&e.status==="idle"&&!e.disconnected,I=A&&!e.budget?.locked&&!e.approvals.length&&!e.questions.length,ge=A&&e.items.some(ls),F=Et+"/history",L=e.session?.sessionId;(0,dn.useEffect)(()=>{if(c||!t){U(!1);return}let ne=!1;U(!0);let ve=async()=>{try{let ce=await St(F,{action:"list",workspace:t,query:M});ne||B(ce)}catch(ce){ne||(ee(ms(ce)),B(void 0))}finally{ne||U(!1)}},G=M?setTimeout(ve,180):void 0;return G||ve(),()=>{ne=!0,clearTimeout(G)}},[t,M,Q,e.historySaved,c]),(0,dn.useEffect)(()=>{v||z.current?.focus()},[v?.id,c]);function O(){oe.current++,p(void 0),X(""),ee("")}async function fe(ne){if(j.current)return;let ve=++oe.current;if(ee(""),X(""),ne==="current"){let G=cs(e.items);if(!G.length)return ee("\u6682\u65E0\u5B8C\u6574\u6D88\u606F\u3002");p({id:ne,title:"\u5F53\u524D\u4F1A\u8BDD",savedAt:Date.now(),pinned:!1,messages:G,count:G.length,preview:"",limited:e.items.length>=400||!!e.session.historyLimited,model:e.session.modelId});return}try{let G=await St(F,{action:"read",workspace:t,id:ne});oe.current===ve&&p(G.entry)}catch(G){oe.current===ve&&ee(ms(G))}}async function be(ne,ve={}){if(j.current)return!1;j.current=!0,oe.current++,S(!0),ee(""),X("");try{let ce=ne==="auto"||ne==="save"?{sessionId:L}:{id:v?.id},Me=await St(F,{action:ne,workspace:t,...ce,...ve});return ne==="auto"?(rt.get().session?.sessionId===L&&rt.patch({historyAuto:Me.auto,historyError:null}),X(Me.auto?"\u4ECE\u672C\u8F6E\u7ED3\u675F\u8D77\u81EA\u52A8\u4FDD\u5B58":"\u5DF2\u5173\u95ED\u672C\u6B21\u81EA\u52A8\u4FDD\u5B58")):(ne==="delete"?(O(),X("\u5DF2\u5220\u9664\u672C\u673A\u8BB0\u5F55")):ne==="save"?(y(""),X("\u5DF2\u4FDD\u5B58\u5230\u5F53\u524D\u9879\u76EE"),v?.id===Me.entry.id&&p(void 0)):p(_e=>_e&&_e.id===Me.entry.id?{..._e,...Me.entry}:_e),J(_e=>_e+1)),!0}catch(G){return ee(ms(G)),!1}finally{j.current=!1,S(!1)}}function E(ne){let ve=Jl(r,ne);if(!ao(ve,n))return ee("\u52A0\u5165\u540E\u8349\u7A3F\u8D85\u8FC7 64 KiB\uFF0C\u8BF7\u5C11\u9009\u51E0\u6761\u6D88\u606F\u3002");I&&rt.get().session?.sessionId===L&&o(ve)}return(0,Ce.jsxs)("section",{className:"mc-archive","aria-label":"\u9879\u76EE\u4F1A\u8BDD\u8BB0\u5F55",onKeyDown:ne=>{if(!ne.nativeEvent.isComposing){if(e.resumingNative){ne.stopPropagation();return}c||(ne.key==="Escape"&&(ne.stopPropagation(),v?O():M?y(""):a()),(ne.metaKey||ne.ctrlKey)&&ne.key.toLowerCase()==="f"&&(ne.preventDefault(),O(),z.current?.select()))}},children:[(0,Ce.jsxs)("header",{className:"mc-head",children:[(0,Ce.jsx)("button",{className:"mc-btn mc-back",type:"button","aria-label":"\u8FD4\u56DE\u4F1A\u8BDD",onClick:a,disabled:e.resumingNative,children:(0,Ce.jsx)(Se,{name:"back",size:19})}),(0,Ce.jsx)("strong",{children:"\u4F1A\u8BDD\u8BB0\u5F55"}),t&&(0,Ce.jsx)("span",{className:"mc-record-project",title:t,children:t.split(/[\\/]/).filter(Boolean).pop()||t}),(0,Ce.jsx)("button",{type:"button",className:"mc-btn mc-settings-btn",onClick:a,disabled:e.resumingNative,children:"\u5B8C\u6210"})]}),(0,Ce.jsxs)("div",{className:"mc-record-tabs",role:"group","aria-label":"\u4F1A\u8BDD\u6765\u6E90",children:[(0,Ce.jsxs)("button",{type:"button",className:"mc-btn","aria-pressed":!c,disabled:e.resumingNative,onClick:()=>{m(!1),g(void 0)},children:[(0,Ce.jsx)(Se,{name:"save"}),"\u672C\u673A\u526F\u672C"]}),(0,Ce.jsxs)("button",{type:"button",className:"mc-btn","aria-pressed":c,disabled:w||!t&&l||e.resumingNative,onClick:()=>m(!0),children:[(0,Ce.jsx)(Se,{name:"resume"}),"Muse \u4F1A\u8BDD"]}),(0,Ce.jsx)("span",{children:c?"\u4ECE Muse CLI \u6062\u590D\u539F\u4E0A\u4E0B\u6587":"\u67E5\u770B\u5DF2\u4FDD\u5B58\u7684\u6D88\u606F"})]}),c?(0,Ce.jsx)(ac,{snapshot:e,workspace:t,sourceSessionId:n,recordId:d,shared:!l,close:a}):(0,Ce.jsxs)(Ce.Fragment,{children:[(W||e.historyError)&&(0,Ce.jsxs)("div",{role:"alert",className:"mc-error",children:[W||e.historyError,(0,Ce.jsx)("button",{type:"button",className:"mc-btn",onClick:()=>{ee(""),rt.patch({historyError:null}),J(ne=>ne+1)},children:"\u5237\u65B0\u5217\u8868"})]}),le&&(0,Ce.jsx)("div",{role:"status",className:"mc-record-success",children:le}),t?(0,Ce.jsxs)("div",{className:"mc-archive-layout","data-reading":!!v,children:[(0,Ce.jsxs)("div",{className:"mc-record-list",children:[D&&(0,Ce.jsxs)("section",{className:"mc-record-live",children:[(0,Ce.jsxs)("div",{className:"mc-record-controls",children:[(0,Ce.jsxs)("button",{type:"button",className:"mc-btn",disabled:!ge||w,onClick:()=>{fe("current")},children:[(0,Ce.jsx)(Se,{name:"conversation"}),"\u5F53\u524D\u4F1A\u8BDD"]}),(0,Ce.jsxs)("button",{className:"mc-btn mc-primary",type:"button",disabled:!ge||w,onClick:()=>{be("save")},children:[(0,Ce.jsx)(Se,{name:"save"}),"\u4FDD\u5B58\u4F1A\u8BDD"]})]}),(0,Ce.jsxs)("label",{children:[(0,Ce.jsx)("input",{type:"checkbox",checked:!!e.historyAuto,disabled:w||e.disconnected,onChange:ne=>{be("auto",{enabled:ne.target.checked})}}),"\u672C\u6B21\u4F1A\u8BDD\u6BCF\u8F6E\u7ED3\u675F\u540E\u81EA\u52A8\u4FDD\u5B58"]}),(0,Ce.jsx)("p",{children:"\u4EC5\u5728\u672C\u673A\u4FDD\u5B58\u4F60\u7684\u6D88\u606F\u548C Muse \u56DE\u590D\u3002\u518D\u6B21\u4FDD\u5B58\u4F1A\u66F4\u65B0\u540C\u4E00\u6761\u8BB0\u5F55\u3002"})]}),(0,Ce.jsxs)("div",{className:"mc-record-search",children:[(0,Ce.jsx)(Se,{name:"search"}),(0,Ce.jsx)("input",{type:"search",className:"mc-input",ref:z,placeholder:"\u641C\u7D22\u6807\u9898\u6216\u6B63\u6587","aria-label":"\u641C\u7D22\u4F1A\u8BDD\u6807\u9898\u548C\u6B63\u6587",value:b,maxLength:120,onChange:ne=>{y(ne.target.value),X("")}})]}),(0,Ce.jsxs)("div",{className:"mc-record-caption",role:"status",children:[x?"\u6B63\u5728\u67E5\u627E\u2026":M?"\u627E\u5230 "+(k?.entries?.length??0)+" \u6761":"\u672C\u673A\u8BB0\u5F55",k&&(0,Ce.jsxs)("span",{children:[k.total," / ",k.limit]})]}),(0,Ce.jsxs)("div",{className:"mc-record-rows","aria-busy":x,children:[!!k?.unreadable&&(0,Ce.jsxs)("p",{className:"mc-error",children:["\u6709 ",k.unreadable," \u6761\u8BB0\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u539F\u6587\u4EF6\u5DF2\u4FDD\u7559\u3002"]}),k?.entries?.map(ne=>(0,Ce.jsx)(qm,{entry:ne,active:v?.id===ne.id,query:M,open:()=>{fe(ne.id)}},ne.id)),!x&&k&&!k.entries?.length&&(0,Ce.jsx)("p",{className:"mc-hint",children:M?"\u6CA1\u6709\u5339\u914D\u7684\u8BB0\u5F55\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\u3002":"\u8FD9\u4E2A\u9879\u76EE\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u4F1A\u8BDD\u3002"})]})]}),v?(0,Ce.jsx)(ec,{entry:v,query:M,onBack:O,onFind:()=>{g(v.id),m(!0)},busy:w,canQuote:I,change:be,exportFile:s,onQuote:E},v.id):(0,Ce.jsxs)("div",{className:"mc-record-blank",children:[(0,Ce.jsx)(Se,{name:"history",size:28}),(0,Ce.jsx)("h2",{children:"\u5728\u8FD9\u91CC\u56DE\u987E\u5BF9\u8BDD"}),(0,Ce.jsx)("p",{children:"\u4ECE\u5DE6\u4FA7\u9009\u62E9\u4E00\u6761\u8BB0\u5F55\uFF0C\u67E5\u770B\u3001\u5BFC\u51FA\u6216\u5F15\u7528\u6D88\u606F\u3002"})]})]}):(0,Ce.jsxs)("div",{className:"mc-off",children:[(0,Ce.jsx)(Se,{name:"folder",size:28}),(0,Ce.jsx)("p",{children:"\u8BF7\u5148\u9009\u62E9\u9879\u76EE\uFF0C\u518D\u67E5\u770B\u8FD9\u4E2A\u9879\u76EE\u7684\u672C\u673A\u8BB0\u5F55\u3002"})]})]})]})}var Z=require("react/jsx-runtime"),Xm={idle:"\u7A7A\u95F2",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",error:"\u51FA\u9519",off:"\u5DF2\u5173\u95ED"},Vm=64*1024,Km=16*1024,jm=30,sc="\u6253\u5F00 Muse Code \u7684 GitHub \u4ED3\u5E93\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u7684 Star \u652F\u6301\u9879\u76EE",ic=typeof TextEncoder<"u"?new TextEncoder:null;function Ym(e){return ic?ic.encode(e).length:e.length*3}function ua(e){return e instanceof Error?e.message:String(e)}function Zm(e){let t=Number(e);if(!Number.isFinite(t)||t<0)return"";if(t<1e3)return`${Math.round(t)}ms`;let n=t/1e3;if(n<60)return`${n.toFixed(n<10?1:0)}s`;let r=Math.floor(n/60),a=Math.round(n%60);return`${r}m${a}s`}function Qm(e,t){let n=[{id:"model",cmd:"/model",label:"\u5207\u6362\u6A21\u578B",hint:"\u6253\u5F00\u6A21\u578B\u9009\u62E9\u5668"},{id:"effort",cmd:"/effort",label:"\u63A8\u7406\u6863\u4F4D",hint:"\u8C03\u6574\u601D\u8003\u5F3A\u5EA6"},{id:"mode",cmd:"/mode",label:"\u5BA1\u6279\u6A21\u5F0F",hint:"\u4FEE\u6539\u5DE5\u5177\u6267\u884C\u5BA1\u6279\u89C4\u5219"},{id:"workspace",cmd:"/workspace",label:"\u5207\u6362\u5DE5\u4F5C\u533A",hint:"\u9009\u62E9\u9879\u76EE\u76EE\u5F55\u6216\u6700\u8FD1\u9879\u76EE"},{id:"records",cmd:"/records",label:"\u672C\u673A\u8BB0\u5F55",hint:"\u6D4F\u89C8\u3001\u641C\u7D22\u548C\u5BFC\u51FA\u526F\u672C"},{id:"resume",cmd:"/resume",label:"\u6062\u590D\u4F1A\u8BDD",hint:"\u4ECE\u539F\u751F Muse \u65E5\u5FD7\u7EE7\u7EED"},{id:"budget",cmd:"/budget",label:"\u82B1\u8D39\u7BA1\u7406",hint:"\u67E5\u770B\u82B1\u8D39\u6392\u884C\u4E0E\u8C03\u6574\u4E0A\u9650"},{id:"cli",cmd:"/cli",label:"CLI \u8BCA\u65AD",hint:"\u68C0\u67E5\u7248\u672C\u3001\u989D\u5EA6\u4E0E\u672C\u673A\u4F1A\u8BDD"}];return e&&n.unshift({id:"stop",cmd:"/stop",label:"\u505C\u6B62\u56DE\u5408",hint:"\u6253\u65AD\u5F53\u524D\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1"}),t&&!e&&n.push({id:"new",cmd:"/new",label:"\u65B0\u4F1A\u8BDD",hint:"\u7ED3\u675F\u5F53\u524D\u5E76\u91CD\u65B0\u5F00\u542F\u4F1A\u8BDD"}),n}function Jm({snapshot:e,sessionId:t,onOpen:n,onAction:r,onSent:a,input:o,draft:s,setDraft:i,desktop:l,antigravity:c}){let[m,d]=(0,ct.useState)(""),[g,b]=(0,ct.useState)(!1),[y,k]=(0,ct.useState)(!1),[B,v]=(0,ct.useState)(0),[p,w]=(0,ct.useState)([]),[S,x]=(0,ct.useState)(-1),U=(0,ct.useRef)(""),Q=(0,ct.useRef)(!1),J=e.status==="running",W=e.enabled===!0&&!!e.session,ee=e.budget?.locked,le=ee||e.disconnected||e.status==="starting"||e.resumingNative,X=e.session?.providerId==="echo"?"Echo \xB7 \u79BB\u7EBF":e.session?.modelId??e.modelIdPref??"\u9ED8\u8BA4\u6A21\u578B",z=no.find(G=>G.value===e.session?.approvalMode),oe=e.session?.workspaceRoot??e.workspacePref??"",j=c?"\u9009\u62E9\u9879\u76EE":"\u8DDF\u968F DSH",M=oe.split(/[\\/]/).filter(Boolean).pop()??j,D=s.length>4e3?Ym(s):0,A=s.startsWith("/")&&!s.includes(`
`)&&!le,I=A?(()=>{let G=s.slice(1).trim().toLowerCase();return Qm(J,W).filter(ce=>!G||ce.cmd.slice(1).startsWith(G)||ce.label.includes(G))})():[];(0,ct.useEffect)(()=>{v(0)},[s]);let ge=z&&(0,Z.jsxs)("button",{type:"button",className:"mc-btn mc-mode-button","data-shortcut":"mode",onClick:()=>n("mode"),title:z.label,children:[(0,Z.jsx)(Se,{name:"mode",size:15}),z.short]});async function F(G){if(i(""),d(""),G.id==="stop"){k(!0);try{await St(Et+"/interrupt")}catch(ce){d(ua(ce))}finally{k(!1)}return}if(G.id==="new"){try{await St(Et+"/enable",{enabled:!1,sessionId:t});let ce=await St(Et+"/enable",{enabled:!0,sessionId:t});ce.snapshot&&rt.patch(ce.snapshot)}catch(ce){d(ua(ce))}return}if(G.id==="budget"){r?.("budget");return}if(G.id==="resume"){n("native");return}n(G.id)}async function L(){if(Q.current||le||!s.trim())return;if(!ao(s,t))return d("\u4EFB\u52A1\u8D85\u8FC7 64 KiB\uFF0C\u8BF7\u5220\u51CF\u540E\u518D\u53D1\u9001\u3002");let G=s.trim();Q.current=!0,b(!0),d("");try{await St(Et+"/prompt",{text:G,steer:J,sessionId:t}),w(ce=>(ce[0]===G?ce:[G,...ce.filter(_e=>_e!==G)]).slice(0,jm)),x(-1),U.current="",i(ce=>ce===s?"":ce),rt.patch({lastError:null}),a()}catch(ce){d(ua(ce))}finally{Q.current=!1,b(!1)}}let O=e.usage?.usedTokens,fe=e.usage?.windowTokens,be=String(e.usage?.pressure??"").toLowerCase(),E=O!=null&&fe>0?Math.min(1,Math.max(0,O/fe)):null,ne=be==="critical"||E!==null&&E>=.9?"danger":be==="high"||E!==null&&E>=.7?"warn":"ok",ve=Zm(e.lastTurn?.durationMs);return(0,Z.jsxs)("div",{className:"mc-compose",children:[m||e.lastError?(0,Z.jsx)("div",{className:"mc-error",role:"alert",children:m||String(e.lastError)}):null,!l&&(0,Z.jsxs)("div",{className:"mc-context",children:[(0,Z.jsxs)("button",{type:"button",className:"mc-btn","data-shortcut":"workspace",title:oe||j,"aria-label":"\u5207\u6362\u5DE5\u4F5C\u533A\uFF0C\u5F53\u524D\u4E3A "+M,onClick:()=>n("workspace"),children:[(0,Z.jsx)(Se,{name:"folder",size:15}),(0,Z.jsx)("span",{children:M})]}),ge]}),A&&I.length>0&&(0,Z.jsx)("div",{className:"mc-slash",role:"listbox","aria-label":"\u5FEB\u6377\u547D\u4EE4",children:I.map((G,ce)=>(0,Z.jsxs)("button",{type:"button",role:"option","aria-selected":ce===B,className:"mc-btn mc-slash-item",onClick:()=>{F(G)},children:[(0,Z.jsx)("code",{children:G.cmd}),(0,Z.jsx)("span",{children:G.label}),(0,Z.jsx)("small",{children:G.hint})]},G.id))}),(0,Z.jsxs)("div",{className:"mc-editor",children:[(0,Z.jsx)("textarea",{ref:o,rows:2,value:s,"aria-label":"\u7ED9 Muse \u7684\u4EFB\u52A1",disabled:le,placeholder:ee?"\u5DF2\u89E6\u53D1\u82B1\u8D39\u4E0A\u9650\uFF0C\u8BF7\u5148\u89E3\u9501\u3002":J?"\u8865\u5145\u8FD9\u4E00\u8F6E\u7684\u8981\u6C42\u2026":"\u63CF\u8FF0\u4EFB\u52A1\uFF0C\u8F93\u5165 / \u67E5\u770B\u5FEB\u6377\u547D\u4EE4\u2026",onChange:G=>{i(G.target.value),S!==-1&&x(-1)},onKeyDown:G=>{if(!(G.nativeEvent.isComposing||G.keyCode===229)){if(A&&I.length>0){if(G.key==="ArrowDown"){G.preventDefault(),v(ce=>(ce+1)%I.length);return}if(G.key==="ArrowUp"){G.preventDefault(),v(ce=>(ce-1+I.length)%I.length);return}if(G.key==="Escape"){G.preventDefault(),i("");return}if(G.key==="Enter"&&!G.shiftKey){G.preventDefault(),G.repeat||F(I[B]??I[0]);return}}if(!A&&p.length>0){let ce=G.currentTarget,Me=ce.selectionStart===0&&ce.selectionEnd===0,_e=ce.selectionStart===s.length&&ce.selectionEnd===s.length;if(G.key==="ArrowUp"&&Me&&!s.includes(`
`)){let tt=S+1;if(tt<p.length){G.preventDefault(),S===-1&&(U.current=s),x(tt),i(p[tt]);return}}if(G.key==="ArrowDown"&&S>=0&&_e){G.preventDefault();let tt=S-1;x(tt),i(tt>=0?p[tt]:U.current);return}}G.key!=="Enter"||G.shiftKey||(G.preventDefault(),G.repeat||L())}}}),(0,Z.jsxs)("div",{className:"mc-toolbar",children:[(0,Z.jsxs)("button",{type:"button",className:"mc-btn mc-model","data-shortcut":"model",title:X,"aria-label":"\u5207\u6362\u6A21\u578B\uFF0C\u5F53\u524D\u4E3A "+X,onClick:()=>n("model"),children:[(0,Z.jsx)(Se,{name:"model"}),(0,Z.jsx)("span",{children:X}),(0,Z.jsx)(Se,{name:"down",size:13})]}),l&&ge,(0,Z.jsxs)("div",{className:"mc-actions",children:[J&&(0,Z.jsxs)("button",{type:"button",className:"mc-btn mc-stop",disabled:y,onClick:async()=>{k(!0);try{await St(Et+"/interrupt")}catch(G){d(ua(G))}finally{k(!1)}},children:[(0,Z.jsx)(Se,{name:"stop",size:13}),"\u505C\u6B62"]}),(0,Z.jsxs)("button",{type:"button",className:"mc-btn mc-primary mc-send",disabled:le||g||!s.trim(),onClick:L,title:J?"\u63D2\u5165\u5F53\u524D\u56DE\u5408":"\u56DE\u8F66\u53D1\u9001",children:[g?"\u53D1\u9001\u4E2D":J?"\u8865\u5145":"\u53D1\u9001",(0,Z.jsx)(Se,{name:"up",size:16})]})]})]})]}),(0,Z.jsxs)("div",{className:"mc-foot",children:[O!=null&&(0,Z.jsxs)("span",{className:"mc-ctx","data-tone":ne,title:"\u4E0A\u4E0B\u6587\u7528\u91CF",children:[E!==null&&(0,Z.jsx)("span",{className:"mc-ctx-track","aria-hidden":!0,children:(0,Z.jsx)("span",{className:"mc-ctx-fill",style:{width:`${Math.round(E*100)}%`}})}),(0,Z.jsxs)("span",{children:[Math.round(O/100)/10,"k / ",fe?Math.round(fe/1e3)+"k":"?",E!==null?` (${Math.round(E*100)}%)`:""]})]}),ve&&(0,Z.jsxs)("span",{className:"mc-turn-time",title:"\u4E0A\u4E00\u56DE\u5408\u8017\u65F6",children:["\u4E0A\u8F6E ",ve]}),D>Km&&(0,Z.jsxs)("span",{className:"mc-draft-bytes","data-tone":D>Vm-2048?"danger":"warn",children:[(D/1024).toFixed(1)," / 64 KiB"]}),(0,Z.jsx)("span",{children:"\u56DE\u8F66\u53D1\u9001\u3000Shift + \u56DE\u8F66\u6362\u884C"})]})]})}function ef({sessionId:e,snapshot:t,antigravity:n,onOpenWorkspace:r,onOpenNative:a}){let[o,s]=(0,ct.useState)(!1),[i,l]=(0,ct.useState)(""),c=!!n&&!(t.workspacePinned||t.workspacePref);async function m(){s(!0),l("");try{let d=await St(Et+"/enable",{enabled:!0,sessionId:e});d.snapshot&&rt.patch(d.snapshot)}catch(d){l(ua(d))}finally{s(!1)}}return(0,Z.jsxs)("div",{className:"mc-off",children:[(0,Z.jsx)("h2",{children:t.needsRestart?"\u4F1A\u8BDD\u5DF2\u7ED3\u675F":c?"\u9009\u62E9\u9879\u76EE\u76EE\u5F55":"Muse Code \u5DF2\u5173\u95ED"}),c&&(0,Z.jsx)("p",{className:"mc-hint",children:"\u5148\u8BBE\u7F6E\u4E00\u4E2A\u53EF\u8BBF\u95EE\u7684\u9879\u76EE\u76EE\u5F55\uFF0C\u518D\u5F00\u542F\u6216\u6062\u590D Muse \u4F1A\u8BDD\u3002"}),i||t.lastError?(0,Z.jsx)("div",{className:"mc-error",role:"alert",children:i||String(t.lastError)}):null,(0,Z.jsxs)("div",{className:"mc-opt-row mc-off-actions",children:[c?(0,Z.jsxs)("button",{type:"button",className:"mc-btn mc-primary",onClick:r,children:[(0,Z.jsx)(Se,{name:"folder",size:16}),"\u9009\u62E9\u5DE5\u4F5C\u533A"]}):(0,Z.jsx)("button",{type:"button",className:"mc-btn mc-primary",onClick:m,disabled:o||t.disconnected,children:o?"\u6B63\u5728\u542F\u52A8\u2026":t.needsRestart?"\u91CD\u65B0\u542F\u52A8 Muse \u4F1A\u8BDD":"\u5F00\u542F Muse \u4F1A\u8BDD"}),!c&&n&&(0,Z.jsxs)("button",{type:"button",className:"mc-btn",onClick:a,disabled:t.disconnected,children:[(0,Z.jsx)(Se,{name:"resume",size:16}),"\u6062\u590D\u4F1A\u8BDD"]})]})]})}var lc=new Set(["records","native","settings","all","model","effort","mode","workspace","cli","key"]);function fs(e){let t=e.desktop,n=e.antigravity,r=gr(),a=r.workspacePref??r.session?.workspaceRoot??r.workspacePinned??"",[o,s]=(0,ct.useState)({workspace:a,text:e.initialDraft||""}),i=o.workspace===a?o.text:"";function l(F){s(L=>typeof F=="string"?{workspace:a,text:F}:L.workspace===a?{workspace:a,text:F(L.text)}:L)}let[c,m]=(0,ct.useState)(()=>{let F=e.initialView;return F==="settings"?"all":lc.has(F)?F:""}),[d,g]=(0,ct.useState)(()=>e.initialView==="budget"?1:0),[b,y]=(0,ct.useState)(!1),[k,B]=(0,ct.useState)(0),v=(0,ct.useRef)(null),p=(0,ct.useRef)(null),w=(0,ct.useRef)(null),S=(0,ct.useRef)(null),x=(0,ct.useRef)(""),U=(0,ct.useRef)(r.session?.sessionId),J=(e.useTabInfo??(()=>{}))(),W=r.budget?.locked===!0,ee=r.approvals.length+r.questions.length,le=r.status==="running",X=r.items.filter(F=>!il.has(F.kind)),z=c==="records"||c==="native",oe=W?"\u5DF2\u9501\u5B9A":r.disconnected?"\u91CD\u8FDE\u4E2D":Xm[r.status]??"\u5DF2\u5173\u95ED";(0,ct.useEffect)(()=>{typeof e.initialDraft=="string"&&e.initialDraft.trim()&&l(e.initialDraft)},[e.initialDraft]),(0,ct.useEffect)(()=>{let F=e.initialView;F&&(F==="budget"?(m(""),n?.onOpenBudget?n.onOpenBudget():g(L=>L+1)):F==="chat"?m(""):F==="settings"?m("all"):lc.has(F)&&m(F))},[e.initialView,e.initialViewNonce]),(0,ct.useEffect)(()=>{if(!le){B(0);return}let F=Number(r.lastTurn?.startedAt)||Date.now(),L=()=>B(Math.max(0,Math.floor((Date.now()-F)/1e3)));L();let O=setInterval(L,1e3);return typeof O?.unref=="function"&&O.unref(),()=>clearInterval(O)},[le,r.lastTurn?.turnId,r.lastTurn?.startedAt]),(0,ct.useEffect)(()=>{rt.tabId=J?.tab?.id},[J?.tab?.id]),(0,ct.useEffect)(()=>{U.current!==r.session?.sessionId&&(y(!1),z&&m("")),U.current=r.session?.sessionId},[r.session?.sessionId,z]),(0,ct.useEffect)(()=>{if(c&&!z)w.current?.focus();else{if(z)return;x.current==="quote"?p.current?.focus():x.current&&(S.current?.querySelector('[data-shortcut="'+x.current+'"]')??S.current?.querySelector('[data-shortcut="all"]'))?.focus()}},[c]),(0,ct.useEffect)(()=>{(W||ee>0)&&m("")},[W,ee]);let j=F=>{x.current=F,m(F)},M=F=>{F==="budget"&&(t?.onOpenBudget?t.onOpenBudget():n?.onOpenBudget?n.onOpenBudget():g(L=>L+1))};(0,ct.useEffect)(()=>{if(r.requestNative){rt.patch({requestNative:!1}),j("native");return}r.requestRecords&&!t&&(rt.patch({requestRecords:!1}),j("records"))},[r.requestRecords,r.requestNative]);let D=()=>{v.current&&(v.current.scrollTop=v.current.scrollHeight),y(!1)};(0,ct.useEffect)(()=>{!b&&!c&&r.items.length&&D()},[r.items,ee,c,b]),(0,ct.useEffect)(()=>{let F=v.current;if(!F||b||c||!X.length||typeof ResizeObserver>"u")return;let L=new ResizeObserver(()=>{F.scrollTop=F.scrollHeight});return L.observe(F),()=>L.disconnect()},[b,c,X.length,r.enabled]);let A=F=>{l(i.trim()?i+`
`+F:F),p.current?.focus()},I={onQuote:F=>{let L=F.trim().split(`
`).slice(0,12).map(O=>`> ${O}`).join(`
`);l(O=>O.trim()?`${O.trim()}

${L}
`:`${L}
`),p.current?.focus()},onAttachContext:n?.canAttach?F=>n.onAttachContext?.(F):void 0,onSendToChat:n?.canSend?F=>n.onSendToChat?.(F):void 0,onOpenFile:n?.onOpenFile?(F,L)=>n.onOpenFile(F,L):void 0,onOpenLink:n?.onOpenLink?F=>n.onOpenLink(F):void 0},ge=!t&&!n?.hideBudgetBar;return(0,Z.jsxs)("div",{className:"mc-root",onKeyDown:F=>{(F.ctrlKey||F.metaKey)&&F.key.toLowerCase()==="f"&&!c&&!ee&&!F.nativeEvent.isComposing&&(F.preventDefault(),j("records")),F.key==="Escape"&&c&&!F.nativeEvent.isComposing&&(F.stopPropagation(),m(""))},children:[z&&(0,Z.jsx)(oc,{snapshot:r,workspace:a,draft:i,sessionId:e.sessionId,startNative:c==="native",desktop:!!t,exportFile:t?.exportFile??n?.exportFile,close:()=>m(""),applyDraft:F=>{l(F),x.current="quote",m("")}},a),c&&!z&&(0,Z.jsxs)("div",{className:"mc-settings",children:[(0,Z.jsxs)("div",{className:"mc-head",children:[(0,Z.jsx)("button",{className:"mc-btn mc-back",type:"button",ref:w,"aria-label":"\u8FD4\u56DE\u4F1A\u8BDD",onClick:()=>m(""),children:(0,Z.jsx)(Se,{name:"back",size:19})}),(0,Z.jsx)("strong",{children:"\u4F1A\u8BDD\u8BBE\u7F6E"}),(0,Z.jsx)("button",{className:"mc-btn mc-settings-btn",type:"button",onClick:()=>m(""),children:"\u5B8C\u6210"})]}),(0,Z.jsx)(ro,{sessionId:e.sessionId,initial:c,desktop:t,antigravity:n})]}),(0,Z.jsxs)("div",{className:"mc-chat",ref:S,hidden:!!c,children:[(0,Z.jsxs)("div",{className:"mc-head",children:[t?(0,Z.jsx)("strong",{className:"desktop-title",children:"\u9879\u76EE\u4F1A\u8BDD"}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(eo,{}),(0,Z.jsx)("strong",{children:"Muse Code"})]}),(0,Z.jsx)("span",{role:"status",className:"mc-status","data-status":W||r.disconnected?"error":r.status,children:oe}),ee>0&&(0,Z.jsx)("span",{className:"dsw-mc-badge",children:ee}),(0,Z.jsxs)("div",{className:"mc-head-tools",children:[(0,Z.jsxs)("a",{className:"mc-star",href:is,target:"_blank",rel:"noopener noreferrer",title:sc,"aria-label":sc,draggable:!1,onClick:F=>{t?.openRepository?(F.preventDefault(),t.openRepository()):n?.onOpenLink&&(F.preventDefault(),n.onOpenLink(is))},children:[(0,Z.jsx)(Se,{name:"star",size:15}),(0,Z.jsxs)("span",{children:[(0,Z.jsx)("span",{className:"mc-star-platform",children:"GitHub "}),"Star"]})]}),(0,Z.jsxs)("button",{type:"button",className:"mc-btn mc-record-button","data-shortcut":"records","aria-label":"\u4F1A\u8BDD\u8BB0\u5F55","data-auto":!!r.historyAuto,title:r.historyAuto?"\u4F1A\u8BDD\u8BB0\u5F55 \xB7 \u672C\u6B21\u81EA\u52A8\u4FDD\u5B58\u5DF2\u5F00\u542F":"\u4F1A\u8BDD\u8BB0\u5F55 (Ctrl / \u2318 + F)",onClick:()=>j("records"),children:[(0,Z.jsx)(Se,{name:"history",size:18}),(0,Z.jsx)("span",{children:"\u8BB0\u5F55"})]}),(0,Z.jsxs)("button",{type:"button",className:"mc-btn mc-settings-btn","data-shortcut":"all","aria-label":"\u4F1A\u8BDD\u8BBE\u7F6E",title:"\u4F1A\u8BDD\u8BBE\u7F6E",onClick:()=>j("all"),children:[(0,Z.jsx)(Se,{name:"settings",size:18}),(0,Z.jsx)("span",{children:"\u8BBE\u7F6E"})]})]})]}),r.historyError&&(0,Z.jsx)("div",{role:"alert",className:"mc-error mc-record-error",children:r.historyError}),ge&&(0,Z.jsx)(to,{budget:r.budget,antigravity:!!n,forceOpenKey:d}),r.enabled?(0,Z.jsxs)(Z.Fragment,{children:[r.session?.resumed&&(0,Z.jsxs)("div",{className:"mc-resumed",role:"status",title:r.session.sessionId,children:[(0,Z.jsx)(Se,{name:"resume",size:15}),(0,Z.jsx)("strong",{children:"\u5DF2\u6062\u590D"}),(0,Z.jsx)("span",{children:r.session.title||r.session.sessionId}),r.session.historyLimited&&(0,Z.jsx)("small",{children:"\u4EC5\u663E\u793A\u90E8\u5206\u5386\u53F2"})]}),(0,Z.jsx)(Ja,{}),ee>0&&(0,Z.jsxs)("div",{className:"mc-attention",children:[r.approvals.map(F=>(0,Z.jsx)(Za,{approval:F},F.approvalId)),r.questions.map(F=>(0,Z.jsx)(Qa,{question:F},F.userInputId))]}),(0,Z.jsxs)("div",{className:"mc-history",children:[(0,Z.jsxs)("div",{className:"mc-scroll",ref:v,role:"log","aria-label":"Muse \u4F1A\u8BDD",onScroll:({currentTarget:F})=>{y(F.scrollHeight-F.scrollTop-F.clientHeight>60)},children:[X.length===0&&!le&&!W&&!ee&&(0,Z.jsx)(Yl,{onChoose:A}),X.map(F=>(0,Z.jsx)(Zl,{item:F,actions:I},F.itemId)),le&&(0,Z.jsxs)("div",{className:"mc-live",role:"status",children:[(0,Z.jsx)("span",{className:"dsw-mc-spinner"}),ee?"\u7B49\u5F85\u4F60\u7684\u56DE\u590D":`Muse \u6B63\u5728\u5904\u7406\u2026${k>0?` ${k}s`:""}`]})]}),b&&(0,Z.jsxs)("button",{type:"button",className:"mc-btn mc-jump",onClick:D,children:[(0,Z.jsx)(Se,{name:"jump",size:14}),"\u56DE\u5230\u6700\u65B0"]})]}),(0,Z.jsx)(Jm,{snapshot:r,draft:i,setDraft:l,input:p,desktop:t,antigravity:n,sessionId:e.sessionId,onOpen:j,onAction:M,onSent:D})]}):t?t.startPage:!W&&(0,Z.jsx)(ef,{sessionId:e.sessionId,snapshot:r,antigravity:n,onOpenWorkspace:()=>j("workspace"),onOpenNative:()=>j("native")})]})]})}var cc=`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties;
:root, :host {
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial,
    sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New',
    monospace;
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
  --font-weight-bold: 700;
  --radius-lg: 0.5rem;
  --radius-2xl: 1rem;
  --radius-3xl: 1.5rem;
  --shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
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
.inline-block {
  display: inline-block;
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
.border-collapse {
  border-collapse: collapse;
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
`;var uc=`.dsw-mc-toggle-wrap { display: inline-flex; align-items: center; }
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
	--ink: var(--color-text-primary, var(--dsw-alias-label-primary, #192334));
	--muted: color-mix(in srgb, var(--ink) 66%, transparent);
	--line: var(--color-border-secondary, color-mix(in srgb, var(--ink) 11%, transparent));
	--edge: var(--color-border-primary, color-mix(in srgb, var(--ink) 18%, transparent));
	--tint: var(--color-background-secondary, color-mix(in srgb, var(--ink) 3.6%, transparent));
	--hover: color-mix(in srgb, var(--ink) 6%, transparent);
	--paper: var(--color-background-primary, var(--dsw-alias-bg-l1, #fff));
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
/* Hosts set color-scheme on the document, including manual overrides. */
@supports (color: light-dark(black, white)) {
	.mc-root {
		--accent: light-dark(#255bd6, #8ab8ff);
		--success: light-dark(#117756, #6bd8b2);
		--danger: light-dark(#ba3245, #ff939c);
		--warn: light-dark(#926000, #f5c16e);
		--paper: var(--color-background-primary, light-dark(#fff, #22252a));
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
.mc-head-tools .mc-star {
	display: inline-flex; align-items: center; justify-content: center; gap: 5px; flex: none;
	min-height: 29px; padding: 0 9px; margin-right: 4px; border-radius: 8px;
	border: 1px solid var(--edge); background: var(--tint); color: var(--ink);
	font-size: 12px; font-weight: 600; line-height: 1; text-decoration: none; white-space: nowrap;
}
.mc-star svg { color: var(--warn); fill: #ffcf54; stroke-width: 1.5; }
.mc-head-tools .mc-star:hover { background: var(--hover); border-color: var(--warn); }
.mc-head-tools .mc-star:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
@container muse (max-width: 490px) {
	.mc-star-platform { display: none; }
	.mc-head-tools .mc-star { padding-inline: 7px; margin-right: 1px; }
}
@container muse (max-width: 360px) {
	.mc-chat > .mc-head { flex-wrap: wrap; }
	.mc-chat > .mc-head:has(.dsw-mc-badge) .mc-star > span { display: none; }
}
@container muse (max-width: 304px) {
	.mc-star > span { display: none; }
}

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

@media (prefers-reduced-motion: reduce) {
	.mc-root *, .dsw-mc-spinner { animation: none !important; transition: none !important; }
}

/* Rich Markdown, tool badges, slash palette, context meter & diagnostics */
.mc-msg-tools { display: inline-flex; align-items: center; gap: 2px; margin-left: auto; flex-wrap: wrap; }
.mc-root .mc-msg-action { font-size: 11px; min-height: 24px; padding: 2px 6px; color: var(--muted); }
.mc-md { white-space: normal; display: flex; flex-direction: column; gap: 8px; }
.mc-md-segment { display: flex; flex-direction: column; gap: 7px; }
.mc-md-p { margin: 0; line-height: 1.72; }
.mc-md-h { margin: 6px 0 2px; font-weight: 660; letter-spacing: -.015em; color: var(--ink); line-height: 1.35; }
.mc-md-h1 { font-size: 1.22em; }
.mc-md-h2 { font-size: 1.12em; }
.mc-md-h3, .mc-md-h4 { font-size: 1.02em; }
.mc-md-hr { border: 0; border-top: 1px solid var(--line); margin: 6px 0; }
.mc-md-list { margin: 2px 0; padding-left: 20px; display: flex; flex-direction: column; gap: 4px; }
.mc-md-list li { line-height: 1.65; }
.mc-md-quote {
	margin: 2px 0; padding: 6px 12px; border-left: 3px solid color-mix(in srgb, var(--accent) 55%, transparent);
	background: var(--tint); border-radius: 0 8px 8px 0; color: var(--muted);
}
.mc-table-wrap { overflow-x: auto; border: 1px solid var(--line); border-radius: 8px; }
.mc-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
.mc-table th, .mc-table td { padding: 6px 10px; text-align: left; border-bottom: 1px solid var(--line); vertical-align: top; }
.mc-table th { background: var(--tint); font-weight: 620; white-space: nowrap; }
.mc-table tr:last-child td { border-bottom: 0; }
.mc-link { color: var(--accent); text-decoration: underline; text-underline-offset: 2px; }
.mc-link:hover { opacity: .85; }
.mc-file-chip {
	appearance: none; font: inherit; border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
	background: var(--wash); color: var(--accent); border-radius: 5px; padding: 0 4px; cursor: pointer; display: inline;
}
.mc-file-chip code { background: none !important; padding: 0 !important; color: inherit; }
.mc-file-chip:hover { border-color: var(--accent); }
.mc-code-meta { font-size: 11px; opacity: .75; margin-left: 8px; }
.mc-code-tools { display: inline-flex; align-items: center; gap: 4px; margin-left: auto; }
.mc-root .mc-code-toggle { font-size: 11px; min-height: 22px; padding: 1px 6px; color: var(--muted); }
.mc-code[data-collapsed="true"] pre { max-height: 150px; mask-image: linear-gradient(to bottom, #000 68%, transparent); }
.mc-tool summary { display: flex; align-items: center; gap: 7px; list-style: none; flex-wrap: wrap; }
.mc-tool summary::-webkit-details-marker { display: none; }
.mc-tool-badge {
	display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 999px; font-size: 10.5px;
	font-weight: 600; background: var(--hover); color: var(--muted); flex: none;
}
.mc-tool-badge[data-state="ok"] { color: var(--success); background: color-mix(in srgb, var(--success) 12%, transparent); }
.mc-tool-badge[data-state="running"] { color: var(--accent); background: var(--wash); }
.mc-tool-badge[data-state="error"] { color: var(--danger); background: color-mix(in srgb, var(--danger) 12%, transparent); }
.mc-tool-title { font-weight: 560; color: var(--ink); }
.mc-tool-line, .mc-tool-meta { color: var(--muted); font-size: 11px; margin-left: auto; }
.mc-tool-output { position: relative; margin-top: 8px; border-top: 1px solid var(--line); padding-top: 8px; }
.mc-tool-output .mc-copy { position: absolute; top: 4px; right: 2px; background: var(--paper); border: 1px solid var(--line); }
.mc-tool-output pre { margin-top: 0; padding-right: 44px; }
.mc-shell-head { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.mc-shell-head code { color: var(--ink); font-weight: 550; }
.mc-reasoning .mc-bubble { margin-top: 8px; color: var(--muted); font-size: 12.5px; }
.mc-compaction { text-align: center; padding: 4px 10px; border-radius: 999px; border: 1px dashed var(--line); align-self: center; }

.mc-slash {
	display: flex; flex-direction: column; gap: 2px; margin-bottom: 8px; padding: 5px;
	border: 1px solid var(--edge); border-radius: 12px; background: var(--paper);
	box-shadow: 0 8px 24px rgba(15, 23, 42, .12); max-height: 210px; overflow-y: auto;
}
.mc-root .mc-slash-item { justify-content: flex-start; padding: 6px 10px; min-height: 30px; gap: 8px; text-align: left; }
.mc-slash-item code { font-family: var(--mono); color: var(--accent); font-weight: 600; flex: none; }
.mc-slash-item span { font-size: 12.5px; color: var(--ink); flex: none; }
.mc-slash-item small { font-size: 11px; color: var(--muted); margin-left: auto; }
.mc-slash-item[aria-selected="true"] { background: var(--wash); border-color: color-mix(in srgb, var(--accent) 32%, transparent); }

.mc-ctx { display: inline-flex; align-items: center; gap: 6px; font-variant-numeric: tabular-nums; }
.mc-ctx[data-tone="warn"] { color: var(--warn); }
.mc-ctx[data-tone="danger"] { color: var(--danger); }
.mc-ctx-track { display: inline-block; width: 40px; height: 4px; border-radius: 999px; background: var(--line); overflow: hidden; }
.mc-ctx-fill { display: block; height: 100%; background: currentColor; border-radius: inherit; }
.mc-turn-time { font-variant-numeric: tabular-nums; opacity: .85; }
.mc-draft-bytes { font-variant-numeric: tabular-nums; }
.mc-draft-bytes[data-tone="warn"] { color: var(--warn); }
.mc-draft-bytes[data-tone="danger"] { color: var(--danger); }
.mc-off-actions { justify-content: center; }

.mc-model-option { align-items: center; gap: 6px 10px !important; }
.mc-model-name { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
.mc-model-meta { color: var(--muted); font-size: 11px; font-variant-numeric: tabular-nums; }
.mc-pill {
	font-size: 10px; font-weight: 600; padding: 1px 6px; border-radius: 999px;
	background: var(--wash); color: var(--accent); flex: none;
}
.mc-pill[data-tone="warn"] { background: color-mix(in srgb, var(--warn) 14%, transparent); color: var(--warn); }
.mc-effort-chip[data-supported="false"] { opacity: .62; border-style: dashed !important; }
.mc-recent-block { display: flex; flex-direction: column; gap: 6px; }
.mc-recent-chips { gap: 5px; }
.mc-root .mc-recent-chip { font-size: 11.5px; min-height: 28px; padding: 3px 8px; }
.mc-recent-chip span { max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.mc-budget-catalog { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
.mc-budget-sessions summary { cursor: pointer; color: var(--muted); font-size: 12px; }
.mc-budget-sessions ul { list-style: none; margin: 6px 0 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.mc-budget-sessions li { display: flex; align-items: center; gap: 8px; font-size: 11.5px; font-variant-numeric: tabular-nums; }
.mc-budget-sessions li code { font-family: var(--mono); color: var(--muted); }
.mc-budget-sessions li span { color: var(--muted); margin-left: auto; }
.mc-budget-sessions li strong { color: var(--ink); min-width: 52px; text-align: right; }

.mc-cli-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; font-size: 12px; }
.mc-cli-grid > div { display: flex; flex-direction: column; gap: 2px; padding: 8px; border: 1px solid var(--line); border-radius: 8px; background: var(--tint); min-width: 0; }
.mc-cli-grid span { color: var(--muted); font-size: 11px; }
.mc-cli-grid code { font-family: var(--mono); font-size: 11px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mc-cli-wide { grid-column: 1 / -1; }
.mc-cli-json { margin: 4px 0 0; font: 11px/1.45 var(--mono); max-height: 160px; overflow: auto; white-space: pre-wrap; }
.mc-cli-sessions { list-style: none; margin: 4px 0 0; padding: 0; display: flex; flex-direction: column; gap: 3px; }
.mc-cli-sessions li { display: flex; align-items: center; gap: 8px; font-size: 11.5px; }
@container muse (max-width: 350px) {
	.mc-cli-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
`;var dc=`/* Project records share the panel's type, colour and focus tokens. */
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
`;var Un=require("react/jsx-runtime"),mc="conversation.input.left",af="dsh-muse-code-toggle",fc="muse-code",gc="muse-code",pc="dsh-muse-code/panel.css";function of(){return(0,Un.jsxs)("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",children:[(0,Un.jsx)("path",{d:"M2.6 13V4.2c0-.7.8-1 1.3-.55L8 7.9l4.1-4.25c.5-.52 1.3-.15 1.3.55V13",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}),(0,Un.jsx)("circle",{cx:13.1,cy:12.4,r:1.2,fill:"currentColor"})]})}function bc(e){let t=gr(),[n,r]=(0,Sr.useState)(!1),[a,o]=(0,Sr.useState)(""),s=t.enabled===!0,i=t.approvals.length+t.questions.length,l=t.budget!==null&&t.budget!==void 0&&t.budget.locked===!0,c=e?.sessionId;(0,Sr.useEffect)(()=>{rt.openPanel=()=>Or(),rt.closePanel=()=>hc(),t.enabled&&Or()},[]);let m=(0,Sr.useCallback)(()=>{if(n||t.resumingNative)return Promise.resolve();if(l&&!s)return Or(),Promise.resolve();let g=!s;return r(!0),o(""),St(Et+"/enable",{enabled:g,sessionId:c}).then(b=>{let y=b?.snapshot;y!==void 0&&rt.set({...rt.get(),...y}),g?Or():hc()}).catch(b=>{let y=b instanceof Error?b.message:String(b);o(y),rt.patch({lastError:y}),Or()}).finally(()=>r(!1))},[n,s,c,l,t.resumingNative]),d=n?"\u6B63\u5728\u542F\u52A8 Muse Code\u2026":a!==""?`Muse Code \u5F00\u5173\u5931\u8D25\uFF1A${a}`:l?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF1AMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u9762\u677F\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002":s?"Muse Code \u5DF2\u5F00\u542F\uFF1A\u53F3\u4FA7\u8FB9\u680F\u663E\u793A\u5B9E\u65F6\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002":"Muse Code \u5DF2\u5173\u95ED\u3002\u70B9\u51FB\u5F00\u542F\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u4F7F\u7528 Muse Code\u3002";return(0,Un.jsxs)("span",{className:"dsw-mc-toggle-wrap",children:[(0,Un.jsxs)(vr,{size:"sm","aria-pressed":s,title:d,disabled:n||t.resumingNative,icon:n?(0,Un.jsx)("span",{className:"dsw-mc-spinner"}):(0,Un.jsx)(of,{}),iconPosition:"start",...l?{material:"tinted",className:"border-0 bg-rose-600 text-white"}:s?{material:"tinted",className:"border-0 bg-blue-600 text-white"}:{},onClick:()=>m(),children:["Muse",i>0?(0,Un.jsx)("span",{className:"dsw-mc-badge",children:String(i)}):null]}),!s&&(0,Un.jsx)("button",{type:"button",className:"dsw-mc-records",title:"\u67E5\u770B\u672C\u673A\u8BB0\u5F55\u6216\u6062\u590D Muse \u4F1A\u8BDD","aria-label":"\u67E5\u770B Muse \u4F1A\u8BDD\u8BB0\u5F55",disabled:n||t.resumingNative,onClick:()=>{rt.patch(t.workspacePref?{requestRecords:!0}:{requestNative:!0}),Or()},children:(0,Un.jsx)(Se,{name:"history",size:16})})]})}function Or(){try{ps.get("sidebarRight")?.openTab?.(gc,{params:{}})}catch(e){console.warn("[dsh-muse-code] openTab failed",e)}}function hc(){try{let e=ps.get("sidebarRight");rt.tabId!==void 0&&e?.close?.(rt.tabId)}catch(e){console.warn("[dsh-muse-code] close failed",e)}}var ps;function sf(){if(document.getElementById(pc)!==null)return()=>{};let e=document.createElement("style");return e.id=pc,e.textContent=[cc,uc,dc].join(`
`),document.head.appendChild(e),()=>{e.remove()}}function lf(e){ps=e,e.effect(sf,"muse-code styles"),e.effect(()=>()=>{rt.source?.close(),rt.source=void 0},"muse-code sse"),e.slots.inject(mc,()=>e.slots.register({name:mc,id:af,order:-100},bc)),e.inject(["sidebarRightTabs"],t=>{let n=t.get("sidebarRightTabs");n!==void 0&&e.effect(()=>n.register({id:fc,kind:gc,keepMounted:!0,priority:"extension",title:()=>"Muse Code"}),"muse-code tab type")}),e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:fc,inject:t=>({sessionId:t})},fs))}var cf=["slots"],uf={store:rt,Toggle:bc,Panel:fs,ApprovalCard:Za,QuestionCard:Qa,BudgetBar:to,SandboxNotice:Ja,SettingsStrip:ro};

return module.exports;}})
