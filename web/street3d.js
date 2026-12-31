(()=>{var df=Object.defineProperty;var ff=(s,t)=>{for(var e in t)df(s,e,{get:t[e],enumerable:!0})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var gu=0,ac=1,_u=2;var Oi=1,xu=2,Rs=3,Vn=0,Ge=1,ze=2,Bi=0,Cs=1,oc=2,lc=3,cc=4,vu=5;var zi=100,yu=101,Mu=102,Su=103,bu=104,wu=200,Eu=201,Tu=202,Au=203,hc=204,uc=205,Ru=206,Cu=207,Iu=208,Pu=209,Lu=210,Du=211,Nu=212,Uu=213,Fu=214,Na=0,Ua=1,Fa=2,us=3,Oa=4,Ba=5,za=6,ka=7,Dr=0,Ou=1,Bu=2,xn=0,dc=1,fc=2,pc=3,mc=4,gc=5,_c=6,xc=7;var vc=300,si=301,vi=302,Nr=303,Ur=304,Ha=1e3,Fn=1001,Va=1002,Pe=1003,vo=1004;var yc=1005;var je=1006,zu=1007;var ki=1008;var rn=1009,Mc=1010,Sc=1011,Is=1012,yo=1013,In=1014,dn=1015,Pn=1016,Mo=1017,So=1018,Hi=1020,bc=35902,wc=35899,Ec=1021,Tc=1022,Ln=1023,Bn=1026,Gn=1027,bo=1028,wo=1029,yi=1030,Eo=1031;var To=1033,Fr=33776,Or=33777,Br=33778,zr=33779,Ao=35840,Ro=35841,Co=35842,Io=35843,Po=36196,Lo=37492,Do=37496,No=37488,Uo=37489,kr=37490,Fo=37491,Oo=37808,Bo=37809,zo=37810,ko=37811,Ho=37812,Vo=37813,Go=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,Zo=37819,Jo=37820,$o=37821,Ko=36492,Qo=36494,jo=36495,tl=36283,el=36284,Hr=36285,nl=36286;var Ks=2300,Ga=2301,La=2302,Jl=2303,$l=2400,Kl=2401,Ql=2402;var ku=3200;var Vr=0,Hu=1,ri="",Ue="srgb",Qs="srgb-linear",js="linear",me="srgb";var Da=7680;var Vu=519,Gu=512,Wu=513,Xu=514,Ac=515,qu=516,Yu=517,Rc=518,Cc=519,Ic=35044;var Pc="300 es",mn=2e3,ds=2001;function pf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var mf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mf.Float16Array=Float16Array);function gf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zu(){let s=tr("canvas");return s.style.display="block",s}var Ph={},fs=null;function er(...s){let t="THREE."+s.shift();fs?fs("log",t,...s):console.log(t,...s)}function Ju(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Jt(...s){s=Ju(s);let t="THREE."+s.shift();if(fs)fs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Xt(...s){s=Ju(s);let t="THREE."+s.shift();if(fs)fs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function On(...s){let t=s.join(" ");t in Ph||(Ph[t]=!0,Jt(...s))}function $u(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ku={[Na]:Na,[Fa]:za,[Oa]:Oa,[us]:Ba,[Ua]:Ua,[za]:Fa,[ka]:ka,[Ba]:us},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ml=Math.PI/180,Wa=180/Math.PI;function Mi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[s&255]+qe[s>>8&255]+qe[s>>16&255]+qe[s>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function oe(s,t,e){return Math.max(t,Math.min(e,s))}function _f(s,t){return(s%t+t)%t}function Sl(s,t,e){return(1-e)*s+e*t}function il(s){return Math.pow(2,Math.floor(Math.log2(s)))}function sl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ju(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Oc=class Oc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oc.prototype.isVector2=!0;var lt=Oc,Se=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],d=n[i+2],p=n[i+3],h=r[a+0],f=r[a+1],u=r[a+2],v=r[a+3];if(p!==v||l!==h||c!==f||d!==u){let m=l*h+c*f+d*u+p*v;m<0&&(h=-h,f=-f,u=-u,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),x=Math.sin(y);g=Math.sin(g*y)/x,o=Math.sin(o*y)/x,l=l*g+h*o,c=c*g+f*o,d=d*g+u*o,p=p*g+v*o}else{l=l*g+h*o,c=c*g+f*o,d=d*g+u*o,p=p*g+v*o;let y=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=y,c*=y,d*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],p=r[a],h=r[a+1],f=r[a+2],u=r[a+3];return t[e]=o*u+d*p+l*f-c*h,t[e+1]=l*u+d*h+c*p-o*f,t[e+2]=c*u+d*f+o*h-l*p,t[e+3]=d*u-o*p-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),p=o(r/2),h=l(n/2),f=l(i/2),u=l(r/2);switch(a){case"XYZ":this._x=h*d*p+c*f*u,this._y=c*f*p-h*d*u,this._z=c*d*u+h*f*p,this._w=c*d*p-h*f*u;break;case"YXZ":this._x=h*d*p+c*f*u,this._y=c*f*p-h*d*u,this._z=c*d*u-h*f*p,this._w=c*d*p+h*f*u;break;case"ZXY":this._x=h*d*p-c*f*u,this._y=c*f*p+h*d*u,this._z=c*d*u+h*f*p,this._w=c*d*p-h*f*u;break;case"ZYX":this._x=h*d*p-c*f*u,this._y=c*f*p+h*d*u,this._z=c*d*u-h*f*p,this._w=c*d*p+h*f*u;break;case"YZX":this._x=h*d*p+c*f*u,this._y=c*f*p+h*d*u,this._z=c*d*u-h*f*p,this._w=c*d*p-h*f*u;break;case"XZY":this._x=h*d*p-c*f*u,this._y=c*f*p-h*d*u,this._z=c*d*u+h*f*p,this._w=c*d*p+h*f*u;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],p=e[10],h=n+o+p;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(d-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+i*c-r*l,this._y=i*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-i*o,this._w=a*d-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bc=class Bc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),d=2*(o*e-r*i),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*d,this.y=n+l*d+o*c-r*p,this.z=i+l*p+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bc.prototype.isVector3=!0;var N=Bc,bl=new N,Lh=new Se,zc=class zc{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],p=n[7],h=n[2],f=n[5],u=n[8],v=i[0],m=i[3],g=i[6],y=i[1],x=i[4],b=i[7],C=i[2],E=i[5],_=i[8];return r[0]=a*v+o*y+l*C,r[3]=a*m+o*x+l*E,r[6]=a*g+o*b+l*_,r[1]=c*v+d*y+p*C,r[4]=c*m+d*x+p*E,r[7]=c*g+d*b+p*_,r[2]=h*v+f*y+u*C,r[5]=h*m+f*x+u*E,r[8]=h*g+f*b+u*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=d*a-o*c,h=o*l-d*r,f=c*r-a*l,u=e*p+n*h+i*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/u;return t[0]=p*v,t[1]=(i*c-d*n)*v,t[2]=(o*n-i*a)*v,t[3]=h*v,t[4]=(d*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wl.makeScale(t,e)),this}rotate(t){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zc.prototype.isMatrix3=!0;var Kt=zc,wl=new Kt,Dh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xf(){let s={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?js:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qs]:{primaries:t,whitePoint:n,transfer:js,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}var ue=xf();function ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var qi,Xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qi===void 0&&(qi=tr("canvas")),qi.width=t.width,qi.height=t.height;let i=qi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vf=0,ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(El(i[a].image)):r.push(El(i[a]))}else r=El(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function El(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var yf=0,Tl=new N,tn=class s extends zn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Fn,i=Fn,r=je,a=ki,o=Ln,l=rn,c=s.DEFAULT_ANISOTROPY,d=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Mi(),this.name="",this.source=new ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ha:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ha:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=vc;tn.DEFAULT_ANISOTROPY=1;var kc=class kc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],d=l[4],p=l[8],h=l[1],f=l[5],u=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(d-h)<.01&&Math.abs(p-v)<.01&&Math.abs(u-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(p+v)<.1&&Math.abs(u+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,b=(f+1)/2,C=(g+1)/2,E=(d+h)/4,_=(p+v)/4,M=(u+m)/4;return x>b&&x>C?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=_/n):b>C?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=E/i,r=M/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=_/r,i=M/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-u)*(m-u)+(p-v)*(p-v)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(m-u)/y,this.y=(p-v)/y,this.z=(h-d)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;var be=kc,qa=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ps(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nr=class extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xo=class xo{constructor(t,e,n,i,r,a,o,l,c,d,p,h,f,u,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,d,p,h,f,u,v,m)}set(t,e,n,i,r,a,o,l,c,d,p,h,f,u,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=p,g[14]=h,g[3]=f,g[7]=u,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let h=a*d,f=a*p,u=o*d,v=o*p;e[0]=l*d,e[4]=-l*p,e[8]=c,e[1]=f+u*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=u+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*d,f=l*p,u=c*d,v=c*p;e[0]=h+v*o,e[4]=u*o-f,e[8]=a*c,e[1]=a*p,e[5]=a*d,e[9]=-o,e[2]=f*o-u,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*d,f=l*p,u=c*d,v=c*p;e[0]=h-v*o,e[4]=-a*p,e[8]=u+f*o,e[1]=f+u*o,e[5]=a*d,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*d,f=a*p,u=o*d,v=o*p;e[0]=l*d,e[4]=u*c-f,e[8]=h*c+v,e[1]=l*p,e[5]=v*c+h,e[9]=f*c-u,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,u=o*l,v=o*c;e[0]=l*d,e[4]=v-h*p,e[8]=u*p+f,e[1]=p,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*p+u,e[10]=h-v*p}else if(t.order==="XZY"){let h=a*l,f=a*c,u=o*l,v=o*c;e[0]=l*d,e[4]=-p,e[8]=c*d,e[1]=h*p+v,e[5]=a*d,e[9]=f*p-u,e[2]=u*p-f,e[6]=o*d,e[10]=v*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mf,t,Sf)}lookAt(t,e,n){let i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),li.crossVectors(n,an),li.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),li.crossVectors(n,an)),li.normalize(),ea.crossVectors(an,li),i[0]=li.x,i[4]=ea.x,i[8]=an.x,i[1]=li.y,i[5]=ea.y,i[9]=an.y,i[2]=li.z,i[6]=ea.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],p=n[5],h=n[9],f=n[13],u=n[2],v=n[6],m=n[10],g=n[14],y=n[3],x=n[7],b=n[11],C=n[15],E=i[0],_=i[4],M=i[8],w=i[12],S=i[1],A=i[5],P=i[9],I=i[13],D=i[2],O=i[6],B=i[10],z=i[14],W=i[3],V=i[7],U=i[11],J=i[15];return r[0]=a*E+o*S+l*D+c*W,r[4]=a*_+o*A+l*O+c*V,r[8]=a*M+o*P+l*B+c*U,r[12]=a*w+o*I+l*z+c*J,r[1]=d*E+p*S+h*D+f*W,r[5]=d*_+p*A+h*O+f*V,r[9]=d*M+p*P+h*B+f*U,r[13]=d*w+p*I+h*z+f*J,r[2]=u*E+v*S+m*D+g*W,r[6]=u*_+v*A+m*O+g*V,r[10]=u*M+v*P+m*B+g*U,r[14]=u*w+v*I+m*z+g*J,r[3]=y*E+x*S+b*D+C*W,r[7]=y*_+x*A+b*O+C*V,r[11]=y*M+x*P+b*B+C*U,r[15]=y*w+x*I+b*z+C*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],p=t[6],h=t[10],f=t[14],u=t[3],v=t[7],m=t[11],g=t[15],y=l*f-c*h,x=o*f-c*p,b=o*h-l*p,C=a*f-c*d,E=a*h-l*d,_=a*p-o*d;return e*(v*y-m*x+g*b)-n*(u*y-m*C+g*E)+i*(u*x-v*C+g*_)-r*(u*b-v*E+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(r*d-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=t[9],h=t[10],f=t[11],u=t[12],v=t[13],m=t[14],g=t[15],y=e*o-n*a,x=e*l-i*a,b=e*c-r*a,C=n*l-i*o,E=n*c-r*o,_=i*c-r*l,M=d*v-p*u,w=d*m-h*u,S=d*g-f*u,A=p*m-h*v,P=p*g-f*v,I=h*g-f*m,D=y*I-x*P+b*A+C*S-E*w+_*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(o*I-l*P+c*A)*O,t[1]=(i*P-n*I-r*A)*O,t[2]=(v*_-m*E+g*C)*O,t[3]=(h*E-p*_-f*C)*O,t[4]=(l*S-a*I-c*w)*O,t[5]=(e*I-i*S+r*w)*O,t[6]=(m*b-u*_-g*x)*O,t[7]=(d*_-h*b+f*x)*O,t[8]=(a*P-o*S+c*M)*O,t[9]=(n*S-e*P-r*M)*O,t[10]=(u*E-v*b+g*y)*O,t[11]=(p*b-d*E-f*y)*O,t[12]=(o*w-a*A-l*M)*O,t[13]=(e*A-n*w+i*M)*O,t[14]=(v*x-u*C-m*y)*O,t[15]=(d*C-p*x+h*y)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*a,0,c*l-i*o,d*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,p=o+o,h=r*c,f=r*d,u=r*p,v=a*d,m=a*p,g=o*p,y=l*c,x=l*d,b=l*p,C=n.x,E=n.y,_=n.z;return i[0]=(1-(v+g))*C,i[1]=(f+b)*C,i[2]=(u-x)*C,i[3]=0,i[4]=(f-b)*E,i[5]=(1-(h+g))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(u+x)*_,i[9]=(m-y)*_,i[10]=(1-(h+v))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Yi.set(i[0],i[1],i[2]).length(),o=Yi.set(i[4],i[5],i[6]).length(),l=Yi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),bn.copy(this);let c=1/a,d=1/o,p=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=d,bn.elements[5]*=d,bn.elements[6]*=d,bn.elements[8]*=p,bn.elements[9]*=p,bn.elements[10]*=p,e.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=mn,l=!1){let c=this.elements,d=2*r/(e-t),p=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),u,v;if(l)u=r/(a-r),v=a*r/(a-r);else if(o===mn)u=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ds)u=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=mn,l=!1){let c=this.elements,d=2/(e-t),p=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),u,v;if(l)u=1/(a-r),v=a/(a-r);else if(o===mn)u=-2/(a-r),v=-(a+r)/(a-r);else if(o===ds)u=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};xo.prototype.isMatrix4=!0;var re=xo,Yi=new N,bn=new re,Mf=new N(0,0,0),Sf=new N(1,1,1),li=new N,ea=new N,an=new N,Uh=new re,Fh=new Se,sn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],d=i[9],p=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bf=0,Oh=new N,Zi=new Se,Jn=new re,na=new N,zs=new N,wf=new N,Ef=new Se,Bh=new N(1,0,0),zh=new N(0,1,0),kh=new N(0,0,1),Hh={type:"added"},Tf={type:"removed"},Ji={type:"childadded",child:null},Al={type:"childremoved",child:null},Rl=!0,Cl=!0,en=class s extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new sn,n=new Se,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new Kt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Rl,this.matrixWorldAutoUpdate=Cl,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(zh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Oh.copy(t).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(zh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(zs,na,this.up):Jn.lookAt(na,zs,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(Jn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hh),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hh),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),p=a(t.shapes),h=a(t.skeletons),f=a(t.animations),u=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),u.length>0&&(n.nodes=u)}return n.object=i,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl=t}};en.DEFAULT_UP=new N(0,1,0);var Rn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Af={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=d.position.distanceTo(p.position),f=.02,u=.005;c.inputState.pinching&&h>f+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Af)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Il(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=_f(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Il(a,r,t+1/3),this.g=Il(a,r,t),this.b=Il(a,r,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ue.workingToColorSpace(Ye.copy(this),t),Math.round(oe(Ye.r*255,0,255))*65536+Math.round(oe(Ye.g*255,0,255))*256+Math.round(oe(Ye.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Ye.copy(this),e);let n=Ye.r,i=Ye.g,r=Ye.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=d<=.5?p/(a+o):p/(2-a-o),a){case n:l=(i-r)/p+(i<r?6:0);break;case i:l=(r-n)/p+2;break;case r:l=(n-i)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Ue){ue.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,i=Ye.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(Ti),wn.s===0&&(wn.h=Ti.h),Ti.s===0&&(Ti.h=wn.h);let n=Sl(wn.h,Ti.h,e),i=Sl(wn.s,Ti.s,e),r=Sl(wn.l,Ti.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Pt;Pt.NAMES=td;var ir=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},En=new N,$n=new N,Pl=new N,Kn=new N,$i=new N,Ki=new N,Vh=new N,Ll=new N,Dl=new N,Nl=new N,Ul=new be,Fl=new be,Ol=new be,_s=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),En.subVectors(t,e),i.cross(En);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){En.subVectors(i,e),$n.subVectors(n,e),Pl.subVectors(t,e);let a=En.dot(En),o=En.dot($n),l=En.dot(Pl),c=$n.dot($n),d=$n.dot(Pl),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,f=(c*l-o*d)*h,u=(a*d-o*l)*h;return r.set(1-f-u,u,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(t,e,n,i){return En.subVectors(n,e),$n.subVectors(t,e),En.cross($n).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),En.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;$i.subVectors(i,n),Ki.subVectors(r,n),Ll.subVectors(t,n);let l=$i.dot(Ll),c=Ki.dot(Ll);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,i);let d=$i.dot(Dl),p=Ki.dot(Dl);if(d>=0&&p<=d)return e.copy(i);let h=l*p-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector($i,a);Nl.subVectors(t,r);let f=$i.dot(Nl),u=Ki.dot(Nl);if(u>=0&&f<=u)return e.copy(r);let v=f*c-l*u;if(v<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ki,o);let m=d*u-f*p;if(m<=0&&p-d>=0&&f-u>=0)return Vh.subVectors(r,i),o=(p-d)/(p-d+(f-u)),e.copy(i).addScaledVector(Vh,o);let g=1/(m+v+h);return a=v*g,o=h*g,e.copy(n).addScaledVector($i,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),sa.subVectors(this.max,ks),Qi.subVectors(t.a,ks),ji.subVectors(t.b,ks),ts.subVectors(t.c,ks),!Bl(Rf,Qi,ji,ts,sa)))return!1;ci.subVectors(ji,Qi),hi.subVectors(ts,ji),Ai.subVectors(Qi,ts);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ai.z,Ai.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ai.z,0,-Ai.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ai.y,Ai.x,0];return Bl(e,Qi,ji,ts,sa)?(ra.crossVectors(ci,hi),e=[ra.x,ra.y,ra.z],Bl(e,Qi,ji,ts,sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new N,new N,new N,new N,new N,new N,new N,new N],Tn=new N,ia=new kn,Qi=new N,ji=new N,ts=new N,ci=new N,hi=new N,Ai=new N,ks=new N,sa=new N,ra=new N,Ri=new N,Rf=[1,0,0,0,1,0,0,0,1];function Bl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ri.fromArray(s,r);let o=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),d=n.dot(Ri);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Oe=new N,aa=new lt,Cf=0,_n=class extends zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ic,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?sl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ju(t,this.array)}};var Pi=class extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ei=class extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}},If=new kn,Hs=new N,zl=new N,di=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):If.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(zl)),this.expandByPoint(Hs.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pf=0,pn=new re,kl=new en,es=new N,on=new kn,Vs=new kn,Nn=new N,oa=new N,la=new N,Ae=class s extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pf(t)?ei:Pi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,on.min),la.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(la)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(oa.addVectors(on.min,Vs.min),la.addVectors(on.max,Vs.max),on.expandByPoint(oa),on.expandByPoint(la)):(on.expandByPoint(Vs.min),on.expandByPoint(Vs.max))}on.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Nn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Nn.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(t,c),Nn.add(es)),i=Math.max(i,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new N,l[w]=new N;let d=new N,p=new N,h=new N,f=new lt,u=new lt,v=new lt,m=new N,g=new N;function y(w,S,A){c[w]=c[S]=c[A]=1,d.fromBufferAttribute(n,w),p.fromBufferAttribute(n,S),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,w),u.fromBufferAttribute(r,S),v.fromBufferAttribute(r,A),p.sub(d),h.sub(d),u.sub(f),v.sub(f);let P=1/(u.x*v.y-v.x*u.y);isFinite(P)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(h,-u.y).multiplyScalar(P),g.copy(h).multiplyScalar(u.x).addScaledVector(p,-v.x).multiplyScalar(P),o[w].add(m),o[S].add(m),o[A].add(m),l[w].add(g),l[S].add(g),l[A].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let w=0,S=x.length;w<S;++w){let A=x[w],P=A.start,I=A.count;for(let D=P,O=Math.min(t.count,P+I);D<O;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new N,C=new N,E=new N,_=new N;function M(w){E.fromBufferAttribute(i,w),_.copy(E);let S=o[w];b.copy(S),b.sub(E.multiplyScalar(E.dot(S))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),C.crossVectors(_,S);let P=C.dot(l[w])<0?-1:1;a.setXYZW(w,b.x,b.y,b.z,P)}for(let w=0,S=n.count;w<S;++w)c[w]&&M(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,d=new N,p=new N;if(t)for(let h=0,f=t.count;h<f;h+=3){let u=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,u),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),d.subVectors(a,r),p.subVectors(i,r),d.cross(p),o.fromBufferAttribute(n,u),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),p.subVectors(i,r),d.cross(p),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Nn.fromBufferAttribute(t,e),Nn.normalize(),t.setXYZ(e,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,p=o.normalized,h=new c.constructor(l.length*d),f=0,u=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*d;for(let g=0;g<d;g++)h[u++]=c[f++]}return new _n(h,d,p)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,p=c.length;d<p;d++){let h=c[d],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,h=c.length;p<h;p++){let f=c[p];d.push(f.toJSON(t.data))}d.length>0&&(i[l]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let d=i[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],p=r[c];for(let h=0,f=p.length;h<f;h++)d.push(p[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ic,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Mi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Ke=new N,rr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?sl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ju(t,this.data.array)}},Hl=new N,Lf=new N,Df=new Kt,An=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Hl.subVectors(n,e).cross(Lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Hl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Df.getNormalMatrix(t),i=this.coplanarPoint(Hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nf=0,Hn=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Cs,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new An().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xs=class extends Hn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ns,Gs=new N,is=new N,ss=new N,rs=new lt,Ws=new lt,ed=new re,ca=new N,Xs=new N,ha=new N,Wh=new lt,Vl=new lt,Xh=new lt,ar=class extends en{constructor(t=new xs){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Za(e,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new rr(n,3,0,!1)),ns.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=ns,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),ed.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;ua(ca.set(-.5,-.5,0),ss,a,is,i,r),ua(Xs.set(.5,-.5,0),ss,a,is,i,r),ua(ha.set(.5,.5,0),ss,a,is,i,r),Wh.set(0,0),Vl.set(1,0),Xh.set(1,1);let o=t.ray.intersectTriangle(ca,Xs,ha,!1,Gs);if(o===null&&(ua(Xs.set(-.5,.5,0),ss,a,is,i,r),Vl.set(0,1),o=t.ray.intersectTriangle(ca,ha,Xs,!1,Gs),o===null))return;let l=t.ray.origin.distanceTo(Gs);l<t.near||l>t.far||e.push({distance:l,point:Gs.clone(),uv:_s.getInterpolation(Gs,ca,Xs,ha,Wh,Vl,Xh,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ua(s,t,e,n,i,r){rs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ws.x=r*rs.x-i*rs.y,Ws.y=i*rs.x+r*rs.y):Ws.copy(rs),s.copy(t),s.x+=Ws.x,s.y+=Ws.y,s.applyMatrix4(ed)}var jn=new N,Gl=new N,da=new N,fa=new N,or=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Gl.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),fa.copy(this.origin).sub(Gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),d=Math.abs(1-a*a),p,h,f,u;if(d>0)if(p=a*l-o,h=a*o-l,u=r*d,p>=0)if(h>=-u)if(h<=u){let v=1/d;p*=v,h*=v,f=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),f=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),f=-p*p+h*(h+2*l)+c;else h<=-u?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+h*(h+2*l)+c):h<=u?(p=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),f=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Gl).addScaledVector(da,h),f}intersectSphere(t,e){if(t.radius<0)return null;jn.subVectors(t.center,this.origin);let n=jn.dot(this.direction),i=jn.dot(jn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),p>=0?(o=(t.min.z-h.z)*p,l=(t.max.z-h.z)*p):(o=(t.max.z-h.z)*p,l=(t.min.z-h.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=t.x-a.x,h=t.y-a.y,f=t.z-a.z,u=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,x=n.z-a.z,b=Math.abs(l),C=Math.abs(c),E=Math.abs(d),_,M,w,S,A,P,I,D,O,B,z,W;if(b>=C&&b>=E?(w=l,P=p,O=u,W=g,l>=0?(_=c,M=d,S=h,A=f,I=v,D=m,B=y,z=x):(_=d,M=c,S=f,A=h,I=m,D=v,B=x,z=y)):C>=E?(w=c,P=h,O=v,W=y,c>=0?(_=d,M=l,S=f,A=p,I=m,D=u,B=x,z=g):(_=l,M=d,S=p,A=f,I=u,D=m,B=g,z=x)):(w=d,P=f,O=m,W=x,d>=0?(_=l,M=c,S=p,A=h,I=u,D=v,B=g,z=y):(_=c,M=l,S=h,A=p,I=v,D=u,B=y,z=g)),w===0)return null;let V=_/w,U=M/w,J=1/w,j=S-V*P,ut=A-U*P,q=I-V*O,K=D-U*O,G=B-V*W,Q=z-U*W,rt=G*K-Q*q,mt=j*Q-ut*G,It=q*ut-K*j;if(i){if(rt<0||mt<0||It<0)return null}else if((rt<0||mt<0||It<0)&&(rt>0||mt>0||It>0))return null;let ft=rt+mt+It;if(ft===0)return null;let Ft=J*(rt*P+mt*O+It*W);return(ft>0?Ft<0:Ft>0)?null:this.at(Ft/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vs=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Dr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qh=new re,Ci=new or,pa=new di,Yh=new N,ma=new N,ga=new N,_a=new N,Zh=new N,Jh=new N,$h=new N,xa=new lt,va=new lt,ya=new lt,Wl=new be,Ma=new be,Kh=new N,Sa=new N,Te=class extends en{constructor(t=new Ae,e=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ma.setScalar(0);for(let c=0,d=a.length;c<d;c++){let p=l[c];p!==0&&(Wl.fromBufferAttribute(a[c],e),o?Ma.addScaledVector(Wl,p):Ma.addScaledVector(Wl.sub(n),p))}n.add(Ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(pa.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(pa,Yh)===null||Ci.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&(qh.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(qh),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,v=h.length;u<v;u++){let m=h[u],g=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,C=x;b<C;b+=3){let E=o.getX(b),_=o.getX(b+1),M=o.getX(b+2);i=ba(this,g,t,n,c,d,p,E,_,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let u=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=u,g=v;m<g;m+=3){let y=o.getX(m),x=o.getX(m+1),b=o.getX(m+2);i=ba(this,a,t,n,c,d,p,y,x,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,v=h.length;u<v;u++){let m=h[u],g=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,C=x;b<C;b+=3){let E=b,_=b+1,M=b+2;i=ba(this,g,t,n,c,d,p,E,_,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let u=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=u,g=v;m<g;m+=3){let y=m,x=m+1,b=m+2;i=ba(this,a,t,n,c,d,p,y,x,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Uf(s,t,e,n,i,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Vn,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:s}}function ba(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,ma),s.getVertexAttribute("position",l,ga),s.getVertexAttribute("position",c,_a);let d=Uf(s,t,e,n,ma,ga,_a,Kh);if(d){let p=new N;_s.getBarycoord(Kh,ma,ga,_a,p),i&&(s.getVertexAttribute("uv",o,xa),s.getVertexAttribute("uv",l,va),s.getVertexAttribute("uv",c,ya),d.uv=new lt().addScaledVector(xa,p.x).addScaledVector(va,p.y).addScaledVector(ya,p.z)),r&&(s.getVertexAttribute("uv1",o,xa),s.getVertexAttribute("uv1",l,va),s.getVertexAttribute("uv1",c,ya),d.uv1=new lt().addScaledVector(xa,p.x).addScaledVector(va,p.y).addScaledVector(ya,p.z)),a&&(s.getVertexAttribute("normal",o,Zh),s.getVertexAttribute("normal",l,Jh),s.getVertexAttribute("normal",c,$h),d.normal=new N().addScaledVector(Zh,p.x).addScaledVector(Jh,p.y).addScaledVector($h,p.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new N,materialIndex:0};_s.getNormal(ma,ga,_a,h.normal),d.face=h,d.barycoord=p}return d}var lr=class extends tn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Pe,d=Pe,p,h){super(null,a,o,l,c,d,i,r,p,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends _n{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new re,Qh=new re,wa=[],jh=new kn,Ff=new re,qs=new Te,Ys=new di,Li=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ff)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),jh.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(jh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Ys.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,as),Qh.multiplyMatrices(n,as),qs.matrixWorld=Qh,qs.raycast(t,wa);for(let a=0,o=wa.length;a<o;a++){let l=wa[a];l.instanceId=r,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(i*this.count),i,this.count,bo,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ii=new di,Of=new lt(.5,.5),Ea=new N,fi=class{constructor(t=new An,e=new An,n=new An,i=new An,r=new An,a=new An){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],p=r[5],h=r[6],f=r[7],u=r[8],v=r[9],m=r[10],g=r[11],y=r[12],x=r[13],b=r[14],C=r[15];if(i[0].setComponents(c-a,f-d,g-u,C-y).normalize(),i[1].setComponents(c+a,f+d,g+u,C+y).normalize(),i[2].setComponents(c+o,f+p,g+v,C+x).normalize(),i[3].setComponents(c-o,f-p,g-v,C-x).normalize(),n)i[4].setComponents(l,h,m,b).normalize(),i[5].setComponents(c-l,f-h,g-m,C-b).normalize();else if(i[4].setComponents(c-l,f-h,g-m,C-b).normalize(),e===mn)i[5].setComponents(c+l,f+h,g+m,C+b).normalize();else if(e===ds)i[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);let e=Of.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ea.x=i.normal.x>0?t.max.x:t.min.x,Ea.y=i.normal.y>0?t.max.y:t.min.y,Ea.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tu=new re,Ja=class s{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new fi),n[i].setFromProjectionMatrix(tu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new fi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var hr=class extends tn{constructor(t=[],e=si,n,i,r,a,o,l,c,d){super(t,e,n,i,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cn=class extends tn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ni=class extends tn{constructor(t,e,n=In,i,r,a,o=Pe,l=Pe,c,d=Bn,p=1){if(d!==Bn&&d!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:p};super(h,i,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ur=class extends ni{constructor(t,e=In,n=si,i,r,a=Pe,o=Pe,l,c=Bn){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,e,n,i,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pi=class s extends Ae{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],p=[],h=0,f=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,i,a,2),u("x","z","y",1,-1,t,n,-e,i,a,3),u("x","y","z",1,-1,t,e,n,i,r,4),u("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(p,2));function u(v,m,g,y,x,b,C,E,_,M,w){let S=b/_,A=C/M,P=b/2,I=C/2,D=E/2,O=_+1,B=M+1,z=0,W=0,V=new N;for(let U=0;U<B;U++){let J=U*A-I;for(let j=0;j<O;j++){let ut=j*S-P;V[v]=ut*y,V[m]=J*x,V[g]=D,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[g]=E>0?1:-1,d.push(V.x,V.y,V.z),p.push(j/_),p.push(1-U/M),z+=1}}for(let U=0;U<M;U++)for(let J=0;J<_;J++){let j=h+J+O*U,ut=h+J+O*(U+1),q=h+(J+1)+O*(U+1),K=h+(J+1)+O*U;l.push(j,ut,K),l.push(ut,q,K),W+=6}o.addGroup(f,W,w),f+=W,h+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ys=class s extends Ae{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],d=e/2,p=Math.PI/2*t,h=e,f=2*p+h,u=n*2+r,v=i+1,m=new N,g=new N;for(let y=0;y<=u;y++){let x=0,b=0,C=0,E=0;if(y<=n){let w=y/n,S=w*Math.PI/2;b=-d-t*Math.cos(S),C=t*Math.sin(S),E=-t*Math.cos(S),x=w*p}else if(y<=n+r){let w=(y-n)/r;b=-d+w*e,C=t,E=0,x=p+w*h}else{let w=(y-n-r)/n,S=w*Math.PI/2;b=d+t*Math.sin(S),C=t*Math.cos(S),E=t*Math.sin(S),x=p+h+w*p}let _=Math.max(0,Math.min(1,x/f)),M=0;y===0?M=-.5/i:y===u&&(M=.5/i);for(let w=0;w<=i;w++){let S=w/i,A=S*Math.PI*2,P=Math.sin(A),I=Math.cos(A);g.x=-C*I,g.y=b,g.z=C*P,o.push(g.x,g.y,g.z),m.set(-C*I,E,C*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+M,_)}if(y>0){let w=(y-1)*v;for(let S=0;S<i;S++){let A=w+S,P=w+S+1,I=y*v+S,D=y*v+S+1;a.push(A,P,I),a.push(P,D,I)}}}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Di=class s extends Ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,d=new lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=e;p++,h+=3){let f=n+p/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/t+1)/2,d.y=(a[h+1]/t+1)/2,l.push(d.x,d.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ii=class s extends Ae{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let d=[],p=[],h=[],f=[],u=0,v=[],m=n/2,g=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function y(){let b=new N,C=new N,E=0,_=(e-t)/n;for(let M=0;M<=r;M++){let w=[],S=M/r,A=S*(e-t)+t;for(let P=0;P<=i;P++){let I=P/i,D=I*l+o,O=Math.sin(D),B=Math.cos(D);C.x=A*O,C.y=-S*n+m,C.z=A*B,p.push(C.x,C.y,C.z),b.set(O,_,B).normalize(),h.push(b.x,b.y,b.z),f.push(I,1-S),w.push(u++)}v.push(w)}for(let M=0;M<i;M++)for(let w=0;w<r;w++){let S=v[w][M],A=v[w+1][M],P=v[w+1][M+1],I=v[w][M+1];(t>0||w!==0)&&(d.push(S,A,I),E+=3),(e>0||w!==r-1)&&(d.push(A,P,I),E+=3)}c.addGroup(g,E,0),g+=E}function x(b){let C=u,E=new lt,_=new N,M=0,w=b===!0?t:e,S=b===!0?1:-1;for(let P=1;P<=i;P++)p.push(0,m*S,0),h.push(0,S,0),f.push(.5,.5),u++;let A=u;for(let P=0;P<=i;P++){let D=P/i*l+o,O=Math.cos(D),B=Math.sin(D);_.x=w*B,_.y=m*S,_.z=w*O,p.push(_.x,_.y,_.z),h.push(0,S,0),E.x=O*.5+.5,E.y=B*.5*S+.5,f.push(E.x,E.y),u++}for(let P=0;P<i;P++){let I=C+P,D=A+P;b===!0?d.push(D,D+1,I):d.push(D+1,D,I),M+=3}c.addGroup(g,M,b===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ms=class s extends ii{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$a=class s extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),d(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new N,b=new N,C=new N;for(let E=0;E<e.length;E+=3)f(e[E+0],x),f(e[E+1],b),f(e[E+2],C),l(x,b,C,y)}function l(y,x,b,C){let E=C+1,_=[];for(let M=0;M<=E;M++){_[M]=[];let w=y.clone().lerp(b,M/E),S=x.clone().lerp(b,M/E),A=E-M;for(let P=0;P<=A;P++)P===0&&M===E?_[M][P]=w:_[M][P]=w.clone().lerp(S,P/A)}for(let M=0;M<E;M++)for(let w=0;w<2*(E-M)-1;w++){let S=Math.floor(w/2);w%2===0?(h(_[M][S+1]),h(_[M+1][S]),h(_[M][S])):(h(_[M][S+1]),h(_[M+1][S+1]),h(_[M+1][S]))}}function c(y){let x=new N;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(y),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function d(){let y=new N;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let b=m(y)/2/Math.PI+.5,C=g(y)/Math.PI+.5;a.push(b,1-C)}u(),p()}function p(){for(let y=0;y<a.length;y+=6){let x=a[y+0],b=a[y+2],C=a[y+4],E=Math.max(x,b,C),_=Math.min(x,b,C);E>.9&&_<.1&&(x<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function f(y,x){let b=y*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function u(){let y=new N,x=new N,b=new N,C=new N,E=new lt,_=new lt,M=new lt;for(let w=0,S=0;w<r.length;w+=9,S+=6){y.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),E.set(a[S+0],a[S+1]),_.set(a[S+2],a[S+3]),M.set(a[S+4],a[S+5]),C.copy(y).add(x).add(b).divideScalar(3);let A=m(C);v(E,S+0,y,A),v(_,S+2,x,A),v(M,S+4,b,A)}}function v(y,x,b,C){C<0&&y.x===1&&(a[x]=y.x-1),b.x===0&&b.z===0&&(a[x]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let d=n[i],h=n[i+1]-d,f=(a-d)/h;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new lt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,i=[],r=[],a=[],o=new N,l=new re;for(let f=0;f<=t;f++){let u=f/t;i[f]=this.getTangentAt(u,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,d=Math.abs(i[0].x),p=Math.abs(i[0].y),h=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(oe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,u))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(i[u],f*u)),a[u].crossVectors(i[u],r[u])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ss=class extends cn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new lt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*p+this.aX,c=h*p+f*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ka=class extends Ss{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,p){let h=(a-r)/c-(o-r)/(c+d)+(o-a)/d,f=(o-a)/d-(l-a)/(d+p)+(l-o)/p;h*=d,f*=d,i(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var eu=new N,nu=new N,Xl=new Lc,ql=new Lc,Yl=new Lc,bs=class extends cn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=i[(o-1)%r]:(nu.subVectors(i[0],i[1]).add(i[0]),c=nu);let p=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?d=i[(o+2)%r]:(eu.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=eu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(p),f),v=Math.pow(p.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f);v<1e-4&&(v=1),u<1e-4&&(u=v),m<1e-4&&(m=v),Xl.initNonuniformCatmullRom(c.x,p.x,h.x,d.x,u,v,m),ql.initNonuniformCatmullRom(c.y,p.y,h.y,d.y,u,v,m),Yl.initNonuniformCatmullRom(c.z,p.z,h.z,d.z,u,v,m)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,p.x,h.x,d.x,this.tension),ql.initCatmullRom(c.y,p.y,h.y,d.y,this.tension),Yl.initCatmullRom(c.z,p.z,h.z,d.z,this.tension));return n.set(Xl.calc(l),ql.calc(l),Yl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function iu(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Bf(s,t){let e=1-s;return e*e*t}function zf(s,t){return 2*(1-s)*s*t}function kf(s,t){return s*s*t}function Js(s,t,e,n){return Bf(s,t)+zf(s,e)+kf(s,n)}function Hf(s,t){let e=1-s;return e*e*e*t}function Vf(s,t){let e=1-s;return 3*e*e*s*t}function Gf(s,t){return 3*(1-s)*s*s*t}function Wf(s,t){return s*s*s*t}function $s(s,t,e,n,i){return Hf(s,t)+Vf(s,e)+Gf(s,n)+Wf(s,i)}var fr=class extends cn{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($s(t,i.x,r.x,a.x,o.x),$s(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends cn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($s(t,i.x,r.x,a.x,o.x),$s(t,i.y,r.y,a.y,o.y),$s(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pr=class extends cn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends cn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mr=class extends cn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,i.x,r.x,a.x),Js(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gr=class extends cn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,i.x,r.x,a.x),Js(t,i.y,r.y,a.y),Js(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],d=i[a>i.length-2?i.length-1:a+1],p=i[a>i.length-3?i.length-1:a+2];return n.set(iu(o,l.x,c.x,d.x,p.x),iu(o,l.y,c.y,d.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new lt().fromArray(i))}return this}},to=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:bs,CubicBezierCurve:fr,CubicBezierCurve3:Qa,EllipseCurve:Ss,LineCurve:pr,LineCurve3:ja,QuadraticBezierCurve:mr,QuadraticBezierCurve3:gr,SplineCurve:_r}),eo=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new to[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new to[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},xr=class extends eo{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pr(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new mr(this.currentPoint.clone(),new lt(t,e),new lt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new fr(this.currentPoint.clone(),new lt(t,e),new lt(n,i),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Ss(t,e,n,i,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ws=class extends xr{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new xr().fromJSON(i))}return this}};function Xf(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=nd(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=$f(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let d=o,p=l;for(let h=e;h<i;h+=e){let f=s[h],u=s[h+1];f<o&&(o=f),u<l&&(l=u),f>d&&(d=f),u>p&&(p=u)}c=Math.max(d-o,p-l),c=c!==0?32767/c:0}return vr(r,a,e,o,l,c,0),a}function nd(s,t,e,n,i){let r;if(i===op(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=su(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=su(a/n|0,s[a],s[a+1],r);return r&&Es(r,r.next)&&(Mr(r),r=r.next),r}function Ni(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Es(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&ep(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Yf(s,n,i,r):qf(s)){t.push(l.i,s.i,c.i),Mr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Zf(Ni(s),t),vr(s,t,e,n,i,r,2)):a===2&&Jf(s,t,e,n,i,r):vr(Ni(s),t,e,n,i,r,1);break}}}function qf(s){let t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,d=Math.min(i,r,a),p=Math.min(o,l,c),h=Math.max(i,r,a),f=Math.max(o,l,c),u=n.next;for(;u!==t;){if(u.x>=d&&u.x<=h&&u.y>=p&&u.y<=f&&Zs(i,o,r,l,a,c,u.x,u.y)&&Ie(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Yf(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ie(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,d=i.y,p=r.y,h=a.y,f=Math.min(o,l,c),u=Math.min(d,p,h),v=Math.max(o,l,c),m=Math.max(d,p,h),g=jl(f,u,t,e,n),y=jl(v,m,t,e,n),x=s.prevZ,b=s.nextZ;for(;x&&x.z>=g&&b&&b.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=u&&x.y<=m&&x!==i&&x!==a&&Zs(o,d,l,p,c,h,x.x,x.y)&&Ie(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=f&&b.x<=v&&b.y>=u&&b.y<=m&&b!==i&&b!==a&&Zs(o,d,l,p,c,h,b.x,b.y)&&Ie(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=u&&x.y<=m&&x!==i&&x!==a&&Zs(o,d,l,p,c,h,x.x,x.y)&&Ie(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=v&&b.y>=u&&b.y<=m&&b!==i&&b!==a&&Zs(o,d,l,p,c,h,b.x,b.y)&&Ie(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Zf(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Es(n,i)&&sd(n,e,e.next,i)&&yr(n,i)&&yr(i,n)&&(t.push(n.i,e.i,i.i),Mr(e),Mr(e.next),e=s=i),e=e.next}while(e!==s);return Ni(e)}function Jf(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sp(a,o)){let l=rd(a,o);a=Ni(a,a.next),l=Ni(l,l.next),vr(a,t,e,n,i,r,0),vr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function $f(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=nd(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ip(c))}i.sort(Kf);for(let r=0;r<i.length;r++)e=Qf(i[r],e);return e}function Kf(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Qf(s,t){let e=jf(s,t);if(!e)return t;let n=rd(e,s);return Ni(n,n.next),Ni(e,e.next)}function jf(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Es(s,e))return e;do{if(Es(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let p=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&id(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let p=Math.abs(i-e.y)/(n-e.x);yr(e,s)&&(p<d||p===d&&(e.x>a.x||e.x===a.x&&tp(a,e)))&&(a=e,d=p)}e=e.next}while(e!==o);return a}function tp(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function ep(s,t,e,n){let i=s;do i.z===0&&(i.z=jl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,np(i)}function np(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function jl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function ip(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function id(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Zs(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&id(s,t,e,n,i,r,a,o)}function sp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!rp(s,t)&&(yr(s,t)&&yr(t,s)&&ap(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||Es(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Es(s,t){return s.x===t.x&&s.y===t.y}function sd(s,t,e,n){let i=Aa(Ie(s,t,e)),r=Aa(Ie(s,t,n)),a=Aa(Ie(e,n,s)),o=Aa(Ie(e,n,t));return!!(i!==r&&a!==o||i===0&&Ta(s,e,t)||r===0&&Ta(s,n,t)||a===0&&Ta(e,s,n)||o===0&&Ta(e,t,n))}function Ta(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Aa(s){return s>0?1:s<0?-1:0}function rp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&sd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function yr(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function ap(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function rd(s,t){let e=tc(s.i,s.x,s.y),n=tc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function su(s,t,e,n){let i=tc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function op(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ec=class{static triangulate(t,e,n=2){return Xf(t,e,n)}},gn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];ru(t),au(n,t);let a=t.length;e.forEach(ru);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,au(n,e[l]);let o=ec.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ru(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function au(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Sr=class s extends Ae{constructor(t=new ws([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:lp,x,b=!1,C,E,_,M;if(g){x=g.getSpacedPoints(d),b=!0,h=!1;let et=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(d,et),E=new N,_=new N,M=new N}h||(m=0,f=0,u=0,v=0);let w=o.extractPoints(c),S=w.shape,A=w.holes;!gn.isClockWise(S)&&(S=S.reverse());for(let et=0,at=A.length;et<at;et++){let dt=A[et];gn.isClockWise(dt)&&(A[et]=dt.reverse())}function I(et){let dt=10000000000000001e-36,Mt=et[0];for(let gt=1;gt<=et.length;gt++){let Wt=gt%et.length,Dt=et[Wt],jt=Dt.x-Mt.x,ne=Dt.y-Mt.y,te=jt*jt+ne*ne,k=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Mt.x),Math.abs(Mt.y)),Le=dt*k*k;if(te<=Le){et.splice(Wt,1),gt--;continue}Mt=Dt}}I(S),A.forEach(I);let D=A.length,O=S;for(let et=0;et<D;et++){let at=A[et];S=S.concat(at)}function B(et,at,dt){return at||Xt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(at,dt)}let z=S.length;function W(et,at,dt){let Mt,gt,Wt,Dt=et.x-at.x,jt=et.y-at.y,ne=dt.x-et.x,te=dt.y-et.y,k=Dt*Dt+jt*jt,Le=Dt*te-jt*ne;if(Math.abs(Le)>Number.EPSILON){let ie=Math.sqrt(k),ge=Math.sqrt(ne*ne+te*te),xt=at.x-jt/ie,ye=at.y+Dt/ie,Ht=dt.x-te/ge,Yt=dt.y+ne/ge,L=((Ht-xt)*te-(Yt-ye)*ne)/(Dt*te-jt*ne);Mt=xt+Dt*L-et.x,gt=ye+jt*L-et.y;let T=Mt*Mt+gt*gt;if(T<=2)return new lt(Mt,gt);Wt=Math.sqrt(T/2)}else{let ie=!1;Dt>Number.EPSILON?ne>Number.EPSILON&&(ie=!0):Dt<-Number.EPSILON?ne<-Number.EPSILON&&(ie=!0):Math.sign(jt)===Math.sign(te)&&(ie=!0),ie?(Mt=-jt,gt=Dt,Wt=Math.sqrt(k)):(Mt=Dt,gt=jt,Wt=Math.sqrt(k/2))}return new lt(Mt/Wt,gt/Wt)}let V=[];for(let et=0,at=O.length,dt=at-1,Mt=et+1;et<at;et++,dt++,Mt++)dt===at&&(dt=0),Mt===at&&(Mt=0),V[et]=W(O[et],O[dt],O[Mt]);let U=[],J,j=V.concat();for(let et=0,at=D;et<at;et++){let dt=A[et];J=[];for(let Mt=0,gt=dt.length,Wt=gt-1,Dt=Mt+1;Mt<gt;Mt++,Wt++,Dt++)Wt===gt&&(Wt=0),Dt===gt&&(Dt=0),J[Mt]=W(dt[Mt],dt[Wt],dt[Dt]);U.push(J),j=j.concat(J)}let ut;if(m===0)ut=gn.triangulateShape(O,A);else{let et=[],at=[];for(let dt=0;dt<m;dt++){let Mt=dt/m,gt=f*Math.cos(Mt*Math.PI/2),Wt=u*Math.sin(Mt*Math.PI/2)+v;for(let Dt=0,jt=O.length;Dt<jt;Dt++){let ne=B(O[Dt],V[Dt],Wt);mt(ne.x,ne.y,-gt),Mt===0&&et.push(ne)}for(let Dt=0,jt=D;Dt<jt;Dt++){let ne=A[Dt];J=U[Dt];let te=[];for(let k=0,Le=ne.length;k<Le;k++){let ie=B(ne[k],J[k],Wt);mt(ie.x,ie.y,-gt),Mt===0&&te.push(ie)}Mt===0&&at.push(te)}}ut=gn.triangulateShape(et,at)}let q=ut.length,K=u+v;for(let et=0;et<z;et++){let at=h?B(S[et],j[et],K):S[et];b?(_.copy(C.normals[0]).multiplyScalar(at.x),E.copy(C.binormals[0]).multiplyScalar(at.y),M.copy(x[0]).add(_).add(E),mt(M.x,M.y,M.z)):mt(at.x,at.y,0)}for(let et=1;et<=d;et++)for(let at=0;at<z;at++){let dt=h?B(S[at],j[at],K):S[at];b?(_.copy(C.normals[et]).multiplyScalar(dt.x),E.copy(C.binormals[et]).multiplyScalar(dt.y),M.copy(x[et]).add(_).add(E),mt(M.x,M.y,M.z)):mt(dt.x,dt.y,p/d*et)}for(let et=m-1;et>=0;et--){let at=et/m,dt=f*Math.cos(at*Math.PI/2),Mt=u*Math.sin(at*Math.PI/2)+v;for(let gt=0,Wt=O.length;gt<Wt;gt++){let Dt=B(O[gt],V[gt],Mt);mt(Dt.x,Dt.y,p+dt)}for(let gt=0,Wt=A.length;gt<Wt;gt++){let Dt=A[gt];J=U[gt];for(let jt=0,ne=Dt.length;jt<ne;jt++){let te=B(Dt[jt],J[jt],Mt);b?mt(te.x,te.y+x[d-1].y,x[d-1].x+dt):mt(te.x,te.y,p+dt)}}}G(),Q();function G(){let et=i.length/3;if(h){let at=0,dt=z*at;for(let Mt=0;Mt<q;Mt++){let gt=ut[Mt];It(gt[2]+dt,gt[1]+dt,gt[0]+dt)}at=d+m*2,dt=z*at;for(let Mt=0;Mt<q;Mt++){let gt=ut[Mt];It(gt[0]+dt,gt[1]+dt,gt[2]+dt)}}else{for(let at=0;at<q;at++){let dt=ut[at];It(dt[2],dt[1],dt[0])}for(let at=0;at<q;at++){let dt=ut[at];It(dt[0]+z*d,dt[1]+z*d,dt[2]+z*d)}}n.addGroup(et,i.length/3-et,0)}function Q(){let et=i.length/3,at=0;rt(O,at),at+=O.length;for(let dt=0,Mt=A.length;dt<Mt;dt++){let gt=A[dt];rt(gt,at),at+=gt.length}n.addGroup(et,i.length/3-et,1)}function rt(et,at){let dt=et.length;for(;--dt>=0;){let Mt=dt,gt=dt-1;gt<0&&(gt=et.length-1);for(let Wt=0,Dt=d+m*2;Wt<Dt;Wt++){let jt=z*Wt,ne=z*(Wt+1),te=at+Mt+jt,k=at+gt+jt,Le=at+gt+ne,ie=at+Mt+ne;ft(te,k,Le,ie)}}}function mt(et,at,dt){l.push(et),l.push(at),l.push(dt)}function It(et,at,dt){Ft(et),Ft(at),Ft(dt);let Mt=i.length/3,gt=y.generateTopUV(n,i,Mt-3,Mt-2,Mt-1);kt(gt[0]),kt(gt[1]),kt(gt[2])}function ft(et,at,dt,Mt){Ft(et),Ft(at),Ft(Mt),Ft(at),Ft(dt),Ft(Mt);let gt=i.length/3,Wt=y.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);kt(Wt[0]),kt(Wt[1]),kt(Wt[3]),kt(Wt[1]),kt(Wt[2]),kt(Wt[3])}function Ft(et){i.push(l[et*3+0]),i.push(l[et*3+1]),i.push(l[et*3+2])}function kt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new to[i.type]().fromJSON(i)),new s(n,t.options)}},lp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],d=t[i*3+1];return[new lt(r,a),new lt(o,l),new lt(c,d)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],p=t[n*3+2],h=t[i*3],f=t[i*3+1],u=t[i*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new lt(a,1-l),new lt(c,1-p),new lt(h,1-u),new lt(v,1-g)]:[new lt(o,1-l),new lt(d,1-p),new lt(f,1-u),new lt(m,1-g)]}};function cp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ts=class s extends $a{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},br=class s extends Ae{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=oe(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/e,p=new N,h=new lt,f=new N,u=new N,v=new N,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,u.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(u)}for(let y=0;y<=e;y++){let x=n+y*d*i,b=Math.sin(x),C=Math.cos(x);for(let E=0;E<=t.length-1;E++){p.x=t[E].x*b,p.y=t[E].y,p.z=t[E].x*C,a.push(p.x,p.y,p.z),h.x=y/e,h.y=E/(t.length-1),o.push(h.x,h.y);let _=l[3*E+0]*b,M=l[3*E+1],w=l[3*E+0]*C;c.push(_,M,w)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let b=x+y*t.length,C=b,E=b+t.length,_=b+t.length+1,M=b+1;r.push(C,E,M),r.push(_,M,E)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var mi=class s extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,p=t/o,h=e/l,f=[],u=[],v=[],m=[];for(let g=0;g<d;g++){let y=g*h-a;for(let x=0;x<c;x++){let b=x*p-r;u.push(b,-y,0),v.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let x=y+c*g,b=y+c*(g+1),C=y+1+c*(g+1),E=y+1+c*g;f.push(x,b,E),f.push(b,C,E)}this.setIndex(f),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ui=class s extends Ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],p=new N,h=new N,f=[],u=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],x=g/n,b=a+x*o,C=t*Math.cos(b),E=Math.sqrt(t*t-C*C),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let w=M/e,S=i+w*r;p.x=-E*Math.cos(S),p.y=C,p.z=E*Math.sin(S),u.push(p.x,p.y,p.z),h.copy(p).normalize(),v.push(h.x,h.y,h.z),m.push(w+_,1-x),y.push(c++)}d.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let x=d[g][y+1],b=d[g][y],C=d[g+1][y],E=d[g+1][y+1];(g!==0||a>0)&&f.push(x,b,E),(g!==n-1||l<Math.PI)&&f.push(b,C,E)}this.setIndex(f),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fi=class s extends Ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],d=[],p=[],h=new N,f=new N,u=new N;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=i;g++){let y=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(f,h).normalize(),d.push(u.x,u.y,u.z),p.push(g/i),p.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let g=(i+1)*v+m-1,y=(i+1)*(v-1)+m-1,x=(i+1)*(v-1)+m,b=(i+1)*v+m;l.push(g,y,b),l.push(y,x,b)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var wr=class s extends Ae{constructor(t=new gr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new lt,d=new N,p=[],h=[],f=[],u=[];v(),this.setIndex(u),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function v(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),y(),g()}function m(x){d=t.getPointAt(x/e,d);let b=a.normals[x],C=a.binormals[x];for(let E=0;E<=i;E++){let _=E/i*Math.PI*2,M=Math.sin(_),w=-Math.cos(_);l.x=w*b.x+M*C.x,l.y=w*b.y+M*C.y,l.z=w*b.z+M*C.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=e;x++)for(let b=1;b<=i;b++){let C=(i+1)*(x-1)+(b-1),E=(i+1)*x+(b-1),_=(i+1)*x+b,M=(i+1)*(x-1)+b;u.push(C,E,M),u.push(E,_,M)}}function y(){for(let x=0;x<=e;x++)for(let b=0;b<=i;b++)c.x=x/e,c.y=b/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new to[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Vi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(ou(i))i.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ou(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ze(s){let t={};for(let e=0;e<s.length;e++){let n=Vi(s[e]);for(let i in n)t[i]=n[i]}return t}function ou(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function hp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Dc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var ad={clone:Vi,merge:Ze},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(i.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new be().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new re().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},no=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Er=class extends Hn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vr,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Dr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nn=class extends Hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vr,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Dr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},io=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},so=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function os(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ra(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var gi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends gi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-n;break;case Ql:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*n-e;break;case Ql:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,f=this._weightNext,u=(n-e)/(i-e),v=u*u,m=v*u,g=-h*m+2*h*v-h*u,y=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*u+1,x=(-1-f)*m+(1.5+f)*v+.5*u,b=f*m-f*v;for(let C=0;C!==o;++C)r[C]=g*a[d+C]+y*a[c+C]+x*a[l+C]+b*a[p+C];return r}},ao=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(i-e),p=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*p+a[l+h]*d;return r}},oo=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},lo=class extends gi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let u=(n-e)/(i-e),v=1-u;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*u;return r}let h=o*2,f=t-1;for(let u=0;u!==o;++u){let v=a[c+u],m=a[l+u],g=f*h+u*2,y=p[g],x=p[g+1],b=t*h+u*2,C=d[b],E=d[b+1],_=pp(n,e,y,C,i);r[u]=od(_,v,x,E,m)}return r}};function od(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function fp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function pp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=od(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=fp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=os(e,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:os(t.times,Array),values:os(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ra(t.settings)&&(n.settings={inTangents:os(t.settings.inTangents,Array),outTangents:os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case Jl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ra(this.settings)&&(lu(this.settings.inTangents,t),lu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ra(this.settings)&&(cu(this.settings.inTangents,t),cu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&gf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(i)l=!0;else{let p=o*n,h=p-n,f=p+n;for(let u=0;u!==n;++u){let v=e[p+u];if(v!==e[h+u]||v!==e[f+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[p+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ra(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function lu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function cu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Ga;var _i=class extends un{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Ks;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};co.prototype.ValueTypeName="color";var ho=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};ho.prototype.ValueTypeName="number";var uo=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let d=c+o;c!==d;c+=4)Se.slerpFlat(r,0,a,c-o,a,c,l);return r}},Tr=class extends un{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends un{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Ks;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};fo.prototype.ValueTypeName="vector";var po=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,h=c.length;p<h;p+=2){let f=c[p],u=c[p+1];if(f.global&&(f.lastIndex=0),f.test(d))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new po,mo=class{constructor(t){this.manager=t!==void 0?t:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rr=class extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zl=new re,hu=new N,uu=new N,go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(hu),uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ds||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ca=new N,Ia=new Se,Un=new N,Cr=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ca,Ia,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ia,Un.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ca,Ia,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ia,Un.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ui=new N,du=new lt,fu=new lt,Qe=class extends Cr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,du,fu),e.subVectors(fu,du)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ir=class extends Cr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nc=class extends go{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new nc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ls=-90,cs=1,As=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(ls,cs,t,e);i.layers=this.layers,this.add(i);let r=new Qe(ls,cs,t,e);r.layers=this.layers,this.add(r);let a=new Qe(ls,cs,t,e);a.layers=this.layers,this.add(a);let o=new Qe(ls,cs,t,e);o.layers=this.layers,this.add(o);let l=new Qe(ls,cs,t,e);l.layers=this.layers,this.add(l);let c=new Qe(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(p,h,f),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},_o=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nc="\\[\\]\\.:\\/",mp=new RegExp("["+Nc+"]","g"),Uc="[^"+Nc+"]",gp="[^"+Nc.replace("\\.","")+"]",_p=/((?:WC+[\/:])*)/.source.replace("WC",Uc),xp=/(WCOD+)?/.source.replace("WCOD",gp),vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),Mp=new RegExp("^"+_p+xp+vp+yp+"$"),Sp=["material","materials","bones","map"],Pa=["__proto__","constructor","prototype"],ic=class{constructor(t,e,n){let i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mp,"")}static parseTrackName(t){let e=Mp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Sp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pa.includes(n)||Pa.includes(e.objectIndex)||Pa.includes(i)||Pa.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=ic;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vx=new Float32Array(1);var pu=new re,Lr=class{constructor(t,e,n=0,i=1/0){this.ray=new or(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pu),this}intersectObject(t,e=!0,n=[]){return sc(t,this,n,e),n.sort(mu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)sc(t[i],this,n,e);return n.sort(mu),n}};function mu(s,t){return s.distance-t.distance}function sc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)sc(r[a],t,e,!0)}}var Hc=class Hc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Hc.prototype.isMatrix2=!0;var rc=Hc;function Fc(s,t,e,n){let i=bp(n);switch(e){case Ec:return s*t;case bo:return s*t/i.components*i.byteLength;case wo:return s*t/i.components*i.byteLength;case yi:return s*t*2/i.components*i.byteLength;case Eo:return s*t*2/i.components*i.byteLength;case Tc:return s*t*3/i.components*i.byteLength;case Ln:return s*t*4/i.components*i.byteLength;case To:return s*t*4/i.components*i.byteLength;case Fr:case Or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Br:case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ro:case Io:return Math.max(s,16)*Math.max(t,8)/4;case Ao:case Co:return Math.max(s,8)*Math.max(t,8)/2;case Po:case Lo:case No:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Do:case kr:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ko:case Qo:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case tl:case el:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Hr:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bp(s){switch(s){case rn:case Mc:return{byteLength:1,components:1};case Is:case Sc:case Pn:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case In:case yo:case dn:return{byteLength:4,components:1};case bc:case wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Id(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ep(s){let t=new WeakMap;function e(l,c){let d=l.array,p=l.usage,h=d.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,d,p),l.onUploadCallback();let u;if(d instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)u=s.HALF_FLOAT;else if(d instanceof Uint16Array)u=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)u=s.SHORT;else if(d instanceof Uint32Array)u=s.UNSIGNED_INT;else if(d instanceof Int32Array)u=s.INT;else if(d instanceof Int8Array)u=s.BYTE;else if(d instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:u,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){let p=c.array,h=c.updateRanges;if(s.bindBuffer(d,l),h.length===0)s.bufferSubData(d,0,p);else{h.sort(i);let f=0;for(let u=1;u<h.length;u++){let v=h[f],m=h[u];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,h[f]=m)}h.length=f+1;for(let u=0,v=h.length;u<v;u++){let m=h[u];s.bufferSubData(d,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,kp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Jp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$p=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,_m=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,bm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,wm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Um=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,h0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,y0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,L0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,D0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,N0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,B0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,k0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,W0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,q0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Y0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ng=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ig=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:Tp,alphahash_pars_fragment:Ap,alphamap_fragment:Rp,alphamap_pars_fragment:Cp,alphatest_fragment:Ip,alphatest_pars_fragment:Pp,aomap_fragment:Lp,aomap_pars_fragment:Dp,batching_pars_vertex:Np,batching_vertex:Up,begin_vertex:Fp,beginnormal_vertex:Op,bsdfs:Bp,iridescence_fragment:zp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:Wp,color_fragment:Xp,color_pars_fragment:qp,color_pars_vertex:Yp,color_vertex:Zp,common:Jp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Kp,displacementmap_vertex:Qp,emissivemap_fragment:jp,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:am,envmap_physical_pars_fragment:_m,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:xm,lights_toon_pars_fragment:vm,lights_phong_fragment:ym,lights_phong_pars_fragment:Mm,lights_physical_fragment:Sm,lights_physical_pars_fragment:bm,lights_fragment_begin:wm,lights_fragment_maps:Em,lights_fragment_end:Tm,lightprobes_pars_fragment:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Pm,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Nm,map_particle_pars_fragment:Um,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Om,morphinstance_vertex:Bm,morphcolor_vertex:zm,morphnormal_vertex:km,morphtarget_pars_vertex:Hm,morphtarget_vertex:Vm,normal_fragment_begin:Gm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:d0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:_0,tonemapping_pars_fragment:x0,transmission_fragment:v0,transmission_pars_fragment:y0,uv_pars_fragment:M0,uv_pars_vertex:S0,uv_vertex:b0,worldpos_vertex:w0,background_vert:E0,background_frag:T0,backgroundCube_vert:A0,backgroundCube_frag:R0,cube_vert:C0,cube_frag:I0,depth_vert:P0,depth_frag:L0,distance_vert:D0,distance_frag:N0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:B0,meshbasic_vert:z0,meshbasic_frag:k0,meshlambert_vert:H0,meshlambert_frag:V0,meshmatcap_vert:G0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:$0,meshtoon_vert:K0,meshtoon_frag:Q0,points_vert:j0,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},Xr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new hr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new pi(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Bi});r.uniforms.tEquirect.value=e;let a=new Te(i,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=je),new As(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ol=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new As(1,10,null),this._boxMesh=new Te(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===si||t.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ll(s,t,e){return new Xr(s,{minFilter:ki,generateMipmaps:t,type:Pn,colorSpace:Qs,depthBuffer:e})}function Ls(s,t,e){return new hn({name:s,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Ge,blending:Bi,depthTest:!1,depthWrite:!1})}function cd(s){return Ls(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hd(s){return Ls(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rg=256,ud=256,ag=512,Wc=class{constructor(t){this._cubeMapGenerator=new ol(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(il(6/r),16),rg),o=Math.min(2*a,ud),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ll(a,!1,!1),n.texture.minFilter=je);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=og());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(p.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===si||t.mapping===vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(il(i),ud),ag);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function og(){return Ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Rt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Xn={basic:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Ze([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Ze([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Ze([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Ze([Rt.points,Rt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Ze([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Ze([Rt.common,Rt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Ze([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Ze([Rt.sprite,Rt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Ze([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Ze([Rt.lights,Rt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Xn.physical={uniforms:Ze([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var rl={r:0,b:0,g:0},lg=new re,Pd=new Kt;Pd.set(-1,0,0,0,1,0,0,0,1);function cg(s,t,e,n,i,r){let a=new Pt(0),o=i===!0?0:1,l,c,d=null,p=0,h=null,f=new WeakMap,u=null;function v(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture){let _=E.mapping;(_===si||_===vi||_===Nr||_===Ur)&&C.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(C):E=t.get(E)}return E}function m(C){let E=C.background,_=f.get(C);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(C,_));let M=C.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==M){let w=E.image;if(!(w&&(E.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;u===null&&(u=new Wc(s)),_.renderTarget=u.fromTexture(E,M,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(C){let E=!1,_=v(C);_===null?x(a,o):_&&_.isColor&&(x(_,1),E=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(C,E){let _=v(E);_&&_.isCubeTexture?(c===void 0&&(c=new Te(new pi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Vi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pd),c.material.toneMapped=ue.getTransfer(_.colorSpace)!==me,(d!==_||p!==_.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,d=_,p=_.version,h=s.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Te(new mi(2,2),new hn({name:"BackgroundMaterial",uniforms:Vi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||p!==_.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,d=_,p=_.version,h=s.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function x(C,E){C.getRGB(rl,Dc(s)),e.buffers.color.setClear(rl.r,rl.g,rl.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),o=E,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,x(a,o)},render:g,addToRenderList:y,dispose:b}}function hg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(A,P,I,D,O){let B=!1,z=p(A,D,I,P);r!==z&&(r=z,c(r.object)),B=f(A,D,I,O),B&&u(A,D,I,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(A,P,I,D),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(A){return s.bindVertexArray(A)}function d(A){return s.deleteVertexArray(A)}function p(A,P,I,D){let O=D.wireframe===!0,B=n[P.id];B===void 0&&(B={},n[P.id]=B);let z=A.isInstancedMesh===!0?A.id:0,W=B[z];W===void 0&&(W={},B[z]=W);let V=W[I.id];V===void 0&&(V={},W[I.id]=V);let U=V[O];return U===void 0&&(U=h(l()),V[O]=U),U}function h(A){let P=[],I=[],D=[];for(let O=0;O<e;O++)P[O]=0,I[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:D,object:A,attributes:{},index:null}}function f(A,P,I,D){let O=r.attributes,B=P.attributes,z=0,W=I.getAttributes();for(let V in W)if(W[V].location>=0){let J=O[V],j=B[V];if(j===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(j=A.instanceColor)),J===void 0||J.attribute!==j||j&&J.data!==j.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function u(A,P,I,D){let O={},B=P.attributes,z=0,W=I.getAttributes();for(let V in W)if(W[V].location>=0){let J=B[V];J===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(J=A.instanceColor));let j={};j.attribute=J,J&&J.data&&(j.data=J.data),O[V]=j,z++}r.attributes=O,r.attributesNum=z,r.index=D}function v(){let A=r.newAttributes;for(let P=0,I=A.length;P<I;P++)A[P]=0}function m(A){g(A,0)}function g(A,P){let I=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;I[A]=1,D[A]===0&&(s.enableVertexAttribArray(A),D[A]=1),O[A]!==P&&(s.vertexAttribDivisor(A,P),O[A]=P)}function y(){let A=r.newAttributes,P=r.enabledAttributes;for(let I=0,D=P.length;I<D;I++)P[I]!==A[I]&&(s.disableVertexAttribArray(I),P[I]=0)}function x(A,P,I,D,O,B,z){z===!0?s.vertexAttribIPointer(A,P,I,O,B):s.vertexAttribPointer(A,P,I,D,O,B)}function b(A,P,I,D){v();let O=D.attributes,B=I.getAttributes(),z=P.defaultAttributeValues;for(let W in B){let V=B[W];if(V.location>=0){let U=O[W];if(U===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(U=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(U=A.instanceColor)),U!==void 0){let J=U.normalized,j=U.itemSize,ut=t.get(U);if(ut===void 0)continue;let q=ut.buffer,K=ut.type,G=ut.bytesPerElement,Q=K===s.INT||K===s.UNSIGNED_INT||U.gpuType===yo;if(U.isInterleavedBufferAttribute){let rt=U.data,mt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,It=U.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let ft=0;ft<V.locationSize;ft++)g(V.location+ft,rt.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ft=0;ft<V.locationSize;ft++)m(V.location+ft);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ft=0;ft<V.locationSize;ft++)x(V.location+ft,j/V.locationSize,K,J,mt*G,(It+j/V.locationSize*ft)*G,Q)}else{if(U.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)g(V.location+rt,U.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let rt=0;rt<V.locationSize;rt++)m(V.location+rt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let rt=0;rt<V.locationSize;rt++)x(V.location+rt,j/V.locationSize,K,J,j*G,j/V.locationSize*rt*G,Q)}}else if(z!==void 0){let J=z[W];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(V.location,J);break;case 3:s.vertexAttrib3fv(V.location,J);break;case 4:s.vertexAttrib4fv(V.location,J);break;default:s.vertexAttrib1fv(V.location,J)}}}}y()}function C(){w();for(let A in n){let P=n[A];for(let I in P){let D=P[I];for(let O in D){let B=D[O];for(let z in B)d(B[z].object),delete B[z];delete D[O]}}delete n[A]}}function E(A){if(n[A.id]===void 0)return;let P=n[A.id];for(let I in P){let D=P[I];for(let O in D){let B=D[O];for(let z in B)d(B[z].object),delete B[z];delete D[O]}}delete n[A.id]}function _(A){for(let P in n){let I=n[P];for(let D in I){let O=I[D];if(O[A.id]===void 0)continue;let B=O[A.id];for(let z in B)d(B[z].object),delete B[z];delete O[A.id]}}}function M(A){for(let P in n){let I=n[P],D=A.isInstancedMesh===!0?A.id:0,O=I[D];if(O!==void 0){for(let B in O){let z=O[B];for(let W in z)d(z[W].object),delete z[W];delete O[B]}delete I[D],Object.keys(I).length===0&&delete n[P]}}}function w(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function ug(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(s.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let f=0;f<d;f++)h+=c[f];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Ln&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==rn&&_!==dn&&!M&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Jt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:b,maxSamples:C,samples:E}}function fg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new An,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let f=p.length!==0||h||n!==0||i;return i=h,n=p.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){e=d(p,h,0)},this.setState=function(p,h,f){let u=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,g=s.get(p);if(!i||u===null||u.length===0||r&&!m)r?d(null):c();else{let y=r?0:n,x=y*4,b=g.clippingState||null;l.value=b,b=d(u,h,x,f);for(let C=0;C!==x;++C)b[C]=e[C];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(p,h,f,u){let v=p!==null?p.length:0,m=null;if(v!==0){if(m=l.value,u!==!0||m===null){let g=f+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,b=f;x!==v;++x,b+=4)a.copy(p[x]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var dd=256,pg=3,mg=20,Ld=256,Dd=16,gg=3,_g=new N,xg=new Pt,cl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ol(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=_g}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,u=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(xg));let m=new As(n,i,d);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=u,t.background=v,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dd,il(t))}_fromTexture(t,e){t.mapping===si||t.mapping===vi?this._setSize(t.image.length===0?dd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ll(t,!1,!1),n=Math.log2(t)-pg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vg(),this._integrationMaterial=yg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Dd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-gg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ld*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function vg(){return Ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ld}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yg(){return Ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Mg(){return Ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Nr||f===Ur)if(t.has(h)){let u=t.get(h).texture;return o(u,h.mapping)}else{let u=h.image;if(u&&u.height>0){let v=new Xr(u.height);return v.fromEquirectangularTexture(s,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,u=f===Nr||f===Ur,v=f===si||f===vi;if(u||v){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new cl(s)),m=u?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return u&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new cl(s)),m=u?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,f){return f===Nr?h.mapping=si:f===Ur&&(h.mapping=vi),h}function l(h){let f=0,u=6;for(let v=0;v<u;v++)h[v]!==void 0&&f++;return f===u}function c(h){let f=h.target;f.removeEventListener("dispose",c);let u=t.get(f);u!==void 0&&(t.delete(f),u.dispose())}function d(h){let f=h.target;f.removeEventListener("dispose",d);let u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function bg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&On("WebGLRenderer: "+n+" extension not supported."),i}}}function wg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(u=>delete i[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete i[u.id],a.unregister(u);let v=r.get(u);v&&(t.remove(v),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function d(u){let v=u.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function p(u){let v=u.index,m=u.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,x=m.count>=65535?ei:Pi,b=new x(Math.ceil(y/3)*6,1),C=b.array;if(v!==null){let _=v.array;g=v.version;for(let M=0,w=0;M<y;M+=3){let S=_[M+0],A=_[M+1],P=_[M+2];C[w++]=S,C[w++]=A,C[w++]=A,C[w++]=P,C[w++]=P,C[w++]=S}}else{g=m.version;for(let _=0,M=0;_<y;_+=3){let w=_+0,S=_+1,A=_+2;C[M++]=w,C[M++]=S,C[M++]=S,C[M++]=A,C[M++]=A,C[M++]=w}}b.version=g;let E=r.get(u);E&&t.remove(E),r.set(u,b)}function h(u){let v=r.get(u);if(v){let m=u.index;m!==null&&v.version<m.version&&p(u)}else p(u);return r.get(u)}function f(){for(let u in i){let v=i[u].deref();v!==void 0&&l(v)}}return{get:c,update:d,getWireframeAttribute:h,dispose:f}}function Eg(s,t,e){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){s.drawElements(n,h,r,p*a),e.update(h,n,1)}function c(p,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,p*a,f),e.update(h,n,f))}function d(p,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Tg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ag(s,t,e){let n=new WeakMap,i=new be;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==p){let w=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;f===!0&&(x=1),u===!0&&(x=2),v===!0&&(x=3);let b=o.attributes.position.count*x,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*C*4*p),_=new nr(E,b,C,p);_.type=dn,_.needsUpdate=!0;let M=x*4;for(let S=0;S<p;S++){let A=m[S],P=g[S],I=y[S],D=b*C*4*S;for(let O=0;O<A.count;O++){let B=O*M;f===!0&&(i.fromBufferAttribute(A,O),E[D+B+0]=i.x,E[D+B+1]=i.y,E[D+B+2]=i.z,E[D+B+3]=0),u===!0&&(i.fromBufferAttribute(P,O),E[D+B+4]=i.x,E[D+B+5]=i.y,E[D+B+6]=i.z,E[D+B+7]=0),v===!0&&(i.fromBufferAttribute(I,O),E[D+B+8]=i.x,E[D+B+9]=i.y,E[D+B+10]=i.z,E[D+B+11]=I.itemSize===4?i.w:1)}}h={count:p,texture:_,size:new lt(b,C)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let u=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",u),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Rg(s,t,e,n,i){let r=new WeakMap;function a(c){let d=i.render.frame,p=c.geometry,h=t.get(c,p);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var Cg={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function Ig(s,t,e,n,i,r){let a=new ln(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Ae;d.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let p=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Te(d,p),f=new Ir(-1,1,1,-1,0,1),u=null,v=null,m=!1,g,y=null,x=[],b=!1,C=performance.now();this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let M=0;M<x.length;M++){let w=x[M];w.setSize&&w.setSize(E,_)}},this.setEffects=function(E){x=E,b=x.length>0&&x[0].isRenderPass===!0;let _=a.width,M=a.height;x.length>0&&o===null&&(o=new ln(_,M,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(_,M,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&x.some(S=>S.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new ni(_,M),r===!0&&(c.format=Gn,c.type=Hi)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let S=0;S<x.length;S++){let A=x[S];A.setSize&&A.setSize(_,M),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,_){if(m||E.toneMapping===xn&&x.length===0)return!1;if(y=_,_!==null){let M=_.width,w=_.height;(a.width!==M||a.height!==w)&&this.setSize(M,w)}return b===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=xn,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=g,m=!0;let _=performance.now(),M=(_-C)/1e3;C=_;let w=a,S=o;for(let A=0;A<x.length;A++){let P=x[A];P.enabled!==!1&&(P.render(E,S,w,M),P.needsSwap!==!1&&(w=S,S=S===o?l:o))}if(u!==E.outputColorSpace||v!==E.toneMapping){u=E.outputColorSpace,v=E.toneMapping,p.defines={},ue.getTransfer(u)===me&&(p.defines.SRGB_TRANSFER="");let A=Cg[v];A&&(p.defines[A]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=w.texture,E.setRenderTarget(y),E.render(h,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),p.dispose()}}var Nd=new tn,Ud=new ni(1,1),Fd=new ur(1),Od=new nr,Bd=new Ya,zd=new hr,fd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),_d=new Float32Array(4);function Ds(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=fd[i];if(r===void 0&&(r=new Float32Array(i),fd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ul(s,t){let e=pd[t];e===void 0&&(e=new Int32Array(t),pd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Pg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function Ug(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;_d.set(n),s.uniformMatrix2fv(this.addr,!1,_d),He(e,n)}}function Fg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;gd.set(n),s.uniformMatrix3fv(this.addr,!1,gd),He(e,n)}}function Og(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;md.set(n),s.uniformMatrix4fv(this.addr,!1,md),He(e,n)}}function Bg(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function Vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function dl(s){return s.version===0&&(s.compareFunction=Cc,s.needsUpdate=!0),s}function qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=dl(Ud):r=Nd,e.setTexture2D(t||r,i)}function Yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Bd,i)}function Zg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=dl(Fd):r=zd,e.setTextureCube(t||r,i)}function Jg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Od,i)}function $g(s){switch(s){case 5126:return Pg;case 35664:return Lg;case 35665:return Dg;case 35666:return Ng;case 35674:return Ug;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}function Kg(s,t){s.uniform1fv(this.addr,t)}function Qg(s,t){let e=Ds(t,this.size,2);s.uniform2fv(this.addr,e)}function jg(s,t){let e=Ds(t,this.size,3);s.uniform3fv(this.addr,e)}function t_(s,t){let e=Ds(t,this.size,4);s.uniform4fv(this.addr,e)}function e_(s,t){let e=Ds(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function n_(s,t){let e=Ds(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function i_(s,t){let e=Ds(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function s_(s,t){s.uniform1iv(this.addr,t)}function r_(s,t){s.uniform2iv(this.addr,t)}function a_(s,t){s.uniform3iv(this.addr,t)}function o_(s,t){s.uniform4iv(this.addr,t)}function l_(s,t){s.uniform1uiv(this.addr,t)}function c_(s,t){s.uniform2uiv(this.addr,t)}function h_(s,t){s.uniform3uiv(this.addr,t)}function u_(s,t){s.uniform4uiv(this.addr,t)}function d_(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=dl(Ud):a=Nd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function f_(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Bd,r[a])}function p_(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=dl(Fd):a=zd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function m_(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Od,r[a])}function g_(s){switch(s){case 5126:return Kg;case 35664:return Qg;case 35665:return jg;case 35666:return t_;case 35674:return e_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$g(e.type)}},qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g_(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function xd(s,t){s.seq.push(t),s.map[t.id]=t}function __(s,t,e){let n=s.name,i=n.length;for(Vc.lastIndex=0;;){let r=Vc.exec(n),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){xd(e,c===void 0?new Xc(o,s,t):new qc(o,s,t));break}else{let p=e.map[o];p===void 0&&(p=new Yc(o),xd(e,p)),e=p}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);__(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function vd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var x_=37297,v_=0;function y_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yd=new Kt;function M_(s){ue._getMatrix(yd,ue.workingColorSpace,s);let t=`mat3( ${yd.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case js:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Md(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+y_(s.getShaderSource(t),o)}else return r}function S_(s,t){let e=M_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b_={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[mc]:"ACESFilmic",[_c]:"AgX",[xc]:"Neutral",[gc]:"Custom"};function w_(s,t){let e=b_[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var al=new N;function E_(){ue.getLuminanceCoefficients(al);let s=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function A_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function R_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Wr(s){return s!==""}function Sd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(s){return s.replace(C_,I_)}function I_(s,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zc(e)}var P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(s){return s.replace(P_,L_)}function L_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ed(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var D_={[Oi]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function N_(s){return D_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U_={[vi]:"ENVMAP_MODE_REFRACTION"};function F_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":U_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O_={[Dr]:"ENVMAP_BLENDING_MULTIPLY",[Ou]:"ENVMAP_BLENDING_MIX",[Bu]:"ENVMAP_BLENDING_ADD"};function B_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":O_[s.combine]||"ENVMAP_BLENDING_NONE"}function z_(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=N_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=F_(e),p=B_(e),h=T_(e),f=A_(r),u=i.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wr).join(`
`),m.length>0&&(m+=`
`)):(v=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),m=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xn?"#define TONE_MAPPING":"",e.toneMapping!==xn?ae.tonemapping_pars_fragment:"",e.toneMapping!==xn?w_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,S_("linearToOutputTexel",e.outputColorSpace),E_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Zc(a),a=Sd(a,e),a=bd(a,e),o=Zc(o),o=Sd(o,e),o=bd(o,e),a=wd(a),o=wd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,x=g+m+o,b=vd(i,i.VERTEX_SHADER,y),C=vd(i,i.FRAGMENT_SHADER,x);i.attachShader(u,b),i.attachShader(u,C),e.index0AttributeName!==void 0?i.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u);function E(S){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(u)||"",P=i.getShaderInfoLog(b)||"",I=i.getShaderInfoLog(C)||"",D=A.trim(),O=P.trim(),B=I.trim(),z=!0,W=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,u,b,C);else{let V=Md(i,b,"vertex"),U=Md(i,C,"fragment");Xt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+V+`
`+U)}else D!==""?Jt("WebGLProgram: Program Info Log:",D):(O===""||B==="")&&(W=!1);W&&(S.diagnostics={runnable:z,programLog:D,vertexShader:{log:O,prefix:v},fragmentShader:{log:B,prefix:m}})}i.deleteShader(b),i.deleteShader(C),_=new Ps(i,u),M=R_(i,u)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(u,x_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v_++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=b,this.fragmentShader=C,this}var k_=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $c(t),e.set(t,n)),n}},$c=class{constructor(t){this.id=k_++,this.code=t,this.usedTimes=0}};function H_(s){return s===yi||s===kr||s===Hr}function V_(s,t,e,n,i,r){let a=new ms,o=new Jc,l=new Set,c=[],d=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function u(_,M,w,S,A,P){let I=S.fog,D=A.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?S.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||O,B),W=h[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&Jt("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let U=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=U!==void 0?U.length:0,j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let ut,q,K,G;if(W){let At=Xn[W];ut=At.vertexShader,q=At.fragmentShader}else{ut=_.vertexShader,q=_.fragmentShader;let At=o.getVertexShaderStage(_),se=o.getFragmentShaderStage(_);o.update(_,At,se),K=At.id,G=se.id}let Q=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),mt=A.isInstancedMesh===!0,It=A.isBatchedMesh===!0,ft=!!_.map,Ft=!!_.matcap,kt=!!z,et=kt&&z.isPMREMTexture===!0,at=!!_.aoMap,dt=!!_.lightMap,Mt=!!_.bumpMap&&_.wireframe===!1,gt=!!_.normalMap,Wt=!!_.displacementMap,Dt=!!_.emissiveMap,jt=!!_.metalnessMap,ne=!!_.roughnessMap,te=_.anisotropy>0,k=_.clearcoat>0,Le=_.diffuseRoughness>0,ie=_.dispersion>0,ge=_.retroreflectivity>0,xt=_.iridescence>0,ye=_.sheen>0,Ht=_.transmission>0,Yt=te&&!!_.anisotropyMap,L=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,X=k&&!!_.clearcoatRoughnessMap,ot=Le&&!!_.diffuseRoughnessMap,st=xt&&!!_.iridescenceMap,vt=xt&&!!_.iridescenceThicknessMap,St=ye&&!!_.sheenColorMap,nt=ye&&!!_.sheenRoughnessMap,it=!!_.specularMap,yt=!!_.specularColorMap,Lt=!!_.specularIntensityMap,F=Ht&&!!_.transmissionMap,tt=Ht&&!!_.thicknessMap,ct=!!_.gradientMap,_t=!!_.alphaMap,Et=_.alphaTest>0,Tt=!!_.alphaHash,Zt=!!_.extensions,ht=xn;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ht=s.toneMapping);let ee=et?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Bt={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:ut,fragmentShader:q,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:G,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:It,batchingColor:It&&A._colorsTexture!==null,instancing:mt,instancingColor:mt&&A.instanceColor!==null,instancingMorph:mt&&A.morphTexture!==null,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ft,matcap:Ft,envMap:kt,envMapMode:kt&&z.mapping,envMapPMREM:et,envMapMaxLod:et?ee.length-1:null,envMapSize:et?ee[0].width:null,aoMap:at,lightMap:dt,bumpMap:Mt,normalMap:gt,displacementMap:Wt,emissiveMap:Dt,normalMapObjectSpace:gt&&_.normalMapType===Hu,normalMapTangentSpace:gt&&_.normalMapType===Vr,packedNormalMap:gt&&_.normalMapType===Vr&&H_(_.normalMap.format),metalnessMap:jt,roughnessMap:ne,anisotropy:te,anisotropyMap:Yt,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:Le,diffuseRoughnessMap:ot,dispersion:ie,retroreflection:ge,iridescence:xt,iridescenceMap:st,iridescenceThicknessMap:vt,sheen:ye,sheenColorMap:St,sheenRoughnessMap:nt,specularMap:it,specularColorMap:yt,specularIntensityMap:Lt,transmission:Ht,transmissionMap:F,thicknessMap:tt,gradientMap:ct,opaque:_.transparent===!1&&_.blending===Cs&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Et,alphaHash:Tt,combine:_.combine,mapUv:ft&&f(_.map.channel),aoMapUv:at&&f(_.aoMap.channel),lightMapUv:dt&&f(_.lightMap.channel),bumpMapUv:Mt&&f(_.bumpMap.channel),normalMapUv:gt&&f(_.normalMap.channel),displacementMapUv:Wt&&f(_.displacementMap.channel),emissiveMapUv:Dt&&f(_.emissiveMap.channel),metalnessMapUv:jt&&f(_.metalnessMap.channel),roughnessMapUv:ne&&f(_.roughnessMap.channel),anisotropyMapUv:Yt&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(_.sheenRoughnessMap.channel),specularMapUv:it&&f(_.specularMap.channel),specularColorMapUv:yt&&f(_.specularColorMap.channel),specularIntensityMapUv:Lt&&f(_.specularIntensityMap.channel),transmissionMapUv:F&&f(_.transmissionMap.channel),thicknessMapUv:tt&&f(_.thicknessMap.channel),alphaMapUv:_t&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(gt||te),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(ft||_t),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:rt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:j,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:ht,decodeVideoTexture:ft&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===me,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ze,flipSided:_.side===Ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&_.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function v(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)M.push(w),M.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let M=h[_.type],w;if(M){let S=Xn[M];w=ad.clone(S.uniforms)}else w=_.uniforms;return w}function x(_,M){let w=d.get(M);return w!==void 0?++w.usedTimes:(w=new z_(s,M,_,i),c.push(w),d.set(M,w)),w}function b(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function E(){o.dispose()}return{getParameters:u,getProgramCacheKey:v,getUniforms:y,acquireProgram:x,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:E}}function G_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function W_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Td(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ad(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,u,v,m,g){let y=s[t];return y===void 0?(y={id:h.id,object:h,geometry:f,material:u,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},s[t]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=u,y.materialVariant=a(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,f,u,v,m,g,y){y.reversedDepth===!0&&(m=-m);let x=o(h,f,u,v,m,g);u.transmission>0?n.push(x):u.transparent===!0?i.push(x):e.push(x)}function c(h,f,u,v,m,g){let y=o(h,f,u,v,m,g);u.transmission>0?n.unshift(y):u.transparent===!0?i.unshift(y):e.unshift(y)}function d(h,f){e.length>1&&e.sort(h||W_),n.length>1&&n.sort(f||Td),i.length>1&&i.sort(f||Td)}function p(){for(let h=t,f=s.length;h<f;h++){let u=s[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:p,sort:d}}function X_(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ad,s.set(n,[a])):i>=r.length?(a=new Ad,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function q_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Pt};break;case"SpotLight":e={position:new N,direction:new N,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Y_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Z_=0;function J_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $_(s){let t=new q_,e=Y_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new re,a=new re;function o(c){let d=0,p=0,h=0,f=0,u=0,v=0,m=0,g=0,y=0,x=0,b=0,C=0,E=0,_=0,M=0,w=0;c.sort(J_);for(let A=0,P=c.length;A<P;A++){let I=c[A],D=I.color,O=I.intensity,B=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===yi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=D.r*O,p+=D.g*O,h+=D.b*O;else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,U=e.get(I);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[u]=U,n.sunShadowMap[u]=z;let J=V.getViewportCount();for(let j=0;j<J;j++)n.sunShadowMatrix[v+j]=V.getMatrix(j),n.sunShadowCascade[v+j]=V._cascadeData[j];v+=J,u++}n.sun[f]=W,f++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,U=e.get(I);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=I.shadow.matrix,C++}n.directional[m]=W,m++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(D).multiplyScalar(O),W.distance=B,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[y]=W;let V=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,V.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[y]=V.matrix,I.castShadow){let U=e.get(I);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.spotShadow[y]=U,n.spotShadowMap[y]=z,_++}y++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(D).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=W,x++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let V=I.shadow,U=e.get(I);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[b]=W,b++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=h;let S=n.hash;(S.sunLength!==f||S.directionalLength!==m||S.pointLength!==g||S.spotLength!==y||S.rectAreaLength!==x||S.hemiLength!==b||S.numSunShadows!==u||S.numDirectionalShadows!==C||S.numPointShadows!==E||S.numSpotShadows!==_||S.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=x,n.point.length=g,n.hemi.length=b,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,S.sunLength=f,S.directionalLength=m,S.pointLength=g,S.spotLength=y,S.rectAreaLength=x,S.hemiLength=b,S.numSunShadows=u,S.numDirectionalShadows=C,S.numPointShadows=E,S.numSpotShadows=_,S.numSpotMaps=M,n.version=Z_++)}function l(c,d){let p=0,h=0,f=0,u=0,v=0,m=0,g=d.matrixWorldInverse;for(let y=0,x=c.length;y<x;y++){let b=c[y];if(b.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),p++}else if(b.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),h++}else if(b.isSpotLight){let C=n.spot[u];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),u++}else if(b.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Rd(s){let t=new $_(s),e=[],n=[],i=[];function r(p){d.camera=p,e.length=0,n.length=0,i.length=0}function a(p){p.isLightProbeGrid?i.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),i.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function K_(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Rd(s),t.set(i,[o])):r>=a.length?(o=new Rd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ex=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Cd=new re,Gr=new N,Gc=new N;function nx(s,t,e){let n=new fi,i=new lt,r=new lt,a=new be,o=new io,l=new so,c={},d=e.maxTextureSize,p={[Vn]:Ge,[Ge]:Vn,[ze]:ze},h=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Q_,fragmentShader:j_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let u=new Ae;u.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Te(u,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oi;let g=this.type;this.render=function(E,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===xu&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oi);let w=s.getRenderTarget(),S=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Bi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=g!==this.type;I&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=E.length;D<O;D++){let B=E[D],z=B.shadow;if(z===void 0){Jt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let W=z.getFrameExtents();i.multiply(W),r.copy(z.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/W.x),i.x=r.x*W.x,z.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/W.y),i.y=r.y*W.y,z.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Rs){if(B.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ln(i.x,i.y,{format:yi,type:Pn,minFilter:je,magFilter:je,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new ni(i.x,i.y,dn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Bn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Pe,z.map.depthTexture.magFilter=Pe}else B.isPointLight?(z.map=new Xr(i.x),z.map.depthTexture=new ur(i.x,In)):(z.map=new ln(i.x,i.y),z.map.depthTexture=new ni(i.x,i.y,In)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Bn,this.type===Oi?(z.map.depthTexture.compareFunction=V?Rc:Ac,z.map.depthTexture.minFilter=je,z.map.depthTexture.magFilter=je):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Pe,z.map.depthTexture.magFilter=Pe);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let U=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,M);let J=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let j=0;j<U;j++){let ut=z.getCamera(j);if(B.isPointLight){let q=z.camera,K=z.matrix,G=B.distance||q.far;G!==q.far&&(q.far=G,q.updateProjectionMatrix()),Gr.setFromMatrixPosition(B.matrixWorld),q.position.copy(Gr),Gc.copy(q.position),Gc.add(tx[j]),q.up.copy(ex[j]),q.lookAt(Gc),q.updateMatrixWorld(),K.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Cd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Cd,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,j),s.clear();else{j===0&&(s.setRenderTarget(z.map),s.clear());let q=z.getViewport(j);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),P.viewport(a)}n=z.getFrustum(j),b(_,M,ut,B,J,this.type)}z.isPointLightShadow!==!0&&this.type===Rs&&y(z,M),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(w,S,A)};function y(E,_){let M=t.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ln(i.x,i.y,{format:yi,type:Pn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,M,h,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,M,f,v,null)}function x(E,_,M,w){let S=null,A=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)S=A;else if(S=M.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=S.uuid,I=_.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let O=D[I];O===void 0&&(O=S.clone(),D[I]=O,_.addEventListener("dispose",C)),S=O}if(S.visible=_.visible,S.wireframe=_.wireframe,w===Rs?S.side=_.shadowSide!==null?_.shadowSide:_.side:S.side=_.shadowSide!==null?_.shadowSide:p[_.side],S.alphaMap=_.alphaMap,S.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,S.map=_.map,S.clipShadows=_.clipShadows,S.clippingPlanes=_.clippingPlanes,S.clipIntersection=_.clipIntersection,S.displacementMap=_.displacementMap,S.displacementScale=_.displacementScale,S.displacementBias=_.displacementBias,S.wireframeLinewidth=_.wireframeLinewidth,S.linewidth=_.linewidth,M.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=s.properties.get(S);P.light=M}return S}function b(E,_,M,w,S,A){if(E.visible===!1)return;if(E.layers.test(S)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===Rs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let D=t.update(E),O=E.material;if(Array.isArray(O)){let B=D.groups;for(let z=0,W=B.length;z<W;z++){let V=B[z],U=O[V.materialIndex];if(U&&U.visible){let J=x(E,U,w,A);E.onBeforeShadow(s,E,_,M,D,J,V),s.renderBufferDirect(M,null,D,J,E,V),E.onAfterShadow(s,E,_,M,D,J,V)}}}else if(O.visible){let B=x(E,O,w,A);E.onBeforeShadow(s,E,_,M,D,B,null),s.renderBufferDirect(M,null,D,B,E,null),E.onAfterShadow(s,E,_,M,D,B,null)}}let I=E.children;for(let D=0,O=I.length;D<O;D++)b(I[D],_,M,w,S,A)}function C(E){E.target.removeEventListener("dispose",C);for(let M in c){let w=c[M],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}function ix(s,t){function e(){let F=!1,tt=new be,ct=null,_t=new be(0,0,0,0);return{setMask:function(Et){ct!==Et&&!F&&(s.colorMask(Et,Et,Et,Et),ct=Et)},setLocked:function(Et){F=Et},setClear:function(Et,Tt,Zt,ht,ee){ee===!0&&(Et*=ht,Tt*=ht,Zt*=ht),tt.set(Et,Tt,Zt,ht),_t.equals(tt)===!1&&(s.clearColor(Et,Tt,Zt,ht),_t.copy(tt))},reset:function(){F=!1,ct=null,_t.set(-1,0,0,0)}}}function n(){let F=!1,tt=!1,ct=null,_t=null,Et=null;return{setReversed:function(Tt){if(tt!==Tt){let Zt=t.get("EXT_clip_control");Tt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),tt=Tt;let ht=Et;Et=null,this.setClear(ht)}},getReversed:function(){return tt},setTest:function(Tt){Tt?rt(s.DEPTH_TEST):mt(s.DEPTH_TEST)},setMask:function(Tt){ct!==Tt&&!F&&(s.depthMask(Tt),ct=Tt)},setFunc:function(Tt){if(tt&&(Tt=Ku[Tt]),_t!==Tt){switch(Tt){case Na:s.depthFunc(s.NEVER);break;case Ua:s.depthFunc(s.ALWAYS);break;case Fa:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case Oa:s.depthFunc(s.EQUAL);break;case Ba:s.depthFunc(s.GEQUAL);break;case za:s.depthFunc(s.GREATER);break;case ka:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){Et!==Tt&&(Et=Tt,tt&&(Tt=1-Tt),s.clearDepth(Tt))},reset:function(){F=!1,ct=null,_t=null,Et=null,tt=!1}}}function i(){let F=!1,tt=null,ct=null,_t=null,Et=null,Tt=null,Zt=null,ht=null,ee=null;return{setTest:function(Bt){F||(Bt?rt(s.STENCIL_TEST):mt(s.STENCIL_TEST))},setMask:function(Bt){tt!==Bt&&!F&&(s.stencilMask(Bt),tt=Bt)},setFunc:function(Bt,At,se){(ct!==Bt||_t!==At||Et!==se)&&(s.stencilFunc(Bt,At,se),ct=Bt,_t=At,Et=se)},setOp:function(Bt,At,se){(Tt!==Bt||Zt!==At||ht!==se)&&(s.stencilOp(Bt,At,se),Tt=Bt,Zt=At,ht=se)},setLocked:function(Bt){F=Bt},setClear:function(Bt){ee!==Bt&&(s.clearStencil(Bt),ee=Bt)},reset:function(){F=!1,tt=null,ct=null,_t=null,Et=null,Tt=null,Zt=null,ht=null,ee=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,d={},p={},h={},f=new WeakMap,u=[],v=null,m=!1,g=null,y=null,x=null,b=null,C=null,E=null,_=null,M=new Pt(0,0,0),w=0,S=!1,A=null,P=null,I=null,D=null,O=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=W>=2);let U=null,J={},j=s.getParameter(s.SCISSOR_BOX),ut=s.getParameter(s.VIEWPORT),q=new be().fromArray(j),K=new be().fromArray(ut);function G(F,tt,ct,_t){let Et=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(F,Tt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<ct;Zt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,Et):s.texImage2D(tt+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Et);return Tt}let Q={};Q[s.TEXTURE_2D]=G(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=G(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=G(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=G(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(us),gt(!1),Wt(ac),rt(s.CULL_FACE),dt(Bi);function rt(F){d[F]!==!0&&(s.enable(F),d[F]=!0)}function mt(F){d[F]!==!1&&(s.disable(F),d[F]=!1)}function It(F,tt){return F===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===tt&&h[s.READ_FRAMEBUFFER]===tt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,tt),h[s.DRAW_FRAMEBUFFER]=tt,h[s.READ_FRAMEBUFFER]=tt,!0):h[F]===tt?!1:(s.bindFramebuffer(F,tt),h[F]=tt,!0)}function ft(F){return F===s.FRAMEBUFFER&&(F=s.DRAW_FRAMEBUFFER),h[F]||null}function Ft(F,tt){let ct=u,_t=!1;if(F){ct=f.get(tt),ct===void 0&&(ct=[],f.set(tt,ct));let Et=F.textures;if(ct.length!==Et.length||ct[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,Zt=Et.length;Tt<Zt;Tt++)ct[Tt]=s.COLOR_ATTACHMENT0+Tt;ct.length=Et.length,_t=!0}}else ct[0]!==s.BACK&&(ct[0]=s.BACK,_t=!0);_t&&s.drawBuffers(ct)}function kt(F){return v!==F?(s.useProgram(F),v=F,!0):!1}let et={[zi]:s.FUNC_ADD,[yu]:s.FUNC_SUBTRACT,[Mu]:s.FUNC_REVERSE_SUBTRACT};et[Su]=s.MIN,et[bu]=s.MAX;let at={[wu]:s.ZERO,[Eu]:s.ONE,[Tu]:s.SRC_COLOR,[hc]:s.SRC_ALPHA,[Lu]:s.SRC_ALPHA_SATURATE,[Iu]:s.DST_COLOR,[Ru]:s.DST_ALPHA,[Au]:s.ONE_MINUS_SRC_COLOR,[uc]:s.ONE_MINUS_SRC_ALPHA,[Pu]:s.ONE_MINUS_DST_COLOR,[Cu]:s.ONE_MINUS_DST_ALPHA,[Du]:s.CONSTANT_COLOR,[Nu]:s.ONE_MINUS_CONSTANT_COLOR,[Uu]:s.CONSTANT_ALPHA,[Fu]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(F,tt,ct,_t,Et,Tt,Zt,ht,ee,Bt){if(F===Bi){m===!0&&(mt(s.BLEND),m=!1);return}if(m===!1&&(rt(s.BLEND),m=!0),F!==vu){if(F!==g||Bt!==S){if((y!==zi||C!==zi)&&(s.blendEquation(s.FUNC_ADD),y=zi,C=zi),Bt)switch(F){case Cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oc:s.blendFunc(s.ONE,s.ONE);break;case lc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xt("WebGLState: Invalid blending: ",F);break}else switch(F){case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case lc:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",F);break}x=null,b=null,E=null,_=null,M.set(0,0,0),w=0,g=F,S=Bt}return}Et=Et||tt,Tt=Tt||ct,Zt=Zt||_t,(tt!==y||Et!==C)&&(s.blendEquationSeparate(et[tt],et[Et]),y=tt,C=Et),(ct!==x||_t!==b||Tt!==E||Zt!==_)&&(s.blendFuncSeparate(at[ct],at[_t],at[Tt],at[Zt]),x=ct,b=_t,E=Tt,_=Zt),(ht.equals(M)===!1||ee!==w)&&(s.blendColor(ht.r,ht.g,ht.b,ee),M.copy(ht),w=ee),g=F,S=!1}function Mt(F,tt){F.side===ze?mt(s.CULL_FACE):rt(s.CULL_FACE);let ct=F.side===Ge;tt&&(ct=!ct),gt(ct),F.blending===Cs&&F.transparent===!1?dt(Bi):dt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let _t=F.stencilWrite;o.setTest(_t),_t&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),jt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function gt(F){A!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),A=F)}function Wt(F){F!==gu?(rt(s.CULL_FACE),F!==P&&(F===ac?s.cullFace(s.BACK):F===_u?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):mt(s.CULL_FACE),P=F}function Dt(F){F!==I&&(z&&s.lineWidth(F),I=F)}function jt(F,tt,ct){F?(rt(s.POLYGON_OFFSET_FILL),(D!==tt||O!==ct)&&(D=tt,O=ct,a.getReversed()&&(tt=-tt,ct=-ct),s.polygonOffset(tt,ct))):mt(s.POLYGON_OFFSET_FILL)}function ne(F){F?rt(s.SCISSOR_TEST):mt(s.SCISSOR_TEST)}function te(F){F===void 0&&(F=s.TEXTURE0+B-1),U!==F&&(s.activeTexture(F),U=F)}function k(F,tt,ct){ct===void 0&&(U===null?ct=s.TEXTURE0+B-1:ct=U);let _t=J[ct];_t===void 0&&(_t={type:void 0,texture:void 0},J[ct]=_t),(_t.type!==F||_t.texture!==tt)&&(U!==ct&&(s.activeTexture(ct),U=ct),s.bindTexture(F,tt||Q[F]),_t.type=F,_t.texture=tt)}function Le(){let F=J[U];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ie(){try{s.compressedTexImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function ge(){try{s.compressedTexImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function xt(){try{s.texSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function ye(){try{s.texSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Ht(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Yt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function L(){try{s.texStorage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function T(){try{s.texStorage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function X(){try{s.texImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function ot(){try{s.texImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function st(F){return p[F]!==void 0?p[F]:s.getParameter(F)}function vt(F,tt){p[F]!==tt&&(s.pixelStorei(F,tt),p[F]=tt)}function St(F){q.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function nt(F){K.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function it(F,tt){let ct=c.get(tt);ct===void 0&&(ct=new WeakMap,c.set(tt,ct));let _t=ct.get(F);_t===void 0&&(_t=s.getUniformBlockIndex(tt,F.name),s.uniformBlockBinding(tt,_t,_t),ct.set(F,_t))}function yt(F,tt,ct){let Et=c.get(tt).get(F);l[Et]!==ct&&(s.bindBufferBase(s.UNIFORM_BUFFER,Et,ct),l[Et]=ct)}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},p={},U=null,J={},h={},l={},f=new WeakMap,u=[],v=null,m=!1,g=null,y=null,x=null,b=null,C=null,E=null,_=null,M=new Pt(0,0,0),w=0,S=!1,A=null,P=null,I=null,D=null,O=null,q.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:mt,bindFramebuffer:It,getBoundFramebuffer:ft,drawBuffers:Ft,useProgram:kt,setBlending:dt,setMaterial:Mt,setFlipSided:gt,setCullFace:Wt,setLineWidth:Dt,setPolygonOffset:jt,setScissorTest:ne,activeTexture:te,bindTexture:k,unbindTexture:Le,compressedTexImage2D:ie,compressedTexImage3D:ge,texImage2D:X,texImage3D:ot,pixelStorei:vt,getParameter:st,updateUBOMapping:it,uniformBlockBinding:yt,texStorage2D:L,texStorage3D:T,texSubImage2D:xt,texSubImage3D:ye,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Yt,scissor:St,viewport:nt,reset:Lt}}function sx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,d=new WeakMap,p=new Set,h,f=new WeakMap,u=new Set,v=new FinalizationRegistry(L=>u.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return m?new OffscreenCanvas(L,T):tr("canvas")}function y(L,T,X){let ot=1,st=Yt(L);if((st.width>X||st.height>X)&&(ot=X/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let vt=Math.floor(ot*st.width),St=Math.floor(ot*st.height);h===void 0&&(h=g(vt,St));let nt=T?g(vt,St):h;return nt.width=vt,nt.height=St,nt.getContext("2d").drawImage(L,0,0,vt,St),Jt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+vt+"x"+St+")."),nt}else return"data"in L&&Jt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function x(L){return L.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){s.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(L,T,X,ot,st,vt=!1){if(L!==null){if(s[L]!==void 0)return s[L];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let St;ot&&(St=t.get("EXT_texture_norm16"),St||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===s.RED&&(X===s.FLOAT&&(nt=s.R32F),X===s.HALF_FLOAT&&(nt=s.R16F),X===s.UNSIGNED_BYTE&&(nt=s.R8),X===s.UNSIGNED_SHORT&&St&&(nt=St.R16_EXT),X===s.SHORT&&St&&(nt=St.R16_SNORM_EXT)),T===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.R8UI),X===s.UNSIGNED_SHORT&&(nt=s.R16UI),X===s.UNSIGNED_INT&&(nt=s.R32UI),X===s.BYTE&&(nt=s.R8I),X===s.SHORT&&(nt=s.R16I),X===s.INT&&(nt=s.R32I)),T===s.RG&&(X===s.FLOAT&&(nt=s.RG32F),X===s.HALF_FLOAT&&(nt=s.RG16F),X===s.UNSIGNED_BYTE&&(nt=s.RG8),X===s.UNSIGNED_SHORT&&St&&(nt=St.RG16_EXT),X===s.SHORT&&St&&(nt=St.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.RG8UI),X===s.UNSIGNED_SHORT&&(nt=s.RG16UI),X===s.UNSIGNED_INT&&(nt=s.RG32UI),X===s.BYTE&&(nt=s.RG8I),X===s.SHORT&&(nt=s.RG16I),X===s.INT&&(nt=s.RG32I)),T===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),X===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),X===s.UNSIGNED_INT&&(nt=s.RGB32UI),X===s.BYTE&&(nt=s.RGB8I),X===s.SHORT&&(nt=s.RGB16I),X===s.INT&&(nt=s.RGB32I)),T===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),X===s.UNSIGNED_INT&&(nt=s.RGBA32UI),X===s.BYTE&&(nt=s.RGBA8I),X===s.SHORT&&(nt=s.RGBA16I),X===s.INT&&(nt=s.RGBA32I)),T===s.RGB&&(X===s.UNSIGNED_SHORT&&St&&(nt=St.RGB16_EXT),X===s.SHORT&&St&&(nt=St.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),T===s.RGBA){let it=vt?js:ue.getTransfer(st);X===s.FLOAT&&(nt=s.RGBA32F),X===s.HALF_FLOAT&&(nt=s.RGBA16F),X===s.UNSIGNED_BYTE&&(nt=it===me?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&St&&(nt=St.RGBA16_EXT),X===s.SHORT&&St&&(nt=St.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(L,T){let X;return L?T===null||T===In||T===Hi?X=s.DEPTH24_STENCIL8:T===dn?X=s.DEPTH32F_STENCIL8:T===Is&&(X=s.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===In||T===Hi?X=s.DEPTH_COMPONENT24:T===dn?X=s.DEPTH_COMPONENT32F:T===Is&&(X=s.DEPTH_COMPONENT16),X}function M(L,T){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pe&&L.minFilter!==je?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function w(L){let T=new WeakRef(L);n.get(L).__ref=T,u.add(T),v.register(L,T,T)}function S(L){let T=n.get(L).__ref;T!==void 0&&(u.delete(T),v.unregister(T))}function A(L){I(L.target)}function P(L){D(L.target)}function I(L){L.removeEventListener("dispose",A),S(L),B(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&p.delete(L)}function D(L){L.removeEventListener("dispose",P),S(L),W(L)}function O(){for(let L of u){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):I(T))}u.clear(),p.clear()}function B(L){let T=n.get(L);if(T.__webglInit===void 0)return;let X=L.source,ot=f.get(X);if(ot){let st=ot[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&z(L),Object.keys(ot).length===0&&f.delete(X)}n.remove(L)}function z(L){let T=n.get(L);s.deleteTexture(T.__webglTexture);let X=L.source,ot=f.get(X);delete ot[T.__cacheKey],a.memory.textures--}function W(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&I(X),L.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let vt=0;vt<T.__webglFramebuffer[st].length;vt++)s.deleteFramebuffer(T.__webglFramebuffer[st][vt]);else s.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)s.deleteFramebuffer(T.__webglFramebuffer[st]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ot=L.textures;for(let st=0,vt=ot.length;st<vt;st++){let St=n.get(ot[st]);St.__webglTexture&&(s.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(ot[st])}n.remove(L)}let V=0;function U(){V=0}function J(){return V}function j(L){V=L}function ut(){let L=V;return L>=i.maxTextures&&Jt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,L}function q(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function K(L,T){let X=n.get(L);if(L.isVideoTexture&&ye(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ot=L.image;if(ot===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(X,L,T);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+T)}function G(L,T){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){dt(X,L,T);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+T)}function Q(L,T){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){dt(X,L,T);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+T)}function rt(L,T){let X=n.get(L);if(L.version>0&&X.__version!==L.version){Mt(X,L,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+T)}let mt={[Ha]:s.REPEAT,[Fn]:s.CLAMP_TO_EDGE,[Va]:s.MIRRORED_REPEAT},It={[Pe]:s.NEAREST,[vo]:s.NEAREST_MIPMAP_NEAREST,[yc]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[zu]:s.LINEAR_MIPMAP_NEAREST,[ki]:s.LINEAR_MIPMAP_LINEAR},ft={[Gu]:s.NEVER,[Cc]:s.ALWAYS,[Wu]:s.LESS,[Ac]:s.LEQUAL,[Xu]:s.EQUAL,[Rc]:s.GEQUAL,[qu]:s.GREATER,[Yu]:s.NOTEQUAL};function Ft(L,T){let X=T.magFilter,ot=T.minFilter;if(T.type===dn&&T.format!==Bn&&T.format!==Gn&&t.has("OES_texture_float_linear")===!1&&((X!==Pe||ot!==Pe&&ot!==vo)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Pe,ot=ot!==Pe&&ot!==je&&T.mipmaps.length>0?vo:Pe),s.texParameteri(L,s.TEXTURE_WRAP_S,mt[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,mt[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,mt[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,It[X]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,It[ot]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pe||T.minFilter!==yc&&T.minFilter!==ki||T.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function kt(L,T){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",A),w(T));let ot=T.source,st=f.get(ot);st===void 0&&(st={},f.set(ot,st));let vt=q(T);if(vt!==L.__cacheKey){st[vt]===void 0&&(st[vt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),st[vt].usedTimes++;let St=st[L.__cacheKey];St!==void 0&&(st[L.__cacheKey].usedTimes--,St.usedTimes===0&&z(T)),L.__cacheKey=vt,L.__webglTexture=st[vt].texture}return X}function et(L,T,X){return Math.floor(Math.floor(L/X)/T)}function at(L,T,X,ot){let vt=L.updateRanges;if(vt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,X,ot,T.data);else{vt.sort((Lt,F)=>Lt.start-F.start);let St=0;for(let Lt=1;Lt<vt.length;Lt++){let F=vt[St],tt=vt[Lt],ct=F.start+F.count,_t=et(tt.start,T.width,4),Et=et(F.start,T.width,4);tt.start<=ct+1&&_t===Et&&et(tt.start+tt.count-1,T.width,4)===_t?F.count=Math.max(F.count,tt.start+tt.count-F.start):(++St,vt[St]=tt)}vt.length=St+1;let nt=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),yt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Lt=0,F=vt.length;Lt<F;Lt++){let tt=vt[Lt],ct=Math.floor(tt.start/4),_t=Math.ceil(tt.count/4),Et=ct%T.width,Tt=Math.floor(ct/T.width),Zt=_t,ht=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(s.TEXTURE_2D,0,Et,Tt,Zt,ht,X,ot,T.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt)}}function dt(L,T,X){let ot=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=s.TEXTURE_3D);let st=kt(L,T),vt=T.source;e.bindTexture(ot,L.__webglTexture,s.TEXTURE0+X);let St=n.get(vt);if(vt.version!==St.__version||st===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ht=ue.getPrimaries(ue.workingColorSpace),ee=T.colorSpace===ri?null:ue.getPrimaries(T.colorSpace),Bt=T.colorSpace===ri||ht===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let it=y(T.image,!1,i.maxTextureSize);it=Ht(T,it);let yt=r.convert(T.format,T.colorSpace),Lt=r.convert(T.type),F=E(T.internalFormat,yt,Lt,T.normalized,T.colorSpace,T.isVideoTexture);Ft(ot,T);let tt,ct=T.mipmaps,_t=T.isVideoTexture!==!0,Et=St.__version===void 0||st===!0,Tt=vt.dataReady,Zt=M(T,it);if(T.isDepthTexture)F=_(T.format===Gn,T.type),Et&&(_t?e.texStorage2D(s.TEXTURE_2D,1,F,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,F,it.width,it.height,0,yt,Lt,null));else if(T.isDataTexture)if(ct.length>0){_t&&Et&&e.texStorage2D(s.TEXTURE_2D,Zt,F,ct[0].width,ct[0].height);for(let ht=0,ee=ct.length;ht<ee;ht++)tt=ct[ht],_t?Tt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,tt.width,tt.height,yt,Lt,tt.data):e.texImage2D(s.TEXTURE_2D,ht,F,tt.width,tt.height,0,yt,Lt,tt.data);T.generateMipmaps=!1}else _t?(Et&&e.texStorage2D(s.TEXTURE_2D,Zt,F,it.width,it.height),Tt&&at(T,it,yt,Lt)):e.texImage2D(s.TEXTURE_2D,0,F,it.width,it.height,0,yt,Lt,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_t&&Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,F,ct[0].width,ct[0].height,it.depth);for(let ht=0,ee=ct.length;ht<ee;ht++)if(tt=ct[ht],T.format!==Ln)if(yt!==null)if(_t){if(Tt)if(T.layerUpdates.size>0){let Bt=Fc(tt.width,tt.height,T.format,T.type);for(let At of T.layerUpdates){let se=tt.data.subarray(At*Bt/tt.data.BYTES_PER_ELEMENT,(At+1)*Bt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,At,tt.width,tt.height,1,yt,se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,tt.width,tt.height,it.depth,yt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,F,tt.width,tt.height,it.depth,0,tt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Tt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,tt.width,tt.height,it.depth,yt,Lt,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,F,tt.width,tt.height,it.depth,0,yt,Lt,tt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_t&&Et&&e.texStorage2D(s.TEXTURE_2D,Zt,F,ct[0].width,ct[0].height);for(let ht=0,ee=ct.length;ht<ee;ht++)tt=ct[ht],T.format!==Ln?yt!==null?_t?Tt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,tt.width,tt.height,yt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,F,tt.width,tt.height,0,tt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Tt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,tt.width,tt.height,yt,Lt,tt.data):e.texImage2D(s.TEXTURE_2D,ht,F,tt.width,tt.height,0,yt,Lt,tt.data)}else if(T.isDataArrayTexture)if(_t){if(Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,F,it.width,it.height,it.depth),Tt)if(T.layerUpdates.size>0){let ht=Fc(it.width,it.height,T.format,T.type);for(let ee of T.layerUpdates){let Bt=it.data.subarray(ee*ht/it.data.BYTES_PER_ELEMENT,(ee+1)*ht/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,it.width,it.height,1,yt,Lt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,Lt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,F,it.width,it.height,it.depth,0,yt,Lt,it.data);else if(T.isData3DTexture)_t?(Et&&e.texStorage3D(s.TEXTURE_3D,Zt,F,it.width,it.height,it.depth),Tt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,Lt,it.data)):e.texImage3D(s.TEXTURE_3D,0,F,it.width,it.height,it.depth,0,yt,Lt,it.data);else if(T.isFramebufferTexture){if(Et)if(_t)e.texStorage2D(s.TEXTURE_2D,Zt,F,it.width,it.height);else{let ht=it.width,ee=it.height;for(let Bt=0;Bt<Zt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,F,ht,ee,0,yt,Lt,null),ht>>=1,ee>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ht=s.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ht){ht.appendChild(it),p.add(T),ht.onpaint=se=>{let Fe=se.changedElements;for(let Mn of p)Fe.includes(Mn.image)&&(Mn.needsUpdate=!0)},ht.requestPaint();return}let ee;try{ee=ht.getElementImageDefaultSize(it)}catch(se){if(se.name!=="InvalidStateError")throw se;ht.requestPaint();return}let Bt=Math.ceil(ee.width),At=Math.ceil(ee.height);if(Bt===0||At===0)return;(Et||L.__width!==Bt||L.__height!==At)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Bt,At,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Bt,L.__height=At),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,it,{width:Bt,height:At}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ct.length>0){if(_t&&Et){let ht=Yt(ct[0]);e.texStorage2D(s.TEXTURE_2D,Zt,F,ht.width,ht.height)}for(let ht=0,ee=ct.length;ht<ee;ht++)tt=ct[ht],_t?Tt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,yt,Lt,tt):e.texImage2D(s.TEXTURE_2D,ht,F,yt,Lt,tt);T.generateMipmaps=!1}else if(_t){if(Et){let ht=Yt(it);e.texStorage2D(s.TEXTURE_2D,Zt,F,ht.width,ht.height)}Tt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Lt,it)}else e.texImage2D(s.TEXTURE_2D,0,F,yt,Lt,it);x(T)&&T.mipmapsAutoUpdate===!0&&b(ot),St.__version=vt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Mt(L,T,X){if(T.image.length!==6)return;let ot=kt(L,T),st=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+X);let vt=n.get(st);if(st.version!==vt.__version||ot===!0){e.activeTexture(s.TEXTURE0+X);let St=ue.getPrimaries(ue.workingColorSpace),nt=T.colorSpace===ri?null:ue.getPrimaries(T.colorSpace),it=T.colorSpace===ri||St===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let yt=T.isCompressedTexture||T.image[0].isCompressedTexture,Lt=T.image[0]&&T.image[0].isDataTexture,F=[];for(let At=0;At<6;At++)!yt&&!Lt?F[At]=y(T.image[At],!0,i.maxCubemapSize):F[At]=Lt?T.image[At].image:T.image[At],F[At]=Ht(T,F[At]);let tt=F[0],ct=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),Et=E(T.internalFormat,ct,_t,T.normalized,T.colorSpace),Tt=T.isVideoTexture!==!0,Zt=vt.__version===void 0||ot===!0,ht=st.dataReady,ee=M(T,tt);Ft(s.TEXTURE_CUBE_MAP,T);let Bt;if(T.isDepthTexture){if(Et=_(T.format===Gn,T.type),Zt)if(Tt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Et,tt.width,tt.height);else for(let At=0;At<6;At++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Et,tt.width,tt.height,0,ct,_t,null)}else if(yt){Tt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Et,tt.width,tt.height);for(let At=0;At<6;At++){Bt=F[At].mipmaps;for(let se=0;se<Bt.length;se++){let Fe=Bt[se];T.format!==Ln?ct!==null?Tt?ht&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,0,0,Fe.width,Fe.height,ct,Fe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,Et,Fe.width,Fe.height,0,Fe.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,0,0,Fe.width,Fe.height,ct,_t,Fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,Et,Fe.width,Fe.height,0,ct,_t,Fe.data)}}}else{if(Bt=T.mipmaps,Tt&&Zt){Bt.length>0&&ee++;let At=Yt(F[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ee,Et,At.width,At.height)}for(let At=0;At<6;At++)if(Lt){Tt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,F[At].width,F[At].height,ct,_t,F[At].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Et,F[At].width,F[At].height,0,ct,_t,F[At].data);for(let se=0;se<Bt.length;se++){let Mn=Bt[se].image[At].image;Tt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,0,0,Mn.width,Mn.height,ct,_t,Mn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,Et,Mn.width,Mn.height,0,ct,_t,Mn.data)}}else{Tt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ct,_t,F[At]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Et,ct,_t,F[At]);for(let se=0;se<Bt.length;se++){let Fe=Bt[se];Tt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,0,0,ct,_t,Fe.image[At]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,Et,ct,_t,Fe.image[At])}}}x(T)&&T.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),vt.__version=st.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function gt(L,T,X,ot,st,vt){let St=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),it=E(X.internalFormat,St,nt,X.normalized,X.colorSpace),yt=n.get(T),Lt=n.get(X);if(Lt.__renderTarget=T,!yt.__hasExternalTextures){let F=Math.max(1,T.width>>vt),tt=Math.max(1,T.height>>vt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,vt,it,F,tt,T.depth,0,St,nt,null):e.texImage2D(st,vt,it,F,tt,0,St,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),xt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,st,Lt.__webglTexture,0,ge(T)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,st,Lt.__webglTexture,vt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wt(L,T,X){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){let ot=T.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,vt=_(T.stencilBuffer,st),St=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(T),vt,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(T),vt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,vt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,L)}else{let ot=T.textures;for(let st=0;st<ot.length;st++){let vt=ot[st],St=r.convert(vt.format,vt.colorSpace),nt=r.convert(vt.type),it=E(vt.internalFormat,St,nt,vt.normalized,vt.colorSpace);xt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(T),it,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(T),it,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,it,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(L,T,X){let ot=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(T.depthTexture);st.__renderTarget=T;let vt=ot?T.depthTexture.image[0]:T.depthTexture.image;(!st.__webglTexture||vt.width!==T.width||vt.height!==T.height)&&(vt.width=T.width,vt.height=T.height,T.depthTexture.needsUpdate=!0),ot?rt(T.depthTexture,0):K(T.depthTexture,0);let St=st.__webglTexture,nt=ge(T),it=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,yt=T.depthTexture.format===Gn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Bn)xt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,it,St,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,yt,it,St,0);else if(T.depthTexture.format===Gn)xt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,it,St,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,yt,it,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(L){let T=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ot=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=ot}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)Dt(T.__webglFramebuffer[ot],L,ot);else L.texture.mipmaps.length>0?Dt(T.__webglFramebuffer[0],L,0):Dt(T.__webglFramebuffer,L,0);else if(X){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=s.createRenderbuffer(),Wt(T.__webglDepthbuffer[ot],L,!1);else{let st=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,vt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,vt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Wt(T.__webglDepthbuffer,L,!1);else{let st=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,vt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,vt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(L,T,X){let ot=n.get(L);T!==void 0&&gt(ot.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&jt(L)}function te(L){let T=L.texture,X=n.get(L),ot=n.get(T);L.addEventListener("dispose",P),w(L);let st=L.textures,vt=L.isWebGLCubeRenderTarget===!0,St=st.length>1;if(St||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=T.version,a.memory.textures++),vt){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let it=0;it<T.mipmaps.length;it++)X.__webglFramebuffer[nt][it]=s.createFramebuffer()}else X.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)X.__webglFramebuffer[nt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(St)for(let nt=0,it=st.length;nt<it;nt++){let yt=n.get(st[nt]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&xt(L)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){let it=st[nt];X.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let yt=r.convert(it.format,it.colorSpace),Lt=r.convert(it.type),F=E(it.internalFormat,yt,Lt,it.normalized,it.colorSpace,L.isXRRenderTarget===!0),tt=ge(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,F,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Wt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(vt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),Ft(s.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)gt(X.__webglFramebuffer[nt][it],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else gt(X.__webglFramebuffer[nt],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);x(T)?b(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(St){for(let nt=0,it=st.length;nt<it;nt++){let yt=st[nt],Lt=n.get(yt),F=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(F,Lt.__webglTexture),Ft(F,yt),gt(X.__webglFramebuffer,L,yt,s.COLOR_ATTACHMENT0+nt,F,0),x(yt)&&b(F)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,ot.__webglTexture),Ft(nt,T),T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)gt(X.__webglFramebuffer[it],L,T,s.COLOR_ATTACHMENT0,nt,it);else gt(X.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,nt,0);x(T)?b(nt):T.mipmaps.length>0&&s.texParameteri(nt,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&jt(L)}function k(L){let T=L.textures;for(let X=0,ot=T.length;X<ot;X++){let st=T[X];if(x(st)&&st.mipmapsAutoUpdate===!0){let vt=C(L),St=n.get(st).__webglTexture;e.bindTexture(vt,St),b(vt),e.unbindTexture()}}}let Le=[];function ie(L){if(L.samples>0){if(xt(L)===!1){let T=L.textures,X=L.width,ot=L.height,st=s.COLOR_BUFFER_BIT,vt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(L),nt=T.length>1;if(nt)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[yt]);let Lt=n.get(T[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,X,ot,0,0,X,ot,st,s.NEAREST),l===!0&&(Le.length=0,Le.push(s.COLOR_ATTACHMENT0+yt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Le.push(vt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,St.__webglColorRenderbuffer[yt]);let Lt=n.get(T[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ge(L){return Math.min(i.maxSamples,L.samples)}function xt(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ye(L){let T=a.render.frame;d.get(L)!==T&&(d.set(L,T),L.update())}function Ht(L,T){let X=L.colorSpace,ot=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Qs&&X!==ri&&(ue.getTransfer(X)===me?(ot!==Ln||st!==rn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",X)),T}function Yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=U,this.getTextureUnits=J,this.setTextureUnits=j,this.setTexture2D=K,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=rt,this.rebindTextures=ne,this.setupRenderTarget=te,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=xt,this.dispose=O}function rx(s,t){function e(n,i=ri){let r,a=ue.getTransfer(i);if(n===rn)return s.UNSIGNED_BYTE;if(n===Mo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===So)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return s.BYTE;if(n===Sc)return s.SHORT;if(n===Is)return s.UNSIGNED_SHORT;if(n===yo)return s.INT;if(n===In)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===Pn)return s.HALF_FLOAT;if(n===Ec)return s.ALPHA;if(n===Tc)return s.RGB;if(n===Ln)return s.RGBA;if(n===Bn)return s.DEPTH_COMPONENT;if(n===Gn)return s.DEPTH_STENCIL;if(n===bo)return s.RED;if(n===wo)return s.RED_INTEGER;if(n===yi)return s.RG;if(n===Eo)return s.RG_INTEGER;if(n===To)return s.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===zr)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===Ro||n===Co||n===Io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Lo||n===Do||n===No||n===Uo||n===kr||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Po||n===Lo)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Do)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return r.COMPRESSED_RG11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===Qo||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===el||n===Hr||n===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:ax,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends zn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,p=null,h=null,f=null,u=null,v=typeof XRWebGLBinding<"u",m=new Kc,g={},y=e.getContextAttributes(),x=null,b=null,C=[],E=[],_=new lt,M=null,w=null,S=new Qe;S.viewport=new be;let A=new Qe;A.viewport=new be;let P=[S,A],I=new _o,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=C[q];return K===void 0&&(K=new gs,C[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=C[q];return K===void 0&&(K=new gs,C[q]=K),K.getGripSpace()},this.getHand=function(q){let K=C[q];return K===void 0&&(K=new gs,C[q]=K),K.getHandSpace()};function B(q){let K=E.indexOf(q.inputSource);if(K===-1)return;let G=C[K];G!==void 0&&(G.update(q.inputSource,q.frame,c||a),G.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",W);for(let q=0;q<C.length;q++){let K=E[q];K!==null&&(E[q]=null,C[q].disconnect(K))}D=null,O=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(x),f=null,h=null,p=null,i=null,b=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),w!==null){let q=w.camera;q.fov=w.fov,q.zoom=w.zoom,q.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(i,e)),p},this.getFrame=function(){return u},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",z),i.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,Q=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=y.stencil?Gn:Bn,Q=y.stencil?Hi:In);let mt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(mt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new ln(h.textureWidth,h.textureHeight,{format:Ln,type:rn,depthTexture:new ni(h.textureWidth,h.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let G={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,G),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ln(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ut.setContext(i),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(q){for(let K=0;K<q.removed.length;K++){let G=q.removed[K],Q=E.indexOf(G);Q>=0&&(E[Q]=null,C[Q].disconnect(G))}for(let K=0;K<q.added.length;K++){let G=q.added[K],Q=E.indexOf(G);if(Q===-1){for(let mt=0;mt<C.length;mt++)if(mt>=E.length){E.push(G),Q=mt;break}else if(E[mt]===null){E[mt]=G,Q=mt;break}if(Q===-1)break}let rt=C[Q];rt&&rt.connect(G)}}function V(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let K=q.near,G=q.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(G=m.depthFar)),I.near=A.near=S.near=K,I.far=A.far=S.far=G,(D!==I.near||O!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,O=I.far),I.layers.mask=q.layers.mask|6,S.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let Q=q.parent,rt=I.cameras;V(I,Q);for(let mt=0;mt<rt.length;mt++)V(rt[mt],Q);I.projectionMatrix.copy(S.projectionMatrix),I.projectionMatrixInverse.copy(S.projectionMatrixInverse),w===null&&q.isPerspectiveCamera&&(w={camera:q,fov:q.fov,zoom:q.zoom}),U(q,I,Q)};function U(q,K,G){G===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(G.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Wa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(q){return g[q]};let J=null;function j(q,K){if(d=K.getViewerPose(c||a),u=K,d!==null){let G=d.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Q=!1;G.length!==I.cameras.length&&(I.cameras.length=0,Q=!0);for(let ft=0;ft<G.length;ft++){let Ft=G[ft],kt=null;if(f!==null)kt=f.getViewport(Ft);else{let at=p.getViewSubImage(h,Ft);kt=at.viewport,ft===0&&(t.setRenderTargetTextures(b,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(b))}let et=P[ft];et===void 0&&(et=new Qe,et.layers.enable(ft),et.viewport=new be,P[ft]=et),et.matrix.fromArray(Ft.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Ft.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(kt.x,kt.y,kt.width,kt.height),ft===0&&(I.matrix.copy(et.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Q===!0&&I.cameras.push(et)}let rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let ft=p.getDepthInformation(G[0]);ft&&ft.isValid&&ft.texture&&m.init(ft,i.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let ft=0;ft<G.length;ft++){let Ft=G[ft].camera;if(Ft){let kt=g[Ft];kt||(kt=new dr,g[Ft]=kt);let et=p.getCameraImage(Ft);kt.sourceTexture=et}}}}for(let G=0;G<C.length;G++){let Q=E[G],rt=C[G];Q!==null&&rt!==void 0&&rt.update(Q,K,c||a)}J&&J(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),u=null}let ut=new Id;ut.setAnimationLoop(j),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}},lx=new re,kd=new Kt;kd.set(-1,0,0,0,1,0,0,0,1);function cx(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Dc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,x,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),d(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),u(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,x):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ge&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ge&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),x=y.envMap,b=y.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(b)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=x*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function d(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ge&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hx(s,t,e,n){let i={},r={};function a(y,x){let b=x.program;n.uniformBlockBinding(y,b,i[y.id])}function o(y,x){let b=i[y.id];b===void 0&&(u(y),b=l(y),i[y.id]=b,y.addEventListener("dispose",m));let C=x.program;n.updateUBOMapping(y,C);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let x=s.createBuffer(),b=y.__size,C=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,b,C),s.bindBuffer(s.UNIFORM_BUFFER,null),x}function c(y){let x=i[y.id],b=y.uniforms,C=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,_=b.length;E<_;E++){let M=b[E];if(Array.isArray(M))for(let w=0,S=M.length;w<S;w++)d(M[w],E,w,C);else d(M,E,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,b,C){if(h(y,x,b,C)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let M=0;for(let w=0;w<_.length;w++){let S=_[w],A=v(S,!0);p(S,y.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,y.__data)}}function p(y,x,b){typeof y=="number"||typeof y=="boolean"?x[b]=y:y.isMatrix3?(x[b]=y.elements[0],x[b+1]=y.elements[1],x[b+2]=y.elements[2],x[b+3]=0,x[b+4]=y.elements[3],x[b+5]=y.elements[4],x[b+6]=y.elements[5],x[b+7]=0,x[b+8]=y.elements[6],x[b+9]=y.elements[7],x[b+10]=y.elements[8],x[b+11]=0):ArrayBuffer.isView(y)?x.set(y.subarray(0,x.length-b),b):y.toArray(x,b)}function h(y,x,b,C){let E=y.value,_=x+"_"+b;if(Array.isArray(E)){C[_]===void 0&&(C[_]=[]);let M=C[_],w=!1;for(let S=0;S<E.length;S++)f(E[S],M,S)===!0&&(w=!0);return w}return f(E,C,_)}function f(y,x,b){if(x[b]===void 0)return typeof y=="number"||typeof y=="boolean"?x[b]=y:ArrayBuffer.isView(y)?x[b]=y.slice():x[b]=y.clone(),!0;{let C=x[b];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return x[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function u(y){let x=y.uniforms,b=0,C=16;for(let _=0,M=x.length;_<M;_++){let w=Array.isArray(x[_])?x[_]:[x[_]];for(let S=0,A=w.length;S<A;S++){let P=w[S],I=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(x[_])||Array.isArray(P.value),O=b;for(let z=0,W=I.length;z<W;z++){let V=I[z],U=v(V,D),J=b%C,j=J%U.boundary,ut=J+j;b+=j,ut!==0&&C-ut<U.storage&&(b+=C-ut),z===0&&(O=b),b+=U.storage}let B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((b-O)/Float32Array.BYTES_PER_ELEMENT),P.__offset=O}}let E=b%C;return E>0&&(b+=C-E),y.__size=b,y.__cache={},this}function v(y,x){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),x===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let x=y.target;x.removeEventListener("dispose",m),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:g}}var ux=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function dx(){return Wn===null&&(Wn=new lr(ux,16,16,yi,Pn),Wn.name="DFG_LUT",Wn.minFilter=je,Wn.magFilter=je,Wn.wrapS=Fn,Wn.wrapT=Fn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var hl=class{constructor(t={}){let{canvas:e=Zu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:f=rn}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let v=f,m=new Set([To,Eo,wo]),g=new Set([rn,In,Is,Hi,Mo,So]),y=new Uint32Array(4),x=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,E=null,_=[],M=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1,P=null,I=null,D=null,O=null;this._outputColorSpace=Ue;let B=0,z=0,W=null,V=-1,U=null,J=new be,j=new be,ut=null,q=new Pt(0),K=0,G=e.width,Q=e.height,rt=1,mt=null,It=null,ft=new be(0,0,G,Q),Ft=new be(0,0,G,Q),kt=!1,et=new fi,at=new Ja,dt=!1,Mt=!1,gt=new re,Wt=new N,Dt=new be,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function te(){return W===null?rt:1}let k=n;function Le(R,H){return e.getContext(R,H)}let ie,ge,xt,ye,Ht,Yt,L,T,X,ot,st,vt,St,nt,it,yt,Lt,F,tt,ct,_t,Et,Tt;try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",At,!1),k===null){let H="webgl2";if(k=Le(H,R),k===null)throw Le(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(R){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Xt("WebGLRenderer: "+R.message),R}function Zt(){ie=new bg(k),ie.init(),_t=new rx(k,ie),ge=new dg(k,ie,t,_t),xt=new ix(k,ie),ge.reversedDepthBuffer&&h&&xt.buffers.depth.setReversed(!0),I=k.createFramebuffer(),D=k.createFramebuffer(),O=k.createFramebuffer(),ye=new Tg(k),Ht=new G_,Yt=new sx(k,ie,xt,Ht,ge,_t,ye),L=new Sg(S),T=new Ep(k),Et=new hg(k,T),X=new wg(k,T,ye,Et),ot=new Rg(k,X,T,Et,ye),F=new Ag(k,ge,Yt),it=new fg(Ht),st=new V_(S,L,ie,ge,Et,it),vt=new cx(S,Ht),St=new X_,nt=new K_(ie),Lt=new cg(S,L,xt,ot,u,l),yt=new nx(S,ot,ge),Tt=new hx(k,ye,ge,xt),tt=new ug(k,ie,ye),ct=new Eg(k,ie,ye),ye.programs=st.programs,S.capabilities=ge,S.extensions=ie,S.properties=Ht,S.renderLists=St,S.shadowMap=yt,S.state=xt,S.info=ye}v!==rn&&(w=new Ig(v,e.width,e.height,o,i,r));let ht=new Qc(S,k);this.xr=ht,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(R){R===void 0||R===rt||(rt=R,this.setSize(G,Q,!1))},this.getSize=function(R){return R.set(G,Q)},this.setSize=function(R,H,$=!0){if(ht.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,Q=H,e.width=Math.floor(R*rt),e.height=Math.floor(H*rt),$===!0&&(e.style.width=R+"px",e.style.height=H+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(G*rt,Q*rt).floor()},this.setDrawingBufferSize=function(R,H,$){G=R,Q=H,rt=$,e.width=Math.floor(R*$),e.height=Math.floor(H*$),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(v===rn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(ft)},this.setViewport=function(R,H,$,Y){R.isVector4?ft.set(R.x,R.y,R.z,R.w):ft.set(R,H,$,Y),xt.viewport(J.copy(ft).multiplyScalar(te()).round())},this.getScissor=function(R){return R.copy(Ft)},this.setScissor=function(R,H,$,Y){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,H,$,Y),xt.scissor(j.copy(Ft).multiplyScalar(te()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(R){xt.setScissorTest(kt=R)},this.setOpaqueSort=function(R){mt=R},this.setTransparentSort=function(R){It=R},this.getClearColor=function(R){return R.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,$=!0){let Y=0;if(R){let Z=!1;if(W!==null){let bt=W.texture.format;Z=m.has(bt)}if(Z){let bt=W.texture.type,Nt=g.has(bt),wt=Lt.getClearColor(),Ct=Lt.getClearAlpha(),Vt=wt.r,$t=wt.g,he=wt.b;Nt?(y[0]=Vt,y[1]=$t,y[2]=he,y[3]=Ct,k.clearBufferuiv(k.COLOR,0,y)):(x[0]=Vt,x[1]=$t,x[2]=he,x[3]=Ct,k.clearBufferiv(k.COLOR,0,x))}else Y|=k.COLOR_BUFFER_BIT}H&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),w!==null&&w.dispose(),Lt.dispose(),St.dispose(),nt.dispose(),Yt.dispose(),Ht.dispose(),L.dispose(),ot.dispose(),X.dispose(),Et.dispose(),Tt.dispose(),st.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Mh),ht.removeEventListener("sessionend",Sh),bi.stop()};function ee(R){R.preventDefault(),er("WebGLRenderer: Context Lost."),A=!0}function Bt(){er("WebGLRenderer: Context Restored."),A=!1;let R=ye.autoReset,H=yt.enabled,$=yt.autoUpdate,Y=yt.needsUpdate,Z=yt.type;Zt(),ye.autoReset=R,yt.enabled=H,yt.autoUpdate=$,yt.needsUpdate=Y,yt.type=Z}function At(R){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){let H=R.target;H.removeEventListener("dispose",se),Fe(H)}function Fe(R){Mn(R),Ht.remove(R)}function Mn(R){let H=Ht.get(R).programs;H!==void 0&&(H.forEach(function($){st.releaseProgram($)}),(R.isShaderMaterial||R.isNodeMaterial)&&st.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,$,Y,Z,bt){H===null&&(H=jt);let Nt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,wt=cf(R,H,$,Y,Z);xt.setMaterial(Y,Nt);let Ct=$.index,Vt=1;if(Y.wireframe===!0){if(Ct=X.getWireframeAttribute($),Ct===void 0)return;Vt=2}let $t=$.drawRange,he=$.attributes.position,Ot=$t.start*Vt,ce=($t.start+$t.count)*Vt;bt!==null&&(Ot=Math.max(Ot,bt.start*Vt),ce=Math.min(ce,(bt.start+bt.count)*Vt)),Ct!==null?(Ot=Math.max(Ot,0),ce=Math.min(ce,Ct.count)):he!=null&&(Ot=Math.max(Ot,0),ce=Math.min(ce,he.count));let De=ce-Ot;if(De<0||De===1/0)return;Et.setup(Z,Y,wt,$,Ct);let Me,xe=tt;if(Ct!==null&&(Me=T.get(Ct),xe=ct,xe.setIndex(Me)),Z.isMesh)Y.wireframe===!0?(xt.setLineWidth(Y.wireframeLinewidth*te()),xe.setMode(k.LINES)):xe.setMode(k.TRIANGLES);else if(Z.isLine){let We=Y.linewidth;We===void 0&&(We=1),xt.setLineWidth(We*te()),Z.isLineSegments?xe.setMode(k.LINES):Z.isLineLoop?xe.setMode(k.LINE_LOOP):xe.setMode(k.LINE_STRIP)}else Z.isPoints?xe.setMode(k.POINTS):Z.isSprite&&xe.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))xe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let We=Z._multiDrawStarts,Ut=Z._multiDrawCounts,$e=Z._multiDrawCount,pe=Ct?T.get(Ct).bytesPerElement:1,wi=Ht.get(Y).currentProgram.getUniforms();for(let Xe=0;Xe<$e;Xe++)wi.setValue(k,"_gl_DrawID",Xe),xe.render(We[Xe]/pe,Ut[Xe])}else if(Z.isInstancedMesh)xe.renderInstances(Ot,De,Z.count);else if($.isInstancedBufferGeometry){let We=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ut=Math.min($.instanceCount,We);xe.renderInstances(Ot,De,Ut)}else xe.render(Ot,De)};function yh(R,H,$,Y){P!==null&&R.isNodeMaterial&&P.setObject(Y,R),dt===!0&&it.setState(R,$,!1),R.transparent===!0&&R.side===ze&&R.forceSinglePass===!1?(R.side=Ge,R.needsUpdate=!0,Bs(R,H,Y),R.side=Vn,R.needsUpdate=!0,Bs(R,H,Y),R.side=ze):Bs(R,H,Y)}this.compile=function(R,H,$=null){$===null&&($=R),P!==null&&P.renderStart(R,H,$),E=nt.get($),E.init(H),M.push(E),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),R!==$&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),Mt=this.localClippingEnabled,dt=it.init(this.clippingPlanes,Mt),dt===!0&&it.setGlobalState(this.clippingPlanes,H),P!==null&&yt.render(E.state.shadowsArray,$,H);let Y=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let bt=Z.material;if(bt)if(Array.isArray(bt))for(let Nt=0;Nt<bt.length;Nt++){let wt=bt[Nt];yh(wt,$,H,Z),Y.add(wt)}else yh(bt,$,H,Z),Y.add(bt)}),E=M.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(R,H,$=null){let Y=this.compile(R,H,$);return new Promise(Z=>{function bt(){if(Y.forEach(function(Nt){let Ct=Ht.get(Nt).currentProgram;(Ct===void 0||Ct.isReady())&&Y.delete(Nt)}),Y.size===0){Z(R);return}setTimeout(bt,10)}ie.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let vl=null;function of(R){vl&&vl(R)}function Mh(){bi.stop()}function Sh(){bi.start()}let bi=new Id;bi.setAnimationLoop(of),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(R){vl=R,ht.setAnimationLoop(R),R===null?bi.stop():bi.start()},ht.addEventListener("sessionstart",Mh),ht.addEventListener("sessionend",Sh),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(R,H);let $=ht.enabled===!0&&ht.isPresenting===!0,Y=w!==null&&(W===null||$)&&w.begin(S,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(H),H=ht.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,H,W),E=nt.get(R,M.length),E.init(H),E.state.textureUnits=Yt.getTextureUnits(),M.push(E),gt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?at.setFromArrayCamera(H):et.setFromProjectionMatrix(gt,mn,H.reversedDepth),Mt=this.localClippingEnabled,dt=it.init(this.clippingPlanes,Mt),C=St.get(R,_.length),C.init(),_.push(C),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Nt=S.xr.getDepthSensingMesh();Nt!==null&&yl(Nt,H,-1/0,S.sortObjects)}yl(R,H,0,S.sortObjects),C.finish(),P!==null&&P.updateLights(E.state.lightsArray),S.sortObjects===!0&&C.sort(mt,It),ne=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ne&&Lt.addToRenderList(C,R),this.info.autoReset===!0&&this.info.reset(),dt===!0&&it.beginShadows();let Z=E.state.shadowsArray;if(yt.render(Z,R,H),dt===!0&&it.endShadows(),(Y&&w.hasRenderPass())===!1){let Nt=C.opaque,wt=C.transmissive;if(E.setupLights(),H.isArrayCamera){let Ct=H.cameras;if(wt.length>0)for(let Vt=0,$t=Ct.length;Vt<$t;Vt++){let he=Ct[Vt];wh(Nt,wt,R,he)}ne&&Lt.render(R);for(let Vt=0,$t=Ct.length;Vt<$t;Vt++){let he=Ct[Vt];bh(C,R,he,he.viewport)}}else wt.length>0&&wh(Nt,wt,R,H),ne&&Lt.render(R),bh(C,R,H)}W!==null&&z===0&&(Yt.updateMultisampleRenderTarget(W),Yt.updateRenderTargetMipmap(W)),Y&&w.end(S),R.isScene===!0&&R.onAfterRender(S,R,H),Et.resetDefaultState(),V=-1,U=null,M.pop(),M.length>0?(E=M[M.length-1],Yt.setTextureUnits(E.state.textureUnits),dt===!0&&it.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,P!==null&&P.renderEnd()};function yl(R,H,$,Y){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Nt=H.isArrayCamera?at:et;if(!R.frustumCulled||R.intersectsFrustum(Nt)){Y&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(gt);let wt=ot.update(R),Ct=R.material;Ct.visible&&C.push(R,wt,Ct,$,Dt.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let Nt=H.isArrayCamera?at:et;if(!R.frustumCulled||R.intersectsFrustum(Nt)){let wt=ot.update(R),Ct=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Dt.copy(wt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(gt)),Array.isArray(Ct)){let Vt=wt.groups;for(let $t=0,he=Vt.length;$t<he;$t++){let Ot=Vt[$t],ce=Ct[Ot.materialIndex];ce&&ce.visible&&C.push(R,wt,ce,$,Dt.z,Ot,H)}}else Ct.visible&&C.push(R,wt,Ct,$,Dt.z,null,H)}}}let bt=R.children;for(let Nt=0,wt=bt.length;Nt<wt;Nt++)yl(bt[Nt],H,$,Y)}function bh(R,H,$,Y){let{opaque:Z,transmissive:bt,transparent:Nt}=R;E.setupLightsView($),dt===!0&&it.setGlobalState(S.clippingPlanes,$),Y&&xt.viewport(J.copy(Y)),Z.length>0&&jr(Z,H,$),bt.length>0&&jr(bt,H,$),Nt.length>0&&jr(Nt,H,$),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function wh(R,H,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let Ot=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new ln(1,1,{generateMipmaps:!0,type:Ot?Pn:rn,minFilter:ki,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let bt=E.state.transmissionRenderTarget[Y.id],Nt=Y.viewport||J;bt.setSize(Nt.z*S.transmissionResolutionScale,Nt.w*S.transmissionResolutionScale);let wt=S.getRenderTarget(),Ct=S.getActiveCubeFace(),Vt=S.getActiveMipmapLevel();S.setRenderTarget(bt),S.getClearColor(q),K=S.getClearAlpha(),K<1&&S.setClearColor(16777215,.5),S.clear(),ne&&Lt.render($);let $t=S.toneMapping;S.toneMapping=xn;let he=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),dt===!0&&it.setGlobalState(S.clippingPlanes,Y),jr(R,$,Y),Yt.updateMultisampleRenderTarget(bt),Yt.updateRenderTargetMipmap(bt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ce=0,De=H.length;ce<De;ce++){let Me=H[ce],{object:xe,geometry:We,material:Ut,group:$e}=Me;if(Ut.side===ze&&xe.layers.test(Y.layers)){let pe=Ut.side;Ut.side=Ge,Ut.needsUpdate=!0,Eh(xe,$,Y,We,Ut,$e),Ut.side=pe,Ut.needsUpdate=!0,Ot=!0}}Ot===!0&&(Yt.updateMultisampleRenderTarget(bt),Yt.updateRenderTargetMipmap(bt))}S.setRenderTarget(wt,Ct,Vt),S.setClearColor(q,K),he!==void 0&&(Y.viewport=he),S.toneMapping=$t}function jr(R,H,$){let Y=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,bt=R.length;Z<bt;Z++){let Nt=R[Z],{object:wt,geometry:Ct,group:Vt}=Nt,$t=Nt.material;$t.allowOverride===!0&&Y!==null&&($t=Y),wt.layers.test($.layers)&&Eh(wt,H,$,Ct,$t,Vt)}}function Eh(R,H,$,Y,Z,bt){P!==null&&Z.isNodeMaterial&&P.setObject(R,Z),R.onBeforeRender(S,H,$,Y,Z,bt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(S,H,$,Y,R,bt),Z.transparent===!0&&Z.side===ze&&Z.forceSinglePass===!1?(Z.side=Ge,Z.needsUpdate=!0,S.renderBufferDirect($,H,Y,Z,R,bt),Z.side=Vn,Z.needsUpdate=!0,S.renderBufferDirect($,H,Y,Z,R,bt),Z.side=ze):S.renderBufferDirect($,H,Y,Z,R,bt),R.onAfterRender(S,H,$,Y,Z,bt)}function Th(R){let H=0;for(let $ of R)$.texture!==null&&H++;return H}function Bs(R,H,$){H.isScene!==!0&&(H=jt);let Y=Ht.get(R),Z=E.state.lights,bt=E.state.shadowsArray,Nt=Z.state.version,wt=st.getParameters(R,Z.state,bt,H,$,E.state.lightProbeGridArray),Ct=st.getProgramCacheKey(wt),Vt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let $t=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=L.get(R.envMap||Y.environment,$t),Y.envMapRotation=Y.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Vt===void 0&&(R.addEventListener("dispose",se),Vt=new Map,Y.programs=Vt,Y.programVariants=new Map);let he=Vt.get(Ct);if(he!==void 0){if(Y.currentProgram===he&&Y.lightsStateVersion===Nt)return Rh(R,wt),he}else wt.uniforms=st.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,$,wt),R.onBeforeCompile(wt,S),he=st.acquireProgram(wt,Ct),Vt.set(Ct,he),Y.uniforms=wt.uniforms;let Ot=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=it.uniform),Rh(R,wt),Y.needsLights=uf(R),Y.lightsStateVersion=Nt,Y.needsLights&&(Ot.ambientLightColor.value=Z.state.ambient,Ot.sunLights.value=Z.state.sun,Ot.sunLightShadows.value=Z.state.sunShadow,Ot.directionalLights.value=Z.state.directional,Ot.directionalLightShadows.value=Z.state.directionalShadow,Ot.spotLights.value=Z.state.spot,Ot.spotLightShadows.value=Z.state.spotShadow,Ot.rectAreaLights.value=Z.state.rectArea,Ot.ltc_1.value=Z.state.rectAreaLTC1,Ot.ltc_2.value=Z.state.rectAreaLTC2,Ot.pointLights.value=Z.state.point,Ot.pointLightShadows.value=Z.state.pointShadow,Ot.hemisphereLights.value=Z.state.hemi,Ot.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ot.sunShadowCascade.value=Z.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Z.state.spotLightMatrix,Ot.spotLightMap.value=Z.state.spotLightMap,Ot.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Th(E.state.lightProbeGridArray),Y.currentProgram=he,Y.uniformsList=null,he}function lf(R,H,$,Y,Z){let bt=Ht.get(R),Nt=bt.currentProgram.id+","+Y+","+Z,wt=bt.programVariants.get(Nt);return wt===void 0?(wt=Bs(R,H,$),bt.programVariants.set(Nt,wt)):(bt.currentProgram=wt,bt.uniformsList=null,bt.outputColorSpace=Y,bt.toneMapping=Z),wt}function Ah(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Ps.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Rh(R,H){let $=Ht.get(R);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function cf(R,H,$,Y,Z){H.isScene!==!0&&(H=jt),Yt.resetTextureUnits();let bt=H.fog,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,wt=W===null?S.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ue.workingColorSpace,Ct=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Vt=L.get(Y.envMap||Nt,Ct),$t=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,he=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ot=!!$.morphAttributes.position,ce=!!$.morphAttributes.normal,De=!!$.morphAttributes.color,Me=xn;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Me=S.toneMapping);let xe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,We=xe!==void 0?xe.length:0,Ut=Ht.get(Y),$e=E.state.lights;if(dt===!0&&(Mt===!0||R!==U)){let we=R===U&&Y.id===V;it.setState(Y,R,we)}let pe=!1,wi=!1;Y.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==$e.state.version||Z.isBatchedMesh&&Ut.batching===!1||!Z.isBatchedMesh&&Ut.batching===!0||Z.isBatchedMesh&&Ut.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ut.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ut.instancing===!1||!Z.isInstancedMesh&&Ut.instancing===!0||Z.isSkinnedMesh&&Ut.skinning===!1||!Z.isSkinnedMesh&&Ut.skinning===!0||Z.isInstancedMesh&&Ut.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ut.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ut.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ut.instancingMorph===!1&&Z.morphTexture!==null||Ut.envMap!==Vt||Y.fog===!0&&Ut.fog!==bt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==it.numPlanes||Ut.numIntersection!==it.numIntersection)||Ut.vertexAlphas!==$t||Ut.vertexTangents!==he||Ut.morphTargets!==Ot||Ut.morphNormals!==ce||Ut.morphColors!==De||Ut.morphTargetsCount!==We||Ut.numLightProbeGrids!==Th(E.state.lightProbeGridArray)?pe=!0:(Ut.outputColorSpace!==wt||Ut.toneMapping!==Me)&&(wi=!0):(pe=!0,Ut.__version=Y.version);let Xe=Ut.currentProgram;(pe===!0||wi===!0)&&(Xe=wi===!0?lf(Y,H,Z,wt,Me):Bs(Y,H,Z),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,Xe,Ut));let ta=!1,oi=!1,Ei=!1,fe=Xe.getUniforms(),Ve=Ut.uniforms;if(xt.useProgram(Xe.program)&&(ta=!0,oi=!0,Ei=!0),Y.id!==V&&(V=Y.id,oi=!0),ta||U!==R){xt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),fe.setValue(k,"projectionMatrix",R.projectionMatrix),fe.setValue(k,"viewMatrix",R.matrixWorldInverse);let Be=fe.map.cameraPosition;Be!==void 0&&Be.setValue(k,Wt.setFromMatrixPosition(R.matrixWorld)),ge.logarithmicDepthBuffer&&fe.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&fe.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),U!==R&&(U=R,oi=!0,Ei=!0)}if(Ut.needsLights&&($e.state.sunShadowMap.length>0&&fe.setValue(k,"sunShadowMap",$e.state.sunShadowMap,Yt),$e.state.directionalShadowMap.length>0&&fe.setValue(k,"directionalShadowMap",$e.state.directionalShadowMap,Yt),$e.state.spotShadowMap.length>0&&fe.setValue(k,"spotShadowMap",$e.state.spotShadowMap,Yt),$e.state.pointShadowMap.length>0&&fe.setValue(k,"pointShadowMap",$e.state.pointShadowMap,Yt)),Z.isSkinnedMesh){fe.setOptional(k,Z,"bindMatrix"),fe.setOptional(k,Z,"bindMatrixInverse");let we=Z.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),fe.setValue(k,"boneTexture",we.boneTexture,Yt))}Z.isBatchedMesh&&(fe.setOptional(k,Z,"batchingTexture"),fe.setValue(k,"batchingTexture",Z._matricesTexture,Yt),fe.setOptional(k,Z,"batchingIdTexture"),fe.setValue(k,"batchingIdTexture",Z._indirectTexture,Yt),fe.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&fe.setValue(k,"batchingColorTexture",Z._colorsTexture,Yt));let Sn=$.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&F.update(Z,$,Xe),(oi||Ut.receiveShadow!==Z.receiveShadow)&&(Ut.receiveShadow=Z.receiveShadow,fe.setValue(k,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(Ve.envMapIntensity.value=H.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=dx()),oi){if(fe.setValue(k,"toneMappingExposure",S.toneMappingExposure),Ut.needsLights&&hf(Ve,Ei),bt&&Y.fog===!0&&vt.refreshFogUniforms(Ve,bt),vt.refreshMaterialUniforms(Ve,Y,rt,Q,E.state.transmissionRenderTarget[R.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let we=b,Be=0;for(let Dn of E.state.lightProbeGridArray)Dn.texture!==null&&(we.textures[Be]=Dn.texture,we.min[Be]=Dn.boundingBox.min,we.max[Be]=Dn.boundingBox.max,we.resolution[Be]=Dn.resolution,we.intensity[Be]=Dn.intensity,Be++);for(let Dn in we)we[Dn].length=Be;Ve.probesSH.value=we.textures,Ve.probesMin.value=we.min,Ve.probesMax.value=we.max,Ve.probesResolution.value=we.resolution,Ve.probesIntensity.value=we.intensity}Ps.upload(k,Ah(Ut),Ve,Yt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ps.upload(k,Ah(Ut),Ve,Yt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&fe.setValue(k,"center",Z.center),fe.setValue(k,"modelViewMatrix",Z.modelViewMatrix),fe.setValue(k,"normalMatrix",Z.normalMatrix),fe.setValue(k,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let we=Y.uniformsGroups;for(let Be=0,Dn=we.length;Be<Dn;Be++){let Ih=we[Be];Tt.update(Ih,Xe),Tt.bind(Ih,Xe)}}return Xe}function hf(R,H){R.ambientLightColor.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function uf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,H,$){let Y=Ht.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ht.get(R.texture).__webglTexture=H,Ht.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let $=Ht.get(R);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,$=0){W=R,B=H,z=$;let Y=null,Z=!1,bt=!1;if(R){let wt=Ht.get(R);if(wt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(k.FRAMEBUFFER,wt.__webglFramebuffer),J.copy(R.viewport),j.copy(R.scissor),ut=R.scissorTest,xt.viewport(J),xt.scissor(j),xt.setScissorTest(ut),V=-1;return}else if(wt.__webglFramebuffer===void 0)Yt.setupRenderTarget(R);else if(wt.__hasExternalTextures)Yt.rebindTextures(R,Ht.get(R.texture).__webglTexture,Ht.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let $t=R.depthTexture;if(wt.__boundDepthTexture!==$t){if($t!==null&&Ht.has($t)&&(R.width!==$t.image.width||R.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(R)}}let Ct=R.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(bt=!0);let Vt=Ht.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Vt[H])?Y=Vt[H][$]:Y=Vt[H],Z=!0):R.samples>0&&Yt.useMultisampledRTT(R)===!1?Y=Ht.get(R).__webglMultisampledFramebuffer:Array.isArray(Vt)?Y=Vt[$]:Y=Vt,J.copy(R.viewport),j.copy(R.scissor),ut=R.scissorTest}else J.copy(ft).multiplyScalar(rt).round(),j.copy(Ft).multiplyScalar(rt).round(),ut=kt;if($!==0&&(Y=I),xt.bindFramebuffer(k.FRAMEBUFFER,Y)&&xt.drawBuffers(R,Y),xt.viewport(J),xt.scissor(j),xt.setScissorTest(ut),Z){let wt=Ht.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,wt.__webglTexture,$)}else if(bt){let wt=H;for(let Ct=0;Ct<R.textures.length;Ct++){let Vt=Ht.get(R.textures[Ct]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ct,Vt.__webglTexture,$,wt)}}else if(R!==null&&$!==0){let wt=Ht.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wt.__webglTexture,$)}V=-1};function Ch(R){let H=Ht.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=ge.textureFormatReadable(R.format),H.__typeReadable=ge.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,$,Y,Z,bt,Nt,wt=0){if(!(R&&R.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Vt=xt.getBoundFramebuffer(k.READ_FRAMEBUFFER);xt.bindFramebuffer(k.READ_FRAMEBUFFER,Ct);try{let $t=R.textures[wt],he=$t.format,Ot=$t.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+wt);let ce=Ch($t);if(ce.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Y&&$>=0&&$<=R.height-Z&&k.readPixels(H,$,Y,Z,_t.convert(he),_t.convert(Ot),bt)}finally{xt.bindFramebuffer(k.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,H,$,Y,Z,bt,Nt,wt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(H>=0&&H<=R.width-Y&&$>=0&&$<=R.height-Z){let Vt=xt.getBoundFramebuffer(k.READ_FRAMEBUFFER);xt.bindFramebuffer(k.READ_FRAMEBUFFER,Ct);let $t=R.textures[wt],he=$t.format,Ot=$t.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+wt);let ce=Ch($t);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,De),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),k.readPixels(H,$,Y,Z,_t.convert(he),_t.convert(Ot),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(k.READ_FRAMEBUFFER,Vt);let Me=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await $u(k,Me,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,De),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(De),k.deleteSync(Me),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,$=0){let Y=Math.pow(2,-$),Z=Math.floor(R.image.width*Y),bt=Math.floor(R.image.height*Y),Nt=H!==null?H.x:0,wt=H!==null?H.y:0;Yt.setTexture2D(R,0),xt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Nt,wt,Z,bt),xt.unbindTexture()},this.copyTextureToTexture=function(R,H,$=null,Y=null,Z=0,bt=0){let Nt,wt,Ct,Vt,$t,he,Ot,ce,De,Me=R.isCompressedTexture?R.mipmaps[bt]:R.image;if($!==null)Nt=$.max.x-$.min.x,wt=$.max.y-$.min.y,Ct=$.isBox3?$.max.z-$.min.z:1,Vt=$.min.x,$t=$.min.y,he=$.isBox3?$.min.z:0;else{let fe=Math.pow(2,-Z);Nt=Math.floor(R.width*fe),wt=Math.floor(R.height*fe),R.isDataArrayTexture?Ct=Me.depth:R.isData3DTexture?Ct=Math.floor(Me.depth*fe):Ct=1,Vt=0,$t=0,he=0}Y!==null?(Ot=Y.x,ce=Y.y,De=Y.z):(Ot=0,ce=0,De=0);let xe=_t.convert(H.format),We=_t.convert(H.type),Ut;H.isData3DTexture?(Yt.setTexture3D(H,0),Ut=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Yt.setTexture2DArray(H,0),Ut=k.TEXTURE_2D_ARRAY):(Yt.setTexture2D(H,0),Ut=k.TEXTURE_2D),xt.activeTexture(k.TEXTURE0),xt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),xt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),xt.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let $e=xt.getParameter(k.UNPACK_ROW_LENGTH),pe=xt.getParameter(k.UNPACK_IMAGE_HEIGHT),wi=xt.getParameter(k.UNPACK_SKIP_PIXELS),Xe=xt.getParameter(k.UNPACK_SKIP_ROWS),ta=xt.getParameter(k.UNPACK_SKIP_IMAGES);xt.pixelStorei(k.UNPACK_ROW_LENGTH,Me.width),xt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Me.height),xt.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),xt.pixelStorei(k.UNPACK_SKIP_ROWS,$t),xt.pixelStorei(k.UNPACK_SKIP_IMAGES,he);let oi=R.isDataArrayTexture||R.isData3DTexture,Ei=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let fe=Ht.get(R),Ve=Ht.get(H),Sn=Ht.get(fe.__renderTarget),we=Ht.get(Ve.__renderTarget);xt.bindFramebuffer(k.READ_FRAMEBUFFER,Sn.__webglFramebuffer),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Be=0;Be<Ct;Be++)oi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ht.get(R).__webglTexture,Z,he+Be),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ht.get(H).__webglTexture,bt,De+Be)),k.blitFramebuffer(Vt,$t,Vt+Nt,$t+wt,Ot,ce,Ot+Nt,ce+wt,k.DEPTH_BUFFER_BIT,k.NEAREST);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Ht.has(R)){let fe=Ht.get(R),Ve=Ht.get(H);xt.bindFramebuffer(k.READ_FRAMEBUFFER,D),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let Sn=0;Sn<Ct;Sn++)oi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fe.__webglTexture,Z,he+Sn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fe.__webglTexture,Z),Ei?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ve.__webglTexture,bt,De+Sn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ve.__webglTexture,bt),Z!==0?k.blitFramebuffer(Vt,$t,Vt+Nt,$t+wt,Ot,ce,Ot+Nt,ce+wt,k.COLOR_BUFFER_BIT,k.NEAREST):Ei?k.copyTexSubImage3D(Ut,bt,Ot,ce,De+Sn,Vt,$t,Nt,wt):k.copyTexSubImage2D(Ut,bt,Ot,ce,Vt,$t,Nt,wt);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ei?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Ut,bt,Ot,ce,De,Nt,wt,Ct,xe,We,Me.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Ut,bt,Ot,ce,De,Me.width,Me.height,Ct,xe,Me.data):k.texSubImage3D(Ut,bt,Ot,ce,De,Nt,wt,Ct,xe,We,Me):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,Ot,ce,Nt,wt,xe,We,Me.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,Ot,ce,Me.width,Me.height,xe,Me.data):k.texSubImage2D(k.TEXTURE_2D,bt,Ot,ce,Nt,wt,xe,We,Me);xt.pixelStorei(k.UNPACK_ROW_LENGTH,$e),xt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe),xt.pixelStorei(k.UNPACK_SKIP_PIXELS,wi),xt.pixelStorei(k.UNPACK_SKIP_ROWS,Xe),xt.pixelStorei(k.UNPACK_SKIP_IMAGES,ta),bt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(Ut),xt.unbindTexture()},this.initRenderTarget=function(R){Ht.get(R).__webglFramebuffer===void 0&&Yt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Yt.setTextureCube(R,0):R.isData3DTexture?Yt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Yt.setTexture2DArray(R,0):Yt.setTexture2D(R,0),xt.unbindTexture()},this.resetState=function(){B=0,z=0,W=null,xt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var le=s=>{let t=new Pt(s);return[t.r,t.g,t.b]},vn=class{constructor(t={}){this.p=[],this.n=[],this.i=[],this.x=Object.fromEntries(Object.keys(t).map(e=>[e,[]])),this.sz=t}vert(t,e,n,i,r,a,o){let l=this.p.length/3;this.p.push(t,e,n),this.n.push(i,r,a);for(let c in this.x)this.x[c].push(...o[c]);return l}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}geometry(){let t=new Ae;t.setAttribute("position",new Qt(this.p,3)),t.setAttribute("normal",new Qt(this.n,3));for(let e in this.x)t.setAttribute(e,new Qt(this.x[e],this.sz[e]));return t.setIndex(this.p.length/3>65535?new ei(this.i,1):new Pi(this.i,1)),t.computeBoundingSphere(),t}get empty(){return!this.i.length}};function _e(s){let t=new vn({color:3});for(let[e,n,i]of s){let r=e.index?e.toNonIndexed():e;i&&r.applyMatrix4(i),r.attributes.normal||r.computeVertexNormals();let a=r.attributes.position,o=r.attributes.normal,l=typeof n=="function"?null:le(n);for(let c=0;c<a.count;c++){let d=a.getX(c),p=a.getY(c),h=a.getZ(c);t.i.push(t.vert(d,p,h,o.getX(c),o.getY(c),o.getZ(c),{color:l||n(d,p,h)}))}}return t.geometry()}var pt=(s,t,e,n=0,i=0,r=0,a=1)=>new re().compose(new N(s,t,e),new Se().setFromEuler(new sn(n,i,r)),Array.isArray(a)?new N(...a):new N(a,a,a));function Wi(s,t,e=.06){let n=new ws(s.map(r=>new lt(r[0],r[1]))),i=new Sr(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,steps:1});return i.translate(0,0,-(t-2*e)/2),i}function ve(s,t,e,n=6){let i=new N(...s),r=new N(...t),a=r.clone().sub(i),o=new ii(e,e,a.length(),n);return o.applyQuaternion(new Se().setFromUnitVectors(new N(0,1,0),a.normalize())),o.translate((i.x+r.x)/2,(i.y+r.y)/2,(i.z+r.z)/2),o}var Ne=(s,t=0)=>{let e=s*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};var qr={};ff(qr,{awning:()=>fh,barrier:()=>gx,bench:()=>hh,bicycle:()=>fl,bollard:()=>xx,bus:()=>eh,cafe:()=>ch,car:()=>th,curbstone:()=>vx,handlebar:()=>rh,hedge:()=>ph,lamp:()=>lh,palm:()=>mh,parasol:()=>_x,person:()=>ih,planter:()=>px,pole:()=>uh,rack:()=>mx,rider:()=>sh,shelter:()=>oh,signal:()=>ah,tram:()=>nh,trees:()=>jc,unitBox:()=>dh});var qt=(s,t,e)=>new pi(s,t,e),Re=(s,t,e,n=8)=>new ii(s,t,e,n),qn=(s,t=10,e=8)=>new Ui(s,t,e),Hd=[[0,.5],[0,0],[.5,0]],fx=[.75,.75];function jc(){return[0,1,2].map(s=>{let t=new vn({color:3,uv:2}),e=u=>{let v=Math.sin(s*91.7+u*47.3)*43758.5;return v-Math.floor(v)},n=(u,v)=>{let m=u.index?u.toNonIndexed():u,g=m.attributes.position,y=m.attributes.normal;for(let x=0;x<g.count;x++)t.i.push(t.vert(g.getX(x),g.getY(x),g.getZ(x),y.getX(x),y.getY(x),y.getZ(x),{color:v(g.getY(x)),uv:fx}))},i=le("#4a3f33"),r=le("#8d7d68"),a=u=>{let v=Math.max(0,Math.min(1,u/.34));return i.map((m,g)=>m+(r[g]-m)*v)},o=(u,v,m,g)=>{let y=new N(...u),x=new N(...v).sub(y),b=x.length(),C=new ii(g,m,b,6,1,!0);C.translate(0,b/2,0),C.applyQuaternion(new Se().setFromUnitVectors(new N(0,1,0),x.normalize())),C.translate(y.x,y.y,y.z),n(C,a)};o([0,0,0],[0,.09,0],.056,.036),o([0,.09,0],[.008*(s-1),.31,0],.036,.029);let l=3+(s===1?1:0);for(let u=0;u<l;u++){let v=u/l*6.283+s*1.3+e(u)*.5,m=.15+e(u+3)*.08,g=[Math.cos(v)*m*.55,.47+e(u+6)*.05,Math.sin(v)*m*.55],y=[Math.cos(v)*(m+.1),.68+e(u+9)*.08,Math.sin(v)*(m+.1)];o([0,.29,0],g,.022,.015),o(g,y,.015,.006),o(g,[Math.cos(v+1)*m*.6,.72,Math.sin(v+1)*m*.6],.01,.004)}let c=le(["#3d6636","#46682f","#3a6240"][s]),d=le(["#94bd68","#a1bf62","#89b672"][s]),p=(u,v=1)=>{let m=Math.max(0,Math.min(1,(u-.5)/.46));return c.map((g,y)=>(g+(d[y]-g)*m)*v)};for(let[u,v,m,g]of[[0,.73,0,.19],[.17,.67,.08,.13],[-.15,.68,-.11,.13]]){let y=new Ts(g,0);y.translate(u,v,m),n(y,x=>p(x,.7))}let h=(u,v,m,g,y,x)=>{let b=new N(...v).normalize(),C=new N(0,1,0).cross(b);C.lengthSq()<1e-4&&C.set(1,0,0),C.normalize().applyAxisAngle(b,g);let E=b.clone().cross(C),_=b.clone().add(new N(0,.55,0)).normalize(),M=p(u[1],x),w=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,A])=>t.vert(u[0]+(C.x*S+E.x*A)*m,u[1]+(C.y*S+E.y*A)*m*.85,u[2]+(C.z*S+E.z*A)*m,_.x,_.y,_.z,{color:M,uv:[Hd[y][0]+(S+1)*.25,Hd[y][1]+(A+1)*.25]}));t.quad(w[0],w[1],w[2],w[3])},f=46;for(let u=0;u<f;u++){let v=1-2*(u+.5)/f,m=u*2.39996+s*2,g=Math.sqrt(1-v*v),y=.74+e(u+40)*.3,x=[Math.cos(m)*g,v,Math.sin(m)*g];h([x[0]*.42*y,.735+x[1]*.225*y,x[2]*.42*y],[x[0]+(e(u+90)-.5)*.9,x[1]+(e(u+140)-.5)*.9,x[2]+(e(u+190)-.5)*.9],.115+e(u+60)*.05,e(u+70)*6.28,u%3,.86+e(u+80)*.28)}for(let u=0;u<20;u++){let v=u*2.39996+s,m=.08+e(u+250)*.22;h([Math.cos(v)*m,.6+e(u+270)*.27,Math.sin(v)*m],[Math.cos(v),e(u+290)*1.6-.8,Math.sin(v)],.14+e(u+310)*.04,e(u+330)*6.28,(u+1)%3,.8+e(u+350)*.2)}return t.geometry()})}function th(){let s=_e([[Wi([[-2.1,.34],[-2.13,.72],[-1.98,.93],[-1.15,1],[.95,.98],[1.92,.82],[2.12,.62],[2.12,.34]],1.76,.09),"#ffffff"],[Wi([[-1.52,1.42],[-1.3,1.5],[.02,1.52],[.3,1.43]],1.36,.05),"#ffffff"]]),t=[];for(let n of[-1.32,1.34])for(let i of[-.8,.8])t.push([Re(.33,.33,.2,16),"#24231f",pt(n,.33,i,Math.PI/2)]),t.push([Re(.18,.18,.215,10),"#a9a6a0",pt(n,.33,i,Math.PI/2)]);let e=_e([[Wi([[-1.86,.96],[-1.46,1.46],[.16,1.48],[1.06,.96]],1.5,.05),"#2b3238"],...t,[qt(.06,.13,.42),"#f3efe2",pt(2.1,.7,.6)],[qt(.06,.13,.42),"#f3efe2",pt(2.1,.7,-.6)],[qt(.06,.14,.4),"#b03a34",pt(-2.11,.78,.62)],[qt(.06,.14,.4),"#b03a34",pt(-2.11,.78,-.62)],[qt(.03,.13,.52),"#f0cf4a",pt(2.14,.46,0)],[qt(.03,.13,.52),"#f0cf4a",pt(-2.14,.52,0)],[qt(4,.2,1.6),"#2a2926",pt(0,.3,0)]]);return{paint:s,rest:e}}function eh(){let s=[[Wi([[-6,.34],[-6,3],[-5.9,3.1],[5.75,3.1],[5.98,2.7],[6,.34]],2.55,.1),"#1f4fa8"],[qt(11.4,.5,2.56),"#e9edf2",pt(0,.72,0)],[qt(10.6,1.05,2.58),"#26313b",pt(-.35,1.95,0)],[qt(.12,1.5,2.3),"#26313b",pt(5.95,1.85,0)],[qt(.1,.34,1.7),"#1a1a18",pt(5.99,2.82,0)],[qt(.05,.2,1.2),"#f2b63c",pt(6.04,2.82,0)],[qt(6,.18,1.7),"#dfe4ea",pt(-1,3.16,0)]];for(let t of[4.6,.6,-3.2])s.push([qt(1.15,2.2,.05),"#1c252d",pt(t,1.55,1.28)]);for(let t=-5;t<5;t+=1.45)s.push([qt(.07,1.05,2.62),"#1f4fa8",pt(t,1.95,0)]);for(let t of[-3.6,3.7])for(let e of[-1.12,1.12])s.push([Re(.5,.5,.3,16),"#22211e",pt(t,.5,e,Math.PI/2)]),s.push([Re(.26,.26,.32,10),"#b7b4ae",pt(t,.5,e,Math.PI/2)]);for(let t of[-.95,.95])s.push([qt(.08,.16,.36),"#f7f3e6",pt(6.02,.72,t)]),s.push([qt(.06,.3,.2),"#b03a34",pt(-6.03,.95,t)]);return _e(s)}function nh(s){let t=[];for(let e=-1;e<=1;e++){let n=e*10.6;t.push([Wi([[-5.1,.4],[-5.1,3.3],[-4.9,3.45],[e===1?4.2:4.9,3.45],[5.1,e===1?2.2:3.3],[5.1,.4]],2.65,.1),"#eceae4",pt(n,0,0)]),t.push([qt(9.4,1.1,2.68),"#232b31",pt(n,2.1,0)]),t.push([qt(10,.4,2.68),s,pt(n,.75,0)]),t.push([qt(4,.3,1.8),"#cfccc4",pt(n,3.6,0)]),e<1&&t.push([qt(.6,2.7,2.2),"#3a3936",pt(n+5.3,1.9,0)])}return _e(t)}function ih(){let s=_e([[Re(.068,.05,.82,8),"#ffffff",pt(0,-.41,0)],[qn(.068,8,6),"#ffffff"],[qt(.25,.075,.095),"#6b645a",pt(.055,-.835,0)]]),t=_e([[Re(.05,.036,.54,9),"#ffffff",pt(0,-.27,0)],[qn(.05,9,7),"#ffffff"],[qn(.042,7,6),"#c99b78",pt(.01,-.57,0)]]),e=new br([[.001,-.09],[.14,-.085],[.146,.03],[.126,.18],[.15,.36],[.158,.46],[.128,.55],[.055,.595],[.001,.6]].map(o=>new lt(...o)),14);e.scale(.7,1,1.18);let n=_e([[e,"#ffffff"]]),i=[[qn(.098,12,9),"#c99b78",pt(.004,.13,0,0,0,0,[1,1.2,.9])],[Re(.042,.048,.1,8),"#c99b78",pt(0,.01,0)]],r=_e([...i,[qn(.106,12,8),"#3a3029",pt(-.016,.168,0,0,0,.2,[1,1,.97])]]),a=_e([...i,[qn(.108,12,8),"#6a4a33",pt(-.018,.165,0,0,0,.2,[1,1.05,1])],[(()=>{let o=new ys(.075,.17,4,10);return o.scale(.62,1,1.18),o})(),"#6a4a33",pt(-.062,.055,0,0,0,-.08)]]);return{leg:s,arm:t,torso:n,head:r,head2:a}}var Vd=(s,t)=>[[new Fi(s,.022,6,22),"#26241f",pt(t,s,0)],[new Fi(s*.9,.008,4,20),"#b9b5ac",pt(t,s,0)],...[0,1,2,3].map(e=>[ve([t-Math.cos(e*.785)*s,s-Math.sin(e*.785)*s,0],[t+Math.cos(e*.785)*s,s+Math.sin(e*.785)*s,0],.004,3),"#a5a199"])];function fl(s="#8c2f2a"){let e=[-.22,.86,0],n=[-.02,.32,0],i=[.44,.84,0];return _e([...Vd(.34,-.52),...Vd(.34,.54),[ve([-.52,.34,0],n,.016),s],[ve([-.52,.34,0],e,.013),s],[ve(n,e,.018),s],[ve(n,i,.02),s],[ve(e,i,.018),s],[ve(i,[.54,.34,0],.016),s],[ve(e,[-.25,.95,0],.014),"#3a3732"],[qt(.26,.05,.14),"#26241f",pt(-.25,.97,0)],[ve(i,[.42,1.02,0],.014),"#3a3732"],[ve([.42,1.02,-.27],[.42,1.02,.27],.013),"#3a3732"]])}function sh(){return _e([[(()=>{let s=new ys(.16,.36,4,9);return s.scale(.8,1,1.1),s})(),"#ffffff",pt(-.06,1.27,0,0,0,-.42)],[qn(.105,10,8),"#c99b78",pt(.14,1.68,0)],[qn(.128,10,7),"#e9e4d8",pt(.125,1.72,0,0,0,-.1,[1.1,.86,.95])],[ve([.05,1.46,.17],[.4,1.05,.24],.036),"#c99b78"],[ve([.05,1.46,-.17],[.4,1.05,-.24],.036),"#c99b78"],[ve([-.2,1,.09],[.16,.76,.1],.07),"#4a4f58"],[ve([.16,.76,.1],[.04,.36,.1],.052),"#4a4f58"],[ve([-.2,1,-.09],[.12,.62,-.1],.07),"#4a4f58"],[ve([.12,.62,-.1],[-.08,.24,-.1],.052),"#4a4f58"]])}function rh(){let s=[[-.33,.02,.1],[-.24,.02,.03],[-.1,0,0],[.1,0,0],[.24,.02,.03],[.33,.02,.1]].map(e=>new N(...e)),t=new wr(new bs(s),24,.013,8);return _e([[t,"#3d3b37"],[ve([-.345,.02,.12],[-.265,.02,.045],.021,10),"#1f1e1b"],[ve([.345,.02,.12],[.265,.02,.045],.021,10),"#1f1e1b"],[ve([0,0,0],[0,-.05,.05],.02,10),"#57544e"],[ve([0,-.05,.05],[0,-.42,-.06],.022,10),"#8c2f2a"],[Re(.03,.034,.03,14),"#b9b5ac",pt(.15,.03,0)],[qn(.033,12,8),"#cfcbc2",pt(.15,.045,0,0,0,0,[1,.7,1])],[ve([-.2,0,0],[-.29,0,.03],.006,5),"#8d8a83"],[ve([.2,0,0],[.29,0,.03],.006,5),"#8d8a83"],[qt(.07,.045,.05),"#2a2926",pt(0,.035,-.035)],[new Fi(.34,.024,8,40),"#23221e",pt(0,-.82,-.36,0,Math.PI/2)]])}function ah(){return _e([[Re(.055,.07,3.3,8),"#4b4a46",pt(0,1.65,0)],[qt(.26,.92,.3),"#1b1b1a",pt(.06,3.1,0)],[Re(.09,.09,.03,12),"#5a2320",pt(.2,3.4,0,0,0,Math.PI/2)],[Re(.09,.09,.03,12),"#5c4a1c",pt(.2,3.1,0,0,0,Math.PI/2)],[Re(.095,.095,.035,12),"#41c463",pt(.2,2.8,0,0,0,Math.PI/2)]])}function oh(){return _e([[qt(4.2,.09,1.55),"#3f3e3a",pt(0,2.5,0)],[qt(4,1.75,.04),"#b9ccd3",pt(0,1.4,.68)],[qt(.05,1.75,1.2),"#b9ccd3",pt(2,1.4,.1)],...[-2,2].map(s=>[qt(.09,2.5,.09),"#3f3e3a",pt(s,1.25,.68)]),[qt(2.7,.07,.38),"#8d7a5e",pt(-.2,.47,.42)],[qt(.07,.45,.3),"#3f3e3a",pt(-1.3,.23,.42)],[qt(.07,.45,.3),"#3f3e3a",pt(.9,.23,.42)],[Re(.04,.04,2.7,6),"#3f3e3a",pt(-2.7,1.35,-.4)],[qt(.5,.62,.05),"#1f4fa8",pt(-2.7,2.5,-.4)],[qt(.34,.14,.06),"#ffffff",pt(-2.7,2.6,-.4)]])}function lh(){return _e([[Re(.05,.085,7.4,8),"#6e6b64",pt(0,3.7,0)],[ve([0,7.3,0],[1.5,7.6,0],.04),"#6e6b64"],[qt(.7,.08,.22),"#565049",pt(1.75,7.6,0)]])}function ch(){let s=[[Re(.02,.02,2.3,6),"#8a7a62",pt(0,1.15,0)],[new Ms(1.15,.42,8),"#f1ece0",pt(0,2.4,0)],[Re(.34,.34,.03,16),"#e3dccd",pt(0,.74,0)],[Re(.03,.03,.74,6),"#5a5750",pt(0,.37,0)]];for(let t of[-1,1]){s.push([qt(.38,.04,.38),"#a98f68",pt(t*.66,.45,0)]),s.push([qt(.04,.42,.38),"#a98f68",pt(t*.84,.68,0)]);for(let e of[-.16,.16])for(let n of[-.16,.16])s.push([qt(.025,.45,.025),"#6d5c42",pt(t*.66+e,.22,n)])}return _e(s)}function px(){let s=[[qt(1.7,.56,.7),"#8d7257",pt(0,.28,0)],[qt(1.76,.06,.76),"#7a6248",pt(0,.57,0)]];for(let[t,e,n,i]of[[-.52,.04,.34,"#6f9f57"],[0,-.06,.4,"#7fb064"],[.5,.05,.33,"#64924e"]]){let r=new Ts(n,1);r.scale(1,.86,.92),s.push([r,i,pt(t,.6+n*.55,e)])}return _e(s)}function hh(){let s=[[qt(1.8,.07,.44),"#a07c52",pt(0,.45,0)],[qt(1.8,.34,.06),"#a07c52",pt(0,.74,.21,-.16)]];for(let t of[-.72,.72])s.push([qt(.08,.44,.42),"#4b4a46",pt(t,.22,0)]);return _e(s)}function mx(){let s=[];for(let t of[-1.5,-.5,.5,1.5])s.push([ve([t,0,-.42],[t,.78,-.42],.028),"#4b4a46"],[ve([t,0,.42],[t,.78,.42],.028),"#4b4a46"],[ve([t,.78,-.42],[t,.78,.42],.028),"#4b4a46"]);for(let[t,e]of[[-1.38,"#33689c"],[.62,"#c8553d"]]){let n=fl(e);n.applyMatrix4(pt(t,0,0,0,Math.PI/2));let i=n.attributes.position,r=n.attributes.color,a=new Ae;a.setAttribute("position",i),a.setAttribute("normal",n.attributes.normal),n.index&&a.setIndex(n.index),s.push([a,e])}return _e(s)}function gx(){let s=[];for(let t=0;t<6;t++)s.push([qt(.05,.26,.5),t%2?"#f7f4ec":"#c5382c",pt(0,.62,-1.25+t*.5)]);for(let t of[-1.2,1.2])s.push([qt(.07,.76,.07),"#55534d",pt(0,.38,t)],[qt(.7,.07,.12),"#3f3e3a",pt(0,.035,t)]);return _e(s)}function _x(){return _e([[Re(.045,.045,2.9,8),"#6e6b64",pt(0,1.45,0)],[Re(.32,.36,.12,12),"#6e6b64",pt(0,.06,0)],[new Ms(1.75,.62,10),"#e9c78f",pt(0,2.9,0)]])}var xx=()=>_e([[Re(.06,.07,.72,8),"#4b4a46",pt(0,.36,0)],[Re(.063,.063,.1,8),"#f7f4ec",pt(0,.58,0)]]),vx=()=>_e([[qt(1.7,.14,.3),"#d8d2c4",pt(0,.07,0)]]),uh=()=>_e([[Re(.035,.04,3,7),"#55534d",pt(0,1.5,0)]]),dh=()=>{let s=qt(1,1,1);return s.translate(0,.5,0),_e([[s,"#ffffff"]])},fh=()=>_e([[Wi([[0,0],[0,.55],[.06,.55],[1,.12],[1,0],[.96,0]],1,0),"#ffffff"]]),ph=()=>{let s=qt(1,1,1,6,2,1);return s.translate(0,.5,0),_e([[s,(t,e)=>le(e>.6?"#86ab66":"#5f8a4c")]])};function mh(){let s=[[Re(.16,.24,7.6,9),"#8a775e",pt(0,3.8,0)]];for(let t=.5;t<7.4;t+=.55)s.push([Re(.2-t*.008,.215-t*.008,.08,9),"#776650",pt(0,t,0)]);s.push([qn(.36,9,7),"#7c6a48",pt(0,7.65,0,0,0,0,[1,1.3,1])]);for(let t=0;t<11;t++){let e=t*.571+t%2*.12,n=t%3===0?.55:.12,i=t%2?"#6f8f46":"#5f7f3d",r=(a,o,l,c,d)=>s.push([qt(Math.hypot(l-a,c-o)+.08,.04,d),i,pt(Math.cos(e)*(a+l)/2,(o+c)/2,-Math.sin(e)*(a+l)/2,0,e,Math.atan2(c-o,l-a))]);r(.1,7.8,1.1,7.95+n,.6),r(1.1,7.95+n,2.1,7.6+n,.46),r(2.1,7.6+n,2.75,6.9+n,.24)}return _e(s)}var gh=`
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`;function Gd(s){let t=new nn({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aUv;attribute vec4 aB;varying vec2 vU;flat varying vec4 vB;varying vec3 vW;varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aUv;vB=aB;vW=(modelMatrix*vec4(position,1.)).xyz;vNw=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU;flat varying vec4 vB;varying vec3 vW;varying vec3 vNw;uniform vec3 uSkyLo,uSkyHi;uniform float uNight;
${gh}
float bx(vec2 p,vec2 a,vec2 b,vec2 w){vec2 l=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return l.x*l.y;}
vec3 glassC(float k){vec3 V=normalize(vW-cameraPosition),R=reflect(V,normalize(vNw));float f=pow(1.-abs(dot(V,normalize(vNw))),3.);vec3 sky=mix(uSkyLo,uSkyHi,clamp(R.y*1.6+.15,0.,1.));vec3 base=mix(vec3(.10,.13,.16),vec3(.20,.24,.27),k);return mix(base,sky,.16+.6*f+.10*k);}`).replace("#include <color_fragment>",`#include <color_fragment>
{ float len=vB.x,H=vB.y,seed=vB.w;float st=vB.z;float pil=st>=10.?1.:0.;st-=pil*10.;vec2 w=max(fwidth(vU),vec2(.004));float far=smoothstep(.10,.55,max(w.x,w.y));
  vec3 wall=diffuseColor.rgb*(.965+.07*vn(vU*vec2(.35,.22)+seed*17.));vec3 c=wall;float FH=3.1;
  if(st<2.5||st>3.5){
    float v=vU.y,fl=floor(v/FH),fv=v-fl*FH;float nb=max(1.,floor(len/(st>1.5&&st<2.5?1.7:3.3))),bw=len/nb,b=floor(vU.x/bw),bu=vU.x-b*bw;float r=h21(vec2(b+seed*91.,fl*7.+seed*13.));float top=step(v,H-.95);
    if(st>1.5&&st<2.5){ /* tower: glass between slab bands */
      float win=bx(vec2(bu,fv),vec2(.06,.42),vec2(bw-.06,FH-.12),w)*top;vec3 g=glassC(r);c=mix(wall*.98,g,win*(1.-.25*far));totalEmissiveRadiance+=vec3(1.,.80,.50)*win*uNight*step(.55,h21(vec2(b*1.7+seed*5.,fl)))*.5;
    } else if(len>2.4){
      float blind=st>3.5?step(.42,r):0.;float isDoor=st>.5&&st<1.5?1.:step(.72,h21(vec2(b,seed*31.)));
      float ww=mix(1.25,2.1,isDoor),y0=mix(.95,.12,isDoor),y1=2.35;ww=min(ww,bw-.7);if(st>3.5){ww=.9;y0=1.1;y1=2.1;}
      vec2 a=vec2((bw-ww)*.5,y0),e=vec2((bw+ww)*.5,y1);float win=bx(vec2(bu,fv),a,e,w)*top*(1.-blind);
      float sh=h21(vec2(b*3.1+seed*7.,fl+seed*3.));float drop=sh>.62?1.:sh>.4?.55:0.;float slat=.86+.14*smoothstep(.25,.5,abs(fract(fv*9.)-.5));
      vec3 g=glassC(r*.7);g=mix(g,vec3(.80,.78,.73)*mix(slat,.93,far),step(y1-(y1-y0)*drop,fv));
      float mull=smoothstep(.03+w.x,.03,abs(bu-bw*.5));g=mix(g,vec3(.90),mull*(1.-far)*(1.-step(y1-(y1-y0)*drop,fv)));
      float fr=bx(vec2(bu,fv),a-.07,e+.07,w)*top*(1.-blind)-win;c=mix(c,wall*1.06,clamp(fr,0.,1.));c=mix(c,g,win);{float on=step(.50,h21(vec2(b*2.3+seed*19.,fl*1.9+seed)));float open_=1.-step(y1-(y1-y0)*drop,fv);totalEmissiveRadiance+=mix(vec3(1.,.72,.40),vec3(.95,.88,.74),r)*win*on*uNight*mix(.16,.62,open_);}
      float sill=bx(vec2(bu,fv),vec2(a.x-.1,a.y-.13),vec2(e.x+.1,a.y-.05),w)*top*(1.-blind)*(1.-isDoor);c=mix(c,wall*.86,sill);
      if(st>.5&&st<1.5){float sl=smoothstep(.10+w.y,.10,fv)*step(1.,fl);c=mix(c,wall*.9,sl*top);}
    }
    if(pil>.5&&v<2.75){ /* the open ground floor of a building on columns */
      float cb=len/max(1.,floor(len/4.2)),cu=mod(vU.x,cb);float colm=1.-smoothstep(.2,.2+w.x*2.,min(cu,cb-cu));vec3 deep=mix(vec3(.30,.29,.27),vec3(.50,.48,.44),smoothstep(0.,2.6,v)*.5+.25*vn(vU*1.3+seed));c=mix(deep,wall*.94,colm);c=mix(c,wall*.9,smoothstep(2.6-w.y,2.6,v));}
    float par=smoothstep(H-.30-w.y,H-.30,v);c=mix(c,wall*1.05,par);
  } else { /* shopfront: glass, a door and a sign band */
    float nb=max(1.,floor(len/3.2)),bw=len/nb,b=floor(vU.x/bw),bu=vU.x-b*bw,v=vU.y;float r=h21(vec2(b+seed*37.,seed));
    float win=bx(vec2(bu,v),vec2(.12,.35),vec2(bw-.12,2.55),w);float door=bx(vec2(bu,v),vec2(bw*.62,.02),vec2(bw*.62+.95,2.55),w)*step(.4,r);
    vec3 warm=mix(vec3(.40,.31,.21),vec3(.86,.70,.46),vn(vec2(bu*1.7+b*9.,v*2.1)));float shelf=smoothstep(.06,.0,abs(fract(v*1.7)-.12))*step(v,2.);float gd=h21(vec2(floor(bu*3.2)+b*11.,floor(v*1.7-.12)+seed));warm*=mix(1.,.72+.5*gd,.55*step(v,2.)*(1.-far));warm=mix(warm,warm*.62,shelf*(1.-far));vec3 g=mix(glassC(.6),warm,.55);
    c=mix(wall*.72,g,max(win,door));float mul=max(smoothstep(.035+w.x,.035,abs(bu-bw*.62)),smoothstep(.03+w.y,.03,abs(v-2.1)));c=mix(c,vec3(.26,.25,.24),mul*win*(1.-far));
    totalEmissiveRadiance+=warm*vec3(1.,.86,.62)*max(win,door)*(.10+1.05*uNight);vec3 sg=.55+.35*cos(6.2831*(r+vec3(0.,.28,.55)));sg=mix(vec3(dot(sg,vec3(.33))),sg,.42)*.72;{float sb=bx(vec2(bu,v),vec2(.12,2.68),vec2(bw-.12,3.22),w);c=mix(c,sg,sb);totalEmissiveRadiance+=sg*sb*uNight*.8;}
  }
  c*=mix(.66,1.,smoothstep(0.,2.3,vU.y));diffuseColor.rgb=c; }`)},t}function Wd(s){let t=new nn({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aK;attribute vec2 aS;varying float vK;varying vec2 vS;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=aK;vS=aS;vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vK;varying vec2 vS;varying vec3 vW;uniform vec3 uSkyLo,uSkyHi;uniform float uTime,uNight,uRw;
${gh}
float grid(vec2 p,vec2 sz,float t){vec2 q=p/sz,f=abs(fract(q-.5)-.5)*sz,w=max(fwidth(p),vec2(.001));vec2 l=1.-smoothstep(vec2(t),vec2(t)+w*1.2,f);return max(l.x,l.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
{ float k=floor(vK+.5);vec2 q=vW.xz;float wd=max(fwidth(q.x),fwidth(q.y));float near=1.-smoothstep(.03,.14,wd);vec3 c=diffuseColor.rgb;
  if(k<.5){float n=vn(q*.35),g=h21(floor(q*42.));c*=.93+.09*n+.07*(g-.5)*near;float crack=smoothstep(.035,.0,abs(vn(q*.22+7.)-.5))*near;c*=1.-.10*crack;}
  else if(k<1.5){float row=floor(vS.y/.2);vec2 p=vec2(vS.x+mod(row,2.)*.1,vS.y);float j=grid(p,vec2(.2,.2),.006);float t=h21(vec2(floor(p.x/.2),row));c*=1.+(t-.5)*.09*near;c*=1.-.16*j*near;c*=.97+.05*vn(q*.4);}
  else if(k<2.5){c*=.90+.16*vn(q*1.1);c=mix(c,c*vec3(.80,.92,.70),smoothstep(.45,.75,vn(q*.5+3.)));}
  else if(k<3.5){float n=vn(q*.6)*.5+vn(q*3.7)*.5;c*=.84+.28*n;c*=1.+(vn(q*23.)-.5)*.30*near;}
  else if(k<4.5){float g=h21(floor(q*30.));c*=.93+.11*vn(q*.8)+.08*(g-.5)*near;}
  else if(k<5.5){float j=grid(vS,vec2(.6,.3),.006);float t=h21(floor(vS/vec2(.6,.3)));c*=1.+(t-.5)*.08*near;c*=1.-.14*j*near;}
  else if(k<6.5){c*=.95+.08*vn(q*1.6);}
  else if(k<7.5){c*=.90+.18*vn(q*5.);}
  else if(k>8.5&&k<9.5){vec2 n=vec2(vn(q*.5+uTime*.35),vn(q*.7-uTime*.28))-.5;vec3 V=normalize(cameraPosition-vW);float f=pow(1.-clamp(V.y+n.x*.12,0.,1.),4.);c=mix(c,uSkyHi,.25+.5*f);c+=vec3(.12)*smoothstep(.62,.8,vn(q*1.4+n*2.+uTime*.5));}
  /* the pools of light under the lamps, every 32 m on alternating sides, as the lamps stand */
  if(uNight>.01&&k!=3.){float n=floor((vS.x-14.)/32.+.5),dS=vS.x-14.-n*32.,sd=mod(n,2.)<.5?-1.:1.,dU=vS.y-sd*(uRw*.5-1.1);float gl=exp(-(dS*dS*.022+dU*dU*.045));totalEmissiveRadiance+=c*vec3(1.,.74,.42)*gl*uNight*1.05;}
  diffuseColor.rgb=c; }`)},t}function Xd(s,t){return s.onBeforeCompile=e=>{e.uniforms.uNight=t.uNight,e.uniforms.uWin={value:new Pt("#26313b")},e.uniforms.uWin2={value:new Pt("#232b31")},e.uniforms.uTail={value:new Pt("#b03a34")},e.uniforms.uHead={value:new Pt("#f3efe2")},e.uniforms.uLamp={value:new Pt("#565049")},e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;uniform vec3 uWin,uWin2,uTail,uHead,uLamp;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 v=vColor.rgb;float e=.004;if(uNight>.01){if(distance(v,uWin)<e||distance(v,uWin2)<e)totalEmissiveRadiance+=vec3(1.,.84,.58)*.55*uNight;else if(distance(v,uTail)<e)totalEmissiveRadiance+=vec3(.9,.06,.03)*uNight;else if(distance(v,uHead)<e)totalEmissiveRadiance+=vec3(1.,.95,.82)*1.4*uNight;else if(distance(v,uLamp)<e)totalEmissiveRadiance+=vec3(1.,.80,.50)*1.3*uNight;} }`)},s}function yx(){let s=document.createElement("canvas");s.width=s.height=512;let t=s.getContext("2d");t.fillStyle="#ffffff",t.fillRect(256,0,256,256),[[128,128],[128,384],[384,384]].forEach(([n,i],r)=>{let a=o=>Ne(o,101+r);for(let o=0;o<230;o++){let l=a(o*5)*6.283,c=.72+.28*Math.sin(l*(3+r)+r)*Math.sin(l*7+2*r),d=Math.pow(a(o*5+1),.62)*108*c,p=Math.round(150+105*Math.min(1,a(o*5+2)*.75+(i-128+128-Math.sin(l)*d>0?.25:0)));t.save(),t.translate(n+Math.cos(l)*d,i+Math.sin(l)*d),t.rotate(l+(a(o*5+3)-.5)*2.2),t.fillStyle=`rgb(${p},${p},${p})`,t.beginPath(),t.moveTo(-15,0),t.quadraticCurveTo(0,-9.5,15,0),t.quadraticCurveTo(0,9.5,-15,0),t.fill(),t.restore()}});let e=new Cn(s);return e.colorSpace=Ue,e.anisotropy=4,e}function qd(s){let t=new nn({vertexColors:!0,map:yx(),alphaTest:.45,side:ze});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vD;`).replace("#include <project_vertex>",`#include <project_vertex>
vD=length(mvPosition.xyz);`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.7+instanceMatrix[3].z*.5;float am=smoothstep(.4,1.,position.y)*.016;transformed.x+=sin(uTime*1.1+ph+position.y*3.)*am;transformed.z+=cos(uTime*.9+ph)*am;
#endif`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vD;uniform float uThin;
${gh}`).replace("#include <alphatest_fragment>",`diffuseColor.a*=1.+max(0.,log2(max(length(fwidth(vMapUv*512.)),1.)))*.3;
#include <alphatest_fragment>`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <color_fragment>",`#include <color_fragment>
if(uThin>.5&&diffuseColor.g>diffuseColor.r+.001&&vD<2.4&&h21(floor(gl_FragCoord.xy))>smoothstep(.7,2.4,vD))discard;`)},t}var Je=(s,t)=>s.rw/2+(s.car&&s.bk[t]?s.bk[t].w+.35:0),Xi=class{constructor(t,e){this.W=t,this.src=e;let n=e.solid(t),i=(M,w,S)=>{for(let A=Math.max(0,Math.floor(M-S));A<=Math.min(n.length-1,Math.ceil(M+S));A++)for(let P of n[A])if(w+S>P[0]&&w-S<P[1])return!0;return!1},r=(M,w,S)=>e.inCut(t,M,w,S),a=(M,w)=>t.at(M,Math.max(0,Math.min(t.len,w))),o=e.walls(t),l=(M,w)=>{let S=o[M][Math.max(0,Math.min(o[M].length-1,Math.round(w)))];return S??99},c=(M,w,S)=>{let A=w>0?1:-1,P=t.blockAt(M);if(!P.car)return!1;for(let I=-4;I<=4;I++){let D=l(A,M+I)-Math.max(0,Math.abs(I)-1)*.25;if(!(Math.abs(I)>1&&D-Je(P,A)>2.2)&&Math.max(Math.abs(w)-S-Je(P,A),D-Math.abs(w)-S)<.7)return!0}return!1},d=(M,w)=>{for(let S=-3.5;S<=3.5;S+=1)if(l(M,w+S)-Je(t.blockAt(w+S),M)<.8)return!0;return!1},p=this.sig=[],h=this.shelters=[],f=this.poles=[],u=this.lamps=[],v=this.cafes=[],m=this.parked=[],g=this.more=t.more||[];this.hid=new Set;let y=this.moved=new Map;this.trees=t.T.concat(t.newTrees||[]).filter(M=>{let w=i(M.s,M.u,.05);return w&&this.hid.add(M.id),!w}).map(M=>{let w=M.u>0?1:-1,S=t.blockAt(M.s),A=Math.abs(M.u);if(!S.car)return M;let P=Je(S,w),I=Math.min(l(w,M.s-1),l(w,M.s),l(w,M.s+1));if(A<P-.2||A>I||Math.max(A-P,I-A)-.24>.72||I-P<1.18)return M;let D=w*(A-P<I-A+.3?P+.26:I-.26);return y.set(M.id,D),{...M,u:D}});for(let M of t.zebra){let w=t.blockAt(M.s);M.sig!==!1&&p.push({s:M.s-2.6,u:Je(w,1)+.5,a:Math.PI,z:M},{s:M.s+2.6,u:-Je(w,-1)-.5,a:0,z:M})}for(let M=p.length-1;M>=0;M--)i(p[M].s,p[M].u,.1)&&p.splice(M,1);for(let M of t.stops){let w=t.blockAt(M.s),S=Je(w,M.side),A=a(M.side>0?t.oR:t.oL,M.s)-S;r(M.side,M.s,3)||i(M.s,M.side*(S+.5),.2)||(A>2.7&&!i(M.s,M.side*(S+1.2),2.4)?h.push({s:M.s,u:M.side*(S+1.25),a:M.side>0?0:Math.PI}):c(M.s,M.side*(S+.35),.08)||f.push({s:M.s,u:M.side*(S+.35),a:0}))}for(let M of t.signs){let w=t.blockAt(M.s),S=M.side*(Je(w,M.side)+.45);!i(M.s,S,.1)&&!c(M.s,S,.08)&&f.push({s:M.s,u:S,a:0,name:M.name})}for(let M of e.shops(t)){if(M.g!==2||Ne(Math.round(M.x*7+M.y),3)<.35)continue;let w=M.u>=0?1:-1,S=t.blockAt(M.s),A=e.walls(t)[w][Math.round(M.s)]||0,P=A-Je(S,w);A>25||P<4.2||r(w,M.s,2)||v.some(I=>Math.abs(I.s-M.s)<3.4&&I.u*w>0)||h.some(I=>I.u*w>0&&Math.abs(I.s-M.s)<6)||v.push({s:M.s,u:w*(A-1.25),a:0})}for(let M=14;M<t.len;M+=32){let w=Math.round(M/32)%2?1:-1,S=t.blockAt(M),A=S.car?w*(Je(S,w)+.42):w*a(w>0?t.oR:t.oL,M)*.8;r(w,M,1)||i(M,A,.2)||c(M,A,.14)||this.trees.some(P=>P.u*w>0&&Math.abs(P.s-M)<2.2&&Math.abs(P.u-A)<2)||h.some(P=>P.u*w>0&&Math.abs(P.s-M)<4)||g.some(P=>Math.abs(P.s-M)<3)||u.push({s:M,u:A,a:w>0?Math.PI/2:-Math.PI/2})}let x=this.gaps=[];for(let M=1;M<t.blocks.length;M++)for(let w of[1,-1]){let S=e.rideAt(t.blocks[M-1],w),A=e.rideAt(t.blocks[M],w);Math.abs(S.u-A.u)>1.2&&x.push(t.blocks[M].s0)}for(let M of t.blocks)for(let w of M.st){if(w.k!=="park")continue;let S=(w.u0+w.u1)/2,A=S>0?1:-1;for(let P=Math.ceil(M.s0/5.7)*5.7+2.8;P<M.s1-2;P+=5.7){let I=Math.round(P*10)+A*7919;Ne(I,5)<.14||i(P,S,1)||d(A,P)||r(A,P,3.2)||t.zebra.some(D=>Math.abs(D.s-P)<7)||t.stops.some(D=>D.side===A&&Math.abs(D.s-P)<10)||x.some(D=>Math.abs(D-P)<10)||(t.noPark||[]).some(D=>(!D.side||D.side===A)&&P>D.s0-2.3&&P<D.s1+2.3)||m.push({s:P,u:S,a:A>0?0:Math.PI,id:I})}}let b=this.benches=[];for(let M=16,w=0;M<t.len-4;M+=24,w++){let S=t.blockAt(M),A=S.car&&S.M.blvd&&S.st.find(D=>D.k==="median"&&D.walk);if(!A||A.u1-A.u0<6)continue;let P=w%2===0||A.u1-A.u0<(A.bike?8:6),I=P?A.u1-.55:A.u0+.55;i(M,I,1)||t.zebra.some(D=>Math.abs(D.s-M)<6)||r(1,M,1)||r(-1,M,1)||g.some(D=>Math.abs(D.s-M)<4)||this.trees.some(D=>Math.abs(D.s-M)<1.4&&Math.abs(D.u-I)<.9)||b.push({s:M,u:I,a:P?0:Math.PI})}let C=this.O=[],E=(M,w,S,A,P)=>C.push({s:M,u:w,hs:S,hu:A,k:P});for(let M of this.trees)E(M.s,M.u,.24,.24,"tree");for(let M of p)E(M.s,M.u,.16,.16,"sig");for(let M of f)E(M.s,M.u,.06,.06,"pole");for(let M of u)E(M.s,M.u,.12,.12,"lamp");for(let M of h){let w=M.u>0?1:-1;E(M.s-w*.42,M.u+w*.06,2.55,.74,"shelter")}for(let M of v)E(M.s,M.u,.92,.42,"cafe");for(let M of b)E(M.s,M.u,.92,.3,"bench");for(let M of m)E(M.s,M.u,2.2,.93,"car");for(let M of g)M.hs&&E(M.s,M.u,M.hs,M.hu,M.k);let _=this.G=new Map;C.forEach(M=>{for(let w=Math.floor((M.s-M.hs-1.6)/4);w<=Math.floor((M.s+M.hs+1.6)/4);w++){let S=_.get(w);S||_.set(w,S=[]),S.push(M)}})}near(t){return this.G.get(Math.floor(t/4))||Mx}free(t,e,n){for(let i of this.near(t))if(Math.hypot(Math.max(0,Math.abs(t-i.s)-i.hs),Math.max(0,Math.abs(e-i.u)-i.hu))<n)return!1;return!0}clear(t,e,n,i,r){e=Math.max(i,Math.min(r,e));for(let a=0;a<3;a++){let o=null;for(let u of this.near(t)){let v=Math.max(0,Math.abs(t-u.s)-u.hs);if(v>=n)continue;let m=u.hu+Math.sqrt(n*n-v*v);if(Math.abs(e-u.u)<m-.001){o=[u,m];break}}if(!o)return e;let[l,c]=o,d=l.u+c,p=l.u-c,h=d<=r+.01,f=p>=i-.01;if(e=h&&(!f||e>=l.u)?d:f?p:e,!h&&!f)return e}return e}},Mx=[];var ai=100,_h=3.1,de=.14,Sx=le("#b9b4a3"),bx=le("#d8d2c3"),Gt={asph:0,side:1,yard:2,grass:3,bike:4,pave:5,sand:6,rail:7,paint:8,water:9,bare:10},zt={asph:le("#817e78"),asph2:le("#8e8a83"),park:le("#8a857d"),side:le("#dcd5c6"),yard:le("#d5cfbf"),grass:le("#a9c188"),bike:le("#a2604f"),bikeOld:le("#c6a597"),pave:le("#e6dcc6"),sand:le("#efe3c6"),rail:le("#a39c90"),white:le("#f6f3ea"),yellow:le("#f0c235"),busNew:le("#b9a47c"),curb:le("#c9c3b6"),water:le("#a9cbd8"),bare:le("#e6e0d2"),median:le("#cfc8b6"),curbBlue:le("#4d6d9c"),curbRed:le("#b4513f"),curbYellow:le("#dcb64a"),iron:le("#4c4a45"),iron2:le("#6b6861")},Yd=["#f7f4ec","#efe9dc","#faf8f2","#e8dfce","#f1ede4","#dedad0","#ece2cf","#e9dccf","#f4efe2","#dfe0d6"].map(le),Zd=["#dfe3e4","#e4e2dc","#d8dddf"].map(le),Jd=["#a8483c","#3f6a78","#e9e2d2","#5e7a54","#d2a24b","#7d4b5c","#ede6d8","#44607f"].map(s=>new Pt(s)),Yr=class{constructor(t,e,n,i,r,a,o){Object.assign(this,{W:t,T:e,src:n,mats:i,scene:r,opt:a}),this.fronts=[],this.ox=t.X[0],this.oy=t.Y[0],this.chunks=new Map,this.n=Math.max(1,Math.ceil(t.len/ai)),this.geo={trees:jc(),unit:dh(),palm:mh(),awn:fh(),hedge:ph(),signal:ah(),shelter:oh(),lamp:lh(),cafe:ch(),pole:uh(),car:th(),bench:hh()};for(let c of t.more||[])!this.geo[c.k]&&qr[c.k]&&(this.geo[c.k]=qr[c.k]());this.flat=Xd(new nn({vertexColors:!0}),o);let l=new Te(new mi(6e3,6e3),this.groundFlat(n.pub?Sx:zt.bare));l.rotation.x=-Math.PI/2,l.position.y=-.55,l.receiveShadow=!0,r.add(l),this.base=l}groundFlat(t){return new nn({color:new Pt(...t)})}at(t,e,n=0){let i=this.W.pos(t,e);return[i[0]-this.ox,n,this.oy-i[1]]}dir(t){let e=this.W.pos(t,0);return[e[2],-e[3]]}yaw(t){let e=this.W.pos(t,0);return Math.atan2(e[3],e[2])}ground(t,e){let n=this.W,i=n.blockAt(t);if(!i.car)return de;if(Math.abs(e)-i.rw/2<0){if(n.raised&&n.raised.some(o=>t>o.s0&&t<o.s1)||n.bulbs&&n.bulbs.some(o=>t>o.s0&&t<o.s1&&e>Math.min(o.u0,o.u1)&&e<Math.max(o.u0,o.u1)))return de;let a=i.st.find(o=>o.k==="median");return a&&e>a.u0&&e<a.u1?de:.02}return this.src.inCut(n,e>=0?1:-1,t,0)?.02:de}ensure(t,e,n,i){let r=Math.max(0,Math.floor((t-n)/ai)),a=Math.min(this.n-1,Math.floor((t+e)/ai)),o=0,l=[];for(let c=r;c<=a;c++)this.chunks.has(c)||l.push(c);l.sort((c,d)=>Math.abs(c*ai+ai/2-t)-Math.abs(d*ai+ai/2-t));for(let c of l){if(o>=i)break;this.chunks.set(c,this.build(c)),o++}for(let[c,d]of this.chunks)(c<r-1||c>a+1)&&(this.scene.remove(d),this.drop(d),this.chunks.delete(c));return l.length-o}drop(t){t.traverse(e=>{e.isMesh&&!e.userData.keep&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose(),e.userData.mat&&e.material.dispose(),(e.isSprite||e.userData.tex)&&(e.material.map&&e.material.map.dispose(),e.material.dispose())})}dispose(){for(let t of this.chunks.values())this.scene.remove(t),this.drop(t);this.chunks.clear(),this.scene.remove(this.base),this.base.geometry.dispose(),this.base.material.dispose(),this.flat.dispose();for(let t in this.geo)for(let e of[].concat(this.geo[t]))for(let n of e.isBufferGeometry?[e]:Object.values(e))n.dispose()}build(t){let e=this.W,n=t*ai,i=t===this.n-1?e.len:(t+1)*ai,r=this.src.chunk(e,n,i,110),a=new Rn;return a.userData={s0:n,s1:i},this.ground_(a,r,n,i),this.sails(a,n,i),this.buildings(a,r,n,i),this.trees_(a,r),this.furniture(a,r,n,i),this.edges_(a,r),this.shopSigns(a,r,n,i),this.scene.add(a),a}ground_(t,e,n,i){let r=this.W,a=new vn({color:3,aK:1,aS:2}),o=n<=0,l=i>=r.len,c=(w,S)=>typeof w=="function"?w(S):w,d=(w,S,A,P,I,D=0,O=1,B=0)=>{let z=this.at(w,S,A);return a.vert(z[0],z[1],z[2],D,O,B,{color:I,aK:[P],aS:[w,S]})},p=(w,S,A,P,I,D,O,B=4)=>{if(S-w<.05)return;let z=Math.max(1,Math.ceil((S-w)/B)),W=-1,V=-1;for(let U=0;U<=z;U++){let J=w+(S-w)*U/z,j=d(J,c(A,J),I,D,O),ut=d(J,c(P,J),I,D,O);U&&a.quad(W,V,ut,j),W=j,V=ut}},h=(w,S,A,P,I=.16)=>{if(S-w<.1)return;let D=Math.max(1,Math.ceil((S-w)/4)),O=null;for(let B=0;B<=D;B++){let z=w+(S-w)*B/D,W=c(A,z),V=r.pos(z,0),U=-P*V[3],J=-P*V[2],j=d(z,W,0,Gt.paint,zt.curb,U,0,J),ut=d(z,W,de+.005,Gt.paint,zt.curb,U,0,J),q=d(z,W,de+.005,Gt.paint,zt.curb),K=d(z,W+P*I,de+.005,Gt.paint,zt.curb);O&&(P>0?(a.quad(j,O[0],O[1],ut),a.quad(O[2],O[3],K,q)):(a.quad(O[0],j,ut,O[1]),a.quad(O[3],O[2],q,K))),O=[j,ut,q,K]}},f=(w,S,A,P)=>{let I=S;for(let[D,O]of r.cut[w])O<=S||D>=A||(D>I&&P(I,Math.min(D,A)),I=Math.max(I,O));I<A&&P(I,A)},u=w=>r.at(r.oR,w),v=w=>-r.at(r.oL,w),m=w=>r.at(r.dr,w),g=w=>r.at(r.dl,w),y=e.pub.length>0,x=[];for(let[w,S,A,P,I,D]of e.roads)for(let[O,B,z,W]of D?[[I,-.03,Gt.pave,zt.pave]]:y?[[I,0,Gt.asph,zt.asph2]]:[[I+4.4,-.06,Gt.side,zt.side],[I,0,Gt.asph,zt.asph2]]){y&&!D&&x.push([w,S,A,P,I]);let V=A-w,U=P-S,J=Math.hypot(V,U)||1;V/=J,U/=J;let j=O/2,ut=D?0:O*.3,q=[[w-V*ut+U*j,S-U*ut-V*j],[A+V*ut+U*j,P+U*ut-V*j],[A+V*ut-U*j,P+U*ut+V*j],[w-V*ut-U*j,S-U*ut+V*j]].map((K,G)=>a.vert(K[0]-this.ox,B,this.oy-K[1],0,1,0,{color:W,aK:[z],aS:[G===1||G===2?J:0,G<2?j:-j]}));a.quad(q[0],q[1],q[2],q[3])}let b=w=>{let S=[];for(let A=0;A<w.length;A+=2)S.push(new lt(w[A]-this.ox,w[A+1]-this.oy));return S.length>3&&S[0].distanceTo(S[S.length-1])<.01&&S.pop(),S},C=(w,S,A,P)=>{for(let I of w){let D=b(I.xy);if(D.length<3||D.length>6e3)continue;gn.area(D)<0&&D.reverse();let O=(I.holes||[]).map(b).filter(W=>W.length>2);for(let W of O)gn.area(W)>0&&W.reverse();let B;try{B=gn.triangulateShape(D,O)}catch{continue}let z=D.concat(...O).map(W=>a.vert(W.x,S,-W.y,0,1,0,{color:P,aK:[A],aS:[W.x,W.y]}));for(let[W,V,U]of B)a.tri(z[W],z[V],z[U])}},E=(w,S,A)=>{let P=r.proj(w,S,40);if(P){let I=r.blockAt(P[0]);if(I.car&&Math.abs(P[1])<I.rw/2+.2)return!0}return x.some(I=>{if(I===A)return!1;let D=I[2]-I[0],O=I[3]-I[1],B=Math.max(0,Math.min(1,((w-I[0])*D+(S-I[1])*O)/(D*D+O*O||1)));return Math.hypot(w-I[0]-D*B,S-I[1]-O*B)<I[4]/2-.1})};for(let w of x){let[S,A,P,I,D]=w,O=Math.hypot(P-S,I-A)||1,B=(P-S)/O,z=(I-A)/O,W=Math.max(1,Math.ceil(O/1.5));for(let V of[1,-1])for(let U=0;U<W;U++){let J=O*U/W,j=O*(U+1)/W,ut=z*V*D/2,q=-B*V*D/2;if(E(S+B*(J+j)/2+ut,A+z*(J+j)/2+q,w))continue;let K=[[J,0],[j,0],[j,.22],[J,.22]].map(([G,Q])=>a.vert(S+B*G+ut+z*V*Q-this.ox,.014,this.oy-(A+z*G+q-B*V*Q),0,1,0,{color:zt.curb,aK:[Gt.paint],aS:[G,Q]}));a.quad(K[0],K[1],K[2],K[3]),a.quad(K[3],K[2],K[1],K[0])}}let _=(w,S)=>w.filter(A=>{let P=S+A.i;for(let I of this.chunks.values())if(I.userData.polys&&I.userData.polys.has(P))return!1;return(t.userData.polys=t.userData.polys||new Set).add(P),!0});C(_(e.pub,"p"),-.2,Gt.side,bx),C(_(e.sand,"s"),-.36,Gt.sand,zt.sand),C(_(e.sea,"e"),-.28,Gt.water,zt.water),C(_(e.green,"g"),-.16,Gt.grass,zt.grass),C(_(e.water,"w"),-.1,Gt.water,zt.water);for(let w of r.blocks){let S=Math.max(w.s0,n),A=Math.min(w.s1,i);if(A-S<.05)continue;let P=o&&S<=0?-30:S,I=l&&A>=r.len?r.len+30:A,D=w.rw/2;w.car||(p(P,I,U=>-Math.max(2,-v(U)),u,de,Gt.pave,zt.pave),w.pedBike&&p(P,I,-w.pedBike.w/2,w.pedBike.w/2,de+.012,Gt.bike,w.pedBike.old?zt.bikeOld:zt.bike));for(let U of[1,-1]){let J=U>0?u:v,j=U>0?m:g,ut=w.M.biz[U]>=2,q=w.bk[U],K=(Q,rt)=>U>0?[Q,rt]:[rt,Q],G=Q=>{let rt=j(Q),mt=Math.abs(J(Q));return U*(rt<44?Math.max(mt,rt+.6):mt+7)};if(f(U,P,I,(Q,rt)=>{let mt=Math.max(1,Math.round((rt-Q)/8));for(let It=0;It<mt;It++){let ft=Q+(rt-Q)*It/mt,Ft=Q+(rt-Q)*(It+1)/mt,kt=(ft+Ft)/2,et=r.pos(kt,U*(Math.abs(J(kt))+3));if(e.pub.length&&this.src.isPub(...r.pos(kt,0).slice(0,2))){let dt=Math.abs(j(kt))-Math.abs(J(kt));ut&&dt>.25&&dt<4&&p(ft,Ft,...K(J,G),de-.015,Gt.side,zt.side);continue}let at=this.src.inGreen(et[0],et[1]);Math.abs(G(kt))-Math.abs(J(kt))>.25&&p(ft,Ft,...K(J,G),de-.015,at?Gt.grass:ut?Gt.side:Gt.yard,at?zt.grass:ut?zt.side:zt.yard)}}),!!w.car){f(U,P,I,(Q,rt)=>{if(p(Q,rt,...K(U*D,J),de,Gt.side,zt.side),h(Q,rt,U*D,U),q){let mt=U*(D+.35),It=U*(D+.35+q.w);p(Q,rt,...K(mt,It),de+.012,Gt.bike,q.old?zt.bikeOld:zt.bike);for(let ft of[mt+U*.06,It-U*.06])p(Q,rt,ft-.04,ft+.04,de+.02,Gt.paint,zt.white)}});for(let[Q,rt]of r.cut[U]){let mt=Math.max(Q,P),It=Math.min(rt,I);It>mt&&p(mt,It,...K(U*D,ft=>U*(Math.abs(J(ft))+5)),.012,Gt.asph,zt.asph)}}}if(!w.car)continue;p(P,I,-D,D,.02,Gt.asph,zt.asph);let O=w.st,B=r.zebra.filter(U=>U.s>P-6&&U.s<I+6),z=(U,J)=>!B.some(j=>U<j.s+3&&J>j.s-3),W=(U,J,j,ut,q)=>{for(let K=Math.ceil(P/(j+ut))*(j+ut);K<I;K+=j+ut)z(K,K+j)&&p(K,Math.min(I,K+j),U-J/2,U+J/2,.034,Gt.paint,q)},V=(U,J,j)=>{let ut=P;for(let q of B)q.s-3>ut&&p(ut,Math.min(I,q.s-3),U-J/2,U+J/2,.034,Gt.paint,j),ut=Math.max(ut,q.s+3);ut<I&&p(ut,I,U-J/2,U+J/2,.034,Gt.paint,j)};O.forEach((U,J)=>{let j=O[J-1];if(j&&j.k==="lane"&&U.k==="lane"&&(j.dir===U.dir?j.bus!==U.bus?V(U.u0,.15,zt.yellow):W(U.u0,.12,3,4.5,zt.white):w.M.lpd>1?V(U.u0,.14,zt.white):W(U.u0,.12,3,4.5,zt.white)),U.k==="lane"&&U.bus&&U.isNew&&p(P,I,U.u0+.08,U.u1-.08,.026,Gt.asph,zt.busNew),U.k==="park"&&(p(P,I,U.u0,U.u1,.028,Gt.asph,zt.park),V(U.side>0?U.u0:U.u1,.1,zt.white)),U.k==="bike"&&(p(P,I,U.u0+.1,U.u1-.1,.03,Gt.bike,zt.bike),V(U.u0+.08,.1,zt.white),V(U.u1-.08,.1,zt.white)),U.k==="rail"){p(P,I,U.u0,U.u1,.04,Gt.rail,zt.rail);let ut=(U.u0+U.u1)/2;for(let q of[ut-1.85,ut+1.85])for(let K of[-.72,.72])p(P,I,q+K-.04,q+K+.04,.055,Gt.paint,le("#6b665d"))}if(U.k==="median"){let ut=U.walk,q=(U.u0+U.u1)/2;if(p(P,I,U.u0,U.u1,de,Gt.grass,zt.grass),ut&&p(P,I,q-Math.min(2.6,(U.u1-U.u0)*.3),q+Math.min(2.6,(U.u1-U.u0)*.3),de+.012,Gt.pave,zt.pave),U.bike){let K=q-(U.u1-U.u0)*.22;p(P,I,K-1.2,K+1.2,de+.022,Gt.bike,zt.bike)}h(P,I,U.u0,1),h(P,I,U.u1,-1)}});for(let U of B){if(U.s<P||U.s>=I)continue;let J=O.filter(K=>K.k!=="median"),j=J[0].u0+.3,ut=J[J.length-1].u1-.3,q=(r.raised||[]).some(K=>U.s>K.s0&&U.s<K.s1)?de+.012:.036;for(let K=j;K<ut;K+=1){let G=O.find(Q=>Q.k==="median");G&&K>G.u0-.4&&K<G.u1||p(U.s-1.9,U.s+1.9,K,K+.5,q,Gt.paint,zt.white)}for(let K of[1,-1]){let G=O.filter(Q=>Q.k==="lane"&&Q.dir===K);G.length&&p(U.s-K*3.1-.2,U.s-K*3.1+.2,G[0].u0+.15,G[G.length-1].u1-.15,.036,Gt.paint,zt.white)}}}this.street_(a,d,p,n,i),this.after(a,d,p,h,n,i);let M=new Te(a.geometry(),this.mats.ground);M.receiveShadow=!0,t.add(M),this.decals(t,n,i)}street_(t,e,n,i,r){let a=this.W,o=(l,c,d,p,h)=>{let f=e(l,c,h,Gt.paint,p),u=[];for(let v=0;v<10;v++)u.push(e(l+Math.cos(v*.6283)*d,c+Math.sin(v*.6283)*d,h,Gt.paint,p));for(let v=0;v<10;v++)t.tri(f,u[v],u[(v+1)%10]),t.tri(f,u[(v+1)%10],u[v])};for(let l of a.blocks){if(!l.car)continue;let c=Math.max(l.s0,i),d=Math.min(l.s1,r),p=l.rw/2;if(d-c<.05)continue;let h=(u,v)=>!this.src.inCut(a,u,v,.4)&&!a.zebra.some(m=>Math.abs(m.s-v)<3.2)&&!(a.bulbs||[]).some(m=>v>m.s0&&v<m.s1)&&!(a.flat||[]).some(m=>v>m.c0&&v<m.c1);for(let u of[1,-1]){let v=l.st.some(g=>g.k==="park"&&Math.abs((u>0?g.u1:-g.u0)-p)<.6),m=a.stops.filter(g=>g.side===u);for(let g=Math.ceil(c);g+1<=d;g++){let y=m.some(P=>Math.abs(P.s-g-.5)<7);if(!y&&!v||!h(u,g+.5))continue;let x=g%2?y?zt.curbRed:zt.curbBlue:y?zt.curbYellow:zt.white,b=a.pos(g,0),C=-u*b[3],E=-u*b[2],_=u*(p-.006);n(g,g+1,Math.min(u*p,u*(p+.16)),Math.max(u*p,u*(p+.16)),de+.014,Gt.paint,x);let M=e(g,_,.02,Gt.paint,x,C,0,E),w=e(g+1,_,.02,Gt.paint,x,C,0,E),S=e(g+1,_,de+.012,Gt.paint,x,C,0,E),A=e(g,_,de+.012,Gt.paint,x,C,0,E);u>0?t.quad(w,M,A,S):t.quad(M,w,S,A)}for(let g=Math.ceil((c-9)/27)*27+9;g<d-1;g+=27){if(g<c||!h(u,g))continue;let y=u*(p-.44),x=u*(p-.05);n(g,g+.75,Math.min(y,x),Math.max(y,x),.037,Gt.paint,zt.iron2);for(let b=0;b<4;b++)n(g+.08+b*.17,g+.16+b*.17,Math.min(y,x)+.05,Math.max(y,x)-.05,.039,Gt.paint,zt.iron)}}let f=l.st.filter(u=>u.k==="lane");if(f.length)for(let u=Math.ceil((c-17)/43)*43+17,v=Math.round(u/43);u<d-1;u+=43,v++){if(u<c)continue;let m=f[v%f.length],g=(m.u0+m.u1)/2+(v%2?.45:-.45);o(u,g,.38,zt.iron2,.037),o(u,g,.3,zt.iron,.039)}}}after(t,e,n,i,r,a){let o=this.W,l=h=>h>=r&&h<a,c=(h,f,u,v,m,g)=>{let y=[h,f,u,v].map(x=>e(x[0],x[1],x[2],m,g));t.quad(y[0],y[1],y[2],y[3]),t.quad(y[3],y[2],y[1],y[0])},d=le("#d3a488"),p=le("#ecd9b4");for(let h of o.raised||[]){if(!l((h.s0+h.s1)/2))continue;let f=o.blockAt((h.s0+h.s1)/2).rw/2;n(h.s0,h.s1,-f,f,de-.004,Gt.pave,d);for(let[u,v]of[[h.s0-1.1,h.s0],[h.s1+1.1,h.s1]])for(let g=0;g<6;g++){let y=-f+2*f*g/6,x=-f+2*f*(g+1)/6;c([u,y,.03],[u,x,.03],[v,x,de-.004],[v,y,de-.004],Gt.paint,g%2?zt.white:d)}}for(let h of o.bulbs||[]){if(!l((h.s0+h.s1)/2))continue;let f=h.u1>h.u0?1:-1;n(h.s0,h.s1,Math.min(h.u0,h.u1),Math.max(h.u0,h.u1),de-.004,Gt.side,p),i(h.s0,h.s1,h.u0,f);for(let u of[h.s0,h.s1])c([u,h.u0,0],[u,h.u1,0],[u,h.u1,de],[u,h.u0,de],Gt.paint,zt.curb)}for(let h of o.flat||[]){if(!l((h.c0+h.c1)/2))continue;let f=(h.c0+h.c1)/2,u=o.blockAt(f).rw/2,v=h.side,m=y=>o.at(v>0?o.oR:o.oL,y),g=Math.max(2,Math.ceil((h.c1-h.c0)/2));n(h.c0,h.c1,...v>0?[y=>u+.75,y=>m(y)+.4]:[y=>-m(y)-.4,y=>-u-.75],de+.014,Gt.pave,p);for(let y=0;y<g;y++){let x=h.c0+(h.c1-h.c0)*y/g,b=h.c0+(h.c1-h.c0)*(y+1)/g;c([x,v*(u-.05),.03],[b,v*(u-.05),.03],[b,v*(u+.78),de+.02],[x,v*(u+.78),de+.02],Gt.paint,y%2?zt.white:d),c([x,v*(m(x)+.35),de+.014],[b,v*(m(b)+.35),de+.014],[b,v*(m(b)+1.7),.01],[x,v*(m(x)+1.7),.01],Gt.paint,y%2?zt.white:d)}}}sails(t,e,n){let i=this.W;if(!i.sails)return;let r=new vn({color:3}),a=["#f4e7c8","#e6c08a","#efd3a6"].map(le),o=this.src.walls(i);for(let d of i.sails)for(let p=Math.ceil(Math.max(d.s0,e)/4.6)*4.6,h=0;p<Math.min(d.s1,n)-4;p+=4.6,h++){let f=Math.round(p+1.8),u=-Math.min(13,o[-1][f]||13),v=Math.min(13,o[1][f]||13),m=a[Math.round(p/4.6)%3],g=7,y=null;for(let x=0;x<=g;x++){let b=x/g,C=u+(v-u)*b,E=5.5-.85*(1-(2*b-1)**2)+.18*Math.sin(h*2.1),_=this.at(p,C,E),M=this.at(p+3.5,C,E+.12),w=r.vert(..._,0,1,0,{color:m}),S=r.vert(...M,0,1,0,{color:m});y&&r.quad(y[0],y[1],S,w),y=[w,S]}}if(r.empty)return;let l=new nn({vertexColors:!0,side:ze,transparent:!0,opacity:.94}),c=new Te(r.geometry(),l);c.castShadow=!0,c.userData.mat=!0,t.add(c)}decals(t,e,n){let i=this.W,r=new vn({uv:2}),a=(l,c,d,p,h,f,u)=>{let v=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([m,g])=>{let y=this.at(l+m*h/2,c+g*p/2,d),x=u?-1:1;return r.vert(y[0],y[1],y[2],0,1,0,{uv:[.5+m*x*.49,(f+.5-g*x*.49)/4]})});r.quad(v[0],v[1],v[2],v[3])};for(let l of i.blocks){let c=Math.max(l.s0,e),d=Math.min(l.s1,n),p=(f,u,v)=>{for(let m=Math.ceil((c-u)/f)*f+u;m<d;m+=f)i.zebra.some(g=>Math.abs(g.s-m)<5)||v(m)},h=(f,u,v,m,g,y)=>p(26,9,x=>{g&&this.src.inCut(i,g,x,1)||(v?(a(x,f+u/4,m,1,1.7,0,!1),a(x+6,f-u/4,m,1,1.7,0,!0)):(a(x,f,m,1.05,1.8,0,y<0),y!==0&&a(x+(y<0?-2.6:2.6),f,m,.7,2.2,2,y<0)))});if(l.pedBike&&h(0,l.pedBike.w,l.pedBike.two,de+.03),!!l.car){for(let f of[1,-1])l.bk[f]&&h(f*(l.rw/2+.35+l.bk[f].w/2),l.bk[f].w,l.bk[f].two,de+.03,f,l.bk[f].nodir?0:f);for(let f of l.st){let u=(f.u0+f.u1)/2;f.k==="bike"&&h(u,f.u1-f.u0,f.two,.045,0,f.nodir?0:f.side),f.k==="median"&&f.bike&&h(u-(f.u1-f.u0)*.22,2.4,!0,de+.035),f.k==="lane"&&f.bus&&p(14,4,v=>a(v,u,.045,1.5,2.6,1,f.dir<0)),f.k==="lane"&&!f.nodir&&p(30,f.bus?11:24,v=>a(v,u,.047,1.1,3.4,2,f.dir<0))}}}for(let l of i.marks||[])l.s>=e&&l.s<n&&a(l.s,l.u,l.y||.047,l.w,l.l,l.c,l.back);if(r.empty)return;let o=new Te(r.geometry(),this.mats.decal);o.receiveShadow=!1,o.renderOrder=1,t.add(o)}buildings(t,e,n,i){let r=this.W,a=new vn({color:3,aUv:2,aB:4}),o=new vn({color:3}),l=[],c=[],d=[],p=e.shops,h=(u,v,m,g,y,x,b,C,E,_,M=0,w=0)=>{let S=u[0]+y[0]*w,A=u[1]+y[1]*w,P=v[0]+y[0]*w,I=v[1]+y[1]*w,D=Math.hypot(P-S,I-A),O=(J,j)=>({color:x,aUv:[J,j],aB:[b,C,E,_]}),B=(J,j,ut)=>a.vert(J[0]-this.ox,j,this.oy-J[1],y[0],0,-y[1],O(ut,j-m+(m>1?m:0))),z=B([S,A],m,M),W=B([P,I],m,M+D),V=B([P,I],g,M+D),U=B([S,A],g,M);a.quad(z,W,V,U)};for(let u of e.bld){let v=[];for(let B=0;B<u.xy.length;B+=2)v.push([u.xy[B],u.xy[B+1]]);if(v.length>3&&Math.hypot(v[0][0]-v[v.length-1][0],v[0][1]-v[v.length-1][1])<.05&&v.pop(),v.length<3)continue;let m=0;for(let B=0;B<v.length;B++){let z=v[B],W=v[(B+1)%v.length];m+=z[0]*W[1]-W[0]*z[1]}if(m<0&&(v.reverse(),m=-m),m/=2,m<6)continue;let g=u.fl,y=Ne(u.i,1),x=g*_h+(g>1?.95:.35),b=g>=13,C=b?2:g>=6?y<.75?1:0:y<.3?1:0,E=b?Zd[Math.floor(Ne(u.i,2)*Zd.length)]:Yd[Math.floor(Ne(u.i,2)*Yd.length)],_=!b&&g>=3&&g<=9&&Ne(u.i,3)<.42?10:0,M=this.shopWalls(v,p),w=v.length,S=!u.over,A=u.over?5.4:0;if(u.over&&x<7)continue;for(let B=0;B<w;B++){let z=v[B],W=v[(B+1)%w],V=W[0]-z[0],U=W[1]-z[1],J=Math.hypot(V,U);if(J<.15)continue;let j=U/J,ut=-V/J,q=(z[0]+W[0])/2,K=(z[1]+W[1])/2,G=r.proj(q,K,60),Q=!1;if(G){let It=r.pos(G[0],0),ft=G[1]>=0?1:-1,Ft=-ft*(j*It[3]-ut*It[2]),kt=ft>0?r.at(r.dr,Math.max(0,Math.min(r.len,G[0]))):r.at(r.dl,Math.max(0,Math.min(r.len,G[0])));Q=Ft>.6&&Math.abs(G[1])<kt+5}let rt=Q?C+_:b?2:Ne(u.i,10+B)<.55?4:0;if(h(z,W,A,x,[j,ut],E,J,x,u.over?C:rt,y+B*.13),Q&&J>=3.2&&S&&this.fronts.push({a:z,dx:V/J,dy:U/J,nx:j,ny:ut,len:J}),!Q||J<3||u.over)continue;let mt=[];for(let It of M)It.k===B&&mt.push([It.t,It.g]);if(mt.length){mt.sort((ft,Ft)=>ft[0]-Ft[0]);let It=[];for(let[ft,Ft]of mt){let kt=Math.max(0,ft-3.4),et=Math.min(J,ft+3.4),at=It[It.length-1];at&&kt<at[1]+1?at[1]=Math.max(at[1],et):It.push([kt,et,Ft])}for(let[ft,Ft,kt]of It){if(Ft-ft<2)continue;let et=[z[0]+V/J*ft,z[1]+U/J*ft],at=[z[0]+V/J*Ft,z[1]+U/J*Ft];h(et,at,0,Math.min(3.4,x-.1),[j,ut],E,Ft-ft,3.4,3,y+ft,0,.09);let dt=Math.max(1,Math.round((Ft-ft)/5));for(let Mt=0;Mt<dt;Mt++){if(Ne(u.i,50+Mt+B*7)<.3)continue;let gt=(Ft-ft)/dt,Wt=ft+gt*(Mt+.5);d.push([z[0]+V/J*Wt+j*.1,z[1]+U/J*Wt+ut*.1,2.62,Math.atan2(ut,j),gt*.9,1.15+Ne(u.i,60+Mt)*.5,Jd[Math.floor(Ne(u.i,70+Mt+B)*Jd.length)]])}}if(x<3.4)continue}if(C<2&&g>=2&&J>5){let It=Math.max(1,Math.floor(J/3.3)),ft=J/It,Ft=Math.floor(Ne(u.i,20+B)*3),kt=C===1;for(let et=1;et<g;et++)for(let at=0;at<It;at++){if(kt?(at+Ft)%3===2:(at+Ft)%3!==1)continue;let dt=(at+.5)*ft,Mt=kt?1.5:1.25,gt=z[0]+V/J*dt,Wt=z[1]+U/J*dt,Dt=Math.atan2(ut,j),jt=kt?ft*1:ft*.92;l.push([gt+j*Mt/2,Wt+ut*Mt/2,et*_h-.08,Dt,Mt,.16,jt,E]),c.push([gt+j*(Mt-.05),Wt+ut*(Mt-.05),et*_h+.08,Dt,.09,Ne(u.i,30)<.5?.92:.5,jt,E])}}}let P,I=v.map(B=>new lt(B[0],B[1]));try{P=gn.triangulateShape(I,[])}catch{continue}let D=E.map(B=>B*.92),O=v.map(B=>o.vert(B[0]-this.ox,x-(g>1?.75:0),this.oy-B[1],0,1,0,{color:D}));for(let[B,z,W]of P)o.tri(O[B],O[z],O[W]);if(u.over){let B=v.map(z=>o.vert(z[0]-this.ox,A,this.oy-z[1],0,-1,0,{color:E.map(W=>W*.8)}));for(let[z,W,V]of P)o.tri(B[V],B[W],B[z])}}if(!a.empty){let u=new Te(a.geometry(),this.mats.facade);u.castShadow=u.receiveShadow=!0,t.add(u)}if(!o.empty){let u=new Te(o.geometry(),this.flat);u.castShadow=u.receiveShadow=!0,t.add(u)}let f=(u,v,m)=>this.inst(t,u,this.flat,v,m);f(this.geo.unit,l.concat(c),(u,v,m)=>{v.compose(new N(u[0]-this.ox,u[2],this.oy-u[1]),new Se().setFromAxisAngle(new N(0,1,0),u[3]),new N(u[4],u[5],u[6])),m.setRGB(...u[7].map(g=>Math.min(1,g*1.03)))}),f(this.geo.awn,d,(u,v,m)=>{v.compose(new N(u[0]-this.ox,u[2],this.oy-u[1]),new Se().setFromAxisAngle(new N(0,1,0),u[3]),new N(u[5],1,u[4])),m.copy(u[6])})}shopWalls(t,e){let n=[],i=t.length,r=1e9,a=1e9,o=-1e9,l=-1e9;for(let c of t)r=Math.min(r,c[0]),o=Math.max(o,c[0]),a=Math.min(a,c[1]),l=Math.max(l,c[1]);for(let c of e){if(c.x<r-4||c.x>o+4||c.y<a-4||c.y>l+4)continue;let d=12,p=-1,h=0;for(let f=0;f<i;f++){let u=t[f],v=t[(f+1)%i],m=v[0]-u[0],g=v[1]-u[1],y=Math.hypot(m,g);if(y<2.5)continue;let x=Math.max(0,Math.min(y,((c.x-u[0])*m+(c.y-u[1])*g)/y)),b=Math.hypot(u[0]+m/y*x-c.x,u[1]+g/y*x-c.y);b<d&&(d=b,p=f,h=x)}p>=0&&n.push({k:p,t:h,g:c.g})}return n}inst(t,e,n,i,r,a=!0){if(!i.length)return null;let o=new Li(e,n,i.length),l=new re,c=new Pt;return o.userData.keep=!0,i.forEach((d,p)=>{c.set(1,1,1),r(d,l,c,p),o.setMatrixAt(p,l),o.setColorAt(p,c)}),o.castShadow=a,o.receiveShadow=!0,o.computeBoundingSphere(),t.add(o),o}edges_(t,e){let n=[],i=[],r=[.74,.71,.62],a=[.33,.34,.35],o=(l,c,d,p,h,f)=>{let u=l[2]-l[0],v=l[3]-l[1],m=Math.hypot(u,v);m>.1&&f.push([(l[0]+l[2])/2,(l[1]+l[3])/2,c,Math.atan2(v,u),m+p*.5,d,p,h])};for(let l of e.fence)o(l,.2,.55,.18,r,n);for(let l of e.rail){o(l,1.05,.07,.08,a,n),o(l,.62,.04,.04,a,n);let c=Math.hypot(l[2]-l[0],l[3]-l[1]);for(let d=0;d<c;d+=1.5)i.push([l[0]+(l[2]-l[0])*d/c,l[1]+(l[3]-l[1])*d/c,.45,0,.06,1.2,.06,a])}this.inst(t,this.geo.unit,this.flat,n.concat(i),(l,c,d)=>{c.compose(new N(l[0]-this.ox,l[2],this.oy-l[1]),new Se().setFromAxisAngle(new N(0,1,0),l[3]),new N(l[4],l[5],l[6])),d.setRGB(...l[7])},!1)}shopSigns(t,e,n,i){let r=this.W,a=this.fronts.splice(0),o=[];for(let y of e.signs){let x=9,b=null;for(let _ of a){let M=Math.max(1.6,Math.min(_.len-1.6,(y.x-_.a[0])*_.dx+(y.y-_.a[1])*_.dy));if(_.len<3.2)continue;let w=Math.hypot(_.a[0]+_.dx*M-y.x,_.a[1]+_.dy*M-y.y);w<x&&(x=w,b=[_,M])}if(!b)continue;let[C,E]=b;if(!o.some(_=>_.f===C&&Math.abs(_.t-E)<3.6)&&(o.push({f:C,t:E,n:y.n}),o.length>=96))break}if(!o.length)return;let l=256,c=48,d=4,p=Math.ceil(o.length/d),h=document.createElement("canvas"),f=h.getContext("2d");h.width=l*d,h.height=c*p;let u=getComputedStyle(document.body).getPropertyValue("--sans")||"sans-serif",v=new vn({uv:2});o.forEach((y,x)=>{let b=x%d*l,C=Math.floor(x/d)*c;f.font="600 28px "+u,f.textAlign="center",f.textBaseline="middle",f.direction=/[א-ת]/.test(y.n)?"rtl":"ltr";let E=Math.min(l-16,f.measureText(y.n).width+24);f.fillStyle="#2f2d2a",f.fillRect(b+(l-E)/2,C+4,E,c-8),f.fillStyle="#f6f3ea",f.fillText(y.n,b+l/2,C+c/2+2,l-30);let _=y.f,M=3.2,w=M*c/l,S=_.a[0]+_.dx*y.t+_.nx*.16,A=_.a[1]+_.dy*y.t+_.ny*.16,P=[[-1,0],[1,0],[1,1],[-1,1]].map(([I,D])=>v.vert(S+_.dx*I*M/2-this.ox,2.88+D*w,this.oy-(A+_.dy*I*M/2),_.nx,0,-_.ny,{uv:[(b+(I+1)/2*l)/h.width,1-(C+(1-D)*c)/h.height]}));v.quad(P[0],P[1],P[2],P[3])});let m=new Cn(h);m.colorSpace=Ue,m.anisotropy=4;let g=new Te(v.geometry(),new nn({map:m,transparent:!0,side:ze}));g.userData.tex=!0,t.add(g)}trees_(t,e){this.inst(t,this.geo.palm,this.flat,e.palms,(i,r)=>{let a=Ne(i.id,8),o=.82+a*.36;r.compose(new N(...this.at(i.s,i.u,this.ground(i.s,i.u)-.02)),new Se().setFromAxisAngle(new N(0,1,0),a*6.283),new N(o,o,o))}),e.trees=e.trees.filter(i=>!e.palms.some(r=>Math.abs(r.s-i.s)<2.2&&Math.abs(r.u-i.u)<2.2));let n=[[],[],[]];for(let i of e.trees)this.T.hid.has(i.id)||n[i.id%3].push(this.T.moved.has(i.id)?{...i,u:this.T.moved.get(i.id)}:i);n.forEach((i,r)=>this.inst(t,this.geo.trees[r],this.mats.leaf,i,(a,o,l)=>{let c=this.at(a.s,a.u,this.ground(a.s,a.u)-.02),d=Ne(a.id,1),p=Math.min(13,3.4+a.d*.78)*(.92+d*.16);o.compose(new N(...c),new Se().setFromAxisAngle(new N(0,1,0),d*6.283),new N(a.d*1.02,p,a.d*1.02));let h=.88+Ne(a.id,2)*.24;l.setRGB(h,h,h*.96)}))}furniture(t,e,n,i){let r=this.W,a=this.flat,o=new N,l=new N(1,1,1),c=new N(0,1,0),d=m=>new Se().setFromAxisAngle(c,m),p=(m,g)=>this.inst(t,m,a,g,(y,x)=>x.compose(new N(...this.at(y.s,y.u,y.y==null?this.ground(y.s,y.u):y.y)),d(this.yaw(y.s)+y.a),l)),h=this.T,f=m=>m.s>=n&&m.s<i;p(this.geo.signal,h.sig.filter(f)),p(this.geo.shelter,h.shelters.filter(f)),p(this.geo.cafe,h.cafes.filter(f)),p(this.geo.pole,h.poles.filter(f)),p(this.geo.lamp,h.lamps.filter(f)),p(this.geo.bench,h.benches.filter(f));for(let m of new Set((r.more||[]).map(g=>g.k)))this.geo[m]&&m!=="cafe"?p(this.geo[m],r.more.filter(g=>g.k===m&&f(g))):m==="cafe"&&p(this.geo.cafe,r.more.filter(g=>g.k===m&&f(g)));for(let m of r.plates||[])f(m)&&this.sign(t,m.t,this.at(m.s,m.u,m.y||2.62),this.yaw(m.s)+(m.a||0),m.st);for(let m of r.stops.filter(f))this.src.inCut(r,m.side,m.s,3)||this.label(t,m.name,"stop",this.at(m.s,m.side*(Je(r.blockAt(m.s),m.side)+.9),3.15));for(let m of h.poles)m.name&&f(m)&&this.sign(t,m.name,this.at(m.s,m.u,2.62),this.yaw(m.s));for(let m of r.names.filter(f)){let g=m.side>0?r.at(r.dr,m.s):r.at(r.dl,m.s);this.label(t,m.name,"place",this.at(m.s,m.side*Math.min(g-.5,Math.abs(m.u)),6.4))}let u=(m,g,y)=>{g.compose(new N(...this.at(m.s,m.u,.02)),d(this.yaw(m.s)+m.a),l),y.set(Zr[Math.floor(Ne(m.id,6)*Zr.length)])},v=h.parked.filter(f);this.inst(t,this.geo.car.paint,this.mats.paint,v,u),this.inst(t,this.geo.car.rest,a,v,(m,g)=>u(m,g,new Pt))}sign(t,e,n,i,r){let a=r===30?wx(e):$d(e,r==="red"?{bg:"#ffffff",fg:"#121212",border:"#c5382c"}:{bg:"#1f4fa8",fg:"#ffffff",border:"#ffffff"}),o=r===30?.62:r==="red"?.42:.36,l=o*a.ar,c=new nn({map:a.tex,side:Vn}),d=a.round?new Di(o/2,28):new mi(l,o);for(let[p,h]of[[-Math.PI/2,.03],[Math.PI/2,-.03]]){let f=new Te(d,c);f.position.set(n[0],n[1],n[2]),f.rotation.y=i+p,f.translateZ(Math.abs(h)),f.userData.tex=!0,t.add(f)}}label(t,e,n,i){let r=$d(e,n==="stop"?{bg:"#ffffff",fg:"#1f4fa8",border:"#1f4fa8"}:{bg:"#ffffff",fg:"#121212",border:"#121212"}),a=new ar(new xs({map:r.tex,depthWrite:!1,transparent:!0,fog:!1})),o=n==="stop"?.42:.85;a.scale.set(o*r.ar,o,1),a.position.set(...i),a.userData.label=n,a.userData.h=o,a.userData.ar=r.ar,t.add(a)}},Zr=["#f4f3ef","#f4f3ef","#eceae4","#cfd0cf","#b9bbbc","#8d9094","#55585c","#33363a","#7a2f2b","#35506e","#e6e1d4"];function wx(s){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=t.height=192,e.fillStyle="#c5382c",e.beginPath(),e.arc(96,96,95,0,7),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(96,96,72,0,7),e.fill(),e.fillStyle="#121212",e.font="800 86px "+(getComputedStyle(document.body).getPropertyValue("--sans")||"sans-serif"),e.textAlign="center",e.textBaseline="middle",e.fillText(s,96,102);let n=new Cn(t);return n.colorSpace=Ue,n.anisotropy=4,{tex:n,ar:1,round:!0}}function $d(s,t){let e=document.createElement("canvas"),n=e.getContext("2d"),i=60,r=getComputedStyle(document.body).getPropertyValue("--sans")||"sans-serif";n.font="700 "+i+"px "+r;let a=Math.ceil(n.measureText(s).width)+52,o=96;e.width=a,e.height=o,n.fillStyle=t.bg,n.fillRect(0,0,a,o),n.strokeStyle=t.border,n.lineWidth=5,n.strokeRect(6,6,a-12,o-12),n.fillStyle=t.fg,n.font="700 "+i+"px "+r,n.textAlign="center",n.textBaseline="middle",n.direction="rtl",n.fillText(s,a/2,o/2+4);let l=new Cn(e);return l.colorSpace=Ue,l.anisotropy=4,{tex:l,ar:a/o}}var pl=["#c8553d","#f2efe6","#3d5a6c","#7f9b6e","#e0b04c","#2f3136","#a7b8c4","#8a5a6b","#d9d2c3","#5c6f8c"],Kd=["#2f3540","#5b6470","#8a7f6c","#3b3a38","#c9bfa9","#4d5b78"],Qd=["#ffffff","#f0dccb","#cdb39c","#a98c76"],Jr=class{constructor(t,e,n,i,r){Object.assign(this,{w:t,W:t.W,C:e,T:n,scene:r});let a=t.flat,o=t.geo.car,l=ih(),c=(d,p,h,f=!0)=>{let u=new Li(d,p,h);return u.count=0,u.frustumCulled=!1,u.castShadow=f,u.receiveShadow=!1,u.setColorAt(0,new Pt(1,1,1)),r.add(u),u};this.m={paint:c(o.paint,i.paint,90),rest:c(o.rest,a,90),bus:c(eh(),a,12),tram:c(nh("#c0392f"),a,4),leg:c(l.leg,a,180),arm:c(l.arm,a,180),torso:c(l.torso,a,90),head:c(l.head,a,90),head2:c(l.head2,a,90),bike:c(fl(),a,16),rider:c(sh(),a,16),lamp:c(new Di(.1,14),new vs({color:"#ffffff",side:ze}),40,!1)}}dispose(){for(let t in this.m)this.scene.remove(this.m[t]),this.m[t].dispose(),this.m[t].geometry.dispose()}draw(t){let e=this.w,n=this.C,i=this.m,r=new re,a=new re,o=new re,l=new Se,c=new N(0,1,0),d=new N,p=new N(1,1,1),h=new Pt,f=new sn,u=(_,M,w,S,A=1)=>{let P=e.at(_,M,w);return l.setFromAxisAngle(c,e.yaw(_)+S),a.compose(d.set(P[0],P[1],P[2]),l,new N(A,A,A))},v=0,m=0;for(let _ of n.cars)u(_.s,_.u||0,.02,(_.dir<0?Math.PI:0)-(_.turn?_.turn.sd*_.dir*_.turn.a:0)),_.bus?m<12&&i.bus.setMatrixAt(m++,a):v<90&&(i.paint.setMatrixAt(v,a),i.rest.setMatrixAt(v,a),i.paint.setColorAt(v,h.set(Zr[_.id%Zr.length])),v++);i.paint.count=i.rest.count=v,i.bus.count=m,i.paint.instanceColor&&(i.paint.instanceColor.needsUpdate=!0);let g=0;for(let _ of n.trams)_.u==null||g>3||(u(_.s,_.u,.05,_.dir<0?Math.PI:0),i.tram.setMatrixAt(g++,a));i.tram.count=g;let y=0,x=0,b=0,C=0;for(let _ of n.bikes){if(y>=16)break;u(_.s,_.u,e.ground(_.s,_.u),_.dir<0?Math.PI:0),i.bike.setMatrixAt(y,a),i.rider.setMatrixAt(y,a),i.rider.setColorAt(y,h.set(pl[_.c])),y++}i.bike.count=i.rider.count=y,i.rider.instanceColor.needsUpdate=!0;for(let _ of n.people){if(x>=90)break;if(Math.abs(_.s-t.s)<.55&&Math.abs(_.u-t.u)<.55)continue;let M=_.x?-_.x.d*Math.PI/2:_.dir<0?Math.PI:0;_.yaw=_.yaw==null?M:_.yaw+Math.atan2(Math.sin(M-_.yaw),Math.cos(M-_.yaw))*.16;let w=Math.min(1,(_.w||0)/.8),S=n.t*_.v0*4.4+_.ph;u(_.s,_.u,e.ground(_.s,_.u)+.012*Math.abs(Math.sin(S))*w,_.yaw,_.h);let A=Math.sin(S)*.48*w,P=(I,D,O,B,z,W,V)=>{o.compose(d.set(O,B,z),l.setFromEuler(f.set(0,0,W)),p),r.multiplyMatrices(a,o),I.setMatrixAt(D,r),I.setColorAt(D,h.set(V))};P(i.leg,2*x,0,.88,.072,A,Kd[_.p]),P(i.leg,2*x+1,0,.88,-.072,-A,Kd[_.p]),P(i.arm,2*x,0,1.375,.205,-A*.75,pl[_.c]),P(i.arm,2*x+1,0,1.375,-.205,A*.75,pl[_.c]),P(i.torso,x,0,.86,0,-.03,pl[_.c]),_.c%2?P(i.head2,C++,0,1.465,0,0,Qd[_.p%4]):P(i.head,b++,0,1.465,0,0,Qd[_.p%4]),x++}i.leg.count=i.arm.count=2*x,i.torso.count=x,i.head.count=b,i.head2.count=C;for(let _ of["leg","arm","torso","head","head2"])i[_].instanceColor.needsUpdate=!0;let E=0;for(let _ of this.T.sig){if(Math.abs(_.s-t.s)>260||E>38)continue;let M=n.red(_.z),w=e.at(_.s,_.u,e.ground(_.s,_.u)+(M?3.4:2.8)),S=e.yaw(_.s)+_.a;l.setFromAxisAngle(c,S+Math.PI/2),r.compose(d.set(w[0]+Math.cos(S)*.235,w[1],w[2]-Math.sin(S)*.235),l,p),i.lamp.setMatrixAt(E,r),i.lamp.setColorAt(E,h.set(M?"#ff4a3a":"#4be07a")),E++}i.lamp.count=E,i.lamp.instanceColor&&(i.lamp.instanceColor.needsUpdate=!0);for(let _ in i)i[_].instanceMatrix.needsUpdate=!0}};function jd(s,t,e,n,i){let r=Math.max(2,Math.floor(s.len)+1),a=new Array(r),o=1e9,l=-1e9;for(let w=0;w<r;w++){let S=a[w]=n(w);o=Math.min(o,S.LO,S.lo),l=Math.max(l,S.HI,S.hi)}let c=Math.floor(o/.16),d=Math.ceil(l/.16)-c+1,p=w=>(w+c)*.16,h=1e12,f=new Float64Array(d),u=new Float64Array(d),v=new Float64Array(d),m=new Int16Array(r*d),g=i.r,y=i.soft,x=i.max||4,b=new Array(r);for(let w=0;w<r;w++){let S=b[w]=[];for(let A=Math.max(0,w-1);A<=Math.min(r-1,w+1);A++)for(let P of e[A]||[])S.push([P[0]-g,P[1]+g])}let C=w=>t.near(w).filter(S=>(!i.skip||!i.skip(S))&&Math.abs(w-S.s)<S.hs+.5+g+y);for(let w=0;w<r;w++){let S=a[w],A=C(w),P=b[w];for(let I=0;I<d;I++){let D=p(I);if(D<S.LO-.08||D>S.HI+.08){f[I]=h;continue}let O=.6*(D-S.want)*(D-S.want);D<S.lo?O+=S.off*(.25+S.lo-D):D>S.hi&&(O+=S.off*(.25+D-S.hi));for(let B of P)D>B[0]&&D<B[1]&&(O+=4e3+900*Math.min(D-B[0],B[1]-D));for(let B of A){let z=Math.max(0,Math.abs(w-B.s)-B.hs-.5),W=Math.max(0,Math.abs(D-B.u)-B.hu),V=Math.hypot(z,W);if(V<g)O+=500*(1+g-V);else if(V<g+y){let U=1-(V-g)/y;O+=5*U*U}}f[I]=O}if(!w)v.set(f);else for(let I=0;I<d;I++){if(f[I]>=h){v[I]=h;continue}let D=h,O=I;for(let B=Math.max(0,I-x);B<=Math.min(d-1,I+x);B++){if(u[B]>=h)continue;let z=u[B]+i.turn*(I-B)*(I-B);z<D&&(D=z,O=B)}if(D>=h){for(let B=0;B<d;B++)if(u[B]<h){let z=u[B]+i.turn*(I-B)*(I-B)*3;z<D&&(D=z,O=B)}}v[I]=D+f[I],m[w*d+I]=O}u.set(v)}let E=new Float32Array(r);{let w=0;for(let S=1;S<d;S++)u[S]<u[w]&&(w=S);for(let S=r-1;S>=0;S--)E[S]=p(w),w=m[S*d+w]}let _=Float32Array.from(E),M=w=>{let S=a[w],A=Math.max(S.LO,Math.min(S.HI,_[w]));for(let P of C(w)){let I=Math.max(0,Math.abs(w-P.s)-P.hs-.5);if(I>=g)continue;let D=P.hu+Math.sqrt(g*g-I*I),O=E[w]>=P.u?1:-1;O*(A-P.u)<D&&(A=P.u+O*D)}for(let P of b[w])A>P[0]&&A<P[1]&&(A=E[w]<=P[0]?P[0]:E[w]>=P[1]?P[1]:A-P[0]<P[1]-A?P[0]:P[1]);_[w]=Math.max(S.LO,Math.min(S.HI,A))};for(let w=0;w<(i.ease||26);w++)for(let S=1;S<r-1;S++)_[S]+=.55*((_[S-1]+_[S+1])/2-_[S]),M(S);return _}var Yn=(s,t)=>{let e=Math.max(0,Math.min(s.length-1,t)),n=Math.min(s.length-2,Math.floor(e)),i=e-n;return s[n]+(s[n+1]-s[n])*i};var ml=.3,Ns=.38,Si=(s,t,e)=>Math.max(t,Math.min(e,s)),Us=class{constructor(t,e,n){Object.assign(this,{W:t,T:e,src:n,wall:n.walls(t),built:n.solid(t),n:Math.max(2,Math.floor(t.len)+1),mem:new Map})}once(t,e){let n=this.mem.get(t);return n||this.mem.set(t,n=e()),n}strip(t,e){e=Si(e,0,this.n-1);let n=this.W,i=n.blockAt(e),r=this.wall[t][e],a=n.at(t>0?n.oR:n.oL,e);if(!i.car)return{a:.3,b:Math.max(1.4,Math.min(r,a)),A:-1.5,B:Math.min(r,a+5)};let o=Je(i,t);return{a:o,b:Math.min(r,Math.max(a,o+1.2)),A:Math.min(i.rw/2-1.6,r-1.6),B:Math.min(r,a+5)}}room(t,e,n){let i=-1e3,r=1e3,a=Si(Math.round(t),0,this.n-1);for(let o=Math.max(0,a-1);o<=Math.min(this.n-1,a+1);o++)for(let l of this.built[o]||[])(l[0]+l[1])/2>e?r=Math.min(r,l[0]-n):i=Math.max(i,l[1]+n);return[Math.min(i,e),Math.max(r,e)]}limits(t,e,n){let i=this.strip(t,e);return t>0?{lo:i.a+n,hi:i.b-n,LO:i.A+n,HI:i.B-n}:{lo:-i.b+n,hi:-i.a-n,LO:-i.B+n,HI:-i.A-n}}run(t,e,n,i){let r=this.n,a=new Array(r);for(let l=0;l<r;l++)a[l]=t(l);let o=[];for(let l=1;l<r;l++)Math.abs(a[l].want-a[l-1].want)>.5&&o.push(l);for(let l of o){let c=Math.max(0,l-i),d=Math.min(r-1,l+i),p=1e9,h=-1e9;for(let f of[a[l-1],a[l]])p=Math.min(p,f.LO),h=Math.max(h,f.HI);for(let f=c;f<=d;f++)a[f]={...a[f],LO:Math.min(a[f].LO,p),HI:Math.max(a[f].HI,h)}}for(let l=0;l<r;l++){let c=a[l];c.HI<c.LO&&(c.LO=c.HI=(c.LO+c.HI)/2),c.hi<c.lo&&(c.lo=c.hi=(c.lo+c.hi)/2),c.lo=Si(c.lo,c.LO,c.HI),c.hi=Si(c.hi,c.LO,c.HI),c.want=Si(c.want,c.lo,c.hi),c.off==null&&(c.off=14)}for(let l=0;l<r;l++){let c=a[l],d=[];for(let u=Math.max(0,l-1);u<=Math.min(r-1,l+1);u++)for(let v of this.built[u]||[])d.push([v[0]-e,v[1]+e]);d.sort((u,v)=>u[0]-v[0]);let p=c.LO;for(let u of d)u[0]<p+.01&&u[1]>p&&(p=u[1]);if(p<=c.HI-.1)continue;let h=c.want<0,f=h?c.HI:c.LO;for(let u=!0;u;){u=!1;for(let v of d)f>v[0]-.16&&f<v[1]+.16&&(f=h?v[1]+.2:v[0]-.2,u=!0)}a[l]={...c,LO:Math.min(c.LO,f),HI:Math.max(c.HI,f)}}return jd(this.W,this.T,this.built,l=>a[l],{r:e,...n})}walk(t,e=0){return t=+t,this.once("w"+t+"/"+e,()=>{let n=Math.abs(t)>1;n&&(t=Math.sign(t));let i=this.W,r=e?.26:ml,a=i.walk[String(t)]||i.walk[1],o=c=>e*Si((c.hi-c.lo+2*r)*.27,.42,2.2),l=c=>{let d=i.blockAt(c),p=!t&&d.car&&d.st.find(f=>f.k==="median");if(n&&d.shut){let f=d.rw/2-.4;return{lo:t>0?.2:-f,hi:t>0?f:-.2,LO:-f,HI:f,want:t*f*.45+e*.6}}if(p){let f=(p.u0+p.u1)/2,u=p.u1-p.u0,v={lo:p.bike?f-u*.22+1.3+r:p.u0+.6+r,hi:p.u1-.5-r,LO:p.u0+r,HI:p.u1-r};return v.want=i.at(a,c)+o(v),v}let h=this.limits(t||1,c,r);return h.want=i.at(t?a:i.walk[1],c)+o(h),h};return this.run(l,r,{soft:e?.3:.6,turn:.5,max:5},7)})}ride(t){return this.once("r"+t,()=>{let e=this.W,n=new Map,i=a=>{let o=n.get(a);return o||n.set(a,o=this.src.rideAt(a,t)),o},r=a=>{let o=e.blockAt(a),l=i(o);if(l.foot){let f=this.limits(t,a,Ns);return f.want=e.at(e.walk[t],a),f}let c=l.why==="path",d=o.rw/2,p=Math.abs(l.u)<d,h={lo:l.u0,hi:l.u1,want:l.u,off:c?9:14};if(l.A!=null)h.LO=l.A,h.HI=l.B;else if(p)h.LO=Math.max(-d+.3,l.u0-(c?.9:.4)),h.HI=Math.min(d-.3,l.u1+(c?.9:.4));else{let f=l.u>0?1:-1,u=this.strip(f,a);h.LO=l.u0-1,h.HI=l.u1+1,o.car&&(f>0?(h.LO=Math.max(h.LO,d+.2),h.HI=Math.min(h.HI,u.B-Ns)):(h.HI=Math.min(h.HI,-d-.2),h.LO=Math.max(h.LO,-u.B+Ns)))}return h};return{L:this.run(r,Ns,{soft:.42,turn:1.4,max:4,ease:34},11),why:a=>i(e.blockAt(Si(a,0,e.len))).why,foot:a=>!!i(e.blockAt(Si(a,0,e.len))).foot}})}};var Fs=300,$r=90,xh=46,Ex=17,Tx=.92,Ax=1.3,tf=10,Rx=6,fn=(s,t,e)=>Math.max(t,Math.min(e,s)),yn=s=>s.bus?Ax:Tx,Os=class{constructor(t,e,n,i){Object.assign(this,{W:t,T:e,L:n,src:i,t:0,seed:1,cars:[],people:[],bikes:[],trams:[],last:null})}R(){return Ne(this.seed++,77)}phase(t){return(this.t+Math.round(t.s)%5*3)%xh}red(t){let e=this.ghost;return e&&t.s>e.a-16&&t.s<e.z+16?!1:t.sig!==!1&&t!==this.green&&this.phase(t)>xh-Ex}reset(t){this.cars.length=this.people.length=this.bikes.length=this.trams.length=0,this.me=t;for(let e=t.s-$r;e<t.s+Fs;e+=10)this.spawn(e,e+10)}lanes(t){return t.shut?[]:t.st.filter(e=>e.k==="lane")}rates(t){let e=t.M.F,n=this.lanes(t),i=n.filter(o=>!o.bus).length||1,r=!t.car||t.M.ped||t.shut||t.noCars?0:(t.few||1)*Math.min(.045,e.veh*.06/i/26e3),a=t.live||1;return{lane:r,bus:t.shut?0:Math.min(.006,t.M.bus/17e3),ppl:Math.max(t.crowd||0,Math.min(.1,a*(.008+e.act*.0021+(t.car?0:.02)+(t.M.blvd?.008:0)))),bike:Math.min(.03,(t.bikes||1)*(this.src.paths(t).length?.011:.0028))}}spawn(t,e){let n=this.W;if(e<0||t>n.len)return;let i=n.blockAt((t+e)/2),r=this.rates(i),a=this.lanes(i),o=e-t;if(i.car){a.forEach((p,h)=>{!p.bus&&this.R()<r.lane*o&&this.addCar(t+this.R()*o,p.dir,h,!1)});for(let p of[1,-1])if(this.R()<r.bus*o){let h=this.busLane(a,p);h>=0&&this.addCar(t+this.R()*o,p,h,!0)}}let l=i.shut?[1,-1,2,-2,2,-2]:i.M.blvd&&n.walk[0]?[1,-1,0,0]:[1,-1],c=r.ppl*o*2;for(;c>0;)this.R()<c&&this.addPerson(t+this.R()*o,l[Math.floor(this.R()*l.length)]),c--;this.R()<r.bike*o&&this.addBike(t+this.R()*o),i.st.find(p=>p.k==="rail")&&this.trams.length<2&&this.R()<o/420&&this.trams.push({s:t,dir:this.trams.length&&this.trams[0].dir>0?-1:1,v:8})}busLane(t,e){let n=t.findIndex(i=>i.bus&&i.dir===e);return n>=0?n:e>0?t.map(i=>i.dir).lastIndexOf(1):t.findIndex(i=>i.dir===-1)}addCar(t,e,n,i){if(this.cars.length>88)return;let r=i?12.4:4.6,a={s:t,dir:e,lane:n,bus:i,len:r,v:6,v0:(i?7.2:8.6)+this.R()*2.6,id:this.seed,u:null,wait:0},o=this.laneU(this.W.blockAt(fn(t,0,this.W.len)),a),l=this.me;this.cars.some(c=>Math.abs(c.s-t)<(c.len+r)/2+3&&Math.abs((c.u==null?this.laneU(this.W.blockAt(fn(c.s,0,this.W.len)),c):c.u)-o)<yn(c)+yn(a)+.2)||l&&Math.abs(l.s-t)<r/2+(l.ride?9:4)&&Math.abs(l.u-o)<yn(a)+1||(a.u=o,this.cars.push(a))}addPerson(t,e){if(this.people.length>86||t<0||t>this.W.len)return;let n=this.R()<.5?1:-1,i=Yn(this.L.walk(e,n),t),r=this.me;if(r&&Math.hypot(r.s-t,r.u-i)<5||this.people.some(l=>Math.abs(l.s-t)<1.1&&Math.abs(l.u-i)<.6))return;let a=1.05+this.R()*.45,o=this.R()<(this.W.blockAt(t).kids||0);this.people.push({s:t,dir:n,side:e,u:i,v:a,v0:a,ph:this.R()*6,h:(o?.7:.93)+this.R()*.12,c:Math.floor(this.R()*tf),p:Math.floor(this.R()*Rx),w:a})}addBike(t){if(this.bikes.length>13||t<0||t>this.W.len)return;let e=this.R()<.55?1:-1,n=this.L.ride(e),i=n.why(t),r=this.me;if(i==="against")return;let a=Yn(n.L,t);if(r&&Math.abs(r.s-t)<12&&Math.abs(r.u-a)<1.6||this.bikes.some(l=>Math.abs(l.s-t)<4&&Math.abs(l.u-a)<1))return;let o=4+this.R()*1.8;this.bikes.push({s:t,dir:e,u:a,v:o,v0:o,c:Math.floor(this.R()*tf)})}laneU(t,e){let n=this.lanes(t),i=n.filter(c=>c.dir===e.dir&&(e.bus||!c.bus)),r=i.length?i:n;if(!r.length)return 0;let a=n[e.lane];if(a&&a.dir===e.dir&&(e.bus||!a.bus))return(a.u0+a.u1)/2;let o=r[0],l=1e9;for(let c of r){let d=Math.abs((c.u0+c.u1)/2-(e.u==null?0:e.u));d<l&&(l=d,o=c)}return e.lane=n.indexOf(o),(o.u0+o.u1)/2}exit(t,e,n){let i="exit"+e+!!n;if(t[i]!==void 0)return t[i];let r=this.W,a=r.blocks[r.blocks.indexOf(t)+e],o=null;if(a&&!this.lanes(a).some(l=>l.dir===e&&(n||!l.bus))){let l=e>0?t.s1:t.s0;o={x:l,s:l,sd:0};let c=1e9;for(let d of[e,-e])for(let[p,h]of r.cut[d]){let f=(p+h)/2,u=Math.abs(f-l)+(d===e?0:9);u<30&&u<c&&(c=u,o.s=f,o.sd=d)}}return t[i]=o}onRoad(t,e){let n=this.W.blockAt(fn(t,0,this.W.len));return n.car&&n.st.some(i=>i.k==="lane"&&e>i.u0-.3&&e<i.u1+.3)}step(t,e){let n=this.W,i=e.s-$r,r=e.s+Fs;if(this.t+=t,this.me=e,(this.last==null||Math.abs(e.s-this.last)>60)&&(this.reset(e),this.edge=[i,r]),this.last=e.s,r>this.edge[1]+10&&(this.spawn(this.edge[1],r),this.edge[1]=r),i<this.edge[0]-10&&(this.spawn(i,this.edge[0]),this.edge[0]=i),r<this.edge[1]&&(this.edge[1]=r),i>this.edge[0]&&(this.edge[0]=i),this.acc=(this.acc||0)+t,this.acc>.5){let a=this.acc;this.acc=0;for(let[o,l]of[[Math.max(4,i),1],[Math.min(n.len-4,r),-1]]){if(Math.abs(o-e.s)<24)continue;let c=n.blockAt(o),d=this.rates(c);if(!c.car)continue;let p=this.lanes(c);if(p.forEach((h,f)=>{h.dir===l&&!h.bus&&this.R()<d.lane*9*a&&this.addCar(o,l,f,!1)}),this.R()<d.bus*7.5*a){let h=this.busLane(p,l);h>=0&&this.addCar(o,l,h,!0)}}}if(this.green=null,e.ride&&this.onRoad(e.s,e.u))for(let a of n.zebra){let o=(a.s-e.s)*e.dir;o>-4&&o<75&&(!this.green||o<(this.green.s-e.s)*e.dir)&&(this.green=a)}this.vehicles(t,e),this.walkers(t,e),this.riders(t,e);for(let a of this.trams){let o=n.blockAt(fn(a.s,0,n.len)),l=o.st.find(c=>c.k==="rail");if(!l){a.dead=1;continue}a.s+=a.v*a.dir*t,a.u=(l.u0+l.u1)/2+a.dir*1.85,(a.s<i-60||a.s>r+80||a.s<-20||a.s>n.len+20)&&(a.dead=1)}this.trams=this.trams.filter(a=>!a.dead);{let a=Math.min(n.len-1,e.s+Fs-40),o=n.blockAt(a),l=this.rates(o).ppl*(Math.min(n.len,r)-Math.max(0,i))*1.4;this.people.length<l&&this.R()<t*1.2&&this.spawn(Math.max(0,a-10),a)}}vehicles(t,e){let n=this.W,i=e.s-$r,r=e.s+Fs,a=this.bikes.slice(),o=this.people.filter(h=>h.x),l=[this.ghost,e.cross].filter(Boolean),c=this.onRoad(e.s,e.u),d=c&&e.v<.2,p=null;e.ride&&!e.foot?a.push(e):c&&o.push(e);for(let h of this.cars){if(h.turn){let S=h.turn,A=h.u*S.sd+2.2,P=D=>{let O=(S.s-D.s)*D.dir;return D.u*S.sd>A-.6&&O>-5&&O<5+D.v*2.4},I=A<S.h+3.4&&(P(e)||this.bikes.some(P)||this.people.some(D=>!D.x&&D.u*S.sd>S.h-.6&&Math.abs(D.s-S.s)<4.5));h.v+=fn((I?0:4)-h.v,-6*t,2*t),h.v=Math.max(0,h.v),S.a=Math.min(Math.PI/2,S.a+h.v/5.5*t),h.s+=h.v*Math.cos(S.a)*h.dir*t,h.u+=h.v*Math.sin(S.a)*S.sd*t,Math.abs(h.u)>S.h+24&&(h.dead=1);continue}let f=n.blockAt(fn(h.s,0,n.len));if(!f.car){h.dead=1;continue}let u=yn(h),v=this.lanes(f),m=1e9,g=h.v0,y=this.laneU(f,h);h.u==null&&(h.u=y);{let S=n.blockAt(fn(h.s+h.dir*(h.len/2+4),0,n.len));if(S!==f&&S.car&&this.lanes(S).some(A=>A.dir===h.dir&&(h.bus||!A.bus))){let A=h.lane;y=this.laneU(S,h),h.lane=A}}let x=1e9,b=-1e9;for(let S of v)x=Math.min(x,S.u0),b=Math.max(b,S.u1);{let S=f.rw/2-u-.1;y=S>0?fn(y,-S,S):0}h.to=y;let C=y;for(let S of a){let A=(S.s-h.s)*h.dir,P=S.dir===h.dir;if(A<-(h.len/2+2.2)||A>(P?24:38))continue;let I=u+.38+.75;if((S.u-h.u)*(S.u-C)<0||Math.abs(C-S.u)<u+.6&&Math.abs(h.u-S.u)>=u+.6&&Math.abs(A)<h.len/2+3){A<h.len/2+9&&(y=h.u,g=Math.min(g,Math.max(.8,P?S.v*.55:1)),Math.abs(h.u-S.u)<u+.44&&A>-h.len/2&&(m=Math.min(m,A-h.len/2-.9)));continue}if(Math.abs(C-S.u)>=I&&Math.abs(h.u-S.u)>=u+.7)continue;let D=null;for(let O of P?[.75]:[.75,.35,.15]){let B=u+.38+O;for(let z of[S.u-B,S.u+B].sort((W,V)=>Math.abs(W-h.u)-Math.abs(V-h.u)))if(z-u>=x-.12&&z+u<=b+.12&&this.band(h,z,u,S)){D=z;break}if(D!=null)break}D!=null&&(y=D,g=Math.min(g,P?S.v+5:4)),Math.abs(h.u-S.u)<u+.38+(S.v<.3?.02:.22)&&A>-h.len/2&&(m=Math.min(m,A-h.len/2-.9-(P?0:1.5)))}for(let S of this.cars){if(S===h||S.dir!==h.dir)continue;let A=(S.s-h.s)*h.dir-(S.len+h.len)/2;if(A>60||A<-(S.len+h.len))continue;let P=S.u==null?0:S.u;Math.min(Math.abs(P-h.u),Math.abs(P-y))>=u+yn(S)+.2||(A>-.6?m=Math.min(m,A):((S.s-h.s)*h.dir>0||S.s===h.s&&S.id<h.id)&&(m=Math.min(m,0)))}for(let S of n.zebra){let A=(S.s-h.s)*h.dir-h.len/2-3.6;A>-.5&&A<40&&this.red(S)&&A>h.v*h.v/9-1&&(m=Math.min(m,A+1.5))}let E=!1;for(let S of l){let A=h.s+h.dir*h.len/2,P=h.dir>0?S.a-A:A-S.z;h.dir===e.dir&&P<-.5&&(h.s-e.s)*e.dir>-h.len/2||P>(h.held?-7:-1)&&P<40&&this.meets(h,S,2.6)&&(m=Math.min(m,P+.9),E=E||h.v<1)}h.held=E;for(let S of o){let A=(S.s-h.s)*h.dir-h.len/2-2;A>-1.4&&A<40&&Math.abs(S.u-h.u)<u+(S===e?1.6:2.6)&&(m=Math.min(m,A+1.4))}if(h.bus&&!h.done){for(let S of n.stops)if(S.side===h.dir){let A=(S.s-h.s)*h.dir;A>-1&&A<34&&(m=Math.min(m,A+1.8),A<1.6&&h.v<.4&&(h.wait+=t,h.wait>6&&(h.done=S.s,h.wait=0)))}}h.done&&Math.abs(h.done-h.s)>45&&(h.done=0);let _=h.ex||this.exit(f,h.dir,h.bus);if(_&&(h.ex||(_.x-h.s)*h.dir<45)){h.ex=_;let S=(_.s-h.s)*h.dir;if(S<5.5&&_.sd){h.turn={a:0,sd:_.sd,h:f.rw/2,s:_.s};continue}if(S<1||(_.x-h.s)*h.dir<.5){h.dead=1;continue}g=Math.min(g,3.6+S*.3)}let M=Math.max(0,Math.min(g,(m-1.8)*.75));h.v=Math.max(0,h.v+fn(M-h.v,-7*t,2.2*t)),h.s+=h.v*t*h.dir;{let S=(e.s-h.s)*h.dir-h.len/2;d&&h.dir!==e.dir&&h.v<.1&&S>-h.len&&S<(h.back>1.5?4:2.4)&&Math.abs(e.u-h.u)<u+.7?(h.back=(h.back||0)+t,h.back>1.5&&(p=h)):h.back=0}let w=Math.min(2.2,(Math.abs(y-h.u)>1.2?.6:.35)*h.v+.1)*t;h.u+=fn(y-h.u,-w,w),(h.s<Math.max(-22,i-30)||h.s>Math.min(n.len+22,r+30))&&(h.dead=1)}if(p){let h=p,f=this.cars.filter(v=>v!==p&&!v.turn&&v.dir===p.dir&&(p.s-v.s)*p.dir>0&&Math.abs(v.u-p.u)<yn(v)+yn(p)).sort((v,m)=>(m.s-v.s)*p.dir),u=[p];for(let v of f){if((h.s-v.s)*p.dir-(h.len+v.len)/2>2.2)break;u.push(h=v)}u.forEach((v,m)=>{let g=u[m+1];(!g||(v.s-g.s)*v.dir-(v.len+g.len)/2>.9)&&(v.v=0,v.s-=v.dir*1.3*t)})}this.cars.some(h=>h.dead)&&(this.cars=this.cars.filter(h=>!h.dead))}meets(t,e,n=.6){return!t.turn&&Math.max(t.u,t.to==null?t.u:t.to)+yn(t)>e.u0-n&&Math.min(t.u,t.to==null?t.u:t.to)-yn(t)<e.u1+n}coming(t){return this.cars.some(e=>{if(!this.meets(e,t))return!1;let n=e.s+e.dir*e.len/2,i=e.dir>0?t.a-n:n-t.z;return!(e.dir>0?e.s-e.len/2>t.z:e.s+e.len/2<t.a)&&i<2+e.v*3.2&&!(e.v<.8&&(e.held||i>-2.6))})}band(t,e,n,i){let r=-(t.len/2+4),a=(i.s-t.s)*t.dir+t.len+10;for(let o of this.cars){if(o===t||o.u==null||Math.abs(o.u-e)>=n+yn(o)+.25)continue;let l=(o.s-t.s)*t.dir;if(o.dir===t.dir?l>r-o.len/2&&l<a:l>r&&l<a+50)return!1}return!0}walkers(t,e){let n=this.W,i=this.T,r=e.s-$r,a=e.s+Fs,o=e.ride?5+e.v*2.2:7;for(let l of this.people){let c=Math.abs(l.s-e.s);if(l.x){let y=l.x,x=l.v0*1.12;if(!e.ride||e.foot){let b=(e.u-l.u)*y.d;c<3.4&&b>-.3&&b<1.5&&(x=0)}l.u+=y.d*x*t,l.w=x,(l.u-y.to)*y.d>=0&&(l.side=y.side,l.x=null,l.hold=3);continue}let d=this.L.walk(l.side,l.dir),p=Yn(d,l.s),h=this.L.limits(Math.sign(l.side)||1,Math.round(l.s),.26);Math.abs(l.side)>1&&(h.LO=p-1.6,h.HI=p+1.6);let f=l.v0,u=p,v=.75;l.side||(h.LO=p-1.4,h.HI=p+1.4);for(let y of this.people){if(y===l||y.x||y.side!==l.side)continue;let x=(y.s-l.s)*l.dir;x>-.4&&x<1.7&&Math.abs(y.u-l.u)<.5&&(y.dir===l.dir?x>0&&(f=Math.min(f,Math.max(0,x-.55)*1.4+(y.w||0)*.6)):u+=(l.u>=y.u?1:-1)*.3)}let m=e.ride?1:.82;if(c<o&&Math.abs(p-e.u)<m+.15){if(!l.pick){let y=1e9;for(let x of[1,-1]){let b=e.u+x*m,C=i.clear(l.s,b,.26,h.LO,h.HI),E=Math.abs(C-b)*4+Math.abs(C-l.u);E<y&&(y=E,l.pick=x)}}u=e.u+l.pick*m,v=1.1,c<1.7&&Math.abs(l.u-e.u)<.62&&(e.s-l.s)*l.dir>0&&(f=0)}else l.pick=0;l.hold>0&&(l.hold-=t);let g=l.u+fn(u-l.u,-v*t,v*t);if(l.s+=f*l.dir*t,l.w=f,l.u=i.clear(l.s,g,.25,h.LO,h.HI),Math.abs(l.side)===1&&!(l.hold>0))for(let y of n.zebra){if(Math.abs(l.s-y.s)>.7||(l.hold=4,y.sig===!1||!this.red(y)||c<6))continue;let x=n.blockAt(y.s),b=-l.side*(Je(x,-l.side)+.9),C=Math.abs(b-l.u)/(l.v0*1.12),E=xh-this.phase(y);if(!(C>E-1||this.R()<.45||!this.open(l.s,l.u,b))){l.x={d:-l.side,to:b,side:-l.side,z:y};break}}(l.s<r-4||l.s>a+4||l.s<-6||l.s>n.len+6)&&(l.dead=1)}this.people.some(l=>l.dead)&&(this.people=this.people.filter(l=>!l.dead))}open(t,e,n){for(let i=Math.min(e,n);i<=Math.max(e,n);i+=.4)if(!this.T.free(t,i,.3))return!1;return!0}riders(t,e){let n=this.W,i=this.T,r=e.s-$r,a=e.s+Fs;for(let o of this.bikes){let l=this.L.ride(o.dir),c=Yn(l.L,o.s),d=l.foot(o.s)?1.7:o.v0,p=c,h=this.bikes.concat(e.ride||Math.abs(e.u-c)<1.4?[e]:[]);for(let u of h){if(u===o)continue;let v=(u.s-o.s)*o.dir,m=Math.abs(u.u-o.u);if(!(v<-2.5||v>16||Math.abs(u.u-c)>1.05&&m>1.05))if(u.dir===o.dir&&u.v>1)v>0&&v<8&&(d=Math.min(d,u.v+(v-2.6)*.5));else{let g=u.pickB?-u.pickB:o.u>=u.u?1:-1;o.pickB=g,p=u.u+g*1.05,v>0&&v<3.4&&m<.7&&(d=Math.min(d,.6))}}for(let u of this.cars){if(u.dir!==o.dir)continue;let v=(u.s-o.s)*o.dir-u.len/2-.9;v>-.6&&v<20&&Math.abs(u.u-o.u)<yn(u)+.5&&(d=Math.min(d,Math.max(0,(v-.8)*.8)))}for(let u of this.people){let v=(u.s-o.s)*o.dir;v>0&&v<9&&Math.abs(u.u-o.u)<.85&&(d=Math.min(d,Math.max(.6,(v-1.6)*.7)))}o.v+=fn(d-o.v,-5*t,1.6*t),o.v=Math.max(0,o.v),o.s+=o.v*o.dir*t;let f=o.u+fn(p-o.u,-1.3*t,1.3*t);o.u=i.clear(o.s,f,.33,c-1.1,c+1.1),(o.s<Math.max(-10,r-10)||o.s>Math.min(n.len+10,a+10))&&(o.dead=1)}this.bikes.some(o=>o.dead)&&(this.bikes=this.bikes.filter(o=>!o.dead))}ahead(t){let e=1e9,n=(i,r,a,o)=>{let l=(i-t.s)*t.dir-o;if(!(l<(o>1.5?.6-2*o:-.8)||l>45))for(let c of o>1.5?[o-.6,o/2,0,-o/2,.6-o]:[0]){let d=i-t.dir*c;if((d-t.s)*t.dir>-.5&&Math.abs(r-t.at(d))<a){e=Math.min(e,l);return}}};for(let i of this.cars)n(i.s,i.u==null?0:i.u,yn(i)+.38+(i.dir===t.dir?.12:0),i.len/2+.95);for(let i of this.bikes)n(i.s,i.u,.72,1.9);for(let i of this.people)if(i.x&&i.w>.05){let r=(i.s-t.s)*t.dir;r>0&&r<18&&Math.abs(i.u-t.u)<2.6&&(t.u-i.u)*i.x.d>-.5&&(e=Math.min(e,r-1.2))}else n(i.s,i.u,.55,1.1);return e}};var Zn=(s,t,e)=>Math.max(t,Math.min(e,s)),Kr=class{constructor(t,e,n,i,r){Object.assign(this,{W:t,T:e,L:n,C:i,s:Zn(r.s||0,3,t.len-3),u:0,v:0,w:0,dir:r.dir||1,ride:r.mode==="ride",side:r.side==null?1:r.side,rate:1,play:!1,key:0,goal:null,off:0,aside:0,pace:1,steps:0}),this.set()}get foot(){return this.ride&&this.L.ride(this.dir).foot(this.s)}get base(){return this.ride&&!this.foot?4.4:this.ride?1.6:1.35}line(){return this.ride?this.L.ride(this.dir).L:this.L.walk(this.side,0)}at(t){return Yn(this.line(),Zn(t,0,this.W.len))}why(){return this.ride?this.L.ride(this.dir).why(this.s):""}set(){this.off=this.aside=0,this.u=this.at(this.s)}step(t){let e=this.W,n=this.base,i=0,r=1;if(this.goal!=null){let d=this.goal-this.s;Math.abs(d)<.3?this.goal=null:(i=Math.sign(d),r=Zn(Math.abs(d)*1.9/n,.6,(this.ride?15:11)/n))}!i&&this.key?(i=this.key*this.dir,r=2.4):!i&&this.play&&(i=this.dir,r=this.rate),this.pace+=(Math.max(1,r)-this.pace)*Math.min(1,t*5);let a=t*this.pace,o=Math.max(1,Math.ceil(a/.09)),l=a/o,c=!1;for(let d=0;d<o;d++){let p=i?n*Math.min(1,r):0,h=this.me(i||this.dir);if(i){let C=this.C.ahead(h),E=this.C,_=E.onRoad(this.s,this.u),M=this.crossing(i);this.cross=_?M:null,!_&&M?(E.coming(M)&&(p=0,this.look=(this.look||0)+l),E.ghost=this.look>1.5?M:null):(this.look=0,E.ghost=null),(this.ride&&!this.foot||_)&&(p=Math.min(p,Math.max(0,(C-.9)*.9)))}this.w+=Zn(p-this.w,-6*l,(this.ride?2.2:3)*l),this.w=Math.max(0,this.w);let f=this.s+(i||this.last||1)*this.w*l;i&&(this.last=i),this.goal!=null&&(this.goal-this.s)*(this.goal-f)<=0&&(f=this.goal,this.goal=null,i=this.play?this.dir:0),(f<=2||f>=e.len-2)&&(f=Zn(f,2,e.len-2),this.w=0,this.play&&(this.dir>0?f>e.len-3:f<3)&&(c=!0)),this.steps+=Math.abs(f-this.s),this.s=f;let u=this.ride?Ns:ml,v=this.push(h);this.off-=Zn(this.off,-.8*l,.8*l),this.aside+=Zn(v-this.aside,-.7*l,.7*l);let m=this.at(f),g=this.ride&&this.L.ride(this.dir).why(f)==="free"?1.5:.85,y=this.L.room(f,m,u),x=this.ride||!this.side?{LO:Math.max(y[0],m-g),HI:Math.min(y[1],m+g)}:this.L.limits(this.side,Math.round(f),ml),b=m+this.off+this.aside;this.u=Math.abs(b-m)<.02?m:this.T.clear(f,b,u-.02,Math.min(x.LO,m),Math.max(x.HI,m)),this.C.step(l,this.me(i||this.dir))}return this.v=this.w*this.pace,c}crossing(t){let e=p=>Zn(this.s+t*p,0,this.W.len),n=p=>this.at(e(p)),i=-1;for(let p=0;p<=8;p++)if(this.C.onRoad(e(p),n(p))){i=p;break}if(i<0)return null;let r=!this.ride||this.foot,a=i,o=n(i),l=o;for(;a<28&&(Math.abs(n(a+2)-n(a))>.22||r&&this.C.onRoad(e(a+1),n(a+1)));){a++;let p=n(a);o=Math.min(o,p),l=Math.max(l,p)}if(!r&&l-o<1)return null;let c=e(Math.max(0,i-1)),d=e(a+1);return{a:Math.min(c,d),z:Math.max(c,d),u0:o,u1:l}}me(t){let e=this.u-this.at(this.s);return{at:n=>this.at(n)+e,cross:this.cross||null,s:this.s,u:this.u,v:this.w,dir:this.ride?this.dir:t,ride:this.ride,side:this.side,near:this.ride&&!this.foot&&this.L.ride(this.dir).why(this.s)!=="path",foot:this.foot}}push(t){if(this.ride){let i=0,r=9;for(let a of[this.C.people,this.C.bikes])for(let o of a){if(o.x)continue;let l=(o.s-this.s)*this.dir,c=this.u-o.u;if(l>-.6&&l<r&&Math.abs(c)<1.05&&!(a===this.C.bikes&&o.dir===this.dir&&o.v>3)){r=l;let d=Math.abs(c)<.12?this.dir:c>=0?1:-1;i=this.aside+d*(1.05-Math.abs(c))}}for(let a of this.C.cars){if(a.turn||a.dir===this.dir&&a.v>.5)continue;let o=(a.bus?1.3:.92)+.55,l=(a.s-this.s)*this.dir-a.len/2,c=this.u-a.u;l>-a.len&&l<r&&Math.abs(c)<o&&Math.abs(c)>.6&&(r=l,i=this.aside+Math.sign(c)*(o-Math.abs(c)))}return Zn(i,-1.4,1.4)}let e=0,n=3.2;for(let i of this.C.people){if(i.x)continue;let r=Math.abs(i.s-this.s),a=this.u-this.aside-i.u;r<n&&Math.abs(a)<.74&&(n=r,e=(a>=0?1:-1)*(.74-Math.abs(a)))}return Zn(e,-.6,.6)}};var gl=32.08*Math.PI/180,Cx=34.78,Qr=23.44*Math.PI/180,Ix=-1.8/60,Px=3,Lx=new N(.34,.8,-.48).normalize();function Dx(s){let t=(s-Px+Cx/15+Ix-12)*15*Math.PI/180,e=Math.sin(gl)*Math.sin(Qr)+Math.cos(gl)*Math.cos(Qr)*Math.cos(t),n=Math.asin(e),i=Math.atan2(-Math.sin(t)*Math.cos(Qr),Math.sin(Qr)*Math.cos(gl)-Math.cos(Qr)*Math.sin(gl)*Math.cos(t));return{v:new N(Math.cos(n)*Math.sin(i),e,-Math.cos(n)*Math.cos(i)),el:n*180/Math.PI}}var _l=[[-12,"#2c3552","#101935","#b4c5f0",.55,"#7d93c8","#5a4d40",.78],[-4,"#8d6f7c","#38476e","#c39ab0",.35,"#8a93b8","#6a5a50",.8],[1,"#efb98d","#6f86ad","#ff9d63",1.3,"#c6c6d8","#a89580",1],[9,"#f4d9b1","#87a9c8","#ffc387",2.6,"#d3dbe8","#b7a488",1.2],[26,"#eee6d4","#8bb3d1","#ffe4b8",3,"#d2e0f0","#bbab90",1.38],[50,"#eae6da","#8db6d3","#fff0d4",3,"#d4e3f2","#bcae94",1.45]].map(s=>s.map((t,e)=>typeof t=="string"?new Pt(t):t));function ef(s){let{v:t,el:e}=Dx(s),n=0;for(;n<_l.length-2&&e>_l[n+1][0];)n++;let i=_l[n],r=_l[n+1],a=Math.max(0,Math.min(1,(e-i[0])/(r[0]-i[0]))),o=d=>typeof i[d]=="number"?i[d]+(r[d]-i[d])*a:i[d].clone().lerp(r[d],a),l=Math.max(0,Math.min(1,(4-e)/10));return{dir:e<-1.5?Lx.clone():new N(t.x,Math.max(.055,t.y),t.z).normalize(),sun:t,el:e,hor:o(1),zen:o(2),col:o(3),I:o(4),hs:o(5),hg:o(6),hi:o(7),night:l*l*(3-2*l)}}var xl=330,Nx=new Pt("#b9cedd");function Ux(){try{let s=document.createElement("canvas");return!!(window.WebGL2RenderingContext&&s.getContext("webgl2"))}catch{return!1}}function Fx(){let s=document.createElement("canvas");s.width=256,s.height=1024;let t=s.getContext("2d");t.strokeStyle=t.fillStyle="#fffdf6",t.lineJoin=t.lineCap="round";let e=(i,r)=>{t.save(),t.translate(128,1024-(i+.5)*256),r(),t.restore()};e(0,()=>{t.rotate(-Math.PI/2),t.lineWidth=11;for(let i of[-58,58])t.beginPath(),t.arc(i,34,36,0,7),t.stroke();t.beginPath(),t.moveTo(-58,34),t.lineTo(-20,-30),t.lineTo(40,-30),t.lineTo(0,34),t.lineTo(-20,-30),t.moveTo(-58,34),t.lineTo(0,34),t.moveTo(58,34),t.lineTo(36,-48),t.lineTo(56,-54),t.moveTo(-34,-42),t.lineTo(-6,-42),t.stroke()}),e(1,()=>{t.lineWidth=14,t.beginPath(),t.moveTo(-112,0),t.lineTo(0,-70),t.lineTo(112,0),t.lineTo(0,70),t.closePath(),t.strokeStyle="#f0c235",t.stroke()}),e(2,()=>{t.beginPath(),t.moveTo(-116,-9),t.lineTo(30,-9),t.lineTo(30,-44),t.lineTo(118,0),t.lineTo(30,44),t.lineTo(30,9),t.lineTo(-116,9),t.closePath(),t.fill()}),e(3,()=>{t.lineWidth=15,t.strokeRect(-104,-104,208,208)});let n=new Cn(s);return n.colorSpace=Ue,n.anisotropy=8,n}function nf(s,t,e){let n=new hl({canvas:s,antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=Oi,n.toneMapping=xn;let i=new sr;i.fog=new ir("#eae6da",120,xl+50);let r=new Qe(55,1,.2,2600),a={uSkyLo:{value:new Pt("#eae6da")},uSkyHi:{value:new Pt("#8db6d3")},uTime:{value:0},uSun:{value:new N(0,1,0)},uSunC:{value:new Pt("#ffe6bf")},uNight:{value:0},uRw:{value:t||9},uThin:{value:1}},o=Fx(),l={facade:Gd(a),ground:Wd(a),leaf:qd(a),paint:new Er({vertexColors:!0,shininess:70,specular:"#6d747a"}),decal:new nn({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})},c=new Rr("#dfe9f2","#cfc2ab",1.95);i.add(c);let d=new Pr("#ffefd2",2.75);d.castShadow=!0;let p=60;Object.assign(d.shadow.camera,{left:-p,right:p,top:p,bottom:-p,near:1,far:420});let h=e.mobile?2048:3072;d.shadow.mapSize.set(h,h),d.shadow.bias=-5e-4,d.shadow.normalBias=.045,i.add(d,d.target);let f=new Te(new Ui(2200,24,14),new hn({side:Ge,depthWrite:!1,fog:!1,uniforms:a,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD;uniform vec3 uSkyLo,uSkyHi,uSun,uSunC;uniform float uTime,uNight;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 d=normalize(vD);float y=max(d.y,0.);vec3 c=mix(uSkyLo,uSkyHi,smoothstep(.02,.62,y));vec2 p=d.xz/(y+.16)*1.5+uTime*.004;float f=n(p)*.5+n(p*2.1+3.)*.3+n(p*4.3)*.2;c=mix(c,mix(vec3(1.,.985,.955),uSunC*.9+.1,clamp(1.-uSun.y*2.2,0.,1.))*(1.-.86*uNight),smoothstep(.48,.80,f)*.62*smoothstep(.04,.24,y)*(1.-.5*uNight));float s=max(dot(d,normalize(uSun)),0.);c+=uSunC*(pow(s,260.)*.8+pow(s,7.)*.16)*(1.-uNight*.9)*step(-.12,uSun.y);vec2 q=floor(d.xz/(y+.35)*150.);c+=vec3(.85,.9,1.)*step(.9965,h(q))*uNight*smoothstep(.1,.35,y)*.8;gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`}));f.renderOrder=-1,i.add(f);let u={hr:17,sd:new N(0,1,0),day:1,el:45};function v(x){u.hr=x;let b=ef(x);u.sd.copy(b.dir),u.day=1-b.night,a.uSun.value.copy(b.sun),a.uSunC.value.copy(b.col),a.uNight.value=b.night,a.uSkyLo.value.copy(b.hor),a.uSkyHi.value.copy(b.zen),i.fog.color.copy(b.hor).lerp(Nx,.32*(1-b.night)),d.color.copy(b.col),d.intensity=b.I,c.color.copy(b.hs),c.groundColor.copy(b.hg),c.intensity=b.hi,u.el=b.el}function m(x){f.position.copy(r.position),f.position.y=0;let b=p*2/h,C=Math.round((r.position.x+Math.sin(x)*34)/b)*b,E=Math.round((r.position.z+Math.cos(x)*34)/b)*b;d.target.position.set(C,0,E),d.position.set(C+u.sd.x*200,u.sd.y*200,E+u.sd.z*200)}function g(x,b,C,E){n.setPixelRatio(C),n.setSize(x,b,!1);let _=x/b;r.aspect=_,r.fov=Math.max(38,Math.min(66,2*Math.atan(Math.tan(E*Math.PI/360)/_)*180/Math.PI)),r.updateProjectionMatrix()}function y(){o.dispose();for(let x in l)x==="leaf"&&l[x].map.dispose(),l[x].dispose();i.traverse(x=>{x.isMesh&&x.geometry&&x.geometry.dispose()}),n.dispose(),n.forceContextLoss()}return{R:n,scene:i,cam:r,U:a,mats:l,sun:d,st:u,hour:v,follow:m,size:g,dispose:y}}function Ox(s,t,e,n){let i=nf(s,t.blocks[0].rw,n),{R:r,scene:a,cam:o,U:l,mats:c,sun:d}=i,p=new Xi(t,e),h=new Us(t,p,e),f=new Os(t,p,h,e),u=new Kr(t,p,h,f,{s:n.s,mode:n.mode,side:n.side,dir:n.dir}),v=new Yr(t,p,e,c,a,n,l),m=new Jr(v,f,p,c,a),g=af(v,e,t,l);a.add(g);let y=new Te(rh(),v.flat);y.visible=!1,a.add(y);let x={yaw:0,pitch:0,drag:null,enter:0,bob:0,y:null,run:!0,dirty:!0,raf:0,last:0,w:1,h:1,pr:Math.min(n.dpr||2,window.devicePixelRatio||1),slow:0,frames:0,hrTo:n.hour||17,sd:i.st.sd,shade:0,trod:0,inShade:!1,sT:0};function b(G){i.hour(G),x.hr=G,x.el=i.st.el,x.lean&&(d.shadow.needsUpdate=!0)}let C=new Lr,E=new N;C.far=160;function _(){if(x.el<2)return!0;E.set(o.position.x,x.y+1.2,o.position.z),C.set(E,x.sd);for(let G of v.chunks.values())if(!(Math.abs((G.userData.s0+G.userData.s1)/2-u.s)>190)){for(let Q of G.children)if(Q.isMesh&&Q.castShadow&&C.intersectObject(Q,!1).length)return!0}return!1}let M=new N,w=new N;function S(){let G=s.parentElement.getBoundingClientRect();x.w=Math.max(2,Math.round(G.width)),x.h=Math.max(2,Math.round(G.height)),i.size(x.w,x.h,x.pr,u.ride?88:80),x.dirty=!0}function A(G){let Q=u.s,rt=u.u,mt=te=>u.at(te),It=v.ground(Q,rt);x.y=x.y==null?It:x.y+(It-x.y)*Math.min(1,G*7);let ft=Math.min(1,u.v/1.2),Ft=u.ride?.006*Math.sin(x.bob*5)*ft:.017*Math.abs(Math.sin(x.bob*3.3))*ft,kt=u.ride?.02*Math.sin(x.bob*1.7)*ft:.012*Math.sin(x.bob*3.3)*ft,et=u.ride?1.62:1.64,at=v.at(Q,rt+kt,x.y+et+Ft),dt=u.ride?14:9,Mt=u.dir,gt=v.at(Q+Mt*dt,mt(Q+Mt*dt),0),Wt=v.at(Q,mt(Q),0),Dt=Math.atan2(gt[0]-Wt[0],gt[2]-Wt[2]);x.hd=x.hd==null?Dt:x.hd+I(Dt-x.hd)*Math.min(1,G*(2.6+1.2*(u.pace-1)));let jt=x.hd+x.yaw,ne=(u.ride?-.1:-.012)+x.pitch;if(M.set(at[0],at[1],at[2]),w.set(at[0]+Math.sin(jt)*Math.cos(ne),at[1]+Math.sin(ne),at[2]+Math.cos(jt)*Math.cos(ne)),o.up.set(0,1,0),o.position.copy(M),o.lookAt(w),u.ride){let te=x.hd,k=.86;y.position.set(at[0]+Math.sin(te)*k,x.y+1.19+Ft*.4,at[2]+Math.cos(te)*k),y.rotation.set(0,te+Math.PI+.05*Math.sin(x.bob*1.7)*ft,0)}if(x.enter>0){let te=1-x.enter,k=te*te*(3-2*te),Le=n.fromH||150,ie=o.quaternion.clone(),ge=new Se().setFromRotationMatrix(new re().lookAt(new N(0,1,0),new N(0,0,0),new N(0,0,-1))),xt=Math.max(0,Math.min(1,(k-.74)/.26)),ye=xt*xt*(3-2*xt),Ht=x.over==null?rt:x.over,Yt=78*k*(1-k)*u.dir,L=v.at(Q-Yt,Ht+(rt-Ht)*ye,0),T=Le*Math.pow(1-Math.min(1,k/.86),2.2)+1.5*(1-ye*ye);o.position.set(L[0],at[1]+T,L[2]);let X=Math.max(0,Math.min(1,(te-.12)/.8)),ot=X*X*(3-2*X);o.quaternion.copy(ge).slerp(ie,ot),y.visible=!1}else y.visible=u.ride&&!u.foot&&Math.abs(I(x.yaw))<1.7;i.follow(x.hd),P()}function P(){sf(v,o,x.enter>.02)}let I=G=>Math.atan2(Math.sin(G),Math.cos(G));function D(){let G=t.blockAt(u.s),Q=G.st.filter(mt=>mt.k==="lane"||mt.k==="rail");if(x.over=null,!G.car||!Q.length)return;let rt=1e9;for(let mt of Q){let It=(mt.u0+mt.u1)/2,ft=Math.abs(It-u.u);ft<rt&&(rt=ft,x.over=It)}}let O=[];function B(G){if(O.push(G),O.length>1)return;let Q=()=>{let rt=O.splice(0);for(let mt of rt)mt();u.set(),x.y=x.hd=null,s.style.opacity=""};if(n.calm||x.enter>.02||!x.shown){Q();return}s.style.transition="opacity .17s ease-out",s.style.opacity="0",x.cutT=setTimeout(Q,180)}function z(G){if(l.uTime.value+=G,x.hrTo!==x.hr){let It=x.hrTo-x.hr,ft=Math.sign(It)*Math.min(Math.abs(It),G*Math.max(1.2,Math.abs(It)*4));b(Math.abs(It)<.01?x.hrTo:x.hr+ft)}x.enter>0&&(x.enter=Math.max(0,x.enter-G/2.1),!x.enter&&n.onArrive&&n.onArrive());let Q=u.s,rt=u.play;x.enter>.02&&(u.play=!1);let mt=u.step(G);if(u.play=rt,mt&&(K.play(!1),n.onEnd&&n.onEnd()),u.v>.05&&(x.bob+=G*Math.min(1.6,Math.max(.8,u.v/u.base))),!x.drag&&(u.play||u.goal!=null)&&performance.now()-(x.lookT||0)>1600){let It=Math.min(1,G*1.3);x.yaw=I(x.yaw)*(1-It),x.pitch*=1-It}if(m.draw(u),x.enter<.02&&(x.sT-=G)<=0){x.sT=.35;let It=x.at==null?u.s:x.at,ft=Math.abs(u.s-It);x.at=u.s,x.inShade=_(),ft>0&&ft<60&&(x.trod+=ft,x.inShade&&(x.shade+=ft))}}function W(G){if(!x.run)return;x.raf=requestAnimationFrame(W);let Q=x.last?(G-x.last)/1e3:.016;x.last=G,Q>.5&&(Q=.016);let rt=Q;Q=Math.min(Q,.08);let mt=v.ensure(u.s,xl+20,110,1);if(z(Q),A(Q),x.lean&&(x.tick=(x.tick||0)+1)%4===1&&(d.shadow.needsUpdate=!0),r.render(a,o),x.shown=!0,!mt&&x.enter===0&&(x.frames++,x.slow+=rt,x.frames>=45)){let It=x.slow/x.frames*1e3;x.frames=x.slow=0,It>30&&x.pr>1?(x.pr=Math.max(1,x.pr*.72),S()):It>34&&!x.lean&&(x.lean=!0,d.shadow.autoUpdate=!1,d.shadow.mapSize.set(1024,1024),d.shadow.map&&(d.shadow.map.dispose(),d.shadow.map=null))}n.onMove&&n.onMove(K.state())}let V=G=>{if(!G.button){x.drag=[G.clientX,G.clientY,x.yaw,x.pitch,G.pointerId];try{s.setPointerCapture(G.pointerId)}catch{}s.classList.add("drag")}},U=G=>{if(!x.drag||x.drag[4]!==G.pointerId)return;let Q=o.fov*Math.PI/180/x.h;x.yaw=x.drag[2]+(G.clientX-x.drag[0])*Q*1.15,x.pitch=Math.max(-1.2,Math.min(1.25,x.drag[3]+(G.clientY-x.drag[1])*Q*1.15)),x.lookT=performance.now()},J=G=>{x.drag&&x.drag[4]===G.pointerId&&(x.drag=null,s.classList.remove("drag"),x.lookT=performance.now())},j=G=>{G.preventDefault(),u.goal=Math.max(2,Math.min(t.len-2,(u.goal==null?u.s:u.goal)+Math.max(-120,Math.min(120,G.deltaY))*.12*u.dir))};s.addEventListener("pointerdown",V),s.addEventListener("pointermove",U),s.addEventListener("pointerup",J),s.addEventListener("pointercancel",J),s.addEventListener("wheel",j,{passive:!1});let ut=new ResizeObserver(S);ut.observe(s.parentElement);let q=G=>{G.preventDefault(),n.onLost&&n.onLost()};s.addEventListener("webglcontextlost",q);let K={play(G){u.play=G,n.onPlay&&n.onPlay(G)},get playing(){return u.play},mode(G){let Q=G==="ride";(Q!==u.ride||O.length)&&B(()=>{u.ride=Q,S()})},side(G){(G!==u.side||O.length)&&B(()=>{u.side=G})},rate(G){u.rate=G},key(G){u.key=G},dir(G){if(O.length){O.push(()=>{u.dir=G});return}if(G===u.dir)return;let Q=()=>{u.dir=G};if(u.ride&&Math.abs(Yn(h.ride(G).L,u.s)-u.u)>.9)B(Q);else{let rt=u.u;Q(),u.off=rt-u.at(u.s),u.aside=0}},goto(G,Q){G=Math.max(2,Math.min(t.len-2,G)),Q==="now"?(u.s=G,u.goal=null,u.set(),x.y=x.hd=null):Q||Math.abs(G-u.s)>26?B(()=>{u.s=G,u.goal=null}):u.goal=G},enter(){x.enter=1,D()},center(){x.yaw=x.pitch=0},look(G,Q){x.yaw=G,x.pitch=Q,x.lookT=performance.now()+1e7},state(){let G=t.pos(u.s,u.u),Q=(x.hd||0)+x.yaw,rt=u.why();return{s:u.s,u:u.u,x:G[0],y:G[1],hx:Math.sin(Q),hy:-Math.cos(Q),ride:u.ride,why:rt,path:rt==="path",play:u.play,rate:u.rate,side:u.side,dir:u.dir,v:u.v,hour:x.hr,el:x.el,inShade:x.inShade,trod:x.trod,shade:x.shade}},hour(G,Q){x.hrTo=G,x.shade=x.trod=0,x.sT=0,Q&&b(G)},still(G,Q){x.run=!1,cancelAnimationFrame(x.raf),x.enter=0,K.goto(G,"now"),v.ensure(G,xl+20,110,99);let rt=Math.round((Q||6)*10);for(let mt=0;mt<rt;mt++)f.step(.1,u.me(u.dir));return z(.001),A(1),r.render(a,o),{calls:r.info.render.calls,tris:r.info.render.triangles,cars:f.cars.length,people:f.people.length}},frameAt(G){x.run=!1,cancelAnimationFrame(x.raf),x.enter=G,v.ensure(u.s,xl+20,110,99),D(),z(1e-4),x.enter=G,A(1),r.render(a,o)},resume(){x.run||(x.run=!0,x.last=0,x.raf=requestAnimationFrame(W))},pause(){x.run=!1,cancelAnimationFrame(x.raf)},get me(){return u},crowd:f,dispose(){x.run=!1,cancelAnimationFrame(x.raf),clearTimeout(x.cutT),ut.disconnect(),s.removeEventListener("webglcontextlost",q),m.dispose(),v.dispose(),g.geometry.dispose(),i.dispose()}};return b(x.hrTo),S(),v.ensure(u.s,90,40,3),n.enter&&(x.enter=1,D()),x.raf=requestAnimationFrame(W),K}function sf(s,t,e){for(let n of s.chunks.values())for(let i of n.children){if(!i.userData.label)continue;let r=i.position.distanceTo(t.position),a=i.userData.label==="place",l=e?0:Math.max(0,Math.min(1,((a?130:60)-r)/25))*Math.max(0,Math.min(1,(r-3)/4));i.visible=l>.02,i.material.opacity=l*.94;let c=Math.max(1,r/(a?34:22))*i.userData.h;i.scale.set(c*i.userData.ar,c,1)}}var Ce=null,vh=0;function Bx(s,t,e,n){if(!Ce){let b=document.createElement("canvas");Ce=nf(b,9,{mobile:!0}),Ce.c=b,Ce.U.uThin.value=0}clearTimeout(vh),vh=setTimeout(rf,45e3);let i=new Rn;Ce.scene.add(i),Ce.U.uRw.value=t.blockAt(n.s).rw||9;let r=new Xi(t,e),a=new Us(t,r,e),o=new Os(t,r,a,e),l=new Yr(t,r,e,Ce.mats,i,n,Ce.U),c=new Jr(l,o,r,Ce.mats,i),d=af(l,e,t,Ce.U);i.add(d);let p=n.dir||1,h=n.side||1,f=n.u==null?Yn(a.walk(h,0),n.s):n.u,u={s:n.s,u:f,v:0,dir:p,ride:!1,side:h,at:()=>f,cross:null};Ce.hour(n.hour||16.5),l.ensure(n.s,n.see||210,30,99);for(let b=0;b<90;b++)o.step(.1,u);if(n.want){let b=()=>(n.want==="bus"?o.cars.filter(C=>C.bus):o.bikes).some(C=>{let E=(C.s-n.s)*p;return E>(n.want==="bus"?14:7)&&E<(n.want==="bus"?38:22)});for(let C=0;C<900&&!b();C++)o.step(.1,u)}Ce.size(n.w,n.h,1,n.fov||74);let v=l.ground(n.s,f)+(n.up||1.64),m=l.at(n.s,f,v),g=l.at(n.s+p*12,f,v),y=Math.atan2(g[0]-m[0],g[2]-m[2])+(n.yaw||0),x=n.pitch||0;Ce.cam.position.set(...m),Ce.cam.lookAt(m[0]+Math.sin(y)*Math.cos(x),m[1]+Math.sin(x),m[2]+Math.cos(y)*Math.cos(x)),Ce.follow(y),c.draw(u),sf(l,Ce.cam,!1),Ce.R.render(Ce.scene,Ce.cam),s.width=n.w,s.height=n.h,s.getContext("2d").drawImage(Ce.c,0,0,n.w,n.h),c.dispose(),l.dispose(),d.geometry.dispose(),d.material.dispose(),Ce.scene.remove(i)}function zx(s,t,e){let n=s.map(o=>new Xi(o,t)),i=e.dir||1,r=e.s,a=1e9;for(let o of[0,2,-2,4,-4,6,-6,8,-8,11,14]){let l=e.s+o*i;if(l<3||l>s[0].len-3||e.lo!=null&&(l<e.lo||l>e.hi))continue;let c=Math.abs(o)*.12;n.forEach((d,p)=>{t.inCut(s[p],e.u>0?1:-1,l,2)&&(c+=1.2);for(let h of d.O){if(h.k==="car")continue;let f=(h.s-l)*i,u=Math.abs(h.u-e.u);f>-.6&&f<9&&u<h.hu+.35+f*.16&&(c+=(h.k==="pole"||h.k==="lamp"?1.4:3)*(1-f/14))}for(let h of d.trees)Math.min(13,3.4+h.d*.78)*.48<(e.up||1.64)+.9&&Math.hypot(h.s-l-i*1.5,h.u-e.u)<h.d/2+.6&&(c+=5)}),c<a-1e-6&&(a=c,r=l)}return r}function rf(){clearTimeout(vh),Ce&&(Ce.dispose(),Ce=null)}function af(s,t,e,n){let i=e.pos(e.len/2,0),r=t.skyline(i[0],i[1],e.len/2+1500,16),a=[],o=[],l=[],c=(f,u,v,m,g,y)=>(a.push(f,u,v),o.push(m,g,y),a.length/3-1);for(let f of r){let u=f.xy,v=f.fl*3.3,m=u.length/2,g=0,y=0;for(let b=0;b<m;b++)g+=u[2*b],y+=u[2*b+1];if(e.proj(g/m,y/m,150))continue;let x=0;for(let b=0,C=m-1;b<m;C=b++)x+=u[2*C]*u[2*b+1]-u[2*b]*u[2*C+1];for(let b=0,C=m-1;b<m;C=b++){let[E,_]=x>0?[C,b]:[b,C],M=u[2*E]-s.ox,w=s.oy-u[2*E+1],S=u[2*_]-s.ox,A=s.oy-u[2*_+1],P=Math.hypot(S-M,A-w);if(P<.5)continue;let I=-(A-w)/P,D=(S-M)/P,O=c(M,0,w,I,0,D),B=c(S,0,A,I,0,D),z=c(S,v,A,I,0,D),W=c(M,v,w,I,0,D);l.push(O,B,z,O,z,W)}}let d=new Ae;d.setAttribute("position",new Qt(a,3)),d.setAttribute("normal",new Qt(o,3)),d.setIndex(new ei(l,1));let p=new hn({side:ze,fog:!1,uniforms:{h:n.uSkyLo,s:n.uSun,sc:n.uSunC,nt:n.uNight},vertexShader:"varying float d;varying vec3 vn;varying float y;varying vec3 vp;void main(){vn=normal;y=position.y;vp=position;vec4 q=modelViewMatrix*vec4(position,1.);d=length(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`uniform vec3 h,s,sc;uniform float nt;varying float d;varying vec3 vn;varying float y;varying vec3 vp;float r1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}void main(){float l=.80+.20*max(dot(normalize(vn),s),0.);vec3 c=mix(vec3(.70,.75,.79)*l*(1.-.86*nt),h,clamp(.42+d/2600.,0.,.93)*(1.-.35*nt));c=mix(h,c,smoothstep(0.,34.,y));vec3 q=vec3(floor((vp.x+vp.z*1.7)/4.),floor(y/3.3),floor((vp.z-vp.x)/9.));c+=vec3(1.,.78,.45)*step(.72,r1(q+3.))*nt*.55*smoothstep(0.,20.,y);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),h=new Te(d,p);return h.frustumCulled=!1,h}function kx(s,t,e){let n=new Xi(s,t),i=new Us(s,n,t),r=new Os(s,n,i,t),a=new Kr(s,n,i,r,e);a.play=!0,a.rate=e.rate||1;let o={hits:[],min:{},sec:0,wait:0,s0:a.s},l=a.ride?.34:.26,c=t.solid(s),d=(u,v,m)=>{(o.min[u]==null||v<o.min[u])&&(o.min[u]=+v.toFixed(2)),v<l&&o.hits.push([u,+a.s.toFixed(1),+a.u.toFixed(2),+v.toFixed(2),m])},p=(u,v,m,g)=>Math.hypot(Math.max(0,Math.abs(a.s-u)-m),Math.max(0,Math.abs(a.u-v)-g)),h=e.dt||.05,f=!1;for(let u=0;u<(e.sec||1e5)/h&&!f;u++){f=a.step(h),o.sec+=h,a.w<.2&&(o.wait+=h);for(let v of n.near(a.s))d(v.k,p(v.s,v.u,v.hs,v.hu));for(let v of c[Math.round(a.s)]||[])d("wall",a.u<v[0]?v[0]-a.u:a.u>v[1]?a.u-v[1]:0);for(let v of r.cars)d(v.bus?"bus":"drive",p(v.s,v.u,v.len/2,v.bus?1.27:.9),v.dir);for(let v of r.people)d("person",p(v.s,v.u,0,0)-.2,!!v.x);for(let v of r.bikes)d("bike",p(v.s,v.u,.85,.2),v.dir);e.each&&e.each(a,r)}return o.s1=a.s,o.end=f,o}window.STREET3D={mount:Ox,supported:Ux,still:Bx,spot:zx,rest:rf,sim:kx};})();
