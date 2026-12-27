window.__ModuleLoader__.load({id:'dsh-muse-code',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var ec=Object.create;var ro=Object.defineProperty;var tc=Object.getOwnPropertyDescriptor;var nc=Object.getOwnPropertyNames;var rc=Object.getPrototypeOf,oc=Object.prototype.hasOwnProperty;var ta=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(r){throw n=[r],r}};var is=(e,t)=>{for(var n in t)ro(e,n,{get:t[n],enumerable:!0})},ls=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of nc(t))!oc.call(e,o)&&o!==n&&ro(e,o,{get:()=>t[o],enumerable:!(r=tc(t,o))||r.enumerable});return e};var cs=(e,t,n)=>(n=e!=null?ec(rc(e)):{},ls(t||!e||!e.__esModule?ro(n,"default",{value:e,enumerable:!0}):n,e)),ac=e=>ls(ro({},"__esModule",{value:!0}),e);var gs={};is(gs,{announce:()=>dc,prepareAnnouncements:()=>uc,setAnnouncer:()=>cc});function cc(e){so=e}function na(e,t){let n=hs.get(e);n||hs.set(e,n={});let r=n[t];if(r?.isConnected)return r;let o=e.createElement("div");return o.setAttribute("role",t==="assertive"?"alert":"status"),o.setAttribute("aria-live",t),o.setAttribute("aria-atomic","true"),o.setAttribute("data-ui-sdk-announcer",t==="assertive"?"assertive":""),o.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",e.body.append(o),n[t]=o,o}function uc(e){so||!e.body||(na(e,"polite"),na(e,"assertive"))}function dc(e,{priority:t="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!e)return;if(so)return so(e,t);if(!n?.body)return;let r=na(n,t);r.textContent="",clearTimeout(ps[t]),ps[t]=setTimeout(()=>{r.textContent=e},100)}var hs,so,ps,bs=ta(()=>{hs=new WeakMap,ps={}});function Is(e){if(aa.has(e))return aa.get(e);let t;for(let r=e;r&&!t;r=r.defaultView?.frameElement?.ownerDocument)t=r.head?.querySelector('meta[property="csp-nonce"]');let n=t?t.nonce||t.getAttribute("nonce")||"":null;return aa.set(e,n),n}function xc(e,t,n){if(!e.head)return;let r=e.defaultView;Is(e)===""&&r&&"adoptedStyleSheets"in e?kc(e,r,t,n):yc(e,t,n)}function yc(e,t,n){let r=e.getElementById(t);if(r){if(sa.get(r)===n)return;r.textContent!==n&&(r.textContent=n),sa.set(r,n);return}let o=e.createElement("style");o.id=t;let a=Is(e);a&&(o.nonce=a),o.textContent=n,sa.set(o,n);let s=e.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');s.length?s[s.length-1].after(o):e.head.prepend(o)}function kc(e,t,n,r){let o=Ds().get(e);o||Ds().set(e,o=new Map);let a=o.get(n);a||o.set(n,a={sheet:new t.CSSStyleSheet,css:""}),a.css!==r&&(a.sheet.replaceSync(r),a.css=r),e.adoptedStyleSheets.includes(a.sheet)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,a.sheet])}function _s(e){xc(e,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}var Ds,aa,sa,Os=ta(()=>{Ds=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,aa=new WeakMap;sa=new WeakMap});function Gs(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function Ws(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing===!0||t.keyCode===229}var $s=ta(()=>{});var Nf={};is(Nf,{__test:()=>Pf,apply:()=>Lf,inject:()=>Af});module.exports=ac(Nf);var xr=require("react");var oo=e=>e.isTrusted;function sc(e){for(let t=e.parentElement;t;t=t.parentElement){if(!(t instanceof HTMLFieldSetElement)||!t.disabled)continue;if(!t.querySelector(":scope > legend")?.contains(e))return!0}return!1}var us=new WeakMap;function ic(e,t){let n,r,o=!0,a=()=>{if(r){r.disconnect();for(let l=e.parentElement;l?.closest("fieldset");l=l.parentElement)r.observe(l,{childList:!0,attributeFilter:["disabled"]})}let i=sc(e);i!==n&&t(n=i)},s=()=>{o&&(typeof MutationObserver<"u"&&(r=new MutationObserver(a)),a(),us.set(e,a))};return e.isConnected?s():queueMicrotask(s),()=>{o=!1,r?.disconnect(),us.delete(e)}}var kr=e=>e.disabled||e.formDisabled,ds=(e,t)=>ic(e,n=>t.set({formDisabled:n}));var Zt=!1;function fs(e,t){return e}var ms=()=>!1;var lc=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),sr;function ao(e,t){if(sr==="agent")return sr;if(lc.has(e))return"programmatic";if(t){let n=t();return n==="programmatic"&&sr?sr:n}return sr??"programmatic"}function ir(e,t){let n=sr;sr=e;try{return t()}finally{sr=n}}var fc="Loading",mc=1e3,hc=new WeakSet;var pc=e=>!!e&&typeof e.then=="function"&&!hc.has(e),gc=Symbol("canceled action");function vs(e,t,n){let r=s=>{n.failed(s)},o=()=>ir(t,n.done),a;try{a=e({source:t})}catch(s){return r(s)}if(a!==gc){if(!pc(a))return o();n.pending(!0),a.then(()=>{n.pending(!1),o()},s=>{n.pending(!1),r(s)})}}function ws(e,t){let n=()=>{let s=e.options().pendingAnnouncement??fc;Promise.resolve().then(()=>(bs(),gs)).then(({announce:i})=>o&&i(s),()=>{})},r,o=!1,a=e.store.subscribe(()=>{let s=t();s!==o&&(o=s,clearTimeout(r),s&&(r=setTimeout(n,mc)))});e.onDestroy(()=>{o=!1,clearTimeout(r),a()})}function io(e){return e.tagName==="BUTTON"?"button":e.matches("a[href]")?"link":"other"}function xs(e){return{role:(t,n)=>e(t,n)==="other"?"button":void 0,roles:["button"]}}function ys(e,t){let n=e==="button",r=e==="unknown",o=n||r,a=t.disabled&&!t.focusable,i=a&&!o?"-1":e==="other"?"0":void 0;return{type:o?t.type:void 0,disabled:o&&a?"":void 0,"aria-disabled":t.disabled&&(r||!(n&&a))?"true":void 0,tabindex:t.tabindex??i}}function ks(e,t){oo(e)?ir("keyboard",()=>t.click()):t.click()}function Ss(e,t){e.target!==t||io(t)!=="other"||(e.key==="Enter"?(e.preventDefault(),e.repeat||ks(e,t)):e.key===" "&&e.preventDefault())}function Ms(e,t){e.target===t&&e.key===" "&&io(t)==="other"&&ks(e,t)}var Dr=new WeakMap,lr,lo=!1,Es=0;function Ts(e){Es++;try{e()}finally{Es--}}function Cs(e){let t=lr,n={starts:[]};lr=n;let r;try{r=e()}finally{lr=t}return Dr.set(r,n),t?t.starts.push(()=>(zr(r),()=>Ir(r))):!lo&&typeof document<"u"&&zr(r),r}function ra(e){let t=lo;lo=!0;try{return e()}finally{lo=t}}function co(e){lr?lr.starts.push(e):Zt&&void 0}function Ls(e,t){let n=lr,r={starts:[]};lr=r;try{t()}finally{lr=n}let o=Dr.get(e);if(o){o.starts.push(...r.starts);for(let a of o.stops?r.starts:[]){let s=a();s&&o.stops.push(s)}}}function zr(e){let t=Dr.get(e);if(!t||t.stops)return;let n=t.stops=[];for(let r of t.starts){let o=r();o&&n.push(o)}}function Ir(e){let t=Dr.get(e),n=t?.stops;n&&(t.stops=void 0,n.forEach(r=>r()))}function As(e){Ir(e),Dr.delete(e)}var bc=Symbol.for("ui-sdk.controller.attach"),vc=Symbol.for("ui-sdk.controller.detach");function Ps(e,t){e?.[bc]?.(t)}function Ns(e,t){e?.[vc]?.(t)}function Fs(e,t){let n=e.options().controller,r=!1;co(()=>(r=!0,Ps(n,t),()=>{r=!1,Ns(n,t)})),e.onOptions(({controller:o})=>{o!==n&&(Ns(n,t),n=o,r&&Ps(o,t))})}var wc=new WeakMap;function Bs(e,t,n,r){let o=wc.get(e);if(!o)return n;let a=n??{};for(let s of o){if(!n&&s.from==="state")continue;let i={...r,...a},l=s.from==="state"?e.view(i,()=>s.derive(i)):s.derive(a,r,t);a={...a};for(let c of s.keys)l&&c in l?a[c]=l[c]:s.from==="state"&&(a[c]=i[c])}return n||Object.keys(a).length?a:void 0}var uo=new Set;function zs(e){uo.add(e),queueMicrotask(()=>{uo.delete(e)&&e()})}function oa(){for(let e of uo)uo.delete(e),e()}Os();$s();var fo=new WeakSet;function $n(e,t){return Object.is(e,t)?!0:!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length||fo.has(e)||fo.has(t)?!1:e.every((n,r)=>Object.is(n,t[r]))}var Us=e=>{if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null};function la(e,t){return ia(e,t,void 0)}function ia(e,t,n){if(Object.is(e,t))return!0;let r=Array.isArray(e)&&Array.isArray(t);if(!r&&!(Us(e)&&Us(t)))return!1;if(n){for(let a=0;a<n.length;a+=2)if(n[a]===e&&n[a+1]===t)return!0}let o=n??[];o.push(e,t);try{if(r){let l=e,c=t;if(l.length!==c.length||fo.has(l)||fo.has(c))return!1;for(let f=0;f<l.length;f++)if(!ia(l[f],c[f],o))return!1;return!0}let a=e,s=t,i=Object.keys(a);if(i.length!==Object.keys(s).length)return!1;for(let l of i)if(!(l in s)||!ia(a[l],s[l],o))return!1;return!0}finally{o.length-=2}}function Hs(e,t){let n=e,r=0,o=0,a,s,i=!1,l,c=new Set,f=new Map,m,g={get(){return l??b()},set(S,B=!1){if(a&&!B&&!i){let y=b();if(y!==n){let v={...y};for(let I in S)delete v[I];g.set(v,!0)}}let x=[];for(let y in S)$n(n[y],S[y])||x.push(y);if(!x.length)return;let h=n;n={...n,...S};let w=x.every(y=>t.includes(y));k(x,h,w,B)},subscribe(S){return c.add(S),()=>{c.delete(S)}},setFanout(S){m=S},follow(S){a=S},view(S,B){let x=l;l=S;try{return B()}finally{l=x}}};function b(){if(!a||i)return n;i=!0;let S;try{S=a(n)}finally{i=!1}if(!S)return n;if(s?.state===n&&s.over===S)return s.result;let B=n;for(let x in S)if(!$n(n[x],S[x])){B={...n,...S};break}return s={state:n,over:S,result:B},B}function k(S,B,x,h){x||r++,h||o++;let w=y=>y(x,h,S);c.forEach(w);for(let[y,v]of f)(!S.length||S.some(I=>!Object.hasOwn(y,I)))&&v.forEach(w);m?.(S,B,w)}return pr.set(g,{state:()=>n,renders:()=>r,writes:()=>o,touch:()=>k([],n,!1,!1),skipping:f}),g}var pr=new WeakMap;function qs(e,t,n){return Sc(pr.get(e).skipping,t,n)}function Sc(e,t,n){let r=e.get(t);return r||e.set(t,r=new Set),r.add(n),()=>{r.delete(n),!r.size&&e.get(t)===r&&e.delete(t)}}var _r=e=>pr.get(e).state();var mo=e=>pr.get(e).renders(),Xs=(e,t)=>{pr.set(e,pr.get(t))},Vs=e=>pr.get(e).touch();var cr=e=>e.owner,In=e=>cr(e).slots[e.slot],Sr=(e,t)=>({id:e.id,key:e.key,props:t,api:e.api}),Ks=(e,t=e.props)=>({el:e.el,id:e.id,key:e.key,props:t,store:e.store,api:e.api});function Zs(e){let{parts:t}=e.owner,n=`${e.slot}:${e.key}`;t.has(n)||t.set(n,e),e.leases++;let r=!0;return()=>{if(!r||(r=!1,--e.leases))return;let{owner:o}=e;o.released.length||queueMicrotask(()=>Js(o)),o.released.push(e)}}function Qs(e){let{owner:t}=e;t.released.length||queueMicrotask(()=>Js(t)),t.released.push(e)}function Js(e){for(let t of e.released){let n=`${t.slot}:${t.key}`;!t.leases&&e.parts.get(n)===t&&e.parts.delete(n)}e.released=[]}function Or(e,t=e.props,n=e.store.get()){let r=In(e),o=Sr(e,t),a=r.attrs?.(n,o),s=r.role,i=typeof s=="function"?s(n,o):s;Zt&&(e.slot,cr(e).label,e.id,r.live?.read(n,o),void 0);let{name:l}=cr(e),c={"data-slot":e.slot==="root"?l:`${l}-${e.slot}`,...s===void 0?void 0:{role:i},...a};return s!==void 0&&(c.role=i),Tc(e,c)}var Mc=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function ua(e,t){let n;for(let r in e)e[r]!==void 0&&Mc.has(r)&&t(r)&&((n??={...e})[r]=void 0);return n??e}function ho(e,t=e.props,n=e.store.get()){return In(e).state?.(n,Sr(e,t))??{}}function Gr(e,t=e.props,n=e.store.get()){return In(e).present?.(n,Sr(e,t))??!0}var da=e=>In(e).direct?.names,fa=(e,t=e.props)=>In(e).selects?.selection(e,t)??"";var Ec={};function ma(e,t,n=e.props){let r=In(e).selects,o=[Zs(e),r?r.subscribe(e,t,n):qs(e.store,Ec,t)];return()=>o.forEach(a=>a())}function po(e){let{on:t,press:n}=In(e),r={};for(let o in t){let a=t[o];r[o]=s=>{s.defaultPrevented||Nc(s)||(cr(e).sleeping?.wake(),a(s,Ks(e)))}}return typeof n=="function"&&!r.click&&(r.click=o=>{o.defaultPrevented||(cr(e).sleeping?.wake(),n(Ks(e),o))}),r}function ha(e,t){e.props!==t&&(e.props=t,pa(e))}function pa(e){e.propsListeners?.forEach(t=>t())}var js=new WeakMap;function Rc(e){let t=In(e),n=js.get(t);return n===void 0&&(n=!!t.attrs&&"hidden"in t.attrs(e.store.get(),Sr(e,e.props)),js.set(t,n)),n}function ei(e,t,n={by:"core"}){let r=e,{parts:o}=r.owner,a=`${e.slot}:${e.key}`;if(!e.el&&(o.get(a)??r)===r&&(o.delete(a),o.set(a,r)),Zt){ti(e,e.el,t);let{focus:g}=In(e);typeof g=="function"&&g(e.store.get(),Sr(e,e.props)),e.slot,cr(e).label,e.id}let s={};e.el=t,r.binding=s;let i=[Zs(r)];Rc(e)&&_s(t.ownerDocument);for(let[g,b]of Object.entries(po(e)))(n.by==="core"||n.attaches!=="all"&&!n.attaches.includes(g))&&i.push(Gs(t,g,b));let l=In(e);l.live&&i.push(l.live.attach(e,t)),n.by==="framework"&&l.direct&&i.push(l.direct.attach(e,t));let c=l.asleep?.(t,e);c&&i.push(c);let f=()=>{let g=l.bind?.(t,e);g&&i.push(g)},{sleeping:m}=r.owner;return m&&l.bind?(m.binds.add(f),i.push(()=>m.binds.delete(f))):f(),l.attrs&&typeof MutationObserver<"u"&&i.push(Lc(r,t)),()=>{i.forEach(g=>g()),r.binding===s&&(e.el=r.binding=void 0,r.own!==void 0&&ca(r))}}function ti(e,t,n){!e.key||!t||t===n||queueMicrotask(()=>{if(e.el!==n||!t.isConnected||!n.isConnected)return;let{parts:r,label:o}=cr(e);for(let a of r.values())if(a.el===t)return;`${e.slot}${e.key}`,e.id})}function go(e,t){let n=e;if(n.ref)return n.ref;let r=null,o=()=>{};return n.ref=a=>{a!==r&&(Zt&&a&&ti(e,r,a),o(),r=a,o=a?ei(e,a,t):()=>{})}}var Ys=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],ni=e=>In(e).attrs?.(e.store.get(),Sr(e,{...e.props,id:void 0})).id;function Tc(e,t){let{owner:n}=e;if(!n.named?.size||!Ys.some(a=>t[a]))return t;let r=Cc(n,e.store);if(!r.size)return t;let o={...t};for(let a of Ys){let s=o[a];s&&(o[a]=s.split(" ").map(i=>r.get(i)??i).join(" "))}return o}function Cc(e,t){let n=mo(t);if(e.aliases?.version===n)return e.aliases.map;let r=new Map;for(let o of e.named){let a=ni(o);a!==void 0&&a!==o.own&&r.set(a,o.own)}return e.aliases={version:n,map:r},r}function Lc(e,t){(t.hasAttribute("id")||e.own!==void 0)&&ca(e);let n=new MutationObserver(()=>ca(e));return n.observe(t,{attributeFilter:["id"]}),()=>n.disconnect()}function ca(e){let{owner:t}=e;t.unread||(t.unread=new Set,zs(()=>Ac(t,e.store))),t.unread.add(e)}function Ac(e,t){let n=e.unread;e.unread=void 0;let r=e.renamed===!0;e.renamed=void 0;for(let o of n)r=ri(o,o.el&&Pc(o.el))||r;r&&Vs(t)}var Pc=e=>e.localName==="form"?e.getAttribute("id"):e.id;function ga(e,t){e.el||typeof t!="string"||!In(e).attrs||ri(e,t)&&(cr(e).renamed=!0)}function ri(e,t){let n=ni(e),r=t&&t!==n?t:void 0;if(r===e.own)return!1;let{owner:o}=e;return e.own=r,o.named??=new Set,r===void 0?o.named.delete(e):o.named.add(e),o.aliases=void 0,n!==void 0}function Nc(e){return(e.type==="keydown"||e.type==="keyup")&&Ws(e)}var ba={},Wr=new Set,Fc=new WeakMap;function oi(e,t,n){let r,o,a=()=>{r?.(),r=void 0,o&&Wr.delete(o),o=void 0};co(()=>{if(ba.add)r=ba.add(e,t,n);else if(typeof document<"u"&&(Wr.add(o=new WeakRef(e)),Fc.set(e,()=>r=ba.add?.(e,t,n)),Wr.size%1e3===0))for(let s of Wr)s.deref()||Wr.delete(s);return a})}function si(e){let t=e.slots(s=>s),n=e.name,r=e.label??n;Zt&&void 0;let o=s=>{let i=s,l=s.id,c=Hs({...e.state(i),...e.sync?.(i)},e.live??[]),f=[],m=[],g={component:r,id:l},b=Zt?(e.controlled??["open","value","checked"]).filter(P=>P in c.get()):[];Zt&&void 0;let k=Object.create(Zt?fs(t,g):t),S=new Set;function B(P){S.has(P)||(S.add(P),Object.assign(k,P.slots),re(),P.extend?.(A))}let x={name:n,label:r,slots:k,parts:new Map,released:[]},{parts:h}=x;function w(P={}){return P.id??(P.value==null?"":String(P.value))}let y;function v(P,z={},j=!1){let Y=w(z),Me=`${P}:${Y}`,V=h.get(Me);if(!V)h.set(Me,V={slot:P,key:Y,id:l,get api(){return A},store:c,props:z,el:void 0,owner:x,leases:0}),j&&Qs(V);else if(j)return V;return V.props=z,pa(V),V}function I(P,z){if(z===void 0){for(let Y of h.values())if(Y.slot===P&&Y.el?.isConnected)return Y.el;return}let j=h.get(`${P}:${z}`)?.el;return j?.isConnected?j:void 0}let Z={id:l,label:r,store:c,options:()=>i,onOptions:P=>m.push(P),onDestroy:P=>f.push(P),parts:()=>h.values(),element:I,props:(P,z="")=>{let j=y?.[P];return j&&w(j)===z?j:h.get(`${P}:${z}`)?.props}},A;function te(){if(A=e.api(Z),Fs(Z,A),Zt)for(let P of e.agent?.actions??[])typeof A[P]!="function"&&(`${P}`,void 0)}function re(){let{sleeping:P}=x;if(P){x.sleeping=void 0,Ls(ee,te);for(let z of[...P.binds])z()}}e.asleep?.(i)?x.sleeping={wake:re,binds:new Set}:te();let ce=!1,O=!1,T=!1,q=(P,z)=>Bs(c,P,e.sync?.(P),z),ee={types:void 0,name:n,id:l,get:c.get,subscribe:c.subscribe,get api(){return re(),A},part:v,use:B,preview(P){let z=q({...P,id:l},c.get()),j=c.get();for(let Y in z)if(!$n(j[Y],z[Y]))return{...j,...z}},view(P,z,j){let Y=y;y=j;try{return c.view(P,z)}finally{y=Y}},setOptions(P){let z=_r(c),j=P.id===l?P:{...P,id:l},Y=Zt&&O?q(j,z):void 0;i=j,Zt&&void 0,x.sleeping&&!e.asleep(i)&&re();let Me=q(i,z);if(Zt&&Y){let D=zc(Y,Me);D.length&&({...g},void 0)}let V;ce=!0;try{for(let _ of m)V=_(i,Me)??V;let D=_r(c)===z?Me:q(i,_r(c));D&&ir(V,()=>c.set(D,!0))}finally{ce=!1}},startState:P=>e.state({...P,id:l}),follow(P){O=!0;let z,j,Y=(Me=_r(c),V)=>{if(V)return q({...V,id:l},Me);if(T)return j;let D=P();return(z?.options!==D||z.state!==Me)&&(z={options:D,state:Me},j=q({...D,id:l},Me)),j};return c.follow(Y),Zt&&c.subscribe((Me,V,D)=>{ce&&!V&&!ms()&&({...g,keys:[...D]},void 0)}),Y},destroy(){T||(T=!0,As(ee),Ts(()=>f.forEach(P=>P())),Zt&&({...g},void 0))}};return Xs(ee,c),oi(ee,h,e),Zt&&({...g},void 0),ee},a=s=>Cs(()=>o(s));return Object.defineProperty(a,"name",{value:n}),Object.assign(a,{options:e.options,slots:t})}function zc(e,t){let n=e,r=t??{};return[...new Set([...Object.keys(n),...Object.keys(r)])].filter(a=>!$n(n[a],r[a]))}var ai=new WeakMap;function va(e){let t=ai.get(e);if(!t){let{options:n,slots:r={}}=e;t={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(r).map(([o,a])=>[o,a.props??{}]))},ai.set(e,t)}return t}var $r=e=>mo(e);function Ic(e,t,n,r,o){Zt&&e.options().debug&&console.debug(`[ui-sdk] ${e.label}#${e.id} ${t}: ${String(n)} (${r}, ${o})`)}function ii(e,t,n,r){let o=r.source??ao(r.reason);Zt&&(e.label,e.id,r.reason,void 0),Ic(e,t,n,r.reason,o)}var ya="pointer",wa=!1,li=!1;var ka=!1,Ur="mouse",xa=!1,_c=()=>xa=!1,bo=null,Oc=()=>bo=null;function di(e){e.key!=="Enter"&&e.key!==" "||(bo=e.target,setTimeout(Oc))}function Gc(e){di(e),ka=!1;let t=e.metaKey||e.ctrlKey||e.altKey||/^(Meta|Control|Alt|Shift)$/.test(e.key);(e.key==="Tab"||!t)&&(ya="keyboard")}function ci(e){if(ya="pointer",ka=!1,!("pointerType"in e)){xa||(Ur="touch");return}xa=!0,setTimeout(_c);let t=e.pointerType;Ur=hi(e)?"virtual":t==="touch"||t==="pen"?t:"mouse"}function fi(){wa||typeof document>"u"||(wa=!0,document.addEventListener("keydown",Gc,!0),document.addEventListener("keyup",di,!0),document.addEventListener("pointerdown",ci,!0),document.addEventListener("touchstart",ci,{capture:!0,passive:!0}),window.addEventListener("blur",e=>{e.target===window&&(ka=!0)}))}function mi(){wa||li||(li=!0,queueMicrotask(fi))}function hi(e){return e.type==="pointermove"?!1:e.width===0&&e.height===0&&e.pressure===0?!0:e.pointerType==="mouse"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0}function Wc(e){return e.detail>0?Ur:!!bo&&bo.contains(e.target)?"keyboard":"virtual"}var ui=()=>ya==="keyboard"?"keyboard":Ur;function pi(e){if(fi(),!e)return ui();if(!oo(e))return"programmatic";if(e.type.startsWith("key"))return"keyboard";if(e.type.startsWith("touch"))return"touch";if(e.type==="click")return Wc(e);let t=e.pointerType;return t==="mouse"||t==="touch"||t==="pen"?hi(e)?"virtual":t:"button"in e?Ur:ui()}var $c=(e,t)=>ao(e,t&&(()=>pi(t)));function gi(){return mi(),$c}function Uc(e){let{store:t,options:n}=e,r=gi(),o=(a,s,i)=>{$n(t.get()[a],s)||(t.set({[a]:s}),ii(e,a,s,{reason:"action",source:i}))};return ws(e,()=>t.get().pending),{internal:{press(a,s=i=>n().action?.(a,i)){let i=t.get();if(kr(i)||i.pending)return a?.preventDefault();let l=r("action",a);o("error",void 0,l),vs(s,l,{pending:c=>o("pending",c,l),done:()=>{},failed:c=>o("error",c,l)})}}}}var Hc=Uc,qc=si({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:e=>({disabled:!!e.disabled,formDisabled:!1,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button",element:"unknown",pending:!1,error:void 0}),sync:e=>({disabled:!!e.disabled,focusableWhenDisabled:!!e.focusableWhenDisabled,type:e.type??"button"}),api:e=>Hc(e),slots:e=>({root:e({...xs(t=>t.element),focus:"tab-stop",state:t=>({disabled:kr(t),pending:t.pending,error:t.error}),attrs:t=>({...ys(t.element,{type:t.type,disabled:kr(t),focusable:t.focusableWhenDisabled}),...t.pending&&!kr(t)&&{"aria-disabled":"true"},"aria-busy":t.pending?"true":void 0,"data-disabled":kr(t)?"":void 0,"data-pending":t.pending?"":void 0}),press:({api:t},n)=>t.internal.press(n),on:{keydown:(t,{el:n})=>Ss(t,n),keyup:(t,{el:n})=>Ms(t,n)},bind(t,{store:n}){return n.set({element:io(t)}),ds(t,n)}})})}),bi=qc;var gt=cs(require("react"),1);var vo=cs(require("react"),1);function Xc(e){let t=e;return!!(t?.isDefaultPrevented?.()??t?.defaultPrevented)}function Ma(...e){let t={};for(let n of e)for(let r in n){let o=n[r];if(o===void 0)continue;let a=t[r];a===void 0?t[r]=o:r==="className"&&a?t.className=`${a} ${o}`:r==="style"&&a?t.style=Vc(a,o):r==="ref"&&a?t.ref=wi(a,o):/^on[A-Z]/.test(r)&&typeof a=="function"&&typeof o=="function"?t[r]=(...s)=>{o(...s),Xc(s[0])||a(...s)}:t[r]=o}return t}function Vc(e,t){if(typeof e!="function"&&typeof t!="function")return{...e,...t};let n=(r,o)=>typeof r=="function"?r(o):r;return r=>({...n(e,r),...n(t,r)})}var vi=new WeakMap;function Sa(e,t){if(typeof e=="function")return e(t);e&&(e.current=t)}function wi(e,t){if(!e||!t)return e??t;let n=vi.get(e);n||vi.set(e,n=new WeakMap);let r=n.get(t);return r||(r=o=>{let a=[Sa(e,o),Sa(t,o)];return()=>a.forEach((s,i)=>typeof s=="function"?s():Sa(i?t:e,null))},n.set(t,r)),r}function Ea(e){let t=e,n=t;for(;n?.$$typeof===Symbol.for("react.lazy");)t=n._init(n._payload),n=t;return t}function wo(e,t,n,r={}){if(typeof t.className=="function"&&(t={...t,className:t.className(r)}),typeof t.style=="function"&&(t={...t,style:t.style(r)}),typeof t.children=="function"&&(t={...t,children:t.children(r)}),typeof n=="function")return n(t,r);let o=Ea(n);return o?vo.cloneElement(o,Ma(t,o.props)):vo.createElement(e,t)}var Si=require("react/jsx-runtime"),Mi=(e,t="")=>Object.fromEntries(e.split(" ").map(n=>[n.toLowerCase(),t+n])),Ei={class:"className",for:"htmlFor",checked:"defaultChecked",...Mi("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},Kc=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),xo=new Map;function jc(e){let t=xo.get(e);if(t)return t;t={};for(let n of e.split(";")){let r=n.indexOf(":");if(r===-1)continue;let o=n.slice(0,r).trim();t[o.startsWith("--")?o:o.replace(/-(\w)/g,(a,s)=>s.toUpperCase())]=n.slice(r+1).trim()}return xo.size>=500&&xo.clear(),xo.set(e,t),t}var Ri=Object.assign(Mi("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),Ti={by:"framework",attaches:Object.keys(Ri)};function Yc(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[Ei[n]??n]=Kc.has(n)?!0:n==="style"?jc(r):r)}return t}function Ci(e,t){let n=`ui-sdk-${gt.useId()}`,r=(k={})=>ra(()=>e({...t,...k,controller:void 0,id:n})),[o,a]=gt.useState(()=>r());gt.useLayoutEffect(()=>zr(o),[o]);let s={...t,id:n},i=Jc(t),l=o.get(),c=Ca(i,()=>o.preview(s)),f=c&&{options:s,outers:i,base:l,state:c,handed:!1,pending:new Set};gt.useLayoutEffect(()=>{Zc(o,s,f,i)});let m=gt.useRef({mounted:0,destroyed:!1});gt.useEffect(()=>{let k=m.current;return k.mounted++,Hr.delete(o),xi?.unregister(k),k.destroyed&&(k.destroyed=!1,a(r(nu(e,o,t)))),()=>{k.mounted--,queueMicrotask(()=>{if(k.mounted||k.destroyed)return;Ir(o);let S=()=>{k.destroyed=!0,o.destroy()};Aa.has(o)?Pa(o)?tu(o,S):S():xi?.register(k,o,k)})}},[o]),gt.useEffect(()=>oa());let g=gt.useMemo(()=>({primitive:e,instance:o,get state(){return La(this)},get api(){return o.api}}),[o]);if(!f)return g;let b=eu(g,{});return qr.set(b,f),b}var qr=new WeakMap,yo;function Zc(e,t,n,r){n&&(n.handed=!0);let o=yo;yo=n;try{Ca(r,()=>e.setOptions(t))}finally{yo=o}}var Qc=new WeakMap;function Jc(e){let t;for(let n in e){let r=Qc.get(e[n]);r&&(t??=[]).push(r)}return t}function Ca(e,t){if(!e)return t();let n=t;for(let r of e){let o=n;n=()=>ko(r,o)}return n()}function eu(e,t){let n=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(e),...Object.getOwnPropertyDescriptors(t),state:{get:()=>La(n),enumerable:!0}}),r=qr.get(e);return r&&qr.set(n,r),n}function La(e){let{instance:t}=e,n=t.get(),r=qr.get(e);return!r||r.handed?n:(r.base!==n&&(r.base=n,r.state=Ca(r.outers,()=>t.preview(r.options))),r.state??n)}function ko(e,t,n){let r=La(e);return r===e.instance.get()&&!n?t(r):e.instance.view(r,()=>t(r),n)}var Aa=new WeakMap,Pa=e=>!!Aa.get(e)?.isConnected,xi=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(e=>e.destroy()),Hr=new Map,Ra;function tu(e,t){Hr.set(e,t),Ra??=setInterval(()=>{for(let[n,r]of Hr)Pa(n)||(Hr.delete(n),r());Hr.size||(clearInterval(Ra),Ra=void 0)},1e3)}function nu(e,t,n){let r=va(e).options,o=t.get(),a={};for(let s in o){let i=`default${s[0].toUpperCase()}${s.slice(1)}`;i in r&&n[s]===void 0&&(a[i]=o[s])}return a}var yi=new WeakMap;function ru(e){let t=yi.get(e);if(t)return t;let n=go(e,Ti),r=!1;return t=o=>{if(r=!o,o)return n(o);queueMicrotask(()=>{r&&n(null)})},yi.set(e,t),t}function ou(e,t,n,r){ga(e,n.id);let o={};for(let[s,i]of Object.entries(po(e))){let l=Ri[s];l&&(o[l]=c=>{i(c.nativeEvent),c.nativeEvent.defaultPrevented&&!c.isDefaultPrevented()&&c.preventDefault()})}let a=ua(Or(e,t,r),s=>n[Ei[s]??s]!=null);return Ma(o,n,Yc(a),{id:n.id,ref:ru(e)})}function au(e,t,n=[]){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(o=>e[o]===t[o]||n.includes(o))}var Ta=new WeakMap;function su(e,t){for(let n in{...e,...t})if(!(typeof e[n]=="function"&&typeof t[n]=="function")&&!$n(e[n],t[n]))return!0;return!1}function iu(e,t,n,r){let{instance:o}=e,[,a]=gt.useReducer(b=>b+1,0),s=o.part(t,n,!0),i=ko(e,b=>({handle:e,around:r,props:n,snapshot:ho(s,n,b),read:new Set,attrs:Or(s,n,b),present:Gr(s,n,b),version:$r(o)}),r),l=new Proxy(i.snapshot,{get(b,k){return typeof k=="string"&&i.read.add(k),b[k]}}),c=gt.useRef(i),f=qr.get(e);f&&!f.handed&&f.pending.add(c);let m=gt.useCallback((b,k=!1)=>{let S=c.current;ko(S.handle,x=>{if(S.read.size){let w=ho(s,S.props,x);for(let y of S.read)if(!la(w[y],S.snapshot[y]))return S.snapshot=w,!0}let h=Gr(s,S.props,x);return h!==S.present?!0:$r(o)===S.version&&!k?!1:(S.version=$r(o),h&&!au(Or(s,S.props,x),S.attrs,b?void 0:da(s)))},S.around)&&a()},[o,s]);gt.useLayoutEffect(()=>{let b=s.props!==n&&su(s.props,n);ha(s,n),f?.pending.delete(c),s.el&&!Pa(o)&&Aa.set(o,s.el),c.current=i,m(!0),b&&Ta.get(o)?.forEach(k=>k())});let g=fa(s,n);return gt.useLayoutEffect(()=>{let b=()=>m(!0,!0),k=Ta.get(o);k||Ta.set(o,k=new Set),k.add(b);let S=ma(s,()=>{yo?.pending.has(c)||m(!1)},c.current.props);return()=>{k.delete(b),S()}},[s,g,m]),l}var ki=new WeakMap;function lu(e){let t=ki.get(e);return t||ki.set(e,t={context:gt.createContext(null),provides:new Set,keyed:new Set}),t}function Li(e,t,n,r={},o="div"){let a=typeof e=="function"?e:e.primitive,{context:s,provides:i,keyed:l}=lu(a),c=gt.useContext(s),f=typeof e=="function"?c?.handle:e;if(!f)throw new Error(`The ${a.name} ${t} part must be used inside its root.`);let{render:m,...g}=r,b=gt.useMemo(()=>({handle:f,around:{}}),[f]),k=c?.handle===f?c:b,S=l.has(t)?{...n,value:n.id}:n,B=i.has(t)?{handle:f,around:{...k.around,[t]:S},shown:{...k.shown,[t]:n}}:k,x=iu(f,t,n,B.shown),h=f.instance.part(t,n,!0);gt.useLayoutEffect(()=>()=>go(h,Ti)(null),[h]);let w=ko(f,v=>{if(!Gr(h,n,v))return;let I=Ea(m),Z=gt.isValidElement(I)?I.props.id:void 0,A=Z===void 0?g:{...g,id:Z};return ou(h,n,A,v)},B.shown),y=w?wo(o,w,m,x):null;return B===c?y:(0,Si.jsx)(s.Provider,{value:B,children:y})}function Ai({disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:o,onClick:a,render:s,...i}){let l=Ci(bi,{disabled:e,focusableWhenDisabled:t,type:n,pendingAnnouncement:r,debug:o}),c=f=>{l.api.internal.press(f.nativeEvent,m=>a?.(f,m)),f.nativeEvent.defaultPrevented&&!f.isDefaultPrevented()&&f.preventDefault()};return Li(l,"root",{},{...i,render:(f,m)=>wo("button",{...f,onClick:c},s,m)},"button")}var Zr=require("react");var Kt=require("react");var Xr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function ur(e,t){let n=[],r=0,o=0;for(let a=0;a<e.length;a++){let s=e[a];s==="("?r++:s===")"?r--:s===t&&r===0&&(n.push(e.slice(o,a)),o=a+1)}return n.push(e.slice(o)),n.map(a=>a.trim()).filter(Boolean)}var Vr=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Mr(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?Vr(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Ba(e,t,n){let[r,o,a,s]=ur(e," ");return s?[r==="right"?t-Mr(o,t):Mr(o,t),a==="bottom"?n-Mr(s,n):Mr(s,n)]:((r==="top"||r==="bottom"||o==="left"||o==="right")&&([r,o]=[o,r]),[Mr(r,t),Mr(o,n)])}var Pi=new WeakMap;function Er(e,t=""){let n=Pi.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let o=document.createElement("canvas");o.width=o.height=1;let a=o.getContext("2d",{willReadFrequently:!0});a&&(a.drawImage(e,0,0,1,1),a.getImageData(0,0,1,1),r=!0)}catch{}return Pi.set(e,{key:t,ok:r}),r}var Na=new WeakMap;function za(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=Na.get(e);if(!n){let r=n=new Set;Na.set(e,r),e.addEventListener("load",()=>{Na.delete(e),r.forEach(o=>o())},{once:!0})}return n.add(t),!1}var cu=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},So=new Map;function Oi(e){let t=So.get(e);return t||(So.size>200&&So.clear(),t=new Image,cu(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,So.set(e,t)),t}function Ni(e,t,n,r,o,a,s){let i=s.objectFit,l=o.w,c=o.h;if(i!=="fill"){let b=Math.min(o.w/n,o.h/r),k=i==="cover"?Math.max(o.w/n,o.h/r):i==="none"?1:i==="scale-down"?Math.min(1,b):b;l=n*k,c=r*k}let[f,m]=Ba(s.objectPosition,o.w-l,o.h-c),g=a>0||l>o.w+.5||c>o.h+.5;g&&(e.save(),e.beginPath(),e.roundRect(o.x,o.y,o.w,o.h,a),e.clip()),e.drawImage(t,o.x+f,o.y+m,l,c),g&&e.restore()}var Fi=new WeakMap,Bi=!1;function uu(e,t,n,r,o,a){if(Bi)return;let s=`${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`,i=Fi.get(t);if(!i||i.key!==s){let l=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],f=[l,...l.querySelectorAll("*")];c.forEach((g,b)=>{let k=getComputedStyle(g),S=f[b];S.removeAttribute("class"),S.style.fill=k.fill,S.style.stroke=k.stroke,S.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(r.w)),l.setAttribute("height",String(r.h)),l.style.color=n;let m=new Image;m.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,i={key:s,image:m},Fi.set(t,i)}za(i.image,o)&&(Er(i.image)?e.drawImage(i.image,r.x,r.y,r.w,r.h):Bi=!0)}function zi(e,t){let n=[];for(let r of e){let o=ur(r," "),a=[];for(;o.length&&/^-?[\d.]+(%|px)$/.test(o[o.length-1]);)a.unshift(o.pop());if(!o.length)continue;let s=o.join(" ").replace(/currentcolor/gi,t);a.length||n.push({color:s,at:null,px:!1});for(let i of a)n.push({color:s,at:parseFloat(i),px:i.endsWith("px")})}return n.length>1?n:null}function du(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:"url",src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let o=!!r[1],a=ur(r[3],","),s=a[0]??"",i=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=i===""&&s!=="";if(r[2]==="linear"){let k=Math.PI,S="",B=l;if(/^to\s/.test(i)){let h=/top/.test(i)?"t":/bottom/.test(i)?"b":"",w=/left/.test(i)?"l":/right/.test(i)?"r":"";h&&w?S=h+w:k={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[h||w]??Math.PI,B=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(i)){let h=parseFloat(i);k=i.endsWith("turn")?h*Math.PI*2:i.endsWith("grad")?h*Math.PI/200:i.endsWith("rad")?h:h*Math.PI/180,B=!0}let x=zi(B?a.slice(1):a,t);return x&&{kind:"linear",repeating:o,stops:x,angle:k,corner:S}}let c=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(i),[f="",m="center"]=c?i.split(/\s*\bat\s+/):[],g=f.match(/-?[\d.]+(px|%)/g)??[],b=zi(c?a.slice(1):a,t);return b&&{kind:"radial",repeating:o,stops:b,circle:/circle/.test(f)||g.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:g,at:m}}var Mo=new Map;function fu(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=Mo.get(n);return r||(Mo.size>300&&Mo.clear(),r=ur(t,",").map(o=>du(o,e.color)),Mo.set(n,r)),r}function Di(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function Ii(e,t,n,r=1){let o=e.map(f=>f.at===null?null:f.px?f.at/Math.max(t,1e-6):f.at/100);o[0]===null&&(o[0]=0),o[o.length-1]===null&&(o[o.length-1]=1);for(let f=1;f<o.length;f++){if(o[f]===null){let m=f;for(;o[m]===null;)m++;let g=o[f-1],b=Math.max(o[m],g);for(let k=f;k<m;k++)o[k]=g+(b-g)*(k-f+1)/(m-f+1)}o[f]=Math.max(o[f],o[f-1])}let a=[];e.forEach((f,m)=>{let g=o[m],b=e[m-1],k=e[m+1],S=!Xr(f.color),B=S&&!!b&&Xr(b.color),x=S&&!!k&&Xr(k.color);B&&a.push([g,Di(b.color)]),x&&a.push([g,Di(k.color)]),!B&&!x&&a.push([g,f.color])});let s=a[0][0],i=a[a.length-1][0],l=i-s;if(n&&l>1e-4){let f=Math.floor(-s/l),m=Math.ceil((r-s)/l)-f;if(m>200)return null;let g=a;a=[];for(let b=f;b<f+m;b++)for(let[k,S]of g)a.push([k+b*l,S]);s+=f*l,i=s+m*l}let c=Math.max(i-s,.02/Math.max(t,1e-6));return{from:s,to:s+c,stops:a.map(([f,m])=>[Math.min(1,Math.max(0,(f-s)/c)),m])}}function mu(e,t,n,r){if(t.kind==="linear"){let k=t.angle;if(t.corner){let I=Math.atan2(r,n);k={tr:I,br:Math.PI-I,bl:Math.PI+I,tl:-I}[t.corner]??I}let S=Math.sin(k),B=Math.cos(k),x=Math.abs(n*S)+Math.abs(r*B),h=Ii(t.stops,x,t.repeating);if(!h)return;let w=I=>n/2+S*x*(I-.5),y=I=>r/2-B*x*(I-.5),v=e.createLinearGradient(w(h.from),y(h.from),w(h.to),y(h.to));for(let[I,Z]of h.stops)v.addColorStop(I,Z);e.fillStyle=v,e.fillRect(0,0,n,r);return}let[o,a]=Ba(t.at,n,r),s=[Math.abs(o),Math.abs(n-o)],i=[Math.abs(a),Math.abs(r-a)],l=t.extent.startsWith("closest")?Math.min:Math.max,c=l(...s),f=l(...i);if(t.size.length?(c=Vr(t.size[0],n),f=t.size[1]?Vr(t.size[1],r):c):t.circle?c=f=t.extent.endsWith("corner")?Math.hypot(c,f):l(c,f):t.extent.endsWith("corner")&&(c*=Math.SQRT2,f*=Math.SQRT2),c<.01||f<.01)return;let m=Ii(t.stops,c,t.repeating,Math.hypot(Math.max(...s)/c,Math.max(...i)/f));if(!m)return;let g=Math.max(0,c*m.from),b=e.createRadialGradient(0,0,g,0,0,Math.max(c*m.to,g+.001));for(let[k,S]of m.stops)b.addColorStop(k,S);e.save(),e.translate(o,a),e.scale(1,f/c),e.fillStyle=b,e.fillRect(-o,-a*c/f,n,r*c/f),e.restore()}function hu(e,t,n,r,o){let a=fu(t),s=ur(t.backgroundSize,","),i=ur(t.backgroundPosition,","),l=ur(t.backgroundRepeat,",");for(let c=a.length-1;c>=0;c--){let f=a[c];if(!f)continue;let m=null,g=n.w,b=n.h;if(f.kind==="url"){if(m=Oi(f.src),!za(m,o)||!Er(m))continue;g=m.naturalWidth,b=m.naturalHeight}let k=s[c%s.length]??"auto";if(k==="cover"||k==="contain"){let O=(k==="cover"?Math.max:Math.min)(n.w/g,n.h/b);g*=O,b*=O}else{let[O="auto",T="auto"]=ur(k," "),q=g/b;O!=="auto"&&(g=Vr(O,n.w)),T!=="auto"&&(b=Vr(T,n.h)),m&&O!=="auto"&&T==="auto"&&(b=g/q),m&&O==="auto"&&T!=="auto"&&(g=b*q)}if(!(g>=.5&&b>=.5))continue;let[S,B]=Ba(i[c%i.length]??"0% 0%",n.w-g,n.h-b),x=l[c%l.length]??"repeat",[h,w=h]=x.split(" "),y=x!=="repeat-y"&&h!=="no-repeat",v=x!=="repeat-x"&&w!=="no-repeat",I=n.x+S,Z=n.y+B,A=y?Math.floor((r.x-I)/g):0,te=y?Math.floor((r.x+r.w-I-.01)/g):0,re=v?Math.floor((r.y-Z)/b):0,ce=v?Math.floor((r.y+r.h-Z-.01)/b):0;if(!((te-A+1)*(ce-re+1)>400))try{for(let O=re;O<=ce;O++)for(let T=A;T<=te;T++)e.save(),e.translate(I+T*g,Z+O*b),m?e.drawImage(m,0,0,g,b):mu(e,f,g,b),e.restore()}catch{e.restore()}}}function pu(e,t,n,r,o,a,s,i){let l=t.textContent??"",c=l.replace(/\s+/g," ").trim();if(!c)return;i.selectNodeContents(t);let f=[...i.getClientRects()].filter(w=>w.width>.5);if(!f.some(s))return;let m=n.textTransform;m==="uppercase"?c=c.toLocaleUpperCase(a):m==="lowercase"?c=c.toLocaleLowerCase(a):m==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(w,y,v)=>y+v.toUpperCase()));let g=n.direction==="rtl";e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),e.direction=g?"rtl":"ltr",e.textAlign="left",e.fillStyle=n.color,e.textBaseline="alphabetic";let b=e.measureText("Hg\u0130\u015F"),k=b.fontBoundingBoxAscent,S=b.fontBoundingBoxDescent,B=e.measureText(" ").width,x=c.split(" "),h=0;f.forEach((w,y)=>{let v="";if(y===f.length-1)v=x.slice(h).join(" ");else for(;h<x.length;){let A=v?`${v} ${x[h]}`:x[h];if(v&&e.measureText(A).width>w.width+1)break;v=A,h++}if(!v||!s(w))return;let I=y===0&&!g&&/^\s/.test(l)&&w.width-e.measureText(v).width>B*.5?B:0,Z=w.top-o+(w.height-(k+S))/2+k;e.fillText(v,w.left-r+I,Z)})}var nr;function gu(e,t,n,r){let o=e.getTransform(),a=o.a,s=o.d,i=Math.max(0,Math.floor(t.x*a+o.e)),l=Math.max(0,Math.floor(t.y*s+o.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*a+o.e))-i,f=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s+o.f))-l;if(c<1||f<1)return;let m=Math.ceil(r*a*3);nr??=document.createElement("canvas"),nr.width=c+2*m,nr.height=f+2*m;let g=nr.getContext("2d");g&&(g.imageSmoothingEnabled=!1,g.drawImage(e.canvas,i,l,c,f,m,m,c,f),g.drawImage(nr,m,m,1,f,0,m,m,f),g.drawImage(nr,m+c-1,m,1,f,m+c,m,m,f),g.drawImage(nr,0,m,c+2*m,1,0,0,c+2*m,m),g.drawImage(nr,0,m+f-1,c+2*m,1,0,m+f,c+2*m,m),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(i,l,c,f),e.filter=`blur(${r*a}px)`,e.drawImage(nr,i-m,l-m),e.restore())}function bu(e,t){let n=e.position!=="static",r=(n||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function vu(e,t){if(!e||e==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let S=new Path2D;return S.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),S}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[o,a=""]=r[1].split(/\s+round\s+/),s=(S,B)=>S.endsWith("%")?parseFloat(S)/100*B:parseFloat(S)||0,i=o.trim().split(/\s+/),l=s(i[0],t.h),c=s(i[1]??i[0],t.w),f=s(i[2]??i[0],t.h),m=s(i[3]??i[1]??i[0],t.w),g=Math.max(0,t.w-m-c),b=Math.max(0,t.h-l-f),k=new Path2D;return k.roundRect(t.x+m,t.y+l,g,b,Math.min(a?s(a.trim().split(/\s+/)[0],Math.min(g,b)):0,g/2,b/2)),k}var _i=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Fa;function wu(e){if(Fa?.of===e)return Fa.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Fa={of:e,is:t},t}function jn(e,t,n){let{origin:r,region:o,pinnedIn:a,skip:s,onStale:i,cacheKey:l=document.documentElement.className,found:c}=n,f=r.left,m=r.top,g=[],b=h=>!o||h.right>o.left&&h.left<o.right&&h.bottom>o.top&&h.top<o.bottom,k=wu(document.documentElement.lang),S=document.createRange(),B=(h,w,y=!1,v=getComputedStyle(h),I)=>{if(s?.(h)||v.display==="none"||v.visibility==="hidden")return;let Z=w*Number(v.opacity);if(Z<.01)return;if(!y&&h!==t&&(v.position==="fixed"||v.position==="sticky")){g.push({element:h,opacity:w}),c?.pinned.push(h);return}let A=()=>{let O=/flex|grid/.test(v.display),T=[];for(let q of h.childNodes){if(!(q instanceof Element)){T.push({node:q,childStyle:null,layer:1,z:0});continue}let ee=getComputedStyle(q),P;if(ee.position!=="fixed"&&ee.position!=="sticky"&&ee.display!=="contents"&&(P=q.getBoundingClientRect(),_i(P)||!b(P)))continue;let[z,j]=bu(ee,O);T.push({node:q,childStyle:ee,layer:z,z:j,rect:P})}T.sort((q,ee)=>q.layer-ee.layer||q.z-ee.z);for(let{node:q,childStyle:ee,rect:P}of T)ee?B(q,Z,!1,ee,P):q.nodeType===Node.TEXT_NODE&&(e.globalAlpha=Z,pu(e,q,v,f,m,k,b,S))};if(v.display==="contents"){A();return}let te=I??h.getBoundingClientRect();if(_i(te)||!b(te))return;if(c){if(y)c.touched=!0;else if(!c.loose){let O=h.style;c.loose=v.animationName!=="none"||v.backgroundImage!=="none"&&v.backgroundAttachment.includes("fixed")||!!O&&!!(O.transform||O.translate||O.rotate||O.scale)}}let re={x:te.left-f,y:te.top-m,w:te.width,h:te.height},ce=vu(v.clipPath,re);ce&&(e.save(),e.clip(ce));try{x(h,v,te,re,Z,A)}finally{ce&&e.restore()}},x=(h,w,y,v,I,Z)=>{let A=Math.min(parseFloat(w.borderTopLeftRadius)||0,y.width/2,y.height/2),te=/blur\(([\d.]+)px\)/.exec(w.backdropFilter);te&&gu(e,v,A,Number(te[1])),e.globalAlpha=I;let re=w.backgroundClip!=="text";if(re&&Xr(w.backgroundColor)&&(e.beginPath(),e.roundRect(v.x,v.y,v.w,v.h,A),e.fillStyle=w.backgroundColor,e.fill()),re&&w.backgroundImage!=="none"){let T={...v};o&&(T.x=Math.max(v.x,o.left-f),T.y=Math.max(v.y,o.top-m),T.w=Math.min(v.x+v.w,o.right-f)-T.x,T.h=Math.min(v.y+v.h,o.bottom-m)-T.y);let q=w.backgroundAttachment.includes("fixed")?{x:-f,y:-m,w:innerWidth,h:innerHeight}:v;e.save(),e.beginPath(),e.roundRect(v.x,v.y,v.w,v.h,A),e.clip(),hu(e,w,q,T,i),e.restore()}let ce=parseFloat(w.borderTopWidth)||0;if(ce>0&&w.borderTopStyle!=="none"&&Xr(w.borderTopColor)&&(e.beginPath(),e.roundRect(v.x+ce/2,v.y+ce/2,v.w-ce,v.h-ce,Math.max(0,A-ce/2)),e.lineWidth=ce,e.strokeStyle=w.borderTopColor,e.setLineDash(w.borderTopStyle==="dashed"?[4,3]:[]),e.stroke(),e.setLineDash([])),h instanceof SVGSVGElement){uu(e,h,w.color,v,i,l);return}if(h instanceof HTMLCanvasElement){h.width&&h.height&&Er(h)&&e.drawImage(h,v.x,v.y,v.w,v.h);return}if(h instanceof HTMLImageElement){let T=h.currentSrc||h.src;if(!T)return;let q=h.complete&&h.naturalWidth&&Er(h,T)?h:Oi(T);za(q,i)&&Er(q,T)&&Ni(e,q,q.naturalWidth,q.naturalHeight,v,A,w);return}if(h instanceof HTMLVideoElement){h.readyState>=2&&h.videoWidth&&Er(h,h.currentSrc)&&Ni(e,h,h.videoWidth,h.videoHeight,v,A,w);return}let O=h!==t&&w.overflow!=="visible"&&h!==document.body&&h!==document.documentElement;O&&(e.save(),e.beginPath(),e.roundRect(v.x,v.y,v.w,v.h,A),e.clip()),Z(),O&&e.restore()};B(t,1);for(let h=0;h<g.length;h++){if(a){let w=g[h].element.getBoundingClientRect();if(!(w.right>a.left&&w.left<a.right&&w.bottom>a.top&&w.top<a.bottom))continue}B(g[h].element,g[h].opacity,!0)}e.globalAlpha=1}function Eo(e,t,n,r,o){jn(e,t,{...o,origin:n,region:{left:n.left-r,top:n.top-r,right:n.left+n.width+r,bottom:n.top+n.height+r}})}function Ot(e,t,{omega:n,zeta:r},o){let a=e.x-t;if(r>.9995){let l=e.v+n*a,c=Math.exp(-n*o);e.x=t+(a+l*o)*c,e.v=(e.v-n*l*o)*c}else{let l=n*Math.sqrt(1-r*r),c=(e.v+r*n*a)/l,f=Math.exp(-r*n*o),m=Math.cos(l*o),g=Math.sin(l*o),b=(a*m+c*g)*f;e.x=t+b,e.v=f*l*(c*m-a*g)-r*n*b}let s=Math.max(1,Math.abs(t)),i=Math.abs(e.x-t)<5e-4*s&&Math.abs(e.v)<.005*s;return i&&(e.x=t,e.v=0),!i}var Kr={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},lt={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Ia={...Kr,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},xu={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Gi={...Kr,stack:3.5,hold:.5},ih={...Ia,stack:Gi.stack,hold:Gi.hold},gn={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},un={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Mt={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Yn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function _a(e){return Yn.on?Math.min(Math.max(Yn.reach*e,Yn.reachMin),Math.max(Yn.reachMin,Yn.reachMax)):0}var Un={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Da=new WeakSet;var Ui=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Wi(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var ht=(e,t,n)=>e+(t-e)*n,X=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Fn=(e,t,n)=>{let r=X((n-e)/(t-e));return r*r*(3-2*r)},rr=(e,t,n)=>[ht(e[0],t[0],n),ht(e[1],t[1],n),ht(e[2],t[2],n)],Hi=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,yu=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function dr(e){for(let t=e;t;t=t.parentElement){let n=getComputedStyle(t).backgroundColor;if(yu(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Rr=120,$i=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],ku=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Su=`#version 300 es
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
`;function Mu(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return null;let n=(u,d)=>{let C=t.createShader(u);return C?(t.shaderSource(C,d),t.compileShader(C),C):null},r=n(t.VERTEX_SHADER,ku),o=n(t.FRAGMENT_SHADER,Su),a=t.createProgram();if(!r||!o||!a)return null;if(t.attachShader(a,r),t.attachShader(a,o),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS)){for(let u of[r,o])t.getShaderParameter(u,t.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",t.getShaderInfoLog(u));return null}t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let s=t.getAttribLocation(a,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i=()=>{let u=document.createElement("canvas");return{canvas:u,ctx:u.getContext("2d")}},l=u=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,u?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},c=u=>{let d=t.createTexture();return t.bindTexture(t.TEXTURE_2D,d),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),l(u),u&&t.generateMipmap(t.TEXTURE_2D),d},f=i(),m=(u,d,C,M)=>{let p=d.width,R=d.height;if(!u.tex||u.w!==p||u.h!==R?(u.tex&&t.deleteTexture(u.tex),u.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,u.tex),l(C),t.texStorage2D(t.TEXTURE_2D,C?Math.floor(Math.log2(Math.max(p,R)))+1:1,t.RGBA8,p,R),u.w=p,u.h=R,M=null):t.bindTexture(t.TEXTURE_2D,u.tex),M&&f.ctx){let L=Math.min(p,Math.max(f.canvas.width,M.w)),H=Math.min(R,Math.max(f.canvas.height,M.h));(f.canvas.width!==L||f.canvas.height!==H)&&(f.canvas.width=L,f.canvas.height=H),M={x:Math.min(M.x,p-L),y:Math.min(M.y,R-H),w:L,h:H};let $=f.ctx;$.globalCompositeOperation="copy",$.imageSmoothingEnabled=!1,$.drawImage(d,M.x,M.y,M.w,M.h,0,0,M.w,M.h),t.texSubImage2D(t.TEXTURE_2D,0,M.x,R-M.y-M.h,t.RGBA,t.UNSIGNED_BYTE,f.canvas)}else M=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,d);return C&&t.generateMipmap(t.TEXTURE_2D),M??null},g=i(),b=i();if(!g.ctx||!b.ctx)return null;let k=12,S=new Map,B=0,x=(u,d)=>{let C=i();return C.canvas.width=u,C.canvas.height=d,C},h=(u,d,C,M)=>{let p=`${u}x${d}|${C}x${M}`,R=S.get(p);if(!R){if(S.size>=k){let L="",H=1/0;for(let[Q,N]of S)N.used<H&&([L,H]=[Q,N.used]);let $=S.get(L);for(let Q of $?[$.back,$.front]:[])Q&&(Q.canvas.width=Q.canvas.height=0);S.delete(L)}S.set(p,R={back:x(u,d),front:null,used:0})}return C&&!R.front&&(R.front=x(C,M)),R.used=++B,R},w={most:2},y=(u,d)=>{let C=u.refraction;if(!C||u.blob?.material||X(C.blurMix??1)<1)return 0;let M=Math.max(0,C.blur??0)*Math.min(1,Math.max(.05,u.tune?.frostEdge??1))*d;return M>0?X(Math.floor(Math.log2(M*.8)-.5),0,w.most):0},v=new Map,I=i();if(!I.ctx)return null;let Z=[],A=new Map,te=.5,re=400,ce=2e3,O=!1,T=!1,q={back:c(!0),front:c(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,q.front),t.activeTexture(t.TEXTURE0);let ee=120;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(a,"uBack"),0),t.uniform1i(t.getUniformLocation(a,"uFront"),1),t.uniform1i(t.getUniformLocation(a,"uAround"),2);let P={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(a,"uFrostPic"),3);let z=t.getUniformLocation(a,"uFrostPass"),j=0,Y={tex:null,fbo:null,w:0,h:0,broken:!1},Me=(u,d)=>{if(Y.broken)return!1;if(Y.tex&&Y.w>=u&&Y.h>=d)return!0;let C=Math.max(Y.w,u),M=Math.max(Y.h,d);return Y.tex&&t.deleteTexture(Y.tex),Y.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Y.tex),l(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,C,M),Y.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,Y.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Y.tex,0),Y.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),Y.w=C,Y.h=M,!Y.broken},V=new Map,D=u=>(V.has(u)||V.set(u,t.getUniformLocation(a,u)),V.get(u)??null),_=[],ue=[],he=[],E=(u,d,C,M,p)=>{ue.push(u),he.push(C===void 0?1:M===void 0?2:p===void 0?3:4),_.push(d,C??0,M??0,p??0)},Te=new Map,Le=()=>{for(let u=0;u<ue.length;u++){let d=u*4,C=_[d],M=_[d+1],p=_[d+2],R=_[d+3],L=Te.get(ue[u]);if(L&&L[0]===C&&L[1]===M&&L[2]===p&&L[3]===R)continue;L?[L[0],L[1],L[2],L[3]]=[C,M,p,R]:Te.set(ue[u],L=[C,M,p,R]);let H=D(ue[u]);he[u]===1?t.uniform1f(H,C):he[u]===2?t.uniform2f(H,C,M):he[u]===3?t.uniform3f(H,C,M,p):t.uniform4f(H,C,M,p,R)}},Ae=new WeakMap,nt=new Set,Pe=window.matchMedia("(prefers-reduced-motion: reduce)"),ut=!1,xt=document.createElement("canvas");xt.width=xt.height=1;let W=xt.getContext("2d",{willReadFrequently:!0}),U=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ie=new Map,pt=u=>{if(!W)return[1,1,1,1];let d=U.test(u)&&!/currentcolor/i.test(u),C=d?ie.get(u):void 0;if(C)return[C[0],C[1],C[2],C[3]];let M=document.createElement("span");M.style.color=u,document.body.appendChild(M);let p=getComputedStyle(M).color;M.remove(),W.clearRect(0,0,1,1),W.fillStyle=p,W.fillRect(0,0,1,1);let[R,L,H,$]=W.getImageData(0,0,1,1).data;return d&&(ie.size>400&&ie.clear(),ie.set(u,[R/255,L/255,H/255,$/255])),[R/255,L/255,H/255,$/255]},Ne={x:0,y:0,active:!1,moved:!1,mix:0},Ue={x:0,y:0,over:null,id:-1},Ke=new Map,Ze=!1,Lt=u=>u.canvas.parentElement,Qt=u=>!!u.blob&&Math.abs(Ue.x-(u.sx-u.bodyX+u.blob.x))<=u.blob.hx&&Math.abs(Ue.y-(u.sy+u.blob.y))<=u.blob.hy,rt=(u,d)=>{if((Math.abs(Ue.x-d.sx)>d.hx||Math.abs(Ue.y-d.sy)>d.hy)&&!Qt(d))return!1;if(d.free)return!0;let C=Lt(u);return!!C&&Ue.over instanceof Node&&C.contains(Ue.over)&&!C.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Oe=u=>{let d=Lt(u);for(let[C,M]of Ke){let p=Lt(C);if(C!==u&&!M.free&&C.visible&&d&&p&&p!==d&&d.contains(p)&&rt(C,M))return!1}return!0},yt=(u,d,C)=>{let M=Ke.get(u);if(!M)return!1;let p=M.press||M.key,R=gn.on&&p?gn.press:0;if(C){let L=M.glow.x!==R;return M.glow.x=R,M.glow.v=0,L}return Ot(M.glow,R,p?{omega:2*Math.PI/Math.max(gn.rise,.01),zeta:X(1-gn.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(gn.fade,.01),zeta:1},d)},ot=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",bt=new Map,$t=(u,d=!1)=>{if(d)return{...$t(u),...xu};if(u<=0)return Kr;if(u>=1)return Ia;let C={...Kr};for(let M of Object.keys(C))C[M]=ht(Kr[M],Ia[M],u);return C},Gt=(u,d,C,M,p,R=!1,L=!1)=>{let H=Lt(u);if(!H)return null;let $=bt.get(u);$||bt.set(u,$={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let Q=H.getBoundingClientRect();$.glow.x<.08&&($.spread.x=$.spread.v=0),$.x=d===void 0?0:X(d-(Q.left+Q.width/2),-Q.width/2,Q.width/2),$.y=C===void 0?0:X(C-(Q.top+Q.height/2),-Q.height/2,Q.height/2),$.choice=!!M,$.halo=R,$.brief=L,$.height=(M??p??H).offsetHeight,$.small=M?0:1-Fn(2,2.4,(p??H).offsetWidth/Math.max($.height,1));let N=$t($.small,$.brief);return $.level=Math.min(Math.max($.glow.x,0)+(M?N.select:1),N.stack),$.hold=N.hold,je(),$},Ce=(u,d,C)=>{let M=bt.get(u);if(!M)return!1;if(C){let Q=M.glow.x!==0;return M.glow.x=M.glow.v=M.spread.x=M.spread.v=M.hold=0,Q}let p=M.by!==-1||M.key||M.hold>0,R=M.hold>0;M.hold=Math.max(0,M.hold-d);let L=$t(M.small,M.brief),H=Ot(M.glow,p?M.level:0,{omega:p?L.riseSpeed:L.fadeSpeed,zeta:1},d),$=Ot(M.spread,p||M.glow.x>.004?1:0,{omega:L.spreadSpeed,zeta:1},d);return R||H||$&&M.glow.x>.004},vt=u=>{let d=bt.get(u);if(!d||d.glow.x<=.004)return;let C=$t(d.small,d.brief),M=Math.max(.5,u.grow??1),p=X(d.spread.x),R=d.choice?C.selectReach+C.selectSpread*p:C.reach+C.spread*p;return{x:d.x/M,y:d.y/M,r:d.height*R,amount:Math.max(0,d.glow.x)*C.amount,blob:1,halo:d.halo?{around:"body",amount:C.halo}:void 0}},At=new Map,kn=u=>{let d=At.get(u);return d||At.set(u,d={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),d},Ut=(u,d)=>{let C=u.getBoundingClientRect();return{x:C.left+C.width/2-d.x.x,y:C.top+C.height/2-d.y.x}},Ln=(u,d)=>{d.by=null,u.held=!1},Sn=(u,d,C)=>{let M=At.get(u);if(!M&&u.grow===void 0)return!1;let p=Lt(u);if(!p)return!1;let R=M??kn(u);R.by&&(u.pull!==!0||!Mt.on)&&Ln(u,R);let L=1,H=1,$=!1;if(C)R.x.x=R.x.v=R.y.x=R.y.v=R.driftX=R.driftY=0;else if(R.by||R.x.x!==0||R.y.x!==0||R.x.v!==0||R.y.v!==0||R.driftX!==0||R.driftY!==0){let It=Math.max(p.offsetWidth,1),_t=Math.max(p.offsetHeight,1),Tt=Math.max(It,_t),Bt=Tt<=Mt.smallUntil,Ve=0,K=0,G=R.by;if(G){let de=Ut(p,R),We=Bt?G.nowX-G.x-(de.x-G.cx):G.nowX-X(G.nowX,de.x-It/2,de.x+It/2),ve=Bt?G.nowY-G.y-(de.y-G.cy):G.nowY-X(G.nowY,de.y-_t/2,de.y+_t/2),_e=Bt?Mt.smallReach+Mt.smallReachPerPx*Tt:Math.min(Mt.reachMax,Mt.reach+Mt.reachPerPx*Tt);Ve=Wi(We,_e,Mt.resistance),K=Wi(ve,_e,Mt.resistance),d>0&&(R.driftX+=((de.x-G.lastX)/d-R.driftX)*Math.min(1,d*Mt.driftIn),R.driftY+=((de.y-G.lastY)/d-R.driftY)*Math.min(1,d*Mt.driftIn)),G.lastX=de.x,G.lastY=de.y}else R.driftX=Math.abs(R.driftX)<1?0:R.driftX*Math.exp(-d*Mt.driftOut),R.driftY=Math.abs(R.driftY)<1?0:R.driftY*Math.exp(-d*Mt.driftOut);let ae=G?{omega:2*Math.PI/(Mt.follow+Mt.followPerPx*G.size),zeta:1}:{omega:2*Math.PI/Mt.release,zeta:1-Mt.releaseBounce},ye=Ot(R.x,Ve,ae,d),Ge=Ot(R.y,K,ae,d),Ye=Bt?Mt.smallStretchMax:Mt.stretchMax,se=(de,We,ve)=>Math.min(Ye,Mt.stretch*Math.abs(de.x)/We+Mt.stretchPerSpeed*Math.abs(de.v)+Mt.stretchPerDrift*Math.abs(ve)),at=se(R.x,It,R.driftX),Fe=se(R.y,_t,R.driftY);L=(1+at)/Math.sqrt(1+Fe),H=(1+Fe)/Math.sqrt(1+at),$=!!G||ye||Ge||R.driftX!==0||R.driftY!==0}let Q=Math.abs(R.x.x)>.01||Math.abs(R.y.x)>.01,N=`${R.x.x.toFixed(3)}px`,ke=`${R.y.x.toFixed(3)}px`,ge=Q?R.own?`calc(${R.own[0]} + ${N}) calc(${R.own[1]??"0px"} + ${ke})`:`${N} ${ke}`:"",oe=u.grow??1,Xe=Math.abs(L-1)<1e-4&&Math.abs(H-1)<1e-4,Rt=Xe?oe===1?"":oe.toFixed(4):`${(oe*L).toFixed(5)} ${(oe*H).toFixed(5)}`;(ge!==R.moved||Rt!==R.scaled)&&($=!0),ge!==R.moved&&(p.style.translate=R.moved=ge),Rt!==R.scaled&&(p.style.scale=R.scaled=Rt);let pe=u.pulled??(u.pulled={x:0,y:0,sx:1,sy:1});return pe.x=Q?R.x.x:0,pe.y=Q?R.y.x:0,pe.sx=Xe?1:L,pe.sy=Xe?1:H,$},F=u=>{let d=Ne.x-u.screenX,C=Ne.y-u.screenY,M=Math.hypot(d,C),p=u.cursorLight?Ne.mix:0;return{aim:p>0&&M>.5?Math.round(Math.atan2(C,d)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:p}},xe=(u,d)=>{let C=gn.on&&d.pointerLight!==!1?X(u.glow.x):0;if(C<=0)return null;let M=.2126*d.surface[0]+.7152*d.surface[1]+.0722*d.surface[2],p=u.onBlob&&u.blob?Math.max(u.blob.hx,u.blob.hy):Math.max(d.hx,d.hy),R=X(gn.size*2*p,gn.sizeMin,Math.max(gn.sizeMin,gn.sizeMax));return[u.x,u.y,R,C*X(ht(gn.strengthDark,gn.strength,Fn(.25,.6,M)))]},le=4,Ie=Array.from({length:le},(u,d)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(C=>`${C}[${d}]`)),De=Array.from({length:le},(u,d)=>`uNearPair[${d}]`),Qe=Ie[0].length*4+2,fe=u=>u.refraction?u.strength*Math.max(0,u.tune?.mirror??1)*X((1-u.refraction.frost)/.4):0,be=u=>{let d=u.reflection?X(u.reflection.height*lt.reach,lt.reachMin,Math.max(lt.reachMin,lt.reachMax)):0;return{deep:Math.max(.01,lt.depth)*Math.max(1,Math.min(u.hx,u.hy,d||1/0)),reach:fe(u)>0&&u.reflection?d:0,soft:Math.max(0,lt.soft)*d}},me=new Map,dt=new Set,Pt=!1,Mn=(u,d)=>{let C=Lt(u);if(!C||!d||d.width<2||d.height<2)return null;let M=d.scale&&d.scale>0?d.scale:1,p=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)),R=d.refraction?(d.band??0)*d.unit:0;return{v:u,m:d,host:C,g:M,sx:d.screenX,sy:d.screenY,x:d.screenX+d.bodyX*M,y:d.screenY,hx:Math.max(d.hx,.5*d.unit)*M,hy:Math.max(d.hy,.5*d.unit)*M,r:p*M,fr:Math.min(Math.max(p,R),Math.max(0,Math.min(d.hx,d.hy)-.5))*M,rest:Rr*d.unit*M,du:d.unit*M}},sn=(u,d,C,M,p)=>{let R=1/u.du,L=d.m,H=L.refraction,$=L.border?Math.max(0,L.borderWidth??1):0,Q=L.border??L.color;p.push((d.x-u.sx)*R,(d.y-u.sy)*R,d.hx*R,d.hy*R),p.push(d.r*R,d.fr*R,Math.max(C*R,.001),Math.max(L.bevel,2)*d.du*R),p.push(L.color[0],L.color[1],L.color[2],H?X(H.frost):0),p.push(Q[0],Q[1],Q[2],$>0?X(L.borderAlpha??1):0),p.push((H?.refract??0)*d.du*R,H?1:0,$*d.g*R,F(L).aim),p.push(L.shadow*L.strength,L.shadowSoftness*d.du*R,L.shadowOffset*d.du*R,d.du*R);let N=be(L),ke=fe(u.m);p.push(N.deep*d.g*R,N.reach*d.g*R,N.soft*d.g*R,ke>0?fe(L)/ke:0);let ge=L.glow??vt(d.v);ge?p.push((d.sx+ge.x*d.g-u.sx)*R,(d.sy+ge.y*d.g-u.sy)*R,ge.r*d.g*R,Math.max(0,ge.amount)):p.push(0,0,1,0);let oe=Ke.get(d.v),Xe=oe?xe(oe,L):null;Xe?p.push((d.sx+Xe[0]*d.g-u.sx)*R,(d.sy+Xe[1]*d.g-u.sy)*R,Xe[2]*d.g*R,Xe[3]):p.push(0,0,1,0),p.push(u.host.compareDocumentPosition(d.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,M)},Ee=u=>{let d=[],C=new Set;for(let L of nt){if(L.button!==!0||!L.visible)continue;C.add(L);let H=u.get(L);H===void 0&&u.set(L,H=L.lens(!1));let $=Mn(L,H);$&&d.push($)}dt=C;let M=new Set,p=new Set,R=new Set;for(let L of d){let H=[];for(let ge of d){if(ge===L||L.host.contains(ge.host)||ge.host.contains(L.host))continue;let oe=_a(Math.min(L.rest,ge.rest));if(oe<=0)continue;let Xe=Math.max(Math.abs(ge.x-L.x)-L.hx-ge.hx,Math.abs(ge.y-L.y)-L.hy-ge.hy),Rt=oe*(1-Fn(.5,1,Xe/oe));Rt>.05&&H.push({b:ge,gap:Xe,k:Rt,join:(1-Fn(oe/4,oe/2,Xe))*X(Yn.light)})}H.sort((ge,oe)=>ge.gap-oe.gap);let $=[],Q=[];for(let{b:ge,k:oe,join:Xe}of H.slice(0,le))sn(L,ge,oe,Xe,$),Q.push(ge.host);let N=me.get(L.v);((N?.length??0)!==$.length||$.some((ge,oe)=>ge!==N[oe]))&&M.add(L.v),$.length?(me.set(L.v,$),R.add(L.v)):me.delete(L.v);let ke=L.v.near??[];(ke.length!==Q.length||Q.some(ge=>!ke.includes(ge)))&&(L.v.near=Q.length?Q:void 0,p.add(L.v))}for(let L of[...me.keys()])R.has(L)||(me.delete(L),M.add(L));return{changed:M,regrouped:p}},Ht={grain:32,most:.85},Et=(u,d,C,M,p,R)=>{let L=d.refraction;if(!L?.part||R||(L.blur??0)>0||(L.radial??0)>0||L.bezel&&L.bezel.depth>0||L.magnify<=-1||d.blob||d.droplet&&d.droplet.r>0||d.droplets?.length||u.button===!0&&Yn.on&&me.get(u)?.length)return null;let H=d.unit,$=L.magnify>=0?1:1/(1+L.magnify),Q=Math.max(d.hx,H/2)+2,N=Math.max(d.hy,H/2)+2,ke=Math.abs(L.refract)*(1+.35*Math.abs(L.dispersion))*H,ge=Math.max(L.blurCenter,L.blurEdge)+Math.log2(Math.max(H*C/2.27,.001)),oe=2**(Math.ceil(Math.max(ge,0))+2)+4,Xe=(Tt,Bt,Ve)=>{let K=Math.max(0,Math.floor(X(Tt*C,0,Ve)-oe)),G=Math.min(Ve,Math.ceil(X(Bt*C,0,Ve)+oe)),ae=Math.min(Ve,Math.ceil((G-K)/Ht.grain)*Ht.grain);return[Math.max(0,Math.min(K,Ve-ae)),ae]},[Rt,pe]=Xe(d.cx+Math.min(0,$*(d.bodyX-Q))-ke,d.cx+Math.max(0,$*(d.bodyX+Q))+ke,M),[It,_t]=Xe(d.cy-$*N-ke,d.cy+$*N+ke,p);return pe*_t<Ht.most*M*p?{x:Rt,y:It,w:pe,h:_t}:null},kt=(u,d)=>!u||!!d&&u.x<=d.x&&u.y<=d.y&&u.x+u.w>=d.x+d.w&&u.y+u.h>=d.y+d.h,Wt={pad:3,most:.85},Nt=(u,d,C,M,p,R)=>{if(p||R||u.blob||u.droplet&&u.droplet.r>0||u.droplets?.length)return null;let L=u.unit,H=Math.max(u.hx/L,.5),$=Math.max(u.hy/L,.5),Q=H,N=$,ke=$;if(u.shadow*u.strength>0){let Tt=u.shadowSoftness,Bt=u.shadowOffset;if(!(Tt>0)||!Number.isFinite(Bt))return null;Q=H+1.5*Tt,N=$+Math.max(0,Tt-Bt,1.5*Tt-1.6*Bt),ke=$+Math.max(0,Tt+Bt,1.5*Tt+1.6*Bt)}let ge=L*d,oe=(u.cx+u.bodyX)/L,Xe=u.cy/L,Rt=Math.max(0,Math.floor((oe-Q)*ge)-Wt.pad),pe=Math.min(C,Math.ceil((oe+Q)*ge)+Wt.pad),It=Math.max(0,Math.floor((Xe-N)*ge)-Wt.pad),_t=Math.min(M,Math.ceil((Xe+ke)*ge)+Wt.pad);return pe>Rt&&_t>It&&(pe-Rt)*(_t-It)<Wt.most*C*M?{x:Rt,y:It,w:pe-Rt,h:_t-It}:null},qt=(u,d,C,M)=>{let p=M!==void 0?M:u.lens(d),R=Ae.get(u);if(R||Ae.set(u,R={sent:[],box:""}),!p||p.width<2||p.height<2){u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height),R.sent.length=0;return}let L=`${p.left}|${p.top}|${p.width}|${p.height}`;if(L!==R.box){R.box=L;let J=u.canvas.style;J.left=`${p.left}px`,J.top=`${p.top}px`,J.width=`${p.width}px`,J.height=`${p.height}px`}let H=Math.min(window.devicePixelRatio||1,2),$=Math.max(2,Math.round(p.width*H)),Q=Math.max(2,Math.round(p.height*H));(u.canvas.width!==$||u.canvas.height!==Q)&&(u.canvas.width=$,u.canvas.height=Q,R.sent.length=0);let N=p.unit,ke=p.refraction,ge=!0,oe,Xe,Rt=!!ke&&ke.paint.length>1,pe=y(p,H),It=ke?.part?Et(u,p,H,$,Q,pe):null;if(ke){oe=v.get(u),oe||v.set(u,oe={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let J=performance.now(),wt=oe.w===$&&oe.h===Q&&oe.skip===pe,it=kt(oe.held,It);if(ge=!C&&wt&&it&&J-oe.at<ee,!ge){let st=pe?Math.max(2,Math.ceil($/2**pe)):$,Cn=pe?Math.max(2,Math.ceil(Q/2**pe)):Q,Vt=h(st,Cn,Rt?$:0,Rt?Q:0);Vt.back.ctx.setTransform(1,0,0,1,0,0),Vt.back.ctx.clearRect(0,0,st,Cn),pe?Vt.back.ctx.setTransform(st/p.width,0,0,Cn/p.height,0,0):Vt.back.ctx.setTransform(H,0,0,H,0,0),Rt&&Vt.front&&(Vt.front.ctx.setTransform(1,0,0,1,0,0),Vt.front.ctx.clearRect(0,0,$,Q),Vt.front.ctx.setTransform(H,0,0,H,0,0)),ge=ke.paint(Vt.back.ctx,(Vt.front??b).ctx)===!1&&wt&&it,ge||(Xe=Vt,oe.w=$,oe.h=Q,oe.skip=pe,oe.at=J)}}_.length=ue.length=he.length=0;let _t=ke?X((1-ke.frost)/.4):0,Tt=p.strength*Math.max(0,p.tune?.mirror??1)*_t,Bt=Tt>.001?p.reflection:void 0;if(d&&p.reflection&&!Bt){let J=A.get(u);J&&(J.due=!0)}let Ve;if(Bt){let J=A.get(u);J||A.set(u,J={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let wt=J,it=X(Bt.height*lt.reach,lt.reachMin,Math.max(lt.reachMin,lt.reachMax)),st=Math.max(2,Math.ceil((p.width+2*it)*te)),Cn=Math.max(2,Math.ceil((p.height+2*it)*te)),Vt=performance.now();if((d||Bt.live&&C||J.w!==st||J.h!==Cn||J.reach!==it)&&(J.due=!0),J.due&&J.w&&O&&!Bt.live&&Vt-J.at<ce)J.busy=!0;else if(J.due&&J.w&&Vt-J.at<re)J.timer||(J.timer=window.setTimeout(()=>{wt.timer=0,A.get(u)===wt&&(u.repaint=!0,je())},re-(Vt-J.at)));else if(J.due){J.due=!1,(I.canvas.width!==st||I.canvas.height!==Cn)&&(I.canvas.width=st,I.canvas.height=Cn);let pn=I.ctx;pn.setTransform(1,0,0,1,0,0),pn.clearRect(0,0,st,Cn),pn.setTransform(te,0,0,te,it*te,it*te),Bt.paint(pn,it),Ve=J,J.w=st,J.h=Cn,J.at=Vt,J.left=p.left,J.top=p.top,J.reach=it,Z.push(J),ge=!1}E("uAroundBox",(J.left-p.left-J.reach)/N,(J.top-p.top-J.reach)/N,J.w/te/N,J.h/te/N),E("uAroundScale",te*N),E("uReach",it/N)}else E("uAroundBox",0,0,1,1),E("uAroundScale",1),E("uReach",0);E("uTextured",ke?1:0),E("uRefract",ke?.refract??0),E("uMag",ke?.magnify??0),E("uDisp",ke?.dispersion??0),E("uBlurCenter",ke?.blurCenter??0),E("uBlurEdge",ke?.blurEdge??0),E("uBlurShift",Math.log2(Math.max(N*H/2.27,.001))),E("uFrost",ke?.frost??0),E("uBackSkip",pe),E("uFrostBlur",Math.max(0,ke?.blur??0)/N),E("uFrostMix",X(ke?.blurMix??1));let K=Math.max(0,ke?.radial??0);E("uRadial",K*window.innerWidth/N,K*window.innerHeight/N);let G=ke?.bezel&&ke.bezel.depth>0?ke.bezel:void 0;E("uBezel",G?G.depth/N:0,G?G.bend/N:0,G?X(G.zoom??1,.25,8):1,G?Math.max(0,G.split??0):0),E("uBezelShine",G?X(G.shine??0):0),E("uCssPx",1/N),E("uSize",$,Q),E("uUnit",N*H),E("uDevicePx",1/(N*H)),E("uCenter",p.cx/N,p.cy/N),E("uHalf",Math.max(p.hx/N,.5),Math.max(p.hy/N,.5));let ae=Math.max(0,Math.min(p.radius,p.hx-.5,p.hy-.5)/N);E("uRadius",ae);let ye=ke?G?G.depth/N:p.band??0:0;E("uBand",ye);let Ge=J=>Math.min(Math.max(J,ye),Math.max(0,(Math.min(p.hx,p.hy)-.5)/N));E("uFieldRadius",Ge(ae));let[Ye,se,at,Fe]=p.corners?p.corners.map(J=>Math.max(0,Math.min(J,p.hx-.5,p.hy-.5)/N)):[ae,ae,ae,ae];E("uCorners",Ye,se,at,Fe),E("uFieldCorners",Ge(Ye),Ge(se),Ge(at),Ge(Fe)),E("uBodyX",p.bodyX/N),E("uDrop",(p.droplet?.x??0)/N,(p.droplet?.r??0)/N,(p.droplet?.k??0)/N);let de=p.droplets,We=de?Math.min($i.length,de.length):0;E("uDropCount",We);for(let J=0;J<We;J++)E($i[J],de[J].x/N,de[J].y/N,de[J].r/N,de[J].k/N);let ve=p.blob;E("uBlob",(ve?.x??0)/N,(ve?.y??0)/N,(ve?.hx??0)/N,(ve?.hy??0)/N),E("uBlobShape",(ve?.r??0)/N,(ve?.k??0)/N),E("uBlobNeck",(ve?.neck?.x??0)/N,(ve?.neck?.w??0)/N),E("uBlobFade",ve?.fade?.amount??0,ve?.fade?.reach??.5);let _e=ve?.material;E("uBlobMat",X(_e?.frost??0),Math.max(0,_e?.blur??0)/N,Math.max(.05,_e?.bendCurve??1.6),.35*Math.max(.05,_e?.bendDepth??1)),E("uBlobLine",Math.max(0,_e?.borderWidth??0)/N,X(_e?.borderAlpha??0),_e?1:0,X(_e?.borderShade??1));let et=_e?.color??p.color;E("uBlobLook",et[0],et[1],et[2],Math.max(0,_e?.saturation??p.tune?.saturation??1)),E("uBevel",Math.max(p.bevel,2));let He=p.tune??{};E("uRim",.55*p.strength*(He.rim??1)),E("uCaustic",.08*p.strength*(He.caustic??1)),E("uInner",.1*p.strength*(He.inner??1)),E("uTopRefl",.3*p.strength*(He.reflection??1)),E("uTopBase",.02*p.strength*(He.reflection??1)),E("uRimWidth",Math.max(.05,He.rimWidth??1)),E("uFresnel",.02*(He.fresnel??1));let Je=p.reflection?X(p.reflection.height*lt.reach,lt.reachMin,Math.max(lt.reachMin,lt.reachMax)):0,mn=Math.max(.01,lt.depth)*Math.max(1,Math.min(p.hx,p.hy,Je||1/0))/N;E("uMirror",X(lt.line)*Tt,lt.band*Tt,mn,X(lt.dim)),E("uSoft",Math.max(0,lt.soft)*Je/N);let hn=Math.max(lt.near+lt.mid+lt.far,.001);E("uSeen",lt.near/hn,lt.mid/hn,lt.far/hn,Math.max(0,lt.gain)),E("uBounce",Math.max(0,lt.bounce),X(lt.tint)*_t),E("uFall",Math.max(.05,lt.fall)),E("uUnder",Math.max(0,lt.under),Math.max(lt.under+.001,lt.underFull)),E("uBendCurve",Math.max(.05,He.bendCurve??1.6)),E("uEdgeBand",.35*Math.max(.05,He.bendDepth??1)),E("uSaturation",Math.max(0,He.saturation??1)),E("uFrostEdge",Math.max(.05,He.frostEdge??1)),E("uShadow",p.shadow*p.strength),E("uShadowSoft",p.shadowSoftness),E("uShadowOffset",p.shadowOffset),E("uShadowFlush",p.shadowFlush?1:0),E("uSurface",...p.surface),E("uColor",...p.color),E("uEdgeClear",p.edgeClear),E("uBorder",...p.border??p.color);let En=p.outline&&p.outline.alpha>0?Math.max(0,p.outline.width):0;E("uBorderWidth",p.border?(Math.max(0,p.borderWidth??1)+En)/N:0),E("uOutline",...p.outline?.color??p.color,En?X(p.outline.alpha):0),E("uOutlineWidth",En/N),E("uBorderAlpha",X(p.borderAlpha??1));let{aim:Dn,mix:Vn}=F(p);E("uLightDir",Math.cos(Dn),Math.sin(Dn)),E("uLightMix",Vn);let en=p.glow??vt(u);E("uGlow",(en?.x??0)/N,(en?.y??0)/N,(en?.r??0)/N,Math.max(0,en?.amount??0)),E("uGlowHalo",en?.halo?en.halo.around==="blob"&&ve?2:1:0,X(en?.halo?.amount??0)),E("uGlowBlob",X(en?.blob??1));let tt=Ke.get(u),Rn=p.lightOf&&p.lightOf!==u?Ke.get(p.lightOf):void 0;if(Rn)tt={...Rn,x:Rn.x+Rn.sx-Rn.bodyX-p.screenX,y:Rn.y+Rn.sy-p.screenY};else if(gn.on&&p.pointerLight!==!1){if(!tt){let wt=Lt(u);tt={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!wt&&getComputedStyle(wt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Ke.set(u,tt)}tt.sx=p.screenX+p.bodyX,tt.sy=p.screenY,tt.hx=p.hx,tt.hy=p.hy,tt.bodyX=p.bodyX,tt.blob=ve?{x:ve.x,y:ve.y,hx:ve.hx,hy:ve.hy}:null;let J=tt.press||Ue.id!==-1&&rt(u,tt)&&Oe(u);J!==tt.press&&(Ze=!0,J&&(tt.x=Ue.x-p.screenX,tt.y=Ue.y-p.screenY,tt.onBlob=Qt(tt)&&(Math.abs(Ue.x-tt.sx)>tt.hx||Math.abs(Ue.y-tt.sy)>tt.hy))),tt.press=J}let Tn=tt?xe(tt,p):null;Tn?E("uLight",Tn[0]/N,Tn[1]/N,Tn[2]/N,Tn[3]):E("uLight",0,0,1,0);let Pn=u.button===!0&&Yn.on?me.get(u):void 0,cn=Pn?Math.min(le,Pn.length/Qe):0;E("uNearCount",cn),cn&&E("uNearFade",Math.max(.01,Yn.lightFade));for(let J=0;J<cn;J++){let wt=Ie[J];for(let it=0;it<wt.length;it++){let st=J*Qe+it*4;E(wt[it],Pn[st],Pn[st+1],Pn[st+2],Pn[st+3])}E(De[J],Pn[J*Qe+Qe-2],Pn[J*Qe+Qe-1])}if(ge&&R.sent.length===_.length&&_.every((J,wt)=>J===R.sent[wt]))return;R.sent=_.slice(),(e.width<$||e.height<Q)&&(e.width=Math.max(e.width,$),e.height=Math.max(e.height,Q)),t.viewport(0,0,$,Q),t.activeTexture(t.TEXTURE0),oe&&Xe?oe.held=m(oe.back,Xe.back.canvas,!0,It):t.bindTexture(t.TEXTURE_2D,oe?.back.tex??q.back),t.activeTexture(t.TEXTURE1),oe&&Xe?.front&&Rt?m(oe.front,Xe.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,Rt&&oe?.front.tex||q.front),t.activeTexture(t.TEXTURE2),Ve?m(Ve.pic,I.canvas,!0):t.bindTexture(t.TEXTURE_2D,Bt&&A.get(u)?.pic.tex||q.back),Le();let Xt=ke&&!ve?.material?Math.max(0,ke.blur??0)*Math.min(1,Math.max(.05,He.frostEdge??1))*H:0,zt=Xt>=P.sigma&&4*p.hx*p.hy*H*H>=P.area?Math.min(P.most,Math.floor(Xt/P.texel)):0,ft=zt>=2?Math.ceil($/zt)+1:0,Nn=zt>=2?Math.ceil(Q/zt)+1:0;if(zt>=2&&Me(ft,Nn)){let J=1/(zt*Y.w),wt=1/(zt*Y.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,q.front),t.bindFramebuffer(t.FRAMEBUFFER,Y.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,ft,Nn),t.uniform4f(z,1,zt,J,wt),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,$,Q),t.bindTexture(t.TEXTURE_2D,Y.tex),t.uniform4f(z,2,zt,J,wt),j=2}else j&&(t.uniform4f(z,0,1,0,0),j=0);let St=Nt(p,H,$,Q,cn,!!en?.halo);St&&(t.enable(t.SCISSOR_TEST),t.scissor(St.x,Q-St.y-St.h,St.w,St.h)),t.drawArrays(t.TRIANGLES,0,3),u.ctx.clearRect(0,0,$,Q),St?(t.disable(t.SCISSOR_TEST),u.ctx.drawImage(e,St.x,e.height-Q+St.y,St.w,St.h,St.x,St.y,St.w,St.h)):u.ctx.drawImage(e,0,e.height-Q,$,Q,0,0,$,Q),u.drawn?.()},fn=new Set,ln=u=>{let d=!1;for(let C of[...fn])C(u)?d=!0:fn.delete(C);return d},Jt=!1,An=0,tn=u=>{let d=An?Math.min((u-An)/1e3,.03333333333333333):.016666666666666666;An=u,Jt=ln(d),Jt?requestAnimationFrame(tn):An=0},Bn=()=>{Jt||!fn.size||(Jt=!0,requestAnimationFrame(tn))},nn=0,rn=0,Hn=u=>{if(nn=0,ut)return;let d=rn?Math.min((u-rn)/1e3,1/30):1/60;rn=u;let C=Pe.matches,M=Ne.active&&!C?1:0,p=Ne.mix;Ne.mix+=(M-Ne.mix)*Math.min(1,d*6),Math.abs(Ne.mix-M)<.002&&(Ne.mix=M);let R=Ne.moved||Ne.mix!==p;Ne.moved=!1;let L=Ne.mix!==M;O=T||L,ln(d)&&(L=O=!0);let H=Yn.on;if(!H&&me.size){for(let N of me.keys())N.near=void 0,N.dirty=!0;me.clear()}let $=[],Q=Pt;Pt=!1;for(let N of nt){let ke=N.step(d,C),ge=Sn(N,d,C),oe=ke||ge,Xe=yt(N,d,C),Rt=Ce(N,d,C),pe=Xe||Rt;(oe||pe)&&(L=O=!0);let It=H&&N.button===!0;if(It&&N.visible!==dt.has(N)&&(Q=!0),!N.visible)continue;let _t=N.repaint===!0;if(oe||pe||N.dirty||_t||R){let Tt=N.dirty;N.dirty=!1,N.repaint=!1,It?$.push({v:N,refresh:Tt,repaint:oe||Tt||_t}):qt(N,Tt,oe||Tt||_t)}}if(H&&($.length||Q)){let N=new Map;for(let oe of $)N.set(oe.v,oe.v.lens(oe.refresh));let{changed:ke,regrouped:ge}=Ee(N);for(let oe of $)qt(oe.v,oe.refresh,oe.repaint||ge.has(oe.v),N.get(oe.v));for(let oe of ke)oe.visible&&!$.some(Xe=>Xe.v===oe)&&qt(oe,!1,ge.has(oe),N.get(oe))}if(Ze&&(L=!0),Ze=!1,L)for(let N of Z)N.busy=!0;if(Z.length=0,T=L,L)je();else{nn||(rn=0);let N=!1;for(let[ke,ge]of A)ge.busy&&(ge.busy=!1,ge.due=!0,ge.at=0,ke.repaint=!0,N=!0);N&&je()}},je=()=>{!nn&&!ut&&(nn=requestAnimationFrame(Hn))},Ft=()=>{for(let u of nt)u.dirty=!0;je()};window.addEventListener("pointermove",u=>{u.pointerType==="mouse"&&(Ne.x=u.clientX,Ne.y=u.clientY,Ne.active=!0,Ne.moved=!0,je())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Ne.active=!1,Ne.moved=!0,je()}),window.addEventListener("pointerdown",u=>{if(!Mt.on||u.button!==0||Pe.matches||!(u.target instanceof Node)||Da.has(u))return;let d=null,C=null;for(let R of nt){let L=Lt(R);if(!(R.pull!==!0||!L||!L.contains(u.target)||L.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(At.get(R)?.by)return;(!C||C.contains(L))&&(d=R,C=L)}}if(!d||!C)return;let M=kn(d);if(!M.moved){let R=getComputedStyle(C).translate;M.own=!R||R==="none"?null:R.split(" ")}let p=Ut(C,M);M.by={id:u.pointerId,x:u.clientX,y:u.clientY,nowX:u.clientX,nowY:u.clientY,cx:p.x,cy:p.y,lastX:p.x,lastY:p.y,size:Math.max(C.offsetWidth,C.offsetHeight)},M.driftX=M.driftY=0,d.held=!0,je()},{passive:!0,capture:!0}),window.addEventListener("pointermove",u=>{for(let d of At.values())d.by?.id===u.pointerId&&(d.by.nowX=u.clientX,d.by.nowY=u.clientY,je())},{passive:!0,capture:!0});let Jn=u=>{for(let[d,C]of At)C.by?.id===u.pointerId&&(Ln(d,C),je())};window.addEventListener("pointerup",Jn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Jn,{passive:!0,capture:!0});let zn=()=>{Ne.moved=!0,je()};window.addEventListener("pointermove",u=>{!gn.on||u.pointerId!==Ue.id||(Ue.x=u.clientX,Ue.y=u.clientY,Ue.over=u.target,zn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{!gn.on||u.button!==0||Da.has(u)||(Ue.x=u.clientX,Ue.y=u.clientY,Ue.over=u.target,Ue.id=u.pointerId,zn())},{passive:!0,capture:!0});let er=u=>{if(u.pointerId===Ue.id){Ue.id=-1;for(let d of Ke.values())d.press=!1;zn()}};window.addEventListener("pointerup",er,{passive:!0,capture:!0}),window.addEventListener("pointercancel",er,{passive:!0,capture:!0}),window.addEventListener("pointerdown",u=>{if(u.button!==0||Da.has(u)||!(u.target instanceof Node))return;let d=u.target instanceof Element?u.target.closest(ot):null,C=d&&!d.matches('[data-disabled], [aria-disabled="true"]')?d:null,M=null,p=null;for(let L of nt){let H=Lt(L);!H||H.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(L.button===!0?!(L.pressArea??H).contains(u.target):!C||L.choices===!1||!L.visible||!H.contains(C))||(!p||p.contains(H))&&(M=L,p=H)}let R=M&&Gt(M,u.clientX,u.clientY,M.button===!0?void 0:C??void 0);R&&(R.by=u.pointerId)},{passive:!0,capture:!0});let qn=u=>{for(let d of bt.values())d.by===u.pointerId&&(d.by=-1,je())};window.addEventListener("pointerup",qn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",qn,{passive:!0,capture:!0});let Xn=u=>{if(u.key!==" "&&u.key!=="Enter")return;let d=u.type==="keydown";if(d&&u.repeat)return;if(!d){for(let H of bt.values())H.key=!1;return je()}let C=document.activeElement;if(!C)return;let M=C.closest(ot),p=M&&!M.matches('[data-disabled], [aria-disabled="true"]')?M:null,R=null,L=null;for(let H of nt){let $=Lt(H);if(!(!$||$.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(H.button===!0){if(!C.contains(H.canvas))continue;let Q=Gt(H);Q&&(Q.key=!0)}else p&&H.choices!==!1&&H.visible&&$.contains(p)&&(!L||L.contains($))&&(R=H,L=$)}if(R&&p){let H=p.getBoundingClientRect(),$=Gt(R,H.left+H.width/2,H.top+H.height/2,p);$&&($.key=!0)}je()};window.addEventListener("keydown",Xn,!0),window.addEventListener("keyup",Xn,!0),window.addEventListener("focusout",()=>{for(let u of bt.values())u.key=!1;je()},!0);let tr=u=>{if(u.key!==" "&&u.key!=="Enter")return;let d=u.type==="keydown";if(d&&(!gn.on||u.repeat))return;let C=document.activeElement;for(let[M,p]of Ke){let R=d&&!p.free&&!!C&&C.contains(M.canvas);R&&!p.key&&!p.press&&(p.x=p.bodyX,p.y=0),p.key=R}je()};return window.addEventListener("keydown",tr,!0),window.addEventListener("keyup",tr,!0),window.addEventListener("focusout",()=>{for(let u of Ke.values())u.key=!1;je()},!0),new MutationObserver(Ft).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Ft).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Ft),window.addEventListener("resize",Ft,{passive:!0}),e.addEventListener("webglcontextlost",()=>{ut=!0;for(let u of nt)u.lost(),u.ctx.clearRect(0,0,u.canvas.width,u.canvas.height);for(let[u,d]of At){let C=Lt(u);u.held=!1,C&&d.moved&&(C.style.translate=""),C&&d.scaled&&(C.style.scale="")}At.clear(),Bn(),Ro=void 0}),{add:u=>{nt.add(u),Pt=!0,je()},remove:u=>{nt.delete(u),Ke.delete(u),bt.delete(u),u.button===!0&&(Pt=!0,je()),me.delete(u),dt.delete(u),u.near=void 0;let d=At.get(u);if(d){At.delete(u),u.held=!1;let p=Lt(u);p&&d.moved&&(p.style.translate=""),p&&d.scaled&&(p.style.scale="")}let C=A.get(u);C&&(A.delete(u),clearTimeout(C.timer),t.deleteTexture(C.pic.tex));let M=v.get(u);M&&(v.delete(u),t.deleteTexture(M.back.tex),t.deleteTexture(M.front.tex))},wake:je,light:(u,d)=>{u.button===!0||d?.press?Gt(u,void 0,void 0,void 0,d?.on,d?.press===!0&&u.button!==!0,d?.brief):Gt(u,void 0,void 0,d?.on??Lt(u)??void 0,void 0,!1,d?.brief)},lit:u=>(bt.get(u)?.glow.x??0)>.004||(Ke.get(u)?.glow.x??0)>.004,drive:u=>(fn.add(u),ut?Bn():je(),()=>{fn.delete(u)}),resolveColor:pt}}var Ro;function or(){return typeof window>"u"?null:(Ro===void 0&&(Ro=Mu()),Ro)}var on=require("react/jsx-runtime"),qi=1.08,Eu=1.04,Xi=.08,Ru=6,Tu=.25,Vi=new WeakMap;var Ki=.16,ji=.15,To={x:24,y:20},jr={amount:.5,in:30,out:5,even:4,back:12},Co={after:120,apart:50},Yi=0,Zi=0;function Cu(e,t){let n=()=>{let r=Math.max(Yi,Zi+Co.after)-performance.now();if(r>0)return e(window.setTimeout(n,r));Yi=performance.now()+Co.apart,e(0),t()};e(window.setTimeout(n,Co.after))}var Oa=24,Ga=128,Lu=`
${Ui}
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
`;function Wa(e,t){if(Object.is(e,t))return!0;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((o,a)=>Wa(o,t[a]));if(!(0,Kt.isValidElement)(e)||!(0,Kt.isValidElement)(t)||e.type!==t.type||e.key!==t.key)return!1;let n=e.props,r=t.props;for(let o of new Set([...Object.keys(n),...Object.keys(r)])){let a=n[o],s=r[o];if(o==="children"){if(!Wa(a,s))return!1}else if((o==="icon"||(a===null||typeof a!="object")&&typeof a!="function"||(s===null||typeof s!="object")&&typeof s!="function")&&!Object.is(a,s)&&!(typeof a=="function"&&typeof s=="function"))return!1}return!0}function Yr({children:e}){let[t,n]=(0,Kt.useState)({look:e,turn:0}),r=Array.isArray(e);if(!r&&!Wa(t.look,e)&&n({look:e,turn:t.turn+1}),r)return(0,on.jsx)(on.Fragment,{children:e.map((o,a)=>(0,on.jsx)(Yr,{children:o},a))});if(t.turn===0||e===null||e===void 0||typeof e=="boolean")return(0,on.jsx)(on.Fragment,{children:e});if(typeof e=="string"||typeof e=="number"){let o=String(e);return(0,on.jsxs)(on.Fragment,{children:[(0,on.jsx)("span",{"aria-hidden":!0,children:Array.from(o,(a,s)=>(0,on.jsx)("span",{"data-glass-letter":"",style:{"--glass-c":s},children:a},s))},t.turn),(0,on.jsx)("span",{className:"sr-only",children:o})]})}return(0,on.jsx)("span",{"data-glass-in":"",style:{display:"inline-flex"},children:e},t.turn)}function $a(){return(0,on.jsx)("style",{href:"liquid-glass",precedence:"default",children:Lu})}function Lo({material:e="clear",droplet:t="none",tint:n=.6,blur:r=0,backdrop:o,live:a=!1,slack:s=0,except:i,trigger:l,disabled:c=!1,swell:f=!0,pulse:m,pulseHold:g,pull:b=!0,restHeight:k,optics:S}){let B=(0,Kt.useRef)(null),x=(0,Kt.useRef)(t);x.current=t;let h=Math.max(0,typeof s=="number"?s:s.x??0),w=Math.max(0,typeof s=="number"?s:s.y??0),y=typeof s=="object"&&!!s.fixedWidth,v=(0,Kt.useRef)({tint:n,blur:r,optics:S,restHeight:k});v.current={tint:n,blur:r,optics:S,restHeight:k};let I=(0,Kt.useRef)(null);(0,Kt.useEffect)(()=>I.current?.(),[t,n,r,S,k]);let Z=(0,Kt.useRef)(null),A=(0,Kt.useRef)(g);A.current=g;let te=(0,Kt.useRef)(null),re=(0,Kt.useRef)(t);(0,Kt.useEffect)(()=>{let O=re.current;re.current=t,O!==t&&O!=="none"&&t!=="none"&&te.current?.()},[t]);let ce=(0,Kt.useRef)(m);return(0,Kt.useEffect)(()=>{Object.is(ce.current,m)||(ce.current=m,Z.current?.())},[m]),(0,Kt.useEffect)(()=>{let O=B.current,T=O?.parentElement,q=O?.getContext("2d"),ee=c?null:or();if(!O||!T||!q||!ee)return;let P=e==="clear",z=0,j=0,Y=!1,Me=null,V=null,D=[1,1,1],_=[[1,1,1],[1,1,1]],ue=null,he=1,E=null,Te=!1,Le=1,Ae=!1,nt=!1,Pe=!1,ut=!1,xt=!1,W={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},U={x:0,v:0},ie={x:0,v:0},pt={x:0,v:0},Ne={x:1,v:0},Ue={x:0,v:0},Ke=[],Ze=[],Lt=(Ee,Ht,Et,kt)=>{let Wt=`${Ht.toFixed(1)}|${Et.toFixed(3)}|${kt.toFixed(3)}`;if(Ze[Ee]===Wt)return;Ze[Ee]=Wt;let Nt=Ke[Ee].el.style;Nt.setProperty("--glass-drop-x",`${Ht.toFixed(1)}px`),Nt.setProperty("--glass-drop-size",Et.toFixed(3)),Nt.setProperty("--glass-drop-out",kt.toFixed(3))},Qt=0,rt=0,Oe=[],yt=0,ot=0,bt=0,$t=!1,Gt=()=>{$t=!1,ut?(ie.v+=To.x,pt.v+=To.y):bt=Ki},Ce=0,vt=0,At="",kn="",Ut="",Ln=Ee=>{At!==Ee&&(At=Ee,Ee?T.style.setProperty("--glass-bend",Ee):T.style.removeProperty("--glass-bend"))},Sn=()=>1+2*Ru/Math.max(z,1),F={canvas:O,ctx:q,dirty:!0,visible:!1,button:f,pull:b&&f,grow:1,step:(Ee,Ht)=>{if(Ht){U.x=ie.x=pt.x=U.v=ie.v=pt.v=0,Ue.x=Y&&x.current==="apart"?1:0,Ue.v=0;for(let je of Oe)je.x=Ue.x,je.v=0;return yt=Ue.x?0:1,vt=ut?1:0,ot=bt=Ce=0,$t=!1,Ln(""),Ne.x=1,F.grow=1,Le!==1&&(F.dirty=!0),Le=1,!1}let Et=ot>0;ot=Math.max(0,ot-Ee);let kt=bt>0;bt=Math.max(0,bt-Ee);let Wt=ut||Et||kt?1:0,Nt=Pe||f&&F.held===!0||Et,qt=Nt?Math.min(qi,Sn()):Wt?Math.min(Eu,Sn()):1,fn=Ot(U,Nt?1:0,un.press,Ee),ln=Ot(ie,Wt,un.hoverX,Ee),Jt=Ot(pt,Wt,un.hoverY,Ee),An=Ot(Ne,qt,un.press,Ee),tn=x.current==="apart"&&F.visible&&!Pe,Bn=Ke.length>0,nn=Y?Ot(Ue,tn?1:0,Bn?tn?un.budBody:un.budIn:tn?un.dropletOut:un.dropletIn,Ee):!1;rt=Bn&&tn?rt+Ee:0;for(let je=0;je<Ke.length;je++){let Ft=tn&&rt>=Un.wait+(je?Un.lead+(je-1)*Un.stagger:0);(Ot(Oe[je]??={x:0,v:0},Ft?1:0,Ft?un.budOut:un.budIn,Ee)||tn&&!Ft)&&(nn=!0)}yt=X(yt+(tn?-1:1)*Ee*12),$t&&(tn||Ue.x<ji)&&Gt(),Ce=X(Ce+((Et?1:0)-Ce)*Math.min(1,Ee*(Et?jr.in:jr.out))),!Et&&Ce<.004&&(Ce=0),vt=X(vt+(Wt-vt)*Math.min(1,Ee*(Wt>vt?jr.even:jr.back)));let rn=Ce*jr.amount*2*Xi;Ln(Ce?`${(1+rn*(ie.x-vt)*j/Math.max(z,1)).toFixed(4)} ${(1+rn*(pt.x-vt)).toFixed(4)}`:""),F.grow=Ne.x;let Hn=1-Le>.004;return Le=Hn?Le+(1-Le)*Math.min(1,Ee*14):1,fn||ln||Jt||An||nn||Et||kt||$t||Ce>0||Hn||P&&a&&F.visible},lens:Ee=>{if(Ee){z=T.offsetWidth,j=T.offsetHeight;let Ve=getComputedStyle(T),K=se=>se.endsWith("%")?Math.min(z,j)*parseFloat(se)/100:parseFloat(se)||0,G=K(Ve.borderTopLeftRadius);Me=G>=Math.min(z,j)/2-.5?null:G;let ae=[G,K(Ve.borderTopRightRadius),K(Ve.borderBottomRightRadius),K(Ve.borderBottomLeftRadius)];V=Me!==null&&ae.some(se=>Math.abs(se-G)>.01)?ae:null;let ye=Y,Ge=x.current==="none"?[]:[...T.children].filter(se=>se.hasAttribute("data-glass-drop"));Y=Ge.length>0,Ke=Ge.length>1?Ge.map(se=>({x:se.offsetLeft+T.clientLeft+se.offsetWidth/2-z/2,y:se.offsetTop+T.clientTop+se.offsetHeight/2-j/2,r:se.offsetWidth/2,el:se})).sort((se,at)=>se.x-at.x).slice(0,4):[],Ze.length=0,Qt=Ke.length?Math.max(0,z/2-(Ke[0].x-Ke[0].r-Math.max(0,Ke[1].x-Ke[1].r-Ke[0].x-Ke[0].r))):0,Y!==ye&&ee.wake();let Ye=ee.resolveColor(dr(T.parentElement));if(D=[Ye[0],Ye[1],Ye[2]],P){let se=v.current.optics,at=.2126*D[0]+.7152*D[1]+.0722*D[2],Fe=se?.tintColor||getComputedStyle(T).getPropertyValue("--glass-tint").trim()||(at>.5?"":se?.dark?.tintColor??""),de=Fe?ee.resolveColor(Fe):null,We=de?[de[0],de[1],de[2]]:at>.5?[1,1,1]:[0,0,0],ve=.2126*We[0]+.7152*We[1]+.0722*We[2]>.5?"light":"dark";T.dataset.glassTone!==ve&&(T.dataset.glassTone=ve),Te=ve==="dark",_=[We,We];let _e=Te?{...se,...se?.dark}:se,et=_e?.borderColor&&(_e.borderAlpha??0)>0?ee.resolveColor(_e.borderColor):null;ue=et?[[et[0],et[1],et[2]],[et[0],et[1],et[2]]]:null,he=et?X((_e?.borderAlpha??0)*et[3]):1;let He=(_e?.outlineAlpha??0)>0?ee.resolveColor(_e?.outlineColor||"#000000"):null;E=He?{color:[He[0],He[1],He[2]],alpha:X((_e?.outlineAlpha??0)*He[3])}:null,Le=1,nt=!0}else{let se="glassReady"in T.dataset,at=T.style.transition;T.style.transition="none",se&&delete T.dataset.glassReady;let Fe=getComputedStyle(T),de=ee.resolveColor(Fe.backgroundColor),We=Fe.borderTopStyle==="solid"&&parseFloat(Fe.borderTopWidth)||0,ve=ee.resolveColor(Fe.borderTopColor),_e=Fe.backgroundImage!=="none"||Fe.borderTopStyle!=="solid"&&Fe.borderTopStyle!=="none";se&&(T.dataset.glassReady="",getComputedStyle(T).backgroundColor),T.style.transition=at;let et=rr(D,[de[0],de[1],de[2]],de[3]),He=We>0&&ve[3]>.02?rr(et,[ve[0],ve[1],ve[2]],ve[3]):null;Ae=_e||de[3]<.02&&!He;let Je=nt?rr(_[0],_[1],Le):et,mn=nt&&ue?rr(ue[0],ue[1],Le):He??et,hn=nt&&(Je.some((En,Dn)=>Math.abs(En-et[Dn])>.004)||!!ue!=!!He);_=[Je,et],ue=He?[mn,He]:null,Le=hn?0:1,nt=!0,hn&&ee.wake()}}if(z<2||j<2)return null;if(Ae)return xt&&(xt=!1,delete T.dataset.glassReady),null;let Ht=X(U.x,-.12,1.15),Et=Math.max(.5,Ne.x),kt=ht(1,Math.min(qi,Sn()),Ht)/Et,Wt=j*Xi/Et,Nt=Ke.length>0,qt=Y?X(Ue.x,0,Nt?1.2:1.06):0,fn=Nt?Qt*qt:j*(1+Tu)*qt,ln=Math.max(1,v.current.restHeight??j),Jt=j/2*kt+Wt*pt.x,An=(z/2-j/2)*kt+Wt*ht(ie.x-pt.x,ie.x*.5,Fn(0,.15,qt)),tn=Nt?Math.ceil((Ke[Ke.length-1].x-(z/2-Qt))*Un.overshoot)+2:0,Bn=Math.max(z/2*kt+Wt*ie.x,!Nt&&qt>.001?An+Jt:0),nn=F.pulled?.sx??1,rn=F.pulled?.sy??1,Hn=nn===1&&rn===1?0:Math.max(z,j)<=Mt.smallUntil?Mt.smallStretchMax:Mt.stretchMax,je=f?Math.ceil(_a(j)/4)+3:0,Ft=v.current.optics,Jn=(Ft?.shadow??1)>0,zn=(f?34:34*.6)*Math.max(.05,Ft?.shadowSoftness??1)*1.5,er=((f?22:22*.5)*Math.max(0,Ft?.shadowOffset??1)*1.6+zn)/Rr,qn=Jn&&(Ft?.shadowSoftness??1)>1?Math.ceil(ln*zn/Rr)+8:0,Xn=Ft?.bendMode!=="bezel"?0:Ft.bendDepth===void 0?Math.min(.3*Math.min(z,j),36):X(Ft.bendDepth)*Math.min(z,j)/2,tr=Xn>0?{depth:Xn,bend:(Ft?.refraction??2)*.5*Xn,zoom:Ft?.zoom,split:.2*Math.max(0,Ft?.dispersion??.6),shine:Ft?.rimShine}:void 0,u=tr&&tr.bend<0?Math.ceil(-tr.bend)+2:0,d=Math.max(8,Math.ceil(Bn*(1+Hn)-z/2+2),je,tn,qn,u),C=Math.max(10,Math.ceil(Jt*(1+Hn)-j/2+2),je,Math.ceil(qn/3),u),M=Math.max(Jn?Math.round(ln*Math.max(.8,er+.08)+4)+(qn?8:0):C,u),p=C+(h>0||w>0?(Oa-(Math.ceil(j)+C+M)%Oa)%Oa:0),R=h>0&&!y?(Ga-(Math.ceil(z)+2*d)%Ga)%Ga:0,L=`${d+z/2}px ${p+j/2}px`,H=nn===1&&rn===1?"":`${(1/nn).toFixed(6)} ${(1/rn).toFixed(6)}`;(H!==kn||H&&L!==Ut)&&(O.style.transformOrigin=Ut=L,O.style.scale=kn=H);let $=T.getBoundingClientRect(),Q=X(U.x),N=ln/Rr,ke=ht(Rr*.42,62,Q),ge=Me===null?999:Me*(Jt/(j/2)),oe=V?V.map(Ve=>Ve*(Jt/(j/2))):void 0,{tint:Xe,blur:Rt,optics:pe}=v.current,It=Math.max(X(pe?.light??1,0,3),1e-4),_t=j*.34*rn*Fn(0,.15,qt)*(1-Fn(.8,1,qt)),Tt=Math.hypot(Jt*rn,fn*kt*nn/2)-Jt*rn,Bt=Nt?Ke.flatMap((Ve,K)=>{let G=Math.min(Oe[K]?.x??0,1+Un.overshoot),ae=ht(Un.seed,1,Fn(0,Math.min(1,Un.grown+K*Un.grownStep),G)),ye=ht(ht(Ke[0].x,Ve.x,X(Un.from)),Ve.x,G);if(Lt(K,ye-Ve.x,ae,X(G)),G<=.001)return[];let Ge=ln*Un.softness*Fn(0,.15,G)*(1-Fn(.8,1,G));return[{x:ye,y:Ve.y,r:Ve.r*ae,k:Ge*(1-.6*yt)}]}):void 0;return{left:-d-T.clientLeft,top:-p-T.clientTop,width:z+2*d+R,height:j+p+M,unit:N,cx:d+z/2,cy:p+j/2,hx:((z/2-fn/2)*kt+Wt*ie.x)*nn,hy:Jt*rn,radius:ge,corners:oe,bodyX:-fn/2*kt*nn,droplets:Bt,droplet:!Nt&&qt>.001?{x:An*nn,r:Jt*rn,k:ht(_t,Math.min(_t,4*Tt),yt)}:void 0,bevel:(Me===null?ke:Math.min(ke,ge/N*1.2))*Math.max(.05,pe?.bevel??1),band:Me===null||Y?void 0:ke*.35*Math.max(.05,pe?.bendDepth??1),shadow:.12*ht(.55,1,Q)*Math.max(0,pe?.shadow??1)/It,shadowSoftness:34*ht(.6,1,Q)*Math.max(.05,pe?.shadowSoftness??1),shadowOffset:22*ht(.5,1,Q)*Math.max(0,pe?.shadowOffset??1),shadowFlush:pe?.shadowFlush,strength:It,tune:pe&&{rim:pe.rim,rimWidth:pe.rimWidth,fresnel:pe.fresnel,inner:pe.inner,reflection:pe.reflection,caustic:pe.caustic,mirror:pe.mirror,bendCurve:pe.bendCurve,bendDepth:pe.bendDepth,saturation:pe.saturation,frostEdge:pe.frostEdge},color:rr(_[0],_[1],Le),border:ue?rr(ue[0],ue[1],Le):void 0,borderAlpha:P?he:void 0,borderWidth:P?pe?.borderWidth:void 0,outline:P&&E?{...E,width:Math.max(0,pe?.outlineWidth??1)}:void 0,surface:D,edgeClear:.2,cursorLight:pe?.cursorLight??!0,pointerLight:!0,reflection:P?{height:ln,live:a,paint:(Ve,K)=>{let G=T.getBoundingClientRect(),ae={left:G.left+(G.width-z)/2-d,top:G.top+(G.height-j)/2-p,width:z+2*d+R,height:j+p+M};Eo(Ve,(o?T.closest(o):null)??document.body,ae,K,{skip:ye=>ye===T||ye.hasAttribute("data-glass-skip")||!!i&&ye.matches(i),onStale:le})}}:void 0,refraction:P?{paint:Ve=>{Ve.translate(d,p);let K=Hi(D),G=K!==W.fill;W.fill=K,Ve.fillStyle=K,Ve.fillRect(-d,-p,z+2*d+R,j+p+M);let ae=(o?T.closest(o):null)??document.body,ye=T.getBoundingClientRect(),Ge=ye.left+(ye.width-z)/2,Ye=ye.top+(ye.height-j)/2,se=Ve.canvas,at=`${se.width}:${se.height}:${Math.round(Ge*2)}:${Math.round(Ye*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Fe=performance.now();W.ctx||(W.ctx=W.canvas.getContext("2d"));let de={left:Ge-d,top:Ye-p,right:Ge+z+d,bottom:Ye+j+M},We=Ge-W.lx+scrollX-W.sx,ve=Ye-W.ly+scrollY-W.sy,_e=W.pinned.filter(Xt=>{let zt=Xt.getBoundingClientRect();return zt.width>0&&zt.height>0&&zt.right>de.left&&zt.left<de.right&&zt.bottom>de.top&&zt.top<de.bottom}),et=scrollX===W.sx&&scrollY===W.sy?_e.every(Xt=>W.painted.includes(Xt)):W.rigid&&!_e.length&&!W.pins.some(Xt=>Xt.right>We-d&&Xt.left<We+z+d&&Xt.bottom>ve-p&&Xt.top<ve+j+M),He=!a&&et&&W.size===`${se.width}:${se.height}`&&Math.abs(We)<.05&&Math.abs(ve)<.05,Je=Ve.getTransform(),mn=at!==W.key,hn=!a&&W.ex+W.ey>0&&et&&Je.a===W.a&&Je.d===W.d&&We-d>W.box.left-.05&&ve-p>W.box.top-.05&&We+z+d<W.box.right+.05&&ve+j+M<W.box.bottom+.05,En=W.scrolled;W.scrolled=!1,W.near!==F.near&&(W.near=F.near,W.stale=!0);let Dn=Fe-W.at>(a?12:120),Vn=He&&En,en=!!W.ctx&&(W.stale||(hn?G:mn&&!He||Dn&&!Vn));if(clearTimeout(W.timer),W.timer=0,W.ctx&&en){W.stale=!1,W.key=at,W.at=Fe,W.size=`${se.width}:${se.height}`,W.lx=Ge,W.ly=Ye,W.sx=scrollX,W.sy=scrollY;let Xt=a?0:h,zt=a?0:w,ft=Math.round(Xt*Je.a),Nn=Math.round(zt*Je.d);W.ex=ft,W.ey=Nn,W.a=Je.a,W.d=Je.d,W.e=Je.e,W.f=Je.f,W.box={left:-d-Xt,top:-p-zt,right:z+d+Xt,bottom:j+M+zt};let St={left:de.left-Xt,top:de.top-zt,right:de.right+Xt,bottom:de.bottom+zt};(W.canvas.width!==se.width+2*ft||W.canvas.height!==se.height+2*Nn)&&(W.canvas.width=se.width+2*ft,W.canvas.height=se.height+2*Nn);let J=W.ctx;J.setTransform(1,0,0,1,0,0),J.clearRect(0,0,W.canvas.width,W.canvas.height),J.setTransform(Je.a,Je.b,Je.c,Je.d,Je.e+ft,Je.f+Nn);let wt={pinned:[],touched:!1,loose:!1};jn(J,ae,{origin:{left:Ge,top:Ye},region:St,pinnedIn:de,skip:it=>it===T||it.hasAttribute("data-glass-skip")||!!F.near?.includes(it)||!!i&&it.matches(i),onStale:()=>{W.stale=!0,F.dirty=!0,ee.wake()},found:wt}),W.pinned=wt.pinned,W.rigid=!wt.loose,W.painted=[],W.pins=[];for(let it of wt.touched?wt.pinned:[]){let st=it.getBoundingClientRect();st.width>0&&st.height>0&&st.right>de.left&&st.left<de.right&&st.bottom>de.top&&st.top<de.bottom&&(W.painted.push(it),W.pins.push({left:st.left-Ge,top:st.top-Ye,right:st.right-Ge,bottom:st.bottom-Ye}))}}Ve.save(),Ve.setTransform(1,0,0,1,0,0);let tt=hn&&!en,Rn=tt?-Math.round(W.ex+W.a*We+W.e-Je.e):-W.ex,Tn=tt?-Math.round(W.ey+W.d*ve+W.f-Je.f):-W.ey;Ve.drawImage(W.canvas,Rn,Tn),Ve.restore(),(tt?!He||!En&&Fe-W.at>Co.after:Vn&&Dn&&!en)&&Cu(Xt=>W.timer=Xt,()=>{W.stale=!0,F.repaint=!0,ee.wake()});let Pn=`${se.width}:${se.height}:${Rn}:${Tn}`,cn=Pn!==W.read;return W.read=Pn,tt&&cn&&(Zi=Fe),en||G||cn},refract:ht(44,37,Q)*Math.max(0,pe?.refraction??1),magnify:Math.max(0,pe?.magnify??0),dispersion:Math.max(0,pe?.dispersion??.12),blurCenter:Math.max(0,pe?.clearBlur??.35),blurEdge:Math.max(0,pe?.clearBlurEdge??2.2),frost:X(Te?pe?.dark?.tint??Xe:Xe),blur:Rt,blurMix:pe?.frostMix,radial:pe?.bendMode==="radial"?.065*Math.max(0,pe?.refraction??1):void 0,bezel:tr}:void 0,screenX:$.left+$.width/2,screenY:$.top+$.height/2,scale:$.width/Math.max(z*nn,.001)}},drawn:()=>{xt||(xt=!0,T.dataset.glassReady="")},lost:()=>{delete T.dataset.glassReady,F.grow=1}},xe=()=>T.matches(":disabled, [aria-disabled='true']"),le=()=>{F.dirty=!0,ee.wake()};I.current=le,te.current=()=>{!f||T.matches(":disabled")||(Y&&x.current==="merged"&&Ue.x>=ji?$t=!0:Gt(),le())},Z.current=()=>{!f||T.matches(":disabled")||(ut&&(ie.v+=To.x,pt.v+=To.y),ot=Math.max(0,A.current??Ki),ee.light(F),le())},Vi.set(T,()=>{ee.light(F),le()});let Ie=()=>Vi.delete(T),De=()=>{!f||xe()||(Pe=!0,ee.wake())},Qe=()=>{Pe=!1,ee.wake()},fe=Ee=>{!f||Ee.pointerType!=="mouse"||xe()||(ut=!0,le())},be=()=>{Pe=!1,ut=!1,le()},me=(l?T.closest(l):null)??T;me!==T&&(F.pressArea=me),me.addEventListener("pointerdown",De),me.addEventListener("pointerup",Qe),me.addEventListener("pointercancel",Qe),me.addEventListener("pointerenter",fe),me.addEventListener("pointerleave",be);let dt=new IntersectionObserver(([Ee])=>{F.visible=Ee.isIntersecting,le()});dt.observe(T);let Pt=new ResizeObserver(le);Pt.observe(T),T.addEventListener("glass-measure",le);let Mn=new MutationObserver(le);Mn.observe(T,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let sn=Ee=>{let Ht=Ee.target instanceof Element?Ee.target:null;if(!Ht)W.scrolled=!0;else if(Ht.contains(T))W.stale=!0;else{let Et=Ht.getBoundingClientRect(),kt=O.getBoundingClientRect();if(!(Et.right>kt.left&&Et.left<kt.right&&Et.bottom>kt.top&&Et.top<kt.bottom))return}F.repaint=!0,ee.wake()};return P&&addEventListener("scroll",sn,{passive:!0,capture:!0}),ee.add(F),()=>{ee.remove(F),clearTimeout(W.timer),q.clearRect(0,0,O.width,O.height),dt.disconnect(),Pt.disconnect(),T.removeEventListener("glass-measure",le),Mn.disconnect(),removeEventListener("scroll",sn,{capture:!0}),me.removeEventListener("pointerdown",De),me.removeEventListener("pointerup",Qe),me.removeEventListener("pointercancel",Qe),me.removeEventListener("pointerenter",fe),me.removeEventListener("pointerleave",be),delete T.dataset.glassReady,delete T.dataset.glassTone,T.style.removeProperty("--glass-bend");for(let Ee of Ke)for(let Ht of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Ee.el.style.removeProperty(Ht);O.style.scale="",I.current=null,Z.current=null,te.current=null,Ie()}},[e,o,a,h,w,y,i,l,c,f,b]),(0,on.jsxs)(on.Fragment,{children:[(0,on.jsx)($a,{}),(0,on.jsx)("canvas",{ref:B,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var Zn=require("react/jsx-runtime"),Au={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},Pu={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function gr({children:e,material:t="clear",size:n="md",icon:r,iconPosition:o="end",tint:a,pull:s=!0,asChild:i=!1,tempo:l,className:c="",type:f="button",...m}){let g=i?`${Zr.Children.only(e).props.className??""} ${c}`:c,k=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(g)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Au[n]} ${Pu[t]}`,S=B=>(0,Zn.jsxs)(Zn.Fragment,{children:[(0,Zn.jsx)(Lo,{material:t,tint:a,pull:s}),r&&o==="start"&&(0,Zn.jsx)(Yr,{children:r}),(0,Zn.jsx)(Yr,{children:B}),r&&o==="end"&&(0,Zn.jsx)(Yr,{children:r})]});if(i){let B=Zr.Children.only(e);return(0,Zr.cloneElement)(B,{...m,"data-glass-host":"","data-glass-tempo":l,className:`${k} ${B.props.className??""} ${c}`},S(B.props.children))}return(0,Zn.jsx)(Ai,{"data-glass-host":"","data-glass-tempo":l,type:f,className:`${k} ${c}`,...m,children:S(e)})}var Ao=require("react"),jt="/plugins/dsh-muse-code",Qr;async function Qi(e){return Qr?Qr.request(e):(await fetch(e,{credentials:"same-origin",cache:"no-store"})).json()}function Nu(e,t,n){let r=(typeof t=="string"&&t!==""?t:"text").split(".");if(r.length>24||["itemId","revision","kind"].includes(r[0])||r.some(s=>["","__proto__","constructor","prototype"].includes(s)||/^\d+$/.test(s)&&Number(s)>=4096))return;let o=e;for(let s=0;s<r.length-1;s+=1){let i=r[s],l=/^\d+$/.test(r[s+1]),c=o[i];o[i]=Array.isArray(c)?c.slice():c!==null&&typeof c=="object"?{...c}:l?[]:{},o=o[i]}let a=r[r.length-1];if(/^\d+$/.test(a)){if(!Array.isArray(o))return;o[Number(a)]=String(o[Number(a)]??"")+n;return}o[a]=String(o[a]??"")+n}var Ji=new Set(["reminderChild","hookRun","monitorFeed","scheduledFire","damagedRange"]),ct={snapshot:{enabled:!1,status:"off",session:null,items:[],approvals:[],questions:[],usage:null,lastTurn:null,lastError:null,budget:null},listeners:new Set,source:void 0,opening:!1,tabId:void 0,openPanel:()=>{},closePanel:()=>{},get(){return this.snapshot},subscribe(e){return this.listeners.add(e),this.connect(),()=>{this.listeners.delete(e)}},set(e){this.snapshot=e;for(let t of[...this.listeners])t(e)},patch(e){this.set({...this.snapshot,...e})},connect(){if(Qr||this.source!==void 0)return;let e=new EventSource(jt+"/events");this.source=e,e.onerror=()=>this.patch({disconnected:!0}),e.onopen=()=>this.patch({disconnected:!1}),e.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}this.apply(n)}},apply(e){let t=this.snapshot;if(e.type==="snapshot"){let n={...t,...e.snapshot};t.session?.sessionId!==n.session?.sessionId&&(n.historyError=null,n.historySaved=null);let r=t.enabled;this.set(n),n.enabled&&!r&&this.opening===!1&&this.openPanel();return}if(e.type==="history"){if(!t.session||e.sessionId!==t.session.sessionId)return;this.patch({historyAuto:e.auto??t.historyAuto,historySaved:e.saved??t.historySaved,historyError:e.error??null});return}if(e.type==="open-panel"){this.openPanel();return}if(e.type==="enabled"){let n=t.enabled;this.patch({enabled:e.enabled,lastError:e.enabled?null:t.lastError}),e.enabled&&!n&&this.openPanel(),e.enabled||this.closePanel();return}if(e.type==="status"){if(e.status==="off"){this.patch({status:"off",enabled:!1,session:null,historyAuto:!1,historyError:null,historySaved:null,items:[],usage:null,lastTurn:null,approvals:[],questions:[],lastError:e.error??null});return}this.patch({status:e.status,lastError:e.error??t.lastError});return}if(e.type==="usage"){this.patch({usage:e.usage});return}if(e.type==="budget"){this.patch({budget:e.budget});return}if(e.type==="turn"){let n=e.turn===null||e.turn===void 0?void 0:e.turn.terminal;this.patch({lastTurn:e.turn,lastError:n==="completed"||n?.status==="completed"?null:t.lastError});return}if(e.type==="item"){let n=t.items.slice(),r=n.findIndex(o=>o.itemId===e.item.itemId);r>=0?n[r]=e.item:(n.push(e.item),n.length>400&&n.shift()),this.patch({items:n});return}if(e.type==="delta"){let n=t.items.slice(),r=n.findIndex(a=>a.itemId===e.itemId);if(r<0)return;let o={...n[r]};Nu(o,e.field,e.delta),n[r]=o,this.patch({items:n});return}if(e.type==="approval"){let n=t.approvals.filter(r=>r.approvalId!==e.approval.approvalId);n.push(e.approval),this.patch({approvals:n});return}if(e.type==="approval-resolved"){this.patch({approvals:t.approvals.filter(n=>n.approvalId!==e.approvalId)});return}if(e.type==="question"){let n=t.questions.filter(r=>r.userInputId!==e.question.userInputId);n.push(e.question),this.patch({questions:n});return}e.type==="question-settled"&&this.patch({questions:t.questions.filter(n=>n.userInputId!==e.userInputId)})}};async function Yt(e,t){if(Qr){let o=await Qr.request(e,t??{});if(o?.ok!==!0)throw new Error(String(o?.error??"\u672C\u673A\u8BF7\u6C42\u5931\u8D25"));return o}let n=await fetch(e,{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json","x-muse-code":"1"},body:JSON.stringify(t??{})}),r=await n.json().catch(()=>({}));if(!n.ok||r?.ok!==!0)throw new Error(String(r?.error??`HTTP ${n.status}`));return r}function _n(e){let t=Number(e);return Number.isFinite(t)?Math.abs(t)<.01&&t!==0?`$${t.toFixed(4)}`:`$${t.toFixed(2)}`:"$?"}function fr(){let[e,t]=(0,Ao.useState)(ct.get());return(0,Ao.useEffect)(()=>(t(ct.get()),ct.subscribe(t)),[]),e}var Qn=require("react");var vn=require("react"),Cl=require("react-dom");var dn={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Fu=120,Bu=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,zu=`#version 300 es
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
}`,Po=.19;function Du(e,t,n,r){let o=i=>i*e*Math.exp(-i/n)+t*Math.exp(-2*i/n);if(e*n/Math.E+t*Math.exp(-96/n)<Po)return 0;if(o(r)>=Po)return r;let a=Math.min(n,r);if(o(a)<Po)return a;let s=r;for(let i=0;i<24;i++){let l=(a+s)/2;o(l)>=Po?a=l:s=l}return s}var Tr;function tl(){if(Tr!==void 0)return Tr;Tr=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),r=n.getContext("2d");if(!t||!r)return null;let o=(f,m)=>{let g=t.createShader(f);return g?(t.shaderSource(g,m),t.compileShader(g),g):null},a=o(t.VERTEX_SHADER,Bu),s=o(t.FRAGMENT_SHADER,zu),i=t.createProgram();if(!a||!s||!i)return null;if(t.attachShader(i,a),t.attachShader(i,s),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS)){for(let f of[a,s])t.getShaderParameter(f,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(f));return null}t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let l=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(i,"uPage"),0);let c={};for(let f of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])c[f]=t.getUniformLocation(i,f);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{Cr?.end(),Tr=null}),Tr={canvas:e,gl:t,at:c,tex:null,tw:0,th:0,picture:n,ctx:r},Tr}var Cr=null;function Iu(e,t,n,r){if(!_u())return null;let o=or(),a=tl();if(!o||!a)return null;let{canvas:s,gl:i,at:l,picture:c,ctx:f}=a,m=Math.max(120,t.span??dn.span),g=m*dn.reach,b=Math.max(0,Math.floor(e.x-g)),k=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-g)),S=Math.min(innerWidth,Math.ceil(e.x+g)),B=Math.min(innerHeight,Math.ceil(e.y+g)),x=S-b,h=B-k;if(x<8||h<8)return null;let w=Math.min(2,devicePixelRatio||1),y=Cr?.gather??0;Cr?.end();let v=E=>E.hasAttribute("data-glass-skip")||!!t.skip?.(E),I=!1,Z=()=>{I=!1,f.setTransform(w,0,0,w,0,0),f.fillStyle=dr(document.body),f.fillRect(0,0,x,h),jn(f,document.body,{origin:{left:b,top:k},region:{left:b,top:k,right:S,bottom:B},skip:v,onStale:()=>{I=!0}}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,c),i.generateMipmap(i.TEXTURE_2D)},A=()=>document.getAnimations().some(E=>{if(E.playState!=="running")return!1;let Te=E.effect?.target;if(!Te)return!1;for(let Ae=Te;Ae;Ae=Ae.parentElement)if(v(Ae))return!1;let Le=Te.getBoundingClientRect();return Le.width>0&&Le.height>0&&Le.right>b&&Le.left<S&&Le.bottom>k&&Le.top<B});c.width=Math.round(x*w),c.height=Math.round(h*w),s.width=c.width,s.height=c.height,s.style.left=`${b}px`,s.style.top=`${k}px`,s.style.width=`${x}px`,s.style.height=`${h}px`,i.viewport(0,0,s.width,s.height),i.activeTexture(i.TEXTURE0),!a.tex||a.tw!==c.width||a.th!==c.height?(a.tex&&i.deleteTexture(a.tex),a.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,a.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(c.width,c.height)))+1,i.RGBA8,c.width,c.height),a.tw=c.width,a.th=c.height):i.bindTexture(i.TEXTURE_2D,a.tex),Z();let te=performance.now(),re=X(m/600,.25,1),ce=.5*g/Math.sqrt(dn.tight);i.uniform2f(l.uRes,x,h),i.uniform1f(l.uDpr,w),i.uniform2f(l.uO,e.x-b,e.y-k),i.uniform1f(l.uSpan,m),i.uniform1f(l.uReach,g),i.uniform1f(l.uScale,re),i.uniform1f(l.uWidth,ce);let O=dn.pull,T=dn.falloff*m,q=(t.haze??dn.haze)*re;i.uniform2f(l.uLean,O,dn.falloff),i.uniform4f(l.uWave,t.haze??dn.haze,dn.crest,dn.trough,dn.wake),i.uniform1f(l.uSplit,dn.split);let ee=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,P="",z=()=>{let E=t.keep?.getBoundingClientRect(),Te=E?`${E.left},${E.top},${E.width},${E.height}`:"";!E||Te===P||(P=Te,i.uniform4f(l.uKeep,E.left+E.width/2-b,E.top+E.height/2-k,E.width/2,E.height/2),i.uniform1f(l.uKeepR,Math.min(E.width/2,E.height/2,ee)))};i.uniform4f(l.uKeep,0,0,0,0),i.uniform1f(l.uKeepR,0),z();let j=performance.now(),Y=!1,Me=()=>{},V=()=>{Y||(Y=!0,Me(),removeEventListener("scroll",D,{capture:!0}),removeEventListener("resize",V),s.remove(),Cr===_&&(Cr=null))},D=()=>{r?.()||V()},_={end:V,gather:y};Cr=_;let ue=!0,he=()=>{if(Y)return!1;let E=performance.now();r?.()||(I?Z():E-te>=Fu&&(te=E,A()&&Z())),t.keep?.isConnected&&!r?.()&&z();let Te=n(E-j,y,g);if(!Te)return V(),!1;_.gather=Te.gather;let Le=Te.ring>0?g:Du(Math.abs(Te.gather)*O,Math.abs(Te.haze)*q,T,g);if(Le<=0)return ue||(ue=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;ue=!1,i.uniform1f(l.uGather,Te.gather),i.uniform1f(l.uHaze,Te.haze),i.uniform1f(l.uFront,Te.front),i.uniform1f(l.uRing,Te.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let Ae=Math.max(0,Math.floor((e.x-b-Le-1)*w)),nt=Math.min(s.width,Math.ceil((e.x-b+Le+1)*w)),Pe=Math.max(0,Math.floor((e.y-k-Le-1)*w)),ut=Math.min(s.height,Math.ceil((e.y-k+Le+1)*w)),xt=nt-Ae<s.width||ut-Pe<s.height;return xt&&(i.enable(i.SCISSOR_TEST),i.scissor(Ae,s.height-ut,Math.max(0,nt-Ae),Math.max(0,ut-Pe))),i.drawArrays(i.TRIANGLES,0,3),xt&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",D,{capture:!0,passive:!0}),addEventListener("resize",V),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(s),Me=o.drive(he),{end:V,canvas:s}}function _u(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!or()&&!!tl()}var el=2;function nl(e,t={}){let n=0,r=0,o=0,a=0,s=!1,i=Iu(e,t,(l,c,f)=>({gather:n,haze:r,front:o*f,ring:a}),()=>s);return i&&{lean:(l,c=l)=>{n=X(l,0,el),r=X(c)},ripple:(l,c)=>{o=X(l),a=X(c,0,el)},still:()=>{s=!0},end:i.end,canvas:i.canvas}}var rl={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function sl(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:rl.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:rl.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Ha(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function qa(e,t,n,r){let o=(a,s,i)=>{let l=1-a;return 3*l*l*a*s+3*l*a*a*i+a*a*a};return a=>{if(a<=0)return 0;if(a>=1)return 1;let s=0,i=1;for(let l=0;l<24;l++){let c=(s+i)/2;o(c,e,n)<a?s=c:i=c}return o((s+i)/2,t,r)}}var il=qa(.22,1,.36,1),Jr=[.22,1,.36,1],ol=il;function Ou(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,o=e.easeY2??1;return t===.22&&n===1&&r===.36&&o===1?il:((t!==Jr[0]||n!==Jr[1]||r!==Jr[2]||o!==Jr[3])&&(Jr=[t,n,r,o],ol=qa(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),o)),ol)}var al=qa(.42,0,.58,1),bn=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function Xa(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Lr=60,Gu=1.4,Wu=.22,$u=.5,Uu=100,Hu=.45,qu=.2,Xu=.55;function ll(e,t,n,r,o,a,s){let i=Ha(o),l=Math.min(Math.max(e,0),1)*i,c=l-o.anticipation,f=bn(0,Math.max(o.anticipation,.001),l),m=Math.min(Math.max(c/o.travel,0),1),g=Ou(o)(m),b=o.type==="center",k=o.type==="horizontal",S=b?1:Gu,B=t.x+t.w/2,x=t.y+t.h/2,h=Math.min(t.w,t.h)/2,w=k?t.h:t.w,y=b?0:Math.max(0,w/2-h),v=k?Math.PI/2:0,I=Math.cos(v),Z=Math.sin(v),A=0;if(!b&&a){let he=k?a.y-x:a.x-B;A=Math.min(Math.max(he/Math.max(w/2,1),-1),1)}let te=A*w/2*o.orientation,re=A*o.orientation*Hu,ce=v+re,O=bn(0,.45,g),T=Math.cos(ce),q=Math.sin(ce),ee=0;for(let he=0;he<4;he++){let E=(he&1?n:0)-B-te*I,Te=(he&2?r:0)-x-te*Z;ee=Math.max(ee,Math.hypot((T*E+q*Te)*S,-q*E+T*Te))}let P=ee+(o.swell+Lr)*S,z=1-bn(qu,Xu,m),j=h+Math.max(o.launchGap,0),Y=c<0?j+o.inhale*(1-f):j+(P+Uu-j)*g,Me=Math.min($u*Math.max(o.gatherGlow,0),1),V=h-o.rimSoftness,D=ee+(o.rimSoftness+o.swell)*S,_=s??Xa(),ue=bn(0,.1,g);return _.ox=B+te*ue*I,_.oy=x+te*ue*Z,_.tilt=v+re*ue,_.spine=y*(1-O),_.radius=Y,_.moved=g,_.squash=1+(S-1)*bn(0,.5,g),_.time=l,_.energy=bn(0,.05,m)*z,_.swell=o.swell*bn(0,.3,g),_.width=n,_.height=r,_.gravity=o.pull*f*(1-bn(0,Wu,c)),_.glow=c<0?Me*f:(Me+(1-Me)*bn(0,.07,m))*z,_.clearRadius=V+(D-V)*al((c-o.linger)/Math.max(o.rimFade,.01)),_.hairClearRadius=V+(D-V)*al((c-o.linger-o.hairlineLinger)/Math.max(o.hairlineFade,.01)),_.rim=o.rimStrength*bn(0,.1,m)*(1-bn(.9,1,l/i)),_.sparkle=bn(0,Math.max(o.anticipation,.001)*.35,l),_.flying=Math.max(c,0),_.launched=c>0,_.hasCleared=Y>P,_.ring=b,_.sideways=k,_.hold=b?h:0,_}var br=7,Vu=new Float32Array(br*3),Ua=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function cl(e,t,n,r,o){let a=Math.max(t/2-r,0),s=Math.max(n/2-r,0),i=4*(a+s+.5*Math.PI*r),l=Vu;for(let c=0;c<br;c++){let f=Ua(c,12.9898,1.3),m=Ua(c,78.233,4.1),g=Ua(c,39.425,2.7),b=i*(c+.35*f)/br+e*(-22+44*m)*(1+2*o),k=i/br*(.2+.25*g),S=(.25+.3*o)*Math.sin(e*(1.1+1.2*f)*(1+o)+c*2.4);l[c*3]=b,l[c*3+1]=k,l[c*3+2]=(.2+2.6*m)*(1+S)}return l}var Ku=.22,ju=.3,No=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function ul(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,o=s=>r*s%1,a=o(.5497004779);t.push({index:r,column:(o(.7548776662)*2-1)*.92,heading:o(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(o(.8191725134)),drift:15+50*o(.6710436067),sway:3+11*o(.4142135624),swayRate:2.5+3.5*o(.7320508076),twinkleRate:8+12*o(.2360679775),phase:o(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*o(.6457513111)),size:e.particleSize*(.55+.45*a*a),brightness:.3+.7*o(.6055512755),hop:.16+.14*o(.1231056256),hopOffset:o(.472135955)})}return t}function dl(e,t,n,r,o={x:0,y:0,a:0}){let a=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),s=e.brightness*(.7+.3*a),i=Math.min(Math.max(r.particleSpread,0),1),l=n.x+n.w/2,c=n.y+n.h/2;if(!t.launched){let w=t.time/e.hop+e.hopOffset,y=Math.floor(w),v=w-y,I=bn(0,.25,v)*(1-bn(.55,1,v)),Z=1-bn(r.anticipation*.75,r.anticipation,t.time),A=t.sparkle*I*Z*s*r.gatherDots;if(t.ring){let _=No(e.index,y,1)*2*Math.PI,ue=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,E=ue+Math.max(r.particleReach-ue,0)*No(e.index,y,2)-r.particleFlight*v*v;return o.x=l+Math.cos(_)*E,o.y=c+Math.sin(_)*E,o.a=A,o}let te=(t.sideways?n.h:n.w)/2,re=(t.sideways?n.w:n.h)/2,ce=(No(e.index,y,1)*2-1)*(te+24),O=r.particleGap+r.particleFlight,T=O+Math.max(r.particleReach-O,0)*No(e.index,y,2),q=Math.min(n.w,n.h)/2,ee=re+T,P=Math.min(Math.max(ce,-te+q),te-q),z=t.sideways?l+ee:l+ce,j=t.sideways?c+ce:c-ee,Y=(t.sideways?l+re:l+P)-z,Me=(t.sideways?c+P:c-re)-j,V=Math.max(Math.hypot(Y,Me),1),D=r.particleFlight*v*v;return o.x=z+Y/V*D,o.y=j+Me/V*D,o.a=A,o}let m=(1-bn(e.life*.55,e.life,t.flying))*s,g=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let w=Math.min(n.w,n.h)/2,y=w+((t.radius-w)*e.pace+e.drift*t.flying)*i,v=Math.cos(e.heading),I=Math.sin(e.heading);return o.x=t.ox+v*y-I*g,o.y=t.oy+I*y+v*g,o.a=m,o}let b=Math.min(n.w,n.h)/2,k=1+Ku*t.moved*e.pace*i,S=e.column*(t.sideways?n.h:n.w)/2*k+g,B=(b+(t.radius-b)*e.pace*i)*(1-ju*e.column*e.column)+e.drift*t.flying*i,x=Math.cos(t.tilt),h=Math.sin(t.tilt);return o.x=t.ox+x*S+h*B,o.y=t.oy+h*S-x*B,o.a=m,o}function Fo(e){let t=l=>{let c=l/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[n,r,o]=[t(e[0]),t(e[1]),t(e[2])],a=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*o),s=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*o),i=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*o);return[.2104542553*a+.793617785*s-.0040720468*i,1.9779984951*a-2.428592205*s+.4505937099*i,.0259040371*a+.7827717662*s-.808675766*i]}var Va=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Yu=`#version 300 es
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
}`,Zu=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Qu=`#version 300 es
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
uniform vec3 uLumps[${br}];
out vec4 outColor;

const float coverZone = ${Lr.toFixed(1)};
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
  for (int i = 0; i < ${br}; i++) {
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
}`,Ju=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,ed=`#version 300 es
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
}`;function fl(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function Bo(e,t,n){let r=e.createProgram();if(e.attachShader(r,fl(e,e.VERTEX_SHADER,t)),e.attachShader(r,fl(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"link");let o=new Map;return{p:r,loc:s=>(o.has(s)||o.set(s,e.getUniformLocation(r,s)),o.get(s))}}var td=["uC0","uC1","uC2","uR0","uR1","uR2"],vr=7;function ml(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var zo=class{constructor(t,n={}){this.canvas=t;this.alpha=!!n.alpha;let r=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Bo(r,Va,Qu),this.blur=Bo(r,Va,Yu),this.copy=Bo(r,Va,Zu),this.dot=Bo(r,Ju,ed),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,n,r,o=!1){let a=this.gl,s=a.createTexture();return a.bindTexture(a.TEXTURE_2D,s),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r):a.texImage2D(a.TEXTURE_2D,0,a.RGBA,t,n,0,a.RGBA,a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,o?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),o&&a.generateMipmap(a.TEXTURE_2D),s}target(t,n){let r=this.gl,o=this.texture(t,n),a=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0),{tex:o,fb:a,w:t,h:n}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let n=this.gl;n.useProgram(t.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(t,n,r,o,a){let s=this.gl,i=n/this.sizePt.w,l=o*i,c=Math.max(1,Math.round(l/5)),f=Math.max(1,Math.round(n/c)),m=Math.max(1,Math.round(r/c)),g=a;(!g||g.w!==f||g.h!==m)&&(this.drop(g),g=this.target(f,m));let b=this.scratch(f,m);s.viewport(0,0,f,m),s.bindFramebuffer(s.FRAMEBUFFER,g.fb),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t),s.useProgram(this.copy.p),s.uniform1i(this.copy.loc("uTex"),0),s.uniform1f(this.copy.loc("uLod"),Math.log2(c)),this.quadDraw(this.copy);let k=l/c;return s.useProgram(this.blur.p),s.uniform1i(this.blur.loc("uTex"),0),s.uniform1f(this.blur.loc("uSigma"),Math.max(k,.01)),s.bindFramebuffer(s.FRAMEBUFFER,b.fb),s.bindTexture(s.TEXTURE_2D,g.tex),s.uniform2f(this.blur.loc("uStep"),1/f,0),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,g.fb),s.bindTexture(s.TEXTURE_2D,b.tex),s.uniform2f(this.blur.loc("uStep"),0,1/m),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,null),g}scratches=new Map;scratch(t,n){let r=`${t}x${n}`,o=this.scratches.get(r);return o||(o=this.target(t,n),this.scratches.set(r,o)),o}setScreen(t,n,r,o,a="content"){if(!this.ok)return;let s=this.gl,{w:i,h:l}=ml(t);this.sizePt.w=n,this.sizePt.h=r;let c=this.screens[a];c&&(c.w!==i||c.h!==l)&&(this.dropScreen(c),c=null),c?(s.bindTexture(s.TEXTURE_2D,c.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)):c={sharp:this.texture(i,l,t,!0),near:null,far:null,w:i,h:l},c.near=this.blurred(c.sharp,c.w,c.h,vr,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(o,vr),c.far),this.screens[a]=c,this.farBlur=o}setSize(t,n){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(n,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,n,r,o){if(!this.ok)return;let a=this.screens[t];if(!a)return;let{w:s,h:i}=ml(n);if(r<0||o<0||r+s>a.w||o+i>a.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,a.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,r,o,l.RGBA,l.UNSIGNED_BYTE,n),l.generateMipmap(l.TEXTURE_2D)}reblur(t){if(!this.ok)return;let n=this.screens[t];n&&(n.near=this.blurred(n.sharp,n.w,n.h,vr,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,vr),n.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(t,vr),n.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,n,r,o,a={}){if(!this.ok)return;let s=this.screens.content;if(!s&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let i=a.same?s:this.screens.revealed??s,l=this.gl,c=this.canvas.width,f=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,c,f),l.disable(l.BLEND);let m=this.main;l.useProgram(m.p);let g=s?null:this.blankTexture();for(let y=0;y<6;y++){let v=y<3?s:i,I=v?y%3===0?v.sharp:y%3===1?v.near.tex:v.far.tex:g;l.activeTexture(l.TEXTURE0+y),l.bindTexture(l.TEXTURE_2D,I),l.uniform1i(m.loc(td[y]),y)}l.uniform2f(m.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(m.loc("uPx"),c,f);let b=!!t;if(l.uniform1i(m.loc("uLive"),b?1:0),!t){l.uniform1i(m.loc("uRevealed"),0),this.quadDraw(m);return}let k=s?Math.min(Math.max(a.gain??1,0),1):0,S=t.energy*k,B=t.gravity*k,x=this.field;x[0]=t.ox,x[1]=t.oy,x[2]=t.spine,x[3]=t.radius,x[4]=t.squash,x[5]=t.time,x[6]=S,x[7]=t.swell,x[8]=t.width,x[9]=t.height,x[10]=B,x[11]=t.glow,x[12]=t.clearRadius,x[13]=t.rim,x[14]=t.tilt,x[15]=t.ring?1:0,x[16]=t.hold,x[17]=t.launched?1:0,x[18]=t.hairClearRadius,l.uniform1fv(m.loc("uF"),x);let h=S>0;l.uniform1i(m.loc("uContent"),t.hasCleared?0:1),l.uniform1i(m.loc("uRevealed"),t.launched?1:0),l.uniform1i(m.loc("uLens"),h||B>0?1:0),l.uniform1i(m.loc("uSame"),a.same||i===s?1:0),l.uniform1i(m.loc("uRound"),a.round?1:0),l.uniform1f(m.loc("uFloor"),Math.min(Math.max(a.floor??(this.alpha?0:1),0),1)),l.uniform1f(m.loc("uRelease"),Math.max(a.release??0,0)),l.uniform1f(m.loc("uAmplitude"),n.amplitude),l.uniform1f(m.loc("uLensWidth"),n.lensWidth),l.uniform1f(m.loc("uAberration"),n.aberration),l.uniform1f(m.loc("uBlur"),h?Math.max(n.blur,vr):0),l.uniform1f(m.loc("uBlurAhead"),n.blurAhead),l.uniform1f(m.loc("uBlurBehind"),n.blurBehind),l.uniform1f(m.loc("uNear"),vr);let w=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let y=0;y<w;y++)this.pal.set(Fo(n.palette.colors[y]),y*3);this.ahead.set(Fo(n.palette.ahead)),this.behind.set(Fo(n.palette.behind))}if(l.uniform3fv(m.loc("uPal"),this.pal),l.uniform1i(m.loc("uPalCount"),Math.max(w,1)),l.uniform3fv(m.loc("uAhead"),this.ahead),l.uniform3fv(m.loc("uBehind"),this.behind),l.uniform1f(m.loc("uLead"),n.lead),l.uniform1f(m.loc("uTail"),n.tail),l.uniform1f(m.loc("uStrength"),n.strength),l.uniform1f(m.loc("uRimWidth"),n.rimWidth),l.uniform1f(m.loc("uRimSoftness"),n.rimSoftness),l.uniform1f(m.loc("uCorner"),n.cornerRadius),l.uniform1f(m.loc("uUneven"),n.rimUnevenness),l.uniform1f(m.loc("uPulse"),n.rimPulse),l.uniform1f(m.loc("uHairW"),n.hairlineWidth),l.uniform1f(m.loc("uHairO"),n.hairlineOpacity),l.uniform1f(m.loc("uHairWhite"),n.hairlineWhite),l.uniform3fv(m.loc("uLumps"),r),this.quadDraw(m),o&&o.count>0){let y=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(y.p),l.uniform2f(y.loc("uSize"),this.sizePt.w,this.sizePt.h);let v=c/this.sizePt.w;l.uniform1f(y.loc("uScale"),v),l.uniform1f(y.loc("uPoint"),Math.ceil((n.particleSize+1)*v)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<o.data.length&&(l.bufferData(l.ARRAY_BUFFER,o.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=o.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,o.data,0,o.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,o.count),l.disable(l.BLEND)}}prime(t,n,r,o,a={}){if(!this.ok)return;let s=this.gl;s.enable(s.SCISSOR_TEST),s.scissor(0,0,1,1),this.render(t,n,r,o,a),s.disable(s.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(n.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};var nd=["top","bottom","left","right","center"],pl={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},rd=`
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
`,gl=200,Io=["pointerdown","wheel","keydown"],od=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,ad=`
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
}`,Ar;function sd(){if(Ar!==void 0)return Ar;Ar=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=(l,c)=>{let f=t.createShader(l);return f?(t.shaderSource(f,c),t.compileShader(f),f):null},r=n(t.VERTEX_SHADER,od),o=n(t.FRAGMENT_SHADER,ad),a=t.createProgram();if(!r||!o||!a)return null;if(t.attachShader(a,r),t.attachShader(a,o),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(o)),null;t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let s=t.getAttribLocation(a,"a");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let i={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])i[l]=t.getUniformLocation(a,l);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),Ar=void 0}),bl(),Ar={canvas:e,gl:t,at:i,hue:Math.random()*.4,born:performance.now()},Ar}function bl(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=rd,document.head.appendChild(e)}function _o(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let o=getComputedStyle(n),a=o.getPropertyValue("view-transition-name");a&&a!=="none"&&(n.setAttribute("data-sweep-unnamed",""),e.add(n)),r=o.display!=="none"}n=r?t.nextNode():id(t)}}function id(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function vl(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}var eo,ld=393*852,cd=9e6,ud={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function dd(){if(eo!==void 0)return eo;eo=null;let e=document.createElement("canvas"),t=new zo(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let o=document.createElement("canvas");return o.setAttribute("aria-hidden","true"),o.setAttribute("data-glass-skip",""),o.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",o},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener("webglcontextlost",()=>{e.remove();for(let o of r.pictures)o.remove();eo=void 0}),bl();try{let o=document.createElement("style");o.setAttribute("data-sweep-cut",""),document.head.appendChild(o);let a=o.sheet;a&&(a.insertRule("html[data-sweep]::view-transition-old(root) {}",0),a.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[a.cssRules[0],a.cssRules[1]])}catch{}return eo=r,r}var fd=e=>{let[t,n,r]=xl(e);return[t*255,n*255,r*255]},Do=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function md(e,t){if(e){let[r,o,a,s]=[0,1,2,3].map(i=>fd(e[i%e.length]));return{colors:[o,a,r,s,o,Do(a,s,.5),Do(o,r,.5)],ahead:s,behind:r}}let n=r=>[0,1,2].map(o=>X(t.a[o]+t.b[o]*Math.cos(2*Math.PI*(t.c[o]*r+t.d[o])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:Do(n(.2),[255,255,255],.45),behind:Do(n(.7),[0,0,0],.3)}}function hd({point:e,keep:t,under:n,span:r,above:o,work:a,change:s,S:i,from:l,colors:c,taken:f,engine:m,w:g}){wr=!0;let b=t instanceof HTMLElement?t:null,k=b?.contains(document.activeElement)?document.activeElement:null;b&&(b.inert=!0);let S=()=>{!b||!b.inert||(b.inert=!1,k?.isConnected&&document.activeElement===document.body&&k.focus({preventScroll:!0}))},{canvas:B,renderer:x,pictures:h}=g,w=document.documentElement,y=innerWidth,v=innerHeight,I=f?.lean.canvas.isConnected?f:null,Z=I?I.lean:kl(e,r,t,o),A=I?.gather??0,te=I?.haze??0,re=Sl(t,e,i.sink,A),ce=()=>i.beat>0?Pr(i.beat):void 0,O=l==="center",T=O?"center":l==="left"||l==="right"?"horizontal":"vertical",q=l==="right",ee=l==="top",P=X(Math.sqrt(y*v/ld),.6,2.2),z=y/P,j=v/P,Y=sl(T),Me=Y;for(let[F,xe]of Object.entries({...ud,...i.wave}))typeof xe=="number"&&Number.isFinite(xe)&&(Me[F]=xe);Y.palette=md(c,i.palette),Y.cornerRadius=0,Y.hairlineWidth/=Math.sqrt(P),Y.particleSize/=Math.sqrt(P);let V=Ha(Y),D=ul(Y),_={data:new Float32Array(D.length*3),count:0},ue=Xa(),he={x:0,y:0,a:0},E=O&&n?.isConnected?n.getBoundingClientRect():null,Te=q?y-e.x:e.x,Le=ee?v-e.y:e.y,Ae;if(O)Ae=E&&E.width>0?{x:E.left,y:E.top,w:E.width,h:E.height}:{x:Te-29*P,y:Le-29*P,w:58*P,h:58*P};else if(T==="horizontal"){let F=Math.min(v*.5,240*P);Ae={x:-20*P,y:Le-F/2,w:40*P,h:F}}else{let F=Math.min(y-48*P,345*P);Ae={x:Te-F/2,y:v-20*P,w:F,h:40*P}}let nt={x:Ae.x/P,y:Ae.y/P,w:Ae.w/P,h:Ae.h/P},Pe=Math.min(2,devicePixelRatio||1,Math.sqrt(cd/(y*v))),ut=Math.max(1,Math.round(y*Pe)),xt=Math.max(1,Math.round(v*Pe)),W=F=>F.hasAttribute("data-glass-skip")||F===t,U=(F,xe)=>{let le=h[F];le.isConnected||document.body.appendChild(le),(le.width!==ut||le.height!==xt)&&(le.width=ut,le.height=xt);let Ie=le.getContext("2d");return Ie?(Ie.setTransform(q?-Pe:Pe,0,0,ee?-Pe:Pe,q?ut:0,ee?xt:0),Ie.globalAlpha=1,Ie.fillStyle=dr(document.body),Ie.fillRect(0,0,y,v),jn(Ie,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:y,bottom:v},skip:W}),x.setScreen(le,z,j,Y.blur,xe),!0):!1};B.width=ut,B.height=xt,B.style.width=`${y}px`,B.style.height=`${v}px`,B.style.transform=q||ee?`scale(${q?-1:1}, ${ee?-1:1})`:"",x.clear();let ie=(F=0,xe=0)=>{let le=ue.radius-Lr;if(le<=0)return"none";let Ie=[],De=(be,me)=>Ie.push(`${(be-F).toFixed(1)}px ${(me-xe).toFixed(1)}px`);for(let[be,me]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])De(be*y,me*v);let Qe=Math.cos(ue.tilt),fe=Math.sin(ue.tilt);for(let be=0;be<=56;be++){let me=be/56*Math.PI*2,dt=((Math.cos(me)>=0?ue.spine:-ue.spine)+le*Math.cos(me))/ue.squash,Pt=le*Math.sin(me),Mn=(ue.ox+Qe*dt-fe*Pt)*P,sn=(ue.oy+fe*dt+Qe*Pt)*P;De(q?y-Mn:Mn,ee?v-sn:sn)}return`polygon(evenodd, ${Ie.join(", ")})`},pt=Lr+Y.swell+12,Ne="waiting",Ue=performance.now(),Ke=0,Ze=0,Lt=0,Qt=1,rt={gather:A,haze:te},Oe=!1,yt=null,ot=null,bt=new Set,$t=()=>{for(let F of g.cut??[])F.style.clipPath=""},Gt=()=>{let F=!!yt&&!ue.hasCleared;yt?.skipTransition(),Z?.end(),Z=null,S(),F&&Oe&&(Oe=!1,U(1,"content"))},Ce=F=>{Gt(),F instanceof PointerEvent&&F.isPrimary&&F.button===0&&yl(F)},vt=()=>{yt=null,ot?.cancel(),ot=null,$t();for(let F of Io)removeEventListener(F,Ce,!0);w.removeAttribute("data-sweep"),vl(bt),t?.removeAttribute("data-sweep-kept"),Ne==="run"&&Gt()},At=()=>{Lt=performance.now(),Qt=rt.gather,Ne="run"},kn=F=>F.catch(()=>{}).then(()=>{Gt(),Oe=!1,U(0,"content"),requestAnimationFrame(At)}),Ut=()=>{Ne="turn",Z?.still(),U(0,"content"),document.body.appendChild(B),_o(bt),w.setAttribute("data-sweep",""),E&&t?.setAttribute("data-sweep-kept","");let F=Promise.resolve(),xe=!1,le=document.startViewTransition(async()=>{F=Promise.resolve().then(s),xe=!await Promise.race([F.then(()=>!0,()=>!0),Pr(gl).then(()=>!1)]),xe||(Oe=U(1,"revealed"),_o(bt))});yt=le,le.finished.catch(()=>{}).then(vt),le.ready.then(()=>{if(xe){le.skipTransition(),kn(F);return}if(E)try{ot=w.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),ot.pause()}catch{}for(let Ie of Io)addEventListener(Ie,Ce,{capture:!0,passive:!0});At()},()=>{kn(F)})},Ln=()=>{Z?.end(),Z=null,re.end(),yt?.skipTransition(),$t(),x.lost||x.clear(),B.remove(),wr=!1,S()};Promise.all([a,Pr(i.gather)]).then(ce).then(()=>{Ke=performance.now(),Ze=rt.gather,Ne="snap"},Ln);let Sn=E?Math.max(...[E.left,E.right].flatMap(F=>[E.top,E.bottom].map(xe=>Math.hypot(F-(E.left+E.width/2),xe-(E.top+E.height/2))))):0;return m.drive(()=>{if(!wr)return!1;let F=performance.now(),{gather:xe,haze:le}=rt;if(Ne==="waiting"||Ne==="snap"){let Ie=X((F-Ue)/(i.gather+i.beat));if(xe=A+Math.max(0,i.hold-A)*On(Ie)*Ie,le=te,Ne==="snap"){let De=Math.max(i.strike,Ze),Qe=De>0?i.snap*(1-Ze/De):0,fe=Qe>0?X((F-Ke)/Qe):1;if(xe=Ze+(De-Ze)*wl(fe),le=te+(1-te)*On(fe),fe>=1)return rt={gather:xe,haze:le},Z?.lean(xe,le),re.to(xe),Ut(),!0}}else if(Ne==="run"){if(x.lost)return Ln(),!1;let Ie=F-Lt,De=X(Ie/(V*1e3)),Qe=Math.max(0,1-Ie/Math.max(1,i.letGo))**2;if(xe=Qt*Qe,le=Math.min(1,Qt)*Qe,De>=1)return Ln(),!1;if(ll(De,nt,z,j,Y,null,ue),yt){if(ue.hasCleared)Gt();else if(g.cut){g.cut[0].style.clipPath=ie();let be=Z?.canvas.getBoundingClientRect();g.cut[1].style.clipPath=be?ie(be.left,be.top):""}ot&&(ot.currentTime=On(X((ue.radius*P-Sn-24)/(.3*v)))*1e3)}let fe=0;for(let be of D)dl(be,ue,nt,Y,he),!(he.a<=.002)&&(_.data[fe*3]=he.x,_.data[fe*3+1]=he.y,_.data[fe*3+2]=Math.floor(be.size*10)+Math.min(he.a,.999),fe++);_.count=fe,x.setSize(z,j),x.setBlur(Y.blur),x.render(ue,Y,cl(De*V,z,j,0,Y.rimPulse),_,{floor:0,gain:1,round:!0,same:!Oe,release:Oe?pt:0})}return rt={gather:xe,haze:le},Z?.lean(xe,le),re.to(xe),!0}),!0}var On=e=>e*e*(3-2*e),wl=e=>1-(1-e)**3,xl=e=>{let t=e.replace("#",""),n=parseInt(t.length===3?t.replace(/./g,"$&$&"):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Pr=e=>new Promise(t=>setTimeout(t,e));function yl(e){let t=o=>{if(r(),o.target!==document.documentElement)return;let a=document.elementFromPoint(e.clientX,e.clientY);!(a instanceof HTMLElement)||a===document.documentElement||(o.stopImmediatePropagation(),a.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),a.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}function pd({zone:e,along:t,lag:n,center:r,sideways:o,far:a}){let l=n+e,c=Math.ceil((l+e+1.5*t)/4),f=c*4,m=document.createElement("canvas");m.width=o?c:96,m.height=o?96:c;let g=m.getContext("2d");if(!g)return null;let b=g.createImageData(m.width,m.height);for(let B=0;B<96;B++){let x=X(((B+.5)/96-r)/.5,-1,1),h=l-n*x*x;for(let w=0;w<c;w++){let y=X(((w+.5)*4-h+e)/(2*e)),v=a?c-1-w:w;b.data[(o?B*m.width+v:v*m.width+B)*4+3]=Math.round(255*y*y*(3-2*y))}}g.putImageData(b,0,0);let k=m.toDataURL("image/png"),S=new Image;return S.src=k,S.decode?.().catch(()=>{}),{url:k,length:f,crest:l,read:S}}var wr=!1,gd=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,kl=(e,t,n,r)=>nl(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(o=>o===n)});function Sl(e,t,n,r){let o=n>0&&e instanceof HTMLElement?e:null;if(!o)return{to:i=>{},end:()=>{}};let a=o.getBoundingClientRect(),s={origin:o.style.transformOrigin,transform:o.style.transform};return o.style.transformOrigin=`${t.x-a.left}px ${t.y-a.top}px`,{to:i=>{o.style.transform=`scale(${(1/(1+n*dn.pull*Math.max(0,i-r))).toFixed(4)})`},end:()=>{o.style.transformOrigin=s.origin,o.style.transform=s.transform}}}var hl=null;function Ml({at:e,keep:t,under:n=t,span:r,above:o,tune:a,work:s,change:i,...l}){let c={...pl,...a},f=l.from??c.from,m=l.colors!==void 0?l.colors:c.colors,g=hl;hl=null;let b=gd()&&!wr?or():null,k=b&&c.look==="wave"?dd():null;if(b&&k)return hd({point:e,keep:t,under:n,span:r,above:o,work:s,change:i,S:c,from:f,colors:m?.length?m:null,taken:g,engine:b,w:k});let S=b&&sd();if(!b||!S)return g?.lean.end(),!1;wr=!0;let B=t instanceof HTMLElement?t:null,x=B?.contains(document.activeElement)?document.activeElement:null;B&&(B.inert=!0);let{canvas:h,gl:w,at:y}=S,v=document.documentElement,I=innerWidth,Z=innerHeight,A=Math.min(2,devicePixelRatio||1),te=g?.lean.canvas.isConnected?g:null,re=te?te.lean:kl(e,r,t,o),ce=te?.gather??0,O=te?.haze??0,T=Sl(t,e,c.sink,ce),q=()=>c.beat>0?Pr(c.beat):void 0,ee=m?.length?m:null,P=f==="center",z=f==="left"||f==="right",j=f==="bottom"||f==="right",Y=c.wake>0&&!!ee,Me=Math.max(.2,c.linger),V=Y?Me:Math.max(.2,Math.sqrt(4.6/c.tight)),D=Math.hypot(Math.max(e.x,I-e.x),Math.max(e.y,Z-e.y))/Z,_=P?{start:0,end:D+V}:{start:-.2,end:1+V+c.curve},ue=X(z?e.y/Z:e.x/I),he=(F,xe)=>{let le=j?1-xe:xe;return z?[le*I,F*Z]:[F*I,le*Z]},E=(F,xe=0,le=0)=>{let Ie=_.start+(_.end-_.start)*F,De=[],Qe=(fe,be)=>De.push(`${(fe-xe).toFixed(1)}px ${(be-le).toFixed(1)}px`);if(P){let fe=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[be,me]of fe)Qe(be*I,me*Z);for(let be=0;be<=48;be++){let me=be/48*Math.PI*2;Qe(e.x+Math.cos(me)*Ie*Z,e.y+Math.sin(me)*Ie*Z)}return`polygon(evenodd, ${De.join(", ")})`}for(let fe=0;fe<=32;fe++){let be=-.02+1.04*fe/32,me=X((be-ue)/.5,-1,1);Qe(...he(be,Ie-c.curve*me*me))}return Qe(...he(1.02,Ie+3)),Qe(...he(-.02,Ie+3)),`polygon(${De.join(", ")})`},Te=z?I:Z,Le=P?0:Math.max(0,c.soft)*.5*Te/Math.sqrt(c.tight),Ae=Le>0?pd({zone:Le,along:Te,lag:c.curve*Te,center:ue,sideways:z,far:j}):null,nt=((P?D:1+c.curve+Le/Te)-_.start)/(_.end-_.start);h.width=Math.round(I*A),h.height=Math.round(Z*A),h.style.width=`${I}px`,h.style.height=`${Z}px`,w.viewport(0,0,h.width,h.height),w.uniform2f(y.uRes,h.width,h.height),w.uniform1f(y.uTight,c.tight),w.uniform2f(y.uTravel,_.start,_.end),w.uniform1f(y.uHue,S.hue),w.uniform1f(y.uBrightness,v.getAttribute("data-theme")==="dark"?c.dim:c.brightness),w.uniform1f(y.uSwell,c.swell),w.uniform1f(y.uCurve,c.curve),w.uniform1f(y.uCenter,ue),w.uniform1f(y.uFrom,nd.indexOf(f)),w.uniform2f(y.uOrigin,e.x*A,e.y*A),w.uniform1f(y.uEdge,c.edge*A),w.uniform1f(y.uTones,c.tones),w.uniform1f(y.uWake,c.wake*A),w.uniform1f(y.uLine,Math.max(.5,c.line)*A),w.uniform1f(y.uDots,c.dots),w.uniform1f(y.uDpr,A),w.uniform1f(y.uLinger,Me);let Pe=P&&n?n.getBoundingClientRect():null,ut=()=>{let F=n?.isConnected?n.getBoundingClientRect():null;if(!n||!F||F.width<=0)return;let xe=Math.min(F.width/2,F.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);w.uniform4f(y.uUnder,(F.left+F.width/2)*A,(F.top+F.height/2)*A,F.width/2*A,F.height/2*A),w.uniform1f(y.uUnderR,xe*A)};w.uniform4f(y.uUnder,0,0,0,0),Pe&&ut();let xt=Pe?Math.max(Math.hypot(Pe.left-e.x,Pe.top-e.y),Math.hypot(Pe.right-e.x,Pe.top-e.y),Math.hypot(Pe.left-e.x,Pe.bottom-e.y),Math.hypot(Pe.right-e.x,Pe.bottom-e.y)):0,W=[(xt+24)/(_.end*Z),(xt+24)/(_.end*Z)+.3/_.end].map(F=>X(F,0,.98)),U=F=>1-On(X((F-W[0])/Math.max(.001,W[1]-W[0])));if(w.uniform1f(y.uStops,ee?1:0),ee)for(let F=0;F<4;F++)w.uniform3f(y[`uC${F}`],...xl(ee[F%ee.length]));let{a:ie,b:pt,c:Ne,d:Ue}=c.palette;w.uniform3f(y.uPalA,ie[0],ie[1],ie[2]),w.uniform3f(y.uPalB,pt[0],pt[1],pt[2]),w.uniform3f(y.uPalC,Ne[0],Ne[1],Ne[2]),w.uniform3f(y.uPalD,Ue[0],Ue[1],Ue[2]),w.clearColor(0,0,0,0),w.clear(w.COLOR_BUFFER_BIT),document.body.appendChild(h);let Ke=c.hold>=c.strike,Ze="waiting",Lt=performance.now(),Qt=0,rt=0,Oe=0,yt=1,ot=1,bt={gather:ce,haze:O,progress:0,strength:0},$t=null,Gt=[],Ce=new Set,vt=()=>{$t?.skipTransition(),re?.end(),re=null},At=F=>{vt(),F instanceof PointerEvent&&F.isPrimary&&F.button===0&&yl(F)},kn=()=>{$t=null;for(let F of Gt)F.cancel();Gt=[];for(let F of Io)removeEventListener(F,At,!0);v.removeAttribute("data-sweep"),vl(Ce),t?.removeAttribute("data-sweep-kept"),Ze==="run"&&vt()},Ut=()=>{Oe=performance.now(),yt=bt.strength,ot=bt.gather,Ze="run"},Ln=()=>{Ze="turn",re?.still(),_o(Ce),v.setAttribute("data-sweep",""),Pe&&t?.setAttribute("data-sweep-kept","");let F=Promise.resolve(),xe=!1,le=document.startViewTransition(async()=>{F=Promise.resolve().then(i),xe=!await Promise.race([F.then(()=>!0,()=>!0),Pr(gl).then(()=>!1)]),xe||_o(Ce)});$t=le,le.finished.catch(()=>{}).then(kn),le.ready.then(()=>{if(xe){le.skipTransition(),F.catch(()=>{}).then(()=>{vt(),requestAnimationFrame(Ut)});return}let Ie=(be,me=0,dt=0)=>{try{let Pt=v.animate({clipPath:[E(0,me,dt),E(1,me,dt)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:be});Pt.pause(),Gt.push(Pt)}catch{}},De=(be,me=0,dt=0)=>{if(!Ae)return!1;try{let Pt=Ht=>{let Et=(_.start+(_.end-_.start)*Ht)*Te-Ae.crest,kt=j?Te-Et-Ae.length:Et;return z?`${(kt-me).toFixed(1)}px ${-dt}px`:`${-me}px ${(kt-dt).toFixed(1)}px`},Mn=z?`${Ae.length}px ${Z}px`:`${I}px ${Ae.length}px`,sn=`url("${Ae.url}")`,Ee=v.animate({maskImage:[sn,sn],maskSize:[Mn,Mn],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Pt(0),Pt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:be});return Ee.pause(),Gt.push(Ee),!0}catch{return!1}},Qe=(be,me=0,dt=0)=>{De(be,me,dt)||Ie(be,me,dt)};Qe("::view-transition-old(root)");let fe=re?.canvas.getBoundingClientRect();if(fe&&Qe("::view-transition-new(sweep-lean)",fe.left,fe.top),Pe)try{let be=v.animate({opacity:[1,1,0,0],offset:[0,W[0],W[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});be.pause(),Gt.push(be)}catch{}for(let be of Io)addEventListener(be,At,{capture:!0,passive:!0});Ut()},()=>F.catch(()=>{}).then(()=>{vt(),Ut()}))},Sn=()=>{re?.end(),re=null,T.end(),$t?.skipTransition(),h.remove(),wr=!1,B&&(B.inert=!1,x?.isConnected&&document.activeElement===document.body&&x.focus({preventScroll:!0}))};return Promise.all([s,Pr(c.gather)]).then(q).then(()=>{Qt=performance.now(),rt=bt.gather,Ze="snap"},Sn),b.drive(()=>{if(!wr)return!1;let F=performance.now(),{gather:xe,haze:le,progress:Ie,strength:De}=bt,Qe={along:0,ring:0};if(Ze==="waiting"||Ze==="snap"){let fe=X((F-Lt)/(c.gather+c.beat));if(xe=ce+Math.max(0,c.hold-ce)*On(fe)*fe,le=Ke?Math.max(O,Math.min(1,xe)):O,De=(Ke?1:.55)*On(fe),Ie=c.peek*On(fe),Ze==="snap"){let be=Math.max(c.strike,rt),me=be>0?c.snap*(1-rt/be):0,dt=me>0?X((F-Qt)/me):1;xe=rt+(be-rt)*wl(dt),le=O+(1-O)*On(dt),De=Math.max(De,On(dt)),dt>=1&&Ln()}}else if(Ze==="run"){let fe=F-Oe,be=X(fe/c.run),me=Math.max(0,1-fe/c.release)**2;xe=ot*me,le=Math.min(1,ot)*me;let dt=c.rippleRun>0?X(fe/c.rippleRun):1;Qe={along:dn.peek+(1-dn.peek)*(1-(1-dt)**2.4),ring:c.ripple*(1-dt)**1.2*On(X(fe/c.ramp))},Ie=c.peek+(1-c.peek)*(1-(1-be)**2.4),De=(Y?1-On(X((be-.7)/.3)):(1-be)**1.2)*(yt+(1-yt)*On(X(fe/c.ramp)));for(let Pt of Gt)Pt.currentTime=X(Ie)*1e3;if($t&&Ie>=nt&&vt(),be>=1)return Sn(),!1}return bt={gather:xe,haze:le,progress:Ie,strength:De},re?.lean(xe,le),T.to(xe),re?.ripple(Qe.along,Qe.ring),w.uniform1f(y.uTime,(F-S.born)/1e3),w.uniform1f(y.uProgress,Ie),w.uniform1f(y.uAlpha,X(De*c.alpha,0,1.5)),w.uniform1f(y.uUnderA,Ze==="run"?U(Ie):1),w.uniform1f(y.uDusk,X(c.dusk)*X(xe)),Pe&&ut(),w.clear(w.COLOR_BUFFER_BIT),w.drawArrays(w.TRIANGLE_STRIP,0,4),!0}),!0}function El(e,t=pl.from){let n=e.getBoundingClientRect(),r=t==="center"&&e.matches('[role="slider"]'),o={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},a=0;for(let f of document.querySelectorAll("[data-sweep-above]"))a=Math.max(a,f.getBoundingClientRect().bottom);let s=a<o.y?a:0,i=t==="top"?{x:o.x,y:s}:t==="bottom"?{x:o.x,y:innerHeight}:t==="left"?{x:0,y:o.y}:t==="right"?{x:innerWidth,y:o.y}:o,l=t==="center"&&a<o.y?(o.y-a)/dn.reach:1/0,c=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:i,keep:e.closest("[data-sweep-keep]")??e,under:c,span:Math.min(innerWidth,innerHeight,l),above:s,from:t}}var Ct=require("react/jsx-runtime"),bd={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},vd=3,wd={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},Rl={duration:.25,gap:.01},xd=.25,yd=.54,kd=.6,Sd=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,Oo=e=>`linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,Md={maskImage:`${Oo("to right")},${Oo("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${Oo("to right")},${Oo("to bottom")}`,WebkitMaskComposite:"source-in"},Tl={scale:"var(--glass-bend, 1)"},Ka="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",ja={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},Ed=()=>(0,Ct.jsxs)("svg",{...ja,strokeWidth:"2",children:[(0,Ct.jsx)("path",{d:"M4 12h14"}),(0,Ct.jsx)("path",{d:"m11 5 7 7-7 7"})]}),Rd=()=>(0,Ct.jsx)("svg",{...ja,strokeWidth:"2.5","data-glass-spin":"",children:(0,Ct.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),Td=()=>(0,Ct.jsx)("svg",{...ja,strokeWidth:"2.5",children:(0,Ct.jsx)("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function Ll({children:e,onAction:t,onActionError:n,pendingLabel:r,successLabel:o,errorLabel:a,resetAfter:s=0,resetKey:i,icon:l,sweep:c=!1,material:f="clear",size:m="md",tint:g,disabled:b=!1,className:k="",type:S="button",...B}){let x=bd[m],[h,w]=(0,vn.useState)("idle"),[y,v]=(0,vn.useState)(!1),[I,Z]=(0,vn.useState)(!1),[A,te]=(0,vn.useState)(),[re,ce]=(0,vn.useState)(0),O=(0,vn.useRef)(null),T=(0,vn.useRef)(!0),q=h==="pending"?r??e:h==="success"?o??e:y?a??e:e;(0,vn.useEffect)(()=>{let D=O.current;if(!D)return;let _=new ResizeObserver(()=>te(D.offsetWidth));return _.observe(D),()=>_.disconnect()},[]),(0,vn.useEffect)(()=>(T.current=!0,()=>{T.current=!1}),[]),(0,vn.useEffect)(()=>{if(h!=="success"||!s)return;let D=setTimeout(()=>w("idle"),s);return()=>clearTimeout(D)},[h,s]);let ee=(0,vn.useRef)(0),P=(0,vn.useRef)(i);(0,vn.useEffect)(()=>{Object.is(P.current,i)||(P.current=i,ee.current++,w("idle"),v(!1))},[i]);let z=D=>{if(h!=="idle"||b)return;let _=++ee.current,ue=()=>T.current&&_===ee.current;Z(!0),v(!1),w("pending");let he=new Promise(Pe=>Pe(t())),E=()=>{ue()&&(w("success"),ce(Pe=>Pe+1))},Te=Pe=>{ue()&&(w("idle"),v(!0)),n?.(Pe)},Le=c===!0?{}:c||null;if(!Le)return void he.then(E,Te);let Ae=()=>{let Pe;return(0,Cl.flushSync)(()=>{E(),Pe=Le.change?.()}),Pe},nt=El(D,Le.from);f==="clear"&&(nt.under=null),Ml({...nt,colors:Le.colors,tune:Le.tune,work:he,change:Ae})?he.catch(Te):he.then(Ae,Te)},j=I?{"data-glass-in":""}:{},Y=typeof q=="string",Me=I?Y?Rl.duration+Rl.gap*Math.max(0,Array.from(q).length-1):xd:0,V=Math.max(Me,I?yd:0)+kd;return(0,Ct.jsxs)("button",{type:S,"data-glass-host":"","data-glass-tempo":"quick","data-state":h,"aria-busy":h==="pending","aria-disabled":h!=="idle"||void 0,disabled:b,onClick:D=>z(D.currentTarget),style:{paddingRight:x.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${x.host} ${wd[f]} ${k}`,...B,children:[(0,Ct.jsx)(Lo,{material:f,tint:g,droplet:h==="idle"?"apart":"merged",pulse:re,pulseHold:V}),(0,Ct.jsx)("style",{href:"liquid-glass-letters",precedence:"default",children:Sd}),(0,Ct.jsxs)("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${Ka}`,style:{width:A,...Md,...Tl},children:[(0,Ct.jsx)("span",{ref:O,className:"invisible absolute",children:q}),Y?(0,Ct.jsx)("span",{children:Array.from(q,(D,_)=>(0,Ct.jsx)("span",{...I?{"data-glass-letter":""}:{},style:{"--glass-c":_},children:D},_))},h):(0,Ct.jsx)("span",{...j,children:q},h)]}),(0,Ct.jsx)("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${Ka}`,style:{width:h==="idle"?x.apart-x.merged:0}}),h==="idle"&&(0,Ct.jsx)("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:x.cap}}),(0,Ct.jsx)("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${Ka} ${x.drop}`,style:{...Tl,translate:h==="idle"?void 0:`${-vd}px`},children:(0,Ct.jsx)("span",{className:"flex",...j,children:h==="pending"?(0,Ct.jsx)(Rd,{}):h==="success"?(0,Ct.jsx)(Td,{}):l??(0,Ct.jsx)(Ed,{})},h)}),(0,Ct.jsx)("span",{className:"sr-only",children:e}),(0,Ct.jsx)("span",{role:"status",className:"sr-only",children:h==="pending"?r??"":h==="success"?o??"":y?a??"":""})]})}var wn=require("react");var mt=require("react/jsx-runtime"),Ja=80,Go={speed:.6,from:.5,window:80},Wo=Ja*1.35/120,Al=.12,Cd=.2,Ld=.12,Ad={omega:17,zeta:.8},Pd=.2,Nd=.74,Fd=.043,Bd=1.35,zd=.8,Dd={omega:24,zeta:.32},Id=.78,Ya=16,_d=.75,Od=1.15,Gd=.2,Wd=.6,$d="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",Ud=.8,Hd=6,$o="inset(8px 0 round 999px)",qd=.9,Xd=4200,to={seconds:2,spread:2,reach:75},Vd=e=>{let t=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*to.spread*e}px 100% no-repeat`;return{mask:t,WebkitMask:t}},Kd=.6,jd={omega:18,zeta:1},Za={omega:40,zeta:1},Yd={omega:20,zeta:1},Zd={omega:30,zeta:1},Pl=.25,Nl=4,Qd=.75,Jd=.09,Fl=.12,ef=29,tf=18.7,nf=.99,rf={omega:13.4,zeta:1},of={omega:22,zeta:.75},af={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},es={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},sf=[9.5,5.5,16,12,9.5,18.5],lf=[4.5,12.75,10.5,18.75,19.5,5.25],Qa=e=>{let t=sf.map((n,r)=>+ht(n,lf[r],e).toFixed(2));return`M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`},cf=()=>(0,mt.jsx)("svg",{...es,strokeWidth:"2.5","data-glass-spin":"",children:(0,mt.jsx)("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function Uo({children:e,onConfirm:t,onConfirmError:n,pendingLabel:r,successLabel:o,errorLabel:a,threshold:s=.9,resetAfter:i=0,hint:l=!0,shimmer:c=!0,icon:f,size:m="md",fillClassName:g="bg-[#3291FF] text-white",fill:b=!0,mirror:k=!1,disabled:S=!1,className:B=""}){let x=af[m],[h,w]=(0,wn.useState)("idle"),[y,v]=(0,wn.useState)(!1),[I,Z]=(0,wn.useState)(!1),A=(0,wn.useRef)(null),te=(0,wn.useRef)(null),re=(0,wn.useRef)(null),ce=(0,wn.useRef)(!0),O=(0,wn.useRef)(""),T=D=>{w("idle"),v(D),re.current?.unlock()},q=async()=>{Z(!0),v(!1),w("pending");try{await t(),ce.current&&w("success")}catch(D){ce.current&&T(!0),n?.(D)}},ee=y?a??e:e,P=c&&!y&&!S,z=(0,wn.useRef)({run:q,threshold:s,hint:l,disabled:S,state:h,fill:b,mirror:k,shimmers:P});z.current={run:q,threshold:s,hint:l,disabled:S,state:h,fill:b,mirror:k,shimmers:P},(0,wn.useEffect)(()=>(ce.current=!0,()=>{ce.current=!1}),[]),(0,wn.useEffect)(()=>re.current?.wake(),[h,P]),(0,wn.useEffect)(()=>{if(h!=="success"||!i)return;let D=setTimeout(()=>T(!1),i);return()=>clearTimeout(D)},[h,i]),(0,wn.useEffect)(()=>{let D=A.current,_=te.current,ue=_?.getContext("2d");if(!D||!_||!ue)return;let he=K=>D.querySelector(`[data-glass-slide="${K}"]`),E=he("track"),Te=he("bed"),Le=he("label"),Ae=he("fill"),nt=he("copy"),Pe=he("status"),ut=he("thumb"),xt=he("disc"),W=he("done"),U=he("mark"),ie=he("glyph"),pt=he("spinner"),Ne=he("check");if(!E||!Te||!Le||!Ae||!nt||!Pe||!ut||!xt||!W||!U||!pt||!Ne)return;let Ue=U.querySelector('[data-glass-slide="ink"]'),Ke=Ne.querySelector("path"),Ze=or(),Lt=window.matchMedia("(prefers-reduced-motion: reduce)"),Qt=0,rt=0,Oe=0,yt=0,ot=1,bt=[1,1,1],$t=[.2,.57,1],Gt=[1,1,1],Ce="none",vt=z.current.state!=="idle",At=vt,kn=!1,Ut=0,Ln=0,Sn=-1,F=[],xe=0,le=0,Ie=!1,De=!1,Qe="",fe={x:0,v:0},be={x:0,v:0},me=1,dt=1,Pt=0,Mn={x:0,v:0},sn=8,Ee=8,Ht=!1,Et="",kt=!1,Wt=!1,Nt={x:0,v:0},qt={x:vt?1:0,v:0},fn={x:0,v:0},ln={x:0,v:0},Jt={x:0,v:0},An={x:0,v:0},tn={x:0,v:0},Bn={x:0,v:0},nn=z.current.state==="success",rn="",Hn=!1,je=!1,Ft=[],Jn=()=>{let K=he("band"),G=K?.firstElementChild,ae=!!K&&!!G&&z.current.shimmers&&N.visible&&!Hn&&!Lt.matches;if(ae===je||(je=ae,Ft.forEach(se=>se.cancel()),Ft=[],!ae||!K||!G))return;let ye=`translateX(${to.reach}%)`,Ge=`translateX(${-to.reach}%)`,Ye={duration:to.seconds*1e3,iterations:1/0};Ft=[K.animate({transform:[Ge,ye]},Ye),G.animate({transform:[ye,Ge]},Ye)]},zn=null,er=null,qn="",Xn=()=>{qn=""},tr=(K,G)=>{let ae=je?he("band"):null,ye=ae?.firstElementChild;if(!ae||!ye)return;let Ge=ye.getBoundingClientRect(),Ye=ae.getBoundingClientRect(),se=Math.ceil(Ge.width),at=Math.ceil(Ge.height),Fe=(zn??=document.createElement("canvas")).getContext("2d"),de=(er??=document.createElement("canvas")).getContext("2d");if(!Fe||!de||!se||!at)return;let We=Math.min(2,window.devicePixelRatio||1);zn.width=Math.ceil(se*We),zn.height=Math.ceil(at*We);let ve=getComputedStyle(ye),_e=`${se}|${at}|${We}|${ye.textContent}|${ve.color}|${ve.font}|${ve.letterSpacing}|${ve.textTransform}|${ve.direction}|${document.documentElement.lang}`;_e!==qn&&(qn=_e,er.width=zn.width,er.height=zn.height,de.setTransform(We,0,0,We,0,0),jn(de,ye,{origin:Ge})),Fe.drawImage(er,0,0),Fe.setTransform(We,0,0,We,0,0);let et=Ye.left+Ye.width/2-Ge.left,He=to.spread*(ye.textContent??"").length,Je=Fe.createLinearGradient(et-He,0,et+He,0);if(Je.addColorStop(0,"rgba(0,0,0,0)"),Je.addColorStop(.5,"#000"),Je.addColorStop(1,"rgba(0,0,0,0)"),Fe.globalCompositeOperation="destination-in",Fe.fillStyle=Je,Fe.fillRect(0,0,se,at),K.save(),Et!=="hidden"){let mn=Ae.getBoundingClientRect().right-G.left;K.beginPath(),K.rect(mn,-1e4,2e4,2e4),K.clip()}K.globalAlpha=Number(Le.style.opacity||1),K.drawImage(zn,Ge.left-G.left,Ge.top-G.top,se,at),K.restore()},u=()=>{if(Qt=D.offsetWidth,rt=D.offsetHeight,Oe=ut.offsetWidth,yt=(rt-Oe)/2,ot=Math.max(1,Qt-rt),sn=Math.max(0,-Te.offsetTop),Ee=Math.max(0,yt-Ae.offsetTop),D.style.setProperty("--glass-slide-ink",getComputedStyle(Ae).color),nt.style.width=`${Qt-rt}px`,At&&Ce==="none"&&(fe.x=be.x=ot),Ze){let K=Ze.resolveColor(getComputedStyle(xt).backgroundColor);bt=[K[0],K[1],K[2]];let G=Ze.resolveColor(getComputedStyle(W).backgroundColor);$t=[G[0],G[1],G[2]];let ae=Ze.resolveColor(dr(D.parentElement));Gt=[ae[0],ae[1],ae[2]]}},d=()=>{let K=X(fe.x/ot),G=X(qt.x),ae=G*ot,ye=Oe/2,Ge=Ce==="drag"?0:Math.max(0,-fe.x),Ye=Math.min(Gd,Od*Ge/Oe),se=Math.max(fe.x,-(yt+ye*Ye));Pt=se;let at=Math.min(0,Pt+ye*Ye),Fe=Math.max(0,be.x-ae-at),de=Math.max(0,Pt-ae-at),We=de-Fe,ve=12*K,_e=X(Math.abs(fe.v)/(22*Oe)),et=Math.min(Ya,_d*Math.min(yt,Math.max(0,-se))),He=Math.min(Ya,Id*Math.max(0,se-ot));me=(1+Cd*_e)*(1-Ye)*(1+Fl*tn.x),dt=(1-Ld*_e)*(1+Wd*Ye)*(1+Fl*Bn.x),xt.style.scale=Math.abs(me-1)>.004||Math.abs(dt-1)>.004?`${me.toFixed(3)} ${dt.toFixed(3)}`:"";let Je=String(+((1-.7*K)*(1-Fn(0,1/3,G))).toFixed(3)),mn=Math.max(0,Mn.x)*Fd*rt*(1+zd*_e),hn=Bd*Oe/2;ut.style.translate=`${Pt.toFixed(2)}px`,E.style.left=`${(ae-et).toFixed(2)}px`,E.style.right=`${(-He).toFixed(2)}px`,Ae.style.translate=`${(ae+at).toFixed(2)}px`,Ae.style.width=`${(Math.max(Fe,de)+Oe).toFixed(2)}px`;let En=mn*Ud;if(We>.5||En>.02){let ft=Fe+ye,Nn=de+ye,St=Kn=>En*Math.exp(-(((Kn-Nn)/hn)**2)),J=Math.max(1,Math.round((ft-ye)/6)),wt="",it="";for(let Kn=0;Kn<=J;Kn++){let ar=ye+(ft-ye)*Kn/J,Br=St(ar);wt+=`L${ar.toFixed(1)} ${(Ee-Br).toFixed(2)}`,it=`L${ar.toFixed(1)} ${(Ee+Oe+Br).toFixed(2)}${it}`}let st=ft,Cn="",Vt="";if(We>.5){let Kn=Math.min(Pd*We,Nd*ye),ar=(ft+We/2).toFixed(1),Br=(Ee+Kn).toFixed(2),ss=(Ee+Oe-Kn).toFixed(2);Cn=`C${ar} ${Br} ${ar} ${Br} ${Nn.toFixed(1)} ${(Ee-St(Nn)).toFixed(2)}`,Vt=`C${ar} ${ss} ${ar} ${ss} ${ft.toFixed(1)} ${(Ee+Oe+St(ft)).toFixed(2)}`,st=Nn}let pn=St(ye),yr=St(st),Fr=Kn=>`A${ye} ${(ye+Kn).toFixed(2)} 0 0 1 `;Ae.style.clipPath=`path('M${ye} ${(Ee-pn).toFixed(2)}${wt}${Cn}${Fr(yr)}${st.toFixed(1)} ${(Ee+Oe+yr).toFixed(2)}${Vt}${it}${Fr(pn)}${ye} ${(Ee-pn).toFixed(2)}Z')`,Ht=!0}else Ht&&(Ae.style.clipPath=$o,Ht=!1);let Dn=Math.max(Fe,de)-.5,Vn=z.current.fill?ht(De?X(Nt.x):0,1,X(Dn/Hd)):0,en=Vn<.01?"hidden":Vn>.99?"":String(+Vn.toFixed(3));en!==Et&&(Et=en,Ae.style.visibility=en==="hidden"?"hidden":"",Ae.style.opacity=en==="hidden"?"":en);let tt=Qt-ae+et+He;if(mn>.02&&tt-rt>1){let ft=rt/2,Nn=yt+Pt+Oe/2-ae+et,St=pn=>mn*Math.exp(-(((pn-Nn)/hn)**2)),J=Math.max(2,Math.round((tt-rt)/6)),wt="",it="";for(let pn=0;pn<=J;pn++){let yr=ft+(tt-rt)*pn/J,Fr=St(yr);wt+=`L${yr.toFixed(1)} ${(sn-Fr).toFixed(2)}`,it=`L${yr.toFixed(1)} ${(sn+rt+Fr).toFixed(2)}${it}`}let st=St(ft),Cn=St(tt-ft),Vt=pn=>`A${ft} ${(ft+pn).toFixed(2)} 0 0 1 `;Te.style.clipPath=`path('M${ft} ${(sn-st).toFixed(2)}${wt}${Vt(Cn)}${(tt-ft).toFixed(1)} ${(sn+rt+Cn).toFixed(2)}${it}${Vt(st)}${ft} ${(sn-st).toFixed(2)}Z')`,Wt=!0}else Wt&&(Te.style.clipPath=$o,Wt=!1);Le.style.translate=`${ve.toFixed(2)}px`,Le.style.opacity=Je,Hn=+Je<.01,nt.style.translate=`${(ve-ae-at).toFixed(2)}px`,nt.style.opacity=Je,Pe.style.opacity=String(+Fn(.5,1,G).toFixed(3));let Rn=+X(fn.x).toFixed(3),Tn=+X(ln.x).toFixed(3),Pn=+X(Jt.x).toFixed(3),cn=+X(An.x).toFixed(3),Xt=`${Rn} ${Tn} ${Pn} ${cn} ${De}`;if(Xt!==rn){if(rn=Xt,W.style.opacity=De?"0":String(+Math.sqrt(Tn).toFixed(3)),Te.style.opacity=Tn>0?String(+(1-Tn).toFixed(3)):"",xt.style.opacity=Tn>0&&!De?String(+(1-Tn).toFixed(3)):"",U.style.opacity=String(+((1-Rn)*(1-cn)).toFixed(3)),pt.style.opacity=String(Rn),Ne.style.opacity=String(+((1-Rn)*cn).toFixed(3)),Ue&&Ke){let ft=Qa(Pn);Ue.setAttribute("d",ft),Ke.setAttribute("d",ft)}else if(ie){let ft=cn>0&&cn<1;ie.style.scale=ft?String(+ht(1,Pl,cn).toFixed(3)):"",ie.style.filter=ft?`blur(${+(Nl*cn).toFixed(2)}px)`:"",Ne.style.scale=ft?String(+ht(Pl,1,cn).toFixed(3)):"",Ne.style.filter=ft?`blur(${+(Nl*(1-cn)).toFixed(2)}px)`:""}}let zt=String(Math.round(K*100));zt!==Qe&&D.setAttribute("aria-valuenow",Qe=zt)},C=()=>{De&&(De=!1,Nt.x=Nt.v=0,delete D.dataset.glassMoving,delete D.dataset.glassTraveling,N.dirty=!0)},M=()=>{De||!Ze||!N.visible||Lt.matches||(u(),De=!0)},p=()=>{vt=!0,Ce="none",D.style.cursor=""},R=(K,G)=>{let ae=vt?ot:0;Ce==="drag"?ae=Ut<0?yt*Ut/(Oe/2-Ut):Math.min(Ut,ot):Ce==="keys"?ae=le*ot:Ce==="hold"&&(xe=G?1:Math.min(1,xe+K/qd),ae=xe*ot,xe>=1&&p());let ye=!1;if(G)fe.x=be.x=ae,fe.v=be.v=Mn.x=Mn.v=0,C();else{let He=Ce==="drag"||Ce==="hold";Ce!=="none"&&(kt=!1);let Je=Ot(fe,ae,He?un.drag:kt?of:un.slide,K);Je||(kt=!1);let mn=De&&(He||Math.abs(fe.x-ae)>Oe*.06),hn=De&&Ot(Nt,mn?1:0,un.press,K);if(De){let Vn=vt&&Ce==="none"&&!z.current.fill&&Nt.x>.5;!mn&&!Vn?delete D.dataset.glassTraveling:"glassMoving"in D.dataset&&(D.dataset.glassTraveling="")}let En=Ot(be,fe.x,Ad,K),Dn=Ot(Mn,He?1:0,Dd,K);ye=Je||hn||En||Dn}vt&&!At&&!kn&&Math.abs(fe.x-ot)<=Oe*.06&&(At=!0,Ie=!0,z.current.run());let Ge=At?1:0,Ye=!1;G?(qt.x=Ge,qt.v=0):Ye=Ot(qt,Ge,rf,K);let se=!1;kn&&qt.x<=Jd&&(kn=vt=!1,se=kt=!0);let at=z.current.state,Fe=at==="success"&&Ce==="none"&&qt.x>nf;Fe&&!nn&&!G&&(tn.v+=ef,Bn.v+=tf,Ze?.light(N,{on:xt,press:!0,brief:!0})),nn=Fe;let de=at==="pending"&&qt.x>Kd?1:0,We=Fe||at!=="success"&&ln.x>.5&&qt.x>Qd?1:0,ve=Fe?1:0,_e=!1;if(G)fn.x=de,ln.x=An.x=We,Jt.x=ve,tn.x=Bn.x=0,fn.v=ln.v=Jt.v=An.v=tn.v=Bn.v=0;else{let He=Ot(fn,de,de?jd:Za,K),Je=Ot(ln,We,Za,K),mn=Ot(Jt,ve,Yd,K),hn=Ot(An,We,Ue?Za:Zd,K),En=Ot(tn,0,un.hoverX,K),Dn=Ot(Bn,0,un.hoverY,K);_e=He||Je||mn||hn||En||Dn}d(),Jn();let et=je&&De&&Nt.x>.05;return ye||Ye||_e||se||et||Ce==="hold"&&!G},L=0,H=0,$=K=>{L=0;let G=H?Math.min((K-H)/1e3,1/30):1/60;H=K,R(G,Lt.matches)?L=requestAnimationFrame($):H=0},Q=()=>{Ze?Ze.wake():L||(L=requestAnimationFrame($))},N={canvas:_,ctx:ue,dirty:!1,visible:!1,step:R,lens:K=>{if(!De||!Ze)return null;K&&(u(),Xn());let G=X(Nt.x,-.12,1.15),ae=X(Nt.x),ye=1-ae,Ge=z.current.state!=="idle"?72:0,Ye=Math.round(Oe*.75+12)+Ya+Ge,se=Math.round(Oe*.3+6)+Ge,at=Math.round(Oe*1.1+8)+Ge,Fe=D.getBoundingClientRect(),de=yt+Pt+Oe/2,We=Ze;return{left:-Ye,top:-se,width:Qt+2*Ye,height:rt+se+at,unit:Oe/Ja,cx:Ye+de,cy:se+rt/2,hx:Oe/2*(1+Al*G)*me,hy:Oe/2*(1+Al*G)*dt,radius:999,bodyX:0,bevel:ht(Ja*.42,62*Wo,ae),shadow:.12*ht(.55,1,ae),shadowSoftness:34*Wo*ht(.6,1,ae),shadowOffset:22*Wo*ht(.5,1,ae),strength:1,color:rr(bt,$t,X(ln.x)),surface:Gt,edgeClear:0,refraction:{paint:ve=>{ve.translate(Ye,se),jn(ve,D,{origin:Fe,skip:_e=>_e===_||_e===ut||_e.dataset.glassSlide==="band",onStale:()=>{N.dirty=!0,We.wake()}}),tr(ve,Fe)},refract:ht(6,37,ae)*Wo*ht(.06,1,ae),magnify:.12*ae,dispersion:.12*ae,blurCenter:ht(.35,4,ye),blurEdge:ht(2.2,4,ye),frost:ye,part:!0},cursorLight:!0,pointerLight:!0,reflection:z.current.mirror?{height:Oe,paint:(ve,_e)=>{Eo(ve,document.body,{left:Fe.left-Ye,top:Fe.top-se,width:Qt+2*Ye,height:rt+se+at},_e,{skip:et=>et===_||et===ut||et.hasAttribute("data-glass-skip"),onStale:()=>{N.dirty=!0,We.wake()}})}}:void 0,screenX:Fe.left+de,screenY:Fe.top+rt/2}},drawn:()=>{!De||"glassMoving"in D.dataset||(D.dataset.glassMoving="",(Ce!=="none"||Nt.x>.05)&&(D.dataset.glassTraveling=""))},lost:()=>{Ze=null,C(),Q()}},ke=()=>!vt&&!z.current.disabled&&z.current.state==="idle",ge=K=>K.clientX-D.getBoundingClientRect().left,oe=K=>{if(Ce!=="drag"||K.pointerId!==Sn)return;Ut=ge(K)-Ln;let G=K.timeStamp;for(F.push({x:Ut,t:G});F.length>2&&G-F[0].t>Go.window;)F.shift();Ut>=ot&&p(),Q()},Xe=K=>{if(Ce!=="drag"||K.pointerId!==Sn)return;Sn=-1,D.style.cursor="";let G=X(Ut,0,ot)/ot,ae=F[0],ye=ae&&K.timeStamp-ae.t>0&&K.timeStamp-ae.t<=Go.window*2?(Ut-ae.x)/(K.timeStamp-ae.t):0;F=[],K.type==="pointerup"&&(G>=z.current.threshold||G>=Go.from&&ye>=Go.speed)?p():Ce="none",Q()},Rt=K=>{if(K.button!==0||Ce==="drag"||!ke())return;let G=ge(K),ae=yt+fe.x;if(!(G<ae-10||G>ae+Oe+10)){Ie=!0,Ce="drag",Sn=K.pointerId,Ln=G-fe.x,Ut=fe.x,F=[{x:fe.x,t:K.timeStamp}];try{D.setPointerCapture(K.pointerId)}catch{}D.style.cursor="grabbing",M(),Q()}},pe=K=>{if(!ke())return;let G=K.key,ae=G==="ArrowRight"||G==="ArrowUp"?.1:G==="ArrowLeft"||G==="ArrowDown"?-.1:G==="PageUp"?.25:G==="PageDown"?-.25:0,ye=G===" "||G==="Enter";!ae&&!ye&&G!=="Home"&&G!=="End"||(K.preventDefault(),!(Ce==="drag"||ye&&K.repeat)&&(Ie=!0,ye?(Ce="hold",xe=X(fe.x/ot)):(le=G==="Home"?0:G==="End"?1:X((Ce==="keys"?le:0)+ae),Ce="keys",le>=.999?p():le<=.001&&(Ce="none")),M(),Q()))},It=()=>{Ce!=="hold"&&Ce!=="keys"||(Ce="none",Q())},_t=K=>{Ce==="hold"&&(K.key===" "||K.key==="Enter")&&It()};re.current={unlock:()=>{vt&&(At=!1,kn=!0,Ce="none",Q())},wake:()=>{Jn(),Q()}},D.addEventListener("pointerdown",Rt),D.addEventListener("pointermove",oe),D.addEventListener("pointerup",Xe),D.addEventListener("pointercancel",Xe),D.addEventListener("keydown",pe),D.addEventListener("keyup",_t),D.addEventListener("blur",It);let Tt=new IntersectionObserver(([K])=>{N.visible=K.isIntersecting,N.visible&&(M(),N.dirty=!0,Q()),Jn()});Tt.observe(D);let Bt=new ResizeObserver(()=>{u(),d(),De&&(N.dirty=!0),Q()});Bt.observe(D),document.fonts?.addEventListener("loadingdone",Xn);let Ve=setInterval(()=>{Ie||!z.current.hint||!ke()||Ce!=="none"||!N.visible||Lt.matches||document.hidden||(fe.v=8*Oe,Q())},Xd);return u(),d(),Ze?.add(N),()=>{Ze?.remove(N),cancelAnimationFrame(L),clearInterval(Ve),Ft.forEach(K=>K.cancel()),ue.clearRect(0,0,_.width,_.height),Tt.disconnect(),Bt.disconnect(),document.fonts?.removeEventListener("loadingdone",Xn),D.removeEventListener("pointerdown",Rt),D.removeEventListener("pointermove",oe),D.removeEventListener("pointerup",Xe),D.removeEventListener("pointercancel",Xe),D.removeEventListener("keydown",pe),D.removeEventListener("keyup",_t),D.removeEventListener("blur",It),D.style.cursor="",delete D.dataset.glassMoving,delete D.dataset.glassTraveling,D.style.removeProperty("--glass-slide-ink"),re.current=null}},[]);let j=I?{"data-glass-in":""}:{},Y=h==="pending"?r??"":h==="success"?o??"":"";Y&&(O.current=Y);let Me="absolute flex items-center justify-center overflow-hidden px-2",V="absolute inset-0 flex items-center justify-center opacity-0";return(0,mt.jsxs)("div",{ref:A,role:"slider",tabIndex:S?-1:0,"aria-label":e,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":h==="idle"?0:100,"aria-valuetext":Y||void 0,"aria-busy":h==="pending","aria-disabled":S||h!=="idle"||void 0,"data-glass-host":"","data-state":h,"data-disabled":S?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${x.host} ${B}`,children:[(0,mt.jsx)($a,{}),(0,mt.jsx)("canvas",{ref:te,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),(0,mt.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[(0,mt.jsx)("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:$o}}),(0,mt.jsx)("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${g}`}),(0,mt.jsx)("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:(0,mt.jsx)("span",{...j,children:O.current},O.current)})]}),(0,mt.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${Me} inset-y-0 right-0 ${x.label} ${y?"text-red-600 dark:text-red-400":""}`,children:P?(0,mt.jsxs)("span",{className:"relative",children:[(0,mt.jsx)("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:ee}),(0,mt.jsx)("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:Vd(ee.length),children:(0,mt.jsx)("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:ee})})]}):ee}),(0,mt.jsx)("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${x.fill} ${g}`,style:{clipPath:$o},children:(0,mt.jsx)("span",{"data-glass-slide":"copy",className:`${Me} top-1 ${x.copy}`,children:ee})}),(0,mt.jsxs)("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${b?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${x.thumb}`,children:[(0,mt.jsx)("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),(0,mt.jsx)("span",{"data-glass-slide":"mark",className:`relative flex ${k?$d:""}`,children:(0,mt.jsx)("span",{"data-glass-slide":"glyph",className:"flex",children:f??(0,mt.jsx)("svg",{...es,strokeWidth:"2.25",children:(0,mt.jsx)("path",{"data-glass-slide":"ink",d:Qa(0)})})})}),(0,mt.jsx)("span",{"data-glass-slide":"spinner",className:V,children:(0,mt.jsx)(cf,{})}),(0,mt.jsx)("span",{"data-glass-slide":"check",className:`${V} text-[color:var(--glass-slide-ink)]`,children:(0,mt.jsx)("svg",{...es,strokeWidth:f?2.5:2.25,children:(0,mt.jsx)("path",{d:Qa(1)})})})]}),(0,mt.jsx)("span",{role:"status",className:"sr-only",children:Y||(y?a??"":"")})]})}var Se=require("react/jsx-runtime");function uf(e){if(e==null)return"\u672A\u77E5\u64CD\u4F5C";let t=e.kind==="shell"?e.command:e.kind==="fileAccess"?e.path:e.kind==="network"?[e.host,e.port].filter(n=>n!==void 0).join(":"):e.target??e.toolName??e.path??"";return String(t??e.kind??"")}function Ho({approval:e}){let[t,n]=(0,Qn.useState)(""),[r,o]=(0,Qn.useState)(""),[a,s]=(0,Qn.useState)(""),i=Array.isArray(e.choices)?e.choices:[],l=i.some(f=>f.acceptsFeedback===!0),c=f=>(n(f.choiceId),o(""),Yt(jt+"/approval",{approvalId:e.approvalId,choiceId:f.choiceId,requirementId:e.requirementId,feedback:f.acceptsFeedback===!0&&a!==""?a:void 0}).catch(m=>o(m instanceof Error?m.message:String(m))).finally(()=>n("")));return(0,Se.jsxs)("div",{className:"mc-card",children:[(0,Se.jsx)("div",{className:"mc-card-title",children:`\u9700\u8981\u4F60\u6279\u51C6\uFF1A${String(e.toolName??"")}`}),(0,Se.jsx)("div",{className:"mc-card-body",children:uf(e.subject)}),l?(0,Se.jsx)("input",{className:"mc-input","aria-label":"\u62D2\u7EDD\u8BF4\u660E\uFF08\u53EF\u9009\uFF09",placeholder:"\u53EF\u9009\uFF1A\u62D2\u7EDD\u65F6\u7ED9 Muse \u7684\u8BF4\u660E",value:a,onChange:f=>s(f.target.value)}):null,(0,Se.jsx)("div",{className:"mc-card-actions",children:i.map(f=>{let m=String(f.decision??"").startsWith("denied");return(0,Se.jsx)(gr,{size:"sm",material:"tinted",className:m?"bg-rose-600 text-white":"bg-blue-600 text-white",disabled:t!=="",onClick:()=>c(f),children:t===f.choiceId?"\u63D0\u4EA4\u4E2D\u2026":String(f.label??f.decision)},f.choiceId)})}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function qo({question:e}){let[t,n]=(0,Qn.useState)(!1),[r,o]=(0,Qn.useState)(""),[a,s]=(0,Qn.useState)({}),i=Array.isArray(e.questions)?e.questions:[],l=(x,h)=>s(w=>({...w,[x]:h})),c=x=>x?.selection?.mode==="multiple"&&(x.options??[]).length>0,f=x=>{let h=x?.selection?.minSelections;return typeof h=="number"&&h>=0?h:1},m=x=>{let h=x?.selection?.maxSelections;return typeof h=="number"&&h>0?h:void 0},g=x=>{let h=a[x.id];return h===void 0?!1:h.kind==="multiple"?h.labels.length>=f(x):h.kind==="text"?h.value.trim()!=="":typeof h.label=="string"&&h.label!==""},b=i.length>0&&i.every(g),k=(x,h)=>{if(t)return;if(!c(x)){l(x.id,{kind:"single",label:h.label});return}let w=a[x.id]?.kind==="multiple"?a[x.id].labels:[],y=w.includes(h.label),v=y?w.filter(Z=>Z!==h.label):[...w,h.label],I=m(x);!y&&I!==void 0&&v.length>I||l(x.id,{kind:"multiple",labels:v})},S=(x,h)=>{let w=a[x.id];return w===void 0?!1:w.kind==="multiple"?w.labels.includes(h.label):w.kind==="single"&&w.label===h.label},B=()=>{if(t||!b)return Promise.resolve();let x=i.map(h=>{let w=a[h.id];return w.kind==="multiple"?{questionId:h.id,selectedLabels:w.labels}:w.kind==="text"?{questionId:h.id,freeText:w.value.trim()}:{questionId:h.id,selectedLabel:w.label}});return n(!0),o(""),Yt(jt+"/answer",{userInputId:e.userInputId,answers:x}).catch(h=>{throw o(h instanceof Error?h.message:String(h)),h}).finally(()=>n(!1))};return(0,Se.jsxs)("div",{className:"mc-card","data-kind":"question",children:[(0,Se.jsx)("div",{className:"mc-card-title",children:i.length>1?`Muse \u5728\u95EE\u4F60\uFF08${i.length} \u4E2A\u95EE\u9898\uFF09`:"Muse \u5728\u95EE\u4F60"}),i.map(x=>{let h=c(x),w=m(x),y=(x.options??[]).length===0?"":h?`\u53EF\u591A\u9009${w===void 0?"":`\uFF08\u6700\u591A ${w} \u9879\uFF09`}`:"\u5355\u9009";return(0,Se.jsxs)("div",{className:"mc-card",children:[(0,Se.jsx)("div",{className:"mc-card-body",children:`${x.header??""} ${x.question??""}`.trim()}),y===""?null:(0,Se.jsx)("div",{className:"mc-who",children:y}),(x.options??[]).length>0?(0,Se.jsx)("div",{className:"mc-card-actions",children:(x.options??[]).map(v=>(0,Se.jsx)(gr,{size:"sm","aria-pressed":S(x,v),...S(x,v)?{material:"tinted",className:"bg-blue-600 text-white"}:{},disabled:t,onClick:()=>k(x,v),children:String(v.label)},v.label))}):(0,Se.jsx)("input",{className:"mc-input","aria-label":x.question??"\u56DE\u7B54",placeholder:"\u8F93\u5165\u56DE\u7B54",value:a[x.id]?.kind==="text"?a[x.id].value:"",onChange:v=>l(x.id,{kind:"text",value:v.target.value}),onKeyDown:v=>{v.key!=="Enter"||v.nativeEvent?.isComposing||(v.preventDefault(),B().catch(()=>{}))}})]},x.id)}),(0,Se.jsxs)("div",{className:"mc-card-actions",children:[(0,Se.jsx)(Ll,{size:"sm",material:"tinted",className:"bg-blue-600 text-white",disabled:t||!b,pendingLabel:"\u63D0\u4EA4\u4E2D",successLabel:"\u5DF2\u63D0\u4EA4",resetAfter:1400,onAction:()=>B(),onActionError:x=>o(x instanceof Error?x.message:String(x)),children:"\u63D0\u4EA4\u56DE\u7B54"}),b||i.length===0?null:(0,Se.jsx)("span",{className:"mc-hint",children:"\u6BCF\u4E2A\u95EE\u9898\u90FD\u9009\u597D\u540E\u518D\u4E00\u8D77\u63D0\u4EA4"})]}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}function df({probe:e}){if(e==null)return null;if(e.phase==="running")return(0,Se.jsx)("div",{className:"mc-warn-body",children:"\u6B63\u5728\u8FD0\u884C muse sandbox windows check\uFF08\u53EA\u8BFB\uFF0C\u6700\u957F 20 \u79D2\uFF09\u2026"});if(e.phase==="error")return(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:e.message});let t=e.exitCode===null||e.exitCode===void 0?"\u547D\u4EE4\u5DF2\u7ED3\u675F\uFF08\u672A\u62A5\u544A\u9000\u51FA\u7801\uFF09":`\u9000\u51FA\u7801 ${e.exitCode}`,n=e.stdout===""&&e.stderr==="";return(0,Se.jsxs)("div",{className:"mc-warn-body",children:[(0,Se.jsx)("div",{className:"mc-probe-meta",children:`${t}${typeof e.durationMs=="number"?` \xB7 ${e.durationMs} ms`:""}`}),e.stdout===""?null:(0,Se.jsx)("pre",{className:"mc-probe-out",children:e.stdout}),e.stderr===""?null:(0,Se.jsx)("pre",{className:"mc-probe-err",children:e.stderr}),n?(0,Se.jsx)("div",{children:"\uFF08\u547D\u4EE4\u6CA1\u6709\u8F93\u51FA\uFF09"}):null]})}var Bl={userNamespacesDenied:"\u7CFB\u7EDF\u7981\u6B62\u4E86\u975E\u7279\u6743\u7528\u6237\u547D\u540D\u7A7A\u95F4\uFF0CLinux \u6C99\u7BB1\u4F9D\u8D56\u5B83\u3002\u8BF7\u8BA9\u7BA1\u7406\u5458\u653E\u5F00\u6B64\u9650\u5236\u540E\u91CD\u542F Muse\u3002",bubblewrapUnavailable:"\u6CA1\u6709\u627E\u5230\u53EF\u7528\u7684 bubblewrap\u3002\u8BF7\u7528\u7CFB\u7EDF\u5305\u7BA1\u7406\u5668\u5B89\u88C5 bubblewrap \u540E\u91CD\u542F Muse\u3002",setupRequired:"\u6C99\u7BB1\u5C1A\u672A\u5B8C\u6210\u521D\u59CB\u5316\u3002\u8BF7\u6309 Muse \u7684\u63D0\u793A\u5B8C\u6210\u8BBE\u7F6E\u540E\u91CD\u542F Muse\u3002"};function Xo(){let e=fr(),[t,n]=(0,Qn.useState)(!1),[r,o]=(0,Qn.useState)(""),[a,s]=(0,Qn.useState)(null),i=e.host,l=async b=>{n(!0),o("");try{return await Yt(jt+"/options",{disableSandbox:b}),{ok:!0}}catch(k){return o(k instanceof Error?k.message:String(k)),{ok:!1,error:k}}finally{n(!1)}},c=()=>{a!==null&&a.phase==="running"||(s({phase:"running"}),Yt(jt+"/sandbox-check",{}).then(b=>s({phase:"done",stdout:String(b?.stdout??""),stderr:String(b?.stderr??""),exitCode:typeof b?.exitCode=="number"?b.exitCode:null,durationMs:typeof b?.durationMs=="number"?b.durationMs:void 0,passed:b?.passed===!0})).catch(b=>s({phase:"error",message:b instanceof Error?b.message:String(b)})))};if(i==null)return null;if(e.disableSandbox===!0)return(0,Se.jsxs)("div",{className:"mc-warn","data-tone":"danger",children:[(0,Se.jsx)("div",{className:"mc-warn-title",children:"\u65E0\u6C99\u7BB1\u6A21\u5F0F\u5DF2\u5F00\u542F"}),(0,Se.jsx)("div",{className:"mc-warn-body",children:"Muse \u7684\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\uFF0C\u4E5F\u4E0D\u4F1A\u9010\u6761\u8BF7\u6C42\u5BA1\u6279\u3002\u53EA\u5728\u4F60\u4FE1\u4EFB\u5F53\u524D\u4EFB\u52A1\u65F6\u4FDD\u6301\u5F00\u542F\u3002"}),(0,Se.jsx)("div",{className:"mc-warn-actions",children:(0,Se.jsx)(gr,{size:"sm",material:"tinted",className:"bg-rose-600 text-white",disabled:t,onClick:()=>l(!1),children:t?"\u5207\u6362\u4E2D\u2026":"\u5173\u95ED\u65E0\u6C99\u7BB1\u6A21\u5F0F"})}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]});if(i.sandbox==="available")return null;let f=i.sandboxReason===null||i.sandboxReason===void 0?"":` (${i.sandboxReason})`,m=a!==null&&a.phase==="running",g=String(i.platformFamily??"").includes("win");return(0,Se.jsxs)("div",{className:"mc-warn",children:[(0,Se.jsx)("div",{className:"mc-warn-title",children:"Muse \u65E0\u6CD5\u5728\u672C\u673A\u542F\u7528\u6C99\u7BB1"}),(0,Se.jsx)("div",{className:"mc-warn-body",children:`sandboxAvailability = ${String(i.sandbox??"unavailable")}${f}\uFF1AMuse \u7684 shell \u5DE5\u5177\u4F1A\u76F4\u63A5\u5931\u8D25\u3002`}),Bl[i.sandboxReason]?(0,Se.jsx)("div",{className:"mc-warn-body",children:Bl[i.sandboxReason]}):null,(0,Se.jsxs)("div",{className:"mc-warn-body",children:["\u300C\u68C0\u6D4B\u6C99\u7BB1\u300D\u4F1A\u8FD0\u884C\u53EA\u8BFB\u7684 ",(0,Se.jsx)("code",{children:"muse sandbox windows check"})," \u5E76\u539F\u6837\u663E\u793A\u8F93\u51FA",g?(0,Se.jsxs)(Se.Fragment,{children:["\uFF1B\u4FEE\u590D\u5B89\u88C5\u4EA7\u7269\u8BF7\u8FD0\u884C ",(0,Se.jsx)("code",{children:"muse sandbox windows setup"}),"\u3002"]}):(0,Se.jsx)(Se.Fragment,{children:"\uFF08Windows \u6C99\u7BB1\u68C0\u67E5\u547D\u4EE4\uFF0C\u975E Windows \u5E73\u53F0\u4F1A\u5982\u5B9E\u62A5\u544A\u4E0D\u9700\u8981 Windows\uFF09\u3002"})]}),(0,Se.jsx)("div",{className:"mc-warn-body",children:"\u6CE8\u610F\uFF1Acheck \u6821\u9A8C\u7684\u662F\u5B89\u88C5\u4EA7\u7269\uFF08backend / runner_trusted / sandbox_users_ready / wfp_ready \u7B49\uFF09\uFF1B serve \u5728 initialize \u65F6\u4F1A\u6309\u8FD0\u884C\u65F6\u5224\u5B9A\u53E6\u7B97\u4E00\u6B21 sandboxAvailability\uFF0C\u4E8C\u8005\u53EF\u80FD\u4E0D\u4E00\u81F4\u2014\u2014check \u5168\u7EFF\u4E5F\u4E0D\u7B49\u4E8E serve \u53EF\u7528\u3002"}),(0,Se.jsx)(df,{probe:a}),(0,Se.jsx)("div",{className:"mc-warn-actions",children:(0,Se.jsx)(gr,{size:"sm",disabled:m,onClick:()=>c(),children:m?"\u68C0\u6D4B\u4E2D\u2026":"\u68C0\u6D4B\u6C99\u7BB1"})}),(0,Se.jsx)("div",{className:"mc-warn-body",children:"\u5F00\u542F\u540E\u6CA1\u6709\u6C99\u7BB1\uFF0C\u547D\u4EE4\u4F1A\u76F4\u63A5\u6267\u884C\u4E14\u4E0D\u9010\u6761\u5BA1\u6279\u3002\u4E0B\u9762\u6ED1\u52A8\u786E\u8BA4\u624D\u4F1A\u5F00\u542F\uFF1A"}),(0,Se.jsx)(Uo,{size:"sm",pendingLabel:"\u5F00\u542F\u4E2D",successLabel:"\u5DF2\u5F00\u542F",errorLabel:"\u5F00\u542F\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>l(!0).then(b=>{if(!b.ok)throw b.error}),onConfirmError:b=>o(b instanceof Error?b.message:String(b)),children:"\u6ED1\u52A8\u5F00\u542F\u65E0\u6C99\u7BB1\u6A21\u5F0F\uFF08\u5371\u9669\uFF09"}),r===""?null:(0,Se.jsx)("div",{className:"mc-error",role:"alert",children:r})]})}var mr=require("react");var zl=require("react"),an=require("react/jsx-runtime"),ff={history:"M3 4v5h5M3.5 9A9 9 0 1 1 3 15m9-8v5l3.5 2",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",pin:"m15 3 6 6-3 1-4 5 1 3-9-9 3 1 5-4 1-3ZM10 14l-7 7",edit:"M14 5l5 5m-2-8 5 5-13 13-6 1 1-6L17 2Z",trash:"M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7",download:"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",save:"M5 3h11l4 4v14H4V3h1ZM8 3v6h8V3M8 21v-8h8v8",conversation:"M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-6 4V5a1 1 0 0 1 1-1ZM8 9h8m-8 4h5",settings:"M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",folder:"M3 7V5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18",model:"m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5L3 7m9 5v10M7.5 4.5l9 5",mode:"M12 2 3.5 5.5V11c0 5 4.7 9 8.5 11 3.8-2 8.5-6 8.5-11V5.5ZM8.5 12l2.5 2.5 5-5",effort:"m14 2-11 12h8l-1 8 11-12h-8Z",key:"M15.5 15a6.5 6.5 0 1 0-6.2-4.5L2 18v4h4v-3h3v-3l1.9-1.9A6.5 6.5 0 0 0 15.5 15ZM17 7.5h.1",budget:"M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v3m4 4h-5a2 2 0 0 0 0 5h5",down:"m6 9 6 6 6-6",up:"M12 20V4m-7 7 7-7 7 7",back:"M20 12H4m7-7-7 7 7 7",insert:"M18 18 6 6m0 10V6h10",copy:"M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1",check:"m4 12 5 5L20 6",close:"M6 6l12 12M6 18 18 6",diff:"M4 4h16v16H4zM8 9h8m-4-2v4m-4 4h8",search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",test:"M8 3h8m-6 0v7L4 19q-1 2 1 2h14q2 0 1-2l-6-9V3M8 14h8",stop:"M5 5h14v14H5z",jump:"M12 4v16m-6-6 6 6 6-6",terminal:"m4 5 7 7-7 7m9-1h7"};function qe({name:e,size:t=16}){return(0,an.jsx)("svg",{"aria-hidden":!0,width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:(0,an.jsx)("path",{d:ff[e]})})}function Vo(){return(0,an.jsx)("span",{"aria-hidden":!0,className:"mc-mark",children:(0,an.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",width:"100%",height:"100%",children:[(0,an.jsx)("path",{d:"M5 18V6l7 7 7-7v12",stroke:"white",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round"}),(0,an.jsx)("circle",{cx:"19",cy:"18",r:"1.7",fill:"white"})]})})}function Dl(){let e=(0,zl.useId)();return(0,an.jsxs)("svg",{"aria-hidden":!0,className:"mc-wave",viewBox:"0 0 320 96",fill:"none",children:[(0,an.jsx)("defs",{children:(0,an.jsxs)("linearGradient",{id:e,children:[(0,an.jsx)("stop",{stopColor:"#5266ff",stopOpacity:"0"}),(0,an.jsx)("stop",{offset:".32",stopColor:"#756aff"}),(0,an.jsx)("stop",{offset:".55",stopColor:"#3489ff"}),(0,an.jsx)("stop",{offset:".73",stopColor:"#0ebacb"}),(0,an.jsx)("stop",{offset:"1",stopColor:"#0ebacb",stopOpacity:"0"})]})}),(0,an.jsx)("g",{stroke:"url(#"+e+")",strokeWidth:".9",children:Array.from({length:26},(t,n)=>{let r=n/25;return(0,an.jsx)("path",{opacity:.38+.42*r,d:["M 0 49 C 50 49",58+r*19,69-12*r,98+r*14,28+42*r,"S",142+r*16,53-94*r,173+r*15,58-20*r,"S",230+r*10,23+65*r,254+r*12,40+11*r,"Q 288 46 320 47"].join(" ")},n)})})]})}var $e=require("react/jsx-runtime"),mf=[5,10,25,50,100];function hf(e){switch(e){case"config":return"\u63D2\u4EF6\u914D\u7F6E\uFF08cordis.patch.yml\uFF09";case"panel":return"\u9762\u677F\u91CC\u4FDD\u5B58\u7684\u503C";case"ledger":return"\u672C\u5730\u8D26\u672C";case"default":return"\u9ED8\u8BA4\u503C $10";default:return"\u672C\u5730\u8D26\u672C"}}function Ko({budget:e,desktop:t=!1}){let[n,r]=(0,mr.useState)(t),[o,a]=(0,mr.useState)(t),[s,i]=(0,mr.useState)(""),[l,c]=(0,mr.useState)(""),[f,m]=(0,mr.useState)(""),g=Number(e?.capUsd??0);if((0,mr.useEffect)(()=>{i(String(g))},[g]),e==null)return null;let b=e.locked===!0,k=Number(e.capUsd??0),S=Number(e.spentUsd??0),B=Number(e.remainingUsd??0),x=Number(e.reservedUsd??0),h=k>0?Math.max(0,Math.min(1,S/k)):0,w=b?"danger":e.status==="near"?"warn":"ok",y=n||b,v=o||b,I=async(O,T)=>{if(l!=="")return{ok:!0,skipped:!0};c(O),m("");try{let q=await Yt(jt+"/budget",T);return q?.budget!==void 0&&ct.patch({budget:q.budget}),{ok:!0}}catch(q){return m(q instanceof Error?q.message:String(q)),{ok:!1,error:q}}finally{c("")}},Z=O=>I("set-cap",{action:"set-cap",capUsd:O}),A=()=>{let O=Number(s);return!Number.isFinite(O)||O<=0||O>1e5?(m("\u4E0A\u9650\u5FC5\u987B\u662F 0 \u5230 100000 \u4E4B\u95F4\u7684\u6570\u5B57"),Promise.resolve({ok:!1})):Z(O)},te=Math.max(100,Math.ceil(k)||100),re=Math.max(1,Math.min(te,Math.round(Number(s)||k||10))),ce=(0,$e.jsxs)($e.Fragment,{children:[(0,$e.jsx)(qe,{name:"budget",size:16}),(0,$e.jsx)("span",{className:"mc-budget-title",children:"\u82B1\u8D39 "+_n(S)+" / "+_n(k)}),(0,$e.jsx)("span",{className:"mc-budget-track","aria-hidden":!0,children:(0,$e.jsx)("span",{className:"mc-budget-fill",style:{width:h*100+"%"}})}),(0,$e.jsx)("span",{className:"mc-budget-remain",children:"\u5269\u4F59 "+_n(B)}),!b&&(0,$e.jsx)(qe,{name:"down",size:14})]});return(0,$e.jsxs)("section",{"aria-label":"\u82B1\u8D39\u62A4\u680F",className:"mc-budget","data-tone":w,"data-open":v,children:[b?(0,$e.jsx)("div",{className:"mc-budget-head",children:ce}):(0,$e.jsx)("button",{type:"button",className:"mc-btn mc-budget-head","data-fold":"\u82B1\u8D39","aria-expanded":v,"aria-controls":v?"mc-fold-budget":void 0,onClick:()=>a(!o),children:ce}),v?(0,$e.jsxs)("div",{id:"mc-fold-budget",className:"mc-fold-body",children:[(0,$e.jsxs)("div",{className:"mc-budget-sub",children:[(0,$e.jsxs)("span",{children:["\u5B89\u5168\u9884\u7559 ",(0,$e.jsx)("strong",{children:_n(x)})]}),(0,$e.jsxs)("span",{children:[e.calls??0," \u6B21\u8C03\u7528"]}),e.agentUsd>0&&(0,$e.jsxs)("span",{children:["\u542B\u5B50\u4EE3\u7406\u7EA6 ",_n(e.agentUsd)]}),(0,$e.jsxs)("span",{children:["\u4E0A\u9650\u6765\u81EA",hf(e.capSource)]})]}),b&&(0,$e.jsxs)("div",{className:"mc-warn-body",role:"alert",children:[e.lockedReason??"\u5DF2\u8FBE\u5230\u82B1\u8D39\u4E0A\u9650\u3002",e.lockedCode!=="ledger-corrupt"&&" \u8BF7\u5C06\u4E0A\u9650\u8C03\u81F3\u8DB3\u4EE5\u8986\u76D6\u5DF2\u82B1\u8D39\u548C\u5B89\u5168\u9884\u7559\u7684\u91D1\u989D\uFF0C\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002"]}),y?(0,$e.jsxs)($e.Fragment,{children:[e.capSource==="config"?(0,$e.jsx)("div",{className:"mc-hint",children:"\u91CD\u542F\u65F6\u4F1A\u6062\u590D\u914D\u7F6E\u4E2D\u7684 capUsd\u3002\u8981\u6C38\u4E45\u8C03\u6574\uFF0C\u8BF7\u5728 cordis.patch.yml \u91CC\u6539\u4E0A\u9650\u3002"}):null,(0,$e.jsxs)("div",{className:"mc-presets",children:[(0,$e.jsx)("span",{className:"mc-hint",children:"\u4E0A\u9650"}),mf.map(O=>(0,$e.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":k===O,disabled:l!=="",onClick:()=>Z(O),children:`$${O}`},O))]}),(0,$e.jsx)("div",{className:"mc-hint",children:"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09"}),(0,$e.jsxs)("div",{className:"mc-cap-row",children:[(0,$e.jsx)("input",{type:"range",className:"mc-range","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09\u6ED1\u6746",min:1,max:te,step:1,value:re,disabled:l!=="",onChange:O=>i(O.target.value)}),(0,$e.jsx)("div",{className:"mc-cap-input",children:(0,$e.jsx)("input",{className:"mc-input",type:"number",step:"0.01",min:"0.01","aria-label":"\u82B1\u8D39\u4E0A\u9650\uFF08\u7F8E\u5143\uFF09",value:s,disabled:l!=="",onChange:O=>i(O.target.value)})})]}),(0,$e.jsxs)("div",{className:"mc-budget-actions",children:[(0,$e.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:l!=="",onClick:()=>A(),children:l==="set-cap"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u4E0A\u9650"}),(0,$e.jsx)(Uo,{size:"sm",disabled:l!=="",pendingLabel:"\u91CD\u7F6E\u4E2D",successLabel:"\u5DF2\u91CD\u7F6E",errorLabel:"\u91CD\u7F6E\u5931\u8D25\uFF0C\u6ED1\u52A8\u91CD\u8BD5",fillClassName:"bg-rose-600 text-white",onConfirm:()=>I("reset",{action:"reset",confirm:!0}).then(O=>{if(!O.ok)throw O.error}),onConfirmError:O=>m(O instanceof Error?O.message:String(O)),children:"\u6ED1\u52A8\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55"})]})]}):(0,$e.jsxs)("div",{className:"mc-budget-hint",children:[(0,$e.jsx)("span",{children:`\u4E0A\u9650 ${_n(k)}\uFF0C\u53EF\u968F\u65F6\u8C03\u6574`}),(0,$e.jsx)("button",{type:"button",className:"mc-btn",disabled:l!=="",onClick:()=>r(!0),children:"\u8C03\u6574\u4E0A\u9650"})]}),(0,$e.jsx)("div",{className:"mc-hint",children:t?"\u82B1\u8D39\u5728\u6B64\u684C\u9762\u5E94\u7528\u5185\u7D2F\u8BA1\u3002\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u5F53\u524D\u4F1A\u8BDD\uFF0C\u4E0D\u5F71\u54CD\u5355\u72EC\u542F\u52A8\u7684\u5176\u4ED6 Muse \u8FDB\u7A0B\u3002":"\u8FBE\u5230\u4E0A\u9650\u65F6\u4F1A\u505C\u6B62\u6B64\u63D2\u4EF6\u7684 Muse \u4F1A\u8BDD\u3002\u7EC8\u7AEF\u91CC\u5355\u72EC\u542F\u52A8\u7684 Muse \u4E0D\u53D7\u5F71\u54CD\u3002"})]}):null,f===""?null:(0,$e.jsx)("div",{className:"mc-error",role:"alert",children:f})]})}var xn=require("react");var we=require("react/jsx-runtime"),Il=[{value:"",short:"\u9ED8\u8BA4"},{value:"none",short:"\u65E0"},{value:"minimal",short:"\u6781\u7B80"},{value:"low",short:"\u4F4E"},{value:"medium",short:"\u4E2D"},{value:"high",short:"\u9AD8"},{value:"xhigh",short:"\u8D85\u9AD8"},{value:"max",short:"\u6700\u5927"},{value:"ultra",short:"\u62C9\u6EE1"}],jo=[{value:"onRequest",label:"\u6309\u9700\u5BA1\u6279\uFF08\u9ED8\u8BA4\uFF09",short:"\u6309\u9700\u5BA1\u6279"},{value:"promptUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u8BE2\u95EE",short:"\u672A\u5339\u914D\u8BE2\u95EE"},{value:"allowAll",label:"\u5168\u90E8\u5141\u8BB8\uFF08\u4E0D\u8BE2\u95EE\uFF09",short:"\u5168\u90E8\u5141\u8BB8"},{value:"denyUnmatched",label:"\u672A\u5339\u914D\u89C4\u5219\u65F6\u62D2\u7EDD",short:"\u672A\u5339\u914D\u62D2\u7EDD"}];function no({id:e,title:t,summary:n,open:r,onToggle:o,children:a}){let s=e.slice(8);return(0,we.jsxs)("section",{className:"mc-fold","data-open":r,children:[(0,we.jsxs)("button",{type:"button",className:"mc-btn mc-fold-head","data-fold":t,"aria-expanded":r,"aria-controls":r?e:void 0,onClick:o,children:[(0,we.jsx)(qe,{name:s==="workspace"?"folder":s,size:18}),(0,we.jsx)("span",{className:"mc-fold-title",children:t}),(0,we.jsx)("span",{className:"mc-fold-summary",title:n,children:n||"\u9ED8\u8BA4"}),(0,we.jsx)(qe,{name:"down",size:15})]}),r&&(0,we.jsx)("div",{className:"mc-fold-body",id:e,children:a})]})}function Yo({sessionId:e,initial:t,desktop:n}){let r=fr(),[o,a]=(0,xn.useState)(""),[s,i]=(0,xn.useState)(""),[l,c]=(0,xn.useState)(null),[f,m]=(0,xn.useState)(""),[g,b]=(0,xn.useState)(!1),[k,S]=(0,xn.useState)(t),[B,x]=(0,xn.useState)(r.session?.workspaceRoot??r.workspacePref??""),[h,w]=(0,xn.useState)(!1),y=U=>{S(k===U?"":U),a(""),U==="workspace"&&x(P??""),(U!=="key"||k==="key")&&m("")},[v,I]=(0,xn.useState)(!1),[Z,A]=(0,xn.useState)(""),te=(0,xn.useRef)(null);(0,xn.useEffect)(()=>{document.activeElement===document.body&&te.current&&te.current.querySelector('[aria-expanded="true"]')?.focus({preventScroll:!0})},[h,v,g]),(0,xn.useEffect)(()=>{let U=!0;return Qi(jt+"/auth").then(ie=>{U&&ie?.ok===!0&&c({envKeyPresent:ie.status?.envKeyPresent===!0,stored:ie.status?.stored===!0})}).catch(()=>{}),()=>{U=!1}},[]);let re=r.budget,ce=Array.isArray(re?.models)?re.models:[],O=r.session?.modelId??null,T=r.modelIdPref??null,q=r.session?.approvalMode,ee=r.status==="running",P=r.session?.workspaceRoot??r.workspacePref??null,z=r.workspacePinned??null,j=ee||r.status==="starting"||r.approvals.length>0||r.questions.length>0,Y=q!=null,Me=O??T??ce.find(U=>U.isDefault)?.modelId??ce[0]?.modelId??"",V=ce.map(U=>({value:U.modelId,label:String(U.modelId)}));Me!==""&&!V.some(U=>U.value===Me)&&V.push({value:Me,label:`${Me}\uFF08\u5F53\u524D\uFF09`});let D=ce.find(U=>U.modelId===Me),_=async U=>{if(!(v||j)){I(!0),A("");try{let ie=await Yt(jt+"/workspace",{path:U,sessionId:e});ie.snapshot!==void 0&&(ct.patch(ie.snapshot),x(ie.snapshot.workspacePref??""))}catch(ie){A(ie instanceof Error?ie.message:String(ie))}finally{I(!1)}}},ue=r.effort??r.session?.reasoningEffort??r.effortPref??"",he=async(U,ie)=>{if(!h){w(!0),a("");try{let pt=await Yt(jt+"/"+U,ie);pt?.snapshot&&ct.patch(pt.snapshot),U==="model"&&i("")}catch(pt){a(pt instanceof Error?pt.message:String(pt))}finally{w(!1)}}},E=U=>{U&&U!==Me&&!ee&&he("model",{modelId:U})},Te=U=>{U!==q&&he("mode",{mode:U})},Le=U=>{U!==ue&&he("effort",{effort:U})},Ae=()=>E(s.trim()),nt=()=>{let U=f.trim();U===""||g||(b(!0),a(""),Yt(jt+"/auth",{action:"set",apiKey:U}).then(ie=>{m(""),ie?.status!==void 0&&c({envKeyPresent:ie.status.envKeyPresent===!0,stored:ie.status.stored===!0})}).catch(ie=>a(ie instanceof Error?ie.message:String(ie))).finally(()=>b(!1)))},Pe=()=>{g||(b(!0),a(""),Yt(jt+"/auth",{action:"clear"}).then(U=>{U?.status!==void 0&&c({envKeyPresent:U.status.envKeyPresent===!0,stored:U.status.stored===!0})}).catch(U=>a(U instanceof Error?U.message:String(U))).finally(()=>b(!1)))},ut=jo.find(U=>U.value===q)?.short??"",xt=Il.find(U=>U.value===ue)?.short??ue,W=l===null?"\u72B6\u6001\u672A\u77E5\u2026":l.envKeyPresent?"\u73AF\u5883\u53D8\u91CF\u5DF2\u8BBE\u7F6E":l.stored?"\u5DF2\u4FDD\u5B58":"\u672A\u4FDD\u5B58";return(0,we.jsxs)("div",{className:"mc-mode",ref:te,children:[(0,we.jsx)("div",{className:"mc-section-title",children:"\u5DE5\u4F5C\u73AF\u5883"}),(0,we.jsxs)("div",{className:"mc-mode-inner",children:[(0,we.jsx)(no,{id:"mc-fold-workspace",title:"\u5DE5\u4F5C\u533A",summary:n?n.workspace||"\u5C1A\u672A\u9009\u62E9":z===null?"\u8DDF\u968F DSH":P,open:k==="workspace",onToggle:()=>y("workspace"),children:n?(0,we.jsxs)(we.Fragment,{children:[n.workspace&&(0,we.jsx)("div",{className:"mc-mode-hint",children:n.workspace}),(0,we.jsx)("div",{className:"mc-opt-row",children:(0,we.jsxs)("button",{type:"button",className:"mc-btn","data-desktop":"settings-folder",disabled:!n.canChoose,onClick:n.chooseFolder,children:[(0,we.jsx)(qe,{name:"folder"}),n.workspace?"\u5207\u6362\u9879\u76EE":"\u9009\u62E9\u9879\u76EE\u6587\u4EF6\u5939"]})}),(0,we.jsx)("div",{className:"mc-mode-hint",children:j?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u53EA\u9009\u62E9\u4F60\u4FE1\u4EFB\u7684\u672C\u5730\u76EE\u5F55\u3002\u5207\u6362\u9879\u76EE\u4F1A\u6E05\u7A7A\u5F53\u524D\u4F1A\u8BDD\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"})]}):(0,we.jsxs)("form",{className:"mc-fold-body",onSubmit:U=>{U.preventDefault();let ie=B.trim();ie!==""&&ie!==z&&_(ie)},children:[(0,we.jsx)("input",{className:"mc-input","aria-label":"\u5DE5\u4F5C\u533A\u8DEF\u5F84",placeholder:"\u8F93\u5165\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84",spellCheck:!1,value:B,disabled:v||j,onChange:U=>x(U.target.value)}),(0,we.jsxs)("div",{className:"mc-opt-row",children:[(0,we.jsx)("button",{type:"submit",className:"mc-btn mc-primary",disabled:v||j||B.trim()===""||B.trim()===z,children:v?"\u5E94\u7528\u4E2D\u2026":"\u4F7F\u7528\u6B64\u76EE\u5F55"}),z===null?null:(0,we.jsx)("button",{type:"button",className:"mc-btn",disabled:v||j,onClick:()=>_(null),children:"\u6062\u590D\u8DDF\u968F DSH"})]}),(0,we.jsx)("div",{className:"mc-mode-hint",children:j?"\u8BF7\u7B49\u5F53\u524D\u56DE\u5408\u7ED3\u675F\uFF0C\u5E76\u5904\u7406\u5B8C\u5F85\u5BA1\u6279\u6216\u5F85\u56DE\u7B54\u7684\u4E8B\u9879\u3002":"\u66F4\u6362\u76EE\u5F55\u4F1A\u65B0\u5EFA Muse \u4F1A\u8BDD\uFF0C\u9762\u677F\u5386\u53F2\u4F1A\u6E05\u7A7A\uFF0C\u82B1\u8D39\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002"}),Z===""?null:(0,we.jsx)("div",{className:"mc-error",role:"alert",children:Z})]})}),(0,we.jsxs)(no,{id:"mc-fold-model",title:"\u6A21\u578B",summary:Me,open:k==="model",onToggle:()=>y("model"),children:[(0,we.jsx)("div",{className:"mc-mode-hint",children:ee?"\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u53EF\u4EE5\u5207\u6362\u6A21\u578B\u3002":"\u6BCF\u6B21\u8C03\u7528\u7684\u6700\u9AD8\u9884\u7559\u91D1\u989D"}),(0,we.jsx)("div",{className:"mc-opt-row mc-models",children:V.map(U=>{let ie=ce.find(Ne=>Ne.modelId===U.value),pt=U.value===Me;return(0,we.jsxs)("button",{type:"button",className:"mc-btn","aria-pressed":pt,"aria-description":ie?"\u6700\u574F\u5355\u6B21\u9884\u7559 "+_n(ie.worstUsd):void 0,title:ie===void 0?U.label:`${U.label} \xB7 \u6700\u574F\u5355\u6B21\u9884\u7559 ${_n(ie.worstUsd)}${ie.priced===!1?" \xB7 \u65E0\u76EE\u5F55\u4EF7\u683C\uFF08\u6309\u6700\u8D35\u9884\u7559\uFF09":""}`,disabled:ee||h,onClick:()=>E(U.value),children:[(0,we.jsx)("span",{children:U.label}),ie&&(0,we.jsxs)("span",{className:"mc-price","aria-hidden":!0,children:[ie.priced===!1?"\u4F30\u7B97 ":"",_n(ie.worstUsd)]}),pt&&(0,we.jsx)(qe,{name:"check",size:16})]},U.value)})}),(0,we.jsxs)("div",{className:"mc-custom-row",children:[(0,we.jsx)("input",{className:"mc-input",placeholder:"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D\uFF0C\u5982 muse-ember-1.1","aria-label":"\u81EA\u5B9A\u4E49\u6A21\u578B\u540D",value:s,disabled:ee||h,onChange:U=>i(U.target.value),onKeyDown:U=>{U.key!=="Enter"||U.nativeEvent?.isComposing||(U.preventDefault(),Ae())}}),(0,we.jsx)("button",{type:"button",className:"mc-btn",disabled:ee||h||s.trim()==="",onClick:()=>Ae(),children:"\u4F7F\u7528\u81EA\u5B9A\u4E49"})]}),(0,we.jsx)("div",{className:"mc-mode-hint",children:"\u4E0B\u4E00\u8F6E\u4F7F\u7528\u65B0\u6A21\u578B\u3002\u65E7\u7248 Muse \u53EF\u80FD\u4F1A\u91CD\u542F\u4F1A\u8BDD\u3002\u672A\u6807\u4EF7\u7684\u6A21\u578B\u6309\u76EE\u5F55\u6700\u9AD8\u4EF7\u4F30\u7B97\u3002"})]}),Y?(0,we.jsx)(no,{id:"mc-fold-mode",title:"\u5BA1\u6279\u6A21\u5F0F",summary:ut,open:k==="mode",onToggle:()=>y("mode"),children:(0,we.jsx)("div",{className:"mc-opt-row",children:jo.map(U=>{let ie=U.value===q;return(0,we.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":ie,title:U.label,disabled:h,onClick:()=>Te(U.value),children:U.short},U.value)})})}):null,(0,we.jsx)(no,{id:"mc-fold-effort",title:"\u63A8\u7406\u6863\u4F4D",summary:xt,open:k==="effort",onToggle:()=>y("effort"),children:(0,we.jsx)("div",{className:"mc-opt-row",children:Il.map(U=>{let ie=U.value===ue;return(0,we.jsx)("button",{type:"button",className:"mc-btn","aria-pressed":ie,title:U.value||"\u7531 Muse \u51B3\u5B9A",disabled:h,onClick:()=>Le(U.value),children:U.short},U.value)})})})]}),D&&(0,we.jsx)("div",{className:"mc-mode-hint mc-reserve",children:"\u5F53\u524D\u6A21\u578B\u6700\u574F\u5355\u6B21\u9884\u7559 "+_n(D.worstUsd)}),(0,we.jsx)("div",{className:"mc-section-title",children:"\u8D26\u6237"}),(0,we.jsx)("div",{className:"mc-mode-inner",children:(0,we.jsxs)(no,{id:"mc-fold-key",title:"Meta API \u5BC6\u94A5",summary:W,open:k==="key",onToggle:()=>y("key"),children:[(0,we.jsx)("div",{className:"mc-mode-hint",children:l===null?"\u5BC6\u94A5\u72B6\u6001\u672A\u77E5\u2026":l.envKeyPresent?"\u73AF\u5883\u53D8\u91CF META_API_KEY \u5DF2\u8BBE\u7F6E\uFF08\u4F18\u5148\u4E8E\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF09\u3002":l.stored?"\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF08muse auth\uFF09\u3002":"\u4F7F\u7528\u5DF2\u767B\u5F55\u7684 Muse \u8D26\u53F7\uFF0C\u6216\u5728\u8FD9\u91CC\u7C98\u8D34 API \u5BC6\u94A5\u3002"}),(0,we.jsxs)("div",{className:"mc-custom-row",children:[(0,we.jsx)("input",{className:"mc-input",type:"password",placeholder:"\u7C98\u8D34 Meta API \u5BC6\u94A5","aria-label":"Meta API \u5BC6\u94A5",autoComplete:"off",value:f,disabled:g,onChange:U=>m(U.target.value),onKeyDown:U=>{U.key!=="Enter"||U.nativeEvent?.isComposing||(U.preventDefault(),nt())}}),(0,we.jsx)("button",{type:"button",className:"mc-btn mc-primary",disabled:g||f.trim()==="",onClick:()=>nt(),children:g?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5BC6\u94A5"}),l!==null&&l.stored===!0?(0,we.jsx)("button",{type:"button",className:"mc-btn mc-stop",disabled:g,onClick:()=>Pe(),children:"\u6E05\u9664"}):null]}),(0,we.jsx)("div",{className:"mc-mode-hint",children:"\u5BC6\u94A5\u901A\u8FC7\u672C\u673A\u6807\u51C6\u8F93\u5165\u4EA4\u7ED9 muse auth\u3002\u4FDD\u5B58\u540E\uFF0C\u4E0B\u6B21\u542F\u52A8\u4F1A\u8BDD\u65F6\u751F\u6548\u3002"})]})}),r.session?.sessionId&&(0,we.jsxs)("div",{className:"mc-mode-hint mc-reserve",title:r.session.sessionId,children:["\u4F1A\u8BDD ",String(r.session.sessionId).slice(0,8)]}),o&&(0,we.jsx)("div",{className:"mc-error",role:"alert",children:o})]})}var Dt=require("react");var hr=require("react");var ze=require("react/jsx-runtime"),pf=[{icon:"search",label:"\u4E86\u89E3\u9879\u76EE\u7ED3\u6784",prompt:"\u8BF7\u9605\u8BFB\u9879\u76EE\u76EE\u5F55\u548C README\uFF0C\u8BF4\u660E\u4E3B\u8981\u6A21\u5757\u3001\u7A0B\u5E8F\u5165\u53E3\u548C\u672C\u5730\u542F\u52A8\u6B65\u9AA4\u3002"},{icon:"diff",label:"\u5BA1\u67E5\u5F53\u524D\u6539\u52A8",prompt:"\u8BF7\u5BA1\u67E5\u5F53\u524D\u5DE5\u4F5C\u533A\u7684\u4EE3\u7801\u6539\u52A8\uFF0C\u4F18\u5148\u6307\u51FA\u53EF\u80FD\u5F15\u5165\u7684\u9519\u8BEF\uFF0C\u6807\u660E\u6587\u4EF6\u548C\u884C\u53F7\u3002"},{icon:"test",label:"\u8865\u5145\u5355\u5143\u6D4B\u8BD5",prompt:"\u8BF7\u68C0\u67E5\u73B0\u6709\u6D4B\u8BD5\uFF0C\u627E\u51FA\u8FD8\u6CA1\u8986\u76D6\u7684\u8FB9\u754C\u60C5\u51B5\uFF0C\u5E76\u4E3A\u5B83\u4EEC\u8865\u5145\u5355\u5143\u6D4B\u8BD5\u3002"}];function _l({onChoose:e}){return(0,ze.jsxs)("div",{className:"mc-empty",children:[(0,ze.jsx)(Dl,{}),(0,ze.jsx)("h2",{children:"\u60F3\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F"}),(0,ze.jsx)("p",{children:"\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\uFF0C\u6216\u5728\u4E0B\u65B9\u8F93\u5165\u4F60\u7684\u60F3\u6CD5\u3002"}),(0,ze.jsx)("div",{className:"mc-suggestions",children:pf.map(({icon:t,label:n,prompt:r})=>(0,ze.jsxs)("button",{type:"button",className:"mc-btn",onClick:()=>e(r),title:r,children:[(0,ze.jsx)(qe,{name:t,size:17}),n,(0,ze.jsx)(qe,{name:"insert",size:15})]},t))})]})}function Zo({text:e,label:t}){let[n,r]=(0,hr.useState)(""),o=(0,hr.useRef)(void 0);(0,hr.useEffect)(()=>()=>clearTimeout(o.current),[]);async function a(){try{await navigator.clipboard.writeText(e),r("\u5DF2\u590D\u5236")}catch{r("\u8BF7\u624B\u52A8\u590D\u5236")}clearTimeout(o.current),o.current=setTimeout(()=>r(""),2100)}return(0,ze.jsxs)("button",{type:"button",className:"mc-btn mc-copy",title:t,"aria-label":t,onClick:a,children:[(0,ze.jsx)(qe,{name:n==="\u5DF2\u590D\u5236"?"check":"copy",size:14}),(0,ze.jsx)("span",{role:"status",children:n})]})}function gf({text:e}){return(0,ze.jsx)("div",{className:"mc-bubble",children:e.split("```").map((t,n)=>{if(n%2===0){let a=(n?t.replace(/^(?:\r?\n){1,2}/,""):t).replace(/(?:\r?\n){1,2}$/,"");return(0,ze.jsx)("span",{children:a.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g).map((s,i)=>i%2===0?s:s.startsWith("`")?(0,ze.jsx)("code",{children:s.slice(1,-1)},i):(0,ze.jsx)("strong",{children:s.slice(2,-2)},i))},n)}let r=t.match(/^([\w+#.-]*)[ \t]*\r?\n/),o=t.slice(r?.[0].length??0).replace(/\r?\n$/,"");return(0,ze.jsxs)("div",{className:"mc-code",children:[(0,ze.jsxs)("div",{children:[(0,ze.jsx)("span",{children:r?.[1]||"\u4EE3\u7801"}),(0,ze.jsx)(Zo,{text:o,label:"\u590D\u5236\u4EE3\u7801"})]}),(0,ze.jsx)("pre",{tabIndex:0,children:(0,ze.jsx)("code",{children:o})})]},n)})})}var bf={subagent:"\u5B50\u4EE3\u7406",subagentResult:"\u5B50\u4EE3\u7406\u7ED3\u679C",workflow:"\u5DE5\u4F5C\u6D41",webSearch:"\u7F51\u9875\u641C\u7D22",systemNotice:"\u7CFB\u7EDF\u901A\u77E5"},Ol=(0,hr.memo)(function({item:t}){let n=String(t.text??""),r=t.status==="inProgress";switch(t.kind){case"userMessage":return(0,ze.jsx)("div",{className:"mc-item mc-user",children:(0,ze.jsx)("div",{className:"mc-bubble",children:n})});case"agentMessage":return(0,ze.jsxs)("article",{className:"mc-item",children:[(0,ze.jsxs)("div",{className:"mc-who",children:[(0,ze.jsx)(Vo,{}),"Muse",r?null:(0,ze.jsx)(Zo,{text:n,label:"\u590D\u5236\u56DE\u590D"})]}),(0,ze.jsx)(gf,{text:n})]});case"reasoning":{let o=n||(Array.isArray(t.summary)?t.summary.join(`
`):"");return o?(0,ze.jsxs)("details",{className:"mc-tool",children:[(0,ze.jsx)("summary",{children:"\u601D\u8003\u8FC7\u7A0B"}),(0,ze.jsx)("div",{className:"mc-bubble",children:o})]}):null}case"toolCall":{let o=r?"\u8FD0\u884C\u4E2D":t.status==="completed"?"\u5DF2\u5B8C\u6210":String(t.status??"");return(0,ze.jsxs)("details",{className:"mc-tool",children:[(0,ze.jsxs)("summary",{children:[String(t.displayLabel??t.tool??"\u5DE5\u5177")," \xB7 ",o," ",String(t.statusLine??"")]}),t.visibleOutput?(0,ze.jsx)("pre",{children:String(t.visibleOutput)}):null]})}case"userShell":return(0,ze.jsxs)("div",{className:"mc-tool",children:[(0,ze.jsxs)("div",{children:[(0,ze.jsx)(qe,{name:"terminal"})," ",String(t.commandText??"")]}),t.exitCode===void 0?null:(0,ze.jsxs)("div",{children:["exit ",String(t.exitCode)]}),t.visibleOutput?(0,ze.jsx)("pre",{children:String(t.visibleOutput)}):null]});case"compaction":return(0,ze.jsx)("div",{className:"mc-hint",children:"\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29"});default:{let o=String(t.fallbackText??n);return o?(0,ze.jsxs)("div",{className:"mc-item",children:[(0,ze.jsx)("div",{className:"mc-who",children:bf[t.kind]??String(t.kind)}),(0,ze.jsx)("div",{className:"mc-bubble",children:o})]}):null}}});var yn=require("react");function Gl(e){return e.filter(t=>(t?.kind==="userMessage"||t?.kind==="agentMessage")&&typeof t.text=="string"&&t.text.trim()&&t.status!=="inProgress").map(({kind:t,text:n})=>({kind:t,text:n}))}var Qo=e=>e.kind==="userMessage"?"\u4F60":"Muse";function Wl(e,t){let n=t.replace(/\s+/g," ").trim().replace(/[\\`*_{}[\]()<>#+.!|~-]/g,"\\$&"),r=e.map(o=>{let a=3;for(let i of o.text.matchAll(/\x60+/g))a=Math.max(a,i[0].length+1);let s="`".repeat(a);return"## "+Qo(o)+`

`+s+`text
`+o.text+`
`+s});return"# Muse Code \xB7 "+n+`

`+r.join(`

`)+`
`}function $l(e,t){if(!t.length)return e;let n=t.map(r=>"> "+Qo(r)+`
> `+r.text.replace(/\r\n?|\n/g,`
> `));return(e?e+`

`:"")+`\u4EE5\u4E0B\u4E3A\u4E4B\u524D\u7684\u5BF9\u8BDD\u6458\u5F55\uFF0C\u4EC5\u4F9B\u53C2\u8003\u3002

`+n.join(`

`)+`

`}function Jo(e,t){return new TextEncoder().encode(JSON.stringify({text:e.trim(),steer:!1,sessionId:t})).length<=64*1024}var Gn=require("react");var Be=require("react/jsx-runtime");function ts(e){return new Date(e).toLocaleString("zh-CN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1,...new Date(e).getFullYear()!==new Date().getFullYear()?{year:"numeric"}:{}})}function ea({text:e,query:t}){let n=t?e.toLowerCase().indexOf(t.toLowerCase()):-1;return n<0?(0,Be.jsx)(Be.Fragment,{children:e}):(0,Be.jsxs)(Be.Fragment,{children:[e.slice(0,n),(0,Be.jsx)("mark",{children:e.slice(n,n+t.length)}),e.slice(n+t.length)]})}async function vf(e){let t=URL.createObjectURL(new Blob([e],{type:"text/markdown;charset=utf-8"})),n=document.createElement("a");return n.href=t,n.download="Muse-"+new Date().toISOString().replace(/[:.]/g,"-")+".md",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),3e4),!0}function Ul({entry:e,query:t,busy:n,canQuote:r,change:o,onBack:a,onQuote:s,exportFile:i}){let[l,c]=(0,Gn.useState)(""),[f,m]=(0,Gn.useState)(e.title),[g,b]=(0,Gn.useState)([]),[k,S]=(0,Gn.useState)(!1),[B,x]=(0,Gn.useState)(""),h=(0,Gn.useRef)(null),w=(0,Gn.useRef)(null),y=e.id==="current",v=e.messages,I=v.filter((A,te)=>g.includes(te));(0,Gn.useEffect)(()=>{w.current?.focus({preventScroll:!0})},[e.id]),(0,Gn.useEffect)(()=>{h.current&&(h.current.scrollTop=0,t&&h.current.querySelector("mark")?.scrollIntoView({block:"center"}))},[t,e.id]);async function Z(){S(!0),x("");try{await(i??vf)(Wl(v,e.title))&&x(i?"\u5DF2\u5BFC\u51FA Markdown":"\u5DF2\u8BF7\u6C42\u4E0B\u8F7D Markdown")}catch(A){x(A instanceof Error?A.message:"\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002")}finally{S(!1)}}return(0,Be.jsxs)("section",{className:"mc-reader","aria-label":"\u4F1A\u8BDD\u9884\u89C8",onKeyDown:A=>{A.key!=="Escape"||A.nativeEvent.isComposing||l&&(A.stopPropagation(),c(""))},children:[(0,Be.jsxs)("header",{className:"mc-reader-head",children:[(0,Be.jsx)("button",{className:"mc-btn mc-list-back",type:"button",onClick:a,"aria-label":"\u8FD4\u56DE\u8BB0\u5F55\u5217\u8868",title:"\u8FD4\u56DE\u8BB0\u5F55\u5217\u8868",children:(0,Be.jsx)(qe,{name:"list",size:18})}),(0,Be.jsxs)("div",{className:"mc-reader-heading",children:[(0,Be.jsx)("h2",{tabIndex:-1,ref:w,children:e.title}),(0,Be.jsxs)("p",{children:[!y&&ts(e.savedAt)+" \xB7 ",v.length," \u6761\u6D88\u606F",e.model?" \xB7 "+e.model:""]})]}),!y&&!l&&(0,Be.jsxs)("div",{className:"mc-record-controls",children:[(0,Be.jsx)("button",{type:"button",className:"mc-btn",disabled:n,"aria-pressed":e.pinned,title:e.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876","aria-label":e.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876",onClick:()=>{o("pin",{pinned:!e.pinned})},children:(0,Be.jsx)(qe,{name:"pin"})}),(0,Be.jsx)("button",{type:"button",className:"mc-btn",disabled:n,title:"\u91CD\u547D\u540D","aria-label":"\u91CD\u547D\u540D",onClick:()=>{m(e.title),c("rename")},children:(0,Be.jsx)(qe,{name:"edit"})}),(0,Be.jsx)("button",{type:"button",className:"mc-btn",disabled:n,title:"\u5220\u9664\u8BB0\u5F55","aria-label":"\u5220\u9664\u8BB0\u5F55",onClick:()=>c("delete"),children:(0,Be.jsx)(qe,{name:"trash"})})]})]}),l==="rename"&&(0,Be.jsxs)("form",{className:"mc-record-edit",onSubmit:async A=>{A.preventDefault(),!n&&f.trim()&&await o("rename",{title:f})&&c("")},children:[(0,Be.jsx)("input",{className:"mc-input","aria-label":"\u8BB0\u5F55\u6807\u9898",maxLength:80,autoFocus:!0,value:f,onChange:A=>m(A.target.value)}),(0,Be.jsx)("button",{type:"button",className:"mc-btn",onClick:()=>c(""),children:"\u53D6\u6D88"}),(0,Be.jsx)("button",{type:"submit",className:"mc-btn mc-primary",disabled:n||!f.trim(),children:"\u4FDD\u5B58"})]}),l==="delete"&&(0,Be.jsxs)("div",{className:"mc-record-edit",role:"alert",children:[(0,Be.jsx)("span",{children:"\u5220\u9664\u8FD9\u4EFD\u672C\u673A\u8BB0\u5F55\uFF1F\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002"}),(0,Be.jsx)("button",{type:"button",className:"mc-btn",autoFocus:!0,onClick:()=>c(""),children:"\u53D6\u6D88"}),(0,Be.jsx)("button",{type:"button",className:"mc-btn mc-stop",disabled:n,onClick:()=>{o("delete",{confirm:!0})},children:"\u786E\u8BA4\u5220\u9664"})]}),(0,Be.jsxs)("div",{className:"mc-reader-body",ref:h,tabIndex:0,"aria-label":"\u5BF9\u8BDD\u6B63\u6587",children:[e.limited&&(0,Be.jsx)("p",{className:"mc-hint",children:"\u5DF2\u8FBE\u5230\u4F1A\u8BDD\u7A97\u53E3\u4E0A\u9650\uFF0C\u8F83\u65E9\u6D88\u606F\u53EF\u80FD\u672A\u5305\u542B\u5728\u5185\u3002"}),v.map((A,te)=>(0,Be.jsxs)("article",{"data-selected":g.includes(te),children:[(0,Be.jsxs)("div",{className:"mc-who",children:[r&&(0,Be.jsx)("input",{type:"checkbox","aria-label":"\u9009\u62E9\u7B2C "+(te+1)+" \u6761\u6D88\u606F",checked:g.includes(te),onChange:re=>{let ce=re.target.checked;b(O=>ce?[...O,te]:O.filter(T=>T!==te))}}),(0,Be.jsx)("strong",{"data-kind":A.kind,children:Qo(A)}),(0,Be.jsx)(Zo,{text:A.text,label:"\u590D\u5236\u7B2C "+(te+1)+" \u6761\u6D88\u606F"})]}),(0,Be.jsx)("div",{className:"mc-bubble",children:(0,Be.jsx)(ea,{text:A.text,query:t})})]},te))]}),(0,Be.jsxs)("footer",{className:"mc-reader-foot",children:[B&&(0,Be.jsx)("p",{role:"status",children:B}),(0,Be.jsxs)("div",{className:"mc-record-controls",children:[(0,Be.jsxs)("button",{type:"button",className:"mc-btn",disabled:k,onClick:Z,children:[(0,Be.jsx)(qe,{name:"download"}),"\u5BFC\u51FA Markdown"]}),r&&(0,Be.jsxs)("button",{type:"button",className:"mc-btn mc-primary",disabled:!I.length||n,onClick:()=>s(I),children:["\u5F15\u7528\u5230\u8349\u7A3F",I.length?" ("+I.length+")":""]})]}),(0,Be.jsx)("p",{children:r?"\u52FE\u9009\u6D88\u606F\u540E\u8FFD\u52A0\u5230\u8349\u7A3F\uFF0C\u53D1\u9001\u524D\u53EF\u4EE5\u7F16\u8F91\u3002":"\u5F00\u542F\u4F1A\u8BDD\u5E76\u7B49\u5F85\u7A7A\u95F2\u540E\uFF0C\u53EF\u5F15\u7528\u6D88\u606F\u5230\u8349\u7A3F\u3002"})]})]})}var Re=require("react/jsx-runtime");function ns(e){return e instanceof Error?e.message:String(e)}function wf({entry:e,active:t,query:n,open:r}){return(0,Re.jsxs)("button",{type:"button","data-record":e.id,className:"mc-btn mc-record-row","aria-current":t,onClick:r,children:[(0,Re.jsxs)("span",{className:"mc-record-name",children:[e.pinned&&(0,Re.jsx)("span",{"aria-label":"\u5DF2\u7F6E\u9876",children:(0,Re.jsx)(qe,{name:"pin",size:13})}),(0,Re.jsx)("strong",{children:(0,Re.jsx)(ea,{text:e.title,query:n})})]}),(0,Re.jsx)("span",{className:"mc-record-preview",children:(0,Re.jsx)(ea,{text:e.preview,query:n})}),(0,Re.jsxs)("small",{children:[ts(e.savedAt)," \xB7 ",e.count," \u6761\u6D88\u606F"]})]})}function Hl({snapshot:e,workspace:t,sessionId:n,draft:r,close:o,applyDraft:a,exportFile:s}){let[i,l]=(0,yn.useState)(""),[c,f]=(0,yn.useState)(),[m,g]=(0,yn.useState)(),[b,k]=(0,yn.useState)(!1),[S,B]=(0,yn.useState)(!0),[x,h]=(0,yn.useState)(0),[w,y]=(0,yn.useState)(""),[v,I]=(0,yn.useState)(""),Z=(0,yn.useRef)(null),A=(0,yn.useRef)(0),te=(0,yn.useRef)(!1),re=i.trim(),ce=e.enabled&&!!e.session,O=ce&&e.status==="idle"&&!e.disconnected,T=O&&!e.budget?.locked&&!e.approvals.length&&!e.questions.length,q=O&&e.items.some(V=>V.kind==="userMessage"||V.kind==="agentMessage"),ee=jt+"/history",P=e.session?.sessionId;(0,yn.useEffect)(()=>{if(!t){B(!1);return}let V=!1;B(!0);let D=async()=>{try{let ue=await Yt(ee,{action:"list",workspace:t,query:re});V||f(ue)}catch(ue){V||(y(ns(ue)),f(void 0))}finally{V||B(!1)}},_=re?setTimeout(D,180):void 0;return _||D(),()=>{V=!0,clearTimeout(_)}},[t,re,x,e.historySaved]),(0,yn.useEffect)(()=>{m||Z.current?.focus()},[m?.id]);function z(){A.current++,g(void 0),I(""),y("")}async function j(V){if(te.current)return;let D=++A.current;if(y(""),I(""),V==="current"){let _=Gl(e.items);if(!_.length)return y("\u6682\u65E0\u5B8C\u6574\u6D88\u606F\u3002");g({id:V,title:"\u5F53\u524D\u4F1A\u8BDD",savedAt:Date.now(),pinned:!1,messages:_,count:_.length,preview:"",limited:e.items.length>=400,model:e.session.modelId});return}try{let _=await Yt(ee,{action:"read",workspace:t,id:V});A.current===D&&g(_.entry)}catch(_){A.current===D&&y(ns(_))}}async function Y(V,D={}){if(te.current)return!1;te.current=!0,A.current++,k(!0),y(""),I("");try{let ue=V==="auto"||V==="save"?{sessionId:P}:{id:m?.id},he=await Yt(ee,{action:V,workspace:t,...ue,...D});return V==="auto"?(ct.get().session?.sessionId===P&&ct.patch({historyAuto:he.auto,historyError:null}),I(he.auto?"\u4ECE\u672C\u8F6E\u7ED3\u675F\u8D77\u81EA\u52A8\u4FDD\u5B58":"\u5DF2\u5173\u95ED\u672C\u6B21\u81EA\u52A8\u4FDD\u5B58")):(V==="delete"?(z(),I("\u5DF2\u5220\u9664\u672C\u673A\u8BB0\u5F55")):V==="save"?(l(""),I("\u5DF2\u4FDD\u5B58\u5230\u5F53\u524D\u9879\u76EE"),m?.id===he.entry.id&&g(void 0)):g(E=>E&&E.id===he.entry.id?{...E,...he.entry}:E),h(E=>E+1)),!0}catch(_){return y(ns(_)),!1}finally{te.current=!1,k(!1)}}function Me(V){let D=$l(r,V);if(!Jo(D,n))return y("\u52A0\u5165\u540E\u8349\u7A3F\u8D85\u8FC7 64 KiB\uFF0C\u8BF7\u5C11\u9009\u51E0\u6761\u6D88\u606F\u3002");T&&ct.get().session?.sessionId===P&&a(D)}return(0,Re.jsxs)("section",{className:"mc-archive","aria-label":"\u9879\u76EE\u4F1A\u8BDD\u8BB0\u5F55",onKeyDown:V=>{V.nativeEvent.isComposing||(V.key==="Escape"&&(V.stopPropagation(),m?z():re?l(""):o()),(V.metaKey||V.ctrlKey)&&V.key.toLowerCase()==="f"&&(V.preventDefault(),z(),Z.current?.select()))},children:[(0,Re.jsxs)("header",{className:"mc-head",children:[(0,Re.jsx)("button",{className:"mc-btn mc-back",type:"button","aria-label":"\u8FD4\u56DE\u4F1A\u8BDD",onClick:o,children:(0,Re.jsx)(qe,{name:"back",size:19})}),(0,Re.jsx)("strong",{children:"\u4F1A\u8BDD\u8BB0\u5F55"}),t&&(0,Re.jsx)("span",{className:"mc-record-project",title:t,children:t.split(/[\\/]/).filter(Boolean).pop()||t}),(0,Re.jsx)("button",{type:"button",className:"mc-btn mc-settings-btn",onClick:o,children:"\u5B8C\u6210"})]}),(w||e.historyError)&&(0,Re.jsxs)("div",{role:"alert",className:"mc-error",children:[w||e.historyError,(0,Re.jsx)("button",{type:"button",className:"mc-btn",onClick:()=>{y(""),ct.patch({historyError:null}),h(V=>V+1)},children:"\u5237\u65B0\u5217\u8868"})]}),v&&(0,Re.jsx)("div",{role:"status",className:"mc-record-success",children:v}),t?(0,Re.jsxs)("div",{className:"mc-archive-layout","data-reading":!!m,children:[(0,Re.jsxs)("div",{className:"mc-record-list",children:[ce&&(0,Re.jsxs)("section",{className:"mc-record-live",children:[(0,Re.jsxs)("div",{className:"mc-record-controls",children:[(0,Re.jsxs)("button",{type:"button",className:"mc-btn",disabled:!q||b,onClick:()=>{j("current")},children:[(0,Re.jsx)(qe,{name:"conversation"}),"\u5F53\u524D\u4F1A\u8BDD"]}),(0,Re.jsxs)("button",{className:"mc-btn mc-primary",type:"button",disabled:!q||b,onClick:()=>{Y("save")},children:[(0,Re.jsx)(qe,{name:"save"}),"\u4FDD\u5B58\u4F1A\u8BDD"]})]}),(0,Re.jsxs)("label",{children:[(0,Re.jsx)("input",{type:"checkbox",checked:!!e.historyAuto,disabled:b||e.disconnected,onChange:V=>{Y("auto",{enabled:V.target.checked})}}),"\u672C\u6B21\u4F1A\u8BDD\u6BCF\u8F6E\u7ED3\u675F\u540E\u81EA\u52A8\u4FDD\u5B58"]}),(0,Re.jsx)("p",{children:"\u4EC5\u5728\u672C\u673A\u4FDD\u5B58\u4F60\u7684\u6D88\u606F\u548C Muse \u56DE\u590D\u3002\u518D\u6B21\u4FDD\u5B58\u4F1A\u66F4\u65B0\u540C\u4E00\u6761\u8BB0\u5F55\u3002"})]}),(0,Re.jsxs)("div",{className:"mc-record-search",children:[(0,Re.jsx)(qe,{name:"search"}),(0,Re.jsx)("input",{type:"search",className:"mc-input",ref:Z,placeholder:"\u641C\u7D22\u6807\u9898\u6216\u6B63\u6587","aria-label":"\u641C\u7D22\u4F1A\u8BDD\u6807\u9898\u548C\u6B63\u6587",value:i,maxLength:120,onChange:V=>{l(V.target.value),I("")}})]}),(0,Re.jsxs)("div",{className:"mc-record-caption",role:"status",children:[S?"\u6B63\u5728\u67E5\u627E\u2026":re?"\u627E\u5230 "+(c?.entries?.length??0)+" \u6761":"\u672C\u673A\u8BB0\u5F55",c&&(0,Re.jsxs)("span",{children:[c.total," / ",c.limit]})]}),(0,Re.jsxs)("div",{className:"mc-record-rows","aria-busy":S,children:[!!c?.unreadable&&(0,Re.jsxs)("p",{className:"mc-error",children:["\u6709 ",c.unreadable," \u6761\u8BB0\u5F55\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u539F\u6587\u4EF6\u5DF2\u4FDD\u7559\u3002"]}),c?.entries?.map(V=>(0,Re.jsx)(wf,{entry:V,active:m?.id===V.id,query:re,open:()=>{j(V.id)}},V.id)),!S&&c&&!c.entries?.length&&(0,Re.jsx)("p",{className:"mc-hint",children:re?"\u6CA1\u6709\u5339\u914D\u7684\u8BB0\u5F55\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\u3002":"\u8FD9\u4E2A\u9879\u76EE\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u4F1A\u8BDD\u3002"})]})]}),m?(0,Re.jsx)(Ul,{entry:m,query:re,onBack:z,busy:b,canQuote:T,change:Y,exportFile:s,onQuote:Me},m.id):(0,Re.jsxs)("div",{className:"mc-record-blank",children:[(0,Re.jsx)(qe,{name:"history",size:28}),(0,Re.jsx)("h2",{children:"\u5728\u8FD9\u91CC\u56DE\u987E\u5BF9\u8BDD"}),(0,Re.jsx)("p",{children:"\u4ECE\u5DE6\u4FA7\u9009\u62E9\u4E00\u6761\u8BB0\u5F55\uFF0C\u67E5\u770B\u3001\u5BFC\u51FA\u6216\u5F15\u7528\u6D88\u606F\u3002"})]})]}):(0,Re.jsxs)("div",{className:"mc-off",children:[(0,Re.jsx)(qe,{name:"folder",size:28}),(0,Re.jsx)("p",{children:"\u8BF7\u5148\u9009\u62E9\u9879\u76EE\uFF0C\u518D\u67E5\u770B\u8FD9\u4E2A\u9879\u76EE\u7684\u672C\u673A\u8BB0\u5F55\u3002"})]})]})}var ne=require("react/jsx-runtime"),xf={idle:"\u7A7A\u95F2",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",error:"\u51FA\u9519",off:"\u5DF2\u5173\u95ED"};function rs(e){return e instanceof Error?e.message:String(e)}function yf({snapshot:e,sessionId:t,onOpen:n,onSent:r,input:o,draft:a,setDraft:s,desktop:i}){let[l,c]=(0,Dt.useState)(""),[f,m]=(0,Dt.useState)(!1),[g,b]=(0,Dt.useState)(!1),k=(0,Dt.useRef)(!1),S=e.status==="running",B=e.budget?.locked,x=B||e.disconnected||e.status==="starting",h=e.session?.modelId??e.modelIdPref??"\u9ED8\u8BA4\u6A21\u578B",w=jo.find(A=>A.value===e.session?.approvalMode),y=e.session?.workspaceRoot??e.workspacePref??"",v=y.split(/[\\/]/).filter(Boolean).pop()??"\u8DDF\u968F DSH",I=w&&(0,ne.jsxs)("button",{type:"button",className:"mc-btn mc-mode-button","data-shortcut":"mode",onClick:()=>n("mode"),title:w.label,children:[(0,ne.jsx)(qe,{name:"mode",size:15}),w.short]});async function Z(){if(!(k.current||x||!a.trim())){if(!Jo(a,t))return c("\u4EFB\u52A1\u8D85\u8FC7 64 KiB\uFF0C\u8BF7\u5220\u51CF\u540E\u518D\u53D1\u9001\u3002");k.current=!0,m(!0),c("");try{await Yt(jt+"/prompt",{text:a.trim(),steer:S,sessionId:t}),s(A=>A===a?"":A),ct.patch({lastError:null}),r()}catch(A){c(rs(A))}finally{k.current=!1,m(!1)}}}return(0,ne.jsxs)("div",{className:"mc-compose",children:[l||e.lastError?(0,ne.jsx)("div",{className:"mc-error",role:"alert",children:l||String(e.lastError)}):null,!i&&(0,ne.jsxs)("div",{className:"mc-context",children:[(0,ne.jsxs)("button",{type:"button",className:"mc-btn","data-shortcut":"workspace",title:y||"\u8DDF\u968F DSH","aria-label":"\u5207\u6362\u5DE5\u4F5C\u533A\uFF0C\u5F53\u524D\u4E3A "+v,onClick:()=>n("workspace"),children:[(0,ne.jsx)(qe,{name:"folder",size:15}),(0,ne.jsx)("span",{children:v})]}),I]}),(0,ne.jsxs)("div",{className:"mc-editor",children:[(0,ne.jsx)("textarea",{ref:o,rows:2,value:a,"aria-label":"\u7ED9 Muse \u7684\u4EFB\u52A1",disabled:x,placeholder:B?"\u5DF2\u89E6\u53D1\u82B1\u8D39\u4E0A\u9650\uFF0C\u8BF7\u5148\u89E3\u9501\u3002":S?"\u8865\u5145\u8FD9\u4E00\u8F6E\u7684\u8981\u6C42\u2026":"\u63CF\u8FF0\u4EFB\u52A1\uFF0C\u6216\u7C98\u8D34\u4EE3\u7801\u2026",onChange:A=>s(A.target.value),onKeyDown:A=>{A.key!=="Enter"||A.shiftKey||A.nativeEvent.isComposing||A.keyCode===229||(A.preventDefault(),A.repeat||Z())}}),(0,ne.jsxs)("div",{className:"mc-toolbar",children:[(0,ne.jsxs)("button",{type:"button",className:"mc-btn mc-model","data-shortcut":"model",title:h,"aria-label":"\u5207\u6362\u6A21\u578B\uFF0C\u5F53\u524D\u4E3A "+h,onClick:()=>n("model"),children:[(0,ne.jsx)(qe,{name:"model"}),(0,ne.jsx)("span",{children:h}),(0,ne.jsx)(qe,{name:"down",size:13})]}),i&&I,(0,ne.jsxs)("div",{className:"mc-actions",children:[S&&(0,ne.jsxs)("button",{type:"button",className:"mc-btn mc-stop",disabled:g,onClick:async()=>{b(!0);try{await Yt(jt+"/interrupt")}catch(A){c(rs(A))}finally{b(!1)}},children:[(0,ne.jsx)(qe,{name:"stop",size:13}),"\u505C\u6B62"]}),(0,ne.jsxs)("button",{type:"button",className:"mc-btn mc-primary mc-send",disabled:x||f||!a.trim(),onClick:Z,title:S?"\u63D2\u5165\u5F53\u524D\u56DE\u5408":"\u56DE\u8F66\u53D1\u9001",children:[f?"\u53D1\u9001\u4E2D":S?"\u8865\u5145":"\u53D1\u9001",(0,ne.jsx)(qe,{name:"up",size:16})]})]})]})]}),(0,ne.jsxs)("div",{className:"mc-foot",children:[e.usage?.usedTokens!=null&&(0,ne.jsxs)("span",{title:"\u4E0A\u4E0B\u6587\u7528\u91CF",children:[Math.round(e.usage.usedTokens/100)/10,"k / ",e.usage.windowTokens?Math.round(e.usage.windowTokens/1e3)+"k":"?"]}),(0,ne.jsx)("span",{children:"\u56DE\u8F66\u53D1\u9001\u3000Shift + \u56DE\u8F66\u6362\u884C"})]})]})}function kf({sessionId:e,snapshot:t}){let[n,r]=(0,Dt.useState)(!1),[o,a]=(0,Dt.useState)("");async function s(){r(!0),a("");try{let i=await Yt(jt+"/enable",{enabled:!0,sessionId:e});i.snapshot&&ct.patch(i.snapshot)}catch(i){a(rs(i))}finally{r(!1)}}return(0,ne.jsxs)("div",{className:"mc-off",children:[(0,ne.jsx)("h2",{children:t.needsRestart?"\u4F1A\u8BDD\u5DF2\u7ED3\u675F":"Muse Code \u5DF2\u5173\u95ED"}),o||t.lastError?(0,ne.jsx)("div",{className:"mc-error",role:"alert",children:o||String(t.lastError)}):null,(0,ne.jsx)("button",{type:"button",className:"mc-btn mc-primary",onClick:s,disabled:n||t.disconnected,children:n?"\u6B63\u5728\u542F\u52A8\u2026":t.needsRestart?"\u91CD\u65B0\u542F\u52A8 Muse \u4F1A\u8BDD":"\u5F00\u542F Muse \u4F1A\u8BDD"})]})}function os(e){let t=e.desktop,n=fr(),r=n.workspacePref??n.session?.workspaceRoot??n.workspacePinned??"",[o,a]=(0,Dt.useState)({workspace:r,text:""}),s=o.workspace===r?o.text:"";function i(T){a(q=>typeof T=="string"?{workspace:r,text:T}:q.workspace!==r&&ct.get().workspacePref!==r&&ct.get().session?.workspaceRoot!==r?q:{workspace:r,text:T(q.workspace===r?q.text:"")})}let[l,c]=(0,Dt.useState)(""),[f,m]=(0,Dt.useState)(!1),g=(0,Dt.useRef)(null),b=(0,Dt.useRef)(null),k=(0,Dt.useRef)(null),S=(0,Dt.useRef)(null),B=(0,Dt.useRef)(""),x=(0,Dt.useRef)(n.session?.sessionId),w=(e.useTabInfo??(()=>{}))(),y=n.budget?.locked===!0,v=n.approvals.length+n.questions.length,I=n.status==="running",Z=n.items.filter(T=>!Ji.has(T.kind)),A=l==="records",te=y?"\u5DF2\u9501\u5B9A":n.disconnected?"\u91CD\u8FDE\u4E2D":xf[n.status]??"\u5DF2\u5173\u95ED";(0,Dt.useEffect)(()=>{ct.tabId=w?.tab?.id},[w?.tab?.id]),(0,Dt.useEffect)(()=>{x.current!==n.session?.sessionId&&A&&c(""),x.current=n.session?.sessionId},[n.session?.sessionId,A]),(0,Dt.useEffect)(()=>{if(l&&!A)k.current?.focus();else{if(A)return;B.current==="quote"?b.current?.focus():B.current&&(S.current?.querySelector('[data-shortcut="'+B.current+'"]')??S.current?.querySelector('[data-shortcut="all"]'))?.focus()}},[l]),(0,Dt.useEffect)(()=>{(y||v>0)&&c("")},[y,v]);let re=T=>{B.current=T,c(T)};(0,Dt.useEffect)(()=>{n.requestRecords&&!t&&(ct.patch({requestRecords:!1}),re("records"))},[n.requestRecords]);let ce=()=>{g.current&&(g.current.scrollTop=g.current.scrollHeight),m(!1)};(0,Dt.useEffect)(()=>{!f&&!l&&n.items.length&&ce()},[n.items,v,l,f]),(0,Dt.useEffect)(()=>{let T=g.current;if(!T||f||l||!Z.length||typeof ResizeObserver>"u")return;let q=new ResizeObserver(()=>{T.scrollTop=T.scrollHeight});return q.observe(T),()=>q.disconnect()},[f,l,Z.length,n.enabled]);let O=T=>{i(q=>q.trim()?q+`
`+T:T),b.current?.focus()};return(0,ne.jsxs)("div",{className:"mc-root",onKeyDown:T=>{(T.ctrlKey||T.metaKey)&&T.key.toLowerCase()==="f"&&!l&&!v&&!T.nativeEvent.isComposing&&(T.preventDefault(),re("records")),T.key==="Escape"&&l&&!T.nativeEvent.isComposing&&(T.stopPropagation(),c(""))},children:[A&&(0,ne.jsx)(Hl,{snapshot:n,workspace:r,draft:s,sessionId:e.sessionId,exportFile:t?.exportFile,close:()=>c(""),applyDraft:T=>{i(T),B.current="quote",c("")}},r),l&&!A&&(0,ne.jsxs)("div",{className:"mc-settings",children:[(0,ne.jsxs)("div",{className:"mc-head",children:[(0,ne.jsx)("button",{className:"mc-btn mc-back",type:"button",ref:k,"aria-label":"\u8FD4\u56DE\u4F1A\u8BDD",onClick:()=>c(""),children:(0,ne.jsx)(qe,{name:"back",size:19})}),(0,ne.jsx)("strong",{children:"\u4F1A\u8BDD\u8BBE\u7F6E"}),(0,ne.jsx)("button",{className:"mc-btn mc-settings-btn",type:"button",onClick:()=>c(""),children:"\u5B8C\u6210"})]}),(0,ne.jsx)(Yo,{sessionId:e.sessionId,initial:l,desktop:t})]}),(0,ne.jsxs)("div",{className:"mc-chat",ref:S,hidden:!!l,children:[(0,ne.jsxs)("div",{className:"mc-head",children:[t?(0,ne.jsx)("strong",{className:"desktop-title",children:"\u9879\u76EE\u4F1A\u8BDD"}):(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)(Vo,{}),(0,ne.jsx)("strong",{children:"Muse Code"})]}),(0,ne.jsx)("span",{role:"status",className:"mc-status","data-status":y||n.disconnected?"error":n.status,children:te}),v>0&&(0,ne.jsx)("span",{className:"dsw-mc-badge",children:v}),(0,ne.jsxs)("div",{className:"mc-head-tools",children:[(0,ne.jsxs)("button",{type:"button",className:"mc-btn mc-record-button","data-shortcut":"records","aria-label":"\u4F1A\u8BDD\u8BB0\u5F55","data-auto":!!n.historyAuto,title:n.historyAuto?"\u4F1A\u8BDD\u8BB0\u5F55 \xB7 \u672C\u6B21\u81EA\u52A8\u4FDD\u5B58\u5DF2\u5F00\u542F":"\u4F1A\u8BDD\u8BB0\u5F55 (Ctrl / \u2318 + F)",onClick:()=>re("records"),children:[(0,ne.jsx)(qe,{name:"history",size:18}),(0,ne.jsx)("span",{children:"\u8BB0\u5F55"})]}),(0,ne.jsxs)("button",{type:"button",className:"mc-btn mc-settings-btn","data-shortcut":"all","aria-label":"\u4F1A\u8BDD\u8BBE\u7F6E",title:"\u4F1A\u8BDD\u8BBE\u7F6E",onClick:()=>re("all"),children:[(0,ne.jsx)(qe,{name:"settings",size:18}),(0,ne.jsx)("span",{children:"\u8BBE\u7F6E"})]})]})]}),n.historyError&&(0,ne.jsx)("div",{role:"alert",className:"mc-error mc-record-error",children:n.historyError}),!t&&(0,ne.jsx)(Ko,{budget:n.budget}),n.enabled?(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)(Xo,{}),v>0&&(0,ne.jsxs)("div",{className:"mc-attention",children:[n.approvals.map(T=>(0,ne.jsx)(Ho,{approval:T},T.approvalId)),n.questions.map(T=>(0,ne.jsx)(qo,{question:T},T.userInputId))]}),(0,ne.jsxs)("div",{className:"mc-history",children:[(0,ne.jsxs)("div",{className:"mc-scroll",ref:g,role:"log","aria-label":"Muse \u4F1A\u8BDD",onScroll:({currentTarget:T})=>{m(T.scrollHeight-T.scrollTop-T.clientHeight>60)},children:[Z.length===0&&!I&&!y&&!v&&(0,ne.jsx)(_l,{onChoose:O}),Z.map(T=>(0,ne.jsx)(Ol,{item:T},T.itemId)),I&&(0,ne.jsxs)("div",{className:"mc-live",role:"status",children:[(0,ne.jsx)("span",{className:"dsw-mc-spinner"}),v?"\u7B49\u5F85\u4F60\u7684\u56DE\u590D":"Muse \u6B63\u5728\u5904\u7406\u2026"]})]}),f&&(0,ne.jsxs)("button",{type:"button",className:"mc-btn mc-jump",onClick:ce,children:[(0,ne.jsx)(qe,{name:"jump",size:14}),"\u56DE\u5230\u6700\u65B0"]})]}),(0,ne.jsx)(yf,{snapshot:n,draft:s,setDraft:i,input:b,desktop:t,sessionId:e.sessionId,onOpen:re,onSent:ce})]}):t?t.startPage:!y&&(0,ne.jsx)(kf,{sessionId:e.sessionId,snapshot:n})]})]})}var ql=`/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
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
`;var Xl=`.dsw-mc-toggle-wrap { display: inline-flex; align-items: center; }\r
.dsw-mc-badge {\r
	min-width: 15px; height: 15px; padding: 0 4px; border-radius: 8px; background: #d9a441; color: #1b1300;\r
	font-size: 10px; line-height: 15px; text-align: center; font-weight: 700;\r
}\r
.dsw-mc-spinner { width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid color-mix(in srgb, currentColor 30%, transparent); border-top-color: currentColor; animation: dsw-mc-spin 720ms linear infinite; flex: none; }\r
@keyframes dsw-mc-spin { to { transform: rotate(360deg); } }\r
@media (prefers-reduced-motion: reduce) { .dsw-mc-spinner { animation-duration: 2s; } }\r
\r
/* Let DSH supply the text and surface colours. Secondary shades mix with\r
   the host foreground so a custom DSH theme still has legible controls. */\r
.mc-root, .mc-root *, .mc-root *::before, .mc-root *::after,\r
.dsw-mc-toggle-wrap, .dsw-mc-toggle-wrap * { box-sizing: border-box; }\r
.mc-root {\r
	--ink: var(--dsw-alias-label-primary, #192334);\r
	--muted: color-mix(in srgb, var(--ink) 66%, transparent);\r
	--line: color-mix(in srgb, var(--ink) 11%, transparent);\r
	--edge: color-mix(in srgb, var(--ink) 18%, transparent);\r
	--tint: color-mix(in srgb, var(--ink) 3.6%, transparent);\r
	--hover: color-mix(in srgb, var(--ink) 6%, transparent);\r
	--paper: var(--dsw-alias-bg-l1, #fff);\r
	--accent: #255bd6;\r
	--primary: #255de8;\r
	--success: #117756;\r
	--danger: #bf3648;\r
	--warn: #966000;\r
	--wash: color-mix(in srgb, var(--accent) 8%, transparent);\r
	--mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
	--pad: clamp(12px, 4cqi, 22px);\r
	color: var(--ink); font-size: 13px; line-height: 1.55; container: muse / inline-size;\r
	min-width: 0; height: 100%; overflow: hidden; overflow-wrap: anywhere; isolation: isolate;\r
}\r
/* DSH sets color-scheme on the document, including manual overrides. */\r
@supports (color: light-dark(black, white)) {\r
	.mc-root {\r
		--accent: light-dark(#255bd6, #8ab8ff);\r
		--success: light-dark(#117756, #6bd8b2);\r
		--danger: light-dark(#ba3245, #ff939c);\r
		--warn: light-dark(#926000, #f5c16e);\r
		--paper: light-dark(#fff, #22252a);\r
	}\r
\r
}\r
.mc-root [hidden] { display: none !important; }\r
.mc-root svg { flex: none; display: block; }\r
.mc-root h2, .mc-root p, .mc-root pre { margin: 0; }\r
.mc-root h2 { font-size: 19px; font-weight: 640; letter-spacing: -.02em; color: var(--ink); }\r
.mc-root .mc-btn {\r
	font: inherit; display: inline-flex; align-items: center; justify-content: center; gap: 6px;\r
	min-height: 32px; padding: 5px 9px; max-width: 100%; min-width: 0;\r
	background: none; border: 1px solid transparent; color: inherit; border-radius: 8px; cursor: pointer;\r
	line-height: 1.4; transition: background-color .14s, color .14s, border-color .14s;\r
}\r
.mc-root .mc-btn:enabled:hover { background-color: var(--hover); color: var(--ink); }\r
.mc-root .mc-btn:disabled, .mc-root .mc-input:disabled { opacity: .55; cursor: not-allowed; }\r
.mc-root .mc-btn:focus-visible, .mc-root summary:focus-visible, .mc-input:focus-visible {\r
	outline: 2px solid var(--accent); outline-offset: 1px;\r
}\r
.mc-root .mc-primary, .mc-root .mc-primary:enabled:hover { color: #fff; background: var(--primary); font-weight: 550; }\r
.mc-root .mc-primary:enabled:hover { background: #184cca; }\r
.mc-root .mc-stop, .mc-root .mc-stop:enabled:hover { color: var(--danger); background: color-mix(in srgb, var(--danger) 9%, transparent); }\r
.mc-chat, .mc-settings {\r
	display: flex; flex-direction: column; height: 100%; min-height: 0;\r
	overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain;\r
}\r
.mc-head, .mc-context, .mc-foot, .mc-toolbar, .mc-who, .mc-actions, .mc-live { display: flex; align-items: center; gap: 8px; }\r
.mc-head { padding: 12px var(--pad) 8px; flex: none; }\r
.mc-mark {\r
	display: inline-flex; flex: none; width: 26px; height: 26px; padding: 1px; border-radius: 8px;\r
	background: linear-gradient(130deg, #6b58ed 2%, #3968ed 42%, #10b5bf 100%);\r
}\r
.mc-head strong { font-size: 15px; font-weight: 670; letter-spacing: -.025em; white-space: nowrap; }\r
.mc-root .mc-settings-btn { margin-left: auto; margin-right: -7px; font-size: 12px; color: var(--muted); }\r
.mc-status { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; white-space: nowrap; color: var(--muted); }\r
.mc-status::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }\r
.mc-status[data-status="idle"] { color: var(--success); }\r
.mc-status[data-status="running"], .mc-status[data-status="starting"] { color: var(--accent); }\r
.mc-status[data-status="error"] { color: var(--danger); }\r
\r
/* One disclosure takes the whole budget row, including the progress track. */\r
.mc-budget {\r
	--meter: var(--accent); flex: none; margin: 0 var(--pad); font-size: 12px; font-variant-numeric: tabular-nums;\r
	border-bottom: 1px solid var(--line); padding-bottom: 8px;\r
}\r
.mc-budget[data-tone="danger"] { --meter: var(--danger); }\r
.mc-budget[data-tone="warn"] { --meter: var(--warn); }\r
.mc-root .mc-budget-head {\r
	display: flex; align-items: center; gap: 8px; text-align: left; font-weight: 500;\r
	width: 100%; padding: 4px 0; color: var(--muted); min-height: 30px;\r
}\r
.mc-root .mc-budget-head:enabled:hover { background: none; color: var(--accent); }\r
.mc-budget-head > svg:first-child { color: var(--meter); }\r
.mc-budget-title { color: var(--ink); }\r
.mc-budget:not([data-tone="ok"]) .mc-budget-title, .mc-budget .mc-warn-body { color: var(--meter); }\r
.mc-budget-track { flex: 1; height: 4px; background: var(--line); border-radius: 4px; overflow: hidden; }\r
.mc-budget-fill { display: block; height: 100%; background: var(--meter); border-radius: inherit; transition: width .25s; }\r
.mc-budget-remain { margin-left: auto; }\r
.mc-budget[data-open="true"] .mc-budget-head > svg:last-child,\r
.mc-fold[data-open="true"] .mc-fold-head > svg:last-child { transform: rotate(180deg); }\r
.mc-budget .mc-fold-body { padding: 8px 0; }\r
.mc-budget-sub, .mc-budget-hint, .mc-budget-actions, .mc-presets, .mc-cap-row {\r
	display: flex; align-items: center; flex-wrap: wrap; gap: 8px; color: var(--muted);\r
}\r
.mc-budget-sub { justify-content: space-between; }\r
.mc-budget-sub strong { color: var(--ink); }\r
.mc-budget-hint { justify-content: space-between; }\r
.mc-budget-hint .mc-btn { color: var(--accent); background: var(--wash); }\r
.mc-presets .mc-btn { flex: 1 0 auto; padding-inline: 8px; }\r
.mc-budget-actions > [role="slider"] { flex: 1 1 200px; min-width: 0; }\r
.mc-range { flex: 1; min-width: 72px; accent-color: var(--primary); cursor: pointer; }\r
.mc-cap-input { flex: 0 1 108px; }\r
\r
/* The transcript scrolls independently. Tool output stays bounded. */\r
.mc-history { flex: 1 1 0; position: relative; container: history / size; min-height: 100px; min-width: 0; }\r
.mc-scroll {\r
	display: flex; flex-direction: column; gap: 20px; height: 100%; min-height: 0;\r
	overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; padding: 20px var(--pad);\r
}\r
.mc-scroll > * { flex: none; min-width: 0; }\r
.mc-empty, .mc-off { margin: auto; text-align: center; width: min(100%, 336px); }\r
.mc-root .mc-wave { width: 100%; height: auto; margin: 0 auto 8px; }\r
.mc-empty p { margin-top: 6px; color: var(--muted); font-size: 12.5px; }\r
.mc-suggestions { display: grid; gap: 8px; margin: 22px auto 12px; max-width: 280px; }\r
.mc-suggestions .mc-btn { gap: 12px; min-height: 42px; padding: 10px 14px; border: 1px solid var(--line); border-radius: 10px; }\r
.mc-suggestions .mc-btn:enabled:hover { border-color: color-mix(in srgb, var(--accent) 38%, transparent); background: var(--wash); }\r
.mc-suggestions svg:first-child { color: var(--accent); }\r
.mc-suggestions svg:last-child { margin-left: auto; color: var(--muted); }\r
.mc-off { display: grid; justify-items: center; gap: 14px; padding: 20px; }\r
.mc-item { font-size: 14px; line-height: 1.75; }\r
.mc-user { align-self: flex-end; max-width: 91%; }\r
.mc-bubble { white-space: pre-wrap; overflow-wrap: anywhere; }\r
.mc-user .mc-bubble { background: var(--wash); border-radius: 14px 14px 4px 14px; padding: 9px 14px; }\r
.mc-who { font-size: 13px; font-weight: 620; margin-bottom: 7px; }\r
.mc-who .mc-mark { width: 20px; height: 20px; border-radius: 6px; }\r
.mc-root .mc-copy { margin-left: auto; font-size: 11.5px; padding: 4px; min-height: 26px; color: var(--muted); }\r
.mc-copy span:empty { display: none; }\r
.mc-bubble code, .mc-tool pre, .mc-probe-out, .mc-probe-err { font-family: var(--mono); font-size: .91em; }\r
.mc-bubble span code { padding: .12em .3em; border-radius: 4px; background: var(--hover); }\r
.mc-code, .mc-tool { background: var(--tint); border: 1px solid var(--line); border-radius: 10px; overflow: hidden; }\r
.mc-code { white-space: normal; margin-block: 12px; }\r
.mc-code > div { display: flex; align-items: center; padding: 3px 10px 3px 14px; font: 12px var(--mono); color: var(--muted); border-bottom: 1px solid var(--line); }\r
.mc-code pre { tab-size: 4; padding: 12px 14px; overflow: auto; white-space: pre; font: inherit; max-height: 360px; }\r
.mc-tool { padding: 10px 12px; font-size: 12px; color: var(--muted); }\r
.mc-tool summary { cursor: pointer; }\r
.mc-tool pre, .mc-probe-out, .mc-probe-err { margin-top: 8px; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 220px; overflow: auto; }\r
.mc-tool > div { display: flex; align-items: center; gap: 6px; }\r
.mc-live { color: var(--accent); font-size: 12px; }\r
.mc-root .mc-jump {\r
	position: absolute; left: 50%; transform: translateX(-50%); bottom: 8px;\r
	font-size: 12px; color: var(--accent); background: var(--paper); border-color: var(--line);\r
	border-radius: 24px; box-shadow: 0 3px 10px #14264c12;\r
}\r
\r
/* Composer and context shortcuts */\r
.mc-compose { flex: none; padding: 0 var(--pad) 10px; }\r
.mc-context, .mc-foot { flex-wrap: wrap; color: var(--muted); font-size: 12px; }\r
.mc-context { justify-content: space-between; margin: 0 -6px 4px; }\r
.mc-context .mc-btn { padding: 4px 6px; }\r
.mc-context > :first-child { flex: 0 1 auto; max-width: 60%; }\r
.mc-context span, .mc-model span, .mc-fold-summary { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }\r
.mc-editor {\r
	border: 1px solid var(--edge); padding: 12px 10px 10px; border-radius: 15px;\r
	box-shadow: 0 2px 8px rgba(20,38,76,.045);\r
}\r
.mc-editor:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--wash); }\r
.mc-editor textarea {\r
	display: block; resize: none; font: inherit; font-size: 14px; line-height: 1.6;\r
	min-height: 54px; max-height: 160px; field-sizing: content; width: 100%;\r
	padding: 0 4px; margin: 0; color: var(--ink); background: none; border: 0; outline: none;\r
}\r
.mc-editor textarea::placeholder, .mc-input::placeholder { color: var(--muted); }\r
.mc-toolbar { justify-content: space-between; margin-top: 6px; }\r
.mc-toolbar .mc-btn { font-size: 12px; }\r
.mc-root .mc-model { padding: 4px; color: var(--muted); text-align: left; }\r
.mc-actions { flex: none; gap: 4px; margin-left: auto; }\r
.mc-toolbar .mc-send { flex: none; border-radius: 9px; min-height: 32px; white-space: nowrap; padding: 6px 10px; }\r
.mc-foot { margin: 8px 2px 0; font-size: 11px; }\r
.mc-foot > :last-child { margin-left: auto; }\r
\r
/* Settings and pending requests */\r
.mc-settings .mc-head { padding-block: 12px; border-bottom: 1px solid var(--line); }\r
.mc-settings .mc-back { margin-left: -8px; }\r
.mc-settings .mc-settings-btn { color: var(--accent); font-size: 13px; }\r
.mc-mode { padding: 0 var(--pad) 24px; overflow-y: auto; min-height: 0; }\r
.mc-section-title { margin: 20px 0 8px; color: var(--muted); font-size: 12px; font-weight: 560; }\r
.mc-mode-inner { border: 1px solid var(--line); border-radius: 12px; }\r
.mc-fold + .mc-fold { border-top: 1px solid var(--line); }\r
.mc-fold .mc-fold-head { width: 100%; gap: 10px; padding: 14px 12px; border: 0; text-align: left; }\r
.mc-fold-head > svg { color: var(--muted); }\r
.mc-fold-title { flex: none; font-size: 13px; font-weight: 550; }\r
.mc-fold-summary { color: var(--muted); font-size: 12px; margin-left: auto; }\r
.mc-fold[data-open="true"] .mc-fold-head > svg, .mc-fold[data-open="true"] .mc-fold-title { color: var(--accent); }\r
.mc-fold-body { display: flex; flex-direction: column; gap: 10px; }\r
.mc-fold > .mc-fold-body { padding: 0 12px 14px; }\r
.mc-opt-row, .mc-custom-row, .mc-card-actions, .mc-warn-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }\r
.mc-fold-body .mc-btn:not(.mc-primary, .mc-stop) { border-color: var(--line); }\r
.mc-opt-row .mc-btn, .mc-custom-row .mc-btn { font-size: 12px; }\r
.mc-fold-body .mc-btn[aria-pressed="true"] {\r
	background: var(--wash); border-color: color-mix(in srgb, var(--accent) 36%, transparent);\r
	color: var(--accent); font-weight: 550;\r
}\r
.mc-models { display: grid; grid-template-columns: minmax(0, 1fr); }\r
.mc-models .mc-btn { text-align: left; justify-content: flex-start; flex-wrap: wrap; min-height: 36px; }\r
.mc-price { margin-left: auto; font-variant-numeric: tabular-nums; font-size: 11.5px; color: var(--muted); }\r
.mc-models .mc-btn[aria-pressed="true"] .mc-price { color: inherit; }\r
.mc-custom-row .mc-input { flex: 1 1 120px; }\r
.mc-input {\r
	min-height: 34px; width: 100%; min-width: 0; border: 1px solid var(--edge); border-radius: 8px;\r
	background: var(--tint); color: inherit; font: inherit; padding: 6px 10px;\r
}\r
.mc-hint, .mc-mode-hint { color: var(--muted); font-size: 12px; }\r
.mc-reserve { margin-top: 10px; }\r
.mc-error, .mc-probe-err { color: var(--danger); white-space: pre-wrap; max-height: 140px; overflow: auto; margin: 6px 0; }\r
.mc-attention, .mc-warn { margin: 12px var(--pad) 0; max-height: 44%; flex: none; overflow: auto; }\r
.mc-card, .mc-warn { display: flex; flex-direction: column; gap: 8px; border: 1px solid var(--edge); padding: 12px; border-radius: 10px; }\r
.mc-card + .mc-card { margin-top: 8px; }\r
.mc-card .mc-card { border: 0; padding: 4px 0; margin: 0; }\r
.mc-card-title, .mc-warn-title { font-weight: 600; }\r
.mc-card-body, .mc-warn-body { white-space: pre-wrap; }\r
.mc-warn { color: var(--warn); background: color-mix(in srgb, var(--warn) 6%, transparent); font-size: 12px; }\r
.mc-warn[data-tone="danger"] { color: var(--danger); }\r
.mc-warn > *, .mc-warn [role="slider"] { flex-shrink: 0; }\r
.mc-card, .mc-warn, .mc-budget { min-width: 0; }\r
.mc-card .box-content { box-sizing: content-box; }\r
@container history (max-height: 345px) {\r
	.mc-root .mc-wave { display: none; }\r
	.mc-suggestions { margin: 12px auto 0; }\r
}\r
@container history (max-height: 255px) {\r
	.mc-empty h2, .mc-empty p { display: none; }\r
	.mc-suggestions .mc-btn { min-height: 34px; padding: 6px 12px; }\r
	.mc-suggestions { margin: 0 auto; }\r
}\r
@container muse (max-width: 350px) {\r
	.mc-head { gap: 6px; }\r
	.mc-head .mc-settings-btn > span, .mc-budget-track { display: none; }\r
	.mc-root .mc-budget-head { flex-wrap: wrap; font-size: 11.5px; gap: 5px; }\r
	.mc-toolbar:has(.mc-stop) { flex-wrap: wrap; }\r
	.mc-context > :first-child { max-width: 50%; }\r
	.mc-fold .mc-fold-head { gap: 6px; padding-inline: 9px; }\r
	.mc-fold > .mc-fold-body { padding-inline: 9px; }\r
}\r
@container muse (max-width: 270px) {\r
	.mc-head { flex-wrap: wrap; padding-block: 8px; }\r
	.mc-head strong { font-size: 14px; }\r
	.mc-budget-head > svg:first-child, .mc-context .mc-btn:nth-child(2) svg { display: none; }\r
	.mc-root .mc-budget-head { font-size: 11px; }\r
	.mc-fold .mc-fold-title { font-size: 12px; }\r
	.mc-fold-head > svg:first-child { display: none; }\r
	.mc-status { font-size: 11px; }\r
\r
	.mc-foot { font-size: 10.5px; }\r
	.mc-code pre { font-size: 12px; white-space: pre-wrap; overflow-wrap: anywhere; }\r
}\r
@media (prefers-reduced-motion: reduce) {\r
	.mc-root *, .dsw-mc-spinner { animation: none !important; transition: none !important; }\r
}\r
`;var Vl=`/* Project records share the panel's type, colour and focus tokens. */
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
`;var Wn=require("react/jsx-runtime"),Kl="conversation.input.left",Rf="dsh-muse-code-toggle",jl="muse-code",Ql="muse-code",Yl="dsh-muse-code/panel.css";function Tf(){return(0,Wn.jsxs)("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",children:[(0,Wn.jsx)("path",{d:"M2.6 13V4.2c0-.7.8-1 1.3-.55L8 7.9l4.1-4.25c.5-.52 1.3-.15 1.3.55V13",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}),(0,Wn.jsx)("circle",{cx:13.1,cy:12.4,r:1.2,fill:"currentColor"})]})}function Jl(e){let t=fr(),[n,r]=(0,xr.useState)(!1),[o,a]=(0,xr.useState)(""),s=t.enabled===!0,i=t.approvals.length+t.questions.length,l=t.budget!==null&&t.budget!==void 0&&t.budget.locked===!0,c=e?.sessionId;(0,xr.useEffect)(()=>{ct.openPanel=()=>Nr(),ct.closePanel=()=>Zl(),t.enabled&&Nr()},[]);let f=(0,xr.useCallback)(()=>{if(n)return Promise.resolve();if(l&&!s)return Nr(),Promise.resolve();let g=!s;return r(!0),a(""),Yt(jt+"/enable",{enabled:g,sessionId:c}).then(b=>{let k=b?.snapshot;k!==void 0&&ct.set({...ct.get(),...k}),g?Nr():Zl()}).catch(b=>{let k=b instanceof Error?b.message:String(b);a(k),ct.patch({lastError:k}),Nr()}).finally(()=>r(!1))},[n,s,c,l]),m=n?"\u6B63\u5728\u542F\u52A8 Muse Code\u2026":o!==""?`Muse Code \u5F00\u5173\u5931\u8D25\uFF1A${o}`:l?"\u82B1\u8D39\u4E0A\u9650\u5DF2\u9501\u5B9A\uFF1AMuse Code \u5DF2\u5F3A\u5236\u505C\u6B62\u3002\u6253\u5F00\u53F3\u4FA7\u8FB9\u680F\u9762\u677F\u63D0\u9AD8\u4E0A\u9650\u6216\u91CD\u7F6E\u82B1\u8D39\u8BB0\u5F55\u3002":s?"Muse Code \u5DF2\u5F00\u542F\uFF1A\u53F3\u4FA7\u8FB9\u680F\u663E\u793A\u5B9E\u65F6\u4F1A\u8BDD\u3002\u70B9\u51FB\u5173\u95ED\u3002":"Muse Code \u5DF2\u5173\u95ED\u3002\u70B9\u51FB\u5F00\u542F\uFF0C\u5728\u53F3\u4FA7\u8FB9\u680F\u4F7F\u7528 Muse Code\u3002";return(0,Wn.jsxs)("span",{className:"dsw-mc-toggle-wrap",children:[(0,Wn.jsxs)(gr,{size:"sm","aria-pressed":s,title:m,disabled:n,icon:n?(0,Wn.jsx)("span",{className:"dsw-mc-spinner"}):(0,Wn.jsx)(Tf,{}),iconPosition:"start",...l?{material:"tinted",className:"border-0 bg-rose-600 text-white"}:s?{material:"tinted",className:"border-0 bg-blue-600 text-white"}:{},onClick:()=>f(),children:["Muse",i>0?(0,Wn.jsx)("span",{className:"dsw-mc-badge",children:String(i)}):null]}),!s&&t.workspacePref&&(0,Wn.jsx)("button",{type:"button",className:"dsw-mc-records",title:"\u67E5\u770B\u4E0A\u6B21\u9879\u76EE\u7684\u4F1A\u8BDD\u8BB0\u5F55\uFF0C\u65E0\u9700\u542F\u52A8 Muse","aria-label":"\u67E5\u770B Muse \u4F1A\u8BDD\u8BB0\u5F55",disabled:n,onClick:()=>{ct.patch({requestRecords:!0}),Nr()},children:(0,Wn.jsx)(qe,{name:"history",size:16})})]})}function Nr(){try{as.get("sidebarRight")?.openTab?.(Ql,{params:{}})}catch(e){console.warn("[dsh-muse-code] openTab failed",e)}}function Zl(){try{let e=as.get("sidebarRight");ct.tabId!==void 0&&e?.close?.(ct.tabId)}catch(e){console.warn("[dsh-muse-code] close failed",e)}}var as;function Cf(){if(document.getElementById(Yl)!==null)return()=>{};let e=document.createElement("style");return e.id=Yl,e.textContent=[ql,Xl,Vl].join(`
`),document.head.appendChild(e),()=>{e.remove()}}function Lf(e){as=e,e.effect(Cf,"muse-code styles"),e.effect(()=>()=>{ct.source?.close(),ct.source=void 0},"muse-code sse"),e.slots.inject(Kl,()=>e.slots.register({name:Kl,id:Rf,order:-100},Jl)),e.inject(["sidebarRightTabs"],t=>{let n=t.get("sidebarRightTabs");n!==void 0&&e.effect(()=>n.register({id:jl,kind:Ql,keepMounted:!0,priority:"extension",title:()=>"Muse Code"}),"muse-code tab type")}),e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:jl,inject:t=>({sessionId:t})},os))}var Af=["slots"],Pf={store:ct,Toggle:Jl,Panel:os,ApprovalCard:Ho,QuestionCard:qo,BudgetBar:Ko,SandboxNotice:Xo,SettingsStrip:Yo};

return module.exports;}})
