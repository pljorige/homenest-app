import{a as Be}from"./chunk-SPNHIRR7.js";import{a as Me,b as Ee,d as ke}from"./chunk-HPVAPVVS.js";import{d as ee,fa as be,la as Ae}from"./chunk-7SM5DTLV.js";var L=Uint8Array,Y=Uint16Array,Fe=Int32Array,me=new L([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ye=new L([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ie=new L([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ke=function(t,e){for(var r=new Y(31),n=0;n<31;++n)r[n]=e+=1<<t[n-1];for(var i=new Fe(r[30]),n=1;n<30;++n)for(var a=r[n];a<r[n+1];++a)i[a]=a-r[n]<<5|n;return{b:r,r:i}},je=Ke(me,2),$e=je.b,Se=je.r;$e[28]=258,Se[258]=28;var He=Ke(ye,0),at=He.b,Pe=He.r,Ce=new Y(32768);for(y=0;y<32768;++y)H=(y&43690)>>1|(y&21845)<<1,H=(H&52428)>>2|(H&13107)<<2,H=(H&61680)>>4|(H&3855)<<4,Ce[y]=((H&65280)>>8|(H&255)<<8)>>1;var H,y,$=function(t,e,r){for(var n=t.length,i=0,a=new Y(e);i<n;++i)t[i]&&++a[t[i]-1];var o=new Y(e);for(i=1;i<e;++i)o[i]=o[i-1]+a[i-1]<<1;var f;if(r){f=new Y(1<<e);var u=15-e;for(i=0;i<n;++i)if(t[i])for(var l=i<<4|t[i],s=e-t[i],h=o[t[i]-1]++<<s,c=h|(1<<s)-1;h<=c;++h)f[Ce[h]>>u]=l}else for(f=new Y(n),i=0;i<n;++i)t[i]&&(f[i]=Ce[o[t[i]-1]++]>>15-t[i]);return f},Q=new L(288);for(y=0;y<144;++y)Q[y]=8;var y;for(y=144;y<256;++y)Q[y]=9;var y;for(y=256;y<280;++y)Q[y]=7;var y;for(y=280;y<288;++y)Q[y]=8;var y,ue=new L(32);for(y=0;y<32;++y)ue[y]=5;var y,ot=$(Q,9,0),st=$(Q,9,1),ft=$(ue,5,0),lt=$(ue,5,1),Re=function(t){for(var e=t[0],r=1;r<t.length;++r)t[r]>e&&(e=t[r]);return e},K=function(t,e,r){var n=e/8|0;return(t[n]|t[n+1]<<8)>>(e&7)&r},Ue=function(t,e){var r=e/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(e&7)},Xe=function(t){return(t+7)/8|0},te=function(t,e,r){return(e==null||e<0)&&(e=0),(r==null||r>t.length)&&(r=t.length),new L(t.subarray(e,r))};var ht=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],w=function(t,e,r){var n=new Error(e||ht[t]);if(n.code=t,Error.captureStackTrace&&Error.captureStackTrace(n,w),!r)throw n;return n},ut=function(t,e,r,n){var i=t.length,a=n?n.length:0;if(!i||e.f&&!e.l)return r||new L(0);var o=!r,f=o||e.i!=2,u=e.i;o&&(r=new L(i*3));var l=function(se){var fe=r.length;if(se>fe){var ie=new L(Math.max(fe*2,se));ie.set(r),r=ie}},s=e.f||0,h=e.p||0,c=e.b||0,v=e.l,d=e.d,E=e.m,T=e.n,A=i*8;do{if(!v){s=K(t,h,1);var U=K(t,h+1,3);if(h+=3,U)if(U==1)v=st,d=lt,E=9,T=5;else if(U==2){var X=K(t,h,31)+257,I=K(t,h+10,15)+4,g=X+K(t,h+5,31)+1;h+=14;for(var p=new L(g),z=new L(19),O=0;O<I;++O)z[Ie[O]]=K(t,h+O*3,7);h+=I*3;for(var D=Re(z),M=(1<<D)-1,B=$(z,D,1),O=0;O<g;){var k=B[K(t,h,M)];h+=k&15;var m=k>>4;if(m<16)p[O++]=m;else{var R=0,N=0;for(m==16?(N=3+K(t,h,3),h+=2,R=p[O-1]):m==17?(N=3+K(t,h,7),h+=3):m==18&&(N=11+K(t,h,127),h+=7);N--;)p[O++]=R}}var _=p.subarray(0,X),S=p.subarray(X);E=Re(_),T=Re(S),v=$(_,E,1),d=$(S,T,1)}else w(1);else{var m=Xe(h)+4,b=t[m-4]|t[m-3]<<8,F=m+b;if(F>i){u&&w(0);break}f&&l(c+b),r.set(t.subarray(m,F),c),e.b=c+=b,e.p=h=F*8,e.f=s;continue}if(h>A){u&&w(0);break}}f&&l(c+131072);for(var W=(1<<E)-1,V=(1<<T)-1,Z=h;;Z=h){var R=v[Ue(t,h)&W],P=R>>4;if(h+=R&15,h>A){u&&w(0);break}if(R||w(2),P<256)r[c++]=P;else if(P==256){Z=h,v=null;break}else{var G=P-254;if(P>264){var O=P-257,x=me[O];G=K(t,h,(1<<x)-1)+$e[O],h+=x}var j=d[Ue(t,h)&V],re=j>>4;j||w(3),h+=j&15;var S=at[re];if(re>3){var x=ye[re];S+=Ue(t,h)&(1<<x)-1,h+=x}if(h>A){u&&w(0);break}f&&l(c+131072);var ne=c+G;if(c<S){var pe=a-S,de=Math.min(S,ne);for(pe+c<0&&w(3);c<de;++c)r[c]=n[pe+c]}for(;c<ne;++c)r[c]=r[c-S]}}e.l=v,e.p=Z,e.b=c,e.f=s,v&&(s=1,e.m=E,e.d=d,e.n=T)}while(!s);return c!=r.length&&o?te(r,0,c):r.subarray(0,c)},q=function(t,e,r){r<<=e&7;var n=e/8|0;t[n]|=r,t[n+1]|=r>>8},le=function(t,e,r){r<<=e&7;var n=e/8|0;t[n]|=r,t[n+1]|=r>>8,t[n+2]|=r>>16},Oe=function(t,e){for(var r=[],n=0;n<t.length;++n)t[n]&&r.push({s:n,f:t[n]});var i=r.length,a=r.slice();if(!i)return{t:J,l:0};if(i==1){var o=new L(r[0].s+1);return o[r[0].s]=1,{t:o,l:1}}r.sort(function(F,X){return F.f-X.f}),r.push({s:-1,f:25001});var f=r[0],u=r[1],l=0,s=1,h=2;for(r[0]={s:-1,f:f.f+u.f,l:f,r:u};s!=i-1;)f=r[r[l].f<r[h].f?l++:h++],u=r[l!=s&&r[l].f<r[h].f?l++:h++],r[s++]={s:-1,f:f.f+u.f,l:f,r:u};for(var c=a[0].s,n=1;n<i;++n)a[n].s>c&&(c=a[n].s);var v=new Y(c+1),d=De(r[s-1],v,0);if(d>e){var n=0,E=0,T=d-e,A=1<<T;for(a.sort(function(X,I){return v[I.s]-v[X.s]||X.f-I.f});n<i;++n){var U=a[n].s;if(v[U]>e)E+=A-(1<<d-v[U]),v[U]=e;else break}for(E>>=T;E>0;){var m=a[n].s;v[m]<e?E-=1<<e-v[m]++-1:++n}for(;n>=0&&E;--n){var b=a[n].s;v[b]==e&&(--v[b],++E)}d=e}return{t:new L(v),l:d}},De=function(t,e,r){return t.s==-1?Math.max(De(t.l,e,r+1),De(t.r,e,r+1)):e[t.s]=r},Ge=function(t){for(var e=t.length;e&&!t[--e];);for(var r=new Y(++e),n=0,i=t[0],a=1,o=function(u){r[n++]=u},f=1;f<=e;++f)if(t[f]==i&&f!=e)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=t[f]}return{c:r.subarray(0,n),n:e}},he=function(t,e){for(var r=0,n=0;n<e.length;++n)r+=t[n]*e[n];return r},_e=function(t,e,r){var n=r.length,i=Xe(e+2);t[i]=n&255,t[i+1]=n>>8,t[i+2]=t[i]^255,t[i+3]=t[i+1]^255;for(var a=0;a<n;++a)t[i+a+4]=r[a];return(i+4+n)*8},Ve=function(t,e,r,n,i,a,o,f,u,l,s){q(e,s++,r),++i[256];for(var h=Oe(i,15),c=h.t,v=h.l,d=Oe(a,15),E=d.t,T=d.l,A=Ge(c),U=A.c,m=A.n,b=Ge(E),F=b.c,X=b.n,I=new Y(19),g=0;g<U.length;++g)++I[U[g]&31];for(var g=0;g<F.length;++g)++I[F[g]&31];for(var p=Oe(I,7),z=p.t,O=p.l,D=19;D>4&&!z[Ie[D-1]];--D);var M=l+5<<3,B=he(i,Q)+he(a,ue)+o,k=he(i,c)+he(a,E)+o+14+3*D+he(I,z)+2*I[16]+3*I[17]+7*I[18];if(u>=0&&M<=B&&M<=k)return _e(e,s,t.subarray(u,u+l));var R,N,_,S;if(q(e,s,1+(k<B)),s+=2,k<B){R=$(c,v,0),N=c,_=$(E,T,0),S=E;var W=$(z,O,0);q(e,s,m-257),q(e,s+5,X-1),q(e,s+10,D-4),s+=14;for(var g=0;g<D;++g)q(e,s+3*g,z[Ie[g]]);s+=3*D;for(var V=[U,F],Z=0;Z<2;++Z)for(var P=V[Z],g=0;g<P.length;++g){var G=P[g]&31;q(e,s,W[G]),s+=z[G],G>15&&(q(e,s,P[g]>>5&127),s+=P[g]>>12)}}else R=ot,N=Q,_=ft,S=ue;for(var g=0;g<f;++g){var x=n[g];if(x>255){var G=x>>18&31;le(e,s,R[G+257]),s+=N[G+257],G>7&&(q(e,s,x>>23&31),s+=me[G]);var j=x&31;le(e,s,_[j]),s+=S[j],j>3&&(le(e,s,x>>5&8191),s+=ye[j])}else le(e,s,R[x]),s+=N[x]}return le(e,s,R[256]),s+N[256]},ct=new Fe([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),J=new L(0),vt=function(t,e,r,n,i,a){var o=a.z||t.length,f=new L(n+o+5*(1+Math.ceil(o/7e3))+i),u=f.subarray(n,f.length-i),l=a.l,s=(a.r||0)&7;if(e){s&&(u[0]=a.r>>3);for(var h=ct[e-1],c=h>>13,v=h&8191,d=(1<<r)-1,E=a.p||new Y(32768),T=a.h||new Y(d+1),A=Math.ceil(r/3),U=2*A,m=function(Le){return(t[Le]^t[Le+1]<<A^t[Le+2]<<U)&d},b=new Fe(25e3),F=new Y(288),X=new Y(32),I=0,g=0,p=a.i||0,z=0,O=a.w||0,D=0;p+2<o;++p){var M=m(p),B=p&32767,k=T[M];if(E[B]=k,T[M]=B,O<=p){var R=o-p;if((I>7e3||z>24576)&&(R>423||!l)){s=Ve(t,u,0,b,F,X,g,z,D,p-D,s),z=I=g=0,D=p;for(var N=0;N<286;++N)F[N]=0;for(var N=0;N<30;++N)X[N]=0}var _=2,S=0,W=v,V=B-k&32767;if(R>2&&M==m(p-V))for(var Z=Math.min(c,R)-1,P=Math.min(32767,p),G=Math.min(258,R);V<=P&&--W&&B!=k;){if(t[p+_]==t[p+_-V]){for(var x=0;x<G&&t[p+x]==t[p+x-V];++x);if(x>_){if(_=x,S=V,x>Z)break;for(var j=Math.min(V,x-2),re=0,N=0;N<j;++N){var ne=p-V+N&32767,pe=E[ne],de=ne-pe&32767;de>re&&(re=de,k=ne)}}}B=k,k=E[B],V+=B-k&32767}if(S){b[z++]=268435456|Se[_]<<18|Pe[S];var se=Se[_]&31,fe=Pe[S]&31;g+=me[se]+ye[fe],++F[257+se],++X[fe],O=p+_,++I}else b[z++]=t[p],++F[t[p]]}}for(p=Math.max(p,O);p<o;++p)b[z++]=t[p],++F[t[p]];s=Ve(t,u,l,b,F,X,g,z,D,p-D,s),l||(a.r=s&7|u[s/8|0]<<3,s-=7,a.h=T,a.p=E,a.i=p,a.w=O)}else{for(var p=a.w||0;p<o+l;p+=65535){var ie=p+65535;ie>=o&&(u[s/8|0]=l,ie=o),s=_e(u,s+1,t.subarray(p,ie))}a.i=o}return te(f,0,n+Xe(s)+i)},pt=function(){for(var t=new Int32Array(256),e=0;e<256;++e){for(var r=e,n=9;--n;)r=(r&1&&-306674912)^r>>>1;t[e]=r}return t}(),dt=function(){var t=-1;return{p:function(e){for(var r=t,n=0;n<e.length;++n)r=pt[r&255^e[n]]^r>>>8;t=r},d:function(){return~t}}};var Et=function(t,e,r,n,i){if(!i&&(i={l:1},e.dictionary)){var a=e.dictionary.subarray(-32768),o=new L(a.length+t.length);o.set(a),o.set(t,a.length),t=o,i.w=a.length}return vt(t,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+e.mem,r,n,i)},Tt=function(t,e){var r={};for(var n in t)r[n]=t[n];for(var n in e)r[n]=e[n];return r};var ae=function(t,e){return t[e]|t[e+1]<<8},oe=function(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0},xe=function(t,e){return oe(t,e)+oe(t,e+4)*4294967296},C=function(t,e,r){for(;r;++e)t[e]=r,r>>>=8};var gt=function(){function t(e,r){if(typeof e=="function"&&(r=e,e={}),this.ondata=r,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new L(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n,32768-n.length),this.s.i=32768-n.length}}return t.prototype.p=function(e,r){this.ondata(Et(e,this.o,0,0,this.s),r)},t.prototype.push=function(e,r){this.ondata||w(5),this.s.l&&w(4);var n=e.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var i=new L(n&-32768);i.set(this.b.subarray(0,this.s.z)),this.b=i}var a=this.b.length-this.s.z;this.b.set(e.subarray(0,a),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(a),32768),this.s.z=e.length-a+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=r&1,(this.s.z>this.s.w+8191||r)&&(this.p(this.b,r||!1),this.s.w=this.s.i,this.s.i-=2),r&&(this.s=this.o={},this.b=J)},t.prototype.flush=function(e){if(this.ondata||w(5),this.s.l&&w(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,e){var r=new L(6);r[0]=this.s.r>>3;var n=_e(r,this.s.r,J);this.s.r=0,this.ondata(r.subarray(0,n>>3),!1)}},t}();var mt=function(){function t(e,r){typeof e=="function"&&(r=e,e={}),this.ondata=r;var n=e&&e.dictionary&&e.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new L(32768),this.p=new L(0),n&&this.o.set(n)}return t.prototype.e=function(e){if(this.ondata||w(5),this.d&&w(4),!this.p.length)this.p=e;else if(e.length){var r=new L(this.p.length+e.length);r.set(this.p),r.set(e,this.p.length),this.p=r}},t.prototype.c=function(e){this.s.i=+(this.d=e||!1);var r=this.s.b,n=ut(this.p,this.s,this.o);this.ondata(te(n,r,this.s.b),this.d),this.o=te(n,this.s.b-32768),this.s.b=this.o.length,this.p=te(this.p,this.s.p/8|0),this.s.p&=7},t.prototype.push=function(e,r){this.e(e),this.c(r)},t}();var Ye=typeof TextEncoder<"u"&&new TextEncoder,ze=typeof TextDecoder<"u"&&new TextDecoder,yt=0;try{ze.decode(J,{stream:!0}),yt=1}catch{}var Nt=function(t){for(var e="",r=0;;){var n=t[r++],i=(n>127)+(n>223)+(n>239);if(r+i>t.length)return{s:e,r:te(t,r-1)};i?i==3?(n=((n&15)<<18|(t[r++]&63)<<12|(t[r++]&63)<<6|t[r++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?e+=String.fromCharCode((n&31)<<6|t[r++]&63):e+=String.fromCharCode((n&15)<<12|(t[r++]&63)<<6|t[r++]&63):e+=String.fromCharCode(n)}};function ce(t,e){if(e){for(var r=new L(t.length),n=0;n<t.length;++n)r[n]=t.charCodeAt(n);return r}if(Ye)return Ye.encode(t);for(var i=t.length,a=new L(t.length+(t.length>>1)),o=0,f=function(s){a[o++]=s},n=0;n<i;++n){if(o+5>a.length){var u=new L(o+8+(i-n<<1));u.set(a),a=u}var l=t.charCodeAt(n);l<128||e?f(l):l<2048?(f(192|l>>6),f(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|t.charCodeAt(++n)&1023,f(240|l>>18),f(128|l>>12&63),f(128|l>>6&63),f(128|l&63)):(f(224|l>>12),f(128|l>>6&63),f(128|l&63))}return te(a,0,o)}function Ne(t,e){if(e){for(var r="",n=0;n<t.length;n+=16384)r+=String.fromCharCode.apply(null,t.subarray(n,n+16384));return r}else{if(ze)return ze.decode(t);var i=Nt(t),a=i.s,r=i.r;return r.length&&w(8),a}}var wt=function(t){return t==1?3:t<6?2:t==9?1:0};var Lt=function(t,e,r,n,i,a,o){var f=i==4294967295,u=a==4294967295,l=o==4294967295,s=e+r,h=f+u+l;if(n&&h){for(;e+4<s;e+=4+ae(t,e+2))if(ae(t,e)==1)return[f?xe(t,e+4+8*u):i,u?xe(t,e+4):a,l?xe(t,e+4+8*(u+f)):o,1];n<2&&w(13)}return[i,a,o,0]},Te=function(t){var e=0;if(t)for(var r in t){var n=t[r].length;n>65535&&w(9),e+=n+4}return e},Ze=function(t,e,r,n,i,a,o,f){var u=n.length,l=r.extra,s=f&&f.length,h=Te(l);C(t,e,o!=null?33639248:67324752),e+=4,o!=null&&(t[e++]=20,t[e++]=r.os),t[e]=20,e+=2,t[e++]=r.flag<<1|(a<0&&8),t[e++]=i&&8,t[e++]=r.compression&255,t[e++]=r.compression>>8;var c=new Date(r.mtime==null?Date.now():r.mtime),v=c.getFullYear()-1980;if((v<0||v>119)&&w(10),C(t,e,v<<25|c.getMonth()+1<<21|c.getDate()<<16|c.getHours()<<11|c.getMinutes()<<5|c.getSeconds()>>1),e+=4,a!=-1&&(C(t,e,r.crc),C(t,e+4,a<0?-a-2:a),C(t,e+8,r.size)),C(t,e+12,u),C(t,e+14,h),e+=16,o!=null&&(C(t,e,s),C(t,e+6,r.attrs),C(t,e+10,o),e+=14),t.set(n,e),e+=u,h)for(var d in l){var E=l[d],T=E.length;C(t,e,+d),C(t,e+2,T),t.set(E,e+4),e+=4+T}return s&&(t.set(f,e),e+=s),e},At=function(t,e,r,n,i){C(t,e,101010256),C(t,e+8,r),C(t,e+10,r),C(t,e+12,n),C(t,e+16,i)},ge=function(){function t(e){this.filename=e,this.c=dt(),this.size=0,this.compression=0}return t.prototype.process=function(e,r){this.ondata(null,e,r)},t.prototype.push=function(e,r){this.ondata||w(5),this.c.p(e),this.size+=e.length,r&&(this.crc=this.c.d()),this.process(e,r||!1)},t}();var qe=function(){function t(e,r){var n=this;r||(r={}),ge.call(this,e),this.d=new gt(r,function(i,a){n.ondata(null,i,a)}),this.compression=8,this.flag=wt(r.level)}return t.prototype.process=function(e,r){try{this.d.push(e,r)}catch(n){this.ondata(n,null,r)}},t.prototype.push=function(e,r){ge.prototype.push.call(this,e,r)},t}();var We=function(){function t(e){this.ondata=e,this.u=[],this.d=1}return t.prototype.add=function(e){var r=this;if(this.ondata||w(5),this.d&2)this.ondata(w(4+(this.d&1)*8,0,1),null,!1);else{var n=ce(e.filename),i=n.length,a=e.comment,o=a&&ce(a),f=i!=e.filename.length||o&&a.length!=o.length,u=i+Te(e.extra)+30;i>65535&&this.ondata(w(11,0,1),null,!1);var l=new L(u);Ze(l,0,e,n,f,-1);var s=[l],h=function(){for(var T=0,A=s;T<A.length;T++){var U=A[T];r.ondata(null,U,!1)}s=[]},c=this.d;this.d=0;var v=this.u.length,d=Tt(e,{f:n,u:f,o,t:function(){e.terminate&&e.terminate()},r:function(){if(h(),c){var T=r.u[v+1];T?T.r():r.d=1}c=1}}),E=0;e.ondata=function(T,A,U){if(T)r.ondata(T,A,U),r.terminate();else if(E+=A.length,s.push(A),U){var m=new L(16);C(m,0,134695760),C(m,4,e.crc),C(m,8,E),C(m,12,e.size),s.push(m),d.c=E,d.b=u+E+16,d.crc=e.crc,d.size=e.size,c&&d.r(),c=1}else c&&h()},this.u.push(d)}},t.prototype.end=function(){var e=this;if(this.d&2){this.ondata(w(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},t.prototype.e=function(){for(var e=0,r=0,n=0,i=0,a=this.u;i<a.length;i++){var o=a[i];n+=46+o.f.length+Te(o.extra)+(o.o?o.o.length:0)}for(var f=new L(n+22),u=0,l=this.u;u<l.length;u++){var o=l[u];Ze(f,e,o,o.f,o.u,-o.c-2,r,o.o),e+=46+o.f.length+Te(o.extra)+(o.o?o.o.length:0),r+=o.b}At(f,e,this.u.length,n,r),this.ondata(null,f,!0),this.d=2},t.prototype.terminate=function(){for(var e=0,r=this.u;e<r.length;e++){var n=r[e];n.t()}this.d=2},t}();var Rt=function(){function t(){}return t.prototype.push=function(e,r){this.ondata(null,e,r)},t.compression=0,t}();var Je=function(){function t(){var e=this;this.i=new mt(function(r,n){e.ondata(null,r,n)})}return t.prototype.push=function(e,r){try{this.i.push(e,r)}catch(n){this.ondata(n,null,r)}},t.compression=8,t}();var Qe=function(){function t(e){this.onfile=e,this.k=[],this.o={0:Rt},this.p=J}return t.prototype.push=function(e,r){var n=this;if(this.onfile||w(5),this.p||w(4),this.c>0){var i=Math.min(this.c,e.length),a=e.subarray(0,i);if(this.c-=i,this.d?this.d.push(a,!this.c):this.k[0].push(a),e=e.subarray(i),e.length)return this.push(e,r)}else{var o=0,f=0,u=void 0,l=void 0;this.p.length?e.length?(l=new L(this.p.length+e.length),l.set(this.p),l.set(e,this.p.length)):l=this.p:l=e;for(var s=l.length,h=this.c,c=h&&this.d,v=function(){var A=oe(l,f);if(A==67324752){o=1,u=f,d.d=null,d.c=0;var U=ae(l,f+6),m=ae(l,f+8),b=U&2048,F=U&8,X=ae(l,f+26),I=ae(l,f+28);if(s>f+30+X+I){var g=[];d.k.unshift(g),o=2;var p=oe(l,f+18),z=oe(l,f+22),O=Ne(l.subarray(f+30,f+=30+X),!b),D=Lt(l,f,I,2,p,z,0),M=D[0],B=D[1],k=D[3];F&&(M=-1-k),f+=I,d.c=M;var R,N={name:O,compression:m,start:function(){if(N.ondata||w(5),!M)N.ondata(null,J,!0);else{var _=n.o[m];_||N.ondata(w(14,"unknown compression type "+m,1),null,!1),R=M<0?new _(O):new _(O,M,B),R.ondata=function(Z,P,G){N.ondata(Z,P,G)};for(var S=0,W=g;S<W.length;S++){var V=W[S];R.push(V,!1)}n.k[0]==g&&n.c?n.d=R:R.push(J,!0)}},terminate:function(){R&&R.terminate&&R.terminate()}};M>=0&&(N.size=M,N.originalSize=B),d.onfile(N)}return"break"}else if(h){if(A==134695760)return u=f+=12+(h==-2&&8),o=3,d.c=0,"break";if(A==33639248)return u=f-=4,o=3,d.c=0,"break"}},d=this;f<s-4;++f){var E=v();if(E==="break")break}if(this.p=J,h<0){var T=o?l.subarray(0,u-12-(h==-2&&8)-(oe(l,u-16)==134695760&&4)):l.subarray(0,f);c?c.push(T,!!o):this.k[+(o==2)].push(T)}if(o&2)return this.push(l.subarray(f),r);this.p=l.subarray(f)}r&&(this.c&&w(13),this.p=null)},t.prototype.register=function(e){this.o[e.compression]=e},t}();var Ut=[`
  CREATE TABLE template (
    id            TEXT PRIMARY KEY,
    name          TEXT NOT NULL UNIQUE,
    icon          TEXT,
    color         TEXT,
    created_date  TEXT NOT NULL,
    updated_date  TEXT NOT NULL
  );

  CREATE TABLE template_field (
    id            TEXT PRIMARY KEY,
    template_id   TEXT NOT NULL REFERENCES template(id) ON DELETE CASCADE,
    field_name    TEXT NOT NULL,
    field_type    TEXT NOT NULL,
    is_required   INTEGER NOT NULL DEFAULT 0,
    display_order INTEGER NOT NULL DEFAULT 0,
    UNIQUE (template_id, field_name)
  );

  CREATE TABLE template_field_option (
    id            TEXT PRIMARY KEY,
    field_id      TEXT NOT NULL REFERENCES template_field(id) ON DELETE CASCADE,
    option_value  TEXT NOT NULL,
    display_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE node (
    id            TEXT PRIMARY KEY,
    parent_id     TEXT REFERENCES node(id) ON DELETE CASCADE,
    node_type     TEXT NOT NULL CHECK (node_type IN ('CONTAINER', 'ITEM')),
    name          TEXT NOT NULL DEFAULT '',
    description   TEXT,
    icon          TEXT,
    color         TEXT,
    category      TEXT,
    display_order INTEGER NOT NULL DEFAULT 0,
    template_id   TEXT REFERENCES template(id) ON DELETE SET NULL,
    deleted       INTEGER NOT NULL DEFAULT 0,
    archived      INTEGER NOT NULL DEFAULT 0,
    needs_details INTEGER NOT NULL DEFAULT 0, -- quick-capture items awaiting a name/details
    created_date  TEXT NOT NULL,
    updated_date  TEXT NOT NULL
  );
  CREATE INDEX idx_node_parent   ON node(parent_id, display_order);
  CREATE INDEX idx_node_template ON node(template_id);
  CREATE INDEX idx_node_inbox    ON node(needs_details) WHERE needs_details = 1;

  CREATE TABLE tag (
    id     TEXT PRIMARY KEY,
    name   TEXT NOT NULL UNIQUE COLLATE NOCASE,
    color  TEXT
  );

  CREATE TABLE node_tag (
    node_id TEXT NOT NULL REFERENCES node(id) ON DELETE CASCADE,
    tag_id  TEXT NOT NULL REFERENCES tag(id)  ON DELETE CASCADE,
    PRIMARY KEY (node_id, tag_id)
  );
  CREATE INDEX idx_node_tag_tag ON node_tag(tag_id);

  CREATE TABLE item_field_value (
    id            TEXT PRIMARY KEY,
    node_id       TEXT NOT NULL REFERENCES node(id) ON DELETE CASCADE,
    field_id      TEXT NOT NULL REFERENCES template_field(id) ON DELETE CASCADE,
    value_text    TEXT,
    value_number  REAL,
    value_boolean INTEGER,
    value_date    TEXT,
    UNIQUE (node_id, field_id)
  );

  CREATE TABLE node_photo (
    id            TEXT PRIMARY KEY,
    node_id       TEXT NOT NULL REFERENCES node(id) ON DELETE CASCADE,
    photo_path    TEXT NOT NULL,              -- file-store key of the (resized) full image
    thumb_path    TEXT,                       -- file-store key of the ~400px thumbnail
    mime_type     TEXT NOT NULL DEFAULT 'image/jpeg',
    width         INTEGER,
    height        INTEGER,
    size_bytes    INTEGER,
    description   TEXT,
    is_primary    INTEGER NOT NULL DEFAULT 0,
    created_date  TEXT NOT NULL
  );
  CREATE INDEX idx_photo_node ON node_photo(node_id);

  CREATE TABLE photo_region (
    id             TEXT PRIMARY KEY,
    photo_id       TEXT NOT NULL REFERENCES node_photo(id) ON DELETE CASCADE,
    linked_node_id TEXT NOT NULL REFERENCES node(id) ON DELETE CASCADE,
    name           TEXT NOT NULL,
    shape          TEXT NOT NULL DEFAULT 'RECTANGLE',
    x              REAL NOT NULL,
    y              REAL NOT NULL,
    width          REAL NOT NULL,
    height         REAL NOT NULL,
    rotation       REAL NOT NULL DEFAULT 0,
    color          TEXT NOT NULL DEFAULT '#3b82f6',
    opacity        REAL NOT NULL DEFAULT 0.4,
    z_index        INTEGER NOT NULL DEFAULT 1,
    label_position TEXT NOT NULL DEFAULT 'TOP',
    visible        INTEGER NOT NULL DEFAULT 1
  );
  CREATE INDEX idx_region_photo ON photo_region(photo_id);

  CREATE TABLE node_document (
    id            TEXT PRIMARY KEY,
    node_id       TEXT NOT NULL REFERENCES node(id) ON DELETE CASCADE,
    doc_path      TEXT NOT NULL,
    doc_name      TEXT NOT NULL,
    doc_type      TEXT,                       -- MIME type, e.g. application/pdf
    size_bytes    INTEGER,
    created_date  TEXT NOT NULL
  );
  CREATE INDEX idx_document_node ON node_document(node_id);

  CREATE TABLE reminder (
    id             TEXT PRIMARY KEY,
    node_id        TEXT NOT NULL REFERENCES node(id) ON DELETE CASCADE,
    field_id       TEXT REFERENCES template_field(id) ON DELETE SET NULL,
    title          TEXT NOT NULL,
    reminder_date  TEXT NOT NULL,
    recurrence     TEXT NOT NULL DEFAULT 'NONE',
    is_completed   INTEGER NOT NULL DEFAULT 0,
    completed_date TEXT,
    notes          TEXT,
    created_date   TEXT NOT NULL
  );
  CREATE INDEX idx_reminder_due ON reminder(is_completed, reminder_date);

  CREATE TABLE favorite (
    id           TEXT PRIMARY KEY,
    node_id      TEXT NOT NULL UNIQUE REFERENCES node(id) ON DELETE CASCADE,
    created_date TEXT NOT NULL
  );

  CREATE TABLE settings (
    key          TEXT PRIMARY KEY,
    value        TEXT NOT NULL,
    updated_date TEXT NOT NULL
  );

  CREATE TABLE audit_log (
    id           TEXT PRIMARY KEY,
    action       TEXT NOT NULL,
    details      TEXT,
    created_date TEXT NOT NULL
  );

  -- Full-text search over node name/description/category ("Where is my\u2026?")
  CREATE VIRTUAL TABLE node_fts USING fts5(
    name, description, category,
    content = 'node', content_rowid = 'rowid',
    tokenize = 'unicode61 remove_diacritics 2', prefix = '2 3'
  );
  CREATE TRIGGER node_fts_ai AFTER INSERT ON node BEGIN
    INSERT INTO node_fts(rowid, name, description, category)
    VALUES (new.rowid, new.name, new.description, new.category);
  END;
  CREATE TRIGGER node_fts_ad AFTER DELETE ON node BEGIN
    INSERT INTO node_fts(node_fts, rowid, name, description, category)
    VALUES ('delete', old.rowid, old.name, old.description, old.category);
  END;
  CREATE TRIGGER node_fts_au AFTER UPDATE OF name, description, category ON node BEGIN
    INSERT INTO node_fts(node_fts, rowid, name, description, category)
    VALUES ('delete', old.rowid, old.name, old.description, old.category);
    INSERT INTO node_fts(rowid, name, description, category)
    VALUES (new.rowid, new.name, new.description, new.category);
  END;
  `],ve=Ut.length;var et="homenest-backup",tt=1,Ot="0.2.0-local",xt={},It={template:"templates",template_field:"templates",template_field_option:"templates",tag:"tags",node:"nodes",node_tag:"nodes",item_field_value:"nodes",node_photo:"nodes",photo_region:"nodes",node_document:"nodes",favorite:"nodes",reminder:"reminders",settings:"settings"},we="files/";function rt(t){return ee(this,null,function*(){let e=new Uint8Array(yield crypto.subtle.digest("SHA-256",t));return Array.from(e,r=>r.toString(16).padStart(2,"0")).join("")})}function St(t){let e=(t.node??[]).filter(r=>!r.deleted);return{places:e.filter(r=>!r.parent_id&&String(r.category??"").toLowerCase()==="place").length,nodes:e.length,photos:(t.node_photo??[]).length,documents:(t.node_document??[]).length}}function nt(t){let e=new Set;for(let r of t.node_photo??[])r.photo_path&&e.add(String(r.photo_path)),r.thumb_path&&e.add(String(r.thumb_path));for(let r of t.node_document??[])r.doc_path&&e.add(String(r.doc_path));return e}var it=class t{db=Ae(Me);files=Ae(Be);createBackup(){return ee(this,null,function*(){let e=yield this.db.dumpTables(),r=[...nt(e)],n=new Set(yield this.db.listFiles()),i=r.filter(v=>n.has(v)),a=ce(JSON.stringify({tables:e})),o={format:et,formatVersion:tt,schemaVersion:ve,appVersion:Ot,createdDate:new Date().toISOString(),dataSha256:yield rt(a),files:i,counts:St(e)},f=[],u,l,s=new Promise(v=>l=v),h=new We((v,d,E)=>{v?u=v:f.push(d),(v||E)&&l()}),c=(v,d,E)=>{let T=E?new qe(v,{level:6}):new ge(v);h.add(T),T.push(d,!0)};c("manifest.json",ce(JSON.stringify(o,null,2)),!0),c("data.json",a,!0);for(let v of i)c(we+v,new Uint8Array(yield this.db.getFile(v)),!1);if(h.end(),yield s,u)throw u;return new Blob(f,{type:"application/zip"})})}validateBackup(e){return ee(this,null,function*(){let r={valid:!1,errors:[],warnings:[],totalPlaces:0,totalNodes:0,totalPhotos:0,totalDocuments:0,appVersion:"",createdDate:"",checksum:""},n;try{n=yield this.readZip(e,!1)}catch(a){return r.errors.push(`This file isn't a readable ZIP backup (${a.message}).`),r}let i=yield this.check(n);if(r.errors.push(...i.errors),r.warnings.push(...i.warnings),n.manifest){let a=n.manifest;Object.assign(r,{appVersion:a.appVersion,createdDate:a.createdDate,checksum:a.dataSha256,totalPlaces:a.counts?.places??0,totalNodes:a.counts?.nodes??0,totalPhotos:a.counts?.photos??0,totalDocuments:a.counts?.documents??0})}return r.valid=r.errors.length===0,r})}restoreBackup(e,r){return ee(this,null,function*(){let n=r.toUpperCase();if(!["OVERWRITE","MERGE","SKIP"].includes(n))throw new Ee(`Unknown restore strategy: ${r}`);let i;try{i=yield this.readZip(e,!0)}catch(a){throw new Ee(`This file isn't a readable ZIP backup (${a.message}).`)}try{let a=yield this.check(i);if(a.errors.length)throw new Ee(a.errors.join(" "));let o=yield this.db.importTables(a.tables,n);return yield this.db.batch([ke("RESTORE_BACKUP",`Restored backup from ${i.manifest.createdDate} (${n})`)]),n==="OVERWRITE"&&(yield this.files.collectGarbage({includeRecent:!0})),this.toResults(o,a.warnings)}catch(a){throw yield this.files.collectGarbage().catch(()=>{}),a}})}readZip(e,r){return ee(this,null,function*(){let n={fileNames:[],corruptFiles:[]},i=[],a=0,o,f=new Qe(l=>{let s=l.name,h=s.startsWith(we);if(h&&n.fileNames.push(s.slice(we.length)),h&&!r||!h&&s!=="manifest.json"&&s!=="data.json")return;let c=[];a++,l.ondata=(v,d,E)=>{if(v){o=v,a--;return}if(c.push(d),!E)return;a--;let T=Ct(c);if(s==="manifest.json")try{n.manifest=JSON.parse(Ne(T))}catch{o=new Error("manifest.json is not valid JSON")}else if(s==="data.json")n.dataBytes=T;else{let A=s.slice(we.length),U=A.split(".").pop()??"bin";i.push(this.db.putFile(T.slice().buffer,U).then(m=>{m.key!==A&&n.corruptFiles.push(A)}).catch(m=>{o=m}))}},l.start()});f.register(Je);let u=e.stream().getReader();for(;;){let{value:l,done:s}=yield u.read();if(f.push(l??new Uint8Array(0),s),o)throw o;if(s)break;i.length>=8&&(yield Promise.all(i.splice(0)))}if(yield Promise.all(i),o)throw o;if(a>0)throw new Error("the file ends unexpectedly (incomplete download?)");return n})}check(e){return ee(this,null,function*(){let r=[],n=[],i=e.manifest;if(!i)return{errors:["Missing manifest.json: this is not a HomeNest backup."],warnings:n};if(i.format!==et)return{errors:[i.backupVersion!==void 0?`This backup was made by the old server version and can't be restored here. Use "Import from server" while the server is still running.`:"This is not a HomeNest backup."],warnings:n};if(i.formatVersion>tt||i.schemaVersion>ve)return{errors:["This backup was made by a newer version of HomeNest. Update the app, then try again."],warnings:n};if(!e.dataBytes)return{errors:["Missing data.json: the backup is incomplete."],warnings:n};if((yield rt(e.dataBytes))!==i.dataSha256)return{errors:["The backup data is damaged (checksum mismatch)."],warnings:n};let a;try{a=JSON.parse(Ne(e.dataBytes)).tables??{}}catch{return{errors:["data.json is not valid JSON."],warnings:n}}for(let s=i.schemaVersion;s<ve;s++){let h=xt[s];h&&(a=h(a))}i.schemaVersion<ve&&n.push("This backup is from an older version; it will be upgraded automatically.");let o=new Set(e.fileNames),f=i.files.filter(s=>!o.has(s));f.length&&r.push(`${f.length} photo/document file(s) listed in the backup are missing from it.`),e.corruptFiles.length&&r.push(`${e.corruptFiles.length} photo/document file(s) in the backup are damaged.`);let u=new Set(yield this.db.listFiles()),l=[...nt(a)].filter(s=>!o.has(s)&&!u.has(s));return l.length&&n.push(`${l.length} photo/document file(s) weren't included when this backup was made; those will show as missing.`),{errors:r,warnings:n,tables:a}})}toResults(e,r){let n=new Map;for(let[a,o]of Object.entries(e)){let f=It[a];if(!f)continue;let u=n.get(f)??{providerId:f,itemsImported:0,itemsSkipped:0,itemsMerged:0,errors:[]};u.itemsImported+=o.imported,u.itemsSkipped+=o.skipped,u.itemsMerged+=o.merged,o.dropped&&u.errors.push(`${o.dropped} ${a.replace(/_/g," ")} row(s) dropped: they referred to data that doesn't exist.`),n.set(f,u)}let i=[...n.values()];return r.length&&i[0]&&i[0].errors.push(...r),i}static \u0275fac=function(r){return new(r||t)};static \u0275prov=be({token:t,factory:t.\u0275fac,providedIn:"root"})};function Ct(t){if(t.length===1)return t[0];let e=new Uint8Array(t.reduce((n,i)=>n+i.length,0)),r=0;for(let n of t)e.set(n,r),r+=n.length;return e}export{et as a,tt as b,Ot as c,xt as d,it as e};
