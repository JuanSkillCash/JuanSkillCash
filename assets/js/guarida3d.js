/* GENERADO: no editar. Fuente en scripts/guarida3d/ (construir.sh). Incluye three.js (MIT). */
(()=>{var lu=0,Al=1,cu=2;var hr=1,uu=2,Ps=3,Ii=0,jt=1,It=2,Qi=0,Is=1,Tl=2,El=3,Cl=4,Li=5;var Rn=100,hu=101,du=102,fu=103,pu=104,Ls=200,vn=201,mu=202,gu=203,Rl=204,Ds=205,xu=206,vu=207,_u=208,yu=209,bu=210,Mu=211,Su=212,wu=213,Au=214,la=0,ca=1,ua=2,Ms=3,ha=4,da=5,fa=6,pa=7,Pl=0,Tu=1,Eu=2,$n=0,Il=1,Ll=2,Dl=3,Nl=4,Ul=5,Fl=6,Ol=7;var Bl=300,hi=301,Di=302,dr=303,fr=304,ma=1e3,kn=1001,Ss=1002,wt=1003,Va=1004;var zl=1005;var zt=1006,Cu=1007;var es=1008;var hn=1009,kl=1010,Vl=1011,Ns=1012,Ga=1013,Pn=1014,en=1015,In=1016,Ha=1017,Wa=1018,ts=1020,Gl=35902,Hl=35899,Wl=1021,Xl=1022,Ln=1023,Gn=1026,Yn=1027,ql=1028,Xa=1029,Ni=1030,qa=1031;var $a=1033,pr=33776,mr=33777,gr=33778,xr=33779,Ya=35840,Za=35841,Ja=35842,Ka=35843,ja=36196,Qa=37492,eo=37496,to=37488,no=37489,vr=37490,io=37491,so=37808,ro=37809,ao=37810,oo=37811,lo=37812,co=37813,uo=37814,ho=37815,fo=37816,po=37817,mo=37818,go=37819,xo=37820,vo=37821,_o=36492,yo=36494,bo=36495,Mo=36283,So=36284,_r=36285,wo=36286;var Ks=2300,ga=2301,aa=2302,vl=2303,_l=2400,yl=2401,bl=2402;var Ru=3200;var $l=0,Pu=1,Vt="",ln="srgb",ci="srgb-linear",js="linear",xt="srgb";var oa=7680;var Iu=519,Lu=512,Du=513,Nu=514,Yl=515,Uu=516,Fu=517,Zl=518,Jl=519,Ou=35044;var Kl="300 es",gn=2e3,Qs=2001;function qh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var $h={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($h.Float16Array=Float16Array);function Yh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bu(){let i=er("canvas");return i.style.display="block",i}var Nc={},ws=null;function jl(...i){let e="THREE."+i.shift();ws?ws("log",e,...i):console.log(e,...i)}function zu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=zu(i);let e="THREE."+i.shift();if(ws)ws("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=zu(i);let e="THREE."+i.shift();if(ws)ws("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vn(...i){let e=i.join(" ");e in Nc||(Nc[e]=!0,Ze(...i))}function ku(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vu={[la]:la,[ua]:fa,[ha]:ha,[Ms]:da,[ca]:ca,[fa]:ua,[pa]:pa,[da]:Ms},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qo=Math.PI/180,xa=180/Math.PI;function yr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Zh(i,e){return(i%e+e)%e}function $o(i,e,t){return(1-t)*i+t*e}function Ao(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var rc=class rc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rc.prototype.isVector2=!0;var Xe=rc,Wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],x=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==m||u!==x){let f=l*h+c*m+u*x+d*y;f<0&&(h=-h,m=-m,x=-x,y=-y,f=-f);let g=1-o;if(f<.9995){let A=Math.acos(f),C=Math.sin(A);g=Math.sin(g*A)/C,o=Math.sin(o*A)/C,l=l*g+h*o,c=c*g+m*o,u=u*g+x*o,d=d*g+y*o}else{l=l*g+h*o,c=c*g+m*o,u=u*g+x*o,d=d*g+y*o;let A=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=A,c*=A,u*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+u*d+l*m-c*h,e[t+1]=l*x+u*h+c*d-o*m,e[t+2]=c*x+u*m+o*h-l*d,e[t+3]=u*x-o*d-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d-h*m*x;break;case"YXZ":this._x=h*u*d+c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d+h*m*x;break;case"ZXY":this._x=h*u*d-c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d-h*m*x;break;case"ZYX":this._x=h*u*d-c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d+h*m*x;break;case"YZX":this._x=h*u*d+c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d-h*m*x;break;case"XZY":this._x=h*u*d-c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d+h*m*x;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ac=class ac{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yo.copy(this).projectOnVector(e),this.sub(Yo)}reflect(e){return this.sub(Yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ac.prototype.isVector3=!0;var k=ac,Yo=new k,Uc=new Wn,oc=class oc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],m=n[5],x=n[8],y=s[0],f=s[3],g=s[6],A=s[1],C=s[4],T=s[7],E=s[2],S=s[5],p=s[8];return r[0]=a*y+o*A+l*E,r[3]=a*f+o*C+l*S,r[6]=a*g+o*T+l*p,r[1]=c*y+u*A+d*E,r[4]=c*f+u*C+d*S,r[7]=c*g+u*T+d*p,r[2]=h*y+m*A+x*E,r[5]=h*f+m*C+x*S,r[8]=h*g+m*T+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,x=t*d+n*h+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=d*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=m*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};oc.prototype.isMatrix3=!0;var Je=oc,Zo=new Je,Fc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jh(){let i={enabled:!0,workingColorSpace:ci,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vt?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ci]:{primaries:e,whitePoint:n,transfer:js,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var dt=jh();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ls===void 0&&(ls=er("canvas")),ls.width=e.width,ls.height=e.height;let s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qh=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jo(s[a].image)):r.push(Jo(s[a]))}else r=Jo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var ed=0,Ko=new k,$t=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,s=kn,r=zt,a=es,o=Ln,l=hn,c=i.DEFAULT_ANISOTROPY,u=Vt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=yr(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ko).x}get height(){return this.source.getSize(Ko).y}get depth(){return this.source.getSize(Ko).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ma:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Ss:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ma:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Ss:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Bl;$t.DEFAULT_ANISOTROPY=1;var lc=class lc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],x=l[9],y=l[2],f=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(x+f)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,T=(m+1)/2,E=(g+1)/2,S=(u+h)/4,p=(d+y)/4,b=(x+f)/4;return C>T&&C>E?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=S/n,r=p/n):T>E?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=b/r),this.set(n,s,r,t),this}let A=Math.sqrt((f-x)*(f-x)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(A)<.001&&(A=1),this.x=(f-x)/A,this.y=(d-y)/A,this.z=(h-u)/A,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lc.prototype.isVector4=!0;var ft=lc,_a=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $t({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ka=class ka{constructor(e,t,n,s,r,a,o,l,c,u,d,h,m,x,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,m,x,y,f)}set(e,t,n,s,r,a,o,l,c,u,d,h,m,x,y,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=m,g[7]=x,g[11]=y,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ka().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*d,x=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+x*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=x+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,m=l*d,x=c*u,y=c*d;t[0]=h+y*o,t[4]=x*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-x,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,m=l*d,x=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,m=a*d,x=o*u,y=o*d;t[0]=l*u,t[4]=x*c-m,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=m*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,x=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=x*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+x,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,m=a*c,x=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=m*d-x,t[2]=x*d-m,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(td,e,nd)}lookAt(e,t,n){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),yi.crossVectors(n,an),yi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),yi.crossVectors(n,an)),yi.normalize(),Dr.crossVectors(an,yi),s[0]=yi.x,s[4]=Dr.x,s[8]=an.x,s[1]=yi.y,s[5]=Dr.y,s[9]=an.y,s[2]=yi.z,s[6]=Dr.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],m=n[13],x=n[2],y=n[6],f=n[10],g=n[14],A=n[3],C=n[7],T=n[11],E=n[15],S=s[0],p=s[4],b=s[8],F=s[12],R=s[1],D=s[5],$=s[9],U=s[13],H=s[2],q=s[6],z=s[10],V=s[14],j=s[3],O=s[7],X=s[11],fe=s[15];return r[0]=a*S+o*R+l*H+c*j,r[4]=a*p+o*D+l*q+c*O,r[8]=a*b+o*$+l*z+c*X,r[12]=a*F+o*U+l*V+c*fe,r[1]=u*S+d*R+h*H+m*j,r[5]=u*p+d*D+h*q+m*O,r[9]=u*b+d*$+h*z+m*X,r[13]=u*F+d*U+h*V+m*fe,r[2]=x*S+y*R+f*H+g*j,r[6]=x*p+y*D+f*q+g*O,r[10]=x*b+y*$+f*z+g*X,r[14]=x*F+y*U+f*V+g*fe,r[3]=A*S+C*R+T*H+E*j,r[7]=A*p+C*D+T*q+E*O,r[11]=A*b+C*$+T*z+E*X,r[15]=A*F+C*U+T*V+E*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],m=e[14],x=e[3],y=e[7],f=e[11],g=e[15],A=l*m-c*h,C=o*m-c*d,T=o*h-l*d,E=a*m-c*u,S=a*h-l*u,p=a*d-o*u;return t*(y*A-f*C+g*T)-n*(x*A-f*E+g*S)+s*(x*C-y*E+g*p)-r*(x*T-y*S+f*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],m=e[11],x=e[12],y=e[13],f=e[14],g=e[15],A=t*o-n*a,C=t*l-s*a,T=t*c-r*a,E=n*l-s*o,S=n*c-r*o,p=s*c-r*l,b=u*y-d*x,F=u*f-h*x,R=u*g-m*x,D=d*f-h*y,$=d*g-m*y,U=h*g-m*f,H=A*U-C*$+T*D+E*R-S*F+p*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return e[0]=(o*U-l*$+c*D)*q,e[1]=(s*$-n*U-r*D)*q,e[2]=(y*p-f*S+g*E)*q,e[3]=(h*S-d*p-m*E)*q,e[4]=(l*R-a*U-c*F)*q,e[5]=(t*U-s*R+r*F)*q,e[6]=(f*T-x*p-g*C)*q,e[7]=(u*p-h*T+m*C)*q,e[8]=(a*$-o*R+c*b)*q,e[9]=(n*R-t*$-r*b)*q,e[10]=(x*S-y*T+g*A)*q,e[11]=(d*T-u*S-m*A)*q,e[12]=(o*F-a*D-l*b)*q,e[13]=(t*D-n*F+s*b)*q,e[14]=(y*C-x*E-f*A)*q,e[15]=(u*E-d*C+h*A)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,x=r*d,y=a*u,f=a*d,g=o*d,A=l*c,C=l*u,T=l*d,E=n.x,S=n.y,p=n.z;return s[0]=(1-(y+g))*E,s[1]=(m+T)*E,s[2]=(x-C)*E,s[3]=0,s[4]=(m-T)*S,s[5]=(1-(h+g))*S,s[6]=(f+A)*S,s[7]=0,s[8]=(x+C)*p,s[9]=(f-A)*p,s[10]=(1-(h+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let c=1/a,u=1/o,d=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,t.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=gn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===gn)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Qs)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===gn)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Qs)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ka.prototype.isMatrix4=!0;var _t=ka,cs=new k,Sn=new _t,td=new k(0,0,0),nd=new k(1,1,1),yi=new k,Dr=new k,an=new k,Bc=new _t,zc=new Wn,wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},id=0,kc=new k,us=new Wn,ii=new _t,Nr=new k,$s=new k,sd=new k,rd=new Wn,Vc=new k(1,0,0),Gc=new k(0,1,0),Hc=new k(0,0,1),Wc={type:"added"},ad={type:"removed"},hs={type:"childadded",child:null},jo={type:"childremoved",child:null},Qo=!0,el=!0,Cn=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new wi,n=new Wn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Je}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Qo,this.matrixWorldAutoUpdate=el,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Vc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Hc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nr.copy(e):Nr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt($s,Nr,this.up):ii.lookAt(Nr,$s,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ii),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),hs.child=e,this.dispatchEvent(hs),hs.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ad),jo.child=e,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,sd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,rd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el=e}};Cn.DEFAULT_UP=new k(0,1,0);var $i=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},od={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),g=this._getHandJoint(c,y);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,x=.005;c.inputState.pinching&&h>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(od)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function tl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Zh(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=tl(a,r,e+1/3),this.g=tl(a,r,e),this.b=tl(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=Gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return dt.workingToColorSpace(qt.copy(this),e),Math.round(ht(qt.r*255,0,255))*65536+Math.round(ht(qt.g*255,0,255))*256+Math.round(ht(qt.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=ln){dt.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(Gi),wn.s===0&&(wn.h=Gi.h),Gi.s===0&&(Gi.h=wn.h);let n=$o(wn.h,Gi.h,t),s=$o(wn.s,Gi.s,t),r=$o(wn.l,Gi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new it;it.NAMES=Gu;var Xn=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},An=new k,si=new k,nl=new k,ri=new k,ds=new k,fs=new k,Xc=new k,il=new k,sl=new k,rl=new k,al=new ft,ol=new ft,ll=new ft,ir=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),si.subVectors(n,t),nl.subVectors(e,t);let a=An.dot(An),o=An.dot(si),l=An.dot(nl),c=si.dot(si),u=si.dot(nl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return al.setScalar(0),ol.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(al,r.x),a.addScaledVector(ol,r.y),a.addScaledVector(ll,r.z),a}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),si.subVectors(e,t),An.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),si.subVectors(this.a,this.b),An.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),fs.subVectors(r,n),il.subVectors(e,n);let l=ds.dot(il),c=fs.dot(il);if(l<=0&&c<=0)return t.copy(n);sl.subVectors(e,s);let u=ds.dot(sl),d=fs.dot(sl);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ds,a);rl.subVectors(e,r);let m=ds.dot(rl),x=fs.dot(rl);if(x>=0&&m<=x)return t.copy(r);let y=m*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(fs,o);let f=u*x-m*d;if(f<=0&&d-u>=0&&m-x>=0)return Xc.subVectors(r,s),o=(d-u)/(d-u+(m-x)),t.copy(s).addScaledVector(Xc,o);let g=1/(f+y+h);return a=y*g,o=h*g,t.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ys),Fr.subVectors(this.max,Ys),ps.subVectors(e.a,Ys),ms.subVectors(e.b,Ys),gs.subVectors(e.c,Ys),!cl(ld,ps,ms,gs,Fr)))return!1;bi.subVectors(ms,ps),Mi.subVectors(gs,ms),Hi.subVectors(ps,gs);let t=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-Hi.z,Hi.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,Hi.z,0,-Hi.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-Hi.y,Hi.x,0];return cl(t,ps,ms,gs,Fr)?(Or.crossVectors(bi,Mi),t=[Or.x,Or.y,Or.z],cl(t,ps,ms,gs,Fr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new k,new k,new k,new k,new k,new k,new k,new k],Tn=new k,Ur=new Ai,ps=new k,ms=new k,gs=new k,bi=new k,Mi=new k,Hi=new k,Ys=new k,Fr=new k,Or=new k,Wi=new k,ld=[1,0,0,0,1,0,0,0,1];function cl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Lt=new k,Br=new Xe,cd=0,Pt=class extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?Ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kh(e,this.array)}};var Es=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ud=new Ai,Zs=new k,ul=new k,Yi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ud.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(ul)),this.expandByPoint(Zs.copy(e.center).sub(ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hd=0,mn=new _t,hl=new Cn,xs=new k,on=new Ai,Js=new Ai,Bn=new k,zr=new k,kr=new k,Dt=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qh(e)?Cs:Es)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,on.min),kr.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(on.min,Js.min),kr.addVectors(on.max,Js.max),on.expandByPoint(zr),on.expandByPoint(kr)):(on.expandByPoint(Js.min),on.expandByPoint(Js.max))}on.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Bn.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(e,c),Bn.add(xs)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new k,l[F]=new k;let u=new k,d=new k,h=new k,m=new Xe,x=new Xe,y=new Xe,f=new k,g=new k;function A(F,R,D){c[F]=c[R]=c[D]=1,u.fromBufferAttribute(n,F),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,D),m.fromBufferAttribute(r,F),x.fromBufferAttribute(r,R),y.fromBufferAttribute(r,D),d.sub(u),h.sub(u),x.sub(m),y.sub(m);let $=1/(x.x*y.y-y.x*x.y);isFinite($)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(h,-x.y).multiplyScalar($),g.copy(h).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar($),o[F].add(f),o[R].add(f),o[D].add(f),l[F].add(g),l[R].add(g),l[D].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let F=0,R=C.length;F<R;++F){let D=C[F],$=D.start,U=D.count;for(let H=$,q=Math.min(e.count,$+U);H<q;H+=3)A(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let T=new k,E=new k,S=new k,p=new k;function b(F){S.fromBufferAttribute(s,F),p.copy(S);let R=o[F];T.copy(R),T.sub(S.multiplyScalar(S.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(p.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(p,T).normalize()),E.crossVectors(p,R);let $=E.dot(l[F])<0?-1:1;a.setXYZW(F,T.x,T.y,T.z,$)}for(let F=0,R=n.count;F<R;++F)c[F]&&b(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,d=new k;if(e)for(let h=0,m=e.count;h<m;h+=3){let x=e.getX(h+0),y=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,x=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*u;for(let g=0;g<u;g++)h[x++]=c[m++]}return new Pt(h,u,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=e(h,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dl=new k,dd=new k,fd=new Je,En=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=dl.subVectors(n,t).cross(dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fd.getNormalMatrix(e),s=this.coplanarPoint(dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pd=0,Ti=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=Is,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Ds,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var oi=new k,fl=new k,Vr=new k,Gr=new k,sr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fl.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(fl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vr),o=Gr.dot(this.direction),l=-Gr.dot(Vr),c=Gr.lengthSq(),u=Math.abs(1-a*a),d,h,m,x;if(u>0)if(d=a*l-o,h=a*o-l,x=r*u,d>=0)if(h>=-x)if(h<=x){let y=1/u;d*=y,h*=y,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fl).addScaledVector(Vr,h),m}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,m=e.z-a.z,x=t.x-a.x,y=t.y-a.y,f=t.z-a.z,g=n.x-a.x,A=n.y-a.y,C=n.z-a.z,T=Math.abs(l),E=Math.abs(c),S=Math.abs(u),p,b,F,R,D,$,U,H,q,z,V,j;if(T>=E&&T>=S?(F=l,$=d,q=x,j=g,l>=0?(p=c,b=u,R=h,D=m,U=y,H=f,z=A,V=C):(p=u,b=c,R=m,D=h,U=f,H=y,z=C,V=A)):E>=S?(F=c,$=h,q=y,j=A,c>=0?(p=u,b=l,R=m,D=d,U=f,H=x,z=C,V=g):(p=l,b=u,R=d,D=m,U=x,H=f,z=g,V=C)):(F=u,$=m,q=f,j=C,u>=0?(p=l,b=c,R=d,D=h,U=x,H=y,z=g,V=A):(p=c,b=l,R=h,D=d,U=y,H=x,z=A,V=g)),F===0)return null;let O=p/F,X=b/F,fe=1/F,de=R-O*$,Ve=D-X*$,Q=U-O*q,ye=H-X*q,Pe=z-O*j,ee=V-X*j,re=Pe*ye-ee*Q,ve=de*ee-Ve*Pe,Ue=Q*Ve-ye*de;if(s){if(re<0||ve<0||Ue<0)return null}else if((re<0||ve<0||Ue<0)&&(re>0||ve>0||Ue>0))return null;let Oe=re+ve+Ue;if(Oe===0)return null;let tt=fe*(re*$+ve*q+Ue*j);return(Oe>0?tt<0:tt>0)?null:this.at(tt/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ba=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qc=new _t,Xi=new sr,Hr=new Yi,$c=new k,Wr=new k,Xr=new k,qr=new k,Yc=new k,Zc=new k,Jc=new k,$r=new Xe,Yr=new Xe,Zr=new Xe,pl=new ft,Jr=new ft,Kc=new k,Kr=new k,At=class extends Cn{constructor(e=new Dt,t=new ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Jr.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(pl.fromBufferAttribute(a[c],t),o?Jr.addScaledVector(pl,d):Jr.addScaledVector(pl.sub(n),d))}n.add(Jr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Hr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Hr,$c)===null||Xi.origin.distanceToSquared($c)>(e.far-e.near)**2))&&(qc.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(qc),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let f=h[x],g=a[f.materialIndex],A=Math.max(f.start,m.start),C=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let T=A,E=C;T<E;T+=3){let S=o.getX(T),p=o.getX(T+1),b=o.getX(T+2);s=jr(this,g,e,n,c,u,d,S,p,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let f=x,g=y;f<g;f+=3){let A=o.getX(f),C=o.getX(f+1),T=o.getX(f+2);s=jr(this,a,e,n,c,u,d,A,C,T),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let f=h[x],g=a[f.materialIndex],A=Math.max(f.start,m.start),C=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let T=A,E=C;T<E;T+=3){let S=T,p=T+1,b=T+2;s=jr(this,g,e,n,c,u,d,S,p,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let f=x,g=y;f<g;f+=3){let A=f,C=f+1,T=f+2;s=jr(this,a,e,n,c,u,d,A,C,T),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function md(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ii,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kr);return c<t.near||c>t.far?null:{distance:c,point:Kr.clone(),object:i}}function jr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Wr),i.getVertexAttribute("position",l,Xr),i.getVertexAttribute("position",c,qr);let u=md(i,e,t,n,Wr,Xr,qr,Kc);if(u){let d=new k;ir.getBarycoord(Kc,Wr,Xr,qr,d),s&&(i.getVertexAttribute("uv",o,$r),i.getVertexAttribute("uv",l,Yr),i.getVertexAttribute("uv",c,Zr),u.uv=new Xe().addScaledVector($r,d.x).addScaledVector(Yr,d.y).addScaledVector(Zr,d.z)),r&&(i.getVertexAttribute("uv1",o,$r),i.getVertexAttribute("uv1",l,Yr),i.getVertexAttribute("uv1",c,Zr),u.uv1=new Xe().addScaledVector($r,d.x).addScaledVector(Yr,d.y).addScaledVector(Zr,d.z)),a&&(i.getVertexAttribute("normal",o,Yc),i.getVertexAttribute("normal",l,Zc),i.getVertexAttribute("normal",c,Jc),u.normal=new k().addScaledVector(Yc,d.x).addScaledVector(Zc,d.y).addScaledVector(Jc,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};ir.getNormal(Wr,Xr,qr,h.normal),u.face=h,u.barycoord=d}return u}var Ma=class extends $t{constructor(e=null,t=1,n=1,s,r,a,o,l,c=wt,u=wt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var qi=new Yi,gd=new Xe(.5,.5),Qr=new k,Zi=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],x=r[8],y=r[9],f=r[10],g=r[11],A=r[12],C=r[13],T=r[14],E=r[15];if(s[0].setComponents(c-a,m-u,g-x,E-A).normalize(),s[1].setComponents(c+a,m+u,g+x,E+A).normalize(),s[2].setComponents(c+o,m+d,g+y,E+C).normalize(),s[3].setComponents(c-o,m-d,g-y,E-C).normalize(),n)s[4].setComponents(l,h,f,T).normalize(),s[5].setComponents(c-l,m-h,g-f,E-T).normalize();else if(s[4].setComponents(c-l,m-h,g-f,E-T).normalize(),t===gn)s[5].setComponents(c+l,m+h,g+f,E+T).normalize();else if(t===Qs)s[5].setComponents(l,h,f,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=gd.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qr.x=s.normal.x>0?e.max.x:e.min.x,Qr.y=s.normal.y>0?e.max.y:e.min.y,Qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jc=new _t,Sa=class i{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];jc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(jc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wa=class extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qc=new _t,Ml=new sr,ea=new Yi,ta=new k,Ji=class extends Cn{constructor(e=new Dt,t=new wa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;Qc.copy(s).invert(),Ml.copy(e.ray).applyMatrix4(Qc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=h,y=m;x<y;x++){let f=c.getX(x);ta.fromBufferAttribute(d,f),eu(ta,f,l,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=h,y=m;x<y;x++)ta.fromBufferAttribute(d,x),eu(ta,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eu(i,e,t,n,s,r,a){let o=Ml.distanceSqToPoint(i);if(o<t){let l=new k;Ml.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var rr=class extends $t{constructor(e=[],t=hi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ui=class extends $t{constructor(e,t,n=Pn,s,r,a,o=wt,l=wt,c,u=Gn,d=1){if(u!==Gn&&u!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ar=class extends ui{constructor(e,t=Pn,n=hi,s,r,a=wt,o=wt,l,c=Gn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},or=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ei=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function x(y,f,g,A,C,T,E,S,p,b,F){let R=T/p,D=E/b,$=T/2,U=E/2,H=S/2,q=p+1,z=b+1,V=0,j=0,O=new k;for(let X=0;X<z;X++){let fe=X*D-U;for(let de=0;de<q;de++){let Ve=de*R-$;O[y]=Ve*A,O[f]=fe*C,O[g]=H,c.push(O.x,O.y,O.z),O[y]=0,O[f]=0,O[g]=S>0?1:-1,u.push(O.x,O.y,O.z),d.push(de/p),d.push(1-X/b),V+=1}}for(let X=0;X<b;X++)for(let fe=0;fe<p;fe++){let de=h+fe+q*X,Ve=h+fe+q*(X+1),Q=h+(fe+1)+q*(X+1),ye=h+(fe+1)+q*X;l.push(de,Ve,ye),l.push(Ve,Q,ye),j+=6}o.addGroup(m,j,F),m+=j,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Aa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,m=(a-u)/h;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Xe:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new _t;for(let m=0;m<=e;m++){let x=m/e;s[m]=this.getTangentAt(x,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ht(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,x))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(ht(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],m*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function ec(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,m*=u,s(a,o,h,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var tu=new k,nu=new k,ml=new ec,gl=new ec,xl=new ec,lr=class extends Aa{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(nu.subVectors(s[0],s[1]).add(s[0]),c=nu);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=tu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),m),y=Math.pow(d.distanceToSquared(h),m),f=Math.pow(h.distanceToSquared(u),m);y<1e-4&&(y=1),x<1e-4&&(x=y),f<1e-4&&(f=y),ml.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,x,y,f),gl.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,x,y,f),xl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,x,y,f)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),gl.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),xl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(ml.calc(l),gl.calc(l),xl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var kt=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,m=[],x=[],y=[],f=[];for(let g=0;g<u;g++){let A=g*h-a;for(let C=0;C<c;C++){let T=C*d-r;x.push(T,-A,0),y.push(0,0,1),f.push(C/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let A=0;A<o;A++){let C=A+c*g,T=A+c*(g+1),E=A+1+c*(g+1),S=A+1+c*g;m.push(C,T,S),m.push(T,E,S)}this.setIndex(m),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(iu(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(iu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=ns(i[t]);for(let s in n)e[s]=n[s]}return e}function iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Hu={clone:ns,merge:Yt},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ta=class extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ea=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_l,endingEnd:_l}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yl:r=e,o=2*t-n;break;case bl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yl:a=e,l=2*n-t;break;case bl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),y=x*x,f=y*x,g=-h*f+2*h*y-h*x,A=(1+h)*f+(-1.5-2*h)*y+(-.5+h)*x+1,C=(-1-m)*f+(1.5+m)*y+.5*x,T=m*f-m*y;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+A*a[c+E]+C*a[l+E]+T*a[d+E];return r}},Pa=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Ia=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},La=class extends Ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(n-t)/(s-t),y=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*x;return r}let h=o*2,m=e-1;for(let x=0;x!==o;++x){let y=a[c+x],f=a[l+x],g=m*h+x*2,A=d[g],C=d[g+1],T=e*h+x*2,E=u[T],S=u[T+1],p=bd(n,t,A,E,s);r[x]=Wu(p,y,C,S,f)}return r}};function Wu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function yd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Wu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=yd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),na(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new La(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case ga:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break;case vl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;na(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;na(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Yh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,m=d+n;for(let x=0;x!==n;++x){let y=t[d+x];if(y!==t[h+x]||y!==t[m+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ru(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=ga;var Ri=class extends un{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ks;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="color";var Na=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="number";var Ua=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},cr=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends un{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ks;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="vector";var Oa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],x=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xu=new Oa,Ba=class{constructor(e){this.manager=e!==void 0?e:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=new k,sa=new Wn,zn=new k,ur=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ia,sa,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ia,sa,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Si=new k,au=new Xe,ou=new Xe,Kt=class extends ur{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,au,ou),t.subVectors(ou,au)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ki=class extends ur{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ji=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _s=-90,ys=1,Rs=class extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(_s,ys,e,t);s.layers=this.layers,this.add(s);let r=new Kt(_s,ys,e,t);r.layers=this.layers,this.add(r);let a=new Kt(_s,ys,e,t);a.layers=this.layers,this.add(a);let o=new Kt(_s,ys,e,t);o.layers=this.layers,this.add(o);let l=new Kt(_s,ys,e,t);l.layers=this.layers,this.add(l);let c=new Kt(_s,ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},za=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nc="\\[\\]\\.:\\/",Md=new RegExp("["+nc+"]","g"),ic="[^"+nc+"]",Sd="[^"+nc.replace("\\.","")+"]",wd=/((?:WC+[\/:])*)/.source.replace("WC",ic),Ad=/(WCOD+)?/.source.replace("WCOD",Sd),Td=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),Ed=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),Cd=new RegExp("^"+wd+Ad+Td+Ed+"$"),Rd=["material","materials","bones","map"],ra=["__proto__","constructor","prototype"],Sl=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Md,"")}static parseTrackName(e){let t=Cd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(ra.includes(n)||ra.includes(t.objectIndex)||ra.includes(s)||ra.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Sl;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ax=new Float32Array(1);var cc=class cc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};cc.prototype.isMatrix2=!0;var wl=cc;function sc(i,e,t,n){let s=Pd(n);switch(t){case Wl:return i*e;case ql:return i*e/s.components*s.byteLength;case Xa:return i*e/s.components*s.byteLength;case Ni:return i*e*2/s.components*s.byteLength;case qa:return i*e*2/s.components*s.byteLength;case Xl:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case $a:return i*e*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gr:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:case Ka:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case Ja:return Math.max(i,8)*Math.max(e,8)/2;case ja:case Qa:case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case vr:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _o:case yo:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mo:case So:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _r:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pd(i){switch(i){case hn:case kl:return{byteLength:1,components:1};case Ns:case Vl:case In:return{byteLength:2,components:1};case Ha:case Wa:return{byteLength:2,components:4};case Pn:case Ga:case en:return{byteLength:4,components:1};case Gl:case Hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bd(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let x=1;x<h.length;x++){let y=h[m],f=h[x];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++m,h[m]=f)}h.length=m+1;for(let x=0,y=h.length;x<y;x++){let f=h[x];i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,Yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jd=`#ifdef USE_IRIDESCENCE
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
#endif`,Qd=`#ifdef USE_BUMPMAP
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cf=`#define PI 3.141592653589793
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
} // validated`,uf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,If=`#ifdef USE_ANISOTROPY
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
#endif`,Lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ff=`PhysicalMaterial material;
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
#endif`,Of=`uniform sampler2D dfgLUT;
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
}`,Bf=`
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zf=`#if defined( USE_POINTS_UV )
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
#endif`,Jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qf=`#if defined( USE_MORPHCOLORS )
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
#endif`,ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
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
#endif`,cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wp=`float getShadowMask() {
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
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform float backgroundBlurriness;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,qp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,om=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,cm=`#define STANDARD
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
}`,um=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,dm=`#define TOON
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
}`,fm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:zd,alphahash_pars_fragment:kd,alphamap_fragment:Vd,alphamap_pars_fragment:Gd,alphatest_fragment:Hd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:qd,batching_pars_vertex:$d,batching_vertex:Yd,begin_vertex:Zd,beginnormal_vertex:Jd,bsdfs:Kd,iridescence_fragment:jd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:ef,clipping_planes_pars_fragment:tf,clipping_planes_pars_vertex:nf,clipping_planes_vertex:sf,color_fragment:rf,color_pars_fragment:af,color_pars_vertex:of,color_vertex:lf,common:cf,defaultnormal_vertex:uf,displacementmap_pars_vertex:hf,displacementmap_vertex:df,emissivemap_fragment:ff,emissivemap_pars_fragment:pf,colorspace_fragment:mf,colorspace_pars_fragment:gf,envmap_fragment:xf,envmap_common_pars_fragment:vf,envmap_pars_fragment:_f,envmap_pars_vertex:yf,envmap_physical_pars_fragment:If,envmap_vertex:bf,fog_vertex:Mf,fog_pars_vertex:Sf,fog_fragment:wf,fog_pars_fragment:Af,gradientmap_pars_fragment:Tf,lightmap_pars_fragment:Ef,lights_lambert_fragment:Cf,lights_lambert_pars_fragment:Rf,lights_pars_begin:Pf,lights_toon_fragment:Lf,lights_toon_pars_fragment:Df,lights_phong_fragment:Nf,lights_phong_pars_fragment:Uf,lights_physical_fragment:Ff,lights_physical_pars_fragment:Of,lights_fragment_begin:Bf,lights_fragment_maps:zf,lights_fragment_end:kf,lightprobes_pars_fragment:Vf,logdepthbuf_fragment:Gf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Wf,logdepthbuf_vertex:Xf,map_fragment:qf,map_pars_fragment:$f,map_particle_fragment:Yf,map_particle_pars_fragment:Zf,metalnessmap_fragment:Jf,metalnessmap_pars_fragment:Kf,morphinstance_vertex:jf,morphcolor_vertex:Qf,morphnormal_vertex:ep,morphtarget_pars_vertex:tp,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:ap,normal_vertex:op,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:cp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:hp,iridescence_pars_fragment:dp,opaque_fragment:fp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:xp,dithering_pars_fragment:vp,roughnessmap_fragment:_p,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:bp,shadowmap_pars_vertex:Mp,shadowmap_vertex:Sp,shadowmask_pars_fragment:wp,skinbase_vertex:Ap,skinning_pars_vertex:Tp,skinning_vertex:Ep,skinnormal_vertex:Cp,specularmap_fragment:Rp,specularmap_pars_fragment:Pp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Lp,transmission_fragment:Dp,transmission_pars_fragment:Np,uv_pars_fragment:Up,uv_pars_vertex:Fp,uv_vertex:Op,worldpos_vertex:Bp,background_vert:zp,background_frag:kp,backgroundCube_vert:Vp,backgroundCube_frag:Gp,cube_vert:Hp,cube_frag:Wp,depth_vert:Xp,depth_frag:qp,distance_vert:$p,distance_frag:Yp,equirect_vert:Zp,equirect_frag:Jp,linedashed_vert:Kp,linedashed_frag:jp,meshbasic_vert:Qp,meshbasic_frag:em,meshlambert_vert:tm,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:am,meshphong_vert:om,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:um,meshtoon_vert:hm,meshtoon_frag:dm,points_vert:fm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:xm,sprite_frag:vm},Sr=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new rr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Qi});r.uniforms.tEquirect.value=t;let a=new At(s,r),o=t.minFilter;return t.minFilter===es&&(t.minFilter=zt),new Rs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Co=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new At(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===hi||e.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=$u(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$u(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ro(i,e,t){return new Sr(i,{minFilter:es,generateMipmaps:e,type:In,colorSpace:ci,depthBuffer:t})}function Fs(i,e,t){return new xn({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:jt,blending:Qi,depthTest:!1,depthWrite:!1})}function qu(i){return Fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $u(i){return Fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _m=256,Yu=256,ym=512,dc=class{constructor(e){this._cubeMapGenerator=new Co(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ao(6/r),16),_m),o=Math.min(2*a,Yu),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ro(a,!1,!1),n.texture.minFilter=zt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bm());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===hi||e.mapping===Di?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ao(s),Yu),ym);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ro(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function bm(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Le={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Jn={basic:{uniforms:Yt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Yt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Yt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Yt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Yt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new it(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Yt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Yt([Le.points,Le.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Yt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Yt([Le.common,Le.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Yt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Yt([Le.sprite,Le.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Yt([Le.common,Le.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Yt([Le.lights,Le.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Jn.physical={uniforms:Yt([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var To={r:0,b:0,g:0},Mm=new _t,ph=new Je;ph.set(-1,0,0,0,1,0,0,0,1);function Sm(i,e,t,n,s,r){let a=new it(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,m=new WeakMap,x=null;function y(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let p=S.mapping;(p===hi||p===Di||p===dr||p===fr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(E):S=e.get(S)}return S}function f(E){let S=E.background,p=m.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(E,p));let b=E.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){let F=S.image;if(!(F&&(S.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;x===null&&(x=new dc(i)),p.renderTarget=x.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(E){let S=!1,p=y(E);p===null?C(a,o):p&&p.isColor&&(C(p,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(E,S){let p=y(S);p&&p.isCubeTexture?(c===void 0&&(c=new At(new Ei(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:ns(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,F,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ph),c.material.toneMapped=dt.getTransfer(p.colorSpace)!==xt,(u!==p||d!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new At(new kt(2,2),new xn({name:"BackgroundMaterial",uniforms:ns(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=dt.getTransfer(p.colorSpace)!==xt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function C(E,S){E.getRGB(To,tc(i)),t.buffers.color.setClear(To.r,To.g,To.b,S,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,C(a,o)},render:g,addToRenderList:A,dispose:T}}function wm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(D,$,U,H,q){let z=!1,V=d(D,H,U,$);r!==V&&(r=V,c(r.object)),z=m(D,H,U,q),z&&x(D,H,U,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,T(D,$,U,H),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function d(D,$,U,H){let q=H.wireframe===!0,z=n[$.id];z===void 0&&(z={},n[$.id]=z);let V=D.isInstancedMesh===!0?D.id:0,j=z[V];j===void 0&&(j={},z[V]=j);let O=j[U.id];O===void 0&&(O={},j[U.id]=O);let X=O[q];return X===void 0&&(X=h(l()),O[q]=X),X}function h(D){let $=[],U=[],H=[];for(let q=0;q<t;q++)$[q]=0,U[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:U,attributeDivisors:H,object:D,attributes:{},index:null}}function m(D,$,U,H){let q=r.attributes,z=$.attributes,V=0,j=U.getAttributes();for(let O in j)if(j[O].location>=0){let fe=q[O],de=z[O];if(de===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(de=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(de=D.instanceColor)),fe===void 0||fe.attribute!==de||de&&fe.data!==de.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function x(D,$,U,H){let q={},z=$.attributes,V=0,j=U.getAttributes();for(let O in j)if(j[O].location>=0){let fe=z[O];fe===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(fe=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(fe=D.instanceColor));let de={};de.attribute=fe,fe&&fe.data&&(de.data=fe.data),q[O]=de,V++}r.attributes=q,r.attributesNum=V,r.index=H}function y(){let D=r.newAttributes;for(let $=0,U=D.length;$<U;$++)D[$]=0}function f(D){g(D,0)}function g(D,$){let U=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;U[D]=1,H[D]===0&&(i.enableVertexAttribArray(D),H[D]=1),q[D]!==$&&(i.vertexAttribDivisor(D,$),q[D]=$)}function A(){let D=r.newAttributes,$=r.enabledAttributes;for(let U=0,H=$.length;U<H;U++)$[U]!==D[U]&&(i.disableVertexAttribArray(U),$[U]=0)}function C(D,$,U,H,q,z,V){V===!0?i.vertexAttribIPointer(D,$,U,q,z):i.vertexAttribPointer(D,$,U,H,q,z)}function T(D,$,U,H){y();let q=H.attributes,z=U.getAttributes(),V=$.defaultAttributeValues;for(let j in z){let O=z[j];if(O.location>=0){let X=q[j];if(X===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){let fe=X.normalized,de=X.itemSize,Ve=e.get(X);if(Ve===void 0)continue;let Q=Ve.buffer,ye=Ve.type,Pe=Ve.bytesPerElement,ee=ye===i.INT||ye===i.UNSIGNED_INT||X.gpuType===Ga;if(X.isInterleavedBufferAttribute){let re=X.data,ve=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Ue=X.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Oe=0;Oe<O.locationSize;Oe++)g(O.location+Oe,re.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Oe=0;Oe<O.locationSize;Oe++)f(O.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Oe=0;Oe<O.locationSize;Oe++)C(O.location+Oe,de/O.locationSize,ye,fe,ve*Pe,(Ue+de/O.locationSize*Oe)*Pe,ee)}else{if(X.isInstancedBufferAttribute){for(let re=0;re<O.locationSize;re++)g(O.location+re,X.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let re=0;re<O.locationSize;re++)f(O.location+re);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let re=0;re<O.locationSize;re++)C(O.location+re,de/O.locationSize,ye,fe,de*Pe,de/O.locationSize*re*Pe,ee)}}else if(V!==void 0){let fe=V[j];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(O.location,fe);break;case 3:i.vertexAttrib3fv(O.location,fe);break;case 4:i.vertexAttrib4fv(O.location,fe);break;default:i.vertexAttrib1fv(O.location,fe)}}}}A()}function E(){F();for(let D in n){let $=n[D];for(let U in $){let H=$[U];for(let q in H){let z=H[q];for(let V in z)u(z[V].object),delete z[V];delete H[q]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let $=n[D.id];for(let U in $){let H=$[U];for(let q in H){let z=H[q];for(let V in z)u(z[V].object),delete z[V];delete H[q]}}delete n[D.id]}function p(D){for(let $ in n){let U=n[$];for(let H in U){let q=U[H];if(q[D.id]===void 0)continue;let z=q[D.id];for(let V in z)u(z[V].object),delete z[V];delete q[D.id]}}}function b(D){for(let $ in n){let U=n[$],H=D.isInstancedMesh===!0?D.id:0,q=U[H];if(q!==void 0){for(let z in q){let V=q[z];for(let j in V)u(V[j].object),delete V[j];delete q[z]}delete U[H],Object.keys(U).length===0&&delete n[$]}}}function F(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:f,disableUnusedAttributes:A}}function Am(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Ln&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==hn&&p!==en&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:T,maxSamples:E,samples:S}}function Em(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let x=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!s||x===null||x.length===0||r&&!f)r?u(null):c();else{let A=r?0:n,C=A*4,T=g.clippingState||null;l.value=T,T=u(x,h,C,m);for(let E=0;E!==C;++E)T[E]=t[E];g.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,m,x){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,x!==!0||f===null){let g=m+y*4,A=h.matrixWorldInverse;o.getNormalMatrix(A),(f===null||f.length<g)&&(f=new Float32Array(g));for(let C=0,T=m;C!==y;++C,T+=4)a.copy(d[C]).applyMatrix4(A,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var Zu=256,Cm=3,Rm=20,mh=256,gh=16,Pm=3,Im=new k,Lm=new it,Po=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Co(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Im}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Lm));let f=new Rs(n,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=x,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zu,Ao(e))}_fromTexture(e,t){e.mapping===hi||e.mapping===Di?this._setSize(e.image.length===0?Zu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ro(e,!1,!1),n=Math.log2(e)-Cm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ro(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dm(),this._integrationMaterial=Nm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Pm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(mh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Um());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Dm(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mh}u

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
	`)}function Nm(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gh}},`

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
	`)}function Um(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rm}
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
	`)}function Fm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===dr||m===fr)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let y=new Sr(x.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,x=m===dr||m===fr,y=m===hi||m===Di;if(x||y){let f=t.get(h),g=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Po(i)),f=x?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let A=h.image;return x&&A&&A.height>0||y&&A&&l(A)?(n===null&&(n=new Po(i)),f=x?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,m){return m===dr?h.mapping=hi:m===fr&&(h.mapping=Di),h}function l(h){let m=0,x=6;for(let y=0;y<x;y++)h[y]!==void 0&&m++;return m===x}function c(h){let m=h.target;m.removeEventListener("dispose",c);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Om(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vn("WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(x){let y=x.attributes;for(let f in y)e.update(y[f],i.ARRAY_BUFFER)}function d(x){let y=x.index,f=x.attributes.position,g=0;if(f===void 0)return;let A=y!==null?y.count:f.count-1,C=f.count>=65535?Cs:Es,T=new C(Math.ceil(A/3)*6,1),E=T.array;if(y!==null){let p=y.array;g=y.version;for(let b=0,F=0;b<A;b+=3){let R=p[b+0],D=p[b+1],$=p[b+2];E[F++]=R,E[F++]=D,E[F++]=D,E[F++]=$,E[F++]=$,E[F++]=R}}else{g=f.version;for(let p=0,b=0;p<A;p+=3){let F=p+0,R=p+1,D=p+2;E[b++]=F,E[b++]=R,E[b++]=R,E[b++]=D,E[b++]=D,E[b++]=F}}T.version=g;let S=r.get(x);S&&e.remove(S),r.set(x,T)}function h(x){let y=r.get(x);if(y){let f=x.index;f!==null&&y.version<f.version&&d(x)}else d(x);return r.get(x)}function m(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function zm(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*a,m),t.update(h,n,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let y=0;for(let f=0;f<m;f++)y+=h[f];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function km(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vm(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let F=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],C=0;m===!0&&(C=1),x===!0&&(C=2),y===!0&&(C=3);let T=o.attributes.position.count*C,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*E*4*d),p=new tr(S,T,E,d);p.type=en,p.needsUpdate=!0;let b=C*4;for(let R=0;R<d;R++){let D=f[R],$=g[R],U=A[R],H=T*E*4*R;for(let q=0;q<D.count;q++){let z=q*b;m===!0&&(s.fromBufferAttribute(D,q),S[H+z+0]=s.x,S[H+z+1]=s.y,S[H+z+2]=s.z,S[H+z+3]=0),x===!0&&(s.fromBufferAttribute($,q),S[H+z+4]=s.x,S[H+z+5]=s.y,S[H+z+6]=s.z,S[H+z+7]=0),y===!0&&(s.fromBufferAttribute(U,q),S[H+z+8]=s.x,S[H+z+9]=s.y,S[H+z+10]=s.z,S[H+z+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:p,size:new Xe(T,E)},n.set(o,h),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Gm(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Hm={[Il]:"LINEAR_TONE_MAPPING",[Ll]:"REINHARD_TONE_MAPPING",[Dl]:"CINEON_TONE_MAPPING",[Nl]:"ACES_FILMIC_TONE_MAPPING",[Fl]:"AGX_TONE_MAPPING",[Ol]:"NEUTRAL_TONE_MAPPING",[Ul]:"CUSTOM_TONE_MAPPING"};function Wm(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Dt;u.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vt([0,2,0,0,2,0],2));let d=new Ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new At(u,d),m=new Ki(-1,1,1,-1,0,1),x=null,y=null,f=!1,g,A=null,C=[],T=!1,E=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let b=0;b<C.length;b++){let F=C[b];F.setSize&&F.setSize(S,p)}},this.setEffects=function(S){C=S,T=C.length>0&&C[0].isRenderPass===!0;let p=a.width,b=a.height;C.length>0&&o===null&&(o=new cn(p,b,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new cn(p,b,{type:In,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&C.some(R=>R.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new ui(p,b),r===!0&&(c.format=Yn,c.type=ts)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let R=0;R<C.length;R++){let D=C[R];D.setSize&&D.setSize(p,b),F&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,p){if(f||S.toneMapping===$n&&C.length===0)return!1;if(A=p,p!==null){let b=p.width,F=p.height;(a.width!==b||a.height!==F)&&this.setSize(b,F)}return T===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=$n,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=g,f=!0;let p=performance.now(),b=(p-E)/1e3;E=p;let F=a,R=o;for(let D=0;D<C.length;D++){let $=C[D];$.enabled!==!1&&($.render(S,R,F,b),$.needsSwap!==!1&&(F=R,R=R===o?l:o))}if(x!==S.outputColorSpace||y!==S.toneMapping){x=S.outputColorSpace,y=S.toneMapping,d.defines={},dt.getTransfer(x)===xt&&(d.defines.SRGB_TRANSFER="");let D=Hm[y];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,S.setRenderTarget(A),S.render(h,m),A=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var xh=new $t,vh=new ui(1,1),_h=new ar(1),yh=new tr,bh=new ya,Mh=new rr,Ju=[],Ku=[],ju=new Float32Array(16),Qu=new Float32Array(9),eh=new Float32Array(4);function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ju[s];if(r===void 0&&(r=new Float32Array(s),Ju[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lo(i,e){let t=Ku[e];t===void 0&&(t=new Int32Array(e),Ku[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),Ft(t,n)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),Ft(t,n)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;ju.set(n),i.uniformMatrix4fv(this.addr,!1,ju),Ft(t,n)}}function jm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Do(i){return i.version===0&&(i.compareFunction=Jl,i.needsUpdate=!0),i}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Do(vh):r=xh,t.setTexture2D(e||r,s)}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bh,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Do(_h):r=Mh,t.setTextureCube(e||r,s)}function cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yh,s)}function ug(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return $m;case 35666:return Ym;case 35674:return Zm;case 35675:return Jm;case 35676:return Km;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function hg(i,e){i.uniform1fv(this.addr,e)}function dg(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function fg(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function pg(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function mg(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gg(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xg(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vg(i,e){i.uniform1iv(this.addr,e)}function _g(i,e){i.uniform2iv(this.addr,e)}function yg(i,e){i.uniform3iv(this.addr,e)}function bg(i,e){i.uniform4iv(this.addr,e)}function Mg(i,e){i.uniform1uiv(this.addr,e)}function Sg(i,e){i.uniform2uiv(this.addr,e)}function wg(i,e){i.uniform3uiv(this.addr,e)}function Ag(i,e){i.uniform4uiv(this.addr,e)}function Tg(i,e,t){let n=this.cache,s=e.length,r=Lo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Do(vh):a=xh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Eg(i,e,t){let n=this.cache,s=e.length,r=Lo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bh,r[a])}function Cg(i,e,t){let n=this.cache,s=e.length,r=Lo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Do(_h):a=Mh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Rg(i,e,t){let n=this.cache,s=e.length,r=Lo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yh,r[a])}function Pg(i){switch(i){case 5126:return hg;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return _g;case 35668:case 35672:return yg;case 35669:case 35673:return bg;case 5125:return Mg;case 36294:return Sg;case 36295:return wg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}var fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ug(t.type)}},pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pg(t.type)}},mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uc=/(\w+)(\])?(\[|\.)?/g;function th(i,e){i.seq.push(e),i.map[e.id]=e}function Ig(i,e,t){let n=i.name,s=n.length;for(uc.lastIndex=0;;){let r=uc.exec(n),a=uc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){th(t,c===void 0?new fc(o,i,e):new pc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new mc(o),th(t,d)),t=d}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ig(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function nh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Lg=37297,Dg=0;function Ng(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ih=new Je;function Ug(i){dt._getMatrix(ih,dt.workingColorSpace,i);let e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ng(i.getShaderSource(e),o)}else return r}function Fg(i,e){let t=Ug(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Og={[Il]:"Linear",[Ll]:"Reinhard",[Dl]:"Cineon",[Nl]:"ACESFilmic",[Fl]:"AgX",[Ol]:"Neutral",[Ul]:"Custom"};function Bg(i,e){let t=Og[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eo=new k;function zg(){dt.getLuminanceCoefficients(Eo);let i=Eo.x.toFixed(4),e=Eo.y.toFixed(4),t=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function Vg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Mr(i){return i!==""}function rh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(Hg,Wg)}function Wg(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gc(t)}var Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(i){return i.replace(Xg,qg)}function qg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var $g={[hr]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function Yg(i){return $g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zg={[Di]:"ENVMAP_MODE_REFRACTION"};function Jg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kg={[Pl]:"ENVMAP_BLENDING_MULTIPLY",[Tu]:"ENVMAP_BLENDING_MIX",[Eu]:"ENVMAP_BLENDING_ADD"};function jg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kg[i.combine]||"ENVMAP_BLENDING_NONE"}function Qg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Yg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Jg(t),d=jg(t),h=kg(t),m=Vg(r),x=s.createProgram(),y,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Mr).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Mr).join(`
`),f.length>0&&(f+=`
`)):(y=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),f=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?ot.tonemapping_pars_fragment:"",t.toneMapping!==$n?Bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Fg("linearToOutputTexel",t.outputColorSpace),zg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),a=gc(a),a=rh(a,t),a=ah(a,t),o=gc(o),o=rh(o,t),o=ah(o,t),a=oh(a),o=oh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let A=g+y+a,C=g+f+o,T=nh(s,s.VERTEX_SHADER,A),E=nh(s,s.FRAGMENT_SHADER,C);s.attachShader(x,T),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(E)||"",H=D.trim(),q=$.trim(),z=U.trim(),V=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,E);else{let O=sh(s,T,"vertex"),X=sh(s,E,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+O+`
`+X)}else H!==""?Ze("WebGLProgram: Program Info Log:",H):(q===""||z==="")&&(j=!1);j&&(R.diagnostics={runnable:V,programLog:H,vertexShader:{log:q,prefix:y},fragmentShader:{log:z,prefix:f}})}s.deleteShader(T),s.deleteShader(E),p=new Us(s,x),b=Gg(s,x)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,Lg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var e0=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vc(e),t.set(e,n)),n}},vc=class{constructor(e){this.id=e0++,this.code=e,this.usedTimes=0}};function t0(i){return i===Ni||i===vr||i===_r}function n0(i,e,t,n,s,r){let a=new nr,o=new xc,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,b,F,R,D,$){let U=R.fog,H=D.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,V=e.get(p.envMap||q,z),j=h[p.type],O=n.precision;p.precision!==null&&(O=n.getMaxPrecision(p.precision),O!==p.precision&&Ze("WebGLProgram.getParameters:",p.precision,"not supported, using",O,"instead."));let X=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,fe=X!==void 0?X.length:0,de=0;H.morphAttributes.position!==void 0&&(de=1),H.morphAttributes.normal!==void 0&&(de=2),H.morphAttributes.color!==void 0&&(de=3);let Ve,Q,ye,Pe;if(j){let Ae=Jn[j];Ve=Ae.vertexShader,Q=Ae.fragmentShader}else{Ve=p.vertexShader,Q=p.fragmentShader;let Ae=o.getVertexShaderStage(p),Qe=o.getFragmentShaderStage(p);o.update(p,Ae,Qe),ye=Ae.id,Pe=Qe.id}let ee=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),ve=D.isInstancedMesh===!0,Ue=D.isBatchedMesh===!0,Oe=!!p.map,tt=!!p.matcap,pe=!!V,xe=pe&&V.isPMREMTexture===!0,ke=!!p.aoMap,Te=!!p.lightMap,$e=!!p.bumpMap&&p.wireframe===!1,Ge=!!p.normalMap,mt=!!p.displacementMap,De=!!p.emissiveMap,Ke=!!p.metalnessMap,ut=!!p.roughnessMap,at=p.anisotropy>0,N=p.clearcoat>0,st=p.diffuseRoughness>0,He=p.dispersion>0,me=p.retroreflectivity>0,se=p.iridescence>0,qe=p.sheen>0,Re=p.transmission>0,Ie=at&&!!p.anisotropyMap,w=N&&!!p.clearcoatMap,v=N&&!!p.clearcoatNormalMap,G=N&&!!p.clearcoatRoughnessMap,ae=st&&!!p.diffuseRoughnessMap,ne=se&&!!p.iridescenceMap,_e=se&&!!p.iridescenceThicknessMap,Se=qe&&!!p.sheenColorMap,K=qe&&!!p.sheenRoughnessMap,ie=!!p.specularMap,Me=!!p.specularColorMap,Fe=!!p.specularIntensityMap,P=Re&&!!p.transmissionMap,te=Re&&!!p.thicknessMap,he=!!p.gradientMap,ue=!!p.alphaMap,we=p.alphaTest>0,Ee=!!p.alphaHash,We=!!p.extensions,ce=$n;p.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ce=i.toneMapping);let nt=xe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ze={shaderID:j,shaderType:p.type,shaderName:p.name,vertexShader:Ve,fragmentShader:Q,defines:p.defines,customVertexShaderID:ye,customFragmentShaderID:Pe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:O,batching:Ue,batchingColor:Ue&&D._colorsTexture!==null,instancing:ve,instancingColor:ve&&D.instanceColor!==null,instancingMorph:ve&&D.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Oe,matcap:tt,envMap:pe,envMapMode:pe&&V.mapping,envMapPMREM:xe,envMapMaxLod:xe?nt.length-1:null,envMapSize:xe?nt[0].width:null,aoMap:ke,lightMap:Te,bumpMap:$e,normalMap:Ge,displacementMap:mt,emissiveMap:De,normalMapObjectSpace:Ge&&p.normalMapType===Pu,normalMapTangentSpace:Ge&&p.normalMapType===$l,packedNormalMap:Ge&&p.normalMapType===$l&&t0(p.normalMap.format),metalnessMap:Ke,roughnessMap:ut,anisotropy:at,anisotropyMap:Ie,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:st,diffuseRoughnessMap:ae,dispersion:He,retroreflection:me,iridescence:se,iridescenceMap:ne,iridescenceThicknessMap:_e,sheen:qe,sheenColorMap:Se,sheenRoughnessMap:K,specularMap:ie,specularColorMap:Me,specularIntensityMap:Fe,transmission:Re,transmissionMap:P,thicknessMap:te,gradientMap:he,opaque:p.transparent===!1&&p.blending===Is&&p.alphaToCoverage===!1,alphaMap:ue,alphaTest:we,alphaHash:Ee,combine:p.combine,mapUv:Oe&&m(p.map.channel),aoMapUv:ke&&m(p.aoMap.channel),lightMapUv:Te&&m(p.lightMap.channel),bumpMapUv:$e&&m(p.bumpMap.channel),normalMapUv:Ge&&m(p.normalMap.channel),displacementMapUv:mt&&m(p.displacementMap.channel),emissiveMapUv:De&&m(p.emissiveMap.channel),metalnessMapUv:Ke&&m(p.metalnessMap.channel),roughnessMapUv:ut&&m(p.roughnessMap.channel),anisotropyMapUv:Ie&&m(p.anisotropyMap.channel),clearcoatMapUv:w&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(p.sheenRoughnessMap.channel),specularMapUv:ie&&m(p.specularMap.channel),specularColorMapUv:Me&&m(p.specularColorMap.channel),specularIntensityMapUv:Fe&&m(p.specularIntensityMap.channel),transmissionMapUv:P&&m(p.transmissionMap.channel),thicknessMapUv:te&&m(p.thicknessMap.channel),alphaMapUv:ue&&m(p.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ge||at),vertexNormals:!!H.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Oe||ue),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||H.attributes.normal===void 0&&Ge===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:de,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Oe&&p.map.isVideoTexture===!0&&dt.getTransfer(p.map.colorSpace)===xt,decodeVideoTextureEmissive:De&&p.emissiveMap.isVideoTexture===!0&&dt.getTransfer(p.emissiveMap.colorSpace)===xt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===It,flipSided:p.side===jt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:We&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&p.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function y(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let F in p.defines)b.push(F),b.push(p.defines[F]);return p.isRawShaderMaterial===!1&&(f(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function f(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function A(p){let b=h[p.type],F;if(b){let R=Jn[b];F=Hu.clone(R.uniforms)}else F=p.uniforms;return F}function C(p,b){let F=u.get(b);return F!==void 0?++F.usedTimes:(F=new Qg(i,b,p,s),c.push(F),u.set(b,F)),F}function T(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:A,acquireProgram:C,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:S}}function i0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function s0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function uh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,x,y,f,g){let A=i[e];return A===void 0?(A={id:h.id,object:h,geometry:m,material:x,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:f,group:g},i[e]=A):(A.id=h.id,A.object=h,A.geometry=m,A.material=x,A.materialVariant=a(h),A.groupOrder=y,A.renderOrder=h.renderOrder,A.z=f,A.group=g),e++,A}function l(h,m,x,y,f,g,A){A.reversedDepth===!0&&(f=-f);let C=o(h,m,x,y,f,g);x.transmission>0?n.push(C):x.transparent===!0?s.push(C):t.push(C)}function c(h,m,x,y,f,g){let A=o(h,m,x,y,f,g);x.transmission>0?n.unshift(A):x.transparent===!0?s.unshift(A):t.unshift(A)}function u(h,m){t.length>1&&t.sort(h||s0),n.length>1&&n.sort(m||ch),s.length>1&&s.sort(m||ch)}function d(){for(let h=e,m=i.length;h<m;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function r0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new uh,i.set(n,[a])):s>=r.length?(a=new uh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function a0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new it};break;case"SpotLight":t={position:new k,direction:new k,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function o0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var l0=0;function c0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function u0(i){let e=new a0,t=o0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new _t,a=new _t;function o(c){let u=0,d=0,h=0,m=0,x=0,y=0,f=0,g=0,A=0,C=0,T=0,E=0,S=0,p=0,b=0,F=0;c.sort(c0);for(let D=0,$=c.length;D<$;D++){let U=c[D],H=U.color,q=U.intensity,z=U.distance,V=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ni?V=U.shadow.map.texture:V=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=H.r*q,d+=H.g*q,h+=H.b*q;else if(U.isSunLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let O=U.shadow,X=t.get(U);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[x]=X,n.sunShadowMap[x]=V;let fe=O.getViewportCount();for(let de=0;de<fe;de++)n.sunShadowMatrix[y+de]=O.getMatrix(de),n.sunShadowCascade[y+de]=O._cascadeData[de];y+=fe,x++}n.sun[m]=j,m++}else if(U.isDirectionalLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let O=U.shadow,X=t.get(U);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=U.shadow.matrix,E++}n.directional[f]=j,f++}else if(U.isSpotLight){let j=e.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(H).multiplyScalar(q),j.distance=z,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,n.spot[A]=j;let O=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,O.updateMatrices(U),U.castShadow&&F++),n.spotLightMatrix[A]=O.matrix,U.castShadow){let X=t.get(U);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.spotShadow[A]=X,n.spotShadowMap[A]=V,p++}A++}else if(U.isRectAreaLight){let j=e.get(U);j.color.copy(H).multiplyScalar(q),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),n.rectArea[C]=j,C++}else if(U.isPointLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){let O=U.shadow,X=t.get(U);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,X.shadowCameraNear=O.camera.near,X.shadowCameraFar=O.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=U.shadow.matrix,S++}n.point[g]=j,g++}else if(U.isHemisphereLight){let j=e.get(U);j.skyColor.copy(U.color).multiplyScalar(q),j.groundColor.copy(U.groundColor).multiplyScalar(q),n.hemi[T]=j,T++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==m||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==A||R.rectAreaLength!==C||R.hemiLength!==T||R.numSunShadows!==x||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=f,n.spot.length=A,n.rectArea.length=C,n.point.length=g,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,R.sunLength=m,R.directionalLength=f,R.pointLength=g,R.spotLength=A,R.rectAreaLength=C,R.hemiLength=T,R.numSunShadows=x,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=b,n.version=l0++)}function l(c,u){let d=0,h=0,m=0,x=0,y=0,f=0,g=u.matrixWorldInverse;for(let A=0,C=c.length;A<C;A++){let T=c[A];if(T.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(g),d++}else if(T.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(T.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),x++}else if(T.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),m++}else if(T.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function hh(i){let e=new u0(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function h0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new hh(i),e.set(s,[o])):r>=a.length?(o=new hh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var d0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f0=`uniform sampler2D shadow_pass;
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
}`,p0=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],m0=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],dh=new _t,br=new k,hc=new k;function g0(i,e,t){let n=new Zi,s=new Xe,r=new Xe,a=new ft,o=new Ea,l=new Ca,c={},u=t.maxTextureSize,d={[Ii]:jt,[jt]:Ii,[It]:It},h=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:d0,fragmentShader:f0}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let x=new Dt;x.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let g=this.type;this.render=function(S,p,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===uu&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let F=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Qi),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let U=g!==this.type;U&&p.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=S.length;H<q;H++){let z=S[H],V=z.shadow;if(V===void 0){Ze("WebGLShadowMap:",z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();s.multiply(j),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,V.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=O,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ps){if(z.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new cn(s.x,s.y,{format:Ni,type:In,minFilter:zt,magFilter:zt,generateMipmaps:!1}),V.map.texture.name=z.name+".shadowMap",V.map.depthTexture=new ui(s.x,s.y,en),V.map.depthTexture.name=z.name+".shadowMapDepth",V.map.depthTexture.format=Gn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=wt,V.map.depthTexture.magFilter=wt}else z.isPointLight?(V.map=new Sr(s.x),V.map.depthTexture=new ar(s.x,Pn)):(V.map=new cn(s.x,s.y),V.map.depthTexture=new ui(s.x,s.y,Pn)),V.map.depthTexture.name=z.name+".shadowMap",V.map.depthTexture.format=Gn,this.type===hr?(V.map.depthTexture.compareFunction=O?Zl:Yl,V.map.depthTexture.minFilter=zt,V.map.depthTexture.magFilter=zt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=wt,V.map.depthTexture.magFilter=wt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let X=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();z.isPointLight!==!0&&V.updateMatrices(z,b);let fe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let de=0;de<X;de++){let Ve=V.getCamera(de);if(z.isPointLight){let Q=V.camera,ye=V.matrix,Pe=z.distance||Q.far;Pe!==Q.far&&(Q.far=Pe,Q.updateProjectionMatrix()),br.setFromMatrixPosition(z.matrixWorld),Q.position.copy(br),hc.copy(Q.position),hc.add(p0[de]),Q.up.copy(m0[de]),Q.lookAt(hc),Q.updateMatrixWorld(),ye.makeTranslation(-br.x,-br.y,-br.z),dh.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(dh,Q.coordinateSystem,Q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,de),i.clear();else{de===0&&(i.setRenderTarget(V.map),i.clear());let Q=V.getViewport(de);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),$.viewport(a)}n=V.getFrustum(de),T(p,b,Ve,z,fe,this.type)}V.isPointLightShadow!==!0&&this.type===Ps&&A(V,b),V.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(F,R,D)};function A(S,p){let b=e.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new cn(s.x,s.y,{format:Ni,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,b,h,y,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,b,m,y,null)}function C(S,p,b,F){let R=null,D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let $=R.uuid,U=p.uuid,H=c[$];H===void 0&&(H={},c[$]=H);let q=H[U];q===void 0&&(q=R.clone(),H[U]=q,p.addEventListener("dispose",E)),R=q}if(R.visible=p.visible,R.wireframe=p.wireframe,F===Ps?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let $=i.properties.get(R);$.light=b}return R}function T(S,p,b,F,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Ps)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let H=e.update(S),q=S.material;if(Array.isArray(q)){let z=H.groups;for(let V=0,j=z.length;V<j;V++){let O=z[V],X=q[O.materialIndex];if(X&&X.visible){let fe=C(S,X,F,D);S.onBeforeShadow(i,S,p,b,H,fe,O),i.renderBufferDirect(b,null,H,fe,S,O),S.onAfterShadow(i,S,p,b,H,fe,O)}}}else if(q.visible){let z=C(S,q,F,D);S.onBeforeShadow(i,S,p,b,H,z,null),i.renderBufferDirect(b,null,H,z,S,null),S.onAfterShadow(i,S,p,b,H,z,null)}}let U=S.children;for(let H=0,q=U.length;H<q;H++)T(U[H],p,b,F,R,D)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let F=c[b],R=S.target.uuid;R in F&&(F[R].dispose(),delete F[R])}}}function x0(i,e){function t(){let P=!1,te=new ft,he=null,ue=new ft(0,0,0,0);return{setMask:function(we){he!==we&&!P&&(i.colorMask(we,we,we,we),he=we)},setLocked:function(we){P=we},setClear:function(we,Ee,We,ce,nt){nt===!0&&(we*=ce,Ee*=ce,We*=ce),te.set(we,Ee,We,ce),ue.equals(te)===!1&&(i.clearColor(we,Ee,We,ce),ue.copy(te))},reset:function(){P=!1,he=null,ue.set(-1,0,0,0)}}}function n(){let P=!1,te=!1,he=null,ue=null,we=null;return{setReversed:function(Ee){if(te!==Ee){let We=e.get("EXT_clip_control");Ee?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),te=Ee;let ce=we;we=null,this.setClear(ce)}},getReversed:function(){return te},setTest:function(Ee){Ee?re(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(Ee){he!==Ee&&!P&&(i.depthMask(Ee),he=Ee)},setFunc:function(Ee){if(te&&(Ee=Vu[Ee]),ue!==Ee){switch(Ee){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case fa:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Ee}},setLocked:function(Ee){P=Ee},setClear:function(Ee){we!==Ee&&(we=Ee,te&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){P=!1,he=null,ue=null,we=null,te=!1}}}function s(){let P=!1,te=null,he=null,ue=null,we=null,Ee=null,We=null,ce=null,nt=null;return{setTest:function(ze){P||(ze?re(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(ze){te!==ze&&!P&&(i.stencilMask(ze),te=ze)},setFunc:function(ze,Ae,Qe){(he!==ze||ue!==Ae||we!==Qe)&&(i.stencilFunc(ze,Ae,Qe),he=ze,ue=Ae,we=Qe)},setOp:function(ze,Ae,Qe){(Ee!==ze||We!==Ae||ce!==Qe)&&(i.stencilOp(ze,Ae,Qe),Ee=ze,We=Ae,ce=Qe)},setLocked:function(ze){P=ze},setClear:function(ze){nt!==ze&&(i.clearStencil(ze),nt=ze)},reset:function(){P=!1,te=null,he=null,ue=null,we=null,Ee=null,We=null,ce=null,nt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},m=new WeakMap,x=[],y=null,f=!1,g=null,A=null,C=null,T=null,E=null,S=null,p=null,b=new it(0,0,0),F=0,R=!1,D=null,$=null,U=null,H=null,q=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(O)[1]),V=j>=1):O.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),V=j>=2);let X=null,fe={},de=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),Q=new ft().fromArray(de),ye=new ft().fromArray(Ve);function Pe(P,te,he,ue){let we=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(P,Ee),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<he;We++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(te+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ee}let ee={};ee[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(Ms),Ge(!1),mt(Al),re(i.CULL_FACE),Te(Qi);function re(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function ve(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Ue(P,te){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===te&&h[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),h[i.DRAW_FRAMEBUFFER]=te,h[i.READ_FRAMEBUFFER]=te,!0):h[P]===te?!1:(i.bindFramebuffer(P,te),h[P]=te,!0)}function Oe(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function tt(P,te){let he=x,ue=!1;if(P){he=m.get(te),he===void 0&&(he=[],m.set(te,he));let we=P.textures;if(he.length!==we.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,We=we.length;Ee<We;Ee++)he[Ee]=i.COLOR_ATTACHMENT0+Ee;he.length=we.length,ue=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,ue=!0);ue&&i.drawBuffers(he)}function pe(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let xe={[Rn]:i.FUNC_ADD,[hu]:i.FUNC_SUBTRACT,[du]:i.FUNC_REVERSE_SUBTRACT};xe[fu]=i.MIN,xe[pu]=i.MAX;let ke={[Ls]:i.ZERO,[vn]:i.ONE,[mu]:i.SRC_COLOR,[Rl]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[_u]:i.DST_COLOR,[xu]:i.DST_ALPHA,[gu]:i.ONE_MINUS_SRC_COLOR,[Ds]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[Mu]:i.CONSTANT_COLOR,[Su]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Au]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(P,te,he,ue,we,Ee,We,ce,nt,ze){if(P===Qi){f===!0&&(ve(i.BLEND),f=!1);return}if(f===!1&&(re(i.BLEND),f=!0),P!==Li){if(P!==g||ze!==R){if((A!==Rn||E!==Rn)&&(i.blendEquation(i.FUNC_ADD),A=Rn,E=Rn),ze)switch(P){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tl:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",P);break}else switch(P){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",P);break}C=null,T=null,S=null,p=null,b.set(0,0,0),F=0,g=P,R=ze}return}we=we||te,Ee=Ee||he,We=We||ue,(te!==A||we!==E)&&(i.blendEquationSeparate(xe[te],xe[we]),A=te,E=we),(he!==C||ue!==T||Ee!==S||We!==p)&&(i.blendFuncSeparate(ke[he],ke[ue],ke[Ee],ke[We]),C=he,T=ue,S=Ee,p=We),(ce.equals(b)===!1||nt!==F)&&(i.blendColor(ce.r,ce.g,ce.b,nt),b.copy(ce),F=nt),g=P,R=!1}function $e(P,te){P.side===It?ve(i.CULL_FACE):re(i.CULL_FACE);let he=P.side===jt;te&&(he=!he),Ge(he),P.blending===Is&&P.transparent===!1?Te(Qi):Te(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ue=P.stencilWrite;o.setTest(ue),ue&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ke(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function mt(P){P!==lu?(re(i.CULL_FACE),P!==$&&(P===Al?i.cullFace(i.BACK):P===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),$=P}function De(P){P!==U&&(V&&i.lineWidth(P),U=P)}function Ke(P,te,he){P?(re(i.POLYGON_OFFSET_FILL),(H!==te||q!==he)&&(H=te,q=he,a.getReversed()&&(te=-te,he=-he),i.polygonOffset(te,he))):ve(i.POLYGON_OFFSET_FILL)}function ut(P){P?re(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function at(P){P===void 0&&(P=i.TEXTURE0+z-1),X!==P&&(i.activeTexture(P),X=P)}function N(P,te,he){he===void 0&&(X===null?he=i.TEXTURE0+z-1:he=X);let ue=fe[he];ue===void 0&&(ue={type:void 0,texture:void 0},fe[he]=ue),(ue.type!==P||ue.texture!==te)&&(X!==he&&(i.activeTexture(he),X=he),i.bindTexture(P,te||ee[P]),ue.type=P,ue.texture=te)}function st(){let P=fe[X];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function He(){try{i.compressedTexImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function se(){try{i.texSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function qe(){try{i.texSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function w(){try{i.texStorage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function G(){try{i.texImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function ae(){try{i.texImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function ne(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function _e(P,te){d[P]!==te&&(i.pixelStorei(P,te),d[P]=te)}function Se(P){Q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function K(P){ye.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ye.copy(P))}function ie(P,te){let he=c.get(te);he===void 0&&(he=new WeakMap,c.set(te,he));let ue=he.get(P);ue===void 0&&(ue=i.getUniformBlockIndex(te,P.name),i.uniformBlockBinding(te,ue,ue),he.set(P,ue))}function Me(P,te,he){let we=c.get(te).get(P);l[we]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,he),l[we]=he)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,fe={},h={},l={},m=new WeakMap,x=[],y=null,f=!1,g=null,A=null,C=null,T=null,E=null,S=null,p=null,b=new it(0,0,0),F=0,R=!1,D=null,$=null,U=null,H=null,q=null,Q.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:ve,bindFramebuffer:Ue,getBoundFramebuffer:Oe,drawBuffers:tt,useProgram:pe,setBlending:Te,setMaterial:$e,setFlipSided:Ge,setCullFace:mt,setLineWidth:De,setPolygonOffset:Ke,setScissorTest:ut,activeTexture:at,bindTexture:N,unbindTexture:st,compressedTexImage2D:He,compressedTexImage3D:me,texImage2D:G,texImage3D:ae,pixelStorei:_e,getParameter:ne,updateUBOMapping:ie,uniformBlockBinding:Me,texStorage2D:w,texStorage3D:v,texSubImage2D:se,texSubImage3D:qe,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ie,scissor:Se,viewport:K,reset:Fe}}function v0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,u=new WeakMap,d=new Set,h,m=new WeakMap,x=new Set,y=new FinalizationRegistry(w=>x.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):er("canvas")}function A(w,v,G){let ae=1,ne=Ie(w);if((ne.width>G||ne.height>G)&&(ae=G/Math.max(ne.width,ne.height)),ae<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let _e=Math.floor(ae*ne.width),Se=Math.floor(ae*ne.height);h===void 0&&(h=g(_e,Se));let K=v?g(_e,Se):h;return K.width=_e,K.height=Se,K.getContext("2d").drawImage(w,0,0,_e,Se),Ze("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+_e+"x"+Se+")."),K}else return"data"in w&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),w;return w}function C(w){return w.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function T(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,v,G,ae,ne,_e=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Se;ae&&(Se=e.get("EXT_texture_norm16"),Se||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&Se&&(K=Se.R16_EXT),G===i.SHORT&&Se&&(K=Se.R16_SNORM_EXT)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),v===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&Se&&(K=Se.RG16_EXT),G===i.SHORT&&Se&&(K=Se.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_SHORT&&Se&&(K=Se.RGB16_EXT),G===i.SHORT&&Se&&(K=Se.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),v===i.RGBA){let ie=_e?js:dt.getTransfer(ne);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=ie===xt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Se&&(K=Se.RGBA16_EXT),G===i.SHORT&&Se&&(K=Se.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function p(w,v){let G;return w?v===null||v===Pn||v===ts?G=i.DEPTH24_STENCIL8:v===en?G=i.DEPTH32F_STENCIL8:v===Ns&&(G=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Pn||v===ts?G=i.DEPTH_COMPONENT24:v===en?G=i.DEPTH_COMPONENT32F:v===Ns&&(G=i.DEPTH_COMPONENT16),G}function b(w,v){return C(w)===!0||w.isFramebufferTexture&&w.minFilter!==wt&&w.minFilter!==zt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function F(w){let v=new WeakRef(w);n.get(w).__ref=v,x.add(v),y.register(w,v,v)}function R(w){let v=n.get(w).__ref;v!==void 0&&(x.delete(v),y.unregister(v))}function D(w){U(w.target)}function $(w){H(w.target)}function U(w){w.removeEventListener("dispose",D),R(w),z(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function H(w){w.removeEventListener("dispose",$),R(w),j(w)}function q(){for(let w of x){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?H(v):U(v))}x.clear(),d.clear()}function z(w){let v=n.get(w);if(v.__webglInit===void 0)return;let G=w.source,ae=m.get(G);if(ae){let ne=ae[v.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&V(w),Object.keys(ae).length===0&&m.delete(G)}n.remove(w)}function V(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let G=w.source,ae=m.get(G);delete ae[v.__cacheKey],a.memory.textures--}function j(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&U(G),w.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(v.__webglFramebuffer[ne]))for(let _e=0;_e<v.__webglFramebuffer[ne].length;_e++)i.deleteFramebuffer(v.__webglFramebuffer[ne][_e]);else i.deleteFramebuffer(v.__webglFramebuffer[ne]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ne])}else{if(Array.isArray(v.__webglFramebuffer))for(let ne=0;ne<v.__webglFramebuffer.length;ne++)i.deleteFramebuffer(v.__webglFramebuffer[ne]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ne=0;ne<v.__webglColorRenderbuffer.length;ne++)v.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ne]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=w.textures;for(let ne=0,_e=ae.length;ne<_e;ne++){let Se=n.get(ae[ne]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(ae[ne])}n.remove(w)}let O=0;function X(){O=0}function fe(){return O}function de(w){O=w}function Ve(){let w=O;return w>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,w}function Q(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ye(w,v){let G=n.get(w);if(w.isVideoTexture&&qe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let ae=w.image;if(ae===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(G,w,v);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function Pe(w,v){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){Te(G,w,v);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function ee(w,v){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){Te(G,w,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function re(w,v){let G=n.get(w);if(w.version>0&&G.__version!==w.version){$e(G,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let ve={[ma]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Ss]:i.MIRRORED_REPEAT},Ue={[wt]:i.NEAREST,[Va]:i.NEAREST_MIPMAP_NEAREST,[zl]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[Cu]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},Oe={[Lu]:i.NEVER,[Jl]:i.ALWAYS,[Du]:i.LESS,[Yl]:i.LEQUAL,[Nu]:i.EQUAL,[Zl]:i.GEQUAL,[Uu]:i.GREATER,[Fu]:i.NOTEQUAL};function tt(w,v){let G=v.magFilter,ae=v.minFilter;if(v.type===en&&v.format!==Gn&&v.format!==Yn&&e.has("OES_texture_float_linear")===!1&&((G!==wt||ae!==wt&&ae!==Va)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=wt,ae=ae!==wt&&ae!==zt&&v.mipmaps.length>0?Va:wt),i.texParameteri(w,i.TEXTURE_WRAP_S,ve[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ve[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ve[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Ue[G]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Ue[ae]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Oe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===wt||v.minFilter!==zl&&v.minFilter!==es||v.type===en&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function pe(w,v){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",D),F(v));let ae=v.source,ne=m.get(ae);ne===void 0&&(ne={},m.set(ae,ne));let _e=Q(v);if(_e!==w.__cacheKey){ne[_e]===void 0&&(ne[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[_e].usedTimes++;let Se=ne[w.__cacheKey];Se!==void 0&&(ne[w.__cacheKey].usedTimes--,Se.usedTimes===0&&V(v)),w.__cacheKey=_e,w.__webglTexture=ne[_e].texture}return G}function xe(w,v,G){return Math.floor(Math.floor(w/G)/v)}function ke(w,v,G,ae){let _e=w.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,ae,v.data);else{_e.sort((Fe,P)=>Fe.start-P.start);let Se=0;for(let Fe=1;Fe<_e.length;Fe++){let P=_e[Se],te=_e[Fe],he=P.start+P.count,ue=xe(te.start,v.width,4),we=xe(P.start,v.width,4);te.start<=he+1&&ue===we&&xe(te.start+te.count-1,v.width,4)===ue?P.count=Math.max(P.count,te.start+te.count-P.start):(++Se,_e[Se]=te)}_e.length=Se+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Fe=0,P=_e.length;Fe<P;Fe++){let te=_e[Fe],he=Math.floor(te.start/4),ue=Math.ceil(te.count/4),we=he%v.width,Ee=Math.floor(he/v.width),We=ue,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,we,Ee,We,ce,G,ae,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function Te(w,v,G){let ae=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=i.TEXTURE_3D);let ne=pe(w,v),_e=v.source;t.bindTexture(ae,w.__webglTexture,i.TEXTURE0+G);let Se=n.get(_e);if(_e.version!==Se.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ce=dt.getPrimaries(dt.workingColorSpace),nt=v.colorSpace===Vt?null:dt.getPrimaries(v.colorSpace),ze=v.colorSpace===Vt||ce===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ie=A(v.image,!1,s.maxTextureSize);ie=Re(v,ie);let Me=r.convert(v.format,v.colorSpace),Fe=r.convert(v.type),P=S(v.internalFormat,Me,Fe,v.normalized,v.colorSpace,v.isVideoTexture);tt(ae,v);let te,he=v.mipmaps,ue=v.isVideoTexture!==!0,we=Se.__version===void 0||ne===!0,Ee=_e.dataReady,We=b(v,ie);if(v.isDepthTexture)P=p(v.format===Yn,v.type),we&&(ue?t.texStorage2D(i.TEXTURE_2D,1,P,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,P,ie.width,ie.height,0,Me,Fe,null));else if(v.isDataTexture)if(he.length>0){ue&&we&&t.texStorage2D(i.TEXTURE_2D,We,P,he[0].width,he[0].height);for(let ce=0,nt=he.length;ce<nt;ce++)te=he[ce],ue?Ee&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,te.width,te.height,Me,Fe,te.data):t.texImage2D(i.TEXTURE_2D,ce,P,te.width,te.height,0,Me,Fe,te.data);v.generateMipmaps=!1}else ue?(we&&t.texStorage2D(i.TEXTURE_2D,We,P,ie.width,ie.height),Ee&&ke(v,ie,Me,Fe)):t.texImage2D(i.TEXTURE_2D,0,P,ie.width,ie.height,0,Me,Fe,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ue&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,P,he[0].width,he[0].height,ie.depth);for(let ce=0,nt=he.length;ce<nt;ce++)if(te=he[ce],v.format!==Ln)if(Me!==null)if(ue){if(Ee)if(v.layerUpdates.size>0){let ze=sc(te.width,te.height,v.format,v.type);for(let Ae of v.layerUpdates){let Qe=te.data.subarray(Ae*ze/te.data.BYTES_PER_ELEMENT,(Ae+1)*ze/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ae,te.width,te.height,1,Me,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,ie.depth,Me,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,P,te.width,te.height,ie.depth,0,te.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,ie.depth,Me,Fe,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,P,te.width,te.height,ie.depth,0,Me,Fe,te.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ue&&we&&t.texStorage2D(i.TEXTURE_2D,We,P,he[0].width,he[0].height);for(let ce=0,nt=he.length;ce<nt;ce++)te=he[ce],v.format!==Ln?Me!==null?ue?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,te.width,te.height,Me,te.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,P,te.width,te.height,0,te.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Ee&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,te.width,te.height,Me,Fe,te.data):t.texImage2D(i.TEXTURE_2D,ce,P,te.width,te.height,0,Me,Fe,te.data)}else if(v.isDataArrayTexture)if(ue){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,P,ie.width,ie.height,ie.depth),Ee)if(v.layerUpdates.size>0){let ce=sc(ie.width,ie.height,v.format,v.type);for(let nt of v.layerUpdates){let ze=ie.data.subarray(nt*ce/ie.data.BYTES_PER_ELEMENT,(nt+1)*ce/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ie.width,ie.height,1,Me,Fe,ze)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(v.isData3DTexture)ue?(we&&t.texStorage3D(i.TEXTURE_3D,We,P,ie.width,ie.height,ie.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,P,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(v.isFramebufferTexture){if(we)if(ue)t.texStorage2D(i.TEXTURE_2D,We,P,ie.width,ie.height);else{let ce=ie.width,nt=ie.height;for(let ze=0;ze<We;ze++)t.texImage2D(i.TEXTURE_2D,ze,P,ce,nt,0,Me,Fe,null),ce>>=1,nt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ce){ce.appendChild(ie),d.add(v),ce.onpaint=Qe=>{let pt=Qe.changedElements;for(let Jt of d)pt.includes(Jt.image)&&(Jt.needsUpdate=!0)},ce.requestPaint();return}let nt;try{nt=ce.getElementImageDefaultSize(ie)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ce.requestPaint();return}let ze=Math.ceil(nt.width),Ae=Math.ceil(nt.height);if(ze===0||Ae===0)return;(we||w.__width!==ze||w.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=ze,w.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:ze,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(ue&&we){let ce=Ie(he[0]);t.texStorage2D(i.TEXTURE_2D,We,P,ce.width,ce.height)}for(let ce=0,nt=he.length;ce<nt;ce++)te=he[ce],ue?Ee&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Me,Fe,te):t.texImage2D(i.TEXTURE_2D,ce,P,Me,Fe,te);v.generateMipmaps=!1}else if(ue){if(we){let ce=Ie(ie);t.texStorage2D(i.TEXTURE_2D,We,P,ce.width,ce.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Fe,ie)}else t.texImage2D(i.TEXTURE_2D,0,P,Me,Fe,ie);C(v)&&v.mipmapsAutoUpdate===!0&&T(ae),Se.__version=_e.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function $e(w,v,G){if(v.image.length!==6)return;let ae=pe(w,v),ne=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);let _e=n.get(ne);if(ne.version!==_e.__version||ae===!0){t.activeTexture(i.TEXTURE0+G);let Se=dt.getPrimaries(dt.workingColorSpace),K=v.colorSpace===Vt?null:dt.getPrimaries(v.colorSpace),ie=v.colorSpace===Vt||Se===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Me=v.isCompressedTexture||v.image[0].isCompressedTexture,Fe=v.image[0]&&v.image[0].isDataTexture,P=[];for(let Ae=0;Ae<6;Ae++)!Me&&!Fe?P[Ae]=A(v.image[Ae],!0,s.maxCubemapSize):P[Ae]=Fe?v.image[Ae].image:v.image[Ae],P[Ae]=Re(v,P[Ae]);let te=P[0],he=r.convert(v.format,v.colorSpace),ue=r.convert(v.type),we=S(v.internalFormat,he,ue,v.normalized,v.colorSpace),Ee=v.isVideoTexture!==!0,We=_e.__version===void 0||ae===!0,ce=ne.dataReady,nt=b(v,te);tt(i.TEXTURE_CUBE_MAP,v);let ze;if(v.isDepthTexture){if(we=p(v.format===Yn,v.type),We)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,te.width,te.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,te.width,te.height,0,he,ue,null)}else if(Me){Ee&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,we,te.width,te.height);for(let Ae=0;Ae<6;Ae++){ze=P[Ae].mipmaps;for(let Qe=0;Qe<ze.length;Qe++){let pt=ze[Qe];v.format!==Ln?he!==null?Ee?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,0,0,pt.width,pt.height,he,pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,we,pt.width,pt.height,0,pt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,0,0,pt.width,pt.height,he,ue,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,we,pt.width,pt.height,0,he,ue,pt.data)}}}else{if(ze=v.mipmaps,Ee&&We){ze.length>0&&nt++;let Ae=Ie(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,we,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Fe){Ee?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,P[Ae].width,P[Ae].height,he,ue,P[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,P[Ae].width,P[Ae].height,0,he,ue,P[Ae].data);for(let Qe=0;Qe<ze.length;Qe++){let Jt=ze[Qe].image[Ae].image;Ee?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,0,0,Jt.width,Jt.height,he,ue,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,we,Jt.width,Jt.height,0,he,ue,Jt.data)}}else{Ee?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,he,ue,P[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,he,ue,P[Ae]);for(let Qe=0;Qe<ze.length;Qe++){let pt=ze[Qe];Ee?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,0,0,he,ue,pt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,we,he,ue,pt.image[Ae])}}}C(v)&&v.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),_e.__version=ne.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Ge(w,v,G,ae,ne,_e){let Se=r.convert(G.format,G.colorSpace),K=r.convert(G.type),ie=S(G.internalFormat,Se,K,G.normalized,G.colorSpace),Me=n.get(v),Fe=n.get(G);if(Fe.__renderTarget=v,!Me.__hasExternalTextures){let P=Math.max(1,v.width>>_e),te=Math.max(1,v.height>>_e);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,_e,ie,P,te,v.depth,0,Se,K,null):t.texImage2D(ne,_e,ie,P,te,0,Se,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ne,Fe.__webglTexture,0,me(v)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ne,Fe.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(w,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let ae=v.depthTexture,ne=ae&&ae.isDepthTexture?ae.type:null,_e=p(v.stencilBuffer,ne),Se=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(v),_e,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(v),_e,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,_e,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,w)}else{let ae=v.textures;for(let ne=0;ne<ae.length;ne++){let _e=ae[ne],Se=r.convert(_e.format,_e.colorSpace),K=r.convert(_e.type),ie=S(_e.internalFormat,Se,K,_e.normalized,_e.colorSpace);se(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(v),ie,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(v),ie,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ie,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(w,v,G){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(v.depthTexture);ne.__renderTarget=v;let _e=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ne.__webglTexture||_e.width!==v.width||_e.height!==v.height)&&(_e.width=v.width,_e.height=v.height,v.depthTexture.needsUpdate=!0),ae?re(v.depthTexture,0):ye(v.depthTexture,0);let Se=ne.__webglTexture,K=me(v),ie=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Me=v.depthTexture.format===Yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Gn)se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,Se,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,Se,0);else if(v.depthTexture.format===Yn)se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,Se,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(w){let v=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let ae=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let ne=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ne)};ae.addEventListener("dispose",ne),v.__depthDisposeCallback=ne}v.__boundDepthTexture=ae}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let ae=0;ae<6;ae++)De(v.__webglFramebuffer[ae],w,ae);else w.texture.mipmaps.length>0?De(v.__webglFramebuffer[0],w,0):De(v.__webglFramebuffer,w,0);else if(G){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=i.createRenderbuffer(),mt(v.__webglDepthbuffer[ae],w,!1);else{let ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=v.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,_e)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),mt(v.__webglDepthbuffer,w,!1);else{let ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(w,v,G){let ae=n.get(w);v!==void 0&&Ge(ae.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ke(w)}function at(w){let v=w.texture,G=n.get(w),ae=n.get(v);w.addEventListener("dispose",$),F(w);let ne=w.textures,_e=w.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=v.version,a.memory.textures++),_e){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let ie=0;ie<v.mipmaps.length;ie++)G.__webglFramebuffer[K][ie]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Se)for(let K=0,ie=ne.length;K<ie;K++){let Me=n.get(ne[K]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&se(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<ne.length;K++){let ie=ne[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let Me=r.convert(ie.format,ie.colorSpace),Fe=r.convert(ie.type),P=S(ie.internalFormat,Me,Fe,ie.normalized,ie.colorSpace,w.isXRRenderTarget===!0),te=me(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,P,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(G.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),tt(i.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)Ge(G.__webglFramebuffer[K][ie],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ie);else Ge(G.__webglFramebuffer[K],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);C(v)?T(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let K=0,ie=ne.length;K<ie;K++){let Me=ne[K],Fe=n.get(Me),P=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Fe.__webglTexture),tt(P,Me),Ge(G.__webglFramebuffer,w,Me,i.COLOR_ATTACHMENT0+K,P,0),C(Me)&&T(P)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ae.__webglTexture),tt(K,v),v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)Ge(G.__webglFramebuffer[ie],w,v,i.COLOR_ATTACHMENT0,K,ie);else Ge(G.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,K,0);C(v)?T(K):v.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ke(w)}function N(w){let v=w.textures;for(let G=0,ae=v.length;G<ae;G++){let ne=v[G];if(C(ne)&&ne.mipmapsAutoUpdate===!0){let _e=E(w),Se=n.get(ne).__webglTexture;t.bindTexture(_e,Se),T(_e),t.unbindTexture()}}}let st=[];function He(w){if(w.samples>0){if(se(w)===!1){let v=w.textures,G=w.width,ae=w.height,ne=i.COLOR_BUFFER_BIT,_e=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(w),K=v.length>1;if(K)for(let Me=0;Me<v.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Me=0;Me<v.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let Fe=n.get(v[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,G,ae,0,0,G,ae,ne,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&st.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let Me=0;Me<v.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let Fe=n.get(v[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function me(w){return Math.min(s.maxSamples,w.samples)}function se(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function qe(w){let v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function Re(w,v){let G=w.colorSpace,ae=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==ci&&G!==Vt&&(dt.getTransfer(G)===xt?(ae!==Ln||ne!==hn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",G)),v}function Ie(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=X,this.getTextureUnits=fe,this.setTextureUnits=de,this.setTexture2D=ye,this.setTexture2DArray=Pe,this.setTexture3D=ee,this.setTextureCube=re,this.rebindTextures=ut,this.setupRenderTarget=at,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=se,this.dispose=q}function _0(i,e){function t(n,s=Vt){let r,a=dt.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kl)return i.BYTE;if(n===Vl)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Wl)return i.ALPHA;if(n===Xl)return i.RGB;if(n===Ln)return i.RGBA;if(n===Gn)return i.DEPTH_COMPONENT;if(n===Yn)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===xr)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ja||n===Ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===Qa||n===eo||n===to||n===no||n===vr||n===io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ja||n===Qa)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===to)return r.COMPRESSED_R11_EAC;if(n===no)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vr)return r.COMPRESSED_RG11_EAC;if(n===io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===xo||n===vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===so)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ao)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===co)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===po)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===go)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===yo||n===bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mo||n===So||n===_r||n===wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b0=`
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

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new or(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:y0,fragmentShader:b0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yc=class extends Hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,x=null,y=typeof XRWebGLBinding<"u",f=new _c,g={},A=t.getContextAttributes(),C=null,T=null,E=[],S=[],p=new Xe,b=null,F=null,R=new Kt;R.viewport=new ft;let D=new Kt;D.viewport=new ft;let $=[R,D],U=new za,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ye=E[Q];return ye===void 0&&(ye=new Ts,E[Q]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Q){let ye=E[Q];return ye===void 0&&(ye=new Ts,E[Q]=ye),ye.getGripSpace()},this.getHand=function(Q){let ye=E[Q];return ye===void 0&&(ye=new Ts,E[Q]=ye),ye.getHandSpace()};function z(Q){let ye=S.indexOf(Q.inputSource);if(ye===-1)return;let Pe=E[ye];Pe!==void 0&&(Pe.update(Q.inputSource,Q.frame,c||a),Pe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let Q=0;Q<E.length;Q++){let ye=S[Q];ye!==null&&(S[Q]=null,E[Q].disconnect(ye))}H=null,q=null,f.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(C),m=null,h=null,d=null,s=null,T=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),F!==null){let Q=F.camera;Q.fov=F.fov,Q.zoom=F.zoom,Q.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),A.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,ee=null,re=null;A.depth&&(re=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=A.stencil?Yn:Gn,ee=A.stencil?ts:Pn);let ve={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ve),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new cn(h.textureWidth,h.textureHeight,{format:Ln,type:hn,depthTexture:new ui(h.textureWidth,h.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pe={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new cn(m.framebufferWidth,m.framebufferHeight,{format:Ln,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(Q){for(let ye=0;ye<Q.removed.length;ye++){let Pe=Q.removed[ye],ee=S.indexOf(Pe);ee>=0&&(S[ee]=null,E[ee].disconnect(Pe))}for(let ye=0;ye<Q.added.length;ye++){let Pe=Q.added[ye],ee=S.indexOf(Pe);if(ee===-1){for(let ve=0;ve<E.length;ve++)if(ve>=S.length){S.push(Pe),ee=ve;break}else if(S[ve]===null){S[ve]=Pe,ee=ve;break}if(ee===-1)break}let re=E[ee];re&&re.connect(Pe)}}function O(Q,ye){ye===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ye.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ye=Q.near,Pe=Q.far;f.texture!==null&&(f.depthNear>0&&(ye=f.depthNear),f.depthFar>0&&(Pe=f.depthFar)),U.near=D.near=R.near=ye,U.far=D.far=R.far=Pe,(H!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,q=U.far),U.layers.mask=Q.layers.mask|6,R.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let ee=Q.parent,re=U.cameras;O(U,ee);for(let ve=0;ve<re.length;ve++)O(re[ve],ee);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),F===null&&Q.isPerspectiveCamera&&(F={camera:Q,fov:Q.fov,zoom:Q.zoom}),X(Q,U,ee)};function X(Q,ye,Pe){Pe===null?Q.matrix.copy(ye.matrixWorld):(Q.matrix.copy(Pe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ye.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ye.projectionMatrix),Q.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=xa*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(Q){return g[Q]};let fe=null;function de(Q,ye){if(u=ye.getViewerPose(c||a),x=ye,u!==null){let Pe=u.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let ee=!1;Pe.length!==U.cameras.length&&(U.cameras.length=0,ee=!0);for(let Oe=0;Oe<Pe.length;Oe++){let tt=Pe[Oe],pe=null;if(m!==null)pe=m.getViewport(tt);else{let ke=d.getViewSubImage(h,tt);pe=ke.viewport,Oe===0&&(e.setRenderTargetTextures(T,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(T))}let xe=$[Oe];xe===void 0&&(xe=new Kt,xe.layers.enable(Oe),xe.viewport=new ft,$[Oe]=xe),xe.matrix.fromArray(tt.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(tt.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(pe.x,pe.y,pe.width,pe.height),Oe===0&&(U.matrix.copy(xe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ee===!0&&U.cameras.push(xe)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Oe=d.getDepthInformation(Pe[0]);Oe&&Oe.isValid&&Oe.texture&&f.init(Oe,s.renderState)}if(re&&re.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Oe=0;Oe<Pe.length;Oe++){let tt=Pe[Oe].camera;if(tt){let pe=g[tt];pe||(pe=new or,g[tt]=pe);let xe=d.getCameraImage(tt);pe.sourceTexture=xe}}}}for(let Pe=0;Pe<E.length;Pe++){let ee=S[Pe],re=E[Pe];ee!==null&&re!==void 0&&re.update(ee,ye,c||a)}fe&&fe(Q,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),x=null}let Ve=new fh;Ve.setAnimationLoop(de),this.setAnimationLoop=function(Q){fe=Q},this.dispose=function(){}}},M0=new _t,Sh=new Je;Sh.set(-1,0,0,0,1,0,0,0,1);function S0(i,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,tc(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,A,C,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),d(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),h(f,g),g.isMeshPhysicalMaterial&&m(f,g,T)):g.isMeshMatcapMaterial?(r(f,g),x(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),y(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,A,C):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===jt&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===jt&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let A=e.get(g),C=A.envMap,T=A.envMapRotation;C&&(f.envMap.value=C,f.envMapRotation.value.setFromMatrix4(M0.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Sh),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,A,C){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*A,f.scale.value=C*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function h(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function m(f,g,A){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jt&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=A.texture,f.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,g){g.matcap&&(f.matcap.value=g.matcap)}function y(f,g){let A=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(A.matrixWorld),f.nearDistance.value=A.shadow.camera.near,f.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w0(i,e,t,n){let s={},r={};function a(A,C){let T=C.program;n.uniformBlockBinding(A,T,s[A.id])}function o(A,C){let T=s[A.id];T===void 0&&(x(A),T=l(A),s[A.id]=T,A.addEventListener("dispose",f));let E=C.program;n.updateUBOMapping(A,E);let S=e.render.frame;r[A.id]!==S&&(c(A),r[A.id]=S)}function l(A){let C=i.createBuffer(),T=A.__size,E=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(A){let C=s[A.id],T=A.uniforms,E=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let S=0,p=T.length;S<p;S++){let b=T[S];if(Array.isArray(b))for(let F=0,R=b.length;F<R;F++)u(b[F],S,F,E);else u(b,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(A,C,T,E){if(h(A,C,T,E)===!0){let S=A.__offset,p=A.value;if(Array.isArray(p)){let b=0;for(let F=0;F<p.length;F++){let R=p[F],D=y(R,!0);d(R,A.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,A.__data)}}function d(A,C,T){typeof A=="number"||typeof A=="boolean"?C[T]=A:A.isMatrix3?(C[T]=A.elements[0],C[T+1]=A.elements[1],C[T+2]=A.elements[2],C[T+3]=0,C[T+4]=A.elements[3],C[T+5]=A.elements[4],C[T+6]=A.elements[5],C[T+7]=0,C[T+8]=A.elements[6],C[T+9]=A.elements[7],C[T+10]=A.elements[8],C[T+11]=0):ArrayBuffer.isView(A)?C.set(A.subarray(0,C.length-T),T):A.toArray(C,T)}function h(A,C,T,E){let S=A.value,p=C+"_"+T;if(Array.isArray(S)){E[p]===void 0&&(E[p]=[]);let b=E[p],F=!1;for(let R=0;R<S.length;R++)m(S[R],b,R)===!0&&(F=!0);return F}return m(S,E,p)}function m(A,C,T){if(C[T]===void 0)return typeof A=="number"||typeof A=="boolean"?C[T]=A:ArrayBuffer.isView(A)?C[T]=A.slice():C[T]=A.clone(),!0;{let E=C[T];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return C[T]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(E.equals(A)===!1)return E.copy(A),!0}}return!1}function x(A){let C=A.uniforms,T=0,E=16;for(let p=0,b=C.length;p<b;p++){let F=Array.isArray(C[p])?C[p]:[C[p]];for(let R=0,D=F.length;R<D;R++){let $=F[R],U=Array.isArray($.value)?$.value:[$.value],H=Array.isArray(C[p])||Array.isArray($.value),q=T;for(let V=0,j=U.length;V<j;V++){let O=U[V],X=y(O,H),fe=T%E,de=fe%X.boundary,Ve=fe+de;T+=de,Ve!==0&&E-Ve<X.storage&&(T+=E-Ve),V===0&&(q=T),T+=X.storage}let z=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new z((T-q)/Float32Array.BYTES_PER_ELEMENT),$.__offset=q}}let S=T%E;return S>0&&(T+=E-S),A.__size=T,A.__cache={},this}function y(A,C){let T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=16,T.storage=48):A.isMatrix4?(T.boundary=16,T.storage=64):A.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(T.boundary=16,T.storage=A.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",A),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function f(A){let C=A.target;C.removeEventListener("dispose",f),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:g}}var A0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function T0(){return Zn===null&&(Zn=new Ma(A0,16,16,Ni,In),Zn.name="DFG_LUT",Zn.minFilter=zt,Zn.magFilter=zt,Zn.wrapS=kn,Zn.wrapT=kn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Io=class{constructor(e={}){let{canvas:t=Bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=hn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=m,f=new Set([$a,qa,Xa]),g=new Set([hn,Pn,Ns,ts,Ha,Wa]),A=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,p=[],b=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,$=null,U=null,H=null,q=null;this._outputColorSpace=ln;let z=0,V=0,j=null,O=-1,X=null,fe=new ft,de=new ft,Ve=null,Q=new it(0),ye=0,Pe=t.width,ee=t.height,re=1,ve=null,Ue=null,Oe=new ft(0,0,Pe,ee),tt=new ft(0,0,Pe,ee),pe=!1,xe=new Zi,ke=new Sa,Te=!1,$e=!1,Ge=new _t,mt=new k,De=new ft,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function at(){return j===null?re:1}let N=n;function st(_,L){return t.getContext(_,L)}let He,me,se,qe,Re,Ie,w,v,G,ae,ne,_e,Se,K,ie,Me,Fe,P,te,he,ue,we,Ee;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),N===null){let L="webgl2";if(N=st(L,_),N===null)throw st(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(_){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ye("WebGLRenderer: "+_.message),_}function We(){He=new Om(N),He.init(),ue=new _0(N,He),me=new Tm(N,He,e,ue),se=new x0(N,He),me.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),U=N.createFramebuffer(),H=N.createFramebuffer(),q=N.createFramebuffer(),qe=new km(N),Re=new i0,Ie=new v0(N,He,se,Re,me,ue,qe),w=new Fm(R),v=new Bd(N),we=new wm(N,v),G=new Bm(N,v,qe,we),ae=new Gm(N,G,v,we,qe),P=new Vm(N,me,Ie),ie=new Em(Re),ne=new n0(R,w,He,me,we,ie),_e=new S0(R,Re),Se=new r0,K=new h0(He),Fe=new Sm(R,w,se,ae,x,l),Me=new g0(R,ae,me),Ee=new w0(N,qe,me,se),te=new Am(N,He,qe),he=new zm(N,He,qe),qe.programs=ne.programs,R.capabilities=me,R.extensions=He,R.properties=Re,R.renderLists=Se,R.shadowMap=Me,R.state=se,R.info=qe}y!==hn&&(F=new Wm(y,t.width,t.height,o,s,r));let ce=new yc(R,N);this.xr=ce,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let _=He.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=He.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(_){_===void 0||_===re||(re=_,this.setSize(Pe,ee,!1))},this.getSize=function(_){return _.set(Pe,ee)},this.setSize=function(_,L,Z=!0){if(ce.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=_,ee=L,t.width=Math.floor(_*re),t.height=Math.floor(L*re),Z===!0&&(t.style.width=_+"px",t.style.height=L+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(Pe*re,ee*re).floor()},this.setDrawingBufferSize=function(_,L,Z){Pe=_,ee=L,re=Z,t.width=Math.floor(_*Z),t.height=Math.floor(L*Z),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(y===hn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(fe)},this.getViewport=function(_){return _.copy(Oe)},this.setViewport=function(_,L,Z,W){_.isVector4?Oe.set(_.x,_.y,_.z,_.w):Oe.set(_,L,Z,W),se.viewport(fe.copy(Oe).multiplyScalar(at()).round())},this.getScissor=function(_){return _.copy(tt)},this.setScissor=function(_,L,Z,W){_.isVector4?tt.set(_.x,_.y,_.z,_.w):tt.set(_,L,Z,W),se.scissor(de.copy(tt).multiplyScalar(at()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(_){se.setScissorTest(pe=_)},this.setOpaqueSort=function(_){ve=_},this.setTransparentSort=function(_){Ue=_},this.getClearColor=function(_){return _.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,Z=!0){let W=0;if(_){let Y=!1;if(j!==null){let be=j.texture.format;Y=f.has(be)}if(Y){let be=j.texture.type,M=g.has(be),I=Fe.getClearColor(),B=Fe.getClearAlpha(),J=I.r,oe=I.g,Ce=I.b;M?(A[0]=J,A[1]=oe,A[2]=Ce,A[3]=B,N.clearBufferuiv(N.COLOR,0,A)):(C[0]=J,C[1]=oe,C[2]=Ce,C[3]=B,N.clearBufferiv(N.COLOR,0,C))}else W|=N.COLOR_BUFFER_BIT}L&&(W|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),$=_},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),F!==null&&F.dispose(),Fe.dispose(),Se.dispose(),K.dispose(),Ie.dispose(),Re.dispose(),w.dispose(),ae.dispose(),G.dispose(),we.dispose(),Ee.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ws),ce.removeEventListener("sessionend",ni),Fn.stop()};function nt(_){_.preventDefault(),jl("WebGLRenderer: Context Lost."),D=!0}function ze(){jl("WebGLRenderer: Context Restored."),D=!1;let _=qe.autoReset,L=Me.enabled,Z=Me.autoUpdate,W=Me.needsUpdate,Y=Me.type;We(),qe.autoReset=_,Me.enabled=L,Me.autoUpdate=Z,Me.needsUpdate=W,Me.type=Y}function Ae(_){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Qe(_){let L=_.target;L.removeEventListener("dispose",Qe),pt(L)}function pt(_){Jt(_),Re.remove(_)}function Jt(_){let L=Re.get(_).programs;L!==void 0&&(L.forEach(function(Z){ne.releaseProgram(Z)}),(_.isShaderMaterial||_.isNodeMaterial)&&ne.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,Z,W,Y,be){L===null&&(L=Ke);let M=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,I=xi(_,L,Z,W,Y);se.setMaterial(W,M);let B=Z.index,J=1;if(W.wireframe===!0){if(B=G.getWireframeAttribute(Z),B===void 0)return;J=2}let oe=Z.drawRange,Ce=Z.attributes.position,le=oe.start*J,Ne=(oe.start+oe.count)*J;be!==null&&(le=Math.max(le,be.start*J),Ne=Math.min(Ne,(be.start+be.count)*J)),B!==null?(le=Math.max(le,0),Ne=Math.min(Ne,B.count)):Ce!=null&&(le=Math.max(le,0),Ne=Math.min(Ne,Ce.count));let je=Ne-le;if(je<0||je===1/0)return;we.setup(Y,W,I,Z,B);let Be,lt=te;if(B!==null&&(Be=v.get(B),lt=he,lt.setIndex(Be)),Y.isMesh)W.wireframe===!0?(se.setLineWidth(W.wireframeLinewidth*at()),lt.setMode(N.LINES)):lt.setMode(N.TRIANGLES);else if(Y.isLine){let et=W.linewidth;et===void 0&&(et=1),se.setLineWidth(et*at()),Y.isLineSegments?lt.setMode(N.LINES):Y.isLineLoop?lt.setMode(N.LINE_LOOP):lt.setMode(N.LINE_STRIP)}else Y.isPoints?lt.setMode(N.POINTS):Y.isSprite&&lt.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(He.get("WEBGL_multi_draw"))lt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let et=Y._multiDrawStarts,ge=Y._multiDrawCounts,gt=Y._multiDrawCount,ct=B?v.get(B).bytesPerElement:1,Qt=Re.get(W).currentProgram.getUniforms();for(let Rt=0;Rt<gt;Rt++)Qt.setValue(N,"_gl_DrawID",Rt),lt.render(et[Rt]/ct,ge[Rt])}else if(Y.isInstancedMesh)lt.renderInstances(le,je,Y.count);else if(Z.isInstancedBufferGeometry){let et=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ge=Math.min(Z.instanceCount,et);lt.renderInstances(le,je,ge)}else lt.render(le,je)};function ss(_,L,Z,W){$!==null&&_.isNodeMaterial&&$.setObject(W,_),Te===!0&&ie.setState(_,Z,!1),_.transparent===!0&&_.side===It&&_.forceSinglePass===!1?(_.side=jt,_.needsUpdate=!0,Vi(_,L,W),_.side=Ii,_.needsUpdate=!0,Vi(_,L,W),_.side=It):Vi(_,L,W)}this.compile=function(_,L,Z=null){Z===null&&(Z=_),$!==null&&$.renderStart(_,L,Z),S=K.get(Z),S.init(L),b.push(S),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(L.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),_!==Z&&_.traverseVisible(function(Y){Y.isLight&&Y.layers.test(L.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),$!==null&&$.updateLights(S.state.lightsArray),$e=this.localClippingEnabled,Te=ie.init(this.clippingPlanes,$e),Te===!0&&ie.setGlobalState(this.clippingPlanes,L),$!==null&&Me.render(S.state.shadowsArray,Z,L);let W=new Set;return _.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let be=Y.material;if(be)if(Array.isArray(be))for(let M=0;M<be.length;M++){let I=be[M];ss(I,Z,L,Y),W.add(I)}else ss(be,Z,L,Y),W.add(be)}),S=b.pop(),$!==null&&$.renderEnd(),W},this.compileAsync=function(_,L,Z=null){let W=this.compile(_,L,Z);return new Promise(Y=>{function be(){if(W.forEach(function(M){let B=Re.get(M).currentProgram;(B===void 0||B.isReady())&&W.delete(M)}),W.size===0){Y(_);return}setTimeout(be,10)}He.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Hs=null;function Xo(_){Hs&&Hs(_)}function Ws(){Fn.stop()}function ni(){Fn.start()}let Fn=new fh;Fn.setAnimationLoop(Xo),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(_){Hs=_,ce.setAnimationLoop(_),_===null?Fn.stop():Fn.start()},ce.addEventListener("sessionstart",Ws),ce.addEventListener("sessionend",ni),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;$!==null&&$.renderStart(_,L);let Z=ce.enabled===!0&&ce.isPresenting===!0,W=F!==null&&(j===null||Z)&&F.begin(R,j);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(L),L=ce.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,L,j),S=K.get(_,b.length),S.init(L),S.state.textureUnits=Ie.getTextureUnits(),b.push(S),Ge.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ke.setFromArrayCamera(L):xe.setFromProjectionMatrix(Ge,gn,L.reversedDepth),$e=this.localClippingEnabled,Te=ie.init(this.clippingPlanes,$e),E=Se.get(_,p.length),E.init(),p.push(E),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let M=R.xr.getDepthSensingMesh();M!==null&&pn(M,L,-1/0,R.sortObjects)}pn(_,L,0,R.sortObjects),E.finish(),$!==null&&$.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(ve,Ue),ut=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ut&&Fe.addToRenderList(E,_),this.info.autoReset===!0&&this.info.reset(),Te===!0&&ie.beginShadows();let Y=S.state.shadowsArray;if(Me.render(Y,_,L),Te===!0&&ie.endShadows(),(W&&F.hasRenderPass())===!1){let M=E.opaque,I=E.transmissive;if(S.setupLights(),L.isArrayCamera){let B=L.cameras;if(I.length>0)for(let J=0,oe=B.length;J<oe;J++){let Ce=B[J];zi(M,I,_,Ce)}ut&&Fe.render(_);for(let J=0,oe=B.length;J<oe;J++){let Ce=B[J];Bi(E,_,Ce,Ce.viewport)}}else I.length>0&&zi(M,I,_,L),ut&&Fe.render(_),Bi(E,_,L)}j!==null&&V===0&&(Ie.updateMultisampleRenderTarget(j),Ie.updateRenderTargetMipmap(j)),W&&F.end(R),_.isScene===!0&&_.onAfterRender(R,_,L),we.resetDefaultState(),O=-1,X=null,b.pop(),b.length>0?(S=b[b.length-1],Ie.setTextureUnits(S.state.textureUnits),Te===!0&&ie.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,$!==null&&$.renderEnd()};function pn(_,L,Z,W){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)Z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){let M=L.isArrayCamera?ke:xe;if(!_.frustumCulled||_.intersectsFrustum(M)){W&&De.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Ge);let I=ae.update(_),B=_.material;B.visible&&E.push(_,I,B,Z,De.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){let M=L.isArrayCamera?ke:xe;if(!_.frustumCulled||_.intersectsFrustum(M)){let I=ae.update(_),B=_.material;if(W&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),De.copy(_.boundingSphere.center)):(I.boundingSphere===null&&I.computeBoundingSphere(),De.copy(I.boundingSphere.center)),De.applyMatrix4(_.matrixWorld).applyMatrix4(Ge)),Array.isArray(B)){let J=I.groups;for(let oe=0,Ce=J.length;oe<Ce;oe++){let le=J[oe],Ne=B[le.materialIndex];Ne&&Ne.visible&&E.push(_,I,Ne,Z,De.z,le,L)}}else B.visible&&E.push(_,I,B,Z,De.z,null,L)}}}let be=_.children;for(let M=0,I=be.length;M<I;M++)pn(be[M],L,Z,W)}function Bi(_,L,Z,W){let{opaque:Y,transmissive:be,transparent:M}=_;S.setupLightsView(Z),Te===!0&&ie.setGlobalState(R.clippingPlanes,Z),W&&se.viewport(fe.copy(W)),Y.length>0&&ki(Y,L,Z),be.length>0&&ki(be,L,Z),M.length>0&&ki(M,L,Z),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function zi(_,L,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let le=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new cn(1,1,{generateMipmaps:!0,type:le?In:hn,minFilter:es,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let be=S.state.transmissionRenderTarget[W.id],M=W.viewport||fe;be.setSize(M.z*R.transmissionResolutionScale,M.w*R.transmissionResolutionScale);let I=R.getRenderTarget(),B=R.getActiveCubeFace(),J=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(Q),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),ut&&Fe.render(Z);let oe=R.toneMapping;R.toneMapping=$n;let Ce=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Te===!0&&ie.setGlobalState(R.clippingPlanes,W),ki(_,Z,W),Ie.updateMultisampleRenderTarget(be),Ie.updateRenderTargetMipmap(be),He.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Ne=0,je=L.length;Ne<je;Ne++){let Be=L[Ne],{object:lt,geometry:et,material:ge,group:gt}=Be;if(ge.side===It&&lt.layers.test(W.layers)){let ct=ge.side;ge.side=jt,ge.needsUpdate=!0,rs(lt,Z,W,et,ge,gt),ge.side=ct,ge.needsUpdate=!0,le=!0}}le===!0&&(Ie.updateMultisampleRenderTarget(be),Ie.updateRenderTargetMipmap(be))}R.setRenderTarget(I,B,J),R.setClearColor(Q,ye),Ce!==void 0&&(W.viewport=Ce),R.toneMapping=oe}function ki(_,L,Z){let W=L.isScene===!0?L.overrideMaterial:null;for(let Y=0,be=_.length;Y<be;Y++){let M=_[Y],{object:I,geometry:B,group:J}=M,oe=M.material;oe.allowOverride===!0&&W!==null&&(oe=W),I.layers.test(Z.layers)&&rs(I,L,Z,B,oe,J)}}function rs(_,L,Z,W,Y,be){$!==null&&Y.isNodeMaterial&&$.setObject(_,Y),_.onBeforeRender(R,L,Z,W,Y,be),_.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),Y.onBeforeRender(R,L,Z,W,_,be),Y.transparent===!0&&Y.side===It&&Y.forceSinglePass===!1?(Y.side=jt,Y.needsUpdate=!0,R.renderBufferDirect(Z,L,W,Y,_,be),Y.side=Ii,Y.needsUpdate=!0,R.renderBufferDirect(Z,L,W,Y,_,be),Y.side=It):R.renderBufferDirect(Z,L,W,Y,_,be),_.onAfterRender(R,L,Z,W,Y,be)}function as(_){let L=0;for(let Z of _)Z.texture!==null&&L++;return L}function Vi(_,L,Z){L.isScene!==!0&&(L=Ke);let W=Re.get(_),Y=S.state.lights,be=S.state.shadowsArray,M=Y.state.version,I=ne.getParameters(_,Y.state,be,L,Z,S.state.lightProbeGridArray),B=ne.getProgramCacheKey(I),J=W.programs;W.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,W.fog=L.fog;let oe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;W.envMap=w.get(_.envMap||W.environment,oe),W.envMapRotation=W.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,J===void 0&&(_.addEventListener("dispose",Qe),J=new Map,W.programs=J,W.programVariants=new Map);let Ce=J.get(B);if(Ce!==void 0){if(W.currentProgram===Ce&&W.lightsStateVersion===M)return os(_,I),Ce}else I.uniforms=ne.getUniforms(_),$!==null&&_.isNodeMaterial&&$.build(_,Z,I),_.onBeforeCompile(I,R),Ce=ne.acquireProgram(I,B),J.set(B,Ce),W.uniforms=I.uniforms;let le=W.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(le.clippingPlanes=ie.uniform),os(_,I),W.needsLights=Lr(_),W.lightsStateVersion=M,W.needsLights&&(le.ambientLightColor.value=Y.state.ambient,le.sunLights.value=Y.state.sun,le.sunLightShadows.value=Y.state.sunShadow,le.directionalLights.value=Y.state.directional,le.directionalLightShadows.value=Y.state.directionalShadow,le.spotLights.value=Y.state.spot,le.spotLightShadows.value=Y.state.spotShadow,le.rectAreaLights.value=Y.state.rectArea,le.ltc_1.value=Y.state.rectAreaLTC1,le.ltc_2.value=Y.state.rectAreaLTC2,le.pointLights.value=Y.state.point,le.pointLightShadows.value=Y.state.pointShadow,le.hemisphereLights.value=Y.state.hemi,le.sunShadowMatrix.value=Y.state.sunShadowMatrix,le.sunShadowCascade.value=Y.state.sunShadowCascade,le.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,le.spotLightMatrix.value=Y.state.spotLightMatrix,le.spotLightMap.value=Y.state.spotLightMap,le.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=as(S.state.lightProbeGridArray),W.currentProgram=Ce,W.uniformsList=null,Ce}function Xs(_,L,Z,W,Y){let be=Re.get(_),M=be.currentProgram.id+","+W+","+Y,I=be.programVariants.get(M);return I===void 0?(I=Vi(_,L,Z),be.programVariants.set(M,I)):(be.currentProgram=I,be.uniformsList=null,be.outputColorSpace=W,be.toneMapping=Y),I}function qs(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=Us.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function os(_,L){let Z=Re.get(_);Z.outputColorSpace=L.outputColorSpace,Z.batching=L.batching,Z.batchingColor=L.batchingColor,Z.instancing=L.instancing,Z.instancingColor=L.instancingColor,Z.instancingMorph=L.instancingMorph,Z.skinning=L.skinning,Z.morphTargets=L.morphTargets,Z.morphNormals=L.morphNormals,Z.morphColors=L.morphColors,Z.morphTargetsCount=L.morphTargetsCount,Z.numClippingPlanes=L.numClippingPlanes,Z.numIntersection=L.numClipIntersection,Z.vertexAlphas=L.vertexAlphas,Z.vertexTangents=L.vertexTangents,Z.toneMapping=L.toneMapping}function xi(_,L,Z,W,Y){L.isScene!==!0&&(L=Ke),Ie.resetTextureUnits();let be=L.fog,M=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?L.environment:null,I=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:dt.workingColorSpace,B=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,J=w.get(W.envMap||M,B),oe=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ce=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),le=!!Z.morphAttributes.position,Ne=!!Z.morphAttributes.normal,je=!!Z.morphAttributes.color,Be=$n;W.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Be=R.toneMapping);let lt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,et=lt!==void 0?lt.length:0,ge=Re.get(W),gt=S.state.lights;if(Te===!0&&($e===!0||_!==X)){let yt=_===X&&W.id===O;ie.setState(W,_,yt)}let ct=!1,Qt=!1;W.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==gt.state.version||Y.isBatchedMesh&&ge.batching===!1||!Y.isBatchedMesh&&ge.batching===!0||Y.isBatchedMesh&&ge.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ge.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ge.instancing===!1||!Y.isInstancedMesh&&ge.instancing===!0||Y.isSkinnedMesh&&ge.skinning===!1||!Y.isSkinnedMesh&&ge.skinning===!0||Y.isInstancedMesh&&ge.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ge.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ge.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ge.instancingMorph===!1&&Y.morphTexture!==null||ge.envMap!==J||W.fog===!0&&ge.fog!==be||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==ie.numPlanes||ge.numIntersection!==ie.numIntersection)||ge.vertexAlphas!==oe||ge.vertexTangents!==Ce||ge.morphTargets!==le||ge.morphNormals!==Ne||ge.morphColors!==je||ge.morphTargetsCount!==et||ge.numLightProbeGrids!==as(S.state.lightProbeGridArray)?ct=!0:(ge.outputColorSpace!==I||ge.toneMapping!==Be)&&(Qt=!0):(ct=!0,ge.__version=W.version);let Rt=ge.currentProgram;(ct===!0||Qt===!0)&&(Rt=Qt===!0?Xs(W,L,Y,I,Be):Vi(W,L,Y),$&&W.isNodeMaterial&&$.onUpdateProgram(W,Rt,ge));let _i=!1,rn=!1,bn=!1,rt=Rt.getUniforms(),St=ge.uniforms;if(se.useProgram(Rt.program)&&(_i=!0,rn=!0,bn=!0),W.id!==O&&(O=W.id,rn=!0),_i||X!==_){se.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),rt.setValue(N,"projectionMatrix",_.projectionMatrix),rt.setValue(N,"viewMatrix",_.matrixWorldInverse);let Nt=rt.map.cameraPosition;Nt!==void 0&&Nt.setValue(N,mt.setFromMatrixPosition(_.matrixWorld)),me.logarithmicDepthBuffer&&rt.setValue(N,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&rt.setValue(N,"isOrthographic",_.isOrthographicCamera===!0),X!==_&&(X=_,rn=!0,bn=!0)}if(ge.needsLights&&(gt.state.sunShadowMap.length>0&&rt.setValue(N,"sunShadowMap",gt.state.sunShadowMap,Ie),gt.state.directionalShadowMap.length>0&&rt.setValue(N,"directionalShadowMap",gt.state.directionalShadowMap,Ie),gt.state.spotShadowMap.length>0&&rt.setValue(N,"spotShadowMap",gt.state.spotShadowMap,Ie),gt.state.pointShadowMap.length>0&&rt.setValue(N,"pointShadowMap",gt.state.pointShadowMap,Ie)),Y.isSkinnedMesh){rt.setOptional(N,Y,"bindMatrix"),rt.setOptional(N,Y,"bindMatrixInverse");let yt=Y.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),rt.setValue(N,"boneTexture",yt.boneTexture,Ie))}Y.isBatchedMesh&&(rt.setOptional(N,Y,"batchingTexture"),rt.setValue(N,"batchingTexture",Y._matricesTexture,Ie),rt.setOptional(N,Y,"batchingIdTexture"),rt.setValue(N,"batchingIdTexture",Y._indirectTexture,Ie),rt.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&rt.setValue(N,"batchingColorTexture",Y._colorsTexture,Ie));let Mn=Z.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&P.update(Y,Z,Rt),(rn||ge.receiveShadow!==Y.receiveShadow)&&(ge.receiveShadow=Y.receiveShadow,rt.setValue(N,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&L.environment!==null&&(St.envMapIntensity.value=L.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=T0()),rn){if(rt.setValue(N,"toneMappingExposure",R.toneMappingExposure),ge.needsLights&&Ir(St,bn),be&&W.fog===!0&&_e.refreshFogUniforms(St,be),_e.refreshMaterialUniforms(St,W,re,ee,S.state.transmissionRenderTarget[_.id]),ge.needsLights&&ge.numLightProbeGrids>0){let yt=T,Nt=0;for(let On of S.state.lightProbeGridArray)On.texture!==null&&(yt.textures[Nt]=On.texture,yt.min[Nt]=On.boundingBox.min,yt.max[Nt]=On.boundingBox.max,yt.resolution[Nt]=On.resolution,yt.intensity[Nt]=On.intensity,Nt++);for(let On in yt)yt[On].length=Nt;St.probesSH.value=yt.textures,St.probesMin.value=yt.min,St.probesMax.value=yt.max,St.probesResolution.value=yt.resolution,St.probesIntensity.value=yt.intensity}Us.upload(N,qs(ge),St,Ie)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Us.upload(N,qs(ge),St,Ie),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&rt.setValue(N,"center",Y.center),rt.setValue(N,"modelViewMatrix",Y.modelViewMatrix),rt.setValue(N,"normalMatrix",Y.normalMatrix),rt.setValue(N,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let yt=W.uniformsGroups;for(let Nt=0,On=yt.length;Nt<On;Nt++){let Dc=yt[Nt];Ee.update(Dc,Rt),Ee.bind(Dc,Rt)}}return Rt}function Ir(_,L){_.ambientLightColor.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function Lr(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(_,L,Z){let W=Re.get(_);W.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Re.get(_.texture).__webglTexture=L,Re.get(_.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){let Z=Re.get(_);Z.__webglFramebuffer=L,Z.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,Z=0){j=_,z=L,V=Z;let W=null,Y=!1,be=!1;if(_){let I=Re.get(_);if(I.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(N.FRAMEBUFFER,I.__webglFramebuffer),fe.copy(_.viewport),de.copy(_.scissor),Ve=_.scissorTest,se.viewport(fe),se.scissor(de),se.setScissorTest(Ve),O=-1;return}else if(I.__webglFramebuffer===void 0)Ie.setupRenderTarget(_);else if(I.__hasExternalTextures)Ie.rebindTextures(_,Re.get(_.texture).__webglTexture,Re.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let oe=_.depthTexture;if(I.__boundDepthTexture!==oe){if(oe!==null&&Re.has(oe)&&(_.width!==oe.image.width||_.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(_)}}let B=_.texture;(B.isData3DTexture||B.isDataArrayTexture||B.isCompressedArrayTexture)&&(be=!0);let J=Re.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(J[L])?W=J[L][Z]:W=J[L],Y=!0):_.samples>0&&Ie.useMultisampledRTT(_)===!1?W=Re.get(_).__webglMultisampledFramebuffer:Array.isArray(J)?W=J[Z]:W=J,fe.copy(_.viewport),de.copy(_.scissor),Ve=_.scissorTest}else fe.copy(Oe).multiplyScalar(re).round(),de.copy(tt).multiplyScalar(re).round(),Ve=pe;if(Z!==0&&(W=U),se.bindFramebuffer(N.FRAMEBUFFER,W)&&se.drawBuffers(_,W),se.viewport(fe),se.scissor(de),se.setScissorTest(Ve),Y){let I=Re.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,I.__webglTexture,Z)}else if(be){let I=L;for(let B=0;B<_.textures.length;B++){let J=Re.get(_.textures[B]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+B,J.__webglTexture,Z,I)}}else if(_!==null&&Z!==0){let I=Re.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,I.__webglTexture,Z)}O=-1};function vi(_){let L=Re.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=me.textureFormatReadable(_.format),L.__typeReadable=me.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,Z,W,Y,be,M,I=0){if(!(_&&_.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&M!==void 0&&(B=B[M]),Array.isArray(B)&&(B=B[0]),B){let J=se.getBoundFramebuffer(N.READ_FRAMEBUFFER);se.bindFramebuffer(N.READ_FRAMEBUFFER,B);try{let oe=_.textures[I],Ce=oe.format,le=oe.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+I);let Ne=vi(oe);if(Ne.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-W&&Z>=0&&Z<=_.height-Y&&N.readPixels(L,Z,W,Y,ue.convert(Ce),ue.convert(le),be)}finally{se.bindFramebuffer(N.READ_FRAMEBUFFER,J)}}},this.readRenderTargetPixelsAsync=async function(_,L,Z,W,Y,be,M,I=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&M!==void 0&&(B=B[M]),Array.isArray(B)&&(B=B[0]),B)if(L>=0&&L<=_.width-W&&Z>=0&&Z<=_.height-Y){let J=se.getBoundFramebuffer(N.READ_FRAMEBUFFER);se.bindFramebuffer(N.READ_FRAMEBUFFER,B);let oe=_.textures[I],Ce=oe.format,le=oe.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+I);let Ne=vi(oe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.bufferData(N.PIXEL_PACK_BUFFER,be.byteLength,N.STREAM_READ),N.readPixels(L,Z,W,Y,ue.convert(Ce),ue.convert(le),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(N.READ_FRAMEBUFFER,J);let Be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ku(N,Be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,be),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(je),N.deleteSync(Be),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,Z=0){let W=Math.pow(2,-Z),Y=Math.floor(_.image.width*W),be=Math.floor(_.image.height*W),M=L!==null?L.x:0,I=L!==null?L.y:0;Ie.setTexture2D(_,0),se.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,M,I,Y,be),se.unbindTexture()},this.copyTextureToTexture=function(_,L,Z=null,W=null,Y=0,be=0){let M,I,B,J,oe,Ce,le,Ne,je,Be=_.isCompressedTexture?_.mipmaps[be]:_.image;if(Z!==null)M=Z.max.x-Z.min.x,I=Z.max.y-Z.min.y,B=Z.isBox3?Z.max.z-Z.min.z:1,J=Z.min.x,oe=Z.min.y,Ce=Z.isBox3?Z.min.z:0;else{let rt=Math.pow(2,-Y);M=Math.floor(_.width*rt),I=Math.floor(_.height*rt),_.isDataArrayTexture?B=Be.depth:_.isData3DTexture?B=Math.floor(Be.depth*rt):B=1,J=0,oe=0,Ce=0}W!==null?(le=W.x,Ne=W.y,je=W.z):(le=0,Ne=0,je=0);let lt=ue.convert(L.format),et=ue.convert(L.type),ge;L.isData3DTexture?(Ie.setTexture3D(L,0),ge=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ie.setTexture2DArray(L,0),ge=N.TEXTURE_2D_ARRAY):(Ie.setTexture2D(L,0),ge=N.TEXTURE_2D),se.activeTexture(N.TEXTURE0),se.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),se.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),se.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let gt=se.getParameter(N.UNPACK_ROW_LENGTH),ct=se.getParameter(N.UNPACK_IMAGE_HEIGHT),Qt=se.getParameter(N.UNPACK_SKIP_PIXELS),Rt=se.getParameter(N.UNPACK_SKIP_ROWS),_i=se.getParameter(N.UNPACK_SKIP_IMAGES);se.pixelStorei(N.UNPACK_ROW_LENGTH,Be.width),se.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Be.height),se.pixelStorei(N.UNPACK_SKIP_PIXELS,J),se.pixelStorei(N.UNPACK_SKIP_ROWS,oe),se.pixelStorei(N.UNPACK_SKIP_IMAGES,Ce);let rn=_.isDataArrayTexture||_.isData3DTexture,bn=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){let rt=Re.get(_),St=Re.get(L),Mn=Re.get(rt.__renderTarget),yt=Re.get(St.__renderTarget);se.bindFramebuffer(N.READ_FRAMEBUFFER,Mn.__webglFramebuffer),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Nt=0;Nt<B;Nt++)rn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(_).__webglTexture,Y,Ce+Nt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(L).__webglTexture,be,je+Nt)),N.blitFramebuffer(J,oe,J+M,oe+I,le,Ne,le+M,Ne+I,N.DEPTH_BUFFER_BIT,N.NEAREST);se.bindFramebuffer(N.READ_FRAMEBUFFER,null),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||_.isRenderTargetTexture||Re.has(_)){let rt=Re.get(_),St=Re.get(L);se.bindFramebuffer(N.READ_FRAMEBUFFER,H),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,q);for(let Mn=0;Mn<B;Mn++)rn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rt.__webglTexture,Y,Ce+Mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,rt.__webglTexture,Y),bn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.__webglTexture,be,je+Mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,St.__webglTexture,be),Y!==0?N.blitFramebuffer(J,oe,J+M,oe+I,le,Ne,le+M,Ne+I,N.COLOR_BUFFER_BIT,N.NEAREST):bn?N.copyTexSubImage3D(ge,be,le,Ne,je+Mn,J,oe,M,I):N.copyTexSubImage2D(ge,be,le,Ne,J,oe,M,I);se.bindFramebuffer(N.READ_FRAMEBUFFER,null),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else bn?_.isDataTexture||_.isData3DTexture?N.texSubImage3D(ge,be,le,Ne,je,M,I,B,lt,et,Be.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(ge,be,le,Ne,je,Be.width,Be.height,B,lt,Be.data):N.texSubImage3D(ge,be,le,Ne,je,M,I,B,lt,et,Be):_.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,be,le,Ne,M,I,lt,et,Be.data):_.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,be,le,Ne,Be.width,Be.height,lt,Be.data):N.texSubImage2D(N.TEXTURE_2D,be,le,Ne,M,I,lt,et,Be);se.pixelStorei(N.UNPACK_ROW_LENGTH,gt),se.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ct),se.pixelStorei(N.UNPACK_SKIP_PIXELS,Qt),se.pixelStorei(N.UNPACK_SKIP_ROWS,Rt),se.pixelStorei(N.UNPACK_SKIP_IMAGES,_i),be===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(ge),se.unbindTexture()},this.initRenderTarget=function(_){Re.get(_).__webglFramebuffer===void 0&&Ie.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ie.setTextureCube(_,0):_.isData3DTexture?Ie.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ie.setTexture2DArray(_,0):Ie.setTexture2D(_,0),se.unbindTexture()},this.resetState=function(){z=0,V=0,j=null,se.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var bc=`/* La Guarida 3D. Vive dentro de un Shadow DOM: nada de aqui toca el resto del sitio, ni al reves. */
:host{--ab:#07152B;--cr:#0D2341;--ac:#163354;--el:#36A9E8;--hi:#8CCCF4;--bo:#31577C;--bl:#fff;--s2:#D6E2F0;--s3:#A9BBD0;--am:#F0B23D;--sua:cubic-bezier(.22,.8,.24,1);all:initial;display:block}
*{box-sizing:border-box;margin:0}
#escena{position:absolute;inset:0;overflow:hidden;overflow:clip;background:var(--ab);isolation:isolate;font-family:Inter,system-ui,sans-serif;color:var(--s2);font-size:15px;line-height:1.5;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none}
h1,h2,h3{font-family:Poppins,Inter,sans-serif;color:var(--bl);font-weight:700;line-height:1.08;letter-spacing:-.015em;text-wrap:balance}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:2px solid var(--hi);outline-offset:3px}
svg.i{width:1.15em;height:1.15em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
#lz{position:absolute;inset:0;width:100%;height:100%;display:block}
#velo{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(7,21,43,.86),rgba(7,21,43,0) 26%,rgba(7,21,43,0) 62%,rgba(7,21,43,.84));transition:opacity .4s}#escena.dentro[data-vista=sala] #velo{opacity:.30}#escena.dentro[data-vista=herr] #velo{opacity:.62}
#agua{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .4s ease;background:radial-gradient(120% 90% at 55% 0%,#1b5583,#0c2c50 48%,#07182f)}#agua.ab{opacity:1}
#cargando{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;font-size:16px;pointer-events:none;opacity:0;transition:opacity .3s}.carga #cargando{opacity:1}.carga #ui,.carga #velo{opacity:0}#ui{transition:opacity .6s}#cargando i{width:160px;height:3px;border-radius:3px;background:linear-gradient(90deg,transparent,#8cccf4,transparent) 0 0/60% 100% no-repeat #163354;animation:carga 1.3s ease-in-out infinite alternate}@keyframes carga{from{background-position:-60% 0}to{background-position:160% 0}}
#ui{position:absolute;container-type:size;container-name:e}#ui>*{position:absolute}
/* cristal */
.cristal{background:linear-gradient(160deg,rgba(18,46,80,.88),rgba(12,33,62,.93) 45%,rgba(7,21,43,.95));border:1px solid var(--bo);border-radius:18px;box-shadow:0 24px 60px -20px rgba(2,8,20,.85),0 1px 0 rgba(140,204,244,.28) inset}
.bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 18px;border-radius:12px;font-weight:600;font-size:14.5px;color:var(--bl);border:1px solid var(--bo);background:rgba(20,52,90,.88);transition:background .2s,border-color .2s,transform .2s;white-space:nowrap}
.bt:hover{border-color:var(--hi);background:rgba(34,80,128,.92)}.bt:active{transform:scale(.98)}
.bt.p{background:var(--el);border-color:var(--el);color:#04101f}.bt.p:hover{background:var(--hi);border-color:var(--hi)}
.tx{padding:0;color:var(--hi);font-weight:600;font-size:14px;display:inline-flex;gap:6px;align-items:center;min-height:44px}.tx:hover{color:var(--bl)}
/* estados */
.es{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:600;color:var(--s3);white-space:nowrap}.es svg{width:15px;height:15px}
.es.disponible{color:var(--hi)}.es.visitada{color:var(--bl)}.es.pruebas{color:var(--am)}.es.fallida{color:#ff8fa8}
/* cabecera */
#cab{left:24px;right:28px;top:14px;display:flex;align-items:flex-start;justify-content:space-between;gap:12px;z-index:5;pointer-events:none}#cab>*{pointer-events:auto}
#cab h1{font-size:clamp(26px,3cqw,38px);font-weight:800}#cab p{color:var(--s2);font-size:15px;margin-top:6px;white-space:nowrap;text-shadow:0 1px 10px var(--ab)}
#escena:not([data-vista=mapa]) #cab .tit{display:none}#cab .vol{display:none}#escena:not([data-vista=mapa]) #cab .vol{display:inline-flex}
#nav,.sw{display:flex;padding:4px;border-radius:14px;gap:2px}#nav{margin-left:auto}
#nav button,.sw button{min-height:38px;padding:0 14px;border-radius:10px;font-weight:600;font-size:14px;color:var(--s3);display:flex;gap:8px;align-items:center;transition:background .2s,color .2s}#nav button:hover,.sw button:hover{color:var(--bl)}
#nav button[aria-current=true],.sw button[aria-pressed=true]{background:#1d4a78;color:var(--bl);box-shadow:0 0 0 1px rgba(140,204,244,.35) inset}
/* mapa */
#mapa{inset:0;transition:opacity .45s;z-index:2}#escena:not([data-vista=mapa]) #mapa{opacity:0;pointer-events:none;visibility:hidden;transition:opacity .35s,visibility 0s .35s}
.est{position:absolute;left:0;top:0;display:flex;align-items:center;gap:10px;padding:6px;text-align:left;will-change:transform}
.est .nu{width:20px;height:20px;border-radius:50%;flex:none;position:relative;background:var(--ab);border:2px solid var(--bo);transition:transform .35s var(--sua),background .35s,border-color .35s}
.est .nu:after{content:"";position:absolute;inset:4px;border-radius:50%;background:var(--bo);transition:.35s}
.est.on .nu{border-color:var(--hi)}.est.on .nu:after{background:var(--el)}.est.prox .nu{border-color:var(--el);border-style:dashed}.est.lab .nu{border-color:var(--hi)}.est.lab .nu:after{background:var(--el)}
.est.yo .nu:after{background:var(--bl);inset:3px}
.est[aria-pressed=true] .nu,.est:hover .nu{transform:scale(1.35);background:var(--ac)}.est[aria-pressed=true] .nu{box-shadow:0 0 0 6px rgba(54,169,232,.28)}
.est .ro{display:flex;flex-direction:column;padding:6px 12px 7px;border-radius:11px;background:rgba(7,21,43,.80);border:1px solid rgba(49,87,124,.75);transition:background .25s,border-color .25s;white-space:nowrap}
.est .ro b{font:600 14.5px/1.2 Poppins,Inter,sans-serif;color:var(--s3)}.est .ro span{font-size:12.5px;line-height:1.3;color:var(--s3)}
.est.on .ro b,.est.prox .ro b,.est.lab .ro b{color:var(--bl)}.est.on .ro span,.est.prox .ro span{color:var(--hi)}.est.lab .ro span{color:var(--am)}
.est:hover .ro,.est[aria-pressed=true] .ro{border-color:var(--hi);background:rgba(13,35,65,.96)}.est[aria-pressed=true]{z-index:3}
.est.ab{flex-direction:column}.est.ar{flex-direction:column-reverse}.est.iz{flex-direction:row-reverse}.est.ab .ro,.est.ar .ro{align-items:center}
/* muelle inferior */
#dock{left:24px;right:28px;bottom:22px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:16px;z-index:4;transition:opacity .4s,transform .5s var(--sua)}
#escena:not([data-vista=mapa]) #dock{opacity:0;transform:translateY(40px);pointer-events:none;visibility:hidden}
#dock>section{padding:16px 20px;display:flex;flex-direction:column;gap:8px;min-width:0}#dock h2{font-size:20px}#dock p{font-size:14px;color:var(--s2)}#dock p.op{color:var(--s3);font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fil{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.fil .bt{min-height:44px}.fr{font-size:14px;color:var(--s2)}.fr .tx{min-height:24px}
.bar{height:9px;border-radius:9px;background:rgba(3,10,22,.8);border:1px solid var(--bo);overflow:hidden}.bar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#1f7fbd,var(--hi));transition:width .25s linear}
.rgo{display:flex;align-items:center;gap:12px}.rgo :is(img,canvas){width:88px;height:48px;object-fit:contain;flex:none}.rgo small{display:block;font-size:13px;color:var(--s3)}.rgo b{color:var(--bl);font:700 17px/1.2 Poppins,sans-serif}
.num{font-variant-numeric:tabular-nums;color:var(--bl);font-weight:600}
/* sala del tiburon */
#sala{inset:0;display:grid;grid-template-columns:minmax(320px,38%) 1fr;padding:76px 28px 28px 24px;gap:12px;opacity:0;visibility:hidden;transition:opacity .4s,visibility 0s .4s;z-index:2}
#escena.dentro[data-vista=sala] #sala{opacity:1;visibility:visible;transition:opacity .6s .15s}
#sala:before{content:"";position:absolute;inset:-160px 39% -10px -320px;background:linear-gradient(90deg,rgba(7,21,43,.82) 38%,rgba(7,21,43,.62) 68%,rgba(7,21,43,0));pointer-events:none}
#sala .txt{align-self:center;display:flex;flex-direction:column;gap:14px;max-width:460px;position:relative;z-index:1}
#sala h2{font-size:clamp(36px,5.2cqw,64px);font-weight:800;text-shadow:0 4px 30px var(--ab)}#sala .lema{font-size:17px;color:var(--s2);max-width:40ch}#sala .amb{color:var(--s3);font-size:14.5px;max-width:44ch}
.dat{display:grid;grid-template-columns:auto 1fr;gap:7px 18px;font-size:14.5px;padding:14px 0;border-top:1px solid var(--bo);border-bottom:1px solid var(--bo)}.dat dt{color:var(--s3)}.dat dd{color:var(--bl);font-weight:500}
.foso{min-height:0;pointer-events:none}.acc{display:flex;gap:10px;flex-wrap:wrap}.acc:empty{display:none}
#prof{right:28px;bottom:22px;display:flex;align-items:center;gap:8px;z-index:4;padding:5px;border-radius:14px;transition:opacity .3s}#escena[data-vista=mapa] #prof{opacity:0;visibility:hidden}
#prof .bt{width:44px;padding:0}#prof .bt[disabled]{opacity:.35;pointer-events:none}#prof ol{display:flex;list-style:none;padding:0}#prof li button{width:26px;height:44px;display:grid;place-items:center;padding:0}#prof li button:before{content:"";width:9px;height:9px;border-radius:50%;background:#456f99;transition:.25s}#prof li.on button:before{background:var(--el)}#prof li button:hover:before,#prof li[aria-current=true] button:before{transform:scale(1.6);background:var(--bl);opacity:1}
/* pantallas: un muro curvo de monitores de cristal frente al ventanal */
#ars{inset:0;padding:72px 28px 84px 24px;display:flex;flex-direction:column;opacity:0;visibility:hidden;transition:opacity .35s,visibility 0s .35s;z-index:2}
#escena.dentro[data-vista=herr] #ars{opacity:1;visibility:visible;transition:opacity .4s .1s}
#ars header{text-align:center;text-shadow:0 2px 16px var(--ab);position:relative}#ars header:before{content:"";position:absolute;z-index:-1;left:50%;top:50%;width:min(100%,900px);height:230px;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(7,21,43,.80),rgba(7,21,43,.52) 55%,rgba(7,21,43,0));pointer-events:none}#ars header h2{font-size:clamp(26px,3.2cqw,40px);font-weight:800}#ars header p{color:var(--s2);margin-top:5px}
#ars ul{list-style:none;padding:0;margin:auto;width:100%;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:20px;justify-content:center;perspective:1500px}
#ars.n0 ul{display:none}.nada{margin:auto;display:grid;justify-items:center;gap:18px;max-width:44ch;padding:26px 28px;text-align:center;font-size:16px;line-height:1.5;color:var(--s2);border-radius:18px;background:rgba(7,21,43,.82);border:1px solid var(--bo)}#ars.n1 ul{max-width:460px}#ars.n2 ul{max-width:860px;gap:28px}#ars.n3 ul{max-width:1080px;gap:24px}#ars.muchas ul{gap:16px 14px}#ars ul{max-width:1280px}
.pan{position:relative;min-width:0;display:flex;flex-direction:column;cursor:pointer;border-radius:16px;transform:rotateY(var(--g)) translateZ(var(--z));transition:transform .5s var(--sua),opacity .3s;background:linear-gradient(180deg,#0a2140,#081a34 60%,#071630);box-shadow:0 0 0 1px rgba(112,184,236,.55),0 0 0 5px rgba(9,28,54,.72),0 0 0 6px rgba(112,184,236,.20),0 26px 50px -18px rgba(1,7,18,.9),0 0 60px -12px rgba(54,169,232,.50)}
.pan:before{content:"";position:absolute;left:8%;right:8%;bottom:-40px;height:34px;background:radial-gradient(closest-side,rgba(54,169,232,.42),transparent);pointer-events:none}
.pan:after{content:"";position:absolute;inset:0;border-radius:16px;background:linear-gradient(118deg,rgba(200,232,255,.13),rgba(200,232,255,.03) 26%,transparent 27%);pointer-events:none}
.pan:hover,.pan:focus-within{transform:rotateY(calc(var(--g)*.35)) translateZ(46px);box-shadow:0 0 0 1px var(--hi),0 0 0 5px rgba(14,44,82,.8),0 0 0 6px rgba(140,204,244,.45),0 34px 60px -18px rgba(1,7,18,.95),0 0 80px -8px rgba(54,169,232,.75);z-index:2}
.pan.zoom{opacity:0}
.vid{position:relative;aspect-ratio:16/9.6;border-radius:16px 16px 0 0;overflow:hidden;background:radial-gradient(120% 120% at 50% 0%,#103a66,#0a2342 60%,#081c38);flex:none}.vid canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.vid .es{position:absolute;left:9px;top:9px;padding:4px 10px 4px 8px;border-radius:99px;background:rgba(6,18,37,.84);font-size:12.5px;box-shadow:0 0 0 1px rgba(140,204,244,.22)}
.vid .ca{position:absolute;inset:0;margin:auto;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-size:21px;color:var(--bl);background:rgba(9,30,58,.86);box-shadow:0 0 0 1px rgba(140,204,244,.45)}
.inf{padding:14px 16px 8px;display:flex;flex-direction:column;gap:6px;flex:1;border-top:1px solid rgba(112,184,236,.28)}.inf h3{font-size:17px}.inf h3 small{font:600 13px Inter,sans-serif;color:var(--hi);margin-right:7px}
.inf p{font-size:13.5px;color:var(--s2);line-height:1.42;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.inf p:empty{display:none}.pie{margin-top:auto;display:flex;align-items:center;gap:16px;min-height:52px}.pie .bt{min-height:40px;padding:0 15px;font-size:14px}
/* apagada (bloqueada): la pantalla existe pero no da luz */
.pan.bloqueado{background:linear-gradient(180deg,#081a33,#071429);box-shadow:0 0 0 1px rgba(82,124,163,.45),0 0 0 5px rgba(8,22,44,.72),0 26px 50px -18px rgba(1,7,18,.9)}.pan.bloqueado:before{display:none}.bloqueado canvas,#ficha .vid canvas[data-e=bloqueado]{opacity:.34;filter:blur(3px) saturate(.5)}.pan.bloqueado .vid{background:#0a1c36}.pan.bloqueado h3{color:var(--s2)}.pan.bloqueado p{color:var(--s3)}
/* en pruebas: el ambar va SOLO en la etiqueta; marcos y luces, siempre del color del tema (Juan, 22-dic-2026: el marco dorado parecia otro tema) */
.pan.pruebas,.pan.fallida{box-shadow:0 0 0 1px rgba(112,184,236,.40),0 0 0 5px rgba(9,28,54,.72),0 0 0 6px rgba(112,184,236,.12),0 26px 50px -18px rgba(1,7,18,.9)}
.pan.pruebas:hover,.pan.fallida:hover{box-shadow:0 0 0 1px var(--hi),0 0 0 5px rgba(14,44,82,.8),0 34px 60px -18px rgba(1,7,18,.95),0 0 60px -12px rgba(54,169,232,.5)}
.muchas .inf{padding:10px 12px 4px;gap:4px}.muchas .inf h3{font-size:14.5px}.muchas .inf p{font-size:12.5px;-webkit-line-clamp:2}.muchas .pie{min-height:46px;gap:12px}.muchas .pie .bt{min-height:36px;padding:0 12px;font-size:13px}.muchas .tx{font-size:13px}.muchas .vid .es:not(.fallida){display:none}
/* mas de 2 filas (el Laboratorio con su historial): se desplaza entre los botones de arriba y los de abajo, sin cortar pantallas */
@container e (min-width:721px){#ars.mas{top:70px;bottom:82px;padding-top:6px;padding-bottom:20px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--bo) transparent;-webkit-mask:linear-gradient(transparent,#000 14px,#000 calc(100% - 18px),transparent);mask:linear-gradient(transparent,#000 14px,#000 calc(100% - 18px),transparent)}#ars.mas ul{margin:18px auto 8px}}
#ars.va .pan{animation:enciende .62s var(--sua) var(--d) both}
@keyframes enciende{0%{opacity:0;clip-path:inset(48% 6% 48% 6%);filter:brightness(1.6)}30%{opacity:1;clip-path:inset(48% -4% 48% -4%);filter:brightness(1.5)}70%{filter:brightness(1.12)}99%{clip-path:inset(-60px)}100%{opacity:1;clip-path:none;filter:none}}
/* paneles */
.panel{z-index:10;overflow:auto;overscroll-behavior:contain;visibility:hidden;display:flex;flex-direction:column;gap:14px;user-select:text;-webkit-user-select:text;scrollbar-width:thin;scrollbar-color:var(--bo) transparent}
#sombra{inset:-600px;z-index:9;background:rgba(4,12,26,.62);opacity:0;visibility:hidden;transition:.3s}#sombra.ab{opacity:1;visibility:visible}
.panel .x{position:sticky;top:0;align-self:flex-end;width:44px;min-height:44px;padding:0;margin-bottom:-58px;z-index:3;flex:none;background:rgba(9,30,58,.92)}.panel h2{font-size:28px}#reg h2,#con h2{padding-right:56px}
#reg,#con{right:14px;top:0;bottom:14px;width:min(460px,calc(100% - 28px));padding:24px;transform:translateX(108%);transition:transform .55s var(--sua),visibility 0s .55s}#reg.ab,#con.ab{transform:none;visibility:visible;transition:transform .55s var(--sua)}#reg{width:min(640px,calc(100% - 28px))}
#ficha{left:50%;top:50%;width:min(560px,calc(100% - 28px));max-height:calc(100% - 20px);gap:0;border-radius:20px;background:linear-gradient(180deg,#0b2546,#081a34 60%,#071630);box-shadow:0 0 0 1px rgba(140,204,244,.65),0 0 0 6px rgba(9,28,54,.8),0 40px 100px -20px #01060f,0 0 120px -20px rgba(54,169,232,.7);opacity:0;transform:translate(-50%,-50%) translate(var(--ox,0),var(--oy,40px)) scale(var(--os,.94));transition:transform .5s var(--sua),opacity .3s,visibility 0s .5s}#ficha.ab{opacity:1;visibility:visible;transform:translate(-50%,-50%);transition:transform .55s var(--sua),opacity .18s}
#ficha .x{position:absolute;right:12px;top:12px;margin:0}#ficha .vid{border-radius:20px 20px 0 0;aspect-ratio:16/9}#ficha .cue{padding:20px 24px 20px;display:flex;flex-direction:column;gap:12px;border-top:1px solid rgba(112,184,236,.28)}#ficha p{font-size:15.5px}#ficha .mu{font-size:12.5px;color:var(--s3)}
.avi{padding:13px 15px;border-radius:12px;background:rgba(7,21,43,.75);border:1px solid var(--bo);font-size:14.5px}.avi b{color:var(--bl)}#ficha .avi{font-size:14.5px}
#reg h3{font-size:17px;margin-top:10px}.lis{display:flex;flex-direction:column}.lis button{display:grid;grid-template-columns:92px minmax(0,1fr) auto;gap:14px;align-items:center;text-align:left;padding:8px 4px;border-bottom:1px solid rgba(49,87,124,.55)}.lis button:hover{background:rgba(54,169,232,.09)}.ptl{display:block;width:92px;height:55px;border-radius:8px;overflow:hidden;background:#0c2a4c;box-shadow:0 0 0 1px rgba(112,184,236,.35)}.ptl canvas{width:100%;height:100%;display:block}.lis b{display:block;color:var(--bl);font-weight:600}.lis small{font-size:13.5px;color:var(--s3)}.lis .der{text-align:right;display:flex;flex-direction:column;align-items:flex-end}
.esc{display:flex;flex-direction:column}.esc div{display:grid;grid-template-columns:78px 1fr auto;align-items:center;gap:12px;padding:6px 0;border-bottom:1px solid rgba(49,87,124,.5);font-size:14.5px}.esc :is(img,canvas){width:78px;height:42px;object-fit:contain;filter:brightness(.35)}.esc .on :is(img,canvas){filter:none}.esc .on b{color:var(--bl)}.esc .yo{color:var(--hi);font-weight:600;font-size:13px;margin-left:6px}.esc span{color:var(--s3);font-size:13.5px}
.pv{display:flex;flex-direction:column;gap:10px;border-style:dashed}.pv .ops{display:flex;flex-wrap:wrap;gap:8px}.opc{min-height:40px;padding:0 13px;border-radius:10px;border:1px solid var(--bo);font-size:13.5px;font-weight:600;color:var(--s2);background:rgba(20,52,90,.6)}.opc:hover{border-color:var(--hi)}.opc.on{background:var(--el);border-color:var(--el);color:#04101f}
#previa{z-index:6;left:146px;top:15px;transform:translate(0,-20px);opacity:0;visibility:hidden;transition:.3s var(--sua);display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:99px;font-size:13.5px;color:var(--s2);border-color:var(--hi);white-space:nowrap}#previa svg{color:var(--am)}#previa b{color:var(--bl)}#previa.ab{opacity:1;visibility:visible;transform:none}
#escena[data-vista=mapa] #previa{top:74px;left:auto;right:28px}
#anu{z-index:8;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none;opacity:0;transition:opacity .5s;width:min(94%,760px);padding:46px 20px;background:radial-gradient(closest-side,rgba(7,21,43,.92),rgba(7,21,43,.6) 60%,transparent)}#anu.ab{opacity:1}#anu h2{font-size:clamp(34px,6cqw,64px);font-weight:800}#anu p{font-size:17px;margin-top:8px}
#avi{z-index:12;left:50%;top:76px;transform:translate(-50%,-16px);padding:13px 18px;opacity:0;pointer-events:none;transition:.35s var(--sua);max-width:min(90%,520px);width:max-content;text-align:center;font-size:14.5px;color:var(--bl)}#avi.ab{opacity:1;transform:translate(-50%,0)}
.solo-m,#tab,#dock .bajo{display:none}
@container e (max-width:1000px) and (min-width:721px){#nav button svg{display:none}#cab p{font-size:13.5px}#dock p.op{display:none}#ars.n4 ul{gap:14px}.inf{padding:12px 13px 6px}.inf h3{font-size:15.5px}.pie{gap:10px}.pie .bt{padding:0 12px}#ars.muchas ul{gap:12px 10px}.muchas .inf p{display:none}}
@container e (max-height:700px) and (min-width:721px){#ficha .vid{aspect-ratio:16/6.4}#ficha .cue{padding:16px 22px;gap:9px}#ficha .dat{padding:8px 0}#sala .amb{display:none}#sala .txt{gap:10px}#sala h2{font-size:clamp(32px,4.4cqw,52px)}.dat{padding:10px 0;gap:5px 18px}#dock .op{display:none}.inf p{-webkit-line-clamp:2}#ars{padding-top:62px;padding-bottom:78px}#ars header p{font-size:14px;margin-top:2px}#ars header h2{font-size:26px}.muchas .inf p{display:none}#ars.muchas ul{gap:12px}.muchas .vid{aspect-ratio:16/8}}
@container e (max-height:560px) and (min-width:721px){#ars{overflow-y:auto}#sala .lema{display:none}}
@container e (max-width:720px){
 .solo-m{display:revert}.solo-e{display:none!important}
 #cab{left:14px;right:14px;top:8px;gap:8px}#cab h1{font-size:25px}#cab p{display:none}#cab .tit{padding-top:10px}#cab #nav{display:none}.sw{margin-left:auto;flex:none}.sw button{min-height:40px;padding:0 12px;font-size:13.5px}#cab .vol{padding:0 13px 0 9px;min-height:48px}#cab .sal{width:44px;padding:0;flex:none}#cab .tit{flex:1;min-width:0}#escena:not([data-vista=mapa]) #cab .sal{display:none}#escena:not([data-vista=mapa]) .sw{margin:0 auto 0 0}
 .est{gap:4px;padding:12px 6px}.est .nu{width:16px;height:16px}.est .nu:after{inset:3px}.est .ro{padding:3px 8px 4px;border-radius:9px}.est .ro b{font-size:12.5px}.est .ro span{display:none}.est[aria-pressed=true] .ro span{display:block;font-size:12px}
 #dock{left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));grid-template-columns:1fr;gap:8px}#dock>section{padding:10px 14px;gap:6px;border-radius:16px}#dock h2{font-size:17px}#dSel p{display:none}#dock .fil{flex-wrap:nowrap;gap:10px}#dock .fil>span{font-size:14px}#dock .rgo{gap:10px;min-width:0}#dock .rgo :is(img,canvas){width:60px;height:34px}#dock .rgo b{font-size:15.5px}#dock .bt{padding:0 14px;font-size:14px}
 #sala:before{inset:-140px 0 0 0;background:linear-gradient(0deg,rgba(7,21,43,.95) 30%,rgba(7,21,43,.78) 43%,rgba(7,21,43,0) 58%)}#sala{display:flex;flex-direction:column-reverse;padding:62px 16px calc(84px + env(safe-area-inset-bottom));gap:0}#sala .foso{flex:1;min-height:150px}#sala .txt{align-self:stretch;max-width:none;gap:8px}#sala h2{font-size:32px}#sala .lema{font-size:15px}#sala .amb{display:none}.dat{font-size:14px;padding:9px 0;gap:4px 14px}#sala .acc{flex-wrap:nowrap}#sala .acc .bt{flex:1;padding:0 10px}
 #prof{right:14px;top:8px;bottom:auto;padding:0;gap:6px;background:none;border:0;box-shadow:none}#prof ol{display:none}#prof .bt{width:46px;min-height:48px}
 #ars{top:60px;bottom:calc(66px + env(safe-area-inset-bottom));padding:12px 14px 14px;overflow-y:auto;overscroll-behavior:contain;-webkit-mask:linear-gradient(transparent,#000 14px);mask:linear-gradient(transparent,#000 14px)}#ars header h2{font-size:24px}#ars header p{font-size:14px;margin-top:3px}#ars ul{margin:16px auto 20px;gap:22px 16px!important;grid-template-columns:repeat(2,minmax(0,1fr));perspective:none}#ars.n1 ul,#ars.n2 ul{grid-template-columns:minmax(0,1fr)}#ars:not(.n2) .pan:first-child:nth-last-child(odd){grid-column:1/-1}
 .pan,.pan:hover,.pan:focus-within{transform:none}.pan:before{display:none}.inf{padding:11px 12px 4px}.inf h3{font-size:15px}.inf p{font-size:13px}.muchas .inf p{display:none}.pie{gap:12px;min-height:50px}.pie .bt{min-height:44px;padding:0 13px}.pie .bt svg{display:none}.vid .es{left:6px;top:6px;font-size:11.5px;padding:3px 8px 3px 6px}.vid .es svg{width:13px;height:13px}.vid .ca{width:44px;height:44px;font-size:18px}
 #reg,#con{left:0;right:0;top:auto;bottom:0;width:auto;max-height:90cqh;border-radius:24px 24px 0 0;border-bottom:0;padding:20px 18px calc(22px + env(safe-area-inset-bottom));transform:translateY(105%)}.lis button{grid-template-columns:70px minmax(0,1fr) auto;gap:10px}.ptl{width:70px;height:42px}#ficha .cue{padding:16px 18px 18px}#ficha h2{font-size:24px}
 #previa{font-size:13px;min-height:44px;padding:0 11px;gap:6px}#escena[data-vista=mapa] #previa{top:64px;right:14px;min-height:40px}#escena:not([data-vista=mapa]) #previa{top:10px;left:110px}#escena.probando:not([data-vista=mapa]) .sw{display:none}#previa b{max-width:74px;overflow:hidden;text-overflow:ellipsis;display:inline-block;vertical-align:bottom}#avi{top:66px}
 #tab{display:flex;left:0;right:0;bottom:0;z-index:6;border-radius:18px 18px 0 0;border-width:1px 0 0;padding:4px 8px calc(4px + env(safe-area-inset-bottom))}#tab button{flex:1;min-height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:12.5px;font-weight:600;color:var(--s3)}#tab button svg{width:21px;height:21px}#tab button[aria-current=true]{color:var(--hi)}
}
@container e (max-width:720px) and (max-height:620px){#dPro{display:none!important}#dock .bajo{display:inline-flex;margin-left:auto}#sala h2{font-size:27px}#sala .lema{font-size:14.5px}#sala .foso{min-height:110px}.dat{gap:3px 14px;padding:7px 0}}
/* temas claros: la misma ciudad con agua iluminada. Los colores se escriben igual que arriba (en azul oscuro) y tema.js los traduce */
.claro #velo{background:linear-gradient(180deg,rgba(7,21,43,.80),rgba(7,21,43,0) 24%,rgba(7,21,43,0) 74%,rgba(7,21,43,.42))}.claro[data-vista=herr] #velo{background:linear-gradient(180deg,rgba(7,21,43,.80),rgba(7,21,43,.34) 30%,rgba(7,21,43,0) 52%,rgba(7,21,43,0) 80%,rgba(7,21,43,.36))}
.claro #nav button[aria-current=true],.claro .sw button[aria-pressed=true]{background:var(--el);color:#04101f;box-shadow:none}.claro .est .ro{background:rgba(7,21,43,.92)}.claro #cab .tit{text-shadow:0 0 14px var(--ab),0 0 5px var(--ab)}.claro #cab p{color:var(--bl)}
.claro.movil #sala:before{background:linear-gradient(0deg,rgba(7,21,43,.95) 38%,rgba(7,21,43,.55) 45%,rgba(7,21,43,0) 54%)}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important;animation-duration:.01s!important;animation-delay:0s!important}}
`;var Mt=[{id:"gratis",gz:"gz-gratis",corto:"Gratis",nombre:"Entrada libre",animal:null,i:null,req:"Sin operar nada",rango:"",lema:"La primera compuerta est\xE1 abierta para todos.",ambiente:"Desde aqu\xED se ve toda la ciudad que falta por explorar."},{id:"cria",gz:"gz-tigre",corto:"Tigre",nombre:"Tibur\xF3n Tigre",animal:"cria",i:0,req:"Tu primera operaci\xF3n",rango:"Hasta $9.999 en el mes",lema:"Rayado y curioso: come casi de todo. As\xED empieza todo tibur\xF3n de la manada.",ambiente:"Aguas claras y tranquilas, cerca de la superficie."},{id:"explorador",gz:"gz-martillo",corto:"Martillo",nombre:"Tibur\xF3n Martillo",animal:"explorador",i:1,req:"$10.000 operados en el mes",rango:"$10.000 a $49.999",lema:"Su cabeza en forma de martillo le deja ver casi 360\xB0: ya detectas oportunidades.",ambiente:"Desde su sal\xF3n se alcanzan a ver los dos lados de la ciudad."},{id:"cazador",gz:"gz-mako",corto:"Mako",nombre:"Tibur\xF3n Mako",animal:"cazador",i:2,req:"$50.000 operados en el mes",rango:"$50.000 a $149.999",lema:"El tibur\xF3n m\xE1s r\xE1pido del oc\xE9ano: pasa de 0 a 70 km/h en segundos.",ambiente:"Aqu\xED la ciudad pasa m\xE1s r\xE1pido por el ventanal: nadie nada como \xE9l."},{id:"depredador",gz:"gz-toro",corto:"Toro",nombre:"Tibur\xF3n Toro",animal:"depredador",i:3,req:"$150.000 operados en el mes",rango:"$150.000 a $299.999",lema:"Macizo y agresivo: no le teme a nada, ni al agua dulce.",ambiente:"A mitad de camino hacia lo m\xE1s profundo de la ciudad."},{id:"gran_blanco",gz:"gz-gran-blanco",corto:"Gran Blanco",nombre:"Gran Tibur\xF3n Blanco",animal:"gran_blanco",i:4,req:"$300.000 operados en el mes",rango:"$300.000 a $399.999",lema:"El depredador m\xE1s famoso del oc\xE9ano. Pocos llegan hasta aqu\xED.",ambiente:"El sal\xF3n se queda en silencio cuando pasa por el ventanal."},{id:"ballena",gz:"gz-ballena",corto:"Ballena",nombre:"Tibur\xF3n Ballena",animal:"ballena",i:5,req:"$400.000 operados en el mes",rango:"$400.000 a $499.999",lema:"El pez m\xE1s grande que existe hoy: un gigante que se mueve con calma.",ambiente:"Aqu\xED todo va m\xE1s despacio, al ritmo de un gigante."},{id:"alfa",gz:"gz-megalodon",corto:"Megalod\xF3n",nombre:"Megalod\xF3n",animal:"alfa",i:6,req:"$500.000 operados en el mes",rango:"$500.000 o m\xE1s",lema:"El tibur\xF3n m\xE1s grande que ha existido. La cima de la manada.",ambiente:"Lo m\xE1s profundo de la ciudad. Aqu\xED no llega casi nadie."},{id:"lab",gz:"gz-laboratorio",corto:"Laboratorio",nombre:"Laboratorio Submarino",animal:"cazador",i:null,req:"En pruebas",rango:"Fuera de la ruta de rangos",lema:"Cada herramienta se prueba aqu\xED antes de pasar a su tibur\xF3n.",ambiente:"Lo que ves nadando es un modelo que todav\xEDa se est\xE1 escaneando."}],tn=[0,1e4,5e4,15e4,3e5,4e5,5e5],C0=()=>document.querySelector('.tool-section[data-category="rangos"]'),wh=(i,e)=>{let t=i.querySelector(e);return t?t.textContent.trim().replace(/\s+/g," "):""};function Mc(){let i=C0(),e=[];if(!i)return e;let t=[...i.querySelectorAll(".guarida-vista .guarida-tool[data-tool]")],n=r=>r.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),s=(r,a,o)=>{let l=wh(r,"h3"),c=[...r.children].filter(u=>u.tagName==="P").map(u=>u.textContent.trim().replace(/\s+/g," ")).join(" ");return/^Indicador XX/i.test(c)&&(c=""),{id:a+":"+n(l).replace(/[^a-z0-9]+/g,"-"),s:a,nombre:l,num:wh(r,".tool-card-num"),desc:c,real:o,abre:r}};for(let r of Mt){if(r.id==="lab")continue;let a=document.getElementById(r.gz);if(a)for(let o of a.querySelectorAll(".guarida-lista"))e.push(s(o,r.id,"lista"))}for(let r of t)e.push(s(r,"lab",r.classList.contains("guarida-nofunciono")?"fallida":r.classList.contains("guarida-lista")?"lista":"pruebas"));return e}var Bt=(i,e,t,n,s,r,a,o)=>({x:i,y:e,rx:t,ry:n,cx:s,cy:r,z:a,lado:o}),No={ancho:{gratis:Bt(.097,.695,.075,.07,.22,.46,1.75,"ab"),cria:Bt(.243,.625,.065,.085,.27,.6,2.7,"ab"),explorador:Bt(.176,.405,.04,.24,.2,.47,2.5,"ar"),cazador:Bt(.346,.47,.03,.2,.36,.5,2.7,"ar"),depredador:Bt(.482,.42,.035,.26,.49,.5,2.7,"ar"),gran_blanco:Bt(.548,.665,.09,.13,.55,.66,2.6,"ab"),ballena:Bt(.925,.375,.1,.3,.86,.42,2,"iz"),alfa:Bt(.571,.24,.045,.32,.572,.36,2.3,"de"),lab:Bt(.81,.835,.15,.12,.8,.78,2.1,"ar")},alto:{gratis:Bt(.17,.835,.22,.06,.3,.74,1.5,"de"),cria:Bt(.33,.675,.24,.1,.33,.66,1.7,"de"),explorador:Bt(.905,.6,.09,.12,.8,.56,1.9,"iz"),cazador:Bt(.145,.5,.07,.2,.22,.48,1.9,"de"),depredador:Bt(.73,.455,.07,.24,.7,.46,1.9,"iz"),gran_blanco:Bt(.32,.375,.05,.14,.34,.38,2,"iz"),ballena:Bt(.61,.425,.09,.06,.64,.4,2.1,"ar"),alfa:Bt(.4,.245,.07,.25,.4,.32,1.7,"de"),lab:Bt(.84,.81,.2,.08,.74,.76,1.8,"ab")}};var is=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ah=(i,e,t)=>{let n=is((t-i)/(e-i));return n*n*(3-2*n)},zs=i=>(i/=255)<=.04045?i/12.92:((i+.055)/1.055)**2.4,R0=i=>255*is(i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055);function Uo(i,e,t){i=zs(i),e=zs(e),t=zs(t);let n=Math.cbrt(.4122214708*i+.5363325363*e+.0514459929*t),s=Math.cbrt(.2119034982*i+.6806995451*e+.1073969566*t),r=Math.cbrt(.0883024619*i+.2817188376*e+.6299787005*t),a=1.9779984951*n-2.428592205*s+.4505937099*r,o=.0259040371*n+.7827717662*s-.808675766*r;return[.2104542553*n+.793617785*s-.0040720468*r,Math.hypot(a,o),Math.atan2(o,a)]}function nn(i,e,t){for(let n=0;;n++){let s=e*Math.cos(t),r=e*Math.sin(t),a=(i+.3963377774*s+.2158037573*r)**3,o=(i-.1055613458*s-.0638541728*r)**3,l=(i-.0894841775*s-1.291485548*r)**3,c=[4.0767416621*a-3.3077115913*o+.2309699292*l,-1.2684380046*a+2.6097574011*o-.3413193965*l,-.0041960863*a-.7034186147*o+1.707614701*l];if(n>14||c.every(u=>u>-.002&&u<1.002))return c.map(R0);e*=.9}}var wc=i=>(i=i.trim(),/^#[0-9a-f]{3}$/i.test(i)&&(i="#"+[...i.slice(1)].map(e=>e+e).join("")),/^#[0-9a-f]{6}$/i.test(i)?[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)):null),ks=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),P0=i=>.2126*zs(i[0])+.7152*zs(i[1])+.0722*zs(i[2]),Ar={oscuro:[.24,.3],claro:[.05,0],agua:[160,198,230],toque:.26},Fo=null,Tt=null,Th="",Tr=new Map,Oo=()=>!!Tt&&Tt.claro,wr=(i,e,t)=>({value:new k(i,e,t)}),Kn={tFon:wr(0,0,0),tAce:wr(0,0,0),tFil:wr(0,0,0),tRay:wr(0,0,0),tCfg:wr(0,0,0),tUmb:{value:new Xe(.16,.62)},tPel:{value:new Xe}},Eh=[],Bo=new it(464171);function Ac(){let i=getComputedStyle(document.documentElement),e=d=>wc(i.getPropertyValue(d))||null,t=e("--bg"),n=e("--accent"),s=document.documentElement.dataset.tono==="claro",r=!t||!n||i.getPropertyValue("--accent").trim().toLowerCase()==="#5b8def"?"":[t,n,s,i.getPropertyValue("--tema-a")].join();if(r===Th)return!1;if(Th=r,Tr=new Map,Tt=null,r){let d=Uo(...n),h=Uo(...ks(e("--card")||t,e("--tema-a")||t,s?.7:.5));s&&h[1]<.03&&(h[2]=d[2]);let m=Uo(...e("--white")||[255,255,255]);Tt={claro:s,A:d,S:h,W:m,kA:d[1]/.135,kS:h[1]/.075,oscuro:P0(n)>.22}}let a=d=>{let h=Math.max(.02,.3*d[0]+.55*d[1]+.15*d[2]);return d.map(m=>m/h-1)},o=(d,h)=>d.value.set(...h);if(Tt){let{A:d,S:h}=Tt,m=d[1]<.02,x=nn(s?.55:.34,s?Math.max(.06,d[1]*.8):Math.max(h[1]*.92,m?0:.04),s?d[2]:h[2]).map(g=>g/255),y=!m&&!s&&Math.cos(d[2]-h[2])<.5,f=nn(.74,m?0:y?.095:Math.max(.09,d[1]),d[2]).map(g=>g/255);y?Kn.tUmb.value.set(.4,1.05):Kn.tUmb.value.set(.16,.62),o(Kn.tFon,a(x)),o(Kn.tAce,a(f)),o(Kn.tRay,nn(s?.5:.8,d[1],d[2]).map(g=>g/255)),Kn.tCfg.value.set(1,s?1:0,m?.35:.8),Fo=s?ks(Ar.agua,nn(.8,is(d[1]*.8,.05,.11),d[2]),Ar.toque):ks(t,e("--tema-a")||t,.12),o(Kn.tFil,Fo.map(g=>g/255)),Kn.tPel.value.set(...s?Ar.claro:Ar.oscuro)}else Kn.tCfg.value.set(0,0,1);let[l,c,u]=Ch(7,21,43);Bo.setRGB(l/255,c/255,u/255,ci);for(let d of Eh)d.blendDst=s&&Tt?Ds:vn;return!0}var Ch=(i,e,t)=>{if(!Tt)return[i,e,t];let[n,s]=Ar.oscuro;return Tt.claro?[i,e,t].map((r,a)=>r+Fo[a]*(1-r/255)):ks(ks([i,e,t],Rh(i,e,t),n),Fo,s)};function Rh(i,e,t){if(!Tt)return[i,e,t,1];let[n,s,r]=Uo(i,e,t),a=(r*180/Math.PI+360)%360,o=s>.012&&a>205&&a<290,{A:l,S:c,W:u}=Tt;if(i===4&&e===16&&t===31)return Tt.oscuro?[i,e,t,1]:[255,255,255,1];if(n<.165)return Tt.claro?[...nn(.32,Math.min(.05,l[1]*.4),l[2]),.3]:[...nn(n,s*Math.min(1,Tt.kS),c[2]),1];if(i===200&&e===232)return Tt.claro?[255,255,255,3]:[...nn(n,s*Math.min(1,Tt.kA),l[2]),1];if(!Tt.claro){if(!o)return[i,e,t,1];let d=Ah(.44,.6,n)*Ah(.045,.085,s),h=[is(l[0]+(n-.7)*.75,0,.97),s*Tt.kA,l[2]],m=n>.6?[n,s*Math.min(1,Tt.kA),l[2]]:[n,s*is(Tt.kS,0,1.25),c[2]];return[...ks(nn(...m),nn(...h),d),1]}if(!o&&s>.03)return[...nn(Math.min(n*.74,a>55&&a<115?.5:.56),s,r),1];if(n<.5){let d=.988-Math.max(0,n-.2)*.66;return[...nn(d,Math.min(s*.62,.062)*is(Tt.kA,.5,1),l[2]),1]}return s>.058?[...n>.76?nn(Math.min(l[0]-.12,.5),Math.max(l[1],.07),l[2]):nn(is(l[0]+(n-.7)*.4,.3,.9),l[1],l[2]),1]:[...nn(u[0]+(1-n)*1.15,Math.max(u[1],s*.5),l[2]),1]}function Sc(i){if(!Tt)return i;let e=Tr.get(i);if(e)return e;let t=wc(i),n=t?[...t,1]:(i.match(/rgba?\(([^)]*)\)/)||[])[1]?.split(",").map(Number);if(!n||n.length<3||n.some(isNaN))return i;let s=Rh(n[0],n[1],n[2]),r=n[3]??1;return e=`rgba(${s.slice(0,3).map(a=>Math.round(a)).join(",")},${+Math.min(1,r*s[3]).toFixed(3)})`,Tr.size>900&&Tr.clear(),Tr.set(i,e),e}var I0=i=>i.replace(/#[0-9a-f]{6}/gi,e=>`rgb(${Ch(...wc(e)).map(Math.round)})`),Tc=i=>Tt?i.replace(/#agua\{[^}]*\}|#[0-9a-f]{6}\b|#fff\b|rgba?\([\d., ]+\)/gi,e=>e.startsWith("#agua")?I0(e):Sc(e)):i;function Ph(i){let e=i.getContext("2d");if(e._tema)return e;e._tema=1;let t=Object.getPrototypeOf(e);for(let n of["fillStyle","strokeStyle","shadowColor"]){let s=Object.getOwnPropertyDescriptor(t,n);Object.defineProperty(e,n,{get(){return s.get.call(e)},set(r){s.set.call(e,typeof r=="string"?Sc(r):r)}})}for(let n of["createLinearGradient","createRadialGradient"])e[n]=(...s)=>{let r=t[n].apply(e,s),a=r.addColorStop;return r.addColorStop=(o,l)=>a.call(r,o,Sc(l)),r};return e}var L0=`uniform vec3 tFon, tAce, tFil, tRay, tCfg; uniform vec2 tUmb, tPel;
vec3 temaC(vec3 c, float an){ float Y = dot(c, vec3(.3, .55, .15)); vec3 o = c - Y, b = vec3(-.495, .044, .776); float k = max(0., dot(o, b) / .849); vec3 d = mix(mix(tFon, tAce, smoothstep(tUmb.x, tUmb.y, Y)), tFon * .55, an); return max(vec3(0.), Y + (o - k * b) * tCfg.z + k * d); }`;function Gt({bruma:i=1,animal:e=i<1,linea:t=!1,...n}){let s=n.blending===Li,r=new xn(n);Object.assign(r.uniforms,Kn);let a=s?`if(tCfg.y > .5){ float a = clamp(max(q.r, max(q.g, q.b)), 0., 1.)${t?"; q = vec4(tRay * a, a)":" * .55; q = vec4(vec3(a), a)"}; } else q.rgb = ${t?"temaC(q.rgb, 0.)":"mix(q.rgb, temaC(q.rgb, 0.), tPel.x)"};`:`q.rgb = mix(q.rgb, temaC(q.rgb, ${e?"1.":"0."}), tPel.x); if(tCfg.y > .5) q.rgb += tFil * ${i.toFixed(2)} * (q.a - q.rgb); else q.rgb = mix(q.rgb, tFil * q.a, tPel.y * ${i.toFixed(2)});`;return r.fragmentShader=r.fragmentShader.replace(/void main\(\)\s*\{/,`${L0}
void main0(){`)+`
void main(){ main0(); if(tCfg.x > .5){ vec4 q = gl_FragColor; ${a} gl_FragColor = q; } }`,s&&(Eh.push(r),Oo()&&(r.blendDst=Ds)),r}var _n=32,jn=`float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }`,D0="float cau(vec2 p, float t){ mat2 m = mat2(.80, .60, -.60, .80); vec2 q = p; float c = 0., a = 1.; for(int i = 0; i < 3; i++){ q = m * q * 1.35 + vec2(1.7, 9.2); vec2 w = q + vec2(ns(q * .9 + t * .35), ns(q * .9 + 7.7 - t * .30)) * 1.6; float r = abs(ns(w + t * .12) - .5) * 2.; c += a * pow(1. - r, 5.); a *= .55; } return c / 1.85; }",Lh=`attribute float aleta; uniform vec4 E[${_n+1}]; uniform vec2 V[${_n+1}]; uniform vec3 eA, eU, eL; uniform float L, flex, t; uniform vec2 cola;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
void col(float s, out vec2 p, out vec2 c, out vec2 vel){ float k = clamp((s / L + .5) * ${_n}., 0., ${_n}. - .001), f = fract(k); int i = int(k); vec4 a = E[i], b = E[i + 1]; float h = L / ${_n}.; float f2 = f * f, f3 = f2 * f;
  p = a.xy * (2.*f3 - 3.*f2 + 1.) + a.zw * h * (f3 - 2.*f2 + f) + b.xy * (3.*f2 - 2.*f3) + b.zw * h * (f3 - f2); c = normalize(mix(a.zw, b.zw, f)); vel = mix(V[i], V[i + 1], f); }
vec3 doblar(vec3 r, float w, out vec2 c){ float s = dot(r, eA), l = dot(r, eL), u = dot(r, eU); vec2 p, vel; col(s, p, c, vel); float sb = .5 - s / L; l = mix(l, (l - cola.y) * (1. + cola.x * abs(c.y + vel.x * .6)) + cola.y, smoothstep(.82, .90, sb) * step(.001, cola.x)); w *= smoothstep(.10, .24, sb);
  float ret = w * w * flex; float ll = l - vel.x * ret + sin(t * .55 + s * 3.) * .010 * w * (1. - smoothstep(.75, .9, sb)); u += sin(t * .43 + 1.) * .007 * w * (1. - smoothstep(.75, .9, sb));
  return eA * (p.x - c.y * ll) + eL * (p.y + c.x * ll) + eU * u; }
void main(){ vu = uv; vec2 c; vec3 r = position, p = doblar(r, aleta, c), n0 = normal; vs = .5 - dot(r, eA) / L;
  float na = dot(n0, eA), nl = dot(n0, eL), nu = dot(n0, eU); vec3 n = eA * (c.x * na - c.y * nl) + eL * (c.y * na + c.x * nl) + eU * nu;
  vN0 = n0; vN = normalize(mat3(modelMatrix) * n); vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; vP = r; vec4 mv = viewMatrix * W; gl_Position = projectionMatrix * mv; }`,N0=Lh.replace("void main(){ vu = uv; vec2 c; vec3 r = position, p = doblar(r, aleta, c), n0 = normal;",`uniform vec3 raiz; uniform vec4 remo;
void main(){ vu = uv; vec2 c; vec3 r = position, n0 = normal, v = r - raiz; vec3 p0 = doblar(raiz, 0., c); float d = aleta, fi = remo.y - 1.15 * d, an = remo.z + remo.x * (.45 + .55 * d) * sin(fi), gi = remo.w * cos(fi) * (.4 + .6 * d);
  v = vec3(v.x * cos(an) - v.y * sin(an), v.x * sin(an) + v.y * cos(an), v.z + d * .05 * abs(an)); n0 = normalize(vec3(n0.x, n0.y * cos(gi) + n0.z * sin(gi), n0.z * cos(gi) - n0.y * sin(gi)));
  float a = dot(v, eA), l = dot(v, eL); vec3 p = p0 + eA * (c.x * a - c.y * l) + eL * (c.y * a + c.x * l) + eU * dot(v, eU);`),Ih=`precision highp float; uniform sampler2D tex; uniform float t, luzT, ver, velo, brillo, cauE, marcas, gama, sat, esp, escan; uniform vec3 agua, luzC, eA; uniform vec2 niebla; uniform vec3 tono, salon;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
${jn}
${D0}
float dif(vec3 n){ return .34 + .52 * smoothstep(-.55, 1., n.y) + .30 * max(0., dot(n, normalize(vec3(.35, .55, .75)))); }
void main(){ vec4 c = texture2D(tex, vu); if(c.a < .03) discard; vec3 k = c.rgb; float lum = dot(k, vec3(.3, .55, .15));
  float neon = smoothstep(.10, .30, k.g - k.r) * smoothstep(.25, .55, k.g) * marcas; float oro = smoothstep(.12, .3, k.r - k.b) * smoothstep(.35, .6, k.r) * marcas;
  k.r = mix(k.r, min(k.r, k.g * .93 + .012), .85 * marcas); k.b = mix(k.b, min(k.b, k.g * 1.42 + .03), .8 * marcas); k = pow(k, vec3(gama)); k = mix(vec3(dot(k, vec3(.3, .55, .15))), k, sat); vec3 N = normalize(vN); if((gl_FrontFacing ? 1. : -1.) * esp < 0.) N = -N;
  float re = clamp(dif(N) / dif(normalize(vN0)), .35, 1.9); vec3 col = k * tono * re * brillo;
  float up = smoothstep(-.15, .85, N.y); float ca = cau(vec2(vW.x * 3.1 + vW.z * .8, vW.z * 3.1 - vW.y * 1.2), t); col += (k * 2.4 + .02) * luzC * ca * up * cauE; col *= 1. - .10 * (1. - up);
  col += luzC * (.018 + lum * .16) * pow(1. - abs(N.z), 3.) * smoothstep(-.1, .8, N.y);
  if(salon.x > 0.){ float fo = .5 + .5 * cos(6.2832 * (vW.x + salon.y) / salon.z); vec3 ca2 = (k * 1.5 + .04) * vec3(1., .66, .38) * salon.x * (.32 + .80 * fo * fo) * smoothstep(-.1, .95, N.y); col += ca2 * max(vec3(0.), .92 - col); } // luz calida del salon: focos del techo que le van pasando por el lomo
  float pulso = .62 + .38 * sin(vs * 9. - t * 1.5) ; col = mix(col, vec3(.16, .80, .82) * (.55 + .75 * pulso) * (.35 + c.g), neon * .75); col = mix(col, vec3(1., .74, .30) * (.7 + .3 * pulso), oro * .7);
  float f = 1. - exp(-max(0., cameraPosition.z - vW.z - niebla.x) * niebla.y); col = mix(col, agua, clamp(f + velo, 0., 1.)); col = mix(agua * .13 + col * .10, col, luzT); // cerrado: silueta a contraluz
  if(escan > .5){ float b = mod(t * .16, 1.5) - .25, li = exp(-abs(vs - b) * 60.), ma = smoothstep(.42, .5, abs(fract(vP.x * 34.) - .5)) + smoothstep(.42, .5, abs(fract(vP.y * 34.) - .5)); float bor = pow(1. - abs(N.z), 1.6); float pasa = smoothstep(.02, .0, vs - b) ; vec3 hol = vec3(.20, .62, .95) * (.10 + bor * .9 + ma * .16 + lum * .5) + vec3(.7, .92, 1.) * li; col = mix(hol, col * .55 + hol * .45, pasa * .0 + .22); neon = 1.; }
  float a = smoothstep(.10, .80, c.a) * ver; gl_FragColor = vec4(col * a, a); }`,Ec={cria:{f:.62,lam:1.02,amp:.092,rig:1},explorador:{f:.56,lam:1.05,amp:.092,rig:1.05},cazador:{f:.8,lam:1.35,amp:.078,rig:1.7},depredador:{f:.52,lam:1.12,amp:.088,rig:1.2},gran_blanco:{f:.46,lam:1.25,amp:.084,rig:1.5},ballena:{f:.28,lam:1.15,amp:.088,rig:1.25},alfa:{f:.33,lam:1.25,amp:.084,rig:1.45},orca:{f:.15,lam:1.55,amp:.125,rig:1.45,base:-.045}};function zo(i,e,t,n,s=1,r="",a=null){e.colorSpace=Vt,e.anisotropy=4;let o=n.h/n.w,l=i==="orca",c=new k(1,n.y[0],n.p[0]),u=c.length()*1;c.normalize();let d=new k(0,1,0).addScaledVector(c,-c.y).normalize(),h=new k().crossVectors(c,d).normalize();h.z<0&&h.negate();let m=Array.from({length:_n+1},()=>new ft(0,0,1,0)),x=Array.from({length:_n+1},()=>new Xe),y={tex:{value:e},E:{value:m},V:{value:x},eA:{value:c},eU:{value:l?h:d},eL:{value:l?d:h},L:{value:u},flex:{value:l?.3:.16},cola:{value:new Xe(0,0)},t:{value:0},luzT:{value:1},ver:{value:1},velo:{value:0},brillo:{value:1.34},cauE:{value:.72},marcas:{value:l?0:1},esp:{value:1},escan:{value:0},gama:{value:.92},sat:{value:.9},agua:{value:new it(.03,.13,.25)},luzC:{value:new it(.45,.82,1)},niebla:{value:new Xe(2,.12)},tono:{value:new it(.92,1.04,1.16)},salon:{value:new k(0,0,1)}},f=Math.round(200*s),g=Math.round(f*o),A=new kt(1,1,f,g),C=document.createElement("canvas");C.width=f+1,C.height=g+1;let T=C.getContext("2d",{willReadFrequently:!0});T.drawImage(e.image,0,0,f+1,g+1);let E=T.getImageData(0,0,f+1,g+1).data,S=[],p=(pe,xe)=>xe*(f+1)+pe,b=(pe,xe)=>E[(Math.min(g,Math.max(0,xe))*(f+1)+Math.min(f,Math.max(0,pe)))*4+3]>4;for(let pe=0;pe<g;pe++)for(let xe=0;xe<f;xe++)(b(xe,pe)||b(xe+1,pe)||b(xe,pe+1)||b(xe+1,pe+1))&&S.push(p(xe,pe),p(xe,pe+1),p(xe+1,pe),p(xe,pe+1),p(xe+1,pe+1),p(xe+1,pe));A.setIndex(S);let F=t.width,R=t.height,D=document.createElement("canvas");D.width=F,D.height=R;let $=D.getContext("2d",{willReadFrequently:!0});$.drawImage(t,0,0);let U=$.getImageData(0,0,F,R).data,H=(pe,xe,ke)=>{pe=Math.min(F-1.001,Math.max(0,pe*F-.5)),xe=Math.min(R-1.001,Math.max(0,xe*R-.5));let Te=pe|0,$e=xe|0,Ge=pe-Te,mt=xe-$e,De=(Ke,ut)=>ke((ut*F+Ke)*4);return(De(Te,$e)*(1-Ge)+De(Te+1,$e)*Ge)*(1-mt)+(De(Te,$e+1)*(1-Ge)+De(Te+1,$e+1)*Ge)*mt},q=(pe,xe)=>H(pe,xe,ke=>(U[ke]*256+U[ke+1])/65535)*n.z,z=A.attributes.position,V=A.attributes.normal,j=new Float32Array(z.count),O=.006,X=new k;for(let pe=0;pe<z.count;pe++){let xe=pe%(f+1)/f,ke=Math.floor(pe/(f+1))/g,Te=O/o;z.setXYZ(pe,xe-.5,(.5-ke)*o-n.y[1],q(xe,ke)-n.p[1]),X.set(-(q(xe+O,ke)-q(xe-O,ke))/(2*O),-(q(xe,ke-Te)-q(xe,ke+Te))/(2*O),1).normalize(),V.setXYZ(pe,X.x,X.y,X.z),j[pe]=H(xe,ke,$e=>U[$e+2]/255)}if(!l){let pe=new k,xe=Ge=>.5-pe.fromBufferAttribute(z,Ge).dot(c)/u,ke=new Set(S),Te=0,$e=0;for(let Ge of ke){let mt=xe(Ge);mt>.8&&mt<.87&&(Te+=pe.dot(h),$e++)}Te/=$e||1;for(let Ge of ke){let mt=Math.min(1,Math.max(0,(xe(Ge)-.74)/.12)),De=mt*mt*(3-2*mt),Ke=pe.dot(h);De<=0||(pe.addScaledVector(h,(Te-Ke)*De),z.setXYZ(Ge,pe.x,pe.y,pe.z),X.fromBufferAttribute(V,Ge).lerp(h,De*.85).normalize(),V.setXYZ(Ge,X.x,X.y,X.z))}}if(A.setAttribute("aleta",new Pt(j,1)),l){let pe=new k,xe=0,ke=0;for(let Te of new Set(S)){let $e=.5-pe.fromBufferAttribute(z,Te).dot(c)/u;$e>.88&&$e<.96&&(xe+=pe.dot(d),ke++)}y.cola.value.set(3.2,xe/(ke||1))}let fe={value:0};r&&(y.dOcl=fe);let de=pe=>r?pe.replace("void main(){","varying vec2 vQ; void main(){").replace(/\}$/," vQ = W.xy; }"):pe,Ve=de(Lh),Q=r?Ih.replace("uniform sampler2D tex; uniform float t,",r.replace("varying vec2 vq;","")+" varying vec2 vQ; uniform float dOcl; uniform sampler2D tex; uniform float").replace("* ver; gl_FragColor","* ver * smoothstep(.10, .03, D(en(vQ, dOcl)) - dOcl); gl_FragColor"):Ih,ye=Gt({bruma:r?.78:.16,vertexShader:Ve,fragmentShader:Q,uniforms:y,transparent:!0,premultipliedAlpha:!0,side:It}),Pe=new At(A,ye);Pe.frustumCulled=!1;let ee=[];if(a){a.tex.colorSpace=Vt,a.tex.anisotropy=4;let pe=a.tex.image.width,xe=a.tex.image.height,ke=(Te,$e,Ge)=>new k(Te/n.w-.5,(.5-$e/n.h)*o-n.y[1],Ge);for(let Te of a.lista){let[$e,Ge,mt,De]=Te.caja,Ke=new kt(1,1,36,12),ut=Ke.attributes.position,at=Ke.attributes.uv,N=new Float32Array(ut.count),st=q(Te.raiz[0]/n.w,Te.raiz[1]/n.h)-n.p[1],He=Te.punta[0]-Te.raiz[0],me=Te.punta[1]-Te.raiz[1],se=He*He+me*me;for(let Ie=0;Ie<ut.count;Ie++){let w=$e+(ut.getX(Ie)+.5)*mt,v=Ge+(.5-ut.getY(Ie))*De,G=Math.min(1,Math.max(0,((w-Te.raiz[0])*He+(v-Te.raiz[1])*me)/se)),ae=ke(w,v,st+Te.fuera*(.1+G));N[Ie]=G,ut.setXYZ(Ie,ae.x,ae.y,ae.z),at.setXY(Ie,(Te.en[0]+w-$e)/pe,1-(Te.en[1]+v-Ge)/xe),Ke.attributes.normal.setXYZ(Ie,0,.45,.89)}Ke.setAttribute("aleta",new Pt(N,1));let qe=new ft(0,0,0,.5),Re=new At(Ke,Gt({bruma:.78,vertexShader:de(N0),fragmentShader:Q,uniforms:Object.assign(Object.create(y),{tex:{value:a.tex},raiz:{value:ke(Te.raiz[0],Te.raiz[1],st)},remo:{value:qe}}),transparent:!0,premultipliedAlpha:!0,side:It,depthTest:!1,depthWrite:!1}));Re.frustumCulled=!1,Re.renderOrder=Te.orden,Pe.add(Re),ee.push({re:qe,a:Te})}}let re=Ec[i],ve=Math.random()*6,Ue=1,Oe=0;function tt(pe,xe,ke=1,Te=0){Ue+=(ke-Ue)*Math.min(1,xe*1.6),Oe+=(Te-Oe)*Math.min(1,xe*1.2);let $e=re.f*6.2832*(.55+.45*Ue);ve+=$e*xe;let Ge=6.2832/re.lam,mt=re.amp*(.25+.75*Ue),De=me=>{let se=.16+.84*Math.pow(Math.max(0,me),1.45*re.rig)-.55*Math.exp(-Math.pow((me-.26)/.2,2))*.16;return mt*se*Math.sin(Ge*me-ve)},Ke=me=>{let se=.16+.84*Math.pow(Math.max(0,me),1.45*re.rig);return-mt*se*$e*Math.cos(Ge*me-ve)},ut=me=>Oe*(me-.4)*(me-.4)+(re.base||0)*me*me,at=0,N=1/_n,st=[];for(let me=_n;me>=0;me--){let se=1-me*N,qe=De(se)+ut(se),Re=De(se+.004)+ut(se+.004),Ie=-Math.atan((Re-qe)/.004);me<_n&&(at-=Math.cos(Ie)*N),st[me]=[at,qe,Ie,Ke(se)]}let He=st[Math.round(_n*.6)][0]-(.6-.5);for(let me=0;me<=_n;me++){let se=st[me];m[me].set((se[0]-He)*u,se[1]*u,Math.cos(se[2]),Math.sin(se[2])),x[me].set(se[3],0)}for(let{re:me,a:se}of ee)me.set(se.amp*(.6+.4*Ue),ve*.5+(se.desfase||0),se.sesgo,se.giro||.5);y.t.value=pe,Pe.rotation.x=Math.sin(ve+.6)*.018*Ue}return{malla:Pe,u:y,dOcl:fe,nadar:tt,asp:o,get fase(){return ve}}}var ko={cria:{w:1138,h:482,z:.3967,y:[-.0111,-.0071],p:[.4146,.1585]},explorador:{w:1204,h:625,z:.4695,y:[.0848,-.0158],p:[.4705,.2026]},cazador:{w:1187,h:600,z:.4122,y:[-.0659,-.015],p:[.4389,.1781]},depredador:{w:1159,h:604,z:.4604,y:[.0949,-.0278],p:[.4064,.1717]},gran_blanco:{w:1168,h:619,z:.4035,y:[.2212,-.015],p:[.3985,.1464]},ballena:{w:1154,h:465,z:.4847,y:[.0928,.022],p:[.3945,.1748]},alfa:{w:1176,h:637,z:.4744,y:[.1138,-.0128],p:[.4093,.1892]},orca:{w:1377,h:556,z:.34,y:[-.2864,.0135],p:[.2841,.1028]}};var U0=i=>`attribute vec4 q; attribute float tipo; uniform vec3 sitio; uniform mat3 giro; uniform float esc, fase, fuerza, cola; varying vec3 vN; varying vec2 vP; varying float vb; ${i}
vec3 disco(float s, float c, float lado){ float a = abs(s), f = a * a, x0 = .43 - .10 * a - .47 * pow(a, 2.3) - .05 * smoothstep(.20, .0, a), x1 = -.50 + .36 * pow(a, .75) - .06 * a * (1. - a) * 4. * .5; float x = mix(x0, x1, c); // borde de adelante y de atras
  float th = 0., y = 0., z = 0., ds = a / 8.; for(int i = 0; i < 8; i++){ float k = (float(i) + .5) * ds; th = fuerza * (.16 + .94 * k) * sin(fase - 1.7 * k - .75 * c * k) + .10 * k + .10 * fuerza * k; y += sin(th) * ds; z += cos(th) * ds; }
  float g = (.115 * pow(1. - a, 1.5) + .020 * (1. - a)) * pow(c, .55) * pow(1. - c, .75) * 1.9; return vec3(x - .05 * y * a, y * 1.12 + cos(th) * g * lado * (lado > 0. ? 1. : .75) , (z * 1.12 - sin(th) * g * lado * .5) * sign(s)); }
vec3 punto(vec4 v){ if(tipo < .5) return disco(v.x, v.y, v.z);
  if(tipo < 1.5){ float k = v.x; return vec3(.385 + .20 * k, -.012 - .05 * k * k + v.z * .030 * (1. - .55 * k) , v.w * (.155 - .035 * k * k) + v.y * .016); } // cuernos de la cabeza
  float k = v.x; return vec3(-.47 - .85 * k, .03 * k * sin(cola - 2.2 * k) + v.y * .016 * (1. - .85 * k), .07 * k * sin(cola * .8 - 2.6 * k + 1.) + v.z * .016 * (1. - .85 * k)); } // cola fina
void main(){ vec3 p = punto(q); vec3 n = vec3(0., 1., 0.); if(tipo < .5){ float e = .012, sg = q.x < 0. ? -1. : 1.; vec3 a = disco(q.x + e * sg, q.y, q.z) - p, b = disco(q.x, min(.995, q.y + e), q.z) - disco(q.x, max(.005, q.y - e), q.z); n = normalize(cross(a, b) * sg * q.z + vec3(0., 1e-6, 0.)); }
  vb = tipo < .5 ? min(q.y, 1. - q.y) : .3; vN = giro * n; vec3 w = giro * p * esc; vP = sitio.xy + w.xy * (1. + w.z * .9); vec4 c = clip(sale(vP, sitio.z)); c.z = .75 - w.z; gl_Position = c; }`,F0=i=>`precision highp float; varying vec3 vN; varying vec2 vP; varying float vb; uniform vec3 sitio; uniform float ver, bruma; ${i}
void main(){ vec3 n = normalize(vN); float ar = smoothstep(-.15, 1., n.y), ca = pow(1. - abs(n.z), 2.5); vec3 k = mix(vec3(.004, .032, .070), vec3(.018, .105, .185), ar) + vec3(.03, .13, .20) * ca * smoothstep(.1, .9, n.y); // luz que baja de la superficie
  float a = ver * mix(.88, .50, bruma) * smoothstep(.06, .0, D(vP) - sitio.z); gl_FragColor = vec4(k * a, a); }`;function Dh(i,e,t){let n=[],s=[],r=[],l=0;for(let E of[1,-1]){for(let S=0;S<=44;S++)for(let p=0;p<=14;p++){let b=S/44*2-1,F=.5-.5*Math.cos(p/14*Math.PI);n.push(Math.sign(b||1)*Math.pow(Math.abs(b),.9)*.995,F,E,0),s.push(0)}for(let S=0;S<44;S++)for(let p=0;p<14;p++){let b=l+S*15+p,F=b+14+1;r.push(b,F,b+1,b+1,F,F+1)}l=s.length}let c=(E,S,p)=>{l=s.length;for(let b=0;b<=p;b++)for(let F=0;F<6;F++){let R=F/6*6.2832;n.push(b/p,Math.cos(R),Math.sin(R),S),s.push(E)}for(let b=0;b<p;b++)for(let F=0;F<6;F++){let R=l+b*6+F,D=l+b*6+(F+1)%6;r.push(R,R+6,D,D,R+6,D+6)}};c(1,1,6),c(1,-1,6),c(2,0,16);let u=new Dt;u.setAttribute("position",new vt(new Float32Array(s.length*3),3)),u.setAttribute("q",new vt(n,4)),u.setAttribute("tipo",new vt(s,1)),u.setIndex(r);let d={...i,sitio:{value:new k},giro:{value:new Je},esc:{value:.05},fase:{value:0},fuerza:{value:.6},cola:{value:0},ver:{value:1},bruma:{value:.4}},h=new At(u,Gt({bruma:.7,...t,depthTest:!0,depthWrite:!0,vertexShader:U0(e),fragmentShader:F0(e),uniforms:d,side:It}));h.frustumCulled=!1,h.renderOrder=-5;let m=new k,x=new k,y=new k,f=new _t,g=new _t,A=4.1,C=.7;function T(E,S,p,b,F){let R=.34+.4*Math.max(0,Math.sin(E*.13)*.6+Math.sin(E*.31+1)*.5+.45);C+=(R-C)*Math.min(1,S*.7);let D=6.2832*(.12+.11*C);d.fase.value+=D*S,d.cola.value+=S*1.3,d.fuerza.value=C,A+=S*(.055+.035*C);let $=Math.cos(A),U=Math.sin(A),H=.16*Math.sin(A*2+1);m.set(-Math.sin(A)*1,H,Math.cos(A)*.62).normalize(),x.set(0,1,0),y.crossVectors(m,x).normalize(),x.crossVectors(y,m),f.makeBasis(m,x,y),g.makeRotationX(.42+.1*Math.sin(E*.17)),f.multiply(g),g.makeRotationX(-.46),f.premultiply(g),d.giro.value.setFromMatrix4(f);let q=.5+.5*U,z=Math.sin(d.fase.value-.6)*-.05*C;d.esc.value=b/2.1*(.9+.22*q),d.bruma.value=.58-.36*q,d.sitio.value.set(p[0]+$*p[2],p[1]+.014*Math.sin(A*2-.6)+z*d.esc.value-.012*U,.3),d.ver.value=F,h.visible=F>.01}return{m:h,nadar:T}}var Er=9,Nh={transparent:!0,depthTest:!1,depthWrite:!1,blending:Li,blendEquation:Rn,blendSrc:vn,blendDst:vn,blendSrcAlpha:Ls,blendDstAlpha:vn},Cc={transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1},di=`uniform sampler2D mapa; uniform float A, Z, tt, ds, t; uniform vec2 C, off, par; uniform vec4 marco;
float D(vec2 P){ return .12 + .88 * texture2D(mapa, clamp(vec2(P.x + .5, P.y * A + .5), .002, .998)).r; }
vec2 en(vec2 q, float d){ return (q - off - par * (d - ds)) * (1. - tt * d) / (Z * (1. - tt * ds)) + C; }
vec2 sale(vec2 P, float d){ return (P - C) * Z * (1. - tt * ds) / (1. - tt * d) + off + par * (d - ds); }
vec4 clip(vec2 q){ return vec4((q + marco.zw) / marco.xy * 2., 0., 1.); }`,O0="varying vec2 q; uniform vec4 marco; void main(){ q = position.xy * .5 * marco.xy - marco.zw; gl_Position = vec4(position.xy, 0., 1.); }",B0=`precision highp float; varying vec2 q; uniform sampler2D foto; uniform float brillo, hondo, bruma, pasos, velo; uniform vec3 tinte; ${di}
uniform vec4 zona[${Er}]; uniform vec3 luz[${Er}]; // zona: centro y radios; luz: encendido, resaltado, profundidad
${jn}
vec2 esp(vec2 u){ return 1. - abs(1. - mod(u + 2., 2.)); }
vec3 F(vec2 u){ return texture2D(foto, clamp(esp(u), .0015, .9985)).rgb; }
void main(){
  vec2 P = en(q, .12); float ant = 1., dAnt = 0.;
  for(int i = 0; i < 28; i++){ if(float(i) >= pasos) break; float d = 1. - float(i) / (pasos - 1.) * .88; vec2 p = en(q, d); float s = D(p);
    if(s >= d){ float a = s - d, b = max(ant - dAnt, 1e-4); P = en(q, d + .88 / (pasos - 1.) * a / (a + b)); break; } ant = d; dAnt = s; }
  float d = D(P); vec2 uv = vec2(P.x + .5, P.y * A + .5); vec4 m = texture2D(mapa, clamp(esp(uv), .002, .998)); float sup = max(m.g, smoothstep(.985, 1.02, uv.y)), lago = m.b;
  // superficie: el oleaje avanza y se deforma en dos fases que se relevan, asi fluye sin que se vea el salto
  vec3 c; float per = 1. + (1. - uv.y) * 5.;
  if(sup > .01){ vec2 g = vec2(uv.x * 17., uv.y * 30.); vec2 w = vec2(ns(g + vec2(t * .10, -t * .16)) - .5, ns(g * 1.3 + vec2(5.2 - t * .12, t * .14)) - .5); w += .5 * vec2(ns(g * 2.7 - t * .28) - .5, ns(g * 2.9 + t * .24) - .5);
    vec2 v = (w * vec2(.022, .012) + vec2(.008, -.003)) * sup; float f1 = fract(t * .16), f2 = fract(t * .16 + .5), k = abs(f1 - .5) * 2.; c = mix(F(uv + v * (f1 - .5)), F(uv + v * (f2 - .5)), k);
    vec2 gb = vec2(uv.x * 46., uv.y * 60. * (.6 + per * .25)); float br = ns(gb + w * 2. + vec2(-t * .22, t * .15)) * .6 + ns(gb * 2.1 - w * 2. + vec2(t * .26, 1.7)) * .4; float Lc = dot(c, vec3(.3, .55, .15)); c *= 1. + sup * (br - .5) * (.35 + .9 * smoothstep(.25, .8, Lc)); }
  else { vec2 w = lago * vec2((ns(vec2(uv.x * 30., uv.y * 210. + t * .55)) - .5) * .0028 + (ns(vec2(uv.x * 9., uv.y * 70. - t * .3)) - .5) * .0022, 0.); c = F(uv + w + .00035 * vec2(sin(uv.y * 80. + t * .8), 0.)); }
  float L = dot(c, vec3(.3, .55, .15));
  float mag = clamp((c.r + c.b) * .5 - c.g, 0., 1.) * smoothstep(.0, .12, c.r - c.g); c = mix(c, vec3(L) * vec3(.62, .92, 1.25), clamp(mag * 5., 0., .75));
  // ventanas: cada una se apaga y se prende a su ritmo
  float vent = smoothstep(.22, .5, L) * smoothstep(.0, .10, c.r - c.b + .04) * (1. - sup) * (1. - lago); if(vent > .01){ vec2 ce = floor(uv * vec2(420., 236.)); float r = h1(ce), s = ns(vec2(r * 91., t * (.05 + r * .10))); c *= 1. - vent * .72 * smoothstep(.60, .70, s) + vent * .10 * sin(t * (1. + r * 2.) + r * 40.); }
  float enc = 0., res = 0.;
  for(int i = 0; i < ${Er}; i++){ vec2 e = (P - zona[i].xy) / zona[i].zw; float mm = 1. - smoothstep(.55, 1.45, length(e)); mm *= (1. - smoothstep(.10, .26, abs(d - luz[i].z))) * smoothstep(.135, .19, d); enc = max(enc, mm * luz[i].x); res = max(res, mm * luz[i].y); }
  vec3 fria = L * vec3(.30, .62, 1.05) + vec3(.006, .022, .05); vec3 col = mix(fria * .86, c * vec3(.90, 1.04, 1.12) * 1.28, enc); col = mix(col, c * 1.05, .42 * (1. - enc));
  col += res * (pow(L, 1.4) * vec3(.35, .85, 1.25) + vec3(.012, .05, .09)) * (.8 + .2 * sin(t * 1.6));
  float lejos = 1. - smoothstep(.12, .5, d); col = mix(col, tinte, lejos * bruma * (1. - .55 * enc));
  float ang = P.x * A / max(.22, 1.32 - uv.y); float ray = pow(ns(vec2(ang * 11. + t * .045, t * .07)), 2.) * .7 + pow(ns(vec2(ang * 27. - t * .06, t * .09 + 4.)), 2.) * .3; ray *= smoothstep(.18, .92, uv.y); // rayos que entran por la superficie
  col += ray * vec3(.09, .25, .37) * (.40 + .60 * lejos) * (1. - hondo) * (1. - sup * .6);
  vec3 abismo = vec3(.027, .082, .169); col = mix(col, abismo * vec3(.85, 1.25, 1.45), smoothstep(1.0, 1.22, uv.y) * .8); col = mix(col, abismo * .55, smoothstep(.10, -.05, uv.y));
  col *= mix(1., .62, hondo); vec2 w = q * vec2(1., 1.1); col *= 1. - .30 * smoothstep(.30, .95, length(w)); col = mix(col * brillo, tinte * 1.15, velo); gl_FragColor = vec4(col, 1.);
}`,z0=`attribute vec4 pd; attribute vec2 ld; attribute vec3 sig; attribute float s; varying float vs, vl, vd; varying vec2 P; uniform float ancho; ${di}
void main(){ vec2 a = sale(pd.xy, pd.z), b = sale(sig.xy, sig.z), dir = normalize(b - a + 1e-6); a += vec2(-dir.y, dir.x) * ld.x * ancho; vs = s; vl = ld.x; vd = pd.z; P = pd.xy; gl_Position = clip(a); }`,k0=`precision highp float; varying float vs, vl, vd; varying vec2 P; uniform float abierto, sel, ver; ${di}
void main(){ float tapa = smoothstep(.10, .02, D(P) - vd); float on = 1. - smoothstep(abierto - .02, abierto + .02, vs), prox = (1. - on) * (1. - smoothstep(abierto + 1. - .02, abierto + 1.02, vs));
  float nuc = exp(-vl * vl * 34.), halo = exp(-vl * vl * 3.6), pul = pow(max(0., sin(vs * 7. - t * 1.7)), 18.); float raya = step(.45, fract(vs * 26. - t * .4 * prox)); float tramo = 1. - smoothstep(.0, 1.0, abs(vs - sel + .5) - .45);
  vec3 c = mix(vec3(.30, .50, .70), vec3(.25, .70, .95), on); float a = on * (nuc * .75 + halo * .20 + pul * halo * .8 + tramo * halo * .28) + prox * raya * (nuc * .9 + halo * .16) + (1. - on - prox) * raya * nuc * .34;
  c += on * nuc * .45; gl_FragColor = vec4(c * a * (.22 + .78 * tapa) * ver, 1.); }`,V0=`attribute vec4 a, b; attribute vec2 d; uniform float px, vivo; varying float br; varying vec3 co; ${di}
void main(){ vec2 P = a.xy + 0. * b.xy; float k = fract(d.x + t * d.y); P = mix(a.xy, b.xy, k); float dd = mix(a.z, b.z, k); br = smoothstep(0., .04, k) * smoothstep(1., .96, k) * vivo; co = d.y > 0. ? vec3(1., .93, .78) : vec3(1., .52, .30); gl_Position = clip(sale(P, dd)); gl_PointSize = px * b.w * Z; }`,G0="precision highp float; varying float br; varying vec3 co; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(co * (pow(max(0., 1. - r), 3.) * .42 + smoothstep(.30, .05, r) * .7) * br, 1.); }",H0=`attribute vec4 grupo; attribute vec4 pez; varying float so, br; varying vec2 b0; uniform float vivo; ${di}
vec2 ruta(float g, float s, vec4 G){ float dir = G.w; vec2 c = vec2(mod(s * .013 * dir + G.x + 1.6, 2.) - 1., G.y); c.y += .020 * sin(s * .13 + g * 9.) + .010 * sin(s * .29 + g * 3.); c.x += .016 * sin(s * .19 + g * 5.); return c; }
void main(){ float g = grupo.x * 7.; float s = t - pez.z; vec2 p = ruta(g, s, grupo), p2 = ruta(g, s + .25, grupo), v = normalize(p2 - p + 1e-6); float ab = 1. + .35 * sin(t * .17 + g); vec2 o = pez.xy * vec2(.056, .013) * ab * (1. + .25 * sin(t * .23 + pez.z * 2.)); o.y += o.x * .16 * sin(t * .11 + g); p += o + .0025 * vec2(sin(t * .7 + pez.w * 40.), cos(t * .5 + pez.w * 50.));
  float d = grupo.z, e = (.0026 + .0026 * pez.w * pez.w) * mix(.8, 1.5, d); b0 = position.xy; vec2 b = position.xy * vec2(1., .30 + .08 * sin(pez.w * 90.)); float ro = .78 + .22 * sin(t * .4 + pez.w * 30.); b.x *= ro; b.y += sin(t * (5. + pez.w * 3.) + pez.w * 60. + b0.x * 2.4) * .10 * (.6 - b0.x) * .5; vec2 q = p + (v * b.x + vec2(-v.y, v.x) * b.y) * e; br = pez.w; so = (.35 + .35 * pez.w) * vivo * smoothstep(-.99, -.8, p.x) * smoothstep(.99, .8, p.x); so *= smoothstep(.03, .0, D(p) - d); gl_Position = clip(sale(q, d)); }`,W0="precision highp float; varying float so, br; varying vec2 b0; void main(){ float x = b0.x, y = abs(b0.y); float cu = .62 * sqrt(max(0., 1. - pow(abs(x - .12) / .88, 2.))) * mix(1., .55, smoothstep(.1, -.7, x)); float co = smoothstep(-.62, -.98, x) * .55; float m = smoothstep(.16, -.16, y - max(cu, co)) * smoothstep(1., .85, abs(x)); vec3 k = mix(vec3(.030, .125, .215), vec3(.014, .070, .135), smoothstep(-.3, .4, b0.y)) * (1. + .5 * br); float a = m * so; gl_FragColor = vec4(k * a, a); }",X0=`uniform vec4 sitio; uniform vec2 tam; varying vec2 u; varying vec2 P; ${di} void main(){ u = uv; float g = sitio.w; vec2 b = position.xy * tam; b = vec2(b.x * cos(g) - b.y * sin(g), b.x * sin(g) + b.y * cos(g)); P = sitio.xy + b; gl_Position = clip(sale(P, sitio.z)); }`,q0=`precision highp float; varying vec2 u; varying vec2 P; uniform sampler2D tex; uniform float ver, motor; uniform vec4 sitio; ${di} void main(){ vec4 c = texture2D(tex, u); float v = c.a * ver * smoothstep(.06, .0, D(P) - sitio.z); vec3 k = c.rgb * vec3(.82, .95, 1.05); float r = distance(vec2(u.x, (u.y - .5) * .34 + .5), vec2(motor, .5)); vec3 lu = vec3(.12, .45, .95) * pow(max(0., 1. - r * 5.), 3.) * (.75 + .25 * sin(t * 9.)) * ver * smoothstep(.06, .0, D(P) - sitio.z); gl_FragColor = vec4(k * v + lu * .5, v); }`,$0=[[[[212,900],[262,868],[330,846],[430,833],[560,832],[700,840],[860,858],[1010,874],[1150,890],[1215,900]],17,2.9,.017],[[[1405,764],[1500,772],[1620,784],[1720,795]],9,2.2,.04],[[[1150,938],[1290,965],[1420,990],[1560,1016],[1700,1040],[1880,1072]],8,3.6,.034],[[[180,802],[300,806],[400,808],[520,806]],7,1.9,.03]],Y0=[{caja:[674,350,370,120],en:[0,0],raiz:[1014,374],punta:[690,446],fuera:.07,orden:1,amp:.3,sesgo:.13},{caja:[934,452,150,100],en:[370,0],raiz:[1024,472],punta:[955,536],fuera:-.05,orden:-1,amp:.26,sesgo:.02,desfase:.35}];function Uh(i,e){let t={t:{value:0},mapa:{value:null},A:{value:1.78},Z:{value:1},tt:{value:0},ds:{value:.3},C:{value:new Xe},off:{value:new Xe},par:{value:new Xe},marco:{value:new ft(1,1,0,0)}},n={...t,foto:{value:null},brillo:{value:1},hondo:{value:0},bruma:{value:.2},velo:{value:0},pasos:{value:e?12:20},tinte:{value:new k(.02,.11,.21)},zona:{value:Array.from({length:Er},()=>new ft)},luz:{value:Array.from({length:Er},()=>new k(0,0,.3))},ancho:{value:.012},abierto:{value:0},sel:{value:0},ver:{value:1}},s={value:1},r=new Ki(-1,1,1,-1,0,1),a=new Xn,o=new Xn,l=new Xn,c=z=>(z.frustumCulled=!1,z);a.add(c(new At(new kt(2,2),Gt({vertexShader:O0,fragmentShader:B0,uniforms:n,depthTest:!1,depthWrite:!1}))));let u=c(new At(new Dt,Gt({...Nh,linea:!0,vertexShader:z0,fragmentShader:k0,uniforms:n,side:It})));o.add(u);let d=e?5:8,h=e?40:70,m=new ji,x=(()=>{let z=7;return()=>(z=z*16807%2147483647)/2147483647})();m.setAttribute("position",new vt([-1,-1,0,0,-1,0,1,-1,0,-1,1,0,0,1,0,1,1,0],3)),m.setIndex([0,1,3,1,4,3,1,2,4,2,5,4]);{let z=[],V=[],j=[.13,.055,.16,-.01,.2,.085,.03,.175];for(let O=0;O<d;O++)for(let X=0;X<h;X++){let fe=x()*6.283,de=Math.sqrt(x());z.push(O/7*1.37%2,j[O],[.16,.3,.14,.26,.2,.34,.17,.24][O],O%2?-1:1),V.push(Math.cos(fe)*de*(1+x()*.5),Math.sin(fe)*de,x()*1.4,x())}m.setAttribute("grupo",new qn(new Float32Array(z),4)),m.setAttribute("pez",new qn(new Float32Array(V),4))}l.add(c(new At(m,Gt({...Cc,vertexShader:H0,fragmentShader:W0,uniforms:{...t,vivo:s},side:It}))));let y=new Dt,f=c(new Ji(y,Gt({...Nh,vertexShader:V0,fragmentShader:G0,uniforms:{...t,px:{value:1},vivo:s}})));l.add(f);let g=[{k:"nave1",w:.105,y:.075,d:.3,v:.0125,dir:1,t0:6,motor:.06,espera:34},{k:"nave2",w:.11,y:-.012,d:.33,v:.0105,dir:-1,t0:20,motor:.92,espera:41}].map(z=>{let V={...t,tex:{value:null},sitio:{value:new ft(9,0,z.d,0)},tam:{value:new Xe(z.w,z.w*.3)},ver:{value:0},motor:{value:z.motor}},j=c(new At(new kt(1,1),Gt({...Cc,vertexShader:X0,fragmentShader:q0,uniforms:V})));return j.visible=!1,l.add(j),{...z,m:j,uu:V}}),A=Dh(t,di,Cc),C=null,T=new Xn().add(A.m),E=new Ki(-.5,.5,.5,-.5,-5,5);(async()=>{let[z,V,j,O,X]=await Promise.all([i("nave1.webp"),i("nave2.webp"),i("ballena.webp"),i("vol-orca.png"),i("ballena-aletas.webp")]);[z,V].forEach((fe,de)=>{fe.colorSpace=Vt,g[de].uu.tex.value=fe,g[de].uu.tam.value.y=g[de].w*fe.image.height/fe.image.width,g[de].m.visible=!0}),C=zo("orca",j,O.image,ko.orca,e?.5:.8,`${di} varying vec2 vq;`,{tex:X,lista:Y0}),Object.assign(C.u,t,{cauE:{value:.16},brillo:{value:.98}}),C.u.tono.value.setRGB(.88,.98,1.04),C.u.sat.value=.82,T.add(C.malla)})().catch(()=>{});let S=11,p=()=>(S=S*16807%2147483647)/2147483647,b={},F=null,R=[],D=12;async function $(z,V,j){b[z]||(b[z]=Promise.all([i(z==="alto"?"ciudad-movil.webp":"ciudad.webp"),i(z==="alto"?"mapa-movil.png":"mapa.png")]));let[O,X]=await b[z];for(let De of[O,X])De.colorSpace=Vt,De.generateMipmaps=!1,De.minFilter=zt;n.foto.value=O,t.mapa.value=X;let fe=t.A.value=O.image.width/O.image.height,de=document.createElement("canvas");de.width=X.image.width,de.height=X.image.height;let Ve=de.getContext("2d",{willReadFrequently:!0});Ve.drawImage(X.image,0,0);let Q=Ve.getImageData(0,0,de.width,de.height).data,ye=(De,Ke)=>.12+.88*Q[(Math.max(0,Math.min(de.height-1,Ke*de.height|0))*de.width+Math.max(0,Math.min(de.width-1,De*de.width|0)))*4]/255;F=V,R=j.map((De,Ke)=>{let ut=V[De],at={x:ut.x-.5,y:(.5-ut.y)/fe,d:ye(ut.x,ut.y)};return n.zona.value[Ke].set(at.x,at.y,ut.rx,ut.ry/fe),n.luz.value[Ke].z=at.d,at});let Pe=new lr(R.slice(0,8).map(De=>new k(De.x,De.y,De.d*.4)),!1,"centripetal"),ee=60,re=[],ve=[],Ue=[],Oe=[],tt=[],pe=De=>{let Ke=Pe.getPoint(Math.min(1,Math.max(0,De/(ee*7))));return[Ke.x,Ke.y-.012*Math.sin(Math.PI*(De/ee%1)),Ke.z/.4]};for(let De=0;De<=ee*7;De++){let Ke=pe(De),ut=De<ee*7?pe(De+1):pe(De).map((at,N)=>2*at-pe(De-1)[N]);for(let at of[-1,1])re.push(...Ke,1),ve.push(...ut),Ue.push(at,0),Oe.push(De/ee);if(De<ee*7){let at=De*2;tt.push(at,at+1,at+2,at+1,at+3,at+2)}}let xe=u.geometry;xe.setAttribute("position",new vt(new Float32Array(Oe.length*3),3)),xe.setAttribute("pd",new vt(re,4)),xe.setAttribute("sig",new vt(ve,3)),xe.setAttribute("ld",new vt(Ue,2)),xe.setAttribute("s",new vt(Oe,1)),xe.setIndex(tt);let ke=De=>z==="alto"?(De-824)/675-.5:De/1920-.5,Te=De=>(.5-De/1080)/fe,$e=[],Ge=[],mt=[];for(let[De,Ke,ut,at]of $0){let N=De.map((He,me)=>me?Math.hypot(He[0]-De[me-1][0],He[1]-De[me-1][1]):0),st=N.reduce((He,me)=>He+me,0);De.slice(1).forEach((He,me)=>{let se=De[me],qe=Math.max(1,Math.round(Ke*N[me+1]/st));for(let Re=0;Re<qe;Re++)for(let Ie of[1,-1])$e.push(ke(se[0]),Te(se[1])+Ie*.0011,ye(ke(se[0])+.5,se[1]/1080),0),Ge.push(ke(He[0]),Te(He[1])+Ie*.0011,ye(ke(He[0])+.5,He[1]/1080),ut),mt.push((Re+p())/qe,Ie*at*st/N[me+1]/1.6)})}y.setAttribute("position",new vt(new Float32Array($e.length/4*3),3)),y.setAttribute("a",new vt($e,4)),y.setAttribute("b",new vt(Ge,4)),y.setAttribute("d",new vt(mt,2)),f.material.uniforms.px.value=1}let U=(z,V)=>{let j=t.Z.value*(1-t.tt.value*t.ds.value)/(1-t.tt.value*V);return[(z.x-t.C.value.x)*j+t.off.value.x+t.par.value.x*(V-t.ds.value),(z.y-t.C.value.y)*j+t.off.value.y+t.par.value.y*(V-t.ds.value),j]},H=z=>{let V=R[z];if(!V)return{x:0,y:0};let[j,O]=U(V,V.d),X=t.marco.value;return{x:(j+X.z)/X.x+.5,y:.5-(O+X.w)/X.y}};function q(z,V,j){t.t.value=z;let O=t.A.value<1;s.value=Math.max(0,1-n.hondo.value*1.3)*(1-n.velo.value),f.material.uniforms.px.value=j;for(let X of g){let fe=1.5/X.v/10+X.espera,de=(z+X.t0)%fe*X.v*10*(O?1.3:1),Ve=-.62+de*1;X.uu.sitio.value.set(X.dir*(Ve*(O?1.4:1)),X.y/(O?.62:1)*1+Math.sin(z*.5+X.t0)*.0016+Math.sin(de*3)*.006*X.dir,X.d,Math.sin(z*.35+X.t0)*.012+Math.cos(de*3)*.02),X.uu.tam.value.x=X.w*(O?1.7:1),X.uu.tam.value.y=X.uu.tam.value.x*(X.uu.tex.value?X.uu.tex.value.image.height/X.uu.tex.value.image.width:.3),X.uu.ver.value=s.value*(Math.abs(X.uu.sitio.value.x)<.6?1:0)||0}if(A.nadar(z,V,O?[.15,.345,.23]:[.27,.15,.15],O?.27:.125,s.value),C){let X=O?.62:.345,fe=.0135*(O?1.5:1),de=152;D+=V;let Ve=D%de,Q=-.5-X*.62+Ve*fe,ye=(O?.305:.152)+Math.sin(Ve*.055+.6)*.016-Ve*22e-5,Pe=.36,[ee,re,ve]=U({x:Q,y:ye},Pe);C.nadar(z,V,.95+.15*Math.sin(z*.11),.1*Math.sin(z*.07)),C.malla.position.set(ee,re,0),C.malla.scale.setScalar(X*ve),C.malla.rotation.z=.06+Math.cos(Ve*.055+.6)*.035,C.malla.rotation.y=-.08+.06*Math.sin(z*.09),C.dOcl.value=Pe,C.u.ver.value=s.value,C.u.velo.value=.2,C.u.agua.value.setRGB(.035,.2,.36),C.malla.visible=Q<.5+X*.7&&s.value>.01;let Ue=t.marco.value;E.left=-Ue.x/2-Ue.z,E.right=Ue.x/2-Ue.z,E.top=Ue.y/2-Ue.w,E.bottom=-Ue.y/2-Ue.w,E.updateProjectionMatrix()}}return{u:n,usar:$,proyecta:H,anima:q,lugar:z=>F[z],salta:z=>{D=z},listo:()=>!!C,pinta(z,V){z.render(a,r),s.value>.01&&(z.render(l,r),z.clearDepth(),z.render(T,E)),V&&z.render(o,r)}}}function Oh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Dt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in d.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(d.attributes[x]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in d.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(d.morphAttributes[x]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,u),c+=x}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let m=i[h].index;for(let x=0;x<m.count;++x)d.push(m.getX(x)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Fh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let m=[];for(let y=0;y<a[u].length;++y)m.push(a[u][y][h]);let x=Fh(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}}return l}function Fh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?en:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Pt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,m=u.count;h<m;h++)for(let x=0;x<t;x++){let y=u.getComponent(h,x);o.setComponent(h+d,x,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var Z0=new Float64Array(1),xb=new Int32Array(Z0.buffer);var Cr=(i,e,t)=>i+(e-i)*t,Rc=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Rr=Math.PI,Bh={transparent:!0,depthWrite:!1,blending:Li,blendEquation:Rn,blendSrc:vn,blendDst:vn,blendSrcAlpha:Ls,blendDstAlpha:vn},pi=-.86,dn=-2.7,Pc=.1,Ui=1.62,fi=1.43,Qn={cada:5,n:3,w:1.16,h:.51},J0=0,K0=1,j0=2,Vs=(i,e,t,n,s,r,a=J0)=>{let o=new Ei(i,e,t).translate(n,s,r).toNonIndexed();if(o.deleteAttribute("uv"),i>=Ui)for(let l of["position","normal"])o.setAttribute(l,new Pt(o.attributes[l].array.slice(36),3));return o.setAttribute("em",new Pt(new Float32Array(o.attributes.position.count).fill(a),1)),o},Q0=()=>{let i=dn,e=pi,t=(e+fi)/2,n=fi-e,s=Ui+.004;return[Vs(.036,n,.09,0,t,i),Vs(.012,n-.1,.03,0,t,i+.055),Vs(s,.044,.09,0,e+.022,i),Vs(s,.005,.03,0,e+.046,i+.028,K0),Vs(s,.007,.02,0,e+.004,i+.058,j0),Vs(s,.024,.09,0,fi-.012,i)]},sn=i=>i.toFixed(3),Gs="uniform vec3 agua; uniform float abre, t; uniform vec2 niebla; const vec3 CAL = vec3(1., .70, .40); vec3 mar(vec3 c, vec3 W){ float f = 1. - exp(-max(0., cameraPosition.z - W.z - niebla.x) * niebla.y); vec3 a = agua * (.72 + .55 * smoothstep(-.6, 2.2, W.y)); return mix(c, a, clamp(f, 0., 1.)) * mix(.50, 1., abre); }",Ic=`uniform sampler2D foto; uniform vec4 vista; uniform float corre; vec3 ciudad(vec3 O, vec3 D, float borr){ vec3 H = O + D * ((${sn(dn-1.2)} - O.z) / D.z); vec2 u = vec2(H.x * vista.y + vista.x + corre, (H.y - ${sn(pi)}) * vista.w + vista.z); return texture2D(foto, vec2(u.x, clamp(u.y, .003, .997)), borr).rgb; }`,ex="varying vec3 vW; void main(){ vec4 W = modelMatrix * vec4(position, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }",tx=`precision highp float; varying vec3 vW; uniform vec4 detras; ${Gs} ${Ic} ${jn}
void main(){ vec3 W = vW; W.x += (ns(vec2(vW.x * 3., vW.y * 4. + t * .2)) - .5) * .003; vec3 c = ciudad(W, vec3(0., 0., -1.), 0.);
  float ca = smoothstep(.02, .30, c.r - c.b * .75), ti = ns(vec2(vW.x - corre * 7., vW.y) * 34. + t * vec2(.21, .13)) + ns(vec2(vW.x - corre * 7., vW.y) * 61. - t * vec2(.16, .24)); c *= 1. + ca * (ti - .92) * .85; // las luces titilan suave, como de lejos
  vec2 de = (vW.xy - detras.xy) * vec2(.80, 1.75); c *= 1. - detras.z * exp(-dot(de, de)); // detras del tiburon la ciudad baja un poco: el es el protagonista
  float an = (vW.x + 1.) / (4.2 - vW.y), ray = pow(ns(vec2(an * 13. + t * .05, t * .07)), 2.) * smoothstep(-.2, 2., vW.y); c += ray * vec3(.06, .18, .30) * .55; gl_FragColor = vec4((c * 1.06 + agua * .03) * mix(.50, 1., abre), 1.); }`,nx="attribute float em; attribute float ix; uniform float P, avance, total; varying vec3 vN, vW, vL; varying float vE; void main(){ vec3 p = position; p.x += mod(ix * P - avance + total * .5, total) - total * .5; vL = position; vN = normal; vE = em; vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }",ix=`precision highp float; varying vec3 vN, vW, vL; varying float vE; ${Gs} ${jn}
void main(){ vec3 N = normalize(vN); float fr = max(0., N.z), lat = abs(N.x), arr = max(0., N.y), y = vL.y, ce = exp(-max(0., ${sn(fi)} - y) * 1.25), zo = exp(-(y - ${sn(pi)}) * 7.); // metal grafito: arriba lo ba\xF1a la luz del techo, a los lados le pega la ciudad
  vec3 azul = vec3(.13, .30, .50) * (.30 * fr + 1.25 * lat + .6 * arr) * (.7 + .5 * smoothstep(-.8, 1.2, y)), cal = CAL * abre * ((ce * 1.5 + zo * .55 + .07) * (fr + .7 * lat) + arr * .55); vec3 col = vec3(.21, .215, .235) * (.9 + .16 * ns(vL.xy * vec2(140., 3.))) * (azul + cal);
  if(vE > .5 && vE < 1.5) col = vec3(.40, .42, .46) * (azul + cal * .8); vec3 c = mar(col, vW); if(vE > 1.5) c = mix(vec3(.08, .13, .19), vec3(1., .78, .52), abre); gl_FragColor = vec4(c, 1.); }`,sx=`precision highp float; varying vec3 vW; uniform float avance, P, sombra; uniform vec2 sitio; ${Gs} ${Ic} ${jn}
float fil(float d, float a, float w){ return smoothstep(a + w, a - w * .2, abs(d)) * min(1., a / w * 1.6 + .25); }
void main(){ vec2 p = vec2(vW.x + avance, vW.z - (${sn(dn)})); vec3 V = normalize(vW - cameraPosition); float L = P * .5; vec2 g = vec2((fract(p.x / L + .5) - .5) * L, (fract((p.y - .42) / L + .5) - .5) * L), id = floor(vec2(p.x / L, (p.y - .42) / L));
  vec2 fw = max(fwidth(p), vec2(.0005)), q = mat2(.83, .56, -.56, .83) * p * vec2(1., 1.25) + id * 5.3; float nu = ns(q * 2.1) * .6 + ns(q * 5.3) * .3, ve = nu, fi = smoothstep(.05, .015, fw.y); // vetas largas en diagonal, finas y pocas
  float hi = pow(1. - abs(ns(vec2(q.x * .55, q.y * 2.3) + nu * .75) - .5) * 2., 30.) * .75 * fi * ns(q * 1.3 + 4.) + pow(1. - abs(ns(vec2(q.x * 1.1, q.y * 4.6) + 7. + nu * .9) - .5) * 2., 34.) * .28 * fi; float tono = .82 + .30 * h1(id + 4.); vec3 b = vec3(.052, .070, .100) * tono * (.75 + .6 * ve) + vec3(.150, .165, .185) * hi;
  float an = abs(g.x) + abs(g.y), ro = smoothstep(.080 + max(fw.x, fw.y), .078, an), li = max(max(fil(g.x, .0050, fw.x), fil(g.y, .0050, fw.y)), fil(an - .098, .0045, max(fw.x, fw.y))) * (1. - ro), bo = max(fil(p.y - .235, .010, fw.y), fil(p.y - .285, .004, fw.y)); float cl = max(max(ro * .82, li * .75), bo); vec3 pie = vec3(.31, .37, .46) * (.80 + .35 * ns(p * 21.)); b = mix(b, pie, cl);
  float cx = (fract(p.x / P + .5) - .5) * P, zo = exp(-max(0., p.y - .07) * 5.), foco = exp(-(cx * cx * 4. + (p.y - .95) * (p.y - .95) * 2.2)); vec3 col = b * (vec3(.42, .72, .98) * .85 + CAL * abre * (zo * 3.6 + foco * 2.2 + 1.5));
  // reflejo: la ciudad entera, borrosa y alargada, como en un piso recien pulido; los marcos la cortan
  float k = (${sn(dn)} - vW.z) / V.z, on = ns(vec2(p.x * 7., p.y * 3.)) - .5; vec3 H = vW + vec3(V.x, -V.y, V.z) * k; float hy = H.y - ${sn(pi)}, hx = H.x + avance + on * .012, dx = (fract(hx / P + .5) - .5) * P, mar1 = smoothstep(.055 + .03 * p.y, .02, abs(dx)); vec3 re = vec3(0.);
  for(int i = 0; i < 5; i++){ float q = float(i) - 2.; re += ciudad(vec3(H.x + on * .02, ${sn(pi)} + .10 + max(0., hy * 1.9 + q * (.05 + .10 * p.y)), ${sn(dn)}), vec3(V.x, 0., V.z), 2.2); } re *= .2; re = pow(re, vec3(1.25)) * vec3(1.5, 1.35, 1.35) * (1. - .75 * mar1);
  re += CAL * abre * exp(-pow((hy - .01) * 16., 2.)) * .5; float fre = .26 + .74 * pow(1. - max(0., -V.y), 4.); col += re * fre * 1.05 * (1. - .30 * cl);
  float so = exp(-dot((vW.xz - sitio) * vec2(1.7, 3.4), (vW.xz - sitio) * vec2(1.7, 3.4))) * sombra; col *= 1. - .5 * so; gl_FragColor = vec4(mar(col, vW), 1.); }`,rx=`precision highp float; varying vec3 vW; uniform float avance, P; ${Gs} ${jn}
void main(){ vec2 p = vec2(vW.x + avance, vW.z - (${sn(dn)})); float R = .20, a = smoothstep(R, R - .012, p.y), li = abs(fract(p.x / .108) - .5) * 2.; vec2 g = vec2((fract(p.x / P) - .5) * P, p.y - .46); float d = length(g), w = fwidth(d) + .002, fl = fwidth(p.x / .108) * 2.;
  float ve = ns(vec2(p.x * 60., p.y * 3.) + floor(p.x / .108) * 7.); vec3 no = vec3(.215, .140, .095) * (.75 + .5 * ve) * mix(1., .35, smoothstep(.90 - fl, .97, li)); vec3 col = no * (vec3(.10, .20, .34) + CAL * abre * (1.0 + 3.4 * exp(-max(0., p.y - R) * 5.) + 2.6 * exp(-d * 8.)));
  float ra = p.y / R; col = mix(col, mix(vec3(.10, .15, .21), mix(vec3(.74, .47, .28), vec3(1., .90, .74), ra * ra), abre), a); col *= 1. - .55 * smoothstep(.014, 0., abs(p.y - R - .008)); vec3 c = mix(mar(col, vW), col, .92 * a * abre); gl_FragColor = vec4(mix(c, mix(vec3(.12, .16, .2), vec3(1., .88, .68), abre), smoothstep(.026 + w, .026 - w, d)), 1.); }`,ax=`precision highp float; varying vec3 vW; uniform float avance, P, viY, viA; uniform sampler2D vinilo; ${Gs} ${Ic} ${jn}
void main(){ float X = vW.x + avance, k = floor(X / P), lx = X - (k + .5) * P, bo = P * .5 - .02 - abs(lx); vec3 V = vW - cameraPosition; float al = ${sn(fi)} - vW.y;
  vec3 c = CAL * abre * (exp(-al * 2.6) * .24 + exp(-al * 12.) * .24 + exp(-(vW.y - ${sn(pi)}) * 8.) * .07) + vec3(.30, .60, .95) * exp(-bo * 26.) * .05; // la luz del techo que se queda en el agua y el canto del vidrio. Sin rayitas: se veian pegadas
  vec2 rf = vec2(mod(X + V.x * .35, P) - P * .5, vW.y - .98); c += CAL * abre * (exp(-dot(rf * vec2(1., 2.2), rf * vec2(1., 2.2)) * 900.) * .30 + exp(-dot(rf, rf) * 60.) * .035); // reflejo de los focos del salon en el cristal
  float a = 0.; vec2 u = vec2(lx / ${sn(Qn.w)}, (vW.y - viY) / ${sn(Qn.h)}) + .5; float cu = mod(floor(k / ${Qn.cada}.), ${Qn.n}.); vec3 m = texture2D(vinilo, vec2(u.x, (clamp(u.y, 0., 1.) + ${Qn.n-1}. - cu) / ${Qn.n}.)).rgb;
  if(mod(k, ${Qn.cada}.) == 2. && u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.){ // pelicula esmerilada: deja pasar la luz de la ciudad, pero borrosa
    vec3 f = mix(ciudad(vW, V, 5.2), vec3(.66, .84, .98), .40) + (ns(vW.xy * 160.) - .5) * .018; f = mix(f, vec3(.97, .985, 1.), m.g); f = mix(f, cu > 1.5 ? vec3(.07, .96, .90) : vec3(.70, .97, .16), m.b); a = max(m.r, max(m.g, m.b)) * viA; c = c * (1. - a * .7) + f * a * mix(.50, 1., abre); }
  gl_FragColor = vec4(c, a); }`,ox="attribute float ix; uniform float P, avance, total, paso, vel; varying vec2 v; varying float vx; void main(){ v = uv; vec3 p = position; float x = mod(ix * P * paso - avance * vel + total * .5, total * paso) - total * .5; vx = x; p.x += x; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",lx=`precision highp float; varying vec2 v; varying float vx; uniform float t, abre; ${jn} void main(){ float a = pow(max(0., sin(v.x * 3.1416)), 2.) * pow(v.y, 1.4) * (.35 + .9 * ns(vec2(v.x * 7. + vx * 3., t * .13)) * ns(vec2(v.x * 15. - t * .1, vx))); gl_FragColor = vec4(vec3(.50, .78, .98) * a * .06 * (.25 + .75 * abre), 1.); }`,cx="attribute float s; uniform float px, avance, t, foco; varying float a; void main(){ vec3 p = position; p.x = mod(p.x - avance * 1. + 5., 10.) - 5.; p.y += .05 * sin(t * .5 + s * 40.); p.y = mod(p.y - t * .012 * s + .7, 2.6) - .7; vec4 m = viewMatrix * vec4(p, 1.); float d = -m.z, b = abs(d - foco); gl_PointSize = px * (.010 + .006 * s + b * .0085) / d; a = (.30 + .5 * s) / (1. + b * b * 5.) * smoothstep(.3, .9, d) * smoothstep(5., 3.6, abs(p.x)); gl_Position = projectionMatrix * m; }",ux="precision highp float; varying float a; uniform float abre; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.50, .78, .95) * smoothstep(1., .25, r) * a * mix(.35, 1., abre), 1.); }",hx=`attribute vec4 f; uniform float t, avance, aba, esc; uniform vec3 cen; varying vec3 vN, vW; varying float vs, vb;
vec3 cam(float s){ return vec3(.52 * sin(s * .30) + .10 * sin(s * .67 + 1.), .13 * sin(s * .43 + .6) + .04 * sin(s * 1.0), .50 * cos(s * .30) - .10); }
void main(){ float s = t * .8 - f.w * 1.25; vec3 c = cam(s), d = normalize(cam(s + .06) - c + vec3(.05, 0., 0.)); d.y *= .7; d = normalize(d); vec3 l = normalize(cross(vec3(0., 1., 0.), d)), u = cross(d, l); float ap = aba * (1. + .30 * sin(t * .37)); vec3 o = f.xyz * vec3(.33, .23, .30) * ap + .012 * vec3(sin(t * 1.3 + f.w * 50.), sin(t * 1.1 + f.w * 70.), cos(t * 1.2 + f.w * 60.));
  vec3 p = position; float w = sin(p.x * 3.2 - t * (11. + f.w * 4.) + f.w * 90.) * .16 * (.55 - p.x); p.z += w; float e = esc * (.75 + .5 * fract(f.w * 17.)); vec3 W = cen + c + l * o.x + u * o.y + d * o.z + (d * p.x + u * p.y + l * p.z) * e; vec3 n = normal; vN = normalize(d * n.x + u * n.y + l * n.z); vW = W; vs = p.x; vb = p.y; gl_Position = projectionMatrix * viewMatrix * vec4(W, 1.); }`,dx=`precision highp float; varying vec3 vN, vW; varying float vs, vb; ${Gs} void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); if(dot(N, V) < 0.) N = -N; float lo = smoothstep(.12, -.10, vb); vec3 b = mix(vec3(.050, .150, .235), vec3(.50, .74, .88), lo * .85); float br = pow(max(0., dot(reflect(-V, N), normalize(vec3(.1, 1., .35)))), 9.); vec3 c = b * (.45 + .75 * max(0., N.y) + .25 * abs(N.z)) + vec3(.60, .85, 1.) * br * .70 + CAL * abre * (br * .45 + pow(max(0., N.y), 2.) * .16); c = mix(c, vec3(.02), smoothstep(.03, .02, length(vec2(vs - .36, vb - .02)))); gl_FragColor = vec4(mar(c, vW), 1.); }`;function fx(){let i=[],n=[],s=[];for(let o=0;o<=9;o++){let l=o/9,c=.5-l*.82,u=Math.pow(Math.sin(Rr*Math.min(1,.06+l*.9)),.8)*.135;for(let d=0;d<8;d++){let h=d/8*2*Rr;n.push(c,Math.sin(h)*u,Math.cos(h)*u*.46)}}for(let o=0;o<9;o++)for(let l=0;l<8;l++){let c=o*8+l,u=o*8+(l+1)%8;s.push(c,c+8,u,u,c+8,u+8)}let r=n.length/3;n.push(-.29,0,0,-.5,.15,0,-.42,0,0,-.5,-.15,0,.1,.125,0,-.12,.1,0,-.1,.185,0),s.push(r,r+1,r+2,r,r+2,r+3,r+4,r+6,r+5);let a=new Dt;return a.setAttribute("position",new vt(n,3)),a.setIndex(s),a.computeVertexNormals(),a}function zh(i,e){let t=new Xn,n=new Kt(33,1,.05,60),s=20,r=(ee,re,ve)=>({value:new k(ee,re,ve)}),a={t:{value:0},abre:{value:1},avance:{value:0},corre:{value:0},agua:{value:new it(.04,.205,.375)},niebla:{value:new Xe(2.1,.11)},foto:{value:null},vista:{value:new ft(.68,.135,.165,.24)},P:{value:Ui},total:{value:s*Ui}},o=ee=>(ee.frustumCulled=!1,ee),l=ee=>new qn(Float32Array.from({length:ee},(re,ve)=>ve),1),c=(ee,re)=>{let ve=new ji;ve.index=ee.index;for(let Ue in ee.attributes)ve.setAttribute(Ue,ee.attributes[Ue]);return ve.setAttribute("ix",l(re)),ve.instanceCount=re,ve},u=(ee,re,ve,Ue,Oe,tt=0)=>{let pe=o(new At(ee,Oe));return pe.position.set(re,ve,Ue),pe.renderOrder=tt,t.add(pe),pe},d=(ee,re={},ve={})=>Gt({uniforms:{...a,...re},vertexShader:ex,fragmentShader:ee,...ve}),h={value:new ft(0,0,0,0)};u(new kt(34,9),0,2.6,dn-1.2,d(tx,{detras:h},{depthWrite:!1}),.3);let m=u(new kt(34,9).rotateX(-Rr/2),0,pi,dn+4.5,d(sx,{sombra:{value:1},sitio:{value:new Xe}}),.1);u(new kt(34,9).rotateX(Rr/2),0,fi,dn+4.5,d(rx),.2),u(c(Oh(Q0()),s),0,0,0,Gt({uniforms:a,vertexShader:nx,fragmentShader:ix}));let x={vinilo:{value:null},viY:{value:.9},viA:{value:1}};u(new kt(34,fi-pi),0,(fi+pi)/2,dn+.012,d(ax,x,{bruma:.74,animal:!1,transparent:!0,premultipliedAlpha:!0,depthWrite:!1})),u(c(new kt(.62,4.6).applyMatrix4(new _t().makeShear(0,0,.28,0,0,0)).translate(.2,1.35,-.9),9),0,0,0,Gt({...Bh,uniforms:{...a,total:{value:9*Ui},paso:{value:1.31},vel:{value:.82}},vertexShader:ox,fragmentShader:lx,side:It}),1);let y=e?150:320,f=new Dt,g=new Float32Array(y*3),A=new Float32Array(y);for(let ee=0;ee<y;ee++)g.set([Math.random()*10-5,Math.random()*2.6-.7,Math.random()*3.6-1.9],ee*3),A[ee]=Math.random();f.setAttribute("position",new Pt(g,3)),f.setAttribute("s",new Pt(A,1));let C=o(new Ji(f,Gt({...Bh,uniforms:{...a,px:{value:800},foco:{value:2.4}},vertexShader:cx,fragmentShader:ux})));C.renderOrder=6,t.add(C);let T=e?90:170,E=c(fx(),T),S=new Float32Array(T*4);for(let ee=0;ee<T;ee++){let re,ve,Ue;do re=Math.random()*2-1,ve=Math.random()*2-1,Ue=Math.random()*2-1;while(re*re+ve*ve+Ue*Ue>1);S.set([re,ve,Ue,Math.random()],ee*4)}E.setAttribute("f",new qn(S,4));let p=o(new At(E,Gt({bruma:.3,uniforms:{...a,aba:{value:1},esc:{value:.085},cen:{value:new k}},vertexShader:hx,fragmentShader:dx,side:It})));p.visible=!1,t.add(p);let b=.84,F={cria:.96,explorador:1,cazador:1.04,depredador:1.02,gran_blanco:1.05,ballena:1.1,alfa:1.13},R={},D=null,$=1,U=1,H=null,q=null,z=null,V=1,j=0,O={x:-2.4,vel:1,ars:0},X=new k,fe=new k,de=new k,Ve="",Q=-1.5,ye=ee=>-.012+.036*Math.sin(ee*.19)+.018*Math.sin(ee*.41+2);async function Pe(ee){if(R[ee])return R[ee];let[re,ve]=await Promise.all([i(`tib-${ee}.webp`),i(`vol-${ee}.png`)]),Ue=zo(ee,re,ve.image,ko[ee],e?.62:1);return Ue.malla.visible=!1,Ue.malla.renderOrder=3,Ue.u.agua.value.copy(a.agua.value),Ue.u.niebla.value.set(2.2,.16),Ue.u.salon.value.set(1,0,Ui),t.add(Ue.malla),R[ee]=Ue}return{c:a,est:O,cam:n,get tib(){return D},get listo(){return!!H},async prepara(ee){if(!a.foto.value){let[re,ve]=await Promise.all([i("salon.webp"),i("vinilos.webp")]);re.colorSpace=ve.colorSpace=Vt,ve.anisotropy=8,re.wrapS=Ss,a.foto.value=re,x.vinilo.value=ve}ee.animal&&await Pe(ee.animal)},async entrar(ee,re,ve=!1,Ue=!1){await this.prepara(ee);for(let Oe in R)R[Oe].malla.visible=!1;D=ee.animal?R[ee.animal]:null,D&&(D.malla.visible=!0,D.u.escan.value=ee.id==="lab"?1:0,D.tam=(F[ee.animal]||1)*b,D.id=ee.animal),p.visible=ee.id==="gratis",O.x=ve||Ue?ye(a.t.value):-2.7,O.ars=ve?1:0,z=null,a.avance.value=(Qn.cada*j+++2.5)*Ui-2.1,V=re?1:0,a.abre.value=V,D&&(D.u.luzT.value=re?1:0)},abrir(ee){V=ee?1:0},abierto:()=>a.abre.value,tam(ee,re,ve){$=ee,U=re,n.aspect=ee/re,C.material.uniforms.px.value=re*ve,z=null},cuadro(ee,re,ve,Ue,Oe,tt,pe){if(Ue&&Ue.w&&(H=Ue),!H)return!1;let xe=!1,ke=(me,se,qe,Re=.0015)=>Math.abs(se-me)<Re?se:(xe=!0,Rc(me,se,re,qe));q||(q={...H});for(let me of["x","y","w","h"])q[me]=Math.abs(q[me]-H[me])>400?H[me]:ke(q[me],H[me],5,.4);O.ars=ke(O.ars,Oe,2.2);let Te=O.ars,$e=D?D.tam:.95*b,Ge=Math.tan(n.fov*Rr/360),mt=1.34*$e/(2*Ge*n.aspect*q.w/$),De=.95*$e/(2*Ge*q.h/U),Ke=Math.min(5.2,Math.max(1.55,mt,De))*Cr(1,.92,Te);if(!z){let me=q.y+6+Qn.h*U/(4*Ge*(Ke-dn));x.viY.value=Math.min(fi-.12-Qn.h/2,Math.max(.1,Pc+((q.y+q.h/2-me)/U*2*Ge+(.035-Pc)/Ke)*(Ke-dn)))}z=ke(z||Ke,Ke,4),O.z=z;let ut=((q.x+q.w/2)/$*2-1)*(1-Te),at=(1-(q.y+q.h/2)/U*2)*(1-Te*.5);n.position.set(tt.x*.16,Pc-tt.y*.07+Te*.06,z),n.lookAt(tt.x*.04,.035+Te*.05,0),n.updateProjectionMatrix(),n.projectionMatrix.elements[8]=-ut,n.projectionMatrix.elements[9]=-at,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n.updateMatrixWorld(),x.viA.value=Math.max(0,1-Te*1.6),a.vista.value.x=Cr(n.aspect<1?.575:.68,.5,Te),a.niebla.value.x=z-.35,C.material.uniforms.foco.value=z,a.t.value=ee,a.abre.value=ke(a.abre.value,V,1.1);let N=D?Ec[D.id]:{f:.5},st=D?.8+.3*Math.sin(ee*.23)*Math.sin(ee*.37+1)+.12*Math.sin(ee*.9):.7,He=N.f*.62*$e*(.45+.55*st)*(1-.55*Te);if(O.vel=Rc(O.vel,He,ve,1.4),a.avance.value+=O.vel*ve,a.corre.value=.06*Math.sin(a.avance.value*.045),D){let me=D.malla,se=.85,qe=z-Q;O.x=Rc(O.x,ye(ee),ve,O.x<-.4?1.5:.8),st+=Math.max(0,-.25-O.x)*.35,fe.set(O.x*$e,.015+.03*Math.sin(ee*.31)+.012*Math.sin(ee*.77),0);let Re=$e*se*U/(2*Ge*qe),Ie=pe.der-($>U?84:30)-Re*.54;de.set(Ie/$*2-1,1-pe.y/U*2,.5).unproject(n).sub(n.position),X.copy(n.position).addScaledVector(de,(Q-n.position.z)/de.z);let w=[Ie|0,pe.y|0].join();w!==Ve&&(Ve=w,xe=!0),me.position.lerpVectors(fe,X,Te),me.rotation.set(me.rotation.x+.03*Math.sin(ee*.27),Cr(-.1+.07*Math.sin(ee*.21)+tt.x*.05,-.16,Te),Cr(.022*Math.cos(ee*.31),.05,Te)),me.scale.setScalar($e*Cr(1,se,Te)),D.u.velo.value=Math.max(Math.min(.9,Math.max(0,-.5-O.x)*.5),.46*Te),D.nadar(ee,ve,Math.max(.25,Math.min(1.35,st)),.12*Math.sin(ee*.21+.8)),D.u.luzT.value=a.abre.value,D.u.niebla.value.x=z-.15,D.u.salon.value.set(a.abre.value,a.avance.value,Ui),m.material.uniforms.sitio.value.set(me.position.x+.05,me.position.z),m.material.uniforms.sombra.value=.85*a.abre.value}else m.material.uniforms.sombra.value=0;{let me=D?D.malla.position:{x:-.04,y:.02,z:0},se=(z-dn+1.2)/(z-me.z),qe=n.position;h.value.set(qe.x+(me.x-qe.x)*se,qe.y+(me.y-qe.y)*se,.42*(1-Te),0)}if(p.visible){let me=p.material.uniforms;me.cen.value.set(-.04,.02+Te*.25,-.1-Te*1.4),me.aba.value=1.15,me.esc.value=.076}return xe},pinta(ee){ee.render(t,n)}}}var Nn="#36A9E8",Dn="#8CCCF4",ei="#ffffff",Et="#2fd6a0",fn="#ff6f82",mi="#F0B23D",Vo="rgba(140,204,244,.16)",Vh="rgba(190,214,236,.72)",ti=i=>i-Math.floor(i),Ht=i=>ti(Math.sin(i*127.1+11.7)*43758.5453),Fi=i=>i*i*(3-2*i),Pr=Math.PI*2,Ot=i=>{let e=Math.floor(i),t=Fi(ti(i));return Ht(e)*(1-t)+Ht(e+1)*t},Zt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gi=(i,e,t)=>i+(e-i)*t,Go=(i,e=0)=>.5+.34*(Ot(i*.11+e)-.5)*2+.2*(Ot(i*.33+e*3+50)-.5)+.1*(Ot(i*.9+e+90)-.5);function px(i,e,t,n,s=0){let r=Math.max(1,e/320),a={g:i,w:e,h:t,t:n,L:r,v:s,lin(o,l,c=1.6,u){i.beginPath(),o.forEach((d,h)=>h?i.lineTo(d[0]*e,d[1]*t):i.moveTo(d[0]*e,d[1]*t)),i.strokeStyle=l,i.lineWidth=c*r,i.lineJoin=i.lineCap="round",i.setLineDash(u?u.map(d=>d*r):[]),i.stroke(),i.setLineDash([])},caja(o,l,c,u,d,h=2,m){i.beginPath(),i.roundRect(o*e,l*t,Math.max(0,c*e),Math.max(0,u*t),h*r),d&&(i.fillStyle=d,i.fill()),m&&(i.strokeStyle=m,i.lineWidth=r,i.stroke())},pun(o,l,c,u,d){i.beginPath(),i.arc(o*e,l*t,Math.max(0,c*r),0,Pr),u&&(i.fillStyle=u,i.fill()),d&&(i.strokeStyle=d,i.lineWidth=1.2*r,i.stroke())},txt(o,l,c,u=Vh,d=10,h="left",m=600){i.font=`${m} ${d*r}px Inter,system-ui,sans-serif`,i.textAlign=h,i.textBaseline="middle",i.fillStyle=u,i.fillText(o,l*e,c*t)},area(o,l,c,u=1){let d=i.createLinearGradient(0,Math.min(...o.map(h=>h[1]))*t,0,u*t);d.addColorStop(0,l),d.addColorStop(1,c),i.beginPath(),i.moveTo(o[0][0]*e,u*t),o.forEach(h=>i.lineTo(h[0]*e,h[1]*t)),i.lineTo(o.at(-1)[0]*e,u*t),i.fillStyle=d,i.fill()},rejilla(o=6,l=4){i.strokeStyle="rgba(140,204,244,.09)",i.lineWidth=r,i.beginPath();for(let c=1;c<o;c++)i.moveTo(c/o*e,0),i.lineTo(c/o*e,t);for(let c=1;c<l;c++)i.moveTo(0,c/l*t),i.lineTo(e,c/l*t);i.stroke()},brillo(o,l,c){i.save(),i.shadowColor=o,i.shadowBlur=l*r,c(),i.restore()},velas({n:o=26,x0:l=.03,x1:c=.9,y0:u=.14,y1:d=.84,s:h=0,v:m=.55,al:x=1}={}){let y=n*m,f=Math.floor(y),g=ti(y),A=(c-l)/o,C=E=>gi(d,u,Zt(E)),T=[];i.save(),i.globalAlpha=x;for(let E=-1;E<o;E++){let S=f+E,p=Go(S,h),b=Go(S+1,h),F=E===o-1,R=l+(E+1-g)*A;F&&(b=gi(p,b,g)+.012*Math.sin(n*5)*(1-g));let D=F?g:1,$=Math.max(p,b)+Ht(S+7)*.05*D,U=Math.min(p,b)-Ht(S+3)*.05*D,H=b>=p?Et:fn;if(R<l-A*.4){T.push([R,C(b)]);continue}i.fillStyle=H,i.globalAlpha=x*.8,i.fillRect((R+A*.5)*e-.5*r,C($)*t,r,(C(U)-C($))*t),i.globalAlpha=x;let q=C(Math.max(p,b))*t,z=C(Math.min(p,b))*t;i.fillRect((R+A*.18)*e,q,A*.64*e,Math.max(1.5*r,z-q)),T.push([R+A*.5,C(b)])}return i.restore(),T},precio(o,l=Nn){a.lin([[0,o],[.9,o]],l,1,[3,4]),a.caja(.905,o-.045,.085,.09,l,2.5),a.lin([[.925,o],[.97,o]],"#04101f",2.2)}};return a}var kh=(i,e=5)=>i.map((t,n)=>{let s=i.slice(Math.max(0,n-e+1),n+1);return[t[0],s.reduce((r,a)=>r+a[1],0)/s.length]}),mx=(i,e,t,n,s,r=5)=>{let a=r/320,o=a*i.w/i.h;i.lin([[e-a*.7,t+o*.5*n],[e,t-o*.5*n],[e+a*.7,t+o*.5*n]],s,2)},gx=["BTC","ETH","SOL","XRP","BNB","DOGE","ADA","LINK","AVAX","SUI","TON","LTC"],Ho={"grafico pro"(i){i.rejilla();let e=i.velas({n:30});i.lin(kh(e,7),mi,1.5),i.lin(kh(e,3),Nn,1.5);let t=.18+.55*Ot(i.t*.22),n=ti(i.t*.55),s=Math.floor(i.t*.55),r=Zt((t-e[1][0])/.029+1,0,29.9),a=Math.floor(r),o=[t,gi(e[a][1],e[a+1][1],Fi(r-a))];i.lin([[o[0],.03],[o[0],.97]],"rgba(214,226,240,.42)",1,[3,3]),i.lin([[0,o[1]],[.9,o[1]]],"rgba(214,226,240,.42)",1,[3,3]);for(let l=0;l<31;l++){let c=Ht(l+s)*.09*(l===30?n:l?1:1-n);i.caja(.03+(l-n)*.029,1-c,.018,c,"rgba(140,204,244,.20)",.5)}i.precio(e.at(-1)[1])},"lectura del mercado"(i){let e=Math.PI*(1.5+.36*Math.sin(i.t*.5)+.05*Math.sin(i.t*1.7)),t=i.g,n=.5*i.w,s=.74*i.h,r=.52*i.h;for(let a=0;a<24;a++){let o=a/23,l=Math.PI*(1+o);t.beginPath(),t.arc(n,s,r,l-.045,l+.045),t.strokeStyle=o<.4?fn:o>.6?Et:Dn,t.globalAlpha=gi(.32,1,Fi(Zt((.24-Math.abs(l-e))/.14))),t.lineWidth=.11*i.h,t.lineCap="butt",t.stroke()}t.globalAlpha=1,t.beginPath(),t.moveTo(n,s),t.lineTo(n+Math.cos(e)*r*.78,s+Math.sin(e)*r*.78),t.strokeStyle=ei,t.lineWidth=3*i.L,t.lineCap="round",t.stroke(),i.pun(.5,.74,5,ei),i.txt("BAJA",.13,.86,fn,11,"center"),i.txt("SUBE",.87,.86,Et,11,"center")},"olfato del cazador"(i){i.caja(0,.04,1,.2,"rgba(255,111,130,.13)",0),i.caja(0,.76,1,.2,"rgba(47,214,160,.13)",0),i.lin([[0,.24],[1,.24]],fn,1,[4,4]),i.lin([[0,.76],[1,.76]],Et,1,[4,4]),i.txt("70",.965,.19,fn,9,"right"),i.txt("30",.965,.81,Et,9,"right");for(let e=0;e<24;e++){let t=.05+.87*((e*.618+.1)%1),n=.5+.85*(Ot(e*7.3+i.t*.1)-.5),s=Zt(1-n,.08,.92),r=s<.24?fn:s>.76?Et:Dn,a=e<12;i.g.globalAlpha=a?1:.55,i.pun(t,s,a?4.2:2.6,r),a&&i.txt(gx[e],t,s-.075,ei,8.5,"center")}i.g.globalAlpha=1},"panel de la guarida"(i){[[.03,.06,.45,.5],[.51,.06,.22,.5],[.76,.06,.21,.5],[.03,.62,.28,.32],[.34,.62,.28,.32],[.65,.62,.32,.32]].forEach((t,n)=>{i.caja(...t,"rgba(54,169,232,.10)",4,"rgba(140,204,244,.35)")}),i.g.save(),i.g.beginPath(),i.g.rect(.03*i.w,.06*i.h,.45*i.w,.5*i.h),i.g.clip(),i.velas({n:16,x0:.045,x1:.46,y0:.14,y1:.5,s:3}),i.g.restore();for(let t=0;t<5;t++)i.caja(.53,.14+t*.08,.18*(.3+.7*Ot(t*9+i.t*.4)),.035,t%2?Nn:Dn,1.5);i.g.beginPath(),i.g.arc(.865*i.w,.31*i.h,.15*i.h,-1.57,-1.57+Pr*(.55+.2*Math.sin(i.t*.5))),i.g.strokeStyle=Et,i.g.lineWidth=5*i.L,i.g.stroke(),[[.045,5],[.355,21]].forEach(([t,n],s)=>{let r=Array.from({length:18},(a,o)=>[t+o*.0147,.88-.2*Ot(o*.4+n+i.t*.5)]);i.area(r,s?"rgba(47,214,160,.4)":"rgba(54,169,232,.45)","rgba(0,0,0,0)",.94),i.lin(r,s?Et:Dn,1.5)});for(let t=0;t<9;t++){let n=Ot(t*3.1+i.t*.5);i.caja(.67+t*.032,.9-n*.22,.018,n*.22,t%3?Nn:Et,1)}},"bitacora del cazador"(i){let e=i.t*1.8%34,t=1-Fi(Zt((e-30)/4));for(let l=0;l<28;l++){let c=l%7,u=l/7|0,d=Ht(l+5),h=l<4?1:Fi(Zt((4+e-l)/1.5))*t,m=d>.42?Et:d>.16?fn:Vo;i.g.globalAlpha=gi(.1,.35+.6*Ht(l*3),h),i.caja(.04+c*.068,.1+u*.21,.056,.17,m,2.5)}i.g.globalAlpha=1;let n=0,s=Array.from({length:28},(l,c)=>(n+=Ht(c+5)>.42?Ht(c)*.8:-Ht(c)*.7,[.56+c*.0148,.84-n*.085])),r=Zt(3+e,0,27),a=Math.floor(r),o=s.slice(0,a+1);a<27&&o.push([gi(s[a][0],s[a+1][0],r-a),gi(s[a][1],s[a+1][1],r-a)]),i.g.globalAlpha=Math.min(t,Zt(e/2)),i.area(o,"rgba(47,214,160,.42)","rgba(47,214,160,0)",.92),i.lin(o,Et,2),i.brillo(Et,8,()=>i.pun(...o.at(-1),3.4,ei)),i.g.globalAlpha=1,i.lin([[.55,.92],[.97,.92]],Vo,1)},"brujula del oceano"(i){["5m","15m","1H","4H","1D","1S"].forEach((e,t)=>{let n=.12+t*.152,s=Zt((Ot(t*5.3+i.t*.16)-.5)*2.4,-1,1),r=s>0?Et:fn;i.txt(e,.06,n,Vh,10.5),i.caja(.17,n-.03,.66,.06,Vo,3);let a=Math.abs(s)*.33;i.caja(s>0?.5:.5-a,n-.03,a,.06,r,3),i.lin([[.5,n-.055],[.5,n+.055]],"rgba(255,255,255,.55)",1.2),i.g.globalAlpha=Zt(Math.abs(s)*6),mx(i,.92,n,s>0?1:-1,r,7),i.g.globalAlpha=1})},"barreras de coral"(i){i.rejilla();for(let[r,a]of[[.2,fn],[.8,Et]])i.caja(0,r-.055,.9,.11,a===fn?"rgba(255,111,130,.20)":"rgba(47,214,160,.20)",0),i.lin([[0,r],[.9,r]],a,1.6);let e=r=>.5-.245*Math.sin(r)-.035*Math.sin(r*3.1),t=Array.from({length:70},(r,a)=>[a/69*.84,e(a*.155+i.t*.8)]);i.lin(t,ei,2);let n=t.at(-1);i.brillo(Dn,10,()=>i.pun(...n,4,ei));let s=Fi(Zt((Math.abs(n[1]-.5)-.22)/.03));if(s){let r=ti(i.t*1.2);i.g.globalAlpha=(1-r)*Zt(r*6)*s*(.4+.5*i.v),i.pun(...n,5+r*(11+9*i.v),null,n[1]<.5?fn:Et),i.g.globalAlpha=1}i.precio(n[1])},vmc(i){i.lin([[0,.5],[1,.5]],Vo,1);let e=(s,r)=>.5-.3*Math.sin(s*.13+i.t*.7+r)*(.6+.4*Ot(s*.06+i.t*.1)),t=Array.from({length:70},(s,r)=>[r/69,e(r,0)]),n=Array.from({length:70},(s,r)=>[r/69,e(r,-.55)]);i.area(t,"rgba(54,169,232,.45)","rgba(54,169,232,.03)",.5),i.lin(n,"rgba(140,204,244,.6)",1.6),i.lin(t,Nn,2.2);for(let s=1;s<70;s++){let r=t[s-1][1]-n[s-1][1],a=t[s][1]-n[s][1];if(r*a>=0)continue;let o=r/(r-a),l=[gi(t[s-1][0],t[s][0],o),gi(t[s-1][1],t[s][1],o)],c=l[1]>.5?Et:fn;i.brillo(c,10,()=>i.pun(...l,4.4,c))}},"ojo del depredador"(i){let e=i.g,t=.5*i.w,n=.5*i.h,s=.3+.05*Math.sin(i.t*.6),r=Math.pow(Math.max(0,Math.sin(i.t*.55)),20+40*i.v),a=i.h*s*(1-r*.92),o=Math.sin(i.t*.37)*.06*i.w;e.save(),e.beginPath(),e.moveTo(.1*i.w,n),e.quadraticCurveTo(t,n-a*2,.9*i.w,n),e.quadraticCurveTo(t,n+a*2,.1*i.w,n),e.closePath(),e.strokeStyle=Dn,e.lineWidth=2*i.L,e.stroke(),e.clip();let l=.29*i.h,c=e.createRadialGradient(t+o,n,0,t+o,n,l);c.addColorStop(0,"#04101f"),c.addColorStop(.32,"#04101f"),c.addColorStop(.36,mi),c.addColorStop(.62,Nn),c.addColorStop(1,"rgba(7,21,43,.6)"),e.fillStyle=c,e.beginPath(),e.arc(t+o,n,l,0,Pr),e.fill();for(let d=0;d<40;d++){let h=d/40*Pr;e.beginPath(),e.moveTo(t+o+Math.cos(h)*l*.38,n+Math.sin(h)*l*.38),e.lineTo(t+o+Math.cos(h)*l*(.75+.2*Ht(d)),n+Math.sin(h)*l*(.75+.2*Ht(d))),e.strokeStyle="rgba(255,255,255,.18)",e.lineWidth=i.L,e.stroke()}e.fillStyle="#02060f",e.beginPath(),e.ellipse(t+o,n,l*.1,l*.34,0,0,Pr),e.fill(),e.restore();let u=ti(i.t*.16);e.globalAlpha=Math.sin(u*Math.PI),i.lin([[.04,u],[.96,u]],"rgba(54,169,232,.6)",1.2),e.globalAlpha=1},matrix(i){for(let n=0;n<22;n++){let s=.5+Ht(n)*.9,r=ti(i.t*s*.2+Ht(n+40))*20-1.5;for(let a=0;a<11;a++){let o=r-a,l=.03+n*.0427,c=.05+a*.083,u=o<0?Fi(Zt(1+o/1.5)):1-Zt(o/6.5),d=o<0?u:1-Fi(Zt(o/1.6));i.g.globalAlpha=.13,i.caja(l,c,.026,.052,Dn,1),u&&(i.g.globalAlpha=u,i.caja(l,c,.026,.052,Ht(n*9+a)>.5?Nn:Et,1),i.g.globalAlpha=d*(.55+.35*i.v),i.caja(l,c,.026,.052,ei,1))}}i.g.globalAlpha=1},"zonas de carnada"(i){i.rejilla();for(let t=0;t<6;t++){let n=t%2,s=n?.1+(t>>1)*.12:.9-(t>>1)*.12,r=.1+Ht(t)*.34,a=.35+.4*Ot(t*4+i.t*.4);i.g.globalAlpha=a,i.caja(r,s-.04,.9-r,.08,n?fn:Et,3)}i.g.globalAlpha=1;let e=i.velas({n:24,y0:.36,y1:.66,s:14});i.precio(e.at(-1)[1])},"marea de liquidaciones"(i){xx(i,30,!0)},"corrientes cruzadas"(i){for(let e=0;e<9;e++){let t=Array.from({length:44},(n,s)=>[s/43,.1+e*.1+.09*Math.sin(s*.16+e*.5+i.t*.5)+.03*Math.sin(s*.37-i.t*.7)]);if(i.lin(t,e%3?"rgba(54,169,232,.55)":"rgba(47,214,160,.6)",1.6),e%3===1){let n=t[Math.floor(10+24*Ht(e))],s=i.g,r=(5+Math.sin(i.t*2+e))*i.L;s.save(),s.translate(n[0]*i.w,n[1]*i.h),s.rotate(Math.PI/4),s.fillStyle=mi,s.shadowColor=mi,s.shadowBlur=10*i.L,s.fillRect(-r/2,-r/2,r,r),s.restore()}}},"ecosonda de liquidez"(i){let t=Math.floor(i.t*14),n=ti(i.t*14);for(let s=0;s<=90;s++){let r=t+s,a=(s-n)/90,o=.62+.16*(Ot(r*.05)-.5)*2+.04*Ot(r*.3);i.g.globalAlpha=.85,i.caja(a,o,.012,1-o,"rgba(54,169,232,.55)",0),i.caja(a,o,.012,.018,Dn,0);for(let l=0;l<3;l++){let c=Ot(r*.13+l*40);c>.6&&(i.g.globalAlpha=(c-.6)*2.4,i.caja(a,.12+l*.15+.05*Ot(r*.1+l),.012,.06,l===1?mi:Et,0))}}i.g.globalAlpha=1,i.lin([[.99,0],[.99,1]],ei,1.5)},"laboratorio submarino"(i){for(let e=0;e<4;e++){let t=.04+e%2*.3,n=.06+(e>>1)*.46;i.g.save(),i.g.beginPath(),i.g.roundRect(t*i.w,n*i.h,.27*i.w,.42*i.h,4*i.L),i.g.clip();for(let s=0;s<7;s++)i.g.globalAlpha=.15+.6*Ot(s*3+e*20+i.t*.4),i.caja(t,n+s*.06,.27,.05,[Nn,Et,mi,Dn][e],0);i.g.restore(),i.caja(t,n,.27,.42,null,4,"rgba(140,204,244,.35)")}i.g.globalAlpha=1;for(let e=0;e<4;e++){let t=.3+.6*Ot(e*13+i.t*.2);i.caja(.69+e*.07,.94-t*.84,.045,t*.84,[Nn,Et,mi,Dn][e],3)}}};function xx(i,e,t){let r=i.t*1.3,a=Math.floor(r),o=t?.74:.9;for(let c=0;c<17;c++)for(let u=-1;u<40;u++){let d=Math.pow(Ot((a+u)*.06+c*7.7+e),3)*(Math.abs(c-8)>2?1:.25);if(d<.05)continue;i.g.globalAlpha=Zt(d*1.5),i.g.fillStyle=d>.52?mi:d>.28?Et:Nn;let h=Math.round(Math.max(0,u-ti(r)+1)/40*o*i.w),m=Math.round(Math.min(40,u-ti(r)+2)/40*o*i.w);i.g.fillRect(h,Math.round(c/17*i.h),m-h,Math.round(i.h/17)-1)}if(i.g.globalAlpha=1,t)for(let c=0;c<17;c++){let u=.03+.2*Ot(c*2.3+e+i.t*.2);i.caja(.76,c/17+.008,u,.04,Math.abs(c-8)>5?mi:Nn,1)}let l=Array.from({length:50},(c,u)=>[u/49*o,.5-.28*(Go(u*.5+r*.5,e+5)-.5)]);i.lin(l,ei,2),i.pun(...l.at(-1),3.6,ei)}Ho["comparacion de mapas"]=Ho["laboratorio submarino"];var vx=i=>{i.rejilla();let e=Array.from({length:60},(t,n)=>[n/59,.55-.5*(Go(n*.4+i.t,4)-.5)]);i.area(e,"rgba(54,169,232,.42)","rgba(54,169,232,0)",1),i.lin(e,Dn,2)},_x=i=>i.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9 ]/g,"").trim();function Gh(i,e,t,n=0){let s=Ph(i),r=i.width,a=i.height;s.setTransform(1,0,0,1,0,0),s.globalAlpha=1,s.clearRect(0,0,r,a),(Ho[_x(e)]||vx)(px(s,r,a,t,n))}var Tb=Object.keys(Ho);var yx="/assets/img/guarida3d/",bx="?v=6",Xh=matchMedia("(prefers-reduced-motion:reduce)"),Mx=matchMedia("(hover:hover)"),yn=Xh.matches;Xh.addEventListener("change",i=>{yn=i.matches});var Sx={mapa:'<path d="M3 17c4 0 4-10 9-10s5 6 9 6"/><circle cx="3" cy="17" r="1.5"/><circle cx="21" cy="13" r="1.5"/>',sala:'<path d="M2 13c4-5 9-6 14-3l5-4-1 6 1 5-5-3c-5 3-10 2-14-1z"/><path d="M10 8l2-4 2 5"/>',herr:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 2 2 4-4"/>',registro:'<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>',atras:'<path d="M15 5l-7 7 7 7"/>',sig:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',candado:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',abierto:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/>',prueba:'<path d="M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 3h8M7.5 15h9"/>',subir:'<path d="M4 17l6-6 4 4 6-8M15 7h5v5"/>',ojo:'<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.500"/>'},Ct=i=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${Sx[i]}</svg>`,Un=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Oi=i=>"$"+Math.round(i).toString().replace(/\B(?=(\d{3})+$)/g,"."),Lc={lee(i){try{return JSON.parse(localStorage.getItem(i))||{}}catch{return{}}},pon(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},Wo=Mt.filter(i=>i.i!=null),Wt=i=>Mt.findIndex(e=>e.id===i),Hh="/assets/img/rangos/";async function wx(i,e){let t=i.attachShadow({mode:"open"});Ac(),t.innerHTML=`<style>${Tc(bc)}</style><main id="escena" data-vista="mapa" class="carga"><canvas id="lz" aria-hidden="true"></canvas><div id="agua" class="ab"></div><div id="velo"></div><div id="ui"></div><div id="cargando" role="status"><b>Bajando a La Guarida</b><i></i></div></main>`;let n=M=>t.querySelector(M),s=M=>[...t.querySelectorAll(M)],r=n("#escena"),a=n("#ui");r.classList.toggle("claro",Oo());let o=Mc(),l={rankIdx:-1,volumen:0,cima:!1,cargado:!1},c=null,u=Lc.lee("skc-guarida3d-visitas"),d="mapa",h="cria",m=!1,x=!1,y=!1,f={x:0,y:0,w:1,h:1},g=0,A=0,C=M=>o.filter(I=>I.s===M),T=()=>c||l,E=M=>M.id==="gratis"||M.id==="lab"||M.i!=null&&T().rankIdx>=M.i,S=()=>[...Wo].reverse().find(E)||null,p=()=>Wo.find(M=>!E(M))||null,b=M=>M.real!=="lista"?M.real:E(Mt[Wt(M.s)])?u[M.id]?"visitada":"disponible":"bloqueado",F={disponible:["Disponible","abierto"],visitada:["Disponible","ok"],bloqueado:["Bloqueada","candado"],pruebas:["En pruebas","prueba"],fallida:["No funcion\xF3","x"]},R=`<button type="button" class="bt" data-lab>Ver el Laboratorio${Ct("sig")}</button>`,D=M=>`<span class="es ${M}">${Ct(F[M][1])}${F[M][0]}</span>`,$=M=>M.i===0?"Se abre con tu primera operaci\xF3n del mes.":T().volumen>0&&T().volumen<tn[M.i]?`Te faltan ${Oi(tn[M.i]-T().volumen)} operados este mes.`:`Se abre con ${Oi(tn[M.i])} operados en el mes.`,U=M=>M.id==="lab"?["lab","En pruebas"]:E(M)?S()===M?["on yo","Est\xE1s aqu\xED"]:["on","Abierto"]:p()===M?["prox","Pr\xF3ximo destino"]:["","Cerrado"],H=M=>M.map(I=>I.nombre).join(", ").replace(/, ([^,]*)$/," y $1"),q=M=>M===1?"1 herramienta":M+" herramientas",z=[["mapa","Mapa"],["sala","Tibur\xF3n"],["herr","Herramientas"],["registro","Registro"]],V=()=>z.map(([M,I])=>`<button type="button" data-ir="${M}">${Ct(M)}<span>${I}</span></button>`).join("");a.innerHTML=`<header id="cab"><button type="button" class="bt sal solo-m" data-fuera aria-label="Salir de La Guarida">${Ct("atras")}</button><div class="tit"><h1>La Guarida</h1><p>Cada tibur\xF3n abre nuevas herramientas.</p></div><button type="button" class="bt vol" data-ir="mapa">${Ct("atras")}Mapa</button>
<nav id="nav" class="cristal" aria-label="Vistas">${V()}</nav><div class="sw cristal" role="group" aria-label="Versi\xF3n de La Guarida"><button type="button" data-simple>Simple</button><button type="button" aria-pressed="true">3D</button></div></header>
<div id="mapa">${Mt.map(M=>`<button type="button" class="est" data-est="${M.id}"><i class="nu"></i><span class="ro"><b>${M.corto}</b><span></span></span></button>`).join("")}</div>
<div id="dock"><section class="cristal" id="dSel"></section><section class="cristal" id="dPro"></section></div>
<section id="sala"><div class="txt"></div><div class="foso"></div></section><section id="ars"></section>
<div id="prof" class="cristal"></div><nav id="tab" class="cristal" aria-label="Vistas">${V()}</nav><button type="button" id="previa" class="cristal" data-salir></button>
<div id="sombra"></div><aside id="ficha" class="panel" role="dialog" aria-modal="true" aria-label="Detalle de la herramienta"></aside><aside id="reg" class="panel cristal" role="dialog" aria-modal="true" aria-label="Registro"></aside><aside id="con" class="panel cristal" role="dialog" aria-modal="true" aria-label="Tu progreso"></aside>
<div id="anu" aria-live="polite"></div><div id="avi" class="cristal" role="status"></div>`;let j=Mt.map(M=>n(`[data-est=${M.id}]`));function O(){Mt.forEach((Be,lt)=>{let[et,ge]=U(Be),gt=No[x?"alto":"ancho"][Be.id].lado;j[lt].className=`est ${gt} ${et}`,j[lt].setAttribute("aria-pressed",Be.id===h),j[lt].querySelector(".ro span").textContent=ge}),X();let M=Mt[Wt(h)],I=C(h),B=S(),J=p();n("#dSel").innerHTML=`<div class="fil"><h2>${M.nombre}</h2><button type="button" class="bt bajo" data-con>Progreso</button><button type="button" class="bt p" data-entrar>Entrar${Ct("sig")}</button></div><p>${E(M)?M.ambiente:$(M)}</p><p class="op">${I.length?Un(h==="lab"?q(I.length)+" en pruebas.":H(I)+"."):""}</p>`;let oe=J&&B?tn[B.i]:0,Ce=J?tn[J.i]:0,le=J?Ce>oe?(T().volumen-oe)/(Ce-oe)*100:0:100,Ne=J?Ce?`<span class="num" id="nVol">${Oi(T().volumen)}</span> de ${Oi(Ce)} para ${J.corto}`:"Haz tu primera operaci\xF3n":T().cima?"Tienes toda la ciudad abierta":`<span class="num">${Oi(T().volumen)}</span> operados este mes`;n("#dPro").innerHTML=`<div class="fil"><div class="rgo">${B?`<img src="${Hh}${B.animal}.webp" alt="">`:""}<div><small>${c?"Viendo como":"Tu rango"}</small><b>${!l.cargado&&!c?"Cargando\u2026":B?B.nombre:"Sin tibur\xF3n todav\xEDa"}</b></div></div>${c&&J?`<button type="button" class="bt" data-subir>${Ct("subir")}<span class="solo-e">Ver c\xF3mo se abre ${J.corto}</span><span class="solo-m">Abrir ${J.corto}</span></button>`:`<button type="button" class="bt" data-con>Ver progreso${Ct("sig")}</button>`}</div>
  <div class="bar"><i style="width:${Math.max(1.5,Math.min(100,le))}%"></i></div><div class="fil fr"><span>${Ne}</span>${c&&J?`<button type="button" class="tx" data-con>Progreso${Ct("sig")}</button>`:""}</div>`,Ke("#dPro"),n("#prof").innerHTML=`<button type="button" class="bt" data-paso="-1" aria-label="Sector anterior" ${Wt(h)?"":"disabled"}>${Ct("atras")}</button><ol>${Mt.map(Be=>`<li class="${U(Be)[0]}" aria-current="${Be.id===h}"><button type="button" data-sec="${Be.id}" title="${Be.corto}" aria-label="${Be.corto}"></button></li>`).join("")}</ol><button type="button" class="bt" data-paso="1" aria-label="Sector siguiente" ${Wt(h)<8?"":"disabled"}>${Ct("sig")}</button>`;let je=n("#previa");je.classList.toggle("ab",!!c),r.classList.toggle("probando",!!c),je.innerHTML=c?`${Ct("ojo")}<span><span class="solo-e">Vista de prueba: </span><b>${B?B.corto:"sin tibur\xF3n"}</b></span>${Ct("x")}`:"",fe(),ye()}let X=()=>s("[data-ir]").forEach(M=>M.setAttribute("aria-current",M.dataset.ir===(n("#reg").classList.contains("ab")?"registro":d)));function fe(){let M=Mt[Wt(h)],I=C(h),B=E(M),J=p();n("#sala .txt").innerHTML=`<span class="es ${M.id==="lab"?"pruebas":B?"disponible":"bloqueado"}">${Ct(M.id==="lab"?"prueba":B?"abierto":"candado")}${M.id==="lab"?"Zona de pruebas":B?"Abierto":"Cerrado"}</span><h2>${M.nombre}</h2><p class="lema">${M.lema}</p><p class="amb">${M.ambiente}</p>
  <dl class="dat"><dt>${M.i==null?"Acceso":"Se abre con"}</dt><dd>${M.req}</dd>${M.rango&&M.id!=="lab"?`<dt>Volumen del mes</dt><dd>${M.rango}</dd>`:""}<dt>Herramientas</dt><dd>${I.length||"Todav\xEDa ninguna"}</dd>${!B&&M.i?`<dt>Te falta</dt><dd>${Oi(tn[M.i]-T().volumen)}</dd>`:""}</dl>
  <div class="acc">${I.length?`<button type="button" class="bt p" data-ir="herr"><span class="solo-e">Ver sus herramientas</span><span class="solo-m">${c&&M===J?"Herramientas":"Ver sus herramientas"}</span>${Ct("sig")}</button>`:R}${c&&M===J?`<button type="button" class="bt" data-subir>${Ct("subir")}Ver c\xF3mo se abre</button>`:""}</div>`}let de=[],Ve="",Q=(M,I)=>I!=="bloqueado"?`<button type="button" class="bt ${I==="pruebas"||I==="fallida"?"":"p"}" data-abrir="${M.id}">Abrir${Ct("sig")}</button>`:"";function ye(){let M=Mt[Wt(h)],I=C(h),B=I.length,J=h+I.map(le=>b(le)).join()+T().volumen+x;if(J===Ve)return;Ve=J;let oe=B>5?5:B,Ce=n("#ars");Ce.className=B>5?"muchas"+(B>10?" mas":""):"n"+B,Ce.innerHTML=`<header><h2>${M.id==="gratis"?"Herramientas gratis":M.id==="lab"?"En pruebas":M.nombre}</h2><p>${M.id==="lab"?"Aqu\xED se prueba todo antes de darlo por terminado, y queda lo que no funcion\xF3.":E(M)?B?M.id==="gratis"?"Para todos, sin operar nada.":"Lo que abre este tibur\xF3n.":"":$(M)}</p></header>${B?"":`<div class="nada"><p>Este tibur\xF3n todav\xEDa no tiene herramientas. Lo nuevo se prueba primero en el Laboratorio.</p>${R}</div>`}<ul style="--n:${oe}">${I.map((le,Ne)=>{let je=b(le),Be=Ne%oe-(oe-1)/2;return`<li class="pan ${je}" data-h="${le.id}" style="--g:${(-Be*(oe>3?7:9)).toFixed(1)}deg;--z:${(Be*Be*(oe>3?9:14)).toFixed(0)}px;--d:${Ne*90}ms"><div class="vid"><canvas data-pan="${Un(le.nombre)}" data-e="${je}"></canvas>${je==="bloqueado"?`<span class="ca">${Ct("candado")}</span>`:""}${D(je)}</div><div class="inf"><h3>${le.num&&le.num!=="\u2605"&&M.id!=="lab"?`<small>${le.num}</small>`:""}${Un(le.nombre)}</h3><p>${Un(le.desc)}</p><div class="pie">${Q(le,je)}<button type="button" class="tx" data-ver="${le.id}">${je==="bloqueado"?"Qu\xE9 falta":"Detalles"}</button></div></div></li>`}).join("")}</ul>`,de=s("#ars canvas"),Pe&&(Pe.disconnect(),de.forEach(le=>Pe.observe(le)))}let Pe="IntersectionObserver"in window?new IntersectionObserver(M=>M.forEach(I=>{I.target._v=I.isIntersecting}),{root:null}):null,ee=(M,I,B=0)=>{let J=M.clientWidth,oe=Math.min(devicePixelRatio||1,2);if(!J)return;let Ce=Math.max(oe,300/J),le=Math.round(J*Ce),Ne=Math.round(M.clientHeight*Ce);(M.width!==le||M.height!==Ne)&&(M.width=le,M.height=Ne),Gh(M,M.dataset.pan,M.dataset.e==="bloqueado"?7.3:I,B)},re=.3,ve=.85,Ue={},Oe=M=>Mx.matches&&M.matches(":hover")||!!M.querySelector(":focus-visible");function tt(M,I,B){let J=Ue[M.dataset.pan]||(Ue[M.dataset.pan]={t:20+Math.random()*9,v:0});if(!yn)J.v+=(B-J.v)*(1-Math.exp(-I*3)),J.t+=I*(re+(ve-re)*J.v);else if(M._p)return;ee(M,J.t,yn?0:J.v),M._p=1}let pe=null,xe=0,ke=()=>{s(".panel,#sombra").forEach(M=>M.classList.remove("ab")),s(".zoom").forEach(M=>M.classList.remove("zoom")),X(),pe&&pe.isConnected&&pe.focus({preventScroll:!0}),pe=null},Te=M=>{pe||(pe=t.activeElement),s(".panel").forEach(B=>B.classList.toggle("ab",B.id===M)),n("#sombra").classList.add("ab");let I=n("#"+M);I.scrollTop=0,I.querySelector(".x").focus({preventScroll:!0})},$e=`<button type="button" class="bt x" data-cerrar aria-label="Cerrar">${Ct("x")}</button>`;function Ge(M){let I=o.find(je=>je.id===M);if(!I)return;let B=Mt[Wt(I.s)],J=b(I),oe=n("#ficha"),Ce={bloqueado:`<b>${$(B)}</b> Al llegar a ${B.corto}, esta pantalla se enciende sola.`,pruebas:"<b>Se est\xE1 probando.</b> Puede cambiar o no llegar a quedarse.",fallida:"<b>Se prob\xF3 y no funcion\xF3.</b> Queda aqu\xED como historial, con sus resultados.",disponible:"Todav\xEDa no la has abierto.",visitada:u[M]?`La abriste por \xFAltima vez el ${u[M]} en este aparato.`:""}[J];oe.innerHTML=`${$e}<div class="vid"><canvas data-pan="${Un(I.nombre)}" data-e="${J}"></canvas>${J==="bloqueado"?`<span class="ca">${Ct("candado")}</span>`:""}</div><div class="cue">${D(J)}<h2>${Un(I.nombre)}</h2>${I.desc?`<p>${Un(I.desc)}</p>`:""}<p class="avi">${Ce}</p><dl class="dat"><dt>Tibur\xF3n</dt><dd>${B.id==="gratis"?"Ninguno, es gratis":B.id==="lab"?"Laboratorio":B.corto}</dd>${B.i==null?"":`<dt>Se abre con</dt><dd>${B.req}</dd>`}</dl><div class="acc">${Q(I,J)}${c&&J==="bloqueado"&&B===p()?`<button type="button" class="bt" data-subir>${Ct("subir")}Ver c\xF3mo se abre</button>`:""}</div><small class="mu">Dibujo de muestra: no son datos del mercado.</small></div>`;let le=n(`.pan[data-h="${mt(M)}"]`),Ne=le&&le.offsetParent&&d==="herr"?le.getBoundingClientRect():null;if(oe.style.transition="none",oe.classList.remove("ab"),oe.style.setProperty("--ox","0px"),oe.style.setProperty("--oy","40px"),oe.style.setProperty("--os",".94"),Ne){let je=oe.getBoundingClientRect(),Be=oe.offsetWidth,lt=oe.offsetHeight,et=f.x+f.w/2,ge=f.y+f.h/2;oe.style.setProperty("--ox",(Ne.x+Ne.width/2-et).toFixed(0)+"px"),oe.style.setProperty("--oy",(Ne.y+Ne.height/2-ge).toFixed(0)+"px"),oe.style.setProperty("--os",Math.max(.2,Math.min(Ne.width/Be,Ne.height/lt*1.2)).toFixed(3)),le.classList.add("zoom")}oe.offsetWidth,oe.style.transition="",xe=performance.now(),Te("ficha")}let mt=M=>window.CSS&&Wh.escape?Wh.escape(M):M.replace(/"/g,"");function De(){let M=Ce=>{let le=b(Ce),Ne=Mt[Wt(Ce.s)];return`<button type="button" data-ver="${Ce.id}"><span class="ptl"><canvas data-pan="${Un(Ce.nombre)}" data-e="${le}"></canvas></span><span><b>${Un(Ce.nombre)}</b><small>${Ne.corto}</small></span><span class="der">${D(le)}${u[Ce.id]?`<small>${u[Ce.id]}</small>`:""}</span></button>`},I=o.filter(Ce=>Ce.s!=="lab"),B=Ce=>I.filter(le=>Ce.includes(b(le))),J=[["Abiertas para ti",B(["disponible","visitada"])],["Por desbloquear",B(["bloqueado"])]],oe=B(["disponible","visitada"]).length;n("#reg").innerHTML=`${$e}<h2>Registro</h2><p>Tienes ${oe} de ${I.length} herramientas abiertas. La fecha es la \xFAltima vez que la abriste en este aparato.</p><div class="bar"><i style="width:${oe/I.length*100}%"></i></div>${J.filter(([,Ce])=>Ce.length).map(([Ce,le])=>`<h3>${Ce}</h3><div class="lis">${le.map(M).join("")}</div>`).join("")}`,Te("reg"),X(),requestAnimationFrame(()=>s("#reg canvas").forEach(Ce=>ee(Ce,23.4)))}function Ke(M){window.skcPideNado&&window.skcPideNado(n(M))}function ut(){let M=p(),I=S(),B=M?C(M.id):[];n("#con").innerHTML=`${$e}<h2>Tu progreso</h2><p>El rango se gana operando en Bitunix, no se compra. Tu primer mes sube en vivo; despu\xE9s, lo que operes en un mes define tu rango del siguiente.</p>
  <div class="avi">${M?`Pr\xF3ximo destino: <b>${M.nombre}</b>. ${$(M)}${B.length?` Ah\xED te espera: ${Un(H(B))}.`:""}`:T().cima&&!c?"<b>Tienes todo abierto.</b> Tu cuenta entra a toda La Guarida.":"<b>Llegaste a lo m\xE1s profundo de la ciudad.</b>"}</div>
  <div class="esc">${Wo.map(J=>`<div class="${E(J)?"on":""}"><img src="${Hh}${J.animal}.webp" alt="" loading="lazy"><b>${J.corto}${I===J?' <span class="yo">Est\xE1s aqu\xED</span>':""}</b><span>${J.i?Oi(tn[J.i]):"1\xAA operaci\xF3n"}</span></div>`).join("")}</div>
  <button type="button" class="bt" data-rango>Ver Tu Rango completo${Ct("sig")}</button>
  ${l.cima?`<div class="avi pv"><b>Ver como otro tibur\xF3n</b><p>Solo t\xFA y los probadores ven esto. Sirve para mirar c\xF3mo se ve lo que est\xE1 cerrado y c\xF3mo se abre. No cambia nada de tu cuenta.</p><div class="ops">${[["-1","Sin tibur\xF3n"],...Wo.map(J=>[J.i,J.corto])].map(([J,oe])=>`<button type="button" class="opc ${c&&c.rankIdx===+J?"on":""}" data-como="${J}">${oe}</button>`).join("")}</div>${c?'<button type="button" class="bt" data-salir>Volver a mi vista</button>':""}</div>`:""}`,Ke("#con"),Te("con")}let at,N=M=>{let I=n("#avi");I.textContent=M,I.classList.add("ab"),clearTimeout(at),at=setTimeout(()=>I.classList.remove("ab"),3600)},st={x:0,y:0,z:1,tt:.1,h:0,oy:0},He=null,me=-1,se=1,qe=null,Re=null,Ie=null,w=!1,v=M=>new Promise(I=>setTimeout(I,yn?Math.min(M,60):M));function G(M){let I=qe.u.A.value,B=f.h/f.w;if(M==="mapa"){let le=n("#dock").offsetHeight+(x?78:24);if(x){let lt=Math.max(.8,Math.min(1.05,(f.h-le-n("#cab").offsetHeight-44)/.655*I/f.w));return{x:0,y:0,z:lt,tt:.1,h:0,oy:(le/f.h-.5)*B+.43/I*lt}}let Ne=le+40,je=f.h-104,Be=Math.max(.77,Math.min(1.03,(je-Ne)/(.595/I*f.w)));return{x:0,y:0,z:Be,tt:.1,h:0,oy:(Ne+je)/2/f.w-.5*B+.0375/I*Be}}let J=No[x?"alto":"ancho"][h],oe=J.z,Ce=Math.max(0,.5-.5/(oe*.86)-.015);return{x:Math.max(-Ce,Math.min(Ce,J.cx-.5)),y:(.5-J.cy)/I,z:oe,tt:.62,h:.4,oy:0}}let ae=(M,I)=>new Promise(B=>{He&&He.r(),He={a:{...st},b:G(M),t:0,d:yn?.01:I/1e3,r:B}}),ne=M=>n("#agua").classList.toggle("ab",M),_e=M=>{d=M,r.dataset.vista=M},Se=(M,I)=>{if(!(M==="mapa"&&d!=="mapa"&&!m&&e.atras()))return K(M,I)};async function K(M,I=h){if(M==="registro")return De();if(m||!y)return;let B=I!==h,J=d;if(M===J&&!B){ke();return}m=!0,ke(),J==="mapa"&&e.entro();try{let oe=Mt[Wt(I)];if(M==="mapa")ne(!0),await v(420),h=I,_e(M),r.classList.remove("dentro"),O(),w=!1,pt=!0,Object.assign(st,G("sala")),ne(!1),await ae("mapa",1700);else if(J!=="mapa"&&!B)_e(M),X(),M==="herr"&&ie(),await v(450);else{r.classList.remove("dentro");let Ce=Re.prepara(oe).catch(()=>{});h=I;let le;J==="mapa"&&(O(),r.dataset.vista=M,le=ae("sala",1700),await v(1150)),ne(!0),await v(430),await Ce,_e(M),O(),await Re.entrar(oe,E(oe),M==="herr",yn),w=pt=!0,le&&await le,ne(!1),r.classList.add("dentro"),M==="herr"&&ie(),await v(400)}}finally{m=!1}}let ie=()=>{let M=n("#ars");M.scrollTop=0,M.classList.remove("va"),M.offsetWidth,M.classList.add("va")};async function Me(){let M=p();if(!M||m||!c)return;ke(),d!=="mapa"?await K("mapa",M.id):(h=M.id,O(),await v(300)),m=!0,e.entro();let I=c.volumen,B=tn[M.i],J=performance.now(),oe=yn?1:1500,Ce=S()?tn[S().i]:0;await new Promise(je=>{let Be=lt=>{let et=Math.min(1,(lt-J)/oe);c.volumen=I+(B-I)*et;let ge=n("#nVol"),gt=n("#dPro .bar i");ge&&(ge.textContent=Oi(c.volumen)),gt&&(gt.style.width=Math.min(100,(c.volumen-Ce)/Math.max(1,B-Ce)*100)+"%"),et<1?requestAnimationFrame(Be):je()};requestAnimationFrame(Be)}),c.rankIdx=M.i,O(),await v(1500);let le=ae("sala",1700);await v(1100),ne(!0),await v(430),_e("sala"),O(),await Re.entrar(M,!1,!1,yn),w=pt=!0,ne(!1),await le,await v(1500),Re.abrir(!0),r.classList.add("dentro");let Ne=C(M.id);n("#anu").innerHTML=`<h2>${M.corto} abierto</h2><p>${Ne.length?Un(H(Ne))+(Ne.length>1?" ya son tuyas.":" ya es tuya."):"Todav\xEDa no tiene herramientas."}</p>`,n("#anu").classList.add("ab"),await v(2600),n("#anu").classList.remove("ab"),m=!1}function Fe(){w&&Re.abrir(E(Mt[Wt(h)])),Ve="",O()}function P(M){c=M==null?null:{rankIdx:M,volumen:M<0?0:M===0?3200:tn[M]+((tn[M+1]||tn[M]*1.2)-tn[M])*.4,cima:!1},ke(),Fe(),N(c?"Vista de prueba. Tu cuenta no cambia.":"Volviste a tu vista.")}async function te(M){let I=o.find(B=>B.id===M);if(!(!I||!I.abre)){u[M]=new Date().toLocaleDateString("es",{day:"numeric",month:"short",year:"numeric"}),Lc.pon("skc-guarida3d-visitas",u);try{sessionStorage.setItem("skc-g3d-volver",JSON.stringify({v:d,s:h,t:Date.now()}))}catch{}ne(!0),setTimeout(()=>ne(!1),2600),await v(260),I.abre.click()}}t.addEventListener("click",M=>{let I=M.target.closest("[data-simple],[data-fuera],[data-ir],[data-est],[data-entrar],[data-subir],[data-con],[data-como],[data-salir],[data-rango],[data-paso],[data-sec],[data-abrir],[data-lab],[data-ver],[data-h],[data-cerrar],#sombra");if(!I||I.disabled)return;let B=I.dataset;if("simple"in B)return e.simple();if("fuera"in B)return e.salir();if(B.ir)return Se(B.ir);if(B.est)return m?void 0:h===B.est?K("sala"):(h=B.est,O());if("entrar"in B)return K("sala");if("subir"in B)return Me();if("con"in B)return ut();if(B.como!=null)return P(+B.como);if("salir"in B)return P(null);if("rango"in B)return e.rango();if(B.paso){let J=Mt[Wt(h)+ +B.paso];return J&&K(d,J.id)}if(B.sec)return K(d,B.sec);if(B.abrir)return te(B.abrir);if("lab"in B)return K("herr","lab");if(B.ver)return Ge(B.ver);if(B.h)return Ge(B.h);if("cerrar"in B||I.id==="sombra")return ke()});let he=M=>{if(!(!y||M.defaultPrevented||document.querySelector(".modal-overlay.open,.modal-overlay.show"))&&(M.key==="Escape"&&(n(".panel.ab")?ke():d!=="mapa"&&Se(d==="herr"?"sala":"mapa")),/^Arrow(Left|Right)$/.test(M.key)&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName)&&!n(".panel.ab")&&!m)){let I=Mt[Wt(h)+(M.key==="ArrowRight"?1:-1)];I&&(d==="mapa"?(h=I.id,O()):K(d,I.id))}};document.addEventListener("keydown",he),t.addEventListener("keydown",M=>{let I=n(".panel.ab");if(M.key!=="Tab"||!I)return;let B=[...I.querySelectorAll("button:not([disabled])")];if(!B.length)return;let J=t.activeElement;M.shiftKey&&J===B[0]?(M.preventDefault(),B.at(-1).focus()):!M.shiftKey&&J===B.at(-1)&&(M.preventDefault(),B[0].focus())});let ue={x:0,y:0,mx:0,my:0},we=null,Ee=null;r.addEventListener("pointermove",M=>{if(M.pointerType==="touch")return;let I=J=>Math.max(-1,Math.min(1,J));ue.mx=I((M.clientX-f.x)/f.w*2-1),ue.my=I((M.clientY-f.y)/f.h*2-1);let B=M.target.closest&&M.target.closest("[data-est]");we=B?B.dataset.est:null}),r.addEventListener("pointerleave",()=>{ue.mx=ue.my=0,we=null}),r.addEventListener("touchstart",M=>{Ee=d==="sala"&&M.touches.length===1&&!n(".panel.ab")?[M.touches[0].clientX,M.touches[0].clientY]:null},{passive:!0}),r.addEventListener("touchend",M=>{if(!Ee)return;let I=M.changedTouches[0],B=I.clientX-Ee[0],J=I.clientY-Ee[1];if(Ee=null,Math.abs(B)>60&&Math.abs(B)>Math.abs(J)*1.8){let oe=Mt[Wt(h)+(B<0?1:-1)];oe&&K("sala",oe.id)}},{passive:!0});let We=n("#reg"),ce=n("#ficha"),nt=1.2,ze=.9,Ae=1,Qe=1,pt=!0,Jt=0,ss=!1,Hs=()=>d==="herr"||We.classList.contains("ab")||ce.classList.contains("ab");function Xo(M){let I=n("#dPro .rgo"),B=I&&I.querySelector("canvas.skc-nada"),J=I&&I.querySelector("canvas.foto");if(M&&B&&!J){let oe=document.createElement("canvas");oe.className="foto",oe.width=B.width,oe.height=B.height,oe.getContext("2d").drawImage(B,0,0),B.before(oe),B.style.display="none"}else!M&&J&&(J.remove(),B&&(B.style.display=""))}let Ws=()=>{let M=n("#ars"),I=M.querySelector("ul");return{der:f.x+f.w,y:f.y+(x?f.h*.5:(n("#nav").offsetHeight+14+M.offsetTop+I.offsetTop)/2)}},ni=innerWidth<=900||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,Fn=M=>new Promise((I,B)=>{let J=new Image;J.decoding="async",J.onload=()=>{let oe=new $t(J);oe.needsUpdate=!0,I(oe)},J.onerror=()=>B(new Error("imagen "+M)),J.src=yx+M+bx}),pn=Math.min(devicePixelRatio||1,ni?1.6:1.5),Bi="",zi=0,ki=0;Ie=new Io({canvas:n("#lz"),antialias:!ni||(devicePixelRatio||1)<2,powerPreference:"high-performance"}),Ie.outputColorSpace=ci,Ie.autoClear=!1,Ie.setClearColor(Bo,1),new MutationObserver(()=>{Ac()&&(n("style").textContent=Tc(bc),r.classList.toggle("claro",Oo()),Ie.setClearColor(Bo,1),pt=!0,s("canvas").forEach(M=>{M._p=0}),n("#reg").classList.contains("ab")&&s("#reg canvas").forEach(M=>ee(M,23.4)))}).observe(document.documentElement,{attributes:!0,attributeFilter:["style","data-tono"]}),qe=Uh(Fn,ni),Re=zh(Fn,ni);let rs=!1,as=()=>{rs=!0},Vi=()=>{rs=!1,Ie.setPixelRatio(pn),Ie.setSize(g,A,!1),Re.tam(g,A,pn)};async function Xs(){let M=++ki,I=e.medidas();if(g=i.clientWidth,A=i.clientHeight,!g||!A)return;f={x:I.izq,y:I.arr,w:g-I.izq-I.der,h:A-I.arr},x=f.w<=720,a.style.cssText=`left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px`,r.classList.toggle("movil",x);let B=f.w/f.h<1?"alto":"ancho";if(B!==Bi){if(await qe.usar(B,No[B],Mt.map(Ce=>Ce.id)),M!==ki)return;Bi=B}as(),de.forEach(Ce=>{Ce._p=0});let J=(f.x+f.w/2)/g-.5,oe=.5-(f.y+f.h/2)/A;qe.u.marco.value.set(g/f.w,A/f.w,J*g/f.w,oe*A/f.w),qe.u.ancho.value=x?.013:.0075,O(),He?He.b=G(d==="mapa"?"mapa":"sala"):Object.assign(st,G(d==="mapa"?"mapa":"sala"))}let qs=M=>{let I=M.getBoundingClientRect();return{x:I.x,y:I.y,w:I.width,h:I.height}},os=0,xi=0,Ir=!1,Lr=0,vi=0,_=0,L=M=>M<.5?4*M*M*M:1-Math.pow(-2*M+2,3)/2;function Z(M){if(!y||(zi=requestAnimationFrame(Z),Lr++,ni&&!He&&Lr%2))return;let I=(M-os)/1e3,B=Math.min(.05,Math.max(.001,I));if(os=M,!g||!Bi)return;rs&&(Vi(),pt=!0);let J=Hs();Ae=yn?0:Math.max(0,Math.min(1,Ae+(J?-B/nt:B/ze))),Qe=Ae*Ae*(3-2*Ae);let oe=B*Qe,Ce=20+(vi+=oe),le=!!He,Ne=(et,ge,gt)=>Math.abs(ge-et)<.0015?ge:(le=!0,et+(ge-et)*gt);if(He){let et=He;et.t=Math.min(1,et.t+Math.min(.12,I)/et.d);let ge=L(et.t);for(let gt in st)st[gt]=gt==="z"?Math.exp(Math.log(et.a.z)+(Math.log(et.b.z)-Math.log(et.a.z))*ge):et.a[gt]+(et.b[gt]-et.a[gt])*ge;et.t>=1&&(He=null,et.r())}let je=1-Math.exp(-B*3);ue.x=Ne(ue.x,J||yn?0:ue.mx,je),ue.y=Ne(ue.y,J||yn?0:ue.my,je);let Be=qe.u;if(w)Re.cuadro(Ce,B,oe,d==="sala"||!Re.listo||pt?qs(n(".foso")):null,d==="herr"?1:0,ue,Ws())&&(le=!0),(Qe||le||pt)&&(Ie.clear(),Re.pinta(Ie),pt=!1,Jt++);else{let et=Mt.slice(0,8).filter(E).length-1;me=Ne(me,et,1-Math.exp(-B*1.7)),se=Ne(se,Math.min(7,Wt(h)),je*1.4),Be.abierto.value=me,Be.sel.value=se,Be.C.value.set(st.x,st.y),Be.Z.value=st.z,Be.tt.value=st.tt,Be.hondo.value=st.h,Be.off.value.set(0,st.oy),Be.par.value.set(-ue.x*.022,ue.y*.012),Be.ver.value=Math.max(0,1-st.h*2.6),Mt.forEach((ge,gt)=>{let ct=Be.luz.value[gt],Qt=ge.id==="lab"?.8:E(ge)?1:p()===ge?.42:.1;ct.x=Ne(ct.x,Qt,je*.6),ct.y=Ne(ct.y,(ge.id===h||ge.id===we)&&d==="mapa"?1:0,je*1.6)}),qe.listo()!==ss&&(ss=!ss,pt=!0),(Qe||le||pt)&&(qe.anima(Ce,oe,Math.min(4.2,f.w/1100*2.6+.8)*pn*.52),Ie.clear(),qe.pinta(Ie,Be.ver.value>.01),pt=!1,Jt++),Mt.forEach((ge,gt)=>{let ct=qe.proyecta(gt),Qt=j[gt],Rt=Qt.offsetWidth,_i=Qt.offsetHeight,rn=x?14:16,bn=Qt.classList,rt=ct.x*g-f.x,St=ct.y*A-f.y;bn.contains("ab")?(rt-=Rt/2,St-=rn):bn.contains("ar")?(rt-=Rt/2,St-=_i-rn):bn.contains("iz")?(rt-=Rt-rn,St-=_i/2):(rt-=rn,St-=_i/2),d==="mapa"&&!He&&(rt=Math.max(6,Math.min(f.w-Rt-6,rt))),Qt.style.transform=`translate(${rt.toFixed(1)}px,${St.toFixed(1)}px)`})}if(M-_>48){let et=Math.min(.1,(M-_)/1e3);if(_=M,Xo(J),ce.classList.contains("ab")){let ge=ce.querySelector("canvas");ge&&tt(ge,et,.5)}else if(d==="herr"&&!We.classList.contains("ab"))for(let ge of de)ge._v!==!1&&(ge.dataset.e!=="bloqueado"||!ge._p||ge.width<2)&&tt(ge,et,Oe(ge.closest(".pan"))?1:0)}I>(ni?.043:.024)&&I<.3?xi++:xi=Math.max(0,xi-.35),xi>40&&(xi=0,pn>.62?(pn=Math.max(.6,pn*.82),as()):Be.pasos.value>7?Be.pasos.value=7:Ir||(Ir=!0,N("Si la sientes lenta, arriba puedes pasar a la vista simple.")))}let W=()=>{cancelAnimationFrame(zi),os=performance.now(),pt=!0,y&&!document.hidden&&(zi=requestAnimationFrame(Z))};document.addEventListener("visibilitychange",W),n("#lz").addEventListener("webglcontextlost",M=>{M.preventDefault(),y=!1,e.falla()}),new ResizeObserver(()=>{y&&Xs()}).observe(i);async function be(){let M=await e.progreso().catch(()=>null);l=M?{...M,cargado:!0}:{...l,cargado:!0};let I=S();d==="mapa"&&!m&&!be.ya&&(h=I?I.id:"gratis",be.ya=1),w&&Re.abrir(E(Mt[Wt(h)])),Ve="",O(),d==="mapa"&&Bi&&!He&&Object.assign(st,G("mapa"))}return{async mostrar(M){if(y=!0,o=Mc(),u=Lc.lee("skc-guarida3d-visitas"),Ve="",M||(_e("mapa"),r.classList.remove("dentro"),w=!1),await Xs(),!!y){if(O(),W(),be(),M&&M.s&&Wt(M.s)>=0){be.ya=1,h=M.s;let I=Mt[Wt(h)];await Re.prepara(I),await Re.entrar(I,E(I),M.v!=="sala",yn),w=pt=!0,_e(M.v==="sala"?"sala":"herr"),d==="herr"&&(Ae=0),O(),Object.assign(st,G("sala")),r.classList.add("dentro"),d==="herr"&&ie()}r.classList.remove("carga"),ne(!1)}},async alMapa(){for(;m;)await v(80);y&&d!=="mapa"&&await K("mapa")},volvio(){ne(!1),W()},ocultar(){y=!1,cancelAnimationFrame(zi),ke(),ne(!1)},refresca:Xs,ir:K,estado:()=>({vista:d,sel:h,ocupado:m,vivo:y,previa:c,pr:pn,enSala:w,rank:T().rankIdx,n:o.length,ritmo:Qe,reloj:vi,pintadas:Jt}),_:{sala:Re,mira:ue,ciudad:qe,relojes:Ue,nitido(M){pn=M,xi=-1e9,as()},avanza(M){for(let I=0;I<M*25;I++)vi+=.04,w?Re.cuadro(20+vi,.04,.04,d==="sala"||!Re.listo?qs(n(".foso")):null,d==="herr"?1:0,ue,Ws()):qe.anima(20+vi,.04,2)}}}}var Wh=window.CSS;window.SkcGuarida3D={montar:wx};})();
