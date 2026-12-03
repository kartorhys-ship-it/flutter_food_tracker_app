(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.db(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.ar(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.aU(b)
return new t(c,this)}:function(){if(t===null)t=A.aU(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.aU(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
b5(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
bW(a,b){var t,s
for(t=a.length;b<t;){s=a.charCodeAt(b)
if(s!==32&&s!==13&&!J.b5(s))break;++b}return b},
bX(a,b){var t,s,r
for(t=a.length;b>0;b=s){s=b-1
if(!(s<t))return A.p(a,s)
r=a.charCodeAt(s)
if(r!==32&&r!==13&&!J.b5(r))break}return b},
a_(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.I.prototype
return J.ae.prototype}if(typeof a=="string")return J.B.prototype
if(a==null)return J.J.prototype
if(typeof a=="boolean")return J.ad.prototype
if(Array.isArray(a))return J.i.prototype
if(typeof a=="function")return J.L.prototype
if(typeof a=="object"){if(a instanceof A.c){return a}else{return J.C.prototype}}if(!(a instanceof A.c))return J.D.prototype
return a},
d2(a){if(typeof a=="string")return J.B.prototype
if(a==null)return a
if(Array.isArray(a))return J.i.prototype
if(!(a instanceof A.c))return J.D.prototype
return a},
aX(a){return J.d2(a).gl(a)},
bL(a){return J.a_(a).gj(a)},
a1(a){return J.a_(a).h(a)},
ab:function ab(){},
ad:function ad(){},
J:function J(){},
C:function C(){},
t:function t(){},
ax:function ax(){},
D:function D(){},
L:function L(){},
i:function i(a){this.$ti=a},
ac:function ac(){},
at:function at(a){this.$ti=a},
a2:function a2(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
K:function K(){},
I:function I(){},
ae:function ae(){},
B:function B(){}},A={aL:function aL(){},
d7(a){var t,s
for(t=$.Z.length,s=0;s<t;++s)if(a===$.Z[s])return!0
return!1},
ah:function ah(a){this.a=a},
by(a){var t=A.bx(a)
if(t!=null)return t
return"minified:"+a},
l(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.a1(a)
return t},
bZ(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.p(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
bY(a){var t,s
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
t=parseFloat(a)
if(isNaN(t)){s=B.a.C(a)
if(s==="NaN"||s==="+NaN"||s==="-NaN")return t
return null}return t},
aj(a){var t,s,r,q
if(a instanceof A.c)return A.h(A.as(a),null)
t=J.a_(a)
if(t===B.f||t===B.i||u.o.b(a)){s=B.d(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.h(A.as(a),null)},
c_(a){var t,s,r
if(typeof a=="number"||A.aT(a))return J.a1(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.r)return a.h(0)
t=$.bK()
for(s=0;s<1;++s){r=t[s].J(a)
if(r!=null)return r}return"Instance of '"+A.aj(a)+"'"},
d(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.B(t,10)|55296)>>>0,t&1023|56320)}throw A.f(A.aN(a,0,1114111,null,null))},
p(a,b){if(a==null)J.aX(a)
throw A.f(A.d1(a,b))},
d1(a,b){var t,s="index"
if(!A.bq(b))return new A.q(!0,b,s,null)
t=J.aX(a)
if(b<0||b>=t)return new A.aa(t,!0,b,s,"Index out of range")
return new A.P(null,null,!0,b,s,"Value not in range")},
f(a){return A.e(a,new Error())},
e(a,b){var t
if(a==null)a=new A.T()
b.dartException=a
t=A.dd
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
dd(){return J.a1(this.dartException)},
aK(a,b){throw A.e(a,b==null?new Error():b)},
dc(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.aK(A.cA(a,b,c),t)},
cA(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.ao("'"+t+"': Cannot "+p+" "+m+l+o)},
da(a){throw A.f(new A.a7(a))},
o(a){var t,s,r,q,p,o
a=A.d9(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.ar([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.ay(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
az(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
b8(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
aM(a,b){var t=b==null,s=t?null:b.method
return new A.af(a,s,t?null:b.receiver)},
de(a){if(a==null)return new A.aw(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.y(a,a.dartException)
return A.cZ(a)},
y(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
cZ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.c.B(s,16)&8191)===10)switch(r){case 438:return A.y(a,A.aM(A.l(t)+" (Error "+r+")",null))
case 445:case 5007:A.l(t)
return A.y(a,new A.O())}}if(a instanceof TypeError){q=$.bA()
p=$.bB()
o=$.bC()
n=$.bD()
m=$.bG()
l=$.bH()
k=$.bF()
$.bE()
j=$.bJ()
i=$.bI()
h=q.i(t)
if(h!=null)return A.y(a,A.aM(A.Y(t),h))
else{h=p.i(t)
if(h!=null){h.method="call"
return A.y(a,A.aM(A.Y(t),h))}else if(o.i(t)!=null||n.i(t)!=null||m.i(t)!=null||l.i(t)!=null||k.i(t)!=null||n.i(t)!=null||j.i(t)!=null||i.i(t)!=null){A.Y(t)
return A.y(a,new A.O())}}return A.y(a,new A.an(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.R()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.y(a,new A.q(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.R()
return a},
bT(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.al().constructor.prototype):Object.create(new A.H(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.b2(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.bP(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.b2(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
bP(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.bN)}throw A.f("Error in functionType of tearoff")},
bQ(a,b,c,d){var t=A.b1
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
b2(a,b,c,d){if(c)return A.bS(a,b,d)
return A.bQ(b.length,d,a,b)},
bR(a,b,c,d){var t=A.b1,s=A.bO
switch(b?-1:a){case 0:throw A.f(new A.ak("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
bS(a,b,c){var t,s
if($.b_==null)$.b_=A.aZ("interceptor")
if($.b0==null)$.b0=A.aZ("receiver")
t=b.length
s=A.bR(t,c,a,b)
return s},
aU(a){return A.bT(a)},
bN(a,b){return A.aD(v.typeUniverse,A.as(a.a),b)},
b1(a){return a.a},
bO(a){return a.b},
aZ(a){var t,s,r,q=new A.H("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.f(A.aY("Field name "+a+" not found."))},
bw(a){return v.getIsolateTag(a)},
d0(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
d9(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
Q:function Q(){},
ay:function ay(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
O:function O(){},
af:function af(a,b,c){this.a=a
this.b=b
this.c=c},
an:function an(a){this.a=a},
aw:function aw(a){this.a=a},
r:function r(){},
a5:function a5(){},
am:function am(){},
al:function al(){},
H:function H(a,b){this.a=a
this.b=b},
ak:function ak(a){this.a=a},
aO(a,b){var t=b.c
return t==null?b.c=A.W(a,"b3",[b.x]):t},
b7(a){var t=a.w
if(t===6||t===7)return A.b7(a.x)
return t===11||t===12},
c1(a){return a.as},
aV(a){return A.aR(v.typeUniverse,a,!1)},
w(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.w(a0,t,a2,a3)
if(s===t)return a1
return A.bf(a0,s,!0)
case 7:t=a1.x
s=A.w(a0,t,a2,a3)
if(s===t)return a1
return A.be(a0,s,!0)
case 8:r=a1.y
q=A.E(a0,r,a2,a3)
if(q===r)return a1
return A.W(a0,a1.x,q)
case 9:p=a1.x
o=A.w(a0,p,a2,a3)
n=a1.y
m=A.E(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.aP(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.E(a0,k,a2,a3)
if(j===k)return a1
return A.bg(a0,l,j)
case 11:i=a1.x
h=A.w(a0,i,a2,a3)
g=a1.y
f=A.cW(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.bd(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.E(a0,e,a2,a3)
p=a1.x
o=A.w(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.aQ(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.f(A.a4("Attempted to substitute unexpected RTI kind "+a))}},
E(a,b,c,d){var t,s,r,q,p=b.length,o=A.aE(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.w(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
cX(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.aE(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.w(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
cW(a,b,c,d){var t,s=b.a,r=A.E(a,s,c,d),q=b.b,p=A.E(a,q,c,d),o=b.c,n=A.cX(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.aq()
t.a=r
t.b=p
t.c=n
return t},
ar(a,b){a[v.arrayRti]=b
return a},
bu(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.d4(t)
return a.$S()}return null},
d5(a,b){var t
if(A.b7(b))if(a instanceof A.r){t=A.bu(a)
if(t!=null)return t}return A.as(a)},
as(a){if(a instanceof A.c)return A.bo(a)
if(Array.isArray(a))return A.aF(a)
return A.aS(J.a_(a))},
aF(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
bo(a){var t=a.$ti
return t!=null?t:A.aS(a)},
aS(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.cH(a,t)},
cH(a,b){var t=a instanceof A.r?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.cm(v.typeUniverse,t.name)
b.$ccache=s
return s},
d4(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.aR(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
d3(a){return A.F(A.bo(a))},
cV(a){var t=a instanceof A.r?A.bu(a):null
if(t!=null)return t
if(u.R.b(a))return J.bL(a).a
if(Array.isArray(a))return A.aF(a)
return A.as(a)},
F(a){var t=a.r
return t==null?a.r=new A.aC(a):t},
cG(a){var t=this
t.b=A.cU(t)
return t.b(a)},
cU(a){var t,s,r,q,p
if(a===u.K)return A.cN
if(A.x(a))return A.cR
t=a.w
if(t===6)return A.cE
if(t===1)return A.bs
if(t===7)return A.cI
s=A.cT(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.x)){a.f="$i"+r
if(r==="ai")return A.cL
if(a===u.m)return A.cK
return A.cQ}}else if(t===10){q=A.d0(a.x,a.y)
p=q==null?A.bs:q
return p==null?A.bl(p):p}return A.cC},
cT(a){if(a.w===8){if(a===u.S)return A.bq
if(a===u.i||a===u.H)return A.cM
if(a===u.N)return A.cP
if(a===u.y)return A.aT}return null},
cF(a){var t=this,s=A.cB
if(A.x(t))s=A.cx
else if(t===u.K)s=A.bl
else if(A.G(t)){s=A.cD
if(t===u.t)s=A.cs
else if(t===u.v)s=A.cw
else if(t===u.u)s=A.cp
else if(t===u.n)s=A.bk
else if(t===u.I)s=A.cr
else if(t===u.z)s=A.cu}else if(t===u.S)s=A.aG
else if(t===u.N)s=A.Y
else if(t===u.y)s=A.co
else if(t===u.H)s=A.cv
else if(t===u.i)s=A.cq
else if(t===u.m)s=A.ct
t.a=s
return t.a(a)},
cC(a){var t=this
if(a==null)return A.G(t)
return A.d6(v.typeUniverse,A.d5(a,t),t)},
cE(a){if(a==null)return!0
return this.x.b(a)},
cQ(a){var t,s=this
if(a==null)return A.G(s)
t=s.f
if(a instanceof A.c)return!!a[t]
return!!J.a_(a)[t]},
cL(a){var t,s=this
if(a==null)return A.G(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.c)return!!a[t]
return!!J.a_(a)[t]},
cK(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.c)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
br(a){if(typeof a=="object"){if(a instanceof A.c)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
cB(a){var t=this
if(a==null){if(A.G(t))return a}else if(t.b(a))return a
throw A.e(A.bm(a,t),new Error())},
cD(a){var t=this
if(a==null||t.b(a))return a
throw A.e(A.bm(a,t),new Error())},
bm(a,b){return new A.U("TypeError: "+A.b9(a,A.h(b,null)))},
b9(a,b){return A.a9(a)+": type '"+A.h(A.cV(a),null)+"' is not a subtype of type '"+b+"'"},
j(a,b){return new A.U("TypeError: "+A.b9(a,b))},
cI(a){var t=this
return t.x.b(a)||A.aO(v.typeUniverse,t).b(a)},
cN(a){return a!=null},
bl(a){if(a!=null)return a
throw A.e(A.j(a,"Object"),new Error())},
cR(a){return!0},
cx(a){return a},
bs(a){return!1},
aT(a){return!0===a||!1===a},
co(a){if(!0===a)return!0
if(!1===a)return!1
throw A.e(A.j(a,"bool"),new Error())},
cp(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.e(A.j(a,"bool?"),new Error())},
cq(a){if(typeof a=="number")return a
throw A.e(A.j(a,"double"),new Error())},
cr(a){if(typeof a=="number")return a
if(a==null)return a
throw A.e(A.j(a,"double?"),new Error())},
bq(a){return typeof a=="number"&&Math.floor(a)===a},
aG(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.e(A.j(a,"int"),new Error())},
cs(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.e(A.j(a,"int?"),new Error())},
cM(a){return typeof a=="number"},
cv(a){if(typeof a=="number")return a
throw A.e(A.j(a,"num"),new Error())},
bk(a){if(typeof a=="number")return a
if(a==null)return a
throw A.e(A.j(a,"num?"),new Error())},
cP(a){return typeof a=="string"},
Y(a){if(typeof a=="string")return a
throw A.e(A.j(a,"String"),new Error())},
cw(a){if(typeof a=="string")return a
if(a==null)return a
throw A.e(A.j(a,"String?"),new Error())},
ct(a){if(A.br(a))return a
throw A.e(A.j(a,"JSObject"),new Error())},
cu(a){if(a==null)return a
if(A.br(a))return a
throw A.e(A.j(a,"JSObject?"),new Error())},
bt(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.h(a[r],b)
return t},
cS(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.bt(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.h(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
bn(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.ar([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.b.p(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.p(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.h(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.h(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.h(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.h(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.h(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
h(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.h(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.h(a.x,b)+">"
if(m===8){q=A.cY(a.x)
p=a.y
return p.length>0?q+("<"+A.bt(p,b)+">"):q}if(m===10)return A.cS(a,b)
if(m===11)return A.bn(a,b,null)
if(m===12)return A.bn(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.p(b,o)
return b[o]}return"?"},
cY(a){var t=A.bx(a)
if(t!=null)return t
return"minified:"+a},
cn(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
cm(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.aR(a,b,!1)
else if(typeof n=="number"){t=n
s=A.X(a,5,"#")
r=A.aE(t)
for(q=0;q<t;++q)r[q]=s
p=A.W(a,b,r)
o[b]=p
return p}else return n},
ck(a,b){return A.bi(a.tR,b)},
cj(a,b){return A.bi(a.eT,b)},
aR(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.bh(a,null,b,!1)
s.set(b,t)
return t},
aD(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.bh(a,b,c,!0)
r.set(c,s)
return s},
cl(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.aP(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
bh(a,b,c,d){return A.cc(A.c6(a,b,c,d))},
u(a,b){b.a=A.cF
b.b=A.cG
return b},
X(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.k(null,null)
t.w=b
t.as=c
s=A.u(a,t)
a.eC.set(c,s)
return s},
bf(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.ch(a,b,s,c)
a.eC.set(s,t)
return t},
ch(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.x(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.G(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.k(null,null)
r.w=6
r.x=b
r.as=c
return A.u(a,r)},
be(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.cf(a,b,s,c)
a.eC.set(s,t)
return t},
cf(a,b,c,d){var t,s
if(d){t=b.w
if(A.x(b)||b===u.K)return b
else if(t===1)return A.W(a,"b3",[b])
else if(b===u.P||b===u.T)return u.O}s=new A.k(null,null)
s.w=7
s.x=b
s.as=c
return A.u(a,s)},
ci(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.k(null,null)
t.w=13
t.x=b
t.as=r
s=A.u(a,t)
a.eC.set(r,s)
return s},
V(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
ce(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
W(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.V(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.k(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.u(a,s)
a.eC.set(q,r)
return r},
aP(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.V(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.k(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.u(a,p)
a.eC.set(r,o)
return o},
bg(a,b,c){var t,s,r="+"+(b+"("+A.V(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.k(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.u(a,t)
a.eC.set(r,s)
return s},
bd(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.V(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.V(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.ce(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.k(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.u(a,q)
a.eC.set(s,p)
return p},
aQ(a,b,c,d){var t,s=b.as+("<"+A.V(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.cg(a,b,c,s,d)
a.eC.set(s,t)
return t},
cg(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.aE(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.w(a,b,s,0)
n=A.E(a,c,s,0)
return A.aQ(a,o,n,c!==n)}}m=new A.k(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.u(a,m)},
c6(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
cc(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.c8(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.bb(a,s,m,l,!1)
else if(r===46)s=A.bb(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.v(a.u,a.e,l.pop()))
break
case 94:l.push(A.ci(a.u,l.pop()))
break
case 35:l.push(A.X(a.u,5,"#"))
break
case 64:l.push(A.X(a.u,2,"@"))
break
case 126:l.push(A.X(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.ca(a,l)
break
case 38:A.c9(a,l)
break
case 63:q=a.u
l.push(A.bf(q,A.v(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.be(q,A.v(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.c7(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.bc(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.cd(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.v(a.u,a.e,n)},
c8(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
bb(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.cn(t,p.x)[q]
if(o==null)A.aK('No "'+q+'" in "'+A.c1(p)+'"')
d.push(A.aD(t,p,o))}else d.push(q)
return n},
ca(a,b){var t,s=a.u,r=A.ba(a,b),q=b.pop()
if(typeof q=="string")b.push(A.W(s,q,r))
else{t=A.v(s,a.e,q)
switch(t.w){case 11:b.push(A.aQ(s,t,r,a.n))
break
default:b.push(A.aP(s,t,r))
break}}},
c7(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.ba(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.v(q,a.e,p)
r=new A.aq()
r.a=t
r.b=o
r.c=n
b.push(A.bd(q,s,r))
return
case-4:b.push(A.bg(q,b.pop(),t))
return
default:throw A.f(A.a4("Unexpected state under `()`: "+A.l(p)))}},
c9(a,b){var t=b.pop()
if(0===t){b.push(A.X(a.u,1,"0&"))
return}if(1===t){b.push(A.X(a.u,4,"1&"))
return}throw A.f(A.a4("Unexpected extended operation "+A.l(t)))},
ba(a,b){var t=b.splice(a.p)
A.bc(a.u,a.e,t)
a.p=b.pop()
return t},
v(a,b,c){if(typeof c=="string")return A.W(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.cb(a,b,c)}else return c},
bc(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.v(a,b,c[t])},
cd(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.v(a,b,c[t])},
cb(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.f(A.a4("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.f(A.a4("Bad index "+c+" for "+b.h(0)))},
d6(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.b(a,b,null,c,null)
s.set(c,t)}return t},
b(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.x(d))return!0
t=b.w
if(t===4)return!0
if(A.x(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.b(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.b(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.b(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.b(a,b.x,c,d,e))return!1
return A.b(a,A.aO(a,b),c,d,e)}if(t===6)return A.b(a,q,c,d,e)&&A.b(a,b.x,c,d,e)
if(r===7){if(A.b(a,b,c,d.x,e))return!0
return A.b(a,b,c,A.aO(a,d),e)}if(r===6)return A.b(a,b,c,q,e)||A.b(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.L)return!0
if(r===12){if(b===u.g)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.b(a,k,c,j,e)||!A.b(a,j,e,k,c))return!1}return A.bp(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.bp(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.cJ(a,b,c,d,e)}if(p&&r===10)return A.cO(a,b,c,d,e)
return!1},
bp(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.b(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.b(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.b(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.b(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.b(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
cJ(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.aD(a,b,s[p])
return A.bj(a,q,null,c,d.y,e)}return A.bj(a,b.y,null,c,d.y,e)},
bj(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.b(a,b[t],d,e[t],f))return!1
return!0},
cO(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.b(a,s[t],c,r[t],e))return!1
return!0},
G(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.x(a))if(t!==6)s=t===7&&A.G(a.x)
return s},
x(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
bi(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
aE(a){return a>0?new Array(a):v.typeUniverse.sEA},
k:function k(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
aq:function aq(){this.c=this.b=this.a=null},
aC:function aC(a){this.a=a},
ap:function ap(){},
U:function U(a){this.a=a},
b6(a,b,c){return new A.M(a,b)},
cz(a){return a.O()},
c4(a,b){return new A.aA(a,[],A.d_())},
c5(a,b,c){var t,s=new A.S(""),r=A.c4(s,b)
r.u(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
a6:function a6(){},
a8:function a8(){},
M:function M(a,b){this.a=a
this.b=b},
ag:function ag(a,b){this.a=a
this.b=b},
au:function au(){},
av:function av(a){this.b=a},
aB:function aB(){},
aA:function aA(a,b,c){this.c=a
this.a=b
this.b=c},
c2(a,b,c){var t,s=A.aF(b),r=new J.a2(b,b.length,s.F("a2<1>"))
if(!r.t())return a
if(c.length===0){s=s.c
do{t=r.d
a+=A.l(t==null?s.a(t):t)}while(r.t())}else{t=r.d
a+=A.l(t==null?s.c.a(t):t)
for(s=s.c;r.t();){t=r.d
a=a+c+A.l(t==null?s.a(t):t)}}return a},
a9(a){if(typeof a=="number"||A.aT(a)||a==null)return J.a1(a)
if(typeof a=="string")return JSON.stringify(a)
return A.c_(a)},
a4(a){return new A.a3(a)},
aY(a){return new A.q(!1,null,null,a)},
bM(a,b,c){return new A.q(!0,a,b,c)},
aN(a,b,c,d,e){return new A.P(b,c,!0,a,d,"Invalid value")},
c0(a,b,c){if(a>c)throw A.f(A.aN(a,0,c,"start",null))
if(a>b||b>c)throw A.f(A.aN(b,a,c,"end",null))
return b},
bU(a,b,c){var t,s
if(A.d7(a))return b+"..."+c
t=new A.S(b)
B.b.p($.Z,a)
try{s=t
s.a=A.c2(s.a,a,", ")}finally{if(0>=$.Z.length)return A.p($.Z,-1)
$.Z.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
a:function a(){},
a3:function a3(a){this.a=a},
T:function T(){},
q:function q(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
P:function P(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
aa:function aa(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ao:function ao(a){this.a=a},
a7:function a7(a){this.a=a},
R:function R(){},
N:function N(){},
c:function c(){},
S:function S(a){this.a=a},
d8(){var t,s=new A.aJ()
if(typeof s=="function")A.aK(A.aY("Attempting to rewrap a JS function."))
t=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.cy,s)
t[$.aW()]=s
v.G.foodTrackerEvaluateRule=t},
aJ:function aJ(){},
bx(a){return v.mangledGlobalNames[a]},
db(a){throw A.e(new A.ah("Field '"+a+"' has been assigned during initialization."),new Error())},
bV(a){return a},
cy(a,b,c,d){u.Z.a(a)
A.aG(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.aL.prototype={}
J.ab.prototype={
h(a){return"Instance of '"+A.aj(a)+"'"},
gj(a){return A.F(A.aS(this))}}
J.ad.prototype={
h(a){return String(a)},
gj(a){return A.F(u.y)},
$in:1,
$iaH:1}
J.J.prototype={
h(a){return"null"},
$in:1}
J.C.prototype={$iA:1}
J.t.prototype={
h(a){return String(a)}}
J.ax.prototype={}
J.D.prototype={}
J.L.prototype={
h(a){var t=a[$.bz()]
if(t==null)t=a[$.aW()]
if(t==null)return this.E(a)
return"JavaScript function for "+J.a1(t)},
$iz:1}
J.i.prototype={
p(a,b){A.aF(a).c.a(b)
a.$flags&1&&A.dc(a,29)
a.push(b)},
h(a){return A.bU(a,"[","]")},
gl(a){return a.length},
$ib4:1,
$iai:1}
J.ac.prototype={
J(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.aj(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.at.prototype={}
J.a2.prototype={
t(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.da(r)
throw A.f(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0}}
J.K.prototype={
h(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
B(a,b){var t
if(a>0)t=this.G(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
G(a,b){return b>31?0:a>>>b},
gj(a){return A.F(u.H)},
$ia0:1}
J.I.prototype={
gj(a){return A.F(u.S)},
$in:1,
$iaI:1}
J.ae.prototype={
gj(a){return A.F(u.i)},
$in:1}
J.B.prototype={
k(a,b,c){return a.substring(b,A.c0(b,c,a.length))},
C(a){var t,s,r,q=a.trim(),p=q.length
if(p===0)return q
if(0>=p)return A.p(q,0)
if(q.charCodeAt(0)===133){t=J.bW(q,1)
if(t===p)return""}else t=0
s=p-1
if(!(s>=0))return A.p(q,s)
r=q.charCodeAt(s)===133?J.bX(q,s):p
if(t===0&&r===p)return q
return q.substring(t,r)},
h(a){return a},
gj(a){return A.F(u.N)},
gl(a){return a.length},
$in:1,
$im:1}
A.ah.prototype={
h(a){return"LateInitializationError: "+this.a}}
A.Q.prototype={}
A.ay.prototype={
i(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.O.prototype={
h(a){return"Null check operator used on a null value"}}
A.af.prototype={
h(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.an.prototype={
h(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.aw.prototype={
h(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.r.prototype={
h(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.by(s==null?"unknown":s)+"'"},
$iz:1,
gM(){return this},
$C:"$1",
$R:1,
$D:null}
A.a5.prototype={$C:"$2",$R:2}
A.am.prototype={}
A.al.prototype={
h(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.by(t)+"'"}}
A.H.prototype={
h(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.aj(this.a)+"'")}}
A.ak.prototype={
h(a){return"RuntimeError: "+this.a}}
A.k.prototype={
F(a){return A.aD(v.typeUniverse,this,a)},
N(a){return A.cl(v.typeUniverse,this,a)}}
A.aq.prototype={}
A.aC.prototype={
h(a){return A.h(this.a,null)}}
A.ap.prototype={
h(a){return this.a}}
A.U.prototype={}
A.a6.prototype={}
A.a8.prototype={}
A.M.prototype={
h(a){var t=A.a9(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.ag.prototype={
h(a){return"Cyclic error in JSON stringify"}}
A.au.prototype={
H(a,b){var t=A.c5(a,this.gI().b,null)
return t},
gI(){return B.j}}
A.av.prototype={}
A.aB.prototype={
L(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.a.k(a,s,r)
s=r+1
p=A.d(92)
t.a+=p
p=A.d(117)
t.a+=p
p=A.d(100)
t.a+=p
p=q>>>8&15
p=A.d(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.d(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.d(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.a.k(a,s,r)
s=r+1
p=A.d(92)
t.a+=p
switch(q){case 8:p=A.d(98)
t.a+=p
break
case 9:p=A.d(116)
t.a+=p
break
case 10:p=A.d(110)
t.a+=p
break
case 12:p=A.d(102)
t.a+=p
break
case 13:p=A.d(114)
t.a+=p
break
default:p=A.d(117)
t.a+=p
p=A.d(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.d(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.d(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.a.k(a,s,r)
s=r+1
p=A.d(92)
t.a+=p
p=A.d(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.a.k(a,s,n)},
v(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.f(new A.ag(a,null))}B.b.p(t,a)},
u(a){var t,s,r,q,p=this
if(p.D(a))return
p.v(a)
try{t=p.b.$1(a)
if(!p.D(t)){r=A.b6(a,null,p.gA())
throw A.f(r)}r=p.a
if(0>=r.length)return A.p(r,-1)
r.pop()}catch(q){s=A.de(q)
r=A.b6(a,s,p.gA())
throw A.f(r)}},
D(a){var t,s=this
if(typeof a=="number"){if(!isFinite(a))return!1
s.c.a+=B.h.h(a)
return!0}else if(a===!0){s.c.a+="true"
return!0}else if(a===!1){s.c.a+="false"
return!0}else if(a==null){s.c.a+="null"
return!0}else if(typeof a=="string"){t=s.c
t.a+='"'
s.L(a)
t.a+='"'
return!0}else if(u.j.b(a)){s.v(a)
s.K(a)
t=s.a
if(0>=t.length)return A.p(t,-1)
t.pop()
return!0}else return!1},
K(a){var t,s,r=this.c
r.a+="["
t=a.length
if(t!==0){if(0>=t)return A.p(a,0)
this.u(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.u(a[s])}}r.a+="]"}}
A.aA.prototype={
gA(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.a.prototype={}
A.a3.prototype={
h(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.a9(t)
return"Assertion failed"}}
A.T.prototype={}
A.q.prototype={
gn(){return"Invalid argument"+(!this.a?"(s)":"")},
gm(){return""},
h(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.gn()+r+p
if(!t.a)return o
return o+t.gm()+": "+A.a9(t.gq())},
gq(){return this.b}}
A.P.prototype={
gq(){return A.bk(this.b)},
gn(){return"RangeError"},
gm(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.l(r):""
else if(r==null)t=": Not greater than or equal to "+A.l(s)
else if(r>s)t=": Not in inclusive range "+A.l(s)+".."+A.l(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.l(s)
return t}}
A.aa.prototype={
gq(){return A.aG(this.b)},
gn(){return"RangeError"},
gm(){if(A.aG(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gl(a){return this.f}}
A.ao.prototype={
h(a){return"Unsupported operation: "+this.a}}
A.a7.prototype={
h(a){return"Concurrent modification during iteration: "+A.a9(this.a)+"."}}
A.R.prototype={
h(a){return"Stack Overflow"},
$ia:1}
A.N.prototype={
h(a){return"null"}}
A.c.prototype={$ic:1,
h(a){return"Instance of '"+A.aj(this)+"'"},
gj(a){return A.d3(this)},
toString(){return this.h(this)}}
A.S.prototype={
gl(a){return this.a.length},
h(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ic3:1}
A.aJ.prototype={
$2(a,b){var t,s,r,q,p=null
A.Y(a)
A.Y(b)
A:{if("name"===a){t=B.a.C(b)
s=t.length===0?p:t
break A}if("price"===a){r=A.bY(b)
s=r!=null&&isFinite(r)&&r>=0?r:p
break A}if("people"===a){q=A.bZ(b,p)
s=q!=null&&q>=1&&q<=2147483647?q:p
break A}s=A.aK(A.bM(A.bV(a),"rule",p))}return B.e.H(s,p)},
$S:0};(function aliases(){var t=J.t.prototype
t.E=t.h})();(function installTearOffs(){var t=hunkHelpers._static_1
t(A,"d_","cz",1)})();(function inheritance(){var t=hunkHelpers.inherit,s=hunkHelpers.inheritMany
t(A.c,null)
s(A.c,[A.aL,J.ab,A.Q,J.a2,A.a,A.ay,A.aw,A.r,A.k,A.aq,A.aC,A.a6,A.a8,A.aB,A.R,A.N,A.S])
s(J.ab,[J.ad,J.J,J.C,J.K,J.B])
s(J.C,[J.t,J.i])
s(J.t,[J.ax,J.D,J.L])
t(J.ac,A.Q)
t(J.at,J.i)
s(J.K,[J.I,J.ae])
s(A.a,[A.ah,A.T,A.af,A.an,A.ak,A.ap,A.M,A.a3,A.q,A.ao,A.a7])
t(A.O,A.T)
s(A.r,[A.a5,A.am])
s(A.am,[A.al,A.H])
t(A.U,A.ap)
t(A.ag,A.M)
t(A.au,A.a6)
t(A.av,A.a8)
t(A.aA,A.aB)
s(A.q,[A.P,A.aa])
t(A.aJ,A.a5)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{aI:"int",bv:"double",a0:"num",m:"String",aH:"bool",N:"Null",ai:"List",c:"Object",dh:"Map",A:"JSObject"},mangledNames:{},types:["m(m,m)","@(@)"],arrayRti:Symbol("$ti")}
A.ck(v.typeUniverse,JSON.parse('{"L":"t","ax":"t","D":"t","ad":{"aH":[],"n":[]},"J":{"n":[]},"C":{"A":[]},"t":{"A":[]},"i":{"ai":["1"],"A":[],"b4":["1"]},"ac":{"Q":[]},"at":{"i":["1"],"ai":["1"],"A":[],"b4":["1"]},"K":{"a0":[]},"I":{"aI":[],"a0":[],"n":[]},"ae":{"a0":[],"n":[]},"B":{"m":[],"n":[]},"ah":{"a":[]},"O":{"a":[]},"af":{"a":[]},"an":{"a":[]},"r":{"z":[]},"a5":{"z":[]},"am":{"z":[]},"al":{"z":[]},"H":{"z":[]},"ak":{"a":[]},"ap":{"a":[]},"U":{"a":[]},"M":{"a":[]},"ag":{"a":[]},"a3":{"a":[]},"T":{"a":[]},"q":{"a":[]},"P":{"a":[]},"aa":{"a":[]},"ao":{"a":[]},"a7":{"a":[]},"R":{"a":[]},"S":{"c3":[]}}'))
A.cj(v.typeUniverse,JSON.parse('{"a6":2,"a8":2}'))
var u=(function rtii(){var t=A.aV
return{C:t("a"),Z:t("z"),s:t("i<m>"),b:t("i<@>"),T:t("J"),m:t("A"),g:t("L"),j:t("ai<@>"),P:t("N"),K:t("c"),L:t("di"),N:t("m"),R:t("n"),o:t("D"),y:t("aH"),i:t("bv"),S:t("aI"),O:t("b3<N>?"),z:t("A?"),X:t("c?"),v:t("m?"),u:t("aH?"),I:t("bv?"),t:t("aI?"),n:t("a0?"),H:t("a0")}})();(function constants(){B.f=J.ab.prototype
B.b=J.i.prototype
B.c=J.I.prototype
B.h=J.K.prototype
B.a=J.B.prototype
B.i=J.C.prototype
B.d=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.e=new A.au()
B.j=new A.av(null)})();(function staticFields(){$.Z=A.ar([],A.aV("i<c>"))
$.b0=null
$.b_=null})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"dg","bz",()=>A.bw("_$dart_dartClosure"))
t($,"df","aW",()=>A.bw("_$dart_dartClosure_dartJSInterop"))
t($,"du","bK",()=>A.ar([new J.ac()],A.aV("i<Q>")))
t($,"dj","bA",()=>A.o(A.az({
toString:function(){return"$receiver$"}})))
t($,"dk","bB",()=>A.o(A.az({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"dl","bC",()=>A.o(A.az(null)))
t($,"dm","bD",()=>A.o(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"dq","bG",()=>A.o(A.az(void 0)))
t($,"dr","bH",()=>A.o(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"dp","bF",()=>A.o(A.b8(null)))
t($,"dn","bE",()=>A.o(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"dt","bJ",()=>A.o(A.b8(void 0)))
t($,"ds","bI",()=>A.o(function(){try{(void 0).$method$}catch(s){return s.message}}()))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}}()
hunkHelpers.setOrUpdateInterceptorsByTag({})
hunkHelpers.setOrUpdateLeafTags({})})()
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.d8
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()