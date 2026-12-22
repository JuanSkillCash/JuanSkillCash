/* GENERADO: no editar. Fuente en scripts/guarida3d/ (construir.sh). Incluye three.js (MIT). */
(()=>{var gu=0,Pl=1,xu=2;var pr=1,vu=2,Ds=3,Oi=0,gn=1,Ot=2,is=0,Ns=1,Il=2,Ll=3,Dl=4,Bi=5;var Hn=100,_u=101,yu=102,bu=103,Mu=104,Us=200,Dn=201,Su=202,wu=203,Nl=204,Fs=205,Au=206,Tu=207,Eu=208,Cu=209,Ru=210,Pu=211,Iu=212,Lu=213,Du=214,fa=0,pa=1,ma=2,As=3,ga=4,xa=5,va=6,_a=7,Ul=0,Nu=1,Uu=2,ai=0,Fl=1,Ol=2,Bl=3,zl=4,kl=5,Vl=6,Gl=7;var Hl=300,Mi=301,zi=302,mr=303,gr=304,ya=1e3,Qn=1001,Ts=1002,Dt=1003,qa=1004;var Wl=1005;var nn=1006,Fu=1007;var ss=1008;var Rn=1009,Xl=1010,ql=1011,Os=1012,$a=1013,Wn=1014,_n=1015,Xn=1016,Ya=1017,Za=1018,rs=1020,$l=35902,Yl=35899,Zl=1021,Jl=1022,qn=1023,ti=1026,oi=1027,Kl=1028,Ja=1029,ki=1030,Ka=1031;var ja=1033,xr=33776,vr=33777,_r=33778,yr=33779,Qa=35840,eo=35841,to=35842,no=35843,io=36196,so=37492,ro=37496,ao=37488,oo=37489,br=37490,lo=37491,co=37808,uo=37809,ho=37810,fo=37811,po=37812,mo=37813,go=37814,xo=37815,vo=37816,_o=37817,yo=37818,bo=37819,Mo=37820,So=37821,wo=36492,Ao=36494,To=36495,Eo=36283,Co=36284,Mr=36285,Ro=36286;var er=2300,ba=2301,ha=2302,Sl=2303,wl=2400,Al=2401,Tl=2402;var Ou=3200;var jl=0,Bu=1,sn="",Tn="srgb",yi="srgb-linear",tr="linear",Mt="srgb";var da=7680;var zu=519,ku=512,Vu=513,Gu=514,Ql=515,Hu=516,Wu=517,ec=518,tc=519,Xu=35044;var nc="300 es",In=2e3,nr=2001;function td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nd.Float16Array=Float16Array);function id(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qu(){let i=ir("canvas");return i.style.display="block",i}var Gc={},Es=null;function ic(...i){let e="THREE."+i.shift();Es?Es("log",e,...i):console.log(e,...i)}function $u(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=$u(i);let e="THREE."+i.shift();if(Es)Es("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=$u(i);let e="THREE."+i.shift();if(Es)Es("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ei(...i){let e=i.join(" ");e in Gc||(Gc[e]=!0,Ye(...i))}function Yu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zu={[fa]:fa,[ma]:va,[ga]:ga,[As]:xa,[pa]:pa,[va]:ma,[_a]:_a,[xa]:As},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ko=Math.PI/180,Ma=180/Math.PI;function Sr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function sd(i,e){return(i%e+e)%e}function jo(i,e,t){return(1-t)*i+t*e}function Po(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ad(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var uc=class uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uc.prototype.isVector2=!0;var qe=uc,ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],x=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==m||u!==x){let f=l*h+c*m+u*x+d*y;f<0&&(h=-h,m=-m,x=-x,y=-y,f=-f);let g=1-o;if(f<.9995){let S=Math.acos(f),E=Math.sin(S);g=Math.sin(g*S)/E,o=Math.sin(o*S)/E,l=l*g+h*o,c=c*g+m*o,u=u*g+x*o,d=d*g+y*o}else{l=l*g+h*o,c=c*g+m*o,u=u*g+x*o,d=d*g+y*o;let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+u*d+l*m-c*h,e[t+1]=l*x+u*h+c*d-o*m,e[t+2]=c*x+u*m+o*h-l*d,e[t+3]=u*x-o*d-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d-h*m*x;break;case"YXZ":this._x=h*u*d+c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d+h*m*x;break;case"ZXY":this._x=h*u*d-c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d-h*m*x;break;case"ZYX":this._x=h*u*d-c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d+h*m*x;break;case"YZX":this._x=h*u*d+c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d-h*m*x;break;case"XZY":this._x=h*u*d-c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d+h*m*x;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hc=class hc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qo.copy(this).projectOnVector(e),this.sub(Qo)}reflect(e){return this.sub(Qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hc.prototype.isVector3=!0;var z=hc,Qo=new z,Hc=new ii,dc=class dc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],m=n[5],x=n[8],y=s[0],f=s[3],g=s[6],S=s[1],E=s[4],A=s[7],T=s[2],M=s[5],p=s[8];return r[0]=a*y+o*S+l*T,r[3]=a*f+o*E+l*M,r[6]=a*g+o*A+l*p,r[1]=c*y+u*S+d*T,r[4]=c*f+u*E+d*M,r[7]=c*g+u*A+d*p,r[2]=h*y+m*S+x*T,r[5]=h*f+m*E+x*M,r[8]=h*g+m*A+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,x=t*d+n*h+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=d*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=m*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dc.prototype.isMatrix3=!0;var Je=dc,el=new Je,Wc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let i={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===sn?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yi]:{primaries:e,whitePoint:n,transfer:tr,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var gt=od();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,Sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=ir("canvas")),hs.width=e.width,hs.height=e.height;let s=hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ld=0,Cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tl(s[a].image)):r.push(tl(s[a]))}else r=tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var cd=0,nl=new z,hn=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=nn,a=ss,o=qn,l=Rn,c=i.DEFAULT_ANISOTROPY,u=sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Sr(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ya:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Ts:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ya:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Ts:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Hl;hn.DEFAULT_ANISOTROPY=1;var fc=class fc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],x=l[9],y=l[2],f=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(x+f)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,A=(m+1)/2,T=(g+1)/2,M=(u+h)/4,p=(d+y)/4,b=(x+f)/4;return E>A&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=p/n):A>T?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=M/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=p/r,s=b/r),this.set(n,s,r,t),this}let S=Math.sqrt((f-x)*(f-x)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(f-x)/S,this.y=(d-y)/S,this.z=(h-u)/S,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fc.prototype.isVector4=!0;var xt=fc,wa=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends wa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xa=class Xa{constructor(e,t,n,s,r,a,o,l,c,u,d,h,m,x,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,m,x,y,f)}set(e,t,n,s,r,a,o,l,c,u,d,h,m,x,y,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=m,g[7]=x,g[11]=y,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ds.setFromMatrixColumn(e,0).length(),r=1/ds.setFromMatrixColumn(e,1).length(),a=1/ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*d,x=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+x*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=x+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,m=l*d,x=c*u,y=c*d;t[0]=h+y*o,t[4]=x*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-x,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,m=l*d,x=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,m=a*d,x=o*u,y=o*d;t[0]=l*u,t[4]=x*c-m,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=m*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,x=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=x*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+x,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,m=a*c,x=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=m*d-x,t[2]=x*d-m,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,hd)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ti.crossVectors(n,wn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ti.crossVectors(n,wn)),Ti.normalize(),Br.crossVectors(wn,Ti),s[0]=Ti.x,s[4]=Br.x,s[8]=wn.x,s[1]=Ti.y,s[5]=Br.y,s[9]=wn.y,s[2]=Ti.z,s[6]=Br.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],m=n[13],x=n[2],y=n[6],f=n[10],g=n[14],S=n[3],E=n[7],A=n[11],T=n[15],M=s[0],p=s[4],b=s[8],L=s[12],R=s[1],B=s[5],X=s[9],U=s[13],V=s[2],$=s[6],k=s[10],F=s[14],Y=s[3],I=s[7],O=s[11],Q=s[15];return r[0]=a*M+o*R+l*V+c*Y,r[4]=a*p+o*B+l*$+c*I,r[8]=a*b+o*X+l*k+c*O,r[12]=a*L+o*U+l*F+c*Q,r[1]=u*M+d*R+h*V+m*Y,r[5]=u*p+d*B+h*$+m*I,r[9]=u*b+d*X+h*k+m*O,r[13]=u*L+d*U+h*F+m*Q,r[2]=x*M+y*R+f*V+g*Y,r[6]=x*p+y*B+f*$+g*I,r[10]=x*b+y*X+f*k+g*O,r[14]=x*L+y*U+f*F+g*Q,r[3]=S*M+E*R+A*V+T*Y,r[7]=S*p+E*B+A*$+T*I,r[11]=S*b+E*X+A*k+T*O,r[15]=S*L+E*U+A*F+T*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],m=e[14],x=e[3],y=e[7],f=e[11],g=e[15],S=l*m-c*h,E=o*m-c*d,A=o*h-l*d,T=a*m-c*u,M=a*h-l*u,p=a*d-o*u;return t*(y*S-f*E+g*A)-n*(x*S-f*T+g*M)+s*(x*E-y*T+g*p)-r*(x*A-y*M+f*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],m=e[11],x=e[12],y=e[13],f=e[14],g=e[15],S=t*o-n*a,E=t*l-s*a,A=t*c-r*a,T=n*l-s*o,M=n*c-r*o,p=s*c-r*l,b=u*y-d*x,L=u*f-h*x,R=u*g-m*x,B=d*f-h*y,X=d*g-m*y,U=h*g-m*f,V=S*U-E*X+A*B+T*R-M*L+p*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/V;return e[0]=(o*U-l*X+c*B)*$,e[1]=(s*X-n*U-r*B)*$,e[2]=(y*p-f*M+g*T)*$,e[3]=(h*M-d*p-m*T)*$,e[4]=(l*R-a*U-c*L)*$,e[5]=(t*U-s*R+r*L)*$,e[6]=(f*A-x*p-g*E)*$,e[7]=(u*p-h*A+m*E)*$,e[8]=(a*X-o*R+c*b)*$,e[9]=(n*R-t*X-r*b)*$,e[10]=(x*M-y*A+g*S)*$,e[11]=(d*A-u*M-m*S)*$,e[12]=(o*L-a*B-l*b)*$,e[13]=(t*B-n*L+s*b)*$,e[14]=(y*E-x*T-f*S)*$,e[15]=(u*T-d*E+h*S)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,x=r*d,y=a*u,f=a*d,g=o*d,S=l*c,E=l*u,A=l*d,T=n.x,M=n.y,p=n.z;return s[0]=(1-(y+g))*T,s[1]=(m+A)*T,s[2]=(x-E)*T,s[3]=0,s[4]=(m-A)*M,s[5]=(1-(h+g))*M,s[6]=(f+S)*M,s[7]=0,s[8]=(x+E)*p,s[9]=(f-S)*p,s[10]=(1-(h+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ds.set(s[0],s[1],s[2]).length(),o=ds.set(s[4],s[5],s[6]).length(),l=ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,u=1/o,d=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,t.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=In,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===In)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===nr)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=In,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===In)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===nr)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xa.prototype.isMatrix4=!0;var At=Xa,ds=new z,On=new At,ud=new z(0,0,0),hd=new z(1,1,1),Ti=new z,Br=new z,wn=new z,qc=new At,$c=new ii,Pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $c.setFromEuler(this),this.setFromQuaternion($c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dd=0,Yc=new z,fs=new ii,pi=new At,zr=new z,Js=new z,fd=new z,pd=new ii,Zc=new z(1,0,0),Jc=new z(0,1,0),Kc=new z(0,0,1),jc={type:"added"},md={type:"removed"},ps={type:"childadded",child:null},il={type:"childremoved",child:null},sl=!0,rl=!0,Gn=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Pi,n=new ii,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new Je}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=sl,this.matrixWorldAutoUpdate=rl,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis(Kc,e)}translateOnAxis(e,t){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis(Kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zr.copy(e):zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Js,zr,this.up):pi.lookAt(zr,Js,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(pi),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),ps.child=e,this.dispatchEvent(ps),ps.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(md),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl=e}};Gn.DEFAULT_UP=new z(0,1,0);var Ki=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gd={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),g=this._getHandJoint(c,y);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,x=.005;c.inputState.pinching&&h>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ki;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},qi={h:0,s:0,l:0};function al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=sd(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=al(a,r,e+1/3),this.g=al(a,r,e),this.b=al(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=Ju[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return gt.workingToColorSpace(un.copy(this),e),Math.round(dt(un.r*255,0,255))*65536+Math.round(dt(un.g*255,0,255))*256+Math.round(dt(un.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Tn){gt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(qi),Bn.s===0&&(Bn.h=qi.h),qi.s===0&&(qi.h=Bn.h);let n=jo(Bn.h,qi.h,t),s=jo(Bn.s,qi.s,t),r=jo(Bn.l,qi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new at;at.NAMES=Ju;var si=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new z,mi=new z,ol=new z,gi=new z,ms=new z,gs=new z,Qc=new z,ll=new z,cl=new z,ul=new z,hl=new xt,dl=new xt,fl=new xt,ar=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),mi.subVectors(n,t),ol.subVectors(e,t);let a=zn.dot(zn),o=zn.dot(mi),l=zn.dot(ol),c=mi.dot(mi),u=mi.dot(ol),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return hl.setScalar(0),dl.setScalar(0),fl.setScalar(0),hl.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hl,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),mi.subVectors(e,t),zn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),zn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ms.subVectors(s,n),gs.subVectors(r,n),ll.subVectors(e,n);let l=ms.dot(ll),c=gs.dot(ll);if(l<=0&&c<=0)return t.copy(n);cl.subVectors(e,s);let u=ms.dot(cl),d=gs.dot(cl);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ms,a);ul.subVectors(e,r);let m=ms.dot(ul),x=gs.dot(ul);if(x>=0&&m<=x)return t.copy(r);let y=m*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(gs,o);let f=u*x-m*d;if(f<=0&&d-u>=0&&m-x>=0)return Qc.subVectors(r,s),o=(d-u)/(d-u+(m-x)),t.copy(s).addScaledVector(Qc,o);let g=1/(f+y+h);return a=y*g,o=h*g,t.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ks),Vr.subVectors(this.max,Ks),xs.subVectors(e.a,Ks),vs.subVectors(e.b,Ks),_s.subVectors(e.c,Ks),!pl(xd,xs,vs,_s,Vr)))return!1;Ei.subVectors(vs,xs),Ci.subVectors(_s,vs),$i.subVectors(xs,_s);let t=[0,-Ei.z,Ei.y,0,-Ci.z,Ci.y,0,-$i.z,$i.y,Ei.z,0,-Ei.x,Ci.z,0,-Ci.x,$i.z,0,-$i.x,-Ei.y,Ei.x,0,-Ci.y,Ci.x,0,-$i.y,$i.x,0];return pl(t,xs,vs,_s,Vr)?(Gr.crossVectors(Ei,Ci),t=[Gr.x,Gr.y,Gr.z],pl(t,xs,vs,_s,Vr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new z,new z,new z,new z,new z,new z,new z,new z],kn=new z,kr=new Ii,xs=new z,vs=new z,_s=new z,Ei=new z,Ci=new z,$i=new z,Ks=new z,Vr=new z,Gr=new z,Yi=new z,xd=[1,0,0,0,1,0,0,0,1];function pl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yi.fromArray(i,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),u=n.dot(Yi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Wt=new z,Hr=new qe,vd=0,kt=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xu,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.array)}};var Ps=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Is=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_d=new Ii,js=new z,ml=new z,ji=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(ml)),this.expandByPoint(js.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yd=0,Pn=new At,gl=new Gn,ys=new z,An=new Ii,Qs=new Ii,Kn=new z,Wr=new z,Xr=new z,Xt=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?Is:Ps)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Wr.addVectors(this.boundingBox.min,An.min),Xr.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Wr),this.boundingBox.expandByPoint(Xr)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Wr.addVectors(An.min,Qs.min),Xr.addVectors(An.max,Qs.max),An.expandByPoint(Wr),An.expandByPoint(Xr)):(An.expandByPoint(Qs.min),An.expandByPoint(Qs.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kn.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(e,c),Kn.add(ys)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new z,l[L]=new z;let u=new z,d=new z,h=new z,m=new qe,x=new qe,y=new qe,f=new z,g=new z;function S(L,R,B){c[L]=c[R]=c[B]=1,u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,B),m.fromBufferAttribute(r,L),x.fromBufferAttribute(r,R),y.fromBufferAttribute(r,B),d.sub(u),h.sub(u),x.sub(m),y.sub(m);let X=1/(x.x*y.y-y.x*x.y);isFinite(X)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(h,-x.y).multiplyScalar(X),g.copy(h).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(X),o[L].add(f),o[R].add(f),o[B].add(f),l[L].add(g),l[R].add(g),l[B].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,R=E.length;L<R;++L){let B=E[L],X=B.start,U=B.count;for(let V=X,$=Math.min(e.count,X+U);V<$;V+=3)S(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let A=new z,T=new z,M=new z,p=new z;function b(L){M.fromBufferAttribute(s,L),p.copy(M);let R=o[L];A.copy(R),A.sub(M.multiplyScalar(M.dot(R))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),T.crossVectors(p,R);let X=T.dot(l[L])<0?-1:1;a.setXYZW(L,A.x,A.y,A.z,X)}for(let L=0,R=n.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let h=0,m=e.count;h<m;h+=3){let x=e.getX(h+0),y=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kn.fromBufferAttribute(e,t),Kn.normalize(),e.setXYZ(t,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,x=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*u;for(let g=0;g<u;g++)h[x++]=c[m++]}return new kt(h,u,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=e(h,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xl=new z,bd=new z,Md=new Je,Vn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xl.subVectors(n,t).cross(bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(xl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Md.getNormalMatrix(e),s=this.coplanarPoint(xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sd=0,Li=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=Ns,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Fs,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vi=new z,vl=new z,qr=new z,$r=new z,or=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vl.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),$r.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qr),o=$r.dot(this.direction),l=-$r.dot(qr),c=$r.lengthSq(),u=Math.abs(1-a*a),d,h,m,x;if(u>0)if(d=a*l-o,h=a*o-l,x=r*u,d>=0)if(h>=-x)if(h<=x){let y=1/u;d*=y,h*=y,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vl).addScaledVector(qr,h),m}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,m=e.z-a.z,x=t.x-a.x,y=t.y-a.y,f=t.z-a.z,g=n.x-a.x,S=n.y-a.y,E=n.z-a.z,A=Math.abs(l),T=Math.abs(c),M=Math.abs(u),p,b,L,R,B,X,U,V,$,k,F,Y;if(A>=T&&A>=M?(L=l,X=d,$=x,Y=g,l>=0?(p=c,b=u,R=h,B=m,U=y,V=f,k=S,F=E):(p=u,b=c,R=m,B=h,U=f,V=y,k=E,F=S)):T>=M?(L=c,X=h,$=y,Y=S,c>=0?(p=u,b=l,R=m,B=d,U=f,V=x,k=E,F=g):(p=l,b=u,R=d,B=m,U=x,V=f,k=g,F=E)):(L=u,X=m,$=f,Y=E,u>=0?(p=l,b=c,R=d,B=h,U=x,V=y,k=g,F=S):(p=c,b=l,R=h,B=d,U=y,V=x,k=S,F=g)),L===0)return null;let I=p/L,O=b/L,Q=1/L,ne=R-I*X,ke=B-O*X,Z=U-I*$,le=V-O*$,xe=k-I*Y,Ce=F-O*Y,he=xe*le-Ce*Z,Le=ne*Ce-ke*xe,Qe=Z*ke-le*ne;if(s){if(he<0||Le<0||Qe<0)return null}else if((he<0||Le<0||Qe<0)&&(he>0||Le>0||Qe>0))return null;let Ue=he+Le+Qe;if(Ue===0)return null;let ot=Q*(he*X+Le*$+Qe*Y);return(Ue>0?ot<0:ot>0)?null:this.at(ot/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ta=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eu=new At,Zi=new or,Yr=new ji,tu=new z,Zr=new z,Jr=new z,Kr=new z,nu=new z,iu=new z,su=new z,jr=new qe,Qr=new qe,ea=new qe,_l=new xt,ta=new xt,ru=new z,na=new z,Nt=class extends Gn{constructor(e=new Xt,t=new Ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ta.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(_l.fromBufferAttribute(a[c],t),o?ta.addScaledVector(_l,d):ta.addScaledVector(_l.sub(n),d))}n.add(ta)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(Yr.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Yr,tu)===null||Zi.origin.distanceToSquared(tu)>(e.far-e.near)**2))&&(eu.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(eu),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let f=h[x],g=a[f.materialIndex],S=Math.max(f.start,m.start),E=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let A=S,T=E;A<T;A+=3){let M=o.getX(A),p=o.getX(A+1),b=o.getX(A+2);s=ia(this,g,e,n,c,u,d,M,p,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let f=x,g=y;f<g;f+=3){let S=o.getX(f),E=o.getX(f+1),A=o.getX(f+2);s=ia(this,a,e,n,c,u,d,S,E,A),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let f=h[x],g=a[f.materialIndex],S=Math.max(f.start,m.start),E=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let A=S,T=E;A<T;A+=3){let M=A,p=A+1,b=A+2;s=ia(this,g,e,n,c,u,d,M,p,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let f=x,g=y;f<g;f+=3){let S=f,E=f+1,A=f+2;s=ia(this,a,e,n,c,u,d,S,E,A),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function wd(i,e,t,n,s,r,a,o){let l;if(e.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(na);return c<t.near||c>t.far?null:{distance:c,point:na.clone(),object:i}}function ia(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zr),i.getVertexAttribute("position",l,Jr),i.getVertexAttribute("position",c,Kr);let u=wd(i,e,t,n,Zr,Jr,Kr,ru);if(u){let d=new z;ar.getBarycoord(ru,Zr,Jr,Kr,d),s&&(i.getVertexAttribute("uv",o,jr),i.getVertexAttribute("uv",l,Qr),i.getVertexAttribute("uv",c,ea),u.uv=new qe().addScaledVector(jr,d.x).addScaledVector(Qr,d.y).addScaledVector(ea,d.z)),r&&(i.getVertexAttribute("uv1",o,jr),i.getVertexAttribute("uv1",l,Qr),i.getVertexAttribute("uv1",c,ea),u.uv1=new qe().addScaledVector(jr,d.x).addScaledVector(Qr,d.y).addScaledVector(ea,d.z)),a&&(i.getVertexAttribute("normal",o,nu),i.getVertexAttribute("normal",l,iu),i.getVertexAttribute("normal",c,su),u.normal=new z().addScaledVector(nu,d.x).addScaledVector(iu,d.y).addScaledVector(su,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};ar.getNormal(Zr,Jr,Kr,h.normal),u.face=h,u.barycoord=d}return u}var Ea=class extends hn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Dt,u=Dt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ji=new ji,Ad=new qe(.5,.5),sa=new z,Qi=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],x=r[8],y=r[9],f=r[10],g=r[11],S=r[12],E=r[13],A=r[14],T=r[15];if(s[0].setComponents(c-a,m-u,g-x,T-S).normalize(),s[1].setComponents(c+a,m+u,g+x,T+S).normalize(),s[2].setComponents(c+o,m+d,g+y,T+E).normalize(),s[3].setComponents(c-o,m-d,g-y,T-E).normalize(),n)s[4].setComponents(l,h,f,A).normalize(),s[5].setComponents(c-l,m-h,g-f,T-A).normalize();else if(s[4].setComponents(c-l,m-h,g-f,T-A).normalize(),t===In)s[5].setComponents(c+l,m+h,g+f,T+A).normalize();else if(t===nr)s[5].setComponents(l,h,f,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=Ad.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sa.x=s.normal.x>0?e.max.x:e.min.x,sa.y=s.normal.y>0?e.max.y:e.min.y,sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},au=new At,Ca=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(au,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ra=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ou=new At,El=new or,ra=new ji,aa=new z,es=class extends Gn{constructor(e=new Xt,t=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;ou.copy(s).invert(),El.copy(e.ray).applyMatrix4(ou);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=h,y=m;x<y;x++){let f=c.getX(x);aa.fromBufferAttribute(d,f),lu(aa,f,l,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=h,y=m;x<y;x++)aa.fromBufferAttribute(d,x),lu(aa,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lu(i,e,t,n,s,r,a){let o=El.distanceSqToPoint(i);if(o<t){let l=new z;El.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var lr=class extends hn{constructor(e=[],t=Mi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var bi=class extends hn{constructor(e,t,n=Wn,s,r,a,o=Dt,l=Dt,c,u=ti,d=1){if(u!==ti&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cr=class extends bi{constructor(e,t=Wn,n=Mi,s,r,a=Dt,o=Dt,l,c=ti){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ur=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Di=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2));function x(y,f,g,S,E,A,T,M,p,b,L){let R=A/p,B=T/b,X=A/2,U=T/2,V=M/2,$=p+1,k=b+1,F=0,Y=0,I=new z;for(let O=0;O<k;O++){let Q=O*B-U;for(let ne=0;ne<$;ne++){let ke=ne*R-X;I[y]=ke*S,I[f]=Q*E,I[g]=V,c.push(I.x,I.y,I.z),I[y]=0,I[f]=0,I[g]=M>0?1:-1,u.push(I.x,I.y,I.z),d.push(ne/p),d.push(1-O/b),F+=1}}for(let O=0;O<b;O++)for(let Q=0;Q<p;Q++){let ne=h+Q+$*O,ke=h+Q+$*(O+1),Z=h+(Q+1)+$*(O+1),le=h+(Q+1)+$*O;l.push(ne,ke,le),l.push(ke,Z,le),Y+=6}o.addGroup(m,Y,L),m+=Y,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,m=(a-u)/h;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new qe:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new At;for(let m=0;m<=e;m++){let x=m/e;s[m]=this.getTangentAt(x,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(dt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,x))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(dt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],m*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function rc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,m*=u,s(a,o,h,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var cu=new z,uu=new z,yl=new rc,bl=new rc,Ml=new rc,hr=class extends Pa{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(uu.subVectors(s[0],s[1]).add(s[0]),c=uu);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(cu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=cu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),m),y=Math.pow(d.distanceToSquared(h),m),f=Math.pow(h.distanceToSquared(u),m);y<1e-4&&(y=1),x<1e-4&&(x=y),f<1e-4&&(f=y),yl.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,x,y,f),bl.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,x,y,f),Ml.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,x,y,f)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),bl.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Ml.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(yl.calc(l),bl.calc(l),Ml.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var $t=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,m=[],x=[],y=[],f=[];for(let g=0;g<u;g++){let S=g*h-a;for(let E=0;E<c;E++){let A=E*d-r;x.push(A,-S,0),y.push(0,0,1),f.push(E/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let E=S+c*g,A=S+c*(g+1),T=S+1+c*(g+1),M=S+1+c*g;m.push(E,A,M),m.push(A,T,M)}this.setIndex(m),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function as(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(hu(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=as(i[t]);for(let s in n)e[s]=n[s]}return e}function hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Td(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ac(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Ku={clone:as,merge:dn},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=Td(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new at().setHex(s.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new At().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ia=class extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var La=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Al:r=e,o=2*t-n;break;case Tl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Al:a=e,l=2*n-t;break;case Tl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),y=x*x,f=y*x,g=-h*f+2*h*y-h*x,S=(1+h)*f+(-1.5-2*h)*y+(-.5+h)*x+1,E=(-1-m)*f+(1.5+m)*y+.5*x,A=m*f-m*y;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+S*a[c+T]+E*a[l+T]+A*a[d+T];return r}},Ua=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Fa=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oa=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(n-t)/(s-t),y=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*x;return r}let h=o*2,m=e-1;for(let x=0;x!==o;++x){let y=a[c+x],f=a[l+x],g=m*h+x*2,S=d[g],E=d[g+1],A=e*h+x*2,T=u[A],M=u[A+1],p=Pd(n,t,S,T,s);r[x]=ju(p,y,E,M,f)}return r}};function ju(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Rd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Pd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ju(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Rd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oa(e.settings)&&(n.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break;case Sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oa(this.settings)&&(du(this.settings.inTangents,e),du(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oa(this.settings)&&(fu(this.settings.inTangents,e),fu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&id(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,m=d+n;for(let x=0;x!==n;++x){let y=t[d+x];if(y!==t[h+x]||y!==t[m+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=ba;var Ui=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=er;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="color";var za=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="number";var ka=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=er;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="vector";var Ga=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],x=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qu=new Ga,Ha=class{constructor(e){this.manager=e!==void 0?e:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var la=new z,ca=new ii,jn=new z,fr=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(la,ca,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ri=new z,pu=new qe,mu=new qe,mn=class extends fr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ts=class extends fr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ns=class extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ms=-90,Ss=1,Ls=class extends Gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Ms,Ss,e,t);s.layers=this.layers,this.add(s);let r=new mn(Ms,Ss,e,t);r.layers=this.layers,this.add(r);let a=new mn(Ms,Ss,e,t);a.layers=this.layers,this.add(a);let o=new mn(Ms,Ss,e,t);o.layers=this.layers,this.add(o);let l=new mn(Ms,Ss,e,t);l.layers=this.layers,this.add(l);let c=new mn(Ms,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Wa=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var oc="\\[\\]\\.:\\/",Id=new RegExp("["+oc+"]","g"),lc="[^"+oc+"]",Ld="[^"+oc.replace("\\.","")+"]",Dd=/((?:WC+[\/:])*)/.source.replace("WC",lc),Nd=/(WCOD+)?/.source.replace("WCOD",Ld),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),Fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),Od=new RegExp("^"+Dd+Nd+Ud+Fd+"$"),Bd=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],Cl=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(e){let t=Od.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(n)||ua.includes(t.objectIndex)||ua.includes(s)||ua.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Cl;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);var pc=class pc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};pc.prototype.isMatrix2=!0;var Rl=pc;function cc(i,e,t,n){let s=zd(n);switch(t){case Zl:return i*e;case Kl:return i*e/s.components*s.byteLength;case Ja:return i*e/s.components*s.byteLength;case ki:return i*e*2/s.components*s.byteLength;case Ka:return i*e*2/s.components*s.byteLength;case Jl:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case ja:return i*e*4/s.components*s.byteLength;case xr:case vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _r:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:case no:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case to:return Math.max(i,8)*Math.max(e,8)/2;case io:case so:case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case br:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wo:case Ao:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eo:case Co:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mr:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zd(i){switch(i){case Rn:case Xl:return{byteLength:1,components:1};case Os:case ql:case Xn:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case Wn:case $a:case _n:return{byteLength:4,components:1};case $l:case Yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $d(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let x=1;x<h.length;x++){let y=h[m],f=h[x];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++m,h[m]=f)}h.length=m+1;for(let x=0,y=h.length;x<y;x++){let f=h[x];i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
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
#endif`,tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vf=`#define PI 3.141592653589793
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
} // validated`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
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
}`,Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kf=`#ifdef USE_ANISOTROPY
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
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,qf=`uniform sampler2D dfgLUT;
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
}`,$f=`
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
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
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`#ifdef USE_MORPHTARGETS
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
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xp=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform float backgroundBlurriness;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,hm=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,bm=`#define TOON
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
}`,Mm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Am=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Em=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Yd,alphahash_pars_fragment:Zd,alphamap_fragment:Jd,alphamap_pars_fragment:Kd,alphatest_fragment:jd,alphatest_pars_fragment:Qd,aomap_fragment:ef,aomap_pars_fragment:tf,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:hf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:xf,common:vf,defaultnormal_vertex:_f,displacementmap_pars_vertex:yf,displacementmap_vertex:bf,emissivemap_fragment:Mf,emissivemap_pars_fragment:Sf,colorspace_fragment:wf,colorspace_pars_fragment:Af,envmap_fragment:Tf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:Cf,envmap_pars_vertex:Rf,envmap_physical_pars_fragment:kf,envmap_vertex:Pf,fog_vertex:If,fog_pars_vertex:Lf,fog_fragment:Df,fog_pars_fragment:Nf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Ff,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Bf,lights_pars_begin:zf,lights_toon_fragment:Vf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Hf,lights_phong_pars_fragment:Wf,lights_physical_fragment:Xf,lights_physical_pars_fragment:qf,lights_fragment_begin:$f,lights_fragment_maps:Yf,lights_fragment_end:Zf,lightprobes_pars_fragment:Jf,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:Qf,logdepthbuf_vertex:ep,map_fragment:tp,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphinstance_vertex:op,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:up,morphtarget_vertex:hp,normal_fragment_begin:dp,normal_fragment_maps:fp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:yp,iridescence_pars_fragment:bp,opaque_fragment:Mp,packing:Sp,premultiplied_alpha_fragment:wp,project_vertex:Ap,dithering_fragment:Tp,dithering_pars_fragment:Ep,roughnessmap_fragment:Cp,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Lp,shadowmask_pars_fragment:Dp,skinbase_vertex:Np,skinning_pars_vertex:Up,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:Bp,specularmap_pars_fragment:zp,tonemapping_fragment:kp,tonemapping_pars_fragment:Vp,transmission_fragment:Gp,transmission_pars_fragment:Hp,uv_pars_fragment:Wp,uv_pars_vertex:Xp,uv_vertex:qp,worldpos_vertex:$p,background_vert:Yp,background_frag:Zp,backgroundCube_vert:Jp,backgroundCube_frag:Kp,cube_vert:jp,cube_frag:Qp,depth_vert:em,depth_frag:tm,distance_vert:nm,distance_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:am,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:um,meshlambert_frag:hm,meshmatcap_vert:dm,meshmatcap_frag:fm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:xm,meshphysical_vert:vm,meshphysical_frag:_m,meshtoon_vert:ym,meshtoon_frag:bm,points_vert:Mm,points_frag:Sm,shadow_vert:wm,shadow_frag:Am,sprite_vert:Tm,sprite_frag:Em},Tr=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:is});r.uniforms.tEquirect.value=t;let a=new Nt(s,r),o=t.minFilter;return t.minFilter===ss&&(t.minFilter=nn),new Ls(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Do=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new Nt(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=th(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function No(i,e,t){return new Tr(i,{minFilter:ss,generateMipmaps:e,type:Xn,colorSpace:yi,depthBuffer:t})}function zs(i,e,t){return new Ln({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:gn,blending:is,depthTest:!1,depthWrite:!1})}function eh(i){return zs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function th(i){return zs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cm=256,nh=256,Rm=512,xc=class{constructor(e){this._cubeMapGenerator=new Do(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Po(6/r),16),Cm),o=Math.min(2*a,nh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=No(a,!1,!1),n.texture.minFilter=nn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Pm());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Mi||e.mapping===zi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Po(s),nh),Rm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=No(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Pm(){return zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ci={basic:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:dn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:dn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new at(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:dn([we.points,we.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:dn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:dn([we.common,we.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:dn([we.sprite,we.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:dn([we.common,we.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:dn([we.lights,we.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ci.physical={uniforms:dn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Io={r:0,b:0,g:0},Im=new At,Mh=new Je;Mh.set(-1,0,0,0,1,0,0,0,1);function Lm(i,e,t,n,s,r){let a=new at(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,m=new WeakMap,x=null;function y(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let p=M.mapping;(p===Mi||p===zi||p===mr||p===gr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(T):M=e.get(M)}return M}function f(T){let M=T.background,p=m.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(T,p));let b=T.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==b){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new xc(i)),p.renderTarget=x.fromTexture(M,b,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(T){let M=!1,p=y(T);p===null?E(a,o):p&&p.isColor&&(E(p,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,M){let p=y(M);p&&p.isCubeTexture?(c===void 0&&(c=new Nt(new Di(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:as(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mh),c.material.toneMapped=gt.getTransfer(p.colorSpace)!==Mt,(u!==p||d!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Nt(new $t(2,2),new Ln({name:"BackgroundMaterial",uniforms:as(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=gt.getTransfer(p.colorSpace)!==Mt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,M){T.getRGB(Io,ac(i)),t.buffers.color.setClear(Io.r,Io.g,Io.b,M,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:g,addToRenderList:S,dispose:A}}function Dm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(B,X,U,V,$){let k=!1,F=d(B,V,U,X);r!==F&&(r=F,c(r.object)),k=m(B,V,U,$),k&&x(B,V,U,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,A(B,X,U,V),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function d(B,X,U,V){let $=V.wireframe===!0,k=n[X.id];k===void 0&&(k={},n[X.id]=k);let F=B.isInstancedMesh===!0?B.id:0,Y=k[F];Y===void 0&&(Y={},k[F]=Y);let I=Y[U.id];I===void 0&&(I={},Y[U.id]=I);let O=I[$];return O===void 0&&(O=h(l()),I[$]=O),O}function h(B){let X=[],U=[],V=[];for(let $=0;$<t;$++)X[$]=0,U[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:U,attributeDivisors:V,object:B,attributes:{},index:null}}function m(B,X,U,V){let $=r.attributes,k=X.attributes,F=0,Y=U.getAttributes();for(let I in Y)if(Y[I].location>=0){let Q=$[I],ne=k[I];if(ne===void 0&&(I==="instanceMatrix"&&B.instanceMatrix&&(ne=B.instanceMatrix),I==="instanceColor"&&B.instanceColor&&(ne=B.instanceColor)),Q===void 0||Q.attribute!==ne||ne&&Q.data!==ne.data)return!0;F++}return r.attributesNum!==F||r.index!==V}function x(B,X,U,V){let $={},k=X.attributes,F=0,Y=U.getAttributes();for(let I in Y)if(Y[I].location>=0){let Q=k[I];Q===void 0&&(I==="instanceMatrix"&&B.instanceMatrix&&(Q=B.instanceMatrix),I==="instanceColor"&&B.instanceColor&&(Q=B.instanceColor));let ne={};ne.attribute=Q,Q&&Q.data&&(ne.data=Q.data),$[I]=ne,F++}r.attributes=$,r.attributesNum=F,r.index=V}function y(){let B=r.newAttributes;for(let X=0,U=B.length;X<U;X++)B[X]=0}function f(B){g(B,0)}function g(B,X){let U=r.newAttributes,V=r.enabledAttributes,$=r.attributeDivisors;U[B]=1,V[B]===0&&(i.enableVertexAttribArray(B),V[B]=1),$[B]!==X&&(i.vertexAttribDivisor(B,X),$[B]=X)}function S(){let B=r.newAttributes,X=r.enabledAttributes;for(let U=0,V=X.length;U<V;U++)X[U]!==B[U]&&(i.disableVertexAttribArray(U),X[U]=0)}function E(B,X,U,V,$,k,F){F===!0?i.vertexAttribIPointer(B,X,U,$,k):i.vertexAttribPointer(B,X,U,V,$,k)}function A(B,X,U,V){y();let $=V.attributes,k=U.getAttributes(),F=X.defaultAttributeValues;for(let Y in k){let I=k[Y];if(I.location>=0){let O=$[Y];if(O===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(O=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(O=B.instanceColor)),O!==void 0){let Q=O.normalized,ne=O.itemSize,ke=e.get(O);if(ke===void 0)continue;let Z=ke.buffer,le=ke.type,xe=ke.bytesPerElement,Ce=le===i.INT||le===i.UNSIGNED_INT||O.gpuType===$a;if(O.isInterleavedBufferAttribute){let he=O.data,Le=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Qe=O.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ue=0;Ue<I.locationSize;Ue++)g(I.location+Ue,he.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ue=0;Ue<I.locationSize;Ue++)f(I.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ue=0;Ue<I.locationSize;Ue++)E(I.location+Ue,ne/I.locationSize,le,Q,Le*xe,(Qe+ne/I.locationSize*Ue)*xe,Ce)}else{if(O.isInstancedBufferAttribute){for(let he=0;he<I.locationSize;he++)g(I.location+he,O.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let he=0;he<I.locationSize;he++)f(I.location+he);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let he=0;he<I.locationSize;he++)E(I.location+he,ne/I.locationSize,le,Q,ne*xe,ne/I.locationSize*he*xe,Ce)}}else if(F!==void 0){let Q=F[Y];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(I.location,Q);break;case 3:i.vertexAttrib3fv(I.location,Q);break;case 4:i.vertexAttrib4fv(I.location,Q);break;default:i.vertexAttrib1fv(I.location,Q)}}}}S()}function T(){L();for(let B in n){let X=n[B];for(let U in X){let V=X[U];for(let $ in V){let k=V[$];for(let F in k)u(k[F].object),delete k[F];delete V[$]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let X=n[B.id];for(let U in X){let V=X[U];for(let $ in V){let k=V[$];for(let F in k)u(k[F].object),delete k[F];delete V[$]}}delete n[B.id]}function p(B){for(let X in n){let U=n[X];for(let V in U){let $=U[V];if($[B.id]===void 0)continue;let k=$[B.id];for(let F in k)u(k[F].object),delete k[F];delete $[B.id]}}}function b(B){for(let X in n){let U=n[X],V=B.isInstancedMesh===!0?B.id:0,$=U[V];if($!==void 0){for(let k in $){let F=$[k];for(let Y in F)u(F[Y].object),delete F[Y];delete $[k]}delete U[V],Object.keys(U).length===0&&delete n[X]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:f,disableUnusedAttributes:S}}function Nm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==qn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Rn&&p!==_n&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:A,maxSamples:T,samples:M}}function Fm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let x=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!s||x===null||x.length===0||r&&!f)r?u(null):c();else{let S=r?0:n,E=S*4,A=g.clippingState||null;l.value=A,A=u(x,h,E,m);for(let T=0;T!==E;++T)A[T]=t[T];g.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,m,x){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,x!==!0||f===null){let g=m+y*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(f===null||f.length<g)&&(f=new Float32Array(g));for(let E=0,A=m;E!==y;++E,A+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(f,A),f[A+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var ih=256,Om=3,Bm=20,Sh=256,wh=16,zm=3,km=new z,Vm=new at,Uo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Do(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=km}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Vm));let f=new Ls(n,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=x,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ih,Po(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===zi?this._setSize(e.image.length===0?ih:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=No(e,!1,!1),n=Math.log2(e)-Om;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=No(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gm(),this._integrationMaterial=Hm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-zm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Sh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Gm(){return zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sh}u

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
	`)}function Hm(){return zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wh}},`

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
	`)}function Wm(){return zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bm}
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
	`)}function Xm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===mr||m===gr)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let y=new Tr(x.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,x=m===mr||m===gr,y=m===Mi||m===zi;if(x||y){let f=t.get(h),g=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Uo(i)),f=x?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let S=h.image;return x&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new Uo(i)),f=x?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,m){return m===mr?h.mapping=Mi:m===gr&&(h.mapping=zi),h}function l(h){let m=0,x=6;for(let y=0;y<x;y++)h[y]!==void 0&&m++;return m===x}function c(h){let m=h.target;m.removeEventListener("dispose",c);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function qm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function $m(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(x){let y=x.attributes;for(let f in y)e.update(y[f],i.ARRAY_BUFFER)}function d(x){let y=x.index,f=x.attributes.position,g=0;if(f===void 0)return;let S=y!==null?y.count:f.count-1,E=f.count>=65535?Is:Ps,A=new E(Math.ceil(S/3)*6,1),T=A.array;if(y!==null){let p=y.array;g=y.version;for(let b=0,L=0;b<S;b+=3){let R=p[b+0],B=p[b+1],X=p[b+2];T[L++]=R,T[L++]=B,T[L++]=B,T[L++]=X,T[L++]=X,T[L++]=R}}else{g=f.version;for(let p=0,b=0;p<S;p+=3){let L=p+0,R=p+1,B=p+2;T[b++]=L,T[b++]=R,T[b++]=R,T[b++]=B,T[b++]=B,T[b++]=L}}A.version=g;let M=r.get(x);M&&e.remove(M),r.set(x,A)}function h(x){let y=r.get(x);if(y){let f=x.index;f!==null&&y.version<f.version&&d(x)}else d(x);return r.get(x)}function m(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function Ym(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*a,m),t.update(h,n,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let y=0;for(let f=0;f<m;f++)y+=h[f];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Zm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Jm(i,e,t){let n=new WeakMap,s=new xt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let L=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;m===!0&&(E=1),x===!0&&(E=2),y===!0&&(E=3);let A=o.attributes.position.count*E,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let M=new Float32Array(A*T*4*d),p=new sr(M,A,T,d);p.type=_n,p.needsUpdate=!0;let b=E*4;for(let R=0;R<d;R++){let B=f[R],X=g[R],U=S[R],V=A*T*4*R;for(let $=0;$<B.count;$++){let k=$*b;m===!0&&(s.fromBufferAttribute(B,$),M[V+k+0]=s.x,M[V+k+1]=s.y,M[V+k+2]=s.z,M[V+k+3]=0),x===!0&&(s.fromBufferAttribute(X,$),M[V+k+4]=s.x,M[V+k+5]=s.y,M[V+k+6]=s.z,M[V+k+7]=0),y===!0&&(s.fromBufferAttribute(U,$),M[V+k+8]=s.x,M[V+k+9]=s.y,M[V+k+10]=s.z,M[V+k+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:p,size:new qe(A,T)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Km(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var jm={[Fl]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[zl]:"ACES_FILMIC_TONE_MAPPING",[Vl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function Qm(i,e,t,n,s,r){let a=new En(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Xt;u.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new St([0,2,0,0,2,0],2));let d=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Nt(u,d),m=new ts(-1,1,1,-1,0,1),x=null,y=null,f=!1,g,S=null,E=[],A=!1,T=performance.now();this.setSize=function(M,p){a.setSize(M,p),o!==null&&o.setSize(M,p),l!==null&&l.setSize(M,p);for(let b=0;b<E.length;b++){let L=E[b];L.setSize&&L.setSize(M,p)}},this.setEffects=function(M){E=M,A=E.length>0&&E[0].isRenderPass===!0;let p=a.width,b=a.height;E.length>0&&o===null&&(o=new En(p,b,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new En(p,b,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&E.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new bi(p,b),r===!0&&(c.format=oi,c.type=rs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<E.length;R++){let B=E[R];B.setSize&&B.setSize(p,b),L&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(M,p){if(f||M.toneMapping===ai&&E.length===0)return!1;if(S=p,p!==null){let b=p.width,L=p.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return A===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=ai,!0},this.hasRenderPass=function(){return A},this.end=function(M){M.toneMapping=g,f=!0;let p=performance.now(),b=(p-T)/1e3;T=p;let L=a,R=o;for(let B=0;B<E.length;B++){let X=E[B];X.enabled!==!1&&(X.render(M,R,L,b),X.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(x!==M.outputColorSpace||y!==M.toneMapping){x=M.outputColorSpace,y=M.toneMapping,d.defines={},gt.getTransfer(x)===Mt&&(d.defines.SRGB_TRANSFER="");let B=jm[y];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(S),M.render(h,m),S=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ah=new hn,Th=new bi(1,1),Eh=new cr(1),Ch=new sr,Rh=new Aa,Ph=new lr,sh=[],rh=[],ah=new Float32Array(16),oh=new Float32Array(9),lh=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sh[s];if(r===void 0&&(r=new Float32Array(s),sh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oo(i,e){let t=rh[e];t===void 0&&(t=new Int32Array(e),rh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;lh.set(n),i.uniformMatrix2fv(this.addr,!1,lh),Zt(t,n)}}function rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),Zt(t,n)}}function ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;ah.set(n),i.uniformMatrix4fv(this.addr,!1,ah),Zt(t,n)}}function og(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Bo(i){return i.version===0&&(i.compareFunction=tc,i.needsUpdate=!0),i}function mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bo(Th):r=Ah,t.setTexture2D(e||r,s)}function gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rh,s)}function xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bo(Eh):r=Ph,t.setTextureCube(e||r,s)}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ch,s)}function _g(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return ug;case 5125:return hg;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return vg}}function yg(i,e){i.uniform1fv(this.addr,e)}function bg(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function Mg(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function Sg(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function wg(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ag(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tg(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Eg(i,e){i.uniform1iv(this.addr,e)}function Cg(i,e){i.uniform2iv(this.addr,e)}function Rg(i,e){i.uniform3iv(this.addr,e)}function Pg(i,e){i.uniform4iv(this.addr,e)}function Ig(i,e){i.uniform1uiv(this.addr,e)}function Lg(i,e){i.uniform2uiv(this.addr,e)}function Dg(i,e){i.uniform3uiv(this.addr,e)}function Ng(i,e){i.uniform4uiv(this.addr,e)}function Ug(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bo(Th):a=Ah;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Fg(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Rh,r[a])}function Og(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Bo(Eh):a=Ph;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Bg(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ch,r[a])}function zg(i){switch(i){case 5126:return yg;case 35664:return bg;case 35665:return Mg;case 35666:return Sg;case 35674:return wg;case 35675:return Ag;case 35676:return Tg;case 5124:case 35670:return Eg;case 35667:case 35671:return Cg;case 35668:case 35672:return Rg;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}var vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_g(t.type)}},_c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zg(t.type)}},yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function ch(i,e){i.seq.push(e),i.map[e.id]=e}function kg(i,e,t){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ch(t,c===void 0?new vc(o,i,e):new _c(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new yc(o),ch(t,d)),t=d}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);kg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function uh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Vg=37297,Gg=0;function Hg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var hh=new Je;function Wg(i){gt._getMatrix(hh,gt.workingColorSpace,i);let e=`mat3( ${hh.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case tr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hg(i.getShaderSource(e),o)}else return r}function Xg(i,e){let t=Wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qg={[Fl]:"Linear",[Ol]:"Reinhard",[Bl]:"Cineon",[zl]:"ACESFilmic",[Vl]:"AgX",[Gl]:"Neutral",[kl]:"Custom"};function $g(i,e){let t=qg[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lo=new z;function Yg(){gt.getLuminanceCoefficients(Lo);let i=Lo.x.toFixed(4),e=Lo.y.toFixed(4),t=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function Jg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ar(i){return i!==""}function fh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ph(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(i){return i.replace(jg,Qg)}function Qg(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bc(t)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(i){return i.replace(e0,t0)}function t0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var n0={[pr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function i0(i){return n0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s0={[zi]:"ENVMAP_MODE_REFRACTION"};function r0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":s0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a0={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[Nu]:"ENVMAP_BLENDING_MIX",[Uu]:"ENVMAP_BLENDING_ADD"};function o0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a0[i.combine]||"ENVMAP_BLENDING_NONE"}function l0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=i0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=r0(t),d=o0(t),h=Zg(t),m=Jg(r),x=s.createProgram(),y,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ar).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ar).join(`
`),f.length>0&&(f+=`
`)):(y=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),f=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?ct.tonemapping_pars_fragment:"",t.toneMapping!==ai?$g("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Xg("linearToOutputTexel",t.outputColorSpace),Yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ar).join(`
`)),a=bc(a),a=fh(a,t),a=ph(a,t),o=bc(o),o=fh(o,t),o=ph(o,t),a=mh(a),o=mh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=g+y+a,E=g+f+o,A=uh(s,s.VERTEX_SHADER,S),T=uh(s,s.FRAGMENT_SHADER,E);s.attachShader(x,A),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(R){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(A)||"",U=s.getShaderInfoLog(T)||"",V=B.trim(),$=X.trim(),k=U.trim(),F=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,T);else{let I=dh(s,A,"vertex"),O=dh(s,T,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+I+`
`+O)}else V!==""?Ye("WebGLProgram: Program Info Log:",V):($===""||k==="")&&(Y=!1);Y&&(R.diagnostics={runnable:F,programLog:V,vertexShader:{log:$,prefix:y},fragmentShader:{log:k,prefix:f}})}s.deleteShader(A),s.deleteShader(T),p=new Bs(s,x),b=Kg(s,x)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,Vg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var c0=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sc(e),t.set(e,n)),n}},Sc=class{constructor(e){this.id=c0++,this.code=e,this.usedTimes=0}};function u0(i){return i===ki||i===br||i===Mr}function h0(i,e,t,n,s,r){let a=new rr,o=new Mc,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,b,L,R,B,X){let U=R.fog,V=B.geometry,$=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,F=e.get(p.envMap||$,k),Y=h[p.type],I=n.precision;p.precision!==null&&(I=n.getMaxPrecision(p.precision),I!==p.precision&&Ye("WebGLProgram.getParameters:",p.precision,"not supported, using",I,"instead."));let O=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Q=O!==void 0?O.length:0,ne=0;V.morphAttributes.position!==void 0&&(ne=1),V.morphAttributes.normal!==void 0&&(ne=2),V.morphAttributes.color!==void 0&&(ne=3);let ke,Z,le,xe;if(Y){let Me=ci[Y];ke=Me.vertexShader,Z=Me.fragmentShader}else{ke=p.vertexShader,Z=p.fragmentShader;let Me=o.getVertexShaderStage(p),nt=o.getFragmentShaderStage(p);o.update(p,Me,nt),le=Me.id,xe=nt.id}let Ce=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,Qe=B.isBatchedMesh===!0,Ue=!!p.map,ot=!!p.matcap,me=!!F,ue=me&&F.isPMREMTexture===!0,Te=!!p.aoMap,Ne=!!p.lightMap,et=!!p.bumpMap&&p.wireframe===!1,He=!!p.normalMap,tt=!!p.displacementMap,ye=!!p.emissiveMap,rt=!!p.metalnessMap,ut=!!p.roughnessMap,je=p.anisotropy>0,D=p.clearcoat>0,vt=p.diffuseRoughness>0,We=p.dispersion>0,Se=p.retroreflectivity>0,ie=p.iridescence>0,yt=p.sheen>0,Re=p.transmission>0,De=je&&!!p.anisotropyMap,w=D&&!!p.clearcoatMap,v=D&&!!p.clearcoatNormalMap,G=D&&!!p.clearcoatRoughnessMap,ae=vt&&!!p.diffuseRoughnessMap,te=ie&&!!p.iridescenceMap,de=ie&&!!p.iridescenceThicknessMap,ve=yt&&!!p.sheenColorMap,j=yt&&!!p.sheenRoughnessMap,J=!!p.specularMap,fe=!!p.specularColorMap,Ie=!!p.specularIntensityMap,C=Re&&!!p.transmissionMap,K=Re&&!!p.thicknessMap,re=!!p.gradientMap,ce=!!p.alphaMap,ge=p.alphaTest>0,be=!!p.alphaHash,Ge=!!p.extensions,oe=ai;p.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(oe=i.toneMapping);let st=ue?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Fe={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:ke,fragmentShader:Z,defines:p.defines,customVertexShaderID:le,customFragmentShaderID:xe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:I,batching:Qe,batchingColor:Qe&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ue,matcap:ot,envMap:me,envMapMode:me&&F.mapping,envMapPMREM:ue,envMapMaxLod:ue?st.length-1:null,envMapSize:ue?st[0].width:null,aoMap:Te,lightMap:Ne,bumpMap:et,normalMap:He,displacementMap:tt,emissiveMap:ye,normalMapObjectSpace:He&&p.normalMapType===Bu,normalMapTangentSpace:He&&p.normalMapType===jl,packedNormalMap:He&&p.normalMapType===jl&&u0(p.normalMap.format),metalnessMap:rt,roughnessMap:ut,anisotropy:je,anisotropyMap:De,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:vt,diffuseRoughnessMap:ae,dispersion:We,retroreflection:Se,iridescence:ie,iridescenceMap:te,iridescenceThicknessMap:de,sheen:yt,sheenColorMap:ve,sheenRoughnessMap:j,specularMap:J,specularColorMap:fe,specularIntensityMap:Ie,transmission:Re,transmissionMap:C,thicknessMap:K,gradientMap:re,opaque:p.transparent===!1&&p.blending===Ns&&p.alphaToCoverage===!1,alphaMap:ce,alphaTest:ge,alphaHash:be,combine:p.combine,mapUv:Ue&&m(p.map.channel),aoMapUv:Te&&m(p.aoMap.channel),lightMapUv:Ne&&m(p.lightMap.channel),bumpMapUv:et&&m(p.bumpMap.channel),normalMapUv:He&&m(p.normalMap.channel),displacementMapUv:tt&&m(p.displacementMap.channel),emissiveMapUv:ye&&m(p.emissiveMap.channel),metalnessMapUv:rt&&m(p.metalnessMap.channel),roughnessMapUv:ut&&m(p.roughnessMap.channel),anisotropyMapUv:De&&m(p.anisotropyMap.channel),clearcoatMapUv:w&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:te&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:de&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(p.sheenRoughnessMap.channel),specularMapUv:J&&m(p.specularMap.channel),specularColorMapUv:fe&&m(p.specularColorMap.channel),specularIntensityMapUv:Ie&&m(p.specularIntensityMap.channel),transmissionMapUv:C&&m(p.transmissionMap.channel),thicknessMapUv:K&&m(p.thicknessMap.channel),alphaMapUv:ce&&m(p.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(He||je),vertexNormals:!!V.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(Ue||ce),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||V.attributes.normal===void 0&&He===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ne,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ue&&p.map.isVideoTexture===!0&&gt.getTransfer(p.map.colorSpace)===Mt,decodeVideoTextureEmissive:ye&&p.emissiveMap.isVideoTexture===!0&&gt.getTransfer(p.emissiveMap.colorSpace)===Mt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ot,flipSided:p.side===gn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ge&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&p.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function y(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)b.push(L),b.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(f(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function f(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let b=h[p.type],L;if(b){let R=ci[b];L=Ku.clone(R.uniforms)}else L=p.uniforms;return L}function E(p,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new l0(i,b,p,s),c.push(L),u.set(b,L)),L}function A(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:S,acquireProgram:E,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:M}}function d0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,x,y,f,g){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:m,material:x,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:f,group:g},i[e]=S):(S.id=h.id,S.object=h,S.geometry=m,S.material=x,S.materialVariant=a(h),S.groupOrder=y,S.renderOrder=h.renderOrder,S.z=f,S.group=g),e++,S}function l(h,m,x,y,f,g,S){S.reversedDepth===!0&&(f=-f);let E=o(h,m,x,y,f,g);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):t.push(E)}function c(h,m,x,y,f,g){let S=o(h,m,x,y,f,g);x.transmission>0?n.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function u(h,m){t.length>1&&t.sort(h||f0),n.length>1&&n.sort(m||xh),s.length>1&&s.sort(m||xh)}function d(){for(let h=e,m=i.length;h<m;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function p0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new vh,i.set(n,[a])):s>=r.length?(a=new vh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function m0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new at};break;case"SpotLight":t={position:new z,direction:new z,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function g0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var x0=0;function v0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _0(i){let e=new m0,t=g0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new At,a=new At;function o(c){let u=0,d=0,h=0,m=0,x=0,y=0,f=0,g=0,S=0,E=0,A=0,T=0,M=0,p=0,b=0,L=0;c.sort(v0);for(let B=0,X=c.length;B<X;B++){let U=c[B],V=U.color,$=U.intensity,k=U.distance,F=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ki?F=U.shadow.map.texture:F=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=V.r*$,d+=V.g*$,h+=V.b*$;else if(U.isSunLight){let Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let I=U.shadow,O=t.get(U);O.shadowIntensity=I.intensity,O.shadowBias=I.bias,O.shadowNormalBias=I.normalBias,O.shadowRadius=I.radius,O.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[x]=O,n.sunShadowMap[x]=F;let Q=I.getViewportCount();for(let ne=0;ne<Q;ne++)n.sunShadowMatrix[y+ne]=I.getMatrix(ne),n.sunShadowCascade[y+ne]=I._cascadeData[ne];y+=Q,x++}n.sun[m]=Y,m++}else if(U.isDirectionalLight){let Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let I=U.shadow,O=t.get(U);O.shadowIntensity=I.intensity,O.shadowBias=I.bias,O.shadowNormalBias=I.normalBias,O.shadowRadius=I.radius,O.shadowMapSize=I.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=U.shadow.matrix,T++}n.directional[f]=Y,f++}else if(U.isSpotLight){let Y=e.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(V).multiplyScalar($),Y.distance=k,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,n.spot[S]=Y;let I=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,I.updateMatrices(U),U.castShadow&&L++),n.spotLightMatrix[S]=I.matrix,U.castShadow){let O=t.get(U);O.shadowIntensity=I.intensity,O.shadowBias=I.bias,O.shadowNormalBias=I.normalBias,O.shadowRadius=I.radius,O.shadowMapSize=I.mapSize,n.spotShadow[S]=O,n.spotShadowMap[S]=F,p++}S++}else if(U.isRectAreaLight){let Y=e.get(U);Y.color.copy(V).multiplyScalar($),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=Y,E++}else if(U.isPointLight){let Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let I=U.shadow,O=t.get(U);O.shadowIntensity=I.intensity,O.shadowBias=I.bias,O.shadowNormalBias=I.normalBias,O.shadowRadius=I.radius,O.shadowMapSize=I.mapSize,O.shadowCameraNear=I.camera.near,O.shadowCameraFar=I.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=U.shadow.matrix,M++}n.point[g]=Y,g++}else if(U.isHemisphereLight){let Y=e.get(U);Y.skyColor.copy(U.color).multiplyScalar($),Y.groundColor.copy(U.groundColor).multiplyScalar($),n.hemi[A]=Y,A++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==m||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==E||R.hemiLength!==A||R.numSunShadows!==x||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==p||R.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=f,n.spot.length=S,n.rectArea.length=E,n.point.length=g,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,R.sunLength=m,R.directionalLength=f,R.pointLength=g,R.spotLength=S,R.rectAreaLength=E,R.hemiLength=A,R.numSunShadows=x,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=p,R.numSpotMaps=b,n.version=x0++)}function l(c,u){let d=0,h=0,m=0,x=0,y=0,f=0,g=u.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let A=c[S];if(A.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(g),d++}else if(A.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(A.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),x++}else if(A.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(g),m++}else if(A.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function _h(i){let e=new _0(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function y0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new _h(i),e.set(s,[o])):r>=a.length?(o=new _h(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M0=`uniform sampler2D shadow_pass;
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
}`,S0=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],w0=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],yh=new At,wr=new z,gc=new z;function A0(i,e,t){let n=new Qi,s=new qe,r=new qe,a=new xt,o=new La,l=new Da,c={},u=t.maxTextureSize,d={[Oi]:gn,[gn]:Oi,[Ot]:Ot},h=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:b0,fragmentShader:M0}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let x=new Xt;x.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Nt(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let g=this.type;this.render=function(M,p,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===vu&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),X=i.state;X.setBlending(is),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let U=g!==this.type;U&&p.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach($=>$.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,$=M.length;V<$;V++){let k=M[V],F=k.shadow;if(F===void 0){Ye("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Y=F.getFrameExtents();s.multiply(Y),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,F.mapSize.y=r.y));let I=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=I,F.map===null||U===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ds){if(k.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new En(s.x,s.y,{format:ki,type:Xn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new bi(s.x,s.y,_n),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=ti,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Dt,F.map.depthTexture.magFilter=Dt}else k.isPointLight?(F.map=new Tr(s.x),F.map.depthTexture=new cr(s.x,Wn)):(F.map=new En(s.x,s.y),F.map.depthTexture=new bi(s.x,s.y,Wn)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=ti,this.type===pr?(F.map.depthTexture.compareFunction=I?ec:Ql,F.map.depthTexture.minFilter=nn,F.map.depthTexture.magFilter=nn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Dt,F.map.depthTexture.magFilter=Dt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let O=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,b);let Q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let ne=0;ne<O;ne++){let ke=F.getCamera(ne);if(k.isPointLight){let Z=F.camera,le=F.matrix,xe=k.distance||Z.far;xe!==Z.far&&(Z.far=xe,Z.updateProjectionMatrix()),wr.setFromMatrixPosition(k.matrixWorld),Z.position.copy(wr),gc.copy(Z.position),gc.add(S0[ne]),Z.up.copy(w0[ne]),Z.lookAt(gc),Z.updateMatrixWorld(),le.makeTranslation(-wr.x,-wr.y,-wr.z),yh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(yh,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(F.map),i.clear());let Z=F.getViewport(ne);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),X.viewport(a)}n=F.getFrustum(ne),A(p,b,ke,k,Q,this.type)}F.isPointLightShadow!==!0&&this.type===Ds&&S(F,b),F.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(L,R,B)};function S(M,p){let b=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new En(s.x,s.y,{format:ki,type:Xn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(p,null,b,h,y,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(p,null,b,m,y,null)}function E(M,p,b,L){let R=null,B=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)R=B;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let X=R.uuid,U=p.uuid,V=c[X];V===void 0&&(V={},c[X]=V);let $=V[U];$===void 0&&($=R.clone(),V[U]=$,p.addEventListener("dispose",T)),R=$}if(R.visible=p.visible,R.wireframe=p.wireframe,L===Ds?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let X=i.properties.get(R);X.light=b}return R}function A(M,p,b,L,R,B){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===Ds)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let V=e.update(M),$=M.material;if(Array.isArray($)){let k=V.groups;for(let F=0,Y=k.length;F<Y;F++){let I=k[F],O=$[I.materialIndex];if(O&&O.visible){let Q=E(M,O,L,B);M.onBeforeShadow(i,M,p,b,V,Q,I),i.renderBufferDirect(b,null,V,Q,M,I),M.onAfterShadow(i,M,p,b,V,Q,I)}}}else if($.visible){let k=E(M,$,L,B);M.onBeforeShadow(i,M,p,b,V,k,null),i.renderBufferDirect(b,null,V,k,M,null),M.onAfterShadow(i,M,p,b,V,k,null)}}let U=M.children;for(let V=0,$=U.length;V<$;V++)A(U[V],p,b,L,R,B)}function T(M){M.target.removeEventListener("dispose",T);for(let b in c){let L=c[b],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function T0(i,e){function t(){let C=!1,K=new xt,re=null,ce=new xt(0,0,0,0);return{setMask:function(ge){re!==ge&&!C&&(i.colorMask(ge,ge,ge,ge),re=ge)},setLocked:function(ge){C=ge},setClear:function(ge,be,Ge,oe,st){st===!0&&(ge*=oe,be*=oe,Ge*=oe),K.set(ge,be,Ge,oe),ce.equals(K)===!1&&(i.clearColor(ge,be,Ge,oe),ce.copy(K))},reset:function(){C=!1,re=null,ce.set(-1,0,0,0)}}}function n(){let C=!1,K=!1,re=null,ce=null,ge=null;return{setReversed:function(be){if(K!==be){let Ge=e.get("EXT_clip_control");be?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),K=be;let oe=ge;ge=null,this.setClear(oe)}},getReversed:function(){return K},setTest:function(be){be?he(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(be){re!==be&&!C&&(i.depthMask(be),re=be)},setFunc:function(be){if(K&&(be=Zu[be]),ce!==be){switch(be){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=be}},setLocked:function(be){C=be},setClear:function(be){ge!==be&&(ge=be,K&&(be=1-be),i.clearDepth(be))},reset:function(){C=!1,re=null,ce=null,ge=null,K=!1}}}function s(){let C=!1,K=null,re=null,ce=null,ge=null,be=null,Ge=null,oe=null,st=null;return{setTest:function(Fe){C||(Fe?he(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Fe){K!==Fe&&!C&&(i.stencilMask(Fe),K=Fe)},setFunc:function(Fe,Me,nt){(re!==Fe||ce!==Me||ge!==nt)&&(i.stencilFunc(Fe,Me,nt),re=Fe,ce=Me,ge=nt)},setOp:function(Fe,Me,nt){(be!==Fe||Ge!==Me||oe!==nt)&&(i.stencilOp(Fe,Me,nt),be=Fe,Ge=Me,oe=nt)},setLocked:function(Fe){C=Fe},setClear:function(Fe){st!==Fe&&(i.clearStencil(Fe),st=Fe)},reset:function(){C=!1,K=null,re=null,ce=null,ge=null,be=null,Ge=null,oe=null,st=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},m=new WeakMap,x=[],y=null,f=!1,g=null,S=null,E=null,A=null,T=null,M=null,p=null,b=new at(0,0,0),L=0,R=!1,B=null,X=null,U=null,V=null,$=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Y=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(I)[1]),F=Y>=1):I.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),F=Y>=2);let O=null,Q={},ne=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),Z=new xt().fromArray(ne),le=new xt().fromArray(ke);function xe(C,K,re,ce){let ge=new Uint8Array(4),be=i.createTexture();i.bindTexture(C,be),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<re;Ge++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(K+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return be}let Ce={};Ce[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(As),He(!1),tt(Pl),he(i.CULL_FACE),Ne(is);function he(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Le(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Qe(C,K){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===K&&h[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),h[i.DRAW_FRAMEBUFFER]=K,h[i.READ_FRAMEBUFFER]=K,!0):h[C]===K?!1:(i.bindFramebuffer(C,K),h[C]=K,!0)}function Ue(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function ot(C,K){let re=x,ce=!1;if(C){re=m.get(K),re===void 0&&(re=[],m.set(K,re));let ge=C.textures;if(re.length!==ge.length||re[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ge=ge.length;be<Ge;be++)re[be]=i.COLOR_ATTACHMENT0+be;re.length=ge.length,ce=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ce=!0);ce&&i.drawBuffers(re)}function me(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let ue={[Hn]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[yu]:i.FUNC_REVERSE_SUBTRACT};ue[bu]=i.MIN,ue[Mu]=i.MAX;let Te={[Us]:i.ZERO,[Dn]:i.ONE,[Su]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[Ru]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[Au]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[Fs]:i.ONE_MINUS_SRC_ALPHA,[Cu]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Pu]:i.CONSTANT_COLOR,[Iu]:i.ONE_MINUS_CONSTANT_COLOR,[Lu]:i.CONSTANT_ALPHA,[Du]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(C,K,re,ce,ge,be,Ge,oe,st,Fe){if(C===is){f===!0&&(Le(i.BLEND),f=!1);return}if(f===!1&&(he(i.BLEND),f=!0),C!==Bi){if(C!==g||Fe!==R){if((S!==Hn||T!==Hn)&&(i.blendEquation(i.FUNC_ADD),S=Hn,T=Hn),Fe)switch(C){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",C);break}else switch(C){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",C);break}E=null,A=null,M=null,p=null,b.set(0,0,0),L=0,g=C,R=Fe}return}ge=ge||K,be=be||re,Ge=Ge||ce,(K!==S||ge!==T)&&(i.blendEquationSeparate(ue[K],ue[ge]),S=K,T=ge),(re!==E||ce!==A||be!==M||Ge!==p)&&(i.blendFuncSeparate(Te[re],Te[ce],Te[be],Te[Ge]),E=re,A=ce,M=be,p=Ge),(oe.equals(b)===!1||st!==L)&&(i.blendColor(oe.r,oe.g,oe.b,st),b.copy(oe),L=st),g=C,R=!1}function et(C,K){C.side===Ot?Le(i.CULL_FACE):he(i.CULL_FACE);let re=C.side===gn;K&&(re=!re),He(re),C.blending===Ns&&C.transparent===!1?Ne(is):Ne(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ce=C.stencilWrite;o.setTest(ce),ce&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),rt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(C){B!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),B=C)}function tt(C){C!==gu?(he(i.CULL_FACE),C!==X&&(C===Pl?i.cullFace(i.BACK):C===xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),X=C}function ye(C){C!==U&&(F&&i.lineWidth(C),U=C)}function rt(C,K,re){C?(he(i.POLYGON_OFFSET_FILL),(V!==K||$!==re)&&(V=K,$=re,a.getReversed()&&(K=-K,re=-re),i.polygonOffset(K,re))):Le(i.POLYGON_OFFSET_FILL)}function ut(C){C?he(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function je(C){C===void 0&&(C=i.TEXTURE0+k-1),O!==C&&(i.activeTexture(C),O=C)}function D(C,K,re){re===void 0&&(O===null?re=i.TEXTURE0+k-1:re=O);let ce=Q[re];ce===void 0&&(ce={type:void 0,texture:void 0},Q[re]=ce),(ce.type!==C||ce.texture!==K)&&(O!==re&&(i.activeTexture(re),O=re),i.bindTexture(C,K||Ce[C]),ce.type=C,ce.texture=K)}function vt(){let C=Q[O];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function ie(){try{i.texSubImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function yt(){try{i.texSubImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function w(){try{i.texStorage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function G(){try{i.texImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function ae(){try{i.texImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function te(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function de(C,K){d[C]!==K&&(i.pixelStorei(C,K),d[C]=K)}function ve(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function j(C){le.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),le.copy(C))}function J(C,K){let re=c.get(K);re===void 0&&(re=new WeakMap,c.set(K,re));let ce=re.get(C);ce===void 0&&(ce=i.getUniformBlockIndex(K,C.name),i.uniformBlockBinding(K,ce,ce),re.set(C,ce))}function fe(C,K,re){let ge=c.get(K).get(C);l[ge]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,re),l[ge]=re)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},O=null,Q={},h={},l={},m=new WeakMap,x=[],y=null,f=!1,g=null,S=null,E=null,A=null,T=null,M=null,p=null,b=new at(0,0,0),L=0,R=!1,B=null,X=null,U=null,V=null,$=null,Z.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Le,bindFramebuffer:Qe,getBoundFramebuffer:Ue,drawBuffers:ot,useProgram:me,setBlending:Ne,setMaterial:et,setFlipSided:He,setCullFace:tt,setLineWidth:ye,setPolygonOffset:rt,setScissorTest:ut,activeTexture:je,bindTexture:D,unbindTexture:vt,compressedTexImage2D:We,compressedTexImage3D:Se,texImage2D:G,texImage3D:ae,pixelStorei:de,getParameter:te,updateUBOMapping:J,uniformBlockBinding:fe,texStorage2D:w,texStorage3D:v,texSubImage2D:ie,texSubImage3D:yt,compressedTexSubImage2D:Re,compressedTexSubImage3D:De,scissor:ve,viewport:j,reset:Ie}}function E0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,d=new Set,h,m=new WeakMap,x=new Set,y=new FinalizationRegistry(w=>x.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):ir("canvas")}function S(w,v,G){let ae=1,te=De(w);if((te.width>G||te.height>G)&&(ae=G/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let de=Math.floor(ae*te.width),ve=Math.floor(ae*te.height);h===void 0&&(h=g(de,ve));let j=v?g(de,ve):h;return j.width=de,j.height=ve,j.getContext("2d").drawImage(w,0,0,de,ve),Ye("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+ve+")."),j}else return"data"in w&&Ye("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),w;return w}function E(w){return w.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function A(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,v,G,ae,te,de=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ve;ae&&(ve=e.get("EXT_texture_norm16"),ve||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&ve&&(j=ve.R16_EXT),G===i.SHORT&&ve&&(j=ve.R16_SNORM_EXT)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),v===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&ve&&(j=ve.RG16_EXT),G===i.SHORT&&ve&&(j=ve.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_SHORT&&ve&&(j=ve.RGB16_EXT),G===i.SHORT&&ve&&(j=ve.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),v===i.RGBA){let J=de?tr:gt.getTransfer(te);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=J===Mt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ve&&(j=ve.RGBA16_EXT),G===i.SHORT&&ve&&(j=ve.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function p(w,v){let G;return w?v===null||v===Wn||v===rs?G=i.DEPTH24_STENCIL8:v===_n?G=i.DEPTH32F_STENCIL8:v===Os&&(G=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wn||v===rs?G=i.DEPTH_COMPONENT24:v===_n?G=i.DEPTH_COMPONENT32F:v===Os&&(G=i.DEPTH_COMPONENT16),G}function b(w,v){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Dt&&w.minFilter!==nn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function L(w){let v=new WeakRef(w);n.get(w).__ref=v,x.add(v),y.register(w,v,v)}function R(w){let v=n.get(w).__ref;v!==void 0&&(x.delete(v),y.unregister(v))}function B(w){U(w.target)}function X(w){V(w.target)}function U(w){w.removeEventListener("dispose",B),R(w),k(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function V(w){w.removeEventListener("dispose",X),R(w),Y(w)}function $(){for(let w of x){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?V(v):U(v))}x.clear(),d.clear()}function k(w){let v=n.get(w);if(v.__webglInit===void 0)return;let G=w.source,ae=m.get(G);if(ae){let te=ae[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&F(w),Object.keys(ae).length===0&&m.delete(G)}n.remove(w)}function F(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let G=w.source,ae=m.get(G);delete ae[v.__cacheKey],a.memory.textures--}function Y(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&U(G),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(v.__webglFramebuffer[te]))for(let de=0;de<v.__webglFramebuffer[te].length;de++)i.deleteFramebuffer(v.__webglFramebuffer[te][de]);else i.deleteFramebuffer(v.__webglFramebuffer[te]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[te])}else{if(Array.isArray(v.__webglFramebuffer))for(let te=0;te<v.__webglFramebuffer.length;te++)i.deleteFramebuffer(v.__webglFramebuffer[te]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let te=0;te<v.__webglColorRenderbuffer.length;te++)v.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[te]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=w.textures;for(let te=0,de=ae.length;te<de;te++){let ve=n.get(ae[te]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(ae[te])}n.remove(w)}let I=0;function O(){I=0}function Q(){return I}function ne(w){I=w}function ke(){let w=I;return w>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function Z(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function le(w,v){let G=n.get(w);if(w.isVideoTexture&&yt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let ae=w.image;if(ae===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(G,w,v);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function xe(w,v){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){Ne(G,w,v);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function Ce(w,v){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){Ne(G,w,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function he(w,v){let G=n.get(w);if(w.version>0&&G.__version!==w.version){et(G,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let Le={[ya]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Ts]:i.MIRRORED_REPEAT},Qe={[Dt]:i.NEAREST,[qa]:i.NEAREST_MIPMAP_NEAREST,[Wl]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Fu]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},Ue={[ku]:i.NEVER,[tc]:i.ALWAYS,[Vu]:i.LESS,[Ql]:i.LEQUAL,[Gu]:i.EQUAL,[ec]:i.GEQUAL,[Hu]:i.GREATER,[Wu]:i.NOTEQUAL};function ot(w,v){let G=v.magFilter,ae=v.minFilter;if(v.type===_n&&v.format!==ti&&v.format!==oi&&e.has("OES_texture_float_linear")===!1&&((G!==Dt||ae!==Dt&&ae!==qa)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Dt,ae=ae!==Dt&&ae!==nn&&v.mipmaps.length>0?qa:Dt),i.texParameteri(w,i.TEXTURE_WRAP_S,Le[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Le[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Le[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Qe[G]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Qe[ae]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ue[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Dt||v.minFilter!==Wl&&v.minFilter!==ss||v.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function me(w,v){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",B),L(v));let ae=v.source,te=m.get(ae);te===void 0&&(te={},m.set(ae,te));let de=Z(v);if(de!==w.__cacheKey){te[de]===void 0&&(te[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),te[de].usedTimes++;let ve=te[w.__cacheKey];ve!==void 0&&(te[w.__cacheKey].usedTimes--,ve.usedTimes===0&&F(v)),w.__cacheKey=de,w.__webglTexture=te[de].texture}return G}function ue(w,v,G){return Math.floor(Math.floor(w/G)/v)}function Te(w,v,G,ae){let de=w.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,ae,v.data);else{de.sort((Ie,C)=>Ie.start-C.start);let ve=0;for(let Ie=1;Ie<de.length;Ie++){let C=de[ve],K=de[Ie],re=C.start+C.count,ce=ue(K.start,v.width,4),ge=ue(C.start,v.width,4);K.start<=re+1&&ce===ge&&ue(K.start+K.count-1,v.width,4)===ce?C.count=Math.max(C.count,K.start+K.count-C.start):(++ve,de[ve]=K)}de.length=ve+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ie=0,C=de.length;Ie<C;Ie++){let K=de[Ie],re=Math.floor(K.start/4),ce=Math.ceil(K.count/4),ge=re%v.width,be=Math.floor(re/v.width),Ge=ce,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,ge,be,Ge,oe,G,ae,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function Ne(w,v,G){let ae=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=i.TEXTURE_3D);let te=me(w,v),de=v.source;t.bindTexture(ae,w.__webglTexture,i.TEXTURE0+G);let ve=n.get(de);if(de.version!==ve.__version||te===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let oe=gt.getPrimaries(gt.workingColorSpace),st=v.colorSpace===sn?null:gt.getPrimaries(v.colorSpace),Fe=v.colorSpace===sn||oe===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=S(v.image,!1,s.maxTextureSize);J=Re(v,J);let fe=r.convert(v.format,v.colorSpace),Ie=r.convert(v.type),C=M(v.internalFormat,fe,Ie,v.normalized,v.colorSpace,v.isVideoTexture);ot(ae,v);let K,re=v.mipmaps,ce=v.isVideoTexture!==!0,ge=ve.__version===void 0||te===!0,be=de.dataReady,Ge=b(v,J);if(v.isDepthTexture)C=p(v.format===oi,v.type),ge&&(ce?t.texStorage2D(i.TEXTURE_2D,1,C,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,fe,Ie,null));else if(v.isDataTexture)if(re.length>0){ce&&ge&&t.texStorage2D(i.TEXTURE_2D,Ge,C,re[0].width,re[0].height);for(let oe=0,st=re.length;oe<st;oe++)K=re[oe],ce?be&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,fe,Ie,K.data):t.texImage2D(i.TEXTURE_2D,oe,C,K.width,K.height,0,fe,Ie,K.data);v.generateMipmaps=!1}else ce?(ge&&t.texStorage2D(i.TEXTURE_2D,Ge,C,J.width,J.height),be&&Te(v,J,fe,Ie)):t.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,fe,Ie,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ce&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,C,re[0].width,re[0].height,J.depth);for(let oe=0,st=re.length;oe<st;oe++)if(K=re[oe],v.format!==qn)if(fe!==null)if(ce){if(be)if(v.layerUpdates.size>0){let Fe=cc(K.width,K.height,v.format,v.type);for(let Me of v.layerUpdates){let nt=K.data.subarray(Me*Fe/K.data.BYTES_PER_ELEMENT,(Me+1)*Fe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Me,K.width,K.height,1,fe,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,J.depth,fe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,C,K.width,K.height,J.depth,0,K.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,J.depth,fe,Ie,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,C,K.width,K.height,J.depth,0,fe,Ie,K.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ce&&ge&&t.texStorage2D(i.TEXTURE_2D,Ge,C,re[0].width,re[0].height);for(let oe=0,st=re.length;oe<st;oe++)K=re[oe],v.format!==qn?fe!==null?ce?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,fe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,C,K.width,K.height,0,K.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?be&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,fe,Ie,K.data):t.texImage2D(i.TEXTURE_2D,oe,C,K.width,K.height,0,fe,Ie,K.data)}else if(v.isDataArrayTexture)if(ce){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,C,J.width,J.height,J.depth),be)if(v.layerUpdates.size>0){let oe=cc(J.width,J.height,v.format,v.type);for(let st of v.layerUpdates){let Fe=J.data.subarray(st*oe/J.data.BYTES_PER_ELEMENT,(st+1)*oe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,J.width,J.height,1,fe,Ie,Fe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,Ie,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,fe,Ie,J.data);else if(v.isData3DTexture)ce?(ge&&t.texStorage3D(i.TEXTURE_3D,Ge,C,J.width,J.height,J.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,Ie,J.data)):t.texImage3D(i.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,fe,Ie,J.data);else if(v.isFramebufferTexture){if(ge)if(ce)t.texStorage2D(i.TEXTURE_2D,Ge,C,J.width,J.height);else{let oe=J.width,st=J.height;for(let Fe=0;Fe<Ge;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,C,oe,st,0,fe,Ie,null),oe>>=1,st>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==oe){oe.appendChild(J),d.add(v),oe.onpaint=nt=>{let Ct=nt.changedElements;for(let vn of d)Ct.includes(vn.image)&&(vn.needsUpdate=!0)},oe.requestPaint();return}let st;try{st=oe.getElementImageDefaultSize(J)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;oe.requestPaint();return}let Fe=Math.ceil(st.width),Me=Math.ceil(st.height);if(Fe===0||Me===0)return;(ge||w.__width!==Fe||w.__height!==Me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,Me,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Fe,w.__height=Me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Fe,height:Me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(ce&&ge){let oe=De(re[0]);t.texStorage2D(i.TEXTURE_2D,Ge,C,oe.width,oe.height)}for(let oe=0,st=re.length;oe<st;oe++)K=re[oe],ce?be&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,fe,Ie,K):t.texImage2D(i.TEXTURE_2D,oe,C,fe,Ie,K);v.generateMipmaps=!1}else if(ce){if(ge){let oe=De(J);t.texStorage2D(i.TEXTURE_2D,Ge,C,oe.width,oe.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ie,J)}else t.texImage2D(i.TEXTURE_2D,0,C,fe,Ie,J);E(v)&&v.mipmapsAutoUpdate===!0&&A(ae),ve.__version=de.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function et(w,v,G){if(v.image.length!==6)return;let ae=me(w,v),te=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);let de=n.get(te);if(te.version!==de.__version||ae===!0){t.activeTexture(i.TEXTURE0+G);let ve=gt.getPrimaries(gt.workingColorSpace),j=v.colorSpace===sn?null:gt.getPrimaries(v.colorSpace),J=v.colorSpace===sn||ve===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let fe=v.isCompressedTexture||v.image[0].isCompressedTexture,Ie=v.image[0]&&v.image[0].isDataTexture,C=[];for(let Me=0;Me<6;Me++)!fe&&!Ie?C[Me]=S(v.image[Me],!0,s.maxCubemapSize):C[Me]=Ie?v.image[Me].image:v.image[Me],C[Me]=Re(v,C[Me]);let K=C[0],re=r.convert(v.format,v.colorSpace),ce=r.convert(v.type),ge=M(v.internalFormat,re,ce,v.normalized,v.colorSpace),be=v.isVideoTexture!==!0,Ge=de.__version===void 0||ae===!0,oe=te.dataReady,st=b(v,K);ot(i.TEXTURE_CUBE_MAP,v);let Fe;if(v.isDepthTexture){if(ge=p(v.format===oi,v.type),Ge)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,K.width,K.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,K.width,K.height,0,re,ce,null)}else if(fe){be&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,ge,K.width,K.height);for(let Me=0;Me<6;Me++){Fe=C[Me].mipmaps;for(let nt=0;nt<Fe.length;nt++){let Ct=Fe[nt];v.format!==qn?re!==null?be?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,0,0,Ct.width,Ct.height,re,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,ge,Ct.width,Ct.height,0,Ct.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,0,0,Ct.width,Ct.height,re,ce,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,ge,Ct.width,Ct.height,0,re,ce,Ct.data)}}}else{if(Fe=v.mipmaps,be&&Ge){Fe.length>0&&st++;let Me=De(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,ge,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ie){be?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,C[Me].width,C[Me].height,re,ce,C[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,C[Me].width,C[Me].height,0,re,ce,C[Me].data);for(let nt=0;nt<Fe.length;nt++){let vn=Fe[nt].image[Me].image;be?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,0,0,vn.width,vn.height,re,ce,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,ge,vn.width,vn.height,0,re,ce,vn.data)}}else{be?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,re,ce,C[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,re,ce,C[Me]);for(let nt=0;nt<Fe.length;nt++){let Ct=Fe[nt];be?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,0,0,re,ce,Ct.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,ge,re,ce,Ct.image[Me])}}}E(v)&&v.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),de.__version=te.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function He(w,v,G,ae,te,de){let ve=r.convert(G.format,G.colorSpace),j=r.convert(G.type),J=M(G.internalFormat,ve,j,G.normalized,G.colorSpace),fe=n.get(v),Ie=n.get(G);if(Ie.__renderTarget=v,!fe.__hasExternalTextures){let C=Math.max(1,v.width>>de),K=Math.max(1,v.height>>de);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,de,J,C,K,v.depth,0,ve,j,null):t.texImage2D(te,de,J,C,K,0,ve,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ie(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,te,Ie.__webglTexture,0,Se(v)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,te,Ie.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(w,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let ae=v.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,de=p(v.stencilBuffer,te),ve=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(v),de,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(v),de,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,de,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,w)}else{let ae=v.textures;for(let te=0;te<ae.length;te++){let de=ae[te],ve=r.convert(de.format,de.colorSpace),j=r.convert(de.type),J=M(de.internalFormat,ve,j,de.normalized,de.colorSpace);ie(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(v),J,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(w,v,G){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(v.depthTexture);te.__renderTarget=v;let de=ae?v.depthTexture.image[0]:v.depthTexture.image;(!te.__webglTexture||de.width!==v.width||de.height!==v.height)&&(de.width=v.width,de.height=v.height,v.depthTexture.needsUpdate=!0),ae?he(v.depthTexture,0):le(v.depthTexture,0);let ve=te.__webglTexture,j=Se(v),J=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,fe=v.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ti)ie(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,ve,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,ve,0);else if(v.depthTexture.format===oi)ie(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,ve,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(w){let v=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let ae=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=ae}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let ae=0;ae<6;ae++)ye(v.__webglFramebuffer[ae],w,ae);else w.texture.mipmaps.length>0?ye(v.__webglFramebuffer[0],w,0):ye(v.__webglFramebuffer,w,0);else if(G){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=i.createRenderbuffer(),tt(v.__webglDepthbuffer[ae],w,!1);else{let te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,de)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),tt(v.__webglDepthbuffer,w,!1);else{let te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(w,v,G){let ae=n.get(w);v!==void 0&&He(ae.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&rt(w)}function je(w){let v=w.texture,G=n.get(w),ae=n.get(v);w.addEventListener("dispose",X),L(w);let te=w.textures,de=w.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=v.version,a.memory.textures++),de){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let J=0;J<v.mipmaps.length;J++)G.__webglFramebuffer[j][J]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ve)for(let j=0,J=te.length;j<J;j++){let fe=n.get(te[j]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ie(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){let J=te[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let fe=r.convert(J.format,J.colorSpace),Ie=r.convert(J.type),C=M(J.internalFormat,fe,Ie,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),K=Se(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,C,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(G.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),ot(i.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)He(G.__webglFramebuffer[j][J],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else He(G.__webglFramebuffer[j],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(v)?A(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let j=0,J=te.length;j<J;j++){let fe=te[j],Ie=n.get(fe),C=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Ie.__webglTexture),ot(C,fe),He(G.__webglFramebuffer,w,fe,i.COLOR_ATTACHMENT0+j,C,0),E(fe)&&A(C)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(j=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ae.__webglTexture),ot(j,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)He(G.__webglFramebuffer[J],w,v,i.COLOR_ATTACHMENT0,j,J);else He(G.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,j,0);E(v)?A(j):v.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&rt(w)}function D(w){let v=w.textures;for(let G=0,ae=v.length;G<ae;G++){let te=v[G];if(E(te)&&te.mipmapsAutoUpdate===!0){let de=T(w),ve=n.get(te).__webglTexture;t.bindTexture(de,ve),A(de),t.unbindTexture()}}}let vt=[];function We(w){if(w.samples>0){if(ie(w)===!1){let v=w.textures,G=w.width,ae=w.height,te=i.COLOR_BUFFER_BIT,de=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(w),j=v.length>1;if(j)for(let fe=0;fe<v.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let fe=0;fe<v.length;fe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let Ie=n.get(v[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,G,ae,0,0,G,ae,te,i.NEAREST),l===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+fe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&vt.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let fe=0;fe<v.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let Ie=n.get(v[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Se(w){return Math.min(s.maxSamples,w.samples)}function ie(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function yt(w){let v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function Re(w,v){let G=w.colorSpace,ae=w.format,te=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==yi&&G!==sn&&(gt.getTransfer(G)===Mt?(ae!==qn||te!==Rn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",G)),v}function De(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=O,this.getTextureUnits=Q,this.setTextureUnits=ne,this.setTexture2D=le,this.setTexture2DArray=xe,this.setTexture3D=Ce,this.setTextureCube=he,this.rebindTextures=ut,this.setupRenderTarget=je,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=He,this.useMultisampledRTT=ie,this.dispose=$}function C0(i,e){function t(n,s=sn){let r,a=gt.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xl)return i.BYTE;if(n===ql)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===Zl)return i.ALPHA;if(n===Jl)return i.RGB;if(n===qn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===Kl)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===xr||n===vr||n===_r||n===yr)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===eo||n===to||n===no)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===br||n===lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===br)return r.COMPRESSED_RG11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===yo||n===bo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Ao||n===To)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eo||n===Co||n===Mr||n===Ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var R0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P0=`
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

}`,wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ur(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:R0,fragmentShader:P0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,x=null,y=typeof XRWebGLBinding<"u",f=new wc,g={},S=t.getContextAttributes(),E=null,A=null,T=[],M=[],p=new qe,b=null,L=null,R=new mn;R.viewport=new xt;let B=new mn;B.viewport=new xt;let X=[R,B],U=new Wa,V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let le=T[Z];return le===void 0&&(le=new Rs,T[Z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Z){let le=T[Z];return le===void 0&&(le=new Rs,T[Z]=le),le.getGripSpace()},this.getHand=function(Z){let le=T[Z];return le===void 0&&(le=new Rs,T[Z]=le),le.getHandSpace()};function k(Z){let le=M.indexOf(Z.inputSource);if(le===-1)return;let xe=T[le];xe!==void 0&&(xe.update(Z.inputSource,Z.frame,c||a),xe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<T.length;Z++){let le=M[Z];le!==null&&(M[Z]=null,T[Z].disconnect(le))}V=null,$=null,f.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(E),m=null,h=null,d=null,s=null,A=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ce=null,he=null;S.depth&&(he=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=S.stencil?oi:ti,Ce=S.stencil?rs:Wn);let Le={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Le),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),A=new En(h.textureWidth,h.textureHeight,{format:qn,type:Rn,depthTexture:new bi(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new En(m.framebufferWidth,m.framebufferHeight,{format:qn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Y(Z){for(let le=0;le<Z.removed.length;le++){let xe=Z.removed[le],Ce=M.indexOf(xe);Ce>=0&&(M[Ce]=null,T[Ce].disconnect(xe))}for(let le=0;le<Z.added.length;le++){let xe=Z.added[le],Ce=M.indexOf(xe);if(Ce===-1){for(let Le=0;Le<T.length;Le++)if(Le>=M.length){M.push(xe),Ce=Le;break}else if(M[Le]===null){M[Le]=xe,Ce=Le;break}if(Ce===-1)break}let he=T[Ce];he&&he.connect(xe)}}function I(Z,le){le===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(le.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let le=Z.near,xe=Z.far;f.texture!==null&&(f.depthNear>0&&(le=f.depthNear),f.depthFar>0&&(xe=f.depthFar)),U.near=B.near=R.near=le,U.far=B.far=R.far=xe,(V!==U.near||$!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,$=U.far),U.layers.mask=Z.layers.mask|6,R.layers.mask=U.layers.mask&-5,B.layers.mask=U.layers.mask&-3;let Ce=Z.parent,he=U.cameras;I(U,Ce);for(let Le=0;Le<he.length;Le++)I(he[Le],Ce);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),O(Z,U,Ce)};function O(Z,le,xe){xe===null?Z.matrix.copy(le.matrixWorld):(Z.matrix.copy(xe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(le.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ma*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(Z){return g[Z]};let Q=null;function ne(Z,le){if(u=le.getViewerPose(c||a),x=le,u!==null){let xe=u.views;m!==null&&(e.setRenderTargetFramebuffer(A,m.framebuffer),e.setRenderTarget(A));let Ce=!1;xe.length!==U.cameras.length&&(U.cameras.length=0,Ce=!0);for(let Ue=0;Ue<xe.length;Ue++){let ot=xe[Ue],me=null;if(m!==null)me=m.getViewport(ot);else{let Te=d.getViewSubImage(h,ot);me=Te.viewport,Ue===0&&(e.setRenderTargetTextures(A,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(A))}let ue=X[Ue];ue===void 0&&(ue=new mn,ue.layers.enable(Ue),ue.viewport=new xt,X[Ue]=ue),ue.matrix.fromArray(ot.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ot.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(me.x,me.y,me.width,me.height),Ue===0&&(U.matrix.copy(ue.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ce===!0&&U.cameras.push(ue)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Ue=d.getDepthInformation(xe[0]);Ue&&Ue.isValid&&Ue.texture&&f.init(Ue,s.renderState)}if(he&&he.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Ue=0;Ue<xe.length;Ue++){let ot=xe[Ue].camera;if(ot){let me=g[ot];me||(me=new ur,g[ot]=me);let ue=d.getCameraImage(ot);me.sourceTexture=ue}}}}for(let xe=0;xe<T.length;xe++){let Ce=M[xe],he=T[xe];Ce!==null&&he!==void 0&&he.update(Ce,le,c||a)}Q&&Q(Z,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),x=null}let ke=new bh;ke.setAnimationLoop(ne),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},I0=new At,Ih=new Je;Ih.set(-1,0,0,0,1,0,0,0,1);function L0(i,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,ac(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,S,E,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),d(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),h(f,g),g.isMeshPhysicalMaterial&&m(f,g,A)):g.isMeshMatcapMaterial?(r(f,g),x(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),y(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,S,E):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===gn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===gn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let S=e.get(g),E=S.envMap,A=S.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(I0.makeRotationFromEuler(A)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Ih),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,S,E){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*S,f.scale.value=E*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function h(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function m(f,g,S){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,g){g.matcap&&(f.matcap.value=g.matcap)}function y(f,g){let S=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D0(i,e,t,n){let s={},r={};function a(S,E){let A=E.program;n.uniformBlockBinding(S,A,s[S.id])}function o(S,E){let A=s[S.id];A===void 0&&(x(S),A=l(S),s[S.id]=A,S.addEventListener("dispose",f));let T=E.program;n.updateUBOMapping(S,T);let M=e.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let E=i.createBuffer(),A=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],A=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,p=A.length;M<p;M++){let b=A[M];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)u(b[L],M,L,T);else u(b,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,E,A,T){if(h(S,E,A,T)===!0){let M=S.__offset,p=S.value;if(Array.isArray(p)){let b=0;for(let L=0;L<p.length;L++){let R=p[L],B=y(R,!0);d(R,S.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,S.__data)}}function d(S,E,A){typeof S=="number"||typeof S=="boolean"?E[A]=S:S.isMatrix3?(E[A]=S.elements[0],E[A+1]=S.elements[1],E[A+2]=S.elements[2],E[A+3]=0,E[A+4]=S.elements[3],E[A+5]=S.elements[4],E[A+6]=S.elements[5],E[A+7]=0,E[A+8]=S.elements[6],E[A+9]=S.elements[7],E[A+10]=S.elements[8],E[A+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-A),A):S.toArray(E,A)}function h(S,E,A,T){let M=S.value,p=E+"_"+A;if(Array.isArray(M)){T[p]===void 0&&(T[p]=[]);let b=T[p],L=!1;for(let R=0;R<M.length;R++)m(M[R],b,R)===!0&&(L=!0);return L}return m(M,T,p)}function m(S,E,A){if(E[A]===void 0)return typeof S=="number"||typeof S=="boolean"?E[A]=S:ArrayBuffer.isView(S)?E[A]=S.slice():E[A]=S.clone(),!0;{let T=E[A];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return E[A]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function x(S){let E=S.uniforms,A=0,T=16;for(let p=0,b=E.length;p<b;p++){let L=Array.isArray(E[p])?E[p]:[E[p]];for(let R=0,B=L.length;R<B;R++){let X=L[R],U=Array.isArray(X.value)?X.value:[X.value],V=Array.isArray(E[p])||Array.isArray(X.value),$=A;for(let F=0,Y=U.length;F<Y;F++){let I=U[F],O=y(I,V),Q=A%T,ne=Q%O.boundary,ke=Q+ne;A+=ne,ke!==0&&T-ke<O.storage&&(A+=T-ke),F===0&&($=A),A+=O.storage}let k=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new k((A-$)/Float32Array.BYTES_PER_ELEMENT),X.__offset=$}}let M=A%T;return M>0&&(A+=T-M),S.__size=A,S.__cache={},this}function y(S,E){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=16,A.storage=48):S.isMatrix4?(A.boundary=16,A.storage=64):S.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(A.boundary=16,A.storage=S.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function f(S){let E=S.target;E.removeEventListener("dispose",f),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var N0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function U0(){return li===null&&(li=new Ea(N0,16,16,ki,Xn),li.name="DFG_LUT",li.minFilter=nn,li.magFilter=nn,li.wrapS=Qn,li.wrapT=Qn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Fo=class{constructor(e={}){let{canvas:t=qu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Rn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=m,f=new Set([ja,Ka,Ja]),g=new Set([Rn,Wn,Os,rs,Ya,Za]),S=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,p=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,B=!1,X=null,U=null,V=null,$=null;this._outputColorSpace=Tn;let k=0,F=0,Y=null,I=-1,O=null,Q=new xt,ne=new xt,ke=null,Z=new at(0),le=0,xe=t.width,Ce=t.height,he=1,Le=null,Qe=null,Ue=new xt(0,0,xe,Ce),ot=new xt(0,0,xe,Ce),me=!1,ue=new Qi,Te=new Ca,Ne=!1,et=!1,He=new At,tt=new z,ye=new xt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function je(){return Y===null?he:1}let D=n;function vt(_,N){return t.getContext(_,N)}let We,Se,ie,yt,Re,De,w,v,G,ae,te,de,ve,j,J,fe,Ie,C,K,re,ce,ge,be;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),D===null){let N="webgl2";if(D=vt(N,_),D===null)throw vt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(_){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),$e("WebGLRenderer: "+_.message),_}function Ge(){We=new qm(D),We.init(),ce=new C0(D,We),Se=new Um(D,We,e,ce),ie=new T0(D,We),Se.reversedDepthBuffer&&h&&ie.buffers.depth.setReversed(!0),U=D.createFramebuffer(),V=D.createFramebuffer(),$=D.createFramebuffer(),yt=new Zm(D),Re=new d0,De=new E0(D,We,ie,Re,Se,ce,yt),w=new Xm(R),v=new $d(D),ge=new Dm(D,v),G=new $m(D,v,yt,ge),ae=new Km(D,G,v,ge,yt),C=new Jm(D,Se,De),J=new Fm(Re),te=new h0(R,w,We,Se,ge,J),de=new L0(R,Re),ve=new p0,j=new y0(We),Ie=new Lm(R,w,ie,ae,x,l),fe=new A0(R,ae,Se),be=new D0(D,yt,Se,ie),K=new Nm(D,We,yt),re=new Ym(D,We,yt),yt.programs=te.programs,R.capabilities=Se,R.extensions=We,R.properties=Re,R.renderLists=ve,R.shadowMap=fe,R.state=ie,R.info=yt}y!==Rn&&(L=new Qm(y,t.width,t.height,o,s,r));let oe=new Ac(R,D);this.xr=oe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let _=We.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=We.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(_){_===void 0||_===he||(he=_,this.setSize(xe,Ce,!1))},this.getSize=function(_){return _.set(xe,Ce)},this.setSize=function(_,N,q=!0){if(oe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=_,Ce=N,t.width=Math.floor(_*he),t.height=Math.floor(N*he),q===!0&&(t.style.width=_+"px",t.style.height=N+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,_,N)},this.getDrawingBufferSize=function(_){return _.set(xe*he,Ce*he).floor()},this.setDrawingBufferSize=function(_,N,q){xe=_,Ce=N,he=q,t.width=Math.floor(_*q),t.height=Math.floor(N*q),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,_,N)},this.setEffects=function(_){if(y===Rn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let N=0;N<_.length;N++)if(_[N].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(Q)},this.getViewport=function(_){return _.copy(Ue)},this.setViewport=function(_,N,q,H){_.isVector4?Ue.set(_.x,_.y,_.z,_.w):Ue.set(_,N,q,H),ie.viewport(Q.copy(Ue).multiplyScalar(je()).round())},this.getScissor=function(_){return _.copy(ot)},this.setScissor=function(_,N,q,H){_.isVector4?ot.set(_.x,_.y,_.z,_.w):ot.set(_,N,q,H),ie.scissor(ne.copy(ot).multiplyScalar(je()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(_){ie.setScissorTest(me=_)},this.setOpaqueSort=function(_){Le=_},this.setTransparentSort=function(_){Qe=_},this.getClearColor=function(_){return _.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(_=!0,N=!0,q=!0){let H=0;if(_){let W=!1;if(Y!==null){let pe=Y.texture.format;W=f.has(pe)}if(W){let pe=Y.texture.type,Oe=g.has(pe),_e=Ie.getClearColor(),Ee=Ie.getClearAlpha(),Ve=_e.r,Ze=_e.g,mt=_e.b;Oe?(S[0]=Ve,S[1]=Ze,S[2]=mt,S[3]=Ee,D.clearBufferuiv(D.COLOR,0,S)):(E[0]=Ve,E[1]=Ze,E[2]=mt,E[3]=Ee,D.clearBufferiv(D.COLOR,0,E))}else H|=D.COLOR_BUFFER_BIT}N&&(H|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),X=_},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),L!==null&&L.dispose(),Ie.dispose(),ve.dispose(),j.dispose(),De.dispose(),Re.dispose(),w.dispose(),ae.dispose(),G.dispose(),ge.dispose(),be.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Ur),oe.removeEventListener("sessionend",Zs),Un.stop()};function st(_){_.preventDefault(),ic("WebGLRenderer: Context Lost."),B=!0}function Fe(){ic("WebGLRenderer: Context Restored."),B=!1;let _=yt.autoReset,N=fe.enabled,q=fe.autoUpdate,H=fe.needsUpdate,W=fe.type;Ge(),yt.autoReset=_,fe.enabled=N,fe.autoUpdate=q,fe.needsUpdate=H,fe.type=W}function Me(_){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function nt(_){let N=_.target;N.removeEventListener("dispose",nt),Ct(N)}function Ct(_){vn(_),Re.remove(_)}function vn(_){let N=Re.get(_).programs;N!==void 0&&(N.forEach(function(q){te.releaseProgram(q)}),(_.isShaderMaterial||_.isNodeMaterial)&&te.releaseShaderCache(_))}this.renderBufferDirect=function(_,N,q,H,W,pe){N===null&&(N=rt);let Oe=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=Ke(_,N,q,H,W);ie.setMaterial(H,Oe);let Ee=q.index,Ve=1;if(H.wireframe===!0){if(Ee=G.getWireframeAttribute(q),Ee===void 0)return;Ve=2}let Ze=q.drawRange,mt=q.attributes.position,ze=Ze.start*Ve,ht=(Ze.start+Ze.count)*Ve;pe!==null&&(ze=Math.max(ze,pe.start*Ve),ht=Math.min(ht,(pe.start+pe.count)*Ve)),Ee!==null?(ze=Math.max(ze,0),ht=Math.min(ht,Ee.count)):mt!=null&&(ze=Math.max(ze,0),ht=Math.min(ht,mt.count));let Ft=ht-ze;if(Ft<0||Ft===1/0)return;ge.setup(W,H,_e,q,Ee);let Rt,Tt=K;if(Ee!==null&&(Rt=v.get(Ee),Tt=re,Tt.setIndex(Rt)),W.isMesh)H.wireframe===!0?(ie.setLineWidth(H.wireframeLinewidth*je()),Tt.setMode(D.LINES)):Tt.setMode(D.TRIANGLES);else if(W.isLine){let on=H.linewidth;on===void 0&&(on=1),ie.setLineWidth(on*je()),W.isLineSegments?Tt.setMode(D.LINES):W.isLineLoop?Tt.setMode(D.LINE_LOOP):Tt.setMode(D.LINE_STRIP)}else W.isPoints?Tt.setMode(D.POINTS):W.isSprite&&Tt.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(We.get("WEBGL_multi_draw"))Tt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let on=W._multiDrawStarts,Be=W._multiDrawCounts,pn=W._multiDrawCount,bt=Ee?v.get(Ee).bytesPerElement:1,Wi=Re.get(H).currentProgram.getUniforms();for(let ln=0;ln<pn;ln++)Wi.setValue(D,"_gl_DrawID",ln),Tt.render(on[ln]/bt,Be[ln])}else if(W.isInstancedMesh)Tt.renderInstances(ze,Ft,W.count);else if(q.isInstancedBufferGeometry){let on=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Be=Math.min(q.instanceCount,on);Tt.renderInstances(ze,Ft,Be)}else Tt.render(ze,Ft)};function Ys(_,N,q,H){X!==null&&_.isNodeMaterial&&X.setObject(H,_),Ne===!0&&J.setState(_,q,!1),_.transparent===!0&&_.side===Ot&&_.forceSinglePass===!1?(_.side=gn,_.needsUpdate=!0,Xe(_,N,H),_.side=Oi,_.needsUpdate=!0,Xe(_,N,H),_.side=Ot):Xe(_,N,H)}this.compile=function(_,N,q=null){q===null&&(q=_),X!==null&&X.renderStart(_,N,q),M=j.get(q),M.init(N),b.push(M),q.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),_!==q&&_.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),X!==null&&X.updateLights(M.state.lightsArray),et=this.localClippingEnabled,Ne=J.init(this.clippingPlanes,et),Ne===!0&&J.setGlobalState(this.clippingPlanes,N),X!==null&&fe.render(M.state.shadowsArray,q,N);let H=new Set;return _.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let Oe=0;Oe<pe.length;Oe++){let _e=pe[Oe];Ys(_e,q,N,W),H.add(_e)}else Ys(pe,q,N,W),H.add(pe)}),M=b.pop(),X!==null&&X.renderEnd(),H},this.compileAsync=function(_,N,q=null){let H=this.compile(_,N,q);return new Promise(W=>{function pe(){if(H.forEach(function(Oe){let Ee=Re.get(Oe).currentProgram;(Ee===void 0||Ee.isReady())&&H.delete(Oe)}),H.size===0){W(_);return}setTimeout(pe,10)}We.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let fi=null;function Nr(_){fi&&fi(_)}function Ur(){Un.stop()}function Zs(){Un.start()}let Un=new bh;Un.setAnimationLoop(Nr),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(_){fi=_,oe.setAnimationLoop(_),_===null?Un.stop():Un.start()},oe.addEventListener("sessionstart",Ur),oe.addEventListener("sessionend",Zs),this.render=function(_,N){if(N!==void 0&&N.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;X!==null&&X.renderStart(_,N);let q=oe.enabled===!0&&oe.isPresenting===!0,H=L!==null&&(Y===null||q)&&L.begin(R,Y);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,N,Y),M=j.get(_,b.length),M.init(N),M.state.textureUnits=De.getTextureUnits(),b.push(M),He.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Te.setFromArrayCamera(N):ue.setFromProjectionMatrix(He,In,N.reversedDepth),et=this.localClippingEnabled,Ne=J.init(this.clippingPlanes,et),T=ve.get(_,p.length),T.init(),p.push(T),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Oe=R.xr.getDepthSensingMesh();Oe!==null&&Fr(Oe,N,-1/0,R.sortObjects)}Fr(_,N,0,R.sortObjects),T.finish(),X!==null&&X.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(Le,Qe),ut=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ut&&Ie.addToRenderList(T,_),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&J.beginShadows();let W=M.state.shadowsArray;if(fe.render(W,_,N),Ne===!0&&J.endShadows(),(H&&L.hasRenderPass())===!1){let Oe=T.opaque,_e=T.transmissive;if(M.setupLights(),N.isArrayCamera){let Ee=N.cameras;if(_e.length>0)for(let Ve=0,Ze=Ee.length;Ve<Ze;Ve++){let mt=Ee[Ve];P(Oe,_e,_,mt)}ut&&Ie.render(_);for(let Ve=0,Ze=Ee.length;Ve<Ze;Ve++){let mt=Ee[Ve];Hi(T,_,mt,mt.viewport)}}else _e.length>0&&P(Oe,_e,_,N),ut&&Ie.render(_),Hi(T,_,N)}Y!==null&&F===0&&(De.updateMultisampleRenderTarget(Y),De.updateRenderTargetMipmap(Y)),H&&L.end(R),_.isScene===!0&&_.onAfterRender(R,_,N),ge.resetDefaultState(),I=-1,O=null,b.pop(),b.length>0?(M=b[b.length-1],De.setTextureUnits(M.state.textureUnits),Ne===!0&&J.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,X!==null&&X.renderEnd()};function Fr(_,N,q,H){if(_.visible===!1)return;if(_.layers.test(N.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(N);else if(_.isLight)M.pushLight(_),_.castShadow&&M.pushShadow(_);else if(_.isSprite){let Oe=N.isArrayCamera?Te:ue;if(!_.frustumCulled||_.intersectsFrustum(Oe)){H&&ye.setFromMatrixPosition(_.matrixWorld).applyMatrix4(He);let _e=ae.update(_),Ee=_.material;Ee.visible&&T.push(_,_e,Ee,q,ye.z,null,N)}}else if(_.isMesh||_.isLine||_.isPoints){let Oe=N.isArrayCamera?Te:ue;if(!_.frustumCulled||_.intersectsFrustum(Oe)){let _e=ae.update(_),Ee=_.material;if(H&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ye.copy(_.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ye.copy(_e.boundingSphere.center)),ye.applyMatrix4(_.matrixWorld).applyMatrix4(He)),Array.isArray(Ee)){let Ve=_e.groups;for(let Ze=0,mt=Ve.length;Ze<mt;Ze++){let ze=Ve[Ze],ht=Ee[ze.materialIndex];ht&&ht.visible&&T.push(_,_e,ht,q,ye.z,ze,N)}}else Ee.visible&&T.push(_,_e,Ee,q,ye.z,null,N)}}}let pe=_.children;for(let Oe=0,_e=pe.length;Oe<_e;Oe++)Fr(pe[Oe],N,q,H)}function Hi(_,N,q,H){let{opaque:W,transmissive:pe,transparent:Oe}=_;M.setupLightsView(q),Ne===!0&&J.setGlobalState(R.clippingPlanes,q),H&&ie.viewport(Q.copy(H)),W.length>0&&ee(W,N,q),pe.length>0&&ee(pe,N,q),Oe.length>0&&ee(Oe,N,q),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function P(_,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let ze=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new En(1,1,{generateMipmaps:!0,type:ze?Xn:Rn,minFilter:ss,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let pe=M.state.transmissionRenderTarget[H.id],Oe=H.viewport||Q;pe.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),Ee=R.getActiveCubeFace(),Ve=R.getActiveMipmapLevel();R.setRenderTarget(pe),R.getClearColor(Z),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),ut&&Ie.render(q);let Ze=R.toneMapping;R.toneMapping=ai;let mt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),Ne===!0&&J.setGlobalState(R.clippingPlanes,H),ee(_,q,H),De.updateMultisampleRenderTarget(pe),De.updateRenderTargetMipmap(pe),We.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ht=0,Ft=N.length;ht<Ft;ht++){let Rt=N[ht],{object:Tt,geometry:on,material:Be,group:pn}=Rt;if(Be.side===Ot&&Tt.layers.test(H.layers)){let bt=Be.side;Be.side=gn,Be.needsUpdate=!0,se(Tt,q,H,on,Be,pn),Be.side=bt,Be.needsUpdate=!0,ze=!0}}ze===!0&&(De.updateMultisampleRenderTarget(pe),De.updateRenderTargetMipmap(pe))}R.setRenderTarget(_e,Ee,Ve),R.setClearColor(Z,le),mt!==void 0&&(H.viewport=mt),R.toneMapping=Ze}function ee(_,N,q){let H=N.isScene===!0?N.overrideMaterial:null;for(let W=0,pe=_.length;W<pe;W++){let Oe=_[W],{object:_e,geometry:Ee,group:Ve}=Oe,Ze=Oe.material;Ze.allowOverride===!0&&H!==null&&(Ze=H),_e.layers.test(q.layers)&&se(_e,N,q,Ee,Ze,Ve)}}function se(_,N,q,H,W,pe){X!==null&&W.isNodeMaterial&&X.setObject(_,W),_.onBeforeRender(R,N,q,H,W,pe),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),W.onBeforeRender(R,N,q,H,_,pe),W.transparent===!0&&W.side===Ot&&W.forceSinglePass===!1?(W.side=gn,W.needsUpdate=!0,R.renderBufferDirect(q,N,H,W,_,pe),W.side=Oi,W.needsUpdate=!0,R.renderBufferDirect(q,N,H,W,_,pe),W.side=Ot):R.renderBufferDirect(q,N,H,W,_,pe),_.onAfterRender(R,N,q,H,W,pe)}function Ae(_){let N=0;for(let q of _)q.texture!==null&&N++;return N}function Xe(_,N,q){N.isScene!==!0&&(N=rt);let H=Re.get(_),W=M.state.lights,pe=M.state.shadowsArray,Oe=W.state.version,_e=te.getParameters(_,W.state,pe,N,q,M.state.lightProbeGridArray),Ee=te.getProgramCacheKey(_e),Ve=H.programs;H.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Ze=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;H.envMap=w.get(_.envMap||H.environment,Ze),H.envMapRotation=H.environment!==null&&_.envMap===null?N.environmentRotation:_.envMapRotation,Ve===void 0&&(_.addEventListener("dispose",nt),Ve=new Map,H.programs=Ve,H.programVariants=new Map);let mt=Ve.get(Ee);if(mt!==void 0){if(H.currentProgram===mt&&H.lightsStateVersion===Oe)return lt(_,_e),mt}else _e.uniforms=te.getUniforms(_),X!==null&&_.isNodeMaterial&&X.build(_,q,_e),_.onBeforeCompile(_e,R),mt=te.acquireProgram(_e,Ee),Ve.set(Ee,mt),H.uniforms=_e.uniforms;let ze=H.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ze.clippingPlanes=J.uniform),lt(_,_e),H.needsLights=zt(_),H.lightsStateVersion=Oe,H.needsLights&&(ze.ambientLightColor.value=W.state.ambient,ze.sunLights.value=W.state.sun,ze.sunLightShadows.value=W.state.sunShadow,ze.directionalLights.value=W.state.directional,ze.directionalLightShadows.value=W.state.directionalShadow,ze.spotLights.value=W.state.spot,ze.spotLightShadows.value=W.state.spotShadow,ze.rectAreaLights.value=W.state.rectArea,ze.ltc_1.value=W.state.rectAreaLTC1,ze.ltc_2.value=W.state.rectAreaLTC2,ze.pointLights.value=W.state.point,ze.pointLightShadows.value=W.state.pointShadow,ze.hemisphereLights.value=W.state.hemi,ze.sunShadowMatrix.value=W.state.sunShadowMatrix,ze.sunShadowCascade.value=W.state.sunShadowCascade,ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ze.spotLightMatrix.value=W.state.spotLightMatrix,ze.spotLightMap.value=W.state.spotLightMap,ze.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Ae(M.state.lightProbeGridArray),H.currentProgram=mt,H.uniformsList=null,mt}function Pe(_,N,q,H,W){let pe=Re.get(_),Oe=pe.currentProgram.id+","+H+","+W,_e=pe.programVariants.get(Oe);return _e===void 0?(_e=Xe(_,N,q),pe.programVariants.set(Oe,_e)):(pe.currentProgram=_e,pe.uniformsList=null,pe.outputColorSpace=H,pe.toneMapping=W),_e}function it(_){if(_.uniformsList===null){let N=_.currentProgram.getUniforms();_.uniformsList=Bs.seqWithValue(N.seq,_.uniforms)}return _.uniformsList}function lt(_,N){let q=Re.get(_);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Ke(_,N,q,H,W){N.isScene!==!0&&(N=rt),De.resetTextureUnits();let pe=N.fog,Oe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,_e=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:gt.workingColorSpace,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ve=w.get(H.envMap||Oe,Ee),Ze=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,mt=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ze=!!q.morphAttributes.position,ht=!!q.morphAttributes.normal,Ft=!!q.morphAttributes.color,Rt=ai;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Rt=R.toneMapping);let Tt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,on=Tt!==void 0?Tt.length:0,Be=Re.get(H),pn=M.state.lights;if(Ne===!0&&(et===!0||_!==O)){let Pt=_===O&&H.id===I;J.setState(H,_,Pt)}let bt=!1,Wi=!1;H.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==pn.state.version||W.isBatchedMesh&&Be.batching===!1||!W.isBatchedMesh&&Be.batching===!0||W.isBatchedMesh&&Be.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Be.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Be.instancing===!1||!W.isInstancedMesh&&Be.instancing===!0||W.isSkinnedMesh&&Be.skinning===!1||!W.isSkinnedMesh&&Be.skinning===!0||W.isInstancedMesh&&Be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Be.instancingMorph===!1&&W.morphTexture!==null||Be.envMap!==Ve||H.fog===!0&&Be.fog!==pe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==J.numPlanes||Be.numIntersection!==J.numIntersection)||Be.vertexAlphas!==Ze||Be.vertexTangents!==mt||Be.morphTargets!==ze||Be.morphNormals!==ht||Be.morphColors!==Ft||Be.morphTargetsCount!==on||Be.numLightProbeGrids!==Ae(M.state.lightProbeGridArray)?bt=!0:(Be.outputColorSpace!==_e||Be.toneMapping!==Rt)&&(Wi=!0):(bt=!0,Be.__version=H.version);let ln=Be.currentProgram;(bt===!0||Wi===!0)&&(ln=Wi===!0?Pe(H,N,W,_e,Rt):Xe(H,N,W),X&&H.isNodeMaterial&&X.onUpdateProgram(H,ln,Be));let Or=!1,Ai=!1,Xi=!1,_t=ln.getUniforms(),jt=Be.uniforms;if(ie.useProgram(ln.program)&&(Or=!0,Ai=!0,Xi=!0),H.id!==I&&(I=H.id,Ai=!0),Or||O!==_){ie.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),_t.setValue(D,"projectionMatrix",_.projectionMatrix),_t.setValue(D,"viewMatrix",_.matrixWorldInverse);let qt=_t.map.cameraPosition;qt!==void 0&&qt.setValue(D,tt.setFromMatrixPosition(_.matrixWorld)),Se.logarithmicDepthBuffer&&_t.setValue(D,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&_t.setValue(D,"isOrthographic",_.isOrthographicCamera===!0),O!==_&&(O=_,Ai=!0,Xi=!0)}if(Be.needsLights&&(pn.state.sunShadowMap.length>0&&_t.setValue(D,"sunShadowMap",pn.state.sunShadowMap,De),pn.state.directionalShadowMap.length>0&&_t.setValue(D,"directionalShadowMap",pn.state.directionalShadowMap,De),pn.state.spotShadowMap.length>0&&_t.setValue(D,"spotShadowMap",pn.state.spotShadowMap,De),pn.state.pointShadowMap.length>0&&_t.setValue(D,"pointShadowMap",pn.state.pointShadowMap,De)),W.isSkinnedMesh){_t.setOptional(D,W,"bindMatrix"),_t.setOptional(D,W,"bindMatrixInverse");let Pt=W.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),_t.setValue(D,"boneTexture",Pt.boneTexture,De))}W.isBatchedMesh&&(_t.setOptional(D,W,"batchingTexture"),_t.setValue(D,"batchingTexture",W._matricesTexture,De),_t.setOptional(D,W,"batchingIdTexture"),_t.setValue(D,"batchingIdTexture",W._indirectTexture,De),_t.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&_t.setValue(D,"batchingColorTexture",W._colorsTexture,De));let Fn=q.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&C.update(W,q,ln),(Ai||Be.receiveShadow!==W.receiveShadow)&&(Be.receiveShadow=W.receiveShadow,_t.setValue(D,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(jt.envMapIntensity.value=N.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=U0()),Ai){if(_t.setValue(D,"toneMappingExposure",R.toneMappingExposure),Be.needsLights&&ft(jt,Xi),pe&&H.fog===!0&&de.refreshFogUniforms(jt,pe),de.refreshMaterialUniforms(jt,H,he,Ce,M.state.transmissionRenderTarget[_.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Pt=A,qt=0;for(let Jn of M.state.lightProbeGridArray)Jn.texture!==null&&(Pt.textures[qt]=Jn.texture,Pt.min[qt]=Jn.boundingBox.min,Pt.max[qt]=Jn.boundingBox.max,Pt.resolution[qt]=Jn.resolution,Pt.intensity[qt]=Jn.intensity,qt++);for(let Jn in Pt)Pt[Jn].length=qt;jt.probesSH.value=Pt.textures,jt.probesMin.value=Pt.min,jt.probesMax.value=Pt.max,jt.probesResolution.value=Pt.resolution,jt.probesIntensity.value=Pt.intensity}Bs.upload(D,it(Be),jt,De)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Bs.upload(D,it(Be),jt,De),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&_t.setValue(D,"center",W.center),_t.setValue(D,"modelViewMatrix",W.modelViewMatrix),_t.setValue(D,"normalMatrix",W.normalMatrix),_t.setValue(D,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Pt=H.uniformsGroups;for(let qt=0,Jn=Pt.length;qt<Jn;qt++){let Vc=Pt[qt];be.update(Vc,ln),be.bind(Vc,ln)}}return ln}function ft(_,N){_.ambientLightColor.needsUpdate=N,_.sunLights.needsUpdate=N,_.sunLightShadows.needsUpdate=N,_.directionalLights.needsUpdate=N,_.directionalLightShadows.needsUpdate=N,_.pointLights.needsUpdate=N,_.pointLightShadows.needsUpdate=N,_.spotLights.needsUpdate=N,_.spotLightShadows.needsUpdate=N,_.rectAreaLights.needsUpdate=N,_.hemisphereLights.needsUpdate=N}function zt(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(_,N,q){let H=Re.get(_);H.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Re.get(_.texture).__webglTexture=N,Re.get(_.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,N){let q=Re.get(_);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(_,N=0,q=0){Y=_,k=N,F=q;let H=null,W=!1,pe=!1;if(_){let _e=Re.get(_);if(_e.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(D.FRAMEBUFFER,_e.__webglFramebuffer),Q.copy(_.viewport),ne.copy(_.scissor),ke=_.scissorTest,ie.viewport(Q),ie.scissor(ne),ie.setScissorTest(ke),I=-1;return}else if(_e.__webglFramebuffer===void 0)De.setupRenderTarget(_);else if(_e.__hasExternalTextures)De.rebindTextures(_,Re.get(_.texture).__webglTexture,Re.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ze=_.depthTexture;if(_e.__boundDepthTexture!==Ze){if(Ze!==null&&Re.has(Ze)&&(_.width!==Ze.image.width||_.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(_)}}let Ee=_.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(pe=!0);let Ve=Re.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?H=Ve[N][q]:H=Ve[N],W=!0):_.samples>0&&De.useMultisampledRTT(_)===!1?H=Re.get(_).__webglMultisampledFramebuffer:Array.isArray(Ve)?H=Ve[q]:H=Ve,Q.copy(_.viewport),ne.copy(_.scissor),ke=_.scissorTest}else Q.copy(Ue).multiplyScalar(he).round(),ne.copy(ot).multiplyScalar(he).round(),ke=me;if(q!==0&&(H=U),ie.bindFramebuffer(D.FRAMEBUFFER,H)&&ie.drawBuffers(_,H),ie.viewport(Q),ie.scissor(ne),ie.setScissorTest(ke),W){let _e=Re.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,q)}else if(pe){let _e=N;for(let Ee=0;Ee<_.textures.length;Ee++){let Ve=Re.get(_.textures[Ee]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ee,Ve.__webglTexture,q,_e)}}else if(_!==null&&q!==0){let _e=Re.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,q)}I=-1};function fn(_){let N=Re.get(_);return(N.__readFormat!==_.format||N.__readType!==_.type)&&(N.__readFormat=_.format,N.__readType=_.type,N.__formatReadable=Se.textureFormatReadable(_.format),N.__typeReadable=Se.textureTypeReadable(_.type)),N}this.readRenderTargetPixels=function(_,N,q,H,W,pe,Oe,_e=0){if(!(_&&_.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ee=Ee[Oe]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ve=ie.getBoundFramebuffer(D.READ_FRAMEBUFFER);ie.bindFramebuffer(D.READ_FRAMEBUFFER,Ee);try{let Ze=_.textures[_e],mt=Ze.format,ze=Ze.type;_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_e);let ht=fn(Ze);if(ht.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=_.width-H&&q>=0&&q<=_.height-W&&D.readPixels(N,q,H,W,ce.convert(mt),ce.convert(ze),pe)}finally{ie.bindFramebuffer(D.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(_,N,q,H,W,pe,Oe,_e=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ee=Ee[Oe]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(N>=0&&N<=_.width-H&&q>=0&&q<=_.height-W){let Ve=ie.getBoundFramebuffer(D.READ_FRAMEBUFFER);ie.bindFramebuffer(D.READ_FRAMEBUFFER,Ee);let Ze=_.textures[_e],mt=Ze.format,ze=Ze.type;_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_e);let ht=fn(Ze);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),D.readPixels(N,q,H,W,ce.convert(mt),ce.convert(ze),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ie.bindFramebuffer(D.READ_FRAMEBUFFER,Ve);let Rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Yu(D,Rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ft),D.deleteSync(Rt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,N=null,q=0){let H=Math.pow(2,-q),W=Math.floor(_.image.width*H),pe=Math.floor(_.image.height*H),Oe=N!==null?N.x:0,_e=N!==null?N.y:0;De.setTexture2D(_,0),ie.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,Oe,_e,W,pe),ie.unbindTexture()},this.copyTextureToTexture=function(_,N,q=null,H=null,W=0,pe=0){let Oe,_e,Ee,Ve,Ze,mt,ze,ht,Ft,Rt=_.isCompressedTexture?_.mipmaps[pe]:_.image;if(q!==null)Oe=q.max.x-q.min.x,_e=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,Ve=q.min.x,Ze=q.min.y,mt=q.isBox3?q.min.z:0;else{let _t=Math.pow(2,-W);Oe=Math.floor(_.width*_t),_e=Math.floor(_.height*_t),_.isDataArrayTexture?Ee=Rt.depth:_.isData3DTexture?Ee=Math.floor(Rt.depth*_t):Ee=1,Ve=0,Ze=0,mt=0}H!==null?(ze=H.x,ht=H.y,Ft=H.z):(ze=0,ht=0,Ft=0);let Tt=ce.convert(N.format),on=ce.convert(N.type),Be;N.isData3DTexture?(De.setTexture3D(N,0),Be=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(De.setTexture2DArray(N,0),Be=D.TEXTURE_2D_ARRAY):(De.setTexture2D(N,0),Be=D.TEXTURE_2D),ie.activeTexture(D.TEXTURE0),ie.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),ie.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ie.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let pn=ie.getParameter(D.UNPACK_ROW_LENGTH),bt=ie.getParameter(D.UNPACK_IMAGE_HEIGHT),Wi=ie.getParameter(D.UNPACK_SKIP_PIXELS),ln=ie.getParameter(D.UNPACK_SKIP_ROWS),Or=ie.getParameter(D.UNPACK_SKIP_IMAGES);ie.pixelStorei(D.UNPACK_ROW_LENGTH,Rt.width),ie.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rt.height),ie.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),ie.pixelStorei(D.UNPACK_SKIP_ROWS,Ze),ie.pixelStorei(D.UNPACK_SKIP_IMAGES,mt);let Ai=_.isDataArrayTexture||_.isData3DTexture,Xi=N.isDataArrayTexture||N.isData3DTexture;if(_.isDepthTexture){let _t=Re.get(_),jt=Re.get(N),Fn=Re.get(_t.__renderTarget),Pt=Re.get(jt.__renderTarget);ie.bindFramebuffer(D.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let qt=0;qt<Ee;qt++)Ai&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(_).__webglTexture,W,mt+qt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(N).__webglTexture,pe,Ft+qt)),D.blitFramebuffer(Ve,Ze,Ve+Oe,Ze+_e,ze,ht,ze+Oe,ht+_e,D.DEPTH_BUFFER_BIT,D.NEAREST);ie.bindFramebuffer(D.READ_FRAMEBUFFER,null),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||_.isRenderTargetTexture||Re.has(_)){let _t=Re.get(_),jt=Re.get(N);ie.bindFramebuffer(D.READ_FRAMEBUFFER,V),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,$);for(let Fn=0;Fn<Ee;Fn++)Ai?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.__webglTexture,W,mt+Fn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,W),Xi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,jt.__webglTexture,pe,Ft+Fn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,jt.__webglTexture,pe),W!==0?D.blitFramebuffer(Ve,Ze,Ve+Oe,Ze+_e,ze,ht,ze+Oe,ht+_e,D.COLOR_BUFFER_BIT,D.NEAREST):Xi?D.copyTexSubImage3D(Be,pe,ze,ht,Ft+Fn,Ve,Ze,Oe,_e):D.copyTexSubImage2D(Be,pe,ze,ht,Ve,Ze,Oe,_e);ie.bindFramebuffer(D.READ_FRAMEBUFFER,null),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Xi?_.isDataTexture||_.isData3DTexture?D.texSubImage3D(Be,pe,ze,ht,Ft,Oe,_e,Ee,Tt,on,Rt.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Be,pe,ze,ht,Ft,Rt.width,Rt.height,Ee,Tt,Rt.data):D.texSubImage3D(Be,pe,ze,ht,Ft,Oe,_e,Ee,Tt,on,Rt):_.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,ze,ht,Oe,_e,Tt,on,Rt.data):_.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,ze,ht,Rt.width,Rt.height,Tt,Rt.data):D.texSubImage2D(D.TEXTURE_2D,pe,ze,ht,Oe,_e,Tt,on,Rt);ie.pixelStorei(D.UNPACK_ROW_LENGTH,pn),ie.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bt),ie.pixelStorei(D.UNPACK_SKIP_PIXELS,Wi),ie.pixelStorei(D.UNPACK_SKIP_ROWS,ln),ie.pixelStorei(D.UNPACK_SKIP_IMAGES,Or),pe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&D.generateMipmap(Be),ie.unbindTexture()},this.initRenderTarget=function(_){Re.get(_).__webglFramebuffer===void 0&&De.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?De.setTextureCube(_,0):_.isData3DTexture?De.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?De.setTexture2DArray(_,0):De.setTexture2D(_,0),ie.unbindTexture()},this.resetState=function(){k=0,F=0,Y=null,ie.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Tc=`/* La Guarida 3D. Vive dentro de un Shadow DOM: nada de aqui toca el resto del sitio, ni al reves. */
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
#sala:before{content:"";position:absolute;inset:-160px 39% -10px -320px;background:linear-gradient(90deg,rgba(7,21,43,.84) 38%,rgba(7,21,43,.60) 70%,rgba(7,21,43,0));pointer-events:none}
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
/* en construccion y en pruebas: el ambar va SOLO en la etiqueta; marcos y luces, siempre del color del tema (Juan, 22-dic-2026: el marco dorado parecia otro tema) */
.pan.construir,.pan.pruebas{box-shadow:0 0 0 1px rgba(112,184,236,.40),0 0 0 5px rgba(9,28,54,.72),0 0 0 6px rgba(112,184,236,.12),0 26px 50px -18px rgba(1,7,18,.9)}.pan.construir:before{background:radial-gradient(closest-side,rgba(54,169,232,.18),transparent)}.pan.construir .vid{background:linear-gradient(180deg,#0d3056,#0a2547)}
.pan.construir:hover,.pan.pruebas:hover{box-shadow:0 0 0 1px var(--hi),0 0 0 5px rgba(14,44,82,.8),0 34px 60px -18px rgba(1,7,18,.95),0 0 60px -12px rgba(54,169,232,.5)}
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
`;var Lt=[{id:"gratis",gz:"gz-gratis",corto:"Gratis",nombre:"Entrada libre",animal:null,i:null,req:"Sin operar nada",rango:"",lema:"La primera compuerta est\xE1 abierta para todos.",ambiente:"Desde aqu\xED se ve toda la ciudad que falta por explorar."},{id:"cria",gz:"gz-tigre",corto:"Tigre",nombre:"Tibur\xF3n Tigre",animal:"cria",i:0,req:"Tu primera operaci\xF3n",rango:"Hasta $9.999 en el mes",lema:"Rayado y curioso: come casi de todo. As\xED empieza todo tibur\xF3n de la manada.",ambiente:"Aguas claras y tranquilas, cerca de la superficie."},{id:"explorador",gz:"gz-martillo",corto:"Martillo",nombre:"Tibur\xF3n Martillo",animal:"explorador",i:1,req:"$10.000 operados en el mes",rango:"$10.000 a $49.999",lema:"Su cabeza en forma de martillo le deja ver casi 360\xB0: ya detectas oportunidades.",ambiente:"Desde su sal\xF3n se alcanzan a ver los dos lados de la ciudad."},{id:"cazador",gz:"gz-mako",corto:"Mako",nombre:"Tibur\xF3n Mako",animal:"cazador",i:2,req:"$50.000 operados en el mes",rango:"$50.000 a $149.999",lema:"El tibur\xF3n m\xE1s r\xE1pido del oc\xE9ano: pasa de 0 a 70 km/h en segundos.",ambiente:"Aqu\xED la ciudad pasa m\xE1s r\xE1pido por el ventanal: nadie nada como \xE9l."},{id:"depredador",gz:"gz-toro",corto:"Toro",nombre:"Tibur\xF3n Toro",animal:"depredador",i:3,req:"$150.000 operados en el mes",rango:"$150.000 a $299.999",lema:"Macizo y agresivo: no le teme a nada, ni al agua dulce.",ambiente:"A mitad de camino hacia lo m\xE1s profundo de la ciudad."},{id:"gran_blanco",gz:"gz-gran-blanco",corto:"Gran Blanco",nombre:"Gran Tibur\xF3n Blanco",animal:"gran_blanco",i:4,req:"$300.000 operados en el mes",rango:"$300.000 a $399.999",lema:"El depredador m\xE1s famoso del oc\xE9ano. Pocos llegan hasta aqu\xED.",ambiente:"El sal\xF3n se queda en silencio cuando pasa por el ventanal."},{id:"ballena",gz:"gz-ballena",corto:"Ballena",nombre:"Tibur\xF3n Ballena",animal:"ballena",i:5,req:"$400.000 operados en el mes",rango:"$400.000 a $499.999",lema:"El pez m\xE1s grande que existe hoy: un gigante que se mueve con calma.",ambiente:"Aqu\xED todo va m\xE1s despacio, al ritmo de un gigante."},{id:"alfa",gz:"gz-megalodon",corto:"Megalod\xF3n",nombre:"Megalod\xF3n",animal:"alfa",i:6,req:"$500.000 operados en el mes",rango:"$500.000 o m\xE1s",lema:"El tibur\xF3n m\xE1s grande que ha existido. La cima de la manada.",ambiente:"Lo m\xE1s profundo de la ciudad. Aqu\xED no llega casi nadie."},{id:"lab",gz:"gz-laboratorio",corto:"Laboratorio",nombre:"Laboratorio Submarino",animal:"cazador",i:null,req:"En pruebas",rango:"Fuera de la ruta de rangos",lema:"Cada herramienta se prueba aqu\xED antes de pasar a su tibur\xF3n.",ambiente:"Lo que ves nadando es un modelo que todav\xEDa se est\xE1 escaneando."}],yn=[0,1e4,5e4,15e4,3e5,4e5,5e5],O0=()=>document.querySelector('.tool-section[data-category="rangos"]'),zo=(i,e)=>{let t=i.querySelector(e);return t?t.textContent.trim().replace(/\s+/g," "):""};function Ec(){let i=O0(),e=[];if(!i)return e;let t=[...i.querySelectorAll(".guarida-vista .guarida-tool[data-tool]")],n=r=>r.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),s=(r,a,o,l)=>{let c=zo(r,"h3"),u=[...r.children].filter(d=>d.tagName==="P"&&!d.classList.contains("g-nota")).map(d=>d.textContent.trim().replace(/\s+/g," ")).join(" ");return/^Indicador XX/i.test(u)&&(u=""),{id:a+":"+n(c).replace(/[^a-z0-9]+/g,"-"),s:a,nombre:c,num:zo(r,".tool-card-num"),desc:u,real:o,...l}};for(let r of Lt){if(r.id==="lab")continue;let a=document.getElementById(r.gz);if(a)for(let o of a.querySelectorAll(".guarida-tool"))if(o.classList.contains("guarida-lista"))e.push(s(o,r.id,"lista",{abre:o}));else if(o.classList.contains("guarida-prueba")){let l=n(zo(o,"h3")),c=t.find(u=>n(zo(u,"h3"))===l);e.push(s(o,r.id,"pruebas",{abre:c||null}))}else e.push(s(o,r.id,"construir",{abre:null}))}for(let r of t)e.push(s(r,"lab","pruebas",{abre:r}));return e}var Qt=(i,e,t,n,s,r,a,o)=>({x:i,y:e,rx:t,ry:n,cx:s,cy:r,z:a,lado:o}),ko={ancho:{gratis:Qt(.097,.695,.075,.07,.22,.46,1.75,"ab"),cria:Qt(.243,.625,.065,.085,.27,.6,2.7,"ab"),explorador:Qt(.176,.405,.04,.24,.2,.47,2.5,"ar"),cazador:Qt(.346,.47,.03,.2,.36,.5,2.7,"ar"),depredador:Qt(.482,.42,.035,.26,.49,.5,2.7,"ar"),gran_blanco:Qt(.548,.665,.09,.13,.55,.66,2.6,"ab"),ballena:Qt(.925,.375,.1,.3,.86,.42,2,"iz"),alfa:Qt(.571,.24,.045,.32,.572,.36,2.3,"de"),lab:Qt(.81,.835,.15,.12,.8,.78,2.1,"ar")},alto:{gratis:Qt(.17,.835,.22,.06,.3,.74,1.5,"de"),cria:Qt(.33,.675,.24,.1,.33,.66,1.7,"de"),explorador:Qt(.905,.6,.09,.12,.8,.56,1.9,"iz"),cazador:Qt(.145,.5,.07,.2,.22,.48,1.9,"de"),depredador:Qt(.73,.455,.07,.24,.7,.46,1.9,"iz"),gran_blanco:Qt(.32,.375,.05,.14,.34,.38,2,"iz"),ballena:Qt(.61,.425,.09,.06,.64,.4,2.1,"ar"),alfa:Qt(.4,.245,.07,.25,.4,.32,1.7,"de"),lab:Qt(.84,.81,.2,.08,.74,.76,1.8,"ab")}};var os=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Lh=(i,e,t)=>{let n=os((t-i)/(e-i));return n*n*(3-2*n)},Gs=i=>(i/=255)<=.04045?i/12.92:((i+.055)/1.055)**2.4,B0=i=>255*os(i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055);function Vo(i,e,t){i=Gs(i),e=Gs(e),t=Gs(t);let n=Math.cbrt(.4122214708*i+.5363325363*e+.0514459929*t),s=Math.cbrt(.2119034982*i+.6806995451*e+.1073969566*t),r=Math.cbrt(.0883024619*i+.2817188376*e+.6299787005*t),a=1.9779984951*n-2.428592205*s+.4505937099*r,o=.0259040371*n+.7827717662*s-.808675766*r;return[.2104542553*n+.793617785*s-.0040720468*r,Math.hypot(a,o),Math.atan2(o,a)]}function bn(i,e,t){for(let n=0;;n++){let s=e*Math.cos(t),r=e*Math.sin(t),a=(i+.3963377774*s+.2158037573*r)**3,o=(i-.1055613458*s-.0638541728*r)**3,l=(i-.0894841775*s-1.291485548*r)**3,c=[4.0767416621*a-3.3077115913*o+.2309699292*l,-1.2684380046*a+2.6097574011*o-.3413193965*l,-.0041960863*a-.7034186147*o+1.707614701*l];if(n>14||c.every(u=>u>-.002&&u<1.002))return c.map(B0);e*=.9}}var Rc=i=>(i=i.trim(),/^#[0-9a-f]{3}$/i.test(i)&&(i="#"+[...i.slice(1)].map(e=>e+e).join("")),/^#[0-9a-f]{6}$/i.test(i)?[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)):null),Hs=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),z0=i=>.2126*Gs(i[0])+.7152*Gs(i[1])+.0722*Gs(i[2]),Cr={oscuro:[.24,.3],claro:[.05,0],agua:[160,198,230],toque:.26},Go=null,Ut=null,Dh="",Rr=new Map,Ho=()=>!!Ut&&Ut.claro,Er=(i,e,t)=>({value:new z(i,e,t)}),ui={tFon:Er(0,0,0),tAce:Er(0,0,0),tFil:Er(0,0,0),tRay:Er(0,0,0),tCfg:Er(0,0,0),tUmb:{value:new qe(.16,.62)},tPel:{value:new qe}},Nh=[],Wo=new at(464171);function Pc(){let i=getComputedStyle(document.documentElement),e=d=>Rc(i.getPropertyValue(d))||null,t=e("--bg"),n=e("--accent"),s=document.documentElement.dataset.tono==="claro",r=!t||!n||i.getPropertyValue("--accent").trim().toLowerCase()==="#5b8def"?"":[t,n,s,i.getPropertyValue("--tema-a")].join();if(r===Dh)return!1;if(Dh=r,Rr=new Map,Ut=null,r){let d=Vo(...n),h=Vo(...Hs(e("--card")||t,e("--tema-a")||t,s?.7:.5));s&&h[1]<.03&&(h[2]=d[2]);let m=Vo(...e("--white")||[255,255,255]);Ut={claro:s,A:d,S:h,W:m,kA:d[1]/.135,kS:h[1]/.075,oscuro:z0(n)>.22}}let a=d=>{let h=Math.max(.02,.3*d[0]+.55*d[1]+.15*d[2]);return d.map(m=>m/h-1)},o=(d,h)=>d.value.set(...h);if(Ut){let{A:d,S:h}=Ut,m=d[1]<.02,x=bn(s?.55:.34,s?Math.max(.06,d[1]*.8):Math.max(h[1]*.92,m?0:.04),s?d[2]:h[2]).map(g=>g/255),y=!m&&!s&&Math.cos(d[2]-h[2])<.5,f=bn(.74,m?0:y?.095:Math.max(.09,d[1]),d[2]).map(g=>g/255);y?ui.tUmb.value.set(.4,1.05):ui.tUmb.value.set(.16,.62),o(ui.tFon,a(x)),o(ui.tAce,a(f)),o(ui.tRay,bn(s?.5:.8,d[1],d[2]).map(g=>g/255)),ui.tCfg.value.set(1,s?1:0,m?.35:.8),Go=s?Hs(Cr.agua,bn(.8,os(d[1]*.8,.05,.11),d[2]),Cr.toque):Hs(t,e("--tema-a")||t,.12),o(ui.tFil,Go.map(g=>g/255)),ui.tPel.value.set(...s?Cr.claro:Cr.oscuro)}else ui.tCfg.value.set(0,0,1);let[l,c,u]=Uh(7,21,43);Wo.setRGB(l/255,c/255,u/255,yi);for(let d of Nh)d.blendDst=s&&Ut?Fs:Dn;return!0}var Uh=(i,e,t)=>{if(!Ut)return[i,e,t];let[n,s]=Cr.oscuro;return Ut.claro?[i,e,t].map((r,a)=>r+Go[a]*(1-r/255)):Hs(Hs([i,e,t],Fh(i,e,t),n),Go,s)};function Fh(i,e,t){if(!Ut)return[i,e,t,1];let[n,s,r]=Vo(i,e,t),a=(r*180/Math.PI+360)%360,o=s>.012&&a>205&&a<290,{A:l,S:c,W:u}=Ut;if(i===4&&e===16&&t===31)return Ut.oscuro?[i,e,t,1]:[255,255,255,1];if(n<.165)return Ut.claro?[...bn(.32,Math.min(.05,l[1]*.4),l[2]),.3]:[...bn(n,s*Math.min(1,Ut.kS),c[2]),1];if(i===200&&e===232)return Ut.claro?[255,255,255,3]:[...bn(n,s*Math.min(1,Ut.kA),l[2]),1];if(!Ut.claro){if(!o)return[i,e,t,1];let d=Lh(.44,.6,n)*Lh(.045,.085,s),h=[os(l[0]+(n-.7)*.75,0,.97),s*Ut.kA,l[2]],m=n>.6?[n,s*Math.min(1,Ut.kA),l[2]]:[n,s*os(Ut.kS,0,1.25),c[2]];return[...Hs(bn(...m),bn(...h),d),1]}if(!o&&s>.03)return[...bn(Math.min(n*.74,a>55&&a<115?.5:.56),s,r),1];if(n<.5){let d=.988-Math.max(0,n-.2)*.66;return[...bn(d,Math.min(s*.62,.062)*os(Ut.kA,.5,1),l[2]),1]}return s>.058?[...n>.76?bn(Math.min(l[0]-.12,.5),Math.max(l[1],.07),l[2]):bn(os(l[0]+(n-.7)*.4,.3,.9),l[1],l[2]),1]:[...bn(u[0]+(1-n)*1.15,Math.max(u[1],s*.5),l[2]),1]}function Cc(i){if(!Ut)return i;let e=Rr.get(i);if(e)return e;let t=Rc(i),n=t?[...t,1]:(i.match(/rgba?\(([^)]*)\)/)||[])[1]?.split(",").map(Number);if(!n||n.length<3||n.some(isNaN))return i;let s=Fh(n[0],n[1],n[2]),r=n[3]??1;return e=`rgba(${s.slice(0,3).map(a=>Math.round(a)).join(",")},${+Math.min(1,r*s[3]).toFixed(3)})`,Rr.size>900&&Rr.clear(),Rr.set(i,e),e}var k0=i=>i.replace(/#[0-9a-f]{6}/gi,e=>`rgb(${Uh(...Rc(e)).map(Math.round)})`),Ic=i=>Ut?i.replace(/#agua\{[^}]*\}|#[0-9a-f]{6}\b|#fff\b|rgba?\([\d., ]+\)/gi,e=>e.startsWith("#agua")?k0(e):Cc(e)):i;function Lc(i){let e=i.getContext("2d");if(e._tema)return e;e._tema=1;let t=Object.getPrototypeOf(e);for(let n of["fillStyle","strokeStyle","shadowColor"]){let s=Object.getOwnPropertyDescriptor(t,n);Object.defineProperty(e,n,{get(){return s.get.call(e)},set(r){s.set.call(e,typeof r=="string"?Cc(r):r)}})}for(let n of["createLinearGradient","createRadialGradient"])e[n]=(...s)=>{let r=t[n].apply(e,s),a=r.addColorStop;return r.addColorStop=(o,l)=>a.call(r,o,Cc(l)),r};return e}var V0=`uniform vec3 tFon, tAce, tFil, tRay, tCfg; uniform vec2 tUmb, tPel;
vec3 temaC(vec3 c, float an){ float Y = dot(c, vec3(.3, .55, .15)); vec3 o = c - Y, b = vec3(-.495, .044, .776); float k = max(0., dot(o, b) / .849); vec3 d = mix(mix(tFon, tAce, smoothstep(tUmb.x, tUmb.y, Y)), tFon * .55, an); return max(vec3(0.), Y + (o - k * b) * tCfg.z + k * d); }`;function Jt({bruma:i=1,animal:e=i<1,linea:t=!1,...n}){let s=n.blending===Bi,r=new Ln(n);Object.assign(r.uniforms,ui);let a=s?`if(tCfg.y > .5){ float a = clamp(max(q.r, max(q.g, q.b)), 0., 1.)${t?"; q = vec4(tRay * a, a)":" * .55; q = vec4(vec3(a), a)"}; } else q.rgb = ${t?"temaC(q.rgb, 0.)":"mix(q.rgb, temaC(q.rgb, 0.), tPel.x)"};`:`q.rgb = mix(q.rgb, temaC(q.rgb, ${e?"1.":"0."}), tPel.x); if(tCfg.y > .5) q.rgb += tFil * ${i.toFixed(2)} * (q.a - q.rgb); else q.rgb = mix(q.rgb, tFil * q.a, tPel.y * ${i.toFixed(2)});`;return r.fragmentShader=r.fragmentShader.replace(/void main\(\)\s*\{/,`${V0}
void main0(){`)+`
void main(){ main0(); if(tCfg.x > .5){ vec4 q = gl_FragColor; ${a} gl_FragColor = q; } }`,s&&(Nh.push(r),Ho()&&(r.blendDst=Fs)),r}var Nn=32,$n=`float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }`,Dc="float cau(vec2 p, float t){ mat2 m = mat2(.80, .60, -.60, .80); vec2 q = p; float c = 0., a = 1.; for(int i = 0; i < 3; i++){ q = m * q * 1.35 + vec2(1.7, 9.2); vec2 w = q + vec2(ns(q * .9 + t * .35), ns(q * .9 + 7.7 - t * .30)) * 1.6; float r = abs(ns(w + t * .12) - .5) * 2.; c += a * pow(1. - r, 5.); a *= .55; } return c / 1.85; }",Bh=`attribute float aleta; uniform vec4 E[${Nn+1}]; uniform vec2 V[${Nn+1}]; uniform vec3 eA, eU, eL; uniform float L, flex, t; uniform vec2 cola;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
void col(float s, out vec2 p, out vec2 c, out vec2 vel){ float k = clamp((s / L + .5) * ${Nn}., 0., ${Nn}. - .001), f = fract(k); int i = int(k); vec4 a = E[i], b = E[i + 1]; float h = L / ${Nn}.; float f2 = f * f, f3 = f2 * f;
  p = a.xy * (2.*f3 - 3.*f2 + 1.) + a.zw * h * (f3 - 2.*f2 + f) + b.xy * (3.*f2 - 2.*f3) + b.zw * h * (f3 - f2); c = normalize(mix(a.zw, b.zw, f)); vel = mix(V[i], V[i + 1], f); }
vec3 doblar(vec3 r, float w, out vec2 c){ float s = dot(r, eA), l = dot(r, eL), u = dot(r, eU); vec2 p, vel; col(s, p, c, vel); float sb = .5 - s / L; l = mix(l, (l - cola.y) * (1. + cola.x * abs(c.y + vel.x * .6)) + cola.y, smoothstep(.82, .90, sb) * step(.001, cola.x)); w *= smoothstep(.10, .24, sb);
  float ret = w * w * flex; float ll = l - vel.x * ret + sin(t * .55 + s * 3.) * .010 * w * (1. - smoothstep(.75, .9, sb)); u += sin(t * .43 + 1.) * .007 * w * (1. - smoothstep(.75, .9, sb));
  return eA * (p.x - c.y * ll) + eL * (p.y + c.x * ll) + eU * u; }
void main(){ vu = uv; vec2 c; vec3 r = position, p = doblar(r, aleta, c), n0 = normal; vs = .5 - dot(r, eA) / L;
  float na = dot(n0, eA), nl = dot(n0, eL), nu = dot(n0, eU); vec3 n = eA * (c.x * na - c.y * nl) + eL * (c.y * na + c.x * nl) + eU * nu;
  vN0 = n0; vN = normalize(mat3(modelMatrix) * n); vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; vP = r; vec4 mv = viewMatrix * W; gl_Position = projectionMatrix * mv; }`,G0=Bh.replace("void main(){ vu = uv; vec2 c; vec3 r = position, p = doblar(r, aleta, c), n0 = normal;",`uniform vec3 raiz; uniform vec4 remo;
void main(){ vu = uv; vec2 c; vec3 r = position, n0 = normal, v = r - raiz; vec3 p0 = doblar(raiz, 0., c); float d = aleta, fi = remo.y - 1.15 * d, an = remo.z + remo.x * (.45 + .55 * d) * sin(fi), gi = remo.w * cos(fi) * (.4 + .6 * d);
  v = vec3(v.x * cos(an) - v.y * sin(an), v.x * sin(an) + v.y * cos(an), v.z + d * .05 * abs(an)); n0 = normalize(vec3(n0.x, n0.y * cos(gi) + n0.z * sin(gi), n0.z * cos(gi) - n0.y * sin(gi)));
  float a = dot(v, eA), l = dot(v, eL); vec3 p = p0 + eA * (c.x * a - c.y * l) + eL * (c.y * a + c.x * l) + eU * dot(v, eU);`),Oh=`precision highp float; uniform sampler2D tex; uniform float t, luzT, ver, velo, brillo, cauE, marcas, gama, sat, esp, escan; uniform vec3 agua, luzC, eA; uniform vec2 niebla; uniform vec3 tono, salon;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
${$n}
${Dc}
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
  float a = smoothstep(.10, .80, c.a) * ver; gl_FragColor = vec4(col * a, a); }`,Nc={cria:{f:.62,lam:1.02,amp:.092,rig:1},explorador:{f:.56,lam:1.05,amp:.092,rig:1.05},cazador:{f:.8,lam:1.35,amp:.078,rig:1.7},depredador:{f:.52,lam:1.12,amp:.088,rig:1.2},gran_blanco:{f:.46,lam:1.25,amp:.084,rig:1.5},ballena:{f:.28,lam:1.15,amp:.088,rig:1.25},alfa:{f:.33,lam:1.25,amp:.084,rig:1.45},orca:{f:.15,lam:1.55,amp:.125,rig:1.45,base:-.045}};function Xo(i,e,t,n,s=1,r="",a=null){e.colorSpace=sn,e.anisotropy=4;let o=n.h/n.w,l=i==="orca",c=new z(1,n.y[0],n.p[0]),u=c.length()*1;c.normalize();let d=new z(0,1,0).addScaledVector(c,-c.y).normalize(),h=new z().crossVectors(c,d).normalize();h.z<0&&h.negate();let m=Array.from({length:Nn+1},()=>new xt(0,0,1,0)),x=Array.from({length:Nn+1},()=>new qe),y={tex:{value:e},E:{value:m},V:{value:x},eA:{value:c},eU:{value:l?h:d},eL:{value:l?d:h},L:{value:u},flex:{value:l?.3:.16},cola:{value:new qe(0,0)},t:{value:0},luzT:{value:1},ver:{value:1},velo:{value:0},brillo:{value:1.34},cauE:{value:.72},marcas:{value:l?0:1},esp:{value:1},escan:{value:0},gama:{value:.92},sat:{value:.9},agua:{value:new at(.03,.13,.25)},luzC:{value:new at(.45,.82,1)},niebla:{value:new qe(2,.12)},tono:{value:new at(.92,1.04,1.16)},salon:{value:new z(0,0,1)}},f=Math.round(200*s),g=Math.round(f*o),S=new $t(1,1,f,g),E=document.createElement("canvas");E.width=f+1,E.height=g+1;let A=E.getContext("2d",{willReadFrequently:!0});A.drawImage(e.image,0,0,f+1,g+1);let T=A.getImageData(0,0,f+1,g+1).data,M=[],p=(me,ue)=>ue*(f+1)+me,b=(me,ue)=>T[(Math.min(g,Math.max(0,ue))*(f+1)+Math.min(f,Math.max(0,me)))*4+3]>4;for(let me=0;me<g;me++)for(let ue=0;ue<f;ue++)(b(ue,me)||b(ue+1,me)||b(ue,me+1)||b(ue+1,me+1))&&M.push(p(ue,me),p(ue,me+1),p(ue+1,me),p(ue,me+1),p(ue+1,me+1),p(ue+1,me));S.setIndex(M);let L=t.width,R=t.height,B=document.createElement("canvas");B.width=L,B.height=R;let X=B.getContext("2d",{willReadFrequently:!0});X.drawImage(t,0,0);let U=X.getImageData(0,0,L,R).data,V=(me,ue,Te)=>{me=Math.min(L-1.001,Math.max(0,me*L-.5)),ue=Math.min(R-1.001,Math.max(0,ue*R-.5));let Ne=me|0,et=ue|0,He=me-Ne,tt=ue-et,ye=(rt,ut)=>Te((ut*L+rt)*4);return(ye(Ne,et)*(1-He)+ye(Ne+1,et)*He)*(1-tt)+(ye(Ne,et+1)*(1-He)+ye(Ne+1,et+1)*He)*tt},$=(me,ue)=>V(me,ue,Te=>(U[Te]*256+U[Te+1])/65535)*n.z,k=S.attributes.position,F=S.attributes.normal,Y=new Float32Array(k.count),I=.006,O=new z;for(let me=0;me<k.count;me++){let ue=me%(f+1)/f,Te=Math.floor(me/(f+1))/g,Ne=I/o;k.setXYZ(me,ue-.5,(.5-Te)*o-n.y[1],$(ue,Te)-n.p[1]),O.set(-($(ue+I,Te)-$(ue-I,Te))/(2*I),-($(ue,Te-Ne)-$(ue,Te+Ne))/(2*I),1).normalize(),F.setXYZ(me,O.x,O.y,O.z),Y[me]=V(ue,Te,et=>U[et+2]/255)}if(!l){let me=new z,ue=He=>.5-me.fromBufferAttribute(k,He).dot(c)/u,Te=new Set(M),Ne=0,et=0;for(let He of Te){let tt=ue(He);tt>.8&&tt<.87&&(Ne+=me.dot(h),et++)}Ne/=et||1;for(let He of Te){let tt=Math.min(1,Math.max(0,(ue(He)-.74)/.12)),ye=tt*tt*(3-2*tt),rt=me.dot(h);ye<=0||(me.addScaledVector(h,(Ne-rt)*ye),k.setXYZ(He,me.x,me.y,me.z),O.fromBufferAttribute(F,He).lerp(h,ye*.85).normalize(),F.setXYZ(He,O.x,O.y,O.z))}}if(S.setAttribute("aleta",new kt(Y,1)),l){let me=new z,ue=0,Te=0;for(let Ne of new Set(M)){let et=.5-me.fromBufferAttribute(k,Ne).dot(c)/u;et>.88&&et<.96&&(ue+=me.dot(d),Te++)}y.cola.value.set(3.2,ue/(Te||1))}let Q={value:0};r&&(y.dOcl=Q);let ne=me=>r?me.replace("void main(){","varying vec2 vQ; void main(){").replace(/\}$/," vQ = W.xy; }"):me,ke=ne(Bh),Z=r?Oh.replace("uniform sampler2D tex; uniform float t,",r.replace("varying vec2 vq;","")+" varying vec2 vQ; uniform float dOcl; uniform sampler2D tex; uniform float").replace("* ver; gl_FragColor","* ver * smoothstep(.10, .03, D(en(vQ, dOcl)) - dOcl); gl_FragColor"):Oh,le=Jt({bruma:r?.78:.16,vertexShader:ke,fragmentShader:Z,uniforms:y,transparent:!0,premultipliedAlpha:!0,side:Ot}),xe=new Nt(S,le);xe.frustumCulled=!1;let Ce=[];if(a){a.tex.colorSpace=sn,a.tex.anisotropy=4;let me=a.tex.image.width,ue=a.tex.image.height,Te=(Ne,et,He)=>new z(Ne/n.w-.5,(.5-et/n.h)*o-n.y[1],He);for(let Ne of a.lista){let[et,He,tt,ye]=Ne.caja,rt=new $t(1,1,36,12),ut=rt.attributes.position,je=rt.attributes.uv,D=new Float32Array(ut.count),vt=$(Ne.raiz[0]/n.w,Ne.raiz[1]/n.h)-n.p[1],We=Ne.punta[0]-Ne.raiz[0],Se=Ne.punta[1]-Ne.raiz[1],ie=We*We+Se*Se;for(let De=0;De<ut.count;De++){let w=et+(ut.getX(De)+.5)*tt,v=He+(.5-ut.getY(De))*ye,G=Math.min(1,Math.max(0,((w-Ne.raiz[0])*We+(v-Ne.raiz[1])*Se)/ie)),ae=Te(w,v,vt+Ne.fuera*(.1+G));D[De]=G,ut.setXYZ(De,ae.x,ae.y,ae.z),je.setXY(De,(Ne.en[0]+w-et)/me,1-(Ne.en[1]+v-He)/ue),rt.attributes.normal.setXYZ(De,0,.45,.89)}rt.setAttribute("aleta",new kt(D,1));let yt=new xt(0,0,0,.5),Re=new Nt(rt,Jt({bruma:.78,vertexShader:ne(G0),fragmentShader:Z,uniforms:Object.assign(Object.create(y),{tex:{value:a.tex},raiz:{value:Te(Ne.raiz[0],Ne.raiz[1],vt)},remo:{value:yt}}),transparent:!0,premultipliedAlpha:!0,side:Ot,depthTest:!1,depthWrite:!1}));Re.frustumCulled=!1,Re.renderOrder=Ne.orden,xe.add(Re),Ce.push({re:yt,a:Ne})}}let he=Nc[i],Le=Math.random()*6,Qe=1,Ue=0;function ot(me,ue,Te=1,Ne=0){Qe+=(Te-Qe)*Math.min(1,ue*1.6),Ue+=(Ne-Ue)*Math.min(1,ue*1.2);let et=he.f*6.2832*(.55+.45*Qe);Le+=et*ue;let He=6.2832/he.lam,tt=he.amp*(.25+.75*Qe),ye=Se=>{let ie=.16+.84*Math.pow(Math.max(0,Se),1.45*he.rig)-.55*Math.exp(-Math.pow((Se-.26)/.2,2))*.16;return tt*ie*Math.sin(He*Se-Le)},rt=Se=>{let ie=.16+.84*Math.pow(Math.max(0,Se),1.45*he.rig);return-tt*ie*et*Math.cos(He*Se-Le)},ut=Se=>Ue*(Se-.4)*(Se-.4)+(he.base||0)*Se*Se,je=0,D=1/Nn,vt=[];for(let Se=Nn;Se>=0;Se--){let ie=1-Se*D,yt=ye(ie)+ut(ie),Re=ye(ie+.004)+ut(ie+.004),De=-Math.atan((Re-yt)/.004);Se<Nn&&(je-=Math.cos(De)*D),vt[Se]=[je,yt,De,rt(ie)]}let We=vt[Math.round(Nn*.6)][0]-(.6-.5);for(let Se=0;Se<=Nn;Se++){let ie=vt[Se];m[Se].set((ie[0]-We)*u,ie[1]*u,Math.cos(ie[2]),Math.sin(ie[2])),x[Se].set(ie[3],0)}for(let{re:Se,a:ie}of Ce)Se.set(ie.amp*(.6+.4*Qe),Le*.5+(ie.desfase||0),ie.sesgo,ie.giro||.5);y.t.value=me,xe.rotation.x=Math.sin(Le+.6)*.018*Qe}return{malla:xe,u:y,dOcl:Q,nadar:ot,asp:o,get fase(){return Le}}}var qo={cria:{w:1138,h:482,z:.3967,y:[-.0111,-.0071],p:[.4146,.1585]},explorador:{w:1204,h:625,z:.4695,y:[.0848,-.0158],p:[.4705,.2026]},cazador:{w:1187,h:600,z:.4122,y:[-.0659,-.015],p:[.4389,.1781]},depredador:{w:1159,h:604,z:.4604,y:[.0949,-.0278],p:[.4064,.1717]},gran_blanco:{w:1168,h:619,z:.4035,y:[.2212,-.015],p:[.3985,.1464]},ballena:{w:1154,h:465,z:.4847,y:[.0928,.022],p:[.3945,.1748]},alfa:{w:1176,h:637,z:.4744,y:[.1138,-.0128],p:[.4093,.1892]},orca:{w:1377,h:556,z:.34,y:[-.2864,.0135],p:[.2841,.1028]}};var H0=i=>`attribute vec4 q; attribute float tipo; uniform vec3 sitio; uniform mat3 giro; uniform float esc, fase, fuerza, cola; varying vec3 vN; varying vec2 vP; varying float vb; ${i}
vec3 disco(float s, float c, float lado){ float a = abs(s), f = a * a, x0 = .43 - .10 * a - .47 * pow(a, 2.3) - .05 * smoothstep(.20, .0, a), x1 = -.50 + .36 * pow(a, .75) - .06 * a * (1. - a) * 4. * .5; float x = mix(x0, x1, c); // borde de adelante y de atras
  float th = 0., y = 0., z = 0., ds = a / 8.; for(int i = 0; i < 8; i++){ float k = (float(i) + .5) * ds; th = fuerza * (.16 + .94 * k) * sin(fase - 1.7 * k - .75 * c * k) + .10 * k + .10 * fuerza * k; y += sin(th) * ds; z += cos(th) * ds; }
  float g = (.115 * pow(1. - a, 1.5) + .020 * (1. - a)) * pow(c, .55) * pow(1. - c, .75) * 1.9; return vec3(x - .05 * y * a, y * 1.12 + cos(th) * g * lado * (lado > 0. ? 1. : .75) , (z * 1.12 - sin(th) * g * lado * .5) * sign(s)); }
vec3 punto(vec4 v){ if(tipo < .5) return disco(v.x, v.y, v.z);
  if(tipo < 1.5){ float k = v.x; return vec3(.385 + .20 * k, -.012 - .05 * k * k + v.z * .030 * (1. - .55 * k) , v.w * (.155 - .035 * k * k) + v.y * .016); } // cuernos de la cabeza
  float k = v.x; return vec3(-.47 - .85 * k, .03 * k * sin(cola - 2.2 * k) + v.y * .016 * (1. - .85 * k), .07 * k * sin(cola * .8 - 2.6 * k + 1.) + v.z * .016 * (1. - .85 * k)); } // cola fina
void main(){ vec3 p = punto(q); vec3 n = vec3(0., 1., 0.); if(tipo < .5){ float e = .012, sg = q.x < 0. ? -1. : 1.; vec3 a = disco(q.x + e * sg, q.y, q.z) - p, b = disco(q.x, min(.995, q.y + e), q.z) - disco(q.x, max(.005, q.y - e), q.z); n = normalize(cross(a, b) * sg * q.z + vec3(0., 1e-6, 0.)); }
  vb = tipo < .5 ? min(q.y, 1. - q.y) : .3; vN = giro * n; vec3 w = giro * p * esc; vP = sitio.xy + w.xy * (1. + w.z * .9); vec4 c = clip(sale(vP, sitio.z)); c.z = .75 - w.z; gl_Position = c; }`,W0=i=>`precision highp float; varying vec3 vN; varying vec2 vP; varying float vb; uniform vec3 sitio; uniform float ver, bruma; ${i}
void main(){ vec3 n = normalize(vN); float ar = smoothstep(-.15, 1., n.y), ca = pow(1. - abs(n.z), 2.5); vec3 k = mix(vec3(.004, .032, .070), vec3(.018, .105, .185), ar) + vec3(.03, .13, .20) * ca * smoothstep(.1, .9, n.y); // luz que baja de la superficie
  float a = ver * mix(.88, .50, bruma) * smoothstep(.06, .0, D(vP) - sitio.z); gl_FragColor = vec4(k * a, a); }`;function zh(i,e,t){let n=[],s=[],r=[],l=0;for(let T of[1,-1]){for(let M=0;M<=44;M++)for(let p=0;p<=14;p++){let b=M/44*2-1,L=.5-.5*Math.cos(p/14*Math.PI);n.push(Math.sign(b||1)*Math.pow(Math.abs(b),.9)*.995,L,T,0),s.push(0)}for(let M=0;M<44;M++)for(let p=0;p<14;p++){let b=l+M*15+p,L=b+14+1;r.push(b,L,b+1,b+1,L,L+1)}l=s.length}let c=(T,M,p)=>{l=s.length;for(let b=0;b<=p;b++)for(let L=0;L<6;L++){let R=L/6*6.2832;n.push(b/p,Math.cos(R),Math.sin(R),M),s.push(T)}for(let b=0;b<p;b++)for(let L=0;L<6;L++){let R=l+b*6+L,B=l+b*6+(L+1)%6;r.push(R,R+6,B,B,R+6,B+6)}};c(1,1,6),c(1,-1,6),c(2,0,16);let u=new Xt;u.setAttribute("position",new St(new Float32Array(s.length*3),3)),u.setAttribute("q",new St(n,4)),u.setAttribute("tipo",new St(s,1)),u.setIndex(r);let d={...i,sitio:{value:new z},giro:{value:new Je},esc:{value:.05},fase:{value:0},fuerza:{value:.6},cola:{value:0},ver:{value:1},bruma:{value:.4}},h=new Nt(u,Jt({bruma:.7,...t,depthTest:!0,depthWrite:!0,vertexShader:H0(e),fragmentShader:W0(e),uniforms:d,side:Ot}));h.frustumCulled=!1,h.renderOrder=-5;let m=new z,x=new z,y=new z,f=new At,g=new At,S=4.1,E=.7;function A(T,M,p,b,L){let R=.34+.4*Math.max(0,Math.sin(T*.13)*.6+Math.sin(T*.31+1)*.5+.45);E+=(R-E)*Math.min(1,M*.7);let B=6.2832*(.12+.11*E);d.fase.value+=B*M,d.cola.value+=M*1.3,d.fuerza.value=E,S+=M*(.055+.035*E);let X=Math.cos(S),U=Math.sin(S),V=.16*Math.sin(S*2+1);m.set(-Math.sin(S)*1,V,Math.cos(S)*.62).normalize(),x.set(0,1,0),y.crossVectors(m,x).normalize(),x.crossVectors(y,m),f.makeBasis(m,x,y),g.makeRotationX(.42+.1*Math.sin(T*.17)),f.multiply(g),g.makeRotationX(-.46),f.premultiply(g),d.giro.value.setFromMatrix4(f);let $=.5+.5*U,k=Math.sin(d.fase.value-.6)*-.05*E;d.esc.value=b/2.1*(.9+.22*$),d.bruma.value=.58-.36*$,d.sitio.value.set(p[0]+X*p[2],p[1]+.014*Math.sin(S*2-.6)+k*d.esc.value-.012*U,.3),d.ver.value=L,h.visible=L>.01}return{m:h,nadar:A}}var Pr=9,kh={transparent:!0,depthTest:!1,depthWrite:!1,blending:Bi,blendEquation:Hn,blendSrc:Dn,blendDst:Dn,blendSrcAlpha:Us,blendDstAlpha:Dn},Uc={transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1},Si=`uniform sampler2D mapa; uniform float A, Z, tt, ds, t; uniform vec2 C, off, par; uniform vec4 marco;
float D(vec2 P){ return .12 + .88 * texture2D(mapa, clamp(vec2(P.x + .5, P.y * A + .5), .002, .998)).r; }
vec2 en(vec2 q, float d){ return (q - off - par * (d - ds)) * (1. - tt * d) / (Z * (1. - tt * ds)) + C; }
vec2 sale(vec2 P, float d){ return (P - C) * Z * (1. - tt * ds) / (1. - tt * d) + off + par * (d - ds); }
vec4 clip(vec2 q){ return vec4((q + marco.zw) / marco.xy * 2., 0., 1.); }`,X0="varying vec2 q; uniform vec4 marco; void main(){ q = position.xy * .5 * marco.xy - marco.zw; gl_Position = vec4(position.xy, 0., 1.); }",q0=`precision highp float; varying vec2 q; uniform sampler2D foto; uniform float brillo, hondo, bruma, pasos, velo; uniform vec3 tinte; ${Si}
uniform vec4 zona[${Pr}]; uniform vec3 luz[${Pr}]; // zona: centro y radios; luz: encendido, resaltado, profundidad
${$n}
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
  for(int i = 0; i < ${Pr}; i++){ vec2 e = (P - zona[i].xy) / zona[i].zw; float mm = 1. - smoothstep(.55, 1.45, length(e)); mm *= (1. - smoothstep(.10, .26, abs(d - luz[i].z))) * smoothstep(.135, .19, d); enc = max(enc, mm * luz[i].x); res = max(res, mm * luz[i].y); }
  vec3 fria = L * vec3(.30, .62, 1.05) + vec3(.006, .022, .05); vec3 col = mix(fria * .86, c * vec3(.90, 1.04, 1.12) * 1.28, enc); col = mix(col, c * 1.05, .42 * (1. - enc));
  col += res * (pow(L, 1.4) * vec3(.35, .85, 1.25) + vec3(.012, .05, .09)) * (.8 + .2 * sin(t * 1.6));
  float lejos = 1. - smoothstep(.12, .5, d); col = mix(col, tinte, lejos * bruma * (1. - .55 * enc));
  float ang = P.x * A / max(.22, 1.32 - uv.y); float ray = pow(ns(vec2(ang * 11. + t * .045, t * .07)), 2.) * .7 + pow(ns(vec2(ang * 27. - t * .06, t * .09 + 4.)), 2.) * .3; ray *= smoothstep(.18, .92, uv.y); // rayos que entran por la superficie
  col += ray * vec3(.09, .25, .37) * (.40 + .60 * lejos) * (1. - hondo) * (1. - sup * .6);
  vec3 abismo = vec3(.027, .082, .169); col = mix(col, abismo * vec3(.85, 1.25, 1.45), smoothstep(1.0, 1.22, uv.y) * .8); col = mix(col, abismo * .55, smoothstep(.10, -.05, uv.y));
  col *= mix(1., .62, hondo); vec2 w = q * vec2(1., 1.1); col *= 1. - .30 * smoothstep(.30, .95, length(w)); col = mix(col * brillo, tinte * 1.15, velo); gl_FragColor = vec4(col, 1.);
}`,$0=`attribute vec4 pd; attribute vec2 ld; attribute vec3 sig; attribute float s; varying float vs, vl, vd; varying vec2 P; uniform float ancho; ${Si}
void main(){ vec2 a = sale(pd.xy, pd.z), b = sale(sig.xy, sig.z), dir = normalize(b - a + 1e-6); a += vec2(-dir.y, dir.x) * ld.x * ancho; vs = s; vl = ld.x; vd = pd.z; P = pd.xy; gl_Position = clip(a); }`,Y0=`precision highp float; varying float vs, vl, vd; varying vec2 P; uniform float abierto, sel, ver; ${Si}
void main(){ float tapa = smoothstep(.10, .02, D(P) - vd); float on = 1. - smoothstep(abierto - .02, abierto + .02, vs), prox = (1. - on) * (1. - smoothstep(abierto + 1. - .02, abierto + 1.02, vs));
  float nuc = exp(-vl * vl * 34.), halo = exp(-vl * vl * 3.6), pul = pow(max(0., sin(vs * 7. - t * 1.7)), 18.); float raya = step(.45, fract(vs * 26. - t * .4 * prox)); float tramo = 1. - smoothstep(.0, 1.0, abs(vs - sel + .5) - .45);
  vec3 c = mix(vec3(.30, .50, .70), vec3(.25, .70, .95), on); float a = on * (nuc * .75 + halo * .20 + pul * halo * .8 + tramo * halo * .28) + prox * raya * (nuc * .9 + halo * .16) + (1. - on - prox) * raya * nuc * .34;
  c += on * nuc * .45; gl_FragColor = vec4(c * a * (.22 + .78 * tapa) * ver, 1.); }`,Z0=`attribute vec4 a, b; attribute vec2 d; uniform float px, vivo; varying float br; varying vec3 co; ${Si}
void main(){ vec2 P = a.xy + 0. * b.xy; float k = fract(d.x + t * d.y); P = mix(a.xy, b.xy, k); float dd = mix(a.z, b.z, k); br = smoothstep(0., .04, k) * smoothstep(1., .96, k) * vivo; co = d.y > 0. ? vec3(1., .93, .78) : vec3(1., .52, .30); gl_Position = clip(sale(P, dd)); gl_PointSize = px * b.w * Z; }`,J0="precision highp float; varying float br; varying vec3 co; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(co * (pow(max(0., 1. - r), 3.) * .42 + smoothstep(.30, .05, r) * .7) * br, 1.); }",K0=`attribute vec4 grupo; attribute vec4 pez; varying float so, br; varying vec2 b0; uniform float vivo; ${Si}
vec2 ruta(float g, float s, vec4 G){ float dir = G.w; vec2 c = vec2(mod(s * .013 * dir + G.x + 1.6, 2.) - 1., G.y); c.y += .020 * sin(s * .13 + g * 9.) + .010 * sin(s * .29 + g * 3.); c.x += .016 * sin(s * .19 + g * 5.); return c; }
void main(){ float g = grupo.x * 7.; float s = t - pez.z; vec2 p = ruta(g, s, grupo), p2 = ruta(g, s + .25, grupo), v = normalize(p2 - p + 1e-6); float ab = 1. + .35 * sin(t * .17 + g); vec2 o = pez.xy * vec2(.056, .013) * ab * (1. + .25 * sin(t * .23 + pez.z * 2.)); o.y += o.x * .16 * sin(t * .11 + g); p += o + .0025 * vec2(sin(t * .7 + pez.w * 40.), cos(t * .5 + pez.w * 50.));
  float d = grupo.z, e = (.0026 + .0026 * pez.w * pez.w) * mix(.8, 1.5, d); b0 = position.xy; vec2 b = position.xy * vec2(1., .30 + .08 * sin(pez.w * 90.)); float ro = .78 + .22 * sin(t * .4 + pez.w * 30.); b.x *= ro; b.y += sin(t * (5. + pez.w * 3.) + pez.w * 60. + b0.x * 2.4) * .10 * (.6 - b0.x) * .5; vec2 q = p + (v * b.x + vec2(-v.y, v.x) * b.y) * e; br = pez.w; so = (.35 + .35 * pez.w) * vivo * smoothstep(-.99, -.8, p.x) * smoothstep(.99, .8, p.x); so *= smoothstep(.03, .0, D(p) - d); gl_Position = clip(sale(q, d)); }`,j0="precision highp float; varying float so, br; varying vec2 b0; void main(){ float x = b0.x, y = abs(b0.y); float cu = .62 * sqrt(max(0., 1. - pow(abs(x - .12) / .88, 2.))) * mix(1., .55, smoothstep(.1, -.7, x)); float co = smoothstep(-.62, -.98, x) * .55; float m = smoothstep(.16, -.16, y - max(cu, co)) * smoothstep(1., .85, abs(x)); vec3 k = mix(vec3(.030, .125, .215), vec3(.014, .070, .135), smoothstep(-.3, .4, b0.y)) * (1. + .5 * br); float a = m * so; gl_FragColor = vec4(k * a, a); }",Q0=`uniform vec4 sitio; uniform vec2 tam; varying vec2 u; varying vec2 P; ${Si} void main(){ u = uv; float g = sitio.w; vec2 b = position.xy * tam; b = vec2(b.x * cos(g) - b.y * sin(g), b.x * sin(g) + b.y * cos(g)); P = sitio.xy + b; gl_Position = clip(sale(P, sitio.z)); }`,ex=`precision highp float; varying vec2 u; varying vec2 P; uniform sampler2D tex; uniform float ver, motor; uniform vec4 sitio; ${Si} void main(){ vec4 c = texture2D(tex, u); float v = c.a * ver * smoothstep(.06, .0, D(P) - sitio.z); vec3 k = c.rgb * vec3(.82, .95, 1.05); float r = distance(vec2(u.x, (u.y - .5) * .34 + .5), vec2(motor, .5)); vec3 lu = vec3(.12, .45, .95) * pow(max(0., 1. - r * 5.), 3.) * (.75 + .25 * sin(t * 9.)) * ver * smoothstep(.06, .0, D(P) - sitio.z); gl_FragColor = vec4(k * v + lu * .5, v); }`,tx=[[[[212,900],[262,868],[330,846],[430,833],[560,832],[700,840],[860,858],[1010,874],[1150,890],[1215,900]],17,2.9,.017],[[[1405,764],[1500,772],[1620,784],[1720,795]],9,2.2,.04],[[[1150,938],[1290,965],[1420,990],[1560,1016],[1700,1040],[1880,1072]],8,3.6,.034],[[[180,802],[300,806],[400,808],[520,806]],7,1.9,.03]],nx=[{caja:[674,350,370,120],en:[0,0],raiz:[1014,374],punta:[690,446],fuera:.07,orden:1,amp:.3,sesgo:.13},{caja:[934,452,150,100],en:[370,0],raiz:[1024,472],punta:[955,536],fuera:-.05,orden:-1,amp:.26,sesgo:.02,desfase:.35}];function Vh(i,e){let t={t:{value:0},mapa:{value:null},A:{value:1.78},Z:{value:1},tt:{value:0},ds:{value:.3},C:{value:new qe},off:{value:new qe},par:{value:new qe},marco:{value:new xt(1,1,0,0)}},n={...t,foto:{value:null},brillo:{value:1},hondo:{value:0},bruma:{value:.2},velo:{value:0},pasos:{value:e?12:20},tinte:{value:new z(.02,.11,.21)},zona:{value:Array.from({length:Pr},()=>new xt)},luz:{value:Array.from({length:Pr},()=>new z(0,0,.3))},ancho:{value:.012},abierto:{value:0},sel:{value:0},ver:{value:1}},s={value:1},r=new ts(-1,1,1,-1,0,1),a=new si,o=new si,l=new si,c=k=>(k.frustumCulled=!1,k);a.add(c(new Nt(new $t(2,2),Jt({vertexShader:X0,fragmentShader:q0,uniforms:n,depthTest:!1,depthWrite:!1}))));let u=c(new Nt(new Xt,Jt({...kh,linea:!0,vertexShader:$0,fragmentShader:Y0,uniforms:n,side:Ot})));o.add(u);let d=e?5:8,h=e?40:70,m=new ns,x=(()=>{let k=7;return()=>(k=k*16807%2147483647)/2147483647})();m.setAttribute("position",new St([-1,-1,0,0,-1,0,1,-1,0,-1,1,0,0,1,0,1,1,0],3)),m.setIndex([0,1,3,1,4,3,1,2,4,2,5,4]);{let k=[],F=[],Y=[.13,.055,.16,-.01,.2,.085,.03,.175];for(let I=0;I<d;I++)for(let O=0;O<h;O++){let Q=x()*6.283,ne=Math.sqrt(x());k.push(I/7*1.37%2,Y[I],[.16,.3,.14,.26,.2,.34,.17,.24][I],I%2?-1:1),F.push(Math.cos(Q)*ne*(1+x()*.5),Math.sin(Q)*ne,x()*1.4,x())}m.setAttribute("grupo",new ri(new Float32Array(k),4)),m.setAttribute("pez",new ri(new Float32Array(F),4))}l.add(c(new Nt(m,Jt({...Uc,vertexShader:K0,fragmentShader:j0,uniforms:{...t,vivo:s},side:Ot}))));let y=new Xt,f=c(new es(y,Jt({...kh,vertexShader:Z0,fragmentShader:J0,uniforms:{...t,px:{value:1},vivo:s}})));l.add(f);let g=[{k:"nave1",w:.105,y:.075,d:.3,v:.0125,dir:1,t0:6,motor:.06,espera:34},{k:"nave2",w:.11,y:-.012,d:.33,v:.0105,dir:-1,t0:20,motor:.92,espera:41}].map(k=>{let F={...t,tex:{value:null},sitio:{value:new xt(9,0,k.d,0)},tam:{value:new qe(k.w,k.w*.3)},ver:{value:0},motor:{value:k.motor}},Y=c(new Nt(new $t(1,1),Jt({...Uc,vertexShader:Q0,fragmentShader:ex,uniforms:F})));return Y.visible=!1,l.add(Y),{...k,m:Y,uu:F}}),S=zh(t,Si,Uc),E=null,A=new si().add(S.m),T=new ts(-.5,.5,.5,-.5,-5,5);(async()=>{let[k,F,Y,I,O]=await Promise.all([i("nave1.webp"),i("nave2.webp"),i("ballena.webp"),i("vol-orca.png"),i("ballena-aletas.webp")]);[k,F].forEach((Q,ne)=>{Q.colorSpace=sn,g[ne].uu.tex.value=Q,g[ne].uu.tam.value.y=g[ne].w*Q.image.height/Q.image.width,g[ne].m.visible=!0}),E=Xo("orca",Y,I.image,qo.orca,e?.5:.8,`${Si} varying vec2 vq;`,{tex:O,lista:nx}),Object.assign(E.u,t,{cauE:{value:.16},brillo:{value:.98}}),E.u.tono.value.setRGB(.88,.98,1.04),E.u.sat.value=.82,A.add(E.malla)})().catch(()=>{});let M=11,p=()=>(M=M*16807%2147483647)/2147483647,b={},L=null,R=[],B=12;async function X(k,F,Y){b[k]||(b[k]=Promise.all([i(k==="alto"?"ciudad-movil.webp":"ciudad.webp"),i(k==="alto"?"mapa-movil.png":"mapa.png")]));let[I,O]=await b[k];for(let ye of[I,O])ye.colorSpace=sn,ye.generateMipmaps=!1,ye.minFilter=nn;n.foto.value=I,t.mapa.value=O;let Q=t.A.value=I.image.width/I.image.height,ne=document.createElement("canvas");ne.width=O.image.width,ne.height=O.image.height;let ke=ne.getContext("2d",{willReadFrequently:!0});ke.drawImage(O.image,0,0);let Z=ke.getImageData(0,0,ne.width,ne.height).data,le=(ye,rt)=>.12+.88*Z[(Math.max(0,Math.min(ne.height-1,rt*ne.height|0))*ne.width+Math.max(0,Math.min(ne.width-1,ye*ne.width|0)))*4]/255;L=F,R=Y.map((ye,rt)=>{let ut=F[ye],je={x:ut.x-.5,y:(.5-ut.y)/Q,d:le(ut.x,ut.y)};return n.zona.value[rt].set(je.x,je.y,ut.rx,ut.ry/Q),n.luz.value[rt].z=je.d,je});let xe=new hr(R.slice(0,8).map(ye=>new z(ye.x,ye.y,ye.d*.4)),!1,"centripetal"),Ce=60,he=[],Le=[],Qe=[],Ue=[],ot=[],me=ye=>{let rt=xe.getPoint(Math.min(1,Math.max(0,ye/(Ce*7))));return[rt.x,rt.y-.012*Math.sin(Math.PI*(ye/Ce%1)),rt.z/.4]};for(let ye=0;ye<=Ce*7;ye++){let rt=me(ye),ut=ye<Ce*7?me(ye+1):me(ye).map((je,D)=>2*je-me(ye-1)[D]);for(let je of[-1,1])he.push(...rt,1),Le.push(...ut),Qe.push(je,0),Ue.push(ye/Ce);if(ye<Ce*7){let je=ye*2;ot.push(je,je+1,je+2,je+1,je+3,je+2)}}let ue=u.geometry;ue.setAttribute("position",new St(new Float32Array(Ue.length*3),3)),ue.setAttribute("pd",new St(he,4)),ue.setAttribute("sig",new St(Le,3)),ue.setAttribute("ld",new St(Qe,2)),ue.setAttribute("s",new St(Ue,1)),ue.setIndex(ot);let Te=ye=>k==="alto"?(ye-824)/675-.5:ye/1920-.5,Ne=ye=>(.5-ye/1080)/Q,et=[],He=[],tt=[];for(let[ye,rt,ut,je]of tx){let D=ye.map((We,Se)=>Se?Math.hypot(We[0]-ye[Se-1][0],We[1]-ye[Se-1][1]):0),vt=D.reduce((We,Se)=>We+Se,0);ye.slice(1).forEach((We,Se)=>{let ie=ye[Se],yt=Math.max(1,Math.round(rt*D[Se+1]/vt));for(let Re=0;Re<yt;Re++)for(let De of[1,-1])et.push(Te(ie[0]),Ne(ie[1])+De*.0011,le(Te(ie[0])+.5,ie[1]/1080),0),He.push(Te(We[0]),Ne(We[1])+De*.0011,le(Te(We[0])+.5,We[1]/1080),ut),tt.push((Re+p())/yt,De*je*vt/D[Se+1]/1.6)})}y.setAttribute("position",new St(new Float32Array(et.length/4*3),3)),y.setAttribute("a",new St(et,4)),y.setAttribute("b",new St(He,4)),y.setAttribute("d",new St(tt,2)),f.material.uniforms.px.value=1}let U=(k,F)=>{let Y=t.Z.value*(1-t.tt.value*t.ds.value)/(1-t.tt.value*F);return[(k.x-t.C.value.x)*Y+t.off.value.x+t.par.value.x*(F-t.ds.value),(k.y-t.C.value.y)*Y+t.off.value.y+t.par.value.y*(F-t.ds.value),Y]},V=k=>{let F=R[k];if(!F)return{x:0,y:0};let[Y,I]=U(F,F.d),O=t.marco.value;return{x:(Y+O.z)/O.x+.5,y:.5-(I+O.w)/O.y}};function $(k,F,Y){t.t.value=k;let I=t.A.value<1;s.value=Math.max(0,1-n.hondo.value*1.3)*(1-n.velo.value),f.material.uniforms.px.value=Y;for(let O of g){let Q=1.5/O.v/10+O.espera,ne=(k+O.t0)%Q*O.v*10*(I?1.3:1),ke=-.62+ne*1;O.uu.sitio.value.set(O.dir*(ke*(I?1.4:1)),O.y/(I?.62:1)*1+Math.sin(k*.5+O.t0)*.0016+Math.sin(ne*3)*.006*O.dir,O.d,Math.sin(k*.35+O.t0)*.012+Math.cos(ne*3)*.02),O.uu.tam.value.x=O.w*(I?1.7:1),O.uu.tam.value.y=O.uu.tam.value.x*(O.uu.tex.value?O.uu.tex.value.image.height/O.uu.tex.value.image.width:.3),O.uu.ver.value=s.value*(Math.abs(O.uu.sitio.value.x)<.6?1:0)||0}if(S.nadar(k,F,I?[.15,.345,.23]:[.27,.15,.15],I?.27:.125,s.value),E){let O=I?.62:.345,Q=.0135*(I?1.5:1),ne=152;B+=F;let ke=B%ne,Z=-.5-O*.62+ke*Q,le=(I?.305:.152)+Math.sin(ke*.055+.6)*.016-ke*22e-5,xe=.36,[Ce,he,Le]=U({x:Z,y:le},xe);E.nadar(k,F,.95+.15*Math.sin(k*.11),.1*Math.sin(k*.07)),E.malla.position.set(Ce,he,0),E.malla.scale.setScalar(O*Le),E.malla.rotation.z=.06+Math.cos(ke*.055+.6)*.035,E.malla.rotation.y=-.08+.06*Math.sin(k*.09),E.dOcl.value=xe,E.u.ver.value=s.value,E.u.velo.value=.2,E.u.agua.value.setRGB(.035,.2,.36),E.malla.visible=Z<.5+O*.7&&s.value>.01;let Qe=t.marco.value;T.left=-Qe.x/2-Qe.z,T.right=Qe.x/2-Qe.z,T.top=Qe.y/2-Qe.w,T.bottom=-Qe.y/2-Qe.w,T.updateProjectionMatrix()}}return{u:n,usar:X,proyecta:V,anima:$,lugar:k=>L[k],salta:k=>{B=k},listo:()=>!!E,pinta(k,F){k.render(a,r),s.value>.01&&(k.render(l,r),k.clearDepth(),k.render(A,T)),F&&k.render(o,r)}}}function Hh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Xt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in d.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(d.attributes[x]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in d.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(d.morphAttributes[x]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,u),c+=x}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let m=i[h].index;for(let x=0;x<m.count;++x)d.push(m.getX(x)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Gh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let m=[];for(let y=0;y<a[u].length;++y)m.push(a[u][y][h]);let x=Gh(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}}return l}function Gh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?_n:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new kt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,m=u.count;h<m;h++)for(let x=0;x<t;x++){let y=u.getComponent(h,x);o.setComponent(h+d,x,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var ix=new Float64Array(1),yb=new Int32Array(ix.buffer);var Wh=(i,e,t)=>i+(e-i)*t,Ws=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Ir=Math.PI,$o={transparent:!0,depthWrite:!1,blending:Bi,blendEquation:Hn,blendSrc:Dn,blendDst:Dn,blendSrcAlpha:Us,blendDstAlpha:Dn},Yn=-.6,Mn=-2.7,Fc=.1,Vi=1.62,rn=1.5,qs=.5,hi={cada:5,n:2,w:1.16,h:.51},sx=0,rx=1,Xs=2,Xh=3,en=(i,e,t,n,s,r,a=sx)=>{let o=new Di(i,e,t).translate(n,s,r).toNonIndexed();if(o.deleteAttribute("uv"),i>=Vi)for(let l of["position","normal"])o.setAttribute(l,new kt(o.attributes[l].array.slice(36),3));return o.setAttribute("em",new kt(new Float32Array(o.attributes.position.count).fill(a),1)),o},ax=()=>{let i=Mn,e=Yn,t=(e+rn)/2,n=rn-e,s=Vi+.004;return[en(.25,n,.2,0,t,i),en(.17,n-.56,.03,0,t+.02,i+.108),...[-.098,.098].map(r=>en(.007,n-.5,.012,r,t+.02,i+.104,Xs)),...[-.142,.142].map(r=>en(.014,n,.06,r,t,i,Xs)),en(.31,.2,.27,0,e+.115,i+.01),en(.33,.022,.3,0,e+.222,i+.01),en(.29,.035,.25,0,rn-.265,i+.01),en(s,.15,.15,0,e+.095,i),en(s,.018,.2,0,e+.176,i+.005),en(s,.006,.012,0,e+.15,i+.078,Xs),en(s,.008,.02,0,e+.01,i+.06,Xh),en(s,.15,.34,0,rn-.165,i+.05),en(s,.09,.52,0,rn-.045,i+.12),en(s,.007,.012,0,rn-.215,i+.222,Xs),en(s,.01,.03,0,rn-.243,i+.13,Xh),en(.058,.46,.045,0,qs,i+.15,rx),...[-1,1].map(r=>en(.074,.016,.06,0,qs+r*.238,i+.15,Xs)),en(.03,.54,.02,0,qs,i+.128,Xs)]},tn=i=>i.toFixed(3),$s="uniform vec3 agua; uniform float abre, t; uniform vec2 niebla; const vec3 CAL = vec3(1., .775, .53); vec3 mar(vec3 c, vec3 W){ float f = 1. - exp(-max(0., cameraPosition.z - W.z - niebla.x) * niebla.y); vec3 a = agua * (.72 + .55 * smoothstep(-.6, 2.2, W.y)); return mix(c, a, clamp(f, 0., 1.)) * mix(.50, 1., abre); }",Bc=`uniform sampler2D foto; uniform vec4 vista; uniform float corre; vec3 ciudad(vec3 O, vec3 D, float borr){ vec3 H = O + D * ((${tn(Mn-1.2)} - O.z) / D.z); vec2 u = vec2(H.x * vista.y + vista.x + corre, (H.y - ${tn(Yn)}) * vista.w + vista.z); return texture2D(foto, vec2(u.x, clamp(u.y, .003, .997)), borr).rgb; }`,ox="varying vec3 vW; void main(){ vec4 W = modelMatrix * vec4(position, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }",lx=`precision highp float; varying vec3 vW; ${$s} ${Bc} ${$n}
void main(){ vec3 W = vW; W.x += (ns(vec2(vW.x * 3., vW.y * 4. + t * .2)) - .5) * .02; vec3 c = ciudad(W, vec3(0., 0., -1.), 0.) * vec3(.80, .95, 1.03);
  float an = (vW.x + 1.) / (4.2 - vW.y), ray = pow(ns(vec2(an * 13. + t * .05, t * .07)), 2.) * smoothstep(-.6, 2., vW.y); c += ray * vec3(.08, .22, .34) * .6; gl_FragColor = vec4(mix(c, agua * 1.15, .16) * mix(.50, 1., abre), 1.); }`,cx="attribute float em; attribute float ix; uniform float P, avance, total; varying vec3 vN, vW, vL; varying float vE; void main(){ vec3 p = position; p.x += mod(ix * P - avance + total * .5, total) - total * .5; vL = position; vN = normal; vE = em; vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }",ux=`precision highp float; varying vec3 vN, vW, vL; varying float vE; ${$s} ${$n} ${Dc}
void main(){ vec3 N = normalize(vN); float fr = max(0., N.z), lat = abs(N.x), arr = max(0., N.y), aba = max(0., -N.y), dy = vL.y - ${tn(qs)}, y = vL.y;
  float lam = 1. / (1. + vL.x * vL.x * 34. + max(0., abs(dy) - .16) * max(0., abs(dy) - .16) * 11.) * step(abs(vL.x), .2); // lo que alumbra la lampara de la pilastra
  float cor = exp(-max(0., ${tn(rn-.24)} - y) * 3.4) * step(y, ${tn(rn-.23)}), zoc = exp(-(y - ${tn(Yn)}) * 13.); // cornisa hacia abajo y zocalo hacia el piso
  vec3 cal = CAL * abre * ((lam * .95 + cor * .85) * (fr + .45 * lat) + zoc * .5 * fr + aba * (cor + step(${tn(rn-.27)}, y)) * .95 + arr * (lam * .4 + .16)); vec3 azul = vec3(.16, .34, .52) * (.42 * fr + 1.15 * lat + .75 * arr + .25 * aba);
  vec2 m = vec2(abs(vL.x), vL.y); // la veta va en espejo, como las placas de piedra abiertas en libro: asi tampoco se ve la union entre tramos
  float ve = ns(m * vec2(5., 2.3) + 3.) * .6 + ns(m * vec2(31., 19.)) * .25; float hilo = pow(1. - abs(ns(m * vec2(3.2, 1.3) + ns(m * 5.) * .9) - .5) * 2., 16.);
  vec3 b = vec3(.300, .305, .330) * (.72 + .42 * ve) + hilo * .05; vec3 col = b * (azul + cal * 2.3);
  if(vE > 1.5 && vE < 2.5) col = vec3(.46, .50, .55) * (azul * 1.2 + cal * 1.35 + .05);
  else if(vE > 2.5) col = mix(vec3(.10, .15, .20), vec3(1., .86, .66), abre);
  else if(vE > .5){ float al = ns(vL.xy * vec2(26., 9.) + ns(vL.xy * 14.) * 2.); col = mix(vec3(.20, .26, .32), mix(vec3(.95, .76, .57), vec3(1., .915, .80), smoothstep(.036, .004, abs(vL.x)) * smoothstep(.26, .08, abs(dy))) * (.90 + .12 * al), abre); }
  else if(abs(vL.x) < .17){ float ca = cau(vec2(vW.x * 1.4 + vL.x, vW.y * 1.4 + vW.z), t); col += vec3(.35, .62, .82) * ca * (.035 * fr + .10 * arr); }
  vec3 c = mar(col, vW); gl_FragColor = vec4(vE > .5 && (vE < 1.5 || vE > 2.5) ? mix(c, col, .92 * abre) : c, 1.); }`,hx=`precision highp float; varying vec3 vW; uniform float avance, P, sombra; uniform vec2 sitio; ${$s} ${Bc} ${$n}
float fil(float d, float a, float w){ return smoothstep(a + w, a - w * .2, abs(d)) * min(1., a / w * 1.6 + .25); }
void main(){ vec2 p = vec2(vW.x + avance, vW.z - (${tn(Mn)})); vec3 V = normalize(vW - cameraPosition); float L = P * .5; vec2 g = vec2((fract(p.x / L + .5) - .5) * L, (fract((p.y - .42) / L + .5) - .5) * L), id = floor(vec2(p.x / L, (p.y - .42) / L));
  vec2 fw = max(fwidth(p), vec2(.0005)), q = mat2(.83, .56, -.56, .83) * p * vec2(1., 1.25) + id * 5.3; float nu = ns(q * 2.1) * .6 + ns(q * 5.3) * .3, ve = nu, fi = smoothstep(.05, .015, fw.y); // vetas largas en diagonal, finas y pocas
  float hi = pow(1. - abs(ns(vec2(q.x * .55, q.y * 2.3) + nu * .75) - .5) * 2., 30.) * .75 * fi * ns(q * 1.3 + 4.) + pow(1. - abs(ns(vec2(q.x * 1.1, q.y * 4.6) + 7. + nu * .9) - .5) * 2., 34.) * .28 * fi; float tono = .82 + .30 * h1(id + 4.); vec3 b = vec3(.052, .070, .100) * tono * (.75 + .6 * ve) + vec3(.150, .165, .185) * hi;
  float an = abs(g.x) + abs(g.y), ro = smoothstep(.080 + max(fw.x, fw.y), .078, an), li = max(max(fil(g.x, .0050, fw.x), fil(g.y, .0050, fw.y)), fil(an - .098, .0045, max(fw.x, fw.y))) * (1. - ro), bo = max(fil(p.y - .235, .010, fw.y), fil(p.y - .285, .004, fw.y)); float cl = max(max(ro * .82, li * .75), bo); vec3 pie = vec3(.40, .41, .43) * (.80 + .35 * ns(p * 21.)); b = mix(b, pie, cl);
  float cx = (fract(p.x / P + .5) - .5) * P, zo = exp(-max(0., p.y - .07) * 3.6), foco = exp(-(cx * cx * 5.5 + (p.y - .62) * (p.y - .62) * 3.4)); vec3 col = b * (vec3(.42, .72, .98) * .85 + CAL * abre * (zo * 5.2 + foco * 4.4 + 1.1));
  // reflejo: se estira hacia arriba para que alcance a verse el ventanal (la camara va casi a ras del piso)
  float k = (${tn(Mn)} - vW.z) / V.z, on = ns(vec2(p.x * 7., p.y * 3.)) - .5; vec3 H = vW + vec3(V.x, -V.y, V.z) * k; float hy = (H.y - ${tn(Yn)}) * 3.6, hx = H.x + avance + on * .012, bl = .35 + p.y * .5, dx = (fract(hx / P + .5) - .5) * P, col1 = smoothstep(.17, .11, abs(dx));
  vec3 re = ciudad(vec3(H.x, ${tn(Yn)} + hy * .85, ${tn(Mn)}), vec3(V.x, 0., V.z), 2.6) * vec3(.62, .86, 1.) * smoothstep(.16, .30, hy); re = mix(re, vec3(.05, .07, .10), col1);
  re += CAL * abre * (exp(-pow(dx / (.045 + .05 * bl), 2.)) * smoothstep(.30, .75, hy) * smoothstep(1.75, 1.15, hy) * 1.7 + exp(-pow((hy - .02) * 9., 2.)) * .8 + col1 * .10); float fre = .20 + .80 * pow(1. - max(0., -V.y), 4.); col += re * fre * .62 * (1. - .35 * cl);
  float so = exp(-dot((vW.xz - sitio) * vec2(1.7, 3.4), (vW.xz - sitio) * vec2(1.7, 3.4))) * sombra; col *= 1. - .5 * so; gl_FragColor = vec4(mar(col, vW), 1.); }`,dx=`precision highp float; varying vec3 vW; uniform float avance, P; ${$s} ${$n}
void main(){ vec2 p = vec2(vW.x + avance, vW.z - (${tn(Mn)})); float L = P * .5; vec2 g = vec2((fract(p.x / P + .5) - .5) * P, (fract((p.y - .72) / L + .5) - .5) * L); float d = length(g), pn = max(smoothstep(.030, .018, abs(abs(g.x) - P * .5)), smoothstep(.030, .018, abs(abs(g.y) - L * .5)));
  vec3 b = vec3(.125, .135, .160) * (1. - .45 * pn) * (.9 + .2 * ns(p * 6.)); vec3 col = b * (vec3(.20, .40, .60) + CAL * abre * (.55 + 1.6 * exp(-d * 7.) + 1.5 * exp(-max(0., p.y - .38) * 5.))); float w = fwidth(d) + .002; col = mix(col, vec3(.40, .42, .46), smoothstep(.052 + w, .052, d)); vec3 fo = mix(vec3(.12, .16, .2), vec3(1., .91, .76), abre), c = mar(col, vW); gl_FragColor = vec4(mix(c, fo, smoothstep(.040 + w, .040 - w, d)), 1.); }`,fx=`precision highp float; varying vec3 vW; uniform float avance, P, viY, viA; uniform sampler2D vinilo; ${$s} ${Bc} ${$n}
void main(){ float X = vW.x + avance, k = floor(X / P), lx = X - (k + .5) * P, bo = P * .5 - .14 - abs(lx); vec3 V = vW - cameraPosition; float pv = h1(vec2(k, 3.)); float s = lx * .9 - vW.y * .42 + V.x * .06 + pv * .25; float br = smoothstep(-.30, -.10, s) * smoothstep(.12, .05, s) * .8 + smoothstep(.20, .23, s) * smoothstep(.36, .31, s) * .5;
  vec3 c = vec3(.50, .78, 1.) * br * (.045 + .05 * smoothstep(-.2, 1.4, vW.y)); float dy = max(0., abs(vW.y - ${tn(qs)}) - .16); c += CAL * abre * (exp(-max(0., bo) * 8.) / (1. + dy * dy * 9.) * .17 + exp(-max(0., ${tn(rn-.24)} - vW.y) * 5.) * .22 + exp(-(vW.y - ${tn(Yn+.18)}) * 9.) * .06);
  float a = 0.; vec2 u = vec2(lx / ${tn(hi.w)}, (vW.y - viY) / ${tn(hi.h)}) + .5; float cu = mod(floor(k / ${hi.cada}.), ${hi.n}.); vec3 m = texture2D(vinilo, vec2(u.x, (clamp(u.y, 0., 1.) + ${hi.n-1}. - cu) / ${hi.n}.)).rgb;
  if(mod(k, ${hi.cada}.) == 2. && u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.){ // pelicula esmerilada: deja pasar la luz de la ciudad, pero borrosa
    vec3 f = mix(ciudad(vW, V, 5.2), vec3(.66, .82, .95), .40) + CAL * abre * .10 * exp(-max(0., bo) * 3.2) + (ns(vW.xy * 160.) - .5) * .018; f = mix(f, vec3(.97, .985, 1.), m.g); f = mix(f, vec3(.70, .97, .16), m.b); a = max(m.r, max(m.g, m.b)) * viA; c = c * (1. - a * .7) + f * a * mix(.50, 1., abre); }
  gl_FragColor = vec4(c, a); }`,Oc="attribute float ix; uniform float P, avance, total, paso, vel; varying vec2 v; varying float vx; void main(){ v = uv; vec3 p = position; float x = mod(ix * P * paso - avance * vel + total * .5, total * paso) - total * .5; vx = x; p.x += x; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",px=`precision highp float; varying vec2 v; varying float vx; uniform float t, abre; ${$n} void main(){ float a = pow(max(0., sin(v.x * 3.1416)), 2.) * pow(v.y, 1.4) * (.35 + .9 * ns(vec2(v.x * 7. + vx * 3., t * .13)) * ns(vec2(v.x * 15. - t * .1, vx))); gl_FragColor = vec4(vec3(.50, .78, .98) * a * .11 * (.25 + .75 * abre), 1.); }`,mx="precision highp float; varying vec2 v; uniform float abre; void main(){ vec2 p = (v - .5) * vec2(.9, 1.2); p.y = sign(p.y) * max(0., abs(p.y) - .20); float d = length(p), a = exp(-d * 6.) * .30; gl_FragColor = vec4(vec3(1., .72, .47) * max(0., a - .021) * smoothstep(-.02, .10, d) * abre, 1.); }",gx=`precision highp float; varying vec2 v; uniform float t, abre; ${$n} void main(){ float y = 1. - v.y, an = .13 + .37 * y, x = abs(v.x - .5) / an, a = pow(max(0., 1. - x), 1.6) * smoothstep(0., .04, y) * pow(v.y, 1.25) * (.72 + .5 * ns(vec2(v.x * 9., v.y * 3. + t * .16))); gl_FragColor = vec4(vec3(1., .76, .50) * a * .26 * abre, 1.); }`,xx="attribute float s; uniform float px, avance, t, foco; varying float a; void main(){ vec3 p = position; p.x = mod(p.x - avance * 1. + 5., 10.) - 5.; p.y += .05 * sin(t * .5 + s * 40.); p.y = mod(p.y - t * .012 * s + .7, 2.6) - .7; vec4 m = viewMatrix * vec4(p, 1.); float d = -m.z, b = abs(d - foco); gl_PointSize = px * (.010 + .006 * s + b * .0085) / d; a = (.30 + .5 * s) / (1. + b * b * 5.) * smoothstep(.3, .9, d) * smoothstep(5., 3.6, abs(p.x)); gl_Position = projectionMatrix * m; }",vx="precision highp float; varying float a; uniform float abre; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.50, .78, .95) * smoothstep(1., .25, r) * a * mix(.35, 1., abre), 1.); }",_x=`attribute vec4 f; uniform float t, avance, aba, esc; uniform vec3 cen; varying vec3 vN, vW; varying float vs, vb;
vec3 cam(float s){ return vec3(.52 * sin(s * .30) + .10 * sin(s * .67 + 1.), .13 * sin(s * .43 + .6) + .04 * sin(s * 1.0), .50 * cos(s * .30) - .10); }
void main(){ float s = t * .8 - f.w * 1.25; vec3 c = cam(s), d = normalize(cam(s + .06) - c + vec3(.05, 0., 0.)); d.y *= .7; d = normalize(d); vec3 l = normalize(cross(vec3(0., 1., 0.), d)), u = cross(d, l); float ap = aba * (1. + .30 * sin(t * .37)); vec3 o = f.xyz * vec3(.33, .23, .30) * ap + .012 * vec3(sin(t * 1.3 + f.w * 50.), sin(t * 1.1 + f.w * 70.), cos(t * 1.2 + f.w * 60.));
  vec3 p = position; float w = sin(p.x * 3.2 - t * (11. + f.w * 4.) + f.w * 90.) * .16 * (.55 - p.x); p.z += w; float e = esc * (.75 + .5 * fract(f.w * 17.)); vec3 W = cen + c + l * o.x + u * o.y + d * o.z + (d * p.x + u * p.y + l * p.z) * e; vec3 n = normal; vN = normalize(d * n.x + u * n.y + l * n.z); vW = W; vs = p.x; vb = p.y; gl_Position = projectionMatrix * viewMatrix * vec4(W, 1.); }`,yx=`precision highp float; varying vec3 vN, vW; varying float vs, vb; ${$s} void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); if(dot(N, V) < 0.) N = -N; float lo = smoothstep(.12, -.10, vb); vec3 b = mix(vec3(.020, .095, .165), vec3(.24, .47, .62), lo * .75); float br = pow(max(0., dot(reflect(-V, N), normalize(vec3(.1, 1., .35)))), 9.); vec3 c = b * (.45 + .75 * max(0., N.y) + .25 * abs(N.z)) + vec3(.55, .80, .95) * br * .40 + CAL * abre * (br * .45 + pow(max(0., N.y), 2.) * .16); c = mix(c, vec3(.02), smoothstep(.03, .02, length(vec2(vs - .36, vb - .02)))); gl_FragColor = vec4(mar(c, vW), 1.); }`;function bx(){let i=[],n=[],s=[];for(let o=0;o<=9;o++){let l=o/9,c=.5-l*.82,u=Math.pow(Math.sin(Ir*Math.min(1,.06+l*.9)),.8)*.135;for(let d=0;d<8;d++){let h=d/8*2*Ir;n.push(c,Math.sin(h)*u,Math.cos(h)*u*.46)}}for(let o=0;o<9;o++)for(let l=0;l<8;l++){let c=o*8+l,u=o*8+(l+1)%8;s.push(c,c+8,u,u,c+8,u+8)}let r=n.length/3;n.push(-.29,0,0,-.5,.15,0,-.42,0,0,-.5,-.15,0,.1,.125,0,-.12,.1,0,-.1,.185,0),s.push(r,r+1,r+2,r,r+2,r+3,r+4,r+6,r+5);let a=new Xt;return a.setAttribute("position",new St(n,3)),a.setIndex(s),a.computeVertexNormals(),a}function qh(i,e){let t=new si,n=new mn(33,1,.05,60),s=20,r=(I,O,Q)=>({value:new z(I,O,Q)}),a={t:{value:0},abre:{value:1},avance:{value:0},corre:{value:0},agua:{value:new at(.04,.205,.375)},niebla:{value:new qe(2.1,.11)},foto:{value:null},vista:{value:new xt(.65,.115,.27,.205)},P:{value:Vi},total:{value:s*Vi}},o=I=>(I.frustumCulled=!1,I),l=I=>new ri(Float32Array.from({length:I},(O,Q)=>Q),1),c=(I,O)=>{let Q=new ns;Q.index=I.index;for(let ne in I.attributes)Q.setAttribute(ne,I.attributes[ne]);return Q.setAttribute("ix",l(O)),Q.instanceCount=O,Q},u=(I,O,Q,ne,ke,Z=0)=>{let le=o(new Nt(I,ke));return le.position.set(O,Q,ne),le.renderOrder=Z,t.add(le),le},d=(I,O={},Q={})=>Jt({uniforms:{...a,...O},vertexShader:ox,fragmentShader:I,...Q});u(new $t(34,9),0,2.6,Mn-1.2,d(lx,{},{depthWrite:!1}),.3);let h=u(new $t(34,9).rotateX(-Ir/2),0,Yn,Mn+4.5,d(hx,{sombra:{value:1},sitio:{value:new qe}}),.1);u(new $t(34,9).rotateX(Ir/2),0,rn,Mn+4.5,d(dx),.2),u(c(Hh(ax()),s),0,0,0,Jt({uniforms:a,vertexShader:cx,fragmentShader:ux}));let m={vinilo:{value:null},viY:{value:.9},viA:{value:1}};u(new $t(34,rn-Yn),0,(rn+Yn)/2,Mn+.012,d(fx,m,{bruma:.74,animal:!1,transparent:!0,premultipliedAlpha:!0,depthWrite:!1})),u(c(new $t(.62,4.6).applyMatrix4(new At().makeShear(0,0,.28,0,0,0)).translate(.2,1.35,-.9),9),0,0,0,Jt({...$o,uniforms:{...a,total:{value:9*Vi},paso:{value:1.31},vel:{value:.82}},vertexShader:Oc,fragmentShader:px,side:Ot}),1),u(c(new $t(.9,1.2).translate(0,qs,Mn+.19),s),0,0,0,Jt({...$o,uniforms:{...a,paso:{value:1},vel:{value:1}},vertexShader:Oc,fragmentShader:mx}),1),u(c(new $t(1,rn-Yn).translate(0,(rn+Yn)/2,Mn+.72),s),0,0,0,Jt({...$o,uniforms:{...a,paso:{value:1},vel:{value:1}},vertexShader:Oc,fragmentShader:gx,side:Ot}),1);let x=e?150:320,y=new Xt,f=new Float32Array(x*3),g=new Float32Array(x);for(let I=0;I<x;I++)f.set([Math.random()*10-5,Math.random()*2.6-.7,Math.random()*3.6-1.9],I*3),g[I]=Math.random();y.setAttribute("position",new kt(f,3)),y.setAttribute("s",new kt(g,1));let S=o(new es(y,Jt({...$o,uniforms:{...a,px:{value:800},foco:{value:2.4}},vertexShader:xx,fragmentShader:vx})));S.renderOrder=6,t.add(S);let E=e?90:170,A=c(bx(),E),T=new Float32Array(E*4);for(let I=0;I<E;I++){let O,Q,ne;do O=Math.random()*2-1,Q=Math.random()*2-1,ne=Math.random()*2-1;while(O*O+Q*Q+ne*ne>1);T.set([O,Q,ne,Math.random()],I*4)}A.setAttribute("f",new ri(T,4));let M=o(new Nt(A,Jt({bruma:.3,uniforms:{...a,aba:{value:1},esc:{value:.085},cen:{value:new z}},vertexShader:_x,fragmentShader:yx,side:Ot})));M.visible=!1,t.add(M);let p={cria:.96,explorador:1,cazador:1.04,depredador:1.02,gran_blanco:1.1,ballena:1.22,alfa:1.26},b={},L=null,R=1,B=1,X=null,U=null,V=null,$=1,k=0,F={x:-2.4,vx:0,y:0,esp:1,vel:1,ars:0};async function Y(I){if(b[I])return b[I];let[O,Q]=await Promise.all([i(`tib-${I}.webp`),i(`vol-${I}.png`)]),ne=Xo(I,O,Q.image,qo[I],e?.62:1);return ne.malla.visible=!1,ne.malla.renderOrder=3,ne.u.agua.value.copy(a.agua.value),ne.u.niebla.value.set(2.2,.16),ne.u.salon.value.set(1,0,Vi),t.add(ne.malla),b[I]=ne}return{c:a,est:F,get tib(){return L},get listo(){return!!X},async prepara(I){if(!a.foto.value){let[O,Q]=await Promise.all([i("salon.webp"),i("vinilos.webp")]);O.colorSpace=Q.colorSpace=sn,Q.anisotropy=8,O.wrapS=Ts,a.foto.value=O,m.vinilo.value=Q}I.animal&&await Y(I.animal)},async entrar(I,O){await this.prepara(I);for(let Q in b)b[Q].malla.visible=!1;L=I.animal?b[I.animal]:null,L&&(L.malla.visible=!0,L.u.escan.value=I.id==="lab"?1:0,L.tam=p[I.animal]||1,L.id=I.animal),M.visible=I.id==="gratis",F.x=-2.7,V=null,F.fuerza=1.25,F.sala=I.id,a.avance.value=(hi.cada*k+++2.5)*Vi-2.1,$=O?1:0,a.abre.value=$,L&&(L.u.luzT.value=O?1:0)},abrir(I){$=I?1:0},abierto:()=>a.abre.value,tam(I,O,Q){R=I,B=O,n.aspect=I/O,S.material.uniforms.px.value=O*Q,V=null},cuadro(I,O,Q,ne,ke){if(Q&&Q.w&&(X=Q),!X)return;U||(U={...X});for(let Te of["x","y","w","h"])U[Te]=Math.abs(U[Te]-X[Te])>400?X[Te]:Ws(U[Te],X[Te],O,5);F.ars=Ws(F.ars,ne,O,2.2);let Z=F.ars,le=L?L.tam:.95,xe=Math.tan(n.fov*Ir/360),Ce=1.1*le/(2*xe*n.aspect*U.w/R),he=.8*le/(2*xe*U.h/B),Le=Math.min(5.2,Math.max(1.55,Ce,he))*Wh(1,.92,Z);if(!V){let Te=U.y+6+hi.h*B/(4*xe*(Le-Mn));m.viY.value=Math.min(rn-.3-hi.h/2,Math.max(.1,Fc+((U.y+U.h/2-Te)/B*2*xe+(.035-Fc)/Le)*(Le-Mn)))}V=V||Le,V=Ws(V,Le,O,4);let Qe=((U.x+U.w/2)/R*2-1)*(1-Z),Ue=(1-(U.y+U.h/2)/B*2)*(1-Z*.5);n.position.set(ke.x*.16,Fc-ke.y*.07+Z*.06,V),n.lookAt(ke.x*.04,.035+Z*.05,0),n.updateProjectionMatrix(),n.projectionMatrix.elements[8]=-Qe,n.projectionMatrix.elements[9]=-Ue,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),m.viA.value=Math.max(0,1-Z*1.6),a.vista.value.x=Wh(.65,.5,Z),a.niebla.value.x=V-.35,S.material.uniforms.foco.value=V,a.t.value=I,a.abre.value=Ws(a.abre.value,$,O,1.1);let ot=L?Nc[L.id]:{f:.5},me=L?.8+.3*Math.sin(I*.23)*Math.sin(I*.37+1)+.12*Math.sin(I*.9):.7,ue=ot.f*.62*le*(.45+.55*me)*(1-.55*Z);if(F.vel=Ws(F.vel,ue,O,1.4),a.avance.value+=F.vel*O,a.corre.value=.06*Math.sin(a.avance.value*.045),L){let Te=L.malla,Ne=.055*Math.sin(I*.19)+.03*Math.sin(I*.41+2),et=0;Z<.5?(F.lej&&(F.lej=0,F.x=-2.6),F.x=Ws(F.x,Ne,O,F.x<-.4?1.5:.8),et=F.x,me+=Math.max(0,-.25-F.x)*.35,Te.position.set(et*le+(Z*2.6)**2,.015+.03*Math.sin(I*.31)+.012*Math.sin(I*.77),0),Te.rotation.set(Te.rotation.x+.03*Math.sin(I*.27),-.1+.07*Math.sin(I*.21)+ke.x*.05,.022*Math.cos(I*.31)),Te.scale.set(le,le,le),L.u.esp.value=1,L.u.velo.value=Math.min(.9,Math.max(0,-.5-F.x)*.5)):(F.lej||(F.lej=1,F.rx=-4.4,F.dir=1),F.rx+=F.dir*O*(.34+ot.f*.22),Math.abs(F.rx)>4.6&&F.rx*F.dir>0&&(F.dir*=-1,F.rx=-4.6*F.dir),Te.position.set(F.rx,.1+.1*Math.sin(I*.17)+.3*(B>R?1:.6),-1.5),Te.rotation.set(Te.rotation.x,0,.03*Math.cos(I*.17)),Te.scale.set(le*.85*F.dir,le*.85,le*.85),L.u.esp.value=F.dir,L.u.velo.value=.52),L.nadar(I,O,Math.max(.25,Math.min(1.35,me)),.12*Math.sin(I*.21+.8)),L.u.luzT.value=a.abre.value,L.u.niebla.value.x=V-.15,L.u.salon.value.set(a.abre.value,a.avance.value,Vi),h.material.uniforms.sitio.value.set(Te.position.x+.05,Te.position.z),h.material.uniforms.sombra.value=.85*a.abre.value}else h.material.uniforms.sombra.value=0;if(M.visible){let Te=M.material.uniforms;Te.cen.value.set(-.04,.02+Z*.25,-.1-Z*1.4),Te.aba.value=1.15,Te.esc.value=.082}},pinta(I){I.render(t,n)}}}var xn="#36A9E8",Ht="#8CCCF4",Gt="#ffffff",pt="#2fd6a0",Vt="#ff6f82",Kt="#F0B23D",ls="rgba(140,204,244,.16)",zc="rgba(190,214,236,.72)",Sn=i=>i-Math.floor(i),wt=i=>Sn(Math.sin(i*127.1+11.7)*43758.5453),Lr=i=>i*i*(3-2*i),cs=Math.PI*2,Et=i=>{let e=Math.floor(i),t=Lr(Sn(i));return wt(e)*(1-t)+wt(e+1)*t},di=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Dr=(i,e,t)=>i+(e-i)*t,Yo=(i,e=0)=>.5+.34*(Et(i*.11+e)-.5)*2+.2*(Et(i*.33+e*3+50)-.5)+.1*(Et(i*.9+e+90)-.5);function $h(i,e,t,n){let s=Math.max(1,e/320),r={g:i,w:e,h:t,t:n,L:s,lin(a,o,l=1.6,c){i.beginPath(),a.forEach((u,d)=>d?i.lineTo(u[0]*e,u[1]*t):i.moveTo(u[0]*e,u[1]*t)),i.strokeStyle=o,i.lineWidth=l*s,i.lineJoin=i.lineCap="round",i.setLineDash(c?c.map(u=>u*s):[]),i.stroke(),i.setLineDash([])},caja(a,o,l,c,u,d=2,h){i.beginPath(),i.roundRect(a*e,o*t,Math.max(0,l*e),Math.max(0,c*t),d*s),u&&(i.fillStyle=u,i.fill()),h&&(i.strokeStyle=h,i.lineWidth=s,i.stroke())},pun(a,o,l,c,u){i.beginPath(),i.arc(a*e,o*t,Math.max(0,l*s),0,cs),c&&(i.fillStyle=c,i.fill()),u&&(i.strokeStyle=u,i.lineWidth=1.2*s,i.stroke())},txt(a,o,l,c=zc,u=10,d="left",h=600){i.font=`${h} ${u*s}px Inter,system-ui,sans-serif`,i.textAlign=d,i.textBaseline="middle",i.fillStyle=c,i.fillText(a,o*e,l*t)},area(a,o,l,c=1){let u=i.createLinearGradient(0,Math.min(...a.map(d=>d[1]))*t,0,c*t);u.addColorStop(0,o),u.addColorStop(1,l),i.beginPath(),i.moveTo(a[0][0]*e,c*t),a.forEach(d=>i.lineTo(d[0]*e,d[1]*t)),i.lineTo(a.at(-1)[0]*e,c*t),i.fillStyle=u,i.fill()},rejilla(a=6,o=4){i.strokeStyle="rgba(140,204,244,.09)",i.lineWidth=s,i.beginPath();for(let l=1;l<a;l++)i.moveTo(l/a*e,0),i.lineTo(l/a*e,t);for(let l=1;l<o;l++)i.moveTo(0,l/o*t),i.lineTo(e,l/o*t);i.stroke()},brillo(a,o,l){i.save(),i.shadowColor=a,i.shadowBlur=o*s,l(),i.restore()},velas({n:a=26,x0:o=.03,x1:l=.9,y0:c=.14,y1:u=.84,s:d=0,v:h=.55,al:m=1}={}){let x=n*h,y=Math.floor(x),f=Sn(x),g=(l-o)/a,S=A=>Dr(u,c,di(A)),E=[];i.save(),i.globalAlpha=m;for(let A=-1;A<a;A++){let T=y+A,M=Yo(T,d),p=Yo(T+1,d),b=A===a-1,L=o+(A+1-f)*g;b&&(p=Dr(M,p,f)+.012*Math.sin(n*5)*(1-f));let R=Math.max(M,p)+wt(T+7)*.05,B=Math.min(M,p)-wt(T+3)*.05,X=p>=M?pt:Vt;if(L<o-g*.4){E.push([L,S(p)]);continue}i.fillStyle=X,i.globalAlpha=m*.8,i.fillRect((L+g*.5)*e-.5*s,S(R)*t,s,(S(B)-S(R))*t),i.globalAlpha=m;let U=S(Math.max(M,p))*t,V=S(Math.min(M,p))*t;i.fillRect((L+g*.18)*e,U,g*.64*e,Math.max(1.5*s,V-U)),E.push([L+g*.5,S(p)])}return i.restore(),E},precio(a,o=xn){r.lin([[0,a],[.9,a]],o,1,[3,4]),r.caja(.905,a-.045,.085,.09,o,2.5),r.lin([[.925,a],[.97,a]],"#04101f",2.2)}};return r}var Yh=(i,e=5)=>i.map((t,n)=>{let s=i.slice(Math.max(0,n-e+1),n+1);return[t[0],s.reduce((r,a)=>r+a[1],0)/s.length]}),Zh=(i,e,t,n,s,r=5)=>{let a=r/320,o=a*i.w/i.h;i.lin([[e-a*.7,t+o*.5*n],[e,t-o*.5*n],[e+a*.7,t+o*.5*n]],s,2)},Jh=["BTC","ETH","SOL","XRP","BNB","DOGE","ADA","LINK","AVAX","SUI","TON","LTC"],Zo={"grafico pro"(i){i.rejilla();let e=i.velas({n:30});i.lin(Yh(e,7),Kt,1.5),i.lin(Yh(e,3),xn,1.5);let t=.18+.55*Et(i.t*.22),n=Math.round((t-.03)/.87*30),s=e[di(n,0,30)];i.lin([[s[0],.03],[s[0],.97]],"rgba(214,226,240,.42)",1,[3,3]),i.lin([[0,s[1]],[.9,s[1]]],"rgba(214,226,240,.42)",1,[3,3]);for(let r=0;r<30;r++)i.caja(.03+r*.029,.97-wt(r+Math.floor(i.t*.55))*.09,.018,.09,"rgba(140,204,244,.20)",.5);i.precio(e.at(-1)[1])},"lectura del mercado"(i){let e=Math.PI*(1.5+.36*Math.sin(i.t*.5)+.05*Math.sin(i.t*1.7)),t=i.g,n=.5*i.w,s=.74*i.h,r=.52*i.h;for(let a=0;a<24;a++){let o=a/23,l=Math.PI*(1+o);t.beginPath(),t.arc(n,s,r,l-.045,l+.045),t.strokeStyle=o<.4?Vt:o>.6?pt:Ht,t.globalAlpha=Math.abs(l-e)<.16?1:.32,t.lineWidth=.11*i.h,t.lineCap="butt",t.stroke()}t.globalAlpha=1,t.beginPath(),t.moveTo(n,s),t.lineTo(n+Math.cos(e)*r*.78,s+Math.sin(e)*r*.78),t.strokeStyle=Gt,t.lineWidth=3*i.L,t.lineCap="round",t.stroke(),i.pun(.5,.74,5,Gt),i.txt("BAJA",.13,.86,Vt,11,"center"),i.txt("SUBE",.87,.86,pt,11,"center")},"olfato del cazador"(i){i.caja(0,.04,1,.2,"rgba(255,111,130,.13)",0),i.caja(0,.76,1,.2,"rgba(47,214,160,.13)",0),i.lin([[0,.24],[1,.24]],Vt,1,[4,4]),i.lin([[0,.76],[1,.76]],pt,1,[4,4]),i.txt("70",.965,.19,Vt,9,"right"),i.txt("30",.965,.81,pt,9,"right");for(let e=0;e<24;e++){let t=.05+.87*((e*.618+.1)%1),n=.5+.85*(Et(e*7.3+i.t*.1)-.5),s=di(1-n,.08,.92),r=s<.24?Vt:s>.76?pt:Ht,a=e<12;i.g.globalAlpha=a?1:.55,i.pun(t,s,a?4.2:2.6,r),a&&i.txt(Jh[e],t,s-.075,Gt,8.5,"center")}i.g.globalAlpha=1},"panel de la guarida"(i){[[.03,.06,.45,.5],[.51,.06,.22,.5],[.76,.06,.21,.5],[.03,.62,.28,.32],[.34,.62,.28,.32],[.65,.62,.32,.32]].forEach((t,n)=>{i.caja(...t,"rgba(54,169,232,.10)",4,"rgba(140,204,244,.35)")}),i.g.save(),i.g.beginPath(),i.g.rect(.03*i.w,.06*i.h,.45*i.w,.5*i.h),i.g.clip(),i.velas({n:16,x0:.045,x1:.46,y0:.14,y1:.5,s:3}),i.g.restore();for(let t=0;t<5;t++)i.caja(.53,.14+t*.08,.18*(.3+.7*Et(t*9+i.t*.4)),.035,t%2?xn:Ht,1.5);i.g.beginPath(),i.g.arc(.865*i.w,.31*i.h,.15*i.h,-1.57,-1.57+cs*(.55+.2*Math.sin(i.t*.5))),i.g.strokeStyle=pt,i.g.lineWidth=5*i.L,i.g.stroke(),[[.045,5],[.355,21]].forEach(([t,n],s)=>{let r=Array.from({length:18},(a,o)=>[t+o*.0147,.88-.2*Et(o*.4+n+i.t*.5)]);i.area(r,s?"rgba(47,214,160,.4)":"rgba(54,169,232,.45)","rgba(0,0,0,0)",.94),i.lin(r,s?pt:Ht,1.5)});for(let t=0;t<9;t++){let n=Et(t*3.1+i.t*.5);i.caja(.67+t*.032,.9-n*.22,.018,n*.22,t%3?xn:pt,1)}},"bitacora del cazador"(i){for(let r=0;r<28;r++){let a=r%7,o=r/7|0,l=wt(r+5),c=r<4+i.t*1.8%34,u=l>.42?pt:l>.16?Vt:ls;i.g.globalAlpha=c?.35+.6*wt(r*3):.1,i.caja(.04+a*.068,.1+o*.21,.056,.17,u,2.5)}i.g.globalAlpha=1;let e=0,t=Array.from({length:28},(r,a)=>(e+=wt(a+5)>.42?wt(a)*.8:-wt(a)*.7,[.56+a*.0148,.84-e*.085])),n=4+Math.floor(i.t*1.8%34),s=t.slice(0,di(n,2,28));i.area(s,"rgba(47,214,160,.42)","rgba(47,214,160,0)",.92),i.lin(s,pt,2),i.brillo(pt,8,()=>i.pun(...s.at(-1),3.4,Gt)),i.lin([[.55,.92],[.97,.92]],ls,1)},"tus errores"(i){["Sin stop","Revancha","Demasiado","Con plan"].forEach((t,n)=>{let s=.15+n*.23,r=di(i.t*.9%7-n*.7,0,1),a=n===3;i.g.globalAlpha=.25+.75*r,i.caja(.06,s-.085,.88,.17,"rgba(54,169,232,.09)",5,"rgba(140,204,244,.25)");let o=a?pt:Kt;a?i.lin([[.095,s],[.115,s+.035],[.15,s-.04]],o,2.2):(i.lin([[.122,s-.052],[.155,s+.045],[.089,s+.045],[.122,s-.052]],o,1.6),i.lin([[.122,s-.015],[.122,s+.012]],o,1.6)),i.txt(t,.2,s+.004,Gt,11.5),i.caja(.58,s-.02,.3,.04,ls,2),i.caja(.58,s-.02,.3*r*(.35+.5*wt(n+2)),.04,o,2)}),i.g.globalAlpha=1},"alertas de precio"(i){i.rejilla();let e=Sn(i.t/6),t=Array.from({length:50},(c,u)=>{let d=u/49;return[d*.86,.74-.42*Lr(di(d*1.12))-.1*(Et(u*.32)-.5)]}),n=Math.max(2,Math.floor(di(e*1.35)*50)),s=t.slice(0,n),r=.33;i.lin([[0,r],[1,r]],Kt,1.4,[5,4]),i.area(s,"rgba(54,169,232,.35)","rgba(54,169,232,0)",1),i.lin(s,Ht,2);let a=s.at(-1),o=a[1]<=r+.01;i.pun(...a,3.6,Gt);let l=o?1:.55;if(i.g.save(),i.g.translate(.9*i.w,.17*i.h),i.g.rotate(o?Math.sin(i.t*22)*.22:0),i.g.scale(i.L*l*1.1,i.L*l*1.1),i.g.beginPath(),i.g.moveTo(-9,7),i.g.quadraticCurveTo(-7,3,-7,-2),i.g.bezierCurveTo(-7,-11,7,-11,7,-2),i.g.quadraticCurveTo(7,3,9,7),i.g.closePath(),i.g.fillStyle=o?Kt:"rgba(240,178,61,.35)",i.g.fill(),i.g.beginPath(),i.g.arc(0,9,2.6,0,cs),i.g.fill(),i.g.restore(),o)for(let c=0;c<2;c++){let u=Sn(i.t*.8+c/2);i.g.globalAlpha=1-u,i.pun(...a,4+u*26,null,Kt)}i.g.globalAlpha=1},"brujula del oceano"(i){["5m","15m","1H","4H","1D","1S"].forEach((e,t)=>{let n=.12+t*.152,s=di((Et(t*5.3+i.t*.16)-.5)*2.4,-1,1),r=s>0?pt:Vt;i.txt(e,.06,n,zc,10.5),i.caja(.17,n-.03,.66,.06,ls,3);let a=Math.abs(s)*.33;i.caja(s>0?.5:.5-a,n-.03,a,.06,r,3),i.lin([[.5,n-.055],[.5,n+.055]],"rgba(255,255,255,.55)",1.2),Zh(i,.92,n,s>0?1:-1,r,7)})},"quien esta atrapado"(i){let e=.5+.26*Math.sin(i.t*.45),t=i.g;for(let s=0;s<13;s++){let r=.07+s*.07,a=(.08+.34*Et(s*3+i.t*.3))*e*1.6,o=(.08+.34*Et(s*3+40+i.t*.3))*(1-e)*1.6;i.caja(.49-a,r,a,.045,pt,2),i.caja(.51,r,o,.045,Vt,2)}i.lin([[.5,.03],[.5,.97]],Gt,1.4),t.globalAlpha=.5+.5*Math.sin(i.t*3);let n=e>.5;i.caja(n?.505:.03,.03,.465,.94,null,5,n?Vt:pt),t.globalAlpha=1},"fuerza de las monedas"(i){let e=Jh.slice(0,7).map((n,s)=>[n,Et(s*11.7+i.t*.13)]),t=[...e].sort((n,s)=>s[1]-n[1]);e.forEach(([n,s])=>{let r=t.reduce((l,c)=>l+1/(1+Math.exp((s-c[1])*46)),0)-.5,a=.09+r*.137,o=s>.5?pt:s>.36?Ht:Vt;i.txt(n,.045,a,Gt,10),i.caja(.19,a-.036,.74,.072,ls,3),i.brillo(o,6,()=>i.caja(.19,a-.036,.1+s*.6,.072,o,3))})},"barreras de coral"(i){i.rejilla();for(let[s,r]of[[.2,Vt],[.8,pt]])i.caja(0,s-.055,.9,.11,r===Vt?"rgba(255,111,130,.20)":"rgba(47,214,160,.20)",0),i.lin([[0,s],[.9,s]],r,1.6);let e=s=>.5-.245*Math.sin(s)-.035*Math.sin(s*3.1),t=Array.from({length:70},(s,r)=>[r/69*.84,e(r*.155+i.t*.8)]);i.lin(t,Gt,2);let n=t.at(-1);if(i.brillo(Ht,10,()=>i.pun(...n,4,Gt)),n[1]<.27||n[1]>.73){let s=Sn(i.t*1.4);i.g.globalAlpha=1-s,i.pun(...n,5+s*20,null,n[1]<.5?Vt:pt),i.g.globalAlpha=1}i.precio(n[1])},"liquidaciones reales"(i){i.rejilla();let e=i.velas({n:24,al:.8}),t=Math.floor(i.t*.55);e.forEach((n,s)=>{let r=t+s;if(wt(r*3+1)<.66)return;let a=wt(r+9)>.5,o=5+15*wt(r+21),l=s===e.length-1?.6:1;i.g.globalAlpha=.85*l,i.pun(n[0],n[1]+(a?-.14:.14),o,a?"rgba(47,214,160,.30)":"rgba(255,111,130,.30)",a?pt:Vt)}),i.g.globalAlpha=1,i.precio(e.at(-1)[1])},"ballenas del mercado"(i){i.lin([[.03,.5],[.97,.5]],"rgba(255,255,255,.4)",1.2,[4,4]);for(let e=0;e<11;e++){let t=e%2,n=.08+.84*((e*.382+.08)%1),s=.5+(t?-1:1)*(.12+.24*wt(e+4))+.012*Math.sin(i.t*.8+e),r=6+17*wt(e*2+3);i.lin([[n,.5],[n,s]],t?"rgba(47,214,160,.4)":"rgba(255,111,130,.4)",1),i.pun(n,s,r*(1+.05*Math.sin(i.t*1.4+e)),t?"rgba(47,214,160,.24)":"rgba(255,111,130,.24)",t?pt:Vt),i.pun(n,s,2.2,Gt)}},"mapa de liquidacion"(i){Kh(i,0)},"dinero cerca del precio"(i){i.lin([[.04,.5],[.96,.5]],Gt,1.6),["10 %","5 %","2 %"].forEach((e,t)=>{for(let n of[-1,1]){let s=.5+n*(.4-t*.13),r=.16+.52*Et(t*8+(n+2)*5+i.t*.22),a=n<0?Vt:pt;i.txt((n<0?"+":"\u2212")+e,.05,s,zc,10),i.caja(.24,s-.04,.7,.08,ls,3),i.caja(.24,s-.04,r,.08,a,3)}}),i.brillo(xn,8,()=>i.pun(.965,.5,4+Math.sin(i.t*3),xn))},vmc(i){i.lin([[0,.5],[1,.5]],ls,1);let e=(s,r)=>.5-.3*Math.sin(s*.13+i.t*.7+r)*(.6+.4*Et(s*.06+i.t*.1)),t=Array.from({length:70},(s,r)=>[r/69,e(r,0)]),n=Array.from({length:70},(s,r)=>[r/69,e(r,-.55)]);i.area(t,"rgba(54,169,232,.45)","rgba(54,169,232,.03)",.5),i.lin(n,"rgba(140,204,244,.6)",1.6),i.lin(t,xn,2.2);for(let s=1;s<70;s++)if((t[s][1]-n[s][1])*(t[s-1][1]-n[s-1][1])<0){let r=t[s][1]>.5?pt:Vt;i.brillo(r,10,()=>i.pun(...t[s],4.4,r))}},"movimientos de ballenas"(i){let e=i.t*.45,t=Math.floor(e),n=Lr(di(Sn(e)*3));for(let s=0;s<6;s++){let r=t-s,a=.04+(s+n-1)*.19+.09,o=Math.floor(wt(r+2)*3),l=[pt,xn,Vt][o];i.g.globalAlpha=s?1-s*.14:n,i.caja(.04,a-.072,.92,.145,"rgba(54,169,232,.08)",5,"rgba(140,204,244,.22)"),i.pun(.1,a,6+6*wt(r),l),i.txt(["Abre","Aumenta","Cierra"][o],.18,a,Gt,11),i.caja(.52,a-.018,.36*(.3+.7*wt(r+5)),.036,l,2)}i.g.globalAlpha=1},"ojo del depredador"(i){let e=i.g,t=.5*i.w,n=.5*i.h,s=.3+.05*Math.sin(i.t*.6),r=Math.pow(Math.max(0,Math.sin(i.t*.55)),60),a=i.h*s*(1-r*.92),o=Math.sin(i.t*.37)*.06*i.w;e.save(),e.beginPath(),e.moveTo(.1*i.w,n),e.quadraticCurveTo(t,n-a*2,.9*i.w,n),e.quadraticCurveTo(t,n+a*2,.1*i.w,n),e.closePath(),e.strokeStyle=Ht,e.lineWidth=2*i.L,e.stroke(),e.clip();let l=.29*i.h,c=e.createRadialGradient(t+o,n,0,t+o,n,l);c.addColorStop(0,"#04101f"),c.addColorStop(.32,"#04101f"),c.addColorStop(.36,Kt),c.addColorStop(.62,xn),c.addColorStop(1,"rgba(7,21,43,.6)"),e.fillStyle=c,e.beginPath(),e.arc(t+o,n,l,0,cs),e.fill();for(let d=0;d<40;d++){let h=d/40*cs;e.beginPath(),e.moveTo(t+o+Math.cos(h)*l*.38,n+Math.sin(h)*l*.38),e.lineTo(t+o+Math.cos(h)*l*(.75+.2*wt(d)),n+Math.sin(h)*l*(.75+.2*wt(d))),e.strokeStyle="rgba(255,255,255,.18)",e.lineWidth=i.L,e.stroke()}e.fillStyle="#02060f",e.beginPath(),e.ellipse(t+o,n,l*.1,l*.34,0,0,cs),e.fill(),e.restore();let u=Sn(i.t*.16);i.lin([[.04,u],[.96,u]],"rgba(54,169,232,.6)",1.2)},matrix(i){for(let n=0;n<22;n++){let s=.5+wt(n)*.9,r=Sn(i.t*s*.22+wt(n+40))*17;for(let a=0;a<11;a++){let o=r-a;if(o<0||o>6){i.g.globalAlpha=.13,i.caja(.03+n*.0427,.05+a*.083,.026,.052,Ht,1);continue}i.g.globalAlpha=1-o/6.5,i.caja(.03+n*.0427,.05+a*.083,.026,.052,o<1?Gt:wt(n*9+a)>.5?xn:pt,1)}}i.g.globalAlpha=1},"mejores traders"(i){for(let e=0;e<4;e++){let t=.14+e*.235;i.caja(.04,t-.095,.92,.19,e?"rgba(54,169,232,.07)":"rgba(240,178,61,.12)",5,e?"rgba(140,204,244,.22)":Kt),i.txt(String(e+1),.095,t,e?Ht:Kt,13,"center",700),i.pun(.18,t-.022,4.5,e?Ht:Kt),i.g.beginPath(),i.g.arc(.18*i.w,(t+.062)*i.h,7.5*i.L,Math.PI,0),i.g.fillStyle=e?Ht:Kt,i.g.fill();let n=Array.from({length:26},(s,r)=>[.27+r*.024,t+.055-.0036*r*(1.1-e*.12)-.045*(Et(r*.5+e*9+i.t*.5)-.5)]);i.lin(n,pt,1.8),i.pun(...n.at(-1),2.6,Gt)}},"la vela por dentro"(i){i.lin([[.5,.03],[.5,.97]],pt,1.6),i.caja(.4,.1,.2,.8,"rgba(47,214,160,.12)",4,pt);for(let e=0;e<9;e++){let t=.125+e*.085,n=Et(e*2.7+i.t*.5),s=Et(e*2.7+60+i.t*.5),r=Math.abs(e-4-Math.sin(i.t*.3)*2)<.6;i.caja(.385-n*.33,t,n*.33,.06,r?Gt:Vt,2),i.caja(.615,t,s*.33,.06,r?Gt:pt,2),i.lin([[.41,t+.03],[.59,t+.03]],"rgba(255,255,255,.2)",1)}},"mordida final"(i){i.velas({n:22,x0:.06,x1:.94,y0:.34,y1:.68,s:8,al:.75});let e=.5+.5*Math.sin(i.t*.9),t=Dr(.22,.36,Lr(e)),n=9;for(let s of[0,1]){let r=i.g;r.beginPath(),r.moveTo(0,s?i.h:0);for(let o=0;o<n;o++){let l=o/n,c=(o+1)/n,u=t*(1-.22*Math.abs(o-4)/4);r.lineTo(l*i.w,(s?1-u*.32:u*.32)*i.h),r.lineTo((l+c)/2*i.w,(s?1-u:u)*i.h),r.lineTo(c*i.w,(s?1-u*.32:u*.32)*i.h)}r.lineTo(i.w,s?i.h:0),r.closePath();let a=r.createLinearGradient(0,s?i.h:0,0,s?i.h*(1-t):i.h*t);a.addColorStop(0,"rgba(54,169,232,.30)"),a.addColorStop(1,"rgba(214,236,255,.92)"),r.fillStyle=a,r.fill()}},"lectura completa"(i){for(let t=0;t<6;t++){let n=.11+t*.155,s=Sn(i.t*.28+t*.16);i.caja(.04,n-.045,.25,.09,"rgba(54,169,232,.14)",4,"rgba(140,204,244,.35)"),i.caja(.055,n-.012,.06+.14*wt(t),.024,t%2?Ht:xn,1.5);let r=a=>[Dr(.29,.62,a),Dr(n,.5,Lr(a))];i.lin(Array.from({length:16},(a,o)=>r(o/15)),"rgba(140,204,244,.32)",1.2),i.brillo(Ht,6,()=>i.pun(...r(s),2.8,Gt))}let e=.5+.5*Math.sin(i.t*1.6);i.brillo(pt,10+12*e,()=>i.caja(.63,.3,.32,.4,"rgba(47,214,160,.20)",8,pt)),Zh(i,.79,.5,1,pt,20)},"alertas de ballenas"(i){let e=i.g,t=.5*i.w,n=.92*i.h;for(let a=1;a<5;a++)e.beginPath(),e.arc(t,n,a*.21*i.h,Math.PI,0),e.strokeStyle="rgba(140,204,244,.22)",e.lineWidth=i.L,e.stroke();let s=Math.PI*(1+Sn(i.t*.16));e.beginPath(),e.moveTo(t,n),e.arc(t,n,.84*i.h,s-.5,s),e.closePath();let r=e.createRadialGradient(t,n,0,t,n,.84*i.h);r.addColorStop(0,"rgba(54,169,232,.55)"),r.addColorStop(1,"rgba(54,169,232,.05)"),e.fillStyle=r,e.fill();for(let a=0;a<5;a++){let o=Math.PI*(1.12+.76*wt(a+3)),l=(.32+.48*wt(a+8))*i.h,c=Sn((s-o)/Math.PI+1),u=Math.exp(-c*4),d=(t+Math.cos(o)*l)/i.w,h=(n+Math.sin(o)*l)/i.h;e.globalAlpha=.12+.88*u,i.pun(d,h,4+5*wt(a),a===2?Kt:Ht),a===2&&i.pun(d,h,10+(1-u)*16,null,Kt)}e.globalAlpha=1},"zonas de carnada"(i){i.rejilla();for(let t=0;t<6;t++){let n=t%2,s=n?.1+(t>>1)*.12:.9-(t>>1)*.12,r=.1+wt(t)*.34,a=.35+.4*Et(t*4+i.t*.4);i.g.globalAlpha=a,i.caja(r,s-.04,.9-r,.08,n?Vt:pt,3)}i.g.globalAlpha=1;let e=i.velas({n:24,y0:.36,y1:.66,s:14});i.precio(e.at(-1)[1])},"marea de liquidaciones"(i){Kh(i,30,!0)},"corrientes cruzadas"(i){for(let e=0;e<9;e++){let t=Array.from({length:44},(n,s)=>[s/43,.1+e*.1+.09*Math.sin(s*.16+e*.5+i.t*.5)+.03*Math.sin(s*.37-i.t*.7)]);if(i.lin(t,e%3?"rgba(54,169,232,.55)":"rgba(47,214,160,.6)",1.6),e%3===1){let n=t[Math.floor(10+24*wt(e))],s=i.g,r=(5+Math.sin(i.t*2+e))*i.L;s.save(),s.translate(n[0]*i.w,n[1]*i.h),s.rotate(Math.PI/4),s.fillStyle=Kt,s.shadowColor=Kt,s.shadowBlur=10*i.L,s.fillRect(-r/2,-r/2,r,r),s.restore()}}},"ecosonda de liquidez"(i){let t=Math.floor(i.t*14);for(let n=0;n<90;n++){let s=t+n,r=n/90,a=.62+.16*(Et(s*.05)-.5)*2+.04*Et(s*.3);i.g.globalAlpha=.85,i.caja(r,a,.012,1-a,"rgba(54,169,232,.55)",0),i.caja(r,a,.012,.018,Ht,0);for(let o=0;o<3;o++){let l=Et(s*.13+o*40);l>.6&&(i.g.globalAlpha=(l-.6)*2.4,i.caja(r,.12+o*.15+.05*Et(s*.1+o),.012,.06,o===1?Kt:pt,0))}}i.g.globalAlpha=1,i.lin([[.99,0],[.99,1]],Gt,1.5)},"laboratorio submarino"(i){for(let e=0;e<4;e++){let t=.04+e%2*.3,n=.06+(e>>1)*.46;i.g.save(),i.g.beginPath(),i.g.roundRect(t*i.w,n*i.h,.27*i.w,.42*i.h,4*i.L),i.g.clip();for(let s=0;s<7;s++)i.g.globalAlpha=.15+.6*Et(s*3+e*20+i.t*.4),i.caja(t,n+s*.06,.27,.05,[xn,pt,Kt,Ht][e],0);i.g.restore(),i.caja(t,n,.27,.42,null,4,"rgba(140,204,244,.35)")}i.g.globalAlpha=1;for(let e=0;e<4;e++){let t=.3+.6*Et(e*13+i.t*.2);i.caja(.69+e*.07,.94-t*.84,.045,t*.84,[xn,pt,Kt,Ht][e],3)}}};function Kh(i,e,t){let r=i.t*1.3,a=Math.floor(r),o=t?.74:.9;for(let c=0;c<17;c++)for(let u=0;u<40;u++){let d=Math.pow(Et((a+u)*.06+c*7.7+e),3)*(Math.abs(c-8)>2?1:.25);if(d<.05)continue;i.g.globalAlpha=di(d*1.5),i.g.fillStyle=d>.52?Kt:d>.28?pt:xn;let h=Math.round((u-Sn(r)+1)/40*o*i.w),m=Math.round((u-Sn(r)+2)/40*o*i.w);i.g.fillRect(h,Math.round(c/17*i.h),m-h,Math.round(i.h/17)-1)}if(i.g.globalAlpha=1,t)for(let c=0;c<17;c++){let u=.03+.2*Et(c*2.3+e+i.t*.2);i.caja(.76,c/17+.008,u,.04,Math.abs(c-8)>5?Kt:xn,1)}let l=Array.from({length:50},(c,u)=>[u/49*o,.5-.28*(Yo(u*.5+r*.5,e+5)-.5)]);i.lin(l,Gt,2),i.pun(...l.at(-1),3.6,Gt)}Zo["comparacion de mapas"]=Zo["laboratorio submarino"];var Mx=i=>{i.rejilla();let e=Array.from({length:60},(t,n)=>[n/59,.55-.5*(Yo(n*.4+i.t,4)-.5)]);i.area(e,"rgba(54,169,232,.42)","rgba(54,169,232,0)",1),i.lin(e,Ht,2)},Sx=i=>i.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9 ]/g,"").trim(),wi=null;function jh(i,e,t,n){let s=Lc(i),r=i.width,a=i.height,o=Zo[Sx(e)]||Mx;if(s.setTransform(1,0,0,1,0,0),s.globalAlpha=1,s.clearRect(0,0,r,a),!n){o($h(s,r,a,t));return}wi=wi||document.createElement("canvas"),(wi.width!==r||wi.height!==a)&&(wi.width=r,wi.height=a);let l=Lc(wi);l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,r,a),o($h(l,r,a,3+t*.25)),l.globalCompositeOperation="source-in",l.fillStyle="#7fb9e6",l.fillRect(0,0,r,a);let c=r/320,u=Math.min(1.15,t*.11%1.55),d=u*r;s.strokeStyle="rgba(140,204,244,.13)",s.lineWidth=c,s.beginPath();for(let h=1;h<16;h++)s.moveTo(h/16*r,0),s.lineTo(h/16*r,a);for(let h=1;h<10;h++)s.moveTo(0,h/10*a),s.lineTo(r,h/10*a);s.stroke(),s.globalAlpha=.13,s.drawImage(wi,0,0),s.save(),s.beginPath(),s.rect(0,0,d,a),s.clip(),s.globalAlpha=.55,s.drawImage(wi,0,0),s.restore(),u<1.02&&(s.globalAlpha=1,s.strokeStyle=Ht,s.lineWidth=1.5*c,s.beginPath(),s.moveTo(d,0),s.lineTo(d,a),s.stroke(),s.fillStyle=Ht,s.beginPath(),s.arc(d,(.5+.35*Math.sin(t*1.9))*a,3*c,0,cs),s.fill()),s.globalAlpha=1}var Cb=Object.keys(Zo);var wx="/assets/img/guarida3d/",Ax="?v=3",us=matchMedia("(prefers-reduced-motion:reduce)").matches,Tx={mapa:'<path d="M3 17c4 0 4-10 9-10s5 6 9 6"/><circle cx="3" cy="17" r="1.5"/><circle cx="21" cy="13" r="1.5"/>',sala:'<path d="M2 13c4-5 9-6 14-3l5-4-1 6 1 5-5-3c-5 3-10 2-14-1z"/><path d="M10 8l2-4 2 5"/>',herr:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 2 2 4-4"/>',registro:'<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>',atras:'<path d="M15 5l-7 7 7 7"/>',sig:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',candado:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',abierto:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/>',obra:'<path d="M4 9h16v5H4zM7 14v6M17 14v6M8 9l3 5M13 9l3 5"/>',prueba:'<path d="M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 3h8M7.5 15h9"/>',subir:'<path d="M4 17l6-6 4 4 6-8M15 7h5v5"/>',ojo:'<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.500"/>'},Bt=i=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${Tx[i]}</svg>`,Zn=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Gi=i=>"$"+Math.round(i).toString().replace(/\B(?=(\d{3})+$)/g,"."),kc={lee(i){try{return JSON.parse(localStorage.getItem(i))||{}}catch{return{}}},pon(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},Jo=Lt.filter(i=>i.i!=null),an=i=>Lt.findIndex(e=>e.id===i),Qh="/assets/img/rangos/";async function Ex(i,e){let t=i.attachShadow({mode:"open"});Pc(),t.innerHTML=`<style>${Ic(Tc)}</style><main id="escena" data-vista="mapa" class="carga"><canvas id="lz" aria-hidden="true"></canvas><div id="agua" class="ab"></div><div id="velo"></div><div id="ui"></div><div id="cargando" role="status"><b>Bajando a La Guarida</b><i></i></div></main>`;let n=P=>t.querySelector(P),s=P=>[...t.querySelectorAll(P)],r=n("#escena"),a=n("#ui");r.classList.toggle("claro",Ho());let o=Ec(),l={rankIdx:-1,volumen:0,cima:!1,cargado:!1},c=null,u=kc.lee("skc-guarida3d-visitas"),d="mapa",h="cria",m=!1,x=!1,y=!1,f={x:0,y:0,w:1,h:1},g=0,S=0,E=P=>o.filter(ee=>ee.s===P),A=()=>c||l,T=P=>P.id==="gratis"||P.id==="lab"||P.i!=null&&A().rankIdx>=P.i,M=()=>[...Jo].reverse().find(T)||null,p=()=>Jo.find(P=>!T(P))||null,b=P=>P.real!=="lista"?P.real:T(Lt[an(P.s)])?u[P.id]?"visitada":"disponible":"bloqueado",L={disponible:["Disponible","abierto"],visitada:["Disponible","ok"],bloqueado:["Bloqueada","candado"],construir:["En construcci\xF3n","obra"],pruebas:["En pruebas","prueba"]},R=P=>`<span class="es ${P}">${Bt(L[P][1])}${L[P][0]}</span>`,B=P=>P.i===0?"Se abre con tu primera operaci\xF3n del mes.":A().volumen>0&&A().volumen<yn[P.i]?`Te faltan ${Gi(yn[P.i]-A().volumen)} operados este mes.`:`Se abre con ${Gi(yn[P.i])} operados en el mes.`,X=P=>P.id==="lab"?["lab","En pruebas"]:T(P)?M()===P?["on yo","Est\xE1s aqu\xED"]:["on","Abierto"]:p()===P?["prox","Pr\xF3ximo destino"]:["","Cerrado"],U=P=>P.map(ee=>ee.nombre).join(", ").replace(/, ([^,]*)$/," y $1"),V=P=>P===1?"1 herramienta":P+" herramientas",$=[["mapa","Mapa"],["sala","Tibur\xF3n"],["herr","Herramientas"],["registro","Registro"]],k=()=>$.map(([P,ee])=>`<button type="button" data-ir="${P}">${Bt(P)}<span>${ee}</span></button>`).join("");a.innerHTML=`<header id="cab"><button type="button" class="bt sal solo-m" data-fuera aria-label="Salir de La Guarida">${Bt("atras")}</button><div class="tit"><h1>La Guarida</h1><p>Cada tibur\xF3n abre nuevas herramientas.</p></div><button type="button" class="bt vol" data-ir="mapa">${Bt("atras")}Mapa</button>
<nav id="nav" class="cristal" aria-label="Vistas">${k()}</nav><div class="sw cristal" role="group" aria-label="Versi\xF3n de La Guarida"><button type="button" data-simple>Simple</button><button type="button" aria-pressed="true">3D</button></div></header>
<div id="mapa">${Lt.map(P=>`<button type="button" class="est" data-est="${P.id}"><i class="nu"></i><span class="ro"><b>${P.corto}</b><span></span></span></button>`).join("")}</div>
<div id="dock"><section class="cristal" id="dSel"></section><section class="cristal" id="dPro"></section></div>
<section id="sala"><div class="txt"></div><div class="foso"></div></section><section id="ars"></section>
<div id="prof" class="cristal"></div><nav id="tab" class="cristal" aria-label="Vistas">${k()}</nav><button type="button" id="previa" class="cristal" data-salir></button>
<div id="sombra"></div><aside id="ficha" class="panel" role="dialog" aria-modal="true" aria-label="Detalle de la herramienta"></aside><aside id="reg" class="panel cristal" role="dialog" aria-modal="true" aria-label="Registro"></aside><aside id="con" class="panel cristal" role="dialog" aria-modal="true" aria-label="Tu progreso"></aside>
<div id="anu" aria-live="polite"></div><div id="avi" class="cristal" role="status"></div>`;let F=Lt.map(P=>n(`[data-est=${P.id}]`));function Y(){Lt.forEach((ft,zt)=>{let[fn,_]=X(ft),N=ko[x?"alto":"ancho"][ft.id].lado;F[zt].className=`est ${N} ${fn}`,F[zt].setAttribute("aria-pressed",ft.id===h),F[zt].querySelector(".ro span").textContent=_}),I();let P=Lt[an(h)],ee=E(h),se=M(),Ae=p();n("#dSel").innerHTML=`<div class="fil"><h2>${P.nombre}</h2><button type="button" class="bt bajo" data-con>Progreso</button><button type="button" class="bt p" data-entrar>Entrar${Bt("sig")}</button></div><p>${T(P)?P.ambiente:B(P)}</p><p class="op">${ee.length?Zn(h==="lab"?V(ee.length)+" en pruebas.":U(ee)+"."):""}</p>`;let Xe=Ae&&se?yn[se.i]:0,Pe=Ae?yn[Ae.i]:0,it=Ae?Pe>Xe?(A().volumen-Xe)/(Pe-Xe)*100:0:100,lt=Ae?Pe?`<span class="num" id="nVol">${Gi(A().volumen)}</span> de ${Gi(Pe)} para ${Ae.corto}`:"Haz tu primera operaci\xF3n":A().cima?"Tienes toda la ciudad abierta":`<span class="num">${Gi(A().volumen)}</span> operados este mes`;n("#dPro").innerHTML=`<div class="fil"><div class="rgo">${se?`<img src="${Qh}${se.animal}.webp" alt="">`:""}<div><small>${c?"Viendo como":"Tu rango"}</small><b>${!l.cargado&&!c?"Cargando\u2026":se?se.nombre:"Sin tibur\xF3n todav\xEDa"}</b></div></div>${c&&Ae?`<button type="button" class="bt" data-subir>${Bt("subir")}<span class="solo-e">Ver c\xF3mo se abre ${Ae.corto}</span><span class="solo-m">Abrir ${Ae.corto}</span></button>`:`<button type="button" class="bt" data-con>Ver progreso${Bt("sig")}</button>`}</div>
  <div class="bar"><i style="width:${Math.max(1.5,Math.min(100,it))}%"></i></div><div class="fil fr"><span>${lt}</span>${c&&Ae?`<button type="button" class="tx" data-con>Progreso${Bt("sig")}</button>`:""}</div>`,Te("#dPro"),n("#prof").innerHTML=`<button type="button" class="bt" data-paso="-1" aria-label="Sector anterior" ${an(h)?"":"disabled"}>${Bt("atras")}</button><ol>${Lt.map(ft=>`<li class="${X(ft)[0]}" aria-current="${ft.id===h}"><button type="button" data-sec="${ft.id}" title="${ft.corto}" aria-label="${ft.corto}"></button></li>`).join("")}</ol><button type="button" class="bt" data-paso="1" aria-label="Sector siguiente" ${an(h)<8?"":"disabled"}>${Bt("sig")}</button>`;let Ke=n("#previa");Ke.classList.toggle("ab",!!c),r.classList.toggle("probando",!!c),Ke.innerHTML=c?`${Bt("ojo")}<span><span class="solo-e">Vista de prueba: </span><b>${se?se.corto:"sin tibur\xF3n"}</b></span>${Bt("x")}`:"",O(),Z()}let I=()=>s("[data-ir]").forEach(P=>P.setAttribute("aria-current",P.dataset.ir===(n("#reg").classList.contains("ab")?"registro":d)));function O(){let P=Lt[an(h)],ee=E(h),se=T(P),Ae=p(),Xe=ee.filter(Pe=>Pe.real!=="construir").length;n("#sala .txt").innerHTML=`<span class="es ${P.id==="lab"?"pruebas":se?"disponible":"bloqueado"}">${Bt(P.id==="lab"?"prueba":se?"abierto":"candado")}${P.id==="lab"?"Zona de pruebas":se?"Abierto":"Cerrado"}</span><h2>${P.nombre}</h2><p class="lema">${P.lema}</p><p class="amb">${P.ambiente}</p>
  <dl class="dat"><dt>${P.i==null?"Acceso":"Se abre con"}</dt><dd>${P.req}</dd>${P.rango&&P.id!=="lab"?`<dt>Volumen del mes</dt><dd>${P.rango}</dd>`:""}<dt>Herramientas</dt><dd>${ee.length}${P.id!=="lab"&&Xe<ee.length?` (${ee.length-Xe} en construcci\xF3n)`:""}</dd>${!se&&P.i?`<dt>Te falta</dt><dd>${Gi(yn[P.i]-A().volumen)}</dd>`:""}</dl>
  <div class="acc"><button type="button" class="bt p" data-ir="herr"><span class="solo-e">Ver sus herramientas</span><span class="solo-m">${c&&P===Ae?"Herramientas":"Ver sus herramientas"}</span>${Bt("sig")}</button>${c&&P===Ae?`<button type="button" class="bt" data-subir>${Bt("subir")}Ver c\xF3mo se abre</button>`:""}</div>`}let Q=[],ne="",ke=(P,ee)=>ee==="pruebas"&&!P.abre?`<button type="button" class="bt" data-lab><span class="solo-e">Ver en el Laboratorio</span><span class="solo-m">Probar</span>${Bt("sig")}</button>`:P.abre&&(ee==="disponible"||ee==="visitada"||ee==="pruebas")?`<button type="button" class="bt ${ee==="pruebas"?"":"p"}" data-abrir="${P.id}">Abrir${Bt("sig")}</button>`:"";function Z(){let P=Lt[an(h)],ee=E(h),se=ee.length,Ae=h+ee.map(it=>b(it)).join()+A().volumen+x;if(Ae===ne)return;ne=Ae;let Xe=se>5?5:se,Pe=n("#ars");Pe.className=se>5?"muchas":"n"+se,Pe.innerHTML=`<header><h2>${P.id==="gratis"?"Herramientas gratis":P.id==="lab"?"En pruebas":P.nombre}</h2><p>${P.id==="lab"?"Todo lo de aqu\xED se est\xE1 probando antes de pasar a su tibur\xF3n.":T(P)?ee.every(it=>it.real==="construir")?"Todav\xEDa se est\xE1n construyendo.":P.id==="gratis"?"Para todos, sin operar nada.":"Lo que abre este tibur\xF3n.":B(P)}</p></header><ul style="--n:${Xe}">${ee.map((it,lt)=>{let Ke=b(it),ft=lt%Xe-(Xe-1)/2;return`<li class="pan ${Ke}" data-h="${it.id}" style="--g:${(-ft*(Xe>3?7:9)).toFixed(1)}deg;--z:${(ft*ft*(Xe>3?9:14)).toFixed(0)}px;--d:${lt*90}ms"><div class="vid"><canvas data-pan="${Zn(it.nombre)}" data-e="${Ke}"></canvas>${Ke==="bloqueado"?`<span class="ca">${Bt("candado")}</span>`:""}${R(Ke)}</div><div class="inf"><h3>${it.num&&it.num!=="\u2605"&&P.id!=="lab"?`<small>${it.num}</small>`:""}${Zn(it.nombre)}</h3><p>${Zn(it.desc)}</p><div class="pie">${ke(it,Ke)}<button type="button" class="tx" data-ver="${it.id}">${Ke==="bloqueado"?"Qu\xE9 falta":Ke==="construir"?"Ver el plano":"Detalles"}</button></div></div></li>`}).join("")}</ul>`,Q=s("#ars canvas"),le&&(le.disconnect(),Q.forEach(it=>le.observe(it)))}let le="IntersectionObserver"in window?new IntersectionObserver(P=>P.forEach(ee=>{ee.target._v=ee.isIntersecting}),{root:null}):null,xe=(P,ee)=>{let se=P.clientWidth,Ae=Math.min(devicePixelRatio||1,2);if(!se)return;let Xe=Math.max(Ae,300/se),Pe=Math.round(se*Xe),it=Math.round(P.clientHeight*Xe);(P.width!==Pe||P.height!==it)&&(P.width=Pe,P.height=it),jh(P,P.dataset.pan,P.dataset.e==="bloqueado"?7.3:ee,P.dataset.e==="construir")},Ce=null,he=0,Le=()=>{s(".panel,#sombra").forEach(P=>P.classList.remove("ab")),s(".zoom").forEach(P=>P.classList.remove("zoom")),I(),Ce&&Ce.isConnected&&Ce.focus({preventScroll:!0}),Ce=null},Qe=P=>{Ce||(Ce=t.activeElement),s(".panel").forEach(se=>se.classList.toggle("ab",se.id===P)),n("#sombra").classList.add("ab");let ee=n("#"+P);ee.scrollTop=0,ee.querySelector(".x").focus({preventScroll:!0})},Ue=`<button type="button" class="bt x" data-cerrar aria-label="Cerrar">${Bt("x")}</button>`;function ot(P){let ee=o.find(ft=>ft.id===P);if(!ee)return;let se=Lt[an(ee.s)],Ae=b(ee),Xe=T(se),Pe=n("#ficha"),it={bloqueado:`<b>${B(se)}</b> Al llegar a ${se.corto}, esta pantalla se enciende sola.`,construir:`<b>Todav\xEDa no existe.</b> Lo que ves es el plano de la idea${Xe?"":`. Al estar lista, se abrir\xE1 con ${se.corto}`}.`,pruebas:"<b>Se est\xE1 probando.</b> Puede cambiar o no llegar a quedarse.",disponible:"Todav\xEDa no la has abierto.",visitada:u[P]?`La abriste por \xFAltima vez el ${u[P]} en este aparato.`:""}[Ae];Pe.innerHTML=`${Ue}<div class="vid"><canvas data-pan="${Zn(ee.nombre)}" data-e="${Ae}"></canvas>${Ae==="bloqueado"?`<span class="ca">${Bt("candado")}</span>`:""}</div><div class="cue">${R(Ae)}<h2>${Zn(ee.nombre)}</h2>${ee.desc?`<p>${Zn(ee.desc)}</p>`:""}<p class="avi">${it}</p><dl class="dat"><dt>Tibur\xF3n</dt><dd>${se.id==="gratis"?"Ninguno, es gratis":se.id==="lab"?"Laboratorio":se.corto}</dd>${se.i==null?"":`<dt>Se abre con</dt><dd>${se.req}</dd>`}</dl><div class="acc">${ke(ee,Ae)}${c&&Ae==="bloqueado"&&se===p()?`<button type="button" class="bt" data-subir>${Bt("subir")}Ver c\xF3mo se abre</button>`:""}</div><small class="mu">Dibujo de muestra: no son datos del mercado.</small></div>`;let lt=n(`.pan[data-h="${me(P)}"]`),Ke=lt&&lt.offsetParent&&d==="herr"?lt.getBoundingClientRect():null;if(Pe.style.transition="none",Pe.classList.remove("ab"),Pe.style.setProperty("--ox","0px"),Pe.style.setProperty("--oy","40px"),Pe.style.setProperty("--os",".94"),Ke){let ft=Pe.getBoundingClientRect(),zt=Pe.offsetWidth,fn=Pe.offsetHeight,_=f.x+f.w/2,N=f.y+f.h/2;Pe.style.setProperty("--ox",(Ke.x+Ke.width/2-_).toFixed(0)+"px"),Pe.style.setProperty("--oy",(Ke.y+Ke.height/2-N).toFixed(0)+"px"),Pe.style.setProperty("--os",Math.max(.2,Math.min(Ke.width/zt,Ke.height/fn*1.2)).toFixed(3)),lt.classList.add("zoom")}Pe.offsetWidth,Pe.style.transition="",he=performance.now(),Qe("ficha")}let me=P=>window.CSS&&ed.escape?ed.escape(P):P.replace(/"/g,"");function ue(){let P=Pe=>{let it=b(Pe),lt=Lt[an(Pe.s)];return`<button type="button" data-ver="${Pe.id}"><span class="ptl"><canvas data-pan="${Zn(Pe.nombre)}" data-e="${it}"></canvas></span><span><b>${Zn(Pe.nombre)}</b><small>${lt.corto}</small></span><span class="der">${R(it)}${u[Pe.id]?`<small>${u[Pe.id]}</small>`:""}</span></button>`},ee=o.filter(Pe=>Pe.s!=="lab"),se=Pe=>ee.filter(it=>Pe.includes(b(it))),Ae=[["Abiertas para ti",se(["disponible","visitada"])],["En pruebas",se(["pruebas"])],["Por desbloquear",se(["bloqueado"])],["En construcci\xF3n",se(["construir"])]],Xe=se(["disponible","visitada"]).length;n("#reg").innerHTML=`${Ue}<h2>Registro</h2><p>Tienes ${Xe} de ${ee.length} herramientas abiertas. La fecha es la \xFAltima vez que la abriste en este aparato.</p><div class="bar"><i style="width:${Xe/ee.length*100}%"></i></div>${Ae.filter(([,Pe])=>Pe.length).map(([Pe,it])=>`<h3>${Pe}</h3><div class="lis">${it.map(P).join("")}</div>`).join("")}`,Qe("reg"),I(),requestAnimationFrame(()=>s("#reg canvas").forEach(Pe=>xe(Pe,23.4)))}function Te(P){window.skcPideNado&&window.skcPideNado(n(P))}function Ne(){let P=p(),ee=M(),se=P?E(P.id):[];n("#con").innerHTML=`${Ue}<h2>Tu progreso</h2><p>El rango se gana operando en Bitunix, no se compra. Tu primer mes sube en vivo; despu\xE9s, lo que operes en un mes define tu rango del siguiente.</p>
  <div class="avi">${P?`Pr\xF3ximo destino: <b>${P.nombre}</b>. ${B(P)}${se.length?` Ah\xED te espera: ${Zn(U(se))}.`:""}`:A().cima&&!c?"<b>Tienes todo abierto.</b> Tu cuenta entra a toda La Guarida.":"<b>Llegaste a lo m\xE1s profundo de la ciudad.</b>"}</div>
  <div class="esc">${Jo.map(Ae=>`<div class="${T(Ae)?"on":""}"><img src="${Qh}${Ae.animal}.webp" alt="" loading="lazy"><b>${Ae.corto}${ee===Ae?' <span class="yo">Est\xE1s aqu\xED</span>':""}</b><span>${Ae.i?Gi(yn[Ae.i]):"1\xAA operaci\xF3n"}</span></div>`).join("")}</div>
  <button type="button" class="bt" data-rango>Ver Tu Rango completo${Bt("sig")}</button>
  ${l.cima?`<div class="avi pv"><b>Ver como otro tibur\xF3n</b><p>Solo t\xFA y los probadores ven esto. Sirve para mirar c\xF3mo se ve lo que est\xE1 cerrado y c\xF3mo se abre. No cambia nada de tu cuenta.</p><div class="ops">${[["-1","Sin tibur\xF3n"],...Jo.map(Ae=>[Ae.i,Ae.corto])].map(([Ae,Xe])=>`<button type="button" class="opc ${c&&c.rankIdx===+Ae?"on":""}" data-como="${Ae}">${Xe}</button>`).join("")}</div>${c?'<button type="button" class="bt" data-salir>Volver a mi vista</button>':""}</div>`:""}`,Te("#con"),Qe("con")}let et,He=P=>{let ee=n("#avi");ee.textContent=P,ee.classList.add("ab"),clearTimeout(et),et=setTimeout(()=>ee.classList.remove("ab"),3600)},tt={x:0,y:0,z:1,tt:.1,h:0,oy:0},ye=null,rt=-1,ut=1,je=null,D=null,vt=null,We=!1,Se=P=>new Promise(ee=>setTimeout(ee,us?Math.min(P,60):P));function ie(P){let ee=je.u.A.value,se=f.h/f.w;if(P==="mapa"){let it=n("#dock").offsetHeight+(x?78:24);if(x){let zt=Math.max(.8,Math.min(1.05,(f.h-it-n("#cab").offsetHeight-44)/.655*ee/f.w));return{x:0,y:0,z:zt,tt:.1,h:0,oy:(it/f.h-.5)*se+.43/ee*zt}}let lt=it+40,Ke=f.h-104,ft=Math.max(.77,Math.min(1.03,(Ke-lt)/(.595/ee*f.w)));return{x:0,y:0,z:ft,tt:.1,h:0,oy:(lt+Ke)/2/f.w-.5*se+.0375/ee*ft}}let Ae=ko[x?"alto":"ancho"][h],Xe=Ae.z,Pe=Math.max(0,.5-.5/(Xe*.86)-.015);return{x:Math.max(-Pe,Math.min(Pe,Ae.cx-.5)),y:(.5-Ae.cy)/ee,z:Xe,tt:.62,h:.4,oy:0}}let yt=(P,ee)=>new Promise(se=>{ye&&ye.r(),ye={a:{...tt},b:ie(P),t:0,d:us?.01:ee/1e3,r:se}}),Re=P=>n("#agua").classList.toggle("ab",P),De=P=>{d=P,r.dataset.vista=P},w=(P,ee)=>{if(!(P==="mapa"&&d!=="mapa"&&!m&&e.atras()))return v(P,ee)};async function v(P,ee=h){if(P==="registro")return ue();if(m||!y)return;let se=ee!==h,Ae=d;if(P===Ae&&!se){Le();return}m=!0,Le(),Ae==="mapa"&&e.entro();try{let Xe=Lt[an(ee)];if(P==="mapa")Re(!0),await Se(420),h=ee,De(P),r.classList.remove("dentro"),Y(),We=!1,Object.assign(tt,ie("sala")),Re(!1),await yt("mapa",1700);else if(Ae!=="mapa"&&!se)De(P),I(),P==="herr"&&G(),await Se(450);else{r.classList.remove("dentro");let Pe=D.prepara(Xe).catch(()=>{});h=ee;let it;Ae==="mapa"&&(Y(),r.dataset.vista=P,it=yt("sala",1700),await Se(1150)),Re(!0),await Se(430),await Pe,De(P),Y(),await D.entrar(Xe,T(Xe)),We=!0,it&&await it,Re(!1),r.classList.add("dentro"),P==="herr"&&G(),await Se(400)}}finally{m=!1}}let G=()=>{let P=n("#ars");P.scrollTop=0,P.classList.remove("va"),P.offsetWidth,P.classList.add("va")};async function ae(){let P=p();if(!P||m||!c)return;Le(),d!=="mapa"?await v("mapa",P.id):(h=P.id,Y(),await Se(300)),m=!0,e.entro();let ee=c.volumen,se=yn[P.i],Ae=performance.now(),Xe=us?1:1500,Pe=M()?yn[M().i]:0;await new Promise(ft=>{let zt=fn=>{let _=Math.min(1,(fn-Ae)/Xe);c.volumen=ee+(se-ee)*_;let N=n("#nVol"),q=n("#dPro .bar i");N&&(N.textContent=Gi(c.volumen)),q&&(q.style.width=Math.min(100,(c.volumen-Pe)/Math.max(1,se-Pe)*100)+"%"),_<1?requestAnimationFrame(zt):ft()};requestAnimationFrame(zt)}),c.rankIdx=P.i,Y(),await Se(1500);let it=yt("sala",1700);await Se(1100),Re(!0),await Se(430),De("sala"),Y(),await D.entrar(P,!1),We=!0,Re(!1),await it,await Se(1500),D.abrir(!0),r.classList.add("dentro");let lt=E(P.id).filter(ft=>ft.real==="lista"),Ke=E(P.id).length-lt.length;n("#anu").innerHTML=`<h2>${P.corto} abierto</h2><p>${lt.length?Zn(U(lt))+(lt.length>1?" ya son tuyas.":" ya es tuya."):Ke?"Sus herramientas todav\xEDa se est\xE1n construyendo o probando.":""}</p>`,n("#anu").classList.add("ab"),await Se(2600),n("#anu").classList.remove("ab"),m=!1}function te(){We&&D.abrir(T(Lt[an(h)])),ne="",Y()}function de(P){c=P==null?null:{rankIdx:P,volumen:P<0?0:P===0?3200:yn[P]+((yn[P+1]||yn[P]*1.2)-yn[P])*.4,cima:!1},Le(),te(),He(c?"Vista de prueba. Tu cuenta no cambia.":"Volviste a tu vista.")}async function ve(P){let ee=o.find(se=>se.id===P);if(!(!ee||!ee.abre)){u[P]=new Date().toLocaleDateString("es",{day:"numeric",month:"short",year:"numeric"}),kc.pon("skc-guarida3d-visitas",u);try{sessionStorage.setItem("skc-g3d-volver",JSON.stringify({v:d,s:h,t:Date.now()}))}catch{}Re(!0),setTimeout(()=>Re(!1),2600),await Se(260),ee.abre.click()}}t.addEventListener("click",P=>{let ee=P.target.closest("[data-simple],[data-fuera],[data-ir],[data-est],[data-entrar],[data-subir],[data-con],[data-como],[data-salir],[data-rango],[data-paso],[data-sec],[data-abrir],[data-lab],[data-ver],[data-h],[data-cerrar],#sombra");if(!ee||ee.disabled)return;let se=ee.dataset;if("simple"in se)return e.simple();if("fuera"in se)return e.salir();if(se.ir)return w(se.ir);if(se.est)return m?void 0:h===se.est?v("sala"):(h=se.est,Y());if("entrar"in se)return v("sala");if("subir"in se)return ae();if("con"in se)return Ne();if(se.como!=null)return de(+se.como);if("salir"in se)return de(null);if("rango"in se)return e.rango();if(se.paso){let Ae=Lt[an(h)+ +se.paso];return Ae&&v(d,Ae.id)}if(se.sec)return v(d,se.sec);if(se.abrir)return ve(se.abrir);if("lab"in se)return v("herr","lab");if(se.ver)return ot(se.ver);if(se.h)return ot(se.h);if("cerrar"in se||ee.id==="sombra")return Le()});let j=P=>{if(!(!y||P.defaultPrevented||document.querySelector(".modal-overlay.open,.modal-overlay.show"))&&(P.key==="Escape"&&(n(".panel.ab")?Le():d!=="mapa"&&w(d==="herr"?"sala":"mapa")),/^Arrow(Left|Right)$/.test(P.key)&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName)&&!n(".panel.ab")&&!m)){let ee=Lt[an(h)+(P.key==="ArrowRight"?1:-1)];ee&&(d==="mapa"?(h=ee.id,Y()):v(d,ee.id))}};document.addEventListener("keydown",j),t.addEventListener("keydown",P=>{let ee=n(".panel.ab");if(P.key!=="Tab"||!ee)return;let se=[...ee.querySelectorAll("button:not([disabled])")];if(!se.length)return;let Ae=t.activeElement;P.shiftKey&&Ae===se[0]?(P.preventDefault(),se.at(-1).focus()):!P.shiftKey&&Ae===se.at(-1)&&(P.preventDefault(),se[0].focus())});let J={x:0,y:0,mx:0,my:0},fe=null,Ie=null;r.addEventListener("pointermove",P=>{if(P.pointerType==="touch")return;J.mx=(P.clientX-f.x)/f.w*2-1,J.my=(P.clientY-f.y)/f.h*2-1;let ee=P.target.closest&&P.target.closest("[data-est]");fe=ee?ee.dataset.est:null}),r.addEventListener("pointerleave",()=>{J.mx=J.my=0,fe=null}),r.addEventListener("touchstart",P=>{Ie=d==="sala"&&P.touches.length===1&&!n(".panel.ab")?[P.touches[0].clientX,P.touches[0].clientY]:null},{passive:!0}),r.addEventListener("touchend",P=>{if(!Ie)return;let ee=P.changedTouches[0],se=ee.clientX-Ie[0],Ae=ee.clientY-Ie[1];if(Ie=null,Math.abs(se)>60&&Math.abs(se)>Math.abs(Ae)*1.8){let Xe=Lt[an(h)+(se<0?1:-1)];Xe&&v("sala",Xe.id)}},{passive:!0});let C=innerWidth<=900||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,K=P=>new Promise((ee,se)=>{let Ae=new Image;Ae.decoding="async",Ae.onload=()=>{let Xe=new hn(Ae);Xe.needsUpdate=!0,ee(Xe)},Ae.onerror=()=>se(new Error("imagen "+P)),Ae.src=wx+P+Ax}),re=Math.min(devicePixelRatio||1,C?1.6:1.5),ce="",ge=0,be=0;vt=new Fo({canvas:n("#lz"),antialias:!C||(devicePixelRatio||1)<2,powerPreference:"high-performance"}),vt.outputColorSpace=yi,vt.autoClear=!1,vt.setClearColor(Wo,1),new MutationObserver(()=>{Pc()&&(n("style").textContent=Ic(Tc),r.classList.toggle("claro",Ho()),vt.setClearColor(Wo,1),s("canvas").forEach(P=>{P._p=0}),n("#reg").classList.contains("ab")&&s("#reg canvas").forEach(P=>xe(P,23.4)))}).observe(document.documentElement,{attributes:!0,attributeFilter:["style","data-tono"]}),je=Vh(K,C),D=qh(K,C);let Ge=!1,oe=()=>{Ge=!0},st=()=>{Ge=!1,vt.setPixelRatio(re),vt.setSize(g,S,!1),D.tam(g,S,re)};async function Fe(){let P=++be,ee=e.medidas();if(g=i.clientWidth,S=i.clientHeight,!g||!S)return;f={x:ee.izq,y:ee.arr,w:g-ee.izq-ee.der,h:S-ee.arr},x=f.w<=720,a.style.cssText=`left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px`,r.classList.toggle("movil",x);let se=f.w/f.h<1?"alto":"ancho";if(se!==ce){if(await je.usar(se,ko[se],Lt.map(Pe=>Pe.id)),P!==be)return;ce=se}oe();let Ae=(f.x+f.w/2)/g-.5,Xe=.5-(f.y+f.h/2)/S;je.u.marco.value.set(g/f.w,S/f.w,Ae*g/f.w,Xe*S/f.w),je.u.ancho.value=x?.013:.0075,Y(),ye?ye.b=ie(d==="mapa"?"mapa":"sala"):Object.assign(tt,ie(d==="mapa"?"mapa":"sala"))}let Me=P=>{let ee=P.getBoundingClientRect();return{x:ee.x,y:ee.y,w:ee.width,h:ee.height}},nt=0,Ct=0,vn=!1,Ys=0,fi=0,Nr=0,Ur=P=>P<.5?4*P*P*P:1-Math.pow(-2*P+2,3)/2;function Zs(P){if(!y||(ge=requestAnimationFrame(Zs),Ys++,C&&!ye&&Ys%2))return;let ee=(P-nt)/1e3,se=Math.min(.05,Math.max(.001,ee));nt=P,us||(fi+=se);let Ae=20+fi;if(!g||!ce)return;if(Ge&&st(),ye){let lt=ye;lt.t=Math.min(1,lt.t+Math.min(.12,ee)/lt.d);let Ke=Ur(lt.t);for(let ft in tt)tt[ft]=ft==="z"?Math.exp(Math.log(lt.a.z)+(Math.log(lt.b.z)-Math.log(lt.a.z))*Ke):lt.a[ft]+(lt.b[ft]-lt.a[ft])*Ke;lt.t>=1&&(ye=null,lt.r())}let Xe=1-Math.exp(-se*3);J.x+=(J.mx-J.x)*Xe,J.y+=(J.my-J.y)*Xe;let Pe=je.u;if(We)D.cuadro(Ae,us?.02:se,d==="sala"||!D.listo?Me(n(".foso")):null,d==="herr"?1:0,J),vt.clear(),D.pinta(vt);else{let lt=Lt.slice(0,8).filter(T).length-1;rt+=(lt-rt)*(1-Math.exp(-se*1.7)),ut+=(Math.min(7,an(h))-ut)*Xe*1.4,Pe.abierto.value=rt,Pe.sel.value=ut,Pe.C.value.set(tt.x,tt.y),Pe.Z.value=tt.z,Pe.tt.value=tt.tt,Pe.hondo.value=tt.h,Pe.off.value.set(0,tt.oy),Pe.par.value.set(-J.x*.022,J.y*.012),Pe.ver.value=Math.max(0,1-tt.h*2.6),Lt.forEach((Ke,ft)=>{let zt=Pe.luz.value[ft],fn=Ke.id==="lab"?.8:T(Ke)?1:p()===Ke?.42:.1;zt.x+=(fn-zt.x)*Xe*.6,zt.y+=(((Ke.id===h||Ke.id===fe)&&d==="mapa"?1:0)-zt.y)*Xe*1.6}),je.anima(Ae,us?0:se,Math.min(4.2,f.w/1100*2.6+.8)*re*.52),vt.clear(),je.pinta(vt,Pe.ver.value>.01),Lt.forEach((Ke,ft)=>{let zt=je.proyecta(ft),fn=F[ft],_=fn.offsetWidth,N=fn.offsetHeight,q=x?14:16,H=fn.classList,W=zt.x*g-f.x,pe=zt.y*S-f.y;H.contains("ab")?(W-=_/2,pe-=q):H.contains("ar")?(W-=_/2,pe-=N-q):H.contains("iz")?(W-=_-q,pe-=N/2):(W-=q,pe-=N/2),d==="mapa"&&!ye&&(W=Math.max(6,Math.min(f.w-_-6,W))),fn.style.transform=`translate(${W.toFixed(1)}px,${pe.toFixed(1)}px)`})}if(P-Nr>48){Nr=P;let lt=Ae*1;if(n("#ficha").classList.contains("ab")){let Ke=n("#ficha canvas");Ke&&xe(Ke,lt)}else if(d==="herr")for(let Ke of Q)Ke._v!==!1&&(Ke.dataset.e!=="bloqueado"||!Ke._p||Ke.width<2)&&(xe(Ke,lt+(Ke._d=Ke._d||Math.random()*9)),Ke._p=1)}ee>(C?.043:.024)&&ee<.3?Ct++:Ct=Math.max(0,Ct-.35),Ct>40&&(Ct=0,re>.62?(re=Math.max(.6,re*.82),oe()):Pe.pasos.value>7?Pe.pasos.value=7:vn||(vn=!0,He("Si la sientes lenta, arriba puedes pasar a la vista simple.")))}let Un=()=>{cancelAnimationFrame(ge),nt=performance.now(),y&&!document.hidden&&(ge=requestAnimationFrame(Zs))};document.addEventListener("visibilitychange",Un),n("#lz").addEventListener("webglcontextlost",P=>{P.preventDefault(),y=!1,e.falla()}),new ResizeObserver(()=>{y&&Fe()}).observe(i);async function Hi(){let P=await e.progreso().catch(()=>null);l=P?{...P,cargado:!0}:{...l,cargado:!0};let ee=M();d==="mapa"&&!m&&!Hi.ya&&(h=ee?ee.id:"gratis",Hi.ya=1),We&&D.abrir(T(Lt[an(h)])),ne="",Y(),d==="mapa"&&ce&&!ye&&Object.assign(tt,ie("mapa"))}return{async mostrar(P){if(y=!0,o=Ec(),u=kc.lee("skc-guarida3d-visitas"),ne="",P||(De("mapa"),r.classList.remove("dentro"),We=!1),await Fe(),!!y){if(Y(),Un(),Hi(),P&&P.s&&an(P.s)>=0){Hi.ya=1,h=P.s;let ee=Lt[an(h)];await D.prepara(ee),await D.entrar(ee,T(ee)),We=!0,De(P.v==="sala"?"sala":"herr"),Y(),Object.assign(tt,ie("sala")),r.classList.add("dentro"),d==="herr"&&G()}r.classList.remove("carga"),Re(!1)}},async alMapa(){for(;m;)await Se(80);y&&d!=="mapa"&&await v("mapa")},volvio(){Re(!1),Un()},ocultar(){y=!1,cancelAnimationFrame(ge),Le(),Re(!1)},refresca:Fe,ir:v,estado:()=>({vista:d,sel:h,ocupado:m,vivo:y,previa:c,pr:re,enSala:We,rank:A().rankIdx,n:o.length}),_:{avanza(P){for(let ee=0;ee<P*25;ee++)fi+=.04,We?D.cuadro(20+fi,.04,d==="sala"||!D.listo?Me(n(".foso")):null,d==="herr"?1:0,J):je.anima(20+fi,.04,2)}}}}var ed=window.CSS;window.SkcGuarida3D={montar:Ex};})();
