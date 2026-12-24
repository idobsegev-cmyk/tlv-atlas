(()=>{var cf=Object.defineProperty;var hf=(s,t)=>{for(var e in t)cf(s,e,{get:t[e],enumerable:!0})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var pu=0,ac=1,mu=2;var Oi=1,gu=2,Rs=3,kn=0,Ve=1,Ye=2,Bi=0,Cs=1,oc=2,lc=3,cc=4,_u=5;var zi=100,xu=101,vu=102,yu=103,Mu=104,Su=200,bu=201,wu=202,Eu=203,hc=204,uc=205,Tu=206,Au=207,Ru=208,Cu=209,Iu=210,Pu=211,Lu=212,Du=213,Nu=214,Na=0,Ua=1,Fa=2,us=3,Oa=4,Ba=5,za=6,ka=7,Dr=0,Uu=1,Fu=2,_n=0,dc=1,fc=2,pc=3,mc=4,gc=5,_c=6,xc=7;var vc=300,ei=301,vi=302,Nr=303,Ur=304,Ha=1e3,Nn=1001,Va=1002,Ce=1003,vo=1004;var yc=1005;var je=1006,Ou=1007;var ki=1008;var rn=1009,Mc=1010,Sc=1011,Is=1012,yo=1013,Rn=1014,dn=1015,Cn=1016,Mo=1017,So=1018,Hi=1020,bc=35902,wc=35899,Ec=1021,Tc=1022,In=1023,Fn=1026,Hn=1027,bo=1028,wo=1029,yi=1030,Eo=1031;var To=1033,Fr=33776,Or=33777,Br=33778,zr=33779,Ao=35840,Ro=35841,Co=35842,Io=35843,Po=36196,Lo=37492,Do=37496,No=37488,Uo=37489,kr=37490,Fo=37491,Oo=37808,Bo=37809,zo=37810,ko=37811,Ho=37812,Vo=37813,Go=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,Zo=37819,Jo=37820,$o=37821,Ko=36492,Qo=36494,jo=36495,tl=36283,el=36284,Hr=36285,nl=36286;var Ks=2300,Ga=2301,La=2302,Jl=2303,$l=2400,Kl=2401,Ql=2402;var Bu=3200;var Vr=0,zu=1,ni="",He="srgb",Qs="srgb-linear",js="linear",pe="srgb";var Da=7680;var ku=519,Hu=512,Vu=513,Gu=514,Ac=515,Wu=516,Xu=517,Rc=518,Cc=519,Ic=35044;var Pc="300 es",mn=2e3,ds=2001;function uf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(df.Float16Array=Float16Array);function ff(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qu(){let s=tr("canvas");return s.style.display="block",s}var Ch={},fs=null;function er(...s){let t="THREE."+s.shift();fs?fs("log",t,...s):console.log(t,...s)}function Yu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xt(...s){s=Yu(s);let t="THREE."+s.shift();if(fs)fs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ht(...s){s=Yu(s);let t="THREE."+s.shift();if(fs)fs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Un(...s){let t=s.join(" ");t in Ch||(Ch[t]=!0,Xt(...s))}function Zu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ju={[Na]:Na,[Fa]:za,[Oa]:Oa,[us]:Ba,[Ua]:Ua,[za]:Fa,[ka]:ka,[Ba]:us},On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ml=Math.PI/180,Wa=180/Math.PI;function Mi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[s&255]+Xe[s>>8&255]+Xe[s>>16&255]+Xe[s>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function oe(s,t,e){return Math.max(t,Math.min(e,s))}function pf(s,t){return(s%t+t)%t}function Sl(s,t,e){return(1-e)*s+e*t}function il(s){return Math.pow(2,Math.floor(Math.log2(s)))}function sl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $u(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ku(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Oc=class Oc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oc.prototype.isVector2=!0;var rt=Oc,Le=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],f=n[i+2],m=n[i+3],h=r[a+0],p=r[a+1],d=r[a+2],v=r[a+3];if(m!==v||l!==h||c!==p||f!==d){let g=l*h+c*p+f*d+m*v;g<0&&(h=-h,p=-p,d=-d,v=-v,g=-g);let _=1-o;if(g<.9995){let y=Math.acos(g),x=Math.sin(y);_=Math.sin(_*y)/x,o=Math.sin(o*y)/x,l=l*_+h*o,c=c*_+p*o,f=f*_+d*o,m=m*_+v*o}else{l=l*_+h*o,c=c*_+p*o,f=f*_+d*o,m=m*_+v*o;let y=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=y,c*=y,f*=y,m*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],f=n[i+3],m=r[a],h=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+f*m+l*p-c*h,t[e+1]=l*d+f*h+c*m-o*p,t[e+2]=c*d+f*p+o*h-l*m,t[e+3]=f*d-o*m-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(i/2),m=o(r/2),h=l(n/2),p=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=h*f*m+c*p*d,this._y=c*p*m-h*f*d,this._z=c*f*d+h*p*m,this._w=c*f*m-h*p*d;break;case"YXZ":this._x=h*f*m+c*p*d,this._y=c*p*m-h*f*d,this._z=c*f*d-h*p*m,this._w=c*f*m+h*p*d;break;case"ZXY":this._x=h*f*m-c*p*d,this._y=c*p*m+h*f*d,this._z=c*f*d+h*p*m,this._w=c*f*m-h*p*d;break;case"ZYX":this._x=h*f*m-c*p*d,this._y=c*p*m+h*f*d,this._z=c*f*d-h*p*m,this._w=c*f*m+h*p*d;break;case"YZX":this._x=h*f*m+c*p*d,this._y=c*p*m+h*f*d,this._z=c*f*d-h*p*m,this._w=c*f*m-h*p*d;break;case"XZY":this._x=h*f*m-c*p*d,this._y=c*p*m-h*f*d,this._z=c*f*d+h*p*m,this._w=c*f*m+h*p*d;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],m=e[10],h=n+o+m;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>m){let p=2*Math.sqrt(1+n-o-m);this._w=(f-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>m){let p=2*Math.sqrt(1+o-n-m);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+m-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+i*c-r*l,this._y=i*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-i*o,this._w=a*f-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bc=class Bc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ih.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),f=2*(o*e-r*i),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*f,this.y=n+l*f+o*c-r*m,this.z=i+l*m+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bc.prototype.isVector3=!0;var N=Bc,bl=new N,Ih=new Le,zc=class zc{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],m=n[7],h=n[2],p=n[5],d=n[8],v=i[0],g=i[3],_=i[6],y=i[1],x=i[4],b=i[7],T=i[2],w=i[5],u=i[8];return r[0]=a*v+o*y+l*T,r[3]=a*g+o*x+l*w,r[6]=a*_+o*b+l*u,r[1]=c*v+f*y+m*T,r[4]=c*g+f*x+m*w,r[7]=c*_+f*b+m*u,r[2]=h*v+p*y+d*T,r[5]=h*g+p*x+d*w,r[8]=h*_+p*b+d*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],m=f*a-o*c,h=o*l-f*r,p=c*r-a*l,d=e*m+n*h+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=m*v,t[1]=(i*c-f*n)*v,t[2]=(o*n-i*a)*v,t[3]=h*v,t[4]=(f*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wl.makeScale(t,e)),this}rotate(t){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zc.prototype.isMatrix3=!0;var Jt=zc,wl=new Jt,Ph=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mf(){let s={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ni?js:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qs]:{primaries:t,whitePoint:n,transfer:js,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),s}var he=mf();function Kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var qi,Xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qi===void 0&&(qi=tr("canvas")),qi.width=t.width,qi.height=t.height;let i=qi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gf=0,ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(El(i[a].image)):r.push(El(i[a]))}else r=El(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function El(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var _f=0,Tl=new N,tn=class s extends On{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Nn,i=Nn,r=je,a=ki,o=In,l=rn,c=s.DEFAULT_ANISOTROPY,f=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Mi(),this.name="",this.source=new ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ha:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ha:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=vc;tn.DEFAULT_ANISOTROPY=1;var kc=class kc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],f=l[4],m=l[8],h=l[1],p=l[5],d=l[9],v=l[2],g=l[6],_=l[10];if(Math.abs(f-h)<.01&&Math.abs(m-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(m+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,b=(p+1)/2,T=(_+1)/2,w=(f+h)/4,u=(m+v)/4,S=(d+g)/4;return x>b&&x>T?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=u/n):b>T?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=S/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=u/r,i=S/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-d)*(g-d)+(m-v)*(m-v)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(m-v)/y,this.z=(h-f)/y,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;var Se=kc,qa=class extends On{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ps(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nr=class extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xo=class xo{constructor(t,e,n,i,r,a,o,l,c,f,m,h,p,d,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,f,m,h,p,d,v,g)}set(t,e,n,i,r,a,o,l,c,f,m,h,p,d,v,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=f,_[10]=m,_[14]=h,_[3]=p,_[7]=d,_[11]=v,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let h=a*f,p=a*m,d=o*f,v=o*m;e[0]=l*f,e[4]=-l*m,e[8]=c,e[1]=p+d*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,p=l*m,d=c*f,v=c*m;e[0]=h+v*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*m,e[5]=a*f,e[9]=-o,e[2]=p*o-d,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,p=l*m,d=c*f,v=c*m;e[0]=h-v*o,e[4]=-a*m,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*f,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,p=a*m,d=o*f,v=o*m;e[0]=l*f,e[4]=d*c-p,e[8]=h*c+v,e[1]=l*m,e[5]=v*c+h,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,d=o*l,v=o*c;e[0]=l*f,e[4]=v-h*m,e[8]=d*m+p,e[1]=m,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=p*m+d,e[10]=h-v*m}else if(t.order==="XZY"){let h=a*l,p=a*c,d=o*l,v=o*c;e[0]=l*f,e[4]=-m,e[8]=c*f,e[1]=h*m+v,e[5]=a*f,e[9]=p*m-d,e[2]=d*m-p,e[6]=o*f,e[10]=v*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xf,t,vf)}lookAt(t,e,n){let i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),oi.crossVectors(n,an),oi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),oi.crossVectors(n,an)),oi.normalize(),ea.crossVectors(an,oi),i[0]=oi.x,i[4]=ea.x,i[8]=an.x,i[1]=oi.y,i[5]=ea.y,i[9]=an.y,i[2]=oi.z,i[6]=ea.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],m=n[5],h=n[9],p=n[13],d=n[2],v=n[6],g=n[10],_=n[14],y=n[3],x=n[7],b=n[11],T=n[15],w=i[0],u=i[4],S=i[8],E=i[12],M=i[1],C=i[5],D=i[9],P=i[13],F=i[2],U=i[6],I=i[10],B=i[14],V=i[3],H=i[7],X=i[11],$=i[15];return r[0]=a*w+o*M+l*F+c*V,r[4]=a*u+o*C+l*U+c*H,r[8]=a*S+o*D+l*I+c*X,r[12]=a*E+o*P+l*B+c*$,r[1]=f*w+m*M+h*F+p*V,r[5]=f*u+m*C+h*U+p*H,r[9]=f*S+m*D+h*I+p*X,r[13]=f*E+m*P+h*B+p*$,r[2]=d*w+v*M+g*F+_*V,r[6]=d*u+v*C+g*U+_*H,r[10]=d*S+v*D+g*I+_*X,r[14]=d*E+v*P+g*B+_*$,r[3]=y*w+x*M+b*F+T*V,r[7]=y*u+x*C+b*U+T*H,r[11]=y*S+x*D+b*I+T*X,r[15]=y*E+x*P+b*B+T*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],m=t[6],h=t[10],p=t[14],d=t[3],v=t[7],g=t[11],_=t[15],y=l*p-c*h,x=o*p-c*m,b=o*h-l*m,T=a*p-c*f,w=a*h-l*f,u=a*m-o*f;return e*(v*y-g*x+_*b)-n*(d*y-g*T+_*w)+i*(d*x-v*T+_*u)-r*(d*b-v*w+g*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],m=t[9],h=t[10],p=t[11],d=t[12],v=t[13],g=t[14],_=t[15],y=e*o-n*a,x=e*l-i*a,b=e*c-r*a,T=n*l-i*o,w=n*c-r*o,u=i*c-r*l,S=f*v-m*d,E=f*g-h*d,M=f*_-p*d,C=m*g-h*v,D=m*_-p*v,P=h*_-p*g,F=y*P-x*D+b*C+T*M-w*E+u*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/F;return t[0]=(o*P-l*D+c*C)*U,t[1]=(i*D-n*P-r*C)*U,t[2]=(v*u-g*w+_*T)*U,t[3]=(h*w-m*u-p*T)*U,t[4]=(l*M-a*P-c*E)*U,t[5]=(e*P-i*M+r*E)*U,t[6]=(g*b-d*u-_*x)*U,t[7]=(f*u-h*b+p*x)*U,t[8]=(a*D-o*M+c*S)*U,t[9]=(n*M-e*D-r*S)*U,t[10]=(d*w-v*b+_*y)*U,t[11]=(m*b-f*w-p*y)*U,t[12]=(o*E-a*C-l*S)*U,t[13]=(e*C-n*E+i*S)*U,t[14]=(v*x-d*T-g*y)*U,t[15]=(f*T-m*x+h*y)*U,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,f*o+n,f*l-i*a,0,c*l-i*o,f*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,m=o+o,h=r*c,p=r*f,d=r*m,v=a*f,g=a*m,_=o*m,y=l*c,x=l*f,b=l*m,T=n.x,w=n.y,u=n.z;return i[0]=(1-(v+_))*T,i[1]=(p+b)*T,i[2]=(d-x)*T,i[3]=0,i[4]=(p-b)*w,i[5]=(1-(h+_))*w,i[6]=(g+y)*w,i[7]=0,i[8]=(d+x)*u,i[9]=(g-y)*u,i[10]=(1-(h+v))*u,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Yi.set(i[0],i[1],i[2]).length(),o=Yi.set(i[4],i[5],i[6]).length(),l=Yi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,f=1/o,m=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=f,Mn.elements[5]*=f,Mn.elements[6]*=f,Mn.elements[8]*=m,Mn.elements[9]*=m,Mn.elements[10]*=m,e.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=mn,l=!1){let c=this.elements,f=2*r/(e-t),m=2*r/(n-i),h=(e+t)/(e-t),p=(n+i)/(n-i),d,v;if(l)d=r/(a-r),v=a*r/(a-r);else if(o===mn)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ds)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=mn,l=!1){let c=this.elements,f=2/(e-t),m=2/(n-i),h=-(e+t)/(e-t),p=-(n+i)/(n-i),d,v;if(l)d=1/(a-r),v=a/(a-r);else if(o===mn)d=-2/(a-r),v=-(a+r)/(a-r);else if(o===ds)d=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};xo.prototype.isMatrix4=!0;var re=xo,Yi=new N,Mn=new re,xf=new N(0,0,0),vf=new N(1,1,1),oi=new N,ea=new N,an=new N,Dh=new re,Nh=new Le,nn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],f=i[9],m=i[2],h=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yf=0,Uh=new N,Zi=new Le,qn=new re,na=new N,zs=new N,Mf=new N,Sf=new Le,Fh=new N(1,0,0),Oh=new N(0,1,0),Bh=new N(0,0,1),zh={type:"added"},bf={type:"removed"},Ji={type:"childadded",child:null},Al={type:"childremoved",child:null},Rl=!0,Cl=!0,en=class s extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new nn,n=new Le,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new Jt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Rl,this.matrixWorldAutoUpdate=Cl,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(Fh,t)}rotateY(t){return this.rotateOnAxis(Oh,t)}rotateZ(t){return this.rotateOnAxis(Bh,t)}translateOnAxis(t,e){return Uh.copy(t).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fh,t)}translateY(t){return this.translateOnAxis(Oh,t)}translateZ(t){return this.translateOnAxis(Bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(zs,na,this.up):qn.lookAt(na,zs,this.up),this.quaternion.setFromRotationMatrix(qn),i&&(qn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(qn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zh),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bf),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zh),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),m=a(t.shapes),h=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl=t}};en.DEFAULT_UP=new N(0,1,0);var Tn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},wf={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),_=this._getHandJoint(c,v);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=f.position.distanceTo(m.position),p=.02,d=.005;c.inputState.pinching&&h>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Il(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=pf(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Il(a,r,t+1/3),this.g=Il(a,r,t),this.b=Il(a,r,t-1/3)}return he.colorSpaceToWorking(this,i),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=Qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return he.workingToColorSpace(qe.copy(this),t),Math.round(oe(qe.r*255,0,255))*65536+Math.round(oe(qe.g*255,0,255))*256+Math.round(oe(qe.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(qe.copy(this),e);let n=qe.r,i=qe.g,r=qe.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=f<=.5?m/(a+o):m/(2-a-o),a){case n:l=(i-r)/m+(i<r?6:0);break;case i:l=(r-n)/m+2;break;case r:l=(n-i)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=He){he.workingToColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,i=qe.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(Ti),Sn.s===0&&(Sn.h=Ti.h),Ti.s===0&&(Ti.h=Sn.h);let n=Sl(Sn.h,Ti.h,e),i=Sl(Sn.s,Ti.s,e),r=Sl(Sn.l,Ti.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Lt;Lt.NAMES=Qu;var ir=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bn=new N,Yn=new N,Pl=new N,Zn=new N,$i=new N,Ki=new N,kh=new N,Ll=new N,Dl=new N,Nl=new N,Ul=new Se,Fl=new Se,Ol=new Se,_s=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){bn.subVectors(i,e),Yn.subVectors(n,e),Pl.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(Yn),l=bn.dot(Pl),c=Yn.dot(Yn),f=Yn.dot(Pl),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let h=1/m,p=(c*l-o*f)*h,d=(a*f-o*l)*h;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Yn.subVectors(t,e),bn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),bn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;$i.subVectors(i,n),Ki.subVectors(r,n),Ll.subVectors(t,n);let l=$i.dot(Ll),c=Ki.dot(Ll);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,i);let f=$i.dot(Dl),m=Ki.dot(Dl);if(f>=0&&m<=f)return e.copy(i);let h=l*m-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector($i,a);Nl.subVectors(t,r);let p=$i.dot(Nl),d=Ki.dot(Nl);if(d>=0&&p<=d)return e.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Ki,o);let g=f*d-p*m;if(g<=0&&m-f>=0&&p-d>=0)return kh.subVectors(r,i),o=(m-f)/(m-f+(p-d)),e.copy(i).addScaledVector(kh,o);let _=1/(g+v+h);return a=v*_,o=h*_,e.copy(n).addScaledVector($i,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),sa.subVectors(this.max,ks),Qi.subVectors(t.a,ks),ji.subVectors(t.b,ks),ts.subVectors(t.c,ks),!Bl(Ef,Qi,ji,ts,sa)))return!1;li.subVectors(ji,Qi),ci.subVectors(ts,ji),Ai.subVectors(Qi,ts);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ai.z,Ai.y,li.z,0,-li.x,ci.z,0,-ci.x,Ai.z,0,-Ai.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ai.y,Ai.x,0];return Bl(e,Qi,ji,ts,sa)?(ra.crossVectors(li,ci),e=[ra.x,ra.y,ra.z],Bl(e,Qi,ji,ts,sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new N,new N,new N,new N,new N,new N,new N,new N],wn=new N,ia=new Bn,Qi=new N,ji=new N,ts=new N,li=new N,ci=new N,Ai=new N,ks=new N,sa=new N,ra=new N,Ri=new N,Ef=[1,0,0,0,1,0,0,0,1];function Bl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ri.fromArray(s,r);let o=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),f=n.dot(Ri);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ue=new N,aa=new rt,Tf=0,gn=class extends On{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ic,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?sl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$u(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ku(t,this.array)}};var Pi=class extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qn=class extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Af=new Bn,Hs=new N,zl=new N,ui=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Af.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(zl)),this.expandByPoint(Hs.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rf=0,pn=new re,kl=new en,es=new N,on=new Bn,Vs=new Bn,Ln=new N,oa=new N,la=new N,Ee=class s extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uf(t)?Qn:Pi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,on.min),la.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(la)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(oa.addVectors(on.min,Vs.min),la.addVectors(on.max,Vs.max),on.expandByPoint(oa),on.expandByPoint(la)):(on.expandByPoint(Vs.min),on.expandByPoint(Vs.max))}on.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ln.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ln.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(t,c),Ln.add(es)),i=Math.max(i,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new N,l[E]=new N;let f=new N,m=new N,h=new N,p=new rt,d=new rt,v=new rt,g=new N,_=new N;function y(E,M,C){c[E]=c[M]=c[C]=1,f.fromBufferAttribute(n,E),m.fromBufferAttribute(n,M),h.fromBufferAttribute(n,C),p.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),v.fromBufferAttribute(r,C),m.sub(f),h.sub(f),d.sub(p),v.sub(p);let D=1/(d.x*v.y-v.x*d.y);isFinite(D)&&(g.copy(m).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(D),_.copy(h).multiplyScalar(d.x).addScaledVector(m,-v.x).multiplyScalar(D),o[E].add(g),o[M].add(g),o[C].add(g),l[E].add(_),l[M].add(_),l[C].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let E=0,M=x.length;E<M;++E){let C=x[E],D=C.start,P=C.count;for(let F=D,U=Math.min(t.count,D+P);F<U;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new N,T=new N,w=new N,u=new N;function S(E){w.fromBufferAttribute(i,E),u.copy(w);let M=o[E];b.copy(M),b.sub(w.multiplyScalar(w.dot(M))).normalize(),b.lengthSq()===0&&(Math.abs(u.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(u,b).normalize()),T.crossVectors(u,M);let D=T.dot(l[E])<0?-1:1;a.setXYZW(E,b.x,b.y,b.z,D)}for(let E=0,M=n.count;E<M;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,f=new N,m=new N;if(t)for(let h=0,p=t.count;h<p;h+=3){let d=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),m.subVectors(i,r),f.cross(m),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),m.subVectors(i,r),f.cross(m),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,m=o.normalized,h=new c.constructor(l.length*f),p=0,d=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*f;for(let _=0;_<f;_++)h[d++]=c[p++]}return new gn(h,f,m)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,m=c.length;f<m;f++){let h=c[f],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let m=0,h=c.length;m<h;m++){let p=c[m];f.push(p.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],m=r[c];for(let h=0,p=m.length;h<p;h++)f.push(m[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ic,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Hh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Hh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Mi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Ke=new N,rr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?sl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$u(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ku(t,this.data.array)}},Hl=new N,Cf=new N,If=new Jt,En=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Hl.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Hl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||If.getNormalMatrix(t),i=this.coplanarPoint(Hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pf=0,zn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Cs,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new En().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xs=class extends zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ns,Gs=new N,is=new N,ss=new N,rs=new rt,Ws=new rt,ju=new re,ca=new N,Xs=new N,ha=new N,Vh=new rt,Vl=new rt,Gh=new rt,ar=class extends en{constructor(t=new xs){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Za(e,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new rr(n,3,0,!1)),ns.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=ns,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),ju.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;ua(ca.set(-.5,-.5,0),ss,a,is,i,r),ua(Xs.set(.5,-.5,0),ss,a,is,i,r),ua(ha.set(.5,.5,0),ss,a,is,i,r),Vh.set(0,0),Vl.set(1,0),Gh.set(1,1);let o=t.ray.intersectTriangle(ca,Xs,ha,!1,Gs);if(o===null&&(ua(Xs.set(-.5,.5,0),ss,a,is,i,r),Vl.set(0,1),o=t.ray.intersectTriangle(ca,ha,Xs,!1,Gs),o===null))return;let l=t.ray.origin.distanceTo(Gs);l<t.near||l>t.far||e.push({distance:l,point:Gs.clone(),uv:_s.getInterpolation(Gs,ca,Xs,ha,Vh,Vl,Gh,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ua(s,t,e,n,i,r){rs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ws.x=r*rs.x-i*rs.y,Ws.y=i*rs.x+r*rs.y):Ws.copy(rs),s.copy(t),s.x+=Ws.x,s.y+=Ws.y,s.applyMatrix4(ju)}var $n=new N,Gl=new N,da=new N,fa=new N,or=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Gl.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),fa.copy(this.origin).sub(Gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),f=Math.abs(1-a*a),m,h,p,d;if(f>0)if(m=a*l-o,h=a*o-l,d=r*f,m>=0)if(h>=-d)if(h<=d){let v=1/f;m*=v,h*=v,p=m*(m+a*h+2*o)+h*(a*m+h+2*l)+c}else h=r,m=Math.max(0,-(a*h+o)),p=-m*m+h*(h+2*l)+c;else h=-r,m=Math.max(0,-(a*h+o)),p=-m*m+h*(h+2*l)+c;else h<=-d?(m=Math.max(0,-(-a*r+o)),h=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+h*(h+2*l)+c):h<=d?(m=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(m=Math.max(0,-(a*r+o)),h=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+h*(h+2*l)+c);else h=a>0?-r:r,m=Math.max(0,-(a*h+o)),p=-m*m+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),i&&i.copy(Gl).addScaledVector(da,h),p}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),i=$n.dot($n)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),m>=0?(o=(t.min.z-h.z)*m,l=(t.max.z-h.z)*m):(o=(t.max.z-h.z)*m,l=(t.min.z-h.z)*m),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,m=t.x-a.x,h=t.y-a.y,p=t.z-a.z,d=e.x-a.x,v=e.y-a.y,g=e.z-a.z,_=n.x-a.x,y=n.y-a.y,x=n.z-a.z,b=Math.abs(l),T=Math.abs(c),w=Math.abs(f),u,S,E,M,C,D,P,F,U,I,B,V;if(b>=T&&b>=w?(E=l,D=m,U=d,V=_,l>=0?(u=c,S=f,M=h,C=p,P=v,F=g,I=y,B=x):(u=f,S=c,M=p,C=h,P=g,F=v,I=x,B=y)):T>=w?(E=c,D=h,U=v,V=y,c>=0?(u=f,S=l,M=p,C=m,P=g,F=d,I=x,B=_):(u=l,S=f,M=m,C=p,P=d,F=g,I=_,B=x)):(E=f,D=p,U=g,V=x,f>=0?(u=l,S=c,M=m,C=h,P=d,F=v,I=_,B=y):(u=c,S=l,M=h,C=m,P=v,F=d,I=y,B=_)),E===0)return null;let H=u/E,X=S/E,$=1/E,ht=M-H*D,wt=C-X*D,Z=P-H*U,ot=F-X*U,G=I-H*V,nt=B-X*V,it=G*ot-nt*Z,dt=ht*nt-wt*G,It=Z*wt-ot*ht;if(i){if(it<0||dt<0||It<0)return null}else if((it<0||dt<0||It<0)&&(it>0||dt>0||It>0))return null;let _t=it+dt+It;if(_t===0)return null;let kt=$*(it*D+dt*U+It*V);return(_t>0?kt<0:kt>0)?null:this.at(kt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vs=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Dr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wh=new re,Ci=new or,pa=new ui,Xh=new N,ma=new N,ga=new N,_a=new N,qh=new N,Yh=new N,Zh=new N,xa=new rt,va=new rt,ya=new rt,Wl=new Se,Ma=new Se,Jh=new N,Sa=new N,Te=class extends en{constructor(t=new Ee,e=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ma.setScalar(0);for(let c=0,f=a.length;c<f;c++){let m=l[c];m!==0&&(Wl.fromBufferAttribute(a[c],e),o?Ma.addScaledVector(Wl,m):Ma.addScaledVector(Wl.sub(n),m))}n.add(Ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(pa.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(pa,Xh)===null||Ci.origin.distanceToSquared(Xh)>(t.far-t.near)**2))&&(Wh.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(Wh),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,v=h.length;d<v;d++){let g=h[d],_=a[g.materialIndex],y=Math.max(g.start,p.start),x=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=y,T=x;b<T;b+=3){let w=o.getX(b),u=o.getX(b+1),S=o.getX(b+2);i=ba(this,_,t,n,c,f,m,w,u,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=d,_=v;g<_;g+=3){let y=o.getX(g),x=o.getX(g+1),b=o.getX(g+2);i=ba(this,a,t,n,c,f,m,y,x,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,v=h.length;d<v;d++){let g=h[d],_=a[g.materialIndex],y=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=y,T=x;b<T;b+=3){let w=b,u=b+1,S=b+2;i=ba(this,_,t,n,c,f,m,w,u,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=d,_=v;g<_;g+=3){let y=g,x=g+1,b=g+2;i=ba(this,a,t,n,c,f,m,y,x,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Lf(s,t,e,n,i,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===kn,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:s}}function ba(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,ma),s.getVertexAttribute("position",l,ga),s.getVertexAttribute("position",c,_a);let f=Lf(s,t,e,n,ma,ga,_a,Jh);if(f){let m=new N;_s.getBarycoord(Jh,ma,ga,_a,m),i&&(s.getVertexAttribute("uv",o,xa),s.getVertexAttribute("uv",l,va),s.getVertexAttribute("uv",c,ya),f.uv=new rt().addScaledVector(xa,m.x).addScaledVector(va,m.y).addScaledVector(ya,m.z)),r&&(s.getVertexAttribute("uv1",o,xa),s.getVertexAttribute("uv1",l,va),s.getVertexAttribute("uv1",c,ya),f.uv1=new rt().addScaledVector(xa,m.x).addScaledVector(va,m.y).addScaledVector(ya,m.z)),a&&(s.getVertexAttribute("normal",o,qh),s.getVertexAttribute("normal",l,Yh),s.getVertexAttribute("normal",c,Zh),f.normal=new N().addScaledVector(qh,m.x).addScaledVector(Yh,m.y).addScaledVector(Zh,m.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new N,materialIndex:0};_s.getNormal(ma,ga,_a,h.normal),f.face=h,f.barycoord=m}return f}var lr=class extends tn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ce,f=Ce,m,h){super(null,a,o,l,c,f,i,r,m,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends gn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new re,$h=new re,wa=[],Kh=new Bn,Df=new re,qs=new Te,Ys=new ui,Li=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Df)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Kh.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Ys.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,as),$h.multiplyMatrices(n,as),qs.matrixWorld=$h,qs.raycast(t,wa);for(let a=0,o=wa.length;a<o;a++){let l=wa[a];l.instanceId=r,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(i*this.count),i,this.count,bo,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ii=new ui,Nf=new rt(.5,.5),Ea=new N,di=class{constructor(t=new En,e=new En,n=new En,i=new En,r=new En,a=new En){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],m=r[5],h=r[6],p=r[7],d=r[8],v=r[9],g=r[10],_=r[11],y=r[12],x=r[13],b=r[14],T=r[15];if(i[0].setComponents(c-a,p-f,_-d,T-y).normalize(),i[1].setComponents(c+a,p+f,_+d,T+y).normalize(),i[2].setComponents(c+o,p+m,_+v,T+x).normalize(),i[3].setComponents(c-o,p-m,_-v,T-x).normalize(),n)i[4].setComponents(l,h,g,b).normalize(),i[5].setComponents(c-l,p-h,_-g,T-b).normalize();else if(i[4].setComponents(c-l,p-h,_-g,T-b).normalize(),e===mn)i[5].setComponents(c+l,p+h,_+g,T+b).normalize();else if(e===ds)i[5].setComponents(l,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);let e=Nf.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ea.x=i.normal.x>0?t.max.x:t.min.x,Ea.y=i.normal.y>0?t.max.y:t.min.y,Ea.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qh=new re,Ja=class s{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new di),n[i].setFromProjectionMatrix(Qh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new di),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var hr=class extends tn{constructor(t=[],e=ei,n,i,r,a,o,l,c,f){super(t,e,n,i,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fi=class extends tn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends tn{constructor(t,e,n=Rn,i,r,a,o=Ce,l=Ce,c,f=Fn,m=1){if(f!==Fn&&f!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:m};super(h,i,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ur=class extends jn{constructor(t,e=Rn,n=ei,i,r,a=Ce,o=Ce,l,c=Fn){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,n,i,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pi=class s extends Ee{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],m=[],h=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(m,2));function d(v,g,_,y,x,b,T,w,u,S,E){let M=b/u,C=T/S,D=b/2,P=T/2,F=w/2,U=u+1,I=S+1,B=0,V=0,H=new N;for(let X=0;X<I;X++){let $=X*C-P;for(let ht=0;ht<U;ht++){let wt=ht*M-D;H[v]=wt*y,H[g]=$*x,H[_]=F,c.push(H.x,H.y,H.z),H[v]=0,H[g]=0,H[_]=w>0?1:-1,f.push(H.x,H.y,H.z),m.push(ht/u),m.push(1-X/S),B+=1}}for(let X=0;X<S;X++)for(let $=0;$<u;$++){let ht=h+$+U*X,wt=h+$+U*(X+1),Z=h+($+1)+U*(X+1),ot=h+($+1)+U*X;l.push(ht,wt,ot),l.push(wt,Z,ot),V+=6}o.addGroup(p,V,E),p+=V,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ys=class s extends Ee{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],f=e/2,m=Math.PI/2*t,h=e,p=2*m+h,d=n*2+r,v=i+1,g=new N,_=new N;for(let y=0;y<=d;y++){let x=0,b=0,T=0,w=0;if(y<=n){let E=y/n,M=E*Math.PI/2;b=-f-t*Math.cos(M),T=t*Math.sin(M),w=-t*Math.cos(M),x=E*m}else if(y<=n+r){let E=(y-n)/r;b=-f+E*e,T=t,w=0,x=m+E*h}else{let E=(y-n-r)/n,M=E*Math.PI/2;b=f+t*Math.sin(M),T=t*Math.cos(M),w=t*Math.sin(M),x=m+h+E*m}let u=Math.max(0,Math.min(1,x/p)),S=0;y===0?S=-.5/i:y===d&&(S=.5/i);for(let E=0;E<=i;E++){let M=E/i,C=M*Math.PI*2,D=Math.sin(C),P=Math.cos(C);_.x=-T*P,_.y=b,_.z=T*D,o.push(_.x,_.y,_.z),g.set(-T*P,w,T*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+S,u)}if(y>0){let E=(y-1)*v;for(let M=0;M<i;M++){let C=E+M,D=E+M+1,P=y*v+M,F=y*v+M+1;a.push(C,D,P),a.push(D,F,P)}}}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Di=class s extends Ee{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,f=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,h=3;m<=e;m++,h+=3){let p=n+m/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[h]/t+1)/2,f.y=(a[h+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ti=class s extends Ee{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let f=[],m=[],h=[],p=[],d=0,v=[],g=n/2,_=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2));function y(){let b=new N,T=new N,w=0,u=(e-t)/n;for(let S=0;S<=r;S++){let E=[],M=S/r,C=M*(e-t)+t;for(let D=0;D<=i;D++){let P=D/i,F=P*l+o,U=Math.sin(F),I=Math.cos(F);T.x=C*U,T.y=-M*n+g,T.z=C*I,m.push(T.x,T.y,T.z),b.set(U,u,I).normalize(),h.push(b.x,b.y,b.z),p.push(P,1-M),E.push(d++)}v.push(E)}for(let S=0;S<i;S++)for(let E=0;E<r;E++){let M=v[E][S],C=v[E+1][S],D=v[E+1][S+1],P=v[E][S+1];(t>0||E!==0)&&(f.push(M,C,P),w+=3),(e>0||E!==r-1)&&(f.push(C,D,P),w+=3)}c.addGroup(_,w,0),_+=w}function x(b){let T=d,w=new rt,u=new N,S=0,E=b===!0?t:e,M=b===!0?1:-1;for(let D=1;D<=i;D++)m.push(0,g*M,0),h.push(0,M,0),p.push(.5,.5),d++;let C=d;for(let D=0;D<=i;D++){let F=D/i*l+o,U=Math.cos(F),I=Math.sin(F);u.x=E*I,u.y=g*M,u.z=E*U,m.push(u.x,u.y,u.z),h.push(0,M,0),w.x=U*.5+.5,w.y=I*.5*M+.5,p.push(w.x,w.y),d++}for(let D=0;D<i;D++){let P=T+D,F=C+D;b===!0?f.push(F,F+1,P):f.push(F+1,F,P),S+=3}c.addGroup(_,S,b===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ms=class s extends ti{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$a=class s extends Ee{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),f(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new N,b=new N,T=new N;for(let w=0;w<e.length;w+=3)p(e[w+0],x),p(e[w+1],b),p(e[w+2],T),l(x,b,T,y)}function l(y,x,b,T){let w=T+1,u=[];for(let S=0;S<=w;S++){u[S]=[];let E=y.clone().lerp(b,S/w),M=x.clone().lerp(b,S/w),C=w-S;for(let D=0;D<=C;D++)D===0&&S===w?u[S][D]=E:u[S][D]=E.clone().lerp(M,D/C)}for(let S=0;S<w;S++)for(let E=0;E<2*(w-S)-1;E++){let M=Math.floor(E/2);E%2===0?(h(u[S][M+1]),h(u[S+1][M]),h(u[S][M])):(h(u[S][M+1]),h(u[S+1][M+1]),h(u[S+1][M]))}}function c(y){let x=new N;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(y),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function f(){let y=new N;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let b=g(y)/2/Math.PI+.5,T=_(y)/Math.PI+.5;a.push(b,1-T)}d(),m()}function m(){for(let y=0;y<a.length;y+=6){let x=a[y+0],b=a[y+2],T=a[y+4],w=Math.max(x,b,T),u=Math.min(x,b,T);w>.9&&u<.1&&(x<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function p(y,x){let b=y*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function d(){let y=new N,x=new N,b=new N,T=new N,w=new rt,u=new rt,S=new rt;for(let E=0,M=0;E<r.length;E+=9,M+=6){y.set(r[E+0],r[E+1],r[E+2]),x.set(r[E+3],r[E+4],r[E+5]),b.set(r[E+6],r[E+7],r[E+8]),w.set(a[M+0],a[M+1]),u.set(a[M+2],a[M+3]),S.set(a[M+4],a[M+5]),T.copy(y).add(x).add(b).divideScalar(3);let C=g(T);v(w,M+0,y,C),v(u,M+2,x,C),v(S,M+4,b,C)}}function v(y,x,b,T){T<0&&y.x===1&&(a[x]=y.x-1),b.x===0&&b.z===0&&(a[x]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let f=n[i],h=n[i+1]-f,p=(a-f)/h;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new rt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,i=[],r=[],a=[],o=new N,l=new re;for(let p=0;p<=t;p++){let d=p/t;i[p]=this.getTangentAt(d,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,f=Math.abs(i[0].x),m=Math.abs(i[0].y),h=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(oe(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(oe(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],p*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ss=class extends cn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*f-p*m+this.aX,c=h*m+p*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ka=class extends Ss{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,m){let h=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+m)+(l-o)/m;h*=f,p*=f,i(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var jh=new N,tu=new N,Xl=new Lc,ql=new Lc,Yl=new Lc,bs=class extends cn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=i[(o-1)%r]:(tu.subVectors(i[0],i[1]).add(i[0]),c=tu);let m=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?f=i[(o+2)%r]:(jh.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=jh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(m),p),v=Math.pow(m.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(f),p);v<1e-4&&(v=1),d<1e-4&&(d=v),g<1e-4&&(g=v),Xl.initNonuniformCatmullRom(c.x,m.x,h.x,f.x,d,v,g),ql.initNonuniformCatmullRom(c.y,m.y,h.y,f.y,d,v,g),Yl.initNonuniformCatmullRom(c.z,m.z,h.z,f.z,d,v,g)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,m.x,h.x,f.x,this.tension),ql.initCatmullRom(c.y,m.y,h.y,f.y,this.tension),Yl.initCatmullRom(c.z,m.z,h.z,f.z,this.tension));return n.set(Xl.calc(l),ql.calc(l),Yl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function eu(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Uf(s,t){let e=1-s;return e*e*t}function Ff(s,t){return 2*(1-s)*s*t}function Of(s,t){return s*s*t}function Js(s,t,e,n){return Uf(s,t)+Ff(s,e)+Of(s,n)}function Bf(s,t){let e=1-s;return e*e*e*t}function zf(s,t){let e=1-s;return 3*e*e*s*t}function kf(s,t){return 3*(1-s)*s*s*t}function Hf(s,t){return s*s*s*t}function $s(s,t,e,n,i){return Bf(s,t)+zf(s,e)+kf(s,n)+Hf(s,i)}var fr=class extends cn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($s(t,i.x,r.x,a.x,o.x),$s(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends cn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($s(t,i.x,r.x,a.x,o.x),$s(t,i.y,r.y,a.y,o.y),$s(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pr=class extends cn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends cn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mr=class extends cn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,i.x,r.x,a.x),Js(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gr=class extends cn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,i.x,r.x,a.x),Js(t,i.y,r.y,a.y),Js(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],f=i[a>i.length-2?i.length-1:a+1],m=i[a>i.length-3?i.length-1:a+2];return n.set(eu(o,l.x,c.x,f.x,m.x),eu(o,l.y,c.y,f.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new rt().fromArray(i))}return this}},to=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:bs,CubicBezierCurve:fr,CubicBezierCurve3:Qa,EllipseCurve:Ss,LineCurve:pr,LineCurve3:ja,QuadraticBezierCurve:mr,QuadraticBezierCurve3:gr,SplineCurve:_r}),eo=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new to[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new to[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},xr=class extends eo{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pr(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new mr(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new fr(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Ss(t,e,n,i,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ws=class extends xr{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new xr().fromJSON(i))}return this}};function Vf(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=td(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Yf(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let f=o,m=l;for(let h=e;h<i;h+=e){let p=s[h],d=s[h+1];p<o&&(o=p),d<l&&(l=d),p>f&&(f=p),d>m&&(m=d)}c=Math.max(f-o,m-l),c=c!==0?32767/c:0}return vr(r,a,e,o,l,c,0),a}function td(s,t,e,n,i){let r;if(i===sp(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=nu(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=nu(a/n|0,s[a],s[a+1],r);return r&&Es(r,r.next)&&(Mr(r),r=r.next),r}function Ni(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Es(e,e.next)||Re(e.prev,e,e.next)===0)){if(Mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Qf(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Wf(s,n,i,r):Gf(s)){t.push(l.i,s.i,c.i),Mr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Xf(Ni(s),t),vr(s,t,e,n,i,r,2)):a===2&&qf(s,t,e,n,i,r):vr(Ni(s),t,e,n,i,r,1);break}}}function Gf(s){let t=s.prev,e=s,n=s.next;if(Re(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(i,r,a),m=Math.min(o,l,c),h=Math.max(i,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=f&&d.x<=h&&d.y>=m&&d.y<=p&&Zs(i,o,r,l,a,c,d.x,d.y)&&Re(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Wf(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Re(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,f=i.y,m=r.y,h=a.y,p=Math.min(o,l,c),d=Math.min(f,m,h),v=Math.max(o,l,c),g=Math.max(f,m,h),_=jl(p,d,t,e,n),y=jl(v,g,t,e,n),x=s.prevZ,b=s.nextZ;for(;x&&x.z>=_&&b&&b.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=d&&x.y<=g&&x!==i&&x!==a&&Zs(o,f,l,m,c,h,x.x,x.y)&&Re(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=p&&b.x<=v&&b.y>=d&&b.y<=g&&b!==i&&b!==a&&Zs(o,f,l,m,c,h,b.x,b.y)&&Re(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=_;){if(x.x>=p&&x.x<=v&&x.y>=d&&x.y<=g&&x!==i&&x!==a&&Zs(o,f,l,m,c,h,x.x,x.y)&&Re(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=v&&b.y>=d&&b.y<=g&&b!==i&&b!==a&&Zs(o,f,l,m,c,h,b.x,b.y)&&Re(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Xf(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Es(n,i)&&nd(n,e,e.next,i)&&yr(n,i)&&yr(i,n)&&(t.push(n.i,e.i,i.i),Mr(e),Mr(e.next),e=s=i),e=e.next}while(e!==s);return Ni(e)}function qf(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ep(a,o)){let l=id(a,o);a=Ni(a,a.next),l=Ni(l,l.next),vr(a,t,e,n,i,r,0),vr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Yf(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=td(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(tp(c))}i.sort(Zf);for(let r=0;r<i.length;r++)e=Jf(i[r],e);return e}function Zf(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Jf(s,t){let e=$f(s,t);if(!e)return t;let n=id(e,s);return Ni(n,n.next),Ni(e,e.next)}function $f(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Es(s,e))return e;do{if(Es(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let m=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ed(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let m=Math.abs(i-e.y)/(n-e.x);yr(e,s)&&(m<f||m===f&&(e.x>a.x||e.x===a.x&&Kf(a,e)))&&(a=e,f=m)}e=e.next}while(e!==o);return a}function Kf(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function Qf(s,t,e,n){let i=s;do i.z===0&&(i.z=jl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,jf(i)}function jf(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function jl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function tp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ed(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Zs(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&ed(s,t,e,n,i,r,a,o)}function ep(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!np(s,t)&&(yr(s,t)&&yr(t,s)&&ip(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||Es(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Es(s,t){return s.x===t.x&&s.y===t.y}function nd(s,t,e,n){let i=Aa(Re(s,t,e)),r=Aa(Re(s,t,n)),a=Aa(Re(e,n,s)),o=Aa(Re(e,n,t));return!!(i!==r&&a!==o||i===0&&Ta(s,e,t)||r===0&&Ta(s,n,t)||a===0&&Ta(e,s,n)||o===0&&Ta(e,t,n))}function Ta(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Aa(s){return s>0?1:s<0?-1:0}function np(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&nd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function yr(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function ip(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function id(s,t){let e=tc(s.i,s.x,s.y),n=tc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nu(s,t,e,n){let i=tc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sp(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ec=class{static triangulate(t,e,n=2){return Vf(t,e,n)}},An=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];iu(t),su(n,t);let a=t.length;e.forEach(iu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,su(n,e[l]);let o=ec.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function iu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function su(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Sr=class s extends Ee{constructor(t=new ws([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new $t(i,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:rp,x,b=!1,T,w,u,S;if(_){x=_.getSpacedPoints(f),b=!0,h=!1;let Q=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(f,Q),w=new N,u=new N,S=new N}h||(g=0,p=0,d=0,v=0);let E=o.extractPoints(c),M=E.shape,C=E.holes;!An.isClockWise(M)&&(M=M.reverse());for(let Q=0,ut=C.length;Q<ut;Q++){let at=C[Q];An.isClockWise(at)&&(C[Q]=at.reverse())}function P(Q){let at=10000000000000001e-36,At=Q[0];for(let ft=1;ft<=Q.length;ft++){let Vt=ft%Q.length,Dt=Q[Vt],jt=Dt.x-At.x,ne=Dt.y-At.y,Qt=jt*jt+ne*ne,z=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(At.x),Math.abs(At.y)),Ie=at*z*z;if(Qt<=Ie){Q.splice(Vt,1),ft--;continue}At=Dt}}P(M),C.forEach(P);let F=C.length,U=M;for(let Q=0;Q<F;Q++){let ut=C[Q];M=M.concat(ut)}function I(Q,ut,at){return ut||Ht("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ut,at)}let B=M.length;function V(Q,ut,at){let At,ft,Vt,Dt=Q.x-ut.x,jt=Q.y-ut.y,ne=at.x-Q.x,Qt=at.y-Q.y,z=Dt*Dt+jt*jt,Ie=Dt*Qt-jt*ne;if(Math.abs(Ie)>Number.EPSILON){let ie=Math.sqrt(z),ge=Math.sqrt(ne*ne+Qt*Qt),gt=ut.x-jt/ie,ye=ut.y+Dt/ie,Bt=at.x-Qt/ge,Gt=at.y+ne/ge,L=((Bt-gt)*Qt-(Gt-ye)*ne)/(Dt*Qt-jt*ne);At=gt+Dt*L-Q.x,ft=ye+jt*L-Q.y;let A=At*At+ft*ft;if(A<=2)return new rt(At,ft);Vt=Math.sqrt(A/2)}else{let ie=!1;Dt>Number.EPSILON?ne>Number.EPSILON&&(ie=!0):Dt<-Number.EPSILON?ne<-Number.EPSILON&&(ie=!0):Math.sign(jt)===Math.sign(Qt)&&(ie=!0),ie?(At=-jt,ft=Dt,Vt=Math.sqrt(z)):(At=Dt,ft=jt,Vt=Math.sqrt(z/2))}return new rt(At/Vt,ft/Vt)}let H=[];for(let Q=0,ut=U.length,at=ut-1,At=Q+1;Q<ut;Q++,at++,At++)at===ut&&(at=0),At===ut&&(At=0),H[Q]=V(U[Q],U[at],U[At]);let X=[],$,ht=H.concat();for(let Q=0,ut=F;Q<ut;Q++){let at=C[Q];$=[];for(let At=0,ft=at.length,Vt=ft-1,Dt=At+1;At<ft;At++,Vt++,Dt++)Vt===ft&&(Vt=0),Dt===ft&&(Dt=0),$[At]=V(at[At],at[Vt],at[Dt]);X.push($),ht=ht.concat($)}let wt;if(g===0)wt=An.triangulateShape(U,C);else{let Q=[],ut=[];for(let at=0;at<g;at++){let At=at/g,ft=p*Math.cos(At*Math.PI/2),Vt=d*Math.sin(At*Math.PI/2)+v;for(let Dt=0,jt=U.length;Dt<jt;Dt++){let ne=I(U[Dt],H[Dt],Vt);dt(ne.x,ne.y,-ft),At===0&&Q.push(ne)}for(let Dt=0,jt=F;Dt<jt;Dt++){let ne=C[Dt];$=X[Dt];let Qt=[];for(let z=0,Ie=ne.length;z<Ie;z++){let ie=I(ne[z],$[z],Vt);dt(ie.x,ie.y,-ft),At===0&&Qt.push(ie)}At===0&&ut.push(Qt)}}wt=An.triangulateShape(Q,ut)}let Z=wt.length,ot=d+v;for(let Q=0;Q<B;Q++){let ut=h?I(M[Q],ht[Q],ot):M[Q];b?(u.copy(T.normals[0]).multiplyScalar(ut.x),w.copy(T.binormals[0]).multiplyScalar(ut.y),S.copy(x[0]).add(u).add(w),dt(S.x,S.y,S.z)):dt(ut.x,ut.y,0)}for(let Q=1;Q<=f;Q++)for(let ut=0;ut<B;ut++){let at=h?I(M[ut],ht[ut],ot):M[ut];b?(u.copy(T.normals[Q]).multiplyScalar(at.x),w.copy(T.binormals[Q]).multiplyScalar(at.y),S.copy(x[Q]).add(u).add(w),dt(S.x,S.y,S.z)):dt(at.x,at.y,m/f*Q)}for(let Q=g-1;Q>=0;Q--){let ut=Q/g,at=p*Math.cos(ut*Math.PI/2),At=d*Math.sin(ut*Math.PI/2)+v;for(let ft=0,Vt=U.length;ft<Vt;ft++){let Dt=I(U[ft],H[ft],At);dt(Dt.x,Dt.y,m+at)}for(let ft=0,Vt=C.length;ft<Vt;ft++){let Dt=C[ft];$=X[ft];for(let jt=0,ne=Dt.length;jt<ne;jt++){let Qt=I(Dt[jt],$[jt],At);b?dt(Qt.x,Qt.y+x[f-1].y,x[f-1].x+at):dt(Qt.x,Qt.y,m+at)}}}G(),nt();function G(){let Q=i.length/3;if(h){let ut=0,at=B*ut;for(let At=0;At<Z;At++){let ft=wt[At];It(ft[2]+at,ft[1]+at,ft[0]+at)}ut=f+g*2,at=B*ut;for(let At=0;At<Z;At++){let ft=wt[At];It(ft[0]+at,ft[1]+at,ft[2]+at)}}else{for(let ut=0;ut<Z;ut++){let at=wt[ut];It(at[2],at[1],at[0])}for(let ut=0;ut<Z;ut++){let at=wt[ut];It(at[0]+B*f,at[1]+B*f,at[2]+B*f)}}n.addGroup(Q,i.length/3-Q,0)}function nt(){let Q=i.length/3,ut=0;it(U,ut),ut+=U.length;for(let at=0,At=C.length;at<At;at++){let ft=C[at];it(ft,ut),ut+=ft.length}n.addGroup(Q,i.length/3-Q,1)}function it(Q,ut){let at=Q.length;for(;--at>=0;){let At=at,ft=at-1;ft<0&&(ft=Q.length-1);for(let Vt=0,Dt=f+g*2;Vt<Dt;Vt++){let jt=B*Vt,ne=B*(Vt+1),Qt=ut+At+jt,z=ut+ft+jt,Ie=ut+ft+ne,ie=ut+At+ne;_t(Qt,z,Ie,ie)}}}function dt(Q,ut,at){l.push(Q),l.push(ut),l.push(at)}function It(Q,ut,at){kt(Q),kt(ut),kt(at);let At=i.length/3,ft=y.generateTopUV(n,i,At-3,At-2,At-1);Zt(ft[0]),Zt(ft[1]),Zt(ft[2])}function _t(Q,ut,at,At){kt(Q),kt(ut),kt(At),kt(ut),kt(at),kt(At);let ft=i.length/3,Vt=y.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);Zt(Vt[0]),Zt(Vt[1]),Zt(Vt[3]),Zt(Vt[1]),Zt(Vt[2]),Zt(Vt[3])}function kt(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function Zt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ap(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new to[i.type]().fromJSON(i)),new s(n,t.options)}},rp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],f=t[i*3+1];return[new rt(r,a),new rt(o,l),new rt(c,f)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],m=t[n*3+2],h=t[i*3],p=t[i*3+1],d=t[i*3+2],v=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-m),new rt(h,1-d),new rt(v,1-_)]:[new rt(o,1-l),new rt(f,1-m),new rt(p,1-d),new rt(g,1-_)]}};function ap(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ts=class s extends $a{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},br=class s extends Ee{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=oe(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/e,m=new N,h=new rt,p=new N,d=new N,v=new N,g=0,_=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,p.x=_*1,p.y=-g,p.z=_*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,p.x=_*1,p.y=-g,p.z=_*0,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let y=0;y<=e;y++){let x=n+y*f*i,b=Math.sin(x),T=Math.cos(x);for(let w=0;w<=t.length-1;w++){m.x=t[w].x*b,m.y=t[w].y,m.z=t[w].x*T,a.push(m.x,m.y,m.z),h.x=y/e,h.y=w/(t.length-1),o.push(h.x,h.y);let u=l[3*w+0]*b,S=l[3*w+1],E=l[3*w+0]*T;c.push(u,S,E)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let b=x+y*t.length,T=b,w=b+t.length,u=b+t.length+1,S=b+1;r.push(T,w,S),r.push(u,S,w)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var mi=class s extends Ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,f=l+1,m=t/o,h=e/l,p=[],d=[],v=[],g=[];for(let _=0;_<f;_++){let y=_*h-a;for(let x=0;x<c;x++){let b=x*m-r;d.push(b,-y,0),v.push(0,0,1),g.push(x/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let x=y+c*_,b=y+c*(_+1),T=y+1+c*(_+1),w=y+1+c*_;p.push(x,b,w),p.push(b,T,w)}this.setIndex(p),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ui=class s extends Ee{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],m=new N,h=new N,p=[],d=[],v=[],g=[];for(let _=0;_<=n;_++){let y=[],x=_/n,b=a+x*o,T=t*Math.cos(b),w=Math.sqrt(t*t-T*T),u=0;_===0&&a===0?u=.5/e:_===n&&l===Math.PI&&(u=-.5/e);for(let S=0;S<=e;S++){let E=S/e,M=i+E*r;m.x=-w*Math.cos(M),m.y=T,m.z=w*Math.sin(M),d.push(m.x,m.y,m.z),h.copy(m).normalize(),v.push(h.x,h.y,h.z),g.push(E+u,1-x),y.push(c++)}f.push(y)}for(let _=0;_<n;_++)for(let y=0;y<e;y++){let x=f[_][y+1],b=f[_][y],T=f[_+1][y],w=f[_+1][y+1];(_!==0||a>0)&&p.push(x,b,w),(_!==n-1||l<Math.PI)&&p.push(b,T,w)}this.setIndex(p),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fi=class s extends Ee{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],f=[],m=[],h=new N,p=new N,d=new N;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let _=0;_<=i;_++){let y=_/i*r;p.x=(t+e*Math.cos(g))*Math.cos(y),p.y=(t+e*Math.cos(g))*Math.sin(y),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(p,h).normalize(),f.push(d.x,d.y,d.z),m.push(_/i),m.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let _=(i+1)*v+g-1,y=(i+1)*(v-1)+g-1,x=(i+1)*(v-1)+g,b=(i+1)*v+g;l.push(_,y,b),l.push(y,x,b)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var wr=class s extends Ee{constructor(t=new gr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new rt,f=new N,m=[],h=[],p=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),y(),_()}function g(x){f=t.getPointAt(x/e,f);let b=a.normals[x],T=a.binormals[x];for(let w=0;w<=i;w++){let u=w/i*Math.PI*2,S=Math.sin(u),E=-Math.cos(u);l.x=E*b.x+S*T.x,l.y=E*b.y+S*T.y,l.z=E*b.z+S*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,m.push(o.x,o.y,o.z)}}function _(){for(let x=1;x<=e;x++)for(let b=1;b<=i;b++){let T=(i+1)*(x-1)+(b-1),w=(i+1)*x+(b-1),u=(i+1)*x+b,S=(i+1)*(x-1)+b;d.push(T,w,S),d.push(w,u,S)}}function y(){for(let x=0;x<=e;x++)for(let b=0;b<=i;b++)c.x=x/e,c.y=b/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new to[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Vi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(ru(i))i.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ru(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ze(s){let t={};for(let e=0;e<s.length;e++){let n=Vi(s[e]);for(let i in n)t[i]=n[i]}return t}function ru(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function op(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Dc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var sd={clone:Vi,merge:Ze},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new re().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},no=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Er=class extends zn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Lt(16777215),this.specular=new Lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vr,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Dr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sn=class extends zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vr,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Dr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},io=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},so=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function os(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ra(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var gi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends gi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-n;break;case Ql:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*n-e;break;case Ql:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,p=this._weightNext,d=(n-e)/(i-e),v=d*d,g=v*d,_=-h*g+2*h*v-h*d,y=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*d+1,x=(-1-p)*g+(1.5+p)*v+.5*d,b=p*g-p*v;for(let T=0;T!==o;++T)r[T]=_*a[f+T]+y*a[c+T]+x*a[l+T]+b*a[m+T];return r}},ao=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(i-e),m=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*m+a[l+h]*f;return r}},oo=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},lo=class extends gi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let d=(n-e)/(i-e),v=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*d;return r}let h=o*2,p=t-1;for(let d=0;d!==o;++d){let v=a[c+d],g=a[l+d],_=p*h+d*2,y=m[_],x=m[_+1],b=t*h+d*2,T=f[b],w=f[b+1],u=up(n,e,y,T,i);r[d]=rd(u,v,x,w,g)}return r}};function rd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function hp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function up(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=rd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=hp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=os(e,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:os(t.times,Array),values:os(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ra(t.settings)&&(n.settings={inTangents:os(t.settings.inTangents,Array),outTangents:os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case Jl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ra(this.settings)&&(au(this.settings.inTangents,t),au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ra(this.settings)&&(ou(this.settings.inTangents,t),ou(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&ff(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(i)l=!0;else{let m=o*n,h=m-n,p=m+n;for(let d=0;d!==n;++d){let v=e[m+d];if(v!==e[h+d]||v!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[m+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ra(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function au(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function ou(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Ga;var _i=class extends un{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Ks;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};co.prototype.ValueTypeName="color";var ho=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};ho.prototype.ValueTypeName="number";var uo=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let f=c+o;c!==f;c+=4)Le.slerpFlat(r,0,a,c-o,a,c,l);return r}},Tr=class extends un{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends un{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Ks;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};fo.prototype.ValueTypeName="vector";var po=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&i.onStart!==void 0&&i.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,i.onProgress!==void 0&&i.onProgress(f,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return c.push(f,m),this},this.removeHandler=function(f){let m=c.indexOf(f);return m!==-1&&c.splice(m,2),this},this.getHandler=function(f){for(let m=0,h=c.length;m<h;m+=2){let p=c[m],d=c[m+1];if(p.global&&(p.lastIndex=0),p.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ad=new po,mo=class{constructor(t){this.manager=t!==void 0?t:ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rr=class extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zl=new re,lu=new N,cu=new N,go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(lu),cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ds||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ca=new N,Ia=new Le,Dn=new N,Cr=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ca,Ia,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ia,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ca,Ia,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ia,Dn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},hi=new N,hu=new rt,uu=new rt,Qe=class extends Cr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,hu,uu),e.subVectors(uu,hu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ir=class extends Cr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nc=class extends go{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new nc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ls=-90,cs=1,As=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(ls,cs,t,e);i.layers=this.layers,this.add(i);let r=new Qe(ls,cs,t,e);r.layers=this.layers,this.add(r);let a=new Qe(ls,cs,t,e);a.layers=this.layers,this.add(a);let o=new Qe(ls,cs,t,e);o.layers=this.layers,this.add(o);let l=new Qe(ls,cs,t,e);l.layers=this.layers,this.add(l);let c=new Qe(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,h,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},_o=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nc="\\[\\]\\.:\\/",dp=new RegExp("["+Nc+"]","g"),Uc="[^"+Nc+"]",fp="[^"+Nc.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",Uc),mp=/(WCOD+)?/.source.replace("WCOD",fp),gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),_p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),xp=new RegExp("^"+pp+mp+gp+_p+"$"),vp=["material","materials","bones","map"],Pa=["__proto__","constructor","prototype"],ic=class{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dp,"")}static parseTrackName(t){let e=xp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pa.includes(n)||Pa.includes(e.objectIndex)||Pa.includes(i)||Pa.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=ic;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ux=new Float32Array(1);var du=new re,Lr=class{constructor(t,e,n=0,i=1/0){this.ray=new or(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return du.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(du),this}intersectObject(t,e=!0,n=[]){return sc(t,this,n,e),n.sort(fu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)sc(t[i],this,n,e);return n.sort(fu),n}};function fu(s,t){return s.distance-t.distance}function sc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)sc(r[a],t,e,!0)}}var Hc=class Hc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Hc.prototype.isMatrix2=!0;var rc=Hc;function Fc(s,t,e,n){let i=yp(n);switch(e){case Ec:return s*t;case bo:return s*t/i.components*i.byteLength;case wo:return s*t/i.components*i.byteLength;case yi:return s*t*2/i.components*i.byteLength;case Eo:return s*t*2/i.components*i.byteLength;case Tc:return s*t*3/i.components*i.byteLength;case In:return s*t*4/i.components*i.byteLength;case To:return s*t*4/i.components*i.byteLength;case Fr:case Or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Br:case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ro:case Io:return Math.max(s,16)*Math.max(t,8)/4;case Ao:case Co:return Math.max(s,8)*Math.max(t,8)/2;case Po:case Lo:case No:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Do:case kr:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ko:case Qo:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case tl:case el:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Hr:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yp(s){switch(s){case rn:case Mc:return{byteLength:1,components:1};case Is:case Sc:case Cn:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case Rn:case yo:case dn:return{byteLength:4,components:1};case bc:case wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Sp(s){let t=new WeakMap;function e(l,c){let f=l.array,m=l.usage,h=f.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,f,m),l.onUploadCallback();let d;if(f instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)d=s.HALF_FLOAT;else if(f instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=s.SHORT;else if(f instanceof Uint32Array)d=s.UNSIGNED_INT;else if(f instanceof Int32Array)d=s.INT;else if(f instanceof Int8Array)d=s.BYTE;else if(f instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let m=c.array,h=c.updateRanges;if(s.bindBuffer(f,l),h.length===0)s.bufferSubData(f,0,m);else{h.sort(i);let p=0;for(let d=1;d<h.length;d++){let v=h[p],g=h[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,h[p]=g)}h.length=p+1;for(let d=0,v=h.length;d<v;d++){let g=h[d];s.bufferSubData(f,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pm=`#ifdef USE_ANISOTROPY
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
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
#endif`,ym=`uniform sampler2D dfgLUT;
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
}`,Mm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform float backgroundBlurriness;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,H0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,G0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,J0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,j0=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:bp,alphahash_pars_fragment:wp,alphamap_fragment:Ep,alphamap_pars_fragment:Tp,alphatest_fragment:Ap,alphatest_pars_fragment:Rp,aomap_fragment:Cp,aomap_pars_fragment:Ip,batching_pars_vertex:Pp,batching_vertex:Lp,begin_vertex:Dp,beginnormal_vertex:Np,bsdfs:Up,iridescence_fragment:Fp,bumpmap_pars_fragment:Op,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Hp,color_fragment:Vp,color_pars_fragment:Gp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Zp,displacementmap_vertex:Jp,emissivemap_fragment:$p,emissivemap_pars_fragment:Kp,colorspace_fragment:Qp,colorspace_pars_fragment:jp,envmap_fragment:tm,envmap_common_pars_fragment:em,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:am,fog_fragment:om,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:dm,lights_pars_begin:fm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:_m,lights_phong_pars_fragment:xm,lights_physical_fragment:vm,lights_physical_pars_fragment:ym,lights_fragment_begin:Mm,lights_fragment_maps:Sm,lights_fragment_end:bm,lightprobes_pars_fragment:wm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Im,map_particle_fragment:Pm,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:Bm,morphtarget_vertex:zm,normal_fragment_begin:km,normal_fragment_maps:Hm,normal_pars_fragment:Vm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:Jm,opaque_fragment:$m,packing:Km,premultiplied_alpha_fragment:Qm,project_vertex:jm,dithering_fragment:t0,dithering_pars_fragment:e0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:r0,shadowmap_vertex:a0,shadowmask_pars_fragment:o0,skinbase_vertex:l0,skinning_pars_vertex:c0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:d0,specularmap_pars_fragment:f0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:_0,uv_pars_fragment:x0,uv_pars_vertex:v0,uv_vertex:y0,worldpos_vertex:M0,background_vert:S0,background_frag:b0,backgroundCube_vert:w0,backgroundCube_frag:E0,cube_vert:T0,cube_frag:A0,depth_vert:R0,depth_frag:C0,distance_vert:I0,distance_frag:P0,equirect_vert:L0,equirect_frag:D0,linedashed_vert:N0,linedashed_frag:U0,meshbasic_vert:F0,meshbasic_frag:O0,meshlambert_vert:B0,meshlambert_frag:z0,meshmatcap_vert:k0,meshmatcap_frag:H0,meshnormal_vert:V0,meshnormal_frag:G0,meshphong_vert:W0,meshphong_frag:X0,meshphysical_vert:q0,meshphysical_frag:Y0,meshtoon_vert:Z0,meshtoon_frag:J0,points_vert:$0,points_frag:K0,shadow_vert:Q0,shadow_frag:j0,sprite_vert:tg,sprite_frag:eg},Xr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new hr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pi(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Bi});r.uniforms.tEquirect.value=e;let a=new Te(i,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=je),new As(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ol=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new As(1,10,null),this._boxMesh=new Te(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ei||t.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=od(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ll(s,t,e){return new Xr(s,{minFilter:ki,generateMipmaps:t,type:Cn,colorSpace:Qs,depthBuffer:e})}function Ls(s,t,e){return new hn({name:s,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Ve,blending:Bi,depthTest:!1,depthWrite:!1})}function od(s){return Ls(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ld(s){return Ls(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ng=256,cd=256,ig=512,Wc=class{constructor(t){this._cubeMapGenerator=new ol(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(il(6/r),16),ng),o=Math.min(2*a,cd),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ll(a,!1,!1),n.texture.minFilter=je);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sg());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(m.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ei||t.mapping===vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(il(i),cd),ig);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sg(){return Ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Gn={basic:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Ze([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Ze([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Ze([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Ze([Rt.points,Rt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Ze([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Ze([Rt.common,Rt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Ze([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Ze([Rt.sprite,Rt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Ze([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Ze([Rt.lights,Rt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Gn.physical={uniforms:Ze([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var rl={r:0,b:0,g:0},rg=new re,Cd=new Jt;Cd.set(-1,0,0,0,1,0,0,0,1);function ag(s,t,e,n,i,r){let a=new Lt(0),o=i===!0?0:1,l,c,f=null,m=0,h=null,p=new WeakMap,d=null;function v(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let u=w.mapping;(u===ei||u===vi||u===Nr||u===Ur)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(T):w=t.get(w)}return w}function g(T){let w=T.background,u=p.get(T);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},p.set(T,u));let S=T.backgroundBlurriness;if(u.texture!==w||u.version!==w.pmremVersion||u.blurriness!==S){let E=w.image;if(!(E&&(w.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;d===null&&(d=new Wc(s)),u.renderTarget=d.fromTexture(w,S,u.renderTarget),u.texture!==w&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),w.addEventListener("dispose",u.onTextureDispose),u.texture=w),u.version=w.pmremVersion,u.blurriness=S}return u.renderTarget.texture}function _(T){let w=!1,u=v(T);u===null?x(a,o):u&&u.isColor&&(x(u,1),w=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(T,w){let u=v(w);u&&u.isCubeTexture?(c===void 0&&(c=new Te(new pi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Vi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(w.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cd),c.material.toneMapped=he.getTransfer(u.colorSpace)!==pe,(f!==u||m!==u.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,f=u,m=u.version,h=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new Te(new mi(2,2),new hn({name:"BackgroundMaterial",uniforms:Vi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=he.getTransfer(u.colorSpace)!==pe,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(f!==u||m!==u.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,f=u,m=u.version,h=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function x(T,w){T.getRGB(rl,Dc(s)),e.buffers.color.setClear(rl.r,rl.g,rl.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,x(a,o)},render:_,addToRenderList:y,dispose:b}}function og(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(C,D,P,F,U){let I=!1,B=m(C,F,P,D);r!==B&&(r=B,c(r.object)),I=p(C,F,P,U),I&&d(C,F,P,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,b(C,D,P,F),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function f(C){return s.deleteVertexArray(C)}function m(C,D,P,F){let U=F.wireframe===!0,I=n[D.id];I===void 0&&(I={},n[D.id]=I);let B=C.isInstancedMesh===!0?C.id:0,V=I[B];V===void 0&&(V={},I[B]=V);let H=V[P.id];H===void 0&&(H={},V[P.id]=H);let X=H[U];return X===void 0&&(X=h(l()),H[U]=X),X}function h(C){let D=[],P=[],F=[];for(let U=0;U<e;U++)D[U]=0,P[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:F,object:C,attributes:{},index:null}}function p(C,D,P,F){let U=r.attributes,I=D.attributes,B=0,V=P.getAttributes();for(let H in V)if(V[H].location>=0){let $=U[H],ht=I[H];if(ht===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(ht=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(ht=C.instanceColor)),$===void 0||$.attribute!==ht||ht&&$.data!==ht.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function d(C,D,P,F){let U={},I=D.attributes,B=0,V=P.getAttributes();for(let H in V)if(V[H].location>=0){let $=I[H];$===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let ht={};ht.attribute=$,$&&$.data&&(ht.data=$.data),U[H]=ht,B++}r.attributes=U,r.attributesNum=B,r.index=F}function v(){let C=r.newAttributes;for(let D=0,P=C.length;D<P;D++)C[D]=0}function g(C){_(C,0)}function _(C,D){let P=r.newAttributes,F=r.enabledAttributes,U=r.attributeDivisors;P[C]=1,F[C]===0&&(s.enableVertexAttribArray(C),F[C]=1),U[C]!==D&&(s.vertexAttribDivisor(C,D),U[C]=D)}function y(){let C=r.newAttributes,D=r.enabledAttributes;for(let P=0,F=D.length;P<F;P++)D[P]!==C[P]&&(s.disableVertexAttribArray(P),D[P]=0)}function x(C,D,P,F,U,I,B){B===!0?s.vertexAttribIPointer(C,D,P,U,I):s.vertexAttribPointer(C,D,P,F,U,I)}function b(C,D,P,F){v();let U=F.attributes,I=P.getAttributes(),B=D.defaultAttributeValues;for(let V in I){let H=I[V];if(H.location>=0){let X=U[V];if(X===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){let $=X.normalized,ht=X.itemSize,wt=t.get(X);if(wt===void 0)continue;let Z=wt.buffer,ot=wt.type,G=wt.bytesPerElement,nt=ot===s.INT||ot===s.UNSIGNED_INT||X.gpuType===yo;if(X.isInterleavedBufferAttribute){let it=X.data,dt=it.isInterleavedBuffer===!0?it.stride:it.itemSize,It=X.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let _t=0;_t<H.locationSize;_t++)_(H.location+_t,it.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let _t=0;_t<H.locationSize;_t++)g(H.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let _t=0;_t<H.locationSize;_t++)x(H.location+_t,ht/H.locationSize,ot,$,dt*G,(It+ht/H.locationSize*_t)*G,nt)}else{if(X.isInstancedBufferAttribute){for(let it=0;it<H.locationSize;it++)_(H.location+it,X.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let it=0;it<H.locationSize;it++)g(H.location+it);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let it=0;it<H.locationSize;it++)x(H.location+it,ht/H.locationSize,ot,$,ht*G,ht/H.locationSize*it*G,nt)}}else if(B!==void 0){let $=B[V];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(H.location,$);break;case 3:s.vertexAttrib3fv(H.location,$);break;case 4:s.vertexAttrib4fv(H.location,$);break;default:s.vertexAttrib1fv(H.location,$)}}}}y()}function T(){E();for(let C in n){let D=n[C];for(let P in D){let F=D[P];for(let U in F){let I=F[U];for(let B in I)f(I[B].object),delete I[B];delete F[U]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let P in D){let F=D[P];for(let U in F){let I=F[U];for(let B in I)f(I[B].object),delete I[B];delete F[U]}}delete n[C.id]}function u(C){for(let D in n){let P=n[D];for(let F in P){let U=P[F];if(U[C.id]===void 0)continue;let I=U[C.id];for(let B in I)f(I[B].object),delete I[B];delete U[C.id]}}}function S(C){for(let D in n){let P=n[D],F=C.isInstancedMesh===!0?C.id:0,U=P[F];if(U!==void 0){for(let I in U){let B=U[I];for(let V in B)f(B[V].object),delete B[V];delete U[I]}delete P[F],Object.keys(P).length===0&&delete n[D]}}}function E(){M(),a=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:u,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function lg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(s.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let p=0;p<f;p++)h+=c[p];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(u){return!(u!==In&&n.convert(u)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let S=u===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==rn&&u!==dn&&!S&&n.convert(u)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Xt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:b,maxSamples:T,samples:w}}function hg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new En,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let p=m.length!==0||h||n!==0||i;return i=h,n=m.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){e=f(m,h,0)},this.setState=function(m,h,p){let d=m.clippingPlanes,v=m.clipIntersection,g=m.clipShadows,_=s.get(m);if(!i||d===null||d.length===0||r&&!g)r?f(null):c();else{let y=r?0:n,x=y*4,b=_.clippingState||null;l.value=b,b=f(d,h,x,p);for(let T=0;T!==x;++T)b[T]=e[T];_.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,h,p,d){let v=m!==null?m.length:0,g=null;if(v!==0){if(g=l.value,d!==!0||g===null){let _=p+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<_)&&(g=new Float32Array(_));for(let x=0,b=p;x!==v;++x,b+=4)a.copy(m[x]).applyMatrix4(y,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var hd=256,ug=3,dg=20,Id=256,Pd=16,fg=3,pg=new N,mg=new Lt,cl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ol(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=pg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(mg));let g=new As(n,i,f);return g.position.copy(o),g.update(l,t),l.autoClear=m,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=d,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hd,il(t))}_fromTexture(t,e){t.mapping===ei||t.mapping===vi?this._setSize(t.image.length===0?hd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ll(t,!1,!1),n=Math.log2(t)-ug;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gg(),this._integrationMaterial=_g());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-fg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Id*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function gg(){return Ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Id}u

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
	`)}function _g(){return Ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pd}},`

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
	`)}function xg(){return Ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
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
	`)}function vg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Nr||p===Ur)if(t.has(h)){let d=t.get(h).texture;return o(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let v=new Xr(d.height);return v.fromEquirectangularTexture(s,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,d=p===Nr||p===Ur,v=p===ei||p===vi;if(d||v){let g=e.get(h),_=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new cl(s)),g=d?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return d&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new cl(s)),g=d?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function o(h,p){return p===Nr?h.mapping=ei:p===Ur&&(h.mapping=vi),h}function l(h){let p=0,d=6;for(let v=0;v<d;v++)h[v]!==void 0&&p++;return p===d}function c(h){let p=h.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(h){let p=h.target;p.removeEventListener("dispose",f);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:m}}function yg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Un("WebGLRenderer: "+n+" extension not supported."),i}}}function Mg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(d=>delete i[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id],a.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function f(d){let v=d.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function m(d){let v=d.index,g=d.attributes.position,_=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,x=g.count>=65535?Qn:Pi,b=new x(Math.ceil(y/3)*6,1),T=b.array;if(v!==null){let u=v.array;_=v.version;for(let S=0,E=0;S<y;S+=3){let M=u[S+0],C=u[S+1],D=u[S+2];T[E++]=M,T[E++]=C,T[E++]=C,T[E++]=D,T[E++]=D,T[E++]=M}}else{_=g.version;for(let u=0,S=0;u<y;u+=3){let E=u+0,M=u+1,C=u+2;T[S++]=E,T[S++]=M,T[S++]=M,T[S++]=C,T[S++]=C,T[S++]=E}}b.version=_;let w=r.get(d);w&&t.remove(w),r.set(d,b)}function h(d){let v=r.get(d);if(v){let g=d.index;g!==null&&v.version<g.version&&m(d)}else m(d);return r.get(d)}function p(){for(let d in i){let v=i[d].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:h,dispose:p}}function Sg(s,t,e){let n;function i(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,h){s.drawElements(n,h,r,m*a),e.update(h,n,1)}function c(m,h,p){p!==0&&(s.drawElementsInstanced(n,h,r,m*a,p),e.update(h,n,p))}function f(m,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,p);let v=0;for(let g=0;g<p;g++)v+=h[g];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function bg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function wg(s,t,e){let n=new WeakMap,i=new Se;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==m){let E=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;p===!0&&(x=1),d===!0&&(x=2),v===!0&&(x=3);let b=o.attributes.position.count*x,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*T*4*m),u=new nr(w,b,T,m);u.type=dn,u.needsUpdate=!0;let S=x*4;for(let M=0;M<m;M++){let C=g[M],D=_[M],P=y[M],F=b*T*4*M;for(let U=0;U<C.count;U++){let I=U*S;p===!0&&(i.fromBufferAttribute(C,U),w[F+I+0]=i.x,w[F+I+1]=i.y,w[F+I+2]=i.z,w[F+I+3]=0),d===!0&&(i.fromBufferAttribute(D,U),w[F+I+4]=i.x,w[F+I+5]=i.y,w[F+I+6]=i.z,w[F+I+7]=0),v===!0&&(i.fromBufferAttribute(P,U),w[F+I+8]=i.x,w[F+I+9]=i.y,w[F+I+10]=i.z,w[F+I+11]=P.itemSize===4?i.w:1)}}h={count:m,texture:u,size:new rt(b,T)},n.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Eg(s,t,e,n,i){let r=new WeakMap;function a(c){let f=i.render.frame,m=c.geometry,h=t.get(c,m);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Tg={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function Ag(s,t,e,n,i,r){let a=new ln(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ee;f.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new $t([0,2,0,0,2,0],2));let m=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Te(f,m),p=new Ir(-1,1,1,-1,0,1),d=null,v=null,g=!1,_,y=null,x=[],b=!1,T=performance.now();this.setSize=function(w,u){a.setSize(w,u),o!==null&&o.setSize(w,u),l!==null&&l.setSize(w,u);for(let S=0;S<x.length;S++){let E=x[S];E.setSize&&E.setSize(w,u)}},this.setEffects=function(w){x=w,b=x.length>0&&x[0].isRenderPass===!0;let u=a.width,S=a.height;x.length>0&&o===null&&(o=new ln(u,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(u,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&x.some(M=>M.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new jn(u,S),r===!0&&(c.format=Hn,c.type=Hi)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let M=0;M<x.length;M++){let C=x[M];C.setSize&&C.setSize(u,S),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,u){if(g||w.toneMapping===_n&&x.length===0)return!1;if(y=u,u!==null){let S=u.width,E=u.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return b===!1&&w.setRenderTarget(a),_=w.toneMapping,w.toneMapping=_n,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=_,g=!0;let u=performance.now(),S=(u-T)/1e3;T=u;let E=a,M=o;for(let C=0;C<x.length;C++){let D=x[C];D.enabled!==!1&&(D.render(w,M,E,S),D.needsSwap!==!1&&(E=M,M=M===o?l:o))}if(d!==w.outputColorSpace||v!==w.toneMapping){d=w.outputColorSpace,v=w.toneMapping,m.defines={},he.getTransfer(d)===pe&&(m.defines.SRGB_TRANSFER="");let C=Tg[v];C&&(m.defines[C]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=E.texture,w.setRenderTarget(y),w.render(h,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),m.dispose()}}var Ld=new tn,Dd=new jn(1,1),Nd=new ur(1),Ud=new nr,Fd=new Ya,Od=new hr,ud=[],dd=[],fd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function Ds(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=ud[i];if(r===void 0&&(r=new Float32Array(i),ud[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ul(s,t){let e=dd[t];e===void 0&&(e=new Int32Array(t),dd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function Lg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;md.set(n),s.uniformMatrix2fv(this.addr,!1,md),Be(e,n)}}function Dg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;pd.set(n),s.uniformMatrix3fv(this.addr,!1,pd),Be(e,n)}}function Ng(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;fd.set(n),s.uniformMatrix4fv(this.addr,!1,fd),Be(e,n)}}function Ug(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function zg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function Vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function dl(s){return s.version===0&&(s.compareFunction=Cc,s.needsUpdate=!0),s}function Gg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=dl(Dd):r=Ld,e.setTexture2D(t||r,i)}function Wg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Fd,i)}function Xg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=dl(Nd):r=Od,e.setTextureCube(t||r,i)}function qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ud,i)}function Yg(s){switch(s){case 5126:return Rg;case 35664:return Cg;case 35665:return Ig;case 35666:return Pg;case 35674:return Lg;case 35675:return Dg;case 35676:return Ng;case 5124:case 35670:return Ug;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Hg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}function Zg(s,t){s.uniform1fv(this.addr,t)}function Jg(s,t){let e=Ds(t,this.size,2);s.uniform2fv(this.addr,e)}function $g(s,t){let e=Ds(t,this.size,3);s.uniform3fv(this.addr,e)}function Kg(s,t){let e=Ds(t,this.size,4);s.uniform4fv(this.addr,e)}function Qg(s,t){let e=Ds(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function jg(s,t){let e=Ds(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function t_(s,t){let e=Ds(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function e_(s,t){s.uniform1iv(this.addr,t)}function n_(s,t){s.uniform2iv(this.addr,t)}function i_(s,t){s.uniform3iv(this.addr,t)}function s_(s,t){s.uniform4iv(this.addr,t)}function r_(s,t){s.uniform1uiv(this.addr,t)}function a_(s,t){s.uniform2uiv(this.addr,t)}function o_(s,t){s.uniform3uiv(this.addr,t)}function l_(s,t){s.uniform4uiv(this.addr,t)}function c_(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=dl(Dd):a=Ld;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function h_(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Fd,r[a])}function u_(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=dl(Nd):a=Od;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function d_(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Ud,r[a])}function f_(s){switch(s){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return Qg;case 35675:return jg;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}var Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yg(e.type)}},qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f_(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function gd(s,t){s.seq.push(t),s.map[t.id]=t}function p_(s,t,e){let n=s.name,i=n.length;for(Vc.lastIndex=0;;){let r=Vc.exec(n),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){gd(e,c===void 0?new Xc(o,s,t):new qc(o,s,t));break}else{let m=e.map[o];m===void 0&&(m=new Yc(o),gd(e,m)),e=m}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);p_(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function _d(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var m_=37297,g_=0;function __(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var xd=new Jt;function x_(s){he._getMatrix(xd,he.workingColorSpace,s);let t=`mat3( ${xd.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case js:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function vd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+__(s.getShaderSource(t),o)}else return r}function v_(s,t){let e=x_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y_={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[mc]:"ACESFilmic",[_c]:"AgX",[xc]:"Neutral",[gc]:"Custom"};function M_(s,t){let e=y_[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var al=new N;function S_(){he.getLuminanceCoefficients(al);let s=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function w_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Wr(s){return s!==""}function yd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Md(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(s){return s.replace(T_,A_)}function A_(s,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zc(e)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(s){return s.replace(R_,C_)}function C_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var I_={[Oi]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function P_(s){return I_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L_={[vi]:"ENVMAP_MODE_REFRACTION"};function D_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":L_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N_={[Dr]:"ENVMAP_BLENDING_MULTIPLY",[Uu]:"ENVMAP_BLENDING_MIX",[Fu]:"ENVMAP_BLENDING_ADD"};function U_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":N_[s.combine]||"ENVMAP_BLENDING_NONE"}function F_(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=P_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=D_(e),m=U_(e),h=b_(e),p=w_(r),d=i.createProgram(),v,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wr).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wr).join(`
`),g.length>0&&(g+=`
`)):(v=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),g=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?ae.tonemapping_pars_fragment:"",e.toneMapping!==_n?M_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,v_("linearToOutputTexel",e.outputColorSpace),S_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Zc(a),a=yd(a,e),a=Md(a,e),o=Zc(o),o=yd(o,e),o=Md(o,e),a=Sd(a),o=Sd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+v+a,x=_+g+o,b=_d(i,i.VERTEX_SHADER,y),T=_d(i,i.FRAGMENT_SHADER,x);i.attachShader(d,b),i.attachShader(d,T),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function w(M){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(d)||"",D=i.getShaderInfoLog(b)||"",P=i.getShaderInfoLog(T)||"",F=C.trim(),U=D.trim(),I=P.trim(),B=!0,V=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,b,T);else{let H=vd(i,b,"vertex"),X=vd(i,T,"fragment");Ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+H+`
`+X)}else F!==""?Xt("WebGLProgram: Program Info Log:",F):(U===""||I==="")&&(V=!1);V&&(M.diagnostics={runnable:B,programLog:F,vertexShader:{log:U,prefix:v},fragmentShader:{log:I,prefix:g}})}i.deleteShader(b),i.deleteShader(T),u=new Ps(i,d),S=E_(i,d)}let u;this.getUniforms=function(){return u===void 0&&w(this),u};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(d,m_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=T,this}var O_=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $c(t),e.set(t,n)),n}},$c=class{constructor(t){this.id=O_++,this.code=t,this.usedTimes=0}};function B_(s){return s===yi||s===kr||s===Hr}function z_(s,t,e,n,i,r){let a=new ms,o=new Jc,l=new Set,c=[],f=new Map,m=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(u){return l.add(u),u===0?"uv":`uv${u}`}function d(u,S,E,M,C,D){let P=M.fog,F=C.geometry,U=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?M.environment:null,I=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,B=t.get(u.envMap||U,I),V=h[u.type],H=n.precision;u.precision!==null&&(H=n.getMaxPrecision(u.precision),H!==u.precision&&Xt("WebGLProgram.getParameters:",u.precision,"not supported, using",H,"instead."));let X=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=X!==void 0?X.length:0,ht=0;F.morphAttributes.position!==void 0&&(ht=1),F.morphAttributes.normal!==void 0&&(ht=2),F.morphAttributes.color!==void 0&&(ht=3);let wt,Z,ot,G;if(V){let Tt=Gn[V];wt=Tt.vertexShader,Z=Tt.fragmentShader}else{wt=u.vertexShader,Z=u.fragmentShader;let Tt=o.getVertexShaderStage(u),se=o.getFragmentShaderStage(u);o.update(u,Tt,se),ot=Tt.id,G=se.id}let nt=s.getRenderTarget(),it=s.state.buffers.depth.getReversed(),dt=C.isInstancedMesh===!0,It=C.isBatchedMesh===!0,_t=!!u.map,kt=!!u.matcap,Zt=!!B,Q=Zt&&B.isPMREMTexture===!0,ut=!!u.aoMap,at=!!u.lightMap,At=!!u.bumpMap&&u.wireframe===!1,ft=!!u.normalMap,Vt=!!u.displacementMap,Dt=!!u.emissiveMap,jt=!!u.metalnessMap,ne=!!u.roughnessMap,Qt=u.anisotropy>0,z=u.clearcoat>0,Ie=u.diffuseRoughness>0,ie=u.dispersion>0,ge=u.retroreflectivity>0,gt=u.iridescence>0,ye=u.sheen>0,Bt=u.transmission>0,Gt=Qt&&!!u.anisotropyMap,L=z&&!!u.clearcoatMap,A=z&&!!u.clearcoatNormalMap,W=z&&!!u.clearcoatRoughnessMap,st=Ie&&!!u.diffuseRoughnessMap,et=gt&&!!u.iridescenceMap,xt=gt&&!!u.iridescenceThicknessMap,yt=ye&&!!u.sheenColorMap,j=ye&&!!u.sheenRoughnessMap,tt=!!u.specularMap,vt=!!u.specularColorMap,Pt=!!u.specularIntensityMap,O=Bt&&!!u.transmissionMap,K=Bt&&!!u.thicknessMap,lt=!!u.gradientMap,pt=!!u.alphaMap,bt=u.alphaTest>0,Et=!!u.alphaHash,Wt=!!u.extensions,ct=_n;u.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ct=s.toneMapping);let te=Q?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ot={shaderID:V,shaderType:u.type,shaderName:u.name,vertexShader:wt,fragmentShader:Z,defines:u.defines,customVertexShaderID:ot,customFragmentShaderID:G,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:H,batching:It,batchingColor:It&&C._colorsTexture!==null,instancing:dt,instancingColor:dt&&C.instanceColor!==null,instancingMorph:dt&&C.morphTexture!==null,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:_t,matcap:kt,envMap:Zt,envMapMode:Zt&&B.mapping,envMapPMREM:Q,envMapMaxLod:Q?te.length-1:null,envMapSize:Q?te[0].width:null,aoMap:ut,lightMap:at,bumpMap:At,normalMap:ft,displacementMap:Vt,emissiveMap:Dt,normalMapObjectSpace:ft&&u.normalMapType===zu,normalMapTangentSpace:ft&&u.normalMapType===Vr,packedNormalMap:ft&&u.normalMapType===Vr&&B_(u.normalMap.format),metalnessMap:jt,roughnessMap:ne,anisotropy:Qt,anisotropyMap:Gt,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:Ie,diffuseRoughnessMap:st,dispersion:ie,retroreflection:ge,iridescence:gt,iridescenceMap:et,iridescenceThicknessMap:xt,sheen:ye,sheenColorMap:yt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:vt,specularIntensityMap:Pt,transmission:Bt,transmissionMap:O,thicknessMap:K,gradientMap:lt,opaque:u.transparent===!1&&u.blending===Cs&&u.alphaToCoverage===!1,alphaMap:pt,alphaTest:bt,alphaHash:Et,combine:u.combine,mapUv:_t&&p(u.map.channel),aoMapUv:ut&&p(u.aoMap.channel),lightMapUv:at&&p(u.lightMap.channel),bumpMapUv:At&&p(u.bumpMap.channel),normalMapUv:ft&&p(u.normalMap.channel),displacementMapUv:Vt&&p(u.displacementMap.channel),emissiveMapUv:Dt&&p(u.emissiveMap.channel),metalnessMapUv:jt&&p(u.metalnessMap.channel),roughnessMapUv:ne&&p(u.roughnessMap.channel),anisotropyMapUv:Gt&&p(u.anisotropyMap.channel),clearcoatMapUv:L&&p(u.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(u.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(u.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(u.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&p(u.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(u.sheenRoughnessMap.channel),specularMapUv:tt&&p(u.specularMap.channel),specularColorMapUv:vt&&p(u.specularColorMap.channel),specularIntensityMapUv:Pt&&p(u.specularIntensityMap.channel),transmissionMapUv:O&&p(u.transmissionMap.channel),thicknessMapUv:K&&p(u.thicknessMap.channel),alphaMapUv:pt&&p(u.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ft||Qt),vertexNormals:!!F.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(_t||pt),fog:!!P,useFog:u.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||F.attributes.normal===void 0&&ft===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:it,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ht,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:_t&&u.map.isVideoTexture===!0&&he.getTransfer(u.map.colorSpace)===pe,decodeVideoTextureEmissive:Dt&&u.emissiveMap.isVideoTexture===!0&&he.getTransfer(u.emissiveMap.colorSpace)===pe,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Ye,flipSided:u.side===Ve,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Wt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&u.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function v(u){let S=[];if(u.shaderID?S.push(u.shaderID):(S.push(u.customVertexShaderID),S.push(u.customFragmentShaderID)),u.defines!==void 0)for(let E in u.defines)S.push(E),S.push(u.defines[E]);return u.isRawShaderMaterial===!1&&(g(S,u),_(S,u)),S.push(u.customProgramCacheKey),S.join()}function g(u,S){u.push(S.precision),u.push(S.outputColorSpace),u.push(S.envMapMode),u.push(S.envMapPMREM),u.push(S.envMapMaxLod),u.push(S.envMapSize),u.push(S.mapUv),u.push(S.alphaMapUv),u.push(S.lightMapUv),u.push(S.aoMapUv),u.push(S.bumpMapUv),u.push(S.normalMapUv),u.push(S.displacementMapUv),u.push(S.emissiveMapUv),u.push(S.metalnessMapUv),u.push(S.roughnessMapUv),u.push(S.anisotropyMapUv),u.push(S.clearcoatMapUv),u.push(S.clearcoatNormalMapUv),u.push(S.clearcoatRoughnessMapUv),u.push(S.diffuseRoughnessMapUv),u.push(S.iridescenceMapUv),u.push(S.iridescenceThicknessMapUv),u.push(S.sheenColorMapUv),u.push(S.sheenRoughnessMapUv),u.push(S.specularMapUv),u.push(S.specularColorMapUv),u.push(S.specularIntensityMapUv),u.push(S.transmissionMapUv),u.push(S.thicknessMapUv),u.push(S.combine),u.push(S.fogExp2),u.push(S.sizeAttenuation),u.push(S.morphTargetsCount),u.push(S.numSunLights),u.push(S.numDirLights),u.push(S.numPointLights),u.push(S.numSpotLights),u.push(S.numSpotLightMaps),u.push(S.numHemiLights),u.push(S.numRectAreaLights),u.push(S.numSunLightShadows),u.push(S.numDirLightShadows),u.push(S.numPointLightShadows),u.push(S.numSpotLightShadows),u.push(S.numSpotLightShadowsWithMaps),u.push(S.numLightProbeGrids),u.push(S.shadowMapType),u.push(S.toneMapping),u.push(S.numClippingPlanes),u.push(S.numClipIntersection),u.push(S.depthPacking)}function _(u,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function y(u){let S=h[u.type],E;if(S){let M=Gn[S];E=sd.clone(M.uniforms)}else E=u.uniforms;return E}function x(u,S){let E=f.get(S);return E!==void 0?++E.usedTimes:(E=new F_(s,S,u,i),c.push(E),f.set(S,E)),E}function b(u){if(--u.usedTimes===0){let S=c.indexOf(u);c[S]=c[c.length-1],c.pop(),f.delete(u.cacheKey),u.destroy()}}function T(u){o.remove(u)}function w(){o.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:y,acquireProgram:x,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:w}}function k_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function H_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function wd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ed(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,d,v,g,_){let y=s[t];return y===void 0?(y={id:h.id,object:h,geometry:p,material:d,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:_},s[t]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=d,y.materialVariant=a(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=g,y.group=_),t++,y}function l(h,p,d,v,g,_,y){y.reversedDepth===!0&&(g=-g);let x=o(h,p,d,v,g,_);d.transmission>0?n.push(x):d.transparent===!0?i.push(x):e.push(x)}function c(h,p,d,v,g,_){let y=o(h,p,d,v,g,_);d.transmission>0?n.unshift(y):d.transparent===!0?i.unshift(y):e.unshift(y)}function f(h,p){e.length>1&&e.sort(h||H_),n.length>1&&n.sort(p||wd),i.length>1&&i.sort(p||wd)}function m(){for(let h=t,p=s.length;h<p;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:m,sort:f}}function V_(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ed,s.set(n,[a])):i>=r.length?(a=new Ed,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function G_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Lt};break;case"SpotLight":e={position:new N,direction:new N,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function W_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var X_=0;function q_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Y_(s){let t=new G_,e=W_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new re,a=new re;function o(c){let f=0,m=0,h=0,p=0,d=0,v=0,g=0,_=0,y=0,x=0,b=0,T=0,w=0,u=0,S=0,E=0;c.sort(q_);for(let C=0,D=c.length;C<D;C++){let P=c[C],F=P.color,U=P.intensity,I=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===yi?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=F.r*U,m+=F.g*U,h+=F.b*U;else if(P.isSunLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,X=e.get(P);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[d]=X,n.sunShadowMap[d]=B;let $=H.getViewportCount();for(let ht=0;ht<$;ht++)n.sunShadowMatrix[v+ht]=H.getMatrix(ht),n.sunShadowCascade[v+ht]=H._cascadeData[ht];v+=$,d++}n.sun[p]=V,p++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,X=e.get(P);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=P.shadow.matrix,T++}n.directional[g]=V,g++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(F).multiplyScalar(U),V.distance=I,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[y]=V;let H=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,H.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[y]=H.matrix,P.castShadow){let X=e.get(P);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=B,u++}y++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(F).multiplyScalar(U),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=V,x++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let H=P.shadow,X=e.get(P);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=P.shadow.matrix,w++}n.point[_]=V,_++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(U),V.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[b]=V,b++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=h;let M=n.hash;(M.sunLength!==p||M.directionalLength!==g||M.pointLength!==_||M.spotLength!==y||M.rectAreaLength!==x||M.hemiLength!==b||M.numSunShadows!==d||M.numDirectionalShadows!==T||M.numPointShadows!==w||M.numSpotShadows!==u||M.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=x,n.point.length=_,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,M.sunLength=p,M.directionalLength=g,M.pointLength=_,M.spotLength=y,M.rectAreaLength=x,M.hemiLength=b,M.numSunShadows=d,M.numDirectionalShadows=T,M.numPointShadows=w,M.numSpotShadows=u,M.numSpotMaps=S,n.version=X_++)}function l(c,f){let m=0,h=0,p=0,d=0,v=0,g=0,_=f.matrixWorldInverse;for(let y=0,x=c.length;y<x;y++){let b=c[y];if(b.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(_),m++}else if(b.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),h++}else if(b.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),d++}else if(b.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),p++}else if(b.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function Td(s){let t=new Y_(s),e=[],n=[],i=[];function r(m){f.camera=m,e.length=0,n.length=0,i.length=0}function a(m){m.isLightProbeGrid?i.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),i.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function c(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Z_(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Td(s),t.set(i,[o])):r>=a.length?(o=new Td(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`,K_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Q_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ad=new re,Gr=new N,Gc=new N;function j_(s,t,e){let n=new di,i=new rt,r=new rt,a=new Se,o=new io,l=new so,c={},f=e.maxTextureSize,m={[kn]:Ve,[Ve]:kn,[Ye]:Ye},h=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:J_,fragmentShader:$_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let d=new Ee;d.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Te(d,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oi;let _=this.type;this.render=function(w,u,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===gu&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oi);let E=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Bi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=_!==this.type;P&&u.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(U=>U.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,U=w.length;F<U;F++){let I=w[F],B=I.shadow;if(B===void 0){Xt("WebGLShadowMap:",I,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let V=B.getFrameExtents();i.multiply(V),r.copy(B.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/V.x),i.x=r.x*V.x,B.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/V.y),i.y=r.y*V.y,B.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Rs){if(I.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ln(i.x,i.y,{format:yi,type:Cn,minFilter:je,magFilter:je,generateMipmaps:!1}),B.map.texture.name=I.name+".shadowMap",B.map.depthTexture=new jn(i.x,i.y,dn),B.map.depthTexture.name=I.name+".shadowMapDepth",B.map.depthTexture.format=Fn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ce,B.map.depthTexture.magFilter=Ce}else I.isPointLight?(B.map=new Xr(i.x),B.map.depthTexture=new ur(i.x,Rn)):(B.map=new ln(i.x,i.y),B.map.depthTexture=new jn(i.x,i.y,Rn)),B.map.depthTexture.name=I.name+".shadowMap",B.map.depthTexture.format=Fn,this.type===Oi?(B.map.depthTexture.compareFunction=H?Rc:Ac,B.map.depthTexture.minFilter=je,B.map.depthTexture.magFilter=je):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ce,B.map.depthTexture.magFilter=Ce);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();I.isPointLight!==!0&&B.updateMatrices(I,S);let $=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let ht=0;ht<X;ht++){let wt=B.getCamera(ht);if(I.isPointLight){let Z=B.camera,ot=B.matrix,G=I.distance||Z.far;G!==Z.far&&(Z.far=G,Z.updateProjectionMatrix()),Gr.setFromMatrixPosition(I.matrixWorld),Z.position.copy(Gr),Gc.copy(Z.position),Gc.add(K_[ht]),Z.up.copy(Q_[ht]),Z.lookAt(Gc),Z.updateMatrixWorld(),ot.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Ad.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ad,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,ht),s.clear();else{ht===0&&(s.setRenderTarget(B.map),s.clear());let Z=B.getViewport(ht);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}n=B.getFrustum(ht),b(u,S,wt,I,$,this.type)}B.isPointLightShadow!==!0&&this.type===Rs&&y(B,S),B.needsUpdate=!1}_=this.type,g.needsUpdate=!1,s.setRenderTarget(E,M,C)};function y(w,u){let S=t.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ln(i.x,i.y,{format:yi,type:Cn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(u,null,S,h,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(u,null,S,p,v,null)}function x(w,u,S,E){let M=null,C=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=S.isPointLight===!0?l:o,s.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let D=M.uuid,P=u.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let U=F[P];U===void 0&&(U=M.clone(),F[P]=U,u.addEventListener("dispose",T)),M=U}if(M.visible=u.visible,M.wireframe=u.wireframe,E===Rs?M.side=u.shadowSide!==null?u.shadowSide:u.side:M.side=u.shadowSide!==null?u.shadowSide:m[u.side],M.alphaMap=u.alphaMap,M.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,M.map=u.map,M.clipShadows=u.clipShadows,M.clippingPlanes=u.clippingPlanes,M.clipIntersection=u.clipIntersection,M.displacementMap=u.displacementMap,M.displacementScale=u.displacementScale,M.displacementBias=u.displacementBias,M.wireframeLinewidth=u.wireframeLinewidth,M.linewidth=u.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=s.properties.get(M);D.light=S}return M}function b(w,u,S,E,M,C){if(w.visible===!1)return;if(w.layers.test(M)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Rs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let F=t.update(w),U=w.material;if(Array.isArray(U)){let I=F.groups;for(let B=0,V=I.length;B<V;B++){let H=I[B],X=U[H.materialIndex];if(X&&X.visible){let $=x(w,X,E,C);w.onBeforeShadow(s,w,u,S,F,$,H),s.renderBufferDirect(S,null,F,$,w,H),w.onAfterShadow(s,w,u,S,F,$,H)}}}else if(U.visible){let I=x(w,U,E,C);w.onBeforeShadow(s,w,u,S,F,I,null),s.renderBufferDirect(S,null,F,I,w,null),w.onAfterShadow(s,w,u,S,F,I,null)}}let P=w.children;for(let F=0,U=P.length;F<U;F++)b(P[F],u,S,E,M,C)}function T(w){w.target.removeEventListener("dispose",T);for(let S in c){let E=c[S],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}function tx(s,t){function e(){let O=!1,K=new Se,lt=null,pt=new Se(0,0,0,0);return{setMask:function(bt){lt!==bt&&!O&&(s.colorMask(bt,bt,bt,bt),lt=bt)},setLocked:function(bt){O=bt},setClear:function(bt,Et,Wt,ct,te){te===!0&&(bt*=ct,Et*=ct,Wt*=ct),K.set(bt,Et,Wt,ct),pt.equals(K)===!1&&(s.clearColor(bt,Et,Wt,ct),pt.copy(K))},reset:function(){O=!1,lt=null,pt.set(-1,0,0,0)}}}function n(){let O=!1,K=!1,lt=null,pt=null,bt=null;return{setReversed:function(Et){if(K!==Et){let Wt=t.get("EXT_clip_control");Et?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),K=Et;let ct=bt;bt=null,this.setClear(ct)}},getReversed:function(){return K},setTest:function(Et){Et?it(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(Et){lt!==Et&&!O&&(s.depthMask(Et),lt=Et)},setFunc:function(Et){if(K&&(Et=Ju[Et]),pt!==Et){switch(Et){case Na:s.depthFunc(s.NEVER);break;case Ua:s.depthFunc(s.ALWAYS);break;case Fa:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case Oa:s.depthFunc(s.EQUAL);break;case Ba:s.depthFunc(s.GEQUAL);break;case za:s.depthFunc(s.GREATER);break;case ka:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=Et}},setLocked:function(Et){O=Et},setClear:function(Et){bt!==Et&&(bt=Et,K&&(Et=1-Et),s.clearDepth(Et))},reset:function(){O=!1,lt=null,pt=null,bt=null,K=!1}}}function i(){let O=!1,K=null,lt=null,pt=null,bt=null,Et=null,Wt=null,ct=null,te=null;return{setTest:function(Ot){O||(Ot?it(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(Ot){K!==Ot&&!O&&(s.stencilMask(Ot),K=Ot)},setFunc:function(Ot,Tt,se){(lt!==Ot||pt!==Tt||bt!==se)&&(s.stencilFunc(Ot,Tt,se),lt=Ot,pt=Tt,bt=se)},setOp:function(Ot,Tt,se){(Et!==Ot||Wt!==Tt||ct!==se)&&(s.stencilOp(Ot,Tt,se),Et=Ot,Wt=Tt,ct=se)},setLocked:function(Ot){O=Ot},setClear:function(Ot){te!==Ot&&(s.clearStencil(Ot),te=Ot)},reset:function(){O=!1,K=null,lt=null,pt=null,bt=null,Et=null,Wt=null,ct=null,te=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,f={},m={},h={},p=new WeakMap,d=[],v=null,g=!1,_=null,y=null,x=null,b=null,T=null,w=null,u=null,S=new Lt(0,0,0),E=0,M=!1,C=null,D=null,P=null,F=null,U=null,I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,V=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=V>=2);let X=null,$={},ht=s.getParameter(s.SCISSOR_BOX),wt=s.getParameter(s.VIEWPORT),Z=new Se().fromArray(ht),ot=new Se().fromArray(wt);function G(O,K,lt,pt){let bt=new Uint8Array(4),Et=s.createTexture();s.bindTexture(O,Et),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<lt;Wt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(K+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return Et}let nt={};nt[s.TEXTURE_2D]=G(s.TEXTURE_2D,s.TEXTURE_2D,1),nt[s.TEXTURE_CUBE_MAP]=G(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[s.TEXTURE_2D_ARRAY]=G(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),nt[s.TEXTURE_3D]=G(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(s.DEPTH_TEST),a.setFunc(us),ft(!1),Vt(ac),it(s.CULL_FACE),at(Bi);function it(O){f[O]!==!0&&(s.enable(O),f[O]=!0)}function dt(O){f[O]!==!1&&(s.disable(O),f[O]=!1)}function It(O,K){return O===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===K&&h[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),h[s.DRAW_FRAMEBUFFER]=K,h[s.READ_FRAMEBUFFER]=K,!0):h[O]===K?!1:(s.bindFramebuffer(O,K),h[O]=K,!0)}function _t(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),h[O]||null}function kt(O,K){let lt=d,pt=!1;if(O){lt=p.get(K),lt===void 0&&(lt=[],p.set(K,lt));let bt=O.textures;if(lt.length!==bt.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,Wt=bt.length;Et<Wt;Et++)lt[Et]=s.COLOR_ATTACHMENT0+Et;lt.length=bt.length,pt=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,pt=!0);pt&&s.drawBuffers(lt)}function Zt(O){return v!==O?(s.useProgram(O),v=O,!0):!1}let Q={[zi]:s.FUNC_ADD,[xu]:s.FUNC_SUBTRACT,[vu]:s.FUNC_REVERSE_SUBTRACT};Q[yu]=s.MIN,Q[Mu]=s.MAX;let ut={[Su]:s.ZERO,[bu]:s.ONE,[wu]:s.SRC_COLOR,[hc]:s.SRC_ALPHA,[Iu]:s.SRC_ALPHA_SATURATE,[Ru]:s.DST_COLOR,[Tu]:s.DST_ALPHA,[Eu]:s.ONE_MINUS_SRC_COLOR,[uc]:s.ONE_MINUS_SRC_ALPHA,[Cu]:s.ONE_MINUS_DST_COLOR,[Au]:s.ONE_MINUS_DST_ALPHA,[Pu]:s.CONSTANT_COLOR,[Lu]:s.ONE_MINUS_CONSTANT_COLOR,[Du]:s.CONSTANT_ALPHA,[Nu]:s.ONE_MINUS_CONSTANT_ALPHA};function at(O,K,lt,pt,bt,Et,Wt,ct,te,Ot){if(O===Bi){g===!0&&(dt(s.BLEND),g=!1);return}if(g===!1&&(it(s.BLEND),g=!0),O!==_u){if(O!==_||Ot!==M){if((y!==zi||T!==zi)&&(s.blendEquation(s.FUNC_ADD),y=zi,T=zi),Ot)switch(O){case Cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oc:s.blendFunc(s.ONE,s.ONE);break;case lc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ht("WebGLState: Invalid blending: ",O);break}else switch(O){case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case lc:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",O);break}x=null,b=null,w=null,u=null,S.set(0,0,0),E=0,_=O,M=Ot}return}bt=bt||K,Et=Et||lt,Wt=Wt||pt,(K!==y||bt!==T)&&(s.blendEquationSeparate(Q[K],Q[bt]),y=K,T=bt),(lt!==x||pt!==b||Et!==w||Wt!==u)&&(s.blendFuncSeparate(ut[lt],ut[pt],ut[Et],ut[Wt]),x=lt,b=pt,w=Et,u=Wt),(ct.equals(S)===!1||te!==E)&&(s.blendColor(ct.r,ct.g,ct.b,te),S.copy(ct),E=te),_=O,M=!1}function At(O,K){O.side===Ye?dt(s.CULL_FACE):it(s.CULL_FACE);let lt=O.side===Ve;K&&(lt=!lt),ft(lt),O.blending===Cs&&O.transparent===!1?at(Bi):at(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let pt=O.stencilWrite;o.setTest(pt),pt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),jt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(O){C!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),C=O)}function Vt(O){O!==pu?(it(s.CULL_FACE),O!==D&&(O===ac?s.cullFace(s.BACK):O===mu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),D=O}function Dt(O){O!==P&&(B&&s.lineWidth(O),P=O)}function jt(O,K,lt){O?(it(s.POLYGON_OFFSET_FILL),(F!==K||U!==lt)&&(F=K,U=lt,a.getReversed()&&(K=-K,lt=-lt),s.polygonOffset(K,lt))):dt(s.POLYGON_OFFSET_FILL)}function ne(O){O?it(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function Qt(O){O===void 0&&(O=s.TEXTURE0+I-1),X!==O&&(s.activeTexture(O),X=O)}function z(O,K,lt){lt===void 0&&(X===null?lt=s.TEXTURE0+I-1:lt=X);let pt=$[lt];pt===void 0&&(pt={type:void 0,texture:void 0},$[lt]=pt),(pt.type!==O||pt.texture!==K)&&(X!==lt&&(s.activeTexture(lt),X=lt),s.bindTexture(O,K||nt[O]),pt.type=O,pt.texture=K)}function Ie(){let O=$[X];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ie(){try{s.compressedTexImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function ge(){try{s.compressedTexImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function gt(){try{s.texSubImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function ye(){try{s.texSubImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function L(){try{s.texStorage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function A(){try{s.texStorage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function W(){try{s.texImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function st(){try{s.texImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function et(O){return m[O]!==void 0?m[O]:s.getParameter(O)}function xt(O,K){m[O]!==K&&(s.pixelStorei(O,K),m[O]=K)}function yt(O){Z.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function j(O){ot.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ot.copy(O))}function tt(O,K){let lt=c.get(K);lt===void 0&&(lt=new WeakMap,c.set(K,lt));let pt=lt.get(O);pt===void 0&&(pt=s.getUniformBlockIndex(K,O.name),s.uniformBlockBinding(K,pt,pt),lt.set(O,pt))}function vt(O,K,lt){let bt=c.get(K).get(O);l[bt]!==lt&&(s.bindBufferBase(s.UNIFORM_BUFFER,bt,lt),l[bt]=lt)}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),f={},m={},X=null,$={},h={},l={},p=new WeakMap,d=[],v=null,g=!1,_=null,y=null,x=null,b=null,T=null,w=null,u=null,S=new Lt(0,0,0),E=0,M=!1,C=null,D=null,P=null,F=null,U=null,Z.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:dt,bindFramebuffer:It,getBoundFramebuffer:_t,drawBuffers:kt,useProgram:Zt,setBlending:at,setMaterial:At,setFlipSided:ft,setCullFace:Vt,setLineWidth:Dt,setPolygonOffset:jt,setScissorTest:ne,activeTexture:Qt,bindTexture:z,unbindTexture:Ie,compressedTexImage2D:ie,compressedTexImage3D:ge,texImage2D:W,texImage3D:st,pixelStorei:xt,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:vt,texStorage2D:L,texStorage3D:A,texSubImage2D:gt,texSubImage3D:ye,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Gt,scissor:yt,viewport:j,reset:Pt}}function ex(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,f=new WeakMap,m=new Set,h,p=new WeakMap,d=new Set,v=new FinalizationRegistry(L=>d.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,A){return g?new OffscreenCanvas(L,A):tr("canvas")}function y(L,A,W){let st=1,et=Gt(L);if((et.width>W||et.height>W)&&(st=W/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xt=Math.floor(st*et.width),yt=Math.floor(st*et.height);h===void 0&&(h=_(xt,yt));let j=A?_(xt,yt):h;return j.width=xt,j.height=yt,j.getContext("2d").drawImage(L,0,0,xt,yt),Xt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+xt+"x"+yt+")."),j}else return"data"in L&&Xt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),L;return L}function x(L){return L.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){s.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(L,A,W,st,et,xt=!1){if(L!==null){if(s[L]!==void 0)return s[L];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let yt;st&&(yt=t.get("EXT_texture_norm16"),yt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=A;if(A===s.RED&&(W===s.FLOAT&&(j=s.R32F),W===s.HALF_FLOAT&&(j=s.R16F),W===s.UNSIGNED_BYTE&&(j=s.R8),W===s.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),W===s.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),A===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.R8UI),W===s.UNSIGNED_SHORT&&(j=s.R16UI),W===s.UNSIGNED_INT&&(j=s.R32UI),W===s.BYTE&&(j=s.R8I),W===s.SHORT&&(j=s.R16I),W===s.INT&&(j=s.R32I)),A===s.RG&&(W===s.FLOAT&&(j=s.RG32F),W===s.HALF_FLOAT&&(j=s.RG16F),W===s.UNSIGNED_BYTE&&(j=s.RG8),W===s.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),W===s.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RG8UI),W===s.UNSIGNED_SHORT&&(j=s.RG16UI),W===s.UNSIGNED_INT&&(j=s.RG32UI),W===s.BYTE&&(j=s.RG8I),W===s.SHORT&&(j=s.RG16I),W===s.INT&&(j=s.RG32I)),A===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGB8UI),W===s.UNSIGNED_SHORT&&(j=s.RGB16UI),W===s.UNSIGNED_INT&&(j=s.RGB32UI),W===s.BYTE&&(j=s.RGB8I),W===s.SHORT&&(j=s.RGB16I),W===s.INT&&(j=s.RGB32I)),A===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),W===s.UNSIGNED_INT&&(j=s.RGBA32UI),W===s.BYTE&&(j=s.RGBA8I),W===s.SHORT&&(j=s.RGBA16I),W===s.INT&&(j=s.RGBA32I)),A===s.RGB&&(W===s.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),W===s.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),A===s.RGBA){let tt=xt?js:he.getTransfer(et);W===s.FLOAT&&(j=s.RGBA32F),W===s.HALF_FLOAT&&(j=s.RGBA16F),W===s.UNSIGNED_BYTE&&(j=tt===pe?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),W===s.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function u(L,A){let W;return L?A===null||A===Rn||A===Hi?W=s.DEPTH24_STENCIL8:A===dn?W=s.DEPTH32F_STENCIL8:A===Is&&(W=s.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Rn||A===Hi?W=s.DEPTH_COMPONENT24:A===dn?W=s.DEPTH_COMPONENT32F:A===Is&&(W=s.DEPTH_COMPONENT16),W}function S(L,A){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ce&&L.minFilter!==je?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function E(L){let A=new WeakRef(L);n.get(L).__ref=A,d.add(A),v.register(L,A,A)}function M(L){let A=n.get(L).__ref;A!==void 0&&(d.delete(A),v.unregister(A))}function C(L){P(L.target)}function D(L){F(L.target)}function P(L){L.removeEventListener("dispose",C),M(L),I(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&m.delete(L)}function F(L){L.removeEventListener("dispose",D),M(L),V(L)}function U(){for(let L of d){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?F(A):P(A))}d.clear(),m.clear()}function I(L){let A=n.get(L);if(A.__webglInit===void 0)return;let W=L.source,st=p.get(W);if(st){let et=st[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(L),Object.keys(st).length===0&&p.delete(W)}n.remove(L)}function B(L){let A=n.get(L);s.deleteTexture(A.__webglTexture);let W=L.source,st=p.get(W);delete st[A.__cacheKey],a.memory.textures--}function V(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&P(W),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let xt=0;xt<A.__webglFramebuffer[et].length;xt++)s.deleteFramebuffer(A.__webglFramebuffer[et][xt]);else s.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)s.deleteFramebuffer(A.__webglFramebuffer[et]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let st=L.textures;for(let et=0,xt=st.length;et<xt;et++){let yt=n.get(st[et]);yt.__webglTexture&&(s.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(st[et])}n.remove(L)}let H=0;function X(){H=0}function $(){return H}function ht(L){H=L}function wt(){let L=H;return L>=i.maxTextures&&Xt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,L}function Z(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ot(L,A){let W=n.get(L);if(L.isVideoTexture&&ye(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let st=L.image;if(st===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(W,L,A);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+A)}function G(L,A){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){at(W,L,A);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+A)}function nt(L,A){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){at(W,L,A);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+A)}function it(L,A){let W=n.get(L);if(L.version>0&&W.__version!==L.version){At(W,L,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+A)}let dt={[Ha]:s.REPEAT,[Nn]:s.CLAMP_TO_EDGE,[Va]:s.MIRRORED_REPEAT},It={[Ce]:s.NEAREST,[vo]:s.NEAREST_MIPMAP_NEAREST,[yc]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[Ou]:s.LINEAR_MIPMAP_NEAREST,[ki]:s.LINEAR_MIPMAP_LINEAR},_t={[Hu]:s.NEVER,[Cc]:s.ALWAYS,[Vu]:s.LESS,[Ac]:s.LEQUAL,[Gu]:s.EQUAL,[Rc]:s.GEQUAL,[Wu]:s.GREATER,[Xu]:s.NOTEQUAL};function kt(L,A){let W=A.magFilter,st=A.minFilter;if(A.type===dn&&A.format!==Fn&&A.format!==Hn&&t.has("OES_texture_float_linear")===!1&&((W!==Ce||st!==Ce&&st!==vo)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ce,st=st!==Ce&&st!==je&&A.mipmaps.length>0?vo:Ce),s.texParameteri(L,s.TEXTURE_WRAP_S,dt[A.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,dt[A.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,dt[A.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,It[W]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,It[st]),A.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,_t[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ce||A.minFilter!==yc&&A.minFilter!==ki||A.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Zt(L,A){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",C),E(A));let st=A.source,et=p.get(st);et===void 0&&(et={},p.set(st,et));let xt=Z(A);if(xt!==L.__cacheKey){et[xt]===void 0&&(et[xt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[xt].usedTimes++;let yt=et[L.__cacheKey];yt!==void 0&&(et[L.__cacheKey].usedTimes--,yt.usedTimes===0&&B(A)),L.__cacheKey=xt,L.__webglTexture=et[xt].texture}return W}function Q(L,A,W){return Math.floor(Math.floor(L/W)/A)}function ut(L,A,W,st){let xt=L.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,W,st,A.data);else{xt.sort((Pt,O)=>Pt.start-O.start);let yt=0;for(let Pt=1;Pt<xt.length;Pt++){let O=xt[yt],K=xt[Pt],lt=O.start+O.count,pt=Q(K.start,A.width,4),bt=Q(O.start,A.width,4);K.start<=lt+1&&pt===bt&&Q(K.start+K.count-1,A.width,4)===pt?O.count=Math.max(O.count,K.start+K.count-O.start):(++yt,xt[yt]=K)}xt.length=yt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),vt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Pt=0,O=xt.length;Pt<O;Pt++){let K=xt[Pt],lt=Math.floor(K.start/4),pt=Math.ceil(K.count/4),bt=lt%A.width,Et=Math.floor(lt/A.width),Wt=pt,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(s.TEXTURE_2D,0,bt,Et,Wt,ct,W,st,A.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt)}}function at(L,A,W){let st=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(st=s.TEXTURE_3D);let et=Zt(L,A),xt=A.source;e.bindTexture(st,L.__webglTexture,s.TEXTURE0+W);let yt=n.get(xt);if(xt.version!==yt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ct=he.getPrimaries(he.workingColorSpace),te=A.colorSpace===ni?null:he.getPrimaries(A.colorSpace),Ot=A.colorSpace===ni||ct===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let tt=y(A.image,!1,i.maxTextureSize);tt=Bt(A,tt);let vt=r.convert(A.format,A.colorSpace),Pt=r.convert(A.type),O=w(A.internalFormat,vt,Pt,A.normalized,A.colorSpace,A.isVideoTexture);kt(st,A);let K,lt=A.mipmaps,pt=A.isVideoTexture!==!0,bt=yt.__version===void 0||et===!0,Et=xt.dataReady,Wt=S(A,tt);if(A.isDepthTexture)O=u(A.format===Hn,A.type),bt&&(pt?e.texStorage2D(s.TEXTURE_2D,1,O,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,O,tt.width,tt.height,0,vt,Pt,null));else if(A.isDataTexture)if(lt.length>0){pt&&bt&&e.texStorage2D(s.TEXTURE_2D,Wt,O,lt[0].width,lt[0].height);for(let ct=0,te=lt.length;ct<te;ct++)K=lt[ct],pt?Et&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,K.width,K.height,vt,Pt,K.data):e.texImage2D(s.TEXTURE_2D,ct,O,K.width,K.height,0,vt,Pt,K.data);A.generateMipmaps=!1}else pt?(bt&&e.texStorage2D(s.TEXTURE_2D,Wt,O,tt.width,tt.height),Et&&ut(A,tt,vt,Pt)):e.texImage2D(s.TEXTURE_2D,0,O,tt.width,tt.height,0,vt,Pt,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pt&&bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,O,lt[0].width,lt[0].height,tt.depth);for(let ct=0,te=lt.length;ct<te;ct++)if(K=lt[ct],A.format!==In)if(vt!==null)if(pt){if(Et)if(A.layerUpdates.size>0){let Ot=Fc(K.width,K.height,A.format,A.type);for(let Tt of A.layerUpdates){let se=K.data.subarray(Tt*Ot/K.data.BYTES_PER_ELEMENT,(Tt+1)*Ot/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,Tt,K.width,K.height,1,vt,se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,tt.depth,vt,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,O,K.width,K.height,tt.depth,0,K.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Et&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,tt.depth,vt,Pt,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,O,K.width,K.height,tt.depth,0,vt,Pt,K.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{pt&&bt&&e.texStorage2D(s.TEXTURE_2D,Wt,O,lt[0].width,lt[0].height);for(let ct=0,te=lt.length;ct<te;ct++)K=lt[ct],A.format!==In?vt!==null?pt?Et&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,K.width,K.height,vt,K.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,O,K.width,K.height,0,K.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Et&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,K.width,K.height,vt,Pt,K.data):e.texImage2D(s.TEXTURE_2D,ct,O,K.width,K.height,0,vt,Pt,K.data)}else if(A.isDataArrayTexture)if(pt){if(bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,O,tt.width,tt.height,tt.depth),Et)if(A.layerUpdates.size>0){let ct=Fc(tt.width,tt.height,A.format,A.type);for(let te of A.layerUpdates){let Ot=tt.data.subarray(te*ct/tt.data.BYTES_PER_ELEMENT,(te+1)*ct/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,tt.width,tt.height,1,vt,Pt,Ot)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,Pt,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,O,tt.width,tt.height,tt.depth,0,vt,Pt,tt.data);else if(A.isData3DTexture)pt?(bt&&e.texStorage3D(s.TEXTURE_3D,Wt,O,tt.width,tt.height,tt.depth),Et&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,Pt,tt.data)):e.texImage3D(s.TEXTURE_3D,0,O,tt.width,tt.height,tt.depth,0,vt,Pt,tt.data);else if(A.isFramebufferTexture){if(bt)if(pt)e.texStorage2D(s.TEXTURE_2D,Wt,O,tt.width,tt.height);else{let ct=tt.width,te=tt.height;for(let Ot=0;Ot<Wt;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,O,ct,te,0,vt,Pt,null),ct>>=1,te>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ct=s.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ct){ct.appendChild(tt),m.add(A),ct.onpaint=se=>{let Ne=se.changedElements;for(let vn of m)Ne.includes(vn.image)&&(vn.needsUpdate=!0)},ct.requestPaint();return}let te;try{te=ct.getElementImageDefaultSize(tt)}catch(se){if(se.name!=="InvalidStateError")throw se;ct.requestPaint();return}let Ot=Math.ceil(te.width),Tt=Math.ceil(te.height);if(Ot===0||Tt===0)return;(bt||L.__width!==Ot||L.__height!==Tt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ot,Tt,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Ot,L.__height=Tt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,tt,{width:Ot,height:Tt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(lt.length>0){if(pt&&bt){let ct=Gt(lt[0]);e.texStorage2D(s.TEXTURE_2D,Wt,O,ct.width,ct.height)}for(let ct=0,te=lt.length;ct<te;ct++)K=lt[ct],pt?Et&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,vt,Pt,K):e.texImage2D(s.TEXTURE_2D,ct,O,vt,Pt,K);A.generateMipmaps=!1}else if(pt){if(bt){let ct=Gt(tt);e.texStorage2D(s.TEXTURE_2D,Wt,O,ct.width,ct.height)}Et&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Pt,tt)}else e.texImage2D(s.TEXTURE_2D,0,O,vt,Pt,tt);x(A)&&A.mipmapsAutoUpdate===!0&&b(st),yt.__version=xt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function At(L,A,W){if(A.image.length!==6)return;let st=Zt(L,A),et=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+W);let xt=n.get(et);if(et.version!==xt.__version||st===!0){e.activeTexture(s.TEXTURE0+W);let yt=he.getPrimaries(he.workingColorSpace),j=A.colorSpace===ni?null:he.getPrimaries(A.colorSpace),tt=A.colorSpace===ni||yt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let vt=A.isCompressedTexture||A.image[0].isCompressedTexture,Pt=A.image[0]&&A.image[0].isDataTexture,O=[];for(let Tt=0;Tt<6;Tt++)!vt&&!Pt?O[Tt]=y(A.image[Tt],!0,i.maxCubemapSize):O[Tt]=Pt?A.image[Tt].image:A.image[Tt],O[Tt]=Bt(A,O[Tt]);let K=O[0],lt=r.convert(A.format,A.colorSpace),pt=r.convert(A.type),bt=w(A.internalFormat,lt,pt,A.normalized,A.colorSpace),Et=A.isVideoTexture!==!0,Wt=xt.__version===void 0||st===!0,ct=et.dataReady,te=S(A,K);kt(s.TEXTURE_CUBE_MAP,A);let Ot;if(A.isDepthTexture){if(bt=u(A.format===Hn,A.type),Wt)if(Et)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,bt,K.width,K.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,K.width,K.height,0,lt,pt,null)}else if(vt){Et&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,te,bt,K.width,K.height);for(let Tt=0;Tt<6;Tt++){Ot=O[Tt].mipmaps;for(let se=0;se<Ot.length;se++){let Ne=Ot[se];A.format!==In?lt!==null?Et?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,0,0,Ne.width,Ne.height,lt,Ne.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,bt,Ne.width,Ne.height,0,Ne.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,0,0,Ne.width,Ne.height,lt,pt,Ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se,bt,Ne.width,Ne.height,0,lt,pt,Ne.data)}}}else{if(Ot=A.mipmaps,Et&&Wt){Ot.length>0&&te++;let Tt=Gt(O[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,te,bt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Pt){Et?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,O[Tt].width,O[Tt].height,lt,pt,O[Tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,O[Tt].width,O[Tt].height,0,lt,pt,O[Tt].data);for(let se=0;se<Ot.length;se++){let vn=Ot[se].image[Tt].image;Et?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,0,0,vn.width,vn.height,lt,pt,vn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,bt,vn.width,vn.height,0,lt,pt,vn.data)}}else{Et?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,lt,pt,O[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,lt,pt,O[Tt]);for(let se=0;se<Ot.length;se++){let Ne=Ot[se];Et?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,0,0,lt,pt,Ne.image[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,se+1,bt,lt,pt,Ne.image[Tt])}}}x(A)&&A.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),xt.__version=et.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ft(L,A,W,st,et,xt){let yt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),tt=w(W.internalFormat,yt,j,W.normalized,W.colorSpace),vt=n.get(A),Pt=n.get(W);if(Pt.__renderTarget=A,!vt.__hasExternalTextures){let O=Math.max(1,A.width>>xt),K=Math.max(1,A.height>>xt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,xt,tt,O,K,A.depth,0,yt,j,null):e.texImage2D(et,xt,tt,O,K,0,yt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),gt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,et,Pt.__webglTexture,0,ge(A)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,et,Pt.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(L,A,W){if(s.bindRenderbuffer(s.RENDERBUFFER,L),A.depthBuffer){let st=A.depthTexture,et=st&&st.isDepthTexture?st.type:null,xt=u(A.stencilBuffer,et),yt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(A),xt,A.width,A.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(A),xt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,xt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,L)}else{let st=A.textures;for(let et=0;et<st.length;et++){let xt=st[et],yt=r.convert(xt.format,xt.colorSpace),j=r.convert(xt.type),tt=w(xt.internalFormat,yt,j,xt.normalized,xt.colorSpace);gt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(A),tt,A.width,A.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(A),tt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,tt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(L,A,W){let st=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(A.depthTexture);et.__renderTarget=A;let xt=st?A.depthTexture.image[0]:A.depthTexture.image;(!et.__webglTexture||xt.width!==A.width||xt.height!==A.height)&&(xt.width=A.width,xt.height=A.height,A.depthTexture.needsUpdate=!0),st?it(A.depthTexture,0):ot(A.depthTexture,0);let yt=et.__webglTexture,j=ge(A),tt=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,vt=A.depthTexture.format===Hn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Fn)gt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,tt,yt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,vt,tt,yt,0);else if(A.depthTexture.format===Hn)gt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,tt,yt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,vt,tt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(L){let A=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let st=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),st){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=st}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)Dt(A.__webglFramebuffer[st],L,st);else L.texture.mipmaps.length>0?Dt(A.__webglFramebuffer[0],L,0):Dt(A.__webglFramebuffer,L,0);else if(W){A.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[st]),A.__webglDepthbuffer[st]===void 0)A.__webglDepthbuffer[st]=s.createRenderbuffer(),Vt(A.__webglDepthbuffer[st],L,!1);else{let et=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,xt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Vt(A.__webglDepthbuffer,L,!1);else{let et=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(L,A,W){let st=n.get(L);A!==void 0&&ft(st.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&jt(L)}function Qt(L){let A=L.texture,W=n.get(L),st=n.get(A);L.addEventListener("dispose",D),E(L);let et=L.textures,xt=L.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=A.version,a.memory.textures++),xt){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let tt=0;tt<A.mipmaps.length;tt++)W.__webglFramebuffer[j][tt]=s.createFramebuffer()}else W.__webglFramebuffer[j]=s.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)W.__webglFramebuffer[j]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(yt)for(let j=0,tt=et.length;j<tt;j++){let vt=n.get(et[j]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&gt(L)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let tt=et[j];W.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let vt=r.convert(tt.format,tt.colorSpace),Pt=r.convert(tt.type),O=w(tt.internalFormat,vt,Pt,tt.normalized,tt.colorSpace,L.isXRRenderTarget===!0),K=ge(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,O,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,W.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Vt(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),kt(s.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)ft(W.__webglFramebuffer[j][tt],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else ft(W.__webglFramebuffer[j],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);x(A)?b(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let j=0,tt=et.length;j<tt;j++){let vt=et[j],Pt=n.get(vt),O=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(O,Pt.__webglTexture),kt(O,vt),ft(W.__webglFramebuffer,L,vt,s.COLOR_ATTACHMENT0+j,O,0),x(vt)&&b(O)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),kt(j,A),A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)ft(W.__webglFramebuffer[tt],L,A,s.COLOR_ATTACHMENT0,j,tt);else ft(W.__webglFramebuffer,L,A,s.COLOR_ATTACHMENT0,j,0);x(A)?b(j):A.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&jt(L)}function z(L){let A=L.textures;for(let W=0,st=A.length;W<st;W++){let et=A[W];if(x(et)&&et.mipmapsAutoUpdate===!0){let xt=T(L),yt=n.get(et).__webglTexture;e.bindTexture(xt,yt),b(xt),e.unbindTexture()}}}let Ie=[];function ie(L){if(L.samples>0){if(gt(L)===!1){let A=L.textures,W=L.width,st=L.height,et=s.COLOR_BUFFER_BIT,xt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(L),j=A.length>1;if(j)for(let vt=0;vt<A.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<A.length;vt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Pt=n.get(A[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pt,0)}s.blitFramebuffer(0,0,W,st,0,0,W,st,et,s.NEAREST),l===!0&&(Ie.length=0,Ie.push(s.COLOR_ATTACHMENT0+vt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ie.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let vt=0;vt<A.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Pt=n.get(A[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,Pt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function ge(L){return Math.min(i.maxSamples,L.samples)}function gt(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ye(L){let A=a.render.frame;f.get(L)!==A&&(f.set(L,A),L.update())}function Bt(L,A){let W=L.colorSpace,st=L.format,et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Qs&&W!==ni&&(he.getTransfer(W)===pe?(st!==In||et!==rn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",W)),A}function Gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=ht,this.setTexture2D=ot,this.setTexture2DArray=G,this.setTexture3D=nt,this.setTextureCube=it,this.rebindTextures=ne,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=gt,this.dispose=U}function nx(s,t){function e(n,i=ni){let r,a=he.getTransfer(i);if(n===rn)return s.UNSIGNED_BYTE;if(n===Mo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===So)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return s.BYTE;if(n===Sc)return s.SHORT;if(n===Is)return s.UNSIGNED_SHORT;if(n===yo)return s.INT;if(n===Rn)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===Cn)return s.HALF_FLOAT;if(n===Ec)return s.ALPHA;if(n===Tc)return s.RGB;if(n===In)return s.RGBA;if(n===Fn)return s.DEPTH_COMPONENT;if(n===Hn)return s.DEPTH_STENCIL;if(n===bo)return s.RED;if(n===wo)return s.RED_INTEGER;if(n===yi)return s.RG;if(n===Eo)return s.RG_INTEGER;if(n===To)return s.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===zr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===Ro||n===Co||n===Io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Lo||n===Do||n===No||n===Uo||n===kr||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Po||n===Lo)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Do)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return r.COMPRESSED_RG11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===Qo||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===el||n===Hr||n===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends On{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,m=null,h=null,p=null,d=null,v=typeof XRWebGLBinding<"u",g=new Kc,_={},y=e.getContextAttributes(),x=null,b=null,T=[],w=[],u=new rt,S=null,E=null,M=new Qe;M.viewport=new Se;let C=new Qe;C.viewport=new Se;let D=[M,C],P=new _o,F=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=T[Z];return ot===void 0&&(ot=new gs,T[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=T[Z];return ot===void 0&&(ot=new gs,T[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=T[Z];return ot===void 0&&(ot=new gs,T[Z]=ot),ot.getHandSpace()};function I(Z){let ot=w.indexOf(Z.inputSource);if(ot===-1)return;let G=T[ot];G!==void 0&&(G.update(Z.inputSource,Z.frame,c||a),G.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",V);for(let Z=0;Z<T.length;Z++){let ot=w[Z];ot!==null&&(w[Z]=null,T[Z].disconnect(ot))}F=null,U=null,g.reset();for(let Z in _)delete _[Z];if(t.setRenderTarget(x),p=null,h=null,m=null,i=null,b=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(u.width,u.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return m===null&&v&&(m=new XRWebGLBinding(i,e)),m},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",B),i.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(u),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,nt=null,it=null;y.depth&&(it=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=y.stencil?Hn:Fn,nt=y.stencil?Hi:Rn);let dt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(dt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new ln(h.textureWidth,h.textureHeight,{format:In,type:rn,depthTexture:new jn(h.textureWidth,h.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let G={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,G),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ln(p.framebufferWidth,p.framebufferHeight,{format:In,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),wt.setContext(i),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(Z){for(let ot=0;ot<Z.removed.length;ot++){let G=Z.removed[ot],nt=w.indexOf(G);nt>=0&&(w[nt]=null,T[nt].disconnect(G))}for(let ot=0;ot<Z.added.length;ot++){let G=Z.added[ot],nt=w.indexOf(G);if(nt===-1){for(let dt=0;dt<T.length;dt++)if(dt>=w.length){w.push(G),nt=dt;break}else if(w[dt]===null){w[dt]=G,nt=dt;break}if(nt===-1)break}let it=T[nt];it&&it.connect(G)}}function H(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ot=Z.near,G=Z.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(G=g.depthFar)),P.near=C.near=M.near=ot,P.far=C.far=M.far=G,(F!==P.near||U!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,U=P.far),P.layers.mask=Z.layers.mask|6,M.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let nt=Z.parent,it=P.cameras;H(P,nt);for(let dt=0;dt<it.length;dt++)H(it[dt],nt);P.projectionMatrix.copy(M.projectionMatrix),P.projectionMatrixInverse.copy(M.projectionMatrixInverse),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,P,nt)};function X(Z,ot,G){G===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(G.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Wa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Z){return _[Z]};let $=null;function ht(Z,ot){if(f=ot.getViewerPose(c||a),d=ot,f!==null){let G=f.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let nt=!1;G.length!==P.cameras.length&&(P.cameras.length=0,nt=!0);for(let _t=0;_t<G.length;_t++){let kt=G[_t],Zt=null;if(p!==null)Zt=p.getViewport(kt);else{let ut=m.getViewSubImage(h,kt);Zt=ut.viewport,_t===0&&(t.setRenderTargetTextures(b,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(b))}let Q=D[_t];Q===void 0&&(Q=new Qe,Q.layers.enable(_t),Q.viewport=new Se,D[_t]=Q),Q.matrix.fromArray(kt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(kt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),_t===0&&(P.matrix.copy(Q.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),nt===!0&&P.cameras.push(Q)}let it=i.enabledFeatures;if(it&&it.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){m=n.getBinding();let _t=m.getDepthInformation(G[0]);_t&&_t.isValid&&_t.texture&&g.init(_t,i.renderState)}if(it&&it.includes("camera-access")&&v){t.state.unbindTexture(),m=n.getBinding();for(let _t=0;_t<G.length;_t++){let kt=G[_t].camera;if(kt){let Zt=_[kt];Zt||(Zt=new dr,_[kt]=Zt);let Q=m.getCameraImage(kt);Zt.sourceTexture=Q}}}}for(let G=0;G<T.length;G++){let nt=w[G],it=T[G];nt!==null&&it!==void 0&&it.update(nt,ot,c||a)}$&&$(Z,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),d=null}let wt=new Rd;wt.setAnimationLoop(ht),this.setAnimationLoop=function(Z){$=Z},this.dispose=function(){}}},rx=new re,Bd=new Jt;Bd.set(-1,0,0,0,1,0,0,0,1);function ax(s,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Dc(s)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function i(g,_,y,x,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),m(g,_)):_.isMeshPhongMaterial?(r(g,_),f(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),h(g,_),_.isMeshPhysicalMaterial&&p(g,_,b)):_.isMeshMatcapMaterial?(r(g,_),d(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),v(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,y,x):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Ve&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Ve&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let y=t.get(_),x=y.envMap,b=y.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(b)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Bd),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,y,x){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*y,g.scale.value=x*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function f(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function m(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function h(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function p(g,_,y){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Ve&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,_){_.matcap&&(g.matcap.value=_.matcap)}function v(g,_){let y=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ox(s,t,e,n){let i={},r={};function a(y,x){let b=x.program;n.uniformBlockBinding(y,b,i[y.id])}function o(y,x){let b=i[y.id];b===void 0&&(d(y),b=l(y),i[y.id]=b,y.addEventListener("dispose",g));let T=x.program;n.updateUBOMapping(y,T);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let x=s.createBuffer(),b=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,b,T),s.bindBuffer(s.UNIFORM_BUFFER,null),x}function c(y){let x=i[y.id],b=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,u=b.length;w<u;w++){let S=b[w];if(Array.isArray(S))for(let E=0,M=S.length;E<M;E++)f(S[E],w,E,T);else f(S,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,b,T){if(h(y,x,b,T)===!0){let w=y.__offset,u=y.value;if(Array.isArray(u)){let S=0;for(let E=0;E<u.length;E++){let M=u[E],C=v(M,!0);m(M,y.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else m(u,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,y.__data)}}function m(y,x,b){typeof y=="number"||typeof y=="boolean"?x[b]=y:y.isMatrix3?(x[b]=y.elements[0],x[b+1]=y.elements[1],x[b+2]=y.elements[2],x[b+3]=0,x[b+4]=y.elements[3],x[b+5]=y.elements[4],x[b+6]=y.elements[5],x[b+7]=0,x[b+8]=y.elements[6],x[b+9]=y.elements[7],x[b+10]=y.elements[8],x[b+11]=0):ArrayBuffer.isView(y)?x.set(y.subarray(0,x.length-b),b):y.toArray(x,b)}function h(y,x,b,T){let w=y.value,u=x+"_"+b;if(Array.isArray(w)){T[u]===void 0&&(T[u]=[]);let S=T[u],E=!1;for(let M=0;M<w.length;M++)p(w[M],S,M)===!0&&(E=!0);return E}return p(w,T,u)}function p(y,x,b){if(x[b]===void 0)return typeof y=="number"||typeof y=="boolean"?x[b]=y:ArrayBuffer.isView(y)?x[b]=y.slice():x[b]=y.clone(),!0;{let T=x[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return x[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function d(y){let x=y.uniforms,b=0,T=16;for(let u=0,S=x.length;u<S;u++){let E=Array.isArray(x[u])?x[u]:[x[u]];for(let M=0,C=E.length;M<C;M++){let D=E[M],P=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(x[u])||Array.isArray(D.value),U=b;for(let B=0,V=P.length;B<V;B++){let H=P[B],X=v(H,F),$=b%T,ht=$%X.boundary,wt=$+ht;b+=ht,wt!==0&&T-wt<X.storage&&(b+=T-wt),B===0&&(U=b),b+=X.storage}let I=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new I((b-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let w=b%T;return w>0&&(b+=T-w),y.__size=b,y.__cache={},this}function v(y,x){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",y),x===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let x=y.target;x.removeEventListener("dispose",g),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function _(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:_}}var lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function cx(){return Vn===null&&(Vn=new lr(lx,16,16,yi,Cn),Vn.name="DFG_LUT",Vn.minFilter=je,Vn.magFilter=je,Vn.wrapS=Nn,Vn.wrapT=Nn,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var hl=class{constructor(t={}){let{canvas:e=qu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:p=rn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=p,g=new Set([To,Eo,wo]),_=new Set([rn,Rn,Is,Hi,Mo,So]),y=new Uint32Array(4),x=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,u=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1,D=null,P=null,F=null,U=null;this._outputColorSpace=He;let I=0,B=0,V=null,H=-1,X=null,$=new Se,ht=new Se,wt=null,Z=new Lt(0),ot=0,G=e.width,nt=e.height,it=1,dt=null,It=null,_t=new Se(0,0,G,nt),kt=new Se(0,0,G,nt),Zt=!1,Q=new di,ut=new Ja,at=!1,At=!1,ft=new re,Vt=new N,Dt=new Se,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Qt(){return V===null?it:1}let z=n;function Ie(R,k){return e.getContext(R,k)}let ie,ge,gt,ye,Bt,Gt,L,A,W,st,et,xt,yt,j,tt,vt,Pt,O,K,lt,pt,bt,Et;try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),z===null){let k="webgl2";if(z=Ie(k,R),z===null)throw Ie(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(R){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Ht("WebGLRenderer: "+R.message),R}function Wt(){ie=new yg(z),ie.init(),pt=new nx(z,ie),ge=new cg(z,ie,t,pt),gt=new tx(z,ie),ge.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),P=z.createFramebuffer(),F=z.createFramebuffer(),U=z.createFramebuffer(),ye=new bg(z),Bt=new k_,Gt=new ex(z,ie,gt,Bt,ge,pt,ye),L=new vg(M),A=new Sp(z),bt=new og(z,A),W=new Mg(z,A,ye,bt),st=new Eg(z,W,A,bt,ye),O=new wg(z,ge,Gt),tt=new hg(Bt),et=new z_(M,L,ie,ge,bt,tt),xt=new ax(M,Bt),yt=new V_,j=new Z_(ie),Pt=new ag(M,L,gt,st,d,l),vt=new j_(M,st,ge),Et=new ox(z,ye,ge,gt),K=new lg(z,ie,ye),lt=new Sg(z,ie,ye),ye.programs=et.programs,M.capabilities=ge,M.extensions=ie,M.properties=Bt,M.renderLists=yt,M.shadowMap=vt,M.state=gt,M.info=ye}v!==rn&&(E=new Ag(v,e.width,e.height,o,i,r));let ct=new Qc(M,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(R){R===void 0||R===it||(it=R,this.setSize(G,nt,!1))},this.getSize=function(R){return R.set(G,nt)},this.setSize=function(R,k,J=!0){if(ct.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,nt=k,e.width=Math.floor(R*it),e.height=Math.floor(k*it),J===!0&&(e.style.width=R+"px",e.style.height=k+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(G*it,nt*it).floor()},this.setDrawingBufferSize=function(R,k,J){G=R,nt=k,it=J,e.width=Math.floor(R*J),e.height=Math.floor(k*J),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(v===rn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy($)},this.getViewport=function(R){return R.copy(_t)},this.setViewport=function(R,k,J,q){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,k,J,q),gt.viewport($.copy(_t).multiplyScalar(Qt()).round())},this.getScissor=function(R){return R.copy(kt)},this.setScissor=function(R,k,J,q){R.isVector4?kt.set(R.x,R.y,R.z,R.w):kt.set(R,k,J,q),gt.scissor(ht.copy(kt).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(R){gt.setScissorTest(Zt=R)},this.setOpaqueSort=function(R){dt=R},this.setTransparentSort=function(R){It=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,J=!0){let q=0;if(R){let Y=!1;if(V!==null){let Mt=V.texture.format;Y=g.has(Mt)}if(Y){let Mt=V.texture.type,Nt=_.has(Mt),St=Pt.getClearColor(),Ct=Pt.getClearAlpha(),zt=St.r,Yt=St.g,ce=St.b;Nt?(y[0]=zt,y[1]=Yt,y[2]=ce,y[3]=Ct,z.clearBufferuiv(z.COLOR,0,y)):(x[0]=zt,x[1]=Yt,x[2]=ce,x[3]=Ct,z.clearBufferiv(z.COLOR,0,x))}else q|=z.COLOR_BUFFER_BIT}k&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),E!==null&&E.dispose(),Pt.dispose(),yt.dispose(),j.dispose(),Gt.dispose(),Bt.dispose(),L.dispose(),st.dispose(),W.dispose(),bt.dispose(),Et.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",vh),ct.removeEventListener("sessionend",yh),bi.stop()};function te(R){R.preventDefault(),er("WebGLRenderer: Context Lost."),C=!0}function Ot(){er("WebGLRenderer: Context Restored."),C=!1;let R=ye.autoReset,k=vt.enabled,J=vt.autoUpdate,q=vt.needsUpdate,Y=vt.type;Wt(),ye.autoReset=R,vt.enabled=k,vt.autoUpdate=J,vt.needsUpdate=q,vt.type=Y}function Tt(R){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){let k=R.target;k.removeEventListener("dispose",se),Ne(k)}function Ne(R){vn(R),Bt.remove(R)}function vn(R){let k=Bt.get(R).programs;k!==void 0&&(k.forEach(function(J){et.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&et.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,J,q,Y,Mt){k===null&&(k=jt);let Nt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,St=af(R,k,J,q,Y);gt.setMaterial(q,Nt);let Ct=J.index,zt=1;if(q.wireframe===!0){if(Ct=W.getWireframeAttribute(J),Ct===void 0)return;zt=2}let Yt=J.drawRange,ce=J.attributes.position,Ft=Yt.start*zt,le=(Yt.start+Yt.count)*zt;Mt!==null&&(Ft=Math.max(Ft,Mt.start*zt),le=Math.min(le,(Mt.start+Mt.count)*zt)),Ct!==null?(Ft=Math.max(Ft,0),le=Math.min(le,Ct.count)):ce!=null&&(Ft=Math.max(Ft,0),le=Math.min(le,ce.count));let Pe=le-Ft;if(Pe<0||Pe===1/0)return;bt.setup(Y,q,St,J,Ct);let Me,ve=K;if(Ct!==null&&(Me=A.get(Ct),ve=lt,ve.setIndex(Me)),Y.isMesh)q.wireframe===!0?(gt.setLineWidth(q.wireframeLinewidth*Qt()),ve.setMode(z.LINES)):ve.setMode(z.TRIANGLES);else if(Y.isLine){let Ge=q.linewidth;Ge===void 0&&(Ge=1),gt.setLineWidth(Ge*Qt()),Y.isLineSegments?ve.setMode(z.LINES):Y.isLineLoop?ve.setMode(z.LINE_LOOP):ve.setMode(z.LINE_STRIP)}else Y.isPoints?ve.setMode(z.POINTS):Y.isSprite&&ve.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))ve.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ge=Y._multiDrawStarts,Ut=Y._multiDrawCounts,$e=Y._multiDrawCount,de=Ct?A.get(Ct).bytesPerElement:1,wi=Bt.get(q).currentProgram.getUniforms();for(let We=0;We<$e;We++)wi.setValue(z,"_gl_DrawID",We),ve.render(Ge[We]/de,Ut[We])}else if(Y.isInstancedMesh)ve.renderInstances(Ft,Pe,Y.count);else if(J.isInstancedBufferGeometry){let Ge=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,Ge);ve.renderInstances(Ft,Pe,Ut)}else ve.render(Ft,Pe)};function xh(R,k,J,q){D!==null&&R.isNodeMaterial&&D.setObject(q,R),at===!0&&tt.setState(R,J,!1),R.transparent===!0&&R.side===Ye&&R.forceSinglePass===!1?(R.side=Ve,R.needsUpdate=!0,Bs(R,k,q),R.side=kn,R.needsUpdate=!0,Bs(R,k,q),R.side=Ye):Bs(R,k,q)}this.compile=function(R,k,J=null){J===null&&(J=R),D!==null&&D.renderStart(R,k,J),w=j.get(J),w.init(k),S.push(w),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),R!==J&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),At=this.localClippingEnabled,at=tt.init(this.clippingPlanes,At),at===!0&&tt.setGlobalState(this.clippingPlanes,k),D!==null&&vt.render(w.state.shadowsArray,J,k);let q=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){let St=Mt[Nt];xh(St,J,k,Y),q.add(St)}else xh(Mt,J,k,Y),q.add(Mt)}),w=S.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(R,k,J=null){let q=this.compile(R,k,J);return new Promise(Y=>{function Mt(){if(q.forEach(function(Nt){let Ct=Bt.get(Nt).currentProgram;(Ct===void 0||Ct.isReady())&&q.delete(Nt)}),q.size===0){Y(R);return}setTimeout(Mt,10)}ie.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let vl=null;function sf(R){vl&&vl(R)}function vh(){bi.stop()}function yh(){bi.start()}let bi=new Rd;bi.setAnimationLoop(sf),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(R){vl=R,ct.setAnimationLoop(R),R===null?bi.stop():bi.start()},ct.addEventListener("sessionstart",vh),ct.addEventListener("sessionend",yh),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(R,k);let J=ct.enabled===!0&&ct.isPresenting===!0,q=E!==null&&(V===null||J)&&E.begin(M,V);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,k,V),w=j.get(R,S.length),w.init(k),w.state.textureUnits=Gt.getTextureUnits(),S.push(w),ft.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ut.setFromArrayCamera(k):Q.setFromProjectionMatrix(ft,mn,k.reversedDepth),At=this.localClippingEnabled,at=tt.init(this.clippingPlanes,At),T=yt.get(R,u.length),T.init(),u.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Nt=M.xr.getDepthSensingMesh();Nt!==null&&yl(Nt,k,-1/0,M.sortObjects)}yl(R,k,0,M.sortObjects),T.finish(),D!==null&&D.updateLights(w.state.lightsArray),M.sortObjects===!0&&T.sort(dt,It),ne=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ne&&Pt.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),at===!0&&tt.beginShadows();let Y=w.state.shadowsArray;if(vt.render(Y,R,k),at===!0&&tt.endShadows(),(q&&E.hasRenderPass())===!1){let Nt=T.opaque,St=T.transmissive;if(w.setupLights(),k.isArrayCamera){let Ct=k.cameras;if(St.length>0)for(let zt=0,Yt=Ct.length;zt<Yt;zt++){let ce=Ct[zt];Sh(Nt,St,R,ce)}ne&&Pt.render(R);for(let zt=0,Yt=Ct.length;zt<Yt;zt++){let ce=Ct[zt];Mh(T,R,ce,ce.viewport)}}else St.length>0&&Sh(Nt,St,R,k),ne&&Pt.render(R),Mh(T,R,k)}V!==null&&B===0&&(Gt.updateMultisampleRenderTarget(V),Gt.updateRenderTargetMipmap(V)),q&&E.end(M),R.isScene===!0&&R.onAfterRender(M,R,k),bt.resetDefaultState(),H=-1,X=null,S.pop(),S.length>0?(w=S[S.length-1],Gt.setTextureUnits(w.state.textureUnits),at===!0&&tt.setGlobalState(M.clippingPlanes,w.state.camera)):w=null,u.pop(),u.length>0?T=u[u.length-1]:T=null,D!==null&&D.renderEnd()};function yl(R,k,J,q){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Nt=k.isArrayCamera?ut:Q;if(!R.frustumCulled||R.intersectsFrustum(Nt)){q&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ft);let St=st.update(R),Ct=R.material;Ct.visible&&T.push(R,St,Ct,J,Dt.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Nt=k.isArrayCamera?ut:Q;if(!R.frustumCulled||R.intersectsFrustum(Nt)){let St=st.update(R),Ct=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Dt.copy(St.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(ft)),Array.isArray(Ct)){let zt=St.groups;for(let Yt=0,ce=zt.length;Yt<ce;Yt++){let Ft=zt[Yt],le=Ct[Ft.materialIndex];le&&le.visible&&T.push(R,St,le,J,Dt.z,Ft,k)}}else Ct.visible&&T.push(R,St,Ct,J,Dt.z,null,k)}}}let Mt=R.children;for(let Nt=0,St=Mt.length;Nt<St;Nt++)yl(Mt[Nt],k,J,q)}function Mh(R,k,J,q){let{opaque:Y,transmissive:Mt,transparent:Nt}=R;w.setupLightsView(J),at===!0&&tt.setGlobalState(M.clippingPlanes,J),q&&gt.viewport($.copy(q)),Y.length>0&&jr(Y,k,J),Mt.length>0&&jr(Mt,k,J),Nt.length>0&&jr(Nt,k,J),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Sh(R,k,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ft=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new ln(1,1,{generateMipmaps:!0,type:Ft?Cn:rn,minFilter:ki,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let Mt=w.state.transmissionRenderTarget[q.id],Nt=q.viewport||$;Mt.setSize(Nt.z*M.transmissionResolutionScale,Nt.w*M.transmissionResolutionScale);let St=M.getRenderTarget(),Ct=M.getActiveCubeFace(),zt=M.getActiveMipmapLevel();M.setRenderTarget(Mt),M.getClearColor(Z),ot=M.getClearAlpha(),ot<1&&M.setClearColor(16777215,.5),M.clear(),ne&&Pt.render(J);let Yt=M.toneMapping;M.toneMapping=_n;let ce=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),at===!0&&tt.setGlobalState(M.clippingPlanes,q),jr(R,J,q),Gt.updateMultisampleRenderTarget(Mt),Gt.updateRenderTargetMipmap(Mt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let le=0,Pe=k.length;le<Pe;le++){let Me=k[le],{object:ve,geometry:Ge,material:Ut,group:$e}=Me;if(Ut.side===Ye&&ve.layers.test(q.layers)){let de=Ut.side;Ut.side=Ve,Ut.needsUpdate=!0,bh(ve,J,q,Ge,Ut,$e),Ut.side=de,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(Gt.updateMultisampleRenderTarget(Mt),Gt.updateRenderTargetMipmap(Mt))}M.setRenderTarget(St,Ct,zt),M.setClearColor(Z,ot),ce!==void 0&&(q.viewport=ce),M.toneMapping=Yt}function jr(R,k,J){let q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,Mt=R.length;Y<Mt;Y++){let Nt=R[Y],{object:St,geometry:Ct,group:zt}=Nt,Yt=Nt.material;Yt.allowOverride===!0&&q!==null&&(Yt=q),St.layers.test(J.layers)&&bh(St,k,J,Ct,Yt,zt)}}function bh(R,k,J,q,Y,Mt){D!==null&&Y.isNodeMaterial&&D.setObject(R,Y),R.onBeforeRender(M,k,J,q,Y,Mt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(M,k,J,q,R,Mt),Y.transparent===!0&&Y.side===Ye&&Y.forceSinglePass===!1?(Y.side=Ve,Y.needsUpdate=!0,M.renderBufferDirect(J,k,q,Y,R,Mt),Y.side=kn,Y.needsUpdate=!0,M.renderBufferDirect(J,k,q,Y,R,Mt),Y.side=Ye):M.renderBufferDirect(J,k,q,Y,R,Mt),R.onAfterRender(M,k,J,q,Y,Mt)}function wh(R){let k=0;for(let J of R)J.texture!==null&&k++;return k}function Bs(R,k,J){k.isScene!==!0&&(k=jt);let q=Bt.get(R),Y=w.state.lights,Mt=w.state.shadowsArray,Nt=Y.state.version,St=et.getParameters(R,Y.state,Mt,k,J,w.state.lightProbeGridArray),Ct=et.getProgramCacheKey(St),zt=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let Yt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=L.get(R.envMap||q.environment,Yt),q.envMapRotation=q.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",se),zt=new Map,q.programs=zt,q.programVariants=new Map);let ce=zt.get(Ct);if(ce!==void 0){if(q.currentProgram===ce&&q.lightsStateVersion===Nt)return Th(R,St),ce}else St.uniforms=et.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,J,St),R.onBeforeCompile(St,M),ce=et.acquireProgram(St,Ct),zt.set(Ct,ce),q.uniforms=St.uniforms;let Ft=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=tt.uniform),Th(R,St),q.needsLights=lf(R),q.lightsStateVersion=Nt,q.needsLights&&(Ft.ambientLightColor.value=Y.state.ambient,Ft.sunLights.value=Y.state.sun,Ft.sunLightShadows.value=Y.state.sunShadow,Ft.directionalLights.value=Y.state.directional,Ft.directionalLightShadows.value=Y.state.directionalShadow,Ft.spotLights.value=Y.state.spot,Ft.spotLightShadows.value=Y.state.spotShadow,Ft.rectAreaLights.value=Y.state.rectArea,Ft.ltc_1.value=Y.state.rectAreaLTC1,Ft.ltc_2.value=Y.state.rectAreaLTC2,Ft.pointLights.value=Y.state.point,Ft.pointLightShadows.value=Y.state.pointShadow,Ft.hemisphereLights.value=Y.state.hemi,Ft.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ft.sunShadowCascade.value=Y.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Y.state.spotLightMatrix,Ft.spotLightMap.value=Y.state.spotLightMap,Ft.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=wh(w.state.lightProbeGridArray),q.currentProgram=ce,q.uniformsList=null,ce}function rf(R,k,J,q,Y){let Mt=Bt.get(R),Nt=Mt.currentProgram.id+","+q+","+Y,St=Mt.programVariants.get(Nt);return St===void 0?(St=Bs(R,k,J),Mt.programVariants.set(Nt,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=q,Mt.toneMapping=Y),St}function Eh(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=Ps.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Th(R,k){let J=Bt.get(R);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function af(R,k,J,q,Y){k.isScene!==!0&&(k=jt),Gt.resetTextureUnits();let Mt=k.fog,Nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,St=V===null?M.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:he.workingColorSpace,Ct=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,zt=L.get(q.envMap||Nt,Ct),Yt=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ce=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ft=!!J.morphAttributes.position,le=!!J.morphAttributes.normal,Pe=!!J.morphAttributes.color,Me=_n;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Me=M.toneMapping);let ve=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ge=ve!==void 0?ve.length:0,Ut=Bt.get(q),$e=w.state.lights;if(at===!0&&(At===!0||R!==X)){let be=R===X&&q.id===H;tt.setState(q,R,be)}let de=!1,wi=!1;q.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==$e.state.version||Y.isBatchedMesh&&Ut.batching===!1||!Y.isBatchedMesh&&Ut.batching===!0||Y.isBatchedMesh&&Ut.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ut.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ut.instancing===!1||!Y.isInstancedMesh&&Ut.instancing===!0||Y.isSkinnedMesh&&Ut.skinning===!1||!Y.isSkinnedMesh&&Ut.skinning===!0||Y.isInstancedMesh&&Ut.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ut.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ut.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ut.instancingMorph===!1&&Y.morphTexture!==null||Ut.envMap!==zt||q.fog===!0&&Ut.fog!==Mt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==tt.numPlanes||Ut.numIntersection!==tt.numIntersection)||Ut.vertexAlphas!==Yt||Ut.vertexTangents!==ce||Ut.morphTargets!==Ft||Ut.morphNormals!==le||Ut.morphColors!==Pe||Ut.morphTargetsCount!==Ge||Ut.numLightProbeGrids!==wh(w.state.lightProbeGridArray)?de=!0:(Ut.outputColorSpace!==St||Ut.toneMapping!==Me)&&(wi=!0):(de=!0,Ut.__version=q.version);let We=Ut.currentProgram;(de===!0||wi===!0)&&(We=wi===!0?rf(q,k,Y,St,Me):Bs(q,k,Y),D&&q.isNodeMaterial&&D.onUpdateProgram(q,We,Ut));let ta=!1,ai=!1,Ei=!1,ue=We.getUniforms(),ke=Ut.uniforms;if(gt.useProgram(We.program)&&(ta=!0,ai=!0,Ei=!0),q.id!==H&&(H=q.id,ai=!0),ta||X!==R){gt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ue.setValue(z,"projectionMatrix",R.projectionMatrix),ue.setValue(z,"viewMatrix",R.matrixWorldInverse);let Fe=ue.map.cameraPosition;Fe!==void 0&&Fe.setValue(z,Vt.setFromMatrixPosition(R.matrixWorld)),ge.logarithmicDepthBuffer&&ue.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ue.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),X!==R&&(X=R,ai=!0,Ei=!0)}if(Ut.needsLights&&($e.state.sunShadowMap.length>0&&ue.setValue(z,"sunShadowMap",$e.state.sunShadowMap,Gt),$e.state.directionalShadowMap.length>0&&ue.setValue(z,"directionalShadowMap",$e.state.directionalShadowMap,Gt),$e.state.spotShadowMap.length>0&&ue.setValue(z,"spotShadowMap",$e.state.spotShadowMap,Gt),$e.state.pointShadowMap.length>0&&ue.setValue(z,"pointShadowMap",$e.state.pointShadowMap,Gt)),Y.isSkinnedMesh){ue.setOptional(z,Y,"bindMatrix"),ue.setOptional(z,Y,"bindMatrixInverse");let be=Y.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),ue.setValue(z,"boneTexture",be.boneTexture,Gt))}Y.isBatchedMesh&&(ue.setOptional(z,Y,"batchingTexture"),ue.setValue(z,"batchingTexture",Y._matricesTexture,Gt),ue.setOptional(z,Y,"batchingIdTexture"),ue.setValue(z,"batchingIdTexture",Y._indirectTexture,Gt),ue.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ue.setValue(z,"batchingColorTexture",Y._colorsTexture,Gt));let yn=J.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&O.update(Y,J,We),(ai||Ut.receiveShadow!==Y.receiveShadow)&&(Ut.receiveShadow=Y.receiveShadow,ue.setValue(z,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(ke.envMapIntensity.value=k.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=cx()),ai){if(ue.setValue(z,"toneMappingExposure",M.toneMappingExposure),Ut.needsLights&&of(ke,Ei),Mt&&q.fog===!0&&xt.refreshFogUniforms(ke,Mt),xt.refreshMaterialUniforms(ke,q,it,nt,w.state.transmissionRenderTarget[R.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let be=b,Fe=0;for(let Pn of w.state.lightProbeGridArray)Pn.texture!==null&&(be.textures[Fe]=Pn.texture,be.min[Fe]=Pn.boundingBox.min,be.max[Fe]=Pn.boundingBox.max,be.resolution[Fe]=Pn.resolution,be.intensity[Fe]=Pn.intensity,Fe++);for(let Pn in be)be[Pn].length=Fe;ke.probesSH.value=be.textures,ke.probesMin.value=be.min,ke.probesMax.value=be.max,ke.probesResolution.value=be.resolution,ke.probesIntensity.value=be.intensity}Ps.upload(z,Eh(Ut),ke,Gt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ps.upload(z,Eh(Ut),ke,Gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ue.setValue(z,"center",Y.center),ue.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ue.setValue(z,"normalMatrix",Y.normalMatrix),ue.setValue(z,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let be=q.uniformsGroups;for(let Fe=0,Pn=be.length;Fe<Pn;Fe++){let Rh=be[Fe];Et.update(Rh,We),Et.bind(Rh,We)}}return We}function of(R,k){R.ambientLightColor.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function lf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,k,J){let q=Bt.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Bt.get(R.texture).__webglTexture=k,Bt.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let J=Bt.get(R);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,J=0){V=R,I=k,B=J;let q=null,Y=!1,Mt=!1;if(R){let St=Bt.get(R);if(St.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(z.FRAMEBUFFER,St.__webglFramebuffer),$.copy(R.viewport),ht.copy(R.scissor),wt=R.scissorTest,gt.viewport($),gt.scissor(ht),gt.setScissorTest(wt),H=-1;return}else if(St.__webglFramebuffer===void 0)Gt.setupRenderTarget(R);else if(St.__hasExternalTextures)Gt.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Yt=R.depthTexture;if(St.__boundDepthTexture!==Yt){if(Yt!==null&&Bt.has(Yt)&&(R.width!==Yt.image.width||R.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(R)}}let Ct=R.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Mt=!0);let zt=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?q=zt[k][J]:q=zt[k],Y=!0):R.samples>0&&Gt.useMultisampledRTT(R)===!1?q=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?q=zt[J]:q=zt,$.copy(R.viewport),ht.copy(R.scissor),wt=R.scissorTest}else $.copy(_t).multiplyScalar(it).round(),ht.copy(kt).multiplyScalar(it).round(),wt=Zt;if(J!==0&&(q=P),gt.bindFramebuffer(z.FRAMEBUFFER,q)&&gt.drawBuffers(R,q),gt.viewport($),gt.scissor(ht),gt.setScissorTest(wt),Y){let St=Bt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,St.__webglTexture,J)}else if(Mt){let St=k;for(let Ct=0;Ct<R.textures.length;Ct++){let zt=Bt.get(R.textures[Ct]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ct,zt.__webglTexture,J,St)}}else if(R!==null&&J!==0){let St=Bt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,J)}H=-1};function Ah(R){let k=Bt.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=ge.textureFormatReadable(R.format),k.__typeReadable=ge.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,J,q,Y,Mt,Nt,St=0){if(!(R&&R.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let zt=gt.getBoundFramebuffer(z.READ_FRAMEBUFFER);gt.bindFramebuffer(z.READ_FRAMEBUFFER,Ct);try{let Yt=R.textures[St],ce=Yt.format,Ft=Yt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let le=Ah(Yt);if(le.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-q&&J>=0&&J<=R.height-Y&&z.readPixels(k,J,q,Y,pt.convert(ce),pt.convert(Ft),Mt)}finally{gt.bindFramebuffer(z.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,k,J,q,Y,Mt,Nt,St=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(k>=0&&k<=R.width-q&&J>=0&&J<=R.height-Y){let zt=gt.getBoundFramebuffer(z.READ_FRAMEBUFFER);gt.bindFramebuffer(z.READ_FRAMEBUFFER,Ct);let Yt=R.textures[St],ce=Yt.format,Ft=Yt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let le=Ah(Yt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Pe),z.bufferData(z.PIXEL_PACK_BUFFER,Mt.byteLength,z.STREAM_READ),z.readPixels(k,J,q,Y,pt.convert(ce),pt.convert(Ft),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(z.READ_FRAMEBUFFER,zt);let Me=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Zu(z,Me,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Pe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Pe),z.deleteSync(Me),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,J=0){let q=Math.pow(2,-J),Y=Math.floor(R.image.width*q),Mt=Math.floor(R.image.height*q),Nt=k!==null?k.x:0,St=k!==null?k.y:0;Gt.setTexture2D(R,0),gt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Nt,St,Y,Mt),gt.unbindTexture()},this.copyTextureToTexture=function(R,k,J=null,q=null,Y=0,Mt=0){let Nt,St,Ct,zt,Yt,ce,Ft,le,Pe,Me=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(J!==null)Nt=J.max.x-J.min.x,St=J.max.y-J.min.y,Ct=J.isBox3?J.max.z-J.min.z:1,zt=J.min.x,Yt=J.min.y,ce=J.isBox3?J.min.z:0;else{let ue=Math.pow(2,-Y);Nt=Math.floor(R.width*ue),St=Math.floor(R.height*ue),R.isDataArrayTexture?Ct=Me.depth:R.isData3DTexture?Ct=Math.floor(Me.depth*ue):Ct=1,zt=0,Yt=0,ce=0}q!==null?(Ft=q.x,le=q.y,Pe=q.z):(Ft=0,le=0,Pe=0);let ve=pt.convert(k.format),Ge=pt.convert(k.type),Ut;k.isData3DTexture?(Gt.setTexture3D(k,0),Ut=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Gt.setTexture2DArray(k,0),Ut=z.TEXTURE_2D_ARRAY):(Gt.setTexture2D(k,0),Ut=z.TEXTURE_2D),gt.activeTexture(z.TEXTURE0),gt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),gt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),gt.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let $e=gt.getParameter(z.UNPACK_ROW_LENGTH),de=gt.getParameter(z.UNPACK_IMAGE_HEIGHT),wi=gt.getParameter(z.UNPACK_SKIP_PIXELS),We=gt.getParameter(z.UNPACK_SKIP_ROWS),ta=gt.getParameter(z.UNPACK_SKIP_IMAGES);gt.pixelStorei(z.UNPACK_ROW_LENGTH,Me.width),gt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me.height),gt.pixelStorei(z.UNPACK_SKIP_PIXELS,zt),gt.pixelStorei(z.UNPACK_SKIP_ROWS,Yt),gt.pixelStorei(z.UNPACK_SKIP_IMAGES,ce);let ai=R.isDataArrayTexture||R.isData3DTexture,Ei=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let ue=Bt.get(R),ke=Bt.get(k),yn=Bt.get(ue.__renderTarget),be=Bt.get(ke.__renderTarget);gt.bindFramebuffer(z.READ_FRAMEBUFFER,yn.__webglFramebuffer),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Fe=0;Fe<Ct;Fe++)ai&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,Y,ce+Fe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(k).__webglTexture,Mt,Pe+Fe)),z.blitFramebuffer(zt,Yt,zt+Nt,Yt+St,Ft,le,Ft+Nt,le+St,z.DEPTH_BUFFER_BIT,z.NEAREST);gt.bindFramebuffer(z.READ_FRAMEBUFFER,null),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||Bt.has(R)){let ue=Bt.get(R),ke=Bt.get(k);gt.bindFramebuffer(z.READ_FRAMEBUFFER,F),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let yn=0;yn<Ct;yn++)ai?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ue.__webglTexture,Y,ce+yn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ue.__webglTexture,Y),Ei?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.__webglTexture,Mt,Pe+yn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ke.__webglTexture,Mt),Y!==0?z.blitFramebuffer(zt,Yt,zt+Nt,Yt+St,Ft,le,Ft+Nt,le+St,z.COLOR_BUFFER_BIT,z.NEAREST):Ei?z.copyTexSubImage3D(Ut,Mt,Ft,le,Pe+yn,zt,Yt,Nt,St):z.copyTexSubImage2D(Ut,Mt,Ft,le,zt,Yt,Nt,St);gt.bindFramebuffer(z.READ_FRAMEBUFFER,null),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ei?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ut,Mt,Ft,le,Pe,Nt,St,Ct,ve,Ge,Me.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Ut,Mt,Ft,le,Pe,Me.width,Me.height,Ct,ve,Me.data):z.texSubImage3D(Ut,Mt,Ft,le,Pe,Nt,St,Ct,ve,Ge,Me):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Mt,Ft,le,Nt,St,ve,Ge,Me.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Mt,Ft,le,Me.width,Me.height,ve,Me.data):z.texSubImage2D(z.TEXTURE_2D,Mt,Ft,le,Nt,St,ve,Ge,Me);gt.pixelStorei(z.UNPACK_ROW_LENGTH,$e),gt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,de),gt.pixelStorei(z.UNPACK_SKIP_PIXELS,wi),gt.pixelStorei(z.UNPACK_SKIP_ROWS,We),gt.pixelStorei(z.UNPACK_SKIP_IMAGES,ta),Mt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Ut),gt.unbindTexture()},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&Gt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Gt.setTextureCube(R,0):R.isData3DTexture?Gt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Gt.setTexture2DArray(R,0):Gt.setTexture2D(R,0),gt.unbindTexture()},this.resetState=function(){I=0,B=0,V=null,gt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var me=s=>{let t=new Lt(s);return[t.r,t.g,t.b]},ii=class{constructor(t={}){this.p=[],this.n=[],this.i=[],this.x=Object.fromEntries(Object.keys(t).map(e=>[e,[]])),this.sz=t}vert(t,e,n,i,r,a,o){let l=this.p.length/3;this.p.push(t,e,n),this.n.push(i,r,a);for(let c in this.x)this.x[c].push(...o[c]);return l}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}geometry(){let t=new Ee;t.setAttribute("position",new $t(this.p,3)),t.setAttribute("normal",new $t(this.n,3));for(let e in this.x)t.setAttribute(e,new $t(this.x[e],this.sz[e]));return t.setIndex(this.p.length/3>65535?new Qn(this.i,1):new Pi(this.i,1)),t.computeBoundingSphere(),t}get empty(){return!this.i.length}};function _e(s){let t=new ii({color:3});for(let[e,n,i]of s){let r=e.index?e.toNonIndexed():e;i&&r.applyMatrix4(i),r.attributes.normal||r.computeVertexNormals();let a=r.attributes.position,o=r.attributes.normal,l=typeof n=="function"?null:me(n);for(let c=0;c<a.count;c++){let f=a.getX(c),m=a.getY(c),h=a.getZ(c);t.i.push(t.vert(f,m,h,o.getX(c),o.getY(c),o.getZ(c),{color:l||n(f,m,h)}))}}return t.geometry()}var mt=(s,t,e,n=0,i=0,r=0,a=1)=>new re().compose(new N(s,t,e),new Le().setFromEuler(new nn(n,i,r)),Array.isArray(a)?new N(...a):new N(a,a,a));function Wi(s,t,e=.06){let n=new ws(s.map(r=>new rt(r[0],r[1]))),i=new Sr(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,steps:1});return i.translate(0,0,-(t-2*e)/2),i}function xe(s,t,e,n=6){let i=new N(...s),r=new N(...t),a=r.clone().sub(i),o=new ti(e,e,a.length(),n);return o.applyQuaternion(new Le().setFromUnitVectors(new N(0,1,0),a.normalize())),o.translate((i.x+r.x)/2,(i.y+r.y)/2,(i.z+r.z)/2),o}var ze=(s,t=0)=>{let e=s*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};var qr={};hf(qr,{awning:()=>dh,barrier:()=>fx,bench:()=>ux,bicycle:()=>fl,bollard:()=>mx,bus:()=>eh,cafe:()=>ch,car:()=>th,curbstone:()=>gx,handlebar:()=>rh,hedge:()=>fh,lamp:()=>lh,parasol:()=>px,person:()=>ih,planter:()=>hx,pole:()=>hh,rack:()=>dx,rider:()=>sh,shelter:()=>oh,signal:()=>ah,tram:()=>nh,trees:()=>jc,unitBox:()=>uh});var qt=(s,t,e)=>new pi(s,t,e),De=(s,t,e,n=8)=>new ti(s,t,e,n),si=(s,t=10,e=8)=>new Ui(s,t,e);function jc(){return[0,1,2].map(s=>{let t=[],e=a=>{let o=Math.sin(s*91.7+a*47.3)*43758.5;return o-Math.floor(o)};t.push([new ti(.022,.036,.5,7),"#7a6a57",mt(0,.25,0)]);for(let a=0;a<3;a++){let o=a*2.1+s;t.push([xe([0,.36,0],[Math.cos(o)*.2,.62,Math.sin(o)*.2],.013,5),"#7a6a57"])}let n=[[0,.72,0,.36]];for(let a=0;a<6;a++){let o=a/6*6.283+e(a)*.7;n.push([Math.cos(o)*(.24+e(a+9)*.06),.58+e(a+20)*.16,Math.sin(o)*(.24+e(a+5)*.06),.2+e(a+30)*.07])}n.push([.06,.86,-.05,.22]);let i=me(["#4f7f45","#567f3f","#4a7a4c"][s]),r=me(["#8fbb6e","#9abf6b","#86b478"][s]);for(let[a,o,l,c]of n){let f=new Ts(c,2),m=f.attributes.position;for(let h=0;h<m.count;h++){let p=m.getX(h),d=m.getY(h),v=m.getZ(h),g=1+.1*Math.sin(p*23+s)*Math.sin(d*21+2)+.08*Math.sin(v*27+p*13);m.setXYZ(h,p*g,d*g*.86,v*g),f.attributes.normal.setXYZ(h,p/c,d/c,v/c)}t.push([f,(h,p)=>{let d=Math.max(0,Math.min(1,(p-.42)/.55));return i.map((v,g)=>v+(r[g]-v)*d)},mt(a,o,l)])}return _e(t)})}function th(){let s=_e([[Wi([[-2.1,.34],[-2.13,.72],[-1.98,.93],[-1.15,1],[.95,.98],[1.92,.82],[2.12,.62],[2.12,.34]],1.76,.09),"#ffffff"],[Wi([[-1.52,1.42],[-1.3,1.5],[.02,1.52],[.3,1.43]],1.36,.05),"#ffffff"]]),t=[];for(let n of[-1.32,1.34])for(let i of[-.8,.8])t.push([De(.33,.33,.2,16),"#24231f",mt(n,.33,i,Math.PI/2)]),t.push([De(.18,.18,.215,10),"#a9a6a0",mt(n,.33,i,Math.PI/2)]);let e=_e([[Wi([[-1.86,.96],[-1.46,1.46],[.16,1.48],[1.06,.96]],1.5,.05),"#2b3238"],...t,[qt(.06,.13,.42),"#f3efe2",mt(2.1,.7,.6)],[qt(.06,.13,.42),"#f3efe2",mt(2.1,.7,-.6)],[qt(.06,.14,.4),"#b03a34",mt(-2.11,.78,.62)],[qt(.06,.14,.4),"#b03a34",mt(-2.11,.78,-.62)],[qt(.03,.13,.52),"#f0cf4a",mt(2.14,.46,0)],[qt(.03,.13,.52),"#f0cf4a",mt(-2.14,.52,0)],[qt(4,.2,1.6),"#2a2926",mt(0,.3,0)]]);return{paint:s,rest:e}}function eh(){let s=[[Wi([[-6,.34],[-6,3],[-5.9,3.1],[5.75,3.1],[5.98,2.7],[6,.34]],2.55,.1),"#1f4fa8"],[qt(11.4,.5,2.56),"#e9edf2",mt(0,.72,0)],[qt(10.6,1.05,2.58),"#26313b",mt(-.35,1.95,0)],[qt(.12,1.5,2.3),"#26313b",mt(5.95,1.85,0)],[qt(.1,.34,1.7),"#1a1a18",mt(5.99,2.82,0)],[qt(.05,.2,1.2),"#f2b63c",mt(6.04,2.82,0)],[qt(6,.18,1.7),"#dfe4ea",mt(-1,3.16,0)]];for(let t of[4.6,.6,-3.2])s.push([qt(1.15,2.2,.05),"#1c252d",mt(t,1.55,1.28)]);for(let t=-5;t<5;t+=1.45)s.push([qt(.07,1.05,2.62),"#1f4fa8",mt(t,1.95,0)]);for(let t of[-3.6,3.7])for(let e of[-1.12,1.12])s.push([De(.5,.5,.3,16),"#22211e",mt(t,.5,e,Math.PI/2)]),s.push([De(.26,.26,.32,10),"#b7b4ae",mt(t,.5,e,Math.PI/2)]);for(let t of[-.95,.95])s.push([qt(.08,.16,.36),"#f7f3e6",mt(6.02,.72,t)]),s.push([qt(.06,.3,.2),"#b03a34",mt(-6.03,.95,t)]);return _e(s)}function nh(s){let t=[];for(let e=-1;e<=1;e++){let n=e*10.6;t.push([Wi([[-5.1,.4],[-5.1,3.3],[-4.9,3.45],[e===1?4.2:4.9,3.45],[5.1,e===1?2.2:3.3],[5.1,.4]],2.65,.1),"#eceae4",mt(n,0,0)]),t.push([qt(9.4,1.1,2.68),"#232b31",mt(n,2.1,0)]),t.push([qt(10,.4,2.68),s,mt(n,.75,0)]),t.push([qt(4,.3,1.8),"#cfccc4",mt(n,3.6,0)]),e<1&&t.push([qt(.6,2.7,2.2),"#3a3936",mt(n+5.3,1.9,0)])}return _e(t)}function ih(){let s=_e([[De(.068,.05,.82,8),"#ffffff",mt(0,-.41,0)],[si(.068,8,6),"#ffffff"],[qt(.25,.075,.095),"#6b645a",mt(.055,-.835,0)]]),t=_e([[De(.05,.036,.54,9),"#ffffff",mt(0,-.27,0)],[si(.05,9,7),"#ffffff"],[si(.042,7,6),"#c99b78",mt(.01,-.57,0)]]),e=new br([[.001,-.09],[.14,-.085],[.146,.03],[.126,.18],[.15,.36],[.158,.46],[.128,.55],[.055,.595],[.001,.6]].map(o=>new rt(...o)),14);e.scale(.7,1,1.18);let n=_e([[e,"#ffffff"]]),i=[[si(.098,12,9),"#c99b78",mt(.004,.13,0,0,0,0,[1,1.2,.9])],[De(.042,.048,.1,8),"#c99b78",mt(0,.01,0)]],r=_e([...i,[si(.106,12,8),"#3a3029",mt(-.016,.168,0,0,0,.2,[1,1,.97])]]),a=_e([...i,[si(.108,12,8),"#6a4a33",mt(-.018,.165,0,0,0,.2,[1,1.05,1])],[(()=>{let o=new ys(.075,.17,4,10);return o.scale(.62,1,1.18),o})(),"#6a4a33",mt(-.062,.055,0,0,0,-.08)]]);return{leg:s,arm:t,torso:n,head:r,head2:a}}var zd=(s,t)=>[[new Fi(s,.022,6,22),"#26241f",mt(t,s,0)],[new Fi(s*.9,.008,4,20),"#b9b5ac",mt(t,s,0)],...[0,1,2,3].map(e=>[xe([t-Math.cos(e*.785)*s,s-Math.sin(e*.785)*s,0],[t+Math.cos(e*.785)*s,s+Math.sin(e*.785)*s,0],.004,3),"#a5a199"])];function fl(s="#8c2f2a"){let e=[-.22,.86,0],n=[-.02,.32,0],i=[.44,.84,0];return _e([...zd(.34,-.52),...zd(.34,.54),[xe([-.52,.34,0],n,.016),s],[xe([-.52,.34,0],e,.013),s],[xe(n,e,.018),s],[xe(n,i,.02),s],[xe(e,i,.018),s],[xe(i,[.54,.34,0],.016),s],[xe(e,[-.25,.95,0],.014),"#3a3732"],[qt(.26,.05,.14),"#26241f",mt(-.25,.97,0)],[xe(i,[.42,1.02,0],.014),"#3a3732"],[xe([.42,1.02,-.27],[.42,1.02,.27],.013),"#3a3732"]])}function sh(){return _e([[(()=>{let s=new ys(.16,.36,4,9);return s.scale(.8,1,1.1),s})(),"#ffffff",mt(-.06,1.27,0,0,0,-.42)],[si(.105,10,8),"#c99b78",mt(.14,1.68,0)],[si(.128,10,7),"#e9e4d8",mt(.125,1.72,0,0,0,-.1,[1.1,.86,.95])],[xe([.05,1.46,.17],[.4,1.05,.24],.036),"#c99b78"],[xe([.05,1.46,-.17],[.4,1.05,-.24],.036),"#c99b78"],[xe([-.2,1,.09],[.16,.76,.1],.07),"#4a4f58"],[xe([.16,.76,.1],[.04,.36,.1],.052),"#4a4f58"],[xe([-.2,1,-.09],[.12,.62,-.1],.07),"#4a4f58"],[xe([.12,.62,-.1],[-.08,.24,-.1],.052),"#4a4f58"]])}function rh(){let s=[[-.33,.02,.1],[-.24,.02,.03],[-.1,0,0],[.1,0,0],[.24,.02,.03],[.33,.02,.1]].map(e=>new N(...e)),t=new wr(new bs(s),24,.013,8);return _e([[t,"#3d3b37"],[xe([-.345,.02,.12],[-.265,.02,.045],.021,10),"#1f1e1b"],[xe([.345,.02,.12],[.265,.02,.045],.021,10),"#1f1e1b"],[xe([0,0,0],[0,-.05,.05],.02,10),"#57544e"],[xe([0,-.05,.05],[0,-.42,-.06],.022,10),"#8c2f2a"],[De(.03,.034,.03,14),"#b9b5ac",mt(.15,.03,0)],[si(.033,12,8),"#cfcbc2",mt(.15,.045,0,0,0,0,[1,.7,1])],[xe([-.2,0,0],[-.29,0,.03],.006,5),"#8d8a83"],[xe([.2,0,0],[.29,0,.03],.006,5),"#8d8a83"],[qt(.07,.045,.05),"#2a2926",mt(0,.035,-.035)],[new Fi(.34,.024,8,40),"#23221e",mt(0,-.82,-.36,0,Math.PI/2)]])}function ah(){return _e([[De(.055,.07,3.3,8),"#4b4a46",mt(0,1.65,0)],[qt(.26,.92,.3),"#1b1b1a",mt(.06,3.1,0)],[De(.09,.09,.03,12),"#5a2320",mt(.2,3.4,0,0,0,Math.PI/2)],[De(.09,.09,.03,12),"#5c4a1c",mt(.2,3.1,0,0,0,Math.PI/2)],[De(.095,.095,.035,12),"#41c463",mt(.2,2.8,0,0,0,Math.PI/2)]])}function oh(){return _e([[qt(4.2,.09,1.55),"#3f3e3a",mt(0,2.5,0)],[qt(4,1.75,.04),"#b9ccd3",mt(0,1.4,.68)],[qt(.05,1.75,1.2),"#b9ccd3",mt(2,1.4,.1)],...[-2,2].map(s=>[qt(.09,2.5,.09),"#3f3e3a",mt(s,1.25,.68)]),[qt(2.7,.07,.38),"#8d7a5e",mt(-.2,.47,.42)],[qt(.07,.45,.3),"#3f3e3a",mt(-1.3,.23,.42)],[qt(.07,.45,.3),"#3f3e3a",mt(.9,.23,.42)],[De(.04,.04,2.7,6),"#3f3e3a",mt(-2.7,1.35,-.4)],[qt(.5,.62,.05),"#1f4fa8",mt(-2.7,2.5,-.4)],[qt(.34,.14,.06),"#ffffff",mt(-2.7,2.6,-.4)]])}function lh(){return _e([[De(.05,.085,7.4,8),"#6e6b64",mt(0,3.7,0)],[xe([0,7.3,0],[1.5,7.6,0],.04),"#6e6b64"],[qt(.7,.08,.22),"#565049",mt(1.75,7.6,0)]])}function ch(){let s=[[De(.02,.02,2.3,6),"#8a7a62",mt(0,1.15,0)],[new Ms(1.15,.42,8),"#f1ece0",mt(0,2.4,0)],[De(.34,.34,.03,16),"#e3dccd",mt(0,.74,0)],[De(.03,.03,.74,6),"#5a5750",mt(0,.37,0)]];for(let t of[-1,1]){s.push([qt(.38,.04,.38),"#a98f68",mt(t*.66,.45,0)]),s.push([qt(.04,.42,.38),"#a98f68",mt(t*.84,.68,0)]);for(let e of[-.16,.16])for(let n of[-.16,.16])s.push([qt(.025,.45,.025),"#6d5c42",mt(t*.66+e,.22,n)])}return _e(s)}function hx(){let s=[[qt(1.7,.56,.7),"#8d7257",mt(0,.28,0)],[qt(1.76,.06,.76),"#7a6248",mt(0,.57,0)]];for(let[t,e,n,i]of[[-.52,.04,.34,"#6f9f57"],[0,-.06,.4,"#7fb064"],[.5,.05,.33,"#64924e"]]){let r=new Ts(n,1);r.scale(1,.86,.92),s.push([r,i,mt(t,.6+n*.55,e)])}return _e(s)}function ux(){let s=[[qt(1.8,.07,.44),"#a07c52",mt(0,.45,0)],[qt(1.8,.34,.06),"#a07c52",mt(0,.74,.21,-.16)]];for(let t of[-.72,.72])s.push([qt(.08,.44,.42),"#4b4a46",mt(t,.22,0)]);return _e(s)}function dx(){let s=[];for(let t of[-1.5,-.5,.5,1.5])s.push([xe([t,0,-.42],[t,.78,-.42],.028),"#4b4a46"],[xe([t,0,.42],[t,.78,.42],.028),"#4b4a46"],[xe([t,.78,-.42],[t,.78,.42],.028),"#4b4a46"]);for(let[t,e]of[[-1.38,"#33689c"],[.62,"#c8553d"]]){let n=fl(e);n.applyMatrix4(mt(t,0,0,0,Math.PI/2));let i=n.attributes.position,r=n.attributes.color,a=new Ee;a.setAttribute("position",i),a.setAttribute("normal",n.attributes.normal),n.index&&a.setIndex(n.index),s.push([a,e])}return _e(s)}function fx(){let s=[];for(let t=0;t<6;t++)s.push([qt(.05,.26,.5),t%2?"#f7f4ec":"#c5382c",mt(0,.62,-1.25+t*.5)]);for(let t of[-1.2,1.2])s.push([qt(.07,.76,.07),"#55534d",mt(0,.38,t)],[qt(.7,.07,.12),"#3f3e3a",mt(0,.035,t)]);return _e(s)}function px(){return _e([[De(.045,.045,2.9,8),"#6e6b64",mt(0,1.45,0)],[De(.32,.36,.12,12),"#6e6b64",mt(0,.06,0)],[new Ms(1.75,.62,10),"#e9c78f",mt(0,2.9,0)]])}var mx=()=>_e([[De(.06,.07,.72,8),"#4b4a46",mt(0,.36,0)],[De(.063,.063,.1,8),"#f7f4ec",mt(0,.58,0)]]),gx=()=>_e([[qt(1.7,.14,.3),"#d8d2c4",mt(0,.07,0)]]),hh=()=>_e([[De(.035,.04,3,7),"#55534d",mt(0,1.5,0)]]),uh=()=>{let s=qt(1,1,1);return s.translate(0,.5,0),_e([[s,"#ffffff"]])},dh=()=>_e([[Wi([[0,0],[0,.55],[.06,.55],[1,.12],[1,0],[.96,0]],1,0),"#ffffff"]]),fh=()=>{let s=qt(1,1,1,6,2,1);return s.translate(0,.5,0),_e([[s,(t,e)=>me(e>.6?"#86ab66":"#5f8a4c")]])};var ph=`
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`;function kd(s){let t=new sn({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aUv;attribute vec4 aB;varying vec2 vU;flat varying vec4 vB;varying vec3 vW;varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aUv;vB=aB;vW=(modelMatrix*vec4(position,1.)).xyz;vNw=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU;flat varying vec4 vB;varying vec3 vW;varying vec3 vNw;uniform vec3 uSkyLo,uSkyHi;uniform float uNight;
${ph}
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
  c*=mix(.80,1.,smoothstep(0.,1.4,vU.y));diffuseColor.rgb=c; }`)},t}function Hd(s){let t=new sn({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aK;attribute vec2 aS;varying float vK;varying vec2 vS;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=aK;vS=aS;vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vK;varying vec2 vS;varying vec3 vW;uniform vec3 uSkyLo,uSkyHi;uniform float uTime,uNight,uRw;
${ph}
float grid(vec2 p,vec2 sz,float t){vec2 q=p/sz,f=abs(fract(q-.5)-.5)*sz,w=max(fwidth(p),vec2(.001));vec2 l=1.-smoothstep(vec2(t),vec2(t)+w*1.2,f);return max(l.x,l.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
{ float k=floor(vK+.5);vec2 q=vW.xz;float wd=max(fwidth(q.x),fwidth(q.y));float near=1.-smoothstep(.03,.14,wd);vec3 c=diffuseColor.rgb;
  if(k<.5){float n=vn(q*.35),g=h21(floor(q*42.));c*=.93+.09*n+.07*(g-.5)*near;float crack=smoothstep(.035,.0,abs(vn(q*.22+7.)-.5))*near;c*=1.-.10*crack;}
  else if(k<1.5){float row=floor(vS.y/.2);vec2 p=vec2(vS.x+mod(row,2.)*.1,vS.y);float j=grid(p,vec2(.2,.2),.006);float t=h21(vec2(floor(p.x/.2),row));c*=1.+(t-.5)*.09*near;c*=1.-.16*j*near;c*=.97+.05*vn(q*.4);}
  else if(k<2.5){c*=.90+.16*vn(q*1.1);c=mix(c,c*vec3(.80,.92,.70),smoothstep(.45,.75,vn(q*.5+3.)));}
  else if(k<3.5){float n=vn(q*.6)*.5+vn(q*3.7)*.5;c*=.84+.28*n;c*=1.+(vn(q*23.)-.5)*.30*near;}
  else if(k<4.5){c*=.96+.06*vn(q*.8);}
  else if(k<5.5){float j=grid(vS,vec2(.6,.3),.006);float t=h21(floor(vS/vec2(.6,.3)));c*=1.+(t-.5)*.08*near;c*=1.-.14*j*near;}
  else if(k<6.5){c*=.95+.08*vn(q*1.6);}
  else if(k<7.5){c*=.90+.18*vn(q*5.);}
  else if(k>8.5&&k<9.5){vec2 n=vec2(vn(q*.5+uTime*.35),vn(q*.7-uTime*.28))-.5;vec3 V=normalize(cameraPosition-vW);float f=pow(1.-clamp(V.y+n.x*.12,0.,1.),4.);c=mix(c,uSkyHi,.25+.5*f);c+=vec3(.12)*smoothstep(.62,.8,vn(q*1.4+n*2.+uTime*.5));}
  /* the pools of light under the lamps, every 32 m on alternating sides, as the lamps stand */
  if(uNight>.01&&k!=3.){float n=floor((vS.x-14.)/32.+.5),dS=vS.x-14.-n*32.,sd=mod(n,2.)<.5?-1.:1.,dU=vS.y-sd*(uRw*.5-1.1);float gl=exp(-(dS*dS*.022+dU*dU*.045));totalEmissiveRadiance+=c*vec3(1.,.74,.42)*gl*uNight*1.05;}
  diffuseColor.rgb=c; }`)},t}function Vd(s,t){return s.onBeforeCompile=e=>{e.uniforms.uNight=t.uNight,e.uniforms.uWin={value:new Lt("#26313b")},e.uniforms.uWin2={value:new Lt("#232b31")},e.uniforms.uTail={value:new Lt("#b03a34")},e.uniforms.uHead={value:new Lt("#f3efe2")},e.uniforms.uLamp={value:new Lt("#565049")},e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;uniform vec3 uWin,uWin2,uTail,uHead,uLamp;`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 v=vColor.rgb;float e=.004;if(uNight>.01){if(distance(v,uWin)<e||distance(v,uWin2)<e)totalEmissiveRadiance+=vec3(1.,.84,.58)*.55*uNight;else if(distance(v,uTail)<e)totalEmissiveRadiance+=vec3(.9,.06,.03)*uNight;else if(distance(v,uHead)<e)totalEmissiveRadiance+=vec3(1.,.95,.82)*1.4*uNight;else if(distance(v,uLamp)<e)totalEmissiveRadiance+=vec3(1.,.80,.50)*1.3*uNight;} }`)},s}function Gd(s){let t=new sn({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying vec3 vL;varying float vH;varying float vD;`).replace("#include <project_vertex>",`#include <project_vertex>
vD=length(mvPosition.xyz);`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position;vH=position.y;
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.7+instanceMatrix[3].z*.5;float am=smoothstep(.25,1.,position.y)*.018;transformed.x+=sin(uTime*1.1+ph+position.y*3.)*am;transformed.z+=cos(uTime*.9+ph)*am;
#endif`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;varying float vH;varying float vD;uniform float uThin;
${ph}`).replace("#include <color_fragment>",`#include <color_fragment>
{ float leaf=step(.001,diffuseColor.g-diffuseColor.r);if(uThin>.5&&leaf>.5&&vD<2.4&&h21(floor(gl_FragCoord.xy))>smoothstep(.7,2.4,vD))discard;vec3 p=vL*11.;float w=fwidth(p.x)+fwidth(p.y)+fwidth(p.z);float n=vn(p.xy+p.z)*.45+vn(p.zy*2.3+4.)*.3+vn(p.xz*5.1+p.y*3.7)*.35;float d=1.-smoothstep(.5,2.2,w);diffuseColor.rgb*=mix(1.,mix(1.,.66+.68*n,.35+.65*d),leaf); }`)},t}var Je=(s,t)=>s.rw/2+(s.car&&s.bk[t]?s.bk[t].w+.35:0),Xi=class{constructor(t,e){this.W=t,this.src=e;let n=e.solid(t),i=(u,S,E)=>{for(let M=Math.max(0,Math.floor(u-E));M<=Math.min(n.length-1,Math.ceil(u+E));M++)for(let C of n[M])if(S+E>C[0]&&S-E<C[1])return!0;return!1},r=(u,S,E)=>e.inCut(t,u,S,E),a=(u,S)=>t.at(u,Math.max(0,Math.min(t.len,S))),o=e.walls(t),l=(u,S)=>{let E=o[u][Math.max(0,Math.min(o[u].length-1,Math.round(S)))];return E??99},c=(u,S,E)=>{let M=S>0?1:-1,C=t.blockAt(u);if(!C.car)return!1;for(let D=-4;D<=4;D++){let P=l(M,u+D)-Math.max(0,Math.abs(D)-1)*.25;if(!(Math.abs(D)>1&&P-Je(C,M)>2.2)&&Math.max(Math.abs(S)-E-Je(C,M),P-Math.abs(S)-E)<.7)return!0}return!1},f=(u,S)=>{for(let E=-3.5;E<=3.5;E+=1)if(l(u,S+E)-Je(t.blockAt(S+E),u)<.8)return!0;return!1},m=this.sig=[],h=this.shelters=[],p=this.poles=[],d=this.lamps=[],v=this.cafes=[],g=this.parked=[],_=this.more=t.more||[];this.hid=new Set;let y=this.moved=new Map;this.trees=t.T.concat(t.newTrees||[]).filter(u=>{let S=i(u.s,u.u,.05);return S&&this.hid.add(u.id),!S}).map(u=>{let S=u.u>0?1:-1,E=t.blockAt(u.s),M=Math.abs(u.u);if(!E.car)return u;let C=Je(E,S),D=Math.min(l(S,u.s-1),l(S,u.s),l(S,u.s+1));if(M<C-.2||M>D||Math.max(M-C,D-M)-.24>.72||D-C<1.18)return u;let P=S*(M-C<D-M+.3?C+.26:D-.26);return y.set(u.id,P),{...u,u:P}});for(let u of t.zebra){let S=t.blockAt(u.s);u.sig!==!1&&m.push({s:u.s-2.6,u:Je(S,1)+.5,a:Math.PI,z:u},{s:u.s+2.6,u:-Je(S,-1)-.5,a:0,z:u})}for(let u=m.length-1;u>=0;u--)i(m[u].s,m[u].u,.1)&&m.splice(u,1);for(let u of t.stops){let S=t.blockAt(u.s),E=Je(S,u.side),M=a(u.side>0?t.oR:t.oL,u.s)-E;r(u.side,u.s,3)||i(u.s,u.side*(E+.5),.2)||(M>2.7&&!i(u.s,u.side*(E+1.2),2.4)?h.push({s:u.s,u:u.side*(E+1.25),a:u.side>0?0:Math.PI}):c(u.s,u.side*(E+.35),.08)||p.push({s:u.s,u:u.side*(E+.35),a:0}))}for(let u of t.signs){let S=t.blockAt(u.s),E=u.side*(Je(S,u.side)+.45);!i(u.s,E,.1)&&!c(u.s,E,.08)&&p.push({s:u.s,u:E,a:0,name:u.name})}for(let u of e.shops(t)){if(u.g!==2||ze(Math.round(u.x*7+u.y),3)<.35)continue;let S=u.u>=0?1:-1,E=t.blockAt(u.s),M=e.walls(t)[S][Math.round(u.s)]||0,C=M-Je(E,S);M>25||C<4.2||r(S,u.s,2)||v.some(D=>Math.abs(D.s-u.s)<3.4&&D.u*S>0)||h.some(D=>D.u*S>0&&Math.abs(D.s-u.s)<6)||v.push({s:u.s,u:S*(M-1.25),a:0})}for(let u=14;u<t.len;u+=32){let S=Math.round(u/32)%2?1:-1,E=t.blockAt(u),M=E.car?S*(Je(E,S)+.42):S*a(S>0?t.oR:t.oL,u)*.8;r(S,u,1)||i(u,M,.2)||c(u,M,.14)||this.trees.some(C=>C.u*S>0&&Math.abs(C.s-u)<2.2&&Math.abs(C.u-M)<2)||h.some(C=>C.u*S>0&&Math.abs(C.s-u)<4)||_.some(C=>Math.abs(C.s-u)<3)||d.push({s:u,u:M,a:S>0?Math.PI/2:-Math.PI/2})}let x=this.gaps=[];for(let u=1;u<t.blocks.length;u++)for(let S of[1,-1]){let E=e.rideAt(t.blocks[u-1],S),M=e.rideAt(t.blocks[u],S);Math.abs(E.u-M.u)>1.2&&x.push(t.blocks[u].s0)}for(let u of t.blocks)for(let S of u.st){if(S.k!=="park")continue;let E=(S.u0+S.u1)/2,M=E>0?1:-1;for(let C=Math.ceil(u.s0/5.7)*5.7+2.8;C<u.s1-2;C+=5.7){let D=Math.round(C*10)+M*7919;ze(D,5)<.14||i(C,E,1)||f(M,C)||r(M,C,3.2)||t.zebra.some(P=>Math.abs(P.s-C)<7)||t.stops.some(P=>P.side===M&&Math.abs(P.s-C)<10)||x.some(P=>Math.abs(P-C)<10)||(t.noPark||[]).some(P=>(!P.side||P.side===M)&&C>P.s0-2.3&&C<P.s1+2.3)||g.push({s:C,u:E,a:M>0?0:Math.PI,id:D})}}let b=this.O=[],T=(u,S,E,M,C)=>b.push({s:u,u:S,hs:E,hu:M,k:C});for(let u of this.trees)T(u.s,u.u,.24,.24,"tree");for(let u of m)T(u.s,u.u,.16,.16,"sig");for(let u of p)T(u.s,u.u,.06,.06,"pole");for(let u of d)T(u.s,u.u,.12,.12,"lamp");for(let u of h){let S=u.u>0?1:-1;T(u.s-S*.42,u.u+S*.06,2.55,.74,"shelter")}for(let u of v)T(u.s,u.u,.92,.42,"cafe");for(let u of g)T(u.s,u.u,2.2,.93,"car");for(let u of _)u.hs&&T(u.s,u.u,u.hs,u.hu,u.k);let w=this.G=new Map;b.forEach(u=>{for(let S=Math.floor((u.s-u.hs-1.6)/4);S<=Math.floor((u.s+u.hs+1.6)/4);S++){let E=w.get(S);E||w.set(S,E=[]),E.push(u)}})}near(t){return this.G.get(Math.floor(t/4))||_x}free(t,e,n){for(let i of this.near(t))if(Math.hypot(Math.max(0,Math.abs(t-i.s)-i.hs),Math.max(0,Math.abs(e-i.u)-i.hu))<n)return!1;return!0}clear(t,e,n,i,r){e=Math.max(i,Math.min(r,e));for(let a=0;a<3;a++){let o=null;for(let d of this.near(t)){let v=Math.max(0,Math.abs(t-d.s)-d.hs);if(v>=n)continue;let g=d.hu+Math.sqrt(n*n-v*v);if(Math.abs(e-d.u)<g-.001){o=[d,g];break}}if(!o)return e;let[l,c]=o,f=l.u+c,m=l.u-c,h=f<=r+.01,p=m>=i-.01;if(e=h&&(!p||e>=l.u)?f:p?m:e,!h&&!p)return e}return e}},_x=[];var ri=100,mh=3.1,fe=.14,ee={asph:0,side:1,yard:2,grass:3,bike:4,pave:5,sand:6,rail:7,paint:8,water:9,bare:10},Kt={asph:me("#8f8b84"),asph2:me("#9b978f"),park:me("#9a958c"),side:me("#dcd5c6"),yard:me("#d5cfbf"),grass:me("#a9c188"),bike:me("#4fa56c"),bikeOld:me("#a8c9a6"),pave:me("#e6dcc6"),sand:me("#efe3c6"),rail:me("#a39c90"),white:me("#f6f3ea"),yellow:me("#f0c235"),busNew:me("#b9a47c"),curb:me("#c9c3b6"),water:me("#a9cbd8"),bare:me("#e6e0d2"),median:me("#cfc8b6")},Wd=["#f7f4ec","#efe9dc","#faf8f2","#e8dfce","#f1ede4","#dedad0","#ece2cf","#e9dccf","#f4efe2","#dfe0d6"].map(me),Xd=["#dfe3e4","#e4e2dc","#d8dddf"].map(me),qd=["#a8483c","#3f6a78","#e9e2d2","#5e7a54","#d2a24b","#7d4b5c","#ede6d8","#44607f"].map(s=>new Lt(s)),Yr=class{constructor(t,e,n,i,r,a,o){Object.assign(this,{W:t,T:e,src:n,mats:i,scene:r,opt:a}),this.ox=t.X[0],this.oy=t.Y[0],this.chunks=new Map,this.n=Math.max(1,Math.ceil(t.len/ri)),this.geo={trees:jc(),unit:uh(),awn:dh(),hedge:fh(),signal:ah(),shelter:oh(),lamp:lh(),cafe:ch(),pole:hh(),car:th()};for(let c of t.more||[])!this.geo[c.k]&&qr[c.k]&&(this.geo[c.k]=qr[c.k]());this.flat=Vd(new sn({vertexColors:!0}),o);let l=new Te(new mi(6e3,6e3),this.groundFlat(Kt.bare));l.rotation.x=-Math.PI/2,l.position.y=-.55,l.receiveShadow=!0,r.add(l),this.base=l}groundFlat(t){return new sn({color:new Lt(...t)})}at(t,e,n=0){let i=this.W.pos(t,e);return[i[0]-this.ox,n,this.oy-i[1]]}dir(t){let e=this.W.pos(t,0);return[e[2],-e[3]]}yaw(t){let e=this.W.pos(t,0);return Math.atan2(e[3],e[2])}ground(t,e){let n=this.W,i=n.blockAt(t);if(!i.car)return fe;if(Math.abs(e)-i.rw/2<0){if(n.raised&&n.raised.some(o=>t>o.s0&&t<o.s1)||n.bulbs&&n.bulbs.some(o=>t>o.s0&&t<o.s1&&e>Math.min(o.u0,o.u1)&&e<Math.max(o.u0,o.u1)))return fe;let a=i.st.find(o=>o.k==="median");return a&&e>a.u0&&e<a.u1?fe:.02}return this.src.inCut(n,e>=0?1:-1,t,0)?.02:fe}ensure(t,e,n,i){let r=Math.max(0,Math.floor((t-n)/ri)),a=Math.min(this.n-1,Math.floor((t+e)/ri)),o=0,l=[];for(let c=r;c<=a;c++)this.chunks.has(c)||l.push(c);l.sort((c,f)=>Math.abs(c*ri+ri/2-t)-Math.abs(f*ri+ri/2-t));for(let c of l){if(o>=i)break;this.chunks.set(c,this.build(c)),o++}for(let[c,f]of this.chunks)(c<r-1||c>a+1)&&(this.scene.remove(f),this.drop(f),this.chunks.delete(c));return l.length-o}drop(t){t.traverse(e=>{e.isMesh&&!e.userData.keep&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose(),e.userData.mat&&e.material.dispose(),(e.isSprite||e.userData.tex)&&(e.material.map&&e.material.map.dispose(),e.material.dispose())})}dispose(){for(let t of this.chunks.values())this.scene.remove(t),this.drop(t);this.chunks.clear(),this.scene.remove(this.base),this.base.geometry.dispose(),this.base.material.dispose(),this.flat.dispose();for(let t in this.geo)for(let e of[].concat(this.geo[t]))for(let n of e.isBufferGeometry?[e]:Object.values(e))n.dispose()}build(t){let e=this.W,n=t*ri,i=t===this.n-1?e.len:(t+1)*ri,r=this.src.chunk(e,n,i,110),a=new Tn;return a.userData={s0:n,s1:i},this.ground_(a,r,n,i),this.sails(a,n,i),this.buildings(a,r,n,i),this.trees_(a,r),this.furniture(a,r,n,i),this.scene.add(a),a}ground_(t,e,n,i){let r=this.W,a=new ii({color:3,aK:1,aS:2}),o=n<=0,l=i>=r.len,c=(T,w)=>typeof T=="function"?T(w):T,f=(T,w,u,S,E,M=0,C=1,D=0)=>{let P=this.at(T,w,u);return a.vert(P[0],P[1],P[2],M,C,D,{color:E,aK:[S],aS:[T,w]})},m=(T,w,u,S,E,M,C,D=4)=>{if(w-T<.05)return;let P=Math.max(1,Math.ceil((w-T)/D)),F=-1,U=-1;for(let I=0;I<=P;I++){let B=T+(w-T)*I/P,V=f(B,c(u,B),E,M,C),H=f(B,c(S,B),E,M,C);I&&a.quad(F,U,H,V),F=V,U=H}},h=(T,w,u,S,E=.16)=>{if(w-T<.1)return;let M=Math.max(1,Math.ceil((w-T)/4)),C=null;for(let D=0;D<=M;D++){let P=T+(w-T)*D/M,F=c(u,P),U=r.pos(P,0),I=-S*U[3],B=-S*U[2],V=f(P,F,0,ee.paint,Kt.curb,I,0,B),H=f(P,F,fe+.005,ee.paint,Kt.curb,I,0,B),X=f(P,F,fe+.005,ee.paint,Kt.curb),$=f(P,F+S*E,fe+.005,ee.paint,Kt.curb);C&&(S>0?(a.quad(V,C[0],C[1],H),a.quad(C[2],C[3],$,X)):(a.quad(C[0],V,H,C[1]),a.quad(C[3],C[2],X,$))),C=[V,H,X,$]}},p=(T,w,u,S)=>{let E=w;for(let[M,C]of r.cut[T])C<=w||M>=u||(M>E&&S(E,Math.min(M,u)),E=Math.max(E,C));E<u&&S(E,u)},d=T=>r.at(r.oR,T),v=T=>-r.at(r.oL,T),g=T=>r.at(r.dr,T),_=T=>r.at(r.dl,T);for(let[T,w,u,S,E,M]of e.roads)for(let[C,D,P,F]of M?[[E,-.03,ee.pave,Kt.pave]]:[[E+4.4,-.06,ee.side,Kt.side],[E,0,ee.asph,Kt.asph2]]){let U=u-T,I=S-w,B=Math.hypot(U,I)||1;U/=B,I/=B;let V=C/2,H=M?0:C*.3,X=[[T-U*H+I*V,w-I*H-U*V],[u+U*H+I*V,S+I*H-U*V],[u+U*H-I*V,S+I*H+U*V],[T-U*H-I*V,w-I*H+U*V]].map(($,ht)=>a.vert($[0]-this.ox,D,this.oy-$[1],0,1,0,{color:F,aK:[P],aS:[ht===1||ht===2?B:0,ht<2?V:-V]}));a.quad(X[0],X[1],X[2],X[3])}let y=(T,w,u,S)=>{for(let E of T){let M=[];for(let P=0;P<E.xy.length;P+=2)M.push(new rt(E.xy[P]-this.ox,E.xy[P+1]-this.oy));if(M.length>3&&M[0].distanceTo(M[M.length-1])<.01&&M.pop(),M.length<3||M.length>6e3)continue;An.area(M)<0&&M.reverse();let C;try{C=An.triangulateShape(M,[])}catch{continue}let D=M.map(P=>a.vert(P.x,w,-P.y,0,1,0,{color:S,aK:[u],aS:[P.x,P.y]}));for(let[P,F,U]of C)a.tri(D[P],D[F],D[U])}},x=(T,w)=>T.filter(u=>{let S=w+u.i;for(let E of this.chunks.values())if(E.userData.polys&&E.userData.polys.has(S))return!1;return(t.userData.polys=t.userData.polys||new Set).add(S),!0});y(x(e.sand,"s"),-.36,ee.sand,Kt.sand),y(x(e.sea,"e"),-.28,ee.water,Kt.water),y(x(e.green,"g"),-.16,ee.grass,Kt.grass),y(x(e.water,"w"),-.1,ee.water,Kt.water);for(let T of r.blocks){let w=Math.max(T.s0,n),u=Math.min(T.s1,i);if(u-w<.05)continue;let S=o&&w<=0?-30:w,E=l&&u>=r.len?r.len+30:u,M=T.rw/2;T.car||(m(S,E,I=>-Math.max(2,-v(I)),d,fe,ee.pave,Kt.pave),T.pedBike&&m(S,E,-T.pedBike.w/2,T.pedBike.w/2,fe+.012,ee.bike,T.pedBike.old?Kt.bikeOld:Kt.bike));for(let I of[1,-1]){let B=I>0?d:v,V=I>0?g:_,H=T.M.biz[I]>=2,X=T.bk[I],$=(wt,Z)=>I>0?[wt,Z]:[Z,wt],ht=wt=>{let Z=V(wt),ot=Math.abs(B(wt));return I*(Z<44?Math.max(ot,Z+.6):ot+7)};if(p(I,S,E,(wt,Z)=>{let ot=Math.max(1,Math.round((Z-wt)/8));for(let G=0;G<ot;G++){let nt=wt+(Z-wt)*G/ot,it=wt+(Z-wt)*(G+1)/ot,dt=(nt+it)/2,It=r.pos(dt,I*(Math.abs(B(dt))+3)),_t=this.src.inGreen(It[0],It[1]);Math.abs(ht(dt))-Math.abs(B(dt))>.25&&m(nt,it,...$(B,ht),fe-.015,_t?ee.grass:H?ee.side:ee.yard,_t?Kt.grass:H?Kt.side:Kt.yard)}}),!!T.car){p(I,S,E,(wt,Z)=>{if(m(wt,Z,...$(I*M,B),fe,ee.side,Kt.side),h(wt,Z,I*M,I),X){let ot=I*(M+.35),G=I*(M+.35+X.w);m(wt,Z,...$(ot,G),fe+.012,ee.bike,X.old?Kt.bikeOld:Kt.bike);for(let nt of[ot+I*.06,G-I*.06])m(wt,Z,nt-.04,nt+.04,fe+.02,ee.paint,Kt.white)}});for(let[wt,Z]of r.cut[I]){let ot=Math.max(wt,S),G=Math.min(Z,E);G>ot&&m(ot,G,...$(I*M,nt=>I*(Math.abs(B(nt))+5)),.012,ee.asph,Kt.asph)}}}if(!T.car)continue;m(S,E,-M,M,.02,ee.asph,Kt.asph);let C=T.st,D=r.zebra.filter(I=>I.s>S-6&&I.s<E+6),P=(I,B)=>!D.some(V=>I<V.s+3&&B>V.s-3),F=(I,B,V,H,X)=>{for(let $=Math.ceil(S/(V+H))*(V+H);$<E;$+=V+H)P($,$+V)&&m($,Math.min(E,$+V),I-B/2,I+B/2,.034,ee.paint,X)},U=(I,B,V)=>{let H=S;for(let X of D)X.s-3>H&&m(H,Math.min(E,X.s-3),I-B/2,I+B/2,.034,ee.paint,V),H=Math.max(H,X.s+3);H<E&&m(H,E,I-B/2,I+B/2,.034,ee.paint,V)};C.forEach((I,B)=>{let V=C[B-1];if(V&&V.k==="lane"&&I.k==="lane"&&(V.dir===I.dir?V.bus!==I.bus?U(I.u0,.15,Kt.yellow):F(I.u0,.12,3,4.5,Kt.white):T.M.lpd>1?U(I.u0,.14,Kt.white):F(I.u0,.12,3,4.5,Kt.white)),I.k==="lane"&&I.bus&&I.isNew&&m(S,E,I.u0+.08,I.u1-.08,.026,ee.asph,Kt.busNew),I.k==="park"&&(m(S,E,I.u0,I.u1,.028,ee.asph,Kt.park),U(I.side>0?I.u0:I.u1,.1,Kt.white)),I.k==="bike"&&(m(S,E,I.u0+.1,I.u1-.1,.03,ee.bike,Kt.bike),U(I.u0+.08,.1,Kt.white),U(I.u1-.08,.1,Kt.white)),I.k==="rail"){m(S,E,I.u0,I.u1,.04,ee.rail,Kt.rail);let H=(I.u0+I.u1)/2;for(let X of[H-1.85,H+1.85])for(let $ of[-.72,.72])m(S,E,X+$-.04,X+$+.04,.055,ee.paint,me("#6b665d"))}if(I.k==="median"){let H=I.walk,X=(I.u0+I.u1)/2;if(m(S,E,I.u0,I.u1,fe,ee.grass,Kt.grass),H&&m(S,E,X-Math.min(2.6,(I.u1-I.u0)*.3),X+Math.min(2.6,(I.u1-I.u0)*.3),fe+.012,ee.pave,Kt.pave),I.bike){let $=X-(I.u1-I.u0)*.22;m(S,E,$-1.2,$+1.2,fe+.022,ee.bike,Kt.bike)}h(S,E,I.u0,1),h(S,E,I.u1,-1)}});for(let I of D){if(I.s<S||I.s>=E)continue;let B=C.filter($=>$.k!=="median"),V=B[0].u0+.3,H=B[B.length-1].u1-.3,X=(r.raised||[]).some($=>I.s>$.s0&&I.s<$.s1)?fe+.012:.036;for(let $=V;$<H;$+=1){let ht=C.find(wt=>wt.k==="median");ht&&$>ht.u0-.4&&$<ht.u1||m(I.s-1.9,I.s+1.9,$,$+.5,X,ee.paint,Kt.white)}for(let $ of[1,-1]){let ht=C.filter(wt=>wt.k==="lane"&&wt.dir===$);ht.length&&m(I.s-$*3.1-.2,I.s-$*3.1+.2,ht[0].u0+.15,ht[ht.length-1].u1-.15,.036,ee.paint,Kt.white)}}}this.after(a,f,m,h,n,i);let b=new Te(a.geometry(),this.mats.ground);b.receiveShadow=!0,t.add(b),this.decals(t,n,i)}after(t,e,n,i,r,a){let o=this.W,l=h=>h>=r&&h<a,c=(h,p,d,v,g,_)=>{let y=[h,p,d,v].map(x=>e(x[0],x[1],x[2],g,_));t.quad(y[0],y[1],y[2],y[3]),t.quad(y[3],y[2],y[1],y[0])},f=me("#d3a488"),m=me("#ecd9b4");for(let h of o.raised||[]){if(!l((h.s0+h.s1)/2))continue;let p=o.blockAt((h.s0+h.s1)/2).rw/2;n(h.s0,h.s1,-p,p,fe-.004,ee.pave,f);for(let[d,v]of[[h.s0-1.1,h.s0],[h.s1+1.1,h.s1]])for(let _=0;_<6;_++){let y=-p+2*p*_/6,x=-p+2*p*(_+1)/6;c([d,y,.03],[d,x,.03],[v,x,fe-.004],[v,y,fe-.004],ee.paint,_%2?Kt.white:f)}}for(let h of o.bulbs||[]){if(!l((h.s0+h.s1)/2))continue;let p=h.u1>h.u0?1:-1;n(h.s0,h.s1,Math.min(h.u0,h.u1),Math.max(h.u0,h.u1),fe-.004,ee.side,m),i(h.s0,h.s1,h.u0,p);for(let d of[h.s0,h.s1])c([d,h.u0,0],[d,h.u1,0],[d,h.u1,fe],[d,h.u0,fe],ee.paint,Kt.curb)}for(let h of o.flat||[]){if(!l((h.c0+h.c1)/2))continue;let p=(h.c0+h.c1)/2,d=o.blockAt(p).rw/2,v=h.side,g=y=>o.at(v>0?o.oR:o.oL,y),_=Math.max(2,Math.ceil((h.c1-h.c0)/2));n(h.c0,h.c1,...v>0?[y=>d+.75,y=>g(y)+.4]:[y=>-g(y)-.4,y=>-d-.75],fe+.014,ee.pave,m);for(let y=0;y<_;y++){let x=h.c0+(h.c1-h.c0)*y/_,b=h.c0+(h.c1-h.c0)*(y+1)/_;c([x,v*(d-.05),.03],[b,v*(d-.05),.03],[b,v*(d+.78),fe+.02],[x,v*(d+.78),fe+.02],ee.paint,y%2?Kt.white:f),c([x,v*(g(x)+.35),fe+.014],[b,v*(g(b)+.35),fe+.014],[b,v*(g(b)+1.7),.01],[x,v*(g(x)+1.7),.01],ee.paint,y%2?Kt.white:f)}}}sails(t,e,n){let i=this.W;if(!i.sails)return;let r=new ii({color:3}),a=["#f4e7c8","#e6c08a","#efd3a6"].map(me),o=this.src.walls(i);for(let f of i.sails)for(let m=Math.ceil(Math.max(f.s0,e)/4.6)*4.6,h=0;m<Math.min(f.s1,n)-4;m+=4.6,h++){let p=Math.round(m+1.8),d=-Math.min(13,o[-1][p]||13),v=Math.min(13,o[1][p]||13),g=a[Math.round(m/4.6)%3],_=7,y=null;for(let x=0;x<=_;x++){let b=x/_,T=d+(v-d)*b,w=5.5-.85*(1-(2*b-1)**2)+.18*Math.sin(h*2.1),u=this.at(m,T,w),S=this.at(m+3.5,T,w+.12),E=r.vert(...u,0,1,0,{color:g}),M=r.vert(...S,0,1,0,{color:g});y&&r.quad(y[0],y[1],M,E),y=[E,M]}}if(r.empty)return;let l=new sn({vertexColors:!0,side:Ye,transparent:!0,opacity:.94}),c=new Te(r.geometry(),l);c.castShadow=!0,c.userData.mat=!0,t.add(c)}decals(t,e,n){let i=this.W,r=new ii({uv:2}),a=(l,c,f,m,h,p,d)=>{let v=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([g,_])=>{let y=this.at(l+g*h/2,c+_*m/2,f),x=d?-1:1;return r.vert(y[0],y[1],y[2],0,1,0,{uv:[.5+g*x*.49,(p+.5-_*x*.49)/4]})});r.quad(v[0],v[1],v[2],v[3])};for(let l of i.blocks){let c=Math.max(l.s0,e),f=Math.min(l.s1,n),m=(p,d,v)=>{for(let g=Math.ceil((c-d)/p)*p+d;g<f;g+=p)i.zebra.some(_=>Math.abs(_.s-g)<5)||v(g)},h=(p,d,v,g,_,y)=>m(26,9,x=>{_&&this.src.inCut(i,_,x,1)||(v?(a(x,p+d/4,g,1,1.7,0,!1),a(x+6,p-d/4,g,1,1.7,0,!0)):(a(x,p,g,1.05,1.8,0,y<0),a(x+(y<0?-2.6:2.6),p,g,.7,2.2,2,y<0)))});if(l.pedBike&&h(0,l.pedBike.w,l.pedBike.two,fe+.03),!!l.car){for(let p of[1,-1])l.bk[p]&&h(p*(l.rw/2+.35+l.bk[p].w/2),l.bk[p].w,l.bk[p].two,fe+.03,p,p);for(let p of l.st){let d=(p.u0+p.u1)/2;p.k==="bike"&&h(d,p.u1-p.u0,p.two,.045,0,p.side),p.k==="median"&&p.bike&&h(d-(p.u1-p.u0)*.22,2.4,!0,fe+.035),p.k==="lane"&&p.bus?m(14,4,v=>a(v,d,.045,1.5,2.6,1,p.dir<0)):p.k==="lane"&&m(90,40,v=>a(v,d,.045,1.1,3.4,2,p.dir<0))}}}for(let l of i.marks||[])l.s>=e&&l.s<n&&a(l.s,l.u,l.y||.047,l.w,l.l,l.c,l.back);if(r.empty)return;let o=new Te(r.geometry(),this.mats.decal);o.receiveShadow=!1,o.renderOrder=1,t.add(o)}buildings(t,e,n,i){let r=this.W,a=new ii({color:3,aUv:2,aB:4}),o=new ii({color:3}),l=[],c=[],f=[],m=e.shops,h=(d,v,g,_,y,x,b,T,w,u,S=0,E=0)=>{let M=d[0]+y[0]*E,C=d[1]+y[1]*E,D=v[0]+y[0]*E,P=v[1]+y[1]*E,F=Math.hypot(D-M,P-C),U=($,ht)=>({color:x,aUv:[$,ht],aB:[b,T,w,u]}),I=($,ht,wt)=>a.vert($[0]-this.ox,ht,this.oy-$[1],y[0],0,-y[1],U(wt,ht-g+(g>1?g:0))),B=I([M,C],g,S),V=I([D,P],g,S+F),H=I([D,P],_,S+F),X=I([M,C],_,S);a.quad(B,V,H,X)};for(let d of e.bld){let v=[];for(let U=0;U<d.xy.length;U+=2)v.push([d.xy[U],d.xy[U+1]]);if(v.length>3&&Math.hypot(v[0][0]-v[v.length-1][0],v[0][1]-v[v.length-1][1])<.05&&v.pop(),v.length<3)continue;let g=0;for(let U=0;U<v.length;U++){let I=v[U],B=v[(U+1)%v.length];g+=I[0]*B[1]-B[0]*I[1]}if(g<0&&(v.reverse(),g=-g),g/=2,g<6)continue;let _=d.fl,y=ze(d.i,1),x=_*mh+(_>1?.95:.35),b=_>=13,T=b?2:_>=6?y<.75?1:0:y<.3?1:0,w=b?Xd[Math.floor(ze(d.i,2)*Xd.length)]:Wd[Math.floor(ze(d.i,2)*Wd.length)],u=!b&&_>=3&&_<=9&&ze(d.i,3)<.42?10:0,S=this.shopWalls(v,m),E=v.length,M=d.over?5.4:0;if(d.over&&x<7)continue;for(let U=0;U<E;U++){let I=v[U],B=v[(U+1)%E],V=B[0]-I[0],H=B[1]-I[1],X=Math.hypot(V,H);if(X<.15)continue;let $=H/X,ht=-V/X,wt=(I[0]+B[0])/2,Z=(I[1]+B[1])/2,ot=r.proj(wt,Z,60),G=!1;if(ot){let dt=r.pos(ot[0],0),It=ot[1]>=0?1:-1,_t=-It*($*dt[3]-ht*dt[2]),kt=It>0?r.at(r.dr,Math.max(0,Math.min(r.len,ot[0]))):r.at(r.dl,Math.max(0,Math.min(r.len,ot[0])));G=_t>.6&&Math.abs(ot[1])<kt+5}let nt=G?T+u:b?2:ze(d.i,10+U)<.55?4:0;if(h(I,B,M,x,[$,ht],w,X,x,d.over?T:nt,y+U*.13),!G||X<3||d.over)continue;let it=[];for(let dt of S)dt.k===U&&it.push([dt.t,dt.g]);if(it.length){it.sort((It,_t)=>It[0]-_t[0]);let dt=[];for(let[It,_t]of it){let kt=Math.max(0,It-3.4),Zt=Math.min(X,It+3.4),Q=dt[dt.length-1];Q&&kt<Q[1]+1?Q[1]=Math.max(Q[1],Zt):dt.push([kt,Zt,_t])}for(let[It,_t,kt]of dt){if(_t-It<2)continue;let Zt=[I[0]+V/X*It,I[1]+H/X*It],Q=[I[0]+V/X*_t,I[1]+H/X*_t];h(Zt,Q,0,Math.min(3.4,x-.1),[$,ht],w,_t-It,3.4,3,y+It,0,.09);let ut=Math.max(1,Math.round((_t-It)/5));for(let at=0;at<ut;at++){if(ze(d.i,50+at+U*7)<.3)continue;let At=(_t-It)/ut,ft=It+At*(at+.5);f.push([I[0]+V/X*ft+$*.1,I[1]+H/X*ft+ht*.1,2.62,Math.atan2(ht,$),At*.9,1.15+ze(d.i,60+at)*.5,qd[Math.floor(ze(d.i,70+at+U)*qd.length)]])}}if(x<3.4)continue}if(T<2&&_>=2&&X>5){let dt=Math.max(1,Math.floor(X/3.3)),It=X/dt,_t=Math.floor(ze(d.i,20+U)*3),kt=T===1;for(let Zt=1;Zt<_;Zt++)for(let Q=0;Q<dt;Q++){if(kt?(Q+_t)%3===2:(Q+_t)%3!==1)continue;let ut=(Q+.5)*It,at=kt?1.5:1.25,At=I[0]+V/X*ut,ft=I[1]+H/X*ut,Vt=Math.atan2(ht,$),Dt=kt?It*1:It*.92;l.push([At+$*at/2,ft+ht*at/2,Zt*mh-.08,Vt,at,.16,Dt,w]),c.push([At+$*(at-.05),ft+ht*(at-.05),Zt*mh+.08,Vt,.09,ze(d.i,30)<.5?.92:.5,Dt,w])}}}let C,D=v.map(U=>new rt(U[0],U[1]));try{C=An.triangulateShape(D,[])}catch{continue}let P=w.map(U=>U*.92),F=v.map(U=>o.vert(U[0]-this.ox,x-(_>1?.75:0),this.oy-U[1],0,1,0,{color:P}));for(let[U,I,B]of C)o.tri(F[U],F[I],F[B]);if(d.over){let U=v.map(I=>o.vert(I[0]-this.ox,M,this.oy-I[1],0,-1,0,{color:w.map(B=>B*.8)}));for(let[I,B,V]of C)o.tri(U[V],U[B],U[I])}}if(!a.empty){let d=new Te(a.geometry(),this.mats.facade);d.castShadow=d.receiveShadow=!0,t.add(d)}if(!o.empty){let d=new Te(o.geometry(),this.flat);d.castShadow=d.receiveShadow=!0,t.add(d)}let p=(d,v,g)=>this.inst(t,d,this.flat,v,g);p(this.geo.unit,l.concat(c),(d,v,g)=>{v.compose(new N(d[0]-this.ox,d[2],this.oy-d[1]),new Le().setFromAxisAngle(new N(0,1,0),d[3]),new N(d[4],d[5],d[6])),g.setRGB(...d[7].map(_=>Math.min(1,_*1.03)))}),p(this.geo.awn,f,(d,v,g)=>{v.compose(new N(d[0]-this.ox,d[2],this.oy-d[1]),new Le().setFromAxisAngle(new N(0,1,0),d[3]),new N(d[5],1,d[4])),g.copy(d[6])})}shopWalls(t,e){let n=[],i=t.length,r=1e9,a=1e9,o=-1e9,l=-1e9;for(let c of t)r=Math.min(r,c[0]),o=Math.max(o,c[0]),a=Math.min(a,c[1]),l=Math.max(l,c[1]);for(let c of e){if(c.x<r-4||c.x>o+4||c.y<a-4||c.y>l+4)continue;let f=12,m=-1,h=0;for(let p=0;p<i;p++){let d=t[p],v=t[(p+1)%i],g=v[0]-d[0],_=v[1]-d[1],y=Math.hypot(g,_);if(y<2.5)continue;let x=Math.max(0,Math.min(y,((c.x-d[0])*g+(c.y-d[1])*_)/y)),b=Math.hypot(d[0]+g/y*x-c.x,d[1]+_/y*x-c.y);b<f&&(f=b,m=p,h=x)}m>=0&&n.push({k:m,t:h,g:c.g})}return n}inst(t,e,n,i,r,a=!0){if(!i.length)return null;let o=new Li(e,n,i.length),l=new re,c=new Lt;return o.userData.keep=!0,i.forEach((f,m)=>{c.set(1,1,1),r(f,l,c,m),o.setMatrixAt(m,l),o.setColorAt(m,c)}),o.castShadow=a,o.receiveShadow=!0,o.computeBoundingSphere(),t.add(o),o}trees_(t,e){let n=[[],[],[]];for(let i of e.trees)this.T.hid.has(i.id)||n[i.id%3].push(this.T.moved.has(i.id)?{...i,u:this.T.moved.get(i.id)}:i);n.forEach((i,r)=>this.inst(t,this.geo.trees[r],this.mats.leaf,i,(a,o,l)=>{let c=this.at(a.s,a.u,this.ground(a.s,a.u)-.02),f=ze(a.id,1),m=Math.min(13,3.4+a.d*.78)*(.92+f*.16);o.compose(new N(...c),new Le().setFromAxisAngle(new N(0,1,0),f*6.283),new N(a.d*1.02,m,a.d*1.02));let h=.88+ze(a.id,2)*.24;l.setRGB(h,h,h*.96)}))}furniture(t,e,n,i){let r=this.W,a=this.flat,o=new N,l=new N(1,1,1),c=new N(0,1,0),f=g=>new Le().setFromAxisAngle(c,g),m=(g,_)=>this.inst(t,g,a,_,(y,x)=>x.compose(new N(...this.at(y.s,y.u,y.y==null?this.ground(y.s,y.u):y.y)),f(this.yaw(y.s)+y.a),l)),h=this.T,p=g=>g.s>=n&&g.s<i;m(this.geo.signal,h.sig.filter(p)),m(this.geo.shelter,h.shelters.filter(p)),m(this.geo.cafe,h.cafes.filter(p)),m(this.geo.pole,h.poles.filter(p)),m(this.geo.lamp,h.lamps.filter(p));for(let g of new Set((r.more||[]).map(_=>_.k)))this.geo[g]&&g!=="cafe"?m(this.geo[g],r.more.filter(_=>_.k===g&&p(_))):g==="cafe"&&m(this.geo.cafe,r.more.filter(_=>_.k===g&&p(_)));for(let g of r.plates||[])p(g)&&this.sign(t,g.t,this.at(g.s,g.u,g.y||2.62),this.yaw(g.s)+(g.a||0),g.st);for(let g of r.stops.filter(p))this.src.inCut(r,g.side,g.s,3)||this.label(t,g.name,"stop",this.at(g.s,g.side*(Je(r.blockAt(g.s),g.side)+.9),3.15));for(let g of h.poles)g.name&&p(g)&&this.sign(t,g.name,this.at(g.s,g.u,2.62),this.yaw(g.s));for(let g of r.names.filter(p)){let _=g.side>0?r.at(r.dr,g.s):r.at(r.dl,g.s);this.label(t,g.name,"place",this.at(g.s,g.side*Math.min(_-.5,Math.abs(g.u)),6.4))}let d=(g,_,y)=>{_.compose(new N(...this.at(g.s,g.u,.02)),f(this.yaw(g.s)+g.a),l),y.set(Zr[Math.floor(ze(g.id,6)*Zr.length)])},v=h.parked.filter(p);this.inst(t,this.geo.car.paint,this.mats.paint,v,d),this.inst(t,this.geo.car.rest,a,v,(g,_)=>d(g,_,new Lt))}sign(t,e,n,i,r){let a=r===30?xx(e):Yd(e,r==="red"?{bg:"#ffffff",fg:"#121212",border:"#c5382c"}:{bg:"#1f4fa8",fg:"#ffffff",border:"#ffffff"}),o=r===30?.62:r==="red"?.42:.36,l=o*a.ar,c=new sn({map:a.tex,side:kn}),f=a.round?new Di(o/2,28):new mi(l,o);for(let[m,h]of[[-Math.PI/2,.03],[Math.PI/2,-.03]]){let p=new Te(f,c);p.position.set(n[0],n[1],n[2]),p.rotation.y=i+m,p.translateZ(Math.abs(h)),p.userData.tex=!0,t.add(p)}}label(t,e,n,i){let r=Yd(e,n==="stop"?{bg:"#ffffff",fg:"#1f4fa8",border:"#1f4fa8"}:{bg:"#ffffff",fg:"#121212",border:"#121212"}),a=new ar(new xs({map:r.tex,depthWrite:!1,transparent:!0,fog:!1})),o=n==="stop"?.42:.85;a.scale.set(o*r.ar,o,1),a.position.set(...i),a.userData.label=n,a.userData.h=o,a.userData.ar=r.ar,t.add(a)}},Zr=["#f4f3ef","#f4f3ef","#eceae4","#cfd0cf","#b9bbbc","#8d9094","#55585c","#33363a","#7a2f2b","#35506e","#e6e1d4"];function xx(s){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=t.height=192,e.fillStyle="#c5382c",e.beginPath(),e.arc(96,96,95,0,7),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(96,96,72,0,7),e.fill(),e.fillStyle="#121212",e.font="800 86px "+(getComputedStyle(document.body).getPropertyValue("--sans")||"sans-serif"),e.textAlign="center",e.textBaseline="middle",e.fillText(s,96,102);let n=new fi(t);return n.colorSpace=He,n.anisotropy=4,{tex:n,ar:1,round:!0}}function Yd(s,t){let e=document.createElement("canvas"),n=e.getContext("2d"),i=60,r=getComputedStyle(document.body).getPropertyValue("--sans")||"sans-serif";n.font="700 "+i+"px "+r;let a=Math.ceil(n.measureText(s).width)+52,o=96;e.width=a,e.height=o,n.fillStyle=t.bg,n.fillRect(0,0,a,o),n.strokeStyle=t.border,n.lineWidth=5,n.strokeRect(6,6,a-12,o-12),n.fillStyle=t.fg,n.font="700 "+i+"px "+r,n.textAlign="center",n.textBaseline="middle",n.direction="rtl",n.fillText(s,a/2,o/2+4);let l=new fi(e);return l.colorSpace=He,l.anisotropy=4,{tex:l,ar:a/o}}var pl=["#c8553d","#f2efe6","#3d5a6c","#7f9b6e","#e0b04c","#2f3136","#a7b8c4","#8a5a6b","#d9d2c3","#5c6f8c"],Zd=["#2f3540","#5b6470","#8a7f6c","#3b3a38","#c9bfa9","#4d5b78"],Jd=["#ffffff","#f0dccb","#cdb39c","#a98c76"],Jr=class{constructor(t,e,n,i,r){Object.assign(this,{w:t,W:t.W,C:e,T:n,scene:r});let a=t.flat,o=t.geo.car,l=ih(),c=(f,m,h,p=!0)=>{let d=new Li(f,m,h);return d.count=0,d.frustumCulled=!1,d.castShadow=p,d.receiveShadow=!1,d.setColorAt(0,new Lt(1,1,1)),r.add(d),d};this.m={paint:c(o.paint,i.paint,90),rest:c(o.rest,a,90),bus:c(eh(),a,12),tram:c(nh("#c0392f"),a,4),leg:c(l.leg,a,180),arm:c(l.arm,a,180),torso:c(l.torso,a,90),head:c(l.head,a,90),head2:c(l.head2,a,90),bike:c(fl(),a,16),rider:c(sh(),a,16),lamp:c(new Di(.1,14),new vs({color:"#ffffff",side:Ye}),40,!1)}}dispose(){for(let t in this.m)this.scene.remove(this.m[t]),this.m[t].dispose(),this.m[t].geometry.dispose()}draw(t){let e=this.w,n=this.C,i=this.m,r=new re,a=new re,o=new re,l=new Le,c=new N(0,1,0),f=new N,m=new N(1,1,1),h=new Lt,p=new nn,d=(u,S,E,M,C=1)=>{let D=e.at(u,S,E);return l.setFromAxisAngle(c,e.yaw(u)+M),a.compose(f.set(D[0],D[1],D[2]),l,new N(C,C,C))},v=0,g=0;for(let u of n.cars)d(u.s,u.u||0,.02,(u.dir<0?Math.PI:0)-(u.turn?u.turn.sd*u.dir*u.turn.a:0)),u.bus?g<12&&i.bus.setMatrixAt(g++,a):v<90&&(i.paint.setMatrixAt(v,a),i.rest.setMatrixAt(v,a),i.paint.setColorAt(v,h.set(Zr[u.id%Zr.length])),v++);i.paint.count=i.rest.count=v,i.bus.count=g,i.paint.instanceColor&&(i.paint.instanceColor.needsUpdate=!0);let _=0;for(let u of n.trams)u.u==null||_>3||(d(u.s,u.u,.05,u.dir<0?Math.PI:0),i.tram.setMatrixAt(_++,a));i.tram.count=_;let y=0,x=0,b=0,T=0;for(let u of n.bikes){if(y>=16)break;d(u.s,u.u,e.ground(u.s,u.u),u.dir<0?Math.PI:0),i.bike.setMatrixAt(y,a),i.rider.setMatrixAt(y,a),i.rider.setColorAt(y,h.set(pl[u.c])),y++}i.bike.count=i.rider.count=y,i.rider.instanceColor.needsUpdate=!0;for(let u of n.people){if(x>=90)break;if(Math.abs(u.s-t.s)<.55&&Math.abs(u.u-t.u)<.55)continue;let S=u.x?-u.x.d*Math.PI/2:u.dir<0?Math.PI:0;u.yaw=u.yaw==null?S:u.yaw+Math.atan2(Math.sin(S-u.yaw),Math.cos(S-u.yaw))*.16;let E=Math.min(1,(u.w||0)/.8),M=n.t*u.v0*4.4+u.ph;d(u.s,u.u,e.ground(u.s,u.u)+.012*Math.abs(Math.sin(M))*E,u.yaw,u.h);let C=Math.sin(M)*.48*E,D=(P,F,U,I,B,V,H)=>{o.compose(f.set(U,I,B),l.setFromEuler(p.set(0,0,V)),m),r.multiplyMatrices(a,o),P.setMatrixAt(F,r),P.setColorAt(F,h.set(H))};D(i.leg,2*x,0,.88,.072,C,Zd[u.p]),D(i.leg,2*x+1,0,.88,-.072,-C,Zd[u.p]),D(i.arm,2*x,0,1.375,.205,-C*.75,pl[u.c]),D(i.arm,2*x+1,0,1.375,-.205,C*.75,pl[u.c]),D(i.torso,x,0,.86,0,-.03,pl[u.c]),u.c%2?D(i.head2,T++,0,1.465,0,0,Jd[u.p%4]):D(i.head,b++,0,1.465,0,0,Jd[u.p%4]),x++}i.leg.count=i.arm.count=2*x,i.torso.count=x,i.head.count=b,i.head2.count=T;for(let u of["leg","arm","torso","head","head2"])i[u].instanceColor.needsUpdate=!0;let w=0;for(let u of this.T.sig){if(Math.abs(u.s-t.s)>260||w>38)continue;let S=n.red(u.z),E=e.at(u.s,u.u,e.ground(u.s,u.u)+(S?3.4:2.8)),M=e.yaw(u.s)+u.a;l.setFromAxisAngle(c,M+Math.PI/2),r.compose(f.set(E[0]+Math.cos(M)*.235,E[1],E[2]-Math.sin(M)*.235),l,m),i.lamp.setMatrixAt(w,r),i.lamp.setColorAt(w,h.set(S?"#ff4a3a":"#4be07a")),w++}i.lamp.count=w,i.lamp.instanceColor&&(i.lamp.instanceColor.needsUpdate=!0);for(let u in i)i[u].instanceMatrix.needsUpdate=!0}};function $d(s,t,e,n,i){let r=Math.max(2,Math.floor(s.len)+1),a=new Array(r),o=1e9,l=-1e9;for(let E=0;E<r;E++){let M=a[E]=n(E);o=Math.min(o,M.LO,M.lo),l=Math.max(l,M.HI,M.hi)}let c=Math.floor(o/.16),f=Math.ceil(l/.16)-c+1,m=E=>(E+c)*.16,h=1e12,p=new Float64Array(f),d=new Float64Array(f),v=new Float64Array(f),g=new Int16Array(r*f),_=i.r,y=i.soft,x=i.max||4,b=new Array(r);for(let E=0;E<r;E++){let M=b[E]=[];for(let C=Math.max(0,E-1);C<=Math.min(r-1,E+1);C++)for(let D of e[C]||[])M.push([D[0]-_,D[1]+_])}let T=E=>t.near(E).filter(M=>(!i.skip||!i.skip(M))&&Math.abs(E-M.s)<M.hs+.5+_+y);for(let E=0;E<r;E++){let M=a[E],C=T(E),D=b[E];for(let P=0;P<f;P++){let F=m(P);if(F<M.LO-.08||F>M.HI+.08){p[P]=h;continue}let U=.6*(F-M.want)*(F-M.want);F<M.lo?U+=M.off*(.25+M.lo-F):F>M.hi&&(U+=M.off*(.25+F-M.hi));for(let I of D)F>I[0]&&F<I[1]&&(U+=4e3+900*Math.min(F-I[0],I[1]-F));for(let I of C){let B=Math.max(0,Math.abs(E-I.s)-I.hs-.5),V=Math.max(0,Math.abs(F-I.u)-I.hu),H=Math.hypot(B,V);if(H<_)U+=500*(1+_-H);else if(H<_+y){let X=1-(H-_)/y;U+=5*X*X}}p[P]=U}if(!E)v.set(p);else for(let P=0;P<f;P++){if(p[P]>=h){v[P]=h;continue}let F=h,U=P;for(let I=Math.max(0,P-x);I<=Math.min(f-1,P+x);I++){if(d[I]>=h)continue;let B=d[I]+i.turn*(P-I)*(P-I);B<F&&(F=B,U=I)}if(F>=h){for(let I=0;I<f;I++)if(d[I]<h){let B=d[I]+i.turn*(P-I)*(P-I)*3;B<F&&(F=B,U=I)}}v[P]=F+p[P],g[E*f+P]=U}d.set(v)}let w=new Float32Array(r);{let E=0;for(let M=1;M<f;M++)d[M]<d[E]&&(E=M);for(let M=r-1;M>=0;M--)w[M]=m(E),E=g[M*f+E]}let u=Float32Array.from(w),S=E=>{let M=a[E],C=Math.max(M.LO,Math.min(M.HI,u[E]));for(let D of T(E)){let P=Math.max(0,Math.abs(E-D.s)-D.hs-.5);if(P>=_)continue;let F=D.hu+Math.sqrt(_*_-P*P),U=w[E]>=D.u?1:-1;U*(C-D.u)<F&&(C=D.u+U*F)}for(let D of b[E])C>D[0]&&C<D[1]&&(C=w[E]<=D[0]?D[0]:w[E]>=D[1]?D[1]:C-D[0]<D[1]-C?D[0]:D[1]);u[E]=Math.max(M.LO,Math.min(M.HI,C))};for(let E=0;E<(i.ease||26);E++)for(let M=1;M<r-1;M++)u[M]+=.55*((u[M-1]+u[M+1])/2-u[M]),S(M);return u}var Wn=(s,t)=>{let e=Math.max(0,Math.min(s.length-1,t)),n=Math.min(s.length-2,Math.floor(e)),i=e-n;return s[n]+(s[n+1]-s[n])*i};var ml=.3,Ns=.38,Si=(s,t,e)=>Math.max(t,Math.min(e,s)),Us=class{constructor(t,e,n){Object.assign(this,{W:t,T:e,src:n,wall:n.walls(t),built:n.solid(t),n:Math.max(2,Math.floor(t.len)+1),mem:new Map})}once(t,e){let n=this.mem.get(t);return n||this.mem.set(t,n=e()),n}strip(t,e){e=Si(e,0,this.n-1);let n=this.W,i=n.blockAt(e),r=this.wall[t][e],a=n.at(t>0?n.oR:n.oL,e);if(!i.car)return{a:.3,b:Math.max(1.4,Math.min(r,a)),A:-1.5,B:Math.min(r,a+5)};let o=Je(i,t);return{a:o,b:Math.min(r,Math.max(a,o+1.2)),A:Math.min(i.rw/2-1.6,r-1.6),B:Math.min(r,a+5)}}room(t,e,n){let i=-1e3,r=1e3,a=Si(Math.round(t),0,this.n-1);for(let o=Math.max(0,a-1);o<=Math.min(this.n-1,a+1);o++)for(let l of this.built[o]||[])(l[0]+l[1])/2>e?r=Math.min(r,l[0]-n):i=Math.max(i,l[1]+n);return[Math.min(i,e),Math.max(r,e)]}limits(t,e,n){let i=this.strip(t,e);return t>0?{lo:i.a+n,hi:i.b-n,LO:i.A+n,HI:i.B-n}:{lo:-i.b+n,hi:-i.a-n,LO:-i.B+n,HI:-i.A-n}}run(t,e,n,i){let r=this.n,a=new Array(r);for(let l=0;l<r;l++)a[l]=t(l);let o=[];for(let l=1;l<r;l++)Math.abs(a[l].want-a[l-1].want)>.5&&o.push(l);for(let l of o){let c=Math.max(0,l-i),f=Math.min(r-1,l+i),m=1e9,h=-1e9;for(let p of[a[l-1],a[l]])m=Math.min(m,p.LO),h=Math.max(h,p.HI);for(let p=c;p<=f;p++)a[p]={...a[p],LO:Math.min(a[p].LO,m),HI:Math.max(a[p].HI,h)}}for(let l=0;l<r;l++){let c=a[l];c.HI<c.LO&&(c.LO=c.HI=(c.LO+c.HI)/2),c.hi<c.lo&&(c.lo=c.hi=(c.lo+c.hi)/2),c.lo=Si(c.lo,c.LO,c.HI),c.hi=Si(c.hi,c.LO,c.HI),c.want=Si(c.want,c.lo,c.hi),c.off==null&&(c.off=14)}return $d(this.W,this.T,this.built,l=>a[l],{r:e,...n})}walk(t,e=0){return t=+t,this.once("w"+t+"/"+e,()=>{let n=Math.abs(t)>1;n&&(t=Math.sign(t));let i=this.W,r=e?.26:ml,a=i.walk[String(t)]||i.walk[1],o=c=>e*Si((c.hi-c.lo+2*r)*.27,.42,2.2),l=c=>{let f=i.blockAt(c),m=!t&&f.car&&f.st.find(p=>p.k==="median");if(n&&f.shut){let p=f.rw/2-.4;return{lo:t>0?.2:-p,hi:t>0?p:-.2,LO:-p,HI:p,want:t*p*.45+e*.6}}if(m){let p=(m.u0+m.u1)/2,d=m.u1-m.u0,v={lo:m.bike?p-d*.22+1.3+r:m.u0+.6+r,hi:m.u1-.5-r,LO:m.u0+r,HI:m.u1-r};return v.want=i.at(a,c)+o(v),v}let h=this.limits(t||1,c,r);return h.want=i.at(t?a:i.walk[1],c)+o(h),h};return this.run(l,r,{soft:e?.3:.6,turn:.5,max:5},7)})}ride(t){return this.once("r"+t,()=>{let e=this.W,n=new Map,i=a=>{let o=n.get(a);return o||n.set(a,o=this.src.rideAt(a,t)),o},r=a=>{let o=e.blockAt(a),l=i(o);if(l.foot){let p=this.limits(t,a,Ns);return p.want=e.at(e.walk[t],a),p}let c=l.why==="path",f=o.rw/2,m=Math.abs(l.u)<f,h={lo:l.u0,hi:l.u1,want:l.u,off:c?9:14};if(l.A!=null)h.LO=l.A,h.HI=l.B;else if(m)h.LO=Math.max(-f+.3,l.u0-(c?.9:.4)),h.HI=Math.min(f-.3,l.u1+(c?.9:.4));else{let p=l.u>0?1:-1,d=this.strip(p,a);h.LO=l.u0-1,h.HI=l.u1+1,o.car&&(p>0?(h.LO=Math.max(h.LO,f+.2),h.HI=Math.min(h.HI,d.B-Ns)):(h.HI=Math.min(h.HI,-f-.2),h.LO=Math.max(h.LO,-d.B+Ns)))}return h};return{L:this.run(r,Ns,{soft:.42,turn:1.4,max:4,ease:34},11),why:a=>i(e.blockAt(Si(a,0,e.len))).why,foot:a=>!!i(e.blockAt(Si(a,0,e.len))).foot}})}};var Fs=300,$r=90,gh=46,vx=17,yx=.92,Mx=1.3,Kd=10,Sx=6,fn=(s,t,e)=>Math.max(t,Math.min(e,s)),xn=s=>s.bus?Mx:yx,Os=class{constructor(t,e,n,i){Object.assign(this,{W:t,T:e,L:n,src:i,t:0,seed:1,cars:[],people:[],bikes:[],trams:[],last:null})}R(){return ze(this.seed++,77)}phase(t){return(this.t+Math.round(t.s)%5*3)%gh}red(t){let e=this.ghost;return e&&t.s>e.a-16&&t.s<e.z+16?!1:t.sig!==!1&&t!==this.green&&this.phase(t)>gh-vx}reset(t){this.cars.length=this.people.length=this.bikes.length=this.trams.length=0,this.me=t;for(let e=t.s-$r;e<t.s+Fs;e+=10)this.spawn(e,e+10)}lanes(t){return t.shut?[]:t.st.filter(e=>e.k==="lane")}rates(t){let e=t.M.F,n=this.lanes(t),i=n.filter(o=>!o.bus).length||1,r=!t.car||t.M.ped||t.shut||t.noCars?0:(t.few||1)*Math.min(.045,e.veh*.06/i/26e3),a=t.live||1;return{lane:r,bus:t.shut?0:Math.min(.006,t.M.bus/17e3),ppl:Math.max(t.crowd||0,Math.min(.1,a*(.008+e.act*.0021+(t.car?0:.02)+(t.M.blvd?.008:0)))),bike:Math.min(.03,(t.bikes||1)*(this.src.paths(t).length?.011:.0028))}}spawn(t,e){let n=this.W;if(e<0||t>n.len)return;let i=n.blockAt((t+e)/2),r=this.rates(i),a=this.lanes(i),o=e-t;if(i.car){a.forEach((m,h)=>{!m.bus&&this.R()<r.lane*o&&this.addCar(t+this.R()*o,m.dir,h,!1)});for(let m of[1,-1])if(this.R()<r.bus*o){let h=this.busLane(a,m);h>=0&&this.addCar(t+this.R()*o,m,h,!0)}}let l=i.shut?[1,-1,2,-2,2,-2]:i.M.blvd&&n.walk[0]?[1,-1,0,0]:[1,-1],c=r.ppl*o*2;for(;c>0;)this.R()<c&&this.addPerson(t+this.R()*o,l[Math.floor(this.R()*l.length)]),c--;this.R()<r.bike*o&&this.addBike(t+this.R()*o),i.st.find(m=>m.k==="rail")&&this.trams.length<2&&this.R()<o/420&&this.trams.push({s:t,dir:this.trams.length&&this.trams[0].dir>0?-1:1,v:8})}busLane(t,e){let n=t.findIndex(i=>i.bus&&i.dir===e);return n>=0?n:e>0?t.map(i=>i.dir).lastIndexOf(1):t.findIndex(i=>i.dir===-1)}addCar(t,e,n,i){if(this.cars.length>88)return;let r=i?12.4:4.6,a={s:t,dir:e,lane:n,bus:i,len:r,v:6,v0:(i?7.2:8.6)+this.R()*2.6,id:this.seed,u:null,wait:0},o=this.laneU(this.W.blockAt(fn(t,0,this.W.len)),a),l=this.me;this.cars.some(c=>Math.abs(c.s-t)<(c.len+r)/2+3&&Math.abs((c.u==null?this.laneU(this.W.blockAt(fn(c.s,0,this.W.len)),c):c.u)-o)<xn(c)+xn(a)+.2)||l&&Math.abs(l.s-t)<r/2+(l.ride?9:4)&&Math.abs(l.u-o)<xn(a)+1||(a.u=o,this.cars.push(a))}addPerson(t,e){if(this.people.length>86||t<0||t>this.W.len)return;let n=this.R()<.5?1:-1,i=Wn(this.L.walk(e,n),t),r=this.me;if(r&&Math.hypot(r.s-t,r.u-i)<5||this.people.some(l=>Math.abs(l.s-t)<1.1&&Math.abs(l.u-i)<.6))return;let a=1.05+this.R()*.45,o=this.R()<(this.W.blockAt(t).kids||0);this.people.push({s:t,dir:n,side:e,u:i,v:a,v0:a,ph:this.R()*6,h:(o?.7:.93)+this.R()*.12,c:Math.floor(this.R()*Kd),p:Math.floor(this.R()*Sx),w:a})}addBike(t){if(this.bikes.length>13||t<0||t>this.W.len)return;let e=this.R()<.55?1:-1,n=this.L.ride(e),i=n.why(t),r=this.me;if(i==="against")return;let a=Wn(n.L,t);if(r&&Math.abs(r.s-t)<12&&Math.abs(r.u-a)<1.6||this.bikes.some(l=>Math.abs(l.s-t)<4&&Math.abs(l.u-a)<1))return;let o=4+this.R()*1.8;this.bikes.push({s:t,dir:e,u:a,v:o,v0:o,c:Math.floor(this.R()*Kd)})}laneU(t,e){let n=this.lanes(t),i=n.filter(c=>c.dir===e.dir&&(e.bus||!c.bus)),r=i.length?i:n;if(!r.length)return 0;let a=n[e.lane];if(a&&a.dir===e.dir&&(e.bus||!a.bus))return(a.u0+a.u1)/2;let o=r[0],l=1e9;for(let c of r){let f=Math.abs((c.u0+c.u1)/2-(e.u==null?0:e.u));f<l&&(l=f,o=c)}return e.lane=n.indexOf(o),(o.u0+o.u1)/2}exit(t,e,n){let i="exit"+e+!!n;if(t[i]!==void 0)return t[i];let r=this.W,a=r.blocks[r.blocks.indexOf(t)+e],o=null;if(a&&!this.lanes(a).some(l=>l.dir===e&&(n||!l.bus))){let l=e>0?t.s1:t.s0;o={x:l,s:l,sd:0};let c=1e9;for(let f of[e,-e])for(let[m,h]of r.cut[f]){let p=(m+h)/2,d=Math.abs(p-l)+(f===e?0:9);d<30&&d<c&&(c=d,o.s=p,o.sd=f)}}return t[i]=o}onRoad(t,e){let n=this.W.blockAt(fn(t,0,this.W.len));return n.car&&n.st.some(i=>i.k==="lane"&&e>i.u0-.3&&e<i.u1+.3)}step(t,e){let n=this.W,i=e.s-$r,r=e.s+Fs;if(this.t+=t,this.me=e,(this.last==null||Math.abs(e.s-this.last)>60)&&(this.reset(e),this.edge=[i,r]),this.last=e.s,r>this.edge[1]+10&&(this.spawn(this.edge[1],r),this.edge[1]=r),i<this.edge[0]-10&&(this.spawn(i,this.edge[0]),this.edge[0]=i),r<this.edge[1]&&(this.edge[1]=r),i>this.edge[0]&&(this.edge[0]=i),this.acc=(this.acc||0)+t,this.acc>.5){let a=this.acc;this.acc=0;for(let[o,l]of[[Math.max(4,i),1],[Math.min(n.len-4,r),-1]]){if(Math.abs(o-e.s)<24)continue;let c=n.blockAt(o),f=this.rates(c);if(!c.car)continue;let m=this.lanes(c);if(m.forEach((h,p)=>{h.dir===l&&!h.bus&&this.R()<f.lane*9*a&&this.addCar(o,l,p,!1)}),this.R()<f.bus*7.5*a){let h=this.busLane(m,l);h>=0&&this.addCar(o,l,h,!0)}}}if(this.green=null,e.ride&&this.onRoad(e.s,e.u))for(let a of n.zebra){let o=(a.s-e.s)*e.dir;o>-4&&o<75&&(!this.green||o<(this.green.s-e.s)*e.dir)&&(this.green=a)}this.vehicles(t,e),this.walkers(t,e),this.riders(t,e);for(let a of this.trams){let o=n.blockAt(fn(a.s,0,n.len)),l=o.st.find(c=>c.k==="rail");if(!l){a.dead=1;continue}a.s+=a.v*a.dir*t,a.u=(l.u0+l.u1)/2+a.dir*1.85,(a.s<i-60||a.s>r+80||a.s<-20||a.s>n.len+20)&&(a.dead=1)}this.trams=this.trams.filter(a=>!a.dead);{let a=Math.min(n.len-1,e.s+Fs-40),o=n.blockAt(a),l=this.rates(o).ppl*(Math.min(n.len,r)-Math.max(0,i))*1.4;this.people.length<l&&this.R()<t*1.2&&this.spawn(Math.max(0,a-10),a)}}vehicles(t,e){let n=this.W,i=e.s-$r,r=e.s+Fs,a=this.bikes.slice(),o=this.people.filter(h=>h.x),l=[this.ghost,e.cross].filter(Boolean),c=this.onRoad(e.s,e.u),f=c&&e.v<.2,m=null;e.ride&&!e.foot?a.push(e):c&&o.push(e);for(let h of this.cars){if(h.turn){let M=h.turn,C=h.u*M.sd+2.2,D=F=>{let U=(M.s-F.s)*F.dir;return F.u*M.sd>C-.6&&U>-5&&U<5+F.v*2.4},P=C<M.h+3.4&&(D(e)||this.bikes.some(D)||this.people.some(F=>!F.x&&F.u*M.sd>M.h-.6&&Math.abs(F.s-M.s)<4.5));h.v+=fn((P?0:4)-h.v,-6*t,2*t),h.v=Math.max(0,h.v),M.a=Math.min(Math.PI/2,M.a+h.v/5.5*t),h.s+=h.v*Math.cos(M.a)*h.dir*t,h.u+=h.v*Math.sin(M.a)*M.sd*t,Math.abs(h.u)>M.h+24&&(h.dead=1);continue}let p=n.blockAt(fn(h.s,0,n.len));if(!p.car){h.dead=1;continue}let d=xn(h),v=this.lanes(p),g=1e9,_=h.v0,y=this.laneU(p,h);h.u==null&&(h.u=y);{let M=n.blockAt(fn(h.s+h.dir*(h.len/2+4),0,n.len));if(M!==p&&M.car&&this.lanes(M).some(C=>C.dir===h.dir&&(h.bus||!C.bus))){let C=h.lane;y=this.laneU(M,h),h.lane=C}}let x=1e9,b=-1e9;for(let M of v)x=Math.min(x,M.u0),b=Math.max(b,M.u1);{let M=p.rw/2-d-.1;y=M>0?fn(y,-M,M):0}h.to=y;let T=y;for(let M of a){let C=(M.s-h.s)*h.dir,D=M.dir===h.dir;if(C<-(h.len/2+2.2)||C>(D?24:38))continue;let P=d+.38+.75;if((M.u-h.u)*(M.u-T)<0||Math.abs(T-M.u)<d+.6&&Math.abs(h.u-M.u)>=d+.6&&Math.abs(C)<h.len/2+3){C<h.len/2+9&&(y=h.u,_=Math.min(_,Math.max(.8,D?M.v*.55:1)),Math.abs(h.u-M.u)<d+.44&&C>-h.len/2&&(g=Math.min(g,C-h.len/2-.9)));continue}if(Math.abs(T-M.u)>=P&&Math.abs(h.u-M.u)>=d+.7)continue;let F=null;for(let U of D?[.75]:[.75,.35,.15]){let I=d+.38+U;for(let B of[M.u-I,M.u+I].sort((V,H)=>Math.abs(V-h.u)-Math.abs(H-h.u)))if(B-d>=x-.12&&B+d<=b+.12&&this.band(h,B,d,M)){F=B;break}if(F!=null)break}F!=null&&(y=F,_=Math.min(_,D?M.v+5:4)),Math.abs(h.u-M.u)<d+.38+(M.v<.3?.02:.22)&&C>-h.len/2&&(g=Math.min(g,C-h.len/2-.9-(D?0:1.5)))}for(let M of this.cars){if(M===h||M.dir!==h.dir)continue;let C=(M.s-h.s)*h.dir-(M.len+h.len)/2;if(C>60||C<-(M.len+h.len))continue;let D=M.u==null?0:M.u;Math.min(Math.abs(D-h.u),Math.abs(D-y))>=d+xn(M)+.2||(C>-.6?g=Math.min(g,C):((M.s-h.s)*h.dir>0||M.s===h.s&&M.id<h.id)&&(g=Math.min(g,0)))}for(let M of n.zebra){let C=(M.s-h.s)*h.dir-h.len/2-3.6;C>-.5&&C<40&&this.red(M)&&C>h.v*h.v/9-1&&(g=Math.min(g,C+1.5))}let w=!1;for(let M of l){let C=h.s+h.dir*h.len/2,D=h.dir>0?M.a-C:C-M.z;h.dir===e.dir&&D<-.5&&(h.s-e.s)*e.dir>-h.len/2||D>(h.held?-7:-1)&&D<40&&this.meets(h,M,2.6)&&(g=Math.min(g,D+.9),w=w||h.v<1)}h.held=w;for(let M of o){let C=(M.s-h.s)*h.dir-h.len/2-2;C>-1.4&&C<40&&Math.abs(M.u-h.u)<d+(M===e?1.6:2.6)&&(g=Math.min(g,C+1.4))}if(h.bus&&!h.done){for(let M of n.stops)if(M.side===h.dir){let C=(M.s-h.s)*h.dir;C>-1&&C<34&&(g=Math.min(g,C+1.8),C<1.6&&h.v<.4&&(h.wait+=t,h.wait>6&&(h.done=M.s,h.wait=0)))}}h.done&&Math.abs(h.done-h.s)>45&&(h.done=0);let u=h.ex||this.exit(p,h.dir,h.bus);if(u&&(h.ex||(u.x-h.s)*h.dir<45)){h.ex=u;let M=(u.s-h.s)*h.dir;if(M<5.5&&u.sd){h.turn={a:0,sd:u.sd,h:p.rw/2,s:u.s};continue}if(M<1||(u.x-h.s)*h.dir<.5){h.dead=1;continue}_=Math.min(_,3.6+M*.3)}let S=Math.max(0,Math.min(_,(g-1.8)*.75));h.v=Math.max(0,h.v+fn(S-h.v,-7*t,2.2*t)),h.s+=h.v*t*h.dir;{let M=(e.s-h.s)*h.dir-h.len/2;f&&h.dir!==e.dir&&h.v<.1&&M>-h.len&&M<(h.back>1.5?4:2.4)&&Math.abs(e.u-h.u)<d+.7?(h.back=(h.back||0)+t,h.back>1.5&&(m=h)):h.back=0}let E=Math.min(2.2,(Math.abs(y-h.u)>1.2?.6:.35)*h.v+.1)*t;h.u+=fn(y-h.u,-E,E),(h.s<Math.max(-22,i-30)||h.s>Math.min(n.len+22,r+30))&&(h.dead=1)}if(m){let h=m,p=this.cars.filter(v=>v!==m&&!v.turn&&v.dir===m.dir&&(m.s-v.s)*m.dir>0&&Math.abs(v.u-m.u)<xn(v)+xn(m)).sort((v,g)=>(g.s-v.s)*m.dir),d=[m];for(let v of p){if((h.s-v.s)*m.dir-(h.len+v.len)/2>2.2)break;d.push(h=v)}d.forEach((v,g)=>{let _=d[g+1];(!_||(v.s-_.s)*v.dir-(v.len+_.len)/2>.9)&&(v.v=0,v.s-=v.dir*1.3*t)})}this.cars.some(h=>h.dead)&&(this.cars=this.cars.filter(h=>!h.dead))}meets(t,e,n=.6){return!t.turn&&Math.max(t.u,t.to==null?t.u:t.to)+xn(t)>e.u0-n&&Math.min(t.u,t.to==null?t.u:t.to)-xn(t)<e.u1+n}coming(t){return this.cars.some(e=>{if(!this.meets(e,t))return!1;let n=e.s+e.dir*e.len/2,i=e.dir>0?t.a-n:n-t.z;return!(e.dir>0?e.s-e.len/2>t.z:e.s+e.len/2<t.a)&&i<2+e.v*3.2&&!(e.v<.8&&(e.held||i>-2.6))})}band(t,e,n,i){let r=-(t.len/2+4),a=(i.s-t.s)*t.dir+t.len+10;for(let o of this.cars){if(o===t||o.u==null||Math.abs(o.u-e)>=n+xn(o)+.25)continue;let l=(o.s-t.s)*t.dir;if(o.dir===t.dir?l>r-o.len/2&&l<a:l>r&&l<a+50)return!1}return!0}walkers(t,e){let n=this.W,i=this.T,r=e.s-$r,a=e.s+Fs,o=e.ride?5+e.v*2.2:7;for(let l of this.people){let c=Math.abs(l.s-e.s);if(l.x){let y=l.x,x=l.v0*1.12;if(!e.ride||e.foot){let b=(e.u-l.u)*y.d;c<3.4&&b>-.3&&b<1.5&&(x=0)}l.u+=y.d*x*t,l.w=x,(l.u-y.to)*y.d>=0&&(l.side=y.side,l.x=null,l.hold=3);continue}let f=this.L.walk(l.side,l.dir),m=Wn(f,l.s),h=this.L.limits(Math.sign(l.side)||1,Math.round(l.s),.26);Math.abs(l.side)>1&&(h.LO=m-1.6,h.HI=m+1.6);let p=l.v0,d=m,v=.75;l.side||(h.LO=m-1.4,h.HI=m+1.4);for(let y of this.people){if(y===l||y.x||y.side!==l.side)continue;let x=(y.s-l.s)*l.dir;x>-.4&&x<1.7&&Math.abs(y.u-l.u)<.5&&(y.dir===l.dir?x>0&&(p=Math.min(p,Math.max(0,x-.55)*1.4+(y.w||0)*.6)):d+=(l.u>=y.u?1:-1)*.3)}let g=e.ride?1:.82;if(c<o&&Math.abs(m-e.u)<g+.15){if(!l.pick){let y=1e9;for(let x of[1,-1]){let b=e.u+x*g,T=i.clear(l.s,b,.26,h.LO,h.HI),w=Math.abs(T-b)*4+Math.abs(T-l.u);w<y&&(y=w,l.pick=x)}}d=e.u+l.pick*g,v=1.1,c<1.7&&Math.abs(l.u-e.u)<.62&&(e.s-l.s)*l.dir>0&&(p=0)}else l.pick=0;l.hold>0&&(l.hold-=t);let _=l.u+fn(d-l.u,-v*t,v*t);if(l.s+=p*l.dir*t,l.w=p,l.u=i.clear(l.s,_,.25,h.LO,h.HI),Math.abs(l.side)===1&&!(l.hold>0))for(let y of n.zebra){if(Math.abs(l.s-y.s)>.7||(l.hold=4,y.sig===!1||!this.red(y)||c<6))continue;let x=n.blockAt(y.s),b=-l.side*(Je(x,-l.side)+.9),T=Math.abs(b-l.u)/(l.v0*1.12),w=gh-this.phase(y);if(!(T>w-1||this.R()<.45||!this.open(l.s,l.u,b))){l.x={d:-l.side,to:b,side:-l.side,z:y};break}}(l.s<r-4||l.s>a+4||l.s<-6||l.s>n.len+6)&&(l.dead=1)}this.people.some(l=>l.dead)&&(this.people=this.people.filter(l=>!l.dead))}open(t,e,n){for(let i=Math.min(e,n);i<=Math.max(e,n);i+=.4)if(!this.T.free(t,i,.3))return!1;return!0}riders(t,e){let n=this.W,i=this.T,r=e.s-$r,a=e.s+Fs;for(let o of this.bikes){let l=this.L.ride(o.dir),c=Wn(l.L,o.s),f=l.foot(o.s)?1.7:o.v0,m=c,h=this.bikes.concat(e.ride||Math.abs(e.u-c)<1.4?[e]:[]);for(let d of h){if(d===o)continue;let v=(d.s-o.s)*o.dir,g=Math.abs(d.u-o.u);if(!(v<-2.5||v>16||Math.abs(d.u-c)>1.05&&g>1.05))if(d.dir===o.dir&&d.v>1)v>0&&v<8&&(f=Math.min(f,d.v+(v-2.6)*.5));else{let _=d.pickB?-d.pickB:o.u>=d.u?1:-1;o.pickB=_,m=d.u+_*1.05,v>0&&v<3.4&&g<.7&&(f=Math.min(f,.6))}}for(let d of this.cars){if(d.dir!==o.dir)continue;let v=(d.s-o.s)*o.dir-d.len/2-.9;v>-.6&&v<20&&Math.abs(d.u-o.u)<xn(d)+.5&&(f=Math.min(f,Math.max(0,(v-.8)*.8)))}for(let d of this.people){let v=(d.s-o.s)*o.dir;v>0&&v<9&&Math.abs(d.u-o.u)<.85&&(f=Math.min(f,Math.max(.6,(v-1.6)*.7)))}o.v+=fn(f-o.v,-5*t,1.6*t),o.v=Math.max(0,o.v),o.s+=o.v*o.dir*t;let p=o.u+fn(m-o.u,-1.3*t,1.3*t);o.u=i.clear(o.s,p,.33,c-1.1,c+1.1),(o.s<Math.max(-10,r-10)||o.s>Math.min(n.len+10,a+10))&&(o.dead=1)}this.bikes.some(o=>o.dead)&&(this.bikes=this.bikes.filter(o=>!o.dead))}ahead(t){let e=1e9,n=(i,r,a,o)=>{let l=(i-t.s)*t.dir-o;if(!(l<(o>1.5?.6-2*o:-.8)||l>45))for(let c of o>1.5?[o-.6,o/2,0,-o/2,.6-o]:[0]){let f=i-t.dir*c;if((f-t.s)*t.dir>-.5&&Math.abs(r-t.at(f))<a){e=Math.min(e,l);return}}};for(let i of this.cars)n(i.s,i.u==null?0:i.u,xn(i)+.38+(i.dir===t.dir?.12:0),i.len/2+.95);for(let i of this.bikes)n(i.s,i.u,.72,1.9);for(let i of this.people)if(i.x&&i.w>.05){let r=(i.s-t.s)*t.dir;r>0&&r<18&&Math.abs(i.u-t.u)<2.6&&(t.u-i.u)*i.x.d>-.5&&(e=Math.min(e,r-1.2))}else n(i.s,i.u,.55,1.1);return e}};var Xn=(s,t,e)=>Math.max(t,Math.min(e,s)),Kr=class{constructor(t,e,n,i,r){Object.assign(this,{W:t,T:e,L:n,C:i,s:Xn(r.s||0,3,t.len-3),u:0,v:0,w:0,dir:r.dir||1,ride:r.mode==="ride",side:r.side==null?1:r.side,rate:1,play:!1,key:0,goal:null,off:0,aside:0,pace:1,steps:0}),this.set()}get foot(){return this.ride&&this.L.ride(this.dir).foot(this.s)}get base(){return this.ride&&!this.foot?4.4:this.ride?1.6:1.35}line(){return this.ride?this.L.ride(this.dir).L:this.L.walk(this.side,0)}at(t){return Wn(this.line(),Xn(t,0,this.W.len))}why(){return this.ride?this.L.ride(this.dir).why(this.s):""}set(){this.off=this.aside=0,this.u=this.at(this.s)}step(t){let e=this.W,n=this.base,i=0,r=1;if(this.goal!=null){let f=this.goal-this.s;Math.abs(f)<.3?this.goal=null:(i=Math.sign(f),r=Xn(Math.abs(f)*1.9/n,.6,(this.ride?15:11)/n))}!i&&this.key?(i=this.key*this.dir,r=2.4):!i&&this.play&&(i=this.dir,r=this.rate),this.pace+=(Math.max(1,r)-this.pace)*Math.min(1,t*5);let a=t*this.pace,o=Math.max(1,Math.ceil(a/.09)),l=a/o,c=!1;for(let f=0;f<o;f++){let m=i?n*Math.min(1,r):0,h=this.me(i||this.dir);if(i){let T=this.C.ahead(h),w=this.C,u=w.onRoad(this.s,this.u),S=this.crossing(i);this.cross=u?S:null,!u&&S?(w.coming(S)&&(m=0,this.look=(this.look||0)+l),w.ghost=this.look>1.5?S:null):(this.look=0,w.ghost=null),(this.ride&&!this.foot||u)&&(m=Math.min(m,Math.max(0,(T-.9)*.9)))}this.w+=Xn(m-this.w,-6*l,(this.ride?2.2:3)*l),this.w=Math.max(0,this.w);let p=this.s+(i||this.last||1)*this.w*l;i&&(this.last=i),this.goal!=null&&(this.goal-this.s)*(this.goal-p)<=0&&(p=this.goal,this.goal=null,i=this.play?this.dir:0),(p<=2||p>=e.len-2)&&(p=Xn(p,2,e.len-2),this.w=0,this.play&&(this.dir>0?p>e.len-3:p<3)&&(c=!0)),this.steps+=Math.abs(p-this.s),this.s=p;let d=this.ride?Ns:ml,v=this.push(h);this.off-=Xn(this.off,-.8*l,.8*l),this.aside+=Xn(v-this.aside,-.7*l,.7*l);let g=this.at(p),_=this.ride&&this.L.ride(this.dir).why(p)==="free"?1.5:.85,y=this.L.room(p,g,d),x=this.ride||!this.side?{LO:Math.max(y[0],g-_),HI:Math.min(y[1],g+_)}:this.L.limits(this.side,Math.round(p),ml),b=g+this.off+this.aside;this.u=Math.abs(b-g)<.02?g:this.T.clear(p,b,d-.02,Math.min(x.LO,g),Math.max(x.HI,g)),this.C.step(l,this.me(i||this.dir))}return this.v=this.w*this.pace,c}crossing(t){let e=m=>Xn(this.s+t*m,0,this.W.len),n=m=>this.at(e(m)),i=-1;for(let m=0;m<=8;m++)if(this.C.onRoad(e(m),n(m))){i=m;break}if(i<0)return null;let r=!this.ride||this.foot,a=i,o=n(i),l=o;for(;a<28&&(Math.abs(n(a+2)-n(a))>.22||r&&this.C.onRoad(e(a+1),n(a+1)));){a++;let m=n(a);o=Math.min(o,m),l=Math.max(l,m)}if(!r&&l-o<1)return null;let c=e(Math.max(0,i-1)),f=e(a+1);return{a:Math.min(c,f),z:Math.max(c,f),u0:o,u1:l}}me(t){let e=this.u-this.at(this.s);return{at:n=>this.at(n)+e,cross:this.cross||null,s:this.s,u:this.u,v:this.w,dir:this.ride?this.dir:t,ride:this.ride,side:this.side,near:this.ride&&!this.foot&&this.L.ride(this.dir).why(this.s)!=="path",foot:this.foot}}push(t){if(this.ride){let i=0,r=9;for(let a of[this.C.people,this.C.bikes])for(let o of a){if(o.x)continue;let l=(o.s-this.s)*this.dir,c=this.u-o.u;if(l>-.6&&l<r&&Math.abs(c)<1.05&&!(a===this.C.bikes&&o.dir===this.dir&&o.v>3)){r=l;let f=Math.abs(c)<.12?this.dir:c>=0?1:-1;i=this.aside+f*(1.05-Math.abs(c))}}for(let a of this.C.cars){if(a.turn||a.dir===this.dir&&a.v>.5)continue;let o=(a.bus?1.3:.92)+.55,l=(a.s-this.s)*this.dir-a.len/2,c=this.u-a.u;l>-a.len&&l<r&&Math.abs(c)<o&&Math.abs(c)>.6&&(r=l,i=this.aside+Math.sign(c)*(o-Math.abs(c)))}return Xn(i,-1.4,1.4)}let e=0,n=3.2;for(let i of this.C.people){if(i.x)continue;let r=Math.abs(i.s-this.s),a=this.u-this.aside-i.u;r<n&&Math.abs(a)<.74&&(n=r,e=(a>=0?1:-1)*(.74-Math.abs(a)))}return Xn(e,-.6,.6)}};var gl=32.08*Math.PI/180,bx=34.78,Qr=23.44*Math.PI/180,wx=-1.8/60,Ex=3,Tx=new N(.34,.8,-.48).normalize();function Ax(s){let t=(s-Ex+bx/15+wx-12)*15*Math.PI/180,e=Math.sin(gl)*Math.sin(Qr)+Math.cos(gl)*Math.cos(Qr)*Math.cos(t),n=Math.asin(e),i=Math.atan2(-Math.sin(t)*Math.cos(Qr),Math.sin(Qr)*Math.cos(gl)-Math.cos(Qr)*Math.sin(gl)*Math.cos(t));return{v:new N(Math.cos(n)*Math.sin(i),e,-Math.cos(n)*Math.cos(i)),el:n*180/Math.PI}}var _l=[[-12,"#2c3552","#101935","#b4c5f0",.55,"#7d93c8","#5a4d40",.78],[-4,"#8d6f7c","#38476e","#c39ab0",.35,"#8a93b8","#6a5a50",.8],[1,"#efb98d","#6f86ad","#ff9d63",1.15,"#c6c6d8","#a89580",1.2],[9,"#f4d9b1","#87a9c8","#ffc387",2.35,"#dadfe6","#c7b498",1.55],[26,"#eee6d4","#8bb3d1","#ffe6bf",2.75,"#dde7f0","#cebfa6",1.85],[50,"#eae6da","#8db6d3","#fff1d8",2.85,"#dfe9f2","#cfc2ab",1.95]].map(s=>s.map((t,e)=>typeof t=="string"?new Lt(t):t));function Qd(s){let{v:t,el:e}=Ax(s),n=0;for(;n<_l.length-2&&e>_l[n+1][0];)n++;let i=_l[n],r=_l[n+1],a=Math.max(0,Math.min(1,(e-i[0])/(r[0]-i[0]))),o=f=>typeof i[f]=="number"?i[f]+(r[f]-i[f])*a:i[f].clone().lerp(r[f],a),l=Math.max(0,Math.min(1,(4-e)/10));return{dir:e<-1.5?Tx.clone():new N(t.x,Math.max(.055,t.y),t.z).normalize(),sun:t,el:e,hor:o(1),zen:o(2),col:o(3),I:o(4),hs:o(5),hg:o(6),hi:o(7),night:l*l*(3-2*l)}}var xl=330;function Rx(){try{let s=document.createElement("canvas");return!!(window.WebGL2RenderingContext&&s.getContext("webgl2"))}catch{return!1}}function Cx(){let s=document.createElement("canvas");s.width=256,s.height=1024;let t=s.getContext("2d");t.strokeStyle=t.fillStyle="#fffdf6",t.lineJoin=t.lineCap="round";let e=(i,r)=>{t.save(),t.translate(128,1024-(i+.5)*256),r(),t.restore()};e(0,()=>{t.rotate(-Math.PI/2),t.lineWidth=11;for(let i of[-58,58])t.beginPath(),t.arc(i,34,36,0,7),t.stroke();t.beginPath(),t.moveTo(-58,34),t.lineTo(-20,-30),t.lineTo(40,-30),t.lineTo(0,34),t.lineTo(-20,-30),t.moveTo(-58,34),t.lineTo(0,34),t.moveTo(58,34),t.lineTo(36,-48),t.lineTo(56,-54),t.moveTo(-34,-42),t.lineTo(-6,-42),t.stroke()}),e(1,()=>{t.lineWidth=14,t.beginPath(),t.moveTo(-112,0),t.lineTo(0,-70),t.lineTo(112,0),t.lineTo(0,70),t.closePath(),t.strokeStyle="#f0c235",t.stroke()}),e(2,()=>{t.beginPath(),t.moveTo(-116,-9),t.lineTo(30,-9),t.lineTo(30,-44),t.lineTo(118,0),t.lineTo(30,44),t.lineTo(30,9),t.lineTo(-116,9),t.closePath(),t.fill()}),e(3,()=>{t.lineWidth=15,t.strokeRect(-104,-104,208,208)});let n=new fi(s);return n.colorSpace=He,n.anisotropy=8,n}function jd(s,t,e){let n=new hl({canvas:s,antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=Oi,n.toneMapping=_n;let i=new sr;i.fog=new ir("#eae6da",90,xl);let r=new Qe(55,1,.2,2600),a={uSkyLo:{value:new Lt("#eae6da")},uSkyHi:{value:new Lt("#8db6d3")},uTime:{value:0},uSun:{value:new N(0,1,0)},uSunC:{value:new Lt("#ffe6bf")},uNight:{value:0},uRw:{value:t||9},uThin:{value:1}},o=Cx(),l={facade:kd(a),ground:Hd(a),leaf:Gd(a),paint:new Er({vertexColors:!0,shininess:70,specular:"#6d747a"}),decal:new sn({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})},c=new Rr("#dfe9f2","#cfc2ab",1.95);i.add(c);let f=new Pr("#ffefd2",2.75);f.castShadow=!0;let m=60;Object.assign(f.shadow.camera,{left:-m,right:m,top:m,bottom:-m,near:1,far:420});let h=e.mobile?2048:3072;f.shadow.mapSize.set(h,h),f.shadow.bias=-5e-4,f.shadow.normalBias=.045,i.add(f,f.target);let p=new Te(new Ui(2200,24,14),new hn({side:Ve,depthWrite:!1,fog:!1,uniforms:a,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD;uniform vec3 uSkyLo,uSkyHi,uSun,uSunC;uniform float uTime,uNight;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 d=normalize(vD);float y=max(d.y,0.);vec3 c=mix(uSkyLo,uSkyHi,smoothstep(.02,.62,y));vec2 p=d.xz/(y+.16)*1.5+uTime*.004;float f=n(p)*.5+n(p*2.1+3.)*.3+n(p*4.3)*.2;c=mix(c,mix(vec3(1.,.985,.955),uSunC*.9+.1,clamp(1.-uSun.y*2.2,0.,1.))*(1.-.86*uNight),smoothstep(.48,.80,f)*.62*smoothstep(.04,.24,y)*(1.-.5*uNight));float s=max(dot(d,normalize(uSun)),0.);c+=uSunC*(pow(s,260.)*.8+pow(s,7.)*.16)*(1.-uNight*.9)*step(-.12,uSun.y);vec2 q=floor(d.xz/(y+.35)*150.);c+=vec3(.85,.9,1.)*step(.9965,h(q))*uNight*smoothstep(.1,.35,y)*.8;gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`}));p.renderOrder=-1,i.add(p);let d={hr:17,sd:new N(0,1,0),day:1,el:45};function v(x){d.hr=x;let b=Qd(x);d.sd.copy(b.dir),d.day=1-b.night,a.uSun.value.copy(b.sun),a.uSunC.value.copy(b.col),a.uNight.value=b.night,a.uSkyLo.value.copy(b.hor),a.uSkyHi.value.copy(b.zen),i.fog.color.copy(b.hor),f.color.copy(b.col),f.intensity=b.I,c.color.copy(b.hs),c.groundColor.copy(b.hg),c.intensity=b.hi,d.el=b.el}function g(x){p.position.copy(r.position),p.position.y=0;let b=m*2/h,T=Math.round((r.position.x+Math.sin(x)*34)/b)*b,w=Math.round((r.position.z+Math.cos(x)*34)/b)*b;f.target.position.set(T,0,w),f.position.set(T+d.sd.x*200,d.sd.y*200,w+d.sd.z*200)}function _(x,b,T,w){n.setPixelRatio(T),n.setSize(x,b,!1);let u=x/b;r.aspect=u,r.fov=Math.max(38,Math.min(66,2*Math.atan(Math.tan(w*Math.PI/360)/u)*180/Math.PI)),r.updateProjectionMatrix()}function y(){o.dispose();for(let x in l)l[x].dispose();i.traverse(x=>{x.isMesh&&x.geometry&&x.geometry.dispose()}),n.dispose(),n.forceContextLoss()}return{R:n,scene:i,cam:r,U:a,mats:l,sun:f,st:d,hour:v,follow:g,size:_,dispose:y}}function Ix(s,t,e,n){let i=jd(s,t.blocks[0].rw,n),{R:r,scene:a,cam:o,U:l,mats:c,sun:f}=i,m=new Xi(t,e),h=new Us(t,m,e),p=new Os(t,m,h,e),d=new Kr(t,m,h,p,{s:n.s,mode:n.mode,side:n.side,dir:n.dir}),v=new Yr(t,m,e,c,a,n,l),g=new Jr(v,p,m,c,a),_=nf(v,e,t,l);a.add(_);let y=new Te(rh(),v.flat);y.visible=!1,a.add(y);let x={yaw:0,pitch:0,drag:null,enter:0,bob:0,y:null,run:!0,dirty:!0,raf:0,last:0,w:1,h:1,pr:Math.min(n.dpr||2,window.devicePixelRatio||1),slow:0,frames:0,hrTo:n.hour||17,sd:i.st.sd,shade:0,trod:0,inShade:!1,sT:0};function b(G){i.hour(G),x.hr=G,x.el=i.st.el,x.lean&&(f.shadow.needsUpdate=!0)}let T=new Lr,w=new N;T.far=160;function u(){if(x.el<2)return!0;w.set(o.position.x,x.y+1.2,o.position.z),T.set(w,x.sd);for(let G of v.chunks.values())if(!(Math.abs((G.userData.s0+G.userData.s1)/2-d.s)>190)){for(let nt of G.children)if(nt.isMesh&&nt.castShadow&&T.intersectObject(nt,!1).length)return!0}return!1}let S=new N,E=new N;function M(){let G=s.parentElement.getBoundingClientRect();x.w=Math.max(2,Math.round(G.width)),x.h=Math.max(2,Math.round(G.height)),i.size(x.w,x.h,x.pr,d.ride?88:80),x.dirty=!0}function C(G){let nt=d.s,it=d.u,dt=Qt=>d.at(Qt),It=v.ground(nt,it);x.y=x.y==null?It:x.y+(It-x.y)*Math.min(1,G*7);let _t=Math.min(1,d.v/1.2),kt=d.ride?.006*Math.sin(x.bob*5)*_t:.017*Math.abs(Math.sin(x.bob*3.3))*_t,Zt=d.ride?.02*Math.sin(x.bob*1.7)*_t:.012*Math.sin(x.bob*3.3)*_t,Q=d.ride?1.62:1.64,ut=v.at(nt,it+Zt,x.y+Q+kt),at=d.ride?14:9,At=d.dir,ft=v.at(nt+At*at,dt(nt+At*at),0),Vt=v.at(nt,dt(nt),0),Dt=Math.atan2(ft[0]-Vt[0],ft[2]-Vt[2]);x.hd=x.hd==null?Dt:x.hd+P(Dt-x.hd)*Math.min(1,G*(2.6+1.2*(d.pace-1)));let jt=x.hd+x.yaw,ne=(d.ride?-.1:-.012)+x.pitch;if(S.set(ut[0],ut[1],ut[2]),E.set(ut[0]+Math.sin(jt)*Math.cos(ne),ut[1]+Math.sin(ne),ut[2]+Math.cos(jt)*Math.cos(ne)),o.up.set(0,1,0),o.position.copy(S),o.lookAt(E),d.ride){let Qt=x.hd,z=.86;y.position.set(ut[0]+Math.sin(Qt)*z,x.y+1.19+kt*.4,ut[2]+Math.cos(Qt)*z),y.rotation.set(0,Qt+Math.PI+.05*Math.sin(x.bob*1.7)*_t,0)}if(x.enter>0){let Qt=1-x.enter,z=Qt*Qt*(3-2*Qt),Ie=n.fromH||150,ie=o.quaternion.clone(),ge=new Le().setFromRotationMatrix(new re().lookAt(new N(0,1,0),new N(0,0,0),new N(0,0,-1))),gt=Math.max(0,Math.min(1,(z-.74)/.26)),ye=gt*gt*(3-2*gt),Bt=x.over==null?it:x.over,Gt=78*z*(1-z)*d.dir,L=v.at(nt-Gt,Bt+(it-Bt)*ye,0),A=Ie*Math.pow(1-Math.min(1,z/.86),2.2)+1.5*(1-ye*ye);o.position.set(L[0],ut[1]+A,L[2]);let W=Math.max(0,Math.min(1,(Qt-.12)/.8)),st=W*W*(3-2*W);o.quaternion.copy(ge).slerp(ie,st),y.visible=!1}else y.visible=d.ride&&!d.foot&&Math.abs(P(x.yaw))<1.7;i.follow(x.hd),D()}function D(){tf(v,o,x.enter>.02)}let P=G=>Math.atan2(Math.sin(G),Math.cos(G));function F(){let G=t.blockAt(d.s),nt=G.st.filter(dt=>dt.k==="lane"||dt.k==="rail");if(x.over=null,!G.car||!nt.length)return;let it=1e9;for(let dt of nt){let It=(dt.u0+dt.u1)/2,_t=Math.abs(It-d.u);_t<it&&(it=_t,x.over=It)}}let U=[];function I(G){if(U.push(G),U.length>1)return;let nt=()=>{let it=U.splice(0);for(let dt of it)dt();d.set(),x.y=x.hd=null,s.style.opacity=""};if(n.calm||x.enter>.02||!x.shown){nt();return}s.style.transition="opacity .17s ease-out",s.style.opacity="0",x.cutT=setTimeout(nt,180)}function B(G){if(l.uTime.value+=G,x.hrTo!==x.hr){let It=x.hrTo-x.hr,_t=Math.sign(It)*Math.min(Math.abs(It),G*Math.max(1.2,Math.abs(It)*4));b(Math.abs(It)<.01?x.hrTo:x.hr+_t)}x.enter>0&&(x.enter=Math.max(0,x.enter-G/2.1),!x.enter&&n.onArrive&&n.onArrive());let nt=d.s,it=d.play;x.enter>.02&&(d.play=!1);let dt=d.step(G);if(d.play=it,dt&&(ot.play(!1),n.onEnd&&n.onEnd()),d.v>.05&&(x.bob+=G*Math.min(1.6,Math.max(.8,d.v/d.base))),!x.drag&&(d.play||d.goal!=null)&&performance.now()-(x.lookT||0)>1600){let It=Math.min(1,G*1.3);x.yaw=P(x.yaw)*(1-It),x.pitch*=1-It}if(g.draw(d),x.enter<.02&&(x.sT-=G)<=0){x.sT=.35;let It=x.at==null?d.s:x.at,_t=Math.abs(d.s-It);x.at=d.s,x.inShade=u(),_t>0&&_t<60&&(x.trod+=_t,x.inShade&&(x.shade+=_t))}}function V(G){if(!x.run)return;x.raf=requestAnimationFrame(V);let nt=x.last?(G-x.last)/1e3:.016;x.last=G,nt>.5&&(nt=.016);let it=nt;nt=Math.min(nt,.08);let dt=v.ensure(d.s,xl+20,110,1);if(B(nt),C(nt),x.lean&&(x.tick=(x.tick||0)+1)%4===1&&(f.shadow.needsUpdate=!0),r.render(a,o),x.shown=!0,!dt&&x.enter===0&&(x.frames++,x.slow+=it,x.frames>=45)){let It=x.slow/x.frames*1e3;x.frames=x.slow=0,It>30&&x.pr>1?(x.pr=Math.max(1,x.pr*.72),M()):It>34&&!x.lean&&(x.lean=!0,f.shadow.autoUpdate=!1,f.shadow.mapSize.set(1024,1024),f.shadow.map&&(f.shadow.map.dispose(),f.shadow.map=null))}n.onMove&&n.onMove(ot.state())}let H=G=>{if(!G.button){x.drag=[G.clientX,G.clientY,x.yaw,x.pitch,G.pointerId];try{s.setPointerCapture(G.pointerId)}catch{}s.classList.add("drag")}},X=G=>{if(!x.drag||x.drag[4]!==G.pointerId)return;let nt=o.fov*Math.PI/180/x.h;x.yaw=x.drag[2]+(G.clientX-x.drag[0])*nt*1.15,x.pitch=Math.max(-1.2,Math.min(1.25,x.drag[3]+(G.clientY-x.drag[1])*nt*1.15)),x.lookT=performance.now()},$=G=>{x.drag&&x.drag[4]===G.pointerId&&(x.drag=null,s.classList.remove("drag"),x.lookT=performance.now())},ht=G=>{G.preventDefault(),d.goal=Math.max(2,Math.min(t.len-2,(d.goal==null?d.s:d.goal)+Math.max(-120,Math.min(120,G.deltaY))*.12*d.dir))};s.addEventListener("pointerdown",H),s.addEventListener("pointermove",X),s.addEventListener("pointerup",$),s.addEventListener("pointercancel",$),s.addEventListener("wheel",ht,{passive:!1});let wt=new ResizeObserver(M);wt.observe(s.parentElement);let Z=G=>{G.preventDefault(),n.onLost&&n.onLost()};s.addEventListener("webglcontextlost",Z);let ot={play(G){d.play=G,n.onPlay&&n.onPlay(G)},get playing(){return d.play},mode(G){let nt=G==="ride";(nt!==d.ride||U.length)&&I(()=>{d.ride=nt,M()})},side(G){(G!==d.side||U.length)&&I(()=>{d.side=G})},rate(G){d.rate=G},key(G){d.key=G},dir(G){if(U.length){U.push(()=>{d.dir=G});return}if(G===d.dir)return;let nt=()=>{d.dir=G};if(d.ride&&Math.abs(Wn(h.ride(G).L,d.s)-d.u)>.9)I(nt);else{let it=d.u;nt(),d.off=it-d.at(d.s),d.aside=0}},goto(G,nt){G=Math.max(2,Math.min(t.len-2,G)),nt==="now"?(d.s=G,d.goal=null,d.set(),x.y=x.hd=null):nt||Math.abs(G-d.s)>26?I(()=>{d.s=G,d.goal=null}):d.goal=G},enter(){x.enter=1,F()},center(){x.yaw=x.pitch=0},look(G,nt){x.yaw=G,x.pitch=nt,x.lookT=performance.now()+1e7},state(){let G=t.pos(d.s,d.u),nt=(x.hd||0)+x.yaw,it=d.why();return{s:d.s,u:d.u,x:G[0],y:G[1],hx:Math.sin(nt),hy:-Math.cos(nt),ride:d.ride,why:it,path:it==="path",play:d.play,rate:d.rate,side:d.side,dir:d.dir,v:d.v,hour:x.hr,el:x.el,inShade:x.inShade,trod:x.trod,shade:x.shade}},hour(G,nt){x.hrTo=G,x.shade=x.trod=0,x.sT=0,nt&&b(G)},still(G,nt){x.run=!1,cancelAnimationFrame(x.raf),x.enter=0,ot.goto(G,"now"),v.ensure(G,xl+20,110,99);let it=Math.round((nt||6)*10);for(let dt=0;dt<it;dt++)p.step(.1,d.me(d.dir));return B(.001),C(1),r.render(a,o),{calls:r.info.render.calls,tris:r.info.render.triangles,cars:p.cars.length,people:p.people.length}},frameAt(G){x.run=!1,cancelAnimationFrame(x.raf),x.enter=G,v.ensure(d.s,xl+20,110,99),F(),B(1e-4),x.enter=G,C(1),r.render(a,o)},resume(){x.run||(x.run=!0,x.last=0,x.raf=requestAnimationFrame(V))},pause(){x.run=!1,cancelAnimationFrame(x.raf)},get me(){return d},crowd:p,dispose(){x.run=!1,cancelAnimationFrame(x.raf),clearTimeout(x.cutT),wt.disconnect(),s.removeEventListener("webglcontextlost",Z),g.dispose(),v.dispose(),_.geometry.dispose(),i.dispose()}};return b(x.hrTo),M(),v.ensure(d.s,90,40,3),n.enter&&(x.enter=1,F()),x.raf=requestAnimationFrame(V),ot}function tf(s,t,e){for(let n of s.chunks.values())for(let i of n.children){if(!i.userData.label)continue;let r=i.position.distanceTo(t.position),a=i.userData.label==="place",l=e?0:Math.max(0,Math.min(1,((a?130:60)-r)/25))*Math.max(0,Math.min(1,(r-3)/4));i.visible=l>.02,i.material.opacity=l*.94;let c=Math.max(1,r/(a?34:22))*i.userData.h;i.scale.set(c*i.userData.ar,c,1)}}var Ae=null,_h=0;function Px(s,t,e,n){if(!Ae){let b=document.createElement("canvas");Ae=jd(b,9,{mobile:!0}),Ae.c=b,Ae.U.uThin.value=0}clearTimeout(_h),_h=setTimeout(ef,45e3);let i=new Tn;Ae.scene.add(i),Ae.U.uRw.value=t.blockAt(n.s).rw||9;let r=new Xi(t,e),a=new Us(t,r,e),o=new Os(t,r,a,e),l=new Yr(t,r,e,Ae.mats,i,n,Ae.U),c=new Jr(l,o,r,Ae.mats,i),f=nf(l,e,t,Ae.U);i.add(f);let m=n.dir||1,h=n.side||1,p=n.u==null?Wn(a.walk(h,0),n.s):n.u,d={s:n.s,u:p,v:0,dir:m,ride:!1,side:h,at:()=>p,cross:null};Ae.hour(n.hour||16.5),l.ensure(n.s,n.see||210,30,99);for(let b=0;b<90;b++)o.step(.1,d);if(n.want){let b=()=>(n.want==="bus"?o.cars.filter(T=>T.bus):o.bikes).some(T=>{let w=(T.s-n.s)*m;return w>(n.want==="bus"?14:7)&&w<(n.want==="bus"?38:22)});for(let T=0;T<900&&!b();T++)o.step(.1,d)}Ae.size(n.w,n.h,1,n.fov||74);let v=l.ground(n.s,p)+(n.up||1.64),g=l.at(n.s,p,v),_=l.at(n.s+m*12,p,v),y=Math.atan2(_[0]-g[0],_[2]-g[2])+(n.yaw||0),x=n.pitch||0;Ae.cam.position.set(...g),Ae.cam.lookAt(g[0]+Math.sin(y)*Math.cos(x),g[1]+Math.sin(x),g[2]+Math.cos(y)*Math.cos(x)),Ae.follow(y),c.draw(d),tf(l,Ae.cam,!1),Ae.R.render(Ae.scene,Ae.cam),s.width=n.w,s.height=n.h,s.getContext("2d").drawImage(Ae.c,0,0,n.w,n.h),c.dispose(),l.dispose(),f.geometry.dispose(),f.material.dispose(),Ae.scene.remove(i)}function Lx(s,t,e){let n=s.map(o=>new Xi(o,t)),i=e.dir||1,r=e.s,a=1e9;for(let o of[0,2,-2,4,-4,6,-6,8,-8,11,14]){let l=e.s+o*i;if(l<3||l>s[0].len-3||e.lo!=null&&(l<e.lo||l>e.hi))continue;let c=Math.abs(o)*.12;n.forEach((f,m)=>{t.inCut(s[m],e.u>0?1:-1,l,2)&&(c+=1.2);for(let h of f.O){if(h.k==="car")continue;let p=(h.s-l)*i,d=Math.abs(h.u-e.u);p>-.6&&p<9&&d<h.hu+.35+p*.16&&(c+=(h.k==="pole"||h.k==="lamp"?1.4:3)*(1-p/14))}for(let h of f.trees)Math.min(13,3.4+h.d*.78)*.4<(e.up||1.64)+.9&&Math.hypot(h.s-l-i*1.5,h.u-e.u)<h.d/2+.6&&(c+=5)}),c<a-1e-6&&(a=c,r=l)}return r}function ef(){clearTimeout(_h),Ae&&(Ae.dispose(),Ae=null)}function nf(s,t,e,n){let i=e.pos(e.len/2,0),r=t.skyline(i[0],i[1],e.len/2+1500,16),a=[],o=[],l=[],c=(p,d,v,g,_,y)=>(a.push(p,d,v),o.push(g,_,y),a.length/3-1);for(let p of r){let d=p.xy,v=p.fl*3.3,g=d.length/2,_=0,y=0;for(let b=0;b<g;b++)_+=d[2*b],y+=d[2*b+1];if(e.proj(_/g,y/g,150))continue;let x=0;for(let b=0,T=g-1;b<g;T=b++)x+=d[2*T]*d[2*b+1]-d[2*b]*d[2*T+1];for(let b=0,T=g-1;b<g;T=b++){let[w,u]=x>0?[T,b]:[b,T],S=d[2*w]-s.ox,E=s.oy-d[2*w+1],M=d[2*u]-s.ox,C=s.oy-d[2*u+1],D=Math.hypot(M-S,C-E);if(D<.5)continue;let P=-(C-E)/D,F=(M-S)/D,U=c(S,0,E,P,0,F),I=c(M,0,C,P,0,F),B=c(M,v,C,P,0,F),V=c(S,v,E,P,0,F);l.push(U,I,B,U,B,V)}}let f=new Ee;f.setAttribute("position",new $t(a,3)),f.setAttribute("normal",new $t(o,3)),f.setIndex(new Qn(l,1));let m=new hn({side:Ye,fog:!1,uniforms:{h:n.uSkyLo,s:n.uSun,sc:n.uSunC,nt:n.uNight},vertexShader:"varying float d;varying vec3 vn;varying float y;varying vec3 vp;void main(){vn=normal;y=position.y;vp=position;vec4 q=modelViewMatrix*vec4(position,1.);d=length(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`uniform vec3 h,s,sc;uniform float nt;varying float d;varying vec3 vn;varying float y;varying vec3 vp;float r1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}void main(){float l=.80+.20*max(dot(normalize(vn),s),0.);vec3 c=mix(vec3(.70,.75,.79)*l*(1.-.86*nt),h,clamp(.42+d/2600.,0.,.93)*(1.-.35*nt));c=mix(h,c,smoothstep(0.,34.,y));vec3 q=vec3(floor((vp.x+vp.z*1.7)/4.),floor(y/3.3),floor((vp.z-vp.x)/9.));c+=vec3(1.,.78,.45)*step(.72,r1(q+3.))*nt*.55*smoothstep(0.,20.,y);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),h=new Te(f,m);return h.frustumCulled=!1,h}function Dx(s,t,e){let n=new Xi(s,t),i=new Us(s,n,t),r=new Os(s,n,i,t),a=new Kr(s,n,i,r,e);a.play=!0,a.rate=e.rate||1;let o={hits:[],min:{},sec:0,wait:0,s0:a.s},l=a.ride?.34:.26,c=t.solid(s),f=(d,v,g)=>{(o.min[d]==null||v<o.min[d])&&(o.min[d]=+v.toFixed(2)),v<l&&o.hits.push([d,+a.s.toFixed(1),+a.u.toFixed(2),+v.toFixed(2),g])},m=(d,v,g,_)=>Math.hypot(Math.max(0,Math.abs(a.s-d)-g),Math.max(0,Math.abs(a.u-v)-_)),h=e.dt||.05,p=!1;for(let d=0;d<(e.sec||1e5)/h&&!p;d++){p=a.step(h),o.sec+=h,a.w<.2&&(o.wait+=h);for(let v of n.near(a.s))f(v.k,m(v.s,v.u,v.hs,v.hu));for(let v of c[Math.round(a.s)]||[])f("wall",a.u<v[0]?v[0]-a.u:a.u>v[1]?a.u-v[1]:0);for(let v of r.cars)f(v.bus?"bus":"drive",m(v.s,v.u,v.len/2,v.bus?1.27:.9),v.dir);for(let v of r.people)f("person",m(v.s,v.u,0,0)-.2,!!v.x);for(let v of r.bikes)f("bike",m(v.s,v.u,.85,.2),v.dir);e.each&&e.each(a,r)}return o.s1=a.s,o.end=p,o}window.STREET3D={mount:Ix,supported:Rx,still:Px,spot:Lx,rest:ef,sim:Dx};})();
