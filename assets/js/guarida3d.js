/* GENERADO: no editar. Fuente en scripts/guarida3d/ (construir.sh). Incluye three.js (MIT). */
(()=>{var yu=0,kl=1,bu=2;var yr=1,Mu=2,Ns=3,Li=0,pn=1,tn=2,Qi=0,Us=1,Vl=2,Gl=3,Hl=4,Fs=5;var kn=100,Su=101,wu=102,Tu=103,Au=104,Os=200,ei=201,Eu=202,Ru=203,Wl=204,Xl=205,Cu=206,Pu=207,Iu=208,Lu=209,Du=210,Nu=211,Uu=212,Fu=213,Ou=214,pa=0,ma=1,ga=2,Ss=3,xa=4,va=5,_a=6,ya=7,ql=0,Bu=1,zu=2,ni=0,$l=1,Yl=2,Zl=3,Jl=4,Kl=5,jl=6,Ql=7;var tc=300,mi=301,Di=302,br=303,Mr=304,ba=1e3,Yn=1001,Ma=1002,Be=1003,ja=1004;var ec=1005;var nn=1006,ku=1007;var ts=1008;var Cn=1009,nc=1010,ic=1011,Bs=1012,Qa=1013,Vn=1014,yn=1015,Gn=1016,to=1017,eo=1018,es=1020,sc=35902,rc=35899,ac=1021,oc=1022,Hn=1023,Jn=1026,ii=1027,lc=1028,no=1029,Ni=1030,io=1031;var so=1033,Sr=33776,wr=33777,Tr=33778,Ar=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,uo=37492,ho=37496,fo=37488,po=37489,Er=37490,mo=37491,go=37808,xo=37809,vo=37810,_o=37811,yo=37812,bo=37813,Mo=37814,So=37815,wo=37816,To=37817,Ao=37818,Eo=37819,Ro=37820,Co=37821,Po=36492,Io=36494,Lo=36495,Do=36283,No=36284,Rr=36285,Uo=36286;var js=2300,Sa=2301,da=2302,Cl=2303,Pl=2400,Il=2401,Ll=2402;var Vu=3200;var cc=0,Gu=1,un="",Tn="srgb",fi="srgb-linear",Qs="linear",Te="srgb";var fa=7680;var Hu=519,Wu=512,Xu=513,qu=514,uc=515,$u=516,Yu=517,hc=518,dc=519,Zu=35044;var fc="300 es",In=2e3,tr=2001;function ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var od={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(od.Float16Array=Float16Array);function ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ju(){let i=er("canvas");return i.style.display="block",i}var Gc={},ws=null;function pc(...i){let t="THREE."+i.shift();ws?ws("log",t,...i):console.log(t,...i)}function Ku(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=Ku(i);let t="THREE."+i.shift();if(ws)ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Ku(i);let t="THREE."+i.shift();if(ws)ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zn(...i){let t=i.join(" ");t in Gc||(Gc[t]=!0,ne(...i))}function ju(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qu={[pa]:pa,[ga]:_a,[xa]:xa,[Ss]:va,[ma]:ma,[_a]:ga,[ya]:ya,[va]:Ss},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var il=Math.PI/180,wa=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function cd(i,t){return(i%t+t)%t}function sl(i,t,e){return(1-e)*i+e*t}function Fo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ud(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bc=class bc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bc.prototype.isVector2=!0;var bt=bc,jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==p||u!==m){let f=l*h+c*p+u*m+d*y;f<0&&(h=-h,p=-p,m=-m,y=-y,f=-f);let x=1-o;if(f<.9995){let M=Math.acos(f),A=Math.sin(M);x=Math.sin(x*M)/A,o=Math.sin(o*M)/A,l=l*x+h*o,c=c*x+p*o,u=u*x+m*o,d=d*x+y*o}else{l=l*x+h*o,c=c*x+p*o,u=u*x+m*o,d=d*x+y*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+u*d+l*p-c*h,t[e+1]=l*m+u*h+c*d-o*p,t[e+2]=c*m+u*p+o*h-l*d,t[e+3]=u*m-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"YXZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"ZXY":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"ZYX":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"YZX":this._x=h*u*d+c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d-h*p*m;break;case"XZY":this._x=h*u*d-c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d+h*p*m;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mc=class Mc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mc.prototype.isVector3=!0;var z=Mc,rl=new z,Hc=new jn,Sc=class Sc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],m=n[8],y=s[0],f=s[3],x=s[6],M=s[1],A=s[4],b=s[7],E=s[2],w=s[5],g=s[8];return r[0]=a*y+o*M+l*E,r[3]=a*f+o*A+l*w,r[6]=a*x+o*b+l*g,r[1]=c*y+u*M+d*E,r[4]=c*f+u*A+d*w,r[7]=c*x+u*b+d*g,r[2]=h*y+p*M+m*E,r[5]=h*f+p*A+m*w,r[8]=h*x+p*b+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,m=e*d+n*h+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(t,e)),this}rotate(t){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-t)),this}translate(t,e){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sc.prototype.isMatrix3=!0;var oe=Sc,al=new oe,Wc=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){let i={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===un?Qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fi]:{primaries:t,whitePoint:n,transfer:Qs,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var be=dd();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cs,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cs===void 0&&(cs=er("canvas")),cs.width=t.width,cs.height=t.height;let s=cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fd=0,Ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ol(s[a].image)):r.push(ol(s[a]))}else r=ol(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var pd=0,ll=new z,cn=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=nn,a=ts,o=Hn,l=Cn,c=i.DEFAULT_ANISOTROPY,u=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=zs(),this.name="",this.source=new Ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ba:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ba:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=tc;cn.DEFAULT_ANISOTROPY=1;var wc=class wc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],m=l[9],y=l[2],f=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(p+1)/2,E=(x+1)/2,w=(u+h)/4,g=(d+y)/4,S=(m+f)/4;return A>b&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=g/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((f-m)*(f-m)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(f-m)/M,this.y=(d-y)/M,this.z=(h-u)/M,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wc.prototype.isVector4=!0;var Me=wc,Aa=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ts(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nr=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ka=class Ka{constructor(t,e,n,s,r,a,o,l,c,u,d,h,p,m,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,p,m,y,f)}set(t,e,n,s,r,a,o,l,c,u,d,h,p,m,y,f){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=h,x[3]=p,x[7]=m,x[11]=y,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ka().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*d,m=o*u,y=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+m*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,p=l*d,m=c*u,y=c*d;e[0]=h+y*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-m,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,p=l*d,m=c*u,y=c*d;e[0]=h-y*o,e[4]=-a*d,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,p=a*d,m=o*u,y=o*d;e[0]=l*u,e[4]=m*c-p,e[8]=h*c+y,e[1]=l*d,e[5]=y*c+h,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=y-h*d,e[8]=m*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+m,e[10]=h-y*d}else if(t.order==="XZY"){let h=a*l,p=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+y,e[5]=a*u,e[9]=p*d-m,e[2]=m*d-p,e[6]=o*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),bi.crossVectors(n,Sn),bi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),bi.crossVectors(n,Sn)),bi.normalize(),Or.crossVectors(Sn,bi),s[0]=bi.x,s[4]=Or.x,s[8]=Sn.x,s[1]=bi.y,s[5]=Or.y,s[9]=Sn.y,s[2]=bi.z,s[6]=Or.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],m=n[2],y=n[6],f=n[10],x=n[14],M=n[3],A=n[7],b=n[11],E=n[15],w=s[0],g=s[4],S=s[8],B=s[12],R=s[1],F=s[5],$=s[9],L=s[13],H=s[2],N=s[6],Y=s[10],O=s[14],G=s[3],U=s[7],W=s[11],ot=s[15];return r[0]=a*w+o*R+l*H+c*G,r[4]=a*g+o*F+l*N+c*U,r[8]=a*S+o*$+l*Y+c*W,r[12]=a*B+o*L+l*O+c*ot,r[1]=u*w+d*R+h*H+p*G,r[5]=u*g+d*F+h*N+p*U,r[9]=u*S+d*$+h*Y+p*W,r[13]=u*B+d*L+h*O+p*ot,r[2]=m*w+y*R+f*H+x*G,r[6]=m*g+y*F+f*N+x*U,r[10]=m*S+y*$+f*Y+x*W,r[14]=m*B+y*L+f*O+x*ot,r[3]=M*w+A*R+b*H+E*G,r[7]=M*g+A*F+b*N+E*U,r[11]=M*S+A*$+b*Y+E*W,r[15]=M*B+A*L+b*O+E*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],p=t[14],m=t[3],y=t[7],f=t[11],x=t[15],M=l*p-c*h,A=o*p-c*d,b=o*h-l*d,E=a*p-c*u,w=a*h-l*u,g=a*d-o*u;return e*(y*M-f*A+x*b)-n*(m*M-f*E+x*w)+s*(m*A-y*E+x*g)-r*(m*b-y*w+f*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],p=t[11],m=t[12],y=t[13],f=t[14],x=t[15],M=e*o-n*a,A=e*l-s*a,b=e*c-r*a,E=n*l-s*o,w=n*c-r*o,g=s*c-r*l,S=u*y-d*m,B=u*f-h*m,R=u*x-p*m,F=d*f-h*y,$=d*x-p*y,L=h*x-p*f,H=M*L-A*$+b*F+E*R-w*B+g*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/H;return t[0]=(o*L-l*$+c*F)*N,t[1]=(s*$-n*L-r*F)*N,t[2]=(y*g-f*w+x*E)*N,t[3]=(h*w-d*g-p*E)*N,t[4]=(l*R-a*L-c*B)*N,t[5]=(e*L-s*R+r*B)*N,t[6]=(f*b-m*g-x*A)*N,t[7]=(u*g-h*b+p*A)*N,t[8]=(a*$-o*R+c*S)*N,t[9]=(n*R-e*$-r*S)*N,t[10]=(m*w-y*b+x*M)*N,t[11]=(d*b-u*w-p*M)*N,t[12]=(o*B-a*F-l*S)*N,t[13]=(e*F-n*B+s*S)*N,t[14]=(y*A-m*E-f*M)*N,t[15]=(u*E-d*A+h*M)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,m=r*d,y=a*u,f=a*d,x=o*d,M=l*c,A=l*u,b=l*d,E=n.x,w=n.y,g=n.z;return s[0]=(1-(y+x))*E,s[1]=(p+b)*E,s[2]=(m-A)*E,s[3]=0,s[4]=(p-b)*w,s[5]=(1-(h+x))*w,s[6]=(f+M)*w,s[7]=0,s[8]=(m+A)*g,s[9]=(f-M)*g,s[10]=(1-(h+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,u=1/o,d=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===In)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===tr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===In)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===tr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ka.prototype.isMatrix4=!0;var Ie=Ka,us=new z,Nn=new Ie,md=new z(0,0,0),gd=new z(1,1,1),bi=new z,Or=new z,Sn=new z,qc=new Ie,$c=new jn,Ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xd=0,Yc=new z,hs=new jn,oi=new Ie,Br=new z,Xs=new z,vd=new z,_d=new jn,Zc=new z(1,0,0),Jc=new z(0,1,0),Kc=new z(0,0,1),jc={type:"added"},yd={type:"removed"},ds={type:"childadded",child:null},cl={type:"childremoved",child:null},ul=!0,hl=!0,zn=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Ti,n=new jn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new oe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=ul,this.matrixWorldAutoUpdate=hl,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Br.copy(t):Br.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Xs,Br,this.up):oi.lookAt(Br,Xs,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(oi),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jc),ds.child=t,this.dispatchEvent(ds),ds.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jc),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,_d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ul}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ul=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl=t}};zn.DEFAULT_UP=new z(0,1,0);var Xi=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,n),x=this._getHandJoint(c,y);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},ki={h:0,s:0,l:0};function dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=cd(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dl(a,r,t+1/3),this.g=dl(a,r,t),this.b=dl(a,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return be.workingToColorSpace(ln.copy(this),t),Math.round(xe(ln.r*255,0,255))*65536+Math.round(xe(ln.g*255,0,255))*256+Math.round(xe(ln.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Tn){be.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(ki),Un.s===0&&(Un.h=ki.h),ki.s===0&&(ki.h=Un.h);let n=sl(Un.h,ki.h,e),s=sl(Un.s,ki.s,e),r=sl(Un.l,ki.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new de;de.NAMES=th;var Qn=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new z,li=new z,fl=new z,ci=new z,fs=new z,ps=new z,Qc=new z,pl=new z,ml=new z,gl=new z,xl=new Me,vl=new Me,_l=new Me,sr=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),li.subVectors(n,e),fl.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(li),l=Fn.dot(fl),c=li.dot(li),u=li.dot(fl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xl.setScalar(0),vl.setScalar(0),_l.setScalar(0),xl.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xl,r.x),a.addScaledVector(vl,r.y),a.addScaledVector(_l,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),li.subVectors(t,e),Fn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Fn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,n),ps.subVectors(r,n),pl.subVectors(t,n);let l=fs.dot(pl),c=ps.dot(pl);if(l<=0&&c<=0)return e.copy(n);ml.subVectors(t,s);let u=fs.dot(ml),d=ps.dot(ml);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(fs,a);gl.subVectors(t,r);let p=fs.dot(gl),m=ps.dot(gl);if(m>=0&&p<=m)return e.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ps,o);let f=u*m-p*d;if(f<=0&&d-u>=0&&p-m>=0)return Qc.subVectors(r,s),o=(d-u)/(d-u+(p-m)),e.copy(s).addScaledVector(Qc,o);let x=1/(f+y+h);return a=y*x,o=h*x,e.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qs),kr.subVectors(this.max,qs),ms.subVectors(t.a,qs),gs.subVectors(t.b,qs),xs.subVectors(t.c,qs),!yl(Md,ms,gs,xs,kr)))return!1;Mi.subVectors(gs,ms),Si.subVectors(xs,gs),Vi.subVectors(ms,xs);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Vi.z,Vi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Vi.z,0,-Vi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Vi.y,Vi.x,0];return yl(e,ms,gs,xs,kr)?(Vr.crossVectors(Mi,Si),e=[Vr.x,Vr.y,Vr.z],yl(e,ms,gs,xs,kr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new z,new z,new z,new z,new z,new z,new z,new z],On=new z,zr=new Ai,ms=new z,gs=new z,xs=new z,Mi=new z,Si=new z,Vi=new z,qs=new z,kr=new z,Vr=new z,Gi=new z,Md=[1,0,0,0,1,0,0,0,1];function yl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),u=n.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var qe=new z,Gr=new bt,Sd=0,Ye=class extends Kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?mc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ud(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hd(t,this.array)}};var Es=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rs=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},wd=new Ai,$s=new z,bl=new z,$i=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(bl)),this.expandByPoint($s.copy(t.center).sub(bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Td=0,Pn=new Ie,Ml=new zn,vs=new z,wn=new Ai,Ys=new Ai,qn=new z,Hr=new z,Wr=new z,Ze=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?Rs:Es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Ml.lookAt(t),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Hr.addVectors(this.boundingBox.min,wn.min),Wr.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Hr),this.boundingBox.expandByPoint(Wr)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Hr.addVectors(wn.min,Ys.min),Wr.addVectors(wn.max,Ys.max),wn.expandByPoint(Hr),wn.expandByPoint(Wr)):(wn.expandByPoint(Ys.min),wn.expandByPoint(Ys.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qn.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(t,c),qn.add(vs)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new z,l[B]=new z;let u=new z,d=new z,h=new z,p=new bt,m=new bt,y=new bt,f=new z,x=new z;function M(B,R,F){c[B]=c[R]=c[F]=1,u.fromBufferAttribute(n,B),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,F),p.fromBufferAttribute(r,B),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,F),d.sub(u),h.sub(u),m.sub(p),y.sub(p);let $=1/(m.x*y.y-y.x*m.y);isFinite($)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar($),x.copy(h).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar($),o[B].add(f),o[R].add(f),o[F].add(f),l[B].add(x),l[R].add(x),l[F].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let B=0,R=A.length;B<R;++B){let F=A[B],$=F.start,L=F.count;for(let H=$,N=Math.min(t.count,$+L);H<N;H+=3)M(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let b=new z,E=new z,w=new z,g=new z;function S(B){w.fromBufferAttribute(s,B),g.copy(w);let R=o[B];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),E.crossVectors(g,R);let $=E.dot(l[B])<0?-1:1;a.setXYZW(B,b.x,b.y,b.z,$)}for(let B=0,R=n.count;B<R;++B)c[B]&&S(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(t)for(let h=0,p=t.count;h<p;h+=3){let m=t.getX(h+0),y=t.getX(h+1),f=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,m=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let x=0;x<u;x++)h[m++]=c[p++]}return new Ye(h,u,d)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sl=new z,Ad=new z,Ed=new oe,Bn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sl.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ed.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rd=0,Ei=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Us,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new de().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new z,wl=new z,Xr=new z,qr=new z,rr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wl.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),qr.copy(this.origin).sub(wl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xr),o=qr.dot(this.direction),l=-qr.dot(Xr),c=qr.lengthSq(),u=Math.abs(1-a*a),d,h,p,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let y=1/u;d*=y,h*=y,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(wl).addScaledVector(Xr,h),p}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,p=t.z-a.z,m=e.x-a.x,y=e.y-a.y,f=e.z-a.z,x=n.x-a.x,M=n.y-a.y,A=n.z-a.z,b=Math.abs(l),E=Math.abs(c),w=Math.abs(u),g,S,B,R,F,$,L,H,N,Y,O,G;if(b>=E&&b>=w?(B=l,$=d,N=m,G=x,l>=0?(g=c,S=u,R=h,F=p,L=y,H=f,Y=M,O=A):(g=u,S=c,R=p,F=h,L=f,H=y,Y=A,O=M)):E>=w?(B=c,$=h,N=y,G=M,c>=0?(g=u,S=l,R=p,F=d,L=f,H=m,Y=A,O=x):(g=l,S=u,R=d,F=p,L=m,H=f,Y=x,O=A)):(B=u,$=p,N=f,G=A,u>=0?(g=l,S=c,R=d,F=h,L=m,H=y,Y=x,O=M):(g=c,S=l,R=h,F=d,L=y,H=m,Y=M,O=x)),B===0)return null;let U=g/B,W=S/B,ot=1/B,Z=R-U*$,gt=F-W*$,V=L-U*N,st=H-W*N,vt=Y-U*G,Tt=O-W*G,xt=vt*st-Tt*V,Mt=Z*Tt-gt*vt,Lt=V*gt-st*Z;if(s){if(xt<0||Mt<0||Lt<0)return null}else if((xt<0||Mt<0||Lt<0)&&(xt>0||Mt>0||Lt>0))return null;let ft=xt+Mt+Lt;if(ft===0)return null;let zt=ot*(xt*$+Mt*N+Lt*G);return(ft>0?zt<0:zt>0)?null:this.at(zt/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ra=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tu=new Ie,Hi=new rr,$r=new $i,eu=new z,Yr=new z,Zr=new z,Jr=new z,nu=new z,iu=new z,su=new z,Kr=new bt,jr=new bt,Qr=new bt,Tl=new Me,ta=new Me,ru=new z,ea=new z,ze=class extends zn{constructor(t=new Ze,e=new Ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ta.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Tl.fromBufferAttribute(a[c],e),o?ta.addScaledVector(Tl,d):ta.addScaledVector(Tl.sub(n),d))}n.add(ta)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!($r.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere($r,eu)===null||Hi.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let f=h[m],x=a[f.materialIndex],M=Math.max(f.start,p.start),A=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let b=M,E=A;b<E;b+=3){let w=o.getX(b),g=o.getX(b+1),S=o.getX(b+2);s=na(this,x,t,n,c,u,d,w,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let f=m,x=y;f<x;f+=3){let M=o.getX(f),A=o.getX(f+1),b=o.getX(f+2);s=na(this,a,t,n,c,u,d,M,A,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let f=h[m],x=a[f.materialIndex],M=Math.max(f.start,p.start),A=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let b=M,E=A;b<E;b+=3){let w=b,g=b+1,S=b+2;s=na(this,x,t,n,c,u,d,w,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=m,x=y;f<x;f+=3){let M=f,A=f+1,b=f+2;s=na(this,a,t,n,c,u,d,M,A,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Cd(i,t,e,n,s,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:i}}function na(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Yr),i.getVertexAttribute("position",l,Zr),i.getVertexAttribute("position",c,Jr);let u=Cd(i,t,e,n,Yr,Zr,Jr,ru);if(u){let d=new z;sr.getBarycoord(ru,Yr,Zr,Jr,d),s&&(i.getVertexAttribute("uv",o,Kr),i.getVertexAttribute("uv",l,jr),i.getVertexAttribute("uv",c,Qr),u.uv=new bt().addScaledVector(Kr,d.x).addScaledVector(jr,d.y).addScaledVector(Qr,d.z)),r&&(i.getVertexAttribute("uv1",o,Kr),i.getVertexAttribute("uv1",l,jr),i.getVertexAttribute("uv1",c,Qr),u.uv1=new bt().addScaledVector(Kr,d.x).addScaledVector(jr,d.y).addScaledVector(Qr,d.z)),a&&(i.getVertexAttribute("normal",o,nu),i.getVertexAttribute("normal",l,iu),i.getVertexAttribute("normal",c,su),u.normal=new z().addScaledVector(nu,d.x).addScaledVector(iu,d.y).addScaledVector(su,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};sr.getNormal(Yr,Zr,Jr,h.normal),u.face=h,u.barycoord=d}return u}var Ca=class extends cn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Be,u=Be,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Wi=new $i,Pd=new bt(.5,.5),ia=new z,Yi=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],m=r[8],y=r[9],f=r[10],x=r[11],M=r[12],A=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,p-u,x-m,E-M).normalize(),s[1].setComponents(c+a,p+u,x+m,E+M).normalize(),s[2].setComponents(c+o,p+d,x+y,E+A).normalize(),s[3].setComponents(c-o,p-d,x-y,E-A).normalize(),n)s[4].setComponents(l,h,f,b).normalize(),s[5].setComponents(c-l,p-h,x-f,E-b).normalize();else if(s[4].setComponents(c-l,p-h,x-f,E-b).normalize(),e===In)s[5].setComponents(c+l,p+h,x+f,E+b).normalize();else if(e===tr)s[5].setComponents(l,h,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=Pd.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},au=new Ie,Pa=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(au,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ia=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ou=new Ie,Dl=new rr,sa=new $i,ra=new z,Zi=class extends zn{constructor(t=new Ze,e=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;ou.copy(s).invert(),Dl.copy(t.ray).applyMatrix4(ou);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=h,y=p;m<y;m++){let f=c.getX(m);ra.fromBufferAttribute(d,f),lu(ra,f,l,s,t,e,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=h,y=p;m<y;m++)ra.fromBufferAttribute(d,m),lu(ra,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lu(i,t,e,n,s,r,a){let o=Dl.distanceSqToPoint(i);if(o<e){let l=new z;Dl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ar=class extends cn{constructor(t=[],e=mi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var pi=class extends cn{constructor(t,e,n=Vn,s,r,a,o=Be,l=Be,c,u=Jn,d=1){if(u!==Jn&&u!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},or=class extends pi{constructor(t,e=Vn,n=mi,s,r,a=Be,o=Be,l,c=Jn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(d,2));function m(y,f,x,M,A,b,E,w,g,S,B){let R=b/g,F=E/S,$=b/2,L=E/2,H=w/2,N=g+1,Y=S+1,O=0,G=0,U=new z;for(let W=0;W<Y;W++){let ot=W*F-L;for(let Z=0;Z<N;Z++){let gt=Z*R-$;U[y]=gt*M,U[f]=ot*A,U[x]=H,c.push(U.x,U.y,U.z),U[y]=0,U[f]=0,U[x]=w>0?1:-1,u.push(U.x,U.y,U.z),d.push(Z/g),d.push(1-W/S),O+=1}}for(let W=0;W<S;W++)for(let ot=0;ot<g;ot++){let Z=h+ot+N*W,gt=h+ot+N*(W+1),V=h+(ot+1)+N*(W+1),st=h+(ot+1)+N*W;l.push(Z,gt,st),l.push(gt,V,st),G+=6}o.addGroup(p,G,B),p+=G,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new Ie;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(xe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(xe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cs=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*d+this.aX,c=h*d+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},La=class extends Cs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,p*=u,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var cu=new z,uu=new z,Al=new gc,El=new gc,Rl=new gc,Ps=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(uu.subVectors(s[0],s[1]).add(s[0]),c=uu);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(cu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=cu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(h),p),f=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),m<1e-4&&(m=y),f<1e-4&&(f=y),Al.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,y,f),El.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,y,f),Rl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,y,f)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),El.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Rl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Al.calc(l),El.calc(l),Rl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Id(i,t){let e=1-i;return e*e*t}function Ld(i,t){return 2*(1-i)*i*t}function Dd(i,t){return i*i*t}function Js(i,t,e,n){return Id(i,t)+Ld(i,e)+Dd(i,n)}function Nd(i,t){let e=1-i;return e*e*e*t}function Ud(i,t){let e=1-i;return 3*e*e*i*t}function Fd(i,t){return 3*(1-i)*i*i*t}function Od(i,t){return i*i*i*t}function Ks(i,t,e,n,s){return Nd(i,t)+Ud(i,e)+Fd(i,n)+Od(i,s)}var cr=class extends En{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(t,s.x,r.x,a.x,o.x),Ks(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends En{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(t,s.x,r.x,a.x,o.x),Ks(t,s.y,r.y,a.y,o.y),Ks(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ur=class extends En{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends En{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hr=class extends En{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends En{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y),Js(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(hu(o,l.x,c.x,u.x,d.x),hu(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:La,CatmullRomCurve3:Ps,CubicBezierCurve:cr,CubicBezierCurve3:Da,EllipseCurve:Cs,LineCurve:ur,LineCurve3:Na,QuadraticBezierCurve:hr,QuadraticBezierCurve3:Ua,SplineCurve:dr}),Fa=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fr=class extends Fa{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ur(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new hr(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new cr(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new dr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Cs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Is=class extends fr{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new fr().fromJSON(s))}return this}};function Bd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=eh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Hd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,d=l;for(let h=e;h<s;h+=e){let p=i[h],m=i[h+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return pr(r,a,e,o,l,c,0),a}function eh(i,t,e,n,s){let r;if(s===tf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=du(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=du(a/n|0,i[a],i[a+1],r);return r&&Ls(r,r.next)&&(gr(r),r=r.next),r}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ls(e,e.next)||Oe(e.prev,e,e.next)===0)){if(gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Yd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?kd(i,n,s,r):zd(i)){t.push(l.i,i.i,c.i),gr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Vd(Ji(i),t),pr(i,t,e,n,s,r,2)):a===2&&Gd(i,t,e,n,s,r):pr(Ji(i),t,e,n,s,r,1);break}}}function zd(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=p&&Zs(s,o,r,l,a,c,m.x,m.y)&&Oe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function kd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,p=Math.min(o,l,c),m=Math.min(u,d,h),y=Math.max(o,l,c),f=Math.max(u,d,h),x=Ul(p,m,t,e,n),M=Ul(y,f,t,e,n),A=i.prevZ,b=i.nextZ;for(;A&&A.z>=x&&b&&b.z<=M;){if(A.x>=p&&A.x<=y&&A.y>=m&&A.y<=f&&A!==s&&A!==a&&Zs(o,u,l,d,c,h,A.x,A.y)&&Oe(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=p&&b.x<=y&&b.y>=m&&b.y<=f&&b!==s&&b!==a&&Zs(o,u,l,d,c,h,b.x,b.y)&&Oe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=x;){if(A.x>=p&&A.x<=y&&A.y>=m&&A.y<=f&&A!==s&&A!==a&&Zs(o,u,l,d,c,h,A.x,A.y)&&Oe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=M;){if(b.x>=p&&b.x<=y&&b.y>=m&&b.y<=f&&b!==s&&b!==a&&Zs(o,u,l,d,c,h,b.x,b.y)&&Oe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Vd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ls(n,s)&&ih(n,e,e.next,s)&&mr(n,s)&&mr(s,n)&&(t.push(n.i,e.i,s.i),gr(e),gr(e.next),e=i=s),e=e.next}while(e!==i);return Ji(e)}function Gd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kd(a,o)){let l=sh(a,o);a=Ji(a,a.next),l=Ji(l,l.next),pr(a,t,e,n,s,r,0),pr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=eh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Jd(c))}s.sort(Wd);for(let r=0;r<s.length;r++)e=Xd(s[r],e);return e}function Wd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xd(i,t){let e=qd(i,t);if(!e)return t;let n=sh(e,i);return Ji(n,n.next),Ji(e,e.next)}function qd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ls(i,e))return e;do{if(Ls(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);mr(e,i)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&$d(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function $d(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Yd(i,t,e,n){let s=i;do s.z===0&&(s.z=Ul(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zd(s)}function Zd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ul(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Zs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&nh(i,t,e,n,s,r,a,o)}function Kd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jd(i,t)&&(mr(i,t)&&mr(t,i)&&Qd(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Ls(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ls(i,t){return i.x===t.x&&i.y===t.y}function ih(i,t,e,n){let s=oa(Oe(i,t,e)),r=oa(Oe(i,t,n)),a=oa(Oe(e,n,i)),o=oa(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&aa(i,e,t)||r===0&&aa(i,n,t)||a===0&&aa(e,i,n)||o===0&&aa(e,t,n))}function aa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oa(i){return i>0?1:i<0?-1:0}function jd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ih(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function mr(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function Qd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sh(i,t){let e=Fl(i.i,i.x,i.y),n=Fl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function du(i,t,e,n){let s=Fl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ol=class{static triangulate(t,e,n=2){return Bd(t,e,n)}},qi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fu(t),pu(n,t);let a=t.length;e.forEach(fu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,pu(n,e[l]);let o=Ol.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function fu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var xr=class i extends Ze{constructor(t=new Is([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:ef,A,b=!1,E,w,g,S;if(x){A=x.getSpacedPoints(u),b=!0,h=!1;let Q=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(u,Q),w=new z,g=new z,S=new z}h||(f=0,p=0,m=0,y=0);let B=o.extractPoints(c),R=B.shape,F=B.holes;!qi.isClockWise(R)&&(R=R.reverse());for(let Q=0,lt=F.length;Q<lt;Q++){let at=F[Q];qi.isClockWise(at)&&(F[Q]=at.reverse())}function L(Q){let at=10000000000000001e-36,yt=Q[0];for(let ut=1;ut<=Q.length;ut++){let it=ut%Q.length,It=Q[it],$t=It.x-yt.x,kt=It.y-yt.y,Ot=$t*$t+kt*kt,P=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(yt.x),Math.abs(yt.y)),ce=at*P*P;if(Ot<=ce){Q.splice(it,1),ut--;continue}yt=It}}L(R),F.forEach(L);let H=F.length,N=R;for(let Q=0;Q<H;Q++){let lt=F[Q];R=R.concat(lt)}function Y(Q,lt,at){return lt||ee("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(lt,at)}let O=R.length;function G(Q,lt,at){let yt,ut,it,It=Q.x-lt.x,$t=Q.y-lt.y,kt=at.x-Q.x,Ot=at.y-Q.y,P=It*It+$t*$t,ce=It*Ot-$t*kt;if(Math.abs(ce)>Number.EPSILON){let Vt=Math.sqrt(P),he=Math.sqrt(kt*kt+Ot*Ot),mt=lt.x-$t/Vt,me=lt.y+It/Vt,Wt=at.x-Ot/he,te=at.y+kt/he,T=((Wt-mt)*Ot-(te-me)*kt)/(It*Ot-$t*kt);yt=mt+It*T-Q.x,ut=me+$t*T-Q.y;let v=yt*yt+ut*ut;if(v<=2)return new bt(yt,ut);it=Math.sqrt(v/2)}else{let Vt=!1;It>Number.EPSILON?kt>Number.EPSILON&&(Vt=!0):It<-Number.EPSILON?kt<-Number.EPSILON&&(Vt=!0):Math.sign($t)===Math.sign(Ot)&&(Vt=!0),Vt?(yt=-$t,ut=It,it=Math.sqrt(P)):(yt=It,ut=$t,it=Math.sqrt(P/2))}return new bt(yt/it,ut/it)}let U=[];for(let Q=0,lt=N.length,at=lt-1,yt=Q+1;Q<lt;Q++,at++,yt++)at===lt&&(at=0),yt===lt&&(yt=0),U[Q]=G(N[Q],N[at],N[yt]);let W=[],ot,Z=U.concat();for(let Q=0,lt=H;Q<lt;Q++){let at=F[Q];ot=[];for(let yt=0,ut=at.length,it=ut-1,It=yt+1;yt<ut;yt++,it++,It++)it===ut&&(it=0),It===ut&&(It=0),ot[yt]=G(at[yt],at[it],at[It]);W.push(ot),Z=Z.concat(ot)}let gt;if(f===0)gt=qi.triangulateShape(N,F);else{let Q=[],lt=[];for(let at=0;at<f;at++){let yt=at/f,ut=p*Math.cos(yt*Math.PI/2),it=m*Math.sin(yt*Math.PI/2)+y;for(let It=0,$t=N.length;It<$t;It++){let kt=Y(N[It],U[It],it);Mt(kt.x,kt.y,-ut),yt===0&&Q.push(kt)}for(let It=0,$t=H;It<$t;It++){let kt=F[It];ot=W[It];let Ot=[];for(let P=0,ce=kt.length;P<ce;P++){let Vt=Y(kt[P],ot[P],it);Mt(Vt.x,Vt.y,-ut),yt===0&&Ot.push(Vt)}yt===0&&lt.push(Ot)}}gt=qi.triangulateShape(Q,lt)}let V=gt.length,st=m+y;for(let Q=0;Q<O;Q++){let lt=h?Y(R[Q],Z[Q],st):R[Q];b?(g.copy(E.normals[0]).multiplyScalar(lt.x),w.copy(E.binormals[0]).multiplyScalar(lt.y),S.copy(A[0]).add(g).add(w),Mt(S.x,S.y,S.z)):Mt(lt.x,lt.y,0)}for(let Q=1;Q<=u;Q++)for(let lt=0;lt<O;lt++){let at=h?Y(R[lt],Z[lt],st):R[lt];b?(g.copy(E.normals[Q]).multiplyScalar(at.x),w.copy(E.binormals[Q]).multiplyScalar(at.y),S.copy(A[Q]).add(g).add(w),Mt(S.x,S.y,S.z)):Mt(at.x,at.y,d/u*Q)}for(let Q=f-1;Q>=0;Q--){let lt=Q/f,at=p*Math.cos(lt*Math.PI/2),yt=m*Math.sin(lt*Math.PI/2)+y;for(let ut=0,it=N.length;ut<it;ut++){let It=Y(N[ut],U[ut],yt);Mt(It.x,It.y,d+at)}for(let ut=0,it=F.length;ut<it;ut++){let It=F[ut];ot=W[ut];for(let $t=0,kt=It.length;$t<kt;$t++){let Ot=Y(It[$t],ot[$t],yt);b?Mt(Ot.x,Ot.y+A[u-1].y,A[u-1].x+at):Mt(Ot.x,Ot.y,d+at)}}}vt(),Tt();function vt(){let Q=s.length/3;if(h){let lt=0,at=O*lt;for(let yt=0;yt<V;yt++){let ut=gt[yt];Lt(ut[2]+at,ut[1]+at,ut[0]+at)}lt=u+f*2,at=O*lt;for(let yt=0;yt<V;yt++){let ut=gt[yt];Lt(ut[0]+at,ut[1]+at,ut[2]+at)}}else{for(let lt=0;lt<V;lt++){let at=gt[lt];Lt(at[2],at[1],at[0])}for(let lt=0;lt<V;lt++){let at=gt[lt];Lt(at[0]+O*u,at[1]+O*u,at[2]+O*u)}}n.addGroup(Q,s.length/3-Q,0)}function Tt(){let Q=s.length/3,lt=0;xt(N,lt),lt+=N.length;for(let at=0,yt=F.length;at<yt;at++){let ut=F[at];xt(ut,lt),lt+=ut.length}n.addGroup(Q,s.length/3-Q,1)}function xt(Q,lt){let at=Q.length;for(;--at>=0;){let yt=at,ut=at-1;ut<0&&(ut=Q.length-1);for(let it=0,It=u+f*2;it<It;it++){let $t=O*it,kt=O*(it+1),Ot=lt+yt+$t,P=lt+ut+$t,ce=lt+ut+kt,Vt=lt+yt+kt;ft(Ot,P,ce,Vt)}}}function Mt(Q,lt,at){l.push(Q),l.push(lt),l.push(at)}function Lt(Q,lt,at){zt(Q),zt(lt),zt(at);let yt=s.length/3,ut=M.generateTopUV(n,s,yt-3,yt-2,yt-1);qt(ut[0]),qt(ut[1]),qt(ut[2])}function ft(Q,lt,at,yt){zt(Q),zt(lt),zt(yt),zt(lt),zt(at),zt(yt);let ut=s.length/3,it=M.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);qt(it[0]),qt(it[1]),qt(it[3]),qt(it[1]),qt(it[2]),qt(it[3])}function zt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function qt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nl[s.type]().fromJSON(s)),new i(n,t.options)}},ef={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new bt(r,a),new bt(o,l),new bt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[s*3],p=t[s*3+1],m=t[s*3+2],y=t[r*3],f=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new bt(a,1-l),new bt(c,1-d),new bt(h,1-m),new bt(y,1-x)]:[new bt(o,1-l),new bt(u,1-d),new bt(p,1-m),new bt(f,1-x)]}};function nf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _n=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,p=[],m=[],y=[],f=[];for(let x=0;x<u;x++){let M=x*h-a;for(let A=0;A<c;A++){let b=A*d-r;m.push(b,-M,0),y.push(0,0,1),f.push(A/o),f.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let A=M+c*x,b=M+c*(x+1),E=M+1+c*(x+1),w=M+1+c*x;p.push(A,b,w),p.push(b,E,w)}this.setIndex(p),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(mu(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(mu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var rh={clone:ns,merge:hn},rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new de().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oa=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ba=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Il:r=t,o=2*e-n;break;case Ll:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Il:a=t,l=2*n-e;break;case Ll:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),y=m*m,f=y*m,x=-h*f+2*h*y-h*m,M=(1+h)*f+(-1.5-2*h)*y+(-.5+h)*m+1,A=(-1-p)*f+(1.5+p)*y+.5*m,b=p*f-p*y;for(let E=0;E!==o;++E)r[E]=x*a[u+E]+M*a[c+E]+A*a[l+E]+b*a[d+E];return r}},Va=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Ga=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ha=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-e)/(s-e),y=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*m;return r}let h=o*2,p=t-1;for(let m=0;m!==o;++m){let y=a[c+m],f=a[l+m],x=p*h+m*2,M=d[x],A=d[x+1],b=t*h+m*2,E=u[b],w=u[b+1],g=lf(n,e,M,E,s);r[m]=ah(g,y,A,w,f)}return r}};function ah(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function of(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function lf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ah(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=of(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_s(e,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_s(t.times,Array),values:_s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),la(t.settings)&&(n.settings={inTangents:_s(t.settings.inTangents,Array),outTangents:_s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ha(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case Cl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;la(this.settings)&&(gu(this.settings.inTangents,t),gu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;la(this.settings)&&(xu(this.settings.inTangents,t),xu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ld(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let m=0;m!==n;++m){let y=e[d+m];if(y!==e[h+m]||y!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Sa;var Pi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=js;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="color";var Xa=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="number";var qa=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},vr=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Rn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=js;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="vector";var Ya=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},oh=new Ya,Za=class{constructor(t){this.manager=t!==void 0?t:oh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Za.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=new z,ua=new jn,$n=new z,_r=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ca,ua,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ua,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ca,ua,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ua,$n.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wi=new z,vu=new bt,_u=new bt,fn=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,vu,_u),e.subVectors(_u,vu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(il*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ki=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ji=class extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ys=-90,bs=1,Ds=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(ys,bs,t,e);s.layers=this.layers,this.add(s);let r=new fn(ys,bs,t,e);r.layers=this.layers,this.add(r);let a=new fn(ys,bs,t,e);a.layers=this.layers,this.add(a);let o=new fn(ys,bs,t,e);o.layers=this.layers,this.add(o);let l=new fn(ys,bs,t,e);l.layers=this.layers,this.add(l);let c=new fn(ys,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ja=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vc="\\[\\]\\.:\\/",cf=new RegExp("["+vc+"]","g"),_c="[^"+vc+"]",uf="[^"+vc.replace("\\.","")+"]",hf=/((?:WC+[\/:])*)/.source.replace("WC",_c),df=/(WCOD+)?/.source.replace("WCOD",uf),ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),mf=new RegExp("^"+hf+df+ff+pf+"$"),gf=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"],Bl=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cf,"")}static parseTrackName(t){let e=mf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(e.objectIndex)||ha.includes(s)||ha.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Bl;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qx=new Float32Array(1);var Tc=class Tc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Tc.prototype.isMatrix2=!0;var zl=Tc;function yc(i,t,e,n){let s=xf(n);switch(e){case ac:return i*t;case lc:return i*t/s.components*s.byteLength;case no:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case io:return i*t*2/s.components*s.byteLength;case oc:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case so:return i*t*4/s.components*s.byteLength;case Sr:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ao:case lo:return Math.max(i,16)*Math.max(t,8)/4;case ro:case oo:return Math.max(i,8)*Math.max(t,8)/2;case co:case uo:case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case Er:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Po:case Io:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Do:case No:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rr:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xf(i){switch(i){case Cn:case nc:return{byteLength:1,components:1};case Bs:case ic:case Gn:return{byteLength:2,components:1};case to:case eo:return{byteLength:2,components:4};case Vn:case Qa:case yn:return{byteLength:4,components:1};case sc:case rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ch(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tf(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let p=0;for(let m=1;m<h.length;m++){let y=h[p],f=h[m];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++p,h[p]=f)}h.length=p+1;for(let m=0,y=h.length;m<y;m++){let f=h[m];i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,If=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,kf=`#ifdef USE_BUMPMAP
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xp=`#ifdef USE_ANISOTROPY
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mp=`PhysicalMaterial material;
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
#endif`,Sp=`uniform sampler2D dfgLUT;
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
}`,wp=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,um=`float getShadowMask() {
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
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Am=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform float backgroundBlurriness;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`#include <common>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
}`,Dm=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,km=`uniform vec3 diffuse;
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
}`,Vm=`#define LAMBERT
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
}`,Gm=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define NORMAL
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
}`,qm=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,Zm=`#define STANDARD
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
}`,Jm=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,jm=`#define TOON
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
}`,Qm=`uniform float size;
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
}`,pe={alphahash_fragment:Af,alphahash_pars_fragment:Ef,alphamap_fragment:Rf,alphamap_pars_fragment:Cf,alphatest_fragment:Pf,alphatest_pars_fragment:If,aomap_fragment:Lf,aomap_pars_fragment:Df,batching_pars_vertex:Nf,batching_vertex:Uf,begin_vertex:Ff,beginnormal_vertex:Of,bsdfs:Bf,iridescence_fragment:zf,bumpmap_pars_fragment:kf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Wf,color_fragment:Xf,color_pars_fragment:qf,color_pars_vertex:$f,color_vertex:Yf,common:Zf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:xp,envmap_vertex:op,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:up,fog_pars_fragment:hp,gradientmap_pars_fragment:dp,lightmap_pars_fragment:fp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:vp,lights_toon_pars_fragment:_p,lights_phong_fragment:yp,lights_phong_pars_fragment:bp,lights_physical_fragment:Mp,lights_physical_pars_fragment:Sp,lights_fragment_begin:wp,lights_fragment_maps:Tp,lights_fragment_end:Ap,lightprobes_pars_fragment:Ep,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Ip,map_fragment:Lp,map_pars_fragment:Dp,map_particle_fragment:Np,map_particle_pars_fragment:Up,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:Bp,morphcolor_vertex:zp,morphnormal_vertex:kp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Gp,normal_fragment_begin:Hp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:$p,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:Qp,packing:tm,premultiplied_alpha_fragment:em,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:om,shadowmap_pars_vertex:lm,shadowmap_vertex:cm,shadowmask_pars_fragment:um,skinbase_vertex:hm,skinning_pars_vertex:dm,skinning_vertex:fm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:xm,tonemapping_pars_fragment:vm,transmission_fragment:_m,transmission_pars_fragment:ym,uv_pars_fragment:bm,uv_pars_vertex:Mm,uv_vertex:Sm,worldpos_vertex:wm,background_vert:Tm,background_frag:Am,backgroundCube_vert:Em,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Pm,depth_vert:Im,depth_frag:Lm,distance_vert:Dm,distance_frag:Nm,equirect_vert:Um,equirect_frag:Fm,linedashed_vert:Om,linedashed_frag:Bm,meshbasic_vert:zm,meshbasic_frag:km,meshlambert_vert:Vm,meshlambert_frag:Gm,meshmatcap_vert:Hm,meshmatcap_frag:Wm,meshnormal_vert:Xm,meshnormal_frag:qm,meshphong_vert:$m,meshphong_frag:Ym,meshphysical_vert:Zm,meshphysical_frag:Jm,meshtoon_vert:Km,meshtoon_frag:jm,points_vert:Qm,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},Ir=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Qi});r.uniforms.tEquirect.value=e;let a=new ze(s,r),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=nn),new Ds(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new ze(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ko(i,t,e){return new Ir(i,{minFilter:ts,generateMipmaps:t,type:Gn,colorSpace:fi,depthBuffer:e})}function Vs(i,t,e){return new Ne({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:pn,blending:Qi,depthTest:!1,depthWrite:!1})}function lh(i){return Vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ch(i){return Vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rg=256,uh=256,ag=512,Rc=class{constructor(t){this._cubeMapGenerator=new zo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fo(6/r),16),rg),o=Math.min(2*a,uh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ko(a,!1,!1),n.texture.minFilter=nn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=og());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fo(s),uh),ag);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ko(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function og(){return Vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},ri={basic:{uniforms:hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:hn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:hn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:hn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:hn([Nt.points,Nt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:hn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:hn([Nt.common,Nt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:hn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:hn([Nt.sprite,Nt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:hn([Nt.common,Nt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:hn([Nt.lights,Nt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ri.physical={uniforms:hn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Oo={r:0,b:0,g:0},lg=new Ie,Ph=new oe;Ph.set(-1,0,0,0,1,0,0,0,1);function cg(i,t,e,n,s,r){let a=new de(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,p=new WeakMap,m=null;function y(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let g=w.mapping;(g===mi||g===Di||g===br||g===Mr)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(E):w=t.get(w)}return w}function f(E){let w=E.background,g=p.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(E,g));let S=E.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==S){let B=w.image;if(!(B&&(w.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;m===null&&(m=new Rc(i)),g.renderTarget=m.fromTexture(w,S,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function x(E){let w=!1,g=y(E);g===null?A(a,o):g&&g.isColor&&(A(g,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,w){let g=y(w);g&&g.isCubeTexture?(c===void 0&&(c=new ze(new Ri(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:ns(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,B,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ph),c.material.toneMapped=be.getTransfer(g.colorSpace)!==Te,(u!==g||d!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ze(new _n(2,2),new Ne({name:"BackgroundMaterial",uniforms:ns(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=be.getTransfer(g.colorSpace)!==Te,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,w){E.getRGB(Oo,xc(i)),e.buffers.color.setClear(Oo.r,Oo.g,Oo.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:x,addToRenderList:M,dispose:b}}function ug(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(F,$,L,H,N){let Y=!1,O=d(F,H,L,$);r!==O&&(r=O,c(r.object)),Y=p(F,H,L,N),Y&&m(F,H,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,b(F,$,L,H),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function d(F,$,L,H){let N=H.wireframe===!0,Y=n[$.id];Y===void 0&&(Y={},n[$.id]=Y);let O=F.isInstancedMesh===!0?F.id:0,G=Y[O];G===void 0&&(G={},Y[O]=G);let U=G[L.id];U===void 0&&(U={},G[L.id]=U);let W=U[N];return W===void 0&&(W=h(l()),U[N]=W),W}function h(F){let $=[],L=[],H=[];for(let N=0;N<e;N++)$[N]=0,L[N]=0,H[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:L,attributeDivisors:H,object:F,attributes:{},index:null}}function p(F,$,L,H){let N=r.attributes,Y=$.attributes,O=0,G=L.getAttributes();for(let U in G)if(G[U].location>=0){let ot=N[U],Z=Y[U];if(Z===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor)),ot===void 0||ot.attribute!==Z||Z&&ot.data!==Z.data)return!0;O++}return r.attributesNum!==O||r.index!==H}function m(F,$,L,H){let N={},Y=$.attributes,O=0,G=L.getAttributes();for(let U in G)if(G[U].location>=0){let ot=Y[U];ot===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(ot=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(ot=F.instanceColor));let Z={};Z.attribute=ot,ot&&ot.data&&(Z.data=ot.data),N[U]=Z,O++}r.attributes=N,r.attributesNum=O,r.index=H}function y(){let F=r.newAttributes;for(let $=0,L=F.length;$<L;$++)F[$]=0}function f(F){x(F,0)}function x(F,$){let L=r.newAttributes,H=r.enabledAttributes,N=r.attributeDivisors;L[F]=1,H[F]===0&&(i.enableVertexAttribArray(F),H[F]=1),N[F]!==$&&(i.vertexAttribDivisor(F,$),N[F]=$)}function M(){let F=r.newAttributes,$=r.enabledAttributes;for(let L=0,H=$.length;L<H;L++)$[L]!==F[L]&&(i.disableVertexAttribArray(L),$[L]=0)}function A(F,$,L,H,N,Y,O){O===!0?i.vertexAttribIPointer(F,$,L,N,Y):i.vertexAttribPointer(F,$,L,H,N,Y)}function b(F,$,L,H){y();let N=H.attributes,Y=L.getAttributes(),O=$.defaultAttributeValues;for(let G in Y){let U=Y[G];if(U.location>=0){let W=N[G];if(W===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(W=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(W=F.instanceColor)),W!==void 0){let ot=W.normalized,Z=W.itemSize,gt=t.get(W);if(gt===void 0)continue;let V=gt.buffer,st=gt.type,vt=gt.bytesPerElement,Tt=st===i.INT||st===i.UNSIGNED_INT||W.gpuType===Qa;if(W.isInterleavedBufferAttribute){let xt=W.data,Mt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Lt=W.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let ft=0;ft<U.locationSize;ft++)x(U.location+ft,xt.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ft=0;ft<U.locationSize;ft++)f(U.location+ft);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ft=0;ft<U.locationSize;ft++)A(U.location+ft,Z/U.locationSize,st,ot,Mt*vt,(Lt+Z/U.locationSize*ft)*vt,Tt)}else{if(W.isInstancedBufferAttribute){for(let xt=0;xt<U.locationSize;xt++)x(U.location+xt,W.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let xt=0;xt<U.locationSize;xt++)f(U.location+xt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let xt=0;xt<U.locationSize;xt++)A(U.location+xt,Z/U.locationSize,st,ot,Z*vt,Z/U.locationSize*xt*vt,Tt)}}else if(O!==void 0){let ot=O[G];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(U.location,ot);break;case 3:i.vertexAttrib3fv(U.location,ot);break;case 4:i.vertexAttrib4fv(U.location,ot);break;default:i.vertexAttrib1fv(U.location,ot)}}}}M()}function E(){B();for(let F in n){let $=n[F];for(let L in $){let H=$[L];for(let N in H){let Y=H[N];for(let O in Y)u(Y[O].object),delete Y[O];delete H[N]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let $=n[F.id];for(let L in $){let H=$[L];for(let N in H){let Y=H[N];for(let O in Y)u(Y[O].object),delete Y[O];delete H[N]}}delete n[F.id]}function g(F){for(let $ in n){let L=n[$];for(let H in L){let N=L[H];if(N[F.id]===void 0)continue;let Y=N[F.id];for(let O in Y)u(Y[O].object),delete Y[O];delete N[F.id]}}}function S(F){for(let $ in n){let L=n[$],H=F.isInstancedMesh===!0?F.id:0,N=L[H];if(N!==void 0){for(let Y in N){let O=N[Y];for(let G in O)u(O[G].object),delete O[G];delete N[Y]}delete L[H],Object.keys(L).length===0&&delete n[$]}}}function B(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:f,disableUnusedAttributes:M}}function hg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Hn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Cn&&g!==yn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:f,maxAttributes:x,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,maxSamples:E,samples:w}}function fg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bn,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){let m=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,x=i.get(d);if(!s||m===null||m.length===0||r&&!f)r?u(null):c();else{let M=r?0:n,A=M*4,b=x.clippingState||null;l.value=b,b=u(m,h,A,p);for(let E=0;E!==A;++E)b[E]=e[E];x.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,p,m){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,m!==!0||f===null){let x=p+y*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<x)&&(f=new Float32Array(x));for(let A=0,b=p;A!==y;++A,b+=4)a.copy(d[A]).applyMatrix4(M,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var hh=256,pg=3,mg=20,Ih=256,Lh=16,gg=3,xg=new z,vg=new de,Vo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=xg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(vg));let f=new Ds(n,s,u);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hh,Fo(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Di?this._setSize(t.image.length===0?hh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ko(t,!1,!1),n=Math.log2(t)-pg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ko(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_g(),this._integrationMaterial=yg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-gg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ih*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function _g(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ih}u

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
	`)}function yg(){return Vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lh}},`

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
	`)}function bg(){return Vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Mg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===br||p===Mr)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new Ir(m.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,m=p===br||p===Mr,y=p===mi||p===Di;if(m||y){let f=e.get(h),x=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new Vo(i)),f=m?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),f.texture;if(f!==void 0)return f.texture;{let M=h.image;return m&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Vo(i)),f=m?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,p){return p===br?h.mapping=mi:p===Mr&&(h.mapping=Di),h}function l(h){let p=0,m=6;for(let y=0;y<m;y++)h[y]!==void 0&&p++;return p===m}function c(h){let p=h.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Sg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function wg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(m){let y=m.attributes;for(let f in y)t.update(y[f],i.ARRAY_BUFFER)}function d(m){let y=m.index,f=m.attributes.position,x=0;if(f===void 0)return;let M=y!==null?y.count:f.count-1,A=f.count>=65535?Rs:Es,b=new A(Math.ceil(M/3)*6,1),E=b.array;if(y!==null){let g=y.array;x=y.version;for(let S=0,B=0;S<M;S+=3){let R=g[S+0],F=g[S+1],$=g[S+2];E[B++]=R,E[B++]=F,E[B++]=F,E[B++]=$,E[B++]=$,E[B++]=R}}else{x=f.version;for(let g=0,S=0;g<M;g+=3){let B=g+0,R=g+1,F=g+2;E[S++]=B,E[S++]=R,E[S++]=R,E[S++]=F,E[S++]=F,E[S++]=B}}b.version=x;let w=r.get(m);w&&t.remove(w),r.set(m,b)}function h(m){let y=r.get(m);if(y){let f=m.index;f!==null&&y.version<f.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function Tg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*a,p),e.update(h,n,p))}function u(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let y=0;for(let f=0;f<p;f++)y+=h[f];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ag(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Eg(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let B=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;p===!0&&(A=1),m===!0&&(A=2),y===!0&&(A=3);let b=o.attributes.position.count*A,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*E*4*d),g=new nr(w,b,E,d);g.type=yn,g.needsUpdate=!0;let S=A*4;for(let R=0;R<d;R++){let F=f[R],$=x[R],L=M[R],H=b*E*4*R;for(let N=0;N<F.count;N++){let Y=N*S;p===!0&&(s.fromBufferAttribute(F,N),w[H+Y+0]=s.x,w[H+Y+1]=s.y,w[H+Y+2]=s.z,w[H+Y+3]=0),m===!0&&(s.fromBufferAttribute($,N),w[H+Y+4]=s.x,w[H+Y+5]=s.y,w[H+Y+6]=s.z,w[H+Y+7]=0),y===!0&&(s.fromBufferAttribute(L,N),w[H+Y+8]=s.x,w[H+Y+9]=s.y,w[H+Y+10]=s.z,w[H+Y+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new bt(b,E)},n.set(o,h),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Rg(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Cg={[$l]:"LINEAR_TONE_MAPPING",[Yl]:"REINHARD_TONE_MAPPING",[Zl]:"CINEON_TONE_MAPPING",[Jl]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function Pg(i,t,e,n,s,r){let a=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ze;u.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let d=new Oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ze(u,d),p=new Ki(-1,1,1,-1,0,1),m=null,y=null,f=!1,x,M=null,A=[],b=!1,E=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let S=0;S<A.length;S++){let B=A[S];B.setSize&&B.setSize(w,g)}},this.setEffects=function(w){A=w,b=A.length>0&&A[0].isRenderPass===!0;let g=a.width,S=a.height;A.length>0&&o===null&&(o=new An(g,S,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new An(g,S,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&A.some(R=>R.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new pi(g,S),r===!0&&(c.format=ii,c.type=es)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let R=0;R<A.length;R++){let F=A[R];F.setSize&&F.setSize(g,S),B&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(w,g){if(f||w.toneMapping===ni&&A.length===0)return!1;if(M=g,g!==null){let S=g.width,B=g.height;(a.width!==S||a.height!==B)&&this.setSize(S,B)}return b===!1&&w.setRenderTarget(a),x=w.toneMapping,w.toneMapping=ni,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=x,f=!0;let g=performance.now(),S=(g-E)/1e3;E=g;let B=a,R=o;for(let F=0;F<A.length;F++){let $=A[F];$.enabled!==!1&&($.render(w,R,B,S),$.needsSwap!==!1&&(B=R,R=R===o?l:o))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,d.defines={},be.getTransfer(m)===Te&&(d.defines.SRGB_TRANSFER="");let F=Cg[y];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=B.texture,w.setRenderTarget(M),w.render(h,p),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Dh=new cn,Nh=new pi(1,1),Uh=new or(1),Fh=new nr,Oh=new Ea,Bh=new ar,dh=[],fh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Gs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ho(i,t){let e=fh[t];e===void 0&&(e=new Int32Array(t),fh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function Ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),Ke(e,n)}}function Fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),Ke(e,n)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),Ke(e,n)}}function Bg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function Gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Wo(i){return i.version===0&&(i.compareFunction=dc,i.needsUpdate=!0),i}function qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wo(Nh):r=Dh,e.setTexture2D(t||r,s)}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Oh,s)}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wo(Uh):r=Bh,e.setTextureCube(t||r,s)}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fh,s)}function Jg(i){switch(i){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return Ng;case 35674:return Ug;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}function Kg(i,t){i.uniform1fv(this.addr,t)}function jg(i,t){let e=Gs(t,this.size,2);i.uniform2fv(this.addr,e)}function Qg(i,t){let e=Gs(t,this.size,3);i.uniform3fv(this.addr,e)}function t0(i,t){let e=Gs(t,this.size,4);i.uniform4fv(this.addr,e)}function e0(i,t){let e=Gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n0(i,t){let e=Gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i0(i,t){let e=Gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s0(i,t){i.uniform1iv(this.addr,t)}function r0(i,t){i.uniform2iv(this.addr,t)}function a0(i,t){i.uniform3iv(this.addr,t)}function o0(i,t){i.uniform4iv(this.addr,t)}function l0(i,t){i.uniform1uiv(this.addr,t)}function c0(i,t){i.uniform2uiv(this.addr,t)}function u0(i,t){i.uniform3uiv(this.addr,t)}function h0(i,t){i.uniform4uiv(this.addr,t)}function d0(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wo(Nh):a=Dh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function f0(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Oh,r[a])}function p0(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wo(Uh):a=Bh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function m0(i,t,e){let n=this.cache,s=t.length,r=Ho(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fh,r[a])}function g0(i){switch(i){case 5126:return Kg;case 35664:return jg;case 35665:return Qg;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return l0;case 36294:return c0;case 36295:return u0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}var Cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jg(e.type)}},Pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g0(e.type)}},Ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function xh(i,t){i.seq.push(t),i.map[t.id]=t}function x0(i,t,e){let n=i.name,s=n.length;for(Ac.lastIndex=0;;){let r=Ac.exec(n),a=Ac.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xh(e,c===void 0?new Cc(o,i,t):new Pc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Ic(o),xh(e,d)),e=d}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);x0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function vh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v0=37297,_0=0;function y0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _h=new oe;function b0(i){be._getMatrix(_h,be.workingColorSpace,i);let t=`mat3( ${_h.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Qs:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+y0(i.getShaderSource(t),o)}else return r}function M0(i,t){let e=b0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S0={[$l]:"Linear",[Yl]:"Reinhard",[Zl]:"Cineon",[Jl]:"ACESFilmic",[jl]:"AgX",[Ql]:"Neutral",[Kl]:"Custom"};function w0(i,t){let e=S0[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new z;function T0(){be.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function E0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function R0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pr(i){return i!==""}function bh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(C0,P0)}function P0(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lc(e)}var I0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sh(i){return i.replace(I0,L0)}function L0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var D0={[yr]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function N0(i){return D0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U0={[Di]:"ENVMAP_MODE_REFRACTION"};function F0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":U0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O0={[ql]:"ENVMAP_BLENDING_MULTIPLY",[Bu]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function B0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":O0[i.combine]||"ENVMAP_BLENDING_NONE"}function z0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=N0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=F0(e),d=B0(e),h=A0(e),p=E0(r),m=s.createProgram(),y,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),f.length>0&&(f+=`
`)):(y=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),f=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?pe.tonemapping_pars_fragment:"",e.toneMapping!==ni?w0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,M0("linearToOutputTexel",e.outputColorSpace),T0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),a=Lc(a),a=bh(a,e),a=Mh(a,e),o=Lc(o),o=bh(o,e),o=Mh(o,e),a=Sh(a),o=Sh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=x+y+a,A=x+f+o,b=vh(s,s.VERTEX_SHADER,M),E=vh(s,s.FRAGMENT_SHADER,A);s.attachShader(m,b),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",$=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(E)||"",H=F.trim(),N=$.trim(),Y=L.trim(),O=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,E);else{let U=yh(s,b,"vertex"),W=yh(s,E,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+U+`
`+W)}else H!==""?ne("WebGLProgram: Program Info Log:",H):(N===""||Y==="")&&(G=!1);G&&(R.diagnostics={runnable:O,programLog:H,vertexShader:{log:N,prefix:y},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(b),s.deleteShader(E),g=new ks(s,m),S=R0(s,m)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(m,v0)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=E,this}var k0=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nc(t),e.set(t,n)),n}},Nc=class{constructor(t){this.id=k0++,this.code=t,this.usedTimes=0}};function V0(i){return i===Ni||i===Er||i===Rr}function G0(i,t,e,n,s,r){let a=new ir,o=new Dc,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,B,R,F,$){let L=R.fog,H=F.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=t.get(g.envMap||N,Y),G=h[g.type],U=n.precision;g.precision!==null&&(U=n.getMaxPrecision(g.precision),U!==g.precision&&ne("WebGLProgram.getParameters:",g.precision,"not supported, using",U,"instead."));let W=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ot=W!==void 0?W.length:0,Z=0;H.morphAttributes.position!==void 0&&(Z=1),H.morphAttributes.normal!==void 0&&(Z=2),H.morphAttributes.color!==void 0&&(Z=3);let gt,V,st,vt;if(G){let Pt=ri[G];gt=Pt.vertexShader,V=Pt.fragmentShader}else{gt=g.vertexShader,V=g.fragmentShader;let Pt=o.getVertexShaderStage(g),ae=o.getFragmentShaderStage(g);o.update(g,Pt,ae),st=Pt.id,vt=ae.id}let Tt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Mt=F.isInstancedMesh===!0,Lt=F.isBatchedMesh===!0,ft=!!g.map,zt=!!g.matcap,qt=!!O,Q=qt&&O.isPMREMTexture===!0,lt=!!g.aoMap,at=!!g.lightMap,yt=!!g.bumpMap&&g.wireframe===!1,ut=!!g.normalMap,it=!!g.displacementMap,It=!!g.emissiveMap,$t=!!g.metalnessMap,kt=!!g.roughnessMap,Ot=g.anisotropy>0,P=g.clearcoat>0,ce=g.diffuseRoughness>0,Vt=g.dispersion>0,he=g.retroreflectivity>0,mt=g.iridescence>0,me=g.sheen>0,Wt=g.transmission>0,te=Ot&&!!g.anisotropyMap,T=P&&!!g.clearcoatMap,v=P&&!!g.clearcoatNormalMap,X=P&&!!g.clearcoatRoughnessMap,ht=ce&&!!g.diffuseRoughnessMap,nt=mt&&!!g.iridescenceMap,St=mt&&!!g.iridescenceThicknessMap,wt=me&&!!g.sheenColorMap,K=me&&!!g.sheenRoughnessMap,tt=!!g.specularMap,_t=!!g.specularColorMap,Bt=!!g.specularIntensityMap,C=Wt&&!!g.transmissionMap,j=Wt&&!!g.thicknessMap,ct=!!g.gradientMap,pt=!!g.alphaMap,At=g.alphaTest>0,Ct=!!g.alphaHash,jt=!!g.extensions,dt=ni;g.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(dt=i.toneMapping);let le=Q?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Xt={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:gt,fragmentShader:V,defines:g.defines,customVertexShaderID:st,customFragmentShaderID:vt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:U,batching:Lt,batchingColor:Lt&&F._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&F.instanceColor!==null,instancingMorph:Mt&&F.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ft,matcap:zt,envMap:qt,envMapMode:qt&&O.mapping,envMapPMREM:Q,envMapMaxLod:Q?le.length-1:null,envMapSize:Q?le[0].width:null,aoMap:lt,lightMap:at,bumpMap:yt,normalMap:ut,displacementMap:it,emissiveMap:It,normalMapObjectSpace:ut&&g.normalMapType===Gu,normalMapTangentSpace:ut&&g.normalMapType===cc,packedNormalMap:ut&&g.normalMapType===cc&&V0(g.normalMap.format),metalnessMap:$t,roughnessMap:kt,anisotropy:Ot,anisotropyMap:te,clearcoat:P,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:X,diffuseRoughness:ce,diffuseRoughnessMap:ht,dispersion:Vt,retroreflection:he,iridescence:mt,iridescenceMap:nt,iridescenceThicknessMap:St,sheen:me,sheenColorMap:wt,sheenRoughnessMap:K,specularMap:tt,specularColorMap:_t,specularIntensityMap:Bt,transmission:Wt,transmissionMap:C,thicknessMap:j,gradientMap:ct,opaque:g.transparent===!1&&g.blending===Us&&g.alphaToCoverage===!1,alphaMap:pt,alphaTest:At,alphaHash:Ct,combine:g.combine,mapUv:ft&&p(g.map.channel),aoMapUv:lt&&p(g.aoMap.channel),lightMapUv:at&&p(g.lightMap.channel),bumpMapUv:yt&&p(g.bumpMap.channel),normalMapUv:ut&&p(g.normalMap.channel),displacementMapUv:it&&p(g.displacementMap.channel),emissiveMapUv:It&&p(g.emissiveMap.channel),metalnessMapUv:$t&&p(g.metalnessMap.channel),roughnessMapUv:kt&&p(g.roughnessMap.channel),anisotropyMapUv:te&&p(g.anisotropyMap.channel),clearcoatMapUv:T&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:St&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(g.sheenRoughnessMap.channel),specularMapUv:tt&&p(g.specularMap.channel),specularColorMapUv:_t&&p(g.specularColorMap.channel),specularIntensityMapUv:Bt&&p(g.specularIntensityMap.channel),transmissionMapUv:C&&p(g.transmissionMap.channel),thicknessMapUv:j&&p(g.thicknessMap.channel),alphaMapUv:pt&&p(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ut||Ot),vertexNormals:!!H.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(ft||pt),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||H.attributes.normal===void 0&&ut===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Z,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:ft&&g.map.isVideoTexture===!0&&be.getTransfer(g.map.colorSpace)===Te,decodeVideoTextureEmissive:It&&g.emissiveMap.isVideoTexture===!0&&be.getTransfer(g.emissiveMap.colorSpace)===Te,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===tn,flipSided:g.side===pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:jt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&g.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let B in g.defines)S.push(B),S.push(g.defines[B]);return g.isRawShaderMaterial===!1&&(f(S,g),x(S,g)),S.push(g.customProgramCacheKey),S.join()}function f(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let S=h[g.type],B;if(S){let R=ri[S];B=rh.clone(R.uniforms)}else B=g.uniforms;return B}function A(g,S){let B=u.get(S);return B!==void 0?++B.usedTimes:(B=new z0(i,S,g,s),c.push(B),u.set(S,B)),B}function b(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:A,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:w}}function H0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function W0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ah(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,m,y,f,x){let M=i[t];return M===void 0?(M={id:h.id,object:h,geometry:p,material:m,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:f,group:x},i[t]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=m,M.materialVariant=a(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=f,M.group=x),t++,M}function l(h,p,m,y,f,x,M){M.reversedDepth===!0&&(f=-f);let A=o(h,p,m,y,f,x);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):e.push(A)}function c(h,p,m,y,f,x){let M=o(h,p,m,y,f,x);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function u(h,p){e.length>1&&e.sort(h||W0),n.length>1&&n.sort(p||Th),s.length>1&&s.sort(p||Th)}function d(){for(let h=t,p=i.length;h<p;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function X0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ah,i.set(n,[a])):s>=r.length?(a=new Ah,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function q0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new de};break;case"SpotLight":e={position:new z,direction:new z,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function $0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y0=0;function Z0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J0(i){let t=new q0,e=$0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Ie,a=new Ie;function o(c){let u=0,d=0,h=0,p=0,m=0,y=0,f=0,x=0,M=0,A=0,b=0,E=0,w=0,g=0,S=0,B=0;c.sort(Z0);for(let F=0,$=c.length;F<$;F++){let L=c[F],H=L.color,N=L.intensity,Y=L.distance,O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ni?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=H.r*N,d+=H.g*N,h+=H.b*N;else if(L.isSunLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,W=e.get(L);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[m]=W,n.sunShadowMap[m]=O;let ot=U.getViewportCount();for(let Z=0;Z<ot;Z++)n.sunShadowMatrix[y+Z]=U.getMatrix(Z),n.sunShadowCascade[y+Z]=U._cascadeData[Z];y+=ot,m++}n.sun[p]=G,p++}else if(L.isDirectionalLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,W=e.get(L);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=L.shadow.matrix,E++}n.directional[f]=G,f++}else if(L.isSpotLight){let G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(H).multiplyScalar(N),G.distance=Y,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[M]=G;let U=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,U.updateMatrices(L),L.castShadow&&B++),n.spotLightMatrix[M]=U.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,n.spotShadow[M]=W,n.spotShadowMap[M]=O,g++}M++}else if(L.isRectAreaLight){let G=t.get(L);G.color.copy(H).multiplyScalar(N),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=G,A++}else if(L.isPointLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let U=L.shadow,W=e.get(L);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,W.shadowCameraNear=U.camera.near,W.shadowCameraFar=U.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=L.shadow.matrix,w++}n.point[x]=G,x++}else if(L.isHemisphereLight){let G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(N),G.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[b]=G,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==A||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==g||R.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=f,n.spot.length=M,n.rectArea.length=A,n.point.length=x,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-B,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=B,R.sunLength=p,R.directionalLength=f,R.pointLength=x,R.spotLength=M,R.rectAreaLength=A,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=g,R.numSpotMaps=S,n.version=Y0++)}function l(c,u){let d=0,h=0,p=0,m=0,y=0,f=0,x=u.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let b=c[M];if(b.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(x),d++}else if(b.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),h++}else if(b.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),m++}else if(b.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),p++}else if(b.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(x),f++}}}return{setup:o,setupView:l,state:n}}function Eh(i){let t=new J0(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function K0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Eh(i),t.set(s,[o])):r>=a.length?(o=new Eh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`,tx=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ex=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Rh=new Ie,Cr=new z,Ec=new z;function nx(i,t,e){let n=new Yi,s=new bt,r=new bt,a=new Me,o=new Ba,l=new za,c={},u=e.maxTextureSize,d={[Li]:pn,[pn]:Li,[tn]:tn},h=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:j0,fragmentShader:Q0}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ze;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ze(m,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let x=this.type;this.render=function(w,g,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Mu&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let B=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Qi),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let L=x!==this.type;L&&g.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(N=>N.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,N=w.length;H<N;H++){let Y=w[H],O=Y.shadow;if(O===void 0){ne("WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let G=O.getFrameExtents();s.multiply(G),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,O.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=U,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ns){if(Y.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new An(s.x,s.y,{format:Ni,type:Gn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),O.map.texture.name=Y.name+".shadowMap",O.map.depthTexture=new pi(s.x,s.y,yn),O.map.depthTexture.name=Y.name+".shadowMapDepth",O.map.depthTexture.format=Jn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Be,O.map.depthTexture.magFilter=Be}else Y.isPointLight?(O.map=new Ir(s.x),O.map.depthTexture=new or(s.x,Vn)):(O.map=new An(s.x,s.y),O.map.depthTexture=new pi(s.x,s.y,Vn)),O.map.depthTexture.name=Y.name+".shadowMap",O.map.depthTexture.format=Jn,this.type===yr?(O.map.depthTexture.compareFunction=U?hc:uc,O.map.depthTexture.minFilter=nn,O.map.depthTexture.magFilter=nn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Be,O.map.depthTexture.magFilter=Be);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let W=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Y.isPointLight!==!0&&O.updateMatrices(Y,S);let ot=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let Z=0;Z<W;Z++){let gt=O.getCamera(Z);if(Y.isPointLight){let V=O.camera,st=O.matrix,vt=Y.distance||V.far;vt!==V.far&&(V.far=vt,V.updateProjectionMatrix()),Cr.setFromMatrixPosition(Y.matrixWorld),V.position.copy(Cr),Ec.copy(V.position),Ec.add(tx[Z]),V.up.copy(ex[Z]),V.lookAt(Ec),V.updateMatrixWorld(),st.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Rh.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Rh,V.coordinateSystem,V.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(O.map),i.clear());let V=O.getViewport(Z);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),$.viewport(a)}n=O.getFrustum(Z),b(g,S,gt,Y,ot,this.type)}O.isPointLightShadow!==!0&&this.type===Ns&&M(O,S),O.needsUpdate=!1}x=this.type,f.needsUpdate=!1,i.setRenderTarget(B,R,F)};function M(w,g){let S=t.update(y);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new An(s.x,s.y,{format:Ni,type:Gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,S,h,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,S,p,y,null)}function A(w,g,S,B){let R=null,F=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)R=F;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let $=R.uuid,L=g.uuid,H=c[$];H===void 0&&(H={},c[$]=H);let N=H[L];N===void 0&&(N=R.clone(),H[L]=N,g.addEventListener("dispose",E)),R=N}if(R.visible=g.visible,R.wireframe=g.wireframe,B===Ns?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let $=i.properties.get(R);$.light=S}return R}function b(w,g,S,B,R,F){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===Ns)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let H=t.update(w),N=w.material;if(Array.isArray(N)){let Y=H.groups;for(let O=0,G=Y.length;O<G;O++){let U=Y[O],W=N[U.materialIndex];if(W&&W.visible){let ot=A(w,W,B,F);w.onBeforeShadow(i,w,g,S,H,ot,U),i.renderBufferDirect(S,null,H,ot,w,U),w.onAfterShadow(i,w,g,S,H,ot,U)}}}else if(N.visible){let Y=A(w,N,B,F);w.onBeforeShadow(i,w,g,S,H,Y,null),i.renderBufferDirect(S,null,H,Y,w,null),w.onAfterShadow(i,w,g,S,H,Y,null)}}let L=w.children;for(let H=0,N=L.length;H<N;H++)b(L[H],g,S,B,R,F)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let B=c[S],R=w.target.uuid;R in B&&(B[R].dispose(),delete B[R])}}}function ix(i,t){function e(){let C=!1,j=new Me,ct=null,pt=new Me(0,0,0,0);return{setMask:function(At){ct!==At&&!C&&(i.colorMask(At,At,At,At),ct=At)},setLocked:function(At){C=At},setClear:function(At,Ct,jt,dt,le){le===!0&&(At*=dt,Ct*=dt,jt*=dt),j.set(At,Ct,jt,dt),pt.equals(j)===!1&&(i.clearColor(At,Ct,jt,dt),pt.copy(j))},reset:function(){C=!1,ct=null,pt.set(-1,0,0,0)}}}function n(){let C=!1,j=!1,ct=null,pt=null,At=null;return{setReversed:function(Ct){if(j!==Ct){let jt=t.get("EXT_clip_control");Ct?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),j=Ct;let dt=At;At=null,this.setClear(dt)}},getReversed:function(){return j},setTest:function(Ct){Ct?xt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(Ct){ct!==Ct&&!C&&(i.depthMask(Ct),ct=Ct)},setFunc:function(Ct){if(j&&(Ct=Qu[Ct]),pt!==Ct){switch(Ct){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Ct}},setLocked:function(Ct){C=Ct},setClear:function(Ct){At!==Ct&&(At=Ct,j&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){C=!1,ct=null,pt=null,At=null,j=!1}}}function s(){let C=!1,j=null,ct=null,pt=null,At=null,Ct=null,jt=null,dt=null,le=null;return{setTest:function(Xt){C||(Xt?xt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Xt){j!==Xt&&!C&&(i.stencilMask(Xt),j=Xt)},setFunc:function(Xt,Pt,ae){(ct!==Xt||pt!==Pt||At!==ae)&&(i.stencilFunc(Xt,Pt,ae),ct=Xt,pt=Pt,At=ae)},setOp:function(Xt,Pt,ae){(Ct!==Xt||jt!==Pt||dt!==ae)&&(i.stencilOp(Xt,Pt,ae),Ct=Xt,jt=Pt,dt=ae)},setLocked:function(Xt){C=Xt},setClear:function(Xt){le!==Xt&&(i.clearStencil(Xt),le=Xt)},reset:function(){C=!1,j=null,ct=null,pt=null,At=null,Ct=null,jt=null,dt=null,le=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},p=new WeakMap,m=[],y=null,f=!1,x=null,M=null,A=null,b=null,E=null,w=null,g=null,S=new de(0,0,0),B=0,R=!1,F=null,$=null,L=null,H=null,N=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=G>=1):U.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=G>=2);let W=null,ot={},Z=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),V=new Me().fromArray(Z),st=new Me().fromArray(gt);function vt(C,j,ct,pt){let At=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(C,Ct),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<ct;jt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(j+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Ct}let Tt={};Tt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Ss),ut(!1),it(kl),xt(i.CULL_FACE),at(Qi);function xt(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Mt(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Lt(C,j){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===j&&h[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),h[i.DRAW_FRAMEBUFFER]=j,h[i.READ_FRAMEBUFFER]=j,!0):h[C]===j?!1:(i.bindFramebuffer(C,j),h[C]=j,!0)}function ft(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function zt(C,j){let ct=m,pt=!1;if(C){ct=p.get(j),ct===void 0&&(ct=[],p.set(j,ct));let At=C.textures;if(ct.length!==At.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,jt=At.length;Ct<jt;Ct++)ct[Ct]=i.COLOR_ATTACHMENT0+Ct;ct.length=At.length,pt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ct)}function qt(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let Q={[kn]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};Q[Tu]=i.MIN,Q[Au]=i.MAX;let lt={[Os]:i.ZERO,[ei]:i.ONE,[Eu]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Iu]:i.DST_COLOR,[Cu]:i.DST_ALPHA,[Ru]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[Nu]:i.CONSTANT_COLOR,[Uu]:i.ONE_MINUS_CONSTANT_COLOR,[Fu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function at(C,j,ct,pt,At,Ct,jt,dt,le,Xt){if(C===Qi){f===!0&&(Mt(i.BLEND),f=!1);return}if(f===!1&&(xt(i.BLEND),f=!0),C!==Fs){if(C!==x||Xt!==R){if((M!==kn||E!==kn)&&(i.blendEquation(i.FUNC_ADD),M=kn,E=kn),Xt)switch(C){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",C);break}else switch(C){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gl:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",C);break}A=null,b=null,w=null,g=null,S.set(0,0,0),B=0,x=C,R=Xt}return}At=At||j,Ct=Ct||ct,jt=jt||pt,(j!==M||At!==E)&&(i.blendEquationSeparate(Q[j],Q[At]),M=j,E=At),(ct!==A||pt!==b||Ct!==w||jt!==g)&&(i.blendFuncSeparate(lt[ct],lt[pt],lt[Ct],lt[jt]),A=ct,b=pt,w=Ct,g=jt),(dt.equals(S)===!1||le!==B)&&(i.blendColor(dt.r,dt.g,dt.b,le),S.copy(dt),B=le),x=C,R=!1}function yt(C,j){C.side===tn?Mt(i.CULL_FACE):xt(i.CULL_FACE);let ct=C.side===pn;j&&(ct=!ct),ut(ct),C.blending===Us&&C.transparent===!1?at(Qi):at(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let pt=C.stencilWrite;o.setTest(pt),pt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),$t(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(C){F!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),F=C)}function it(C){C!==yu?(xt(i.CULL_FACE),C!==$&&(C===kl?i.cullFace(i.BACK):C===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),$=C}function It(C){C!==L&&(O&&i.lineWidth(C),L=C)}function $t(C,j,ct){C?(xt(i.POLYGON_OFFSET_FILL),(H!==j||N!==ct)&&(H=j,N=ct,a.getReversed()&&(j=-j,ct=-ct),i.polygonOffset(j,ct))):Mt(i.POLYGON_OFFSET_FILL)}function kt(C){C?xt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Ot(C){C===void 0&&(C=i.TEXTURE0+Y-1),W!==C&&(i.activeTexture(C),W=C)}function P(C,j,ct){ct===void 0&&(W===null?ct=i.TEXTURE0+Y-1:ct=W);let pt=ot[ct];pt===void 0&&(pt={type:void 0,texture:void 0},ot[ct]=pt),(pt.type!==C||pt.texture!==j)&&(W!==ct&&(i.activeTexture(ct),W=ct),i.bindTexture(C,j||Tt[C]),pt.type=C,pt.texture=j)}function ce(){let C=ot[W];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(C){ee("WebGLState:",C)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(C){ee("WebGLState:",C)}}function mt(){try{i.texSubImage2D(...arguments)}catch(C){ee("WebGLState:",C)}}function me(){try{i.texSubImage3D(...arguments)}catch(C){ee("WebGLState:",C)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){ee("WebGLState:",C)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(C){ee("WebGLState:",C)}}function T(){try{i.texStorage2D(...arguments)}catch(C){ee("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){ee("WebGLState:",C)}}function X(){try{i.texImage2D(...arguments)}catch(C){ee("WebGLState:",C)}}function ht(){try{i.texImage3D(...arguments)}catch(C){ee("WebGLState:",C)}}function nt(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function St(C,j){d[C]!==j&&(i.pixelStorei(C,j),d[C]=j)}function wt(C){V.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),V.copy(C))}function K(C){st.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),st.copy(C))}function tt(C,j){let ct=c.get(j);ct===void 0&&(ct=new WeakMap,c.set(j,ct));let pt=ct.get(C);pt===void 0&&(pt=i.getUniformBlockIndex(j,C.name),i.uniformBlockBinding(j,pt,pt),ct.set(C,pt))}function _t(C,j,ct){let At=c.get(j).get(C);l[At]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,ct),l[At]=ct)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},W=null,ot={},h={},l={},p=new WeakMap,m=[],y=null,f=!1,x=null,M=null,A=null,b=null,E=null,w=null,g=null,S=new de(0,0,0),B=0,R=!1,F=null,$=null,L=null,H=null,N=null,V.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Mt,bindFramebuffer:Lt,getBoundFramebuffer:ft,drawBuffers:zt,useProgram:qt,setBlending:at,setMaterial:yt,setFlipSided:ut,setCullFace:it,setLineWidth:It,setPolygonOffset:$t,setScissorTest:kt,activeTexture:Ot,bindTexture:P,unbindTexture:ce,compressedTexImage2D:Vt,compressedTexImage3D:he,texImage2D:X,texImage3D:ht,pixelStorei:St,getParameter:nt,updateUBOMapping:tt,uniformBlockBinding:_t,texStorage2D:T,texStorage3D:v,texSubImage2D:mt,texSubImage3D:me,compressedTexSubImage2D:Wt,compressedTexSubImage3D:te,scissor:wt,viewport:K,reset:Bt}}function sx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,u=new WeakMap,d=new Set,h,p=new WeakMap,m=new Set,y=new FinalizationRegistry(T=>m.delete(T)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,v){return f?new OffscreenCanvas(T,v):er("canvas")}function M(T,v,X){let ht=1,nt=te(T);if((nt.width>X||nt.height>X)&&(ht=X/Math.max(nt.width,nt.height)),ht<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let St=Math.floor(ht*nt.width),wt=Math.floor(ht*nt.height);h===void 0&&(h=x(St,wt));let K=v?x(St,wt):h;return K.width=St,K.height=wt,K.getContext("2d").drawImage(T,0,0,St,wt),ne("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+St+"x"+wt+")."),K}else return"data"in T&&ne("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),T;return T}function A(T){return T.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,X,ht,nt,St=!1){if(T!==null){if(i[T]!==void 0)return i[T];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let wt;ht&&(wt=t.get("EXT_texture_norm16"),wt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===i.RED&&(X===i.FLOAT&&(K=i.R32F),X===i.HALF_FLOAT&&(K=i.R16F),X===i.UNSIGNED_BYTE&&(K=i.R8),X===i.UNSIGNED_SHORT&&wt&&(K=wt.R16_EXT),X===i.SHORT&&wt&&(K=wt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.R8UI),X===i.UNSIGNED_SHORT&&(K=i.R16UI),X===i.UNSIGNED_INT&&(K=i.R32UI),X===i.BYTE&&(K=i.R8I),X===i.SHORT&&(K=i.R16I),X===i.INT&&(K=i.R32I)),v===i.RG&&(X===i.FLOAT&&(K=i.RG32F),X===i.HALF_FLOAT&&(K=i.RG16F),X===i.UNSIGNED_BYTE&&(K=i.RG8),X===i.UNSIGNED_SHORT&&wt&&(K=wt.RG16_EXT),X===i.SHORT&&wt&&(K=wt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RG8UI),X===i.UNSIGNED_SHORT&&(K=i.RG16UI),X===i.UNSIGNED_INT&&(K=i.RG32UI),X===i.BYTE&&(K=i.RG8I),X===i.SHORT&&(K=i.RG16I),X===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RGB8UI),X===i.UNSIGNED_SHORT&&(K=i.RGB16UI),X===i.UNSIGNED_INT&&(K=i.RGB32UI),X===i.BYTE&&(K=i.RGB8I),X===i.SHORT&&(K=i.RGB16I),X===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),X===i.UNSIGNED_INT&&(K=i.RGBA32UI),X===i.BYTE&&(K=i.RGBA8I),X===i.SHORT&&(K=i.RGBA16I),X===i.INT&&(K=i.RGBA32I)),v===i.RGB&&(X===i.UNSIGNED_SHORT&&wt&&(K=wt.RGB16_EXT),X===i.SHORT&&wt&&(K=wt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),v===i.RGBA){let tt=St?Qs:be.getTransfer(nt);X===i.FLOAT&&(K=i.RGBA32F),X===i.HALF_FLOAT&&(K=i.RGBA16F),X===i.UNSIGNED_BYTE&&(K=tt===Te?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&wt&&(K=wt.RGBA16_EXT),X===i.SHORT&&wt&&(K=wt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(T,v){let X;return T?v===null||v===Vn||v===es?X=i.DEPTH24_STENCIL8:v===yn?X=i.DEPTH32F_STENCIL8:v===Bs&&(X=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Vn||v===es?X=i.DEPTH_COMPONENT24:v===yn?X=i.DEPTH_COMPONENT32F:v===Bs&&(X=i.DEPTH_COMPONENT16),X}function S(T,v){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Be&&T.minFilter!==nn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function B(T){let v=new WeakRef(T);n.get(T).__ref=v,m.add(v),y.register(T,v,v)}function R(T){let v=n.get(T).__ref;v!==void 0&&(m.delete(v),y.unregister(v))}function F(T){L(T.target)}function $(T){H(T.target)}function L(T){T.removeEventListener("dispose",F),R(T),Y(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function H(T){T.removeEventListener("dispose",$),R(T),G(T)}function N(){for(let T of m){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?H(v):L(v))}m.clear(),d.clear()}function Y(T){let v=n.get(T);if(v.__webglInit===void 0)return;let X=T.source,ht=p.get(X);if(ht){let nt=ht[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&O(T),Object.keys(ht).length===0&&p.delete(X)}n.remove(T)}function O(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let X=T.source,ht=p.get(X);delete ht[v.__cacheKey],a.memory.textures--}function G(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let X=T.depthTexture;if(X&&X.renderTarget===T&&L(X),T.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(v.__webglFramebuffer[nt]))for(let St=0;St<v.__webglFramebuffer[nt].length;St++)i.deleteFramebuffer(v.__webglFramebuffer[nt][St]);else i.deleteFramebuffer(v.__webglFramebuffer[nt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[nt])}else{if(Array.isArray(v.__webglFramebuffer))for(let nt=0;nt<v.__webglFramebuffer.length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[nt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let nt=0;nt<v.__webglColorRenderbuffer.length;nt++)v.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[nt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ht=T.textures;for(let nt=0,St=ht.length;nt<St;nt++){let wt=n.get(ht[nt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(ht[nt])}n.remove(T)}let U=0;function W(){U=0}function ot(){return U}function Z(T){U=T}function gt(){let T=U;return T>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,T}function V(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function st(T,v){let X=n.get(T);if(T.isVideoTexture&&me(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&X.__version!==T.version){let ht=T.image;if(ht===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{at(X,T,v);return}}else T.isExternalTexture&&(X.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function vt(T,v){let X=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){at(X,T,v);return}else T.isExternalTexture&&(X.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function Tt(T,v){let X=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){at(X,T,v);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function xt(T,v){let X=n.get(T);if(T.version>0&&X.__version!==T.version){yt(X,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}let Mt={[ba]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},Lt={[Be]:i.NEAREST,[ja]:i.NEAREST_MIPMAP_NEAREST,[ec]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[ku]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},ft={[Wu]:i.NEVER,[dc]:i.ALWAYS,[Xu]:i.LESS,[uc]:i.LEQUAL,[qu]:i.EQUAL,[hc]:i.GEQUAL,[$u]:i.GREATER,[Yu]:i.NOTEQUAL};function zt(T,v){let X=v.magFilter,ht=v.minFilter;if(v.type===yn&&v.format!==Jn&&v.format!==ii&&t.has("OES_texture_float_linear")===!1&&((X!==Be||ht!==Be&&ht!==ja)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Be,ht=ht!==Be&&ht!==nn&&v.mipmaps.length>0?ja:Be),i.texParameteri(T,i.TEXTURE_WRAP_S,Mt[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Mt[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Mt[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Lt[X]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Lt[ht]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ft[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Be||v.minFilter!==ec&&v.minFilter!==ts||v.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function qt(T,v){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",F),B(v));let ht=v.source,nt=p.get(ht);nt===void 0&&(nt={},p.set(ht,nt));let St=V(v);if(St!==T.__cacheKey){nt[St]===void 0&&(nt[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),nt[St].usedTimes++;let wt=nt[T.__cacheKey];wt!==void 0&&(nt[T.__cacheKey].usedTimes--,wt.usedTimes===0&&O(v)),T.__cacheKey=St,T.__webglTexture=nt[St].texture}return X}function Q(T,v,X){return Math.floor(Math.floor(T/X)/v)}function lt(T,v,X,ht){let St=T.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,X,ht,v.data);else{St.sort((Bt,C)=>Bt.start-C.start);let wt=0;for(let Bt=1;Bt<St.length;Bt++){let C=St[wt],j=St[Bt],ct=C.start+C.count,pt=Q(j.start,v.width,4),At=Q(C.start,v.width,4);j.start<=ct+1&&pt===At&&Q(j.start+j.count-1,v.width,4)===pt?C.count=Math.max(C.count,j.start+j.count-C.start):(++wt,St[wt]=j)}St.length=wt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Bt=0,C=St.length;Bt<C;Bt++){let j=St[Bt],ct=Math.floor(j.start/4),pt=Math.ceil(j.count/4),At=ct%v.width,Ct=Math.floor(ct/v.width),jt=pt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,At,Ct,jt,dt,X,ht,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function at(T,v,X){let ht=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ht=i.TEXTURE_3D);let nt=qt(T,v),St=v.source;e.bindTexture(ht,T.__webglTexture,i.TEXTURE0+X);let wt=n.get(St);if(St.version!==wt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let dt=be.getPrimaries(be.workingColorSpace),le=v.colorSpace===un?null:be.getPrimaries(v.colorSpace),Xt=v.colorSpace===un||dt===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let tt=M(v.image,!1,s.maxTextureSize);tt=Wt(v,tt);let _t=r.convert(v.format,v.colorSpace),Bt=r.convert(v.type),C=w(v.internalFormat,_t,Bt,v.normalized,v.colorSpace,v.isVideoTexture);zt(ht,v);let j,ct=v.mipmaps,pt=v.isVideoTexture!==!0,At=wt.__version===void 0||nt===!0,Ct=St.dataReady,jt=S(v,tt);if(v.isDepthTexture)C=g(v.format===ii,v.type),At&&(pt?e.texStorage2D(i.TEXTURE_2D,1,C,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,C,tt.width,tt.height,0,_t,Bt,null));else if(v.isDataTexture)if(ct.length>0){pt&&At&&e.texStorage2D(i.TEXTURE_2D,jt,C,ct[0].width,ct[0].height);for(let dt=0,le=ct.length;dt<le;dt++)j=ct[dt],pt?Ct&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,_t,Bt,j.data):e.texImage2D(i.TEXTURE_2D,dt,C,j.width,j.height,0,_t,Bt,j.data);v.generateMipmaps=!1}else pt?(At&&e.texStorage2D(i.TEXTURE_2D,jt,C,tt.width,tt.height),Ct&&lt(v,tt,_t,Bt)):e.texImage2D(i.TEXTURE_2D,0,C,tt.width,tt.height,0,_t,Bt,tt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,C,ct[0].width,ct[0].height,tt.depth);for(let dt=0,le=ct.length;dt<le;dt++)if(j=ct[dt],v.format!==Hn)if(_t!==null)if(pt){if(Ct)if(v.layerUpdates.size>0){let Xt=yc(j.width,j.height,v.format,v.type);for(let Pt of v.layerUpdates){let ae=j.data.subarray(Pt*Xt/j.data.BYTES_PER_ELEMENT,(Pt+1)*Xt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Pt,j.width,j.height,1,_t,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,tt.depth,_t,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,C,j.width,j.height,tt.depth,0,j.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,tt.depth,_t,Bt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,C,j.width,j.height,tt.depth,0,_t,Bt,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pt&&At&&e.texStorage2D(i.TEXTURE_2D,jt,C,ct[0].width,ct[0].height);for(let dt=0,le=ct.length;dt<le;dt++)j=ct[dt],v.format!==Hn?_t!==null?pt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,_t,j.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,C,j.width,j.height,0,j.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Ct&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,_t,Bt,j.data):e.texImage2D(i.TEXTURE_2D,dt,C,j.width,j.height,0,_t,Bt,j.data)}else if(v.isDataArrayTexture)if(pt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,C,tt.width,tt.height,tt.depth),Ct)if(v.layerUpdates.size>0){let dt=yc(tt.width,tt.height,v.format,v.type);for(let le of v.layerUpdates){let Xt=tt.data.subarray(le*dt/tt.data.BYTES_PER_ELEMENT,(le+1)*dt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,tt.width,tt.height,1,_t,Bt,Xt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,_t,Bt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,tt.width,tt.height,tt.depth,0,_t,Bt,tt.data);else if(v.isData3DTexture)pt?(At&&e.texStorage3D(i.TEXTURE_3D,jt,C,tt.width,tt.height,tt.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,_t,Bt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,C,tt.width,tt.height,tt.depth,0,_t,Bt,tt.data);else if(v.isFramebufferTexture){if(At)if(pt)e.texStorage2D(i.TEXTURE_2D,jt,C,tt.width,tt.height);else{let dt=tt.width,le=tt.height;for(let Xt=0;Xt<jt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,C,dt,le,0,_t,Bt,null),dt>>=1,le>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==dt){dt.appendChild(tt),d.add(v),dt.onpaint=ae=>{let Fe=ae.changedElements;for(let gn of d)Fe.includes(gn.image)&&(gn.needsUpdate=!0)},dt.requestPaint();return}let le;try{le=dt.getElementImageDefaultSize(tt)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;dt.requestPaint();return}let Xt=Math.ceil(le.width),Pt=Math.ceil(le.height);if(Xt===0||Pt===0)return;(At||T.__width!==Xt||T.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Xt,T.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Xt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(pt&&At){let dt=te(ct[0]);e.texStorage2D(i.TEXTURE_2D,jt,C,dt.width,dt.height)}for(let dt=0,le=ct.length;dt<le;dt++)j=ct[dt],pt?Ct&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,_t,Bt,j):e.texImage2D(i.TEXTURE_2D,dt,C,_t,Bt,j);v.generateMipmaps=!1}else if(pt){if(At){let dt=te(tt);e.texStorage2D(i.TEXTURE_2D,jt,C,dt.width,dt.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Bt,tt)}else e.texImage2D(i.TEXTURE_2D,0,C,_t,Bt,tt);A(v)&&v.mipmapsAutoUpdate===!0&&b(ht),wt.__version=St.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function yt(T,v,X){if(v.image.length!==6)return;let ht=qt(T,v),nt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+X);let St=n.get(nt);if(nt.version!==St.__version||ht===!0){e.activeTexture(i.TEXTURE0+X);let wt=be.getPrimaries(be.workingColorSpace),K=v.colorSpace===un?null:be.getPrimaries(v.colorSpace),tt=v.colorSpace===un||wt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let _t=v.isCompressedTexture||v.image[0].isCompressedTexture,Bt=v.image[0]&&v.image[0].isDataTexture,C=[];for(let Pt=0;Pt<6;Pt++)!_t&&!Bt?C[Pt]=M(v.image[Pt],!0,s.maxCubemapSize):C[Pt]=Bt?v.image[Pt].image:v.image[Pt],C[Pt]=Wt(v,C[Pt]);let j=C[0],ct=r.convert(v.format,v.colorSpace),pt=r.convert(v.type),At=w(v.internalFormat,ct,pt,v.normalized,v.colorSpace),Ct=v.isVideoTexture!==!0,jt=St.__version===void 0||ht===!0,dt=nt.dataReady,le=S(v,j);zt(i.TEXTURE_CUBE_MAP,v);let Xt;if(v.isDepthTexture){if(At=g(v.format===ii,v.type),jt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,j.width,j.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,j.width,j.height,0,ct,pt,null)}else if(_t){Ct&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,At,j.width,j.height);for(let Pt=0;Pt<6;Pt++){Xt=C[Pt].mipmaps;for(let ae=0;ae<Xt.length;ae++){let Fe=Xt[ae];v.format!==Hn?ct!==null?Ct?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae,0,0,Fe.width,Fe.height,ct,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae,At,Fe.width,Fe.height,0,Fe.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae,0,0,Fe.width,Fe.height,ct,pt,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae,At,Fe.width,Fe.height,0,ct,pt,Fe.data)}}}else{if(Xt=v.mipmaps,Ct&&jt){Xt.length>0&&le++;let Pt=te(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,At,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Bt){Ct?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,C[Pt].width,C[Pt].height,ct,pt,C[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,C[Pt].width,C[Pt].height,0,ct,pt,C[Pt].data);for(let ae=0;ae<Xt.length;ae++){let gn=Xt[ae].image[Pt].image;Ct?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae+1,0,0,gn.width,gn.height,ct,pt,gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae+1,At,gn.width,gn.height,0,ct,pt,gn.data)}}else{Ct?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ct,pt,C[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,ct,pt,C[Pt]);for(let ae=0;ae<Xt.length;ae++){let Fe=Xt[ae];Ct?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae+1,0,0,ct,pt,Fe.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ae+1,At,ct,pt,Fe.image[Pt])}}}A(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),St.__version=nt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ut(T,v,X,ht,nt,St){let wt=r.convert(X.format,X.colorSpace),K=r.convert(X.type),tt=w(X.internalFormat,wt,K,X.normalized,X.colorSpace),_t=n.get(v),Bt=n.get(X);if(Bt.__renderTarget=v,!_t.__hasExternalTextures){let C=Math.max(1,v.width>>St),j=Math.max(1,v.height>>St);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,St,tt,C,j,v.depth,0,wt,K,null):e.texImage2D(nt,St,tt,C,j,0,wt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),mt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,nt,Bt.__webglTexture,0,he(v)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,nt,Bt.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(T,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let ht=v.depthTexture,nt=ht&&ht.isDepthTexture?ht.type:null,St=g(v.stencilBuffer,nt),wt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(v),St,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(v),St,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,St,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,T)}else{let ht=v.textures;for(let nt=0;nt<ht.length;nt++){let St=ht[nt],wt=r.convert(St.format,St.colorSpace),K=r.convert(St.type),tt=w(St.internalFormat,wt,K,St.normalized,St.colorSpace);mt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(v),tt,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(v),tt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,tt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(T,v,X){let ht=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(v.depthTexture);nt.__renderTarget=v;let St=ht?v.depthTexture.image[0]:v.depthTexture.image;(!nt.__webglTexture||St.width!==v.width||St.height!==v.height)&&(St.width=v.width,St.height=v.height,v.depthTexture.needsUpdate=!0),ht?xt(v.depthTexture,0):st(v.depthTexture,0);let wt=nt.__webglTexture,K=he(v),tt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,_t=v.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Jn)mt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,tt,wt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,_t,tt,wt,0);else if(v.depthTexture.format===ii)mt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,tt,wt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,_t,tt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(T){let v=n.get(T),X=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ht=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ht){let nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ht.removeEventListener("dispose",nt)};ht.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=ht}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(X)for(let ht=0;ht<6;ht++)It(v.__webglFramebuffer[ht],T,ht);else T.texture.mipmaps.length>0?It(v.__webglFramebuffer[0],T,0):It(v.__webglFramebuffer,T,0);else if(X){v.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ht]),v.__webglDepthbuffer[ht]===void 0)v.__webglDepthbuffer[ht]=i.createRenderbuffer(),it(v.__webglDepthbuffer[ht],T,!1);else{let nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=v.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,St)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),it(v.__webglDepthbuffer,T,!1);else{let nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(T,v,X){let ht=n.get(T);v!==void 0&&ut(ht.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&$t(T)}function Ot(T){let v=T.texture,X=n.get(T),ht=n.get(v);T.addEventListener("dispose",$),B(T);let nt=T.textures,St=T.isWebGLCubeRenderTarget===!0,wt=nt.length>1;if(wt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=v.version,a.memory.textures++),St){X.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){X.__webglFramebuffer[K]=[];for(let tt=0;tt<v.mipmaps.length;tt++)X.__webglFramebuffer[K][tt]=i.createFramebuffer()}else X.__webglFramebuffer[K]=i.createFramebuffer()}else{if(v.mipmaps.length>0){X.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)X.__webglFramebuffer[K]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(wt)for(let K=0,tt=nt.length;K<tt;K++){let _t=n.get(nt[K]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&mt(T)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let K=0;K<nt.length;K++){let tt=nt[K];X.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[K]);let _t=r.convert(tt.format,tt.colorSpace),Bt=r.convert(tt.type),C=w(tt.internalFormat,_t,Bt,tt.normalized,tt.colorSpace,T.isXRRenderTarget===!0),j=he(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,C,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,X.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),it(X.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),zt(i.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)ut(X.__webglFramebuffer[K][tt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,tt);else ut(X.__webglFramebuffer[K],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let K=0,tt=nt.length;K<tt;K++){let _t=nt[K],Bt=n.get(_t),C=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(C=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,Bt.__webglTexture),zt(C,_t),ut(X.__webglFramebuffer,T,_t,i.COLOR_ATTACHMENT0+K,C,0),A(_t)&&b(C)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,ht.__webglTexture),zt(K,v),v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)ut(X.__webglFramebuffer[tt],T,v,i.COLOR_ATTACHMENT0,K,tt);else ut(X.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,K,0);A(v)?b(K):v.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&$t(T)}function P(T){let v=T.textures;for(let X=0,ht=v.length;X<ht;X++){let nt=v[X];if(A(nt)&&nt.mipmapsAutoUpdate===!0){let St=E(T),wt=n.get(nt).__webglTexture;e.bindTexture(St,wt),b(St),e.unbindTexture()}}}let ce=[];function Vt(T){if(T.samples>0){if(mt(T)===!1){let v=T.textures,X=T.width,ht=T.height,nt=i.COLOR_BUFFER_BIT,St=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(T),K=v.length>1;if(K)for(let _t=0;_t<v.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<v.length;_t++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let Bt=n.get(v[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,X,ht,0,0,X,ht,nt,i.NEAREST),l===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+_t),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ce.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let _t=0;_t<v.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let Bt=n.get(v[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function he(T){return Math.min(s.maxSamples,T.samples)}function mt(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function me(T){let v=a.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function Wt(T,v){let X=T.colorSpace,ht=T.format,nt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||X!==fi&&X!==un&&(be.getTransfer(X)===Te?(ht!==Hn||nt!==Cn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",X)),v}function te(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=W,this.getTextureUnits=ot,this.setTextureUnits=Z,this.setTexture2D=st,this.setTexture2DArray=vt,this.setTexture3D=Tt,this.setTextureCube=xt,this.rebindTextures=kt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=mt,this.dispose=N}function rx(i,t){function e(n,s=un){let r,a=be.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===oc)return i.RGB;if(n===Hn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===no)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===io)return i.RG_INTEGER;if(n===so)return i.RGBA_INTEGER;if(n===Sr||n===wr||n===Tr||n===Ar)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===uo||n===ho||n===fo||n===po||n===Er||n===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===co||n===uo)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fo)return r.COMPRESSED_R11_EAC;if(n===po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Er)return r.COMPRESSED_RG11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===go||n===xo||n===vo||n===_o||n===yo||n===bo||n===Mo||n===So||n===wo||n===To||n===Ao||n===Eo||n===Ro||n===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===So)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===To)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Io||n===Lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Po)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Do||n===No||n===Rr||n===Uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ax=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:ax,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,m=null,y=typeof XRWebGLBinding<"u",f=new Uc,x={},M=e.getContextAttributes(),A=null,b=null,E=[],w=[],g=new bt,S=null,B=null,R=new fn;R.viewport=new Me;let F=new fn;F.viewport=new Me;let $=[R,F],L=new Ja,H=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let st=E[V];return st===void 0&&(st=new As,E[V]=st),st.getTargetRaySpace()},this.getControllerGrip=function(V){let st=E[V];return st===void 0&&(st=new As,E[V]=st),st.getGripSpace()},this.getHand=function(V){let st=E[V];return st===void 0&&(st=new As,E[V]=st),st.getHandSpace()};function Y(V){let st=w.indexOf(V.inputSource);if(st===-1)return;let vt=E[st];vt!==void 0&&(vt.update(V.inputSource,V.frame,c||a),vt.dispatchEvent({type:V.type,data:V.inputSource}))}function O(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",G);for(let V=0;V<E.length;V++){let st=w[V];st!==null&&(w[V]=null,E[V].disconnect(st))}H=null,N=null,f.reset();for(let V in x)delete x[V];if(t.setRenderTarget(A),p=null,h=null,d=null,s=null,b=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),B!==null){let V=B.camera;V.fov=B.fov,V.zoom=B.zoom,V.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",O),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Tt=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=M.stencil?ii:Jn,Tt=M.stencil?es:Vn);let Mt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Mt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new An(h.textureWidth,h.textureHeight,{format:Hn,type:Cn,depthTexture:new pi(h.textureWidth,h.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let vt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new An(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function G(V){for(let st=0;st<V.removed.length;st++){let vt=V.removed[st],Tt=w.indexOf(vt);Tt>=0&&(w[Tt]=null,E[Tt].disconnect(vt))}for(let st=0;st<V.added.length;st++){let vt=V.added[st],Tt=w.indexOf(vt);if(Tt===-1){for(let Mt=0;Mt<E.length;Mt++)if(Mt>=w.length){w.push(vt),Tt=Mt;break}else if(w[Mt]===null){w[Mt]=vt,Tt=Mt;break}if(Tt===-1)break}let xt=E[Tt];xt&&xt.connect(vt)}}function U(V,st){st===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(st.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let st=V.near,vt=V.far;f.texture!==null&&(f.depthNear>0&&(st=f.depthNear),f.depthFar>0&&(vt=f.depthFar)),L.near=F.near=R.near=st,L.far=F.far=R.far=vt,(H!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),H=L.near,N=L.far),L.layers.mask=V.layers.mask|6,R.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let Tt=V.parent,xt=L.cameras;U(L,Tt);for(let Mt=0;Mt<xt.length;Mt++)U(xt[Mt],Tt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),B===null&&V.isPerspectiveCamera&&(B={camera:V,fov:V.fov,zoom:V.zoom}),W(V,L,Tt)};function W(V,st,vt){vt===null?V.matrix.copy(st.matrixWorld):(V.matrix.copy(vt.matrixWorld),V.matrix.invert(),V.matrix.multiply(st.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=wa*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(V){return x[V]};let ot=null;function Z(V,st){if(u=st.getViewerPose(c||a),m=st,u!==null){let vt=u.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Tt=!1;vt.length!==L.cameras.length&&(L.cameras.length=0,Tt=!0);for(let ft=0;ft<vt.length;ft++){let zt=vt[ft],qt=null;if(p!==null)qt=p.getViewport(zt);else{let lt=d.getViewSubImage(h,zt);qt=lt.viewport,ft===0&&(t.setRenderTargetTextures(b,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(b))}let Q=$[ft];Q===void 0&&(Q=new fn,Q.layers.enable(ft),Q.viewport=new Me,$[ft]=Q),Q.matrix.fromArray(zt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(zt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(qt.x,qt.y,qt.width,qt.height),ft===0&&(L.matrix.copy(Q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Tt===!0&&L.cameras.push(Q)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ft=d.getDepthInformation(vt[0]);ft&&ft.isValid&&ft.texture&&f.init(ft,s.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let ft=0;ft<vt.length;ft++){let zt=vt[ft].camera;if(zt){let qt=x[zt];qt||(qt=new lr,x[zt]=qt);let Q=d.getCameraImage(zt);qt.sourceTexture=Q}}}}for(let vt=0;vt<E.length;vt++){let Tt=w[vt],xt=E[vt];Tt!==null&&xt!==void 0&&xt.update(Tt,st,c||a)}ot&&ot(V,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}let gt=new Ch;gt.setAnimationLoop(Z),this.setAnimationLoop=function(V){ot=V},this.dispose=function(){}}},lx=new Ie,zh=new oe;zh.set(-1,0,0,0,1,0,0,0,1);function cx(i,t){function e(f,x){f.matrixAutoUpdate===!0&&f.updateMatrix(),x.value.copy(f.matrix)}function n(f,x){x.color.getRGB(f.fogColor.value,xc(i)),x.isFog?(f.fogNear.value=x.near,f.fogFar.value=x.far):x.isFogExp2&&(f.fogDensity.value=x.density)}function s(f,x,M,A,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(f,x):x.isMeshLambertMaterial?(r(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(f,x),d(f,x)):x.isMeshPhongMaterial?(r(f,x),u(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(f,x),h(f,x),x.isMeshPhysicalMaterial&&p(f,x,b)):x.isMeshMatcapMaterial?(r(f,x),m(f,x)):x.isMeshDepthMaterial?r(f,x):x.isMeshDistanceMaterial?(r(f,x),y(f,x)):x.isMeshNormalMaterial?r(f,x):x.isLineBasicMaterial?(a(f,x),x.isLineDashedMaterial&&o(f,x)):x.isPointsMaterial?l(f,x,M,A):x.isSpriteMaterial?c(f,x):x.isShadowMaterial?(f.color.value.copy(x.color),f.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(f,x){f.opacity.value=x.opacity,x.color&&f.diffuse.value.copy(x.color),x.emissive&&f.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.bumpMap&&(f.bumpMap.value=x.bumpMap,e(x.bumpMap,f.bumpMapTransform),f.bumpScale.value=x.bumpScale,x.side===pn&&(f.bumpScale.value*=-1)),x.normalMap&&(f.normalMap.value=x.normalMap,e(x.normalMap,f.normalMapTransform),f.normalScale.value.copy(x.normalScale),x.side===pn&&f.normalScale.value.negate()),x.displacementMap&&(f.displacementMap.value=x.displacementMap,e(x.displacementMap,f.displacementMapTransform),f.displacementScale.value=x.displacementScale,f.displacementBias.value=x.displacementBias),x.emissiveMap&&(f.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,f.emissiveMapTransform)),x.specularMap&&(f.specularMap.value=x.specularMap,e(x.specularMap,f.specularMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest);let M=t.get(x),A=M.envMap,b=M.envMapRotation;A&&(f.envMap.value=A,f.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(zh),f.reflectivity.value=x.reflectivity,f.ior.value=x.ior,f.refractionRatio.value=x.refractionRatio),x.lightMap&&(f.lightMap.value=x.lightMap,f.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,f.lightMapTransform)),x.aoMap&&(f.aoMap.value=x.aoMap,f.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,f.aoMapTransform))}function a(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform))}function o(f,x){f.dashSize.value=x.dashSize,f.totalSize.value=x.dashSize+x.gapSize,f.scale.value=x.scale}function l(f,x,M,A){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.size.value=x.size*M,f.scale.value=A*.5,x.map&&(f.map.value=x.map,e(x.map,f.uvTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function c(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.rotation.value=x.rotation,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function u(f,x){f.specular.value.copy(x.specular),f.shininess.value=Math.max(x.shininess,1e-4)}function d(f,x){x.gradientMap&&(f.gradientMap.value=x.gradientMap)}function h(f,x){f.metalness.value=x.metalness,x.metalnessMap&&(f.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,f.metalnessMapTransform)),f.roughness.value=x.roughness,x.roughnessMap&&(f.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,f.roughnessMapTransform)),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)}function p(f,x,M){f.ior.value=x.ior,x.diffuseRoughness>0&&(f.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),x.sheen>0&&(f.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),f.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(f.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,f.sheenColorMapTransform)),x.sheenRoughnessMap&&(f.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,f.sheenRoughnessMapTransform))),x.clearcoat>0&&(f.clearcoat.value=x.clearcoat,f.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(f.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,f.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(f.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===pn&&f.clearcoatNormalScale.value.negate())),x.dispersion>0&&(f.dispersion.value=x.dispersion),x.retroreflectivity>0&&(f.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(f.iridescence.value=x.iridescence,f.iridescenceIOR.value=x.iridescenceIOR,f.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(f.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,f.iridescenceMapTransform)),x.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),x.transmission>0&&(f.transmission.value=x.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(f.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,f.transmissionMapTransform)),f.thickness.value=x.thickness,x.thicknessMap&&(f.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=x.attenuationDistance,f.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(f.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(f.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=x.specularIntensity,f.specularColor.value.copy(x.specularColor),x.specularColorMap&&(f.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,f.specularColorMapTransform)),x.specularIntensityMap&&(f.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,x){x.matcap&&(f.matcap.value=x.matcap)}function y(f,x){let M=t.get(x).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ux(i,t,e,n){let s={},r={};function a(M,A){let b=A.program;n.uniformBlockBinding(M,b,s[M.id])}function o(M,A){let b=s[M.id];b===void 0&&(m(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",f));let E=A.program;n.updateUBOMapping(M,E);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let A=i.createBuffer(),b=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],b=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,g=b.length;w<g;w++){let S=b[w];if(Array.isArray(S))for(let B=0,R=S.length;B<R;B++)u(S[B],w,B,E);else u(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,A,b,E){if(h(M,A,b,E)===!0){let w=M.__offset,g=M.value;if(Array.isArray(g)){let S=0;for(let B=0;B<g.length;B++){let R=g[B],F=y(R,!0);d(R,M.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function d(M,A,b){typeof M=="number"||typeof M=="boolean"?A[b]=M:M.isMatrix3?(A[b]=M.elements[0],A[b+1]=M.elements[1],A[b+2]=M.elements[2],A[b+3]=0,A[b+4]=M.elements[3],A[b+5]=M.elements[4],A[b+6]=M.elements[5],A[b+7]=0,A[b+8]=M.elements[6],A[b+9]=M.elements[7],A[b+10]=M.elements[8],A[b+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-b),b):M.toArray(A,b)}function h(M,A,b,E){let w=M.value,g=A+"_"+b;if(Array.isArray(w)){E[g]===void 0&&(E[g]=[]);let S=E[g],B=!1;for(let R=0;R<w.length;R++)p(w[R],S,R)===!0&&(B=!0);return B}return p(w,E,g)}function p(M,A,b){if(A[b]===void 0)return typeof M=="number"||typeof M=="boolean"?A[b]=M:ArrayBuffer.isView(M)?A[b]=M.slice():A[b]=M.clone(),!0;{let E=A[b];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function m(M){let A=M.uniforms,b=0,E=16;for(let g=0,S=A.length;g<S;g++){let B=Array.isArray(A[g])?A[g]:[A[g]];for(let R=0,F=B.length;R<F;R++){let $=B[R],L=Array.isArray($.value)?$.value:[$.value],H=Array.isArray(A[g])||Array.isArray($.value),N=b;for(let O=0,G=L.length;O<G;O++){let U=L[O],W=y(U,H),ot=b%E,Z=ot%W.boundary,gt=ot+Z;b+=Z,gt!==0&&E-gt<W.storage&&(b+=E-gt),O===0&&(N=b),b+=W.storage}let Y=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new Y((b-N)/Float32Array.BYTES_PER_ELEMENT),$.__offset=N}}let w=b%E;return w>0&&(b+=E-w),M.__size=b,M.__cache={},this}function y(M,A){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(M){let A=M.target;A.removeEventListener("dispose",f),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function dx(){return si===null&&(si=new Ca(hx,16,16,Ni,Gn),si.name="DFG_LUT",si.minFilter=nn,si.magFilter=nn,si.wrapS=Yn,si.wrapT=Yn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var Go=class{constructor(t={}){let{canvas:e=Ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Cn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=p,f=new Set([so,io,no]),x=new Set([Cn,Vn,Bs,es,to,eo]),M=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,g=[],S=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,$=null,L=null,H=null,N=null;this._outputColorSpace=Tn;let Y=0,O=0,G=null,U=-1,W=null,ot=new Me,Z=new Me,gt=null,V=new de(0),st=0,vt=e.width,Tt=e.height,xt=1,Mt=null,Lt=null,ft=new Me(0,0,vt,Tt),zt=new Me(0,0,vt,Tt),qt=!1,Q=new Yi,lt=new Pa,at=!1,yt=!1,ut=new Ie,it=new z,It=new Me,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Ot(){return G===null?xt:1}let P=n;function ce(_,D){return e.getContext(_,D)}let Vt,he,mt,me,Wt,te,T,v,X,ht,nt,St,wt,K,tt,_t,Bt,C,j,ct,pt,At,Ct;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),P===null){let D="webgl2";if(P=ce(D,_),P===null)throw ce(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(_){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),ee("WebGLRenderer: "+_.message),_}function jt(){Vt=new Sg(P),Vt.init(),pt=new rx(P,Vt),he=new dg(P,Vt,t,pt),mt=new ix(P,Vt),he.reversedDepthBuffer&&h&&mt.buffers.depth.setReversed(!0),L=P.createFramebuffer(),H=P.createFramebuffer(),N=P.createFramebuffer(),me=new Ag(P),Wt=new H0,te=new sx(P,Vt,mt,Wt,he,pt,me),T=new Mg(R),v=new Tf(P),At=new ug(P,v),X=new wg(P,v,me,At),ht=new Rg(P,X,v,At,me),C=new Eg(P,he,te),tt=new fg(Wt),nt=new G0(R,T,Vt,he,At,tt),St=new cx(R,Wt),wt=new X0,K=new K0(Vt),Bt=new cg(R,T,mt,ht,m,l),_t=new nx(R,ht,he),Ct=new ux(P,me,he,mt),j=new hg(P,Vt,me),ct=new Tg(P,Vt,me),me.programs=nt.programs,R.capabilities=he,R.extensions=Vt,R.properties=Wt,R.renderLists=wt,R.shadowMap=_t,R.state=mt,R.info=me}y!==Cn&&(B=new Pg(y,e.width,e.height,o,s,r));let dt=new Fc(R,P);this.xr=dt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let _=Vt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Vt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(_){_===void 0||_===xt||(xt=_,this.setSize(vt,Tt,!1))},this.getSize=function(_){return _.set(vt,Tt)},this.setSize=function(_,D,J=!0){if(dt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=_,Tt=D,e.width=Math.floor(_*xt),e.height=Math.floor(D*xt),J===!0&&(e.style.width=_+"px",e.style.height=D+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(vt*xt,Tt*xt).floor()},this.setDrawingBufferSize=function(_,D,J){vt=_,Tt=D,xt=J,e.width=Math.floor(_*J),e.height=Math.floor(D*J),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(y===Cn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ot)},this.getViewport=function(_){return _.copy(ft)},this.setViewport=function(_,D,J,k){_.isVector4?ft.set(_.x,_.y,_.z,_.w):ft.set(_,D,J,k),mt.viewport(ot.copy(ft).multiplyScalar(Ot()).round())},this.getScissor=function(_){return _.copy(zt)},this.setScissor=function(_,D,J,k){_.isVector4?zt.set(_.x,_.y,_.z,_.w):zt.set(_,D,J,k),mt.scissor(Z.copy(zt).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(_){mt.setScissorTest(qt=_)},this.setOpaqueSort=function(_){Mt=_},this.setTransparentSort=function(_){Lt=_},this.getClearColor=function(_){return _.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,J=!0){let k=0;if(_){let q=!1;if(G!==null){let Et=G.texture.format;q=f.has(Et)}if(q){let Et=G.texture.type,Gt=x.has(Et),Rt=Bt.getClearColor(),Ft=Bt.getClearAlpha(),Kt=Rt.r,re=Rt.g,ye=Rt.b;Gt?(M[0]=Kt,M[1]=re,M[2]=ye,M[3]=Ft,P.clearBufferuiv(P.COLOR,0,M)):(A[0]=Kt,A[1]=re,A[2]=ye,A[3]=Ft,P.clearBufferiv(P.COLOR,0,A))}else k|=P.COLOR_BUFFER_BIT}D&&(k|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(k|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&P.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),$=_},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),B!==null&&B.dispose(),Bt.dispose(),wt.dispose(),K.dispose(),te.dispose(),Wt.dispose(),T.dispose(),ht.dispose(),X.dispose(),At.dispose(),Ct.dispose(),nt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Ws),dt.removeEventListener("sessionend",ls),vi.stop()};function le(_){_.preventDefault(),pc("WebGLRenderer: Context Lost."),F=!0}function Xt(){pc("WebGLRenderer: Context Restored."),F=!1;let _=me.autoReset,D=_t.enabled,J=_t.autoUpdate,k=_t.needsUpdate,q=_t.type;jt(),me.autoReset=_,_t.enabled=D,_t.autoUpdate=J,_t.needsUpdate=k,_t.type=q}function Pt(_){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ae(_){let D=_.target;D.removeEventListener("dispose",ae),Fe(D)}function Fe(_){gn(_),Wt.remove(_)}function gn(_){let D=Wt.get(_).programs;D!==void 0&&(D.forEach(function(J){nt.releaseProgram(J)}),(_.isShaderMaterial||_.isNodeMaterial)&&nt.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,J,k,q,Et){D===null&&(D=$t);let Gt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Rt=ve(_,D,J,k,q);mt.setMaterial(k,Gt);let Ft=J.index,Kt=1;if(k.wireframe===!0){if(Ft=X.getWireframeAttribute(J),Ft===void 0)return;Kt=2}let re=J.drawRange,ye=J.attributes.position,Yt=re.start*Kt,ge=(re.start+re.count)*Kt;Et!==null&&(Yt=Math.max(Yt,Et.start*Kt),ge=Math.min(ge,(Et.start+Et.count)*Kt)),Ft!==null?(Yt=Math.max(Yt,0),ge=Math.min(ge,Ft.count)):ye!=null&&(Yt=Math.max(Yt,0),ge=Math.min(ge,ye.count));let ke=ge-Yt;if(ke<0||ke===1/0)return;At.setup(q,k,Rt,J,Ft);let Pe,Re=j;if(Ft!==null&&(Pe=v.get(Ft),Re=ct,Re.setIndex(Pe)),q.isMesh)k.wireframe===!0?(mt.setLineWidth(k.wireframeLinewidth*Ot()),Re.setMode(P.LINES)):Re.setMode(P.TRIANGLES);else if(q.isLine){let rn=k.linewidth;rn===void 0&&(rn=1),mt.setLineWidth(rn*Ot()),q.isLineSegments?Re.setMode(P.LINES):q.isLineLoop?Re.setMode(P.LINE_LOOP):Re.setMode(P.LINE_STRIP)}else q.isPoints?Re.setMode(P.POINTS):q.isSprite&&Re.setMode(P.TRIANGLES);if(q.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let rn=q._multiDrawStarts,Ht=q._multiDrawCounts,dn=q._multiDrawCount,we=Ft?v.get(Ft).bytesPerElement:1,Bi=Wt.get(k).currentProgram.getUniforms();for(let an=0;an<dn;an++)Bi.setValue(P,"_gl_DrawID",an),Re.render(rn[an]/we,Ht[an])}else if(q.isInstancedMesh)Re.renderInstances(Yt,ke,q.count);else if(J.isInstancedBufferGeometry){let rn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ht=Math.min(J.instanceCount,rn);Re.renderInstances(Yt,ke,Ht)}else Re.render(Yt,ke)};function xi(_,D,J,k){$!==null&&_.isNodeMaterial&&$.setObject(k,_),at===!0&&tt.setState(_,J,!1),_.transparent===!0&&_.side===tn&&_.forceSinglePass===!1?(_.side=pn,_.needsUpdate=!0,Dt(_,D,k),_.side=Li,_.needsUpdate=!0,Dt(_,D,k),_.side=tn):Dt(_,D,k)}this.compile=function(_,D,J=null){J===null&&(J=_),$!==null&&$.renderStart(_,D,J),w=K.get(J),w.init(D),S.push(w),J.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),_!==J&&_.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),$!==null&&$.updateLights(w.state.lightsArray),yt=this.localClippingEnabled,at=tt.init(this.clippingPlanes,yt),at===!0&&tt.setGlobalState(this.clippingPlanes,D),$!==null&&_t.render(w.state.shadowsArray,J,D);let k=new Set;return _.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Et=q.material;if(Et)if(Array.isArray(Et))for(let Gt=0;Gt<Et.length;Gt++){let Rt=Et[Gt];xi(Rt,J,D,q),k.add(Rt)}else xi(Et,J,D,q),k.add(Et)}),w=S.pop(),$!==null&&$.renderEnd(),k},this.compileAsync=function(_,D,J=null){let k=this.compile(_,D,J);return new Promise(q=>{function Et(){if(k.forEach(function(Gt){let Ft=Wt.get(Gt).currentProgram;(Ft===void 0||Ft.isReady())&&k.delete(Gt)}),k.size===0){q(_);return}setTimeout(Et,10)}Vt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let os=null;function nl(_){os&&os(_)}function Ws(){vi.stop()}function ls(){vi.start()}let vi=new Ch;vi.setAnimationLoop(nl),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(_){os=_,dt.setAnimationLoop(_),_===null?vi.stop():vi.start()},dt.addEventListener("sessionstart",Ws),dt.addEventListener("sessionend",ls),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;$!==null&&$.renderStart(_,D);let J=dt.enabled===!0&&dt.isPresenting===!0,k=B!==null&&(G===null||J)&&B.begin(R,G);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(D),D=dt.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,D,G),w=K.get(_,S.length),w.init(D),w.state.textureUnits=te.getTextureUnits(),S.push(w),ut.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?lt.setFromArrayCamera(D):Q.setFromProjectionMatrix(ut,In,D.reversedDepth),yt=this.localClippingEnabled,at=tt.init(this.clippingPlanes,yt),E=wt.get(_,g.length),E.init(),g.push(E),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Gt=R.xr.getDepthSensingMesh();Gt!==null&&_i(Gt,D,-1/0,R.sortObjects)}_i(_,D,0,R.sortObjects),E.finish(),$!==null&&$.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Mt,Lt),kt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,kt&&Bt.addToRenderList(E,_),this.info.autoReset===!0&&this.info.reset(),at===!0&&tt.beginShadows();let q=w.state.shadowsArray;if(_t.render(q,_,D),at===!0&&tt.endShadows(),(k&&B.hasRenderPass())===!1){let Gt=E.opaque,Rt=E.transmissive;if(w.setupLights(),D.isArrayCamera){let Ft=D.cameras;if(Rt.length>0)for(let Kt=0,re=Ft.length;Kt<re;Kt++){let ye=Ft[Kt];et(Gt,Rt,_,ye)}kt&&Bt.render(_);for(let Kt=0,re=Ft.length;Kt<re;Kt++){let ye=Ft[Kt];I(E,_,ye,ye.viewport)}}else Rt.length>0&&et(Gt,Rt,_,D),kt&&Bt.render(_),I(E,_,D)}G!==null&&O===0&&(te.updateMultisampleRenderTarget(G),te.updateRenderTargetMipmap(G)),k&&B.end(R),_.isScene===!0&&_.onAfterRender(R,_,D),At.resetDefaultState(),U=-1,W=null,S.pop(),S.length>0?(w=S[S.length-1],te.setTextureUnits(w.state.textureUnits),at===!0&&tt.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,$!==null&&$.renderEnd()};function _i(_,D,J,k){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)J=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)w.pushLight(_),_.castShadow&&w.pushShadow(_);else if(_.isSprite){let Gt=D.isArrayCamera?lt:Q;if(!_.frustumCulled||_.intersectsFrustum(Gt)){k&&It.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ut);let Rt=ht.update(_),Ft=_.material;Ft.visible&&E.push(_,Rt,Ft,J,It.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let Gt=D.isArrayCamera?lt:Q;if(!_.frustumCulled||_.intersectsFrustum(Gt)){let Rt=ht.update(_),Ft=_.material;if(k&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),It.copy(_.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),It.copy(Rt.boundingSphere.center)),It.applyMatrix4(_.matrixWorld).applyMatrix4(ut)),Array.isArray(Ft)){let Kt=Rt.groups;for(let re=0,ye=Kt.length;re<ye;re++){let Yt=Kt[re],ge=Ft[Yt.materialIndex];ge&&ge.visible&&E.push(_,Rt,ge,J,It.z,Yt,D)}}else Ft.visible&&E.push(_,Rt,Ft,J,It.z,null,D)}}}let Et=_.children;for(let Gt=0,Rt=Et.length;Gt<Rt;Gt++)_i(Et[Gt],D,J,k)}function I(_,D,J,k){let{opaque:q,transmissive:Et,transparent:Gt}=_;w.setupLightsView(J),at===!0&&tt.setGlobalState(R.clippingPlanes,J),k&&mt.viewport(ot.copy(k)),q.length>0&&rt(q,D,J),Et.length>0&&rt(Et,D,J),Gt.length>0&&rt(Gt,D,J),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function et(_,D,J,k){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let Yt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new An(1,1,{generateMipmaps:!0,type:Yt?Gn:Cn,minFilter:ts,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Et=w.state.transmissionRenderTarget[k.id],Gt=k.viewport||ot;Et.setSize(Gt.z*R.transmissionResolutionScale,Gt.w*R.transmissionResolutionScale);let Rt=R.getRenderTarget(),Ft=R.getActiveCubeFace(),Kt=R.getActiveMipmapLevel();R.setRenderTarget(Et),R.getClearColor(V),st=R.getClearAlpha(),st<1&&R.setClearColor(16777215,.5),R.clear(),kt&&Bt.render(J);let re=R.toneMapping;R.toneMapping=ni;let ye=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),at===!0&&tt.setGlobalState(R.clippingPlanes,k),rt(_,J,k),te.updateMultisampleRenderTarget(Et),te.updateRenderTargetMipmap(Et),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ge=0,ke=D.length;ge<ke;ge++){let Pe=D[ge],{object:Re,geometry:rn,material:Ht,group:dn}=Pe;if(Ht.side===tn&&Re.layers.test(k.layers)){let we=Ht.side;Ht.side=pn,Ht.needsUpdate=!0,Ut(Re,J,k,rn,Ht,dn),Ht.side=we,Ht.needsUpdate=!0,Yt=!0}}Yt===!0&&(te.updateMultisampleRenderTarget(Et),te.updateRenderTargetMipmap(Et))}R.setRenderTarget(Rt,Ft,Kt),R.setClearColor(V,st),ye!==void 0&&(k.viewport=ye),R.toneMapping=re}function rt(_,D,J){let k=D.isScene===!0?D.overrideMaterial:null;for(let q=0,Et=_.length;q<Et;q++){let Gt=_[q],{object:Rt,geometry:Ft,group:Kt}=Gt,re=Gt.material;re.allowOverride===!0&&k!==null&&(re=k),Rt.layers.test(J.layers)&&Ut(Rt,D,J,Ft,re,Kt)}}function Ut(_,D,J,k,q,Et){$!==null&&q.isNodeMaterial&&$.setObject(_,q),_.onBeforeRender(R,D,J,k,q,Et),_.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),q.onBeforeRender(R,D,J,k,_,Et),q.transparent===!0&&q.side===tn&&q.forceSinglePass===!1?(q.side=pn,q.needsUpdate=!0,R.renderBufferDirect(J,D,k,q,_,Et),q.side=Li,q.needsUpdate=!0,R.renderBufferDirect(J,D,k,q,_,Et),q.side=tn):R.renderBufferDirect(J,D,k,q,_,Et),_.onAfterRender(R,D,J,k,q,Et)}function ie(_){let D=0;for(let J of _)J.texture!==null&&D++;return D}function Dt(_,D,J){D.isScene!==!0&&(D=$t);let k=Wt.get(_),q=w.state.lights,Et=w.state.shadowsArray,Gt=q.state.version,Rt=nt.getParameters(_,q.state,Et,D,J,w.state.lightProbeGridArray),Ft=nt.getProgramCacheKey(Rt),Kt=k.programs;k.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let re=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;k.envMap=T.get(_.envMap||k.environment,re),k.envMapRotation=k.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Kt===void 0&&(_.addEventListener("dispose",ae),Kt=new Map,k.programs=Kt,k.programVariants=new Map);let ye=Kt.get(Ft);if(ye!==void 0){if(k.currentProgram===ye&&k.lightsStateVersion===Gt)return se(_,Rt),ye}else Rt.uniforms=nt.getUniforms(_),$!==null&&_.isNodeMaterial&&$.build(_,J,Rt),_.onBeforeCompile(Rt,R),ye=nt.acquireProgram(Rt,Ft),Kt.set(Ft,ye),k.uniforms=Rt.uniforms;let Yt=k.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Yt.clippingPlanes=tt.uniform),se(_,Rt),k.needsLights=xn(_),k.lightsStateVersion=Gt,k.needsLights&&(Yt.ambientLightColor.value=q.state.ambient,Yt.sunLights.value=q.state.sun,Yt.sunLightShadows.value=q.state.sunShadow,Yt.directionalLights.value=q.state.directional,Yt.directionalLightShadows.value=q.state.directionalShadow,Yt.spotLights.value=q.state.spot,Yt.spotLightShadows.value=q.state.spotShadow,Yt.rectAreaLights.value=q.state.rectArea,Yt.ltc_1.value=q.state.rectAreaLTC1,Yt.ltc_2.value=q.state.rectAreaLTC2,Yt.pointLights.value=q.state.point,Yt.pointLightShadows.value=q.state.pointShadow,Yt.hemisphereLights.value=q.state.hemi,Yt.sunShadowMatrix.value=q.state.sunShadowMatrix,Yt.sunShadowCascade.value=q.state.sunShadowCascade,Yt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Yt.spotLightMatrix.value=q.state.spotLightMatrix,Yt.spotLightMap.value=q.state.spotLightMap,Yt.pointShadowMatrix.value=q.state.pointShadowMatrix),k.numLightProbeGrids=ie(w.state.lightProbeGridArray),k.currentProgram=ye,k.uniformsList=null,ye}function ue(_,D,J,k,q){let Et=Wt.get(_),Gt=Et.currentProgram.id+","+k+","+q,Rt=Et.programVariants.get(Gt);return Rt===void 0?(Rt=Dt(_,D,J),Et.programVariants.set(Gt,Rt)):(Et.currentProgram=Rt,Et.uniformsList=null,Et.outputColorSpace=k,Et.toneMapping=q),Rt}function fe(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=ks.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function se(_,D){let J=Wt.get(_);J.outputColorSpace=D.outputColorSpace,J.batching=D.batching,J.batchingColor=D.batchingColor,J.instancing=D.instancing,J.instancingColor=D.instancingColor,J.instancingMorph=D.instancingMorph,J.skinning=D.skinning,J.morphTargets=D.morphTargets,J.morphNormals=D.morphNormals,J.morphColors=D.morphColors,J.morphTargetsCount=D.morphTargetsCount,J.numClippingPlanes=D.numClippingPlanes,J.numIntersection=D.numClipIntersection,J.vertexAlphas=D.vertexAlphas,J.vertexTangents=D.vertexTangents,J.toneMapping=D.toneMapping}function ve(_,D,J,k,q){D.isScene!==!0&&(D=$t),te.resetTextureUnits();let Et=D.fog,Gt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,Rt=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:be.workingColorSpace,Ft=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Kt=T.get(k.envMap||Gt,Ft),re=k.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ye=!!J.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Yt=!!J.morphAttributes.position,ge=!!J.morphAttributes.normal,ke=!!J.morphAttributes.color,Pe=ni;k.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Pe=R.toneMapping);let Re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,rn=Re!==void 0?Re.length:0,Ht=Wt.get(k),dn=w.state.lights;if(at===!0&&(yt===!0||_!==W)){let Le=_===W&&k.id===U;tt.setState(k,_,Le)}let we=!1,Bi=!1;k.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==dn.state.version||q.isBatchedMesh&&Ht.batching===!1||!q.isBatchedMesh&&Ht.batching===!0||q.isBatchedMesh&&Ht.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ht.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ht.instancing===!1||!q.isInstancedMesh&&Ht.instancing===!0||q.isSkinnedMesh&&Ht.skinning===!1||!q.isSkinnedMesh&&Ht.skinning===!0||q.isInstancedMesh&&Ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ht.instancingMorph===!1&&q.morphTexture!==null||Ht.envMap!==Kt||k.fog===!0&&Ht.fog!==Et||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==tt.numPlanes||Ht.numIntersection!==tt.numIntersection)||Ht.vertexAlphas!==re||Ht.vertexTangents!==ye||Ht.morphTargets!==Yt||Ht.morphNormals!==ge||Ht.morphColors!==ke||Ht.morphTargetsCount!==rn||Ht.numLightProbeGrids!==ie(w.state.lightProbeGridArray)?we=!0:(Ht.outputColorSpace!==Rt||Ht.toneMapping!==Pe)&&(Bi=!0):(we=!0,Ht.__version=k.version);let an=Ht.currentProgram;(we===!0||Bi===!0)&&(an=Bi===!0?ue(k,D,q,Rt,Pe):Dt(k,D,q),$&&k.isNodeMaterial&&$.onUpdateProgram(k,an,Ht));let Fr=!1,yi=!1,zi=!1,Se=an.getUniforms(),Qe=Ht.uniforms;if(mt.useProgram(an.program)&&(Fr=!0,yi=!0,zi=!0),k.id!==U&&(U=k.id,yi=!0),Fr||W!==_){mt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Se.setValue(P,"projectionMatrix",_.projectionMatrix),Se.setValue(P,"viewMatrix",_.matrixWorldInverse);let $e=Se.map.cameraPosition;$e!==void 0&&$e.setValue(P,it.setFromMatrixPosition(_.matrixWorld)),he.logarithmicDepthBuffer&&Se.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Se.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),W!==_&&(W=_,yi=!0,zi=!0)}if(Ht.needsLights&&(dn.state.sunShadowMap.length>0&&Se.setValue(P,"sunShadowMap",dn.state.sunShadowMap,te),dn.state.directionalShadowMap.length>0&&Se.setValue(P,"directionalShadowMap",dn.state.directionalShadowMap,te),dn.state.spotShadowMap.length>0&&Se.setValue(P,"spotShadowMap",dn.state.spotShadowMap,te),dn.state.pointShadowMap.length>0&&Se.setValue(P,"pointShadowMap",dn.state.pointShadowMap,te)),q.isSkinnedMesh){Se.setOptional(P,q,"bindMatrix"),Se.setOptional(P,q,"bindMatrixInverse");let Le=q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Se.setValue(P,"boneTexture",Le.boneTexture,te))}q.isBatchedMesh&&(Se.setOptional(P,q,"batchingTexture"),Se.setValue(P,"batchingTexture",q._matricesTexture,te),Se.setOptional(P,q,"batchingIdTexture"),Se.setValue(P,"batchingIdTexture",q._indirectTexture,te),Se.setOptional(P,q,"batchingColorTexture"),q._colorsTexture!==null&&Se.setValue(P,"batchingColorTexture",q._colorsTexture,te));let Dn=J.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&C.update(q,J,an),(yi||Ht.receiveShadow!==q.receiveShadow)&&(Ht.receiveShadow=q.receiveShadow,Se.setValue(P,"receiveShadow",q.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(Qe.envMapIntensity.value=D.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=dx()),yi){if(Se.setValue(P,"toneMappingExposure",R.toneMappingExposure),Ht.needsLights&&Ge(Qe,zi),Et&&k.fog===!0&&St.refreshFogUniforms(Qe,Et),St.refreshMaterialUniforms(Qe,k,xt,Tt,w.state.transmissionRenderTarget[_.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Le=b,$e=0;for(let Xn of w.state.lightProbeGridArray)Xn.texture!==null&&(Le.textures[$e]=Xn.texture,Le.min[$e]=Xn.boundingBox.min,Le.max[$e]=Xn.boundingBox.max,Le.resolution[$e]=Xn.resolution,Le.intensity[$e]=Xn.intensity,$e++);for(let Xn in Le)Le[Xn].length=$e;Qe.probesSH.value=Le.textures,Qe.probesMin.value=Le.min,Qe.probesMax.value=Le.max,Qe.probesResolution.value=Le.resolution,Qe.probesIntensity.value=Le.intensity}ks.upload(P,fe(Ht),Qe,te)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ks.upload(P,fe(Ht),Qe,te),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Se.setValue(P,"center",q.center),Se.setValue(P,"modelViewMatrix",q.modelViewMatrix),Se.setValue(P,"normalMatrix",q.normalMatrix),Se.setValue(P,"modelMatrix",q.matrixWorld),k.uniformsGroups!==void 0){let Le=k.uniformsGroups;for(let $e=0,Xn=Le.length;$e<Xn;$e++){let Vc=Le[$e];Ct.update(Vc,an),Ct.bind(Vc,an)}}return an}function Ge(_,D){_.ambientLightColor.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function xn(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(_,D,J){let k=Wt.get(_);k.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Wt.get(_.texture).__webglTexture=D,Wt.get(_.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:J,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let J=Wt.get(_);J.__webglFramebuffer=D,J.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,J=0){G=_,Y=D,O=J;let k=null,q=!1,Et=!1;if(_){let Rt=Wt.get(_);if(Rt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(P.FRAMEBUFFER,Rt.__webglFramebuffer),ot.copy(_.viewport),Z.copy(_.scissor),gt=_.scissorTest,mt.viewport(ot),mt.scissor(Z),mt.setScissorTest(gt),U=-1;return}else if(Rt.__webglFramebuffer===void 0)te.setupRenderTarget(_);else if(Rt.__hasExternalTextures)te.rebindTextures(_,Wt.get(_.texture).__webglTexture,Wt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let re=_.depthTexture;if(Rt.__boundDepthTexture!==re){if(re!==null&&Wt.has(re)&&(_.width!==re.image.width||_.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(_)}}let Ft=_.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Et=!0);let Kt=Wt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Kt[D])?k=Kt[D][J]:k=Kt[D],q=!0):_.samples>0&&te.useMultisampledRTT(_)===!1?k=Wt.get(_).__webglMultisampledFramebuffer:Array.isArray(Kt)?k=Kt[J]:k=Kt,ot.copy(_.viewport),Z.copy(_.scissor),gt=_.scissorTest}else ot.copy(ft).multiplyScalar(xt).round(),Z.copy(zt).multiplyScalar(xt).round(),gt=qt;if(J!==0&&(k=L),mt.bindFramebuffer(P.FRAMEBUFFER,k)&&mt.drawBuffers(_,k),mt.viewport(ot),mt.scissor(Z),mt.setScissorTest(gt),q){let Rt=Wt.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,Rt.__webglTexture,J)}else if(Et){let Rt=D;for(let Ft=0;Ft<_.textures.length;Ft++){let Kt=Wt.get(_.textures[Ft]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ft,Kt.__webglTexture,J,Rt)}}else if(_!==null&&J!==0){let Rt=Wt.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Rt.__webglTexture,J)}U=-1};function vn(_){let D=Wt.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=he.textureFormatReadable(_.format),D.__typeReadable=he.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,J,k,q,Et,Gt,Rt=0){if(!(_&&_.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Wt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Kt=mt.getBoundFramebuffer(P.READ_FRAMEBUFFER);mt.bindFramebuffer(P.READ_FRAMEBUFFER,Ft);try{let re=_.textures[Rt],ye=re.format,Yt=re.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Rt);let ge=vn(re);if(ge.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-k&&J>=0&&J<=_.height-q&&P.readPixels(D,J,k,q,pt.convert(ye),pt.convert(Yt),Et)}finally{mt.bindFramebuffer(P.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(_,D,J,k,q,Et,Gt,Rt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Wt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(D>=0&&D<=_.width-k&&J>=0&&J<=_.height-q){let Kt=mt.getBoundFramebuffer(P.READ_FRAMEBUFFER);mt.bindFramebuffer(P.READ_FRAMEBUFFER,Ft);let re=_.textures[Rt],ye=re.format,Yt=re.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Rt);let ge=vn(re);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.bufferData(P.PIXEL_PACK_BUFFER,Et.byteLength,P.STREAM_READ),P.readPixels(D,J,k,q,pt.convert(ye),pt.convert(Yt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(P.READ_FRAMEBUFFER,Kt);let Pe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ju(P,Pe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Et),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ke),P.deleteSync(Pe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,J=0){let k=Math.pow(2,-J),q=Math.floor(_.image.width*k),Et=Math.floor(_.image.height*k),Gt=D!==null?D.x:0,Rt=D!==null?D.y:0;te.setTexture2D(_,0),mt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,J,0,0,Gt,Rt,q,Et),mt.unbindTexture()},this.copyTextureToTexture=function(_,D,J=null,k=null,q=0,Et=0){let Gt,Rt,Ft,Kt,re,ye,Yt,ge,ke,Pe=_.isCompressedTexture?_.mipmaps[Et]:_.image;if(J!==null)Gt=J.max.x-J.min.x,Rt=J.max.y-J.min.y,Ft=J.isBox3?J.max.z-J.min.z:1,Kt=J.min.x,re=J.min.y,ye=J.isBox3?J.min.z:0;else{let Se=Math.pow(2,-q);Gt=Math.floor(_.width*Se),Rt=Math.floor(_.height*Se),_.isDataArrayTexture?Ft=Pe.depth:_.isData3DTexture?Ft=Math.floor(Pe.depth*Se):Ft=1,Kt=0,re=0,ye=0}k!==null?(Yt=k.x,ge=k.y,ke=k.z):(Yt=0,ge=0,ke=0);let Re=pt.convert(D.format),rn=pt.convert(D.type),Ht;D.isData3DTexture?(te.setTexture3D(D,0),Ht=P.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(te.setTexture2DArray(D,0),Ht=P.TEXTURE_2D_ARRAY):(te.setTexture2D(D,0),Ht=P.TEXTURE_2D),mt.activeTexture(P.TEXTURE0),mt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),mt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),mt.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);let dn=mt.getParameter(P.UNPACK_ROW_LENGTH),we=mt.getParameter(P.UNPACK_IMAGE_HEIGHT),Bi=mt.getParameter(P.UNPACK_SKIP_PIXELS),an=mt.getParameter(P.UNPACK_SKIP_ROWS),Fr=mt.getParameter(P.UNPACK_SKIP_IMAGES);mt.pixelStorei(P.UNPACK_ROW_LENGTH,Pe.width),mt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pe.height),mt.pixelStorei(P.UNPACK_SKIP_PIXELS,Kt),mt.pixelStorei(P.UNPACK_SKIP_ROWS,re),mt.pixelStorei(P.UNPACK_SKIP_IMAGES,ye);let yi=_.isDataArrayTexture||_.isData3DTexture,zi=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let Se=Wt.get(_),Qe=Wt.get(D),Dn=Wt.get(Se.__renderTarget),Le=Wt.get(Qe.__renderTarget);mt.bindFramebuffer(P.READ_FRAMEBUFFER,Dn.__webglFramebuffer),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let $e=0;$e<Ft;$e++)yi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wt.get(_).__webglTexture,q,ye+$e),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wt.get(D).__webglTexture,Et,ke+$e)),P.blitFramebuffer(Kt,re,Kt+Gt,re+Rt,Yt,ge,Yt+Gt,ge+Rt,P.DEPTH_BUFFER_BIT,P.NEAREST);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(q!==0||_.isRenderTargetTexture||Wt.has(_)){let Se=Wt.get(_),Qe=Wt.get(D);mt.bindFramebuffer(P.READ_FRAMEBUFFER,H),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,N);for(let Dn=0;Dn<Ft;Dn++)yi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.__webglTexture,q,ye+Dn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,q),zi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qe.__webglTexture,Et,ke+Dn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qe.__webglTexture,Et),q!==0?P.blitFramebuffer(Kt,re,Kt+Gt,re+Rt,Yt,ge,Yt+Gt,ge+Rt,P.COLOR_BUFFER_BIT,P.NEAREST):zi?P.copyTexSubImage3D(Ht,Et,Yt,ge,ke+Dn,Kt,re,Gt,Rt):P.copyTexSubImage2D(Ht,Et,Yt,ge,Kt,re,Gt,Rt);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else zi?_.isDataTexture||_.isData3DTexture?P.texSubImage3D(Ht,Et,Yt,ge,ke,Gt,Rt,Ft,Re,rn,Pe.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(Ht,Et,Yt,ge,ke,Pe.width,Pe.height,Ft,Re,Pe.data):P.texSubImage3D(Ht,Et,Yt,ge,ke,Gt,Rt,Ft,Re,rn,Pe):_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Et,Yt,ge,Gt,Rt,Re,rn,Pe.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Et,Yt,ge,Pe.width,Pe.height,Re,Pe.data):P.texSubImage2D(P.TEXTURE_2D,Et,Yt,ge,Gt,Rt,Re,rn,Pe);mt.pixelStorei(P.UNPACK_ROW_LENGTH,dn),mt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,we),mt.pixelStorei(P.UNPACK_SKIP_PIXELS,Bi),mt.pixelStorei(P.UNPACK_SKIP_ROWS,an),mt.pixelStorei(P.UNPACK_SKIP_IMAGES,Fr),Et===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&P.generateMipmap(Ht),mt.unbindTexture()},this.initRenderTarget=function(_){Wt.get(_).__webglFramebuffer===void 0&&te.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?te.setTextureCube(_,0):_.isData3DTexture?te.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?te.setTexture2DArray(_,0):te.setTexture2D(_,0),mt.unbindTexture()},this.resetState=function(){Y=0,O=0,G=null,mt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var kh=`/* La Guarida 3D. Vive dentro de un Shadow DOM: nada de aqui toca el resto del sitio, ni al reves. */
:host{--ab:#07152B;--cr:#0D2341;--ac:#163354;--el:#36A9E8;--hi:#8CCCF4;--bo:#31577C;--bl:#fff;--s2:#D6E2F0;--s3:#A9BBD0;--am:#F0B23D;--sua:cubic-bezier(.22,.8,.24,1);all:initial;display:block}
*{box-sizing:border-box;margin:0}
#escena{position:absolute;inset:0;overflow:hidden;overflow:clip;background:var(--ab);isolation:isolate;font-family:Inter,system-ui,sans-serif;color:var(--s2);font-size:15px;line-height:1.5;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none}
h1,h2,h3{font-family:Poppins,Inter,sans-serif;color:var(--bl);font-weight:700;line-height:1.08;letter-spacing:-.015em;text-wrap:balance}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:2px solid var(--hi);outline-offset:3px}
svg.i{width:1.15em;height:1.15em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
#lz{position:absolute;inset:0;width:100%;height:100%;display:block}
#velo{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(7,21,43,.86),rgba(7,21,43,0) 26%,rgba(7,21,43,0) 62%,rgba(7,21,43,.84))}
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
.es.disponible{color:var(--hi)}.es.visitada{color:var(--bl)}.es.construir,.es.pruebas{color:var(--am)}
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
.est.on .nu{border-color:var(--hi)}.est.on .nu:after{background:var(--el)}.est.prox .nu{border-color:var(--el);border-style:dashed}.est.lab .nu{border-color:var(--am)}.est.lab .nu:after{background:var(--am)}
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
.rgo{display:flex;align-items:center;gap:12px}.rgo img{width:88px;height:48px;object-fit:contain;flex:none}.rgo small{display:block;font-size:13px;color:var(--s3)}.rgo b{color:var(--bl);font:700 17px/1.2 Poppins,sans-serif}
.num{font-variant-numeric:tabular-nums;color:var(--bl);font-weight:600}
/* sala del tiburon */
#sala{inset:0;display:grid;grid-template-columns:minmax(320px,38%) 1fr;padding:76px 28px 28px 24px;gap:12px;opacity:0;visibility:hidden;transition:opacity .4s,visibility 0s .4s;z-index:2}
#escena.dentro[data-vista=sala] #sala{opacity:1;visibility:visible;transition:opacity .6s .15s}
#sala:before{content:"";position:absolute;inset:-160px 30% -10px -320px;background:linear-gradient(90deg,rgba(7,21,43,.90) 30%,rgba(7,21,43,.66) 62%,rgba(7,21,43,0));pointer-events:none}
#sala .txt{align-self:center;display:flex;flex-direction:column;gap:14px;max-width:460px;position:relative;z-index:1}
#sala h2{font-size:clamp(36px,5.2cqw,64px);font-weight:800;text-shadow:0 4px 30px var(--ab)}#sala .lema{font-size:17px;color:var(--s2);max-width:40ch}#sala .amb{color:var(--s3);font-size:14.5px;max-width:44ch}
.dat{display:grid;grid-template-columns:auto 1fr;gap:7px 18px;font-size:14.5px;padding:14px 0;border-top:1px solid var(--bo);border-bottom:1px solid var(--bo)}.dat dt{color:var(--s3)}.dat dd{color:var(--bl);font-weight:500}
.foso{min-height:0;pointer-events:none}.acc{display:flex;gap:10px;flex-wrap:wrap}.acc:empty{display:none}
#prof{right:28px;bottom:22px;display:flex;align-items:center;gap:8px;z-index:4;padding:5px;border-radius:14px;transition:opacity .3s}#escena[data-vista=mapa] #prof{opacity:0;visibility:hidden}
#prof .bt{width:44px;padding:0}#prof .bt[disabled]{opacity:.35;pointer-events:none}#prof ol{display:flex;list-style:none;padding:0}#prof li button{width:26px;height:44px;display:grid;place-items:center;padding:0}#prof li button:before{content:"";width:9px;height:9px;border-radius:50%;background:#456f99;transition:.25s}#prof li.on button:before{background:var(--el)}#prof li.lab button:before{background:var(--am);opacity:.75}#prof li button:hover:before,#prof li[aria-current=true] button:before{transform:scale(1.6);background:var(--bl);opacity:1}
/* pantallas: un muro curvo de monitores de cristal frente al ventanal */
#ars{inset:0;padding:72px 28px 84px 24px;display:flex;flex-direction:column;opacity:0;visibility:hidden;transition:opacity .35s,visibility 0s .35s;z-index:2}
#escena.dentro[data-vista=herr] #ars{opacity:1;visibility:visible;transition:opacity .4s .1s}
#ars header{text-align:center;text-shadow:0 2px 16px var(--ab)}#ars header h2{font-size:clamp(26px,3.2cqw,40px);font-weight:800}#ars header p{color:var(--s2);margin-top:5px}
#ars ul{list-style:none;padding:0;margin:auto;width:100%;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:20px;justify-content:center;perspective:1500px}
#ars.n1 ul{max-width:460px}#ars.n2 ul{max-width:860px;gap:28px}#ars.n3 ul{max-width:1080px;gap:24px}#ars.muchas ul{gap:16px 14px}#ars ul{max-width:1280px}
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
/* en construccion y en pruebas: luz ambar */
.pan.construir,.pan.pruebas{box-shadow:0 0 0 1px rgba(240,178,61,.50),0 0 0 5px rgba(9,28,54,.72),0 0 0 6px rgba(240,178,61,.14),0 26px 50px -18px rgba(1,7,18,.9)}.pan.construir:before{background:radial-gradient(closest-side,rgba(240,178,61,.20),transparent)}.pan.construir .vid{background:linear-gradient(180deg,#0d3056,#0a2547)}
.pan.construir:hover,.pan.pruebas:hover{box-shadow:0 0 0 1px var(--am),0 0 0 5px rgba(14,44,82,.8),0 34px 60px -18px rgba(1,7,18,.95),0 0 60px -12px rgba(240,178,61,.5)}
.muchas .inf{padding:10px 12px 4px;gap:4px}.muchas .inf h3{font-size:14.5px}.muchas .inf p{font-size:12.5px;-webkit-line-clamp:2}.muchas .pie{min-height:46px;gap:12px}.muchas .pie .bt{min-height:36px;padding:0 12px;font-size:13px}.muchas .tx{font-size:13px}.muchas .vid .es{display:none}
#ars.va .pan{animation:enciende .62s var(--sua) var(--d) both}
@keyframes enciende{0%{opacity:0;clip-path:inset(48% 6% 48% 6%);filter:brightness(4)}30%{opacity:1;clip-path:inset(48% -4% 48% -4%);filter:brightness(3)}70%{filter:brightness(1.35)}99%{clip-path:inset(-60px)}100%{opacity:1;clip-path:none;filter:none}}
/* paneles */
.panel{z-index:10;overflow:auto;overscroll-behavior:contain;visibility:hidden;display:flex;flex-direction:column;gap:14px;user-select:text;-webkit-user-select:text;scrollbar-width:thin;scrollbar-color:var(--bo) transparent}
#sombra{inset:-600px;z-index:9;background:rgba(4,12,26,.62);opacity:0;visibility:hidden;transition:.3s}#sombra.ab{opacity:1;visibility:visible}
.panel .x{position:sticky;top:0;align-self:flex-end;width:44px;min-height:44px;padding:0;margin-bottom:-58px;z-index:3;flex:none;background:rgba(9,30,58,.92)}.panel h2{font-size:28px}#reg h2,#con h2{padding-right:56px}
#reg,#con{right:14px;top:0;bottom:14px;width:min(460px,calc(100% - 28px));padding:24px;transform:translateX(108%);transition:transform .55s var(--sua),visibility 0s .55s}#reg.ab,#con.ab{transform:none;visibility:visible;transition:transform .55s var(--sua)}#reg{width:min(640px,calc(100% - 28px))}
#ficha{left:50%;top:50%;width:min(560px,calc(100% - 28px));max-height:calc(100% - 20px);gap:0;border-radius:20px;background:linear-gradient(180deg,#0b2546,#081a34 60%,#071630);box-shadow:0 0 0 1px rgba(140,204,244,.65),0 0 0 6px rgba(9,28,54,.8),0 40px 100px -20px #01060f,0 0 120px -20px rgba(54,169,232,.7);opacity:0;transform:translate(-50%,-50%) translate(var(--ox,0),var(--oy,40px)) scale(var(--os,.94));transition:transform .5s var(--sua),opacity .3s,visibility 0s .5s}#ficha.ab{opacity:1;visibility:visible;transform:translate(-50%,-50%);transition:transform .55s var(--sua),opacity .18s}
#ficha .x{position:absolute;right:12px;top:12px;margin:0}#ficha .vid{border-radius:20px 20px 0 0;aspect-ratio:16/9}#ficha .cue{padding:20px 24px 20px;display:flex;flex-direction:column;gap:12px;border-top:1px solid rgba(112,184,236,.28)}#ficha p{font-size:15.5px}#ficha .mu{font-size:12.5px;color:var(--s3)}
.avi{padding:13px 15px;border-radius:12px;background:rgba(7,21,43,.75);border:1px solid var(--bo);font-size:14.5px}.avi b{color:var(--bl)}#ficha .avi{font-size:14.5px}
#reg h3{font-size:17px;margin-top:10px}.lis{display:flex;flex-direction:column}.lis button{display:grid;grid-template-columns:92px minmax(0,1fr) auto;gap:14px;align-items:center;text-align:left;padding:8px 4px;border-bottom:1px solid rgba(49,87,124,.55)}.lis button:hover{background:rgba(54,169,232,.09)}.ptl{display:block;width:92px;height:55px;border-radius:8px;overflow:hidden;background:#0c2a4c;box-shadow:0 0 0 1px rgba(112,184,236,.35)}.ptl canvas{width:100%;height:100%;display:block}.lis b{display:block;color:var(--bl);font-weight:600}.lis small{font-size:13.5px;color:var(--s3)}.lis .der{text-align:right;display:flex;flex-direction:column;align-items:flex-end}
.esc{display:flex;flex-direction:column}.esc div{display:grid;grid-template-columns:78px 1fr auto;align-items:center;gap:12px;padding:6px 0;border-bottom:1px solid rgba(49,87,124,.5);font-size:14.5px}.esc img{width:78px;height:42px;object-fit:contain;filter:brightness(.35)}.esc .on img{filter:none}.esc .on b{color:var(--bl)}.esc .yo{color:var(--hi);font-weight:600;font-size:13px;margin-left:6px}.esc span{color:var(--s3);font-size:13.5px}
.pv{display:flex;flex-direction:column;gap:10px;border-style:dashed}.pv .ops{display:flex;flex-wrap:wrap;gap:8px}.opc{min-height:40px;padding:0 13px;border-radius:10px;border:1px solid var(--bo);font-size:13.5px;font-weight:600;color:var(--s2);background:rgba(20,52,90,.6)}.opc:hover{border-color:var(--hi)}.opc.on{background:var(--el);border-color:var(--el);color:#04101f}
#previa{z-index:6;left:146px;top:15px;transform:translate(0,-20px);opacity:0;visibility:hidden;transition:.3s var(--sua);display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:99px;font-size:13.5px;color:var(--s2);border-color:var(--am);white-space:nowrap}#previa svg{color:var(--am)}#previa b{color:var(--bl)}#previa.ab{opacity:1;visibility:visible;transform:none}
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
 #dock{left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));grid-template-columns:1fr;gap:8px}#dock>section{padding:10px 14px;gap:6px;border-radius:16px}#dock h2{font-size:17px}#dSel p{display:none}#dock .fil{flex-wrap:nowrap;gap:10px}#dock .fil>span{font-size:14px}#dock .rgo{gap:10px;min-width:0}#dock .rgo img{width:60px;height:34px}#dock .rgo b{font-size:15.5px}#dock .bt{padding:0 14px;font-size:14px}
 #sala:before{inset:-140px 0 0 0;background:linear-gradient(0deg,rgba(7,21,43,.96) 34%,rgba(7,21,43,.72) 50%,rgba(7,21,43,0) 66%)}#sala{display:flex;flex-direction:column-reverse;padding:62px 16px calc(84px + env(safe-area-inset-bottom));gap:0}#sala .foso{flex:1;min-height:150px}#sala .txt{align-self:stretch;max-width:none;gap:8px}#sala h2{font-size:32px}#sala .lema{font-size:15px}#sala .amb{display:none}.dat{font-size:14px;padding:9px 0;gap:4px 14px}#sala .acc{flex-wrap:nowrap}#sala .acc .bt{flex:1;padding:0 10px}
 #prof{right:14px;top:8px;bottom:auto;padding:0;gap:6px;background:none;border:0;box-shadow:none}#prof ol{display:none}#prof .bt{width:46px;min-height:48px}
 #ars{top:60px;bottom:calc(66px + env(safe-area-inset-bottom));padding:12px 14px 14px;overflow-y:auto;overscroll-behavior:contain;-webkit-mask:linear-gradient(transparent,#000 14px);mask:linear-gradient(transparent,#000 14px)}#ars header h2{font-size:24px}#ars header p{font-size:14px;margin-top:3px}#ars ul{margin:16px auto 20px;gap:22px 16px!important;grid-template-columns:repeat(2,minmax(0,1fr));perspective:none}#ars.n1 ul,#ars.n2 ul{grid-template-columns:minmax(0,1fr)}#ars:not(.n2) .pan:first-child:nth-last-child(odd){grid-column:1/-1}
 .pan,.pan:hover,.pan:focus-within{transform:none}.pan:before{display:none}.inf{padding:11px 12px 4px}.inf h3{font-size:15px}.inf p{font-size:13px}.muchas .inf p{display:none}.pie{gap:12px;min-height:50px}.pie .bt{min-height:44px;padding:0 13px}.pie .bt svg{display:none}.vid .es{left:6px;top:6px;font-size:11.5px;padding:3px 8px 3px 6px}.vid .es svg{width:13px;height:13px}.vid .ca{width:44px;height:44px;font-size:18px}
 #reg,#con{left:0;right:0;top:auto;bottom:0;width:auto;max-height:90cqh;border-radius:24px 24px 0 0;border-bottom:0;padding:20px 18px calc(22px + env(safe-area-inset-bottom));transform:translateY(105%)}.lis button{grid-template-columns:70px minmax(0,1fr) auto;gap:10px}.ptl{width:70px;height:42px}#ficha .cue{padding:16px 18px 18px}#ficha h2{font-size:24px}
 #previa{font-size:13px;min-height:44px;padding:0 11px;gap:6px}#escena[data-vista=mapa] #previa{top:64px;right:14px;min-height:40px}#escena:not([data-vista=mapa]) #previa{top:10px;left:110px}#escena.probando:not([data-vista=mapa]) .sw{display:none}#previa b{max-width:74px;overflow:hidden;text-overflow:ellipsis;display:inline-block;vertical-align:bottom}#avi{top:66px}
 #tab{display:flex;left:0;right:0;bottom:0;z-index:6;border-radius:18px 18px 0 0;border-width:1px 0 0;padding:4px 8px calc(4px + env(safe-area-inset-bottom))}#tab button{flex:1;min-height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:12.5px;font-weight:600;color:var(--s3)}#tab button svg{width:21px;height:21px}#tab button[aria-current=true]{color:var(--hi)}
}
@container e (max-width:720px) and (max-height:620px){#dPro{display:none!important}#dock .bajo{display:inline-flex;margin-left:auto}#sala h2{font-size:27px}#sala .lema{font-size:14.5px}#sala .foso{min-height:110px}.dat{gap:3px 14px;padding:7px 0}}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important;animation-duration:.01s!important;animation-delay:0s!important}}
`;var Ue=[{id:"gratis",gz:"gz-gratis",corto:"Gratis",nombre:"Entrada libre",animal:null,i:null,req:"Sin operar nada",rango:"",lema:"La primera compuerta est\xE1 abierta para todos.",ambiente:"Desde aqu\xED se ve toda la ciudad que falta por explorar."},{id:"cria",gz:"gz-tigre",corto:"Tigre",nombre:"Tibur\xF3n Tigre",animal:"cria",i:0,req:"Tu primera operaci\xF3n",rango:"Hasta $9.999 en el mes",lema:"Rayado y curioso: come casi de todo. As\xED empieza todo tibur\xF3n de la manada.",ambiente:"Aguas claras y tranquilas, cerca de la superficie."},{id:"explorador",gz:"gz-martillo",corto:"Martillo",nombre:"Tibur\xF3n Martillo",animal:"explorador",i:1,req:"$10.000 operados en el mes",rango:"$10.000 a $49.999",lema:"Su cabeza en forma de martillo le deja ver casi 360\xB0: ya detectas oportunidades.",ambiente:"Un mirador ancho, con vista a los dos lados de la ciudad."},{id:"cazador",gz:"gz-mako",corto:"Mako",nombre:"Tibur\xF3n Mako",animal:"cazador",i:2,req:"$50.000 operados en el mes",rango:"$50.000 a $149.999",lema:"El tibur\xF3n m\xE1s r\xE1pido del oc\xE9ano: pasa de 0 a 70 km/h en segundos.",ambiente:"Un pasillo largo, hecho para la velocidad."},{id:"depredador",gz:"gz-toro",corto:"Toro",nombre:"Tibur\xF3n Toro",animal:"depredador",i:3,req:"$150.000 operados en el mes",rango:"$150.000 a $299.999",lema:"Macizo y agresivo: no le teme a nada, ni al agua dulce.",ambiente:"Una fortaleza de columnas gruesas."},{id:"gran_blanco",gz:"gz-gran-blanco",corto:"Gran Blanco",nombre:"Gran Tibur\xF3n Blanco",animal:"gran_blanco",i:4,req:"$300.000 operados en el mes",rango:"$300.000 a $399.999",lema:"El depredador m\xE1s famoso del oc\xE9ano. Pocos llegan hasta aqu\xED.",ambiente:"Un ventanal alt\xEDsimo de cristal tallado."},{id:"ballena",gz:"gz-ballena",corto:"Ballena",nombre:"Tibur\xF3n Ballena",animal:"ballena",i:5,req:"$400.000 operados en el mes",rango:"$400.000 a $499.999",lema:"El pez m\xE1s grande que existe hoy: un gigante que se mueve con calma.",ambiente:"Una nave monumental, a la medida de un gigante."},{id:"alfa",gz:"gz-megalodon",corto:"Megalod\xF3n",nombre:"Megalod\xF3n",animal:"alfa",i:6,req:"$500.000 operados en el mes",rango:"$500.000 o m\xE1s",lema:"El tibur\xF3n m\xE1s grande que ha existido. La cima de la manada.",ambiente:"Lo m\xE1s profundo de la ciudad. Aqu\xED no llega casi nadie."},{id:"lab",gz:"gz-laboratorio",corto:"Laboratorio",nombre:"Laboratorio Submarino",animal:"cazador",i:null,req:"En pruebas",rango:"Fuera de la ruta de rangos",lema:"Cada herramienta se prueba aqu\xED antes de pasar a su tibur\xF3n.",ambiente:"Lo que ves nadando es un modelo que todav\xEDa se est\xE1 escaneando."}],bn=[0,1e4,5e4,15e4,3e5,4e5,5e5],px=()=>document.querySelector('.tool-section[data-category="rangos"]'),qo=(i,t)=>{let e=i.querySelector(t);return e?e.textContent.trim().replace(/\s+/g," "):""};function Oc(){let i=px(),t=[];if(!i)return t;let e=[...i.querySelectorAll(".guarida-vista .guarida-tool[data-tool]")],n=r=>r.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),s=(r,a,o,l)=>{let c=qo(r,"h3"),u=[...r.children].filter(d=>d.tagName==="P"&&!d.classList.contains("g-nota")).map(d=>d.textContent.trim().replace(/\s+/g," ")).join(" ");return/^Indicador XX/i.test(u)&&(u=""),{id:a+":"+n(c).replace(/[^a-z0-9]+/g,"-"),s:a,nombre:c,num:qo(r,".tool-card-num"),desc:u,real:o,...l}};for(let r of Ue){if(r.id==="lab")continue;let a=document.getElementById(r.gz);if(a)for(let o of a.querySelectorAll(".guarida-tool"))if(o.classList.contains("guarida-lista"))t.push(s(o,r.id,"lista",{abre:o}));else if(o.classList.contains("guarida-prueba")){let l=n(qo(o,"h3")),c=e.find(u=>n(qo(u,"h3"))===l);t.push(s(o,r.id,"pruebas",{abre:c||null}))}else t.push(s(o,r.id,"construir",{abre:null}))}for(let r of e)t.push(s(r,"lab","pruebas",{abre:r}));return t}var en=(i,t,e,n,s,r,a,o)=>({x:i,y:t,rx:e,ry:n,cx:s,cy:r,z:a,lado:o}),$o={ancho:{gratis:en(.097,.695,.075,.07,.22,.46,1.75,"ab"),cria:en(.243,.625,.065,.085,.27,.6,2.7,"ab"),explorador:en(.176,.405,.04,.24,.2,.47,2.5,"ar"),cazador:en(.346,.47,.03,.2,.36,.5,2.7,"ar"),depredador:en(.482,.42,.035,.26,.49,.5,2.7,"ar"),gran_blanco:en(.548,.665,.09,.13,.55,.66,2.6,"ab"),ballena:en(.925,.375,.1,.3,.86,.42,2,"iz"),alfa:en(.571,.24,.045,.32,.572,.36,2.3,"de"),lab:en(.81,.835,.15,.12,.8,.78,2.1,"ab")},alto:{gratis:en(.17,.835,.22,.06,.3,.74,1.5,"de"),cria:en(.33,.675,.24,.1,.33,.66,1.7,"de"),explorador:en(.905,.6,.09,.12,.8,.56,1.9,"iz"),cazador:en(.145,.5,.07,.2,.22,.48,1.9,"de"),depredador:en(.73,.455,.07,.24,.7,.46,1.9,"iz"),gran_blanco:en(.32,.375,.05,.14,.34,.38,2,"iz"),ballena:en(.61,.425,.09,.06,.64,.4,2.1,"ar"),alfa:en(.4,.245,.07,.25,.4,.32,1.7,"de"),lab:en(.84,.81,.2,.08,.74,.76,1.8,"ab")}};var Ln=32,Ui=`float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }`,Yo="float cau(vec2 p, float t){ mat2 m = mat2(.80, .60, -.60, .80); vec2 q = p; float c = 0., a = 1.; for(int i = 0; i < 3; i++){ q = m * q * 1.35 + vec2(1.7, 9.2); vec2 w = q + vec2(ns(q * .9 + t * .35), ns(q * .9 + 7.7 - t * .30)) * 1.6; float r = abs(ns(w + t * .12) - .5) * 2.; c += a * pow(1. - r, 5.); a *= .55; } return c / 1.85; }",Vh=`attribute float aleta; uniform vec4 E[${Ln+1}]; uniform vec2 V[${Ln+1}]; uniform vec3 eA, eU, eL; uniform float L, flex, t;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
void col(float s, out vec2 p, out vec2 c, out vec2 vel){ float k = clamp((s / L + .5) * ${Ln}., 0., ${Ln}. - .001), f = fract(k); int i = int(k); vec4 a = E[i], b = E[i + 1]; float h = L / ${Ln}.; float f2 = f * f, f3 = f2 * f;
  p = a.xy * (2.*f3 - 3.*f2 + 1.) + a.zw * h * (f3 - 2.*f2 + f) + b.xy * (3.*f2 - 2.*f3) + b.zw * h * (f3 - f2); c = normalize(mix(a.zw, b.zw, f)); vel = mix(V[i], V[i + 1], f); }
vec3 doblar(vec3 r, float w, out vec2 c){ float s = dot(r, eA), l = dot(r, eL), u = dot(r, eU); vec2 p, vel; col(s, p, c, vel); float sb = .5 - s / L; w *= smoothstep(.10, .24, sb);
  float ret = w * w * flex; float ll = l - vel.x * ret + sin(t * .55 + s * 3.) * .010 * w * (1. - smoothstep(.75, .9, sb)); u += sin(t * .43 + 1.) * .007 * w * (1. - smoothstep(.75, .9, sb));
  return eA * (p.x - c.y * ll) + eL * (p.y + c.x * ll) + eU * u; }
void main(){ vu = uv; vec2 c; vec3 r = position, p = doblar(r, aleta, c), n0 = normal; vs = .5 - dot(r, eA) / L;
  float na = dot(n0, eA), nl = dot(n0, eL), nu = dot(n0, eU); vec3 n = eA * (c.x * na - c.y * nl) + eL * (c.y * na + c.x * nl) + eU * nu;
  vN0 = n0; vN = normalize(mat3(modelMatrix) * n); vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; vP = r; vec4 mv = viewMatrix * W; gl_Position = projectionMatrix * mv; }`,Gh=`precision highp float; uniform sampler2D tex; uniform float t, luzT, ver, velo, brillo, cauE, marcas, gama, sat, esp, escan; uniform vec3 agua, luzC, eA; uniform vec2 niebla; uniform vec3 tono;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
${Ui}
${Yo}
float dif(vec3 n){ return .34 + .52 * smoothstep(-.55, 1., n.y) + .30 * max(0., dot(n, normalize(vec3(.35, .55, .75)))); }
void main(){ vec4 c = texture2D(tex, vu); if(c.a < .03) discard; vec3 k = c.rgb; float lum = dot(k, vec3(.3, .55, .15));
  float neon = smoothstep(.10, .30, k.g - k.r) * smoothstep(.25, .55, k.g) * marcas; float oro = smoothstep(.12, .3, k.r - k.b) * smoothstep(.35, .6, k.r) * marcas;
  k.r = mix(k.r, min(k.r, k.g * .93 + .012), .85 * marcas); k.b = mix(k.b, min(k.b, k.g * 1.42 + .03), .8 * marcas); k = pow(k, vec3(gama)); k = mix(vec3(dot(k, vec3(.3, .55, .15))), k, sat); vec3 N = normalize(vN); if((gl_FrontFacing ? 1. : -1.) * esp < 0.) N = -N;
  float re = clamp(dif(N) / dif(normalize(vN0)), .35, 1.9); vec3 col = k * tono * re * brillo;
  float up = smoothstep(-.15, .85, N.y); float ca = cau(vec2(vW.x * 3.1 + vW.z * .8, vW.z * 3.1 - vW.y * 1.2), t); col += (k * 2.4 + .02) * luzC * ca * up * cauE; col *= 1. - .10 * (1. - up);
  col += luzC * (.018 + lum * .16) * pow(1. - abs(N.z), 3.) * smoothstep(-.1, .8, N.y);
  float pulso = .62 + .38 * sin(vs * 9. - t * 1.5) ; col = mix(col, vec3(.16, .80, .82) * (.55 + .75 * pulso) * (.35 + c.g), neon * .75); col = mix(col, vec3(1., .74, .30) * (.7 + .3 * pulso), oro * .7);
  float f = 1. - exp(-max(0., cameraPosition.z - vW.z - niebla.x) * niebla.y); col = mix(col, agua, clamp(f + velo, 0., 1.)); col = mix(agua * .13 + col * .10, col, luzT); // cerrado: silueta a contraluz
  if(escan > .5){ float b = mod(t * .16, 1.5) - .25, li = exp(-abs(vs - b) * 60.), ma = smoothstep(.42, .5, abs(fract(vP.x * 34.) - .5)) + smoothstep(.42, .5, abs(fract(vP.y * 34.) - .5)); float bor = pow(1. - abs(N.z), 1.6); float pasa = smoothstep(.02, .0, vs - b) ; vec3 hol = vec3(.20, .62, .95) * (.10 + bor * .9 + ma * .16 + lum * .5) + vec3(.7, .92, 1.) * li; col = mix(hol, col * .55 + hol * .45, pasa * .0 + .22); neon = 1.; }
  float a = smoothstep(.10, .80, c.a) * ver; gl_FragColor = vec4(col * a, a); }`,Bc={cria:{f:.62,lam:1.02,amp:.092,rig:1},explorador:{f:.56,lam:1.05,amp:.092,rig:1.05},cazador:{f:.8,lam:1.35,amp:.078,rig:1.7},depredador:{f:.52,lam:1.12,amp:.088,rig:1.2},gran_blanco:{f:.46,lam:1.25,amp:.084,rig:1.5},ballena:{f:.28,lam:1.15,amp:.088,rig:1.25},alfa:{f:.33,lam:1.25,amp:.084,rig:1.45},orca:{f:.115,lam:1.75,amp:.06,rig:1.5}};function Zo(i,t,e,n,s=1,r=""){t.colorSpace=un,t.anisotropy=4;let a=n.h/n.w,o=i==="orca",l=new z(1,n.y[0],n.p[0]),c=l.length()*1;l.normalize();let u=new z(0,1,0).addScaledVector(l,-l.y).normalize(),d=new z().crossVectors(l,u).normalize();d.z<0&&d.negate();let h=Array.from({length:Ln+1},()=>new Me(0,0,1,0)),p=Array.from({length:Ln+1},()=>new bt),m={tex:{value:t},E:{value:h},V:{value:p},eA:{value:l},eU:{value:o?d:u},eL:{value:o?u:d},L:{value:c},flex:{value:.16},t:{value:0},luzT:{value:1},ver:{value:1},velo:{value:0},brillo:{value:1.34},cauE:{value:.72},marcas:{value:o?0:1},esp:{value:1},escan:{value:0},gama:{value:.92},sat:{value:.9},agua:{value:new de(.03,.13,.25)},luzC:{value:new de(.45,.82,1)},niebla:{value:new bt(2,.12)},tono:{value:new de(.92,1.04,1.16)}},y=Math.round(200*s),f=Math.round(y*a),x=new _n(1,1,y,f),M=document.createElement("canvas");M.width=y+1,M.height=f+1;let A=M.getContext("2d",{willReadFrequently:!0});A.drawImage(t.image,0,0,y+1,f+1);let b=A.getImageData(0,0,y+1,f+1).data,E=[],w=(Lt,ft)=>ft*(y+1)+Lt,g=(Lt,ft)=>b[(Math.min(f,Math.max(0,ft))*(y+1)+Math.min(y,Math.max(0,Lt)))*4+3]>4;for(let Lt=0;Lt<f;Lt++)for(let ft=0;ft<y;ft++)(g(ft,Lt)||g(ft+1,Lt)||g(ft,Lt+1)||g(ft+1,Lt+1))&&E.push(w(ft,Lt),w(ft,Lt+1),w(ft+1,Lt),w(ft,Lt+1),w(ft+1,Lt+1),w(ft+1,Lt));x.setIndex(E);let S=e.width,B=e.height,R=document.createElement("canvas");R.width=S,R.height=B;let F=R.getContext("2d",{willReadFrequently:!0});F.drawImage(e,0,0);let $=F.getImageData(0,0,S,B).data,L=(Lt,ft,zt)=>{Lt=Math.min(S-1.001,Math.max(0,Lt*S-.5)),ft=Math.min(B-1.001,Math.max(0,ft*B-.5));let qt=Lt|0,Q=ft|0,lt=Lt-qt,at=ft-Q,yt=(ut,it)=>zt((it*S+ut)*4);return(yt(qt,Q)*(1-lt)+yt(qt+1,Q)*lt)*(1-at)+(yt(qt,Q+1)*(1-lt)+yt(qt+1,Q+1)*lt)*at},H=(Lt,ft)=>L(Lt,ft,zt=>($[zt]*256+$[zt+1])/65535)*n.z,N=x.attributes.position,Y=x.attributes.normal,O=new Float32Array(N.count),G=.006,U=new z;for(let Lt=0;Lt<N.count;Lt++){let ft=Lt%(y+1)/y,zt=Math.floor(Lt/(y+1))/f,qt=G/a;N.setXYZ(Lt,ft-.5,(.5-zt)*a-n.y[1],H(ft,zt)-n.p[1]),U.set(-(H(ft+G,zt)-H(ft-G,zt))/(2*G),-(H(ft,zt-qt)-H(ft,zt+qt))/(2*G),1).normalize(),Y.setXYZ(Lt,U.x,U.y,U.z),O[Lt]=L(ft,zt,Q=>$[Q+2]/255)}if(!o){let Lt=new z,ft=lt=>.5-Lt.fromBufferAttribute(N,lt).dot(l)/c,zt=new Set(E),qt=0,Q=0;for(let lt of zt){let at=ft(lt);at>.8&&at<.87&&(qt+=Lt.dot(d),Q++)}qt/=Q||1;for(let lt of zt){let at=Math.min(1,Math.max(0,(ft(lt)-.74)/.12)),yt=at*at*(3-2*at),ut=Lt.dot(d);yt<=0||(Lt.addScaledVector(d,(qt-ut)*yt),N.setXYZ(lt,Lt.x,Lt.y,Lt.z),U.fromBufferAttribute(Y,lt).lerp(d,yt*.85).normalize(),Y.setXYZ(lt,U.x,U.y,U.z))}}x.setAttribute("aleta",new Ye(O,1));let W={value:0};r&&(m.dOcl=W);let ot=r?Vh.replace("void main(){","varying vec2 vQ; void main(){").replace(/\}$/," vQ = W.xy; }"):Vh,Z=r?Gh.replace("uniform sampler2D tex; uniform float t,",r.replace("varying vec2 vq;","")+" varying vec2 vQ; uniform float dOcl; uniform sampler2D tex; uniform float").replace("* ver; gl_FragColor","* ver * smoothstep(.10, .03, D(en(vQ, dOcl)) - dOcl); gl_FragColor"):Gh,gt=new Ne({vertexShader:ot,fragmentShader:Z,uniforms:m,transparent:!0,premultipliedAlpha:!0,side:tn}),V=new ze(x,gt);V.frustumCulled=!1;let st=Bc[i],vt=Math.random()*6,Tt=1,xt=0;function Mt(Lt,ft,zt=1,qt=0){Tt+=(zt-Tt)*Math.min(1,ft*1.6),xt+=(qt-xt)*Math.min(1,ft*1.2);let Q=st.f*6.2832*(.55+.45*Tt);vt+=Q*ft;let lt=6.2832/st.lam,at=st.amp*(.25+.75*Tt),yt=Ot=>{let P=.16+.84*Math.pow(Math.max(0,Ot),1.45*st.rig)-.55*Math.exp(-Math.pow((Ot-.26)/.2,2))*.16;return at*P*Math.sin(lt*Ot-vt)},ut=Ot=>{let P=.16+.84*Math.pow(Math.max(0,Ot),1.45*st.rig);return-at*P*Q*Math.cos(lt*Ot-vt)},it=0,It=1/Ln,$t=[];for(let Ot=Ln;Ot>=0;Ot--){let P=1-Ot*It,ce=yt(P)+xt*(P-.4)*(P-.4),Vt=yt(P+.004)+xt*(P+.004-.4)**2,he=-Math.atan((Vt-ce)/.004);Ot<Ln&&(it-=Math.cos(he)*It),$t[Ot]=[it,ce,he,ut(P)]}let kt=$t[Math.round(Ln*.6)][0]-(.6-.5);for(let Ot=0;Ot<=Ln;Ot++){let P=$t[Ot];h[Ot].set((P[0]-kt)*c,P[1]*c,Math.cos(P[2]),Math.sin(P[2])),p[Ot].set(P[3],0)}m.t.value=Lt,V.rotation.x=Math.sin(vt+.6)*.018*Tt}return{malla:V,u:m,dOcl:W,nadar:Mt,asp:a,get fase(){return vt}}}var Jo={cria:{w:1138,h:482,z:.3967,y:[-.0111,-.0071],p:[.4146,.1585]},explorador:{w:1204,h:625,z:.4695,y:[.0848,-.0158],p:[.4705,.2026]},cazador:{w:1187,h:600,z:.4122,y:[-.0659,-.015],p:[.4389,.1781]},depredador:{w:1159,h:604,z:.4604,y:[.0949,-.0278],p:[.4064,.1717]},gran_blanco:{w:1168,h:619,z:.4035,y:[.2212,-.015],p:[.3985,.1464]},ballena:{w:1154,h:465,z:.4847,y:[.0928,.022],p:[.3945,.1748]},alfa:{w:1176,h:637,z:.4744,y:[.1138,-.0128],p:[.4093,.1892]},orca:{w:1377,h:556,z:.34,y:[-.2864,.0135],p:[.2841,.1028]}};var Lr=9,Hh={transparent:!0,depthTest:!1,depthWrite:!1,blending:Fs,blendEquation:kn,blendSrc:ei,blendDst:ei,blendSrcAlpha:Os,blendDstAlpha:ei},Wh={transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1},Fi=`uniform sampler2D mapa; uniform float A, Z, tt, ds, t; uniform vec2 C, off, par; uniform vec4 marco;
float D(vec2 P){ return .12 + .88 * texture2D(mapa, clamp(vec2(P.x + .5, P.y * A + .5), .002, .998)).r; }
vec2 en(vec2 q, float d){ return (q - off - par * (d - ds)) * (1. - tt * d) / (Z * (1. - tt * ds)) + C; }
vec2 sale(vec2 P, float d){ return (P - C) * Z * (1. - tt * ds) / (1. - tt * d) + off + par * (d - ds); }
vec4 clip(vec2 q){ return vec4((q + marco.zw) / marco.xy * 2., 0., 1.); }`,mx="varying vec2 q; uniform vec4 marco; void main(){ q = position.xy * .5 * marco.xy - marco.zw; gl_Position = vec4(position.xy, 0., 1.); }",gx=`precision highp float; varying vec2 q; uniform sampler2D foto; uniform float brillo, hondo, bruma, pasos, velo; uniform vec3 tinte; ${Fi}
uniform vec4 zona[${Lr}]; uniform vec3 luz[${Lr}]; // zona: centro y radios; luz: encendido, resaltado, profundidad
${Ui}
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
  for(int i = 0; i < ${Lr}; i++){ vec2 e = (P - zona[i].xy) / zona[i].zw; float mm = 1. - smoothstep(.55, 1.45, length(e)); mm *= (1. - smoothstep(.10, .26, abs(d - luz[i].z))) * smoothstep(.135, .19, d); enc = max(enc, mm * luz[i].x); res = max(res, mm * luz[i].y); }
  vec3 fria = L * vec3(.30, .62, 1.05) + vec3(.006, .022, .05); vec3 col = mix(fria * .86, c * vec3(.90, 1.04, 1.12) * 1.28, enc); col = mix(col, c * 1.05, .42 * (1. - enc));
  col += res * (pow(L, 1.4) * vec3(.35, .85, 1.25) + vec3(.012, .05, .09)) * (.8 + .2 * sin(t * 1.6));
  float lejos = 1. - smoothstep(.12, .5, d); col = mix(col, tinte, lejos * bruma * (1. - .55 * enc));
  float ang = P.x * A / max(.22, 1.32 - uv.y); float ray = pow(ns(vec2(ang * 11. + t * .045, t * .07)), 2.) * .7 + pow(ns(vec2(ang * 27. - t * .06, t * .09 + 4.)), 2.) * .3; ray *= smoothstep(.18, .92, uv.y); // rayos que entran por la superficie
  col += ray * vec3(.09, .25, .37) * (.40 + .60 * lejos) * (1. - hondo) * (1. - sup * .6);
  vec3 abismo = vec3(.027, .082, .169); col = mix(col, abismo * vec3(.85, 1.25, 1.45), smoothstep(1.0, 1.22, uv.y) * .8); col = mix(col, abismo * .55, smoothstep(.10, -.05, uv.y));
  col *= mix(1., .62, hondo); vec2 w = q * vec2(1., 1.1); col *= 1. - .30 * smoothstep(.30, .95, length(w)); col = mix(col * brillo, tinte * 1.15, velo); gl_FragColor = vec4(col, 1.);
}`,xx=`attribute vec4 pd; attribute vec2 ld; attribute vec3 sig; attribute float s; varying float vs, vl, vd; varying vec2 P; uniform float ancho; ${Fi}
void main(){ vec2 a = sale(pd.xy, pd.z), b = sale(sig.xy, sig.z), dir = normalize(b - a + 1e-6); a += vec2(-dir.y, dir.x) * ld.x * ancho; vs = s; vl = ld.x; vd = pd.z; P = pd.xy; gl_Position = clip(a); }`,vx=`precision highp float; varying float vs, vl, vd; varying vec2 P; uniform float abierto, sel, ver; ${Fi}
void main(){ float tapa = smoothstep(.10, .02, D(P) - vd); float on = 1. - smoothstep(abierto - .02, abierto + .02, vs), prox = (1. - on) * (1. - smoothstep(abierto + 1. - .02, abierto + 1.02, vs));
  float nuc = exp(-vl * vl * 34.), halo = exp(-vl * vl * 3.6), pul = pow(max(0., sin(vs * 7. - t * 1.7)), 18.); float raya = step(.45, fract(vs * 26. - t * .4 * prox)); float tramo = 1. - smoothstep(.0, 1.0, abs(vs - sel + .5) - .45);
  vec3 c = mix(vec3(.30, .50, .70), vec3(.25, .70, .95), on); float a = on * (nuc * .75 + halo * .20 + pul * halo * .8 + tramo * halo * .28) + prox * raya * (nuc * .9 + halo * .16) + (1. - on - prox) * raya * nuc * .34;
  c += on * nuc * .45; gl_FragColor = vec4(c * a * (.22 + .78 * tapa) * ver, 1.); }`,_x=`attribute vec4 a, b; attribute vec2 d; uniform float px, vivo; varying float br; varying vec3 co; ${Fi}
void main(){ vec2 P = a.xy + 0. * b.xy; float k = fract(d.x + t * d.y); P = mix(a.xy, b.xy, k); float dd = mix(a.z, b.z, k); br = smoothstep(0., .04, k) * smoothstep(1., .96, k) * vivo; co = d.y > 0. ? vec3(1., .93, .78) : vec3(1., .52, .30); gl_Position = clip(sale(P, dd)); gl_PointSize = px * b.w * Z; }`,yx="precision highp float; varying float br; varying vec3 co; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(co * (pow(max(0., 1. - r), 3.) * .42 + smoothstep(.30, .05, r) * .7) * br, 1.); }",bx=`attribute vec4 grupo; attribute vec4 pez; varying float so, br; varying vec2 b0; uniform float vivo; ${Fi}
vec2 ruta(float g, float s, vec4 G){ float dir = G.w; vec2 c = vec2(mod(s * .013 * dir + G.x + 1.6, 2.) - 1., G.y); c.y += .020 * sin(s * .13 + g * 9.) + .010 * sin(s * .29 + g * 3.); c.x += .016 * sin(s * .19 + g * 5.); return c; }
void main(){ float g = grupo.x * 7.; float s = t - pez.z; vec2 p = ruta(g, s, grupo), p2 = ruta(g, s + .25, grupo), v = normalize(p2 - p + 1e-6); float ab = 1. + .35 * sin(t * .17 + g); vec2 o = pez.xy * vec2(.056, .013) * ab * (1. + .25 * sin(t * .23 + pez.z * 2.)); o.y += o.x * .16 * sin(t * .11 + g); p += o + .0025 * vec2(sin(t * .7 + pez.w * 40.), cos(t * .5 + pez.w * 50.));
  float d = grupo.z, e = (.0026 + .0026 * pez.w * pez.w) * mix(.8, 1.5, d); b0 = position.xy; vec2 b = position.xy * vec2(1., .30 + .08 * sin(pez.w * 90.)); float ro = .78 + .22 * sin(t * .4 + pez.w * 30.); b.x *= ro; b.y += sin(t * (5. + pez.w * 3.) + pez.w * 60. + b0.x * 2.4) * .10 * (.6 - b0.x) * .5; vec2 q = p + (v * b.x + vec2(-v.y, v.x) * b.y) * e; br = pez.w; so = (.35 + .35 * pez.w) * vivo * smoothstep(-.99, -.8, p.x) * smoothstep(.99, .8, p.x); so *= smoothstep(.03, .0, D(p) - d); gl_Position = clip(sale(q, d)); }`,Mx="precision highp float; varying float so, br; varying vec2 b0; void main(){ float x = b0.x, y = abs(b0.y); float cu = .62 * sqrt(max(0., 1. - pow(abs(x - .12) / .88, 2.))) * mix(1., .55, smoothstep(.1, -.7, x)); float co = smoothstep(-.62, -.98, x) * .55; float m = smoothstep(.16, -.16, y - max(cu, co)) * smoothstep(1., .85, abs(x)); vec3 k = mix(vec3(.030, .125, .215), vec3(.014, .070, .135), smoothstep(-.3, .4, b0.y)) * (1. + .5 * br); float a = m * so; gl_FragColor = vec4(k * a, a); }",Sx=`uniform vec4 sitio; uniform vec2 tam; varying vec2 u; varying vec2 P; ${Fi} void main(){ u = uv; float g = sitio.w; vec2 b = position.xy * tam; b = vec2(b.x * cos(g) - b.y * sin(g), b.x * sin(g) + b.y * cos(g)); P = sitio.xy + b; gl_Position = clip(sale(P, sitio.z)); }`,wx=`precision highp float; varying vec2 u; varying vec2 P; uniform sampler2D tex; uniform float ver, motor; uniform vec4 sitio; ${Fi} void main(){ vec4 c = texture2D(tex, u); float v = c.a * ver * smoothstep(.06, .0, D(P) - sitio.z); vec3 k = c.rgb * vec3(.82, .95, 1.05); float r = distance(vec2(u.x, (u.y - .5) * .34 + .5), vec2(motor, .5)); vec3 lu = vec3(.12, .45, .95) * pow(max(0., 1. - r * 5.), 3.) * (.75 + .25 * sin(t * 9.)) * ver * smoothstep(.06, .0, D(P) - sitio.z); gl_FragColor = vec4(k * v + lu * .5, v); }`,Tx=[[[[212,900],[262,868],[330,846],[430,833],[560,832],[700,840],[860,858],[1010,874],[1150,890],[1215,900]],17,2.9,.017],[[[1405,764],[1500,772],[1620,784],[1720,795]],9,2.2,.04],[[[1150,938],[1290,965],[1420,990],[1560,1016],[1700,1040],[1880,1072]],8,3.6,.034],[[[180,802],[300,806],[400,808],[520,806]],7,1.9,.03]];function Xh(i,t){let e={t:{value:0},mapa:{value:null},A:{value:1.78},Z:{value:1},tt:{value:0},ds:{value:.3},C:{value:new bt},off:{value:new bt},par:{value:new bt},marco:{value:new Me(1,1,0,0)}},n={...e,foto:{value:null},brillo:{value:1},hondo:{value:0},bruma:{value:.2},velo:{value:0},pasos:{value:t?12:20},tinte:{value:new z(.02,.11,.21)},zona:{value:Array.from({length:Lr},()=>new Me)},luz:{value:Array.from({length:Lr},()=>new z(0,0,.3))},ancho:{value:.012},abierto:{value:0},sel:{value:0},ver:{value:1}},s={value:1},r=new Ki(-1,1,1,-1,0,1),a=new Qn,o=new Qn,l=new Qn,c=N=>(N.frustumCulled=!1,N);a.add(c(new ze(new _n(2,2),new Ne({vertexShader:mx,fragmentShader:gx,uniforms:n,depthTest:!1,depthWrite:!1}))));let u=c(new ze(new Ze,new Ne({...Hh,vertexShader:xx,fragmentShader:vx,uniforms:n,side:tn})));o.add(u);let d=t?5:8,h=t?40:70,p=new ji,m=(()=>{let N=7;return()=>(N=N*16807%2147483647)/2147483647})();p.setAttribute("position",new Ee([-1,-1,0,0,-1,0,1,-1,0,-1,1,0,0,1,0,1,1,0],3)),p.setIndex([0,1,3,1,4,3,1,2,4,2,5,4]);{let N=[],Y=[],O=[.13,.055,.16,-.01,.2,.085,.03,.175];for(let G=0;G<d;G++)for(let U=0;U<h;U++){let W=m()*6.283,ot=Math.sqrt(m());N.push(G/7*1.37%2,O[G],[.16,.3,.14,.26,.2,.34,.17,.24][G],G%2?-1:1),Y.push(Math.cos(W)*ot*(1+m()*.5),Math.sin(W)*ot,m()*1.4,m())}p.setAttribute("grupo",new ti(new Float32Array(N),4)),p.setAttribute("pez",new ti(new Float32Array(Y),4))}l.add(c(new ze(p,new Ne({...Wh,vertexShader:bx,fragmentShader:Mx,uniforms:{...e,vivo:s},side:tn}))));let y=new Ze,f=c(new Zi(y,new Ne({...Hh,vertexShader:_x,fragmentShader:yx,uniforms:{...e,px:{value:1},vivo:s}})));l.add(f);let x=[{k:"nave1",w:.105,y:.075,d:.3,v:.0125,dir:1,t0:6,motor:.06,espera:34},{k:"nave2",w:.11,y:-.012,d:.33,v:.0105,dir:-1,t0:20,motor:.92,espera:41}].map(N=>{let Y={...e,tex:{value:null},sitio:{value:new Me(9,0,N.d,0)},tam:{value:new bt(N.w,N.w*.3)},ver:{value:0},motor:{value:N.motor}},O=c(new ze(new _n(1,1),new Ne({...Wh,vertexShader:Sx,fragmentShader:wx,uniforms:Y})));return O.visible=!1,l.add(O),{...N,m:O,uu:Y}}),M=null,A=new Qn,b=new Ki(-.5,.5,.5,-.5,-5,5);(async()=>{let[N,Y,O,G]=await Promise.all([i("nave1.webp"),i("nave2.webp"),i("ballena.webp"),i("vol-orca.png")]);[N,Y].forEach((U,W)=>{U.colorSpace=un,x[W].uu.tex.value=U,x[W].uu.tam.value.y=x[W].w*U.image.height/U.image.width,x[W].m.visible=!0}),M=Zo("orca",O,G.image,Jo.orca,t?.5:.8,`${Fi} varying vec2 vq;`),Object.assign(M.u,e,{cauE:{value:.16},brillo:{value:.98}}),M.u.tono.value.setRGB(.88,.98,1.04),M.u.sat.value=.82,A.add(M.malla)})().catch(()=>{});let E=11,w=()=>(E=E*16807%2147483647)/2147483647,g={},S=null,B=[],R=12;async function F(N,Y,O){g[N]||(g[N]=Promise.all([i(N==="alto"?"ciudad-movil.webp":"ciudad.webp"),i(N==="alto"?"mapa-movil.png":"mapa.png")]));let[G,U]=await g[N];for(let it of[G,U])it.colorSpace=un,it.generateMipmaps=!1,it.minFilter=nn;n.foto.value=G,e.mapa.value=U;let W=e.A.value=G.image.width/G.image.height,ot=document.createElement("canvas");ot.width=U.image.width,ot.height=U.image.height;let Z=ot.getContext("2d",{willReadFrequently:!0});Z.drawImage(U.image,0,0);let gt=Z.getImageData(0,0,ot.width,ot.height).data,V=(it,It)=>.12+.88*gt[(Math.max(0,Math.min(ot.height-1,It*ot.height|0))*ot.width+Math.max(0,Math.min(ot.width-1,it*ot.width|0)))*4]/255;S=Y,B=O.map((it,It)=>{let $t=Y[it],kt={x:$t.x-.5,y:(.5-$t.y)/W,d:V($t.x,$t.y)};return n.zona.value[It].set(kt.x,kt.y,$t.rx,$t.ry/W),n.luz.value[It].z=kt.d,kt});let st=new Ps(B.slice(0,8).map(it=>new z(it.x,it.y,it.d*.4)),!1,"centripetal"),vt=60,Tt=[],xt=[],Mt=[],Lt=[],ft=[],zt=it=>{let It=st.getPoint(Math.min(1,Math.max(0,it/(vt*7))));return[It.x,It.y-.012*Math.sin(Math.PI*(it/vt%1)),It.z/.4]};for(let it=0;it<=vt*7;it++){let It=zt(it),$t=it<vt*7?zt(it+1):zt(it).map((kt,Ot)=>2*kt-zt(it-1)[Ot]);for(let kt of[-1,1])Tt.push(...It,1),xt.push(...$t),Mt.push(kt,0),Lt.push(it/vt);if(it<vt*7){let kt=it*2;ft.push(kt,kt+1,kt+2,kt+1,kt+3,kt+2)}}let qt=u.geometry;qt.setAttribute("position",new Ee(new Float32Array(Lt.length*3),3)),qt.setAttribute("pd",new Ee(Tt,4)),qt.setAttribute("sig",new Ee(xt,3)),qt.setAttribute("ld",new Ee(Mt,2)),qt.setAttribute("s",new Ee(Lt,1)),qt.setIndex(ft);let Q=it=>N==="alto"?(it-824)/675-.5:it/1920-.5,lt=it=>(.5-it/1080)/W,at=[],yt=[],ut=[];for(let[it,It,$t,kt]of Tx){let Ot=it.map((ce,Vt)=>Vt?Math.hypot(ce[0]-it[Vt-1][0],ce[1]-it[Vt-1][1]):0),P=Ot.reduce((ce,Vt)=>ce+Vt,0);it.slice(1).forEach((ce,Vt)=>{let he=it[Vt],mt=Math.max(1,Math.round(It*Ot[Vt+1]/P));for(let me=0;me<mt;me++)for(let Wt of[1,-1])at.push(Q(he[0]),lt(he[1])+Wt*.0011,V(Q(he[0])+.5,he[1]/1080),0),yt.push(Q(ce[0]),lt(ce[1])+Wt*.0011,V(Q(ce[0])+.5,ce[1]/1080),$t),ut.push((me+w())/mt,Wt*kt*P/Ot[Vt+1]/1.6)})}y.setAttribute("position",new Ee(new Float32Array(at.length/4*3),3)),y.setAttribute("a",new Ee(at,4)),y.setAttribute("b",new Ee(yt,4)),y.setAttribute("d",new Ee(ut,2)),f.material.uniforms.px.value=1}let $=(N,Y)=>{let O=e.Z.value*(1-e.tt.value*e.ds.value)/(1-e.tt.value*Y);return[(N.x-e.C.value.x)*O+e.off.value.x+e.par.value.x*(Y-e.ds.value),(N.y-e.C.value.y)*O+e.off.value.y+e.par.value.y*(Y-e.ds.value),O]},L=N=>{let Y=B[N];if(!Y)return{x:0,y:0};let[O,G]=$(Y,Y.d),U=e.marco.value;return{x:(O+U.z)/U.x+.5,y:.5-(G+U.w)/U.y}};function H(N,Y,O){e.t.value=N;let G=e.A.value<1;s.value=Math.max(0,1-n.hondo.value*1.3)*(1-n.velo.value),f.material.uniforms.px.value=O;for(let U of x){let W=1.5/U.v/10+U.espera,ot=(N+U.t0)%W*U.v*10*(G?1.3:1),Z=-.62+ot*1;U.uu.sitio.value.set(U.dir*(Z*(G?1.4:1)),U.y/(G?.62:1)*1+Math.sin(N*.5+U.t0)*.0016+Math.sin(ot*3)*.006*U.dir,U.d,Math.sin(N*.35+U.t0)*.012+Math.cos(ot*3)*.02),U.uu.tam.value.x=U.w*(G?1.7:1),U.uu.tam.value.y=U.uu.tam.value.x*(U.uu.tex.value?U.uu.tex.value.image.height/U.uu.tex.value.image.width:.3),U.uu.ver.value=s.value*(Math.abs(U.uu.sitio.value.x)<.6?1:0)||0}if(M){let U=G?.62:.345,W=.0135*(G?1.5:1),ot=152;R+=Y;let Z=R%ot,gt=-.5-U*.62+Z*W,V=(G?.315:.165)+Math.sin(Z*.055+.6)*.016-Z*22e-5,st=.36,[vt,Tt,xt]=$({x:gt,y:V},st);M.nadar(N,Y,.72+.28*Math.sin(N*.11),.1*Math.sin(N*.07)),M.malla.position.set(vt,Tt,0),M.malla.scale.setScalar(U*xt),M.malla.rotation.z=.06+Math.cos(Z*.055+.6)*.035,M.malla.rotation.y=-.08+.06*Math.sin(N*.09),M.dOcl.value=st,M.u.ver.value=s.value,M.u.velo.value=.2,M.u.agua.value.setRGB(.035,.2,.36),M.malla.visible=gt<.5+U*.7&&s.value>.01;let Mt=e.marco.value;b.left=-Mt.x/2-Mt.z,b.right=Mt.x/2-Mt.z,b.top=Mt.y/2-Mt.w,b.bottom=-Mt.y/2-Mt.w,b.updateProjectionMatrix()}}return{u:n,usar:F,proyecta:L,anima:H,lugar:N=>S[N],salta:N=>{R=N},listo:()=>!!M,pinta(N,Y){N.render(a,r),s.value>.01&&(N.render(l,r),M&&M.malla.visible&&(N.clearDepth(),N.render(A,b))),Y&&N.render(o,r)}}}function $h(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ze;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0,d=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=qh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let p=[];for(let y=0;y<a[u].length;++y)p.push(a[u][y][h]);let m=qh(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function qh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?yn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Ye(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,p=u.count;h<p;h++)for(let m=0;m<e;m++){let y=u.getComponent(h,m);o.setComponent(h+d,m,y)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Ax=new Float64Array(1),vb=new Int32Array(Ax.buffer);var Ex=(i,t,e)=>i+(t-i)*e,Hs=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Ko=Math.PI,Yh={transparent:!0,depthWrite:!1,blending:Fs,blendEquation:kn,blendSrc:ei,blendDst:ei,blendSrcAlpha:Os,blendDstAlpha:ei},Dr=-.6,Zt=-2.7;var Jh=(i,t=0)=>(i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv"),(t||!i.attributes.normal)&&i.computeVertexNormals(),i.setAttribute("em",new Ye(new Float32Array(i.attributes.position.count).fill(t),1)),i),Qt=(i,t,e,n,s,r,a=0,o=0,l=0)=>Jh(new Ri(i,t,e).rotateZ(a).rotateY(l).translate(n,s,r),o),is=(i,t,e,n,s,r=0)=>{let a=new Is(i.map(o=>new bt(...o)));return Jh(new xr(a,{depth:t,bevelSize:.012,bevelThickness:.012,bevelSegments:1}).translate(e,n,s-t/2),r)},Jt=Dr,Rx={gratis:{P:1.55,alto:1.9,luz:"#a9dcff",b:()=>[Qt(.05,2.6,.16,0,Jt+1.3,Zt),Qt(1.55,.1,.22,0,Jt+.05,Zt),Qt(1.55,.012,.03,0,Jt+.115,Zt+.12,0,1),Qt(1.55,.06,.2,0,Jt+1.62,Zt),Qt(.018,.9,.02,.06,Jt+.9,Zt+.09,0,.8)]},cria:{P:1.45,alto:1.9,luz:"#8CCCF4",b:()=>[is([[-.05,0],[.05,0],[.03,1.35],[.34,2.3],[.22,2.3],[-.05,1.42]],.16,0,Jt,Zt),Qt(1.45,.09,.2,0,Jt+.045,Zt),Qt(1.45,.012,.03,0,Jt+.105,Zt+.11,0,1),Qt(.016,1.1,.02,0,Jt+.72,Zt+.1,0,.9),Qt(.02,1.8,.04,.72,Jt+.9,Zt)]},explorador:{P:2.3,alto:1.5,luz:"#6fc0f2",b:()=>[Qt(.13,1.9,.3,0,Jt+.95,Zt),Qt(2.3,.2,.34,0,Jt+.1,Zt),Qt(2.3,.34,.5,0,Jt+1.55,Zt+.06),Qt(2.3,.012,.03,0,Jt+1.375,Zt+.3,0,1),Qt(2.3,.012,.03,0,Jt+.21,Zt+.18,0,1),Qt(2.3,.022,.05,0,Jt+.62,Zt),Qt(2.3,.022,.05,0,Jt+1.02,Zt),Qt(.5,.05,.06,1.15,Jt+.3,Zt+.16,0,.5)]},cazador:{P:.92,alto:3,luz:"#5cb9f0",b:()=>[is([[-.045,0],[.035,0],[.62,2.9],[.57,2.9]],.22,0,Jt,Zt),Qt(.012,2,.02,.27,Jt+1.25,Zt+.13,-.2,1),Qt(.92,.07,.24,0,Jt+.035,Zt),Qt(.92,.01,.03,0,Jt+.085,Zt+.13,0,.8)]},depredador:{P:2.05,alto:1.7,luz:"#4bb1ec",b:()=>[is([[-.27,0],[.27,0],[.2,.28],[.16,1.5],[.3,1.85],[-.3,1.85],[-.16,1.5],[-.2,.28]],.5,0,Jt,Zt+.02),Qt(2.05,.36,.6,0,Jt+1.98,Zt),Qt(2.05,.24,.46,0,Jt+.12,Zt),Qt(.022,.95,.02,-.07,Jt+.92,Zt+.29,0,.9),Qt(.022,.95,.02,.07,Jt+.92,Zt+.29,0,.9),Qt(.05,1.6,.12,1.02,Jt+.9,Zt),...[.42,.72,1.02,1.32].map(i=>Qt(.045,.045,.04,.125,Jt+i,Zt+.28)),...[.42,.72,1.02,1.32].map(i=>Qt(.045,.045,.04,-.125,Jt+i,Zt+.28))]},gran_blanco:{P:2,alto:2.8,luz:"#a4dbff",b:()=>{let i=Math.hypot(1,1.45),t=Math.atan2(1.45,1);return[Qt(i,.035,.07,-.5,Jt+.8,Zt,t),Qt(i,.035,.07,.5,Jt+.8,Zt,-t),Qt(i,.035,.07,-.5,Jt+2.25,Zt,-t),Qt(i,.035,.07,.5,Jt+2.25,Zt,t),Qt(2,.04,.08,0,Jt+1.525,Zt),Qt(2,.1,.2,0,Jt+.05,Zt),Qt(2,.012,.03,0,Jt+.115,Zt+.11,0,1),Qt(2,.008,.02,0,Jt+1.525,Zt+.05,0,.7),Qt(.05,3,.1,-1,Jt+1.5,Zt)]}},ballena:{P:3.1,alto:3.2,luz:"#3f9fe0",b:()=>[is([[-.17,0],[.17,0],[.12,1.6],[.6,3.2],[.38,3.2],[-.06,1.75]],.5,0,Jt,Zt),is([[-.17,0],[.17,0],[.06,1.75],[-.38,3.2],[-.6,3.2],[-.12,1.6]],.34,1.55,Jt,Zt-.5),Qt(3.1,.13,.5,0,Jt+.065,Zt),Qt(3.1,.014,.03,0,Jt+.145,Zt+.26,0,1),Qt(.02,1.4,.02,0,Jt+.95,Zt+.27,0,.8)]},alfa:{P:1.75,alto:2.3,luz:"#36A9E8",b:()=>[is([[-.42,0],[.42,0],[.05,.98],[-.05,.98]],.5,0,Jt,Zt),is([[-.5,2.45],[.5,2.45],[.05,1.22],[-.05,1.22]],.5,.875,Jt,Zt),Qt(1.75,.08,.6,0,Jt+.04,Zt),Qt(1.75,.014,.03,0,Jt+.09,Zt+.32,0,1),Qt(1.75,.6,.6,0,Jt+2.72,Zt),Qt(.012,.55,.02,0,Jt+.45,Zt+.27,0,.8)]},lab:{P:1.2,alto:1.8,luz:"#8CCCF4",b:()=>[Qt(.03,2.4,.1,0,Jt+1.2,Zt),Qt(1.2,.16,.3,0,Jt+.08,Zt),Qt(1.2,.012,.03,0,Jt+.17,Zt+.16,0,1),Qt(.62,.36,.04,.6,Jt+.52,Zt+.16),Qt(.54,.008,.02,.6,Jt+.4,Zt+.19,0,.8),Qt(.4,.008,.02,.53,Jt+.48,Zt+.19,0,.6),Qt(.47,.008,.02,.565,Jt+.56,Zt+.19,0,.6),Qt(1.2,.05,.2,0,Jt+1.72,Zt)]}},jo="uniform vec3 agua; uniform float abre, t; uniform vec2 niebla; vec3 mar(vec3 c, vec3 W){ float f = 1. - exp(-max(0., cameraPosition.z - W.z - niebla.x) * niebla.y); vec3 a = agua * (.72 + .55 * smoothstep(-.6, 2.2, W.y)); return mix(c, a, clamp(f, 0., 1.)) * mix(.40, 1., abre); }",Cx="attribute float em; attribute float ix; uniform float P, avance, total; varying vec3 vN, vW; varying float vE, vx; void main(){ vec3 p = position; float x = mod(ix * P - avance + total * .5, total) - total * .5; p.x += x; vx = x; vN = normal; vE = em; vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }",Px=`precision highp float; varying vec3 vN, vW; varying float vE, vx; uniform vec3 luz; ${jo} ${Ui} ${Yo}
void main(){ vec3 N = normalize(vN); float pr = clamp(abre * 1.6 - abs(vx) * .10, 0., 1.); float arr = max(0., N.y), lat = abs(N.x), fr = max(0., N.z);
  float ve = ns(vW.xy * vec2(7., 2.2)) * .5 + ns(vW.xy * 23.) * .3; vec3 b = vec3(.066, .150, .235) * (.66 + .5 * ve); vec3 col = b * (.72 * fr * (.65 + .5 * smoothstep(-.6, 1.6, vW.y)) + 1.7 * arr + 1.25 * lat * (.55 + .45 * sign(N.x)));
  col += luz * lat * .15 * (.4 + .6 * smoothstep(-.6, 1.4, vW.y)); col += luz * exp(-max(0., vW.y - ${Dr.toFixed(2)}) * 5.) * .10 * fr * pr;
  float ca = cau(vec2(vW.x * 1.5 + avanceV(), vW.y * 1.5 + vW.z), t); col += luz * ca * (.12 * fr + .30 * arr) * smoothstep(-.7, .9, vW.y + .3); col = mix(col, luz * (.35 + .95 * pr), vE); gl_FragColor = vec4(mar(col, vW), 1.); }`.replace("avanceV()","avance").replace("uniform vec3 luz;","uniform vec3 luz; uniform float avance;"),Zh="varying vec3 vW; void main(){ vec4 W = modelMatrix * vec4(position, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }",Ix=`precision highp float; varying vec3 vW; uniform sampler2D foto; uniform float avance, corre, P, sombra; uniform vec4 vista; uniform vec3 luz; uniform vec2 sitio; ${jo} ${Ui} ${Yo}
void main(){ vec2 p = vec2(vW.x + avance, vW.z); vec3 V = normalize(vW - cameraPosition); float on = ns(vec2(p.x * 9., p.y * 5. + t * .1)) - .5, k = (${Zt.toFixed(2)} - vW.z) / V.z; vec3 R = vec3(V.x, -V.y, V.z); vec3 H = vW + R * k; H.x += on * .10; H.y += on * .22;
  vec2 u = vec2(H.x * vista.y + vista.x + corre, H.y * vista.w + vista.z); vec3 re = texture2D(foto, vec2(u.x, clamp(u.y, .02, .98))).rgb * vec3(.55, .95, 1.25); float fre = .16 + .84 * pow(1. - max(0., -V.y), 3.); float ban = exp(-pow((H.y - ${(Dr+.11).toFixed(2)}) * 16., 2.));
  float ju = smoothstep(.985, 1., abs(fract(p.x / P * 2.) * 2. - 1.)) + smoothstep(.988, 1., abs(fract(p.y / 1.1) * 2. - 1.)); vec3 b = vec3(.022, .055, .095) * (.75 + .5 * ns(p * 3.)) * (1. - .55 * min(1., ju));
  float ca = cau(p * 1.35, t); float so = exp(-dot((vW.xz - sitio) * vec2(1.7, 3.4), (vW.xz - sitio) * vec2(1.7, 3.4))) * sombra; vec3 col = b + re * fre * .55 + luz * ban * .55 * fre * abre; col += luz * ca * .20 * (1. - .75 * so); col *= 1. - .55 * so; gl_FragColor = vec4(mar(col, vW), 1.); }`,Lx=`precision highp float; varying vec3 vW; uniform sampler2D foto; uniform float corre, avance; uniform vec4 vista; uniform vec3 luz; ${jo} ${Ui}
void main(){ vec2 u = vec2(vW.x * vista.y + vista.x + corre, (vW.y - ${Dr.toFixed(2)}) * vista.w + vista.z); u.x += (ns(vec2(vW.x * 3., vW.y * 4. + t * .2)) - .5) * .002; vec3 c = texture2D(foto, clamp(vec2(u.x, u.y), .003, .997)).rgb; float L = dot(c, vec3(.3, .55, .15)); c = mix(vec3(L) * vec3(.5, .95, 1.35), c, .62) * vec3(.72, 1., 1.12);
  float an = (vW.x + 1.) / (4.2 - vW.y); float ray = pow(ns(vec2(an * 13. + t * .05, t * .07)), 2.) * smoothstep(-.6, 2., vW.y); c = c * 1.02 + ray * vec3(.10, .26, .38) * .75; vec3 a = agua * (.72 + .55 * smoothstep(-.6, 2.2, vW.y)); gl_FragColor = vec4(mix(c, a, .30) * mix(.62, 1., abre), 1.); }`,Dx="attribute float ix; uniform float P, avance, total; varying vec2 v; varying float vx; void main(){ v = uv; vec3 p = position; float x = mod(ix * P * 1.31 - avance * .82 + total * .5, total) - total * .5; vx = x; p.x += x; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",Nx=`precision highp float; varying vec2 v; varying float vx; uniform float t, abre; uniform vec3 luz; ${Ui} void main(){ float a = pow(max(0., sin(v.x * 3.1416)), 2.) * pow(v.y, 1.4) * (.35 + .9 * ns(vec2(v.x * 7. + vx * 3., t * .13)) * ns(vec2(v.x * 15. - t * .1, vx))); gl_FragColor = vec4(luz * a * .17 * (.25 + .75 * abre), 1.); }`,Ux="attribute float s; uniform float px, avance, t, foco; varying float a; void main(){ vec3 p = position; p.x = mod(p.x - avance * 1. + 5., 10.) - 5.; p.y += .05 * sin(t * .5 + s * 40.); p.y = mod(p.y - t * .012 * s + .7, 2.6) - .7; vec4 m = viewMatrix * vec4(p, 1.); float d = -m.z, b = abs(d - foco); gl_PointSize = px * (.010 + .006 * s + b * .0085) / d; a = (.30 + .5 * s) / (1. + b * b * 5.) * smoothstep(.3, .9, d) * smoothstep(5., 3.6, abs(p.x)); gl_Position = projectionMatrix * m; }",Fx="precision highp float; varying float a; uniform float abre; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.50, .78, .95) * smoothstep(1., .25, r) * a * mix(.35, 1., abre), 1.); }",Ox=`attribute vec4 f; uniform float t, avance, aba, esc; uniform vec3 cen; varying vec3 vN, vW; varying float vs, vb;
vec3 cam(float s){ return vec3(.52 * sin(s * .30) + .10 * sin(s * .67 + 1.), .13 * sin(s * .43 + .6) + .04 * sin(s * 1.0), .50 * cos(s * .30) - .10); }
void main(){ float s = t * .8 - f.w * 1.25; vec3 c = cam(s), d = normalize(cam(s + .06) - c + vec3(.05, 0., 0.)); d.y *= .7; d = normalize(d); vec3 l = normalize(cross(vec3(0., 1., 0.), d)), u = cross(d, l); float ap = aba * (1. + .30 * sin(t * .37)); vec3 o = f.xyz * vec3(.33, .23, .30) * ap + .012 * vec3(sin(t * 1.3 + f.w * 50.), sin(t * 1.1 + f.w * 70.), cos(t * 1.2 + f.w * 60.));
  vec3 p = position; float w = sin(p.x * 3.2 - t * (11. + f.w * 4.) + f.w * 90.) * .16 * (.55 - p.x); p.z += w; float e = esc * (.75 + .5 * fract(f.w * 17.)); vec3 W = cen + c + l * o.x + u * o.y + d * o.z + (d * p.x + u * p.y + l * p.z) * e; vec3 n = normal; vN = normalize(d * n.x + u * n.y + l * n.z); vW = W; vs = p.x; vb = p.y; gl_Position = projectionMatrix * viewMatrix * vec4(W, 1.); }`,Bx=`precision highp float; varying vec3 vN, vW; varying float vs, vb; ${jo} void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); if(dot(N, V) < 0.) N = -N; float lo = smoothstep(.12, -.10, vb); vec3 b = mix(vec3(.020, .095, .165), vec3(.24, .47, .62), lo * .75); float br = pow(max(0., dot(reflect(-V, N), normalize(vec3(.1, 1., .35)))), 9.); vec3 c = b * (.45 + .75 * max(0., N.y) + .25 * abs(N.z)) + vec3(.55, .80, .95) * br * .55; c = mix(c, vec3(.02), smoothstep(.03, .02, length(vec2(vs - .36, vb - .02)))); gl_FragColor = vec4(mar(c, vW), 1.); }`;function zx(){let i=[],n=[],s=[];for(let o=0;o<=9;o++){let l=o/9,c=.5-l*.82,u=Math.pow(Math.sin(Ko*Math.min(1,.06+l*.9)),.8)*.135;for(let d=0;d<8;d++){let h=d/8*2*Ko;n.push(c,Math.sin(h)*u,Math.cos(h)*u*.46)}}for(let o=0;o<9;o++)for(let l=0;l<8;l++){let c=o*8+l,u=o*8+(l+1)%8;s.push(c,c+8,u,u,c+8,u+8)}let r=n.length/3;n.push(-.29,0,0,-.5,.15,0,-.42,0,0,-.5,-.15,0,.1,.125,0,-.12,.1,0,-.1,.185,0),s.push(r,r+1,r+2,r,r+2,r+3,r+4,r+6,r+5);let a=new Ze;return a.setAttribute("position",new Ee(n,3)),a.setIndex(s),a.computeVertexNormals(),a}function Kh(i,t){let e=new Qn,n=new fn(33,1,.05,60),s={t:{value:0},abre:{value:1},avance:{value:0},corre:{value:0},agua:{value:new de(.028,.135,.245)},niebla:{value:new bt(2.1,.16)},luz:{value:new de("#8CCCF4")},foto:{value:null},vista:{value:new Me(.5,.085,.3,.19)},P:{value:1.5},total:{value:20}},r=Z=>(Z.frustumCulled=!1,Z),a=Z=>new ti(Float32Array.from({length:Z},(gt,V)=>V),1),o=(Z,gt)=>{let V=new ji;V.index=Z.index;for(let st in Z.attributes)V.setAttribute(st,Z.attributes[st]);return V.setAttribute("ix",a(gt)),V.instanceCount=gt,V},l=r(new ze(new _n(26,9),new Ne({uniforms:s,vertexShader:Zh,fragmentShader:Lx,depthWrite:!1})));l.position.set(0,2.6,Zt-1.2),l.renderOrder=-2,e.add(l);let c=r(new ze(new _n(26,9).rotateX(-Ko/2),new Ne({uniforms:{...s,sombra:{value:1},sitio:{value:new bt}},vertexShader:Zh,fragmentShader:Ix})));c.position.set(0,Dr,1),e.add(c);let u=new Ne({uniforms:s,vertexShader:Cx,fragmentShader:Px}),d={},h=Z=>d[Z]||(d[Z]=(()=>{let gt=Rx[Z],V=Math.min(24,Math.ceil(15/gt.P)),st=r(new ze(o($h(gt.b()),V),u));return st.visible=!1,e.add(st),{m:st,n:V,...gt}})()),p=9,m=o(new _n(.62,4.6,1,1).applyMatrix4(new Ie().makeShear(0,0,.28,0,0,0)).translate(.2,1.35,-.9),p),y=r(new ze(m,new Ne({...Yh,uniforms:s,vertexShader:Dx,fragmentShader:Nx,side:tn})));y.renderOrder=1,e.add(y);let f=t?150:320,x=new Ze,M=new Float32Array(f*3),A=new Float32Array(f);for(let Z=0;Z<f;Z++)M.set([Math.random()*10-5,Math.random()*2.6-.7,Math.random()*3.6-1.9],Z*3),A[Z]=Math.random();x.setAttribute("position",new Ye(M,3)),x.setAttribute("s",new Ye(A,1));let b=r(new Zi(x,new Ne({...Yh,uniforms:{...s,px:{value:800},foco:{value:2.4}},vertexShader:Ux,fragmentShader:Fx})));b.renderOrder=6,e.add(b);let E=t?90:170,w=o(zx(),E),g=new Float32Array(E*4);for(let Z=0;Z<E;Z++){let gt,V,st;do gt=Math.random()*2-1,V=Math.random()*2-1,st=Math.random()*2-1;while(gt*gt+V*V+st*st>1);g.set([gt,V,st,Math.random()],Z*4)}w.setAttribute("f",new ti(g,4));let S=r(new ze(w,new Ne({uniforms:{...s,aba:{value:1},esc:{value:.085},cen:{value:new z}},vertexShader:Ox,fragmentShader:Bx,side:tn})));S.visible=!1,e.add(S);let B={gratis:[.34,.08,.32,.185,"#0a3a5c"],cria:[.62,.085,.3,.19,"#093657"],explorador:[.4,-.085,.3,.185,"#083452"],cazador:[.58,.078,.34,.17,"#07304f"],depredador:[.66,-.08,.26,.18,"#072c4a"],gran_blanco:[.6,.066,.36,.15,"#08304f"],ballena:[.46,.07,.3,.155,"#062743"],alfa:[.42,-.074,.28,.165,"#05213b"],lab:[.64,.082,.22,.19,"#07304c"]},R={cria:.96,explorador:1,cazador:1.04,depredador:1.02,gran_blanco:1.1,ballena:1.22,alfa:1.26},F={},$=null,L=null,H=1,N=1,Y=null,O=null,G=null,U=1,W={x:-2.4,vx:0,y:0,esp:1,vel:1,ars:0};async function ot(Z){if(F[Z])return F[Z];let[gt,V]=await Promise.all([i(`tib-${Z}.webp`),i(`vol-${Z}.png`)]),st=Zo(Z,gt,V.image,Jo[Z],t?.62:1);return st.malla.visible=!1,st.malla.renderOrder=3,st.u.agua.value.setRGB(.028,.135,.245),st.u.niebla.value.set(2.2,.22),e.add(st.malla),F[Z]=st}return{c:s,est:W,get tib(){return L},async prepara(Z){if(h(Z.id),!s.foto.value){let gt=await i("lejos.webp");gt.colorSpace=un,s.foto.value=gt}Z.animal&&await ot(Z.animal)},async entrar(Z,gt){await this.prepara(Z);for(let V in d)d[V].m.visible=!1;$=h(Z.id),$.m.visible=!0,s.P.value=$.P,s.total.value=$.n*$.P,s.luz.value.set($.luz);{let V=B[Z.id];s.vista.value.set(...V.slice(0,4));let st=new de;st.setStyle(V[4],fi),s.agua.value.copy(st),Z.animal&&F[Z.animal].u.agua.value.copy(st)}for(let V in F)F[V].malla.visible=!1;L=Z.animal?F[Z.animal]:null,L&&(L.malla.visible=!0,L.u.escan.value=Z.id==="lab"?1:0,L.tam=R[Z.animal]||1,L.id=Z.animal),S.visible=Z.id==="gratis",W.x=-2.7,G=null,W.fuerza=1.25,W.sala=Z.id,U=gt?1:0,s.abre.value=U,L&&(L.u.luzT.value=gt?1:0)},abrir(Z){U=Z?1:0},abierto:()=>s.abre.value,tam(Z,gt,V){H=Z,N=gt,n.aspect=Z/gt,b.material.uniforms.px.value=gt*V,G=null},cuadro(Z,gt,V,st,vt){if(V&&V.w&&(Y=V),!Y||!$)return;O||(O={...Y});for(let it of["x","y","w","h"])O[it]=Math.abs(O[it]-Y[it])>400?Y[it]:Hs(O[it],Y[it],gt,5);W.ars=Hs(W.ars,st,gt,2.2);let Tt=W.ars,xt=$.alto,Mt=L?L.tam:.95,Lt=Math.tan(n.fov*Ko/360),ft=1.1*Mt/(2*Lt*n.aspect*O.w/H),zt=.8*Mt/(2*Lt*O.h/N),qt=Math.min(5.2,Math.max(1.55,ft,zt))*Ex(1,.92,Tt);G=G||qt,G=Hs(G,qt,gt,4);let Q=((O.x+O.w/2)/H*2-1)*(1-Tt),lt=(1-(O.y+O.h/2)/N*2)*(1-Tt*.5);n.position.set(vt.x*.16,-.21-vt.y*.07+Tt*.16,G),n.lookAt(vt.x*.04,.035+Tt*.05,0),n.updateProjectionMatrix(),n.projectionMatrix.elements[8]=-Q,n.projectionMatrix.elements[9]=-lt,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),s.niebla.value.x=G-.35,b.material.uniforms.foco.value=G,s.t.value=Z,s.abre.value=Hs(s.abre.value,U,gt,1.1),l.position.x=c.position.x=0;let at=L?Bc[L.id]:{f:.5},yt=L?.8+.3*Math.sin(Z*.23)*Math.sin(Z*.37+1)+.12*Math.sin(Z*.9):.7,ut=at.f*.62*Mt*(.45+.55*yt)*(1-.55*Tt);if(W.vel=Hs(W.vel,ut,gt,1.4),s.avance.value+=W.vel*gt,s.corre.value=.055*Math.sin(s.avance.value*.045),L){let it=L.malla,It=.055*Math.sin(Z*.19)+.03*Math.sin(Z*.41+2),$t=0;Tt<.5?(W.lej&&(W.lej=0,W.x=-2.6),W.x=Hs(W.x,It,gt,W.x<-.4?1.5:.8),$t=W.x,yt+=Math.max(0,-.25-W.x)*.35,it.position.set($t*Mt+(Tt*2.6)**2,.015+.03*Math.sin(Z*.31)+.012*Math.sin(Z*.77),0),it.rotation.set(it.rotation.x+.03*Math.sin(Z*.27),-.1+.07*Math.sin(Z*.21)+vt.x*.05,.022*Math.cos(Z*.31)),it.scale.set(Mt,Mt,Mt),L.u.esp.value=1,L.u.velo.value=Math.min(.9,Math.max(0,-.5-W.x)*.5)):(W.lej||(W.lej=1,W.rx=-4.4,W.dir=1),W.rx+=W.dir*gt*(.34+at.f*.22),Math.abs(W.rx)>4.6&&W.rx*W.dir>0&&(W.dir*=-1,W.rx=-4.6*W.dir),it.position.set(W.rx,.1+.1*Math.sin(Z*.17)+.3*(N>H?1:.6),-1.5),it.rotation.set(it.rotation.x,0,.03*Math.cos(Z*.17)),it.scale.set(Mt*.85*W.dir,Mt*.85,Mt*.85),L.u.esp.value=W.dir,L.u.velo.value=.52),L.nadar(Z,gt,Math.max(.25,Math.min(1.35,yt)),.12*Math.sin(Z*.21+.8)),L.u.luzT.value=s.abre.value,L.u.niebla.value.x=G-.15,c.material.uniforms.sitio.value.set(it.position.x+.05,it.position.z),c.material.uniforms.sombra.value=.85*s.abre.value}else c.material.uniforms.sombra.value=0;if(S.visible){let it=S.material.uniforms;it.cen.value.set(-.04,.02+Tt*.25,-.1-Tt*1.4),it.aba.value=1.15,it.esc.value=.082}},pinta(Z){Z.render(e,n)}}}var mn="#36A9E8",je="#8CCCF4",We="#ffffff",_e="#2fd6a0",He="#ff6f82",Xe="#F0B23D",ss="rgba(140,204,244,.16)",zc="rgba(190,214,236,.72)",Mn=i=>i-Math.floor(i),Ae=i=>Mn(Math.sin(i*127.1+11.7)*43758.5453),Nr=i=>i*i*(3-2*i),rs=Math.PI*2,Ce=i=>{let t=Math.floor(i),e=Nr(Mn(i));return Ae(t)*(1-e)+Ae(t+1)*e},ai=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ur=(i,t,e)=>i+(t-i)*e,Qo=(i,t=0)=>.5+.34*(Ce(i*.11+t)-.5)*2+.2*(Ce(i*.33+t*3+50)-.5)+.1*(Ce(i*.9+t+90)-.5);function jh(i,t,e,n){let s=Math.max(1,t/320),r={g:i,w:t,h:e,t:n,L:s,lin(a,o,l=1.6,c){i.beginPath(),a.forEach((u,d)=>d?i.lineTo(u[0]*t,u[1]*e):i.moveTo(u[0]*t,u[1]*e)),i.strokeStyle=o,i.lineWidth=l*s,i.lineJoin=i.lineCap="round",i.setLineDash(c?c.map(u=>u*s):[]),i.stroke(),i.setLineDash([])},caja(a,o,l,c,u,d=2,h){i.beginPath(),i.roundRect(a*t,o*e,Math.max(0,l*t),Math.max(0,c*e),d*s),u&&(i.fillStyle=u,i.fill()),h&&(i.strokeStyle=h,i.lineWidth=s,i.stroke())},pun(a,o,l,c,u){i.beginPath(),i.arc(a*t,o*e,Math.max(0,l*s),0,rs),c&&(i.fillStyle=c,i.fill()),u&&(i.strokeStyle=u,i.lineWidth=1.2*s,i.stroke())},txt(a,o,l,c=zc,u=10,d="left",h=600){i.font=`${h} ${u*s}px Inter,system-ui,sans-serif`,i.textAlign=d,i.textBaseline="middle",i.fillStyle=c,i.fillText(a,o*t,l*e)},area(a,o,l,c=1){let u=i.createLinearGradient(0,Math.min(...a.map(d=>d[1]))*e,0,c*e);u.addColorStop(0,o),u.addColorStop(1,l),i.beginPath(),i.moveTo(a[0][0]*t,c*e),a.forEach(d=>i.lineTo(d[0]*t,d[1]*e)),i.lineTo(a.at(-1)[0]*t,c*e),i.fillStyle=u,i.fill()},rejilla(a=6,o=4){i.strokeStyle="rgba(140,204,244,.09)",i.lineWidth=s,i.beginPath();for(let l=1;l<a;l++)i.moveTo(l/a*t,0),i.lineTo(l/a*t,e);for(let l=1;l<o;l++)i.moveTo(0,l/o*e),i.lineTo(t,l/o*e);i.stroke()},brillo(a,o,l){i.save(),i.shadowColor=a,i.shadowBlur=o*s,l(),i.restore()},velas({n:a=26,x0:o=.03,x1:l=.9,y0:c=.14,y1:u=.84,s:d=0,v:h=.55,al:p=1}={}){let m=n*h,y=Math.floor(m),f=Mn(m),x=(l-o)/a,M=b=>Ur(u,c,ai(b)),A=[];i.save(),i.globalAlpha=p;for(let b=-1;b<a;b++){let E=y+b,w=Qo(E,d),g=Qo(E+1,d),S=b===a-1,B=o+(b+1-f)*x;S&&(g=Ur(w,g,f)+.012*Math.sin(n*5)*(1-f));let R=Math.max(w,g)+Ae(E+7)*.05,F=Math.min(w,g)-Ae(E+3)*.05,$=g>=w?_e:He;if(B<o-x*.4){A.push([B,M(g)]);continue}i.fillStyle=$,i.globalAlpha=p*.8,i.fillRect((B+x*.5)*t-.5*s,M(R)*e,s,(M(F)-M(R))*e),i.globalAlpha=p;let L=M(Math.max(w,g))*e,H=M(Math.min(w,g))*e;i.fillRect((B+x*.18)*t,L,x*.64*t,Math.max(1.5*s,H-L)),A.push([B+x*.5,M(g)])}return i.restore(),A},precio(a,o=mn){r.lin([[0,a],[.9,a]],o,1,[3,4]),r.caja(.905,a-.045,.085,.09,o,2.5),r.lin([[.925,a],[.97,a]],"#04101f",2.2)}};return r}var Qh=(i,t=5)=>i.map((e,n)=>{let s=i.slice(Math.max(0,n-t+1),n+1);return[e[0],s.reduce((r,a)=>r+a[1],0)/s.length]}),td=(i,t,e,n,s,r=5)=>{let a=r/320,o=a*i.w/i.h;i.lin([[t-a*.7,e+o*.5*n],[t,e-o*.5*n],[t+a*.7,e+o*.5*n]],s,2)},ed=["BTC","ETH","SOL","XRP","BNB","DOGE","ADA","LINK","AVAX","SUI","TON","LTC"],tl={"grafico pro"(i){i.rejilla();let t=i.velas({n:30});i.lin(Qh(t,7),Xe,1.5),i.lin(Qh(t,3),mn,1.5);let e=.18+.55*Ce(i.t*.22),n=Math.round((e-.03)/.87*30),s=t[ai(n,0,30)];i.lin([[s[0],.03],[s[0],.97]],"rgba(214,226,240,.42)",1,[3,3]),i.lin([[0,s[1]],[.9,s[1]]],"rgba(214,226,240,.42)",1,[3,3]);for(let r=0;r<30;r++)i.caja(.03+r*.029,.97-Ae(r+Math.floor(i.t*.55))*.09,.018,.09,"rgba(140,204,244,.20)",.5);i.precio(t.at(-1)[1])},"lectura del mercado"(i){let t=Math.PI*(1.5+.36*Math.sin(i.t*.5)+.05*Math.sin(i.t*1.7)),e=i.g,n=.5*i.w,s=.74*i.h,r=.52*i.h;for(let a=0;a<24;a++){let o=a/23,l=Math.PI*(1+o);e.beginPath(),e.arc(n,s,r,l-.045,l+.045),e.strokeStyle=o<.4?He:o>.6?_e:je,e.globalAlpha=Math.abs(l-t)<.16?1:.32,e.lineWidth=.11*i.h,e.lineCap="butt",e.stroke()}e.globalAlpha=1,e.beginPath(),e.moveTo(n,s),e.lineTo(n+Math.cos(t)*r*.78,s+Math.sin(t)*r*.78),e.strokeStyle=We,e.lineWidth=3*i.L,e.lineCap="round",e.stroke(),i.pun(.5,.74,5,We),i.txt("BAJA",.13,.86,He,11,"center"),i.txt("SUBE",.87,.86,_e,11,"center")},"olfato del cazador"(i){i.caja(0,.04,1,.2,"rgba(255,111,130,.13)",0),i.caja(0,.76,1,.2,"rgba(47,214,160,.13)",0),i.lin([[0,.24],[1,.24]],He,1,[4,4]),i.lin([[0,.76],[1,.76]],_e,1,[4,4]),i.txt("70",.965,.19,He,9,"right"),i.txt("30",.965,.81,_e,9,"right");for(let t=0;t<24;t++){let e=.05+.87*((t*.618+.1)%1),n=.5+.85*(Ce(t*7.3+i.t*.1)-.5),s=ai(1-n,.08,.92),r=s<.24?He:s>.76?_e:je,a=t<12;i.g.globalAlpha=a?1:.55,i.pun(e,s,a?4.2:2.6,r),a&&i.txt(ed[t],e,s-.075,We,8.5,"center")}i.g.globalAlpha=1},"panel de la guarida"(i){[[.03,.06,.45,.5],[.51,.06,.22,.5],[.76,.06,.21,.5],[.03,.62,.28,.32],[.34,.62,.28,.32],[.65,.62,.32,.32]].forEach((e,n)=>{i.caja(...e,"rgba(54,169,232,.10)",4,"rgba(140,204,244,.35)")}),i.g.save(),i.g.beginPath(),i.g.rect(.03*i.w,.06*i.h,.45*i.w,.5*i.h),i.g.clip(),i.velas({n:16,x0:.045,x1:.46,y0:.14,y1:.5,s:3}),i.g.restore();for(let e=0;e<5;e++)i.caja(.53,.14+e*.08,.18*(.3+.7*Ce(e*9+i.t*.4)),.035,e%2?mn:je,1.5);i.g.beginPath(),i.g.arc(.865*i.w,.31*i.h,.15*i.h,-1.57,-1.57+rs*(.55+.2*Math.sin(i.t*.5))),i.g.strokeStyle=_e,i.g.lineWidth=5*i.L,i.g.stroke(),[[.045,5],[.355,21]].forEach(([e,n],s)=>{let r=Array.from({length:18},(a,o)=>[e+o*.0147,.88-.2*Ce(o*.4+n+i.t*.5)]);i.area(r,s?"rgba(47,214,160,.4)":"rgba(54,169,232,.45)","rgba(0,0,0,0)",.94),i.lin(r,s?_e:je,1.5)});for(let e=0;e<9;e++){let n=Ce(e*3.1+i.t*.5);i.caja(.67+e*.032,.9-n*.22,.018,n*.22,e%3?mn:_e,1)}},"bitacora del cazador"(i){for(let r=0;r<28;r++){let a=r%7,o=r/7|0,l=Ae(r+5),c=r<4+i.t*1.8%34,u=l>.42?_e:l>.16?He:ss;i.g.globalAlpha=c?.35+.6*Ae(r*3):.1,i.caja(.04+a*.068,.1+o*.21,.056,.17,u,2.5)}i.g.globalAlpha=1;let t=0,e=Array.from({length:28},(r,a)=>(t+=Ae(a+5)>.42?Ae(a)*.8:-Ae(a)*.7,[.56+a*.0148,.84-t*.085])),n=4+Math.floor(i.t*1.8%34),s=e.slice(0,ai(n,2,28));i.area(s,"rgba(47,214,160,.42)","rgba(47,214,160,0)",.92),i.lin(s,_e,2),i.brillo(_e,8,()=>i.pun(...s.at(-1),3.4,We)),i.lin([[.55,.92],[.97,.92]],ss,1)},"tus errores"(i){["Sin stop","Revancha","Demasiado","Con plan"].forEach((e,n)=>{let s=.15+n*.23,r=ai(i.t*.9%7-n*.7,0,1),a=n===3;i.g.globalAlpha=.25+.75*r,i.caja(.06,s-.085,.88,.17,"rgba(54,169,232,.09)",5,"rgba(140,204,244,.25)");let o=a?_e:Xe;a?i.lin([[.095,s],[.115,s+.035],[.15,s-.04]],o,2.2):(i.lin([[.122,s-.052],[.155,s+.045],[.089,s+.045],[.122,s-.052]],o,1.6),i.lin([[.122,s-.015],[.122,s+.012]],o,1.6)),i.txt(e,.2,s+.004,We,11.5),i.caja(.58,s-.02,.3,.04,ss,2),i.caja(.58,s-.02,.3*r*(.35+.5*Ae(n+2)),.04,o,2)}),i.g.globalAlpha=1},"alertas de precio"(i){i.rejilla();let t=Mn(i.t/6),e=Array.from({length:50},(c,u)=>{let d=u/49;return[d*.86,.74-.42*Nr(ai(d*1.12))-.1*(Ce(u*.32)-.5)]}),n=Math.max(2,Math.floor(ai(t*1.35)*50)),s=e.slice(0,n),r=.33;i.lin([[0,r],[1,r]],Xe,1.4,[5,4]),i.area(s,"rgba(54,169,232,.35)","rgba(54,169,232,0)",1),i.lin(s,je,2);let a=s.at(-1),o=a[1]<=r+.01;i.pun(...a,3.6,We);let l=o?1:.55;if(i.g.save(),i.g.translate(.9*i.w,.17*i.h),i.g.rotate(o?Math.sin(i.t*22)*.22:0),i.g.scale(i.L*l*1.1,i.L*l*1.1),i.g.beginPath(),i.g.moveTo(-9,7),i.g.quadraticCurveTo(-7,3,-7,-2),i.g.bezierCurveTo(-7,-11,7,-11,7,-2),i.g.quadraticCurveTo(7,3,9,7),i.g.closePath(),i.g.fillStyle=o?Xe:"rgba(240,178,61,.35)",i.g.fill(),i.g.beginPath(),i.g.arc(0,9,2.6,0,rs),i.g.fill(),i.g.restore(),o)for(let c=0;c<2;c++){let u=Mn(i.t*.8+c/2);i.g.globalAlpha=1-u,i.pun(...a,4+u*26,null,Xe)}i.g.globalAlpha=1},"brujula del oceano"(i){["5m","15m","1H","4H","1D","1S"].forEach((t,e)=>{let n=.12+e*.152,s=ai((Ce(e*5.3+i.t*.16)-.5)*2.4,-1,1),r=s>0?_e:He;i.txt(t,.06,n,zc,10.5),i.caja(.17,n-.03,.66,.06,ss,3);let a=Math.abs(s)*.33;i.caja(s>0?.5:.5-a,n-.03,a,.06,r,3),i.lin([[.5,n-.055],[.5,n+.055]],"rgba(255,255,255,.55)",1.2),td(i,.92,n,s>0?1:-1,r,7)})},"quien esta atrapado"(i){let t=.5+.26*Math.sin(i.t*.45),e=i.g;for(let s=0;s<13;s++){let r=.07+s*.07,a=(.08+.34*Ce(s*3+i.t*.3))*t*1.6,o=(.08+.34*Ce(s*3+40+i.t*.3))*(1-t)*1.6;i.caja(.49-a,r,a,.045,_e,2),i.caja(.51,r,o,.045,He,2)}i.lin([[.5,.03],[.5,.97]],We,1.4),e.globalAlpha=.5+.5*Math.sin(i.t*3);let n=t>.5;i.caja(n?.505:.03,.03,.465,.94,null,5,n?He:_e),e.globalAlpha=1},"fuerza de las monedas"(i){let t=ed.slice(0,7).map((n,s)=>[n,Ce(s*11.7+i.t*.13)]),e=[...t].sort((n,s)=>s[1]-n[1]);t.forEach(([n,s])=>{let r=e.reduce((l,c)=>l+1/(1+Math.exp((s-c[1])*46)),0)-.5,a=.09+r*.137,o=s>.5?_e:s>.36?je:He;i.txt(n,.045,a,We,10),i.caja(.19,a-.036,.74,.072,ss,3),i.brillo(o,6,()=>i.caja(.19,a-.036,.1+s*.6,.072,o,3))})},"barreras de coral"(i){i.rejilla();for(let[s,r]of[[.2,He],[.8,_e]])i.caja(0,s-.055,.9,.11,r===He?"rgba(255,111,130,.20)":"rgba(47,214,160,.20)",0),i.lin([[0,s],[.9,s]],r,1.6);let t=s=>.5-.245*Math.sin(s)-.035*Math.sin(s*3.1),e=Array.from({length:70},(s,r)=>[r/69*.84,t(r*.155+i.t*.8)]);i.lin(e,We,2);let n=e.at(-1);if(i.brillo(je,10,()=>i.pun(...n,4,We)),n[1]<.27||n[1]>.73){let s=Mn(i.t*1.4);i.g.globalAlpha=1-s,i.pun(...n,5+s*20,null,n[1]<.5?He:_e),i.g.globalAlpha=1}i.precio(n[1])},"liquidaciones reales"(i){i.rejilla();let t=i.velas({n:24,al:.8}),e=Math.floor(i.t*.55);t.forEach((n,s)=>{let r=e+s;if(Ae(r*3+1)<.66)return;let a=Ae(r+9)>.5,o=5+15*Ae(r+21),l=s===t.length-1?.6:1;i.g.globalAlpha=.85*l,i.pun(n[0],n[1]+(a?-.14:.14),o,a?"rgba(47,214,160,.30)":"rgba(255,111,130,.30)",a?_e:He)}),i.g.globalAlpha=1,i.precio(t.at(-1)[1])},"ballenas del mercado"(i){i.lin([[.03,.5],[.97,.5]],"rgba(255,255,255,.4)",1.2,[4,4]);for(let t=0;t<11;t++){let e=t%2,n=.08+.84*((t*.382+.08)%1),s=.5+(e?-1:1)*(.12+.24*Ae(t+4))+.012*Math.sin(i.t*.8+t),r=6+17*Ae(t*2+3);i.lin([[n,.5],[n,s]],e?"rgba(47,214,160,.4)":"rgba(255,111,130,.4)",1),i.pun(n,s,r*(1+.05*Math.sin(i.t*1.4+t)),e?"rgba(47,214,160,.24)":"rgba(255,111,130,.24)",e?_e:He),i.pun(n,s,2.2,We)}},"mapa de liquidacion"(i){nd(i,0)},"dinero cerca del precio"(i){i.lin([[.04,.5],[.96,.5]],We,1.6),["10 %","5 %","2 %"].forEach((t,e)=>{for(let n of[-1,1]){let s=.5+n*(.4-e*.13),r=.16+.52*Ce(e*8+(n+2)*5+i.t*.22),a=n<0?He:_e;i.txt((n<0?"+":"\u2212")+t,.05,s,zc,10),i.caja(.24,s-.04,.7,.08,ss,3),i.caja(.24,s-.04,r,.08,a,3)}}),i.brillo(mn,8,()=>i.pun(.965,.5,4+Math.sin(i.t*3),mn))},vmc(i){i.lin([[0,.5],[1,.5]],ss,1);let t=(s,r)=>.5-.3*Math.sin(s*.13+i.t*.7+r)*(.6+.4*Ce(s*.06+i.t*.1)),e=Array.from({length:70},(s,r)=>[r/69,t(r,0)]),n=Array.from({length:70},(s,r)=>[r/69,t(r,-.55)]);i.area(e,"rgba(54,169,232,.45)","rgba(54,169,232,.03)",.5),i.lin(n,"rgba(140,204,244,.6)",1.6),i.lin(e,mn,2.2);for(let s=1;s<70;s++)if((e[s][1]-n[s][1])*(e[s-1][1]-n[s-1][1])<0){let r=e[s][1]>.5?_e:He;i.brillo(r,10,()=>i.pun(...e[s],4.4,r))}},"movimientos de ballenas"(i){let t=i.t*.45,e=Math.floor(t),n=Nr(ai(Mn(t)*3));for(let s=0;s<6;s++){let r=e-s,a=.04+(s+n-1)*.19+.09,o=Math.floor(Ae(r+2)*3),l=[_e,mn,He][o];i.g.globalAlpha=s?1-s*.14:n,i.caja(.04,a-.072,.92,.145,"rgba(54,169,232,.08)",5,"rgba(140,204,244,.22)"),i.pun(.1,a,6+6*Ae(r),l),i.txt(["Abre","Aumenta","Cierra"][o],.18,a,We,11),i.caja(.52,a-.018,.36*(.3+.7*Ae(r+5)),.036,l,2)}i.g.globalAlpha=1},"ojo del depredador"(i){let t=i.g,e=.5*i.w,n=.5*i.h,s=.3+.05*Math.sin(i.t*.6),r=Math.pow(Math.max(0,Math.sin(i.t*.55)),60),a=i.h*s*(1-r*.92),o=Math.sin(i.t*.37)*.06*i.w;t.save(),t.beginPath(),t.moveTo(.1*i.w,n),t.quadraticCurveTo(e,n-a*2,.9*i.w,n),t.quadraticCurveTo(e,n+a*2,.1*i.w,n),t.closePath(),t.strokeStyle=je,t.lineWidth=2*i.L,t.stroke(),t.clip();let l=.29*i.h,c=t.createRadialGradient(e+o,n,0,e+o,n,l);c.addColorStop(0,"#04101f"),c.addColorStop(.32,"#04101f"),c.addColorStop(.36,Xe),c.addColorStop(.62,mn),c.addColorStop(1,"rgba(7,21,43,.6)"),t.fillStyle=c,t.beginPath(),t.arc(e+o,n,l,0,rs),t.fill();for(let d=0;d<40;d++){let h=d/40*rs;t.beginPath(),t.moveTo(e+o+Math.cos(h)*l*.38,n+Math.sin(h)*l*.38),t.lineTo(e+o+Math.cos(h)*l*(.75+.2*Ae(d)),n+Math.sin(h)*l*(.75+.2*Ae(d))),t.strokeStyle="rgba(255,255,255,.18)",t.lineWidth=i.L,t.stroke()}t.fillStyle="#02060f",t.beginPath(),t.ellipse(e+o,n,l*.1,l*.34,0,0,rs),t.fill(),t.restore();let u=Mn(i.t*.16);i.lin([[.04,u],[.96,u]],"rgba(54,169,232,.6)",1.2)},matrix(i){for(let n=0;n<22;n++){let s=.5+Ae(n)*.9,r=Mn(i.t*s*.22+Ae(n+40))*17;for(let a=0;a<11;a++){let o=r-a;if(o<0||o>6){i.g.globalAlpha=.13,i.caja(.03+n*.0427,.05+a*.083,.026,.052,je,1);continue}i.g.globalAlpha=1-o/6.5,i.caja(.03+n*.0427,.05+a*.083,.026,.052,o<1?We:Ae(n*9+a)>.5?mn:_e,1)}}i.g.globalAlpha=1},"mejores traders"(i){for(let t=0;t<4;t++){let e=.14+t*.235;i.caja(.04,e-.095,.92,.19,t?"rgba(54,169,232,.07)":"rgba(240,178,61,.12)",5,t?"rgba(140,204,244,.22)":Xe),i.txt(String(t+1),.095,e,t?je:Xe,13,"center",700),i.pun(.18,e-.022,4.5,t?je:Xe),i.g.beginPath(),i.g.arc(.18*i.w,(e+.062)*i.h,7.5*i.L,Math.PI,0),i.g.fillStyle=t?je:Xe,i.g.fill();let n=Array.from({length:26},(s,r)=>[.27+r*.024,e+.055-.0036*r*(1.1-t*.12)-.045*(Ce(r*.5+t*9+i.t*.5)-.5)]);i.lin(n,_e,1.8),i.pun(...n.at(-1),2.6,We)}},"la vela por dentro"(i){i.lin([[.5,.03],[.5,.97]],_e,1.6),i.caja(.4,.1,.2,.8,"rgba(47,214,160,.12)",4,_e);for(let t=0;t<9;t++){let e=.125+t*.085,n=Ce(t*2.7+i.t*.5),s=Ce(t*2.7+60+i.t*.5),r=Math.abs(t-4-Math.sin(i.t*.3)*2)<.6;i.caja(.385-n*.33,e,n*.33,.06,r?We:He,2),i.caja(.615,e,s*.33,.06,r?We:_e,2),i.lin([[.41,e+.03],[.59,e+.03]],"rgba(255,255,255,.2)",1)}},"mordida final"(i){i.velas({n:22,x0:.06,x1:.94,y0:.34,y1:.68,s:8,al:.75});let t=.5+.5*Math.sin(i.t*.9),e=Ur(.22,.36,Nr(t)),n=9;for(let s of[0,1]){let r=i.g;r.beginPath(),r.moveTo(0,s?i.h:0);for(let o=0;o<n;o++){let l=o/n,c=(o+1)/n,u=e*(1-.22*Math.abs(o-4)/4);r.lineTo(l*i.w,(s?1-u*.32:u*.32)*i.h),r.lineTo((l+c)/2*i.w,(s?1-u:u)*i.h),r.lineTo(c*i.w,(s?1-u*.32:u*.32)*i.h)}r.lineTo(i.w,s?i.h:0),r.closePath();let a=r.createLinearGradient(0,s?i.h:0,0,s?i.h*(1-e):i.h*e);a.addColorStop(0,"rgba(54,169,232,.30)"),a.addColorStop(1,"rgba(214,236,255,.92)"),r.fillStyle=a,r.fill()}},"lectura completa"(i){for(let e=0;e<6;e++){let n=.11+e*.155,s=Mn(i.t*.28+e*.16);i.caja(.04,n-.045,.25,.09,"rgba(54,169,232,.14)",4,"rgba(140,204,244,.35)"),i.caja(.055,n-.012,.06+.14*Ae(e),.024,e%2?je:mn,1.5);let r=a=>[Ur(.29,.62,a),Ur(n,.5,Nr(a))];i.lin(Array.from({length:16},(a,o)=>r(o/15)),"rgba(140,204,244,.32)",1.2),i.brillo(je,6,()=>i.pun(...r(s),2.8,We))}let t=.5+.5*Math.sin(i.t*1.6);i.brillo(_e,10+12*t,()=>i.caja(.63,.3,.32,.4,"rgba(47,214,160,.20)",8,_e)),td(i,.79,.5,1,_e,20)},"alertas de ballenas"(i){let t=i.g,e=.5*i.w,n=.92*i.h;for(let a=1;a<5;a++)t.beginPath(),t.arc(e,n,a*.21*i.h,Math.PI,0),t.strokeStyle="rgba(140,204,244,.22)",t.lineWidth=i.L,t.stroke();let s=Math.PI*(1+Mn(i.t*.16));t.beginPath(),t.moveTo(e,n),t.arc(e,n,.84*i.h,s-.5,s),t.closePath();let r=t.createRadialGradient(e,n,0,e,n,.84*i.h);r.addColorStop(0,"rgba(54,169,232,.55)"),r.addColorStop(1,"rgba(54,169,232,.05)"),t.fillStyle=r,t.fill();for(let a=0;a<5;a++){let o=Math.PI*(1.12+.76*Ae(a+3)),l=(.32+.48*Ae(a+8))*i.h,c=Mn((s-o)/Math.PI+1),u=Math.exp(-c*4),d=(e+Math.cos(o)*l)/i.w,h=(n+Math.sin(o)*l)/i.h;t.globalAlpha=.12+.88*u,i.pun(d,h,4+5*Ae(a),a===2?Xe:je),a===2&&i.pun(d,h,10+(1-u)*16,null,Xe)}t.globalAlpha=1},"zonas de carnada"(i){i.rejilla();for(let e=0;e<6;e++){let n=e%2,s=n?.1+(e>>1)*.12:.9-(e>>1)*.12,r=.1+Ae(e)*.34,a=.35+.4*Ce(e*4+i.t*.4);i.g.globalAlpha=a,i.caja(r,s-.04,.9-r,.08,n?He:_e,3)}i.g.globalAlpha=1;let t=i.velas({n:24,y0:.36,y1:.66,s:14});i.precio(t.at(-1)[1])},"marea de liquidaciones"(i){nd(i,30,!0)},"corrientes cruzadas"(i){for(let t=0;t<9;t++){let e=Array.from({length:44},(n,s)=>[s/43,.1+t*.1+.09*Math.sin(s*.16+t*.5+i.t*.5)+.03*Math.sin(s*.37-i.t*.7)]);if(i.lin(e,t%3?"rgba(54,169,232,.55)":"rgba(47,214,160,.6)",1.6),t%3===1){let n=e[Math.floor(10+24*Ae(t))],s=i.g,r=(5+Math.sin(i.t*2+t))*i.L;s.save(),s.translate(n[0]*i.w,n[1]*i.h),s.rotate(Math.PI/4),s.fillStyle=Xe,s.shadowColor=Xe,s.shadowBlur=10*i.L,s.fillRect(-r/2,-r/2,r,r),s.restore()}}},"ecosonda de liquidez"(i){let e=Math.floor(i.t*14);for(let n=0;n<90;n++){let s=e+n,r=n/90,a=.62+.16*(Ce(s*.05)-.5)*2+.04*Ce(s*.3);i.g.globalAlpha=.85,i.caja(r,a,.012,1-a,"rgba(54,169,232,.55)",0),i.caja(r,a,.012,.018,je,0);for(let o=0;o<3;o++){let l=Ce(s*.13+o*40);l>.6&&(i.g.globalAlpha=(l-.6)*2.4,i.caja(r,.12+o*.15+.05*Ce(s*.1+o),.012,.06,o===1?Xe:_e,0))}}i.g.globalAlpha=1,i.lin([[.99,0],[.99,1]],We,1.5)},"laboratorio submarino"(i){for(let t=0;t<4;t++){let e=.04+t%2*.3,n=.06+(t>>1)*.46;i.g.save(),i.g.beginPath(),i.g.roundRect(e*i.w,n*i.h,.27*i.w,.42*i.h,4*i.L),i.g.clip();for(let s=0;s<7;s++)i.g.globalAlpha=.15+.6*Ce(s*3+t*20+i.t*.4),i.caja(e,n+s*.06,.27,.05,[mn,_e,Xe,je][t],0);i.g.restore(),i.caja(e,n,.27,.42,null,4,"rgba(140,204,244,.35)")}i.g.globalAlpha=1;for(let t=0;t<4;t++){let e=.3+.6*Ce(t*13+i.t*.2);i.caja(.69+t*.07,.94-e*.84,.045,e*.84,[mn,_e,Xe,je][t],3)}}};function nd(i,t,e){let r=i.t*1.3,a=Math.floor(r),o=e?.74:.9;for(let c=0;c<17;c++)for(let u=0;u<40;u++){let d=Math.pow(Ce((a+u)*.06+c*7.7+t),3)*(Math.abs(c-8)>2?1:.25);if(d<.05)continue;i.g.globalAlpha=ai(d*1.5),i.g.fillStyle=d>.52?Xe:d>.28?_e:mn;let h=Math.round((u-Mn(r)+1)/40*o*i.w),p=Math.round((u-Mn(r)+2)/40*o*i.w);i.g.fillRect(h,Math.round(c/17*i.h),p-h,Math.round(i.h/17)-1)}if(i.g.globalAlpha=1,e)for(let c=0;c<17;c++){let u=.03+.2*Ce(c*2.3+t+i.t*.2);i.caja(.76,c/17+.008,u,.04,Math.abs(c-8)>5?Xe:mn,1)}let l=Array.from({length:50},(c,u)=>[u/49*o,.5-.28*(Qo(u*.5+r*.5,t+5)-.5)]);i.lin(l,We,2),i.pun(...l.at(-1),3.6,We)}tl["comparacion de mapas"]=tl["laboratorio submarino"];var kx=i=>{i.rejilla();let t=Array.from({length:60},(e,n)=>[n/59,.55-.5*(Qo(n*.4+i.t,4)-.5)]);i.area(t,"rgba(54,169,232,.42)","rgba(54,169,232,0)",1),i.lin(t,je,2)},Vx=i=>i.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9 ]/g,"").trim(),gi=null;function id(i,t,e,n){let s=i.getContext("2d"),r=i.width,a=i.height,o=tl[Vx(t)]||kx;if(s.setTransform(1,0,0,1,0,0),s.globalAlpha=1,s.clearRect(0,0,r,a),!n){o(jh(s,r,a,e));return}gi=gi||document.createElement("canvas"),(gi.width!==r||gi.height!==a)&&(gi.width=r,gi.height=a);let l=gi.getContext("2d");l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,r,a),o(jh(l,r,a,3+e*.25)),l.globalCompositeOperation="source-in",l.fillStyle="#7fb9e6",l.fillRect(0,0,r,a);let c=r/320,u=Math.min(1.15,e*.11%1.55),d=u*r;s.strokeStyle="rgba(140,204,244,.13)",s.lineWidth=c,s.beginPath();for(let h=1;h<16;h++)s.moveTo(h/16*r,0),s.lineTo(h/16*r,a);for(let h=1;h<10;h++)s.moveTo(0,h/10*a),s.lineTo(r,h/10*a);s.stroke(),s.globalAlpha=.13,s.drawImage(gi,0,0),s.save(),s.beginPath(),s.rect(0,0,d,a),s.clip(),s.globalAlpha=.55,s.drawImage(gi,0,0),s.restore(),u<1.02&&(s.globalAlpha=1,s.strokeStyle=Xe,s.lineWidth=1.5*c,s.beginPath(),s.moveTo(d,0),s.lineTo(d,a),s.stroke(),s.fillStyle=Xe,s.beginPath(),s.arc(d,(.5+.35*Math.sin(e*1.9))*a,3*c,0,rs),s.fill()),s.globalAlpha=1}var wb=Object.keys(tl);var Gx="/assets/img/guarida3d/",Hx="?v=1",as=matchMedia("(prefers-reduced-motion:reduce)").matches,Wx={mapa:'<path d="M3 17c4 0 4-10 9-10s5 6 9 6"/><circle cx="3" cy="17" r="1.5"/><circle cx="21" cy="13" r="1.5"/>',sala:'<path d="M2 13c4-5 9-6 14-3l5-4-1 6 1 5-5-3c-5 3-10 2-14-1z"/><path d="M10 8l2-4 2 5"/>',herr:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 2 2 4-4"/>',registro:'<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>',atras:'<path d="M15 5l-7 7 7 7"/>',sig:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',candado:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',abierto:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/>',obra:'<path d="M4 9h16v5H4zM7 14v6M17 14v6M8 9l3 5M13 9l3 5"/>',prueba:'<path d="M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 3h8M7.5 15h9"/>',subir:'<path d="M4 17l6-6 4 4 6-8M15 7h5v5"/>',ojo:'<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.500"/>'},Ve=i=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${Wx[i]}</svg>`,Wn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Oi=i=>"$"+Math.round(i).toString().replace(/\B(?=(\d{3})+$)/g,"."),kc={lee(i){try{return JSON.parse(localStorage.getItem(i))||{}}catch{return{}}},pon(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}},el=Ue.filter(i=>i.i!=null),sn=i=>Ue.findIndex(t=>t.id===i),sd="/assets/img/rangos/";async function Xx(i,t){let e=i.attachShadow({mode:"open"});e.innerHTML=`<style>${kh}</style><main id="escena" data-vista="mapa" class="carga"><canvas id="lz" aria-hidden="true"></canvas><div id="agua" class="ab"></div><div id="velo"></div><div id="ui"></div><div id="cargando" role="status"><b>Bajando a La Guarida</b><i></i></div></main>`;let n=I=>e.querySelector(I),s=I=>[...e.querySelectorAll(I)],r=n("#escena"),a=n("#ui"),o=Oc(),l={rankIdx:-1,volumen:0,cima:!1,cargado:!1},c=null,u=kc.lee("skc-guarida3d-visitas"),d="mapa",h="cria",p=!1,m=!1,y=!1,f={x:0,y:0,w:1,h:1},x=0,M=0,A=I=>o.filter(et=>et.s===I),b=()=>c||l,E=I=>I.id==="gratis"||I.id==="lab"||I.i!=null&&b().rankIdx>=I.i,w=()=>[...el].reverse().find(E)||null,g=()=>el.find(I=>!E(I))||null,S=I=>I.real!=="lista"?I.real:E(Ue[sn(I.s)])?u[I.id]?"visitada":"disponible":"bloqueado",B={disponible:["Disponible","abierto"],visitada:["Disponible","ok"],bloqueado:["Bloqueada","candado"],construir:["En construcci\xF3n","obra"],pruebas:["En pruebas","prueba"]},R=I=>`<span class="es ${I}">${Ve(B[I][1])}${B[I][0]}</span>`,F=I=>I.i===0?"Se abre con tu primera operaci\xF3n del mes.":b().volumen>0&&b().volumen<bn[I.i]?`Te faltan ${Oi(bn[I.i]-b().volumen)} operados este mes.`:`Se abre con ${Oi(bn[I.i])} operados en el mes.`,$=I=>I.id==="lab"?["lab","En pruebas"]:E(I)?w()===I?["on yo","Est\xE1s aqu\xED"]:["on","Abierto"]:g()===I?["prox","Pr\xF3ximo destino"]:["","Cerrado"],L=I=>I.map(et=>et.nombre).join(", ").replace(/, ([^,]*)$/," y $1"),H=I=>I===1?"1 herramienta":I+" herramientas",N=[["mapa","Mapa"],["sala","Tibur\xF3n"],["herr","Herramientas"],["registro","Registro"]],Y=()=>N.map(([I,et])=>`<button type="button" data-ir="${I}">${Ve(I)}<span>${et}</span></button>`).join("");a.innerHTML=`<header id="cab"><button type="button" class="bt sal solo-m" data-fuera aria-label="Salir de La Guarida">${Ve("atras")}</button><div class="tit"><h1>La Guarida</h1><p>Cada tibur\xF3n abre nuevas herramientas.</p></div><button type="button" class="bt vol" data-ir="mapa">${Ve("atras")}Mapa</button>
<nav id="nav" class="cristal" aria-label="Vistas">${Y()}</nav><div class="sw cristal" role="group" aria-label="Versi\xF3n de La Guarida"><button type="button" data-simple>Simple</button><button type="button" aria-pressed="true">3D</button></div></header>
<div id="mapa">${Ue.map(I=>`<button type="button" class="est" data-est="${I.id}"><i class="nu"></i><span class="ro"><b>${I.corto}</b><span></span></span></button>`).join("")}</div>
<div id="dock"><section class="cristal" id="dSel"></section><section class="cristal" id="dPro"></section></div>
<section id="sala"><div class="txt"></div><div class="foso"></div></section><section id="ars"></section>
<div id="prof" class="cristal"></div><nav id="tab" class="cristal" aria-label="Vistas">${Y()}</nav><button type="button" id="previa" class="cristal" data-salir></button>
<div id="sombra"></div><aside id="ficha" class="panel" role="dialog" aria-modal="true" aria-label="Detalle de la herramienta"></aside><aside id="reg" class="panel cristal" role="dialog" aria-modal="true" aria-label="Registro"></aside><aside id="con" class="panel cristal" role="dialog" aria-modal="true" aria-label="Tu progreso"></aside>
<div id="anu" aria-live="polite"></div><div id="avi" class="cristal" role="status"></div>`;let O=Ue.map(I=>n(`[data-est=${I.id}]`));function G(){Ue.forEach((ve,Ge)=>{let[xn,vn]=$(ve),_=$o[m?"alto":"ancho"][ve.id].lado;O[Ge].className=`est ${_} ${xn}`,O[Ge].setAttribute("aria-pressed",ve.id===h),O[Ge].querySelector(".ro span").textContent=vn}),U();let I=Ue[sn(h)],et=A(h),rt=w(),Ut=g();n("#dSel").innerHTML=`<div class="fil"><h2>${I.nombre}</h2><button type="button" class="bt bajo" data-con>Progreso</button><button type="button" class="bt p" data-entrar>Entrar${Ve("sig")}</button></div><p>${E(I)?I.ambiente:F(I)}</p><p class="op">${et.length?Wn(h==="lab"?H(et.length)+" en pruebas.":L(et)+"."):""}</p>`;let ie=Ut&&rt?bn[rt.i]:0,Dt=Ut?bn[Ut.i]:0,ue=Ut?Dt>ie?(b().volumen-ie)/(Dt-ie)*100:0:100,fe=Ut?Dt?`<span class="num" id="nVol">${Oi(b().volumen)}</span> de ${Oi(Dt)} para ${Ut.corto}`:"Haz tu primera operaci\xF3n":b().cima?"Tienes toda la ciudad abierta":`<span class="num">${Oi(b().volumen)}</span> operados este mes`;n("#dPro").innerHTML=`<div class="fil"><div class="rgo">${rt?`<img src="${sd}${rt.animal}.webp" alt="">`:""}<div><small>${c?"Viendo como":"Tu rango"}</small><b>${!l.cargado&&!c?"Cargando\u2026":rt?rt.nombre:"Sin tibur\xF3n todav\xEDa"}</b></div></div>${c&&Ut?`<button type="button" class="bt" data-subir>${Ve("subir")}<span class="solo-e">Ver c\xF3mo se abre ${Ut.corto}</span><span class="solo-m">Abrir ${Ut.corto}</span></button>`:`<button type="button" class="bt" data-con>Ver progreso${Ve("sig")}</button>`}</div>
  <div class="bar"><i style="width:${Math.max(1.5,Math.min(100,ue))}%"></i></div><div class="fil fr"><span>${fe}</span>${c&&Ut?`<button type="button" class="tx" data-con>Progreso${Ve("sig")}</button>`:""}</div>`,n("#prof").innerHTML=`<button type="button" class="bt" data-paso="-1" aria-label="Sector anterior" ${sn(h)?"":"disabled"}>${Ve("atras")}</button><ol>${Ue.map(ve=>`<li class="${$(ve)[0]}" aria-current="${ve.id===h}"><button type="button" data-sec="${ve.id}" title="${ve.corto}" aria-label="${ve.corto}"></button></li>`).join("")}</ol><button type="button" class="bt" data-paso="1" aria-label="Sector siguiente" ${sn(h)<8?"":"disabled"}>${Ve("sig")}</button>`;let se=n("#previa");se.classList.toggle("ab",!!c),r.classList.toggle("probando",!!c),se.innerHTML=c?`${Ve("ojo")}<span><span class="solo-e">Vista de prueba: </span><b>${rt?rt.corto:"sin tibur\xF3n"}</b></span>${Ve("x")}`:"",W(),V()}let U=()=>s("[data-ir]").forEach(I=>I.setAttribute("aria-current",I.dataset.ir===(n("#reg").classList.contains("ab")?"registro":d)));function W(){let I=Ue[sn(h)],et=A(h),rt=E(I),Ut=g(),ie=et.filter(Dt=>Dt.real!=="construir").length;n("#sala .txt").innerHTML=`<span class="es ${I.id==="lab"?"pruebas":rt?"disponible":"bloqueado"}">${Ve(I.id==="lab"?"prueba":rt?"abierto":"candado")}${I.id==="lab"?"Zona de pruebas":rt?"Abierto":"Cerrado"}</span><h2>${I.nombre}</h2><p class="lema">${I.lema}</p><p class="amb">${I.ambiente}</p>
  <dl class="dat"><dt>${I.i==null?"Acceso":"Se abre con"}</dt><dd>${I.req}</dd>${I.rango&&I.id!=="lab"?`<dt>Volumen del mes</dt><dd>${I.rango}</dd>`:""}<dt>Herramientas</dt><dd>${et.length}${I.id!=="lab"&&ie<et.length?` (${et.length-ie} en construcci\xF3n)`:""}</dd>${!rt&&I.i?`<dt>Te falta</dt><dd>${Oi(bn[I.i]-b().volumen)}</dd>`:""}</dl>
  <div class="acc"><button type="button" class="bt p" data-ir="herr"><span class="solo-e">Ver sus herramientas</span><span class="solo-m">${c&&I===Ut?"Herramientas":"Ver sus herramientas"}</span>${Ve("sig")}</button>${c&&I===Ut?`<button type="button" class="bt" data-subir>${Ve("subir")}Ver c\xF3mo se abre</button>`:""}</div>`}let ot=[],Z="",gt=(I,et)=>et==="pruebas"&&!I.abre?`<button type="button" class="bt" data-lab><span class="solo-e">Ver en el Laboratorio</span><span class="solo-m">Probar</span>${Ve("sig")}</button>`:I.abre&&(et==="disponible"||et==="visitada"||et==="pruebas")?`<button type="button" class="bt ${et==="pruebas"?"":"p"}" data-abrir="${I.id}">Abrir${Ve("sig")}</button>`:"";function V(){let I=Ue[sn(h)],et=A(h),rt=et.length,Ut=h+et.map(ue=>S(ue)).join()+b().volumen+m;if(Ut===Z)return;Z=Ut;let ie=rt>5?5:rt,Dt=n("#ars");Dt.className=rt>5?"muchas":"n"+rt,Dt.innerHTML=`<header><h2>${I.id==="gratis"?"Herramientas gratis":I.id==="lab"?"En pruebas":I.nombre}</h2><p>${I.id==="lab"?"Todo lo de aqu\xED se est\xE1 probando antes de pasar a su tibur\xF3n.":E(I)?et.every(ue=>ue.real==="construir")?"Todav\xEDa se est\xE1n construyendo.":I.id==="gratis"?"Para todos, sin operar nada.":"Lo que abre este tibur\xF3n.":F(I)}</p></header><ul style="--n:${ie}">${et.map((ue,fe)=>{let se=S(ue),ve=fe%ie-(ie-1)/2;return`<li class="pan ${se}" data-h="${ue.id}" style="--g:${(-ve*(ie>3?7:9)).toFixed(1)}deg;--z:${(ve*ve*(ie>3?9:14)).toFixed(0)}px;--d:${fe*90}ms"><div class="vid"><canvas data-pan="${Wn(ue.nombre)}" data-e="${se}"></canvas>${se==="bloqueado"?`<span class="ca">${Ve("candado")}</span>`:""}${R(se)}</div><div class="inf"><h3>${ue.num&&ue.num!=="\u2605"&&I.id!=="lab"?`<small>${ue.num}</small>`:""}${Wn(ue.nombre)}</h3><p>${Wn(ue.desc)}</p><div class="pie">${gt(ue,se)}<button type="button" class="tx" data-ver="${ue.id}">${se==="bloqueado"?"Qu\xE9 falta":se==="construir"?"Ver el plano":"Detalles"}</button></div></div></li>`}).join("")}</ul>`,ot=s("#ars canvas"),st&&(st.disconnect(),ot.forEach(ue=>st.observe(ue)))}let st="IntersectionObserver"in window?new IntersectionObserver(I=>I.forEach(et=>{et.target._v=et.isIntersecting}),{root:null}):null,vt=(I,et)=>{let rt=I.clientWidth,Ut=Math.min(devicePixelRatio||1,2);if(!rt)return;let ie=Math.max(Ut,300/rt),Dt=Math.round(rt*ie),ue=Math.round(I.clientHeight*ie);(I.width!==Dt||I.height!==ue)&&(I.width=Dt,I.height=ue),id(I,I.dataset.pan,I.dataset.e==="bloqueado"?7.3:et,I.dataset.e==="construir")},Tt=null,xt=0,Mt=()=>{s(".panel,#sombra").forEach(I=>I.classList.remove("ab")),s(".zoom").forEach(I=>I.classList.remove("zoom")),U(),Tt&&Tt.isConnected&&Tt.focus({preventScroll:!0}),Tt=null},Lt=I=>{Tt||(Tt=e.activeElement),s(".panel").forEach(rt=>rt.classList.toggle("ab",rt.id===I)),n("#sombra").classList.add("ab");let et=n("#"+I);et.scrollTop=0,et.querySelector(".x").focus({preventScroll:!0})},ft=`<button type="button" class="bt x" data-cerrar aria-label="Cerrar">${Ve("x")}</button>`;function zt(I){let et=o.find(ve=>ve.id===I);if(!et)return;let rt=Ue[sn(et.s)],Ut=S(et),ie=E(rt),Dt=n("#ficha"),ue={bloqueado:`<b>${F(rt)}</b> Al llegar a ${rt.corto}, esta pantalla se enciende sola.`,construir:`<b>Todav\xEDa no existe.</b> Lo que ves es el plano de la idea${ie?"":`. Al estar lista, se abrir\xE1 con ${rt.corto}`}.`,pruebas:"<b>Se est\xE1 probando.</b> Puede cambiar o no llegar a quedarse.",disponible:"Todav\xEDa no la has abierto.",visitada:u[I]?`La abriste por \xFAltima vez el ${u[I]} en este aparato.`:""}[Ut];Dt.innerHTML=`${ft}<div class="vid"><canvas data-pan="${Wn(et.nombre)}" data-e="${Ut}"></canvas>${Ut==="bloqueado"?`<span class="ca">${Ve("candado")}</span>`:""}</div><div class="cue">${R(Ut)}<h2>${Wn(et.nombre)}</h2>${et.desc?`<p>${Wn(et.desc)}</p>`:""}<p class="avi">${ue}</p><dl class="dat"><dt>Tibur\xF3n</dt><dd>${rt.id==="gratis"?"Ninguno, es gratis":rt.id==="lab"?"Laboratorio":rt.corto}</dd>${rt.i==null?"":`<dt>Se abre con</dt><dd>${rt.req}</dd>`}</dl><div class="acc">${gt(et,Ut)}${c&&Ut==="bloqueado"&&rt===g()?`<button type="button" class="bt" data-subir>${Ve("subir")}Ver c\xF3mo se abre</button>`:""}</div><small class="mu">Dibujo de muestra: no son datos del mercado.</small></div>`;let fe=n(`.pan[data-h="${qt(I)}"]`),se=fe&&fe.offsetParent&&d==="herr"?fe.getBoundingClientRect():null;if(Dt.style.transition="none",Dt.classList.remove("ab"),Dt.style.setProperty("--ox","0px"),Dt.style.setProperty("--oy","40px"),Dt.style.setProperty("--os",".94"),se){let ve=Dt.getBoundingClientRect(),Ge=Dt.offsetWidth,xn=Dt.offsetHeight,vn=f.x+f.w/2,_=f.y+f.h/2;Dt.style.setProperty("--ox",(se.x+se.width/2-vn).toFixed(0)+"px"),Dt.style.setProperty("--oy",(se.y+se.height/2-_).toFixed(0)+"px"),Dt.style.setProperty("--os",Math.max(.2,Math.min(se.width/Ge,se.height/xn*1.2)).toFixed(3)),fe.classList.add("zoom")}Dt.offsetWidth,Dt.style.transition="",xt=performance.now(),Lt("ficha")}let qt=I=>window.CSS&&rd.escape?rd.escape(I):I.replace(/"/g,"");function Q(){let I=Dt=>{let ue=S(Dt),fe=Ue[sn(Dt.s)];return`<button type="button" data-ver="${Dt.id}"><span class="ptl"><canvas data-pan="${Wn(Dt.nombre)}" data-e="${ue}"></canvas></span><span><b>${Wn(Dt.nombre)}</b><small>${fe.corto}</small></span><span class="der">${R(ue)}${u[Dt.id]?`<small>${u[Dt.id]}</small>`:""}</span></button>`},et=o.filter(Dt=>Dt.s!=="lab"),rt=Dt=>et.filter(ue=>Dt.includes(S(ue))),Ut=[["Abiertas para ti",rt(["disponible","visitada"])],["En pruebas",rt(["pruebas"])],["Por desbloquear",rt(["bloqueado"])],["En construcci\xF3n",rt(["construir"])]],ie=rt(["disponible","visitada"]).length;n("#reg").innerHTML=`${ft}<h2>Registro</h2><p>Tienes ${ie} de ${et.length} herramientas abiertas. La fecha es la \xFAltima vez que la abriste en este aparato.</p><div class="bar"><i style="width:${ie/et.length*100}%"></i></div>${Ut.filter(([,Dt])=>Dt.length).map(([Dt,ue])=>`<h3>${Dt}</h3><div class="lis">${ue.map(I).join("")}</div>`).join("")}`,Lt("reg"),U(),requestAnimationFrame(()=>s("#reg canvas").forEach(Dt=>vt(Dt,23.4)))}function lt(){let I=g(),et=w(),rt=I?A(I.id):[];n("#con").innerHTML=`${ft}<h2>Tu progreso</h2><p>El rango se gana operando en Bitunix, no se compra. Tu primer mes sube en vivo; despu\xE9s, lo que operes en un mes define tu rango del siguiente.</p>
  <div class="avi">${I?`Pr\xF3ximo destino: <b>${I.nombre}</b>. ${F(I)}${rt.length?` Ah\xED te espera: ${Wn(L(rt))}.`:""}`:b().cima&&!c?"<b>Tienes todo abierto.</b> Tu cuenta entra a toda La Guarida.":"<b>Llegaste a lo m\xE1s profundo de la ciudad.</b>"}</div>
  <div class="esc">${el.map(Ut=>`<div class="${E(Ut)?"on":""}"><img src="${sd}${Ut.animal}.webp" alt="" loading="lazy"><b>${Ut.corto}${et===Ut?' <span class="yo">Est\xE1s aqu\xED</span>':""}</b><span>${Ut.i?Oi(bn[Ut.i]):"1\xAA operaci\xF3n"}</span></div>`).join("")}</div>
  <button type="button" class="bt" data-rango>Ver Tu Rango completo${Ve("sig")}</button>
  ${l.cima?`<div class="avi pv"><b>Ver como otro tibur\xF3n</b><p>Solo t\xFA y los probadores ven esto. Sirve para mirar c\xF3mo se ve lo que est\xE1 cerrado y c\xF3mo se abre. No cambia nada de tu cuenta.</p><div class="ops">${[["-1","Sin tibur\xF3n"],...el.map(Ut=>[Ut.i,Ut.corto])].map(([Ut,ie])=>`<button type="button" class="opc ${c&&c.rankIdx===+Ut?"on":""}" data-como="${Ut}">${ie}</button>`).join("")}</div>${c?'<button type="button" class="bt" data-salir>Volver a mi vista</button>':""}</div>`:""}`,Lt("con")}let at,yt=I=>{let et=n("#avi");et.textContent=I,et.classList.add("ab"),clearTimeout(at),at=setTimeout(()=>et.classList.remove("ab"),3600)},ut={x:0,y:0,z:1,tt:.1,h:0,oy:0},it=null,It=-1,$t=1,kt=null,Ot=null,P=null,ce=!1,Vt=I=>new Promise(et=>setTimeout(et,as?Math.min(I,60):I));function he(I){let et=kt.u.A.value,rt=f.h/f.w;if(I==="mapa"){let ue=n("#dock").offsetHeight+(m?78:24);if(m){let Ge=Math.max(.8,Math.min(1.05,(f.h-ue-n("#cab").offsetHeight-44)/.655*et/f.w));return{x:0,y:0,z:Ge,tt:.1,h:0,oy:(ue/f.h-.5)*rt+.43/et*Ge}}let fe=ue+72,se=f.h-104,ve=Math.max(.84,Math.min(1.03,(se-fe)/(.595/et*f.w)));return{x:0,y:0,z:ve,tt:.1,h:0,oy:(fe+se)/2/f.w-.5*rt+.0375/et*ve}}let Ut=$o[m?"alto":"ancho"][h],ie=Ut.z,Dt=Math.max(0,.5-.5/(ie*.86)-.015);return{x:Math.max(-Dt,Math.min(Dt,Ut.cx-.5)),y:(.5-Ut.cy)/et,z:ie,tt:.62,h:.4,oy:0}}let mt=(I,et)=>new Promise(rt=>{it&&it.r(),it={a:{...ut},b:he(I),t:0,d:as?.01:et/1e3,r:rt}}),me=I=>n("#agua").classList.toggle("ab",I),Wt=I=>{d=I,r.dataset.vista=I},te=(I,et)=>{if(!(I==="mapa"&&d!=="mapa"&&!p&&t.atras()))return T(I,et)};async function T(I,et=h){if(I==="registro")return Q();if(p||!y)return;let rt=et!==h,Ut=d;if(I===Ut&&!rt){Mt();return}p=!0,Mt(),Ut==="mapa"&&t.entro();try{let ie=Ue[sn(et)];if(I==="mapa")me(!0),await Vt(420),h=et,Wt(I),r.classList.remove("dentro"),G(),ce=!1,Object.assign(ut,he("sala")),me(!1),await mt("mapa",1700);else if(Ut!=="mapa"&&!rt)Wt(I),U(),I==="herr"&&v(),await Vt(450);else{r.classList.remove("dentro");let Dt=Ot.prepara(ie).catch(()=>{});h=et;let ue;Ut==="mapa"&&(G(),r.dataset.vista=I,ue=mt("sala",1700),await Vt(1150)),me(!0),await Vt(430),await Dt,Wt(I),G(),await Ot.entrar(ie,E(ie)),ce=!0,ue&&await ue,me(!1),r.classList.add("dentro"),I==="herr"&&v(),await Vt(400)}}finally{p=!1}}let v=()=>{let I=n("#ars");I.scrollTop=0,I.classList.remove("va"),I.offsetWidth,I.classList.add("va")};async function X(){let I=g();if(!I||p||!c)return;Mt(),d!=="mapa"?await T("mapa",I.id):(h=I.id,G(),await Vt(300)),p=!0,t.entro();let et=c.volumen,rt=bn[I.i],Ut=performance.now(),ie=as?1:1500,Dt=w()?bn[w().i]:0;await new Promise(ve=>{let Ge=xn=>{let vn=Math.min(1,(xn-Ut)/ie);c.volumen=et+(rt-et)*vn;let _=n("#nVol"),D=n("#dPro .bar i");_&&(_.textContent=Oi(c.volumen)),D&&(D.style.width=Math.min(100,(c.volumen-Dt)/Math.max(1,rt-Dt)*100)+"%"),vn<1?requestAnimationFrame(Ge):ve()};requestAnimationFrame(Ge)}),c.rankIdx=I.i,G(),await Vt(1500);let ue=mt("sala",1700);await Vt(1100),me(!0),await Vt(430),Wt("sala"),G(),await Ot.entrar(I,!1),ce=!0,me(!1),await ue,await Vt(1500),Ot.abrir(!0),r.classList.add("dentro");let fe=A(I.id).filter(ve=>ve.real==="lista"),se=A(I.id).length-fe.length;n("#anu").innerHTML=`<h2>${I.corto} abierto</h2><p>${fe.length?Wn(L(fe))+(fe.length>1?" ya son tuyas.":" ya es tuya."):se?"Sus herramientas todav\xEDa se est\xE1n construyendo o probando.":""}</p>`,n("#anu").classList.add("ab"),await Vt(2600),n("#anu").classList.remove("ab"),p=!1}function ht(){ce&&Ot.abrir(E(Ue[sn(h)])),Z="",G()}function nt(I){c=I==null?null:{rankIdx:I,volumen:I<0?0:I===0?3200:bn[I]+((bn[I+1]||bn[I]*1.2)-bn[I])*.4,cima:!1},Mt(),ht(),yt(c?"Vista de prueba. Tu cuenta no cambia.":"Volviste a tu vista.")}async function St(I){let et=o.find(rt=>rt.id===I);if(!(!et||!et.abre)){u[I]=new Date().toLocaleDateString("es",{day:"numeric",month:"short",year:"numeric"}),kc.pon("skc-guarida3d-visitas",u);try{sessionStorage.setItem("skc-g3d-volver",JSON.stringify({v:d,s:h,t:Date.now()}))}catch{}me(!0),setTimeout(()=>me(!1),2600),await Vt(260),et.abre.click()}}e.addEventListener("click",I=>{let et=I.target.closest("[data-simple],[data-fuera],[data-ir],[data-est],[data-entrar],[data-subir],[data-con],[data-como],[data-salir],[data-rango],[data-paso],[data-sec],[data-abrir],[data-lab],[data-ver],[data-h],[data-cerrar],#sombra");if(!et||et.disabled)return;let rt=et.dataset;if("simple"in rt)return t.simple();if("fuera"in rt)return t.salir();if(rt.ir)return te(rt.ir);if(rt.est)return p?void 0:h===rt.est?T("sala"):(h=rt.est,G());if("entrar"in rt)return T("sala");if("subir"in rt)return X();if("con"in rt)return lt();if(rt.como!=null)return nt(+rt.como);if("salir"in rt)return nt(null);if("rango"in rt)return t.rango();if(rt.paso){let Ut=Ue[sn(h)+ +rt.paso];return Ut&&T(d,Ut.id)}if(rt.sec)return T(d,rt.sec);if(rt.abrir)return St(rt.abrir);if("lab"in rt)return T("herr","lab");if(rt.ver)return zt(rt.ver);if(rt.h)return zt(rt.h);if("cerrar"in rt||et.id==="sombra")return Mt()});let wt=I=>{if(!(!y||I.defaultPrevented||document.querySelector(".modal-overlay.open,.modal-overlay.show"))&&(I.key==="Escape"&&(n(".panel.ab")?Mt():d!=="mapa"&&te(d==="herr"?"sala":"mapa")),/^Arrow(Left|Right)$/.test(I.key)&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName)&&!n(".panel.ab")&&!p)){let et=Ue[sn(h)+(I.key==="ArrowRight"?1:-1)];et&&(d==="mapa"?(h=et.id,G()):T(d,et.id))}};document.addEventListener("keydown",wt),e.addEventListener("keydown",I=>{let et=n(".panel.ab");if(I.key!=="Tab"||!et)return;let rt=[...et.querySelectorAll("button:not([disabled])")];if(!rt.length)return;let Ut=e.activeElement;I.shiftKey&&Ut===rt[0]?(I.preventDefault(),rt.at(-1).focus()):!I.shiftKey&&Ut===rt.at(-1)&&(I.preventDefault(),rt[0].focus())});let K={x:0,y:0,mx:0,my:0},tt=null,_t=null;r.addEventListener("pointermove",I=>{if(I.pointerType==="touch")return;K.mx=(I.clientX-f.x)/f.w*2-1,K.my=(I.clientY-f.y)/f.h*2-1;let et=I.target.closest&&I.target.closest("[data-est]");tt=et?et.dataset.est:null}),r.addEventListener("pointerleave",()=>{K.mx=K.my=0,tt=null}),r.addEventListener("touchstart",I=>{_t=d==="sala"&&I.touches.length===1&&!n(".panel.ab")?[I.touches[0].clientX,I.touches[0].clientY]:null},{passive:!0}),r.addEventListener("touchend",I=>{if(!_t)return;let et=I.changedTouches[0],rt=et.clientX-_t[0],Ut=et.clientY-_t[1];if(_t=null,Math.abs(rt)>60&&Math.abs(rt)>Math.abs(Ut)*1.8){let ie=Ue[sn(h)+(rt<0?1:-1)];ie&&T("sala",ie.id)}},{passive:!0});let Bt=innerWidth<=900||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,C=I=>new Promise((et,rt)=>{let Ut=new Image;Ut.decoding="async",Ut.onload=()=>{let ie=new cn(Ut);ie.needsUpdate=!0,et(ie)},Ut.onerror=()=>rt(new Error("imagen "+I)),Ut.src=Gx+I+Hx}),j=Math.min(devicePixelRatio||1,Bt?1.6:1.5),ct="",pt=0,At=0;P=new Go({canvas:n("#lz"),antialias:!Bt||(devicePixelRatio||1)<2,powerPreference:"high-performance"}),P.outputColorSpace=fi,P.autoClear=!1,P.setClearColor(464171,1),kt=Xh(C,Bt),Ot=Kh(C,Bt);let Ct=!1,jt=()=>{Ct=!0},dt=()=>{Ct=!1,P.setPixelRatio(j),P.setSize(x,M,!1),Ot.tam(x,M,j)};async function le(){let I=++At,et=t.medidas();if(x=i.clientWidth,M=i.clientHeight,!x||!M)return;f={x:et.izq,y:et.arr,w:x-et.izq-et.der,h:M-et.arr},m=f.w<=720,a.style.cssText=`left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px`,r.classList.toggle("movil",m);let rt=f.w/f.h<1?"alto":"ancho";if(rt!==ct){if(await kt.usar(rt,$o[rt],Ue.map(Dt=>Dt.id)),I!==At)return;ct=rt}jt();let Ut=(f.x+f.w/2)/x-.5,ie=.5-(f.y+f.h/2)/M;kt.u.marco.value.set(x/f.w,M/f.w,Ut*x/f.w,ie*M/f.w),kt.u.ancho.value=m?.013:.0075,G(),it?it.b=he(d==="mapa"?"mapa":"sala"):Object.assign(ut,he(d==="mapa"?"mapa":"sala"))}let Xt=I=>{let et=I.getBoundingClientRect();return{x:et.x,y:et.y,w:et.width,h:et.height}},Pt=0,ae=0,Fe=!1,gn=0,xi=0,os=0,nl=I=>I<.5?4*I*I*I:1-Math.pow(-2*I+2,3)/2;function Ws(I){if(!y||(pt=requestAnimationFrame(Ws),gn++,Bt&&!it&&gn%2))return;let et=(I-Pt)/1e3,rt=Math.min(.05,Math.max(.001,et));Pt=I,as||(xi+=rt);let Ut=20+xi;if(!x||!ct)return;if(Ct&&dt(),it){let fe=it;fe.t=Math.min(1,fe.t+Math.min(.12,et)/fe.d);let se=nl(fe.t);for(let ve in ut)ut[ve]=ve==="z"?Math.exp(Math.log(fe.a.z)+(Math.log(fe.b.z)-Math.log(fe.a.z))*se):fe.a[ve]+(fe.b[ve]-fe.a[ve])*se;fe.t>=1&&(it=null,fe.r())}let ie=1-Math.exp(-rt*3);K.x+=(K.mx-K.x)*ie,K.y+=(K.my-K.y)*ie;let Dt=kt.u;if(ce)Ot.cuadro(Ut,as?.02:rt,d==="sala"?Xt(n(".foso")):null,d==="herr"?1:0,K),P.clear(),Ot.pinta(P);else{let fe=Ue.slice(0,8).filter(E).length-1;It+=(fe-It)*(1-Math.exp(-rt*1.7)),$t+=(Math.min(7,sn(h))-$t)*ie*1.4,Dt.abierto.value=It,Dt.sel.value=$t,Dt.C.value.set(ut.x,ut.y),Dt.Z.value=ut.z,Dt.tt.value=ut.tt,Dt.hondo.value=ut.h,Dt.off.value.set(0,ut.oy),Dt.par.value.set(-K.x*.022,K.y*.012),Dt.ver.value=Math.max(0,1-ut.h*2.6),Ue.forEach((se,ve)=>{let Ge=Dt.luz.value[ve],xn=se.id==="lab"?.8:E(se)?1:g()===se?.42:.1;Ge.x+=(xn-Ge.x)*ie*.6,Ge.y+=(((se.id===h||se.id===tt)&&d==="mapa"?1:0)-Ge.y)*ie*1.6}),kt.anima(Ut,as?0:rt,Math.min(4.2,f.w/1100*2.6+.8)*j*.52),P.clear(),kt.pinta(P,Dt.ver.value>.01),Ue.forEach((se,ve)=>{let Ge=kt.proyecta(ve),xn=O[ve],vn=xn.offsetWidth,_=xn.offsetHeight,D=m?14:16,J=xn.classList,k=Ge.x*x-f.x,q=Ge.y*M-f.y;J.contains("ab")?(k-=vn/2,q-=D):J.contains("ar")?(k-=vn/2,q-=_-D):J.contains("iz")?(k-=vn-D,q-=_/2):(k-=D,q-=_/2),d==="mapa"&&!it&&(k=Math.max(6,Math.min(f.w-vn-6,k))),xn.style.transform=`translate(${k.toFixed(1)}px,${q.toFixed(1)}px)`})}if(I-os>48){os=I;let fe=Ut*1;if(n("#ficha").classList.contains("ab")){let se=n("#ficha canvas");se&&vt(se,fe)}else if(d==="herr")for(let se of ot)se._v!==!1&&(se.dataset.e!=="bloqueado"||!se._p||se.width<2)&&(vt(se,fe+(se._d=se._d||Math.random()*9)),se._p=1)}et>(Bt?.043:.024)&&et<.3?ae++:ae=Math.max(0,ae-.35),ae>40&&(ae=0,j>.62?(j=Math.max(.6,j*.82),jt()):Dt.pasos.value>7?Dt.pasos.value=7:Fe||(Fe=!0,yt("Si la sientes lenta, arriba puedes pasar a la vista simple.")))}let ls=()=>{cancelAnimationFrame(pt),Pt=performance.now(),y&&!document.hidden&&(pt=requestAnimationFrame(Ws))};document.addEventListener("visibilitychange",ls),n("#lz").addEventListener("webglcontextlost",I=>{I.preventDefault(),y=!1,t.falla()}),new ResizeObserver(()=>{y&&le()}).observe(i);async function _i(){let I=await t.progreso().catch(()=>null);l=I?{...I,cargado:!0}:{...l,cargado:!0};let et=w();d==="mapa"&&!p&&!_i.ya&&(h=et?et.id:"gratis",_i.ya=1),ce&&Ot.abrir(E(Ue[sn(h)])),Z="",G(),d==="mapa"&&ct&&!it&&Object.assign(ut,he("mapa"))}return{async mostrar(I){if(y=!0,o=Oc(),u=kc.lee("skc-guarida3d-visitas"),Z="",I||(Wt("mapa"),r.classList.remove("dentro"),ce=!1),await le(),!!y){if(G(),ls(),_i(),I&&I.s&&sn(I.s)>=0){_i.ya=1,h=I.s;let et=Ue[sn(h)];await Ot.prepara(et),await Ot.entrar(et,E(et)),ce=!0,Wt(I.v==="sala"?"sala":"herr"),G(),Object.assign(ut,he("sala")),r.classList.add("dentro"),d==="herr"&&v()}r.classList.remove("carga"),me(!1)}},async alMapa(){for(;p;)await Vt(80);y&&d!=="mapa"&&await T("mapa")},volvio(){me(!1),ls()},ocultar(){y=!1,cancelAnimationFrame(pt),Mt(),me(!1)},refresca:le,ir:T,estado:()=>({vista:d,sel:h,ocupado:p,vivo:y,previa:c,pr:j,enSala:ce,rank:b().rankIdx,n:o.length}),_:{avanza(I){for(let et=0;et<I*25;et++)xi+=.04,ce?Ot.cuadro(20+xi,.04,d==="sala"?Xt(n(".foso")):null,d==="herr"?1:0,K):kt.anima(20+xi,.04,2)}}}}var rd=window.CSS;window.SkcGuarida3D={montar:Xx};})();
