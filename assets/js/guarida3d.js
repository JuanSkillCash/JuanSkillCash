/* GENERADO: no editar. Fuente en scripts/guarida3d/ (construir.sh). Incluye three.js (MIT). */
(()=>{var cu=0,El=1,uu=2;var dr=1,hu=2,Rs=3,Di=0,rn=1,Ft=2,es=0,Ps=1,Cl=2,Rl=3,Pl=4,Ni=5;var Dn=100,du=101,fu=102,pu=103,mu=104,Is=200,Sn=201,gu=202,xu=203,Il=204,Ls=205,vu=206,_u=207,yu=208,bu=209,Mu=210,Su=211,wu=212,Au=213,Tu=214,ua=0,ha=1,da=2,bs=3,fa=4,pa=5,ma=6,ga=7,Ll=0,Eu=1,Cu=2,Jn=0,Dl=1,Nl=2,Ul=3,Fl=4,Ol=5,Bl=6,zl=7;var kl=300,pi=301,Ui=302,fr=303,pr=304,xa=1e3,Hn=1001,Ms=1002,Pt=1003,Ha=1004;var Vl=1005;var Wt=1006,Ru=1007;var ts=1008;var xn=1009,Gl=1010,Hl=1011,Ds=1012,Wa=1013,Nn=1014,ln=1015,Un=1016,Xa=1017,qa=1018,ns=1020,Wl=35902,Xl=35899,ql=1021,$l=1022,Fn=1023,Xn=1026,Kn=1027,Yl=1028,$a=1029,Fi=1030,Ya=1031;var Za=1033,mr=33776,gr=33777,xr=33778,vr=33779,Ja=35840,Ka=35841,ja=35842,Qa=35843,eo=36196,to=37492,no=37496,io=37488,so=37489,_r=37490,ro=37491,ao=37808,oo=37809,lo=37810,co=37811,uo=37812,ho=37813,fo=37814,po=37815,mo=37816,go=37817,xo=37818,vo=37819,_o=37820,yo=37821,bo=36492,Mo=36494,So=36495,wo=36283,Ao=36284,yr=36285,To=36286;var js=2300,va=2301,la=2302,yl=2303,bl=2400,Ml=2401,Sl=2402;var Pu=3200;var Zl=0,Iu=1,qt="",pn="srgb",di="srgb-linear",Qs="linear",vt="srgb";var ca=7680;var Lu=519,Du=512,Nu=513,Uu=514,Jl=515,Fu=516,Ou=517,Kl=518,jl=519,Bu=35044;var Ql="300 es",bn=2e3,er=2001;function $h(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Yh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yh.Float16Array=Float16Array);function Zh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=tr("canvas");return i.style.display="block",i}var Uc={},Ss=null;function ec(...i){let e="THREE."+i.shift();Ss?Ss("log",e,...i):console.log(e,...i)}function ku(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=ku(i);let e="THREE."+i.shift();if(Ss)Ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=ku(i);let e="THREE."+i.shift();if(Ss)Ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wn(...i){let e=i.join(" ");e in Uc||(Uc[e]=!0,Je(...i))}function Vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gu={[ua]:ua,[da]:ma,[fa]:fa,[bs]:pa,[ha]:ha,[ma]:da,[ga]:ga,[pa]:bs},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yo=Math.PI/180,_a=180/Math.PI;function br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Jh(i,e){return(i%e+e)%e}function Zo(i,e,t){return(1-t)*i+t*e}function Eo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var oc=class oc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oc.prototype.isVector2=!0;var $e=oc,$n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],x=r[a+2],b=r[a+3];if(d!==b||l!==h||c!==m||u!==x){let f=l*h+c*m+u*x+d*b;f<0&&(h=-h,m=-m,x=-x,b=-b,f=-f);let g=1-o;if(f<.9995){let A=Math.acos(f),C=Math.sin(A);g=Math.sin(g*A)/C,o=Math.sin(o*A)/C,l=l*g+h*o,c=c*g+m*o,u=u*g+x*o,d=d*g+b*o}else{l=l*g+h*o,c=c*g+m*o,u=u*g+x*o,d=d*g+b*o;let A=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=A,c*=A,u*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+u*d+l*m-c*h,e[t+1]=l*x+u*h+c*d-o*m,e[t+2]=c*x+u*m+o*h-l*d,e[t+3]=u*x-o*d-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d-h*m*x;break;case"YXZ":this._x=h*u*d+c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d+h*m*x;break;case"ZXY":this._x=h*u*d-c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d-h*m*x;break;case"ZYX":this._x=h*u*d-c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d+h*m*x;break;case"YZX":this._x=h*u*d+c*m*x,this._y=c*m*d+h*u*x,this._z=c*u*x-h*m*d,this._w=c*u*d-h*m*x;break;case"XZY":this._x=h*u*d-c*m*x,this._y=c*m*d-h*u*x,this._z=c*u*x+h*m*d,this._w=c*u*d+h*m*x;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lc=class lc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jo.copy(this).projectOnVector(e),this.sub(Jo)}reflect(e){return this.sub(Jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lc.prototype.isVector3=!0;var z=lc,Jo=new z,Fc=new $n,cc=class cc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],m=n[5],x=n[8],b=s[0],f=s[3],g=s[6],A=s[1],C=s[4],T=s[7],E=s[2],S=s[5],p=s[8];return r[0]=a*b+o*A+l*E,r[3]=a*f+o*C+l*S,r[6]=a*g+o*T+l*p,r[1]=c*b+u*A+d*E,r[4]=c*f+u*C+d*S,r[7]=c*g+u*T+d*p,r[2]=h*b+m*A+x*E,r[5]=h*f+m*C+x*S,r[8]=h*g+m*T+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,x=t*d+n*h+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=d*b,e[1]=(s*c-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=h*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=m*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ko.makeScale(e,t)),this}rotate(e){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ko.makeRotation(-e)),this}translate(e,t){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cc.prototype.isMatrix3=!0;var Ke=cc,Ko=new Ke,Oc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qh(){let i={enabled:!0,workingColorSpace:di,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qt?Qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[di]:{primaries:e,whitePoint:n,transfer:Qs,toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var mt=Qh();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=tr("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ed=0,ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jo(s[a].image)):r.push(jo(s[a]))}else r=jo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var td=0,Qo=new z,Qt=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=Wt,a=ts,o=Fn,l=xn,c=i.DEFAULT_ANISOTROPY,u=qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=br(),this.name="",this.source=new ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xa:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Ms:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xa:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Ms:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=kl;Qt.DEFAULT_ANISOTROPY=1;var uc=class uc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],x=l[9],b=l[2],f=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-b)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+b)<.1&&Math.abs(x+f)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,T=(m+1)/2,E=(g+1)/2,S=(u+h)/4,p=(d+b)/4,M=(x+f)/4;return C>T&&C>E?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=S/n,r=p/n):T>E?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=M/r),this.set(n,s,r,t),this}let A=Math.sqrt((f-x)*(f-x)+(d-b)*(d-b)+(h-u)*(h-u));return Math.abs(A)<.001&&(A=1),this.x=(f-x)/A,this.y=(d-b)/A,this.z=(h-u)/A,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uc.prototype.isVector4=!0;var gt=uc,ba=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ga=class Ga{constructor(e,t,n,s,r,a,o,l,c,u,d,h,m,x,b,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,m,x,b,f)}set(e,t,n,s,r,a,o,l,c,u,d,h,m,x,b,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=m,g[7]=x,g[11]=b,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ga().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),a=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*d,x=o*u,b=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+x*c,t[5]=h-b*c,t[9]=-o*l,t[2]=b-h*c,t[6]=x+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,m=l*d,x=c*u,b=c*d;t[0]=h+b*o,t[4]=x*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-x,t[6]=b+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,m=l*d,x=c*u,b=c*d;t[0]=h-b*o,t[4]=-a*d,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,m=a*d,x=o*u,b=o*d;t[0]=l*u,t[4]=x*c-m,t[8]=h*c+b,t[1]=l*d,t[5]=b*c+h,t[9]=m*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,x=o*l,b=o*c;t[0]=l*u,t[4]=b-h*d,t[8]=x*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+x,t[10]=h-b*d}else if(e.order==="XZY"){let h=a*l,m=a*c,x=o*l,b=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+b,t[5]=a*u,t[9]=m*d-x,t[2]=x*d-m,t[6]=o*u,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nd,e,id)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Mi.crossVectors(n,dn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Mi.crossVectors(n,dn)),Mi.normalize(),Ur.crossVectors(dn,Mi),s[0]=Mi.x,s[4]=Ur.x,s[8]=dn.x,s[1]=Mi.y,s[5]=Ur.y,s[9]=dn.y,s[2]=Mi.z,s[6]=Ur.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],m=n[13],x=n[2],b=n[6],f=n[10],g=n[14],A=n[3],C=n[7],T=n[11],E=n[15],S=s[0],p=s[4],M=s[8],N=s[12],R=s[1],L=s[5],$=s[9],U=s[13],G=s[2],H=s[6],F=s[10],B=s[14],K=s[3],O=s[7],X=s[11],de=s[15];return r[0]=a*S+o*R+l*G+c*K,r[4]=a*p+o*L+l*H+c*O,r[8]=a*M+o*$+l*F+c*X,r[12]=a*N+o*U+l*B+c*de,r[1]=u*S+d*R+h*G+m*K,r[5]=u*p+d*L+h*H+m*O,r[9]=u*M+d*$+h*F+m*X,r[13]=u*N+d*U+h*B+m*de,r[2]=x*S+b*R+f*G+g*K,r[6]=x*p+b*L+f*H+g*O,r[10]=x*M+b*$+f*F+g*X,r[14]=x*N+b*U+f*B+g*de,r[3]=A*S+C*R+T*G+E*K,r[7]=A*p+C*L+T*H+E*O,r[11]=A*M+C*$+T*F+E*X,r[15]=A*N+C*U+T*B+E*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],m=e[14],x=e[3],b=e[7],f=e[11],g=e[15],A=l*m-c*h,C=o*m-c*d,T=o*h-l*d,E=a*m-c*u,S=a*h-l*u,p=a*d-o*u;return t*(b*A-f*C+g*T)-n*(x*A-f*E+g*S)+s*(x*C-b*E+g*p)-r*(x*T-b*S+f*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],m=e[11],x=e[12],b=e[13],f=e[14],g=e[15],A=t*o-n*a,C=t*l-s*a,T=t*c-r*a,E=n*l-s*o,S=n*c-r*o,p=s*c-r*l,M=u*b-d*x,N=u*f-h*x,R=u*g-m*x,L=d*f-h*b,$=d*g-m*b,U=h*g-m*f,G=A*U-C*$+T*L+E*R-S*N+p*M;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/G;return e[0]=(o*U-l*$+c*L)*H,e[1]=(s*$-n*U-r*L)*H,e[2]=(b*p-f*S+g*E)*H,e[3]=(h*S-d*p-m*E)*H,e[4]=(l*R-a*U-c*N)*H,e[5]=(t*U-s*R+r*N)*H,e[6]=(f*T-x*p-g*C)*H,e[7]=(u*p-h*T+m*C)*H,e[8]=(a*$-o*R+c*M)*H,e[9]=(n*R-t*$-r*M)*H,e[10]=(x*S-b*T+g*A)*H,e[11]=(d*T-u*S-m*A)*H,e[12]=(o*N-a*L-l*M)*H,e[13]=(t*L-n*N+s*M)*H,e[14]=(b*C-x*E-f*A)*H,e[15]=(u*E-d*C+h*A)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,x=r*d,b=a*u,f=a*d,g=o*d,A=l*c,C=l*u,T=l*d,E=n.x,S=n.y,p=n.z;return s[0]=(1-(b+g))*E,s[1]=(m+T)*E,s[2]=(x-C)*E,s[3]=0,s[4]=(m-T)*S,s[5]=(1-(h+g))*S,s[6]=(f+A)*S,s[7]=0,s[8]=(x+C)*p,s[9]=(f-A)*p,s[10]=(1-(h+b))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,u=1/o,d=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=bn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),x,b;if(l)x=r/(a-r),b=a*r/(a-r);else if(o===bn)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===er)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=bn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),x,b;if(l)x=1/(a-r),b=a/(a-r);else if(o===bn)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===er)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ga.prototype.isMatrix4=!0;var bt=Ga,ls=new z,En=new bt,nd=new z(0,0,0),id=new z(1,1,1),Mi=new z,Ur=new z,dn=new z,zc=new bt,kc=new $n,Ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kc.setFromEuler(this),this.setFromQuaternion(kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sd=0,Vc=new z,cs=new $n,ai=new bt,Fr=new z,Ys=new z,rd=new z,ad=new $n,Gc=new z(1,0,0),Hc=new z(0,1,0),Wc=new z(0,0,1),Xc={type:"added"},od={type:"removed"},us={type:"childadded",child:null},el={type:"childremoved",child:null},tl=!0,nl=!0,Ln=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Ti,n=new $n,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Ke}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=tl,this.matrixWorldAutoUpdate=nl,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(Gc,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(Wc,e)}translateOnAxis(e,t){return Vc.copy(e).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gc,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(Wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Ys,Fr,this.up):ai.lookAt(Fr,Ys,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ai),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xc),us.child=e,this.dispatchEvent(us),us.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(od),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xc),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,rd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl=e}};Ln.DEFAULT_UP=new z(0,1,0);var Yi=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},ld={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let f=t.getJointPose(b,n),g=this._getHandJoint(c,b);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,x=.005;c.inputState.pinching&&h>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ld)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Hi={h:0,s:0,l:0};function il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Jh(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=il(a,r,e+1/3),this.g=il(a,r,e),this.b=il(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=Hu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return mt.workingToColorSpace(jt.copy(this),e),Math.round(pt(jt.r*255,0,255))*65536+Math.round(pt(jt.g*255,0,255))*256+Math.round(pt(jt.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=pn){mt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(Hi),Cn.s===0&&(Cn.h=Hi.h),Hi.s===0&&(Hi.h=Cn.h);let n=Zo(Cn.h,Hi.h,t),s=Zo(Cn.s,Hi.s,t),r=Zo(Cn.l,Hi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new rt;rt.NAMES=Hu;var Yn=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new z,oi=new z,sl=new z,li=new z,hs=new z,ds=new z,qc=new z,rl=new z,al=new z,ol=new z,ll=new gt,cl=new gt,ul=new gt,sr=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),oi.subVectors(n,t),sl.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(oi),l=Rn.dot(sl),c=oi.dot(oi),u=oi.dot(sl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ll.setScalar(0),cl.setScalar(0),ul.setScalar(0),ll.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ll,r.x),a.addScaledVector(cl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),oi.subVectors(e,t),Rn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Rn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;hs.subVectors(s,n),ds.subVectors(r,n),rl.subVectors(e,n);let l=hs.dot(rl),c=ds.dot(rl);if(l<=0&&c<=0)return t.copy(n);al.subVectors(e,s);let u=hs.dot(al),d=ds.dot(al);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(hs,a);ol.subVectors(e,r);let m=hs.dot(ol),x=ds.dot(ol);if(x>=0&&m<=x)return t.copy(r);let b=m*c-l*x;if(b<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(ds,o);let f=u*x-m*d;if(f<=0&&d-u>=0&&m-x>=0)return qc.subVectors(r,s),o=(d-u)/(d-u+(m-x)),t.copy(s).addScaledVector(qc,o);let g=1/(f+b+h);return a=b*g,o=h*g,t.copy(n).addScaledVector(hs,a).addScaledVector(ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ei=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zs),Br.subVectors(this.max,Zs),fs.subVectors(e.a,Zs),ps.subVectors(e.b,Zs),ms.subVectors(e.c,Zs),!hl(cd,fs,ps,ms,Br)))return!1;Si.subVectors(ps,fs),wi.subVectors(ms,ps),Wi.subVectors(fs,ms);let t=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Wi.z,Wi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Wi.z,0,-Wi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Wi.y,Wi.x,0];return hl(t,fs,ps,ms,Br)?(zr.crossVectors(Si,wi),t=[zr.x,zr.y,zr.z],hl(t,fs,ps,ms,Br)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new z,new z,new z,new z,new z,new z,new z,new z],Pn=new z,Or=new Ei,fs=new z,ps=new z,ms=new z,Si=new z,wi=new z,Wi=new z,Zs=new z,Br=new z,zr=new z,Xi=new z,cd=[1,0,0,0,1,0,0,0,1];function hl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),u=n.dot(Xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ot=new z,kr=new $e,ud=0,Ut=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ud++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=e!==void 0?tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jh(e,this.array)}};var Ts=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Es=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},hd=new Ei,Js=new z,dl=new z,Zi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(dl)),this.expandByPoint(Js.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dd=0,yn=new bt,fl=new Ln,gs=new z,fn=new Ei,Ks=new Ei,Vn=new z,Vr=new z,Gr=new z,Bt=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($h(e)?Es:Ts)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vr.addVectors(this.boundingBox.min,fn.min),Gr.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Vr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Vr.addVectors(fn.min,Ks.min),Gr.addVectors(fn.max,Ks.max),fn.expandByPoint(Vr),fn.expandByPoint(Gr)):(fn.expandByPoint(Ks.min),fn.expandByPoint(Ks.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Vn.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(e,c),Vn.add(gs)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new z,l[N]=new z;let u=new z,d=new z,h=new z,m=new $e,x=new $e,b=new $e,f=new z,g=new z;function A(N,R,L){c[N]=c[R]=c[L]=1,u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,L),m.fromBufferAttribute(r,N),x.fromBufferAttribute(r,R),b.fromBufferAttribute(r,L),d.sub(u),h.sub(u),x.sub(m),b.sub(m);let $=1/(x.x*b.y-b.x*x.y);isFinite($)&&(f.copy(d).multiplyScalar(b.y).addScaledVector(h,-x.y).multiplyScalar($),g.copy(h).multiplyScalar(x.x).addScaledVector(d,-b.x).multiplyScalar($),o[N].add(f),o[R].add(f),o[L].add(f),l[N].add(g),l[R].add(g),l[L].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let N=0,R=C.length;N<R;++N){let L=C[N],$=L.start,U=L.count;for(let G=$,H=Math.min(e.count,$+U);G<H;G+=3)A(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let T=new z,E=new z,S=new z,p=new z;function M(N){S.fromBufferAttribute(s,N),p.copy(S);let R=o[N];T.copy(R),T.sub(S.multiplyScalar(S.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(p.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(p,T).normalize()),E.crossVectors(p,R);let $=E.dot(l[N])<0?-1:1;a.setXYZW(N,T.x,T.y,T.z,$)}for(let N=0,R=n.count;N<R;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(e)for(let h=0,m=e.count;h<m;h+=3){let x=e.getX(h+0),b=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vn.fromBufferAttribute(e,t),Vn.normalize(),e.setXYZ(t,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,x=0;for(let b=0,f=l.length;b<f;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*u;for(let g=0;g<u;g++)h[x++]=c[m++]}return new Ut(h,u,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=e(h,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pl=new z,fd=new z,pd=new Ke,In=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pl.subVectors(n,t).cross(fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pd.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},md=0,Ci=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=br(),this.name="",this.type="Material",this.blending=Ps,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Ls,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ui=new z,ml=new z,Hr=new z,Wr=new z,rr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ml.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Wr.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Hr),o=Wr.dot(this.direction),l=-Wr.dot(Hr),c=Wr.lengthSq(),u=Math.abs(1-a*a),d,h,m,x;if(u>0)if(d=a*l-o,h=a*o-l,x=r*u,d>=0)if(h>=-x)if(h<=x){let b=1/u;d*=b,h*=b,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ml).addScaledVector(Hr,h),m}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,m=e.z-a.z,x=t.x-a.x,b=t.y-a.y,f=t.z-a.z,g=n.x-a.x,A=n.y-a.y,C=n.z-a.z,T=Math.abs(l),E=Math.abs(c),S=Math.abs(u),p,M,N,R,L,$,U,G,H,F,B,K;if(T>=E&&T>=S?(N=l,$=d,H=x,K=g,l>=0?(p=c,M=u,R=h,L=m,U=b,G=f,F=A,B=C):(p=u,M=c,R=m,L=h,U=f,G=b,F=C,B=A)):E>=S?(N=c,$=h,H=b,K=A,c>=0?(p=u,M=l,R=m,L=d,U=f,G=x,F=C,B=g):(p=l,M=u,R=d,L=m,U=x,G=f,F=g,B=C)):(N=u,$=m,H=f,K=C,u>=0?(p=l,M=c,R=d,L=h,U=x,G=b,F=g,B=A):(p=c,M=l,R=h,L=d,U=b,G=x,F=A,B=g)),N===0)return null;let O=p/N,X=M/N,de=1/N,he=R-O*$,He=L-X*$,j=U-O*H,ue=G-X*H,Te=F-O*K,ne=B-X*K,ie=Te*ue-ne*j,fe=he*ne-He*Te,Fe=j*He-ue*he;if(s){if(ie<0||fe<0||Fe<0)return null}else if((ie<0||fe<0||Fe<0)&&(ie>0||fe>0||Fe>0))return null;let Be=ie+fe+Fe;if(Be===0)return null;let tt=de*(ie*$+fe*H+Fe*K);return(Be>0?tt<0:tt>0)?null:this.at(tt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sa=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$c=new bt,qi=new rr,Xr=new Zi,Yc=new z,qr=new z,$r=new z,Yr=new z,Zc=new z,Jc=new z,Kc=new z,Zr=new $e,Jr=new $e,Kr=new $e,gl=new gt,jr=new gt,jc=new z,Qr=new z,It=class extends Ln{constructor(e=new Bt,t=new Sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){jr.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(gl.fromBufferAttribute(a[c],t),o?jr.addScaledVector(gl,d):jr.addScaledVector(gl.sub(n),d))}n.add(jr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(Xr.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Xr,Yc)===null||qi.origin.distanceToSquared(Yc)>(e.far-e.near)**2))&&($c.copy(r).invert(),qi.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let f=h[x],g=a[f.materialIndex],A=Math.max(f.start,m.start),C=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let T=A,E=C;T<E;T+=3){let S=o.getX(T),p=o.getX(T+1),M=o.getX(T+2);s=ea(this,g,e,n,c,u,d,S,p,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let f=x,g=b;f<g;f+=3){let A=o.getX(f),C=o.getX(f+1),T=o.getX(f+2);s=ea(this,a,e,n,c,u,d,A,C,T),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let f=h[x],g=a[f.materialIndex],A=Math.max(f.start,m.start),C=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let T=A,E=C;T<E;T+=3){let S=T,p=T+1,M=T+2;s=ea(this,g,e,n,c,u,d,S,p,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let f=x,g=b;f<g;f+=3){let A=f,C=f+1,T=f+2;s=ea(this,a,e,n,c,u,d,A,C,T),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function gd(i,e,t,n,s,r,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;Qr.copy(o),Qr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qr);return c<t.near||c>t.far?null:{distance:c,point:Qr.clone(),object:i}}function ea(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,qr),i.getVertexAttribute("position",l,$r),i.getVertexAttribute("position",c,Yr);let u=gd(i,e,t,n,qr,$r,Yr,jc);if(u){let d=new z;sr.getBarycoord(jc,qr,$r,Yr,d),s&&(i.getVertexAttribute("uv",o,Zr),i.getVertexAttribute("uv",l,Jr),i.getVertexAttribute("uv",c,Kr),u.uv=new $e().addScaledVector(Zr,d.x).addScaledVector(Jr,d.y).addScaledVector(Kr,d.z)),r&&(i.getVertexAttribute("uv1",o,Zr),i.getVertexAttribute("uv1",l,Jr),i.getVertexAttribute("uv1",c,Kr),u.uv1=new $e().addScaledVector(Zr,d.x).addScaledVector(Jr,d.y).addScaledVector(Kr,d.z)),a&&(i.getVertexAttribute("normal",o,Zc),i.getVertexAttribute("normal",l,Jc),i.getVertexAttribute("normal",c,Kc),u.normal=new z().addScaledVector(Zc,d.x).addScaledVector(Jc,d.y).addScaledVector(Kc,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};sr.getNormal(qr,$r,Yr,h.normal),u.face=h,u.barycoord=d}return u}var wa=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Pt,u=Pt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var $i=new Zi,xd=new $e(.5,.5),ta=new z,Ji=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],x=r[8],b=r[9],f=r[10],g=r[11],A=r[12],C=r[13],T=r[14],E=r[15];if(s[0].setComponents(c-a,m-u,g-x,E-A).normalize(),s[1].setComponents(c+a,m+u,g+x,E+A).normalize(),s[2].setComponents(c+o,m+d,g+b,E+C).normalize(),s[3].setComponents(c-o,m-d,g-b,E-C).normalize(),n)s[4].setComponents(l,h,f,T).normalize(),s[5].setComponents(c-l,m-h,g-f,E-T).normalize();else if(s[4].setComponents(c-l,m-h,g-f,E-T).normalize(),t===bn)s[5].setComponents(c+l,m+h,g+f,E+T).normalize();else if(t===er)s[5].setComponents(l,h,f,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=xd.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ta.x=s.normal.x>0?e.max.x:e.min.x,ta.y=s.normal.y>0?e.max.y:e.min.y,ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=new bt,Aa=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Qc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ta=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eu=new bt,wl=new rr,na=new Zi,ia=new z,Ki=class extends Ln{constructor(e=new Bt,t=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;eu.copy(s).invert(),wl.copy(e.ray).applyMatrix4(eu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=h,b=m;x<b;x++){let f=c.getX(x);ia.fromBufferAttribute(d,f),tu(ia,f,l,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=h,b=m;x<b;x++)ia.fromBufferAttribute(d,x),tu(ia,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tu(i,e,t,n,s,r,a){let o=wl.distanceSqToPoint(i);if(o<t){let l=new z;wl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ar=class extends Qt{constructor(e=[],t=pi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var fi=class extends Qt{constructor(e,t,n=Nn,s,r,a,o=Pt,l=Pt,c,u=Xn,d=1){if(u!==Xn&&u!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},or=class extends fi{constructor(e,t=Nn,n=pi,s,r,a=Pt,o=Pt,l,c=Xn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lr=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ri=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function x(b,f,g,A,C,T,E,S,p,M,N){let R=T/p,L=E/M,$=T/2,U=E/2,G=S/2,H=p+1,F=M+1,B=0,K=0,O=new z;for(let X=0;X<F;X++){let de=X*L-U;for(let he=0;he<H;he++){let He=he*R-$;O[b]=He*A,O[f]=de*C,O[g]=G,c.push(O.x,O.y,O.z),O[b]=0,O[f]=0,O[g]=S>0?1:-1,u.push(O.x,O.y,O.z),d.push(he/p),d.push(1-X/M),B+=1}}for(let X=0;X<M;X++)for(let de=0;de<p;de++){let he=h+de+H*X,He=h+de+H*(X+1),j=h+(de+1)+H*(X+1),ue=h+(de+1)+H*X;l.push(he,He,ue),l.push(He,j,ue),K+=6}o.addGroup(m,K,N),m+=K,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ea=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,m=(a-u)/h;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new $e:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new bt;for(let m=0;m<=e;m++){let x=m/e;s[m]=this.getTangentAt(x,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(pt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,x))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(pt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],m*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function nc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,m*=u,s(a,o,h,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var nu=new z,iu=new z,xl=new nc,vl=new nc,_l=new nc,cr=class extends Ea{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(iu.subVectors(s[0],s[1]).add(s[0]),c=iu);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),m),b=Math.pow(d.distanceToSquared(h),m),f=Math.pow(h.distanceToSquared(u),m);b<1e-4&&(b=1),x<1e-4&&(x=b),f<1e-4&&(f=b),xl.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,x,b,f),vl.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,x,b,f),_l.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,x,b,f)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),vl.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),_l.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(xl.calc(l),vl.calc(l),_l.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Xt=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,m=[],x=[],b=[],f=[];for(let g=0;g<u;g++){let A=g*h-a;for(let C=0;C<c;C++){let T=C*d-r;x.push(T,-A,0),b.push(0,0,1),f.push(C/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let A=0;A<o;A++){let C=A+c*g,T=A+c*(g+1),E=A+1+c*(g+1),S=A+1+c*g;m.push(C,T,S),m.push(T,E,S)}this.setIndex(m),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(b,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(su(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(su(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=is(i[t]);for(let s in n)e[s]=n[s]}return e}function su(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ic(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Wu={clone:is,merge:en},_d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ca=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ra=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pa=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends Pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ml:r=e,o=2*t-n;break;case Sl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ml:a=e,l=2*n-t;break;case Sl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),b=x*x,f=b*x,g=-h*f+2*h*b-h*x,A=(1+h)*f+(-1.5-2*h)*b+(-.5+h)*x+1,C=(-1-m)*f+(1.5+m)*b+.5*x,T=m*f-m*b;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+A*a[c+E]+C*a[l+E]+T*a[d+E];return r}},La=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Da=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Na=class extends Pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(n-t)/(s-t),b=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*b+a[l+f]*x;return r}let h=o*2,m=e-1;for(let x=0;x!==o;++x){let b=a[c+x],f=a[l+x],g=m*h+x*2,A=d[g],C=d[g+1],T=e*h+x*2,E=u[T],S=u[T+1],p=Md(n,t,A,E,s);r[x]=Xu(p,b,C,S,f)}return r}};function Xu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Md(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Xu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),sa(e.settings)&&(n.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Na(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case va:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break;case yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;sa(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;sa(this.settings)&&(au(this.settings.inTangents,e),au(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Zh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,m=d+n;for(let x=0;x!==n;++x){let b=t[d+x];if(b!==t[h+x]||b!==t[m+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ru(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function au(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=va;var Ii=class extends gn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=js;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="color";var Fa=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="number";var Oa=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)$n.slerpFlat(r,0,a,c-o,a,c,l);return r}},ur=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends gn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=js;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="vector";var za=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],x=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qu=new za,ka=class{constructor(e){this.manager=e!==void 0?e:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=new z,aa=new $n,Gn=new z,hr=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ra,aa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,Gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ra,aa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,Gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ai=new z,ou=new $e,lu=new $e,sn=class extends hr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,ou,lu),t.subVectors(lu,ou)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ji=class extends hr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qi=class extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vs=-90,_s=1,Cs=class extends Ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(vs,_s,e,t);s.layers=this.layers,this.add(s);let r=new sn(vs,_s,e,t);r.layers=this.layers,this.add(r);let a=new sn(vs,_s,e,t);a.layers=this.layers,this.add(a);let o=new sn(vs,_s,e,t);o.layers=this.layers,this.add(o);let l=new sn(vs,_s,e,t);l.layers=this.layers,this.add(l);let c=new sn(vs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Va=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sc="\\[\\]\\.:\\/",Sd=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",wd="[^"+sc.replace("\\.","")+"]",Ad=/((?:WC+[\/:])*)/.source.replace("WC",rc),Td=/(WCOD+)?/.source.replace("WCOD",wd),Ed=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),Cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),Rd=new RegExp("^"+Ad+Td+Ed+Cd+"$"),Pd=["material","materials","bones","map"],oa=["__proto__","constructor","prototype"],Al=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sd,"")}static parseTrackName(e){let t=Rd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(oa.includes(n)||oa.includes(t.objectIndex)||oa.includes(s)||oa.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Al;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tx=new Float32Array(1);var hc=class hc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};hc.prototype.isMatrix2=!0;var Tl=hc;function ac(i,e,t,n){let s=Id(n);switch(t){case ql:return i*e;case Yl:return i*e/s.components*s.byteLength;case $a:return i*e/s.components*s.byteLength;case Fi:return i*e*2/s.components*s.byteLength;case Ya:return i*e*2/s.components*s.byteLength;case $l:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case Za:return i*e*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xr:case vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:case Qa:return Math.max(i,16)*Math.max(e,8)/4;case Ja:case ja:return Math.max(i,8)*Math.max(e,8)/2;case eo:case to:case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case _r:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bo:case Mo:case So:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wo:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yr:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Id(i){switch(i){case xn:case Gl:return{byteLength:1,components:1};case Ds:case Hl:case Un:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Nn:case Wa:case ln:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ph(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zd(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let x=1;x<h.length;x++){let b=h[m],f=h[x];f.start<=b.start+b.count+1?b.count=Math.max(b.count,f.start+f.count-b.start):(++m,h[m]=f)}h.length=m+1;for(let x=0,b=h.length;x<b;x++){let f=h[x];i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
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
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,ef=`#ifdef USE_BUMPMAP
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uf=`#define PI 3.141592653589793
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
} // validated`,hf=`vec3 transformedNormal = objectNormal;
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
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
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
}`,Cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,If=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lf=`#ifdef USE_ANISOTROPY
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
#endif`,Df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Of=`PhysicalMaterial material;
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
#endif`,Bf=`uniform sampler2D dfgLUT;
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
}`,zf=`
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
#endif`,kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jf=`#if defined( USE_POINTS_UV )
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
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ep=`#if defined( USE_MORPHCOLORS )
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
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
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
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ap=`float getShadowMask() {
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform float backgroundBlurriness;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`#include <common>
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
}`,$p=`#if DEPTH_PACKING == 3200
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,nm=`#define LAMBERT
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
}`,im=`#define LAMBERT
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
}`,sm=`#define MATCAP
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
}`,rm=`#define MATCAP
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
}`,am=`#define NORMAL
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
}`,om=`#define NORMAL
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
}`,lm=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,dm=`#define TOON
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
}`,fm=`#define TOON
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
}`,pm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,xm=`uniform vec3 color;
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
}`,vm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:kd,alphahash_pars_fragment:Vd,alphamap_fragment:Gd,alphamap_pars_fragment:Hd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:$d,batching_pars_vertex:Yd,batching_vertex:Zd,begin_vertex:Jd,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:ef,clipping_planes_fragment:tf,clipping_planes_pars_fragment:nf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:rf,color_fragment:af,color_pars_fragment:of,color_pars_vertex:lf,color_vertex:cf,common:uf,defaultnormal_vertex:hf,displacementmap_pars_vertex:df,displacementmap_vertex:ff,emissivemap_fragment:pf,emissivemap_pars_fragment:mf,colorspace_fragment:gf,colorspace_pars_fragment:xf,envmap_fragment:vf,envmap_common_pars_fragment:_f,envmap_pars_fragment:yf,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Lf,envmap_vertex:Mf,fog_vertex:Sf,fog_pars_vertex:wf,fog_fragment:Af,fog_pars_fragment:Tf,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Cf,lights_lambert_fragment:Rf,lights_lambert_pars_fragment:Pf,lights_pars_begin:If,lights_toon_fragment:Df,lights_toon_pars_fragment:Nf,lights_phong_fragment:Uf,lights_phong_pars_fragment:Ff,lights_physical_fragment:Of,lights_physical_pars_fragment:Bf,lights_fragment_begin:zf,lights_fragment_maps:kf,lights_fragment_end:Vf,lightprobes_pars_fragment:Gf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Wf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:qf,map_fragment:$f,map_pars_fragment:Yf,map_particle_fragment:Zf,map_particle_pars_fragment:Jf,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:jf,morphinstance_vertex:Qf,morphcolor_vertex:ep,morphnormal_vertex:tp,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:rp,normal_pars_fragment:ap,normal_pars_vertex:op,normal_vertex:lp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:dp,iridescence_pars_fragment:fp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:xp,dithering_fragment:vp,dithering_pars_fragment:_p,roughnessmap_fragment:yp,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:Sp,shadowmap_vertex:wp,shadowmask_pars_fragment:Ap,skinbase_vertex:Tp,skinning_pars_vertex:Ep,skinning_vertex:Cp,skinnormal_vertex:Rp,specularmap_fragment:Pp,specularmap_pars_fragment:Ip,tonemapping_fragment:Lp,tonemapping_pars_fragment:Dp,transmission_fragment:Np,transmission_pars_fragment:Up,uv_pars_fragment:Fp,uv_pars_vertex:Op,uv_vertex:Bp,worldpos_vertex:zp,background_vert:kp,background_frag:Vp,backgroundCube_vert:Gp,backgroundCube_frag:Hp,cube_vert:Wp,cube_frag:Xp,depth_vert:qp,depth_frag:$p,distance_vert:Yp,distance_frag:Zp,equirect_vert:Jp,equirect_frag:Kp,linedashed_vert:jp,linedashed_frag:Qp,meshbasic_vert:em,meshbasic_frag:tm,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:sm,meshmatcap_frag:rm,meshnormal_vert:am,meshnormal_frag:om,meshphong_vert:lm,meshphong_frag:cm,meshphysical_vert:um,meshphysical_frag:hm,meshtoon_vert:dm,meshtoon_frag:fm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:xm,sprite_vert:vm,sprite_frag:_m},wr=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:es});r.uniforms.tEquirect.value=t;let a=new It(s,r),o=t.minFilter;return t.minFilter===ts&&(t.minFilter=Wt),new Cs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Po=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new It(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===pi||e.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Io(i,e,t){return new wr(i,{minFilter:ts,generateMipmaps:e,type:Un,colorSpace:di,depthBuffer:t})}function Us(i,e,t){return new Mn({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:rn,blending:es,depthTest:!1,depthWrite:!1})}function $u(i){return Us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yu(i){return Us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ym=256,Zu=256,bm=512,pc=class{constructor(e){this._cubeMapGenerator=new Po(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Eo(6/r),16),ym),o=Math.min(2*a,Zu),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Io(a,!1,!1),n.texture.minFilter=Wt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Mm());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===pi||e.mapping===Ui?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Eo(s),Zu),bm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Io(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Mm(){return Us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Qn={basic:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:en([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:en([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:en([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new rt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:en([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:en([De.points,De.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:en([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:en([De.common,De.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:en([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:en([De.sprite,De.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:en([De.common,De.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:en([De.lights,De.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Qn.physical={uniforms:en([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Co={r:0,b:0,g:0},Sm=new bt,mh=new Ke;mh.set(-1,0,0,0,1,0,0,0,1);function wm(i,e,t,n,s,r){let a=new rt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,m=new WeakMap,x=null;function b(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let p=S.mapping;(p===pi||p===Ui||p===fr||p===pr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(E):S=e.get(S)}return S}function f(E){let S=E.background,p=m.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(E,p));let M=E.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==M){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;x===null&&(x=new pc(i)),p.renderTarget=x.fromTexture(S,M,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function g(E){let S=!1,p=b(E);p===null?C(a,o):p&&p.isColor&&(C(p,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(E,S){let p=b(S);p&&p.isCubeTexture?(c===void 0&&(c=new It(new Ri(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:is(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mh),c.material.toneMapped=mt.getTransfer(p.colorSpace)!==vt,(u!==p||d!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new It(new Xt(2,2),new Mn({name:"BackgroundMaterial",uniforms:is(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=mt.getTransfer(p.colorSpace)!==vt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function C(E,S){E.getRGB(Co,ic(i)),t.buffers.color.setClear(Co.r,Co.g,Co.b,S,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,C(a,o)},render:g,addToRenderList:A,dispose:T}}function Am(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(L,$,U,G,H){let F=!1,B=d(L,G,U,$);r!==B&&(r=B,c(r.object)),F=m(L,G,U,H),F&&x(L,G,U,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,T(L,$,U,G),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function d(L,$,U,G){let H=G.wireframe===!0,F=n[$.id];F===void 0&&(F={},n[$.id]=F);let B=L.isInstancedMesh===!0?L.id:0,K=F[B];K===void 0&&(K={},F[B]=K);let O=K[U.id];O===void 0&&(O={},K[U.id]=O);let X=O[H];return X===void 0&&(X=h(l()),O[H]=X),X}function h(L){let $=[],U=[],G=[];for(let H=0;H<t;H++)$[H]=0,U[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:U,attributeDivisors:G,object:L,attributes:{},index:null}}function m(L,$,U,G){let H=r.attributes,F=$.attributes,B=0,K=U.getAttributes();for(let O in K)if(K[O].location>=0){let de=H[O],he=F[O];if(he===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(he=L.instanceColor)),de===void 0||de.attribute!==he||he&&de.data!==he.data)return!0;B++}return r.attributesNum!==B||r.index!==G}function x(L,$,U,G){let H={},F=$.attributes,B=0,K=U.getAttributes();for(let O in K)if(K[O].location>=0){let de=F[O];de===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(de=L.instanceColor));let he={};he.attribute=de,de&&de.data&&(he.data=de.data),H[O]=he,B++}r.attributes=H,r.attributesNum=B,r.index=G}function b(){let L=r.newAttributes;for(let $=0,U=L.length;$<U;$++)L[$]=0}function f(L){g(L,0)}function g(L,$){let U=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;U[L]=1,G[L]===0&&(i.enableVertexAttribArray(L),G[L]=1),H[L]!==$&&(i.vertexAttribDivisor(L,$),H[L]=$)}function A(){let L=r.newAttributes,$=r.enabledAttributes;for(let U=0,G=$.length;U<G;U++)$[U]!==L[U]&&(i.disableVertexAttribArray(U),$[U]=0)}function C(L,$,U,G,H,F,B){B===!0?i.vertexAttribIPointer(L,$,U,H,F):i.vertexAttribPointer(L,$,U,G,H,F)}function T(L,$,U,G){b();let H=G.attributes,F=U.getAttributes(),B=$.defaultAttributeValues;for(let K in F){let O=F[K];if(O.location>=0){let X=H[K];if(X===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),X!==void 0){let de=X.normalized,he=X.itemSize,He=e.get(X);if(He===void 0)continue;let j=He.buffer,ue=He.type,Te=He.bytesPerElement,ne=ue===i.INT||ue===i.UNSIGNED_INT||X.gpuType===Wa;if(X.isInterleavedBufferAttribute){let ie=X.data,fe=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Fe=X.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Be=0;Be<O.locationSize;Be++)g(O.location+Be,ie.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Be=0;Be<O.locationSize;Be++)f(O.location+Be);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Be=0;Be<O.locationSize;Be++)C(O.location+Be,he/O.locationSize,ue,de,fe*Te,(Fe+he/O.locationSize*Be)*Te,ne)}else{if(X.isInstancedBufferAttribute){for(let ie=0;ie<O.locationSize;ie++)g(O.location+ie,X.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ie=0;ie<O.locationSize;ie++)f(O.location+ie);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ie=0;ie<O.locationSize;ie++)C(O.location+ie,he/O.locationSize,ue,de,he*Te,he/O.locationSize*ie*Te,ne)}}else if(B!==void 0){let de=B[K];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(O.location,de);break;case 3:i.vertexAttrib3fv(O.location,de);break;case 4:i.vertexAttrib4fv(O.location,de);break;default:i.vertexAttrib1fv(O.location,de)}}}}A()}function E(){N();for(let L in n){let $=n[L];for(let U in $){let G=$[U];for(let H in G){let F=G[H];for(let B in F)u(F[B].object),delete F[B];delete G[H]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let $=n[L.id];for(let U in $){let G=$[U];for(let H in G){let F=G[H];for(let B in F)u(F[B].object),delete F[B];delete G[H]}}delete n[L.id]}function p(L){for(let $ in n){let U=n[$];for(let G in U){let H=U[G];if(H[L.id]===void 0)continue;let F=H[L.id];for(let B in F)u(F[B].object),delete F[B];delete H[L.id]}}}function M(L){for(let $ in n){let U=n[$],G=L.isInstancedMesh===!0?L.id:0,H=U[G];if(H!==void 0){for(let F in H){let B=H[F];for(let K in B)u(B[K].object),delete B[K];delete H[F]}delete U[G],Object.keys(U).length===0&&delete n[$]}}}function N(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:f,disableUnusedAttributes:A}}function Tm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Em(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Fn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==xn&&p!==ln&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:T,maxSamples:E,samples:S}}function Cm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new In,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let x=d.clippingPlanes,b=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!s||x===null||x.length===0||r&&!f)r?u(null):c();else{let A=r?0:n,C=A*4,T=g.clippingState||null;l.value=T,T=u(x,h,C,m);for(let E=0;E!==C;++E)T[E]=t[E];g.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,m,x){let b=d!==null?d.length:0,f=null;if(b!==0){if(f=l.value,x!==!0||f===null){let g=m+b*4,A=h.matrixWorldInverse;o.getNormalMatrix(A),(f===null||f.length<g)&&(f=new Float32Array(g));for(let C=0,T=m;C!==b;++C,T+=4)a.copy(d[C]).applyMatrix4(A,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,f}}var Ju=256,Rm=3,Pm=20,gh=256,xh=16,Im=3,Lm=new z,Dm=new rt,Lo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Po(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Lm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Dm));let f=new Cs(n,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=x,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ju,Eo(e))}_fromTexture(e,t){e.mapping===pi||e.mapping===Ui?this._setSize(e.image.length===0?Ju:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Io(e,!1,!1),n=Math.log2(e)-Rm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Io(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nm(),this._integrationMaterial=Um());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Im)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Nm(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gh}u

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
	`)}function Um(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xh}},`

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
	`)}function Fm(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pm}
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
	`)}function Om(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===fr||m===pr)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let b=new wr(x.height);return b.fromEquirectangularTexture(i,h),e.set(h,b),h.addEventListener("dispose",c),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,x=m===fr||m===pr,b=m===pi||m===Ui;if(x||b){let f=t.get(h),g=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Lo(i)),f=x?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let A=h.image;return x&&A&&A.height>0||b&&A&&l(A)?(n===null&&(n=new Lo(i)),f=x?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,m){return m===fr?h.mapping=pi:m===pr&&(h.mapping=Ui),h}function l(h){let m=0,x=6;for(let b=0;b<x;b++)h[b]!==void 0&&m++;return m===x}function c(h){let m=h.target;m.removeEventListener("dispose",c);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Bm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wn("WebGLRenderer: "+n+" extension not supported."),s}}}function zm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(x){let b=x.attributes;for(let f in b)e.update(b[f],i.ARRAY_BUFFER)}function d(x){let b=x.index,f=x.attributes.position,g=0;if(f===void 0)return;let A=b!==null?b.count:f.count-1,C=f.count>=65535?Es:Ts,T=new C(Math.ceil(A/3)*6,1),E=T.array;if(b!==null){let p=b.array;g=b.version;for(let M=0,N=0;M<A;M+=3){let R=p[M+0],L=p[M+1],$=p[M+2];E[N++]=R,E[N++]=L,E[N++]=L,E[N++]=$,E[N++]=$,E[N++]=R}}else{g=f.version;for(let p=0,M=0;p<A;p+=3){let N=p+0,R=p+1,L=p+2;E[M++]=N,E[M++]=R,E[M++]=R,E[M++]=L,E[M++]=L,E[M++]=N}}T.version=g;let S=r.get(x);S&&e.remove(S),r.set(x,T)}function h(x){let b=r.get(x);if(b){let f=x.index;f!==null&&b.version<f.version&&d(x)}else d(x);return r.get(x)}function m(){for(let x in s){let b=s[x].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function km(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*a,m),t.update(h,n,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let b=0;for(let f=0;f<m;f++)b+=h[f];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Vm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let N=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],C=0;m===!0&&(C=1),x===!0&&(C=2),b===!0&&(C=3);let T=o.attributes.position.count*C,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*E*4*d),p=new nr(S,T,E,d);p.type=ln,p.needsUpdate=!0;let M=C*4;for(let R=0;R<d;R++){let L=f[R],$=g[R],U=A[R],G=T*E*4*R;for(let H=0;H<L.count;H++){let F=H*M;m===!0&&(s.fromBufferAttribute(L,H),S[G+F+0]=s.x,S[G+F+1]=s.y,S[G+F+2]=s.z,S[G+F+3]=0),x===!0&&(s.fromBufferAttribute($,H),S[G+F+4]=s.x,S[G+F+5]=s.y,S[G+F+6]=s.z,S[G+F+7]=0),b===!0&&(s.fromBufferAttribute(U,H),S[G+F+8]=s.x,S[G+F+9]=s.y,S[G+F+10]=s.z,S[G+F+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:p,size:new $e(T,E)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Hm(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Wm={[Dl]:"LINEAR_TONE_MAPPING",[Nl]:"REINHARD_TONE_MAPPING",[Ul]:"CINEON_TONE_MAPPING",[Fl]:"ACES_FILMIC_TONE_MAPPING",[Bl]:"AGX_TONE_MAPPING",[zl]:"NEUTRAL_TONE_MAPPING",[Ol]:"CUSTOM_TONE_MAPPING"};function Xm(i,e,t,n,s,r){let a=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Bt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let d=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new It(u,d),m=new ji(-1,1,1,-1,0,1),x=null,b=null,f=!1,g,A=null,C=[],T=!1,E=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let M=0;M<C.length;M++){let N=C[M];N.setSize&&N.setSize(S,p)}},this.setEffects=function(S){C=S,T=C.length>0&&C[0].isRenderPass===!0;let p=a.width,M=a.height;C.length>0&&o===null&&(o=new mn(p,M,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new mn(p,M,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&C.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new fi(p,M),r===!0&&(c.format=Kn,c.type=ns)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<C.length;R++){let L=C[R];L.setSize&&L.setSize(p,M),N&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,p){if(f||S.toneMapping===Jn&&C.length===0)return!1;if(A=p,p!==null){let M=p.width,N=p.height;(a.width!==M||a.height!==N)&&this.setSize(M,N)}return T===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Jn,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=g,f=!0;let p=performance.now(),M=(p-E)/1e3;E=p;let N=a,R=o;for(let L=0;L<C.length;L++){let $=C[L];$.enabled!==!1&&($.render(S,R,N,M),$.needsSwap!==!1&&(N=R,R=R===o?l:o))}if(x!==S.outputColorSpace||b!==S.toneMapping){x=S.outputColorSpace,b=S.toneMapping,d.defines={},mt.getTransfer(x)===vt&&(d.defines.SRGB_TRANSFER="");let L=Wm[b];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(A),S.render(h,m),A=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var vh=new Qt,_h=new fi(1,1),yh=new or(1),bh=new nr,Mh=new Ma,Sh=new ar,Ku=[],ju=[],Qu=new Float32Array(16),eh=new Float32Array(9),th=new Float32Array(4);function Fs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ku[s];if(r===void 0&&(r=new Float32Array(s),Ku[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function No(i,e){let t=ju[e];t===void 0&&(t=new Int32Array(e),ju[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;th.set(n),i.uniformMatrix2fv(this.addr,!1,th),kt(t,n)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;eh.set(n),i.uniformMatrix3fv(this.addr,!1,eh),kt(t,n)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Qu.set(n),i.uniformMatrix4fv(this.addr,!1,Qu),kt(t,n)}}function Qm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Uo(i){return i.version===0&&(i.compareFunction=jl,i.needsUpdate=!0),i}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uo(_h):r=vh,t.setTexture2D(e||r,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mh,s)}function cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uo(yh):r=Sh,t.setTextureCube(e||r,s)}function ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bh,s)}function hg(i){switch(i){case 5126:return qm;case 35664:return $m;case 35665:return Ym;case 35666:return Zm;case 35674:return Jm;case 35675:return Km;case 35676:return jm;case 5124:case 35670:return Qm;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return ug}}function dg(i,e){i.uniform1fv(this.addr,e)}function fg(i,e){let t=Fs(e,this.size,2);i.uniform2fv(this.addr,t)}function pg(i,e){let t=Fs(e,this.size,3);i.uniform3fv(this.addr,t)}function mg(i,e){let t=Fs(e,this.size,4);i.uniform4fv(this.addr,t)}function gg(i,e){let t=Fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xg(i,e){let t=Fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vg(i,e){let t=Fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _g(i,e){i.uniform1iv(this.addr,e)}function yg(i,e){i.uniform2iv(this.addr,e)}function bg(i,e){i.uniform3iv(this.addr,e)}function Mg(i,e){i.uniform4iv(this.addr,e)}function Sg(i,e){i.uniform1uiv(this.addr,e)}function wg(i,e){i.uniform2uiv(this.addr,e)}function Ag(i,e){i.uniform3uiv(this.addr,e)}function Tg(i,e){i.uniform4uiv(this.addr,e)}function Eg(i,e,t){let n=this.cache,s=e.length,r=No(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Uo(_h):a=vh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Cg(i,e,t){let n=this.cache,s=e.length,r=No(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mh,r[a])}function Rg(i,e,t){let n=this.cache,s=e.length,r=No(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Uo(yh):a=Sh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Pg(i,e,t){let n=this.cache,s=e.length,r=No(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bh,r[a])}function Ig(i){switch(i){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return vg;case 5124:case 35670:return _g;case 35667:case 35671:return yg;case 35668:case 35672:return bg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return wg;case 36295:return Ag;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Pg}}var mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hg(t.type)}},gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ig(t.type)}},xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function nh(i,e){i.seq.push(e),i.map[e.id]=e}function Lg(i,e,t){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),a=dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nh(t,c===void 0?new mc(o,i,e):new gc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new xc(o),nh(t,d)),t=d}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Lg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ih(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dg=37297,Ng=0;function Ug(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var sh=new Ke;function Fg(i){mt._getMatrix(sh,mt.workingColorSpace,i);let e=`mat3( ${sh.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Qs:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ug(i.getShaderSource(e),o)}else return r}function Og(i,e){let t=Fg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bg={[Dl]:"Linear",[Nl]:"Reinhard",[Ul]:"Cineon",[Fl]:"ACESFilmic",[Bl]:"AgX",[zl]:"Neutral",[Ol]:"Custom"};function zg(i,e){let t=Bg[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ro=new z;function kg(){mt.getLuminanceCoefficients(Ro);let i=Ro.x.toFixed(4),e=Ro.y.toFixed(4),t=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function Gg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sr(i){return i!==""}function ah(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function oh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(Wg,Xg)}function Xg(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vc(t)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(i){return i.replace(qg,$g)}function $g(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ch(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Yg={[dr]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function Zg(i){return Yg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jg={[Ui]:"ENVMAP_MODE_REFRACTION"};function Kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jg={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[Eu]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function Qg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jg[i.combine]||"ENVMAP_BLENDING_NONE"}function e0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Zg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Kg(t),d=Qg(t),h=Vg(t),m=Gg(r),x=s.createProgram(),b,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sr).join(`
`),b.length>0&&(b+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sr).join(`
`),f.length>0&&(f+=`
`)):(b=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),f=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?ht.tonemapping_pars_fragment:"",t.toneMapping!==Jn?zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Og("linearToOutputTexel",t.outputColorSpace),kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sr).join(`
`)),a=vc(a),a=ah(a,t),a=oh(a,t),o=vc(o),o=ah(o,t),o=oh(o,t),a=lh(a),o=lh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,f=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let A=g+b+a,C=g+f+o,T=ih(s,s.VERTEX_SHADER,A),E=ih(s,s.FRAGMENT_SHADER,C);s.attachShader(x,T),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(E)||"",G=L.trim(),H=$.trim(),F=U.trim(),B=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,E);else{let O=rh(s,T,"vertex"),X=rh(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+O+`
`+X)}else G!==""?Je("WebGLProgram: Program Info Log:",G):(H===""||F==="")&&(K=!1);K&&(R.diagnostics={runnable:B,programLog:G,vertexShader:{log:H,prefix:b},fragmentShader:{log:F,prefix:f}})}s.deleteShader(T),s.deleteShader(E),p=new Ns(s,x),M=Hg(s,x)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,Dg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ng++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var t0=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yc(e),t.set(e,n)),n}},yc=class{constructor(e){this.id=t0++,this.code=e,this.usedTimes=0}};function n0(i){return i===Fi||i===_r||i===yr}function i0(i,e,t,n,s,r){let a=new ir,o=new _c,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,M,N,R,L,$){let U=R.fog,G=L.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,F=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=e.get(p.envMap||H,F),K=h[p.type],O=n.precision;p.precision!==null&&(O=n.getMaxPrecision(p.precision),O!==p.precision&&Je("WebGLProgram.getParameters:",p.precision,"not supported, using",O,"instead."));let X=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=X!==void 0?X.length:0,he=0;G.morphAttributes.position!==void 0&&(he=1),G.morphAttributes.normal!==void 0&&(he=2),G.morphAttributes.color!==void 0&&(he=3);let He,j,ue,Te;if(K){let Ee=Qn[K];He=Ee.vertexShader,j=Ee.fragmentShader}else{He=p.vertexShader,j=p.fragmentShader;let Ee=o.getVertexShaderStage(p),et=o.getFragmentShaderStage(p);o.update(p,Ee,et),ue=Ee.id,Te=et.id}let ne=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),fe=L.isInstancedMesh===!0,Fe=L.isBatchedMesh===!0,Be=!!p.map,tt=!!p.matcap,ve=!!B,me=ve&&B.isPMREMTexture===!0,We=!!p.aoMap,we=!!p.lightMap,je=!!p.bumpMap&&p.wireframe===!1,ke=!!p.normalMap,ft=!!p.displacementMap,Ne=!!p.emissiveMap,Xe=!!p.metalnessMap,ct=!!p.roughnessMap,at=p.anisotropy>0,D=p.clearcoat>0,Mt=p.diffuseRoughness>0,nt=p.dispersion>0,ge=p.retroreflectivity>0,se=p.iridescence>0,ut=p.sheen>0,Oe=p.transmission>0,Ce=at&&!!p.anisotropyMap,w=D&&!!p.clearcoatMap,v=D&&!!p.clearcoatNormalMap,V=D&&!!p.clearcoatRoughnessMap,re=Mt&&!!p.diffuseRoughnessMap,Q=se&&!!p.iridescenceMap,pe=se&&!!p.iridescenceThicknessMap,_e=ut&&!!p.sheenColorMap,J=ut&&!!p.sheenRoughnessMap,te=!!p.specularMap,ye=!!p.specularColorMap,Pe=!!p.specularIntensityMap,P=Oe&&!!p.transmissionMap,ee=Oe&&!!p.thicknessMap,ae=!!p.gradientMap,xe=!!p.alphaMap,Ae=p.alphaTest>0,Re=!!p.alphaHash,qe=!!p.extensions,ce=Jn;p.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ce=i.toneMapping);let it=me?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Le={shaderID:K,shaderType:p.type,shaderName:p.name,vertexShader:He,fragmentShader:j,defines:p.defines,customVertexShaderID:ue,customFragmentShaderID:Te,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:O,batching:Fe,batchingColor:Fe&&L._colorsTexture!==null,instancing:fe,instancingColor:fe&&L.instanceColor!==null,instancingMorph:fe&&L.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Be,matcap:tt,envMap:ve,envMapMode:ve&&B.mapping,envMapPMREM:me,envMapMaxLod:me?it.length-1:null,envMapSize:me?it[0].width:null,aoMap:We,lightMap:we,bumpMap:je,normalMap:ke,displacementMap:ft,emissiveMap:Ne,normalMapObjectSpace:ke&&p.normalMapType===Iu,normalMapTangentSpace:ke&&p.normalMapType===Zl,packedNormalMap:ke&&p.normalMapType===Zl&&n0(p.normalMap.format),metalnessMap:Xe,roughnessMap:ct,anisotropy:at,anisotropyMap:Ce,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:Mt,diffuseRoughnessMap:re,dispersion:nt,retroreflection:ge,iridescence:se,iridescenceMap:Q,iridescenceThicknessMap:pe,sheen:ut,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:te,specularColorMap:ye,specularIntensityMap:Pe,transmission:Oe,transmissionMap:P,thicknessMap:ee,gradientMap:ae,opaque:p.transparent===!1&&p.blending===Ps&&p.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ae,alphaHash:Re,combine:p.combine,mapUv:Be&&m(p.map.channel),aoMapUv:We&&m(p.aoMap.channel),lightMapUv:we&&m(p.lightMap.channel),bumpMapUv:je&&m(p.bumpMap.channel),normalMapUv:ke&&m(p.normalMap.channel),displacementMapUv:ft&&m(p.displacementMap.channel),emissiveMapUv:Ne&&m(p.emissiveMap.channel),metalnessMapUv:Xe&&m(p.metalnessMap.channel),roughnessMapUv:ct&&m(p.roughnessMap.channel),anisotropyMapUv:Ce&&m(p.anisotropyMap.channel),clearcoatMapUv:w&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(p.sheenRoughnessMap.channel),specularMapUv:te&&m(p.specularMap.channel),specularColorMapUv:ye&&m(p.specularColorMap.channel),specularIntensityMapUv:Pe&&m(p.specularIntensityMap.channel),transmissionMapUv:P&&m(p.transmissionMap.channel),thicknessMapUv:ee&&m(p.thicknessMap.channel),alphaMapUv:xe&&m(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ke||at),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Be||xe),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&ke===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:he,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Be&&p.map.isVideoTexture===!0&&mt.getTransfer(p.map.colorSpace)===vt,decodeVideoTextureEmissive:Ne&&p.emissiveMap.isVideoTexture===!0&&mt.getTransfer(p.emissiveMap.colorSpace)===vt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ft,flipSided:p.side===rn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:qe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&p.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function b(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let N in p.defines)M.push(N),M.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(f(M,p),g(M,p)),M.push(p.customProgramCacheKey),M.join()}function f(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function g(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function A(p){let M=h[p.type],N;if(M){let R=Qn[M];N=Wu.clone(R.uniforms)}else N=p.uniforms;return N}function C(p,M){let N=u.get(M);return N!==void 0?++N.usedTimes:(N=new e0(i,M,p,s),c.push(N),u.set(M,N)),N}function T(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:A,acquireProgram:C,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:S}}function s0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function r0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function uh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,x,b,f,g){let A=i[e];return A===void 0?(A={id:h.id,object:h,geometry:m,material:x,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:f,group:g},i[e]=A):(A.id=h.id,A.object=h,A.geometry=m,A.material=x,A.materialVariant=a(h),A.groupOrder=b,A.renderOrder=h.renderOrder,A.z=f,A.group=g),e++,A}function l(h,m,x,b,f,g,A){A.reversedDepth===!0&&(f=-f);let C=o(h,m,x,b,f,g);x.transmission>0?n.push(C):x.transparent===!0?s.push(C):t.push(C)}function c(h,m,x,b,f,g){let A=o(h,m,x,b,f,g);x.transmission>0?n.unshift(A):x.transparent===!0?s.unshift(A):t.unshift(A)}function u(h,m){t.length>1&&t.sort(h||r0),n.length>1&&n.sort(m||uh),s.length>1&&s.sort(m||uh)}function d(){for(let h=e,m=i.length;h<m;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function a0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hh,i.set(n,[a])):s>=r.length?(a=new hh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function o0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new rt};break;case"SpotLight":t={position:new z,direction:new z,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function l0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var c0=0;function u0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function h0(i){let e=new o0,t=l0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new bt,a=new bt;function o(c){let u=0,d=0,h=0,m=0,x=0,b=0,f=0,g=0,A=0,C=0,T=0,E=0,S=0,p=0,M=0,N=0;c.sort(u0);for(let L=0,$=c.length;L<$;L++){let U=c[L],G=U.color,H=U.intensity,F=U.distance,B=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Fi?B=U.shadow.map.texture:B=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=G.r*H,d+=G.g*H,h+=G.b*H;else if(U.isSunLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let O=U.shadow,X=t.get(U);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[x]=X,n.sunShadowMap[x]=B;let de=O.getViewportCount();for(let he=0;he<de;he++)n.sunShadowMatrix[b+he]=O.getMatrix(he),n.sunShadowCascade[b+he]=O._cascadeData[he];b+=de,x++}n.sun[m]=K,m++}else if(U.isDirectionalLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let O=U.shadow,X=t.get(U);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=U.shadow.matrix,E++}n.directional[f]=K,f++}else if(U.isSpotLight){let K=e.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(G).multiplyScalar(H),K.distance=F,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,n.spot[A]=K;let O=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,O.updateMatrices(U),U.castShadow&&N++),n.spotLightMatrix[A]=O.matrix,U.castShadow){let X=t.get(U);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.spotShadow[A]=X,n.spotShadowMap[A]=B,p++}A++}else if(U.isRectAreaLight){let K=e.get(U);K.color.copy(G).multiplyScalar(H),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),n.rectArea[C]=K,C++}else if(U.isPointLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){let O=U.shadow,X=t.get(U);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,X.shadowCameraNear=O.camera.near,X.shadowCameraFar=O.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=U.shadow.matrix,S++}n.point[g]=K,g++}else if(U.isHemisphereLight){let K=e.get(U);K.skyColor.copy(U.color).multiplyScalar(H),K.groundColor.copy(U.groundColor).multiplyScalar(H),n.hemi[T]=K,T++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==m||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==A||R.rectAreaLength!==C||R.hemiLength!==T||R.numSunShadows!==x||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=f,n.spot.length=A,n.rectArea.length=C,n.point.length=g,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-N,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=N,R.sunLength=m,R.directionalLength=f,R.pointLength=g,R.spotLength=A,R.rectAreaLength=C,R.hemiLength=T,R.numSunShadows=x,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=M,n.version=c0++)}function l(c,u){let d=0,h=0,m=0,x=0,b=0,f=0,g=u.matrixWorldInverse;for(let A=0,C=c.length;A<C;A++){let T=c[A];if(T.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(g),d++}else if(T.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(T.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),x++}else if(T.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(T.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),m++}else if(T.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function dh(i){let e=new h0(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new dh(i),e.set(s,[o])):r>=a.length?(o=new dh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var f0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p0=`uniform sampler2D shadow_pass;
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
}`,m0=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],g0=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],fh=new bt,Mr=new z,fc=new z;function x0(i,e,t){let n=new Ji,s=new $e,r=new $e,a=new gt,o=new Ra,l=new Pa,c={},u=t.maxTextureSize,d={[Di]:rn,[rn]:Di,[Ft]:Ft},h=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:f0,fragmentShader:p0}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let x=new Bt;x.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new It(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let g=this.type;this.render=function(S,p,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===hu&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),$=i.state;$.setBlending(es),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let U=g!==this.type;U&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=S.length;G<H;G++){let F=S[G],B=F.shadow;if(B===void 0){Je("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,B.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Rs){if(F.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new mn(s.x,s.y,{format:Fi,type:Un,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new fi(s.x,s.y,ln),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=Xn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pt,B.map.depthTexture.magFilter=Pt}else F.isPointLight?(B.map=new wr(s.x),B.map.depthTexture=new or(s.x,Nn)):(B.map=new mn(s.x,s.y),B.map.depthTexture=new fi(s.x,s.y,Nn)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=Xn,this.type===dr?(B.map.depthTexture.compareFunction=O?Kl:Jl,B.map.depthTexture.minFilter=Wt,B.map.depthTexture.magFilter=Wt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pt,B.map.depthTexture.magFilter=Pt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();F.isPointLight!==!0&&B.updateMatrices(F,M);let de=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let he=0;he<X;he++){let He=B.getCamera(he);if(F.isPointLight){let j=B.camera,ue=B.matrix,Te=F.distance||j.far;Te!==j.far&&(j.far=Te,j.updateProjectionMatrix()),Mr.setFromMatrixPosition(F.matrixWorld),j.position.copy(Mr),fc.copy(j.position),fc.add(m0[he]),j.up.copy(g0[he]),j.lookAt(fc),j.updateMatrixWorld(),ue.makeTranslation(-Mr.x,-Mr.y,-Mr.z),fh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(fh,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,he),i.clear();else{he===0&&(i.setRenderTarget(B.map),i.clear());let j=B.getViewport(he);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),$.viewport(a)}n=B.getFrustum(he),T(p,M,He,F,de,this.type)}B.isPointLightShadow!==!0&&this.type===Rs&&A(B,M),B.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(N,R,L)};function A(S,p){let M=e.update(b);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new mn(s.x,s.y,{format:Fi,type:Un}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,M,h,b,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,M,m,b,null)}function C(S,p,M,N){let R=null,L=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let $=R.uuid,U=p.uuid,G=c[$];G===void 0&&(G={},c[$]=G);let H=G[U];H===void 0&&(H=R.clone(),G[U]=H,p.addEventListener("dispose",E)),R=H}if(R.visible=p.visible,R.wireframe=p.wireframe,N===Rs?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let $=i.properties.get(R);$.light=M}return R}function T(S,p,M,N,R,L){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Rs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let G=e.update(S),H=S.material;if(Array.isArray(H)){let F=G.groups;for(let B=0,K=F.length;B<K;B++){let O=F[B],X=H[O.materialIndex];if(X&&X.visible){let de=C(S,X,N,L);S.onBeforeShadow(i,S,p,M,G,de,O),i.renderBufferDirect(M,null,G,de,S,O),S.onAfterShadow(i,S,p,M,G,de,O)}}}else if(H.visible){let F=C(S,H,N,L);S.onBeforeShadow(i,S,p,M,G,F,null),i.renderBufferDirect(M,null,G,F,S,null),S.onAfterShadow(i,S,p,M,G,F,null)}}let U=S.children;for(let G=0,H=U.length;G<H;G++)T(U[G],p,M,N,R,L)}function E(S){S.target.removeEventListener("dispose",E);for(let M in c){let N=c[M],R=S.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function v0(i,e){function t(){let P=!1,ee=new gt,ae=null,xe=new gt(0,0,0,0);return{setMask:function(Ae){ae!==Ae&&!P&&(i.colorMask(Ae,Ae,Ae,Ae),ae=Ae)},setLocked:function(Ae){P=Ae},setClear:function(Ae,Re,qe,ce,it){it===!0&&(Ae*=ce,Re*=ce,qe*=ce),ee.set(Ae,Re,qe,ce),xe.equals(ee)===!1&&(i.clearColor(Ae,Re,qe,ce),xe.copy(ee))},reset:function(){P=!1,ae=null,xe.set(-1,0,0,0)}}}function n(){let P=!1,ee=!1,ae=null,xe=null,Ae=null;return{setReversed:function(Re){if(ee!==Re){let qe=e.get("EXT_clip_control");Re?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ee=Re;let ce=Ae;Ae=null,this.setClear(ce)}},getReversed:function(){return ee},setTest:function(Re){Re?ie(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Re){ae!==Re&&!P&&(i.depthMask(Re),ae=Re)},setFunc:function(Re){if(ee&&(Re=Gu[Re]),xe!==Re){switch(Re){case ua:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Re}},setLocked:function(Re){P=Re},setClear:function(Re){Ae!==Re&&(Ae=Re,ee&&(Re=1-Re),i.clearDepth(Re))},reset:function(){P=!1,ae=null,xe=null,Ae=null,ee=!1}}}function s(){let P=!1,ee=null,ae=null,xe=null,Ae=null,Re=null,qe=null,ce=null,it=null;return{setTest:function(Le){P||(Le?ie(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Le){ee!==Le&&!P&&(i.stencilMask(Le),ee=Le)},setFunc:function(Le,Ee,et){(ae!==Le||xe!==Ee||Ae!==et)&&(i.stencilFunc(Le,Ee,et),ae=Le,xe=Ee,Ae=et)},setOp:function(Le,Ee,et){(Re!==Le||qe!==Ee||ce!==et)&&(i.stencilOp(Le,Ee,et),Re=Le,qe=Ee,ce=et)},setLocked:function(Le){P=Le},setClear:function(Le){it!==Le&&(i.clearStencil(Le),it=Le)},reset:function(){P=!1,ee=null,ae=null,xe=null,Ae=null,Re=null,qe=null,ce=null,it=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},m=new WeakMap,x=[],b=null,f=!1,g=null,A=null,C=null,T=null,E=null,S=null,p=null,M=new rt(0,0,0),N=0,R=!1,L=null,$=null,U=null,G=null,H=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=K>=2);let X=null,de={},he=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),j=new gt().fromArray(he),ue=new gt().fromArray(He);function Te(P,ee,ae,xe){let Ae=new Uint8Array(4),Re=i.createTexture();i.bindTexture(P,Re),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ae;qe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(ee+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Re}let ne={};ne[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(bs),ke(!1),ft(El),ie(i.CULL_FACE),we(es);function ie(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function fe(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Fe(P,ee){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ee&&h[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),h[i.DRAW_FRAMEBUFFER]=ee,h[i.READ_FRAMEBUFFER]=ee,!0):h[P]===ee?!1:(i.bindFramebuffer(P,ee),h[P]=ee,!0)}function Be(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function tt(P,ee){let ae=x,xe=!1;if(P){ae=m.get(ee),ae===void 0&&(ae=[],m.set(ee,ae));let Ae=P.textures;if(ae.length!==Ae.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,qe=Ae.length;Re<qe;Re++)ae[Re]=i.COLOR_ATTACHMENT0+Re;ae.length=Ae.length,xe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ae)}function ve(P){return b!==P?(i.useProgram(P),b=P,!0):!1}let me={[Dn]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};me[pu]=i.MIN,me[mu]=i.MAX;let We={[Is]:i.ZERO,[Sn]:i.ONE,[gu]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[Mu]:i.SRC_ALPHA_SATURATE,[yu]:i.DST_COLOR,[vu]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[Ls]:i.ONE_MINUS_SRC_ALPHA,[bu]:i.ONE_MINUS_DST_COLOR,[_u]:i.ONE_MINUS_DST_ALPHA,[Su]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Au]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function we(P,ee,ae,xe,Ae,Re,qe,ce,it,Le){if(P===es){f===!0&&(fe(i.BLEND),f=!1);return}if(f===!1&&(ie(i.BLEND),f=!0),P!==Ni){if(P!==g||Le!==R){if((A!==Dn||E!==Dn)&&(i.blendEquation(i.FUNC_ADD),A=Dn,E=Dn),Le)switch(P){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",P);break}else switch(P){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rl:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",P);break}C=null,T=null,S=null,p=null,M.set(0,0,0),N=0,g=P,R=Le}return}Ae=Ae||ee,Re=Re||ae,qe=qe||xe,(ee!==A||Ae!==E)&&(i.blendEquationSeparate(me[ee],me[Ae]),A=ee,E=Ae),(ae!==C||xe!==T||Re!==S||qe!==p)&&(i.blendFuncSeparate(We[ae],We[xe],We[Re],We[qe]),C=ae,T=xe,S=Re,p=qe),(ce.equals(M)===!1||it!==N)&&(i.blendColor(ce.r,ce.g,ce.b,it),M.copy(ce),N=it),g=P,R=!1}function je(P,ee){P.side===Ft?fe(i.CULL_FACE):ie(i.CULL_FACE);let ae=P.side===rn;ee&&(ae=!ae),ke(ae),P.blending===Ps&&P.transparent===!1?we(es):we(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let xe=P.stencilWrite;o.setTest(xe),xe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Xe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function ft(P){P!==cu?(ie(i.CULL_FACE),P!==$&&(P===El?i.cullFace(i.BACK):P===uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),$=P}function Ne(P){P!==U&&(B&&i.lineWidth(P),U=P)}function Xe(P,ee,ae){P?(ie(i.POLYGON_OFFSET_FILL),(G!==ee||H!==ae)&&(G=ee,H=ae,a.getReversed()&&(ee=-ee,ae=-ae),i.polygonOffset(ee,ae))):fe(i.POLYGON_OFFSET_FILL)}function ct(P){P?ie(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function at(P){P===void 0&&(P=i.TEXTURE0+F-1),X!==P&&(i.activeTexture(P),X=P)}function D(P,ee,ae){ae===void 0&&(X===null?ae=i.TEXTURE0+F-1:ae=X);let xe=de[ae];xe===void 0&&(xe={type:void 0,texture:void 0},de[ae]=xe),(xe.type!==P||xe.texture!==ee)&&(X!==ae&&(i.activeTexture(ae),X=ae),i.bindTexture(P,ee||ne[P]),xe.type=P,xe.texture=ee)}function Mt(){let P=de[X];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function nt(){try{i.compressedTexImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function se(){try{i.texSubImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function ut(){try{i.texSubImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function w(){try{i.texStorage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function V(){try{i.texImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function re(){try{i.texImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function Q(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function pe(P,ee){d[P]!==ee&&(i.pixelStorei(P,ee),d[P]=ee)}function _e(P){j.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),j.copy(P))}function J(P){ue.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ue.copy(P))}function te(P,ee){let ae=c.get(ee);ae===void 0&&(ae=new WeakMap,c.set(ee,ae));let xe=ae.get(P);xe===void 0&&(xe=i.getUniformBlockIndex(ee,P.name),i.uniformBlockBinding(ee,xe,xe),ae.set(P,xe))}function ye(P,ee,ae){let Ae=c.get(ee).get(P);l[Ae]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,ae),l[Ae]=ae)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,de={},h={},l={},m=new WeakMap,x=[],b=null,f=!1,g=null,A=null,C=null,T=null,E=null,S=null,p=null,M=new rt(0,0,0),N=0,R=!1,L=null,$=null,U=null,G=null,H=null,j.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:fe,bindFramebuffer:Fe,getBoundFramebuffer:Be,drawBuffers:tt,useProgram:ve,setBlending:we,setMaterial:je,setFlipSided:ke,setCullFace:ft,setLineWidth:Ne,setPolygonOffset:Xe,setScissorTest:ct,activeTexture:at,bindTexture:D,unbindTexture:Mt,compressedTexImage2D:nt,compressedTexImage3D:ge,texImage2D:V,texImage3D:re,pixelStorei:pe,getParameter:Q,updateUBOMapping:te,uniformBlockBinding:ye,texStorage2D:w,texStorage3D:v,texSubImage2D:se,texSubImage3D:ut,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ce,scissor:_e,viewport:J,reset:Pe}}function _0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,u=new WeakMap,d=new Set,h,m=new WeakMap,x=new Set,b=new FinalizationRegistry(w=>x.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):tr("canvas")}function A(w,v,V){let re=1,Q=Ce(w);if((Q.width>V||Q.height>V)&&(re=V/Math.max(Q.width,Q.height)),re<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let pe=Math.floor(re*Q.width),_e=Math.floor(re*Q.height);h===void 0&&(h=g(pe,_e));let J=v?g(pe,_e):h;return J.width=pe,J.height=_e,J.getContext("2d").drawImage(w,0,0,pe,_e),Je("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+pe+"x"+_e+")."),J}else return"data"in w&&Je("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function C(w){return w.type===ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function T(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,v,V,re,Q,pe=!1){if(w!==null){if(i[w]!==void 0)return i[w];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let _e;re&&(_e=e.get("EXT_texture_norm16"),_e||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),V===i.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),v===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),V===i.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),V===i.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){let te=pe?Qs:mt.getTransfer(Q);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=te===vt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),V===i.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function p(w,v){let V;return w?v===null||v===Nn||v===ns?V=i.DEPTH24_STENCIL8:v===ln?V=i.DEPTH32F_STENCIL8:v===Ds&&(V=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Nn||v===ns?V=i.DEPTH_COMPONENT24:v===ln?V=i.DEPTH_COMPONENT32F:v===Ds&&(V=i.DEPTH_COMPONENT16),V}function M(w,v){return C(w)===!0||w.isFramebufferTexture&&w.minFilter!==Pt&&w.minFilter!==Wt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function N(w){let v=new WeakRef(w);n.get(w).__ref=v,x.add(v),b.register(w,v,v)}function R(w){let v=n.get(w).__ref;v!==void 0&&(x.delete(v),b.unregister(v))}function L(w){U(w.target)}function $(w){G(w.target)}function U(w){w.removeEventListener("dispose",L),R(w),F(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function G(w){w.removeEventListener("dispose",$),R(w),K(w)}function H(){for(let w of x){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):U(v))}x.clear(),d.clear()}function F(w){let v=n.get(w);if(v.__webglInit===void 0)return;let V=w.source,re=m.get(V);if(re){let Q=re[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(w),Object.keys(re).length===0&&m.delete(V)}n.remove(w)}function B(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let V=w.source,re=m.get(V);delete re[v.__cacheKey],a.memory.textures--}function K(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=w.depthTexture;if(V&&V.renderTarget===w&&U(V),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let pe=0;pe<v.__webglFramebuffer[Q].length;pe++)i.deleteFramebuffer(v.__webglFramebuffer[Q][pe]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let re=w.textures;for(let Q=0,pe=re.length;Q<pe;Q++){let _e=n.get(re[Q]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(re[Q])}n.remove(w)}let O=0;function X(){O=0}function de(){return O}function he(w){O=w}function He(){let w=O;return w>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,w}function j(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ue(w,v){let V=n.get(w);if(w.isVideoTexture&&ut(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&V.__version!==w.version){let re=w.image;if(re===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{we(V,w,v);return}}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function Te(w,v){let V=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){we(V,w,v);return}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function ne(w,v){let V=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){we(V,w,v);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function ie(w,v){let V=n.get(w);if(w.version>0&&V.__version!==w.version){je(V,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}let fe={[xa]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Ms]:i.MIRRORED_REPEAT},Fe={[Pt]:i.NEAREST,[Ha]:i.NEAREST_MIPMAP_NEAREST,[Vl]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Ru]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Be={[Du]:i.NEVER,[jl]:i.ALWAYS,[Nu]:i.LESS,[Jl]:i.LEQUAL,[Uu]:i.EQUAL,[Kl]:i.GEQUAL,[Fu]:i.GREATER,[Ou]:i.NOTEQUAL};function tt(w,v){let V=v.magFilter,re=v.minFilter;if(v.type===ln&&v.format!==Xn&&v.format!==Kn&&e.has("OES_texture_float_linear")===!1&&((V!==Pt||re!==Pt&&re!==Ha)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Pt,re=re!==Pt&&re!==Wt&&v.mipmaps.length>0?Ha:Pt),i.texParameteri(w,i.TEXTURE_WRAP_S,fe[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,fe[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,fe[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Fe[V]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Fe[re]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Be[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pt||v.minFilter!==Vl&&v.minFilter!==ts||v.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ve(w,v){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",L),N(v));let re=v.source,Q=m.get(re);Q===void 0&&(Q={},m.set(re,Q));let pe=j(v);if(pe!==w.__cacheKey){Q[pe]===void 0&&(Q[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[pe].usedTimes++;let _e=Q[w.__cacheKey];_e!==void 0&&(Q[w.__cacheKey].usedTimes--,_e.usedTimes===0&&B(v)),w.__cacheKey=pe,w.__webglTexture=Q[pe].texture}return V}function me(w,v,V){return Math.floor(Math.floor(w/V)/v)}function We(w,v,V,re){let pe=w.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,re,v.data);else{pe.sort((Pe,P)=>Pe.start-P.start);let _e=0;for(let Pe=1;Pe<pe.length;Pe++){let P=pe[_e],ee=pe[Pe],ae=P.start+P.count,xe=me(ee.start,v.width,4),Ae=me(P.start,v.width,4);ee.start<=ae+1&&xe===Ae&&me(ee.start+ee.count-1,v.width,4)===xe?P.count=Math.max(P.count,ee.start+ee.count-P.start):(++_e,pe[_e]=ee)}pe.length=_e+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Pe=0,P=pe.length;Pe<P;Pe++){let ee=pe[Pe],ae=Math.floor(ee.start/4),xe=Math.ceil(ee.count/4),Ae=ae%v.width,Re=Math.floor(ae/v.width),qe=xe,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Re,qe,ce,V,re,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function we(w,v,V){let re=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(re=i.TEXTURE_3D);let Q=ve(w,v),pe=v.source;t.bindTexture(re,w.__webglTexture,i.TEXTURE0+V);let _e=n.get(pe);if(pe.version!==_e.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ce=mt.getPrimaries(mt.workingColorSpace),it=v.colorSpace===qt?null:mt.getPrimaries(v.colorSpace),Le=v.colorSpace===qt||ce===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let te=A(v.image,!1,s.maxTextureSize);te=Oe(v,te);let ye=r.convert(v.format,v.colorSpace),Pe=r.convert(v.type),P=S(v.internalFormat,ye,Pe,v.normalized,v.colorSpace,v.isVideoTexture);tt(re,v);let ee,ae=v.mipmaps,xe=v.isVideoTexture!==!0,Ae=_e.__version===void 0||Q===!0,Re=pe.dataReady,qe=M(v,te);if(v.isDepthTexture)P=p(v.format===Kn,v.type),Ae&&(xe?t.texStorage2D(i.TEXTURE_2D,1,P,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,P,te.width,te.height,0,ye,Pe,null));else if(v.isDataTexture)if(ae.length>0){xe&&Ae&&t.texStorage2D(i.TEXTURE_2D,qe,P,ae[0].width,ae[0].height);for(let ce=0,it=ae.length;ce<it;ce++)ee=ae[ce],xe?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ee.width,ee.height,ye,Pe,ee.data):t.texImage2D(i.TEXTURE_2D,ce,P,ee.width,ee.height,0,ye,Pe,ee.data);v.generateMipmaps=!1}else xe?(Ae&&t.texStorage2D(i.TEXTURE_2D,qe,P,te.width,te.height),Re&&We(v,te,ye,Pe)):t.texImage2D(i.TEXTURE_2D,0,P,te.width,te.height,0,ye,Pe,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){xe&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,P,ae[0].width,ae[0].height,te.depth);for(let ce=0,it=ae.length;ce<it;ce++)if(ee=ae[ce],v.format!==Fn)if(ye!==null)if(xe){if(Re)if(v.layerUpdates.size>0){let Le=ac(ee.width,ee.height,v.format,v.type);for(let Ee of v.layerUpdates){let et=ee.data.subarray(Ee*Le/ee.data.BYTES_PER_ELEMENT,(Ee+1)*Le/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ee,ee.width,ee.height,1,ye,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,te.depth,ye,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,P,ee.width,ee.height,te.depth,0,ee.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,te.depth,ye,Pe,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,P,ee.width,ee.height,te.depth,0,ye,Pe,ee.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{xe&&Ae&&t.texStorage2D(i.TEXTURE_2D,qe,P,ae[0].width,ae[0].height);for(let ce=0,it=ae.length;ce<it;ce++)ee=ae[ce],v.format!==Fn?ye!==null?xe?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,ee.width,ee.height,ye,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,P,ee.width,ee.height,0,ee.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ee.width,ee.height,ye,Pe,ee.data):t.texImage2D(i.TEXTURE_2D,ce,P,ee.width,ee.height,0,ye,Pe,ee.data)}else if(v.isDataArrayTexture)if(xe){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,P,te.width,te.height,te.depth),Re)if(v.layerUpdates.size>0){let ce=ac(te.width,te.height,v.format,v.type);for(let it of v.layerUpdates){let Le=te.data.subarray(it*ce/te.data.BYTES_PER_ELEMENT,(it+1)*ce/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,te.width,te.height,1,ye,Pe,Le)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ye,Pe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,te.width,te.height,te.depth,0,ye,Pe,te.data);else if(v.isData3DTexture)xe?(Ae&&t.texStorage3D(i.TEXTURE_3D,qe,P,te.width,te.height,te.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ye,Pe,te.data)):t.texImage3D(i.TEXTURE_3D,0,P,te.width,te.height,te.depth,0,ye,Pe,te.data);else if(v.isFramebufferTexture){if(Ae)if(xe)t.texStorage2D(i.TEXTURE_2D,qe,P,te.width,te.height);else{let ce=te.width,it=te.height;for(let Le=0;Le<qe;Le++)t.texImage2D(i.TEXTURE_2D,Le,P,ce,it,0,ye,Pe,null),ce>>=1,it>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ce){ce.appendChild(te),d.add(v),ce.onpaint=et=>{let Rt=et.changedElements;for(let nn of d)Rt.includes(nn.image)&&(nn.needsUpdate=!0)},ce.requestPaint();return}let it;try{it=ce.getElementImageDefaultSize(te)}catch(et){if(et.name!=="InvalidStateError")throw et;ce.requestPaint();return}let Le=Math.ceil(it.width),Ee=Math.ceil(it.height);if(Le===0||Ee===0)return;(Ae||w.__width!==Le||w.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Le,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Le,w.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:Le,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(xe&&Ae){let ce=Ce(ae[0]);t.texStorage2D(i.TEXTURE_2D,qe,P,ce.width,ce.height)}for(let ce=0,it=ae.length;ce<it;ce++)ee=ae[ce],xe?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ye,Pe,ee):t.texImage2D(i.TEXTURE_2D,ce,P,ye,Pe,ee);v.generateMipmaps=!1}else if(xe){if(Ae){let ce=Ce(te);t.texStorage2D(i.TEXTURE_2D,qe,P,ce.width,ce.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Pe,te)}else t.texImage2D(i.TEXTURE_2D,0,P,ye,Pe,te);C(v)&&v.mipmapsAutoUpdate===!0&&T(re),_e.__version=pe.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function je(w,v,V){if(v.image.length!==6)return;let re=ve(w,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+V);let pe=n.get(Q);if(Q.version!==pe.__version||re===!0){t.activeTexture(i.TEXTURE0+V);let _e=mt.getPrimaries(mt.workingColorSpace),J=v.colorSpace===qt?null:mt.getPrimaries(v.colorSpace),te=v.colorSpace===qt||_e===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ye=v.isCompressedTexture||v.image[0].isCompressedTexture,Pe=v.image[0]&&v.image[0].isDataTexture,P=[];for(let Ee=0;Ee<6;Ee++)!ye&&!Pe?P[Ee]=A(v.image[Ee],!0,s.maxCubemapSize):P[Ee]=Pe?v.image[Ee].image:v.image[Ee],P[Ee]=Oe(v,P[Ee]);let ee=P[0],ae=r.convert(v.format,v.colorSpace),xe=r.convert(v.type),Ae=S(v.internalFormat,ae,xe,v.normalized,v.colorSpace),Re=v.isVideoTexture!==!0,qe=pe.__version===void 0||re===!0,ce=Q.dataReady,it=M(v,ee);tt(i.TEXTURE_CUBE_MAP,v);let Le;if(v.isDepthTexture){if(Ae=p(v.format===Kn,v.type),qe)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,ee.width,ee.height,0,ae,xe,null)}else if(ye){Re&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Ae,ee.width,ee.height);for(let Ee=0;Ee<6;Ee++){Le=P[Ee].mipmaps;for(let et=0;et<Le.length;et++){let Rt=Le[et];v.format!==Fn?ae!==null?Re?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et,0,0,Rt.width,Rt.height,ae,Rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et,Ae,Rt.width,Rt.height,0,Rt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et,0,0,Rt.width,Rt.height,ae,xe,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et,Ae,Rt.width,Rt.height,0,ae,xe,Rt.data)}}}else{if(Le=v.mipmaps,Re&&qe){Le.length>0&&it++;let Ee=Ce(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Ae,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Pe){Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,P[Ee].width,P[Ee].height,ae,xe,P[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,P[Ee].width,P[Ee].height,0,ae,xe,P[Ee].data);for(let et=0;et<Le.length;et++){let nn=Le[et].image[Ee].image;Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et+1,0,0,nn.width,nn.height,ae,xe,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et+1,Ae,nn.width,nn.height,0,ae,xe,nn.data)}}else{Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ae,xe,P[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,ae,xe,P[Ee]);for(let et=0;et<Le.length;et++){let Rt=Le[et];Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et+1,0,0,ae,xe,Rt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,et+1,Ae,ae,xe,Rt.image[Ee])}}}C(v)&&v.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),pe.__version=Q.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ke(w,v,V,re,Q,pe){let _e=r.convert(V.format,V.colorSpace),J=r.convert(V.type),te=S(V.internalFormat,_e,J,V.normalized,V.colorSpace),ye=n.get(v),Pe=n.get(V);if(Pe.__renderTarget=v,!ye.__hasExternalTextures){let P=Math.max(1,v.width>>pe),ee=Math.max(1,v.height>>pe);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,pe,te,P,ee,v.depth,0,_e,J,null):t.texImage2D(Q,pe,te,P,ee,0,_e,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Q,Pe.__webglTexture,0,ge(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,Q,Pe.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(w,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let re=v.depthTexture,Q=re&&re.isDepthTexture?re.type:null,pe=p(v.stencilBuffer,Q),_e=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(v),pe,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(v),pe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,pe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,w)}else{let re=v.textures;for(let Q=0;Q<re.length;Q++){let pe=re[Q],_e=r.convert(pe.format,pe.colorSpace),J=r.convert(pe.type),te=S(pe.internalFormat,_e,J,pe.normalized,pe.colorSpace);se(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(v),te,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(v),te,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,te,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(w,v,V){let re=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let pe=re?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||pe.width!==v.width||pe.height!==v.height)&&(pe.width=v.width,pe.height=v.height,v.depthTexture.needsUpdate=!0),re?ie(v.depthTexture,0):ue(v.depthTexture,0);let _e=Q.__webglTexture,J=ge(v),te=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ye=v.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xn)se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,te,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ye,te,_e,0);else if(v.depthTexture.format===Kn)se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,te,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ye,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(w){let v=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let re=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),re){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,re.removeEventListener("dispose",Q)};re.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=re}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let re=0;re<6;re++)Ne(v.__webglFramebuffer[re],w,re);else w.texture.mipmaps.length>0?Ne(v.__webglFramebuffer[0],w,0):Ne(v.__webglFramebuffer,w,0);else if(V){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]===void 0)v.__webglDepthbuffer[re]=i.createRenderbuffer(),ft(v.__webglDepthbuffer[re],w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,pe)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ft(v.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(w,v,V){let re=n.get(w);v!==void 0&&ke(re.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Xe(w)}function at(w){let v=w.texture,V=n.get(w),re=n.get(v);w.addEventListener("dispose",$),N(w);let Q=w.textures,pe=w.isWebGLCubeRenderTarget===!0,_e=Q.length>1;if(_e||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=v.version,a.memory.textures++),pe){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let te=0;te<v.mipmaps.length;te++)V.__webglFramebuffer[J][te]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(_e)for(let J=0,te=Q.length;J<te;J++){let ye=n.get(Q[J]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&se(w)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let te=Q[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let ye=r.convert(te.format,te.colorSpace),Pe=r.convert(te.type),P=S(te.internalFormat,ye,Pe,te.normalized,te.colorSpace,w.isXRRenderTarget===!0),ee=ge(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,P,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),tt(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)ke(V.__webglFramebuffer[J][te],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,te);else ke(V.__webglFramebuffer[J],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);C(v)?T(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let J=0,te=Q.length;J<te;J++){let ye=Q[J],Pe=n.get(ye),P=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Pe.__webglTexture),tt(P,ye),ke(V.__webglFramebuffer,w,ye,i.COLOR_ATTACHMENT0+J,P,0),C(ye)&&T(P)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,re.__webglTexture),tt(J,v),v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)ke(V.__webglFramebuffer[te],w,v,i.COLOR_ATTACHMENT0,J,te);else ke(V.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,J,0);C(v)?T(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Xe(w)}function D(w){let v=w.textures;for(let V=0,re=v.length;V<re;V++){let Q=v[V];if(C(Q)&&Q.mipmapsAutoUpdate===!0){let pe=E(w),_e=n.get(Q).__webglTexture;t.bindTexture(pe,_e),T(pe),t.unbindTexture()}}}let Mt=[];function nt(w){if(w.samples>0){if(se(w)===!1){let v=w.textures,V=w.width,re=w.height,Q=i.COLOR_BUFFER_BIT,pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(w),J=v.length>1;if(J)for(let ye=0;ye<v.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ye=0;ye<v.length;ye++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ye]);let Pe=n.get(v[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,V,re,0,0,V,re,Q,i.NEAREST),l===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+ye),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Mt.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ye=0;ye<v.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ye]);let Pe=n.get(v[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ge(w){return Math.min(s.maxSamples,w.samples)}function se(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ut(w){let v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function Oe(w,v){let V=w.colorSpace,re=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==di&&V!==qt&&(mt.getTransfer(V)===vt?(re!==Fn||Q!==xn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",V)),v}function Ce(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=X,this.getTextureUnits=de,this.setTextureUnits=he,this.setTexture2D=ue,this.setTexture2DArray=Te,this.setTexture3D=ne,this.setTextureCube=ie,this.rebindTextures=ct,this.setupRenderTarget=at,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=se,this.dispose=H}function y0(i,e){function t(n,s=qt){let r,a=mt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gl)return i.BYTE;if(n===Hl)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===$l)return i.RGB;if(n===Fn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ya)return i.RG_INTEGER;if(n===Za)return i.RGBA_INTEGER;if(n===mr||n===gr||n===xr||n===vr)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Ka||n===ja||n===Qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===to||n===no||n===io||n===so||n===_r||n===ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eo||n===to)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===no)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===io)return r.COMPRESSED_R11_EAC;if(n===so)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_r)return r.COMPRESSED_RG11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===yo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ao)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===co)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ho)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===po)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===go)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===Mo||n===So)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bo)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wo||n===Ao||n===yr||n===To)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var b0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M0=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:b0,fragmentShader:M0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,x=null,b=typeof XRWebGLBinding<"u",f=new bc,g={},A=t.getContextAttributes(),C=null,T=null,E=[],S=[],p=new $e,M=null,N=null,R=new sn;R.viewport=new gt;let L=new sn;L.viewport=new gt;let $=[R,L],U=new Va,G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ue=E[j];return ue===void 0&&(ue=new As,E[j]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(j){let ue=E[j];return ue===void 0&&(ue=new As,E[j]=ue),ue.getGripSpace()},this.getHand=function(j){let ue=E[j];return ue===void 0&&(ue=new As,E[j]=ue),ue.getHandSpace()};function F(j){let ue=S.indexOf(j.inputSource);if(ue===-1)return;let Te=E[ue];Te!==void 0&&(Te.update(j.inputSource,j.frame,c||a),Te.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let j=0;j<E.length;j++){let ue=S[j];ue!==null&&(S[j]=null,E[j].disconnect(ue))}G=null,H=null,f.reset();for(let j in g)delete g[j];if(e.setRenderTarget(C),m=null,h=null,d=null,s=null,T=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(p.width,p.height,!1),N!==null){let j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),A.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,ne=null,ie=null;A.depth&&(ie=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=A.stencil?Kn:Xn,ne=A.stencil?ns:Nn);let fe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new mn(h.textureWidth,h.textureHeight,{format:Fn,type:xn,depthTexture:new fi(h.textureWidth,h.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Te={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new mn(m.framebufferWidth,m.framebufferHeight,{format:Fn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(j){for(let ue=0;ue<j.removed.length;ue++){let Te=j.removed[ue],ne=S.indexOf(Te);ne>=0&&(S[ne]=null,E[ne].disconnect(Te))}for(let ue=0;ue<j.added.length;ue++){let Te=j.added[ue],ne=S.indexOf(Te);if(ne===-1){for(let fe=0;fe<E.length;fe++)if(fe>=S.length){S.push(Te),ne=fe;break}else if(S[fe]===null){S[fe]=Te,ne=fe;break}if(ne===-1)break}let ie=E[ne];ie&&ie.connect(Te)}}function O(j,ue){ue===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ue.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ue=j.near,Te=j.far;f.texture!==null&&(f.depthNear>0&&(ue=f.depthNear),f.depthFar>0&&(Te=f.depthFar)),U.near=L.near=R.near=ue,U.far=L.far=R.far=Te,(G!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,H=U.far),U.layers.mask=j.layers.mask|6,R.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let ne=j.parent,ie=U.cameras;O(U,ne);for(let fe=0;fe<ie.length;fe++)O(ie[fe],ne);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),X(j,U,ne)};function X(j,ue,Te){Te===null?j.matrix.copy(ue.matrixWorld):(j.matrix.copy(Te.matrixWorld),j.matrix.invert(),j.matrix.multiply(ue.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ue.projectionMatrix),j.projectionMatrixInverse.copy(ue.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=_a*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(j){return g[j]};let de=null;function he(j,ue){if(u=ue.getViewerPose(c||a),x=ue,u!==null){let Te=u.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let ne=!1;Te.length!==U.cameras.length&&(U.cameras.length=0,ne=!0);for(let Be=0;Be<Te.length;Be++){let tt=Te[Be],ve=null;if(m!==null)ve=m.getViewport(tt);else{let We=d.getViewSubImage(h,tt);ve=We.viewport,Be===0&&(e.setRenderTargetTextures(T,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(T))}let me=$[Be];me===void 0&&(me=new sn,me.layers.enable(Be),me.viewport=new gt,$[Be]=me),me.matrix.fromArray(tt.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(tt.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(ve.x,ve.y,ve.width,ve.height),Be===0&&(U.matrix.copy(me.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ne===!0&&U.cameras.push(me)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let Be=d.getDepthInformation(Te[0]);Be&&Be.isValid&&Be.texture&&f.init(Be,s.renderState)}if(ie&&ie.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let Be=0;Be<Te.length;Be++){let tt=Te[Be].camera;if(tt){let ve=g[tt];ve||(ve=new lr,g[tt]=ve);let me=d.getCameraImage(tt);ve.sourceTexture=me}}}}for(let Te=0;Te<E.length;Te++){let ne=S[Te],ie=E[Te];ne!==null&&ie!==void 0&&ie.update(ne,ue,c||a)}de&&de(j,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),x=null}let He=new ph;He.setAnimationLoop(he),this.setAnimationLoop=function(j){de=j},this.dispose=function(){}}},S0=new bt,wh=new Ke;wh.set(-1,0,0,0,1,0,0,0,1);function w0(i,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,ic(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,A,C,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),d(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),h(f,g),g.isMeshPhysicalMaterial&&m(f,g,T)):g.isMeshMatcapMaterial?(r(f,g),x(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),b(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,A,C):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===rn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===rn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let A=e.get(g),C=A.envMap,T=A.envMapRotation;C&&(f.envMap.value=C,f.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(wh),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,A,C){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*A,f.scale.value=C*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function h(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function m(f,g,A){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=A.texture,f.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,g){g.matcap&&(f.matcap.value=g.matcap)}function b(f,g){let A=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(A.matrixWorld),f.nearDistance.value=A.shadow.camera.near,f.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A0(i,e,t,n){let s={},r={};function a(A,C){let T=C.program;n.uniformBlockBinding(A,T,s[A.id])}function o(A,C){let T=s[A.id];T===void 0&&(x(A),T=l(A),s[A.id]=T,A.addEventListener("dispose",f));let E=C.program;n.updateUBOMapping(A,E);let S=e.render.frame;r[A.id]!==S&&(c(A),r[A.id]=S)}function l(A){let C=i.createBuffer(),T=A.__size,E=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(A){let C=s[A.id],T=A.uniforms,E=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let S=0,p=T.length;S<p;S++){let M=T[S];if(Array.isArray(M))for(let N=0,R=M.length;N<R;N++)u(M[N],S,N,E);else u(M,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(A,C,T,E){if(h(A,C,T,E)===!0){let S=A.__offset,p=A.value;if(Array.isArray(p)){let M=0;for(let N=0;N<p.length;N++){let R=p[N],L=b(R,!0);d(R,A.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,A.__data)}}function d(A,C,T){typeof A=="number"||typeof A=="boolean"?C[T]=A:A.isMatrix3?(C[T]=A.elements[0],C[T+1]=A.elements[1],C[T+2]=A.elements[2],C[T+3]=0,C[T+4]=A.elements[3],C[T+5]=A.elements[4],C[T+6]=A.elements[5],C[T+7]=0,C[T+8]=A.elements[6],C[T+9]=A.elements[7],C[T+10]=A.elements[8],C[T+11]=0):ArrayBuffer.isView(A)?C.set(A.subarray(0,C.length-T),T):A.toArray(C,T)}function h(A,C,T,E){let S=A.value,p=C+"_"+T;if(Array.isArray(S)){E[p]===void 0&&(E[p]=[]);let M=E[p],N=!1;for(let R=0;R<S.length;R++)m(S[R],M,R)===!0&&(N=!0);return N}return m(S,E,p)}function m(A,C,T){if(C[T]===void 0)return typeof A=="number"||typeof A=="boolean"?C[T]=A:ArrayBuffer.isView(A)?C[T]=A.slice():C[T]=A.clone(),!0;{let E=C[T];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return C[T]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(E.equals(A)===!1)return E.copy(A),!0}}return!1}function x(A){let C=A.uniforms,T=0,E=16;for(let p=0,M=C.length;p<M;p++){let N=Array.isArray(C[p])?C[p]:[C[p]];for(let R=0,L=N.length;R<L;R++){let $=N[R],U=Array.isArray($.value)?$.value:[$.value],G=Array.isArray(C[p])||Array.isArray($.value),H=T;for(let B=0,K=U.length;B<K;B++){let O=U[B],X=b(O,G),de=T%E,he=de%X.boundary,He=de+he;T+=he,He!==0&&E-He<X.storage&&(T+=E-He),B===0&&(H=T),T+=X.storage}let F=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new F((T-H)/Float32Array.BYTES_PER_ELEMENT),$.__offset=H}}let S=T%E;return S>0&&(T+=E-S),A.__size=T,A.__cache={},this}function b(A,C){let T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=16,T.storage=48):A.isMatrix4?(T.boundary=16,T.storage=64):A.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(T.boundary=16,T.storage=A.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",A),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function f(A){let C=A.target;C.removeEventListener("dispose",f),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:g}}var T0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function E0(){return jn===null&&(jn=new wa(T0,16,16,Fi,Un),jn.name="DFG_LUT",jn.minFilter=Wt,jn.magFilter=Wt,jn.wrapS=Hn,jn.wrapT=Hn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var Do=class{constructor(e={}){let{canvas:t=zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=xn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=m,f=new Set([Za,Ya,$a]),g=new Set([xn,Nn,Ds,ns,Xa,qa]),A=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,p=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,$=null,U=null,G=null,H=null;this._outputColorSpace=pn;let F=0,B=0,K=null,O=-1,X=null,de=new gt,he=new gt,He=null,j=new rt(0),ue=0,Te=t.width,ne=t.height,ie=1,fe=null,Fe=null,Be=new gt(0,0,Te,ne),tt=new gt(0,0,Te,ne),ve=!1,me=new Ji,We=new Aa,we=!1,je=!1,ke=new bt,ft=new z,Ne=new gt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function at(){return K===null?ie:1}let D=n;function Mt(_,I){return t.getContext(_,I)}let nt,ge,se,ut,Oe,Ce,w,v,V,re,Q,pe,_e,J,te,ye,Pe,P,ee,ae,xe,Ae,Re;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),D===null){let I="webgl2";if(D=Mt(I,_),D===null)throw Mt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(_){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ze("WebGLRenderer: "+_.message),_}function qe(){nt=new Bm(D),nt.init(),xe=new y0(D,nt),ge=new Em(D,nt,e,xe),se=new v0(D,nt),ge.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),U=D.createFramebuffer(),G=D.createFramebuffer(),H=D.createFramebuffer(),ut=new Vm(D),Oe=new s0,Ce=new _0(D,nt,se,Oe,ge,xe,ut),w=new Om(R),v=new zd(D),Ae=new Am(D,v),V=new zm(D,v,ut,Ae),re=new Hm(D,V,v,Ae,ut),P=new Gm(D,ge,Ce),te=new Cm(Oe),Q=new i0(R,w,nt,ge,Ae,te),pe=new w0(R,Oe),_e=new a0,J=new d0(nt),Pe=new wm(R,w,se,re,x,l),ye=new x0(R,re,ge),Re=new A0(D,ut,ge,se),ee=new Tm(D,nt,ut),ae=new km(D,nt,ut),ut.programs=Q.programs,R.capabilities=ge,R.extensions=nt,R.properties=Oe,R.renderLists=_e,R.shadowMap=ye,R.state=se,R.info=ut}b!==xn&&(N=new Xm(b,t.width,t.height,o,s,r));let ce=new Mc(R,D);this.xr=ce,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let _=nt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=nt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(_){_===void 0||_===ie||(ie=_,this.setSize(Te,ne,!1))},this.getSize=function(_){return _.set(Te,ne)},this.setSize=function(_,I,Y=!0){if(ce.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=_,ne=I,t.width=Math.floor(_*ie),t.height=Math.floor(I*ie),Y===!0&&(t.style.width=_+"px",t.style.height=I+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,_,I)},this.getDrawingBufferSize=function(_){return _.set(Te*ie,ne*ie).floor()},this.setDrawingBufferSize=function(_,I,Y){Te=_,ne=I,ie=Y,t.width=Math.floor(_*Y),t.height=Math.floor(I*Y),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,_,I)},this.setEffects=function(_){if(b===xn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let I=0;I<_.length;I++)if(_[I].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(de)},this.getViewport=function(_){return _.copy(Be)},this.setViewport=function(_,I,Y,W){_.isVector4?Be.set(_.x,_.y,_.z,_.w):Be.set(_,I,Y,W),se.viewport(de.copy(Be).multiplyScalar(at()).round())},this.getScissor=function(_){return _.copy(tt)},this.setScissor=function(_,I,Y,W){_.isVector4?tt.set(_.x,_.y,_.z,_.w):tt.set(_,I,Y,W),se.scissor(he.copy(tt).multiplyScalar(at()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(_){se.setScissorTest(ve=_)},this.setOpaqueSort=function(_){fe=_},this.setTransparentSort=function(_){Fe=_},this.getClearColor=function(_){return _.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(_=!0,I=!0,Y=!0){let W=0;if(_){let q=!1;if(K!==null){let be=K.texture.format;q=f.has(be)}if(q){let be=K.texture.type,Ue=g.has(be),Se=Pe.getClearColor(),Ie=Pe.getClearAlpha(),Ve=Se.r,Ye=Se.g,ot=Se.b;Ue?(A[0]=Ve,A[1]=Ye,A[2]=ot,A[3]=Ie,D.clearBufferuiv(D.COLOR,0,A)):(C[0]=Ve,C[1]=Ye,C[2]=ot,C[3]=Ie,D.clearBufferiv(D.COLOR,0,C))}else W|=D.COLOR_BUFFER_BIT}I&&(W|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),$=_},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),N!==null&&N.dispose(),Pe.dispose(),_e.dispose(),J.dispose(),Ce.dispose(),Oe.dispose(),w.dispose(),re.dispose(),V.dispose(),Ae.dispose(),Re.dispose(),Q.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",bi),ce.removeEventListener("sessionend",Zt),Tn.stop()};function it(_){_.preventDefault(),ec("WebGLRenderer: Context Lost."),L=!0}function Le(){ec("WebGLRenderer: Context Restored."),L=!1;let _=ut.autoReset,I=ye.enabled,Y=ye.autoUpdate,W=ye.needsUpdate,q=ye.type;qe(),ut.autoReset=_,ye.enabled=I,ye.autoUpdate=Y,ye.needsUpdate=W,ye.type=q}function Ee(_){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function et(_){let I=_.target;I.removeEventListener("dispose",et),Rt(I)}function Rt(_){nn(_),Oe.remove(_)}function nn(_){let I=Oe.get(_).programs;I!==void 0&&(I.forEach(function(Y){Q.releaseProgram(Y)}),(_.isShaderMaterial||_.isNodeMaterial)&&Q.releaseShaderCache(_))}this.renderBufferDirect=function(_,I,Y,W,q,be){I===null&&(I=Xe);let Ue=q.isMesh&&q.matrixWorld.determinantAffine()<0,Se=Xs(_,I,Y,W,q);se.setMaterial(W,Ue);let Ie=Y.index,Ve=1;if(W.wireframe===!0){if(Ie=V.getWireframeAttribute(Y),Ie===void 0)return;Ve=2}let Ye=Y.drawRange,ot=Y.attributes.position,y=Ye.start*Ve,k=(Ye.start+Ye.count)*Ve;be!==null&&(y=Math.max(y,be.start*Ve),k=Math.min(k,(be.start+be.count)*Ve)),Ie!==null?(y=Math.max(y,0),k=Math.min(k,Ie.count)):ot!=null&&(y=Math.max(y,0),k=Math.min(k,ot.count));let Z=k-y;if(Z<0||Z===1/0)return;Ae.setup(q,W,Se,Y,Ie);let oe,Me=ee;if(Ie!==null&&(oe=v.get(Ie),Me=ae,Me.setIndex(oe)),q.isMesh)W.wireframe===!0?(se.setLineWidth(W.wireframeLinewidth*at()),Me.setMode(D.LINES)):Me.setMode(D.TRIANGLES);else if(q.isLine){let ze=W.linewidth;ze===void 0&&(ze=1),se.setLineWidth(ze*at()),q.isLineSegments?Me.setMode(D.LINES):q.isLineLoop?Me.setMode(D.LINE_LOOP):Me.setMode(D.LINE_STRIP)}else q.isPoints?Me.setMode(D.POINTS):q.isSprite&&Me.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ze=q._multiDrawStarts,le=q._multiDrawCounts,Qe=q._multiDrawCount,Ge=Ie?v.get(Ie).bytesPerElement:1,st=Oe.get(W).currentProgram.getUniforms();for(let St=0;St<Qe;St++)st.setValue(D,"_gl_DrawID",St),Me.render(ze[St]/Ge,le[St])}else if(q.isInstancedMesh)Me.renderInstances(y,Z,q.count);else if(Y.isInstancedBufferGeometry){let ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,le=Math.min(Y.instanceCount,ze);Me.renderInstances(y,Z,le)}else Me.render(y,Z)};function Lr(_,I,Y,W){$!==null&&_.isNodeMaterial&&$.setObject(W,_),we===!0&&te.setState(_,Y,!1),_.transparent===!0&&_.side===Ft&&_.forceSinglePass===!1?(_.side=rn,_.needsUpdate=!0,an(_,I,W),_.side=Di,_.needsUpdate=!0,an(_,I,W),_.side=Ft):an(_,I,W)}this.compile=function(_,I,Y=null){Y===null&&(Y=_),$!==null&&$.renderStart(_,I,Y),S=J.get(Y),S.init(I),M.push(S),Y.traverseVisible(function(q){q.isLight&&q.layers.test(I.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),_!==Y&&_.traverseVisible(function(q){q.isLight&&q.layers.test(I.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),$!==null&&$.updateLights(S.state.lightsArray),je=this.localClippingEnabled,we=te.init(this.clippingPlanes,je),we===!0&&te.setGlobalState(this.clippingPlanes,I),$!==null&&ye.render(S.state.shadowsArray,Y,I);let W=new Set;return _.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let be=q.material;if(be)if(Array.isArray(be))for(let Ue=0;Ue<be.length;Ue++){let Se=be[Ue];Lr(Se,Y,I,q),W.add(Se)}else Lr(be,Y,I,q),W.add(be)}),S=M.pop(),$!==null&&$.renderEnd(),W},this.compileAsync=function(_,I,Y=null){let W=this.compile(_,I,Y);return new Promise(q=>{function be(){if(W.forEach(function(Ue){let Ie=Oe.get(Ue).currentProgram;(Ie===void 0||Ie.isReady())&&W.delete(Ue)}),W.size===0){q(_);return}setTimeout(be,10)}nt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Gs=null;function yi(_){Gs&&Gs(_)}function bi(){Tn.stop()}function Zt(){Tn.start()}let Tn=new ph;Tn.setAnimationLoop(yi),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(_){Gs=_,ce.setAnimationLoop(_),_===null?Tn.stop():Tn.start()},ce.addEventListener("sessionstart",bi),ce.addEventListener("sessionend",Zt),this.render=function(_,I){if(I!==void 0&&I.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;$!==null&&$.renderStart(_,I);let Y=ce.enabled===!0&&ce.isPresenting===!0,W=N!==null&&(K===null||Y)&&N.begin(R,K);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(I),I=ce.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,I,K),S=J.get(_,M.length),S.init(I),S.state.textureUnits=Ce.getTextureUnits(),M.push(S),ke.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?We.setFromArrayCamera(I):me.setFromProjectionMatrix(ke,bn,I.reversedDepth),je=this.localClippingEnabled,we=te.init(this.clippingPlanes,je),E=_e.get(_,p.length),E.init(),p.push(E),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ue=R.xr.getDepthSensingMesh();Ue!==null&&ki(Ue,I,-1/0,R.sortObjects)}ki(_,I,0,R.sortObjects),E.finish(),$!==null&&$.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(fe,Fe),ct=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ct&&Pe.addToRenderList(E,_),this.info.autoReset===!0&&this.info.reset(),we===!0&&te.beginShadows();let q=S.state.shadowsArray;if(ye.render(q,_,I),we===!0&&te.endShadows(),(W&&N.hasRenderPass())===!1){let Ue=E.opaque,Se=E.transmissive;if(S.setupLights(),I.isArrayCamera){let Ie=I.cameras;if(Se.length>0)for(let Ve=0,Ye=Ie.length;Ve<Ye;Ve++){let ot=Ie[Ve];Nr(Ue,Se,_,ot)}ct&&Pe.render(_);for(let Ve=0,Ye=Ie.length;Ve<Ye;Ve++){let ot=Ie[Ve];Dr(E,_,ot,ot.viewport)}}else Se.length>0&&Nr(Ue,Se,_,I),ct&&Pe.render(_),Dr(E,_,I)}K!==null&&B===0&&(Ce.updateMultisampleRenderTarget(K),Ce.updateRenderTargetMipmap(K)),W&&N.end(R),_.isScene===!0&&_.onAfterRender(R,_,I),Ae.resetDefaultState(),O=-1,X=null,M.pop(),M.length>0?(S=M[M.length-1],Ce.setTextureUnits(S.state.textureUnits),we===!0&&te.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,$!==null&&$.renderEnd()};function ki(_,I,Y,W){if(_.visible===!1)return;if(_.layers.test(I.layers)){if(_.isGroup)Y=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(I);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){let Ue=I.isArrayCamera?We:me;if(!_.frustumCulled||_.intersectsFrustum(Ue)){W&&Ne.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ke);let Se=re.update(_),Ie=_.material;Ie.visible&&E.push(_,Se,Ie,Y,Ne.z,null,I)}}else if(_.isMesh||_.isLine||_.isPoints){let Ue=I.isArrayCamera?We:me;if(!_.frustumCulled||_.intersectsFrustum(Ue)){let Se=re.update(_),Ie=_.material;if(W&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ne.copy(_.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ne.copy(Se.boundingSphere.center)),Ne.applyMatrix4(_.matrixWorld).applyMatrix4(ke)),Array.isArray(Ie)){let Ve=Se.groups;for(let Ye=0,ot=Ve.length;Ye<ot;Ye++){let y=Ve[Ye],k=Ie[y.materialIndex];k&&k.visible&&E.push(_,Se,k,Y,Ne.z,y,I)}}else Ie.visible&&E.push(_,Se,Ie,Y,Ne.z,null,I)}}}let be=_.children;for(let Ue=0,Se=be.length;Ue<Se;Ue++)ki(be[Ue],I,Y,W)}function Dr(_,I,Y,W){let{opaque:q,transmissive:be,transparent:Ue}=_;S.setupLightsView(Y),we===!0&&te.setGlobalState(R.clippingPlanes,Y),W&&se.viewport(de.copy(W)),q.length>0&&Vi(q,I,Y),be.length>0&&Vi(be,I,Y),Ue.length>0&&Vi(Ue,I,Y),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Nr(_,I,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let y=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new mn(1,1,{generateMipmaps:!0,type:y?Un:xn,minFilter:ts,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let be=S.state.transmissionRenderTarget[W.id],Ue=W.viewport||de;be.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),Ie=R.getActiveCubeFace(),Ve=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(j),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),ct&&Pe.render(Y);let Ye=R.toneMapping;R.toneMapping=Jn;let ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),we===!0&&te.setGlobalState(R.clippingPlanes,W),Vi(_,Y,W),Ce.updateMultisampleRenderTarget(be),Ce.updateRenderTargetMipmap(be),nt.has("WEBGL_multisampled_render_to_texture")===!1){let y=!1;for(let k=0,Z=I.length;k<Z;k++){let oe=I[k],{object:Me,geometry:ze,material:le,group:Qe}=oe;if(le.side===Ft&&Me.layers.test(W.layers)){let Ge=le.side;le.side=rn,le.needsUpdate=!0,ri(Me,Y,W,ze,le,Qe),le.side=Ge,le.needsUpdate=!0,y=!0}}y===!0&&(Ce.updateMultisampleRenderTarget(be),Ce.updateRenderTargetMipmap(be))}R.setRenderTarget(Se,Ie,Ve),R.setClearColor(j,ue),ot!==void 0&&(W.viewport=ot),R.toneMapping=Ye}function Vi(_,I,Y){let W=I.isScene===!0?I.overrideMaterial:null;for(let q=0,be=_.length;q<be;q++){let Ue=_[q],{object:Se,geometry:Ie,group:Ve}=Ue,Ye=Ue.material;Ye.allowOverride===!0&&W!==null&&(Ye=W),Se.layers.test(Y.layers)&&ri(Se,I,Y,Ie,Ye,Ve)}}function ri(_,I,Y,W,q,be){$!==null&&q.isNodeMaterial&&$.setObject(_,q),_.onBeforeRender(R,I,Y,W,q,be),_.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),q.onBeforeRender(R,I,Y,W,_,be),q.transparent===!0&&q.side===Ft&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,R.renderBufferDirect(Y,I,W,q,_,be),q.side=Di,q.needsUpdate=!0,R.renderBufferDirect(Y,I,W,q,_,be),q.side=Ft):R.renderBufferDirect(Y,I,W,q,_,be),_.onAfterRender(R,I,Y,W,q,be)}function Hs(_){let I=0;for(let Y of _)Y.texture!==null&&I++;return I}function an(_,I,Y){I.isScene!==!0&&(I=Xe);let W=Oe.get(_),q=S.state.lights,be=S.state.shadowsArray,Ue=q.state.version,Se=Q.getParameters(_,q.state,be,I,Y,S.state.lightProbeGridArray),Ie=Q.getProgramCacheKey(Se),Ve=W.programs;W.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,W.fog=I.fog;let Ye=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;W.envMap=w.get(_.envMap||W.environment,Ye),W.envMapRotation=W.environment!==null&&_.envMap===null?I.environmentRotation:_.envMapRotation,Ve===void 0&&(_.addEventListener("dispose",et),Ve=new Map,W.programs=Ve,W.programVariants=new Map);let ot=Ve.get(Ie);if(ot!==void 0){if(W.currentProgram===ot&&W.lightsStateVersion===Ue)return Ws(_,Se),ot}else Se.uniforms=Q.getUniforms(_),$!==null&&_.isNodeMaterial&&$.build(_,Y,Se),_.onBeforeCompile(Se,R),ot=Q.acquireProgram(Se,Ie),Ve.set(Ie,ot),W.uniforms=Se.uniforms;let y=W.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(y.clippingPlanes=te.uniform),Ws(_,Se),W.needsLights=$o(_),W.lightsStateVersion=Ue,W.needsLights&&(y.ambientLightColor.value=q.state.ambient,y.sunLights.value=q.state.sun,y.sunLightShadows.value=q.state.sunShadow,y.directionalLights.value=q.state.directional,y.directionalLightShadows.value=q.state.directionalShadow,y.spotLights.value=q.state.spot,y.spotLightShadows.value=q.state.spotShadow,y.rectAreaLights.value=q.state.rectArea,y.ltc_1.value=q.state.rectAreaLTC1,y.ltc_2.value=q.state.rectAreaLTC2,y.pointLights.value=q.state.point,y.pointLightShadows.value=q.state.pointShadow,y.hemisphereLights.value=q.state.hemi,y.sunShadowMatrix.value=q.state.sunShadowMatrix,y.sunShadowCascade.value=q.state.sunShadowCascade,y.directionalShadowMatrix.value=q.state.directionalShadowMatrix,y.spotLightMatrix.value=q.state.spotLightMatrix,y.spotLightMap.value=q.state.spotLightMap,y.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Hs(S.state.lightProbeGridArray),W.currentProgram=ot,W.uniformsList=null,ot}function rs(_,I,Y,W,q){let be=Oe.get(_),Ue=be.currentProgram.id+","+W+","+q,Se=be.programVariants.get(Ue);return Se===void 0?(Se=an(_,I,Y),be.programVariants.set(Ue,Se)):(be.currentProgram=Se,be.uniformsList=null,be.outputColorSpace=W,be.toneMapping=q),Se}function Gi(_){if(_.uniformsList===null){let I=_.currentProgram.getUniforms();_.uniformsList=Ns.seqWithValue(I.seq,_.uniforms)}return _.uniformsList}function Ws(_,I){let Y=Oe.get(_);Y.outputColorSpace=I.outputColorSpace,Y.batching=I.batching,Y.batchingColor=I.batchingColor,Y.instancing=I.instancing,Y.instancingColor=I.instancingColor,Y.instancingMorph=I.instancingMorph,Y.skinning=I.skinning,Y.morphTargets=I.morphTargets,Y.morphNormals=I.morphNormals,Y.morphColors=I.morphColors,Y.morphTargetsCount=I.morphTargetsCount,Y.numClippingPlanes=I.numClippingPlanes,Y.numIntersection=I.numClipIntersection,Y.vertexAlphas=I.vertexAlphas,Y.vertexTangents=I.vertexTangents,Y.toneMapping=I.toneMapping}function Xs(_,I,Y,W,q){I.isScene!==!0&&(I=Xe),Ce.resetTextureUnits();let be=I.fog,Ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?I.environment:null,Se=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:mt.workingColorSpace,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ve=w.get(W.envMap||Ue,Ie),Ye=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ot=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),y=!!Y.morphAttributes.position,k=!!Y.morphAttributes.normal,Z=!!Y.morphAttributes.color,oe=Jn;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(oe=R.toneMapping);let Me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ze=Me!==void 0?Me.length:0,le=Oe.get(W),Qe=S.state.lights;if(we===!0&&(je===!0||_!==X)){let yt=_===X&&W.id===O;te.setState(W,_,yt)}let Ge=!1,st=!1;W.version===le.__version?le.needsLights&&le.lightsStateVersion!==Qe.state.version||q.isBatchedMesh&&le.batching===!1||!q.isBatchedMesh&&le.batching===!0||q.isBatchedMesh&&le.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&le.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&le.instancing===!1||!q.isInstancedMesh&&le.instancing===!0||q.isSkinnedMesh&&le.skinning===!1||!q.isSkinnedMesh&&le.skinning===!0||q.isInstancedMesh&&le.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&le.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&le.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&le.instancingMorph===!1&&q.morphTexture!==null||le.envMap!==Ve||W.fog===!0&&le.fog!==be||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==te.numPlanes||le.numIntersection!==te.numIntersection)||le.vertexAlphas!==Ye||le.vertexTangents!==ot||le.morphTargets!==y||le.morphNormals!==k||le.morphColors!==Z||le.morphTargetsCount!==ze||le.numLightProbeGrids!==Hs(S.state.lightProbeGridArray)?Ge=!0:(le.outputColorSpace!==Se||le.toneMapping!==oe)&&(st=!0):(Ge=!0,le.__version=W.version);let St=le.currentProgram;(Ge===!0||st===!0)&&(St=st===!0?rs(W,I,q,Se,oe):an(W,I,q),$&&W.isNodeMaterial&&$.onUpdateProgram(W,St,le));let xt=!1,dt=!1,At=!1,lt=St.getUniforms(),Tt=le.uniforms;if(se.useProgram(St.program)&&(xt=!0,dt=!0,At=!0),W.id!==O&&(O=W.id,dt=!0),xt||X!==_){se.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),lt.setValue(D,"projectionMatrix",_.projectionMatrix),lt.setValue(D,"viewMatrix",_.matrixWorldInverse);let Ct=lt.map.cameraPosition;Ct!==void 0&&Ct.setValue(D,ft.setFromMatrixPosition(_.matrixWorld)),ge.logarithmicDepthBuffer&&lt.setValue(D,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&lt.setValue(D,"isOrthographic",_.isOrthographicCamera===!0),X!==_&&(X=_,dt=!0,At=!0)}if(le.needsLights&&(Qe.state.sunShadowMap.length>0&&lt.setValue(D,"sunShadowMap",Qe.state.sunShadowMap,Ce),Qe.state.directionalShadowMap.length>0&&lt.setValue(D,"directionalShadowMap",Qe.state.directionalShadowMap,Ce),Qe.state.spotShadowMap.length>0&&lt.setValue(D,"spotShadowMap",Qe.state.spotShadowMap,Ce),Qe.state.pointShadowMap.length>0&&lt.setValue(D,"pointShadowMap",Qe.state.pointShadowMap,Ce)),q.isSkinnedMesh){lt.setOptional(D,q,"bindMatrix"),lt.setOptional(D,q,"bindMatrixInverse");let yt=q.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),lt.setValue(D,"boneTexture",yt.boneTexture,Ce))}q.isBatchedMesh&&(lt.setOptional(D,q,"batchingTexture"),lt.setValue(D,"batchingTexture",q._matricesTexture,Ce),lt.setOptional(D,q,"batchingIdTexture"),lt.setValue(D,"batchingIdTexture",q._indirectTexture,Ce),lt.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&lt.setValue(D,"batchingColorTexture",q._colorsTexture,Ce));let Jt=Y.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&P.update(q,Y,St),(dt||le.receiveShadow!==q.receiveShadow)&&(le.receiveShadow=q.receiveShadow,lt.setValue(D,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&I.environment!==null&&(Tt.envMapIntensity.value=I.environmentIntensity),Tt.dfgLUT!==void 0&&(Tt.dfgLUT.value=E0()),dt){if(lt.setValue(D,"toneMappingExposure",R.toneMappingExposure),le.needsLights&&qs(Tt,At),be&&W.fog===!0&&pe.refreshFogUniforms(Tt,be),pe.refreshMaterialUniforms(Tt,W,ie,ne,S.state.transmissionRenderTarget[_.id]),le.needsLights&&le.numLightProbeGrids>0){let yt=T,Ct=0;for(let on of S.state.lightProbeGridArray)on.texture!==null&&(yt.textures[Ct]=on.texture,yt.min[Ct]=on.boundingBox.min,yt.max[Ct]=on.boundingBox.max,yt.resolution[Ct]=on.resolution,yt.intensity[Ct]=on.intensity,Ct++);for(let on in yt)yt[on].length=Ct;Tt.probesSH.value=yt.textures,Tt.probesMin.value=yt.min,Tt.probesMax.value=yt.max,Tt.probesResolution.value=yt.resolution,Tt.probesIntensity.value=yt.intensity}Ns.upload(D,Gi(le),Tt,Ce)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ns.upload(D,Gi(le),Tt,Ce),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&lt.setValue(D,"center",q.center),lt.setValue(D,"modelViewMatrix",q.modelViewMatrix),lt.setValue(D,"normalMatrix",q.normalMatrix),lt.setValue(D,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let yt=W.uniformsGroups;for(let Ct=0,on=yt.length;Ct<on;Ct++){let kn=yt[Ct];Re.update(kn,St),Re.bind(kn,St)}}return St}function qs(_,I){_.ambientLightColor.needsUpdate=I,_.sunLights.needsUpdate=I,_.sunLightShadows.needsUpdate=I,_.directionalLights.needsUpdate=I,_.directionalLightShadows.needsUpdate=I,_.pointLights.needsUpdate=I,_.pointLightShadows.needsUpdate=I,_.spotLights.needsUpdate=I,_.spotLightShadows.needsUpdate=I,_.rectAreaLights.needsUpdate=I,_.hemisphereLights.needsUpdate=I}function $o(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(_,I,Y){let W=Oe.get(_);W.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Oe.get(_.texture).__webglTexture=I,Oe.get(_.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,I){let Y=Oe.get(_);Y.__webglFramebuffer=I,Y.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(_,I=0,Y=0){K=_,F=I,B=Y;let W=null,q=!1,be=!1;if(_){let Se=Oe.get(_);if(Se.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(D.FRAMEBUFFER,Se.__webglFramebuffer),de.copy(_.viewport),he.copy(_.scissor),He=_.scissorTest,se.viewport(de),se.scissor(he),se.setScissorTest(He),O=-1;return}else if(Se.__webglFramebuffer===void 0)Ce.setupRenderTarget(_);else if(Se.__hasExternalTextures)Ce.rebindTextures(_,Oe.get(_.texture).__webglTexture,Oe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ye=_.depthTexture;if(Se.__boundDepthTexture!==Ye){if(Ye!==null&&Oe.has(Ye)&&(_.width!==Ye.image.width||_.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(_)}}let Ie=_.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(be=!0);let Ve=Oe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ve[I])?W=Ve[I][Y]:W=Ve[I],q=!0):_.samples>0&&Ce.useMultisampledRTT(_)===!1?W=Oe.get(_).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[Y]:W=Ve,de.copy(_.viewport),he.copy(_.scissor),He=_.scissorTest}else de.copy(Be).multiplyScalar(ie).round(),he.copy(tt).multiplyScalar(ie).round(),He=ve;if(Y!==0&&(W=U),se.bindFramebuffer(D.FRAMEBUFFER,W)&&se.drawBuffers(_,W),se.viewport(de),se.scissor(he),se.setScissorTest(He),q){let Se=Oe.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,Se.__webglTexture,Y)}else if(be){let Se=I;for(let Ie=0;Ie<_.textures.length;Ie++){let Ve=Oe.get(_.textures[Ie]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ie,Ve.__webglTexture,Y,Se)}}else if(_!==null&&Y!==0){let Se=Oe.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,Y)}O=-1};function as(_){let I=Oe.get(_);return(I.__readFormat!==_.format||I.__readType!==_.type)&&(I.__readFormat=_.format,I.__readType=_.type,I.__formatReadable=ge.textureFormatReadable(_.format),I.__typeReadable=ge.textureTypeReadable(_.type)),I}this.readRenderTargetPixels=function(_,I,Y,W,q,be,Ue,Se=0){if(!(_&&_.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Ve=se.getBoundFramebuffer(D.READ_FRAMEBUFFER);se.bindFramebuffer(D.READ_FRAMEBUFFER,Ie);try{let Ye=_.textures[Se],ot=Ye.format,y=Ye.type;_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se);let k=as(Ye);if(k.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(k.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=_.width-W&&Y>=0&&Y<=_.height-q&&D.readPixels(I,Y,W,q,xe.convert(ot),xe.convert(y),be)}finally{se.bindFramebuffer(D.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(_,I,Y,W,q,be,Ue,Se=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(I>=0&&I<=_.width-W&&Y>=0&&Y<=_.height-q){let Ve=se.getBoundFramebuffer(D.READ_FRAMEBUFFER);se.bindFramebuffer(D.READ_FRAMEBUFFER,Ie);let Ye=_.textures[Se],ot=Ye.format,y=Ye.type;_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se);let k=as(Ye);if(k.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(k.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Z=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Z),D.bufferData(D.PIXEL_PACK_BUFFER,be.byteLength,D.STREAM_READ),D.readPixels(I,Y,W,q,xe.convert(ot),xe.convert(y),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(D.READ_FRAMEBUFFER,Ve);let oe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Vu(D,oe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Z),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,be),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Z),D.deleteSync(oe),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,I=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(_.image.width*W),be=Math.floor(_.image.height*W),Ue=I!==null?I.x:0,Se=I!==null?I.y:0;Ce.setTexture2D(_,0),se.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Ue,Se,q,be),se.unbindTexture()},this.copyTextureToTexture=function(_,I,Y=null,W=null,q=0,be=0){let Ue,Se,Ie,Ve,Ye,ot,y,k,Z,oe=_.isCompressedTexture?_.mipmaps[be]:_.image;if(Y!==null)Ue=Y.max.x-Y.min.x,Se=Y.max.y-Y.min.y,Ie=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,Ye=Y.min.y,ot=Y.isBox3?Y.min.z:0;else{let lt=Math.pow(2,-q);Ue=Math.floor(_.width*lt),Se=Math.floor(_.height*lt),_.isDataArrayTexture?Ie=oe.depth:_.isData3DTexture?Ie=Math.floor(oe.depth*lt):Ie=1,Ve=0,Ye=0,ot=0}W!==null?(y=W.x,k=W.y,Z=W.z):(y=0,k=0,Z=0);let Me=xe.convert(I.format),ze=xe.convert(I.type),le;I.isData3DTexture?(Ce.setTexture3D(I,0),le=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ce.setTexture2DArray(I,0),le=D.TEXTURE_2D_ARRAY):(Ce.setTexture2D(I,0),le=D.TEXTURE_2D),se.activeTexture(D.TEXTURE0),se.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),se.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),se.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let Qe=se.getParameter(D.UNPACK_ROW_LENGTH),Ge=se.getParameter(D.UNPACK_IMAGE_HEIGHT),st=se.getParameter(D.UNPACK_SKIP_PIXELS),St=se.getParameter(D.UNPACK_SKIP_ROWS),xt=se.getParameter(D.UNPACK_SKIP_IMAGES);se.pixelStorei(D.UNPACK_ROW_LENGTH,oe.width),se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,oe.height),se.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),se.pixelStorei(D.UNPACK_SKIP_ROWS,Ye),se.pixelStorei(D.UNPACK_SKIP_IMAGES,ot);let dt=_.isDataArrayTexture||_.isData3DTexture,At=I.isDataArrayTexture||I.isData3DTexture;if(_.isDepthTexture){let lt=Oe.get(_),Tt=Oe.get(I),Jt=Oe.get(lt.__renderTarget),yt=Oe.get(Tt.__renderTarget);se.bindFramebuffer(D.READ_FRAMEBUFFER,Jt.__webglFramebuffer),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Ct=0;Ct<Ie;Ct++)dt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(_).__webglTexture,q,ot+Ct),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(I).__webglTexture,be,Z+Ct)),D.blitFramebuffer(Ve,Ye,Ve+Ue,Ye+Se,y,k,y+Ue,k+Se,D.DEPTH_BUFFER_BIT,D.NEAREST);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||_.isRenderTargetTexture||Oe.has(_)){let lt=Oe.get(_),Tt=Oe.get(I);se.bindFramebuffer(D.READ_FRAMEBUFFER,G),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let Jt=0;Jt<Ie;Jt++)dt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.__webglTexture,q,ot+Jt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,lt.__webglTexture,q),At?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.__webglTexture,be,Z+Jt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,be),q!==0?D.blitFramebuffer(Ve,Ye,Ve+Ue,Ye+Se,y,k,y+Ue,k+Se,D.COLOR_BUFFER_BIT,D.NEAREST):At?D.copyTexSubImage3D(le,be,y,k,Z+Jt,Ve,Ye,Ue,Se):D.copyTexSubImage2D(le,be,y,k,Ve,Ye,Ue,Se);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else At?_.isDataTexture||_.isData3DTexture?D.texSubImage3D(le,be,y,k,Z,Ue,Se,Ie,Me,ze,oe.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(le,be,y,k,Z,oe.width,oe.height,Ie,Me,oe.data):D.texSubImage3D(le,be,y,k,Z,Ue,Se,Ie,Me,ze,oe):_.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,be,y,k,Ue,Se,Me,ze,oe.data):_.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,be,y,k,oe.width,oe.height,Me,oe.data):D.texSubImage2D(D.TEXTURE_2D,be,y,k,Ue,Se,Me,ze,oe);se.pixelStorei(D.UNPACK_ROW_LENGTH,Qe),se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ge),se.pixelStorei(D.UNPACK_SKIP_PIXELS,st),se.pixelStorei(D.UNPACK_SKIP_ROWS,St),se.pixelStorei(D.UNPACK_SKIP_IMAGES,xt),be===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&D.generateMipmap(le),se.unbindTexture()},this.initRenderTarget=function(_){Oe.get(_).__webglFramebuffer===void 0&&Ce.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ce.setTextureCube(_,0):_.isData3DTexture?Ce.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ce.setTexture2DArray(_,0):Ce.setTexture2D(_,0),se.unbindTexture()},this.resetState=function(){F=0,B=0,K=null,se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Sc=`/* La Guarida 3D. Vive dentro de un Shadow DOM: nada de aqui toca el resto del sitio, ni al reves. */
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
`;var wt=[{id:"gratis",gz:"gz-gratis",corto:"Gratis",nombre:"Entrada libre",animal:null,i:null,req:"Sin operar nada",rango:"",lema:"La primera compuerta est\xE1 abierta para todos.",ambiente:"Desde aqu\xED se ve toda la ciudad que falta por explorar."},{id:"cria",gz:"gz-tigre",corto:"Tigre",nombre:"Tibur\xF3n Tigre",animal:"cria",i:0,req:"Tu primera operaci\xF3n",rango:"Hasta $9.999 en el mes",lema:"Rayado y curioso: come casi de todo. As\xED empieza todo tibur\xF3n de la manada.",ambiente:"Aguas claras y tranquilas, cerca de la superficie."},{id:"explorador",gz:"gz-martillo",corto:"Martillo",nombre:"Tibur\xF3n Martillo",animal:"explorador",i:1,req:"$10.000 operados en el mes",rango:"$10.000 a $49.999",lema:"Su cabeza en forma de martillo le deja ver casi 360\xB0: ya detectas oportunidades.",ambiente:"Desde su sal\xF3n se alcanzan a ver los dos lados de la ciudad."},{id:"cazador",gz:"gz-mako",corto:"Mako",nombre:"Tibur\xF3n Mako",animal:"cazador",i:2,req:"$50.000 operados en el mes",rango:"$50.000 a $149.999",lema:"El tibur\xF3n m\xE1s r\xE1pido del oc\xE9ano: pasa de 0 a 70 km/h en segundos.",ambiente:"Aqu\xED la ciudad pasa m\xE1s r\xE1pido por el ventanal: nadie nada como \xE9l."},{id:"depredador",gz:"gz-toro",corto:"Toro",nombre:"Tibur\xF3n Toro",animal:"depredador",i:3,req:"$150.000 operados en el mes",rango:"$150.000 a $299.999",lema:"Macizo y agresivo: no le teme a nada, ni al agua dulce.",ambiente:"A mitad de camino hacia lo m\xE1s profundo de la ciudad."},{id:"gran_blanco",gz:"gz-gran-blanco",corto:"Gran Blanco",nombre:"Gran Tibur\xF3n Blanco",animal:"gran_blanco",i:4,req:"$300.000 operados en el mes",rango:"$300.000 a $399.999",lema:"El depredador m\xE1s famoso del oc\xE9ano. Pocos llegan hasta aqu\xED.",ambiente:"El sal\xF3n se queda en silencio cuando pasa por el ventanal."},{id:"ballena",gz:"gz-ballena",corto:"Ballena",nombre:"Tibur\xF3n Ballena",animal:"ballena",i:5,req:"$400.000 operados en el mes",rango:"$400.000 a $499.999",lema:"El pez m\xE1s grande que existe hoy: un gigante que se mueve con calma.",ambiente:"Aqu\xED todo va m\xE1s despacio, al ritmo de un gigante."},{id:"alfa",gz:"gz-megalodon",corto:"Megalod\xF3n",nombre:"Megalod\xF3n",animal:"alfa",i:6,req:"$500.000 operados en el mes",rango:"$500.000 o m\xE1s",lema:"El tibur\xF3n m\xE1s grande que ha existido. La cima de la manada.",ambiente:"Lo m\xE1s profundo de la ciudad. Aqu\xED no llega casi nadie."},{id:"lab",gz:"gz-laboratorio",corto:"Laboratorio",nombre:"Laboratorio Submarino",animal:"cazador",i:null,req:"En pruebas",rango:"Fuera de la ruta de rangos",lema:"Cada herramienta se prueba aqu\xED antes de pasar a su tibur\xF3n.",ambiente:"Lo que ves nadando es un modelo que todav\xEDa se est\xE1 escaneando."}].filter(i=>i.id!=="lab"||window.SKCAcceso.esDueno()),cn=[0,1e4,5e4,15e4,3e5,4e5,5e5],R0=()=>document.querySelector('.tool-section[data-category="rangos"]'),Ah=(i,e)=>{let t=i.querySelector(e);return t?t.textContent.trim().replace(/\s+/g," "):""};function wc(){let i=R0(),e=[];if(!i)return e;let t=[...i.querySelectorAll(".guarida-vista .guarida-tool[data-tool]")],n=r=>r.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),s=(r,a,o)=>{let l=Ah(r,"h3"),c=[...r.children].filter(u=>u.tagName==="P").map(u=>u.textContent.trim().replace(/\s+/g," ")).join(" ");return/^Indicador XX/i.test(c)&&(c=""),{id:a+":"+n(l).replace(/[^a-z0-9]+/g,"-"),s:a,nombre:l,num:Ah(r,".tool-card-num"),desc:c,real:o,abre:r}};for(let r of wt){if(r.id==="lab")continue;let a=document.getElementById(r.gz);if(a)for(let o of a.querySelectorAll(".guarida-lista"))e.push(s(o,r.id,"lista"))}for(let r of t)e.push(s(r,"lab",r.classList.contains("guarida-nofunciono")?"fallida":r.classList.contains("guarida-lista")?"lista":"pruebas"));return e}var Gt=(i,e,t,n,s,r,a,o)=>({x:i,y:e,rx:t,ry:n,cx:s,cy:r,z:a,lado:o}),Fo={ancho:{gratis:Gt(.097,.695,.075,.07,.22,.46,1.75,"ab"),cria:Gt(.243,.625,.065,.085,.27,.6,2.7,"ab"),explorador:Gt(.176,.405,.04,.24,.2,.47,2.5,"ar"),cazador:Gt(.346,.47,.03,.2,.36,.5,2.7,"ar"),depredador:Gt(.482,.42,.035,.26,.49,.5,2.7,"ar"),gran_blanco:Gt(.548,.665,.09,.13,.55,.66,2.6,"ab"),ballena:Gt(.925,.375,.1,.3,.86,.42,2,"iz"),alfa:Gt(.571,.24,.045,.32,.572,.36,2.3,"de"),lab:Gt(.81,.835,.15,.12,.8,.78,2.1,"ar")},alto:{gratis:Gt(.17,.835,.22,.06,.3,.74,1.5,"de"),cria:Gt(.33,.675,.24,.1,.33,.66,1.7,"de"),explorador:Gt(.905,.6,.09,.12,.8,.56,1.9,"iz"),cazador:Gt(.145,.5,.07,.2,.22,.48,1.9,"de"),depredador:Gt(.73,.455,.07,.24,.7,.46,1.9,"iz"),gran_blanco:Gt(.32,.375,.05,.14,.34,.38,2,"iz"),ballena:Gt(.61,.425,.09,.06,.64,.4,2.1,"ar"),alfa:Gt(.4,.245,.07,.25,.4,.32,1.7,"de"),lab:Gt(.84,.81,.2,.08,.74,.76,1.8,"ab")}};var ss=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Th=(i,e,t)=>{let n=ss((t-i)/(e-i));return n*n*(3-2*n)},Bs=i=>(i/=255)<=.04045?i/12.92:((i+.055)/1.055)**2.4,P0=i=>255*ss(i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055);function Oo(i,e,t){i=Bs(i),e=Bs(e),t=Bs(t);let n=Math.cbrt(.4122214708*i+.5363325363*e+.0514459929*t),s=Math.cbrt(.2119034982*i+.6806995451*e+.1073969566*t),r=Math.cbrt(.0883024619*i+.2817188376*e+.6299787005*t),a=1.9779984951*n-2.428592205*s+.4505937099*r,o=.0259040371*n+.7827717662*s-.808675766*r;return[.2104542553*n+.793617785*s-.0040720468*r,Math.hypot(a,o),Math.atan2(o,a)]}function un(i,e,t){for(let n=0;;n++){let s=e*Math.cos(t),r=e*Math.sin(t),a=(i+.3963377774*s+.2158037573*r)**3,o=(i-.1055613458*s-.0638541728*r)**3,l=(i-.0894841775*s-1.291485548*r)**3,c=[4.0767416621*a-3.3077115913*o+.2309699292*l,-1.2684380046*a+2.6097574011*o-.3413193965*l,-.0041960863*a-.7034186147*o+1.707614701*l];if(n>14||c.every(u=>u>-.002&&u<1.002))return c.map(P0);e*=.9}}var Tc=i=>(i=i.trim(),/^#[0-9a-f]{3}$/i.test(i)&&(i="#"+[...i.slice(1)].map(e=>e+e).join("")),/^#[0-9a-f]{6}$/i.test(i)?[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)):null),zs=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),I0=i=>.2126*Bs(i[0])+.7152*Bs(i[1])+.0722*Bs(i[2]),Tr={oscuro:[.24,.3],claro:[.05,0],agua:[160,198,230],toque:.26},Bo=null,Lt=null,Eh="",Er=new Map,zo=()=>!!Lt&&Lt.claro,Ar=(i,e,t)=>({value:new z(i,e,t)}),ei={tFon:Ar(0,0,0),tAce:Ar(0,0,0),tFil:Ar(0,0,0),tRay:Ar(0,0,0),tCfg:Ar(0,0,0),tUmb:{value:new $e(.16,.62)},tPel:{value:new $e}},Ch=[],ko=new rt(464171);function Ec(){let i=getComputedStyle(document.documentElement),e=d=>Tc(i.getPropertyValue(d))||null,t=e("--bg"),n=e("--accent"),s=document.documentElement.dataset.tono==="claro",r=!t||!n||i.getPropertyValue("--accent").trim().toLowerCase()==="#5b8def"?"":[t,n,s,i.getPropertyValue("--tema-a")].join();if(r===Eh)return!1;if(Eh=r,Er=new Map,Lt=null,r){let d=Oo(...n),h=Oo(...zs(e("--card")||t,e("--tema-a")||t,s?.7:.5));s&&h[1]<.03&&(h[2]=d[2]);let m=Oo(...e("--white")||[255,255,255]);Lt={claro:s,A:d,S:h,W:m,kA:d[1]/.135,kS:h[1]/.075,oscuro:I0(n)>.22}}let a=d=>{let h=Math.max(.02,.3*d[0]+.55*d[1]+.15*d[2]);return d.map(m=>m/h-1)},o=(d,h)=>d.value.set(...h);if(Lt){let{A:d,S:h}=Lt,m=d[1]<.02,x=un(s?.55:.34,s?Math.max(.06,d[1]*.8):Math.max(h[1]*.92,m?0:.04),s?d[2]:h[2]).map(g=>g/255),b=!m&&!s&&Math.cos(d[2]-h[2])<.5,f=un(.74,m?0:b?.095:Math.max(.09,d[1]),d[2]).map(g=>g/255);b?ei.tUmb.value.set(.4,1.05):ei.tUmb.value.set(.16,.62),o(ei.tFon,a(x)),o(ei.tAce,a(f)),o(ei.tRay,un(s?.5:.8,d[1],d[2]).map(g=>g/255)),ei.tCfg.value.set(1,s?1:0,m?.35:.8),Bo=s?zs(Tr.agua,un(.8,ss(d[1]*.8,.05,.11),d[2]),Tr.toque):zs(t,e("--tema-a")||t,.12),o(ei.tFil,Bo.map(g=>g/255)),ei.tPel.value.set(...s?Tr.claro:Tr.oscuro)}else ei.tCfg.value.set(0,0,1);let[l,c,u]=Rh(7,21,43);ko.setRGB(l/255,c/255,u/255,di);for(let d of Ch)d.blendDst=s&&Lt?Ls:Sn;return!0}var Rh=(i,e,t)=>{if(!Lt)return[i,e,t];let[n,s]=Tr.oscuro;return Lt.claro?[i,e,t].map((r,a)=>r+Bo[a]*(1-r/255)):zs(zs([i,e,t],Ph(i,e,t),n),Bo,s)};function Ph(i,e,t){if(!Lt)return[i,e,t,1];let[n,s,r]=Oo(i,e,t),a=(r*180/Math.PI+360)%360,o=s>.012&&a>205&&a<290,{A:l,S:c,W:u}=Lt;if(i===4&&e===16&&t===31)return Lt.oscuro?[i,e,t,1]:[255,255,255,1];if(n<.165)return Lt.claro?[...un(.32,Math.min(.05,l[1]*.4),l[2]),.3]:[...un(n,s*Math.min(1,Lt.kS),c[2]),1];if(i===200&&e===232)return Lt.claro?[255,255,255,3]:[...un(n,s*Math.min(1,Lt.kA),l[2]),1];if(!Lt.claro){if(!o)return[i,e,t,1];let d=Th(.44,.6,n)*Th(.045,.085,s),h=[ss(l[0]+(n-.7)*.75,0,.97),s*Lt.kA,l[2]],m=n>.6?[n,s*Math.min(1,Lt.kA),l[2]]:[n,s*ss(Lt.kS,0,1.25),c[2]];return[...zs(un(...m),un(...h),d),1]}if(!o&&s>.03)return[...un(Math.min(n*.74,a>55&&a<115?.5:.56),s,r),1];if(n<.5){let d=.988-Math.max(0,n-.2)*.66;return[...un(d,Math.min(s*.62,.062)*ss(Lt.kA,.5,1),l[2]),1]}return s>.058?[...n>.76?un(Math.min(l[0]-.12,.5),Math.max(l[1],.07),l[2]):un(ss(l[0]+(n-.7)*.4,.3,.9),l[1],l[2]),1]:[...un(u[0]+(1-n)*1.15,Math.max(u[1],s*.5),l[2]),1]}function Ac(i){if(!Lt)return i;let e=Er.get(i);if(e)return e;let t=Tc(i),n=t?[...t,1]:(i.match(/rgba?\(([^)]*)\)/)||[])[1]?.split(",").map(Number);if(!n||n.length<3||n.some(isNaN))return i;let s=Ph(n[0],n[1],n[2]),r=n[3]??1;return e=`rgba(${s.slice(0,3).map(a=>Math.round(a)).join(",")},${+Math.min(1,r*s[3]).toFixed(3)})`,Er.size>900&&Er.clear(),Er.set(i,e),e}var L0=i=>i.replace(/#[0-9a-f]{6}/gi,e=>`rgb(${Rh(...Tc(e)).map(Math.round)})`),Cc=i=>Lt?i.replace(/#agua\{[^}]*\}|#[0-9a-f]{6}\b|#fff\b|rgba?\([\d., ]+\)/gi,e=>e.startsWith("#agua")?L0(e):Ac(e)):i;function Ih(i){let e=i.getContext("2d");if(e._tema)return e;e._tema=1;let t=Object.getPrototypeOf(e);for(let n of["fillStyle","strokeStyle","shadowColor"]){let s=Object.getOwnPropertyDescriptor(t,n);Object.defineProperty(e,n,{get(){return s.get.call(e)},set(r){s.set.call(e,typeof r=="string"?Ac(r):r)}})}for(let n of["createLinearGradient","createRadialGradient"])e[n]=(...s)=>{let r=t[n].apply(e,s),a=r.addColorStop;return r.addColorStop=(o,l)=>a.call(r,o,Ac(l)),r};return e}var D0=`uniform vec3 tFon, tAce, tFil, tRay, tCfg; uniform vec2 tUmb, tPel;
vec3 temaC(vec3 c, float an){ float Y = dot(c, vec3(.3, .55, .15)); vec3 o = c - Y, b = vec3(-.495, .044, .776); float k = max(0., dot(o, b) / .849); vec3 d = mix(mix(tFon, tAce, smoothstep(tUmb.x, tUmb.y, Y)), tFon * .55, an); return max(vec3(0.), Y + (o - k * b) * tCfg.z + k * d); }`;function $t({bruma:i=1,animal:e=i<1,linea:t=!1,...n}){let s=n.blending===Ni,r=new Mn(n);Object.assign(r.uniforms,ei);let a=s?`if(tCfg.y > .5){ float a = clamp(max(q.r, max(q.g, q.b)), 0., 1.)${t?"; q = vec4(tRay * a, a)":" * .55; q = vec4(vec3(a), a)"}; } else q.rgb = ${t?"temaC(q.rgb, 0.)":"mix(q.rgb, temaC(q.rgb, 0.), tPel.x)"};`:`q.rgb = mix(q.rgb, temaC(q.rgb, ${e?"1.":"0."}), tPel.x); if(tCfg.y > .5) q.rgb += tFil * ${i.toFixed(2)} * (q.a - q.rgb); else q.rgb = mix(q.rgb, tFil * q.a, tPel.y * ${i.toFixed(2)});`;return r.fragmentShader=r.fragmentShader.replace(/void main\(\)\s*\{/,`${D0}
void main0(){`)+`
void main(){ main0(); if(tCfg.x > .5){ vec4 q = gl_FragColor; ${a} gl_FragColor = q; } }`,s&&(Ch.push(r),zo()&&(r.blendDst=Ls)),r}var wn=32,ti=`float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }`,N0="float cau(vec2 p, float t){ mat2 m = mat2(.80, .60, -.60, .80); vec2 q = p; float c = 0., a = 1.; for(int i = 0; i < 3; i++){ q = m * q * 1.35 + vec2(1.7, 9.2); vec2 w = q + vec2(ns(q * .9 + t * .35), ns(q * .9 + 7.7 - t * .30)) * 1.6; float r = abs(ns(w + t * .12) - .5) * 2.; c += a * pow(1. - r, 5.); a *= .55; } return c / 1.85; }",Dh=`attribute float aleta; uniform vec4 E[${wn+1}]; uniform vec2 V[${wn+1}]; uniform vec3 eA, eU, eL; uniform float L, flex, t; uniform vec2 cola;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
void col(float s, out vec2 p, out vec2 c, out vec2 vel){ float k = clamp((s / L + .5) * ${wn}., 0., ${wn}. - .001), f = fract(k); int i = int(k); vec4 a = E[i], b = E[i + 1]; float h = L / ${wn}.; float f2 = f * f, f3 = f2 * f;
  p = a.xy * (2.*f3 - 3.*f2 + 1.) + a.zw * h * (f3 - 2.*f2 + f) + b.xy * (3.*f2 - 2.*f3) + b.zw * h * (f3 - f2); c = normalize(mix(a.zw, b.zw, f)); vel = mix(V[i], V[i + 1], f); }
vec3 doblar(vec3 r, float w, out vec2 c){ float s = dot(r, eA), l = dot(r, eL), u = dot(r, eU); vec2 p, vel; col(s, p, c, vel); float sb = .5 - s / L; l = mix(l, (l - cola.y) * (1. + cola.x * abs(c.y + vel.x * .6)) + cola.y, smoothstep(.82, .90, sb) * step(.001, cola.x)); w *= smoothstep(.10, .24, sb);
  float ret = w * w * flex; float ll = l - vel.x * ret + sin(t * .55 + s * 3.) * .010 * w * (1. - smoothstep(.75, .9, sb)); u += sin(t * .43 + 1.) * .007 * w * (1. - smoothstep(.75, .9, sb));
  return eA * (p.x - c.y * ll) + eL * (p.y + c.x * ll) + eU * u; }
void main(){ vu = uv; vec2 c; vec3 r = position, p = doblar(r, aleta, c), n0 = normal; vs = .5 - dot(r, eA) / L;
  float na = dot(n0, eA), nl = dot(n0, eL), nu = dot(n0, eU); vec3 n = eA * (c.x * na - c.y * nl) + eL * (c.y * na + c.x * nl) + eU * nu;
  vN0 = n0; vN = normalize(mat3(modelMatrix) * n); vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; vP = r; vec4 mv = viewMatrix * W; gl_Position = projectionMatrix * mv; }`,U0=Dh.replace("void main(){ vu = uv; vec2 c; vec3 r = position, p = doblar(r, aleta, c), n0 = normal;",`uniform vec3 raiz; uniform vec4 remo;
void main(){ vu = uv; vec2 c; vec3 r = position, n0 = normal, v = r - raiz; vec3 p0 = doblar(raiz, 0., c); float d = aleta, fi = remo.y - 1.15 * d, an = remo.z + remo.x * (.45 + .55 * d) * sin(fi), gi = remo.w * cos(fi) * (.4 + .6 * d);
  v = vec3(v.x * cos(an) - v.y * sin(an), v.x * sin(an) + v.y * cos(an), v.z + d * .05 * abs(an)); n0 = normalize(vec3(n0.x, n0.y * cos(gi) + n0.z * sin(gi), n0.z * cos(gi) - n0.y * sin(gi)));
  float a = dot(v, eA), l = dot(v, eL); vec3 p = p0 + eA * (c.x * a - c.y * l) + eL * (c.y * a + c.x * l) + eU * dot(v, eU);`),Lh=`precision highp float; uniform sampler2D tex; uniform float t, luzT, ver, velo, brillo, cauE, marcas, gama, sat, esp, escan; uniform vec3 agua, luzC, eA; uniform vec2 niebla; uniform vec3 tono, salon;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
${ti}
${N0}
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
  float a = smoothstep(.10, .80, c.a) * ver; gl_FragColor = vec4(col * a, a); }`,Rc={cria:{f:.62,lam:1.02,amp:.092,rig:1},explorador:{f:.56,lam:1.05,amp:.092,rig:1.05},cazador:{f:.8,lam:1.35,amp:.078,rig:1.7},depredador:{f:.52,lam:1.12,amp:.088,rig:1.2},gran_blanco:{f:.46,lam:1.25,amp:.084,rig:1.5},ballena:{f:.28,lam:1.15,amp:.088,rig:1.25},alfa:{f:.33,lam:1.25,amp:.084,rig:1.45},orca:{f:.15,lam:1.55,amp:.125,rig:1.45,base:-.045}};function Vo(i,e,t,n,s=1,r="",a=null){e.colorSpace=qt,e.anisotropy=4;let o=n.h/n.w,l=i==="orca",c=new z(1,n.y[0],n.p[0]),u=c.length()*1;c.normalize();let d=new z(0,1,0).addScaledVector(c,-c.y).normalize(),h=new z().crossVectors(c,d).normalize();h.z<0&&h.negate();let m=Array.from({length:wn+1},()=>new gt(0,0,1,0)),x=Array.from({length:wn+1},()=>new $e),b={tex:{value:e},E:{value:m},V:{value:x},eA:{value:c},eU:{value:l?h:d},eL:{value:l?d:h},L:{value:u},flex:{value:l?.3:.16},cola:{value:new $e(0,0)},t:{value:0},luzT:{value:1},ver:{value:1},velo:{value:0},brillo:{value:1.34},cauE:{value:.72},marcas:{value:l?0:1},esp:{value:1},escan:{value:0},gama:{value:.92},sat:{value:.9},agua:{value:new rt(.03,.13,.25)},luzC:{value:new rt(.45,.82,1)},niebla:{value:new $e(2,.12)},tono:{value:new rt(.92,1.04,1.16)},salon:{value:new z(0,0,1)}},f=Math.round(200*s),g=Math.round(f*o),A=new Xt(1,1,f,g),C=document.createElement("canvas");C.width=f+1,C.height=g+1;let T=C.getContext("2d",{willReadFrequently:!0});T.drawImage(e.image,0,0,f+1,g+1);let E=T.getImageData(0,0,f+1,g+1).data,S=[],p=(ve,me)=>me*(f+1)+ve,M=(ve,me)=>E[(Math.min(g,Math.max(0,me))*(f+1)+Math.min(f,Math.max(0,ve)))*4+3]>4;for(let ve=0;ve<g;ve++)for(let me=0;me<f;me++)(M(me,ve)||M(me+1,ve)||M(me,ve+1)||M(me+1,ve+1))&&S.push(p(me,ve),p(me,ve+1),p(me+1,ve),p(me,ve+1),p(me+1,ve+1),p(me+1,ve));A.setIndex(S);let N=t.width,R=t.height,L=document.createElement("canvas");L.width=N,L.height=R;let $=L.getContext("2d",{willReadFrequently:!0});$.drawImage(t,0,0);let U=$.getImageData(0,0,N,R).data,G=(ve,me,We)=>{ve=Math.min(N-1.001,Math.max(0,ve*N-.5)),me=Math.min(R-1.001,Math.max(0,me*R-.5));let we=ve|0,je=me|0,ke=ve-we,ft=me-je,Ne=(Xe,ct)=>We((ct*N+Xe)*4);return(Ne(we,je)*(1-ke)+Ne(we+1,je)*ke)*(1-ft)+(Ne(we,je+1)*(1-ke)+Ne(we+1,je+1)*ke)*ft},H=(ve,me)=>G(ve,me,We=>(U[We]*256+U[We+1])/65535)*n.z,F=A.attributes.position,B=A.attributes.normal,K=new Float32Array(F.count),O=.006,X=new z;for(let ve=0;ve<F.count;ve++){let me=ve%(f+1)/f,We=Math.floor(ve/(f+1))/g,we=O/o;F.setXYZ(ve,me-.5,(.5-We)*o-n.y[1],H(me,We)-n.p[1]),X.set(-(H(me+O,We)-H(me-O,We))/(2*O),-(H(me,We-we)-H(me,We+we))/(2*O),1).normalize(),B.setXYZ(ve,X.x,X.y,X.z),K[ve]=G(me,We,je=>U[je+2]/255)}if(!l){let ve=new z,me=ke=>.5-ve.fromBufferAttribute(F,ke).dot(c)/u,We=new Set(S),we=0,je=0;for(let ke of We){let ft=me(ke);ft>.8&&ft<.87&&(we+=ve.dot(h),je++)}we/=je||1;for(let ke of We){let ft=Math.min(1,Math.max(0,(me(ke)-.74)/.12)),Ne=ft*ft*(3-2*ft),Xe=ve.dot(h);Ne<=0||(ve.addScaledVector(h,(we-Xe)*Ne),F.setXYZ(ke,ve.x,ve.y,ve.z),X.fromBufferAttribute(B,ke).lerp(h,Ne*.85).normalize(),B.setXYZ(ke,X.x,X.y,X.z))}}if(A.setAttribute("aleta",new Ut(K,1)),l){let ve=new z,me=0,We=0;for(let we of new Set(S)){let je=.5-ve.fromBufferAttribute(F,we).dot(c)/u;je>.88&&je<.96&&(me+=ve.dot(d),We++)}b.cola.value.set(3.2,me/(We||1))}let de={value:0};r&&(b.dOcl=de);let he=ve=>r?ve.replace("void main(){","varying vec2 vQ; void main(){").replace(/\}$/," vQ = W.xy; }"):ve,He=he(Dh),j=r?Lh.replace("uniform sampler2D tex; uniform float t,",r.replace("varying vec2 vq;","")+" varying vec2 vQ; uniform float dOcl; uniform sampler2D tex; uniform float").replace("* ver; gl_FragColor","* ver * smoothstep(.10, .03, D(en(vQ, dOcl)) - dOcl); gl_FragColor"):Lh,ue=$t({bruma:r?.78:.16,vertexShader:He,fragmentShader:j,uniforms:b,transparent:!0,premultipliedAlpha:!0,side:Ft}),Te=new It(A,ue);Te.frustumCulled=!1;let ne=[];if(a){a.tex.colorSpace=qt,a.tex.anisotropy=4;let ve=a.tex.image.width,me=a.tex.image.height,We=(we,je,ke)=>new z(we/n.w-.5,(.5-je/n.h)*o-n.y[1],ke);for(let we of a.lista){let[je,ke,ft,Ne]=we.caja,Xe=new Xt(1,1,36,12),ct=Xe.attributes.position,at=Xe.attributes.uv,D=new Float32Array(ct.count),Mt=H(we.raiz[0]/n.w,we.raiz[1]/n.h)-n.p[1],nt=we.punta[0]-we.raiz[0],ge=we.punta[1]-we.raiz[1],se=nt*nt+ge*ge;for(let Ce=0;Ce<ct.count;Ce++){let w=je+(ct.getX(Ce)+.5)*ft,v=ke+(.5-ct.getY(Ce))*Ne,V=Math.min(1,Math.max(0,((w-we.raiz[0])*nt+(v-we.raiz[1])*ge)/se)),re=We(w,v,Mt+we.fuera*(.1+V));D[Ce]=V,ct.setXYZ(Ce,re.x,re.y,re.z),at.setXY(Ce,(we.en[0]+w-je)/ve,1-(we.en[1]+v-ke)/me),Xe.attributes.normal.setXYZ(Ce,0,.45,.89)}Xe.setAttribute("aleta",new Ut(D,1));let ut=new gt(0,0,0,.5),Oe=new It(Xe,$t({bruma:.78,vertexShader:he(U0),fragmentShader:j,uniforms:Object.assign(Object.create(b),{tex:{value:a.tex},raiz:{value:We(we.raiz[0],we.raiz[1],Mt)},remo:{value:ut}}),transparent:!0,premultipliedAlpha:!0,side:Ft,depthTest:!1,depthWrite:!1}));Oe.frustumCulled=!1,Oe.renderOrder=we.orden,Te.add(Oe),ne.push({re:ut,a:we})}}let ie=Rc[i],fe=Math.random()*6,Fe=1,Be=0;function tt(ve,me,We=1,we=0){Fe+=(We-Fe)*Math.min(1,me*1.6),Be+=(we-Be)*Math.min(1,me*1.2);let je=ie.f*6.2832*(.55+.45*Fe);fe+=je*me;let ke=6.2832/ie.lam,ft=ie.amp*(.25+.75*Fe),Ne=ge=>{let se=.16+.84*Math.pow(Math.max(0,ge),1.45*ie.rig)-.55*Math.exp(-Math.pow((ge-.26)/.2,2))*.16;return ft*se*Math.sin(ke*ge-fe)},Xe=ge=>{let se=.16+.84*Math.pow(Math.max(0,ge),1.45*ie.rig);return-ft*se*je*Math.cos(ke*ge-fe)},ct=ge=>Be*(ge-.4)*(ge-.4)+(ie.base||0)*ge*ge,at=0,D=1/wn,Mt=[];for(let ge=wn;ge>=0;ge--){let se=1-ge*D,ut=Ne(se)+ct(se),Oe=Ne(se+.004)+ct(se+.004),Ce=-Math.atan((Oe-ut)/.004);ge<wn&&(at-=Math.cos(Ce)*D),Mt[ge]=[at,ut,Ce,Xe(se)]}let nt=Mt[Math.round(wn*.6)][0]-(.6-.5);for(let ge=0;ge<=wn;ge++){let se=Mt[ge];m[ge].set((se[0]-nt)*u,se[1]*u,Math.cos(se[2]),Math.sin(se[2])),x[ge].set(se[3],0)}for(let{re:ge,a:se}of ne)ge.set(se.amp*(.6+.4*Fe),fe*.5+(se.desfase||0),se.sesgo,se.giro||.5);b.t.value=ve,Te.rotation.x=Math.sin(fe+.6)*.018*Fe}return{malla:Te,u:b,dOcl:de,nadar:tt,asp:o,get fase(){return fe}}}var Go={cria:{w:1138,h:482,z:.3967,y:[-.0111,-.0071],p:[.4146,.1585]},explorador:{w:1204,h:625,z:.4695,y:[.0848,-.0158],p:[.4705,.2026]},cazador:{w:1187,h:600,z:.4122,y:[-.0659,-.015],p:[.4389,.1781]},depredador:{w:1159,h:604,z:.4604,y:[.0949,-.0278],p:[.4064,.1717]},gran_blanco:{w:1168,h:619,z:.4035,y:[.2212,-.015],p:[.3985,.1464]},ballena:{w:1154,h:465,z:.4847,y:[.0928,.022],p:[.3945,.1748]},alfa:{w:1176,h:637,z:.4744,y:[.1138,-.0128],p:[.4093,.1892]},orca:{w:1377,h:556,z:.34,y:[-.2864,.0135],p:[.2841,.1028]}};var F0=i=>`attribute vec4 q; attribute float tipo; uniform vec3 sitio; uniform mat3 giro; uniform float esc, fase, fuerza, cola; varying vec3 vN; varying vec2 vP; varying float vb; ${i}
vec3 disco(float s, float c, float lado){ float a = abs(s), f = a * a, x0 = .43 - .10 * a - .47 * pow(a, 2.3) - .05 * smoothstep(.20, .0, a), x1 = -.50 + .36 * pow(a, .75) - .06 * a * (1. - a) * 4. * .5; float x = mix(x0, x1, c); // borde de adelante y de atras
  float th = 0., y = 0., z = 0., ds = a / 8.; for(int i = 0; i < 8; i++){ float k = (float(i) + .5) * ds; th = fuerza * (.16 + .94 * k) * sin(fase - 1.7 * k - .75 * c * k) + .10 * k + .10 * fuerza * k; y += sin(th) * ds; z += cos(th) * ds; }
  float g = (.115 * pow(1. - a, 1.5) + .020 * (1. - a)) * pow(c, .55) * pow(1. - c, .75) * 1.9; return vec3(x - .05 * y * a, y * 1.12 + cos(th) * g * lado * (lado > 0. ? 1. : .75) , (z * 1.12 - sin(th) * g * lado * .5) * sign(s)); }
vec3 punto(vec4 v){ if(tipo < .5) return disco(v.x, v.y, v.z);
  if(tipo < 1.5){ float k = v.x; return vec3(.385 + .20 * k, -.012 - .05 * k * k + v.z * .030 * (1. - .55 * k) , v.w * (.155 - .035 * k * k) + v.y * .016); } // cuernos de la cabeza
  float k = v.x; return vec3(-.47 - .85 * k, .03 * k * sin(cola - 2.2 * k) + v.y * .016 * (1. - .85 * k), .07 * k * sin(cola * .8 - 2.6 * k + 1.) + v.z * .016 * (1. - .85 * k)); } // cola fina
void main(){ vec3 p = punto(q); vec3 n = vec3(0., 1., 0.); if(tipo < .5){ float e = .012, sg = q.x < 0. ? -1. : 1.; vec3 a = disco(q.x + e * sg, q.y, q.z) - p, b = disco(q.x, min(.995, q.y + e), q.z) - disco(q.x, max(.005, q.y - e), q.z); n = normalize(cross(a, b) * sg * q.z + vec3(0., 1e-6, 0.)); }
  vb = tipo < .5 ? min(q.y, 1. - q.y) : .3; vN = giro * n; vec3 w = giro * p * esc; vP = sitio.xy + w.xy * (1. + w.z * .9); vec4 c = clip(sale(vP, sitio.z)); c.z = .75 - w.z; gl_Position = c; }`,O0=i=>`precision highp float; varying vec3 vN; varying vec2 vP; varying float vb; uniform vec3 sitio; uniform float ver, bruma; ${i}
void main(){ vec3 n = normalize(vN); float ar = smoothstep(-.15, 1., n.y), ca = pow(1. - abs(n.z), 2.5); vec3 k = mix(vec3(.004, .032, .070), vec3(.018, .105, .185), ar) + vec3(.03, .13, .20) * ca * smoothstep(.1, .9, n.y); // luz que baja de la superficie
  float a = ver * mix(.88, .50, bruma) * smoothstep(.06, .0, D(vP) - sitio.z); gl_FragColor = vec4(k * a, a); }`;function Nh(i,e,t){let n=[],s=[],r=[],l=0;for(let E of[1,-1]){for(let S=0;S<=44;S++)for(let p=0;p<=14;p++){let M=S/44*2-1,N=.5-.5*Math.cos(p/14*Math.PI);n.push(Math.sign(M||1)*Math.pow(Math.abs(M),.9)*.995,N,E,0),s.push(0)}for(let S=0;S<44;S++)for(let p=0;p<14;p++){let M=l+S*15+p,N=M+14+1;r.push(M,N,M+1,M+1,N,N+1)}l=s.length}let c=(E,S,p)=>{l=s.length;for(let M=0;M<=p;M++)for(let N=0;N<6;N++){let R=N/6*6.2832;n.push(M/p,Math.cos(R),Math.sin(R),S),s.push(E)}for(let M=0;M<p;M++)for(let N=0;N<6;N++){let R=l+M*6+N,L=l+M*6+(N+1)%6;r.push(R,R+6,L,L,R+6,L+6)}};c(1,1,6),c(1,-1,6),c(2,0,16);let u=new Bt;u.setAttribute("position",new _t(new Float32Array(s.length*3),3)),u.setAttribute("q",new _t(n,4)),u.setAttribute("tipo",new _t(s,1)),u.setIndex(r);let d={...i,sitio:{value:new z},giro:{value:new Ke},esc:{value:.05},fase:{value:0},fuerza:{value:.6},cola:{value:0},ver:{value:1},bruma:{value:.4}},h=new It(u,$t({bruma:.7,...t,depthTest:!0,depthWrite:!0,vertexShader:F0(e),fragmentShader:O0(e),uniforms:d,side:Ft}));h.frustumCulled=!1,h.renderOrder=-5;let m=new z,x=new z,b=new z,f=new bt,g=new bt,A=4.1,C=.7;function T(E,S,p,M,N){let R=.34+.4*Math.max(0,Math.sin(E*.13)*.6+Math.sin(E*.31+1)*.5+.45);C+=(R-C)*Math.min(1,S*.7);let L=6.2832*(.12+.11*C);d.fase.value+=L*S,d.cola.value+=S*1.3,d.fuerza.value=C,A+=S*(.055+.035*C);let $=Math.cos(A),U=Math.sin(A),G=.16*Math.sin(A*2+1);m.set(-Math.sin(A)*1,G,Math.cos(A)*.62).normalize(),x.set(0,1,0),b.crossVectors(m,x).normalize(),x.crossVectors(b,m),f.makeBasis(m,x,b),g.makeRotationX(.42+.1*Math.sin(E*.17)),f.multiply(g),g.makeRotationX(-.46),f.premultiply(g),d.giro.value.setFromMatrix4(f);let H=.5+.5*U,F=Math.sin(d.fase.value-.6)*-.05*C;d.esc.value=M/2.1*(.9+.22*H),d.bruma.value=.58-.36*H,d.sitio.value.set(p[0]+$*p[2],p[1]+.014*Math.sin(A*2-.6)+F*d.esc.value-.012*U,.3),d.ver.value=N,h.visible=N>.01}return{m:h,nadar:T}}var Cr=9,Uh={transparent:!0,depthTest:!1,depthWrite:!1,blending:Ni,blendEquation:Dn,blendSrc:Sn,blendDst:Sn,blendSrcAlpha:Is,blendDstAlpha:Sn},Pc={transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1},mi=`uniform sampler2D mapa; uniform float A, Z, tt, ds, t; uniform vec2 C, off, par; uniform vec4 marco;
float D(vec2 P){ return .12 + .88 * texture2D(mapa, clamp(vec2(P.x + .5, P.y * A + .5), .002, .998)).r; }
vec2 en(vec2 q, float d){ return (q - off - par * (d - ds)) * (1. - tt * d) / (Z * (1. - tt * ds)) + C; }
vec2 sale(vec2 P, float d){ return (P - C) * Z * (1. - tt * ds) / (1. - tt * d) + off + par * (d - ds); }
vec4 clip(vec2 q){ return vec4((q + marco.zw) / marco.xy * 2., 0., 1.); }`,B0="varying vec2 q; uniform vec4 marco; void main(){ q = position.xy * .5 * marco.xy - marco.zw; gl_Position = vec4(position.xy, 0., 1.); }",z0=`precision highp float; varying vec2 q; uniform sampler2D foto; uniform float brillo, hondo, bruma, pasos, velo; uniform vec3 tinte; ${mi}
uniform vec4 zona[${Cr}]; uniform vec3 luz[${Cr}]; // zona: centro y radios; luz: encendido, resaltado, profundidad
${ti}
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
  for(int i = 0; i < ${Cr}; i++){ vec2 e = (P - zona[i].xy) / zona[i].zw; float mm = 1. - smoothstep(.55, 1.45, length(e)); mm *= (1. - smoothstep(.10, .26, abs(d - luz[i].z))) * smoothstep(.135, .19, d); enc = max(enc, mm * luz[i].x); res = max(res, mm * luz[i].y); }
  vec3 fria = L * vec3(.30, .62, 1.05) + vec3(.006, .022, .05); vec3 col = mix(fria * .86, c * vec3(.90, 1.04, 1.12) * 1.28, enc); col = mix(col, c * 1.05, .42 * (1. - enc));
  col += res * (pow(L, 1.4) * vec3(.35, .85, 1.25) + vec3(.012, .05, .09)) * (.8 + .2 * sin(t * 1.6));
  float lejos = 1. - smoothstep(.12, .5, d); col = mix(col, tinte, lejos * bruma * (1. - .55 * enc));
  float ang = P.x * A / max(.22, 1.32 - uv.y); float ray = pow(ns(vec2(ang * 11. + t * .045, t * .07)), 2.) * .7 + pow(ns(vec2(ang * 27. - t * .06, t * .09 + 4.)), 2.) * .3; ray *= smoothstep(.18, .92, uv.y); // rayos que entran por la superficie
  col += ray * vec3(.09, .25, .37) * (.40 + .60 * lejos) * (1. - hondo) * (1. - sup * .6);
  vec3 abismo = vec3(.027, .082, .169); col = mix(col, abismo * vec3(.85, 1.25, 1.45), smoothstep(1.0, 1.22, uv.y) * .8); col = mix(col, abismo * .55, smoothstep(.10, -.05, uv.y));
  col *= mix(1., .62, hondo); vec2 w = q * vec2(1., 1.1); col *= 1. - .30 * smoothstep(.30, .95, length(w)); col = mix(col * brillo, tinte * 1.15, velo); gl_FragColor = vec4(col, 1.);
}`,k0=`attribute vec4 pd; attribute vec2 ld; attribute vec3 sig; attribute float s; varying float vs, vl, vd; varying vec2 P; uniform float ancho; ${mi}
void main(){ vec2 a = sale(pd.xy, pd.z), b = sale(sig.xy, sig.z), dir = normalize(b - a + 1e-6); a += vec2(-dir.y, dir.x) * ld.x * ancho; vs = s; vl = ld.x; vd = pd.z; P = pd.xy; gl_Position = clip(a); }`,V0=`precision highp float; varying float vs, vl, vd; varying vec2 P; uniform float abierto, sel, ver; ${mi}
void main(){ float tapa = smoothstep(.10, .02, D(P) - vd); float on = 1. - smoothstep(abierto - .02, abierto + .02, vs), prox = (1. - on) * (1. - smoothstep(abierto + 1. - .02, abierto + 1.02, vs));
  float nuc = exp(-vl * vl * 34.), halo = exp(-vl * vl * 3.6), pul = pow(max(0., sin(vs * 7. - t * 1.7)), 18.); float raya = step(.45, fract(vs * 26. - t * .4 * prox)); float tramo = 1. - smoothstep(.0, 1.0, abs(vs - sel + .5) - .45);
  vec3 c = mix(vec3(.30, .50, .70), vec3(.25, .70, .95), on); float a = on * (nuc * .75 + halo * .20 + pul * halo * .8 + tramo * halo * .28) + prox * raya * (nuc * .9 + halo * .16) + (1. - on - prox) * raya * nuc * .34;
  c += on * nuc * .45; gl_FragColor = vec4(c * a * (.22 + .78 * tapa) * ver, 1.); }`,G0=`attribute vec4 a, b; attribute vec2 d; uniform float px, vivo; varying float br; varying vec3 co; ${mi}
void main(){ vec2 P = a.xy + 0. * b.xy; float k = fract(d.x + t * d.y); P = mix(a.xy, b.xy, k); float dd = mix(a.z, b.z, k); br = smoothstep(0., .04, k) * smoothstep(1., .96, k) * vivo; co = d.y > 0. ? vec3(1., .93, .78) : vec3(1., .52, .30); gl_Position = clip(sale(P, dd)); gl_PointSize = px * b.w * Z; }`,H0="precision highp float; varying float br; varying vec3 co; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(co * (pow(max(0., 1. - r), 3.) * .42 + smoothstep(.30, .05, r) * .7) * br, 1.); }",W0=`attribute vec4 grupo; attribute vec4 pez; varying float so, br; varying vec2 b0; uniform float vivo; ${mi}
vec2 ruta(float g, float s, vec4 G){ float dir = G.w; vec2 c = vec2(mod(s * .013 * dir + G.x + 1.6, 2.) - 1., G.y); c.y += .020 * sin(s * .13 + g * 9.) + .010 * sin(s * .29 + g * 3.); c.x += .016 * sin(s * .19 + g * 5.); return c; }
void main(){ float g = grupo.x * 7.; float s = t - pez.z; vec2 p = ruta(g, s, grupo), p2 = ruta(g, s + .25, grupo), v = normalize(p2 - p + 1e-6); float ab = 1. + .35 * sin(t * .17 + g); vec2 o = pez.xy * vec2(.056, .013) * ab * (1. + .25 * sin(t * .23 + pez.z * 2.)); o.y += o.x * .16 * sin(t * .11 + g); p += o + .0025 * vec2(sin(t * .7 + pez.w * 40.), cos(t * .5 + pez.w * 50.));
  float d = grupo.z, e = (.0026 + .0026 * pez.w * pez.w) * mix(.8, 1.5, d); b0 = position.xy; vec2 b = position.xy * vec2(1., .30 + .08 * sin(pez.w * 90.)); float ro = .78 + .22 * sin(t * .4 + pez.w * 30.); b.x *= ro; b.y += sin(t * (5. + pez.w * 3.) + pez.w * 60. + b0.x * 2.4) * .10 * (.6 - b0.x) * .5; vec2 q = p + (v * b.x + vec2(-v.y, v.x) * b.y) * e; br = pez.w; so = (.35 + .35 * pez.w) * vivo * smoothstep(-.99, -.8, p.x) * smoothstep(.99, .8, p.x); so *= smoothstep(.03, .0, D(p) - d); gl_Position = clip(sale(q, d)); }`,X0="precision highp float; varying float so, br; varying vec2 b0; void main(){ float x = b0.x, y = abs(b0.y); float cu = .62 * sqrt(max(0., 1. - pow(abs(x - .12) / .88, 2.))) * mix(1., .55, smoothstep(.1, -.7, x)); float co = smoothstep(-.62, -.98, x) * .55; float m = smoothstep(.16, -.16, y - max(cu, co)) * smoothstep(1., .85, abs(x)); vec3 k = mix(vec3(.030, .125, .215), vec3(.014, .070, .135), smoothstep(-.3, .4, b0.y)) * (1. + .5 * br); float a = m * so; gl_FragColor = vec4(k * a, a); }",q0=`uniform vec4 sitio; uniform vec2 tam; varying vec2 u; varying vec2 P; ${mi} void main(){ u = uv; float g = sitio.w; vec2 b = position.xy * tam; b = vec2(b.x * cos(g) - b.y * sin(g), b.x * sin(g) + b.y * cos(g)); P = sitio.xy + b; gl_Position = clip(sale(P, sitio.z)); }`,$0=`precision highp float; varying vec2 u; varying vec2 P; uniform sampler2D tex; uniform float ver, motor; uniform vec4 sitio; ${mi} void main(){ vec4 c = texture2D(tex, u); float v = c.a * ver * smoothstep(.06, .0, D(P) - sitio.z); vec3 k = c.rgb * vec3(.82, .95, 1.05); float r = distance(vec2(u.x, (u.y - .5) * .34 + .5), vec2(motor, .5)); vec3 lu = vec3(.12, .45, .95) * pow(max(0., 1. - r * 5.), 3.) * (.75 + .25 * sin(t * 9.)) * ver * smoothstep(.06, .0, D(P) - sitio.z); gl_FragColor = vec4(k * v + lu * .5, v); }`,Y0=[[[[212,900],[262,868],[330,846],[430,833],[560,832],[700,840],[860,858],[1010,874],[1150,890],[1215,900]],17,2.9,.017],[[[1405,764],[1500,772],[1620,784],[1720,795]],9,2.2,.04],[[[1150,938],[1290,965],[1420,990],[1560,1016],[1700,1040],[1880,1072]],8,3.6,.034],[[[180,802],[300,806],[400,808],[520,806]],7,1.9,.03]],Z0=[{caja:[674,350,370,120],en:[0,0],raiz:[1014,374],punta:[690,446],fuera:.07,orden:1,amp:.3,sesgo:.13},{caja:[934,452,150,100],en:[370,0],raiz:[1024,472],punta:[955,536],fuera:-.05,orden:-1,amp:.26,sesgo:.02,desfase:.35}];function Fh(i,e){let t={t:{value:0},mapa:{value:null},A:{value:1.78},Z:{value:1},tt:{value:0},ds:{value:.3},C:{value:new $e},off:{value:new $e},par:{value:new $e},marco:{value:new gt(1,1,0,0)}},n={...t,foto:{value:null},brillo:{value:1},hondo:{value:0},bruma:{value:.2},velo:{value:0},pasos:{value:e?12:20},tinte:{value:new z(.02,.11,.21)},zona:{value:Array.from({length:Cr},()=>new gt(9,9,1,1))},luz:{value:Array.from({length:Cr},()=>new z(0,0,.3))},ancho:{value:.012},abierto:{value:0},sel:{value:0},ver:{value:1}},s={value:1},r=new ji(-1,1,1,-1,0,1),a=new Yn,o=new Yn,l=new Yn,c=F=>(F.frustumCulled=!1,F);a.add(c(new It(new Xt(2,2),$t({vertexShader:B0,fragmentShader:z0,uniforms:n,depthTest:!1,depthWrite:!1}))));let u=c(new It(new Bt,$t({...Uh,linea:!0,vertexShader:k0,fragmentShader:V0,uniforms:n,side:Ft})));o.add(u);let d=e?5:8,h=e?40:70,m=new Qi,x=(()=>{let F=7;return()=>(F=F*16807%2147483647)/2147483647})();m.setAttribute("position",new _t([-1,-1,0,0,-1,0,1,-1,0,-1,1,0,0,1,0,1,1,0],3)),m.setIndex([0,1,3,1,4,3,1,2,4,2,5,4]);{let F=[],B=[],K=[.13,.055,.16,-.01,.2,.085,.03,.175];for(let O=0;O<d;O++)for(let X=0;X<h;X++){let de=x()*6.283,he=Math.sqrt(x());F.push(O/7*1.37%2,K[O],[.16,.3,.14,.26,.2,.34,.17,.24][O],O%2?-1:1),B.push(Math.cos(de)*he*(1+x()*.5),Math.sin(de)*he,x()*1.4,x())}m.setAttribute("grupo",new Zn(new Float32Array(F),4)),m.setAttribute("pez",new Zn(new Float32Array(B),4))}l.add(c(new It(m,$t({...Pc,vertexShader:W0,fragmentShader:X0,uniforms:{...t,vivo:s},side:Ft}))));let b=new Bt,f=c(new Ki(b,$t({...Uh,vertexShader:G0,fragmentShader:H0,uniforms:{...t,px:{value:1},vivo:s}})));l.add(f);let g=[{k:"nave1",w:.105,y:.075,d:.3,v:.0125,dir:1,t0:6,motor:.06,espera:34},{k:"nave2",w:.11,y:-.012,d:.33,v:.0105,dir:-1,t0:20,motor:.92,espera:41}].map(F=>{let B={...t,tex:{value:null},sitio:{value:new gt(9,0,F.d,0)},tam:{value:new $e(F.w,F.w*.3)},ver:{value:0},motor:{value:F.motor}},K=c(new It(new Xt(1,1),$t({...Pc,vertexShader:q0,fragmentShader:$0,uniforms:B})));return K.visible=!1,l.add(K),{...F,m:K,uu:B}}),A=Nh(t,mi,Pc),C=null,T=new Yn().add(A.m),E=new ji(-.5,.5,.5,-.5,-5,5);(async()=>{let[F,B,K,O,X]=await Promise.all([i("nave1.webp"),i("nave2.webp"),i("ballena.webp"),i("vol-orca.png"),i("ballena-aletas.webp")]);[F,B].forEach((de,he)=>{de.colorSpace=qt,g[he].uu.tex.value=de,g[he].uu.tam.value.y=g[he].w*de.image.height/de.image.width,g[he].m.visible=!0}),C=Vo("orca",K,O.image,Go.orca,e?.5:.8,`${mi} varying vec2 vq;`,{tex:X,lista:Z0}),Object.assign(C.u,t,{cauE:{value:.16},brillo:{value:.98}}),C.u.tono.value.setRGB(.88,.98,1.04),C.u.sat.value=.82,T.add(C.malla)})().catch(()=>{});let S=11,p=()=>(S=S*16807%2147483647)/2147483647,M={},N=null,R=[],L=12;async function $(F,B,K){M[F]||(M[F]=Promise.all([i(F==="alto"?"ciudad-movil.webp":"ciudad.webp"),i(F==="alto"?"mapa-movil.png":"mapa.png")]));let[O,X]=await M[F];for(let Ne of[O,X])Ne.colorSpace=qt,Ne.generateMipmaps=!1,Ne.minFilter=Wt;n.foto.value=O,t.mapa.value=X;let de=t.A.value=O.image.width/O.image.height,he=document.createElement("canvas");he.width=X.image.width,he.height=X.image.height;let He=he.getContext("2d",{willReadFrequently:!0});He.drawImage(X.image,0,0);let j=He.getImageData(0,0,he.width,he.height).data,ue=(Ne,Xe)=>.12+.88*j[(Math.max(0,Math.min(he.height-1,Xe*he.height|0))*he.width+Math.max(0,Math.min(he.width-1,Ne*he.width|0)))*4]/255;N=B,R=K.map((Ne,Xe)=>{let ct=B[Ne],at={x:ct.x-.5,y:(.5-ct.y)/de,d:ue(ct.x,ct.y)};return n.zona.value[Xe].set(at.x,at.y,ct.rx,ct.ry/de),n.luz.value[Xe].z=at.d,at});let Te=new cr(R.slice(0,8).map(Ne=>new z(Ne.x,Ne.y,Ne.d*.4)),!1,"centripetal"),ne=60,ie=[],fe=[],Fe=[],Be=[],tt=[],ve=Ne=>{let Xe=Te.getPoint(Math.min(1,Math.max(0,Ne/(ne*7))));return[Xe.x,Xe.y-.012*Math.sin(Math.PI*(Ne/ne%1)),Xe.z/.4]};for(let Ne=0;Ne<=ne*7;Ne++){let Xe=ve(Ne),ct=Ne<ne*7?ve(Ne+1):ve(Ne).map((at,D)=>2*at-ve(Ne-1)[D]);for(let at of[-1,1])ie.push(...Xe,1),fe.push(...ct),Fe.push(at,0),Be.push(Ne/ne);if(Ne<ne*7){let at=Ne*2;tt.push(at,at+1,at+2,at+1,at+3,at+2)}}let me=u.geometry;me.setAttribute("position",new _t(new Float32Array(Be.length*3),3)),me.setAttribute("pd",new _t(ie,4)),me.setAttribute("sig",new _t(fe,3)),me.setAttribute("ld",new _t(Fe,2)),me.setAttribute("s",new _t(Be,1)),me.setIndex(tt);let We=Ne=>F==="alto"?(Ne-824)/675-.5:Ne/1920-.5,we=Ne=>(.5-Ne/1080)/de,je=[],ke=[],ft=[];for(let[Ne,Xe,ct,at]of Y0){let D=Ne.map((nt,ge)=>ge?Math.hypot(nt[0]-Ne[ge-1][0],nt[1]-Ne[ge-1][1]):0),Mt=D.reduce((nt,ge)=>nt+ge,0);Ne.slice(1).forEach((nt,ge)=>{let se=Ne[ge],ut=Math.max(1,Math.round(Xe*D[ge+1]/Mt));for(let Oe=0;Oe<ut;Oe++)for(let Ce of[1,-1])je.push(We(se[0]),we(se[1])+Ce*.0011,ue(We(se[0])+.5,se[1]/1080),0),ke.push(We(nt[0]),we(nt[1])+Ce*.0011,ue(We(nt[0])+.5,nt[1]/1080),ct),ft.push((Oe+p())/ut,Ce*at*Mt/D[ge+1]/1.6)})}b.setAttribute("position",new _t(new Float32Array(je.length/4*3),3)),b.setAttribute("a",new _t(je,4)),b.setAttribute("b",new _t(ke,4)),b.setAttribute("d",new _t(ft,2)),f.material.uniforms.px.value=1}let U=(F,B)=>{let K=t.Z.value*(1-t.tt.value*t.ds.value)/(1-t.tt.value*B);return[(F.x-t.C.value.x)*K+t.off.value.x+t.par.value.x*(B-t.ds.value),(F.y-t.C.value.y)*K+t.off.value.y+t.par.value.y*(B-t.ds.value),K]},G=F=>{let B=R[F];if(!B)return{x:0,y:0};let[K,O]=U(B,B.d),X=t.marco.value;return{x:(K+X.z)/X.x+.5,y:.5-(O+X.w)/X.y}};function H(F,B,K){t.t.value=F;let O=t.A.value<1;s.value=Math.max(0,1-n.hondo.value*1.3)*(1-n.velo.value),f.material.uniforms.px.value=K;for(let X of g){let de=1.5/X.v/10+X.espera,he=(F+X.t0)%de*X.v*10*(O?1.3:1),He=-.62+he*1;X.uu.sitio.value.set(X.dir*(He*(O?1.4:1)),X.y/(O?.62:1)*1+Math.sin(F*.5+X.t0)*.0016+Math.sin(he*3)*.006*X.dir,X.d,Math.sin(F*.35+X.t0)*.012+Math.cos(he*3)*.02),X.uu.tam.value.x=X.w*(O?1.7:1),X.uu.tam.value.y=X.uu.tam.value.x*(X.uu.tex.value?X.uu.tex.value.image.height/X.uu.tex.value.image.width:.3),X.uu.ver.value=s.value*(Math.abs(X.uu.sitio.value.x)<.6?1:0)||0}if(A.nadar(F,B,O?[.15,.345,.23]:[.27,.15,.15],O?.27:.125,s.value),C){let X=O?.62:.345,de=.0135*(O?1.5:1),he=152;L+=B;let He=L%he,j=-.5-X*.62+He*de,ue=(O?.305:.152)+Math.sin(He*.055+.6)*.016-He*22e-5,Te=.36,[ne,ie,fe]=U({x:j,y:ue},Te);C.nadar(F,B,.95+.15*Math.sin(F*.11),.1*Math.sin(F*.07)),C.malla.position.set(ne,ie,0),C.malla.scale.setScalar(X*fe),C.malla.rotation.z=.06+Math.cos(He*.055+.6)*.035,C.malla.rotation.y=-.08+.06*Math.sin(F*.09),C.dOcl.value=Te,C.u.ver.value=s.value,C.u.velo.value=.2,C.u.agua.value.setRGB(.035,.2,.36),C.malla.visible=j<.5+X*.7&&s.value>.01;let Fe=t.marco.value;E.left=-Fe.x/2-Fe.z,E.right=Fe.x/2-Fe.z,E.top=Fe.y/2-Fe.w,E.bottom=-Fe.y/2-Fe.w,E.updateProjectionMatrix()}}return{u:n,usar:$,proyecta:G,anima:H,lugar:F=>N[F],salta:F=>{L=F},listo:()=>!!C,pinta(F,B){F.render(a,r),s.value>.01&&(F.render(l,r),F.clearDepth(),F.render(T,E)),B&&F.render(o,r)}}}function Bh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in d.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(d.attributes[x]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in d.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(d.morphAttributes[x]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,u),c+=x}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let m=i[h].index;for(let x=0;x<m.count;++x)d.push(m.getX(x)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Oh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let m=[];for(let b=0;b<a[u].length;++b)m.push(a[u][b][h]);let x=Oh(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}}return l}function Oh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?ln:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Ut(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,m=u.count;h<m;h++)for(let x=0;x<t;x++){let b=u.getComponent(h,x);o.setComponent(h+d,x,b)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var J0=new Float64Array(1),vb=new Int32Array(J0.buffer);var Rr=(i,e,t)=>i+(e-i)*t,Ic=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Pr=Math.PI,zh={transparent:!0,depthWrite:!1,blending:Ni,blendEquation:Dn,blendSrc:Sn,blendDst:Sn,blendSrcAlpha:Is,blendDstAlpha:Sn},xi=-.86,vn=-2.7,Lc=.1,Oi=1.62,gi=1.43,ni={cada:5,n:3,w:1.16,h:.51},K0=0,j0=1,Q0=2,ks=(i,e,t,n,s,r,a=K0)=>{let o=new Ri(i,e,t).translate(n,s,r).toNonIndexed();if(o.deleteAttribute("uv"),i>=Oi)for(let l of["position","normal"])o.setAttribute(l,new Ut(o.attributes[l].array.slice(36),3));return o.setAttribute("em",new Ut(new Float32Array(o.attributes.position.count).fill(a),1)),o},ex=()=>{let i=vn,e=xi,t=(e+gi)/2,n=gi-e,s=Oi+.004;return[ks(.036,n,.09,0,t,i),ks(.012,n-.1,.03,0,t,i+.055),ks(s,.044,.09,0,e+.022,i),ks(s,.005,.03,0,e+.046,i+.028,j0),ks(s,.007,.02,0,e+.004,i+.058,Q0),ks(s,.024,.09,0,gi-.012,i)]},hn=i=>i.toFixed(3),Vs="uniform vec3 agua; uniform float abre, t; uniform vec2 niebla; const vec3 CAL = vec3(1., .70, .40); vec3 mar(vec3 c, vec3 W){ float f = 1. - exp(-max(0., cameraPosition.z - W.z - niebla.x) * niebla.y); vec3 a = agua * (.72 + .55 * smoothstep(-.6, 2.2, W.y)); return mix(c, a, clamp(f, 0., 1.)) * mix(.50, 1., abre); }",Dc=`uniform sampler2D foto; uniform vec4 vista; uniform float corre; vec3 ciudad(vec3 O, vec3 D, float borr){ vec3 H = O + D * ((${hn(vn-1.2)} - O.z) / D.z); vec2 u = vec2(H.x * vista.y + vista.x + corre, (H.y - ${hn(xi)}) * vista.w + vista.z); return texture2D(foto, vec2(u.x, clamp(u.y, .003, .997)), borr).rgb; }`,tx="varying vec3 vW; void main(){ vec4 W = modelMatrix * vec4(position, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }",nx=`precision highp float; varying vec3 vW; uniform vec4 detras; ${Vs} ${Dc} ${ti}
void main(){ vec3 W = vW; W.x += (ns(vec2(vW.x * 3., vW.y * 4. + t * .2)) - .5) * .003; vec3 c = ciudad(W, vec3(0., 0., -1.), 0.);
  float ca = smoothstep(.02, .30, c.r - c.b * .75), ti = ns(vec2(vW.x - corre * 7., vW.y) * 34. + t * vec2(.21, .13)) + ns(vec2(vW.x - corre * 7., vW.y) * 61. - t * vec2(.16, .24)); c *= 1. + ca * (ti - .92) * .85; // las luces titilan suave, como de lejos
  vec2 de = (vW.xy - detras.xy) * vec2(.80, 1.75); c *= 1. - detras.z * exp(-dot(de, de)); // detras del tiburon la ciudad baja un poco: el es el protagonista
  float an = (vW.x + 1.) / (4.2 - vW.y), ray = pow(ns(vec2(an * 13. + t * .05, t * .07)), 2.) * smoothstep(-.2, 2., vW.y); c += ray * vec3(.06, .18, .30) * .55; gl_FragColor = vec4((c * 1.06 + agua * .03) * mix(.50, 1., abre), 1.); }`,ix="attribute float em; attribute float ix; uniform float P, avance, total; varying vec3 vN, vW, vL; varying float vE; void main(){ vec3 p = position; p.x += mod(ix * P - avance + total * .5, total) - total * .5; vL = position; vN = normal; vE = em; vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }",sx=`precision highp float; varying vec3 vN, vW, vL; varying float vE; ${Vs} ${ti}
void main(){ vec3 N = normalize(vN); float fr = max(0., N.z), lat = abs(N.x), arr = max(0., N.y), y = vL.y, ce = exp(-max(0., ${hn(gi)} - y) * 1.25), zo = exp(-(y - ${hn(xi)}) * 7.); // metal grafito: arriba lo ba\xF1a la luz del techo, a los lados le pega la ciudad
  vec3 azul = vec3(.13, .30, .50) * (.30 * fr + 1.25 * lat + .6 * arr) * (.7 + .5 * smoothstep(-.8, 1.2, y)), cal = CAL * abre * ((ce * 1.5 + zo * .55 + .07) * (fr + .7 * lat) + arr * .55); vec3 col = vec3(.21, .215, .235) * (.9 + .16 * ns(vL.xy * vec2(140., 3.))) * (azul + cal);
  if(vE > .5 && vE < 1.5) col = vec3(.40, .42, .46) * (azul + cal * .8); vec3 c = mar(col, vW); if(vE > 1.5) c = mix(vec3(.08, .13, .19), vec3(1., .78, .52), abre); gl_FragColor = vec4(c, 1.); }`,rx=`precision highp float; varying vec3 vW; uniform float avance, P, sombra; uniform vec2 sitio; ${Vs} ${Dc} ${ti}
float fil(float d, float a, float w){ return smoothstep(a + w, a - w * .2, abs(d)) * min(1., a / w * 1.6 + .25); }
void main(){ vec2 p = vec2(vW.x + avance, vW.z - (${hn(vn)})); vec3 V = normalize(vW - cameraPosition); float L = P * .5; vec2 g = vec2((fract(p.x / L + .5) - .5) * L, (fract((p.y - .42) / L + .5) - .5) * L), id = floor(vec2(p.x / L, (p.y - .42) / L));
  vec2 fw = max(fwidth(p), vec2(.0005)), q = mat2(.83, .56, -.56, .83) * p * vec2(1., 1.25) + id * 5.3; float nu = ns(q * 2.1) * .6 + ns(q * 5.3) * .3, ve = nu, fi = smoothstep(.05, .015, fw.y); // vetas largas en diagonal, finas y pocas
  float hi = pow(1. - abs(ns(vec2(q.x * .55, q.y * 2.3) + nu * .75) - .5) * 2., 30.) * .75 * fi * ns(q * 1.3 + 4.) + pow(1. - abs(ns(vec2(q.x * 1.1, q.y * 4.6) + 7. + nu * .9) - .5) * 2., 34.) * .28 * fi; float tono = .82 + .30 * h1(id + 4.); vec3 b = vec3(.052, .070, .100) * tono * (.75 + .6 * ve) + vec3(.150, .165, .185) * hi;
  float an = abs(g.x) + abs(g.y), ro = smoothstep(.080 + max(fw.x, fw.y), .078, an), li = max(max(fil(g.x, .0050, fw.x), fil(g.y, .0050, fw.y)), fil(an - .098, .0045, max(fw.x, fw.y))) * (1. - ro), bo = max(fil(p.y - .235, .010, fw.y), fil(p.y - .285, .004, fw.y)); float cl = max(max(ro * .82, li * .75), bo); vec3 pie = vec3(.31, .37, .46) * (.80 + .35 * ns(p * 21.)); b = mix(b, pie, cl);
  float cx = (fract(p.x / P + .5) - .5) * P, zo = exp(-max(0., p.y - .07) * 5.), foco = exp(-(cx * cx * 4. + (p.y - .95) * (p.y - .95) * 2.2)); vec3 col = b * (vec3(.42, .72, .98) * .85 + CAL * abre * (zo * 3.6 + foco * 2.2 + 1.5));
  // reflejo: la ciudad entera, borrosa y alargada, como en un piso recien pulido; los marcos la cortan
  float k = (${hn(vn)} - vW.z) / V.z, on = ns(vec2(p.x * 7., p.y * 3.)) - .5; vec3 H = vW + vec3(V.x, -V.y, V.z) * k; float hy = H.y - ${hn(xi)}, hx = H.x + avance + on * .012, dx = (fract(hx / P + .5) - .5) * P, mar1 = smoothstep(.055 + .03 * p.y, .02, abs(dx)); vec3 re = vec3(0.);
  for(int i = 0; i < 5; i++){ float q = float(i) - 2.; re += ciudad(vec3(H.x + on * .02, ${hn(xi)} + .10 + max(0., hy * 1.9 + q * (.05 + .10 * p.y)), ${hn(vn)}), vec3(V.x, 0., V.z), 2.2); } re *= .2; re = pow(re, vec3(1.25)) * vec3(1.5, 1.35, 1.35) * (1. - .75 * mar1);
  re += CAL * abre * exp(-pow((hy - .01) * 16., 2.)) * .5; float fre = .26 + .74 * pow(1. - max(0., -V.y), 4.); col += re * fre * 1.05 * (1. - .30 * cl);
  float so = exp(-dot((vW.xz - sitio) * vec2(1.7, 3.4), (vW.xz - sitio) * vec2(1.7, 3.4))) * sombra; col *= 1. - .5 * so; gl_FragColor = vec4(mar(col, vW), 1.); }`,ax=`precision highp float; varying vec3 vW; uniform float avance, P; ${Vs} ${ti}
void main(){ vec2 p = vec2(vW.x + avance, vW.z - (${hn(vn)})); float R = .20, a = smoothstep(R, R - .012, p.y), li = abs(fract(p.x / .108) - .5) * 2.; vec2 g = vec2((fract(p.x / P) - .5) * P, p.y - .46); float d = length(g), w = fwidth(d) + .002, fl = fwidth(p.x / .108) * 2.;
  float ve = ns(vec2(p.x * 60., p.y * 3.) + floor(p.x / .108) * 7.); vec3 no = vec3(.215, .140, .095) * (.75 + .5 * ve) * mix(1., .35, smoothstep(.90 - fl, .97, li)); vec3 col = no * (vec3(.10, .20, .34) + CAL * abre * (1.0 + 3.4 * exp(-max(0., p.y - R) * 5.) + 2.6 * exp(-d * 8.)));
  float ra = p.y / R; col = mix(col, mix(vec3(.10, .15, .21), mix(vec3(.74, .47, .28), vec3(1., .90, .74), ra * ra), abre), a); col *= 1. - .55 * smoothstep(.014, 0., abs(p.y - R - .008)); vec3 c = mix(mar(col, vW), col, .92 * a * abre); gl_FragColor = vec4(mix(c, mix(vec3(.12, .16, .2), vec3(1., .88, .68), abre), smoothstep(.026 + w, .026 - w, d)), 1.); }`,ox=`precision highp float; varying vec3 vW; uniform float avance, P, viY, viA; uniform sampler2D vinilo; ${Vs} ${Dc} ${ti}
void main(){ float X = vW.x + avance, k = floor(X / P), lx = X - (k + .5) * P, bo = P * .5 - .02 - abs(lx); vec3 V = vW - cameraPosition; float al = ${hn(gi)} - vW.y;
  vec3 c = CAL * abre * (exp(-al * 2.6) * .24 + exp(-al * 12.) * .24 + exp(-(vW.y - ${hn(xi)}) * 8.) * .07) + vec3(.30, .60, .95) * exp(-bo * 26.) * .05; // la luz del techo que se queda en el agua y el canto del vidrio. Sin rayitas: se veian pegadas
  vec2 rf = vec2(mod(X + V.x * .35, P) - P * .5, vW.y - .98); c += CAL * abre * (exp(-dot(rf * vec2(1., 2.2), rf * vec2(1., 2.2)) * 900.) * .30 + exp(-dot(rf, rf) * 60.) * .035); // reflejo de los focos del salon en el cristal
  float a = 0.; vec2 u = vec2(lx / ${hn(ni.w)}, (vW.y - viY) / ${hn(ni.h)}) + .5; float cu = mod(floor(k / ${ni.cada}.), ${ni.n}.); vec3 m = texture2D(vinilo, vec2(u.x, (clamp(u.y, 0., 1.) + ${ni.n-1}. - cu) / ${ni.n}.)).rgb;
  if(mod(k, ${ni.cada}.) == 2. && u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.){ // pelicula esmerilada: deja pasar la luz de la ciudad, pero borrosa
    vec3 f = mix(ciudad(vW, V, 5.2), vec3(.66, .84, .98), .40) + (ns(vW.xy * 160.) - .5) * .018; f = mix(f, vec3(.97, .985, 1.), m.g); f = mix(f, cu > 1.5 ? vec3(.07, .96, .90) : vec3(.70, .97, .16), m.b); a = max(m.r, max(m.g, m.b)) * viA; c = c * (1. - a * .7) + f * a * mix(.50, 1., abre); }
  gl_FragColor = vec4(c, a); }`,lx="attribute float ix; uniform float P, avance, total, paso, vel; varying vec2 v; varying float vx; void main(){ v = uv; vec3 p = position; float x = mod(ix * P * paso - avance * vel + total * .5, total * paso) - total * .5; vx = x; p.x += x; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",cx=`precision highp float; varying vec2 v; varying float vx; uniform float t, abre; ${ti} void main(){ float a = pow(max(0., sin(v.x * 3.1416)), 2.) * pow(v.y, 1.4) * (.35 + .9 * ns(vec2(v.x * 7. + vx * 3., t * .13)) * ns(vec2(v.x * 15. - t * .1, vx))); gl_FragColor = vec4(vec3(.50, .78, .98) * a * .06 * (.25 + .75 * abre), 1.); }`,ux="attribute float s; uniform float px, avance, t, foco; varying float a; void main(){ vec3 p = position; p.x = mod(p.x - avance * 1. + 5., 10.) - 5.; p.y += .05 * sin(t * .5 + s * 40.); p.y = mod(p.y - t * .012 * s + .7, 2.6) - .7; vec4 m = viewMatrix * vec4(p, 1.); float d = -m.z, b = abs(d - foco); gl_PointSize = px * (.010 + .006 * s + b * .0085) / d; a = (.30 + .5 * s) / (1. + b * b * 5.) * smoothstep(.3, .9, d) * smoothstep(5., 3.6, abs(p.x)); gl_Position = projectionMatrix * m; }",hx="precision highp float; varying float a; uniform float abre; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.50, .78, .95) * smoothstep(1., .25, r) * a * mix(.35, 1., abre), 1.); }",dx=`attribute vec4 f; uniform float t, avance, aba, esc; uniform vec3 cen; varying vec3 vN, vW; varying float vs, vb;
vec3 cam(float s){ return vec3(.52 * sin(s * .30) + .10 * sin(s * .67 + 1.), .13 * sin(s * .43 + .6) + .04 * sin(s * 1.0), .50 * cos(s * .30) - .10); }
void main(){ float s = t * .8 - f.w * 1.25; vec3 c = cam(s), d = normalize(cam(s + .06) - c + vec3(.05, 0., 0.)); d.y *= .7; d = normalize(d); vec3 l = normalize(cross(vec3(0., 1., 0.), d)), u = cross(d, l); float ap = aba * (1. + .30 * sin(t * .37)); vec3 o = f.xyz * vec3(.33, .23, .30) * ap + .012 * vec3(sin(t * 1.3 + f.w * 50.), sin(t * 1.1 + f.w * 70.), cos(t * 1.2 + f.w * 60.));
  vec3 p = position; float w = sin(p.x * 3.2 - t * (11. + f.w * 4.) + f.w * 90.) * .16 * (.55 - p.x); p.z += w; float e = esc * (.75 + .5 * fract(f.w * 17.)); vec3 W = cen + c + l * o.x + u * o.y + d * o.z + (d * p.x + u * p.y + l * p.z) * e; vec3 n = normal; vN = normalize(d * n.x + u * n.y + l * n.z); vW = W; vs = p.x; vb = p.y; gl_Position = projectionMatrix * viewMatrix * vec4(W, 1.); }`,fx=`precision highp float; varying vec3 vN, vW; varying float vs, vb; ${Vs} void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); if(dot(N, V) < 0.) N = -N; float lo = smoothstep(.12, -.10, vb); vec3 b = mix(vec3(.050, .150, .235), vec3(.50, .74, .88), lo * .85); float br = pow(max(0., dot(reflect(-V, N), normalize(vec3(.1, 1., .35)))), 9.); vec3 c = b * (.45 + .75 * max(0., N.y) + .25 * abs(N.z)) + vec3(.60, .85, 1.) * br * .70 + CAL * abre * (br * .45 + pow(max(0., N.y), 2.) * .16); c = mix(c, vec3(.02), smoothstep(.03, .02, length(vec2(vs - .36, vb - .02)))); gl_FragColor = vec4(mar(c, vW), 1.); }`;function px(){let i=[],n=[],s=[];for(let o=0;o<=9;o++){let l=o/9,c=.5-l*.82,u=Math.pow(Math.sin(Pr*Math.min(1,.06+l*.9)),.8)*.135;for(let d=0;d<8;d++){let h=d/8*2*Pr;n.push(c,Math.sin(h)*u,Math.cos(h)*u*.46)}}for(let o=0;o<9;o++)for(let l=0;l<8;l++){let c=o*8+l,u=o*8+(l+1)%8;s.push(c,c+8,u,u,c+8,u+8)}let r=n.length/3;n.push(-.29,0,0,-.5,.15,0,-.42,0,0,-.5,-.15,0,.1,.125,0,-.12,.1,0,-.1,.185,0),s.push(r,r+1,r+2,r,r+2,r+3,r+4,r+6,r+5);let a=new Bt;return a.setAttribute("position",new _t(n,3)),a.setIndex(s),a.computeVertexNormals(),a}function kh(i,e){let t=new Yn,n=new sn(33,1,.05,60),s=20,r=(ne,ie,fe)=>({value:new z(ne,ie,fe)}),a={t:{value:0},abre:{value:1},avance:{value:0},corre:{value:0},agua:{value:new rt(.04,.205,.375)},niebla:{value:new $e(2.1,.11)},foto:{value:null},vista:{value:new gt(.68,.135,.165,.24)},P:{value:Oi},total:{value:s*Oi}},o=ne=>(ne.frustumCulled=!1,ne),l=ne=>new Zn(Float32Array.from({length:ne},(ie,fe)=>fe),1),c=(ne,ie)=>{let fe=new Qi;fe.index=ne.index;for(let Fe in ne.attributes)fe.setAttribute(Fe,ne.attributes[Fe]);return fe.setAttribute("ix",l(ie)),fe.instanceCount=ie,fe},u=(ne,ie,fe,Fe,Be,tt=0)=>{let ve=o(new It(ne,Be));return ve.position.set(ie,fe,Fe),ve.renderOrder=tt,t.add(ve),ve},d=(ne,ie={},fe={})=>$t({uniforms:{...a,...ie},vertexShader:tx,fragmentShader:ne,...fe}),h={value:new gt(0,0,0,0)};u(new Xt(34,9),0,2.6,vn-1.2,d(nx,{detras:h},{depthWrite:!1}),.3);let m=u(new Xt(34,9).rotateX(-Pr/2),0,xi,vn+4.5,d(rx,{sombra:{value:1},sitio:{value:new $e}}),.1);u(new Xt(34,9).rotateX(Pr/2),0,gi,vn+4.5,d(ax),.2),u(c(Bh(ex()),s),0,0,0,$t({uniforms:a,vertexShader:ix,fragmentShader:sx}));let x={vinilo:{value:null},viY:{value:.9},viA:{value:1}};u(new Xt(34,gi-xi),0,(gi+xi)/2,vn+.012,d(ox,x,{bruma:.74,animal:!1,transparent:!0,premultipliedAlpha:!0,depthWrite:!1})),u(c(new Xt(.62,4.6).applyMatrix4(new bt().makeShear(0,0,.28,0,0,0)).translate(.2,1.35,-.9),9),0,0,0,$t({...zh,uniforms:{...a,total:{value:9*Oi},paso:{value:1.31},vel:{value:.82}},vertexShader:lx,fragmentShader:cx,side:Ft}),1);let b=e?150:320,f=new Bt,g=new Float32Array(b*3),A=new Float32Array(b);for(let ne=0;ne<b;ne++)g.set([Math.random()*10-5,Math.random()*2.6-.7,Math.random()*3.6-1.9],ne*3),A[ne]=Math.random();f.setAttribute("position",new Ut(g,3)),f.setAttribute("s",new Ut(A,1));let C=o(new Ki(f,$t({...zh,uniforms:{...a,px:{value:800},foco:{value:2.4}},vertexShader:ux,fragmentShader:hx})));C.renderOrder=6,t.add(C);let T=e?90:170,E=c(px(),T),S=new Float32Array(T*4);for(let ne=0;ne<T;ne++){let ie,fe,Fe;do ie=Math.random()*2-1,fe=Math.random()*2-1,Fe=Math.random()*2-1;while(ie*ie+fe*fe+Fe*Fe>1);S.set([ie,fe,Fe,Math.random()],ne*4)}E.setAttribute("f",new Zn(S,4));let p=o(new It(E,$t({bruma:.3,uniforms:{...a,aba:{value:1},esc:{value:.085},cen:{value:new z}},vertexShader:dx,fragmentShader:fx,side:Ft})));p.visible=!1,t.add(p);let M=.84,N={cria:.96,explorador:1,cazador:1.04,depredador:1.02,gran_blanco:1.05,ballena:1.1,alfa:1.13},R={},L=null,$=1,U=1,G=null,H=null,F=null,B=1,K=0,O={x:-2.4,vel:1,ars:0},X=new z,de=new z,he=new z,He="",j=-1.5,ue=ne=>-.012+.036*Math.sin(ne*.19)+.018*Math.sin(ne*.41+2);async function Te(ne){if(R[ne])return R[ne];let[ie,fe]=await Promise.all([i(`tib-${ne}.webp`),i(`vol-${ne}.png`)]),Fe=Vo(ne,ie,fe.image,Go[ne],e?.62:1);return Fe.malla.visible=!1,Fe.malla.renderOrder=3,Fe.u.agua.value.copy(a.agua.value),Fe.u.niebla.value.set(2.2,.16),Fe.u.salon.value.set(1,0,Oi),t.add(Fe.malla),R[ne]=Fe}return{c:a,est:O,cam:n,get tib(){return L},get listo(){return!!G},async prepara(ne){if(!a.foto.value){let[ie,fe]=await Promise.all([i("salon.webp"),i("vinilos.webp")]);ie.colorSpace=fe.colorSpace=qt,fe.anisotropy=8,ie.wrapS=Ms,a.foto.value=ie,x.vinilo.value=fe}ne.animal&&await Te(ne.animal)},async entrar(ne,ie,fe=!1,Fe=!1){await this.prepara(ne);for(let Be in R)R[Be].malla.visible=!1;L=ne.animal?R[ne.animal]:null,L&&(L.malla.visible=!0,L.u.escan.value=ne.id==="lab"?1:0,L.tam=(N[ne.animal]||1)*M,L.id=ne.animal),p.visible=ne.id==="gratis",O.x=fe||Fe?ue(a.t.value):-2.7,O.ars=fe?1:0,F=null,a.avance.value=(ni.cada*K+++2.5)*Oi-2.1,B=ie?1:0,a.abre.value=B,L&&(L.u.luzT.value=ie?1:0)},abrir(ne){B=ne?1:0},abierto:()=>a.abre.value,tam(ne,ie,fe){$=ne,U=ie,n.aspect=ne/ie,C.material.uniforms.px.value=ie*fe,F=null},cuadro(ne,ie,fe,Fe,Be,tt,ve){if(Fe&&Fe.w&&(G=Fe),!G)return!1;let me=!1,We=(ge,se,ut,Oe=.0015)=>Math.abs(se-ge)<Oe?se:(me=!0,Ic(ge,se,ie,ut));H||(H={...G});for(let ge of["x","y","w","h"])H[ge]=Math.abs(H[ge]-G[ge])>400?G[ge]:We(H[ge],G[ge],5,.4);O.ars=We(O.ars,Be,2.2);let we=O.ars,je=L?L.tam:.95*M,ke=Math.tan(n.fov*Pr/360),ft=1.34*je/(2*ke*n.aspect*H.w/$),Ne=.95*je/(2*ke*H.h/U),Xe=Math.min(5.2,Math.max(1.55,ft,Ne))*Rr(1,.92,we);if(!F){let ge=H.y+6+ni.h*U/(4*ke*(Xe-vn));x.viY.value=Math.min(gi-.12-ni.h/2,Math.max(.1,Lc+((H.y+H.h/2-ge)/U*2*ke+(.035-Lc)/Xe)*(Xe-vn)))}F=We(F||Xe,Xe,4),O.z=F;let ct=((H.x+H.w/2)/$*2-1)*(1-we),at=(1-(H.y+H.h/2)/U*2)*(1-we*.5);n.position.set(tt.x*.16,Lc-tt.y*.07+we*.06,F),n.lookAt(tt.x*.04,.035+we*.05,0),n.updateProjectionMatrix(),n.projectionMatrix.elements[8]=-ct,n.projectionMatrix.elements[9]=-at,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n.updateMatrixWorld(),x.viA.value=Math.max(0,1-we*1.6),a.vista.value.x=Rr(n.aspect<1?.575:.68,.5,we),a.niebla.value.x=F-.35,C.material.uniforms.foco.value=F,a.t.value=ne,a.abre.value=We(a.abre.value,B,1.1);let D=L?Rc[L.id]:{f:.5},Mt=L?.8+.3*Math.sin(ne*.23)*Math.sin(ne*.37+1)+.12*Math.sin(ne*.9):.7,nt=D.f*.62*je*(.45+.55*Mt)*(1-.55*we);if(O.vel=Ic(O.vel,nt,fe,1.4),a.avance.value+=O.vel*fe,a.corre.value=.06*Math.sin(a.avance.value*.045),L){let ge=L.malla,se=.85,ut=F-j;O.x=Ic(O.x,ue(ne),fe,O.x<-.4?1.5:.8),Mt+=Math.max(0,-.25-O.x)*.35,de.set(O.x*je,.015+.03*Math.sin(ne*.31)+.012*Math.sin(ne*.77),0);let Oe=je*se*U/(2*ke*ut),Ce=ve.der-($>U?84:30)-Oe*.54;he.set(Ce/$*2-1,1-ve.y/U*2,.5).unproject(n).sub(n.position),X.copy(n.position).addScaledVector(he,(j-n.position.z)/he.z);let w=[Ce|0,ve.y|0].join();w!==He&&(He=w,me=!0),ge.position.lerpVectors(de,X,we),ge.rotation.set(ge.rotation.x+.03*Math.sin(ne*.27),Rr(-.1+.07*Math.sin(ne*.21)+tt.x*.05,-.16,we),Rr(.022*Math.cos(ne*.31),.05,we)),ge.scale.setScalar(je*Rr(1,se,we)),L.u.velo.value=Math.max(Math.min(.9,Math.max(0,-.5-O.x)*.5),.46*we),L.nadar(ne,fe,Math.max(.25,Math.min(1.35,Mt)),.12*Math.sin(ne*.21+.8)),L.u.luzT.value=a.abre.value,L.u.niebla.value.x=F-.15,L.u.salon.value.set(a.abre.value,a.avance.value,Oi),m.material.uniforms.sitio.value.set(ge.position.x+.05,ge.position.z),m.material.uniforms.sombra.value=.85*a.abre.value}else m.material.uniforms.sombra.value=0;{let ge=L?L.malla.position:{x:-.04,y:.02,z:0},se=(F-vn+1.2)/(F-ge.z),ut=n.position;h.value.set(ut.x+(ge.x-ut.x)*se,ut.y+(ge.y-ut.y)*se,.42*(1-we),0)}if(p.visible){let ge=p.material.uniforms;ge.cen.value.set(-.04,.02+we*.25,-.1-we*1.4),ge.aba.value=1.15,ge.esc.value=.076}return me},pinta(ne){ne.render(t,n)}}}var Bn="#36A9E8",On="#8CCCF4",ii="#ffffff",Dt="#2fd6a0",_n="#ff6f82",vi="#F0B23D",Ho="rgba(140,204,244,.16)",Gh="rgba(190,214,236,.72)",si=i=>i-Math.floor(i),Yt=i=>si(Math.sin(i*127.1+11.7)*43758.5453),Bi=i=>i*i*(3-2*i),Ir=Math.PI*2,Vt=i=>{let e=Math.floor(i),t=Bi(si(i));return Yt(e)*(1-t)+Yt(e+1)*t},tn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),_i=(i,e,t)=>i+(e-i)*t,Wo=(i,e=0)=>.5+.34*(Vt(i*.11+e)-.5)*2+.2*(Vt(i*.33+e*3+50)-.5)+.1*(Vt(i*.9+e+90)-.5);function mx(i,e,t,n,s=0){let r=Math.max(1,e/320),a={g:i,w:e,h:t,t:n,L:r,v:s,lin(o,l,c=1.6,u){i.beginPath(),o.forEach((d,h)=>h?i.lineTo(d[0]*e,d[1]*t):i.moveTo(d[0]*e,d[1]*t)),i.strokeStyle=l,i.lineWidth=c*r,i.lineJoin=i.lineCap="round",i.setLineDash(u?u.map(d=>d*r):[]),i.stroke(),i.setLineDash([])},caja(o,l,c,u,d,h=2,m){i.beginPath(),i.roundRect(o*e,l*t,Math.max(0,c*e),Math.max(0,u*t),h*r),d&&(i.fillStyle=d,i.fill()),m&&(i.strokeStyle=m,i.lineWidth=r,i.stroke())},pun(o,l,c,u,d){i.beginPath(),i.arc(o*e,l*t,Math.max(0,c*r),0,Ir),u&&(i.fillStyle=u,i.fill()),d&&(i.strokeStyle=d,i.lineWidth=1.2*r,i.stroke())},txt(o,l,c,u=Gh,d=10,h="left",m=600){i.font=`${m} ${d*r}px Inter,system-ui,sans-serif`,i.textAlign=h,i.textBaseline="middle",i.fillStyle=u,i.fillText(o,l*e,c*t)},area(o,l,c,u=1){let d=i.createLinearGradient(0,Math.min(...o.map(h=>h[1]))*t,0,u*t);d.addColorStop(0,l),d.addColorStop(1,c),i.beginPath(),i.moveTo(o[0][0]*e,u*t),o.forEach(h=>i.lineTo(h[0]*e,h[1]*t)),i.lineTo(o.at(-1)[0]*e,u*t),i.fillStyle=d,i.fill()},rejilla(o=6,l=4){i.strokeStyle="rgba(140,204,244,.09)",i.lineWidth=r,i.beginPath();for(let c=1;c<o;c++)i.moveTo(c/o*e,0),i.lineTo(c/o*e,t);for(let c=1;c<l;c++)i.moveTo(0,c/l*t),i.lineTo(e,c/l*t);i.stroke()},brillo(o,l,c){i.save(),i.shadowColor=o,i.shadowBlur=l*r,c(),i.restore()},velas({n:o=26,x0:l=.03,x1:c=.9,y0:u=.14,y1:d=.84,s:h=0,v:m=.55,al:x=1}={}){let b=n*m,f=Math.floor(b),g=si(b),A=(c-l)/o,C=E=>_i(d,u,tn(E)),T=[];i.save(),i.globalAlpha=x;for(let E=-1;E<o;E++){let S=f+E,p=Wo(S,h),M=Wo(S+1,h),N=E===o-1,R=l+(E+1-g)*A;N&&(M=_i(p,M,g)+.012*Math.sin(n*5)*(1-g));let L=N?g:1,$=Math.max(p,M)+Yt(S+7)*.05*L,U=Math.min(p,M)-Yt(S+3)*.05*L,G=M>=p?Dt:_n;if(R<l-A*.4){T.push([R,C(M)]);continue}i.fillStyle=G,i.globalAlpha=x*.8,i.fillRect((R+A*.5)*e-.5*r,C($)*t,r,(C(U)-C($))*t),i.globalAlpha=x;let H=C(Math.max(p,M))*t,F=C(Math.min(p,M))*t;i.fillRect((R+A*.18)*e,H,A*.64*e,Math.max(1.5*r,F-H)),T.push([R+A*.5,C(M)])}return i.restore(),T},precio(o,l=Bn){a.lin([[0,o],[.9,o]],l,1,[3,4]),a.caja(.905,o-.045,.085,.09,l,2.5),a.lin([[.925,o],[.97,o]],"#04101f",2.2)}};return a}var Vh=(i,e=5)=>i.map((t,n)=>{let s=i.slice(Math.max(0,n-e+1),n+1);return[t[0],s.reduce((r,a)=>r+a[1],0)/s.length]}),gx=(i,e,t,n,s,r=5)=>{let a=r/320,o=a*i.w/i.h;i.lin([[e-a*.7,t+o*.5*n],[e,t-o*.5*n],[e+a*.7,t+o*.5*n]],s,2)},xx=["BTC","ETH","SOL","XRP","BNB","DOGE","ADA","LINK","AVAX","SUI","TON","LTC"],Xo={"grafico pro"(i){i.rejilla();let e=i.velas({n:30});i.lin(Vh(e,7),vi,1.5),i.lin(Vh(e,3),Bn,1.5);let t=.18+.55*Vt(i.t*.22),n=si(i.t*.55),s=Math.floor(i.t*.55),r=tn((t-e[1][0])/.029+1,0,29.9),a=Math.floor(r),o=[t,_i(e[a][1],e[a+1][1],Bi(r-a))];i.lin([[o[0],.03],[o[0],.97]],"rgba(214,226,240,.42)",1,[3,3]),i.lin([[0,o[1]],[.9,o[1]]],"rgba(214,226,240,.42)",1,[3,3]);for(let l=0;l<31;l++){let c=Yt(l+s)*.09*(l===30?n:l?1:1-n);i.caja(.03+(l-n)*.029,1-c,.018,c,"rgba(140,204,244,.20)",.5)}i.precio(e.at(-1)[1])},"lectura del mercado"(i){let e=Math.PI*(1.5+.36*Math.sin(i.t*.5)+.05*Math.sin(i.t*1.7)),t=i.g,n=.5*i.w,s=.74*i.h,r=.52*i.h;for(let a=0;a<24;a++){let o=a/23,l=Math.PI*(1+o);t.beginPath(),t.arc(n,s,r,l-.045,l+.045),t.strokeStyle=o<.4?_n:o>.6?Dt:On,t.globalAlpha=_i(.32,1,Bi(tn((.24-Math.abs(l-e))/.14))),t.lineWidth=.11*i.h,t.lineCap="butt",t.stroke()}t.globalAlpha=1,t.beginPath(),t.moveTo(n,s),t.lineTo(n+Math.cos(e)*r*.78,s+Math.sin(e)*r*.78),t.strokeStyle=ii,t.lineWidth=3*i.L,t.lineCap="round",t.stroke(),i.pun(.5,.74,5,ii),i.txt("BAJA",.13,.86,_n,11,"center"),i.txt("SUBE",.87,.86,Dt,11,"center")},"olfato del cazador"(i){i.caja(0,.04,1,.2,"rgba(255,111,130,.13)",0),i.caja(0,.76,1,.2,"rgba(47,214,160,.13)",0),i.lin([[0,.24],[1,.24]],_n,1,[4,4]),i.lin([[0,.76],[1,.76]],Dt,1,[4,4]),i.txt("70",.965,.19,_n,9,"right"),i.txt("30",.965,.81,Dt,9,"right");for(let e=0;e<24;e++){let t=.05+.87*((e*.618+.1)%1),n=.5+.85*(Vt(e*7.3+i.t*.1)-.5),s=tn(1-n,.08,.92),r=s<.24?_n:s>.76?Dt:On,a=e<12;i.g.globalAlpha=a?1:.55,i.pun(t,s,a?4.2:2.6,r),a&&i.txt(xx[e],t,s-.075,ii,8.5,"center")}i.g.globalAlpha=1},"panel de la guarida"(i){[[.03,.06,.45,.5],[.51,.06,.22,.5],[.76,.06,.21,.5],[.03,.62,.28,.32],[.34,.62,.28,.32],[.65,.62,.32,.32]].forEach((t,n)=>{i.caja(...t,"rgba(54,169,232,.10)",4,"rgba(140,204,244,.35)")}),i.g.save(),i.g.beginPath(),i.g.rect(.03*i.w,.06*i.h,.45*i.w,.5*i.h),i.g.clip(),i.velas({n:16,x0:.045,x1:.46,y0:.14,y1:.5,s:3}),i.g.restore();for(let t=0;t<5;t++)i.caja(.53,.14+t*.08,.18*(.3+.7*Vt(t*9+i.t*.4)),.035,t%2?Bn:On,1.5);i.g.beginPath(),i.g.arc(.865*i.w,.31*i.h,.15*i.h,-1.57,-1.57+Ir*(.55+.2*Math.sin(i.t*.5))),i.g.strokeStyle=Dt,i.g.lineWidth=5*i.L,i.g.stroke(),[[.045,5],[.355,21]].forEach(([t,n],s)=>{let r=Array.from({length:18},(a,o)=>[t+o*.0147,.88-.2*Vt(o*.4+n+i.t*.5)]);i.area(r,s?"rgba(47,214,160,.4)":"rgba(54,169,232,.45)","rgba(0,0,0,0)",.94),i.lin(r,s?Dt:On,1.5)});for(let t=0;t<9;t++){let n=Vt(t*3.1+i.t*.5);i.caja(.67+t*.032,.9-n*.22,.018,n*.22,t%3?Bn:Dt,1)}},"bitacora del cazador"(i){let e=i.t*1.8%34,t=1-Bi(tn((e-30)/4));for(let l=0;l<28;l++){let c=l%7,u=l/7|0,d=Yt(l+5),h=l<4?1:Bi(tn((4+e-l)/1.5))*t,m=d>.42?Dt:d>.16?_n:Ho;i.g.globalAlpha=_i(.1,.35+.6*Yt(l*3),h),i.caja(.04+c*.068,.1+u*.21,.056,.17,m,2.5)}i.g.globalAlpha=1;let n=0,s=Array.from({length:28},(l,c)=>(n+=Yt(c+5)>.42?Yt(c)*.8:-Yt(c)*.7,[.56+c*.0148,.84-n*.085])),r=tn(3+e,0,27),a=Math.floor(r),o=s.slice(0,a+1);a<27&&o.push([_i(s[a][0],s[a+1][0],r-a),_i(s[a][1],s[a+1][1],r-a)]),i.g.globalAlpha=Math.min(t,tn(e/2)),i.area(o,"rgba(47,214,160,.42)","rgba(47,214,160,0)",.92),i.lin(o,Dt,2),i.brillo(Dt,8,()=>i.pun(...o.at(-1),3.4,ii)),i.g.globalAlpha=1,i.lin([[.55,.92],[.97,.92]],Ho,1)},"brujula del oceano"(i){["5m","15m","1H","4H","1D","1S"].forEach((e,t)=>{let n=.12+t*.152,s=tn((Vt(t*5.3+i.t*.16)-.5)*2.4,-1,1),r=s>0?Dt:_n;i.txt(e,.06,n,Gh,10.5),i.caja(.17,n-.03,.66,.06,Ho,3);let a=Math.abs(s)*.33;i.caja(s>0?.5:.5-a,n-.03,a,.06,r,3),i.lin([[.5,n-.055],[.5,n+.055]],"rgba(255,255,255,.55)",1.2),i.g.globalAlpha=tn(Math.abs(s)*6),gx(i,.92,n,s>0?1:-1,r,7),i.g.globalAlpha=1})},"barreras de coral"(i){i.rejilla();for(let[r,a]of[[.2,_n],[.8,Dt]])i.caja(0,r-.055,.9,.11,a===_n?"rgba(255,111,130,.20)":"rgba(47,214,160,.20)",0),i.lin([[0,r],[.9,r]],a,1.6);let e=r=>.5-.245*Math.sin(r)-.035*Math.sin(r*3.1),t=Array.from({length:70},(r,a)=>[a/69*.84,e(a*.155+i.t*.8)]);i.lin(t,ii,2);let n=t.at(-1);i.brillo(On,10,()=>i.pun(...n,4,ii));let s=Bi(tn((Math.abs(n[1]-.5)-.22)/.03));if(s){let r=si(i.t*1.2);i.g.globalAlpha=(1-r)*tn(r*6)*s*(.4+.5*i.v),i.pun(...n,5+r*(11+9*i.v),null,n[1]<.5?_n:Dt),i.g.globalAlpha=1}i.precio(n[1])},vmc(i){i.lin([[0,.5],[1,.5]],Ho,1);let e=(s,r)=>.5-.3*Math.sin(s*.13+i.t*.7+r)*(.6+.4*Vt(s*.06+i.t*.1)),t=Array.from({length:70},(s,r)=>[r/69,e(r,0)]),n=Array.from({length:70},(s,r)=>[r/69,e(r,-.55)]);i.area(t,"rgba(54,169,232,.45)","rgba(54,169,232,.03)",.5),i.lin(n,"rgba(140,204,244,.6)",1.6),i.lin(t,Bn,2.2);for(let s=1;s<70;s++){let r=t[s-1][1]-n[s-1][1],a=t[s][1]-n[s][1];if(r*a>=0)continue;let o=r/(r-a),l=[_i(t[s-1][0],t[s][0],o),_i(t[s-1][1],t[s][1],o)],c=l[1]>.5?Dt:_n;i.brillo(c,10,()=>i.pun(...l,4.4,c))}},"ojo del depredador"(i){let e=i.g,t=.5*i.w,n=.5*i.h,s=.3+.05*Math.sin(i.t*.6),r=Math.pow(Math.max(0,Math.sin(i.t*.55)),20+40*i.v),a=i.h*s*(1-r*.92),o=Math.sin(i.t*.37)*.06*i.w;e.save(),e.beginPath(),e.moveTo(.1*i.w,n),e.quadraticCurveTo(t,n-a*2,.9*i.w,n),e.quadraticCurveTo(t,n+a*2,.1*i.w,n),e.closePath(),e.strokeStyle=On,e.lineWidth=2*i.L,e.stroke(),e.clip();let l=.29*i.h,c=e.createRadialGradient(t+o,n,0,t+o,n,l);c.addColorStop(0,"#04101f"),c.addColorStop(.32,"#04101f"),c.addColorStop(.36,vi),c.addColorStop(.62,Bn),c.addColorStop(1,"rgba(7,21,43,.6)"),e.fillStyle=c,e.beginPath(),e.arc(t+o,n,l,0,Ir),e.fill();for(let d=0;d<40;d++){let h=d/40*Ir;e.beginPath(),e.moveTo(t+o+Math.cos(h)*l*.38,n+Math.sin(h)*l*.38),e.lineTo(t+o+Math.cos(h)*l*(.75+.2*Yt(d)),n+Math.sin(h)*l*(.75+.2*Yt(d))),e.strokeStyle="rgba(255,255,255,.18)",e.lineWidth=i.L,e.stroke()}e.fillStyle="#02060f",e.beginPath(),e.ellipse(t+o,n,l*.1,l*.34,0,0,Ir),e.fill(),e.restore();let u=si(i.t*.16);e.globalAlpha=Math.sin(u*Math.PI),i.lin([[.04,u],[.96,u]],"rgba(54,169,232,.6)",1.2),e.globalAlpha=1},matrix(i){for(let n=0;n<22;n++){let s=.5+Yt(n)*.9,r=si(i.t*s*.2+Yt(n+40))*20-1.5;for(let a=0;a<11;a++){let o=r-a,l=.03+n*.0427,c=.05+a*.083,u=o<0?Bi(tn(1+o/1.5)):1-tn(o/6.5),d=o<0?u:1-Bi(tn(o/1.6));i.g.globalAlpha=.13,i.caja(l,c,.026,.052,On,1),u&&(i.g.globalAlpha=u,i.caja(l,c,.026,.052,Yt(n*9+a)>.5?Bn:Dt,1),i.g.globalAlpha=d*(.55+.35*i.v),i.caja(l,c,.026,.052,ii,1))}}i.g.globalAlpha=1},"zonas de carnada"(i){i.rejilla();for(let t=0;t<6;t++){let n=t%2,s=n?.1+(t>>1)*.12:.9-(t>>1)*.12,r=.1+Yt(t)*.34,a=.35+.4*Vt(t*4+i.t*.4);i.g.globalAlpha=a,i.caja(r,s-.04,.9-r,.08,n?_n:Dt,3)}i.g.globalAlpha=1;let e=i.velas({n:24,y0:.36,y1:.66,s:14});i.precio(e.at(-1)[1])},"marea de liquidaciones"(i){vx(i,30,!0)},"corrientes cruzadas"(i){for(let e=0;e<9;e++){let t=Array.from({length:44},(n,s)=>[s/43,.1+e*.1+.09*Math.sin(s*.16+e*.5+i.t*.5)+.03*Math.sin(s*.37-i.t*.7)]);if(i.lin(t,e%3?"rgba(54,169,232,.55)":"rgba(47,214,160,.6)",1.6),e%3===1){let n=t[Math.floor(10+24*Yt(e))],s=i.g,r=(5+Math.sin(i.t*2+e))*i.L;s.save(),s.translate(n[0]*i.w,n[1]*i.h),s.rotate(Math.PI/4),s.fillStyle=vi,s.shadowColor=vi,s.shadowBlur=10*i.L,s.fillRect(-r/2,-r/2,r,r),s.restore()}}},"ecosonda de liquidez"(i){let t=Math.floor(i.t*14),n=si(i.t*14);for(let s=0;s<=90;s++){let r=t+s,a=(s-n)/90,o=.62+.16*(Vt(r*.05)-.5)*2+.04*Vt(r*.3);i.g.globalAlpha=.85,i.caja(a,o,.012,1-o,"rgba(54,169,232,.55)",0),i.caja(a,o,.012,.018,On,0);for(let l=0;l<3;l++){let c=Vt(r*.13+l*40);c>.6&&(i.g.globalAlpha=(c-.6)*2.4,i.caja(a,.12+l*.15+.05*Vt(r*.1+l),.012,.06,l===1?vi:Dt,0))}}i.g.globalAlpha=1,i.lin([[.99,0],[.99,1]],ii,1.5)},"laboratorio submarino"(i){for(let e=0;e<4;e++){let t=.04+e%2*.3,n=.06+(e>>1)*.46;i.g.save(),i.g.beginPath(),i.g.roundRect(t*i.w,n*i.h,.27*i.w,.42*i.h,4*i.L),i.g.clip();for(let s=0;s<7;s++)i.g.globalAlpha=.15+.6*Vt(s*3+e*20+i.t*.4),i.caja(t,n+s*.06,.27,.05,[Bn,Dt,vi,On][e],0);i.g.restore(),i.caja(t,n,.27,.42,null,4,"rgba(140,204,244,.35)")}i.g.globalAlpha=1;for(let e=0;e<4;e++){let t=.3+.6*Vt(e*13+i.t*.2);i.caja(.69+e*.07,.94-t*.84,.045,t*.84,[Bn,Dt,vi,On][e],3)}}};function vx(i,e,t){let r=i.t*1.3,a=Math.floor(r),o=t?.74:.9;for(let c=0;c<17;c++)for(let u=-1;u<40;u++){let d=Math.pow(Vt((a+u)*.06+c*7.7+e),3)*(Math.abs(c-8)>2?1:.25);if(d<.05)continue;i.g.globalAlpha=tn(d*1.5),i.g.fillStyle=d>.52?vi:d>.28?Dt:Bn;let h=Math.round(Math.max(0,u-si(r)+1)/40*o*i.w),m=Math.round(Math.min(40,u-si(r)+2)/40*o*i.w);i.g.fillRect(h,Math.round(c/17*i.h),m-h,Math.round(i.h/17)-1)}if(i.g.globalAlpha=1,t)for(let c=0;c<17;c++){let u=.03+.2*Vt(c*2.3+e+i.t*.2);i.caja(.76,c/17+.008,u,.04,Math.abs(c-8)>5?vi:Bn,1)}let l=Array.from({length:50},(c,u)=>[u/49*o,.5-.28*(Wo(u*.5+r*.5,e+5)-.5)]);i.lin(l,ii,2),i.pun(...l.at(-1),3.6,ii)}Xo["comparacion de mapas"]=Xo["laboratorio submarino"];var _x=i=>{i.rejilla();let e=Array.from({length:60},(t,n)=>[n/59,.55-.5*(Wo(n*.4+i.t,4)-.5)]);i.area(e,"rgba(54,169,232,.42)","rgba(54,169,232,0)",1),i.lin(e,On,2)},yx=i=>i.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9 ]/g,"").trim();function Hh(i,e,t,n=0){let s=Ih(i),r=i.width,a=i.height;s.setTransform(1,0,0,1,0,0),s.globalAlpha=1,s.clearRect(0,0,r,a),(Xo[yx(e)]||_x)(mx(s,r,a,t,n))}var Eb=Object.keys(Xo);var bx="/assets/img/guarida3d/",Mx="?v=6",qh=matchMedia("(prefers-reduced-motion:reduce)"),Sx=matchMedia("(hover:hover)"),An=qh.matches;qh.addEventListener("change",i=>{An=i.matches});var wx={mapa:'<path d="M3 17c4 0 4-10 9-10s5 6 9 6"/><circle cx="3" cy="17" r="1.5"/><circle cx="21" cy="13" r="1.5"/>',sala:'<path d="M2 13c4-5 9-6 14-3l5-4-1 6 1 5-5-3c-5 3-10 2-14-1z"/><path d="M10 8l2-4 2 5"/>',herr:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 2 2 4-4"/>',registro:'<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>',atras:'<path d="M15 5l-7 7 7 7"/>',sig:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',candado:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',abierto:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/>',prueba:'<path d="M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 3h8M7.5 15h9"/>',subir:'<path d="M4 17l6-6 4 4 6-8M15 7h5v5"/>',ojo:'<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.500"/>'},Nt=i=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${wx[i]}</svg>`,zn=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),zi=i=>"$"+Math.round(i).toString().replace(/\B(?=(\d{3})+$)/g,"."),Nc={lee(i){try{return JSON.parse(localStorage.getItem(i))||{}}catch{return{}}},pon(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},qo=wt.filter(i=>i.i!=null),Ht=i=>wt.findIndex(e=>e.id===i),Wh="/assets/img/rangos/";async function Ax(i,e){let t=i.attachShadow({mode:"open"});Ec(),t.innerHTML=`<style>${Cc(Sc)}</style><main id="escena" data-vista="mapa" class="carga"><canvas id="lz" aria-hidden="true"></canvas><div id="agua" class="ab"></div><div id="velo"></div><div id="ui"></div><div id="cargando" role="status"><b>Bajando a La Guarida</b><i></i></div></main>`;let n=y=>t.querySelector(y),s=y=>[...t.querySelectorAll(y)],r=n("#escena"),a=n("#ui");r.classList.toggle("claro",zo());let o=wc(),l={rankIdx:-1,volumen:0,cima:!1,cargado:!1},c=null,u=Nc.lee("skc-guarida3d-visitas"),d="mapa",h="cria",m=!1,x=!1,b=!1,f={x:0,y:0,w:1,h:1},g=0,A=0,C=y=>o.filter(k=>k.s===y),T=()=>c||l,E=window.SKCAcceso,S=y=>y.id==="gratis"||y.id==="lab"||y.i!=null&&T().rankIdx>=y.i,p=y=>{let k=!c&&!S(y)&&E.gratis();return k&&k.n>=y.i?k:null},M=y=>S(y)||!!p(y),N=()=>[...qo].reverse().find(S)||null,R=()=>qo.find(y=>!S(y))||null,L=y=>y.real!=="lista"?y.real:M(wt[Ht(y.s)])?u[y.id]?"visitada":"disponible":"bloqueado",$={disponible:["Disponible","abierto"],visitada:["Disponible","ok"],bloqueado:["Bloqueada","candado"],pruebas:["En pruebas","prueba"],fallida:["No funcion\xF3","x"]},U=Ht("lab")>=0,G=U?`<button type="button" class="bt" data-lab>Ver el Laboratorio${Nt("sig")}</button>`:"",H=y=>`<span class="es ${y}">${Nt($[y][1])}${$[y][0]}</span>`,F=y=>y.i===0?"tu primera operaci\xF3n del mes":`${zi(cn[y.i])} operados en el mes`,B=y=>{let k=p(y);return k&&C(y.id).length?`Abierto para todos hasta el ${E.ultimo(k)}, 12 de la noche (hora de Colombia). Despu\xE9s se abre con ${F(y)}.`:""},K=y=>(y.i&&T().volumen>0&&T().volumen<cn[y.i]?`Te faltan ${zi(cn[y.i]-T().volumen)} operados este mes.`:`Se abre con ${F(y)}.`)+(y.i<=E.MES?` Tambi\xE9n se abre para todos los primeros ${E.DIAS} d\xEDas de cada mes.`:""),O=y=>y.id==="lab"?["lab","En pruebas"]:S(y)?N()===y?["on yo","Est\xE1s aqu\xED"]:["on","Abierto"]:p(y)?["on",C(y.id).length?"Abierto hoy":"Muy pronto"]:R()===y?["prox","Pr\xF3ximo destino"]:["","Cerrado"],X=y=>y.map(k=>k.nombre).join(", ").replace(/, ([^,]*)$/," y $1"),de=y=>y===1?"1 herramienta":y+" herramientas",he=[["mapa","Mapa"],["sala","Tibur\xF3n"],["herr","Herramientas"],["registro","Registro"]],He=()=>he.map(([y,k])=>`<button type="button" data-ir="${y}">${Nt(y)}<span>${k}</span></button>`).join("");a.innerHTML=`<header id="cab"><button type="button" class="bt sal solo-m" data-fuera aria-label="Salir de La Guarida">${Nt("atras")}</button><div class="tit"><h1>La Guarida</h1><p>Cada tibur\xF3n abre nuevas herramientas.</p></div><button type="button" class="bt vol" data-ir="mapa">${Nt("atras")}Mapa</button>
<nav id="nav" class="cristal" aria-label="Vistas">${He()}</nav><div class="sw cristal" role="group" aria-label="Versi\xF3n de La Guarida"><button type="button" data-simple>Simple</button><button type="button" aria-pressed="true">3D</button></div></header>
<div id="mapa">${wt.map(y=>`<button type="button" class="est" data-est="${y.id}"><i class="nu"></i><span class="ro"><b>${y.corto}</b><span></span></span></button>`).join("")}</div>
<div id="dock"><section class="cristal" id="dSel"></section><section class="cristal" id="dPro"></section></div>
<section id="sala"><div class="txt"></div><div class="foso"></div></section><section id="ars"></section>
<div id="prof" class="cristal"></div><nav id="tab" class="cristal" aria-label="Vistas">${He()}</nav><button type="button" id="previa" class="cristal" data-salir></button>
<div id="sombra"></div><aside id="ficha" class="panel" role="dialog" aria-modal="true" aria-label="Detalle de la herramienta"></aside><aside id="reg" class="panel cristal" role="dialog" aria-modal="true" aria-label="Registro"></aside><aside id="con" class="panel cristal" role="dialog" aria-modal="true" aria-label="Tu progreso"></aside>
<div id="anu" aria-live="polite"></div><div id="avi" class="cristal" role="status"></div>`;let j=wt.map(y=>n(`[data-est=${y.id}]`));function ue(){wt.forEach((st,St)=>{let[xt,dt]=O(st),At=Fo[x?"alto":"ancho"][st.id].lado;j[St].className=`est ${At} ${xt}`,j[St].setAttribute("aria-pressed",st.id===h),j[St].querySelector(".ro span").textContent=dt}),Te();let y=wt[Ht(h)],k=C(h),Z=N(),oe=R();n("#dSel").innerHTML=`<div class="fil"><h2>${y.nombre}</h2><button type="button" class="bt bajo" data-con>Progreso</button><button type="button" class="bt p" data-entrar>Entrar${Nt("sig")}</button></div><p>${M(y)?B(y)||y.ambiente:K(y)}</p><p class="op">${k.length?zn(h==="lab"?de(k.length)+" en pruebas.":X(k)+"."):""}</p>`;let Me=oe&&Z?cn[Z.i]:0,ze=oe?cn[oe.i]:0,le=oe?ze>Me?(T().volumen-Me)/(ze-Me)*100:0:100,Qe=oe?ze?`<span class="num" id="nVol">${zi(T().volumen)}</span> de ${zi(ze)} para ${oe.corto}`:"Haz tu primera operaci\xF3n":T().cima?"Tienes toda la ciudad abierta":`<span class="num">${zi(T().volumen)}</span> operados este mes`;n("#dPro").innerHTML=`<div class="fil"><div class="rgo">${Z?`<img src="${Wh}${Z.animal}.webp" alt="">`:""}<div><small>${c?"Viendo como":"Tu rango"}</small><b>${!l.cargado&&!c?"Cargando\u2026":Z?Z.nombre:"Sin tibur\xF3n todav\xEDa"}</b></div></div>${c&&oe?`<button type="button" class="bt" data-subir>${Nt("subir")}<span class="solo-e">Ver c\xF3mo se abre ${oe.corto}</span><span class="solo-m">Abrir ${oe.corto}</span></button>`:`<button type="button" class="bt" data-con>Ver progreso${Nt("sig")}</button>`}</div>
  <div class="bar"><i style="width:${Math.max(1.5,Math.min(100,le))}%"></i></div><div class="fil fr"><span>${Qe}</span>${c&&oe?`<button type="button" class="tx" data-con>Progreso${Nt("sig")}</button>`:""}</div>`,ge("#dPro"),n("#prof").innerHTML=`<button type="button" class="bt" data-paso="-1" aria-label="Sector anterior" ${Ht(h)?"":"disabled"}>${Nt("atras")}</button><ol>${wt.map(st=>`<li class="${O(st)[0]}" aria-current="${st.id===h}"><button type="button" data-sec="${st.id}" title="${st.corto}" aria-label="${st.corto}"></button></li>`).join("")}</ol><button type="button" class="bt" data-paso="1" aria-label="Sector siguiente" ${Ht(h)<wt.length-1?"":"disabled"}>${Nt("sig")}</button>`;let Ge=n("#previa");Ge.classList.toggle("ab",!!c),r.classList.toggle("probando",!!c),Ge.innerHTML=c?`${Nt("ojo")}<span><span class="solo-e">Vista de prueba: </span><b>${Z?Z.corto:"sin tibur\xF3n"}</b></span>${Nt("x")}`:"",ne(),Be()}let Te=()=>s("[data-ir]").forEach(y=>y.setAttribute("aria-current",y.dataset.ir===(n("#reg").classList.contains("ab")?"registro":d)));function ne(){let y=wt[Ht(h)],k=C(h),Z=M(y),oe=R();n("#sala .txt").innerHTML=`<span class="es ${y.id==="lab"?"pruebas":Z?"disponible":"bloqueado"}">${Nt(y.id==="lab"?"prueba":Z?"abierto":"candado")}${y.id==="lab"?"Zona de pruebas":Z?"Abierto":"Cerrado"}</span><h2>${y.nombre}</h2><p class="lema">${y.lema}</p><p class="amb">${y.ambiente}</p>
  <dl class="dat"><dt>${y.i==null?"Acceso":"Se abre con"}</dt><dd>${y.req}</dd>${y.rango&&y.id!=="lab"?`<dt>Volumen del mes</dt><dd>${y.rango}</dd>`:""}<dt>Herramientas</dt><dd>${k.length||"Muy pronto"}</dd>${B(y)?`<dt>Hoy</dt><dd>Gratis hasta el ${E.ultimo(p(y))}</dd>`:""}${!S(y)&&y.i?`<dt>Te falta</dt><dd>${zi(cn[y.i]-T().volumen)}</dd>`:""}</dl>
  <div class="acc">${k.length?`<button type="button" class="bt p" data-ir="herr"><span class="solo-e">Ver sus herramientas</span><span class="solo-m">${c&&y===oe?"Herramientas":"Ver sus herramientas"}</span>${Nt("sig")}</button>`:G}${c&&y===oe?`<button type="button" class="bt" data-subir>${Nt("subir")}Ver c\xF3mo se abre</button>`:""}</div>`}let ie=[],fe="",Fe=(y,k)=>k!=="bloqueado"?`<button type="button" class="bt ${k==="pruebas"||k==="fallida"?"":"p"}" data-abrir="${y.id}">Abrir${Nt("sig")}</button>`:"";function Be(){let y=wt[Ht(h)],k=C(h),Z=k.length,oe=h+k.map(le=>L(le)).join()+T().volumen+x;if(oe===fe)return;fe=oe;let Me=Z>5?5:Z,ze=n("#ars");ze.className=Z>5?"muchas"+(Z>10?" mas":""):"n"+Z,ze.innerHTML=`<header><h2>${y.id==="gratis"?"Herramientas gratis":y.id==="lab"?"En pruebas":y.nombre}</h2><p>${y.id==="lab"?"Aqu\xED se prueba todo antes de darlo por terminado, y queda lo que no funcion\xF3.":M(y)?Z?B(y)?B(y):y.id==="gratis"?"Para todos, sin operar nada.":"Lo que abre este tibur\xF3n.":"":K(y)}</p></header>${Z?"":`<div class="nada"><p>Muy pronto. Este tibur\xF3n todav\xEDa no tiene herramientas${U?": lo nuevo se prueba primero en el Laboratorio":""}.</p>${G}</div>`}<ul style="--n:${Me}">${k.map((le,Qe)=>{let Ge=L(le),st=Qe%Me-(Me-1)/2;return`<li class="pan ${Ge}" data-h="${le.id}" style="--g:${(-st*(Me>3?7:9)).toFixed(1)}deg;--z:${(st*st*(Me>3?9:14)).toFixed(0)}px;--d:${Qe*90}ms"><div class="vid"><canvas data-pan="${zn(le.nombre)}" data-e="${Ge}"></canvas>${Ge==="bloqueado"?`<span class="ca">${Nt("candado")}</span>`:""}${H(Ge)}</div><div class="inf"><h3>${le.num&&le.num!=="\u2605"&&y.id!=="lab"?`<small>${le.num}</small>`:""}${zn(le.nombre)}</h3><p>${zn(le.desc)}</p><div class="pie">${Fe(le,Ge)}<button type="button" class="tx" data-ver="${le.id}">${Ge==="bloqueado"?"Qu\xE9 falta":"Detalles"}</button></div></div></li>`}).join("")}</ul>`,ie=s("#ars canvas"),tt&&(tt.disconnect(),ie.forEach(le=>tt.observe(le)))}let tt="IntersectionObserver"in window?new IntersectionObserver(y=>y.forEach(k=>{k.target._v=k.isIntersecting}),{root:null}):null,ve=(y,k,Z=0)=>{let oe=y.clientWidth,Me=Math.min(devicePixelRatio||1,2);if(!oe)return;let ze=Math.max(Me,300/oe),le=Math.round(oe*ze),Qe=Math.round(y.clientHeight*ze);(y.width!==le||y.height!==Qe)&&(y.width=le,y.height=Qe),Hh(y,y.dataset.pan,y.dataset.e==="bloqueado"?7.3:k,Z)},me=.3,We=.85,we={},je=y=>Sx.matches&&y.matches(":hover")||!!y.querySelector(":focus-visible");function ke(y,k,Z){let oe=we[y.dataset.pan]||(we[y.dataset.pan]={t:20+Math.random()*9,v:0});if(!An)oe.v+=(Z-oe.v)*(1-Math.exp(-k*3)),oe.t+=k*(me+(We-me)*oe.v);else if(y._p)return;ve(y,oe.t,An?0:oe.v),y._p=1}let ft=null,Ne=0,Xe=()=>{s(".panel,#sombra").forEach(y=>y.classList.remove("ab")),s(".zoom").forEach(y=>y.classList.remove("zoom")),Te(),ft&&ft.isConnected&&ft.focus({preventScroll:!0}),ft=null},ct=y=>{ft||(ft=t.activeElement),s(".panel").forEach(Z=>Z.classList.toggle("ab",Z.id===y)),n("#sombra").classList.add("ab");let k=n("#"+y);k.scrollTop=0,k.querySelector(".x").focus({preventScroll:!0})},at=`<button type="button" class="bt x" data-cerrar aria-label="Cerrar">${Nt("x")}</button>`;function D(y){let k=o.find(Ge=>Ge.id===y);if(!k)return;let Z=wt[Ht(k.s)],oe=L(k),Me=n("#ficha"),ze={bloqueado:`<b>${K(Z)}</b> Al llegar a ${Z.corto}, esta pantalla se enciende sola.`,pruebas:"<b>Se est\xE1 probando.</b> Puede cambiar o no llegar a quedarse.",fallida:"<b>Se prob\xF3 y no funcion\xF3.</b> Queda aqu\xED como historial, con sus resultados.",disponible:"Todav\xEDa no la has abierto.",visitada:u[y]?`La abriste por \xFAltima vez el ${u[y]} en este aparato.`:""}[oe];p(Z)&&(ze=`<b>Gratis hasta el ${E.ultimo(p(Z))}.</b> Despu\xE9s se abre con ${F(Z)}.`),Me.innerHTML=`${at}<div class="vid"><canvas data-pan="${zn(k.nombre)}" data-e="${oe}"></canvas>${oe==="bloqueado"?`<span class="ca">${Nt("candado")}</span>`:""}</div><div class="cue">${H(oe)}<h2>${zn(k.nombre)}</h2>${k.desc?`<p>${zn(k.desc)}</p>`:""}<p class="avi">${ze}</p><dl class="dat"><dt>Tibur\xF3n</dt><dd>${Z.id==="gratis"?"Ninguno, es gratis":Z.id==="lab"?"Laboratorio":Z.corto}</dd>${Z.i==null?"":`<dt>Se abre con</dt><dd>${Z.req}</dd>`}</dl><div class="acc">${Fe(k,oe)}${c&&oe==="bloqueado"&&Z===R()?`<button type="button" class="bt" data-subir>${Nt("subir")}Ver c\xF3mo se abre</button>`:""}</div><small class="mu">Dibujo de muestra: no son datos del mercado.</small></div>`;let le=n(`.pan[data-h="${Mt(y)}"]`),Qe=le&&le.offsetParent&&d==="herr"?le.getBoundingClientRect():null;if(Me.style.transition="none",Me.classList.remove("ab"),Me.style.setProperty("--ox","0px"),Me.style.setProperty("--oy","40px"),Me.style.setProperty("--os",".94"),Qe){let Ge=Me.getBoundingClientRect(),st=Me.offsetWidth,St=Me.offsetHeight,xt=f.x+f.w/2,dt=f.y+f.h/2;Me.style.setProperty("--ox",(Qe.x+Qe.width/2-xt).toFixed(0)+"px"),Me.style.setProperty("--oy",(Qe.y+Qe.height/2-dt).toFixed(0)+"px"),Me.style.setProperty("--os",Math.max(.2,Math.min(Qe.width/st,Qe.height/St*1.2)).toFixed(3)),le.classList.add("zoom")}Me.offsetWidth,Me.style.transition="",Ne=performance.now(),ct("ficha")}let Mt=y=>window.CSS&&Xh.escape?Xh.escape(y):y.replace(/"/g,"");function nt(){let y=ze=>{let le=L(ze),Qe=wt[Ht(ze.s)];return`<button type="button" data-ver="${ze.id}"><span class="ptl"><canvas data-pan="${zn(ze.nombre)}" data-e="${le}"></canvas></span><span><b>${zn(ze.nombre)}</b><small>${Qe.corto}</small></span><span class="der">${H(le)}${u[ze.id]?`<small>${u[ze.id]}</small>`:""}</span></button>`},k=o.filter(ze=>ze.s!=="lab"),Z=ze=>k.filter(le=>ze.includes(L(le))),oe=[["Abiertas para ti",Z(["disponible","visitada"])],["Por desbloquear",Z(["bloqueado"])]],Me=Z(["disponible","visitada"]).length;n("#reg").innerHTML=`${at}<h2>Registro</h2><p>Tienes ${Me} de ${k.length} herramientas abiertas. La fecha es la \xFAltima vez que la abriste en este aparato.</p><div class="bar"><i style="width:${Me/k.length*100}%"></i></div>${oe.filter(([,ze])=>ze.length).map(([ze,le])=>`<h3>${ze}</h3><div class="lis">${le.map(y).join("")}</div>`).join("")}`,ct("reg"),Te(),requestAnimationFrame(()=>s("#reg canvas").forEach(ze=>ve(ze,23.4)))}function ge(y){window.skcPideNado&&window.skcPideNado(n(y))}function se(){let y=R(),k=N(),Z=y?C(y.id):[];n("#con").innerHTML=`${at}<h2>Tu progreso</h2><p>El rango se gana operando en Bitunix, no se compra. Tu primer mes sube en vivo; despu\xE9s, lo que operes en un mes define tu rango del siguiente.</p>
  <div class="avi">${y?`Pr\xF3ximo destino: <b>${y.nombre}</b>. ${K(y)}${Z.length?` Ah\xED te espera: ${zn(X(Z))}.`:""}`:T().cima&&!c?"<b>Tienes todo abierto.</b> Tu cuenta entra a toda La Guarida.":"<b>Llegaste a lo m\xE1s profundo de la ciudad.</b>"}</div>
  <div class="esc">${qo.map(oe=>`<div class="${S(oe)?"on":""}"><img src="${Wh}${oe.animal}.webp" alt="" loading="lazy"><b>${oe.corto}${k===oe?' <span class="yo">Est\xE1s aqu\xED</span>':""}</b><span>${oe.i?zi(cn[oe.i]):"1\xAA operaci\xF3n"}</span></div>`).join("")}</div>
  <button type="button" class="bt" data-rango>Ver Tu Rango completo${Nt("sig")}</button>
  ${l.cima?`<div class="avi pv"><b>Ver como otro tibur\xF3n</b><p>Solo t\xFA y los probadores ven esto. Sirve para mirar c\xF3mo se ve lo que est\xE1 cerrado y c\xF3mo se abre. No cambia nada de tu cuenta.</p><div class="ops">${[["-1","Sin tibur\xF3n"],...qo.map(oe=>[oe.i,oe.corto])].map(([oe,Me])=>`<button type="button" class="opc ${c&&c.rankIdx===+oe?"on":""}" data-como="${oe}">${Me}</button>`).join("")}</div>${c?'<button type="button" class="bt" data-salir>Volver a mi vista</button>':""}</div>`:""}`,ge("#con"),ct("con")}let ut,Oe=y=>{let k=n("#avi");k.textContent=y,k.classList.add("ab"),clearTimeout(ut),ut=setTimeout(()=>k.classList.remove("ab"),3600)},Ce={x:0,y:0,z:1,tt:.1,h:0,oy:0},w=null,v=-1,V=1,re=null,Q=null,pe=null,_e=!1,J=y=>new Promise(k=>setTimeout(k,An?Math.min(y,60):y));function te(y){let k=re.u.A.value,Z=f.h/f.w;if(y==="mapa"){let le=n("#dock").offsetHeight+(x?78:24);if(x){let St=Math.max(.8,Math.min(1.05,(f.h-le-n("#cab").offsetHeight-44)/.655*k/f.w));return{x:0,y:0,z:St,tt:.1,h:0,oy:(le/f.h-.5)*Z+.43/k*St}}let Qe=le+40,Ge=f.h-104,st=Math.max(.77,Math.min(1.03,(Ge-Qe)/(.595/k*f.w)));return{x:0,y:0,z:st,tt:.1,h:0,oy:(Qe+Ge)/2/f.w-.5*Z+.0375/k*st}}let oe=Fo[x?"alto":"ancho"][h],Me=oe.z,ze=Math.max(0,.5-.5/(Me*.86)-.015);return{x:Math.max(-ze,Math.min(ze,oe.cx-.5)),y:(.5-oe.cy)/k,z:Me,tt:.62,h:.4,oy:0}}let ye=(y,k)=>new Promise(Z=>{w&&w.r(),w={a:{...Ce},b:te(y),t:0,d:An?.01:k/1e3,r:Z}}),Pe=y=>n("#agua").classList.toggle("ab",y),P=y=>{d=y,r.dataset.vista=y},ee=(y,k)=>{if(!(y==="mapa"&&d!=="mapa"&&!m&&e.atras()))return ae(y,k)};async function ae(y,k=h){if(y==="registro")return nt();if(m||!b)return;let Z=k!==h,oe=d;if(y===oe&&!Z){Xe();return}m=!0,Xe(),oe==="mapa"&&e.entro();try{let Me=wt[Ht(k)];if(y==="mapa")Pe(!0),await J(420),h=k,P(y),r.classList.remove("dentro"),ue(),_e=!1,Zt=!0,Object.assign(Ce,te("sala")),Pe(!1),await ye("mapa",1700);else if(oe!=="mapa"&&!Z)P(y),Te(),y==="herr"&&xe(),await J(450);else{r.classList.remove("dentro");let ze=Q.prepara(Me).catch(()=>{});h=k;let le;oe==="mapa"&&(ue(),r.dataset.vista=y,le=ye("sala",1700),await J(1150)),Pe(!0),await J(430),await ze,P(y),ue(),await Q.entrar(Me,M(Me),y==="herr",An),_e=Zt=!0,le&&await le,Pe(!1),r.classList.add("dentro"),y==="herr"&&xe(),await J(400)}}finally{m=!1}}let xe=()=>{let y=n("#ars");y.scrollTop=0,y.classList.remove("va"),y.offsetWidth,y.classList.add("va")};async function Ae(){let y=R();if(!y||m||!c)return;Xe(),d!=="mapa"?await ae("mapa",y.id):(h=y.id,ue(),await J(300)),m=!0,e.entro();let k=c.volumen,Z=cn[y.i],oe=performance.now(),Me=An?1:1500,ze=N()?cn[N().i]:0;await new Promise(Ge=>{let st=St=>{let xt=Math.min(1,(St-oe)/Me);c.volumen=k+(Z-k)*xt;let dt=n("#nVol"),At=n("#dPro .bar i");dt&&(dt.textContent=zi(c.volumen)),At&&(At.style.width=Math.min(100,(c.volumen-ze)/Math.max(1,Z-ze)*100)+"%"),xt<1?requestAnimationFrame(st):Ge()};requestAnimationFrame(st)}),c.rankIdx=y.i,ue(),await J(1500);let le=ye("sala",1700);await J(1100),Pe(!0),await J(430),P("sala"),ue(),await Q.entrar(y,!1,!1,An),_e=Zt=!0,Pe(!1),await le,await J(1500),Q.abrir(!0),r.classList.add("dentro");let Qe=C(y.id);n("#anu").innerHTML=`<h2>${y.corto} abierto</h2><p>${Qe.length?zn(X(Qe))+(Qe.length>1?" ya son tuyas.":" ya es tuya."):"Todav\xEDa no tiene herramientas."}</p>`,n("#anu").classList.add("ab"),await J(2600),n("#anu").classList.remove("ab"),m=!1}function Re(){_e&&Q.abrir(M(wt[Ht(h)])),fe="",ue()}function qe(y){c=y==null?null:{rankIdx:y,volumen:y<0?0:y===0?3200:cn[y]+((cn[y+1]||cn[y]*1.2)-cn[y])*.4,cima:!1},Xe(),Re(),Oe(c?"Vista de prueba. Tu cuenta no cambia.":"Volviste a tu vista.")}async function ce(y){let k=o.find(Z=>Z.id===y);if(!(!k||!k.abre)){u[y]=new Date().toLocaleDateString("es",{day:"numeric",month:"short",year:"numeric"}),Nc.pon("skc-guarida3d-visitas",u);try{sessionStorage.setItem("skc-g3d-volver",JSON.stringify({v:d,s:h,t:Date.now()}))}catch{}Pe(!0),setTimeout(()=>Pe(!1),2600),await J(260),k.abre.click()}}t.addEventListener("click",y=>{let k=y.target.closest("[data-simple],[data-fuera],[data-ir],[data-est],[data-entrar],[data-subir],[data-con],[data-como],[data-salir],[data-rango],[data-paso],[data-sec],[data-abrir],[data-lab],[data-ver],[data-h],[data-cerrar],#sombra");if(!k||k.disabled)return;let Z=k.dataset;if("simple"in Z)return e.simple();if("fuera"in Z)return e.salir();if(Z.ir)return ee(Z.ir);if(Z.est)return m?void 0:h===Z.est?ae("sala"):(h=Z.est,ue());if("entrar"in Z)return ae("sala");if("subir"in Z)return Ae();if("con"in Z)return se();if(Z.como!=null)return qe(+Z.como);if("salir"in Z)return qe(null);if("rango"in Z)return e.rango();if(Z.paso){let oe=wt[Ht(h)+ +Z.paso];return oe&&ae(d,oe.id)}if(Z.sec)return ae(d,Z.sec);if(Z.abrir)return ce(Z.abrir);if("lab"in Z)return ae("herr","lab");if(Z.ver)return D(Z.ver);if(Z.h)return D(Z.h);if("cerrar"in Z||k.id==="sombra")return Xe()});let it=y=>{if(!(!b||y.defaultPrevented||document.querySelector(".modal-overlay.open,.modal-overlay.show"))&&(y.key==="Escape"&&(n(".panel.ab")?Xe():d!=="mapa"&&ee(d==="herr"?"sala":"mapa")),/^Arrow(Left|Right)$/.test(y.key)&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName)&&!n(".panel.ab")&&!m)){let k=wt[Ht(h)+(y.key==="ArrowRight"?1:-1)];k&&(d==="mapa"?(h=k.id,ue()):ae(d,k.id))}};document.addEventListener("keydown",it),t.addEventListener("keydown",y=>{let k=n(".panel.ab");if(y.key!=="Tab"||!k)return;let Z=[...k.querySelectorAll("button:not([disabled])")];if(!Z.length)return;let oe=t.activeElement;y.shiftKey&&oe===Z[0]?(y.preventDefault(),Z.at(-1).focus()):!y.shiftKey&&oe===Z.at(-1)&&(y.preventDefault(),Z[0].focus())});let Le={x:0,y:0,mx:0,my:0},Ee=null,et=null;r.addEventListener("pointermove",y=>{if(y.pointerType==="touch")return;let k=oe=>Math.max(-1,Math.min(1,oe));Le.mx=k((y.clientX-f.x)/f.w*2-1),Le.my=k((y.clientY-f.y)/f.h*2-1);let Z=y.target.closest&&y.target.closest("[data-est]");Ee=Z?Z.dataset.est:null}),r.addEventListener("pointerleave",()=>{Le.mx=Le.my=0,Ee=null}),r.addEventListener("touchstart",y=>{et=d==="sala"&&y.touches.length===1&&!n(".panel.ab")?[y.touches[0].clientX,y.touches[0].clientY]:null},{passive:!0}),r.addEventListener("touchend",y=>{if(!et)return;let k=y.changedTouches[0],Z=k.clientX-et[0],oe=k.clientY-et[1];if(et=null,Math.abs(Z)>60&&Math.abs(Z)>Math.abs(oe)*1.8){let Me=wt[Ht(h)+(Z<0?1:-1)];Me&&ae("sala",Me.id)}},{passive:!0});let Rt=n("#reg"),nn=n("#ficha"),Lr=1.2,Gs=.9,yi=1,bi=1,Zt=!0,Tn=0,ki=!1,Dr=()=>d==="herr"||Rt.classList.contains("ab")||nn.classList.contains("ab");function Nr(y){let k=n("#dPro .rgo"),Z=k&&k.querySelector("canvas.skc-nada"),oe=k&&k.querySelector("canvas.foto");if(y&&Z&&!oe){let Me=document.createElement("canvas");Me.className="foto",Me.width=Z.width,Me.height=Z.height,Me.getContext("2d").drawImage(Z,0,0),Z.before(Me),Z.style.display="none"}else!y&&oe&&(oe.remove(),Z&&(Z.style.display=""))}let Vi=()=>{let y=n("#ars"),k=y.querySelector("ul");return{der:f.x+f.w,y:f.y+(x?f.h*.5:(n("#nav").offsetHeight+14+y.offsetTop+k.offsetTop)/2)}},ri=innerWidth<=900||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,Hs=y=>new Promise((k,Z)=>{let oe=new Image;oe.decoding="async",oe.onload=()=>{let Me=new Qt(oe);Me.needsUpdate=!0,k(Me)},oe.onerror=()=>Z(new Error("imagen "+y)),oe.src=bx+y+Mx}),an=Math.min(devicePixelRatio||1,ri?1.6:1.5),rs="",Gi=0,Ws=0;pe=new Do({canvas:n("#lz"),antialias:!ri||(devicePixelRatio||1)<2,powerPreference:"high-performance"}),pe.outputColorSpace=di,pe.autoClear=!1,pe.setClearColor(ko,1),new MutationObserver(()=>{Ec()&&(n("style").textContent=Cc(Sc),r.classList.toggle("claro",zo()),pe.setClearColor(ko,1),Zt=!0,s("canvas").forEach(y=>{y._p=0}),n("#reg").classList.contains("ab")&&s("#reg canvas").forEach(y=>ve(y,23.4)))}).observe(document.documentElement,{attributes:!0,attributeFilter:["style","data-tono"]}),re=Fh(Hs,ri),Q=kh(Hs,ri);let Xs=!1,qs=()=>{Xs=!0},$o=()=>{Xs=!1,pe.setPixelRatio(an),pe.setSize(g,A,!1),Q.tam(g,A,an)};async function as(){let y=++Ws,k=e.medidas();if(g=i.clientWidth,A=i.clientHeight,!g||!A)return;f={x:k.izq,y:k.arr,w:g-k.izq-k.der,h:A-k.arr},x=f.w<=720,a.style.cssText=`left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px`,r.classList.toggle("movil",x);let Z=f.w/f.h<1?"alto":"ancho";if(Z!==rs){if(await re.usar(Z,Fo[Z],wt.map(ze=>ze.id)),y!==Ws)return;rs=Z}qs(),ie.forEach(ze=>{ze._p=0});let oe=(f.x+f.w/2)/g-.5,Me=.5-(f.y+f.h/2)/A;re.u.marco.value.set(g/f.w,A/f.w,oe*g/f.w,Me*A/f.w),re.u.ancho.value=x?.013:.0075,ue(),w?w.b=te(d==="mapa"?"mapa":"sala"):Object.assign(Ce,te(d==="mapa"?"mapa":"sala"))}let _=y=>{let k=y.getBoundingClientRect();return{x:k.x,y:k.y,w:k.width,h:k.height}},I=0,Y=0,W=!1,q=0,be=0,Ue=0,Se=y=>y<.5?4*y*y*y:1-Math.pow(-2*y+2,3)/2;function Ie(y){if(!b||(Gi=requestAnimationFrame(Ie),q++,ri&&!w&&q%2))return;let k=(y-I)/1e3,Z=Math.min(.05,Math.max(.001,k));if(I=y,!g||!rs)return;Xs&&($o(),Zt=!0);let oe=Dr();yi=An?0:Math.max(0,Math.min(1,yi+(oe?-Z/Lr:Z/Gs))),bi=yi*yi*(3-2*yi);let Me=Z*bi,ze=20+(be+=Me),le=!!w,Qe=(xt,dt,At)=>Math.abs(dt-xt)<.0015?dt:(le=!0,xt+(dt-xt)*At);if(w){let xt=w;xt.t=Math.min(1,xt.t+Math.min(.12,k)/xt.d);let dt=Se(xt.t);for(let At in Ce)Ce[At]=At==="z"?Math.exp(Math.log(xt.a.z)+(Math.log(xt.b.z)-Math.log(xt.a.z))*dt):xt.a[At]+(xt.b[At]-xt.a[At])*dt;xt.t>=1&&(w=null,xt.r())}let Ge=1-Math.exp(-Z*3);Le.x=Qe(Le.x,oe||An?0:Le.mx,Ge),Le.y=Qe(Le.y,oe||An?0:Le.my,Ge);let st=re.u;if(_e)Q.cuadro(ze,Z,Me,d==="sala"||!Q.listo||Zt?_(n(".foso")):null,d==="herr"?1:0,Le,Vi())&&(le=!0),(bi||le||Zt)&&(pe.clear(),Q.pinta(pe),Zt=!1,Tn++);else{let xt=wt.slice(0,8).filter(M).length-1;v=Qe(v,xt,1-Math.exp(-Z*1.7)),V=Qe(V,Math.min(7,Ht(h)),Ge*1.4),st.abierto.value=v,st.sel.value=V,st.C.value.set(Ce.x,Ce.y),st.Z.value=Ce.z,st.tt.value=Ce.tt,st.hondo.value=Ce.h,st.off.value.set(0,Ce.oy),st.par.value.set(-Le.x*.022,Le.y*.012),st.ver.value=Math.max(0,1-Ce.h*2.6),wt.forEach((dt,At)=>{let lt=st.luz.value[At],Tt=dt.id==="lab"?.8:M(dt)?1:R()===dt?.42:.1;lt.x=Qe(lt.x,Tt,Ge*.6),lt.y=Qe(lt.y,(dt.id===h||dt.id===Ee)&&d==="mapa"?1:0,Ge*1.6)}),re.listo()!==ki&&(ki=!ki,Zt=!0),(bi||le||Zt)&&(re.anima(ze,Me,Math.min(4.2,f.w/1100*2.6+.8)*an*.52),pe.clear(),re.pinta(pe,st.ver.value>.01),Zt=!1,Tn++),wt.forEach((dt,At)=>{let lt=re.proyecta(At),Tt=j[At],Jt=Tt.offsetWidth,yt=Tt.offsetHeight,Ct=x?14:16,on=Tt.classList,kn=lt.x*g-f.x,$s=lt.y*A-f.y;on.contains("ab")?(kn-=Jt/2,$s-=Ct):on.contains("ar")?(kn-=Jt/2,$s-=yt-Ct):on.contains("iz")?(kn-=Jt-Ct,$s-=yt/2):(kn-=Ct,$s-=yt/2),d==="mapa"&&!w&&(kn=Math.max(6,Math.min(f.w-Jt-6,kn))),Tt.style.transform=`translate(${kn.toFixed(1)}px,${$s.toFixed(1)}px)`})}if(y-Ue>48){let xt=Math.min(.1,(y-Ue)/1e3);if(Ue=y,Nr(oe),nn.classList.contains("ab")){let dt=nn.querySelector("canvas");dt&&ke(dt,xt,.5)}else if(d==="herr"&&!Rt.classList.contains("ab"))for(let dt of ie)dt._v!==!1&&(dt.dataset.e!=="bloqueado"||!dt._p||dt.width<2)&&ke(dt,xt,je(dt.closest(".pan"))?1:0)}k>(ri?.043:.024)&&k<.3?Y++:Y=Math.max(0,Y-.35),Y>40&&(Y=0,an>.62?(an=Math.max(.6,an*.82),qs()):st.pasos.value>7?st.pasos.value=7:W||(W=!0,Oe("Si la sientes lenta, arriba puedes pasar a la vista simple.")))}let Ve=()=>{cancelAnimationFrame(Gi),I=performance.now(),Zt=!0,b&&!document.hidden&&(Gi=requestAnimationFrame(Ie))};document.addEventListener("visibilitychange",Ve),n("#lz").addEventListener("webglcontextlost",y=>{y.preventDefault(),b=!1,e.falla()}),new ResizeObserver(()=>{b&&as()}).observe(i);async function ot(){let y=await e.progreso().catch(()=>null);l=y?{...y,cargado:!0}:{...l,cargado:!0};let k=N();d==="mapa"&&!m&&!ot.ya&&(h=k?k.id:"gratis",ot.ya=1),_e&&Q.abrir(M(wt[Ht(h)])),fe="",ue(),d==="mapa"&&rs&&!w&&Object.assign(Ce,te("mapa"))}return{async mostrar(y){if(b=!0,o=wc(),u=Nc.lee("skc-guarida3d-visitas"),fe="",y||(P("mapa"),r.classList.remove("dentro"),_e=!1),await as(),!!b){if(ue(),Ve(),ot(),y&&y.s&&Ht(y.s)>=0){ot.ya=1,h=y.s;let k=wt[Ht(h)];await Q.prepara(k),await Q.entrar(k,M(k),y.v!=="sala",An),_e=Zt=!0,P(y.v==="sala"?"sala":"herr"),d==="herr"&&(yi=0),ue(),Object.assign(Ce,te("sala")),r.classList.add("dentro"),d==="herr"&&xe()}r.classList.remove("carga"),Pe(!1)}},async alMapa(){for(;m;)await J(80);b&&d!=="mapa"&&await ae("mapa")},volvio(){Pe(!1),Ve()},ocultar(){b=!1,cancelAnimationFrame(Gi),Xe(),Pe(!1)},refresca:as,ir:ae,estado:()=>({vista:d,sel:h,ocupado:m,vivo:b,previa:c,pr:an,enSala:_e,rank:T().rankIdx,n:o.length,ritmo:bi,reloj:be,pintadas:Tn}),_:{sala:Q,mira:Le,ciudad:re,relojes:we,nitido(y){an=y,Y=-1e9,qs()},avanza(y){for(let k=0;k<y*25;k++)be+=.04,_e?Q.cuadro(20+be,.04,.04,d==="sala"||!Q.listo?_(n(".foso")):null,d==="herr"?1:0,Le,Vi()):re.anima(20+be,.04,2)}}}}var Xh=window.CSS;window.SkcGuarida3D={montar:Ax};})();
