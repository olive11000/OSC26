var Sh=0,Ll=1,Th=2;var br=1,Ah=2,Is=3,Bi=0,cn=1,Kn=2,Qi=0,Ns=1,Pl=2,Il=3,Nl=4,wh=5;var ji=100,Eh=101,Ch=102,Rh=103,Lh=104,Ph=200,Ih=201,Nh=202,Dh=203,Dl=204,Ul=205,Uh=206,Fh=207,Oh=208,Bh=209,kh=210,zh=211,Vh=212,Gh=213,Hh=214,da=0,fa=1,pa=2,Ms=3,ma=4,ga=5,_a=6,xa=7,Wa=0,$h=1,Wh=2,Qn=0,Fl=1,Ol=2,Bl=3,kl=4,zl=5,Vl=6,Gl=7;var Hl=300,es=301,Ds=302,Xa=303,qa=304,va=1e3,Xn=1001,ba=1002,Ht=1003,Xh=1004;var yr=1005;var an=1006,Za=1007;var pi=1008;var dn=1009,$l=1010,Wl=1011,Us=1012,Ya=1013,kn=1014,zn=1015,Vn=1016,Ja=1017,Ka=1018,ts=1020,Xl=35902,ql=35899,Zl=1021,Yl=1022,Gn=1023,hi=1026,mi=1027,Jl=1028,Qa=1029,ki=1030,ja=1031;var eo=1033,Mr=33776,Sr=33777,Tr=33778,Ar=33779,to=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,wr=37490,ho=37491,uo=37808,fo=37809,po=37810,mo=37811,go=37812,_o=37813,xo=37814,vo=37815,bo=37816,yo=37817,Mo=37818,So=37819,To=37820,Ao=37821,wo=36492,Eo=36494,Co=36495,Ro=36283,Lo=36284,Er=36285,Po=36286;var js=2300,ya=2301,ca=2302,Sl=2303,Tl=2400,Al=2401,wl=2402;var qh=3200;var Io=0,Zh=1,gi="",Qt="srgb",er="srgb-linear",tr="linear",ht="srgb";var ha=7680;var Yh=519,Jh=512,Kh=513,Qh=514,Kl=515,jh=516,eu=517,Ql=518,jl=519,tu=35044;var ec="300 es",Rn=2e3,Ss=2001;function Bd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function kd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ts(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nu(){let n=Ts("canvas");return n.style.display="block",n}var jc={},As=null;function tc(...n){let e="THREE."+n.shift();As?As("log",e,...n):console.log(e,...n)}function iu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=iu(n);let e="THREE."+n.shift();if(As)As("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=iu(n);let e="THREE."+n.shift();if(As)As("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Qs(...n){let e=n.join(" ");e in jc||(jc[e]=!0,ke(...n))}function su(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ru={[da]:da,[pa]:_a,[ma]:ma,[Ms]:ga,[fa]:fa,[_a]:pa,[xa]:xa,[ga]:Ms},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,Ma=180/Math.PI;function Cr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function zd(n,e){return(n%e+e)%e}function nl(n,e,t){return(1-t)*n+t*e}function au(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function nc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(n,e){if(e.constructor===Float32Array)return n;let t=nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Gd(n,e){if(e.constructor===Float32Array)return n;let t=nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var at=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||c!==d||l!==f||u!==g){let m=c*d+l*f+u*g+h*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);p=Math.sin(p*v)/A,o=Math.sin(o*v)/A,c=c*p+d*o,l=l*p+f*o,u=u*p+g*o,h=h*p+_*o}else{c=c*p+d*o,l=l*p+f*o,u=u*p+g*o,h=h*p+_*o;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-o*f,e[t+2]=l*g+u*f+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new $,eh=new Yn,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],A=s[4],M=s[7],w=s[2],T=s[5],x=s[8];return r[0]=a*_+o*v+c*w,r[3]=a*m+o*A+c*T,r[6]=a*p+o*M+c*x,r[1]=l*_+u*v+h*w,r[4]=l*m+u*A+h*T,r[7]=l*p+u*M+h*x,r[2]=d*_+f*v+g*w,r[5]=d*m+f*A+g*T,r[8]=d*p+f*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*l-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(e,t)),this}rotate(e){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-e)),this}translate(e,t){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sl=new Ge,th=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){let n={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[er]:{primaries:e,whitePoint:i,transfer:tr,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var st=Hd();function ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var os,Sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{os===void 0&&(os=Ts("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ts("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ci(t[i]/255)*255):t[i]=ci(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$d=0,ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rl(s[a].image)):r.push(rl(s[a]))}else r=rl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Wd=0,al=new $,on=class n extends Zn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xn,s=Xn,r=an,a=pi,o=Gn,c=dn,l=n.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Cr(),this.name="",this.source=new ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case va:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case va:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Hl;on.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,M=(f+1)/2,w=(p+1)/2,T=(u+d)/4,x=(h+_)/4,b=(g+m)/4;return A>M&&A>w?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=x/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=b/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Zn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ta{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},nr=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,u,h,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,d,f,g,_,m)}set(e,t,i,s,r,a,o,c,l,u,h,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),a=1/ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xd,e,qd)}lookAt(e,t,i){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),wi.crossVectors(i,_n),wi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),wi.crossVectors(i,_n)),wi.normalize(),Hr.crossVectors(_n,wi),s[0]=wi.x,s[4]=Hr.x,s[8]=_n.x,s[1]=wi.y,s[5]=Hr.y,s[9]=_n.y,s[2]=wi.z,s[6]=Hr.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],A=i[7],M=i[11],w=i[15],T=s[0],x=s[4],b=s[8],E=s[12],L=s[1],R=s[5],D=s[9],F=s[13],P=s[2],V=s[6],q=s[10],H=s[14],se=s[3],X=s[7],ee=s[11],ie=s[15];return r[0]=a*T+o*L+c*P+l*se,r[4]=a*x+o*R+c*V+l*X,r[8]=a*b+o*D+c*q+l*ee,r[12]=a*E+o*F+c*H+l*ie,r[1]=u*T+h*L+d*P+f*se,r[5]=u*x+h*R+d*V+f*X,r[9]=u*b+h*D+d*q+f*ee,r[13]=u*E+h*F+d*H+f*ie,r[2]=g*T+_*L+m*P+p*se,r[6]=g*x+_*R+m*V+p*X,r[10]=g*b+_*D+m*q+p*ee,r[14]=g*E+_*F+m*H+p*ie,r[3]=v*T+A*L+M*P+w*se,r[7]=v*x+A*R+M*V+w*X,r[11]=v*b+A*D+M*q+w*ee,r[15]=v*E+A*F+M*H+w*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],v=c*f-l*d,A=o*f-l*h,M=o*d-c*h,w=a*f-l*u,T=a*d-c*u,x=a*h-o*u;return t*(_*v-m*A+p*M)-i*(g*v-m*w+p*T)+s*(g*A-_*w+p*x)-r*(g*M-_*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=t*o-i*a,A=t*c-s*a,M=t*l-r*a,w=i*c-s*o,T=i*l-r*o,x=s*l-r*c,b=u*_-h*g,E=u*m-d*g,L=u*p-f*g,R=h*m-d*_,D=h*p-f*_,F=d*p-f*m,P=v*F-A*D+M*R+w*L-T*E+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/P;return e[0]=(o*F-c*D+l*R)*V,e[1]=(s*D-i*F-r*R)*V,e[2]=(_*x-m*T+p*w)*V,e[3]=(d*T-h*x-f*w)*V,e[4]=(c*L-a*F-l*E)*V,e[5]=(t*F-s*L+r*E)*V,e[6]=(m*M-g*x-p*A)*V,e[7]=(u*x-d*M+f*A)*V,e[8]=(a*D-o*L+l*b)*V,e[9]=(i*L-t*D-r*b)*V,e[10]=(g*T-_*M+p*v)*V,e[11]=(h*M-u*T-f*v)*V,e[12]=(o*E-a*R-c*b)*V,e[13]=(t*R-i*E+s*b)*V,e[14]=(_*A-g*w-m*v)*V,e[15]=(u*w-h*A+d*v)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,g=r*h,_=a*u,m=a*h,p=o*h,v=c*l,A=c*u,M=c*h,w=i.x,T=i.y,x=i.z;return s[0]=(1-(_+p))*w,s[1]=(f+M)*w,s[2]=(g-A)*w,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+A)*x,s[9]=(m-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),c=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let l=1/a,u=1/o,h=1/c;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,t.setFromRotationMatrix(Un),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Rn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Rn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ss)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Rn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Rn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ss)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ls=new $,Un=new wt,Xd=new $(0,0,0),qd=new $(1,1,1),wi=new $,Hr=new $,_n=new $,ih=new wt,sh=new Yn,ui=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ih,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sh.setFromEuler(this),this.setFromQuaternion(sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zd=0,rh=new $,cs=new Yn,si=new wt,$r=new $,Zs=new $,Yd=new $,Jd=new Yn,ah=new $(1,0,0),oh=new $(0,1,0),lh=new $(0,0,1),ch={type:"added"},Kd={type:"removed"},hs={type:"childadded",child:null},ol={type:"childremoved",child:null},ln=class n extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new $,t=new ui,i=new Yn,s=new $(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ge}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(ah,e)}rotateY(e){return this.rotateOnAxis(oh,e)}rotateZ(e){return this.rotateOnAxis(lh,e)}translateOnAxis(e,t){return rh.copy(e).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ah,e)}translateY(e){return this.translateOnAxis(oh,e)}translateZ(e){return this.translateOnAxis(lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$r.copy(e):$r.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Zs,$r,this.up):si.lookAt($r,Zs,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(si),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ch),hs.child=e,this.dispatchEvent(hs),hs.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kd),ol.child=e,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ch),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,Yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new $(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qd={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ki;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function ll(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=zd(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ll(a,r,e+1/3),this.g=ll(a,r,e),this.b=ll(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=ou[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return st.workingToColorSpace(Kt.copy(this),e),Math.round(rt(Kt.r*255,0,255))*65536+Math.round(rt(Kt.g*255,0,255))*256+Math.round(rt(Kt.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Kt.copy(this),t);let i=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Qt){st.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,s=Kt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(Wr);let i=nl(Ei.h,Wr.h,t),s=nl(Ei.s,Wr.s,t),r=nl(Ei.l,Wr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new et;et.NAMES=ou;var sr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new $,ri=new $,cl=new $,ai=new $,us=new $,ds=new $,hh=new $,hl=new $,ul=new $,dl=new $,fl=new Et,pl=new Et,ml=new Et,Pi=class n{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fn.subVectors(s,t),ri.subVectors(i,t),cl.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(ri),c=Fn.dot(cl),l=ri.dot(ri),u=ri.dot(cl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(a,ai.y),c.addScaledVector(o,ai.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return fl.setScalar(0),pl.setScalar(0),ml.setScalar(0),fl.fromBufferAttribute(e,t),pl.fromBufferAttribute(e,i),ml.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(pl,r.y),a.addScaledVector(ml,r.z),a}static isFrontFacing(e,t,i,s){return Fn.subVectors(i,t),ri.subVectors(e,t),Fn.cross(ri).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Fn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,i),ds.subVectors(r,i),hl.subVectors(e,i);let c=us.dot(hl),l=ds.dot(hl);if(c<=0&&l<=0)return t.copy(i);ul.subVectors(e,s);let u=us.dot(ul),h=ds.dot(ul);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(us,a);dl.subVectors(e,r);let f=us.dot(dl),g=ds.dot(dl);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(ds,o);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return hh.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(hh,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(i).addScaledVector(us,a).addScaledVector(ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xr.copy(i.boundingBox)),Xr.applyMatrix4(e.matrixWorld),this.union(Xr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),qr.subVectors(this.max,Ys),fs.subVectors(e.a,Ys),ps.subVectors(e.b,Ys),ms.subVectors(e.c,Ys),Ci.subVectors(ps,fs),Ri.subVectors(ms,ps),qi.subVectors(fs,ms);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return!gl(t,fs,ps,ms,qr)||(t=[1,0,0,0,1,0,0,0,1],!gl(t,fs,ps,ms,qr))?!1:(Zr.crossVectors(Ci,Ri),t=[Zr.x,Zr.y,Zr.z],gl(t,fs,ps,ms,qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new $,new $,new $,new $,new $,new $,new $,new $],On=new $,Xr=new Ii,fs=new $,ps=new $,ms=new $,Ci=new $,Ri=new $,qi=new $,Ys=new $,qr=new $,Zr=new $,Zi=new $;function gl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Zi.fromArray(n,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),u=i.dot(Zi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Nt=new $,Yr=new at,jd=0,qn=class extends Zn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tu,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.array)}};var rr=class extends qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ar=class extends qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rn=class extends qn{constructor(e,t,i){super(new Float32Array(e),t,i)}},ef=new Ii,Js=new $,_l=new $,Cs=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ef.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Js,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(_l)),this.expandByPoint(Js.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tf=0,Cn=new wt,xl=new ln,gs=new $,xn=new Ii,Ks=new Ii,Gt=new $,di=class n extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bd(e)?ar:rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,i){return Cn.makeTranslation(e,t,i),this.applyMatrix4(Cn),this}scale(e,t,i){return Cn.makeScale(e,t,i),this.applyMatrix4(Cn),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(xn.min,Ks.min),xn.expandByPoint(Gt),Gt.addVectors(xn.max,Ks.max),xn.expandByPoint(Gt)):(xn.expandByPoint(Ks.min),xn.expandByPoint(Ks.max))}xn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Gt.fromBufferAttribute(o,l),c&&(gs.fromBufferAttribute(e,l),Gt.add(gs)),s=Math.max(s,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new $,c[E]=new $;let u=new $,h=new $,d=new $,f=new at,g=new at,_=new at,m=new $,p=new $;function v(E,L,R){l[E]=l[L]=l[R]=1,u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,R),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,R),h.sub(u),d.sub(u),g.sub(f),_.sub(f);let D=1/(g.x*_.y-_.x*g.y);isFinite(D)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(D),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(D),o[E].add(m),o[L].add(m),o[R].add(m),c[E].add(p),c[L].add(p),c[R].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,L=A.length;E<L;++E){let R=A[E],D=R.start,F=R.count;for(let P=D,V=D+F;P<V;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new $,w=new $,T=new $,x=new $;function b(E){T.fromBufferAttribute(s,E),x.copy(T);let L=o[E];M.copy(L),M.sub(T.multiplyScalar(T.dot(L))).normalize(),w.crossVectors(x,L);let D=w.dot(c[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,D)}for(let E=0,L=i.count;E<L;++E)l[E]&&b(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new $,r=new $,a=new $,o=new $,c=new $,l=new $,u=new $,h=new $;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new qn(d,u,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vl=new $,nf=new $,sf=new Ge,Bn=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=vl.subVectors(i,t).cross(nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sf.getNormalMatrix(e),s=this.coplanarPoint(vl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rf=0,Ni=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=Ns,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Ul,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Bn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var li=new $,bl=new $,Jr=new $,Kr=new $,wa=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bl.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(bl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Jr),o=Kr.dot(this.direction),c=-Kr.dot(Jr),l=Kr.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bl).addScaledVector(Jr,d),f}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);let i=li.dot(this.direction),s=li.dot(li)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,v=i.y-a.y,A=i.z-a.z,M=Math.abs(c),w=Math.abs(l),T=Math.abs(u),x,b,E,L,R,D,F,P,V,q,H,se;if(M>=w&&M>=T?(E=c,D=h,V=g,se=p,c>=0?(x=l,b=u,L=d,R=f,F=_,P=m,q=v,H=A):(x=u,b=l,L=f,R=d,F=m,P=_,q=A,H=v)):w>=T?(E=l,D=d,V=_,se=v,l>=0?(x=u,b=c,L=f,R=h,F=m,P=g,q=A,H=p):(x=c,b=u,L=h,R=f,F=g,P=m,q=p,H=A)):(E=u,D=f,V=m,se=A,u>=0?(x=c,b=l,L=h,R=d,F=g,P=_,q=p,H=v):(x=l,b=c,L=d,R=h,F=_,P=g,q=v,H=p)),E===0)return null;let X=x/E,ee=b/E,ie=1/E,Ee=L-X*D,We=R-ee*D,K=F-X*V,xe=P-ee*V,Te=q-X*se,Fe=H-ee*se,ve=Te*xe-Fe*K,qe=Ee*Fe-We*Te,Pt=K*We-xe*Ee;if(s){if(ve<0||qe<0||Pt<0)return null}else if((ve<0||qe<0||Pt<0)&&(ve>0||qe>0||Pt>0))return null;let Be=ve+qe+Pt;if(Be===0)return null;let ut=ie*(ve*D+qe*V+Pt*se);return(Be>0?ut<0:ut>0)?null:this.at(ut/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ea=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uh=new wt,Yi=new wa,Qr=new Cs,dh=new $,jr=new $,ea=new $,ta=new $,yl=new $,na=new $,fh=new $,ia=new $,Ln=class extends ln{constructor(e=new di,t=new Ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(yl.fromBufferAttribute(h,e),a?na.addScaledVector(yl,u):na.addScaledVector(yl.sub(t),u))}t.add(na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(Qr.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Qr,dh)===null||Yi.origin.distanceToSquared(dh)>(e.far-e.near)**2))&&(uh.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(uh),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=A;M<w;M+=3){let T=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=sa(this,p,e,i,l,u,h,T,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=o.getX(m),A=o.getX(m+1),M=o.getX(m+2);s=sa(this,a,e,i,l,u,h,v,A,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=A;M<w;M+=3){let T=M,x=M+1,b=M+2;s=sa(this,p,e,i,l,u,h,T,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,A=m+1,M=m+2;s=sa(this,a,e,i,l,u,h,v,A,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function af(n,e,t,i,s,r,a,o){let c;if(e.side===cn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Bi,o),c===null)return null;ia.copy(o),ia.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ia);return l<t.near||l>t.far?null:{distance:l,point:ia.clone(),object:n}}function sa(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,jr),n.getVertexPosition(c,ea),n.getVertexPosition(l,ta);let u=af(n,e,t,i,jr,ea,ta,fh);if(u){let h=new $;Pi.getBarycoord(fh,jr,ea,ta,h),s&&(u.uv=Pi.getInterpolatedAttribute(s,o,c,l,h,new at)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,o,c,l,h,new at)),a&&(u.normal=Pi.getInterpolatedAttribute(a,o,c,l,h,new $),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new $,materialIndex:0};Pi.getNormal(jr,ea,ta,d.normal),u.face=d,u.barycoord=h}return u}var Ca=class extends on{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Ht,u=Ht,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=new Cs,of=new at(.5,.5),ra=new $,Di=class{constructor(e=new Bn,t=new Bn,i=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],A=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-a,f-u,p-g,w-v).normalize(),s[1].setComponents(l+a,f+u,p+g,w+v).normalize(),s[2].setComponents(l+o,f+h,p+_,w+A).normalize(),s[3].setComponents(l-o,f-h,p-_,w-A).normalize(),i)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,f-d,p-m,w-M).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-M).normalize(),t===Rn)s[5].setComponents(l+c,f+d,p+m,w+M).normalize();else if(t===Ss)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=of.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ra.x=s.normal.x>0?e.max.x:e.min.x,ra.y=s.normal.y>0?e.max.y:e.min.y,ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ph=new wt,Ra=class n{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ph.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Di),i[s].setFromProjectionMatrix(ph,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var or=class extends on{constructor(e=[],t=es,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var fi=class extends on{constructor(e,t,i=kn,s,r,a,o=Ht,c=Ht,l,u=hi,h=1){if(u!==hi&&u!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lr=class extends fi{constructor(e,t=kn,i=es,s,r,a=Ht,o=Ht,c,l=hi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cr=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rs=class n extends di{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(u,3)),this.setAttribute("uv",new rn(h,2));function g(_,m,p,v,A,M,w,T,x,b,E){let L=M/x,R=w/b,D=M/2,F=w/2,P=T/2,V=x+1,q=b+1,H=0,se=0,X=new $;for(let ee=0;ee<q;ee++){let ie=ee*R-F;for(let Ee=0;Ee<V;Ee++){let We=Ee*L-D;X[_]=We*v,X[m]=ie*A,X[p]=P,l.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=T>0?1:-1,u.push(X.x,X.y,X.z),h.push(Ee/x),h.push(1-ee/b),H+=1}}for(let ee=0;ee<b;ee++)for(let ie=0;ie<x;ie++){let Ee=d+ie+V*ee,We=d+ie+V*(ee+1),K=d+(ie+1)+V*(ee+1),xe=d+(ie+1)+V*ee;c.push(Ee,We,xe),c.push(We,K,xe),se+=6}o.addGroup(f,se,E),f+=se,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hr=class n extends di{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let v=p*d-a;for(let A=0;A<l;A++){let M=A*h-r;g.push(M,-v,0),_.push(0,0,1),m.push(A/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let A=v+l*p,M=v+l*(p+1),w=v+1+l*(p+1),T=v+1+l*p;f.push(A,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new rn(g,3)),this.setAttribute("normal",new rn(_,3)),this.setAttribute("uv",new rn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ur=class n extends di{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new $,d=new $,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let v=[],A=p/i,M=a+A*o,w=e*Math.cos(M),T=Math.sqrt(e*e-w*w),x=0;p===0&&a===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let E=b/t,L=s+E*r;h.x=-T*Math.cos(L),h.y=w,h.z=T*Math.sin(L),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(E+x,1-A),v.push(l++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let A=u[p][v+1],M=u[p][v],w=u[p+1][v],T=u[p+1][v+1];(p!==0||a>0)&&f.push(A,M,T),(p!==i-1||c<Math.PI)&&f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new rn(g,3)),this.setAttribute("normal",new rn(_,3)),this.setAttribute("uv",new rn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(mh(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(mh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function jt(n){let e={};for(let t=0;t<n.length;t++){let i=ns(n[t]);for(let s in i)e[s]=i[s]}return e}function mh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ic(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var lu={clone:ns,merge:jt},cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new at().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},La=class extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var dr=class extends Ni{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new et(16777215),this.specular=new et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Pa=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _s(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function aa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ui=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends Ui{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Al:r=e,o=2*t-i;break;case wl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Al:a=e,c=2*i-t;break;case wl:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,A=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+v*a[l+w]+A*a[c+w]+M*a[h+w];return r}},Da=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},Ua=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fa=class extends Ui{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[l+g],m=a[c+g],p=f*d+g*2,v=h[p],A=h[p+1],M=e*d+g*2,w=u[M],T=u[M+1],x=df(i,t,v,w,s);r[g]=cu(x,_,A,T,m)}return r}};function cu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function uf(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function df(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=cu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=uf(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),aa(e.settings)&&(i.settings={inTangents:_s(e.settings.inTangents,Array),outTangents:_s(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case ya:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break;case Sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;aa(this.settings)&&(gh(this.settings.inTangents,e),gh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;aa(this.settings)&&(_h(this.settings.inTangents,e),_h(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&kd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ca,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let _=t[h+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function _h(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=ya;var Fi=class extends bn{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=js;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};Oa.prototype.ValueTypeName="color";var Ba=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};Ba.prototype.ValueTypeName="number";var ka=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Yn.slerpFlat(r,0,a,l-o,a,l,c);return r}},fr=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends bn{constructor(e,t,i){super(e,t,i)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=js;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};za.prototype.ValueTypeName="vector";var ua={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(xh(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!xh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function xh(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Va=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hu=new Va,Ls=class{constructor(e){this.manager=e!==void 0?e:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=new WeakMap,Ga=class extends Ls{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ua.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=xs.get(a);h===void 0&&(h=[],xs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Ts("img");function c(){u(),t&&t(this);let h=xs.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}xs.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),ua.remove(`image:${e}`);let d=xs.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}xs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ua.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var pr=class extends Ls{constructor(e){super(e)}load(e,t,i,s){let r=new on,a=new Ga(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},mr=class extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ml=new wt,vh=new $,bh=new $,Ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(vh),bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ml,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ss||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},oa=new $,la=new Yn,Wn=new $,gr=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oa,la,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(oa,la,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new $,yh=new at,Mh=new at,sn=class extends gr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,yh,Mh),t.subVectors(Mh,yh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _r=class extends gr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},El=class extends Ha{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xr=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new El}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vr=class extends mr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var vs=-90,bs=1,Ps=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(vs,bs,e,t);s.layers=this.layers,this.add(s);let r=new sn(vs,bs,e,t);r.layers=this.layers,this.add(r);let a=new sn(vs,bs,e,t);a.layers=this.layers,this.add(a);let o=new sn(vs,bs,e,t);o.layers=this.layers,this.add(o);let c=new sn(vs,bs,e,t);c.layers=this.layers,this.add(c);let l=new sn(vs,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ss)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},$a=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sc="\\[\\]\\.:\\/",ff=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",pf="[^"+sc.replace("\\.","")+"]",mf=/((?:WC+[\/:])*)/.source.replace("WC",rc),gf=/(WCOD+)?/.source.replace("WCOD",pf),_f=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),vf=new RegExp("^"+mf+gf+_f+xf+"$"),bf=["material","materials","bones","map"],Cl=class{constructor(e,t,i){let s=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ff,"")}static parseTrackName(e){let t=vf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Cl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new Float32Array(1);var Rl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function ac(n,e,t,i){let s=yf(i);switch(t){case Zl:return n*e;case Jl:return n*e/s.components*s.byteLength;case Qa:return n*e/s.components*s.byteLength;case ki:return n*e*2/s.components*s.byteLength;case ja:return n*e*2/s.components*s.byteLength;case Yl:return n*e*3/s.components*s.byteLength;case Gn:return n*e*4/s.components*s.byteLength;case eo:return n*e*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tr:case Ar:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case no:case so:return Math.max(n,16)*Math.max(e,8)/4;case to:case io:return Math.max(n,8)*Math.max(e,8)/2;case ro:case ao:case lo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oo:case wr:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case po:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _o:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case So:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case To:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ao:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wo:case Eo:case Co:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ro:case Lo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Er:case Po:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yf(n){switch(n){case dn:case $l:return{byteLength:1,components:1};case Us:case Wl:case Vn:return{byteLength:2,components:1};case Ja:case Ka:return{byteLength:2,components:4};case kn:case Ya:case zn:return{byteLength:4,components:1};case Xl:case ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Iu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Sf(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let _=h[f];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Of=`#ifdef USE_IRIDESCENCE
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
#endif`,Bf=`#ifdef USE_BUMPMAP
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,mp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,gp=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bp=`PhysicalMaterial material;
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
#endif`,yp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`,Cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Pm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Zm=`#define STANDARD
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
}`,Ym=`#define TOON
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
}`,Jm=`#define TOON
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
}`,Km=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,e0=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Tf,alphahash_pars_fragment:Af,alphamap_fragment:wf,alphamap_pars_fragment:Ef,alphatest_fragment:Cf,alphatest_pars_fragment:Rf,aomap_fragment:Lf,aomap_pars_fragment:Pf,batching_pars_vertex:If,batching_vertex:Nf,begin_vertex:Df,beginnormal_vertex:Uf,bsdfs:Ff,iridescence_fragment:Of,bumpmap_pars_fragment:Bf,clipping_planes_fragment:kf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Vf,clipping_planes_vertex:Gf,color_fragment:Hf,color_pars_fragment:$f,color_pars_vertex:Wf,color_vertex:Xf,common:qf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:Yf,displacementmap_vertex:Jf,emissivemap_fragment:Kf,emissivemap_pars_fragment:Qf,colorspace_fragment:jf,colorspace_pars_fragment:ep,envmap_fragment:tp,envmap_common_pars_fragment:np,envmap_pars_fragment:ip,envmap_pars_vertex:sp,envmap_physical_pars_fragment:mp,envmap_vertex:rp,fog_vertex:ap,fog_pars_vertex:op,fog_fragment:lp,fog_pars_fragment:cp,gradientmap_pars_fragment:hp,lightmap_pars_fragment:up,lights_lambert_fragment:dp,lights_lambert_pars_fragment:fp,lights_pars_begin:pp,lights_toon_fragment:gp,lights_toon_pars_fragment:_p,lights_phong_fragment:xp,lights_phong_pars_fragment:vp,lights_physical_fragment:bp,lights_physical_pars_fragment:yp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:Tp,lightprobes_pars_fragment:Ap,logdepthbuf_fragment:wp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Cp,logdepthbuf_vertex:Rp,map_fragment:Lp,map_pars_fragment:Pp,map_particle_fragment:Ip,map_particle_pars_fragment:Np,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Up,morphinstance_vertex:Fp,morphcolor_vertex:Op,morphnormal_vertex:Bp,morphtarget_pars_vertex:kp,morphtarget_vertex:zp,normal_fragment_begin:Vp,normal_fragment_maps:Gp,normal_pars_fragment:Hp,normal_pars_vertex:$p,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:Jp,opaque_fragment:Kp,packing:Qp,premultiplied_alpha_fragment:jp,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:_m,transmission_pars_fragment:xm,uv_pars_fragment:vm,uv_pars_vertex:bm,uv_vertex:ym,worldpos_vertex:Mm,background_vert:Sm,background_frag:Tm,backgroundCube_vert:Am,backgroundCube_frag:wm,cube_vert:Em,cube_frag:Cm,depth_vert:Rm,depth_frag:Lm,distance_vert:Pm,distance_frag:Im,equirect_vert:Nm,equirect_frag:Dm,linedashed_vert:Um,linedashed_frag:Fm,meshbasic_vert:Om,meshbasic_frag:Bm,meshlambert_vert:km,meshlambert_frag:zm,meshmatcap_vert:Vm,meshmatcap_frag:Gm,meshnormal_vert:Hm,meshnormal_frag:$m,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Zm,meshtoon_vert:Ym,meshtoon_frag:Jm,points_vert:Km,points_frag:Qm,shadow_vert:jm,shadow_frag:e0,sprite_vert:t0,sprite_frag:n0},_e={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ei={basic:{uniforms:jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:jt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:jt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new et(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:jt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:jt([_e.points,_e.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:jt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:jt([_e.common,_e.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:jt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:jt([_e.sprite,_e.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:jt([_e.common,_e.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:jt([_e.lights,_e.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ei.physical={uniforms:jt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var No={r:0,b:0,g:0},i0=new wt,Nu=new Ge;Nu.set(-1,0,0,0,1,0,0,0,1);function s0(n,e,t,i,s,r){let a=new et(0),o=s===!0?0:1,c,l,u=null,h=0,d=null;function f(v){let A=v.isScene===!0?v.background:null;if(A&&A.isTexture){let M=v.backgroundBlurriness>0;A=e.get(A,M)}return A}function g(v){let A=!1,M=f(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),A=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,A){let M=f(A);M&&M.isCubeTexture?(l===void 0&&(l=new Ln(new Rs(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:ns(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nu),l.material.toneMapped=st.getTransfer(M.colorSpace)!==ht,(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ln(new hr(2,2),new Jn({name:"BackgroundMaterial",uniforms:ns(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=st.getTransfer(M.colorSpace)!==ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,A){v.getRGB(No,ic(n)),t.buffers.color.setClear(No.r,No.g,No.b,A,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,A=1){a.set(v),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:_,dispose:p}}function r0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(R,D,F,P,V){let q=!1,H=h(R,P,F,D);r!==H&&(r=H,l(r.object)),q=f(R,P,F,V),q&&g(R,P,F,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(R,D,F,P),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function u(R){return n.deleteVertexArray(R)}function h(R,D,F,P){let V=P.wireframe===!0,q=i[D.id];q===void 0&&(q={},i[D.id]=q);let H=R.isInstancedMesh===!0?R.id:0,se=q[H];se===void 0&&(se={},q[H]=se);let X=se[F.id];X===void 0&&(X={},se[F.id]=X);let ee=X[V];return ee===void 0&&(ee=d(c()),X[V]=ee),ee}function d(R){let D=[],F=[],P=[];for(let V=0;V<t;V++)D[V]=0,F[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:P,object:R,attributes:{},index:null}}function f(R,D,F,P){let V=r.attributes,q=D.attributes,H=0,se=F.getAttributes();for(let X in se)if(se[X].location>=0){let ie=V[X],Ee=q[X];if(Ee===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(Ee=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(Ee=R.instanceColor)),ie===void 0||ie.attribute!==Ee||Ee&&ie.data!==Ee.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function g(R,D,F,P){let V={},q=D.attributes,H=0,se=F.getAttributes();for(let X in se)if(se[X].location>=0){let ie=q[X];ie===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor));let Ee={};Ee.attribute=ie,ie&&ie.data&&(Ee.data=ie.data),V[X]=Ee,H++}r.attributes=V,r.attributesNum=H,r.index=P}function _(){let R=r.newAttributes;for(let D=0,F=R.length;D<F;D++)R[D]=0}function m(R){p(R,0)}function p(R,D){let F=r.newAttributes,P=r.enabledAttributes,V=r.attributeDivisors;F[R]=1,P[R]===0&&(n.enableVertexAttribArray(R),P[R]=1),V[R]!==D&&(n.vertexAttribDivisor(R,D),V[R]=D)}function v(){let R=r.newAttributes,D=r.enabledAttributes;for(let F=0,P=D.length;F<P;F++)D[F]!==R[F]&&(n.disableVertexAttribArray(F),D[F]=0)}function A(R,D,F,P,V,q,H){H===!0?n.vertexAttribIPointer(R,D,F,V,q):n.vertexAttribPointer(R,D,F,P,V,q)}function M(R,D,F,P){_();let V=P.attributes,q=F.getAttributes(),H=D.defaultAttributeValues;for(let se in q){let X=q[se];if(X.location>=0){let ee=V[se];if(ee===void 0&&(se==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),se==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor)),ee!==void 0){let ie=ee.normalized,Ee=ee.itemSize,We=e.get(ee);if(We===void 0)continue;let K=We.buffer,xe=We.type,Te=We.bytesPerElement,Fe=xe===n.INT||xe===n.UNSIGNED_INT||ee.gpuType===Ya;if(ee.isInterleavedBufferAttribute){let ve=ee.data,qe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Pt=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Be=0;Be<X.locationSize;Be++)p(X.location+Be,ve.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Be=0;Be<X.locationSize;Be++)m(X.location+Be);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Be=0;Be<X.locationSize;Be++)A(X.location+Be,Ee/X.locationSize,xe,ie,qe*Te,(Pt+Ee/X.locationSize*Be)*Te,Fe)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<X.locationSize;ve++)p(X.location+ve,ee.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ve=0;ve<X.locationSize;ve++)m(X.location+ve);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ve=0;ve<X.locationSize;ve++)A(X.location+ve,Ee/X.locationSize,xe,ie,Ee*Te,Ee/X.locationSize*ve*Te,Fe)}}else if(H!==void 0){let ie=H[se];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(X.location,ie);break;case 3:n.vertexAttrib3fv(X.location,ie);break;case 4:n.vertexAttrib4fv(X.location,ie);break;default:n.vertexAttrib1fv(X.location,ie)}}}}v()}function w(){E();for(let R in i){let D=i[R];for(let F in D){let P=D[F];for(let V in P){let q=P[V];for(let H in q)u(q[H].object),delete q[H];delete P[V]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;let D=i[R.id];for(let F in D){let P=D[F];for(let V in P){let q=P[V];for(let H in q)u(q[H].object),delete q[H];delete P[V]}}delete i[R.id]}function x(R){for(let D in i){let F=i[D];for(let P in F){let V=F[P];if(V[R.id]===void 0)continue;let q=V[R.id];for(let H in q)u(q[H].object),delete q[H];delete V[R.id]}}}function b(R){for(let D in i){let F=i[D],P=R.isInstancedMesh===!0?R.id:0,V=F[P];if(V!==void 0){for(let q in V){let H=V[q];for(let se in H)u(H[se].object),delete H[se];delete V[q]}delete F[P],Object.keys(F).length===0&&delete i[D]}}}function E(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function a0(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function o0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Gn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==dn&&x!==zn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ke("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:M,maxSamples:w,samples:T}}function l0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Bn,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:i,A=v*4,M=p.clippingState||null;c.value=M,M=u(g,d,A,f);for(let w=0;w!==A;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,M=f;A!==_;++A,M+=4)a.copy(h[A]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Pr=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rs(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Qi});r.uniforms.tEquirect.value=t;let a=new Ln(s,r),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=an),new Ps(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},uu=256,c0=3,h0=20,Du=256,Uu=16,u0=3,d0=new $,f0=new et,Uo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new Ln(new Rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=d0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(f0));let m=new Ps(i,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uu,au(e))}_fromTexture(e,t){e.mapping===es||e.mapping===Ds?this._setSize(e.image.length===0?uu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=du(e,!1,!1),i=Math.log2(e)-c0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=du(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===es||e.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=p0(),this._integrationMaterial=m0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-u0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Du*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function du(n,e,t){return new Pr(n,{minFilter:pi,generateMipmaps:e,type:Vn,colorSpace:er,depthBuffer:t})}function Ir(n,e,t){return new Jn({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:cn,blending:Qi,depthTest:!1,depthWrite:!1})}function p0(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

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
	`)}function m0(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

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
	`)}function g0(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h0}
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
	`)}function fu(){return Ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pu(){return Ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xa||f===qa)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Pr(g.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Xa||f===qa,_=f===es||f===Ds;if(g||_){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Uo(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||_&&v&&c(v)?(i===null&&(i=new Uo(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===Xa?d.mapping=es:f===qa&&(d.mapping=Ds),d}function c(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function x0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Qs("WebGLRenderer: "+i+" extension not supported."),s}}}function v0(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function h(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,A=m.count>=65535?ar:rr,M=new A(Math.ceil(v/3)*6,1),w=M.array;if(_!==null){let x=_.array;p=_.version;for(let b=0,E=0;b<v;b+=3){let L=x[b+0],R=x[b+1],D=x[b+2];w[E++]=L,w[E++]=R,w[E++]=R,w[E++]=D,w[E++]=D,w[E++]=L}}else{p=m.version;for(let x=0,b=0;x<v;x+=3){let E=x+0,L=x+1,R=x+2;w[b++]=E,w[b++]=L,w[b++]=L,w[b++]=R,w[b++]=R,w[b++]=E}}M.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,M)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function b0(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function l(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function y0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function M0(n,e,t){let i=new WeakMap,s=new Et;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let E=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let M=o.attributes.position.count*A,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*w*4*h),x=new nr(T,M,w,h);x.type=zn,x.needsUpdate=!0;let b=A*4;for(let L=0;L<h;L++){let R=m[L],D=p[L],F=v[L],P=M*w*4*L;for(let V=0;V<R.count;V++){let q=V*b;f===!0&&(s.fromBufferAttribute(R,V),T[P+q+0]=s.x,T[P+q+1]=s.y,T[P+q+2]=s.z,T[P+q+3]=0),g===!0&&(s.fromBufferAttribute(D,V),T[P+q+4]=s.x,T[P+q+5]=s.y,T[P+q+6]=s.z,T[P+q+7]=0),_===!0&&(s.fromBufferAttribute(F,V),T[P+q+8]=s.x,T[P+q+9]=s.y,T[P+q+10]=s.z,T[P+q+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new at(M,w)},i.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function S0(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var T0={[Fl]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[Vl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[zl]:"CUSTOM_TONE_MAPPING"};function A0(n,e,t,i,s,r){let a=new vn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new di;u.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new rn([0,2,0,0,2,0],2));let h=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ln(u,h),f=new _r(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,A=[],M=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),c!==null&&c.setSize(w,T);for(let x=0;x<A.length;x++){let b=A[x];b.setSize&&b.setSize(w,T)}},this.setEffects=function(w){A=w,M=A.length>0&&A[0].isRenderPass===!0;let T=a.width,x=a.height;A.length>0&&o===null&&(o=new vn(T,x,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new vn(T,x,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&A.some(E=>E.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new fi(T,x),r===!0&&(l.format=mi,l.type=ts)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let E=0;E<A.length;E++){let L=A[E];L.setSize&&L.setSize(T,x),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(w,T){if(m||w.toneMapping===Qn&&A.length===0)return!1;if(v=T,T!==null){let x=T.width,b=T.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return M===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Qn,!0},this.hasRenderPass=function(){return M},this.end=function(w,T){w.toneMapping=p,m=!0;let x=a,b=o;for(let E=0;E<A.length;E++){let L=A[E];L.enabled!==!1&&(L.render(w,b,x,T),L.needsSwap!==!1&&(x=b,b=b===o?c:o))}if(g!==w.outputColorSpace||_!==w.toneMapping){g=w.outputColorSpace,_=w.toneMapping,h.defines={},st.getTransfer(g)===ht&&(h.defines.SRGB_TRANSFER="");let E=T0[_];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(v),w.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Fu=new on,Ou=new fi(1,1),Bu=new lr(1),ku=new nr,zu=new Aa,Vu=new or,mu=[],gu=[],_u=new Float32Array(16),xu=new Float32Array(9),vu=new Float32Array(4);function Os(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Oo(n,e){let t=gu[e];t===void 0&&(t=new Int32Array(e),gu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function w0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function E0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function C0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function R0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function L0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;vu.set(i),n.uniformMatrix2fv(this.addr,!1,vu),Ot(t,i)}}function P0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;xu.set(i),n.uniformMatrix3fv(this.addr,!1,xu),Ot(t,i)}}function I0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;_u.set(i),n.uniformMatrix4fv(this.addr,!1,_u),Ot(t,i)}}function N0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function D0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function U0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function F0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function O0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function B0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function k0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function Bo(n){return n.version===0&&(n.compareFunction=jl,n.needsUpdate=!0),n}function V0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bo(Ou):r=Fu,t.setTexture2D(e||r,s)}function G0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zu,s)}function H0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bo(Bu):r=Vu,t.setTextureCube(e||r,s)}function $0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ku,s)}function W0(n){switch(n){case 5126:return w0;case 35664:return E0;case 35665:return C0;case 35666:return R0;case 35674:return L0;case 35675:return P0;case 35676:return I0;case 5124:case 35670:return N0;case 35667:case 35671:return D0;case 35668:case 35672:return U0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return k0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return $0}}function X0(n,e){n.uniform1fv(this.addr,e)}function q0(n,e){let t=Os(e,this.size,2);n.uniform2fv(this.addr,t)}function Z0(n,e){let t=Os(e,this.size,3);n.uniform3fv(this.addr,t)}function Y0(n,e){let t=Os(e,this.size,4);n.uniform4fv(this.addr,t)}function J0(n,e){let t=Os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function K0(n,e){let t=Os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Q0(n,e){let t=Os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function j0(n,e){n.uniform1iv(this.addr,e)}function eg(n,e){n.uniform2iv(this.addr,e)}function tg(n,e){n.uniform3iv(this.addr,e)}function ng(n,e){n.uniform4iv(this.addr,e)}function ig(n,e){n.uniform1uiv(this.addr,e)}function sg(n,e){n.uniform2uiv(this.addr,e)}function rg(n,e){n.uniform3uiv(this.addr,e)}function ag(n,e){n.uniform4uiv(this.addr,e)}function og(n,e,t){let i=this.cache,s=e.length,r=Oo(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bo(Ou):a=Fu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function lg(n,e,t){let i=this.cache,s=e.length,r=Oo(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zu,r[a])}function cg(n,e,t){let i=this.cache,s=e.length,r=Oo(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bo(Bu):a=Vu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function hg(n,e,t){let i=this.cache,s=e.length,r=Oo(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ku,r[a])}function ug(n){switch(n){case 5126:return X0;case 35664:return q0;case 35665:return Z0;case 35666:return Y0;case 35674:return J0;case 35675:return K0;case 35676:return Q0;case 5124:case 35670:return j0;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}var cc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=W0(t.type)}},hc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ug(t.type)}},uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},oc=/(\w+)(\])?(\[|\.)?/g;function bu(n,e){n.seq.push(e),n.map[e.id]=e}function dg(n,e,t){let i=n.name,s=i.length;for(oc.lastIndex=0;;){let r=oc.exec(i),a=oc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){bu(t,l===void 0?new cc(o,n,e):new hc(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new uc(o),bu(t,h)),t=h}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);dg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function yu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var fg=37297,pg=0;function mg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Mu=new Ge;function gg(n){st._getMatrix(Mu,st.workingColorSpace,n);let e=`mat3( ${Mu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case tr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Su(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+mg(n.getShaderSource(e),o)}else return r}function _g(n,e){let t=gg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xg={[Fl]:"Linear",[Ol]:"Reinhard",[Bl]:"Cineon",[kl]:"ACESFilmic",[Vl]:"AgX",[Gl]:"Neutral",[zl]:"Custom"};function vg(n,e){let t=xg[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Do=new $;function bg(){st.getLuminanceCoefficients(Do);let n=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function Mg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Lr(n){return n!==""}function Tu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Au(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(n){return n.replace(Tg,Ag)}function Ag(n,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dc(t)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(n){return n.replace(wg,Eg)}function Eg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Cg={[br]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Rg(n){return Cg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lg={[Ds]:"ENVMAP_MODE_REFRACTION"};function Pg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Lg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ig={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[$h]:"ENVMAP_BLENDING_MIX",[Wh]:"ENVMAP_BLENDING_ADD"};function Ng(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ig[n.combine]||"ENVMAP_BLENDING_NONE"}function Dg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Rg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Pg(t),h=Ng(t),d=yg(t),f=Mg(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lr).join(`
`),m.length>0&&(m+=`
`)):(_=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),m=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Qn?vg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,_g("linearToOutputTexel",t.outputColorSpace),bg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),a=dc(a),a=Tu(a,t),a=Au(a,t),o=dc(o),o=Tu(o,t),o=Au(o,t),a=wu(a),o=wu(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+a,A=p+m+o,M=yu(s,s.VERTEX_SHADER,v),w=yu(s,s.FRAGMENT_SHADER,A);s.attachShader(g,M),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(L){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(w)||"",P=R.trim(),V=D.trim(),q=F.trim(),H=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,w);else{let X=Su(s,M,"vertex"),ee=Su(s,w,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+X+`
`+ee)}else P!==""?ke("WebGLProgram: Program Info Log:",P):(V===""||q==="")&&(se=!1);se&&(L.diagnostics={runnable:H,programLog:P,vertexShader:{log:V,prefix:_},fragmentShader:{log:q,prefix:m}})}s.deleteShader(M),s.deleteShader(w),x=new Fs(s,g),b=Sg(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,fg)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var Ug=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pc(e),t.set(e,i)),i}},pc=class{constructor(e){this.id=Ug++,this.code=e,this.usedTimes=0}};function Fg(n){return n===ki||n===wr||n===Er}function Og(n,e,t,i,s,r){let a=new ir,o=new fc,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,b,E,L,R,D){let F=L.fog,P=R.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||V,q),se=d[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let ee=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ie=ee!==void 0?ee.length:0,Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let We,K,xe,Te;if(se){let ge=ei[se];We=ge.vertexShader,K=ge.fragmentShader}else{We=x.vertexShader,K=x.fragmentShader;let ge=o.getVertexShaderStage(x),dt=o.getFragmentShaderStage(x);o.update(x,ge,dt),xe=ge.id,Te=dt.id}let Fe=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),qe=R.isInstancedMesh===!0,Pt=R.isBatchedMesh===!0,Be=!!x.map,ut=!!x.matcap,pt=!!H,tt=pt&&H.isPMREMTexture===!0,Wt=!!x.aoMap,Dt=!!x.lightMap,un=!!x.bumpMap&&x.wireframe===!1,Ct=!!x.normalMap,$n=!!x.displacementMap,kt=!!x.emissiveMap,Tn=!!x.metalnessMap,An=!!x.roughnessMap,wn=x.anisotropy>0,U=x.clearcoat>0,En=x.diffuseRoughness>0,Tt=x.dispersion>0,At=x.retroreflectivity>0,me=x.iridescence>0,Ut=x.sheen>0,Oe=x.transmission>0,$e=wn&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,re=En&&!!x.diffuseRoughnessMap,j=me&&!!x.iridescenceMap,le=me&&!!x.iridescenceThicknessMap,fe=Ut&&!!x.sheenColorMap,Y=Ut&&!!x.sheenRoughnessMap,J=!!x.specularMap,he=!!x.specularColorMap,I=!!x.specularIntensityMap,Q=Oe&&!!x.transmissionMap,Z=Oe&&!!x.thicknessMap,ue=!!x.gradientMap,oe=!!x.alphaMap,ce=x.alphaTest>0,Le=!!x.alphaHash,Je=!!x.extensions,ae=Qn;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Ie=tt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ye={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:We,fragmentShader:K,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Pt,batchingColor:Pt&&R._colorsTexture!==null,instancing:qe,instancingColor:qe&&R.instanceColor!==null,instancingMorph:qe&&R.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:ut,envMap:pt,envMapMode:pt&&H.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ie.length-1:null,envMapSize:tt?Ie[0].width:null,aoMap:Wt,lightMap:Dt,bumpMap:un,normalMap:Ct,displacementMap:$n,emissiveMap:kt,normalMapObjectSpace:Ct&&x.normalMapType===Zh,normalMapTangentSpace:Ct&&x.normalMapType===Io,packedNormalMap:Ct&&x.normalMapType===Io&&Fg(x.normalMap.format),metalnessMap:Tn,roughnessMap:An,anisotropy:wn,anisotropyMap:$e,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:En,diffuseRoughnessMap:re,dispersion:Tt,retroreflection:At,iridescence:me,iridescenceMap:j,iridescenceThicknessMap:le,sheen:Ut,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:J,specularColorMap:he,specularIntensityMap:I,transmission:Oe,transmissionMap:Q,thicknessMap:Z,gradientMap:ue,opaque:x.transparent===!1&&x.blending===Ns&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:ce,alphaHash:Le,combine:x.combine,mapUv:Be&&f(x.map.channel),aoMapUv:Wt&&f(x.aoMap.channel),lightMapUv:Dt&&f(x.lightMap.channel),bumpMapUv:un&&f(x.bumpMap.channel),normalMapUv:Ct&&f(x.normalMap.channel),displacementMapUv:$n&&f(x.displacementMap.channel),emissiveMapUv:kt&&f(x.emissiveMap.channel),metalnessMapUv:Tn&&f(x.metalnessMap.channel),roughnessMapUv:An&&f(x.roughnessMap.channel),anisotropyMapUv:$e&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:he&&f(x.specularColorMap.channel),specularIntensityMapUv:I&&f(x.specularIntensityMap.channel),transmissionMapUv:Q&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ct||wn),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(Be||oe),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===ht,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Kn,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)b.push(E),b.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(m(b,x),p(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=d[x.type],E;if(b){let L=ei[b];E=lu.clone(L.uniforms)}else E=x.uniforms;return E}function A(x,b){let E=u.get(b);return E!==void 0?++E.usedTimes:(E=new Dg(n,b,x,s),l.push(E),u.set(b,E)),E}function M(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:T}}function Bg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function kg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Cu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ru(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,m,p){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},n[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=p),e++,v}function c(d,f,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let A=o(d,f,g,_,m,p);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):t.push(A)}function l(d,f,g,_,m,p){let v=o(d,f,g,_,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||kg),i.length>1&&i.sort(f||Cu),s.length>1&&s.sort(f||Cu)}function h(){for(let d=e,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function zg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Ru,n.set(i,[a])):s>=r.length?(a=new Ru,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Vg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new et};break;case"SpotLight":t={position:new $,direction:new $,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function Gg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Hg=0;function $g(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Wg(n){let e=new Vg,t=Gg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new $);let s=new $,r=new wt,a=new wt;function o(l){let u=0,h=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,A=0,M=0,w=0,T=0,x=0,b=0,E=0,L=0;l.sort($g);for(let D=0,F=l.length;D<F;D++){let P=l[D],V=P.color,q=P.intensity,H=P.distance,se=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ki?se=P.shadow.map.texture:se=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=V.r*q,h+=V.g*q,d+=V.b*q;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],q);L++}else if(P.isSunLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,ie=t.get(P);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=ie,i.sunShadowMap[g]=se;let Ee=ee.getViewportCount();for(let We=0;We<Ee;We++)i.sunShadowMatrix[_+We]=ee.getMatrix(We),i.sunShadowCascade[_+We]=ee._cascadeData[We];_+=Ee,g++}i.sun[f]=X,f++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,ie=t.get(P);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=se,i.directionalShadowMatrix[m]=P.shadow.matrix,w++}i.directional[m]=X,m++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(V).multiplyScalar(q),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[v]=X;let ee=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,ee.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[v]=ee.matrix,P.castShadow){let ie=t.get(P);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=se,x++}v++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(V).multiplyScalar(q),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[A]=X,A++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ee=P.shadow,ie=t.get(P);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,i.pointShadow[p]=ie,i.pointShadowMap[p]=se,i.pointShadowMatrix[p]=P.shadow.matrix,T++}i.point[p]=X,p++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(q),X.groundColor.copy(P.groundColor).multiplyScalar(q),i.hemi[M]=X,M++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==A||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==b||R.numLightProbes!==L)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=A,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=L,R.sunLength=f,R.directionalLength=m,R.pointLength=p,R.spotLength=v,R.rectAreaLength=A,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=b,R.numLightProbes=L,i.version=Hg++)}function c(l,u){let h=0,d=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let v=0,A=l.length;v<A;v++){let M=l[v];if(M.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(M.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function Lu(n){let e=new Wg(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Xg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lu(n),e.set(s,[o])):r>=a.length?(o=new Lu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Yg=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],Jg=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Pu=new wt,Rr=new $,lc=new $;function Kg(n,e,t){let i=new Di,s=new at,r=new at,a=new Et,o=new Pa,c=new Ia,l={},u=t.maxTextureSize,h={[Bi]:cn,[cn]:Bi,[Kn]:Kn},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:qg,fragmentShader:Zg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new di;g.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ln(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let p=this.type;this.render=function(T,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Ah&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=br);let E=n.getRenderTarget(),L=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Qi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==this.type;F&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=T.length;P<V;P++){let q=T[P],H=q.shadow;if(H===void 0){ke("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let se=H.getFrameExtents();s.multiply(se),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,H.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Is){if(q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new vn(s.x,s.y,{format:ki,type:Vn,minFilter:an,magFilter:an,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new fi(s.x,s.y,zn),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=hi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ht,H.map.depthTexture.magFilter=Ht}else q.isPointLight?(H.map=new Pr(s.x),H.map.depthTexture=new lr(s.x,kn)):(H.map=new vn(s.x,s.y),H.map.depthTexture=new fi(s.x,s.y,kn)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=hi,this.type===br?(H.map.depthTexture.compareFunction=X?Ql:Kl,H.map.depthTexture.minFilter=an,H.map.depthTexture.magFilter=an):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ht,H.map.depthTexture.magFilter=Ht);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,b);let ie=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Ee=0;Ee<ee;Ee++){let We=H.getCamera(Ee);if(q.isPointLight){let K=H.camera,xe=H.matrix,Te=q.distance||K.far;Te!==K.far&&(K.far=Te,K.updateProjectionMatrix()),Rr.setFromMatrixPosition(q.matrixWorld),K.position.copy(Rr),lc.copy(K.position),lc.add(Yg[Ee]),K.up.copy(Jg[Ee]),K.lookAt(lc),K.updateMatrixWorld(),xe.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Pu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Pu,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(H.map),n.clear());let K=H.getViewport(Ee);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}i=H.getFrustum(Ee),M(x,b,We,q,ie,this.type)}H.isPointLightShadow!==!0&&this.type===Is&&v(H,b),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,L,R)};function v(T,x){let b=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new vn(s.x,s.y,{format:ki,type:Vn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,b,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,b,f,_,null)}function A(T,x,b,E){let L=null,R=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)L=R;else if(L=b.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=L.uuid,F=x.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let V=P[F];V===void 0&&(V=L.clone(),P[F]=V,x.addEventListener("dispose",w)),L=V}if(L.visible=x.visible,L.wireframe=x.wireframe,E===Is?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:h[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let D=n.properties.get(L);D.light=b}return L}function M(T,x,b,E,L,R){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===Is)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let P=e.update(T),V=T.material;if(Array.isArray(V)){let q=P.groups;for(let H=0,se=q.length;H<se;H++){let X=q[H],ee=V[X.materialIndex];if(ee&&ee.visible){let ie=A(T,ee,E,R);T.onBeforeShadow(n,T,x,b,P,ie,X),n.renderBufferDirect(b,null,P,ie,T,X),T.onAfterShadow(n,T,x,b,P,ie,X)}}}else if(V.visible){let q=A(T,V,E,R);T.onBeforeShadow(n,T,x,b,P,q,null),n.renderBufferDirect(b,null,P,q,T,null),T.onAfterShadow(n,T,x,b,P,q,null)}}let F=T.children;for(let P=0,V=F.length;P<V;P++)M(F[P],x,b,E,L,R)}function w(T){T.target.removeEventListener("dispose",w);for(let b in l){let E=l[b],L=T.target.uuid;L in E&&(E[L].dispose(),delete E[L])}}}function Qg(n,e){function t(){let I=!1,Q=new Et,Z=null,ue=new Et(0,0,0,0);return{setMask:function(oe){Z!==oe&&!I&&(n.colorMask(oe,oe,oe,oe),Z=oe)},setLocked:function(oe){I=oe},setClear:function(oe,ce,Le,Je,ae){ae===!0&&(oe*=Je,ce*=Je,Le*=Je),Q.set(oe,ce,Le,Je),ue.equals(Q)===!1&&(n.clearColor(oe,ce,Le,Je),ue.copy(Q))},reset:function(){I=!1,Z=null,ue.set(-1,0,0,0)}}}function i(){let I=!1,Q=!1,Z=null,ue=null,oe=null;return{setReversed:function(ce){if(Q!==ce){let Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Q=ce;let Je=oe;oe=null,this.setClear(Je)}},getReversed:function(){return Q},setTest:function(ce){ce?ve(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!I&&(n.depthMask(ce),Z=ce)},setFunc:function(ce){if(Q&&(ce=ru[ce]),ue!==ce){switch(ce){case da:n.depthFunc(n.NEVER);break;case fa:n.depthFunc(n.ALWAYS);break;case pa:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case ma:n.depthFunc(n.EQUAL);break;case ga:n.depthFunc(n.GEQUAL);break;case _a:n.depthFunc(n.GREATER);break;case xa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=ce}},setLocked:function(ce){I=ce},setClear:function(ce){oe!==ce&&(oe=ce,Q&&(ce=1-ce),n.clearDepth(ce))},reset:function(){I=!1,Z=null,ue=null,oe=null,Q=!1}}}function s(){let I=!1,Q=null,Z=null,ue=null,oe=null,ce=null,Le=null,Je=null,ae=null;return{setTest:function(Ie){I||(Ie?ve(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ie){Q!==Ie&&!I&&(n.stencilMask(Ie),Q=Ie)},setFunc:function(Ie,Ye,ge){(Z!==Ie||ue!==Ye||oe!==ge)&&(n.stencilFunc(Ie,Ye,ge),Z=Ie,ue=Ye,oe=ge)},setOp:function(Ie,Ye,ge){(ce!==Ie||Le!==Ye||Je!==ge)&&(n.stencilOp(Ie,Ye,ge),ce=Ie,Le=Ye,Je=ge)},setLocked:function(Ie){I=Ie},setClear:function(Ie){ae!==Ie&&(n.clearStencil(Ie),ae=Ie)},reset:function(){I=!1,Q=null,Z=null,ue=null,oe=null,ce=null,Le=null,Je=null,ae=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,A=null,M=null,w=null,T=null,x=null,b=new et(0,0,0),E=0,L=!1,R=null,D=null,F=null,P=null,V=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,se=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=se>=2);let ee=null,ie={},Ee=n.getParameter(n.SCISSOR_BOX),We=n.getParameter(n.VIEWPORT),K=new Et().fromArray(Ee),xe=new Et().fromArray(We);function Te(I,Q,Z,ue){let oe=new Uint8Array(4),ce=n.createTexture();n.bindTexture(I,ce),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<Z;Le++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(Q+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return ce}let Fe={};Fe[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(Ms),un(!1),Ct(Ll),ve(n.CULL_FACE),Wt(Qi);function ve(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function qe(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Pt(I,Q){return d[I]!==Q?(n.bindFramebuffer(I,Q),d[I]=Q,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Q),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Be(I,Q){let Z=g,ue=!1;if(I){Z=f.get(Q),Z===void 0&&(Z=[],f.set(Q,Z));let oe=I.textures;if(Z.length!==oe.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Le=oe.length;ce<Le;ce++)Z[ce]=n.COLOR_ATTACHMENT0+ce;Z.length=oe.length,ue=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ue=!0);ue&&n.drawBuffers(Z)}function ut(I){return _!==I?(n.useProgram(I),_=I,!0):!1}let pt={[ji]:n.FUNC_ADD,[Eh]:n.FUNC_SUBTRACT,[Ch]:n.FUNC_REVERSE_SUBTRACT};pt[Rh]=n.MIN,pt[Lh]=n.MAX;let tt={[Ph]:n.ZERO,[Ih]:n.ONE,[Nh]:n.SRC_COLOR,[Dl]:n.SRC_ALPHA,[kh]:n.SRC_ALPHA_SATURATE,[Oh]:n.DST_COLOR,[Uh]:n.DST_ALPHA,[Dh]:n.ONE_MINUS_SRC_COLOR,[Ul]:n.ONE_MINUS_SRC_ALPHA,[Bh]:n.ONE_MINUS_DST_COLOR,[Fh]:n.ONE_MINUS_DST_ALPHA,[zh]:n.CONSTANT_COLOR,[Vh]:n.ONE_MINUS_CONSTANT_COLOR,[Gh]:n.CONSTANT_ALPHA,[Hh]:n.ONE_MINUS_CONSTANT_ALPHA};function Wt(I,Q,Z,ue,oe,ce,Le,Je,ae,Ie){if(I===Qi){m===!0&&(qe(n.BLEND),m=!1);return}if(m===!1&&(ve(n.BLEND),m=!0),I!==wh){if(I!==p||Ie!==L){if((v!==ji||w!==ji)&&(n.blendEquation(n.FUNC_ADD),v=ji,w=ji),Ie)switch(I){case Ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pl:n.blendFunc(n.ONE,n.ONE);break;case Il:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",I);break}else switch(I){case Ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Il:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",I);break}A=null,M=null,T=null,x=null,b.set(0,0,0),E=0,p=I,L=Ie}return}oe=oe||Q,ce=ce||Z,Le=Le||ue,(Q!==v||oe!==w)&&(n.blendEquationSeparate(pt[Q],pt[oe]),v=Q,w=oe),(Z!==A||ue!==M||ce!==T||Le!==x)&&(n.blendFuncSeparate(tt[Z],tt[ue],tt[ce],tt[Le]),A=Z,M=ue,T=ce,x=Le),(Je.equals(b)===!1||ae!==E)&&(n.blendColor(Je.r,Je.g,Je.b,ae),b.copy(Je),E=ae),p=I,L=!1}function Dt(I,Q){I.side===Kn?qe(n.CULL_FACE):ve(n.CULL_FACE);let Z=I.side===cn;Q&&(Z=!Z),un(Z),I.blending===Ns&&I.transparent===!1?Wt(Qi):Wt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ue=I.stencilWrite;o.setTest(ue),ue&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),kt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function un(I){R!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),R=I)}function Ct(I){I!==Sh?(ve(n.CULL_FACE),I!==D&&(I===Ll?n.cullFace(n.BACK):I===Th?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),D=I}function $n(I){I!==F&&(H&&n.lineWidth(I),F=I)}function kt(I,Q,Z){I?(ve(n.POLYGON_OFFSET_FILL),(P!==Q||V!==Z)&&(P=Q,V=Z,a.getReversed()&&(Q=-Q,Z=-Z),n.polygonOffset(Q,Z))):qe(n.POLYGON_OFFSET_FILL)}function Tn(I){I?ve(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function An(I){I===void 0&&(I=n.TEXTURE0+q-1),ee!==I&&(n.activeTexture(I),ee=I)}function wn(I,Q,Z){Z===void 0&&(ee===null?Z=n.TEXTURE0+q-1:Z=ee);let ue=ie[Z];ue===void 0&&(ue={type:void 0,texture:void 0},ie[Z]=ue),(ue.type!==I||ue.texture!==Q)&&(ee!==Z&&(n.activeTexture(Z),ee=Z),n.bindTexture(I,Q||Fe[I]),ue.type=I,ue.texture=Q)}function U(){let I=ie[ee];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function En(){try{n.compressedTexImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function At(){try{n.texSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function me(){try{n.texSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function Ut(){try{n.compressedTexSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function $e(){try{n.texStorage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function C(){try{n.texStorage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function y(){try{n.texImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function B(){try{n.texImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function re(I){return h[I]!==void 0?h[I]:n.getParameter(I)}function j(I,Q){h[I]!==Q&&(n.pixelStorei(I,Q),h[I]=Q)}function le(I){K.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function fe(I){xe.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),xe.copy(I))}function Y(I,Q){let Z=l.get(Q);Z===void 0&&(Z=new WeakMap,l.set(Q,Z));let ue=Z.get(I);ue===void 0&&(ue=n.getUniformBlockIndex(Q,I.name),n.uniformBlockBinding(Q,ue,ue),Z.set(I,ue))}function J(I,Q,Z){let oe=l.get(Q).get(I);c[oe]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,Z),c[oe]=Z)}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ee=null,ie={},d={},c={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,A=null,M=null,w=null,T=null,x=null,b=new et(0,0,0),E=0,L=!1,R=null,D=null,F=null,P=null,V=null,K.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:qe,bindFramebuffer:Pt,drawBuffers:Be,useProgram:ut,setBlending:Wt,setMaterial:Dt,setFlipSided:un,setCullFace:Ct,setLineWidth:$n,setPolygonOffset:kt,setScissorTest:Tn,activeTexture:An,bindTexture:wn,unbindTexture:U,compressedTexImage2D:En,compressedTexImage3D:Tt,texImage2D:y,texImage3D:B,pixelStorei:j,getParameter:re,updateUBOMapping:Y,uniformBlockBinding:J,texStorage2D:$e,texStorage3D:C,texSubImage2D:At,texSubImage3D:me,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Oe,scissor:le,viewport:fe,reset:he}}function jg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,y){return m?new OffscreenCanvas(C,y):Ts("canvas")}function v(C,y,B){let re=1,j=$e(C);if((j.width>B||j.height>B)&&(re=B/Math.max(j.width,j.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let le=Math.floor(re*j.width),fe=Math.floor(re*j.height);d===void 0&&(d=p(le,fe));let Y=y?p(le,fe):d;return Y.width=le,Y.height=fe,Y.getContext("2d").drawImage(C,0,0,le,fe),ke("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+fe+")."),Y}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function A(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,y,B,re,j,le=!1){if(C!==null){if(n[C]!==void 0)return n[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let fe;re&&(fe=e.get("EXT_texture_norm16"),fe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=y;if(y===n.RED&&(B===n.FLOAT&&(Y=n.R32F),B===n.HALF_FLOAT&&(Y=n.R16F),B===n.UNSIGNED_BYTE&&(Y=n.R8),B===n.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),B===n.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.R8UI),B===n.UNSIGNED_SHORT&&(Y=n.R16UI),B===n.UNSIGNED_INT&&(Y=n.R32UI),B===n.BYTE&&(Y=n.R8I),B===n.SHORT&&(Y=n.R16I),B===n.INT&&(Y=n.R32I)),y===n.RG&&(B===n.FLOAT&&(Y=n.RG32F),B===n.HALF_FLOAT&&(Y=n.RG16F),B===n.UNSIGNED_BYTE&&(Y=n.RG8),B===n.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),B===n.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RG8UI),B===n.UNSIGNED_SHORT&&(Y=n.RG16UI),B===n.UNSIGNED_INT&&(Y=n.RG32UI),B===n.BYTE&&(Y=n.RG8I),B===n.SHORT&&(Y=n.RG16I),B===n.INT&&(Y=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),B===n.UNSIGNED_INT&&(Y=n.RGB32UI),B===n.BYTE&&(Y=n.RGB8I),B===n.SHORT&&(Y=n.RGB16I),B===n.INT&&(Y=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),B===n.UNSIGNED_INT&&(Y=n.RGBA32UI),B===n.BYTE&&(Y=n.RGBA8I),B===n.SHORT&&(Y=n.RGBA16I),B===n.INT&&(Y=n.RGBA32I)),y===n.RGB&&(B===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),B===n.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),y===n.RGBA){let J=le?tr:st.getTransfer(j);B===n.FLOAT&&(Y=n.RGBA32F),B===n.HALF_FLOAT&&(Y=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Y=J===ht?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),B===n.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(C,y){let B;return C?y===null||y===kn||y===ts?B=n.DEPTH24_STENCIL8:y===zn?B=n.DEPTH32F_STENCIL8:y===Us&&(B=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===kn||y===ts?B=n.DEPTH_COMPONENT24:y===zn?B=n.DEPTH_COMPONENT32F:y===Us&&(B=n.DEPTH_COMPONENT16),B}function b(C,y){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ht&&C.minFilter!==an?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function E(C){let y=new WeakRef(C);i.get(C).__ref=y,g.add(y),_.register(C,y,y)}function L(C){let y=i.get(C).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function R(C){F(C.target)}function D(C){P(C.target)}function F(C){C.removeEventListener("dispose",R),L(C),q(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function P(C){C.removeEventListener("dispose",D),L(C),se(C)}function V(){for(let C of g){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):F(y))}g.clear(),h.clear()}function q(C){let y=i.get(C);if(y.__webglInit===void 0)return;let B=C.source,re=f.get(B);if(re){let j=re[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(C),Object.keys(re).length===0&&f.delete(B)}i.remove(C)}function H(C){let y=i.get(C);n.deleteTexture(y.__webglTexture);let B=C.source,re=f.get(B);delete re[y.__cacheKey],a.memory.textures--}function se(C){let y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&F(B),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let le=0;le<y.__webglFramebuffer[j].length;le++)n.deleteFramebuffer(y.__webglFramebuffer[j][le]);else n.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)n.deleteFramebuffer(y.__webglFramebuffer[j]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let re=C.textures;for(let j=0,le=re.length;j<le;j++){let fe=i.get(re[j]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(re[j])}i.remove(C)}let X=0;function ee(){X=0}function ie(){return X}function Ee(C){X=C}function We(){let C=X;return C>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function K(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function xe(C,y){let B=i.get(C);if(C.isVideoTexture&&Ut(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let re=C.image;if(re===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(B,C,y);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function Te(C,y){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Dt(B,C,y);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function Fe(C,y){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Dt(B,C,y);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function ve(C,y){let B=i.get(C);if(C.version>0&&B.__version!==C.version){un(B,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let qe={[va]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[ba]:n.MIRRORED_REPEAT},Pt={[Ht]:n.NEAREST,[Xh]:n.NEAREST_MIPMAP_NEAREST,[yr]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[Za]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},Be={[Jh]:n.NEVER,[jl]:n.ALWAYS,[Kh]:n.LESS,[Kl]:n.LEQUAL,[Qh]:n.EQUAL,[Ql]:n.GEQUAL,[jh]:n.GREATER,[eu]:n.NOTEQUAL};function ut(C,y){if(y.type===zn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===an||y.magFilter===Za||y.magFilter===yr||y.magFilter===pi||y.minFilter===an||y.minFilter===Za||y.minFilter===yr||y.minFilter===pi)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,qe[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,qe[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,qe[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Pt[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Pt[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Be[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ht||y.minFilter!==yr&&y.minFilter!==pi||y.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function pt(C,y){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",R),E(y));let re=y.source,j=f.get(re);j===void 0&&(j={},f.set(re,j));let le=K(y);if(le!==C.__cacheKey){j[le]===void 0&&(j[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[le].usedTimes++;let fe=j[C.__cacheKey];fe!==void 0&&(j[C.__cacheKey].usedTimes--,fe.usedTimes===0&&H(y)),C.__cacheKey=le,C.__webglTexture=j[le].texture}return B}function tt(C,y,B){return Math.floor(Math.floor(C/B)/y)}function Wt(C,y,B,re){let le=C.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,B,re,y.data);else{le.sort((I,Q)=>I.start-Q.start);let fe=0;for(let I=1;I<le.length;I++){let Q=le[fe],Z=le[I],ue=Q.start+Q.count,oe=tt(Z.start,y.width,4),ce=tt(Q.start,y.width,4);Z.start<=ue+1&&oe===ce&&tt(Z.start+Z.count-1,y.width,4)===oe?Q.count=Math.max(Q.count,Z.start+Z.count-Q.start):(++fe,le[fe]=Z)}le.length=fe+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let I=0,Q=le.length;I<Q;I++){let Z=le[I],ue=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),ce=ue%y.width,Le=Math.floor(ue/y.width),Je=oe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,ce,Le,Je,ae,B,re,y.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function Dt(C,y,B){let re=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(re=n.TEXTURE_3D);let j=pt(C,y),le=y.source;t.bindTexture(re,C.__webglTexture,n.TEXTURE0+B);let fe=i.get(le);if(le.version!==fe.__version||j===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ae=st.getPrimaries(st.workingColorSpace),Ie=y.colorSpace===gi?null:st.getPrimaries(y.colorSpace),Ye=y.colorSpace===gi||ae===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let J=v(y.image,!1,s.maxTextureSize);J=Oe(y,J);let he=r.convert(y.format,y.colorSpace),I=r.convert(y.type),Q=T(y.internalFormat,he,I,y.normalized,y.colorSpace,y.isVideoTexture);ut(re,y);let Z,ue=y.mipmaps,oe=y.isVideoTexture!==!0,ce=fe.__version===void 0||j===!0,Le=le.dataReady,Je=b(y,J);if(y.isDepthTexture)Q=x(y.format===mi,y.type),ce&&(oe?t.texStorage2D(n.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,he,I,null));else if(y.isDataTexture)if(ue.length>0){oe&&ce&&t.texStorage2D(n.TEXTURE_2D,Je,Q,ue[0].width,ue[0].height);for(let ae=0,Ie=ue.length;ae<Ie;ae++)Z=ue[ae],oe?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,he,I,Z.data):t.texImage2D(n.TEXTURE_2D,ae,Q,Z.width,Z.height,0,he,I,Z.data);y.generateMipmaps=!1}else oe?(ce&&t.texStorage2D(n.TEXTURE_2D,Je,Q,J.width,J.height),Le&&Wt(y,J,he,I)):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,he,I,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){oe&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,Q,ue[0].width,ue[0].height,J.depth);for(let ae=0,Ie=ue.length;ae<Ie;ae++)if(Z=ue[ae],y.format!==Gn)if(he!==null)if(oe){if(Le)if(y.layerUpdates.size>0){let Ye=ac(Z.width,Z.height,y.format,y.type);for(let ge of y.layerUpdates){let dt=Z.data.subarray(ge*Ye/Z.data.BYTES_PER_ELEMENT,(ge+1)*Ye/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ge,Z.width,Z.height,1,he,dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,J.depth,he,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Q,Z.width,Z.height,J.depth,0,Z.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,J.depth,he,I,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Q,Z.width,Z.height,J.depth,0,he,I,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{oe&&ce&&t.texStorage2D(n.TEXTURE_2D,Je,Q,ue[0].width,ue[0].height);for(let ae=0,Ie=ue.length;ae<Ie;ae++)Z=ue[ae],y.format!==Gn?he!==null?oe?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,he,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Q,Z.width,Z.height,0,Z.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,he,I,Z.data):t.texImage2D(n.TEXTURE_2D,ae,Q,Z.width,Z.height,0,he,I,Z.data)}else if(y.isDataArrayTexture)if(oe){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,Q,J.width,J.height,J.depth),Le)if(y.layerUpdates.size>0){let ae=ac(J.width,J.height,y.format,y.type);for(let Ie of y.layerUpdates){let Ye=J.data.subarray(Ie*ae/J.data.BYTES_PER_ELEMENT,(Ie+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,J.width,J.height,1,he,I,Ye)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,he,I,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,he,I,J.data);else if(y.isData3DTexture)oe?(ce&&t.texStorage3D(n.TEXTURE_3D,Je,Q,J.width,J.height,J.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,he,I,J.data)):t.texImage3D(n.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,he,I,J.data);else if(y.isFramebufferTexture){if(ce)if(oe)t.texStorage2D(n.TEXTURE_2D,Je,Q,J.width,J.height);else{let ae=J.width,Ie=J.height;for(let Ye=0;Ye<Je;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,Q,ae,Ie,0,he,I,null),ae>>=1,Ie>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),h.add(y),ae.onpaint=Ie=>{let Ye=Ie.changedElements;for(let ge of h)Ye.includes(ge.image)&&(ge.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let Ye=n.RGBA,ge=n.RGBA,dt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,ge,dt,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(oe&&ce){let ae=$e(ue[0]);t.texStorage2D(n.TEXTURE_2D,Je,Q,ae.width,ae.height)}for(let ae=0,Ie=ue.length;ae<Ie;ae++)Z=ue[ae],oe?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,he,I,Z):t.texImage2D(n.TEXTURE_2D,ae,Q,he,I,Z);y.generateMipmaps=!1}else if(oe){if(ce){let ae=$e(J);t.texStorage2D(n.TEXTURE_2D,Je,Q,ae.width,ae.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,I,J)}else t.texImage2D(n.TEXTURE_2D,0,Q,he,I,J);A(y)&&y.mipmapsAutoUpdate===!0&&M(re),fe.__version=le.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function un(C,y,B){if(y.image.length!==6)return;let re=pt(C,y),j=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let le=i.get(j);if(j.version!==le.__version||re===!0){t.activeTexture(n.TEXTURE0+B);let fe=st.getPrimaries(st.workingColorSpace),Y=y.colorSpace===gi?null:st.getPrimaries(y.colorSpace),J=y.colorSpace===gi||fe===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let he=y.isCompressedTexture||y.image[0].isCompressedTexture,I=y.image[0]&&y.image[0].isDataTexture,Q=[];for(let ge=0;ge<6;ge++)!he&&!I?Q[ge]=v(y.image[ge],!0,s.maxCubemapSize):Q[ge]=I?y.image[ge].image:y.image[ge],Q[ge]=Oe(y,Q[ge]);let Z=Q[0],ue=r.convert(y.format,y.colorSpace),oe=r.convert(y.type),ce=T(y.internalFormat,ue,oe,y.normalized,y.colorSpace),Le=y.isVideoTexture!==!0,Je=le.__version===void 0||re===!0,ae=j.dataReady,Ie=b(y,Z);ut(n.TEXTURE_CUBE_MAP,y);let Ye;if(y.isDepthTexture){if(ce=x(y.format===mi,y.type),Je)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,Z.width,Z.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ce,Z.width,Z.height,0,ue,oe,null)}else if(he){Le&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ce,Z.width,Z.height);for(let ge=0;ge<6;ge++){Ye=Q[ge].mipmaps;for(let dt=0;dt<Ye.length;dt++){let zt=Ye[dt];y.format!==Gn?ue!==null?Le?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt,0,0,zt.width,zt.height,ue,zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt,ce,zt.width,zt.height,0,zt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt,0,0,zt.width,zt.height,ue,oe,zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt,ce,zt.width,zt.height,0,ue,oe,zt.data)}}}else{if(Ye=y.mipmaps,Le&&Je){Ye.length>0&&Ie++;let ge=$e(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ce,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(I){Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Q[ge].width,Q[ge].height,ue,oe,Q[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ce,Q[ge].width,Q[ge].height,0,ue,oe,Q[ge].data);for(let dt=0;dt<Ye.length;dt++){let Ti=Ye[dt].image[ge].image;Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt+1,0,0,Ti.width,Ti.height,ue,oe,Ti.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt+1,ce,Ti.width,Ti.height,0,ue,oe,Ti.data)}}else{Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ue,oe,Q[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ce,ue,oe,Q[ge]);for(let dt=0;dt<Ye.length;dt++){let zt=Ye[dt];Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt+1,0,0,ue,oe,zt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,dt+1,ce,ue,oe,zt.image[ge])}}}A(y)&&y.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),le.__version=j.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Ct(C,y,B,re,j,le){let fe=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),J=T(B.internalFormat,fe,Y,B.normalized,B.colorSpace),he=i.get(y),I=i.get(B);if(I.__renderTarget=y,!he.__hasExternalTextures){let Q=Math.max(1,y.width>>le),Z=Math.max(1,y.height>>le);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,le,J,Q,Z,y.depth,0,fe,Y,null):t.texImage2D(j,le,J,Q,Z,0,fe,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),me(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,j,I.__webglTexture,0,At(y)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,j,I.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $n(C,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){let re=y.depthTexture,j=re&&re.isDepthTexture?re.type:null,le=x(y.stencilBuffer,j),fe=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(y),le,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(y),le,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,le,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,C)}else{let re=y.textures;for(let j=0;j<re.length;j++){let le=re[j],fe=r.convert(le.format,le.colorSpace),Y=r.convert(le.type),J=T(le.internalFormat,fe,Y,le.normalized,le.colorSpace);me(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(y),J,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(y),J,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(C,y,B){let re=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(y.depthTexture);j.__renderTarget=y;let le=re?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||le.width!==y.width||le.height!==y.height)&&(le.width=y.width,le.height=y.height,y.depthTexture.needsUpdate=!0),re?ve(y.depthTexture,0):xe(y.depthTexture,0);let fe=j.__webglTexture,Y=At(y),J=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,he=y.depthTexture.format===mi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===hi)me(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,J,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,he,J,fe,0);else if(y.depthTexture.format===mi)me(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,J,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,he,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tn(C){let y=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),re){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,re.removeEventListener("dispose",j)};re.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=re}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let re=0;re<6;re++)kt(y.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?kt(y.__webglFramebuffer[0],C,0):kt(y.__webglFramebuffer,C,0);else if(B){y.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[re]),y.__webglDepthbuffer[re]===void 0)y.__webglDepthbuffer[re]=n.createRenderbuffer(),$n(y.__webglDepthbuffer[re],C,!1);else{let j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,le)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),$n(y.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function An(C,y,B){let re=i.get(C);y!==void 0&&Ct(re.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Tn(C)}function wn(C){let y=C.texture,B=i.get(C),re=i.get(y);C.addEventListener("dispose",D),E(C);let j=C.textures,le=C.isWebGLCubeRenderTarget===!0,fe=j.length>1;if(fe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=y.version,a.memory.textures++),le){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let J=0;J<y.mipmaps.length;J++)B.__webglFramebuffer[Y][J]=n.createFramebuffer()}else B.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)B.__webglFramebuffer[Y]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(fe)for(let Y=0,J=j.length;Y<J;Y++){let he=i.get(j[Y]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&me(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){let J=j[Y];B.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let he=r.convert(J.format,J.colorSpace),I=r.convert(J.type),Q=T(J.internalFormat,he,I,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),Z=At(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,Q,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),$n(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),ut(n.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)Ct(B.__webglFramebuffer[Y][J],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else Ct(B.__webglFramebuffer[Y],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);A(y)?M(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,J=j.length;Y<J;Y++){let he=j[Y],I=i.get(he),Q=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,I.__webglTexture),ut(Q,he),Ct(B.__webglFramebuffer,C,he,n.COLOR_ATTACHMENT0+Y,Q,0),A(he)&&M(Q)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,re.__webglTexture),ut(Y,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)Ct(B.__webglFramebuffer[J],C,y,n.COLOR_ATTACHMENT0,Y,J);else Ct(B.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,Y,0);A(y)?M(Y):y.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Tn(C)}function U(C){let y=C.textures;for(let B=0,re=y.length;B<re;B++){let j=y[B];if(A(j)&&j.mipmapsAutoUpdate===!0){let le=w(C),fe=i.get(j).__webglTexture;t.bindTexture(le,fe),M(le),t.unbindTexture()}}}let En=[];function Tt(C){if(C.samples>0){if(me(C)===!1){let y=C.textures,B=C.width,re=C.height,j=n.COLOR_BUFFER_BIT,le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(C),Y=y.length>1;if(Y)for(let he=0;he<y.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<y.length;he++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let I=i.get(y[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,B,re,0,0,B,re,j,n.NEAREST),c===!0&&(En.length=0,En.push(n.COLOR_ATTACHMENT0+he),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&En.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,En))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let he=0;he<y.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let I=i.get(y[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function At(C){return Math.min(s.maxSamples,C.samples)}function me(C){let y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ut(C){let y=a.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function Oe(C,y){let B=C.colorSpace,re=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==er&&B!==gi&&(st.getTransfer(B)===ht?(re!==Gn||j!==dn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",B)),y}function $e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=We,this.resetTextureUnits=ee,this.getTextureUnits=ie,this.setTextureUnits=Ee,this.setTexture2D=xe,this.setTexture2DArray=Te,this.setTexture3D=Fe,this.setTextureCube=ve,this.rebindTextures=An,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Tn,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=me,this.dispose=V}function e_(n,e){function t(i,s=gi){let r,a=st.getTransfer(s);if(i===dn)return n.UNSIGNED_BYTE;if(i===Ja)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ql)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$l)return n.BYTE;if(i===Wl)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===Ya)return n.INT;if(i===kn)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===Zl)return n.ALPHA;if(i===Yl)return n.RGB;if(i===Gn)return n.RGBA;if(i===hi)return n.DEPTH_COMPONENT;if(i===mi)return n.DEPTH_STENCIL;if(i===Jl)return n.RED;if(i===Qa)return n.RED_INTEGER;if(i===ki)return n.RG;if(i===ja)return n.RG_INTEGER;if(i===eo)return n.RGBA_INTEGER;if(i===Mr||i===Sr||i===Tr||i===Ar)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===to||i===no||i===io||i===so)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ro||i===ao||i===oo||i===lo||i===co||i===wr||i===ho)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ro||i===ao)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lo)return r.COMPRESSED_R11_EAC;if(i===co)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wr)return r.COMPRESSED_RG11_EAC;if(i===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uo||i===fo||i===po||i===mo||i===go||i===_o||i===xo||i===vo||i===bo||i===yo||i===Mo||i===So||i===To||i===Ao)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===po)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===So)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===To)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ao)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wo||i===Eo||i===Co)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===wo)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ro||i===Lo||i===Er||i===Po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jn({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ln(new hr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gc=class extends Zn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new mc,p={},v=t.getContextAttributes(),A=null,M=null,w=[],T=[],x=new at,b=null,E=null,L=new sn;L.viewport=new Et;let R=new sn;R.viewport=new Et;let D=[L,R],F=new $a,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xe=w[K];return xe===void 0&&(xe=new Es,w[K]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(K){let xe=w[K];return xe===void 0&&(xe=new Es,w[K]=xe),xe.getGripSpace()},this.getHand=function(K){let xe=w[K];return xe===void 0&&(xe=new Es,w[K]=xe),xe.getHandSpace()};function q(K){let xe=T.indexOf(K.inputSource);if(xe===-1)return;let Te=w[xe];Te!==void 0&&(Te.update(K.inputSource,K.frame,l||a),Te.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",se);for(let K=0;K<w.length;K++){let xe=T[K];xe!==null&&(T[K]=null,w[K].disconnect(xe))}P=null,V=null,m.reset();for(let K in p)delete p[K];if(e.setRenderTarget(A),f=null,d=null,h=null,s=null,M=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),E!==null){let K=E.camera;K.fov=E.fov,K.zoom=E.zoom,K.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",se),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Fe=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=v.stencil?mi:hi,Fe=v.stencil?ts:kn);let qe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new vn(d.textureWidth,d.textureHeight,{format:Gn,type:dn,depthTexture:new fi(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new vn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(K){for(let xe=0;xe<K.removed.length;xe++){let Te=K.removed[xe],Fe=T.indexOf(Te);Fe>=0&&(T[Fe]=null,w[Fe].disconnect(Te))}for(let xe=0;xe<K.added.length;xe++){let Te=K.added[xe],Fe=T.indexOf(Te);if(Fe===-1){for(let qe=0;qe<w.length;qe++)if(qe>=T.length){T.push(Te),Fe=qe;break}else if(T[qe]===null){T[qe]=Te,Fe=qe;break}if(Fe===-1)break}let ve=w[Fe];ve&&ve.connect(Te)}}function X(K,xe){xe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let xe=K.near,Te=K.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),F.near=R.near=L.near=xe,F.far=R.far=L.far=Te,(P!==F.near||V!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,V=F.far),F.layers.mask=K.layers.mask|6,L.layers.mask=F.layers.mask&-5,R.layers.mask=F.layers.mask&-3;let Fe=K.parent,ve=F.cameras;X(F,Fe);for(let qe=0;qe<ve.length;qe++)X(ve[qe],Fe);F.projectionMatrix.copy(L.projectionMatrix),F.projectionMatrixInverse.copy(L.projectionMatrixInverse),E===null&&K.isPerspectiveCamera&&(E={camera:K,fov:K.fov,zoom:K.zoom}),ee(K,F,Fe)};function ee(K,xe,Te){Te===null?K.matrix.copy(xe.matrixWorld):(K.matrix.copy(Te.matrixWorld),K.matrix.invert(),K.matrix.multiply(xe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xe.projectionMatrix),K.projectionMatrixInverse.copy(xe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ma*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(K){return p[K]};let ie=null;function Ee(K,xe){if(u=xe.getViewerPose(l||a),g=xe,u!==null){let Te=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Fe=!1;Te.length!==F.cameras.length&&(F.cameras.length=0,Fe=!0);for(let Be=0;Be<Te.length;Be++){let ut=Te[Be],pt=null;if(f!==null)pt=f.getViewport(ut);else{let Wt=h.getViewSubImage(d,ut);pt=Wt.viewport,Be===0&&(e.setRenderTargetTextures(M,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(M))}let tt=D[Be];tt===void 0&&(tt=new sn,tt.layers.enable(Be),tt.viewport=new Et,D[Be]=tt),tt.matrix.fromArray(ut.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ut.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(pt.x,pt.y,pt.width,pt.height),Be===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Fe===!0&&F.cameras.push(tt)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let Be=h.getDepthInformation(Te[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Be=0;Be<Te.length;Be++){let ut=Te[Be].camera;if(ut){let pt=p[ut];pt||(pt=new cr,p[ut]=pt);let tt=h.getCameraImage(ut);pt.sourceTexture=tt}}}}for(let Te=0;Te<w.length;Te++){let Fe=T[Te],ve=w[Te];Fe!==null&&ve!==void 0&&ve.update(Fe,xe,l||a)}ie&&ie(K,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),g=null}let We=new Iu;We.setAnimationLoop(Ee),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},i_=new wt,Gu=new Ge;Gu.set(-1,0,0,0,1,0,0,0,1);function s_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ic(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,A,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),A=v.envMap,M=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r_(n,e,t,i){let s={},r={};function a(v,A){let M=A.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,A){let M=s[v.id];M===void 0&&(g(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",m));let w=A.program;i.updateUBOMapping(v,w);let T=e.render.frame;r[v.id]!==T&&(l(v),r[v.id]=T)}function c(v){let A=n.createBuffer(),M=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(v){let A=s[v.id],M=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,x=M.length;T<x;T++){let b=M[T];if(Array.isArray(b))for(let E=0,L=b.length;E<L;E++)u(b[E],T,E,w);else u(b,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,A,M,w){if(d(v,A,M,w)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let E=0;E<x.length;E++){let L=x[E],R=_(L,!0);h(L,v.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function h(v,A,M){typeof v=="number"||typeof v=="boolean"?A[M]=v:v.isMatrix3?(A[M]=v.elements[0],A[M+1]=v.elements[1],A[M+2]=v.elements[2],A[M+3]=0,A[M+4]=v.elements[3],A[M+5]=v.elements[4],A[M+6]=v.elements[5],A[M+7]=0,A[M+8]=v.elements[6],A[M+9]=v.elements[7],A[M+10]=v.elements[8],A[M+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-M),M):v.toArray(A,M)}function d(v,A,M,w){let T=v.value,x=A+"_"+M;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);let b=w[x],E=!1;for(let L=0;L<T.length;L++)f(T[L],b,L)===!0&&(E=!0);return E}return f(T,w,x)}function f(v,A,M){if(A[M]===void 0)return typeof v=="number"||typeof v=="boolean"?A[M]=v:ArrayBuffer.isView(v)?A[M]=v.slice():A[M]=v.clone(),!0;{let w=A[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return A[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let A=v.uniforms,M=0,w=16;for(let x=0,b=A.length;x<b;x++){let E=Array.isArray(A[x])?A[x]:[A[x]];for(let L=0,R=E.length;L<R;L++){let D=E[L],F=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(A[x])||Array.isArray(D.value),V=M;for(let H=0,se=F.length;H<se;H++){let X=F[H],ee=_(X,P),ie=M%w,Ee=ie%ee.boundary,We=ie+Ee;M+=Ee,We!==0&&w-We<ee.storage&&(M+=w-We),H===0&&(V=M),M+=ee.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((M-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}let T=M%w;return T>0&&(M+=w-T),v.__size=M,v.__cache={},this}function _(v,A){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let A=v.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function o_(){return jn===null&&(jn=new Ca(a_,16,16,ki,Vn),jn.name="DFG_LUT",jn.minFilter=an,jn.magFilter=an,jn.wrapS=Xn,jn.wrapT=Xn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var Fo=class{constructor(e={}){let{canvas:t=nu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([eo,ja,Qa]),p=new Set([dn,kn,Us,ts,Ja,Ka]),v=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,T=null,x=[],b=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,R=!1,D=null,F=null,P=null,V=null;this._outputColorSpace=Qt;let q=0,H=0,se=null,X=-1,ee=null,ie=new Et,Ee=new Et,We=null,K=new et(0),xe=0,Te=t.width,Fe=t.height,ve=1,qe=null,Pt=null,Be=new Et(0,0,Te,Fe),ut=new Et(0,0,Te,Fe),pt=!1,tt=new Di,Wt=new Ra,Dt=!1,un=!1,Ct=new wt,$n=new $,kt=new Et,Tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function wn(){return se===null?ve:1}let U=i;function En(S,N){return t.getContext(S,N)}let Tt,At,me,Ut,Oe,$e,C,y,B,re,j,le,fe,Y,J,he,I,Q,Z,ue,oe,ce,Le;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){let N="webgl2";if(U=En(N,S),U===null)throw En(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(S){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ze("WebGLRenderer: "+S.message),S}function Je(){Tt=new x0(U),Tt.init(),oe=new e_(U,Tt),At=new o0(U,Tt,e,oe),me=new Qg(U,Tt),At.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),F=U.createFramebuffer(),P=U.createFramebuffer(),V=U.createFramebuffer(),Ut=new y0(U),Oe=new Bg,$e=new jg(U,Tt,me,Oe,At,oe,Ut),C=new _0(L),y=new Sf(U),ce=new r0(U,y),B=new v0(U,y,Ut,ce),re=new S0(U,B,y,ce,Ut),Q=new M0(U,At,$e),J=new l0(Oe),j=new Og(L,C,Tt,At,ce,J),le=new s_(L,Oe),fe=new zg,Y=new Xg(Tt),I=new s0(L,C,me,re,g,c),he=new Kg(L,re,At),Le=new r_(U,Ut,At,me),Z=new a0(U,Tt,Ut),ue=new b0(U,Tt,Ut),Ut.programs=j.programs,L.capabilities=At,L.extensions=Tt,L.properties=Oe,L.renderLists=fe,L.shadowMap=he,L.state=me,L.info=Ut}_!==dn&&(E=new A0(_,t.width,t.height,o,s,r));let ae=new gc(L,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Tt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Tt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(S){S!==void 0&&(ve=S,this.setSize(Te,Fe,!1))},this.getSize=function(S){return S.set(Te,Fe)},this.setSize=function(S,N,W=!0){if(ae.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=S,Fe=N,t.width=Math.floor(S*ve),t.height=Math.floor(N*ve),W===!0&&(t.style.width=S+"px",t.style.height=N+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Te*ve,Fe*ve).floor()},this.setDrawingBufferSize=function(S,N,W){Te=S,Fe=N,ve=W,t.width=Math.floor(S*W),t.height=Math.floor(N*W),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(_===dn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ie)},this.getViewport=function(S){return S.copy(Be)},this.setViewport=function(S,N,W,O){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,N,W,O),me.viewport(ie.copy(Be).multiplyScalar(wn()).round())},this.getScissor=function(S){return S.copy(ut)},this.setScissor=function(S,N,W,O){S.isVector4?ut.set(S.x,S.y,S.z,S.w):ut.set(S,N,W,O),me.scissor(Ee.copy(ut).multiplyScalar(wn()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(S){me.setScissorTest(pt=S)},this.setOpaqueSort=function(S){qe=S},this.setTransparentSort=function(S){Pt=S},this.getClearColor=function(S){return S.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let O=0;if(S){let z=!1;if(se!==null){let pe=se.texture.format;z=m.has(pe)}if(z){let pe=se.texture.type,Se=p.has(pe),de=I.getClearColor(),be=I.getClearAlpha(),Ce=de.r,Xe=de.g,nt=de.b;Se?(v[0]=Ce,v[1]=Xe,v[2]=nt,v[3]=be,U.clearBufferuiv(U.COLOR,0,v)):(A[0]=Ce,A[1]=Xe,A[2]=nt,A[3]=be,U.clearBufferiv(U.COLOR,0,A))}else O|=U.COLOR_BUFFER_BIT}N&&(O|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&U.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),I.dispose(),fe.dispose(),Y.dispose(),$e.dispose(),Oe.dispose(),C.dispose(),re.dispose(),B.dispose(),ce.dispose(),Le.dispose(),j.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Hc),ae.removeEventListener("sessionend",$c),$i.stop()};function Ie(S){S.preventDefault(),tc("WebGLRenderer: Context Lost."),R=!0}function Ye(){tc("WebGLRenderer: Context Restored."),R=!1;let S=Ut.autoReset,N=he.enabled,W=he.autoUpdate,O=he.needsUpdate,z=he.type;Je(),Ut.autoReset=S,he.enabled=N,he.autoUpdate=W,he.needsUpdate=O,he.type=z}function ge(S){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function dt(S){let N=S.target;N.removeEventListener("dispose",dt),zt(N)}function zt(S){Ti(S),Oe.remove(S)}function Ti(S){let N=Oe.get(S).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,O,z,pe){N===null&&(N=Tn);let Se=z.isMesh&&z.matrixWorld.determinantAffine()<0,de=Ud(S,N,W,O,z);me.setMaterial(O,Se);let be=W.index,Ce=1;if(O.wireframe===!0){if(be=B.getWireframeAttribute(W),be===void 0)return;Ce=2}let Xe=W.drawRange,nt=W.attributes.position,Ae=Xe.start*Ce,it=(Xe.start+Xe.count)*Ce;pe!==null&&(Ae=Math.max(Ae,pe.start*Ce),it=Math.min(it,(pe.start+pe.count)*Ce)),be!==null?(Ae=Math.max(Ae,0),it=Math.min(it,be.count)):nt!=null&&(Ae=Math.max(Ae,0),it=Math.min(it,nt.count));let It=it-Ae;if(It<0||It===1/0)return;ce.setup(z,O,de,W,be);let xt,mt=Z;if(be!==null&&(xt=y.get(be),mt=ue,mt.setIndex(xt)),z.isMesh)O.wireframe===!0?(me.setLineWidth(O.wireframeLinewidth*wn()),mt.setMode(U.LINES)):mt.setMode(U.TRIANGLES);else if(z.isLine){let Zt=O.linewidth;Zt===void 0&&(Zt=1),me.setLineWidth(Zt*wn()),z.isLineSegments?mt.setMode(U.LINES):z.isLineLoop?mt.setMode(U.LINE_LOOP):mt.setMode(U.LINE_STRIP)}else z.isPoints?mt.setMode(U.POINTS):z.isSprite&&mt.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))mt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Zt=z._multiDrawStarts,we=z._multiDrawCounts,nn=z._multiDrawCount,ct=be?y.get(be).bytesPerElement:1,Wi=Oe.get(O).currentProgram.getUniforms();for(let Yt=0;Yt<nn;Yt++)Wi.setValue(U,"_gl_DrawID",Yt),mt.render(Zt[Yt]/ct,we[Yt])}else if(z.isInstancedMesh)mt.renderInstances(Ae,It,z.count);else if(W.isInstancedBufferGeometry){let Zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,Zt);mt.renderInstances(Ae,It,we)}else mt.render(Ae,It)};function Gc(S,N,W,O){D!==null&&S.isNodeMaterial&&D.setObject(O,S),Dt===!0&&J.setState(S,W,!1),S.transparent===!0&&S.side===Kn&&S.forceSinglePass===!1?(S.side=cn,S.needsUpdate=!0,qs(S,N,O),S.side=Bi,S.needsUpdate=!0,qs(S,N,O),S.side=Kn):qs(S,N,O)}this.compile=function(S,N,W=null){W===null&&(W=S),D!==null&&D.renderStart(S,N,W),T=Y.get(W),T.init(N),b.push(T),W.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),S!==W&&S.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),un=this.localClippingEnabled,Dt=J.init(this.clippingPlanes,un),Dt===!0&&J.setGlobalState(this.clippingPlanes,N),D!==null&&he.render(T.state.shadowsArray,W,N);let O=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let de=pe[Se];Gc(de,W,N,z),O.add(de)}else Gc(pe,W,N,z),O.add(pe)}),T=b.pop(),D!==null&&D.renderEnd(),O},this.compileAsync=function(S,N,W=null){let O=this.compile(S,N,W);return new Promise(z=>{function pe(){if(O.forEach(function(Se){let be=Oe.get(Se).currentProgram;(be===void 0||be.isReady())&&O.delete(Se)}),O.size===0){z(S);return}setTimeout(pe,10)}Tt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let jo=null;function Nd(S){jo&&jo(S)}function Hc(){$i.stop()}function $c(){$i.start()}let $i=new Iu;$i.setAnimationLoop(Nd),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(S){jo=S,ae.setAnimationLoop(S),S===null?$i.stop():$i.start()},ae.addEventListener("sessionstart",Hc),ae.addEventListener("sessionend",$c),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(S,N);let W=ae.enabled===!0&&ae.isPresenting===!0,O=E!==null&&(se===null||W)&&E.begin(L,se);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(L,S,N,se),T=Y.get(S,b.length),T.init(N),T.state.textureUnits=$e.getTextureUnits(),b.push(T),Ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Wt.setFromArrayCamera(N):tt.setFromProjectionMatrix(Ct,Rn,N.reversedDepth),un=this.localClippingEnabled,Dt=J.init(this.clippingPlanes,un),w=fe.get(S,x.length),w.init(),x.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Se=L.xr.getDepthSensingMesh();Se!==null&&el(Se,N,-1/0,L.sortObjects)}el(S,N,0,L.sortObjects),w.finish(),D!==null&&D.updateLights(T.state.lightsArray),L.sortObjects===!0&&w.sort(qe,Pt),An=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,An&&I.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&J.beginShadows();let z=T.state.shadowsArray;if(he.render(z,S,N),Dt===!0&&J.endShadows(),(O&&E.hasRenderPass())===!1){let Se=w.opaque,de=w.transmissive;if(T.setupLights(),N.isArrayCamera){let be=N.cameras;if(de.length>0)for(let Ce=0,Xe=be.length;Ce<Xe;Ce++){let nt=be[Ce];Xc(Se,de,S,nt)}An&&I.render(S);for(let Ce=0,Xe=be.length;Ce<Xe;Ce++){let nt=be[Ce];Wc(w,S,nt,nt.viewport)}}else de.length>0&&Xc(Se,de,S,N),An&&I.render(S),Wc(w,S,N)}se!==null&&H===0&&($e.updateMultisampleRenderTarget(se),$e.updateRenderTargetMipmap(se)),O&&E.end(L),S.isScene===!0&&S.onAfterRender(L,S,N),ce.resetDefaultState(),X=-1,ee=null,b.pop(),b.length>0?(T=b[b.length-1],$e.setTextureUnits(T.state.textureUnits),Dt===!0&&J.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,D!==null&&D.renderEnd()};function el(S,N,W,O){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Se=N.isArrayCamera?Wt:tt;if(!S.frustumCulled||S.intersectsFrustum(Se)){O&&kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ct);let de=re.update(S),be=S.material;be.visible&&w.push(S,de,be,W,kt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Se=N.isArrayCamera?Wt:tt;if(!S.frustumCulled||S.intersectsFrustum(Se)){let de=re.update(S),be=S.material;if(O&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),kt.copy(S.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),kt.copy(de.boundingSphere.center)),kt.applyMatrix4(S.matrixWorld).applyMatrix4(Ct)),Array.isArray(be)){let Ce=de.groups;for(let Xe=0,nt=Ce.length;Xe<nt;Xe++){let Ae=Ce[Xe],it=be[Ae.materialIndex];it&&it.visible&&w.push(S,de,it,W,kt.z,Ae,N)}}else be.visible&&w.push(S,de,be,W,kt.z,null,N)}}}let pe=S.children;for(let Se=0,de=pe.length;Se<de;Se++)el(pe[Se],N,W,O)}function Wc(S,N,W,O){let{opaque:z,transmissive:pe,transparent:Se}=S;T.setupLightsView(W),Dt===!0&&J.setGlobalState(L.clippingPlanes,W),O&&me.viewport(ie.copy(O)),z.length>0&&Vr(z,N,W),pe.length>0&&Vr(pe,N,W),Se.length>0&&Vr(Se,N,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Xc(S,N,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){let Ae=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new vn(1,1,{generateMipmaps:!0,type:Ae?Vn:dn,minFilter:pi,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let pe=T.state.transmissionRenderTarget[O.id],Se=O.viewport||ie;pe.setSize(Se.z*L.transmissionResolutionScale,Se.w*L.transmissionResolutionScale);let de=L.getRenderTarget(),be=L.getActiveCubeFace(),Ce=L.getActiveMipmapLevel();L.setRenderTarget(pe),L.getClearColor(K),xe=L.getClearAlpha(),xe<1&&L.setClearColor(16777215,.5),L.clear(),An&&I.render(W);let Xe=L.toneMapping;L.toneMapping=Qn;let nt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),Dt===!0&&J.setGlobalState(L.clippingPlanes,O),Vr(S,W,O),$e.updateMultisampleRenderTarget(pe),$e.updateRenderTargetMipmap(pe),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let it=0,It=N.length;it<It;it++){let xt=N[it],{object:mt,geometry:Zt,material:we,group:nn}=xt;if(we.side===Kn&&mt.layers.test(O.layers)){let ct=we.side;we.side=cn,we.needsUpdate=!0,qc(mt,W,O,Zt,we,nn),we.side=ct,we.needsUpdate=!0,Ae=!0}}Ae===!0&&($e.updateMultisampleRenderTarget(pe),$e.updateRenderTargetMipmap(pe))}L.setRenderTarget(de,be,Ce),L.setClearColor(K,xe),nt!==void 0&&(O.viewport=nt),L.toneMapping=Xe}function Vr(S,N,W){let O=N.isScene===!0?N.overrideMaterial:null;for(let z=0,pe=S.length;z<pe;z++){let Se=S[z],{object:de,geometry:be,group:Ce}=Se,Xe=Se.material;Xe.allowOverride===!0&&O!==null&&(Xe=O),de.layers.test(W.layers)&&qc(de,N,W,be,Xe,Ce)}}function qc(S,N,W,O,z,pe){D!==null&&z.isNodeMaterial&&D.setObject(S,z),S.onBeforeRender(L,N,W,O,z,pe),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(L,N,W,O,S,pe),z.transparent===!0&&z.side===Kn&&z.forceSinglePass===!1?(z.side=cn,z.needsUpdate=!0,L.renderBufferDirect(W,N,O,z,S,pe),z.side=Bi,z.needsUpdate=!0,L.renderBufferDirect(W,N,O,z,S,pe),z.side=Kn):L.renderBufferDirect(W,N,O,z,S,pe),S.onAfterRender(L,N,W,O,z,pe)}function Zc(S){let N=0;for(let W of S)W.texture!==null&&N++;return N}function qs(S,N,W){N.isScene!==!0&&(N=Tn);let O=Oe.get(S),z=T.state.lights,pe=T.state.shadowsArray,Se=z.state.version,de=j.getParameters(S,z.state,pe,N,W,T.state.lightProbeGridArray),be=j.getProgramCacheKey(de),Ce=O.programs;O.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,O.fog=N.fog;let Xe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;O.envMap=C.get(S.envMap||O.environment,Xe),O.envMapRotation=O.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ce===void 0&&(S.addEventListener("dispose",dt),Ce=new Map,O.programs=Ce,O.programVariants=new Map);let nt=Ce.get(be);if(nt!==void 0){if(O.currentProgram===nt&&O.lightsStateVersion===Se)return Jc(S,de),nt}else de.uniforms=j.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,W,de),S.onBeforeCompile(de,L),nt=j.acquireProgram(de,be),Ce.set(be,nt),O.uniforms=de.uniforms;let Ae=O.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ae.clippingPlanes=J.uniform),Jc(S,de),O.needsLights=Od(S),O.lightsStateVersion=Se,O.needsLights&&(Ae.ambientLightColor.value=z.state.ambient,Ae.lightProbe.value=z.state.probe,Ae.sunLights.value=z.state.sun,Ae.sunLightShadows.value=z.state.sunShadow,Ae.directionalLights.value=z.state.directional,Ae.directionalLightShadows.value=z.state.directionalShadow,Ae.spotLights.value=z.state.spot,Ae.spotLightShadows.value=z.state.spotShadow,Ae.rectAreaLights.value=z.state.rectArea,Ae.ltc_1.value=z.state.rectAreaLTC1,Ae.ltc_2.value=z.state.rectAreaLTC2,Ae.pointLights.value=z.state.point,Ae.pointLightShadows.value=z.state.pointShadow,Ae.hemisphereLights.value=z.state.hemi,Ae.sunShadowMatrix.value=z.state.sunShadowMatrix,Ae.sunShadowCascade.value=z.state.sunShadowCascade,Ae.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ae.spotLightMatrix.value=z.state.spotLightMatrix,Ae.spotLightMap.value=z.state.spotLightMap,Ae.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Zc(T.state.lightProbeGridArray),O.currentProgram=nt,O.uniformsList=null,nt}function Dd(S,N,W,O,z){let pe=Oe.get(S),Se=pe.currentProgram.id+","+O+","+z,de=pe.programVariants.get(Se);return de===void 0?(de=qs(S,N,W),pe.programVariants.set(Se,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=O,pe.toneMapping=z),de}function Yc(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Fs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Jc(S,N){let W=Oe.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Ud(S,N,W,O,z){N.isScene!==!0&&(N=Tn),$e.resetTextureUnits();let pe=N.fog,Se=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?N.environment:null,de=se===null?L.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:st.workingColorSpace,be=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ce=C.get(O.envMap||Se,be),Xe=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,nt=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ae=!!W.morphAttributes.position,it=!!W.morphAttributes.normal,It=!!W.morphAttributes.color,xt=Qn;O.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(xt=L.toneMapping);let mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Zt=mt!==void 0?mt.length:0,we=Oe.get(O),nn=T.state.lights;if(Dt===!0&&(un===!0||S!==ee)){let Rt=S===ee&&O.id===X;J.setState(O,S,Rt)}let ct=!1,Wi=!1;O.version===we.__version?we.needsLights&&we.lightsStateVersion!==nn.state.version||z.isBatchedMesh&&we.batching===!1||!z.isBatchedMesh&&we.batching===!0||z.isBatchedMesh&&we.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&we.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&we.instancing===!1||!z.isInstancedMesh&&we.instancing===!0||z.isSkinnedMesh&&we.skinning===!1||!z.isSkinnedMesh&&we.skinning===!0||z.isInstancedMesh&&we.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&we.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&we.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&we.instancingMorph===!1&&z.morphTexture!==null||we.envMap!==Ce||O.fog===!0&&we.fog!==pe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==J.numPlanes||we.numIntersection!==J.numIntersection)||we.vertexAlphas!==Xe||we.vertexTangents!==nt||we.morphTargets!==Ae||we.morphNormals!==it||we.morphColors!==It||we.morphTargetsCount!==Zt||we.numLightProbeGrids!==Zc(T.state.lightProbeGridArray)?ct=!0:(we.outputColorSpace!==de||we.toneMapping!==xt)&&(Wi=!0):(ct=!0,we.__version=O.version);let Yt=we.currentProgram;(ct===!0||Wi===!0)&&(Yt=Wi===!0?Dd(O,N,z,de,xt):qs(O,N,z),D&&O.isNodeMaterial&&D.onUpdateProgram(O,Yt,we));let Gr=!1,Ai=!1,Xi=!1,lt=Yt.getUniforms(),Xt=we.uniforms;if(me.useProgram(Yt.program)&&(Gr=!0,Ai=!0,Xi=!0),O.id!==X&&(X=O.id,Ai=!0),Gr||ee!==S){me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),lt.setValue(U,"projectionMatrix",S.projectionMatrix),lt.setValue(U,"viewMatrix",S.matrixWorldInverse);let Vt=lt.map.cameraPosition;Vt!==void 0&&Vt.setValue(U,$n.setFromMatrixPosition(S.matrixWorld)),At.logarithmicDepthBuffer&&lt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&lt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,Ai=!0,Xi=!0)}if(we.needsLights&&(nn.state.sunShadowMap.length>0&&lt.setValue(U,"sunShadowMap",nn.state.sunShadowMap,$e),nn.state.directionalShadowMap.length>0&&lt.setValue(U,"directionalShadowMap",nn.state.directionalShadowMap,$e),nn.state.spotShadowMap.length>0&&lt.setValue(U,"spotShadowMap",nn.state.spotShadowMap,$e),nn.state.pointShadowMap.length>0&&lt.setValue(U,"pointShadowMap",nn.state.pointShadowMap,$e)),z.isSkinnedMesh){lt.setOptional(U,z,"bindMatrix"),lt.setOptional(U,z,"bindMatrixInverse");let Rt=z.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),lt.setValue(U,"boneTexture",Rt.boneTexture,$e))}z.isBatchedMesh&&(lt.setOptional(U,z,"batchingTexture"),lt.setValue(U,"batchingTexture",z._matricesTexture,$e),lt.setOptional(U,z,"batchingIdTexture"),lt.setValue(U,"batchingIdTexture",z._indirectTexture,$e),lt.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&lt.setValue(U,"batchingColorTexture",z._colorsTexture,$e));let Dn=W.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Q.update(z,W,Yt),(Ai||we.receiveShadow!==z.receiveShadow)&&(we.receiveShadow=z.receiveShadow,lt.setValue(U,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&N.environment!==null&&(Xt.envMapIntensity.value=N.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=o_()),Ai){if(lt.setValue(U,"toneMappingExposure",L.toneMappingExposure),we.needsLights&&Fd(Xt,Xi),pe&&O.fog===!0&&le.refreshFogUniforms(Xt,pe),le.refreshMaterialUniforms(Xt,O,ve,Fe,T.state.transmissionRenderTarget[S.id]),we.needsLights&&we.numLightProbeGrids>0){let Rt=M,Vt=0;for(let ii of T.state.lightProbeGridArray)ii.texture!==null&&(Rt.textures[Vt]=ii.texture,Rt.min[Vt]=ii.boundingBox.min,Rt.max[Vt]=ii.boundingBox.max,Rt.resolution[Vt]=ii.resolution,Vt++);for(let ii in Rt)Rt[ii].length=Vt;Xt.probesSH.value=Rt.textures,Xt.probesMin.value=Rt.min,Xt.probesMax.value=Rt.max,Xt.probesResolution.value=Rt.resolution}Fs.upload(U,Yc(we),Xt,$e)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Fs.upload(U,Yc(we),Xt,$e),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&lt.setValue(U,"center",z.center),lt.setValue(U,"modelViewMatrix",z.modelViewMatrix),lt.setValue(U,"normalMatrix",z.normalMatrix),lt.setValue(U,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let Rt=O.uniformsGroups;for(let Vt=0,ii=Rt.length;Vt<ii;Vt++){let Qc=Rt[Vt];Le.update(Qc,Yt),Le.bind(Qc,Yt)}}return Yt}function Fd(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Od(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(S,N,W){let O=Oe.get(S);O.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Oe.get(S.texture).__webglTexture=N,Oe.get(S.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=Oe.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){se=S,q=N,H=W;let O=null,z=!1,pe=!1;if(S){let de=Oe.get(S);if(de.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),ie.copy(S.viewport),Ee.copy(S.scissor),We=S.scissorTest,me.viewport(ie),me.scissor(Ee),me.setScissorTest(We),X=-1;return}else if(de.__webglFramebuffer===void 0)$e.setupRenderTarget(S);else if(de.__hasExternalTextures)$e.rebindTextures(S,Oe.get(S.texture).__webglTexture,Oe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Xe=S.depthTexture;if(de.__boundDepthTexture!==Xe){if(Xe!==null&&Oe.has(Xe)&&(S.width!==Xe.image.width||S.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(S)}}let be=S.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);let Ce=Oe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ce[N])?O=Ce[N][W]:O=Ce[N],z=!0):S.samples>0&&$e.useMultisampledRTT(S)===!1?O=Oe.get(S).__webglMultisampledFramebuffer:Array.isArray(Ce)?O=Ce[W]:O=Ce,ie.copy(S.viewport),Ee.copy(S.scissor),We=S.scissorTest}else ie.copy(Be).multiplyScalar(ve).floor(),Ee.copy(ut).multiplyScalar(ve).floor(),We=pt;if(W!==0&&(O=F),me.bindFramebuffer(U.FRAMEBUFFER,O)&&me.drawBuffers(S,O),me.viewport(ie),me.scissor(Ee),me.setScissorTest(We),z){let de=Oe.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,W)}else if(pe){let de=N;for(let be=0;be<S.textures.length;be++){let Ce=Oe.get(S.textures[be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+be,Ce.__webglTexture,W,de)}}else if(S!==null&&W!==0){let de=Oe.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,W)}X=-1};function Kc(S){let N=Oe.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=At.textureFormatReadable(S.format),N.__typeReadable=At.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,O,z,pe,Se,de=0){if(!(S&&S.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se],Array.isArray(be)&&(be=be[0])),be){me.bindFramebuffer(U.FRAMEBUFFER,be);try{let Ce=S.textures[de],Xe=Ce.format,nt=Ce.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Ae=Kc(Ce);if(Ae.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-O&&W>=0&&W<=S.height-z&&U.readPixels(N,W,O,z,oe.convert(Xe),oe.convert(nt),pe)}finally{let Ce=se!==null?Oe.get(se).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,O,z,pe,Se,de=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se],Array.isArray(be)&&(be=be[0])),be)if(N>=0&&N<=S.width-O&&W>=0&&W<=S.height-z){me.bindFramebuffer(U.FRAMEBUFFER,be);let Ce=S.textures[de],Xe=Ce.format,nt=Ce.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Ae=Kc(Ce);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,it),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(N,W,O,z,oe.convert(Xe),oe.convert(nt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let It=se!==null?Oe.get(se).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,It);let xt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await su(U,xt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,it),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(it),U.deleteSync(xt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let O=Math.pow(2,-W),z=Math.floor(S.image.width*O),pe=Math.floor(S.image.height*O),Se=N!==null?N.x:0,de=N!==null?N.y:0;$e.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Se,de,z,pe),me.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,O=null,z=0,pe=0){let Se,de,be,Ce,Xe,nt,Ae,it,It,xt=S.isCompressedTexture?S.mipmaps[pe]:S.image;if(W!==null)Se=W.max.x-W.min.x,de=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Ce=W.min.x,Xe=W.min.y,nt=W.isBox3?W.min.z:0;else{let lt=Math.pow(2,-z);Se=Math.floor(xt.width*lt),de=Math.floor(xt.height*lt),S.isDataArrayTexture?be=xt.depth:S.isData3DTexture?be=Math.floor(xt.depth*lt):be=1,Ce=0,Xe=0,nt=0}O!==null?(Ae=O.x,it=O.y,It=O.z):(Ae=0,it=0,It=0);let mt=oe.convert(N.format),Zt=oe.convert(N.type),we;N.isData3DTexture?($e.setTexture3D(N,0),we=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($e.setTexture2DArray(N,0),we=U.TEXTURE_2D_ARRAY):($e.setTexture2D(N,0),we=U.TEXTURE_2D),me.activeTexture(U.TEXTURE0),me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),me.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let nn=me.getParameter(U.UNPACK_ROW_LENGTH),ct=me.getParameter(U.UNPACK_IMAGE_HEIGHT),Wi=me.getParameter(U.UNPACK_SKIP_PIXELS),Yt=me.getParameter(U.UNPACK_SKIP_ROWS),Gr=me.getParameter(U.UNPACK_SKIP_IMAGES);me.pixelStorei(U.UNPACK_ROW_LENGTH,xt.width),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt.height),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Ce),me.pixelStorei(U.UNPACK_SKIP_ROWS,Xe),me.pixelStorei(U.UNPACK_SKIP_IMAGES,nt);let Ai=S.isDataArrayTexture||S.isData3DTexture,Xi=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let lt=Oe.get(S),Xt=Oe.get(N),Dn=Oe.get(lt.__renderTarget),Rt=Oe.get(Xt.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,Dn.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Vt=0;Vt<be;Vt++)Ai&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(S).__webglTexture,z,nt+Vt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(N).__webglTexture,pe,It+Vt)),U.blitFramebuffer(Ce,Xe,Ce+Se,Xe+de,Ae,it,Ae+Se,it+de,U.DEPTH_BUFFER_BIT,U.NEAREST);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||Oe.has(S)){let lt=Oe.get(S),Xt=Oe.get(N);me.bindFramebuffer(U.READ_FRAMEBUFFER,P),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Dn=0;Dn<be;Dn++)Ai?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.__webglTexture,z,nt+Dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,lt.__webglTexture,z),Xi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.__webglTexture,pe,It+Dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xt.__webglTexture,pe),z!==0?U.blitFramebuffer(Ce,Xe,Ce+Se,Xe+de,Ae,it,Ae+Se,it+de,U.COLOR_BUFFER_BIT,U.NEAREST):Xi?U.copyTexSubImage3D(we,pe,Ae,it,It+Dn,Ce,Xe,Se,de):U.copyTexSubImage2D(we,pe,Ae,it,Ce,Xe,Se,de);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Xi?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(we,pe,Ae,it,It,Se,de,be,mt,Zt,xt.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(we,pe,Ae,it,It,Se,de,be,mt,xt.data):U.texSubImage3D(we,pe,Ae,it,It,Se,de,be,mt,Zt,xt):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,Ae,it,Se,de,mt,Zt,xt.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,Ae,it,xt.width,xt.height,mt,xt.data):U.texSubImage2D(U.TEXTURE_2D,pe,Ae,it,Se,de,mt,Zt,xt);me.pixelStorei(U.UNPACK_ROW_LENGTH,nn),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Wi),me.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),me.pixelStorei(U.UNPACK_SKIP_IMAGES,Gr),pe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(we),me.unbindTexture()},this.initRenderTarget=function(S){Oe.get(S).__webglFramebuffer===void 0&&$e.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?$e.setTextureCube(S,0):S.isData3DTexture?$e.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?$e.setTexture2DArray(S,0):$e.setTexture2D(S,0),me.unbindTexture()},this.resetState=function(){q=0,H=0,se=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Qe=Math.PI/180,ti=180/Math.PI,ne=(n,e)=>Math.floor(n+Math.random()*(e-n+1));var ye=n=>n[Math.floor(Math.random()*n.length)],He=n=>Math.random()<n,Bs=(n,e,t)=>Math.max(e,Math.min(t,n)),_c=(n,e,t)=>n+(e-n)*t,_i=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Hu=n=>n<=0?0:n>=1?1:1-Math.pow(1-n,3),De=n=>(n%360+360)%360,xi=n=>(n=De(n),n>180?n-360:n),ko=(n,e)=>Math.abs(xi(n-e)),Lt=n=>Math.cos(n*Qe),ks=n=>Math.sin(n*Qe);var vi=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function k(n,e=0){if(!isFinite(n))return"\u2014";let t=n<0,i=Math.abs(n).toFixed(e),[s,r]=i.split(".");return s=s.replace(/\B(?=(\d{3})+(?!\d))/g,"\u202F"),(t?"\u2212":"")+s+(r?","+r:"")}function Re(n,e=2){let t=k(n,e);return t.includes(",")&&(t=t.replace(/0+$/,"").replace(/,$/,"")),t}var te=n=>String(Math.round(De(n))%360).padStart(3,"0")+"\xB0";function Pe(n,e=1,t=!1){let i=Math.abs(n),s=Math.floor(i/60+1e-9),a=(i-s*60).toFixed(e);parseFloat(a)>=60&&(s+=1,a=0 .toFixed(e));let o=t?String(s).padStart(3,"0"):String(s).padStart(2,"0"),[c,l]=a.split(".");return o+"\xB0"+c.padStart(2,"0")+(l?","+l:"")+"'"}function $u(n){let e=Math.round(Math.abs(n)*60),t=Math.floor(e/3600);e-=t*3600;let i=Math.floor(e/60);return e-=i*60,t+"\xB0"+String(i).padStart(2,"0")+"'"+String(e).padStart(2,"0")+'"'}var gt=(n,e=1)=>(n<0?"S ":"N ")+Pe(n*60,e,!1),Ze=(n,e=1)=>(n<0?"W ":"E ")+Pe(n*60,e,!0),Nr=n=>(n<0?"S ":"N ")+$u(n*60),Wu=n=>(n<0?"W ":"E ")+$u(n*60).padStart(10,"0"),Bt=n=>(n=((n+180)%360+360)%360-180,n===-180?180:n);function vt(n){let e=Math.round(n),t=Math.floor(e/1440);return e-=t*1440,String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function Dr(n){return n==null?NaN:(n=String(n).trim().replace(/[\s ]/g,"").replace(",",".").replace(/[°']/g,""),n===""||n==="-"||n==="."?NaN:Number(n))}var Xu=(n,e)=>{let t=Math.cos(n*Qe);return[t*Math.cos(e*Qe),Math.sin(n*Qe),-t*Math.sin(e*Qe)]},zo=class{constructor(e,t){this.ok=!1;try{this.r=new Fo({canvas:e,antialias:!0,alpha:!0})}catch{return}this.ok=!0,this.r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.r.outputColorSpace=Qt,this.scene=new sr,this.cam=new sn(28,1,.05,100),this.scene.add(this.cam);let i=new pr().load(t,()=>{this.loaded=!0});i.colorSpace=Qt,i.anisotropy=4,this.earth=new Ln(new ur(1,96,64),new dr({map:i,color:12109014,shininess:8,specular:1712691})),this.scene.add(this.earth),this.scene.add(new vr(16777215,1.35));let s=new xr(16777215,1.5);s.position.set(-1.2,1.4,2.5),this.cam.add(s),this.view={lat:25,lon:0,zoom:1},this.goal={lat:25,lon:0,zoom:1},this.dist=4,this.W=1,this.H=1,this._v=new $}resize(e,t,i){this.ok&&(this.W=e,this.H=t,this.area=i,this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.setViewOffset(e,t,e/2-i.cx,t/2-i.cy,e,t),this.cam.updateProjectionMatrix())}look(e,t,i=1){this.goal={lat:Math.max(-72,Math.min(72,e)),lon:t,zoom:i}}snap(){this.view={...this.goal}}update(e){if(!this.ok)return;let t=1-Math.exp(-e*3.2),i=this.goal.lon-this.view.lon;i=(i+540)%360-180,this.view.lon+=i*t,this.view.lat=_c(this.view.lat,this.goal.lat,t),this.view.zoom=_c(this.view.zoom,this.goal.zoom,t);let s=this.area||{w:this.W,h:this.H},a=.43*Math.min(s.w,s.h)*this.view.zoom*Math.tan(14*Qe)/(this.H/2);this.dist=Math.max(1.25,1/Math.sin(Math.atan(a)));let o=Xu(this.view.lat,this.view.lon);this.cam.position.set(o[0]*this.dist,o[1]*this.dist,o[2]*this.dist),this.cam.up.set(0,1,0),this.cam.lookAt(0,0,0),this.cam.updateMatrixWorld(),this.cp=[o[0]*this.dist,o[1]*this.dist,o[2]*this.dist]}render(){this.ok&&this.r.render(this.scene,this.cam)}P(e,t,i=1){let s=Xu(e,t),r=this.cp||[0,0,4],a=(s[0]*r[0]+s[1]*r[1]+s[2]*r[2])*i>1.0005;return this._v.set(s[0]*i,s[1]*i,s[2]*i).project(this.cam),{x:(this._v.x+1)/2*this.W,y:(1-this._v.y)/2*this.H,vis:a}}disk(){let e=this.P(0,0,0),t=this.dist,i=Math.tan(Math.asin(1/t))/Math.tan(14*Qe)*(this.H/2);return{x:e.x,y:e.y,r:i}}};var G={txt:"#eaf0fb",dim:"#93a1bd",amber:"#ffc35c",cyan:"#5fd6ff",pink:"#ff6fc8",red:"#ff6a4d",blue:"#5aa2ff",green:"#62e3a0",violet:"#b48cff",panel:"rgba(11,17,30,.78)",line:"rgba(140,170,230,.22)"},qu='-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,sans-serif';function Ue(n,e,t,i,s={}){let r=s.size||14;return n.font=`${s.w||700} ${r}px ${qu}`,n.textAlign=s.al||"left",n.textBaseline=s.bl||"middle",n.globalAlpha=s.a??1,s.sh!==!1&&(n.lineWidth=s.shw||4,n.strokeStyle=s.shc||"rgba(4,8,18,.85)",n.lineJoin="round",n.strokeText(e,t,i)),n.fillStyle=s.col||G.txt,n.fillText(e,t,i),n.globalAlpha=1,n.measureText(e).width}function xc(n,e,t=14,i=700){return n.font=`${i} ${t}px ${qu}`,n.measureText(e).width}function Ne(n,e,t,i,s={}){let r=s.size||13,a=9,o=r+10,c=xc(n,e,r,s.w||800)+a*2,l=s.al==="center"?t-c/2:s.al==="right"?t-c:t;return n.globalAlpha=s.a??1,Ur(n,l,i-o/2,c,o,o/2),n.fillStyle=s.bg||"rgba(8,12,24,.88)",n.fill(),n.lineWidth=1.5,n.strokeStyle=s.col||G.amber,n.stroke(),n.globalAlpha=1,Ue(n,e,l+c/2,i+.5,{size:r,w:s.w||800,col:s.tc||s.col||G.amber,al:"center",sh:!1,a:s.a??1}),c}function Ur(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function bi(n,e,t,i,s,r={}){n.globalAlpha=r.a??1,Ur(n,e,t,i,s,r.r??12),n.fillStyle=r.bg||G.panel,n.fill(),n.lineWidth=1,n.strokeStyle=r.col||G.line,n.stroke(),n.globalAlpha=1}function Ve(n,e,t,i=2,s={}){if(!(e.length<2)){n.globalAlpha=s.a??1,n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let r=1;r<e.length;r++)n.lineTo(e[r][0],e[r][1]);n.strokeStyle=t,n.lineWidth=i,n.lineCap="round",n.lineJoin="round",n.setLineDash(s.dash||[]),n.lineDashOffset=s.off||0,n.stroke(),n.setLineDash([]),n.globalAlpha=1}}function en(n,e,t,i,s,r,a=2.5,o={}){let c=Math.atan2(s-t,i-e),l=o.head||Math.max(8,a*3.2);Ve(n,[[e,t],[i-Math.cos(c)*l*.6,s-Math.sin(c)*l*.6]],r,a,o),n.globalAlpha=o.a??1,n.beginPath(),n.moveTo(i,s),n.lineTo(i-Math.cos(c-.42)*l,s-Math.sin(c-.42)*l),n.lineTo(i-Math.cos(c+.42)*l,s-Math.sin(c+.42)*l),n.closePath(),n.fillStyle=r,n.fill(),n.globalAlpha=1}function $t(n,e,t,i,s,r={}){n.globalAlpha=r.a??1,r.glow&&(n.shadowColor=s,n.shadowBlur=r.glow),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fillStyle=s,n.fill(),n.shadowBlur=0,r.ring&&(n.lineWidth=2,n.strokeStyle=r.ring,n.stroke()),n.globalAlpha=1}function yi(n,e,t,i,s=1,r="#fff",a=1){n.save(),n.translate(e,t),n.rotate(i),n.scale(s,s),n.globalAlpha=a,n.beginPath(),n.moveTo(13,0),n.lineTo(5,-2),n.lineTo(1,-12),n.lineTo(-2,-12),n.lineTo(-1,-2.5),n.lineTo(-8,-2.5),n.lineTo(-11,-6),n.lineTo(-13,-6),n.lineTo(-11,0),n.lineTo(-13,6),n.lineTo(-11,6),n.lineTo(-8,2.5),n.lineTo(-1,2.5),n.lineTo(-2,12),n.lineTo(1,12),n.lineTo(5,2),n.closePath(),n.fillStyle=r,n.shadowColor="rgba(0,0,0,.6)",n.shadowBlur=6,n.fill(),n.shadowBlur=0,n.lineWidth=1,n.strokeStyle="rgba(0,0,0,.45)",n.stroke(),n.restore()}function Pn(n,e,t,i,s,r,a,o=2,c={}){n.globalAlpha=c.a??1,n.beginPath(),n.arc(e,t,i,s,r,r<s),n.strokeStyle=a,n.lineWidth=o,n.setLineDash(c.dash||[]),n.stroke(),n.setLineDash([]),n.globalAlpha=1}var _t=n=>(n-90)*Math.PI/180,ft=(n,e,t,i)=>[n+t*Math.cos(_t(i)),e+t*Math.sin(_t(i))];function c_(n,e=160){let t=[];if(n.path==="mer")for(let i=0;i<=e;i++){let s=i/e;t.push([n.A[0]+(n.B[0]-n.A[0])*s,n.A[1]])}else if(n.path==="par"){let i=n.dir===270?-1:1,s=(n.dG||0)/60;for(let r=0;r<=e;r++){let a=r/e;t.push([n.A[0],n.A[1]+i*s*a])}}else if(n.path==="gc"){let i=n.start==="node"?-90:0,s=(n.frac||.25)*360;for(let r=0;r<=e;r++)t.push(zs(n,i+s*r/e))}return t}function zs(n,e){let t=n.gc.lat,i=n.west?-1:1,s=Math.asin(Math.sin(t*Qe)*Math.cos(e*Qe))*ti,r=Math.atan2(Math.sin(e*Qe),Math.cos(e*Qe)*Math.cos(t*Qe))*ti;return[s,n.gc.lon+i*r]}var vc=(n,e)=>{let t=n[0]*Qe,i=e[0]*Qe,s=(e[1]-n[1])*Qe;return De(Math.atan2(Math.sin(s)*Math.cos(i),Math.cos(t)*Math.sin(i)-Math.sin(t)*Math.cos(i)*Math.cos(s))*ti)};function bc(n){let e=0,t=0,i=0;for(let r of n){let a=Math.cos(r[0]*Qe);e+=a*Math.cos(r[1]*Qe),t+=Math.sin(r[0]*Qe),i+=a*Math.sin(r[1]*Qe)}let s=Math.hypot(e,t,i)||1;return[Math.asin(t/s)*ti,Math.atan2(i,e)*ti]}var h_=n=>{let e=0;for(let t=1;t<n.length;t++){let i=n[t-1],s=n[t];e+=Math.hypot(s[0]-i[0],(s[1]-i[1])*Math.cos(i[0]*Qe))}return e};function fn(n,e,t,i,s,r={}){let a=[],o=()=>{a.length>1&&Ve(n,a,i,s,r),a=[]};for(let c of t){let l=e.P(c[0],c[1],r.r||1.002);l.vis?a.push([l.x,l.y]):o()}o()}var Fr=(n,e=-180,t=180,i=3)=>{let s=[];for(let r=e;r<=t+1e-6;r+=i)s.push([n,r]);return s},zi=(n,e=-90,t=90,i=3)=>{let s=[];for(let r=e;r<=t+1e-6;r+=i)s.push([r,n]);return s};function Or(n,e,t,i,s,r={}){let a=null,o=1e9,c=e.disk();for(let l of t){let u=e.P(l[0],l[1]);if(!u.vis)continue;let h=Math.hypot(u.x-c.x-(r.dx||0)*c.r,u.y-c.y-(r.dy||0)*c.r);h<o&&(o=h,a=u)}a&&Ne(n,i,a.x+(r.ox||8),a.y+(r.oy||-12),{col:s,size:11,a:r.a??.92})}function u_(n,e){let t=e.disk();if(!(t.r>0)||!isFinite(t.x)||!isFinite(t.y))return;let i=n.createRadialGradient(t.x,t.y,t.r*.97,t.x,t.y,t.r*1.13);i.addColorStop(0,"rgba(110,170,255,.42)"),i.addColorStop(.35,"rgba(90,150,255,.16)"),i.addColorStop(1,"rgba(90,150,255,0)"),n.fillStyle=i,n.beginPath(),n.arc(t.x,t.y,t.r*1.13,0,Math.PI*2),n.arc(t.x,t.y,t.r*.97,0,Math.PI*2,!0),n.fill("evenodd")}function Mc(n,e,t={}){u_(n,e);for(let i=-75;i<=75;i+=15)i&&fn(n,e,Fr(i),"rgba(255,255,255,.16)",1);for(let i=-165;i<=180;i+=15)i&&i!==180&&fn(n,e,zi(i),"rgba(255,255,255,.16)",1);fn(n,e,Fr(0),G.cyan,t.eq?3:1.6,{a:.9}),fn(n,e,zi(0),G.amber,t.gw?3.5:1.6,{a:.95}),fn(n,e,zi(180),G.red,t.am?3.5:1.6,{a:.95,dash:[6,5]}),Or(n,e,Fr(0),"\xC9quateur",G.cyan,{dy:.1}),Or(n,e,zi(0,-60,60),"Greenwich 000\xB0",G.amber,{dx:0,dy:-.35}),Or(n,e,zi(180,-60,60),"Antim\xE9ridien 180\xB0",G.red,{dy:.35})}function yc(n,e,t,i,s,r,a=1){let o=e.P(t[0],t[1]);if(!o.vis)return;$t(n,o.x,o.y,6,s,{glow:14,ring:"#fff",a});let c=Ne(n,i,o.x+10,o.y-16,{col:s,size:13,a});r&&Ue(n,r,o.x+14+c,o.y-16,{size:12,w:700,col:"#fff",a})}function d_(n,e,t,i={}){if(!t.length)return;let s=13,r=19,a=0;for(let u of t)a=Math.max(a,xc(n,u.replace(/\*/g,""),s,700));let o=e.x+14,c=t.length*r+14,l=i.top?e.y+12:e.y+e.h-c-12;bi(n,o,l,a+26,c,{a:.92}),t.forEach((u,h)=>{let d=u.startsWith("*");Ue(n,d?u.slice(1):u,o+13,l+7+r/2+h*r,{size:s,col:d?G.amber:G.txt,sh:!1})})}function f_(n,e,t,i=1){let a=e.x+e.w-220-12,o=e.y+12;bi(n,a,o,220,156,{a:.94*i}),n.globalAlpha=i;let c=a+62,l=o+86,u=50;n.beginPath(),n.arc(c,l,u,0,Math.PI*2),n.fillStyle="rgba(90,162,255,.15)",n.fill(),n.strokeStyle="rgba(255,255,255,.4)",n.lineWidth=1.2,n.stroke(),Ve(n,[[c,l-u-6],[c,l+u+6]],"rgba(255,255,255,.35)",1,{dash:[3,3]}),Ve(n,[[c-u,l],[c+u,l]],G.cyan,1.5);let h=Math.abs(t)*Qe,d=l-u*Math.sin(h),f=c+u*Math.cos(h);Ve(n,[[c-u*Math.cos(h),d],[f,d]],G.amber,2.5),Ve(n,[[c,l],[f,d]],"#fff",1.5),Ve(n,[[c,d],[f,d]],G.amber,3.5),Ue(n,"R",c+(f-c)*.45-8,l+(d-l)*.45+2,{size:12,col:"#fff"}),Ue(n,"r",c+(f-c)*.5,d-9,{size:12,col:G.amber,al:"center"}),n.globalAlpha=1,Ue(n,`L = ${Re(Math.abs(t),1)}\xB0`,a+124,o+24,{size:12.5,col:G.dim,a:i}),Ue(n,"r = R \xD7 cos L",a+124,o+48,{size:13,col:G.amber,a:i}),Ue(n,`= ${k(Math.cos(h),3)} R`,a+124,o+68,{size:13,col:G.amber,a:i}),Ue(n,"1' de longitude",a+124,o+100,{size:12,col:"#fff",a:i}),Ue(n,`= ${k(Math.cos(h),2)} NM`,a+124,o+120,{size:13,col:G.green,a:i}),Ue(n,"parall\xE8le",a+12,o+20,{size:11,col:G.amber,a:i})}var Zu={statement:0,start:0,dist:0,cos:0,gc:0,arc:0,move:"anim",cross:"anim",end:1,ll:0};function Yu(n,e,t,i,s){let r=i.ex,a=r.g,o=i.sc||{ph:"statement"},c=i.tk||0,l=o.ph||"statement",u=c_(a),h=Math.max(1,h_(u)),d=a.path==="gc"?1:h<8?1.9:h<20?1.55:h<45?1.2:1,f=Zu[l]==="anim"?Hu(c/Math.min(4.5,2+h/30)):Zu[l]??1;if(i.mode==="statement"&&(f=0),i.mode==="statement"||["statement","start","dist","cos","ll"].includes(l)){let b=u[Math.min(u.length-1,Math.round(u.length*(a.path==="gc"?.12:.25)))],E=bc([a.A,b]);e.look(E[0],E[1],d)}else if(a.path==="gc"){let b=bc(u.slice(0,Math.max(2,Math.round(u.length*Math.max(.5,f)))));e.look(b[0]*.8,b[1],1)}else{let b=bc(u);e.look(b[0],b[1],d)}let g={gw:a.cross==="gw"&&(l==="cross"||l==="move"||l==="end"),am:a.cross==="am"&&(l==="cross"||l==="move"||l==="end"),eq:a.path==="mer"&&l==="cross"};Mc(n,e,g);let _=i.mode!=="statement";if(a.path==="gc"&&_&&l!=="start"){let b=[];for(let E=0;E<=360;E+=2)b.push(zs(a,E));if(fn(n,e,b,"rgba(180,140,255,.55)",2,{dash:[7,6]}),a.marks||l==="gc"||l==="end"){let E=a.gc.lat,L=[[zs(a,0),E>0?"Vertex N":"Vertex S"],[zs(a,90),"N\u0153ud"],[zs(a,180),E>0?"Vertex S":"Vertex N"],[zs(a,270),"N\u0153ud"]];for(let[R,D]of L){let F=e.P(R[0],R[1]);F.vis&&($t(n,F.x,F.y,4.5,G.violet,{ring:"#fff"}),Ne(n,D,F.x+8,F.y+14,{col:G.violet,size:11}))}}}if(a.path==="mer"&&fn(n,e,zi(a.A[1]),"rgba(98,227,160,.55)",2),a.path==="par"&&fn(n,e,Fr(a.A[0],-180,180,2),"rgba(98,227,160,.55)",2),r.type==="entre2"&&_&&(l==="arc"||l==="start")){let b=a.dir===270?-1:1,E=a.dG/60,L=[];for(let R=0;R<=1.0001;R+=.01)L.push([a.A[0],a.A[1]-b*(360-E)*R]);l==="arc"&&fn(n,e,L,"rgba(255,255,255,.35)",3,{dash:[4,6]})}let m=Math.max(1,Math.round((u.length-1)*f));if(_&&f>0&&fn(n,e,u.slice(0,m+1),G.amber,4.5),_&&r.type==="entre2"&&l==="arc"&&fn(n,e,u,G.green,4.5),(!_||l==="start"||l==="statement")&&r.type!=="entre2"){let b=e.P(u[0][0],u[0][1]),E=e.P(u[Math.min(u.length-1,12)][0],u[Math.min(u.length-1,12)][1]);if(b.vis&&E.vis){let L=Math.hypot(E.x-b.x,E.y-b.y)||1,R=(E.x-b.x)/L,D=(E.y-b.y)/L;en(n,b.x,b.y,b.x+R*70,b.y+D*70,G.amber,3.5);let F=a.path==="gc"?vc(u[0],u[1]):a.dir;Ne(n,`Rv ${te(F).replace("000\xB0","360\xB0")}`,b.x+R*82,b.y+D*82+14,{col:G.amber,size:12})}}let p=Math.min(u.length-1,m),v=u[p],A=p<u.length-1?u[p+1]:v,M=p>0?u[p-1]:v,w=e.P(v[0],v[1]),T=e.P(A[0],A[1]);if(w.vis&&_&&f>0&&f<1&&yi(n,w.x,w.y,Math.atan2(T.y-w.y,T.x-w.x)||0,1.15,"#fff"),_&&(l==="cross"||l==="move")&&a.cross&&a.cross!=="none"){let b=a.cross==="gw"?0:180;for(let E=1;E<m;E++){let L=Bt(u[E-1][1]),R=Bt(u[E][1]);if(a.cross==="gw"?Math.sign(L)!==Math.sign(R)&&Math.abs(L-R)<90:Math.abs(L-R)>180){let F=e.P(u[E][0],u[E][1]);if(F.vis){let P=Bs(1-(f*(u.length-1)-E)/40,0,1);$t(n,F.x,F.y,10+18*(1-P),a.cross==="gw"?G.amber:G.red,{a:.35+.5*P,glow:20}),Ne(n,`${b===0?"Greenwich":"180\xB0"} : ${L>0?"E \u2192 W":"W \u2192 E"}`,F.x+12,F.y+22,{col:a.cross==="gw"?G.amber:G.red,size:12})}break}}}if(_&&a.path==="mer"&&(l==="cross"||l==="end"||l==="move")&&Math.sign(a.A[0])!==Math.sign(a.B[0])){let b=e.P(0,a.A[1]);b.vis&&f>Math.abs(a.A[0])/Math.abs(a.B[0]-a.A[0])&&Ne(n,a.A[0]<0?"\xC9quateur : S \u2192 N":"\xC9quateur : N \u2192 S",b.x+12,b.y+18,{col:G.cyan,size:12})}if(yc(n,e,a.A,"A",G.green,r.type==="gc"&&a.start==="node"?"n\u0153ud":""),_&&(f>=1||l==="arc"||r.type==="entre2")&&yc(n,e,a.B,"B",G.pink,f>=1&&r.type!=="entre2"?`${gt(a.B[0],a.path==="gc"?0:1)} / ${Ze(a.B[1],a.path==="gc"?0:1)}`:""),_&&a.path==="gc"&&f>0){let b=w;if(b.vis){let E=e.P(v[0]+3,v[1]),L=A!==v?vc(v,A):vc(M,v),R=E.x-b.x,D=E.y-b.y,F=Math.hypot(R,D)||1;en(n,b.x,b.y,b.x+R/F*46,b.y+D/F*46,"#fff",2,{a:.9}),Ue(n,"N",b.x+R/F*56,b.y+D/F*56,{size:12,col:"#fff",al:"center"}),Ne(n,`Rv ${te(L)}`,b.x+18,b.y+26,{col:G.amber,size:12})}}let x=[];if(i.mode==="statement")x.push(`A : ${gt(a.A[0])} / ${Ze(a.A[1])}`);else if(a.path==="mer"){let b=a.D*f;x.push(`Parcouru : ${k(b,0)} NM`,`*\u0394L = ${k(b,0)}' = ${Pe(b,0)}`)}else if(a.path==="par"){let b=a.D*f,E=(a.dG||0)*f;x.push(`Parcouru : ${k(b,0)} NM`,`*\u0394G = ${k(E,0)}' = ${Pe(E,0,!0)}`,`1' de longitude = ${k(Lt(a.A[0]),2)} NM ici`)}else if(a.path==="gc"){let b=(a.frac||.25)*360*f;x.push(`Parcouru : ${k(b*60,0)} NM (${k(b,0)}\xB0 d'arc)`,`*Latitude : ${gt(v[0],0)}`)}d_(n,t,x),_&&l==="cos"&&a.path==="par"&&f_(n,t,a.A[0],Bs(c*2,0,1))}function Ju(n,e,t,i,s){let r=i.sc||{},a=i.tk||0,o=r.P||[46,2.5];e.look(o[0]*.6,o[1]+20,1),Mc(n,e,{eq:!0,gw:!0});let c=Bs(a/1.5,0,1);if(r.what==="lat"||r.what==="both"){let l=zi(o[1],0,o[0]*c,1);fn(n,e,l,G.green,5),Or(n,e,l,`latitude ${Re(o[0]*c,0)}\xB0 N`,G.green,{ox:10,oy:0})}if(r.what==="lon"||r.what==="both"){let l=Fr(0,0,o[1]*c+.001,.5);fn(n,e,l,G.pink,5),Or(n,e,l,`longitude ${Re(o[1]*c,1)}\xB0 E`,G.pink,{oy:18}),fn(n,e,zi(o[1]),"rgba(255,111,200,.5)",2)}yc(n,e,o,"P",G.amber,`${gt(o[0],0)} / ${Ze(o[1],0)}`)}function Ku(n,e,t,i){e.look(22,i*5%360-180,1),Mc(n,e,{})}var Vo=n=>Math.min(n.w,n.h),qt=(n,e=.6,t=0)=>Bs((n-t)/e,0,1);function Qu(n,e,t,i,s=1,r=0){n.globalAlpha=s,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fillStyle="rgba(12,20,38,.72)",n.fill(),n.lineWidth=1.5,n.strokeStyle="rgba(140,170,230,.35)",n.stroke();for(let a=0;a<360;a+=5){let o=a%30===0,c=a%10===0,l=i-(o?14:c?9:5),u=ft(e,t,i,a+r),h=ft(e,t,l,a+r);if(Ve(n,[u,h],o?"rgba(255,255,255,.75)":"rgba(255,255,255,.35)",o?2:1,{a:s}),o){let d=ft(e,t,i-28,a+r),f={0:"N",90:"E",180:"S",270:"W"}[a]||String(a/10);Ue(n,f,d[0],d[1],{size:f.length===1&&"NESW".includes(f)?15:12,col:f==="N"?G.amber:"#cfd9ee",al:"center",a:s,sh:!1})}}n.globalAlpha=1}var ju=n=>n?1:.35;function ed(n,e,t){let i=t.ex.g,s=t.sc||{},r=s.ph||"statement",a=t.tk||0,o=t.mode==="statement",c=e.cx,l=e.cy+6,u=Math.max(90,Vo(e)*.38);if(i.kind==="chain"||r==="norths"||r==="chain"){let v=s.d??i.d,A=s.Dm??i.Dm,M=s.Cv??i.Cv,w=s.Cm??i.Cm,T=s.Cc??i.Cc;Qu(n,c,l,u);let x=2.5,b=0,E=A*x,L=(A+v)*x,R=o?-1:s.step??0,D=u+26;en(n,c,l,...ft(c,l,D,b),"#fff",3),Ne(n,"Nv",...ft(c,l,D+18,b),{col:"#fff",size:12,al:"center"}),en(n,c,l,...ft(c,l,D-4,E),G.green,3,{a:ju(R<0||R>=1)}),Ne(n,"Nm",...ft(c,l,D+10,E+(A>=0?6:-6)),{col:G.green,size:12,al:"center"}),en(n,c,l,...ft(c,l,D-10,L),G.amber,3,{a:ju(R<0||R>=0)}),Ne(n,"Nc",...ft(c,l,D+2,L+(A+v>=A?12:-12)),{col:G.amber,size:12,al:"center"}),Pn(n,c,l,u*.92,_t(b),_t(E),G.green,3),Pn(n,c,l,u*.82,_t(E),_t(L),G.amber,3),Ne(n,`Dm ${A>=0?"+":"\u2212"}${Math.abs(A)}\xB0 (${A>=0?"E":"W"})`,c-u-8,l-u*.55,{col:G.green,size:12,al:"right"}),Ne(n,`d ${v>=0?"+":"\u2212"}${Math.abs(v)}\xB0`,c-u-8,l-u*.55+28,{col:G.amber,size:12,al:"right"});let F=M;Ve(n,[[c,l],ft(c,l,u-4,F)],"rgba(255,255,255,.85)",2,{dash:[6,5]}),yi(n,c,l,_t(F),2,"#fff");let P=[["Cc",T,G.amber,u*.42,L],["Cm",w,G.green,u*.55,E],["Cv",M,"#fff",u*.68,b]],V=o?i.given||[]:s.show||["Cc","Cm","Cv"].filter((q,H)=>H<=Math.max(0,R));for(let[q,H,se,X,ee]of P){if(!V.includes(q))continue;Pn(n,c,l,X,_t(ee),_t(ee+De(F-ee)),se,2.5,{a:.9});let ie=ee+De(F-ee)/2;Ne(n,`${q} ${te(H)}`,...ft(c,l,X+2,ie),{col:se,size:12,al:"center"})}Ue(n,"angles d et Dm agrandis \xD72,5",c,l+u+22,{size:11,col:G.dim,al:"center",w:600});return}if(i.kind==="drift"||r==="drift"){let v=s.Cv??i.Cv,A=s.Rv??i.Rv,M=s.X??i.X,w=c,T=l+u*.75;Ve(n,[[w,T+20],[w,e.y+30]],G.green,3,{dash:[10,8],off:-a*30});let x=t.mode==="statement"?i.given||[]:["Cv","Rv","X"];x.includes("Rv")&&Ne(n,`route ${te(A)}`,w+10,e.y+44,{col:G.green,size:12});let E=-M*2,L=a*.25%1,R=T-L*u*1.4;Ve(n,[[w,R],ft(w,R,u*1.1,E)],"rgba(255,255,255,.8)",2,{dash:[5,5]}),yi(n,w,R,_t(E),2.2,"#fff"),x.includes("Cv")&&Ne(n,`cap ${te(v)}`,...ft(w,R,u*1.1+16,E),{col:"#fff",size:12,al:"center"}),Pn(n,w,R,u*.55,_t(0),_t(E),G.amber,3),Ne(n,`X = ${M>0?"+":"\u2212"}${Math.abs(M)}\xB0 (${M>0?"droite":"gauche"})`,w+(M>0?-u*.9:u*.25),R-u*.45,{col:G.amber,size:12});let D=M>0?-1:1;for(let F=0;F<6;F++){let P=e.y+60+F*(e.h-100)/6,V=(a*.5+F*.37)%1,q=c+D*(u*1.3)-D*V*u*.9;en(n,q,P,q-D*34,P+6,"rgba(95,214,255,.55)",2)}Ue(n,"d\xE9rive agrandie \xD72",c,e.y+e.h-14,{size:11,col:G.dim,al:"center",w:600});return}let h=s.Cm??i.Cm,d=s.G??i.G,f=De(h+d),g=o?0:s.show??0;Qu(n,c,l,u,.9);let _=u*.52;n.beginPath(),n.arc(c,l,_,0,Math.PI*2),n.strokeStyle="rgba(255,195,92,.35)",n.lineWidth=1.5,n.stroke();for(let v=1;v<=12;v++){let A=ft(c,l,_-14,h+v*30);Ue(n,String(v),A[0],A[1],{size:11,col:v===12?G.amber:"#cfd9ee",al:"center",w:800})}if(Ve(n,[[c,l],ft(c,l,u-4,h)],"rgba(255,255,255,.85)",2,{dash:[6,5]}),yi(n,c,l,_t(h),1.8,"#fff"),Ne(n,o&&i.capSt?i.capSt:`cap ${te(h)}`,...ft(c,l,u+18,h),{col:"#fff",size:12,al:"center"}),o&&i.hideObj){i.qdr!=null&&Ne(n,`QDR de la station ${te(i.qdr)}`,c,e.y+26,{col:G.violet,size:12,al:"center"});return}let m=ft(c,l,u*.86,f),p=o?1:qt(a,.5);if(Pn(n,c,l,_+10,_t(h),_t(h+d),G.pink,3,{a:p}),Ne(n,`G ${d>0?"+":"\u2212"}${Math.abs(Math.round(d))}\xB0`,...ft(c,l,_+26,h+d/2),{col:G.pink,size:12,al:"center",a:p}),$t(n,m[0],m[1],8,G.pink,{glow:16,ring:"#fff"}),Ve(n,[[c,l],m],G.pink,2,{a:.8}),g>=1){let v=qt(a,.6,.3);Pn(n,c,l,u*.72,_t(0),_t(f),G.cyan,3,{a:v}),Ne(n,`Z ${te(f)}`,...ft(c,l,u*.72+4,f/2),{col:G.cyan,size:12,al:"center",a:v}),en(n,c,l,...ft(c,l,u*.8,f),G.cyan,3,{a:v})}if(g>=2){let v=qt(a,.6,.2);en(n,m[0],m[1],...ft(m[0],m[1],u*.55,f+180),G.violet,3,{a:v}),Ne(n,`QDR ${te(f+180)}`,...ft(m[0],m[1],u*.55+20,f+180),{col:G.violet,size:12,al:"center",a:v})}}function td(n,e,t){let i=t.ex.g,s=t.sc||{},r=t.tk||0,a=t.mode==="statement"?-1:s.step??0,o=e.cx,c=Math.max(90,Vo(e)*.42),l=e.y+e.h-34,u=i.th,h=u+180;for(let v=0;v<22;v++){let A=v*.618%1,w=-1+2*((r*.18*(1+i.Vw/40)+v*.137)%1),T=-1+2*A,x=o+Math.cos(_t(h))*w*c*1.4+Math.cos(_t(h+90))*T*c*1.2,b=e.cy+Math.sin(_t(h))*w*c*1.4+Math.sin(_t(h+90))*T*c*1.2;x<e.x+6||x>e.x+e.w-6||b<e.y+6||b>e.y+e.h-6||Ve(n,[[x,b],ft(x,b,18,h)],"rgba(95,214,255,.28)",2)}Ve(n,[[o,l],[o,e.y+24]],G.green,3,{dash:[10,8],off:-r*20}),Ne(n,`route ${te(i.Rv)}`,o+10,e.y+34,{col:G.green,size:12});let d=[o,e.cy+10],f=ft(d[0],d[1],c*.95,u);if(en(n,f[0],f[1],...ft(d[0],d[1],c*.32,u),G.cyan,4),Ne(n,`vent du ${te(i.W)} \xB7 ${i.Vw} kt`,f[0]+(u>0?-10:10),f[1]-18,{col:G.cyan,size:12,al:u>0?"right":"left"}),Pn(n,d[0],d[1],c*.24,_t(0),_t(u),G.cyan,2.5,{a:.9}),Ne(n,`\u03B8 ${u>0?"+":"\u2212"}${Math.abs(u)}\xB0`,...ft(d[0],d[1],c*.24+22,u/2),{col:G.cyan,size:11,al:"center"}),a>=1){let v=qt(r,.7,a===1?.2:0),A=c*.6/Math.max(i.Vw,10),M=Math.sign(u)*i.Vt*A,w=-i.Ve*A,T=[o+c*.75*Math.sign(u||1),e.y+e.h*.38];en(n,T[0],T[1],T[0]-M,T[1],G.pink,4,{a:v}),Ne(n,`Vt ${k(i.Vt,1)} kt`,T[0]-M/2,T[1]-20,{col:G.pink,size:12,al:"center",a:v});let x=[o-c*.75*Math.sign(u||1),e.y+e.h*.3];en(n,x[0],x[1],x[0],x[1]+w,G.amber,4,{a:v}),Ne(n,`Ve ${i.Ve<0?"\u2212":"+"}${k(Math.abs(i.Ve),1)} kt ${i.Ve<0?"(face)":"(arri\xE8re)"}`,x[0]+10,x[1]+w/2,{col:G.amber,size:12,a:v})}let g=2,_=a>=2?-i.X*g*qt(r,1,.1)+(a>2,0):0,m=r*.12%1,p=l-30-m*(e.h*.55);if(yi(n,o,p,_t(a>=2?-i.X*g:0),2.2,"#fff"),a>=2&&(Pn(n,o,p,46,_t(0),_t(-i.X*g),G.amber,3),Ne(n,`X ${i.X>0?"+":"\u2212"}${k(Math.abs(i.X),1)}\xB0`,o+(i.X>0?-60:16),p-54,{col:G.amber,size:12,al:i.X>0?"right":"left"}),Ve(n,[[o,p],ft(o,p,c*.7,-i.X*g)],"rgba(255,255,255,.7)",2,{dash:[5,5]})),a>=3&&(bi(n,e.x+14,e.y+e.h-92,220,78,{a:.92}),Ue(n,`Cv = ${te(i.Cv)}`,e.x+28,e.y+e.h-70,{size:15,col:"#fff",sh:!1}),Ue(n,`Vs = ${k(i.Vs,0)} kt`,e.x+28,e.y+e.h-46,{size:15,col:G.green,sh:!1}),Ue(n,`Fb = ${k(i.Fb,2)} \xB7 Vp ${i.Vp} kt`,e.x+28,e.y+e.h-24,{size:12,col:G.dim,sh:!1})),a>=4&&i.D){let v=i.D/i.Vs*60;Ne(n,`${i.D} NM \xF7 ${k(i.Vs,0)} kt \xD7 60 = ${k(v,1)} min`,e.x+e.w-14,e.y+30,{col:G.violet,size:12,al:"right"})}Ue(n,"d\xE9rive agrandie \xD72 \xB7 vue \xAB route en haut \xBB",e.x+e.w-12,e.y+e.h-12,{size:11,col:G.dim,al:"right",w:600})}function Sc(n,e,t,i,s){bi(n,e,t,i,s,{bg:"rgba(232,226,204,.95)",col:"rgba(80,70,40,.6)",r:6})}function Vs(n,e,t){let i=t.ex,s=i.g,r=t.sc||{},a=t.tk||0,o=r.ph,c=t.mode==="statement";if(s.kind==="ruler"){let l=Math.min(e.w-40,520),u=Math.min(e.h-60,300),h=e.cx-l/2,d=e.cy-u/2;Sc(n,h,d,l,u),n.save(),Ur(n,h,d,l,u,6),n.clip();for(let A=0;A<9;A++)n.beginPath(),n.ellipse(h+l*(A*.37%1),d+u*(A*.61%1),60+A*9,30+A*5,A,0,Math.PI*2),n.fillStyle=`rgba(${150+A*8},${170-A*4},110,.18)`,n.fill();n.restore();let f=s.cm||1,g=Math.min((l-80)/Math.max(f,1),38),_=f*g,m=e.cx-_/2,p=e.cy+10;$t(n,m,p,6,G.red,{ring:"#000"}),$t(n,m+_*_i(c?1:qt(a,1.2)),p,6,G.red,{ring:"#000"}),Ve(n,[[m,p],[m+_*_i(c?1:qt(a,1.2)),p]],"#c0392b",3);let v=p+26;n.fillStyle="rgba(255,255,255,.9)",n.fillRect(m-6,v-2,_+12,22);for(let A=0;A<=Math.floor(f*10);A++){let M=m+A*g/10;Ve(n,[[M,v-2],[M,v+(A%10===0?12:A%5===0?8:5)]],"#222",1),A%10===0&&g>16&&Ue(n,String(A/10),M,v+16,{size:9,col:"#222",al:"center",sh:!1})}if(Ne(n,`${Re(f,1)} cm sur la carte`,e.cx,p-26,{col:"#7a2a1f",bg:"rgba(255,255,255,.9)",size:12,al:"center"}),!c){let A=qt(a,.6,.6),M=s.den||s.km*1e5/f;Ne(n,`\xD7 ${k(M)} \u2192 ${Re(s.km,2)} km${r.nm?` \u2192 ${k(r.nm,1)} NM`:""}`,e.cx,d+u-26,{col:"#1d4f91",bg:"rgba(255,255,255,.92)",size:13,al:"center",a:A})}return}if(s.kind==="merc"){let l=Math.min(e.w-40,420),u=Math.min(e.h-40,360),h=e.cx-l/2,d=e.cy-u/2;Sc(n,h,d,l,u);let f=T=>Math.log(Math.tan(Math.PI/4+T*Qe/2)),g=f(78),_=T=>d+u-18-f(T)/g*(u-36);for(let T=0;T<=75;T+=15)Ve(n,[[h+8,_(T)],[h+l-8,_(T)]],T===0?"#1d6fb8":"rgba(40,40,40,.35)",T===0?2:1),Ue(n,`${T}\xB0`,h+12,_(T)-8,{size:10,col:"#333",sh:!1});let m=6;for(let T=0;T<=m;T++)Ve(n,[[h+8+T*(l-16)/m,d+10],[h+8+T*(l-16)/m,d+u-10]],"rgba(40,40,40,.35)",1);let p=s.L||r.L||60,v=22,A=1/Math.cos(p*Qe),M=c?1:qt(a,.8);if(n.fillStyle="rgba(29,111,184,.55)",n.fillRect(h+l*.3,_(0)-v-2,v,v),Ue(n,"\xE0 l'\xE9quateur",h+l*.3+v+6,_(0)-v/2-2,{size:11,col:"#1d4f91",sh:!1}),c&&s.hideL){Ue(n,"latitude cherch\xE9e : ?",h+l*.55,d+u*.35,{size:14,col:"#7a2a1f",sh:!1}),Ne(n,"Mercator : la carte grossit en 1 / cos L",e.cx,d-14>e.y?d-14:d+14,{col:G.amber,size:12,al:"center"});return}let w=v*Math.min(A,6)*_i(M);n.fillStyle="rgba(192,57,43,.55)",n.fillRect(h+l*.55,_(p)-w/2,w,w),Ve(n,[[h+8,_(p)],[h+l-8,_(p)]],"#c0392b",2),Ue(n,`${Re(p,1)}\xB0 : \xD7${Re(A,2)}`,h+l*.55+w+8,_(p),{size:12,col:"#7a2a1f",sh:!1}),Ne(n,"Mercator : la carte grossit en 1 / cos L",e.cx,d-14>e.y?d-14:d+14,{col:G.amber,size:12,al:"center"});return}if(s.kind==="quad"){let l=s.L,u=Math.min(e.h-90,300),h=u*Math.cos(l*Qe),d=e.cx-h/2,f=e.cy-u/2;Sc(n,d-30,f-30,h+60,u+60);let g=c?1:qt(a,.8);n.strokeStyle="#c0392b",n.lineWidth=3,n.strokeRect(d,f,h,u*_i(g)||1),Ue(n,"30' de latitude = 30 NM",d-38,f+u/2,{size:12,col:G.amber,al:"right"}),Ue(n,`30' de longitude = 30 \xD7 cos ${Re(l,1)}\xB0 = ${k(30*Math.cos(l*Qe),1)} NM`,e.cx,f+u+16,{size:12,col:"#7a2a1f",al:"center",sh:!1}),Ue(n,`N ${Pe(l*60,0)}`,d+h+8,f+u,{size:11,col:"#333",sh:!1}),Ue(n,`N ${Pe(l*60+30,0)}`,d+h+8,f,{size:11,col:"#333",sh:!1});return}if(s.kind==="lambert"||s.kind==="terr"){let l=s.north!==!1,u=s.east,h=s.kind==="terr"?Math.sin((s.Lm||45)*Qe):s.K,d=e.cx,f=l?e.y-e.h*.55:e.y+e.h*1.55,g=Math.hypot(e.w,e.h)*.75,_=s.dG||20,m=_*h,p=7,v=m*1.7;for(let E=0;E<p;E++){let L=(-v/2+v*E/(p-1))*Qe,R=d+Math.sin(L)*g*1.6,D=f+(l?1:-1)*Math.cos(L)*g*1.6;Ve(n,[[d,f],[R,D]],"rgba(255,255,255,.22)",1)}for(let E=0;E<5;E++){let L=g*(.75+E*.12);n.beginPath(),l?n.arc(d,f,L,Math.PI/2-v*Qe,Math.PI/2+v*Qe):n.arc(d,f,L,-Math.PI/2-v*Qe,-Math.PI/2+v*Qe),n.strokeStyle="rgba(95,214,255,.22)",n.lineWidth=1,n.stroke()}let A=g*.98,M=(u?-m/2:m/2)*Qe,w=(u?m/2:-m/2)*Qe,T=[d+Math.sin(M)*A*1,f+(l?1:-1)*Math.cos(M)*A],x=[d+Math.sin(w)*A,f+(l?1:-1)*Math.cos(w)*A],b=c?.25:_i(qt(a,1.6));Ve(n,[T,[T[0]+(x[0]-T[0])*b,T[1]+(x[1]-T[1])*b]],G.amber,4);for(let[E,L,R,D]of[[T,M,"A",s.RvA],[x,w,"B",s.RvB]]){let F=d-E[0],P=f-E[1],V=Math.hypot(F,P),q=l?1:-1;if(Ve(n,[E,[E[0]+q*F/V*120,E[1]+q*P/V*120]],"#fff",2.5),Ue(n,"N",E[0]+q*F/V*134,E[1]+q*P/V*134,{size:12,col:"#fff",al:"center"}),b>.95||R==="A"){let H=Math.atan2(q*P,q*F),X=Math.atan2(x[1]-T[1],x[0]-T[0])-H;for(;X>Math.PI;)X-=2*Math.PI;for(;X<-Math.PI;)X+=2*Math.PI;Pn(n,E[0],E[1],40,H,H+X,G.amber,2.5,{a:.9})}$t(n,E[0],E[1],6,R==="A"?G.green:G.pink,{ring:"#fff"}),Ne(n,R,E[0]+(R==="A"?-26:14),E[1]+18,{col:R==="A"?G.green:G.pink,size:12}),(!c||R==="A")&&Ne(n,`Rv ${te(D)}`,E[0]+(R==="A"?-16:16),E[1]-22,{col:G.amber,size:12,al:R==="A"?"right":"left"})}if(!c){let E=qt(a,.6,.8);bi(n,e.x+14,e.y+14,250,64,{a:.92*E}),Ue(n,s.kind==="terr"?"\u03B8 = \u0394G \xD7 sin Lm":"\u03B8 = \u0394G \xD7 K",e.x+28,e.y+34,{size:15,col:G.amber,sh:!1,a:E}),Ue(n,`= ${Re(_,1)} \xD7 ${k(h,2)} = ${Re(m,1)}\xB0`,e.x+28,e.y+58,{size:14,col:"#fff",sh:!1,a:E})}Ue(n,s.kind==="terr"?"m\xE9ridiens qui convergent vers le p\xF4le \xB7 orthodromie \u2248 droite":"carte Lambert : m\xE9ridiens droits qui convergent vers le p\xF4le",e.cx,e.y+e.h-14,{size:11,col:G.dim,al:"center",w:600});return}if(s.kind==="polar"){let l=Math.max(80,Vo(e)*.38),u=e.cx,h=e.cy;n.beginPath(),n.arc(u,h,l*1.12,0,Math.PI*2),n.fillStyle="rgba(12,20,38,.7)",n.fill();for(let m=1;m<=3;m++)n.beginPath(),n.arc(u,h,l*m/3*1.1,0,Math.PI*2),n.strokeStyle="rgba(95,214,255,.22)",n.lineWidth=1,n.stroke();let d=m=>Math.PI/2-m*Qe;for(let m=-180;m<180;m+=30){let p=d(m);Ve(n,[[u,h],[u+Math.cos(p)*l*1.12,h+Math.sin(p)*l*1.12]],m===0?G.amber:m===-180?G.red:"rgba(255,255,255,.18)",m===0||m===-180?1.8:1)}Ue(n,"P\xF4le N",u,h-12,{size:11,col:"#fff",al:"center"});let f=[u+Math.cos(d(s.lonA))*l,h+Math.sin(d(s.lonA))*l],g=[u+Math.cos(d(s.lonB))*l,h+Math.sin(d(s.lonB))*l];Ve(n,[[u,h],f],"rgba(98,227,160,.8)",2),Ve(n,[[u,h],g],"rgba(255,111,200,.8)",2);let _=c?0:_i(qt(a,1.2));if(Ve(n,[f,[f[0]+(g[0]-f[0])*_,f[1]+(g[1]-f[1])*_]],G.amber,4),$t(n,f[0],f[1],6,G.green,{ring:"#fff"}),Ne(n,`A ${Ze(s.lonA,0)}`,f[0]+10,f[1]+16,{col:G.green,size:11}),$t(n,g[0],g[1],6,G.pink,{ring:"#fff"}),Ne(n,`B ${Ze(s.lonB,0)}`,g[0]+10,g[1]+16,{col:G.pink,size:11}),!c&&(r.step??0)>=1){let m=Math.atan2(f[1]-h,f[0]-u),p=Math.atan2(g[1]-h,g[0]-u);Pn(n,u,h,34,m,m+xi((p-m)*ti)*Qe,G.violet,3),Ne(n,`\u0394G ${s.dG}\xB0`,u+30,h+30,{col:G.violet,size:12}),Ne(n,`\u03B1 ${(180-s.dG)/2}\xB0`,f[0]+(u-f[0])*.18,f[1]+(h-f[1])*.18-16,{col:G.amber,size:11,al:"center"}),Ne(n,`\u03B1 ${(180-s.dG)/2}\xB0`,g[0]+(u-g[0])*.18,g[1]+(h-g[1])*.18-16,{col:G.amber,size:11,al:"center"})}!c&&(r.step??0)>=2&&Ne(n,`Rv(A) ${te(s.RvA)}`,f[0]-10,f[1]-22,{col:G.amber,size:12,al:"right"}),!c&&(r.step??0)>=3&&Ne(n,`Rv(B) ${te(s.RvB)}`,g[0]+10,g[1]-22,{col:G.amber,size:12}),Ue(n,"st\xE9r\xE9ographique polaire : K = 1, \u03B8 = \u0394G",u,e.y+e.h-12,{size:11,col:G.dim,al:"center",w:600})}}function nd(n,e,t){let i=t.ex.g,s=t.sc||{},r=t.tk||0,a=t.mode==="statement";if(i.kind==="earth"||s.ph==="earth"){let p=Math.max(70,Vo(e)*.3),v=e.cx+p*.25,A=e.cy,M=e.x+40,w=A;for(let L=0;L<8;L++){let R=A-p+L*p*2/7;Ve(n,[[M+30,R],[v-p-14,R]],"rgba(255,195,92,.25)",2,{dash:[8,8],off:-r*40})}$t(n,M,w,22,G.amber,{glow:40}),n.beginPath(),n.arc(v,A,p,0,Math.PI*2),n.fillStyle="#1b3b6f",n.fill(),n.beginPath(),n.arc(v,A,p,Math.PI/2,-Math.PI/2),n.fillStyle="rgba(255,214,140,.25)",n.fill();let T=r*6,x=L=>(180-L-T)*Qe;for(let L=-180;L<180;L+=30){let R=x(L);Ve(n,[[v,A],[v+Math.cos(R)*p,A+Math.sin(R)*p]],L===0?G.amber:"rgba(255,255,255,.2)",L===0?2.5:1)}let b=i.lon??s.lon??0,E=x(b);Ve(n,[[v,A],[v+Math.cos(E)*p,A+Math.sin(E)*p]],G.pink,3),Ne(n,`ici ${Ze(b,0)}`,v+Math.cos(E)*p*.62,A+Math.sin(E)*p*.62+(Math.sin(E)>=Math.sin(x(0))?14:-14),{col:G.pink,size:11,al:"center"}),Ne(n,"Greenwich",v+Math.cos(x(0))*p*.62,A+Math.sin(x(0))*p*.62+(Math.sin(E)>=Math.sin(x(0))?-14:14),{col:G.amber,size:11,al:"center"}),Pn(n,v,A,p+34,.6,-.6,"#fff",2),en(n,v+Math.cos(-.55)*(p+34),A+Math.sin(-.55)*(p+34),v+Math.cos(-.78)*(p+34),A+Math.sin(-.78)*(p+34),"#fff",2.5),Ue(n,"vu du p\xF4le Nord : la Terre tourne vers l'Est",v,A+p+54,{size:12,col:G.dim,al:"center",w:600}),a||Ne(n,b>0?"Est : le Soleil passe AVANT Greenwich \u2192 en avance":"Ouest : le Soleil passe APR\xC8S Greenwich \u2192 en retard",e.cx,e.y+24,{col:b>0?G.green:G.red,size:12,al:"center"}),Ne(n,"1\xB0 = 4 min \xB7 15\xB0 = 1 h",e.x+e.w-14,e.y+e.h-22,{col:G.amber,size:12,al:"right"});return}if(i.kind==="time"){let p=a?-1:s.step??0,v=Math.min(i.csG,i.csZ)-40,A=Math.max(i.night,i.csG)+40,M=e.x+30,w=e.x+e.w-30,T=L=>M+(L-v)/(A-v)*(w-M),x=[["LMT",i.csG,G.amber,0],["Z",i.csZ,G.cyan,1],["locale",i.csLoc,G.green,2],["nuit a\xE9ro",i.night,G.violet,3]],b=e.y+50,E=Math.min(70,(e.h-90)/4);for(let[L,R,D,F]of x){let P=b+F*E;Ve(n,[[M,P],[w,P]],"rgba(255,255,255,.18)",1);for(let V=Math.ceil(v/30)*30;V<=A;V+=30)Ve(n,[[T(V),P-4],[T(V),P+4]],"rgba(255,255,255,.3)",1),V%60===0&&Ue(n,vt(V),T(V),P+14,{size:10,col:G.dim,al:"center",sh:!1,w:600});if(Ue(n,L,M,P-16,{size:12,col:D,w:800}),F<=p||a&&F===0){let V=F===p?qt(r,.6):1;$t(n,T(R),P,7,D,{glow:14,a:V}),Ne(n,vt(R),T(R),P-18,{col:D,size:12,al:"center",a:V}),F>=1&&F<=p&&en(n,T(x[F-1][1]),P-E+8,T(R),P-8,"rgba(255,255,255,.5)",2,{a:V})}}p>=3&&(n.fillStyle="rgba(30,30,80,.35)",n.fillRect(T(i.night),b+3*E-10,w-T(i.night),20));return}let o=a?-1:s.step??0,c=[[`A (${i.a>=0?"UTC+"+i.a:"UTC\u2212"+-i.a})`,i.a*60,G.green],["Z",0,G.cyan],[`B (${i.b>=0?"UTC+"+i.b:"UTC\u2212"+-i.b})`,i.b*60,G.pink]],l=e.x+26,u=e.x+e.w-26,h=e.y+60,d=Math.min(90,(e.h-110)/2.4),f=i.depZ-60,g=i.arrZ+60,_=p=>l+(p-f)/(g-f)*(u-l),m=p=>{let v=Math.floor(Math.round(p)/1440);return vt(p)+(v>0?` (J+${v})`:v<0?` (J${v})`:"")};if(c.forEach(([p,v,A],M)=>{let w=h+M*d;Ve(n,[[l,w],[u,w]],"rgba(255,255,255,.2)",1.5),Ue(n,p,l,w-18,{size:12,col:A,w:800});let T=M===0||o>=0,x=M===1&&o>=1||M===2&&o>=2;T&&(M!==2||o>=2)&&($t(n,_(i.depZ),w,6,A),Ne(n,m(i.depZ+v),_(i.depZ),w+18,{col:A,size:11,al:"center"})),x&&($t(n,_(i.arrZ),w,6,A),Ne(n,m(i.arrZ+v),_(i.arrZ),w+18,{col:A,size:11,al:"center"}))}),Ve(n,[[_(i.depZ),h-30],[_(i.depZ),h+2*d+30]],"rgba(255,255,255,.25)",1,{dash:[4,4]}),Ue(n,"d\xE9collage",_(i.depZ),h-38,{size:11,col:G.dim,al:"center"}),o>=1){let p=_i(qt(r,1.5));Ve(n,[[_(i.depZ),h+d],[_(i.depZ)+(_(i.arrZ)-_(i.depZ))*p,h+d]],G.amber,4),yi(n,_(i.depZ)+(_(i.arrZ)-_(i.depZ))*p,h+d-14,0,1,"#fff"),Ve(n,[[_(i.arrZ),h-30],[_(i.arrZ),h+2*d+30]],"rgba(255,255,255,.25)",1,{dash:[4,4]}),Ue(n,"arriv\xE9e",_(i.arrZ),h-38,{size:11,col:G.dim,al:"center"})}Ue(n,"un m\xEAme instant = une colonne : seules les \xE9tiquettes changent",e.cx,e.y+e.h-14,{size:11,col:G.dim,al:"center",w:600})}function id(n,e,t){let i=t.ex.g,s=t.sc||{},r=t.tk||0,a=s.ph||"statement",o=t.mode==="statement",c=a==="prof",l=c?e.h*.62:e.h-20,u=Math.min((e.w-30)/i.W,(l-20)/i.H),h=e.cx-i.W*u/2,d=e.y+10+(l-i.H*u)/2,f=g=>[h+g.x*u,d+g.y*u];bi(n,h,d,i.W*u,i.H*u,{bg:i.mont?"rgba(206,196,168,.95)":"rgba(214,226,190,.95)",col:"rgba(60,60,40,.5)",r:6}),n.save(),Ur(n,h,d,i.W*u,i.H*u,6),n.clip();for(let g of i.feats)n.beginPath(),n.arc(...f(g),(g.z/400+3)*u,0,Math.PI*2),n.fillStyle=`rgba(150,110,60,${Math.min(.25,g.z/2e4)})`,n.fill();if(!o&&a!=="statement"){let g=a==="corr"?qt(r,.8):1;n.globalAlpha=.35*g,n.lineCap="round",n.beginPath(),n.moveTo(...f(i.A)),n.lineTo(...f(i.B)),n.strokeStyle="#3a7bd5",n.lineWidth=10*u,n.stroke(),n.globalAlpha=1;let _=i.B.x-i.A.x,m=i.B.y-i.A.y,p=Math.hypot(_,m),v=-m/p*5,A=_/p*5;for(let M of[-1,1])Ve(n,[f({x:i.A.x+v*M,y:i.A.y+A*M}),f({x:i.B.x+v*M,y:i.B.y+A*M})],"#1d4f91",1.5,{dash:[6,5],a:g});Ne(n,"5 NM",...f({x:i.A.x+_*.15+v,y:i.A.y+m*.15+A-1.5}),{col:"#1d4f91",bg:"rgba(255,255,255,.9)",size:10,al:"center",a:g})}n.restore(),Ve(n,[f(i.A),f(i.B)],"#c0392b",3),$t(n,...f(i.A),6,"#c0392b",{ring:"#fff"}),Ue(n,"A",f(i.A)[0]-14,f(i.A)[1],{size:14,col:"#7a2a1f",sh:!1,w:900}),$t(n,...f(i.B),6,"#c0392b",{ring:"#fff"}),Ue(n,"B",f(i.B)[0]+10,f(i.B)[1],{size:14,col:"#7a2a1f",sh:!1,w:900});for(let g of i.feats){let[_,m]=f(g),p=!o&&a!=="statement"&&a!=="corr"&&!g.inC,v=!o&&(a==="max"||a==="prof")&&g===i.top,A=p?.28:1;g.kind==="peak"?(n.globalAlpha=A,n.beginPath(),n.moveTo(_,m-7),n.lineTo(_-6,m+4),n.lineTo(_+6,m+4),n.closePath(),n.fillStyle="#5b3a1a",n.fill(),n.globalAlpha=1,Ue(n,k(g.z),_+8,m-6,{size:11,col:"#3b2610",sh:!1,a:A,w:800})):(Ve(n,[[_,m+5],[_,m-9]],"#1d4f91",2.5,{a:A}),Ve(n,[[_-5,m+5],[_+5,m+5]],"#1d4f91",2.5,{a:A}),Ue(n,`${k(g.z)} (${g.agl})`,_+8,m-6,{size:11,col:"#10305e",sh:!1,a:A,w:800})),v&&$t(n,_,m-1,14+4*Math.sin(r*5),"rgba(255,195,92,.0)",{ring:G.amber})}if(c){let g=e.y+l+8,_=e.h-l-16;bi(n,e.x+14,g,e.w-28,_,{a:.95});let m=i.Zr*1.08,p=w=>g+_-12-w/m*(_-24),v=e.x+30,A=e.x+e.w-40;n.beginPath(),n.moveTo(v,p(0));for(let w=0;w<=40;w++){let T=w/40,x=i.Zmax*(.35+.65*Math.exp(-Math.pow((T-.55)*4,2)))*(.9+.1*Math.sin(T*17));n.lineTo(v+(A-v)*T,p(Math.min(x,i.Zmax)))}n.lineTo(A,p(0)),n.closePath(),n.fillStyle="rgba(150,110,60,.6)",n.fill();let M=qt(r,.8);Ve(n,[[v,p(i.Zmax)],[A,p(i.Zmax)]],G.amber,2,{dash:[5,4]}),Ue(n,`plus haut : ${k(i.Zmax)} ft`,v+6,p(i.Zmax)+12,{size:11,col:G.amber}),en(n,A-20,p(i.Zmax),A-20,p(i.Zmax)+(p(i.Zs)-p(i.Zmax))*_i(M),G.green,3),Ue(n,"+ 1 500 ft",A-26,(p(i.Zmax)+p(i.Zs))/2,{size:11,col:G.green,al:"right"}),Ve(n,[[v,p(i.Zs)],[A,p(i.Zs)]],G.green,2.5,{a:M}),Ne(n,`Zs\xE9cu ${k(i.Zs)} ft`,v+6,p(i.Zs)-12,{col:G.green,size:12,a:M})}}function sd(n,e,t){let i=t.tk||0,s=e.cx,r=e.cy-60,o=Math.min(e.w-40,460)*.8,c=s-o/2;Ve(n,[[c,r],[c+o,r]],G.amber,6),Ue(n,"1 NM = 1 852 m",c,r-18,{size:14,col:G.amber}),Ve(n,[[c,r+30],[c+o/1.852,r+30]],G.cyan,6),Ue(n,"1 km",c,r+48,{size:14,col:G.cyan});let l=i*.4%1;yi(n,c+o*l,r-34,0,1,"#fff",.9),["1' de latitude = 1 NM","1 ft = 0,3048 m \xB7 1 m = 3,28 ft","FL 100 = 10 000 ft \u2248 3 048 m",`60" = 1' \xB7 60' = 1\xB0`,"MGRS : 4 / 6 / 8 / 10 chiffres = 1 km / 100 m / 10 m / 1 m"].forEach((h,d)=>Ne(n,h,s,r+96+d*30,{col:[G.green,G.pink,G.violet,G.amber,G.cyan][d],size:12,al:"center"}))}function Tc(n){let e=`<label class="flab">${n.label}${n.unit?` <small>(${n.unit})</small>`:""}</label>`;if(n.kind==="lat"||n.kind==="lon"){let s=n.kind==="lat"?["N","S"]:["E","W"];return`<div class="fld coord" data-id="${n.id}">${e}<div class="row">
      <div class="hemi"><button type="button" data-h="${s[0]}">${s[0]}</button><button type="button" data-h="${s[1]}">${s[1]}</button></div>
      <input class="d" inputmode="numeric" autocomplete="off" placeholder="${n.kind==="lat"?"00":"000"}"><span class="u">\xB0</span>
      <input class="m" inputmode="decimal" autocomplete="off" placeholder="00,0"><span class="u">'</span></div><div class="fb"></div></div>`}if(n.kind==="signed"){let s=n.opts||["\u2212","+"];return`<div class="fld signed" data-id="${n.id}">${e}<div class="row">
      <div class="hemi sgn"><button type="button" data-s="-1">${s[0]}</button><button type="button" data-s="1">${s[1]}</button></div>
      <input class="v" inputmode="decimal" autocomplete="off" placeholder="${n.ph||"0"}">${n.u2?`<span class="u">${n.u2}</span>`:""}</div><div class="fb"></div></div>`}if(n.kind==="choice")return`<div class="fld choice" data-id="${n.id}">${e}<div class="row opts">${n.opts.map((s,r)=>`<button type="button" data-i="${r}">${s}</button>`).join("")}</div><div class="fb"></div></div>`;let t=n.kind==="ang"?"000":n.kind==="time"?"hh:mm":n.ph||"",i=n.kind==="ang"?"\xB0":n.kind==="time"?"":n.u||"";return`<div class="fld ${n.kind}" data-id="${n.id}">${e}<div class="row">
    <input class="v" inputmode="${n.kind==="time"?"text":"decimal"}" autocomplete="off" placeholder="${t}">${i?`<span class="u">${i}</span>`:""}</div><div class="fb"></div></div>`}function Ac(n){n.querySelectorAll(".hemi, .opts").forEach(e=>{e.addEventListener("click",t=>{let i=t.target.closest("button");i&&e.querySelectorAll("button").forEach(s=>s.classList.toggle("on",s===i))})})}function Go(n,e){let t={_flags:{}};for(let i of e){let s=n.querySelector(`.fld[data-id="${i.id}"]`);if(s)if(i.kind==="lat"||i.kind==="lon"){let r=s.querySelector(".hemi button.on"),a=Dr(s.querySelector(".d").value),o=Dr(s.querySelector(".m").value);if(isNaN(a)&&isNaN(o)){t[i.id]=null;continue}let c=isNaN(a)?0:a,l=isNaN(o)?0:o;l>=60&&(t._flags[i.id+"_m60"]=!0),i.kind==="lon"&&c>180&&(t._flags[i.id+"_d180"]=!0),i.kind==="lat"&&c>90&&(t._flags[i.id+"_d90"]=!0);let u=r?r.dataset.h==="S"||r.dataset.h==="W":!1;!r&&c+l>0&&(t._flags[i.id+"_nohemi"]=!0),t[i.id]=(u?-1:1)*(Math.abs(c)+Math.abs(l)/60)}else if(i.kind==="signed"){let r=s.querySelector(".v").value.trim(),a=Dr(r);if(isNaN(a)){t[i.id]=r?NaN:null;continue}let o=s.querySelector(".sgn button.on");if(a<0){t[i.id]=a;continue}!o&&a!==0&&(t._flags[i.id+"_nosign"]=!0),t[i.id]=(o?+o.dataset.s:1)*a}else if(i.kind==="choice"){let r=s.querySelector(".opts button.on");t[i.id]=r?+r.dataset.i:null}else if(i.kind==="time"){let r=s.querySelector(".v").value.trim(),a=r.match(/^(\d{1,2})\s*[:h.,]?\s*(\d{2})?$/i);if(!a){t[i.id]=r?NaN:null;continue}t[i.id]=+a[1]*60+ +(a[2]||0)}else{let r=Dr(s.querySelector(".v").value);t[i.id]=isNaN(r)?s.querySelector(".v").value.trim()?NaN:null:r}}return t}function Ho(n){return n.show?n.show:n.kind==="lat"?gt(n.ans,n.dec??1):n.kind==="lon"?Ze(n.ans,n.dec??1):n.kind==="ang"?te(n.ans):n.kind==="time"?vt(n.ans):n.kind==="choice"?n.opts[n.ans]:n.kind==="signed"?(n.ans<0?"\u2212":"+")+Re(Math.abs(n.ans),n.dec??1)+(n.u2?" "+n.u2:""):Re(n.ans,n.dec??1)+(n.u?" "+n.u:"")}function p_(n,e){if(e==null||typeof e=="number"&&isNaN(e))return 1/0;if(n.kind==="lat")return Math.abs(e-n.ans)*60;if(n.kind==="lon")return Math.abs(xi(e-n.ans))*60;if(n.kind==="ang")return ko(e,n.ans);if(n.kind==="time"){let t=Math.abs(e-n.ans)%1440;return Math.min(t,1440-t)}return n.kind==="choice"?e===n.ans?0:1/0:n.kind==="signed"&&n.mod360?ko(e,n.ans):Math.abs(e-n.ans)}function $o(n,e){let t={},i=0,s=0;for(let c of n.fields){s++;let l=e[c.id],u;if(l==null)u="empty";else{let h=p_(c,l);u=h<=(c.tol??0)+1e-9?"ok":h<=(c.tolL??c.tol??0)+1e-9?"approx":"bad"}(u==="ok"||u==="approx")&&i++,t[c.id]=u}let r=[],a=e._flags||{};for(let c of n.fields)t[c.id]==="bad"&&(a[c.id+"_m60"]&&r.push(`<b>${c.label}</b> : tu as \xE9crit plus de 59 minutes. 60' = 1\xB0, il faut convertir (ex. 72' = 1\xB012').`),a[c.id+"_d180"]&&r.push(`<b>${c.label}</b> : une longitude ne d\xE9passe jamais 180\xB0. Au-del\xE0, on a franchi l'antim\xE9ridien : nouvelle longitude = 360\xB0 \u2212 total, et on change E \u2194 W.`),a[c.id+"_nosign"]&&r.push(`<b>${c.label}</b> : choisis le c\xF4t\xE9 (${(c.opts||["\u2212","+"]).join(" ou ")}).`),a[c.id+"_nohemi"]&&r.push(`<b>${c.label}</b> : choisis l'h\xE9misph\xE8re (${c.kind==="lat"?"N ou S":"E ou W"}).`),(c.kind==="lat"||c.kind==="lon")&&e[c.id]!=null&&Math.abs(c.ans)*60>(c.tolL||1)&&Math.abs(Math.abs(e[c.id])-Math.abs(c.ans))*60<=(c.tolL||1)&&Math.sign(e[c.id])!==Math.sign(c.ans)&&r.push(c.kind==="lat"?`<b>${c.label}</b> : le chiffre est bon mais pas l'h\xE9misph\xE8re. Tu as franchi l'\xE9quateur : on change N \u2194 S.`:`<b>${c.label}</b> : le chiffre est bon mais pas la lettre. Tu as franchi Greenwich (ou l'antim\xE9ridien) : on change E \u2194 W.`));let o=n.fields.some(c=>t[c.id]==="bad");for(let c of o?n.traps||[]:[])try{c.f(e,t)&&r.push(c.m)}catch{}return{res:t,ok:i,tot:s,all:i===s,msgs:[...new Set(r)].slice(0,3)}}var Me=(n,e,t)=>n!=null&&!isNaN(n)&&Math.abs(n-e)<=t,pn=(n,e,t)=>n!=null&&!isNaN(n)&&Math.abs(xi(n-e))*60<=t,ot=(n,e,t)=>n!=null&&!isNaN(n)&&ko(n,e)<=t,is=(n,e,t)=>n!=null&&!isNaN(n)&&Math.abs(n-e)*60<=t;var yn=1.852,Mi=(n,e)=>e?`${n} h ${String(e).padStart(2,"0")} min`:`${n} h`,Wo=(n,e)=>ne(Math.round(n*60),Math.round(e*60))/60,rd=n=>`cos(${Re(n,3)}\xB0) = ${k(Lt(n),3)}`,ad=n=>{let e=Math.floor(n/60+1e-9),t=n-e*60;return e?`${Re(n,1)}' = ${e} \xD7 60' + ${Re(t,1)}' = <b>${Pe(n,1)}</b>`:`<b>${Re(n,1)}'</b>`},od=n=>{let e=n/60,t=Math.floor(e);return t*60+Math.round((e-t)*100)};function ld(n,e){if(n===1){let h=ye([ne(6,99)*10,ne(100,1500),ne(10,40)*25]);return{D:h,txt:`pendant <b>${k(h)} NM</b>`,steps:[],alt:[]}}if(n===2){if(He(.45)){let m=ne(15,260)*10+ye([0,0,5]),p=m/yn;return{D:p,txt:`sur une distance sol de <b>${k(m)} km</b>`,steps:[{h:"La distance en NM",t:"Les calculs de latitude et de longitude se font en milles nautiques : on convertit d'abord les km.",c:`D = ${k(m)} km \xF7 1,852 = <b>${k(p,1)} NM</b>`,sc:{ph:"dist"}}],alt:[{D:m,m:"Tu as utilis\xE9 les <b>km</b> directement : il faut d'abord diviser par 1,852 pour avoir des NM."}]}}let h=ne(15,48)*10,d=ne(0,3),f=d===0?ne(6,11)*5:ye([0,10,15,20,30,40,45,50]),g=d+f/60,_=h*g;return{D:_,txt:`pendant <b>${Mi(d,f)}</b> \xE0 une vitesse sol de <b>${h} kt</b>`,steps:[{h:"La distance parcourue",t:"1 kt = 1 NM par heure. On met le temps en heures d\xE9cimales (les minutes \xF7 60), puis distance = vitesse \xD7 temps.",c:`t = ${Mi(d,f)} = ${d} + ${f}/60 = ${Re(g,3)} h<br>D = ${h} \xD7 ${Re(g,3)} = <b>${k(_,1)} NM</b>`,sc:{ph:"dist"}}],alt:f?[{D:h*(d+f/100),m:`Le temps : ${Mi(d,f)} = ${Re(g,3)} h (les minutes \xF7 60), et pas ${d},${String(f).padStart(2,"0")} h.`}]:[]}}let t=ne(20,80)*10+ye([0,0,5]),i=ne(5,35),s=He(.5),r=ne(1,4),a=ne(1,59),o=t/yn,c=o+(s?i:-i),l=r+a/60,u=c*l;return{D:u,txt:`pendant <b>${Mi(r,a)}</b> \xE0 une vitesse de <b>${k(t)} km/h</b>. Le vent moyen donne une composante de vent ${s?"arri\xE8re":"de face"} de <b>${i} kt</b>`,steps:[{h:"La vitesse sol",t:`On convertit la vitesse en n\u0153uds <b>avant</b> d'ajouter le vent (le vent est en kt). Vent ${s?"arri\xE8re : il pousse, on ajoute":"de face : il freine, on retire"}.`,c:`Vp = ${k(t)} \xF7 1,852 = ${k(o,1)} kt<br>Vs = ${k(o,1)} ${s?"+":"\u2212"} ${i} = <b>${k(c,1)} kt</b>`,sc:{ph:"dist"}},{h:"La distance",t:"Temps en heures d\xE9cimales (minutes \xF7 60), puis distance = vitesse sol \xD7 temps.",c:`t = ${Mi(r,a)} = ${r} + ${a}/60 = ${Re(l,3)} h<br>D = ${k(c,1)} \xD7 ${Re(l,3)} = <b>${k(u,1)} NM</b>`,sc:{ph:"dist"}}],alt:[{D:(t+(s?i:-i))*l,m:"Tu as gard\xE9 les <b>km/h</b> : convertis en kt (\xF7 1,852) avant d'ajouter le vent."},{D:(o+(s?-i:i))*l,m:`Le signe du vent : vent ${s?"arri\xE8re = +":"de face = \u2212"}.`},{D:c*(r+a/100),m:`Le temps : ${Mi(r,a)} = ${Re(l,3)} h (minutes \xF7 60), et pas ${r},${String(a).padStart(2,"0")} h.`},{D:o*l+(s?i:-i),m:"Le vent s'ajoute \xE0 la <b>vitesse</b>, avant de multiplier par le temps, pas \xE0 la distance."}]}}function Ec(n=1){let e=He(.5),t=e?360:180,i=e?1:-1,s=ld(n,"mer"),r=s.D,a=r/60,o,c=n>=2?He(.6):He(.25);if(a>150&&(c=!0),c){let p=Math.max(.3,a*.12),v=Math.min(a*.85,a-.3);o=-i*Wo(Math.min(p,v),v)}else He(.5)&&a<70?o=i*Wo(1,Math.max(1.2,78-a)):o=-i*Wo(Math.min(a+.5,79),Math.min(a+30,80));if(Math.abs(o+i*a)>82)return Ec(n);let l=(He(.5)?1:-1)*Wo(1,178),u=o+i*a,h=[{id:"lat",kind:"lat",label:"Latitude de B",ans:u,tol:Math.max(1,r*.002),tolL:Math.max(2.5,r*.01)},{id:"lon",kind:"lon",label:"Longitude de B",ans:l,tol:.6,tolL:1}],d=Math.abs(o)*60,f=r,g;Math.sign(o)===i||o===0?g={t:"On s'\xE9loigne de l'\xE9quateur : on <b>ajoute</b> la variation.",c:`${Pe(d)} + ${Pe(f)} = <b>${Pe(d+f)}</b>`}:d>f?g={t:"On se rapproche de l'\xE9quateur sans l'atteindre : on <b>retire</b>.",c:`${Pe(d)} \u2212 ${Pe(f)} = <b>${Pe(d-f)}</b>`}:g={t:`On part en ${o<0?"S":"N"} vers ${e?"le nord":"le sud"} : les ${Pe(d)} premiers servent \xE0 rejoindre l'\xE9quateur. Le reste passe <b>de l'autre c\xF4t\xE9</b> : on change ${o<0?"S \u2192 N":"N \u2192 S"}.`,c:`${Pe(f)} \u2212 ${Pe(d)} = <b>${Pe(f-d)}</b> ${u>=0?"N":"S"}`,sc:{ph:"cross"}};let _=[{h:`La route ${te(t===360?0:180).replace("000","360")}`,t:`Route vraie ${t}\xB0 = plein ${e?"nord":"sud"} : on suit le <b>m\xE9ridien</b>. La longitude ne bouge pas, seule la latitude change.`,sc:{ph:"start"}},...s.steps,{h:"Les NM en latitude",t:"Sur un m\xE9ridien, <b>1 NM = 1' de latitude</b>, partout. Pas de cosinus ici.",c:`\u0394L = ${k(r,1)} NM = ${ad(r)}`,sc:{ph:"move"}},{h:"La nouvelle latitude",t:g.t,c:g.c,sc:g.sc||{ph:"move"}},{h:"Le point B",c:`B : <b>${gt(u)} / ${Ze(l)}</b>`,t:"Longitude inchang\xE9e.",sc:{ph:"end"}}],m=[];for(let p of s.alt)m.push({f:v=>is(v.lat,o+i*p.D/60,2.5),m:p.m});return m.push({f:p=>Math.abs(o)>3&&is(p.lat,o+i*r/Lt(o)/60,2.5),m:"Pas de <b>cosinus</b> sur un m\xE9ridien : 1 NM = 1' de latitude partout. Le cos, c'est pour la longitude sur un parall\xE8le."}),m.push({f:p=>is(p.lat,o-i*a,2.5),m:`Mauvais sens : la route ${t}\xB0 va vers le <b>${e?"nord":"sud"}</b>.`}),m.push({f:p=>r%60>3&&is(Math.abs(p.lat),Math.abs(o+i*od(r)/60),1.5),m:`${k(r,1)}' \xF7 60 = ${Re(r/60,2)}\xB0 : la partie d\xE9cimale n'est <b>pas</b> des minutes. On retire des paquets de 60' : ${Pe(r)}.`}),m.push({f:(p,v)=>v.lon==="bad",m:"Sur un m\xE9ridien, la <b>longitude ne change pas</b> : recopie celle de A."}),{type:"meridien",lv:n,scene:"globe",title:"Monter ou descendre un m\xE9ridien",text:`<p>Point A : <b>${gt(o)} / ${Ze(l)}</b></p><p>Je me d\xE9place ${s.txt}, \xE0 la <b>route vraie ${t}\xB0</b>.</p>`,ask:"Coordonn\xE9es du point B ?",hint:"Route 360\xB0 ou 180\xB0 : seule la latitude change, et 1 NM = 1' de latitude.",fields:h,steps:_,traps:m,g:{A:[o,l],B:[u,l],path:"mer",D:r,dir:t}}}function Xo(n=1){let e=He(.5),t=e?270:90,i=e?-1:1,s=ld(n,"par"),r=s.D,a=He(n===1?.25:.4)?-1:1,o=n===3,c;for(let R=0;R<40&&(c=ne(n===1?20:15,62)*60+ne(0,59)+(o?ne(1,59)/60:0),!(r/Lt(c/60)<9900));R++);let l=c/60,u=Lt(l),h=r/u;if(h>10080)return Xo(n);let d=a*l,g=ye(n===1?["none","gw","gw","none"]:n===2?["gw","am","none","gw","am"]:["am","gw","am","none"]),_=h/60,m,p=(R,D)=>ne(Math.ceil(R*60),Math.floor(D*60))/60;if(g==="gw"&&_>.6){let R=Math.max(.15,_*.1),D=_-.3;m=-i*p(R,D)}else if(g==="am"&&_>.6){let R=180-_+.3,D=Math.min(179.7,180-_*.1);m=i*p(Math.max(R,.5),D)}else if(g="none",He(.5)&&_<178)m=i*p(.5,Math.max(.6,179.5-_));else if(_<178)m=-i*p(Math.min(_+.4,179),179.6);else return Xo(n);let v=Bt(m+i*_),A=[{id:"lat",kind:"lat",label:"Latitude de B",ans:d,tol:.6,tolL:1,dec:o?2:1,show:o?Nr(d)+` (= ${gt(d,2)})`:null},{id:"lon",kind:"lon",label:"Longitude de B",ans:v,tol:Math.max(1.5,h*.004),tolL:Math.max(2.5,h*.012)}],M=Math.abs(m)*60,w,T={ph:"move"},x=Math.sign(m)===-i;g==="none"&&!x?w={t:`En longitude ${m>=0?"E":"W"}, aller vers ${e?"l'ouest":"l'est"} nous \xE9loigne de Greenwich : on <b>ajoute</b>.`,c:`${Pe(M,1,!0)} + ${Pe(h,1,!0)} = <b>${Pe(M+h,1,!0)}</b> ${m>=0?"E":"W"}`}:g==="none"?w={t:`En longitude ${m>=0?"E":"W"}, aller vers ${e?"l'ouest":"l'est"} nous rapproche de Greenwich : on <b>retire</b>.`,c:`${Pe(M,1,!0)} \u2212 ${Pe(h,1,!0)} = <b>${Pe(M-h,1,!0)}</b> ${m>=0?"E":"W"}`}:g==="gw"?(w={t:`Greenwich (000\xB0) n'est qu'\xE0 ${Pe(M,1,!0)} : <b>on le franchit</b>. Ce qui reste passe de l'autre c\xF4t\xE9 : on change ${m>=0?"E \u2192 W":"W \u2192 E"}.`,c:`${Pe(h,1,!0)} \u2212 ${Pe(M,1,!0)} = <b>${Pe(h-M,1,!0)}</b> ${v>=0?"E":"W"}`},T={ph:"cross",at:0}):(w={t:`${Pe(M,1,!0)} + ${Pe(h,1,!0)} = ${Pe(M+h,1,!0)} : \xE7a d\xE9passe 180\xB0, on a <b>franchi l'antim\xE9ridien</b>. Nouvelle longitude = 360\xB0 \u2212 total, et on change ${m>=0?"E \u2192 W":"W \u2192 E"}.`,c:`360\xB0 \u2212 ${Pe(M+h,1,!0)} = <b>${Pe(360*60-M-h,1,!0)}</b> ${v>=0?"E":"W"}`},T={ph:"cross",at:180});let b=[{h:`La route ${t===90?"090":"270"}\xB0`,t:`Route vraie ${t===90?"090":"270"}\xB0 = plein ${e?"ouest":"est"} : on suit le <b>parall\xE8le</b>. La latitude ne bouge pas, seule la longitude change.`,sc:{ph:"start"}},...s.steps,{h:"Pourquoi le cosinus ?",t:`Plus on monte en latitude, plus le parall\xE8le est petit (rayon = R \xD7 cos L). \xC0 ${gt(d,0).replace("'","")}, 1' de longitude ne vaut que ${k(u,3)} NM. Donc une m\xEAme distance fait <b>plus</b> de minutes de longitude : on <b>divise</b> par cos L.`,c:`${o?`L = ${Nr(d).slice(2)} = ${Re(l,3)}\xB0<br>`:""}${rd(l)}`,sc:{ph:"cos"}},{h:"La variation de longitude",t:"Formule du parall\xE8le : \u0394G (en minutes) = distance (NM) \xF7 cos(latitude).",c:`\u0394G = ${k(r,1)} \xF7 ${k(u,3)} = ${k(h,1)}'<br>${ad(h)}`,sc:{ph:"move"}},{h:"La nouvelle longitude",t:w.t,c:w.c,sc:T},{h:"Le point B",t:"Latitude inchang\xE9e.",c:`B : <b>${o?Nr(d):gt(d)} / ${Ze(v)}</b>`,sc:{ph:"end"}}],E=R=>Bt(m+i*R/60),L=[];for(let R of s.alt)L.push({f:D=>pn(D.lon,E(R.D/u),Math.max(3,h*.01)),m:R.m});return L.push({f:R=>pn(R.lon,E(r),Math.max(3,r*.008)),m:"Tu as oubli\xE9 le <b>cosinus</b> : sur un parall\xE8le, \u0394G (') = distance \xF7 cos(latitude). Seul l'\xE9quateur a 1' = 1 NM."}),L.push({f:R=>pn(R.lon,E(r*u),Math.max(3,r*u*.01)),m:"Tu as <b>multipli\xE9</b> par le cosinus : il faut <b>diviser</b>. La variation de longitude est toujours plus grande que la distance."}),L.push({f:R=>pn(R.lon,Bt(m-i*_),Math.max(3,h*.01)),m:`Mauvais sens : route ${t===90?"090\xB0 = vers l'est":"270\xB0 = vers l'ouest"}. ${m>=0?"En E : vers l'est on ajoute":"En W : vers l'est on retire"}.`}),L.push({f:R=>h%60>4&&pn(R.lon,E(od(h)),2),m:`${k(h,1)}' \xF7 60 = ${Re(h/60,2)}\xB0 : la d\xE9cimale n'est <b>pas</b> des minutes. On retire des paquets de 60' : ${Pe(h,1,!0)}.`}),g==="am"&&L.push({f:R=>pn(Math.abs(R.lon),M/60+_-180,3),m:"Apr\xE8s l'antim\xE9ridien : nouvelle longitude = <b>360\xB0 \u2212 total</b> (pas total \u2212 180\xB0)."}),L.push({f:(R,D)=>D.lat==="bad",m:"Sur un parall\xE8le, la <b>latitude ne change pas</b>."}),{type:"parallele",lv:n,scene:"globe",title:"Filer sur un parall\xE8le",text:`<p>Point A : <b>${o?Nr(d)+" / "+Wu(m):gt(d)+" / "+Ze(m)}</b></p><p>J'effectue une navigation \xE0 la <b>route vraie ${t===90?"090":"270"}\xB0</b>, ${s.txt}.</p>`,ask:"Coordonn\xE9es du point B ?"+(o?` <small>(minutes d\xE9cimales accept\xE9es : 42" = 0,7')</small>`:""),hint:"Route 090\xB0/270\xB0 : seule la longitude change. \u0394G (') = distance (NM) \xF7 cos(latitude).",fields:A,steps:b,traps:L,g:{A:[d,m],B:[d,v],path:"par",D:r,dG:h,dir:t,cross:g}}}function Cc(n=1){let e=He(.35)?-1:1,t=ne(15,64)+ne(0,59)/60,i=e*t,s=Lt(t),r,a,o=n===1?"same":n===2?ye(["gw","same","gw"]):ye(["am","am","gw"]),c=(E,L)=>ne(Math.round(E*60),Math.round(L*60))/60;if(o==="same"){let E=He(.5)?1:-1;if(r=E*c(1,170),a=E*c(1,170),Math.abs(r-a)<3)return Cc(n)}else if(o==="gw"){let E=He(.5)?1:-1;r=E*c(.5,25),a=-E*c(.5,25)}else{let E=He(.5)?1:-1;r=E*c(155,179.5),a=-E*c(155,179.5)}let l=a-r;l>180&&(l-=360),l<-180&&(l+=360);let u=l>0,h=Math.abs(l)*60,d=h*s,f=ne(1,6),g=ye([0,5,10,12,15,20,24,30,36,40,45,48,50]),_=f+g/60,m=d/_,p=m*yn,v=n===3||He(.4),A=[{id:"dg",kind:"num",label:"\xC9cart de longitude \u0394G",u:"' (minutes)",ans:h,tol:.6,tolL:1.2,show:`${k(h,1)}' (${Pe(h,1,!0)})`},{id:"d",kind:"num",label:"Distance",u:"NM",ans:d,tol:Math.max(1,d*.004),tolL:Math.max(2,d*.012),dec:1},{id:"rv",kind:"ang",label:"Route vraie",ans:u?90:270,tol:0,tolL:0}];n>=2&&A.push(v?{id:"v",kind:"num",label:"Vitesse moyenne",u:"km/h",ans:p,tol:Math.max(1,p*.005),tolL:Math.max(4,p*.02),dec:0}:{id:"v",kind:"num",label:"Vitesse moyenne",u:"kt",ans:m,tol:Math.max(1,m*.005),tolL:Math.max(3,m*.02),dec:0});let M=Math.abs(r)*60,w=Math.abs(a)*60,T;o==="same"?T={t:"Les deux longitudes sont du m\xEAme c\xF4t\xE9 de Greenwich : on fait la <b>diff\xE9rence</b>.",c:`\u0394G = ${Pe(Math.max(M,w),1,!0)} \u2212 ${Pe(Math.min(M,w),1,!0)} = <b>${Pe(h,1,!0)}</b> = ${k(h,1)}'`}:o==="gw"?T={t:"Les points sont de part et d'autre de <b>Greenwich</b> : on <b>additionne</b> les deux longitudes.",c:`\u0394G = ${Pe(M,1,!0)} + ${Pe(w,1,!0)} = <b>${Pe(h,1,!0)}</b> = ${k(h,1)}'`}:T={t:"Les points sont de part et d'autre de l'<b>antim\xE9ridien</b> (180\xB0). Le plus court passe par 180\xB0 : on compte ce qu'il manque \xE0 chacun pour atteindre 180\xB0.",c:`${r>=0?"E":"W"} \u2192 180\xB0 : 180\xB0 \u2212 ${Pe(M,1,!0)} = ${Pe(10800-M,1,!0)}<br>180\xB0 \u2192 ${a>=0?"E":"W"} : 180\xB0 \u2212 ${Pe(w,1,!0)} = ${Pe(10800-w,1,!0)}<br>\u0394G = <b>${Pe(h,1,!0)}</b> = ${k(h,1)}'`};let x=[{h:"M\xEAme latitude",t:"A et B sont sur le m\xEAme parall\xE8le : on vole plein est ou plein ouest, la route reste 090\xB0 ou 270\xB0.",sc:{ph:"start"}},{h:"L'\xE9cart de longitude",t:T.t,c:T.c,sc:{ph:"arc"}},{h:"La distance",t:"Sur un parall\xE8le : distance (NM) = \u0394G (en minutes) \xD7 cos(latitude). On <b>multiplie</b> : la distance est plus petite que l'\xE9cart en minutes.",c:`${rd(t)}<br>D = ${k(h,1)} \xD7 ${k(s,3)} = <b>${k(d,1)} NM</b>`,sc:{ph:"move"}},{h:"La route",t:`Pour aller de A \xE0 B par le plus court, on part vers <b>${u?"l'est":"l'ouest"}</b>.`,c:`Route vraie = <b>${u?"090":"270"}\xB0</b>`,sc:{ph:"move"}}];n>=2&&x.push({h:"La vitesse",t:"Vitesse = distance \xF7 temps, avec le temps en heures d\xE9cimales.",c:`t = ${Mi(f,g)} = ${Re(_,3)} h<br>V = ${k(d,1)} \xF7 ${Re(_,3)} = ${k(m,1)} kt${v?`<br>\xD7 1,852 = <b>${k(p,0)} km/h</b>`:""}`,sc:{ph:"end"}});let b=[{f:E=>Me(E.dg,360*60-h,3)||Me(E.d,(360*60-h)*s,5),m:"Tu es pass\xE9 par le <b>long</b> chemin. Le plus court ne d\xE9passe jamais 180\xB0 d'\xE9cart de longitude."},{f:E=>o!=="same"&&Me(E.dg,Math.abs(M-w),2),m:"Les points sont de part et d'autre de la ligne : on <b>additionne</b> les morceaux de chaque c\xF4t\xE9."},{f:E=>o==="same"&&Me(E.dg,M+w,2),m:"M\xEAme c\xF4t\xE9 de Greenwich : on fait la <b>diff\xE9rence</b>, pas la somme."},{f:E=>Me(E.d,h,Math.max(3,h*.01)),m:"Tu as oubli\xE9 le <b>cos</b> : distance = \u0394G (') \xD7 cos(latitude)."},{f:E=>Me(E.d,h/s,Math.max(3,h/s*.01)),m:"Ici on cherche la distance \xE0 partir de \u0394G : on <b>multiplie</b> par cos L (on ne divise que dans l'autre sens)."},{f:E=>ot(E.rv,u?270:90,1),m:`La route : de A vers B le plus court est vers ${u?"l'est (090\xB0)":"l'ouest (270\xB0)"}.`}];return n>=2&&(b.push({f:E=>v?Me(E.v,m,Math.max(3,m*.02)):Me(E.v,p,Math.max(5,p*.02)),m:v?"On demande des <b>km/h</b> : multiplie les kt par 1,852.":"On demande des <b>kt</b>, pas des km/h."}),g&&b.push({f:E=>Me(E.v,(v?p:m)*_/(f+g/100),Math.max(3,(v?p:m)*.015)),m:`Le temps : ${Mi(f,g)} = ${Re(_,3)} h (minutes \xF7 60).`})),{type:"entre2",lv:n,scene:"globe",title:"Entre deux points du m\xEAme parall\xE8le",text:`<p>Point A : <b>${gt(i)} / ${Ze(r)}</b><br>Point B : <b>${gt(i)} / ${Ze(a)}</b></p>${n>=2?`<p>Il m'a fallu <b>${Mi(f,g)}</b> pour aller de A \xE0 B par le plus court, en suivant le parall\xE8le${v?" (vitesse demand\xE9e en km/h, sans tenir compte du vent)":""}.</p>`:"<p>On va de A \xE0 B par le plus court, en suivant le parall\xE8le.</p>"}`,ask:n>=2?"\xC9cart de longitude, distance, route vraie et vitesse ?":"\xC9cart de longitude, distance et route vraie ?",hint:"Distance = \u0394G (') \xD7 cos(latitude). Le plus court chemin fait moins de 180\xB0 d'\xE9cart.",fields:A,steps:x,traps:b,g:{A:[i,r],B:[i,a],path:"par",D:d,dG:h,dir:u?90:270,cross:o==="am"?"am":o==="gw"?"gw":"none"}}}var wc=(n,e,t)=>e==="vn"||e==="vs"?n?270:90:n?e==="up"?270+t:270-t:e==="up"?90-t:90+t;function cd(n=1,e){let t=e||(n===1?ye(["node","node","vertex"]):n===2?ye(["vertex","node","anti"]):ye(["table","table","vertex"])),i=He(.5),s=i?-1:1,r=(M,w)=>ne(Math.round(M*60),Math.round(w*60))/60;if(t==="node"){let M=ye([20,25,30,35,40,45,50,55,60,65]),w=He(.5),T=wc(i,w?"up":"dn",M),x=(He(.5)?1:-1)*r(10,178),b=Bt(x+s*90),E=w?M:-M,L=[{id:"lat",kind:"lat",label:"Latitude de B",ans:E,tol:.5,tolL:1,dec:0},{id:"lon",kind:"lon",label:"Longitude de B",ans:b,tol:.5,tolL:1,dec:0},{id:"rb",kind:"ang",label:"Route vraie en B",ans:i?270:90,tol:0,tolL:0}],R=[{h:"O\xF9 est A ?",t:"A est sur l'\xE9quateur : c'est un <b>n\u0153ud</b> du grand cercle (l'endroit o\xF9 il coupe l'\xE9quateur).",sc:{ph:"start"}},{h:"La distance en degr\xE9s",t:"1\xB0 d'arc de grand cercle = 60 NM.",c:"5 400 NM \xF7 60 = <b>90\xB0</b> = un quart de grand cercle",sc:{ph:"gc"}},{h:"La latitude du vertex",t:`Au n\u0153ud, l'angle entre la route et l'\xE9quateur (090\xB0 ou 270\xB0) est \xE9gal \xE0 la latitude du vertex. Route ${te(T)} : ${i?"\xE0 "+Math.abs(T-270)+"\xB0 de l'ouest (270\xB0)":"\xE0 "+Math.abs(90-T)+"\xB0 de l'est (090\xB0)"}, et elle part vers le <b>${w?"nord":"sud"}</b>.`,c:`Lv = <b>${M}\xB0 ${w?"N":"S"}</b>`,sc:{ph:"gc"}},{h:"N\u0153ud \u2192 vertex = 90\xB0",t:"Entre un n\u0153ud et un vertex, il y a toujours 90\xB0 de longitude. On a parcouru exactement 90\xB0 d'arc : B est le <b>vertex</b>.",c:`${Ze(x,0)} ${i?"\u2212":"+"} 90\xB0 (vers ${i?"l'ouest":"l'est"}) \u2192 <b>${Ze(b,0)}</b>`,sc:{ph:"move"}},{h:"La route au vertex",t:"Au vertex on est au plus haut (ou au plus bas) : la route est parall\xE8le \xE0 l'\xE9quateur.",c:`Rv = <b>${i?"270":"090"}\xB0</b> \xB7 B : <b>${gt(E,0)} / ${Ze(b,0)}</b>`,sc:{ph:"end"}}],D=[{f:F=>is(Math.abs(F.lat),90-M,1)&&M!==45,m:"La latitude du vertex = l'angle entre la route et l'<b>\xE9quateur</b> (090\xB0/270\xB0), pas avec le m\xE9ridien."},{f:F=>pn(F.lon,Bt(x-s*90),1),m:`Mauvais sens : la route ${te(T)} part vers ${i?"l'ouest":"l'est"}.`},{f:F=>F.lon!=null&&Math.abs(x+s*90)>180&&pn(Math.abs(F.lon),Math.abs(x+s*90)-180,1),m:"Apr\xE8s 180\xB0, nouvelle longitude = 360\xB0 \u2212 total, et on change E \u2194 W."},{f:F=>ot(F.rb,T,1),m:"La route change le long d'un grand cercle : au vertex elle vaut 090\xB0 ou 270\xB0."}];return{type:"gc",lv:n,scene:"globe",title:"Grand cercle : n\u0153uds et vertex",text:`<p>Point A : <b>${gt(0,0).replace("N ","")} / ${Ze(x,0)}</b> (sur l'\xE9quateur)</p><p>Je me d\xE9place de <b>5 400 NM</b> sur un grand cercle, \xE0 la <b>route vraie initiale ${te(T)}</b>.</p>`,ask:"Coordonn\xE9es du point B et route vraie en B ?",hint:"5 400 NM = 90\xB0 d'arc. N\u0153ud \u2192 vertex = 90\xB0 de longitude. Lv = angle entre la route et l'\xE9quateur.",fields:L,steps:R,traps:D,g:{gc:{lat:E,lon:b},A:[0,x],B:[E,b],start:"node",west:i,frac:.25,path:"gc"}}}if(t==="anti"){let M=r(15,70),w=(He(.5)?1:-1)*r(5,175),T=He(.5)?1:-1,x=-T*M,b=Bt(w+180),E=[{id:"lat",kind:"lat",label:"Latitude de B",ans:x,tol:.5,tolL:1},{id:"lon",kind:"lon",label:"Longitude de B",ans:b,tol:.5,tolL:1},{id:"rb",kind:"ang",label:"Route vraie en B",ans:i?270:90,tol:0,tolL:0}],L=[{h:"O\xF9 est A ?",t:`Route ${i?"270":"090"}\xB0 sur un grand cercle : on est tangent au parall\xE8le, donc A est un <b>vertex</b>.`,sc:{ph:"start"}},{h:"10 800 NM",t:"10 800 NM \xF7 60 = 180\xB0 d'arc = un <b>demi grand cercle</b>. On arrive \xE0 l'<b>antipode</b> : le point diam\xE9tralement oppos\xE9.",c:"Vertex \u2192 n\u0153ud (90\xB0) \u2192 vertex oppos\xE9 (90\xB0)",sc:{ph:"move"}},{h:"Coordonn\xE9es de l'antipode",t:"M\xEAme latitude dans l'autre h\xE9misph\xE8re, longitude \xB1 180\xB0.",c:`${gt(T*M)} \u2192 <b>${gt(x)}</b><br>${Ze(w)} : ${w>=0?`${Pe(Math.abs(w)*60,1,!0)} \u2212 180\xB0 \u2192 `:`180\xB0 \u2212 ${Pe(Math.abs(w)*60,1,!0)} = `}<b>${Ze(b)}</b>`,sc:{ph:"end"}},{h:"La route en B",t:"B est l'autre vertex : la route y vaut encore 090\xB0 ou 270\xB0, dans le m\xEAme sens de parcours.",c:`Rv = <b>${i?"270":"090"}\xB0</b>`,sc:{ph:"end"}}],R=[{f:D=>is(D.lat,T*M,1),m:"Le vertex oppos\xE9 est dans l'<b>autre h\xE9misph\xE8re</b> : m\xEAme latitude, lettre invers\xE9e."},{f:D=>pn(D.lon,-w,1),m:"Antipode : longitude \xB1 <b>180\xB0</b> (pas le sym\xE9trique par rapport \xE0 Greenwich)."}];return{type:"gc",lv:n,scene:"globe",title:"Grand cercle : n\u0153uds et vertex",text:`<p>Point A : <b>${gt(T*M)} / ${Ze(w)}</b></p><p>Je me d\xE9place de <b>10 800 NM</b> sur un grand cercle, \xE0 la <b>route vraie initiale ${i?"270":"090"}\xB0</b>.</p>`,ask:"Coordonn\xE9es du point B et route vraie en B ?",hint:"10 800 NM = 180\xB0 d'arc : c'est l'antipode.",fields:E,steps:L,traps:R,g:{gc:{lat:T*M,lon:w},A:[T*M,w],B:[x,b],start:"vertex",west:i,frac:.5,path:"gc"}}}let a=ye([30,35,40,45,50,55,60])+0,o=He(.5)?1:-1,c=(He(.5)?1:-1)*r(2,178),l=Bt(c+s*90),u=Bt(c+180),h=Bt(c+s*270),d=o>0?"dn":"up",f=o>0?"up":"dn",g=wc(i,d,a),_=wc(i,f,a),m=t==="vertex"?[{id:"n1",kind:"lon",label:"Longitude du n\u0153ud 1",ans:l,tol:.5,tolL:1},{id:"r1",kind:"ang",label:"Route vraie au n\u0153ud 1",ans:g,tol:0,tolL:1},{id:"d",kind:"num",label:"Distance A \u2192 n\u0153ud 1",u:"NM",ans:5400,tol:0,tolL:0,dec:0}]:[{id:"n1",kind:"lon",label:"Longitude du n\u0153ud 1",ans:l,tol:.5,tolL:1},{id:"v2a",kind:"lat",label:"Latitude du vertex oppos\xE9",ans:-o*a,tol:.5,tolL:1,dec:0},{id:"v2o",kind:"lon",label:"Longitude du vertex oppos\xE9",ans:u,tol:.5,tolL:1},{id:"n2",kind:"lon",label:"Longitude du n\u0153ud 2",ans:h,tol:.5,tolL:1},{id:"r1",kind:"ang",label:"Route au n\u0153ud 1",ans:g,tol:0,tolL:1},{id:"r2",kind:"ang",label:"Route au n\u0153ud 2",ans:_,tol:0,tolL:1},{id:"d",kind:"num",label:`Distance jusqu'au 1er passage au vertex ${o>0?"S":"N"}`,u:"NM",ans:10800,tol:0,tolL:0,dec:0}],p=o>0?"le plus au nord (le plus haut)":"le plus au sud (le plus bas)",v=[{h:"O\xF9 est A ?",t:`A est le point ${p} du grand cercle : c'est le <b>vertex ${o>0?"N":"S"}</b>. Au vertex la route vaut ${i?"270":"090"}\xB0.`,sc:{ph:"start"}},{h:"Les 4 points particuliers",t:"Les n\u0153uds sont sur l'\xE9quateur, \xE0 <b>90\xB0</b> de longitude des vertex. Le vertex oppos\xE9 est \xE0 <b>180\xB0</b>, \xE0 la m\xEAme latitude dans l'autre h\xE9misph\xE8re.",c:`N\u0153ud 1 : ${Ze(c)} ${i?"\u2212":"+"} 90\xB0 \u2192 <b>${Ze(l)}</b><br>Vertex ${o>0?"S":"N"} : <b>${gt(-o*a,0)} / ${Ze(u)}</b><br>N\u0153ud 2 : <b>${Ze(h)}</b>`,sc:{ph:"gc"}},{h:"La route aux n\u0153uds",t:`Au n\u0153ud, la route coupe l'\xE9quateur avec un angle \xE9gal \xE0 la latitude du vertex (${a}\xB0). Au n\u0153ud 1 on ${o>0?"descend vers le sud":"monte vers le nord"}, au n\u0153ud 2 on ${o>0?"remonte":"redescend"}.`,c:`N\u0153ud 1 : ${i?"270":"090"}\xB0 ${g>(i?270:90)?"+":"\u2212"} ${a}\xB0 = <b>${te(g)}</b><br>N\u0153ud 2 : <b>${te(_)}</b>`,sc:{ph:"move"}},{h:"Les distances",t:"1\xB0 d'arc = 60 NM. Vertex \u2192 n\u0153ud = 90\xB0 = 5 400 NM ; vertex \u2192 vertex = 180\xB0 = 10 800 NM.",c:t==="vertex"?"A \u2192 n\u0153ud 1 = <b>5 400 NM</b>":"A \u2192 vertex oppos\xE9 = 180 \xD7 60 = <b>10 800 NM</b>",sc:{ph:"end"}}],A=[{f:M=>pn(M.n1,Bt(c-s*90),1),m:`Mauvais sens : on part vers ${i?"l'ouest (on retire 90\xB0)":"l'est (on ajoute 90\xB0)"}.`},{f:M=>ot(M.r1,_,1)&&g!==_,m:`Au n\u0153ud 1 on ${o>0?"descend (on vient du vertex N)":"monte (on vient du vertex S)"} : la route est ${te(g)}.`},{f:M=>M.n1!=null&&Math.abs(c+s*90)>180&&pn(Math.abs(M.n1),Math.abs(c+s*90)-180,1),m:"Au-del\xE0 de 180\xB0 : nouvelle longitude = 360\xB0 \u2212 total, et on change E \u2194 W."},{f:M=>Me(M.d,5400,1)&&t!=="vertex",m:"Vertex \u2192 vertex oppos\xE9 = un <b>demi</b> grand cercle = 10 800 NM."}];return{type:"gc",lv:n,scene:"globe",title:"Grand cercle : n\u0153uds et vertex",text:`<p>Je suis sur un grand cercle, au point de latitude ${p} : <b>${gt(o*a,0)} / ${Ze(c)}</b>.</p><p>Je me d\xE9place vers <b>${i?"l'ouest":"l'est"}</b>.</p>`,ask:t==="vertex"?"Le premier n\u0153ud : longitude, route, distance ?":"Les points particuliers, les routes aux n\u0153uds et la distance ?",hint:"N\u0153uds \xE0 \xB190\xB0 de longitude du vertex ; vertex oppos\xE9 \xE0 180\xB0. Route au n\u0153ud = 090\xB0/270\xB0 \xB1 latitude du vertex.",fields:m,steps:v,traps:A,g:{gc:{lat:o*a,lon:c},A:[o*a,c],B:t==="vertex"?[0,l]:[-o*a,u],start:"vertex",west:i,frac:t==="vertex"?.25:.5,path:"gc",marks:!0}}}function hd(n=1){let e=[],t=n===1?["nmkm","kmnm","ftm","dms"]:n===2?["nmkm","kmnm","fl","dms","ddec","tps","mgrs"]:["fl","ddec","tps","mgrs","mft","dms"],i=[];for(;i.length<3;){let c=ye(t);i.includes(c)||i.push(c)}let s=[],r=[],a=[],o=[];return i.forEach((c,l)=>{let u="q"+l;if(c==="nmkm"){let h=ne(12,480);a.push(`${k(h)} NM = ? km`),s.push({id:u,kind:"num",label:`${k(h)} NM en km`,u:"km",ans:h*yn,tol:Math.max(.6,h*yn*.004),tolL:h*yn*.03,dec:1}),r.push({h:`${k(h)} NM en km`,t:"1 NM = 1,852 km. De t\xEAte : \xD7 2 \u2212 10 %.",c:`${k(h)} \xD7 1,852 = <b>${k(h*yn,1)} km</b> \xB7 de t\xEAte : ${k(2*h)} \u2212 ${k(.2*h,1)} \u2248 ${k(1.8*h,0)} km`,sc:{ph:"conv",k:c}}),o.push({f:d=>Me(d[u],h/yn,1),m:"NM \u2192 km : on <b>multiplie</b> par 1,852 (un mille est plus long qu'un km)."})}if(c==="kmnm"){let h=ne(20,900);a.push(`${k(h)} km = ? NM`),s.push({id:u,kind:"num",label:`${k(h)} km en NM`,u:"NM",ans:h/yn,tol:Math.max(.6,h/yn*.004),tolL:h/yn*.03,dec:1}),r.push({h:`${k(h)} km en NM`,t:"On divise par 1,852. De t\xEAte : \xF7 2 + 10 %.",c:`${k(h)} \xF7 1,852 = <b>${k(h/yn,1)} NM</b> \xB7 de t\xEAte : ${k(h/2,1)} + ${k(h/20,1)} \u2248 ${k(h*.55,0)} NM`,sc:{ph:"conv",k:c}}),o.push({f:d=>Me(d[u],h*yn,2),m:"km \u2192 NM : on <b>divise</b> par 1,852."})}if(c==="ftm"){let h=ne(5,120)*100;a.push(`${k(h)} ft = ? m`),s.push({id:u,kind:"num",label:`${k(h)} ft en m`,u:"m",ans:h*.3048,tol:Math.max(1,h*.3048*.003),tolL:h*.3048*.03,dec:0}),r.push({h:`${k(h)} ft en m`,t:"1 ft = 0,3048 m. De t\xEAte : \xD7 0,3.",c:`${k(h)} \xD7 0,3048 = <b>${k(h*.3048,0)} m</b>`,sc:{ph:"conv",k:c}})}if(c==="mft"){let h=ne(3,90)*100;a.push(`${k(h)} m = ? ft`),s.push({id:u,kind:"num",label:`${k(h)} m en ft`,u:"ft",ans:h/.3048,tol:Math.max(2,h/.3048*.003),tolL:h/.3048*.03,dec:0}),r.push({h:`${k(h)} m en ft`,t:"1 m = 3,2808 ft. De t\xEAte : \xD7 3 + 10 %.",c:`${k(h)} \xD7 3,2808 = <b>${k(h/.3048,0)} ft</b>`,sc:{ph:"conv",k:c}})}if(c==="fl"){let h=ne(5,39)*10+ye([0,5]);a.push(`FL ${h} = ? m`),s.push({id:u,kind:"num",label:`FL ${h} en m\xE8tres`,u:"m",ans:h*100*.3048,tol:3,tolL:h*30.48*.02,dec:0}),r.push({h:`FL ${h} en m\xE8tres`,t:"Un niveau de vol se lit en centaines de pieds.",c:`FL ${h} = ${k(h*100)} ft \xD7 0,3048 = <b>${k(h*30.48,0)} m</b>`,sc:{ph:"conv",k:c}}),o.push({f:d=>Me(d[u],h*.3048,1)||Me(d[u],h*10*.3048,2),m:"FL = centaines de pieds : FL 135 = 13 500 ft."})}if(c==="dms"){let h=ne(1,89),d=ne(0,59),f=ne(1,59);a.push(`${h}\xB0${String(d).padStart(2,"0")}'${String(f).padStart(2,"0")}" en minutes d\xE9cimales`),s.push({id:u,kind:"num",label:`${h}\xB0${d}'${f}" : les minutes d\xE9cimales`,u:"'",ans:d+f/60,tol:.011,tolL:.02,dec:2,show:`${h}\xB0${k(d+f/60,2)}'`}),r.push({h:"Secondes \u2192 minutes",t:`On divise les secondes par 60 (60" = 1').`,c:`${f}" \xF7 60 = ${k(f/60,2)}' \u2192 <b>${h}\xB0${k(d+f/60,2)}'</b>`,sc:{ph:"conv",k:c}}),o.push({f:g=>Me(g[u],d+f/100,.006),m:"Les secondes ne sont pas des centi\xE8mes de minute : on <b>divise par 60</b>."})}if(c==="ddec"){let h=ne(1,60),d=ne(1,59),f=He(.5);a.push(`${f?"W":"E"} ${String(h).padStart(3,"0")}\xB0${String(d).padStart(2,"0")}' en degr\xE9s d\xE9cimaux (avec le signe)`);let g=(f?-1:1)*(h+d/60);s.push({id:u,kind:"signed",opts:["\u2212 (W/S)","+ (E/N)"],u2:"\xB0",label:`${f?"W":"E"} ${h}\xB0${d}' en degr\xE9s d\xE9cimaux`,ans:g,tol:6e-4,tolL:.002,dec:4,show:k(g,4)}),r.push({h:"Degr\xE9s d\xE9cimaux",t:"Minutes \xF7 60. Ouest (et Sud) = signe moins.",c:`${d} \xF7 60 = ${k(d/60,4)} \u2192 <b>${k(g,4)}</b>`,sc:{ph:"conv",k:c}}),o.push({f:_=>Me(Math.abs(_[u]??0),h+d/100,.002),m:`${h}\xB0${d}' \u2260 ${h},${d} : les minutes se divisent par 60.`}),o.push({f:_=>f&&Me(_[u],-g,.002),m:"Longitude Ouest : le signe est <b>moins</b>."})}if(c==="tps"){let h=ne(60,420),d=ne(12,48)*10;a.push(`${h} NM \xE0 ${d} kt : dur\xE9e en minutes`),s.push({id:u,kind:"num",label:`${h} NM \xE0 ${d} kt (minutes)`,u:"min",ans:h*60/d,tol:.3,tolL:1,dec:1,show:`${k(h*60/d,1)} min (${m_(h*60/d)})`}),r.push({h:"La dur\xE9e",t:"Temps (min) = distance \xD7 60 \xF7 vitesse.",c:`${h} \xD7 60 \xF7 ${d} = <b>${k(h*60/d,1)} min</b>`,sc:{ph:"conv",k:c}}),o.push({f:f=>Me(f[u],h/d*100,1),m:"Des heures d\xE9cimales ne sont pas des minutes : \xD7 60."})}if(c==="mgrs"){let h=ye([4,6,8,10]),d={4:1e3,6:100,8:10,10:1}[h];a.push(`Coordonn\xE9e MGRS \xE0 ${h} chiffres : pr\xE9cision en m\xE8tres`),s.push({id:u,kind:"num",label:`MGRS ${h} chiffres : pr\xE9cision`,u:"m",ans:d,tol:0,tolL:0,dec:0}),r.push({h:`MGRS \xE0 ${h} chiffres`,t:"4 chiffres = 1 km \xB7 6 = 100 m \xB7 8 = 10 m \xB7 10 = 1 m.",c:`<b>${k(d)} m</b>`,sc:{ph:"conv",k:c}})}}),{type:"conv",lv:n,scene:"conv",title:"Conversions express",text:`<ol>${a.map(c=>`<li>${c}</li>`).join("")}</ol>`,ask:"Tes r\xE9ponses :",hint:`1 NM = 1,852 km \xB7 1 ft = 0,3048 m \xB7 60" = 1' \xB7 60' = 1\xB0.`,fields:s,steps:r,traps:o,g:{list:i}}}function m_(n){let e=Math.round(n),t=Math.floor(e/60);return t?`${t} h ${String(e%60).padStart(2,"0")}`:`${e} min`}var Vi=1.852,tn=n=>k(n);function ud(n=1,e){let t=e||(n===1?ye(["cmkm","mesure","reel"]):n===2?ye(["mesure","reel","merc","quad"]):ye(["merc","mercL","etal","quad"]));if(t==="cmkm"){let l=ye([2,2.5,5,10,20,25,50]),u=l*1e5;return Hn("echelle",n,"scale",{text:`<p>Sur une carte, <b>1 cm</b> repr\xE9sente <b>${Re(l,1)} km</b> sur le terrain.</p>`,ask:"\xC9chelle de la carte : 1 / N. Donne N.",hint:"E = distance carte \xF7 distance r\xE9elle, dans la m\xEAme unit\xE9 : 1 km = 100 000 cm.",fields:[{id:"n",kind:"num",label:"D\xE9nominateur N",ans:u,tol:0,tolL:0,dec:0}],steps:[{h:"M\xEAme unit\xE9",t:"Une \xE9chelle n'a pas d'unit\xE9 : on met les deux distances en cm. 1 km = 1 000 m = 100 000 cm.",c:`${Re(l,1)} km = <b>${tn(u)} cm</b>`,sc:{ph:"ruler",cm:1,km:l}},{h:"L'\xE9chelle",t:"E = distance carte \xF7 distance r\xE9elle = 1 / N.",c:`E = 1 cm / ${tn(u)} cm = <b>1 / ${tn(u)}</b>`,sc:{ph:"ruler",cm:1,km:l}},{h:"Grande ou petite ?",t:u<=25e4?"Petit d\xE9nominateur = <b>grande \xE9chelle</b> : petite zone, beaucoup de d\xE9tails.":"Grand d\xE9nominateur = <b>petite \xE9chelle</b> : grande zone, peu de d\xE9tails.",sc:{ph:"ruler",cm:1,km:l}}],traps:[{f:h=>Me(h.n,l*1e3,0)||Me(h.n,l*1e4,0)||Me(h.n,l*1e6,0),m:"1 km = <b>100 000 cm</b> (1 000 m \xD7 100 cm)."}],g:{kind:"ruler",cm:1,km:l}})}if(t==="mesure"){let l=ye([25e4,5e5,5e5,1e6]),u=ne(15,160)/10,h=u*l/1e5,d=h/Vi;return Hn("echelle",n,"scale",{text:`<p>Sur une carte au <b>1 / ${tn(l)}</b>, tu mesures <b>${Re(u,1)} cm</b> entre deux points tournants.</p>`,ask:"Distance r\xE9elle en km et en NM ?",hint:"R\xE9el = carte \xD7 N. Puis cm \u2192 km (\xF7 100 000) et km \u2192 NM (\xF7 1,852).",fields:[{id:"km",kind:"num",label:"Distance r\xE9elle",u:"km",ans:h,tol:.05,tolL:h*.01,dec:2},{id:"nm",kind:"num",label:"Distance r\xE9elle",u:"NM",ans:d,tol:Math.max(.1,d*.005),tolL:d*.03,dec:1}],steps:[{h:"Carte \u2192 terrain",t:`\xC0 1 / ${tn(l)}, 1 cm sur la carte = ${tn(l)} cm sur le terrain = ${Re(l/1e5,1)} km.`,c:`${Re(u,1)} \xD7 ${Re(l/1e5,1)} = <b>${Re(h,2)} km</b>`,sc:{ph:"ruler",cm:u,km:h}},{h:"En NM",t:"On divise par 1,852.",c:`${Re(h,2)} \xF7 1,852 = <b>${k(d,1)} NM</b>`,sc:{ph:"ruler",cm:u,km:h,nm:d}}],traps:[{f:f=>Me(f.km,u*l/1e3,1)||Me(f.km,u*l/1e6,.05),m:"Attention aux unit\xE9s : 1 km = 100 000 cm."},{f:f=>Me(f.nm,h*Vi,.5),m:"km \u2192 NM : on <b>divise</b> par 1,852."}],g:{kind:"ruler",cm:u,km:h,den:l}})}if(t==="reel"){let l=ye([25e4,5e5,1e6]),u=ne(8,90),h=u*Vi,d=h*1e5/l;return Hn("echelle",n,"scale",{text:`<p>Deux rep\xE8res sont \xE0 <b>${u} NM</b> l'un de l'autre. Tu les places sur une carte au <b>1 / ${tn(l)}</b>.</p>`,ask:"Longueur sur la carte, en cm ?",hint:"NM \u2192 km (\xD7 1,852), puis carte = r\xE9el \xF7 N.",fields:[{id:"cm",kind:"num",label:"Longueur sur la carte",u:"cm",ans:d,tol:Math.max(.05,d*.005),tolL:d*.03,dec:1}],steps:[{h:"En km",t:"1 NM = 1,852 km.",c:`${u} \xD7 1,852 = <b>${Re(h,2)} km</b>`,sc:{ph:"ruler",cm:d,km:h}},{h:"Sur la carte",t:`\xC0 1 / ${tn(l)}, 1 cm = ${Re(l/1e5,1)} km. On divise.`,c:`${Re(h,2)} \xF7 ${Re(l/1e5,1)} = <b>${k(d,1)} cm</b>`,sc:{ph:"ruler",cm:d,km:h,nm:u}}],traps:[{f:f=>Me(f.cm,u*1e5/l,.2),m:"Convertis d'abord les NM en km (\xD7 1,852)."}],g:{kind:"ruler",cm:d,km:h,den:l}})}if(t==="merc"){let l=ye([1852e4,926e4,6e6,5e6,3704e3]),u=ye([30,40,45,50,60,70]),h=l*Lt(u),d=l/1e3/1852,f=h/1e3/1852;return Hn("echelle",n,"merc",{text:`<p>Carte en projection de <b>Mercator directe</b>, exacte \xE0 l'\xE9quateur : <b>E0 = 1 / ${tn(l)}</b>.</p>`,ask:`\xC9chelle locale \xE0 la latitude ${u}\xB0 (1 / N), et combien de NM vaut 1 mm \xE0 cette latitude ?`,hint:"Sur une Mercator, l'\xE9chelle grossit en 1/cos L : le d\xE9nominateur est multipli\xE9 par cos L.",fields:[{id:"n",kind:"num",label:`D\xE9nominateur \xE0 ${u}\xB0`,ans:h,tol:Math.max(1e3,h*.003),tolL:h*.03,dec:0},{id:"mm",kind:"num",label:`1 mm \xE0 ${u}\xB0 vaut`,u:"NM",ans:f,tol:Math.max(.02,f*.01),tolL:f*.04,dec:2}],steps:[{h:"Ce que fait Mercator",t:"Les parall\xE8les s'\xE9cartent de plus en plus en montant : la carte <b>grossit</b> les choses en 1/cos L. L'\xE9chelle augmente, donc le d\xE9nominateur <b>diminue</b>.",sc:{ph:"merc",L:u}},{h:"L'\xE9chelle locale",t:"N(L) = N0 \xD7 cos L.",c:`cos ${u}\xB0 = ${k(Lt(u),3)}<br>N = ${tn(l)} \xD7 ${k(Lt(u),3)} = <b>${tn(Math.round(h))}</b>`,sc:{ph:"merc",L:u}},{h:"1 mm sur la carte",t:"1 mm \xD7 N = la distance r\xE9elle en mm, puis on passe en NM (1 NM = 1 852 000 mm).",c:`\xC0 l'\xE9quateur : 1 mm = ${Re(d,2)} NM<br>\xC0 ${u}\xB0 : 1 mm = ${tn(Math.round(h))} mm = <b>${Re(f,2)} NM</b>`,sc:{ph:"merc",L:u}}],traps:[{f:g=>Me(g.n,l/Lt(u),l*.02),m:"Le d\xE9nominateur <b>diminue</b> avec la latitude (la carte grossit) : on multiplie N0 par cos L."}],g:{kind:"merc",L:u,N0:l}})}if(t==="mercL"){let l=ye([1852e4,12e6,926e4]),u=ye([.2,.25,.4,.5,.6,.75,.8]),h=l*u,d=Math.acos(u)*ti;return Hn("echelle",n,"merc",{text:`<p>Carte de <b>Mercator directe</b>, exacte \xE0 l'\xE9quateur : <b>E0 = 1 / ${tn(l)}</b>.</p>`,ask:`\xC0 quelle latitude l'\xE9chelle vaut-elle <b>1 / ${tn(h)}</b> ?`,hint:"cos L = N(L) \xF7 N0.",fields:[{id:"l",kind:"num",label:"Latitude",u:"\xB0",ans:d,tol:.15,tolL:.6,dec:1}],steps:[{h:"La loi de Mercator",t:"N(L) = N0 \xD7 cos L, donc cos L = N(L) \xF7 N0.",c:`cos L = ${tn(h)} \xF7 ${tn(l)} = <b>${Re(u,2)}</b>`,sc:{ph:"merc",L:d}},{h:"La latitude",t:"On prend l'arc cosinus (calculatrice en degr\xE9s).",c:`L = arccos(${Re(u,2)}) = <b>${k(d,1)}\xB0</b> (N ou S)`,sc:{ph:"merc",L:d}}],traps:[],g:{kind:"merc",L:d,N0:l,hideL:!0}})}if(t==="etal"){let l=ye([2,3,4,5]),u=ne(25,65),h=l*60*Lt(u),d=ne(12,30)*10;return Hn("echelle",n,"merc",{text:`<p>Sur une carte de Mercator, deux m\xE9ridiens s\xE9par\xE9s de <b>${l}\xB0</b> de longitude sont \xE0 <b>${d} mm</b> l'un de l'autre. Le cartouche indique que ces ${d} mm repr\xE9sentent <b>${k(h,1)} NM</b> au parall\xE8le d'\xE9chelle conserv\xE9e.</p>`,ask:"\xC0 quelle latitude est ce parall\xE8le ?",hint:"\xC0 l'\xE9quateur, \u0394G\xB0 \xD7 60 = NM. Sur le parall\xE8le L : d = \u0394G(') \xD7 cos L.",fields:[{id:"l",kind:"num",label:"Latitude",u:"\xB0",ans:u,tol:.3,tolL:1,dec:1}],steps:[{h:"\xC0 l'\xE9quateur",t:"Sur l'\xE9quateur, 1' de longitude = 1 NM.",c:`${l}\xB0 = ${l*60}' = <b>${l*60} NM</b>`,sc:{ph:"merc",L:u}},{h:"Au parall\xE8le L",t:"La m\xEAme diff\xE9rence de longitude vaut d = \u0394G \xD7 cos L.",c:`cos L = ${k(h,1)} \xF7 ${l*60} = ${k(Lt(u),3)}<br>L = arccos(${k(Lt(u),3)}) = <b>${k(u,1)}\xB0</b>`,sc:{ph:"merc",L:u}}],traps:[],g:{kind:"merc",L:u,hideL:!0}})}let i=ne(41,51)+ye([0,.5]),s=5e5,r=30,a=30*Lt(i),o=r*Vi*1e5/s,c=a*Vi*1e5/s;return Hn("echelle",n,"quad",{text:`<p>Sur la carte OACI au <b>1 / 500 000</b>, un quadrangle est le rectangle compris entre deux parall\xE8les et deux m\xE9ridiens s\xE9par\xE9s de <b>30'</b>. Tu regardes celui qui commence \xE0 <b>N ${Pe(i*60,0)}</b>.</p>`,ask:"Hauteur et largeur r\xE9elles (NM), puis sur la carte (cm) ?",hint:"30' de latitude = 30 NM. 30' de longitude = 30 \xD7 cos L NM.",fields:[{id:"hn",kind:"num",label:"Hauteur r\xE9elle",u:"NM",ans:r,tol:0,tolL:.5,dec:0},{id:"wn",kind:"num",label:"Largeur r\xE9elle",u:"NM",ans:a,tol:.3,tolL:1,dec:1},{id:"hc",kind:"num",label:"Hauteur sur la carte",u:"cm",ans:o,tol:.1,tolL:.4,dec:1},{id:"wc",kind:"num",label:"Largeur sur la carte",u:"cm",ans:c,tol:.1,tolL:.4,dec:1}],steps:[{h:"La hauteur",t:"Entre deux parall\xE8les : 1' de latitude = 1 NM.",c:`30' = <b>30 NM</b> = ${Re(30*Vi,2)} km`,sc:{ph:"quad",L:i}},{h:"La largeur",t:"Entre deux m\xE9ridiens, \xE0 la latitude L : 1' de longitude = cos L NM. Le quadrangle est donc plus \xE9troit que haut.",c:`30 \xD7 cos ${Re(i,1)}\xB0 = 30 \xD7 ${k(Lt(i),3)} = <b>${k(a,1)} NM</b>`,sc:{ph:"quad",L:i}},{h:"Sur la carte",t:"\xC0 1/500 000, 1 cm = 5 km.",c:`Hauteur : ${Re(30*Vi,2)} km \xF7 5 = <b>${k(o,1)} cm</b><br>Largeur : ${k(a*Vi,2)} km \xF7 5 = <b>${k(c,1)} cm</b>`,sc:{ph:"quad",L:i}}],traps:[{f:l=>Me(l.wn,30,.2),m:"La largeur se mesure le long d'un parall\xE8le : 30' de longitude = 30 \xD7 <b>cos L</b> NM."},{f:l=>Me(l.wn,30/Lt(i),.5),m:"Ici on passe des minutes de longitude aux NM : on <b>multiplie</b> par cos L."}],g:{kind:"quad",L:i}})}var In=(n,e)=>n?e?1:-1:e?-1:1,Gs=(n,e)=>`H\xE9misph\xE8re ${n?"Nord":"Sud"}, vers ${e?"l'est":"l'ouest"} : la route ${In(n,e)>0?"<b>augmente</b>":"<b>diminue</b>"}.`;function dd(n=1,e){let t=e||(n===1?ye(["lamb","terr"]):n===2?ye(["lamb","lambB","terr","pol"]):ye(["lambB","pol","terr","lamb"])),i=t==="pol"?!0:He(.7),s=He(.5);if(t==="lamb"||t==="lambB"){let h=ye([37,40,45,46,47,50,53]),d=Math.round(ks(h)*100)/100,f=ne(6,30),g=f*d,_=s?ne(50,110):ne(250,300),m=De(_+In(i,s)*g),p=(i?1:-1)*ne(40,58);if(t==="lamb"){let w=(He(.5)?1:-1)*(ne(1,15)+ye([0,.5])),T=Bt(w+(s?f:-f));return Hn("convergence",n,"lambert",{text:`<p>Carte <b>Lambert</b> de constante de c\xF4ne <b>K = ${k(d,2)}</b>. Un trait droit relie A (<b>${gt(p,0)} / ${Ze(w,0)}</b>) \xE0 B, situ\xE9 plus ${s?"\xE0 l'est":"\xE0 l'ouest"}.</p><p>Route vraie mesur\xE9e en A : <b>${te(_)}</b> \xB7 en B : <b>${te(m)}</b>.</p>`,ask:"Convergence \u03B8, \xE9cart de longitude \u0394G et longitude de B ?",hint:"\u03B8 = diff\xE9rence des routes. Sur une Lambert : \u03B8 = \u0394G \xD7 K.",fields:[{id:"th",kind:"num",label:"Convergence \u03B8",u:"\xB0",ans:g,tol:.05,tolL:.5,dec:1},{id:"dg",kind:"num",label:"\xC9cart de longitude \u0394G",u:"\xB0",ans:f,tol:.1,tolL:.6,dec:1},{id:"lon",kind:"lon",label:"Longitude de B",ans:T,tol:6,tolL:36,dec:0}],steps:[{h:"La convergence",t:"Sur une carte, une droite coupe chaque m\xE9ridien sous un angle diff\xE9rent, car les m\xE9ridiens ne sont pas parall\xE8les : ils <b>convergent</b> vers le p\xF4le. L'\xE9cart entre les deux routes, c'est la convergence \u03B8.",c:`\u03B8 = |${te(m)} \u2212 ${te(_)}| = <b>${Re(g,1)}\xB0</b>`,sc:{ph:"lamb",th:g}},{h:"Lambert : \u03B8 = \u0394G \xD7 K",t:"Sur une Lambert, l'angle entre deux m\xE9ridiens = leur \xE9cart de longitude \xD7 K (K = sin du parall\xE8le de r\xE9f\xE9rence).",c:`\u0394G = \u03B8 \xF7 K = ${Re(g,2)} \xF7 ${k(d,2)} = <b>${f}\xB0</b>`,sc:{ph:"lamb",th:g}},{h:"La longitude de B",t:`B est ${s?"\xE0 l'est":"\xE0 l'ouest"} de A.${Math.sign(w)!==Math.sign(T)?" On franchit Greenwich : on change E \u2194 W.":""}`,c:`${Ze(w,0)} ${s?"+":"\u2212"} ${f}\xB0 \u2192 <b>${Ze(T,0)}</b>`,sc:{ph:"lamb",th:g}}],traps:[{f:x=>Me(x.dg,g*d,.3),m:"\u0394G = \u03B8 <b>\xF7</b> K (le c\xF4ne \xAB resserre \xBB les m\xE9ridiens : \u03B8 est plus petit que \u0394G)."},{f:x=>pn(x.lon,Bt(w-(s?f:-f)),30),m:`B est ${s?"\xE0 l'est : on ajoute vers l'est":"\xE0 l'ouest"}.`}],g:{kind:"lambert",K:d,RvA:_,RvB:m,east:s,north:i,dG:f}})}let v=(He(.5)?1:-1)*ne(1,20),A=Bt(v+(s?f:-f)),M=De(_+In(i,s)*g/2);return Hn("convergence",n,"lambert",{text:`<p>Carte <b>Lambert</b>, parall\xE8le de r\xE9f\xE9rence <b>${h}\xB0 ${i?"N":"S"}</b>. Un trait droit va de A (${Ze(v,0)}) vers B (${Ze(A,0)}), dans l'h\xE9misph\xE8re <b>${i?"Nord":"Sud"}</b>.</p><p>Route vraie mesur\xE9e en A : <b>${te(_)}</b>.</p>`,ask:"Route vraie en B, et route \xE0 mesurer au m\xE9ridien du milieu ?",hint:"K = sin(parall\xE8le de r\xE9f\xE9rence). \u03B8 = \u0394G \xD7 K. Le sens d\xE9pend de l'h\xE9misph\xE8re et du sens est/ouest.",fields:[{id:"rb",kind:"ang",label:"Route vraie en B",ans:m,tol:.6,tolL:1.5},{id:"rm",kind:"ang",label:"Route au m\xE9ridien du milieu",ans:M,tol:.6,tolL:1.5}],steps:[{h:"La constante K",t:"Pour une Lambert, K = sin du parall\xE8le de r\xE9f\xE9rence.",c:`K = sin ${h}\xB0 = <b>${k(d,2)}</b>`,sc:{ph:"lamb",th:g}},{h:"La convergence",t:"\u03B8 = \u0394G \xD7 K.",c:`\u0394G = ${f}\xB0 \xB7 \u03B8 = ${f} \xD7 ${k(d,2)} = <b>${Re(g,1)}\xB0</b>`,sc:{ph:"lamb",th:g}},{h:"Le sens",t:Gs(i,s)+" (Astuce : la droite part vers le p\xF4le puis redescend, comme un grand cercle.)",c:`Rv(B) = ${te(_)} ${In(i,s)>0?"+":"\u2212"} ${Re(g,1)}\xB0 = <b>${te(m)}</b>`,sc:{ph:"lamb",th:g}},{h:"Au m\xE9ridien du milieu",t:"C'est l\xE0 qu'on mesure la route sur une Lambert (r\xE8gle Cras) : au milieu, on a fait la moiti\xE9 de la convergence.",c:`${te(_)} ${In(i,s)>0?"+":"\u2212"} ${Re(g/2,1)}\xB0 = <b>${te(M)}</b>`,sc:{ph:"lamb",th:g}}],traps:[{f:w=>ot(w.rb,De(_-In(i,s)*g),1.5),m:"Mauvais sens. "+Gs(i,s)},{f:w=>ot(w.rb,De(_+In(i,s)*f),1.5),m:"Sur une Lambert, \u03B8 = \u0394G \xD7 <b>K</b> (pas \u0394G tout seul, c'est la polaire qui a K = 1)."}],g:{kind:"lambert",K:d,RvA:_,RvB:m,east:s,north:i,dG:f}})}if(t==="terr"){let h=ye([30,40,45,50,60]),d=ye([10,12,15,16,20,24,30]),f=d*ks(h),g=s?De(90-In(i,s)*f/2):De(270-In(i,s)*f/2),_=De(g+In(i,s)*f);return Hn("convergence",n,"lambert",{text:`<p>Un avion suit une <b>orthodromie</b> entre A et B, tous deux \xE0 la latitude <b>${h}\xB0 ${i?"N":"S"}</b>, B \xE9tant <b>${d}\xB0</b> de longitude plus ${s?"\xE0 l'est":"\xE0 l'ouest"}.</p><p>Route vraie au d\xE9part de A : <b>${te(g)}</b>.</p>`,ask:"Convergence des m\xE9ridiens \u03B8 et route vraie en B ?",hint:"Convergence terrestre : \u03B8 = \u0394G \xD7 sin(latitude moyenne).",fields:[{id:"th",kind:"num",label:"Convergence \u03B8",u:"\xB0",ans:f,tol:.15,tolL:.8,dec:1},{id:"rb",kind:"ang",label:"Route vraie en B",ans:_,tol:.6,tolL:1.5}],steps:[{h:"Convergence terrestre",t:"Sur la Terre, l'angle entre deux m\xE9ridiens vu \xE0 la latitude L vaut \u0394G \xD7 sin L : nul \xE0 l'\xE9quateur (m\xE9ridiens parall\xE8les), \xE9gal \xE0 \u0394G au p\xF4le.",c:`\u03B8 = ${d} \xD7 sin ${h}\xB0 = ${d} \xD7 ${k(ks(h),3)} = <b>${Re(f,1)}\xB0</b>`,sc:{ph:"terr",th:f}},{h:"Le sens",t:Gs(i,s)+` L'orthodromie se courbe vers le p\xF4le ${i?"Nord":"Sud"} : elle part vers le p\xF4le, passe le vertex au milieu (route ${s?"090":"270"}\xB0), puis redescend.`,c:`Rv(B) = ${te(g)} ${In(i,s)>0?"+":"\u2212"} ${Re(f,1)}\xB0 = <b>${te(_)}</b>`,sc:{ph:"terr",th:f}}],traps:[{f:m=>Me(m.th,d*Lt(h),.4)&&h!==45,m:"C'est le <b>sinus</b> de la latitude (convergence nulle \xE0 l'\xE9quateur, maximale au p\xF4le)."},{f:m=>ot(m.rb,De(g-In(i,s)*f),1.5),m:"Mauvais sens. "+Gs(i,s)}],g:{kind:"terr",RvA:g,RvB:_,east:s,north:i,dG:d,Lm:h}})}let r=ye([120,135,150,160,165])*(He(.5)?1:-1),a=ye([40,60,80,90,100,120]),o=Bt(r+(s?a:-a)),c=s?90-a/2:270+a/2,l=s?90+a/2:270-a/2,u=Math.abs(r+(s?a:-a))>180;return Hn("convergence",n,"polar",{text:`<p>Carte <b>st\xE9r\xE9ographique polaire Nord</b> (K = 1 : la convergence est \xE9gale \xE0 l'\xE9cart de longitude). Un trait droit relie A (latitude L, <b>${Ze(r,0)}</b>) \xE0 B (m\xEAme latitude L, <b>${Ze(o,0)}</b>), vers ${s?"l'est":"l'ouest"}.</p>`,ask:"\xC9cart de longitude \u0394G, route vraie en A et en B ?",hint:"Le triangle P\xF4le-A-B est isoc\xE8le. Les angles \xE0 la base valent (180\xB0 \u2212 \u0394G) \xF7 2.",fields:[{id:"dg",kind:"num",label:"\u0394G",u:"\xB0",ans:a,tol:0,tolL:.5,dec:0},{id:"ra",kind:"ang",label:"Route vraie en A",ans:c,tol:.5,tolL:1},{id:"rb",kind:"ang",label:"Route vraie en B",ans:l,tol:.5,tolL:1}],steps:[{h:"L'\xE9cart de longitude",t:u?"On passe par l'antim\xE9ridien : on compte de chaque c\xF4t\xE9 de 180\xB0.":"M\xEAme c\xF4t\xE9 : diff\xE9rence des longitudes.",c:u?`${Ze(r,0)} \u2192 180\xB0 : ${180-Math.abs(r)}\xB0 \xB7 180\xB0 \u2192 ${Ze(o,0)} : ${180-Math.abs(o)}\xB0 \xB7 \u0394G = <b>${a}\xB0</b>`:`\u0394G = <b>${a}\xB0</b>`,sc:{ph:"pol",step:0}},{h:"Le triangle isoc\xE8le",t:"A et B sont \xE0 la m\xEAme latitude, donc \xE0 la m\xEAme distance du p\xF4le : le triangle P\xF4le-A-B est <b>isoc\xE8le</b>. Angle au p\xF4le = \u0394G, angles \xE0 la base = (180\xB0 \u2212 \u0394G) \xF7 2.",c:`\u03B1 = (180 \u2212 ${a}) \xF7 2 = <b>${(180-a)/2}\xB0</b>`,sc:{ph:"pol",step:1}},{h:"Route en A",t:`En A, le m\xE9ridien pointe vers le p\xF4le (000\xB0). La route part \xE0 \u03B1 \xE0 ${s?"droite":"gauche"} du m\xE9ridien.`,c:`Rv(A) = ${s?`000\xB0 + ${(180-a)/2}\xB0`:`360\xB0 \u2212 ${(180-a)/2}\xB0`} = <b>${te(c)}</b>`,sc:{ph:"pol",step:2}},{h:"Route en B",t:"K = 1 : la route change de \u0394G entre A et B. "+Gs(!0,s),c:`Rv(B) = ${te(c)} ${s?"+":"\u2212"} ${a}\xB0 = <b>${te(l)}</b> \xB7 au milieu : ${s?"090":"270"}\xB0`,sc:{ph:"pol",step:3}}],traps:[{f:h=>Me(h.dg,360-a,1),m:"Le plus court : \u0394G ne d\xE9passe jamais 180\xB0."},{f:h=>ot(h.ra,l,1)&&ot(h.rb,c,1),m:"Tu as invers\xE9 A et B. "+Gs(!0,s)}],g:{kind:"polar",lonA:r,lonB:o,east:s,dG:a,RvA:c,RvB:l}})}function Hn(n,e,t,i){return{type:n,lv:e,scene:t,title:{echelle:"\xC9chelle et projections",convergence:"Convergence des m\xE9ridiens"}[n],...i}}var Rc=n=>Math.abs(n)*4,ss=n=>{let e=Math.floor(n+1e-9),t=Math.round((n-e)*60);return t===60?`${e+1} min 00 s`:`${e} min ${String(t).padStart(2,"0")} s`},fd=["janvier","f\xE9vrier","mars","avril","mai","juin","juillet","ao\xFBt","septembre","octobre","novembre","d\xE9cembre"],g_=[["Salon-de-Provence",43.6,5.1],["Cognac",45.66,-.32],["Lann-Bihou\xE9",47.77,-3.43],["Saint-Dizier",48.64,4.9],["Mont-de-Marsan",43.91,-.5],["Istres",43.52,4.92],["Avord",47.05,2.63],["Nancy-Ochey",48.58,5.95],["\xC9vreux",49.03,1.22],["Orange",44.14,4.87],["Rochefort",45.89,-.98],["Tours",47.43,.72],["Brest",48.45,-4.42]],qo=n=>n>=0?`UTC+${n}`:`UTC\u2212${-n}`;function Lc(n=1){let e=n===1?ye(["corr","corr","lmt"]):n===2?ye(["cs","lmt","zones"]):ye(["cs","zones","zones"]);if(e==="corr"){let _=(He(.5)?1:-1)*(ne(0,12)+ne(1,59)/60),m=Rc(_),p=_>0;return Zo(n,{text:`<p>Un terrain est \xE0 la longitude <b>${Ze(_,0)}</b>.</p>`,ask:"Correction de longitude (en minutes de temps), et pour passer de l'heure locale moyenne (LMT) \xE0 Z : on ajoute ou on retire ?",hint:"360\xB0 = 24 h, donc 1\xB0 = 4 min et 1' = 4 s. \xC0 l'Est le Soleil passe avant : la LMT est en avance sur Z.",fields:[{id:"c",kind:"num",label:"Correction",u:"min",ans:m,tol:.1,tolL:.3,dec:2,show:`${k(m,2)} min = ${ss(m)}`},{id:"op",kind:"choice",label:"LMT \u2192 Z",opts:["on ajoute","on retire"],ans:p?1:0}],steps:[{h:"Pourquoi 4 minutes ?",t:"La Terre fait 360\xB0 en 24 h : 360 \xF7 24 = 15\xB0 par heure, donc <b>1\xB0 = 4 min</b> et <b>1' = 4 s</b>.",sc:{ph:"earth",lon:_}},{h:"La correction",c:`${Pe(Math.abs(_)*60,0,!0)} : ${Math.floor(Math.abs(_))} \xD7 4 min + ${Math.round(Math.abs(_)%1*60)} \xD7 4 s = <b>${ss(m)}</b> (${k(m,2)} min)`,sc:{ph:"earth",lon:_}},{h:"Le sens",t:p?"\xC0 l'<b>Est</b>, le Soleil passe <b>avant</b> Greenwich : la LMT est en avance sur Z. Pour aller vers Z, on <b>retire</b>.":"\xC0 l'<b>Ouest</b>, le Soleil passe <b>apr\xE8s</b> Greenwich : la LMT est en retard sur Z. Pour aller vers Z, on <b>ajoute</b>.",c:`Z = LMT ${p?"\u2212":"+"} ${ss(m)}`,sc:{ph:"earth",lon:_,sun:1}}],traps:[{f:v=>Me(v.c,Math.floor(Math.abs(_))*4+Math.round(Math.abs(_)%1*60)*4/100,.05)&&Math.abs(_)%1>.05,m:"Les secondes de temps ne sont pas des centi\xE8mes : 4 s \xD7 minutes d'arc, puis \xF7 60 pour avoir des minutes."},{f:v=>Me(v.c,Math.abs(_),.1),m:"1\xB0 de longitude = <b>4 minutes</b> de temps (pas 1 minute)."},{f:v=>v.op===(p?0:1),m:`Longitude ${p?"Est : LMT en avance, on retire":"Ouest : LMT en retard, on ajoute"} pour avoir Z.`}],g:{kind:"earth",lon:_}})}if(e==="lmt"){let _=(He(.5)?1:-1)*(ne(1,120)+ne(0,59)/60),m=ne(0,23)*60+ne(0,59),p=Rc(_),v=m+(_>0?p:-p);return Zo(n,{text:`<p>Il est <b>${vt(m)} Z</b>. Tu es \xE0 la longitude <b>${Ze(_,0)}</b>.</p>`,ask:"Quelle est l'heure locale moyenne (LMT) ?",hint:"Correction = longitude \xD7 4 min. Est : LMT = Z + correction. Ouest : LMT = Z \u2212 correction.",fields:[{id:"t",kind:"time",label:"LMT",ans:(Math.round(v)%1440+1440)%1440,tol:1,tolL:2}],steps:[{h:"La correction",t:"1\xB0 = 4 min, 1' = 4 s.",c:`${Pe(Math.abs(_)*60,0,!0)} \u2192 <b>${ss(p)}</b>`,sc:{ph:"earth",lon:_}},{h:"Le sens",t:_>0?"\xC0 l'Est on est en avance sur Greenwich : on <b>ajoute</b>.":"\xC0 l'Ouest on est en retard : on <b>retire</b>.",c:`LMT = ${vt(m)} ${_>0?"+":"\u2212"} ${ss(p)} = <b>${vt((Math.round(v)%1440+1440)%1440)}</b>${v>=1440?" (le lendemain)":v<0?" (la veille)":""}`,sc:{ph:"earth",lon:_,sun:1}}],traps:[{f:A=>Me(A.t,(Math.round(m+(_>0?-p:p))%1440+1440)%1440,2),m:`Mauvais sens : \xE0 l'${_>0?"Est, la LMT est en avance (on ajoute)":"Ouest, la LMT est en retard (on retire)"}.`}],g:{kind:"earth",lon:_}})}if(e==="cs"){let[_,m,p]=ye(g_),v=He(.5),A=v?ne(4,9):ye([1,2,3,10,11,12]),M=v?2:1,w=ne(1,28),T=v?ne(1145,1225):ne(980,1090),x=Rc(p),b=T+(p>0?-x:x),E=b+M*60,L=E+30,R=D=>(Math.round(D)%1440+1440)%1440;return Zo(n,{text:`<p>Terrain : <b>${_}</b> (${gt(m,0)} / ${Ze(p,0)}), le <b>${w} ${fd[A-1]}</b>. France \xE0 l'heure ${v?"d'\xE9t\xE9 (UTC+2)":"d'hiver (UTC+1)"}.</p><p>\xC9ph\xE9m\xE9ride \xE0 cette latitude : coucher du Soleil sur le m\xE9ridien de Greenwich \xE0 <b>${vt(T)} LMT</b>.</p><p>Nuit a\xE9ronautique : \xE0 partir du coucher + 30 min.</p>`,ask:"Coucher du Soleil au terrain en Z et en heure locale, puis d\xE9but de la nuit a\xE9ronautique en heure locale ?",hint:"Le coucher a lieu \xE0 la m\xEAme LMT sur toute la latitude. Puis LMT \u2192 Z (correction de longitude), Z \u2192 heure l\xE9gale (+1 ou +2), et + 30 min.",fields:[{id:"z",kind:"time",label:"Coucher (Z)",ans:R(b),tol:1,tolL:2},{id:"l",kind:"time",label:"Coucher (heure locale)",ans:R(E),tol:1,tolL:2},{id:"n",kind:"time",label:"D\xE9but de nuit (heure locale)",ans:R(L),tol:1,tolL:2}],steps:[{h:"M\xEAme LMT",t:"\xC0 une latitude donn\xE9e, le Soleil se couche \xE0 la m\xEAme heure <b>locale moyenne</b> partout : l'\xE9ph\xE9m\xE9ride donne donc aussi l'heure LMT au terrain.",c:`Coucher au terrain = <b>${vt(T)} LMT</b>`,sc:{ph:"time",step:0}},{h:"LMT \u2192 Z",t:`Longitude ${p>0?"Est : on retire":"Ouest : on ajoute"} la correction (1\xB0 = 4 min).`,c:`${Pe(Math.abs(p)*60,0,!0)} \u2192 ${ss(x)}<br>${vt(T)} ${p>0?"\u2212":"+"} ${ss(x)} = <b>${vt(R(b))} Z</b>`,sc:{ph:"time",step:1}},{h:"Z \u2192 heure locale",t:`Heure l\xE9gale fran\xE7aise : Z + ${M} h.`,c:`${vt(R(b))} + ${M} h = <b>${vt(R(E))}</b> locale`,sc:{ph:"time",step:2}},{h:"La nuit a\xE9ronautique",t:"Elle commence 30 min apr\xE8s le coucher du Soleil.",c:`${vt(R(E))} + 30 min = <b>${vt(R(L))}</b> locale (${vt(R(b+30))} Z)`,sc:{ph:"time",step:3}}],traps:[{f:D=>Me(D.z,R(T+(p>0?x:-x)),1.5),m:`Mauvais sens de correction : ${p>0?"\xE0 l'Est on retire":"\xE0 l'Ouest on ajoute"} pour passer de LMT \xE0 Z.`},{f:D=>Me(D.l,R(b),1.5)||Me(D.l,R(T),1.5),m:`L'heure locale fran\xE7aise = Z + ${M} h (heure ${v?"d'\xE9t\xE9":"d'hiver"}).`},{f:D=>Me(D.n,R(E),1.5),m:"N'oublie pas les <b>+ 30 min</b> de la nuit a\xE9ronautique."},{f:D=>Me(D.l,R(b+(v?1:2)*60),1.5),m:`Heure ${v?"d'\xE9t\xE9 : UTC+2":"d'hiver : UTC+1"}.`}],g:{kind:"time",csG:T,csZ:R(b),csLoc:R(E),night:R(L),off:M,lon:p}})}let t=ne(-9,10),i=ne(-9,10);if(t===i)return Lc(n);let s=ne(3,26),r=ne(1,12),a=ne(0,23)*60+ye([0,10,15,20,30,40,45,50]),o=ne(2,13)*60+ye([0,5,15,25,30,40,55]),c=a-t*60,l=c+o,u=l+i*60,h=_=>(Math.round(_)%1440+1440)%1440,d=_=>Math.floor(Math.round(_)/1440),f=d(u),g=["la veille","le m\xEAme jour","le lendemain","le surlendemain"];return Zo(n,{text:`<p>D\xE9collage du terrain A le <b>${s} ${fd[r-1]}</b> \xE0 <b>${vt(a)}</b> heure locale de A (<b>${qo(t)}</b>).</p><p>Dur\xE9e du vol : <b>${Math.floor(o/60)} h ${String(o%60).padStart(2,"0")}</b>. Le terrain B est \xE0 <b>${qo(i)}</b>.</p>`,ask:"D\xE9collage en Z, arriv\xE9e en Z, arriv\xE9e en heure locale de B, et quel jour ?",hint:"Heure locale = Z + d\xE9calage. Donc Z = locale \u2212 d\xE9calage. Ajoute la dur\xE9e en Z, puis repasse en local de B.",fields:[{id:"dz",kind:"time",label:"D\xE9collage (Z)",ans:h(c),tol:0,tolL:1},{id:"az",kind:"time",label:"Arriv\xE9e (Z)",ans:h(l),tol:0,tolL:1},{id:"ab",kind:"time",label:"Arriv\xE9e (locale B)",ans:h(u),tol:0,tolL:1},{id:"j",kind:"choice",label:"Jour d'arriv\xE9e (heure de B)",opts:g,ans:f+1}],steps:[{h:"Locale \u2192 Z",t:`A est \xE0 ${qo(t)} : l'heure locale est en ${t>=0?"avance":"retard"} de ${Math.abs(t)} h sur Z. Z = locale \u2212 d\xE9calage.`,c:`${vt(a)} ${t>=0?"\u2212":"+"} ${Math.abs(t)} h = <b>${vt(h(c))} Z</b>${d(c)<0?" (la veille)":d(c)>0?" (le lendemain)":""}`,sc:{ph:"zones",step:0}},{h:"La dur\xE9e, en Z",t:"On fait toujours les additions de temps en Z : pas de pi\xE8ge de fuseau.",c:`${vt(h(c))} + ${Math.floor(o/60)} h ${String(o%60).padStart(2,"0")} = <b>${vt(h(l))} Z</b>`,sc:{ph:"zones",step:1}},{h:"Z \u2192 locale de B",t:`B est \xE0 ${qo(i)}.`,c:`${vt(h(l))} ${i>=0?"+":"\u2212"} ${Math.abs(i)} h = <b>${vt(h(u))}</b> locale B, <b>${g[f+1]}</b>`,sc:{ph:"zones",step:2}}],traps:[{f:_=>Me(_.dz,h(a+t*60),1),m:"Z = locale <b>\u2212</b> d\xE9calage (\xE0 UTC+2, il est 2 h de moins en Z)."},{f:_=>Me(_.ab,h(l+t*60),1),m:"\xC0 l'arriv\xE9e, on utilise le d\xE9calage de <b>B</b>."},{f:_=>Me(_.ab,h(a+o),1),m:"On ne peut pas ajouter la dur\xE9e \xE0 l'heure locale de A puis la garder : passe par Z."}],g:{kind:"zones",a:t,b:i,dep:a,depZ:c,arrZ:l,arrB:u,flt:o}})}function Zo(n,e){return{type:"temps",lv:n,scene:"time",title:"Le temps et la longitude",...e}}var ni=n=>`${Math.abs(n)}\xB0 ${n>=0?"E":"W"}`,bt=n=>(n>=0?"+ ":"\u2212 ")+Math.abs(n),mn=n=>n>=0?"droite":"gauche",Yo=()=>(He(.5)?1:-1)*ne(1,8),Pc=()=>(He(.5)?1:-1)*ne(1,5);function pd(n=1,e){let t=e||(n===1?ye(["c2v","v2c"]):n===2?ye(["c2v","v2c","route","routeInv"]):ye(["route","routeInv","full","full"])),i=Yo(),s=Pc();if(t==="c2v"){let u=n===1?ne(10,350):ye([ne(1,8),ne(352,359),ne(10,350)]),h=De(u+s),d=De(h+i);return Nn("caps",n,{text:`<p>Cap compas <b>Cc = ${te(u)}</b>, d\xE9viation <b>d = ${bt(s)}\xB0</b>, d\xE9clinaison <b>Dm = ${ni(i)}</b>.</p>`,ask:"Cap magn\xE9tique Cm et cap vrai Cv ?",hint:"Vers le vrai on ajoute : Cm = Cc + d, Cv = Cm + Dm (Est +, Ouest \u2212).",fields:[{id:"cm",kind:"ang",label:"Cap magn\xE9tique Cm",ans:h,tol:0,tolL:0},{id:"cv",kind:"ang",label:"Cap vrai Cv",ans:d,tol:0,tolL:0}],steps:[{h:"Les 3 nords",t:"Nc (compas) est d\xE9cal\xE9 de Nm (magn\xE9tique) par la <b>d\xE9viation d</b> (les masses de l'avion). Nm est d\xE9cal\xE9 de Nv (vrai) par la <b>d\xE9clinaison Dm</b> (la Terre). Est = +, Ouest = \u2212.",sc:{ph:"norths",Cc:u,Cm:h,Cv:d,d:s,Dm:i,show:["Cc"]}},{h:"Compas \u2192 magn\xE9tique",t:"Vers le vrai, on <b>ajoute</b> avec le signe.",c:`Cm = Cc + d = ${te(u)} ${bt(s)} = <b>${te(h)}</b>`,sc:{ph:"chain",step:1,Cc:u,Cm:h,Cv:d,d:s,Dm:i,show:["Cc","Cm"]}},{h:"Magn\xE9tique \u2192 vrai",t:`D\xE9clinaison ${i>=0?"Est : +":"Ouest : \u2212"}.`,c:`Cv = Cm + Dm = ${te(h)} ${bt(i)} = <b>${te(d)}</b>${h+i>=360||h+i<0||u+s>=360||u+s<0?"<br>(on reste entre 000\xB0 et 359\xB0 : \xB1 360\xB0)":""}`,sc:{ph:"chain",step:2,Cc:u,Cm:h,Cv:d,d:s,Dm:i,show:["Cc","Cm","Cv"]}}],traps:[{f:f=>ot(f.cm,u-s,.5)&&s!==0,m:"Vers le vrai (compas \u2192 magn\xE9tique \u2192 vrai), on <b>ajoute</b> : Cm = Cc + d."},{f:f=>ot(f.cv,h-i,.5),m:`Dm = ${ni(i)} : ${i>=0?"Est = +, on ajoute":"Ouest = \u2212, on retire"} pour aller vers le vrai.`},{f:f=>f.cv!=null&&(f.cv>=360||f.cv<0),m:"Un cap reste entre 000\xB0 et 359\xB0 : 362\xB0 = 002\xB0."}],g:{kind:"chain",Cc:u,Cm:h,Cv:d,d:s,Dm:i,given:["Cc"]}})}if(t==="v2c"){let u=n===1?ne(10,350):ye([ne(1,8),ne(352,359),ne(10,350)]),h=De(u-i),d=De(h-s);return Nn("caps",n,{text:`<p>Tu veux tenir un <b>cap vrai Cv = ${te(u)}</b>. D\xE9clinaison <b>Dm = ${ni(i)}</b>, d\xE9viation <b>d = ${bt(s)}\xB0</b>.</p>`,ask:"Quel cap magn\xE9tique, puis quel cap compas affiches-tu ?",hint:"Vers le compas on retranche : Cm = Cv \u2212 Dm, Cc = Cm \u2212 d.",fields:[{id:"cm",kind:"ang",label:"Cap magn\xE9tique Cm",ans:h,tol:0,tolL:0},{id:"cc",kind:"ang",label:"Cap compas Cc",ans:d,tol:0,tolL:0}],steps:[{h:"Le sens de la cha\xEEne",t:"Vrai \u2190 Magn\xE9tique \u2190 Compas. Vers le vrai on ajoute, <b>vers le compas on retranche</b> (avec le signe).",sc:{ph:"norths",Cc:d,Cm:h,Cv:u,d:s,Dm:i,show:["Cv"]}},{h:"Vrai \u2192 magn\xE9tique",t:`Dm = ${ni(i)}, donc Dm = ${bt(i)}\xB0.`,c:`Cm = Cv \u2212 Dm = ${te(u)} \u2212 (${bt(i)}) = <b>${te(h)}</b>`,sc:{ph:"chain",step:2,Cc:d,Cm:h,Cv:u,d:s,Dm:i,show:["Cv","Cm"]}},{h:"Magn\xE9tique \u2192 compas",c:`Cc = Cm \u2212 d = ${te(h)} \u2212 (${bt(s)}) = <b>${te(d)}</b>`,sc:{ph:"chain",step:1,Cc:d,Cm:h,Cv:u,d:s,Dm:i,show:["Cv","Cm","Cc"]}}],traps:[{f:f=>ot(f.cm,u+i,.5),m:"Vers le compas on <b>retranche</b> : Cm = Cv \u2212 Dm."},{f:f=>ot(f.cc,h+s,.5)&&s!==0,m:"Vers le compas on <b>retranche</b> : Cc = Cm \u2212 d."}],g:{kind:"chain",Cc:d,Cm:h,Cv:u,d:s,Dm:i,given:["Cv"]}})}if(t==="route"){let u=ne(5,355),h=(He(.5)?1:-1)*ne(2,12),d=De(u+h),f=De(d-i);return Nn("caps",n,{text:`<p>Tu tiens le <b>cap vrai Cv = ${te(u)}</b>. Le vent te fait d\xE9river de <b>${Math.abs(h)}\xB0 \xE0 ${mn(h)}</b>. D\xE9clinaison <b>Dm = ${ni(i)}</b>.</p>`,ask:"Route vraie Rv et route magn\xE9tique Rm ?",hint:"Route = Cap + X (X \xE0 droite = +, \xE0 gauche = \u2212). Rm = Rv \u2212 Dm.",fields:[{id:"rv",kind:"ang",label:"Route vraie Rv",ans:d,tol:0,tolL:0},{id:"rm",kind:"ang",label:"Route magn\xE9tique Rm",ans:f,tol:0,tolL:0}],steps:[{h:"Cap ou route ?",t:"Le <b>cap</b>, c'est l\xE0 o\xF9 pointe le nez. La <b>route</b>, c'est l\xE0 o\xF9 l'avion va vraiment sur le sol. Le vent fait l'\xE9cart : la d\xE9rive X.",sc:{ph:"drift",Cv:u,Rv:d,X:h}},{h:"La d\xE9rive",t:`D\xE9rive \xE0 ${mn(h)} : X = ${bt(h)}\xB0.`,c:`Rv = Cv + X = ${te(u)} ${bt(h)} = <b>${te(d)}</b>`,sc:{ph:"drift",Cv:u,Rv:d,X:h}},{h:"En magn\xE9tique",t:"La d\xE9rive est la m\xEAme dans les 3 colonnes. Pour passer du vrai au magn\xE9tique on retranche Dm.",c:`Rm = Rv \u2212 Dm = ${te(d)} \u2212 (${bt(i)}) = <b>${te(f)}</b>`,sc:{ph:"drift",Cv:u,Rv:d,X:h}}],traps:[{f:g=>ot(g.rv,u-h,.5),m:`D\xE9rive \xE0 ${mn(h)} : la route est ${h>0?"\xE0 droite":"\xE0 gauche"} du cap, donc X = ${bt(h)}\xB0.`},{f:g=>ot(g.rm,d+i,.5),m:"Vrai \u2192 magn\xE9tique : on <b>retranche</b> Dm."}],g:{kind:"drift",Cv:u,Rv:d,X:h,given:["Cv","X"]}})}if(t==="routeInv"){let u=ne(5,355),h=(He(.5)?1:-1)*ne(2,12),d=De(u-h),f=De(d-i);return Nn("caps",n,{text:`<p>Tu veux suivre la <b>route vraie Rv = ${te(u)}</b>. Le vent te fait d\xE9river de <b>${Math.abs(h)}\xB0 \xE0 ${mn(h)}</b>. D\xE9clinaison <b>Dm = ${ni(i)}</b>.</p>`,ask:"Quel cap vrai prends-tu, et quel cap magn\xE9tique ?",hint:"Cap = Route \u2212 X : on se met dans le vent.",fields:[{id:"cv",kind:"ang",label:"Cap vrai Cv",ans:d,tol:0,tolL:0},{id:"cm",kind:"ang",label:"Cap magn\xE9tique Cm",ans:f,tol:0,tolL:0}],steps:[{h:"Se mettre dans le vent",t:`Le vent te pousse \xE0 ${mn(h)} : pour rester sur la route, tu pointes le nez <b>de l'autre c\xF4t\xE9</b>, face au vent.`,sc:{ph:"drift",Cv:d,Rv:u,X:h}},{h:"Le cap vrai",t:"Cap = Route \u2212 X.",c:`Cv = ${te(u)} \u2212 (${bt(h)}) = <b>${te(d)}</b>`,sc:{ph:"drift",Cv:d,Rv:u,X:h}},{h:"Le cap magn\xE9tique",c:`Cm = Cv \u2212 Dm = ${te(d)} \u2212 (${bt(i)}) = <b>${te(f)}</b>`,sc:{ph:"drift",Cv:d,Rv:u,X:h}}],traps:[{f:g=>ot(g.cv,u+h,.5),m:"Cap = Route <b>\u2212 X</b> : si le vent te pousse \xE0 droite, tu mets le nez \xE0 gauche."},{f:g=>ot(g.cm,d+i,.5),m:"Vrai \u2192 magn\xE9tique : on <b>retranche</b> Dm."}],g:{kind:"drift",Cv:d,Rv:u,X:h,given:["Rv","X"]}})}let r=ne(5,355),a=(He(.5)?1:-1)*ne(2,12),o=De(r-a),c=De(o-i),l=De(c-s);return Nn("caps",n,{text:`<p>Route vraie \xE0 suivre <b>Rv = ${te(r)}</b>. D\xE9rive <b>${Math.abs(a)}\xB0 \xE0 ${mn(a)}</b>. D\xE9clinaison <b>${ni(i)}</b>, d\xE9viation <b>${bt(s)}\xB0</b>.</p>`,ask:"Cap vrai, cap magn\xE9tique et cap compas ?",hint:"Cv = Rv \u2212 X ; Cm = Cv \u2212 Dm ; Cc = Cm \u2212 d.",fields:[{id:"cv",kind:"ang",label:"Cap vrai Cv",ans:o,tol:0,tolL:0},{id:"cm",kind:"ang",label:"Cap magn\xE9tique Cm",ans:c,tol:0,tolL:0},{id:"cc",kind:"ang",label:"Cap compas Cc",ans:l,tol:0,tolL:0}],steps:[{h:"La d\xE9rive",t:"On se met dans le vent : Cap = Route \u2212 X.",c:`Cv = ${te(r)} \u2212 (${bt(a)}) = <b>${te(o)}</b>`,sc:{ph:"drift",Cv:o,Rv:r,X:a}},{h:"Vers le compas",t:"On retranche Dm puis d.",c:`Cm = ${te(o)} \u2212 (${bt(i)}) = <b>${te(c)}</b><br>Cc = ${te(c)} \u2212 (${bt(s)}) = <b>${te(l)}</b>`,sc:{ph:"chain",step:1,Cc:l,Cm:c,Cv:o,d:s,Dm:i,show:["Cv","Cm","Cc"]}}],traps:[{f:u=>ot(u.cv,r+a,.5),m:"Cap = Route <b>\u2212 X</b>."},{f:u=>ot(u.cm,o+i,.5),m:"Vers le compas, on <b>retranche</b> Dm."},{f:u=>ot(u.cc,c+s,.5)&&s!==0,m:"Vers le compas, on <b>retranche</b> d."}],g:{kind:"chain",Cc:l,Cm:c,Cv:o,d:s,Dm:i}})}var __=n=>n<=6?n*30:(n-12)*30;function md(n=1,e){let t=e||(n===1?ye(["heure","qdm"]):n===2?ye(["heure","qdm","zv","inv"]):ye(["canal","zv","inv","canal"]));if(t==="heure"){let d=ne(1,359),f=ye([1,2,3,4,5,7,8,9,10,11]),g=__(f),_=De(d+g);return Nn("releve",n,{text:`<p>Cap magn\xE9tique <b>${te(d)}</b>. Tu vois un clocher \xE0 <b>${f} h</b>.</p>`,ask:"Rel\xE8vement magn\xE9tique Zm du clocher ?",hint:"Gisement en heures : 1 h = 30\xB0. Droite = +, gauche = \u2212. Zm = Cm + G.",fields:[{id:"g",kind:"signed",opts:["gauche (\u2212)","droite (+)"],u2:"\xB0",mod360:!0,label:"Gisement G",ans:g,tol:0,tolL:0,dec:0,show:`${g>0?"+":"\u2212"}${Math.abs(g)}\xB0 (${Math.abs(g)}\xB0 ${mn(g)})`},{id:"zm",kind:"ang",label:"Rel\xE8vement Zm",ans:_,tol:0,tolL:0}],steps:[{h:"Le gisement",t:`C'est l'angle entre le nez de l'avion et l'objet. Le nez est \xE0 midi, chaque heure vaut 30\xB0. ${f} h est \xE0 ${mn(g)}.`,c:`G = ${f<=6?`${f} \xD7 30 = `:`\u2212(12 \u2212 ${f}) \xD7 30 = `}<b>${g>0?"+":"\u2212"}${Math.abs(g)}\xB0</b>`,sc:{ph:"bear",Cm:d,G:g,Z:_}},{h:"Le rel\xE8vement",t:"Rel\xE8vement = cap + gisement : la direction de l'objet par rapport au nord.",c:`Zm = ${te(d)} ${g>=0?"+":"\u2212"} ${Math.abs(g)} = <b>${te(_)}</b>`,sc:{ph:"bear",Cm:d,G:g,Z:_,show:1}}],traps:[{f:m=>Me(m.g,-g,.5),m:"\xC0 gauche (de 7 h \xE0 11 h) le gisement est <b>n\xE9gatif</b>."},{f:m=>Me(m.g,f*30,.5)&&f>6,m:`${f} h est \xE0 gauche : G = \u2212${(12-f)*30}\xB0 (ou ${f*30}\xB0 compt\xE9 depuis le nez par la droite).`},{f:m=>ot(m.zm,d-g,.5),m:"Z = cap <b>+</b> gisement (avec le signe du gisement)."}],g:{kind:"bear",Cm:d,G:g}})}if(t==="qdm"){let d=ne(1,359),f=(He(.5)?1:-1)*ye([10,20,30,40,45,50,60,70,80,90,110,120]),g=De(d+f),_=De(g+180);return Nn("releve",n,{text:`<p>Cap magn\xE9tique <b>Cm = ${te(d)}</b>. La balise est au <b>gisement ${Math.abs(f)}\xB0 ${mn(f)}</b>.</p>`,ask:"QDM et QDR ?",hint:"QDM = Zm de la balise = Cm + G. QDR = QDM \xB1 180\xB0.",fields:[{id:"qdm",kind:"ang",label:"QDM",ans:g,tol:0,tolL:0},{id:"qdr",kind:"ang",label:"QDR",ans:_,tol:0,tolL:0}],steps:[{h:"Le QDM",t:"Le QDM, c'est la route magn\xE9tique pour <b>aller vers</b> la balise : c'est le rel\xE8vement magn\xE9tique de la balise.",c:`QDM = Cm + G = ${te(d)} ${f>=0?"+":"\u2212"} ${Math.abs(f)} = <b>${te(g)}</b>`,sc:{ph:"bear",Cm:d,G:f,Z:g,show:1}},{h:"Le QDR",t:"Le QDR, c'est l'inverse : la direction de l'avion <b>vu de la balise</b>.",c:`QDR = QDM \xB1 180\xB0 = <b>${te(_)}</b>`,sc:{ph:"bear",Cm:d,G:f,Z:g,show:2}}],traps:[{f:m=>ot(m.qdm,d-f,.5),m:`Gisement ${mn(f)} = ${f>=0?"+":"\u2212"}${Math.abs(f)}\xB0.`},{f:m=>ot(m.qdm,_,.5)&&ot(m.qdr,g,.5),m:"Tu as invers\xE9 : QDM = pour <b>aller vers</b> la balise, QDR = en <b>partant</b> de la balise."}],g:{kind:"bear",Cm:d,G:f}})}if(t==="zv"){let d=ne(1,359),f=Yo(),g=(He(.5)?1:-1)*ye([20,30,40,60,90,100,120]),_=De(d+g),m=De(_-f);return Nn("releve",n,{text:`<p>Cap vrai <b>Cv = ${te(d)}</b>, d\xE9clinaison <b>Dm = ${ni(f)}</b>. Une station est au <b>gisement ${Math.abs(g)}\xB0 ${mn(g)}</b>.</p>`,ask:"Rel\xE8vement vrai Zv, puis Zm (= QDM) ?",hint:"Zv = Cv + G. Puis vrai \u2192 magn\xE9tique : Zm = Zv \u2212 Dm.",fields:[{id:"zv",kind:"ang",label:"Rel\xE8vement vrai Zv",ans:_,tol:0,tolL:0},{id:"zm",kind:"ang",label:"Zm (QDM)",ans:m,tol:0,tolL:0}],steps:[{h:"Rel\xE8vement vrai",t:"On reste dans la colonne \xAB vrai \xBB : Zv = Cv + G.",c:`Zv = ${te(d)} ${g>=0?"+":"\u2212"} ${Math.abs(g)} = <b>${te(_)}</b>`,sc:{ph:"bear",Cm:d,G:g,Z:_,show:1}},{h:"En magn\xE9tique",t:"Vers le magn\xE9tique on retranche Dm.",c:`Zm = ${te(_)} \u2212 (${bt(f)}) = <b>${te(m)}</b> = QDM`,sc:{ph:"bear",Cm:d,G:g,Z:_,show:1}}],traps:[{f:p=>ot(p.zv,d-g,.5),m:`Gisement ${mn(g)} = ${g>=0?"+":"\u2212"}${Math.abs(g)}\xB0.`},{f:p=>ot(p.zm,_+f,.5),m:"Vrai \u2192 magn\xE9tique : on <b>retranche</b> Dm."}],g:{kind:"bear",Cm:d,G:g}})}if(t==="inv"){let d=ye([0,90,180,270])+ne(-20,20),f=ne(1,359),g=De(f+180),_=xi(g-d),m=De(_)/30,p=Math.round(m)%12||12;return Nn("releve",n,{text:`<p>Cap magn\xE9tique <b>${te(De(d))}</b>. Le <b>QDR</b> d'une station est <b>${te(f)}</b>.</p>`,ask:"\xC0 quel gisement vois-tu la station ?",hint:"QDM = QDR \xB1 180\xB0. Puis G = QDM \u2212 Cm, ramen\xE9 entre \u2212180\xB0 et +180\xB0.",fields:[{id:"g",kind:"signed",opts:["gauche (\u2212)","droite (+)"],u2:"\xB0",mod360:!0,label:"Gisement",ans:_,tol:.6,tolL:1,dec:0,show:`${_>=0?"+":"\u2212"}${Math.abs(Math.round(_))}\xB0 (${mn(_)}, vers ${p} h)`}],steps:[{h:"Le QDM",t:"Le QDR part de la station ; pour viser la station il faut l'inverse.",c:`QDM = ${te(f)} \xB1 180\xB0 = <b>${te(g)}</b>`,sc:{ph:"bear",Cm:De(d),G:_,Z:g,show:2}},{h:"Le gisement",t:"G = QDM \u2212 Cm, entre \u2212180\xB0 et +180\xB0 (+ \xE0 droite, \u2212 \xE0 gauche).",c:`G = ${te(g)} \u2212 ${te(De(d))} = <b>${_>=0?"+":"\u2212"}${Math.abs(Math.round(_))}\xB0</b> \u2192 \xE0 ${mn(_)}, vers <b>${p} h</b>`,sc:{ph:"bear",Cm:De(d),G:_,Z:g,show:1}}],traps:[{f:v=>Me(v.g,xi(f-d),1),m:"Le QDR est la direction <b>depuis</b> la station. Pour voir o\xF9 est la station, on prend le QDM = QDR \xB1 180\xB0."}],g:{kind:"bear",Cm:De(d),G:_,hideObj:!0,qdr:f}})}let i=ne(1,359),s=Pc(),r=Yo(),a=De(i+s),o=De(a+r),c=-ye([80,85,90,93,95,100,105]),l=De(o+c),u=De(l-r),h=De(u-s);return Nn("releve",n,{text:`<p>D\xE9clinaison <b>Dm = ${ni(r)}</b>. Cap compas <b>Cc = ${te(i)}</b>, d\xE9viation <b>d = ${bt(s)}\xB0</b>, vent nul.</p><p>En franchissant un canal rectiligne, tu rel\xE8ves le barrage (au bout du canal) sous un <b>gisement de ${Math.abs(c)}\xB0 gauche</b>.</p>`,ask:"Cap vrai, rel\xE8vement vrai du barrage, puis le cap compas pour suivre le canal vers le barrage ?",hint:"Cv = Cc + d + Dm. Zv = Cv + G (gauche = \u2212). Pour y aller : cap vrai = Zv, puis Cc = Cv \u2212 Dm \u2212 d.",fields:[{id:"cv",kind:"ang",label:"Cap vrai Cv",ans:o,tol:0,tolL:0},{id:"zv",kind:"ang",label:"Rel\xE8vement vrai du barrage",ans:l,tol:0,tolL:0},{id:"cc2",kind:"ang",label:"Cap compas pour suivre le canal",ans:h,tol:0,tolL:0}],steps:[{h:"Le tableau des caps",t:"Compas \u2192 magn\xE9tique \u2192 vrai : on ajoute (Est +, Ouest \u2212). Vent nul : route = cap.",c:`Cm = ${te(i)} ${bt(s)} = ${te(a)} \xB7 Cv = ${te(a)} ${bt(r)} = <b>${te(o)}</b>`,sc:{ph:"chain",step:2,Cc:i,Cm:a,Cv:o,d:s,Dm:r,show:["Cc","Cm","Cv"]}},{h:"Le rel\xE8vement vrai",t:"Gisement gauche = n\xE9gatif. Z = cap + gisement, dans la colonne vraie.",c:`Zv = ${te(o)} \u2212 ${Math.abs(c)} = <b>${te(l)}</b> : c'est l'axe du canal vers le barrage`,sc:{ph:"bear",Cm:o,G:c,Z:l,show:1}},{h:"Le cap pour suivre le canal",t:"On veut un cap vrai \xE9gal \xE0 Zv, puis on redescend vers le compas en retranchant.",c:`Cm = ${te(l)} \u2212 (${bt(r)}) = ${te(u)} \xB7 Cc = ${te(u)} \u2212 (${bt(s)}) = <b>${te(h)}</b>`,sc:{ph:"chain",step:1,Cc:h,Cm:u,Cv:l,d:s,Dm:r,show:["Cv","Cm","Cc"]}}],traps:[{f:d=>ot(d.zv,o+Math.abs(c),.5),m:"Gisement <b>gauche = n\xE9gatif</b>."},{f:d=>ot(d.cv,i-s-r,.5),m:"Compas \u2192 vrai : on <b>ajoute</b> d puis Dm."},{f:d=>ot(d.cc2,l+r+s,.5),m:"Vrai \u2192 compas : on <b>retranche</b> Dm puis d."}],g:{kind:"bear",Cm:o,G:c,capSt:`Cc ${te(i)}`}})}function gd(n){let e=ne(1,72)*5,t=ye(n===1?[120,150,180,240,300]:[100,120,140,150,160,180,200,240,300,360]),i=(He(.5)?1:-1)*ye(n===1?[30,45,60,90,120,150]:[20,30,40,45,50,60,70,90,110,120,135,150]),s=De(e+i),r=ye([10,15,20,25,30,40,50]),a=60/t,o=r*Math.abs(ks(i)),c=-r*Lt(i),l=-Math.sign(i)*a*o,u=De(e-l),h=t+c;return{Rv:e,Vp:t,th:i,W:s,Vw:r,Fb:a,Vt:o,Ve:c,X:l,Cv:u,Vs:h}}function _d(n){let{Rv:e,Vp:t,th:i,W:s,Vw:r,Fb:a,Vt:o,Ve:c,X:l,Cv:u,Vs:h}=n,d=i>0;return[{h:"D'o\xF9 vient le vent ?",t:`\u03B8 = direction du vent \u2212 route. ${d?"Positif : le vent vient de la <b>droite</b>":"N\xE9gatif : le vent vient de la <b>gauche</b>"}${Math.abs(i)<90?", et de l'avant (vent de face)":Math.abs(i)>90?", et de l'arri\xE8re (vent arri\xE8re)":", pile de travers"}.`,c:`\u03B8 = ${te(s)} \u2212 ${te(e)} = <b>${i>0?"+":"\u2212"}${Math.abs(i)}\xB0</b>`,sc:{ph:"wind",step:0}},{h:"Les deux morceaux du vent",t:"Le vent se coupe en deux : le <b>traversier</b> (de c\xF4t\xE9, il fait d\xE9river) = Vw \xD7 sin \u03B8, et l'<b>effectif</b> (dans l'axe, il freine ou pousse) = Vw \xD7 cos \u03B8.",c:`Vt = ${r} \xD7 sin ${Math.abs(i)}\xB0 = <b>${k(o,1)} kt</b><br>Ve = ${r} \xD7 cos ${Math.abs(i)}\xB0 = <b>${c<=0?"\u2212":"+"}${k(Math.abs(c),1)} kt</b> (${c<-.05?"face":c>.05?"arri\xE8re":"nul"})`,sc:{ph:"wind",step:1}},{h:"La d\xE9rive",t:"Facteur de base Fb = 60 \xF7 Vp. R\xE8gle du 1/60 : X (en degr\xE9s) = Fb \xD7 Vt. Le vent pousse l'avion du c\xF4t\xE9 oppos\xE9 \xE0 celui d'o\xF9 il vient.",c:`Fb = 60 \xF7 ${t} = ${k(a,2)}<br>X = ${k(a,2)} \xD7 ${k(o,1)} = ${k(Math.abs(l),1)}\xB0 \u2192 d\xE9rive \xE0 <b>${d?"gauche":"droite"}</b> : X = <b>${l<0?"\u2212":"+"}${k(Math.abs(l),1)}\xB0</b>`,sc:{ph:"wind",step:2}},{h:"Cap et vitesse sol",t:"On se met dans le vent : Cv = Rv \u2212 X. Vitesse sol = Vp + Ve.",c:`Cv = ${te(e)} \u2212 (${l<0?"\u2212":"+"}${k(Math.abs(l),1)}) = <b>${te(u)}</b><br>Vs = ${t} ${c<0?"\u2212":"+"} ${k(Math.abs(c),1)} = <b>${k(h,0)} kt</b>`,sc:{ph:"wind",step:3}}]}function xd(n,e){let{th:t,Vw:i,Fb:s,Vt:r,Ve:a,X:o,Vp:c,Rv:l}=n,u=[];return e.vt&&u.push({f:h=>Math.abs(t)!==45&&Me(h.vt,i*Math.abs(Lt(t)),1),m:"Le traversier, c'est le <b>sinus</b> (Vw \xD7 sin \u03B8). Le cosinus donne le vent effectif."}),e.ve&&u.push({f:h=>Math.abs(a)>2&&Me(h.ve,-a,1.5),m:"Signe du vent effectif : vent de <b>face = \u2212</b>, vent arri\xE8re = +."}),e.x&&u.push({f:h=>Math.abs(o)>.8&&Me(h.x,-o,1),m:`Le vent vient de la ${t>0?"droite":"gauche"} : il te pousse \xE0 <b>${t>0?"gauche":"droite"}</b>, donc X ${t>0?"n\xE9gatif":"positif"}.`}),e.fb&&u.push({f:h=>Me(h.fb,c/60,.05),m:"Fb = 60 \xF7 Vp (et pas Vp \xF7 60) : c'est un nombre plus petit que 1 d\xE8s que Vp > 60 kt."}),e.cv&&u.push({f:h=>Math.abs(o)>.8&&ot(h.cv,l+o,1),m:"Cap = Route <b>\u2212 X</b> : on met le nez face au vent."}),e.vs&&u.push({f:h=>Math.abs(a)>2&&Me(h.vs,c-a,2),m:"Vs = Vp + Ve, avec Ve <b>n\xE9gatif</b> si vent de face."}),u}function vd(n=1){let e=gd(n),t=[];n>=2&&t.push({id:"fb",kind:"num",label:"Facteur de base Fb",ans:e.Fb,tol:.006,tolL:.02,dec:2}),t.push({id:"vt",kind:"num",label:"Vent traversier Vt",u:"kt",ans:e.Vt,tol:1.5,tolL:3,dec:1}),t.push({id:"ve",kind:"signed",opts:["face (\u2212)","arri\xE8re (+)"],u2:"kt",label:"Vent effectif Ve",ans:e.Ve,tol:1.5,tolL:3,dec:1,show:`${e.Ve<0?"\u2212":"+"}${k(Math.abs(e.Ve),1)} kt`}),t.push({id:"x",kind:"signed",opts:["gauche (\u2212)","droite (+)"],u2:"\xB0",label:"D\xE9rive X",ans:e.X,tol:1,tolL:2,dec:1,show:`${e.X<0?"\u2212":"+"}${k(Math.abs(e.X),1)}\xB0 (${e.X<0?"gauche":"droite"})`}),n>=3&&t.push({id:"cv",kind:"ang",label:"Cap vrai \xE0 tenir",ans:e.Cv,tol:1,tolL:2}),t.push({id:"vs",kind:"num",label:"Vitesse sol Vs",u:"kt",ans:e.Vs,tol:2,tolL:3,dec:0});let i=Object.fromEntries(t.map(s=>[s.id,1]));return Nn("vent",n,{scene:"wind",text:`<p>Route vraie <b>Rv = ${te(e.Rv)}</b>, vitesse propre <b>Vp = ${e.Vp} kt</b>.</p><p>Vent du <b>${te(e.W)}</b> pour <b>${e.Vw} kt</b>.</p>`,ask:"Calcule le vent de travers, le vent effectif, la d\xE9rive (avec son c\xF4t\xE9) et la vitesse sol.",hint:"\u03B8 = vent \u2212 route. Vt = Vw sin \u03B8, Ve = Vw cos \u03B8 (face \u2212). Fb = 60/Vp, X = Fb \xD7 Vt. Vs = Vp + Ve.",fields:t,steps:_d(e),traps:xd(e,i),g:{kind:"wind",...e}})}function bd(n=1){let e=gd(Math.max(2,n)),t=Yo(),i=Pc(),s=De(e.Cv-t),r=De(s-i),a=ye([40,60,75,80,90,100,120,150,180,200]),o=a/e.Vs*60,c=[{id:"x",kind:"signed",opts:["gauche (\u2212)","droite (+)"],u2:"\xB0",label:"D\xE9rive X",ans:e.X,tol:1,tolL:2,dec:1,show:`${e.X<0?"\u2212":"+"}${k(Math.abs(e.X),1)}\xB0`},{id:"cc",kind:"ang",label:"Cap compas Cc",ans:r,tol:1,tolL:2},{id:"vs",kind:"num",label:"Vitesse sol Vs",u:"kt",ans:e.Vs,tol:2,tolL:3,dec:0},{id:"t",kind:"num",label:"Dur\xE9e du vol",u:"min",ans:o,tol:Math.max(.5,o*.02),tolL:Math.max(1,o*.04),dec:1}],l=[..._d(e),{h:"Vers le compas",t:"On retranche Dm puis d.",c:`Cm = ${te(e.Cv)} \u2212 (${bt(t)}) = ${te(s)} \xB7 Cc = ${te(s)} \u2212 (${bt(i)}) = <b>${te(r)}</b>`,sc:{ph:"wind",step:3}},{h:"La dur\xE9e",t:"Temps (min) = distance \xF7 Vs \xD7 60.",c:`t = ${a} \xF7 ${k(e.Vs,0)} \xD7 60 = <b>${k(o,1)} min</b>`,sc:{ph:"wind",step:4,D:a}}],u=[...xd(e,{x:1,vs:1}),{f:h=>ot(h.cc,De(e.Cv+t+i),1),m:"Vers le compas, on <b>retranche</b> Dm et d."},{f:h=>Math.abs(e.X)>.8&&ot(h.cc,De(e.Rv+e.X-t-i),1),m:"Le cap : Cv = Rv <b>\u2212 X</b>."},{f:h=>Me(h.t,a/e.Vp*60,1)&&Math.abs(e.Ve)>3,m:"La dur\xE9e se calcule avec la vitesse <b>sol</b>, pas la vitesse propre."}];return Nn("complet",n,{scene:"wind",text:`<p>Tu dois rejoindre un terrain \xE0 <b>${a} NM</b>, route vraie <b>${te(e.Rv)}</b>. Vp = <b>${e.Vp} kt</b>, vent du <b>${te(e.W)} / ${e.Vw} kt</b>.</p><p>D\xE9clinaison <b>${ni(t)}</b>, d\xE9viation <b>${bt(i)}\xB0</b>.</p>`,ask:"D\xE9rive, cap compas, vitesse sol et dur\xE9e du vol ?",hint:"M\xE9thode : \u03B8 \u2192 Vt, Ve \u2192 X \u2192 Cv = Rv \u2212 X \u2192 Cm = Cv \u2212 Dm \u2192 Cc = Cm \u2212 d \u2192 Vs = Vp + Ve \u2192 t = D \xF7 Vs \xD7 60.",fields:c,steps:l,traps:u,g:{kind:"wind",...e,D:a}})}function Nn(n,e,t){let i={caps:"La cha\xEEne des caps",releve:"Gisements, rel\xE8vements, QDM/QDR",vent:"Le triangle des vitesses",complet:"Probl\xE8me complet"};return{type:n,lv:e,scene:t.scene||"compass",title:i[n],...t}}var Si=1500,Mn=5,x_=(n,e,t)=>{let i=t.x-e.x,s=t.y-e.y,r=i*i+s*s,a=((n.x-e.x)*i+(n.y-e.y)*s)/r;a=Math.max(0,Math.min(1,a));let o=e.x+a*i,c=e.y+a*s;return Math.hypot(n.x-o,n.y-c)};function Ic(n=1){let i={x:8,y:ne(12,34)},s={x:64,y:ne(12,34)},r=He(.4),a=r?2200:500,o=r?3800:1700,c=[],l=(b,E,L,R="peak",D=0)=>{for(let F=0;F<200;F++){let P={x:ne(3,69)+Math.random(),y:ne(3,43)+Math.random()},V=x_(P,i,s);if(!(V<b||V>E)&&!c.some(q=>Math.hypot(q.x-P.x,q.y-P.y)<5))return c.push({...P,z:L,kind:R,agl:D,d:V}),!0}return!1},u=()=>a+ne(0,Math.round(o/10))*10+ne(0,9),h=ne(3,5);for(let b=0;b<h;b++)l(0,Mn-.6,u());let d=Math.max(...c.map(b=>b.z));l(Mn+2.5,16,d+ne(15,60)*10+ne(0,9));for(let b=0;b<ne(2,4);b++)l(Mn+1,18,u());if(n>=2&&l(Mn+.6,Mn+1.6,d+ne(3,25)*10+ne(0,9)),n>=3){let b=ye([250,320,380,420,480,560,650]),E=He(.7)?d+ne(2,20)*10+ne(0,9):d-ne(5,40)*10;l(.5,Mn-.8,E,"obst",b),l(Mn+1.5,14,d+ne(10,40)*10,"obst",ye([300,400,520]))}c.forEach(b=>{b.inC=b.d<=Mn});let f=c.filter(b=>b.inC);if(!f.length)return Ic(n);let g=f.reduce((b,E)=>E.z>b.z?E:b,f[0]),_=g.z,m=_+Si,p=Math.ceil(m/100)*100,v=Math.hypot(s.x-i.x,s.y-i.y),A=c.filter(b=>!b.inC&&b.z>_).sort((b,E)=>E.z-b.z),M=[{id:"zm",kind:"num",label:"Point le plus haut du couloir",u:"ft",ans:_,tol:0,tolL:0,dec:0},{id:"zs",kind:"num",label:"Zs\xE9cu",u:"ft",ans:(m+p)/2,tol:(p-m)/2,tolL:(p-m)/2,dec:0,show:p!==m?`${k(m)} ft (arrondie : ${k(p)} ft)`:`${k(m)} ft`}],w=[{h:"Le couloir",t:`On trace un couloir de <b>${Mn} NM</b> de part et d'autre du trait (sur la carte au 1/500 000, ${Mn} NM \u2248 1,85 cm). Tout ce qui d\xE9passe dans ce couloir compte, le reste on l'oublie.`,sc:{ph:"corr"}},{h:"Le plus haut dedans",t:`On regarde les points cot\xE9s <b>dans</b> le couloir, reliefs <b>et</b> obstacles. ${n>=3?"Pour un obstacle, on prend l'altitude de son sommet (le premier nombre), pas sa hauteur sol entre parenth\xE8ses.":""}`,c:`Plus haut dans le couloir : <b>${k(_)} ft</b> (${g.kind==="obst"?"un obstacle":"un sommet"})`,sc:{ph:"max"}},{h:"La marge",t:`R\xE8gle EFPN : Zs\xE9cu = point le plus haut + <b>${k(Si)} ft</b>.`,c:`Zs\xE9cu = ${k(_)} + ${k(Si)} = <b>${k(m)} ft</b>${p!==m?` (souvent arrondie \xE0 la centaine au-dessus : ${k(p)} ft)`:""}`,sc:{ph:"prof"}}],T=[];A.length&&T.push({f:b=>A.some(E=>Me(b.zm,E.z,0)||Me(b.zs,E.z+Si,100)),m:`Ce point est <b>hors du couloir</b> (\xE0 plus de ${Mn} NM du trait) : on ne le compte pas.`}),T.push({f:b=>Me(b.zs,_+1e3,100)&&!Me(b.zs,m,1),m:`La marge de l'\xE9cole est de <b>${k(Si)} ft</b>, pas 1 000 ft.`}),T.push({f:b=>Me(b.zs,_+500,100),m:`La marge de l'\xE9cole est de <b>${k(Si)} ft</b>.`});let x=f.filter(b=>b.kind==="obst");return x.length&&(T.push({f:E=>x.some(L=>Me(E.zm,L.agl,0)||Me(E.zm,L.z+L.agl,0)),m:"Obstacle : le premier nombre est l'<b>altitude du sommet</b> (AMSL), celui entre parenth\xE8ses sa hauteur au-dessus du sol. On compare des altitudes : on prend le premier."}),x.filter(E=>E.z>Math.max(...f.filter(L=>L.kind==="peak").map(L=>L.z))).length&&T.push({f:E=>Me(E.zm,Math.max(...f.filter(L=>L.kind==="peak").map(L=>L.z)),0),m:"Tu as oubli\xE9 l'<b>obstacle</b> : son sommet est plus haut que le relief."})),T.push({f:b=>Me(b.zs,_,0),m:`Il manque la marge : + ${k(Si)} ft.`}),{type:"zsecu",lv:n,scene:"zsecu",title:"La Zs\xE9cu d'une branche",text:`<p>Branche de A \xE0 B (${k(v,0)} NM) sur la carte ci-dessus${r?", en r\xE9gion montagneuse":""}. Les \u25B2 sont des points cot\xE9s (en ft)${n>=3?", les \u22A5 des obstacles : <b>altitude du sommet (hauteur sol)</b>":""}.</p><p>R\xE8gle EFPN : <b>Zs\xE9cu = sommet le plus haut dans un couloir de ${Mn} NM de part et d'autre de la route + ${k(Si)} ft</b>.</p>`,ask:"Point le plus haut du couloir, puis Zs\xE9cu ?",hint:`Trace le couloir de ${Mn} NM de chaque c\xF4t\xE9. Ne garde que ce qui est dedans (reliefs et obstacles), prends le plus haut, ajoute ${k(Si)} ft.`,fields:M,steps:w,traps:T,g:{kind:"zsecu",A:i,B:s,feats:c,W:72,H:46,Zmax:_,Zs:m,Zr:p,mont:r,top:g}}}var Nc=[{id:"terre",name:"I \xB7 La Terre",col:"#5fd6ff",missions:["meridien","parallele","entre2","gc","conv"]},{id:"cartes",name:"II \xB7 Les cartes",col:"#62e3a0",missions:["echelle","convergence","zsecu"]},{id:"temps",name:"III \xB7 Le temps",col:"#ffc35c",missions:["temps"]},{id:"orient",name:"IV \xB7 Orientation",col:"#ff6fc8",missions:["caps","releve"]},{id:"vit",name:"V \xB7 Les vitesses",col:"#b48cff",missions:["vent","complet"]}],gn={meridien:{icon:"\u2195",name:"Monter un m\xE9ridien",gen:Ec,seed:11,pitch:"Route 360\xB0 ou 180\xB0 : 1 NM = 1' de latitude, et le passage de l'\xE9quateur.",intro:[{h:"Latitude et longitude",t:"La <b>latitude</b> : l'angle depuis l'\xE9quateur, de N 90\xB0 \xE0 S 90\xB0. La <b>longitude</b> : l'angle depuis Greenwich, de E 180\xB0 \xE0 W 180\xB0.",sc:{ph:"ll",what:"both"},scene:"ll"},{h:"Le mille nautique",t:"1 NM = 1 852 m = <b>1 minute d'arc</b> de grand cercle. Un m\xE9ridien est un grand cercle : 60 NM vers le nord = 60' = 1\xB0 de latitude, partout sur la Terre.",sc:{ph:"ll",what:"lat",P:[60,2]},scene:"ll"},{h:"Passer l'\xE9quateur",t:"Quand la distance d\xE9passe ta latitude, tu passes de l'autre c\xF4t\xE9 : on garde ce qui <b>reste</b> apr\xE8s l'\xE9quateur, et on change N \u2194 S."}]},parallele:{icon:"\u2194",name:"Filer sur un parall\xE8le",gen:Xo,seed:7,pitch:"Route 090\xB0 ou 270\xB0 : \u0394G = distance \xF7 cos L, Greenwich et l'antim\xE9ridien.",intro:[{h:"Les parall\xE8les r\xE9tr\xE9cissent",t:"Un parall\xE8le est un cercle de rayon <b>R \xD7 cos L</b> : \xE0 60\xB0, il est deux fois plus petit que l'\xE9quateur. Donc une minute de longitude y est plus courte : <b>cos L NM</b>.",sc:{ph:"cos"}},{h:"La formule",t:"Pour une distance D (NM) vers l'est ou l'ouest : <b>\u0394G (en minutes) = D \xF7 cos L</b>. On divise, donc l'\xE9cart en longitude est toujours plus grand que la distance (sauf sur l'\xE9quateur).",sc:{ph:"cos"}},{h:"Les deux lignes pi\xE8ges",t:"Franchir <b>Greenwich</b> (000\xB0) : on retire la longitude de d\xE9part, et on change E \u2194 W. D\xE9passer <b>180\xB0</b> : nouvelle longitude = 360\xB0 \u2212 total, et on change E \u2194 W.",sc:{ph:"start"}}]},entre2:{icon:"\u21C6",name:"Entre deux points",gen:Cc,seed:5,pitch:"M\xEAme parall\xE8le : \xE9cart de longitude, distance = \u0394G \xD7 cos L, route et vitesse.",intro:[{h:"L'\xE9cart de longitude",t:"M\xEAme c\xF4t\xE9 de Greenwich : <b>diff\xE9rence</b>. De part et d'autre de Greenwich : <b>somme</b>. Autour de 180\xB0 : on compte ce qu'il manque \xE0 chacun pour atteindre 180\xB0.",sc:{ph:"arc"}},{h:"Dans l'autre sens",t:"Cette fois on conna\xEEt \u0394G et on cherche la distance : <b>D = \u0394G (') \xD7 cos L</b>. On multiplie.",sc:{ph:"arc"}}]},gc:{icon:"\u25EF",name:"Grand cercle",gen:cd,seed:3,pitch:"N\u0153uds, vertex, routes qui changent, 5 400 / 10 800 NM.",intro:[{h:"Le plus court chemin",t:"Un grand cercle a son centre au centre de la Terre : c'est l'<b>orthodromie</b>, le chemin le plus court. Sa route <b>change sans arr\xEAt</b>, contrairement \xE0 la loxodromie (cap constant).",sc:{ph:"gc"}},{h:"Les 4 points particuliers",t:"2 <b>vertex</b> (latitude max, route 090\xB0 ou 270\xB0) \xE0 180\xB0 l'un de l'autre, et 2 <b>n\u0153uds</b> sur l'\xE9quateur, \xE0 90\xB0 des vertex. N\u0153ud \u2192 vertex = 90\xB0 = <b>5 400 NM</b>.",sc:{ph:"gc"}},{h:"Pourquoi la route change",t:"Regarde la petite fl\xE8che N sur l'avion : le nord local tourne quand on avance, alors que l'avion va tout droit. La route (angle entre le nord et la trajectoire) change donc en permanence.",sc:{ph:"move"}}]},conv:{icon:"\u21C4",name:"Conversions express",gen:hd,seed:2,pitch:"NM, km, ft, m, FL, secondes, degr\xE9s d\xE9cimaux, MGRS.",intro:[{h:"Les conversions \xE0 conna\xEEtre",t:`1 NM = 1 852 m (de t\xEAte : \xD7 2 \u2212 10 % pour les km). 1 ft = 0,3048 m (de t\xEAte \xD7 0,3). FL = centaines de ft. 60" = 1', 60' = 1\xB0. MGRS : 4, 6, 8, 10 chiffres = 1 km, 100 m, 10 m, 1 m.`,sc:{ph:"conv"}}]},echelle:{icon:"\u{1F4CF}",name:"\xC9chelle et Mercator",gen:ud,seed:9,pitch:"cm \u2194 km \u2194 NM, \xE9chelle de Mercator en 1/cos L, quadrangle 30' \xD7 30'.",intro:[{h:"L'\xE9chelle",t:"E = distance carte \xF7 distance r\xE9elle, <b>dans la m\xEAme unit\xE9</b> : 1 / N. 1 km = 100 000 cm. Grande \xE9chelle = petit d\xE9nominateur = beaucoup de d\xE9tails.",sc:{ph:"ruler"},demo:{kind:"ruler",cm:4,km:20,den:5e5}},{h:"Mercator grossit",t:"Sur une Mercator, les parall\xE8les s'\xE9cartent : la carte grossit en <b>1 / cos L</b> (\xD72 \xE0 60\xB0). Pour mesurer une distance, on prend l'\xE9chelle des latitudes \xE0 hauteur du trajet.",sc:{ph:"merc"},demo:{kind:"merc",L:60}}]},convergence:{icon:"\u27CB",name:"Convergence",gen:dd,seed:4,pitch:"Lambert \u03B8 = \u0394G \xD7 K, terrestre \u03B8 = \u0394G \xD7 sin Lm, polaire \u03B8 = \u0394G.",intro:[{h:"Les m\xE9ridiens convergent",t:"Les m\xE9ridiens se rejoignent au p\xF4le. Une droite sur la carte coupe donc chaque m\xE9ridien sous un angle <b>diff\xE9rent</b> : la route change de A \xE0 B. Cet \xE9cart, c'est la convergence \u03B8.",sc:{ph:"lamb"},demo:{kind:"lambert",K:.71,RvA:80,RvB:94,east:!0,north:!0,dG:20}},{h:"Trois formules",t:"<b>Lambert</b> : \u03B8 = \u0394G \xD7 K (K = sin du parall\xE8le de r\xE9f\xE9rence). <b>Sur la Terre</b> : \u03B8 = \u0394G \xD7 sin(latitude moyenne). <b>Polaire</b> : K = 1, \u03B8 = \u0394G.",sc:{ph:"lamb"},demo:{kind:"lambert",K:.71,RvA:80,RvB:94,east:!0,north:!0,dG:20}},{h:"Le sens",t:"H\xE9misph\xE8re <b>Nord</b> : vers l'est la route <b>augmente</b>, vers l'ouest elle <b>diminue</b>. H\xE9misph\xE8re <b>Sud</b> : c'est l'inverse. (La trajectoire monte vers le p\xF4le puis redescend.)",sc:{ph:"lamb"},demo:{kind:"lambert",K:.71,RvA:80,RvB:94,east:!0,north:!0,dG:20}}]},zsecu:{icon:"\u26F0",name:"La Zs\xE9cu",gen:Ic,seed:8,pitch:"Couloir de 5 NM, le point le plus haut, + 1 500 ft (r\xE8gle EFPN).",intro:[{h:"La r\xE8gle",t:"Aide-m\xE9moire EFPN : <b>Zs\xE9cu = sommet le plus haut dans un couloir de 5 NM de part et d'autre de la route, + 1 500 ft</b>. Descendre 500 ft sous la Zs\xE9cu est une faute.",sc:{ph:"corr"}},{h:"Obstacles et MEF",t:"Un obstacle s'\xE9crit \xAB 1 840 (420) \xBB : altitude du sommet (ft AMSL), puis hauteur sol. On compare des altitudes : on prend le premier. Le chiffre de chaque quadrangle (ex. 5\u2076 = 5 600 ft) est l'altitude max du quadrangle, marges comprises.",sc:{ph:"max"}}]},temps:{icon:"\u{1F553}",name:"Heures et longitude",gen:Lc,seed:6,pitch:"1\xB0 = 4 min, LMT \u2192 Z \u2192 heure l\xE9gale, nuit a\xE9ronautique, fuseaux.",intro:[{h:"1\xB0 = 4 minutes",t:"360\xB0 en 24 h : 15\xB0 par heure, donc <b>1\xB0 = 4 min</b> et 1' = 4 s. \xC0 l'Est le Soleil passe avant Greenwich : la LMT y est <b>en avance</b>.",sc:{ph:"earth",lon:30}},{h:"La cha\xEEne des heures",t:"LMT \u2192 (\xB1 correction de longitude) \u2192 <b>Z</b> \u2192 (+ 1 h l'hiver, + 2 h l'\xE9t\xE9 en France) \u2192 heure l\xE9gale. Nuit a\xE9ronautique : coucher + 30 min.",sc:{ph:"earth",lon:-4}}]},caps:{icon:"\u{1F9ED}",name:"La cha\xEEne des caps",gen:pd,seed:12,pitch:"Compas \u2192 magn\xE9tique \u2192 vrai, d\xE9viation, d\xE9clinaison, d\xE9rive.",intro:[{h:"Les 3 nords",t:"<b>Nv</b> : le p\xF4le g\xE9ographique. <b>Nm</b> : l\xE0 o\xF9 pointe une boussole. <b>Nc</b> : l\xE0 o\xF9 pointe le compas de l'avion. Dm (d\xE9clinaison) va de Nv \xE0 Nm, d (d\xE9viation) de Nm \xE0 Nc. Est = +, Ouest = \u2212.",sc:{ph:"norths",show:["Cc","Cm","Cv"],Cc:100,d:3,Dm:-5,Cm:103,Cv:98}},{h:"Le sens des calculs",t:"Vrai \u2190 Magn\xE9tique \u2190 Compas : <b>vers le vrai on ajoute</b> (Cm = Cc + d, Cv = Cm + Dm), <b>vers le compas on retranche</b>.",sc:{ph:"chain",step:2,show:["Cc","Cm","Cv"],Cc:100,d:3,Dm:-5,Cm:103,Cv:98}}]},releve:{icon:"\u{1F55B}",name:"Gisements et QDM",gen:md,seed:13,pitch:"Gisement en heures, rel\xE8vement Z = cap + G, QDM / QDR.",intro:[{h:"Le gisement",t:"L'angle entre le <b>nez</b> et l'objet : \xE0 droite +, \xE0 gauche \u2212. En heures : midi = le nez, <b>1 h = 30\xB0</b> (2 h = +60\xB0, 9 h = \u221290\xB0).",sc:{ph:"bear",show:0}},{h:"Rel\xE8vement, QDM, QDR",t:"<b>Z = cap + G</b>, dans la m\xEAme colonne (vrai ou magn\xE9tique). Le <b>QDM</b> est le Zm de la balise (pour y aller), le <b>QDR</b> l'inverse (QDM \xB1 180\xB0).",sc:{ph:"bear",show:2}}]},vent:{icon:"\u{1F32C}",name:"Le triangle des vitesses",gen:vd,seed:14,pitch:"\u03B8, vent traversier et effectif, Fb, d\xE9rive X, vitesse sol.",intro:[{h:"Couper le vent en deux",t:"\u03B8 = direction du vent \u2212 route. Le <b>traversier</b> Vt = Vw \xD7 sin \u03B8 fait d\xE9river ; l'<b>effectif</b> Ve = Vw \xD7 cos \u03B8 freine (face, \u2212) ou pousse (arri\xE8re, +).",sc:{ph:"wind",step:1}},{h:"La r\xE8gle du 1/60",t:"Facteur de base <b>Fb = 60 \xF7 Vp</b>. D\xE9rive <b>X = Fb \xD7 Vt</b> (en degr\xE9s). Le vent venu de droite te pousse \xE0 gauche : X n\xE9gatif. On se met dans le vent : <b>Cv = Rv \u2212 X</b>, et <b>Vs = Vp + Ve</b>.",sc:{ph:"wind",step:3}}]},complet:{icon:"\u2708",name:"Probl\xE8me complet",gen:bd,seed:15,pitch:"Vent + cha\xEEne des caps + dur\xE9e : le probl\xE8me d'exam en entier.",intro:[{h:"La m\xE9thode",t:"1. \u03B8 et le c\xF4t\xE9 du vent \xB7 2. Fb, Vt, Ve \xB7 3. X avec son signe \xB7 4. Cv = Rv \u2212 X \xB7 5. Cm = Cv \u2212 Dm \xB7 6. Cc = Cm \u2212 d \xB7 7. Vs = Vp + Ve \xB7 8. temps = distance \xF7 Vs \xD7 60.",sc:{ph:"wind",step:3}}]}},Br=[{id:"t1",name:"Test blanc \xB7 Terre et cartes",pitch:"Les 6 exercices types du test de nav : coordonn\xE9es, Mercator, caps et rel\xE8vement, Lambert, grand cercle, polaire.",items:[["parallele",3],["echelle",3,"merc"],["releve",3,"canal"],["convergence",2,"lamb"],["gc",3,"table"],["convergence",3,"pol"]]},{id:"t2",name:"Test blanc \xB7 Orientation et vitesses",pitch:"Caps, rel\xE8vements, vent, probl\xE8me complet, heures, Zs\xE9cu.",items:[["caps",3,"full"],["releve",2,"qdm"],["vent",3],["complet",3],["temps",2],["zsecu",3]]}];function yd(n,e){let t=n*2654435761>>>0,i=()=>{t|=0,t=t+1831565813|0;let r=Math.imul(t^t>>>15,1|t);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296},s=Math.random;Math.random=i;try{return e()}finally{Math.random=s}}var je=(n,e=document)=>e.querySelector(n),Hi=(n,e=document)=>[...e.querySelectorAll(n)],v_=()=>innerWidth<=760,Ad="nav_game_v1",St;try{St=JSON.parse(localStorage.getItem(Ad)||"null")}catch{St=null}(!St||St.v!==1)&&(St={v:1,xp:0,m:{},traps:{},tests:[]});var Jo=()=>{try{localStorage.setItem(Ad,JSON.stringify(St))}catch{}},wd=n=>St.m[n]=St.m[n]||{ok:0,ok2:0,ok3:0,tries:0,lv:1},Dc=n=>{let e=St.m[n];return e?(e.ok>=2)+(e.ok2>=2)+(e.ok3>=2):0},Hs=[[0,"\xC9l\xE8ve navigateur"],[80,"Navigateur"],[250,"Navigateur confirm\xE9"],[500,"Chef de bord"],[900,"Instructeur nav"],[1400,"Ma\xEEtre de la carte"]];function Ed(){let n=0;for(;n+1<Hs.length&&St.xp>=Hs[n+1][0];)n++;let e=Hs[n+1];return{name:Hs[n][1],frac:e?(St.xp-Hs[n][0])/(e[0]-Hs[n][0]):1,next:e}}function Ko(){let n=Ed();je("#rank b").textContent=n.name,je("#rank span").textContent=`${k(St.xp)} XP`+(n.next?` \xB7 prochain grade \xE0 ${n.next[0]}`:""),je("#xpbar").style.width=Math.round(n.frac*100)+"%"}var Cd=je("#g"),kr=je("#o"),$s=kr.getContext("2d"),Gi=new zo(Cd,"../circulation/assets/earth_day_2k.jpg"),hn={ex:null,sc:null,t0:performance.now(),mode:"statement",scene:null,tk:0};function Xs(n,e,t,i=null){hn.ex=n,hn.sc=e,hn.mode=t,hn.scene=i,hn.t0=performance.now()}function b_(){let n=innerWidth,e=innerHeight,t=je("#panel").getBoundingClientRect(),i=56;return v_()?{x:0,y:i-4,w:n,h:Math.max(150,t.top-i)}:{x:0,y:i,w:Math.max(240,t.left-8),h:e-i-8}}var Md=performance.now(),Sd="";function Rd(n){let e=Math.min(.05,(n-Md)/1e3);Md=n;let t=innerWidth,i=innerHeight,s=Math.min(2,window.devicePixelRatio||1);(kr.width!==Math.round(t*s)||kr.height!==Math.round(i*s))&&(kr.width=Math.round(t*s),kr.height=Math.round(i*s));let r=b_();r.cx=r.x+r.w/2,r.cy=r.y+r.h/2;let a=`${t}x${i}:${Math.round(r.w)}x${Math.round(r.h)}`;$s.setTransform(s,0,0,s,0,0),$s.clearRect(0,0,t,i),hn.tk=(n-hn.t0)/1e3;let o=hn.ex?hn.scene||hn.ex.scene:"idle",c=o==="globe"||o==="ll"||o==="idle";Cd.style.visibility=c&&Gi.ok?"visible":"hidden";try{if(c&&Gi.ok)a!==Sd&&(Gi.resize(t,i,r),Sd=a),Gi.update(e),Gi.render(),o==="idle"?Ku($s,Gi,r,n/1e3):o==="globe"?Yu($s,Gi,r,hn,n/1e3):o==="ll"&&Ju($s,Gi,r,hn,n/1e3);else if(hn.ex){let l={compass:ed,wind:td,scale:Vs,merc:Vs,quad:Vs,lambert:Vs,polar:Vs,time:nd,zsecu:id,conv:sd}[o];l&&l($s,r,hn,n/1e3)}}catch(l){console.error(l)}requestAnimationFrame(Rd)}requestAnimationFrame(Rd);var Uc=je("#view");function rs(n,e="",t=null){Uc.innerHTML=n,Uc.scrollTop=0,je("#ptitle").textContent=e,je("#bback").style.visibility=t?"visible":"hidden",je("#bback").onclick=t,je("#panel").classList.remove("min")}je("#grab").onclick=()=>je("#panel").classList.toggle("min");je(".brand").onclick=()=>as();function as(){Xs(null,null,"idle"),Vc("");let n=Ed(),e=Object.keys(gn).length*3,t=Object.keys(gn).reduce((s,r)=>s+Dc(r),0),i=`<div class="hero"><div class="h1">Mission NAV</div>
    <p>Tout le cours de navigation en exercices tir\xE9s au hasard, corrig\xE9s tout de suite, avec la correction anim\xE9e \xE9tape par \xE9tape. Les pi\xE8ges classiques sont rep\xE9r\xE9s.</p>
    <div class="gradebox"><span>${vi(n.name)}</span><div class="bar"><i style="width:${Math.round(n.frac*100)}%"></i></div><small>${k(St.xp)} XP \xB7 ${t} / ${e} \xE9toiles</small></div></div>`;for(let s of Nc){i+=`<div class="phase" style="--pc:${s.col}"><div class="ph">${s.name}</div>`;for(let r of s.missions){let a=gn[r],o=Dc(r);i+=`<button class="mrow" data-m="${r}"><span class="mi">${a.icon}</span><span class="mt"><b>${vi(a.name)}</b><small>${a.pitch}</small></span><span class="st">${[0,1,2].map(c=>`<i class="${c<o?"on":""}">\u2605</i>`).join("")}</span></button>`}i+="</div>"}i+=`<div class="phase" style="--pc:#ff6a4d"><div class="ph">Entra\xEEnement d'exam</div>`;for(let s of Br){let r=St.tests.filter(a=>a.id===s.id).reduce((a,o)=>Math.max(a,o.score),-1);i+=`<button class="mrow" data-t="${s.id}"><span class="mi">\u{1F4DD}</span><span class="mt"><b>${vi(s.name)}</b><small>${s.pitch}${r>=0?` \xB7 meilleure note ${k(r,1)}/20`:""}</small></span></button>`}i+='<button class="mrow" id="btraps"><span class="mi">\u26A0\uFE0F</span><span class="mt"><b>Mes pi\xE8ges</b><small>Les erreurs que tu as faites le plus souvent, pour les retravailler.</small></span></button></div>',i+=`<p class="foot">Sources : cours NAV Partie 1 (BA701), corrig\xE9 \xAB Test navigation \xB7 6 exercices types \xBB, cours du 26/11 (orientation et vent), aide-m\xE9moire EFPN (Zs\xE9cu). Les r\xE9ponses sont accept\xE9es \xE0 l'arrondi pr\xE8s (cos et sin de t\xEAte). Progression enregistr\xE9e dans ce navigateur.</p>`,rs(i,"Mission NAV"),Hi(".mrow[data-m]").forEach(s=>s.onclick=()=>Qo(s.dataset.m,"train")),Hi(".mrow[data-t]").forEach(s=>s.onclick=()=>zc(Br.find(r=>r.id===s.dataset.t))),je("#btraps").onclick=Pd,Ko()}var Sn=null,zr=!1,Fc=!1;function Qo(n,e="train"){let t=gn[n],i=Nc.find(r=>r.missions.includes(n));Vc(n);let s=`<div class="mhead" style="--pc:${i.col}"><div class="code">${i.name}</div><div class="pitch">${t.pitch}</div></div>
    <div class="tabs"><button class="tb ${e==="learn"?"on":""}" data-tab="learn">Comprendre</button><button class="tb ${e==="train"?"on":""}" data-tab="train">S'entra\xEEner</button></div><div id="tabv"></div>`;rs(s,`${t.icon} ${t.name}`,as),Hi(".tabs .tb").forEach(r=>r.onclick=()=>Qo(n,r.dataset.tab)),e==="learn"?y_(n):Ws(n)}function y_(n){let e=gn[n],t=yd(e.seed,()=>e.gen(2)),i=[...e.intro.map(s=>({...s,sc:s.sc||{ph:"start"}})),{h:"Exemple : l'\xE9nonc\xE9",t:t.text+`<p><b>${t.ask}</b></p>`,sc:{ph:"statement"},mode:"statement"},...t.steps];kc(je("#tabv"),t,i,()=>Ws(n),"Passer \xE0 l'entra\xEEnement")}function kc(n,e,t,i,s="Terminer",r=0){let a=r,o=null,c=()=>{let u=t[a];n.innerHTML=`<div class="card step"><div class="ctop"><span>\xC9tape ${a+1} / ${t.length}</span><button class="lnk" id="sv-auto">${o?"\u23F8 pause":"\u25B6 lecture auto"}</button></div>
      <h3>${u.h}</h3><div class="cbody">${u.t?`<p>${u.t}</p>`:""}${u.c?`<div class="calc">${u.c}</div>`:""}</div></div>
      <div class="dots">${t.map((d,f)=>`<i class="${f===a?"on":f<a?"past":""}" data-k="${f}"></i>`).join("")}</div>
      <div class="cnav"><button class="btn" id="sv-prev" ${a===0?"disabled":""}>\u25C0</button><button class="btn pri" id="sv-next">${a<t.length-1?"\xC9tape suivante \u25B6":s}</button></div>`;let h=u.demo?{...e,g:u.demo}:e;Xs(h,u.sc||{ph:"start"},u.mode||"correct",u.scene||null),je("#sv-prev",n).onclick=()=>{l(),a>0&&(a--,c())},je("#sv-next",n).onclick=()=>{l(),a<t.length-1?(a++,c()):i&&i()},Hi(".dots i",n).forEach(d=>d.onclick=()=>{l(),a=+d.dataset.k,c()}),je("#sv-auto",n).onclick=()=>{o?l():(o=setInterval(()=>{if(!document.body.contains(n)||a>=t.length-1)return l();a++,c()},5200),c())}},l=()=>{o&&(clearInterval(o),o=null)};c()}function Ws(n,e){let t=gn[n],i=wd(n);e&&(i.lv=e,Jo());let s=i.lv||1;Sn=t.gen(s),zr=!1,Fc=!1;let r=je("#tabv");r.innerHTML=`<div class="lvls">${[1,2,3].map(a=>`<button class="chip lv ${a===s?"on":""}" data-lv="${a}">Niveau ${a}</button>`).join("")}<span class="streak">${i.ok} r\xE9ussi${i.ok>1?"s":""}</span></div>
    <div class="card exo"><div class="ctop"><span>EXERCICE \xB7 NIVEAU ${s}</span><span>${[0,1,2].map(a=>`<i class="sti ${a<Dc(n)?"on":""}">\u2605</i>`).join("")}</span></div>
    <div class="cbody">${Sn.text}<p class="ask"><b>${Sn.ask}</b></p></div>
    <form id="form" autocomplete="off" onsubmit="return false">${Sn.fields.map(Tc).join("")}</form>
    <div class="row2"><button class="btn" id="bhint">\u{1F4A1} Indice</button><button class="btn pri" id="bcheck">Corriger</button></div>
    <div id="hint"></div></div><div id="res"></div>`,Ac(r),Xs(Sn,{ph:"statement"},"statement"),Hi(".lv",r).forEach(a=>a.onclick=()=>Ws(n,+a.dataset.lv)),je("#bhint").onclick=()=>{zr=!0,je("#hint").innerHTML=`<div class="hintbox">${Sn.hint}</div>`},je("#bcheck").onclick=()=>Td(n,s),Hi("input",r).forEach(a=>a.addEventListener("keydown",o=>{o.key==="Enter"&&(o.preventDefault(),Td(n,s))}))}function Td(n,e){let t=je("#form"),i=Go(t,Sn.fields);if(Sn.fields.every(a=>i[a.id]==null)){je("#res").innerHTML='<div class="card warn">Remplis au moins une case \u{1F642}</div>';return}let s=$o(Sn,i);for(let a of Sn.fields){let o=t.querySelector(`.fld[data-id="${a.id}"]`),c=s.res[a.id];o.classList.remove("ok","approx","bad","empty"),o.classList.add(c),je(".fb",o).innerHTML=c==="ok"?"\u2713 juste":c==="approx"?`\u2713 juste \xE0 l'arrondi pr\xE8s \xB7 exact : ${Ho(a)}`:`\u2717 r\xE9ponse : <b>${Ho(a)}</b>`}if(!Fc){Fc=!0;let a=wd(n);a.tries++,s.all?(a.ok++,e>=2&&a.ok2++,e>=3&&!zr&&a.ok3++,St.xp+=10*e+(zr?0:5)):St.xp+=2*s.ok;for(let o of s.msgs){let c=o.replace(/<[^>]+>/g,"").replace(/[\d,.\-−+°'"]+/g,"#").slice(0,90),l=St.traps[c]=St.traps[c]||{m:o,id:n,n:0};l.n++,l.m=o}Jo(),Ko()}let r=Math.round(s.ok/s.tot*100);je("#res").innerHTML=`<div class="card ${s.all?"win":"trap"}"><h3>${s.all?zr?"\u2705 Bravo":"\u{1F3C6} Parfait":`${s.ok} / ${s.tot} juste${s.ok>1?"s":""}`}</h3>
    ${s.msgs.length?`<div class="cbody"><p class="lbl">Ce qui coince :</p><ul>${s.msgs.map(a=>`<li>${a}</li>`).join("")}</ul></div>`:s.all?"":'<div class="cbody"><p>Regarde la correction anim\xE9e : chaque \xE9tape est expliqu\xE9e.</p></div>'}
    <div class="row2"><button class="btn" id="bnext">Exercice suivant</button>${s.all&&e<3?`<button class="btn" id="bup">Niveau ${e+1} \u25B2</button>`:""}</div></div>
    <div class="ph sm">Correction anim\xE9e</div><div id="steps"></div>`,je("#bnext").onclick=()=>Ws(n),je("#bup")&&(je("#bup").onclick=()=>Ws(n,e+1)),kc(je("#steps"),Sn,Sn.steps,()=>Ws(n),"Exercice suivant"),setTimeout(()=>{je("#res").scrollIntoView({behavior:"smooth",block:"start"})},60)}var Mt=null;function zc(n){Mt={T:n,i:0,items:[]},Vc(n.id),rs(`<div class="hero"><div class="h1">${vi(n.name)}</div><p>${n.pitch}</p><p>6 exercices, sans indice ni correction avant la fin. Note sur 20 (chaque exercice compte pareil, au prorata des cases justes). Prends une feuille et ta calculatrice en <b>degr\xE9s</b>.</p></div>
    <button class="btn big pri" id="bgo">Commencer</button>`,"\u{1F4DD} Test blanc",as),Xs(null,null,"idle"),je("#bgo").onclick=()=>Ld()}function Ld(){let[n,e,t]=Mt.T.items[Mt.i],i=gn[n].gen(e,t);Mt.cur={mid:n,ex:i},rs(`<div class="card exo"><div class="ctop"><span>EXERCICE ${Mt.i+1} / ${Mt.T.items.length} \xB7 ${vi(gn[n].name)}</span></div>
    <div class="cbody">${i.text}<p class="ask"><b>${i.ask}</b></p></div>
    <form id="form" autocomplete="off" onsubmit="return false">${i.fields.map(Tc).join("")}</form>
    <button class="btn big pri" id="bval">${Mt.i<Mt.T.items.length-1?"Valider et suivant \u25B6":"Valider et voir ma note"}</button></div>`,"\u{1F4DD} "+Mt.T.name,()=>{confirm("Quitter le test ?")&&as()}),Ac(Uc),Xs(i,{ph:"statement"},"statement"),je("#bval").onclick=()=>{let s=Go(je("#form"),i.fields);Mt.items.push({mid:n,ex:i,u:s,r:$o(i,s)}),Mt.i++,Mt.i<Mt.T.items.length?Ld():M_()}}function M_(){let n=Mt.items.length;Mt.score=Mt.items.reduce((e,t)=>e+20/n*t.r.ok/t.r.tot,0),St.tests.push({id:Mt.T.id,score:Math.round(Mt.score*10)/10,d:Date.now()}),St.xp+=Math.round(Mt.score*3);for(let e of Mt.items)for(let t of e.r.msgs){let i=t.replace(/<[^>]+>/g,"").replace(/[\d,.\-−+°'"]+/g,"#").slice(0,90),s=St.traps[i]=St.traps[i]||{m:t,id:e.mid,n:0};s.n++}Jo(),Ko(),Oc()}function Oc(){let n=Mt.items.length,e=Mt.score,t=`<div class="hero"><div class="h1">${k(e,1)} / 20</div><p>${e>=16?"Excellent, tu es pr\xEAt.":e>=12?"Solide. Reprends les exercices en rouge.":e>=8?"\xC7a vient : retravaille les missions en rouge, puis refais un test.":"Reprends les missions une par une avec \xAB Comprendre \xBB, puis refais le test."}</p></div>`;Mt.items.forEach((i,s)=>{let r=20/n*i.r.ok/i.r.tot;t+=`<div class="card ${i.r.all?"win":"trap"}"><div class="ctop"><span>EXERCICE ${s+1} \xB7 ${vi(gn[i.mid].name)}</span><span>${k(r,1)} / ${k(20/n,1)}</span></div>
      <div class="cbody">${i.ex.text}<ul class="ans">${i.ex.fields.map(a=>`<li class="${i.r.res[a.id]}"><span>${a.label}</span> <b>${Ho(a)}</b></li>`).join("")}</ul>
      ${i.r.msgs.length?`<ul>${i.r.msgs.map(a=>`<li>${a}</li>`).join("")}</ul>`:""}</div>
      <button class="btn sm" data-k="${s}">Voir la correction anim\xE9e</button></div>`}),t+='<button class="btn big pri" id="bagain">Refaire un test</button>',rs(t,"\u{1F4DD} R\xE9sultat",as),Xs(null,null,"idle"),Hi("button[data-k]").forEach(i=>i.onclick=()=>{let s=Mt.items[+i.dataset.k];rs(`<div class="card"><div class="cbody">${s.ex.text}</div></div><div id="steps"></div>`,gn[s.mid].name,Oc),kc(je("#steps"),s.ex,s.ex.steps,Oc,"Retour \xE0 la note")}),je("#bagain").onclick=()=>zc(Mt.T)}function Pd(){let n=Object.values(St.traps).sort((t,i)=>i.n-t.n).slice(0,12),e=n.length?"":`<div class="card"><p>Rien pour l'instant : fais quelques exercices, tes erreurs appara\xEEtront ici avec la r\xE8gle \xE0 retenir.</p></div>`;for(let t of n)e+=`<div class="card trap"><div class="ctop"><span>${vi(gn[t.id]?.name||"")}</span><span>\xD7 ${t.n}</span></div><div class="cbody"><p>${t.m}</p></div><button class="btn sm" data-m="${t.id}">S'entra\xEEner</button></div>`;n.length&&(e+='<button class="btn sm" id="bclr">Effacer la liste</button>'),rs(e,"\u26A0\uFE0F Mes pi\xE8ges",as),Hi("button[data-m]").forEach(t=>t.onclick=()=>Qo(t.dataset.m,"train")),je("#bclr")&&(je("#bclr").onclick=()=>{St.traps={},Jo(),Pd()})}var Bc=!1;function Vc(n){location.hash.slice(1)!==n&&(Bc=!0,location.hash=n)}addEventListener("hashchange",()=>{if(Bc){Bc=!1;return}Id()});function Id(){let n=location.hash.slice(1),e=new URLSearchParams(location.search).get("tab");gn[n]?Qo(n,e==="learn"?"learn":"train"):Br.find(t=>t.id===n)?zc(Br.find(t=>t.id===n)):as()}Id();Ko();window.__nav={MISSIONS:gn,checkAll:$o,readFields:Go,S:St,ex:()=>Sn,cur:hn};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
