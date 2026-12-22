/* GENERADO: no editar. Fuente en scripts/guarida3d/ (construir.sh). Incluye three.js (MIT). */
(()=>{var Vu=0,ec=1,Gu=2;var Er=1,Hu=2,Os=3,Ui=0,xn=1,We=2,is=0,Bs=1,nc=2,ic=3,sc=4,Fi=5;var Xn=100,Wu=101,Xu=102,qu=103,$u=104,zs=200,Nn=201,Yu=202,Zu=203,rc=204,ks=205,Ju=206,Ku=207,ju=208,Qu=209,th=210,eh=211,nh=212,ih=213,sh=214,Ea=0,Ca=1,Ra=2,As=3,Pa=4,Ia=5,La=6,Da=7,ac=0,rh=1,ah=2,ai=0,oc=1,lc=2,cc=3,uc=4,hc=5,dc=6,fc=7;var pc=300,yi=301,Oi=302,Cr=303,Rr=304,Na=1e3,Qn=1001,Ua=1002,Be=1003,ho=1004;var mc=1005;var sn=1006,oh=1007;var ss=1008;var Pn=1009,gc=1010,xc=1011,Vs=1012,fo=1013,qn=1014,yn=1015,$n=1016,po=1017,mo=1018,rs=1020,vc=35902,_c=35899,yc=1021,bc=1022,Yn=1023,ei=1026,oi=1027,Mc=1028,go=1029,Bi=1030,xo=1031;var vo=1033,Pr=33776,Ir=33777,Lr=33778,Dr=33779,_o=35840,yo=35841,bo=35842,Mo=35843,So=36196,wo=37492,To=37496,Ao=37488,Eo=37489,Nr=37490,Co=37491,Ro=37808,Po=37809,Io=37810,Lo=37811,Do=37812,No=37813,Uo=37814,Fo=37815,Oo=37816,Bo=37817,zo=37818,ko=37819,Vo=37820,Go=37821,Ho=36492,Wo=36494,Xo=36495,qo=36283,$o=36284,Ur=36285,Yo=36286;var rr=2300,Fa=2301,Ta=2302,Wl=2303,Xl=2400,ql=2401,$l=2402;var lh=3200;var Sc=0,ch=1,rn="",An="srgb",Hn="srgb-linear",ar="linear",Ae="srgb";var Aa=7680;var uh=519,hh=512,dh=513,fh=514,wc=515,ph=516,mh=517,Tc=518,Ac=519,gh=35044;var Ec="300 es",Ln=2e3,or=2001;function Id(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ld={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ld.Float16Array=Float16Array);function Dd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xh(){let n=lr("canvas");return n.style.display="block",n}var cu={},Es=null;function Cc(...n){let t="THREE."+n.shift();Es?Es("log",t,...n):console.log(t,...n)}function vh(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function se(...n){n=vh(n);let t="THREE."+n.shift();if(Es)Es("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=vh(n);let t="THREE."+n.shift();if(Es)Es("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ti(...n){let t=n.join(" ");t in cu||(cu[t]=!0,se(...n))}function _h(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var yh={[Ea]:Ea,[Ra]:La,[Pa]:Pa,[As]:Ia,[Ca]:Ca,[La]:Ra,[Da]:Da,[Ia]:As},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vl=Math.PI/180,Oa=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function Nd(n,t){return(n%t+t)%t}function _l(n,t,e){return(1-e)*n+e*t}function Zo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Rc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ud(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Fd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Uc=class Uc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;var yt=Uc,ii=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(h!==y||l!==d||c!==p||u!==g){let f=l*d+c*p+u*g+h*y;f<0&&(d=-d,p=-p,g=-g,y=-y,f=-f);let x=1-o;if(f<.9995){let w=Math.acos(f),A=Math.sin(w);x=Math.sin(x*w)/A,o=Math.sin(o*w)/A,l=l*x+d*o,c=c*x+p*o,u=u*x+g*o,h=h*x+y*o}else{l=l*x+d*o,c=c*x+p*o,u=u*x+g*o,h=h*x+y*o;let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*p-c*d,t[e+1]=l*g+u*d+c*h-o*p,t[e+2]=c*g+u*p+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fc=class Fc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fc.prototype.isVector3=!0;var B=Fc,yl=new B,uu=new ii,Oc=class Oc{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],y=s[0],f=s[3],x=s[6],w=s[1],A=s[4],S=s[7],E=s[2],M=s[5],m=s[8];return r[0]=a*y+o*w+l*E,r[3]=a*f+o*A+l*M,r[6]=a*x+o*S+l*m,r[1]=c*y+u*w+h*E,r[4]=c*f+u*A+h*M,r[7]=c*x+u*S+h*m,r[2]=d*y+p*w+g*E,r[5]=d*f+p*A+g*M,r[8]=d*x+p*S+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=e*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=h*y,t[1]=(s*c-u*i)*y,t[2]=(o*i-s*a)*y,t[3]=d*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(t,e)),this}rotate(t){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Oc.prototype.isMatrix3=!0;var ae=Oc,bl=new ae,hu=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){let n={enabled:!0,workingColorSpace:Hn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rn?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hn]:{primaries:t,whitePoint:i,transfer:ar,toXYZ:hu,fromXYZ:du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:hu,fromXYZ:du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var ye=Od();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ds,Ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ds===void 0&&(ds=lr("canvas")),ds.width=t.width,ds.height=t.height;let s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vi(e[i]/255)*255):e[i]=vi(e[i]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bd=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ml(s[a].image)):r.push(Ml(s[a]))}else r=Ml(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ba.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var zd=0,Sl=new B,hn=class n extends ni{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qn,s=Qn,r=sn,a=ss,o=Yn,l=Pn,c=n.DEFAULT_ANISOTROPY,u=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Gs(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Na:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Na:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=pc;hn.DEFAULT_ANISOTROPY=1;var Bc=class Bc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],y=l[2],f=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(p+1)/2,E=(x+1)/2,M=(u+d)/4,m=(h+y)/4,b=(g+f)/4;return A>S&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=M/i,r=m/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=M/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=b/r),this.set(i,s,r,e),this}let w=Math.sqrt((f-g)*(f-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(f-g)/w,this.y=(h-y)/w,this.z=(d-u)/w,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bc.prototype.isVector4=!0;var Me=Bc,za=class extends ni{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends za{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},cr=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var uo=class uo{constructor(t,e,i,s,r,a,o,l,c,u,h,d,p,g,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,d,p,g,y,f)}set(t,e,i,s,r,a,o,l,c,u,h,d,p,g,y,f){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=d,x[3]=p,x[7]=g,x[11]=y,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*h,g=o*u,y=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,g=c*u,y=c*h;e[0]=d+y*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,g=c*u,y=c*h;e[0]=d-y*o,e[4]=-a*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,p=a*h,g=o*u,y=o*h;e[0]=l*u,e[4]=g*c-p,e[8]=d*c+y,e[1]=l*h,e[5]=y*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,g=o*l,y=o*c;e[0]=l*u,e[4]=y-d*h,e[8]=g*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+g,e[10]=d-y*h}else if(t.order==="XZY"){let d=a*l,p=a*c,g=o*l,y=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+y,e[5]=a*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*u,e[10]=y*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Vd)}lookAt(t,e,i){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),wi.crossVectors(i,wn),wi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),wi.crossVectors(i,wn)),wi.normalize(),Jr.crossVectors(wn,wi),s[0]=wi.x,s[4]=Jr.x,s[8]=wn.x,s[1]=wi.y,s[5]=Jr.y,s[9]=wn.y,s[2]=wi.z,s[6]=Jr.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],y=i[6],f=i[10],x=i[14],w=i[3],A=i[7],S=i[11],E=i[15],M=s[0],m=s[4],b=s[8],N=s[12],C=s[1],U=s[5],Z=s[9],L=s[13],X=s[2],Y=s[6],z=s[10],F=s[14],J=s[3],k=s[7],O=s[11],dt=s[15];return r[0]=a*M+o*C+l*X+c*J,r[4]=a*m+o*U+l*Y+c*k,r[8]=a*b+o*Z+l*z+c*O,r[12]=a*N+o*L+l*F+c*dt,r[1]=u*M+h*C+d*X+p*J,r[5]=u*m+h*U+d*Y+p*k,r[9]=u*b+h*Z+d*z+p*O,r[13]=u*N+h*L+d*F+p*dt,r[2]=g*M+y*C+f*X+x*J,r[6]=g*m+y*U+f*Y+x*k,r[10]=g*b+y*Z+f*z+x*O,r[14]=g*N+y*L+f*F+x*dt,r[3]=w*M+A*C+S*X+E*J,r[7]=w*m+A*U+S*Y+E*k,r[11]=w*b+A*Z+S*z+E*O,r[15]=w*N+A*L+S*F+E*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],g=t[3],y=t[7],f=t[11],x=t[15],w=l*p-c*d,A=o*p-c*h,S=o*d-l*h,E=a*p-c*u,M=a*d-l*u,m=a*h-o*u;return e*(y*w-f*A+x*S)-i*(g*w-f*E+x*M)+s*(g*A-y*E+x*m)-r*(g*S-y*M+f*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],g=t[12],y=t[13],f=t[14],x=t[15],w=e*o-i*a,A=e*l-s*a,S=e*c-r*a,E=i*l-s*o,M=i*c-r*o,m=s*c-r*l,b=u*y-h*g,N=u*f-d*g,C=u*x-p*g,U=h*f-d*y,Z=h*x-p*y,L=d*x-p*f,X=w*L-A*Z+S*U+E*C-M*N+m*b;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/X;return t[0]=(o*L-l*Z+c*U)*Y,t[1]=(s*Z-i*L-r*U)*Y,t[2]=(y*m-f*M+x*E)*Y,t[3]=(d*M-h*m-p*E)*Y,t[4]=(l*C-a*L-c*N)*Y,t[5]=(e*L-s*C+r*N)*Y,t[6]=(f*S-g*m-x*A)*Y,t[7]=(u*m-d*S+p*A)*Y,t[8]=(a*Z-o*C+c*b)*Y,t[9]=(i*C-e*Z-r*b)*Y,t[10]=(g*M-y*S+x*w)*Y,t[11]=(h*S-u*M-p*w)*Y,t[12]=(o*N-a*U-l*b)*Y,t[13]=(e*U-i*N+s*b)*Y,t[14]=(y*A-g*E-f*w)*Y,t[15]=(u*E-h*A+d*w)*Y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,y=a*u,f=a*h,x=o*h,w=l*c,A=l*u,S=l*h,E=i.x,M=i.y,m=i.z;return s[0]=(1-(y+x))*E,s[1]=(p+S)*E,s[2]=(g-A)*E,s[3]=0,s[4]=(p-S)*M,s[5]=(1-(d+x))*M,s[6]=(f+w)*M,s[7]=0,s[8]=(g+A)*m,s[9]=(f-w)*m,s[10]=(1-(d+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),l=fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/o,h=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,e.setFromRotationMatrix(Bn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ln,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Ln)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===or)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ln,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Ln)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===or)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};uo.prototype.isMatrix4=!0;var Ce=uo,fs=new B,Bn=new Ce,kd=new B(0,0,0),Vd=new B(1,1,1),wi=new B,Jr=new B,wn=new B,fu=new Ce,pu=new ii,Ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gd=0,mu=new B,ps=new ii,fi=new Ce,Kr=new B,js=new B,Hd=new B,Wd=new ii,gu=new B(1,0,0),xu=new B(0,1,0),vu=new B(0,0,1),_u={type:"added"},Xd={type:"removed"},ms={type:"childadded",child:null},wl={type:"childremoved",child:null},Tl=!0,Al=!0,Wn=class n extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Ci,i=new ii,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ae}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Tl,this.matrixWorldAutoUpdate=Al,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(gu,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return mu.copy(t).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gu,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Kr.copy(t):Kr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(js,Kr,this.up):fi.lookAt(Kr,js,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(fi),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),ms.child=t,this.dispatchEvent(ms),ms.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Al}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Al=t}};Wn.DEFAULT_UP=new B(0,1,0);var Zi=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qd={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,i),x=this._getHandJoint(c,y);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Zi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function El(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=Nd(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=El(a,r,t+1/3),this.g=El(a,r,t),this.b=El(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function i(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=bh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return ye.workingToColorSpace(un.copy(this),t),Math.round(ge(un.r*255,0,255))*65536+Math.round(ge(un.g*255,0,255))*256+Math.round(ge(un.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(un.copy(this),e);let i=un.r,s=un.g,r=un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=An){ye.workingToColorSpace(un.copy(this),t);let e=un.r,i=un.g,s=un.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(Wi),zn.s===0&&(zn.h=Wi.h),Wi.s===0&&(Wi.h=zn.h);let i=_l(zn.h,Wi.h,e),s=_l(zn.s,Wi.s,e),r=_l(zn.l,Wi.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new ue;ue.NAMES=bh;var si=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new B,pi=new B,Cl=new B,mi=new B,gs=new B,xs=new B,yu=new B,Rl=new B,Pl=new B,Il=new B,Ll=new Me,Dl=new Me,Nl=new Me,hr=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){kn.subVectors(s,e),pi.subVectors(i,e),Cl.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(pi),l=kn.dot(Cl),c=pi.dot(pi),u=pi.dot(Cl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ll.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,i),Nl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ll,r.x),a.addScaledVector(Dl,r.y),a.addScaledVector(Nl,r.z),a}static isFrontFacing(t,e,i,s){return kn.subVectors(i,e),pi.subVectors(t,e),kn.cross(pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),kn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,i),xs.subVectors(r,i),Rl.subVectors(t,i);let l=gs.dot(Rl),c=xs.dot(Rl);if(l<=0&&c<=0)return e.copy(i);Pl.subVectors(t,s);let u=gs.dot(Pl),h=xs.dot(Pl);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(gs,a);Il.subVectors(t,r);let p=gs.dot(Il),g=xs.dot(Il);if(g>=0&&p<=g)return e.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(xs,o);let f=u*g-p*h;if(f<=0&&h-u>=0&&p-g>=0)return yu.subVectors(r,s),o=(h-u)/(h-u+(p-g)),e.copy(s).addScaledVector(yu,o);let x=1/(f+y+d);return a=y*x,o=d*x,e.copy(i).addScaledVector(gs,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qs),Qr.subVectors(this.max,Qs),vs.subVectors(t.a,Qs),_s.subVectors(t.b,Qs),ys.subVectors(t.c,Qs),!Ul($d,vs,_s,ys,Qr)))return!1;Ti.subVectors(_s,vs),Ai.subVectors(ys,_s),Xi.subVectors(vs,ys);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Xi.z,Xi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Xi.z,0,-Xi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Xi.y,Xi.x,0];return Ul(e,vs,_s,ys,Qr)?(ta.crossVectors(Ti,Ai),e=[ta.x,ta.y,ta.z],Ul(e,vs,_s,ys,Qr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new B,new B,new B,new B,new B,new B,new B,new B],Vn=new B,jr=new Ri,vs=new B,_s=new B,ys=new B,Ti=new B,Ai=new B,Xi=new B,Qs=new B,Qr=new B,ta=new B,qi=new B,$d=[1,0,0,0,1,0,0,0,1];function Ul(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qi.fromArray(n,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),u=i.dot(qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ye=new B,ea=new yt,Yd=0,Ze=class extends ni{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gh,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?Rc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ud(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fd(t,this.array)}};var Ps=class extends Ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Is=class extends Ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var we=class extends Ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zd=new Ri,tr=new B,Fl=new B,Ki=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(Fl)),this.expandByPoint(tr.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jd=0,In=new Ce,Ol=new Wn,bs=new B,Tn=new Ri,er=new Ri,Kn=new B,na=new B,ia=new B,He=class n extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Id(t)?Is:Ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,i){return In.makeTranslation(t,e,i),this.applyMatrix4(In),this}scale(t,e,i){return In.makeScale(t,e,i),this.applyMatrix4(In),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(na.addVectors(this.boundingBox.min,Tn.min),ia.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(na),this.boundingBox.expandByPoint(ia)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(na.addVectors(Tn.min,er.min),ia.addVectors(Tn.max,er.max),Tn.expandByPoint(na),Tn.expandByPoint(ia)):(Tn.expandByPoint(er.min),Tn.expandByPoint(er.max))}Tn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kn.fromBufferAttribute(o,c),l&&(bs.fromBufferAttribute(t,c),Kn.add(bs)),s=Math.max(s,i.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new B,l[N]=new B;let u=new B,h=new B,d=new B,p=new yt,g=new yt,y=new yt,f=new B,x=new B;function w(N,C,U){c[N]=c[C]=c[U]=1,u.fromBufferAttribute(i,N),h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,U),p.fromBufferAttribute(r,N),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,U),h.sub(u),d.sub(u),g.sub(p),y.sub(p);let Z=1/(g.x*y.y-y.x*g.y);isFinite(Z)&&(f.copy(h).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(Z),x.copy(d).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(Z),o[N].add(f),o[C].add(f),o[U].add(f),l[N].add(x),l[C].add(x),l[U].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let N=0,C=A.length;N<C;++N){let U=A[N],Z=U.start,L=U.count;for(let X=Z,Y=Math.min(t.count,Z+L);X<Y;X+=3)w(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let S=new B,E=new B,M=new B,m=new B;function b(N){M.fromBufferAttribute(s,N),m.copy(M);let C=o[N];S.copy(C),S.sub(M.multiplyScalar(M.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),E.crossVectors(m,C);let Z=E.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,Z)}for(let N=0,C=i.count;N<C;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,h=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),y=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let x=0;x<u;x++)d[g++]=c[p++]}return new Ze(d,u,h)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bl=new B,Kd=new B,jd=new ae,Gn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bl.subVectors(i,e).cross(Kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jd.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qd=0,Pi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Bs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ks,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Gn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xi=new B,zl=new B,sa=new B,ra=new B,dr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zl.copy(t).add(e).multiplyScalar(.5),sa.copy(e).sub(t).normalize(),ra.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sa),o=ra.dot(this.direction),l=-ra.dot(sa),c=ra.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(zl).addScaledVector(sa,d),p}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,p=t.z-a.z,g=e.x-a.x,y=e.y-a.y,f=e.z-a.z,x=i.x-a.x,w=i.y-a.y,A=i.z-a.z,S=Math.abs(l),E=Math.abs(c),M=Math.abs(u),m,b,N,C,U,Z,L,X,Y,z,F,J;if(S>=E&&S>=M?(N=l,Z=h,Y=g,J=x,l>=0?(m=c,b=u,C=d,U=p,L=y,X=f,z=w,F=A):(m=u,b=c,C=p,U=d,L=f,X=y,z=A,F=w)):E>=M?(N=c,Z=d,Y=y,J=w,c>=0?(m=u,b=l,C=p,U=h,L=f,X=g,z=A,F=x):(m=l,b=u,C=h,U=p,L=g,X=f,z=x,F=A)):(N=u,Z=p,Y=f,J=A,u>=0?(m=l,b=c,C=h,U=d,L=g,X=y,z=x,F=w):(m=c,b=l,C=d,U=h,L=y,X=g,z=w,F=x)),N===0)return null;let k=m/N,O=b/N,dt=1/N,V=C-k*Z,gt=U-O*Z,W=L-k*Y,ot=X-O*Y,wt=z-k*J,Et=F-O*J,_t=wt*ot-Et*W,Tt=V*Et-gt*wt,Qt=W*gt-ot*V;if(s){if(_t<0||Tt<0||Qt<0)return null}else if((_t<0||Tt<0||Qt<0)&&(_t>0||Tt>0||Qt>0))return null;let Gt=_t+Tt+Qt;if(Gt===0)return null;let ie=dt*(_t*Z+Tt*Y+Qt*J);return(Gt>0?ie<0:ie>0)?null:this.at(ie/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Va=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bu=new Ce,$i=new dr,aa=new Ki,Mu=new B,oa=new B,la=new B,ca=new B,Su=new B,wu=new B,Tu=new B,ua=new yt,ha=new yt,da=new yt,kl=new Me,fa=new Me,Au=new B,pa=new B,De=class extends Wn{constructor(t=new He,e=new Va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){fa.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(kl.fromBufferAttribute(a[c],e),o?fa.addScaledVector(kl,h):fa.addScaledVector(kl.sub(i),h))}i.add(fa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(aa.containsPoint($i.origin)===!1&&($i.intersectSphere(aa,Mu)===null||$i.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(bu.copy(r).invert(),$i.copy(t.ray).applyMatrix4(bu),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let f=d[g],x=a[f.materialIndex],w=Math.max(f.start,p.start),A=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let S=w,E=A;S<E;S+=3){let M=o.getX(S),m=o.getX(S+1),b=o.getX(S+2);s=ma(this,x,t,i,c,u,h,M,m,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let f=g,x=y;f<x;f+=3){let w=o.getX(f),A=o.getX(f+1),S=o.getX(f+2);s=ma(this,a,t,i,c,u,h,w,A,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let f=d[g],x=a[f.materialIndex],w=Math.max(f.start,p.start),A=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let S=w,E=A;S<E;S+=3){let M=S,m=S+1,b=S+2;s=ma(this,x,t,i,c,u,h,M,m,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=g,x=y;f<x;f+=3){let w=f,A=f+1,S=f+2;s=ma(this,a,t,i,c,u,h,w,A,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function tf(n,t,e,i,s,r,a,o){let l;if(t.side===xn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ui,o),l===null)return null;pa.copy(o),pa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(pa);return c<e.near||c>e.far?null:{distance:c,point:pa.clone(),object:n}}function ma(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,oa),n.getVertexAttribute("position",l,la),n.getVertexAttribute("position",c,ca);let u=tf(n,t,e,i,oa,la,ca,Au);if(u){let h=new B;hr.getBarycoord(Au,oa,la,ca,h),s&&(n.getVertexAttribute("uv",o,ua),n.getVertexAttribute("uv",l,ha),n.getVertexAttribute("uv",c,da),u.uv=new yt().addScaledVector(ua,h.x).addScaledVector(ha,h.y).addScaledVector(da,h.z)),r&&(n.getVertexAttribute("uv1",o,ua),n.getVertexAttribute("uv1",l,ha),n.getVertexAttribute("uv1",c,da),u.uv1=new yt().addScaledVector(ua,h.x).addScaledVector(ha,h.y).addScaledVector(da,h.z)),a&&(n.getVertexAttribute("normal",o,Su),n.getVertexAttribute("normal",l,wu),n.getVertexAttribute("normal",c,Tu),u.normal=new B().addScaledVector(Su,h.x).addScaledVector(wu,h.y).addScaledVector(Tu,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};hr.getNormal(oa,la,ca,d.normal),u.face=d,u.barycoord=h}return u}var Ga=class extends hn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Be,u=Be,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class extends Ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Yi=new Ki,ef=new yt(.5,.5),ga=new B,ji=class{constructor(t=new Gn,e=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ln,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],y=r[9],f=r[10],x=r[11],w=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,p-u,x-g,E-w).normalize(),s[1].setComponents(c+a,p+u,x+g,E+w).normalize(),s[2].setComponents(c+o,p+h,x+y,E+A).normalize(),s[3].setComponents(c-o,p-h,x-y,E-A).normalize(),i)s[4].setComponents(l,d,f,S).normalize(),s[5].setComponents(c-l,p-d,x-f,E-S).normalize();else if(s[4].setComponents(c-l,p-d,x-f,E-S).normalize(),e===Ln)s[5].setComponents(c+l,p+d,x+f,E+S).normalize();else if(e===or)s[5].setComponents(l,d,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=ef.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new Ce,Ha=class n{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ji),i[s].setFromProjectionMatrix(Eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Wa=class extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cu=new Ce,Yl=new dr,xa=new Ki,va=new B,Qi=class extends Wn{constructor(t=new He,e=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;Cu.copy(s).invert(),Yl.copy(t.ray).applyMatrix4(Cu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,y=p;g<y;g++){let f=c.getX(g);va.fromBufferAttribute(h,f),Ru(va,f,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,y=p;g<y;g++)va.fromBufferAttribute(h,g),Ru(va,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ru(n,t,e,i,s,r,a){let o=Yl.distanceSqToPoint(n);if(o<e){let l=new B;Yl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fr=class extends hn{constructor(t=[],e=yi,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var _i=class extends hn{constructor(t,e,i=qn,s,r,a,o=Be,l=Be,c,u=ei,h=1){if(u!==ei&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pr=class extends _i{constructor(t,e=qn,i=yi,s,r,a=Be,o=Be,l,c=ei){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ii=class n extends He{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(h,2));function g(y,f,x,w,A,S,E,M,m,b,N){let C=S/m,U=E/b,Z=S/2,L=E/2,X=M/2,Y=m+1,z=b+1,F=0,J=0,k=new B;for(let O=0;O<z;O++){let dt=O*U-L;for(let V=0;V<Y;V++){let gt=V*C-Z;k[y]=gt*w,k[f]=dt*A,k[x]=X,c.push(k.x,k.y,k.z),k[y]=0,k[f]=0,k[x]=M>0?1:-1,u.push(k.x,k.y,k.z),h.push(V/m),h.push(1-O/b),F+=1}}for(let O=0;O<b;O++)for(let dt=0;dt<m;dt++){let V=d+dt+Y*O,gt=d+dt+Y*(O+1),W=d+(dt+1)+Y*(O+1),ot=d+(dt+1)+Y*O;l.push(V,gt,ot),l.push(gt,W,ot),J+=6}o.addGroup(p,J,N),p+=J,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new Ce;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ge(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ge(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ls=class extends Cn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xa=class extends Ls{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,p*=u,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Pu=new B,Iu=new B,Vl=new Pc,Gl=new Pc,Hl=new Pc,Ds=class extends Cn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Iu.subVectors(s[0],s[1]).add(s[0]),c=Iu);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Pu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),f<1e-4&&(f=y),Vl.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,y,f),Gl.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,y,f),Hl.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,y,f)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Gl.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Hl.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Vl.calc(l),Gl.calc(l),Hl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function nf(n,t){let e=1-n;return e*e*t}function sf(n,t){return 2*(1-n)*n*t}function rf(n,t){return n*n*t}function ir(n,t,e,i){return nf(n,t)+sf(n,e)+rf(n,i)}function af(n,t){let e=1-n;return e*e*e*t}function of(n,t){let e=1-n;return 3*e*e*n*t}function lf(n,t){return 3*(1-n)*n*n*t}function cf(n,t){return n*n*n*t}function sr(n,t,e,i,s){return af(n,t)+of(n,e)+lf(n,i)+cf(n,s)}var gr=class extends Cn{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(sr(t,s.x,r.x,a.x,o.x),sr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends Cn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(sr(t,s.x,r.x,a.x,o.x),sr(t,s.y,r.y,a.y,o.y),sr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xr=class extends Cn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Cn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends Cn{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ir(t,s.x,r.x,a.x),ir(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Cn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ir(t,s.x,r.x,a.x),ir(t,s.y,r.y,a.y),ir(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Lu(o,l.x,c.x,u.x,h.x),Lu(o,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:Ds,CubicBezierCurve:gr,CubicBezierCurve3:qa,EllipseCurve:Ls,LineCurve:xr,LineCurve3:$a,QuadraticBezierCurve:vr,QuadraticBezierCurve3:Ya,SplineCurve:_r}),Za=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Zl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yr=class extends Za{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new xr(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new vr(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new gr(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new _r(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ls(t,e,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ns=class extends yr{constructor(t){super(t),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new yr().fromJSON(s))}return this}};function uf(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Mh(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=mf(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,h=l;for(let d=e;d<s;d+=e){let p=n[d],g=n[d+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return br(r,a,e,o,l,c,0),a}function Mh(n,t,e,i,s){let r;if(s===Af(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Du(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Du(a/i|0,n[a],n[a+1],r);return r&&Us(r,r.next)&&(Sr(r),r=r.next),r}function ts(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Us(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Sr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function br(n,t,e,i,s,r,a){if(!n)return;!a&&r&&yf(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?df(n,i,s,r):hf(n)){t.push(l.i,n.i,c.i),Sr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=ff(ts(n),t),br(n,t,e,i,s,r,2)):a===2&&pf(n,t,e,i,s,r):br(ts(n),t,e,i,s,r,1);break}}}function hf(n){let t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&nr(s,o,r,l,a,c,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function df(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,p=Math.min(o,l,c),g=Math.min(u,h,d),y=Math.max(o,l,c),f=Math.max(u,h,d),x=Jl(p,g,t,e,i),w=Jl(y,f,t,e,i),A=n.prevZ,S=n.nextZ;for(;A&&A.z>=x&&S&&S.z<=w;){if(A.x>=p&&A.x<=y&&A.y>=g&&A.y<=f&&A!==s&&A!==a&&nr(o,u,l,h,c,d,A.x,A.y)&&Oe(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=p&&S.x<=y&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&nr(o,u,l,h,c,d,S.x,S.y)&&Oe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=x;){if(A.x>=p&&A.x<=y&&A.y>=g&&A.y<=f&&A!==s&&A!==a&&nr(o,u,l,h,c,d,A.x,A.y)&&Oe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=w;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&nr(o,u,l,h,c,d,S.x,S.y)&&Oe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ff(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Us(i,s)&&wh(i,e,e.next,s)&&Mr(i,s)&&Mr(s,i)&&(t.push(i.i,e.i,s.i),Sr(e),Sr(e.next),e=n=s),e=e.next}while(e!==n);return ts(e)}function pf(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sf(a,o)){let l=Th(a,o);a=ts(a,a.next),l=ts(l,l.next),br(a,t,e,i,s,r,0),br(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function mf(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Mh(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Mf(c))}s.sort(gf);for(let r=0;r<s.length;r++)e=xf(s[r],e);return e}function gf(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function xf(n,t){let e=vf(n,t);if(!e)return t;let i=Th(e,n);return ts(i,i.next),ts(e,e.next)}function vf(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Us(n,e))return e;do{if(Us(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Sh(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Mr(e,n)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&_f(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function _f(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function yf(n,t,e,i){let s=n;do s.z===0&&(s.z=Jl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,bf(s)}function bf(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Jl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Mf(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Sh(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function nr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Sh(n,t,e,i,s,r,a,o)}function Sf(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!wf(n,t)&&(Mr(n,t)&&Mr(t,n)&&Tf(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||Us(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Us(n,t){return n.x===t.x&&n.y===t.y}function wh(n,t,e,i){let s=ya(Oe(n,t,e)),r=ya(Oe(n,t,i)),a=ya(Oe(e,i,n)),o=ya(Oe(e,i,t));return!!(s!==r&&a!==o||s===0&&_a(n,e,t)||r===0&&_a(n,i,t)||a===0&&_a(e,n,i)||o===0&&_a(e,t,i))}function _a(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ya(n){return n>0?1:n<0?-1:0}function wf(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Mr(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function Tf(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Th(n,t){let e=Kl(n.i,n.x,n.y),i=Kl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Du(n,t,e,i){let s=Kl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Sr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Af(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var jl=class{static triangulate(t,e,i=2){return uf(t,e,i)}},Ji=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Nu(t),Uu(i,t);let a=t.length;e.forEach(Nu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Uu(i,e[l]);let o=jl.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Uu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var wr=class n extends He{constructor(t=new Ns([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Ef,A,S=!1,E,M,m,b;if(x){A=x.getSpacedPoints(u),S=!0,d=!1;let H=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(u,H),M=new B,m=new B,b=new B}d||(f=0,p=0,g=0,y=0);let N=o.extractPoints(c),C=N.shape,U=N.holes;!Ji.isClockWise(C)&&(C=C.reverse());for(let H=0,at=U.length;H<at;H++){let tt=U[H];Ji.isClockWise(tt)&&(U[H]=tt.reverse())}function L(H){let tt=10000000000000001e-36,pt=H[0];for(let ct=1;ct<=H.length;ct++){let mt=ct%H.length,it=H[mt],Bt=it.x-pt.x,$t=it.y-pt.y,Vt=Bt*Bt+$t*$t,I=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(pt.x),Math.abs(pt.y)),de=tt*I*I;if(Vt<=de){H.splice(mt,1),ct--;continue}pt=it}}L(C),U.forEach(L);let X=U.length,Y=C;for(let H=0;H<X;H++){let at=U[H];C=C.concat(at)}function z(H,at,tt){return at||ne("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(at,tt)}let F=C.length;function J(H,at,tt){let pt,ct,mt,it=H.x-at.x,Bt=H.y-at.y,$t=tt.x-H.x,Vt=tt.y-H.y,I=it*it+Bt*Bt,de=it*Vt-Bt*$t;if(Math.abs(de)>Number.EPSILON){let Ht=Math.sqrt(I),Rt=Math.sqrt($t*$t+Vt*Vt),rt=at.x-Bt/Ht,be=at.y+it/Ht,Ut=tt.x-Vt/Rt,zt=tt.y+$t/Rt,T=((Ut-rt)*Vt-(zt-be)*$t)/(it*Vt-Bt*$t);pt=rt+it*T-H.x,ct=be+Bt*T-H.y;let v=pt*pt+ct*ct;if(v<=2)return new yt(pt,ct);mt=Math.sqrt(v/2)}else{let Ht=!1;it>Number.EPSILON?$t>Number.EPSILON&&(Ht=!0):it<-Number.EPSILON?$t<-Number.EPSILON&&(Ht=!0):Math.sign(Bt)===Math.sign(Vt)&&(Ht=!0),Ht?(pt=-Bt,ct=it,mt=Math.sqrt(I)):(pt=it,ct=Bt,mt=Math.sqrt(I/2))}return new yt(pt/mt,ct/mt)}let k=[];for(let H=0,at=Y.length,tt=at-1,pt=H+1;H<at;H++,tt++,pt++)tt===at&&(tt=0),pt===at&&(pt=0),k[H]=J(Y[H],Y[tt],Y[pt]);let O=[],dt,V=k.concat();for(let H=0,at=X;H<at;H++){let tt=U[H];dt=[];for(let pt=0,ct=tt.length,mt=ct-1,it=pt+1;pt<ct;pt++,mt++,it++)mt===ct&&(mt=0),it===ct&&(it=0),dt[pt]=J(tt[pt],tt[mt],tt[it]);O.push(dt),V=V.concat(dt)}let gt;if(f===0)gt=Ji.triangulateShape(Y,U);else{let H=[],at=[];for(let tt=0;tt<f;tt++){let pt=tt/f,ct=p*Math.cos(pt*Math.PI/2),mt=g*Math.sin(pt*Math.PI/2)+y;for(let it=0,Bt=Y.length;it<Bt;it++){let $t=z(Y[it],k[it],mt);Tt($t.x,$t.y,-ct),pt===0&&H.push($t)}for(let it=0,Bt=X;it<Bt;it++){let $t=U[it];dt=O[it];let Vt=[];for(let I=0,de=$t.length;I<de;I++){let Ht=z($t[I],dt[I],mt);Tt(Ht.x,Ht.y,-ct),pt===0&&Vt.push(Ht)}pt===0&&at.push(Vt)}}gt=Ji.triangulateShape(H,at)}let W=gt.length,ot=g+y;for(let H=0;H<F;H++){let at=d?z(C[H],V[H],ot):C[H];S?(m.copy(E.normals[0]).multiplyScalar(at.x),M.copy(E.binormals[0]).multiplyScalar(at.y),b.copy(A[0]).add(m).add(M),Tt(b.x,b.y,b.z)):Tt(at.x,at.y,0)}for(let H=1;H<=u;H++)for(let at=0;at<F;at++){let tt=d?z(C[at],V[at],ot):C[at];S?(m.copy(E.normals[H]).multiplyScalar(tt.x),M.copy(E.binormals[H]).multiplyScalar(tt.y),b.copy(A[H]).add(m).add(M),Tt(b.x,b.y,b.z)):Tt(tt.x,tt.y,h/u*H)}for(let H=f-1;H>=0;H--){let at=H/f,tt=p*Math.cos(at*Math.PI/2),pt=g*Math.sin(at*Math.PI/2)+y;for(let ct=0,mt=Y.length;ct<mt;ct++){let it=z(Y[ct],k[ct],pt);Tt(it.x,it.y,h+tt)}for(let ct=0,mt=U.length;ct<mt;ct++){let it=U[ct];dt=O[ct];for(let Bt=0,$t=it.length;Bt<$t;Bt++){let Vt=z(it[Bt],dt[Bt],pt);S?Tt(Vt.x,Vt.y+A[u-1].y,A[u-1].x+tt):Tt(Vt.x,Vt.y,h+tt)}}}wt(),Et();function wt(){let H=s.length/3;if(d){let at=0,tt=F*at;for(let pt=0;pt<W;pt++){let ct=gt[pt];Qt(ct[2]+tt,ct[1]+tt,ct[0]+tt)}at=u+f*2,tt=F*at;for(let pt=0;pt<W;pt++){let ct=gt[pt];Qt(ct[0]+tt,ct[1]+tt,ct[2]+tt)}}else{for(let at=0;at<W;at++){let tt=gt[at];Qt(tt[2],tt[1],tt[0])}for(let at=0;at<W;at++){let tt=gt[at];Qt(tt[0]+F*u,tt[1]+F*u,tt[2]+F*u)}}i.addGroup(H,s.length/3-H,0)}function Et(){let H=s.length/3,at=0;_t(Y,at),at+=Y.length;for(let tt=0,pt=U.length;tt<pt;tt++){let ct=U[tt];_t(ct,at),at+=ct.length}i.addGroup(H,s.length/3-H,1)}function _t(H,at){let tt=H.length;for(;--tt>=0;){let pt=tt,ct=tt-1;ct<0&&(ct=H.length-1);for(let mt=0,it=u+f*2;mt<it;mt++){let Bt=F*mt,$t=F*(mt+1),Vt=at+pt+Bt,I=at+ct+Bt,de=at+ct+$t,Ht=at+pt+$t;Gt(Vt,I,de,Ht)}}}function Tt(H,at,tt){l.push(H),l.push(at),l.push(tt)}function Qt(H,at,tt){ie(H),ie(at),ie(tt);let pt=s.length/3,ct=w.generateTopUV(i,s,pt-3,pt-2,pt-1);xt(ct[0]),xt(ct[1]),xt(ct[2])}function Gt(H,at,tt,pt){ie(H),ie(at),ie(pt),ie(at),ie(tt),ie(pt);let ct=s.length/3,mt=w.generateSideWallUV(i,s,ct-6,ct-3,ct-2,ct-1);xt(mt[0]),xt(mt[1]),xt(mt[3]),xt(mt[1]),xt(mt[2]),xt(mt[3])}function ie(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function xt(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Cf(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zl[s.type]().fromJSON(s)),new n(i,t.options)}},Ef={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],y=t[r*3],f=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-h),new yt(d,1-g),new yt(y,1-x)]:[new yt(o,1-l),new yt(u,1-h),new yt(p,1-g),new yt(f,1-x)]}};function Cf(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gn=class n extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,p=[],g=[],y=[],f=[];for(let x=0;x<u;x++){let w=x*d-a;for(let A=0;A<c;A++){let S=A*h-r;g.push(S,-w,0),y.push(0,0,1),f.push(A/o),f.push(1-x/l)}}for(let x=0;x<l;x++)for(let w=0;w<o;w++){let A=w+c*x,S=w+c*(x+1),E=w+1+c*(x+1),M=w+1+c*x;p.push(A,S,M),p.push(S,E,M)}this.setIndex(p),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(y,3)),this.setAttribute("uv",new we(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function as(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Fu(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Fu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=as(n[e]);for(let s in i)t[s]=i[s]}return t}function Fu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ic(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Ah={clone:as,merge:dn},Pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,If=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pf,this.fragmentShader=If,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ka=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ba(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Li=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends Li{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=t,o=2*e-i;break;case $l:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ql:a=t,l=2*i-e;break;case $l:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),y=g*g,f=y*g,x=-d*f+2*d*y-d*g,w=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*g+1,A=(-1-p)*f+(1.5+p)*y+.5*g,S=p*f-p*y;for(let E=0;E!==o;++E)r[E]=x*a[u+E]+w*a[c+E]+A*a[l+E]+S*a[h+E];return r}},to=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},eo=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},no=class extends Li{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-e)/(s-e),y=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*g;return r}let d=o*2,p=t-1;for(let g=0;g!==o;++g){let y=a[c+g],f=a[l+g],x=p*d+g*2,w=h[x],A=h[x+1],S=t*d+g*2,E=u[S],M=u[S+1],m=Df(i,e,w,E,s);r[g]=Eh(m,y,A,M,f)}return r}};function Eh(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Lf(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Df(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Eh(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Lf(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ba(t.settings)&&(i.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new no(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case Wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return se("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ba(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ba(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ne("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Dd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ta,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let y=e[h+g];if(y!==e[d+g]||y!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ou(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Bu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Fa;var Di=class extends Rn{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=rr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};io.prototype.ValueTypeName="color";var so=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};so.prototype.ValueTypeName="number";var ro=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},Tr=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ro(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Rn{constructor(t,e,i){super(t,e,i)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=rr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};ao.prototype.ValueTypeName="vector";var oo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ch=new oo,lo=class{constructor(t){this.manager=t!==void 0?t:Ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=new B,Sa=new ii,jn=new B,Ar=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,Sa,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ma,Sa,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ei=new B,zu=new yt,ku=new yt,mn=class extends Ar{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,zu,ku),e.subVectors(ku,zu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var es=class extends Ar{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ns=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ss=-90,ws=1,Fs=class extends Wn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Ss,ws,t,e);s.layers=this.layers,this.add(s);let r=new mn(Ss,ws,t,e);r.layers=this.layers,this.add(r);let a=new mn(Ss,ws,t,e);a.layers=this.layers,this.add(a);let o=new mn(Ss,ws,t,e);o.layers=this.layers,this.add(o);let l=new mn(Ss,ws,t,e);l.layers=this.layers,this.add(l);let c=new mn(Ss,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},co=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lc="\\[\\]\\.:\\/",Nf=new RegExp("["+Lc+"]","g"),Dc="[^"+Lc+"]",Uf="[^"+Lc.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",Dc),Of=/(WCOD+)?/.source.replace("WCOD",Uf),Bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),zf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),kf=new RegExp("^"+Ff+Of+Bf+zf+"$"),Vf=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],Ql=class{constructor(t,e,i){let s=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nf,"")}static parseTrackName(t){let e=kf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(i)||wa.includes(e.objectIndex)||wa.includes(s)||wa.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Ql;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tv=new Float32Array(1);var zc=class zc{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};zc.prototype.isMatrix2=!0;var tc=zc;function Nc(n,t,e,i){let s=Gf(i);switch(e){case yc:return n*t;case Mc:return n*t/s.components*s.byteLength;case go:return n*t/s.components*s.byteLength;case Bi:return n*t*2/s.components*s.byteLength;case xo:return n*t*2/s.components*s.byteLength;case bc:return n*t*3/s.components*s.byteLength;case Yn:return n*t*4/s.components*s.byteLength;case vo:return n*t*4/s.components*s.byteLength;case Pr:case Ir:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Dr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yo:case Mo:return Math.max(n,16)*Math.max(t,8)/4;case _o:case bo:return Math.max(n,8)*Math.max(t,8)/2;case So:case wo:case Ao:case Eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case To:case Nr:case Co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Io:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Do:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ho:case Wo:case Xo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qo:case $o:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ur:case Yo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gf(n){switch(n){case Pn:case gc:return{byteLength:1,components:1};case Vs:case xc:case $n:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case qn:case fo:case yn:return{byteLength:4,components:1};case vc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jh(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Jf(n){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,d=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let g=1;g<d.length;g++){let y=d[p],f=d[g];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++p,d[p]=f)}d.length=p+1;for(let g=0,y=d.length;g<y;g++){let f=d[g];n.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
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
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yp=`#define PI 3.141592653589793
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
} // validated`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gp=`#ifdef USE_ANISOTROPY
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
#endif`,Hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,Yp=`uniform sampler2D dfgLUT;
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
}`,Zp=`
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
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
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform float backgroundBlurriness;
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`#include <common>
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
}`,i0=`#if DEPTH_PACKING == 3200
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
}`,s0=`#define DISTANCE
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
}`,r0=`#define DISTANCE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`uniform float scale;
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
}`,c0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,h0=`uniform vec3 diffuse;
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
}`,d0=`#define LAMBERT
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
}`,f0=`#define LAMBERT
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
}`,p0=`#define MATCAP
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
}`,m0=`#define MATCAP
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
}`,g0=`#define NORMAL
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
}`,x0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,y0=`#define STANDARD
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
}`,b0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,S0=`#define TOON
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
}`,w0=`uniform float size;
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,E0=`uniform vec3 color;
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
}`,C0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Kf,alphahash_pars_fragment:jf,alphamap_fragment:Qf,alphamap_pars_fragment:tp,alphatest_fragment:ep,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:ap,begin_vertex:op,beginnormal_vertex:lp,bsdfs:cp,iridescence_fragment:up,bumpmap_pars_fragment:hp,clipping_planes_fragment:dp,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:xp,color_pars_vertex:vp,color_vertex:_p,common:yp,defaultnormal_vertex:bp,displacementmap_pars_vertex:Mp,displacementmap_vertex:Sp,emissivemap_fragment:wp,emissivemap_pars_fragment:Tp,colorspace_fragment:Ap,colorspace_pars_fragment:Ep,envmap_fragment:Cp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Pp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Gp,envmap_vertex:Lp,fog_vertex:Dp,fog_pars_vertex:Np,fog_fragment:Up,fog_pars_fragment:Fp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Bp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:kp,lights_pars_begin:Vp,lights_toon_fragment:Hp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Xp,lights_phong_pars_fragment:qp,lights_physical_fragment:$p,lights_physical_pars_fragment:Yp,lights_fragment_begin:Zp,lights_fragment_maps:Jp,lights_fragment_end:Kp,lightprobes_pars_fragment:jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:am,metalnessmap_fragment:om,metalnessmap_pars_fragment:lm,morphinstance_vertex:cm,morphcolor_vertex:um,morphnormal_vertex:hm,morphtarget_pars_vertex:dm,morphtarget_vertex:fm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:xm,normal_vertex:vm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:Sm,opaque_fragment:wm,packing:Tm,premultiplied_alpha_fragment:Am,project_vertex:Em,dithering_fragment:Cm,dithering_pars_fragment:Rm,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Nm,shadowmask_pars_fragment:Um,skinbase_vertex:Fm,skinning_pars_vertex:Om,skinning_vertex:Bm,skinnormal_vertex:zm,specularmap_fragment:km,specularmap_pars_fragment:Vm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Hm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:qm,uv_pars_vertex:$m,uv_vertex:Ym,worldpos_vertex:Zm,background_vert:Jm,background_frag:Km,backgroundCube_vert:jm,backgroundCube_frag:Qm,cube_vert:t0,cube_frag:e0,depth_vert:n0,depth_frag:i0,distance_vert:s0,distance_frag:r0,equirect_vert:a0,equirect_frag:o0,linedashed_vert:l0,linedashed_frag:c0,meshbasic_vert:u0,meshbasic_frag:h0,meshlambert_vert:d0,meshlambert_frag:f0,meshmatcap_vert:p0,meshmatcap_frag:m0,meshnormal_vert:g0,meshnormal_frag:x0,meshphong_vert:v0,meshphong_frag:_0,meshphysical_vert:y0,meshphysical_frag:b0,meshtoon_vert:M0,meshtoon_frag:S0,points_vert:w0,points_frag:T0,shadow_vert:A0,shadow_frag:E0,sprite_vert:C0,sprite_frag:R0},Br=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ii(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:as(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:is});r.uniforms.tEquirect.value=e;let a=new De(s,r),o=e.minFilter;return e.minFilter===ss&&(e.minFilter=sn),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},jo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new De(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===yi||t.mapping===Oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qo(n,t,e){return new Br(n,{minFilter:ss,generateMipmaps:t,type:$n,colorSpace:Hn,depthBuffer:e})}function Ws(n,t,e){return new Dn({name:n,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:xn,blending:is,depthTest:!1,depthWrite:!1})}function Rh(n){return Ws(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ph(n){return Ws(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var P0=256,Ih=256,I0=512,Gc=class{constructor(t){this._cubeMapGenerator=new jo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zo(6/r),16),P0),o=Math.min(2*a,Ih),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Qo(a,!1,!1),i.texture.minFilter=sn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=L0());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yi||t.mapping===Oi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zo(s),Ih),I0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function L0(){return Ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ci={basic:{uniforms:dn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:dn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:dn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:dn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:dn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new ue(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:dn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:dn([Dt.points,Dt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:dn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:dn([Dt.common,Dt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:dn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:dn([Dt.sprite,Dt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:dn([Dt.common,Dt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:dn([Dt.lights,Dt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ci.physical={uniforms:dn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Jo={r:0,b:0,g:0},D0=new Ce,Kh=new ae;Kh.set(-1,0,0,0,1,0,0,0,1);function N0(n,t,e,i,s,r){let a=new ue(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,p=new WeakMap,g=null;function y(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let m=M.mapping;(m===yi||m===Oi||m===Cr||m===Rr)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(E):M=t.get(M)}return M}function f(E){let M=E.background,m=p.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(E,m));let b=E.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==b){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new Gc(n)),m.renderTarget=g.fromTexture(M,b,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function x(E){let M=!1,m=y(E);m===null?A(a,o):m&&m.isColor&&(A(m,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(E,M){let m=y(M);m&&m.isCubeTexture?(c===void 0&&(c=new De(new Ii(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:as(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,N,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(D0.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kh),c.material.toneMapped=ye.getTransfer(m.colorSpace)!==Ae,(u!==m||h!==m.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new De(new gn(2,2),new Dn({name:"BackgroundMaterial",uniforms:as(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ye.getTransfer(m.colorSpace)!==Ae,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,M){E.getRGB(Jo,Ic(n)),e.buffers.color.setClear(Jo.r,Jo.g,Jo.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:x,addToRenderList:w,dispose:S}}function U0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(U,Z,L,X,Y){let z=!1,F=h(U,X,L,Z);r!==F&&(r=F,c(r.object)),z=p(U,X,L,Y),z&&g(U,X,L,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,S(U,Z,L,X),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function h(U,Z,L,X){let Y=X.wireframe===!0,z=i[Z.id];z===void 0&&(z={},i[Z.id]=z);let F=U.isInstancedMesh===!0?U.id:0,J=z[F];J===void 0&&(J={},z[F]=J);let k=J[L.id];k===void 0&&(k={},J[L.id]=k);let O=k[Y];return O===void 0&&(O=d(l()),k[Y]=O),O}function d(U){let Z=[],L=[],X=[];for(let Y=0;Y<e;Y++)Z[Y]=0,L[Y]=0,X[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:L,attributeDivisors:X,object:U,attributes:{},index:null}}function p(U,Z,L,X){let Y=r.attributes,z=Z.attributes,F=0,J=L.getAttributes();for(let k in J)if(J[k].location>=0){let dt=Y[k],V=z[k];if(V===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(V=U.instanceColor)),dt===void 0||dt.attribute!==V||V&&dt.data!==V.data)return!0;F++}return r.attributesNum!==F||r.index!==X}function g(U,Z,L,X){let Y={},z=Z.attributes,F=0,J=L.getAttributes();for(let k in J)if(J[k].location>=0){let dt=z[k];dt===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(dt=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(dt=U.instanceColor));let V={};V.attribute=dt,dt&&dt.data&&(V.data=dt.data),Y[k]=V,F++}r.attributes=Y,r.attributesNum=F,r.index=X}function y(){let U=r.newAttributes;for(let Z=0,L=U.length;Z<L;Z++)U[Z]=0}function f(U){x(U,0)}function x(U,Z){let L=r.newAttributes,X=r.enabledAttributes,Y=r.attributeDivisors;L[U]=1,X[U]===0&&(n.enableVertexAttribArray(U),X[U]=1),Y[U]!==Z&&(n.vertexAttribDivisor(U,Z),Y[U]=Z)}function w(){let U=r.newAttributes,Z=r.enabledAttributes;for(let L=0,X=Z.length;L<X;L++)Z[L]!==U[L]&&(n.disableVertexAttribArray(L),Z[L]=0)}function A(U,Z,L,X,Y,z,F){F===!0?n.vertexAttribIPointer(U,Z,L,Y,z):n.vertexAttribPointer(U,Z,L,X,Y,z)}function S(U,Z,L,X){y();let Y=X.attributes,z=L.getAttributes(),F=Z.defaultAttributeValues;for(let J in z){let k=z[J];if(k.location>=0){let O=Y[J];if(O===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(O=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(O=U.instanceColor)),O!==void 0){let dt=O.normalized,V=O.itemSize,gt=t.get(O);if(gt===void 0)continue;let W=gt.buffer,ot=gt.type,wt=gt.bytesPerElement,Et=ot===n.INT||ot===n.UNSIGNED_INT||O.gpuType===fo;if(O.isInterleavedBufferAttribute){let _t=O.data,Tt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Qt=O.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Gt=0;Gt<k.locationSize;Gt++)x(k.location+Gt,_t.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Gt=0;Gt<k.locationSize;Gt++)f(k.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Gt=0;Gt<k.locationSize;Gt++)A(k.location+Gt,V/k.locationSize,ot,dt,Tt*wt,(Qt+V/k.locationSize*Gt)*wt,Et)}else{if(O.isInstancedBufferAttribute){for(let _t=0;_t<k.locationSize;_t++)x(k.location+_t,O.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let _t=0;_t<k.locationSize;_t++)f(k.location+_t);n.bindBuffer(n.ARRAY_BUFFER,W);for(let _t=0;_t<k.locationSize;_t++)A(k.location+_t,V/k.locationSize,ot,dt,V*wt,V/k.locationSize*_t*wt,Et)}}else if(F!==void 0){let dt=F[J];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(k.location,dt);break;case 3:n.vertexAttrib3fv(k.location,dt);break;case 4:n.vertexAttrib4fv(k.location,dt);break;default:n.vertexAttrib1fv(k.location,dt)}}}}w()}function E(){N();for(let U in i){let Z=i[U];for(let L in Z){let X=Z[L];for(let Y in X){let z=X[Y];for(let F in z)u(z[F].object),delete z[F];delete X[Y]}}delete i[U]}}function M(U){if(i[U.id]===void 0)return;let Z=i[U.id];for(let L in Z){let X=Z[L];for(let Y in X){let z=X[Y];for(let F in z)u(z[F].object),delete z[F];delete X[Y]}}delete i[U.id]}function m(U){for(let Z in i){let L=i[Z];for(let X in L){let Y=L[X];if(Y[U.id]===void 0)continue;let z=Y[U.id];for(let F in z)u(z[F].object),delete z[F];delete Y[U.id]}}}function b(U){for(let Z in i){let L=i[Z],X=U.isInstancedMesh===!0?U.id:0,Y=L[X];if(Y!==void 0){for(let z in Y){let F=Y[z];for(let J in F)u(F[J].object),delete F[J];delete Y[z]}delete L[X],Object.keys(L).length===0&&delete i[Z]}}}function N(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:f,disableUnusedAttributes:w}}function F0(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function O0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Yn&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let b=m===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Pn&&m!==yn&&!b&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(se("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:x,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:M}}function B0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Gn,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,y=h.clipIntersection,f=h.clipShadows,x=n.get(h);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{let w=r?0:i,A=w*4,S=x.clippingState||null;l.value=S,S=u(g,d,A,p);for(let E=0;E!==A;++E)S[E]=e[E];x.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,p,g){let y=h!==null?h.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let x=p+y*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(f===null||f.length<x)&&(f=new Float32Array(x));for(let A=0,S=p;A!==y;++A,S+=4)a.copy(h[A]).applyMatrix4(w,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var Lh=256,z0=3,k0=20,jh=256,Qh=16,V0=3,G0=new B,H0=new ue,tl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=G0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(H0));let f=new Fs(i,s,u);return f.position.copy(o),f.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lh,Zo(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===Oi?this._setSize(t.image.length===0?Lh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Qo(t,!1,!1),i=Math.log2(t)-z0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=W0(),this._integrationMaterial=X0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qh);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-V0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(jh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=q0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function W0(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jh}u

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
	`)}function X0(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qh}},`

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
	`)}function q0(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k0}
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
	`)}function $0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Cr||p===Rr)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Br(g.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===Cr||p===Rr,y=p===yi||p===Oi;if(g||y){let f=e.get(d),x=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new tl(n)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let w=d.image;return g&&w&&w.height>0||y&&w&&l(w)?(i===null&&(i=new tl(n)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,p){return p===Cr?d.mapping=yi:p===Rr&&(d.mapping=Oi),d}function l(d){let p=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Y0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ti("WebGLRenderer: "+i+" extension not supported."),s}}}function Z0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(g){let y=g.attributes;for(let f in y)t.update(y[f],n.ARRAY_BUFFER)}function h(g){let y=g.index,f=g.attributes.position,x=0;if(f===void 0)return;let w=y!==null?y.count:f.count-1,A=f.count>=65535?Is:Ps,S=new A(Math.ceil(w/3)*6,1),E=S.array;if(y!==null){let m=y.array;x=y.version;for(let b=0,N=0;b<w;b+=3){let C=m[b+0],U=m[b+1],Z=m[b+2];E[N++]=C,E[N++]=U,E[N++]=U,E[N++]=Z,E[N++]=Z,E[N++]=C}}else{x=f.version;for(let m=0,b=0;m<w;m+=3){let N=m+0,C=m+1,U=m+2;E[b++]=N,E[b++]=C,E[b++]=C,E[b++]=U,E[b++]=U,E[b++]=N}}S.version=x;let M=r.get(g);M&&t.remove(M),r.set(g,S)}function d(g){let y=r.get(g);if(y){let f=g.index;f!==null&&y.version<f.version&&h(g)}else h(g);return r.get(g)}function p(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function J0(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),e.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*a,p),e.update(d,i,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let y=0;for(let f=0;f<p;f++)y+=d[f];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function K0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function j0(n,t,e){let i=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let N=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],A=0;p===!0&&(A=1),g===!0&&(A=2),y===!0&&(A=3);let S=o.attributes.position.count*A,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*E*4*h),m=new cr(M,S,E,h);m.type=yn,m.needsUpdate=!0;let b=A*4;for(let C=0;C<h;C++){let U=f[C],Z=x[C],L=w[C],X=S*E*4*C;for(let Y=0;Y<U.count;Y++){let z=Y*b;p===!0&&(s.fromBufferAttribute(U,Y),M[X+z+0]=s.x,M[X+z+1]=s.y,M[X+z+2]=s.z,M[X+z+3]=0),g===!0&&(s.fromBufferAttribute(Z,Y),M[X+z+4]=s.x,M[X+z+5]=s.y,M[X+z+6]=s.z,M[X+z+7]=0),y===!0&&(s.fromBufferAttribute(L,Y),M[X+z+8]=s.x,M[X+z+9]=s.y,M[X+z+10]=s.z,M[X+z+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:m,size:new yt(S,E)},i.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Q0(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var tg={[oc]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[cc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[hc]:"CUSTOM_TONE_MAPPING"};function eg(n,t,e,i,s,r){let a=new En(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new He;u.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new we([0,2,0,0,2,0],2));let h=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new De(u,h),p=new es(-1,1,1,-1,0,1),g=null,y=null,f=!1,x,w=null,A=[],S=!1,E=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let b=0;b<A.length;b++){let N=A[b];N.setSize&&N.setSize(M,m)}},this.setEffects=function(M){A=M,S=A.length>0&&A[0].isRenderPass===!0;let m=a.width,b=a.height;A.length>0&&o===null&&(o=new En(m,b,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new En(m,b,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&A.some(C=>C.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new _i(m,b),r===!0&&(c.format=oi,c.type=rs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let C=0;C<A.length;C++){let U=A[C];U.setSize&&U.setSize(m,b),N&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(M,m){if(f||M.toneMapping===ai&&A.length===0)return!1;if(w=m,m!==null){let b=m.width,N=m.height;(a.width!==b||a.height!==N)&&this.setSize(b,N)}return S===!1&&M.setRenderTarget(a),x=M.toneMapping,M.toneMapping=ai,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=x,f=!0;let m=performance.now(),b=(m-E)/1e3;E=m;let N=a,C=o;for(let U=0;U<A.length;U++){let Z=A[U];Z.enabled!==!1&&(Z.render(M,C,N,b),Z.needsSwap!==!1&&(N=C,C=C===o?l:o))}if(g!==M.outputColorSpace||y!==M.toneMapping){g=M.outputColorSpace,y=M.toneMapping,h.defines={},ye.getTransfer(g)===Ae&&(h.defines.SRGB_TRANSFER="");let U=tg[y];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(w),M.render(d,p),w=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var td=new hn,ed=new _i(1,1),nd=new pr(1),id=new cr,sd=new ka,rd=new fr,Dh=[],Nh=[],Uh=new Float32Array(16),Fh=new Float32Array(9),Oh=new Float32Array(4);function Xs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Dh[s];if(r===void 0&&(r=new Float32Array(s),Dh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nl(n,t){let e=Nh[t];e===void 0&&(e=new Int32Array(t),Nh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function ag(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;Oh.set(i),n.uniformMatrix2fv(this.addr,!1,Oh),je(e,i)}}function og(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;Fh.set(i),n.uniformMatrix3fv(this.addr,!1,Fh),je(e,i)}}function lg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;Uh.set(i),n.uniformMatrix4fv(this.addr,!1,Uh),je(e,i)}}function cg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function il(n){return n.version===0&&(n.compareFunction=Ac,n.needsUpdate=!0),n}function xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=il(ed):r=td,e.setTexture2D(t||r,s)}function vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sd,s)}function _g(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=il(nd):r=rd,e.setTextureCube(t||r,s)}function yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||id,s)}function bg(n){switch(n){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return ug;case 35668:case 35672:return hg;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return yg}}function Mg(n,t){n.uniform1fv(this.addr,t)}function Sg(n,t){let e=Xs(t,this.size,2);n.uniform2fv(this.addr,e)}function wg(n,t){let e=Xs(t,this.size,3);n.uniform3fv(this.addr,e)}function Tg(n,t){let e=Xs(t,this.size,4);n.uniform4fv(this.addr,e)}function Ag(n,t){let e=Xs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Eg(n,t){let e=Xs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Cg(n,t){let e=Xs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Rg(n,t){n.uniform1iv(this.addr,t)}function Pg(n,t){n.uniform2iv(this.addr,t)}function Ig(n,t){n.uniform3iv(this.addr,t)}function Lg(n,t){n.uniform4iv(this.addr,t)}function Dg(n,t){n.uniform1uiv(this.addr,t)}function Ng(n,t){n.uniform2uiv(this.addr,t)}function Ug(n,t){n.uniform3uiv(this.addr,t)}function Fg(n,t){n.uniform4uiv(this.addr,t)}function Og(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=il(ed):a=td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Bg(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sd,r[a])}function zg(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=il(nd):a=rd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function kg(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||id,r[a])}function Vg(n){switch(n){case 5126:return Mg;case 35664:return Sg;case 35665:return wg;case 35666:return Tg;case 35674:return Ag;case 35675:return Eg;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Pg;case 35668:case 35672:return Ig;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}var Hc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bg(e.type)}},Wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}},Xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},kc=/(\w+)(\])?(\[|\.)?/g;function Bh(n,t){n.seq.push(t),n.map[t.id]=t}function Gg(n,t,e){let i=n.name,s=i.length;for(kc.lastIndex=0;;){let r=kc.exec(i),a=kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bh(e,c===void 0?new Hc(o,n,t):new Wc(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Xc(o),Bh(e,h)),e=h}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Gg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function zh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Hg=37297,Wg=0;function Xg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var kh=new ae;function qg(n){ye._getMatrix(kh,ye.workingColorSpace,n);let t=`mat3( ${kh.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case ar:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xg(n.getShaderSource(t),o)}else return r}function $g(n,t){let e=qg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yg={[oc]:"Linear",[lc]:"Reinhard",[cc]:"Cineon",[uc]:"ACESFilmic",[dc]:"AgX",[fc]:"Neutral",[hc]:"Custom"};function Zg(n,t){let e=Yg[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ko=new B;function Jg(){ye.getLuminanceCoefficients(Ko);let n=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function jg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Qg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Or(n){return n!==""}function Gh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(n){return n.replace(tx,ex)}function ex(n,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qc(e)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(n){return n.replace(nx,ix)}function ix(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var sx={[Er]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function rx(n){return sx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ax={[Oi]:"ENVMAP_MODE_REFRACTION"};function ox(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ax[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lx={[ac]:"ENVMAP_BLENDING_MULTIPLY",[rh]:"ENVMAP_BLENDING_MIX",[ah]:"ENVMAP_BLENDING_ADD"};function cx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":lx[n.combine]||"ENVMAP_BLENDING_NONE"}function ux(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=rx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ox(e),h=cx(e),d=Kg(e),p=jg(r),g=s.createProgram(),y,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Or).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Or).join(`
`),f.length>0&&(f+=`
`)):(y=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),f=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?pe.tonemapping_pars_fragment:"",e.toneMapping!==ai?Zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,$g("linearToOutputTexel",e.outputColorSpace),Jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=qc(a),a=Gh(a,e),a=Hh(a,e),o=qc(o),o=Gh(o,e),o=Hh(o,e),a=Wh(a),o=Wh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=x+y+a,A=x+f+o,S=zh(s,s.VERTEX_SHADER,w),E=zh(s,s.FRAGMENT_SHADER,A);s.attachShader(g,S),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",Z=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(E)||"",X=U.trim(),Y=Z.trim(),z=L.trim(),F=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,E);else{let k=Vh(s,S,"vertex"),O=Vh(s,E,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+k+`
`+O)}else X!==""?se("WebGLProgram: Program Info Log:",X):(Y===""||z==="")&&(J=!1);J&&(C.diagnostics={runnable:F,programLog:X,vertexShader:{log:Y,prefix:y},fragmentShader:{log:z,prefix:f}})}s.deleteShader(S),s.deleteShader(E),m=new Hs(s,g),b=Qg(s,g)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,Hg)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var hx=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yc(t),e.set(t,i)),i}},Yc=class{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}};function dx(n){return n===Bi||n===Nr||n===Ur}function fx(n,t,e,i,s,r){let a=new ur,o=new $c,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,b,N,C,U,Z){let L=C.fog,X=U.geometry,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=t.get(m.envMap||Y,z),J=d[m.type],k=i.precision;m.precision!==null&&(k=i.getMaxPrecision(m.precision),k!==m.precision&&se("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));let O=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dt=O!==void 0?O.length:0,V=0;X.morphAttributes.position!==void 0&&(V=1),X.morphAttributes.normal!==void 0&&(V=2),X.morphAttributes.color!==void 0&&(V=3);let gt,W,ot,wt;if(J){let Lt=ci[J];gt=Lt.vertexShader,W=Lt.fragmentShader}else{gt=m.vertexShader,W=m.fragmentShader;let Lt=o.getVertexShaderStage(m),le=o.getFragmentShaderStage(m);o.update(m,Lt,le),ot=Lt.id,wt=le.id}let Et=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),Tt=U.isInstancedMesh===!0,Qt=U.isBatchedMesh===!0,Gt=!!m.map,ie=!!m.matcap,xt=!!F,H=xt&&F.isPMREMTexture===!0,at=!!m.aoMap,tt=!!m.lightMap,pt=!!m.bumpMap&&m.wireframe===!1,ct=!!m.normalMap,mt=!!m.displacementMap,it=!!m.emissiveMap,Bt=!!m.metalnessMap,$t=!!m.roughnessMap,Vt=m.anisotropy>0,I=m.clearcoat>0,de=m.diffuseRoughness>0,Ht=m.dispersion>0,Rt=m.retroreflectivity>0,rt=m.iridescence>0,be=m.sheen>0,Ut=m.transmission>0,zt=Vt&&!!m.anisotropyMap,T=I&&!!m.clearcoatMap,v=I&&!!m.clearcoatNormalMap,G=I&&!!m.clearcoatRoughnessMap,ht=de&&!!m.diffuseRoughnessMap,st=rt&&!!m.iridescenceMap,bt=rt&&!!m.iridescenceThicknessMap,Ct=be&&!!m.sheenColorMap,et=be&&!!m.sheenRoughnessMap,j=!!m.specularMap,Mt=!!m.specularColorMap,kt=!!m.specularIntensityMap,R=Ut&&!!m.transmissionMap,Q=Ut&&!!m.thicknessMap,ut=!!m.gradientMap,vt=!!m.alphaMap,At=m.alphaTest>0,It=!!m.alphaHash,jt=!!m.extensions,ft=ai;m.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(ft=n.toneMapping);let he=H?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Wt={shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:gt,fragmentShader:W,defines:m.defines,customVertexShaderID:ot,customFragmentShaderID:wt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:Qt,batchingColor:Qt&&U._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&U.instanceColor!==null,instancingMorph:Tt&&U.morphTexture!==null,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Gt,matcap:ie,envMap:xt,envMapMode:xt&&F.mapping,envMapPMREM:H,envMapMaxLod:H?he.length-1:null,envMapSize:H?he[0].width:null,aoMap:at,lightMap:tt,bumpMap:pt,normalMap:ct,displacementMap:mt,emissiveMap:it,normalMapObjectSpace:ct&&m.normalMapType===ch,normalMapTangentSpace:ct&&m.normalMapType===Sc,packedNormalMap:ct&&m.normalMapType===Sc&&dx(m.normalMap.format),metalnessMap:Bt,roughnessMap:$t,anisotropy:Vt,anisotropyMap:zt,clearcoat:I,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:de,diffuseRoughnessMap:ht,dispersion:Ht,retroreflection:Rt,iridescence:rt,iridescenceMap:st,iridescenceThicknessMap:bt,sheen:be,sheenColorMap:Ct,sheenRoughnessMap:et,specularMap:j,specularColorMap:Mt,specularIntensityMap:kt,transmission:Ut,transmissionMap:R,thicknessMap:Q,gradientMap:ut,opaque:m.transparent===!1&&m.blending===Bs&&m.alphaToCoverage===!1,alphaMap:vt,alphaTest:At,alphaHash:It,combine:m.combine,mapUv:Gt&&p(m.map.channel),aoMapUv:at&&p(m.aoMap.channel),lightMapUv:tt&&p(m.lightMap.channel),bumpMapUv:pt&&p(m.bumpMap.channel),normalMapUv:ct&&p(m.normalMap.channel),displacementMapUv:mt&&p(m.displacementMap.channel),emissiveMapUv:it&&p(m.emissiveMap.channel),metalnessMapUv:Bt&&p(m.metalnessMap.channel),roughnessMapUv:$t&&p(m.roughnessMap.channel),anisotropyMapUv:zt&&p(m.anisotropyMap.channel),clearcoatMapUv:T&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(m.sheenRoughnessMap.channel),specularMapUv:j&&p(m.specularMap.channel),specularColorMapUv:Mt&&p(m.specularColorMap.channel),specularIntensityMapUv:kt&&p(m.specularIntensityMap.channel),transmissionMapUv:R&&p(m.transmissionMap.channel),thicknessMapUv:Q&&p(m.thicknessMap.channel),alphaMapUv:vt&&p(m.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ct||Vt),vertexNormals:!!X.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(Gt||vt),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||X.attributes.normal===void 0&&ct===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_t,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:V,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Gt&&m.map.isVideoTexture===!0&&ye.getTransfer(m.map.colorSpace)===Ae,decodeVideoTextureEmissive:it&&m.emissiveMap.isVideoTexture===!0&&ye.getTransfer(m.emissiveMap.colorSpace)===Ae,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===We,flipSided:m.side===xn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:jt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&m.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function y(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)b.push(N),b.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(f(b,m),x(b,m)),b.push(m.customProgramCacheKey),b.join()}function f(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function x(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function w(m){let b=d[m.type],N;if(b){let C=ci[b];N=Ah.clone(C.uniforms)}else N=m.uniforms;return N}function A(m,b){let N=u.get(b);return N!==void 0?++N.usedTimes:(N=new ux(n,b,m,s),c.push(N),u.set(b,N)),N}function S(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:w,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:M}}function px(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function mx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function qh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function $h(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,y,f,x){let w=n[t];return w===void 0?(w={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:f,group:x},n[t]=w):(w.id=d.id,w.object=d,w.geometry=p,w.material=g,w.materialVariant=a(d),w.groupOrder=y,w.renderOrder=d.renderOrder,w.z=f,w.group=x),t++,w}function l(d,p,g,y,f,x,w){w.reversedDepth===!0&&(f=-f);let A=o(d,p,g,y,f,x);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(d,p,g,y,f,x){let w=o(d,p,g,y,f,x);g.transmission>0?i.unshift(w):g.transparent===!0?s.unshift(w):e.unshift(w)}function u(d,p){e.length>1&&e.sort(d||mx),i.length>1&&i.sort(p||qh),s.length>1&&s.sort(p||qh)}function h(){for(let d=t,p=n.length;d<p;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function gx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new $h,n.set(i,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function xx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new ue};break;case"SpotLight":e={position:new B,direction:new B,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function vx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var _x=0;function yx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function bx(n){let t=new xx,e=vx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Ce,a=new Ce;function o(c){let u=0,h=0,d=0,p=0,g=0,y=0,f=0,x=0,w=0,A=0,S=0,E=0,M=0,m=0,b=0,N=0;c.sort(yx);for(let U=0,Z=c.length;U<Z;U++){let L=c[U],X=L.color,Y=L.intensity,z=L.distance,F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Bi?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=X.r*Y,h+=X.g*Y,d+=X.b*Y;else if(L.isSunLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,O=e.get(L);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[g]=O,i.sunShadowMap[g]=F;let dt=k.getViewportCount();for(let V=0;V<dt;V++)i.sunShadowMatrix[y+V]=k.getMatrix(V),i.sunShadowCascade[y+V]=k._cascadeData[V];y+=dt,g++}i.sun[p]=J,p++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,O=e.get(L);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=L.shadow.matrix,E++}i.directional[f]=J,f++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(X).multiplyScalar(Y),J.distance=z,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[w]=J;let k=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,k.updateMatrices(L),L.castShadow&&N++),i.spotLightMatrix[w]=k.matrix,L.castShadow){let O=e.get(L);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.spotShadow[w]=O,i.spotShadowMap[w]=F,m++}w++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(X).multiplyScalar(Y),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=J,A++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let k=L.shadow,O=e.get(L);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,i.pointShadow[x]=O,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=L.shadow.matrix,M++}i.point[x]=J,x++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(Y),J.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[S]=J,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.sunLength!==p||C.directionalLength!==f||C.pointLength!==x||C.spotLength!==w||C.rectAreaLength!==A||C.hemiLength!==S||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==m||C.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=f,i.spot.length=w,i.rectArea.length=A,i.point.length=x,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,C.sunLength=p,C.directionalLength=f,C.pointLength=x,C.spotLength=w,C.rectAreaLength=A,C.hemiLength=S,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=m,C.numSpotMaps=b,i.version=_x++)}function l(c,u){let h=0,d=0,p=0,g=0,y=0,f=0,x=u.matrixWorldInverse;for(let w=0,A=c.length;w<A;w++){let S=c[w];if(S.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(x),h++}else if(S.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(S.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),g++}else if(S.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),p++}else if(S.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(x),f++}}}return{setup:o,setupView:l,state:i}}function Yh(n){let t=new bx(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yh(n),t.set(s,[o])):r>=a.length?(o=new Yh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`,Tx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ax=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Zh=new Ce,Fr=new B,Vc=new B;function Ex(n,t,e){let i=new ji,s=new yt,r=new yt,a=new Me,o=new Ka,l=new ja,c={},u=e.maxTextureSize,h={[Ui]:xn,[xn]:Ui,[We]:We},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Sx,fragmentShader:wx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new De(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let x=this.type;this.render=function(M,m,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===Hu&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let N=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(is),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let L=x!==this.type;L&&m.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Y=>Y.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Y=M.length;X<Y;X++){let z=M[X],F=z.shadow;if(F===void 0){se("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let J=F.getFrameExtents();s.multiply(J),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,F.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||L===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Os){if(z.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new En(s.x,s.y,{format:Bi,type:$n,minFilter:sn,magFilter:sn,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new _i(s.x,s.y,yn),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=ei,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Be,F.map.depthTexture.magFilter=Be}else z.isPointLight?(F.map=new Br(s.x),F.map.depthTexture=new pr(s.x,qn)):(F.map=new En(s.x,s.y),F.map.depthTexture=new _i(s.x,s.y,qn)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=ei,this.type===Er?(F.map.depthTexture.compareFunction=k?Tc:wc,F.map.depthTexture.minFilter=sn,F.map.depthTexture.magFilter=sn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Be,F.map.depthTexture.magFilter=Be);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let O=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,b);let dt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let V=0;V<O;V++){let gt=F.getCamera(V);if(z.isPointLight){let W=F.camera,ot=F.matrix,wt=z.distance||W.far;wt!==W.far&&(W.far=wt,W.updateProjectionMatrix()),Fr.setFromMatrixPosition(z.matrixWorld),W.position.copy(Fr),Vc.copy(W.position),Vc.add(Tx[V]),W.up.copy(Ax[V]),W.lookAt(Vc),W.updateMatrixWorld(),ot.makeTranslation(-Fr.x,-Fr.y,-Fr.z),Zh.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Zh,W.coordinateSystem,W.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,V),n.clear();else{V===0&&(n.setRenderTarget(F.map),n.clear());let W=F.getViewport(V);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),Z.viewport(a)}i=F.getFrustum(V),S(m,b,gt,z,dt,this.type)}F.isPointLightShadow!==!0&&this.type===Os&&w(F,b),F.needsUpdate=!1}x=this.type,f.needsUpdate=!1,n.setRenderTarget(N,C,U)};function w(M,m){let b=t.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new En(s.x,s.y,{format:Bi,type:$n}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,b,d,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,b,p,y,null)}function A(M,m,b,N){let C=null,U=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let Z=C.uuid,L=m.uuid,X=c[Z];X===void 0&&(X={},c[Z]=X);let Y=X[L];Y===void 0&&(Y=C.clone(),X[L]=Y,m.addEventListener("dispose",E)),C=Y}if(C.visible=m.visible,C.wireframe=m.wireframe,N===Os?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:h[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let Z=n.properties.get(C);Z.light=b}return C}function S(M,m,b,N,C,U){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===Os)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let X=t.update(M),Y=M.material;if(Array.isArray(Y)){let z=X.groups;for(let F=0,J=z.length;F<J;F++){let k=z[F],O=Y[k.materialIndex];if(O&&O.visible){let dt=A(M,O,N,U);M.onBeforeShadow(n,M,m,b,X,dt,k),n.renderBufferDirect(b,null,X,dt,M,k),M.onAfterShadow(n,M,m,b,X,dt,k)}}}else if(Y.visible){let z=A(M,Y,N,U);M.onBeforeShadow(n,M,m,b,X,z,null),n.renderBufferDirect(b,null,X,z,M,null),M.onAfterShadow(n,M,m,b,X,z,null)}}let L=M.children;for(let X=0,Y=L.length;X<Y;X++)S(L[X],m,b,N,C,U)}function E(M){M.target.removeEventListener("dispose",E);for(let b in c){let N=c[b],C=M.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function Cx(n,t){function e(){let R=!1,Q=new Me,ut=null,vt=new Me(0,0,0,0);return{setMask:function(At){ut!==At&&!R&&(n.colorMask(At,At,At,At),ut=At)},setLocked:function(At){R=At},setClear:function(At,It,jt,ft,he){he===!0&&(At*=ft,It*=ft,jt*=ft),Q.set(At,It,jt,ft),vt.equals(Q)===!1&&(n.clearColor(At,It,jt,ft),vt.copy(Q))},reset:function(){R=!1,ut=null,vt.set(-1,0,0,0)}}}function i(){let R=!1,Q=!1,ut=null,vt=null,At=null;return{setReversed:function(It){if(Q!==It){let jt=t.get("EXT_clip_control");It?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Q=It;let ft=At;At=null,this.setClear(ft)}},getReversed:function(){return Q},setTest:function(It){It?_t(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(It){ut!==It&&!R&&(n.depthMask(It),ut=It)},setFunc:function(It){if(Q&&(It=yh[It]),vt!==It){switch(It){case Ea:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case As:n.depthFunc(n.LEQUAL);break;case Pa:n.depthFunc(n.EQUAL);break;case Ia:n.depthFunc(n.GEQUAL);break;case La:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=It}},setLocked:function(It){R=It},setClear:function(It){At!==It&&(At=It,Q&&(It=1-It),n.clearDepth(It))},reset:function(){R=!1,ut=null,vt=null,At=null,Q=!1}}}function s(){let R=!1,Q=null,ut=null,vt=null,At=null,It=null,jt=null,ft=null,he=null;return{setTest:function(Wt){R||(Wt?_t(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(Wt){Q!==Wt&&!R&&(n.stencilMask(Wt),Q=Wt)},setFunc:function(Wt,Lt,le){(ut!==Wt||vt!==Lt||At!==le)&&(n.stencilFunc(Wt,Lt,le),ut=Wt,vt=Lt,At=le)},setOp:function(Wt,Lt,le){(It!==Wt||jt!==Lt||ft!==le)&&(n.stencilOp(Wt,Lt,le),It=Wt,jt=Lt,ft=le)},setLocked:function(Wt){R=Wt},setClear:function(Wt){he!==Wt&&(n.clearStencil(Wt),he=Wt)},reset:function(){R=!1,Q=null,ut=null,vt=null,At=null,It=null,jt=null,ft=null,he=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,g=[],y=null,f=!1,x=null,w=null,A=null,S=null,E=null,M=null,m=null,b=new ue(0,0,0),N=0,C=!1,U=null,Z=null,L=null,X=null,Y=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,J=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=J>=2);let O=null,dt={},V=n.getParameter(n.SCISSOR_BOX),gt=n.getParameter(n.VIEWPORT),W=new Me().fromArray(V),ot=new Me().fromArray(gt);function wt(R,Q,ut,vt){let At=new Uint8Array(4),It=n.createTexture();n.bindTexture(R,It),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<ut;jt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(Q+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return It}let Et={};Et[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(n.DEPTH_TEST),a.setFunc(As),ct(!1),mt(ec),_t(n.CULL_FACE),tt(is);function _t(R){u[R]!==!0&&(n.enable(R),u[R]=!0)}function Tt(R){u[R]!==!1&&(n.disable(R),u[R]=!1)}function Qt(R,Q){return R===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Q&&d[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),d[n.DRAW_FRAMEBUFFER]=Q,d[n.READ_FRAMEBUFFER]=Q,!0):d[R]===Q?!1:(n.bindFramebuffer(R,Q),d[R]=Q,!0)}function Gt(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),d[R]||null}function ie(R,Q){let ut=g,vt=!1;if(R){ut=p.get(Q),ut===void 0&&(ut=[],p.set(Q,ut));let At=R.textures;if(ut.length!==At.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let It=0,jt=At.length;It<jt;It++)ut[It]=n.COLOR_ATTACHMENT0+It;ut.length=At.length,vt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,vt=!0);vt&&n.drawBuffers(ut)}function xt(R){return y!==R?(n.useProgram(R),y=R,!0):!1}let H={[Xn]:n.FUNC_ADD,[Wu]:n.FUNC_SUBTRACT,[Xu]:n.FUNC_REVERSE_SUBTRACT};H[qu]=n.MIN,H[$u]=n.MAX;let at={[zs]:n.ZERO,[Nn]:n.ONE,[Yu]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[th]:n.SRC_ALPHA_SATURATE,[ju]:n.DST_COLOR,[Ju]:n.DST_ALPHA,[Zu]:n.ONE_MINUS_SRC_COLOR,[ks]:n.ONE_MINUS_SRC_ALPHA,[Qu]:n.ONE_MINUS_DST_COLOR,[Ku]:n.ONE_MINUS_DST_ALPHA,[eh]:n.CONSTANT_COLOR,[nh]:n.ONE_MINUS_CONSTANT_COLOR,[ih]:n.CONSTANT_ALPHA,[sh]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(R,Q,ut,vt,At,It,jt,ft,he,Wt){if(R===is){f===!0&&(Tt(n.BLEND),f=!1);return}if(f===!1&&(_t(n.BLEND),f=!0),R!==Fi){if(R!==x||Wt!==C){if((w!==Xn||E!==Xn)&&(n.blendEquation(n.FUNC_ADD),w=Xn,E=Xn),Wt)switch(R){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nc:n.blendFunc(n.ONE,n.ONE);break;case ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",R);break}else switch(R){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ic:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",R);break}A=null,S=null,M=null,m=null,b.set(0,0,0),N=0,x=R,C=Wt}return}At=At||Q,It=It||ut,jt=jt||vt,(Q!==w||At!==E)&&(n.blendEquationSeparate(H[Q],H[At]),w=Q,E=At),(ut!==A||vt!==S||It!==M||jt!==m)&&(n.blendFuncSeparate(at[ut],at[vt],at[It],at[jt]),A=ut,S=vt,M=It,m=jt),(ft.equals(b)===!1||he!==N)&&(n.blendColor(ft.r,ft.g,ft.b,he),b.copy(ft),N=he),x=R,C=!1}function pt(R,Q){R.side===We?Tt(n.CULL_FACE):_t(n.CULL_FACE);let ut=R.side===xn;Q&&(ut=!ut),ct(ut),R.blending===Bs&&R.transparent===!1?tt(is):tt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let vt=R.stencilWrite;o.setTest(vt),vt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Bt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(R){U!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),U=R)}function mt(R){R!==Vu?(_t(n.CULL_FACE),R!==Z&&(R===ec?n.cullFace(n.BACK):R===Gu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),Z=R}function it(R){R!==L&&(F&&n.lineWidth(R),L=R)}function Bt(R,Q,ut){R?(_t(n.POLYGON_OFFSET_FILL),(X!==Q||Y!==ut)&&(X=Q,Y=ut,a.getReversed()&&(Q=-Q,ut=-ut),n.polygonOffset(Q,ut))):Tt(n.POLYGON_OFFSET_FILL)}function $t(R){R?_t(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function Vt(R){R===void 0&&(R=n.TEXTURE0+z-1),O!==R&&(n.activeTexture(R),O=R)}function I(R,Q,ut){ut===void 0&&(O===null?ut=n.TEXTURE0+z-1:ut=O);let vt=dt[ut];vt===void 0&&(vt={type:void 0,texture:void 0},dt[ut]=vt),(vt.type!==R||vt.texture!==Q)&&(O!==ut&&(n.activeTexture(ut),O=ut),n.bindTexture(R,Q||Et[R]),vt.type=R,vt.texture=Q)}function de(){let R=dt[O];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Ht(){try{n.compressedTexImage2D(...arguments)}catch(R){ne("WebGLState:",R)}}function Rt(){try{n.compressedTexImage3D(...arguments)}catch(R){ne("WebGLState:",R)}}function rt(){try{n.texSubImage2D(...arguments)}catch(R){ne("WebGLState:",R)}}function be(){try{n.texSubImage3D(...arguments)}catch(R){ne("WebGLState:",R)}}function Ut(){try{n.compressedTexSubImage2D(...arguments)}catch(R){ne("WebGLState:",R)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(R){ne("WebGLState:",R)}}function T(){try{n.texStorage2D(...arguments)}catch(R){ne("WebGLState:",R)}}function v(){try{n.texStorage3D(...arguments)}catch(R){ne("WebGLState:",R)}}function G(){try{n.texImage2D(...arguments)}catch(R){ne("WebGLState:",R)}}function ht(){try{n.texImage3D(...arguments)}catch(R){ne("WebGLState:",R)}}function st(R){return h[R]!==void 0?h[R]:n.getParameter(R)}function bt(R,Q){h[R]!==Q&&(n.pixelStorei(R,Q),h[R]=Q)}function Ct(R){W.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),W.copy(R))}function et(R){ot.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),ot.copy(R))}function j(R,Q){let ut=c.get(Q);ut===void 0&&(ut=new WeakMap,c.set(Q,ut));let vt=ut.get(R);vt===void 0&&(vt=n.getUniformBlockIndex(Q,R.name),n.uniformBlockBinding(Q,vt,vt),ut.set(R,vt))}function Mt(R,Q,ut){let At=c.get(Q).get(R);l[At]!==ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,At,ut),l[At]=ut)}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},O=null,dt={},d={},l={},p=new WeakMap,g=[],y=null,f=!1,x=null,w=null,A=null,S=null,E=null,M=null,m=null,b=new ue(0,0,0),N=0,C=!1,U=null,Z=null,L=null,X=null,Y=null,W.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Tt,bindFramebuffer:Qt,getBoundFramebuffer:Gt,drawBuffers:ie,useProgram:xt,setBlending:tt,setMaterial:pt,setFlipSided:ct,setCullFace:mt,setLineWidth:it,setPolygonOffset:Bt,setScissorTest:$t,activeTexture:Vt,bindTexture:I,unbindTexture:de,compressedTexImage2D:Ht,compressedTexImage3D:Rt,texImage2D:G,texImage3D:ht,pixelStorei:bt,getParameter:st,updateUBOMapping:j,uniformBlockBinding:Mt,texStorage2D:T,texStorage3D:v,texSubImage2D:rt,texSubImage3D:be,compressedTexSubImage2D:Ut,compressedTexSubImage3D:zt,scissor:Ct,viewport:et,reset:kt}}function Rx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,u=new WeakMap,h=new Set,d,p=new WeakMap,g=new Set,y=new FinalizationRegistry(T=>g.delete(T)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,v){return f?new OffscreenCanvas(T,v):lr("canvas")}function w(T,v,G){let ht=1,st=zt(T);if((st.width>G||st.height>G)&&(ht=G/Math.max(st.width,st.height)),ht<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let bt=Math.floor(ht*st.width),Ct=Math.floor(ht*st.height);d===void 0&&(d=x(bt,Ct));let et=v?x(bt,Ct):d;return et.width=bt,et.height=Ct,et.getContext("2d").drawImage(T,0,0,bt,Ct),se("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+bt+"x"+Ct+")."),et}else return"data"in T&&se("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),T;return T}function A(T){return T.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function S(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,v,G,ht,st,bt=!1){if(T!==null){if(n[T]!==void 0)return n[T];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Ct;ht&&(Ct=t.get("EXT_texture_norm16"),Ct||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=v;if(v===n.RED&&(G===n.FLOAT&&(et=n.R32F),G===n.HALF_FLOAT&&(et=n.R16F),G===n.UNSIGNED_BYTE&&(et=n.R8),G===n.UNSIGNED_SHORT&&Ct&&(et=Ct.R16_EXT),G===n.SHORT&&Ct&&(et=Ct.R16_SNORM_EXT)),v===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.R8UI),G===n.UNSIGNED_SHORT&&(et=n.R16UI),G===n.UNSIGNED_INT&&(et=n.R32UI),G===n.BYTE&&(et=n.R8I),G===n.SHORT&&(et=n.R16I),G===n.INT&&(et=n.R32I)),v===n.RG&&(G===n.FLOAT&&(et=n.RG32F),G===n.HALF_FLOAT&&(et=n.RG16F),G===n.UNSIGNED_BYTE&&(et=n.RG8),G===n.UNSIGNED_SHORT&&Ct&&(et=Ct.RG16_EXT),G===n.SHORT&&Ct&&(et=Ct.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.RG8UI),G===n.UNSIGNED_SHORT&&(et=n.RG16UI),G===n.UNSIGNED_INT&&(et=n.RG32UI),G===n.BYTE&&(et=n.RG8I),G===n.SHORT&&(et=n.RG16I),G===n.INT&&(et=n.RG32I)),v===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.RGB8UI),G===n.UNSIGNED_SHORT&&(et=n.RGB16UI),G===n.UNSIGNED_INT&&(et=n.RGB32UI),G===n.BYTE&&(et=n.RGB8I),G===n.SHORT&&(et=n.RGB16I),G===n.INT&&(et=n.RGB32I)),v===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),G===n.UNSIGNED_INT&&(et=n.RGBA32UI),G===n.BYTE&&(et=n.RGBA8I),G===n.SHORT&&(et=n.RGBA16I),G===n.INT&&(et=n.RGBA32I)),v===n.RGB&&(G===n.UNSIGNED_SHORT&&Ct&&(et=Ct.RGB16_EXT),G===n.SHORT&&Ct&&(et=Ct.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),v===n.RGBA){let j=bt?ar:ye.getTransfer(st);G===n.FLOAT&&(et=n.RGBA32F),G===n.HALF_FLOAT&&(et=n.RGBA16F),G===n.UNSIGNED_BYTE&&(et=j===Ae?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&Ct&&(et=Ct.RGBA16_EXT),G===n.SHORT&&Ct&&(et=Ct.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function m(T,v){let G;return T?v===null||v===qn||v===rs?G=n.DEPTH24_STENCIL8:v===yn?G=n.DEPTH32F_STENCIL8:v===Vs&&(G=n.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===qn||v===rs?G=n.DEPTH_COMPONENT24:v===yn?G=n.DEPTH_COMPONENT32F:v===Vs&&(G=n.DEPTH_COMPONENT16),G}function b(T,v){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Be&&T.minFilter!==sn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function N(T){let v=new WeakRef(T);i.get(T).__ref=v,g.add(v),y.register(T,v,v)}function C(T){let v=i.get(T).__ref;v!==void 0&&(g.delete(v),y.unregister(v))}function U(T){L(T.target)}function Z(T){X(T.target)}function L(T){T.removeEventListener("dispose",U),C(T),z(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function X(T){T.removeEventListener("dispose",Z),C(T),J(T)}function Y(){for(let T of g){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?X(v):L(v))}g.clear(),h.clear()}function z(T){let v=i.get(T);if(v.__webglInit===void 0)return;let G=T.source,ht=p.get(G);if(ht){let st=ht[v.__cacheKey];st.usedTimes--,st.usedTimes===0&&F(T),Object.keys(ht).length===0&&p.delete(G)}i.remove(T)}function F(T){let v=i.get(T);n.deleteTexture(v.__webglTexture);let G=T.source,ht=p.get(G);delete ht[v.__cacheKey],a.memory.textures--}function J(T){let v=i.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=T.depthTexture;if(G&&G.renderTarget===T&&L(G),T.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(v.__webglFramebuffer[st]))for(let bt=0;bt<v.__webglFramebuffer[st].length;bt++)n.deleteFramebuffer(v.__webglFramebuffer[st][bt]);else n.deleteFramebuffer(v.__webglFramebuffer[st]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[st])}else{if(Array.isArray(v.__webglFramebuffer))for(let st=0;st<v.__webglFramebuffer.length;st++)n.deleteFramebuffer(v.__webglFramebuffer[st]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let st=0;st<v.__webglColorRenderbuffer.length;st++)v.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[st]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ht=T.textures;for(let st=0,bt=ht.length;st<bt;st++){let Ct=i.get(ht[st]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),a.memory.textures--),i.remove(ht[st])}i.remove(T)}let k=0;function O(){k=0}function dt(){return k}function V(T){k=T}function gt(){let T=k;return T>=s.maxTextures&&se("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function W(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function ot(T,v){let G=i.get(T);if(T.isVideoTexture&&be(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){let ht=T.image;if(ht===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(G,T,v);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+v)}function wt(T,v){let G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){tt(G,T,v);return}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+v)}function Et(T,v){let G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){tt(G,T,v);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+v)}function _t(T,v){let G=i.get(T);if(T.version>0&&G.__version!==T.version){pt(G,T,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+v)}let Tt={[Na]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[Ua]:n.MIRRORED_REPEAT},Qt={[Be]:n.NEAREST,[ho]:n.NEAREST_MIPMAP_NEAREST,[mc]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[oh]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},Gt={[hh]:n.NEVER,[Ac]:n.ALWAYS,[dh]:n.LESS,[wc]:n.LEQUAL,[fh]:n.EQUAL,[Tc]:n.GEQUAL,[ph]:n.GREATER,[mh]:n.NOTEQUAL};function ie(T,v){let G=v.magFilter,ht=v.minFilter;if(v.type===yn&&v.format!==ei&&v.format!==oi&&t.has("OES_texture_float_linear")===!1&&((G!==Be||ht!==Be&&ht!==ho)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Be,ht=ht!==Be&&ht!==sn&&v.mipmaps.length>0?ho:Be),n.texParameteri(T,n.TEXTURE_WRAP_S,Tt[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Tt[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Tt[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Qt[G]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Qt[ht]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Be||v.minFilter!==mc&&v.minFilter!==ss||v.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function xt(T,v){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",U),N(v));let ht=v.source,st=p.get(ht);st===void 0&&(st={},p.set(ht,st));let bt=W(v);if(bt!==T.__cacheKey){st[bt]===void 0&&(st[bt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[bt].usedTimes++;let Ct=st[T.__cacheKey];Ct!==void 0&&(st[T.__cacheKey].usedTimes--,Ct.usedTimes===0&&F(v)),T.__cacheKey=bt,T.__webglTexture=st[bt].texture}return G}function H(T,v,G){return Math.floor(Math.floor(T/G)/v)}function at(T,v,G,ht){let bt=T.updateRanges;if(bt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,G,ht,v.data);else{bt.sort((kt,R)=>kt.start-R.start);let Ct=0;for(let kt=1;kt<bt.length;kt++){let R=bt[Ct],Q=bt[kt],ut=R.start+R.count,vt=H(Q.start,v.width,4),At=H(R.start,v.width,4);Q.start<=ut+1&&vt===At&&H(Q.start+Q.count-1,v.width,4)===vt?R.count=Math.max(R.count,Q.start+Q.count-R.start):(++Ct,bt[Ct]=Q)}bt.length=Ct+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),Mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let kt=0,R=bt.length;kt<R;kt++){let Q=bt[kt],ut=Math.floor(Q.start/4),vt=Math.ceil(Q.count/4),At=ut%v.width,It=Math.floor(ut/v.width),jt=vt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,At),e.pixelStorei(n.UNPACK_SKIP_ROWS,It),e.texSubImage2D(n.TEXTURE_2D,0,At,It,jt,ft,G,ht,v.data)}T.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function tt(T,v,G){let ht=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ht=n.TEXTURE_3D);let st=xt(T,v),bt=v.source;e.bindTexture(ht,T.__webglTexture,n.TEXTURE0+G);let Ct=i.get(bt);if(bt.version!==Ct.__version||st===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ft=ye.getPrimaries(ye.workingColorSpace),he=v.colorSpace===rn?null:ye.getPrimaries(v.colorSpace),Wt=v.colorSpace===rn||ft===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let j=w(v.image,!1,s.maxTextureSize);j=Ut(v,j);let Mt=r.convert(v.format,v.colorSpace),kt=r.convert(v.type),R=M(v.internalFormat,Mt,kt,v.normalized,v.colorSpace,v.isVideoTexture);ie(ht,v);let Q,ut=v.mipmaps,vt=v.isVideoTexture!==!0,At=Ct.__version===void 0||st===!0,It=bt.dataReady,jt=b(v,j);if(v.isDepthTexture)R=m(v.format===oi,v.type),At&&(vt?e.texStorage2D(n.TEXTURE_2D,1,R,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,R,j.width,j.height,0,Mt,kt,null));else if(v.isDataTexture)if(ut.length>0){vt&&At&&e.texStorage2D(n.TEXTURE_2D,jt,R,ut[0].width,ut[0].height);for(let ft=0,he=ut.length;ft<he;ft++)Q=ut[ft],vt?It&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,Mt,kt,Q.data):e.texImage2D(n.TEXTURE_2D,ft,R,Q.width,Q.height,0,Mt,kt,Q.data);v.generateMipmaps=!1}else vt?(At&&e.texStorage2D(n.TEXTURE_2D,jt,R,j.width,j.height),It&&at(v,j,Mt,kt)):e.texImage2D(n.TEXTURE_2D,0,R,j.width,j.height,0,Mt,kt,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){vt&&At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,R,ut[0].width,ut[0].height,j.depth);for(let ft=0,he=ut.length;ft<he;ft++)if(Q=ut[ft],v.format!==Yn)if(Mt!==null)if(vt){if(It)if(v.layerUpdates.size>0){let Wt=Nc(Q.width,Q.height,v.format,v.type);for(let Lt of v.layerUpdates){let le=Q.data.subarray(Lt*Wt/Q.data.BYTES_PER_ELEMENT,(Lt+1)*Wt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Lt,Q.width,Q.height,1,Mt,le)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,j.depth,Mt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,R,Q.width,Q.height,j.depth,0,Q.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?It&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,j.depth,Mt,kt,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,R,Q.width,Q.height,j.depth,0,Mt,kt,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{vt&&At&&e.texStorage2D(n.TEXTURE_2D,jt,R,ut[0].width,ut[0].height);for(let ft=0,he=ut.length;ft<he;ft++)Q=ut[ft],v.format!==Yn?Mt!==null?vt?It&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,Mt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,R,Q.width,Q.height,0,Q.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?It&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,Mt,kt,Q.data):e.texImage2D(n.TEXTURE_2D,ft,R,Q.width,Q.height,0,Mt,kt,Q.data)}else if(v.isDataArrayTexture)if(vt){if(At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,R,j.width,j.height,j.depth),It)if(v.layerUpdates.size>0){let ft=Nc(j.width,j.height,v.format,v.type);for(let he of v.layerUpdates){let Wt=j.data.subarray(he*ft/j.data.BYTES_PER_ELEMENT,(he+1)*ft/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,j.width,j.height,1,Mt,kt,Wt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Mt,kt,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,R,j.width,j.height,j.depth,0,Mt,kt,j.data);else if(v.isData3DTexture)vt?(At&&e.texStorage3D(n.TEXTURE_3D,jt,R,j.width,j.height,j.depth),It&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Mt,kt,j.data)):e.texImage3D(n.TEXTURE_3D,0,R,j.width,j.height,j.depth,0,Mt,kt,j.data);else if(v.isFramebufferTexture){if(At)if(vt)e.texStorage2D(n.TEXTURE_2D,jt,R,j.width,j.height);else{let ft=j.width,he=j.height;for(let Wt=0;Wt<jt;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,R,ft,he,0,Mt,kt,null),ft>>=1,he>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ft){ft.appendChild(j),h.add(v),ft.onpaint=le=>{let Ie=le.changedElements;for(let _n of h)Ie.includes(_n.image)&&(_n.needsUpdate=!0)},ft.requestPaint();return}let he;try{he=ft.getElementImageDefaultSize(j)}catch(le){if(le.name!=="InvalidStateError")throw le;ft.requestPaint();return}let Wt=Math.ceil(he.width),Lt=Math.ceil(he.height);if(Wt===0||Lt===0)return;(At||T.__width!==Wt||T.__height!==Lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Wt,Lt,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Wt,T.__height=Lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Wt,height:Lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(vt&&At){let ft=zt(ut[0]);e.texStorage2D(n.TEXTURE_2D,jt,R,ft.width,ft.height)}for(let ft=0,he=ut.length;ft<he;ft++)Q=ut[ft],vt?It&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Mt,kt,Q):e.texImage2D(n.TEXTURE_2D,ft,R,Mt,kt,Q);v.generateMipmaps=!1}else if(vt){if(At){let ft=zt(j);e.texStorage2D(n.TEXTURE_2D,jt,R,ft.width,ft.height)}It&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,kt,j)}else e.texImage2D(n.TEXTURE_2D,0,R,Mt,kt,j);A(v)&&v.mipmapsAutoUpdate===!0&&S(ht),Ct.__version=bt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function pt(T,v,G){if(v.image.length!==6)return;let ht=xt(T,v),st=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+G);let bt=i.get(st);if(st.version!==bt.__version||ht===!0){e.activeTexture(n.TEXTURE0+G);let Ct=ye.getPrimaries(ye.workingColorSpace),et=v.colorSpace===rn?null:ye.getPrimaries(v.colorSpace),j=v.colorSpace===rn||Ct===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let Mt=v.isCompressedTexture||v.image[0].isCompressedTexture,kt=v.image[0]&&v.image[0].isDataTexture,R=[];for(let Lt=0;Lt<6;Lt++)!Mt&&!kt?R[Lt]=w(v.image[Lt],!0,s.maxCubemapSize):R[Lt]=kt?v.image[Lt].image:v.image[Lt],R[Lt]=Ut(v,R[Lt]);let Q=R[0],ut=r.convert(v.format,v.colorSpace),vt=r.convert(v.type),At=M(v.internalFormat,ut,vt,v.normalized,v.colorSpace),It=v.isVideoTexture!==!0,jt=bt.__version===void 0||ht===!0,ft=st.dataReady,he=b(v,Q);ie(n.TEXTURE_CUBE_MAP,v);let Wt;if(v.isDepthTexture){if(At=m(v.format===oi,v.type),jt)if(It)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,At,Q.width,Q.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,At,Q.width,Q.height,0,ut,vt,null)}else if(Mt){It&&jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,he,At,Q.width,Q.height);for(let Lt=0;Lt<6;Lt++){Wt=R[Lt].mipmaps;for(let le=0;le<Wt.length;le++){let Ie=Wt[le];v.format!==Yn?ut!==null?It?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,le,0,0,Ie.width,Ie.height,ut,Ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,le,At,Ie.width,Ie.height,0,Ie.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,le,0,0,Ie.width,Ie.height,ut,vt,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,le,At,Ie.width,Ie.height,0,ut,vt,Ie.data)}}}else{if(Wt=v.mipmaps,It&&jt){Wt.length>0&&he++;let Lt=zt(R[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,he,At,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(kt){It?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,R[Lt].width,R[Lt].height,ut,vt,R[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,At,R[Lt].width,R[Lt].height,0,ut,vt,R[Lt].data);for(let le=0;le<Wt.length;le++){let _n=Wt[le].image[Lt].image;It?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,le+1,0,0,_n.width,_n.height,ut,vt,_n.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,le+1,At,_n.width,_n.height,0,ut,vt,_n.data)}}else{It?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,ut,vt,R[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,At,ut,vt,R[Lt]);for(let le=0;le<Wt.length;le++){let Ie=Wt[le];It?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,le+1,0,0,ut,vt,Ie.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,le+1,At,ut,vt,Ie.image[Lt])}}}A(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),bt.__version=st.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ct(T,v,G,ht,st,bt){let Ct=r.convert(G.format,G.colorSpace),et=r.convert(G.type),j=M(G.internalFormat,Ct,et,G.normalized,G.colorSpace),Mt=i.get(v),kt=i.get(G);if(kt.__renderTarget=v,!Mt.__hasExternalTextures){let R=Math.max(1,v.width>>bt),Q=Math.max(1,v.height>>bt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,bt,j,R,Q,v.depth,0,Ct,et,null):e.texImage2D(st,bt,j,R,Q,0,Ct,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),rt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,st,kt.__webglTexture,0,Rt(v)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,st,kt.__webglTexture,bt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(T,v,G){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){let ht=v.depthTexture,st=ht&&ht.isDepthTexture?ht.type:null,bt=m(v.stencilBuffer,st),Ct=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;rt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(v),bt,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(v),bt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,bt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,T)}else{let ht=v.textures;for(let st=0;st<ht.length;st++){let bt=ht[st],Ct=r.convert(bt.format,bt.colorSpace),et=r.convert(bt.type),j=M(bt.internalFormat,Ct,et,bt.normalized,bt.colorSpace);rt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(v),j,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(v),j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(T,v,G){let ht=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(v.depthTexture);st.__renderTarget=v;let bt=ht?v.depthTexture.image[0]:v.depthTexture.image;(!st.__webglTexture||bt.width!==v.width||bt.height!==v.height)&&(bt.width=v.width,bt.height=v.height,v.depthTexture.needsUpdate=!0),ht?_t(v.depthTexture,0):ot(v.depthTexture,0);let Ct=st.__webglTexture,et=Rt(v),j=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,Mt=v.depthTexture.format===oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===ei)rt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,j,Ct,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,j,Ct,0);else if(v.depthTexture.format===oi)rt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,j,Ct,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,j,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(T){let v=i.get(T),G=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ht=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ht){let st=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ht.removeEventListener("dispose",st)};ht.addEventListener("dispose",st),v.__depthDisposeCallback=st}v.__boundDepthTexture=ht}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let ht=0;ht<6;ht++)it(v.__webglFramebuffer[ht],T,ht);else T.texture.mipmaps.length>0?it(v.__webglFramebuffer[0],T,0):it(v.__webglFramebuffer,T,0);else if(G){v.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ht]),v.__webglDepthbuffer[ht]===void 0)v.__webglDepthbuffer[ht]=n.createRenderbuffer(),mt(v.__webglDepthbuffer[ht],T,!1);else{let st=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=v.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,bt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),mt(v.__webglDepthbuffer,T,!1);else{let st=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,bt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(T,v,G){let ht=i.get(T);v!==void 0&&ct(ht.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Bt(T)}function Vt(T){let v=T.texture,G=i.get(T),ht=i.get(v);T.addEventListener("dispose",Z),N(T);let st=T.textures,bt=T.isWebGLCubeRenderTarget===!0,Ct=st.length>1;if(Ct||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=v.version,a.memory.textures++),bt){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(v.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let j=0;j<v.mipmaps.length;j++)G.__webglFramebuffer[et][j]=n.createFramebuffer()}else G.__webglFramebuffer[et]=n.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<v.mipmaps.length;et++)G.__webglFramebuffer[et]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let et=0,j=st.length;et<j;et++){let Mt=i.get(st[et]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&rt(T)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let j=st[et];G.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let Mt=r.convert(j.format,j.colorSpace),kt=r.convert(j.type),R=M(j.internalFormat,Mt,kt,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),Q=Rt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,R,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,G.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(G.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(bt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),ie(n.TEXTURE_CUBE_MAP,v);for(let et=0;et<6;et++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)ct(G.__webglFramebuffer[et][j],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,j);else ct(G.__webglFramebuffer[et],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);A(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let et=0,j=st.length;et<j;et++){let Mt=st[et],kt=i.get(Mt),R=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(R,kt.__webglTexture),ie(R,Mt),ct(G.__webglFramebuffer,T,Mt,n.COLOR_ATTACHMENT0+et,R,0),A(Mt)&&S(R)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(et=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,ht.__webglTexture),ie(et,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)ct(G.__webglFramebuffer[j],T,v,n.COLOR_ATTACHMENT0,et,j);else ct(G.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,et,0);A(v)?S(et):v.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Bt(T)}function I(T){let v=T.textures;for(let G=0,ht=v.length;G<ht;G++){let st=v[G];if(A(st)&&st.mipmapsAutoUpdate===!0){let bt=E(T),Ct=i.get(st).__webglTexture;e.bindTexture(bt,Ct),S(bt),e.unbindTexture()}}}let de=[];function Ht(T){if(T.samples>0){if(rt(T)===!1){let v=T.textures,G=T.width,ht=T.height,st=n.COLOR_BUFFER_BIT,bt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(T),et=v.length>1;if(et)for(let Mt=0;Mt<v.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Mt=0;Mt<v.length;Mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);let kt=i.get(v[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,G,ht,0,0,G,ht,st,n.NEAREST),l===!0&&(de.length=0,de.push(n.COLOR_ATTACHMENT0+Mt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&de.push(bt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let Mt=0;Mt<v.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);let kt=i.get(v[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Rt(T){return Math.min(s.maxSamples,T.samples)}function rt(T){let v=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function be(T){let v=a.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function Ut(T,v){let G=T.colorSpace,ht=T.format,st=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==Hn&&G!==rn&&(ye.getTransfer(G)===Ae?(ht!==Yn||st!==Pn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",G)),v}function zt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=O,this.getTextureUnits=dt,this.setTextureUnits=V,this.setTexture2D=ot,this.setTexture2DArray=wt,this.setTexture3D=Et,this.setTextureCube=_t,this.rebindTextures=$t,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=rt,this.dispose=Y}function Px(n,t){function e(i,s=rn){let r,a=ye.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===po)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_c)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gc)return n.BYTE;if(i===xc)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===fo)return n.INT;if(i===qn)return n.UNSIGNED_INT;if(i===yn)return n.FLOAT;if(i===$n)return n.HALF_FLOAT;if(i===yc)return n.ALPHA;if(i===bc)return n.RGB;if(i===Yn)return n.RGBA;if(i===ei)return n.DEPTH_COMPONENT;if(i===oi)return n.DEPTH_STENCIL;if(i===Mc)return n.RED;if(i===go)return n.RED_INTEGER;if(i===Bi)return n.RG;if(i===xo)return n.RG_INTEGER;if(i===vo)return n.RGBA_INTEGER;if(i===Pr||i===Ir||i===Lr||i===Dr)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_o||i===yo||i===bo||i===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===So||i===wo||i===To||i===Ao||i===Eo||i===Nr||i===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===So||i===wo)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===To)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ao)return r.COMPRESSED_R11_EAC;if(i===Eo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Nr)return r.COMPRESSED_RG11_EAC;if(i===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ro||i===Po||i===Io||i===Lo||i===Do||i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===zo||i===ko||i===Vo||i===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ro)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Po)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Io)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Do)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===No)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ko)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Go)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ho||i===Wo||i===Xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ho)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qo||i===$o||i===Ur||i===Yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lx=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Dn({vertexShader:Ix,fragmentShader:Lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends ni{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",f=new Zc,x={},w=e.getContextAttributes(),A=null,S=null,E=[],M=[],m=new yt,b=null,N=null,C=new mn;C.viewport=new Me;let U=new mn;U.viewport=new Me;let Z=[C,U],L=new co,X=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ot=E[W];return ot===void 0&&(ot=new Rs,E[W]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(W){let ot=E[W];return ot===void 0&&(ot=new Rs,E[W]=ot),ot.getGripSpace()},this.getHand=function(W){let ot=E[W];return ot===void 0&&(ot=new Rs,E[W]=ot),ot.getHandSpace()};function z(W){let ot=M.indexOf(W.inputSource);if(ot===-1)return;let wt=E[ot];wt!==void 0&&(wt.update(W.inputSource,W.frame,c||a),wt.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",J);for(let W=0;W<E.length;W++){let ot=M[W];ot!==null&&(M[W]=null,E[W].disconnect(ot))}X=null,Y=null,f.reset();for(let W in x)delete x[W];if(t.setRenderTarget(A),p=null,d=null,h=null,s=null,S=null,gt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),N!==null){let W=N.camera;W.fov=N.fov,W.zoom=N.zoom,W.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",J),w.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Et=null,_t=null;w.depth&&(_t=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=w.stencil?oi:ei,Et=w.stencil?rs:qn);let Tt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new En(d.textureWidth,d.textureHeight,{format:Yn,type:Pn,depthTexture:new _i(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new En(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function J(W){for(let ot=0;ot<W.removed.length;ot++){let wt=W.removed[ot],Et=M.indexOf(wt);Et>=0&&(M[Et]=null,E[Et].disconnect(wt))}for(let ot=0;ot<W.added.length;ot++){let wt=W.added[ot],Et=M.indexOf(wt);if(Et===-1){for(let Tt=0;Tt<E.length;Tt++)if(Tt>=M.length){M.push(wt),Et=Tt;break}else if(M[Tt]===null){M[Tt]=wt,Et=Tt;break}if(Et===-1)break}let _t=E[Et];_t&&_t.connect(wt)}}function k(W,ot){ot===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ot.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ot=W.near,wt=W.far;f.texture!==null&&(f.depthNear>0&&(ot=f.depthNear),f.depthFar>0&&(wt=f.depthFar)),L.near=U.near=C.near=ot,L.far=U.far=C.far=wt,(X!==L.near||Y!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),X=L.near,Y=L.far),L.layers.mask=W.layers.mask|6,C.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let Et=W.parent,_t=L.cameras;k(L,Et);for(let Tt=0;Tt<_t.length;Tt++)k(_t[Tt],Et);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&W.isPerspectiveCamera&&(N={camera:W,fov:W.fov,zoom:W.zoom}),O(W,L,Et)};function O(W,ot,wt){wt===null?W.matrix.copy(ot.matrixWorld):(W.matrix.copy(wt.matrixWorld),W.matrix.invert(),W.matrix.multiply(ot.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ot.projectionMatrix),W.projectionMatrixInverse.copy(ot.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Oa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(W){return x[W]};let dt=null;function V(W,ot){if(u=ot.getViewerPose(c||a),g=ot,u!==null){let wt=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Et=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let Gt=0;Gt<wt.length;Gt++){let ie=wt[Gt],xt=null;if(p!==null)xt=p.getViewport(ie);else{let at=h.getViewSubImage(d,ie);xt=at.viewport,Gt===0&&(t.setRenderTargetTextures(S,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(S))}let H=Z[Gt];H===void 0&&(H=new mn,H.layers.enable(Gt),H.viewport=new Me,Z[Gt]=H),H.matrix.fromArray(ie.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(ie.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(xt.x,xt.y,xt.width,xt.height),Gt===0&&(L.matrix.copy(H.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(H)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let Gt=h.getDepthInformation(wt[0]);Gt&&Gt.isValid&&Gt.texture&&f.init(Gt,s.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),h=i.getBinding();for(let Gt=0;Gt<wt.length;Gt++){let ie=wt[Gt].camera;if(ie){let xt=x[ie];xt||(xt=new mr,x[ie]=xt);let H=h.getCameraImage(ie);xt.sourceTexture=H}}}}for(let wt=0;wt<E.length;wt++){let Et=M[wt],_t=E[wt];Et!==null&&_t!==void 0&&_t.update(Et,ot,c||a)}dt&&dt(W,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}let gt=new Jh;gt.setAnimationLoop(V),this.setAnimationLoop=function(W){dt=W},this.dispose=function(){}}},Dx=new Ce,ad=new ae;ad.set(-1,0,0,0,1,0,0,0,1);function Nx(n,t){function e(f,x){f.matrixAutoUpdate===!0&&f.updateMatrix(),x.value.copy(f.matrix)}function i(f,x){x.color.getRGB(f.fogColor.value,Ic(n)),x.isFog?(f.fogNear.value=x.near,f.fogFar.value=x.far):x.isFogExp2&&(f.fogDensity.value=x.density)}function s(f,x,w,A,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(f,x):x.isMeshLambertMaterial?(r(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(f,x),h(f,x)):x.isMeshPhongMaterial?(r(f,x),u(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(f,x),d(f,x),x.isMeshPhysicalMaterial&&p(f,x,S)):x.isMeshMatcapMaterial?(r(f,x),g(f,x)):x.isMeshDepthMaterial?r(f,x):x.isMeshDistanceMaterial?(r(f,x),y(f,x)):x.isMeshNormalMaterial?r(f,x):x.isLineBasicMaterial?(a(f,x),x.isLineDashedMaterial&&o(f,x)):x.isPointsMaterial?l(f,x,w,A):x.isSpriteMaterial?c(f,x):x.isShadowMaterial?(f.color.value.copy(x.color),f.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(f,x){f.opacity.value=x.opacity,x.color&&f.diffuse.value.copy(x.color),x.emissive&&f.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.bumpMap&&(f.bumpMap.value=x.bumpMap,e(x.bumpMap,f.bumpMapTransform),f.bumpScale.value=x.bumpScale,x.side===xn&&(f.bumpScale.value*=-1)),x.normalMap&&(f.normalMap.value=x.normalMap,e(x.normalMap,f.normalMapTransform),f.normalScale.value.copy(x.normalScale),x.side===xn&&f.normalScale.value.negate()),x.displacementMap&&(f.displacementMap.value=x.displacementMap,e(x.displacementMap,f.displacementMapTransform),f.displacementScale.value=x.displacementScale,f.displacementBias.value=x.displacementBias),x.emissiveMap&&(f.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,f.emissiveMapTransform)),x.specularMap&&(f.specularMap.value=x.specularMap,e(x.specularMap,f.specularMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest);let w=t.get(x),A=w.envMap,S=w.envMapRotation;A&&(f.envMap.value=A,f.envMapRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(ad),f.reflectivity.value=x.reflectivity,f.ior.value=x.ior,f.refractionRatio.value=x.refractionRatio),x.lightMap&&(f.lightMap.value=x.lightMap,f.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,f.lightMapTransform)),x.aoMap&&(f.aoMap.value=x.aoMap,f.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,f.aoMapTransform))}function a(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform))}function o(f,x){f.dashSize.value=x.dashSize,f.totalSize.value=x.dashSize+x.gapSize,f.scale.value=x.scale}function l(f,x,w,A){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.size.value=x.size*w,f.scale.value=A*.5,x.map&&(f.map.value=x.map,e(x.map,f.uvTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function c(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.rotation.value=x.rotation,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function u(f,x){f.specular.value.copy(x.specular),f.shininess.value=Math.max(x.shininess,1e-4)}function h(f,x){x.gradientMap&&(f.gradientMap.value=x.gradientMap)}function d(f,x){f.metalness.value=x.metalness,x.metalnessMap&&(f.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,f.metalnessMapTransform)),f.roughness.value=x.roughness,x.roughnessMap&&(f.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,f.roughnessMapTransform)),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)}function p(f,x,w){f.ior.value=x.ior,x.diffuseRoughness>0&&(f.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),x.sheen>0&&(f.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),f.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(f.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,f.sheenColorMapTransform)),x.sheenRoughnessMap&&(f.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,f.sheenRoughnessMapTransform))),x.clearcoat>0&&(f.clearcoat.value=x.clearcoat,f.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(f.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,f.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(f.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===xn&&f.clearcoatNormalScale.value.negate())),x.dispersion>0&&(f.dispersion.value=x.dispersion),x.retroreflectivity>0&&(f.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(f.iridescence.value=x.iridescence,f.iridescenceIOR.value=x.iridescenceIOR,f.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(f.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,f.iridescenceMapTransform)),x.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),x.transmission>0&&(f.transmission.value=x.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(f.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,f.transmissionMapTransform)),f.thickness.value=x.thickness,x.thicknessMap&&(f.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=x.attenuationDistance,f.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(f.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(f.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=x.specularIntensity,f.specularColor.value.copy(x.specularColor),x.specularColorMap&&(f.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,f.specularColorMapTransform)),x.specularIntensityMap&&(f.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,x){x.matcap&&(f.matcap.value=x.matcap)}function y(f,x){let w=t.get(x).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ux(n,t,e,i){let s={},r={};function a(w,A){let S=A.program;i.uniformBlockBinding(w,S,s[w.id])}function o(w,A){let S=s[w.id];S===void 0&&(g(w),S=l(w),s[w.id]=S,w.addEventListener("dispose",f));let E=A.program;i.updateUBOMapping(w,E);let M=t.render.frame;r[w.id]!==M&&(c(w),r[w.id]=M)}function l(w){let A=n.createBuffer(),S=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(w){let A=s[w.id],S=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let M=0,m=S.length;M<m;M++){let b=S[M];if(Array.isArray(b))for(let N=0,C=b.length;N<C;N++)u(b[N],M,N,E);else u(b,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(w,A,S,E){if(d(w,A,S,E)===!0){let M=w.__offset,m=w.value;if(Array.isArray(m)){let b=0;for(let N=0;N<m.length;N++){let C=m[N],U=y(C,!0);h(C,w.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,w.__data)}}function h(w,A,S){typeof w=="number"||typeof w=="boolean"?A[S]=w:w.isMatrix3?(A[S]=w.elements[0],A[S+1]=w.elements[1],A[S+2]=w.elements[2],A[S+3]=0,A[S+4]=w.elements[3],A[S+5]=w.elements[4],A[S+6]=w.elements[5],A[S+7]=0,A[S+8]=w.elements[6],A[S+9]=w.elements[7],A[S+10]=w.elements[8],A[S+11]=0):ArrayBuffer.isView(w)?A.set(w.subarray(0,A.length-S),S):w.toArray(A,S)}function d(w,A,S,E){let M=w.value,m=A+"_"+S;if(Array.isArray(M)){E[m]===void 0&&(E[m]=[]);let b=E[m],N=!1;for(let C=0;C<M.length;C++)p(M[C],b,C)===!0&&(N=!0);return N}return p(M,E,m)}function p(w,A,S){if(A[S]===void 0)return typeof w=="number"||typeof w=="boolean"?A[S]=w:ArrayBuffer.isView(w)?A[S]=w.slice():A[S]=w.clone(),!0;{let E=A[S];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return A[S]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function g(w){let A=w.uniforms,S=0,E=16;for(let m=0,b=A.length;m<b;m++){let N=Array.isArray(A[m])?A[m]:[A[m]];for(let C=0,U=N.length;C<U;C++){let Z=N[C],L=Array.isArray(Z.value)?Z.value:[Z.value],X=Array.isArray(A[m])||Array.isArray(Z.value),Y=S;for(let F=0,J=L.length;F<J;F++){let k=L[F],O=y(k,X),dt=S%E,V=dt%O.boundary,gt=dt+V;S+=V,gt!==0&&E-gt<O.storage&&(S+=E-gt),F===0&&(Y=S),S+=O.storage}let z=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new z((S-Y)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=Y}}let M=S%E;return M>0&&(S+=E-M),w.__size=S,w.__cache={},this}function y(w,A){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=16,S.storage=48):w.isMatrix4?(S.boundary=16,S.storage=64):w.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(S.boundary=16,S.storage=w.byteLength):se("WebGLRenderer: Unsupported uniform value type.",w),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(w){let A=w.target;A.removeEventListener("dispose",f),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:x}}var Fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function Ox(){return li===null&&(li=new Ga(Fx,16,16,Bi,$n),li.name="DFG_LUT",li.minFilter=sn,li.magFilter=sn,li.wrapS=Qn,li.wrapT=Qn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var el=class{constructor(t={}){let{canvas:e=xh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Pn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=p,f=new Set([vo,xo,go]),x=new Set([Pn,qn,Vs,rs,po,mo]),w=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,m=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,Z=null,L=null,X=null,Y=null;this._outputColorSpace=An;let z=0,F=0,J=null,k=-1,O=null,dt=new Me,V=new Me,gt=null,W=new ue(0),ot=0,wt=e.width,Et=e.height,_t=1,Tt=null,Qt=null,Gt=new Me(0,0,wt,Et),ie=new Me(0,0,wt,Et),xt=!1,H=new ji,at=new Ha,tt=!1,pt=!1,ct=new Ce,mt=new B,it=new Me,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Vt(){return J===null?_t:1}let I=i;function de(_,D){return e.getContext(_,D)}let Ht,Rt,rt,be,Ut,zt,T,v,G,ht,st,bt,Ct,et,j,Mt,kt,R,Q,ut,vt,At,It;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),I===null){let D="webgl2";if(I=de(D,_),I===null)throw de(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(_){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ne("WebGLRenderer: "+_.message),_}function jt(){Ht=new Y0(I),Ht.init(),vt=new Px(I,Ht),Rt=new O0(I,Ht,t,vt),rt=new Cx(I,Ht),Rt.reversedDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),L=I.createFramebuffer(),X=I.createFramebuffer(),Y=I.createFramebuffer(),be=new K0(I),Ut=new px,zt=new Rx(I,Ht,rt,Ut,Rt,vt,be),T=new $0(C),v=new Jf(I),At=new U0(I,v),G=new Z0(I,v,be,At),ht=new Q0(I,G,v,At,be),R=new j0(I,Rt,zt),j=new B0(Ut),st=new fx(C,T,Ht,Rt,At,j),bt=new Nx(C,Ut),Ct=new gx,et=new Mx(Ht),kt=new N0(C,T,rt,ht,g,l),Mt=new Ex(C,ht,Rt),It=new Ux(I,be,Rt,rt),Q=new F0(I,Ht,be),ut=new J0(I,Ht,be),be.programs=st.programs,C.capabilities=Rt,C.extensions=Ht,C.properties=Ut,C.renderLists=Ct,C.shadowMap=Mt,C.state=rt,C.info=be}y!==Pn&&(N=new eg(y,e.width,e.height,o,s,r));let ft=new Jc(C,I);this.xr=ft,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let _=Ht.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ht.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(_){_===void 0||_===_t||(_t=_,this.setSize(wt,Et,!1))},this.getSize=function(_){return _.set(wt,Et)},this.setSize=function(_,D,K=!0){if(ft.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=_,Et=D,e.width=Math.floor(_*_t),e.height=Math.floor(D*_t),K===!0&&(e.style.width=_+"px",e.style.height=D+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(wt*_t,Et*_t).floor()},this.setDrawingBufferSize=function(_,D,K){wt=_,Et=D,_t=K,e.width=Math.floor(_*K),e.height=Math.floor(D*K),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(y===Pn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(dt)},this.getViewport=function(_){return _.copy(Gt)},this.setViewport=function(_,D,K,q){_.isVector4?Gt.set(_.x,_.y,_.z,_.w):Gt.set(_,D,K,q),rt.viewport(dt.copy(Gt).multiplyScalar(Vt()).round())},this.getScissor=function(_){return _.copy(ie)},this.setScissor=function(_,D,K,q){_.isVector4?ie.set(_.x,_.y,_.z,_.w):ie.set(_,D,K,q),rt.scissor(V.copy(ie).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(_){rt.setScissorTest(xt=_)},this.setOpaqueSort=function(_){Tt=_},this.setTransparentSort=function(_){Qt=_},this.getClearColor=function(_){return _.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,K=!0){let q=0;if(_){let $=!1;if(J!==null){let St=J.texture.format;$=f.has(St)}if($){let St=J.texture.type,Xt=x.has(St),Pt=kt.getClearColor(),Ft=kt.getClearAlpha(),Kt=Pt.r,re=Pt.g,_e=Pt.b;Xt?(w[0]=Kt,w[1]=re,w[2]=_e,w[3]=Ft,I.clearBufferuiv(I.COLOR,0,w)):(A[0]=Kt,A[1]=re,A[2]=_e,A[3]=Ft,I.clearBufferiv(I.COLOR,0,A))}else q|=I.COLOR_BUFFER_BIT}D&&(q|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),Z=_},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),N!==null&&N.dispose(),kt.dispose(),Ct.dispose(),et.dispose(),zt.dispose(),Ut.dispose(),T.dispose(),ht.dispose(),G.dispose(),At.dispose(),It.dispose(),st.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",$r),ft.removeEventListener("sessionend",Ks),Fn.stop()};function he(_){_.preventDefault(),Cc("WebGLRenderer: Context Lost."),U=!0}function Wt(){Cc("WebGLRenderer: Context Restored."),U=!1;let _=be.autoReset,D=Mt.enabled,K=Mt.autoUpdate,q=Mt.needsUpdate,$=Mt.type;jt(),be.autoReset=_,Mt.enabled=D,Mt.autoUpdate=K,Mt.needsUpdate=q,Mt.type=$}function Lt(_){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function le(_){let D=_.target;D.removeEventListener("dispose",le),Ie(D)}function Ie(_){_n(_),Ut.remove(_)}function _n(_){let D=Ut.get(_).programs;D!==void 0&&(D.forEach(function(K){st.releaseProgram(K)}),(_.isShaderMaterial||_.isNodeMaterial)&&st.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,K,q,$,St){D===null&&(D=Bt);let Xt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Pt=oe(_,D,K,q,$);rt.setMaterial(q,Xt);let Ft=K.index,Kt=1;if(q.wireframe===!0){if(Ft=G.getWireframeAttribute(K),Ft===void 0)return;Kt=2}let re=K.drawRange,_e=K.attributes.position,Yt=re.start*Kt,me=(re.start+re.count)*Kt;St!==null&&(Yt=Math.max(Yt,St.start*Kt),me=Math.min(me,(St.start+St.count)*Kt)),Ft!==null?(Yt=Math.max(Yt,0),me=Math.min(me,Ft.count)):_e!=null&&(Yt=Math.max(Yt,0),me=Math.min(me,_e.count));let ke=me-Yt;if(ke<0||ke===1/0)return;At.setup($,q,Pt,K,Ft);let Le,Re=Q;if(Ft!==null&&(Le=v.get(Ft),Re=ut,Re.setIndex(Le)),$.isMesh)q.wireframe===!0?(rt.setLineWidth(q.wireframeLinewidth*Vt()),Re.setMode(I.LINES)):Re.setMode(I.TRIANGLES);else if($.isLine){let on=q.linewidth;on===void 0&&(on=1),rt.setLineWidth(on*Vt()),$.isLineSegments?Re.setMode(I.LINES):$.isLineLoop?Re.setMode(I.LINE_LOOP):Re.setMode(I.LINE_STRIP)}else $.isPoints?Re.setMode(I.POINTS):$.isSprite&&Re.setMode(I.TRIANGLES);if($.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))Re.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let on=$._multiDrawStarts,qt=$._multiDrawCounts,pn=$._multiDrawCount,Te=Ft?v.get(Ft).bytesPerElement:1,Gi=Ut.get(q).currentProgram.getUniforms();for(let ln=0;ln<pn;ln++)Gi.setValue(I,"_gl_DrawID",ln),Re.render(on[ln]/Te,qt[ln])}else if($.isInstancedMesh)Re.renderInstances(Yt,ke,$.count);else if(K.isInstancedBufferGeometry){let on=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,qt=Math.min(K.instanceCount,on);Re.renderInstances(Yt,ke,qt)}else Re.render(Yt,ke)};function Js(_,D,K,q){Z!==null&&_.isNodeMaterial&&Z.setObject(q,_),tt===!0&&j.setState(_,K,!1),_.transparent===!0&&_.side===We&&_.forceSinglePass===!1?(_.side=xn,_.needsUpdate=!0,te(_,D,q),_.side=Ui,_.needsUpdate=!0,te(_,D,q),_.side=We):te(_,D,q)}this.compile=function(_,D,K=null){K===null&&(K=_),Z!==null&&Z.renderStart(_,D,K),M=et.get(K),M.init(D),b.push(M),K.traverseVisible(function($){$.isLight&&$.layers.test(D.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),_!==K&&_.traverseVisible(function($){$.isLight&&$.layers.test(D.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),Z!==null&&Z.updateLights(M.state.lightsArray),pt=this.localClippingEnabled,tt=j.init(this.clippingPlanes,pt),tt===!0&&j.setGlobalState(this.clippingPlanes,D),Z!==null&&Mt.render(M.state.shadowsArray,K,D);let q=new Set;return _.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let St=$.material;if(St)if(Array.isArray(St))for(let Xt=0;Xt<St.length;Xt++){let Pt=St[Xt];Js(Pt,K,D,$),q.add(Pt)}else Js(St,K,D,$),q.add(St)}),M=b.pop(),Z!==null&&Z.renderEnd(),q},this.compileAsync=function(_,D,K=null){let q=this.compile(_,D,K);return new Promise($=>{function St(){if(q.forEach(function(Xt){let Ft=Ut.get(Xt).currentProgram;(Ft===void 0||Ft.isReady())&&q.delete(Xt)}),q.size===0){$(_);return}setTimeout(St,10)}Ht.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let di=null;function qr(_){di&&di(_)}function $r(){Fn.stop()}function Ks(){Fn.start()}let Fn=new Jh;Fn.setAnimationLoop(qr),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(_){di=_,ft.setAnimationLoop(_),_===null?Fn.stop():Fn.start()},ft.addEventListener("sessionstart",$r),ft.addEventListener("sessionend",Ks),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;Z!==null&&Z.renderStart(_,D);let K=ft.enabled===!0&&ft.isPresenting===!0,q=N!==null&&(J===null||K)&&N.begin(C,J);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(D),D=ft.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,D,J),M=et.get(_,b.length),M.init(D),M.state.textureUnits=zt.getTextureUnits(),b.push(M),ct.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?at.setFromArrayCamera(D):H.setFromProjectionMatrix(ct,Ln,D.reversedDepth),pt=this.localClippingEnabled,tt=j.init(this.clippingPlanes,pt),E=Ct.get(_,m.length),E.init(),m.push(E),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Xt=C.xr.getDepthSensingMesh();Xt!==null&&Yr(Xt,D,-1/0,C.sortObjects)}Yr(_,D,0,C.sortObjects),E.finish(),Z!==null&&Z.updateLights(M.state.lightsArray),C.sortObjects===!0&&E.sort(Tt,Qt),$t=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,$t&&kt.addToRenderList(E,_),this.info.autoReset===!0&&this.info.reset(),tt===!0&&j.beginShadows();let $=M.state.shadowsArray;if(Mt.render($,_,D),tt===!0&&j.endShadows(),(q&&N.hasRenderPass())===!1){let Xt=E.opaque,Pt=E.transmissive;if(M.setupLights(),D.isArrayCamera){let Ft=D.cameras;if(Pt.length>0)for(let Kt=0,re=Ft.length;Kt<re;Kt++){let _e=Ft[Kt];P(Xt,Pt,_,_e)}$t&&kt.render(_);for(let Kt=0,re=Ft.length;Kt<re;Kt++){let _e=Ft[Kt];Vi(E,_,_e,_e.viewport)}}else Pt.length>0&&P(Xt,Pt,_,D),$t&&kt.render(_),Vi(E,_,D)}J!==null&&F===0&&(zt.updateMultisampleRenderTarget(J),zt.updateRenderTargetMipmap(J)),q&&N.end(C),_.isScene===!0&&_.onAfterRender(C,_,D),At.resetDefaultState(),k=-1,O=null,b.pop(),b.length>0?(M=b[b.length-1],zt.setTextureUnits(M.state.textureUnits),tt===!0&&j.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,Z!==null&&Z.renderEnd()};function Yr(_,D,K,q){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)K=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)M.pushLight(_),_.castShadow&&M.pushShadow(_);else if(_.isSprite){let Xt=D.isArrayCamera?at:H;if(!_.frustumCulled||_.intersectsFrustum(Xt)){q&&it.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ct);let Pt=ht.update(_),Ft=_.material;Ft.visible&&E.push(_,Pt,Ft,K,it.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let Xt=D.isArrayCamera?at:H;if(!_.frustumCulled||_.intersectsFrustum(Xt)){let Pt=ht.update(_),Ft=_.material;if(q&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),it.copy(_.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),it.copy(Pt.boundingSphere.center)),it.applyMatrix4(_.matrixWorld).applyMatrix4(ct)),Array.isArray(Ft)){let Kt=Pt.groups;for(let re=0,_e=Kt.length;re<_e;re++){let Yt=Kt[re],me=Ft[Yt.materialIndex];me&&me.visible&&E.push(_,Pt,me,K,it.z,Yt,D)}}else Ft.visible&&E.push(_,Pt,Ft,K,it.z,null,D)}}}let St=_.children;for(let Xt=0,Pt=St.length;Xt<Pt;Xt++)Yr(St[Xt],D,K,q)}function Vi(_,D,K,q){let{opaque:$,transmissive:St,transparent:Xt}=_;M.setupLightsView(K),tt===!0&&j.setGlobalState(C.clippingPlanes,K),q&&rt.viewport(dt.copy(q)),$.length>0&&nt($,D,K),St.length>0&&nt(St,D,K),Xt.length>0&&nt(Xt,D,K),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function P(_,D,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let Yt=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new En(1,1,{generateMipmaps:!0,type:Yt?$n:Pn,minFilter:ss,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let St=M.state.transmissionRenderTarget[q.id],Xt=q.viewport||dt;St.setSize(Xt.z*C.transmissionResolutionScale,Xt.w*C.transmissionResolutionScale);let Pt=C.getRenderTarget(),Ft=C.getActiveCubeFace(),Kt=C.getActiveMipmapLevel();C.setRenderTarget(St),C.getClearColor(W),ot=C.getClearAlpha(),ot<1&&C.setClearColor(16777215,.5),C.clear(),$t&&kt.render(K);let re=C.toneMapping;C.toneMapping=ai;let _e=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),tt===!0&&j.setGlobalState(C.clippingPlanes,q),nt(_,K,q),zt.updateMultisampleRenderTarget(St),zt.updateRenderTargetMipmap(St),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let me=0,ke=D.length;me<ke;me++){let Le=D[me],{object:Re,geometry:on,material:qt,group:pn}=Le;if(qt.side===We&&Re.layers.test(q.layers)){let Te=qt.side;qt.side=xn,qt.needsUpdate=!0,lt(Re,K,q,on,qt,pn),qt.side=Te,qt.needsUpdate=!0,Yt=!0}}Yt===!0&&(zt.updateMultisampleRenderTarget(St),zt.updateRenderTargetMipmap(St))}C.setRenderTarget(Pt,Ft,Kt),C.setClearColor(W,ot),_e!==void 0&&(q.viewport=_e),C.toneMapping=re}function nt(_,D,K){let q=D.isScene===!0?D.overrideMaterial:null;for(let $=0,St=_.length;$<St;$++){let Xt=_[$],{object:Pt,geometry:Ft,group:Kt}=Xt,re=Xt.material;re.allowOverride===!0&&q!==null&&(re=q),Pt.layers.test(K.layers)&&lt(Pt,D,K,Ft,re,Kt)}}function lt(_,D,K,q,$,St){Z!==null&&$.isNodeMaterial&&Z.setObject(_,$),_.onBeforeRender(C,D,K,q,$,St),_.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),$.onBeforeRender(C,D,K,q,_,St),$.transparent===!0&&$.side===We&&$.forceSinglePass===!1?($.side=xn,$.needsUpdate=!0,C.renderBufferDirect(K,D,q,$,_,St),$.side=Ui,$.needsUpdate=!0,C.renderBufferDirect(K,D,q,$,_,St),$.side=We):C.renderBufferDirect(K,D,q,$,_,St),_.onAfterRender(C,D,K,q,$,St)}function Nt(_){let D=0;for(let K of _)K.texture!==null&&D++;return D}function te(_,D,K){D.isScene!==!0&&(D=Bt);let q=Ut.get(_),$=M.state.lights,St=M.state.shadowsArray,Xt=$.state.version,Pt=st.getParameters(_,$.state,St,D,K,M.state.lightProbeGridArray),Ft=st.getProgramCacheKey(Pt),Kt=q.programs;q.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,q.fog=D.fog;let re=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;q.envMap=T.get(_.envMap||q.environment,re),q.envMapRotation=q.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Kt===void 0&&(_.addEventListener("dispose",le),Kt=new Map,q.programs=Kt,q.programVariants=new Map);let _e=Kt.get(Ft);if(_e!==void 0){if(q.currentProgram===_e&&q.lightsStateVersion===Xt)return fe(_,Pt),_e}else Pt.uniforms=st.getUniforms(_),Z!==null&&_.isNodeMaterial&&Z.build(_,K,Pt),_.onBeforeCompile(Pt,C),_e=st.acquireProgram(Pt,Ft),Kt.set(Ft,_e),q.uniforms=Pt.uniforms;let Yt=q.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Yt.clippingPlanes=j.uniform),fe(_,Pt),q.needsLights=Ge(_),q.lightsStateVersion=Xt,q.needsLights&&(Yt.ambientLightColor.value=$.state.ambient,Yt.sunLights.value=$.state.sun,Yt.sunLightShadows.value=$.state.sunShadow,Yt.directionalLights.value=$.state.directional,Yt.directionalLightShadows.value=$.state.directionalShadow,Yt.spotLights.value=$.state.spot,Yt.spotLightShadows.value=$.state.spotShadow,Yt.rectAreaLights.value=$.state.rectArea,Yt.ltc_1.value=$.state.rectAreaLTC1,Yt.ltc_2.value=$.state.rectAreaLTC2,Yt.pointLights.value=$.state.point,Yt.pointLightShadows.value=$.state.pointShadow,Yt.hemisphereLights.value=$.state.hemi,Yt.sunShadowMatrix.value=$.state.sunShadowMatrix,Yt.sunShadowCascade.value=$.state.sunShadowCascade,Yt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Yt.spotLightMatrix.value=$.state.spotLightMatrix,Yt.spotLightMap.value=$.state.spotLightMap,Yt.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=Nt(M.state.lightProbeGridArray),q.currentProgram=_e,q.uniformsList=null,_e}function Ot(_,D,K,q,$){let St=Ut.get(_),Xt=St.currentProgram.id+","+q+","+$,Pt=St.programVariants.get(Xt);return Pt===void 0?(Pt=te(_,D,K),St.programVariants.set(Xt,Pt)):(St.currentProgram=Pt,St.uniformsList=null,St.outputColorSpace=q,St.toneMapping=$),Pt}function ce(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=Hs.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function fe(_,D){let K=Ut.get(_);K.outputColorSpace=D.outputColorSpace,K.batching=D.batching,K.batchingColor=D.batchingColor,K.instancing=D.instancing,K.instancingColor=D.instancingColor,K.instancingMorph=D.instancingMorph,K.skinning=D.skinning,K.morphTargets=D.morphTargets,K.morphNormals=D.morphNormals,K.morphColors=D.morphColors,K.morphTargetsCount=D.morphTargetsCount,K.numClippingPlanes=D.numClippingPlanes,K.numIntersection=D.numClipIntersection,K.vertexAlphas=D.vertexAlphas,K.vertexTangents=D.vertexTangents,K.toneMapping=D.toneMapping}function oe(_,D,K,q,$){D.isScene!==!0&&(D=Bt),zt.resetTextureUnits();let St=D.fog,Xt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?D.environment:null,Pt=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ye.workingColorSpace,Ft=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Kt=T.get(q.envMap||Xt,Ft),re=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,_e=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Yt=!!K.morphAttributes.position,me=!!K.morphAttributes.normal,ke=!!K.morphAttributes.color,Le=ai;q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Le=C.toneMapping);let Re=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,on=Re!==void 0?Re.length:0,qt=Ut.get(q),pn=M.state.lights;if(tt===!0&&(pt===!0||_!==O)){let Ne=_===O&&q.id===k;j.setState(q,_,Ne)}let Te=!1,Gi=!1;q.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==pn.state.version||$.isBatchedMesh&&qt.batching===!1||!$.isBatchedMesh&&qt.batching===!0||$.isBatchedMesh&&qt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&qt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&qt.instancing===!1||!$.isInstancedMesh&&qt.instancing===!0||$.isSkinnedMesh&&qt.skinning===!1||!$.isSkinnedMesh&&qt.skinning===!0||$.isInstancedMesh&&qt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&qt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&qt.instancingMorph===!1&&$.morphTexture!==null||qt.envMap!==Kt||q.fog===!0&&qt.fog!==St||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==j.numPlanes||qt.numIntersection!==j.numIntersection)||qt.vertexAlphas!==re||qt.vertexTangents!==_e||qt.morphTargets!==Yt||qt.morphNormals!==me||qt.morphColors!==ke||qt.morphTargetsCount!==on||qt.numLightProbeGrids!==Nt(M.state.lightProbeGridArray)?Te=!0:(qt.outputColorSpace!==Pt||qt.toneMapping!==Le)&&(Gi=!0):(Te=!0,qt.__version=q.version);let ln=qt.currentProgram;(Te===!0||Gi===!0)&&(ln=Gi===!0?Ot(q,D,$,Pt,Le):te(q,D,$),Z&&q.isNodeMaterial&&Z.onUpdateProgram(q,ln,qt));let Zr=!1,Si=!1,Hi=!1,Se=ln.getUniforms(),tn=qt.uniforms;if(rt.useProgram(ln.program)&&(Zr=!0,Si=!0,Hi=!0),q.id!==k&&(k=q.id,Si=!0),Zr||O!==_){rt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Se.setValue(I,"projectionMatrix",_.projectionMatrix),Se.setValue(I,"viewMatrix",_.matrixWorldInverse);let Je=Se.map.cameraPosition;Je!==void 0&&Je.setValue(I,mt.setFromMatrixPosition(_.matrixWorld)),Rt.logarithmicDepthBuffer&&Se.setValue(I,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Se.setValue(I,"isOrthographic",_.isOrthographicCamera===!0),O!==_&&(O=_,Si=!0,Hi=!0)}if(qt.needsLights&&(pn.state.sunShadowMap.length>0&&Se.setValue(I,"sunShadowMap",pn.state.sunShadowMap,zt),pn.state.directionalShadowMap.length>0&&Se.setValue(I,"directionalShadowMap",pn.state.directionalShadowMap,zt),pn.state.spotShadowMap.length>0&&Se.setValue(I,"spotShadowMap",pn.state.spotShadowMap,zt),pn.state.pointShadowMap.length>0&&Se.setValue(I,"pointShadowMap",pn.state.pointShadowMap,zt)),$.isSkinnedMesh){Se.setOptional(I,$,"bindMatrix"),Se.setOptional(I,$,"bindMatrixInverse");let Ne=$.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Se.setValue(I,"boneTexture",Ne.boneTexture,zt))}$.isBatchedMesh&&(Se.setOptional(I,$,"batchingTexture"),Se.setValue(I,"batchingTexture",$._matricesTexture,zt),Se.setOptional(I,$,"batchingIdTexture"),Se.setValue(I,"batchingIdTexture",$._indirectTexture,zt),Se.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&Se.setValue(I,"batchingColorTexture",$._colorsTexture,zt));let On=K.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&R.update($,K,ln),(Si||qt.receiveShadow!==$.receiveShadow)&&(qt.receiveShadow=$.receiveShadow,Se.setValue(I,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&D.environment!==null&&(tn.envMapIntensity.value=D.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Ox()),Si){if(Se.setValue(I,"toneMappingExposure",C.toneMappingExposure),qt.needsLights&&xe(tn,Hi),St&&q.fog===!0&&bt.refreshFogUniforms(tn,St),bt.refreshMaterialUniforms(tn,q,_t,Et,M.state.transmissionRenderTarget[_.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Ne=S,Je=0;for(let Jn of M.state.lightProbeGridArray)Jn.texture!==null&&(Ne.textures[Je]=Jn.texture,Ne.min[Je]=Jn.boundingBox.min,Ne.max[Je]=Jn.boundingBox.max,Ne.resolution[Je]=Jn.resolution,Ne.intensity[Je]=Jn.intensity,Je++);for(let Jn in Ne)Ne[Jn].length=Je;tn.probesSH.value=Ne.textures,tn.probesMin.value=Ne.min,tn.probesMax.value=Ne.max,tn.probesResolution.value=Ne.resolution,tn.probesIntensity.value=Ne.intensity}Hs.upload(I,ce(qt),tn,zt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Hs.upload(I,ce(qt),tn,zt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Se.setValue(I,"center",$.center),Se.setValue(I,"modelViewMatrix",$.modelViewMatrix),Se.setValue(I,"normalMatrix",$.normalMatrix),Se.setValue(I,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let Ne=q.uniformsGroups;for(let Je=0,Jn=Ne.length;Je<Jn;Je++){let lu=Ne[Je];It.update(lu,ln),It.bind(lu,ln)}}return ln}function xe(_,D){_.ambientLightColor.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function Ge(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(_,D,K){let q=Ut.get(_);q.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ut.get(_.texture).__webglTexture=D,Ut.get(_.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let K=Ut.get(_);K.__webglFramebuffer=D,K.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,K=0){J=_,z=D,F=K;let q=null,$=!1,St=!1;if(_){let Pt=Ut.get(_);if(Pt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(I.FRAMEBUFFER,Pt.__webglFramebuffer),dt.copy(_.viewport),V.copy(_.scissor),gt=_.scissorTest,rt.viewport(dt),rt.scissor(V),rt.setScissorTest(gt),k=-1;return}else if(Pt.__webglFramebuffer===void 0)zt.setupRenderTarget(_);else if(Pt.__hasExternalTextures)zt.rebindTextures(_,Ut.get(_.texture).__webglTexture,Ut.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let re=_.depthTexture;if(Pt.__boundDepthTexture!==re){if(re!==null&&Ut.has(re)&&(_.width!==re.image.width||_.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(_)}}let Ft=_.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(St=!0);let Kt=Ut.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Kt[D])?q=Kt[D][K]:q=Kt[D],$=!0):_.samples>0&&zt.useMultisampledRTT(_)===!1?q=Ut.get(_).__webglMultisampledFramebuffer:Array.isArray(Kt)?q=Kt[K]:q=Kt,dt.copy(_.viewport),V.copy(_.scissor),gt=_.scissorTest}else dt.copy(Gt).multiplyScalar(_t).round(),V.copy(ie).multiplyScalar(_t).round(),gt=xt;if(K!==0&&(q=L),rt.bindFramebuffer(I.FRAMEBUFFER,q)&&rt.drawBuffers(_,q),rt.viewport(dt),rt.scissor(V),rt.setScissorTest(gt),$){let Pt=Ut.get(_.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,Pt.__webglTexture,K)}else if(St){let Pt=D;for(let Ft=0;Ft<_.textures.length;Ft++){let Kt=Ut.get(_.textures[Ft]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ft,Kt.__webglTexture,K,Pt)}}else if(_!==null&&K!==0){let Pt=Ut.get(_.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pt.__webglTexture,K)}k=-1};function fn(_){let D=Ut.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=Rt.textureFormatReadable(_.format),D.__typeReadable=Rt.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,K,q,$,St,Xt,Pt=0){if(!(_&&_.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Ut.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ft=Ft[Xt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Kt=rt.getBoundFramebuffer(I.READ_FRAMEBUFFER);rt.bindFramebuffer(I.READ_FRAMEBUFFER,Ft);try{let re=_.textures[Pt],_e=re.format,Yt=re.type;_.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pt);let me=fn(re);if(me.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-q&&K>=0&&K<=_.height-$&&I.readPixels(D,K,q,$,vt.convert(_e),vt.convert(Yt),St)}finally{rt.bindFramebuffer(I.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(_,D,K,q,$,St,Xt,Pt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Ut.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ft=Ft[Xt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(D>=0&&D<=_.width-q&&K>=0&&K<=_.height-$){let Kt=rt.getBoundFramebuffer(I.READ_FRAMEBUFFER);rt.bindFramebuffer(I.READ_FRAMEBUFFER,Ft);let re=_.textures[Pt],_e=re.format,Yt=re.type;_.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pt);let me=fn(re);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ke),I.bufferData(I.PIXEL_PACK_BUFFER,St.byteLength,I.STREAM_READ),I.readPixels(D,K,q,$,vt.convert(_e),vt.convert(Yt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(I.READ_FRAMEBUFFER,Kt);let Le=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await _h(I,Le,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ke),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,St),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ke),I.deleteSync(Le),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,K=0){let q=Math.pow(2,-K),$=Math.floor(_.image.width*q),St=Math.floor(_.image.height*q),Xt=D!==null?D.x:0,Pt=D!==null?D.y:0;zt.setTexture2D(_,0),rt.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,Xt,Pt,$,St),rt.unbindTexture()},this.copyTextureToTexture=function(_,D,K=null,q=null,$=0,St=0){let Xt,Pt,Ft,Kt,re,_e,Yt,me,ke,Le=_.isCompressedTexture?_.mipmaps[St]:_.image;if(K!==null)Xt=K.max.x-K.min.x,Pt=K.max.y-K.min.y,Ft=K.isBox3?K.max.z-K.min.z:1,Kt=K.min.x,re=K.min.y,_e=K.isBox3?K.min.z:0;else{let Se=Math.pow(2,-$);Xt=Math.floor(_.width*Se),Pt=Math.floor(_.height*Se),_.isDataArrayTexture?Ft=Le.depth:_.isData3DTexture?Ft=Math.floor(Le.depth*Se):Ft=1,Kt=0,re=0,_e=0}q!==null?(Yt=q.x,me=q.y,ke=q.z):(Yt=0,me=0,ke=0);let Re=vt.convert(D.format),on=vt.convert(D.type),qt;D.isData3DTexture?(zt.setTexture3D(D,0),qt=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(zt.setTexture2DArray(D,0),qt=I.TEXTURE_2D_ARRAY):(zt.setTexture2D(D,0),qt=I.TEXTURE_2D),rt.activeTexture(I.TEXTURE0),rt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),rt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),rt.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);let pn=rt.getParameter(I.UNPACK_ROW_LENGTH),Te=rt.getParameter(I.UNPACK_IMAGE_HEIGHT),Gi=rt.getParameter(I.UNPACK_SKIP_PIXELS),ln=rt.getParameter(I.UNPACK_SKIP_ROWS),Zr=rt.getParameter(I.UNPACK_SKIP_IMAGES);rt.pixelStorei(I.UNPACK_ROW_LENGTH,Le.width),rt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Le.height),rt.pixelStorei(I.UNPACK_SKIP_PIXELS,Kt),rt.pixelStorei(I.UNPACK_SKIP_ROWS,re),rt.pixelStorei(I.UNPACK_SKIP_IMAGES,_e);let Si=_.isDataArrayTexture||_.isData3DTexture,Hi=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let Se=Ut.get(_),tn=Ut.get(D),On=Ut.get(Se.__renderTarget),Ne=Ut.get(tn.__renderTarget);rt.bindFramebuffer(I.READ_FRAMEBUFFER,On.__webglFramebuffer),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Je=0;Je<Ft;Je++)Si&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.get(_).__webglTexture,$,_e+Je),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.get(D).__webglTexture,St,ke+Je)),I.blitFramebuffer(Kt,re,Kt+Xt,re+Pt,Yt,me,Yt+Xt,me+Pt,I.DEPTH_BUFFER_BIT,I.NEAREST);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if($!==0||_.isRenderTargetTexture||Ut.has(_)){let Se=Ut.get(_),tn=Ut.get(D);rt.bindFramebuffer(I.READ_FRAMEBUFFER,X),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Y);for(let On=0;On<Ft;On++)Si?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.__webglTexture,$,_e+On):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Se.__webglTexture,$),Hi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tn.__webglTexture,St,ke+On):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tn.__webglTexture,St),$!==0?I.blitFramebuffer(Kt,re,Kt+Xt,re+Pt,Yt,me,Yt+Xt,me+Pt,I.COLOR_BUFFER_BIT,I.NEAREST):Hi?I.copyTexSubImage3D(qt,St,Yt,me,ke+On,Kt,re,Xt,Pt):I.copyTexSubImage2D(qt,St,Yt,me,Kt,re,Xt,Pt);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Hi?_.isDataTexture||_.isData3DTexture?I.texSubImage3D(qt,St,Yt,me,ke,Xt,Pt,Ft,Re,on,Le.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(qt,St,Yt,me,ke,Le.width,Le.height,Ft,Re,Le.data):I.texSubImage3D(qt,St,Yt,me,ke,Xt,Pt,Ft,Re,on,Le):_.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,St,Yt,me,Xt,Pt,Re,on,Le.data):_.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,St,Yt,me,Le.width,Le.height,Re,Le.data):I.texSubImage2D(I.TEXTURE_2D,St,Yt,me,Xt,Pt,Re,on,Le);rt.pixelStorei(I.UNPACK_ROW_LENGTH,pn),rt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Te),rt.pixelStorei(I.UNPACK_SKIP_PIXELS,Gi),rt.pixelStorei(I.UNPACK_SKIP_ROWS,ln),rt.pixelStorei(I.UNPACK_SKIP_IMAGES,Zr),St===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&I.generateMipmap(qt),rt.unbindTexture()},this.initRenderTarget=function(_){Ut.get(_).__webglFramebuffer===void 0&&zt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?zt.setTextureCube(_,0):_.isData3DTexture?zt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?zt.setTexture2DArray(_,0):zt.setTexture2D(_,0),rt.unbindTexture()},this.resetState=function(){z=0,F=0,J=null,rt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Kc=`/* La Guarida 3D. Vive dentro de un Shadow DOM: nada de aqui toca el resto del sitio, ni al reves. */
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
#sala:before{content:"";position:absolute;inset:-160px 30% -10px -320px;background:linear-gradient(90deg,rgba(7,21,43,.90) 30%,rgba(7,21,43,.66) 62%,rgba(7,21,43,0));pointer-events:none}
#sala .txt{align-self:center;display:flex;flex-direction:column;gap:14px;max-width:460px;position:relative;z-index:1}
#sala h2{font-size:clamp(36px,5.2cqw,64px);font-weight:800;text-shadow:0 4px 30px var(--ab)}#sala .lema{font-size:17px;color:var(--s2);max-width:40ch}#sala .amb{color:var(--s3);font-size:14.5px;max-width:44ch}
.dat{display:grid;grid-template-columns:auto 1fr;gap:7px 18px;font-size:14.5px;padding:14px 0;border-top:1px solid var(--bo);border-bottom:1px solid var(--bo)}.dat dt{color:var(--s3)}.dat dd{color:var(--bl);font-weight:500}
.foso{min-height:0;pointer-events:none}.acc{display:flex;gap:10px;flex-wrap:wrap}.acc:empty{display:none}
#prof{right:28px;bottom:22px;display:flex;align-items:center;gap:8px;z-index:4;padding:5px;border-radius:14px;transition:opacity .3s}#escena[data-vista=mapa] #prof{opacity:0;visibility:hidden}
#prof .bt{width:44px;padding:0}#prof .bt[disabled]{opacity:.35;pointer-events:none}#prof ol{display:flex;list-style:none;padding:0}#prof li button{width:26px;height:44px;display:grid;place-items:center;padding:0}#prof li button:before{content:"";width:9px;height:9px;border-radius:50%;background:#456f99;transition:.25s}#prof li.on button:before{background:var(--el)}#prof li button:hover:before,#prof li[aria-current=true] button:before{transform:scale(1.6);background:var(--bl);opacity:1}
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
 #sala:before{inset:-140px 0 0 0;background:linear-gradient(0deg,rgba(7,21,43,.96) 34%,rgba(7,21,43,.72) 50%,rgba(7,21,43,0) 66%)}#sala{display:flex;flex-direction:column-reverse;padding:62px 16px calc(84px + env(safe-area-inset-bottom));gap:0}#sala .foso{flex:1;min-height:150px}#sala .txt{align-self:stretch;max-width:none;gap:8px}#sala h2{font-size:32px}#sala .lema{font-size:15px}#sala .amb{display:none}.dat{font-size:14px;padding:9px 0;gap:4px 14px}#sala .acc{flex-wrap:nowrap}#sala .acc .bt{flex:1;padding:0 10px}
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
`;var Fe=[{id:"gratis",gz:"gz-gratis",corto:"Gratis",nombre:"Entrada libre",animal:null,i:null,req:"Sin operar nada",rango:"",lema:"La primera compuerta est\xE1 abierta para todos.",ambiente:"Desde aqu\xED se ve toda la ciudad que falta por explorar."},{id:"cria",gz:"gz-tigre",corto:"Tigre",nombre:"Tibur\xF3n Tigre",animal:"cria",i:0,req:"Tu primera operaci\xF3n",rango:"Hasta $9.999 en el mes",lema:"Rayado y curioso: come casi de todo. As\xED empieza todo tibur\xF3n de la manada.",ambiente:"Aguas claras y tranquilas, cerca de la superficie."},{id:"explorador",gz:"gz-martillo",corto:"Martillo",nombre:"Tibur\xF3n Martillo",animal:"explorador",i:1,req:"$10.000 operados en el mes",rango:"$10.000 a $49.999",lema:"Su cabeza en forma de martillo le deja ver casi 360\xB0: ya detectas oportunidades.",ambiente:"Un mirador ancho, con vista a los dos lados de la ciudad."},{id:"cazador",gz:"gz-mako",corto:"Mako",nombre:"Tibur\xF3n Mako",animal:"cazador",i:2,req:"$50.000 operados en el mes",rango:"$50.000 a $149.999",lema:"El tibur\xF3n m\xE1s r\xE1pido del oc\xE9ano: pasa de 0 a 70 km/h en segundos.",ambiente:"Un pasillo largo, hecho para la velocidad."},{id:"depredador",gz:"gz-toro",corto:"Toro",nombre:"Tibur\xF3n Toro",animal:"depredador",i:3,req:"$150.000 operados en el mes",rango:"$150.000 a $299.999",lema:"Macizo y agresivo: no le teme a nada, ni al agua dulce.",ambiente:"Una fortaleza de columnas gruesas."},{id:"gran_blanco",gz:"gz-gran-blanco",corto:"Gran Blanco",nombre:"Gran Tibur\xF3n Blanco",animal:"gran_blanco",i:4,req:"$300.000 operados en el mes",rango:"$300.000 a $399.999",lema:"El depredador m\xE1s famoso del oc\xE9ano. Pocos llegan hasta aqu\xED.",ambiente:"Un ventanal alt\xEDsimo de cristal tallado."},{id:"ballena",gz:"gz-ballena",corto:"Ballena",nombre:"Tibur\xF3n Ballena",animal:"ballena",i:5,req:"$400.000 operados en el mes",rango:"$400.000 a $499.999",lema:"El pez m\xE1s grande que existe hoy: un gigante que se mueve con calma.",ambiente:"Una nave monumental, a la medida de un gigante."},{id:"alfa",gz:"gz-megalodon",corto:"Megalod\xF3n",nombre:"Megalod\xF3n",animal:"alfa",i:6,req:"$500.000 operados en el mes",rango:"$500.000 o m\xE1s",lema:"El tibur\xF3n m\xE1s grande que ha existido. La cima de la manada.",ambiente:"Lo m\xE1s profundo de la ciudad. Aqu\xED no llega casi nadie."},{id:"lab",gz:"gz-laboratorio",corto:"Laboratorio",nombre:"Laboratorio Submarino",animal:"cazador",i:null,req:"En pruebas",rango:"Fuera de la ruta de rangos",lema:"Cada herramienta se prueba aqu\xED antes de pasar a su tibur\xF3n.",ambiente:"Lo que ves nadando es un modelo que todav\xEDa se est\xE1 escaneando."}],bn=[0,1e4,5e4,15e4,3e5,4e5,5e5],zx=()=>document.querySelector('.tool-section[data-category="rangos"]'),sl=(n,t)=>{let e=n.querySelector(t);return e?e.textContent.trim().replace(/\s+/g," "):""};function jc(){let n=zx(),t=[];if(!n)return t;let e=[...n.querySelectorAll(".guarida-vista .guarida-tool[data-tool]")],i=r=>r.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),s=(r,a,o,l)=>{let c=sl(r,"h3"),u=[...r.children].filter(h=>h.tagName==="P"&&!h.classList.contains("g-nota")).map(h=>h.textContent.trim().replace(/\s+/g," ")).join(" ");return/^Indicador XX/i.test(u)&&(u=""),{id:a+":"+i(c).replace(/[^a-z0-9]+/g,"-"),s:a,nombre:c,num:sl(r,".tool-card-num"),desc:u,real:o,...l}};for(let r of Fe){if(r.id==="lab")continue;let a=document.getElementById(r.gz);if(a)for(let o of a.querySelectorAll(".guarida-tool"))if(o.classList.contains("guarida-lista"))t.push(s(o,r.id,"lista",{abre:o}));else if(o.classList.contains("guarida-prueba")){let l=i(sl(o,"h3")),c=e.find(u=>i(sl(u,"h3"))===l);t.push(s(o,r.id,"pruebas",{abre:c||null}))}else t.push(s(o,r.id,"construir",{abre:null}))}for(let r of e)t.push(s(r,"lab","pruebas",{abre:r}));return t}var en=(n,t,e,i,s,r,a,o)=>({x:n,y:t,rx:e,ry:i,cx:s,cy:r,z:a,lado:o}),rl={ancho:{gratis:en(.097,.695,.075,.07,.22,.46,1.75,"ab"),cria:en(.243,.625,.065,.085,.27,.6,2.7,"ab"),explorador:en(.176,.405,.04,.24,.2,.47,2.5,"ar"),cazador:en(.346,.47,.03,.2,.36,.5,2.7,"ar"),depredador:en(.482,.42,.035,.26,.49,.5,2.7,"ar"),gran_blanco:en(.548,.665,.09,.13,.55,.66,2.6,"ab"),ballena:en(.925,.375,.1,.3,.86,.42,2,"iz"),alfa:en(.571,.24,.045,.32,.572,.36,2.3,"de"),lab:en(.81,.835,.15,.12,.8,.78,2.1,"ar")},alto:{gratis:en(.17,.835,.22,.06,.3,.74,1.5,"de"),cria:en(.33,.675,.24,.1,.33,.66,1.7,"de"),explorador:en(.905,.6,.09,.12,.8,.56,1.9,"iz"),cazador:en(.145,.5,.07,.2,.22,.48,1.9,"de"),depredador:en(.73,.455,.07,.24,.7,.46,1.9,"iz"),gran_blanco:en(.32,.375,.05,.14,.34,.38,2,"iz"),ballena:en(.61,.425,.09,.06,.64,.4,2.1,"ar"),alfa:en(.4,.245,.07,.25,.4,.32,1.7,"de"),lab:en(.84,.81,.2,.08,.74,.76,1.8,"ab")}};var os=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),od=(n,t,e)=>{let i=os((e-n)/(t-n));return i*i*(3-2*i)},$s=n=>(n/=255)<=.04045?n/12.92:((n+.055)/1.055)**2.4,kx=n=>255*os(n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055);function al(n,t,e){n=$s(n),t=$s(t),e=$s(e);let i=Math.cbrt(.4122214708*n+.5363325363*t+.0514459929*e),s=Math.cbrt(.2119034982*n+.6806995451*t+.1073969566*e),r=Math.cbrt(.0883024619*n+.2817188376*t+.6299787005*e),a=1.9779984951*i-2.428592205*s+.4505937099*r,o=.0259040371*i+.7827717662*s-.808675766*r;return[.2104542553*i+.793617785*s-.0040720468*r,Math.hypot(a,o),Math.atan2(o,a)]}function Mn(n,t,e){for(let i=0;;i++){let s=t*Math.cos(e),r=t*Math.sin(e),a=(n+.3963377774*s+.2158037573*r)**3,o=(n-.1055613458*s-.0638541728*r)**3,l=(n-.0894841775*s-1.291485548*r)**3,c=[4.0767416621*a-3.3077115913*o+.2309699292*l,-1.2684380046*a+2.6097574011*o-.3413193965*l,-.0041960863*a-.7034186147*o+1.707614701*l];if(i>14||c.every(u=>u>-.002&&u<1.002))return c.map(kx);t*=.9}}var tu=n=>(n=n.trim(),/^#[0-9a-f]{3}$/i.test(n)&&(n="#"+[...n.slice(1)].map(t=>t+t).join("")),/^#[0-9a-f]{6}$/i.test(n)?[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)):null),Ys=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e),Vx=n=>.2126*$s(n[0])+.7152*$s(n[1])+.0722*$s(n[2]),kr={oscuro:[.24,.3],claro:[.05,0],agua:[160,198,230],toque:.26},ol=null,ze=null,ld="",Vr=new Map,ll=()=>!!ze&&ze.claro,zr=(n,t,e)=>({value:new B(n,t,e)}),ui={tFon:zr(0,0,0),tAce:zr(0,0,0),tFil:zr(0,0,0),tRay:zr(0,0,0),tCfg:zr(0,0,0),tUmb:{value:new yt(.16,.62)},tPel:{value:new yt}},cd=[],cl=new ue(464171);function eu(){let n=getComputedStyle(document.documentElement),t=h=>tu(n.getPropertyValue(h))||null,e=t("--bg"),i=t("--accent"),s=document.documentElement.dataset.tono==="claro",r=!e||!i||n.getPropertyValue("--accent").trim().toLowerCase()==="#5b8def"?"":[e,i,s,n.getPropertyValue("--tema-a")].join();if(r===ld)return!1;if(ld=r,Vr=new Map,ze=null,r){let h=al(...i),d=al(...Ys(t("--card")||e,t("--tema-a")||e,s?.7:.5));s&&d[1]<.03&&(d[2]=h[2]);let p=al(...t("--white")||[255,255,255]);ze={claro:s,A:h,S:d,W:p,kA:h[1]/.135,kS:d[1]/.075,oscuro:Vx(i)>.22}}let a=h=>{let d=Math.max(.02,.3*h[0]+.55*h[1]+.15*h[2]);return h.map(p=>p/d-1)},o=(h,d)=>h.value.set(...d);if(ze){let{A:h,S:d}=ze,p=h[1]<.02,g=Mn(s?.55:.34,s?Math.max(.06,h[1]*.8):Math.max(d[1]*.92,p?0:.04),s?h[2]:d[2]).map(x=>x/255),y=!p&&!s&&Math.cos(h[2]-d[2])<.5,f=Mn(.74,p?0:y?.095:Math.max(.09,h[1]),h[2]).map(x=>x/255);y?ui.tUmb.value.set(.4,1.05):ui.tUmb.value.set(.16,.62),o(ui.tFon,a(g)),o(ui.tAce,a(f)),o(ui.tRay,Mn(s?.5:.8,h[1],h[2]).map(x=>x/255)),ui.tCfg.value.set(1,s?1:0,p?.35:.8),ol=s?Ys(kr.agua,Mn(.8,os(h[1]*.8,.05,.11),h[2]),kr.toque):Ys(e,t("--tema-a")||e,.12),o(ui.tFil,ol.map(x=>x/255)),ui.tPel.value.set(...s?kr.claro:kr.oscuro)}else ui.tCfg.value.set(0,0,1);let[l,c,u]=ud(7,21,43);cl.setRGB(l/255,c/255,u/255,Hn);for(let h of cd)h.blendDst=s&&ze?ks:Nn;return!0}var ud=(n,t,e)=>{if(!ze)return[n,t,e];let[i,s]=kr.oscuro;return ze.claro?[n,t,e].map((r,a)=>r+ol[a]*(1-r/255)):Ys(Ys([n,t,e],hd(n,t,e),i),ol,s)};function hd(n,t,e){if(!ze)return[n,t,e,1];let[i,s,r]=al(n,t,e),a=(r*180/Math.PI+360)%360,o=s>.012&&a>205&&a<290,{A:l,S:c,W:u}=ze;if(n===4&&t===16&&e===31)return ze.oscuro?[n,t,e,1]:[255,255,255,1];if(i<.165)return ze.claro?[...Mn(.32,Math.min(.05,l[1]*.4),l[2]),.3]:[...Mn(i,s*Math.min(1,ze.kS),c[2]),1];if(n===200&&t===232)return ze.claro?[255,255,255,3]:[...Mn(i,s*Math.min(1,ze.kA),l[2]),1];if(!ze.claro){if(!o)return[n,t,e,1];let h=od(.44,.6,i)*od(.045,.085,s),d=[os(l[0]+(i-.7)*.75,0,.97),s*ze.kA,l[2]],p=i>.6?[i,s*Math.min(1,ze.kA),l[2]]:[i,s*os(ze.kS,0,1.25),c[2]];return[...Ys(Mn(...p),Mn(...d),h),1]}if(!o&&s>.03)return[...Mn(Math.min(i*.74,a>55&&a<115?.5:.56),s,r),1];if(i<.5){let h=.988-Math.max(0,i-.2)*.66;return[...Mn(h,Math.min(s*.62,.062)*os(ze.kA,.5,1),l[2]),1]}return s>.058?[...i>.76?Mn(Math.min(l[0]-.12,.5),Math.max(l[1],.07),l[2]):Mn(os(l[0]+(i-.7)*.4,.3,.9),l[1],l[2]),1]:[...Mn(u[0]+(1-i)*1.15,Math.max(u[1],s*.5),l[2]),1]}function Qc(n){if(!ze)return n;let t=Vr.get(n);if(t)return t;let e=tu(n),i=e?[...e,1]:(n.match(/rgba?\(([^)]*)\)/)||[])[1]?.split(",").map(Number);if(!i||i.length<3||i.some(isNaN))return n;let s=hd(i[0],i[1],i[2]),r=i[3]??1;return t=`rgba(${s.slice(0,3).map(a=>Math.round(a)).join(",")},${+Math.min(1,r*s[3]).toFixed(3)})`,Vr.size>900&&Vr.clear(),Vr.set(n,t),t}var Gx=n=>n.replace(/#[0-9a-f]{6}/gi,t=>`rgb(${ud(...tu(t)).map(Math.round)})`),nu=n=>ze?n.replace(/#agua\{[^}]*\}|#[0-9a-f]{6}\b|#fff\b|rgba?\([\d., ]+\)/gi,t=>t.startsWith("#agua")?Gx(t):Qc(t)):n;function iu(n){let t=n.getContext("2d");if(t._tema)return t;t._tema=1;let e=Object.getPrototypeOf(t);for(let i of["fillStyle","strokeStyle","shadowColor"]){let s=Object.getOwnPropertyDescriptor(e,i);Object.defineProperty(t,i,{get(){return s.get.call(t)},set(r){s.set.call(t,typeof r=="string"?Qc(r):r)}})}for(let i of["createLinearGradient","createRadialGradient"])t[i]=(...s)=>{let r=e[i].apply(t,s),a=r.addColorStop;return r.addColorStop=(o,l)=>a.call(r,o,Qc(l)),r};return t}var Hx=`uniform vec3 tFon, tAce, tFil, tRay, tCfg; uniform vec2 tUmb, tPel;
vec3 temaC(vec3 c, float an){ float Y = dot(c, vec3(.3, .55, .15)); vec3 o = c - Y, b = vec3(-.495, .044, .776); float k = max(0., dot(o, b) / .849); vec3 d = mix(mix(tFon, tAce, smoothstep(tUmb.x, tUmb.y, Y)), tFon * .55, an); return max(vec3(0.), Y + (o - k * b) * tCfg.z + k * d); }`;function nn({bruma:n=1,linea:t=!1,...e}){let i=e.blending===Fi,s=new Dn(e);Object.assign(s.uniforms,ui);let r=i?`if(tCfg.y > .5){ float a = clamp(max(q.r, max(q.g, q.b)), 0., 1.)${t?"; q = vec4(tRay * a, a)":" * .55; q = vec4(vec3(a), a)"}; } else q.rgb = ${t?"temaC(q.rgb, 0.)":"mix(q.rgb, temaC(q.rgb, 0.), tPel.x)"};`:`q.rgb = mix(q.rgb, temaC(q.rgb, ${n<1?"1.":"0."}), tPel.x); if(tCfg.y > .5) q.rgb += tFil * ${n.toFixed(2)} * (q.a - q.rgb); else q.rgb = mix(q.rgb, tFil * q.a, tPel.y * ${n.toFixed(2)});`;return s.fragmentShader=s.fragmentShader.replace(/void main\(\)\s*\{/,`${Hx}
void main0(){`)+`
void main(){ main0(); if(tCfg.x > .5){ vec4 q = gl_FragColor; ${r} gl_FragColor = q; } }`,i&&(cd.push(s),ll()&&(s.blendDst=ks)),s}var Un=32,zi=`float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }`,ul="float cau(vec2 p, float t){ mat2 m = mat2(.80, .60, -.60, .80); vec2 q = p; float c = 0., a = 1.; for(int i = 0; i < 3; i++){ q = m * q * 1.35 + vec2(1.7, 9.2); vec2 w = q + vec2(ns(q * .9 + t * .35), ns(q * .9 + 7.7 - t * .30)) * 1.6; float r = abs(ns(w + t * .12) - .5) * 2.; c += a * pow(1. - r, 5.); a *= .55; } return c / 1.85; }",fd=`attribute float aleta; uniform vec4 E[${Un+1}]; uniform vec2 V[${Un+1}]; uniform vec3 eA, eU, eL; uniform float L, flex, t; uniform vec2 cola;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
void col(float s, out vec2 p, out vec2 c, out vec2 vel){ float k = clamp((s / L + .5) * ${Un}., 0., ${Un}. - .001), f = fract(k); int i = int(k); vec4 a = E[i], b = E[i + 1]; float h = L / ${Un}.; float f2 = f * f, f3 = f2 * f;
  p = a.xy * (2.*f3 - 3.*f2 + 1.) + a.zw * h * (f3 - 2.*f2 + f) + b.xy * (3.*f2 - 2.*f3) + b.zw * h * (f3 - f2); c = normalize(mix(a.zw, b.zw, f)); vel = mix(V[i], V[i + 1], f); }
vec3 doblar(vec3 r, float w, out vec2 c){ float s = dot(r, eA), l = dot(r, eL), u = dot(r, eU); vec2 p, vel; col(s, p, c, vel); float sb = .5 - s / L; l = mix(l, (l - cola.y) * (1. + cola.x * abs(c.y + vel.x * .6)) + cola.y, smoothstep(.82, .90, sb) * step(.001, cola.x)); w *= smoothstep(.10, .24, sb);
  float ret = w * w * flex; float ll = l - vel.x * ret + sin(t * .55 + s * 3.) * .010 * w * (1. - smoothstep(.75, .9, sb)); u += sin(t * .43 + 1.) * .007 * w * (1. - smoothstep(.75, .9, sb));
  return eA * (p.x - c.y * ll) + eL * (p.y + c.x * ll) + eU * u; }
void main(){ vu = uv; vec2 c; vec3 r = position, p = doblar(r, aleta, c), n0 = normal; vs = .5 - dot(r, eA) / L;
  float na = dot(n0, eA), nl = dot(n0, eL), nu = dot(n0, eU); vec3 n = eA * (c.x * na - c.y * nl) + eL * (c.y * na + c.x * nl) + eU * nu;
  vN0 = n0; vN = normalize(mat3(modelMatrix) * n); vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; vP = r; vec4 mv = viewMatrix * W; gl_Position = projectionMatrix * mv; }`,Wx=fd.replace("void main(){ vu = uv; vec2 c; vec3 r = position, p = doblar(r, aleta, c), n0 = normal;",`uniform vec3 raiz; uniform vec4 remo;
void main(){ vu = uv; vec2 c; vec3 r = position, n0 = normal, v = r - raiz; vec3 p0 = doblar(raiz, 0., c); float d = aleta, fi = remo.y - 1.15 * d, an = remo.z + remo.x * (.45 + .55 * d) * sin(fi), gi = remo.w * cos(fi) * (.4 + .6 * d);
  v = vec3(v.x * cos(an) - v.y * sin(an), v.x * sin(an) + v.y * cos(an), v.z + d * .05 * abs(an)); n0 = normalize(vec3(n0.x, n0.y * cos(gi) + n0.z * sin(gi), n0.z * cos(gi) - n0.y * sin(gi)));
  float a = dot(v, eA), l = dot(v, eL); vec3 p = p0 + eA * (c.x * a - c.y * l) + eL * (c.y * a + c.x * l) + eU * dot(v, eU);`),dd=`precision highp float; uniform sampler2D tex; uniform float t, luzT, ver, velo, brillo, cauE, marcas, gama, sat, esp, escan; uniform vec3 agua, luzC, eA; uniform vec2 niebla; uniform vec3 tono;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
${zi}
${ul}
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
  float a = smoothstep(.10, .80, c.a) * ver; gl_FragColor = vec4(col * a, a); }`,su={cria:{f:.62,lam:1.02,amp:.092,rig:1},explorador:{f:.56,lam:1.05,amp:.092,rig:1.05},cazador:{f:.8,lam:1.35,amp:.078,rig:1.7},depredador:{f:.52,lam:1.12,amp:.088,rig:1.2},gran_blanco:{f:.46,lam:1.25,amp:.084,rig:1.5},ballena:{f:.28,lam:1.15,amp:.088,rig:1.25},alfa:{f:.33,lam:1.25,amp:.084,rig:1.45},orca:{f:.15,lam:1.55,amp:.125,rig:1.45,base:-.045}};function hl(n,t,e,i,s=1,r="",a=null){t.colorSpace=rn,t.anisotropy=4;let o=i.h/i.w,l=n==="orca",c=new B(1,i.y[0],i.p[0]),u=c.length()*1;c.normalize();let h=new B(0,1,0).addScaledVector(c,-c.y).normalize(),d=new B().crossVectors(c,h).normalize();d.z<0&&d.negate();let p=Array.from({length:Un+1},()=>new Me(0,0,1,0)),g=Array.from({length:Un+1},()=>new yt),y={tex:{value:t},E:{value:p},V:{value:g},eA:{value:c},eU:{value:l?d:h},eL:{value:l?h:d},L:{value:u},flex:{value:l?.3:.16},cola:{value:new yt(0,0)},t:{value:0},luzT:{value:1},ver:{value:1},velo:{value:0},brillo:{value:1.34},cauE:{value:.72},marcas:{value:l?0:1},esp:{value:1},escan:{value:0},gama:{value:.92},sat:{value:.9},agua:{value:new ue(.03,.13,.25)},luzC:{value:new ue(.45,.82,1)},niebla:{value:new yt(2,.12)},tono:{value:new ue(.92,1.04,1.16)}},f=Math.round(200*s),x=Math.round(f*o),w=new gn(1,1,f,x),A=document.createElement("canvas");A.width=f+1,A.height=x+1;let S=A.getContext("2d",{willReadFrequently:!0});S.drawImage(t.image,0,0,f+1,x+1);let E=S.getImageData(0,0,f+1,x+1).data,M=[],m=(xt,H)=>H*(f+1)+xt,b=(xt,H)=>E[(Math.min(x,Math.max(0,H))*(f+1)+Math.min(f,Math.max(0,xt)))*4+3]>4;for(let xt=0;xt<x;xt++)for(let H=0;H<f;H++)(b(H,xt)||b(H+1,xt)||b(H,xt+1)||b(H+1,xt+1))&&M.push(m(H,xt),m(H,xt+1),m(H+1,xt),m(H,xt+1),m(H+1,xt+1),m(H+1,xt));w.setIndex(M);let N=e.width,C=e.height,U=document.createElement("canvas");U.width=N,U.height=C;let Z=U.getContext("2d",{willReadFrequently:!0});Z.drawImage(e,0,0);let L=Z.getImageData(0,0,N,C).data,X=(xt,H,at)=>{xt=Math.min(N-1.001,Math.max(0,xt*N-.5)),H=Math.min(C-1.001,Math.max(0,H*C-.5));let tt=xt|0,pt=H|0,ct=xt-tt,mt=H-pt,it=(Bt,$t)=>at(($t*N+Bt)*4);return(it(tt,pt)*(1-ct)+it(tt+1,pt)*ct)*(1-mt)+(it(tt,pt+1)*(1-ct)+it(tt+1,pt+1)*ct)*mt},Y=(xt,H)=>X(xt,H,at=>(L[at]*256+L[at+1])/65535)*i.z,z=w.attributes.position,F=w.attributes.normal,J=new Float32Array(z.count),k=.006,O=new B;for(let xt=0;xt<z.count;xt++){let H=xt%(f+1)/f,at=Math.floor(xt/(f+1))/x,tt=k/o;z.setXYZ(xt,H-.5,(.5-at)*o-i.y[1],Y(H,at)-i.p[1]),O.set(-(Y(H+k,at)-Y(H-k,at))/(2*k),-(Y(H,at-tt)-Y(H,at+tt))/(2*k),1).normalize(),F.setXYZ(xt,O.x,O.y,O.z),J[xt]=X(H,at,pt=>L[pt+2]/255)}if(!l){let xt=new B,H=ct=>.5-xt.fromBufferAttribute(z,ct).dot(c)/u,at=new Set(M),tt=0,pt=0;for(let ct of at){let mt=H(ct);mt>.8&&mt<.87&&(tt+=xt.dot(d),pt++)}tt/=pt||1;for(let ct of at){let mt=Math.min(1,Math.max(0,(H(ct)-.74)/.12)),it=mt*mt*(3-2*mt),Bt=xt.dot(d);it<=0||(xt.addScaledVector(d,(tt-Bt)*it),z.setXYZ(ct,xt.x,xt.y,xt.z),O.fromBufferAttribute(F,ct).lerp(d,it*.85).normalize(),F.setXYZ(ct,O.x,O.y,O.z))}}if(w.setAttribute("aleta",new Ze(J,1)),l){let xt=new B,H=0,at=0;for(let tt of new Set(M)){let pt=.5-xt.fromBufferAttribute(z,tt).dot(c)/u;pt>.88&&pt<.96&&(H+=xt.dot(h),at++)}y.cola.value.set(3.2,H/(at||1))}let dt={value:0};r&&(y.dOcl=dt);let V=xt=>r?xt.replace("void main(){","varying vec2 vQ; void main(){").replace(/\}$/," vQ = W.xy; }"):xt,gt=V(fd),W=r?dd.replace("uniform sampler2D tex; uniform float t,",r.replace("varying vec2 vq;","")+" varying vec2 vQ; uniform float dOcl; uniform sampler2D tex; uniform float").replace("* ver; gl_FragColor","* ver * smoothstep(.10, .03, D(en(vQ, dOcl)) - dOcl); gl_FragColor"):dd,ot=nn({bruma:r?.78:.16,vertexShader:gt,fragmentShader:W,uniforms:y,transparent:!0,premultipliedAlpha:!0,side:We}),wt=new De(w,ot);wt.frustumCulled=!1;let Et=[];if(a){a.tex.colorSpace=rn,a.tex.anisotropy=4;let xt=a.tex.image.width,H=a.tex.image.height,at=(tt,pt,ct)=>new B(tt/i.w-.5,(.5-pt/i.h)*o-i.y[1],ct);for(let tt of a.lista){let[pt,ct,mt,it]=tt.caja,Bt=new gn(1,1,36,12),$t=Bt.attributes.position,Vt=Bt.attributes.uv,I=new Float32Array($t.count),de=Y(tt.raiz[0]/i.w,tt.raiz[1]/i.h)-i.p[1],Ht=tt.punta[0]-tt.raiz[0],Rt=tt.punta[1]-tt.raiz[1],rt=Ht*Ht+Rt*Rt;for(let zt=0;zt<$t.count;zt++){let T=pt+($t.getX(zt)+.5)*mt,v=ct+(.5-$t.getY(zt))*it,G=Math.min(1,Math.max(0,((T-tt.raiz[0])*Ht+(v-tt.raiz[1])*Rt)/rt)),ht=at(T,v,de+tt.fuera*(.1+G));I[zt]=G,$t.setXYZ(zt,ht.x,ht.y,ht.z),Vt.setXY(zt,(tt.en[0]+T-pt)/xt,1-(tt.en[1]+v-ct)/H),Bt.attributes.normal.setXYZ(zt,0,.45,.89)}Bt.setAttribute("aleta",new Ze(I,1));let be=new Me(0,0,0,.5),Ut=new De(Bt,nn({bruma:.78,vertexShader:V(Wx),fragmentShader:W,uniforms:Object.assign(Object.create(y),{tex:{value:a.tex},raiz:{value:at(tt.raiz[0],tt.raiz[1],de)},remo:{value:be}}),transparent:!0,premultipliedAlpha:!0,side:We,depthTest:!1,depthWrite:!1}));Ut.frustumCulled=!1,Ut.renderOrder=tt.orden,wt.add(Ut),Et.push({re:be,a:tt})}}let _t=su[n],Tt=Math.random()*6,Qt=1,Gt=0;function ie(xt,H,at=1,tt=0){Qt+=(at-Qt)*Math.min(1,H*1.6),Gt+=(tt-Gt)*Math.min(1,H*1.2);let pt=_t.f*6.2832*(.55+.45*Qt);Tt+=pt*H;let ct=6.2832/_t.lam,mt=_t.amp*(.25+.75*Qt),it=Rt=>{let rt=.16+.84*Math.pow(Math.max(0,Rt),1.45*_t.rig)-.55*Math.exp(-Math.pow((Rt-.26)/.2,2))*.16;return mt*rt*Math.sin(ct*Rt-Tt)},Bt=Rt=>{let rt=.16+.84*Math.pow(Math.max(0,Rt),1.45*_t.rig);return-mt*rt*pt*Math.cos(ct*Rt-Tt)},$t=Rt=>Gt*(Rt-.4)*(Rt-.4)+(_t.base||0)*Rt*Rt,Vt=0,I=1/Un,de=[];for(let Rt=Un;Rt>=0;Rt--){let rt=1-Rt*I,be=it(rt)+$t(rt),Ut=it(rt+.004)+$t(rt+.004),zt=-Math.atan((Ut-be)/.004);Rt<Un&&(Vt-=Math.cos(zt)*I),de[Rt]=[Vt,be,zt,Bt(rt)]}let Ht=de[Math.round(Un*.6)][0]-(.6-.5);for(let Rt=0;Rt<=Un;Rt++){let rt=de[Rt];p[Rt].set((rt[0]-Ht)*u,rt[1]*u,Math.cos(rt[2]),Math.sin(rt[2])),g[Rt].set(rt[3],0)}for(let{re:Rt,a:rt}of Et)Rt.set(rt.amp*(.6+.4*Qt),Tt*.5+(rt.desfase||0),rt.sesgo,rt.giro||.5);y.t.value=xt,wt.rotation.x=Math.sin(Tt+.6)*.018*Qt}return{malla:wt,u:y,dOcl:dt,nadar:ie,asp:o,get fase(){return Tt}}}var dl={cria:{w:1138,h:482,z:.3967,y:[-.0111,-.0071],p:[.4146,.1585]},explorador:{w:1204,h:625,z:.4695,y:[.0848,-.0158],p:[.4705,.2026]},cazador:{w:1187,h:600,z:.4122,y:[-.0659,-.015],p:[.4389,.1781]},depredador:{w:1159,h:604,z:.4604,y:[.0949,-.0278],p:[.4064,.1717]},gran_blanco:{w:1168,h:619,z:.4035,y:[.2212,-.015],p:[.3985,.1464]},ballena:{w:1154,h:465,z:.4847,y:[.0928,.022],p:[.3945,.1748]},alfa:{w:1176,h:637,z:.4744,y:[.1138,-.0128],p:[.4093,.1892]},orca:{w:1377,h:556,z:.34,y:[-.2864,.0135],p:[.2841,.1028]}};var Xx=n=>`attribute vec4 q; attribute float tipo; uniform vec3 sitio; uniform mat3 giro; uniform float esc, fase, fuerza, cola; varying vec3 vN; varying vec2 vP; varying float vb; ${n}
vec3 disco(float s, float c, float lado){ float a = abs(s), f = a * a, x0 = .43 - .10 * a - .47 * pow(a, 2.3) - .05 * smoothstep(.20, .0, a), x1 = -.50 + .36 * pow(a, .75) - .06 * a * (1. - a) * 4. * .5; float x = mix(x0, x1, c); // borde de adelante y de atras
  float th = 0., y = 0., z = 0., ds = a / 8.; for(int i = 0; i < 8; i++){ float k = (float(i) + .5) * ds; th = fuerza * (.16 + .94 * k) * sin(fase - 1.7 * k - .75 * c * k) + .10 * k + .10 * fuerza * k; y += sin(th) * ds; z += cos(th) * ds; }
  float g = (.115 * pow(1. - a, 1.5) + .020 * (1. - a)) * pow(c, .55) * pow(1. - c, .75) * 1.9; return vec3(x - .05 * y * a, y * 1.12 + cos(th) * g * lado * (lado > 0. ? 1. : .75) , (z * 1.12 - sin(th) * g * lado * .5) * sign(s)); }
vec3 punto(vec4 v){ if(tipo < .5) return disco(v.x, v.y, v.z);
  if(tipo < 1.5){ float k = v.x; return vec3(.385 + .20 * k, -.012 - .05 * k * k + v.z * .030 * (1. - .55 * k) , v.w * (.155 - .035 * k * k) + v.y * .016); } // cuernos de la cabeza
  float k = v.x; return vec3(-.47 - .85 * k, .03 * k * sin(cola - 2.2 * k) + v.y * .016 * (1. - .85 * k), .07 * k * sin(cola * .8 - 2.6 * k + 1.) + v.z * .016 * (1. - .85 * k)); } // cola fina
void main(){ vec3 p = punto(q); vec3 n = vec3(0., 1., 0.); if(tipo < .5){ float e = .012, sg = q.x < 0. ? -1. : 1.; vec3 a = disco(q.x + e * sg, q.y, q.z) - p, b = disco(q.x, min(.995, q.y + e), q.z) - disco(q.x, max(.005, q.y - e), q.z); n = normalize(cross(a, b) * sg * q.z + vec3(0., 1e-6, 0.)); }
  vb = tipo < .5 ? min(q.y, 1. - q.y) : .3; vN = giro * n; vec3 w = giro * p * esc; vP = sitio.xy + w.xy * (1. + w.z * .9); vec4 c = clip(sale(vP, sitio.z)); c.z = .75 - w.z; gl_Position = c; }`,qx=n=>`precision highp float; varying vec3 vN; varying vec2 vP; varying float vb; uniform vec3 sitio; uniform float ver, bruma; ${n}
void main(){ vec3 n = normalize(vN); float ar = smoothstep(-.15, 1., n.y), ca = pow(1. - abs(n.z), 2.5); vec3 k = mix(vec3(.004, .032, .070), vec3(.018, .105, .185), ar) + vec3(.03, .13, .20) * ca * smoothstep(.1, .9, n.y); // luz que baja de la superficie
  float a = ver * mix(.88, .50, bruma) * smoothstep(.06, .0, D(vP) - sitio.z); gl_FragColor = vec4(k * a, a); }`;function pd(n,t,e){let i=[],s=[],r=[],l=0;for(let E of[1,-1]){for(let M=0;M<=44;M++)for(let m=0;m<=14;m++){let b=M/44*2-1,N=.5-.5*Math.cos(m/14*Math.PI);i.push(Math.sign(b||1)*Math.pow(Math.abs(b),.9)*.995,N,E,0),s.push(0)}for(let M=0;M<44;M++)for(let m=0;m<14;m++){let b=l+M*15+m,N=b+14+1;r.push(b,N,b+1,b+1,N,N+1)}l=s.length}let c=(E,M,m)=>{l=s.length;for(let b=0;b<=m;b++)for(let N=0;N<6;N++){let C=N/6*6.2832;i.push(b/m,Math.cos(C),Math.sin(C),M),s.push(E)}for(let b=0;b<m;b++)for(let N=0;N<6;N++){let C=l+b*6+N,U=l+b*6+(N+1)%6;r.push(C,C+6,U,U,C+6,U+6)}};c(1,1,6),c(1,-1,6),c(2,0,16);let u=new He;u.setAttribute("position",new we(new Float32Array(s.length*3),3)),u.setAttribute("q",new we(i,4)),u.setAttribute("tipo",new we(s,1)),u.setIndex(r);let h={...n,sitio:{value:new B},giro:{value:new ae},esc:{value:.05},fase:{value:0},fuerza:{value:.6},cola:{value:0},ver:{value:1},bruma:{value:.4}},d=new De(u,nn({bruma:.7,...e,depthTest:!0,depthWrite:!0,vertexShader:Xx(t),fragmentShader:qx(t),uniforms:h,side:We}));d.frustumCulled=!1,d.renderOrder=-5;let p=new B,g=new B,y=new B,f=new Ce,x=new Ce,w=4.1,A=.7;function S(E,M,m,b,N){let C=.34+.4*Math.max(0,Math.sin(E*.13)*.6+Math.sin(E*.31+1)*.5+.45);A+=(C-A)*Math.min(1,M*.7);let U=6.2832*(.12+.11*A);h.fase.value+=U*M,h.cola.value+=M*1.3,h.fuerza.value=A,w+=M*(.055+.035*A);let Z=Math.cos(w),L=Math.sin(w),X=.16*Math.sin(w*2+1);p.set(-Math.sin(w)*1,X,Math.cos(w)*.62).normalize(),g.set(0,1,0),y.crossVectors(p,g).normalize(),g.crossVectors(y,p),f.makeBasis(p,g,y),x.makeRotationX(.42+.1*Math.sin(E*.17)),f.multiply(x),x.makeRotationX(-.46),f.premultiply(x),h.giro.value.setFromMatrix4(f);let Y=.5+.5*L,z=Math.sin(h.fase.value-.6)*-.05*A;h.esc.value=b/2.1*(.9+.22*Y),h.bruma.value=.58-.36*Y,h.sitio.value.set(m[0]+Z*m[2],m[1]+.014*Math.sin(w*2-.6)+z*h.esc.value-.012*L,.3),h.ver.value=N,d.visible=N>.01}return{m:d,nadar:S}}var Gr=9,md={transparent:!0,depthTest:!1,depthWrite:!1,blending:Fi,blendEquation:Xn,blendSrc:Nn,blendDst:Nn,blendSrcAlpha:zs,blendDstAlpha:Nn},ru={transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1},bi=`uniform sampler2D mapa; uniform float A, Z, tt, ds, t; uniform vec2 C, off, par; uniform vec4 marco;
float D(vec2 P){ return .12 + .88 * texture2D(mapa, clamp(vec2(P.x + .5, P.y * A + .5), .002, .998)).r; }
vec2 en(vec2 q, float d){ return (q - off - par * (d - ds)) * (1. - tt * d) / (Z * (1. - tt * ds)) + C; }
vec2 sale(vec2 P, float d){ return (P - C) * Z * (1. - tt * ds) / (1. - tt * d) + off + par * (d - ds); }
vec4 clip(vec2 q){ return vec4((q + marco.zw) / marco.xy * 2., 0., 1.); }`,$x="varying vec2 q; uniform vec4 marco; void main(){ q = position.xy * .5 * marco.xy - marco.zw; gl_Position = vec4(position.xy, 0., 1.); }",Yx=`precision highp float; varying vec2 q; uniform sampler2D foto; uniform float brillo, hondo, bruma, pasos, velo; uniform vec3 tinte; ${bi}
uniform vec4 zona[${Gr}]; uniform vec3 luz[${Gr}]; // zona: centro y radios; luz: encendido, resaltado, profundidad
${zi}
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
  for(int i = 0; i < ${Gr}; i++){ vec2 e = (P - zona[i].xy) / zona[i].zw; float mm = 1. - smoothstep(.55, 1.45, length(e)); mm *= (1. - smoothstep(.10, .26, abs(d - luz[i].z))) * smoothstep(.135, .19, d); enc = max(enc, mm * luz[i].x); res = max(res, mm * luz[i].y); }
  vec3 fria = L * vec3(.30, .62, 1.05) + vec3(.006, .022, .05); vec3 col = mix(fria * .86, c * vec3(.90, 1.04, 1.12) * 1.28, enc); col = mix(col, c * 1.05, .42 * (1. - enc));
  col += res * (pow(L, 1.4) * vec3(.35, .85, 1.25) + vec3(.012, .05, .09)) * (.8 + .2 * sin(t * 1.6));
  float lejos = 1. - smoothstep(.12, .5, d); col = mix(col, tinte, lejos * bruma * (1. - .55 * enc));
  float ang = P.x * A / max(.22, 1.32 - uv.y); float ray = pow(ns(vec2(ang * 11. + t * .045, t * .07)), 2.) * .7 + pow(ns(vec2(ang * 27. - t * .06, t * .09 + 4.)), 2.) * .3; ray *= smoothstep(.18, .92, uv.y); // rayos que entran por la superficie
  col += ray * vec3(.09, .25, .37) * (.40 + .60 * lejos) * (1. - hondo) * (1. - sup * .6);
  vec3 abismo = vec3(.027, .082, .169); col = mix(col, abismo * vec3(.85, 1.25, 1.45), smoothstep(1.0, 1.22, uv.y) * .8); col = mix(col, abismo * .55, smoothstep(.10, -.05, uv.y));
  col *= mix(1., .62, hondo); vec2 w = q * vec2(1., 1.1); col *= 1. - .30 * smoothstep(.30, .95, length(w)); col = mix(col * brillo, tinte * 1.15, velo); gl_FragColor = vec4(col, 1.);
}`,Zx=`attribute vec4 pd; attribute vec2 ld; attribute vec3 sig; attribute float s; varying float vs, vl, vd; varying vec2 P; uniform float ancho; ${bi}
void main(){ vec2 a = sale(pd.xy, pd.z), b = sale(sig.xy, sig.z), dir = normalize(b - a + 1e-6); a += vec2(-dir.y, dir.x) * ld.x * ancho; vs = s; vl = ld.x; vd = pd.z; P = pd.xy; gl_Position = clip(a); }`,Jx=`precision highp float; varying float vs, vl, vd; varying vec2 P; uniform float abierto, sel, ver; ${bi}
void main(){ float tapa = smoothstep(.10, .02, D(P) - vd); float on = 1. - smoothstep(abierto - .02, abierto + .02, vs), prox = (1. - on) * (1. - smoothstep(abierto + 1. - .02, abierto + 1.02, vs));
  float nuc = exp(-vl * vl * 34.), halo = exp(-vl * vl * 3.6), pul = pow(max(0., sin(vs * 7. - t * 1.7)), 18.); float raya = step(.45, fract(vs * 26. - t * .4 * prox)); float tramo = 1. - smoothstep(.0, 1.0, abs(vs - sel + .5) - .45);
  vec3 c = mix(vec3(.30, .50, .70), vec3(.25, .70, .95), on); float a = on * (nuc * .75 + halo * .20 + pul * halo * .8 + tramo * halo * .28) + prox * raya * (nuc * .9 + halo * .16) + (1. - on - prox) * raya * nuc * .34;
  c += on * nuc * .45; gl_FragColor = vec4(c * a * (.22 + .78 * tapa) * ver, 1.); }`,Kx=`attribute vec4 a, b; attribute vec2 d; uniform float px, vivo; varying float br; varying vec3 co; ${bi}
void main(){ vec2 P = a.xy + 0. * b.xy; float k = fract(d.x + t * d.y); P = mix(a.xy, b.xy, k); float dd = mix(a.z, b.z, k); br = smoothstep(0., .04, k) * smoothstep(1., .96, k) * vivo; co = d.y > 0. ? vec3(1., .93, .78) : vec3(1., .52, .30); gl_Position = clip(sale(P, dd)); gl_PointSize = px * b.w * Z; }`,jx="precision highp float; varying float br; varying vec3 co; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(co * (pow(max(0., 1. - r), 3.) * .42 + smoothstep(.30, .05, r) * .7) * br, 1.); }",Qx=`attribute vec4 grupo; attribute vec4 pez; varying float so, br; varying vec2 b0; uniform float vivo; ${bi}
vec2 ruta(float g, float s, vec4 G){ float dir = G.w; vec2 c = vec2(mod(s * .013 * dir + G.x + 1.6, 2.) - 1., G.y); c.y += .020 * sin(s * .13 + g * 9.) + .010 * sin(s * .29 + g * 3.); c.x += .016 * sin(s * .19 + g * 5.); return c; }
void main(){ float g = grupo.x * 7.; float s = t - pez.z; vec2 p = ruta(g, s, grupo), p2 = ruta(g, s + .25, grupo), v = normalize(p2 - p + 1e-6); float ab = 1. + .35 * sin(t * .17 + g); vec2 o = pez.xy * vec2(.056, .013) * ab * (1. + .25 * sin(t * .23 + pez.z * 2.)); o.y += o.x * .16 * sin(t * .11 + g); p += o + .0025 * vec2(sin(t * .7 + pez.w * 40.), cos(t * .5 + pez.w * 50.));
  float d = grupo.z, e = (.0026 + .0026 * pez.w * pez.w) * mix(.8, 1.5, d); b0 = position.xy; vec2 b = position.xy * vec2(1., .30 + .08 * sin(pez.w * 90.)); float ro = .78 + .22 * sin(t * .4 + pez.w * 30.); b.x *= ro; b.y += sin(t * (5. + pez.w * 3.) + pez.w * 60. + b0.x * 2.4) * .10 * (.6 - b0.x) * .5; vec2 q = p + (v * b.x + vec2(-v.y, v.x) * b.y) * e; br = pez.w; so = (.35 + .35 * pez.w) * vivo * smoothstep(-.99, -.8, p.x) * smoothstep(.99, .8, p.x); so *= smoothstep(.03, .0, D(p) - d); gl_Position = clip(sale(q, d)); }`,tv="precision highp float; varying float so, br; varying vec2 b0; void main(){ float x = b0.x, y = abs(b0.y); float cu = .62 * sqrt(max(0., 1. - pow(abs(x - .12) / .88, 2.))) * mix(1., .55, smoothstep(.1, -.7, x)); float co = smoothstep(-.62, -.98, x) * .55; float m = smoothstep(.16, -.16, y - max(cu, co)) * smoothstep(1., .85, abs(x)); vec3 k = mix(vec3(.030, .125, .215), vec3(.014, .070, .135), smoothstep(-.3, .4, b0.y)) * (1. + .5 * br); float a = m * so; gl_FragColor = vec4(k * a, a); }",ev=`uniform vec4 sitio; uniform vec2 tam; varying vec2 u; varying vec2 P; ${bi} void main(){ u = uv; float g = sitio.w; vec2 b = position.xy * tam; b = vec2(b.x * cos(g) - b.y * sin(g), b.x * sin(g) + b.y * cos(g)); P = sitio.xy + b; gl_Position = clip(sale(P, sitio.z)); }`,nv=`precision highp float; varying vec2 u; varying vec2 P; uniform sampler2D tex; uniform float ver, motor; uniform vec4 sitio; ${bi} void main(){ vec4 c = texture2D(tex, u); float v = c.a * ver * smoothstep(.06, .0, D(P) - sitio.z); vec3 k = c.rgb * vec3(.82, .95, 1.05); float r = distance(vec2(u.x, (u.y - .5) * .34 + .5), vec2(motor, .5)); vec3 lu = vec3(.12, .45, .95) * pow(max(0., 1. - r * 5.), 3.) * (.75 + .25 * sin(t * 9.)) * ver * smoothstep(.06, .0, D(P) - sitio.z); gl_FragColor = vec4(k * v + lu * .5, v); }`,iv=[[[[212,900],[262,868],[330,846],[430,833],[560,832],[700,840],[860,858],[1010,874],[1150,890],[1215,900]],17,2.9,.017],[[[1405,764],[1500,772],[1620,784],[1720,795]],9,2.2,.04],[[[1150,938],[1290,965],[1420,990],[1560,1016],[1700,1040],[1880,1072]],8,3.6,.034],[[[180,802],[300,806],[400,808],[520,806]],7,1.9,.03]],sv=[{caja:[674,350,370,120],en:[0,0],raiz:[1014,374],punta:[690,446],fuera:.07,orden:1,amp:.3,sesgo:.13},{caja:[934,452,150,100],en:[370,0],raiz:[1024,472],punta:[955,536],fuera:-.05,orden:-1,amp:.26,sesgo:.02,desfase:.35}];function gd(n,t){let e={t:{value:0},mapa:{value:null},A:{value:1.78},Z:{value:1},tt:{value:0},ds:{value:.3},C:{value:new yt},off:{value:new yt},par:{value:new yt},marco:{value:new Me(1,1,0,0)}},i={...e,foto:{value:null},brillo:{value:1},hondo:{value:0},bruma:{value:.2},velo:{value:0},pasos:{value:t?12:20},tinte:{value:new B(.02,.11,.21)},zona:{value:Array.from({length:Gr},()=>new Me)},luz:{value:Array.from({length:Gr},()=>new B(0,0,.3))},ancho:{value:.012},abierto:{value:0},sel:{value:0},ver:{value:1}},s={value:1},r=new es(-1,1,1,-1,0,1),a=new si,o=new si,l=new si,c=z=>(z.frustumCulled=!1,z);a.add(c(new De(new gn(2,2),nn({vertexShader:$x,fragmentShader:Yx,uniforms:i,depthTest:!1,depthWrite:!1}))));let u=c(new De(new He,nn({...md,linea:!0,vertexShader:Zx,fragmentShader:Jx,uniforms:i,side:We})));o.add(u);let h=t?5:8,d=t?40:70,p=new ns,g=(()=>{let z=7;return()=>(z=z*16807%2147483647)/2147483647})();p.setAttribute("position",new we([-1,-1,0,0,-1,0,1,-1,0,-1,1,0,0,1,0,1,1,0],3)),p.setIndex([0,1,3,1,4,3,1,2,4,2,5,4]);{let z=[],F=[],J=[.13,.055,.16,-.01,.2,.085,.03,.175];for(let k=0;k<h;k++)for(let O=0;O<d;O++){let dt=g()*6.283,V=Math.sqrt(g());z.push(k/7*1.37%2,J[k],[.16,.3,.14,.26,.2,.34,.17,.24][k],k%2?-1:1),F.push(Math.cos(dt)*V*(1+g()*.5),Math.sin(dt)*V,g()*1.4,g())}p.setAttribute("grupo",new ri(new Float32Array(z),4)),p.setAttribute("pez",new ri(new Float32Array(F),4))}l.add(c(new De(p,nn({...ru,vertexShader:Qx,fragmentShader:tv,uniforms:{...e,vivo:s},side:We}))));let y=new He,f=c(new Qi(y,nn({...md,vertexShader:Kx,fragmentShader:jx,uniforms:{...e,px:{value:1},vivo:s}})));l.add(f);let x=[{k:"nave1",w:.105,y:.075,d:.3,v:.0125,dir:1,t0:6,motor:.06,espera:34},{k:"nave2",w:.11,y:-.012,d:.33,v:.0105,dir:-1,t0:20,motor:.92,espera:41}].map(z=>{let F={...e,tex:{value:null},sitio:{value:new Me(9,0,z.d,0)},tam:{value:new yt(z.w,z.w*.3)},ver:{value:0},motor:{value:z.motor}},J=c(new De(new gn(1,1),nn({...ru,vertexShader:ev,fragmentShader:nv,uniforms:F})));return J.visible=!1,l.add(J),{...z,m:J,uu:F}}),w=pd(e,bi,ru),A=null,S=new si().add(w.m),E=new es(-.5,.5,.5,-.5,-5,5);(async()=>{let[z,F,J,k,O]=await Promise.all([n("nave1.webp"),n("nave2.webp"),n("ballena.webp"),n("vol-orca.png"),n("ballena-aletas.webp")]);[z,F].forEach((dt,V)=>{dt.colorSpace=rn,x[V].uu.tex.value=dt,x[V].uu.tam.value.y=x[V].w*dt.image.height/dt.image.width,x[V].m.visible=!0}),A=hl("orca",J,k.image,dl.orca,t?.5:.8,`${bi} varying vec2 vq;`,{tex:O,lista:sv}),Object.assign(A.u,e,{cauE:{value:.16},brillo:{value:.98}}),A.u.tono.value.setRGB(.88,.98,1.04),A.u.sat.value=.82,S.add(A.malla)})().catch(()=>{});let M=11,m=()=>(M=M*16807%2147483647)/2147483647,b={},N=null,C=[],U=12;async function Z(z,F,J){b[z]||(b[z]=Promise.all([n(z==="alto"?"ciudad-movil.webp":"ciudad.webp"),n(z==="alto"?"mapa-movil.png":"mapa.png")]));let[k,O]=await b[z];for(let it of[k,O])it.colorSpace=rn,it.generateMipmaps=!1,it.minFilter=sn;i.foto.value=k,e.mapa.value=O;let dt=e.A.value=k.image.width/k.image.height,V=document.createElement("canvas");V.width=O.image.width,V.height=O.image.height;let gt=V.getContext("2d",{willReadFrequently:!0});gt.drawImage(O.image,0,0);let W=gt.getImageData(0,0,V.width,V.height).data,ot=(it,Bt)=>.12+.88*W[(Math.max(0,Math.min(V.height-1,Bt*V.height|0))*V.width+Math.max(0,Math.min(V.width-1,it*V.width|0)))*4]/255;N=F,C=J.map((it,Bt)=>{let $t=F[it],Vt={x:$t.x-.5,y:(.5-$t.y)/dt,d:ot($t.x,$t.y)};return i.zona.value[Bt].set(Vt.x,Vt.y,$t.rx,$t.ry/dt),i.luz.value[Bt].z=Vt.d,Vt});let wt=new Ds(C.slice(0,8).map(it=>new B(it.x,it.y,it.d*.4)),!1,"centripetal"),Et=60,_t=[],Tt=[],Qt=[],Gt=[],ie=[],xt=it=>{let Bt=wt.getPoint(Math.min(1,Math.max(0,it/(Et*7))));return[Bt.x,Bt.y-.012*Math.sin(Math.PI*(it/Et%1)),Bt.z/.4]};for(let it=0;it<=Et*7;it++){let Bt=xt(it),$t=it<Et*7?xt(it+1):xt(it).map((Vt,I)=>2*Vt-xt(it-1)[I]);for(let Vt of[-1,1])_t.push(...Bt,1),Tt.push(...$t),Qt.push(Vt,0),Gt.push(it/Et);if(it<Et*7){let Vt=it*2;ie.push(Vt,Vt+1,Vt+2,Vt+1,Vt+3,Vt+2)}}let H=u.geometry;H.setAttribute("position",new we(new Float32Array(Gt.length*3),3)),H.setAttribute("pd",new we(_t,4)),H.setAttribute("sig",new we(Tt,3)),H.setAttribute("ld",new we(Qt,2)),H.setAttribute("s",new we(Gt,1)),H.setIndex(ie);let at=it=>z==="alto"?(it-824)/675-.5:it/1920-.5,tt=it=>(.5-it/1080)/dt,pt=[],ct=[],mt=[];for(let[it,Bt,$t,Vt]of iv){let I=it.map((Ht,Rt)=>Rt?Math.hypot(Ht[0]-it[Rt-1][0],Ht[1]-it[Rt-1][1]):0),de=I.reduce((Ht,Rt)=>Ht+Rt,0);it.slice(1).forEach((Ht,Rt)=>{let rt=it[Rt],be=Math.max(1,Math.round(Bt*I[Rt+1]/de));for(let Ut=0;Ut<be;Ut++)for(let zt of[1,-1])pt.push(at(rt[0]),tt(rt[1])+zt*.0011,ot(at(rt[0])+.5,rt[1]/1080),0),ct.push(at(Ht[0]),tt(Ht[1])+zt*.0011,ot(at(Ht[0])+.5,Ht[1]/1080),$t),mt.push((Ut+m())/be,zt*Vt*de/I[Rt+1]/1.6)})}y.setAttribute("position",new we(new Float32Array(pt.length/4*3),3)),y.setAttribute("a",new we(pt,4)),y.setAttribute("b",new we(ct,4)),y.setAttribute("d",new we(mt,2)),f.material.uniforms.px.value=1}let L=(z,F)=>{let J=e.Z.value*(1-e.tt.value*e.ds.value)/(1-e.tt.value*F);return[(z.x-e.C.value.x)*J+e.off.value.x+e.par.value.x*(F-e.ds.value),(z.y-e.C.value.y)*J+e.off.value.y+e.par.value.y*(F-e.ds.value),J]},X=z=>{let F=C[z];if(!F)return{x:0,y:0};let[J,k]=L(F,F.d),O=e.marco.value;return{x:(J+O.z)/O.x+.5,y:.5-(k+O.w)/O.y}};function Y(z,F,J){e.t.value=z;let k=e.A.value<1;s.value=Math.max(0,1-i.hondo.value*1.3)*(1-i.velo.value),f.material.uniforms.px.value=J;for(let O of x){let dt=1.5/O.v/10+O.espera,V=(z+O.t0)%dt*O.v*10*(k?1.3:1),gt=-.62+V*1;O.uu.sitio.value.set(O.dir*(gt*(k?1.4:1)),O.y/(k?.62:1)*1+Math.sin(z*.5+O.t0)*.0016+Math.sin(V*3)*.006*O.dir,O.d,Math.sin(z*.35+O.t0)*.012+Math.cos(V*3)*.02),O.uu.tam.value.x=O.w*(k?1.7:1),O.uu.tam.value.y=O.uu.tam.value.x*(O.uu.tex.value?O.uu.tex.value.image.height/O.uu.tex.value.image.width:.3),O.uu.ver.value=s.value*(Math.abs(O.uu.sitio.value.x)<.6?1:0)||0}if(w.nadar(z,F,k?[.15,.345,.23]:[.27,.15,.15],k?.27:.125,s.value),A){let O=k?.62:.345,dt=.0135*(k?1.5:1),V=152;U+=F;let gt=U%V,W=-.5-O*.62+gt*dt,ot=(k?.305:.152)+Math.sin(gt*.055+.6)*.016-gt*22e-5,wt=.36,[Et,_t,Tt]=L({x:W,y:ot},wt);A.nadar(z,F,.95+.15*Math.sin(z*.11),.1*Math.sin(z*.07)),A.malla.position.set(Et,_t,0),A.malla.scale.setScalar(O*Tt),A.malla.rotation.z=.06+Math.cos(gt*.055+.6)*.035,A.malla.rotation.y=-.08+.06*Math.sin(z*.09),A.dOcl.value=wt,A.u.ver.value=s.value,A.u.velo.value=.2,A.u.agua.value.setRGB(.035,.2,.36),A.malla.visible=W<.5+O*.7&&s.value>.01;let Qt=e.marco.value;E.left=-Qt.x/2-Qt.z,E.right=Qt.x/2-Qt.z,E.top=Qt.y/2-Qt.w,E.bottom=-Qt.y/2-Qt.w,E.updateProjectionMatrix()}}return{u:i,usar:Z,proyecta:X,anima:Y,lugar:z=>N[z],salta:z=>{U=z},listo:()=>!!A,pinta(z,F){z.render(a,r),s.value>.01&&(z.render(l,r),z.clearDepth(),z.render(S,E)),F&&z.render(o,r)}}}function vd(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new He;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(e){let u=0,h=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=xd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let p=[];for(let y=0;y<a[u].length;++y)p.push(a[u][y][d]);let g=xd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function xd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?yn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Ze(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,p=u.count;d<p;d++)for(let g=0;g<e;g++){let y=u.getComponent(d,g);o.setComponent(d+h,g,y)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var rv=new Float64Array(1),i1=new Int32Array(rv.buffer);var av=(n,t,e)=>n+(t-n)*e,Zs=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),fl=Math.PI,_d={transparent:!0,depthWrite:!1,blending:Fi,blendEquation:Xn,blendSrc:Nn,blendDst:Nn,blendSrcAlpha:zs,blendDstAlpha:Nn},Hr=-.6,Zt=-2.7;var bd=(n,t=0)=>(n=n.index?n.toNonIndexed():n,n.deleteAttribute("uv"),(t||!n.attributes.normal)&&n.computeVertexNormals(),n.setAttribute("em",new Ze(new Float32Array(n.attributes.position.count).fill(t),1)),n),ee=(n,t,e,i,s,r,a=0,o=0,l=0)=>bd(new Ii(n,t,e).rotateZ(a).rotateY(l).translate(i,s,r),o),ls=(n,t,e,i,s,r=0)=>{let a=new Ns(n.map(o=>new yt(...o)));return bd(new wr(a,{depth:t,bevelSize:.012,bevelThickness:.012,bevelSegments:1}).translate(e,i,s-t/2),r)},Jt=Hr,ov={gratis:{P:1.55,alto:1.9,luz:"#a9dcff",b:()=>[ee(.05,2.6,.16,0,Jt+1.3,Zt),ee(1.55,.1,.22,0,Jt+.05,Zt),ee(1.55,.012,.03,0,Jt+.115,Zt+.12,0,1),ee(1.55,.06,.2,0,Jt+1.62,Zt),ee(.018,.9,.02,.06,Jt+.9,Zt+.09,0,.8)]},cria:{P:1.45,alto:1.9,luz:"#8CCCF4",b:()=>[ls([[-.05,0],[.05,0],[.03,1.35],[.34,2.3],[.22,2.3],[-.05,1.42]],.16,0,Jt,Zt),ee(1.45,.09,.2,0,Jt+.045,Zt),ee(1.45,.012,.03,0,Jt+.105,Zt+.11,0,1),ee(.016,1.1,.02,0,Jt+.72,Zt+.1,0,.9),ee(.02,1.8,.04,.72,Jt+.9,Zt)]},explorador:{P:2.3,alto:1.5,luz:"#6fc0f2",b:()=>[ee(.13,1.9,.3,0,Jt+.95,Zt),ee(2.3,.2,.34,0,Jt+.1,Zt),ee(2.3,.34,.5,0,Jt+1.55,Zt+.06),ee(2.3,.012,.03,0,Jt+1.375,Zt+.3,0,1),ee(2.3,.012,.03,0,Jt+.21,Zt+.18,0,1),ee(2.3,.022,.05,0,Jt+.62,Zt),ee(2.3,.022,.05,0,Jt+1.02,Zt),ee(.5,.05,.06,1.15,Jt+.3,Zt+.16,0,.5)]},cazador:{P:.92,alto:3,luz:"#5cb9f0",b:()=>[ls([[-.045,0],[.035,0],[.62,2.9],[.57,2.9]],.22,0,Jt,Zt),ee(.012,2,.02,.27,Jt+1.25,Zt+.13,-.2,1),ee(.92,.07,.24,0,Jt+.035,Zt),ee(.92,.01,.03,0,Jt+.085,Zt+.13,0,.8)]},depredador:{P:2.05,alto:1.7,luz:"#4bb1ec",b:()=>[ls([[-.27,0],[.27,0],[.2,.28],[.16,1.5],[.3,1.85],[-.3,1.85],[-.16,1.5],[-.2,.28]],.5,0,Jt,Zt+.02),ee(2.05,.36,.6,0,Jt+1.98,Zt),ee(2.05,.24,.46,0,Jt+.12,Zt),ee(.022,.95,.02,-.07,Jt+.92,Zt+.29,0,.9),ee(.022,.95,.02,.07,Jt+.92,Zt+.29,0,.9),ee(.05,1.6,.12,1.02,Jt+.9,Zt),...[.42,.72,1.02,1.32].map(n=>ee(.045,.045,.04,.125,Jt+n,Zt+.28)),...[.42,.72,1.02,1.32].map(n=>ee(.045,.045,.04,-.125,Jt+n,Zt+.28))]},gran_blanco:{P:2,alto:2.8,luz:"#a4dbff",b:()=>{let n=Math.hypot(1,1.45),t=Math.atan2(1.45,1);return[ee(n,.035,.07,-.5,Jt+.8,Zt,t),ee(n,.035,.07,.5,Jt+.8,Zt,-t),ee(n,.035,.07,-.5,Jt+2.25,Zt,-t),ee(n,.035,.07,.5,Jt+2.25,Zt,t),ee(2,.04,.08,0,Jt+1.525,Zt),ee(2,.1,.2,0,Jt+.05,Zt),ee(2,.012,.03,0,Jt+.115,Zt+.11,0,1),ee(2,.008,.02,0,Jt+1.525,Zt+.05,0,.7),ee(.05,3,.1,-1,Jt+1.5,Zt)]}},ballena:{P:3.1,alto:3.2,luz:"#3f9fe0",b:()=>[ls([[-.17,0],[.17,0],[.12,1.6],[.6,3.2],[.38,3.2],[-.06,1.75]],.5,0,Jt,Zt),ls([[-.17,0],[.17,0],[.06,1.75],[-.38,3.2],[-.6,3.2],[-.12,1.6]],.34,1.55,Jt,Zt-.5),ee(3.1,.13,.5,0,Jt+.065,Zt),ee(3.1,.014,.03,0,Jt+.145,Zt+.26,0,1),ee(.02,1.4,.02,0,Jt+.95,Zt+.27,0,.8)]},alfa:{P:1.75,alto:2.3,luz:"#36A9E8",b:()=>[ls([[-.42,0],[.42,0],[.05,.98],[-.05,.98]],.5,0,Jt,Zt),ls([[-.5,2.45],[.5,2.45],[.05,1.22],[-.05,1.22]],.5,.875,Jt,Zt),ee(1.75,.08,.6,0,Jt+.04,Zt),ee(1.75,.014,.03,0,Jt+.09,Zt+.32,0,1),ee(1.75,.6,.6,0,Jt+2.72,Zt),ee(.012,.55,.02,0,Jt+.45,Zt+.27,0,.8)]},lab:{P:1.2,alto:1.8,luz:"#8CCCF4",b:()=>[ee(.03,2.4,.1,0,Jt+1.2,Zt),ee(1.2,.16,.3,0,Jt+.08,Zt),ee(1.2,.012,.03,0,Jt+.17,Zt+.16,0,1),ee(.62,.36,.04,.6,Jt+.52,Zt+.16),ee(.54,.008,.02,.6,Jt+.4,Zt+.19,0,.8),ee(.4,.008,.02,.53,Jt+.48,Zt+.19,0,.6),ee(.47,.008,.02,.565,Jt+.56,Zt+.19,0,.6),ee(1.2,.05,.2,0,Jt+1.72,Zt)]}},pl="uniform vec3 agua; uniform float abre, t; uniform vec2 niebla; vec3 mar(vec3 c, vec3 W){ float f = 1. - exp(-max(0., cameraPosition.z - W.z - niebla.x) * niebla.y); vec3 a = agua * (.72 + .55 * smoothstep(-.6, 2.2, W.y)); return mix(c, a, clamp(f, 0., 1.)) * mix(.40, 1., abre); }",lv="attribute float em; attribute float ix; uniform float P, avance, total; varying vec3 vN, vW; varying float vE, vx; void main(){ vec3 p = position; float x = mod(ix * P - avance + total * .5, total) - total * .5; p.x += x; vx = x; vN = normal; vE = em; vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }",cv=`precision highp float; varying vec3 vN, vW; varying float vE, vx; uniform vec3 luz; ${pl} ${zi} ${ul}
void main(){ vec3 N = normalize(vN); float pr = clamp(abre * 1.6 - abs(vx) * .10, 0., 1.); float arr = max(0., N.y), lat = abs(N.x), fr = max(0., N.z);
  float ve = ns(vW.xy * vec2(7., 2.2)) * .5 + ns(vW.xy * 23.) * .3; vec3 b = vec3(.066, .150, .235) * (.66 + .5 * ve); vec3 col = b * (.72 * fr * (.65 + .5 * smoothstep(-.6, 1.6, vW.y)) + 1.7 * arr + 1.25 * lat * (.55 + .45 * sign(N.x)));
  col += luz * lat * .15 * (.4 + .6 * smoothstep(-.6, 1.4, vW.y)); col += luz * exp(-max(0., vW.y - ${Hr.toFixed(2)}) * 5.) * .10 * fr * pr;
  float ca = cau(vec2(vW.x * 1.5 + avanceV(), vW.y * 1.5 + vW.z), t); col += luz * ca * (.12 * fr + .30 * arr) * smoothstep(-.7, .9, vW.y + .3); col = mix(col, luz * (.35 + .95 * pr), vE); gl_FragColor = vec4(mar(col, vW), 1.); }`.replace("avanceV()","avance").replace("uniform vec3 luz;","uniform vec3 luz; uniform float avance;"),yd="varying vec3 vW; void main(){ vec4 W = modelMatrix * vec4(position, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }",uv=`precision highp float; varying vec3 vW; uniform sampler2D foto; uniform float avance, corre, P, sombra; uniform vec4 vista; uniform vec3 luz; uniform vec2 sitio; ${pl} ${zi} ${ul}
void main(){ vec2 p = vec2(vW.x + avance, vW.z); vec3 V = normalize(vW - cameraPosition); float on = ns(vec2(p.x * 9., p.y * 5. + t * .1)) - .5, k = (${Zt.toFixed(2)} - vW.z) / V.z; vec3 R = vec3(V.x, -V.y, V.z); vec3 H = vW + R * k; H.x += on * .10; H.y += on * .22;
  vec2 u = vec2(H.x * vista.y + vista.x + corre, H.y * vista.w + vista.z); vec3 re = texture2D(foto, vec2(u.x, clamp(u.y, .02, .98))).rgb * vec3(.55, .95, 1.25); float fre = .16 + .84 * pow(1. - max(0., -V.y), 3.); float ban = exp(-pow((H.y - ${(Hr+.11).toFixed(2)}) * 16., 2.));
  float ju = smoothstep(.985, 1., abs(fract(p.x / P * 2.) * 2. - 1.)) + smoothstep(.988, 1., abs(fract(p.y / 1.1) * 2. - 1.)); vec3 b = vec3(.022, .055, .095) * (.75 + .5 * ns(p * 3.)) * (1. - .55 * min(1., ju));
  float ca = cau(p * 1.35, t); float so = exp(-dot((vW.xz - sitio) * vec2(1.7, 3.4), (vW.xz - sitio) * vec2(1.7, 3.4))) * sombra; vec3 col = b + re * fre * .55 + luz * ban * .55 * fre * abre; col += luz * ca * .20 * (1. - .75 * so); col *= 1. - .55 * so; gl_FragColor = vec4(mar(col, vW), 1.); }`,hv=`precision highp float; varying vec3 vW; uniform sampler2D foto; uniform float corre, avance; uniform vec4 vista; uniform vec3 luz; ${pl} ${zi}
void main(){ vec2 u = vec2(vW.x * vista.y + vista.x + corre, (vW.y - ${Hr.toFixed(2)}) * vista.w + vista.z); u.x += (ns(vec2(vW.x * 3., vW.y * 4. + t * .2)) - .5) * .002; vec3 c = texture2D(foto, clamp(vec2(u.x, u.y), .003, .997)).rgb; float L = dot(c, vec3(.3, .55, .15)); c = mix(vec3(L) * vec3(.5, .95, 1.35), c, .62) * vec3(.72, 1., 1.12);
  float an = (vW.x + 1.) / (4.2 - vW.y); float ray = pow(ns(vec2(an * 13. + t * .05, t * .07)), 2.) * smoothstep(-.6, 2., vW.y); c = c * 1.02 + ray * vec3(.10, .26, .38) * .75; vec3 a = agua * (.72 + .55 * smoothstep(-.6, 2.2, vW.y)); gl_FragColor = vec4(mix(c, a, .30) * mix(.62, 1., abre), 1.); }`,dv="attribute float ix; uniform float P, avance, total; varying vec2 v; varying float vx; void main(){ v = uv; vec3 p = position; float x = mod(ix * P * 1.31 - avance * .82 + total * .5, total) - total * .5; vx = x; p.x += x; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",fv=`precision highp float; varying vec2 v; varying float vx; uniform float t, abre; uniform vec3 luz; ${zi} void main(){ float a = pow(max(0., sin(v.x * 3.1416)), 2.) * pow(v.y, 1.4) * (.35 + .9 * ns(vec2(v.x * 7. + vx * 3., t * .13)) * ns(vec2(v.x * 15. - t * .1, vx))); gl_FragColor = vec4(luz * a * .17 * (.25 + .75 * abre), 1.); }`,pv="attribute float s; uniform float px, avance, t, foco; varying float a; void main(){ vec3 p = position; p.x = mod(p.x - avance * 1. + 5., 10.) - 5.; p.y += .05 * sin(t * .5 + s * 40.); p.y = mod(p.y - t * .012 * s + .7, 2.6) - .7; vec4 m = viewMatrix * vec4(p, 1.); float d = -m.z, b = abs(d - foco); gl_PointSize = px * (.010 + .006 * s + b * .0085) / d; a = (.30 + .5 * s) / (1. + b * b * 5.) * smoothstep(.3, .9, d) * smoothstep(5., 3.6, abs(p.x)); gl_Position = projectionMatrix * m; }",mv="precision highp float; varying float a; uniform float abre; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.50, .78, .95) * smoothstep(1., .25, r) * a * mix(.35, 1., abre), 1.); }",gv=`attribute vec4 f; uniform float t, avance, aba, esc; uniform vec3 cen; varying vec3 vN, vW; varying float vs, vb;
vec3 cam(float s){ return vec3(.52 * sin(s * .30) + .10 * sin(s * .67 + 1.), .13 * sin(s * .43 + .6) + .04 * sin(s * 1.0), .50 * cos(s * .30) - .10); }
void main(){ float s = t * .8 - f.w * 1.25; vec3 c = cam(s), d = normalize(cam(s + .06) - c + vec3(.05, 0., 0.)); d.y *= .7; d = normalize(d); vec3 l = normalize(cross(vec3(0., 1., 0.), d)), u = cross(d, l); float ap = aba * (1. + .30 * sin(t * .37)); vec3 o = f.xyz * vec3(.33, .23, .30) * ap + .012 * vec3(sin(t * 1.3 + f.w * 50.), sin(t * 1.1 + f.w * 70.), cos(t * 1.2 + f.w * 60.));
  vec3 p = position; float w = sin(p.x * 3.2 - t * (11. + f.w * 4.) + f.w * 90.) * .16 * (.55 - p.x); p.z += w; float e = esc * (.75 + .5 * fract(f.w * 17.)); vec3 W = cen + c + l * o.x + u * o.y + d * o.z + (d * p.x + u * p.y + l * p.z) * e; vec3 n = normal; vN = normalize(d * n.x + u * n.y + l * n.z); vW = W; vs = p.x; vb = p.y; gl_Position = projectionMatrix * viewMatrix * vec4(W, 1.); }`,xv=`precision highp float; varying vec3 vN, vW; varying float vs, vb; ${pl} void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); if(dot(N, V) < 0.) N = -N; float lo = smoothstep(.12, -.10, vb); vec3 b = mix(vec3(.020, .095, .165), vec3(.24, .47, .62), lo * .75); float br = pow(max(0., dot(reflect(-V, N), normalize(vec3(.1, 1., .35)))), 9.); vec3 c = b * (.45 + .75 * max(0., N.y) + .25 * abs(N.z)) + vec3(.55, .80, .95) * br * .55; c = mix(c, vec3(.02), smoothstep(.03, .02, length(vec2(vs - .36, vb - .02)))); gl_FragColor = vec4(mar(c, vW), 1.); }`;function vv(){let n=[],i=[],s=[];for(let o=0;o<=9;o++){let l=o/9,c=.5-l*.82,u=Math.pow(Math.sin(fl*Math.min(1,.06+l*.9)),.8)*.135;for(let h=0;h<8;h++){let d=h/8*2*fl;i.push(c,Math.sin(d)*u,Math.cos(d)*u*.46)}}for(let o=0;o<9;o++)for(let l=0;l<8;l++){let c=o*8+l,u=o*8+(l+1)%8;s.push(c,c+8,u,u,c+8,u+8)}let r=i.length/3;i.push(-.29,0,0,-.5,.15,0,-.42,0,0,-.5,-.15,0,.1,.125,0,-.12,.1,0,-.1,.185,0),s.push(r,r+1,r+2,r,r+2,r+3,r+4,r+6,r+5);let a=new He;return a.setAttribute("position",new we(i,3)),a.setIndex(s),a.computeVertexNormals(),a}function Md(n,t){let e=new si,i=new mn(33,1,.05,60),s={t:{value:0},abre:{value:1},avance:{value:0},corre:{value:0},agua:{value:new ue(.028,.135,.245)},niebla:{value:new yt(2.1,.16)},luz:{value:new ue("#8CCCF4")},foto:{value:null},vista:{value:new Me(.5,.085,.3,.19)},P:{value:1.5},total:{value:20}},r=V=>(V.frustumCulled=!1,V),a=V=>new ri(Float32Array.from({length:V},(gt,W)=>W),1),o=(V,gt)=>{let W=new ns;W.index=V.index;for(let ot in V.attributes)W.setAttribute(ot,V.attributes[ot]);return W.setAttribute("ix",a(gt)),W.instanceCount=gt,W},l=r(new De(new gn(26,9),nn({uniforms:s,vertexShader:yd,fragmentShader:hv,depthWrite:!1})));l.position.set(0,2.6,Zt-1.2),l.renderOrder=-2,e.add(l);let c=r(new De(new gn(26,9).rotateX(-fl/2),nn({uniforms:{...s,sombra:{value:1},sitio:{value:new yt}},vertexShader:yd,fragmentShader:uv})));c.position.set(0,Hr,1),e.add(c);let u=nn({uniforms:s,vertexShader:lv,fragmentShader:cv}),h={},d=V=>h[V]||(h[V]=(()=>{let gt=ov[V],W=Math.min(24,Math.ceil(15/gt.P)),ot=r(new De(o(vd(gt.b()),W),u));return ot.visible=!1,e.add(ot),{m:ot,n:W,...gt}})()),p=9,g=o(new gn(.62,4.6,1,1).applyMatrix4(new Ce().makeShear(0,0,.28,0,0,0)).translate(.2,1.35,-.9),p),y=r(new De(g,nn({..._d,uniforms:s,vertexShader:dv,fragmentShader:fv,side:We})));y.renderOrder=1,e.add(y);let f=t?150:320,x=new He,w=new Float32Array(f*3),A=new Float32Array(f);for(let V=0;V<f;V++)w.set([Math.random()*10-5,Math.random()*2.6-.7,Math.random()*3.6-1.9],V*3),A[V]=Math.random();x.setAttribute("position",new Ze(w,3)),x.setAttribute("s",new Ze(A,1));let S=r(new Qi(x,nn({..._d,uniforms:{...s,px:{value:800},foco:{value:2.4}},vertexShader:pv,fragmentShader:mv})));S.renderOrder=6,e.add(S);let E=t?90:170,M=o(vv(),E),m=new Float32Array(E*4);for(let V=0;V<E;V++){let gt,W,ot;do gt=Math.random()*2-1,W=Math.random()*2-1,ot=Math.random()*2-1;while(gt*gt+W*W+ot*ot>1);m.set([gt,W,ot,Math.random()],V*4)}M.setAttribute("f",new ri(m,4));let b=r(new De(M,nn({bruma:.3,uniforms:{...s,aba:{value:1},esc:{value:.085},cen:{value:new B}},vertexShader:gv,fragmentShader:xv,side:We})));b.visible=!1,e.add(b);let N={gratis:[.34,.08,.32,.185,"#0a3a5c"],cria:[.62,.085,.3,.19,"#093657"],explorador:[.4,-.085,.3,.185,"#083452"],cazador:[.58,.078,.34,.17,"#07304f"],depredador:[.66,-.08,.26,.18,"#072c4a"],gran_blanco:[.6,.066,.36,.15,"#08304f"],ballena:[.46,.07,.3,.155,"#062743"],alfa:[.42,-.074,.28,.165,"#05213b"],lab:[.64,.082,.22,.19,"#07304c"]},C={cria:.96,explorador:1,cazador:1.04,depredador:1.02,gran_blanco:1.1,ballena:1.22,alfa:1.26},U={},Z=null,L=null,X=1,Y=1,z=null,F=null,J=null,k=1,O={x:-2.4,vx:0,y:0,esp:1,vel:1,ars:0};async function dt(V){if(U[V])return U[V];let[gt,W]=await Promise.all([n(`tib-${V}.webp`),n(`vol-${V}.png`)]),ot=hl(V,gt,W.image,dl[V],t?.62:1);return ot.malla.visible=!1,ot.malla.renderOrder=3,ot.u.agua.value.setRGB(.028,.135,.245),ot.u.niebla.value.set(2.2,.22),e.add(ot.malla),U[V]=ot}return{c:s,est:O,get tib(){return L},async prepara(V){if(d(V.id),!s.foto.value){let gt=await n("lejos.webp");gt.colorSpace=rn,s.foto.value=gt}V.animal&&await dt(V.animal)},async entrar(V,gt){await this.prepara(V);for(let W in h)h[W].m.visible=!1;Z=d(V.id),Z.m.visible=!0,s.P.value=Z.P,s.total.value=Z.n*Z.P,s.luz.value.set(Z.luz);{let W=N[V.id];s.vista.value.set(...W.slice(0,4));let ot=new ue;ot.setStyle(W[4],Hn),s.agua.value.copy(ot),V.animal&&U[V.animal].u.agua.value.copy(ot)}for(let W in U)U[W].malla.visible=!1;L=V.animal?U[V.animal]:null,L&&(L.malla.visible=!0,L.u.escan.value=V.id==="lab"?1:0,L.tam=C[V.animal]||1,L.id=V.animal),b.visible=V.id==="gratis",O.x=-2.7,J=null,O.fuerza=1.25,O.sala=V.id,k=gt?1:0,s.abre.value=k,L&&(L.u.luzT.value=gt?1:0)},abrir(V){k=V?1:0},abierto:()=>s.abre.value,tam(V,gt,W){X=V,Y=gt,i.aspect=V/gt,S.material.uniforms.px.value=gt*W,J=null},cuadro(V,gt,W,ot,wt){if(W&&W.w&&(z=W),!z||!Z)return;F||(F={...z});for(let mt of["x","y","w","h"])F[mt]=Math.abs(F[mt]-z[mt])>400?z[mt]:Zs(F[mt],z[mt],gt,5);O.ars=Zs(O.ars,ot,gt,2.2);let Et=O.ars,_t=Z.alto,Tt=L?L.tam:.95,Qt=Math.tan(i.fov*fl/360),Gt=1.1*Tt/(2*Qt*i.aspect*F.w/X),ie=.8*Tt/(2*Qt*F.h/Y),xt=Math.min(5.2,Math.max(1.55,Gt,ie))*av(1,.92,Et);J=J||xt,J=Zs(J,xt,gt,4);let H=((F.x+F.w/2)/X*2-1)*(1-Et),at=(1-(F.y+F.h/2)/Y*2)*(1-Et*.5);i.position.set(wt.x*.16,-.21-wt.y*.07+Et*.16,J),i.lookAt(wt.x*.04,.035+Et*.05,0),i.updateProjectionMatrix(),i.projectionMatrix.elements[8]=-H,i.projectionMatrix.elements[9]=-at,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),s.niebla.value.x=J-.35,S.material.uniforms.foco.value=J,s.t.value=V,s.abre.value=Zs(s.abre.value,k,gt,1.1),l.position.x=c.position.x=0;let tt=L?su[L.id]:{f:.5},pt=L?.8+.3*Math.sin(V*.23)*Math.sin(V*.37+1)+.12*Math.sin(V*.9):.7,ct=tt.f*.62*Tt*(.45+.55*pt)*(1-.55*Et);if(O.vel=Zs(O.vel,ct,gt,1.4),s.avance.value+=O.vel*gt,s.corre.value=.055*Math.sin(s.avance.value*.045),L){let mt=L.malla,it=.055*Math.sin(V*.19)+.03*Math.sin(V*.41+2),Bt=0;Et<.5?(O.lej&&(O.lej=0,O.x=-2.6),O.x=Zs(O.x,it,gt,O.x<-.4?1.5:.8),Bt=O.x,pt+=Math.max(0,-.25-O.x)*.35,mt.position.set(Bt*Tt+(Et*2.6)**2,.015+.03*Math.sin(V*.31)+.012*Math.sin(V*.77),0),mt.rotation.set(mt.rotation.x+.03*Math.sin(V*.27),-.1+.07*Math.sin(V*.21)+wt.x*.05,.022*Math.cos(V*.31)),mt.scale.set(Tt,Tt,Tt),L.u.esp.value=1,L.u.velo.value=Math.min(.9,Math.max(0,-.5-O.x)*.5)):(O.lej||(O.lej=1,O.rx=-4.4,O.dir=1),O.rx+=O.dir*gt*(.34+tt.f*.22),Math.abs(O.rx)>4.6&&O.rx*O.dir>0&&(O.dir*=-1,O.rx=-4.6*O.dir),mt.position.set(O.rx,.1+.1*Math.sin(V*.17)+.3*(Y>X?1:.6),-1.5),mt.rotation.set(mt.rotation.x,0,.03*Math.cos(V*.17)),mt.scale.set(Tt*.85*O.dir,Tt*.85,Tt*.85),L.u.esp.value=O.dir,L.u.velo.value=.52),L.nadar(V,gt,Math.max(.25,Math.min(1.35,pt)),.12*Math.sin(V*.21+.8)),L.u.luzT.value=s.abre.value,L.u.niebla.value.x=J-.15,c.material.uniforms.sitio.value.set(mt.position.x+.05,mt.position.z),c.material.uniforms.sombra.value=.85*s.abre.value}else c.material.uniforms.sombra.value=0;if(b.visible){let mt=b.material.uniforms;mt.cen.value.set(-.04,.02+Et*.25,-.1-Et*1.4),mt.aba.value=1.15,mt.esc.value=.082}},pinta(V){V.render(e,i)}}}var vn="#36A9E8",$e="#8CCCF4",qe="#ffffff",ve="#2fd6a0",Xe="#ff6f82",Qe="#F0B23D",cs="rgba(140,204,244,.16)",au="rgba(190,214,236,.72)",Sn=n=>n-Math.floor(n),Ee=n=>Sn(Math.sin(n*127.1+11.7)*43758.5453),Wr=n=>n*n*(3-2*n),us=Math.PI*2,Pe=n=>{let t=Math.floor(n),e=Wr(Sn(n));return Ee(t)*(1-e)+Ee(t+1)*e},hi=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Xr=(n,t,e)=>n+(t-n)*e,ml=(n,t=0)=>.5+.34*(Pe(n*.11+t)-.5)*2+.2*(Pe(n*.33+t*3+50)-.5)+.1*(Pe(n*.9+t+90)-.5);function Sd(n,t,e,i){let s=Math.max(1,t/320),r={g:n,w:t,h:e,t:i,L:s,lin(a,o,l=1.6,c){n.beginPath(),a.forEach((u,h)=>h?n.lineTo(u[0]*t,u[1]*e):n.moveTo(u[0]*t,u[1]*e)),n.strokeStyle=o,n.lineWidth=l*s,n.lineJoin=n.lineCap="round",n.setLineDash(c?c.map(u=>u*s):[]),n.stroke(),n.setLineDash([])},caja(a,o,l,c,u,h=2,d){n.beginPath(),n.roundRect(a*t,o*e,Math.max(0,l*t),Math.max(0,c*e),h*s),u&&(n.fillStyle=u,n.fill()),d&&(n.strokeStyle=d,n.lineWidth=s,n.stroke())},pun(a,o,l,c,u){n.beginPath(),n.arc(a*t,o*e,Math.max(0,l*s),0,us),c&&(n.fillStyle=c,n.fill()),u&&(n.strokeStyle=u,n.lineWidth=1.2*s,n.stroke())},txt(a,o,l,c=au,u=10,h="left",d=600){n.font=`${d} ${u*s}px Inter,system-ui,sans-serif`,n.textAlign=h,n.textBaseline="middle",n.fillStyle=c,n.fillText(a,o*t,l*e)},area(a,o,l,c=1){let u=n.createLinearGradient(0,Math.min(...a.map(h=>h[1]))*e,0,c*e);u.addColorStop(0,o),u.addColorStop(1,l),n.beginPath(),n.moveTo(a[0][0]*t,c*e),a.forEach(h=>n.lineTo(h[0]*t,h[1]*e)),n.lineTo(a.at(-1)[0]*t,c*e),n.fillStyle=u,n.fill()},rejilla(a=6,o=4){n.strokeStyle="rgba(140,204,244,.09)",n.lineWidth=s,n.beginPath();for(let l=1;l<a;l++)n.moveTo(l/a*t,0),n.lineTo(l/a*t,e);for(let l=1;l<o;l++)n.moveTo(0,l/o*e),n.lineTo(t,l/o*e);n.stroke()},brillo(a,o,l){n.save(),n.shadowColor=a,n.shadowBlur=o*s,l(),n.restore()},velas({n:a=26,x0:o=.03,x1:l=.9,y0:c=.14,y1:u=.84,s:h=0,v:d=.55,al:p=1}={}){let g=i*d,y=Math.floor(g),f=Sn(g),x=(l-o)/a,w=S=>Xr(u,c,hi(S)),A=[];n.save(),n.globalAlpha=p;for(let S=-1;S<a;S++){let E=y+S,M=ml(E,h),m=ml(E+1,h),b=S===a-1,N=o+(S+1-f)*x;b&&(m=Xr(M,m,f)+.012*Math.sin(i*5)*(1-f));let C=Math.max(M,m)+Ee(E+7)*.05,U=Math.min(M,m)-Ee(E+3)*.05,Z=m>=M?ve:Xe;if(N<o-x*.4){A.push([N,w(m)]);continue}n.fillStyle=Z,n.globalAlpha=p*.8,n.fillRect((N+x*.5)*t-.5*s,w(C)*e,s,(w(U)-w(C))*e),n.globalAlpha=p;let L=w(Math.max(M,m))*e,X=w(Math.min(M,m))*e;n.fillRect((N+x*.18)*t,L,x*.64*t,Math.max(1.5*s,X-L)),A.push([N+x*.5,w(m)])}return n.restore(),A},precio(a,o=vn){r.lin([[0,a],[.9,a]],o,1,[3,4]),r.caja(.905,a-.045,.085,.09,o,2.5),r.lin([[.925,a],[.97,a]],"#04101f",2.2)}};return r}var wd=(n,t=5)=>n.map((e,i)=>{let s=n.slice(Math.max(0,i-t+1),i+1);return[e[0],s.reduce((r,a)=>r+a[1],0)/s.length]}),Td=(n,t,e,i,s,r=5)=>{let a=r/320,o=a*n.w/n.h;n.lin([[t-a*.7,e+o*.5*i],[t,e-o*.5*i],[t+a*.7,e+o*.5*i]],s,2)},Ad=["BTC","ETH","SOL","XRP","BNB","DOGE","ADA","LINK","AVAX","SUI","TON","LTC"],gl={"grafico pro"(n){n.rejilla();let t=n.velas({n:30});n.lin(wd(t,7),Qe,1.5),n.lin(wd(t,3),vn,1.5);let e=.18+.55*Pe(n.t*.22),i=Math.round((e-.03)/.87*30),s=t[hi(i,0,30)];n.lin([[s[0],.03],[s[0],.97]],"rgba(214,226,240,.42)",1,[3,3]),n.lin([[0,s[1]],[.9,s[1]]],"rgba(214,226,240,.42)",1,[3,3]);for(let r=0;r<30;r++)n.caja(.03+r*.029,.97-Ee(r+Math.floor(n.t*.55))*.09,.018,.09,"rgba(140,204,244,.20)",.5);n.precio(t.at(-1)[1])},"lectura del mercado"(n){let t=Math.PI*(1.5+.36*Math.sin(n.t*.5)+.05*Math.sin(n.t*1.7)),e=n.g,i=.5*n.w,s=.74*n.h,r=.52*n.h;for(let a=0;a<24;a++){let o=a/23,l=Math.PI*(1+o);e.beginPath(),e.arc(i,s,r,l-.045,l+.045),e.strokeStyle=o<.4?Xe:o>.6?ve:$e,e.globalAlpha=Math.abs(l-t)<.16?1:.32,e.lineWidth=.11*n.h,e.lineCap="butt",e.stroke()}e.globalAlpha=1,e.beginPath(),e.moveTo(i,s),e.lineTo(i+Math.cos(t)*r*.78,s+Math.sin(t)*r*.78),e.strokeStyle=qe,e.lineWidth=3*n.L,e.lineCap="round",e.stroke(),n.pun(.5,.74,5,qe),n.txt("BAJA",.13,.86,Xe,11,"center"),n.txt("SUBE",.87,.86,ve,11,"center")},"olfato del cazador"(n){n.caja(0,.04,1,.2,"rgba(255,111,130,.13)",0),n.caja(0,.76,1,.2,"rgba(47,214,160,.13)",0),n.lin([[0,.24],[1,.24]],Xe,1,[4,4]),n.lin([[0,.76],[1,.76]],ve,1,[4,4]),n.txt("70",.965,.19,Xe,9,"right"),n.txt("30",.965,.81,ve,9,"right");for(let t=0;t<24;t++){let e=.05+.87*((t*.618+.1)%1),i=.5+.85*(Pe(t*7.3+n.t*.1)-.5),s=hi(1-i,.08,.92),r=s<.24?Xe:s>.76?ve:$e,a=t<12;n.g.globalAlpha=a?1:.55,n.pun(e,s,a?4.2:2.6,r),a&&n.txt(Ad[t],e,s-.075,qe,8.5,"center")}n.g.globalAlpha=1},"panel de la guarida"(n){[[.03,.06,.45,.5],[.51,.06,.22,.5],[.76,.06,.21,.5],[.03,.62,.28,.32],[.34,.62,.28,.32],[.65,.62,.32,.32]].forEach((e,i)=>{n.caja(...e,"rgba(54,169,232,.10)",4,"rgba(140,204,244,.35)")}),n.g.save(),n.g.beginPath(),n.g.rect(.03*n.w,.06*n.h,.45*n.w,.5*n.h),n.g.clip(),n.velas({n:16,x0:.045,x1:.46,y0:.14,y1:.5,s:3}),n.g.restore();for(let e=0;e<5;e++)n.caja(.53,.14+e*.08,.18*(.3+.7*Pe(e*9+n.t*.4)),.035,e%2?vn:$e,1.5);n.g.beginPath(),n.g.arc(.865*n.w,.31*n.h,.15*n.h,-1.57,-1.57+us*(.55+.2*Math.sin(n.t*.5))),n.g.strokeStyle=ve,n.g.lineWidth=5*n.L,n.g.stroke(),[[.045,5],[.355,21]].forEach(([e,i],s)=>{let r=Array.from({length:18},(a,o)=>[e+o*.0147,.88-.2*Pe(o*.4+i+n.t*.5)]);n.area(r,s?"rgba(47,214,160,.4)":"rgba(54,169,232,.45)","rgba(0,0,0,0)",.94),n.lin(r,s?ve:$e,1.5)});for(let e=0;e<9;e++){let i=Pe(e*3.1+n.t*.5);n.caja(.67+e*.032,.9-i*.22,.018,i*.22,e%3?vn:ve,1)}},"bitacora del cazador"(n){for(let r=0;r<28;r++){let a=r%7,o=r/7|0,l=Ee(r+5),c=r<4+n.t*1.8%34,u=l>.42?ve:l>.16?Xe:cs;n.g.globalAlpha=c?.35+.6*Ee(r*3):.1,n.caja(.04+a*.068,.1+o*.21,.056,.17,u,2.5)}n.g.globalAlpha=1;let t=0,e=Array.from({length:28},(r,a)=>(t+=Ee(a+5)>.42?Ee(a)*.8:-Ee(a)*.7,[.56+a*.0148,.84-t*.085])),i=4+Math.floor(n.t*1.8%34),s=e.slice(0,hi(i,2,28));n.area(s,"rgba(47,214,160,.42)","rgba(47,214,160,0)",.92),n.lin(s,ve,2),n.brillo(ve,8,()=>n.pun(...s.at(-1),3.4,qe)),n.lin([[.55,.92],[.97,.92]],cs,1)},"tus errores"(n){["Sin stop","Revancha","Demasiado","Con plan"].forEach((e,i)=>{let s=.15+i*.23,r=hi(n.t*.9%7-i*.7,0,1),a=i===3;n.g.globalAlpha=.25+.75*r,n.caja(.06,s-.085,.88,.17,"rgba(54,169,232,.09)",5,"rgba(140,204,244,.25)");let o=a?ve:Qe;a?n.lin([[.095,s],[.115,s+.035],[.15,s-.04]],o,2.2):(n.lin([[.122,s-.052],[.155,s+.045],[.089,s+.045],[.122,s-.052]],o,1.6),n.lin([[.122,s-.015],[.122,s+.012]],o,1.6)),n.txt(e,.2,s+.004,qe,11.5),n.caja(.58,s-.02,.3,.04,cs,2),n.caja(.58,s-.02,.3*r*(.35+.5*Ee(i+2)),.04,o,2)}),n.g.globalAlpha=1},"alertas de precio"(n){n.rejilla();let t=Sn(n.t/6),e=Array.from({length:50},(c,u)=>{let h=u/49;return[h*.86,.74-.42*Wr(hi(h*1.12))-.1*(Pe(u*.32)-.5)]}),i=Math.max(2,Math.floor(hi(t*1.35)*50)),s=e.slice(0,i),r=.33;n.lin([[0,r],[1,r]],Qe,1.4,[5,4]),n.area(s,"rgba(54,169,232,.35)","rgba(54,169,232,0)",1),n.lin(s,$e,2);let a=s.at(-1),o=a[1]<=r+.01;n.pun(...a,3.6,qe);let l=o?1:.55;if(n.g.save(),n.g.translate(.9*n.w,.17*n.h),n.g.rotate(o?Math.sin(n.t*22)*.22:0),n.g.scale(n.L*l*1.1,n.L*l*1.1),n.g.beginPath(),n.g.moveTo(-9,7),n.g.quadraticCurveTo(-7,3,-7,-2),n.g.bezierCurveTo(-7,-11,7,-11,7,-2),n.g.quadraticCurveTo(7,3,9,7),n.g.closePath(),n.g.fillStyle=o?Qe:"rgba(240,178,61,.35)",n.g.fill(),n.g.beginPath(),n.g.arc(0,9,2.6,0,us),n.g.fill(),n.g.restore(),o)for(let c=0;c<2;c++){let u=Sn(n.t*.8+c/2);n.g.globalAlpha=1-u,n.pun(...a,4+u*26,null,Qe)}n.g.globalAlpha=1},"brujula del oceano"(n){["5m","15m","1H","4H","1D","1S"].forEach((t,e)=>{let i=.12+e*.152,s=hi((Pe(e*5.3+n.t*.16)-.5)*2.4,-1,1),r=s>0?ve:Xe;n.txt(t,.06,i,au,10.5),n.caja(.17,i-.03,.66,.06,cs,3);let a=Math.abs(s)*.33;n.caja(s>0?.5:.5-a,i-.03,a,.06,r,3),n.lin([[.5,i-.055],[.5,i+.055]],"rgba(255,255,255,.55)",1.2),Td(n,.92,i,s>0?1:-1,r,7)})},"quien esta atrapado"(n){let t=.5+.26*Math.sin(n.t*.45),e=n.g;for(let s=0;s<13;s++){let r=.07+s*.07,a=(.08+.34*Pe(s*3+n.t*.3))*t*1.6,o=(.08+.34*Pe(s*3+40+n.t*.3))*(1-t)*1.6;n.caja(.49-a,r,a,.045,ve,2),n.caja(.51,r,o,.045,Xe,2)}n.lin([[.5,.03],[.5,.97]],qe,1.4),e.globalAlpha=.5+.5*Math.sin(n.t*3);let i=t>.5;n.caja(i?.505:.03,.03,.465,.94,null,5,i?Xe:ve),e.globalAlpha=1},"fuerza de las monedas"(n){let t=Ad.slice(0,7).map((i,s)=>[i,Pe(s*11.7+n.t*.13)]),e=[...t].sort((i,s)=>s[1]-i[1]);t.forEach(([i,s])=>{let r=e.reduce((l,c)=>l+1/(1+Math.exp((s-c[1])*46)),0)-.5,a=.09+r*.137,o=s>.5?ve:s>.36?$e:Xe;n.txt(i,.045,a,qe,10),n.caja(.19,a-.036,.74,.072,cs,3),n.brillo(o,6,()=>n.caja(.19,a-.036,.1+s*.6,.072,o,3))})},"barreras de coral"(n){n.rejilla();for(let[s,r]of[[.2,Xe],[.8,ve]])n.caja(0,s-.055,.9,.11,r===Xe?"rgba(255,111,130,.20)":"rgba(47,214,160,.20)",0),n.lin([[0,s],[.9,s]],r,1.6);let t=s=>.5-.245*Math.sin(s)-.035*Math.sin(s*3.1),e=Array.from({length:70},(s,r)=>[r/69*.84,t(r*.155+n.t*.8)]);n.lin(e,qe,2);let i=e.at(-1);if(n.brillo($e,10,()=>n.pun(...i,4,qe)),i[1]<.27||i[1]>.73){let s=Sn(n.t*1.4);n.g.globalAlpha=1-s,n.pun(...i,5+s*20,null,i[1]<.5?Xe:ve),n.g.globalAlpha=1}n.precio(i[1])},"liquidaciones reales"(n){n.rejilla();let t=n.velas({n:24,al:.8}),e=Math.floor(n.t*.55);t.forEach((i,s)=>{let r=e+s;if(Ee(r*3+1)<.66)return;let a=Ee(r+9)>.5,o=5+15*Ee(r+21),l=s===t.length-1?.6:1;n.g.globalAlpha=.85*l,n.pun(i[0],i[1]+(a?-.14:.14),o,a?"rgba(47,214,160,.30)":"rgba(255,111,130,.30)",a?ve:Xe)}),n.g.globalAlpha=1,n.precio(t.at(-1)[1])},"ballenas del mercado"(n){n.lin([[.03,.5],[.97,.5]],"rgba(255,255,255,.4)",1.2,[4,4]);for(let t=0;t<11;t++){let e=t%2,i=.08+.84*((t*.382+.08)%1),s=.5+(e?-1:1)*(.12+.24*Ee(t+4))+.012*Math.sin(n.t*.8+t),r=6+17*Ee(t*2+3);n.lin([[i,.5],[i,s]],e?"rgba(47,214,160,.4)":"rgba(255,111,130,.4)",1),n.pun(i,s,r*(1+.05*Math.sin(n.t*1.4+t)),e?"rgba(47,214,160,.24)":"rgba(255,111,130,.24)",e?ve:Xe),n.pun(i,s,2.2,qe)}},"mapa de liquidacion"(n){Ed(n,0)},"dinero cerca del precio"(n){n.lin([[.04,.5],[.96,.5]],qe,1.6),["10 %","5 %","2 %"].forEach((t,e)=>{for(let i of[-1,1]){let s=.5+i*(.4-e*.13),r=.16+.52*Pe(e*8+(i+2)*5+n.t*.22),a=i<0?Xe:ve;n.txt((i<0?"+":"\u2212")+t,.05,s,au,10),n.caja(.24,s-.04,.7,.08,cs,3),n.caja(.24,s-.04,r,.08,a,3)}}),n.brillo(vn,8,()=>n.pun(.965,.5,4+Math.sin(n.t*3),vn))},vmc(n){n.lin([[0,.5],[1,.5]],cs,1);let t=(s,r)=>.5-.3*Math.sin(s*.13+n.t*.7+r)*(.6+.4*Pe(s*.06+n.t*.1)),e=Array.from({length:70},(s,r)=>[r/69,t(r,0)]),i=Array.from({length:70},(s,r)=>[r/69,t(r,-.55)]);n.area(e,"rgba(54,169,232,.45)","rgba(54,169,232,.03)",.5),n.lin(i,"rgba(140,204,244,.6)",1.6),n.lin(e,vn,2.2);for(let s=1;s<70;s++)if((e[s][1]-i[s][1])*(e[s-1][1]-i[s-1][1])<0){let r=e[s][1]>.5?ve:Xe;n.brillo(r,10,()=>n.pun(...e[s],4.4,r))}},"movimientos de ballenas"(n){let t=n.t*.45,e=Math.floor(t),i=Wr(hi(Sn(t)*3));for(let s=0;s<6;s++){let r=e-s,a=.04+(s+i-1)*.19+.09,o=Math.floor(Ee(r+2)*3),l=[ve,vn,Xe][o];n.g.globalAlpha=s?1-s*.14:i,n.caja(.04,a-.072,.92,.145,"rgba(54,169,232,.08)",5,"rgba(140,204,244,.22)"),n.pun(.1,a,6+6*Ee(r),l),n.txt(["Abre","Aumenta","Cierra"][o],.18,a,qe,11),n.caja(.52,a-.018,.36*(.3+.7*Ee(r+5)),.036,l,2)}n.g.globalAlpha=1},"ojo del depredador"(n){let t=n.g,e=.5*n.w,i=.5*n.h,s=.3+.05*Math.sin(n.t*.6),r=Math.pow(Math.max(0,Math.sin(n.t*.55)),60),a=n.h*s*(1-r*.92),o=Math.sin(n.t*.37)*.06*n.w;t.save(),t.beginPath(),t.moveTo(.1*n.w,i),t.quadraticCurveTo(e,i-a*2,.9*n.w,i),t.quadraticCurveTo(e,i+a*2,.1*n.w,i),t.closePath(),t.strokeStyle=$e,t.lineWidth=2*n.L,t.stroke(),t.clip();let l=.29*n.h,c=t.createRadialGradient(e+o,i,0,e+o,i,l);c.addColorStop(0,"#04101f"),c.addColorStop(.32,"#04101f"),c.addColorStop(.36,Qe),c.addColorStop(.62,vn),c.addColorStop(1,"rgba(7,21,43,.6)"),t.fillStyle=c,t.beginPath(),t.arc(e+o,i,l,0,us),t.fill();for(let h=0;h<40;h++){let d=h/40*us;t.beginPath(),t.moveTo(e+o+Math.cos(d)*l*.38,i+Math.sin(d)*l*.38),t.lineTo(e+o+Math.cos(d)*l*(.75+.2*Ee(h)),i+Math.sin(d)*l*(.75+.2*Ee(h))),t.strokeStyle="rgba(255,255,255,.18)",t.lineWidth=n.L,t.stroke()}t.fillStyle="#02060f",t.beginPath(),t.ellipse(e+o,i,l*.1,l*.34,0,0,us),t.fill(),t.restore();let u=Sn(n.t*.16);n.lin([[.04,u],[.96,u]],"rgba(54,169,232,.6)",1.2)},matrix(n){for(let i=0;i<22;i++){let s=.5+Ee(i)*.9,r=Sn(n.t*s*.22+Ee(i+40))*17;for(let a=0;a<11;a++){let o=r-a;if(o<0||o>6){n.g.globalAlpha=.13,n.caja(.03+i*.0427,.05+a*.083,.026,.052,$e,1);continue}n.g.globalAlpha=1-o/6.5,n.caja(.03+i*.0427,.05+a*.083,.026,.052,o<1?qe:Ee(i*9+a)>.5?vn:ve,1)}}n.g.globalAlpha=1},"mejores traders"(n){for(let t=0;t<4;t++){let e=.14+t*.235;n.caja(.04,e-.095,.92,.19,t?"rgba(54,169,232,.07)":"rgba(240,178,61,.12)",5,t?"rgba(140,204,244,.22)":Qe),n.txt(String(t+1),.095,e,t?$e:Qe,13,"center",700),n.pun(.18,e-.022,4.5,t?$e:Qe),n.g.beginPath(),n.g.arc(.18*n.w,(e+.062)*n.h,7.5*n.L,Math.PI,0),n.g.fillStyle=t?$e:Qe,n.g.fill();let i=Array.from({length:26},(s,r)=>[.27+r*.024,e+.055-.0036*r*(1.1-t*.12)-.045*(Pe(r*.5+t*9+n.t*.5)-.5)]);n.lin(i,ve,1.8),n.pun(...i.at(-1),2.6,qe)}},"la vela por dentro"(n){n.lin([[.5,.03],[.5,.97]],ve,1.6),n.caja(.4,.1,.2,.8,"rgba(47,214,160,.12)",4,ve);for(let t=0;t<9;t++){let e=.125+t*.085,i=Pe(t*2.7+n.t*.5),s=Pe(t*2.7+60+n.t*.5),r=Math.abs(t-4-Math.sin(n.t*.3)*2)<.6;n.caja(.385-i*.33,e,i*.33,.06,r?qe:Xe,2),n.caja(.615,e,s*.33,.06,r?qe:ve,2),n.lin([[.41,e+.03],[.59,e+.03]],"rgba(255,255,255,.2)",1)}},"mordida final"(n){n.velas({n:22,x0:.06,x1:.94,y0:.34,y1:.68,s:8,al:.75});let t=.5+.5*Math.sin(n.t*.9),e=Xr(.22,.36,Wr(t)),i=9;for(let s of[0,1]){let r=n.g;r.beginPath(),r.moveTo(0,s?n.h:0);for(let o=0;o<i;o++){let l=o/i,c=(o+1)/i,u=e*(1-.22*Math.abs(o-4)/4);r.lineTo(l*n.w,(s?1-u*.32:u*.32)*n.h),r.lineTo((l+c)/2*n.w,(s?1-u:u)*n.h),r.lineTo(c*n.w,(s?1-u*.32:u*.32)*n.h)}r.lineTo(n.w,s?n.h:0),r.closePath();let a=r.createLinearGradient(0,s?n.h:0,0,s?n.h*(1-e):n.h*e);a.addColorStop(0,"rgba(54,169,232,.30)"),a.addColorStop(1,"rgba(214,236,255,.92)"),r.fillStyle=a,r.fill()}},"lectura completa"(n){for(let e=0;e<6;e++){let i=.11+e*.155,s=Sn(n.t*.28+e*.16);n.caja(.04,i-.045,.25,.09,"rgba(54,169,232,.14)",4,"rgba(140,204,244,.35)"),n.caja(.055,i-.012,.06+.14*Ee(e),.024,e%2?$e:vn,1.5);let r=a=>[Xr(.29,.62,a),Xr(i,.5,Wr(a))];n.lin(Array.from({length:16},(a,o)=>r(o/15)),"rgba(140,204,244,.32)",1.2),n.brillo($e,6,()=>n.pun(...r(s),2.8,qe))}let t=.5+.5*Math.sin(n.t*1.6);n.brillo(ve,10+12*t,()=>n.caja(.63,.3,.32,.4,"rgba(47,214,160,.20)",8,ve)),Td(n,.79,.5,1,ve,20)},"alertas de ballenas"(n){let t=n.g,e=.5*n.w,i=.92*n.h;for(let a=1;a<5;a++)t.beginPath(),t.arc(e,i,a*.21*n.h,Math.PI,0),t.strokeStyle="rgba(140,204,244,.22)",t.lineWidth=n.L,t.stroke();let s=Math.PI*(1+Sn(n.t*.16));t.beginPath(),t.moveTo(e,i),t.arc(e,i,.84*n.h,s-.5,s),t.closePath();let r=t.createRadialGradient(e,i,0,e,i,.84*n.h);r.addColorStop(0,"rgba(54,169,232,.55)"),r.addColorStop(1,"rgba(54,169,232,.05)"),t.fillStyle=r,t.fill();for(let a=0;a<5;a++){let o=Math.PI*(1.12+.76*Ee(a+3)),l=(.32+.48*Ee(a+8))*n.h,c=Sn((s-o)/Math.PI+1),u=Math.exp(-c*4),h=(e+Math.cos(o)*l)/n.w,d=(i+Math.sin(o)*l)/n.h;t.globalAlpha=.12+.88*u,n.pun(h,d,4+5*Ee(a),a===2?Qe:$e),a===2&&n.pun(h,d,10+(1-u)*16,null,Qe)}t.globalAlpha=1},"zonas de carnada"(n){n.rejilla();for(let e=0;e<6;e++){let i=e%2,s=i?.1+(e>>1)*.12:.9-(e>>1)*.12,r=.1+Ee(e)*.34,a=.35+.4*Pe(e*4+n.t*.4);n.g.globalAlpha=a,n.caja(r,s-.04,.9-r,.08,i?Xe:ve,3)}n.g.globalAlpha=1;let t=n.velas({n:24,y0:.36,y1:.66,s:14});n.precio(t.at(-1)[1])},"marea de liquidaciones"(n){Ed(n,30,!0)},"corrientes cruzadas"(n){for(let t=0;t<9;t++){let e=Array.from({length:44},(i,s)=>[s/43,.1+t*.1+.09*Math.sin(s*.16+t*.5+n.t*.5)+.03*Math.sin(s*.37-n.t*.7)]);if(n.lin(e,t%3?"rgba(54,169,232,.55)":"rgba(47,214,160,.6)",1.6),t%3===1){let i=e[Math.floor(10+24*Ee(t))],s=n.g,r=(5+Math.sin(n.t*2+t))*n.L;s.save(),s.translate(i[0]*n.w,i[1]*n.h),s.rotate(Math.PI/4),s.fillStyle=Qe,s.shadowColor=Qe,s.shadowBlur=10*n.L,s.fillRect(-r/2,-r/2,r,r),s.restore()}}},"ecosonda de liquidez"(n){let e=Math.floor(n.t*14);for(let i=0;i<90;i++){let s=e+i,r=i/90,a=.62+.16*(Pe(s*.05)-.5)*2+.04*Pe(s*.3);n.g.globalAlpha=.85,n.caja(r,a,.012,1-a,"rgba(54,169,232,.55)",0),n.caja(r,a,.012,.018,$e,0);for(let o=0;o<3;o++){let l=Pe(s*.13+o*40);l>.6&&(n.g.globalAlpha=(l-.6)*2.4,n.caja(r,.12+o*.15+.05*Pe(s*.1+o),.012,.06,o===1?Qe:ve,0))}}n.g.globalAlpha=1,n.lin([[.99,0],[.99,1]],qe,1.5)},"laboratorio submarino"(n){for(let t=0;t<4;t++){let e=.04+t%2*.3,i=.06+(t>>1)*.46;n.g.save(),n.g.beginPath(),n.g.roundRect(e*n.w,i*n.h,.27*n.w,.42*n.h,4*n.L),n.g.clip();for(let s=0;s<7;s++)n.g.globalAlpha=.15+.6*Pe(s*3+t*20+n.t*.4),n.caja(e,i+s*.06,.27,.05,[vn,ve,Qe,$e][t],0);n.g.restore(),n.caja(e,i,.27,.42,null,4,"rgba(140,204,244,.35)")}n.g.globalAlpha=1;for(let t=0;t<4;t++){let e=.3+.6*Pe(t*13+n.t*.2);n.caja(.69+t*.07,.94-e*.84,.045,e*.84,[vn,ve,Qe,$e][t],3)}}};function Ed(n,t,e){let r=n.t*1.3,a=Math.floor(r),o=e?.74:.9;for(let c=0;c<17;c++)for(let u=0;u<40;u++){let h=Math.pow(Pe((a+u)*.06+c*7.7+t),3)*(Math.abs(c-8)>2?1:.25);if(h<.05)continue;n.g.globalAlpha=hi(h*1.5),n.g.fillStyle=h>.52?Qe:h>.28?ve:vn;let d=Math.round((u-Sn(r)+1)/40*o*n.w),p=Math.round((u-Sn(r)+2)/40*o*n.w);n.g.fillRect(d,Math.round(c/17*n.h),p-d,Math.round(n.h/17)-1)}if(n.g.globalAlpha=1,e)for(let c=0;c<17;c++){let u=.03+.2*Pe(c*2.3+t+n.t*.2);n.caja(.76,c/17+.008,u,.04,Math.abs(c-8)>5?Qe:vn,1)}let l=Array.from({length:50},(c,u)=>[u/49*o,.5-.28*(ml(u*.5+r*.5,t+5)-.5)]);n.lin(l,qe,2),n.pun(...l.at(-1),3.6,qe)}gl["comparacion de mapas"]=gl["laboratorio submarino"];var _v=n=>{n.rejilla();let t=Array.from({length:60},(e,i)=>[i/59,.55-.5*(ml(i*.4+n.t,4)-.5)]);n.area(t,"rgba(54,169,232,.42)","rgba(54,169,232,0)",1),n.lin(t,$e,2)},yv=n=>n.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9 ]/g,"").trim(),Mi=null;function Cd(n,t,e,i){let s=iu(n),r=n.width,a=n.height,o=gl[yv(t)]||_v;if(s.setTransform(1,0,0,1,0,0),s.globalAlpha=1,s.clearRect(0,0,r,a),!i){o(Sd(s,r,a,e));return}Mi=Mi||document.createElement("canvas"),(Mi.width!==r||Mi.height!==a)&&(Mi.width=r,Mi.height=a);let l=iu(Mi);l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,r,a),o(Sd(l,r,a,3+e*.25)),l.globalCompositeOperation="source-in",l.fillStyle="#7fb9e6",l.fillRect(0,0,r,a);let c=r/320,u=Math.min(1.15,e*.11%1.55),h=u*r;s.strokeStyle="rgba(140,204,244,.13)",s.lineWidth=c,s.beginPath();for(let d=1;d<16;d++)s.moveTo(d/16*r,0),s.lineTo(d/16*r,a);for(let d=1;d<10;d++)s.moveTo(0,d/10*a),s.lineTo(r,d/10*a);s.stroke(),s.globalAlpha=.13,s.drawImage(Mi,0,0),s.save(),s.beginPath(),s.rect(0,0,h,a),s.clip(),s.globalAlpha=.55,s.drawImage(Mi,0,0),s.restore(),u<1.02&&(s.globalAlpha=1,s.strokeStyle=$e,s.lineWidth=1.5*c,s.beginPath(),s.moveTo(h,0),s.lineTo(h,a),s.stroke(),s.fillStyle=$e,s.beginPath(),s.arc(h,(.5+.35*Math.sin(e*1.9))*a,3*c,0,us),s.fill()),s.globalAlpha=1}var h1=Object.keys(gl);var bv="/assets/img/guarida3d/",Mv="?v=2",hs=matchMedia("(prefers-reduced-motion:reduce)").matches,Sv={mapa:'<path d="M3 17c4 0 4-10 9-10s5 6 9 6"/><circle cx="3" cy="17" r="1.5"/><circle cx="21" cy="13" r="1.5"/>',sala:'<path d="M2 13c4-5 9-6 14-3l5-4-1 6 1 5-5-3c-5 3-10 2-14-1z"/><path d="M10 8l2-4 2 5"/>',herr:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 2 2 4-4"/>',registro:'<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>',atras:'<path d="M15 5l-7 7 7 7"/>',sig:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',candado:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',abierto:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/>',obra:'<path d="M4 9h16v5H4zM7 14v6M17 14v6M8 9l3 5M13 9l3 5"/>',prueba:'<path d="M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 3h8M7.5 15h9"/>',subir:'<path d="M4 17l6-6 4 4 6-8M15 7h5v5"/>',ojo:'<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.500"/>'},Ve=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${Sv[n]}</svg>`,Zn=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ki=n=>"$"+Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,"."),ou={lee(n){try{return JSON.parse(localStorage.getItem(n))||{}}catch{return{}}},pon(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}},xl=Fe.filter(n=>n.i!=null),an=n=>Fe.findIndex(t=>t.id===n),Rd="/assets/img/rangos/";async function wv(n,t){let e=n.attachShadow({mode:"open"});eu(),e.innerHTML=`<style>${nu(Kc)}</style><main id="escena" data-vista="mapa" class="carga"><canvas id="lz" aria-hidden="true"></canvas><div id="agua" class="ab"></div><div id="velo"></div><div id="ui"></div><div id="cargando" role="status"><b>Bajando a La Guarida</b><i></i></div></main>`;let i=P=>e.querySelector(P),s=P=>[...e.querySelectorAll(P)],r=i("#escena"),a=i("#ui");r.classList.toggle("claro",ll());let o=jc(),l={rankIdx:-1,volumen:0,cima:!1,cargado:!1},c=null,u=ou.lee("skc-guarida3d-visitas"),h="mapa",d="cria",p=!1,g=!1,y=!1,f={x:0,y:0,w:1,h:1},x=0,w=0,A=P=>o.filter(nt=>nt.s===P),S=()=>c||l,E=P=>P.id==="gratis"||P.id==="lab"||P.i!=null&&S().rankIdx>=P.i,M=()=>[...xl].reverse().find(E)||null,m=()=>xl.find(P=>!E(P))||null,b=P=>P.real!=="lista"?P.real:E(Fe[an(P.s)])?u[P.id]?"visitada":"disponible":"bloqueado",N={disponible:["Disponible","abierto"],visitada:["Disponible","ok"],bloqueado:["Bloqueada","candado"],construir:["En construcci\xF3n","obra"],pruebas:["En pruebas","prueba"]},C=P=>`<span class="es ${P}">${Ve(N[P][1])}${N[P][0]}</span>`,U=P=>P.i===0?"Se abre con tu primera operaci\xF3n del mes.":S().volumen>0&&S().volumen<bn[P.i]?`Te faltan ${ki(bn[P.i]-S().volumen)} operados este mes.`:`Se abre con ${ki(bn[P.i])} operados en el mes.`,Z=P=>P.id==="lab"?["lab","En pruebas"]:E(P)?M()===P?["on yo","Est\xE1s aqu\xED"]:["on","Abierto"]:m()===P?["prox","Pr\xF3ximo destino"]:["","Cerrado"],L=P=>P.map(nt=>nt.nombre).join(", ").replace(/, ([^,]*)$/," y $1"),X=P=>P===1?"1 herramienta":P+" herramientas",Y=[["mapa","Mapa"],["sala","Tibur\xF3n"],["herr","Herramientas"],["registro","Registro"]],z=()=>Y.map(([P,nt])=>`<button type="button" data-ir="${P}">${Ve(P)}<span>${nt}</span></button>`).join("");a.innerHTML=`<header id="cab"><button type="button" class="bt sal solo-m" data-fuera aria-label="Salir de La Guarida">${Ve("atras")}</button><div class="tit"><h1>La Guarida</h1><p>Cada tibur\xF3n abre nuevas herramientas.</p></div><button type="button" class="bt vol" data-ir="mapa">${Ve("atras")}Mapa</button>
<nav id="nav" class="cristal" aria-label="Vistas">${z()}</nav><div class="sw cristal" role="group" aria-label="Versi\xF3n de La Guarida"><button type="button" data-simple>Simple</button><button type="button" aria-pressed="true">3D</button></div></header>
<div id="mapa">${Fe.map(P=>`<button type="button" class="est" data-est="${P.id}"><i class="nu"></i><span class="ro"><b>${P.corto}</b><span></span></span></button>`).join("")}</div>
<div id="dock"><section class="cristal" id="dSel"></section><section class="cristal" id="dPro"></section></div>
<section id="sala"><div class="txt"></div><div class="foso"></div></section><section id="ars"></section>
<div id="prof" class="cristal"></div><nav id="tab" class="cristal" aria-label="Vistas">${z()}</nav><button type="button" id="previa" class="cristal" data-salir></button>
<div id="sombra"></div><aside id="ficha" class="panel" role="dialog" aria-modal="true" aria-label="Detalle de la herramienta"></aside><aside id="reg" class="panel cristal" role="dialog" aria-modal="true" aria-label="Registro"></aside><aside id="con" class="panel cristal" role="dialog" aria-modal="true" aria-label="Tu progreso"></aside>
<div id="anu" aria-live="polite"></div><div id="avi" class="cristal" role="status"></div>`;let F=Fe.map(P=>i(`[data-est=${P.id}]`));function J(){Fe.forEach((xe,Ge)=>{let[fn,_]=Z(xe),D=rl[g?"alto":"ancho"][xe.id].lado;F[Ge].className=`est ${D} ${fn}`,F[Ge].setAttribute("aria-pressed",xe.id===d),F[Ge].querySelector(".ro span").textContent=_}),k();let P=Fe[an(d)],nt=A(d),lt=M(),Nt=m();i("#dSel").innerHTML=`<div class="fil"><h2>${P.nombre}</h2><button type="button" class="bt bajo" data-con>Progreso</button><button type="button" class="bt p" data-entrar>Entrar${Ve("sig")}</button></div><p>${E(P)?P.ambiente:U(P)}</p><p class="op">${nt.length?Zn(d==="lab"?X(nt.length)+" en pruebas.":L(nt)+"."):""}</p>`;let te=Nt&&lt?bn[lt.i]:0,Ot=Nt?bn[Nt.i]:0,ce=Nt?Ot>te?(S().volumen-te)/(Ot-te)*100:0:100,fe=Nt?Ot?`<span class="num" id="nVol">${ki(S().volumen)}</span> de ${ki(Ot)} para ${Nt.corto}`:"Haz tu primera operaci\xF3n":S().cima?"Tienes toda la ciudad abierta":`<span class="num">${ki(S().volumen)}</span> operados este mes`;i("#dPro").innerHTML=`<div class="fil"><div class="rgo">${lt?`<img src="${Rd}${lt.animal}.webp" alt="">`:""}<div><small>${c?"Viendo como":"Tu rango"}</small><b>${!l.cargado&&!c?"Cargando\u2026":lt?lt.nombre:"Sin tibur\xF3n todav\xEDa"}</b></div></div>${c&&Nt?`<button type="button" class="bt" data-subir>${Ve("subir")}<span class="solo-e">Ver c\xF3mo se abre ${Nt.corto}</span><span class="solo-m">Abrir ${Nt.corto}</span></button>`:`<button type="button" class="bt" data-con>Ver progreso${Ve("sig")}</button>`}</div>
  <div class="bar"><i style="width:${Math.max(1.5,Math.min(100,ce))}%"></i></div><div class="fil fr"><span>${fe}</span>${c&&Nt?`<button type="button" class="tx" data-con>Progreso${Ve("sig")}</button>`:""}</div>`,at("#dPro"),i("#prof").innerHTML=`<button type="button" class="bt" data-paso="-1" aria-label="Sector anterior" ${an(d)?"":"disabled"}>${Ve("atras")}</button><ol>${Fe.map(xe=>`<li class="${Z(xe)[0]}" aria-current="${xe.id===d}"><button type="button" data-sec="${xe.id}" title="${xe.corto}" aria-label="${xe.corto}"></button></li>`).join("")}</ol><button type="button" class="bt" data-paso="1" aria-label="Sector siguiente" ${an(d)<8?"":"disabled"}>${Ve("sig")}</button>`;let oe=i("#previa");oe.classList.toggle("ab",!!c),r.classList.toggle("probando",!!c),oe.innerHTML=c?`${Ve("ojo")}<span><span class="solo-e">Vista de prueba: </span><b>${lt?lt.corto:"sin tibur\xF3n"}</b></span>${Ve("x")}`:"",O(),W()}let k=()=>s("[data-ir]").forEach(P=>P.setAttribute("aria-current",P.dataset.ir===(i("#reg").classList.contains("ab")?"registro":h)));function O(){let P=Fe[an(d)],nt=A(d),lt=E(P),Nt=m(),te=nt.filter(Ot=>Ot.real!=="construir").length;i("#sala .txt").innerHTML=`<span class="es ${P.id==="lab"?"pruebas":lt?"disponible":"bloqueado"}">${Ve(P.id==="lab"?"prueba":lt?"abierto":"candado")}${P.id==="lab"?"Zona de pruebas":lt?"Abierto":"Cerrado"}</span><h2>${P.nombre}</h2><p class="lema">${P.lema}</p><p class="amb">${P.ambiente}</p>
  <dl class="dat"><dt>${P.i==null?"Acceso":"Se abre con"}</dt><dd>${P.req}</dd>${P.rango&&P.id!=="lab"?`<dt>Volumen del mes</dt><dd>${P.rango}</dd>`:""}<dt>Herramientas</dt><dd>${nt.length}${P.id!=="lab"&&te<nt.length?` (${nt.length-te} en construcci\xF3n)`:""}</dd>${!lt&&P.i?`<dt>Te falta</dt><dd>${ki(bn[P.i]-S().volumen)}</dd>`:""}</dl>
  <div class="acc"><button type="button" class="bt p" data-ir="herr"><span class="solo-e">Ver sus herramientas</span><span class="solo-m">${c&&P===Nt?"Herramientas":"Ver sus herramientas"}</span>${Ve("sig")}</button>${c&&P===Nt?`<button type="button" class="bt" data-subir>${Ve("subir")}Ver c\xF3mo se abre</button>`:""}</div>`}let dt=[],V="",gt=(P,nt)=>nt==="pruebas"&&!P.abre?`<button type="button" class="bt" data-lab><span class="solo-e">Ver en el Laboratorio</span><span class="solo-m">Probar</span>${Ve("sig")}</button>`:P.abre&&(nt==="disponible"||nt==="visitada"||nt==="pruebas")?`<button type="button" class="bt ${nt==="pruebas"?"":"p"}" data-abrir="${P.id}">Abrir${Ve("sig")}</button>`:"";function W(){let P=Fe[an(d)],nt=A(d),lt=nt.length,Nt=d+nt.map(ce=>b(ce)).join()+S().volumen+g;if(Nt===V)return;V=Nt;let te=lt>5?5:lt,Ot=i("#ars");Ot.className=lt>5?"muchas":"n"+lt,Ot.innerHTML=`<header><h2>${P.id==="gratis"?"Herramientas gratis":P.id==="lab"?"En pruebas":P.nombre}</h2><p>${P.id==="lab"?"Todo lo de aqu\xED se est\xE1 probando antes de pasar a su tibur\xF3n.":E(P)?nt.every(ce=>ce.real==="construir")?"Todav\xEDa se est\xE1n construyendo.":P.id==="gratis"?"Para todos, sin operar nada.":"Lo que abre este tibur\xF3n.":U(P)}</p></header><ul style="--n:${te}">${nt.map((ce,fe)=>{let oe=b(ce),xe=fe%te-(te-1)/2;return`<li class="pan ${oe}" data-h="${ce.id}" style="--g:${(-xe*(te>3?7:9)).toFixed(1)}deg;--z:${(xe*xe*(te>3?9:14)).toFixed(0)}px;--d:${fe*90}ms"><div class="vid"><canvas data-pan="${Zn(ce.nombre)}" data-e="${oe}"></canvas>${oe==="bloqueado"?`<span class="ca">${Ve("candado")}</span>`:""}${C(oe)}</div><div class="inf"><h3>${ce.num&&ce.num!=="\u2605"&&P.id!=="lab"?`<small>${ce.num}</small>`:""}${Zn(ce.nombre)}</h3><p>${Zn(ce.desc)}</p><div class="pie">${gt(ce,oe)}<button type="button" class="tx" data-ver="${ce.id}">${oe==="bloqueado"?"Qu\xE9 falta":oe==="construir"?"Ver el plano":"Detalles"}</button></div></div></li>`}).join("")}</ul>`,dt=s("#ars canvas"),ot&&(ot.disconnect(),dt.forEach(ce=>ot.observe(ce)))}let ot="IntersectionObserver"in window?new IntersectionObserver(P=>P.forEach(nt=>{nt.target._v=nt.isIntersecting}),{root:null}):null,wt=(P,nt)=>{let lt=P.clientWidth,Nt=Math.min(devicePixelRatio||1,2);if(!lt)return;let te=Math.max(Nt,300/lt),Ot=Math.round(lt*te),ce=Math.round(P.clientHeight*te);(P.width!==Ot||P.height!==ce)&&(P.width=Ot,P.height=ce),Cd(P,P.dataset.pan,P.dataset.e==="bloqueado"?7.3:nt,P.dataset.e==="construir")},Et=null,_t=0,Tt=()=>{s(".panel,#sombra").forEach(P=>P.classList.remove("ab")),s(".zoom").forEach(P=>P.classList.remove("zoom")),k(),Et&&Et.isConnected&&Et.focus({preventScroll:!0}),Et=null},Qt=P=>{Et||(Et=e.activeElement),s(".panel").forEach(lt=>lt.classList.toggle("ab",lt.id===P)),i("#sombra").classList.add("ab");let nt=i("#"+P);nt.scrollTop=0,nt.querySelector(".x").focus({preventScroll:!0})},Gt=`<button type="button" class="bt x" data-cerrar aria-label="Cerrar">${Ve("x")}</button>`;function ie(P){let nt=o.find(xe=>xe.id===P);if(!nt)return;let lt=Fe[an(nt.s)],Nt=b(nt),te=E(lt),Ot=i("#ficha"),ce={bloqueado:`<b>${U(lt)}</b> Al llegar a ${lt.corto}, esta pantalla se enciende sola.`,construir:`<b>Todav\xEDa no existe.</b> Lo que ves es el plano de la idea${te?"":`. Al estar lista, se abrir\xE1 con ${lt.corto}`}.`,pruebas:"<b>Se est\xE1 probando.</b> Puede cambiar o no llegar a quedarse.",disponible:"Todav\xEDa no la has abierto.",visitada:u[P]?`La abriste por \xFAltima vez el ${u[P]} en este aparato.`:""}[Nt];Ot.innerHTML=`${Gt}<div class="vid"><canvas data-pan="${Zn(nt.nombre)}" data-e="${Nt}"></canvas>${Nt==="bloqueado"?`<span class="ca">${Ve("candado")}</span>`:""}</div><div class="cue">${C(Nt)}<h2>${Zn(nt.nombre)}</h2>${nt.desc?`<p>${Zn(nt.desc)}</p>`:""}<p class="avi">${ce}</p><dl class="dat"><dt>Tibur\xF3n</dt><dd>${lt.id==="gratis"?"Ninguno, es gratis":lt.id==="lab"?"Laboratorio":lt.corto}</dd>${lt.i==null?"":`<dt>Se abre con</dt><dd>${lt.req}</dd>`}</dl><div class="acc">${gt(nt,Nt)}${c&&Nt==="bloqueado"&&lt===m()?`<button type="button" class="bt" data-subir>${Ve("subir")}Ver c\xF3mo se abre</button>`:""}</div><small class="mu">Dibujo de muestra: no son datos del mercado.</small></div>`;let fe=i(`.pan[data-h="${xt(P)}"]`),oe=fe&&fe.offsetParent&&h==="herr"?fe.getBoundingClientRect():null;if(Ot.style.transition="none",Ot.classList.remove("ab"),Ot.style.setProperty("--ox","0px"),Ot.style.setProperty("--oy","40px"),Ot.style.setProperty("--os",".94"),oe){let xe=Ot.getBoundingClientRect(),Ge=Ot.offsetWidth,fn=Ot.offsetHeight,_=f.x+f.w/2,D=f.y+f.h/2;Ot.style.setProperty("--ox",(oe.x+oe.width/2-_).toFixed(0)+"px"),Ot.style.setProperty("--oy",(oe.y+oe.height/2-D).toFixed(0)+"px"),Ot.style.setProperty("--os",Math.max(.2,Math.min(oe.width/Ge,oe.height/fn*1.2)).toFixed(3)),fe.classList.add("zoom")}Ot.offsetWidth,Ot.style.transition="",_t=performance.now(),Qt("ficha")}let xt=P=>window.CSS&&Pd.escape?Pd.escape(P):P.replace(/"/g,"");function H(){let P=Ot=>{let ce=b(Ot),fe=Fe[an(Ot.s)];return`<button type="button" data-ver="${Ot.id}"><span class="ptl"><canvas data-pan="${Zn(Ot.nombre)}" data-e="${ce}"></canvas></span><span><b>${Zn(Ot.nombre)}</b><small>${fe.corto}</small></span><span class="der">${C(ce)}${u[Ot.id]?`<small>${u[Ot.id]}</small>`:""}</span></button>`},nt=o.filter(Ot=>Ot.s!=="lab"),lt=Ot=>nt.filter(ce=>Ot.includes(b(ce))),Nt=[["Abiertas para ti",lt(["disponible","visitada"])],["En pruebas",lt(["pruebas"])],["Por desbloquear",lt(["bloqueado"])],["En construcci\xF3n",lt(["construir"])]],te=lt(["disponible","visitada"]).length;i("#reg").innerHTML=`${Gt}<h2>Registro</h2><p>Tienes ${te} de ${nt.length} herramientas abiertas. La fecha es la \xFAltima vez que la abriste en este aparato.</p><div class="bar"><i style="width:${te/nt.length*100}%"></i></div>${Nt.filter(([,Ot])=>Ot.length).map(([Ot,ce])=>`<h3>${Ot}</h3><div class="lis">${ce.map(P).join("")}</div>`).join("")}`,Qt("reg"),k(),requestAnimationFrame(()=>s("#reg canvas").forEach(Ot=>wt(Ot,23.4)))}function at(P){window.skcPideNado&&window.skcPideNado(i(P))}function tt(){let P=m(),nt=M(),lt=P?A(P.id):[];i("#con").innerHTML=`${Gt}<h2>Tu progreso</h2><p>El rango se gana operando en Bitunix, no se compra. Tu primer mes sube en vivo; despu\xE9s, lo que operes en un mes define tu rango del siguiente.</p>
  <div class="avi">${P?`Pr\xF3ximo destino: <b>${P.nombre}</b>. ${U(P)}${lt.length?` Ah\xED te espera: ${Zn(L(lt))}.`:""}`:S().cima&&!c?"<b>Tienes todo abierto.</b> Tu cuenta entra a toda La Guarida.":"<b>Llegaste a lo m\xE1s profundo de la ciudad.</b>"}</div>
  <div class="esc">${xl.map(Nt=>`<div class="${E(Nt)?"on":""}"><img src="${Rd}${Nt.animal}.webp" alt="" loading="lazy"><b>${Nt.corto}${nt===Nt?' <span class="yo">Est\xE1s aqu\xED</span>':""}</b><span>${Nt.i?ki(bn[Nt.i]):"1\xAA operaci\xF3n"}</span></div>`).join("")}</div>
  <button type="button" class="bt" data-rango>Ver Tu Rango completo${Ve("sig")}</button>
  ${l.cima?`<div class="avi pv"><b>Ver como otro tibur\xF3n</b><p>Solo t\xFA y los probadores ven esto. Sirve para mirar c\xF3mo se ve lo que est\xE1 cerrado y c\xF3mo se abre. No cambia nada de tu cuenta.</p><div class="ops">${[["-1","Sin tibur\xF3n"],...xl.map(Nt=>[Nt.i,Nt.corto])].map(([Nt,te])=>`<button type="button" class="opc ${c&&c.rankIdx===+Nt?"on":""}" data-como="${Nt}">${te}</button>`).join("")}</div>${c?'<button type="button" class="bt" data-salir>Volver a mi vista</button>':""}</div>`:""}`,at("#con"),Qt("con")}let pt,ct=P=>{let nt=i("#avi");nt.textContent=P,nt.classList.add("ab"),clearTimeout(pt),pt=setTimeout(()=>nt.classList.remove("ab"),3600)},mt={x:0,y:0,z:1,tt:.1,h:0,oy:0},it=null,Bt=-1,$t=1,Vt=null,I=null,de=null,Ht=!1,Rt=P=>new Promise(nt=>setTimeout(nt,hs?Math.min(P,60):P));function rt(P){let nt=Vt.u.A.value,lt=f.h/f.w;if(P==="mapa"){let ce=i("#dock").offsetHeight+(g?78:24);if(g){let Ge=Math.max(.8,Math.min(1.05,(f.h-ce-i("#cab").offsetHeight-44)/.655*nt/f.w));return{x:0,y:0,z:Ge,tt:.1,h:0,oy:(ce/f.h-.5)*lt+.43/nt*Ge}}let fe=ce+40,oe=f.h-104,xe=Math.max(.77,Math.min(1.03,(oe-fe)/(.595/nt*f.w)));return{x:0,y:0,z:xe,tt:.1,h:0,oy:(fe+oe)/2/f.w-.5*lt+.0375/nt*xe}}let Nt=rl[g?"alto":"ancho"][d],te=Nt.z,Ot=Math.max(0,.5-.5/(te*.86)-.015);return{x:Math.max(-Ot,Math.min(Ot,Nt.cx-.5)),y:(.5-Nt.cy)/nt,z:te,tt:.62,h:.4,oy:0}}let be=(P,nt)=>new Promise(lt=>{it&&it.r(),it={a:{...mt},b:rt(P),t:0,d:hs?.01:nt/1e3,r:lt}}),Ut=P=>i("#agua").classList.toggle("ab",P),zt=P=>{h=P,r.dataset.vista=P},T=(P,nt)=>{if(!(P==="mapa"&&h!=="mapa"&&!p&&t.atras()))return v(P,nt)};async function v(P,nt=d){if(P==="registro")return H();if(p||!y)return;let lt=nt!==d,Nt=h;if(P===Nt&&!lt){Tt();return}p=!0,Tt(),Nt==="mapa"&&t.entro();try{let te=Fe[an(nt)];if(P==="mapa")Ut(!0),await Rt(420),d=nt,zt(P),r.classList.remove("dentro"),J(),Ht=!1,Object.assign(mt,rt("sala")),Ut(!1),await be("mapa",1700);else if(Nt!=="mapa"&&!lt)zt(P),k(),P==="herr"&&G(),await Rt(450);else{r.classList.remove("dentro");let Ot=I.prepara(te).catch(()=>{});d=nt;let ce;Nt==="mapa"&&(J(),r.dataset.vista=P,ce=be("sala",1700),await Rt(1150)),Ut(!0),await Rt(430),await Ot,zt(P),J(),await I.entrar(te,E(te)),Ht=!0,ce&&await ce,Ut(!1),r.classList.add("dentro"),P==="herr"&&G(),await Rt(400)}}finally{p=!1}}let G=()=>{let P=i("#ars");P.scrollTop=0,P.classList.remove("va"),P.offsetWidth,P.classList.add("va")};async function ht(){let P=m();if(!P||p||!c)return;Tt(),h!=="mapa"?await v("mapa",P.id):(d=P.id,J(),await Rt(300)),p=!0,t.entro();let nt=c.volumen,lt=bn[P.i],Nt=performance.now(),te=hs?1:1500,Ot=M()?bn[M().i]:0;await new Promise(xe=>{let Ge=fn=>{let _=Math.min(1,(fn-Nt)/te);c.volumen=nt+(lt-nt)*_;let D=i("#nVol"),K=i("#dPro .bar i");D&&(D.textContent=ki(c.volumen)),K&&(K.style.width=Math.min(100,(c.volumen-Ot)/Math.max(1,lt-Ot)*100)+"%"),_<1?requestAnimationFrame(Ge):xe()};requestAnimationFrame(Ge)}),c.rankIdx=P.i,J(),await Rt(1500);let ce=be("sala",1700);await Rt(1100),Ut(!0),await Rt(430),zt("sala"),J(),await I.entrar(P,!1),Ht=!0,Ut(!1),await ce,await Rt(1500),I.abrir(!0),r.classList.add("dentro");let fe=A(P.id).filter(xe=>xe.real==="lista"),oe=A(P.id).length-fe.length;i("#anu").innerHTML=`<h2>${P.corto} abierto</h2><p>${fe.length?Zn(L(fe))+(fe.length>1?" ya son tuyas.":" ya es tuya."):oe?"Sus herramientas todav\xEDa se est\xE1n construyendo o probando.":""}</p>`,i("#anu").classList.add("ab"),await Rt(2600),i("#anu").classList.remove("ab"),p=!1}function st(){Ht&&I.abrir(E(Fe[an(d)])),V="",J()}function bt(P){c=P==null?null:{rankIdx:P,volumen:P<0?0:P===0?3200:bn[P]+((bn[P+1]||bn[P]*1.2)-bn[P])*.4,cima:!1},Tt(),st(),ct(c?"Vista de prueba. Tu cuenta no cambia.":"Volviste a tu vista.")}async function Ct(P){let nt=o.find(lt=>lt.id===P);if(!(!nt||!nt.abre)){u[P]=new Date().toLocaleDateString("es",{day:"numeric",month:"short",year:"numeric"}),ou.pon("skc-guarida3d-visitas",u);try{sessionStorage.setItem("skc-g3d-volver",JSON.stringify({v:h,s:d,t:Date.now()}))}catch{}Ut(!0),setTimeout(()=>Ut(!1),2600),await Rt(260),nt.abre.click()}}e.addEventListener("click",P=>{let nt=P.target.closest("[data-simple],[data-fuera],[data-ir],[data-est],[data-entrar],[data-subir],[data-con],[data-como],[data-salir],[data-rango],[data-paso],[data-sec],[data-abrir],[data-lab],[data-ver],[data-h],[data-cerrar],#sombra");if(!nt||nt.disabled)return;let lt=nt.dataset;if("simple"in lt)return t.simple();if("fuera"in lt)return t.salir();if(lt.ir)return T(lt.ir);if(lt.est)return p?void 0:d===lt.est?v("sala"):(d=lt.est,J());if("entrar"in lt)return v("sala");if("subir"in lt)return ht();if("con"in lt)return tt();if(lt.como!=null)return bt(+lt.como);if("salir"in lt)return bt(null);if("rango"in lt)return t.rango();if(lt.paso){let Nt=Fe[an(d)+ +lt.paso];return Nt&&v(h,Nt.id)}if(lt.sec)return v(h,lt.sec);if(lt.abrir)return Ct(lt.abrir);if("lab"in lt)return v("herr","lab");if(lt.ver)return ie(lt.ver);if(lt.h)return ie(lt.h);if("cerrar"in lt||nt.id==="sombra")return Tt()});let et=P=>{if(!(!y||P.defaultPrevented||document.querySelector(".modal-overlay.open,.modal-overlay.show"))&&(P.key==="Escape"&&(i(".panel.ab")?Tt():h!=="mapa"&&T(h==="herr"?"sala":"mapa")),/^Arrow(Left|Right)$/.test(P.key)&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName)&&!i(".panel.ab")&&!p)){let nt=Fe[an(d)+(P.key==="ArrowRight"?1:-1)];nt&&(h==="mapa"?(d=nt.id,J()):v(h,nt.id))}};document.addEventListener("keydown",et),e.addEventListener("keydown",P=>{let nt=i(".panel.ab");if(P.key!=="Tab"||!nt)return;let lt=[...nt.querySelectorAll("button:not([disabled])")];if(!lt.length)return;let Nt=e.activeElement;P.shiftKey&&Nt===lt[0]?(P.preventDefault(),lt.at(-1).focus()):!P.shiftKey&&Nt===lt.at(-1)&&(P.preventDefault(),lt[0].focus())});let j={x:0,y:0,mx:0,my:0},Mt=null,kt=null;r.addEventListener("pointermove",P=>{if(P.pointerType==="touch")return;j.mx=(P.clientX-f.x)/f.w*2-1,j.my=(P.clientY-f.y)/f.h*2-1;let nt=P.target.closest&&P.target.closest("[data-est]");Mt=nt?nt.dataset.est:null}),r.addEventListener("pointerleave",()=>{j.mx=j.my=0,Mt=null}),r.addEventListener("touchstart",P=>{kt=h==="sala"&&P.touches.length===1&&!i(".panel.ab")?[P.touches[0].clientX,P.touches[0].clientY]:null},{passive:!0}),r.addEventListener("touchend",P=>{if(!kt)return;let nt=P.changedTouches[0],lt=nt.clientX-kt[0],Nt=nt.clientY-kt[1];if(kt=null,Math.abs(lt)>60&&Math.abs(lt)>Math.abs(Nt)*1.8){let te=Fe[an(d)+(lt<0?1:-1)];te&&v("sala",te.id)}},{passive:!0});let R=innerWidth<=900||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,Q=P=>new Promise((nt,lt)=>{let Nt=new Image;Nt.decoding="async",Nt.onload=()=>{let te=new hn(Nt);te.needsUpdate=!0,nt(te)},Nt.onerror=()=>lt(new Error("imagen "+P)),Nt.src=bv+P+Mv}),ut=Math.min(devicePixelRatio||1,R?1.6:1.5),vt="",At=0,It=0;de=new el({canvas:i("#lz"),antialias:!R||(devicePixelRatio||1)<2,powerPreference:"high-performance"}),de.outputColorSpace=Hn,de.autoClear=!1,de.setClearColor(cl,1),new MutationObserver(()=>{eu()&&(i("style").textContent=nu(Kc),r.classList.toggle("claro",ll()),de.setClearColor(cl,1),s("canvas").forEach(P=>{P._p=0}),i("#reg").classList.contains("ab")&&s("#reg canvas").forEach(P=>wt(P,23.4)))}).observe(document.documentElement,{attributes:!0,attributeFilter:["style","data-tono"]}),Vt=gd(Q,R),I=Md(Q,R);let jt=!1,ft=()=>{jt=!0},he=()=>{jt=!1,de.setPixelRatio(ut),de.setSize(x,w,!1),I.tam(x,w,ut)};async function Wt(){let P=++It,nt=t.medidas();if(x=n.clientWidth,w=n.clientHeight,!x||!w)return;f={x:nt.izq,y:nt.arr,w:x-nt.izq-nt.der,h:w-nt.arr},g=f.w<=720,a.style.cssText=`left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px`,r.classList.toggle("movil",g);let lt=f.w/f.h<1?"alto":"ancho";if(lt!==vt){if(await Vt.usar(lt,rl[lt],Fe.map(Ot=>Ot.id)),P!==It)return;vt=lt}ft();let Nt=(f.x+f.w/2)/x-.5,te=.5-(f.y+f.h/2)/w;Vt.u.marco.value.set(x/f.w,w/f.w,Nt*x/f.w,te*w/f.w),Vt.u.ancho.value=g?.013:.0075,J(),it?it.b=rt(h==="mapa"?"mapa":"sala"):Object.assign(mt,rt(h==="mapa"?"mapa":"sala"))}let Lt=P=>{let nt=P.getBoundingClientRect();return{x:nt.x,y:nt.y,w:nt.width,h:nt.height}},le=0,Ie=0,_n=!1,Js=0,di=0,qr=0,$r=P=>P<.5?4*P*P*P:1-Math.pow(-2*P+2,3)/2;function Ks(P){if(!y||(At=requestAnimationFrame(Ks),Js++,R&&!it&&Js%2))return;let nt=(P-le)/1e3,lt=Math.min(.05,Math.max(.001,nt));le=P,hs||(di+=lt);let Nt=20+di;if(!x||!vt)return;if(jt&&he(),it){let fe=it;fe.t=Math.min(1,fe.t+Math.min(.12,nt)/fe.d);let oe=$r(fe.t);for(let xe in mt)mt[xe]=xe==="z"?Math.exp(Math.log(fe.a.z)+(Math.log(fe.b.z)-Math.log(fe.a.z))*oe):fe.a[xe]+(fe.b[xe]-fe.a[xe])*oe;fe.t>=1&&(it=null,fe.r())}let te=1-Math.exp(-lt*3);j.x+=(j.mx-j.x)*te,j.y+=(j.my-j.y)*te;let Ot=Vt.u;if(Ht)I.cuadro(Nt,hs?.02:lt,h==="sala"?Lt(i(".foso")):null,h==="herr"?1:0,j),de.clear(),I.pinta(de);else{let fe=Fe.slice(0,8).filter(E).length-1;Bt+=(fe-Bt)*(1-Math.exp(-lt*1.7)),$t+=(Math.min(7,an(d))-$t)*te*1.4,Ot.abierto.value=Bt,Ot.sel.value=$t,Ot.C.value.set(mt.x,mt.y),Ot.Z.value=mt.z,Ot.tt.value=mt.tt,Ot.hondo.value=mt.h,Ot.off.value.set(0,mt.oy),Ot.par.value.set(-j.x*.022,j.y*.012),Ot.ver.value=Math.max(0,1-mt.h*2.6),Fe.forEach((oe,xe)=>{let Ge=Ot.luz.value[xe],fn=oe.id==="lab"?.8:E(oe)?1:m()===oe?.42:.1;Ge.x+=(fn-Ge.x)*te*.6,Ge.y+=(((oe.id===d||oe.id===Mt)&&h==="mapa"?1:0)-Ge.y)*te*1.6}),Vt.anima(Nt,hs?0:lt,Math.min(4.2,f.w/1100*2.6+.8)*ut*.52),de.clear(),Vt.pinta(de,Ot.ver.value>.01),Fe.forEach((oe,xe)=>{let Ge=Vt.proyecta(xe),fn=F[xe],_=fn.offsetWidth,D=fn.offsetHeight,K=g?14:16,q=fn.classList,$=Ge.x*x-f.x,St=Ge.y*w-f.y;q.contains("ab")?($-=_/2,St-=K):q.contains("ar")?($-=_/2,St-=D-K):q.contains("iz")?($-=_-K,St-=D/2):($-=K,St-=D/2),h==="mapa"&&!it&&($=Math.max(6,Math.min(f.w-_-6,$))),fn.style.transform=`translate(${$.toFixed(1)}px,${St.toFixed(1)}px)`})}if(P-qr>48){qr=P;let fe=Nt*1;if(i("#ficha").classList.contains("ab")){let oe=i("#ficha canvas");oe&&wt(oe,fe)}else if(h==="herr")for(let oe of dt)oe._v!==!1&&(oe.dataset.e!=="bloqueado"||!oe._p||oe.width<2)&&(wt(oe,fe+(oe._d=oe._d||Math.random()*9)),oe._p=1)}nt>(R?.043:.024)&&nt<.3?Ie++:Ie=Math.max(0,Ie-.35),Ie>40&&(Ie=0,ut>.62?(ut=Math.max(.6,ut*.82),ft()):Ot.pasos.value>7?Ot.pasos.value=7:_n||(_n=!0,ct("Si la sientes lenta, arriba puedes pasar a la vista simple.")))}let Fn=()=>{cancelAnimationFrame(At),le=performance.now(),y&&!document.hidden&&(At=requestAnimationFrame(Ks))};document.addEventListener("visibilitychange",Fn),i("#lz").addEventListener("webglcontextlost",P=>{P.preventDefault(),y=!1,t.falla()}),new ResizeObserver(()=>{y&&Wt()}).observe(n);async function Vi(){let P=await t.progreso().catch(()=>null);l=P?{...P,cargado:!0}:{...l,cargado:!0};let nt=M();h==="mapa"&&!p&&!Vi.ya&&(d=nt?nt.id:"gratis",Vi.ya=1),Ht&&I.abrir(E(Fe[an(d)])),V="",J(),h==="mapa"&&vt&&!it&&Object.assign(mt,rt("mapa"))}return{async mostrar(P){if(y=!0,o=jc(),u=ou.lee("skc-guarida3d-visitas"),V="",P||(zt("mapa"),r.classList.remove("dentro"),Ht=!1),await Wt(),!!y){if(J(),Fn(),Vi(),P&&P.s&&an(P.s)>=0){Vi.ya=1,d=P.s;let nt=Fe[an(d)];await I.prepara(nt),await I.entrar(nt,E(nt)),Ht=!0,zt(P.v==="sala"?"sala":"herr"),J(),Object.assign(mt,rt("sala")),r.classList.add("dentro"),h==="herr"&&G()}r.classList.remove("carga"),Ut(!1)}},async alMapa(){for(;p;)await Rt(80);y&&h!=="mapa"&&await v("mapa")},volvio(){Ut(!1),Fn()},ocultar(){y=!1,cancelAnimationFrame(At),Tt(),Ut(!1)},refresca:Wt,ir:v,estado:()=>({vista:h,sel:d,ocupado:p,vivo:y,previa:c,pr:ut,enSala:Ht,rank:S().rankIdx,n:o.length}),_:{avanza(P){for(let nt=0;nt<P*25;nt++)di+=.04,Ht?I.cuadro(20+di,.04,h==="sala"?Lt(i(".foso")):null,h==="herr"?1:0,j):Vt.anima(20+di,.04,2)}}}}var Pd=window.CSS;window.SkcGuarida3D={montar:wv};})();
