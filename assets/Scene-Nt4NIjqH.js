import{r as pe,j as Ve,a as Gr,l as za,t as Ky,h as gr,T as Is,b as Ba,s as Jy,c as Og,d as Qy}from"./index-Sw-Rl_tE.js";function $y(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ah="169",vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fv=0,qd=1,Ov=2,eM=3,zv=0,lh=1,Ca=2,bi=3,vr=0,Hn=1,jn=2,mr=0,As=1,Uo=2,Yd=3,jd=4,Bv=5,Br=100,kv=101,Hv=102,Vv=103,Gv=104,Wv=200,Xv=201,qv=202,Yv=203,_u=204,xu=205,jv=206,Zv=207,Kv=208,Jv=209,Qv=210,$v=211,e_=212,t_=213,n_=214,yu=0,Mu=1,Su=2,Ls=3,wu=4,Eu=5,bu=6,Au=7,ol=0,i_=1,r_=2,Xi=0,s_=1,pp=2,o_=3,mp=4,a_=5,l_=6,c_=7,Zd="attached",u_="detached",ch=300,_r=301,Hr=302,ka=303,Ha=304,Ho=306,Va=1e3,vi=1001,Ga=1002,yn=1003,gp=1004,tM=1004,Ao=1005,nM=1005,ln=1006,Ra=1007,iM=1007,Gi=1008,rM=1008,Ci=1009,vp=1010,_p=1011,No=1012,uh=1013,xr=1014,Kn=1015,Vo=1016,hh=1017,fh=1018,Ds=1020,xp=35902,yp=1021,Mp=1022,Pn=1023,Sp=1024,wp=1025,Ts=1026,Us=1027,dh=1028,al=1029,Ep=1030,ph=1031,sM=1032,mh=1033,Pa=33776,Ia=33777,La=33778,Da=33779,Tu=35840,Cu=35841,Ru=35842,Pu=35843,Iu=36196,Lu=37492,Du=37496,Uu=37808,Nu=37809,Fu=37810,Ou=37811,zu=37812,Bu=37813,ku=37814,Hu=37815,Vu=37816,Gu=37817,Wu=37818,Xu=37819,qu=37820,Yu=37821,Ua=36492,ju=36494,Zu=36495,bp=36283,Ku=36284,Ju=36285,Qu=36286,h_=2200,f_=2201,d_=2202,Wa=2300,$u=2301,fu=2302,Ss=2400,ws=2401,Xa=2402,gh=2500,Ap=2501,oM=0,aM=1,lM=2,p_=3200,m_=3201,cM=3202,uM=3203,Wr=0,g_=1,fr="",Bn="srgb",Yi="srgb-linear",vh="display-p3",ll="display-p3-linear",qa="linear",Gt="srgb",Ya="rec709",ja="p3",hM=0,xs=7680,fM=7681,dM=7682,pM=7683,mM=34055,gM=34056,vM=5386,_M=512,xM=513,yM=514,MM=515,SM=516,wM=517,EM=518,Kd=519,v_=512,__=513,x_=514,Tp=515,y_=516,M_=517,S_=518,w_=519,Za=35044,bM=35048,AM=35040,TM=35045,CM=35049,RM=35041,PM=35046,IM=35050,LM=35042,DM="100",Jd="300 es",Wi=2e3,Ka=2001;let ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}};const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zg=1234567;const Cs=Math.PI/180,Fo=180/Math.PI;function ai(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[r&255]+An[r>>8&255]+An[r>>16&255]+An[r>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Qt(r,e,t){return Math.max(e,Math.min(t,r))}function Cp(r,e){return(r%e+e)%e}function UM(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function NM(r,e,t){return r!==e?(t-r)/(e-r):0}function Na(r,e,t){return(1-t)*r+t*e}function FM(r,e,t,n){return Na(r,e,1-Math.exp(-t*n))}function OM(r,e=1){return e-Math.abs(Cp(r,e*2)-e)}function zM(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function BM(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function kM(r,e){return r+Math.floor(Math.random()*(e-r+1))}function HM(r,e){return r+Math.random()*(e-r)}function VM(r){return r*(.5-Math.random())}function GM(r){r!==void 0&&(zg=r);let e=zg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function WM(r){return r*Cs}function XM(r){return r*Fo}function qM(r){return(r&r-1)===0&&r!==0}function YM(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function jM(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function ZM(r,e,t,n,i){const s=Math.cos,a=Math.sin,c=s(t/2),u=a(t/2),h=s((e+n)/2),f=a((e+n)/2),d=s((e-n)/2),m=a((e-n)/2),g=s((n-e)/2),_=a((n-e)/2);switch(i){case"XYX":r.set(c*f,u*d,u*m,c*h);break;case"YZY":r.set(u*m,c*f,u*d,c*h);break;case"ZXZ":r.set(u*d,u*m,c*f,c*h);break;case"XZX":r.set(c*f,u*_,u*g,c*h);break;case"YXY":r.set(u*g,c*f,u*_,c*h);break;case"ZYZ":r.set(u*_,u*g,c*f,c*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function kn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function vt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const xn={DEG2RAD:Cs,RAD2DEG:Fo,generateUUID:ai,clamp:Qt,euclideanModulo:Cp,mapLinear:UM,inverseLerp:NM,lerp:Na,damp:FM,pingpong:OM,smoothstep:zM,smootherstep:BM,randInt:kM,randFloat:HM,randFloatSpread:VM,seededRandom:GM,degToRad:WM,radToDeg:XM,isPowerOfTwo:qM,ceilPowerOfTwo:YM,floorPowerOfTwo:jM,setQuaternionFromProperEuler:ZM,normalize:vt,denormalize:kn};class ue{constructor(e=0,t=0){ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gt{constructor(e,t,n,i,s,a,c,u,h){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,c,u,h)}set(e,t,n,i,s,a,c,u,h){const f=this.elements;return f[0]=e,f[1]=i,f[2]=c,f[3]=t,f[4]=s,f[5]=u,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],c=n[3],u=n[6],h=n[1],f=n[4],d=n[7],m=n[2],g=n[5],_=n[8],M=i[0],y=i[3],v=i[6],E=i[1],w=i[4],T=i[7],L=i[2],R=i[5],I=i[8];return s[0]=a*M+c*E+u*L,s[3]=a*y+c*w+u*R,s[6]=a*v+c*T+u*I,s[1]=h*M+f*E+d*L,s[4]=h*y+f*w+d*R,s[7]=h*v+f*T+d*I,s[2]=m*M+g*E+_*L,s[5]=m*y+g*w+_*R,s[8]=m*v+g*T+_*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],c=e[5],u=e[6],h=e[7],f=e[8];return t*a*f-t*c*h-n*s*f+n*c*u+i*s*h-i*a*u}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],c=e[5],u=e[6],h=e[7],f=e[8],d=f*a-c*h,m=c*u-f*s,g=h*s-a*u,_=t*d+n*m+i*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=d*M,e[1]=(i*h-f*n)*M,e[2]=(c*n-i*a)*M,e[3]=m*M,e[4]=(f*t-i*u)*M,e[5]=(i*s-c*t)*M,e[6]=g*M,e[7]=(n*u-h*t)*M,e[8]=(a*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,c){const u=Math.cos(s),h=Math.sin(s);return this.set(n*u,n*h,-n*(u*a+h*c)+a+e,-i*h,i*u,-i*(-h*a+u*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(jf.makeScale(e,t)),this}rotate(e){return this.premultiply(jf.makeRotation(-e)),this}translate(e,t){return this.premultiply(jf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const jf=new gt;function E_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}const KM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function To(r,e){return new KM[r](e)}function Ja(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function b_(){const r=Ja("canvas");return r.style.display="block",r}const Bg={};function du(r){r in Bg||(Bg[r]=!0,console.warn(r))}function JM(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function QM(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $M(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const kg=new gt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hg=new gt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ha={[Yi]:{transfer:qa,primaries:Ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[Bn]:{transfer:Gt,primaries:Ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[ll]:{transfer:qa,primaries:ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(Hg),fromReference:r=>r.applyMatrix3(kg)},[vh]:{transfer:Gt,primaries:ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(Hg),fromReference:r=>r.applyMatrix3(kg).convertLinearToSRGB()}},e1=new Set([Yi,ll]),Ot={enabled:!0,_workingColorSpace:Yi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!e1.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;const n=ha[e].toReference,i=ha[t].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return ha[r].primaries},getTransfer:function(r){return r===fr?qa:ha[r].transfer},getLuminanceCoefficients:function(r,e=this._workingColorSpace){return r.fromArray(ha[e].luminanceCoefficients)}};function Lo(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Zf(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let io;class A_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{io===void 0&&(io=Ja("canvas")),io.width=e.width,io.height=e.height;const n=io.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=io}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ja("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Lo(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Lo(t[n]/255)*255):t[n]=Lo(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let t1=0;class Es{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,c=i.length;a<c;a++)i[a].isDataTexture?s.push(Kf(i[a].image)):s.push(Kf(i[a]))}else s=Kf(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Kf(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?A_.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let n1=0;class $t extends ji{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=vi,i=vi,s=ln,a=Gi,c=Pn,u=Ci,h=$t.DEFAULT_ANISOTROPY,f=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=ai(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=u,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Va:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Va:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=ch;$t.DEFAULT_ANISOTROPY=1;class Lt{constructor(e=0,t=0,n=0,i=1){Lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const u=e.elements,h=u[0],f=u[4],d=u[8],m=u[1],g=u[5],_=u[9],M=u[2],y=u[6],v=u[10];if(Math.abs(f-m)<.01&&Math.abs(d-M)<.01&&Math.abs(_-y)<.01){if(Math.abs(f+m)<.1&&Math.abs(d+M)<.1&&Math.abs(_+y)<.1&&Math.abs(h+g+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(h+1)/2,T=(g+1)/2,L=(v+1)/2,R=(f+m)/4,I=(d+M)/4,N=(_+y)/4;return w>T&&w>L?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=R/n,s=I/n):T>L?T<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),n=R/i,s=N/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=I/s,i=N/s),this.set(n,i,s,t),this}let E=Math.sqrt((y-_)*(y-_)+(d-M)*(d-M)+(m-f)*(m-f));return Math.abs(E)<.001&&(E=1),this.x=(y-_)/E,this.y=(d-M)/E,this.z=(m-f)/E,this.w=Math.acos((h+g+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class T_ extends ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new $t(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let c=0;c<a;c++)this.textures[c]=s.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Es(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends T_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class _h extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class i1 extends Ri{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new _h(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class Rp extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class r1 extends Ri{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Rp(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class rn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,c){let u=n[i+0],h=n[i+1],f=n[i+2],d=n[i+3];const m=s[a+0],g=s[a+1],_=s[a+2],M=s[a+3];if(c===0){e[t+0]=u,e[t+1]=h,e[t+2]=f,e[t+3]=d;return}if(c===1){e[t+0]=m,e[t+1]=g,e[t+2]=_,e[t+3]=M;return}if(d!==M||u!==m||h!==g||f!==_){let y=1-c;const v=u*m+h*g+f*_+d*M,E=v>=0?1:-1,w=1-v*v;if(w>Number.EPSILON){const L=Math.sqrt(w),R=Math.atan2(L,v*E);y=Math.sin(y*R)/L,c=Math.sin(c*R)/L}const T=c*E;if(u=u*y+m*T,h=h*y+g*T,f=f*y+_*T,d=d*y+M*T,y===1-c){const L=1/Math.sqrt(u*u+h*h+f*f+d*d);u*=L,h*=L,f*=L,d*=L}}e[t]=u,e[t+1]=h,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const c=n[i],u=n[i+1],h=n[i+2],f=n[i+3],d=s[a],m=s[a+1],g=s[a+2],_=s[a+3];return e[t]=c*_+f*d+u*g-h*m,e[t+1]=u*_+f*m+h*d-c*g,e[t+2]=h*_+f*g+c*m-u*d,e[t+3]=f*_-c*d-u*m-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,c=Math.cos,u=Math.sin,h=c(n/2),f=c(i/2),d=c(s/2),m=u(n/2),g=u(i/2),_=u(s/2);switch(a){case"XYZ":this._x=m*f*d+h*g*_,this._y=h*g*d-m*f*_,this._z=h*f*_+m*g*d,this._w=h*f*d-m*g*_;break;case"YXZ":this._x=m*f*d+h*g*_,this._y=h*g*d-m*f*_,this._z=h*f*_-m*g*d,this._w=h*f*d+m*g*_;break;case"ZXY":this._x=m*f*d-h*g*_,this._y=h*g*d+m*f*_,this._z=h*f*_+m*g*d,this._w=h*f*d-m*g*_;break;case"ZYX":this._x=m*f*d-h*g*_,this._y=h*g*d+m*f*_,this._z=h*f*_-m*g*d,this._w=h*f*d+m*g*_;break;case"YZX":this._x=m*f*d+h*g*_,this._y=h*g*d+m*f*_,this._z=h*f*_-m*g*d,this._w=h*f*d-m*g*_;break;case"XZY":this._x=m*f*d-h*g*_,this._y=h*g*d-m*f*_,this._z=h*f*_+m*g*d,this._w=h*f*d+m*g*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],c=t[5],u=t[9],h=t[2],f=t[6],d=t[10],m=n+c+d;if(m>0){const g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(f-u)*g,this._y=(s-h)*g,this._z=(a-i)*g}else if(n>c&&n>d){const g=2*Math.sqrt(1+n-c-d);this._w=(f-u)/g,this._x=.25*g,this._y=(i+a)/g,this._z=(s+h)/g}else if(c>d){const g=2*Math.sqrt(1+c-n-d);this._w=(s-h)/g,this._x=(i+a)/g,this._y=.25*g,this._z=(u+f)/g}else{const g=2*Math.sqrt(1+d-n-c);this._w=(a-i)/g,this._x=(s+h)/g,this._y=(u+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,c=t._x,u=t._y,h=t._z,f=t._w;return this._x=n*f+a*c+i*h-s*u,this._y=i*f+a*u+s*c-n*h,this._z=s*f+a*h+n*u-i*c,this._w=a*f-n*c-i*u-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let c=a*e._w+n*e._x+i*e._y+s*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const u=1-c*c;if(u<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*n+t*this._x,this._y=g*i+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const h=Math.sqrt(u),f=Math.atan2(h,c),d=Math.sin((1-t)*f)/h,m=Math.sin(t*f)/h;return this._w=a*d+this._w*m,this._x=n*d+this._x*m,this._y=i*d+this._y*m,this._z=s*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,c=e.z,u=e.w,h=2*(a*i-c*n),f=2*(c*t-s*i),d=2*(s*n-a*t);return this.x=t+u*h+a*d-c*f,this.y=n+u*f+c*h-s*d,this.z=i+u*d+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,c=t.y,u=t.z;return this.x=i*u-s*c,this.y=s*a-n*u,this.z=n*c-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jf.copy(this).projectOnVector(e),this.sub(Jf)}reflect(e){return this.sub(Jf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jf=new U,Vg=new rn;class Vn{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,c=s.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(s,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_c.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_c.copy(n.boundingBox)),_c.applyMatrix4(e.matrixWorld),this.union(_c)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),xc.subVectors(this.max,fa),ro.subVectors(e.a,fa),so.subVectors(e.b,fa),oo.subVectors(e.c,fa),Ir.subVectors(so,ro),Lr.subVectors(oo,so),ss.subVectors(ro,oo);let t=[0,-Ir.z,Ir.y,0,-Lr.z,Lr.y,0,-ss.z,ss.y,Ir.z,0,-Ir.x,Lr.z,0,-Lr.x,ss.z,0,-ss.x,-Ir.y,Ir.x,0,-Lr.y,Lr.x,0,-ss.y,ss.x,0];return!Qf(t,ro,so,oo,xc)||(t=[1,0,0,0,1,0,0,0,1],!Qf(t,ro,so,oo,xc))?!1:(yc.crossVectors(Ir,Lr),t=[yc.x,yc.y,yc.z],Qf(t,ro,so,oo,xc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const rr=[new U,new U,new U,new U,new U,new U,new U,new U],Si=new U,_c=new Vn,ro=new U,so=new U,oo=new U,Ir=new U,Lr=new U,ss=new U,fa=new U,xc=new U,yc=new U,os=new U;function Qf(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){os.fromArray(r,s);const c=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),u=e.dot(os),h=t.dot(os),f=n.dot(os);if(Math.max(-Math.max(u,h,f),Math.min(u,h,f))>c)return!1}return!0}const s1=new Vn,da=new U,$f=new U;class In{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):s1.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);const t=da.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(da,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($f.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add($f)),this.expandByPoint(da.copy(e.center).sub($f))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const sr=new U,ed=new U,Mc=new U,Dr=new U,td=new U,Sc=new U,nd=new U;class Os{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ed.copy(e).add(t).multiplyScalar(.5),Mc.copy(t).sub(e).normalize(),Dr.copy(this.origin).sub(ed);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Mc),c=Dr.dot(this.direction),u=-Dr.dot(Mc),h=Dr.lengthSq(),f=Math.abs(1-a*a);let d,m,g,_;if(f>0)if(d=a*u-c,m=a*c-u,_=s*f,d>=0)if(m>=-_)if(m<=_){const M=1/f;d*=M,m*=M,g=d*(d+a*m+2*c)+m*(a*d+m+2*u)+h}else m=s,d=Math.max(0,-(a*m+c)),g=-d*d+m*(m+2*u)+h;else m=-s,d=Math.max(0,-(a*m+c)),g=-d*d+m*(m+2*u)+h;else m<=-_?(d=Math.max(0,-(-a*s+c)),m=d>0?-s:Math.min(Math.max(-s,-u),s),g=-d*d+m*(m+2*u)+h):m<=_?(d=0,m=Math.min(Math.max(-s,-u),s),g=m*(m+2*u)+h):(d=Math.max(0,-(a*s+c)),m=d>0?s:Math.min(Math.max(-s,-u),s),g=-d*d+m*(m+2*u)+h);else m=a>0?-s:s,d=Math.max(0,-(a*m+c)),g=-d*d+m*(m+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ed).addScaledVector(Mc,m),g}intersectSphere(e,t){sr.subVectors(e.center,this.origin);const n=sr.dot(this.direction),i=sr.dot(sr)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),c=n-a,u=n+a;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,c,u;const h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,m=this.origin;return h>=0?(n=(e.min.x-m.x)*h,i=(e.max.x-m.x)*h):(n=(e.max.x-m.x)*h,i=(e.min.x-m.x)*h),f>=0?(s=(e.min.y-m.y)*f,a=(e.max.y-m.y)*f):(s=(e.max.y-m.y)*f,a=(e.min.y-m.y)*f),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(c=(e.min.z-m.z)*d,u=(e.max.z-m.z)*d):(c=(e.max.z-m.z)*d,u=(e.min.z-m.z)*d),n>u||c>i)||((c>n||n!==n)&&(n=c),(u<i||i!==i)&&(i=u),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,n,i,s){td.subVectors(t,e),Sc.subVectors(n,e),nd.crossVectors(td,Sc);let a=this.direction.dot(nd),c;if(a>0){if(i)return null;c=1}else if(a<0)c=-1,a=-a;else return null;Dr.subVectors(this.origin,e);const u=c*this.direction.dot(Sc.crossVectors(Dr,Sc));if(u<0)return null;const h=c*this.direction.dot(td.cross(Dr));if(h<0||u+h>a)return null;const f=-c*Dr.dot(nd);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(e,t,n,i,s,a,c,u,h,f,d,m,g,_,M,y){st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,c,u,h,f,d,m,g,_,M,y)}set(e,t,n,i,s,a,c,u,h,f,d,m,g,_,M,y){const v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=c,v[13]=u,v[2]=h,v[6]=f,v[10]=d,v[14]=m,v[3]=g,v[7]=_,v[11]=M,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ao.setFromMatrixColumn(e,0).length(),s=1/ao.setFromMatrixColumn(e,1).length(),a=1/ao.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),c=Math.sin(n),u=Math.cos(i),h=Math.sin(i),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const m=a*f,g=a*d,_=c*f,M=c*d;t[0]=u*f,t[4]=-u*d,t[8]=h,t[1]=g+_*h,t[5]=m-M*h,t[9]=-c*u,t[2]=M-m*h,t[6]=_+g*h,t[10]=a*u}else if(e.order==="YXZ"){const m=u*f,g=u*d,_=h*f,M=h*d;t[0]=m+M*c,t[4]=_*c-g,t[8]=a*h,t[1]=a*d,t[5]=a*f,t[9]=-c,t[2]=g*c-_,t[6]=M+m*c,t[10]=a*u}else if(e.order==="ZXY"){const m=u*f,g=u*d,_=h*f,M=h*d;t[0]=m-M*c,t[4]=-a*d,t[8]=_+g*c,t[1]=g+_*c,t[5]=a*f,t[9]=M-m*c,t[2]=-a*h,t[6]=c,t[10]=a*u}else if(e.order==="ZYX"){const m=a*f,g=a*d,_=c*f,M=c*d;t[0]=u*f,t[4]=_*h-g,t[8]=m*h+M,t[1]=u*d,t[5]=M*h+m,t[9]=g*h-_,t[2]=-h,t[6]=c*u,t[10]=a*u}else if(e.order==="YZX"){const m=a*u,g=a*h,_=c*u,M=c*h;t[0]=u*f,t[4]=M-m*d,t[8]=_*d+g,t[1]=d,t[5]=a*f,t[9]=-c*f,t[2]=-h*f,t[6]=g*d+_,t[10]=m-M*d}else if(e.order==="XZY"){const m=a*u,g=a*h,_=c*u,M=c*h;t[0]=u*f,t[4]=-d,t[8]=h*f,t[1]=m*d+M,t[5]=a*f,t[9]=g*d-_,t[2]=_*d-g,t[6]=c*f,t[10]=M*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o1,e,a1)}lookAt(e,t,n){const i=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ur.crossVectors(n,ri),Ur.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ur.crossVectors(n,ri)),Ur.normalize(),wc.crossVectors(ri,Ur),i[0]=Ur.x,i[4]=wc.x,i[8]=ri.x,i[1]=Ur.y,i[5]=wc.y,i[9]=ri.y,i[2]=Ur.z,i[6]=wc.z,i[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],c=n[4],u=n[8],h=n[12],f=n[1],d=n[5],m=n[9],g=n[13],_=n[2],M=n[6],y=n[10],v=n[14],E=n[3],w=n[7],T=n[11],L=n[15],R=i[0],I=i[4],N=i[8],V=i[12],b=i[1],C=i[5],W=i[9],Y=i[13],K=i[2],ae=i[6],Z=i[10],ge=i[14],k=i[3],se=i[7],ne=i[11],le=i[15];return s[0]=a*R+c*b+u*K+h*k,s[4]=a*I+c*C+u*ae+h*se,s[8]=a*N+c*W+u*Z+h*ne,s[12]=a*V+c*Y+u*ge+h*le,s[1]=f*R+d*b+m*K+g*k,s[5]=f*I+d*C+m*ae+g*se,s[9]=f*N+d*W+m*Z+g*ne,s[13]=f*V+d*Y+m*ge+g*le,s[2]=_*R+M*b+y*K+v*k,s[6]=_*I+M*C+y*ae+v*se,s[10]=_*N+M*W+y*Z+v*ne,s[14]=_*V+M*Y+y*ge+v*le,s[3]=E*R+w*b+T*K+L*k,s[7]=E*I+w*C+T*ae+L*se,s[11]=E*N+w*W+T*Z+L*ne,s[15]=E*V+w*Y+T*ge+L*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],c=e[5],u=e[9],h=e[13],f=e[2],d=e[6],m=e[10],g=e[14],_=e[3],M=e[7],y=e[11],v=e[15];return _*(+s*u*d-i*h*d-s*c*m+n*h*m+i*c*g-n*u*g)+M*(+t*u*g-t*h*m+s*a*m-i*a*g+i*h*f-s*u*f)+y*(+t*h*d-t*c*g-s*a*d+n*a*g+s*c*f-n*h*f)+v*(-i*c*f-t*u*d+t*c*m+i*a*d-n*a*m+n*u*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],c=e[5],u=e[6],h=e[7],f=e[8],d=e[9],m=e[10],g=e[11],_=e[12],M=e[13],y=e[14],v=e[15],E=d*y*h-M*m*h+M*u*g-c*y*g-d*u*v+c*m*v,w=_*m*h-f*y*h-_*u*g+a*y*g+f*u*v-a*m*v,T=f*M*h-_*d*h+_*c*g-a*M*g-f*c*v+a*d*v,L=_*d*u-f*M*u-_*c*m+a*M*m+f*c*y-a*d*y,R=t*E+n*w+i*T+s*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/R;return e[0]=E*I,e[1]=(M*m*s-d*y*s-M*i*g+n*y*g+d*i*v-n*m*v)*I,e[2]=(c*y*s-M*u*s+M*i*h-n*y*h-c*i*v+n*u*v)*I,e[3]=(d*u*s-c*m*s-d*i*h+n*m*h+c*i*g-n*u*g)*I,e[4]=w*I,e[5]=(f*y*s-_*m*s+_*i*g-t*y*g-f*i*v+t*m*v)*I,e[6]=(_*u*s-a*y*s-_*i*h+t*y*h+a*i*v-t*u*v)*I,e[7]=(a*m*s-f*u*s+f*i*h-t*m*h-a*i*g+t*u*g)*I,e[8]=T*I,e[9]=(_*d*s-f*M*s-_*n*g+t*M*g+f*n*v-t*d*v)*I,e[10]=(a*M*s-_*c*s+_*n*h-t*M*h-a*n*v+t*c*v)*I,e[11]=(f*c*s-a*d*s-f*n*h+t*d*h+a*n*g-t*c*g)*I,e[12]=L*I,e[13]=(f*M*i-_*d*i+_*n*m-t*M*m-f*n*y+t*d*y)*I,e[14]=(_*c*i-a*M*i-_*n*u+t*M*u+a*n*y-t*c*y)*I,e[15]=(a*d*i-f*c*i+f*n*u-t*d*u-a*n*m+t*c*m)*I,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,c=e.y,u=e.z,h=s*a,f=s*c;return this.set(h*a+n,h*c-i*u,h*u+i*c,0,h*c+i*u,f*c+n,f*u-i*a,0,h*u-i*c,f*u+i*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,c=t._z,u=t._w,h=s+s,f=a+a,d=c+c,m=s*h,g=s*f,_=s*d,M=a*f,y=a*d,v=c*d,E=u*h,w=u*f,T=u*d,L=n.x,R=n.y,I=n.z;return i[0]=(1-(M+v))*L,i[1]=(g+T)*L,i[2]=(_-w)*L,i[3]=0,i[4]=(g-T)*R,i[5]=(1-(m+v))*R,i[6]=(y+E)*R,i[7]=0,i[8]=(_+w)*I,i[9]=(y-E)*I,i[10]=(1-(m+M))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=ao.set(i[0],i[1],i[2]).length();const a=ao.set(i[4],i[5],i[6]).length(),c=ao.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],wi.copy(this);const h=1/s,f=1/a,d=1/c;return wi.elements[0]*=h,wi.elements[1]*=h,wi.elements[2]*=h,wi.elements[4]*=f,wi.elements[5]*=f,wi.elements[6]*=f,wi.elements[8]*=d,wi.elements[9]*=d,wi.elements[10]*=d,t.setFromRotationMatrix(wi),n.x=s,n.y=a,n.z=c,this}makePerspective(e,t,n,i,s,a,c=Wi){const u=this.elements,h=2*s/(t-e),f=2*s/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i);let g,_;if(c===Wi)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(c===Ka)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,i,s,a,c=Wi){const u=this.elements,h=1/(t-e),f=1/(n-i),d=1/(a-s),m=(t+e)*h,g=(n+i)*f;let _,M;if(c===Wi)_=(a+s)*d,M=-2*d;else if(c===Ka)_=s*d,M=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=2*h,u[4]=0,u[8]=0,u[12]=-m,u[1]=0,u[5]=2*f,u[9]=0,u[13]=-g,u[2]=0,u[6]=0,u[10]=M,u[14]=-_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ao=new U,wi=new st,o1=new U(0,0,0),a1=new U(1,1,1),Ur=new U,wc=new U,ri=new U,Gg=new st,Wg=new rn;class Jn{constructor(e=0,t=0,n=0,i=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],c=i[8],u=i[1],h=i[5],f=i[9],d=i[2],m=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wg.setFromEuler(this),this.setFromQuaternion(Wg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class Rs{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let l1=0;const Xg=new U,lo=new rn,or=new st,Ec=new U,pa=new U,c1=new U,u1=new rn,qg=new U(1,0,0),Yg=new U(0,1,0),jg=new U(0,0,1),Zg={type:"added"},h1={type:"removed"},co={type:"childadded",child:null},id={type:"childremoved",child:null};class Ct extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new U,t=new Jn,n=new rn,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new gt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.multiply(lo),this}rotateOnWorldAxis(e,t){return lo.setFromAxisAngle(e,t),this.quaternion.premultiply(lo),this}rotateX(e){return this.rotateOnAxis(qg,e)}rotateY(e){return this.rotateOnAxis(Yg,e)}rotateZ(e){return this.rotateOnAxis(jg,e)}translateOnAxis(e,t){return Xg.copy(e).applyQuaternion(this.quaternion),this.position.add(Xg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qg,e)}translateY(e){return this.translateOnAxis(Yg,e)}translateZ(e){return this.translateOnAxis(jg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ec.copy(e):Ec.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(pa,Ec,this.up):or.lookAt(Ec,pa,this.up),this.quaternion.setFromRotationMatrix(or),i&&(or.extractRotation(i.matrixWorld),lo.setFromRotationMatrix(or),this.quaternion.premultiply(lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zg),co.child=e,this.dispatchEvent(co),co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h1),id.child=e,this.dispatchEvent(id),id.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zg),co.child=e,this.dispatchEvent(co),co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,c1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,u1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const u=c.shapes;if(Array.isArray(u))for(let h=0,f=u.length;h<f;h++){const d=u[h];s(e.shapes,d)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let u=0,h=this.material.length;u<h;u++)c.push(s(e.materials,this.material[u]));i.material=c}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){const u=this.animations[c];i.animations.push(s(e.animations,u))}}if(t){const c=a(e.geometries),u=a(e.materials),h=a(e.textures),f=a(e.images),d=a(e.shapes),m=a(e.skeletons),g=a(e.animations),_=a(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(c){const u=[];for(const h in c){const f=c[h];delete f.metadata,u.push(f)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Ct.DEFAULT_UP=new U(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new U,ar=new U,rd=new U,lr=new U,uo=new U,ho=new U,Kg=new U,sd=new U,od=new U,ad=new U,ld=new Lt,cd=new Lt,ud=new Lt;class Zn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ei.subVectors(e,t),i.cross(Ei);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ei.subVectors(i,t),ar.subVectors(n,t),rd.subVectors(e,t);const a=Ei.dot(Ei),c=Ei.dot(ar),u=Ei.dot(rd),h=ar.dot(ar),f=ar.dot(rd),d=a*h-c*c;if(d===0)return s.set(0,0,0),null;const m=1/d,g=(h*u-c*f)*m,_=(a*f-c*u)*m;return s.set(1-g-_,_,g)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,n,i,s,a,c,u){return this.getBarycoord(e,t,n,i,lr)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,lr.x),u.addScaledVector(a,lr.y),u.addScaledVector(c,lr.z),u)}static getInterpolatedAttribute(e,t,n,i,s,a){return ld.setScalar(0),cd.setScalar(0),ud.setScalar(0),ld.fromBufferAttribute(e,t),cd.fromBufferAttribute(e,n),ud.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ld,s.x),a.addScaledVector(cd,s.y),a.addScaledVector(ud,s.z),a}static isFrontFacing(e,t,n,i){return Ei.subVectors(n,t),ar.subVectors(e,t),Ei.cross(ar).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Ei.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Zn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,c;uo.subVectors(i,n),ho.subVectors(s,n),sd.subVectors(e,n);const u=uo.dot(sd),h=ho.dot(sd);if(u<=0&&h<=0)return t.copy(n);od.subVectors(e,i);const f=uo.dot(od),d=ho.dot(od);if(f>=0&&d<=f)return t.copy(i);const m=u*d-f*h;if(m<=0&&u>=0&&f<=0)return a=u/(u-f),t.copy(n).addScaledVector(uo,a);ad.subVectors(e,s);const g=uo.dot(ad),_=ho.dot(ad);if(_>=0&&g<=_)return t.copy(s);const M=g*h-u*_;if(M<=0&&h>=0&&_<=0)return c=h/(h-_),t.copy(n).addScaledVector(ho,c);const y=f*_-g*d;if(y<=0&&d-f>=0&&g-_>=0)return Kg.subVectors(s,i),c=(d-f)/(d-f+(g-_)),t.copy(i).addScaledVector(Kg,c);const v=1/(y+M+m);return a=M*v,c=m*v,t.copy(n).addScaledVector(uo,a).addScaledVector(ho,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const C_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},bc={h:0,s:0,l:0};function hd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ot.workingColorSpace){if(e=Cp(e,1),t=Qt(t,0,1),n=Qt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=hd(a,s,e+1/3),this.g=hd(a,s,e),this.b=hd(a,s,e-1/3)}return Ot.toWorkingColorSpace(this,i),this}setStyle(e,t=Bn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],c=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){const n=C_[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lo(e.r),this.g=Lo(e.g),this.b=Lo(e.b),this}copyLinearToSRGB(e){return this.r=Zf(e.r),this.g=Zf(e.g),this.b=Zf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return Ot.fromWorkingColorSpace(Tn.copy(this),e),Math.round(Qt(Tn.r*255,0,255))*65536+Math.round(Qt(Tn.g*255,0,255))*256+Math.round(Qt(Tn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.fromWorkingColorSpace(Tn.copy(this),t);const n=Tn.r,i=Tn.g,s=Tn.b,a=Math.max(n,i,s),c=Math.min(n,i,s);let u,h;const f=(c+a)/2;if(c===a)u=0,h=0;else{const d=a-c;switch(h=f<=.5?d/(a+c):d/(2-a-c),a){case n:u=(i-s)/d+(i<s?6:0);break;case i:u=(s-n)/d+2;break;case s:u=(n-i)/d+4;break}u/=6}return e.h=u,e.s=h,e.l=f,e}getRGB(e,t=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Bn){Ot.fromWorkingColorSpace(Tn.copy(this),e);const t=Tn.r,n=Tn.g,i=Tn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+t,Nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nr),e.getHSL(bc);const n=Na(Nr.h,bc.h,t),i=Na(Nr.s,bc.s,t),s=Na(Nr.l,bc.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new ke;ke.NAMES=C_;let f1=0;class Ln extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=As,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=xu,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==vr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_u&&(n.blendSrc=this.blendSrc),this.blendDst!==xu&&(n.blendDst=this.blendDst),this.blendEquation!==Br&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const c in s){const u=s[c];delete u.metadata,a.push(u)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xr extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dr=d1();function d1(){const r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let u=0;u<256;++u){const h=u-127;h<-27?(n[u]=0,n[u|256]=32768,i[u]=24,i[u|256]=24):h<-14?(n[u]=1024>>-h-14,n[u|256]=1024>>-h-14|32768,i[u]=-h-1,i[u|256]=-h-1):h<=15?(n[u]=h+15<<10,n[u|256]=h+15<<10|32768,i[u]=13,i[u|256]=13):h<128?(n[u]=31744,n[u|256]=64512,i[u]=24,i[u|256]=24):(n[u]=31744,n[u|256]=64512,i[u]=13,i[u|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let u=1;u<1024;++u){let h=u<<13,f=0;for(;!(h&8388608);)h<<=1,f-=8388608;h&=-8388609,f+=947912704,s[u]=h|f}for(let u=1024;u<2048;++u)s[u]=939524096+(u-1024<<13);for(let u=1;u<31;++u)a[u]=u<<23;a[31]=1199570944,a[32]=2147483648;for(let u=33;u<63;++u)a[u]=2147483648+(u-32<<23);a[63]=3347054592;for(let u=1;u<64;++u)u!==32&&(c[u]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:c}}function Yn(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Qt(r,-65504,65504),dr.floatView[0]=r;const e=dr.uint32View[0],t=e>>23&511;return dr.baseTable[t]+((e&8388607)>>dr.shiftTable[t])}function Aa(r){const e=r>>10;return dr.uint32View[0]=dr.mantissaTable[dr.offsetTable[e]+(r&1023)]+dr.exponentTable[e],dr.floatView[0]}const p1={toHalfFloat:Yn,fromHalfFloat:Aa},an=new U,Ac=new ue;class dt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Za,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ac.fromBufferAttribute(this,t),Ac.applyMatrix3(e),this.setXY(t,Ac.x,Ac.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Za&&(e.usage=this.usage),e}}class m1 extends dt{constructor(e,t,n){super(new Int8Array(e),t,n)}}class g1 extends dt{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class v1 extends dt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}}class _1 extends dt{constructor(e,t,n){super(new Int16Array(e),t,n)}}class Pp extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class x1 extends dt{constructor(e,t,n){super(new Int32Array(e),t,n)}}class Ip extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class y1 extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Aa(this.array[e*this.itemSize]);return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=Yn(t),this}getY(e){let t=Aa(this.array[e*this.itemSize+1]);return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=Yn(t),this}getZ(e){let t=Aa(this.array[e*this.itemSize+2]);return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=Yn(t),this}getW(e){let t=Aa(this.array[e*this.itemSize+3]);return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=Yn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=Yn(t),this.array[e+1]=Yn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=Yn(t),this.array[e+1]=Yn(n),this.array[e+2]=Yn(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=Yn(t),this.array[e+1]=Yn(n),this.array[e+2]=Yn(i),this.array[e+3]=Yn(s),this}}class Ze extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let M1=0;const gi=new st,fd=new Ct,fo=new U,si=new Vn,ma=new Vn,_n=new U;class xt extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(E_(e)?Ip:Pp)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new gt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,n){return gi.makeTranslation(e,t,n),this.applyMatrix4(gi),this}scale(e,t,n){return gi.makeScale(e,t,n),this.applyMatrix4(gi),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ze(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];si.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const c=t[s];ma.setFromBufferAttribute(c),this.morphTargetsRelative?(_n.addVectors(si.min,ma.min),si.expandByPoint(_n),_n.addVectors(si.max,ma.max),si.expandByPoint(_n)):(si.expandByPoint(ma.min),si.expandByPoint(ma.max))}si.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)_n.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(_n));if(t)for(let s=0,a=t.length;s<a;s++){const c=t[s],u=this.morphTargetsRelative;for(let h=0,f=c.count;h<f;h++)_n.fromBufferAttribute(c,h),u&&(fo.fromBufferAttribute(e,h),_n.add(fo)),i=Math.max(i,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),c=[],u=[];for(let N=0;N<n.count;N++)c[N]=new U,u[N]=new U;const h=new U,f=new U,d=new U,m=new ue,g=new ue,_=new ue,M=new U,y=new U;function v(N,V,b){h.fromBufferAttribute(n,N),f.fromBufferAttribute(n,V),d.fromBufferAttribute(n,b),m.fromBufferAttribute(s,N),g.fromBufferAttribute(s,V),_.fromBufferAttribute(s,b),f.sub(h),d.sub(h),g.sub(m),_.sub(m);const C=1/(g.x*_.y-_.x*g.y);isFinite(C)&&(M.copy(f).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(C),y.copy(d).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(C),c[N].add(M),c[V].add(M),c[b].add(M),u[N].add(y),u[V].add(y),u[b].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,V=E.length;N<V;++N){const b=E[N],C=b.start,W=b.count;for(let Y=C,K=C+W;Y<K;Y+=3)v(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const w=new U,T=new U,L=new U,R=new U;function I(N){L.fromBufferAttribute(i,N),R.copy(L);const V=c[N];w.copy(V),w.sub(L.multiplyScalar(L.dot(V))).normalize(),T.crossVectors(R,V);const C=T.dot(u[N])<0?-1:1;a.setXYZW(N,w.x,w.y,w.z,C)}for(let N=0,V=E.length;N<V;++N){const b=E[N],C=b.start,W=b.count;for(let Y=C,K=C+W;Y<K;Y+=3)I(e.getX(Y+0)),I(e.getX(Y+1)),I(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);const i=new U,s=new U,a=new U,c=new U,u=new U,h=new U,f=new U,d=new U;if(e)for(let m=0,g=e.count;m<g;m+=3){const _=e.getX(m+0),M=e.getX(m+1),y=e.getX(m+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,y),f.subVectors(a,s),d.subVectors(i,s),f.cross(d),c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),c.add(f),u.add(f),h.add(f),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(M,u.x,u.y,u.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let m=0,g=t.count;m<g;m+=3)i.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),f.subVectors(a,s),d.subVectors(i,s),f.cross(d),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(c,u){const h=c.array,f=c.itemSize,d=c.normalized,m=new h.constructor(u.length*f);let g=0,_=0;for(let M=0,y=u.length;M<y;M++){c.isInterleavedBufferAttribute?g=u[M]*c.data.stride+c.offset:g=u[M]*f;for(let v=0;v<f;v++)m[_++]=h[g++]}return new dt(m,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xt,n=this.index.array,i=this.attributes;for(const c in i){const u=i[c],h=e(u,n);t.setAttribute(c,h)}const s=this.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++){const m=h[f],g=e(m,n);u.push(g)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const h=n[u];e.data.attributes[u]=h.toJSON(e.data)}const i={};let s=!1;for(const u in this.morphAttributes){const h=this.morphAttributes[u],f=[];for(let d=0,m=h.length;d<m;d++){const g=h[d];f.push(g.toJSON(e.data))}f.length>0&&(i[u]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const h in i){const f=i[h];this.setAttribute(h,f.clone(t))}const s=e.morphAttributes;for(const h in s){const f=[],d=s[h];for(let m=0,g=d.length;m<g;m++)f.push(d[m].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,f=a.length;h<f;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jg=new st,as=new Os,Tc=new In,Qg=new U,Cc=new U,Rc=new U,Pc=new U,dd=new U,Ic=new U,$g=new U,Lc=new U;class cn extends Ct{constructor(e=new xt,t=new Xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const c=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const c=this.morphTargetInfluences;if(s&&c){Ic.set(0,0,0);for(let u=0,h=s.length;u<h;u++){const f=c[u],d=s[u];f!==0&&(dd.fromBufferAttribute(d,e),a?Ic.addScaledVector(dd,f):Ic.addScaledVector(dd.sub(t),f))}t.add(Ic)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(s),as.copy(e.ray).recast(e.near),!(Tc.containsPoint(as.origin)===!1&&(as.intersectSphere(Tc,Qg)===null||as.origin.distanceToSquared(Qg)>(e.far-e.near)**2))&&(Jg.copy(s).invert(),as.copy(e.ray).applyMatrix4(Jg),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,c=s.index,u=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,m=s.groups,g=s.drawRange;if(c!==null)if(Array.isArray(a))for(let _=0,M=m.length;_<M;_++){const y=m[_],v=a[y.materialIndex],E=Math.max(y.start,g.start),w=Math.min(c.count,Math.min(y.start+y.count,g.start+g.count));for(let T=E,L=w;T<L;T+=3){const R=c.getX(T),I=c.getX(T+1),N=c.getX(T+2);i=Dc(this,v,e,n,h,f,d,R,I,N),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=y.materialIndex,t.push(i))}}else{const _=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let y=_,v=M;y<v;y+=3){const E=c.getX(y),w=c.getX(y+1),T=c.getX(y+2);i=Dc(this,a,e,n,h,f,d,E,w,T),i&&(i.faceIndex=Math.floor(y/3),t.push(i))}}else if(u!==void 0)if(Array.isArray(a))for(let _=0,M=m.length;_<M;_++){const y=m[_],v=a[y.materialIndex],E=Math.max(y.start,g.start),w=Math.min(u.count,Math.min(y.start+y.count,g.start+g.count));for(let T=E,L=w;T<L;T+=3){const R=T,I=T+1,N=T+2;i=Dc(this,v,e,n,h,f,d,R,I,N),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=y.materialIndex,t.push(i))}}else{const _=Math.max(0,g.start),M=Math.min(u.count,g.start+g.count);for(let y=_,v=M;y<v;y+=3){const E=y,w=y+1,T=y+2;i=Dc(this,a,e,n,h,f,d,E,w,T),i&&(i.faceIndex=Math.floor(y/3),t.push(i))}}}}function S1(r,e,t,n,i,s,a,c){let u;if(e.side===Hn?u=n.intersectTriangle(a,s,i,!0,c):u=n.intersectTriangle(i,s,a,e.side===vr,c),u===null)return null;Lc.copy(c),Lc.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(Lc);return h<t.near||h>t.far?null:{distance:h,point:Lc.clone(),object:r}}function Dc(r,e,t,n,i,s,a,c,u,h){r.getVertexPosition(c,Cc),r.getVertexPosition(u,Rc),r.getVertexPosition(h,Pc);const f=S1(r,e,t,n,Cc,Rc,Pc,$g);if(f){const d=new U;Zn.getBarycoord($g,Cc,Rc,Pc,d),i&&(f.uv=Zn.getInterpolatedAttribute(i,c,u,h,d,new ue)),s&&(f.uv1=Zn.getInterpolatedAttribute(s,c,u,h,d,new ue)),a&&(f.normal=Zn.getInterpolatedAttribute(a,c,u,h,d,new U),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const m={a:c,b:u,c:h,normal:new U,materialIndex:0};Zn.getNormal(Cc,Rc,Pc,m.normal),f.face=m,f.barycoord=d}return f}class qr extends xt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const c=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const u=[],h=[],f=[],d=[];let m=0,g=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,i,a,2),_("x","z","y",1,-1,e,n,-t,i,a,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(u),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2));function _(M,y,v,E,w,T,L,R,I,N,V){const b=T/I,C=L/N,W=T/2,Y=L/2,K=R/2,ae=I+1,Z=N+1;let ge=0,k=0;const se=new U;for(let ne=0;ne<Z;ne++){const le=ne*C-Y;for(let De=0;De<ae;De++){const He=De*b-W;se[M]=He*E,se[y]=le*w,se[v]=K,h.push(se.x,se.y,se.z),se[M]=0,se[y]=0,se[v]=R>0?1:-1,f.push(se.x,se.y,se.z),d.push(De/I),d.push(1-ne/N),ge+=1}}for(let ne=0;ne<N;ne++)for(let le=0;le<I;le++){const De=m+le+ae*ne,He=m+le+ae*(ne+1),ie=m+(le+1)+ae*(ne+1),_e=m+(le+1)+ae*ne;u.push(De,He,_e),u.push(He,ie,_e),k+=6}c.addGroup(g,k,V),g+=k,m+=ge}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Oo(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zn(r){const e={};for(let t=0;t<r.length;t++){const n=Oo(r[t]);for(const i in n)e[i]=n[i]}return e}function w1(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function R_(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}const P_={clone:Oo,merge:zn};var E1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pi extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E1,this.fragmentShader=b1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oo(e.uniforms),this.uniformsGroups=w1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class cl extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fr=new U,e0=new ue,t0=new ue;class nn extends cl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,e0,t0),t.subVectors(t0,e0)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,h=a.fullHeight;s+=a.offsetX*i/u,t-=a.offsetY*n/h,i*=a.width/u,n*=a.height/h}const c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const po=-90,mo=1;class I_ extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new nn(po,mo,e,t);i.layers=this.layers,this.add(i);const s=new nn(po,mo,e,t);s.layers=this.layers,this.add(s);const a=new nn(po,mo,e,t);a.layers=this.layers,this.add(a);const c=new nn(po,mo,e,t);c.layers=this.layers,this.add(c);const u=new nn(po,mo,e,t);u.layers=this.layers,this.add(u);const h=new nn(po,mo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,c,u]=t;for(const h of t)this.remove(h);if(e===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,c,u,h,f]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,c),e.setRenderTarget(n,3,i),e.render(t,u),e.setRenderTarget(n,4,i),e.render(t,h),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,i),e.render(t,f),e.setRenderTarget(d,m,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ul extends $t{constructor(e,t,n,i,s,a,c,u,h,f){e=e!==void 0?e:[],t=t!==void 0?t:_r,super(e,t,n,i,s,a,c,u,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class L_ extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ul(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qr(5,5,5),s=new Pi({name:"CubemapFromEquirect",uniforms:Oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:mr});s.uniforms.tEquirect.value=t;const a=new cn(i,s),c=t.minFilter;return t.minFilter===Gi&&(t.minFilter=ln),new I_(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}const pd=new U,A1=new U,T1=new gt;class hr{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=pd.subVectors(n,t).cross(A1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(pd),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||T1.getNormalMatrix(e),i=this.coplanarPoint(pd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ls=new In,Uc=new U;class hl{constructor(e=new hr,t=new hr,n=new hr,i=new hr,s=new hr,a=new hr){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(i),c[4].copy(s),c[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wi){const n=this.planes,i=e.elements,s=i[0],a=i[1],c=i[2],u=i[3],h=i[4],f=i[5],d=i[6],m=i[7],g=i[8],_=i[9],M=i[10],y=i[11],v=i[12],E=i[13],w=i[14],T=i[15];if(n[0].setComponents(u-s,m-h,y-g,T-v).normalize(),n[1].setComponents(u+s,m+h,y+g,T+v).normalize(),n[2].setComponents(u+a,m+f,y+_,T+E).normalize(),n[3].setComponents(u-a,m-f,y-_,T-E).normalize(),n[4].setComponents(u-c,m-d,y-M,T-w).normalize(),t===Wi)n[5].setComponents(u+c,m+d,y+M,T+w).normalize();else if(t===Ka)n[5].setComponents(c,d,M,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){return ls.center.set(0,0,0),ls.radius=.7071067811865476,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Uc.x=i.normal.x>0?e.max.x:e.min.x,Uc.y=i.normal.y>0?e.max.y:e.min.y,Uc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function D_(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function C1(r){const e=new WeakMap;function t(c,u){const h=c.array,f=c.usage,d=h.byteLength,m=r.createBuffer();r.bindBuffer(u,m),r.bufferData(u,h,f),c.onUploadCallback();let g;if(h instanceof Float32Array)g=r.FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?g=r.HALF_FLOAT:g=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=r.SHORT;else if(h instanceof Uint32Array)g=r.UNSIGNED_INT;else if(h instanceof Int32Array)g=r.INT;else if(h instanceof Int8Array)g=r.BYTE;else if(h instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,u,h){const f=u.array,d=u.updateRanges;if(r.bindBuffer(h,c),d.length===0)r.bufferSubData(h,0,f);else{d.sort((g,_)=>g.start-_.start);let m=0;for(let g=1;g<d.length;g++){const _=d[m],M=d[g];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++m,d[m]=M)}d.length=m+1;for(let g=0,_=d.length;g<_;g++){const M=d[g];r.bufferSubData(h,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}u.clearUpdateRanges()}u.onUploadCallback()}function i(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=e.get(c);u&&(r.deleteBuffer(u.buffer),e.delete(c))}function a(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,u),h.version=c.version}}return{get:i,remove:s,update:a}}class Go extends xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,c=Math.floor(n),u=Math.floor(i),h=c+1,f=u+1,d=e/c,m=t/u,g=[],_=[],M=[],y=[];for(let v=0;v<f;v++){const E=v*m-a;for(let w=0;w<h;w++){const T=w*d-s;_.push(T,-E,0),M.push(0,0,1),y.push(w/c),y.push(1-v/u)}}for(let v=0;v<u;v++)for(let E=0;E<c;E++){const w=E+h*v,T=E+h*(v+1),L=E+1+h*(v+1),R=E+1+h*v;g.push(w,T,R),g.push(T,L,R)}this.setIndex(g),this.setAttribute("position",new Ze(_,3)),this.setAttribute("normal",new Ze(M,3)),this.setAttribute("uv",new Ze(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.width,e.height,e.widthSegments,e.heightSegments)}}var R1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P1=`#ifdef USE_ALPHAHASH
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
#endif`,I1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N1=`#ifdef USE_AOMAP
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
#endif`,F1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V1=`#ifdef USE_IRIDESCENCE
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
#endif`,G1=`#ifdef USE_BUMPMAP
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Q1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,$1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,eS=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,tS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sS="gl_FragColor = linearToOutputTexel( gl_FragColor );",oS=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cS=`#ifdef USE_ENVMAP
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
#endif`,uS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gS=`#ifdef USE_GRADIENTMAP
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
}`,vS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_S=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yS=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,MS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,SS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ES=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,TS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,CS=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,RS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,PS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,US=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zS=`#if defined( USE_POINTS_UV )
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
#endif`,BS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,VS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WS=`#ifdef USE_MORPHTARGETS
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
#endif`,XS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,YS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,JS=`#ifdef USE_NORMALMAP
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
#endif`,QS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$S=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ew=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ow=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,fw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,dw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,pw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mw=`#ifdef USE_SKINNING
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
#endif`,gw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vw=`#ifdef USE_SKINNING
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
#endif`,_w=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sw=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ww=`#ifdef USE_TRANSMISSION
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
#endif`,Ew=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rw=`uniform sampler2D t2D;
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
}`,Pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uw=`#include <common>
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
}`,Nw=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fw=`#define DISTANCE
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
}`,Ow=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kw=`uniform float scale;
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
}`,Hw=`uniform vec3 diffuse;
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
}`,Vw=`#include <common>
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
}`,Gw=`uniform vec3 diffuse;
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
}`,Ww=`#define LAMBERT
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
}`,Xw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qw=`#define MATCAP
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
}`,Yw=`#define MATCAP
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
}`,jw=`#define NORMAL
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
}`,Zw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Kw=`#define PHONG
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
}`,Jw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qw=`#define STANDARD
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
}`,$w=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,eE=`#define TOON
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
}`,tE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,nE=`uniform float size;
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
}`,iE=`uniform vec3 diffuse;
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
}`,rE=`#include <common>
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
}`,sE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,oE=`uniform float rotation;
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
}`,aE=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:R1,alphahash_pars_fragment:P1,alphamap_fragment:I1,alphamap_pars_fragment:L1,alphatest_fragment:D1,alphatest_pars_fragment:U1,aomap_fragment:N1,aomap_pars_fragment:F1,batching_pars_vertex:O1,batching_vertex:z1,begin_vertex:B1,beginnormal_vertex:k1,bsdfs:H1,iridescence_fragment:V1,bumpmap_pars_fragment:G1,clipping_planes_fragment:W1,clipping_planes_pars_fragment:X1,clipping_planes_pars_vertex:q1,clipping_planes_vertex:Y1,color_fragment:j1,color_pars_fragment:Z1,color_pars_vertex:K1,color_vertex:J1,common:Q1,cube_uv_reflection_fragment:$1,defaultnormal_vertex:eS,displacementmap_pars_vertex:tS,displacementmap_vertex:nS,emissivemap_fragment:iS,emissivemap_pars_fragment:rS,colorspace_fragment:sS,colorspace_pars_fragment:oS,envmap_fragment:aS,envmap_common_pars_fragment:lS,envmap_pars_fragment:cS,envmap_pars_vertex:uS,envmap_physical_pars_fragment:MS,envmap_vertex:hS,fog_vertex:fS,fog_pars_vertex:dS,fog_fragment:pS,fog_pars_fragment:mS,gradientmap_pars_fragment:gS,lightmap_pars_fragment:vS,lights_lambert_fragment:_S,lights_lambert_pars_fragment:xS,lights_pars_begin:yS,lights_toon_fragment:SS,lights_toon_pars_fragment:wS,lights_phong_fragment:ES,lights_phong_pars_fragment:bS,lights_physical_fragment:AS,lights_physical_pars_fragment:TS,lights_fragment_begin:CS,lights_fragment_maps:RS,lights_fragment_end:PS,logdepthbuf_fragment:IS,logdepthbuf_pars_fragment:LS,logdepthbuf_pars_vertex:DS,logdepthbuf_vertex:US,map_fragment:NS,map_pars_fragment:FS,map_particle_fragment:OS,map_particle_pars_fragment:zS,metalnessmap_fragment:BS,metalnessmap_pars_fragment:kS,morphinstance_vertex:HS,morphcolor_vertex:VS,morphnormal_vertex:GS,morphtarget_pars_vertex:WS,morphtarget_vertex:XS,normal_fragment_begin:qS,normal_fragment_maps:YS,normal_pars_fragment:jS,normal_pars_vertex:ZS,normal_vertex:KS,normalmap_pars_fragment:JS,clearcoat_normal_fragment_begin:QS,clearcoat_normal_fragment_maps:$S,clearcoat_pars_fragment:ew,iridescence_pars_fragment:tw,opaque_fragment:nw,packing:iw,premultiplied_alpha_fragment:rw,project_vertex:sw,dithering_fragment:ow,dithering_pars_fragment:aw,roughnessmap_fragment:lw,roughnessmap_pars_fragment:cw,shadowmap_pars_fragment:uw,shadowmap_pars_vertex:hw,shadowmap_vertex:fw,shadowmask_pars_fragment:dw,skinbase_vertex:pw,skinning_pars_vertex:mw,skinning_vertex:gw,skinnormal_vertex:vw,specularmap_fragment:_w,specularmap_pars_fragment:xw,tonemapping_fragment:yw,tonemapping_pars_fragment:Mw,transmission_fragment:Sw,transmission_pars_fragment:ww,uv_pars_fragment:Ew,uv_pars_vertex:bw,uv_vertex:Aw,worldpos_vertex:Tw,background_vert:Cw,background_frag:Rw,backgroundCube_vert:Pw,backgroundCube_frag:Iw,cube_vert:Lw,cube_frag:Dw,depth_vert:Uw,depth_frag:Nw,distanceRGBA_vert:Fw,distanceRGBA_frag:Ow,equirect_vert:zw,equirect_frag:Bw,linedashed_vert:kw,linedashed_frag:Hw,meshbasic_vert:Vw,meshbasic_frag:Gw,meshlambert_vert:Ww,meshlambert_frag:Xw,meshmatcap_vert:qw,meshmatcap_frag:Yw,meshnormal_vert:jw,meshnormal_frag:Zw,meshphong_vert:Kw,meshphong_frag:Jw,meshphysical_vert:Qw,meshphysical_frag:$w,meshtoon_vert:eE,meshtoon_frag:tE,points_vert:nE,points_frag:iE,shadow_vert:rE,shadow_frag:sE,sprite_vert:oE,sprite_frag:aE},Ie={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Ai={basic:{uniforms:zn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:zn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:zn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:zn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:zn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:zn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:zn([Ie.points,Ie.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:zn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:zn([Ie.common,Ie.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:zn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:zn([Ie.sprite,Ie.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:zn([Ie.common,Ie.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:zn([Ie.lights,Ie.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ai.physical={uniforms:zn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const Nc={r:0,b:0,g:0},cs=new Jn,lE=new st;function cE(r,e,t,n,i,s,a){const c=new ke(0);let u=s===!0?0:1,h,f,d=null,m=0,g=null;function _(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?t:e).get(w)),w}function M(E){let w=!1;const T=_(E);T===null?v(c,u):T&&T.isColor&&(v(T,1),w=!0);const L=r.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(E,w){const T=_(w);T&&(T.isCubeTexture||T.mapping===Ho)?(f===void 0&&(f=new cn(new qr(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Oo(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(L,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),cs.copy(w.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(lE.makeRotationFromEuler(cs)),f.material.toneMapped=Ot.getTransfer(T.colorSpace)!==Gt,(d!==T||m!==T.version||g!==r.toneMapping)&&(f.material.needsUpdate=!0,d=T,m=T.version,g=r.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new cn(new Go(2,2),new Pi({name:"BackgroundMaterial",uniforms:Oo(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=Ot.getTransfer(T.colorSpace)!==Gt,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||m!==T.version||g!==r.toneMapping)&&(h.material.needsUpdate=!0,d=T,m=T.version,g=r.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function v(E,w){E.getRGB(Nc,R_(r)),n.buffers.color.setClear(Nc.r,Nc.g,Nc.b,w,a)}return{getClearColor:function(){return c},setClearColor:function(E,w=1){c.set(E),u=w,v(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(E){u=E,v(c,u)},render:M,addToRenderList:y}}function uE(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=m(null);let s=i,a=!1;function c(b,C,W,Y,K){let ae=!1;const Z=d(Y,W,C);s!==Z&&(s=Z,h(s.object)),ae=g(b,Y,W,K),ae&&_(b,Y,W,K),K!==null&&e.update(K,r.ELEMENT_ARRAY_BUFFER),(ae||a)&&(a=!1,T(b,C,W,Y),K!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function u(){return r.createVertexArray()}function h(b){return r.bindVertexArray(b)}function f(b){return r.deleteVertexArray(b)}function d(b,C,W){const Y=W.wireframe===!0;let K=n[b.id];K===void 0&&(K={},n[b.id]=K);let ae=K[C.id];ae===void 0&&(ae={},K[C.id]=ae);let Z=ae[Y];return Z===void 0&&(Z=m(u()),ae[Y]=Z),Z}function m(b){const C=[],W=[],Y=[];for(let K=0;K<t;K++)C[K]=0,W[K]=0,Y[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:W,attributeDivisors:Y,object:b,attributes:{},index:null}}function g(b,C,W,Y){const K=s.attributes,ae=C.attributes;let Z=0;const ge=W.getAttributes();for(const k in ge)if(ge[k].location>=0){const ne=K[k];let le=ae[k];if(le===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),ne===void 0||ne.attribute!==le||le&&ne.data!==le.data)return!0;Z++}return s.attributesNum!==Z||s.index!==Y}function _(b,C,W,Y){const K={},ae=C.attributes;let Z=0;const ge=W.getAttributes();for(const k in ge)if(ge[k].location>=0){let ne=ae[k];ne===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor));const le={};le.attribute=ne,ne&&ne.data&&(le.data=ne.data),K[k]=le,Z++}s.attributes=K,s.attributesNum=Z,s.index=Y}function M(){const b=s.newAttributes;for(let C=0,W=b.length;C<W;C++)b[C]=0}function y(b){v(b,0)}function v(b,C){const W=s.newAttributes,Y=s.enabledAttributes,K=s.attributeDivisors;W[b]=1,Y[b]===0&&(r.enableVertexAttribArray(b),Y[b]=1),K[b]!==C&&(r.vertexAttribDivisor(b,C),K[b]=C)}function E(){const b=s.newAttributes,C=s.enabledAttributes;for(let W=0,Y=C.length;W<Y;W++)C[W]!==b[W]&&(r.disableVertexAttribArray(W),C[W]=0)}function w(b,C,W,Y,K,ae,Z){Z===!0?r.vertexAttribIPointer(b,C,W,K,ae):r.vertexAttribPointer(b,C,W,Y,K,ae)}function T(b,C,W,Y){M();const K=Y.attributes,ae=W.getAttributes(),Z=C.defaultAttributeValues;for(const ge in ae){const k=ae[ge];if(k.location>=0){let se=K[ge];if(se===void 0&&(ge==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),ge==="instanceColor"&&b.instanceColor&&(se=b.instanceColor)),se!==void 0){const ne=se.normalized,le=se.itemSize,De=e.get(se);if(De===void 0)continue;const He=De.buffer,ie=De.type,_e=De.bytesPerElement,Pe=ie===r.INT||ie===r.UNSIGNED_INT||se.gpuType===uh;if(se.isInterleavedBufferAttribute){const Ee=se.data,ot=Ee.stride,tt=se.offset;if(Ee.isInstancedInterleavedBuffer){for(let lt=0;lt<k.locationSize;lt++)v(k.location+lt,Ee.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let lt=0;lt<k.locationSize;lt++)y(k.location+lt);r.bindBuffer(r.ARRAY_BUFFER,He);for(let lt=0;lt<k.locationSize;lt++)w(k.location+lt,le/k.locationSize,ie,ne,ot*_e,(tt+le/k.locationSize*lt)*_e,Pe)}else{if(se.isInstancedBufferAttribute){for(let Ee=0;Ee<k.locationSize;Ee++)v(k.location+Ee,se.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ee=0;Ee<k.locationSize;Ee++)y(k.location+Ee);r.bindBuffer(r.ARRAY_BUFFER,He);for(let Ee=0;Ee<k.locationSize;Ee++)w(k.location+Ee,le/k.locationSize,ie,ne,le*_e,le/k.locationSize*Ee*_e,Pe)}}else if(Z!==void 0){const ne=Z[ge];if(ne!==void 0)switch(ne.length){case 2:r.vertexAttrib2fv(k.location,ne);break;case 3:r.vertexAttrib3fv(k.location,ne);break;case 4:r.vertexAttrib4fv(k.location,ne);break;default:r.vertexAttrib1fv(k.location,ne)}}}}E()}function L(){N();for(const b in n){const C=n[b];for(const W in C){const Y=C[W];for(const K in Y)f(Y[K].object),delete Y[K];delete C[W]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const W in C){const Y=C[W];for(const K in Y)f(Y[K].object),delete Y[K];delete C[W]}delete n[b.id]}function I(b){for(const C in n){const W=n[C];if(W[b.id]===void 0)continue;const Y=W[b.id];for(const K in Y)f(Y[K].object),delete Y[K];delete W[b.id]}}function N(){V(),a=!0,s!==i&&(s=i,h(s.object))}function V(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:c,reset:N,resetDefaultState:V,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:y,disableUnusedAttributes:E}}function hE(r,e,t){let n;function i(h){n=h}function s(h,f){r.drawArrays(n,h,f),t.update(f,n,1)}function a(h,f,d){d!==0&&(r.drawArraysInstanced(n,h,f,d),t.update(f,n,d))}function c(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=f[_];t.update(g,n,1)}function u(h,f,d,m){if(d===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<h.length;_++)a(h[_],f[_],m[_]);else{g.multiDrawArraysInstancedWEBGL(n,h,0,f,0,m,0,d);let _=0;for(let M=0;M<d;M++)_+=f[M];for(let M=0;M<m.length;M++)t.update(_,n,m[M])}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function fE(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(I){return!(I!==Pn&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(I){const N=I===Vo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Ci&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Kn&&!N)}function u(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const f=u(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);const d=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(m===!0){const I=e.get("EXT_clip_control");I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT)}const g=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),E=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),T=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,R=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:T,vertexTextures:L,maxSamples:R}}function dE(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new hr,c=new gt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){const g=d.length!==0||m||n!==0||i;return i=m,n=d.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,m){t=f(d,m,0)},this.setState=function(d,m,g){const _=d.clippingPlanes,M=d.clipIntersection,y=d.clipShadows,v=r.get(d);if(!i||_===null||_.length===0||s&&!y)s?f(null):h();else{const E=s?0:n,w=E*4;let T=v.clippingState||null;u.value=T,T=f(_,m,w,g);for(let L=0;L!==w;++L)T[L]=t[L];v.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,m,g,_){const M=d!==null?d.length:0;let y=null;if(M!==0){if(y=u.value,_!==!0||y===null){const v=g+M*4,E=m.matrixWorldInverse;c.getNormalMatrix(E),(y===null||y.length<v)&&(y=new Float32Array(v));for(let w=0,T=g;w!==M;++w,T+=4)a.copy(d[w]).applyMatrix4(E,c),a.normal.toArray(y,T),y[T+3]=a.constant}u.value=y,u.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,y}}function pE(r){let e=new WeakMap;function t(a,c){return c===ka?a.mapping=_r:c===Ha&&(a.mapping=Hr),a}function n(a){if(a&&a.isTexture){const c=a.mapping;if(c===ka||c===Ha)if(e.has(a)){const u=e.get(a).texture;return t(u,a.mapping)}else{const u=a.image;if(u&&u.height>0){const h=new L_(u.height);return h.fromEquirectangularTexture(r,a),e.set(a,h),a.addEventListener("dispose",i),t(h.texture,a.mapping)}else return null}}return a}function i(a){const c=a.target;c.removeEventListener("dispose",i);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class kr extends cl{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,c=i+t,u=i-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,c-=f*this.view.offsetY,u=c-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,c,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Co=4,n0=[.125,.215,.35,.446,.526,.582],Ms=20,md=new kr,i0=new ke;let gd=null,vd=0,_d=0,xd=!1;const ys=(1+Math.sqrt(5))/2,go=1/ys,r0=[new U(-ys,go,0),new U(ys,go,0),new U(-go,0,ys),new U(go,0,ys),new U(0,ys,-go),new U(0,ys,go),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Qd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){gd=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gd,vd,_d),this._renderer.xr.enabled=xd,e.scissorTest=!1,Fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===Hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gd=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Vo,format:Pn,colorSpace:Yi,depthBuffer:!1},i=s0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=s0(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mE(s)),this._blurMaterial=gE(s,e,t)}return i}_compileMaterial(e){const t=new cn(this._lodPlanes[0],e);this._renderer.compile(t,md)}_sceneToCubeUV(e,t,n,i){const c=new nn(90,1,t,n),u=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(i0),f.toneMapping=Xi,f.autoClear=!1;const g=new Xr({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),_=new cn(new qr,g);let M=!1;const y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,M=!0):(g.color.copy(i0),M=!0);for(let v=0;v<6;v++){const E=v%3;E===0?(c.up.set(0,u[v],0),c.lookAt(h[v],0,0)):E===1?(c.up.set(0,0,u[v]),c.lookAt(0,h[v],0)):(c.up.set(0,u[v],0),c.lookAt(0,0,h[v]));const w=this._cubeSize;Fc(i,E*w,v>2?w:0,w,w),f.setRenderTarget(i),M&&f.render(_,c),f.render(e,c)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===_r||e.mapping===Hr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o0());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new cn(this._lodPlanes[0],s),c=s.uniforms;c.envMap.value=e;const u=this._cubeSize;Fc(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,md)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),c=r0[(i-s-1)%r0.length];this._blur(e,s-1,s,a,c)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,c){const u=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new cn(this._lodPlanes[i],h),m=h.uniforms,g=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Ms-1),M=s/_,y=isFinite(s)?1+Math.floor(f*M):Ms;y>Ms&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ms}`);const v=[];let E=0;for(let I=0;I<Ms;++I){const N=I/M,V=Math.exp(-N*N/2);v.push(V),I===0?E+=V:I<y&&(E+=2*V)}for(let I=0;I<v.length;I++)v[I]=v[I]/E;m.envMap.value=e.texture,m.samples.value=y,m.weights.value=v,m.latitudinal.value=a==="latitudinal",c&&(m.poleAxis.value=c);const{_lodMax:w}=this;m.dTheta.value=_,m.mipInt.value=w-n;const T=this._sizeLods[i],L=3*T*(i>w-Co?i-w+Co:0),R=4*(this._cubeSize-T);Fc(t,L,R,3*T,2*T),u.setRenderTarget(t),u.render(d,md)}}function mE(r){const e=[],t=[],n=[];let i=r;const s=r-Co+1+n0.length;for(let a=0;a<s;a++){const c=Math.pow(2,i);t.push(c);let u=1/c;a>r-Co?u=n0[a-r+Co-1]:a===0&&(u=0),n.push(u);const h=1/(c-2),f=-h,d=1+h,m=[f,f,d,f,d,d,f,f,d,d,f,d],g=6,_=6,M=3,y=2,v=1,E=new Float32Array(M*_*g),w=new Float32Array(y*_*g),T=new Float32Array(v*_*g);for(let R=0;R<g;R++){const I=R%3*2/3-1,N=R>2?0:-1,V=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];E.set(V,M*_*R),w.set(m,y*_*R);const b=[R,R,R,R,R,R];T.set(b,v*_*R)}const L=new xt;L.setAttribute("position",new dt(E,M)),L.setAttribute("uv",new dt(w,y)),L.setAttribute("faceIndex",new dt(T,v)),e.push(L),i>Co&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function s0(r,e,t){const n=new Ri(r,e,t);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function gE(r,e,t){const n=new Float32Array(Ms),i=new U(0,1,0);return new Pi({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function o0(){return new Pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function a0(){return new Pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Lp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function vE(r){let e=new WeakMap,t=null;function n(c){if(c&&c.isTexture){const u=c.mapping,h=u===ka||u===Ha,f=u===_r||u===Hr;if(h||f){let d=e.get(c);const m=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return t===null&&(t=new Qd(r)),d=h?t.fromEquirectangular(c,d):t.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,e.set(c,d),d.texture;if(d!==void 0)return d.texture;{const g=c.image;return h&&g&&g.height>0||f&&g&&i(g)?(t===null&&(t=new Qd(r)),d=h?t.fromEquirectangular(c):t.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,e.set(c,d),c.addEventListener("dispose",s),d.texture):null}}}return c}function i(c){let u=0;const h=6;for(let f=0;f<h;f++)c[f]!==void 0&&u++;return u===h}function s(c){const u=c.target;u.removeEventListener("dispose",s);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _E(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&du("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function xE(r,e,t,n){const i={},s=new WeakMap;function a(d){const m=d.target;m.index!==null&&e.remove(m.index);for(const _ in m.attributes)e.remove(m.attributes[_]);for(const _ in m.morphAttributes){const M=m.morphAttributes[_];for(let y=0,v=M.length;y<v;y++)e.remove(M[y])}m.removeEventListener("dispose",a),delete i[m.id];const g=s.get(m);g&&(e.remove(g),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(d,m){return i[m.id]===!0||(m.addEventListener("dispose",a),i[m.id]=!0,t.memory.geometries++),m}function u(d){const m=d.attributes;for(const _ in m)e.update(m[_],r.ARRAY_BUFFER);const g=d.morphAttributes;for(const _ in g){const M=g[_];for(let y=0,v=M.length;y<v;y++)e.update(M[y],r.ARRAY_BUFFER)}}function h(d){const m=[],g=d.index,_=d.attributes.position;let M=0;if(g!==null){const E=g.array;M=g.version;for(let w=0,T=E.length;w<T;w+=3){const L=E[w+0],R=E[w+1],I=E[w+2];m.push(L,R,R,I,I,L)}}else if(_!==void 0){const E=_.array;M=_.version;for(let w=0,T=E.length/3-1;w<T;w+=3){const L=w+0,R=w+1,I=w+2;m.push(L,R,R,I,I,L)}}else return;const y=new(E_(m)?Ip:Pp)(m,1);y.version=M;const v=s.get(d);v&&e.remove(v),s.set(d,y)}function f(d){const m=s.get(d);if(m){const g=d.index;g!==null&&m.version<g.version&&h(d)}else h(d);return s.get(d)}return{get:c,update:u,getWireframeAttribute:f}}function yE(r,e,t){let n;function i(m){n=m}let s,a;function c(m){s=m.type,a=m.bytesPerElement}function u(m,g){r.drawElements(n,g,s,m*a),t.update(g,n,1)}function h(m,g,_){_!==0&&(r.drawElementsInstanced(n,g,s,m*a,_),t.update(g,n,_))}function f(m,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,m,0,_);let y=0;for(let v=0;v<_;v++)y+=g[v];t.update(y,n,1)}function d(m,g,_,M){if(_===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<m.length;v++)h(m[v]/a,g[v],M[v]);else{y.multiDrawElementsInstancedWEBGL(n,g,0,s,m,0,M,0,_);let v=0;for(let E=0;E<_;E++)v+=g[E];for(let E=0;E<M.length;E++)t.update(v,n,M[E])}}this.setMode=i,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function ME(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,c){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=c*(s/3);break;case r.LINES:t.lines+=c*(s/2);break;case r.LINE_STRIP:t.lines+=c*(s-1);break;case r.LINE_LOOP:t.lines+=c*s;break;case r.POINTS:t.points+=c*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function SE(r,e,t){const n=new WeakMap,i=new Lt;function s(a,c,u){const h=a.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=f!==void 0?f.length:0;let m=n.get(c);if(m===void 0||m.count!==d){let V=function(){I.dispose(),n.delete(c),c.removeEventListener("dispose",V)};m!==void 0&&m.texture.dispose();const g=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],v=c.morphAttributes.normal||[],E=c.morphAttributes.color||[];let w=0;g===!0&&(w=1),_===!0&&(w=2),M===!0&&(w=3);let T=c.attributes.position.count*w,L=1;T>e.maxTextureSize&&(L=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const R=new Float32Array(T*L*4*d),I=new _h(R,T,L,d);I.type=Kn,I.needsUpdate=!0;const N=w*4;for(let b=0;b<d;b++){const C=y[b],W=v[b],Y=E[b],K=T*L*4*b;for(let ae=0;ae<C.count;ae++){const Z=ae*N;g===!0&&(i.fromBufferAttribute(C,ae),R[K+Z+0]=i.x,R[K+Z+1]=i.y,R[K+Z+2]=i.z,R[K+Z+3]=0),_===!0&&(i.fromBufferAttribute(W,ae),R[K+Z+4]=i.x,R[K+Z+5]=i.y,R[K+Z+6]=i.z,R[K+Z+7]=0),M===!0&&(i.fromBufferAttribute(Y,ae),R[K+Z+8]=i.x,R[K+Z+9]=i.y,R[K+Z+10]=i.z,R[K+Z+11]=Y.itemSize===4?i.w:1)}}m={count:d,texture:I,size:new ue(T,L)},n.set(c,m),c.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let g=0;for(let M=0;M<h.length;M++)g+=h[M];const _=c.morphTargetsRelative?1:1-g;u.getUniforms().setValue(r,"morphTargetBaseInfluence",_),u.getUniforms().setValue(r,"morphTargetInfluences",h)}u.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}return{update:s}}function wE(r,e,t,n){let i=new WeakMap;function s(u){const h=n.render.frame,f=u.geometry,d=e.get(u,f);if(i.get(d)!==h&&(e.update(d),i.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),i.get(u)!==h&&(t.update(u.instanceMatrix,r.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,r.ARRAY_BUFFER),i.set(u,h))),u.isSkinnedMesh){const m=u.skeleton;i.get(m)!==h&&(m.update(),i.set(m,h))}return d}function a(){i=new WeakMap}function c(u){const h=u.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}class Dp extends $t{constructor(e,t,n,i,s,a,c,u,h,f=Ts){if(f!==Ts&&f!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Ts&&(n=xr),n===void 0&&f===Us&&(n=Ds),super(null,i,s,a,c,u,f,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:yn,this.minFilter=u!==void 0?u:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const U_=new $t,l0=new Dp(1,1),N_=new _h,F_=new Rp,O_=new ul,c0=[],u0=[],h0=new Float32Array(16),f0=new Float32Array(9),d0=new Float32Array(4);function Wo(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=c0[i];if(s===void 0&&(s=new Float32Array(i),c0[i]=s),e!==0){n.toArray(s,0);for(let a=1,c=0;a!==e;++a)c+=t,r[a].toArray(s,c)}return s}function fn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function dn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function xh(r,e){let t=u0[e];t===void 0&&(t=new Int32Array(e),u0[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function EE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function bE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2fv(this.addr,e),dn(t,e)}}function AE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;r.uniform3fv(this.addr,e),dn(t,e)}}function TE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4fv(this.addr,e),dn(t,e)}}function CE(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;d0.set(n),r.uniformMatrix2fv(this.addr,!1,d0),dn(t,n)}}function RE(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;f0.set(n),r.uniformMatrix3fv(this.addr,!1,f0),dn(t,n)}}function PE(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;h0.set(n),r.uniformMatrix4fv(this.addr,!1,h0),dn(t,n)}}function IE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function LE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2iv(this.addr,e),dn(t,e)}}function DE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;r.uniform3iv(this.addr,e),dn(t,e)}}function UE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4iv(this.addr,e),dn(t,e)}}function NE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function FE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2uiv(this.addr,e),dn(t,e)}}function OE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;r.uniform3uiv(this.addr,e),dn(t,e)}}function zE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4uiv(this.addr,e),dn(t,e)}}function BE(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(l0.compareFunction=Tp,s=l0):s=U_,t.setTexture2D(e||s,i)}function kE(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||F_,i)}function HE(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||O_,i)}function VE(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||N_,i)}function GE(r){switch(r){case 5126:return EE;case 35664:return bE;case 35665:return AE;case 35666:return TE;case 35674:return CE;case 35675:return RE;case 35676:return PE;case 5124:case 35670:return IE;case 35667:case 35671:return LE;case 35668:case 35672:return DE;case 35669:case 35673:return UE;case 5125:return NE;case 36294:return FE;case 36295:return OE;case 36296:return zE;case 35678:case 36198:case 36298:case 36306:case 35682:return BE;case 35679:case 36299:case 36307:return kE;case 35680:case 36300:case 36308:case 36293:return HE;case 36289:case 36303:case 36311:case 36292:return VE}}function WE(r,e){r.uniform1fv(this.addr,e)}function XE(r,e){const t=Wo(e,this.size,2);r.uniform2fv(this.addr,t)}function qE(r,e){const t=Wo(e,this.size,3);r.uniform3fv(this.addr,t)}function YE(r,e){const t=Wo(e,this.size,4);r.uniform4fv(this.addr,t)}function jE(r,e){const t=Wo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ZE(r,e){const t=Wo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function KE(r,e){const t=Wo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function JE(r,e){r.uniform1iv(this.addr,e)}function QE(r,e){r.uniform2iv(this.addr,e)}function $E(r,e){r.uniform3iv(this.addr,e)}function eb(r,e){r.uniform4iv(this.addr,e)}function tb(r,e){r.uniform1uiv(this.addr,e)}function nb(r,e){r.uniform2uiv(this.addr,e)}function ib(r,e){r.uniform3uiv(this.addr,e)}function rb(r,e){r.uniform4uiv(this.addr,e)}function sb(r,e,t){const n=this.cache,i=e.length,s=xh(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||U_,s[a])}function ob(r,e,t){const n=this.cache,i=e.length,s=xh(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||F_,s[a])}function ab(r,e,t){const n=this.cache,i=e.length,s=xh(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||O_,s[a])}function lb(r,e,t){const n=this.cache,i=e.length,s=xh(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||N_,s[a])}function cb(r){switch(r){case 5126:return WE;case 35664:return XE;case 35665:return qE;case 35666:return YE;case 35674:return jE;case 35675:return ZE;case 35676:return KE;case 5124:case 35670:return JE;case 35667:case 35671:return QE;case 35668:case 35672:return $E;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return nb;case 36295:return ib;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return lb}}class ub{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=GE(t.type)}}class hb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cb(t.type)}}class fb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const c=i[s];c.setValue(e,t[c.id],n)}}}const yd=/(\w+)(\])?(\[|\.)?/g;function p0(r,e){r.seq.push(e),r.map[e.id]=e}function db(r,e,t){const n=r.name,i=n.length;for(yd.lastIndex=0;;){const s=yd.exec(n),a=yd.lastIndex;let c=s[1];const u=s[2]==="]",h=s[3];if(u&&(c=c|0),h===void 0||h==="["&&a+2===i){p0(t,h===void 0?new ub(c,r,e):new hb(c,r,e));break}else{let d=t.map[c];d===void 0&&(d=new fb(c),p0(t,d)),t=d}}}class pu{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);db(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const c=t[s],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function m0(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const pb=37297;let mb=0;function gb(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}function vb(r){const e=Ot.getPrimaries(Ot.workingColorSpace),t=Ot.getPrimaries(r);let n;switch(e===t?n="":e===ja&&t===Ya?n="LinearDisplayP3ToLinearSRGB":e===Ya&&t===ja&&(n="LinearSRGBToLinearDisplayP3"),r){case Yi:case ll:return[n,"LinearTransferOETF"];case Bn:case vh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function g0(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+gb(r.getShaderSource(e),a)}else return i}function _b(r,e){const t=vb(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function xb(r,e){let t;switch(e){case s_:t="Linear";break;case pp:t="Reinhard";break;case o_:t="Cineon";break;case mp:t="ACESFilmic";break;case l_:t="AgX";break;case c_:t="Neutral";break;case a_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oc=new U;function yb(){Ot.getLuminanceCoefficients(Oc);const r=Oc.x.toFixed(4),e=Oc.y.toFixed(4),t=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mb(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function Sb(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wb(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let c=1;s.type===r.FLOAT_MAT2&&(c=2),s.type===r.FLOAT_MAT3&&(c=3),s.type===r.FLOAT_MAT4&&(c=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:c}}return t}function Ta(r){return r!==""}function v0(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function $d(r){return r.replace(Eb,Ab)}const bb=new Map;function Ab(r,e){let t=_t[e];if(t===void 0){const n=bb.get(e);if(n!==void 0)t=_t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $d(t)}const Tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x0(r){return r.replace(Tb,Cb)}function Cb(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function y0(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Rb(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ca?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Pb(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case _r:case Hr:e="ENVMAP_TYPE_CUBE";break;case Ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ib(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Hr:e="ENVMAP_MODE_REFRACTION";break}return e}function Lb(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ol:e="ENVMAP_BLENDING_MULTIPLY";break;case i_:e="ENVMAP_BLENDING_MIX";break;case r_:e="ENVMAP_BLENDING_ADD";break}return e}function Db(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Ub(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,c=t.fragmentShader;const u=Rb(t),h=Pb(t),f=Ib(t),d=Lb(t),m=Db(t),g=Mb(t),_=Sb(s),M=i.createProgram();let y,v,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ta).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ta).join(`
`),v.length>0&&(v+=`
`)):(y=[y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),v=[y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?_t.tonemapping_pars_fragment:"",t.toneMapping!==Xi?xb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,_b("linearToOutputTexel",t.outputColorSpace),yb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),a=$d(a),a=v0(a,t),a=_0(a,t),c=$d(c),c=v0(c,t),c=_0(c,t),a=x0(a),c=x0(c),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,y=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",t.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const w=E+y+a,T=E+v+c,L=m0(i,i.VERTEX_SHADER,w),R=m0(i,i.FRAGMENT_SHADER,T);i.attachShader(M,L),i.attachShader(M,R),t.index0AttributeName!==void 0?i.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function I(C){if(r.debug.checkShaderErrors){const W=i.getProgramInfoLog(M).trim(),Y=i.getShaderInfoLog(L).trim(),K=i.getShaderInfoLog(R).trim();let ae=!0,Z=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(ae=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,M,L,R);else{const ge=g0(i,L,"vertex"),k=g0(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+ge+`
`+k)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(Y===""||K==="")&&(Z=!1);Z&&(C.diagnostics={runnable:ae,programLog:W,vertexShader:{log:Y,prefix:y},fragmentShader:{log:K,prefix:v}})}i.deleteShader(L),i.deleteShader(R),N=new pu(i,M),V=wb(i,M)}let N;this.getUniforms=function(){return N===void 0&&I(this),N};let V;this.getAttributes=function(){return V===void 0&&I(this),V};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(M,pb)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mb++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=R,this}let Nb=0;class Fb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ob(e),t.set(e,n)),n}}class Ob{constructor(e){this.id=Nb++,this.code=e,this.usedTimes=0}}function zb(r,e,t,n,i,s,a){const c=new Rs,u=new Fb,h=new Set,f=[],d=i.logarithmicDepthBuffer,m=i.reverseDepthBuffer,g=i.vertexTextures;let _=i.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return h.add(b),b===0?"uv":`uv${b}`}function v(b,C,W,Y,K){const ae=Y.fog,Z=K.geometry,ge=b.isMeshStandardMaterial?Y.environment:null,k=(b.isMeshStandardMaterial?t:e).get(b.envMap||ge),se=k&&k.mapping===Ho?k.image.height:null,ne=M[b.type];b.precision!==null&&(_=i.getMaxPrecision(b.precision),_!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",_,"instead."));const le=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,De=le!==void 0?le.length:0;let He=0;Z.morphAttributes.position!==void 0&&(He=1),Z.morphAttributes.normal!==void 0&&(He=2),Z.morphAttributes.color!==void 0&&(He=3);let ie,_e,Pe,Ee;if(ne){const Yt=Ai[ne];ie=Yt.vertexShader,_e=Yt.fragmentShader}else ie=b.vertexShader,_e=b.fragmentShader,u.update(b),Pe=u.getVertexShaderID(b),Ee=u.getFragmentShaderID(b);const ot=r.getRenderTarget(),tt=K.isInstancedMesh===!0,lt=K.isBatchedMesh===!0,nt=!!b.map,me=!!b.matcap,O=!!k,Ae=!!b.aoMap,be=!!b.lightMap,ye=!!b.bumpMap,Te=!!b.normalMap,Ke=!!b.displacementMap,Ue=!!b.emissiveMap,F=!!b.metalnessMap,P=!!b.roughnessMap,J=b.anisotropy>0,ce=b.clearcoat>0,fe=b.dispersion>0,he=b.iridescence>0,je=b.sheen>0,Ce=b.transmission>0,Ne=J&&!!b.anisotropyMap,At=ce&&!!b.clearcoatMap,Me=ce&&!!b.clearcoatNormalMap,Oe=ce&&!!b.clearcoatRoughnessMap,ut=he&&!!b.iridescenceMap,ht=he&&!!b.iridescenceThicknessMap,Ge=je&&!!b.sheenColorMap,yt=je&&!!b.sheenRoughnessMap,H=!!b.specularMap,ve=!!b.specularColorMap,B=!!b.specularIntensityMap,xe=Ce&&!!b.transmissionMap,$=Ce&&!!b.thicknessMap,de=!!b.gradientMap,Re=!!b.alphaMap,Be=b.alphaTest>0,wt=!!b.alphaHash,Rt=!!b.extensions;let Vt=Xi;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Vt=r.toneMapping);const Mt={shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:ie,fragmentShader:_e,defines:b.defines,customVertexShaderID:Pe,customFragmentShaderID:Ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:_,batching:lt,batchingColor:lt&&K._colorsTexture!==null,instancing:tt,instancingColor:tt&&K.instanceColor!==null,instancingMorph:tt&&K.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:ot===null?r.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Yi,alphaToCoverage:!!b.alphaToCoverage,map:nt,matcap:me,envMap:O,envMapMode:O&&k.mapping,envMapCubeUVHeight:se,aoMap:Ae,lightMap:be,bumpMap:ye,normalMap:Te,displacementMap:g&&Ke,emissiveMap:Ue,normalMapObjectSpace:Te&&b.normalMapType===g_,normalMapTangentSpace:Te&&b.normalMapType===Wr,metalnessMap:F,roughnessMap:P,anisotropy:J,anisotropyMap:Ne,clearcoat:ce,clearcoatMap:At,clearcoatNormalMap:Me,clearcoatRoughnessMap:Oe,dispersion:fe,iridescence:he,iridescenceMap:ut,iridescenceThicknessMap:ht,sheen:je,sheenColorMap:Ge,sheenRoughnessMap:yt,specularMap:H,specularColorMap:ve,specularIntensityMap:B,transmission:Ce,transmissionMap:xe,thicknessMap:$,gradientMap:de,opaque:b.transparent===!1&&b.blending===As&&b.alphaToCoverage===!1,alphaMap:Re,alphaTest:Be,alphaHash:wt,combine:b.combine,mapUv:nt&&y(b.map.channel),aoMapUv:Ae&&y(b.aoMap.channel),lightMapUv:be&&y(b.lightMap.channel),bumpMapUv:ye&&y(b.bumpMap.channel),normalMapUv:Te&&y(b.normalMap.channel),displacementMapUv:Ke&&y(b.displacementMap.channel),emissiveMapUv:Ue&&y(b.emissiveMap.channel),metalnessMapUv:F&&y(b.metalnessMap.channel),roughnessMapUv:P&&y(b.roughnessMap.channel),anisotropyMapUv:Ne&&y(b.anisotropyMap.channel),clearcoatMapUv:At&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Me&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:yt&&y(b.sheenRoughnessMap.channel),specularMapUv:H&&y(b.specularMap.channel),specularColorMapUv:ve&&y(b.specularColorMap.channel),specularIntensityMapUv:B&&y(b.specularIntensityMap.channel),transmissionMapUv:xe&&y(b.transmissionMap.channel),thicknessMapUv:$&&y(b.thicknessMap.channel),alphaMapUv:Re&&y(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Te||J),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!Z.attributes.uv&&(nt||Re),fog:!!ae,useFog:b.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:m,skinning:K.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:He,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&W.length>0,shadowMapType:r.shadowMap.type,toneMapping:Vt,decodeVideoTexture:nt&&b.map.isVideoTexture===!0&&Ot.getTransfer(b.map.colorSpace)===Gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===jn,flipSided:b.side===Hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Rt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&b.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Mt.vertexUv1s=h.has(1),Mt.vertexUv2s=h.has(2),Mt.vertexUv3s=h.has(3),h.clear(),Mt}function E(b){const C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(const W in b.defines)C.push(W),C.push(b.defines[W]);return b.isRawShaderMaterial===!1&&(w(C,b),T(C,b),C.push(r.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function w(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapCubeUVHeight),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.morphAttributeCount),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function T(b,C){c.disableAll(),C.supportsVertexTextures&&c.enable(0),C.instancing&&c.enable(1),C.instancingColor&&c.enable(2),C.instancingMorph&&c.enable(3),C.matcap&&c.enable(4),C.envMap&&c.enable(5),C.normalMapObjectSpace&&c.enable(6),C.normalMapTangentSpace&&c.enable(7),C.clearcoat&&c.enable(8),C.iridescence&&c.enable(9),C.alphaTest&&c.enable(10),C.vertexColors&&c.enable(11),C.vertexAlphas&&c.enable(12),C.vertexUv1s&&c.enable(13),C.vertexUv2s&&c.enable(14),C.vertexUv3s&&c.enable(15),C.vertexTangents&&c.enable(16),C.anisotropy&&c.enable(17),C.alphaHash&&c.enable(18),C.batching&&c.enable(19),C.dispersion&&c.enable(20),C.batchingColor&&c.enable(21),b.push(c.mask),c.disableAll(),C.fog&&c.enable(0),C.useFog&&c.enable(1),C.flatShading&&c.enable(2),C.logarithmicDepthBuffer&&c.enable(3),C.reverseDepthBuffer&&c.enable(4),C.skinning&&c.enable(5),C.morphTargets&&c.enable(6),C.morphNormals&&c.enable(7),C.morphColors&&c.enable(8),C.premultipliedAlpha&&c.enable(9),C.shadowMapEnabled&&c.enable(10),C.doubleSided&&c.enable(11),C.flipSided&&c.enable(12),C.useDepthPacking&&c.enable(13),C.dithering&&c.enable(14),C.transmission&&c.enable(15),C.sheen&&c.enable(16),C.opaque&&c.enable(17),C.pointsUvs&&c.enable(18),C.decodeVideoTexture&&c.enable(19),C.alphaToCoverage&&c.enable(20),b.push(c.mask)}function L(b){const C=M[b.type];let W;if(C){const Y=Ai[C];W=P_.clone(Y.uniforms)}else W=b.uniforms;return W}function R(b,C){let W;for(let Y=0,K=f.length;Y<K;Y++){const ae=f[Y];if(ae.cacheKey===C){W=ae,++W.usedTimes;break}}return W===void 0&&(W=new Ub(r,C,b,s),f.push(W)),W}function I(b){if(--b.usedTimes===0){const C=f.indexOf(b);f[C]=f[f.length-1],f.pop(),b.destroy()}}function N(b){u.remove(b)}function V(){u.dispose()}return{getParameters:v,getProgramCacheKey:E,getUniforms:L,acquireProgram:R,releaseProgram:I,releaseShaderCache:N,programs:f,dispose:V}}function Bb(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let c=r.get(a);return c===void 0&&(c={},r.set(a,c)),c}function n(a){r.delete(a)}function i(a,c,u){r.get(a)[c]=u}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function kb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function M0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function S0(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(d,m,g,_,M,y){let v=r[e];return v===void 0?(v={id:d.id,object:d,geometry:m,material:g,groupOrder:_,renderOrder:d.renderOrder,z:M,group:y},r[e]=v):(v.id=d.id,v.object=d,v.geometry=m,v.material=g,v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=M,v.group=y),e++,v}function c(d,m,g,_,M,y){const v=a(d,m,g,_,M,y);g.transmission>0?n.push(v):g.transparent===!0?i.push(v):t.push(v)}function u(d,m,g,_,M,y){const v=a(d,m,g,_,M,y);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,m){t.length>1&&t.sort(d||kb),n.length>1&&n.sort(m||M0),i.length>1&&i.sort(m||M0)}function f(){for(let d=e,m=r.length;d<m;d++){const g=r[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:c,unshift:u,finish:f,sort:h}}function Hb(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new S0,r.set(n,[a])):i>=s.length?(a=new S0,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Vb(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ke};break;case"SpotLight":t={position:new U,direction:new U,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new U,halfWidth:new U,halfHeight:new U};break}return r[e.id]=t,t}}}function Gb(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Wb=0;function Xb(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function qb(r){const e=new Vb,t=Gb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new U);const i=new U,s=new st,a=new st;function c(h){let f=0,d=0,m=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let g=0,_=0,M=0,y=0,v=0,E=0,w=0,T=0,L=0,R=0,I=0;h.sort(Xb);for(let V=0,b=h.length;V<b;V++){const C=h[V],W=C.color,Y=C.intensity,K=C.distance,ae=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=W.r*Y,d+=W.g*Y,m+=W.b*Y;else if(C.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(C.sh.coefficients[Z],Y);I++}else if(C.isDirectionalLight){const Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const ge=C.shadow,k=t.get(C);k.shadowIntensity=ge.intensity,k.shadowBias=ge.bias,k.shadowNormalBias=ge.normalBias,k.shadowRadius=ge.radius,k.shadowMapSize=ge.mapSize,n.directionalShadow[g]=k,n.directionalShadowMap[g]=ae,n.directionalShadowMatrix[g]=C.shadow.matrix,E++}n.directional[g]=Z,g++}else if(C.isSpotLight){const Z=e.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(W).multiplyScalar(Y),Z.distance=K,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,n.spot[M]=Z;const ge=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,ge.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[M]=ge.matrix,C.castShadow){const k=t.get(C);k.shadowIntensity=ge.intensity,k.shadowBias=ge.bias,k.shadowNormalBias=ge.normalBias,k.shadowRadius=ge.radius,k.shadowMapSize=ge.mapSize,n.spotShadow[M]=k,n.spotShadowMap[M]=ae,T++}M++}else if(C.isRectAreaLight){const Z=e.get(C);Z.color.copy(W).multiplyScalar(Y),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=Z,y++}else if(C.isPointLight){const Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){const ge=C.shadow,k=t.get(C);k.shadowIntensity=ge.intensity,k.shadowBias=ge.bias,k.shadowNormalBias=ge.normalBias,k.shadowRadius=ge.radius,k.shadowMapSize=ge.mapSize,k.shadowCameraNear=ge.camera.near,k.shadowCameraFar=ge.camera.far,n.pointShadow[_]=k,n.pointShadowMap[_]=ae,n.pointShadowMatrix[_]=C.shadow.matrix,w++}n.point[_]=Z,_++}else if(C.isHemisphereLight){const Z=e.get(C);Z.skyColor.copy(C.color).multiplyScalar(Y),Z.groundColor.copy(C.groundColor).multiplyScalar(Y),n.hemi[v]=Z,v++}}y>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=m;const N=n.hash;(N.directionalLength!==g||N.pointLength!==_||N.spotLength!==M||N.rectAreaLength!==y||N.hemiLength!==v||N.numDirectionalShadows!==E||N.numPointShadows!==w||N.numSpotShadows!==T||N.numSpotMaps!==L||N.numLightProbes!==I)&&(n.directional.length=g,n.spot.length=M,n.rectArea.length=y,n.point.length=_,n.hemi.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=T+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,N.directionalLength=g,N.pointLength=_,N.spotLength=M,N.rectAreaLength=y,N.hemiLength=v,N.numDirectionalShadows=E,N.numPointShadows=w,N.numSpotShadows=T,N.numSpotMaps=L,N.numLightProbes=I,n.version=Wb++)}function u(h,f){let d=0,m=0,g=0,_=0,M=0;const y=f.matrixWorldInverse;for(let v=0,E=h.length;v<E;v++){const w=h[v];if(w.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(y),d++}else if(w.isSpotLight){const T=n.spot[g];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(y),T.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(y),g++}else if(w.isRectAreaLight){const T=n.rectArea[_];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(y),a.identity(),s.copy(w.matrixWorld),s.premultiply(y),a.extractRotation(s),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){const T=n.point[m];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(y),m++}else if(w.isHemisphereLight){const T=n.hemi[M];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(y),M++}}}return{setup:c,setupView:u,state:n}}function w0(r){const e=new qb(r),t=[],n=[];function i(f){h.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function a(f){n.push(f)}function c(){e.setup(t)}function u(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:c,setupLightsView:u,pushLight:s,pushShadow:a}}function Yb(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let c;return a===void 0?(c=new w0(r),e.set(i,[c])):s>=a.length?(c=new w0(r),a.push(c)):c=a[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}class Up extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=p_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Np extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Kb(r,e,t){let n=new hl;const i=new ue,s=new ue,a=new Lt,c=new Up({depthPacking:m_}),u=new Np,h={},f=t.maxTextureSize,d={[vr]:Hn,[Hn]:vr,[jn]:jn},m=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:jb,fragmentShader:Zb}),g=m.clone();g.defines.HORIZONTAL_PASS=1;const _=new xt;_.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new cn(_,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lh;let v=this.type;this.render=function(R,I,N){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||R.length===0)return;const V=r.getRenderTarget(),b=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),W=r.state;W.setBlending(mr),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const Y=v!==bi&&this.type===bi,K=v===bi&&this.type!==bi;for(let ae=0,Z=R.length;ae<Z;ae++){const ge=R[ae],k=ge.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const se=k.getFrameExtents();if(i.multiply(se),s.copy(k.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/se.x),i.x=s.x*se.x,k.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/se.y),i.y=s.y*se.y,k.mapSize.y=s.y)),k.map===null||Y===!0||K===!0){const le=this.type!==bi?{minFilter:yn,magFilter:yn}:{};k.map!==null&&k.map.dispose(),k.map=new Ri(i.x,i.y,le),k.map.texture.name=ge.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();const ne=k.getViewportCount();for(let le=0;le<ne;le++){const De=k.getViewport(le);a.set(s.x*De.x,s.y*De.y,s.x*De.z,s.y*De.w),W.viewport(a),k.updateMatrices(ge,le),n=k.getFrustum(),T(I,N,k.camera,ge,this.type)}k.isPointLightShadow!==!0&&this.type===bi&&E(k,N),k.needsUpdate=!1}v=this.type,y.needsUpdate=!1,r.setRenderTarget(V,b,C)};function E(R,I){const N=e.update(M);m.defines.VSM_SAMPLES!==R.blurSamples&&(m.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ri(i.x,i.y)),m.uniforms.shadow_pass.value=R.map.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,r.setRenderTarget(R.mapPass),r.clear(),r.renderBufferDirect(I,null,N,m,M,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,r.setRenderTarget(R.map),r.clear(),r.renderBufferDirect(I,null,N,g,M,null)}function w(R,I,N,V){let b=null;const C=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)b=C;else if(b=N.isPointLight===!0?u:c,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const W=b.uuid,Y=I.uuid;let K=h[W];K===void 0&&(K={},h[W]=K);let ae=K[Y];ae===void 0&&(ae=b.clone(),K[Y]=ae,I.addEventListener("dispose",L)),b=ae}if(b.visible=I.visible,b.wireframe=I.wireframe,V===bi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:d[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const W=r.properties.get(b);W.light=N}return b}function T(R,I,N,V,b){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===bi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);const Y=e.update(R),K=R.material;if(Array.isArray(K)){const ae=Y.groups;for(let Z=0,ge=ae.length;Z<ge;Z++){const k=ae[Z],se=K[k.materialIndex];if(se&&se.visible){const ne=w(R,se,V,b);R.onBeforeShadow(r,R,I,N,Y,ne,k),r.renderBufferDirect(N,null,Y,ne,R,k),R.onAfterShadow(r,R,I,N,Y,ne,k)}}}else if(K.visible){const ae=w(R,K,V,b);R.onBeforeShadow(r,R,I,N,Y,ae,null),r.renderBufferDirect(N,null,Y,ae,R,null),R.onAfterShadow(r,R,I,N,Y,ae,null)}}const W=R.children;for(let Y=0,K=W.length;Y<K;Y++)T(W[Y],I,N,V,b)}function L(R){R.target.removeEventListener("dispose",L);for(const N in h){const V=h[N],b=R.target.uuid;b in V&&(V[b].dispose(),delete V[b])}}}const Jb={[yu]:Mu,[Su]:bu,[wu]:Au,[Ls]:Eu,[Mu]:yu,[bu]:Su,[Au]:wu,[Eu]:Ls};function Qb(r){function e(){let B=!1;const xe=new Lt;let $=null;const de=new Lt(0,0,0,0);return{setMask:function(Re){$!==Re&&!B&&(r.colorMask(Re,Re,Re,Re),$=Re)},setLocked:function(Re){B=Re},setClear:function(Re,Be,wt,Rt,Vt){Vt===!0&&(Re*=Rt,Be*=Rt,wt*=Rt),xe.set(Re,Be,wt,Rt),de.equals(xe)===!1&&(r.clearColor(Re,Be,wt,Rt),de.copy(xe))},reset:function(){B=!1,$=null,de.set(-1,0,0,0)}}}function t(){let B=!1,xe=!1,$=null,de=null,Re=null;return{setReversed:function(Be){xe=Be},setTest:function(Be){Be?Pe(r.DEPTH_TEST):Ee(r.DEPTH_TEST)},setMask:function(Be){$!==Be&&!B&&(r.depthMask(Be),$=Be)},setFunc:function(Be){if(xe&&(Be=Jb[Be]),de!==Be){switch(Be){case yu:r.depthFunc(r.NEVER);break;case Mu:r.depthFunc(r.ALWAYS);break;case Su:r.depthFunc(r.LESS);break;case Ls:r.depthFunc(r.LEQUAL);break;case wu:r.depthFunc(r.EQUAL);break;case Eu:r.depthFunc(r.GEQUAL);break;case bu:r.depthFunc(r.GREATER);break;case Au:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}de=Be}},setLocked:function(Be){B=Be},setClear:function(Be){Re!==Be&&(r.clearDepth(Be),Re=Be)},reset:function(){B=!1,$=null,de=null,Re=null}}}function n(){let B=!1,xe=null,$=null,de=null,Re=null,Be=null,wt=null,Rt=null,Vt=null;return{setTest:function(Mt){B||(Mt?Pe(r.STENCIL_TEST):Ee(r.STENCIL_TEST))},setMask:function(Mt){xe!==Mt&&!B&&(r.stencilMask(Mt),xe=Mt)},setFunc:function(Mt,Yt,pn){($!==Mt||de!==Yt||Re!==pn)&&(r.stencilFunc(Mt,Yt,pn),$=Mt,de=Yt,Re=pn)},setOp:function(Mt,Yt,pn){(Be!==Mt||wt!==Yt||Rt!==pn)&&(r.stencilOp(Mt,Yt,pn),Be=Mt,wt=Yt,Rt=pn)},setLocked:function(Mt){B=Mt},setClear:function(Mt){Vt!==Mt&&(r.clearStencil(Mt),Vt=Mt)},reset:function(){B=!1,xe=null,$=null,de=null,Re=null,Be=null,wt=null,Rt=null,Vt=null}}}const i=new e,s=new t,a=new n,c=new WeakMap,u=new WeakMap;let h={},f={},d=new WeakMap,m=[],g=null,_=!1,M=null,y=null,v=null,E=null,w=null,T=null,L=null,R=new ke(0,0,0),I=0,N=!1,V=null,b=null,C=null,W=null,Y=null;const K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,Z=0;const ge=r.getParameter(r.VERSION);ge.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(ge)[1]),ae=Z>=1):ge.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(ge)[1]),ae=Z>=2);let k=null,se={};const ne=r.getParameter(r.SCISSOR_BOX),le=r.getParameter(r.VIEWPORT),De=new Lt().fromArray(ne),He=new Lt().fromArray(le);function ie(B,xe,$,de){const Re=new Uint8Array(4),Be=r.createTexture();r.bindTexture(B,Be),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let wt=0;wt<$;wt++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(xe,0,r.RGBA,1,1,de,0,r.RGBA,r.UNSIGNED_BYTE,Re):r.texImage2D(xe+wt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Re);return Be}const _e={};_e[r.TEXTURE_2D]=ie(r.TEXTURE_2D,r.TEXTURE_2D,1),_e[r.TEXTURE_CUBE_MAP]=ie(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[r.TEXTURE_2D_ARRAY]=ie(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),_e[r.TEXTURE_3D]=ie(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Pe(r.DEPTH_TEST),s.setFunc(Ls),be(!1),ye(qd),Pe(r.CULL_FACE),O(mr);function Pe(B){h[B]!==!0&&(r.enable(B),h[B]=!0)}function Ee(B){h[B]!==!1&&(r.disable(B),h[B]=!1)}function ot(B,xe){return f[B]!==xe?(r.bindFramebuffer(B,xe),f[B]=xe,B===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=xe),B===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=xe),!0):!1}function tt(B,xe){let $=m,de=!1;if(B){$=d.get(xe),$===void 0&&($=[],d.set(xe,$));const Re=B.textures;if($.length!==Re.length||$[0]!==r.COLOR_ATTACHMENT0){for(let Be=0,wt=Re.length;Be<wt;Be++)$[Be]=r.COLOR_ATTACHMENT0+Be;$.length=Re.length,de=!0}}else $[0]!==r.BACK&&($[0]=r.BACK,de=!0);de&&r.drawBuffers($)}function lt(B){return g!==B?(r.useProgram(B),g=B,!0):!1}const nt={[Br]:r.FUNC_ADD,[kv]:r.FUNC_SUBTRACT,[Hv]:r.FUNC_REVERSE_SUBTRACT};nt[Vv]=r.MIN,nt[Gv]=r.MAX;const me={[Wv]:r.ZERO,[Xv]:r.ONE,[qv]:r.SRC_COLOR,[_u]:r.SRC_ALPHA,[Qv]:r.SRC_ALPHA_SATURATE,[Kv]:r.DST_COLOR,[jv]:r.DST_ALPHA,[Yv]:r.ONE_MINUS_SRC_COLOR,[xu]:r.ONE_MINUS_SRC_ALPHA,[Jv]:r.ONE_MINUS_DST_COLOR,[Zv]:r.ONE_MINUS_DST_ALPHA,[$v]:r.CONSTANT_COLOR,[e_]:r.ONE_MINUS_CONSTANT_COLOR,[t_]:r.CONSTANT_ALPHA,[n_]:r.ONE_MINUS_CONSTANT_ALPHA};function O(B,xe,$,de,Re,Be,wt,Rt,Vt,Mt){if(B===mr){_===!0&&(Ee(r.BLEND),_=!1);return}if(_===!1&&(Pe(r.BLEND),_=!0),B!==Bv){if(B!==M||Mt!==N){if((y!==Br||w!==Br)&&(r.blendEquation(r.FUNC_ADD),y=Br,w=Br),Mt)switch(B){case As:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Uo:r.blendFunc(r.ONE,r.ONE);break;case Yd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case jd:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case As:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Uo:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Yd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case jd:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,E=null,T=null,L=null,R.set(0,0,0),I=0,M=B,N=Mt}return}Re=Re||xe,Be=Be||$,wt=wt||de,(xe!==y||Re!==w)&&(r.blendEquationSeparate(nt[xe],nt[Re]),y=xe,w=Re),($!==v||de!==E||Be!==T||wt!==L)&&(r.blendFuncSeparate(me[$],me[de],me[Be],me[wt]),v=$,E=de,T=Be,L=wt),(Rt.equals(R)===!1||Vt!==I)&&(r.blendColor(Rt.r,Rt.g,Rt.b,Vt),R.copy(Rt),I=Vt),M=B,N=!1}function Ae(B,xe){B.side===jn?Ee(r.CULL_FACE):Pe(r.CULL_FACE);let $=B.side===Hn;xe&&($=!$),be($),B.blending===As&&B.transparent===!1?O(mr):O(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),s.setFunc(B.depthFunc),s.setTest(B.depthTest),s.setMask(B.depthWrite),i.setMask(B.colorWrite);const de=B.stencilWrite;a.setTest(de),de&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ke(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Pe(r.SAMPLE_ALPHA_TO_COVERAGE):Ee(r.SAMPLE_ALPHA_TO_COVERAGE)}function be(B){V!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),V=B)}function ye(B){B!==Fv?(Pe(r.CULL_FACE),B!==b&&(B===qd?r.cullFace(r.BACK):B===Ov?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ee(r.CULL_FACE),b=B}function Te(B){B!==C&&(ae&&r.lineWidth(B),C=B)}function Ke(B,xe,$){B?(Pe(r.POLYGON_OFFSET_FILL),(W!==xe||Y!==$)&&(r.polygonOffset(xe,$),W=xe,Y=$)):Ee(r.POLYGON_OFFSET_FILL)}function Ue(B){B?Pe(r.SCISSOR_TEST):Ee(r.SCISSOR_TEST)}function F(B){B===void 0&&(B=r.TEXTURE0+K-1),k!==B&&(r.activeTexture(B),k=B)}function P(B,xe,$){$===void 0&&(k===null?$=r.TEXTURE0+K-1:$=k);let de=se[$];de===void 0&&(de={type:void 0,texture:void 0},se[$]=de),(de.type!==B||de.texture!==xe)&&(k!==$&&(r.activeTexture($),k=$),r.bindTexture(B,xe||_e[B]),de.type=B,de.texture=xe)}function J(){const B=se[k];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ce(){try{r.compressedTexImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{r.compressedTexImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{r.texSubImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function je(){try{r.texSubImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{r.texStorage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{r.texStorage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{r.texImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ut(){try{r.texImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ht(B){De.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),De.copy(B))}function Ge(B){He.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),He.copy(B))}function yt(B,xe){let $=u.get(xe);$===void 0&&($=new WeakMap,u.set(xe,$));let de=$.get(B);de===void 0&&(de=r.getUniformBlockIndex(xe,B.name),$.set(B,de))}function H(B,xe){const de=u.get(xe).get(B);c.get(xe)!==de&&(r.uniformBlockBinding(xe,de,B.__bindingPointIndex),c.set(xe,de))}function ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},k=null,se={},f={},d=new WeakMap,m=[],g=null,_=!1,M=null,y=null,v=null,E=null,w=null,T=null,L=null,R=new ke(0,0,0),I=0,N=!1,V=null,b=null,C=null,W=null,Y=null,De.set(0,0,r.canvas.width,r.canvas.height),He.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}return{buffers:{color:i,depth:s,stencil:a},enable:Pe,disable:Ee,bindFramebuffer:ot,drawBuffers:tt,useProgram:lt,setBlending:O,setMaterial:Ae,setFlipSided:be,setCullFace:ye,setLineWidth:Te,setPolygonOffset:Ke,setScissorTest:Ue,activeTexture:F,bindTexture:P,unbindTexture:J,compressedTexImage2D:ce,compressedTexImage3D:fe,texImage2D:Oe,texImage3D:ut,updateUBOMapping:yt,uniformBlockBinding:H,texStorage2D:At,texStorage3D:Me,texSubImage2D:he,texSubImage3D:je,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ne,scissor:ht,viewport:Ge,reset:ve}}function $b(r,e){const t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2):(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0),r}function eA(r,e){const t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0):(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2),r}function tA(r){return r.repeat.x=1,r.repeat.y=1,r.offset.x=0,r.offset.y=0,r}function ep(r,e,t,n){const i=nA(n);switch(t){case yp:return r*e;case Sp:return r*e;case wp:return r*e*2;case dh:return r*e/i.components*i.byteLength;case al:return r*e/i.components*i.byteLength;case Ep:return r*e*2/i.components*i.byteLength;case ph:return r*e*2/i.components*i.byteLength;case Mp:return r*e*3/i.components*i.byteLength;case Pn:return r*e*4/i.components*i.byteLength;case mh:return r*e*4/i.components*i.byteLength;case Pa:case Ia:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case La:case Da:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Cu:case Pu:return Math.max(r,16)*Math.max(e,8)/4;case Tu:case Ru:return Math.max(r,8)*Math.max(e,8)/2;case Iu:case Lu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Du:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Uu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case zu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ku:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Vu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Gu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Xu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case qu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Yu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ua:case ju:case Zu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case bp:case Ku:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ju:case Qu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nA(r){switch(r){case Ci:case vp:return{byteLength:1,components:1};case No:case _p:case Vo:return{byteLength:2,components:1};case hh:case fh:return{byteLength:2,components:4};case xr:case uh:case Kn:return{byteLength:4,components:1};case xp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}const iA={contain:$b,cover:eA,fill:tA,getByteLength:ep};function rA(r,e,t,n,i,s,a){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ue,f=new WeakMap;let d;const m=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,P){return g?new OffscreenCanvas(F,P):Ja("canvas")}function M(F,P,J){let ce=1;const fe=Ue(F);if((fe.width>J||fe.height>J)&&(ce=J/Math.max(fe.width,fe.height)),ce<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const he=Math.floor(ce*fe.width),je=Math.floor(ce*fe.height);d===void 0&&(d=_(he,je));const Ce=P?_(he,je):d;return Ce.width=he,Ce.height=je,Ce.getContext("2d").drawImage(F,0,0,he,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+he+"x"+je+")."),Ce}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),F;return F}function y(F){return F.generateMipmaps&&F.minFilter!==yn&&F.minFilter!==ln}function v(F){r.generateMipmap(F)}function E(F,P,J,ce,fe=!1){if(F!==null){if(r[F]!==void 0)return r[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let he=P;if(P===r.RED&&(J===r.FLOAT&&(he=r.R32F),J===r.HALF_FLOAT&&(he=r.R16F),J===r.UNSIGNED_BYTE&&(he=r.R8)),P===r.RED_INTEGER&&(J===r.UNSIGNED_BYTE&&(he=r.R8UI),J===r.UNSIGNED_SHORT&&(he=r.R16UI),J===r.UNSIGNED_INT&&(he=r.R32UI),J===r.BYTE&&(he=r.R8I),J===r.SHORT&&(he=r.R16I),J===r.INT&&(he=r.R32I)),P===r.RG&&(J===r.FLOAT&&(he=r.RG32F),J===r.HALF_FLOAT&&(he=r.RG16F),J===r.UNSIGNED_BYTE&&(he=r.RG8)),P===r.RG_INTEGER&&(J===r.UNSIGNED_BYTE&&(he=r.RG8UI),J===r.UNSIGNED_SHORT&&(he=r.RG16UI),J===r.UNSIGNED_INT&&(he=r.RG32UI),J===r.BYTE&&(he=r.RG8I),J===r.SHORT&&(he=r.RG16I),J===r.INT&&(he=r.RG32I)),P===r.RGB_INTEGER&&(J===r.UNSIGNED_BYTE&&(he=r.RGB8UI),J===r.UNSIGNED_SHORT&&(he=r.RGB16UI),J===r.UNSIGNED_INT&&(he=r.RGB32UI),J===r.BYTE&&(he=r.RGB8I),J===r.SHORT&&(he=r.RGB16I),J===r.INT&&(he=r.RGB32I)),P===r.RGBA_INTEGER&&(J===r.UNSIGNED_BYTE&&(he=r.RGBA8UI),J===r.UNSIGNED_SHORT&&(he=r.RGBA16UI),J===r.UNSIGNED_INT&&(he=r.RGBA32UI),J===r.BYTE&&(he=r.RGBA8I),J===r.SHORT&&(he=r.RGBA16I),J===r.INT&&(he=r.RGBA32I)),P===r.RGB&&J===r.UNSIGNED_INT_5_9_9_9_REV&&(he=r.RGB9_E5),P===r.RGBA){const je=fe?qa:Ot.getTransfer(ce);J===r.FLOAT&&(he=r.RGBA32F),J===r.HALF_FLOAT&&(he=r.RGBA16F),J===r.UNSIGNED_BYTE&&(he=je===Gt?r.SRGB8_ALPHA8:r.RGBA8),J===r.UNSIGNED_SHORT_4_4_4_4&&(he=r.RGBA4),J===r.UNSIGNED_SHORT_5_5_5_1&&(he=r.RGB5_A1)}return(he===r.R16F||he===r.R32F||he===r.RG16F||he===r.RG32F||he===r.RGBA16F||he===r.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function w(F,P){let J;return F?P===null||P===xr||P===Ds?J=r.DEPTH24_STENCIL8:P===Kn?J=r.DEPTH32F_STENCIL8:P===No&&(J=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===xr||P===Ds?J=r.DEPTH_COMPONENT24:P===Kn?J=r.DEPTH_COMPONENT32F:P===No&&(J=r.DEPTH_COMPONENT16),J}function T(F,P){return y(F)===!0||F.isFramebufferTexture&&F.minFilter!==yn&&F.minFilter!==ln?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function L(F){const P=F.target;P.removeEventListener("dispose",L),I(P),P.isVideoTexture&&f.delete(P)}function R(F){const P=F.target;P.removeEventListener("dispose",R),V(P)}function I(F){const P=n.get(F);if(P.__webglInit===void 0)return;const J=F.source,ce=m.get(J);if(ce){const fe=ce[P.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&N(F),Object.keys(ce).length===0&&m.delete(J)}n.remove(F)}function N(F){const P=n.get(F);r.deleteTexture(P.__webglTexture);const J=F.source,ce=m.get(J);delete ce[P.__cacheKey],a.memory.textures--}function V(F){const P=n.get(F);if(F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(P.__webglFramebuffer[ce]))for(let fe=0;fe<P.__webglFramebuffer[ce].length;fe++)r.deleteFramebuffer(P.__webglFramebuffer[ce][fe]);else r.deleteFramebuffer(P.__webglFramebuffer[ce]);P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer[ce])}else{if(Array.isArray(P.__webglFramebuffer))for(let ce=0;ce<P.__webglFramebuffer.length;ce++)r.deleteFramebuffer(P.__webglFramebuffer[ce]);else r.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&r.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ce=0;ce<P.__webglColorRenderbuffer.length;ce++)P.__webglColorRenderbuffer[ce]&&r.deleteRenderbuffer(P.__webglColorRenderbuffer[ce]);P.__webglDepthRenderbuffer&&r.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const J=F.textures;for(let ce=0,fe=J.length;ce<fe;ce++){const he=n.get(J[ce]);he.__webglTexture&&(r.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(J[ce])}n.remove(F)}let b=0;function C(){b=0}function W(){const F=b;return F>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+i.maxTextures),b+=1,F}function Y(F){const P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function K(F,P){const J=n.get(F);if(F.isVideoTexture&&Te(F),F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){const ce=F.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{He(J,F,P);return}}t.bindTexture(r.TEXTURE_2D,J.__webglTexture,r.TEXTURE0+P)}function ae(F,P){const J=n.get(F);if(F.version>0&&J.__version!==F.version){He(J,F,P);return}t.bindTexture(r.TEXTURE_2D_ARRAY,J.__webglTexture,r.TEXTURE0+P)}function Z(F,P){const J=n.get(F);if(F.version>0&&J.__version!==F.version){He(J,F,P);return}t.bindTexture(r.TEXTURE_3D,J.__webglTexture,r.TEXTURE0+P)}function ge(F,P){const J=n.get(F);if(F.version>0&&J.__version!==F.version){ie(J,F,P);return}t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+P)}const k={[Va]:r.REPEAT,[vi]:r.CLAMP_TO_EDGE,[Ga]:r.MIRRORED_REPEAT},se={[yn]:r.NEAREST,[gp]:r.NEAREST_MIPMAP_NEAREST,[Ao]:r.NEAREST_MIPMAP_LINEAR,[ln]:r.LINEAR,[Ra]:r.LINEAR_MIPMAP_NEAREST,[Gi]:r.LINEAR_MIPMAP_LINEAR},ne={[v_]:r.NEVER,[w_]:r.ALWAYS,[__]:r.LESS,[Tp]:r.LEQUAL,[x_]:r.EQUAL,[S_]:r.GEQUAL,[y_]:r.GREATER,[M_]:r.NOTEQUAL};function le(F,P){if(P.type===Kn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===ln||P.magFilter===Ra||P.magFilter===Ao||P.magFilter===Gi||P.minFilter===ln||P.minFilter===Ra||P.minFilter===Ao||P.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(F,r.TEXTURE_WRAP_S,k[P.wrapS]),r.texParameteri(F,r.TEXTURE_WRAP_T,k[P.wrapT]),(F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY)&&r.texParameteri(F,r.TEXTURE_WRAP_R,k[P.wrapR]),r.texParameteri(F,r.TEXTURE_MAG_FILTER,se[P.magFilter]),r.texParameteri(F,r.TEXTURE_MIN_FILTER,se[P.minFilter]),P.compareFunction&&(r.texParameteri(F,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(F,r.TEXTURE_COMPARE_FUNC,ne[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===yn||P.minFilter!==Ao&&P.minFilter!==Gi||P.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");r.texParameterf(F,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function De(F,P){let J=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",L));const ce=P.source;let fe=m.get(ce);fe===void 0&&(fe={},m.set(ce,fe));const he=Y(P);if(he!==F.__cacheKey){fe[he]===void 0&&(fe[he]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,J=!0),fe[he].usedTimes++;const je=fe[F.__cacheKey];je!==void 0&&(fe[F.__cacheKey].usedTimes--,je.usedTimes===0&&N(P)),F.__cacheKey=he,F.__webglTexture=fe[he].texture}return J}function He(F,P,J){let ce=r.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ce=r.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ce=r.TEXTURE_3D);const fe=De(F,P),he=P.source;t.bindTexture(ce,F.__webglTexture,r.TEXTURE0+J);const je=n.get(he);if(he.version!==je.__version||fe===!0){t.activeTexture(r.TEXTURE0+J);const Ce=Ot.getPrimaries(Ot.workingColorSpace),Ne=P.colorSpace===fr?null:Ot.getPrimaries(P.colorSpace),At=P.colorSpace===fr||Ce===Ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,P.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,P.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Me=M(P.image,!1,i.maxTextureSize);Me=Ke(P,Me);const Oe=s.convert(P.format,P.colorSpace),ut=s.convert(P.type);let ht=E(P.internalFormat,Oe,ut,P.colorSpace,P.isVideoTexture);le(ce,P);let Ge;const yt=P.mipmaps,H=P.isVideoTexture!==!0,ve=je.__version===void 0||fe===!0,B=he.dataReady,xe=T(P,Me);if(P.isDepthTexture)ht=w(P.format===Us,P.type),ve&&(H?t.texStorage2D(r.TEXTURE_2D,1,ht,Me.width,Me.height):t.texImage2D(r.TEXTURE_2D,0,ht,Me.width,Me.height,0,Oe,ut,null));else if(P.isDataTexture)if(yt.length>0){H&&ve&&t.texStorage2D(r.TEXTURE_2D,xe,ht,yt[0].width,yt[0].height);for(let $=0,de=yt.length;$<de;$++)Ge=yt[$],H?B&&t.texSubImage2D(r.TEXTURE_2D,$,0,0,Ge.width,Ge.height,Oe,ut,Ge.data):t.texImage2D(r.TEXTURE_2D,$,ht,Ge.width,Ge.height,0,Oe,ut,Ge.data);P.generateMipmaps=!1}else H?(ve&&t.texStorage2D(r.TEXTURE_2D,xe,ht,Me.width,Me.height),B&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Me.width,Me.height,Oe,ut,Me.data)):t.texImage2D(r.TEXTURE_2D,0,ht,Me.width,Me.height,0,Oe,ut,Me.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){H&&ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ht,yt[0].width,yt[0].height,Me.depth);for(let $=0,de=yt.length;$<de;$++)if(Ge=yt[$],P.format!==Pn)if(Oe!==null)if(H){if(B)if(P.layerUpdates.size>0){const Re=ep(Ge.width,Ge.height,P.format,P.type);for(const Be of P.layerUpdates){const wt=Ge.data.subarray(Be*Re/Ge.data.BYTES_PER_ELEMENT,(Be+1)*Re/Ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,Be,Ge.width,Ge.height,1,Oe,wt,0,0)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,0,Ge.width,Ge.height,Me.depth,Oe,Ge.data,0,0)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,$,ht,Ge.width,Ge.height,Me.depth,0,Ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?B&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,0,Ge.width,Ge.height,Me.depth,Oe,ut,Ge.data):t.texImage3D(r.TEXTURE_2D_ARRAY,$,ht,Ge.width,Ge.height,Me.depth,0,Oe,ut,Ge.data)}else{H&&ve&&t.texStorage2D(r.TEXTURE_2D,xe,ht,yt[0].width,yt[0].height);for(let $=0,de=yt.length;$<de;$++)Ge=yt[$],P.format!==Pn?Oe!==null?H?B&&t.compressedTexSubImage2D(r.TEXTURE_2D,$,0,0,Ge.width,Ge.height,Oe,Ge.data):t.compressedTexImage2D(r.TEXTURE_2D,$,ht,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?B&&t.texSubImage2D(r.TEXTURE_2D,$,0,0,Ge.width,Ge.height,Oe,ut,Ge.data):t.texImage2D(r.TEXTURE_2D,$,ht,Ge.width,Ge.height,0,Oe,ut,Ge.data)}else if(P.isDataArrayTexture)if(H){if(ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ht,Me.width,Me.height,Me.depth),B)if(P.layerUpdates.size>0){const $=ep(Me.width,Me.height,P.format,P.type);for(const de of P.layerUpdates){const Re=Me.data.subarray(de*$/Me.data.BYTES_PER_ELEMENT,(de+1)*$/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,de,Me.width,Me.height,1,Oe,ut,Re)}P.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Oe,ut,Me.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ht,Me.width,Me.height,Me.depth,0,Oe,ut,Me.data);else if(P.isData3DTexture)H?(ve&&t.texStorage3D(r.TEXTURE_3D,xe,ht,Me.width,Me.height,Me.depth),B&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Oe,ut,Me.data)):t.texImage3D(r.TEXTURE_3D,0,ht,Me.width,Me.height,Me.depth,0,Oe,ut,Me.data);else if(P.isFramebufferTexture){if(ve)if(H)t.texStorage2D(r.TEXTURE_2D,xe,ht,Me.width,Me.height);else{let $=Me.width,de=Me.height;for(let Re=0;Re<xe;Re++)t.texImage2D(r.TEXTURE_2D,Re,ht,$,de,0,Oe,ut,null),$>>=1,de>>=1}}else if(yt.length>0){if(H&&ve){const $=Ue(yt[0]);t.texStorage2D(r.TEXTURE_2D,xe,ht,$.width,$.height)}for(let $=0,de=yt.length;$<de;$++)Ge=yt[$],H?B&&t.texSubImage2D(r.TEXTURE_2D,$,0,0,Oe,ut,Ge):t.texImage2D(r.TEXTURE_2D,$,ht,Oe,ut,Ge);P.generateMipmaps=!1}else if(H){if(ve){const $=Ue(Me);t.texStorage2D(r.TEXTURE_2D,xe,ht,$.width,$.height)}B&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Oe,ut,Me)}else t.texImage2D(r.TEXTURE_2D,0,ht,Oe,ut,Me);y(P)&&v(ce),je.__version=he.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function ie(F,P,J){if(P.image.length!==6)return;const ce=De(F,P),fe=P.source;t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+J);const he=n.get(fe);if(fe.version!==he.__version||ce===!0){t.activeTexture(r.TEXTURE0+J);const je=Ot.getPrimaries(Ot.workingColorSpace),Ce=P.colorSpace===fr?null:Ot.getPrimaries(P.colorSpace),Ne=P.colorSpace===fr||je===Ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,P.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,P.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const At=P.isCompressedTexture||P.image[0].isCompressedTexture,Me=P.image[0]&&P.image[0].isDataTexture,Oe=[];for(let de=0;de<6;de++)!At&&!Me?Oe[de]=M(P.image[de],!0,i.maxCubemapSize):Oe[de]=Me?P.image[de].image:P.image[de],Oe[de]=Ke(P,Oe[de]);const ut=Oe[0],ht=s.convert(P.format,P.colorSpace),Ge=s.convert(P.type),yt=E(P.internalFormat,ht,Ge,P.colorSpace),H=P.isVideoTexture!==!0,ve=he.__version===void 0||ce===!0,B=fe.dataReady;let xe=T(P,ut);le(r.TEXTURE_CUBE_MAP,P);let $;if(At){H&&ve&&t.texStorage2D(r.TEXTURE_CUBE_MAP,xe,yt,ut.width,ut.height);for(let de=0;de<6;de++){$=Oe[de].mipmaps;for(let Re=0;Re<$.length;Re++){const Be=$[Re];P.format!==Pn?ht!==null?H?B&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re,0,0,Be.width,Be.height,ht,Be.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re,yt,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?B&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re,0,0,Be.width,Be.height,ht,Ge,Be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re,yt,Be.width,Be.height,0,ht,Ge,Be.data)}}}else{if($=P.mipmaps,H&&ve){$.length>0&&xe++;const de=Ue(Oe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,xe,yt,de.width,de.height)}for(let de=0;de<6;de++)if(Me){H?B&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Oe[de].width,Oe[de].height,ht,Ge,Oe[de].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,yt,Oe[de].width,Oe[de].height,0,ht,Ge,Oe[de].data);for(let Re=0;Re<$.length;Re++){const wt=$[Re].image[de].image;H?B&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re+1,0,0,wt.width,wt.height,ht,Ge,wt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re+1,yt,wt.width,wt.height,0,ht,Ge,wt.data)}}else{H?B&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ht,Ge,Oe[de]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,yt,ht,Ge,Oe[de]);for(let Re=0;Re<$.length;Re++){const Be=$[Re];H?B&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re+1,0,0,ht,Ge,Be.image[de]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re+1,yt,ht,Ge,Be.image[de])}}}y(P)&&v(r.TEXTURE_CUBE_MAP),he.__version=fe.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function _e(F,P,J,ce,fe,he){const je=s.convert(J.format,J.colorSpace),Ce=s.convert(J.type),Ne=E(J.internalFormat,je,Ce,J.colorSpace);if(!n.get(P).__hasExternalTextures){const Me=Math.max(1,P.width>>he),Oe=Math.max(1,P.height>>he);fe===r.TEXTURE_3D||fe===r.TEXTURE_2D_ARRAY?t.texImage3D(fe,he,Ne,Me,Oe,P.depth,0,je,Ce,null):t.texImage2D(fe,he,Ne,Me,Oe,0,je,Ce,null)}t.bindFramebuffer(r.FRAMEBUFFER,F),ye(P)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ce,fe,n.get(J).__webglTexture,0,be(P)):(fe===r.TEXTURE_2D||fe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ce,fe,n.get(J).__webglTexture,he),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Pe(F,P,J){if(r.bindRenderbuffer(r.RENDERBUFFER,F),P.depthBuffer){const ce=P.depthTexture,fe=ce&&ce.isDepthTexture?ce.type:null,he=w(P.stencilBuffer,fe),je=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ce=be(P);ye(P)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ce,he,P.width,P.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce,he,P.width,P.height):r.renderbufferStorage(r.RENDERBUFFER,he,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,je,r.RENDERBUFFER,F)}else{const ce=P.textures;for(let fe=0;fe<ce.length;fe++){const he=ce[fe],je=s.convert(he.format,he.colorSpace),Ce=s.convert(he.type),Ne=E(he.internalFormat,je,Ce,he.colorSpace),At=be(P);J&&ye(P)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,At,Ne,P.width,P.height):ye(P)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,At,Ne,P.width,P.height):r.renderbufferStorage(r.RENDERBUFFER,Ne,P.width,P.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ee(F,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(P.depthTexture).__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),K(P.depthTexture,0);const ce=n.get(P.depthTexture).__webglTexture,fe=be(P);if(P.depthTexture.format===Ts)ye(P)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ce,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ce,0);else if(P.depthTexture.format===Us)ye(P)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ce,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ot(F){const P=n.get(F),J=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){const ce=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ce){const fe=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ce.removeEventListener("dispose",fe)};ce.addEventListener("dispose",fe),P.__depthDisposeCallback=fe}P.__boundDepthTexture=ce}if(F.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Ee(P.__webglFramebuffer,F)}else if(J){P.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(r.FRAMEBUFFER,P.__webglFramebuffer[ce]),P.__webglDepthbuffer[ce]===void 0)P.__webglDepthbuffer[ce]=r.createRenderbuffer(),Pe(P.__webglDepthbuffer[ce],F,!1);else{const fe=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=P.__webglDepthbuffer[ce];r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,he)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=r.createRenderbuffer(),Pe(P.__webglDepthbuffer,F,!1);else{const ce=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=P.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,fe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ce,r.RENDERBUFFER,fe)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function tt(F,P,J){const ce=n.get(F);P!==void 0&&_e(ce.__webglFramebuffer,F,F.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),J!==void 0&&ot(F)}function lt(F){const P=F.texture,J=n.get(F),ce=n.get(P);F.addEventListener("dispose",R);const fe=F.textures,he=F.isWebGLCubeRenderTarget===!0,je=fe.length>1;if(je||(ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture()),ce.__version=P.version,a.memory.textures++),he){J.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[Ce]=[];for(let Ne=0;Ne<P.mipmaps.length;Ne++)J.__webglFramebuffer[Ce][Ne]=r.createFramebuffer()}else J.__webglFramebuffer[Ce]=r.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ce=0;Ce<P.mipmaps.length;Ce++)J.__webglFramebuffer[Ce]=r.createFramebuffer()}else J.__webglFramebuffer=r.createFramebuffer();if(je)for(let Ce=0,Ne=fe.length;Ce<Ne;Ce++){const At=n.get(fe[Ce]);At.__webglTexture===void 0&&(At.__webglTexture=r.createTexture(),a.memory.textures++)}if(F.samples>0&&ye(F)===!1){J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ce=0;Ce<fe.length;Ce++){const Ne=fe[Ce];J.__webglColorRenderbuffer[Ce]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,J.__webglColorRenderbuffer[Ce]);const At=s.convert(Ne.format,Ne.colorSpace),Me=s.convert(Ne.type),Oe=E(Ne.internalFormat,At,Me,Ne.colorSpace,F.isXRRenderTarget===!0),ut=be(F);r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,Oe,F.width,F.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,J.__webglColorRenderbuffer[Ce])}r.bindRenderbuffer(r.RENDERBUFFER,null),F.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),Pe(J.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(he){t.bindTexture(r.TEXTURE_CUBE_MAP,ce.__webglTexture),le(r.TEXTURE_CUBE_MAP,P);for(let Ce=0;Ce<6;Ce++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ne=0;Ne<P.mipmaps.length;Ne++)_e(J.__webglFramebuffer[Ce][Ne],F,P,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ne);else _e(J.__webglFramebuffer[Ce],F,P,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);y(P)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let Ce=0,Ne=fe.length;Ce<Ne;Ce++){const At=fe[Ce],Me=n.get(At);t.bindTexture(r.TEXTURE_2D,Me.__webglTexture),le(r.TEXTURE_2D,At),_e(J.__webglFramebuffer,F,At,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,0),y(At)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let Ce=r.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ce=F.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ce.__webglTexture),le(Ce,P),P.mipmaps&&P.mipmaps.length>0)for(let Ne=0;Ne<P.mipmaps.length;Ne++)_e(J.__webglFramebuffer[Ne],F,P,r.COLOR_ATTACHMENT0,Ce,Ne);else _e(J.__webglFramebuffer,F,P,r.COLOR_ATTACHMENT0,Ce,0);y(P)&&v(Ce),t.unbindTexture()}F.depthBuffer&&ot(F)}function nt(F){const P=F.textures;for(let J=0,ce=P.length;J<ce;J++){const fe=P[J];if(y(fe)){const he=F.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,je=n.get(fe).__webglTexture;t.bindTexture(he,je),v(he),t.unbindTexture()}}}const me=[],O=[];function Ae(F){if(F.samples>0){if(ye(F)===!1){const P=F.textures,J=F.width,ce=F.height;let fe=r.COLOR_BUFFER_BIT;const he=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,je=n.get(F),Ce=P.length>1;if(Ce)for(let Ne=0;Ne<P.length;Ne++)t.bindFramebuffer(r.FRAMEBUFFER,je.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,je.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Ne=0;Ne<P.length;Ne++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(fe|=r.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(fe|=r.STENCIL_BUFFER_BIT)),Ce){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,je.__webglColorRenderbuffer[Ne]);const At=n.get(P[Ne]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,At,0)}r.blitFramebuffer(0,0,J,ce,0,0,J,ce,fe,r.NEAREST),u===!0&&(me.length=0,O.length=0,me.push(r.COLOR_ATTACHMENT0+Ne),F.depthBuffer&&F.resolveDepthBuffer===!1&&(me.push(he),O.push(he),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,O)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ce)for(let Ne=0;Ne<P.length;Ne++){t.bindFramebuffer(r.FRAMEBUFFER,je.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.RENDERBUFFER,je.__webglColorRenderbuffer[Ne]);const At=n.get(P[Ne]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,je.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.TEXTURE_2D,At,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&u){const P=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[P])}}}function be(F){return Math.min(i.maxSamples,F.samples)}function ye(F){const P=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Te(F){const P=a.render.frame;f.get(F)!==P&&(f.set(F,P),F.update())}function Ke(F,P){const J=F.colorSpace,ce=F.format,fe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||J!==Yi&&J!==fr&&(Ot.getTransfer(J)===Gt?(ce!==Pn||fe!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function Ue(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=C,this.setTexture2D=K,this.setTexture2DArray=ae,this.setTexture3D=Z,this.setTextureCube=ge,this.rebindTextures=tt,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ye}function z_(r,e){function t(n,i=fr){let s;const a=Ot.getTransfer(i);if(n===Ci)return r.UNSIGNED_BYTE;if(n===hh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===xp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===vp)return r.BYTE;if(n===_p)return r.SHORT;if(n===No)return r.UNSIGNED_SHORT;if(n===uh)return r.INT;if(n===xr)return r.UNSIGNED_INT;if(n===Kn)return r.FLOAT;if(n===Vo)return r.HALF_FLOAT;if(n===yp)return r.ALPHA;if(n===Mp)return r.RGB;if(n===Pn)return r.RGBA;if(n===Sp)return r.LUMINANCE;if(n===wp)return r.LUMINANCE_ALPHA;if(n===Ts)return r.DEPTH_COMPONENT;if(n===Us)return r.DEPTH_STENCIL;if(n===dh)return r.RED;if(n===al)return r.RED_INTEGER;if(n===Ep)return r.RG;if(n===ph)return r.RG_INTEGER;if(n===mh)return r.RGBA_INTEGER;if(n===Pa||n===Ia||n===La||n===Da)if(a===Gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Pa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Pa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tu||n===Cu||n===Ru||n===Pu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Tu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ru)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Iu||n===Lu||n===Du)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Iu||n===Lu)return a===Gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Du)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uu||n===Nu||n===Fu||n===Ou||n===zu||n===Bu||n===ku||n===Hu||n===Vu||n===Gu||n===Wu||n===Xu||n===qu||n===Yu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Uu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ou)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ku)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yu)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===ju||n===Zu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ua)return a===Gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ju)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bp||n===Ku||n===Ju||n===Qu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ua)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ku)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ju)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}class B_ extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ro extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sA={type:"move"};class Md{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ro,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ro,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ro,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const c=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const M of e.hand.values()){const y=t.getJointPose(M,n),v=this._getHandJoint(h,M);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],m=f.position.distanceTo(d.position),g=.02,_=.005;h.inputState.pinching&&m>g+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=g-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));c!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(sA)))}return c!==null&&(c.visible=i!==null),u!==null&&(u.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ro;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const oA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aA=`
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

}`;class lA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new $t,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pi({vertexShader:oA,fragmentShader:aA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cn(new Go(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cA extends ji{constructor(e,t){super();const n=this;let i=null,s=1,a=null,c="local-floor",u=1,h=null,f=null,d=null,m=null,g=null,_=null;const M=new lA,y=t.getContextAttributes();let v=null,E=null;const w=[],T=[],L=new ue;let R=null;const I=new nn;I.layers.enable(1),I.viewport=new Lt;const N=new nn;N.layers.enable(2),N.viewport=new Lt;const V=[I,N],b=new B_;b.layers.enable(1),b.layers.enable(2);let C=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let _e=w[ie];return _e===void 0&&(_e=new Md,w[ie]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ie){let _e=w[ie];return _e===void 0&&(_e=new Md,w[ie]=_e),_e.getGripSpace()},this.getHand=function(ie){let _e=w[ie];return _e===void 0&&(_e=new Md,w[ie]=_e),_e.getHandSpace()};function Y(ie){const _e=T.indexOf(ie.inputSource);if(_e===-1)return;const Pe=w[_e];Pe!==void 0&&(Pe.update(ie.inputSource,ie.frame,h||a),Pe.dispatchEvent({type:ie.type,data:ie.inputSource}))}function K(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",ae);for(let ie=0;ie<w.length;ie++){const _e=T[ie];_e!==null&&(T[ie]=null,w[ie].disconnect(_e))}C=null,W=null,M.reset(),e.setRenderTarget(v),g=null,m=null,d=null,i=null,E=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){s=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){c=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ie){h=ie},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",K),i.addEventListener("inputsourceschange",ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(L),i.renderState.layers===void 0){const _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Ri(g.framebufferWidth,g.framebufferHeight,{format:Pn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let _e=null,Pe=null,Ee=null;y.depth&&(Ee=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?Us:Ts,Pe=y.stencil?Ds:xr);const ot={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};d=new XRWebGLBinding(i,t),m=d.createProjectionLayer(ot),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),E=new Ri(m.textureWidth,m.textureHeight,{format:Pn,type:Ci,depthTexture:new Dp(m.textureWidth,m.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await i.requestReferenceSpace(c),He.setContext(i),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ae(ie){for(let _e=0;_e<ie.removed.length;_e++){const Pe=ie.removed[_e],Ee=T.indexOf(Pe);Ee>=0&&(T[Ee]=null,w[Ee].disconnect(Pe))}for(let _e=0;_e<ie.added.length;_e++){const Pe=ie.added[_e];let Ee=T.indexOf(Pe);if(Ee===-1){for(let tt=0;tt<w.length;tt++)if(tt>=T.length){T.push(Pe),Ee=tt;break}else if(T[tt]===null){T[tt]=Pe,Ee=tt;break}if(Ee===-1)break}const ot=w[Ee];ot&&ot.connect(Pe)}}const Z=new U,ge=new U;function k(ie,_e,Pe){Z.setFromMatrixPosition(_e.matrixWorld),ge.setFromMatrixPosition(Pe.matrixWorld);const Ee=Z.distanceTo(ge),ot=_e.projectionMatrix.elements,tt=Pe.projectionMatrix.elements,lt=ot[14]/(ot[10]-1),nt=ot[14]/(ot[10]+1),me=(ot[9]+1)/ot[5],O=(ot[9]-1)/ot[5],Ae=(ot[8]-1)/ot[0],be=(tt[8]+1)/tt[0],ye=lt*Ae,Te=lt*be,Ke=Ee/(-Ae+be),Ue=Ke*-Ae;if(_e.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Ue),ie.translateZ(Ke),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),ot[10]===-1)ie.projectionMatrix.copy(_e.projectionMatrix),ie.projectionMatrixInverse.copy(_e.projectionMatrixInverse);else{const F=lt+Ke,P=nt+Ke,J=ye-Ue,ce=Te+(Ee-Ue),fe=me*nt/P*F,he=O*nt/P*F;ie.projectionMatrix.makePerspective(J,ce,fe,he,F,P),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function se(ie,_e){_e===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(_e.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let _e=ie.near,Pe=ie.far;M.texture!==null&&(M.depthNear>0&&(_e=M.depthNear),M.depthFar>0&&(Pe=M.depthFar)),b.near=N.near=I.near=_e,b.far=N.far=I.far=Pe,(C!==b.near||W!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,W=b.far);const Ee=ie.parent,ot=b.cameras;se(b,Ee);for(let tt=0;tt<ot.length;tt++)se(ot[tt],Ee);ot.length===2?k(b,I,N):b.projectionMatrix.copy(I.projectionMatrix),ne(ie,b,Ee)};function ne(ie,_e,Pe){Pe===null?ie.matrix.copy(_e.matrixWorld):(ie.matrix.copy(Pe.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(_e.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(_e.projectionMatrix),ie.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Fo*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(m===null&&g===null))return u},this.setFoveation=function(ie){u=ie,m!==null&&(m.fixedFoveation=ie),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ie)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(b)};let le=null;function De(ie,_e){if(f=_e.getViewerPose(h||a),_=_e,f!==null){const Pe=f.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let Ee=!1;Pe.length!==b.cameras.length&&(b.cameras.length=0,Ee=!0);for(let tt=0;tt<Pe.length;tt++){const lt=Pe[tt];let nt=null;if(g!==null)nt=g.getViewport(lt);else{const O=d.getViewSubImage(m,lt);nt=O.viewport,tt===0&&(e.setRenderTargetTextures(E,O.colorTexture,m.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(E))}let me=V[tt];me===void 0&&(me=new nn,me.layers.enable(tt),me.viewport=new Lt,V[tt]=me),me.matrix.fromArray(lt.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(lt.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(nt.x,nt.y,nt.width,nt.height),tt===0&&(b.matrix.copy(me.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ee===!0&&b.cameras.push(me)}const ot=i.enabledFeatures;if(ot&&ot.includes("depth-sensing")){const tt=d.getDepthInformation(Pe[0]);tt&&tt.isValid&&tt.texture&&M.init(e,tt,i.renderState)}}for(let Pe=0;Pe<w.length;Pe++){const Ee=T[Pe],ot=w[Pe];Ee!==null&&ot!==void 0&&ot.update(Ee,_e,h||a)}le&&le(ie,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),_=null}const He=new D_;He.setAnimationLoop(De),this.setAnimationLoop=function(ie){le=ie},this.dispose=function(){}}}const us=new Jn,uA=new st;function hA(r,e){function t(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function n(y,v){v.color.getRGB(y.fogColor.value,R_(r)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function i(y,v,E,w,T){v.isMeshBasicMaterial||v.isMeshLambertMaterial?s(y,v):v.isMeshToonMaterial?(s(y,v),d(y,v)):v.isMeshPhongMaterial?(s(y,v),f(y,v)):v.isMeshStandardMaterial?(s(y,v),m(y,v),v.isMeshPhysicalMaterial&&g(y,v,T)):v.isMeshMatcapMaterial?(s(y,v),_(y,v)):v.isMeshDepthMaterial?s(y,v):v.isMeshDistanceMaterial?(s(y,v),M(y,v)):v.isMeshNormalMaterial?s(y,v):v.isLineBasicMaterial?(a(y,v),v.isLineDashedMaterial&&c(y,v)):v.isPointsMaterial?u(y,v,E,w):v.isSpriteMaterial?h(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,t(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Hn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,t(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Hn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,t(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,t(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const E=e.get(v),w=E.envMap,T=E.envMapRotation;w&&(y.envMap.value=w,us.copy(T),us.x*=-1,us.y*=-1,us.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),y.envMapRotation.value.setFromMatrix4(uA.makeRotationFromEuler(us)),y.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,y.aoMapTransform))}function a(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform))}function c(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function u(y,v,E,w){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*E,y.scale.value=w*.5,v.map&&(y.map.value=v.map,t(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function f(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function d(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function m(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function g(y,v,E){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Hn&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=E.texture,y.transmissionSamplerSize.value.set(E.width,E.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,y.specularIntensityMapTransform))}function _(y,v){v.matcap&&(y.matcap.value=v.matcap)}function M(y,v){const E=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(E.matrixWorld),y.nearDistance.value=E.shadow.camera.near,y.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fA(r,e,t,n){let i={},s={},a=[];const c=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function u(E,w){const T=w.program;n.uniformBlockBinding(E,T)}function h(E,w){let T=i[E.id];T===void 0&&(_(E),T=f(E),i[E.id]=T,E.addEventListener("dispose",y));const L=w.program;n.updateUBOMapping(E,L);const R=e.render.frame;s[E.id]!==R&&(m(E),s[E.id]=R)}function f(E){const w=d();E.__bindingPointIndex=w;const T=r.createBuffer(),L=E.__size,R=E.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,L,R),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,w,T),T}function d(){for(let E=0;E<c;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(E){const w=i[E.id],T=E.uniforms,L=E.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let R=0,I=T.length;R<I;R++){const N=Array.isArray(T[R])?T[R]:[T[R]];for(let V=0,b=N.length;V<b;V++){const C=N[V];if(g(C,R,V,L)===!0){const W=C.__offset,Y=Array.isArray(C.value)?C.value:[C.value];let K=0;for(let ae=0;ae<Y.length;ae++){const Z=Y[ae],ge=M(Z);typeof Z=="number"||typeof Z=="boolean"?(C.__data[0]=Z,r.bufferSubData(r.UNIFORM_BUFFER,W+K,C.__data)):Z.isMatrix3?(C.__data[0]=Z.elements[0],C.__data[1]=Z.elements[1],C.__data[2]=Z.elements[2],C.__data[3]=0,C.__data[4]=Z.elements[3],C.__data[5]=Z.elements[4],C.__data[6]=Z.elements[5],C.__data[7]=0,C.__data[8]=Z.elements[6],C.__data[9]=Z.elements[7],C.__data[10]=Z.elements[8],C.__data[11]=0):(Z.toArray(C.__data,K),K+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,W,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function g(E,w,T,L){const R=E.value,I=w+"_"+T;if(L[I]===void 0)return typeof R=="number"||typeof R=="boolean"?L[I]=R:L[I]=R.clone(),!0;{const N=L[I];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return L[I]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function _(E){const w=E.uniforms;let T=0;const L=16;for(let I=0,N=w.length;I<N;I++){const V=Array.isArray(w[I])?w[I]:[w[I]];for(let b=0,C=V.length;b<C;b++){const W=V[b],Y=Array.isArray(W.value)?W.value:[W.value];for(let K=0,ae=Y.length;K<ae;K++){const Z=Y[K],ge=M(Z),k=T%L,se=k%ge.boundary,ne=k+se;T+=se,ne!==0&&L-ne<ge.storage&&(T+=L-ne),W.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=T,T+=ge.storage}}}const R=T%L;return R>0&&(T+=L-R),E.__size=T,E.__cache={},this}function M(E){const w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function y(E){const w=E.target;w.removeEventListener("dispose",y);const T=a.indexOf(w.__bindingPointIndex);a.splice(T,1),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function v(){for(const E in i)r.deleteBuffer(i[E]);a=[],i={},s={}}return{bind:u,update:h,dispose:v}}class k_{constructor(e={}){const{canvas:t=b_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let M=null,y=null;const v=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bn,this.toneMapping=Xi,this.toneMappingExposure=1;const w=this;let T=!1,L=0,R=0,I=null,N=-1,V=null;const b=new Lt,C=new Lt;let W=null;const Y=new ke(0);let K=0,ae=t.width,Z=t.height,ge=1,k=null,se=null;const ne=new Lt(0,0,ae,Z),le=new Lt(0,0,ae,Z);let De=!1;const He=new hl;let ie=!1,_e=!1;const Pe=new st,Ee=new st,ot=new U,tt=new Lt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function me(){return I===null?ge:1}let O=n;function Ae(D,X){return t.getContext(D,X)}try{const D={alpha:!0,depth:i,stencil:s,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ah}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Be,!1),O===null){const X="webgl2";if(O=Ae(X,D),O===null)throw Ae(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let be,ye,Te,Ke,Ue,F,P,J,ce,fe,he,je,Ce,Ne,At,Me,Oe,ut,ht,Ge,yt,H,ve,B;function xe(){be=new _E(O),be.init(),H=new z_(O,be),ye=new fE(O,be,e,H),Te=new Qb(O),ye.reverseDepthBuffer&&Te.buffers.depth.setReversed(!0),Ke=new ME(O),Ue=new Bb,F=new rA(O,be,Te,Ue,ye,H,Ke),P=new pE(w),J=new vE(w),ce=new C1(O),ve=new uE(O,ce),fe=new xE(O,ce,Ke,ve),he=new wE(O,fe,ce,Ke),ht=new SE(O,ye,F),Me=new dE(Ue),je=new zb(w,P,J,be,ye,ve,Me),Ce=new hA(w,Ue),Ne=new Hb,At=new Yb(be),ut=new cE(w,P,J,Te,he,m,u),Oe=new Kb(w,he,ye),B=new fA(O,Ke,ye,Te),Ge=new hE(O,be,Ke),yt=new yE(O,be,Ke),Ke.programs=je.programs,w.capabilities=ye,w.extensions=be,w.properties=Ue,w.renderLists=Ne,w.shadowMap=Oe,w.state=Te,w.info=Ke}xe();const $=new cA(w,O);this.xr=$,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const D=be.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=be.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(D){D!==void 0&&(ge=D,this.setSize(ae,Z,!1))},this.getSize=function(D){return D.set(ae,Z)},this.setSize=function(D,X,ee=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=D,Z=X,t.width=Math.floor(D*ge),t.height=Math.floor(X*ge),ee===!0&&(t.style.width=D+"px",t.style.height=X+"px"),this.setViewport(0,0,D,X)},this.getDrawingBufferSize=function(D){return D.set(ae*ge,Z*ge).floor()},this.setDrawingBufferSize=function(D,X,ee){ae=D,Z=X,ge=ee,t.width=Math.floor(D*ee),t.height=Math.floor(X*ee),this.setViewport(0,0,D,X)},this.getCurrentViewport=function(D){return D.copy(b)},this.getViewport=function(D){return D.copy(ne)},this.setViewport=function(D,X,ee,te){D.isVector4?ne.set(D.x,D.y,D.z,D.w):ne.set(D,X,ee,te),Te.viewport(b.copy(ne).multiplyScalar(ge).round())},this.getScissor=function(D){return D.copy(le)},this.setScissor=function(D,X,ee,te){D.isVector4?le.set(D.x,D.y,D.z,D.w):le.set(D,X,ee,te),Te.scissor(C.copy(le).multiplyScalar(ge).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(D){Te.setScissorTest(De=D)},this.setOpaqueSort=function(D){k=D},this.setTransparentSort=function(D){se=D},this.getClearColor=function(D){return D.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(D=!0,X=!0,ee=!0){let te=0;if(D){let j=!1;if(I!==null){const we=I.texture.format;j=we===mh||we===ph||we===al}if(j){const we=I.texture.type,ze=we===Ci||we===xr||we===No||we===Ds||we===hh||we===fh,We=ut.getClearColor(),Xe=ut.getClearAlpha(),at=We.r,ct=We.g,Je=We.b;ze?(g[0]=at,g[1]=ct,g[2]=Je,g[3]=Xe,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=at,_[1]=ct,_[2]=Je,_[3]=Xe,O.clearBufferiv(O.COLOR,0,_))}else te|=O.COLOR_BUFFER_BIT}X&&(te|=O.DEPTH_BUFFER_BIT,O.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ee&&(te|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),Ne.dispose(),At.dispose(),Ue.dispose(),P.dispose(),J.dispose(),he.dispose(),ve.dispose(),B.dispose(),je.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ki),$.removeEventListener("sessionend",yl),Ji.stop()};function de(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const D=Ke.autoReset,X=Oe.enabled,ee=Oe.autoUpdate,te=Oe.needsUpdate,j=Oe.type;xe(),Ke.autoReset=D,Oe.enabled=X,Oe.autoUpdate=ee,Oe.needsUpdate=te,Oe.type=j}function Be(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function wt(D){const X=D.target;X.removeEventListener("dispose",wt),Rt(X)}function Rt(D){Vt(D),Ue.remove(D)}function Vt(D){const X=Ue.get(D).programs;X!==void 0&&(X.forEach(function(ee){je.releaseProgram(ee)}),D.isShaderMaterial&&je.releaseShaderCache(D))}this.renderBufferDirect=function(D,X,ee,te,j,we){X===null&&(X=lt);const ze=j.isMesh&&j.matrixWorld.determinant()<0,We=Bh(D,X,ee,te,j);Te.setMaterial(te,ze);let Xe=ee.index,at=1;if(te.wireframe===!0){if(Xe=fe.getWireframeAttribute(ee),Xe===void 0)return;at=2}const ct=ee.drawRange,Je=ee.attributes.position;let Pt=ct.start*at,Dt=(ct.start+ct.count)*at;we!==null&&(Pt=Math.max(Pt,we.start*at),Dt=Math.min(Dt,(we.start+we.count)*at)),Xe!==null?(Pt=Math.max(Pt,0),Dt=Math.min(Dt,Xe.count)):Je!=null&&(Pt=Math.max(Pt,0),Dt=Math.min(Dt,Je.count));const zt=Dt-Pt;if(zt<0||zt===1/0)return;ve.setup(j,te,We,ee,Xe);let Et,$e=Ge;if(Xe!==null&&(Et=ce.get(Xe),$e=yt,$e.setIndex(Et)),j.isMesh)te.wireframe===!0?(Te.setLineWidth(te.wireframeLinewidth*me()),$e.setMode(O.LINES)):$e.setMode(O.TRIANGLES);else if(j.isLine){let Ye=te.linewidth;Ye===void 0&&(Ye=1),Te.setLineWidth(Ye*me()),j.isLineSegments?$e.setMode(O.LINES):j.isLineLoop?$e.setMode(O.LINE_LOOP):$e.setMode(O.LINE_STRIP)}else j.isPoints?$e.setMode(O.POINTS):j.isSprite&&$e.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)$e.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))$e.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Ye=j._multiDrawStarts,Tt=j._multiDrawCounts,ft=j._multiDrawCount,un=Xe?ce.get(Xe).bytesPerElement:1,$n=Ue.get(te).currentProgram.getUniforms();for(let Bt=0;Bt<ft;Bt++)$n.setValue(O,"_gl_DrawID",Bt),$e.render(Ye[Bt]/un,Tt[Bt])}else if(j.isInstancedMesh)$e.renderInstances(Pt,zt,j.count);else if(ee.isInstancedBufferGeometry){const Ye=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Tt=Math.min(ee.instanceCount,Ye);$e.renderInstances(Pt,zt,Tt)}else $e.render(Pt,zt)};function Mt(D,X,ee){D.transparent===!0&&D.side===jn&&D.forceSinglePass===!1?(D.side=Hn,D.needsUpdate=!0,Ws(D,X,ee),D.side=vr,D.needsUpdate=!0,Ws(D,X,ee),D.side=jn):Ws(D,X,ee)}this.compile=function(D,X,ee=null){ee===null&&(ee=D),y=At.get(ee),y.init(X),E.push(y),ee.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),D!==ee&&D.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),y.setupLights();const te=new Set;return D.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const we=j.material;if(we)if(Array.isArray(we))for(let ze=0;ze<we.length;ze++){const We=we[ze];Mt(We,ee,j),te.add(We)}else Mt(we,ee,j),te.add(we)}),E.pop(),y=null,te},this.compileAsync=function(D,X,ee=null){const te=this.compile(D,X,ee);return new Promise(j=>{function we(){if(te.forEach(function(ze){Ue.get(ze).currentProgram.isReady()&&te.delete(ze)}),te.size===0){j(D);return}setTimeout(we,10)}be.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Yt=null;function pn(D){Yt&&Yt(D)}function Ki(){Ji.stop()}function yl(){Ji.start()}const Ji=new D_;Ji.setAnimationLoop(pn),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(D){Yt=D,$.setAnimationLoop(D),D===null?Ji.stop():Ji.start()},$.addEventListener("sessionstart",Ki),$.addEventListener("sessionend",yl),this.render=function(D,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(X),X=$.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,X,I),y=At.get(D,E.length),y.init(X),E.push(y),Ee.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),He.setFromProjectionMatrix(Ee),_e=this.localClippingEnabled,ie=Me.init(this.clippingPlanes,_e),M=Ne.get(D,v.length),M.init(),v.push(M),$.enabled===!0&&$.isPresenting===!0){const we=w.xr.getDepthSensingMesh();we!==null&&Vs(we,X,-1/0,w.sortObjects)}Vs(D,X,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(k,se),nt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,nt&&ut.addToRenderList(M,D),this.info.render.frame++,ie===!0&&Me.beginShadows();const ee=y.state.shadowsArray;Oe.render(ee,D,X),ie===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=M.opaque,j=M.transmissive;if(y.setupLights(),X.isArrayCamera){const we=X.cameras;if(j.length>0)for(let ze=0,We=we.length;ze<We;ze++){const Xe=we[ze];Ml(te,j,D,Xe)}nt&&ut.render(D);for(let ze=0,We=we.length;ze<We;ze++){const Xe=we[ze];Gs(M,D,Xe,Xe.viewport)}}else j.length>0&&Ml(te,j,D,X),nt&&ut.render(D),Gs(M,D,X);I!==null&&(F.updateMultisampleRenderTarget(I),F.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(w,D,X),ve.resetDefaultState(),N=-1,V=null,E.pop(),E.length>0?(y=E[E.length-1],ie===!0&&Me.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?M=v[v.length-1]:M=null};function Vs(D,X,ee,te){if(D.visible===!1)return;if(D.layers.test(X.layers)){if(D.isGroup)ee=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(X);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||He.intersectsSprite(D)){te&&tt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Ee);const ze=he.update(D),We=D.material;We.visible&&M.push(D,ze,We,ee,tt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||He.intersectsObject(D))){const ze=he.update(D),We=D.material;if(te&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),tt.copy(D.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),tt.copy(ze.boundingSphere.center)),tt.applyMatrix4(D.matrixWorld).applyMatrix4(Ee)),Array.isArray(We)){const Xe=ze.groups;for(let at=0,ct=Xe.length;at<ct;at++){const Je=Xe[at],Pt=We[Je.materialIndex];Pt&&Pt.visible&&M.push(D,ze,Pt,ee,tt.z,Je)}}else We.visible&&M.push(D,ze,We,ee,tt.z,null)}}const we=D.children;for(let ze=0,We=we.length;ze<We;ze++)Vs(we[ze],X,ee,te)}function Gs(D,X,ee,te){const j=D.opaque,we=D.transmissive,ze=D.transparent;y.setupLightsView(ee),ie===!0&&Me.setGlobalState(w.clippingPlanes,ee),te&&Te.viewport(b.copy(te)),j.length>0&&Di(j,X,ee),we.length>0&&Di(we,X,ee),ze.length>0&&Di(ze,X,ee),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ml(D,X,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[te.id]===void 0&&(y.state.transmissionRenderTarget[te.id]=new Ri(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Vo:Ci,minFilter:Gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));const we=y.state.transmissionRenderTarget[te.id],ze=te.viewport||b;we.setSize(ze.z,ze.w);const We=w.getRenderTarget();w.setRenderTarget(we),w.getClearColor(Y),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),nt&&ut.render(ee);const Xe=w.toneMapping;w.toneMapping=Xi;const at=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),y.setupLightsView(te),ie===!0&&Me.setGlobalState(w.clippingPlanes,te),Di(D,ee,te),F.updateMultisampleRenderTarget(we),F.updateRenderTargetMipmap(we),be.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Je=0,Pt=X.length;Je<Pt;Je++){const Dt=X[Je],zt=Dt.object,Et=Dt.geometry,$e=Dt.material,Ye=Dt.group;if($e.side===jn&&zt.layers.test(te.layers)){const Tt=$e.side;$e.side=Hn,$e.needsUpdate=!0,Sl(zt,ee,te,Et,$e,Ye),$e.side=Tt,$e.needsUpdate=!0,ct=!0}}ct===!0&&(F.updateMultisampleRenderTarget(we),F.updateRenderTargetMipmap(we))}w.setRenderTarget(We),w.setClearColor(Y,K),at!==void 0&&(te.viewport=at),w.toneMapping=Xe}function Di(D,X,ee){const te=X.isScene===!0?X.overrideMaterial:null;for(let j=0,we=D.length;j<we;j++){const ze=D[j],We=ze.object,Xe=ze.geometry,at=te===null?ze.material:te,ct=ze.group;We.layers.test(ee.layers)&&Sl(We,X,ee,Xe,at,ct)}}function Sl(D,X,ee,te,j,we){D.onBeforeRender(w,X,ee,te,j,we),D.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),j.onBeforeRender(w,X,ee,te,D,we),j.transparent===!0&&j.side===jn&&j.forceSinglePass===!1?(j.side=Hn,j.needsUpdate=!0,w.renderBufferDirect(ee,X,te,j,D,we),j.side=vr,j.needsUpdate=!0,w.renderBufferDirect(ee,X,te,j,D,we),j.side=jn):w.renderBufferDirect(ee,X,te,j,D,we),D.onAfterRender(w,X,ee,te,j,we)}function Ws(D,X,ee){X.isScene!==!0&&(X=lt);const te=Ue.get(D),j=y.state.lights,we=y.state.shadowsArray,ze=j.state.version,We=je.getParameters(D,j.state,we,X,ee),Xe=je.getProgramCacheKey(We);let at=te.programs;te.environment=D.isMeshStandardMaterial?X.environment:null,te.fog=X.fog,te.envMap=(D.isMeshStandardMaterial?J:P).get(D.envMap||te.environment),te.envMapRotation=te.environment!==null&&D.envMap===null?X.environmentRotation:D.envMapRotation,at===void 0&&(D.addEventListener("dispose",wt),at=new Map,te.programs=at);let ct=at.get(Xe);if(ct!==void 0){if(te.currentProgram===ct&&te.lightsStateVersion===ze)return El(D,We),ct}else We.uniforms=je.getUniforms(D),D.onBeforeCompile(We,w),ct=je.acquireProgram(We,Xe),at.set(Xe,ct),te.uniforms=We.uniforms;const Je=te.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Je.clippingPlanes=Me.uniform),El(D,We),te.needsLights=Hh(D),te.lightsStateVersion=ze,te.needsLights&&(Je.ambientLightColor.value=j.state.ambient,Je.lightProbe.value=j.state.probe,Je.directionalLights.value=j.state.directional,Je.directionalLightShadows.value=j.state.directionalShadow,Je.spotLights.value=j.state.spot,Je.spotLightShadows.value=j.state.spotShadow,Je.rectAreaLights.value=j.state.rectArea,Je.ltc_1.value=j.state.rectAreaLTC1,Je.ltc_2.value=j.state.rectAreaLTC2,Je.pointLights.value=j.state.point,Je.pointLightShadows.value=j.state.pointShadow,Je.hemisphereLights.value=j.state.hemi,Je.directionalShadowMap.value=j.state.directionalShadowMap,Je.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Je.spotShadowMap.value=j.state.spotShadowMap,Je.spotLightMatrix.value=j.state.spotLightMatrix,Je.spotLightMap.value=j.state.spotLightMap,Je.pointShadowMap.value=j.state.pointShadowMap,Je.pointShadowMatrix.value=j.state.pointShadowMatrix),te.currentProgram=ct,te.uniformsList=null,ct}function wl(D){if(D.uniformsList===null){const X=D.currentProgram.getUniforms();D.uniformsList=pu.seqWithValue(X.seq,D.uniforms)}return D.uniformsList}function El(D,X){const ee=Ue.get(D);ee.outputColorSpace=X.outputColorSpace,ee.batching=X.batching,ee.batchingColor=X.batchingColor,ee.instancing=X.instancing,ee.instancingColor=X.instancingColor,ee.instancingMorph=X.instancingMorph,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphColors=X.morphColors,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents,ee.toneMapping=X.toneMapping}function Bh(D,X,ee,te,j){X.isScene!==!0&&(X=lt),F.resetTextureUnits();const we=X.fog,ze=te.isMeshStandardMaterial?X.environment:null,We=I===null?w.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Yi,Xe=(te.isMeshStandardMaterial?J:P).get(te.envMap||ze),at=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ct=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Je=!!ee.morphAttributes.position,Pt=!!ee.morphAttributes.normal,Dt=!!ee.morphAttributes.color;let zt=Xi;te.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(zt=w.toneMapping);const Et=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,$e=Et!==void 0?Et.length:0,Ye=Ue.get(te),Tt=y.state.lights;if(ie===!0&&(_e===!0||D!==V)){const Dn=D===V&&te.id===N;Me.setState(te,D,Dn)}let ft=!1;te.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Tt.state.version||Ye.outputColorSpace!==We||j.isBatchedMesh&&Ye.batching===!1||!j.isBatchedMesh&&Ye.batching===!0||j.isBatchedMesh&&Ye.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ye.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ye.instancing===!1||!j.isInstancedMesh&&Ye.instancing===!0||j.isSkinnedMesh&&Ye.skinning===!1||!j.isSkinnedMesh&&Ye.skinning===!0||j.isInstancedMesh&&Ye.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ye.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ye.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ye.instancingMorph===!1&&j.morphTexture!==null||Ye.envMap!==Xe||te.fog===!0&&Ye.fog!==we||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Me.numPlanes||Ye.numIntersection!==Me.numIntersection)||Ye.vertexAlphas!==at||Ye.vertexTangents!==ct||Ye.morphTargets!==Je||Ye.morphNormals!==Pt||Ye.morphColors!==Dt||Ye.toneMapping!==zt||Ye.morphTargetsCount!==$e)&&(ft=!0):(ft=!0,Ye.__version=te.version);let un=Ye.currentProgram;ft===!0&&(un=Ws(te,X,j));let $n=!1,Bt=!1,Mr=!1;const Xt=un.getUniforms(),xi=Ye.uniforms;if(Te.useProgram(un.program)&&($n=!0,Bt=!0,Mr=!0),te.id!==N&&(N=te.id,Bt=!0),$n||V!==D){ye.reverseDepthBuffer?(Pe.copy(D.projectionMatrix),QM(Pe),$M(Pe),Xt.setValue(O,"projectionMatrix",Pe)):Xt.setValue(O,"projectionMatrix",D.projectionMatrix),Xt.setValue(O,"viewMatrix",D.matrixWorldInverse);const Dn=Xt.map.cameraPosition;Dn!==void 0&&Dn.setValue(O,ot.setFromMatrixPosition(D.matrixWorld)),ye.logarithmicDepthBuffer&&Xt.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Xt.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),V!==D&&(V=D,Bt=!0,Mr=!0)}if(j.isSkinnedMesh){Xt.setOptional(O,j,"bindMatrix"),Xt.setOptional(O,j,"bindMatrixInverse");const Dn=j.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Xt.setValue(O,"boneTexture",Dn.boneTexture,F))}j.isBatchedMesh&&(Xt.setOptional(O,j,"batchingTexture"),Xt.setValue(O,"batchingTexture",j._matricesTexture,F),Xt.setOptional(O,j,"batchingIdTexture"),Xt.setValue(O,"batchingIdTexture",j._indirectTexture,F),Xt.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&Xt.setValue(O,"batchingColorTexture",j._colorsTexture,F));const Sr=ee.morphAttributes;if((Sr.position!==void 0||Sr.normal!==void 0||Sr.color!==void 0)&&ht.update(j,ee,un),(Bt||Ye.receiveShadow!==j.receiveShadow)&&(Ye.receiveShadow=j.receiveShadow,Xt.setValue(O,"receiveShadow",j.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(xi.envMap.value=Xe,xi.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&X.environment!==null&&(xi.envMapIntensity.value=X.environmentIntensity),Bt&&(Xt.setValue(O,"toneMappingExposure",w.toneMappingExposure),Ye.needsLights&&kh(xi,Mr),we&&te.fog===!0&&Ce.refreshFogUniforms(xi,we),Ce.refreshMaterialUniforms(xi,te,ge,Z,y.state.transmissionRenderTarget[D.id]),pu.upload(O,wl(Ye),xi,F)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(pu.upload(O,wl(Ye),xi,F),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Xt.setValue(O,"center",j.center),Xt.setValue(O,"modelViewMatrix",j.modelViewMatrix),Xt.setValue(O,"normalMatrix",j.normalMatrix),Xt.setValue(O,"modelMatrix",j.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const Dn=te.uniformsGroups;for(let Un=0,Vh=Dn.length;Un<Vh;Un++){const bl=Dn[Un];B.update(bl,un),B.bind(bl,un)}}return un}function kh(D,X){D.ambientLightColor.needsUpdate=X,D.lightProbe.needsUpdate=X,D.directionalLights.needsUpdate=X,D.directionalLightShadows.needsUpdate=X,D.pointLights.needsUpdate=X,D.pointLightShadows.needsUpdate=X,D.spotLights.needsUpdate=X,D.spotLightShadows.needsUpdate=X,D.rectAreaLights.needsUpdate=X,D.hemisphereLights.needsUpdate=X}function Hh(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,X,ee){Ue.get(D.texture).__webglTexture=X,Ue.get(D.depthTexture).__webglTexture=ee;const te=Ue.get(D);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=ee===void 0,te.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,X){const ee=Ue.get(D);ee.__webglFramebuffer=X,ee.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(D,X=0,ee=0){I=D,L=X,R=ee;let te=!0,j=null,we=!1,ze=!1;if(D){const Xe=Ue.get(D);if(Xe.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(O.FRAMEBUFFER,null),te=!1;else if(Xe.__webglFramebuffer===void 0)F.setupRenderTarget(D);else if(Xe.__hasExternalTextures)F.rebindTextures(D,Ue.get(D.texture).__webglTexture,Ue.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Je=D.depthTexture;if(Xe.__boundDepthTexture!==Je){if(Je!==null&&Ue.has(Je)&&(D.width!==Je.image.width||D.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(D)}}const at=D.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(ze=!0);const ct=Ue.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ct[X])?j=ct[X][ee]:j=ct[X],we=!0):D.samples>0&&F.useMultisampledRTT(D)===!1?j=Ue.get(D).__webglMultisampledFramebuffer:Array.isArray(ct)?j=ct[ee]:j=ct,b.copy(D.viewport),C.copy(D.scissor),W=D.scissorTest}else b.copy(ne).multiplyScalar(ge).floor(),C.copy(le).multiplyScalar(ge).floor(),W=De;if(Te.bindFramebuffer(O.FRAMEBUFFER,j)&&te&&Te.drawBuffers(D,j),Te.viewport(b),Te.scissor(C),Te.setScissorTest(W),we){const Xe=Ue.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,Xe.__webglTexture,ee)}else if(ze){const Xe=Ue.get(D.texture),at=X||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.__webglTexture,ee||0,at)}N=-1},this.readRenderTargetPixels=function(D,X,ee,te,j,we,ze){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ue.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ze!==void 0&&(We=We[ze]),We){Te.bindFramebuffer(O.FRAMEBUFFER,We);try{const Xe=D.texture,at=Xe.format,ct=Xe.type;if(!ye.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=D.width-te&&ee>=0&&ee<=D.height-j&&O.readPixels(X,ee,te,j,H.convert(at),H.convert(ct),we)}finally{const Xe=I!==null?Ue.get(I).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(D,X,ee,te,j,we,ze){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ue.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ze!==void 0&&(We=We[ze]),We){const Xe=D.texture,at=Xe.format,ct=Xe.type;if(!ye.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=D.width-te&&ee>=0&&ee<=D.height-j){Te.bindFramebuffer(O.FRAMEBUFFER,We);const Je=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Je),O.bufferData(O.PIXEL_PACK_BUFFER,we.byteLength,O.STREAM_READ),O.readPixels(X,ee,te,j,H.convert(at),H.convert(ct),0);const Pt=I!==null?Ue.get(I).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,Pt);const Dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await JM(O,Dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Je),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,we),O.deleteBuffer(Je),O.deleteSync(Dt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,X=null,ee=0){D.isTexture!==!0&&(du("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,D=arguments[1]);const te=Math.pow(2,-ee),j=Math.floor(D.image.width*te),we=Math.floor(D.image.height*te),ze=X!==null?X.x:0,We=X!==null?X.y:0;F.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,ee,0,0,ze,We,j,we),Te.unbindTexture()},this.copyTextureToTexture=function(D,X,ee=null,te=null,j=0){D.isTexture!==!0&&(du("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,D=arguments[1],X=arguments[2],j=arguments[3]||0,ee=null);let we,ze,We,Xe,at,ct;ee!==null?(we=ee.max.x-ee.min.x,ze=ee.max.y-ee.min.y,We=ee.min.x,Xe=ee.min.y):(we=D.image.width,ze=D.image.height,We=0,Xe=0),te!==null?(at=te.x,ct=te.y):(at=0,ct=0);const Je=H.convert(X.format),Pt=H.convert(X.type);F.setTexture2D(X,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);const Dt=O.getParameter(O.UNPACK_ROW_LENGTH),zt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Et=O.getParameter(O.UNPACK_SKIP_PIXELS),$e=O.getParameter(O.UNPACK_SKIP_ROWS),Ye=O.getParameter(O.UNPACK_SKIP_IMAGES),Tt=D.isCompressedTexture?D.mipmaps[j]:D.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,Tt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,We),O.pixelStorei(O.UNPACK_SKIP_ROWS,Xe),D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,j,at,ct,we,ze,Je,Pt,Tt.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,j,at,ct,Tt.width,Tt.height,Je,Tt.data):O.texSubImage2D(O.TEXTURE_2D,j,at,ct,we,ze,Je,Pt,Tt),O.pixelStorei(O.UNPACK_ROW_LENGTH,Dt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,zt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Et),O.pixelStorei(O.UNPACK_SKIP_ROWS,$e),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ye),j===0&&X.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),Te.unbindTexture()},this.copyTextureToTexture3D=function(D,X,ee=null,te=null,j=0){D.isTexture!==!0&&(du("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,te=arguments[1]||null,D=arguments[2],X=arguments[3],j=arguments[4]||0);let we,ze,We,Xe,at,ct,Je,Pt,Dt;const zt=D.isCompressedTexture?D.mipmaps[j]:D.image;ee!==null?(we=ee.max.x-ee.min.x,ze=ee.max.y-ee.min.y,We=ee.max.z-ee.min.z,Xe=ee.min.x,at=ee.min.y,ct=ee.min.z):(we=zt.width,ze=zt.height,We=zt.depth,Xe=0,at=0,ct=0),te!==null?(Je=te.x,Pt=te.y,Dt=te.z):(Je=0,Pt=0,Dt=0);const Et=H.convert(X.format),$e=H.convert(X.type);let Ye;if(X.isData3DTexture)F.setTexture3D(X,0),Ye=O.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)F.setTexture2DArray(X,0),Ye=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);const Tt=O.getParameter(O.UNPACK_ROW_LENGTH),ft=O.getParameter(O.UNPACK_IMAGE_HEIGHT),un=O.getParameter(O.UNPACK_SKIP_PIXELS),$n=O.getParameter(O.UNPACK_SKIP_ROWS),Bt=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,zt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,zt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Xe),O.pixelStorei(O.UNPACK_SKIP_ROWS,at),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ct),D.isDataTexture||D.isData3DTexture?O.texSubImage3D(Ye,j,Je,Pt,Dt,we,ze,We,Et,$e,zt.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(Ye,j,Je,Pt,Dt,we,ze,We,Et,zt.data):O.texSubImage3D(Ye,j,Je,Pt,Dt,we,ze,We,Et,$e,zt),O.pixelStorei(O.UNPACK_ROW_LENGTH,Tt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),O.pixelStorei(O.UNPACK_SKIP_PIXELS,un),O.pixelStorei(O.UNPACK_SKIP_ROWS,$n),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Bt),j===0&&X.generateMipmaps&&O.generateMipmap(Ye),Te.unbindTexture()},this.initRenderTarget=function(D){Ue.get(D).__webglFramebuffer===void 0&&F.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?F.setTextureCube(D,0):D.isData3DTexture?F.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?F.setTexture2DArray(D,0):F.setTexture2D(D,0),Te.unbindTexture()},this.resetState=function(){L=0,R=0,I=null,Te.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===vh?"display-p3":"srgb",t.unpackColorSpace=Ot.workingColorSpace===ll?"display-p3":"srgb"}}class yh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new yh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Mh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new Mh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}let Fp=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};class Sh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Za,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const On=new U;class Ns{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ns(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Op extends Ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let vo;const ga=new U,_o=new U,xo=new U,yo=new ue,va=new ue,H_=new st,zc=new U,_a=new U,Bc=new U,E0=new ue,Sd=new ue,b0=new ue;class V_ extends Ct{constructor(e=new Op){if(super(),this.isSprite=!0,this.type="Sprite",vo===void 0){vo=new xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sh(t,5);vo.setIndex([0,1,2,0,2,3]),vo.setAttribute("position",new Ns(n,3,0,!1)),vo.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=vo,this.material=e,this.center=new ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_o.setFromMatrixScale(this.matrixWorld),H_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_o.multiplyScalar(-xo.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;kc(zc.set(-.5,-.5,0),xo,a,_o,i,s),kc(_a.set(.5,-.5,0),xo,a,_o,i,s),kc(Bc.set(.5,.5,0),xo,a,_o,i,s),E0.set(0,0),Sd.set(1,0),b0.set(1,1);let c=e.ray.intersectTriangle(zc,_a,Bc,!1,ga);if(c===null&&(kc(_a.set(-.5,.5,0),xo,a,_o,i,s),Sd.set(0,1),c=e.ray.intersectTriangle(zc,Bc,_a,!1,ga),c===null))return;const u=e.ray.origin.distanceTo(ga);u<e.near||u>e.far||t.push({distance:u,point:ga.clone(),uv:Zn.getInterpolation(ga,zc,_a,Bc,E0,Sd,b0,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function kc(r,e,t,n,i,s){yo.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(va.x=s*yo.x-i*yo.y,va.y=i*yo.x+s*yo.y):va.copy(yo),r.copy(e),r.x+=va.x,r.y+=va.y,r.applyMatrix4(H_)}const Hc=new U,A0=new U;class G_ extends Ct{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,i=t.length;n<i;n++){const s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const i=this.levels;let s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Hc.setFromMatrixPosition(this.matrixWorld);const i=e.ray.origin.distanceTo(Hc);this.getObjectForDistance(i).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){Hc.setFromMatrixPosition(e.matrixWorld),A0.setFromMatrixPosition(this.matrixWorld);const n=Hc.distanceTo(A0)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let i=0,s=n.length;i<s;i++){const a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}}const T0=new U,C0=new Lt,R0=new Lt,dA=new U,P0=new st,Vc=new U,wd=new In,I0=new st,Ed=new Os;class W_ extends cn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zd,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vc),this.boundingBox.expandByPoint(Vc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vc),this.boundingSphere.expandByPoint(Vc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wd.copy(this.boundingSphere),wd.applyMatrix4(i),e.ray.intersectsSphere(wd)!==!1&&(I0.copy(i).invert(),Ed.copy(e.ray).applyMatrix4(I0),!(this.boundingBox!==null&&Ed.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ed)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===u_?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;C0.fromBufferAttribute(i.attributes.skinIndex,e),R0.fromBufferAttribute(i.attributes.skinWeight,e),T0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=R0.getComponent(s);if(a!==0){const c=C0.getComponent(s);P0.multiplyMatrices(n.bones[c].matrixWorld,n.boneInverses[c]),t.addScaledVector(dA.copy(T0).applyMatrix4(P0),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class zp extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ti extends $t{constructor(e=null,t=1,n=1,i,s,a,c,u,h=yn,f=yn,d,m){super(null,a,c,u,h,f,i,s,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const L0=new st,pA=new st;class wh{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const c=e[s]?e[s].matrixWorld:pA;L0.multiplyMatrices(c,t[s]),L0.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new wh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ti(t,e,e,Pn,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new zp),this.bones.push(a),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const c=n[i];e.boneInverses.push(c.toArray())}return e}}class zo extends dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Mo=new st,D0=new st,Gc=[],U0=new Vn,mA=new st,xa=new cn,ya=new In;class X_ extends cn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mA)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mo),U0.copy(e.boundingBox).applyMatrix4(Mo),this.boundingBox.union(U0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mo),ya.copy(e.boundingSphere).applyMatrix4(Mo),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let c=0;c<n.length;c++)n[c]=i[a+c]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Mo),D0.multiplyMatrices(n,Mo),xa.matrixWorld=D0,xa.raycast(e,Gc);for(let a=0,c=Gc.length;a<c;a++){const u=Gc[a];u.instanceId=s,u.object=this,t.push(u)}Gc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(i*this.count),i,this.count,dh,Kn));const s=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const c=this.geometry.morphTargetsRelative?1:1-a,u=i*e;s[u]=c,s.set(n,u+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}function gA(r,e){return r.z-e.z}function vA(r,e){return e.z-r.z}class _A{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n){const i=this.pool,s=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});const a=i[this.index];s.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t,a.index=n}reset(){this.list.length=0,this.index=0}}const Or=new st,bd=new st,xA=new st,yA=new ke(1,1,1),N0=new st,Ad=new hl,Wc=new Vn,hs=new In,Ma=new U,F0=new U,MA=new U,Td=new _A,Cn=new cn,Xc=[];function SA(r,e,t=0){const n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){const i=r.count;for(let s=0;s<i;s++)for(let a=0;a<n;a++)e.setComponent(s+t,a,r.getComponent(s,a))}else e.array.set(r.array,t*n);e.needsUpdate=!0}class q_ extends cn{get maxInstanceCount(){return this._maxInstanceCount}constructor(e,t,n=t*2,i){super(new xt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawInfo=[],this._availableInstanceIds=[],this._drawRanges=[],this._reservedRanges=[],this._bounds=[],this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._visibilityChanged=!0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),n=new Ti(t,e,e,Pn,Kn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),n=new Ti(t,e,e,al,xr);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),n=new Ti(t,e,e,Pn,Kn);n.colorSpace=Ot.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){const t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const s in e.attributes){const a=e.getAttribute(s),{array:c,itemSize:u,normalized:h}=a,f=new c.constructor(n*u),d=new dt(f,u,h);t.setAttribute(s,d)}if(e.getIndex()!==null){const s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new dt(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in t.attributes){if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);const e=this.boundingBox,t=this._drawInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const s=t[n].geometryIndex;this.getMatrixAt(n,Or),this.getBoundingBoxAt(s,Wc).applyMatrix4(Or),e.union(Wc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);const e=this.boundingSphere,t=this._drawInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const s=t[n].geometryIndex;this.getMatrixAt(n,Or),this.getBoundingSphereAt(s,hs).applyMatrix4(Or),e.union(hs)}}addInstance(e){if(this._drawInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:e};let i=null;this._availableInstanceIds.length>0?(i=this._availableInstanceIds.pop(),this._drawInfo[i]=n):(i=this._drawInfo.length,this._drawInfo.push(n));const s=this._matricesTexture,a=s.image.data;xA.toArray(a,i*16),s.needsUpdate=!0;const c=this._colorsTexture;return c&&(yA.toArray(c.image.data,i*4),c.needsUpdate=!0),i}addGeometry(e,t=-1,n=-1){if(this._initializeGeometry(e),this._validateGeometry(e),this._drawInfo.length>=this._maxInstanceCount)throw new Error("BatchedMesh: Maximum item count reached.");const i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1};let s=null;const a=this._reservedRanges,c=this._drawRanges,u=this._bounds;this._geometryCount!==0&&(s=a[a.length-1]),t===-1?i.vertexCount=e.getAttribute("position").count:i.vertexCount=t,s===null?i.vertexStart=0:i.vertexStart=s.vertexStart+s.vertexCount;const h=e.getIndex(),f=h!==null;if(f&&(n===-1?i.indexCount=h.count:i.indexCount=n,s===null?i.indexStart=0:i.indexStart=s.indexStart+s.indexCount),i.indexStart!==-1&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");const d=this._geometryCount;return this._geometryCount++,a.push(i),c.push({start:f?i.indexStart:i.vertexStart,count:-1}),u.push({boxInitialized:!1,box:new Vn,sphereInitialized:!1,sphere:new In}),this.setGeometryAt(d,e),d}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),a=t.getIndex(),c=this._reservedRanges[e];if(i&&a.count>c.indexCount||t.attributes.position.count>c.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const u=c.vertexStart,h=c.vertexCount;for(const g in n.attributes){const _=t.getAttribute(g),M=n.getAttribute(g);SA(_,M,u);const y=_.itemSize;for(let v=_.count,E=h;v<E;v++){const w=u+v;for(let T=0;T<y;T++)M.setComponent(w,T,0)}M.needsUpdate=!0,M.addUpdateRange(u*y,h*y)}if(i){const g=c.indexStart;for(let _=0;_<a.count;_++)s.setX(g+_,u+a.getX(_));for(let _=a.count,M=c.indexCount;_<M;_++)s.setX(g+_,u);s.needsUpdate=!0,s.addUpdateRange(g,c.indexCount)}const f=this._bounds[e];t.boundingBox!==null?(f.box.copy(t.boundingBox),f.boxInitialized=!0):f.boxInitialized=!1,t.boundingSphere!==null?(f.sphere.copy(t.boundingSphere),f.sphereInitialized=!0):f.sphereInitialized=!1;const d=this._drawRanges[e],m=t.getAttribute("position");return d.count=i?a.count:m.count,this._visibilityChanged=!0,e}deleteInstance(e){const t=this._drawInfo;return e>=t.length||t[e].active===!1?this:(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this)}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const n=this._bounds[e],i=n.box,s=this.geometry;if(n.boxInitialized===!1){i.makeEmpty();const a=s.index,c=s.attributes.position,u=this._drawRanges[e];for(let h=u.start,f=u.start+u.count;h<f;h++){let d=h;a&&(d=a.getX(d)),i.expandByPoint(Ma.fromBufferAttribute(c,d))}n.boxInitialized=!0}return t.copy(i),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const n=this._bounds[e],i=n.sphere,s=this.geometry;if(n.sphereInitialized===!1){i.makeEmpty(),this.getBoundingBoxAt(e,Wc),Wc.getCenter(i.center);const a=s.index,c=s.attributes.position,u=this._drawRanges[e];let h=0;for(let f=u.start,d=u.start+u.count;f<d;f++){let m=f;a&&(m=a.getX(m)),Ma.fromBufferAttribute(c,m),h=Math.max(h,i.center.distanceToSquared(Ma))}i.radius=Math.sqrt(h),n.sphereInitialized=!0}return t.copy(i),t}setMatrixAt(e,t){const n=this._drawInfo,i=this._matricesTexture,s=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?this:(t.toArray(s,e*16),i.needsUpdate=!0,this)}getMatrixAt(e,t){const n=this._drawInfo,i=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?null:t.fromArray(i,e*16)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();const n=this._colorsTexture,i=this._colorsTexture.image.data,s=this._drawInfo;return e>=s.length||s[e].active===!1?this:(t.toArray(i,e*4),n.needsUpdate=!0,this)}getColorAt(e,t){const n=this._colorsTexture.image.data,i=this._drawInfo;return e>=i.length||i[e].active===!1?null:t.fromArray(n,e*4)}setVisibleAt(e,t){const n=this._drawInfo;return e>=n.length||n[e].active===!1||n[e].visible===t?this:(n[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){const t=this._drawInfo;return e>=t.length||t[e].active===!1?!1:t[e].visible}setGeometryIdAt(e,t){const n=this._drawInfo;return e>=n.length||n[e].active===!1||t<0||t>=this._geometryCount?null:(n[e].geometryIndex=t,this)}getGeometryIdAt(e){const t=this._drawInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;const n=this._drawRanges[e];return t.start=n.start,t.count=n.count,t}raycast(e,t){const n=this._drawInfo,i=this._drawRanges,s=this.matrixWorld,a=this.geometry;Cn.material=this.material,Cn.geometry.index=a.index,Cn.geometry.attributes=a.attributes,Cn.geometry.boundingBox===null&&(Cn.geometry.boundingBox=new Vn),Cn.geometry.boundingSphere===null&&(Cn.geometry.boundingSphere=new In);for(let c=0,u=n.length;c<u;c++){if(!n[c].visible||!n[c].active)continue;const h=n[c].geometryIndex,f=i[h];Cn.geometry.setDrawRange(f.start,f.count),this.getMatrixAt(c,Cn.matrixWorld).premultiply(s),this.getBoundingBoxAt(h,Cn.geometry.boundingBox),this.getBoundingSphereAt(h,Cn.geometry.boundingSphere),Cn.raycast(e,Xc);for(let d=0,m=Xc.length;d<m;d++){const g=Xc[d];g.object=this,g.batchId=c,t.push(g)}Xc.length=0}Cn.material=null,Cn.geometry.index=null,Cn.geometry.attributes={},Cn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._drawRanges=e._drawRanges.map(t=>({...t})),this._reservedRanges=e._reservedRanges.map(t=>({...t})),this._drawInfo=e._drawInfo.map(t=>({...t})),this._bounds=e._bounds.map(t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const a=i.getIndex(),c=a===null?1:a.array.BYTES_PER_ELEMENT,u=this._drawInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,d=this._drawRanges,m=this.perObjectFrustumCulled,g=this._indirectTexture,_=g.image.data;m&&(N0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Ad.setFromProjectionMatrix(N0,e.coordinateSystem));let M=0;if(this.sortObjects){bd.copy(this.matrixWorld).invert(),Ma.setFromMatrixPosition(n.matrixWorld).applyMatrix4(bd),F0.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(bd);for(let E=0,w=u.length;E<w;E++)if(u[E].visible&&u[E].active){const T=u[E].geometryIndex;this.getMatrixAt(E,Or),this.getBoundingSphereAt(T,hs).applyMatrix4(Or);let L=!1;if(m&&(L=!Ad.intersectsSphere(hs)),!L){const R=MA.subVectors(hs.center,Ma).dot(F0);Td.push(d[T],R,E)}}const y=Td.list,v=this.customSort;v===null?y.sort(s.transparent?vA:gA):v.call(this,y,n);for(let E=0,w=y.length;E<w;E++){const T=y[E];h[M]=T.start*c,f[M]=T.count,_[M]=T.index,M++}Td.reset()}else for(let y=0,v=u.length;y<v;y++)if(u[y].visible&&u[y].active){const E=u[y].geometryIndex;let w=!1;if(m&&(this.getMatrixAt(y,Or),this.getBoundingSphereAt(E,hs).applyMatrix4(Or),w=!Ad.intersectsSphere(hs)),!w){const T=d[E];h[M]=T.start*c,f[M]=T.count,_[M]=y,M++}}g.needsUpdate=!0,this._multiDrawCount=M,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,a){this.onBeforeRender(e,null,i,s,a)}}class Gn extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const eh=new U,th=new U,O0=new st,Sa=new Os,qc=new In,Cd=new U,z0=new U;class Vr extends Ct{constructor(e=new xt,t=new Gn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)eh.fromBufferAttribute(t,i-1),th.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=eh.distanceTo(th);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(i),qc.radius+=s,e.ray.intersectsSphere(qc)===!1)return;O0.copy(i).invert(),Sa.copy(e.ray).applyMatrix4(O0);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,h=this.isLineSegments?2:1,f=n.index,m=n.attributes.position;if(f!==null){const g=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let M=g,y=_-1;M<y;M+=h){const v=f.getX(M),E=f.getX(M+1),w=Yc(this,e,Sa,u,v,E);w&&t.push(w)}if(this.isLineLoop){const M=f.getX(_-1),y=f.getX(g),v=Yc(this,e,Sa,u,M,y);v&&t.push(v)}}else{const g=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let M=g,y=_-1;M<y;M+=h){const v=Yc(this,e,Sa,u,M,M+1);v&&t.push(v)}if(this.isLineLoop){const M=Yc(this,e,Sa,u,_-1,g);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const c=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function Yc(r,e,t,n,i,s){const a=r.geometry.attributes.position;if(eh.fromBufferAttribute(a,i),th.fromBufferAttribute(a,s),t.distanceSqToSegment(eh,th,Cd,z0)>n)return;Cd.applyMatrix4(r.matrixWorld);const u=e.ray.origin.distanceTo(Cd);if(!(u<e.near||u>e.far))return{distance:u,point:z0.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const B0=new U,k0=new U;class Zi extends Vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)B0.fromBufferAttribute(t,i),k0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+B0.distanceTo(k0);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Y_ extends Vr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Bp extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const H0=new st,tp=new Os,jc=new In,Zc=new U;class j_ extends Ct{constructor(e=new xt,t=new Bp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jc.copy(n.boundingSphere),jc.applyMatrix4(i),jc.radius+=s,e.ray.intersectsSphere(jc)===!1)return;H0.copy(i).invert(),tp.copy(e.ray).applyMatrix4(H0);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,h=n.index,d=n.attributes.position;if(h!==null){const m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=m,M=g;_<M;_++){const y=h.getX(_);Zc.fromBufferAttribute(d,y),V0(Zc,y,u,i,e,t,this)}}else{const m=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=m,M=g;_<M;_++)Zc.fromBufferAttribute(d,_),V0(Zc,_,u,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const c=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function V0(r,e,t,n,i,s,a){const c=tp.distanceSqToPoint(r);if(c<t){const u=new U;tp.closestPointToPoint(r,u),u.applyMatrix4(n);const h=i.ray.origin.distanceTo(u);if(h<i.near||h>i.far)return;s.push({distance:h,distanceToRay:Math.sqrt(c),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class wA extends $t{constructor(e,t,n,i,s,a,c,u,h){super(e,t,n,i,s,a,c,u,h),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:ln,this.magFilter=s!==void 0?s:ln,this.generateMipmaps=!1;const f=this;function d(){f.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class EA extends $t{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=yn,this.minFilter=yn,this.generateMipmaps=!1,this.needsUpdate=!0}}class Eh extends $t{constructor(e,t,n,i,s,a,c,u,h,f,d,m){super(null,a,c,u,h,f,i,s,d,m),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class bA extends Eh{constructor(e,t,n,i,s,a){super(e,t,n,s,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=vi,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class AA extends Eh{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,_r),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class np extends $t{constructor(e,t,n,i,s,a,c,u,h){super(e,t,n,i,s,a,c,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let c=0,u=s-1,h;for(;c<=u;)if(i=Math.floor(c+(u-c)/2),h=n[i]-a,h<0)c=i+1;else if(h>0)u=i-1;else{u=i;break}if(i=u,n[i]===a)return i/(s-1);const f=n[i],m=n[i+1]-f,g=(a-f)/m;return(i+g)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),c=this.getPoint(s),u=t||(a.isVector2?new ue:new U);return u.copy(c).sub(a).normalize(),u}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new U,i=[],s=[],a=[],c=new U,u=new st;for(let g=0;g<=e;g++){const _=g/e;i[g]=this.getTangentAt(_,new U)}s[0]=new U,a[0]=new U;let h=Number.MAX_VALUE;const f=Math.abs(i[0].x),d=Math.abs(i[0].y),m=Math.abs(i[0].z);f<=h&&(h=f,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),m<=h&&n.set(0,0,1),c.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],c),a[0].crossVectors(i[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),a[g]=a[g-1].clone(),c.crossVectors(i[g-1],i[g]),c.length()>Number.EPSILON){c.normalize();const _=Math.acos(Qt(i[g-1].dot(i[g]),-1,1));s[g].applyMatrix4(u.makeRotationAxis(c,_))}a[g].crossVectors(i[g],s[g])}if(t===!0){let g=Math.acos(Qt(s[0].dot(s[e]),-1,1));g/=e,i[0].dot(c.crossVectors(s[0],s[e]))>0&&(g=-g);for(let _=1;_<=e;_++)s[_].applyMatrix4(u.makeRotationAxis(i[_],g*_)),a[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class bh extends Ii{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=c,this.aRotation=u}getPoint(e,t=new ue){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const c=this.aStartAngle+e*s;let u=this.aX+this.xRadius*Math.cos(c),h=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=u-this.aX,g=h-this.aY;u=m*f-g*d+this.aX,h=m*d+g*f+this.aY}return n.set(u,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Z_ extends bh{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function kp(){let r=0,e=0,t=0,n=0;function i(s,a,c,u){r=s,e=c,t=-3*s+3*a-2*c-u,n=2*s-2*a+c+u}return{initCatmullRom:function(s,a,c,u,h){i(a,c,h*(c-s),h*(u-a))},initNonuniformCatmullRom:function(s,a,c,u,h,f,d){let m=(a-s)/h-(c-s)/(h+f)+(c-a)/f,g=(c-a)/f-(u-a)/(f+d)+(u-c)/d;m*=f,g*=f,i(a,c,m,g)},calc:function(s){const a=s*s,c=a*s;return r+e*s+t*a+n*c}}}const Kc=new U,Rd=new kp,Pd=new kp,Id=new kp;class K_ extends Ii{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let c=Math.floor(a),u=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:u===0&&c===s-1&&(c=s-2,u=1);let h,f;this.closed||c>0?h=i[(c-1)%s]:(Kc.subVectors(i[0],i[1]).add(i[0]),h=Kc);const d=i[c%s],m=i[(c+1)%s];if(this.closed||c+2<s?f=i[(c+2)%s]:(Kc.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=Kc),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let _=Math.pow(h.distanceToSquared(d),g),M=Math.pow(d.distanceToSquared(m),g),y=Math.pow(m.distanceToSquared(f),g);M<1e-4&&(M=1),_<1e-4&&(_=M),y<1e-4&&(y=M),Rd.initNonuniformCatmullRom(h.x,d.x,m.x,f.x,_,M,y),Pd.initNonuniformCatmullRom(h.y,d.y,m.y,f.y,_,M,y),Id.initNonuniformCatmullRom(h.z,d.z,m.z,f.z,_,M,y)}else this.curveType==="catmullrom"&&(Rd.initCatmullRom(h.x,d.x,m.x,f.x,this.tension),Pd.initCatmullRom(h.y,d.y,m.y,f.y,this.tension),Id.initCatmullRom(h.z,d.z,m.z,f.z,this.tension));return n.set(Rd.calc(u),Pd.calc(u),Id.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function G0(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,c=r*r,u=r*c;return(2*t-2*n+s+a)*u+(-3*t+3*n-2*s-a)*c+s*r+t}function TA(r,e){const t=1-r;return t*t*e}function CA(r,e){return 2*(1-r)*r*e}function RA(r,e){return r*r*e}function Fa(r,e,t,n){return TA(r,e)+CA(r,t)+RA(r,n)}function PA(r,e){const t=1-r;return t*t*t*e}function IA(r,e){const t=1-r;return 3*t*t*r*e}function LA(r,e){return 3*(1-r)*r*r*e}function DA(r,e){return r*r*r*e}function Oa(r,e,t,n,i){return PA(r,e)+IA(r,t)+LA(r,n)+DA(r,i)}class Hp extends Ii{constructor(e=new ue,t=new ue,n=new ue,i=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ue){const n=t,i=this.v0,s=this.v1,a=this.v2,c=this.v3;return n.set(Oa(e,i.x,s.x,a.x,c.x),Oa(e,i.y,s.y,a.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class J_ extends Ii{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){const n=t,i=this.v0,s=this.v1,a=this.v2,c=this.v3;return n.set(Oa(e,i.x,s.x,a.x,c.x),Oa(e,i.y,s.y,a.y,c.y),Oa(e,i.z,s.z,a.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vp extends Ii{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Q_ extends Ii{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gp extends Ii{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Fa(e,i.x,s.x,a.x),Fa(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wp extends Ii{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Fa(e,i.x,s.x,a.x),Fa(e,i.y,s.y,a.y),Fa(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xp extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),c=s-a,u=i[a===0?a:a-1],h=i[a],f=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(G0(c,u.x,h.x,f.x,d.x),G0(c,u.y,h.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ue().fromArray(i))}return this}}var nh=Object.freeze({__proto__:null,ArcCurve:Z_,CatmullRomCurve3:K_,CubicBezierCurve:Hp,CubicBezierCurve3:J_,EllipseCurve:bh,LineCurve:Vp,LineCurve3:Q_,QuadraticBezierCurve:Gp,QuadraticBezierCurve3:Wp,SplineCurve:Xp});class $_ extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,c=this.curves[s],u=c.getLength(),h=u===0?0:1-a/u;return c.getPointAt(h,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],c=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(c);for(let h=0;h<u.length;h++){const f=u[h];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new nh[i.type]().fromJSON(i))}return this}}class Qa extends $_{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Vp(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new Gp(this.currentPoint.clone(),new ue(e,t),new ue(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){const c=new Hp(this.currentPoint.clone(),new ue(e,t),new ue(n,i),new ue(s,a));return this.curves.push(c),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Xp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+c,t+u,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,c,u){const h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,n,i,s,a,c,u),this}absellipse(e,t,n,i,s,a,c,u){const h=new bh(e,t,n,i,s,a,c,u);if(this.curves.length>0){const d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);const f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class fl extends xt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Qt(i,0,Math.PI*2);const s=[],a=[],c=[],u=[],h=[],f=1/t,d=new U,m=new ue,g=new U,_=new U,M=new U;let y=0,v=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:y=e[E+1].x-e[E].x,v=e[E+1].y-e[E].y,g.x=v*1,g.y=-y,g.z=v*0,M.copy(g),g.normalize(),u.push(g.x,g.y,g.z);break;case e.length-1:u.push(M.x,M.y,M.z);break;default:y=e[E+1].x-e[E].x,v=e[E+1].y-e[E].y,g.x=v*1,g.y=-y,g.z=v*0,_.copy(g),g.x+=M.x,g.y+=M.y,g.z+=M.z,g.normalize(),u.push(g.x,g.y,g.z),M.copy(_)}for(let E=0;E<=t;E++){const w=n+E*f*i,T=Math.sin(w),L=Math.cos(w);for(let R=0;R<=e.length-1;R++){d.x=e[R].x*T,d.y=e[R].y,d.z=e[R].x*L,a.push(d.x,d.y,d.z),m.x=E/t,m.y=R/(e.length-1),c.push(m.x,m.y);const I=u[3*R+0]*T,N=u[3*R+1],V=u[3*R+0]*L;h.push(I,N,V)}}for(let E=0;E<t;E++)for(let w=0;w<e.length-1;w++){const T=w+E*e.length,L=T,R=T+e.length,I=T+e.length+1,N=T+1;s.push(L,R,N),s.push(I,N,R)}this.setIndex(s),this.setAttribute("position",new Ze(a,3)),this.setAttribute("uv",new Ze(c,2)),this.setAttribute("normal",new Ze(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fl(e.points,e.segments,e.phiStart,e.phiLength)}}class Ah extends fl{constructor(e=1,t=1,n=4,i=8){const s=new Qa;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Ah(e.radius,e.length,e.capSegments,e.radialSegments)}}class Th extends xt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],a=[],c=[],u=[],h=new U,f=new ue;a.push(0,0,0),c.push(0,0,1),u.push(.5,.5);for(let d=0,m=3;d<=t;d++,m+=3){const g=n+d/t*i;h.x=e*Math.cos(g),h.y=e*Math.sin(g),a.push(h.x,h.y,h.z),c.push(0,0,1),f.x=(a[m]/e+1)/2,f.y=(a[m+1]/e+1)/2,u.push(f.x,f.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xo extends xt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:c,thetaLength:u};const h=this;i=Math.floor(i),s=Math.floor(s);const f=[],d=[],m=[],g=[];let _=0;const M=[],y=n/2;let v=0;E(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(m,3)),this.setAttribute("uv",new Ze(g,2));function E(){const T=new U,L=new U;let R=0;const I=(t-e)/n;for(let N=0;N<=s;N++){const V=[],b=N/s,C=b*(t-e)+e;for(let W=0;W<=i;W++){const Y=W/i,K=Y*u+c,ae=Math.sin(K),Z=Math.cos(K);L.x=C*ae,L.y=-b*n+y,L.z=C*Z,d.push(L.x,L.y,L.z),T.set(ae,I,Z).normalize(),m.push(T.x,T.y,T.z),g.push(Y,1-b),V.push(_++)}M.push(V)}for(let N=0;N<i;N++)for(let V=0;V<s;V++){const b=M[V][N],C=M[V+1][N],W=M[V+1][N+1],Y=M[V][N+1];e>0&&(f.push(b,C,Y),R+=3),t>0&&(f.push(C,W,Y),R+=3)}h.addGroup(v,R,0),v+=R}function w(T){const L=_,R=new ue,I=new U;let N=0;const V=T===!0?e:t,b=T===!0?1:-1;for(let W=1;W<=i;W++)d.push(0,y*b,0),m.push(0,b,0),g.push(.5,.5),_++;const C=_;for(let W=0;W<=i;W++){const K=W/i*u+c,ae=Math.cos(K),Z=Math.sin(K);I.x=V*Z,I.y=y*b,I.z=V*ae,d.push(I.x,I.y,I.z),m.push(0,b,0),R.x=ae*.5+.5,R.y=Z*.5*b+.5,g.push(R.x,R.y),_++}for(let W=0;W<i;W++){const Y=L+W,K=C+W;T===!0?f.push(K,K+1,Y):f.push(K+1,K,Y),N+=3}h.addGroup(v,N,T===!0?1:2),v+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ch extends Xo{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,c=Math.PI*2){super(0,e,t,n,i,s,a,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:c}}static fromJSON(e){return new Ch(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yr extends xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];c(i),h(n),f(),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(s.slice(),3)),this.setAttribute("uv",new Ze(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function c(E){const w=new U,T=new U,L=new U;for(let R=0;R<t.length;R+=3)g(t[R+0],w),g(t[R+1],T),g(t[R+2],L),u(w,T,L,E)}function u(E,w,T,L){const R=L+1,I=[];for(let N=0;N<=R;N++){I[N]=[];const V=E.clone().lerp(T,N/R),b=w.clone().lerp(T,N/R),C=R-N;for(let W=0;W<=C;W++)W===0&&N===R?I[N][W]=V:I[N][W]=V.clone().lerp(b,W/C)}for(let N=0;N<R;N++)for(let V=0;V<2*(R-N)-1;V++){const b=Math.floor(V/2);V%2===0?(m(I[N][b+1]),m(I[N+1][b]),m(I[N][b])):(m(I[N][b+1]),m(I[N+1][b+1]),m(I[N+1][b]))}}function h(E){const w=new U;for(let T=0;T<s.length;T+=3)w.x=s[T+0],w.y=s[T+1],w.z=s[T+2],w.normalize().multiplyScalar(E),s[T+0]=w.x,s[T+1]=w.y,s[T+2]=w.z}function f(){const E=new U;for(let w=0;w<s.length;w+=3){E.x=s[w+0],E.y=s[w+1],E.z=s[w+2];const T=y(E)/2/Math.PI+.5,L=v(E)/Math.PI+.5;a.push(T,1-L)}_(),d()}function d(){for(let E=0;E<a.length;E+=6){const w=a[E+0],T=a[E+2],L=a[E+4],R=Math.max(w,T,L),I=Math.min(w,T,L);R>.9&&I<.1&&(w<.2&&(a[E+0]+=1),T<.2&&(a[E+2]+=1),L<.2&&(a[E+4]+=1))}}function m(E){s.push(E.x,E.y,E.z)}function g(E,w){const T=E*3;w.x=e[T+0],w.y=e[T+1],w.z=e[T+2]}function _(){const E=new U,w=new U,T=new U,L=new U,R=new ue,I=new ue,N=new ue;for(let V=0,b=0;V<s.length;V+=9,b+=6){E.set(s[V+0],s[V+1],s[V+2]),w.set(s[V+3],s[V+4],s[V+5]),T.set(s[V+6],s[V+7],s[V+8]),R.set(a[b+0],a[b+1]),I.set(a[b+2],a[b+3]),N.set(a[b+4],a[b+5]),L.copy(E).add(w).add(T).divideScalar(3);const C=y(L);M(R,b+0,E,C),M(I,b+2,w,C),M(N,b+4,T,C)}}function M(E,w,T,L){L<0&&E.x===1&&(a[w]=E.x-1),T.x===0&&T.z===0&&(a[w]=L/2/Math.PI+.5)}function y(E){return Math.atan2(E.z,-E.x)}function v(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yr(e.vertices,e.indices,e.radius,e.details)}}class Rh extends Yr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Rh(e.radius,e.detail)}}const Jc=new U,Qc=new U,Ld=new U,$c=new Zn;class ex extends xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),s=Math.cos(Cs*t),a=e.getIndex(),c=e.getAttribute("position"),u=a?a.count:c.count,h=[0,0,0],f=["a","b","c"],d=new Array(3),m={},g=[];for(let _=0;_<u;_+=3){a?(h[0]=a.getX(_),h[1]=a.getX(_+1),h[2]=a.getX(_+2)):(h[0]=_,h[1]=_+1,h[2]=_+2);const{a:M,b:y,c:v}=$c;if(M.fromBufferAttribute(c,h[0]),y.fromBufferAttribute(c,h[1]),v.fromBufferAttribute(c,h[2]),$c.getNormal(Ld),d[0]=`${Math.round(M.x*i)},${Math.round(M.y*i)},${Math.round(M.z*i)}`,d[1]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){const w=(E+1)%3,T=d[E],L=d[w],R=$c[f[E]],I=$c[f[w]],N=`${T}_${L}`,V=`${L}_${T}`;V in m&&m[V]?(Ld.dot(m[V].normal)<=s&&(g.push(R.x,R.y,R.z),g.push(I.x,I.y,I.z)),m[V]=null):N in m||(m[N]={index0:h[E],index1:h[w],normal:Ld.clone()})}}for(const _ in m)if(m[_]){const{index0:M,index1:y}=m[_];Jc.fromBufferAttribute(c,M),Qc.fromBufferAttribute(c,y),g.push(Jc.x,Jc.y,Jc.z),g.push(Qc.x,Qc.y,Qc.z)}this.setAttribute("position",new Ze(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ps extends Qa{constructor(e){super(e),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Qa().fromJSON(i))}return this}}const UA={triangulate:function(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=tx(r,0,i,t,!0);const a=[];if(!s||s.next===s.prev)return a;let c,u,h,f,d,m,g;if(n&&(s=BA(r,e,s,t)),r.length>80*t){c=h=r[0],u=f=r[1];for(let _=t;_<i;_+=t)d=r[_],m=r[_+1],d<c&&(c=d),m<u&&(u=m),d>h&&(h=d),m>f&&(f=m);g=Math.max(h-c,f-u),g=g!==0?32767/g:0}return $a(s,a,t,c,u,g,0),a}};function tx(r,e,t,n,i){let s,a;if(i===KA(r,e,t,n)>0)for(s=e;s<t;s+=n)a=W0(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=W0(s,r[s],r[s+1],a);return a&&Ph(a,a.next)&&(tl(a),a=a.next),a}function Fs(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Ph(t,t.next)||Zt(t.prev,t,t.next)===0)){if(tl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $a(r,e,t,n,i,s,a){if(!r)return;!a&&s&&WA(r,n,i,s);let c=r,u,h;for(;r.prev!==r.next;){if(u=r.prev,h=r.next,s?FA(r,n,i,s):NA(r)){e.push(u.i/t|0),e.push(r.i/t|0),e.push(h.i/t|0),tl(r),r=h.next,c=h.next;continue}if(r=h,r===c){a?a===1?(r=OA(Fs(r),e,t),$a(r,e,t,n,i,s,2)):a===2&&zA(r,e,t,n,i,s):$a(Fs(r),e,t,n,i,s,1);break}}}function NA(r){const e=r.prev,t=r,n=r.next;if(Zt(e,t,n)>=0)return!1;const i=e.x,s=t.x,a=n.x,c=e.y,u=t.y,h=n.y,f=i<s?i<a?i:a:s<a?s:a,d=c<u?c<h?c:h:u<h?u:h,m=i>s?i>a?i:a:s>a?s:a,g=c>u?c>h?c:h:u>h?u:h;let _=n.next;for(;_!==e;){if(_.x>=f&&_.x<=m&&_.y>=d&&_.y<=g&&Po(i,c,s,u,a,h,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function FA(r,e,t,n){const i=r.prev,s=r,a=r.next;if(Zt(i,s,a)>=0)return!1;const c=i.x,u=s.x,h=a.x,f=i.y,d=s.y,m=a.y,g=c<u?c<h?c:h:u<h?u:h,_=f<d?f<m?f:m:d<m?d:m,M=c>u?c>h?c:h:u>h?u:h,y=f>d?f>m?f:m:d>m?d:m,v=ip(g,_,e,t,n),E=ip(M,y,e,t,n);let w=r.prevZ,T=r.nextZ;for(;w&&w.z>=v&&T&&T.z<=E;){if(w.x>=g&&w.x<=M&&w.y>=_&&w.y<=y&&w!==i&&w!==a&&Po(c,f,u,d,h,m,w.x,w.y)&&Zt(w.prev,w,w.next)>=0||(w=w.prevZ,T.x>=g&&T.x<=M&&T.y>=_&&T.y<=y&&T!==i&&T!==a&&Po(c,f,u,d,h,m,T.x,T.y)&&Zt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;w&&w.z>=v;){if(w.x>=g&&w.x<=M&&w.y>=_&&w.y<=y&&w!==i&&w!==a&&Po(c,f,u,d,h,m,w.x,w.y)&&Zt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;T&&T.z<=E;){if(T.x>=g&&T.x<=M&&T.y>=_&&T.y<=y&&T!==i&&T!==a&&Po(c,f,u,d,h,m,T.x,T.y)&&Zt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function OA(r,e,t){let n=r;do{const i=n.prev,s=n.next.next;!Ph(i,s)&&nx(i,n,n.next,s)&&el(i,s)&&el(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),tl(n),tl(n.next),n=r=s),n=n.next}while(n!==r);return Fs(n)}function zA(r,e,t,n,i,s){let a=r;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&YA(a,c)){let u=ix(a,c);a=Fs(a,a.next),u=Fs(u,u.next),$a(a,e,t,n,i,s,0),$a(u,e,t,n,i,s,0);return}c=c.next}a=a.next}while(a!==r)}function BA(r,e,t,n){const i=[];let s,a,c,u,h;for(s=0,a=e.length;s<a;s++)c=e[s]*n,u=s<a-1?e[s+1]*n:r.length,h=tx(r,c,u,n,!1),h===h.next&&(h.steiner=!0),i.push(qA(h));for(i.sort(kA),s=0;s<i.length;s++)t=HA(i[s],t);return t}function kA(r,e){return r.x-e.x}function HA(r,e){const t=VA(r,e);if(!t)return e;const n=ix(t,r);return Fs(n,n.next),Fs(t,t.next)}function VA(r,e){let t=e,n=-1/0,i;const s=r.x,a=r.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const m=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=s&&m>n&&(n=m,i=t.x<t.next.x?t:t.next,m===s))return i}t=t.next}while(t!==e);if(!i)return null;const c=i,u=i.x,h=i.y;let f=1/0,d;t=i;do s>=t.x&&t.x>=u&&s!==t.x&&Po(a<h?s:n,a,u,h,a<h?n:s,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(s-t.x),el(t,r)&&(d<f||d===f&&(t.x>i.x||t.x===i.x&&GA(i,t)))&&(i=t,f=d)),t=t.next;while(t!==c);return i}function GA(r,e){return Zt(r.prev,r,e.prev)<0&&Zt(e.next,r,r.next)<0}function WA(r,e,t,n){let i=r;do i.z===0&&(i.z=ip(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,XA(i)}function XA(r){let e,t,n,i,s,a,c,u,h=1;do{for(t=r,r=null,s=null,a=0;t;){for(a++,n=t,c=0,e=0;e<h&&(c++,n=n.nextZ,!!n);e++);for(u=h;c>0||u>0&&n;)c!==0&&(u===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,c--):(i=n,n=n.nextZ,u--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,h*=2}while(a>1);return r}function ip(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function qA(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Po(r,e,t,n,i,s,a,c){return(i-a)*(e-c)>=(r-a)*(s-c)&&(r-a)*(n-c)>=(t-a)*(e-c)&&(t-a)*(s-c)>=(i-a)*(n-c)}function YA(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!jA(r,e)&&(el(r,e)&&el(e,r)&&ZA(r,e)&&(Zt(r.prev,r,e.prev)||Zt(r,e.prev,e))||Ph(r,e)&&Zt(r.prev,r,r.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ph(r,e){return r.x===e.x&&r.y===e.y}function nx(r,e,t,n){const i=tu(Zt(r,e,t)),s=tu(Zt(r,e,n)),a=tu(Zt(t,n,r)),c=tu(Zt(t,n,e));return!!(i!==s&&a!==c||i===0&&eu(r,t,e)||s===0&&eu(r,n,e)||a===0&&eu(t,r,n)||c===0&&eu(t,e,n))}function eu(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function tu(r){return r>0?1:r<0?-1:0}function jA(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&nx(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function el(r,e){return Zt(r.prev,r,r.next)<0?Zt(r,e,r.next)>=0&&Zt(r,r.prev,e)>=0:Zt(r,e,r.prev)<0||Zt(r,r.next,e)<0}function ZA(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function ix(r,e){const t=new rp(r.i,r.x,r.y),n=new rp(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function W0(r,e,t,n){const i=new rp(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function tl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function rp(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function KA(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class qi{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return qi.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];X0(e),q0(n,e);let a=e.length;t.forEach(X0);for(let u=0;u<t.length;u++)i.push(a),a+=t[u].length,q0(n,t[u]);const c=UA.triangulate(n,i);for(let u=0;u<c.length;u+=3)s.push(c.slice(u,u+3));return s}}function X0(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function q0(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class Ih extends xt{constructor(e=new Ps([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];a(h)}this.setAttribute("position",new Ze(i,3)),this.setAttribute("uv",new Ze(s,2)),this.computeVertexNormals();function a(c){const u=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:g-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3;const v=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:JA;let w,T=!1,L,R,I,N;v&&(w=v.getSpacedPoints(f),T=!0,m=!1,L=v.computeFrenetFrames(f,!1),R=new U,I=new U,N=new U),m||(y=0,g=0,_=0,M=0);const V=c.extractPoints(h);let b=V.shape;const C=V.holes;if(!qi.isClockWise(b)){b=b.reverse();for(let me=0,O=C.length;me<O;me++){const Ae=C[me];qi.isClockWise(Ae)&&(C[me]=Ae.reverse())}}const Y=qi.triangulateShape(b,C),K=b;for(let me=0,O=C.length;me<O;me++){const Ae=C[me];b=b.concat(Ae)}function ae(me,O,Ae){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(O,Ae)}const Z=b.length,ge=Y.length;function k(me,O,Ae){let be,ye,Te;const Ke=me.x-O.x,Ue=me.y-O.y,F=Ae.x-me.x,P=Ae.y-me.y,J=Ke*Ke+Ue*Ue,ce=Ke*P-Ue*F;if(Math.abs(ce)>Number.EPSILON){const fe=Math.sqrt(J),he=Math.sqrt(F*F+P*P),je=O.x-Ue/fe,Ce=O.y+Ke/fe,Ne=Ae.x-P/he,At=Ae.y+F/he,Me=((Ne-je)*P-(At-Ce)*F)/(Ke*P-Ue*F);be=je+Ke*Me-me.x,ye=Ce+Ue*Me-me.y;const Oe=be*be+ye*ye;if(Oe<=2)return new ue(be,ye);Te=Math.sqrt(Oe/2)}else{let fe=!1;Ke>Number.EPSILON?F>Number.EPSILON&&(fe=!0):Ke<-Number.EPSILON?F<-Number.EPSILON&&(fe=!0):Math.sign(Ue)===Math.sign(P)&&(fe=!0),fe?(be=-Ue,ye=Ke,Te=Math.sqrt(J)):(be=Ke,ye=Ue,Te=Math.sqrt(J/2))}return new ue(be/Te,ye/Te)}const se=[];for(let me=0,O=K.length,Ae=O-1,be=me+1;me<O;me++,Ae++,be++)Ae===O&&(Ae=0),be===O&&(be=0),se[me]=k(K[me],K[Ae],K[be]);const ne=[];let le,De=se.concat();for(let me=0,O=C.length;me<O;me++){const Ae=C[me];le=[];for(let be=0,ye=Ae.length,Te=ye-1,Ke=be+1;be<ye;be++,Te++,Ke++)Te===ye&&(Te=0),Ke===ye&&(Ke=0),le[be]=k(Ae[be],Ae[Te],Ae[Ke]);ne.push(le),De=De.concat(le)}for(let me=0;me<y;me++){const O=me/y,Ae=g*Math.cos(O*Math.PI/2),be=_*Math.sin(O*Math.PI/2)+M;for(let ye=0,Te=K.length;ye<Te;ye++){const Ke=ae(K[ye],se[ye],be);Ee(Ke.x,Ke.y,-Ae)}for(let ye=0,Te=C.length;ye<Te;ye++){const Ke=C[ye];le=ne[ye];for(let Ue=0,F=Ke.length;Ue<F;Ue++){const P=ae(Ke[Ue],le[Ue],be);Ee(P.x,P.y,-Ae)}}}const He=_+M;for(let me=0;me<Z;me++){const O=m?ae(b[me],De[me],He):b[me];T?(I.copy(L.normals[0]).multiplyScalar(O.x),R.copy(L.binormals[0]).multiplyScalar(O.y),N.copy(w[0]).add(I).add(R),Ee(N.x,N.y,N.z)):Ee(O.x,O.y,0)}for(let me=1;me<=f;me++)for(let O=0;O<Z;O++){const Ae=m?ae(b[O],De[O],He):b[O];T?(I.copy(L.normals[me]).multiplyScalar(Ae.x),R.copy(L.binormals[me]).multiplyScalar(Ae.y),N.copy(w[me]).add(I).add(R),Ee(N.x,N.y,N.z)):Ee(Ae.x,Ae.y,d/f*me)}for(let me=y-1;me>=0;me--){const O=me/y,Ae=g*Math.cos(O*Math.PI/2),be=_*Math.sin(O*Math.PI/2)+M;for(let ye=0,Te=K.length;ye<Te;ye++){const Ke=ae(K[ye],se[ye],be);Ee(Ke.x,Ke.y,d+Ae)}for(let ye=0,Te=C.length;ye<Te;ye++){const Ke=C[ye];le=ne[ye];for(let Ue=0,F=Ke.length;Ue<F;Ue++){const P=ae(Ke[Ue],le[Ue],be);T?Ee(P.x,P.y+w[f-1].y,w[f-1].x+Ae):Ee(P.x,P.y,d+Ae)}}}ie(),_e();function ie(){const me=i.length/3;if(m){let O=0,Ae=Z*O;for(let be=0;be<ge;be++){const ye=Y[be];ot(ye[2]+Ae,ye[1]+Ae,ye[0]+Ae)}O=f+y*2,Ae=Z*O;for(let be=0;be<ge;be++){const ye=Y[be];ot(ye[0]+Ae,ye[1]+Ae,ye[2]+Ae)}}else{for(let O=0;O<ge;O++){const Ae=Y[O];ot(Ae[2],Ae[1],Ae[0])}for(let O=0;O<ge;O++){const Ae=Y[O];ot(Ae[0]+Z*f,Ae[1]+Z*f,Ae[2]+Z*f)}}n.addGroup(me,i.length/3-me,0)}function _e(){const me=i.length/3;let O=0;Pe(K,O),O+=K.length;for(let Ae=0,be=C.length;Ae<be;Ae++){const ye=C[Ae];Pe(ye,O),O+=ye.length}n.addGroup(me,i.length/3-me,1)}function Pe(me,O){let Ae=me.length;for(;--Ae>=0;){const be=Ae;let ye=Ae-1;ye<0&&(ye=me.length-1);for(let Te=0,Ke=f+y*2;Te<Ke;Te++){const Ue=Z*Te,F=Z*(Te+1),P=O+be+Ue,J=O+ye+Ue,ce=O+ye+F,fe=O+be+F;tt(P,J,ce,fe)}}}function Ee(me,O,Ae){u.push(me),u.push(O),u.push(Ae)}function ot(me,O,Ae){lt(me),lt(O),lt(Ae);const be=i.length/3,ye=E.generateTopUV(n,i,be-3,be-2,be-1);nt(ye[0]),nt(ye[1]),nt(ye[2])}function tt(me,O,Ae,be){lt(me),lt(O),lt(be),lt(O),lt(Ae),lt(be);const ye=i.length/3,Te=E.generateSideWallUV(n,i,ye-6,ye-3,ye-2,ye-1);nt(Te[0]),nt(Te[1]),nt(Te[3]),nt(Te[1]),nt(Te[2]),nt(Te[3])}function lt(me){i.push(u[me*3+0]),i.push(u[me*3+1]),i.push(u[me*3+2])}function nt(me){s.push(me.x),s.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return QA(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const c=t[e.shapes[s]];n.push(c)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new nh[i.type]().fromJSON(i)),new Ih(n,e.options)}}const JA={generateTopUV:function(r,e,t,n,i){const s=e[t*3],a=e[t*3+1],c=e[n*3],u=e[n*3+1],h=e[i*3],f=e[i*3+1];return[new ue(s,a),new ue(c,u),new ue(h,f)]},generateSideWallUV:function(r,e,t,n,i,s){const a=e[t*3],c=e[t*3+1],u=e[t*3+2],h=e[n*3],f=e[n*3+1],d=e[n*3+2],m=e[i*3],g=e[i*3+1],_=e[i*3+2],M=e[s*3],y=e[s*3+1],v=e[s*3+2];return Math.abs(c-f)<Math.abs(a-h)?[new ue(a,1-u),new ue(h,1-d),new ue(m,1-_),new ue(M,1-v)]:[new ue(c,1-u),new ue(f,1-d),new ue(g,1-_),new ue(y,1-v)]}};function QA(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Lh extends Yr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Lh(e.radius,e.detail)}}class dl extends Yr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dl(e.radius,e.detail)}}class Dh extends xt{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const c=[],u=[],h=[],f=[];let d=e;const m=(t-e)/i,g=new U,_=new ue;for(let M=0;M<=i;M++){for(let y=0;y<=n;y++){const v=s+y/n*a;g.x=d*Math.cos(v),g.y=d*Math.sin(v),u.push(g.x,g.y,g.z),h.push(0,0,1),_.x=(g.x/t+1)/2,_.y=(g.y/t+1)/2,f.push(_.x,_.y)}d+=m}for(let M=0;M<i;M++){const y=M*(n+1);for(let v=0;v<n;v++){const E=v+y,w=E,T=E+n+1,L=E+n+2,R=E+1;c.push(w,T,R),c.push(T,L,R)}}this.setIndex(c),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Uh extends xt{constructor(e=new Ps([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],s=[],a=[];let c=0,u=0;if(Array.isArray(e)===!1)h(e);else for(let f=0;f<e.length;f++)h(e[f]),this.addGroup(c,u,f),c+=u,u=0;this.setIndex(n),this.setAttribute("position",new Ze(i,3)),this.setAttribute("normal",new Ze(s,3)),this.setAttribute("uv",new Ze(a,2));function h(f){const d=i.length/3,m=f.extractPoints(t);let g=m.shape;const _=m.holes;qi.isClockWise(g)===!1&&(g=g.reverse());for(let y=0,v=_.length;y<v;y++){const E=_[y];qi.isClockWise(E)===!0&&(_[y]=E.reverse())}const M=qi.triangulateShape(g,_);for(let y=0,v=_.length;y<v;y++){const E=_[y];g=g.concat(E)}for(let y=0,v=g.length;y<v;y++){const E=g[y];i.push(E.x,E.y,0),s.push(0,0,1),a.push(E.x,E.y)}for(let y=0,v=M.length;y<v;y++){const E=M[y],w=E[0]+d,T=E[1]+d,L=E[2]+d;n.push(w,T,L),u+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return $A(t,e)}static fromJSON(e,t){const n=[];for(let i=0,s=e.shapes.length;i<s;i++){const a=t[e.shapes[i]];n.push(a)}return new Uh(n,e.curveSegments)}}function $A(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){const i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}class pl extends xt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(a+c,Math.PI);let h=0;const f=[],d=new U,m=new U,g=[],_=[],M=[],y=[];for(let v=0;v<=n;v++){const E=[],w=v/n;let T=0;v===0&&a===0?T=.5/t:v===n&&u===Math.PI&&(T=-.5/t);for(let L=0;L<=t;L++){const R=L/t;d.x=-e*Math.cos(i+R*s)*Math.sin(a+w*c),d.y=e*Math.cos(a+w*c),d.z=e*Math.sin(i+R*s)*Math.sin(a+w*c),_.push(d.x,d.y,d.z),m.copy(d).normalize(),M.push(m.x,m.y,m.z),y.push(R+T,1-w),E.push(h++)}f.push(E)}for(let v=0;v<n;v++)for(let E=0;E<t;E++){const w=f[v][E+1],T=f[v][E],L=f[v+1][E],R=f[v+1][E+1];(v!==0||a>0)&&g.push(w,T,R),(v!==n-1||u<Math.PI)&&g.push(T,L,R)}this.setIndex(g),this.setAttribute("position",new Ze(_,3)),this.setAttribute("normal",new Ze(M,3)),this.setAttribute("uv",new Ze(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Nh extends Yr{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nh(e.radius,e.detail)}}class ml extends xt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],c=[],u=[],h=[],f=new U,d=new U,m=new U;for(let g=0;g<=n;g++)for(let _=0;_<=i;_++){const M=_/i*s,y=g/n*Math.PI*2;d.x=(e+t*Math.cos(y))*Math.cos(M),d.y=(e+t*Math.cos(y))*Math.sin(M),d.z=t*Math.sin(y),c.push(d.x,d.y,d.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(_/i),h.push(g/n)}for(let g=1;g<=n;g++)for(let _=1;_<=i;_++){const M=(i+1)*g+_-1,y=(i+1)*(g-1)+_-1,v=(i+1)*(g-1)+_,E=(i+1)*g+_;a.push(M,y,E),a.push(y,v,E)}this.setIndex(a),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ml(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Fh extends xt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);const c=[],u=[],h=[],f=[],d=new U,m=new U,g=new U,_=new U,M=new U,y=new U,v=new U;for(let w=0;w<=n;++w){const T=w/n*s*Math.PI*2;E(T,s,a,e,g),E(T+.01,s,a,e,_),y.subVectors(_,g),v.addVectors(_,g),M.crossVectors(y,v),v.crossVectors(M,y),M.normalize(),v.normalize();for(let L=0;L<=i;++L){const R=L/i*Math.PI*2,I=-t*Math.cos(R),N=t*Math.sin(R);d.x=g.x+(I*v.x+N*M.x),d.y=g.y+(I*v.y+N*M.y),d.z=g.z+(I*v.z+N*M.z),u.push(d.x,d.y,d.z),m.subVectors(d,g).normalize(),h.push(m.x,m.y,m.z),f.push(w/n),f.push(L/i)}}for(let w=1;w<=n;w++)for(let T=1;T<=i;T++){const L=(i+1)*(w-1)+(T-1),R=(i+1)*w+(T-1),I=(i+1)*w+T,N=(i+1)*(w-1)+T;c.push(L,R,N),c.push(R,I,N)}this.setIndex(c),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(f,2));function E(w,T,L,R,I){const N=Math.cos(w),V=Math.sin(w),b=L/T*w,C=Math.cos(b);I.x=R*(2+C)*.5*N,I.y=R*(2+C)*V*.5,I.z=R*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Oh extends xt{constructor(e=new Wp(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const c=new U,u=new U,h=new ue;let f=new U;const d=[],m=[],g=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(m,3)),this.setAttribute("uv",new Ze(g,2));function M(){for(let w=0;w<t;w++)y(w);y(s===!1?t:0),E(),v()}function y(w){f=e.getPointAt(w/t,f);const T=a.normals[w],L=a.binormals[w];for(let R=0;R<=i;R++){const I=R/i*Math.PI*2,N=Math.sin(I),V=-Math.cos(I);u.x=V*T.x+N*L.x,u.y=V*T.y+N*L.y,u.z=V*T.z+N*L.z,u.normalize(),m.push(u.x,u.y,u.z),c.x=f.x+n*u.x,c.y=f.y+n*u.y,c.z=f.z+n*u.z,d.push(c.x,c.y,c.z)}}function v(){for(let w=1;w<=t;w++)for(let T=1;T<=i;T++){const L=(i+1)*(w-1)+(T-1),R=(i+1)*w+(T-1),I=(i+1)*w+T,N=(i+1)*(w-1)+T;_.push(L,R,N),_.push(R,I,N)}}function E(){for(let w=0;w<=t;w++)for(let T=0;T<=i;T++)h.x=w/t,h.y=T/i,g.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Oh(new nh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class rx extends xt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new U,s=new U;if(e.index!==null){const a=e.attributes.position,c=e.index;let u=e.groups;u.length===0&&(u=[{start:0,count:c.count,materialIndex:0}]);for(let h=0,f=u.length;h<f;++h){const d=u[h],m=d.start,g=d.count;for(let _=m,M=m+g;_<M;_+=3)for(let y=0;y<3;y++){const v=c.getX(_+y),E=c.getX(_+(y+1)%3);i.fromBufferAttribute(a,v),s.fromBufferAttribute(a,E),Y0(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{const a=e.attributes.position;for(let c=0,u=a.count/3;c<u;c++)for(let h=0;h<3;h++){const f=3*c+h,d=3*c+(h+1)%3;i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,d),Y0(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ze(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Y0(r,e,t){const n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var j0=Object.freeze({__proto__:null,BoxGeometry:qr,CapsuleGeometry:Ah,CircleGeometry:Th,ConeGeometry:Ch,CylinderGeometry:Xo,DodecahedronGeometry:Rh,EdgesGeometry:ex,ExtrudeGeometry:Ih,IcosahedronGeometry:Lh,LatheGeometry:fl,OctahedronGeometry:dl,PlaneGeometry:Go,PolyhedronGeometry:Yr,RingGeometry:Dh,ShapeGeometry:Uh,SphereGeometry:pl,TetrahedronGeometry:Nh,TorusGeometry:ml,TorusKnotGeometry:Fh,TubeGeometry:Oh,WireframeGeometry:rx});class sx extends Ln{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class ox extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qp extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ax extends qp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class lx extends Ln{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cx extends Ln{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class ux extends Ln{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class hx extends Ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fx extends Ln{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ke(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wr,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dx extends Gn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function bs(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function px(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function mx(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function sp(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const c=t[s]*e;for(let u=0;u!==e;++u)i[a++]=r[c+u]}return i}function Yp(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}function eT(r,e,t,n,i=30){const s=r.clone();s.name=e;const a=[];for(let u=0;u<s.tracks.length;++u){const h=s.tracks[u],f=h.getValueSize(),d=[],m=[];for(let g=0;g<h.times.length;++g){const _=h.times[g]*i;if(!(_<t||_>=n)){d.push(h.times[g]);for(let M=0;M<f;++M)m.push(h.values[g*f+M])}}d.length!==0&&(h.times=bs(d,h.times.constructor),h.values=bs(m,h.values.constructor),a.push(h))}s.tracks=a;let c=1/0;for(let u=0;u<s.tracks.length;++u)c>s.tracks[u].times[0]&&(c=s.tracks[u].times[0]);for(let u=0;u<s.tracks.length;++u)s.tracks[u].shift(-1*c);return s.resetDuration(),s}function tT(r,e=0,t=r,n=30){n<=0&&(n=30);const i=t.tracks.length,s=e/n;for(let a=0;a<i;++a){const c=t.tracks[a],u=c.ValueTypeName;if(u==="bool"||u==="string")continue;const h=r.tracks.find(function(v){return v.name===c.name&&v.ValueTypeName===u});if(h===void 0)continue;let f=0;const d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=0;const g=h.getValueSize();h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(m=g/3);const _=c.times.length-1;let M;if(s<=c.times[0]){const v=f,E=d-f;M=c.values.slice(v,E)}else if(s>=c.times[_]){const v=_*d+f,E=v+d-f;M=c.values.slice(v,E)}else{const v=c.createInterpolant(),E=f,w=d-f;v.evaluate(s),M=v.resultBuffer.slice(E,w)}u==="quaternion"&&new rn().fromArray(M).normalize().conjugate().toArray(M);const y=h.times.length;for(let v=0;v<y;++v){const E=v*g+m;if(u==="quaternion")rn.multiplyQuaternionsFlat(h.values,E,M,0,h.values,E);else{const w=g-m*2;for(let T=0;T<w;++T)h.values[E+T]-=M[T]}}}return r.blendMode=Ap,r}const nT={convertArray:bs,isTypedArray:px,getKeyframeOrder:mx,sortedArray:sp,flattenJSON:Yp,subclip:eT,makeClipAdditive:tT};class gl{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let c=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){const c=t[1];e<c&&(n=2,s=c);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){const c=n+a>>>1;e<t[c]?a=c:n=c+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class gx extends gl{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ss,endingEnd:Ss}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,c=i[s],u=i[a];if(c===void 0)switch(this.getSettings_().endingStart){case ws:s=e,c=2*t-n;break;case Xa:s=i.length-2,c=t+i[s]-i[s+1];break;default:s=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case ws:a=e,u=2*n-t;break;case Xa:a=1,u=n+i[1]-i[0];break;default:a=e-1,u=t}const h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(u-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,f=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,g=this._weightNext,_=(n-t)/(i-t),M=_*_,y=M*_,v=-m*y+2*m*M-m*_,E=(1+m)*y+(-1.5-2*m)*M+(-.5+m)*_+1,w=(-1-g)*y+(1.5+g)*M+.5*_,T=g*y-g*M;for(let L=0;L!==c;++L)s[L]=v*a[f+L]+E*a[h+L]+w*a[u+L]+T*a[d+L];return s}}class jp extends gl{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=e*c,h=u-c,f=(n-t)/(i-t),d=1-f;for(let m=0;m!==c;++m)s[m]=a[h+m]*d+a[u+m]*f;return s}}class vx extends gl{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Li{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wa:t=this.InterpolantFactoryMethodDiscrete;break;case $u:t=this.InterpolantFactoryMethodLinear;break;case fu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return $u;case this.InterpolantFactoryMethodSmooth:return fu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const c=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*c,a*c)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==s;c++){const u=n[c];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,u,a),e=!1;break}a=u}if(i!==void 0&&px(i))for(let c=0,u=i.length;c!==u;++c){const h=i[c];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fu,s=e.length-1;let a=1;for(let c=1;c<s;++c){let u=!1;const h=e[c],f=e[c+1];if(h!==f&&(c!==1||h!==e[0]))if(i)u=!0;else{const d=c*n,m=d-n,g=d+n;for(let _=0;_!==n;++_){const M=t[d+_];if(M!==t[m+_]||M!==t[g+_]){u=!0;break}}}if(u){if(c!==a){e[a]=e[c];const d=c*n,m=a*n;for(let g=0;g!==n;++g)t[m+g]=t[d+g]}++a}}if(s>0){e[a]=e[s];for(let c=s*n,u=a*n,h=0;h!==n;++h)t[u+h]=t[c+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=$u;class zs extends Li{constructor(e,t,n){super(e,t,n)}}zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Wa;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;class Zp extends Li{}Zp.prototype.ValueTypeName="color";class nl extends Li{}nl.prototype.ValueTypeName="number";class _x extends gl{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,u=(n-t)/(i-t);let h=e*c;for(let f=h+c;h!==f;h+=4)rn.slerpFlat(s,0,a,h-c,a,h,u);return s}}class vl extends Li{InterpolantFactoryMethodLinear(e){return new _x(this.times,this.values,this.getValueSize(),e)}}vl.prototype.ValueTypeName="quaternion";vl.prototype.InterpolantFactoryMethodSmooth=void 0;class Bs extends Li{constructor(e,t,n){super(e,t,n)}}Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Wa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class il extends Li{}il.prototype.ValueTypeName="vector";class rl{constructor(e="",t=-1,n=[],i=gh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ai(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,c=n.length;a!==c;++a)t.push(rT(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(Li.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let c=0;c<s;c++){let u=[],h=[];u.push((c+s-1)%s,c,(c+1)%s),h.push(0,1,0);const f=mx(u);u=sp(u,1,f),h=sp(h,1,f),!i&&u[0]===0&&(u.push(s),h.push(h[0])),a.push(new nl(".morphTargetInfluences["+t[c].name+"]",u,h).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let c=0,u=e.length;c<u;c++){const h=e[c],f=h.name.match(s);if(f&&f.length>1){const d=f[1];let m=i[d];m||(i[d]=m=[]),m.push(h)}}const a=[];for(const c in i)a.push(this.CreateFromMorphTargetSequence(c,i[c],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,m,g,_,M){if(g.length!==0){const y=[],v=[];Yp(g,y,v,_),y.length!==0&&M.push(new d(m,y,v))}},i=[],s=e.name||"default",a=e.fps||30,c=e.blendMode;let u=e.length||-1;const h=e.hierarchy||[];for(let d=0;d<h.length;d++){const m=h[d].keys;if(!(!m||m.length===0))if(m[0].morphTargets){const g={};let _;for(_=0;_<m.length;_++)if(m[_].morphTargets)for(let M=0;M<m[_].morphTargets.length;M++)g[m[_].morphTargets[M]]=-1;for(const M in g){const y=[],v=[];for(let E=0;E!==m[_].morphTargets.length;++E){const w=m[_];y.push(w.time),v.push(w.morphTarget===M?1:0)}i.push(new nl(".morphTargetInfluence["+M+"]",y,v))}u=g.length*a}else{const g=".bones["+t[d].name+"]";n(il,g+".position",m,"pos",i),n(vl,g+".quaternion",m,"rot",i),n(il,g+".scale",m,"scl",i)}}return i.length===0?null:new this(s,u,i,c)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function iT(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return nl;case"vector":case"vector2":case"vector3":case"vector4":return il;case"color":return Zp;case"quaternion":return vl;case"bool":case"boolean":return zs;case"string":return Bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function rT(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=iT(r.type);if(r.times===void 0){const t=[],n=[];Yp(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const pr={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Kp{constructor(e,t,n){const i=this;let s=!1,a=0,c=0,u;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){c++,s===!1&&i.onStart!==void 0&&i.onStart(f,a,c),s=!0},this.itemEnd=function(f){a++,i.onProgress!==void 0&&i.onProgress(f,a,c),a===c&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){const d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,m=h.length;d<m;d+=2){const g=h[d],_=h[d+1];if(g.global&&(g.lastIndex=0),g.test(f))return _}return null}}}const xx=new Kp;class Qn{constructor(e){this.manager=e!==void 0?e:xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Qn.DEFAULT_MATERIAL_NAME="__DEFAULT";const cr={};class sT extends Error{constructor(e,t){super(e),this.response=t}}class yr extends Qn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=pr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(cr[e]!==void 0){cr[e].push({onLoad:t,onProgress:n,onError:i});return}cr[e]=[],cr[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,u=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const f=cr[e],d=h.body.getReader(),m=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),g=m?parseInt(m):0,_=g!==0;let M=0;const y=new ReadableStream({start(v){E();function E(){d.read().then(({done:w,value:T})=>{if(w)v.close();else{M+=T.byteLength;const L=new ProgressEvent("progress",{lengthComputable:_,loaded:M,total:g});for(let R=0,I=f.length;R<I;R++){const N=f[R];N.onProgress&&N.onProgress(L)}v.enqueue(T),E()}},w=>{v.error(w)})}}});return new Response(y)}else throw new sT(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(u){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(f=>new DOMParser().parseFromString(f,c));case"json":return h.json();default:if(c===void 0)return h.text();{const d=/charset="?([^;"\s]*)"?/i.exec(c),m=d&&d[1]?d[1].toLowerCase():void 0,g=new TextDecoder(m);return h.arrayBuffer().then(_=>g.decode(_))}}}).then(h=>{pr.add(e,h);const f=cr[e];delete cr[e];for(let d=0,m=f.length;d<m;d++){const g=f[d];g.onLoad&&g.onLoad(h)}}).catch(h=>{const f=cr[e];if(f===void 0)throw this.manager.itemError(e),h;delete cr[e];for(let d=0,m=f.length;d<m;d++){const g=f[d];g.onError&&g.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class oT extends Qn{constructor(e){super(e)}load(e,t,n,i){const s=this,a=new yr(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{t(s.parse(JSON.parse(c)))}catch(u){i?i(u):console.error(u),s.manager.itemError(e)}},n,i)}parse(e){const t=[];for(let n=0;n<e.length;n++){const i=rl.parse(e[n]);t.push(i)}return t}}class aT extends Qn{constructor(e){super(e)}load(e,t,n,i){const s=this,a=[],c=new Eh,u=new yr(this.manager);u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(s.withCredentials);let h=0;function f(d){u.load(e[d],function(m){const g=s.parse(m,!0);a[d]={width:g.width,height:g.height,format:g.format,mipmaps:g.mipmaps},h+=1,h===6&&(g.mipmapCount===1&&(c.minFilter=ln),c.image=a,c.format=g.format,c.needsUpdate=!0,t&&t(c))},n,i)}if(Array.isArray(e))for(let d=0,m=e.length;d<m;++d)f(d);else u.load(e,function(d){const m=s.parse(d,!0);if(m.isCubemap){const g=m.mipmaps.length/m.mipmapCount;for(let _=0;_<g;_++){a[_]={mipmaps:[]};for(let M=0;M<m.mipmapCount;M++)a[_].mipmaps.push(m.mipmaps[_*m.mipmapCount+M]),a[_].format=m.format,a[_].width=m.width,a[_].height=m.height}c.image=a}else c.image.width=m.width,c.image.height=m.height,c.mipmaps=m.mipmaps;m.mipmapCount===1&&(c.minFilter=ln),c.format=m.format,c.needsUpdate=!0,t&&t(c)},n,i);return c}}class sl extends Qn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=pr.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const c=Ja("img");function u(){f(),pr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(d){f(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){c.removeEventListener("load",u,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",u,!1),c.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),s.manager.itemStart(e),c.src=e,c}}class lT extends Qn{constructor(e){super(e)}load(e,t,n,i){const s=new ul;s.colorSpace=Bn;const a=new sl(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let c=0;function u(h){a.load(e[h],function(f){s.images[h]=f,c++,c===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let h=0;h<e.length;++h)u(h);return s}}class cT extends Qn{constructor(e){super(e)}load(e,t,n,i){const s=this,a=new Ti,c=new yr(this.manager);return c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setPath(this.path),c.setWithCredentials(s.withCredentials),c.load(e,function(u){let h;try{h=s.parse(u)}catch(f){if(i!==void 0)i(f);else{console.error(f);return}}h.image!==void 0?a.image=h.image:h.data!==void 0&&(a.image.width=h.width,a.image.height=h.height,a.image.data=h.data),a.wrapS=h.wrapS!==void 0?h.wrapS:vi,a.wrapT=h.wrapT!==void 0?h.wrapT:vi,a.magFilter=h.magFilter!==void 0?h.magFilter:ln,a.minFilter=h.minFilter!==void 0?h.minFilter:ln,a.anisotropy=h.anisotropy!==void 0?h.anisotropy:1,h.colorSpace!==void 0&&(a.colorSpace=h.colorSpace),h.flipY!==void 0&&(a.flipY=h.flipY),h.format!==void 0&&(a.format=h.format),h.type!==void 0&&(a.type=h.type),h.mipmaps!==void 0&&(a.mipmaps=h.mipmaps,a.minFilter=Gi),h.mipmapCount===1&&(a.minFilter=ln),h.generateMipmaps!==void 0&&(a.generateMipmaps=h.generateMipmaps),a.needsUpdate=!0,t&&t(a,h)},n,i),a}}class uT extends Qn{constructor(e){super(e)}load(e,t,n,i){const s=new $t,a=new sl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class jr extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class yx extends jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Dd=new st,Z0=new U,K0=new U;class Jp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Z0.setFromMatrixPosition(e.matrixWorld),t.position.copy(Z0),K0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(K0),t.updateMatrixWorld(),Dd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dd),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class hT extends Jp{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Fo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Mx extends jr{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new hT}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const J0=new st,wa=new U,Ud=new U;class fT extends Jp{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new Lt(2,1,1,1),new Lt(0,1,1,1),new Lt(3,1,1,1),new Lt(1,1,1,1),new Lt(3,0,1,1),new Lt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),n.position.copy(wa),Ud.copy(n.position),Ud.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ud),n.updateMatrixWorld(),i.makeTranslation(-wa.x,-wa.y,-wa.z),J0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(J0)}}class Sx extends jr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class dT extends Jp{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wx extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new dT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ex extends jr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class bx extends jr{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class Ax{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new U)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*s),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*s)),t.addScaledVector(a[6],.315392*(3*s*s-1)),t.addScaledVector(a[7],1.092548*(n*s)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){const n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*s),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*s),t.addScaledVector(a[6],.743125*s*s-.247708),t.addScaledVector(a[7],2*.429043*n*s),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){const n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}}class Tx extends jr{constructor(e=new Ax,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}class zh extends Qn{constructor(e){super(e),this.textures={}}load(e,t,n,i){const s=this,a=new yr(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(c){try{t(s.parse(JSON.parse(c)))}catch(u){i?i(u):console.error(u),s.manager.itemError(e)}},n,i)}parse(e){const t=this.textures;function n(s){return t[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),t[s]}const i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(const s in e.uniforms){const a=e.uniforms[s];switch(i.uniforms[s]={},a.type){case"t":i.uniforms[s].value=n(a.value);break;case"c":i.uniforms[s].value=new ke().setHex(a.value);break;case"v2":i.uniforms[s].value=new ue().fromArray(a.value);break;case"v3":i.uniforms[s].value=new U().fromArray(a.value);break;case"v4":i.uniforms[s].value=new Lt().fromArray(a.value);break;case"m3":i.uniforms[s].value=new gt().fromArray(a.value);break;case"m4":i.uniforms[s].value=new st().fromArray(a.value);break;default:i.uniforms[s].value=a.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)i.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),i.normalScale=new ue().fromArray(s)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return zh.createMaterialFromType(e)}static createMaterialFromType(e){const t={ShadowMaterial:sx,SpriteMaterial:Op,RawShaderMaterial:ox,ShaderMaterial:Pi,PointsMaterial:Bp,MeshPhysicalMaterial:ax,MeshStandardMaterial:qp,MeshPhongMaterial:lx,MeshToonMaterial:cx,MeshNormalMaterial:ux,MeshLambertMaterial:hx,MeshDepthMaterial:Up,MeshDistanceMaterial:Np,MeshBasicMaterial:Xr,MeshMatcapMaterial:fx,LineDashedMaterial:dx,LineBasicMaterial:Gn,Material:Ln};return new t[e]}}class op{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Cx extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Rx extends Qn{constructor(e){super(e)}load(e,t,n,i){const s=this,a=new yr(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(c){try{t(s.parse(JSON.parse(c)))}catch(u){i?i(u):console.error(u),s.manager.itemError(e)}},n,i)}parse(e){const t={},n={};function i(g,_){if(t[_]!==void 0)return t[_];const y=g.interleavedBuffers[_],v=s(g,y.buffer),E=To(y.type,v),w=new Sh(E,y.stride);return w.uuid=y.uuid,t[_]=w,w}function s(g,_){if(n[_]!==void 0)return n[_];const y=g.arrayBuffers[_],v=new Uint32Array(y).buffer;return n[_]=v,v}const a=e.isInstancedBufferGeometry?new Cx:new xt,c=e.data.index;if(c!==void 0){const g=To(c.type,c.array);a.setIndex(new dt(g,1))}const u=e.data.attributes;for(const g in u){const _=u[g];let M;if(_.isInterleavedBufferAttribute){const y=i(e.data,_.data);M=new Ns(y,_.itemSize,_.offset,_.normalized)}else{const y=To(_.type,_.array),v=_.isInstancedBufferAttribute?zo:dt;M=new v(y,_.itemSize,_.normalized)}_.name!==void 0&&(M.name=_.name),_.usage!==void 0&&M.setUsage(_.usage),a.setAttribute(g,M)}const h=e.data.morphAttributes;if(h)for(const g in h){const _=h[g],M=[];for(let y=0,v=_.length;y<v;y++){const E=_[y];let w;if(E.isInterleavedBufferAttribute){const T=i(e.data,E.data);w=new Ns(T,E.itemSize,E.offset,E.normalized)}else{const T=To(E.type,E.array);w=new dt(T,E.itemSize,E.normalized)}E.name!==void 0&&(w.name=E.name),M.push(w)}a.morphAttributes[g]=M}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);const d=e.data.groups||e.data.drawcalls||e.data.offsets;if(d!==void 0)for(let g=0,_=d.length;g!==_;++g){const M=d[g];a.addGroup(M.start,M.count,M.materialIndex)}const m=e.data.boundingSphere;if(m!==void 0){const g=new U;m.center!==void 0&&g.fromArray(m.center),a.boundingSphere=new In(g,m.radius)}return e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}}class pT extends Qn{constructor(e){super(e)}load(e,t,n,i){const s=this,a=this.path===""?op.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;const c=new yr(this.manager);c.setPath(this.path),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(u){let h=null;try{h=JSON.parse(u)}catch(d){i!==void 0&&i(d),console.error("THREE:ObjectLoader: Can't parse "+e+".",d.message);return}const f=h.metadata;if(f===void 0||f.type===void 0||f.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}s.parse(h,t)},n,i)}async loadAsync(e,t){const n=this,i=this.path===""?op.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;const s=new yr(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);const a=await s.loadAsync(e,t),c=JSON.parse(a),u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(c)}parse(e,t){const n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(h)}),c=this.parseTextures(e.textures,a),u=this.parseMaterials(e.materials,c),h=this.parseObject(e.object,s,u,c,n),f=this.parseSkeletons(e.skeletons,h);if(this.bindSkeletons(h,f),this.bindLightTargets(h),t!==void 0){let d=!1;for(const m in a)if(a[m].data instanceof HTMLImageElement){d=!0;break}d===!1&&t(h)}return h}async parseAsync(e){const t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,s),c=this.parseMaterials(e.materials,a),u=this.parseObject(e.object,i,c,a,t),h=this.parseSkeletons(e.skeletons,u);return this.bindSkeletons(u,h),this.bindLightTargets(u),u}parseShapes(e){const t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){const s=new Ps().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){const n={},i={};if(t.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),e!==void 0)for(let s=0,a=e.length;s<a;s++){const c=new wh().fromJSON(e[s],i);n[c.uuid]=c}return n}parseGeometries(e,t){const n={};if(e!==void 0){const i=new Rx;for(let s=0,a=e.length;s<a;s++){let c;const u=e[s];switch(u.type){case"BufferGeometry":case"InstancedBufferGeometry":c=i.parse(u);break;default:u.type in j0?c=j0[u.type].fromJSON(u,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${u.type}"`)}c.uuid=u.uuid,u.name!==void 0&&(c.name=u.name),u.userData!==void 0&&(c.userData=u.userData),n[u.uuid]=c}}return n}parseMaterials(e,t){const n={},i={};if(e!==void 0){const s=new zh;s.setTextures(t);for(let a=0,c=e.length;a<c;a++){const u=e[a];n[u.uuid]===void 0&&(n[u.uuid]=s.parse(u)),i[u.uuid]=n[u.uuid]}}return i}parseAnimations(e){const t={};if(e!==void 0)for(let n=0;n<e.length;n++){const i=e[n],s=rl.parse(i);t[s.uuid]=s}return t}parseImages(e,t){const n=this,i={};let s;function a(u){return n.manager.itemStart(u),s.load(u,function(){n.manager.itemEnd(u)},void 0,function(){n.manager.itemError(u),n.manager.itemEnd(u)})}function c(u){if(typeof u=="string"){const h=u,f=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(h)?h:n.resourcePath+h;return a(f)}else return u.data?{data:To(u.type,u.data),width:u.width,height:u.height}:null}if(e!==void 0&&e.length>0){const u=new Kp(t);s=new sl(u),s.setCrossOrigin(this.crossOrigin);for(let h=0,f=e.length;h<f;h++){const d=e[h],m=d.url;if(Array.isArray(m)){const g=[];for(let _=0,M=m.length;_<M;_++){const y=m[_],v=c(y);v!==null&&(v instanceof HTMLImageElement?g.push(v):g.push(new Ti(v.data,v.width,v.height)))}i[d.uuid]=new Es(g)}else{const g=c(d.url);i[d.uuid]=new Es(g)}}}return i}async parseImagesAsync(e){const t=this,n={};let i;async function s(a){if(typeof a=="string"){const c=a,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:t.resourcePath+c;return await i.loadAsync(u)}else return a.data?{data:To(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new sl(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,c=e.length;a<c;a++){const u=e[a],h=u.url;if(Array.isArray(h)){const f=[];for(let d=0,m=h.length;d<m;d++){const g=h[d],_=await s(g);_!==null&&(_ instanceof HTMLImageElement?f.push(_):f.push(new Ti(_.data,_.width,_.height)))}n[u.uuid]=new Es(f)}else{const f=await s(u.url);n[u.uuid]=new Es(f)}}}return n}parseTextures(e,t){function n(s,a){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),a[s])}const i={};if(e!==void 0)for(let s=0,a=e.length;s<a;s++){const c=e[s];c.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',c.uuid),t[c.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",c.image);const u=t[c.image],h=u.data;let f;Array.isArray(h)?(f=new ul,h.length===6&&(f.needsUpdate=!0)):(h&&h.data?f=new Ti:f=new $t,h&&(f.needsUpdate=!0)),f.source=u,f.uuid=c.uuid,c.name!==void 0&&(f.name=c.name),c.mapping!==void 0&&(f.mapping=n(c.mapping,mT)),c.channel!==void 0&&(f.channel=c.channel),c.offset!==void 0&&f.offset.fromArray(c.offset),c.repeat!==void 0&&f.repeat.fromArray(c.repeat),c.center!==void 0&&f.center.fromArray(c.center),c.rotation!==void 0&&(f.rotation=c.rotation),c.wrap!==void 0&&(f.wrapS=n(c.wrap[0],Q0),f.wrapT=n(c.wrap[1],Q0)),c.format!==void 0&&(f.format=c.format),c.internalFormat!==void 0&&(f.internalFormat=c.internalFormat),c.type!==void 0&&(f.type=c.type),c.colorSpace!==void 0&&(f.colorSpace=c.colorSpace),c.minFilter!==void 0&&(f.minFilter=n(c.minFilter,$0)),c.magFilter!==void 0&&(f.magFilter=n(c.magFilter,$0)),c.anisotropy!==void 0&&(f.anisotropy=c.anisotropy),c.flipY!==void 0&&(f.flipY=c.flipY),c.generateMipmaps!==void 0&&(f.generateMipmaps=c.generateMipmaps),c.premultiplyAlpha!==void 0&&(f.premultiplyAlpha=c.premultiplyAlpha),c.unpackAlignment!==void 0&&(f.unpackAlignment=c.unpackAlignment),c.compareFunction!==void 0&&(f.compareFunction=c.compareFunction),c.userData!==void 0&&(f.userData=c.userData),i[c.uuid]=f}return i}parseObject(e,t,n,i,s){let a;function c(m){return t[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",m),t[m]}function u(m){if(m!==void 0){if(Array.isArray(m)){const g=[];for(let _=0,M=m.length;_<M;_++){const y=m[_];n[y]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",y),g.push(n[y])}return g}return n[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",m),n[m]}}function h(m){return i[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",m),i[m]}let f,d;switch(e.type){case"Scene":a=new Fp,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new ke(e.background):a.background=h(e.background)),e.environment!==void 0&&(a.environment=h(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Mh(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new yh(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new nn(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new kr(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new Ex(e.color,e.intensity);break;case"DirectionalLight":a=new wx(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new Sx(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new bx(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new Mx(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"";break;case"HemisphereLight":a=new yx(e.color,e.groundColor,e.intensity);break;case"LightProbe":a=new Tx().fromJSON(e);break;case"SkinnedMesh":f=c(e.geometry),d=u(e.material),a=new W_(f,d),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":f=c(e.geometry),d=u(e.material),a=new cn(f,d);break;case"InstancedMesh":f=c(e.geometry),d=u(e.material);const m=e.count,g=e.instanceMatrix,_=e.instanceColor;a=new X_(f,d,m),a.instanceMatrix=new zo(new Float32Array(g.array),16),_!==void 0&&(a.instanceColor=new zo(new Float32Array(_.array),_.itemSize));break;case"BatchedMesh":f=c(e.geometry),d=u(e.material),a=new q_(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,d),a.geometry=f,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._visibility=e.visibility,a._active=e.active,a._bounds=e.bounds.map(M=>{const y=new Vn;y.min.fromArray(M.boxMin),y.max.fromArray(M.boxMax);const v=new In;return v.radius=M.sphereRadius,v.center.fromArray(M.sphereCenter),{boxInitialized:M.boxInitialized,box:y,sphereInitialized:M.sphereInitialized,sphere:v}}),a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._geometryCount=e.geometryCount,a._matricesTexture=h(e.matricesTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=h(e.colorsTexture.uuid));break;case"LOD":a=new G_;break;case"Line":a=new Vr(c(e.geometry),u(e.material));break;case"LineLoop":a=new Y_(c(e.geometry),u(e.material));break;case"LineSegments":a=new Zi(c(e.geometry),u(e.material));break;case"PointCloud":case"Points":a=new j_(c(e.geometry),u(e.material));break;case"Sprite":a=new V_(u(e.material));break;case"Group":a=new Ro;break;case"Bone":a=new zp;break;default:a=new Ct}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){const m=e.children;for(let g=0;g<m.length;g++)a.add(this.parseObject(m[g],t,n,i,s))}if(e.animations!==void 0){const m=e.animations;for(let g=0;g<m.length;g++){const _=m[g];a.animations.push(s[_])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);const m=e.levels;for(let g=0;g<m.length;g++){const _=m[g],M=a.getObjectByProperty("uuid",_.object);M!==void 0&&a.addLevel(M,_.distance,_.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){const i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){const n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new Ct}})}}const mT={UVMapping:ch,CubeReflectionMapping:_r,CubeRefractionMapping:Hr,EquirectangularReflectionMapping:ka,EquirectangularRefractionMapping:Ha,CubeUVReflectionMapping:Ho},Q0={RepeatWrapping:Va,ClampToEdgeWrapping:vi,MirroredRepeatWrapping:Ga},$0={NearestFilter:yn,NearestMipmapNearestFilter:gp,NearestMipmapLinearFilter:Ao,LinearFilter:ln,LinearMipmapNearestFilter:Ra,LinearMipmapLinearFilter:Gi};class gT extends Qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=pr.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(h=>{t&&t(h),s.manager.itemEnd(e)}).catch(h=>{i&&i(h)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;const u=fetch(e,c).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(h){return pr.add(e,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){i&&i(h),pr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});pr.add(e,u),s.manager.itemStart(e)}}let nu;class Qp{static getContext(){return nu===void 0&&(nu=new(window.AudioContext||window.webkitAudioContext)),nu}static setContext(e){nu=e}}class vT extends Qn{constructor(e){super(e)}load(e,t,n,i){const s=this,a=new yr(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(u){try{const h=u.slice(0);Qp.getContext().decodeAudioData(h,function(d){t(d)}).catch(c)}catch(h){c(h)}},n,i);function c(u){i?i(u):console.error(u),s.manager.itemError(e)}}}const ev=new st,tv=new st,fs=new st;class _T{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new nn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new nn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){const t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,fs.copy(e.projectionMatrix);const i=t.eyeSep/2,s=i*t.near/t.focus,a=t.near*Math.tan(Cs*t.fov*.5)/t.zoom;let c,u;tv.elements[12]=-i,ev.elements[12]=i,c=-a*t.aspect+s,u=a*t.aspect+s,fs.elements[0]=2*t.near/(u-c),fs.elements[8]=(u+c)/(u-c),this.cameraL.projectionMatrix.copy(fs),c=-a*t.aspect-s,u=a*t.aspect-s,fs.elements[0]=2*t.near/(u-c),fs.elements[8]=(u+c)/(u-c),this.cameraR.projectionMatrix.copy(fs)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(tv),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(ev)}}class $p{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=nv();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function nv(){return performance.now()}const ds=new U,iv=new rn,xT=new U,ps=new U;class yT extends Ct{constructor(){super(),this.type="AudioListener",this.context=Qp.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new $p}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);const t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ds,iv,xT),ps.set(0,0,-1).applyQuaternion(iv),t.positionX){const i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ds.x,i),t.positionY.linearRampToValueAtTime(ds.y,i),t.positionZ.linearRampToValueAtTime(ds.z,i),t.forwardX.linearRampToValueAtTime(ps.x,i),t.forwardY.linearRampToValueAtTime(ps.y,i),t.forwardZ.linearRampToValueAtTime(ps.z,i),t.upX.linearRampToValueAtTime(n.x,i),t.upY.linearRampToValueAtTime(n.y,i),t.upZ.linearRampToValueAtTime(n.z,i)}else t.setPosition(ds.x,ds.y,ds.z),t.setOrientation(ps.x,ps.y,ps.z,n.x,n.y,n.z)}}class Px extends Ct{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}const ms=new U,rv=new rn,MT=new U,gs=new U;class ST extends Px{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ms,rv,MT),gs.set(0,0,1).applyQuaternion(rv);const t=this.panner;if(t.positionX){const n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(ms.x,n),t.positionY.linearRampToValueAtTime(ms.y,n),t.positionZ.linearRampToValueAtTime(ms.z,n),t.orientationX.linearRampToValueAtTime(gs.x,n),t.orientationY.linearRampToValueAtTime(gs.y,n),t.orientationZ.linearRampToValueAtTime(gs.z,n)}else t.setPosition(ms.x,ms.y,ms.z),t.setOrientation(gs.x,gs.y,gs.z)}}class wT{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0;const t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}}class Ix{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let a=this.cumulativeWeight;if(a===0){for(let c=0;c!==i;++c)n[s+c]=n[c];a=t}else{a+=t;const c=t/a;this._mixBufferRegion(n,s,0,c,i)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,c=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const u=t*this._origIndex;this._mixBufferRegion(n,i,u,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let u=t,h=t+t;u!==h;++u)if(n[u]!==n[u+t]){c.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){rn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const a=this._workIndex*s;rn.multiplyQuaternionsFlat(e,a,e,t,e,n),rn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){const a=1-i;for(let c=0;c!==s;++c){const u=t+c;e[u]=e[u]*a+e[n+c]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){const c=t+a;e[c]=e[c]+e[n+a]*i}}}const em="\\[\\]\\.:\\/",ET=new RegExp("["+em+"]","g"),tm="[^"+em+"]",bT="[^"+em.replace("\\.","")+"]",AT=/((?:WC+[\/:])*)/.source.replace("WC",tm),TT=/(WCOD+)?/.source.replace("WCOD",bT),CT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tm),RT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tm),PT=new RegExp("^"+AT+TT+CT+RT+"$"),IT=["material","materials","bones","map"];class LT{constructor(e,t,n){const i=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class It{constructor(e,t,n){this.path=t,this.parsedPath=n||It.parseTrackName(t),this.node=It.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new It.Composite(e,t,n):new It(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ET,"")}static parseTrackName(e){const t=PT.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);IT.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const c=s[a];if(c.name===t||c.uuid===t)return c;const u=n(c.children);if(u)return u}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=It.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const a=e[i];if(a===void 0){const h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}It.Composite=LT;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class DT{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ai(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){const e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,a=s.length;let c,u=e.length,h=this.nCachedObjects_;for(let f=0,d=arguments.length;f!==d;++f){const m=arguments[f],g=m.uuid;let _=t[g];if(_===void 0){_=u++,t[g]=_,e.push(m);for(let M=0,y=a;M!==y;++M)s[M].push(new It(m,n[M],i[M]))}else if(_<h){c=e[_];const M=--h,y=e[M];t[y.uuid]=_,e[_]=y,t[g]=M,e[M]=m;for(let v=0,E=a;v!==E;++v){const w=s[v],T=w[M];let L=w[_];w[_]=T,L===void 0&&(L=new It(m,n[v],i[v])),w[M]=L}}else e[_]!==c&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=h}remove(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let s=this.nCachedObjects_;for(let a=0,c=arguments.length;a!==c;++a){const u=arguments[a],h=u.uuid,f=t[h];if(f!==void 0&&f>=s){const d=s++,m=e[d];t[m.uuid]=f,e[f]=m,t[h]=d,e[d]=u;for(let g=0,_=i;g!==_;++g){const M=n[g],y=M[d],v=M[f];M[f]=y,M[d]=v}}}this.nCachedObjects_=s}uncache(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let s=this.nCachedObjects_,a=e.length;for(let c=0,u=arguments.length;c!==u;++c){const h=arguments[c],f=h.uuid,d=t[f];if(d!==void 0)if(delete t[f],d<s){const m=--s,g=e[m],_=--a,M=e[_];t[g.uuid]=d,e[d]=g,t[M.uuid]=m,e[m]=M,e.pop();for(let y=0,v=i;y!==v;++y){const E=n[y],w=E[m],T=E[_];E[d]=w,E[m]=T,E.pop()}}else{const m=--a,g=e[m];m>0&&(t[g.uuid]=d),e[d]=g,e.pop();for(let _=0,M=i;_!==M;++_){const y=n[_];y[d]=y[m],y.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){const n=this._bindingsIndicesByPath;let i=n[e];const s=this._bindings;if(i!==void 0)return s[i];const a=this._paths,c=this._parsedPaths,u=this._objects,h=u.length,f=this.nCachedObjects_,d=new Array(h);i=s.length,n[e]=i,a.push(e),c.push(t),s.push(d);for(let m=f,g=u.length;m!==g;++m){const _=u[m];d[m]=new It(_,e,t)}return d}unsubscribe_(e){const t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){const i=this._paths,s=this._parsedPaths,a=this._bindings,c=a.length-1,u=a[c],h=e[c];t[h]=n,a[n]=u,a.pop(),s[n]=s[c],s.pop(),i[n]=i[c],i.pop()}}}class Lx{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,a=s.length,c=new Array(a),u={endingStart:Ss,endingEnd:Ss};for(let h=0;h!==a;++h){const f=s[h].createInterpolant(null);c[h]=f,f.settings=u}this._interpolantSettings=u,this._interpolants=c,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=f_,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,a=s/i,c=i/s;e.warp(1,a,t),this.warp(c,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,a=this.timeScale;let c=this._timeScaleInterpolant;c===null&&(c=i._lendControlInterpolant(),this._timeScaleInterpolant=c);const u=c.parameterPositions,h=c.sampleValues;return u[0]=s,u[1]=s+n,h[0]=e/a,h[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const u=(e-s)*n;u<0||n===0?t=0:(this._startTime=null,t=n*u)}t*=this._updateTimeScale(e);const a=this._updateTime(t),c=this._updateWeight(e);if(c>0){const u=this._interpolants,h=this._propertyBindings;switch(this.blendMode){case Ap:for(let f=0,d=u.length;f!==d;++f)u[f].evaluate(a),h[f].accumulateAdditive(c);break;case gh:default:for(let f=0,d=u.length;f!==d;++f)u[f].evaluate(a),h[f].accumulate(i,c)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const a=n===d_;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===h_){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){const c=Math.floor(i/t);i-=t*c,s+=Math.abs(c);const u=this.repetitions-s;if(u<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(u===1){const h=e<0;this._setEndings(h,!h,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:c})}}else this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=ws,i.endingEnd=ws):(e?i.endingStart=this.zeroSlopeAtStart?ws:Ss:i.endingStart=Xa,t?i.endingEnd=this.zeroSlopeAtEnd?ws:Ss:i.endingEnd=Xa)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const c=a.parameterPositions,u=a.sampleValues;return c[0]=s,u[0]=t,c[1]=s+e,u[1]=n,this}}const UT=new Float32Array(1);class NT extends ji{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,c=e._interpolants,u=n.uuid,h=this._bindingsByRootAndName;let f=h[u];f===void 0&&(f={},h[u]=f);for(let d=0;d!==s;++d){const m=i[d],g=m.name;let _=f[g];if(_!==void 0)++_.referenceCount,a[d]=_;else{if(_=a[d],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,u,g));continue}const M=t&&t._propertyBindings[d].binding.parsedPath;_=new Ix(It.create(n,g,M),m.ValueTypeName,m.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,u,g),a[d]=_}c[d].resultBuffer=_.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{const c=a.knownActions;e._byClipCacheIndex=c.length,c.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,a=this._actionsByClip,c=a[s],u=c.knownActions,h=u[u.length-1],f=e._byClipCacheIndex;h._byClipCacheIndex=f,u[f]=h,u.pop(),e._byClipCacheIndex=null;const d=c.actionByRoot,m=(e._localRoot||this._root).uuid;delete d[m],u.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,c=a[i],u=t[t.length-1],h=e._cacheIndex;u._cacheIndex=h,t[h]=u,t.pop(),delete c[s],Object.keys(c).length===0&&delete a[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new jp(new Float32Array(2),new Float32Array(2),1,UT),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let a=typeof e=="string"?rl.findByName(i,e):e;const c=a!==null?a.uuid:e,u=this._actionsByClip[c];let h=null;if(n===void 0&&(a!==null?n=a.blendMode:n=gh),u!==void 0){const d=u.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;h=u.knownActions[0],a===null&&(a=h._clip)}if(a===null)return null;const f=new Lx(this,a,t,n);return this._bindAction(f,h),this._addInactiveAction(f,c,s),f}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?rl.findByName(n,e):e,a=s?s.uuid:e,c=this._actionsByClip[a];return c!==void 0&&c.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let h=0;h!==n;++h)t[h]._update(i,e,s,a);const c=this._bindings,u=this._nActiveBindings;for(let h=0;h!==u;++h)c[h].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const a=s.knownActions;for(let c=0,u=a.length;c!==u;++c){const h=a[c];this._deactivateAction(h);const f=h._cacheIndex,d=t[t.length-1];h._cacheIndex=null,h._byClipCacheIndex=null,d._cacheIndex=f,t[f]=d,t.pop(),this._removeInactiveBindingsForAction(h)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const c=n[a].actionByRoot,u=c[t];u!==void 0&&(this._deactivateAction(u),this._removeInactiveAction(u))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const a in s){const c=s[a];c.restoreOriginalState(),this._removeInactiveBinding(c)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class nm{constructor(e){this.value=e}clone(){return new nm(this.value.clone===void 0?this.value:this.value.clone())}}let FT=0;class OT extends ji{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:FT++}),this.name="",this.usage=Za,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){const t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;const t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){const s=Array.isArray(t[n])?t[n]:[t[n]];for(let a=0;a<s.length;a++)this.uniforms.push(s[a].clone())}return this}clone(){return new this.constructor().copy(this)}}class zT extends Sh{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class BT{constructor(e,t,n,i,s){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}}const sv=new st;class Dx{constructor(e,t,n=0,i=1/0){this.ray=new Os(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sv),this}intersectObject(e,t=!0,n=[]){return ap(e,this,n,t),n.sort(ov),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)ap(e[i],this,n,t);return n.sort(ov),n}}function ov(r,e){return r.distance-e.distance}function ap(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,c=s.length;a<c;a++)ap(s[a],e,t,!0)}}class lp{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class kT{constructor(e=1,t=0,n=0){return this.radius=e,this.theta=t,this.y=n,this}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}}class im{constructor(e,t,n,i){im.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}const av=new ue;class HT{constructor(e=new ue(1/0,1/0),t=new ue(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=av.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,av).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const lv=new U,iu=new U;class VT{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){lv.subVectors(e,this.start),iu.subVectors(this.end,this.start);const n=iu.dot(iu);let s=iu.dot(lv)/n;return t&&(s=Qt(s,0,1)),s}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const cv=new U;class GT extends Ct{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";const n=new xt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,c=1,u=32;a<u;a++,c++){const h=a/u*Math.PI*2,f=c/u*Math.PI*2;i.push(Math.cos(h),Math.sin(h),1,Math.cos(f),Math.sin(f),1)}n.setAttribute("position",new Ze(i,3));const s=new Gn({fog:!1,toneMapped:!1});this.cone=new Zi(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);const e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),cv.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(cv),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const zr=new U,ru=new st,Nd=new st;class WT extends Zi{constructor(e){const t=Ux(e),n=new xt,i=[],s=[],a=new ke(0,0,1),c=new ke(0,1,0);for(let h=0;h<t.length;h++){const f=t[h];f.parent&&f.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(a.r,a.g,a.b),s.push(c.r,c.g,c.b))}n.setAttribute("position",new Ze(i,3)),n.setAttribute("color",new Ze(s,3));const u=new Gn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,u),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");Nd.copy(this.root.matrixWorld).invert();for(let s=0,a=0;s<t.length;s++){const c=t[s];c.parent&&c.parent.isBone&&(ru.multiplyMatrices(Nd,c.matrixWorld),zr.setFromMatrixPosition(ru),i.setXYZ(a,zr.x,zr.y,zr.z),ru.multiplyMatrices(Nd,c.parent.matrixWorld),zr.setFromMatrixPosition(ru),i.setXYZ(a+1,zr.x,zr.y,zr.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}}function Ux(r){const e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push.apply(e,Ux(r.children[t]));return e}class XT extends cn{constructor(e,t,n){const i=new pl(t,4,2),s=new Xr({wireframe:!0,fog:!1,toneMapped:!1});super(i,s),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const qT=new U,uv=new ke,hv=new ke;class YT extends Ct{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new dl(t);i.rotateY(Math.PI*.5),this.material=new Xr({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const s=i.getAttribute("position"),a=new Float32Array(s.count*3);i.setAttribute("color",new dt(a,3)),this.add(new cn(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const t=e.geometry.getAttribute("color");uv.copy(this.light.color),hv.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){const s=n<i/2?uv:hv;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(qT.setFromMatrixPosition(this.light.matrixWorld).negate())}}class jT extends Zi{constructor(e=10,t=10,n=4473924,i=8947848){n=new ke(n),i=new ke(i);const s=t/2,a=e/t,c=e/2,u=[],h=[];for(let m=0,g=0,_=-c;m<=t;m++,_+=a){u.push(-c,0,_,c,0,_),u.push(_,0,-c,_,0,c);const M=m===s?n:i;M.toArray(h,g),g+=3,M.toArray(h,g),g+=3,M.toArray(h,g),g+=3,M.toArray(h,g),g+=3}const f=new xt;f.setAttribute("position",new Ze(u,3)),f.setAttribute("color",new Ze(h,3));const d=new Gn({vertexColors:!0,toneMapped:!1});super(f,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class ZT extends Zi{constructor(e=10,t=16,n=8,i=64,s=4473924,a=8947848){s=new ke(s),a=new ke(a);const c=[],u=[];if(t>1)for(let d=0;d<t;d++){const m=d/t*(Math.PI*2),g=Math.sin(m)*e,_=Math.cos(m)*e;c.push(0,0,0),c.push(g,0,_);const M=d&1?s:a;u.push(M.r,M.g,M.b),u.push(M.r,M.g,M.b)}for(let d=0;d<n;d++){const m=d&1?s:a,g=e-e/n*d;for(let _=0;_<i;_++){let M=_/i*(Math.PI*2),y=Math.sin(M)*g,v=Math.cos(M)*g;c.push(y,0,v),u.push(m.r,m.g,m.b),M=(_+1)/i*(Math.PI*2),y=Math.sin(M)*g,v=Math.cos(M)*g,c.push(y,0,v),u.push(m.r,m.g,m.b)}}const h=new xt;h.setAttribute("position",new Ze(c,3)),h.setAttribute("color",new Ze(u,3));const f=new Gn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const fv=new U,su=new U,dv=new U;class KT extends Ct{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new xt;i.setAttribute("position",new Ze([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));const s=new Gn({fog:!1,toneMapped:!1});this.lightPlane=new Vr(i,s),this.add(this.lightPlane),i=new xt,i.setAttribute("position",new Ze([0,0,0,0,0,1],3)),this.targetLine=new Vr(i,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),fv.setFromMatrixPosition(this.light.matrixWorld),su.setFromMatrixPosition(this.light.target.matrixWorld),dv.subVectors(su,fv),this.lightPlane.lookAt(su),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(su),this.targetLine.scale.z=dv.length()}}const ou=new U,Jt=new cl;class JT extends Zi{constructor(e){const t=new xt,n=new Gn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],a={};c("n1","n2"),c("n2","n4"),c("n4","n3"),c("n3","n1"),c("f1","f2"),c("f2","f4"),c("f4","f3"),c("f3","f1"),c("n1","f1"),c("n2","f2"),c("n3","f3"),c("n4","f4"),c("p","n1"),c("p","n2"),c("p","n3"),c("p","n4"),c("u1","u2"),c("u2","u3"),c("u3","u1"),c("c","t"),c("p","c"),c("cn1","cn2"),c("cn3","cn4"),c("cf1","cf2"),c("cf3","cf4");function c(_,M){u(_),u(M)}function u(_){i.push(0,0,0),s.push(0,0,0),a[_]===void 0&&(a[_]=[]),a[_].push(i.length/3-1)}t.setAttribute("position",new Ze(i,3)),t.setAttribute("color",new Ze(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();const h=new ke(16755200),f=new ke(16711680),d=new ke(43775),m=new ke(16777215),g=new ke(3355443);this.setColors(h,f,d,m,g)}setColors(e,t,n,i,s){const c=this.geometry.getAttribute("color");c.setXYZ(0,e.r,e.g,e.b),c.setXYZ(1,e.r,e.g,e.b),c.setXYZ(2,e.r,e.g,e.b),c.setXYZ(3,e.r,e.g,e.b),c.setXYZ(4,e.r,e.g,e.b),c.setXYZ(5,e.r,e.g,e.b),c.setXYZ(6,e.r,e.g,e.b),c.setXYZ(7,e.r,e.g,e.b),c.setXYZ(8,e.r,e.g,e.b),c.setXYZ(9,e.r,e.g,e.b),c.setXYZ(10,e.r,e.g,e.b),c.setXYZ(11,e.r,e.g,e.b),c.setXYZ(12,e.r,e.g,e.b),c.setXYZ(13,e.r,e.g,e.b),c.setXYZ(14,e.r,e.g,e.b),c.setXYZ(15,e.r,e.g,e.b),c.setXYZ(16,e.r,e.g,e.b),c.setXYZ(17,e.r,e.g,e.b),c.setXYZ(18,e.r,e.g,e.b),c.setXYZ(19,e.r,e.g,e.b),c.setXYZ(20,e.r,e.g,e.b),c.setXYZ(21,e.r,e.g,e.b),c.setXYZ(22,e.r,e.g,e.b),c.setXYZ(23,e.r,e.g,e.b),c.setXYZ(24,t.r,t.g,t.b),c.setXYZ(25,t.r,t.g,t.b),c.setXYZ(26,t.r,t.g,t.b),c.setXYZ(27,t.r,t.g,t.b),c.setXYZ(28,t.r,t.g,t.b),c.setXYZ(29,t.r,t.g,t.b),c.setXYZ(30,t.r,t.g,t.b),c.setXYZ(31,t.r,t.g,t.b),c.setXYZ(32,n.r,n.g,n.b),c.setXYZ(33,n.r,n.g,n.b),c.setXYZ(34,n.r,n.g,n.b),c.setXYZ(35,n.r,n.g,n.b),c.setXYZ(36,n.r,n.g,n.b),c.setXYZ(37,n.r,n.g,n.b),c.setXYZ(38,i.r,i.g,i.b),c.setXYZ(39,i.r,i.g,i.b),c.setXYZ(40,s.r,s.g,s.b),c.setXYZ(41,s.r,s.g,s.b),c.setXYZ(42,s.r,s.g,s.b),c.setXYZ(43,s.r,s.g,s.b),c.setXYZ(44,s.r,s.g,s.b),c.setXYZ(45,s.r,s.g,s.b),c.setXYZ(46,s.r,s.g,s.b),c.setXYZ(47,s.r,s.g,s.b),c.setXYZ(48,s.r,s.g,s.b),c.setXYZ(49,s.r,s.g,s.b),c.needsUpdate=!0}update(){const e=this.geometry,t=this.pointMap,n=1,i=1;Jt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),tn("c",t,e,Jt,0,0,-1),tn("t",t,e,Jt,0,0,1),tn("n1",t,e,Jt,-n,-i,-1),tn("n2",t,e,Jt,n,-i,-1),tn("n3",t,e,Jt,-n,i,-1),tn("n4",t,e,Jt,n,i,-1),tn("f1",t,e,Jt,-n,-i,1),tn("f2",t,e,Jt,n,-i,1),tn("f3",t,e,Jt,-n,i,1),tn("f4",t,e,Jt,n,i,1),tn("u1",t,e,Jt,n*.7,i*1.1,-1),tn("u2",t,e,Jt,-n*.7,i*1.1,-1),tn("u3",t,e,Jt,0,i*2,-1),tn("cf1",t,e,Jt,-n,0,1),tn("cf2",t,e,Jt,n,0,1),tn("cf3",t,e,Jt,0,-i,1),tn("cf4",t,e,Jt,0,i,1),tn("cn1",t,e,Jt,-n,0,-1),tn("cn2",t,e,Jt,n,0,-1),tn("cn3",t,e,Jt,0,-i,-1),tn("cn4",t,e,Jt,0,i,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function tn(r,e,t,n,i,s,a){ou.set(i,s,a).unproject(n);const c=e[r];if(c!==void 0){const u=t.getAttribute("position");for(let h=0,f=c.length;h<f;h++)u.setXYZ(c[h],ou.x,ou.y,ou.z)}}const au=new Vn;class QT extends Zi{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(8*3),s=new xt;s.setIndex(new dt(n,1)),s.setAttribute("position",new dt(i,3)),super(s,new Gn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&au.setFromObject(this.object),au.isEmpty())return;const t=au.min,n=au.max,i=this.geometry.attributes.position,s=i.array;s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=t.x,s[4]=n.y,s[5]=n.z,s[6]=t.x,s[7]=t.y,s[8]=n.z,s[9]=n.x,s[10]=t.y,s[11]=n.z,s[12]=n.x,s[13]=n.y,s[14]=t.z,s[15]=t.x,s[16]=n.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=n.x,s[22]=t.y,s[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class $T extends Zi{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new xt;s.setIndex(new dt(n,1)),s.setAttribute("position",new Ze(i,3)),super(s,new Gn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class e2 extends Vr{constructor(e,t=1,n=16776960){const i=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new xt;a.setAttribute("position",new Ze(s,3)),a.computeBoundingSphere(),super(a,new Gn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;const c=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],u=new xt;u.setAttribute("position",new Ze(c,3)),u.computeBoundingSphere(),this.add(new cn(u,new Xr({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const pv=new U;let lu,Fd;class t2 extends Ct{constructor(e=new U(0,0,1),t=new U(0,0,0),n=1,i=16776960,s=n*.2,a=s*.2){super(),this.type="ArrowHelper",lu===void 0&&(lu=new xt,lu.setAttribute("position",new Ze([0,0,0,0,1,0],3)),Fd=new Xo(0,.5,1,5,1),Fd.translate(0,-.5,0)),this.position.copy(t),this.line=new Vr(lu,new Gn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new cn(Fd,new Xr({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{pv.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(pv,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class n2 extends Zi{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new xt;i.setAttribute("position",new Ze(t,3)),i.setAttribute("color",new Ze(n,3));const s=new Gn({vertexColors:!0,toneMapped:!1});super(i,s),this.type="AxesHelper"}setColors(e,t,n){const i=new ke,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class i2{constructor(){this.type="ShapePath",this.color=new ke,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Qa,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,a){return this.currentPath.bezierCurveTo(e,t,n,i,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(v){const E=[];for(let w=0,T=v.length;w<T;w++){const L=v[w],R=new Ps;R.curves=L.curves,E.push(R)}return E}function n(v,E){const w=E.length;let T=!1;for(let L=w-1,R=0;R<w;L=R++){let I=E[L],N=E[R],V=N.x-I.x,b=N.y-I.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(I=E[R],V=-V,N=E[L],b=-b),v.y<I.y||v.y>N.y)continue;if(v.y===I.y){if(v.x===I.x)return!0}else{const C=b*(v.x-I.x)-V*(v.y-I.y);if(C===0)return!0;if(C<0)continue;T=!T}}else{if(v.y!==I.y)continue;if(N.x<=v.x&&v.x<=I.x||I.x<=v.x&&v.x<=N.x)return!0}}return T}const i=qi.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,c,u;const h=[];if(s.length===1)return c=s[0],u=new Ps,u.curves=c.curves,h.push(u),h;let f=!i(s[0].getPoints());f=e?!f:f;const d=[],m=[];let g=[],_=0,M;m[_]=void 0,g[_]=[];for(let v=0,E=s.length;v<E;v++)c=s[v],M=c.getPoints(),a=i(M),a=e?!a:a,a?(!f&&m[_]&&_++,m[_]={s:new Ps,p:M},m[_].s.curves=c.curves,f&&_++,g[_]=[]):g[_].push({h:c,p:M[0]});if(!m[0])return t(s);if(m.length>1){let v=!1,E=0;for(let w=0,T=m.length;w<T;w++)d[w]=[];for(let w=0,T=m.length;w<T;w++){const L=g[w];for(let R=0;R<L.length;R++){const I=L[R];let N=!0;for(let V=0;V<m.length;V++)n(I.p,m[V].p)&&(w!==V&&E++,N?(N=!1,d[V].push(I)):v=!0);N&&d[w].push(I)}}E>0&&v===!1&&(g=d)}let y;for(let v=0,E=m.length;v<E;v++){u=m[v].s,h.push(u),y=g[v];for(let w=0,T=y.length;w<T;w++)u.holes.push(y[w].h)}return h}}class r2 extends ji{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}class s2 extends Ri{constructor(e=1,t=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ah}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ah);const o2=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:mp,AddEquation:Br,AddOperation:r_,AdditiveAnimationBlendMode:Ap,AdditiveBlending:Uo,AgXToneMapping:l_,AlphaFormat:yp,AlwaysCompare:w_,AlwaysDepth:Mu,AlwaysStencilFunc:Kd,AmbientLight:Ex,AnimationAction:Lx,AnimationClip:rl,AnimationLoader:oT,AnimationMixer:NT,AnimationObjectGroup:DT,AnimationUtils:nT,ArcCurve:Z_,ArrayCamera:B_,ArrowHelper:t2,AttachedBindMode:Zd,Audio:Px,AudioAnalyser:wT,AudioContext:Qp,AudioListener:yT,AudioLoader:vT,AxesHelper:n2,BackSide:Hn,BasicDepthPacking:p_,BasicShadowMap:zv,BatchedMesh:q_,Bone:zp,BooleanKeyframeTrack:zs,Box2:HT,Box3:Vn,Box3Helper:$T,BoxGeometry:qr,BoxHelper:QT,BufferAttribute:dt,BufferGeometry:xt,BufferGeometryLoader:Rx,ByteType:vp,Cache:pr,Camera:cl,CameraHelper:JT,CanvasTexture:np,CapsuleGeometry:Ah,CatmullRomCurve3:K_,CineonToneMapping:o_,CircleGeometry:Th,ClampToEdgeWrapping:vi,Clock:$p,Color:ke,ColorKeyframeTrack:Zp,ColorManagement:Ot,CompressedArrayTexture:bA,CompressedCubeTexture:AA,CompressedTexture:Eh,CompressedTextureLoader:aT,ConeGeometry:Ch,ConstantAlphaFactor:t_,ConstantColorFactor:$v,Controls:r2,CubeCamera:I_,CubeReflectionMapping:_r,CubeRefractionMapping:Hr,CubeTexture:ul,CubeTextureLoader:lT,CubeUVReflectionMapping:Ho,CubicBezierCurve:Hp,CubicBezierCurve3:J_,CubicInterpolant:gx,CullFaceBack:qd,CullFaceFront:Ov,CullFaceFrontBack:eM,CullFaceNone:Fv,Curve:Ii,CurvePath:$_,CustomBlending:Bv,CustomToneMapping:a_,CylinderGeometry:Xo,Cylindrical:kT,Data3DTexture:Rp,DataArrayTexture:_h,DataTexture:Ti,DataTextureLoader:cT,DataUtils:p1,DecrementStencilOp:pM,DecrementWrapStencilOp:gM,DefaultLoadingManager:xx,DepthFormat:Ts,DepthStencilFormat:Us,DepthTexture:Dp,DetachedBindMode:u_,DirectionalLight:wx,DirectionalLightHelper:KT,DiscreteInterpolant:vx,DisplayP3ColorSpace:vh,DodecahedronGeometry:Rh,DoubleSide:jn,DstAlphaFactor:jv,DstColorFactor:Kv,DynamicCopyUsage:IM,DynamicDrawUsage:bM,DynamicReadUsage:CM,EdgesGeometry:ex,EllipseCurve:bh,EqualCompare:x_,EqualDepth:wu,EqualStencilFunc:yM,EquirectangularReflectionMapping:ka,EquirectangularRefractionMapping:Ha,Euler:Jn,EventDispatcher:ji,ExtrudeGeometry:Ih,FileLoader:yr,Float16BufferAttribute:y1,Float32BufferAttribute:Ze,FloatType:Kn,Fog:Mh,FogExp2:yh,FramebufferTexture:EA,FrontSide:vr,Frustum:hl,GLBufferAttribute:BT,GLSL1:DM,GLSL3:Jd,GreaterCompare:y_,GreaterDepth:bu,GreaterEqualCompare:S_,GreaterEqualDepth:Eu,GreaterEqualStencilFunc:EM,GreaterStencilFunc:SM,GridHelper:jT,Group:Ro,HalfFloatType:Vo,HemisphereLight:yx,HemisphereLightHelper:YT,IcosahedronGeometry:Lh,ImageBitmapLoader:gT,ImageLoader:sl,ImageUtils:A_,IncrementStencilOp:dM,IncrementWrapStencilOp:mM,InstancedBufferAttribute:zo,InstancedBufferGeometry:Cx,InstancedInterleavedBuffer:zT,InstancedMesh:X_,Int16BufferAttribute:_1,Int32BufferAttribute:x1,Int8BufferAttribute:m1,IntType:uh,InterleavedBuffer:Sh,InterleavedBufferAttribute:Ns,Interpolant:gl,InterpolateDiscrete:Wa,InterpolateLinear:$u,InterpolateSmooth:fu,InvertStencilOp:vM,KeepStencilOp:xs,KeyframeTrack:Li,LOD:G_,LatheGeometry:fl,Layers:Rs,LessCompare:__,LessDepth:Su,LessEqualCompare:Tp,LessEqualDepth:Ls,LessEqualStencilFunc:MM,LessStencilFunc:xM,Light:jr,LightProbe:Tx,Line:Vr,Line3:VT,LineBasicMaterial:Gn,LineCurve:Vp,LineCurve3:Q_,LineDashedMaterial:dx,LineLoop:Y_,LineSegments:Zi,LinearDisplayP3ColorSpace:ll,LinearFilter:ln,LinearInterpolant:jp,LinearMipMapLinearFilter:rM,LinearMipMapNearestFilter:iM,LinearMipmapLinearFilter:Gi,LinearMipmapNearestFilter:Ra,LinearSRGBColorSpace:Yi,LinearToneMapping:s_,LinearTransfer:qa,Loader:Qn,LoaderUtils:op,LoadingManager:Kp,LoopOnce:h_,LoopPingPong:d_,LoopRepeat:f_,LuminanceAlphaFormat:wp,LuminanceFormat:Sp,MOUSE:vs,Material:Ln,MaterialLoader:zh,MathUtils:xn,Matrix2:im,Matrix3:gt,Matrix4:st,MaxEquation:Gv,Mesh:cn,MeshBasicMaterial:Xr,MeshDepthMaterial:Up,MeshDistanceMaterial:Np,MeshLambertMaterial:hx,MeshMatcapMaterial:fx,MeshNormalMaterial:ux,MeshPhongMaterial:lx,MeshPhysicalMaterial:ax,MeshStandardMaterial:qp,MeshToonMaterial:cx,MinEquation:Vv,MirroredRepeatWrapping:Ga,MixOperation:i_,MultiplyBlending:jd,MultiplyOperation:ol,NearestFilter:yn,NearestMipMapLinearFilter:nM,NearestMipMapNearestFilter:tM,NearestMipmapLinearFilter:Ao,NearestMipmapNearestFilter:gp,NeutralToneMapping:c_,NeverCompare:v_,NeverDepth:yu,NeverStencilFunc:_M,NoBlending:mr,NoColorSpace:fr,NoToneMapping:Xi,NormalAnimationBlendMode:gh,NormalBlending:As,NotEqualCompare:M_,NotEqualDepth:Au,NotEqualStencilFunc:wM,NumberKeyframeTrack:nl,Object3D:Ct,ObjectLoader:pT,ObjectSpaceNormalMap:g_,OctahedronGeometry:dl,OneFactor:Xv,OneMinusConstantAlphaFactor:n_,OneMinusConstantColorFactor:e_,OneMinusDstAlphaFactor:Zv,OneMinusDstColorFactor:Jv,OneMinusSrcAlphaFactor:xu,OneMinusSrcColorFactor:Yv,OrthographicCamera:kr,P3Primaries:ja,PCFShadowMap:lh,PCFSoftShadowMap:Ca,PMREMGenerator:Qd,Path:Qa,PerspectiveCamera:nn,Plane:hr,PlaneGeometry:Go,PlaneHelper:e2,PointLight:Sx,PointLightHelper:XT,Points:j_,PointsMaterial:Bp,PolarGridHelper:ZT,PolyhedronGeometry:Yr,PositionalAudio:ST,PropertyBinding:It,PropertyMixer:Ix,QuadraticBezierCurve:Gp,QuadraticBezierCurve3:Wp,Quaternion:rn,QuaternionKeyframeTrack:vl,QuaternionLinearInterpolant:_x,RED_GREEN_RGTC2_Format:Ju,RED_RGTC1_Format:bp,REVISION:ah,RGBADepthPacking:m_,RGBAFormat:Pn,RGBAIntegerFormat:mh,RGBA_ASTC_10x10_Format:Xu,RGBA_ASTC_10x5_Format:Vu,RGBA_ASTC_10x6_Format:Gu,RGBA_ASTC_10x8_Format:Wu,RGBA_ASTC_12x10_Format:qu,RGBA_ASTC_12x12_Format:Yu,RGBA_ASTC_4x4_Format:Uu,RGBA_ASTC_5x4_Format:Nu,RGBA_ASTC_5x5_Format:Fu,RGBA_ASTC_6x5_Format:Ou,RGBA_ASTC_6x6_Format:zu,RGBA_ASTC_8x5_Format:Bu,RGBA_ASTC_8x6_Format:ku,RGBA_ASTC_8x8_Format:Hu,RGBA_BPTC_Format:Ua,RGBA_ETC2_EAC_Format:Du,RGBA_PVRTC_2BPPV1_Format:Pu,RGBA_PVRTC_4BPPV1_Format:Ru,RGBA_S3TC_DXT1_Format:Ia,RGBA_S3TC_DXT3_Format:La,RGBA_S3TC_DXT5_Format:Da,RGBDepthPacking:cM,RGBFormat:Mp,RGBIntegerFormat:sM,RGB_BPTC_SIGNED_Format:ju,RGB_BPTC_UNSIGNED_Format:Zu,RGB_ETC1_Format:Iu,RGB_ETC2_Format:Lu,RGB_PVRTC_2BPPV1_Format:Cu,RGB_PVRTC_4BPPV1_Format:Tu,RGB_S3TC_DXT1_Format:Pa,RGDepthPacking:uM,RGFormat:Ep,RGIntegerFormat:ph,RawShaderMaterial:ox,Ray:Os,Raycaster:Dx,Rec709Primaries:Ya,RectAreaLight:bx,RedFormat:dh,RedIntegerFormat:al,ReinhardToneMapping:pp,RenderTarget:T_,RepeatWrapping:Va,ReplaceStencilOp:fM,ReverseSubtractEquation:Hv,RingGeometry:Dh,SIGNED_RED_GREEN_RGTC2_Format:Qu,SIGNED_RED_RGTC1_Format:Ku,SRGBColorSpace:Bn,SRGBTransfer:Gt,Scene:Fp,ShaderChunk:_t,ShaderLib:Ai,ShaderMaterial:Pi,ShadowMaterial:sx,Shape:Ps,ShapeGeometry:Uh,ShapePath:i2,ShapeUtils:qi,ShortType:_p,Skeleton:wh,SkeletonHelper:WT,SkinnedMesh:W_,Source:Es,Sphere:In,SphereGeometry:pl,Spherical:lp,SphericalHarmonics3:Ax,SplineCurve:Xp,SpotLight:Mx,SpotLightHelper:GT,Sprite:V_,SpriteMaterial:Op,SrcAlphaFactor:_u,SrcAlphaSaturateFactor:Qv,SrcColorFactor:qv,StaticCopyUsage:PM,StaticDrawUsage:Za,StaticReadUsage:TM,StereoCamera:_T,StreamCopyUsage:LM,StreamDrawUsage:AM,StreamReadUsage:RM,StringKeyframeTrack:Bs,SubtractEquation:kv,SubtractiveBlending:Yd,TOUCH:_s,TangentSpaceNormalMap:Wr,TetrahedronGeometry:Nh,Texture:$t,TextureLoader:uT,TextureUtils:iA,TorusGeometry:ml,TorusKnotGeometry:Fh,Triangle:Zn,TriangleFanDrawMode:lM,TriangleStripDrawMode:aM,TrianglesDrawMode:oM,TubeGeometry:Oh,UVMapping:ch,Uint16BufferAttribute:Pp,Uint32BufferAttribute:Ip,Uint8BufferAttribute:g1,Uint8ClampedBufferAttribute:v1,Uniform:nm,UniformsGroup:OT,UniformsLib:Ie,UniformsUtils:P_,UnsignedByteType:Ci,UnsignedInt248Type:Ds,UnsignedInt5999Type:xp,UnsignedIntType:xr,UnsignedShort4444Type:hh,UnsignedShort5551Type:fh,UnsignedShortType:No,VSMShadowMap:bi,Vector2:ue,Vector3:U,Vector4:Lt,VectorKeyframeTrack:il,VideoTexture:wA,WebGL3DRenderTarget:r1,WebGLArrayRenderTarget:i1,WebGLCoordinateSystem:Wi,WebGLCubeRenderTarget:L_,WebGLMultipleRenderTargets:s2,WebGLRenderTarget:Ri,WebGLRenderer:k_,WebGLUtils:z_,WebGPUCoordinateSystem:Ka,WireframeGeometry:rx,WrapAroundEnding:Xa,ZeroCurvatureEnding:Ss,ZeroFactor:Wv,ZeroSlopeEnding:ws,ZeroStencilOp:hM,createCanvasElement:b_},Symbol.toStringTag,{value:"Module"}));var Nx={exports:{}},ks={};/**
 * @license React
 * react-reconciler-constants.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ks.ConcurrentRoot=1;ks.ContinuousEventPriority=4;ks.DefaultEventPriority=16;ks.DiscreteEventPriority=1;ks.IdleEventPriority=536870912;ks.LegacyRoot=0;Nx.exports=ks;var Io=Nx.exports;function a2(r){let e;const t=new Set,n=(h,f)=>{const d=typeof h=="function"?h(e):h;if(d!==e){const m=e;e=f?d:Object.assign({},e,d),t.forEach(g=>g(e,m))}},i=()=>e,s=(h,f=i,d=Object.is)=>{console.warn("[DEPRECATED] Please use `subscribeWithSelector` middleware");let m=f(e);function g(){const _=f(e);if(!d(m,_)){const M=m;h(m=_,M)}}return t.add(g),()=>t.delete(g)},u={setState:n,getState:i,subscribe:(h,f,d)=>f||d?s(h,f,d):(t.add(h),()=>t.delete(h)),destroy:()=>t.clear()};return e=r(n,i,u),u}const l2=typeof window>"u"||!window.navigator||/ServerSideRendering|^Deno\//.test(window.navigator.userAgent),mv=l2?pe.useEffect:pe.useLayoutEffect;function c2(r){const e=typeof r=="function"?a2(r):r,t=(n=e.getState,i=Object.is)=>{const[,s]=pe.useReducer(y=>y+1,0),a=e.getState(),c=pe.useRef(a),u=pe.useRef(n),h=pe.useRef(i),f=pe.useRef(!1),d=pe.useRef();d.current===void 0&&(d.current=n(a));let m,g=!1;(c.current!==a||u.current!==n||h.current!==i||f.current)&&(m=n(a),g=!i(d.current,m)),mv(()=>{g&&(d.current=m),c.current=a,u.current=n,h.current=i,f.current=!1});const _=pe.useRef(a);mv(()=>{const y=()=>{try{const E=e.getState(),w=u.current(E);h.current(d.current,w)||(c.current=E,d.current=w,s())}catch{f.current=!0,s()}},v=e.subscribe(y);return e.getState()!==_.current&&y(),v},[]);const M=g?m:d.current;return pe.useDebugValue(M),M};return Object.assign(t,e),t[Symbol.iterator]=function(){console.warn("[useStore, api] = create() is deprecated and will be removed in v4");const n=[t,e];return{next(){const i=n.length<=0;return{value:n.shift(),done:i}}}},t}var Fx={exports:{}},Ox={exports:{}},zx={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(r){function e(k,se){var ne=k.length;k.push(se);e:for(;0<ne;){var le=ne-1>>>1,De=k[le];if(0<i(De,se))k[le]=se,k[ne]=De,ne=le;else break e}}function t(k){return k.length===0?null:k[0]}function n(k){if(k.length===0)return null;var se=k[0],ne=k.pop();if(ne!==se){k[0]=ne;e:for(var le=0,De=k.length,He=De>>>1;le<He;){var ie=2*(le+1)-1,_e=k[ie],Pe=ie+1,Ee=k[Pe];if(0>i(_e,ne))Pe<De&&0>i(Ee,_e)?(k[le]=Ee,k[Pe]=ne,le=Pe):(k[le]=_e,k[ie]=ne,le=ie);else if(Pe<De&&0>i(Ee,ne))k[le]=Ee,k[Pe]=ne,le=Pe;else break e}}return se}function i(k,se){var ne=k.sortIndex-se.sortIndex;return ne!==0?ne:k.id-se.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;r.unstable_now=function(){return s.now()}}else{var a=Date,c=a.now();r.unstable_now=function(){return a.now()-c}}var u=[],h=[],f=1,d=null,m=3,g=!1,_=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function w(k){for(var se=t(h);se!==null;){if(se.callback===null)n(h);else if(se.startTime<=k)n(h),se.sortIndex=se.expirationTime,e(u,se);else break;se=t(h)}}function T(k){if(M=!1,w(k),!_)if(t(u)!==null)_=!0,Z(L);else{var se=t(h);se!==null&&ge(T,se.startTime-k)}}function L(k,se){_=!1,M&&(M=!1,v(N),N=-1),g=!0;var ne=m;try{for(w(se),d=t(u);d!==null&&(!(d.expirationTime>se)||k&&!C());){var le=d.callback;if(typeof le=="function"){d.callback=null,m=d.priorityLevel;var De=le(d.expirationTime<=se);se=r.unstable_now(),typeof De=="function"?d.callback=De:d===t(u)&&n(u),w(se)}else n(u);d=t(u)}if(d!==null)var He=!0;else{var ie=t(h);ie!==null&&ge(T,ie.startTime-se),He=!1}return He}finally{d=null,m=ne,g=!1}}var R=!1,I=null,N=-1,V=5,b=-1;function C(){return!(r.unstable_now()-b<V)}function W(){if(I!==null){var k=r.unstable_now();b=k;var se=!0;try{se=I(!0,k)}finally{se?Y():(R=!1,I=null)}}else R=!1}var Y;if(typeof E=="function")Y=function(){E(W)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,ae=K.port2;K.port1.onmessage=W,Y=function(){ae.postMessage(null)}}else Y=function(){y(W,0)};function Z(k){I=k,R||(R=!0,Y())}function ge(k,se){N=y(function(){k(r.unstable_now())},se)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(k){k.callback=null},r.unstable_continueExecution=function(){_||g||(_=!0,Z(L))},r.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<k?Math.floor(1e3/k):5},r.unstable_getCurrentPriorityLevel=function(){return m},r.unstable_getFirstCallbackNode=function(){return t(u)},r.unstable_next=function(k){switch(m){case 1:case 2:case 3:var se=3;break;default:se=m}var ne=m;m=se;try{return k()}finally{m=ne}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(k,se){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var ne=m;m=k;try{return se()}finally{m=ne}},r.unstable_scheduleCallback=function(k,se,ne){var le=r.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?le+ne:le):ne=le,k){case 1:var De=-1;break;case 2:De=250;break;case 5:De=1073741823;break;case 4:De=1e4;break;default:De=5e3}return De=ne+De,k={id:f++,callback:se,priorityLevel:k,startTime:ne,expirationTime:De,sortIndex:-1},ne>le?(k.sortIndex=ne,e(h,k),t(u)===null&&k===t(h)&&(M?(v(N),N=-1):M=!0,ge(T,ne-le))):(k.sortIndex=De,e(u,k),_||g||(_=!0,Z(L))),k},r.unstable_shouldYield=C,r.unstable_wrapCallback=function(k){var se=m;return function(){var ne=m;m=se;try{return k.apply(this,arguments)}finally{m=ne}}}})(zx);Ox.exports=zx;var cp=Ox.exports;/**
 * @license React
 * react-reconciler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u2=function(e){var t={},n=pe,i=cp,s=Object.assign;function a(o){for(var l="https://reactjs.org/docs/error-decoder.html?invariant="+o,p=1;p<arguments.length;p++)l+="&args[]="+encodeURIComponent(arguments[p]);return"Minified React error #"+o+"; visit "+l+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var c=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,u=Symbol.for("react.element"),h=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),g=Symbol.for("react.provider"),_=Symbol.for("react.context"),M=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),v=Symbol.for("react.suspense_list"),E=Symbol.for("react.memo"),w=Symbol.for("react.lazy"),T=Symbol.for("react.offscreen"),L=Symbol.iterator;function R(o){return o===null||typeof o!="object"?null:(o=L&&o[L]||o["@@iterator"],typeof o=="function"?o:null)}function I(o){if(o==null)return null;if(typeof o=="function")return o.displayName||o.name||null;if(typeof o=="string")return o;switch(o){case f:return"Fragment";case h:return"Portal";case m:return"Profiler";case d:return"StrictMode";case y:return"Suspense";case v:return"SuspenseList"}if(typeof o=="object")switch(o.$$typeof){case _:return(o.displayName||"Context")+".Consumer";case g:return(o._context.displayName||"Context")+".Provider";case M:var l=o.render;return o=o.displayName,o||(o=l.displayName||l.name||"",o=o!==""?"ForwardRef("+o+")":"ForwardRef"),o;case E:return l=o.displayName||null,l!==null?l:I(o.type)||"Memo";case w:l=o._payload,o=o._init;try{return I(o(l))}catch{}}return null}function N(o){var l=o.type;switch(o.tag){case 24:return"Cache";case 9:return(l.displayName||"Context")+".Consumer";case 10:return(l._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return o=l.render,o=o.displayName||o.name||"",l.displayName||(o!==""?"ForwardRef("+o+")":"ForwardRef");case 7:return"Fragment";case 5:return l;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return I(l);case 8:return l===d?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof l=="function")return l.displayName||l.name||null;if(typeof l=="string")return l}return null}function V(o){var l=o,p=o;if(o.alternate)for(;l.return;)l=l.return;else{o=l;do l=o,l.flags&4098&&(p=l.return),o=l.return;while(o)}return l.tag===3?p:null}function b(o){if(V(o)!==o)throw Error(a(188))}function C(o){var l=o.alternate;if(!l){if(l=V(o),l===null)throw Error(a(188));return l!==o?null:o}for(var p=o,x=l;;){var S=p.return;if(S===null)break;var A=S.alternate;if(A===null){if(x=S.return,x!==null){p=x;continue}break}if(S.child===A.child){for(A=S.child;A;){if(A===p)return b(S),o;if(A===x)return b(S),l;A=A.sibling}throw Error(a(188))}if(p.return!==x.return)p=S,x=A;else{for(var z=!1,G=S.child;G;){if(G===p){z=!0,p=S,x=A;break}if(G===x){z=!0,x=S,p=A;break}G=G.sibling}if(!z){for(G=A.child;G;){if(G===p){z=!0,p=A,x=S;break}if(G===x){z=!0,x=A,p=S;break}G=G.sibling}if(!z)throw Error(a(189))}}if(p.alternate!==x)throw Error(a(190))}if(p.tag!==3)throw Error(a(188));return p.stateNode.current===p?o:l}function W(o){return o=C(o),o!==null?Y(o):null}function Y(o){if(o.tag===5||o.tag===6)return o;for(o=o.child;o!==null;){var l=Y(o);if(l!==null)return l;o=o.sibling}return null}function K(o){if(o.tag===5||o.tag===6)return o;for(o=o.child;o!==null;){if(o.tag!==4){var l=K(o);if(l!==null)return l}o=o.sibling}return null}var ae=Array.isArray,Z=e.getPublicInstance,ge=e.getRootHostContext,k=e.getChildHostContext,se=e.prepareForCommit,ne=e.resetAfterCommit,le=e.createInstance,De=e.appendInitialChild,He=e.finalizeInitialChildren,ie=e.prepareUpdate,_e=e.shouldSetTextContent,Pe=e.createTextInstance,Ee=e.scheduleTimeout,ot=e.cancelTimeout,tt=e.noTimeout,lt=e.isPrimaryRenderer,nt=e.supportsMutation,me=e.supportsPersistence,O=e.supportsHydration,Ae=e.getInstanceFromNode,be=e.preparePortalMount,ye=e.getCurrentEventPriority,Te=e.detachDeletedInstance,Ke=e.supportsMicrotasks,Ue=e.scheduleMicrotask,F=e.supportsTestSelectors,P=e.findFiberRoot,J=e.getBoundingRect,ce=e.getTextContent,fe=e.isHiddenSubtree,he=e.matchAccessibilityRole,je=e.setFocusIfFocusable,Ce=e.setupIntersectionObserver,Ne=e.appendChild,At=e.appendChildToContainer,Me=e.commitTextUpdate,Oe=e.commitMount,ut=e.commitUpdate,ht=e.insertBefore,Ge=e.insertInContainerBefore,yt=e.removeChild,H=e.removeChildFromContainer,ve=e.resetTextContent,B=e.hideInstance,xe=e.hideTextInstance,$=e.unhideInstance,de=e.unhideTextInstance,Re=e.clearContainer,Be=e.cloneInstance,wt=e.createContainerChildSet,Rt=e.appendChildToContainerChildSet,Vt=e.finalizeContainerChildren,Mt=e.replaceContainerChildren,Yt=e.cloneHiddenInstance,pn=e.cloneHiddenTextInstance,Ki=e.canHydrateInstance,yl=e.canHydrateTextInstance,Ji=e.canHydrateSuspenseInstance,Vs=e.isSuspenseInstancePending,Gs=e.isSuspenseInstanceFallback,Ml=e.registerSuspenseInstanceRetry,Di=e.getNextHydratableSibling,Sl=e.getFirstHydratableChild,Ws=e.getFirstHydratableChildWithinContainer,wl=e.getFirstHydratableChildWithinSuspenseInstance,El=e.hydrateInstance,Bh=e.hydrateTextInstance,kh=e.hydrateSuspenseInstance,Hh=e.getNextHydratableInstanceAfterSuspenseInstance,D=e.commitHydratedContainer,X=e.commitHydratedSuspenseInstance,ee=e.clearSuspenseBoundary,te=e.clearSuspenseBoundaryFromContainer,j=e.shouldDeleteUnhydratedTailInstances,we=e.didNotMatchHydratedContainerTextInstance,ze=e.didNotMatchHydratedTextInstance,We;function Xe(o){if(We===void 0)try{throw Error()}catch(p){var l=p.stack.trim().match(/\n( *(at )?)/);We=l&&l[1]||""}return`
`+We+o}var at=!1;function ct(o,l){if(!o||at)return"";at=!0;var p=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(l)if(l=function(){throw Error()},Object.defineProperty(l.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(l,[])}catch(Se){var x=Se}Reflect.construct(o,[],l)}else{try{l.call()}catch(Se){x=Se}o.call(l.prototype)}else{try{throw Error()}catch(Se){x=Se}o()}}catch(Se){if(Se&&x&&typeof Se.stack=="string"){for(var S=Se.stack.split(`
`),A=x.stack.split(`
`),z=S.length-1,G=A.length-1;1<=z&&0<=G&&S[z]!==A[G];)G--;for(;1<=z&&0<=G;z--,G--)if(S[z]!==A[G]){if(z!==1||G!==1)do if(z--,G--,0>G||S[z]!==A[G]){var oe=`
`+S[z].replace(" at new "," at ");return o.displayName&&oe.includes("<anonymous>")&&(oe=oe.replace("<anonymous>",o.displayName)),oe}while(1<=z&&0<=G);break}}}finally{at=!1,Error.prepareStackTrace=p}return(o=o?o.displayName||o.name:"")?Xe(o):""}var Je=Object.prototype.hasOwnProperty,Pt=[],Dt=-1;function zt(o){return{current:o}}function Et(o){0>Dt||(o.current=Pt[Dt],Pt[Dt]=null,Dt--)}function $e(o,l){Dt++,Pt[Dt]=o.current,o.current=l}var Ye={},Tt=zt(Ye),ft=zt(!1),un=Ye;function $n(o,l){var p=o.type.contextTypes;if(!p)return Ye;var x=o.stateNode;if(x&&x.__reactInternalMemoizedUnmaskedChildContext===l)return x.__reactInternalMemoizedMaskedChildContext;var S={},A;for(A in p)S[A]=l[A];return x&&(o=o.stateNode,o.__reactInternalMemoizedUnmaskedChildContext=l,o.__reactInternalMemoizedMaskedChildContext=S),S}function Bt(o){return o=o.childContextTypes,o!=null}function Mr(){Et(ft),Et(Tt)}function Xt(o,l,p){if(Tt.current!==Ye)throw Error(a(168));$e(Tt,l),$e(ft,p)}function xi(o,l,p){var x=o.stateNode;if(l=l.childContextTypes,typeof x.getChildContext!="function")return p;x=x.getChildContext();for(var S in x)if(!(S in l))throw Error(a(108,N(o)||"Unknown",S));return s({},p,x)}function Sr(o){return o=(o=o.stateNode)&&o.__reactInternalMemoizedMergedChildContext||Ye,un=Tt.current,$e(Tt,o),$e(ft,ft.current),!0}function Dn(o,l,p){var x=o.stateNode;if(!x)throw Error(a(169));p?(o=xi(o,l,un),x.__reactInternalMemoizedMergedChildContext=o,Et(ft),Et(Tt),$e(Tt,o)):Et(ft),$e(ft,p)}var Un=Math.clz32?Math.clz32:ay,Vh=Math.log,bl=Math.LN2;function ay(o){return o>>>=0,o===0?32:31-(Vh(o)/bl|0)|0}var Al=64,Tl=4194304;function qo(o){switch(o&-o){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return o&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return o&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return o}}function Cl(o,l){var p=o.pendingLanes;if(p===0)return 0;var x=0,S=o.suspendedLanes,A=o.pingedLanes,z=p&268435455;if(z!==0){var G=z&~S;G!==0?x=qo(G):(A&=z,A!==0&&(x=qo(A)))}else z=p&~S,z!==0?x=qo(z):A!==0&&(x=qo(A));if(x===0)return 0;if(l!==0&&l!==x&&!(l&S)&&(S=x&-x,A=l&-l,S>=A||S===16&&(A&4194240)!==0))return l;if(x&4&&(x|=p&16),l=o.entangledLanes,l!==0)for(o=o.entanglements,l&=x;0<l;)p=31-Un(l),S=1<<p,x|=o[p],l&=~S;return x}function ly(o,l){switch(o){case 1:case 2:case 4:return l+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return l+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cy(o,l){for(var p=o.suspendedLanes,x=o.pingedLanes,S=o.expirationTimes,A=o.pendingLanes;0<A;){var z=31-Un(A),G=1<<z,oe=S[z];oe===-1?(!(G&p)||G&x)&&(S[z]=ly(G,l)):oe<=l&&(o.expiredLanes|=G),A&=~G}}function Gh(o){return o=o.pendingLanes&-1073741825,o!==0?o:o&1073741824?1073741824:0}function Wh(o){for(var l=[],p=0;31>p;p++)l.push(o);return l}function Yo(o,l,p){o.pendingLanes|=l,l!==536870912&&(o.suspendedLanes=0,o.pingedLanes=0),o=o.eventTimes,l=31-Un(l),o[l]=p}function uy(o,l){var p=o.pendingLanes&~l;o.pendingLanes=l,o.suspendedLanes=0,o.pingedLanes=0,o.expiredLanes&=l,o.mutableReadLanes&=l,o.entangledLanes&=l,l=o.entanglements;var x=o.eventTimes;for(o=o.expirationTimes;0<p;){var S=31-Un(p),A=1<<S;l[S]=0,x[S]=-1,o[S]=-1,p&=~A}}function Xh(o,l){var p=o.entangledLanes|=l;for(o=o.entanglements;p;){var x=31-Un(p),S=1<<x;S&l|o[x]&l&&(o[x]|=l),p&=~S}}var Ut=0;function om(o){return o&=-o,1<o?4<o?o&268435455?16:536870912:4:1}var qh=i.unstable_scheduleCallback,am=i.unstable_cancelCallback,hy=i.unstable_shouldYield,fy=i.unstable_requestPaint,mn=i.unstable_now,Yh=i.unstable_ImmediatePriority,dy=i.unstable_UserBlockingPriority,jh=i.unstable_NormalPriority,py=i.unstable_IdlePriority,Rl=null,Ui=null;function my(o){if(Ui&&typeof Ui.onCommitFiberRoot=="function")try{Ui.onCommitFiberRoot(Rl,o,void 0,(o.current.flags&128)===128)}catch{}}function gy(o,l){return o===l&&(o!==0||1/o===1/l)||o!==o&&l!==l}var Ni=typeof Object.is=="function"?Object.is:gy,Qi=null,Pl=!1,Zh=!1;function lm(o){Qi===null?Qi=[o]:Qi.push(o)}function vy(o){Pl=!0,lm(o)}function Fi(){if(!Zh&&Qi!==null){Zh=!0;var o=0,l=Ut;try{var p=Qi;for(Ut=1;o<p.length;o++){var x=p[o];do x=x(!0);while(x!==null)}Qi=null,Pl=!1}catch(S){throw Qi!==null&&(Qi=Qi.slice(o+1)),qh(Yh,Fi),S}finally{Ut=l,Zh=!1}}return null}var _y=c.ReactCurrentBatchConfig;function Il(o,l){if(Ni(o,l))return!0;if(typeof o!="object"||o===null||typeof l!="object"||l===null)return!1;var p=Object.keys(o),x=Object.keys(l);if(p.length!==x.length)return!1;for(x=0;x<p.length;x++){var S=p[x];if(!Je.call(l,S)||!Ni(o[S],l[S]))return!1}return!0}function xy(o){switch(o.tag){case 5:return Xe(o.type);case 16:return Xe("Lazy");case 13:return Xe("Suspense");case 19:return Xe("SuspenseList");case 0:case 2:case 15:return o=ct(o.type,!1),o;case 11:return o=ct(o.type.render,!1),o;case 1:return o=ct(o.type,!0),o;default:return""}}function yi(o,l){if(o&&o.defaultProps){l=s({},l),o=o.defaultProps;for(var p in o)l[p]===void 0&&(l[p]=o[p]);return l}return l}var Ll=zt(null),Dl=null,Xs=null,Kh=null;function Jh(){Kh=Xs=Dl=null}function cm(o,l,p){lt?($e(Ll,l._currentValue),l._currentValue=p):($e(Ll,l._currentValue2),l._currentValue2=p)}function Qh(o){var l=Ll.current;Et(Ll),lt?o._currentValue=l:o._currentValue2=l}function $h(o,l,p){for(;o!==null;){var x=o.alternate;if((o.childLanes&l)!==l?(o.childLanes|=l,x!==null&&(x.childLanes|=l)):x!==null&&(x.childLanes&l)!==l&&(x.childLanes|=l),o===p)break;o=o.return}}function qs(o,l){Dl=o,Kh=Xs=null,o=o.dependencies,o!==null&&o.firstContext!==null&&(o.lanes&l&&(ni=!0),o.firstContext=null)}function li(o){var l=lt?o._currentValue:o._currentValue2;if(Kh!==o)if(o={context:o,memoizedValue:l,next:null},Xs===null){if(Dl===null)throw Error(a(308));Xs=o,Dl.dependencies={lanes:0,firstContext:o}}else Xs=Xs.next=o;return l}var Oi=null,wr=!1;function ef(o){o.updateQueue={baseState:o.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function um(o,l){o=o.updateQueue,l.updateQueue===o&&(l.updateQueue={baseState:o.baseState,firstBaseUpdate:o.firstBaseUpdate,lastBaseUpdate:o.lastBaseUpdate,shared:o.shared,effects:o.effects})}function $i(o,l){return{eventTime:o,lane:l,tag:0,payload:null,callback:null,next:null}}function Er(o,l){var p=o.updateQueue;p!==null&&(p=p.shared,sn!==null&&o.mode&1&&!(bt&2)?(o=p.interleaved,o===null?(l.next=l,Oi===null?Oi=[p]:Oi.push(p)):(l.next=o.next,o.next=l),p.interleaved=l):(o=p.pending,o===null?l.next=l:(l.next=o.next,o.next=l),p.pending=l))}function Ul(o,l,p){if(l=l.updateQueue,l!==null&&(l=l.shared,(p&4194240)!==0)){var x=l.lanes;x&=o.pendingLanes,p|=x,l.lanes=p,Xh(o,p)}}function hm(o,l){var p=o.updateQueue,x=o.alternate;if(x!==null&&(x=x.updateQueue,p===x)){var S=null,A=null;if(p=p.firstBaseUpdate,p!==null){do{var z={eventTime:p.eventTime,lane:p.lane,tag:p.tag,payload:p.payload,callback:p.callback,next:null};A===null?S=A=z:A=A.next=z,p=p.next}while(p!==null);A===null?S=A=l:A=A.next=l}else S=A=l;p={baseState:x.baseState,firstBaseUpdate:S,lastBaseUpdate:A,shared:x.shared,effects:x.effects},o.updateQueue=p;return}o=p.lastBaseUpdate,o===null?p.firstBaseUpdate=l:o.next=l,p.lastBaseUpdate=l}function Nl(o,l,p,x){var S=o.updateQueue;wr=!1;var A=S.firstBaseUpdate,z=S.lastBaseUpdate,G=S.shared.pending;if(G!==null){S.shared.pending=null;var oe=G,Se=oe.next;oe.next=null,z===null?A=Se:z.next=Se,z=oe;var qe=o.alternate;qe!==null&&(qe=qe.updateQueue,G=qe.lastBaseUpdate,G!==z&&(G===null?qe.firstBaseUpdate=Se:G.next=Se,qe.lastBaseUpdate=oe))}if(A!==null){var pt=S.baseState;z=0,qe=Se=oe=null,G=A;do{var it=G.lane,kt=G.eventTime;if((x&it)===it){qe!==null&&(qe=qe.next={eventTime:kt,lane:0,tag:G.tag,payload:G.payload,callback:G.callback,next:null});e:{var et=o,bn=G;switch(it=l,kt=p,bn.tag){case 1:if(et=bn.payload,typeof et=="function"){pt=et.call(kt,pt,it);break e}pt=et;break e;case 3:et.flags=et.flags&-65537|128;case 0:if(et=bn.payload,it=typeof et=="function"?et.call(kt,pt,it):et,it==null)break e;pt=s({},pt,it);break e;case 2:wr=!0}}G.callback!==null&&G.lane!==0&&(o.flags|=64,it=S.effects,it===null?S.effects=[G]:it.push(G))}else kt={eventTime:kt,lane:it,tag:G.tag,payload:G.payload,callback:G.callback,next:null},qe===null?(Se=qe=kt,oe=pt):qe=qe.next=kt,z|=it;if(G=G.next,G===null){if(G=S.shared.pending,G===null)break;it=G,G=it.next,it.next=null,S.lastBaseUpdate=it,S.shared.pending=null}}while(!0);if(qe===null&&(oe=pt),S.baseState=oe,S.firstBaseUpdate=Se,S.lastBaseUpdate=qe,l=S.shared.interleaved,l!==null){S=l;do z|=S.lane,S=S.next;while(S!==l)}else A===null&&(S.shared.lanes=0);to|=z,o.lanes=z,o.memoizedState=pt}}function fm(o,l,p){if(o=l.effects,l.effects=null,o!==null)for(l=0;l<o.length;l++){var x=o[l],S=x.callback;if(S!==null){if(x.callback=null,x=p,typeof S!="function")throw Error(a(191,S));S.call(x)}}}var dm=new n.Component().refs;function tf(o,l,p,x){l=o.memoizedState,p=p(x,l),p=p==null?l:s({},l,p),o.memoizedState=p,o.lanes===0&&(o.updateQueue.baseState=p)}var Fl={isMounted:function(o){return(o=o._reactInternals)?V(o)===o:!1},enqueueSetState:function(o,l,p){o=o._reactInternals;var x=Fn(),S=Tr(o),A=$i(x,S);A.payload=l,p!=null&&(A.callback=p),Er(o,A),l=di(o,S,x),l!==null&&Ul(l,o,S)},enqueueReplaceState:function(o,l,p){o=o._reactInternals;var x=Fn(),S=Tr(o),A=$i(x,S);A.tag=1,A.payload=l,p!=null&&(A.callback=p),Er(o,A),l=di(o,S,x),l!==null&&Ul(l,o,S)},enqueueForceUpdate:function(o,l){o=o._reactInternals;var p=Fn(),x=Tr(o),S=$i(p,x);S.tag=2,l!=null&&(S.callback=l),Er(o,S),l=di(o,x,p),l!==null&&Ul(l,o,x)}};function pm(o,l,p,x,S,A,z){return o=o.stateNode,typeof o.shouldComponentUpdate=="function"?o.shouldComponentUpdate(x,A,z):l.prototype&&l.prototype.isPureReactComponent?!Il(p,x)||!Il(S,A):!0}function mm(o,l,p){var x=!1,S=Ye,A=l.contextType;return typeof A=="object"&&A!==null?A=li(A):(S=Bt(l)?un:Tt.current,x=l.contextTypes,A=(x=x!=null)?$n(o,S):Ye),l=new l(p,A),o.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Fl,o.stateNode=l,l._reactInternals=o,x&&(o=o.stateNode,o.__reactInternalMemoizedUnmaskedChildContext=S,o.__reactInternalMemoizedMaskedChildContext=A),l}function gm(o,l,p,x){o=l.state,typeof l.componentWillReceiveProps=="function"&&l.componentWillReceiveProps(p,x),typeof l.UNSAFE_componentWillReceiveProps=="function"&&l.UNSAFE_componentWillReceiveProps(p,x),l.state!==o&&Fl.enqueueReplaceState(l,l.state,null)}function nf(o,l,p,x){var S=o.stateNode;S.props=p,S.state=o.memoizedState,S.refs=dm,ef(o);var A=l.contextType;typeof A=="object"&&A!==null?S.context=li(A):(A=Bt(l)?un:Tt.current,S.context=$n(o,A)),S.state=o.memoizedState,A=l.getDerivedStateFromProps,typeof A=="function"&&(tf(o,l,A,p),S.state=o.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof S.getSnapshotBeforeUpdate=="function"||typeof S.UNSAFE_componentWillMount!="function"&&typeof S.componentWillMount!="function"||(l=S.state,typeof S.componentWillMount=="function"&&S.componentWillMount(),typeof S.UNSAFE_componentWillMount=="function"&&S.UNSAFE_componentWillMount(),l!==S.state&&Fl.enqueueReplaceState(S,S.state,null),Nl(o,p,S,x),S.state=o.memoizedState),typeof S.componentDidMount=="function"&&(o.flags|=4194308)}var Ys=[],js=0,Ol=null,zl=0,ci=[],ui=0,Kr=null,er=1,tr="";function Jr(o,l){Ys[js++]=zl,Ys[js++]=Ol,Ol=o,zl=l}function vm(o,l,p){ci[ui++]=er,ci[ui++]=tr,ci[ui++]=Kr,Kr=o;var x=er;o=tr;var S=32-Un(x)-1;x&=~(1<<S),p+=1;var A=32-Un(l)+S;if(30<A){var z=S-S%5;A=(x&(1<<z)-1).toString(32),x>>=z,S-=z,er=1<<32-Un(l)+S|p<<S|x,tr=A+o}else er=1<<A|p<<S|x,tr=o}function rf(o){o.return!==null&&(Jr(o,1),vm(o,1,0))}function sf(o){for(;o===Ol;)Ol=Ys[--js],Ys[js]=null,zl=Ys[--js],Ys[js]=null;for(;o===Kr;)Kr=ci[--ui],ci[ui]=null,tr=ci[--ui],ci[ui]=null,er=ci[--ui],ci[ui]=null}var ei=null,ti=null,qt=!1,jo=!1,Mi=null;function _m(o,l){var p=pi(5,null,null,0);p.elementType="DELETED",p.stateNode=l,p.return=o,l=o.deletions,l===null?(o.deletions=[p],o.flags|=16):l.push(p)}function xm(o,l){switch(o.tag){case 5:return l=Ki(l,o.type,o.pendingProps),l!==null?(o.stateNode=l,ei=o,ti=Sl(l),!0):!1;case 6:return l=yl(l,o.pendingProps),l!==null?(o.stateNode=l,ei=o,ti=null,!0):!1;case 13:if(l=Ji(l),l!==null){var p=Kr!==null?{id:er,overflow:tr}:null;return o.memoizedState={dehydrated:l,treeContext:p,retryLane:1073741824},p=pi(18,null,null,0),p.stateNode=l,p.return=o,o.child=p,ei=o,ti=null,!0}return!1;default:return!1}}function of(o){return(o.mode&1)!==0&&(o.flags&128)===0}function af(o){if(qt){var l=ti;if(l){var p=l;if(!xm(o,l)){if(of(o))throw Error(a(418));l=Di(p);var x=ei;l&&xm(o,l)?_m(x,p):(o.flags=o.flags&-4097|2,qt=!1,ei=o)}}else{if(of(o))throw Error(a(418));o.flags=o.flags&-4097|2,qt=!1,ei=o}}}function ym(o){for(o=o.return;o!==null&&o.tag!==5&&o.tag!==3&&o.tag!==13;)o=o.return;ei=o}function Zo(o){if(!O||o!==ei)return!1;if(!qt)return ym(o),qt=!0,!1;if(o.tag!==3&&(o.tag!==5||j(o.type)&&!_e(o.type,o.memoizedProps))){var l=ti;if(l){if(of(o)){for(o=ti;o;)o=Di(o);throw Error(a(418))}for(;l;)_m(o,l),l=Di(l)}}if(ym(o),o.tag===13){if(!O)throw Error(a(316));if(o=o.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(a(317));ti=Hh(o)}else ti=ei?Di(o.stateNode):null;return!0}function Zs(){O&&(ti=ei=null,jo=qt=!1)}function lf(o){Mi===null?Mi=[o]:Mi.push(o)}function Ko(o,l,p){if(o=p.ref,o!==null&&typeof o!="function"&&typeof o!="object"){if(p._owner){if(p=p._owner,p){if(p.tag!==1)throw Error(a(309));var x=p.stateNode}if(!x)throw Error(a(147,o));var S=x,A=""+o;return l!==null&&l.ref!==null&&typeof l.ref=="function"&&l.ref._stringRef===A?l.ref:(l=function(z){var G=S.refs;G===dm&&(G=S.refs={}),z===null?delete G[A]:G[A]=z},l._stringRef=A,l)}if(typeof o!="string")throw Error(a(284));if(!p._owner)throw Error(a(290,o))}return o}function Bl(o,l){throw o=Object.prototype.toString.call(l),Error(a(31,o==="[object Object]"?"object with keys {"+Object.keys(l).join(", ")+"}":o))}function Mm(o){var l=o._init;return l(o._payload)}function Sm(o){function l(Q,q){if(o){var re=Q.deletions;re===null?(Q.deletions=[q],Q.flags|=16):re.push(q)}}function p(Q,q){if(!o)return null;for(;q!==null;)l(Q,q),q=q.sibling;return null}function x(Q,q){for(Q=new Map;q!==null;)q.key!==null?Q.set(q.key,q):Q.set(q.index,q),q=q.sibling;return Q}function S(Q,q){return Q=Rr(Q,q),Q.index=0,Q.sibling=null,Q}function A(Q,q,re){return Q.index=re,o?(re=Q.alternate,re!==null?(re=re.index,re<q?(Q.flags|=2,q):re):(Q.flags|=2,q)):(Q.flags|=1048576,q)}function z(Q){return o&&Q.alternate===null&&(Q.flags|=2),Q}function G(Q,q,re,Fe){return q===null||q.tag!==6?(q=Xf(re,Q.mode,Fe),q.return=Q,q):(q=S(q,re),q.return=Q,q)}function oe(Q,q,re,Fe){var Qe=re.type;return Qe===f?qe(Q,q,re.props.children,Fe,re.key):q!==null&&(q.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===w&&Mm(Qe)===q.type)?(Fe=S(q,re.props),Fe.ref=Ko(Q,q,re),Fe.return=Q,Fe):(Fe=gc(re.type,re.key,re.props,null,Q.mode,Fe),Fe.ref=Ko(Q,q,re),Fe.return=Q,Fe)}function Se(Q,q,re,Fe){return q===null||q.tag!==4||q.stateNode.containerInfo!==re.containerInfo||q.stateNode.implementation!==re.implementation?(q=qf(re,Q.mode,Fe),q.return=Q,q):(q=S(q,re.children||[]),q.return=Q,q)}function qe(Q,q,re,Fe,Qe){return q===null||q.tag!==7?(q=rs(re,Q.mode,Fe,Qe),q.return=Q,q):(q=S(q,re),q.return=Q,q)}function pt(Q,q,re){if(typeof q=="string"&&q!==""||typeof q=="number")return q=Xf(""+q,Q.mode,re),q.return=Q,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case u:return re=gc(q.type,q.key,q.props,null,Q.mode,re),re.ref=Ko(Q,null,q),re.return=Q,re;case h:return q=qf(q,Q.mode,re),q.return=Q,q;case w:var Fe=q._init;return pt(Q,Fe(q._payload),re)}if(ae(q)||R(q))return q=rs(q,Q.mode,re,null),q.return=Q,q;Bl(Q,q)}return null}function it(Q,q,re,Fe){var Qe=q!==null?q.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return Qe!==null?null:G(Q,q,""+re,Fe);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case u:return re.key===Qe?oe(Q,q,re,Fe):null;case h:return re.key===Qe?Se(Q,q,re,Fe):null;case w:return Qe=re._init,it(Q,q,Qe(re._payload),Fe)}if(ae(re)||R(re))return Qe!==null?null:qe(Q,q,re,Fe,null);Bl(Q,re)}return null}function kt(Q,q,re,Fe,Qe){if(typeof Fe=="string"&&Fe!==""||typeof Fe=="number")return Q=Q.get(re)||null,G(q,Q,""+Fe,Qe);if(typeof Fe=="object"&&Fe!==null){switch(Fe.$$typeof){case u:return Q=Q.get(Fe.key===null?re:Fe.key)||null,oe(q,Q,Fe,Qe);case h:return Q=Q.get(Fe.key===null?re:Fe.key)||null,Se(q,Q,Fe,Qe);case w:var St=Fe._init;return kt(Q,q,re,St(Fe._payload),Qe)}if(ae(Fe)||R(Fe))return Q=Q.get(re)||null,qe(q,Q,Fe,Qe,null);Bl(q,Fe)}return null}function et(Q,q,re,Fe){for(var Qe=null,St=null,mt=q,Nt=q=0,vn=null;mt!==null&&Nt<re.length;Nt++){mt.index>Nt?(vn=mt,mt=null):vn=mt.sibling;var Ft=it(Q,mt,re[Nt],Fe);if(Ft===null){mt===null&&(mt=vn);break}o&&mt&&Ft.alternate===null&&l(Q,mt),q=A(Ft,q,Nt),St===null?Qe=Ft:St.sibling=Ft,St=Ft,mt=vn}if(Nt===re.length)return p(Q,mt),qt&&Jr(Q,Nt),Qe;if(mt===null){for(;Nt<re.length;Nt++)mt=pt(Q,re[Nt],Fe),mt!==null&&(q=A(mt,q,Nt),St===null?Qe=mt:St.sibling=mt,St=mt);return qt&&Jr(Q,Nt),Qe}for(mt=x(Q,mt);Nt<re.length;Nt++)vn=kt(mt,Q,Nt,re[Nt],Fe),vn!==null&&(o&&vn.alternate!==null&&mt.delete(vn.key===null?Nt:vn.key),q=A(vn,q,Nt),St===null?Qe=vn:St.sibling=vn,St=vn);return o&&mt.forEach(function(Pr){return l(Q,Pr)}),qt&&Jr(Q,Nt),Qe}function bn(Q,q,re,Fe){var Qe=R(re);if(typeof Qe!="function")throw Error(a(150));if(re=Qe.call(re),re==null)throw Error(a(151));for(var St=Qe=null,mt=q,Nt=q=0,vn=null,Ft=re.next();mt!==null&&!Ft.done;Nt++,Ft=re.next()){mt.index>Nt?(vn=mt,mt=null):vn=mt.sibling;var Pr=it(Q,mt,Ft.value,Fe);if(Pr===null){mt===null&&(mt=vn);break}o&&mt&&Pr.alternate===null&&l(Q,mt),q=A(Pr,q,Nt),St===null?Qe=Pr:St.sibling=Pr,St=Pr,mt=vn}if(Ft.done)return p(Q,mt),qt&&Jr(Q,Nt),Qe;if(mt===null){for(;!Ft.done;Nt++,Ft=re.next())Ft=pt(Q,Ft.value,Fe),Ft!==null&&(q=A(Ft,q,Nt),St===null?Qe=Ft:St.sibling=Ft,St=Ft);return qt&&Jr(Q,Nt),Qe}for(mt=x(Q,mt);!Ft.done;Nt++,Ft=re.next())Ft=kt(mt,Q,Nt,Ft.value,Fe),Ft!==null&&(o&&Ft.alternate!==null&&mt.delete(Ft.key===null?Nt:Ft.key),q=A(Ft,q,Nt),St===null?Qe=Ft:St.sibling=Ft,St=Ft);return o&&mt.forEach(function(Zy){return l(Q,Zy)}),qt&&Jr(Q,Nt),Qe}function mi(Q,q,re,Fe){if(typeof re=="object"&&re!==null&&re.type===f&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case u:e:{for(var Qe=re.key,St=q;St!==null;){if(St.key===Qe){if(Qe=re.type,Qe===f){if(St.tag===7){p(Q,St.sibling),q=S(St,re.props.children),q.return=Q,Q=q;break e}}else if(St.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===w&&Mm(Qe)===St.type){p(Q,St.sibling),q=S(St,re.props),q.ref=Ko(Q,St,re),q.return=Q,Q=q;break e}p(Q,St);break}else l(Q,St);St=St.sibling}re.type===f?(q=rs(re.props.children,Q.mode,Fe,re.key),q.return=Q,Q=q):(Fe=gc(re.type,re.key,re.props,null,Q.mode,Fe),Fe.ref=Ko(Q,q,re),Fe.return=Q,Q=Fe)}return z(Q);case h:e:{for(St=re.key;q!==null;){if(q.key===St)if(q.tag===4&&q.stateNode.containerInfo===re.containerInfo&&q.stateNode.implementation===re.implementation){p(Q,q.sibling),q=S(q,re.children||[]),q.return=Q,Q=q;break e}else{p(Q,q);break}else l(Q,q);q=q.sibling}q=qf(re,Q.mode,Fe),q.return=Q,Q=q}return z(Q);case w:return St=re._init,mi(Q,q,St(re._payload),Fe)}if(ae(re))return et(Q,q,re,Fe);if(R(re))return bn(Q,q,re,Fe);Bl(Q,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,q!==null&&q.tag===6?(p(Q,q.sibling),q=S(q,re),q.return=Q,Q=q):(p(Q,q),q=Xf(re,Q.mode,Fe),q.return=Q,Q=q),z(Q)):p(Q,q)}return mi}var Ks=Sm(!0),wm=Sm(!1),Jo={},hi=zt(Jo),Qo=zt(Jo),Js=zt(Jo);function zi(o){if(o===Jo)throw Error(a(174));return o}function cf(o,l){$e(Js,l),$e(Qo,o),$e(hi,Jo),o=ge(l),Et(hi),$e(hi,o)}function Qs(){Et(hi),Et(Qo),Et(Js)}function Em(o){var l=zi(Js.current),p=zi(hi.current);l=k(p,o.type,l),p!==l&&($e(Qo,o),$e(hi,l))}function uf(o){Qo.current===o&&(Et(hi),Et(Qo))}var jt=zt(0);function kl(o){for(var l=o;l!==null;){if(l.tag===13){var p=l.memoizedState;if(p!==null&&(p=p.dehydrated,p===null||Vs(p)||Gs(p)))return l}else if(l.tag===19&&l.memoizedProps.revealOrder!==void 0){if(l.flags&128)return l}else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===o)break;for(;l.sibling===null;){if(l.return===null||l.return===o)return null;l=l.return}l.sibling.return=l.return,l=l.sibling}return null}var hf=[];function ff(){for(var o=0;o<hf.length;o++){var l=hf[o];lt?l._workInProgressVersionPrimary=null:l._workInProgressVersionSecondary=null}hf.length=0}var Hl=c.ReactCurrentDispatcher,fi=c.ReactCurrentBatchConfig,$s=0,Kt=null,Sn=null,gn=null,Vl=!1,$o=!1,ea=0,yy=0;function wn(){throw Error(a(321))}function df(o,l){if(l===null)return!1;for(var p=0;p<l.length&&p<o.length;p++)if(!Ni(o[p],l[p]))return!1;return!0}function pf(o,l,p,x,S,A){if($s=A,Kt=l,l.memoizedState=null,l.updateQueue=null,l.lanes=0,Hl.current=o===null||o.memoizedState===null?Ey:by,o=p(x,S),$o){A=0;do{if($o=!1,ea=0,25<=A)throw Error(a(301));A+=1,gn=Sn=null,l.updateQueue=null,Hl.current=Ay,o=p(x,S)}while($o)}if(Hl.current=Yl,l=Sn!==null&&Sn.next!==null,$s=0,gn=Sn=Kt=null,Vl=!1,l)throw Error(a(300));return o}function mf(){var o=ea!==0;return ea=0,o}function nr(){var o={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Kt.memoizedState=gn=o:gn=gn.next=o,gn}function Bi(){if(Sn===null){var o=Kt.alternate;o=o!==null?o.memoizedState:null}else o=Sn.next;var l=gn===null?Kt.memoizedState:gn.next;if(l!==null)gn=l,Sn=o;else{if(o===null)throw Error(a(310));Sn=o,o={memoizedState:Sn.memoizedState,baseState:Sn.baseState,baseQueue:Sn.baseQueue,queue:Sn.queue,next:null},gn===null?Kt.memoizedState=gn=o:gn=gn.next=o}return gn}function Qr(o,l){return typeof l=="function"?l(o):l}function Gl(o){var l=Bi(),p=l.queue;if(p===null)throw Error(a(311));p.lastRenderedReducer=o;var x=Sn,S=x.baseQueue,A=p.pending;if(A!==null){if(S!==null){var z=S.next;S.next=A.next,A.next=z}x.baseQueue=S=A,p.pending=null}if(S!==null){A=S.next,x=x.baseState;var G=z=null,oe=null,Se=A;do{var qe=Se.lane;if(($s&qe)===qe)oe!==null&&(oe=oe.next={lane:0,action:Se.action,hasEagerState:Se.hasEagerState,eagerState:Se.eagerState,next:null}),x=Se.hasEagerState?Se.eagerState:o(x,Se.action);else{var pt={lane:qe,action:Se.action,hasEagerState:Se.hasEagerState,eagerState:Se.eagerState,next:null};oe===null?(G=oe=pt,z=x):oe=oe.next=pt,Kt.lanes|=qe,to|=qe}Se=Se.next}while(Se!==null&&Se!==A);oe===null?z=x:oe.next=G,Ni(x,l.memoizedState)||(ni=!0),l.memoizedState=x,l.baseState=z,l.baseQueue=oe,p.lastRenderedState=x}if(o=p.interleaved,o!==null){S=o;do A=S.lane,Kt.lanes|=A,to|=A,S=S.next;while(S!==o)}else S===null&&(p.lanes=0);return[l.memoizedState,p.dispatch]}function Wl(o){var l=Bi(),p=l.queue;if(p===null)throw Error(a(311));p.lastRenderedReducer=o;var x=p.dispatch,S=p.pending,A=l.memoizedState;if(S!==null){p.pending=null;var z=S=S.next;do A=o(A,z.action),z=z.next;while(z!==S);Ni(A,l.memoizedState)||(ni=!0),l.memoizedState=A,l.baseQueue===null&&(l.baseState=A),p.lastRenderedState=A}return[A,x]}function bm(){}function Am(o,l){var p=Kt,x=Bi(),S=l(),A=!Ni(x.memoizedState,S);if(A&&(x.memoizedState=S,ni=!0),x=x.queue,na(Rm.bind(null,p,x,o),[o]),x.getSnapshot!==l||A||gn!==null&&gn.memoizedState.tag&1){if(p.flags|=2048,ta(9,Cm.bind(null,p,x,S,l),void 0,null),sn===null)throw Error(a(349));$s&30||Tm(p,l,S)}return S}function Tm(o,l,p){o.flags|=16384,o={getSnapshot:l,value:p},l=Kt.updateQueue,l===null?(l={lastEffect:null,stores:null},Kt.updateQueue=l,l.stores=[o]):(p=l.stores,p===null?l.stores=[o]:p.push(o))}function Cm(o,l,p,x){l.value=p,l.getSnapshot=x,Pm(l)&&di(o,1,-1)}function Rm(o,l,p){return p(function(){Pm(l)&&di(o,1,-1)})}function Pm(o){var l=o.getSnapshot;o=o.value;try{var p=l();return!Ni(o,p)}catch{return!0}}function gf(o){var l=nr();return typeof o=="function"&&(o=o()),l.memoizedState=l.baseState=o,o={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Qr,lastRenderedState:o},l.queue=o,o=o.dispatch=wy.bind(null,Kt,o),[l.memoizedState,o]}function ta(o,l,p,x){return o={tag:o,create:l,destroy:p,deps:x,next:null},l=Kt.updateQueue,l===null?(l={lastEffect:null,stores:null},Kt.updateQueue=l,l.lastEffect=o.next=o):(p=l.lastEffect,p===null?l.lastEffect=o.next=o:(x=p.next,p.next=o,o.next=x,l.lastEffect=o)),o}function Im(){return Bi().memoizedState}function Xl(o,l,p,x){var S=nr();Kt.flags|=o,S.memoizedState=ta(1|l,p,void 0,x===void 0?null:x)}function ql(o,l,p,x){var S=Bi();x=x===void 0?null:x;var A=void 0;if(Sn!==null){var z=Sn.memoizedState;if(A=z.destroy,x!==null&&df(x,z.deps)){S.memoizedState=ta(l,p,A,x);return}}Kt.flags|=o,S.memoizedState=ta(1|l,p,A,x)}function vf(o,l){return Xl(8390656,8,o,l)}function na(o,l){return ql(2048,8,o,l)}function Lm(o,l){return ql(4,2,o,l)}function Dm(o,l){return ql(4,4,o,l)}function Um(o,l){if(typeof l=="function")return o=o(),l(o),function(){l(null)};if(l!=null)return o=o(),l.current=o,function(){l.current=null}}function Nm(o,l,p){return p=p!=null?p.concat([o]):null,ql(4,4,Um.bind(null,l,o),p)}function _f(){}function Fm(o,l){var p=Bi();l=l===void 0?null:l;var x=p.memoizedState;return x!==null&&l!==null&&df(l,x[1])?x[0]:(p.memoizedState=[o,l],o)}function Om(o,l){var p=Bi();l=l===void 0?null:l;var x=p.memoizedState;return x!==null&&l!==null&&df(l,x[1])?x[0]:(o=o(),p.memoizedState=[o,l],o)}function My(o,l){var p=Ut;Ut=p!==0&&4>p?p:4,o(!0);var x=fi.transition;fi.transition={};try{o(!1),l()}finally{Ut=p,fi.transition=x}}function zm(){return Bi().memoizedState}function Sy(o,l,p){var x=Tr(o);p={lane:x,action:p,hasEagerState:!1,eagerState:null,next:null},Bm(o)?km(l,p):(Hm(o,l,p),p=Fn(),o=di(o,x,p),o!==null&&Vm(o,l,x))}function wy(o,l,p){var x=Tr(o),S={lane:x,action:p,hasEagerState:!1,eagerState:null,next:null};if(Bm(o))km(l,S);else{Hm(o,l,S);var A=o.alternate;if(o.lanes===0&&(A===null||A.lanes===0)&&(A=l.lastRenderedReducer,A!==null))try{var z=l.lastRenderedState,G=A(z,p);if(S.hasEagerState=!0,S.eagerState=G,Ni(G,z))return}catch{}finally{}p=Fn(),o=di(o,x,p),o!==null&&Vm(o,l,x)}}function Bm(o){var l=o.alternate;return o===Kt||l!==null&&l===Kt}function km(o,l){$o=Vl=!0;var p=o.pending;p===null?l.next=l:(l.next=p.next,p.next=l),o.pending=l}function Hm(o,l,p){sn!==null&&o.mode&1&&!(bt&2)?(o=l.interleaved,o===null?(p.next=p,Oi===null?Oi=[l]:Oi.push(l)):(p.next=o.next,o.next=p),l.interleaved=p):(o=l.pending,o===null?p.next=p:(p.next=o.next,o.next=p),l.pending=p)}function Vm(o,l,p){if(p&4194240){var x=l.lanes;x&=o.pendingLanes,p|=x,l.lanes=p,Xh(o,p)}}var Yl={readContext:li,useCallback:wn,useContext:wn,useEffect:wn,useImperativeHandle:wn,useInsertionEffect:wn,useLayoutEffect:wn,useMemo:wn,useReducer:wn,useRef:wn,useState:wn,useDebugValue:wn,useDeferredValue:wn,useTransition:wn,useMutableSource:wn,useSyncExternalStore:wn,useId:wn,unstable_isNewReconciler:!1},Ey={readContext:li,useCallback:function(o,l){return nr().memoizedState=[o,l===void 0?null:l],o},useContext:li,useEffect:vf,useImperativeHandle:function(o,l,p){return p=p!=null?p.concat([o]):null,Xl(4194308,4,Um.bind(null,l,o),p)},useLayoutEffect:function(o,l){return Xl(4194308,4,o,l)},useInsertionEffect:function(o,l){return Xl(4,2,o,l)},useMemo:function(o,l){var p=nr();return l=l===void 0?null:l,o=o(),p.memoizedState=[o,l],o},useReducer:function(o,l,p){var x=nr();return l=p!==void 0?p(l):l,x.memoizedState=x.baseState=l,o={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:o,lastRenderedState:l},x.queue=o,o=o.dispatch=Sy.bind(null,Kt,o),[x.memoizedState,o]},useRef:function(o){var l=nr();return o={current:o},l.memoizedState=o},useState:gf,useDebugValue:_f,useDeferredValue:function(o){var l=gf(o),p=l[0],x=l[1];return vf(function(){var S=fi.transition;fi.transition={};try{x(o)}finally{fi.transition=S}},[o]),p},useTransition:function(){var o=gf(!1),l=o[0];return o=My.bind(null,o[1]),nr().memoizedState=o,[l,o]},useMutableSource:function(){},useSyncExternalStore:function(o,l,p){var x=Kt,S=nr();if(qt){if(p===void 0)throw Error(a(407));p=p()}else{if(p=l(),sn===null)throw Error(a(349));$s&30||Tm(x,l,p)}S.memoizedState=p;var A={value:p,getSnapshot:l};return S.queue=A,vf(Rm.bind(null,x,A,o),[o]),x.flags|=2048,ta(9,Cm.bind(null,x,A,p,l),void 0,null),p},useId:function(){var o=nr(),l=sn.identifierPrefix;if(qt){var p=tr,x=er;p=(x&~(1<<32-Un(x)-1)).toString(32)+p,l=":"+l+"R"+p,p=ea++,0<p&&(l+="H"+p.toString(32)),l+=":"}else p=yy++,l=":"+l+"r"+p.toString(32)+":";return o.memoizedState=l},unstable_isNewReconciler:!1},by={readContext:li,useCallback:Fm,useContext:li,useEffect:na,useImperativeHandle:Nm,useInsertionEffect:Lm,useLayoutEffect:Dm,useMemo:Om,useReducer:Gl,useRef:Im,useState:function(){return Gl(Qr)},useDebugValue:_f,useDeferredValue:function(o){var l=Gl(Qr),p=l[0],x=l[1];return na(function(){var S=fi.transition;fi.transition={};try{x(o)}finally{fi.transition=S}},[o]),p},useTransition:function(){var o=Gl(Qr)[0],l=Bi().memoizedState;return[o,l]},useMutableSource:bm,useSyncExternalStore:Am,useId:zm,unstable_isNewReconciler:!1},Ay={readContext:li,useCallback:Fm,useContext:li,useEffect:na,useImperativeHandle:Nm,useInsertionEffect:Lm,useLayoutEffect:Dm,useMemo:Om,useReducer:Wl,useRef:Im,useState:function(){return Wl(Qr)},useDebugValue:_f,useDeferredValue:function(o){var l=Wl(Qr),p=l[0],x=l[1];return na(function(){var S=fi.transition;fi.transition={};try{x(o)}finally{fi.transition=S}},[o]),p},useTransition:function(){var o=Wl(Qr)[0],l=Bi().memoizedState;return[o,l]},useMutableSource:bm,useSyncExternalStore:Am,useId:zm,unstable_isNewReconciler:!1};function xf(o,l){try{var p="",x=l;do p+=xy(x),x=x.return;while(x);var S=p}catch(A){S=`
Error generating stack: `+A.message+`
`+A.stack}return{value:o,source:l,stack:S}}function yf(o,l){try{console.error(l.value)}catch(p){setTimeout(function(){throw p})}}var Ty=typeof WeakMap=="function"?WeakMap:Map;function Gm(o,l,p){p=$i(-1,p),p.tag=3,p.payload={element:null};var x=l.value;return p.callback=function(){cc||(cc=!0,zf=x),yf(o,l)},p}function Wm(o,l,p){p=$i(-1,p),p.tag=3;var x=o.type.getDerivedStateFromError;if(typeof x=="function"){var S=l.value;p.payload=function(){return x(S)},p.callback=function(){yf(o,l)}}var A=o.stateNode;return A!==null&&typeof A.componentDidCatch=="function"&&(p.callback=function(){yf(o,l),typeof x!="function"&&(br===null?br=new Set([this]):br.add(this));var z=l.stack;this.componentDidCatch(l.value,{componentStack:z!==null?z:""})}),p}function Xm(o,l,p){var x=o.pingCache;if(x===null){x=o.pingCache=new Ty;var S=new Set;x.set(l,S)}else S=x.get(l),S===void 0&&(S=new Set,x.set(l,S));S.has(p)||(S.add(p),o=Hy.bind(null,o,l,p),l.then(o,o))}function qm(o){do{var l;if((l=o.tag===13)&&(l=o.memoizedState,l=l!==null?l.dehydrated!==null:!0),l)return o;o=o.return}while(o!==null);return null}function Ym(o,l,p,x,S){return o.mode&1?(o.flags|=65536,o.lanes=S,o):(o===l?o.flags|=65536:(o.flags|=128,p.flags|=131072,p.flags&=-52805,p.tag===1&&(p.alternate===null?p.tag=17:(l=$i(-1,1),l.tag=2,Er(p,l))),p.lanes|=1),o)}function ki(o){o.flags|=4}function jm(o,l){if(o!==null&&o.child===l.child)return!0;if(l.flags&16)return!1;for(o=l.child;o!==null;){if(o.flags&12854||o.subtreeFlags&12854)return!1;o=o.sibling}return!0}var ia,ra,jl,Zl;if(nt)ia=function(o,l){for(var p=l.child;p!==null;){if(p.tag===5||p.tag===6)De(o,p.stateNode);else if(p.tag!==4&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===l)break;for(;p.sibling===null;){if(p.return===null||p.return===l)return;p=p.return}p.sibling.return=p.return,p=p.sibling}},ra=function(){},jl=function(o,l,p,x,S){if(o=o.memoizedProps,o!==x){var A=l.stateNode,z=zi(hi.current);p=ie(A,p,o,x,S,z),(l.updateQueue=p)&&ki(l)}},Zl=function(o,l,p,x){p!==x&&ki(l)};else if(me){ia=function(o,l,p,x){for(var S=l.child;S!==null;){if(S.tag===5){var A=S.stateNode;p&&x&&(A=Yt(A,S.type,S.memoizedProps,S)),De(o,A)}else if(S.tag===6)A=S.stateNode,p&&x&&(A=pn(A,S.memoizedProps,S)),De(o,A);else if(S.tag!==4){if(S.tag===22&&S.memoizedState!==null)A=S.child,A!==null&&(A.return=S),ia(o,S,!0,!0);else if(S.child!==null){S.child.return=S,S=S.child;continue}}if(S===l)break;for(;S.sibling===null;){if(S.return===null||S.return===l)return;S=S.return}S.sibling.return=S.return,S=S.sibling}};var Zm=function(o,l,p,x){for(var S=l.child;S!==null;){if(S.tag===5){var A=S.stateNode;p&&x&&(A=Yt(A,S.type,S.memoizedProps,S)),Rt(o,A)}else if(S.tag===6)A=S.stateNode,p&&x&&(A=pn(A,S.memoizedProps,S)),Rt(o,A);else if(S.tag!==4){if(S.tag===22&&S.memoizedState!==null)A=S.child,A!==null&&(A.return=S),Zm(o,S,!0,!0);else if(S.child!==null){S.child.return=S,S=S.child;continue}}if(S===l)break;for(;S.sibling===null;){if(S.return===null||S.return===l)return;S=S.return}S.sibling.return=S.return,S=S.sibling}};ra=function(o,l){var p=l.stateNode;if(!jm(o,l)){o=p.containerInfo;var x=wt(o);Zm(x,l,!1,!1),p.pendingChildren=x,ki(l),Vt(o,x)}},jl=function(o,l,p,x,S){var A=o.stateNode,z=o.memoizedProps;if((o=jm(o,l))&&z===x)l.stateNode=A;else{var G=l.stateNode,oe=zi(hi.current),Se=null;z!==x&&(Se=ie(G,p,z,x,S,oe)),o&&Se===null?l.stateNode=A:(A=Be(A,Se,p,z,x,l,o,G),He(A,p,x,S,oe)&&ki(l),l.stateNode=A,o?ki(l):ia(A,l,!1,!1))}},Zl=function(o,l,p,x){p!==x?(o=zi(Js.current),p=zi(hi.current),l.stateNode=Pe(x,o,p,l),ki(l)):l.stateNode=o.stateNode}}else ra=function(){},jl=function(){},Zl=function(){};function sa(o,l){if(!qt)switch(o.tailMode){case"hidden":l=o.tail;for(var p=null;l!==null;)l.alternate!==null&&(p=l),l=l.sibling;p===null?o.tail=null:p.sibling=null;break;case"collapsed":p=o.tail;for(var x=null;p!==null;)p.alternate!==null&&(x=p),p=p.sibling;x===null?l||o.tail===null?o.tail=null:o.tail.sibling=null:x.sibling=null}}function En(o){var l=o.alternate!==null&&o.alternate.child===o.child,p=0,x=0;if(l)for(var S=o.child;S!==null;)p|=S.lanes|S.childLanes,x|=S.subtreeFlags&14680064,x|=S.flags&14680064,S.return=o,S=S.sibling;else for(S=o.child;S!==null;)p|=S.lanes|S.childLanes,x|=S.subtreeFlags,x|=S.flags,S.return=o,S=S.sibling;return o.subtreeFlags|=x,o.childLanes=p,l}function Cy(o,l,p){var x=l.pendingProps;switch(sf(l),l.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(l),null;case 1:return Bt(l.type)&&Mr(),En(l),null;case 3:return x=l.stateNode,Qs(),Et(ft),Et(Tt),ff(),x.pendingContext&&(x.context=x.pendingContext,x.pendingContext=null),(o===null||o.child===null)&&(Zo(l)?ki(l):o===null||o.memoizedState.isDehydrated&&!(l.flags&256)||(l.flags|=1024,Mi!==null&&(Hf(Mi),Mi=null))),ra(o,l),En(l),null;case 5:uf(l),p=zi(Js.current);var S=l.type;if(o!==null&&l.stateNode!=null)jl(o,l,S,x,p),o.ref!==l.ref&&(l.flags|=512,l.flags|=2097152);else{if(!x){if(l.stateNode===null)throw Error(a(166));return En(l),null}if(o=zi(hi.current),Zo(l)){if(!O)throw Error(a(175));o=El(l.stateNode,l.type,l.memoizedProps,p,o,l,!jo),l.updateQueue=o,o!==null&&ki(l)}else{var A=le(S,x,p,o,l);ia(A,l,!1,!1),l.stateNode=A,He(A,S,x,p,o)&&ki(l)}l.ref!==null&&(l.flags|=512,l.flags|=2097152)}return En(l),null;case 6:if(o&&l.stateNode!=null)Zl(o,l,o.memoizedProps,x);else{if(typeof x!="string"&&l.stateNode===null)throw Error(a(166));if(o=zi(Js.current),p=zi(hi.current),Zo(l)){if(!O)throw Error(a(176));if(o=l.stateNode,x=l.memoizedProps,(p=Bh(o,x,l,!jo))&&(S=ei,S!==null))switch(A=(S.mode&1)!==0,S.tag){case 3:we(S.stateNode.containerInfo,o,x,A);break;case 5:ze(S.type,S.memoizedProps,S.stateNode,o,x,A)}p&&ki(l)}else l.stateNode=Pe(x,o,p,l)}return En(l),null;case 13:if(Et(jt),x=l.memoizedState,qt&&ti!==null&&l.mode&1&&!(l.flags&128)){for(o=ti;o;)o=Di(o);return Zs(),l.flags|=98560,l}if(x!==null&&x.dehydrated!==null){if(x=Zo(l),o===null){if(!x)throw Error(a(318));if(!O)throw Error(a(344));if(o=l.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(a(317));kh(o,l)}else Zs(),!(l.flags&128)&&(l.memoizedState=null),l.flags|=4;return En(l),null}return Mi!==null&&(Hf(Mi),Mi=null),l.flags&128?(l.lanes=p,l):(x=x!==null,p=!1,o===null?Zo(l):p=o.memoizedState!==null,x&&!p&&(l.child.flags|=8192,l.mode&1&&(o===null||jt.current&1?hn===0&&(hn=3):Gf())),l.updateQueue!==null&&(l.flags|=4),En(l),null);case 4:return Qs(),ra(o,l),o===null&&be(l.stateNode.containerInfo),En(l),null;case 10:return Qh(l.type._context),En(l),null;case 17:return Bt(l.type)&&Mr(),En(l),null;case 19:if(Et(jt),S=l.memoizedState,S===null)return En(l),null;if(x=(l.flags&128)!==0,A=S.rendering,A===null)if(x)sa(S,!1);else{if(hn!==0||o!==null&&o.flags&128)for(o=l.child;o!==null;){if(A=kl(o),A!==null){for(l.flags|=128,sa(S,!1),o=A.updateQueue,o!==null&&(l.updateQueue=o,l.flags|=4),l.subtreeFlags=0,o=p,x=l.child;x!==null;)p=x,S=o,p.flags&=14680066,A=p.alternate,A===null?(p.childLanes=0,p.lanes=S,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=A.childLanes,p.lanes=A.lanes,p.child=A.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=A.memoizedProps,p.memoizedState=A.memoizedState,p.updateQueue=A.updateQueue,p.type=A.type,S=A.dependencies,p.dependencies=S===null?null:{lanes:S.lanes,firstContext:S.firstContext}),x=x.sibling;return $e(jt,jt.current&1|2),l.child}o=o.sibling}S.tail!==null&&mn()>Of&&(l.flags|=128,x=!0,sa(S,!1),l.lanes=4194304)}else{if(!x)if(o=kl(A),o!==null){if(l.flags|=128,x=!0,o=o.updateQueue,o!==null&&(l.updateQueue=o,l.flags|=4),sa(S,!0),S.tail===null&&S.tailMode==="hidden"&&!A.alternate&&!qt)return En(l),null}else 2*mn()-S.renderingStartTime>Of&&p!==1073741824&&(l.flags|=128,x=!0,sa(S,!1),l.lanes=4194304);S.isBackwards?(A.sibling=l.child,l.child=A):(o=S.last,o!==null?o.sibling=A:l.child=A,S.last=A)}return S.tail!==null?(l=S.tail,S.rendering=l,S.tail=l.sibling,S.renderingStartTime=mn(),l.sibling=null,o=jt.current,$e(jt,x?o&1|2:o&1),l):(En(l),null);case 22:case 23:return Vf(),x=l.memoizedState!==null,o!==null&&o.memoizedState!==null!==x&&(l.flags|=8192),x&&l.mode&1?ii&1073741824&&(En(l),nt&&l.subtreeFlags&6&&(l.flags|=8192)):En(l),null;case 24:return null;case 25:return null}throw Error(a(156,l.tag))}var Ry=c.ReactCurrentOwner,ni=!1;function Nn(o,l,p,x){l.child=o===null?wm(l,null,p,x):Ks(l,o.child,p,x)}function Km(o,l,p,x,S){p=p.render;var A=l.ref;return qs(l,S),x=pf(o,l,p,x,A,S),p=mf(),o!==null&&!ni?(l.updateQueue=o.updateQueue,l.flags&=-2053,o.lanes&=~S,ir(o,l,S)):(qt&&p&&rf(l),l.flags|=1,Nn(o,l,x,S),l.child)}function Jm(o,l,p,x,S){if(o===null){var A=p.type;return typeof A=="function"&&!Wf(A)&&A.defaultProps===void 0&&p.compare===null&&p.defaultProps===void 0?(l.tag=15,l.type=A,Qm(o,l,A,x,S)):(o=gc(p.type,null,x,l,l.mode,S),o.ref=l.ref,o.return=l,l.child=o)}if(A=o.child,!(o.lanes&S)){var z=A.memoizedProps;if(p=p.compare,p=p!==null?p:Il,p(z,x)&&o.ref===l.ref)return ir(o,l,S)}return l.flags|=1,o=Rr(A,x),o.ref=l.ref,o.return=l,l.child=o}function Qm(o,l,p,x,S){if(o!==null&&Il(o.memoizedProps,x)&&o.ref===l.ref)if(ni=!1,(o.lanes&S)!==0)o.flags&131072&&(ni=!0);else return l.lanes=o.lanes,ir(o,l,S);return Mf(o,l,p,x,S)}function $m(o,l,p){var x=l.pendingProps,S=x.children,A=o!==null?o.memoizedState:null;if(x.mode==="hidden")if(!(l.mode&1))l.memoizedState={baseLanes:0,cachePool:null},$e(eo,ii),ii|=p;else if(p&1073741824)l.memoizedState={baseLanes:0,cachePool:null},x=A!==null?A.baseLanes:p,$e(eo,ii),ii|=x;else return o=A!==null?A.baseLanes|p:p,l.lanes=l.childLanes=1073741824,l.memoizedState={baseLanes:o,cachePool:null},l.updateQueue=null,$e(eo,ii),ii|=o,null;else A!==null?(x=A.baseLanes|p,l.memoizedState=null):x=p,$e(eo,ii),ii|=x;return Nn(o,l,S,p),l.child}function eg(o,l){var p=l.ref;(o===null&&p!==null||o!==null&&o.ref!==p)&&(l.flags|=512,l.flags|=2097152)}function Mf(o,l,p,x,S){var A=Bt(p)?un:Tt.current;return A=$n(l,A),qs(l,S),p=pf(o,l,p,x,A,S),x=mf(),o!==null&&!ni?(l.updateQueue=o.updateQueue,l.flags&=-2053,o.lanes&=~S,ir(o,l,S)):(qt&&x&&rf(l),l.flags|=1,Nn(o,l,p,S),l.child)}function tg(o,l,p,x,S){if(Bt(p)){var A=!0;Sr(l)}else A=!1;if(qs(l,S),l.stateNode===null)o!==null&&(o.alternate=null,l.alternate=null,l.flags|=2),mm(l,p,x),nf(l,p,x,S),x=!0;else if(o===null){var z=l.stateNode,G=l.memoizedProps;z.props=G;var oe=z.context,Se=p.contextType;typeof Se=="object"&&Se!==null?Se=li(Se):(Se=Bt(p)?un:Tt.current,Se=$n(l,Se));var qe=p.getDerivedStateFromProps,pt=typeof qe=="function"||typeof z.getSnapshotBeforeUpdate=="function";pt||typeof z.UNSAFE_componentWillReceiveProps!="function"&&typeof z.componentWillReceiveProps!="function"||(G!==x||oe!==Se)&&gm(l,z,x,Se),wr=!1;var it=l.memoizedState;z.state=it,Nl(l,x,z,S),oe=l.memoizedState,G!==x||it!==oe||ft.current||wr?(typeof qe=="function"&&(tf(l,p,qe,x),oe=l.memoizedState),(G=wr||pm(l,p,G,x,it,oe,Se))?(pt||typeof z.UNSAFE_componentWillMount!="function"&&typeof z.componentWillMount!="function"||(typeof z.componentWillMount=="function"&&z.componentWillMount(),typeof z.UNSAFE_componentWillMount=="function"&&z.UNSAFE_componentWillMount()),typeof z.componentDidMount=="function"&&(l.flags|=4194308)):(typeof z.componentDidMount=="function"&&(l.flags|=4194308),l.memoizedProps=x,l.memoizedState=oe),z.props=x,z.state=oe,z.context=Se,x=G):(typeof z.componentDidMount=="function"&&(l.flags|=4194308),x=!1)}else{z=l.stateNode,um(o,l),G=l.memoizedProps,Se=l.type===l.elementType?G:yi(l.type,G),z.props=Se,pt=l.pendingProps,it=z.context,oe=p.contextType,typeof oe=="object"&&oe!==null?oe=li(oe):(oe=Bt(p)?un:Tt.current,oe=$n(l,oe));var kt=p.getDerivedStateFromProps;(qe=typeof kt=="function"||typeof z.getSnapshotBeforeUpdate=="function")||typeof z.UNSAFE_componentWillReceiveProps!="function"&&typeof z.componentWillReceiveProps!="function"||(G!==pt||it!==oe)&&gm(l,z,x,oe),wr=!1,it=l.memoizedState,z.state=it,Nl(l,x,z,S);var et=l.memoizedState;G!==pt||it!==et||ft.current||wr?(typeof kt=="function"&&(tf(l,p,kt,x),et=l.memoizedState),(Se=wr||pm(l,p,Se,x,it,et,oe)||!1)?(qe||typeof z.UNSAFE_componentWillUpdate!="function"&&typeof z.componentWillUpdate!="function"||(typeof z.componentWillUpdate=="function"&&z.componentWillUpdate(x,et,oe),typeof z.UNSAFE_componentWillUpdate=="function"&&z.UNSAFE_componentWillUpdate(x,et,oe)),typeof z.componentDidUpdate=="function"&&(l.flags|=4),typeof z.getSnapshotBeforeUpdate=="function"&&(l.flags|=1024)):(typeof z.componentDidUpdate!="function"||G===o.memoizedProps&&it===o.memoizedState||(l.flags|=4),typeof z.getSnapshotBeforeUpdate!="function"||G===o.memoizedProps&&it===o.memoizedState||(l.flags|=1024),l.memoizedProps=x,l.memoizedState=et),z.props=x,z.state=et,z.context=oe,x=Se):(typeof z.componentDidUpdate!="function"||G===o.memoizedProps&&it===o.memoizedState||(l.flags|=4),typeof z.getSnapshotBeforeUpdate!="function"||G===o.memoizedProps&&it===o.memoizedState||(l.flags|=1024),x=!1)}return Sf(o,l,p,x,A,S)}function Sf(o,l,p,x,S,A){eg(o,l);var z=(l.flags&128)!==0;if(!x&&!z)return S&&Dn(l,p,!1),ir(o,l,A);x=l.stateNode,Ry.current=l;var G=z&&typeof p.getDerivedStateFromError!="function"?null:x.render();return l.flags|=1,o!==null&&z?(l.child=Ks(l,o.child,null,A),l.child=Ks(l,null,G,A)):Nn(o,l,G,A),l.memoizedState=x.state,S&&Dn(l,p,!0),l.child}function ng(o){var l=o.stateNode;l.pendingContext?Xt(o,l.pendingContext,l.pendingContext!==l.context):l.context&&Xt(o,l.context,!1),cf(o,l.containerInfo)}function ig(o,l,p,x,S){return Zs(),lf(S),l.flags|=256,Nn(o,l,p,x),l.child}var Kl={dehydrated:null,treeContext:null,retryLane:0};function Jl(o){return{baseLanes:o,cachePool:null}}function rg(o,l,p){var x=l.pendingProps,S=jt.current,A=!1,z=(l.flags&128)!==0,G;if((G=z)||(G=o!==null&&o.memoizedState===null?!1:(S&2)!==0),G?(A=!0,l.flags&=-129):(o===null||o.memoizedState!==null)&&(S|=1),$e(jt,S&1),o===null)return af(l),o=l.memoizedState,o!==null&&(o=o.dehydrated,o!==null)?(l.mode&1?Gs(o)?l.lanes=8:l.lanes=1073741824:l.lanes=1,null):(S=x.children,o=x.fallback,A?(x=l.mode,A=l.child,S={mode:"hidden",children:S},!(x&1)&&A!==null?(A.childLanes=0,A.pendingProps=S):A=vc(S,x,0,null),o=rs(o,x,p,null),A.return=l,o.return=l,A.sibling=o,l.child=A,l.child.memoizedState=Jl(p),l.memoizedState=Kl,o):wf(l,S));if(S=o.memoizedState,S!==null){if(G=S.dehydrated,G!==null){if(z)return l.flags&256?(l.flags&=-257,Ql(o,l,p,Error(a(422)))):l.memoizedState!==null?(l.child=o.child,l.flags|=128,null):(A=x.fallback,S=l.mode,x=vc({mode:"visible",children:x.children},S,0,null),A=rs(A,S,p,null),A.flags|=2,x.return=l,A.return=l,x.sibling=A,l.child=x,l.mode&1&&Ks(l,o.child,null,p),l.child.memoizedState=Jl(p),l.memoizedState=Kl,A);if(!(l.mode&1))l=Ql(o,l,p,null);else if(Gs(G))l=Ql(o,l,p,Error(a(419)));else if(x=(p&o.childLanes)!==0,ni||x){if(x=sn,x!==null){switch(p&-p){case 4:A=2;break;case 16:A=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:A=32;break;case 536870912:A=268435456;break;default:A=0}x=A&(x.suspendedLanes|p)?0:A,x!==0&&x!==S.retryLane&&(S.retryLane=x,di(o,x,-1))}Gf(),l=Ql(o,l,p,Error(a(421)))}else Vs(G)?(l.flags|=128,l.child=o.child,l=Vy.bind(null,o),Ml(G,l),l=null):(p=S.treeContext,O&&(ti=wl(G),ei=l,qt=!0,Mi=null,jo=!1,p!==null&&(ci[ui++]=er,ci[ui++]=tr,ci[ui++]=Kr,er=p.id,tr=p.overflow,Kr=l)),l=wf(l,l.pendingProps.children),l.flags|=4096);return l}return A?(x=og(o,l,x.children,x.fallback,p),A=l.child,S=o.child.memoizedState,A.memoizedState=S===null?Jl(p):{baseLanes:S.baseLanes|p,cachePool:null},A.childLanes=o.childLanes&~p,l.memoizedState=Kl,x):(p=sg(o,l,x.children,p),l.memoizedState=null,p)}return A?(x=og(o,l,x.children,x.fallback,p),A=l.child,S=o.child.memoizedState,A.memoizedState=S===null?Jl(p):{baseLanes:S.baseLanes|p,cachePool:null},A.childLanes=o.childLanes&~p,l.memoizedState=Kl,x):(p=sg(o,l,x.children,p),l.memoizedState=null,p)}function wf(o,l){return l=vc({mode:"visible",children:l},o.mode,0,null),l.return=o,o.child=l}function sg(o,l,p,x){var S=o.child;return o=S.sibling,p=Rr(S,{mode:"visible",children:p}),!(l.mode&1)&&(p.lanes=x),p.return=l,p.sibling=null,o!==null&&(x=l.deletions,x===null?(l.deletions=[o],l.flags|=16):x.push(o)),l.child=p}function og(o,l,p,x,S){var A=l.mode;o=o.child;var z=o.sibling,G={mode:"hidden",children:p};return!(A&1)&&l.child!==o?(p=l.child,p.childLanes=0,p.pendingProps=G,l.deletions=null):(p=Rr(o,G),p.subtreeFlags=o.subtreeFlags&14680064),z!==null?x=Rr(z,x):(x=rs(x,A,S,null),x.flags|=2),x.return=l,p.return=l,p.sibling=x,l.child=p,x}function Ql(o,l,p,x){return x!==null&&lf(x),Ks(l,o.child,null,p),o=wf(l,l.pendingProps.children),o.flags|=2,l.memoizedState=null,o}function ag(o,l,p){o.lanes|=l;var x=o.alternate;x!==null&&(x.lanes|=l),$h(o.return,l,p)}function Ef(o,l,p,x,S){var A=o.memoizedState;A===null?o.memoizedState={isBackwards:l,rendering:null,renderingStartTime:0,last:x,tail:p,tailMode:S}:(A.isBackwards=l,A.rendering=null,A.renderingStartTime=0,A.last=x,A.tail=p,A.tailMode=S)}function lg(o,l,p){var x=l.pendingProps,S=x.revealOrder,A=x.tail;if(Nn(o,l,x.children,p),x=jt.current,x&2)x=x&1|2,l.flags|=128;else{if(o!==null&&o.flags&128)e:for(o=l.child;o!==null;){if(o.tag===13)o.memoizedState!==null&&ag(o,p,l);else if(o.tag===19)ag(o,p,l);else if(o.child!==null){o.child.return=o,o=o.child;continue}if(o===l)break e;for(;o.sibling===null;){if(o.return===null||o.return===l)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}x&=1}if($e(jt,x),!(l.mode&1))l.memoizedState=null;else switch(S){case"forwards":for(p=l.child,S=null;p!==null;)o=p.alternate,o!==null&&kl(o)===null&&(S=p),p=p.sibling;p=S,p===null?(S=l.child,l.child=null):(S=p.sibling,p.sibling=null),Ef(l,!1,S,p,A);break;case"backwards":for(p=null,S=l.child,l.child=null;S!==null;){if(o=S.alternate,o!==null&&kl(o)===null){l.child=S;break}o=S.sibling,S.sibling=p,p=S,S=o}Ef(l,!0,p,null,A);break;case"together":Ef(l,!1,null,null,void 0);break;default:l.memoizedState=null}return l.child}function ir(o,l,p){if(o!==null&&(l.dependencies=o.dependencies),to|=l.lanes,!(p&l.childLanes))return null;if(o!==null&&l.child!==o.child)throw Error(a(153));if(l.child!==null){for(o=l.child,p=Rr(o,o.pendingProps),l.child=p,p.return=l;o.sibling!==null;)o=o.sibling,p=p.sibling=Rr(o,o.pendingProps),p.return=l;p.sibling=null}return l.child}function Py(o,l,p){switch(l.tag){case 3:ng(l),Zs();break;case 5:Em(l);break;case 1:Bt(l.type)&&Sr(l);break;case 4:cf(l,l.stateNode.containerInfo);break;case 10:cm(l,l.type._context,l.memoizedProps.value);break;case 13:var x=l.memoizedState;if(x!==null)return x.dehydrated!==null?($e(jt,jt.current&1),l.flags|=128,null):p&l.child.childLanes?rg(o,l,p):($e(jt,jt.current&1),o=ir(o,l,p),o!==null?o.sibling:null);$e(jt,jt.current&1);break;case 19:if(x=(p&l.childLanes)!==0,o.flags&128){if(x)return lg(o,l,p);l.flags|=128}var S=l.memoizedState;if(S!==null&&(S.rendering=null,S.tail=null,S.lastEffect=null),$e(jt,jt.current),x)break;return null;case 22:case 23:return l.lanes=0,$m(o,l,p)}return ir(o,l,p)}function Iy(o,l){switch(sf(l),l.tag){case 1:return Bt(l.type)&&Mr(),o=l.flags,o&65536?(l.flags=o&-65537|128,l):null;case 3:return Qs(),Et(ft),Et(Tt),ff(),o=l.flags,o&65536&&!(o&128)?(l.flags=o&-65537|128,l):null;case 5:return uf(l),null;case 13:if(Et(jt),o=l.memoizedState,o!==null&&o.dehydrated!==null){if(l.alternate===null)throw Error(a(340));Zs()}return o=l.flags,o&65536?(l.flags=o&-65537|128,l):null;case 19:return Et(jt),null;case 4:return Qs(),null;case 10:return Qh(l.type._context),null;case 22:case 23:return Vf(),null;case 24:return null;default:return null}}var $l=!1,$r=!1,Ly=typeof WeakSet=="function"?WeakSet:Set,Le=null;function ec(o,l){var p=o.ref;if(p!==null)if(typeof p=="function")try{p(null)}catch(x){qn(o,l,x)}else p.current=null}function bf(o,l,p){try{p()}catch(x){qn(o,l,x)}}var cg=!1;function Dy(o,l){for(se(o.containerInfo),Le=l;Le!==null;)if(o=Le,l=o.child,(o.subtreeFlags&1028)!==0&&l!==null)l.return=o,Le=l;else for(;Le!==null;){o=Le;try{var p=o.alternate;if(o.flags&1024)switch(o.tag){case 0:case 11:case 15:break;case 1:if(p!==null){var x=p.memoizedProps,S=p.memoizedState,A=o.stateNode,z=A.getSnapshotBeforeUpdate(o.elementType===o.type?x:yi(o.type,x),S);A.__reactInternalSnapshotBeforeUpdate=z}break;case 3:nt&&Re(o.stateNode.containerInfo);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(G){qn(o,o.return,G)}if(l=o.sibling,l!==null){l.return=o.return,Le=l;break}Le=o.return}return p=cg,cg=!1,p}function es(o,l,p){var x=l.updateQueue;if(x=x!==null?x.lastEffect:null,x!==null){var S=x=x.next;do{if((S.tag&o)===o){var A=S.destroy;S.destroy=void 0,A!==void 0&&bf(l,p,A)}S=S.next}while(S!==x)}}function oa(o,l){if(l=l.updateQueue,l=l!==null?l.lastEffect:null,l!==null){var p=l=l.next;do{if((p.tag&o)===o){var x=p.create;p.destroy=x()}p=p.next}while(p!==l)}}function Af(o){var l=o.ref;if(l!==null){var p=o.stateNode;switch(o.tag){case 5:o=Z(p);break;default:o=p}typeof l=="function"?l(o):l.current=o}}function ug(o,l,p){if(Ui&&typeof Ui.onCommitFiberUnmount=="function")try{Ui.onCommitFiberUnmount(Rl,l)}catch{}switch(l.tag){case 0:case 11:case 14:case 15:if(o=l.updateQueue,o!==null&&(o=o.lastEffect,o!==null)){var x=o=o.next;do{var S=x,A=S.destroy;S=S.tag,A!==void 0&&(S&2||S&4)&&bf(l,p,A),x=x.next}while(x!==o)}break;case 1:if(ec(l,p),o=l.stateNode,typeof o.componentWillUnmount=="function")try{o.props=l.memoizedProps,o.state=l.memoizedState,o.componentWillUnmount()}catch(z){qn(l,p,z)}break;case 5:ec(l,p);break;case 4:nt?gg(o,l,p):me&&me&&(l=l.stateNode.containerInfo,p=wt(l),Mt(l,p))}}function hg(o,l,p){for(var x=l;;)if(ug(o,x,p),x.child===null||nt&&x.tag===4){if(x===l)break;for(;x.sibling===null;){if(x.return===null||x.return===l)return;x=x.return}x.sibling.return=x.return,x=x.sibling}else x.child.return=x,x=x.child}function fg(o){var l=o.alternate;l!==null&&(o.alternate=null,fg(l)),o.child=null,o.deletions=null,o.sibling=null,o.tag===5&&(l=o.stateNode,l!==null&&Te(l)),o.stateNode=null,o.return=null,o.dependencies=null,o.memoizedProps=null,o.memoizedState=null,o.pendingProps=null,o.stateNode=null,o.updateQueue=null}function dg(o){return o.tag===5||o.tag===3||o.tag===4}function pg(o){e:for(;;){for(;o.sibling===null;){if(o.return===null||dg(o.return))return null;o=o.return}for(o.sibling.return=o.return,o=o.sibling;o.tag!==5&&o.tag!==6&&o.tag!==18;){if(o.flags&2||o.child===null||o.tag===4)continue e;o.child.return=o,o=o.child}if(!(o.flags&2))return o.stateNode}}function mg(o){if(nt){e:{for(var l=o.return;l!==null;){if(dg(l))break e;l=l.return}throw Error(a(160))}var p=l;switch(p.tag){case 5:l=p.stateNode,p.flags&32&&(ve(l),p.flags&=-33),p=pg(o),Cf(o,p,l);break;case 3:case 4:l=p.stateNode.containerInfo,p=pg(o),Tf(o,p,l);break;default:throw Error(a(161))}}}function Tf(o,l,p){var x=o.tag;if(x===5||x===6)o=o.stateNode,l?Ge(p,o,l):At(p,o);else if(x!==4&&(o=o.child,o!==null))for(Tf(o,l,p),o=o.sibling;o!==null;)Tf(o,l,p),o=o.sibling}function Cf(o,l,p){var x=o.tag;if(x===5||x===6)o=o.stateNode,l?ht(p,o,l):Ne(p,o);else if(x!==4&&(o=o.child,o!==null))for(Cf(o,l,p),o=o.sibling;o!==null;)Cf(o,l,p),o=o.sibling}function gg(o,l,p){for(var x=l,S=!1,A,z;;){if(!S){S=x.return;e:for(;;){if(S===null)throw Error(a(160));switch(A=S.stateNode,S.tag){case 5:z=!1;break e;case 3:A=A.containerInfo,z=!0;break e;case 4:A=A.containerInfo,z=!0;break e}S=S.return}S=!0}if(x.tag===5||x.tag===6)hg(o,x,p),z?H(A,x.stateNode):yt(A,x.stateNode);else if(x.tag===18)z?te(A,x.stateNode):ee(A,x.stateNode);else if(x.tag===4){if(x.child!==null){A=x.stateNode.containerInfo,z=!0,x.child.return=x,x=x.child;continue}}else if(ug(o,x,p),x.child!==null){x.child.return=x,x=x.child;continue}if(x===l)break;for(;x.sibling===null;){if(x.return===null||x.return===l)return;x=x.return,x.tag===4&&(S=!1)}x.sibling.return=x.return,x=x.sibling}}function Rf(o,l){if(nt){switch(l.tag){case 0:case 11:case 14:case 15:es(3,l,l.return),oa(3,l),es(5,l,l.return);return;case 1:return;case 5:var p=l.stateNode;if(p!=null){var x=l.memoizedProps;o=o!==null?o.memoizedProps:x;var S=l.type,A=l.updateQueue;l.updateQueue=null,A!==null&&ut(p,A,S,o,x,l)}return;case 6:if(l.stateNode===null)throw Error(a(162));p=l.memoizedProps,Me(l.stateNode,o!==null?o.memoizedProps:p,p);return;case 3:O&&o!==null&&o.memoizedState.isDehydrated&&D(l.stateNode.containerInfo);return;case 12:return;case 13:tc(l);return;case 19:tc(l);return;case 17:return}throw Error(a(163))}switch(l.tag){case 0:case 11:case 14:case 15:es(3,l,l.return),oa(3,l),es(5,l,l.return);return;case 12:return;case 13:tc(l);return;case 19:tc(l);return;case 3:O&&o!==null&&o.memoizedState.isDehydrated&&D(l.stateNode.containerInfo);break;case 22:case 23:return}e:if(me){switch(l.tag){case 1:case 5:case 6:break e;case 3:case 4:l=l.stateNode,Mt(l.containerInfo,l.pendingChildren);break e}throw Error(a(163))}}function tc(o){var l=o.updateQueue;if(l!==null){o.updateQueue=null;var p=o.stateNode;p===null&&(p=o.stateNode=new Ly),l.forEach(function(x){var S=Gy.bind(null,o,x);p.has(x)||(p.add(x),x.then(S,S))})}}function Uy(o,l){for(Le=l;Le!==null;){l=Le;var p=l.deletions;if(p!==null)for(var x=0;x<p.length;x++){var S=p[x];try{var A=o;nt?gg(A,S,l):hg(A,S,l);var z=S.alternate;z!==null&&(z.return=null),S.return=null}catch(Qe){qn(S,l,Qe)}}if(p=l.child,l.subtreeFlags&12854&&p!==null)p.return=l,Le=p;else for(;Le!==null;){l=Le;try{var G=l.flags;if(G&32&&nt&&ve(l.stateNode),G&512){var oe=l.alternate;if(oe!==null){var Se=oe.ref;Se!==null&&(typeof Se=="function"?Se(null):Se.current=null)}}if(G&8192)switch(l.tag){case 13:if(l.memoizedState!==null){var qe=l.alternate;(qe===null||qe.memoizedState===null)&&(Ff=mn())}break;case 22:var pt=l.memoizedState!==null,it=l.alternate,kt=it!==null&&it.memoizedState!==null;if(p=l,nt){e:if(x=p,S=pt,A=null,nt)for(var et=x;;){if(et.tag===5){if(A===null){A=et;var bn=et.stateNode;S?B(bn):$(et.stateNode,et.memoizedProps)}}else if(et.tag===6){if(A===null){var mi=et.stateNode;S?xe(mi):de(mi,et.memoizedProps)}}else if((et.tag!==22&&et.tag!==23||et.memoizedState===null||et===x)&&et.child!==null){et.child.return=et,et=et.child;continue}if(et===x)break;for(;et.sibling===null;){if(et.return===null||et.return===x)break e;A===et&&(A=null),et=et.return}A===et&&(A=null),et.sibling.return=et.return,et=et.sibling}}if(pt&&!kt&&p.mode&1){Le=p;for(var Q=p.child;Q!==null;){for(p=Le=Q;Le!==null;){x=Le;var q=x.child;switch(x.tag){case 0:case 11:case 14:case 15:es(4,x,x.return);break;case 1:ec(x,x.return);var re=x.stateNode;if(typeof re.componentWillUnmount=="function"){var Fe=x.return;try{re.props=x.memoizedProps,re.state=x.memoizedState,re.componentWillUnmount()}catch(Qe){qn(x,Fe,Qe)}}break;case 5:ec(x,x.return);break;case 22:if(x.memoizedState!==null){xg(p);continue}}q!==null?(q.return=x,Le=q):xg(p)}Q=Q.sibling}}}switch(G&4102){case 2:mg(l),l.flags&=-3;break;case 6:mg(l),l.flags&=-3,Rf(l.alternate,l);break;case 4096:l.flags&=-4097;break;case 4100:l.flags&=-4097,Rf(l.alternate,l);break;case 4:Rf(l.alternate,l)}}catch(Qe){qn(l,l.return,Qe)}if(p=l.sibling,p!==null){p.return=l.return,Le=p;break}Le=l.return}}}function Ny(o,l,p){Le=o,vg(o)}function vg(o,l,p){for(var x=(o.mode&1)!==0;Le!==null;){var S=Le,A=S.child;if(S.tag===22&&x){var z=S.memoizedState!==null||$l;if(!z){var G=S.alternate,oe=G!==null&&G.memoizedState!==null||$r;G=$l;var Se=$r;if($l=z,($r=oe)&&!Se)for(Le=S;Le!==null;)z=Le,oe=z.child,z.tag===22&&z.memoizedState!==null?yg(S):oe!==null?(oe.return=z,Le=oe):yg(S);for(;A!==null;)Le=A,vg(A),A=A.sibling;Le=S,$l=G,$r=Se}_g(o)}else S.subtreeFlags&8772&&A!==null?(A.return=S,Le=A):_g(o)}}function _g(o){for(;Le!==null;){var l=Le;if(l.flags&8772){var p=l.alternate;try{if(l.flags&8772)switch(l.tag){case 0:case 11:case 15:$r||oa(5,l);break;case 1:var x=l.stateNode;if(l.flags&4&&!$r)if(p===null)x.componentDidMount();else{var S=l.elementType===l.type?p.memoizedProps:yi(l.type,p.memoizedProps);x.componentDidUpdate(S,p.memoizedState,x.__reactInternalSnapshotBeforeUpdate)}var A=l.updateQueue;A!==null&&fm(l,A,x);break;case 3:var z=l.updateQueue;if(z!==null){if(p=null,l.child!==null)switch(l.child.tag){case 5:p=Z(l.child.stateNode);break;case 1:p=l.child.stateNode}fm(l,z,p)}break;case 5:var G=l.stateNode;p===null&&l.flags&4&&Oe(G,l.type,l.memoizedProps,l);break;case 6:break;case 4:break;case 12:break;case 13:if(O&&l.memoizedState===null){var oe=l.alternate;if(oe!==null){var Se=oe.memoizedState;if(Se!==null){var qe=Se.dehydrated;qe!==null&&X(qe)}}}break;case 19:case 17:case 21:case 22:case 23:break;default:throw Error(a(163))}$r||l.flags&512&&Af(l)}catch(pt){qn(l,l.return,pt)}}if(l===o){Le=null;break}if(p=l.sibling,p!==null){p.return=l.return,Le=p;break}Le=l.return}}function xg(o){for(;Le!==null;){var l=Le;if(l===o){Le=null;break}var p=l.sibling;if(p!==null){p.return=l.return,Le=p;break}Le=l.return}}function yg(o){for(;Le!==null;){var l=Le;try{switch(l.tag){case 0:case 11:case 15:var p=l.return;try{oa(4,l)}catch(oe){qn(l,p,oe)}break;case 1:var x=l.stateNode;if(typeof x.componentDidMount=="function"){var S=l.return;try{x.componentDidMount()}catch(oe){qn(l,S,oe)}}var A=l.return;try{Af(l)}catch(oe){qn(l,A,oe)}break;case 5:var z=l.return;try{Af(l)}catch(oe){qn(l,z,oe)}}}catch(oe){qn(l,l.return,oe)}if(l===o){Le=null;break}var G=l.sibling;if(G!==null){G.return=l.return,Le=G;break}Le=l.return}}var nc=0,ic=1,rc=2,sc=3,oc=4;if(typeof Symbol=="function"&&Symbol.for){var aa=Symbol.for;nc=aa("selector.component"),ic=aa("selector.has_pseudo_class"),rc=aa("selector.role"),sc=aa("selector.test_id"),oc=aa("selector.text")}function Pf(o){var l=Ae(o);if(l!=null){if(typeof l.memoizedProps["data-testname"]!="string")throw Error(a(364));return l}if(o=P(o),o===null)throw Error(a(362));return o.stateNode.current}function If(o,l){switch(l.$$typeof){case nc:if(o.type===l.value)return!0;break;case ic:e:{l=l.value,o=[o,0];for(var p=0;p<o.length;){var x=o[p++],S=o[p++],A=l[S];if(x.tag!==5||!fe(x)){for(;A!=null&&If(x,A);)S++,A=l[S];if(S===l.length){l=!0;break e}else for(x=x.child;x!==null;)o.push(x,S),x=x.sibling}}l=!1}return l;case rc:if(o.tag===5&&he(o.stateNode,l.value))return!0;break;case oc:if((o.tag===5||o.tag===6)&&(o=ce(o),o!==null&&0<=o.indexOf(l.value)))return!0;break;case sc:if(o.tag===5&&(o=o.memoizedProps["data-testname"],typeof o=="string"&&o.toLowerCase()===l.value.toLowerCase()))return!0;break;default:throw Error(a(365))}return!1}function Lf(o){switch(o.$$typeof){case nc:return"<"+(I(o.value)||"Unknown")+">";case ic:return":has("+(Lf(o)||"")+")";case rc:return'[role="'+o.value+'"]';case oc:return'"'+o.value+'"';case sc:return'[data-testname="'+o.value+'"]';default:throw Error(a(365))}}function Mg(o,l){var p=[];o=[o,0];for(var x=0;x<o.length;){var S=o[x++],A=o[x++],z=l[A];if(S.tag!==5||!fe(S)){for(;z!=null&&If(S,z);)A++,z=l[A];if(A===l.length)p.push(S);else for(S=S.child;S!==null;)o.push(S,A),S=S.sibling}}return p}function Df(o,l){if(!F)throw Error(a(363));o=Pf(o),o=Mg(o,l),l=[],o=Array.from(o);for(var p=0;p<o.length;){var x=o[p++];if(x.tag===5)fe(x)||l.push(x.stateNode);else for(x=x.child;x!==null;)o.push(x),x=x.sibling}return l}var Fy=Math.ceil,ac=c.ReactCurrentDispatcher,Uf=c.ReactCurrentOwner,en=c.ReactCurrentBatchConfig,bt=0,sn=null,on=null,Mn=0,ii=0,eo=zt(0),hn=0,la=null,to=0,lc=0,Nf=0,ca=null,Wn=null,Ff=0,Of=1/0;function no(){Of=mn()+500}var cc=!1,zf=null,br=null,uc=!1,Ar=null,hc=0,ua=0,Bf=null,fc=-1,dc=0;function Fn(){return bt&6?mn():fc!==-1?fc:fc=mn()}function Tr(o){return o.mode&1?bt&2&&Mn!==0?Mn&-Mn:_y.transition!==null?(dc===0&&(o=Al,Al<<=1,!(Al&4194240)&&(Al=64),dc=o),dc):(o=Ut,o!==0?o:ye()):1}function di(o,l,p){if(50<ua)throw ua=0,Bf=null,Error(a(185));var x=pc(o,l);return x===null?null:(Yo(x,l,p),(!(bt&2)||x!==sn)&&(x===sn&&(!(bt&2)&&(lc|=l),hn===4&&Cr(x,Mn)),Xn(x,p),l===1&&bt===0&&!(o.mode&1)&&(no(),Pl&&Fi())),x)}function pc(o,l){o.lanes|=l;var p=o.alternate;for(p!==null&&(p.lanes|=l),p=o,o=o.return;o!==null;)o.childLanes|=l,p=o.alternate,p!==null&&(p.childLanes|=l),p=o,o=o.return;return p.tag===3?p.stateNode:null}function Xn(o,l){var p=o.callbackNode;cy(o,l);var x=Cl(o,o===sn?Mn:0);if(x===0)p!==null&&am(p),o.callbackNode=null,o.callbackPriority=0;else if(l=x&-x,o.callbackPriority!==l){if(p!=null&&am(p),l===1)o.tag===0?vy(wg.bind(null,o)):lm(wg.bind(null,o)),Ke?Ue(function(){bt===0&&Fi()}):qh(Yh,Fi),p=null;else{switch(om(x)){case 1:p=Yh;break;case 4:p=dy;break;case 16:p=jh;break;case 536870912:p=py;break;default:p=jh}p=Lg(p,Sg.bind(null,o))}o.callbackPriority=l,o.callbackNode=p}}function Sg(o,l){if(fc=-1,dc=0,bt&6)throw Error(a(327));var p=o.callbackNode;if(is()&&o.callbackNode!==p)return null;var x=Cl(o,o===sn?Mn:0);if(x===0)return null;if(x&30||x&o.expiredLanes||l)l=mc(o,x);else{l=x;var S=bt;bt|=2;var A=Ag();(sn!==o||Mn!==l)&&(no(),ts(o,l));do try{By();break}catch(G){bg(o,G)}while(!0);Jh(),ac.current=A,bt=S,on!==null?l=0:(sn=null,Mn=0,l=hn)}if(l!==0){if(l===2&&(S=Gh(o),S!==0&&(x=S,l=kf(o,S))),l===1)throw p=la,ts(o,0),Cr(o,x),Xn(o,mn()),p;if(l===6)Cr(o,x);else{if(S=o.current.alternate,!(x&30)&&!Oy(S)&&(l=mc(o,x),l===2&&(A=Gh(o),A!==0&&(x=A,l=kf(o,A))),l===1))throw p=la,ts(o,0),Cr(o,x),Xn(o,mn()),p;switch(o.finishedWork=S,o.finishedLanes=x,l){case 0:case 1:throw Error(a(345));case 2:ns(o,Wn);break;case 3:if(Cr(o,x),(x&130023424)===x&&(l=Ff+500-mn(),10<l)){if(Cl(o,0)!==0)break;if(S=o.suspendedLanes,(S&x)!==x){Fn(),o.pingedLanes|=o.suspendedLanes&S;break}o.timeoutHandle=Ee(ns.bind(null,o,Wn),l);break}ns(o,Wn);break;case 4:if(Cr(o,x),(x&4194240)===x)break;for(l=o.eventTimes,S=-1;0<x;){var z=31-Un(x);A=1<<z,z=l[z],z>S&&(S=z),x&=~A}if(x=S,x=mn()-x,x=(120>x?120:480>x?480:1080>x?1080:1920>x?1920:3e3>x?3e3:4320>x?4320:1960*Fy(x/1960))-x,10<x){o.timeoutHandle=Ee(ns.bind(null,o,Wn),x);break}ns(o,Wn);break;case 5:ns(o,Wn);break;default:throw Error(a(329))}}}return Xn(o,mn()),o.callbackNode===p?Sg.bind(null,o):null}function kf(o,l){var p=ca;return o.current.memoizedState.isDehydrated&&(ts(o,l).flags|=256),o=mc(o,l),o!==2&&(l=Wn,Wn=p,l!==null&&Hf(l)),o}function Hf(o){Wn===null?Wn=o:Wn.push.apply(Wn,o)}function Oy(o){for(var l=o;;){if(l.flags&16384){var p=l.updateQueue;if(p!==null&&(p=p.stores,p!==null))for(var x=0;x<p.length;x++){var S=p[x],A=S.getSnapshot;S=S.value;try{if(!Ni(A(),S))return!1}catch{return!1}}}if(p=l.child,l.subtreeFlags&16384&&p!==null)p.return=l,l=p;else{if(l===o)break;for(;l.sibling===null;){if(l.return===null||l.return===o)return!0;l=l.return}l.sibling.return=l.return,l=l.sibling}}return!0}function Cr(o,l){for(l&=~Nf,l&=~lc,o.suspendedLanes|=l,o.pingedLanes&=~l,o=o.expirationTimes;0<l;){var p=31-Un(l),x=1<<p;o[p]=-1,l&=~x}}function wg(o){if(bt&6)throw Error(a(327));is();var l=Cl(o,0);if(!(l&1))return Xn(o,mn()),null;var p=mc(o,l);if(o.tag!==0&&p===2){var x=Gh(o);x!==0&&(l=x,p=kf(o,x))}if(p===1)throw p=la,ts(o,0),Cr(o,l),Xn(o,mn()),p;if(p===6)throw Error(a(345));return o.finishedWork=o.current.alternate,o.finishedLanes=l,ns(o,Wn),Xn(o,mn()),null}function Eg(o){Ar!==null&&Ar.tag===0&&!(bt&6)&&is();var l=bt;bt|=1;var p=en.transition,x=Ut;try{if(en.transition=null,Ut=1,o)return o()}finally{Ut=x,en.transition=p,bt=l,!(bt&6)&&Fi()}}function Vf(){ii=eo.current,Et(eo)}function ts(o,l){o.finishedWork=null,o.finishedLanes=0;var p=o.timeoutHandle;if(p!==tt&&(o.timeoutHandle=tt,ot(p)),on!==null)for(p=on.return;p!==null;){var x=p;switch(sf(x),x.tag){case 1:x=x.type.childContextTypes,x!=null&&Mr();break;case 3:Qs(),Et(ft),Et(Tt),ff();break;case 5:uf(x);break;case 4:Qs();break;case 13:Et(jt);break;case 19:Et(jt);break;case 10:Qh(x.type._context);break;case 22:case 23:Vf()}p=p.return}if(sn=o,on=o=Rr(o.current,null),Mn=ii=l,hn=0,la=null,Nf=lc=to=0,Wn=ca=null,Oi!==null){for(l=0;l<Oi.length;l++)if(p=Oi[l],x=p.interleaved,x!==null){p.interleaved=null;var S=x.next,A=p.pending;if(A!==null){var z=A.next;A.next=S,x.next=z}p.pending=x}Oi=null}return o}function bg(o,l){do{var p=on;try{if(Jh(),Hl.current=Yl,Vl){for(var x=Kt.memoizedState;x!==null;){var S=x.queue;S!==null&&(S.pending=null),x=x.next}Vl=!1}if($s=0,gn=Sn=Kt=null,$o=!1,ea=0,Uf.current=null,p===null||p.return===null){hn=1,la=l,on=null;break}e:{var A=o,z=p.return,G=p,oe=l;if(l=Mn,G.flags|=32768,oe!==null&&typeof oe=="object"&&typeof oe.then=="function"){var Se=oe,qe=G,pt=qe.tag;if(!(qe.mode&1)&&(pt===0||pt===11||pt===15)){var it=qe.alternate;it?(qe.updateQueue=it.updateQueue,qe.memoizedState=it.memoizedState,qe.lanes=it.lanes):(qe.updateQueue=null,qe.memoizedState=null)}var kt=qm(z);if(kt!==null){kt.flags&=-257,Ym(kt,z,G,A,l),kt.mode&1&&Xm(A,Se,l),l=kt,oe=Se;var et=l.updateQueue;if(et===null){var bn=new Set;bn.add(oe),l.updateQueue=bn}else et.add(oe);break e}else{if(!(l&1)){Xm(A,Se,l),Gf();break e}oe=Error(a(426))}}else if(qt&&G.mode&1){var mi=qm(z);if(mi!==null){!(mi.flags&65536)&&(mi.flags|=256),Ym(mi,z,G,A,l),lf(oe);break e}}A=oe,hn!==4&&(hn=2),ca===null?ca=[A]:ca.push(A),oe=xf(oe,G),G=z;do{switch(G.tag){case 3:G.flags|=65536,l&=-l,G.lanes|=l;var Q=Gm(G,oe,l);hm(G,Q);break e;case 1:A=oe;var q=G.type,re=G.stateNode;if(!(G.flags&128)&&(typeof q.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(br===null||!br.has(re)))){G.flags|=65536,l&=-l,G.lanes|=l;var Fe=Wm(G,A,l);hm(G,Fe);break e}}G=G.return}while(G!==null)}Cg(p)}catch(Qe){l=Qe,on===p&&p!==null&&(on=p=p.return);continue}break}while(!0)}function Ag(){var o=ac.current;return ac.current=Yl,o===null?Yl:o}function Gf(){(hn===0||hn===3||hn===2)&&(hn=4),sn===null||!(to&268435455)&&!(lc&268435455)||Cr(sn,Mn)}function mc(o,l){var p=bt;bt|=2;var x=Ag();sn===o&&Mn===l||ts(o,l);do try{zy();break}catch(S){bg(o,S)}while(!0);if(Jh(),bt=p,ac.current=x,on!==null)throw Error(a(261));return sn=null,Mn=0,hn}function zy(){for(;on!==null;)Tg(on)}function By(){for(;on!==null&&!hy();)Tg(on)}function Tg(o){var l=Ig(o.alternate,o,ii);o.memoizedProps=o.pendingProps,l===null?Cg(o):on=l,Uf.current=null}function Cg(o){var l=o;do{var p=l.alternate;if(o=l.return,l.flags&32768){if(p=Iy(p,l),p!==null){p.flags&=32767,on=p;return}if(o!==null)o.flags|=32768,o.subtreeFlags=0,o.deletions=null;else{hn=6,on=null;return}}else if(p=Cy(p,l,ii),p!==null){on=p;return}if(l=l.sibling,l!==null){on=l;return}on=l=o}while(l!==null);hn===0&&(hn=5)}function ns(o,l){var p=Ut,x=en.transition;try{en.transition=null,Ut=1,ky(o,l,p)}finally{en.transition=x,Ut=p}return null}function ky(o,l,p){do is();while(Ar!==null);if(bt&6)throw Error(a(327));var x=o.finishedWork,S=o.finishedLanes;if(x===null)return null;if(o.finishedWork=null,o.finishedLanes=0,x===o.current)throw Error(a(177));o.callbackNode=null,o.callbackPriority=0;var A=x.lanes|x.childLanes;if(uy(o,A),o===sn&&(on=sn=null,Mn=0),!(x.subtreeFlags&2064)&&!(x.flags&2064)||uc||(uc=!0,Lg(jh,function(){return is(),null})),A=(x.flags&15990)!==0,x.subtreeFlags&15990||A){A=en.transition,en.transition=null;var z=Ut;Ut=1;var G=bt;bt|=4,Uf.current=null,Dy(o,x),Uy(o,x),ne(o.containerInfo),o.current=x,Ny(x),fy(),bt=G,Ut=z,en.transition=A}else o.current=x;if(uc&&(uc=!1,Ar=o,hc=S),A=o.pendingLanes,A===0&&(br=null),my(x.stateNode),Xn(o,mn()),l!==null)for(p=o.onRecoverableError,x=0;x<l.length;x++)p(l[x]);if(cc)throw cc=!1,o=zf,zf=null,o;return hc&1&&o.tag!==0&&is(),A=o.pendingLanes,A&1?o===Bf?ua++:(ua=0,Bf=o):ua=0,Fi(),null}function is(){if(Ar!==null){var o=om(hc),l=en.transition,p=Ut;try{if(en.transition=null,Ut=16>o?16:o,Ar===null)var x=!1;else{if(o=Ar,Ar=null,hc=0,bt&6)throw Error(a(331));var S=bt;for(bt|=4,Le=o.current;Le!==null;){var A=Le,z=A.child;if(Le.flags&16){var G=A.deletions;if(G!==null){for(var oe=0;oe<G.length;oe++){var Se=G[oe];for(Le=Se;Le!==null;){var qe=Le;switch(qe.tag){case 0:case 11:case 15:es(8,qe,A)}var pt=qe.child;if(pt!==null)pt.return=qe,Le=pt;else for(;Le!==null;){qe=Le;var it=qe.sibling,kt=qe.return;if(fg(qe),qe===Se){Le=null;break}if(it!==null){it.return=kt,Le=it;break}Le=kt}}}var et=A.alternate;if(et!==null){var bn=et.child;if(bn!==null){et.child=null;do{var mi=bn.sibling;bn.sibling=null,bn=mi}while(bn!==null)}}Le=A}}if(A.subtreeFlags&2064&&z!==null)z.return=A,Le=z;else e:for(;Le!==null;){if(A=Le,A.flags&2048)switch(A.tag){case 0:case 11:case 15:es(9,A,A.return)}var Q=A.sibling;if(Q!==null){Q.return=A.return,Le=Q;break e}Le=A.return}}var q=o.current;for(Le=q;Le!==null;){z=Le;var re=z.child;if(z.subtreeFlags&2064&&re!==null)re.return=z,Le=re;else e:for(z=q;Le!==null;){if(G=Le,G.flags&2048)try{switch(G.tag){case 0:case 11:case 15:oa(9,G)}}catch(Qe){qn(G,G.return,Qe)}if(G===z){Le=null;break e}var Fe=G.sibling;if(Fe!==null){Fe.return=G.return,Le=Fe;break e}Le=G.return}}if(bt=S,Fi(),Ui&&typeof Ui.onPostCommitFiberRoot=="function")try{Ui.onPostCommitFiberRoot(Rl,o)}catch{}x=!0}return x}finally{Ut=p,en.transition=l}}return!1}function Rg(o,l,p){l=xf(p,l),l=Gm(o,l,1),Er(o,l),l=Fn(),o=pc(o,1),o!==null&&(Yo(o,1,l),Xn(o,l))}function qn(o,l,p){if(o.tag===3)Rg(o,o,p);else for(;l!==null;){if(l.tag===3){Rg(l,o,p);break}else if(l.tag===1){var x=l.stateNode;if(typeof l.type.getDerivedStateFromError=="function"||typeof x.componentDidCatch=="function"&&(br===null||!br.has(x))){o=xf(p,o),o=Wm(l,o,1),Er(l,o),o=Fn(),l=pc(l,1),l!==null&&(Yo(l,1,o),Xn(l,o));break}}l=l.return}}function Hy(o,l,p){var x=o.pingCache;x!==null&&x.delete(l),l=Fn(),o.pingedLanes|=o.suspendedLanes&p,sn===o&&(Mn&p)===p&&(hn===4||hn===3&&(Mn&130023424)===Mn&&500>mn()-Ff?ts(o,0):Nf|=p),Xn(o,l)}function Pg(o,l){l===0&&(o.mode&1?(l=Tl,Tl<<=1,!(Tl&130023424)&&(Tl=4194304)):l=1);var p=Fn();o=pc(o,l),o!==null&&(Yo(o,l,p),Xn(o,p))}function Vy(o){var l=o.memoizedState,p=0;l!==null&&(p=l.retryLane),Pg(o,p)}function Gy(o,l){var p=0;switch(o.tag){case 13:var x=o.stateNode,S=o.memoizedState;S!==null&&(p=S.retryLane);break;case 19:x=o.stateNode;break;default:throw Error(a(314))}x!==null&&x.delete(l),Pg(o,p)}var Ig;Ig=function(o,l,p){if(o!==null)if(o.memoizedProps!==l.pendingProps||ft.current)ni=!0;else{if(!(o.lanes&p)&&!(l.flags&128))return ni=!1,Py(o,l,p);ni=!!(o.flags&131072)}else ni=!1,qt&&l.flags&1048576&&vm(l,zl,l.index);switch(l.lanes=0,l.tag){case 2:var x=l.type;o!==null&&(o.alternate=null,l.alternate=null,l.flags|=2),o=l.pendingProps;var S=$n(l,Tt.current);qs(l,p),S=pf(null,l,x,o,S,p);var A=mf();return l.flags|=1,typeof S=="object"&&S!==null&&typeof S.render=="function"&&S.$$typeof===void 0?(l.tag=1,l.memoizedState=null,l.updateQueue=null,Bt(x)?(A=!0,Sr(l)):A=!1,l.memoizedState=S.state!==null&&S.state!==void 0?S.state:null,ef(l),S.updater=Fl,l.stateNode=S,S._reactInternals=l,nf(l,x,o,p),l=Sf(null,l,x,!0,A,p)):(l.tag=0,qt&&A&&rf(l),Nn(null,l,S,p),l=l.child),l;case 16:x=l.elementType;e:{switch(o!==null&&(o.alternate=null,l.alternate=null,l.flags|=2),o=l.pendingProps,S=x._init,x=S(x._payload),l.type=x,S=l.tag=Xy(x),o=yi(x,o),S){case 0:l=Mf(null,l,x,o,p);break e;case 1:l=tg(null,l,x,o,p);break e;case 11:l=Km(null,l,x,o,p);break e;case 14:l=Jm(null,l,x,yi(x.type,o),p);break e}throw Error(a(306,x,""))}return l;case 0:return x=l.type,S=l.pendingProps,S=l.elementType===x?S:yi(x,S),Mf(o,l,x,S,p);case 1:return x=l.type,S=l.pendingProps,S=l.elementType===x?S:yi(x,S),tg(o,l,x,S,p);case 3:e:{if(ng(l),o===null)throw Error(a(387));x=l.pendingProps,A=l.memoizedState,S=A.element,um(o,l),Nl(l,x,null,p);var z=l.memoizedState;if(x=z.element,O&&A.isDehydrated)if(A={element:x,isDehydrated:!1,cache:z.cache,transitions:z.transitions},l.updateQueue.baseState=A,l.memoizedState=A,l.flags&256){S=Error(a(423)),l=ig(o,l,x,p,S);break e}else if(x!==S){S=Error(a(424)),l=ig(o,l,x,p,S);break e}else for(O&&(ti=Ws(l.stateNode.containerInfo),ei=l,qt=!0,Mi=null,jo=!1),p=wm(l,null,x,p),l.child=p;p;)p.flags=p.flags&-3|4096,p=p.sibling;else{if(Zs(),x===S){l=ir(o,l,p);break e}Nn(o,l,x,p)}l=l.child}return l;case 5:return Em(l),o===null&&af(l),x=l.type,S=l.pendingProps,A=o!==null?o.memoizedProps:null,z=S.children,_e(x,S)?z=null:A!==null&&_e(x,A)&&(l.flags|=32),eg(o,l),Nn(o,l,z,p),l.child;case 6:return o===null&&af(l),null;case 13:return rg(o,l,p);case 4:return cf(l,l.stateNode.containerInfo),x=l.pendingProps,o===null?l.child=Ks(l,null,x,p):Nn(o,l,x,p),l.child;case 11:return x=l.type,S=l.pendingProps,S=l.elementType===x?S:yi(x,S),Km(o,l,x,S,p);case 7:return Nn(o,l,l.pendingProps,p),l.child;case 8:return Nn(o,l,l.pendingProps.children,p),l.child;case 12:return Nn(o,l,l.pendingProps.children,p),l.child;case 10:e:{if(x=l.type._context,S=l.pendingProps,A=l.memoizedProps,z=S.value,cm(l,x,z),A!==null)if(Ni(A.value,z)){if(A.children===S.children&&!ft.current){l=ir(o,l,p);break e}}else for(A=l.child,A!==null&&(A.return=l);A!==null;){var G=A.dependencies;if(G!==null){z=A.child;for(var oe=G.firstContext;oe!==null;){if(oe.context===x){if(A.tag===1){oe=$i(-1,p&-p),oe.tag=2;var Se=A.updateQueue;if(Se!==null){Se=Se.shared;var qe=Se.pending;qe===null?oe.next=oe:(oe.next=qe.next,qe.next=oe),Se.pending=oe}}A.lanes|=p,oe=A.alternate,oe!==null&&(oe.lanes|=p),$h(A.return,p,l),G.lanes|=p;break}oe=oe.next}}else if(A.tag===10)z=A.type===l.type?null:A.child;else if(A.tag===18){if(z=A.return,z===null)throw Error(a(341));z.lanes|=p,G=z.alternate,G!==null&&(G.lanes|=p),$h(z,p,l),z=A.sibling}else z=A.child;if(z!==null)z.return=A;else for(z=A;z!==null;){if(z===l){z=null;break}if(A=z.sibling,A!==null){A.return=z.return,z=A;break}z=z.return}A=z}Nn(o,l,S.children,p),l=l.child}return l;case 9:return S=l.type,x=l.pendingProps.children,qs(l,p),S=li(S),x=x(S),l.flags|=1,Nn(o,l,x,p),l.child;case 14:return x=l.type,S=yi(x,l.pendingProps),S=yi(x.type,S),Jm(o,l,x,S,p);case 15:return Qm(o,l,l.type,l.pendingProps,p);case 17:return x=l.type,S=l.pendingProps,S=l.elementType===x?S:yi(x,S),o!==null&&(o.alternate=null,l.alternate=null,l.flags|=2),l.tag=1,Bt(x)?(o=!0,Sr(l)):o=!1,qs(l,p),mm(l,x,S),nf(l,x,S,p),Sf(null,l,x,!0,o,p);case 19:return lg(o,l,p);case 22:return $m(o,l,p)}throw Error(a(156,l.tag))};function Lg(o,l){return qh(o,l)}function Wy(o,l,p,x){this.tag=o,this.key=p,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=l,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=x,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(o,l,p,x){return new Wy(o,l,p,x)}function Wf(o){return o=o.prototype,!(!o||!o.isReactComponent)}function Xy(o){if(typeof o=="function")return Wf(o)?1:0;if(o!=null){if(o=o.$$typeof,o===M)return 11;if(o===E)return 14}return 2}function Rr(o,l){var p=o.alternate;return p===null?(p=pi(o.tag,l,o.key,o.mode),p.elementType=o.elementType,p.type=o.type,p.stateNode=o.stateNode,p.alternate=o,o.alternate=p):(p.pendingProps=l,p.type=o.type,p.flags=0,p.subtreeFlags=0,p.deletions=null),p.flags=o.flags&14680064,p.childLanes=o.childLanes,p.lanes=o.lanes,p.child=o.child,p.memoizedProps=o.memoizedProps,p.memoizedState=o.memoizedState,p.updateQueue=o.updateQueue,l=o.dependencies,p.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext},p.sibling=o.sibling,p.index=o.index,p.ref=o.ref,p}function gc(o,l,p,x,S,A){var z=2;if(x=o,typeof o=="function")Wf(o)&&(z=1);else if(typeof o=="string")z=5;else e:switch(o){case f:return rs(p.children,S,A,l);case d:z=8,S|=8;break;case m:return o=pi(12,p,l,S|2),o.elementType=m,o.lanes=A,o;case y:return o=pi(13,p,l,S),o.elementType=y,o.lanes=A,o;case v:return o=pi(19,p,l,S),o.elementType=v,o.lanes=A,o;case T:return vc(p,S,A,l);default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case g:z=10;break e;case _:z=9;break e;case M:z=11;break e;case E:z=14;break e;case w:z=16,x=null;break e}throw Error(a(130,o==null?o:typeof o,""))}return l=pi(z,p,l,S),l.elementType=o,l.type=x,l.lanes=A,l}function rs(o,l,p,x){return o=pi(7,o,x,l),o.lanes=p,o}function vc(o,l,p,x){return o=pi(22,o,x,l),o.elementType=T,o.lanes=p,o.stateNode={},o}function Xf(o,l,p){return o=pi(6,o,null,l),o.lanes=p,o}function qf(o,l,p){return l=pi(4,o.children!==null?o.children:[],o.key,l),l.lanes=p,l.stateNode={containerInfo:o.containerInfo,pendingChildren:null,implementation:o.implementation},l}function qy(o,l,p,x,S){this.tag=l,this.containerInfo=o,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=tt,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wh(0),this.expirationTimes=Wh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wh(0),this.identifierPrefix=x,this.onRecoverableError=S,O&&(this.mutableSourceEagerHydrationData=null)}function Dg(o,l,p,x,S,A,z,G,oe){return o=new qy(o,l,p,G,oe),l===1?(l=1,A===!0&&(l|=8)):l=0,A=pi(3,null,null,l),o.current=A,A.stateNode=o,A.memoizedState={element:x,isDehydrated:p,cache:null,transitions:null},ef(A),o}function Ug(o){if(!o)return Ye;o=o._reactInternals;e:{if(V(o)!==o||o.tag!==1)throw Error(a(170));var l=o;do{switch(l.tag){case 3:l=l.stateNode.context;break e;case 1:if(Bt(l.type)){l=l.stateNode.__reactInternalMemoizedMergedChildContext;break e}}l=l.return}while(l!==null);throw Error(a(171))}if(o.tag===1){var p=o.type;if(Bt(p))return xi(o,p,l)}return l}function Ng(o){var l=o._reactInternals;if(l===void 0)throw typeof o.render=="function"?Error(a(188)):(o=Object.keys(o).join(","),Error(a(268,o)));return o=W(l),o===null?null:o.stateNode}function Fg(o,l){if(o=o.memoizedState,o!==null&&o.dehydrated!==null){var p=o.retryLane;o.retryLane=p!==0&&p<l?p:l}}function Yf(o,l){Fg(o,l),(o=o.alternate)&&Fg(o,l)}function Yy(o){return o=W(o),o===null?null:o.stateNode}function jy(){return null}return t.attemptContinuousHydration=function(o){if(o.tag===13){var l=Fn();di(o,134217728,l),Yf(o,134217728)}},t.attemptHydrationAtCurrentPriority=function(o){if(o.tag===13){var l=Fn(),p=Tr(o);di(o,p,l),Yf(o,p)}},t.attemptSynchronousHydration=function(o){switch(o.tag){case 3:var l=o.stateNode;if(l.current.memoizedState.isDehydrated){var p=qo(l.pendingLanes);p!==0&&(Xh(l,p|1),Xn(l,mn()),!(bt&6)&&(no(),Fi()))}break;case 13:var x=Fn();Eg(function(){return di(o,1,x)}),Yf(o,1)}},t.batchedUpdates=function(o,l){var p=bt;bt|=1;try{return o(l)}finally{bt=p,bt===0&&(no(),Pl&&Fi())}},t.createComponentSelector=function(o){return{$$typeof:nc,value:o}},t.createContainer=function(o,l,p,x,S,A,z){return Dg(o,l,!1,null,p,x,S,A,z)},t.createHasPseudoClassSelector=function(o){return{$$typeof:ic,value:o}},t.createHydrationContainer=function(o,l,p,x,S,A,z,G,oe){return o=Dg(p,x,!0,o,S,A,z,G,oe),o.context=Ug(null),p=o.current,x=Fn(),S=Tr(p),A=$i(x,S),A.callback=l??null,Er(p,A),o.current.lanes=S,Yo(o,S,x),Xn(o,x),o},t.createPortal=function(o,l,p){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:x==null?null:""+x,children:o,containerInfo:l,implementation:p}},t.createRoleSelector=function(o){return{$$typeof:rc,value:o}},t.createTestNameSelector=function(o){return{$$typeof:sc,value:o}},t.createTextSelector=function(o){return{$$typeof:oc,value:o}},t.deferredUpdates=function(o){var l=Ut,p=en.transition;try{return en.transition=null,Ut=16,o()}finally{Ut=l,en.transition=p}},t.discreteUpdates=function(o,l,p,x,S){var A=Ut,z=en.transition;try{return en.transition=null,Ut=1,o(l,p,x,S)}finally{Ut=A,en.transition=z,bt===0&&no()}},t.findAllNodes=Df,t.findBoundingRects=function(o,l){if(!F)throw Error(a(363));l=Df(o,l),o=[];for(var p=0;p<l.length;p++)o.push(J(l[p]));for(l=o.length-1;0<l;l--){p=o[l];for(var x=p.x,S=x+p.width,A=p.y,z=A+p.height,G=l-1;0<=G;G--)if(l!==G){var oe=o[G],Se=oe.x,qe=Se+oe.width,pt=oe.y,it=pt+oe.height;if(x>=Se&&A>=pt&&S<=qe&&z<=it){o.splice(l,1);break}else if(x!==Se||p.width!==oe.width||it<A||pt>z){if(!(A!==pt||p.height!==oe.height||qe<x||Se>S)){Se>x&&(oe.width+=Se-x,oe.x=x),qe<S&&(oe.width=S-Se),o.splice(l,1);break}}else{pt>A&&(oe.height+=pt-A,oe.y=A),it<z&&(oe.height=z-pt),o.splice(l,1);break}}}return o},t.findHostInstance=Ng,t.findHostInstanceWithNoPortals=function(o){return o=C(o),o=o!==null?K(o):null,o===null?null:o.stateNode},t.findHostInstanceWithWarning=function(o){return Ng(o)},t.flushControlled=function(o){var l=bt;bt|=1;var p=en.transition,x=Ut;try{en.transition=null,Ut=1,o()}finally{Ut=x,en.transition=p,bt=l,bt===0&&(no(),Fi())}},t.flushPassiveEffects=is,t.flushSync=Eg,t.focusWithin=function(o,l){if(!F)throw Error(a(363));for(o=Pf(o),l=Mg(o,l),l=Array.from(l),o=0;o<l.length;){var p=l[o++];if(!fe(p)){if(p.tag===5&&je(p.stateNode))return!0;for(p=p.child;p!==null;)l.push(p),p=p.sibling}}return!1},t.getCurrentUpdatePriority=function(){return Ut},t.getFindAllNodesFailureDescription=function(o,l){if(!F)throw Error(a(363));var p=0,x=[];o=[Pf(o),0];for(var S=0;S<o.length;){var A=o[S++],z=o[S++],G=l[z];if((A.tag!==5||!fe(A))&&(If(A,G)&&(x.push(Lf(G)),z++,z>p&&(p=z)),z<l.length))for(A=A.child;A!==null;)o.push(A,z),A=A.sibling}if(p<l.length){for(o=[];p<l.length;p++)o.push(Lf(l[p]));return`findAllNodes was able to match part of the selector:
  `+(x.join(" > ")+`

No matching component was found for:
  `)+o.join(" > ")}return null},t.getPublicRootInstance=function(o){if(o=o.current,!o.child)return null;switch(o.child.tag){case 5:return Z(o.child.stateNode);default:return o.child.stateNode}},t.injectIntoDevTools=function(o){if(o={bundleType:o.bundleType,version:o.version,rendererPackageName:o.rendererPackageName,rendererConfig:o.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:c.ReactCurrentDispatcher,findHostInstanceByFiber:Yy,findFiberByHostInstance:o.findFiberByHostInstance||jy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.0.0-fc46dba67-20220329"},typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")o=!1;else{var l=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(l.isDisabled||!l.supportsFiber)o=!0;else{try{Rl=l.inject(o),Ui=l}catch{}o=!!l.checkDCE}}return o},t.isAlreadyRendering=function(){return!1},t.observeVisibleRects=function(o,l,p,x){if(!F)throw Error(a(363));o=Df(o,l);var S=Ce(o,p,x).disconnect;return{disconnect:function(){S()}}},t.registerMutableSourceForHydration=function(o,l){var p=l._getVersion;p=p(l._source),o.mutableSourceEagerHydrationData==null?o.mutableSourceEagerHydrationData=[l,p]:o.mutableSourceEagerHydrationData.push(l,p)},t.runWithPriority=function(o,l){var p=Ut;try{return Ut=o,l()}finally{Ut=p}},t.shouldError=function(){return null},t.shouldSuspend=function(){return!1},t.updateContainer=function(o,l,p,x){var S=l.current,A=Fn(),z=Tr(S);return p=Ug(p),l.context===null?l.context=p:l.pendingContext=p,l=$i(A,z),l.payload={element:o},x=x===void 0?null:x,x!==null&&(l.callback=x),Er(S,l),o=di(S,z,A),o!==null&&Ul(o,S,z),z},t};Fx.exports=u2;var h2=Fx.exports;const f2=$y(h2),rm={},d2=r=>void Object.assign(rm,r);function p2(r,e){function t(f,{args:d=[],attach:m,...g},_){let M=`${f[0].toUpperCase()}${f.slice(1)}`,y;if(f==="primitive"){if(g.object===void 0)throw new Error("R3F: Primitives without 'object' are invalid!");const v=g.object;y=Eo(v,{type:f,root:_,attach:m,primitive:!0})}else{const v=rm[M];if(!v)throw new Error(`R3F: ${M} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(!Array.isArray(d))throw new Error("R3F: The args prop must be an array!");y=Eo(new v(...d),{type:f,root:_,attach:m,memoizedProps:{args:d}})}return y.__r3f.attach===void 0&&(y.isBufferGeometry?y.__r3f.attach="geometry":y.isMaterial&&(y.__r3f.attach="material")),M!=="inject"&&Bd(y,g),y}function n(f,d){let m=!1;if(d){var g,_;(g=d.__r3f)!=null&&g.attach?zd(f,d,d.__r3f.attach):d.isObject3D&&f.isObject3D&&(f.add(d),m=!0),m||(_=f.__r3f)==null||_.objects.push(d),d.__r3f||Eo(d,{}),d.__r3f.parent=f,hp(d),bo(d)}}function i(f,d,m){let g=!1;if(d){var _,M;if((_=d.__r3f)!=null&&_.attach)zd(f,d,d.__r3f.attach);else if(d.isObject3D&&f.isObject3D){d.parent=f,d.dispatchEvent({type:"added"}),f.dispatchEvent({type:"childadded",child:d});const y=f.children.filter(E=>E!==d),v=y.indexOf(m);f.children=[...y.slice(0,v),d,...y.slice(v)],g=!0}g||(M=f.__r3f)==null||M.objects.push(d),d.__r3f||Eo(d,{}),d.__r3f.parent=f,hp(d),bo(d)}}function s(f,d,m=!1){f&&[...f].forEach(g=>a(d,g,m))}function a(f,d,m){if(d){var g,_,M;if(d.__r3f&&(d.__r3f.parent=null),(g=f.__r3f)!=null&&g.objects&&(f.__r3f.objects=f.__r3f.objects.filter(T=>T!==d)),(_=d.__r3f)!=null&&_.attach)yv(f,d,d.__r3f.attach);else if(d.isObject3D&&f.isObject3D){var y;f.remove(d),(y=d.__r3f)!=null&&y.root&&M2(mu(d),d)}const E=(M=d.__r3f)==null?void 0:M.primitive,w=!E&&(m===void 0?d.dispose!==null:m);if(!E){var v;s((v=d.__r3f)==null?void 0:v.objects,d,w),s(d.children,d,w)}if(delete d.__r3f,w&&d.dispose&&d.type!=="Scene"){const T=()=>{try{d.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT>"u"?cp.unstable_scheduleCallback(cp.unstable_IdlePriority,T):T()}bo(f)}}function c(f,d,m,g){var _;const M=(_=f.__r3f)==null?void 0:_.parent;if(!M)return;const y=t(d,m,f.__r3f.root);if(f.children){for(const v of f.children)v.__r3f&&n(y,v);f.children=f.children.filter(v=>!v.__r3f)}f.__r3f.objects.forEach(v=>n(y,v)),f.__r3f.objects=[],f.__r3f.autoRemovedBeforeAppend||a(M,f),y.parent&&(y.__r3f.autoRemovedBeforeAppend=!0),n(M,y),y.raycast&&y.__r3f.eventCount&&mu(y).getState().internal.interaction.push(y),[g,g.alternate].forEach(v=>{v!==null&&(v.stateNode=y,v.ref&&(typeof v.ref=="function"?v.ref(y):v.ref.current=y))})}const u=()=>{};return{reconciler:f2({createInstance:t,removeChild:a,appendChild:n,appendInitialChild:n,insertBefore:i,supportsMutation:!0,isPrimaryRenderer:!1,supportsPersistence:!1,supportsHydration:!1,noTimeout:-1,appendChildToContainer:(f,d)=>{if(!d)return;const m=f.getState().scene;m.__r3f&&(m.__r3f.root=f,n(m,d))},removeChildFromContainer:(f,d)=>{d&&a(f.getState().scene,d)},insertInContainerBefore:(f,d,m)=>{if(!d||!m)return;const g=f.getState().scene;g.__r3f&&i(g,d,m)},getRootHostContext:()=>null,getChildHostContext:f=>f,finalizeInitialChildren(f){var d;return!!((d=f?.__r3f)!=null?d:{}).handlers},prepareUpdate(f,d,m,g){var _;if(((_=f?.__r3f)!=null?_:{}).primitive&&g.object&&g.object!==f)return[!0];{const{args:y=[],children:v,...E}=g,{args:w=[],children:T,...L}=m;if(!Array.isArray(y))throw new Error("R3F: the args prop must be an array!");if(y.some((I,N)=>I!==w[N]))return[!0];const R=Xx(f,E,L,!0);return R.changes.length?[!1,R]:null}},commitUpdate(f,[d,m],g,_,M,y){d?c(f,g,M,y):Bd(f,m)},commitMount(f,d,m,g){var _;const M=(_=f.__r3f)!=null?_:{};f.raycast&&M.handlers&&M.eventCount&&mu(f).getState().internal.interaction.push(f)},getPublicInstance:f=>f,prepareForCommit:()=>null,preparePortalMount:f=>Eo(f.getState().scene),resetAfterCommit:()=>{},shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance(f){var d;const{attach:m,parent:g}=(d=f.__r3f)!=null?d:{};m&&g&&yv(g,f,m),f.isObject3D&&(f.visible=!1),bo(f)},unhideInstance(f,d){var m;const{attach:g,parent:_}=(m=f.__r3f)!=null?m:{};g&&_&&zd(_,f,g),(f.isObject3D&&d.visible==null||d.visible)&&(f.visible=!0),bo(f)},createTextInstance:u,hideTextInstance:u,unhideTextInstance:u,getCurrentEventPriority:()=>e?e():Io.DefaultEventPriority,beforeActiveInstanceBlur:()=>{},afterActiveInstanceBlur:()=>{},detachDeletedInstance:()=>{},now:typeof performance<"u"&&Wt.fun(performance.now)?performance.now:Wt.fun(Date.now)?Date.now:()=>0,scheduleTimeout:Wt.fun(setTimeout)?setTimeout:void 0,cancelTimeout:Wt.fun(clearTimeout)?clearTimeout:void 0}),applyProps:Bd}}var gv,vv;const Od=r=>"colorSpace"in r||"outputColorSpace"in r,Bx=()=>{var r;return(r=rm.ColorManagement)!=null?r:null},kx=r=>r&&r.isOrthographicCamera,m2=r=>r&&r.hasOwnProperty("current"),_l=typeof window<"u"&&((gv=window.document)!=null&&gv.createElement||((vv=window.navigator)==null?void 0:vv.product)==="ReactNative")?pe.useLayoutEffect:pe.useEffect;function Hx(r){const e=pe.useRef(r);return _l(()=>void(e.current=r),[r]),e}function g2({set:r}){return _l(()=>(r(new Promise(()=>null)),()=>r(!1)),[r]),null}class Vx extends pe.Component{constructor(...e){super(...e),this.state={error:!1}}componentDidCatch(e){this.props.set(e)}render(){return this.state.error?null:this.props.children}}Vx.getDerivedStateFromError=()=>({error:!0});const Gx="__default",_v=new Map,v2=r=>r&&!!r.memoized&&!!r.changes;function Wx(r){var e;const t=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(r)?Math.min(Math.max(r[0],t),r[1]):r}const Ea=r=>{var e;return(e=r.__r3f)==null?void 0:e.root.getState()};function mu(r){let e=r.__r3f.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}const Wt={obj:r=>r===Object(r)&&!Wt.arr(r)&&typeof r!="function",fun:r=>typeof r=="function",str:r=>typeof r=="string",num:r=>typeof r=="number",boo:r=>typeof r=="boolean",und:r=>r===void 0,arr:r=>Array.isArray(r),equ(r,e,{arrays:t="shallow",objects:n="reference",strict:i=!0}={}){if(typeof r!=typeof e||!!r!=!!e)return!1;if(Wt.str(r)||Wt.num(r)||Wt.boo(r))return r===e;const s=Wt.obj(r);if(s&&n==="reference")return r===e;const a=Wt.arr(r);if(a&&t==="reference")return r===e;if((a||s)&&r===e)return!0;let c;for(c in r)if(!(c in e))return!1;if(s&&t==="shallow"&&n==="shallow"){for(c in i?e:r)if(!Wt.equ(r[c],e[c],{strict:i,objects:"reference"}))return!1}else for(c in i?e:r)if(r[c]!==e[c])return!1;if(Wt.und(c)){if(a&&r.length===0&&e.length===0||s&&Object.keys(r).length===0&&Object.keys(e).length===0)return!0;if(r!==e)return!1}return!0}};function _2(r){r.dispose&&r.type!=="Scene"&&r.dispose();for(const e in r)e.dispose==null||e.dispose(),delete r[e]}function Eo(r,e){const t=r;return t.__r3f={type:"",root:null,previousAttach:null,memoizedProps:{},eventCount:0,handlers:{},objects:[],parent:null,...e},r}function up(r,e){let t=r;if(e.includes("-")){const n=e.split("-"),i=n.pop();return t=n.reduce((s,a)=>s[a],r),{target:t,key:i}}else return{target:t,key:e}}const xv=/-\d+$/;function zd(r,e,t){if(Wt.str(t)){if(xv.test(t)){const s=t.replace(xv,""),{target:a,key:c}=up(r,s);Array.isArray(a[c])||(a[c]=[])}const{target:n,key:i}=up(r,t);e.__r3f.previousAttach=n[i],n[i]=e}else e.__r3f.previousAttach=t(r,e)}function yv(r,e,t){var n,i;if(Wt.str(t)){const{target:s,key:a}=up(r,t),c=e.__r3f.previousAttach;c===void 0?delete s[a]:s[a]=c}else(n=e.__r3f)==null||n.previousAttach==null||n.previousAttach(r,e);(i=e.__r3f)==null||delete i.previousAttach}function Xx(r,{children:e,key:t,ref:n,...i},{children:s,key:a,ref:c,...u}={},h=!1){const f=r.__r3f,d=Object.entries(i),m=[];if(h){const _=Object.keys(u);for(let M=0;M<_.length;M++)i.hasOwnProperty(_[M])||d.unshift([_[M],Gx+"remove"])}d.forEach(([_,M])=>{var y;if((y=r.__r3f)!=null&&y.primitive&&_==="object"||Wt.equ(M,u[_]))return;if(/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/.test(_))return m.push([_,M,!0,[]]);let v=[];_.includes("-")&&(v=_.split("-")),m.push([_,M,!1,v]);for(const E in i){const w=i[E];E.startsWith(`${_}-`)&&m.push([E,w,!1,E.split("-")])}});const g={...i};return f!=null&&f.memoizedProps&&f!=null&&f.memoizedProps.args&&(g.args=f.memoizedProps.args),f!=null&&f.memoizedProps&&f!=null&&f.memoizedProps.attach&&(g.attach=f.memoizedProps.attach),{memoized:g,changes:m}}function Bd(r,e){var t;const n=r.__r3f,i=n?.root,s=i==null||i.getState==null?void 0:i.getState(),{memoized:a,changes:c}=v2(e)?e:Xx(r,e),u=n?.eventCount;r.__r3f&&(r.__r3f.memoizedProps=a);for(let m=0;m<c.length;m++){let[g,_,M,y]=c[m];if(Od(r)){const T="srgb",L="srgb-linear";g==="encoding"?(g="colorSpace",_=_===3001?T:L):g==="outputEncoding"&&(g="outputColorSpace",_=_===3001?T:L)}let v=r,E=v[g];if(y.length&&(E=y.reduce((w,T)=>w[T],r),!(E&&E.set))){const[w,...T]=y.reverse();v=T.reverse().reduce((L,R)=>L[R],r),g=w}if(_===Gx+"remove")if(v.constructor){let w=_v.get(v.constructor);w||(w=new v.constructor,_v.set(v.constructor,w)),_=w[g]}else _=0;if(M&&n)_?n.handlers[g]=_:delete n.handlers[g],n.eventCount=Object.keys(n.handlers).length;else if(E&&E.set&&(E.copy||E instanceof Rs)){if(Array.isArray(_))E.fromArray?E.fromArray(_):E.set(..._);else if(E.copy&&_&&_.constructor&&E.constructor===_.constructor)E.copy(_);else if(_!==void 0){var h;const w=(h=E)==null?void 0:h.isColor;!w&&E.setScalar?E.setScalar(_):E instanceof Rs&&_ instanceof Rs?E.mask=_.mask:E.set(_),!Bx()&&s&&!s.linear&&w&&E.convertSRGBToLinear()}}else{var f;if(v[g]=_,(f=v[g])!=null&&f.isTexture&&v[g].format===Pn&&v[g].type===Ci&&s){const w=v[g];Od(w)&&Od(s.gl)?w.colorSpace=s.gl.outputColorSpace:w.encoding=s.gl.outputEncoding}}bo(r)}if(n&&n.parent&&r.raycast&&u!==n.eventCount){const m=mu(r).getState().internal,g=m.interaction.indexOf(r);g>-1&&m.interaction.splice(g,1),n.eventCount&&m.interaction.push(r)}return!(c.length===1&&c[0][0]==="onUpdate")&&c.length&&(t=r.__r3f)!=null&&t.parent&&hp(r),r}function bo(r){var e,t;const n=(e=r.__r3f)==null||(t=e.root)==null||t.getState==null?void 0:t.getState();n&&n.internal.frames===0&&n.invalidate()}function hp(r){r.onUpdate==null||r.onUpdate(r)}function x2(r,e){r.manual||(kx(r)?(r.left=e.width/-2,r.right=e.width/2,r.top=e.height/2,r.bottom=e.height/-2):r.aspect=e.width/e.height,r.updateProjectionMatrix(),r.updateMatrixWorld())}function cu(r){return(r.eventObject||r.object).uuid+"/"+r.index+r.instanceId}function y2(){var r;const e=typeof self<"u"&&self||typeof window<"u"&&window;if(!e)return Io.DefaultEventPriority;switch((r=e.event)==null?void 0:r.type){case"click":case"contextmenu":case"dblclick":case"pointercancel":case"pointerdown":case"pointerup":return Io.DiscreteEventPriority;case"pointermove":case"pointerout":case"pointerover":case"pointerenter":case"pointerleave":case"wheel":return Io.ContinuousEventPriority;default:return Io.DefaultEventPriority}}function qx(r,e,t,n){const i=t.get(e);i&&(t.delete(e),t.size===0&&(r.delete(n),i.target.releasePointerCapture(n)))}function M2(r,e){const{internal:t}=r.getState();t.interaction=t.interaction.filter(n=>n!==e),t.initialHits=t.initialHits.filter(n=>n!==e),t.hovered.forEach((n,i)=>{(n.eventObject===e||n.object===e)&&t.hovered.delete(i)}),t.capturedMap.forEach((n,i)=>{qx(t.capturedMap,e,n,i)})}function S2(r){function e(u){const{internal:h}=r.getState(),f=u.offsetX-h.initialClick[0],d=u.offsetY-h.initialClick[1];return Math.round(Math.sqrt(f*f+d*d))}function t(u){return u.filter(h=>["Move","Over","Enter","Out","Leave"].some(f=>{var d;return(d=h.__r3f)==null?void 0:d.handlers["onPointer"+f]}))}function n(u,h){const f=r.getState(),d=new Set,m=[],g=h?h(f.internal.interaction):f.internal.interaction;for(let v=0;v<g.length;v++){const E=Ea(g[v]);E&&(E.raycaster.camera=void 0)}f.previousRoot||f.events.compute==null||f.events.compute(u,f);function _(v){const E=Ea(v);if(!E||!E.events.enabled||E.raycaster.camera===null)return[];if(E.raycaster.camera===void 0){var w;E.events.compute==null||E.events.compute(u,E,(w=E.previousRoot)==null?void 0:w.getState()),E.raycaster.camera===void 0&&(E.raycaster.camera=null)}return E.raycaster.camera?E.raycaster.intersectObject(v,!0):[]}let M=g.flatMap(_).sort((v,E)=>{const w=Ea(v.object),T=Ea(E.object);return!w||!T?v.distance-E.distance:T.events.priority-w.events.priority||v.distance-E.distance}).filter(v=>{const E=cu(v);return d.has(E)?!1:(d.add(E),!0)});f.events.filter&&(M=f.events.filter(M,f));for(const v of M){let E=v.object;for(;E;){var y;(y=E.__r3f)!=null&&y.eventCount&&m.push({...v,eventObject:E}),E=E.parent}}if("pointerId"in u&&f.internal.capturedMap.has(u.pointerId))for(let v of f.internal.capturedMap.get(u.pointerId).values())d.has(cu(v.intersection))||m.push(v.intersection);return m}function i(u,h,f,d){const m=r.getState();if(u.length){const g={stopped:!1};for(const _ of u){const M=Ea(_.object)||m,{raycaster:y,pointer:v,camera:E,internal:w}=M,T=new U(v.x,v.y,0).unproject(E),L=b=>{var C,W;return(C=(W=w.capturedMap.get(b))==null?void 0:W.has(_.eventObject))!=null?C:!1},R=b=>{const C={intersection:_,target:h.target};w.capturedMap.has(b)?w.capturedMap.get(b).set(_.eventObject,C):w.capturedMap.set(b,new Map([[_.eventObject,C]])),h.target.setPointerCapture(b)},I=b=>{const C=w.capturedMap.get(b);C&&qx(w.capturedMap,_.eventObject,C,b)};let N={};for(let b in h){let C=h[b];typeof C!="function"&&(N[b]=C)}let V={..._,...N,pointer:v,intersections:u,stopped:g.stopped,delta:f,unprojectedPoint:T,ray:y.ray,camera:E,stopPropagation(){const b="pointerId"in h&&w.capturedMap.get(h.pointerId);if((!b||b.has(_.eventObject))&&(V.stopped=g.stopped=!0,w.hovered.size&&Array.from(w.hovered.values()).find(C=>C.eventObject===_.eventObject))){const C=u.slice(0,u.indexOf(_));s([...C,_])}},target:{hasPointerCapture:L,setPointerCapture:R,releasePointerCapture:I},currentTarget:{hasPointerCapture:L,setPointerCapture:R,releasePointerCapture:I},nativeEvent:h};if(d(V),g.stopped===!0)break}}return u}function s(u){const{internal:h}=r.getState();for(const f of h.hovered.values())if(!u.length||!u.find(d=>d.object===f.object&&d.index===f.index&&d.instanceId===f.instanceId)){const m=f.eventObject.__r3f,g=m?.handlers;if(h.hovered.delete(cu(f)),m!=null&&m.eventCount){const _={...f,intersections:u};g.onPointerOut==null||g.onPointerOut(_),g.onPointerLeave==null||g.onPointerLeave(_)}}}function a(u,h){for(let f=0;f<h.length;f++){const d=h[f].__r3f;d==null||d.handlers.onPointerMissed==null||d.handlers.onPointerMissed(u)}}function c(u){switch(u){case"onPointerLeave":case"onPointerCancel":return()=>s([]);case"onLostPointerCapture":return h=>{const{internal:f}=r.getState();"pointerId"in h&&f.capturedMap.has(h.pointerId)&&requestAnimationFrame(()=>{f.capturedMap.has(h.pointerId)&&(f.capturedMap.delete(h.pointerId),s([]))})}}return function(f){const{onPointerMissed:d,internal:m}=r.getState();m.lastEvent.current=f;const g=u==="onPointerMove",_=u==="onClick"||u==="onContextMenu"||u==="onDoubleClick",y=n(f,g?t:void 0),v=_?e(f):0;u==="onPointerDown"&&(m.initialClick=[f.offsetX,f.offsetY],m.initialHits=y.map(w=>w.eventObject)),_&&!y.length&&v<=2&&(a(f,m.interaction),d&&d(f)),g&&s(y);function E(w){const T=w.eventObject,L=T.__r3f,R=L?.handlers;if(L!=null&&L.eventCount)if(g){if(R.onPointerOver||R.onPointerEnter||R.onPointerOut||R.onPointerLeave){const I=cu(w),N=m.hovered.get(I);N?N.stopped&&w.stopPropagation():(m.hovered.set(I,w),R.onPointerOver==null||R.onPointerOver(w),R.onPointerEnter==null||R.onPointerEnter(w))}R.onPointerMove==null||R.onPointerMove(w)}else{const I=R[u];I?(!_||m.initialHits.includes(T))&&(a(f,m.interaction.filter(N=>!m.initialHits.includes(N))),I(w)):_&&m.initialHits.includes(T)&&a(f,m.interaction.filter(N=>!m.initialHits.includes(N)))}}i(y,f,v,E)}}return{handlePointer:c}}const Yx=r=>!!(r!=null&&r.render),jx=pe.createContext(null),w2=(r,e)=>{const t=c2((c,u)=>{const h=new U,f=new U,d=new U;function m(v=u().camera,E=f,w=u().size){const{width:T,height:L,top:R,left:I}=w,N=T/L;E.isVector3?d.copy(E):d.set(...E);const V=v.getWorldPosition(h).distanceTo(d);if(kx(v))return{width:T/v.zoom,height:L/v.zoom,top:R,left:I,factor:1,distance:V,aspect:N};{const b=v.fov*Math.PI/180,C=2*Math.tan(b/2)*V,W=C*(T/L);return{width:W,height:C,top:R,left:I,factor:T/W,distance:V,aspect:N}}}let g;const _=v=>c(E=>({performance:{...E.performance,current:v}})),M=new ue;return{set:c,get:u,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},xr:null,scene:null,invalidate:(v=1)=>r(u(),v),advance:(v,E)=>e(v,E,u()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new $p,pointer:M,mouse:M,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{const v=u();g&&clearTimeout(g),v.performance.current!==v.performance.min&&_(v.performance.min),g=setTimeout(()=>_(u().performance.max),v.performance.debounce)}},size:{width:0,height:0,top:0,left:0,updateStyle:!1},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:m},setEvents:v=>c(E=>({...E,events:{...E.events,...v}})),setSize:(v,E,w,T,L)=>{const R=u().camera,I={width:v,height:E,top:T||0,left:L||0,updateStyle:w};c(N=>({size:I,viewport:{...N.viewport,...m(R,f,I)}}))},setDpr:v=>c(E=>{const w=Wx(v);return{viewport:{...E.viewport,dpr:w,initialDpr:E.viewport.initialDpr||w}}}),setFrameloop:(v="always")=>{const E=u().clock;E.stop(),E.elapsedTime=0,v!=="never"&&(E.start(),E.elapsedTime=0),c(()=>({frameloop:v}))},previousRoot:void 0,internal:{active:!1,priority:0,frames:0,lastEvent:pe.createRef(),interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,subscribe:(v,E,w)=>{const T=u().internal;return T.priority=T.priority+(E>0?1:0),T.subscribers.push({ref:v,priority:E,store:w}),T.subscribers=T.subscribers.sort((L,R)=>L.priority-R.priority),()=>{const L=u().internal;L!=null&&L.subscribers&&(L.priority=L.priority-(E>0?1:0),L.subscribers=L.subscribers.filter(R=>R.ref!==v))}}}}}),n=t.getState();let i=n.size,s=n.viewport.dpr,a=n.camera;return t.subscribe(()=>{const{camera:c,size:u,viewport:h,gl:f,set:d}=t.getState();if(u.width!==i.width||u.height!==i.height||h.dpr!==s){var m;i=u,s=h.dpr,x2(c,u),f.setPixelRatio(h.dpr);const g=(m=u.updateStyle)!=null?m:typeof HTMLCanvasElement<"u"&&f.domElement instanceof HTMLCanvasElement;f.setSize(u.width,u.height,g)}c!==a&&(a=c,d(g=>({viewport:{...g.viewport,...g.viewport.getCurrentViewport(c)}})))}),t.subscribe(c=>r(c)),t};let uu,E2=new Set,b2=new Set,A2=new Set;function kd(r,e){if(r.size)for(const{callback:t}of r.values())t(e)}function ba(r,e){switch(r){case"before":return kd(E2,e);case"after":return kd(b2,e);case"tail":return kd(A2,e)}}let Hd,Vd;function Gd(r,e,t){let n=e.clock.getDelta();for(e.frameloop==="never"&&typeof r=="number"&&(n=r-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=r),Hd=e.internal.subscribers,uu=0;uu<Hd.length;uu++)Vd=Hd[uu],Vd.ref.current(Vd.store.getState(),n,t);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}function T2(r){let e=!1,t=!1,n,i,s;function a(h){i=requestAnimationFrame(a),e=!0,n=0,ba("before",h),t=!0;for(const d of r.values()){var f;s=d.store.getState(),s.internal.active&&(s.frameloop==="always"||s.internal.frames>0)&&!((f=s.gl.xr)!=null&&f.isPresenting)&&(n+=Gd(h,s))}if(t=!1,ba("after",h),n===0)return ba("tail",h),e=!1,cancelAnimationFrame(i)}function c(h,f=1){var d;if(!h)return r.forEach(m=>c(m.store.getState(),f));(d=h.gl.xr)!=null&&d.isPresenting||!h.internal.active||h.frameloop==="never"||(f>1?h.internal.frames=Math.min(60,h.internal.frames+f):t?h.internal.frames=2:h.internal.frames=1,e||(e=!0,requestAnimationFrame(a)))}function u(h,f=!0,d,m){if(f&&ba("before",h),d)Gd(h,d,m);else for(const g of r.values())Gd(h,g.store.getState());f&&ba("after",h)}return{loop:a,invalidate:c,advance:u}}function Zx(){const r=pe.useContext(jx);if(!r)throw new Error("R3F: Hooks can only be used within the Canvas component!");return r}function Hi(r=t=>t,e){return Zx()(r,e)}function _i(r,e=0){const t=Zx(),n=t.getState().internal.subscribe,i=Hx(r);return _l(()=>n(i,e,t),[e,n,t]),null}const Bo=new Map,{invalidate:Mv,advance:Sv}=T2(Bo),{reconciler:ih,applyProps:So}=p2(Bo,y2),wo={objects:"shallow",strict:!1},C2=(r,e)=>{const t=typeof r=="function"?r(e):r;return Yx(t)?t:new k_({powerPreference:"high-performance",canvas:e,antialias:!0,alpha:!0,...r})};function R2(r,e){const t=typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement;if(e){const{width:n,height:i,top:s,left:a,updateStyle:c=t}=e;return{width:n,height:i,top:s,left:a,updateStyle:c}}else if(typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement&&r.parentElement){const{width:n,height:i,top:s,left:a}=r.parentElement.getBoundingClientRect();return{width:n,height:i,top:s,left:a,updateStyle:t}}else if(typeof OffscreenCanvas<"u"&&r instanceof OffscreenCanvas)return{width:r.width,height:r.height,top:0,left:0,updateStyle:t};return{width:0,height:0,top:0,left:0}}function P2(r){const e=Bo.get(r),t=e?.fiber,n=e?.store;e&&console.warn("R3F.createRoot should only be called once!");const i=typeof reportError=="function"?reportError:console.error,s=n||w2(Mv,Sv),a=t||ih.createContainer(s,Io.ConcurrentRoot,null,!1,null,"",i,null);e||Bo.set(r,{fiber:a,store:s});let c,u=!1,h;return{configure(f={}){let{gl:d,size:m,scene:g,events:_,onCreated:M,shadows:y=!1,linear:v=!1,flat:E=!1,legacy:w=!1,orthographic:T=!1,frameloop:L="always",dpr:R=[1,2],performance:I,raycaster:N,camera:V,onPointerMissed:b}=f,C=s.getState(),W=C.gl;C.gl||C.set({gl:W=C2(d,r)});let Y=C.raycaster;Y||C.set({raycaster:Y=new Dx});const{params:K,...ae}=N||{};if(Wt.equ(ae,Y,wo)||So(Y,{...ae}),Wt.equ(K,Y.params,wo)||So(Y,{params:{...Y.params,...K}}),!C.camera||C.camera===h&&!Wt.equ(h,V,wo)){h=V;const ne=V instanceof cl,le=ne?V:T?new kr(0,0,0,0,.1,1e3):new nn(75,0,.1,1e3);ne||(le.position.z=5,V&&(So(le,V),("aspect"in V||"left"in V||"right"in V||"bottom"in V||"top"in V)&&(le.manual=!0,le.updateProjectionMatrix())),!C.camera&&!(V!=null&&V.rotation)&&le.lookAt(0,0,0)),C.set({camera:le}),Y.camera=le}if(!C.scene){let ne;g!=null&&g.isScene?ne=g:(ne=new Fp,g&&So(ne,g)),C.set({scene:Eo(ne)})}if(!C.xr){var Z;const ne=(He,ie)=>{const _e=s.getState();_e.frameloop!=="never"&&Sv(He,!0,_e,ie)},le=()=>{const He=s.getState();He.gl.xr.enabled=He.gl.xr.isPresenting,He.gl.xr.setAnimationLoop(He.gl.xr.isPresenting?ne:null),He.gl.xr.isPresenting||Mv(He)},De={connect(){const He=s.getState().gl;He.xr.addEventListener("sessionstart",le),He.xr.addEventListener("sessionend",le)},disconnect(){const He=s.getState().gl;He.xr.removeEventListener("sessionstart",le),He.xr.removeEventListener("sessionend",le)}};typeof((Z=W.xr)==null?void 0:Z.addEventListener)=="function"&&De.connect(),C.set({xr:De})}if(W.shadowMap){const ne=W.shadowMap.enabled,le=W.shadowMap.type;if(W.shadowMap.enabled=!!y,Wt.boo(y))W.shadowMap.type=Ca;else if(Wt.str(y)){var ge;const De={basic:zv,percentage:lh,soft:Ca,variance:bi};W.shadowMap.type=(ge=De[y])!=null?ge:Ca}else Wt.obj(y)&&Object.assign(W.shadowMap,y);(ne!==W.shadowMap.enabled||le!==W.shadowMap.type)&&(W.shadowMap.needsUpdate=!0)}const k=Bx();k&&("enabled"in k?k.enabled=!w:"legacyMode"in k&&(k.legacyMode=w)),u||So(W,{outputEncoding:v?3e3:3001,toneMapping:E?Xi:mp}),C.legacy!==w&&C.set(()=>({legacy:w})),C.linear!==v&&C.set(()=>({linear:v})),C.flat!==E&&C.set(()=>({flat:E})),d&&!Wt.fun(d)&&!Yx(d)&&!Wt.equ(d,W,wo)&&So(W,d),_&&!C.events.handlers&&C.set({events:_(s)});const se=R2(r,m);return Wt.equ(se,C.size,wo)||C.setSize(se.width,se.height,se.updateStyle,se.top,se.left),R&&C.viewport.dpr!==Wx(R)&&C.setDpr(R),C.frameloop!==L&&C.setFrameloop(L),C.onPointerMissed||C.set({onPointerMissed:b}),I&&!Wt.equ(I,C.performance,wo)&&C.set(ne=>({performance:{...ne.performance,...I}})),c=M,u=!0,this},render(f){return u||this.configure(),ih.updateContainer(Ve.jsx(I2,{store:s,children:f,onCreated:c,rootElement:r}),a,null,()=>{}),s},unmount(){Kx(r)}}}function I2({store:r,children:e,onCreated:t,rootElement:n}){return _l(()=>{const i=r.getState();i.set(s=>({internal:{...s.internal,active:!0}})),t&&t(i),r.getState().events.connected||i.events.connect==null||i.events.connect(n)},[]),Ve.jsx(jx.Provider,{value:r,children:e})}function Kx(r,e){const t=Bo.get(r),n=t?.fiber;if(n){const i=t?.store.getState();i&&(i.internal.active=!1),ih.updateContainer(null,n,null,()=>{i&&setTimeout(()=>{try{var s,a,c,u;i.events.disconnect==null||i.events.disconnect(),(s=i.gl)==null||(a=s.renderLists)==null||a.dispose==null||a.dispose(),(c=i.gl)==null||c.forceContextLoss==null||c.forceContextLoss(),(u=i.gl)!=null&&u.xr&&i.xr.disconnect(),_2(i),Bo.delete(r)}catch{}},500)})}}ih.injectIntoDevTools({bundleType:0,rendererPackageName:"@react-three/fiber",version:pe.version});const Wd={onClick:["click",!1],onContextMenu:["contextmenu",!1],onDoubleClick:["dblclick",!1],onWheel:["wheel",!0],onPointerDown:["pointerdown",!0],onPointerUp:["pointerup",!0],onPointerLeave:["pointerleave",!0],onPointerMove:["pointermove",!0],onPointerCancel:["pointercancel",!0],onLostPointerCapture:["lostpointercapture",!0]};function L2(r){const{handlePointer:e}=S2(r);return{priority:1,enabled:!0,compute(t,n,i){n.pointer.set(t.offsetX/n.size.width*2-1,-(t.offsetY/n.size.height)*2+1),n.raycaster.setFromCamera(n.pointer,n.camera)},connected:void 0,handlers:Object.keys(Wd).reduce((t,n)=>({...t,[n]:e(n)}),{}),update:()=>{var t;const{events:n,internal:i}=r.getState();(t=i.lastEvent)!=null&&t.current&&n.handlers&&n.handlers.onPointerMove(i.lastEvent.current)},connect:t=>{var n;const{set:i,events:s}=r.getState();s.disconnect==null||s.disconnect(),i(a=>({events:{...a.events,connected:t}})),Object.entries((n=s.handlers)!=null?n:[]).forEach(([a,c])=>{const[u,h]=Wd[a];t.addEventListener(u,c,{passive:h})})},disconnect:()=>{const{set:t,events:n}=r.getState();if(n.connected){var i;Object.entries((i=n.handlers)!=null?i:[]).forEach(([s,a])=>{if(n&&n.connected instanceof HTMLElement){const[c]=Wd[s];n.connected.removeEventListener(c,a)}}),t(s=>({events:{...s.events,connected:void 0}}))}}}}function wv(r,e){let t;return(...n)=>{window.clearTimeout(t),t=window.setTimeout(()=>r(...n),e)}}function D2({debounce:r,scroll:e,polyfill:t,offsetSize:n}={debounce:0,scroll:!1,offsetSize:!1}){const i=t||(typeof window>"u"?class{}:window.ResizeObserver);if(!i)throw new Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");const[s,a]=pe.useState({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),c=pe.useRef({element:null,scrollContainers:null,resizeObserver:null,lastBounds:s,orientationHandler:null}),u=r?typeof r=="number"?r:r.scroll:null,h=r?typeof r=="number"?r:r.resize:null,f=pe.useRef(!1);pe.useEffect(()=>(f.current=!0,()=>void(f.current=!1)));const[d,m,g]=pe.useMemo(()=>{const v=()=>{if(!c.current.element)return;const{left:E,top:w,width:T,height:L,bottom:R,right:I,x:N,y:V}=c.current.element.getBoundingClientRect(),b={left:E,top:w,width:T,height:L,bottom:R,right:I,x:N,y:V};c.current.element instanceof HTMLElement&&n&&(b.height=c.current.element.offsetHeight,b.width=c.current.element.offsetWidth),Object.freeze(b),f.current&&!O2(c.current.lastBounds,b)&&a(c.current.lastBounds=b)};return[v,h?wv(v,h):v,u?wv(v,u):v]},[a,n,u,h]);function _(){c.current.scrollContainers&&(c.current.scrollContainers.forEach(v=>v.removeEventListener("scroll",g,!0)),c.current.scrollContainers=null),c.current.resizeObserver&&(c.current.resizeObserver.disconnect(),c.current.resizeObserver=null),c.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",c.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",c.current.orientationHandler))}function M(){c.current.element&&(c.current.resizeObserver=new i(g),c.current.resizeObserver.observe(c.current.element),e&&c.current.scrollContainers&&c.current.scrollContainers.forEach(v=>v.addEventListener("scroll",g,{capture:!0,passive:!0})),c.current.orientationHandler=()=>{g()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",c.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",c.current.orientationHandler))}const y=v=>{!v||v===c.current.element||(_(),c.current.element=v,c.current.scrollContainers=Jx(v),M())};return N2(g,!!e),U2(m),pe.useEffect(()=>{_(),M()},[e,g,m]),pe.useEffect(()=>_,[]),[y,s,d]}function U2(r){pe.useEffect(()=>{const e=r;return window.addEventListener("resize",e),()=>void window.removeEventListener("resize",e)},[r])}function N2(r,e){pe.useEffect(()=>{if(e){const t=r;return window.addEventListener("scroll",t,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",t,!0)}},[r,e])}function Jx(r){const e=[];if(!r||r===document.body)return e;const{overflow:t,overflowX:n,overflowY:i}=window.getComputedStyle(r);return[t,n,i].some(s=>s==="auto"||s==="scroll")&&e.push(r),[...e,...Jx(r.parentElement)]}const F2=["x","y","top","bottom","left","right","width","height"],O2=(r,e)=>F2.every(t=>r[t]===e[t]);var z2=Object.defineProperty,B2=Object.defineProperties,k2=Object.getOwnPropertyDescriptors,Ev=Object.getOwnPropertySymbols,H2=Object.prototype.hasOwnProperty,V2=Object.prototype.propertyIsEnumerable,bv=(r,e,t)=>e in r?z2(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t,Av=(r,e)=>{for(var t in e||(e={}))H2.call(e,t)&&bv(r,t,e[t]);if(Ev)for(var t of Ev(e))V2.call(e,t)&&bv(r,t,e[t]);return r},G2=(r,e)=>B2(r,k2(e)),Tv,Cv;typeof window<"u"&&((Tv=window.document)!=null&&Tv.createElement||((Cv=window.navigator)==null?void 0:Cv.product)==="ReactNative")?pe.useLayoutEffect:pe.useEffect;function Qx(r,e,t){if(!r)return;if(t(r)===!0)return r;let n=r.child;for(;n;){const i=Qx(n,e,t);if(i)return i;n=n.sibling}}function $x(r){try{return Object.defineProperties(r,{_currentRenderer:{get(){return null},set(){}},_currentRenderer2:{get(){return null},set(){}}})}catch{return r}}const Rv=console.error;console.error=function(){const r=[...arguments].join("");if(r?.startsWith("Warning:")&&r.includes("useContext")){console.error=Rv;return}return Rv.apply(this,arguments)};const sm=$x(pe.createContext(null));class ey extends pe.Component{render(){return pe.createElement(sm.Provider,{value:this._reactInternals},this.props.children)}}function W2(){const r=pe.useContext(sm);if(r===null)throw new Error("its-fine: useFiber must be called within a <FiberProvider />!");const e=pe.useId();return pe.useMemo(()=>{for(const n of[r,r?.alternate]){if(!n)continue;const i=Qx(n,!1,s=>{let a=s.memoizedState;for(;a;){if(a.memoizedState===e)return!0;a=a.next}});if(i)return i}},[r,e])}function X2(){const r=W2(),[e]=pe.useState(()=>new Map);e.clear();let t=r;for(;t;){if(t.type&&typeof t.type=="object"){const i=t.type._context===void 0&&t.type.Provider===t.type?t.type:t.type._context;i&&i!==sm&&!e.has(i)&&e.set(i,pe.useContext($x(i)))}t=t.return}return e}function q2(){const r=X2();return pe.useMemo(()=>Array.from(r.keys()).reduce((e,t)=>n=>pe.createElement(e,null,pe.createElement(t.Provider,G2(Av({},n),{value:r.get(t)}))),e=>pe.createElement(ey,Av({},e))),[r])}const Y2=pe.forwardRef(function({children:e,fallback:t,resize:n,style:i,gl:s,events:a=L2,eventSource:c,eventPrefix:u,shadows:h,linear:f,flat:d,legacy:m,orthographic:g,frameloop:_,dpr:M,performance:y,raycaster:v,camera:E,scene:w,onPointerMissed:T,onCreated:L,...R},I){pe.useMemo(()=>d2(o2),[]);const N=q2(),[V,b]=D2({scroll:!0,debounce:{scroll:50,resize:0},...n}),C=pe.useRef(null),W=pe.useRef(null);pe.useImperativeHandle(I,()=>C.current);const Y=Hx(T),[K,ae]=pe.useState(!1),[Z,ge]=pe.useState(!1);if(K)throw K;if(Z)throw Z;const k=pe.useRef(null);_l(()=>{const ne=C.current;b.width>0&&b.height>0&&ne&&(k.current||(k.current=P2(ne)),k.current.configure({gl:s,events:a,shadows:h,linear:f,flat:d,legacy:m,orthographic:g,frameloop:_,dpr:M,performance:y,raycaster:v,camera:E,scene:w,size:b,onPointerMissed:(...le)=>Y.current==null?void 0:Y.current(...le),onCreated:le=>{le.events.connect==null||le.events.connect(c?m2(c)?c.current:c:W.current),u&&le.setEvents({compute:(De,He)=>{const ie=De[u+"X"],_e=De[u+"Y"];He.pointer.set(ie/He.size.width*2-1,-(_e/He.size.height)*2+1),He.raycaster.setFromCamera(He.pointer,He.camera)}}),L?.(le)}}),k.current.render(Ve.jsx(N,{children:Ve.jsx(Vx,{set:ge,children:Ve.jsx(pe.Suspense,{fallback:Ve.jsx(g2,{set:ae}),children:e??null})})})))}),pe.useEffect(()=>{const ne=C.current;if(ne)return()=>Kx(ne)},[]);const se=c?"none":"auto";return Ve.jsx("div",{ref:W,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:se,...i},...R,children:Ve.jsx("div",{ref:V,style:{width:"100%",height:"100%"},children:Ve.jsx("canvas",{ref:C,style:{display:"block"},children:t})})})}),j2=pe.forwardRef(function(e,t){return Ve.jsx(ey,{children:Ve.jsx(Y2,{...e,ref:t})})});function fp(){return fp=Object.assign?Object.assign.bind():function(r){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var n in t)({}).hasOwnProperty.call(t,n)&&(r[n]=t[n])}return r},fp.apply(null,arguments)}var Z2=Object.defineProperty,K2=(r,e,t)=>e in r?Z2(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t,J2=(r,e,t)=>(K2(r,e+"",t),t);class Q2{constructor(){J2(this,"_listeners")}addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}var $2=Object.defineProperty,eC=(r,e,t)=>e in r?$2(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t,rt=(r,e,t)=>(eC(r,typeof e!="symbol"?e+"":e,t),t);const hu=new Os,Pv=new hr,tC=Math.cos(70*(Math.PI/180)),Iv=(r,e)=>(r%e+e)%e;let nC=class extends Q2{constructor(e,t){super(),rt(this,"object"),rt(this,"domElement"),rt(this,"enabled",!0),rt(this,"target",new U),rt(this,"minDistance",0),rt(this,"maxDistance",1/0),rt(this,"minZoom",0),rt(this,"maxZoom",1/0),rt(this,"minPolarAngle",0),rt(this,"maxPolarAngle",Math.PI),rt(this,"minAzimuthAngle",-1/0),rt(this,"maxAzimuthAngle",1/0),rt(this,"enableDamping",!1),rt(this,"dampingFactor",.05),rt(this,"enableZoom",!0),rt(this,"zoomSpeed",1),rt(this,"enableRotate",!0),rt(this,"rotateSpeed",1),rt(this,"enablePan",!0),rt(this,"panSpeed",1),rt(this,"screenSpacePanning",!0),rt(this,"keyPanSpeed",7),rt(this,"zoomToCursor",!1),rt(this,"autoRotate",!1),rt(this,"autoRotateSpeed",2),rt(this,"reverseOrbit",!1),rt(this,"reverseHorizontalOrbit",!1),rt(this,"reverseVerticalOrbit",!1),rt(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),rt(this,"mouseButtons",{LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN}),rt(this,"touches",{ONE:_s.ROTATE,TWO:_s.DOLLY_PAN}),rt(this,"target0"),rt(this,"position0"),rt(this,"zoom0"),rt(this,"_domElementKeyEvents",null),rt(this,"getPolarAngle"),rt(this,"getAzimuthalAngle"),rt(this,"setPolarAngle"),rt(this,"setAzimuthalAngle"),rt(this,"getDistance"),rt(this,"getZoomScale"),rt(this,"listenToKeyEvents"),rt(this,"stopListenToKeyEvents"),rt(this,"saveState"),rt(this,"reset"),rt(this,"update"),rt(this,"connect"),rt(this,"dispose"),rt(this,"dollyIn"),rt(this,"dollyOut"),rt(this,"getScale"),rt(this,"setScale"),this.object=e,this.domElement=t,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>f.phi,this.getAzimuthalAngle=()=>f.theta,this.setPolarAngle=H=>{let ve=Iv(H,2*Math.PI),B=f.phi;B<0&&(B+=2*Math.PI),ve<0&&(ve+=2*Math.PI);let xe=Math.abs(ve-B);2*Math.PI-xe<xe&&(ve<B?ve+=2*Math.PI:B+=2*Math.PI),d.phi=ve-B,n.update()},this.setAzimuthalAngle=H=>{let ve=Iv(H,2*Math.PI),B=f.theta;B<0&&(B+=2*Math.PI),ve<0&&(ve+=2*Math.PI);let xe=Math.abs(ve-B);2*Math.PI-xe<xe&&(ve<B?ve+=2*Math.PI:B+=2*Math.PI),d.theta=ve-B,n.update()},this.getDistance=()=>n.object.position.distanceTo(n.target),this.listenToKeyEvents=H=>{H.addEventListener("keydown",Ne),this._domElementKeyEvents=H},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",Ne),this._domElementKeyEvents=null},this.saveState=()=>{n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=()=>{n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(i),n.update(),u=c.NONE},this.update=(()=>{const H=new U,ve=new U(0,1,0),B=new rn().setFromUnitVectors(e.up,ve),xe=B.clone().invert(),$=new U,de=new rn,Re=2*Math.PI;return function(){const wt=n.object.position;B.setFromUnitVectors(e.up,ve),xe.copy(B).invert(),H.copy(wt).sub(n.target),H.applyQuaternion(B),f.setFromVector3(H),n.autoRotate&&u===c.NONE&&K(W()),n.enableDamping?(f.theta+=d.theta*n.dampingFactor,f.phi+=d.phi*n.dampingFactor):(f.theta+=d.theta,f.phi+=d.phi);let Rt=n.minAzimuthAngle,Vt=n.maxAzimuthAngle;isFinite(Rt)&&isFinite(Vt)&&(Rt<-Math.PI?Rt+=Re:Rt>Math.PI&&(Rt-=Re),Vt<-Math.PI?Vt+=Re:Vt>Math.PI&&(Vt-=Re),Rt<=Vt?f.theta=Math.max(Rt,Math.min(Vt,f.theta)):f.theta=f.theta>(Rt+Vt)/2?Math.max(Rt,f.theta):Math.min(Vt,f.theta)),f.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,f.phi)),f.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(g,n.dampingFactor):n.target.add(g),n.zoomToCursor&&V||n.object.isOrthographicCamera?f.radius=He(f.radius):f.radius=He(f.radius*m),H.setFromSpherical(f),H.applyQuaternion(xe),wt.copy(n.target).add(H),n.object.matrixAutoUpdate||n.object.updateMatrix(),n.object.lookAt(n.target),n.enableDamping===!0?(d.theta*=1-n.dampingFactor,d.phi*=1-n.dampingFactor,g.multiplyScalar(1-n.dampingFactor)):(d.set(0,0,0),g.set(0,0,0));let Mt=!1;if(n.zoomToCursor&&V){let Yt=null;if(n.object instanceof nn&&n.object.isPerspectiveCamera){const pn=H.length();Yt=He(pn*m);const Ki=pn-Yt;n.object.position.addScaledVector(I,Ki),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){const pn=new U(N.x,N.y,0);pn.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/m)),n.object.updateProjectionMatrix(),Mt=!0;const Ki=new U(N.x,N.y,0);Ki.unproject(n.object),n.object.position.sub(Ki).add(pn),n.object.updateMatrixWorld(),Yt=H.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Yt!==null&&(n.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Yt).add(n.object.position):(hu.origin.copy(n.object.position),hu.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(hu.direction))<tC?e.lookAt(n.target):(Pv.setFromNormalAndCoplanarPoint(n.object.up,n.target),hu.intersectPlane(Pv,n.target))))}else n.object instanceof kr&&n.object.isOrthographicCamera&&(Mt=m!==1,Mt&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/m)),n.object.updateProjectionMatrix()));return m=1,V=!1,Mt||$.distanceToSquared(n.object.position)>h||8*(1-de.dot(n.object.quaternion))>h?(n.dispatchEvent(i),$.copy(n.object.position),de.copy(n.object.quaternion),Mt=!1,!0):!1}})(),this.connect=H=>{n.domElement=H,n.domElement.style.touchAction="none",n.domElement.addEventListener("contextmenu",Oe),n.domElement.addEventListener("pointerdown",J),n.domElement.addEventListener("pointercancel",fe),n.domElement.addEventListener("wheel",Ce)},this.dispose=()=>{var H,ve,B,xe,$,de;n.domElement&&(n.domElement.style.touchAction="auto"),(H=n.domElement)==null||H.removeEventListener("contextmenu",Oe),(ve=n.domElement)==null||ve.removeEventListener("pointerdown",J),(B=n.domElement)==null||B.removeEventListener("pointercancel",fe),(xe=n.domElement)==null||xe.removeEventListener("wheel",Ce),($=n.domElement)==null||$.ownerDocument.removeEventListener("pointermove",ce),(de=n.domElement)==null||de.ownerDocument.removeEventListener("pointerup",fe),n._domElementKeyEvents!==null&&n._domElementKeyEvents.removeEventListener("keydown",Ne)};const n=this,i={type:"change"},s={type:"start"},a={type:"end"},c={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let u=c.NONE;const h=1e-6,f=new lp,d=new lp;let m=1;const g=new U,_=new ue,M=new ue,y=new ue,v=new ue,E=new ue,w=new ue,T=new ue,L=new ue,R=new ue,I=new U,N=new ue;let V=!1;const b=[],C={};function W(){return 2*Math.PI/60/60*n.autoRotateSpeed}function Y(){return Math.pow(.95,n.zoomSpeed)}function K(H){n.reverseOrbit||n.reverseHorizontalOrbit?d.theta+=H:d.theta-=H}function ae(H){n.reverseOrbit||n.reverseVerticalOrbit?d.phi+=H:d.phi-=H}const Z=(()=>{const H=new U;return function(B,xe){H.setFromMatrixColumn(xe,0),H.multiplyScalar(-B),g.add(H)}})(),ge=(()=>{const H=new U;return function(B,xe){n.screenSpacePanning===!0?H.setFromMatrixColumn(xe,1):(H.setFromMatrixColumn(xe,0),H.crossVectors(n.object.up,H)),H.multiplyScalar(B),g.add(H)}})(),k=(()=>{const H=new U;return function(B,xe){const $=n.domElement;if($&&n.object instanceof nn&&n.object.isPerspectiveCamera){const de=n.object.position;H.copy(de).sub(n.target);let Re=H.length();Re*=Math.tan(n.object.fov/2*Math.PI/180),Z(2*B*Re/$.clientHeight,n.object.matrix),ge(2*xe*Re/$.clientHeight,n.object.matrix)}else $&&n.object instanceof kr&&n.object.isOrthographicCamera?(Z(B*(n.object.right-n.object.left)/n.object.zoom/$.clientWidth,n.object.matrix),ge(xe*(n.object.top-n.object.bottom)/n.object.zoom/$.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function se(H){n.object instanceof nn&&n.object.isPerspectiveCamera||n.object instanceof kr&&n.object.isOrthographicCamera?m=H:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function ne(H){se(m/H)}function le(H){se(m*H)}function De(H){if(!n.zoomToCursor||!n.domElement)return;V=!0;const ve=n.domElement.getBoundingClientRect(),B=H.clientX-ve.left,xe=H.clientY-ve.top,$=ve.width,de=ve.height;N.x=B/$*2-1,N.y=-(xe/de)*2+1,I.set(N.x,N.y,1).unproject(n.object).sub(n.object.position).normalize()}function He(H){return Math.max(n.minDistance,Math.min(n.maxDistance,H))}function ie(H){_.set(H.clientX,H.clientY)}function _e(H){De(H),T.set(H.clientX,H.clientY)}function Pe(H){v.set(H.clientX,H.clientY)}function Ee(H){M.set(H.clientX,H.clientY),y.subVectors(M,_).multiplyScalar(n.rotateSpeed);const ve=n.domElement;ve&&(K(2*Math.PI*y.x/ve.clientHeight),ae(2*Math.PI*y.y/ve.clientHeight)),_.copy(M),n.update()}function ot(H){L.set(H.clientX,H.clientY),R.subVectors(L,T),R.y>0?ne(Y()):R.y<0&&le(Y()),T.copy(L),n.update()}function tt(H){E.set(H.clientX,H.clientY),w.subVectors(E,v).multiplyScalar(n.panSpeed),k(w.x,w.y),v.copy(E),n.update()}function lt(H){De(H),H.deltaY<0?le(Y()):H.deltaY>0&&ne(Y()),n.update()}function nt(H){let ve=!1;switch(H.code){case n.keys.UP:k(0,n.keyPanSpeed),ve=!0;break;case n.keys.BOTTOM:k(0,-n.keyPanSpeed),ve=!0;break;case n.keys.LEFT:k(n.keyPanSpeed,0),ve=!0;break;case n.keys.RIGHT:k(-n.keyPanSpeed,0),ve=!0;break}ve&&(H.preventDefault(),n.update())}function me(){if(b.length==1)_.set(b[0].pageX,b[0].pageY);else{const H=.5*(b[0].pageX+b[1].pageX),ve=.5*(b[0].pageY+b[1].pageY);_.set(H,ve)}}function O(){if(b.length==1)v.set(b[0].pageX,b[0].pageY);else{const H=.5*(b[0].pageX+b[1].pageX),ve=.5*(b[0].pageY+b[1].pageY);v.set(H,ve)}}function Ae(){const H=b[0].pageX-b[1].pageX,ve=b[0].pageY-b[1].pageY,B=Math.sqrt(H*H+ve*ve);T.set(0,B)}function be(){n.enableZoom&&Ae(),n.enablePan&&O()}function ye(){n.enableZoom&&Ae(),n.enableRotate&&me()}function Te(H){if(b.length==1)M.set(H.pageX,H.pageY);else{const B=yt(H),xe=.5*(H.pageX+B.x),$=.5*(H.pageY+B.y);M.set(xe,$)}y.subVectors(M,_).multiplyScalar(n.rotateSpeed);const ve=n.domElement;ve&&(K(2*Math.PI*y.x/ve.clientHeight),ae(2*Math.PI*y.y/ve.clientHeight)),_.copy(M)}function Ke(H){if(b.length==1)E.set(H.pageX,H.pageY);else{const ve=yt(H),B=.5*(H.pageX+ve.x),xe=.5*(H.pageY+ve.y);E.set(B,xe)}w.subVectors(E,v).multiplyScalar(n.panSpeed),k(w.x,w.y),v.copy(E)}function Ue(H){const ve=yt(H),B=H.pageX-ve.x,xe=H.pageY-ve.y,$=Math.sqrt(B*B+xe*xe);L.set(0,$),R.set(0,Math.pow(L.y/T.y,n.zoomSpeed)),ne(R.y),T.copy(L)}function F(H){n.enableZoom&&Ue(H),n.enablePan&&Ke(H)}function P(H){n.enableZoom&&Ue(H),n.enableRotate&&Te(H)}function J(H){var ve,B;n.enabled!==!1&&(b.length===0&&((ve=n.domElement)==null||ve.ownerDocument.addEventListener("pointermove",ce),(B=n.domElement)==null||B.ownerDocument.addEventListener("pointerup",fe)),ut(H),H.pointerType==="touch"?At(H):he(H))}function ce(H){n.enabled!==!1&&(H.pointerType==="touch"?Me(H):je(H))}function fe(H){var ve,B,xe;ht(H),b.length===0&&((ve=n.domElement)==null||ve.releasePointerCapture(H.pointerId),(B=n.domElement)==null||B.ownerDocument.removeEventListener("pointermove",ce),(xe=n.domElement)==null||xe.ownerDocument.removeEventListener("pointerup",fe)),n.dispatchEvent(a),u=c.NONE}function he(H){let ve;switch(H.button){case 0:ve=n.mouseButtons.LEFT;break;case 1:ve=n.mouseButtons.MIDDLE;break;case 2:ve=n.mouseButtons.RIGHT;break;default:ve=-1}switch(ve){case vs.DOLLY:if(n.enableZoom===!1)return;_e(H),u=c.DOLLY;break;case vs.ROTATE:if(H.ctrlKey||H.metaKey||H.shiftKey){if(n.enablePan===!1)return;Pe(H),u=c.PAN}else{if(n.enableRotate===!1)return;ie(H),u=c.ROTATE}break;case vs.PAN:if(H.ctrlKey||H.metaKey||H.shiftKey){if(n.enableRotate===!1)return;ie(H),u=c.ROTATE}else{if(n.enablePan===!1)return;Pe(H),u=c.PAN}break;default:u=c.NONE}u!==c.NONE&&n.dispatchEvent(s)}function je(H){if(n.enabled!==!1)switch(u){case c.ROTATE:if(n.enableRotate===!1)return;Ee(H);break;case c.DOLLY:if(n.enableZoom===!1)return;ot(H);break;case c.PAN:if(n.enablePan===!1)return;tt(H);break}}function Ce(H){n.enabled===!1||n.enableZoom===!1||u!==c.NONE&&u!==c.ROTATE||(H.preventDefault(),n.dispatchEvent(s),lt(H),n.dispatchEvent(a))}function Ne(H){n.enabled===!1||n.enablePan===!1||nt(H)}function At(H){switch(Ge(H),b.length){case 1:switch(n.touches.ONE){case _s.ROTATE:if(n.enableRotate===!1)return;me(),u=c.TOUCH_ROTATE;break;case _s.PAN:if(n.enablePan===!1)return;O(),u=c.TOUCH_PAN;break;default:u=c.NONE}break;case 2:switch(n.touches.TWO){case _s.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;be(),u=c.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ye(),u=c.TOUCH_DOLLY_ROTATE;break;default:u=c.NONE}break;default:u=c.NONE}u!==c.NONE&&n.dispatchEvent(s)}function Me(H){switch(Ge(H),u){case c.TOUCH_ROTATE:if(n.enableRotate===!1)return;Te(H),n.update();break;case c.TOUCH_PAN:if(n.enablePan===!1)return;Ke(H),n.update();break;case c.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;F(H),n.update();break;case c.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;P(H),n.update();break;default:u=c.NONE}}function Oe(H){n.enabled!==!1&&H.preventDefault()}function ut(H){b.push(H)}function ht(H){delete C[H.pointerId];for(let ve=0;ve<b.length;ve++)if(b[ve].pointerId==H.pointerId){b.splice(ve,1);return}}function Ge(H){let ve=C[H.pointerId];ve===void 0&&(ve=new ue,C[H.pointerId]=ve),ve.set(H.pageX,H.pageY)}function yt(H){const ve=H.pointerId===b[0].pointerId?b[1]:b[0];return C[ve.pointerId]}this.dollyIn=(H=Y())=>{le(H),n.update()},this.dollyOut=(H=Y())=>{ne(H),n.update()},this.getScale=()=>m,this.setScale=H=>{se(H),n.update()},this.getZoomScale=()=>Y(),t!==void 0&&this.connect(t),this.update()}};const iC=pe.forwardRef(({makeDefault:r,camera:e,regress:t,domElement:n,enableDamping:i=!0,keyEvents:s=!1,onChange:a,onStart:c,onEnd:u,...h},f)=>{const d=Hi(R=>R.invalidate),m=Hi(R=>R.camera),g=Hi(R=>R.gl),_=Hi(R=>R.events),M=Hi(R=>R.setEvents),y=Hi(R=>R.set),v=Hi(R=>R.get),E=Hi(R=>R.performance),w=e||m,T=n||_.connected||g.domElement,L=pe.useMemo(()=>new nC(w),[w]);return _i(()=>{L.enabled&&L.update()},-1),pe.useEffect(()=>(s&&L.connect(s===!0?T:s),L.connect(T),()=>void L.dispose()),[s,T,t,L,d]),pe.useEffect(()=>{const R=V=>{d(),t&&E.regress(),a&&a(V)},I=V=>{c&&c(V)},N=V=>{u&&u(V)};return L.addEventListener("change",R),L.addEventListener("start",I),L.addEventListener("end",N),()=>{L.removeEventListener("start",I),L.removeEventListener("end",N),L.removeEventListener("change",R)}},[a,c,u,L,d,M]),pe.useEffect(()=>{if(r){const R=v().controls;return y({controls:L}),()=>y({controls:R})}},[r,L]),pe.createElement("primitive",fp({ref:f,object:L,enableDamping:i},h))}),rh=192,Vi=256*rh*4,ko=48e3,sh=800,oh=ko+sh,dp=oh+300;function rC(r,e){const t=Math.floor(r()*10),n=t*Math.PI/5,i=n+Math.PI/5,s=t%2?4.2:9.35,a=t%2?9.35:4.2,c=s*Math.sin(n),u=s*Math.cos(n),h=a*Math.sin(i),f=a*Math.cos(i),d=r()<.09,m=d?1:Math.sqrt(r()),g=r(),_=m*((1-g)*c+g*h),M=m*((1-g)*u+g*f),y=r()<.5?1:-1,v=d?r()-.5:y*(.47+4*(1-m))+.36*(r()-.5),E=4/(c*f-h*u);e(_,M-.55,v,[E*(f-u),E*(c-h),y],d?1:.42)}function sC(r,e){const t=r()*2-1,n=1-Math.abs(t)**(2/3),i=r()*Math.PI*2,s=Math.cos(i),a=.52*(4-2*n-8*n*n+s*Math.sqrt(n)*(19-8*n))+1.65,c=Math.sqrt(1-t*t),u=Math.sin(i)*c,h=u*(4.74-1.31*Math.exp(-14*t*t))+.35*(r()-.5);e(8.4*t,a,h,[t-.38*Math.sign(t)*Math.exp(-9*t*t),s*c,u],.32)}function oC(r,e){const t=r(),n=r()*2-1,i=r()*2-1,s=r()>.5?1:-1;if(t<.14){const a=n*Math.PI,c=1-Math.cos(a),u=s*(.24+2.08*c+.12*i*Math.sin(a)),h=3.59+1.16*c+1.19*Math.sin(a)+(r()-.5)*.42;e(...Ht(u,h,i*1.16+.8*Math.sin(a)),[-s*Math.cos(a),Math.sin(a),i],.86,!0)}else if(t<.16)e(...Ht(n*.92,3.49+i*.76,s*Math.sqrt(1-n*n)),[n,i,s],.85,!0);else{const a=t<.38,c=t>=.74,u=a?s>0?3:-6.86:-1.93+i*4.93,h=u>1.12,f=h?6.23:5.92,d=h?4.52:4.22,m=c?s*f:n*f,g=a?i*d:c?n*d:s*d,_=a?[0,s,0]:c?[s,0,0]:[0,0,s],M=Math.min(Math.abs(m),Math.abs(g))<.9,y=(r()-.5)*.42+(M?.15:0),v=Ht(m+_[0]*y,u+_[1]*y,g+_[2]*y);e(...v,ty(..._),M?.85:.28,M)}}function ty(r,e,t){const n=.33*r+.944*t;return[.944*r-.33*t,.963*e-.27*n,.27*e+.963*n]}function Ht(r,e,t){return ty(r,e+.56,t*1.12)}function aC(r){const e=[];if(r==="STAR")for(const a of[-1,1]){const c=Array.from({length:11},(u,h)=>{const f=h*Math.PI/5,d=h%2?4.2:9.35;return[d*Math.sin(f),d*Math.cos(f)-.55,a*.58]});e.push(c);for(let u=0;u<10;u+=2)e.push([[0,-.55,a*4.63],c[u]])}else if(r==="HEART"){e.push(Array.from({length:161},(a,c)=>{const u=c*Math.PI/80,h=Math.cos(u);return[8.4*Math.sin(u)**3,.52*(4-2*h*h-8*h**4+h*(19-8*h*h))+1.65,.19]}));for(const a of[-1,1])e.push(Array.from({length:121},(c,u)=>{const h=u/60-1,f=1-Math.abs(h)**(2/3),d=.52*(4-2*f-8*f*f)+1.65,m=.52*Math.sqrt(f)*(19-8*f),g=Math.max(-1,Math.min(1,(-1.1+4.8*h*h+1.35*h*(1-h*h)-d)/Math.max(.01,m))),_=Math.sqrt((1-g*g)*(1-h*h))*(4.74-1.31*Math.exp(-14*h*h));return[8.4*h,d+g*m,a*(.14+_)]}))}else{const a=Ht;for(const c of[-6.9,1.12,3.07]){const u=c<0?6:6.3,h=c<0?4.3:4.6;e.push([a(-u,c,h),a(u,c,h),a(u,c,-h),a(-u,c,-h),a(-u,c,h)])}for(const c of[-1,1]){const u=.91*c;for(const h of[-1,1])e.push([a(6*c,-6.9,4.31*h),a(6*c,1.2,4.31*h),a(6.3*c,3.07,4.61*h)]),e.push([a(u,-6.9,4.51*h),a(u,1.2,4.7*h),a(u,3.17,4.7*h)]);e.push([a(u,3.17,4.7),a(u,3.17,-4.7)]),e.push(Array.from({length:61},(h,f)=>{const d=f*Math.PI/30,m=1-Math.cos(d);return a(c*(.24+2.08*m),3.59+1.16*m+1.19*Math.sin(d),.8*Math.sin(d)+.72)}))}}const t=e.flatMap(a=>a.slice(1).map((c,u)=>{const h=a[u];return{a:h,b:c,length:Math.hypot(h[0]-c[0],h[1]-c[1],h[2]-c[2])}})),n=t.reduce((a,c)=>a+c.length,0)/sh;let i=0,s=0;return Array.from({length:sh},(a,c)=>{for(;s+t[i].length<=c*n;)s+=t[i++].length;const{a:u,b:h,length:f}=t[i],d=(c*n-s)/f;return u.map((m,g)=>m+(h[g]-m)*d)})}function oi(r,e,t,n=1){const i=r*Math.PI*.4,s=Math.PI/5,a=Math.abs(t)/(4.2*Math.sin(s)),c=(e-a*4.2*Math.cos(s))/9.35;return[e*Math.sin(i)+t*Math.cos(i),e*Math.cos(i)-t*Math.sin(i)-.55,n*(1.08+4*(1-c-a))]}function Rn(r,e,t=1){const n=r/8.4,i=1-Math.abs(n)**(2/3),s=.52*(4-2*i-8*i*i)+1.65,a=.52*Math.sqrt(i)*(19-8*i),c=(e-s)/a,u=Math.sqrt(Math.max(0,(1-n*n)*(1-c*c)))*(4.74-1.31*Math.exp(-14*n*n));return[r,e,t*(u+.66)]}const lC={STAR:{pins:[[0,.45,4.7],oi(4,3.6,.82),oi(1,4.66,-.82),oi(3,4.3,.68,-1),oi(1,2.59,1.05),oi(4,5.32,-.56,-1),oi(0,5.32,-.65,-1),oi(2,4.23,.82),oi(3,4.14,-.86),oi(2,4.63,-.76,-1),[.32,-2.85,3.04],oi(0,5.53,.46),oi(4,2.63,-1.02),oi(1,3.5,.74,-1),[-1.83,1.32,-3.48],oi(0,2.82,1.06)],gifts:[[-1.1,2.8,3.2],[5.4,1.2,-2.18],[-4,-5.6,1.82],[1.25,2.52,-3.5],[-5.5,1.25,2.28],[0,-2.4,-3.3],[4,-5.6,1.89]]},HEART:{pins:[Rn(0,1.07),Rn(-4.55,3.85),Rn(4.11,3.1),Rn(-4.57,4.82,-1),Rn(-.08,-4.25),Rn(4.38,2.4,-1),Rn(2.95,5.82),Rn(-3.27,6.28),Rn(-4.4,1.15),Rn(-5.57,1.63,-1),Rn(6.11,4.53),Rn(.2,-3.83,-1),Rn(-.32,-2.42),Rn(4.85,5.9,-1),Rn(-.9,4.22,-1),Rn(4.24,-.88)],gifts:[[-1.84,4.4,4.03],[6.72,2.13,-3.12],[-2.48,-2.72,3.37],[1.84,4.4,-4.04],[-6.72,2.13,3.05],[2.5,-2.68,3.4],[-2.22,1.45,-4.86]]},GIFT:{pins:[Ht(-3.42,-1.32,4.9),Ht(3.53,-1.97,4.9),Ht(3.78,-4.98,4.9),Ht(-3.6,-1.14,-4.85),Ht(-2.86,-5.21,4.9),Ht(-6.57,-3.38,2.1),Ht(6.33,-1.13,-.42),Ht(3.3,-4.84,-4.86),Ht(6.35,-4.53,-1.35),Ht(-6.62,-5.21,-2.5),Ht(3.3,2.07,5.03),Ht(-4.06,3.49,.95),Ht(6.4,-2.52,2.56),Ht(-3.69,-5.38,-4.85),Ht(3.86,3.5,2.32),Ht(3,-1.09,-4.85)],gifts:[Ht(-4.16,2,5),Ht(6.46,-4.94,2.28),Ht(-1.8,-3.67,-4.86),Ht(3.12,2,-5),Ht(1.81,-3.67,4.92),Ht(-6.49,.3,-2.35),Ht(-5.13,-3.52,4.83)]}};function*cC(r,e){const t=(f,d)=>{d.forEach((m,g)=>{const _=(f+g)*4;for(let M=0;M<3;M++)e[_+M]=Math.round(128+m[M]*12);e[_+3]=255})},n=aC(r);yield;const i=new Uint8Array(256*256);for(const[f,d]of n){const m=Math.round(128+f*12),g=Math.round(128+d*12);for(let _=g-8;_<=g+8;_++)i.fill(1,_*256+m-8,_*256+m+9)}yield;const{pins:s,gifts:a}=lC[r],c=[...s],u=[...s,...a],h=Gr(1001);for(;c.length<dp-oh;){let f=-1,d=c[0];for(let m=0;m<28;m++){const g=4*Math.floor(h()*ko);if(e[g+3]>180||i[e[g+1]*256+e[g]])continue;const _=(e[g]-128)/12,M=(e[g+1]-128)/12;let y=1/0;for(const v of u)if(y=Math.min(y,(_-v[0])**2+(M-v[1])**2),y<=f)break;if(y>f){f=y;const v=(e[g+2]-128)/12;d=[_,M,v+Math.sign(v)*.76]}}c.push(d),u.push(d),c.length%16===0&&(yield)}t(ko,n),t(oh,c),t(dp,a)}const uC={STAR:rC,HEART:sC,GIFT:oC},ny=new Map;function*Xd(r){const e=new Uint8Array(Vi*2),t=Gr(1407);let n=0;const i=(a,c,u,h,f,d=!1)=>{e[n]=Math.round(128+a*12),e[n+1]=Math.round(128+c*12),e[n+2]=Math.round(128+u*12),e[n+3]=f*255;const m=127/Math.hypot(...h);for(let g=0;g<3;g++)e[n+Vi+g]=Math.round(128+h[g]*m);e[n+Vi+3]=d?255:0},s=uC[r];for(;n<ko*4;n+=4)s(t,i),(n+4)%(512*4)===0&&(yield);yield*cC(r,e),ny.set(r,e)}const Do=new Map([["STAR",Xd("STAR")],["HEART",Xd("HEART")],["GIFT",Xd("GIFT")]]);function iy(r){Do.get(r).next().done&&Do.delete(r)}function hC(r){for(;Do.has(r);)iy(r);return ny.get(r)}function fC(){let r=0;const e=typeof requestIdleCallback=="function";function t(){Do.size&&(r=e?requestIdleCallback(n,{timeout:120}):requestAnimationFrame(()=>n()))}function n(i){const s=Do.keys().next();if(s.done)return;const a=performance.now()+Math.min(1,i?.timeRemaining()??1);do iy(s.value);while(Do.has(s.value)&&performance.now()<a);t()}return t(),()=>e?cancelIdleCallback(r):cancelAnimationFrame(r)}function dC(r){const e=document.createElement("canvas"),t=e.getContext("2d",{willReadFrequently:!0});if(!t)return!1;e.width=512,e.height=256;const n='"Microsoft YaHei", "PingFang SC", sans-serif';t.font="bold 180px "+n;const i=Math.min(180,Math.floor(180*498/Math.max(1,t.measureText(r).width)));t.font="bold "+i+"px "+n,t.textAlign="center",t.textBaseline="middle",t.fillText(r,256,128,498);const s=t.getImageData(0,0,512,256).data,a=[];let c=512,u=0,h=256,f=0;for(let _=0;_<s.length;_+=4){if(s[_+3]<100)continue;const M=_/4,y=M%512,v=Math.floor(M/512);c=Math.min(c,y),h=Math.min(h,v),u=Math.max(u,y),f=Math.max(f,v),a.push(M)}if(!a.length)return!1;const d=200/Math.max(1,u-c+1,f-h+1),m=Gr(3214),g=new Uint8Array(Vi*2);for(let _=0;_<Vi;_+=4){const M=a[Math.floor(m()*a.length)];g[_+2]=128+(m()-.5)*18,g[_+3]=175,g[_+Vi]=255,g[_+Vi+1]=155+m()*100,g[_+Vi+2]=64+m()*110,g[_+Vi+3]=0,g[_]=128+(M%512+m()-.5-(u+c)/2)*d,g[_+1]=128+((f+h)/2+m()-.5-Math.floor(M/512))*d}return g}function ry(){return{shapeAmount:{value:0},figureMix:{value:0},turn:{value:new gt},anchor:new rn,resting:new rn,inverse:new rn,swing:new rn,angles:new Jn,matrix:new st,lastView:"",seconds:0,skew:0,fromFigure:0,toFigure:0,pattern:{value:null},progress:{value:1},key:"",elapsed:1,raw:0}}const Hs=pe.createContext(ry());function pC(r,e,t){const n=pe.useMemo(ry,[]);pe.useEffect(fC,[]);const i=typeof r=="object"?r.shape.trim():"",s=typeof r=="string"&&r!=="FORMED"&&r!=="CHAOS"?r:null,a=s??(i?"text:"+i:"");return pe.useLayoutEffect(()=>{if(!a||a===n.key)return;const c=s?hC(s):dC(i);if(!c){e("此图案无法显示，请换一个文字或符号");return}const u=n.pattern.value??new Ti(new Uint8Array(Vi*4),256,rh*4),h=u.image.data,f=c.length,d=n.progress.value;if(n.raw>.003)if(d>=1)h.copyWithin(f,0,f);else for(let m=0;m<f;m++)h[m+f]=Math.round(h[m+f]*(1-d)+h[m]*d);h.set(c),u.needsUpdate=!0,n.pattern.value=u,n.elapsed=n.raw>.003?0:1,n.progress.value=n.elapsed,n.toFigure=s?1:0,n.fromFigure=n.elapsed?n.toFigure:n.figureMix.value,n.key=a},[n,a,s,i,e]),pe.useLayoutEffect(()=>()=>n.pattern.value?.dispose(),[n]),_i(({camera:c,size:u},h)=>{const f=Math.min(.065,h),d=a&&a===n.key?1:0;if(n.raw=xn.damp(n.raw,d,3.4,f),n.shapeAmount.value=xn.smoothstep(n.raw,.003,.997),n.elapsed=Math.min(1,n.elapsed+f/.95),n.progress.value=xn.smoothstep(n.elapsed,0,1),n.figureMix.value=xn.lerp(n.fromFigure,n.toFigure,n.progress.value),s){const m=s+":"+t+":"+u.width+":"+u.height;m!==n.lastView&&(n.resting.copy(c.quaternion),n.raw<.24&&(n.anchor.copy(n.resting),n.seconds=0),n.lastView=m)}else n.lastView="";if(n.figureMix.value&&n.shapeAmount.value){n.anchor.slerp(n.resting,1-Math.exp(-4.2*f)),n.seconds+=f;const m=n.seconds;n.skew=xn.damp(n.skew,n.key==="GIFT"?1:0,4,f);const g=(.5-.22*n.skew)*Math.sin(.43*m+.42)+.17*n.skew;n.angles.set(.12*Math.sin(.61*m),-g,.04*Math.sin(.5*m)),n.swing.setFromEuler(n.angles),n.inverse.copy(c.quaternion).invert().multiply(n.anchor).multiply(n.swing),n.matrix.makeRotationFromQuaternion(n.inverse),n.turn.value.setFromMatrix4(n.matrix).multiplyScalar(1.17)}},-.5),n}const xl=`
  uniform highp sampler2D pattern;
  uniform float progress, figureMix;
  uniform mat3 turn;
  vec4 readPattern(int id, int layer) {
    ivec2 cell = ivec2(id%256,id/256 + layer*${rh});
    vec4 current=texelFetch(pattern,cell,0);
    if(progress>=1.) return current;
    return mix(texelFetch(pattern,cell+ivec2(0,${rh*2}),0),current,progress);
  }
  vec3 patternPoint(vec3 packedPoint, float t) {
    vec3 local=(packedPoint*255.-128.)/12.;
    vec3 origin=(modelViewMatrix*vec4(0.,1.,0.,1.)).xyz;
    if(figureMix>=1.) return origin+turn*local;
    float a=.095*sin(t*.82)*(1.-figureMix);
    local.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*local.xz;
    return origin+mix(local,turn*local,figureMix);
  }
  float depthLight(vec3 viewPoint) {
    float z=viewPoint.z-(modelViewMatrix*vec4(0.,1.,0.,1.)).z;
    return mix(1.,.38+.62*smoothstep(-5.,1.,z),shapeAmount*figureMix);
  }
`;function ur(r,e=!1){return typeof r!="string"?r:new ke().setHex(parseInt(r.slice(1),16),e?Bn:Yi).toArray()}function Lv(r){const e=Ky[r],t="ground"in e?e.ground:e.strand;return{tParticles:["champagne","crystal","sakura","ice"].map(n=>+(r===n)),tFlecks:[+(r==="classic"||r==="sakura"),+(r==="classic")],tPine:e.pine.flatMap(n=>ur(n)),tDust:e.dust.flatMap(n=>ur(n)),tBulbs:[...e.bulbs,...e.strand,...t].flatMap(n=>ur(n,!0).map(Math.sqrt)),tLights:[...e.lights],tStrandScale:"strandScale"in e?[...e.strandScale]:[1,1],tBalls:e.balls.flatMap(n=>ur(n)),tIce:r==="ice"?[1,.74]:[0,1],tGloss:e.gloss.flatMap(n=>ur(n)),tPaper:[...e.paper,...e.bow].flatMap(n=>ur(n,!0)),tTop:e.top.flatMap(n=>ur(n)),tFinish:[...e.finish,r==="classic"?0:1],tFrame:ur(e.frame[0],!0),tStars:e.stars.flatMap(n=>ur(n,!0))}}function mC(){const r=Lv("classic"),e=Object.keys(r),t=Object.fromEntries(e.map(d=>[d,{value:new Float32Array(r[d])}])),n={...t,tMotion:{value:1},tDim:{value:1},tPrism:{value:0}},i=matchMedia("(prefers-reduced-motion: reduce)");let s,a=r,c=1;const u=r;let h=1;function f(d,m){const g=i.matches;if(n.tMotion.value=g?0:1,s!==d){c=s?0:1,h=n.tDim.value,s=d,a=Lv(d);for(const M of e){const y=t[M].value;for(let v=0;v<y.length;v++)u[M][v]=y[v]}}else if(c===1)return;c=g?1:Math.min(1,c+Math.min(.1,m)/.8);const _=c*c*(3-2*c);n.tDim.value=1-(1-h)*(1-_)-.09*Math.sin(_*Math.PI);for(const M of e){const y=t[M].value;for(let v=0;v<y.length;v++)y[v]=u[M][v]+(a[M][v]-u[M][v])*_}}return{uniforms:n,update:f}}const sy=pe.createContext(null);function Zr(){return pe.useContext(sy)}function gC(r,e,t){const n=pe.useMemo(mC,[]);return _i((i,s)=>{n.update(r,s);const{tPrism:a,tMotion:c}=n.uniforms,u=e===za.high?1:e===za.medium?.55:0;a.value=t||!c.value?0:u},-1),n.uniforms}const oy=`
  uniform float time, dpr;
  uniform vec2 viewportSize;
  float visibility(vec2 p) {
    if (viewportSize.y <= 540. && viewportSize.x > viewportSize.y) {
      float left = smoothstep(.14, .39, p.x);
      return (.07 + .93 * max(left, smoothstep(.4, .62, p.y)))
        * (1. - .75 * smoothstep(.8, .98, p.x));
    }
    return (.15 + .85 * smoothstep(.17, .31, p.y)) * (1. - .8 * smoothstep(.78, .95, p.y));
  }
  vec4 projectSky(vec2 p) {
    return vec4(p.x * 2. - 1., 1. - p.y * 2., .99999, 1.);
  }
`,vC=oy+`
  varying vec4 light;
  void main() {
    float t = time * .19;
    float x = uv.x * 1.2 - .1;
    float wide = smoothstep(.5, 1.9, viewportSize.x / viewportSize.y);
    float a = x * 7. + .45 * sin(t) + .36 * sin(x * 9. - t);
    float bend = .049 * sin(a * 2. + t * .61) + .022 * sin(4. * a - .78 * t);
    float edge = .442 + (.6 + .4 * wide) * (bend - .105 * cos(a + 1.24));
    // Concentrate rows around the bright lower rim.
    float d = uv.y - .33333333;
    float y = d * abs(d) * 1.8;
    float height = .38 + .086 * cos(2. * a + t);
    vec2 p = vec2(x + y * (.5 - x) * .24, edge - y * height);
    float ray = .64 + .19 * sin(a * 17. + t * 4.) + .12 * sin(317. * x + 4. * a - t * 3.)
      + .05 * cos(479. * x + t);
    float core = exp(-abs(y) * (y < 0. ? 24. : 9.));
    float veil = smoothstep(-.2, .05, y) * (1. - smoothstep(.04, .8, y));
    float strength = (.40 * core + .69 * veil * ray) * (.62 + .27 * cos(a * 1.7 - t));
    vec3 mint = mix(vec3(.09,1.,.67), vec3(.09,.72,1.), .5 + .46 * sin(a + t));
    vec3 color = mix(mint, vec3(.56,.36,1.), smoothstep(.12, .66, y + .16 * sin(2. * a)));
    light = vec4(color, strength * visibility(p));
    gl_Position = projectSky(p);
  }
`,_C=oy+`
  uniform bool snow, stars;
  varying vec3 tint;
  varying float opacity, kind;
  varying vec2 rotation;
  void main() {
    vec2 p = position.xy;
    float s = position.z;
    float phase = p.x * 71. + p.y * 18.;
    float pulse = .5 + .5 * sin(phase + time * (.55 + s));
    float size = 1.6 + 2.8 * s;
    kind = 0.;
    rotation = vec2(1., 0.);
    opacity = (.24 + .68 * pulse) * (.28 + .72 * s);
    tint = mix(vec3(.58,.78,1.), vec3(1.,.89,.71), s);
    if (snow) {
      float depth = s * s;
      p.y = fract(p.y + time * (13. + 49. * depth) / viewportSize.y) * 1.08 - .04;
      p.x = fract(p.x + (18. + depth * 21.) * sin(phase + time * .57) / viewportSize.x) * 1.08 - .04;
      size = 2. + depth * 6.;
      opacity = (.29 + depth * .46) * (.75 + pulse * .25);
      tint = vec3(.83,.94,1.);
      if (s > .969) {
        kind = 1.;
        size = 11. + 12. * fract(phase);
        float a = time * (.42 + .25 * sin(phase)) + phase;
        rotation = vec2(cos(a), sin(a));
        opacity *= .76;
      }
    } else if (stars && s < 0.) {
      // A short, tapered trail made from points in this same draw call.
      float tail = -s;
      float cycle = (time + 6.) / 11.;
      float progress = fract(cycle) * 9. - tail * .29;
      float start = fract(floor(cycle) * .618);
      vec2 path = vec2(-.53, .25 * min(1.8, viewportSize.x / viewportSize.y));
      p = vec2(.55 + .45 * start, .19 + .28 * start) + path * progress;
      size = mix(4.6, 1., tail);
      opacity = smoothstep(0., .17, progress) * (1. - smoothstep(.65, 1., progress))
        * (1. - tail);
      if (opacity <= 0.) p = vec2(-2.);
    } else if (stars && s > .95) {
      kind = 2.;
      size = 10. + pulse * 9.;
      tint = mix(vec3(.61,.81,1.), vec3(1.,.88,.64), step(.98, s));
    }
    opacity *= visibility(p);
    gl_Position = projectSky(p);
    gl_PointSize = size * dpr;
  }
`,xC=`
  varying vec3 tint;
  varying float opacity, kind;
  varying vec2 rotation;
  void main() {
    vec2 q = 2. * gl_PointCoord - 1.;
    float r = length(q);
    float fade = max(0., 1. - r);
    float a = fade * fade;
    if (kind == 1.) {
      // Fold six radial sectors onto one branch of the snow crystal.
      vec2 p = abs(mat2(rotation.x, rotation.y, -rotation.y, rotation.x) * q);
      if (p.x > .57735 * p.y)
        p = abs(vec2(.5*p.x - .866025*p.y, .866025*p.x + .5*p.y));
      float twig = abs(p.y - .47 - p.x) * .707 + max(0., p.x - .24);
      float line = 1. - smoothstep(.014, .102, min(p.x, twig));
      a = line * (1. - smoothstep(.82, .98, r)) + .22 * a;
    } else if (kind == 2.) {
      float ray = 1. - smoothstep(.0, .098, min(abs(q.x), abs(q.y)));
      a = .32 * a + fade * ray + 1. - smoothstep(.02, .22, r);
    }
    gl_FragColor = vec4(tint, min(1., opacity * a));
  }
`;function yC({background:r,quality:e}){const t=r==="snow",n=r==="stars",i=e.lights*(t?2:1),s=96,a=pe.useMemo(()=>{const h=Gr(807),f=new Float32Array((za.high.lights*2+s)*3);for(let d=0;d<s;d++)f[d*3+2]=-(d+1)/s;for(let d=s*3;d<f.length;d++)f[d]=h();return f},[]),c=pe.useMemo(()=>({snow:{value:!1},stars:{value:!1},time:{value:0},dpr:{value:1},viewportSize:{value:new ue}}),[]),u=pe.useMemo(()=>matchMedia("(prefers-reduced-motion: reduce)"),[]);return _i(({clock:h,gl:f,size:d})=>{c.snow.value=t,c.stars.value=n,c.time.value=u.matches?0:h.elapsedTime,c.dpr.value=f.getPixelRatio(),c.viewportSize.value.set(d.width,d.height)}),Ve.jsxs(Ve.Fragment,{children:[r==="aurora"&&Ve.jsxs("mesh",{frustumCulled:!1,renderOrder:-2,children:[Ve.jsx("planeGeometry",{args:[1,1,Math.round(e.lights*.68),9]}),Ve.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,uniforms:c,vertexShader:vC,fragmentShader:"varying vec4 light; void main(){ gl_FragColor = light; }"})]}),Ve.jsxs("points",{frustumCulled:!1,renderOrder:-1,children:[Ve.jsx("bufferGeometry",{drawRange:{start:n?0:s,count:n?i+s:i},children:Ve.jsx("bufferAttribute",{attach:"attributes-position",args:[a,3]})}),Ve.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,uniforms:c,vertexShader:_C,fragmentShader:xC,blending:Uo})]})]})}function MC({state:r,quality:e}){const{shapeAmount:t,pattern:n,progress:i,figureMix:s,turn:a}=pe.useContext(Hs),c=Zr(),u=pe.useMemo(()=>({...c,rhythm:{value:new ue},shapeAmount:t,pattern:n,progress:i,figureMix:s,turn:a,t:{value:0},zoom:{value:1},formed:{value:0},shine:{value:0}}),[c,t,n,i,s,a]),h=pe.useMemo(()=>{const f=Gr(2497),d=e.lights,m=e.bloom?1100:820,g=d+m+1050,_=new Float32Array(g*3),M=new Float32Array(g*3),y=new Float32Array(g);for(let v=0;v<g;v++){const E=v<d,w=v>=d+m,T=E?Math.pow(f(),.62):Math.sqrt((v-d)/m),L=E||w?f()*Math.PI*2:T*29+.85,R=w?4+f()**1.3*11:T*9+(E?.39:.58+f()*.12),I=w?-11.72+Math.sin(L*3)*.08+f()*.3:11.05-T*21.6+(E?0:f()*.14);M.set([Math.sin(L)*R,I,Math.cos(L)*R],v*3),_.set([(f()-.5)*60,(f()-.5)*54,(f()-.5)*55],v*3),y[v]=w?.12+f()**6*.75:E?.9+f()*1.02:v%16?.39+f()*.19:1.08}return{position:new dt(_,3),dest:new dt(M,3),power:new dt(y,1)}},[e]);return _i(({clock:f,size:d,gl:m},g)=>{u.t.value=f.elapsedTime;const _=c.tLights.value[1],M=Math.min(.1,g)*_*c.tMotion.value;u.rhythm.value.x+=M*1.4,u.rhythm.value.y+=M*(.033-.063*Math.abs(_-1)),u.shine.value=e.bloom?1:0,u.zoom.value=d.height*m.getPixelRatio()*1.15,u.formed.value=xn.damp(u.formed.value,r==="CHAOS"?0:1,3.1,Math.min(.1,g))}),Ve.jsxs("points",{renderOrder:2,frustumCulled:!1,children:[Ve.jsx("bufferGeometry",{attributes:h},e.lights),Ve.jsx("shaderMaterial",{uniforms:u,transparent:!0,depthWrite:!1,blending:Uo,vertexShader:`
        uniform float formed,zoom,t,shine,shapeAmount;
        ${xl}
        uniform vec3 tBulbs[11];
        uniform vec4 tLights;
        uniform float tMotion,tDim;
        uniform vec2 rhythm,tStrandScale;
        attribute vec3 dest; attribute float power;
        varying vec3 col; varying float pulse, flare;
        void main(){
          int i=gl_VertexID;
          int strand=i-${e.lights};
          bool edge=strand>=0 && strand<${e.bloom?1100:820};
          pulse=.82+.18*tMotion*sin(rhythm.x+rhythm.y*position.z+position.x*6.);
          if (edge && tLights.z>0. && tMotion>0.) {
            float phase=fract(t*.165-(dest.y+11.)/30.);
            pulse+=tLights.z*smoothstep(.81,1.,sin(phase*6.283));
          }
          float textAmount=shapeAmount*(1.-figureMix);
          flare=shine*step(1.28,power)*smoothstep(.82,1.,pulse);
          vec3 p=mix(position,dest,smoothstep(0.,1.,formed));
          vec4 mv=modelViewMatrix*vec4(p,1.);
          // Keep the spiral and the light pool independently tinted in one draw.
          int colorIndex=strand<0 ? i%7 : (edge ? 7 : 9)+(i%4==0 ? 1 : 0);
          col=tBulbs[colorIndex]*(power<.7 ? .82 : 1.);
          float diameter=power;
          if (edge) diameter*=power<.9 ? tStrandScale.x : tStrandScale.y;
          if (shapeAmount>0.) {
            int id=edge ? ${ko}+strand%${sh} : (i*137)%${ko};
            vec4 point=readPattern(id,0);
            vec3 glow=patternPoint(point.xyz,t);
            glow.z+=edge ? .18 : .26;
            if(strand>=${e.bloom?1100:820}) {
              glow+=figureMix*position*(.072+.024*sin(t+position.y));
            }
            float spark= mix(.25,pow(.5+.5*sin(1.9*t+position.y),5.),tMotion);
            float join=shapeAmount*(i<180 ? 1. : figureMix);
            mv.xyz=mix(mv.xyz,glow,join);
            float size=edge ? .6+power*.6 : power*.96;
            flare=mix(flare,spark*shine,join);
            pulse=mix(pulse,(edge ? .86 : .53)+.28*spark,join);
            diameter=mix(diameter,size,join);
            diameter=mix(diameter,.72+1.98*spark*point.w,textAmount);
            pulse*=1.-textAmount*(i<180 ? .38 : 1.);
            col=mix(col,vec3(1.,.79,.51),textAmount);
          }
          pulse*=depthLight(mv.xyz)*mix(tLights.x*tDim,1.,textAmount);
          flare*=tMotion;
          gl_Position=projectionMatrix*mv;
          gl_PointSize=clamp(diameter*zoom/-mv.z,1.,98.);
        }`,fragmentShader:`
        uniform vec4 tLights,tParticles;
        varying vec3 col; varying float pulse, flare;
        void main() {
          vec2 p=2.*gl_PointCoord-1.;
          float r=length(p);
          if(r>1.) discard;
          float core=1.-smoothstep(.055,.16,r);
          float halo=1.-r;
          halo=halo*halo*halo;
          float ray=flare*max(0.,1.-min(abs(p.x),abs(p.y))*26.)*(1.-r);
          vec3 glow=col*(.76+.45*core)+.55*core;
          if(tParticles.x>0.) {
            vec3 warm=mix(col*.84,vec3(1.,.95,.76),core*.76);
            glow=mix(glow,warm,tParticles.x);
          }
          glow*=1.-.23*tParticles.y;
          gl_FragColor=vec4(glow,pulse*min(1., .87*tLights.w*halo+.75*core+.56*ray));
        }`})]})}function SC(){const r=Zr();return Ve.jsxs("mesh",{renderOrder:3,children:[Ve.jsx("planeGeometry",{}),Ve.jsx("shaderMaterial",{uniforms:r,transparent:!0,depthWrite:!1,blending:Uo,vertexShader:`varying vec2 coord; void main(){
        coord=uv-.5;
        vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);
        mv.xy+=position.xy*9.*length(modelMatrix[0].xyz);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`varying vec2 coord;
        uniform vec3 tTop[3];
        uniform vec4 tParticles;
        uniform vec2 tFlecks;
        uniform float tMotion,tDim,tPrism; void main(){
        float s=max(0.,1.-length(coord)*2.);
        float ray=pow(max(0.,1.-abs(coord.x*coord.y)*42.),9.);
        float radiance=tParticles.x+.36*tFlecks.y;
        float halo=(.66+ray*.49*tMotion)*pow(s,2.8);
        if(radiance>0.) {
          vec2 p=abs(coord);
          float crossRay=min(p.x,p.y);
          float diag=abs(p.x-p.y)*.7071;
          float beams=.88*(1.-smoothstep(0.,.009,crossRay))
                    +.48*(1.-smoothstep(0.,.006,diag));
          halo+=radiance*(.21*pow(s,2.)+tMotion*beams*s*s);
        }
        vec3 shine=tTop[2];
        if(tParticles.y>0.) {
          vec2 p=abs(coord);
          float d=min(p.x,abs(.5*p.x-.866*p.y));
          float beams=(1.-smoothstep(.0,.008,d))*s*s;
          halo=mix(halo,.46*s*s*s+1.26*beams*tMotion,tParticles.y);
          shine=mix(shine,vec3(.91,.77,1.),tParticles.y*tPrism*smoothstep(.05,.24,p.x));
        }
        gl_FragColor=vec4(shine,halo*tDim);
      }`})]})}function wC(){const r=[],e=[];function t(c,u,h,f){r.push(Math.sin(c)*u,Math.cos(c)*u,h),e.push(f)}for(const c of[1,-1])for(let u=0;u<10;u++){const h=u*Is/10,f=(u+1)*Is/10,d=u%2?.65:1.4,m=u%2?1.4:.65,g=u%2?.13:.72;t(0,0,.58*c,1),t(h,d,0,g),t(f,m,0,g+.09)}const n=new Float32Array(r.length),i=new U,s=new U,a=new U;for(let c=0;c<r.length;c+=9){i.fromArray(r,c),s.fromArray(r,c+3).sub(i),a.fromArray(r,c+6).sub(i),s.cross(a).normalize(),s.z<0&&s.negate();for(let u=c;u<c+9;u+=3)s.toArray(n,u)}return{position:new Float32Array(r),color:new Float32Array(e),normals:n}}function EC({state:r}){const e=Zr(),t=pe.useRef(null),{position:n,color:i,normals:s}=pe.useMemo(wC,[]),a=pe.useMemo(()=>new rn,[]);return _i(({clock:c,camera:u},h)=>{if(!t.current)return;const f=c.elapsedTime,d=e.tParticles.value[1],m=.36*Math.sin(.62*f)*e.tMotion.value;if(t.current.rotation.set(0,m,0),d>0){const g=.33*u.position.x/Math.max(1,u.position.length());a.copy(u.quaternion),t.current.rotation.set(0,.72*m-g,0),a.multiply(t.current.quaternion),t.current.rotation.set(0,m,0),t.current.quaternion.slerp(a,d)}t.current.position.y=gr/2+1.65+.055*Math.sin(f*1.4)*e.tMotion.value,t.current.scale.setScalar(xn.damp(t.current.scale.x,r==="FORMED"?1:0,5,Math.min(.1,h)))}),Ve.jsxs("group",{ref:t,position:[0,gr/2+1.65,0],children:[Ve.jsx(SC,{}),Ve.jsxs("mesh",{children:[Ve.jsxs("bufferGeometry",{children:[Ve.jsx("bufferAttribute",{attach:"attributes-position",args:[n,3]}),Ve.jsx("bufferAttribute",{attach:"attributes-normal",args:[s,3]}),Ve.jsx("bufferAttribute",{attach:"attributes-shade",args:[i,1]})]}),Ve.jsx("shaderMaterial",{side:jn,uniforms:e,vertexShader:`varying vec3 tint;
          attribute float shade;
          uniform vec3 tTop[3];
          uniform vec4 tParticles;
          uniform float tMotion,tPrism;
          void main(){
            tint=mix(tTop[0],tTop[1],shade);
            if(tParticles.y>0.) {
              vec3 n=normalize(normalMatrix*normal);
              float angle=dot(n,vec3(-.48,.42,.77));
              float reflectance=smoothstep(-.38,.8,angle);
              vec3 facet=mix(tTop[0],tTop[1],.19+.58*reflectance+.18*shade);
              float split=tPrism*smoothstep(.21,.79,abs(n.x));
              facet+=mix(vec3(-.15,.05,.19),vec3(.12,-.13,.22),.5+.5*n.x)*split;
              float glint=tMotion*smoothstep(.91,.99,angle);
              facet=mix(facet,tTop[1],max(glint,step(.95,shade)));
              tint=mix(tint,facet,tParticles.y);
            }
            gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          }`,fragmentShader:"varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}"})]})]})}function bC(r,e,t,n){const i=r===za.low?[140,48,12,10]:r===za.high?[560,152,42,36]:[320,96,28,24],s=[0];for(const g of i)s.push(s[s.length-1]+g);const a=s[4],c=new Uint8Array(a);i.forEach((g,_)=>c.fill(_,s[_],s[_+1]));const u=Gr(1818),h=new Float32Array(a*3),f=new Float32Array(a*3),d=new Float32Array(a*3);for(let g=0;g<a;++g){for(let M=0;M<3;++M)h[3*g+M]=u();if(g%4||c[g]>1)continue;let _=0;for(let M=0;M<10&&(_=Math.floor(u()*(e.length/9))*9,!(Math.hypot(e[_],e[_+2])>.35*(11*2048-e[_+1])));M++);for(let M=0;M<3;M++)f[3*g+M]=e[_+M]/2048+t[_+M]/32767;d[3*g]=n[_+2]/255*6.283,d[3*g+1]=.55+n[_+1]/255,d[3*g+2]=e[_+1]/2048}return{attributes:{anchor:new dt(d,3),kind:new dt(c,1),position:new dt(f,3),seed:new dt(h,3)},offsets:s}}function AC({quality:r,background:e,economy:t,roots:n,tips:i,light:s,formed:a,clockTime:c}){const u=Zr(),{shapeAmount:h}=pe.useContext(Hs),f=pe.useRef(null),{attributes:d,offsets:m}=pe.useMemo(()=>bC(r,n,i,s),[r,n,i,s]),g=pe.useRef(1),_=pe.useMemo(()=>({...u,clockTime:c,time:{value:0},zoom:{value:0},fade:{value:0},snow:{value:0}}),[u,c]);return _i(({size:M,gl:y},v)=>{if(!f.current)return;const E=xn.smoothstep(a.value,0,1)*(1-h.value),w=u.tParticles.value;let T=4,L=0;for(let N=0;N<4;++N)E*w[N]<=.001||(T=Math.min(N,T),L=N+1);if(f.current.visible=L>0,!L)return;g.current=xn.damp(g.current,t?.5:1,6,v);const R=m[L]-m[T],I=L===T+1?Math.round(R*g.current):R;f.current.geometry.setDrawRange(m[T],I),_.snow.value=xn.damp(_.snow.value,e==="snow"?1:0,6,v),_.time.value+=Math.min(.1,v)*u.tMotion.value,_.zoom.value=M.height*y.getPixelRatio()*1.2,_.fade.value=E*u.tDim.value}),Ve.jsxs("points",{ref:f,frustumCulled:!1,renderOrder:1.5,children:[Ve.jsx("bufferGeometry",{attributes:d},r.foliage),Ve.jsx("shaderMaterial",{uniforms:_,transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec3 seed,anchor;
        attribute float kind;
        uniform float time,clockTime,zoom,fade,tMotion,tPrism,snow;
        uniform vec4 tParticles;
        varying vec3 light;
        varying vec4 spin;
        void main(){
          float phase=6.283185*seed.x;
          float wave=sin(time*(1.1+seed.z)+phase*5.);
          float weight=tParticles[int(kind)];
          bool tip=kind<1.5 && gl_VertexID%4==0;
          vec3 p;
          float width,intensity;
          spin=vec4(1.,0.,1.,kind);
          if(kind<1.5) {
            float h=fract(seed.y-time*(.018+.018*seed.z));
            float a=phase+.13*sin(.52*time+phase);
            float r=h*9.+.4+3.9*seed.z+.27*wave;
            p=tip?position:vec3(sin(a)*r,11.-22.6*h,cos(a)*r);
            intensity=tip ? tMotion*smoothstep(.48+.21*kind,.995,wave)
                          : (.66+.3*tMotion*wave)*smoothstep(0.,.1,min(h,1.-h));
            width=tip?.48+.32*seed.z:.13+.3*seed.z;
            if(tip) {
              float sway=.022*sin(clockTime*anchor.y+anchor.x);
              p.xy+=vec2(.04*sin(clockTime*.6+anchor.z+sway),sway);
              if(kind>.5) {
                vec3 n=normalize(mat3(modelViewMatrix)*vec3(p.x,.45,p.z));
                float view=dot(n,vec3(-.52,.08,.85));
                float flash=sin(phase*5.+time*1.33+2.4*view);
                intensity=tMotion*smoothstep(.5,.99,flash)*smoothstep(-.21,.42,n.z);
                width+=.66+.33*tPrism;
              }
            }
          } else {
            bool ice=kind>2.5;
            float h=fract(seed.y+time*(.026+.026*seed.z)*(ice?.64:1.));
            float a=phase+.22*sin(.68*time+2.*phase);
            float r=h*7.4+2.15+4.1*seed.z;
            p=vec3(sin(a)*r+.5*wave,11.5-23.3*h,cos(a)*r);
            float angle=phase+(ice?.31*time:.79*wave+time*.43);
            spin.xy=vec2(cos(angle),sin(angle));
            spin.z=.36+.64*abs(cos(phase+.87*time));
            width=(.51+.48*seed.z)*(ice?1.02:.89);
            intensity=smoothstep(.0,.16,min(h,1.-h))*(.66+.34*tMotion);
            if(ice) {
              // Thin out every second crystal against the existing snow layer.
              intensity*=(.74+.21*tMotion*wave)*(gl_VertexID%2==0?1.-snow:1.);
            } else intensity*=.78;
          }
          vec4 mv=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*mv;
          float alpha=fade*weight*intensity;
          if(alpha<.004) gl_Position=vec4(2.,2.,2.,1.);
          gl_PointSize=clamp(width*zoom/-mv.z,2.,38.);
          light=vec3(seed.y,tip?1.:0.,alpha);
        }`,fragmentShader:`
        varying vec3 light;
        varying vec4 spin;
        uniform float tPrism;
        void main(){
          vec2 uv=gl_PointCoord*2.-1.;
          if(spin.w>1.5) {
            vec2 q=mat2(spin.x,spin.y,-spin.y,spin.x)*uv;
            if(spin.w<2.5) {
              // One petal with a notched lip, a soft fold and a tapered base.
              q.x/=spin.z;
              q.x+=.09*q.y*q.y;
              float notch=.28*(1.-smoothstep(0.,.26,abs(q.x)));
              float d=length(vec2(q.x*(1.52+.39*q.y),q.y+notch));
              float alpha=1.-smoothstep(.72,.94,d);
              vec3 color=mix(vec3(1.,.54,.72),vec3(1.,.91,.95),.48-.48*q.y);
              color*=.88+.12*smoothstep(-.17,.19,q.x);
              gl_FragColor=vec4(color,alpha*light.z);
            } else {
              // Fold the point into a 30-degree wedge and draw a stem with two barbs.
              q=abs(q);
              if(q.y>.57735*q.x) q=vec2(dot(q,vec2(.5,.866)),abs(dot(q,vec2(.866,-.5))));
              float branch=min(abs(q.x-q.y-.3),abs(q.x-q.y-.57))+.9*max(0.,q.y-.17);
              float d=min(q.y,branch);
              float alpha=(1.-smoothstep(.018,.126,d))*(1.-smoothstep(.72,.99,length(q)));
              gl_FragColor=vec4(mix(vec3(.95,1.,1.),vec3(.52,.84,1.),q.x),alpha*light.z);
            }
            return;
          }
          vec2 p=abs(uv);
          float r=length(p);
          if(r>=1.) discard;
          float core=1.-smoothstep(.08,.44-.26*light.y,r);
          float ray=light.y*(1.-smoothstep(.0,.1,min(p.x,p.y)))*(1.-r);
          float halo=(1.-r)*(1.-r);
          vec3 dust=mix(vec3(1.,.56,.055),vec3(1.,.87,.31),light.x);
          vec3 c=mix(dust,vec3(1.,.953,.78),.72*core+.25*ray);
          if(spin.w>.5) {
            vec3 prism=mix(vec3(.6,.87,1.),vec3(.94,.81,1.),light.x);
            c=mix(vec3(.89,.95,1.),prism,tPrism);
            c=mix(c,vec3(1.),core);
            if(light.y>.5) {
              ray=(1.-smoothstep(.005,.075,min(p.x,p.y)))*(1.-r);
              c=mix(c,vec3(1.),ray);
            }
          }
          gl_FragColor=vec4(c,light.z*min(1.,.46*halo+.83*core+.88*ray));
        }`})]})}const gu=12;function TC(r){const e=Gr(4242),t=new Int16Array(r*9),n=new Int16Array(r*9),i=new Int16Array(r*9),s=new Uint8Array(r*9);for(let c=0;c<r;++c){const u=Math.min(gu-1,Math.floor(gu*Math.pow(e(),.64))),h=(u+1)/gu,f=7+u,d=Math.floor(e()*f)*Is/f+u*2.4,m=e()*2-1,g=Math.pow(e(),.44),_=d+m*(1.32-.52*g)*Math.PI/f,M=Ba*h*(.09+.855*g)*(1-.115*m*m+.045*Math.sin(d*9)),y=gr/2-gr*h+(1-g)*2.85+Math.sin(d*3)*.24+.7*(e()-.5)+.33*m*m,v=c*9,E=Math.min(1,Math.max(0,(11.35-y)*.65));t[v]=Math.sin(_)*M*E*2048,t[v+1]=Math.min(11.1,y)*2048,t[v+2]=Math.cos(_)*M*E*2048;const w=e(),T=_+m*.7+(e()-.5)*2.2,L=(.28+e()*.52)*(.48+.52*Math.sqrt(h));n[v]=Math.sin(T)*L*32767,n[v+1]=(.85*w-.6+g*g*.34)*L*32767,n[v+2]=Math.cos(T)*L*32767;const R=e()*Is,I=e()*2-1,N=Math.cbrt(e())*26,V=Math.sqrt(1-I*I)*N;i[v]=Math.sin(R)*V*1024,i[v+1]=I*N*1024,i[v+2]=Math.cos(R)*V*1024,s[v]=(g*.6+w*.4)*255,s[v+1]=e()*255,s[v+2]=e()*255;for(let b=3;b<9;b++)t[v+b]=t[v+b-3],n[v+b]=n[v+b-3],i[v+b]=i[v+b-3],s[v+b]=s[v+b-3]}const a={position:new dt(t,3),shoot:new dt(n,3,!0),away:new dt(i,3),light:new dt(s,3,!0)};return{roots:t,tips:n,light:s,attributes:a}}function CC({state:r,quality:e,background:t,economy:n}){const{shapeAmount:i,pattern:s,progress:a,figureMix:c,turn:u}=pe.useContext(Hs),h=Zr(),f=pe.useMemo(()=>({...h,shapeAmount:i,pattern:s,progress:a,figureMix:c,turn:u,time:{value:0},formed:{value:0},width:{value:1},pixel:{value:1}}),[h,i,s,a,c,u]),{roots:d,tips:m,light:g,attributes:_}=pe.useMemo(()=>TC(e.foliage),[e.foliage]);return _i(({clock:M,gl:y,size:v},E)=>{f.time.value=M.elapsedTime,f.pixel.value=1/(v.height*y.getPixelRatio()),f.width.value=e.needle,f.formed.value=xn.damp(f.formed.value,r==="CHAOS"?0:1,3.1,Math.min(E,.1))}),Ve.jsxs(Ve.Fragment,{children:[Ve.jsxs("mesh",{frustumCulled:!1,children:[Ve.jsx("bufferGeometry",{attributes:_},e.foliage),Ve.jsx("shaderMaterial",{side:jn,uniforms:f,vertexShader:`
        attribute vec3 shoot, away, light;
        uniform float time, formed, width, pixel, shapeAmount, tMotion, tPrism;
        uniform vec3 tPine[4], tDust[4];
        uniform vec4 tFinish,tParticles;
        ${xl}
        varying vec3 tint;
        void main() {
          int idx=gl_VertexID%3;
          vec2 corner=idx==2?vec2(1.,0.):vec2(0.,float(idx)-.5);
          vec3 root=position*(1./2048.);
          vec3 tip=shoot;
          float phase=light.b*6.283;
          float wave=sin(time*(.55+light.g)+phase);
          // Damping approaches zero asymptotically. Snap the invisible tail
          // so a settled cloud can skip all the branch and material work.
          float f=smoothstep(.001,.999,formed);
          vec4 mv=vec4(0.,0.,0.,1.);
          if(shapeAmount<1.) {
            vec3 centre=mix(away*(1./1024.),root,f);
            centre.y+=wave*mix(.65,.022,f);
            centre.x+=sin(time*.6+centre.y)*(.04*f+.4*(1.-f));
            mv=modelViewMatrix*vec4(centre,1.);
          }
          vec3 targetTint=vec3(0.);
          float shimmer=0.;
          float ribbon=0.;
          float face=1.;
          float drift=0.;
          float textAmount=shapeAmount*(1.-figureMix);
          if(shapeAmount>0.) {
            drift=smoothstep(.93,1.,light.b);
            shimmer=.5+tMotion*.5*sin(time*(1.5+light.g*1.5)+phase);
            int id=gl_VertexID/3;
            vec4 point=readPattern(id,0);
            vec4 material=readPattern(id,1);
            ribbon=material.a;
            vec3 n=normalize(turn*(material.rgb*2.-1.)+vec3(.001));
            face=.68+.89*max(0.,dot(n,vec3(-.56,.61,.56)));
            face+=.18*pow(1.-abs(n.z),3.);
            vec3 target=patternPoint(point.xyz,time);
            target.xy+=.055*vec2(wave,2.*shimmer-1.);
            target+=drift*figureMix*(n*(1.75+.76*wave)+vec3(wave,shimmer-.5,light.g));
            mv.xyz=mix(mv.xyz,target,shapeAmount);
            if(textAmount>0.) {
              targetTint=material.rgb*(.75+.34*shimmer+.11*corner.x);
              targetTint+=vec3(1.,.88,.63)*smoothstep(.93,1.,shimmer)*point.w*.56;
            }
          }
          // Neighbouring facets grow out along the same branch. Keep a
          // non-zero radial vector even at the very tip of the tree.
          float crystal=tParticles.y*(1.-shapeAmount);
          vec3 branch=vec3(0.);
          float shell=0., row=0.;
          float needles=mix(f,figureMix,shapeAmount);
          if(tParticles.y>0. && needles>0.) {
            float h=(${gr/2}. - root.y)/${gr}.;
            vec3 radial=vec3(root.x,.01,root.z);
            float span=length(radial);
            radial/=span;
            branch=mat3(modelViewMatrix)*radial;
            shell=smoothstep(.62,1.02,span/max(.35,${Ba}.*h));
            row=${Is*gu}*h;
            float mid=1.-smoothstep(.73,1.01,span/(${Ba}.*clamp(h,.05,1.)));
            vec3 blade=radial*(.22+.40*light.g)-vec3(0.,.12+.35*mid,0.);
            tip=mix(tip,blade,crystal*f*(.26+.42*mid));
          }
          vec3 dir=mat3(modelViewMatrix)*tip;
          vec2 perp=normalize(vec2(-dir.y,dir.x)+vec2(.0001));
          float px=max(.001, -mv.z*pixel*.828);
          float w=0.;
          if(needles>0.) {
            w=max(px*1.25,width*(.66+light.g*.68));
            // Fill subpixel gaps without thickening scattered particles or figures.
            float cover=max(px*1.84,max(.285,width*1.45)*(.91+.26*light.g));
            w=mix(w,cover,crystal)*(1.-.49*shapeAmount*figureMix);
            mv.xyz+=dir*(corner.x*needles)*(1.-.48*shapeAmount);
          }
          if(needles<1.) {
            float speck=max(px*1.65,.028+.088*light.r);
            speck=mix(speck,max(px*2.05,.08+.105*shimmer),shapeAmount);
            w=mix(speck,w,needles);
            mv.xy+=vec2(perp.y,-perp.x)*speck*(corner.x-.5)*(1.-needles);
          }
          mv.xy+=perp*corner.y*w;
          gl_Position=projectionMatrix*mv;
          if(textAmount==1.) { tint=targetTint; return; }
          vec3 sparks=vec3(0.);
          if(f<1.) {
            sparks=mix(tDust[0],tDust[1],step(.62,light.g));
            sparks*=.68+.28*wave*tMotion+.18*corner.x;
            if(f==0. && shapeAmount==0.) { tint=sparks; return; }
          }
          float sun=light.r*light.r;
          vec3 pine=vec3(0.);
          if(max(tParticles.x,tParticles.y)<1.) {
            pine=mix(tPine[0],tPine[1],min(1.,sun*2.));
            pine=mix(pine,tPine[2],max(0.,sun*2.-1.));
            pine+=vec3(.18,.19,.14)*max(0.,light.g-.64);
            pine*=.56+corner.x*.8;
          }
          if(tParticles.x>0.) {
            // Preserve warm shadow at the bases and roll the tips into cream.
            float lit=clamp(.12+.7*sun+.18*light.g+.12*corner.x,0.,1.);
            vec3 gold=mix(tPine[0],tPine[1],min(1.,lit*2.));
            gold=mix(gold,tPine[2],max(0.,lit*2.-1.));
            gold*=.71+.31*corner.x+.06*light.g;
            float spark=smoothstep(.76,1.,light.b)*corner.x;
            gold=mix(gold,tPine[3],spark*(.26+.74*tMotion*smoothstep(.58,.99,wave)));
            pine=mix(pine,min(gold,tPine[3]),tParticles.x);
          }
          if(tParticles.y>0.) {
            // Share the broad reflection and shadows across each tier.
            // Only the brightest bevels get a narrow, view-dependent glint.
            vec3 axis=dir*inversesqrt(max(dot(dir,dir),.0001));
            float rim=1.-abs(branch.z);
            float band=smoothstep(.35,.95,dot(branch,vec3(-.66,.2,.72)));
            float cut=abs(dot(axis,vec3(-.49,.68,.54)));
            float plane=.16*smoothstep(.52,.91,cut);
            float silver=.19+.085*sun+.05*light.g+plane+.27*shell+.11*band+.17*corner.x+.21*corner.y;
            float shine=smoothstep(.965,1.,cut)*tMotion;
            vec3 glass=mix(tPine[0],tPine[1],smoothstep(.04,.7,silver));
            glass=mix(glass,tPine[2],smoothstep(.62,1.,silver));
            glass=mix(glass,tPine[3],min(1.,.75*shine+.31*corner.x));
            float back=1.-smoothstep(-.58,.26,branch.z);
            float tier=smoothstep(-.65,.78,sin(row-1.1+branch.x*1.8));
            float shade=1.08-.42*(1.-shell)-.51*back-.26*tier;
            glass=mix(vec3(.24,.30,.41),glass,clamp(shade,0.,1.));
            vec3 edgeTint=vec3(-.085,.012,.05)*rim*rim;
            if(tPrism>0.) {
              vec3 spectrum=mix(vec3(-.13,.09,.15),vec3(.08,-.08,.18),
                smoothstep(-.42,.38,axis.x));
              edgeTint+=spectrum*smoothstep(.68,.93,light.g)*smoothstep(.55,.96,1.-abs(axis.z));
            }
            pine=mix(pine,min(glass+edgeTint*tPrism,tPine[3]),tParticles.y);
          }
          // The direction of each shoot acts as a stable, inexpensive reflection axis.
          float reflection=max(0.,dot(dir,vec3(-.41,.36,.84))*1.2);
          reflection*=reflection;
          pine+=tPine[3]*tFinish.x*reflection*reflection*corner.x*tMotion;
          pine=mix(pine,min(pine,tPine[3]),tParticles.x);
          if(light.b>.964) pine=mix(pine,tPine[3],.64*corner.x+.13);
          tint=mix(sparks,pine,f);
          if(shapeAmount==0.) return;
          float lightLevel=face*depthLight(mv.xyz);
          vec3 evergreen=pine*lightLevel*(1.08+.4*shimmer);
          evergreen+=tDust[2]*drift*(.1+.9*shimmer);
          vec3 trim=tDust[3]*lightLevel*(.92+.24*corner.x);
          vec3 figure=mix(evergreen,trim,ribbon);
          // Bright needles need headroom on the illuminated faces of a figure.
          float luminous=tParticles.x+tParticles.y;
          if(luminous>0.) {
            float peak=max(figure.r,max(figure.g,figure.b));
            vec3 toned=figure/(1.+.7*max(0.,peak-.72));
            figure=mix(figure,min(toned,tPine[3]),luminous);
          }
          tint=mix(tint,figure,shapeAmount*figureMix);
          tint=mix(tint,targetTint,textAmount);
        }`,fragmentShader:"varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}"})]}),Ve.jsx(AC,{quality:e,background:t,economy:n,roots:d,tips:m,light:g,formed:f.formed,clockTime:f.time})]})}function RC(r,e=!1){const t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},c=r[0].morphTargetsRelative,u=new xt;let h=0;for(let f=0;f<r.length;++f){const d=r[f];let m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(d.attributes[g]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g])}if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;u.addGroup(h,g,f),h+=g}}if(t){let f=0;const d=[];for(let m=0;m<r.length;++m){const g=r[m].index;for(let _=0;_<g.count;++_)d.push(g.getX(_)+f);f+=r[m].attributes.position.count}u.setIndex(d)}for(const f in s){const d=Dv(s[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;u.setAttribute(f,d)}for(const f in a){const d=a[f][0].length;if(d===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[f]=[];for(let m=0;m<d;++m){const g=[];for(let M=0;M<a[f].length;++M)g.push(a[f][M][m]);const _=Dv(g);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;u.morphAttributes[f].push(_)}}return u}function Dv(r){let e,t,n,i=-1,s=0;for(let h=0;h<r.length;++h){const f=r[h];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=f.gpuType),i!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const a=new e(s),c=new dt(a,t,n);let u=0;for(let h=0;h<r.length;++h){const f=r[h];if(f.isInterleavedBufferAttribute){const d=u/t;for(let m=0,g=f.count;m<g;m++)for(let _=0;_<t;_++){const M=f.getComponent(m,_);c.setComponent(m+d,_,M)}}else a.set(f.array,u);u+=f.count*t}return i!==void 0&&(c.gpuType=i),c}const Uv=[{h:.28,angle:-.61,size:1.12},{h:.39,angle:2.45,size:1.23},{h:.51,angle:.85,size:1.34},{h:.58,angle:-2.22,size:1.3},{h:.68,angle:-.52,size:1.36},{h:.79,angle:3.03,size:1.48},{h:.88,angle:.71,size:1.48}].map(({h:r,angle:e,size:t},n)=>{const i=r*Ba+.92;return{angle:e,size:t,tree:new U(Math.sin(e)*i,(.5-r)*gr,Math.cos(e)*i),scatter:new U(Math.sin(e)*12,(3-n)*4.3,Math.cos(e)*10)}});function PC(){const r=[];function e(i,s){const a=new Float32Array(i.attributes.position.count).fill(s);i.setAttribute("ribbon",new dt(a,1)),r.push(i)}const t=(i,s,a,c,u=0)=>e(new qr(i,s,a).translate(0,c,0),u);t(1,.76,1,-.09),t(1.07,.2,1.07,.37);for(const[i,s]of[[.16,1.012],[1.012,.16]])t(i,.76,s,-.09,1),t(i*1.07,.21,s*1.07,.37,1);for(const i of[-1,1])e(new ml(.18,.043,6,18).scale(1,.58,1).rotateZ(i*.51).translate(i*.17,.6,0),1);t(.16,.14,.16,.56,1);const n=RC(r);for(const i of r)i.dispose();return n}function IC({state:r}){const{shapeAmount:e,pattern:t,progress:n,figureMix:i,turn:s}=pe.useContext(Hs),a=Zr(),c=pe.useMemo(()=>({...a,shapeAmount:e,pattern:t,progress:n,figureMix:i,turn:s,time:{value:0}}),[a,e,t,n,i,s]),u=pe.useRef(null),h=pe.useMemo(PC,[]);pe.useEffect(()=>()=>h.dispose(),[h]);const f=pe.useMemo(()=>new Ct,[]),d=pe.useRef(0);return _i(({clock:m},g)=>{const _=u.current;if(!_)return;const M=c.time.value=m.elapsedTime;d.current=xn.damp(d.current,r==="CHAOS"?0:1,3.1,Math.min(.1,g));const y=xn.smoothstep(d.current,0,1);Uv.forEach((v,E)=>{f.position.lerpVectors(v.scatter,v.tree,y),f.rotation.set(.18,v.angle+.25+Math.sin(M*.6+E)*(.7-.63*y),.14*Math.cos(M*.8+E*3)),f.scale.setScalar(v.size*(1-e.value*(1-.66*i.value))),f.updateMatrix(),_.setMatrixAt(E,f.matrix)}),_.instanceMatrix.needsUpdate=!0}),Ve.jsx("instancedMesh",{ref:u,args:[h,void 0,Uv.length],frustumCulled:!1,children:Ve.jsx("shaderMaterial",{uniforms:c,vertexShader:`
      uniform float shapeAmount,time;
      ${xl}
      attribute float ribbon;
      uniform vec3 tPaper[10];
      uniform vec4 tParticles;
      varying vec3 tint;
      void main() {
        vec3 n = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        float key = max(0., dot(n,normalize(vec3(-.5,.8,.7))));
        float shine = pow(max(0.,dot(n,normalize(vec3(-.3,.5,1.)))),16.);
        vec3 lid = tPaper[gl_InstanceID] * (position.y > .269 ? 1.18 : 1.);
        vec3 wrap=mix(tPaper[7],tPaper[9],step(.55,tPaper[gl_InstanceID].b));
        tint = mix(lid,wrap,ribbon)*(.53+.72*key);
        tint += tPaper[8]*shine*mix(.09,.65,ribbon);
        vec4 center=modelViewMatrix*instanceMatrix[3];
        if(shapeAmount>0.) {
          vec3 target=patternPoint(readPattern(${dp}+gl_InstanceID,0).xyz,time);
          center.xyz=mix(center.xyz,target,shapeAmount);
        }
        center.xyz+=mat3(modelViewMatrix)*mat3(instanceMatrix)*position;
        tint*=depthLight(center.xyz);
        tint=mix(tint,min(tint,vec3(1.,.907,.578)),tParticles.x);
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
        varying vec3 tint;
        void main(){
          gl_FragColor=vec4(tint,1.);
          #include <colorspace_fragment>
        }`})})}function LC(r){const e=Gr(321),t=new Float32Array(r*3),n=new Float32Array(r*3),i=new Float32Array(r*4),s=[];for(let d=0;d<r;d++){const m=.085+.9*Math.pow(e(),.7),g=e()*Is,_=Ba*m+.045,M=3*d;n[M]=Math.sin(g)*_,n[M+1]=gr*(.5-m),n[M+2]=Math.cos(g)*_,t[M]=e()*48-24,t[M+1]=e()*40-20,t[M+2]=e()*46-23;const y=d*4;i[y]=(.35+.47*e())*(.8+.2*m),i[y+1]=d%12===7?2:d%6===4?1:0,i[y+2]=e()*Is,i[y+1]===0&&s.push(d),i[y+1]===2&&(i[y+3]=d%24===7?0:1)}const a=Math.round((r+7)*.29)-4,c=Math.min(2.5,gr/Math.sqrt(r)),u=[],h=[];s.sort((d,m)=>i[m*4]-i[d*4]);for(const d of s)u.length<a&&u.every(g=>Math.hypot(n[d*3]-n[g*3],n[d*3+1]-n[g*3+1],n[d*3+2]-n[g*3+2])>=c)?u.push(d):h.push(d);u.push(...h.splice(0,a-u.length)),u.forEach((d,m)=>{i[d*4+3]=2+m%2});const f=[0,1,4];return h.forEach((d,m)=>{i[d*4+3]=f[m%3]}),{position:new dt(t,3),goal:new dt(n,3),details:new dt(i,4)}}function DC({state:r,quality:e}){const{shapeAmount:t,pattern:n,progress:i,figureMix:s,turn:a}=pe.useContext(Hs),c=pe.useMemo(()=>LC(e.elements),[e.elements]),u=Zr(),h=pe.useMemo(()=>({...u,shapeAmount:t,pattern:n,progress:i,figureMix:s,turn:a,formed:{value:0},zoom:{value:1},time:{value:0}}),[u,t,n,i,s,a]);return _i(({clock:f,gl:d,size:m},g)=>{h.formed.value=xn.damp(h.formed.value,r==="CHAOS"?0:1,3.1,Math.min(.1,g)),h.zoom.value=m.height*d.getPixelRatio()*1.207,h.time.value=f.elapsedTime}),Ve.jsxs("points",{frustumCulled:!1,children:[Ve.jsx("bufferGeometry",{attributes:c},e.elements),Ve.jsx("shaderMaterial",{uniforms:h,transparent:!0,vertexShader:`
      uniform float formed,zoom,time,shapeAmount;
      ${xl}
      attribute vec3 goal;
      attribute vec4 details;
      uniform vec3 tBalls[5],tGloss[6];
      uniform vec2 tIce,tFlecks;
      uniform float tMotion,tPrism;
      varying vec3 tint,shape,finish;
      void main(){
        float f=smoothstep(0.,1.,formed);
        vec4 mv=modelViewMatrix*vec4(mix(position,goal,f),1.);
        if (shapeAmount>0.) {
          vec3 target=patternPoint(readPattern(gl_VertexID*97+11,0).xyz,time);
          target.z+=.35;
          mv.xyz=mix(mv.xyz,target,shapeAmount);
        }
        gl_Position=projectionMatrix*mv;
        float itemScale = details.y == 1.0 ? 1.25 : (details.y == 2.0 ? tIce.y : 1.0);
        gl_PointSize=clamp(details.x*itemScale*zoom/-mv.z,2.,160.)*mix(1.,.73*figureMix,shapeAmount);
        if(shapeAmount*(1.-figureMix)>=.99) gl_Position=vec4(2.,2.,2.,1.);
        int slot=gl_VertexID%5;
        float dust=slot==1?tFlecks.x:(slot==3?tFlecks.y:0.);
        if(details.y==1.) dust=slot==1||slot==3?tFlecks.y:0.;
        if(details.y==2.) dust=0.;
        gl_PointSize*=1.+.86*dust;
        finish=vec3(float(slot),dust,.8+.2*tMotion*sin(time*1.62+details.z));
        tint=mix(tBalls[slot],tBalls[int(details.w)],tIce.x)*depthLight(mv.xyz);
        if(details.y==2.) tint=mix(tGloss[3],tBalls[1],details.w*tIce.x);
        float angle=details.z+sin(time*(.28+details.x)+details.z)*mix(1.85,.12,f);
        if(details.y==0.) angle+=tPrism*.64*modelViewMatrix[0].z;
        shape=vec3(cos(angle),sin(angle),details.y);
      }`,fragmentShader:`
      uniform vec3 tGloss[6];
      uniform vec4 tFinish,tParticles;
      uniform float tPrism;
      uniform vec2 tIce;
      varying vec3 tint,shape,finish;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        vec3 color;
        float alpha=1.;
        float sparkle=0.;
        vec3 goldTint=vec3(0.);
        // Former gold baubles become small emissive four-point glints.
        if(finish.y>0.) {
          vec2 q=abs(p);
          float arm=(1.-smoothstep(0.,.11,min(q.x,q.y)))*(1.-sqrt(r));
          float halo=1.-smoothstep(0.,.82,r);
          float core=1.-smoothstep(.004,.07,r);
          sparkle=clamp((arm+.23*halo*halo+.81*core)*finish.z,0.,1.);
          goldTint=mix(vec3(1.,.62,.11),vec3(1.,.94,.71),core);
          // Keep the solid ornament's original diameter while it fades away.
          p*=1.+.86*finish.y;
          r=dot(p,p);
          if(finish.y>.999 || r>1.) {
            if(finish.y*sparkle<.025) discard;
            gl_FragColor=vec4(goldTint,finish.y*sparkle);
            return;
          }
        }
        if(shape.z<.5){
          if(r>1.) discard;
          vec3 n=vec3(p,sqrt(1.-r));
          float light=max(0.,dot(n,vec3(-.38,-.63,.68)));
          float spec=max(0.,dot(n,vec3(-.33,-.49,.806)));
          float rim=r*r*r;
          // Keep the broad satin highlight dimmer than the emissive garland.
          float frost=tIce.x*smoothstep(.25,.7,tint.r);
          color=tint*(.41+.65*light-.09*frost);
          color+=tGloss[0]*(.19*rim+tFinish.z*pow(spec,tFinish.y)+.24*pow(spec,8.))*(1.-.64*frost);
          color+=tGloss[1]*smoothstep(.52,.91,p.y);
          if(tParticles.y>0.) {
            // Frosted silver alternates with pale, sharply cut crystal.
            vec3 silver=tint*(.62+.33*light)+.1*tGloss[0]*pow(spec,6.);
            if(finish.x!=1. && finish.x!=4.) {
              vec2 facet=mat2(shape.x,-shape.y,shape.y,shape.x)*p;
              // Octagonal crown, pale table and alternating pavilion facets.
              vec2 q=abs(facet);
              float oct=max(max(q.x,q.y),.7071*(q.x+q.y));
              if(oct>.96 && tParticles.y>.999) discard;
              float plane=.52+.25*step(q.x,q.y)+.18*step(.0,facet.x*facet.y);
              vec3 prism=tint*(plane+.14*n.z)+tGloss[0]*(.26*rim+.47*pow(spec,18.));
              if(tPrism>0.) {
                float bevel=smoothstep(.28,.36,oct)*(1.-smoothstep(.78,.89,oct));
                float side=step(.4142*max(q.x,q.y),min(q.x,q.y));
                float glint=smoothstep(.78,.96,spec);
                prism+=tPrism*bevel*((side-.5)*.27+glint*vec3(.11,.16,.22));
                prism+=tPrism*smoothstep(.79,.965,oct)*vec3(.13,.22,.28);
              }
              silver=mix(prism,tGloss[0],.55*(1.-smoothstep(.28,.36,oct)));
              alpha=mix(alpha,.78+.22*rim,tParticles.y);
            }
            color=mix(color,silver,tParticles.y);
          }
          if(tParticles.x>0.) {
            float gold=tParticles.x;
            float reflection=pow(spec,48.);
            if(finish.x==0. || finish.x==4.) {
              // Thin amber shell with a reflected arc on the far side.
              float arc=1.-smoothstep(.01,.14,abs(length(p-vec2(-.12,-.17))-.9));
              float edge=smoothstep(.56,1.,r);
              vec3 glass=tint*(.72+.28*p.y)+tGloss[0]*(.63*edge+.72*arc+.91*reflection);
              color=mix(color,glass,gold);
              alpha=mix(alpha,clamp(.38+.52*edge+.46*arc+reflection,.38,1.),gold);
            } else if(finish.x==2.) {
              color=mix(color,tint*(.67+.31*light)+.12*tGloss[0]*pow(spec,5.),gold);
            } else if(finish.x==3.) {
              float facet=step(abs(p.x),abs(p.y))*.24+step(0.,p.x*p.y)*.19;
              color=mix(color,tint*(.54+facet+.18*n.z)+tGloss[0]*reflection,gold);
            } else {
              color+=gold*tGloss[0]*(.16+.23*rim);
            }
          }
        } else {
          vec2 uv=mat2(shape.x,-shape.y,shape.y,shape.x)*p;
          if(shape.z<1.5) {
            if(max(abs(uv.x),abs(uv.y))>.69) {
              if(finish.y*sparkle<.025) discard;
              gl_FragColor=vec4(goldTint,finish.y*sparkle);
              return;
            }
            color=mix(mix(tint,tGloss[5],tFinish.w),tGloss[2],step(min(abs(uv.x),abs(uv.y)),.105));
            color*=.98-.25*uv.y;
          } else {
            if(abs(uv.x)>.245||abs(uv.y)>.95) discard;
            color=mix(tint,tGloss[4],step(.5,fract(uv.y*2.+uv.x)));
            color*=1.-uv.x*uv.x*7.;
          }
        }
        color=mix(color,goldTint,finish.y);
        alpha=mix(alpha,sparkle,finish.y);
        color=mix(color,min(color,vec3(1.,.956,.784)),tParticles.x);
        gl_FragColor=vec4(color,alpha);
      }`})]})}const vu=[[.43,-.04],[.71,.88],[.235,-.92],[.055,.9],[.91,-.28],[.33,2.16],[.83,-2.14],[.58,2.96],[.56,-1.48],[.48,1.4],[.12,-2.52],[.89,1.98],[.35,1.1],[.68,-2.85],[.82,-1.03],[.19,2.95]];function UC({photos:r,quality:e,sceneState:t,notify:n,dense:i}){const{shapeAmount:s,pattern:a,progress:c,figureMix:u,turn:h}=pe.useContext(Hs),[f,d]=pe.useState(),m=e.ornaments,[g,_]=pe.useState(0);pe.useEffect(()=>{if(r.length<=m)return;const V=setInterval(()=>{document.hidden||_(b=>b+1)},14e3);return()=>clearInterval(V)},[r,m]),pe.useEffect(()=>{let V=!1;async function b(){if(!r.length){d(void 0);return}const W=r.length-g%Math.ceil(r.length/m)*m,Y=r.slice(Math.max(0,W-m),W).reverse(),K=Math.ceil(Math.sqrt(Y.length)),ae=Math.min(384,Math.floor(e.atlas/K)),Z=document.createElement("canvas");Z.width=Z.height=ae*K;const ge=Z.getContext("2d");if(!ge)return;let k=0;for(const{blob:ne}of Y)try{const le=await Qy(ne);if(V)return;const De=k%K*ae,He=Math.floor(k/K)*ae,ie=Math.min(le.naturalWidth,le.naturalHeight);ge.fillStyle="#fff2d9",ge.fillRect(De,He,ae,ae),ge.drawImage(le,(le.naturalWidth-ie)/2,(le.naturalHeight-ie)/2,ie,ie,De+ae*.064,He+ae*.052,ae*.872,ae*.76),k++}catch{if(V)return;n("部分照片加载失败，暂用星星代替")}const se=new np(Z);se.colorSpace=Bn,se.flipY=!1,d({photos:r,texture:se,side:K,total:k})}const C=setTimeout(b,110);return()=>{V=!0,clearTimeout(C)}},[r,g,m,e.atlas,n]),pe.useEffect(()=>()=>f?.texture.dispose(),[f]);const M=pe.useMemo(()=>{const V=new np(Jy());return V.colorSpace=Bn,V.flipY=!1,V},[]);pe.useEffect(()=>()=>M.dispose(),[M]);const y=Zr(),v=pe.useMemo(()=>({time:{value:0},formed:{value:1}}),[]);_i(({clock:V},b)=>{v.time.value=V.elapsedTime,v.formed.value=xn.damp(v.formed.value,t==="CHAOS"?0:1,2.65,Math.min(b,.1))});const E=f?.photos===r,w=f&&r.length>f.photos.length&&f.photos.every((V,b)=>V.id===r[b].id),T=f&&(E||w)?Math.min(m,f.total):0,L=E?T:Math.min(m,r.length),R=Math.max(L,i?vu.length:12),I=[L,R,i].join("-"),N={...y,...v,shapeAmount:s,pattern:a,progress:c,figureMix:u,turn:h,imported:{value:L},count:{value:R},scale:{value:i?1.1:1.75*Math.min(1,Math.sqrt(32/R))}};return Ve.jsxs(Ve.Fragment,{children:[f&&T>0&&Ve.jsxs("instancedMesh",{args:[void 0,void 0,T],frustumCulled:!1,children:[Ve.jsx("planeGeometry",{args:[1,1.16]}),Ve.jsx("shaderMaterial",{side:jn,uniforms:{...N,starLayer:{value:0},sheet:{value:f.texture},cols:{value:f.side}},vertexShader:Nv,fragmentShader:`
          uniform sampler2D sheet; uniform float cols;
          uniform vec3 tFrame;
          varying vec2 coord; varying float light; flat varying int tile;
          void main() {
            vec2 local = vec2(gl_FrontFacing ? coord.x : 1.-coord.x, 1.-coord.y);
            int side=int(cols);
            vec2 cell=vec2(tile%side,tile/side);
            vec2 uv=.01+local*.98;
            gl_FragColor = texture2D(sheet, (cell+uv)/cols);
            // Match the atlas inset. Only recolour the paper outside the image.
            if(uv.x<.064 || uv.x>.936 || uv.y<.052 || uv.y>.812)
              gl_FragColor.rgb=tFrame;
            gl_FragColor.rgb*=light*light;
            #include <colorspace_fragment>
          }`})]},f.texture.uuid+I),R>L&&Ve.jsxs("instancedMesh",{args:[void 0,void 0,R-L],frustumCulled:!1,renderOrder:1,children:[Ve.jsx("planeGeometry",{}),Ve.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,side:jn,forceSinglePass:!0,uniforms:{...N,starLayer:{value:1},starStrip:{value:M}},vertexShader:Nv,fragmentShader:`
          uniform sampler2D starStrip;
          uniform vec3 tStars[5];
          uniform vec4 tFinish,tParticles;
          varying vec2 coord; varying float light; flat varying int tile;
          void main() {
            int cell=tile%${Og};
            vec2 uv=vec2((float(cell)+.005+.99*coord.x)/${Og}.,1.-coord.y);
            gl_FragColor=texture2D(starStrip,uv);
            vec3 base=gl_FragColor.rgb;
            float white=min(base.r,min(base.g,base.b));
            float level=max(base.r,max(base.g,base.b));
            vec3 dye=tStars[cell]*(level-white)+white;
            gl_FragColor.rgb=mix(base,dye,tFinish.w)*light;
            gl_FragColor.rgb=mix(gl_FragColor.rgb,min(gl_FragColor.rgb,vec3(1.,.9,.58)),tParticles.x);
            gl_FragColor.a*=min(1.,light)*(1.-.18*tParticles.x-.10*tParticles.y);
            #include <colorspace_fragment>
          }`})]},I)]})}const Nv=`
  varying vec2 coord; varying float light; flat varying int tile;
  uniform float time, formed, scale, count, shapeAmount, imported, starLayer, tMotion;
  const vec2 spots[${vu.length}]=vec2[](
    ${vu.map(([r,e])=>"vec2("+r+","+e+")").join(",")}
  );
  ${xl}
  mat2 rotation(float a) { float c=cos(a),s=sin(a); return mat2(c,s,-s,c); }
  float random(float i) { return fract(sin(i*45.764)*43758.5453); }
  void main(){
    // Instance IDs must be flat. Interpolation can turn 5 into 4.999999,
    // selecting another tint or crossing a row boundary in the photo atlas.
    tile=gl_InstanceID+int(starLayer*imported);
    float i=float(tile);
    coord=uv;
    vec2 spot=count<=${vu.length}. ? spots[int(i)] : vec2((i+.3)/count,i*2.4+.18);
    float y=7.-spot.x*17.5;
    float r=(11.-y)*.409+.65;
    float a=spot.y;
    vec3 base=vec3(sin(a)*r,y,cos(a)*r);
    vec3 scatter=vec3(random(i+1.),random(i+32.),random(i+61.));
    scatter=(scatter-.5)*vec3(32.,26.,30.);
    float phase=i*2.73;
    float sparkle=.5+.5*tMotion*sin(phase+time*(1.6+.8*random(i+5.)));
    vec4 mv=modelViewMatrix*vec4(mix(scatter,base,formed),1.);
    if(starLayer>.5) {
      float width=mix(3.4,1.54+.6*scale,formed)*(.79+.23*random(i+13.)+.13*sparkle);
      mv.xy+=rotation(.18*tMotion*sin(phase+time*.7))*position.xy*width;
    } else {
      vec3 p=position*mix(2.35,scale,formed);
      p.xy=rotation(sin(i*19.)*.24+.045*sin(time+i))*p.xy;
      p.yz=rotation(-.095)*p.yz;
      float yaw=sin(i+time*.45);
      float diff=atan(sin(a),cos(a))-yaw;
      p.zx=rotation(yaw+formed*diff)*p.zx;
      mv.xyz+=mat3(modelViewMatrix)*p;
    }
    if(shapeAmount>0.) {
      float n=min(imported,5.);
      float slot=i-(n-1.)*.5;
      float visible=1.-starLayer;
      if(imported>5.) {
        slot=mod(i+time*.3+2.5,imported)-2.5;
        visible*=1.-smoothstep(2.05,2.5,abs(slot));
      }
      vec3 center=(modelViewMatrix*vec4(0.,1.,0.,1.)).xyz;
      vec2 offset=rotation(.12*sin(i*7.4+time*.5))*position.xy;
      slot=clamp(slot,-2.5,2.5);
      vec3 card=center+vec3(slot*3.65,-11.45+.17*slot*slot+.085*sin(time+i),0.);
      card.xy+=offset*2.72*visible;
      vec3 pin=patternPoint(readPattern(${oh}+int(i),0).xyz,time);
      float size=clamp(6.6/sqrt(count),.34,1.57)*mix(1.,1.16+.19*sparkle,starLayer);
      // A small forward bias clears the tips of the needles while stars
      // on the far side are still occluded by the body of the figure.
      pin.z+=.48+.42*starLayer;
      pin.xy+=rotation(.17*sin(i*7.4+.5)+.042*sin(time+i))*position.xy*size;
      pin.y+=.043*sin(time*.85+i);
      mv.xyz=mix(mv.xyz,mix(card,pin,figureMix),shapeAmount);
    }
    light=depthLight(mv.xyz)*mix(1.,.78+.48*sparkle,starLayer);
    gl_Position=projectionMatrix*mv;
  }`;function NC({reset:r,motion:e,sceneState:t,onReady:n,quality:i,active:s,adjust:a,meter:c}){const u=pe.useRef(null),h=Hi(M=>M.camera),f=Hi(M=>M.size),d=pe.useRef({elapsed:0,count:0,warmup:2}),m=pe.useRef(!1),g=pe.useRef({x:0,y:0}),_=pe.useRef({elapsed:0,count:0});return pe.useLayoutEffect(()=>{const M=u.current;if(!M)return;const y=f.width/f.height,v=f.height<=540&&y>1,E=document.querySelector(".greeting")?.getBoundingClientRect().bottom??120,w=document.querySelector("footer")?.getBoundingClientRect().top??f.height-110,T=Math.min(w-27,f.height-E-24)*2-f.height,L=v?.81:Math.min(.64,Math.max(.34,T/f.height)),R=Math.max(26/L,23.5/y)/(2*Math.tan(Math.PI/8));M.minDistance=12,M.maxDistance=Math.max(125,R*2),M.enableDamping=!1,M.update(),M.target.set(0,1,0),h.position.set(0,1+R*.085,R),M.update(),M.enableDamping=!0,M.saveState(),g.current.x=g.current.y=0,m.current=!1},[f.width,f.height,h,r]),pe.useLayoutEffect(()=>{d.current={elapsed:0,count:0,warmup:2},_.current.elapsed=_.current.count=0},[i,s]),pe.useLayoutEffect(()=>{const M=requestAnimationFrame(n);return()=>cancelAnimationFrame(M)},[n]),_i((M,y)=>{const v=Math.min(.1,y),E=u.current;if(E&&!m.current){const L=g.current,R=t==="FORMED"||t==="CHAOS"?1:.34;L.x=xn.damp(L.x,e.current.x*R,11,v),L.y=xn.damp(L.y,e.current.y*R,11,v);const I=Math.abs(L.x)>.008,N=Math.abs(L.y)>.008;E.autoRotate=!I&&!N&&t==="FORMED",E.autoRotateSpeed=.42*v*60,I&&E.setAzimuthalAngle(E.getAzimuthalAngle()+L.x*v),N&&E.setPolarAngle(E.getPolarAngle()+L.y*v)}const w=_.current;w.elapsed+=y,w.count++,w.elapsed>=1&&(c.current&&(c.current.textContent=Math.round(w.count/w.elapsed)+" FPS"),w.elapsed=w.count=0);const T=d.current;if(T.warmup>0){T.warmup-=v;return}T.elapsed+=Math.min(y,.25),T.count++,(T.elapsed>=4||T.elapsed>=1.8&&T.count<30*T.elapsed)&&(a(T.count/T.elapsed),d.current={elapsed:0,count:0,warmup:1})}),Ve.jsx(iC,{ref:u,enablePan:!1,enableZoom:!0,autoRotateSpeed:.42,rotateSpeed:.58,dampingFactor:.12,minPolarAngle:.45,maxPolarAngle:Math.PI/1.7,onStart:()=>{m.current=!0},onEnd:()=>{m.current=!1}})}function FC(r){return window.addEventListener("resize",r),()=>window.removeEventListener("resize",r)}function VC({background:r,theme:e,...t}){const{quality:n,active:i,automatic:s,onSlow:a}=t,[c,u]=pe.useState(0),[h,f]=pe.useState(!1),d=pe.useSyncExternalStore(FC,()=>{const y=window.devicePixelRatio||1,v=e==="crystal"?Math.min(1.5,Math.sqrt(15e5/(window.innerWidth*window.innerHeight))):0;return Math.min(n.dpr,Math.max(y,v))}),m=Math.min(window.devicePixelRatio||1,n.bloom?1.35:1),g=s?Math.max(m,d-c):d,_=pe.useRef(0);function M(y){s&&(y<39&&e!=="classic"&&!h&&(f(!0),_.current=0,y>=30)||(y<35&&g>m?u(Math.min(d-m,c+.2)):y<30&&a(),_.current=y>54?_.current+1:0,_.current>=2&&(_.current=0,c>0?u(Math.max(0,c-.1)):h&&f(!1))))}return Ve.jsxs(j2,{camera:{position:[0,5,55],fov:45},frameloop:i?"always":"never",dpr:g,gl:{alpha:!0,antialias:!1,toneMapping:pp},children:[Ve.jsx(NC,{...t,adjust:M}),Ve.jsx(OC,{theme:e,economy:s&&h,background:r,...t}),Ve.jsx(yC,{background:r,quality:n})]})}function OC({theme:r,background:e,economy:t,...n}){const i=gC(r,n.quality,t),{sceneState:s,quality:a}=n,c=pC(s,n.notify,n.reset);return Ve.jsx(sy.Provider,{value:i,children:Ve.jsxs(Hs.Provider,{value:c,children:[Ve.jsx(CC,{state:s,quality:a,background:e,economy:t}),Ve.jsx(UC,{...n}),Ve.jsx(DC,{quality:a,state:s}),Ve.jsx(IC,{state:s}),Ve.jsx(MC,{quality:a,state:s}),Ve.jsx(EC,{state:s})]})})}export{VC as default};
