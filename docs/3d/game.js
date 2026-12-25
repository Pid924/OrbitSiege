var zf=Object.defineProperty;var Hf=(s,e,t)=>e in s?zf(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var ql=(s,e,t)=>Hf(s,typeof e!="symbol"?e+"":e,t);var vi=Math.PI,wt=Math.PI*2,dn=1/0,Gf=.7853981256484985,Vf=3774894707930798e-23,Wf=26951514290790595e-31,Xf=1.2732395447351628;function jh(s,e){return s+s*e*(((((15896230157654656e-26*e-25050747762857807e-24)*e+27557313621385722e-22)*e-.0001984126982958954)*e+.008333333333322118)*e-.1666666666666663)}function Qh(s){return 1-.5*s+s*s*(((((-11358536521387682e-27*s+2087570084197473e-24)*s-2755731417929674e-22)*s+24801587288851704e-21)*s-.0013888888888873056)*s+.041666666666666595)}function eu(s){let e=Math.floor(s*Xf),t=e-8*Math.floor(e/8);return t&1&&(t+=1,e+=1),t&=7,[s-e*Gf-e*Vf-e*Wf,t]}function gn(s){let e=1;s<0&&(s=-s,e=-1);let[t,n]=eu(s);n>3&&(e=-e,n-=4);let i=t*t,r=n===1||n===2?Qh(i):jh(t,i);return e*r}function _n(s){s<0&&(s=-s);let[e,t]=eu(s),n=1;t>3&&(t-=4,n=-n),t>1&&(n=-n);let i=e*e,r=t===1||t===2?jh(e,i):Qh(i);return n*r}var Kh=6123233995736766e-32;function qf(s){let e=1;s<0&&(e=-1,s=-s);let t,n=0;s>2.414213562373095?(t=vi/2,n=1,s=-1/s):s<=.66?t=0:(t=vi/4,n=2,s=(s-1)/(s+1));let i=s*s,r=(((-.8750608600031904*i-16.157537187333652)*i-75.00855792314705)*i-122.88666844901361)*i-64.85021904942025,a=((((i+24.858464901423062)*i+165.02700983169885)*i+432.88106049129027)*i+485.3903996359137)*i+194.5506571482614,o=s*(i*r/a)+s;return n===2?o+=.5*Kh:n===1&&(o+=Kh),e*(t+o)}function Mi(s,e){if(e===0)return s>0?vi/2:s<0?-vi/2:0;let t=qf(s/e);return e>0?t:s>=0?t+vi:t-vi}var Xe=class s{constructor(e=0,t=0){this.x=e,this.y=t}static fromAngle(e){return new s(_n(e),gn(e))}clone(){return new s(this.x,this.y)}add(e){return new s(this.x+e.x,this.y+e.y)}sub(e){return new s(this.x-e.x,this.y-e.y)}mul(e){return new s(this.x*e,this.y*e)}neg(){return new s(-this.x,-this.y)}dot(e){return this.x*e.x+this.y*e.y}lenSq(){return this.x*this.x+this.y*this.y}len(){return Math.sqrt(this.x*this.x+this.y*this.y)}norm(){let e=this.len();return e>0?new s(this.x/e,this.y/e):new s(0,0)}dist(e){let t=this.x-e.x,n=this.y-e.y;return Math.sqrt(t*t+n*n)}distSq(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}rotated(e){let t=_n(e),n=gn(e);return new s(this.x*t-this.y*n,this.x*n+this.y*t)}angle(){return Mi(this.y,this.x)}angleTo(e){return Mi(this.x*e.y-this.y*e.x,this.x*e.x+this.y*e.y)}lerp(e,t){return new s(this.x+(e.x-this.x)*t,this.y+(e.y-this.y)*t)}limitLength(e){let t=this.len();return t>e&&t>0?this.mul(e/t):this.clone()}equals(e){return this.x===e.x&&this.y===e.y}clampTo(e,t){return new s(qe(this.x,e.x,t.x),qe(this.y,e.y,t.y))}},py=new Xe(0,-1),ve=class s{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}static from(e){return new s(Number(e[0]),Number(e[1]),Number(e[2]))}arr(){return[this.x,this.y,this.z]}clone(){return new s(this.x,this.y,this.z)}add(e){return new s(this.x+e.x,this.y+e.y,this.z+e.z)}sub(e){return new s(this.x-e.x,this.y-e.y,this.z-e.z)}mul(e){return new s(this.x*e,this.y*e,this.z*e)}neg(){return new s(-this.x,-this.y,-this.z)}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}cross(e){return new s(this.y*e.z-this.z*e.y,this.z*e.x-this.x*e.z,this.x*e.y-this.y*e.x)}lenSq(){return this.x*this.x+this.y*this.y+this.z*this.z}len(){return Math.sqrt(this.lenSq())}norm(){let e=this.len();return e>0?new s(this.x/e,this.y/e,this.z/e):new s}dist(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return Math.sqrt(t*t+n*n+i*i)}distSq(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}lerp(e,t){return new s(this.x+(e.x-this.x)*t,this.y+(e.y-this.y)*t,this.z+(e.z-this.z)*t)}limitLength(e){let t=this.len();return t>e&&t>0?this.mul(e/t):this.clone()}equals(e){return this.x===e.x&&this.y===e.y&&this.z===e.z}rotatedAround(e,t){let n=_n(t),i=gn(t),r=e,a=r.dot(this),o=r.cross(this);return new s(this.x*n+o.x*i+r.x*a*(1-n),this.y*n+o.y*i+r.y*a*(1-n),this.z*n+o.z*i+r.z*a*(1-n))}onPlane(e,t){let n=this.sub(e.mul(this.dot(e)));if(n.lenSq()>1e-9)return n.norm();if(t)return t;let i=Math.abs(e.y)<.9?new s(0,1,0):new s(1,0,0);return i.sub(e.mul(i.dot(e))).norm()}angleTo(e){return Mi(this.cross(e).len(),this.dot(e))}signedAngle(e,t){return Mi(this.cross(e).dot(t),this.dot(e))}},Vi=new ve(0,1,0),Gi=class{constructor(e,t,n,i,r,a){this.x0=e,this.y0=t,this.z0=n,this.x1=i,this.y1=r,this.z1=a}hasXYZ(e,t,n){return e>=this.x0&&t>=this.y0&&n>=this.z0&&e<this.x1&&t<this.y1&&n<this.z1}has(e){return this.hasXYZ(e.x,e.y,e.z)}};function qe(s,e,t){return s<e?e:s>t?t:s}function mn(s,e,t){return s+(e-s)*t}function Si(s){return s*(vi/180)}function tu(s){return s*(180/vi)}function aa(s,e){let t=s%e;return t<0?t+e:t}function Yl(s){return s>0?1:s<0?-1:0}function Zl(s){return s<0?-Math.round(-s):Math.round(s)}var Vn=class{constructor(e=1){this.setSeed(e)}setSeed(e){e=e>>>0,this.a=2654435769,this.b=608135816,this.c=3084996962,this.d=e^1540483477;for(let t=0;t<16;t++)this.next()}next(){let e=(this.a+this.b|0)+this.d|0;return this.d=this.d+1|0,this.a=this.b^this.b>>>9,this.b=this.c+(this.c<<3)|0,this.c=this.c<<21|this.c>>>11,this.c=this.c+e|0,e>>>0}randi(){return this.next()}randf(){return this.next()/4294967296}randfRange(e,t){return e+(t-e)*this.randf()}randiRange(e,t){return e+Math.floor(this.randf()*(t-e+1))}randfn(e=0,t=1){let n=Math.max(1e-12,this.randf()),i=this.randf();return e+t*Math.sqrt(-2*Math.log(n))*Math.cos(wt*i)}pick(e){return e[this.next()%e.length]}get state(){return(this.a^this.b^this.c^this.d)>>>0}},se=class s{constructor(e,t,n,i=1){this.r=e,this.g=t,this.b=n,this.a=i}withA(e){return new s(this.r,this.g,this.b,e)}lightened(e){return new s(this.r+(1-this.r)*e,this.g+(1-this.g)*e,this.b+(1-this.b)*e,this.a)}darkened(e){return new s(this.r*(1-e),this.g*(1-e),this.b*(1-e),this.a)}lerp(e,t){return new s(mn(this.r,e.r,t),mn(this.g,e.g,t),mn(this.b,e.b,t),mn(this.a,e.a,t))}css(e=this.a){let t=n=>Math.round(qe(n,0,1)*255);return`rgba(${t(this.r)},${t(this.g)},${t(this.b)},${qe(e,0,1)})`}},my=new se(1,1,1),gy=new se(0,0,0);function nu(s,...e){let t=0;return s.replace(/%(%|d|s|\.\d+f)/g,(n,i)=>{if(i==="%")return"%";let r=e[t++];return i==="d"?String(Math.trunc(Number(r))):i==="s"?String(r):Number(r).toFixed(Number(i.slice(1,-1)))})}function iu(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}var Yf=320,su=30,Qs=950,Zf=4e3,ca=2,sn=1/(60*ca),oa=12,js=12,la=class{constructor(){this.planets=[],this.uniform_gravity=new ve,this.wind=new ve,this.bounds=new Gi(-250,-250,-250,2e3,2e3,2e3)}addPlanet(e,t,n=0){this.planets.push({center:e,radius:t,mass:t*t,hold:n})}gravityXYZ(e,t,n,i){let r=this.uniform_gravity.x,a=this.uniform_gravity.y,o=this.uniform_gravity.z;for(let l of this.planets){let c=l.center.x-e,h=l.center.y-t,d=l.center.z-n,u=c*c+h*h+d*d,f=u+su*su,p=Math.sqrt(u);if(p<=0)continue;let x=c/p,m=h/p,g=d/p,M=Yf*l.mass/f;if(l.hold>l.radius){let A=(p-l.radius)/(l.hold-l.radius);A>0&&(M+=Zf*A*A)}r+=x*M,a+=m*M,o+=g*M}i[0]=r,i[1]=a,i[2]=o}gravityAt(e){let t=[0,0,0];return this.gravityXYZ(e.x,e.y,e.z,t),new ve(t[0],t[1],t[2])}dominantPlanet(e){let t=null,n=-1;for(let i of this.planets){let r=i.mass/(e.distSq(i.center)+1);r>n&&(n=r,t=i)}return t}upAt(e){let t=this.dominantPlanet(e);if(!t)return this.uniform_gravity.lenSq()>0?this.uniform_gravity.norm().neg():Vi.clone();let n=e.sub(t.center);return n.lenSq()>.01?n.norm():Vi.clone()}simulateShot(e,t,n,i,r=.15){let a=e.x,o=e.y,l=e.z,c=t.x,h=t.y,d=t.z,u=0,f=js*js,p=[0,0,0],x=this.bounds,m=this.wind,g=Math.floor(oa/sn);for(let M=0;M<g;M++){if(u+=sn,this.gravityXYZ(a,o,l,p),c+=(p[0]+m.x)*sn,h+=(p[1]+m.y)*sn,d+=(p[2]+m.z)*sn,a+=c*sn,o+=h*sn,l+=d*sn,!x.hasXYZ(a,o,l))return null;if(n.isSolidXYZ(a,o,l))return new ve(a,o,l);if(u>r)for(let A of i){let w=a-A.x,R=o-A.y,S=l-A.z;if(w*w+R*R+S*S<f)return new ve(a,o,l)}}return null}simulatePath(e,t,n,i){let r=[e.clone()],a=e.x,o=e.y,l=e.z,c=t.x,h=t.y,d=t.z,u=[0,0,0],f=this.wind,p=Math.floor(Math.min(i,oa)/sn);for(let x=0;x<p;x++)if(this.gravityXYZ(a,o,l,u),c+=(u[0]+f.x)*sn,h+=(u[1]+f.y)*sn,d+=(u[2]+f.z)*sn,a+=c*sn,o+=h*sn,l+=d*sn,x%3===2&&r.push(new ve(a,o,l)),!this.bounds.hasXYZ(a,o,l)||n.isSolidXYZ(a,o,l)){r.push(new ve(a,o,l));break}return r}};var ft=["plasma","cluster","driller","double","triple","rage","snare","seeker","sky","special"],$l=["fire","water","wood"],Jl=.25,xn={fire:{name:"\u0E44\u0E1F",color:new se(1,.14,.1),beats:"wood",walk:1},water:{name:"\u0E19\u0E49\u0E33",color:new se(.3,.62,1),beats:"fire",walk:1.25},wood:{name:"\u0E44\u0E21\u0E49",color:new se(.36,.85,.32),beats:"water",walk:.75}},hs=2,us=[.15,.3],ha=[.3,.15],ru=30,au=10,ua=20,Jf={teleport:{name:"Teleport",radius:0,damage:0,teleport:!0,elev:new Xe(-70,90),color:new se(.75,.55,1),icon:"assets/weapons/seeker.png",desc:"\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E44\u0E1B\u0E08\u0E38\u0E14\u0E17\u0E35\u0E48\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E15\u0E01 \u0E16\u0E49\u0E32\u0E44\u0E1B\u0E22\u0E37\u0E19\u0E15\u0E23\u0E07\u0E19\u0E31\u0E49\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E16\u0E37\u0E2D\u0E27\u0E48\u0E32\u0E1E\u0E25\u0E32\u0E14"},plasma:{name:"Plasma Shell",radius:40,damage:30,elev:new Xe(0,50),color:new se(.4,.9,1),icon:"assets/weapons/plasma.png",desc:"\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32 \u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E15\u0E32\u0E21\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E17\u0E35\u0E48\u0E40\u0E25\u0E48\u0E19 (\u0E44\u0E1F / \u0E19\u0E49\u0E33 / \u0E44\u0E21\u0E49) \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E44\u0E21\u0E48\u0E08\u0E33\u0E01\u0E31\u0E14"},plasma_fire:{name:"Fire Plasma",radius:40,damage:35,elev:new Xe(0,30),element:"fire",color:new se(1,.25,.18),icon:"assets/weapons/plasma_fire.png",desc:"\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E18\u0E32\u0E15\u0E38\u0E44\u0E1F \u0E41\u0E23\u0E07\u0E2A\u0E38\u0E14\u0E41\u0E15\u0E48\u0E22\u0E34\u0E07\u0E44\u0E14\u0E49\u0E41\u0E04\u0E48\u0E21\u0E38\u0E21\u0E15\u0E48\u0E33 \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E44\u0E21\u0E49\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 25% \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E19\u0E49\u0E33\u0E40\u0E1A\u0E32\u0E25\u0E07 25%"},plasma_water:{name:"Water Plasma",radius:50,damage:30,elev:new Xe(0,50),element:"water",friendly_safe:!0,color:new se(.35,.7,1),icon:"assets/weapons/plasma_water.png",desc:"\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E18\u0E32\u0E15\u0E38\u0E19\u0E49\u0E33 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E1E\u0E27\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19 \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E44\u0E1F\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 25% \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E44\u0E21\u0E49\u0E40\u0E1A\u0E32\u0E25\u0E07 25%"},plasma_wood:{name:"Wood Plasma",radius:30,damage:25,elev:new Xe(0,90),element:"wood",color:new se(.45,.9,.4),icon:"assets/weapons/plasma_wood.png",desc:"\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E18\u0E32\u0E15\u0E38\u0E44\u0E21\u0E49 \u0E22\u0E34\u0E07\u0E44\u0E14\u0E49\u0E17\u0E38\u0E01\u0E21\u0E38\u0E21\u0E16\u0E36\u0E07\u0E15\u0E31\u0E49\u0E07\u0E09\u0E32\u0E01 \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E19\u0E49\u0E33\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 25% \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E44\u0E1F\u0E40\u0E1A\u0E32\u0E25\u0E07 25%"},special:{name:"Element Power",radius:0,damage:0,special:!0,color:new se(1,.9,.5),icon:"assets/weapons/special.png",desc:"\u0E17\u0E48\u0E32\u0E1E\u0E34\u0E40\u0E28\u0E29\u0E15\u0E32\u0E21\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E17\u0E35\u0E48\u0E40\u0E25\u0E48\u0E19 \u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E40\u0E01\u0E21 \u0E01\u0E14\u0E41\u0E25\u0E49\u0E27\u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E21\u0E35\u0E1C\u0E25 2 \u0E23\u0E2D\u0E1A"},special_fire:{name:"Blaze Rally",radius:0,damage:0,special:"rally",color:new se(1,.25,.18),icon:"assets/weapons/special_fire.png",desc:"\u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E23\u0E48\u0E27\u0E21\u0E17\u0E35\u0E21\u0E14\u0E32\u0E40\u0E21\u0E08 +15% \u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E21 (\u0E23\u0E27\u0E21\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07) +30% \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27"},special_water:{name:"Tidal Curse",radius:0,damage:0,special:"curse",color:new se(.35,.7,1),icon:"assets/weapons/special_water.png",desc:"\u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E17\u0E35\u0E21\u0E28\u0E31\u0E15\u0E23\u0E39\u0E14\u0E32\u0E40\u0E21\u0E08 -30% \u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49 \u0E41\u0E25\u0E30 -15% \u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27"},special_wood:{name:"Verdant Bloom",radius:0,damage:0,special:"bloom",color:new se(.45,.9,.4),icon:"assets/weapons/special_wood.png",desc:"\u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E2E\u0E35\u0E25\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07 30 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E23\u0E48\u0E27\u0E21\u0E17\u0E35\u0E21 10 \u0E41\u0E25\u0E49\u0E27\u0E15\u0E49\u0E19\u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E2E\u0E35\u0E25\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E21\u0E2D\u0E35\u0E01 20 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27"},cluster:{name:"Star Cluster",radius:24,carve:38,damage:20,ammo:3,friendly_safe:!0,elev:new Xe(20,80),color:new se(1,.75,.3),bomblets:5,direct_bomblets:8,direct_bomblet_speed:new Xe(60,120),icon:"assets/weapons/cluster.png",desc:"\u0E01\u0E23\u0E30\u0E17\u0E1A\u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E25\u0E39\u0E01\u0E22\u0E48\u0E2D\u0E22 5 \u0E25\u0E39\u0E01 \u0E16\u0E49\u0E32\u0E42\u0E14\u0E19\u0E15\u0E31\u0E27\u0E28\u0E31\u0E15\u0E23\u0E39\u0E08\u0E31\u0E07 \u0E46 \u0E41\u0E15\u0E01 8 \u0E25\u0E39\u0E01 \u0E01\u0E34\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E2B\u0E32\u0E22\u0E44\u0E1B\u0E40\u0E22\u0E2D\u0E30 \u0E17\u0E33\u0E43\u0E2B\u0E49\u0E28\u0E31\u0E15\u0E23\u0E39\u0E23\u0E48\u0E27\u0E07\u0E44\u0E14\u0E49"},driller:{name:"Void Driller",radius:34,carve:78,damage:10,direct_bonus:20,ammo:2,min_round:2,elev:new Xe(-60,45),color:new se(.8,.45,1),drill_time:.8,drill_width:30,icon:"assets/weapons/driller.png",desc:"\u0E40\u0E08\u0E32\u0E30\u0E17\u0E30\u0E25\u0E38\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E2D\u0E38\u0E42\u0E21\u0E07\u0E04\u0E4C\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E17\u0E25\u0E32\u0E22\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E25\u0E38\u0E21\u0E43\u0E2B\u0E0D\u0E48 (\u0E23\u0E31\u0E28\u0E21\u0E35 78) \u0E17\u0E33\u0E43\u0E2B\u0E49\u0E28\u0E31\u0E15\u0E23\u0E39\u0E23\u0E48\u0E27\u0E07 \u0E14\u0E32\u0E40\u0E21\u0E08 10 \u0E16\u0E49\u0E32\u0E42\u0E14\u0E19\u0E15\u0E31\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E08\u0E32\u0E30\u0E1E\u0E37\u0E49\u0E19 +20 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E23\u0E2D\u0E1A 2"},double:{name:"Twin Strike",radius:30,damage:40,ammo:2,shots:2,elev:new Xe(0,60),color:new se(.5,1,.7),icon:"assets/weapons/double.png",desc:"\u0E22\u0E34\u0E07\u0E44\u0E14\u0E49 2 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E43\u0E19\u0E15\u0E32\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E14\u0E49\u0E27\u0E22\u0E21\u0E38\u0E21\u0E41\u0E25\u0E30\u0E41\u0E23\u0E07\u0E40\u0E14\u0E34\u0E21 \u0E19\u0E31\u0E14\u0E17\u0E35\u0E48\u0E2A\u0E2D\u0E07\u0E0B\u0E49\u0E33\u0E08\u0E38\u0E14\u0E40\u0E14\u0E34\u0E21\u0E43\u0E2B\u0E49\u0E2B\u0E25\u0E38\u0E21\u0E25\u0E36\u0E01\u0E02\u0E36\u0E49\u0E19"},triple:{name:"Trident",radius:26,damage:40,ammo:4,spread:3,spread_deg:6,volley_gap:.5,side_wind_mult:2.5,friendly_safe:!0,elev:new Xe(-70,90),color:new se(1,.95,.45),icon:"assets/weapons/triple.png",elemental:!0,desc:`\u0E22\u0E34\u0E07 3 \u0E19\u0E31\u0E14\u0E41\u0E1A\u0E1A\u0E1E\u0E31\u0E14 \u0E17\u0E35\u0E25\u0E30\u0E19\u0E31\u0E14\u0E2B\u0E48\u0E32\u0E07\u0E01\u0E31\u0E19 0.5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35 \u0E40\u0E25\u0E47\u0E07\u0E44\u0E14\u0E49\u0E17\u0E38\u0E01\u0E21\u0E38\u0E21 \u0E25\u0E39\u0E01\u0E02\u0E49\u0E32\u0E07\u0E42\u0E14\u0E19\u0E25\u0E21\u0E41\u0E23\u0E07\u0E01\u0E27\u0E48\u0E32\u0E25\u0E39\u0E01\u0E2B\u0E25\u0E31\u0E01 \u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E23\u0E48\u0E27\u0E21\u0E17\u0E35\u0E21
\u0E43\u0E0A\u0E49\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E04\u0E19\u0E22\u0E34\u0E07 \u0E0A\u0E19\u0E30\u0E18\u0E32\u0E15\u0E38 +25% \u0E41\u0E1E\u0E49\u0E18\u0E32\u0E15\u0E38 -25%`},rage:{name:"Last Stand",radius:60,damage:80,ammo:1,hp_ratio_max:.4,elev:new Xe(0,60),color:new se(1,.3,.2),icon:"assets/weapons/rage.png",desc:"\u0E1B\u0E25\u0E14\u0E25\u0E47\u0E2D\u0E01\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E37\u0E2D\u0E14\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19 40% \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E23\u0E38\u0E19\u0E41\u0E23\u0E07\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14\u0E43\u0E19\u0E40\u0E01\u0E21 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27"},snare:{name:"Stasis Net",radius:22,damage:10,ammo:2,root_radius:140,elev:new Xe(10,80),color:new se(.45,.75,1),icon:"assets/weapons/snare.png",desc:`\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E28\u0E31\u0E15\u0E23\u0E39\u0E43\u0E19\u0E27\u0E07\u0E42\u0E14\u0E19\u0E2A\u0E38\u0E48\u0E21\u0E21\u0E38\u0E21\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E21\u0E48 \u0E41\u0E25\u0E30\u0E08\u0E30\u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E2B\u0E21\u0E38\u0E19\u0E1B\u0E37\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E43\u0E19\u0E15\u0E32\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07
\u0E16\u0E49\u0E32\u0E42\u0E14\u0E19\u0E0B\u0E49\u0E33\u0E15\u0E2D\u0E19\u0E15\u0E34\u0E14\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22\u0E2D\u0E22\u0E39\u0E48 \u0E08\u0E30\u0E16\u0E39\u0E01\u0E02\u0E49\u0E32\u0E21\u0E15\u0E32\u0E44\u0E1B\u0E40\u0E25\u0E22 \u0E41\u0E25\u0E30\u0E44\u0E14\u0E49\u0E04\u0E34\u0E27\u0E0A\u0E49\u0E32\u0E2A\u0E38\u0E14\u0E43\u0E19\u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32`},seeker:{name:"Hunter Seeker",radius:34,damage:40,ammo:1,elev:new Xe(0,90),homing:!0,homing_delay:.45,turn_rate:3.2,lock_range:300,color:new se(1,.45,.85),icon:"assets/weapons/seeker.png",desc:"\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21 \u0E1A\u0E34\u0E19\u0E15\u0E32\u0E21\u0E27\u0E34\u0E16\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E08\u0E19\u0E21\u0E35\u0E28\u0E31\u0E15\u0E23\u0E39\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E23\u0E30\u0E22\u0E30 300 \u0E41\u0E25\u0E49\u0E27\u0E25\u0E47\u0E2D\u0E01\u0E40\u0E1B\u0E49\u0E32 \u0E40\u0E25\u0E35\u0E49\u0E22\u0E27\u0E15\u0E32\u0E21\u0E44\u0E1B\u0E40\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E2A\u0E19\u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27"},sky:{name:"Sky Lance",radius:0,damage:20,ammo:2,elev:new Xe(30,90),strike_width:110,strike_delay:.8,strike_carve:46,color:new se(1,.92,.6),icon:"assets/weapons/sky.png",desc:"\u0E22\u0E34\u0E07\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E01\u0E1E\u0E34\u0E01\u0E31\u0E14\u0E44\u0E1B\u0E15\u0E01\u0E15\u0E23\u0E07\u0E44\u0E2B\u0E19 \u0E25\u0E33\u0E41\u0E2A\u0E07\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32\u0E08\u0E30\u0E22\u0E34\u0E07\u0E25\u0E07\u0E21\u0E32\u0E16\u0E25\u0E48\u0E21\u0E1E\u0E37\u0E49\u0E19\u0E15\u0E23\u0E07\u0E19\u0E31\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49 2 \u0E04\u0E23\u0E31\u0E49\u0E07"},bomblet:{name:"Bomblet",radius:20,carve:32,damage:14,friendly_safe:!0,color:new se(1,.55,.2)}};function lt(s){return Jf[s]}function da(s,e){return e&&(s==="plasma"||s==="special")?s+"_"+e:s}var fa="3.0.0",In={drift:{name:"Asteroid Drift",desc:"\u0E40\u0E01\u0E32\u0E30\u0E2B\u0E34\u0E19\u0E25\u0E2D\u0E22\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E27\u0E01\u0E32\u0E28 \u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07\u0E14\u0E36\u0E07\u0E25\u0E07\u0E25\u0E48\u0E32\u0E07 \u0E15\u0E01\u0E25\u0E07\u0E44\u0E1B\u0E43\u0E19\u0E0A\u0E31\u0E49\u0E19\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E01\u0E32\u0E28\u0E14\u0E32\u0E27\u0E41\u0E01\u0E4A\u0E2A\u0E22\u0E31\u0E01\u0E29\u0E4C = \u0E15\u0E32\u0E22",kind:"islands",size:new ve(1500,560,1500),island_radius:new Xe(150,220),gap:new Xe(50,100),depth:new Xe(110,170)},titan:{name:"Titan Shelf",desc:"\u0E09\u0E32\u0E01\u0E43\u0E2B\u0E0D\u0E48\u0E1E\u0E34\u0E40\u0E28\u0E29 \u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E25\u0E2D\u0E22\u0E1F\u0E49\u0E32\u0E1C\u0E37\u0E19\u0E22\u0E31\u0E01\u0E29\u0E4C \u0E2B\u0E25\u0E38\u0E21\u0E25\u0E36\u0E01 \u0E23\u0E48\u0E27\u0E07\u0E22\u0E32\u0E01 \u0E43\u0E0A\u0E49\u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E0B\u0E39\u0E21\u0E14\u0E39\u0E17\u0E31\u0E49\u0E07\u0E09\u0E32\u0E01",kind:"islands",size:new ve(2200,640,2200),island_radius:new Xe(330,460),gap:new Xe(60,100),depth:new Xe(200,280)},reef:{name:"Shatter Reef",desc:"\u0E41\u0E19\u0E27\u0E2B\u0E34\u0E19\u0E40\u0E1B\u0E23\u0E32\u0E30 \u0E1E\u0E37\u0E49\u0E19\u0E1A\u0E32\u0E07 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E30\u0E25\u0E38\u0E07\u0E48\u0E32\u0E22 \u0E43\u0E0A\u0E49 Void Driller \u0E01\u0E31\u0E1A Star Cluster \u0E17\u0E33\u0E43\u0E2B\u0E49\u0E28\u0E31\u0E15\u0E23\u0E39\u0E23\u0E48\u0E27\u0E07",kind:"islands",size:new ve(1600,520,1600),island_radius:new Xe(130,190),gap:new Xe(60,110),depth:new Xe(30,50),carve_mult:1.25,sky_rocks:2,spawn_gap:300},cliffs:{name:"Iron Cliffs",desc:"\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E32\u0E21\u0E32\u0E01 \u0E40\u0E1B\u0E47\u0E19\u0E02\u0E31\u0E49\u0E19\u0E1A\u0E31\u0E19\u0E44\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32\u0E2A\u0E39\u0E07\u0E0A\u0E31\u0E19 \u0E22\u0E34\u0E07\u0E17\u0E30\u0E25\u0E38\u0E22\u0E32\u0E01 \u0E1A\u0E32\u0E07\u0E15\u0E31\u0E27\u0E40\u0E01\u0E34\u0E14\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E34\u0E21\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32",kind:"islands",size:new ve(1900,760,1900),island_radius:new Xe(360,480),gap:new Xe(70,120),depth:new Xe(260,340),terrace:!0,terrace_lift:200},tiers:{name:"Sky Tiers",desc:"\u0E40\u0E01\u0E32\u0E30\u0E25\u0E2D\u0E22\u0E40\u0E23\u0E35\u0E22\u0E07\u0E40\u0E1B\u0E47\u0E19 3 \u0E0A\u0E31\u0E49\u0E19 \u0E0A\u0E31\u0E49\u0E19\u0E25\u0E48\u0E32\u0E07\u0E2A\u0E38\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E22\u0E32\u0E27\u0E44\u0E21\u0E48\u0E21\u0E35\u0E0A\u0E48\u0E2D\u0E07 \u0E41\u0E15\u0E48\u0E25\u0E30\u0E15\u0E31\u0E27\u0E40\u0E01\u0E34\u0E14\u0E2A\u0E38\u0E48\u0E21\u0E0A\u0E31\u0E49\u0E19 \u0E22\u0E34\u0E07\u0E02\u0E49\u0E32\u0E21\u0E0A\u0E31\u0E49\u0E19\u0E1C\u0E48\u0E32\u0E19\u0E0A\u0E48\u0E2D\u0E07\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E40\u0E01\u0E32\u0E30",kind:"islands",size:new ve(1600,1e3,1600),island_radius:new Xe(140,210),gap:new Xe(110,180),depth:new Xe(50,80),tiers:[.22,.5,.8],solid_floor:!0,warp_crates:!0},orbit:{name:"Orbit Field",desc:"\u0E14\u0E32\u0E27\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E14\u0E27\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07\u0E14\u0E36\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E43\u0E08\u0E01\u0E25\u0E32\u0E07\u0E14\u0E32\u0E27 \u0E22\u0E34\u0E07\u0E42\u0E04\u0E49\u0E07\u0E2D\u0E49\u0E2D\u0E21\u0E14\u0E32\u0E27\u0E44\u0E1B\u0E2B\u0E32\u0E28\u0E31\u0E15\u0E23\u0E39\u0E2D\u0E35\u0E01\u0E1D\u0E31\u0E48\u0E07\u0E44\u0E14\u0E49",kind:"planets",size:new ve(1200,1200,1200),planet_count:1,planet_radius:new Xe(420,420),hold_height:320}},er=["drift","titan","orbit","reef","cliffs","tiers"],tr=[["\u0E1B\u0E34\u0E14",0],["\u0E2A\u0E31\u0E49\u0E19",.35],["\u0E01\u0E25\u0E32\u0E07",.9],["\u0E22\u0E32\u0E27",2],["\u0E40\u0E15\u0E47\u0E21\u0E40\u0E2A\u0E49\u0E19",12]],nr=[["\u0E0A\u0E49\u0E32\u0E21\u0E32\u0E01",5],["\u0E0A\u0E49\u0E32",3.6],["\u0E1B\u0E01\u0E15\u0E34",2.6],["\u0E40\u0E23\u0E47\u0E27",1.6]],ir=[["\u0E0A\u0E49\u0E32\u0E21\u0E32\u0E01",.4],["\u0E0A\u0E49\u0E32",.6],["\u0E1B\u0E01\u0E15\u0E34",.8],["\u0E40\u0E23\u0E47\u0E27",1.2]],ds=[["\u0E07\u0E48\u0E32\u0E22",3,.03],["\u0E1B\u0E01\u0E15\u0E34",.8,.01],["\u0E22\u0E32\u0E01",.25,.004]],Kl=["\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34","\u0E40\u0E1B\u0E34\u0E14","\u0E1B\u0E34\u0E14"],ou="orbitsiege.settings",jl={guide:4,bot_level:0,charge_speed:0,aim_speed:0,touch_ui:0,sound:!0,lang:"",help_seen:!1},We=Object.assign({stage:"drift",debug:!1},jl);function lu(){try{let s=typeof localStorage<"u"?localStorage.getItem(ou):null;s&&Object.assign(We,jl,JSON.parse(s))}catch{}}function Wn(){let s={};for(let e in jl)s[e]=We[e];try{localStorage.setItem(ou,JSON.stringify(s))}catch{}}function pa(){return We.touch_ui===1||ma("touch")?!0:We.touch_ui===2?!1:typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0)}function ma(s){return typeof location<"u"&&new URLSearchParams(location.search).has(s)}var Ql=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]],Kf=.5*(Math.sqrt(3)-1),sr=(3-Math.sqrt(3))/6,ri=class{constructor(e,t=.01){this.frequency=t,this.octaves=5,this.perm=new Uint8Array(512);let n=new Uint8Array(256);for(let o=0;o<256;o++)n[o]=o;let i=e>>>0||1;for(let o=255;o>0;o--){i=Math.imul(i,1664525)+1013904223>>>0;let l=i%(o+1),c=n[o];n[o]=n[l],n[l]=c}for(let o=0;o<512;o++)this.perm[o]=n[o&255];let r=1,a=0;for(let o=0;o<this.octaves;o++)a+=r,r*=.5;this.bound=1/a}simplex(e,t,n){let i=this.perm,r=(e+t)*Kf,a=Math.floor(e+r),o=Math.floor(t+r),l=(a+o)*sr,c=e-(a-l),h=t-(o-l),d=c>h?1:0,u=c>h?0:1,f=c-d+sr,p=h-u+sr,x=c-1+2*sr,m=h-1+2*sr,g=a+n&255,M=o&255,A=0,w=.5-c*c-h*h;if(w>0){let _=Ql[i[g+i[M]]%12];w*=w,A+=w*w*(_[0]*c+_[1]*h)}let R=.5-f*f-p*p;if(R>0){let _=Ql[i[g+d+i[M+u]]%12];R*=R,A+=R*R*(_[0]*f+_[1]*p)}let S=.5-x*x-m*m;if(S>0){let _=Ql[i[g+1+i[M+1]]%12];S*=S,A+=S*S*(_[0]*x+_[1]*m)}return 70*A}get2d(e,t){e*=this.frequency,t*=this.frequency;let n=0,i=this.bound;for(let r=0;r<this.octaves;r++)n+=this.simplex(e,t,r*37)*i,e*=2,t*=2,i*=.5;return n}get1d(e){return this.get2d(e,0)}};var Ae=10,$t=16,cu=127.5,bi=[[new se(.75,.78,.82),new se(.42,.44,.5),new se(.2,.2,.26)],[new se(.95,.55,.35),new se(.62,.28,.2),new se(.3,.1,.1)],[new se(.7,.92,1),new se(.3,.55,.75),new se(.12,.2,.4)],[new se(.75,.6,1),new se(.42,.28,.65),new se(.18,.1,.32)],[new se(.6,.9,.5),new se(.3,.5,.3),new se(.12,.22,.14)]],ga=class{constructor(){this.size=new ve(1500,560,1500),this.nx=0,this.ny=0,this.nz=0,this.density=null,this.color=null,this.dirty=new Set,this.version=0}setSize(e){this.size=e,this.nx=Math.ceil(e.x/Ae)+1,this.ny=Math.ceil(e.y/Ae)+1,this.nz=Math.ceil(e.z/Ae)+1;let t=this.nx*this.ny*this.nz;this.density=new Uint8Array(t),this.color=new Uint8Array(t*3)}get chunksX(){return Math.ceil((this.nx-1)/$t)}get chunksY(){return Math.ceil((this.ny-1)/$t)}get chunksZ(){return Math.ceil((this.nz-1)/$t)}chunkKey(e,t,n){return(n*this.chunksY+t)*this.chunksX+e}idx(e,t,n){return(n*this.ny+t)*this.nx+e}dens(e,t,n){return e<0||t<0||n<0||e>=this.nx||t>=this.ny||n>=this.nz?0:this.density[(n*this.ny+t)*this.nx+e]}sample(e,t,n){let i=e/Ae,r=t/Ae,a=n/Ae,o=Math.floor(i),l=Math.floor(r),c=Math.floor(a);if(o<-1||l<-1||c<-1||o>=this.nx||l>=this.ny||c>=this.nz)return 0;let h=i-o,d=r-l,u=a-c,f=(M,A,w)=>this.dens(M,A,w),p=f(o,l,c)*(1-h)+f(o+1,l,c)*h,x=f(o,l+1,c)*(1-h)+f(o+1,l+1,c)*h,m=f(o,l,c+1)*(1-h)+f(o+1,l,c+1)*h,g=f(o,l+1,c+1)*(1-h)+f(o+1,l+1,c+1)*h;return(p*(1-d)+x*d)*(1-u)+(m*(1-d)+g*d)*u}isSolidXYZ(e,t,n){return this.sample(e,t,n)>cu}isSolid(e){return this.sample(e.x,e.y,e.z)>cu}_put(e,t,n,i,r){if(e<0||t<0||n<0||e>=this.nx||t>=this.ny||n>=this.nz)return;let a=Math.round(qe(.5+i/Ae,0,1)*255),o=this.idx(e,t,n);a<=this.density[o]&&this.density[o]>0||(this.density[o]=a,this.color[o*3]=Math.round(qe(r.r,0,1)*255),this.color[o*3+1]=Math.round(qe(r.g,0,1)*255),this.color[o*3+2]=Math.round(qe(r.b,0,1)*255))}_rock(e,t,n,i){let r;return e<6?r=i[0]:(r=i[1].lerp(i[2],qe(e/Math.max(t,1),0,1)),n>.35&&(r=r.darkened(.25))),r.lightened(n*.08)}generateIslands(e,t){let n=this.size,i=new ri(e.randi(),.006),r=new ri(e.randi(),.04),a=new ri(e.randi(),.9),o=new ri(e.randi(),.06),l=e.randi()%bi.length,c=[],h=t.tiers||[-1];for(let f=0;f<h.length;f++){let p=bi[(l+f)%bi.length],x=h[f]>=0?n.y*(1-h[f]):-1;if(t.solid_floor&&f===h.length-1){let _=e.randfRange(t.depth.x,t.depth.y),b={cx:n.x/2,cz:n.z/2,r:0,top:x,depth:_,tier:f,slab:!0};this._paintSlab(b,i,r,o,p),c.push(b);continue}let m=t.island_radius.y*2+t.gap.y,g=Math.max(2,2*Math.round(n.x/m/2)),M=Math.max(2,Math.round(n.z/m)),A=n.x/g,w=n.z/M,R=f%2?.5:0,S=n.x/2;for(let _=0;_<g;_++)for(let b=0;b<M;b++){let P=Math.min(e.randfRange(t.island_radius.x,t.island_radius.y),Math.min(A,w)/2-t.gap.x/2),E=Math.max(0,Math.min(A,w)/2-P-t.gap.x/2),F=(_+.5+R)*A+e.randfRange(-E,E),k=(b+.5+R*.6)*w+e.randfRange(-E,E);F>n.x&&(F-=n.x),F=(_+.5)*A<S?qe(F,P+20,S-P*.4):qe(F,S+P*.4,n.x-P-20),k>n.z&&(k-=n.z),k=qe(k,P+20,n.z-P-20);let H=x>=0?x+e.randfRange(-.02,.02)*n.y:e.randfRange(.5,.64)*n.y,D={cx:F,cz:k,r:P,top:H,depth:e.randfRange(t.depth.x,t.depth.y),tier:f,off:e.randf()*50};t.terrace&&this._addTerraces(D,e,t),this._paintIsland(D,i,r,a,o,p),c.push(D)}}let d=t.sky_rocks||0,u=bi[(l+2)%bi.length];if(!t.tiers){let f=d?c.length*d:Math.round(c.length*.6);for(let p=0;p<f;p++){let x=new ve(e.randfRange(60,n.x-60),e.randfRange(.72,.9)*n.y,e.randfRange(60,n.z-60));this._paintRock(x,e.randfRange(18,34),o,u)}}return this.version++,c}_addTerraces(e,t,n){let i=[],r=3+t.randi()%4;for(let a=0;a<r;a++){let o=t.randf()*wt,l=Math.sqrt(t.randf())*e.r*.8;i.push([e.cx+_n(o)*l,e.cz+gn(o)*l,t.randi()%3*n.terrace_lift/2])}e.steps=i,e.max_lift=n.terrace_lift}_stepLift(e,t,n){let i=0,r=1/0;for(let a of e.steps){let o=(a[0]-t)*(a[0]-t)+(a[1]-n)*(a[1]-n);o<r&&(r=o,i=a[2])}return i}islandColumn(e,t,n,i,r,a){let o=t-e.cx,l=n-e.cz,c=Math.sqrt(o*o+l*l),h=Mi(l,o),d=e.r*(1+.16*a.get2d(_n(h)*1.6+e.off,gn(h)*1.6)),u=c/d;if(u>1)return null;let f=qe(1-u*u,0,1),p=Math.sqrt(f),x=e.top+45*i.get2d(t,n)-40*(1-p),m=e.top-20-e.depth*p-16*r.get2d(t,n);return e.steps&&(x=e.top+this._stepLift(e,t,n)+6*i.get2d(t*4,n*4)-25*(1-p)),{top:x,bottom:Math.min(m,x-12),side:(1-u)*d}}_paintIsland(e,t,n,i,r,a){let o=e.r*1.2,l=Math.max(0,Math.floor((e.cx-o)/Ae)),c=Math.min(this.nx-1,Math.ceil((e.cx+o)/Ae)),h=Math.max(0,Math.floor((e.cz-o)/Ae)),d=Math.min(this.nz-1,Math.ceil((e.cz+o)/Ae));for(let u=h;u<=d;u++)for(let f=l;f<=c;f++){let p=f*Ae,x=u*Ae,m=this.islandColumn(e,p,x,t,n,i);m&&this._paintColumn(f,u,m.top,m.bottom,m.side,r,a)}}_paintColumn(e,t,n,i,r,a,o){let l=Math.max(0,Math.floor(i/Ae)-1),c=Math.min(this.ny-1,Math.ceil(n/Ae)+1),h=e*Ae,d=t*Ae;for(let u=l;u<=c;u++){let f=u*Ae,p=Math.min(n-f,f-i,r);if(p<-Ae)continue;let x=a.get2d(h+d*.7,f+d*.3);this._put(e,u,t,p,this._rock(n-f,n-i,x,o))}}_paintSlab(e,t,n,i,r){for(let a=0;a<this.nz;a++)for(let o=0;o<this.nx;o++){let l=o*Ae,c=a*Ae,h=e.top+30*t.get2d(l,c),d=e.top-20-e.depth-14*n.get2d(l,c);this._paintColumn(o,a,h,d,1e9,i,r)}}_paintRock(e,t,n,i){let r=t*1.3;for(let a=Math.floor((e.z-r)/Ae);a<=Math.ceil((e.z+r)/Ae);a++)for(let o=Math.floor((e.y-r)/Ae);o<=Math.ceil((e.y+r)/Ae);o++)for(let l=Math.floor((e.x-r)/Ae);l<=Math.ceil((e.x+r)/Ae);l++){let c=l*Ae,h=o*Ae,d=a*Ae,u=(c-e.x)/1.25,f=(h-e.y)/.8,p=(d-e.z)/1.25,x=Math.sqrt(u*u+f*f+p*p),m=n.get2d(c+d,h),g=t*(1+.15*m);x-g>Ae||this._put(l,o,a,g-x,this._rock(g-x,g,m,i))}}generate(e,t){let n=new ri(t.randi(),.9),i=new ri(t.randi(),.06),r=t.randi()%bi.length;e.planets.forEach((a,o)=>{let l=bi[(r+o)%bi.length],c=a.center,h=a.radius,d=h*1.15,u=Math.min(.1,40/h);for(let f=Math.max(0,Math.floor((c.z-d)/Ae));f<=Math.min(this.nz-1,Math.ceil((c.z+d)/Ae));f++)for(let p=Math.max(0,Math.floor((c.y-d)/Ae));p<=Math.min(this.ny-1,Math.ceil((c.y+d)/Ae));p++)for(let x=Math.max(0,Math.floor((c.x-d)/Ae));x<=Math.min(this.nx-1,Math.ceil((c.x+d)/Ae));x++){let m=x*Ae-c.x,g=p*Ae-c.y,M=f*Ae-c.z,A=Math.sqrt(m*m+g*g+M*M);if(A>d)continue;let w=Math.max(A,.001),R=m/w,S=g/w,_=M/w,b=.5*(n.get2d(R*1.6+o*17,S*1.6)+n.get2d(_*1.6+7,R*1.6+S)),P=h*(1+u*b),E=P-A;if(E<-Ae)continue;let F=i.get2d(x*Ae+f*Ae*.7,p*Ae),k;E<6?k=l[0]:(k=l[1].lerp(l[2],qe(1-A/P,0,1)*1.2),F>.35&&(k=k.darkened(.25))),this._put(x,p,f,E,k.lightened(F*.08))}}),this.version++}carve(e,t){if(t<=0)return;let n=t+4+Ae,i=Math.max(0,Math.floor((e.x-n)/Ae)),r=Math.min(this.nx-1,Math.ceil((e.x+n)/Ae)),a=Math.max(0,Math.floor((e.y-n)/Ae)),o=Math.min(this.ny-1,Math.ceil((e.y+n)/Ae)),l=Math.max(0,Math.floor((e.z-n)/Ae)),c=Math.min(this.nz-1,Math.ceil((e.z+n)/Ae));if(r<i||o<a||c<l)return;let h=!1;for(let g=l;g<=c;g++)for(let M=a;M<=o;M++)for(let A=i;A<=r;A++){let w=(g*this.ny+M)*this.nx+A,R=this.density[w];if(R===0)continue;let S=A*Ae-e.x,_=M*Ae-e.y,b=g*Ae-e.z,P=Math.sqrt(S*S+_*_+b*b),E=Math.round(qe(.5+(P-t)/Ae,0,1)*255);E<R&&(this.density[w]=E,h=!0),P<=n&&(this.color[w*3]=Math.round(this.color[w*3]*.7),this.color[w*3+1]=Math.round(this.color[w*3+1]*.7),this.color[w*3+2]=Math.round(this.color[w*3+2]*.7),h=!0)}if(!h)return;let d=Math.max(0,Math.floor((i-1)/$t)),u=Math.min(this.chunksX-1,Math.floor((r+1)/$t)),f=Math.max(0,Math.floor((a-1)/$t)),p=Math.min(this.chunksY-1,Math.floor((o+1)/$t)),x=Math.max(0,Math.floor((l-1)/$t)),m=Math.min(this.chunksZ-1,Math.floor((c+1)/$t));for(let g=x;g<=m;g++)for(let M=f;M<=p;M++)for(let A=d;A<=u;A++)this.dirty.add(this.chunkKey(A,M,g))}raycast(e,t,n,i=2){for(let r=0;r<=n;r+=i){let a=e.x+t.x*r,o=e.y+t.y*r,l=e.z+t.z*r;if(this.isSolidXYZ(a,o,l))return new ve(a,o,l)}return null}};var ec=100,jf=45,Qf=12,ep=28,rr=class{constructor(){this.position=new ve,this.unit_id=0,this.team=0,this.unit_name="",this.color=new se(1,1,1),this.hp=ec,this.MAX_HP=ec,this.alive=!0,this.facing=new ve(1,0,0),this.pitch=35,this.charge=0,this.velocity=new ve,this.grounded=!1,this.up=Vi.clone(),this.is_active=!1,this.poison_turns=0,this.buffs={},this.buff_keep=!1,this.barrier=!1,this.rooted_turns=0,this.skip_next=!1,this.element="",this.suit=new se(1,1,1),this.walk_mult=1,this.special_used=!1,this.power_bonus=0,this.bloom_next=!1,this.order_num=0,this.order_done=!1,this.fell_into_core=!1,this.aim_range=new ve(-70,90,0),this.tilt=0,this.physics=null,this.terrain=null,this.onFell=null}setup(e,t,n,i,r,a){this.unit_id=e,this.team=t,this.unit_name=n,this.color=i,this.physics=r,this.terrain=a,this.up=r.upAt(this.position),this.facing=this.facing.onPlane(this.up)}setElement(e){this.element=e,this.suit=xn[e].color,this.walk_mult=xn[e].walk}bodyCenter(){return this.position.add(this.up.mul(9))}muzzle(){return this.position.add(this.up.mul(10)).add(this.aimDir().mul(14))}dirFor(e,t){let n=Si(t);return e.mul(_n(n)).add(this.up.mul(gn(n))).norm()}aimDir(){return this.dirFor(this.facing,this.pitch)}right(){return this.facing.cross(this.up).norm()}setFacing(e){this.facing=e.onPlane(this.up,this.facing)}tick(e){if(!this.alive)return;let t=this.physics,n=this.terrain;if(this.up=t.upAt(this.position),this.facing=this.facing.onPlane(this.up),this.grounded&&!n.isSolid(this.position.sub(this.up.mul(2)))&&(this.grounded=!1),this.grounded)return;this.velocity=this.velocity.add(t.gravityAt(this.position).mul(e));let i=Math.max(1,Math.ceil(this.velocity.len()*e/3)),r=this.velocity.mul(e/i);for(let a=0;a<i;a++){let o=this.position.add(r);if(n.isSolid(o)){this._land();break}this.position=o}if(!t.bounds.has(this.position)){this.onFell&&this.onFell(this),this.die();return}for(let a of t.planets)if(this.position.dist(a.center)<Math.max(16,a.radius*.2)){this.fell_into_core=!0,this.onFell&&this.onFell(this),this.die();return}}_land(){this.grounded=!0,this.velocity=new ve,this.up=this.physics.upAt(this.position);for(let e=0;e<12&&this.terrain.isSolid(this.position);e++)this.position=this.position.add(this.up)}walk(e,t,n=!1){if(!this.grounded||!this.alive||e===0||this.rooted_turns>0)return;let i=this.terrain,r=this.up,a=this.position,o=this.position.add(this.facing.mul(e*jf*this.walk_mult*t)),l=0;for(;i.isSolid(o)&&l<Qf;)o=o.add(r),l++;if(!i.isSolid(o)){this.position=o;for(let c=0;c<ep;c++){if(i.isSolid(this.position.sub(r)))return;this.position=this.position.sub(r)}if(n){this.position=a;return}this.position=o,this.grounded=!1,this.velocity=new ve}}groundTilt(){if(!this.grounded)return 0;let e=this.up,t=this.facing,n=16,i=[];for(let r of[-n,n]){let a=-24;for(let o=24;o>=-24;o--)if(this.terrain.isSolid(this.position.add(t.mul(r)).add(e.mul(o-1)))){a=o;break}i.push(a)}return qe(tu(Mi(i[1]-i[0],n*2)),-35,35)}heal(e){if(!this.alive)return 0;let t=this.hp;return this.hp=Math.min(ec,this.hp+e),this.hp-t}takeDamage(e){!this.alive||e<=0||(this.hp=Math.max(0,this.hp-e),this.hp===0&&this.die())}die(){this.alive&&(this.alive=!1,this.hp=0,this.is_active=!1)}};var _a=class{constructor(e,t,n,i,r=.15){this.game=e,this.position=t,this.vel=n,this.weapon_id=i,this.unit_ignore_time=r,this.age=0,this.done=!1,this.drill_left=-1,this.homing_target=null,this.trail=[],this.wind_mult=1}tick(e){let t=lt(this.weapon_id),n=this.game,i=n.physics,r=e/ca;for(let a=0;a<ca&&!this.done;a++){if(this.age+=r,this.drill_left>=0){this.drill_left-=r,this.position=this.position.add(this.vel.mul(r)),n.terrain.carve(this.position,t.drill_width??9),n.unitAt(this.position)!==null?this._detonate(!1):(this.drill_left<=0||!i.bounds.has(this.position))&&this._detonate();continue}t.homing&&this.age>t.homing_delay&&this._steer(t,r)||(this.vel=this.vel.add(i.gravityAt(this.position).add(i.wind.mul(this.wind_mult)).mul(r))),this.position=this.position.add(this.vel.mul(r)),i.bounds.has(this.position)?this.age>oa?this._detonate():n.terrain.isSolid(this.position)?t.drill_time?(this.drill_left=t.drill_time,this.vel=this.vel.norm().mul(170)):this._detonate():this.age>this.unit_ignore_time&&this._enemyOrAnyAt(t,this.position)&&this._detonate(!0):this.done=!0}this.trail.push(this.position),this.trail.length>40&&this.trail.shift()}_enemyOrAnyAt(e,t){let n=this.game.unitAt(t);return n===null?!1:!(e.friendly_safe&&n.team===this.game.current_team)}_steer(e,t){let n=this.game;if(this.homing_target===null||!this.homing_target.alive){this.homing_target=null;let h=n.nearestEnemy(this.position,n.current_team);h&&h.bodyCenter().dist(this.position)<=(e.lock_range??1/0)&&(this.homing_target=h)}if(this.homing_target===null)return!1;let i=Math.max(this.vel.len(),420),r=this.vel.norm(),a=this.homing_target.bodyCenter().sub(this.position).norm(),o=r.angleTo(a),l=qe(o,0,e.turn_rate*t),c=a;if(o>1e-6){let h=r.cross(a);h.lenSq()<1e-12&&(h=r.onPlane(new ve(0,1,0)).cross(r)),c=r.rotatedAround(h.norm(),l)}return this.vel=c.mul(i),!0}_detonate(e=!1){this.done=!0,this.game.onDetonation(this.position,this.weapon_id,this.vel,e)}};var tp=.35,np=110,hu=24,fs=class{constructor(e,t,n,i){this.position=e,this.kind=t,this.physics=n,this.terrain=i,this.landed=!1,this.gone=!1,this.expire_round=-1,this.rounds_left=0,this.velocity=new ve}tick(e){if(this.gone)return;let t=this.physics.upAt(this.position).neg();if(this.landed){this.terrain.isSolid(this.position.add(t.mul(2)))||(this.landed=!1);return}this.velocity=this.velocity.add(this.physics.gravityAt(this.position).mul(tp*e)).limitLength(np);let n=this.position.add(this.velocity.mul(e));if(this.terrain.isSolid(n.add(t))){this.landed=!0,this.velocity=new ve;return}this.position=n,this.physics.bounds.has(this.position)||(this.gone=!0)}};var Ma=class Ma{constructor(e,t,n){this.kind="explosion",this.position=e,this.radius=t,this.color=n,this.life=0,this.done=!1,this.duration=Ma.DURATION}};ql(Ma,"DURATION",.6);var Wi=Ma,Sa=class Sa{constructor(e,t,n,i,r){this.kind="beam",this.position=e,this.axis=t,this.width=n,this.delay=i,this.color=r,this.life=0,this.done=!1,this.duration=i+Sa.BEAM_TIME}};ql(Sa,"BEAM_TIME",.6);var xa=Sa,ya=class{constructor(e,t,n){this.kind="text",this.position=e.clone(),this.text=t,this.color=n,this.life=0,this.done=!1,this.duration=1.2}},va=class{constructor(){this.points=[],this.color=new se(1,1,1),this.landing=null,this.miss=!1,this.radius=30,this.charging=!1}showPath(e,t){this.points=e,this.color=t}clear(){this.points=[],this.landing=null}},ps=class{constructor(){this.stars=[],this.nebulae=[],this.sun=new ve(.4,.6,.3).norm(),this.abyss=!1,this.abyss_y=0}_dir(e){let t=e.randfRange(-1,1),n=e.randf()*Math.PI*2,i=Math.sqrt(1-t*t);return new ve(i*Math.cos(n),t,i*Math.sin(n))}generate(e){for(let i=0;i<2600;i++)this.stars.push([this._dir(e),e.randfRange(.6,1.8),e.randfRange(.3,1)]);let t=[new se(.4,.2,.7),new se(.1,.35,.6),new se(.6,.15,.35)];for(let i=0;i<7;i++)this.nebulae.push([this._dir(e),e.randfRange(18,40),t[e.randi()%t.length]]);let n=this._dir(e);this.sun=new ve(n.x,Math.abs(n.y)*.6+.35,n.z).norm()}};var uu={"\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19 \u221E":["Ammo \u221E","Munition \u221E","Munitie \u221E","\u5F3E\u6570 \u221E","\u5F39\u836F \u221E"],\u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E1E\u0E27\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19:["Never hurts your team","Trifft nie dein Team","Raakt nooit je team","\u5473\u65B9\u306B\u306F\u5F53\u305F\u3089\u306A\u3044","\u4E0D\u4F1A\u4F24\u5230\u961F\u53CB"],"\u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E1E\u0E27\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19 (\u0E2E\u0E35\u0E25\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E41\u0E17\u0E19)":["Never hurts your team (heals them instead)","Trifft nie dein Team (heilt es stattdessen)","Raakt nooit je team (geneest het juist)","\u5473\u65B9\u306B\u306F\u5F53\u305F\u3089\u306A\u3044\uFF08\u4EE3\u308F\u308A\u306B\u56DE\u5FA9\uFF09","\u4E0D\u4F1A\u4F24\u5230\u961F\u53CB\uFF08\u6539\u4E3A\u6CBB\u7597\uFF09"],"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E14\u0E32\u0E40\u0E21\u0E08 \u0E41\u0E15\u0E48\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E16\u0E25\u0E48\u0E21\u0E17\u0E33\u0E43\u0E2B\u0E49\u0E1E\u0E27\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19\u0E23\u0E48\u0E27\u0E07\u0E44\u0E14\u0E49":["No damage, but the collapsing ground can drop your own team","Kein Schaden, aber einst\xFCrzender Boden kann dein Team abst\xFCrzen lassen","Geen schade, maar instortende grond kan je eigen team laten vallen","\u30C0\u30E1\u30FC\u30B8\u306A\u3057\u3002\u305F\u3060\u3057\u5D29\u308C\u305F\u5730\u9762\u3067\u5473\u65B9\u3082\u843D\u3061\u308B\u3053\u3068\u304C\u3042\u308B","\u65E0\u4F24\u5BB3\uFF0C\u4F46\u584C\u9677\u7684\u5730\u9762\u53EF\u80FD\u8BA9\u961F\u53CB\u6389\u843D"],"\u0E42\u0E14\u0E19\u0E1E\u0E27\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19\u0E14\u0E49\u0E27\u0E22 \u0E23\u0E30\u0E27\u0E31\u0E07!":["Hurts your own team too, careful!","Trifft auch dein Team, Vorsicht!","Raakt ook je eigen team, pas op!","\u5473\u65B9\u306B\u3082\u5F53\u305F\u308B\u3001\u6CE8\u610F\uFF01","\u4E5F\u4F1A\u4F24\u5230\u961F\u53CB\uFF0C\u5C0F\u5FC3\uFF01"],"\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E1E\u0E25\u0E31\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E01!":["A power crate is falling!","Eine Kraftkiste f\xE4llt!","Er valt een krachtkist!","\u30D1\u30EF\u30FC\u7BB1\u304C\u843D\u4E0B\u4E2D\uFF01","\u80FD\u91CF\u7BB1\u6B63\u5728\u843D\u4E0B\uFF01"],"+%d HP":["+%d HP","+%d LP","+%d HP","+%d HP","+%d HP"],"\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E14\u0E32\u0E40\u0E21\u0E08 +%d%%":["Next shot +%d%% damage","N\xE4chster Schuss +%d%% Schaden","Volgend schot +%d%% schade","\u6B21\u306E\u4E00\u767A \u30C0\u30E1\u30FC\u30B8+%d%%","\u4E0B\u4E00\u53D1\u4F24\u5BB3+%d%%"],\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E22\u0E34\u0E07\u0E0B\u0E49\u0E33\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34:["Next shot fires twice","N\xE4chster Schuss feuert doppelt","Volgend schot vuurt twee keer","\u6B21\u306E\u4E00\u767A\u306F\u81EA\u52D5\u30672\u56DE","\u4E0B\u4E00\u53D1\u81EA\u52A8\u8FDE\u5C04\u4E24\u6B21"],\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E27\u0E32\u0E23\u0E4C\u0E1B:["Next shot is a teleport","N\xE4chster Schuss teleportiert","Volgend schot is een teleport","\u6B21\u306E\u4E00\u767A\u306F\u30EF\u30FC\u30D7\u5F3E","\u4E0B\u4E00\u53D1\u662F\u4F20\u9001\u5F39"],\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E21\u0E35\u0E1E\u0E34\u0E29:["Next shot is poisoned","N\xE4chster Schuss ist giftig","Volgend schot is giftig","\u6B21\u306E\u4E00\u767A\u306F\u6BD2\u5165\u308A","\u4E0B\u4E00\u53D1\u5E26\u6BD2"],"\u0E15\u0E34\u0E14\u0E1E\u0E34\u0E29!":["Poisoned!","Vergiftet!","Vergiftigd!","\u6BD2\uFF01","\u4E2D\u6BD2\uFF01"],"\u0E1E\u0E34\u0E29 -%d":["Poison -%d","Gift -%d","Gif -%d","\u6BD2 -%d","\u4E2D\u6BD2 -%d"],"\u0E27\u0E32\u0E23\u0E4C\u0E1B!":["Teleport!","Teleport!","Teleport!","\u30EF\u30FC\u30D7\uFF01","\u4F20\u9001\uFF01"],"\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E1E\u0E25\u0E32\u0E14!":["Teleport failed!","Teleport fehlgeschlagen!","Teleport mislukt!","\u30EF\u30FC\u30D7\u5931\u6557\uFF01","\u4F20\u9001\u5931\u8D25\uFF01"],"\u0E19\u0E31\u0E14\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E27\u0E32\u0E23\u0E4C\u0E1B (\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49)":["This shot is a teleport (no weapon choice)","Dieser Schuss teleportiert (keine Waffenwahl)","Dit schot is een teleport (geen wapenkeuze)","\u3053\u306E\u4E00\u767A\u306F\u30EF\u30FC\u30D7\u5F3E\uFF08\u6B66\u5668\u9078\u629E\u4E0D\u53EF\uFF09","\u672C\u53D1\u4E3A\u4F20\u9001\u5F39\uFF08\u4E0D\u80FD\u9009\u6B66\u5668\uFF09"],"\u0E14\u0E32\u0E40\u0E21\u0E08 +%d%%":["Damage +%d%%","Schaden +%d%%","Schade +%d%%","\u30C0\u30E1\u30FC\u30B8+%d%%","\u4F24\u5BB3+%d%%"],\u0E22\u0E34\u0E07\u0E0B\u0E49\u0E33:["Double shot","Doppelschuss","Dubbel schot","2\u9023\u5C04","\u8FDE\u5C04"],\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1E\u0E34\u0E29:["Poison shot","Giftschuss","Gifschot","\u6BD2\u5F3E","\u6BD2\u5F39"],"\u0E15\u0E34\u0E14\u0E1E\u0E34\u0E29\u0E2D\u0E35\u0E01 %d \u0E15\u0E32":["Poisoned for %d more turns","Noch %d Z\xFCge vergiftet","Nog %d beurten vergiftigd","\u6BD2 \u3042\u3068%d\u30BF\u30FC\u30F3","\u4E2D\u6BD2\u8FD8\u5269%d\u56DE\u5408"],"\u0E2A\u0E16\u0E32\u0E19\u0E30: ":["Status: ","Status: ","Status: ","\u72B6\u614B: ","\u72B6\u6001: "],"\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E44\u0E1B\u0E08\u0E38\u0E14\u0E17\u0E35\u0E48\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E15\u0E01 \u0E16\u0E49\u0E32\u0E44\u0E1B\u0E22\u0E37\u0E19\u0E15\u0E23\u0E07\u0E19\u0E31\u0E49\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E16\u0E37\u0E2D\u0E27\u0E48\u0E32\u0E1E\u0E25\u0E32\u0E14":["Teleports you to where the shell lands; no room to stand there means a miss.","Teleportiert dich zum Einschlag; ohne Platz zum Stehen ist es verfehlt.","Teleporteert je naar de inslag; geen plek om te staan is een misser.","\u7740\u5F3E\u70B9\u306B\u30EF\u30FC\u30D7\u3002\u7ACB\u3066\u308B\u5834\u6240\u304C\u306A\u3051\u308C\u3070\u5931\u6557\u3002","\u4F20\u9001\u5230\u843D\u70B9\uFF0C\u843D\u70B9\u65E0\u6CD5\u7AD9\u7ACB\u5219\u5931\u8D25\u3002"],"+%d \u0E16\u0E49\u0E32\u0E42\u0E14\u0E19\u0E15\u0E23\u0E07":["+%d on direct hit","+%d bei Volltreffer","+%d bij voltreffer","\u76F4\u6483+%d","\u76F4\u63A5\u547D\u4E2D+%d"],"\u0E40\u0E01\u0E32\u0E30\u0E25\u0E2D\u0E22\u0E40\u0E23\u0E35\u0E22\u0E07\u0E40\u0E1B\u0E47\u0E19 3 \u0E0A\u0E31\u0E49\u0E19 \u0E0A\u0E31\u0E49\u0E19\u0E25\u0E48\u0E32\u0E07\u0E2A\u0E38\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E22\u0E32\u0E27\u0E44\u0E21\u0E48\u0E21\u0E35\u0E0A\u0E48\u0E2D\u0E07 \u0E41\u0E15\u0E48\u0E25\u0E30\u0E15\u0E31\u0E27\u0E40\u0E01\u0E34\u0E14\u0E2A\u0E38\u0E48\u0E21\u0E0A\u0E31\u0E49\u0E19 \u0E22\u0E34\u0E07\u0E02\u0E49\u0E32\u0E21\u0E0A\u0E31\u0E49\u0E19\u0E1C\u0E48\u0E32\u0E19\u0E0A\u0E48\u0E2D\u0E07\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E40\u0E01\u0E32\u0E30":["Floating islands in 3 rows; the bottom row is one unbroken floor. Each unit starts on a random row. Shoot between rows through the gaps","Schwebende Inseln in 3 Reihen; die unterste ist ein durchgehender Boden. Jede Einheit startet auf einer zuf\xE4lligen Reihe. Schie\xDF durch die L\xFCcken","Zwevende eilanden in 3 rijen; de onderste is \xE9\xE9n doorlopende vloer. Elke eenheid start op een willekeurige rij. Schiet door de gaten","\u6D6E\u5CF6\u304C3\u6BB5\u306B\u4E26\u3073\u3001\u6700\u4E0B\u6BB5\u306F\u5207\u308C\u76EE\u306E\u306A\u3044\u5730\u9762\u3002\u5404\u30E6\u30CB\u30C3\u30C8\u306F\u30E9\u30F3\u30C0\u30E0\u306A\u6BB5\u304B\u3089\u958B\u59CB\u3002\u5CF6\u306E\u9699\u9593\u304B\u3089\u6BB5\u3092\u307E\u305F\u3044\u3067\u6483\u3068\u3046","\u6D6E\u5C9B\u52063\u5C42\u6392\u5217\uFF0C\u6700\u5E95\u5C42\u662F\u8FDE\u7EED\u7684\u5730\u9762\u3002\u6BCF\u4E2A\u5355\u4F4D\u968F\u673A\u51FA\u751F\u5728\u4E00\u5C42\u3002\u4ECE\u5C9B\u95F4\u7A7A\u9699\u8DE8\u5C42\u5C04\u51FB"],"\u0E1A\u0E32\u0E40\u0E23\u0E35\u0E22! \u0E01\u0E31\u0E19\u0E14\u0E32\u0E40\u0E21\u0E08\u0E44\u0E14\u0E49 1 \u0E04\u0E23\u0E31\u0E49\u0E07":["Barrier! Blocks one hit","Barriere! Blockt einen Treffer","Barri\xE8re! Blokkeert \xE9\xE9n treffer","\u30D0\u30EA\u30A2\uFF011\u56DE\u30C0\u30E1\u30FC\u30B8\u3092\u9632\u3050","\u62A4\u76FE\uFF01\u62B5\u6321\u4E00\u6B21\u4F24\u5BB3"],"\u0E1A\u0E32\u0E40\u0E23\u0E35\u0E22\u0E01\u0E31\u0E19\u0E44\u0E27\u0E49!":["Blocked by barrier!","Von der Barriere geblockt!","Geblokkeerd door barri\xE8re!","\u30D0\u30EA\u30A2\u304C\u9632\u3044\u3060\uFF01","\u62A4\u76FE\u6321\u4F4F\u4E86\uFF01"],\u0E1A\u0E32\u0E40\u0E23\u0E35\u0E22:["Barrier","Barriere","Barri\xE8re","\u30D0\u30EA\u30A2","\u62A4\u76FE"],"\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E01!":["A warp crate is falling!","Eine Warpkiste f\xE4llt!","Er valt een warpkist!","\u30EF\u30FC\u30D7\u7BB1\u304C\u843D\u4E0B\u4E2D\uFF01","\u4F20\u9001\u7BB1\u6B63\u5728\u843D\u4E0B\uFF01"],\u0E18\u0E32\u0E15\u0E38\u0E15\u0E32\u0E21\u0E04\u0E19\u0E22\u0E34\u0E07:["Shooter's element","Element des Sch\xFCtzen","Element van de schutter","\u6483\u3061\u624B\u306E\u5C5E\u6027","\u5C04\u624B\u5C5E\u6027"],"\u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E23\u0E48\u0E27\u0E21\u0E17\u0E35\u0E21\u0E14\u0E32\u0E40\u0E21\u0E08 +15% \u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E21 (\u0E23\u0E27\u0E21\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07) +30% \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27":["Ends your turn. This round teammates deal +15%; next round the whole team (you too) deals +30%. Once.","Beendet den Zug. Diese Runde machen Verb\xFCndete +15%, n\xE4chste Runde das ganze Team (auch du) +30%. Einmalig.","Be\xEBindigt je beurt. Deze ronde doen teamgenoten +15%, volgende ronde het hele team (jij ook) +30%. Eenmalig.",`\u30BF\u30FC\u30F3\u7D42\u4E86\u3002\u3053\u306E\u30E9\u30A6\u30F3\u30C9\u306F\u5473\u65B9\u306E\u30C0\u30E1\u30FC\u30B8+15%\u3001
\u6B21\u306E\u30E9\u30A6\u30F3\u30C9\u306F\u81EA\u5206\u3092\u542B\u3080\u30C1\u30FC\u30E0\u5168\u54E1+30%\u30021\u56DE\u9650\u308A\u3002`,`\u7ED3\u675F\u56DE\u5408\u3002\u672C\u8F6E\u961F\u53CB\u4F24\u5BB3+15%\uFF0C
\u4E0B\u4E00\u8F6E\u5168\u961F\uFF08\u542B\u81EA\u5DF1\uFF09+30%\u3002\u4EC51\u6B21\u3002`],"\u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E17\u0E35\u0E21\u0E28\u0E31\u0E15\u0E23\u0E39\u0E14\u0E32\u0E40\u0E21\u0E08 -30% \u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49 \u0E41\u0E25\u0E30 -15% \u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27":["Ends your turn. Enemy damage -30% this round and -15% next round. Once.","Beendet den Zug. Gegnerschaden -30% diese Runde und -15% n\xE4chste Runde. Einmalig.","Be\xEBindigt je beurt. Vijandschade -30% deze ronde en -15% volgende ronde. Eenmalig.",`\u30BF\u30FC\u30F3\u7D42\u4E86\u3002\u6575\u306E\u30C0\u30E1\u30FC\u30B8\u3092
\u3053\u306E\u30E9\u30A6\u30F3\u30C9-30%\u3001\u6B21\u306E\u30E9\u30A6\u30F3\u30C9-15%\u30021\u56DE\u9650\u308A\u3002`,`\u7ED3\u675F\u56DE\u5408\u3002\u654C\u65B9\u4F24\u5BB3\u672C\u8F6E-30%\uFF0C
\u4E0B\u4E00\u8F6E-15%\u3002\u4EC51\u6B21\u3002`],"\u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E2E\u0E35\u0E25\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07 30 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E23\u0E48\u0E27\u0E21\u0E17\u0E35\u0E21 10 \u0E41\u0E25\u0E49\u0E27\u0E15\u0E49\u0E19\u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E2E\u0E35\u0E25\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E21\u0E2D\u0E35\u0E01 20 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27":["Ends your turn. Heals you 30 and each teammate 10, then the whole team 20 when the next round starts. Once.","Beendet den Zug. Heilt dich um 30 und Verb\xFCndete um 10, zu Beginn der n\xE4chsten Runde das ganze Team um 20. Einmalig.","Be\xEBindigt je beurt. Heelt jou 30 en teamgenoten 10, bij de volgende ronde het hele team 20. Eenmalig.",`\u30BF\u30FC\u30F3\u7D42\u4E86\u3002\u81EA\u5206\u3092HP30\u3001\u5473\u65B9\u309210\u56DE\u5FA9\u3057\u3001
\u6B21\u306E\u30E9\u30A6\u30F3\u30C9\u958B\u59CB\u6642\u306B\u30C1\u30FC\u30E0\u5168\u54E1\u309220\u56DE\u5FA9\u30021\u56DE\u9650\u308A\u3002`,`\u7ED3\u675F\u56DE\u5408\u3002\u81EA\u5DF1\u56DE\u590D30\u3001\u961F\u53CB\u56DE\u590D10\uFF0C
\u4E0B\u4E00\u8F6E\u5F00\u59CB\u5168\u961F\u518D\u56DE\u590D20\u3002\u4EC51\u6B21\u3002`],"\u0E17\u0E48\u0E32\u0E1E\u0E34\u0E40\u0E28\u0E29\u0E15\u0E32\u0E21\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E17\u0E35\u0E48\u0E40\u0E25\u0E48\u0E19 \u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E40\u0E01\u0E21 \u0E01\u0E14\u0E41\u0E25\u0E49\u0E27\u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E21\u0E35\u0E1C\u0E25 2 \u0E23\u0E2D\u0E1A":["The playing unit's element power. Once per unit per match; ends the turn and lasts 2 rounds.","Elementkraft der Einheit. Einmal pro Einheit und Spiel; beendet den Zug, wirkt 2 Runden.","Elementkracht van de eenheid. E\xE9n keer per eenheid per potje; be\xEBindigt de beurt, werkt 2 rondes.",`\u4F7F\u3046\u30E6\u30CB\u30C3\u30C8\u306E\u5C5E\u6027\u306E\u5FC5\u6BBA\u6280\u30021\u4F531\u8A66\u54081\u56DE\u3002
\u4F7F\u3046\u3068\u30BF\u30FC\u30F3\u7D42\u4E86\u3001\u52B9\u679C\u306F2\u30E9\u30A6\u30F3\u30C9\u3002`,`\u5F53\u524D\u5355\u4F4D\u7684\u5C5E\u6027\u6280\u80FD\uFF0C\u6BCF\u4E2A\u5355\u4F4D\u6BCF\u5C401\u6B21\u3002
\u4F7F\u7528\u5373\u7ED3\u675F\u56DE\u5408\uFF0C\u6548\u679C\u6301\u7EED2\u8F6E\u3002`],\u0E01\u0E14\u0E41\u0E25\u0E49\u0E27\u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35:["Ends the turn right away","Beendet den Zug sofort","Be\xEBindigt de beurt meteen","\u4F7F\u3046\u3068\u3059\u3050\u30BF\u30FC\u30F3\u7D42\u4E86","\u4F7F\u7528\u540E\u7ACB\u5373\u7ED3\u675F\u56DE\u5408"],"\u0E1E\u0E25\u0E31\u0E07\u0E18\u0E32\u0E15\u0E38 \u0E14\u0E32\u0E40\u0E21\u0E08 +%d%%":["Element power: damage +%d%%","Elementkraft: Schaden +%d%%","Elementkracht: schade +%d%%","\u5C5E\u6027\u306E\u529B\uFF1A\u30C0\u30E1\u30FC\u30B8+%d%%","\u5C5E\u6027\u4E4B\u529B\uFF1A\u4F24\u5BB3+%d%%"],"\u0E1E\u0E25\u0E31\u0E07\u0E18\u0E32\u0E15\u0E38 \u0E14\u0E32\u0E40\u0E21\u0E08 -%d%%":["Element power: damage -%d%%","Elementkraft: Schaden -%d%%","Elementkracht: schade -%d%%","\u5C5E\u6027\u306E\u529B\uFF1A\u30C0\u30E1\u30FC\u30B8-%d%%","\u5C5E\u6027\u4E4B\u529B\uFF1A\u4F24\u5BB3-%d%%"],"   \u0E44\u0E21\u0E49: \u0E15\u0E49\u0E19\u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E2E\u0E35\u0E25\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E21 %d":["   Wood: team heals %d next round","   Holz: Team heilt %d n\xE4chste Runde","   Hout: team heelt %d volgende ronde","   \u6728\uFF1A\u6B21\u30E9\u30A6\u30F3\u30C9\u958B\u59CB\u6642\u306B\u30C1\u30FC\u30E0\u56DE\u5FA9%d","   \u6728\uFF1A\u4E0B\u4E00\u8F6E\u5F00\u59CB\u5168\u961F\u56DE\u590D%d"],"   \u0E44\u0E1F: \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E14\u0E32\u0E40\u0E21\u0E08 +%d%% (\u0E23\u0E2D\u0E1A 1/2)":["   Fire: teammates +%d%% (round 1/2)","   Feuer: Verb\xFCndete +%d%% (Runde 1/2)","   Vuur: teamgenoten +%d%% (ronde 1/2)","   \u706B\uFF1A\u5473\u65B9+%d%%\uFF081/2\u30E9\u30A6\u30F3\u30C9\uFF09","   \u706B\uFF1A\u961F\u53CB+%d%%\uFF08\u7B2C1/2\u8F6E\uFF09"],"   \u0E44\u0E1F: \u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E21\u0E14\u0E32\u0E40\u0E21\u0E08 +%d%% (\u0E23\u0E2D\u0E1A 2/2)":["   Fire: whole team +%d%% (round 2/2)","   Feuer: ganzes Team +%d%% (Runde 2/2)","   Vuur: hele team +%d%% (ronde 2/2)","   \u706B\uFF1A\u30C1\u30FC\u30E0\u5168\u54E1+%d%%\uFF082/2\u30E9\u30A6\u30F3\u30C9\uFF09","   \u706B\uFF1A\u5168\u961F+%d%%\uFF08\u7B2C2/2\u8F6E\uFF09"],"   \u0E42\u0E14\u0E19\u0E19\u0E49\u0E33: \u0E14\u0E32\u0E40\u0E21\u0E08 -%d%% (\u0E23\u0E2D\u0E1A %d/2)":["   Water curse: damage -%d%% (round %d/2)","   Wasserfluch: Schaden -%d%% (Runde %d/2)","   Watervloek: schade -%d%% (ronde %d/2)","   \u6C34\u306E\u546A\u3044\uFF1A\u30C0\u30E1\u30FC\u30B8-%d%%\uFF08%d/2\u30E9\u30A6\u30F3\u30C9\uFF09","   \u6C34\u4E4B\u8BC5\u5492\uFF1A\u4F24\u5BB3-%d%%\uFF08\u7B2C%d/2\u8F6E\uFF09"],"\u0E15\u0E31\u0E27\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07 \u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35 2 \u0E23\u0E2D\u0E1A: \u0E44\u0E1F \u0E17\u0E35\u0E21 +15%/+30% \xB7 \u0E19\u0E49\u0E33 \u0E28\u0E31\u0E15\u0E23\u0E39 -30%/-15% \xB7 \u0E44\u0E21\u0E49 \u0E2E\u0E35\u0E25 30,10/20":["Once per unit, ends the turn, 2 rounds: fire team +15%/+30% \xB7 water enemy -30%/-15% \xB7 wood heal 30,10/20","Einmal pro Einheit, beendet den Zug, 2 Runden: Feuer Team +15%/+30% \xB7 Wasser Gegner -30%/-15% \xB7 Holz Heilung 30,10/20","E\xE9n keer per eenheid, be\xEBindigt de beurt, 2 rondes: vuur team +15%/+30% \xB7 water vijand -30%/-15% \xB7 hout heling 30,10/20","1\u4F531\u56DE\u30FB\u30BF\u30FC\u30F3\u7D42\u4E86\u30FB2\u30E9\u30A6\u30F3\u30C9\uFF1A\u706B \u5473\u65B9+15%/+30% \xB7 \u6C34 \u6575-30%/-15% \xB7 \u6728 \u56DE\u5FA930,10/20","\u6BCF\u5355\u4F4D1\u6B21\u3001\u7ED3\u675F\u56DE\u5408\u30012\u8F6E\uFF1A\u706B \u5168\u961F+15%/+30% \xB7 \u6C34 \u654C\u65B9-30%/-15% \xB7 \u6728 \u56DE\u590D30,10/20"],\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E2B\u0E32\u0E22\u0E44\u0E1B:["Warp crate vanished","Warpkiste verschwunden","Warpkist verdwenen","\u30EF\u30FC\u30D7\u7BB1\u304C\u6D88\u3048\u305F","\u4F20\u9001\u7BB1\u6D88\u5931\u4E86"],\u0E44\u0E1F:["Fire","Feuer","Vuur","\u706B","\u706B"],\u0E19\u0E49\u0E33:["Water","Wasser","Water","\u6C34","\u6C34"],\u0E44\u0E21\u0E49:["Wood","Holz","Hout","\u6728","\u6728"],"\u0E18\u0E32\u0E15\u0E38%s":["%s element","Element %s","Element %s","%s\u5C5E\u6027","%s\u5C5E\u6027"],"\u0E15\u0E31\u0E27\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07":["Once per unit","Einmal pro Einheit","E\xE9n keer per eenheid","1\u4F531\u56DE","\u6BCF\u4E2A\u5355\u4F4D1\u6B21"],"\u0E15\u0E31\u0E27\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E40\u0E01\u0E21":["Once per unit per match","Einmal pro Einheit und Spiel","E\xE9n keer per eenheid per potje","1\u4F53\u306B\u3064\u304D1\u8A66\u54081\u56DE","\u6BCF\u4E2A\u5355\u4F4D\u6BCF\u5C401\u6B21"],\u0E43\u0E0A\u0E49\u0E41\u0E25\u0E49\u0E27:["Used","Benutzt","Gebruikt","\u4F7F\u7528\u6E08\u307F","\u5DF2\u4F7F\u7528"],\u0E01\u0E14\u0E41\u0E25\u0E49\u0E27\u0E22\u0E31\u0E07\u0E22\u0E34\u0E07\u0E15\u0E48\u0E2D\u0E43\u0E19\u0E15\u0E32\u0E19\u0E35\u0E49\u0E44\u0E14\u0E49:["You can still fire this turn","Du kannst in diesem Zug noch schie\xDFen","Je kunt deze beurt nog schieten","\u4F7F\u3063\u3066\u3082\u3053\u306E\u30BF\u30FC\u30F3\u306F\u6483\u3066\u308B","\u4F7F\u7528\u540E\u672C\u56DE\u5408\u4ECD\u53EF\u5C04\u51FB"],"   \u0E14\u0E32\u0E40\u0E21\u0E08 +%d%% \u0E2D\u0E35\u0E01 %d \u0E23\u0E2D\u0E1A":["   damage +%d%% for %d more round(s)","   Schaden +%d%% noch %d Runde(n)","   schade +%d%% nog %d ronde(s)","   \u30C0\u30E1\u30FC\u30B8+%d%% \u6B8B\u308A%d\u30E9\u30A6\u30F3\u30C9","   \u4F24\u5BB3+%d%% \u5269%d\u8F6E"],"   \u0E14\u0E32\u0E40\u0E21\u0E08 -%d%% \u0E2D\u0E35\u0E01 %d \u0E23\u0E2D\u0E1A":["   damage -%d%% for %d more round(s)","   Schaden -%d%% noch %d Runde(n)","   schade -%d%% nog %d ronde(s)","   \u30C0\u30E1\u30FC\u30B8-%d%% \u6B8B\u308A%d\u30E9\u30A6\u30F3\u30C9","   \u4F24\u5BB3-%d%% \u5269%d\u8F6E"],"   +%d HP \u0E15\u0E49\u0E19\u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32":["   +%d HP next round","   +%d HP n\xE4chste Runde","   +%d HP volgende ronde","   \u6B21\u306E\u30E9\u30A6\u30F3\u30C9\u958B\u59CB\u6642 HP+%d","   \u4E0B\u4E00\u8F6E\u5F00\u59CB HP+%d"],"\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E21\u0E14\u0E32\u0E40\u0E21\u0E08 +%d%% 2 \u0E23\u0E2D\u0E1A":["Team damage +%d%% for 2 rounds","Team-Schaden +%d%% f\xFCr 2 Runden","Teamschade +%d%% voor 2 rondes","\u30C1\u30FC\u30E0\u306E\u30C0\u30E1\u30FC\u30B8+%d%%\uFF082\u30E9\u30A6\u30F3\u30C9\uFF09","\u5168\u961F\u4F24\u5BB3+%d%%\uFF082\u8F6E\uFF09"],"\u0E28\u0E31\u0E15\u0E23\u0E39\u0E14\u0E32\u0E40\u0E21\u0E08 -%d%% 2 \u0E23\u0E2D\u0E1A":["Enemy damage -%d%% for 2 rounds","Gegnerschaden -%d%% f\xFCr 2 Runden","Vijandschade -%d%% voor 2 rondes","\u6575\u306E\u30C0\u30E1\u30FC\u30B8-%d%%\uFF082\u30E9\u30A6\u30F3\u30C9\uFF09","\u654C\u65B9\u4F24\u5BB3-%d%%\uFF082\u8F6E\uFF09"],"\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32 \u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E15\u0E32\u0E21\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E17\u0E35\u0E48\u0E40\u0E25\u0E48\u0E19 (\u0E44\u0E1F / \u0E19\u0E49\u0E33 / \u0E44\u0E21\u0E49) \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E44\u0E21\u0E48\u0E08\u0E33\u0E01\u0E31\u0E14":["Plasma shell that follows the playing unit's element (fire / water / wood). Unlimited.","Plasmageschoss je nach Element der Einheit (Feuer / Wasser / Holz). Unbegrenzt.","Plasmagranaat volgens het element van de eenheid (vuur / water / hout). Onbeperkt.","\u4F7F\u3046\u30E6\u30CB\u30C3\u30C8\u306E\u5C5E\u6027\uFF08\u706B\u30FB\u6C34\u30FB\u6728\uFF09\u3067\u5909\u308F\u308B\u30D7\u30E9\u30BA\u30DE\u5F3E\u3002\u7121\u5236\u9650\u3002","\u968F\u5F53\u524D\u5355\u4F4D\u5C5E\u6027\uFF08\u706B/\u6C34/\u6728\uFF09\u53D8\u5316\u7684\u7B49\u79BB\u5B50\u5F39\uFF0C\u65E0\u9650\u4F7F\u7528\u3002"],"\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E18\u0E32\u0E15\u0E38\u0E44\u0E1F \u0E41\u0E23\u0E07\u0E2A\u0E38\u0E14\u0E41\u0E15\u0E48\u0E22\u0E34\u0E07\u0E44\u0E14\u0E49\u0E41\u0E04\u0E48\u0E21\u0E38\u0E21\u0E15\u0E48\u0E33 \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E44\u0E21\u0E49\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 25% \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E19\u0E49\u0E33\u0E40\u0E1A\u0E32\u0E25\u0E07 25%":["Fire plasma: strongest, but only low angles. +25% vs wood, -25% vs water.","Feuerplasma: am st\xE4rksten, aber nur flache Winkel. +25% gegen Holz, -25% gegen Wasser.","Vuurplasma: het sterkst, maar alleen lage hoeken. +25% tegen hout, -25% tegen water.",`\u706B\u306E\u30D7\u30E9\u30BA\u30DE\u3002\u6700\u5F37\u3060\u304C\u4F4E\u3044\u89D2\u5EA6\u306E\u307F\u3002
\u6728\u306B+25%\u3001\u6C34\u306B-25%\u3002`,`\u706B\u5C5E\u6027\u7B49\u79BB\u5B50\uFF1A\u6700\u5F3A\u4F46\u53EA\u80FD\u4F4E\u89D2\u5EA6\u3002
\u5BF9\u6728+25%\uFF0C\u5BF9\u6C34-25%\u3002`],"\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E18\u0E32\u0E15\u0E38\u0E19\u0E49\u0E33 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E1E\u0E27\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19 \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E44\u0E1F\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 25% \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E44\u0E21\u0E49\u0E40\u0E1A\u0E32\u0E25\u0E07 25%":["Water plasma: wide blast, spares teammates. +25% vs fire, -25% vs wood.","Wasserplasma: gro\xDFe Explosion, schont Verb\xFCndete. +25% gegen Feuer, -25% gegen Holz.","Waterplasma: brede explosie, spaart teamgenoten. +25% tegen vuur, -25% tegen hout.",`\u6C34\u306E\u30D7\u30E9\u30BA\u30DE\u3002\u7206\u767A\u304C\u5E83\u304F\u5473\u65B9\u306B\u5F53\u305F\u3089\u306A\u3044\u3002
\u706B\u306B+25%\u3001\u6728\u306B-25%\u3002`,`\u6C34\u5C5E\u6027\u7B49\u79BB\u5B50\uFF1A\u7206\u70B8\u8303\u56F4\u5927\uFF0C\u4E0D\u4F24\u961F\u53CB\u3002
\u5BF9\u706B+25%\uFF0C\u5BF9\u6728-25%\u3002`],"\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E18\u0E32\u0E15\u0E38\u0E44\u0E21\u0E49 \u0E22\u0E34\u0E07\u0E44\u0E14\u0E49\u0E17\u0E38\u0E01\u0E21\u0E38\u0E21\u0E16\u0E36\u0E07\u0E15\u0E31\u0E49\u0E07\u0E09\u0E32\u0E01 \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E19\u0E49\u0E33\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 25% \u0E43\u0E2A\u0E48\u0E18\u0E32\u0E15\u0E38\u0E44\u0E1F\u0E40\u0E1A\u0E32\u0E25\u0E07 25%":["Wood plasma: any angle up to straight up. +25% vs water, -25% vs fire.","Holzplasma: jeder Winkel bis senkrecht. +25% gegen Wasser, -25% gegen Feuer.","Houtplasma: elke hoek tot recht omhoog. +25% tegen water, -25% tegen vuur.",`\u6728\u306E\u30D7\u30E9\u30BA\u30DE\u3002\u771F\u4E0A\u307E\u3067\u5168\u89D2\u5EA6OK\u3002
\u6C34\u306B+25%\u3001\u706B\u306B-25%\u3002`,`\u6728\u5C5E\u6027\u7B49\u79BB\u5B50\uFF1A\u53EF\u4EFB\u610F\u89D2\u5EA6\u76F4\u5230\u5782\u76F4\u3002
\u5BF9\u6C34+25%\uFF0C\u5BF9\u706B-25%\u3002`],"\u0E17\u0E48\u0E32\u0E1E\u0E34\u0E40\u0E28\u0E29\u0E15\u0E32\u0E21\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E17\u0E35\u0E48\u0E40\u0E25\u0E48\u0E19 \u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E40\u0E01\u0E21 \u0E01\u0E14\u0E41\u0E25\u0E49\u0E27\u0E22\u0E31\u0E07\u0E22\u0E34\u0E07\u0E15\u0E48\u0E2D\u0E43\u0E19\u0E15\u0E32\u0E19\u0E31\u0E49\u0E19\u0E44\u0E14\u0E49":["The playing unit's element power. Once per unit per match; you can still fire that turn.","Elementkraft der Einheit. Einmal pro Einheit und Spiel; du kannst danach noch schie\xDFen.","Elementkracht van de eenheid. E\xE9n keer per eenheid per potje; je kunt daarna nog schieten.",`\u4F7F\u3046\u30E6\u30CB\u30C3\u30C8\u306E\u5C5E\u6027\u306E\u5FC5\u6BBA\u6280\u30021\u4F531\u8A66\u54081\u56DE\u3002
\u4F7F\u3063\u3066\u3082\u305D\u306E\u30BF\u30FC\u30F3\u306F\u6483\u3066\u308B\u3002`,`\u5F53\u524D\u5355\u4F4D\u7684\u5C5E\u6027\u6280\u80FD\uFF0C\u6BCF\u4E2A\u5355\u4F4D\u6BCF\u5C401\u6B21\u3002
\u4F7F\u7528\u540E\u672C\u56DE\u5408\u4ECD\u53EF\u5C04\u51FB\u3002`],"\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E21\u0E14\u0E32\u0E40\u0E21\u0E08 +25% \u0E40\u0E1B\u0E47\u0E19\u0E40\u0E27\u0E25\u0E32 2 \u0E23\u0E2D\u0E1A (\u0E19\u0E31\u0E1A\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49) \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E01\u0E14\u0E41\u0E25\u0E49\u0E27\u0E22\u0E31\u0E07\u0E22\u0E34\u0E07\u0E15\u0E48\u0E2D\u0E44\u0E14\u0E49":["Your team deals +25% damage for 2 rounds (this one included). Once; you can still fire.","Dein Team macht 2 Runden lang +25% Schaden (diese mitgez\xE4hlt). Einmalig; du kannst noch schie\xDFen.","Je team doet 2 rondes +25% schade (deze meegeteld). Eenmalig; je kunt nog schieten.",`2\u30E9\u30A6\u30F3\u30C9\uFF08\u4ECA\u306E\u30E9\u30A6\u30F3\u30C9\u542B\u3080\uFF09\u30C1\u30FC\u30E0\u306E\u30C0\u30E1\u30FC\u30B8+25%\u3002
1\u56DE\u9650\u308A\u3001\u4F7F\u3063\u3066\u3082\u307E\u3060\u6483\u3066\u308B\u3002`,`2\u8F6E\u5185\uFF08\u542B\u672C\u8F6E\uFF09\u5168\u961F\u4F24\u5BB3+25%\u3002
\u4EC51\u6B21\uFF0C\u4F7F\u7528\u540E\u4ECD\u53EF\u5C04\u51FB\u3002`],"\u0E17\u0E35\u0E21\u0E28\u0E31\u0E15\u0E23\u0E39\u0E14\u0E32\u0E40\u0E21\u0E08 -25% \u0E40\u0E1B\u0E47\u0E19\u0E40\u0E27\u0E25\u0E32 2 \u0E23\u0E2D\u0E1A (\u0E19\u0E31\u0E1A\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49) \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E01\u0E14\u0E41\u0E25\u0E49\u0E27\u0E22\u0E31\u0E07\u0E22\u0E34\u0E07\u0E15\u0E48\u0E2D\u0E44\u0E14\u0E49":["The enemy team deals -25% damage for 2 rounds (this one included). Once; you can still fire.","Das Gegnerteam macht 2 Runden lang -25% Schaden (diese mitgez\xE4hlt). Einmalig; du kannst noch schie\xDFen.","Het vijandelijke team doet 2 rondes -25% schade (deze meegeteld). Eenmalig; je kunt nog schieten.",`2\u30E9\u30A6\u30F3\u30C9\uFF08\u4ECA\u306E\u30E9\u30A6\u30F3\u30C9\u542B\u3080\uFF09\u6575\u30C1\u30FC\u30E0\u306E\u30C0\u30E1\u30FC\u30B8-25%\u3002
1\u56DE\u9650\u308A\u3001\u4F7F\u3063\u3066\u3082\u307E\u3060\u6483\u3066\u308B\u3002`,`2\u8F6E\u5185\uFF08\u542B\u672C\u8F6E\uFF09\u654C\u961F\u4F24\u5BB3-25%\u3002
\u4EC51\u6B21\uFF0C\u4F7F\u7528\u540E\u4ECD\u53EF\u5C04\u51FB\u3002`],"\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E21 +15 HP \u0E17\u0E31\u0E19\u0E17\u0E35 \u0E41\u0E25\u0E30\u0E2D\u0E35\u0E01 15 \u0E15\u0E2D\u0E19\u0E40\u0E23\u0E34\u0E48\u0E21\u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32 (2 \u0E23\u0E2D\u0E1A) \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E01\u0E14\u0E41\u0E25\u0E49\u0E27\u0E22\u0E31\u0E07\u0E22\u0E34\u0E07\u0E15\u0E48\u0E2D\u0E44\u0E14\u0E49":["Your whole team heals 15 HP now and 15 more when the next round starts. Once; you can still fire.","Dein ganzes Team heilt jetzt 15 HP und zu Beginn der n\xE4chsten Runde nochmal 15. Einmalig; du kannst noch schie\xDFen.","Je hele team heelt nu 15 HP en nog 15 bij de volgende ronde. Eenmalig; je kunt nog schieten.",`\u30C1\u30FC\u30E0\u5168\u54E1HP+15\u3001\u6B21\u306E\u30E9\u30A6\u30F3\u30C9\u958B\u59CB\u6642\u306B\u3082\u304615\u3002
1\u56DE\u9650\u308A\u3001\u4F7F\u3063\u3066\u3082\u307E\u3060\u6483\u3066\u308B\u3002`,`\u5168\u961F\u7ACB\u5373\u56DE\u590D15 HP\uFF0C\u4E0B\u4E00\u8F6E\u5F00\u59CB\u518D\u56DE\u590D15\u3002
\u4EC51\u6B21\uFF0C\u4F7F\u7528\u540E\u4ECD\u53EF\u5C04\u51FB\u3002`],"\u0E15\u0E32\u0E21\u0E18\u0E32\u0E15\u0E38: \u0E44\u0E1F \u0E14\u0E32\u0E40\u0E21\u0E08 35 \u0E21\u0E38\u0E21 0-30 \xB7 \u0E19\u0E49\u0E33 30 \u0E21\u0E38\u0E21 0-50 \u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \xB7 \u0E44\u0E21\u0E49 25 \u0E21\u0E38\u0E21 0-90":["By element: fire 35 dmg, 0-30\xB0 \xB7 water 30, 0-50\xB0, wide, spares allies \xB7 wood 25, 0-90\xB0","Je Element: Feuer 35 Schaden, 0-30\xB0 \xB7 Wasser 30, 0-50\xB0, breit, schont Verb\xFCndete \xB7 Holz 25, 0-90\xB0","Per element: vuur 35 schade, 0-30\xB0 \xB7 water 30, 0-50\xB0, breed, spaart teamgenoten \xB7 hout 25, 0-90\xB0","\u5C5E\u6027\u5225\uFF1A\u706B 35\u30C0\u30E1 0-30\xB0 \xB7 \u6C34 30 0-50\xB0 \u5E83\u7BC4\u56F2\u30FB\u5473\u65B9\u7121\u50B7 \xB7 \u6728 25 0-90\xB0","\u6309\u5C5E\u6027\uFF1A\u706B 35\u4F24\u5BB3 0-30\xB0 \xB7 \u6C34 30 0-50\xB0 \u8303\u56F4\u5927\u4E0D\u4F24\u53CB \xB7 \u6728 25 0-90\xB0"],"\u0E15\u0E31\u0E27\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07 \u0E44\u0E21\u0E48\u0E40\u0E2A\u0E35\u0E22\u0E15\u0E32: \u0E44\u0E1F \u0E17\u0E35\u0E21\u0E14\u0E32\u0E40\u0E21\u0E08 +25% \xB7 \u0E19\u0E49\u0E33 \u0E28\u0E31\u0E15\u0E23\u0E39\u0E14\u0E32\u0E40\u0E21\u0E08 -25% \xB7 \u0E44\u0E21\u0E49 \u0E17\u0E35\u0E21 +15 HP (2 \u0E23\u0E2D\u0E1A)":["Once per unit, keeps your turn: fire team dmg +25% \xB7 water enemy dmg -25% \xB7 wood team +15 HP (2 rounds)","Einmal pro Einheit, Zug bleibt: Feuer Team +25% \xB7 Wasser Gegner -25% \xB7 Holz Team +15 HP (2 Runden)","E\xE9n keer per eenheid, beurt blijft: vuur team +25% \xB7 water vijand -25% \xB7 hout team +15 HP (2 rondes)","1\u4F531\u56DE\u30FB\u30BF\u30FC\u30F3\u6D88\u8CBB\u306A\u3057\uFF1A\u706B \u5473\u65B9\u30C0\u30E1+25% \xB7 \u6C34 \u6575\u30C0\u30E1-25% \xB7 \u6728 \u5473\u65B9HP+15\uFF082\u30E9\u30A6\u30F3\u30C9\uFF09","\u6BCF\u5355\u4F4D1\u6B21\u3001\u4E0D\u8017\u56DE\u5408\uFF1A\u706B \u5168\u961F\u4F24\u5BB3+25% \xB7 \u6C34 \u654C\u65B9\u4F24\u5BB3-25% \xB7 \u6728 \u5168\u961F+15 HP\uFF082\u8F6E\uFF09"],"\u0E17\u0E35\u0E21\u0E25\u0E30 3 \u0E18\u0E32\u0E15\u0E38: \u0E44\u0E1F \u0E0A\u0E19\u0E30 \u0E44\u0E21\u0E49 \xB7 \u0E44\u0E21\u0E49 \u0E0A\u0E19\u0E30 \u0E19\u0E49\u0E33 \xB7 \u0E19\u0E49\u0E33 \u0E0A\u0E19\u0E30 \u0E44\u0E1F\n\u0E40\u0E1A\u0E2D\u0E23\u0E4C 1, 5 \u0E41\u0E25\u0E30\u0E17\u0E48\u0E32\u0E1E\u0E34\u0E40\u0E28\u0E29\u0E40\u0E1A\u0E2D\u0E23\u0E4C 0 \u0E40\u0E1B\u0E47\u0E19\u0E44\u0E1B\u0E15\u0E32\u0E21\u0E18\u0E32\u0E15\u0E38":[`3 elements per team: fire beats wood \xB7 wood beats water \xB7 water beats fire
Slots 1, 5 and power 0 follow the unit's element`,`3 Elemente pro Team: Feuer schl\xE4gt Holz \xB7 Holz schl\xE4gt Wasser \xB7 Wasser schl\xE4gt Feuer
Slot 1, 5 und Kraft 0 folgen dem Element`,`3 elementen per team: vuur wint van hout \xB7 hout van water \xB7 water van vuur
Slot 1, 5 en kracht 0 volgen het element`,`\u5404\u30C1\u30FC\u30E03\u5C5E\u6027\uFF1A\u706B\u306F\u6728\u306B\u5F37\u3044\u30FB\u6728\u306F\u6C34\u306B\u5F37\u3044\u30FB\u6C34\u306F\u706B\u306B\u5F37\u3044
1\u30FB5\u756A\u30680\u756A\u306E\u6280\u306F\u5C5E\u6027\u3067\u5909\u308F\u308B`,`\u6BCF\u961F3\u79CD\u5C5E\u6027\uFF1A\u706B\u514B\u6728\xB7\u6728\u514B\u6C34\xB7\u6C34\u514B\u706B
1\u30015\u53F7\u548C0\u53F7\u6280\u80FD\u968F\u5C5E\u6027\u53D8\u5316`],"\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E42\u0E1C\u0E25\u0E48\u0E02\u0E36\u0E49\u0E19\u0E21\u0E32!":["A warp crate appeared!","Eine Warpkiste ist aufgetaucht!","Er is een warpkist verschenen!","\u30EF\u30FC\u30D7\u7BB1\u304C\u51FA\u73FE\uFF01","\u4F20\u9001\u7BB1\u51FA\u73B0\u4E86\uFF01"],\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E2B\u0E32\u0E22\u0E44\u0E1B:["Crate vanished","Kiste verschwunden","Kist verdwenen","\u7BB1\u304C\u6D88\u3048\u305F","\u7BB1\u5B50\u6D88\u5931\u4E86"],\u0E04\u0E38\u0E13:["You","Du","Jij","\u3042\u306A\u305F","\u4F60"],\u0E2D\u0E35\u0E01\u0E1D\u0E48\u0E32\u0E22:["Rival","Gegner","Tegenstander","\u76F8\u624B","\u5BF9\u624B"],\u0E2D\u0E35\u0E01\u0E1D\u0E48\u0E32\u0E22\u0E0A\u0E19\u0E30:["Your rival wins","Dein Gegner gewinnt","Je tegenstander wint","\u76F8\u624B\u306E\u52DD\u3061","\u5BF9\u624B\u83B7\u80DC"],\u0E2D\u0E35\u0E01\u0E1D\u0E48\u0E32\u0E22\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E01\u0E21\u0E41\u0E25\u0E49\u0E27:["Your rival left the game","Dein Gegner hat das Spiel verlassen","Je tegenstander heeft het spel verlaten","\u76F8\u624B\u304C\u30B2\u30FC\u30E0\u3092\u629C\u3051\u307E\u3057\u305F","\u5BF9\u624B\u5DF2\u79BB\u5F00\u6E38\u620F"],\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2A\u0E2D\u0E07\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E15\u0E23\u0E07\u0E01\u0E31\u0E19:["The two devices are out of sync","Die beiden Ger\xE4te sind nicht synchron","De twee apparaten lopen niet gelijk","2\u53F0\u306E\u72B6\u614B\u304C\u305A\u308C\u3066\u3044\u307E\u3059","\u4E24\u53F0\u8BBE\u5907\u7684\u6570\u636E\u4E0D\u4E00\u81F4"],"\u0E23\u0E2D\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E08\u0E32\u0E01\u0E2D\u0E35\u0E01\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07...":["Waiting for the other device...","Warte auf das andere Ger\xE4t...","Wachten op het andere apparaat...","\u76F8\u624B\u306E\u7AEF\u672B\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...","\u6B63\u5728\u7B49\u5F85\u53E6\u4E00\u53F0\u8BBE\u5907..."],\u0E40\u0E01\u0E21\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C\u0E44\u0E21\u0E48\u0E2B\u0E22\u0E38\u0E14\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E21\u0E19\u0E39:["Online games keep running while this menu is open","Online-Spiele laufen weiter, solange dieses Men\xFC offen ist","Online-spellen lopen door terwijl dit menu open is","\u30AA\u30F3\u30E9\u30A4\u30F3\u5BFE\u6226\u306F\u30E1\u30CB\u30E5\u30FC\u4E2D\u3082\u6B62\u307E\u308A\u307E\u305B\u3093","\u5728\u7EBF\u5BF9\u6218\u6253\u5F00\u83DC\u5355\u65F6\u4E0D\u4F1A\u6682\u505C"],"\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C: \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27":["Online: friend joined","Online: Freund ist da","Online: vriend is er","\u30AA\u30F3\u30E9\u30A4\u30F3: \u53CB\u9054\u304C\u53C2\u52A0","\u5728\u7EBF\uFF1A\u597D\u53CB\u5DF2\u52A0\u5165"],\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E14\u0E48\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E23\u0E34\u0E48\u0E21:["Pick a stage to start","W\xE4hle eine Karte","Kies een level","\u30B9\u30C6\u30FC\u30B8\u3092\u9078\u3093\u3067\u958B\u59CB","\u9009\u62E9\u5173\u5361\u5F00\u59CB"],"\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C: \u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E41\u0E25\u0E49\u0E27":["Online: connected","Online: verbunden","Online: verbonden","\u30AA\u30F3\u30E9\u30A4\u30F3: \u63A5\u7D9A\u4E2D","\u5728\u7EBF\uFF1A\u5DF2\u8FDE\u63A5"],\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C:["Play online","Online spielen","Online spelen","\u30AA\u30F3\u30E9\u30A4\u30F3\u5BFE\u6226","\u5728\u7EBF\u5BF9\u6218"],"(2 \u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07)":["(2 devices)","(2 Ger\xE4te)","(2 apparaten)","(2\u53F0)","(2\u53F0\u8BBE\u5907)"],"\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C 2 \u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07":["Online on 2 devices","Online auf 2 Ger\xE4ten","Online op 2 apparaten","2\u53F0\u3067\u30AA\u30F3\u30E9\u30A4\u30F3\u5BFE\u6226","\u4E24\u53F0\u8BBE\u5907\u5728\u7EBF\u5BF9\u6218"],\u0E23\u0E2B\u0E31\u0E2A\u0E2B\u0E49\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13:["Your room code","Dein Raumcode","Jouw kamercode","\u3042\u306A\u305F\u306E\u30EB\u30FC\u30E0\u30B3\u30FC\u30C9","\u4F60\u7684\u623F\u95F4\u53F7"],"\u0E2A\u0E48\u0E07\u0E23\u0E2B\u0E31\u0E2A\u0E19\u0E35\u0E49\u0E43\u0E2B\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \u0E41\u0E25\u0E49\u0E27\u0E23\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07...":["Send this code to a friend and wait for them to join...","Schick diesen Code einem Freund und warte, bis er beitritt...","Stuur deze code naar een vriend en wacht tot die meedoet...","\u3053\u306E\u30B3\u30FC\u30C9\u3092\u53CB\u9054\u306B\u9001\u3063\u3066\u53C2\u52A0\u3092\u5F85\u3061\u307E\u3059...","\u628A\u623F\u95F4\u53F7\u53D1\u7ED9\u597D\u53CB\uFF0C\u7B49\u5F85\u52A0\u5165..."],\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01:["Cancel","Abbrechen","Annuleren","\u30AD\u30E3\u30F3\u30BB\u30EB","\u53D6\u6D88"],"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E2B\u0E49\u0E2D\u0E07 %s ...":["Connecting to room %s ...","Verbinde mit Raum %s ...","Verbinden met kamer %s ...","\u30EB\u30FC\u30E0 %s \u306B\u63A5\u7D9A\u4E2D...","\u6B63\u5728\u8FDE\u63A5\u623F\u95F4 %s ..."],"\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E41\u0E25\u0E49\u0E27!":["Connected!","Verbunden!","Verbonden!","\u63A5\u7D9A\u3057\u307E\u3057\u305F\uFF01","\u5DF2\u8FDE\u63A5\uFF01"],"\u0E23\u0E2D\u0E40\u0E08\u0E49\u0E32\u0E02\u0E2D\u0E07\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E14\u0E48\u0E32\u0E19...":["Waiting for the host to pick a stage...","Warte, bis der Gastgeber eine Karte w\xE4hlt...","Wachten tot de host een level kiest...","\u30DB\u30B9\u30C8\u306E\u30B9\u30C6\u30FC\u30B8\u9078\u629E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059...","\u7B49\u5F85\u623F\u4E3B\u9009\u62E9\u5173\u5361..."],\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E49\u0E2D\u0E07:["Leave room","Raum verlassen","Kamer verlaten","\u30EB\u30FC\u30E0\u3092\u51FA\u308B","\u79BB\u5F00\u623F\u95F4"],\u0E01\u0E32\u0E23\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E2B\u0E25\u0E38\u0E14\u0E41\u0E25\u0E49\u0E27:["The connection was lost","Die Verbindung ist abgebrochen","De verbinding is verbroken","\u63A5\u7D9A\u304C\u5207\u308C\u307E\u3057\u305F","\u8FDE\u63A5\u5DF2\u65AD\u5F00"],"\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E1C\u0E48\u0E32\u0E19\u0E2D\u0E34\u0E19\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E19\u0E47\u0E15 \u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C":["Play a friend over the internet, no server needed","Spiel \xFCbers Internet gegen einen Freund, ohne Server","Speel via internet tegen een vriend, geen server nodig","\u30B5\u30FC\u30D0\u30FC\u4E0D\u8981\u3001\u30CD\u30C3\u30C8\u8D8A\u3057\u306B\u53CB\u9054\u3068\u5BFE\u6226","\u901A\u8FC7\u7F51\u7EDC\u4E0E\u597D\u53CB\u5BF9\u6218\uFF0C\u65E0\u9700\u670D\u52A1\u5668"],\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2B\u0E49\u0E2D\u0E07:["Create room","Raum erstellen","Kamer maken","\u30EB\u30FC\u30E0\u3092\u4F5C\u308B","\u521B\u5EFA\u623F\u95F4"],\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E14\u0E49\u0E27\u0E22\u0E23\u0E2B\u0E31\u0E2A:["Join with code","Mit Code beitreten","Meedoen met code","\u30B3\u30FC\u30C9\u3067\u53C2\u52A0","\u8F93\u5165\u623F\u95F4\u53F7\u52A0\u5165"],\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49:["Close","Schlie\xDFen","Sluiten","\u9589\u3058\u308B","\u5173\u95ED"],\u0E25\u0E1A:["Delete","L\xF6schen","Wissen","\u524A\u9664","\u5220\u9664"],\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07:["Join","Beitreten","Meedoen","\u53C2\u52A0","\u52A0\u5165"],"\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E2B\u0E49\u0E2D\u0E07\u0E19\u0E35\u0E49 \u0E15\u0E23\u0E27\u0E08\u0E23\u0E2B\u0E31\u0E2A\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07":["Room not found. Check the code.","Raum nicht gefunden. Code pr\xFCfen.","Kamer niet gevonden. Controleer de code.","\u30EB\u30FC\u30E0\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u30B3\u30FC\u30C9\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002","\u627E\u4E0D\u5230\u8BE5\u623F\u95F4\uFF0C\u8BF7\u68C0\u67E5\u623F\u95F4\u53F7\u3002"],\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49:["Could not connect","Verbindung fehlgeschlagen","Kan niet verbinden","\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093","\u65E0\u6CD5\u8FDE\u63A5"],"\u0E40\u0E01\u0E32\u0E30\u0E2B\u0E34\u0E19\u0E25\u0E2D\u0E22\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E27\u0E01\u0E32\u0E28 \u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07\u0E14\u0E36\u0E07\u0E25\u0E07\u0E25\u0E48\u0E32\u0E07 \u0E15\u0E01\u0E25\u0E07\u0E44\u0E1B\u0E43\u0E19\u0E0A\u0E31\u0E49\u0E19\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E01\u0E32\u0E28\u0E14\u0E32\u0E27\u0E41\u0E01\u0E4A\u0E2A\u0E22\u0E31\u0E01\u0E29\u0E4C = \u0E15\u0E32\u0E22":["Floating rocks in space. Gravity pulls down; falling into the gas giant below = out.","Schwebende Felsen im All. Die Schwerkraft zieht nach unten; wer in den Gasriesen f\xE4llt, ist raus.","Zwevende rotsen in de ruimte. Zwaartekracht trekt omlaag; wie in de gasreus valt, is af.","\u5B87\u5B99\u306B\u6D6E\u304B\u3076\u5CA9\u306E\u5CF6\u3002\u91CD\u529B\u306F\u4E0B\u5411\u304D\u3001\u4E0B\u306E\u30AC\u30B9\u60D1\u661F\u306B\u843D\u3061\u305F\u3089\u30A2\u30A6\u30C8\u3002","\u6F02\u6D6E\u5728\u592A\u7A7A\u4E2D\u7684\u5CA9\u77F3\u5C9B\u3002\u91CD\u529B\u5411\u4E0B\uFF0C\u6389\u8FDB\u4E0B\u65B9\u7684\u6C14\u6001\u5DE8\u884C\u661F\u5C31\u51FA\u5C40\u3002"],"\u0E09\u0E32\u0E01\u0E43\u0E2B\u0E0D\u0E48\u0E1E\u0E34\u0E40\u0E28\u0E29 \u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E25\u0E2D\u0E22\u0E1F\u0E49\u0E32\u0E1C\u0E37\u0E19\u0E22\u0E31\u0E01\u0E29\u0E4C \u0E2B\u0E25\u0E38\u0E21\u0E25\u0E36\u0E01 \u0E23\u0E48\u0E27\u0E07\u0E22\u0E32\u0E01 \u0E43\u0E0A\u0E49\u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E0B\u0E39\u0E21\u0E14\u0E39\u0E17\u0E31\u0E49\u0E07\u0E09\u0E32\u0E01":["Extra-large map of giant floating plates. Deep craters, hard to fall. Zoom out to see it all.","Extragro\xDFe Karte mit riesigen Schwebeplatten. Tiefe Krater, schwer abzust\xFCrzen.","Extra grote kaart met enorme zwevende platen. Diepe kraters, moeilijk om te vallen.","\u8D85\u5927\u578B\u30DE\u30C3\u30D7\u3002\u5DE8\u5927\u306A\u6D6E\u904A\u5927\u5730\u3067\u7A74\u306F\u6DF1\u304F\u3001\u843D\u3061\u306B\u304F\u3044\u3002","\u8D85\u5927\u5730\u56FE\uFF0C\u5DE8\u5927\u7684\u6D6E\u7A7A\u5927\u9646\uFF0C\u5751\u6DF1\u4E0D\u6613\u5760\u843D\u3002"],"\u0E41\u0E19\u0E27\u0E2B\u0E34\u0E19\u0E40\u0E1B\u0E23\u0E32\u0E30 \u0E1E\u0E37\u0E49\u0E19\u0E1A\u0E32\u0E07 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E30\u0E25\u0E38\u0E07\u0E48\u0E32\u0E22 \u0E43\u0E0A\u0E49 Void Driller \u0E01\u0E31\u0E1A Star Cluster \u0E17\u0E33\u0E43\u0E2B\u0E49\u0E28\u0E31\u0E15\u0E23\u0E39\u0E23\u0E48\u0E27\u0E07":["Brittle reef with thin ground. Use Void Driller and Star Cluster to make enemies fall.","Br\xFCchiges Riff mit d\xFCnnem Boden. Mit Void Driller und Star Cluster st\xFCrzen Gegner ab.","Bros rif met dunne grond. Laat vijanden vallen met Void Driller en Star Cluster.","\u3082\u308D\u3044\u5CA9\u7901\u3002\u5730\u9762\u304C\u8584\u304F\u8CAB\u901A\u3057\u3084\u3059\u3044\u3002Void Driller\u3068Star Cluster\u3067\u6575\u3092\u843D\u3068\u305D\u3046\u3002","\u6613\u788E\u7684\u5CA9\u7901\uFF0C\u5730\u9762\u5F88\u8584\u5BB9\u6613\u70B8\u7A7F\u3002\u7528Void Driller\u548CStar Cluster\u8BA9\u654C\u4EBA\u5760\u843D\u3002"],"\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E32\u0E21\u0E32\u0E01 \u0E40\u0E1B\u0E47\u0E19\u0E02\u0E31\u0E49\u0E19\u0E1A\u0E31\u0E19\u0E44\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32\u0E2A\u0E39\u0E07\u0E0A\u0E31\u0E19 \u0E22\u0E34\u0E07\u0E17\u0E30\u0E25\u0E38\u0E22\u0E32\u0E01 \u0E1A\u0E32\u0E07\u0E15\u0E31\u0E27\u0E40\u0E01\u0E34\u0E14\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E34\u0E21\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32":["Very thick ground in steep cliff terraces. Hard to blast through; some units start on a cliff edge.","Sehr dicker Boden mit steilen Klippenstufen. Schwer zu durchschie\xDFen; manche starten an der Kante.","Zeer dikke grond met steile kliftrappen. Moeilijk doorheen te schieten; sommigen starten aan de rand.","\u3068\u3066\u3082\u5206\u539A\u3044\u5927\u5730\u3068\u5207\u308A\u7ACB\u3063\u305F\u5D16\u306E\u6BB5\u3005\u3002\u6483\u3061\u629C\u304D\u306B\u304F\u304F\u3001\u5D16\u3063\u3077\u3061\u304B\u3089\u59CB\u307E\u308B\u30AD\u30E3\u30E9\u3082\u3044\u308B\u3002","\u6781\u539A\u7684\u5927\u5730\uFF0C\u9636\u68AF\u72B6\u7684\u9661\u5CED\u60AC\u5D16\uFF0C\u5F88\u96BE\u70B8\u7A7F\u3002\u6709\u4E9B\u89D2\u8272\u4F1A\u51FA\u751F\u5728\u60AC\u5D16\u8FB9\u3002"],"\u0E14\u0E32\u0E27\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E14\u0E27\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07\u0E14\u0E36\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E43\u0E08\u0E01\u0E25\u0E32\u0E07\u0E14\u0E32\u0E27 \u0E22\u0E34\u0E07\u0E42\u0E04\u0E49\u0E07\u0E2D\u0E49\u0E2D\u0E21\u0E14\u0E32\u0E27\u0E44\u0E1B\u0E2B\u0E32\u0E28\u0E31\u0E15\u0E23\u0E39\u0E2D\u0E35\u0E01\u0E1D\u0E31\u0E48\u0E07\u0E44\u0E14\u0E49":["One giant planet pulling toward its core. Curve your shots around it to reach the far side.","Ein Riesenplanet, der zum Kern zieht. Schie\xDFe um ihn herum auf die andere Seite.","E\xE9n reuzenplaneet die naar zijn kern trekt. Schiet eromheen naar de overkant.","\u4E2D\u5FC3\u3078\u5F15\u304D\u5BC4\u305B\u308B\u5DE8\u5927\u60D1\u661F\u304C\u3072\u3068\u3064\u3002\u5F3E\u3092\u66F2\u3052\u3066\u88CF\u5074\u306E\u6575\u3092\u72D9\u304A\u3046\u3002","\u4E00\u9897\u5DE8\u5927\u7684\u661F\u7403\uFF0C\u5F15\u529B\u6307\u5411\u6838\u5FC3\u3002\u7ED5\u7740\u661F\u7403\u5C04\u51FB\u53E6\u4E00\u4FA7\u7684\u654C\u4EBA\u3002"],\u0E1B\u0E34\u0E14:["Off","Aus","Uit","\u30AA\u30D5","\u5173"],\u0E2A\u0E31\u0E49\u0E19:["Short","Kurz","Kort","\u77ED\u3044","\u77ED"],\u0E01\u0E25\u0E32\u0E07:["Medium","Mittel","Middel","\u4E2D","\u4E2D"],\u0E22\u0E32\u0E27:["Long","Lang","Lang","\u9577\u3044","\u957F"],\u0E40\u0E15\u0E47\u0E21\u0E40\u0E2A\u0E49\u0E19:["Full","Voll","Volledig","\u5168\u90E8","\u5B8C\u6574"],\u0E0A\u0E49\u0E32\u0E21\u0E32\u0E01:["Very slow","Sehr langsam","Zeer traag","\u3068\u3066\u3082\u9045\u3044","\u5F88\u6162"],\u0E0A\u0E49\u0E32:["Slow","Langsam","Traag","\u9045\u3044","\u6162"],\u0E1B\u0E01\u0E15\u0E34:["Normal","Normal","Normaal","\u666E\u901A","\u666E\u901A"],\u0E40\u0E23\u0E47\u0E27:["Fast","Schnell","Snel","\u901F\u3044","\u5FEB"],\u0E07\u0E48\u0E32\u0E22:["Easy","Leicht","Makkelijk","\u3084\u3055\u3057\u3044","\u7B80\u5355"],\u0E22\u0E32\u0E01:["Hard","Schwer","Moeilijk","\u3080\u305A\u304B\u3057\u3044","\u56F0\u96BE"],\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34:["Auto","Auto","Auto","\u81EA\u52D5","\u81EA\u52A8"],\u0E40\u0E1B\u0E34\u0E14:["On","An","Aan","\u30AA\u30F3","\u5F00"],"\u0E40\u0E2A\u0E49\u0E19\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35: %s \u203A":["Aim guide: %s \u203A","Zielhilfe: %s \u203A","Richtlijn: %s \u203A","\u7167\u6E96\u7DDA: %s \u203A","\u5F39\u9053\u7EBF: %s \u203A"],"\u0E2B\u0E21\u0E38\u0E19\u0E1B\u0E37\u0E19: %s \u203A":["Aim speed: %s \u203A","Zielen: %s \u203A","Richten: %s \u203A","\u7167\u6E96\u901F\u5EA6: %s \u203A","\u7784\u51C6\u901F\u5EA6: %s \u203A"],"\u0E41\u0E16\u0E1A\u0E0A\u0E32\u0E23\u0E4C\u0E08: %s \u203A":["Charge: %s \u203A","Laden: %s \u203A","Laden: %s \u203A","\u30C1\u30E3\u30FC\u30B8: %s \u203A","\u84C4\u529B: %s \u203A"],"\u0E1A\u0E2D\u0E17: %s \u203A":["Bot: %s \u203A","Bot: %s \u203A","Bot: %s \u203A","\u30DC\u30C3\u30C8: %s \u203A","\u7535\u8111: %s \u203A"],"\u0E1B\u0E38\u0E48\u0E21\u0E1A\u0E19\u0E08\u0E2D: %s \u203A":["Touch keys: %s \u203A","Touch: %s \u203A","Knoppen: %s \u203A","\u753B\u9762\u30DC\u30BF\u30F3: %s \u203A","\u89E6\u5C4F\u6309\u94AE: %s \u203A"],"\u0E40\u0E01\u0E21\u0E22\u0E34\u0E07\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E1C\u0E25\u0E31\u0E14\u0E15\u0E32\u0E43\u0E19\u0E2D\u0E27\u0E01\u0E32\u0E28  \xB7  \u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E41\u0E25\u0E49\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E14\u0E48\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E23\u0E34\u0E48\u0E21":["Turn-based space artillery  \xB7  pick your settings, then a stage","Rundenbasierte Weltraum-Artillerie  \xB7  Einstellungen w\xE4hlen, dann eine Karte","Ruimte-artillerie in beurten  \xB7  kies je instellingen en dan een level","\u30BF\u30FC\u30F3\u5236\u306E\u5B87\u5B99\u7832\u6483\u30B2\u30FC\u30E0  \xB7  \u8A2D\u5B9A\u3092\u9078\u3093\u3067\u304B\u3089\u30B9\u30C6\u30FC\u30B8\u3092\u9078\u629E","\u56DE\u5408\u5236\u592A\u7A7A\u70AE\u6218  \xB7  \u5148\u9009\u8BBE\u7F6E\uFF0C\u518D\u9009\u5173\u5361"],"\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19 / \u0E2D\u0E32\u0E27\u0E38\u0E18":["How to play","Anleitung","Uitleg","\u904A\u3073\u65B9","\u73A9\u6CD5"],\u0E40\u0E15\u0E47\u0E21\u0E08\u0E2D:["Fullscreen","Vollbild","Volledig","\u5168\u753B\u9762","\u5168\u5C4F"],"\u0E14\u0E48\u0E32\u0E19 %d: %s":["Stage %d: %s","Karte %d: %s","Level %d: %s","\u30B9\u30C6\u30FC\u30B8 %d: %s","\u5173\u5361 %d: %s"],"\u0E41\u0E15\u0E30/\u0E04\u0E25\u0E34\u0E01\u0E14\u0E48\u0E32\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14\u0E40\u0E25\u0E02 1-%d \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E23\u0E34\u0E48\u0E21":["Tap/click a stage or press 1-%d to start","Karte antippen/anklicken oder 1-%d dr\xFCcken","Tik/klik op een level of druk op 1-%d","\u30B9\u30C6\u30FC\u30B8\u3092\u30BF\u30C3\u30D7\uFF0F\u30AF\u30EA\u30C3\u30AF\u3001\u307E\u305F\u306F1-%d\u30AD\u30FC\u3067\u958B\u59CB","\u70B9\u51FB\u5173\u5361\u6216\u63091-%d\u5F00\u59CB"],\u0E40\u0E23\u0E34\u0E48\u0E21\u0E40\u0E01\u0E21:["Start","Spiel starten","Starten","\u30B9\u30BF\u30FC\u30C8","\u5F00\u59CB\u6E38\u620F"],\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19:["Player","Spieler","Speler","\u30D7\u30EC\u30A4\u30E4\u30FC","\u73A9\u5BB6"],\u0E1A\u0E2D\u0E17:["Bot","Bot","Bot","\u30DC\u30C3\u30C8","\u7535\u8111"],"\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 %d%%":["Next shot +%d%%","N\xE4chster Schuss +%d%%","Volgend schot +%d%%","\u6B21\u306E\u5F3E +%d%%","\u4E0B\u4E00\u53D1 +%d%%"],"\u0E15\u0E34\u0E14\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22!":["Snared!","Gefangen!","Gevangen!","\u6355\u7372\uFF01","\u88AB\u56F0\u4F4F\uFF01"],"\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E40\u0E2A\u0E1A\u0E35\u0E22\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E01!":["Supply crate incoming!","Nachschubkiste kommt!","Voorraadkist komt eraan!","\u88DC\u7D66\u7BB1\u304C\u843D\u4E0B\u4E2D\uFF01","\u8865\u7ED9\u7BB1\u6B63\u5728\u843D\u4E0B\uFF01"],"+1 \u0E19\u0E31\u0E14 \u0E40\u0E1A\u0E2D\u0E23\u0E4C %d %s":["+1 ammo: %d %s","+1 Munition: %d %s","+1 munitie: %d %s","\u5F3E\u85AC+1: %d %s","\u5F39\u836F+1: %d %s"],"%s \u0E15\u0E01\u0E25\u0E07\u0E44\u0E1B\u0E43\u0E19\u0E41\u0E01\u0E19\u0E14\u0E32\u0E27!":["%s fell into the planet's core!","%s ist in den Planetenkern gest\xFCrzt!","%s is in de planeetkern gevallen!","%s\u306F\u60D1\u661F\u306E\u6838\u306B\u843D\u3061\u305F\uFF01","%s\u6389\u8FDB\u4E86\u661F\u7403\u6838\u5FC3\uFF01"],"%s \u0E2B\u0E32\u0E22\u0E44\u0E1B\u0E43\u0E19\u0E2D\u0E27\u0E01\u0E32\u0E28!":["%s is lost in space!","%s ist im All verschollen!","%s is verdwenen in de ruimte!","%s\u306F\u5B87\u5B99\u306B\u6D88\u3048\u305F\uFF01","%s\u6D88\u5931\u5728\u592A\u7A7A\u4E2D\uFF01"],"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 %d%%":["This round: weapons +%d%% damage","Diese Runde: Waffen +%d%% Schaden","Deze ronde: wapens +%d%% schade","\u3053\u306E\u30E9\u30A6\u30F3\u30C9\uFF1A\u653B\u6483\u529B +%d%%","\u672C\u56DE\u5408\uFF1A\u6B66\u5668\u4F24\u5BB3 +%d%%"],"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E40\u0E1A\u0E32\u0E25\u0E07 %d%%":["This round: weapons -%d%% damage","Diese Runde: Waffen -%d%% Schaden","Deze ronde: wapens -%d%% schade","\u3053\u306E\u30E9\u30A6\u30F3\u30C9\uFF1A\u653B\u6483\u529B -%d%%","\u672C\u56DE\u5408\uFF1A\u6B66\u5668\u4F24\u5BB3 -%d%%"],"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E40\u0E27\u0E25\u0E32\u0E15\u0E48\u0E2D\u0E15\u0E32\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E02\u0E36\u0E49\u0E19 %d \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35":["This round: +%d s per turn","Diese Runde: +%d s pro Zug","Deze ronde: +%d s per beurt","\u3053\u306E\u30E9\u30A6\u30F3\u30C9\uFF1A\u6301\u3061\u6642\u9593 +%d\u79D2","\u672C\u56DE\u5408\uFF1A\u6BCF\u56DE\u5408\u65F6\u95F4 +%d\u79D2"],"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E40\u0E27\u0E25\u0E32\u0E15\u0E48\u0E2D\u0E15\u0E32\u0E25\u0E14\u0E25\u0E07 %d \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35":["This round: -%d s per turn","Diese Runde: -%d s pro Zug","Deze ronde: -%d s per beurt","\u3053\u306E\u30E9\u30A6\u30F3\u30C9\uFF1A\u6301\u3061\u6642\u9593 -%d\u79D2","\u672C\u56DE\u5408\uFF1A\u6BCF\u56DE\u5408\u65F6\u95F4 -%d\u79D2"],"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E27\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E01\u0E27\u0E49\u0E32\u0E07\u0E02\u0E36\u0E49\u0E19 %d%%":["This round: blasts +%d%% wider","Diese Runde: Explosionen +%d%% gr\xF6\xDFer","Deze ronde: explosies +%d%% groter","\u3053\u306E\u30E9\u30A6\u30F3\u30C9\uFF1A\u7206\u767A\u7BC4\u56F2 +%d%%","\u672C\u56DE\u5408\uFF1A\u7206\u70B8\u8303\u56F4 +%d%%"],"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E27\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E41\u0E04\u0E1A\u0E25\u0E07 %d%%":["This round: blasts -%d%% smaller","Diese Runde: Explosionen -%d%% kleiner","Deze ronde: explosies -%d%% kleiner","\u3053\u306E\u30E9\u30A6\u30F3\u30C9\uFF1A\u7206\u767A\u7BC4\u56F2 -%d%%","\u672C\u56DE\u5408\uFF1A\u7206\u70B8\u8303\u56F4 -%d%%"],"\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E21\u0E32\u0E15\u0E23\u0E10\u0E32\u0E19 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E14\u0E32\u0E40\u0E21\u0E08\u0E2A\u0E39\u0E07 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E44\u0E21\u0E48\u0E08\u0E33\u0E01\u0E31\u0E14":["Standard plasma shell. Wide blast, high damage, unlimited.","Standard-Plasmagranate. Gro\xDFe Explosion, hoher Schaden, unbegrenzt.","Standaard plasmagranaat. Grote explosie, hoge schade, onbeperkt.","\u6A19\u6E96\u306E\u30D7\u30E9\u30BA\u30DE\u5F3E\u3002\u7206\u767A\u7BC4\u56F2\u304C\u5E83\u304F\u9AD8\u5A01\u529B\u3001\u7121\u5236\u9650\u3002","\u6807\u51C6\u7B49\u79BB\u5B50\u5F39\u3002\u7206\u70B8\u8303\u56F4\u5927\u3001\u4F24\u5BB3\u9AD8\uFF0C\u65E0\u9650\u4F7F\u7528\u3002"],"\u0E01\u0E23\u0E30\u0E17\u0E1A\u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E25\u0E39\u0E01\u0E22\u0E48\u0E2D\u0E22 5 \u0E25\u0E39\u0E01 \u0E16\u0E49\u0E32\u0E42\u0E14\u0E19\u0E15\u0E31\u0E27\u0E28\u0E31\u0E15\u0E23\u0E39\u0E08\u0E31\u0E07 \u0E46 \u0E41\u0E15\u0E01 8 \u0E25\u0E39\u0E01 \u0E01\u0E34\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E2B\u0E32\u0E22\u0E44\u0E1B\u0E40\u0E22\u0E2D\u0E30 \u0E17\u0E33\u0E43\u0E2B\u0E49\u0E28\u0E31\u0E15\u0E23\u0E39\u0E23\u0E48\u0E27\u0E07\u0E44\u0E14\u0E49":["Splits into 5 bomblets on impact, 8 on a direct hit. Eats lots of ground so enemies fall.","Zerf\xE4llt beim Aufprall in 5 Bomblets, bei Volltreffer in 8. Frisst viel Boden, Gegner st\xFCrzen ab.","Splitst bij inslag in 5 bommetjes, bij een voltreffer in 8. Vreet veel grond weg zodat vijanden vallen.",`\u7740\u5F3E\u3067\u5B50\u5F3E5\u500B\u306B\u5206\u88C2\u3001\u76F4\u6483\u306A\u30898\u500B\u3002
\u5730\u9762\u3092\u5927\u304D\u304F\u524A\u308A\u3001\u6575\u3092\u843D\u3068\u3059\u3002`,`\u843D\u5730\u5206\u88C2\u62105\u9897\u5B50\u5F39\uFF0C\u76F4\u63A5\u547D\u4E2D\u5206\u88C28\u9897\u3002
\u5927\u91CF\u524A\u53BB\u5730\u9762\uFF0C\u8BA9\u654C\u4EBA\u5760\u843D\u3002`],"\u0E40\u0E08\u0E32\u0E30\u0E17\u0E30\u0E25\u0E38\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E2D\u0E38\u0E42\u0E21\u0E07\u0E04\u0E4C\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E17\u0E25\u0E32\u0E22\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E25\u0E38\u0E21\u0E43\u0E2B\u0E0D\u0E48 (\u0E23\u0E31\u0E28\u0E21\u0E35 78) \u0E17\u0E33\u0E43\u0E2B\u0E49\u0E28\u0E31\u0E15\u0E23\u0E39\u0E23\u0E48\u0E27\u0E07 \u0E14\u0E32\u0E40\u0E21\u0E08 10 \u0E16\u0E49\u0E32\u0E42\u0E14\u0E19\u0E15\u0E31\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E08\u0E32\u0E30\u0E1E\u0E37\u0E49\u0E19 +20 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E23\u0E2D\u0E1A 2":["Bores a wide tunnel, then collapses a big crater (radius 78) so enemies fall. 10 damage, +20 if it hits a unit before drilling. From round 2.","Bohrt einen breiten Tunnel und rei\xDFt einen Krater (Radius 78) auf. 10 Schaden, +20 bei Treffer vor dem Bohren. Ab Runde 2.","Boort een brede tunnel en slaat een krater (straal 78). 10 schade, +20 als hij een eenheid raakt v\xF3\xF3r het boren. Vanaf ronde 2.",`\u5E83\u3044\u30C8\u30F3\u30CD\u30EB\u3092\u6398\u308A\u3001\u5927\u7A74\uFF08\u534A\u5F8478\uFF09\u3067\u6575\u3092\u843D\u3068\u3059\u3002
\u30C0\u30E1\u30FC\u30B810\u3001\u6398\u308B\u524D\u306B\u76F4\u6483\u306A\u3089+20\u3002\u30E9\u30A6\u30F3\u30C92\u304B\u3089\u3002`,`\u94BB\u51FA\u5BBD\u96A7\u9053\u540E\u584C\u6210\u5927\u5751\uFF08\u534A\u5F8478\uFF09\u8BA9\u654C\u4EBA\u5760\u843D\u3002
\u4F24\u5BB310\uFF0C\u94BB\u5730\u524D\u76F4\u63A5\u547D\u4E2D+20\u3002\u7B2C2\u8F6E\u8D77\u53EF\u7528\u3002`],"\u0E22\u0E34\u0E07\u0E44\u0E14\u0E49 2 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E43\u0E19\u0E15\u0E32\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E14\u0E49\u0E27\u0E22\u0E21\u0E38\u0E21\u0E41\u0E25\u0E30\u0E41\u0E23\u0E07\u0E40\u0E14\u0E34\u0E21 \u0E19\u0E31\u0E14\u0E17\u0E35\u0E48\u0E2A\u0E2D\u0E07\u0E0B\u0E49\u0E33\u0E08\u0E38\u0E14\u0E40\u0E14\u0E34\u0E21\u0E43\u0E2B\u0E49\u0E2B\u0E25\u0E38\u0E21\u0E25\u0E36\u0E01\u0E02\u0E36\u0E49\u0E19":["Fires twice in one turn with the same aim and power; the second shell digs deeper.","Feuert zweimal pro Zug mit gleichem Winkel und gleicher Kraft; der zweite Schuss gr\xE4bt tiefer.","Vuurt twee keer per beurt met dezelfde hoek en kracht; het tweede schot graaft dieper.",`\u540C\u3058\u89D2\u5EA6\u3068\u5F37\u3055\u30671\u30BF\u30FC\u30F3\u306B2\u56DE\u6483\u3064\u3002
2\u767A\u76EE\u3067\u7A74\u304C\u3055\u3089\u306B\u6DF1\u304F\u306A\u308B\u3002`,`\u4E00\u56DE\u5408\u4EE5\u76F8\u540C\u89D2\u5EA6\u548C\u529B\u5EA6\u53D1\u5C04\u4E24\u6B21\uFF0C
\u7B2C\u4E8C\u53D1\u8BA9\u5751\u66F4\u6DF1\u3002`],"\u0E22\u0E34\u0E07 3 \u0E19\u0E31\u0E14\u0E41\u0E1A\u0E1A\u0E1E\u0E31\u0E14 \u0E17\u0E35\u0E25\u0E30\u0E19\u0E31\u0E14\u0E2B\u0E48\u0E32\u0E07\u0E01\u0E31\u0E19 0.5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35 \u0E40\u0E25\u0E47\u0E07\u0E44\u0E14\u0E49\u0E17\u0E38\u0E01\u0E21\u0E38\u0E21 \u0E25\u0E39\u0E01\u0E02\u0E49\u0E32\u0E07\u0E42\u0E14\u0E19\u0E25\u0E21\u0E41\u0E23\u0E07\u0E01\u0E27\u0E48\u0E32\u0E25\u0E39\u0E01\u0E2B\u0E25\u0E31\u0E01 \u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E23\u0E48\u0E27\u0E21\u0E17\u0E35\u0E21\n\u0E43\u0E0A\u0E49\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E04\u0E19\u0E22\u0E34\u0E07 \u0E0A\u0E19\u0E30\u0E18\u0E32\u0E15\u0E38 +25% \u0E41\u0E1E\u0E49\u0E18\u0E32\u0E15\u0E38 -25%":[`Fires 3 shells in a fan, one every 0.5 s, at any angle. The side shells drift more with the wind. Never hurts teammates.
Uses the shooter's element: +25% vs the element it beats, -25% vs the one that beats it.`,`Feuert 3 Granaten im F\xE4cher, alle 0,5 s eine, in jedem Winkel. Die \xE4u\xDFeren treibt der Wind st\xE4rker ab. Trifft nie Verb\xFCndete.
Nutzt das Element des Sch\xFCtzen: +25% gegen das unterlegene, -25% gegen das \xFCberlegene Element.`,`Vuurt 3 granaten in een waaier, elke 0,5 s \xE9\xE9n, in elke hoek. De buitenste drijven meer af met de wind. Raakt nooit teamgenoten.
Gebruikt het element van de schutter: +25% tegen het zwakkere, -25% tegen het sterkere element.`,`3\u767A\u3092\u6247\u72B6\u306B0.5\u79D2\u305A\u3064\u9806\u306B\u767A\u5C04\u3001\u89D2\u5EA6\u5236\u9650\u306A\u3057\u3002
\u5916\u5074\u306E2\u767A\u306F\u98A8\u306E\u5F71\u97FF\u3092\u5F37\u304F\u53D7\u3051\u308B\u3002\u5473\u65B9\u306B\u306F\u5F53\u305F\u3089\u306A\u3044\u3002
\u6483\u3064\u30E6\u30CB\u30C3\u30C8\u306E\u5C5E\u6027\uFF1A\u6709\u5229+25%\u3001\u4E0D\u5229-25%\u3002`,`\u6247\u5F62\u53D1\u5C043\u53D1\uFF0C\u6BCF0.5\u79D2\u4E00\u53D1\uFF0C\u4EFB\u610F\u89D2\u5EA6\uFF0C
\u4E24\u4FA7\u7684\u5F39\u53D7\u98CE\u5F71\u54CD\u66F4\u5927\uFF0C\u4E0D\u4F24\u961F\u53CB\u3002
\u4F7F\u7528\u5C04\u624B\u5C5E\u6027\uFF1A\u514B\u5236+25%\uFF0C\u88AB\u514B-25%\u3002`],"\u0E1B\u0E25\u0E14\u0E25\u0E47\u0E2D\u0E01\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E37\u0E2D\u0E14\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19 40% \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E23\u0E38\u0E19\u0E41\u0E23\u0E07\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14\u0E43\u0E19\u0E40\u0E01\u0E21 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27":["Unlocks at 40% HP or less. The strongest blast in the game, one use.","Ab 40% HP oder weniger verf\xFCgbar. Die st\xE4rkste Explosion im Spiel, einmal nutzbar.","Beschikbaar bij 40% HP of minder. De zwaarste explosie van het spel, \xE9\xE9n keer.","HP40%\u4EE5\u4E0B\u3067\u89E3\u653E\u3002\u30B2\u30FC\u30E0\u6700\u5F37\u306E\u7206\u767A\u30011\u56DE\u9650\u308A\u3002","HP\u4E0D\u9AD8\u4E8E40%\u65F6\u89E3\u9501\u3002\u6E38\u620F\u4E2D\u6700\u5F3A\u7684\u7206\u70B8\uFF0C\u4EC5\u9650\u4E00\u6B21\u3002"],"\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22\u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E28\u0E31\u0E15\u0E23\u0E39\u0E43\u0E19\u0E27\u0E07\u0E42\u0E14\u0E19\u0E2A\u0E38\u0E48\u0E21\u0E21\u0E38\u0E21\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E21\u0E48 \u0E41\u0E25\u0E30\u0E08\u0E30\u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E2B\u0E21\u0E38\u0E19\u0E1B\u0E37\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E43\u0E19\u0E15\u0E32\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07\n\u0E16\u0E49\u0E32\u0E42\u0E14\u0E19\u0E0B\u0E49\u0E33\u0E15\u0E2D\u0E19\u0E15\u0E34\u0E14\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22\u0E2D\u0E22\u0E39\u0E48 \u0E08\u0E30\u0E16\u0E39\u0E01\u0E02\u0E49\u0E32\u0E21\u0E15\u0E32\u0E44\u0E1B\u0E40\u0E25\u0E22 \u0E41\u0E25\u0E30\u0E44\u0E14\u0E49\u0E04\u0E34\u0E27\u0E0A\u0E49\u0E32\u0E2A\u0E38\u0E14\u0E43\u0E19\u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32":[`Throws a wide energy net. Enemies inside get their barrel spun to a random angle and cannot walk or aim on their next turn.
Net an enemy that is already netted and it loses that turn and goes last next round.`,`Wirft ein gro\xDFes Energienetz. Gegner darin bekommen einen zuf\xE4lligen Rohrwinkel und k\xF6nnen im n\xE4chsten Zug weder laufen noch zielen.
Trifft es einen schon gefangenen Gegner, verliert er den Zug und ist n\xE4chste Runde zuletzt dran.`,`Gooit een groot energienet. Vijanden erin krijgen een willekeurige loophoek en kunnen hun volgende beurt niet lopen of richten.
Raak je een al gevangen vijand, dan verliest hij die beurt en is volgende ronde als laatste.`,`\u5E83\u7BC4\u56F2\u306E\u30A8\u30CD\u30EB\u30AE\u30FC\u30CD\u30C3\u30C8\u3002\u7BC4\u56F2\u5185\u306E\u6575\u306F\u7832\u8EAB\u304C\u30E9\u30F3\u30C0\u30E0\u306A\u89D2\u5EA6\u306B\u306A\u308A\u3001
\u6B21\u306E\u30BF\u30FC\u30F3\u3001\u79FB\u52D5\u3082\u7167\u6E96\u3082\u3067\u304D\u306A\u3044\u3002
\u6355\u7372\u4E2D\u306E\u6575\u306B\u91CD\u306D\u308B\u3068\u3001\u305D\u306E\u30BF\u30FC\u30F3\u306F\u98DB\u3070\u3055\u308C\u6B21\u306E\u30E9\u30A6\u30F3\u30C9\u306F\u6700\u5F8C\u306B\u306A\u308B\u3002`,`\u91CA\u653E\u5927\u8303\u56F4\u80FD\u91CF\u7F51\uFF0C\u7F51\u5185\u654C\u4EBA\u70AE\u7BA1\u88AB\u968F\u673A\u8F6C\u5411\uFF0C
\u4E0B\u56DE\u5408\u65E0\u6CD5\u79FB\u52A8\u548C\u7784\u51C6\u3002
\u518D\u6B21\u7F51\u4F4F\u5DF2\u88AB\u56F0\u7684\u654C\u4EBA\uFF0C\u5176\u56DE\u5408\u88AB\u8DF3\u8FC7\uFF0C\u4E0B\u4E00\u8F6E\u6700\u540E\u884C\u52A8\u3002`],"\u0E42\u0E14\u0E19\u0E02\u0E49\u0E32\u0E21\u0E15\u0E32\u0E16\u0E31\u0E14\u0E44\u0E1B!":["Next turn skipped!","N\xE4chster Zug f\xE4llt aus!","Volgende beurt overgeslagen!","\u6B21\u306E\u30BF\u30FC\u30F3\u306F\u30B9\u30AD\u30C3\u30D7\uFF01","\u4E0B\u56DE\u5408\u88AB\u8DF3\u8FC7\uFF01"],"\u0E02\u0E49\u0E32\u0E21\u0E15\u0E32 (\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22\u0E0B\u0E49\u0E2D\u0E19)":["Turn skipped (double net)","Zug \xFCbersprungen (Doppelnetz)","Beurt overgeslagen (dubbel net)","\u30BF\u30FC\u30F3\u30B9\u30AD\u30C3\u30D7\uFF08\u4E8C\u91CD\u30CD\u30C3\u30C8\uFF09","\u56DE\u5408\u8DF3\u8FC7\uFF08\u53CC\u91CD\u7F51\uFF09"],"\u0E2E\u0E35\u0E25 25 HP \u0E43\u0E2B\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E38\u0E01\u0E04\u0E19\u0E43\u0E19\u0E27\u0E07 \u0E41\u0E25\u0E30\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E21 (\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E43\u0E14\u0E01\u0E47\u0E44\u0E14\u0E49) \u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 50%":["Heals allies in range by 25 HP, and your team's next shot (any weapon) deals +50%.","Heilt Verb\xFCndete im Umkreis um 25 HP; der n\xE4chste Schuss deines Teams macht +50% Schaden.","Heelt bondgenoten in bereik met 25 HP; het volgende schot van je team doet +50% schade.",`\u7BC4\u56F2\u5185\u306E\u5473\u65B9\u3092HP25\u56DE\u5FA9\u3057\u3001
\u30C1\u30FC\u30E0\u306E\u6B21\u306E\u653B\u6483\uFF08\u3069\u306E\u6B66\u5668\u3067\u3082\uFF09\u304C50%\u30A2\u30C3\u30D7\u3002`,`\u4E3A\u8303\u56F4\u5185\u961F\u53CB\u6062\u590D25 HP\uFF0C
\u961F\u4F0D\u4E0B\u4E00\u53D1\uFF08\u4EFB\u4F55\u6B66\u5668\uFF09\u4F24\u5BB3+50%\u3002`],"\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21 \u0E1A\u0E34\u0E19\u0E15\u0E32\u0E21\u0E27\u0E34\u0E16\u0E35\u0E1B\u0E01\u0E15\u0E34\u0E08\u0E19\u0E21\u0E35\u0E28\u0E31\u0E15\u0E23\u0E39\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E23\u0E30\u0E22\u0E30 300 \u0E41\u0E25\u0E49\u0E27\u0E25\u0E47\u0E2D\u0E01\u0E40\u0E1B\u0E49\u0E32 \u0E40\u0E25\u0E35\u0E49\u0E22\u0E27\u0E15\u0E32\u0E21\u0E44\u0E1B\u0E40\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E2A\u0E19\u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27":["Homing shell: flies normally until an enemy is within 300, then locks on and steers itself, ignoring gravity. One use.","Lenkgeschoss: fliegt normal, bis ein Gegner in 300 Reichweite ist, dann erfasst es ihn und steuert selbst. Einmal.","Zoekraket: vliegt normaal tot een vijand binnen 300 is, richt zich dan en stuurt zelf, zonder zwaartekracht. E\xE9n keer.",`\u8FFD\u5C3E\u5F3E\u3002\u6575\u304C\u8DDD\u96E2300\u4EE5\u5185\u306B\u5165\u308B\u307E\u3067\u666E\u901A\u306B\u98DB\u3073\u3001
\u305D\u306E\u5F8C\u30ED\u30C3\u30AF\u3057\u3066\u91CD\u529B\u3092\u7121\u8996\u3057\u3066\u8FFD\u3046\u30021\u56DE\u9650\u308A\u3002`,`\u8FFD\u8E2A\u5F39\uFF1A\u6B63\u5E38\u98DE\u884C\uFF0C\u76F4\u5230\u654C\u4EBA\u8FDB\u5165300\u8303\u56F4\uFF0C
\u968F\u540E\u9501\u5B9A\u5E76\u65E0\u89C6\u91CD\u529B\u81EA\u52A8\u8FFD\u8E2A\u3002\u4EC5\u9650\u4E00\u6B21\u3002`],"\u0E22\u0E34\u0E07\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E01\u0E1E\u0E34\u0E01\u0E31\u0E14\u0E44\u0E1B\u0E15\u0E01\u0E15\u0E23\u0E07\u0E44\u0E2B\u0E19 \u0E25\u0E33\u0E41\u0E2A\u0E07\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32\u0E08\u0E30\u0E22\u0E34\u0E07\u0E25\u0E07\u0E21\u0E32\u0E16\u0E25\u0E48\u0E21\u0E1E\u0E37\u0E49\u0E19\u0E15\u0E23\u0E07\u0E19\u0E31\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49 2 \u0E04\u0E23\u0E31\u0E49\u0E07":["Fires a marker; a beam from the sky then blasts a wide strip where it lands. Two uses.","Feuert einen Marker; ein Strahl vom Himmel verw\xFCstet dort einen breiten Streifen. Zweimal.","Vuurt een markering af; een straal uit de lucht vernietigt daar een brede strook. Twee keer.",`\u76EE\u5370\u3092\u6483\u3061\u8FBC\u3080\u3068\u3001\u7A7A\u304B\u3089\u306E\u5149\u7DDA\u304C
\u305D\u306E\u5730\u70B9\u3092\u5E83\u7BC4\u56F2\u306B\u713C\u304D\u6255\u3046\u30022\u56DE\u307E\u3067\u3002`,`\u53D1\u5C04\u6807\u8BB0\u5F39\uFF0C\u5929\u7A7A\u5149\u675F\u968F\u540E
\u8F70\u51FB\u843D\u70B9\u5468\u56F4\u5927\u7247\u533A\u57DF\u3002\u53EF\u7528\u4E24\u6B21\u3002`],"\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E10\u0E32\u0E19 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E15\u0E25\u0E2D\u0E14":["Basic shell, wide blast, always available","Standardgranate, gro\xDFe Explosion, immer verf\xFCgbar","Standaardgranaat, grote explosie, altijd beschikbaar","\u57FA\u672C\u306E\u5F3E\u3002\u7206\u767A\u7BC4\u56F2\u304C\u5E83\u304F\u3001\u3044\u3064\u3067\u3082\u4F7F\u3048\u308B","\u57FA\u7840\u5F39\uFF0C\u7206\u70B8\u8303\u56F4\u5927\uFF0C\u968F\u65F6\u53EF\u7528"],"\u0E41\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E25\u0E39\u0E01\u0E22\u0E48\u0E2D\u0E22 5 \u0E25\u0E39\u0E01 \u0E42\u0E14\u0E19\u0E15\u0E31\u0E27\u0E08\u0E31\u0E07 \u0E46 \u0E41\u0E15\u0E01 8 \u0E25\u0E39\u0E01 \u0E01\u0E34\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E22\u0E2D\u0E30":["Splits into 5 bomblets (8 on a direct hit), eats ground","5 Bomblets (8 bei Volltreffer), frisst viel Boden","5 bommetjes (8 bij voltreffer), vreet grond weg","\u5B50\u5F3E5\u500B\uFF08\u76F4\u6483\u30678\u500B\uFF09\u306B\u5206\u88C2\u3001\u5730\u9762\u3092\u5927\u304D\u304F\u524A\u308B","\u5206\u88C25\u9897\u5B50\u5F39\uFF08\u76F4\u63A5\u547D\u4E2D8\u9897\uFF09\uFF0C\u5927\u91CF\u524A\u5730"],"\u0E40\u0E08\u0E32\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E25\u0E38\u0E21\u0E43\u0E2B\u0E0D\u0E48 \u0E17\u0E33\u0E43\u0E2B\u0E49\u0E28\u0E31\u0E15\u0E23\u0E39\u0E23\u0E48\u0E27\u0E07 \u0E42\u0E14\u0E19\u0E15\u0E31\u0E27\u0E15\u0E23\u0E07\u0E46 +20 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E23\u0E2D\u0E1A 2":["Digs a big crater so enemies fall; +20 on a direct hit (round 2+)","Gr\xE4bt einen Krater, Gegner st\xFCrzen; +20 bei Volltreffer (ab Runde 2)","Graaft een krater, vijanden vallen; +20 bij voltreffer (vanaf ronde 2)","\u5927\u7A74\u3067\u6575\u3092\u843D\u3068\u3059\u3002\u76F4\u6483\u3067+20\uFF08\u30E9\u30A6\u30F3\u30C92\u304B\u3089\uFF09","\u6316\u5927\u5751\u8BA9\u654C\u4EBA\u5760\u843D\uFF0C\u76F4\u63A5\u547D\u4E2D+20\uFF08\u7B2C2\u8F6E\u8D77\uFF09"],"\u0E22\u0E34\u0E07 2 \u0E19\u0E31\u0E14\u0E43\u0E19\u0E15\u0E32\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E21\u0E38\u0E21\u0E41\u0E25\u0E30\u0E41\u0E23\u0E07\u0E40\u0E14\u0E34\u0E21":["Two shots in one turn, same aim and power","Zwei Sch\xFCsse pro Zug, gleiches Zielen","Twee schoten per beurt, zelfde richting","1\u30BF\u30FC\u30F3\u306B\u540C\u3058\u72D9\u3044\u30672\u767A","\u4E00\u56DE\u5408\u4E24\u53D1\uFF0C\u89D2\u5EA6\u529B\u5EA6\u76F8\u540C"],"\u0E22\u0E34\u0E07 3 \u0E19\u0E31\u0E14\u0E41\u0E1A\u0E1A\u0E1E\u0E31\u0E14 \u0E17\u0E35\u0E25\u0E30\u0E19\u0E31\u0E14 \u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \u0E43\u0E0A\u0E49\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E04\u0E19\u0E22\u0E34\u0E07":["Three shells in a fan, one by one, never hits teammates, shooter's element","Drei Granaten im F\xE4cher nacheinander, trifft nie Verb\xFCndete, Element des Sch\xFCtzen","Drie granaten in een waaier na elkaar, raakt nooit teamgenoten, element van de schutter","3\u767A\u3092\u6247\u72B6\u306B\u9806\u756A\u306B\u767A\u5C04\u3001\u5473\u65B9\u306B\u5F53\u305F\u3089\u306A\u3044\uFF08\u6483\u3061\u624B\u306E\u5C5E\u6027\uFF09","\u6247\u5F62\u4F9D\u6B21\u53D1\u5C043\u53D1\uFF0C\u4E0D\u4F24\u961F\u53CB\uFF08\u5C04\u624B\u5C5E\u6027\uFF09"],"\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E2A\u0E38\u0E48\u0E21\u0E21\u0E38\u0E21\u0E1B\u0E37\u0E19\u0E28\u0E31\u0E15\u0E23\u0E39 \u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E2B\u0E21\u0E38\u0E19\u0E1B\u0E37\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 1 \u0E15\u0E32":["Wide net: spins enemy barrels, no walking or aiming for 1 turn","Gro\xDFes Netz: dreht gegnerische Rohre, 1 Zug kein Laufen oder Zielen","Groot net: draait vijandelijke lopen, 1 beurt niet lopen of richten","\u5E83\u7BC4\u56F2\u30CD\u30C3\u30C8\uFF1A\u6575\u306E\u7832\u8EAB\u3092\u30E9\u30F3\u30C0\u30E0\u306B\u3057\u30011\u30BF\u30FC\u30F3\u79FB\u52D5\u30FB\u7167\u6E96\u4E0D\u53EF","\u5927\u8303\u56F4\u7F51\uFF1A\u968F\u673A\u8F6C\u52A8\u654C\u4EBA\u70AE\u7BA1\uFF0C1\u56DE\u5408\u65E0\u6CD5\u79FB\u52A8\u548C\u7784\u51C6"],"\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E40\u0E21\u0E37\u0E48\u0E2D HP \u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19 40% \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E41\u0E23\u0E07\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14":["Only at 40% HP or less, the biggest blast","Nur ab 40% HP oder weniger, st\xE4rkste Explosion","Alleen bij 40% HP of minder, grootste explosie","HP40%\u4EE5\u4E0B\u3067\u4F7F\u7528\u53EF\u3001\u6700\u5F37\u306E\u7206\u767A","HP\u4E0D\u9AD8\u4E8E40%\u65F6\u53EF\u7528\uFF0C\u6700\u5F3A\u7206\u70B8"],"\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E28\u0E31\u0E15\u0E23\u0E39\u0E43\u0E19\u0E27\u0E07\u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E2B\u0E21\u0E38\u0E19\u0E1B\u0E37\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 1 \u0E15\u0E32":["Wide net: enemies can't walk or aim for 1 turn","Gro\xDFes Netz: Gegner 1 Zug ohne Laufen und Zielen","Groot net: vijanden 1 beurt niet lopen of richten","\u5E83\u3044\u7DB2\u3002\u6575\u306F1\u30BF\u30FC\u30F3\u79FB\u52D5\u3082\u7167\u6E96\u3082\u3067\u304D\u306A\u3044","\u5927\u7F51\uFF0C\u654C\u4EBA1\u56DE\u5408\u4E0D\u80FD\u79FB\u52A8\u548C\u7784\u51C6"],"\u0E2E\u0E35\u0E25\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 25 HP \u0E41\u0E25\u0E30\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E21\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 50%":["Heals allies 25 HP, team's next shot +50%","Heilt 25 HP, n\xE4chster Teamschuss +50%","Heelt 25 HP, volgend teamschot +50%","\u5473\u65B9\u3092HP25\u56DE\u5FA9\u3001\u6B21\u306E\u653B\u6483+50%","\u961F\u53CB\u6062\u590D25 HP\uFF0C\u4E0B\u4E00\u53D1+50%"],"\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E28\u0E31\u0E15\u0E23\u0E39\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E23\u0E30\u0E22\u0E30 300 \u0E08\u0E30\u0E25\u0E47\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27\u0E40\u0E25\u0E35\u0E49\u0E22\u0E27\u0E44\u0E25\u0E48\u0E40\u0E2D\u0E07":["Locks on and homes in once an enemy is within 300","Erfasst Gegner ab 300 Abstand und verfolgt sie","Richt zich op een vijand binnen 300 en volgt hem","\u6575\u304C\u8DDD\u96E2300\u4EE5\u5185\u306B\u5165\u308B\u3068\u30ED\u30C3\u30AF\u3057\u3066\u8FFD\u5C3E","\u654C\u4EBA\u8FDB\u5165300\u8303\u56F4\u540E\u9501\u5B9A\u5E76\u8FFD\u8E2A"],"\u0E22\u0E34\u0E07\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E01\u0E1E\u0E34\u0E01\u0E31\u0E14 \u0E25\u0E33\u0E41\u0E2A\u0E07\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32\u0E16\u0E25\u0E48\u0E21\u0E1E\u0E37\u0E49\u0E19\u0E15\u0E23\u0E07\u0E19\u0E31\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07":["Marker shell; a sky beam blasts a wide strip there","Marker; ein Himmelsstrahl verw\xFCstet einen breiten Streifen","Markering; een hemelstraal vernietigt een brede strook","\u76EE\u5370\u5F3E\u3002\u7A7A\u304B\u3089\u306E\u5149\u7DDA\u304C\u5E83\u7BC4\u56F2\u3092\u713C\u304D\u6255\u3046","\u6807\u8BB0\u5F39\uFF0C\u5929\u7A7A\u5149\u675F\u8F70\u51FB\u5927\u7247\u533A\u57DF"],"\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19 Orbit Siege":["How to play Orbit Siege","So spielst du Orbit Siege","Zo speel je Orbit Siege","Orbit Siege\u306E\u904A\u3073\u65B9","Orbit Siege \u73A9\u6CD5"],\u0E01\u0E15\u0E34\u0E01\u0E32:["Rules","Regeln","Regels","\u30EB\u30FC\u30EB","\u89C4\u5219"],"\u0E01\u0E32\u0E23\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21 (\u0E21\u0E37\u0E2D\u0E16\u0E37\u0E2D)":["Controls (touch)","Steuerung (Touch)","Besturing (touch)","\u64CD\u4F5C\uFF08\u30BF\u30C3\u30C1\uFF09","\u64CD\u4F5C\uFF08\u89E6\u5C4F\uFF09"],"\u0E01\u0E32\u0E23\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21 (\u0E04\u0E35\u0E22\u0E4C\u0E1A\u0E2D\u0E23\u0E4C\u0E14)":["Controls (keyboard)","Steuerung (Tastatur)","Besturing (toetsenbord)","\u64CD\u4F5C\uFF08\u30AD\u30FC\u30DC\u30FC\u30C9\uFF09","\u64CD\u4F5C\uFF08\u952E\u76D8\uFF09"],\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14:["All weapons","Alle Waffen","Alle wapens","\u5168\u6B66\u5668","\u5168\u90E8\u6B66\u5668"],\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E44\u0E21\u0E48\u0E08\u0E33\u0E01\u0E31\u0E14:["unlimited","unbegrenzt","onbeperkt","\u7121\u5236\u9650","\u65E0\u9650"],"%d \u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E40\u0E01\u0E21":["%d per match","%d pro Spiel","%d per potje","1\u8A66\u5408%d\u56DE","\u6BCF\u5C40%d\u6B21"],\u0E44\u0E21\u0E48\u0E21\u0E35\u0E14\u0E32\u0E40\u0E21\u0E08:["No damage","Kein Schaden","Geen schade","\u30C0\u30E1\u30FC\u30B8\u306A\u3057","\u65E0\u4F24\u5BB3"],"\u0E14\u0E32\u0E40\u0E21\u0E08 %d":["Damage %d","Schaden %d","Schade %d","\u30C0\u30E1\u30FC\u30B8 %d","\u4F24\u5BB3 %d"],\u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E41\u0E2A\u0E14\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E23\u0E34\u0E48\u0E21\u0E40\u0E01\u0E21\u0E2D\u0E35\u0E01:["Don't show before matches again","Vor dem Spiel nicht mehr zeigen","Niet meer tonen voor een potje","\u6B21\u56DE\u304B\u3089\u8868\u793A\u3057\u306A\u3044","\u5F00\u59CB\u524D\u4E0D\u518D\u663E\u793A"],"\u0E17\u0E33\u0E43\u0E2B\u0E49\u0E28\u0E31\u0E15\u0E23\u0E39\u0E17\u0E31\u0E49\u0E07 3 \u0E15\u0E31\u0E27\u0E2B\u0E21\u0E14 HP \u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E48\u0E27\u0E07\u0E15\u0E01\u0E09\u0E32\u0E01":["Knock out all 3 enemies or make them fall off","Bringe alle 3 Gegner auf 0 HP oder zum Absturz","Breng alle 3 vijanden op 0 HP of laat ze vallen","\u65753\u4F53\u306EHP\u30920\u306B\u3059\u308B\u304B\u3001\u843D\u4E0B\u3055\u305B\u3088\u3046","\u8BA93\u4E2A\u654C\u4EBAHP\u5F52\u96F6\u6216\u5760\u843D"],"\u0E1C\u0E25\u0E31\u0E14\u0E01\u0E31\u0E19\u0E22\u0E34\u0E07\u0E15\u0E32\u0E25\u0E30 30 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35 \u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E42\u0E14\u0E19\u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07\n\u0E41\u0E25\u0E30\u0E25\u0E21\u0E2A\u0E38\u0E23\u0E34\u0E22\u0E30 (\u0E25\u0E39\u0E01\u0E28\u0E23\u0E21\u0E38\u0E21\u0E02\u0E27\u0E32\u0E1A\u0E19)":[`Take turns, 30 s each. Shells feel gravity
and solar wind (arrow, top right)`,`Abwechselnd je 30 s. Geschosse sp\xFCren Schwerkraft
und Sonnenwind (Pfeil oben rechts)`,`Om de beurt, 30 s per beurt. Granaten voelen
zwaartekracht en zonnewind (pijl rechtsboven)`,`1\u30BF\u30FC\u30F330\u79D2\u3067\u4EA4\u4EE3\u3002\u5F3E\u306F\u91CD\u529B\u3068
\u592A\u967D\u98A8\uFF08\u53F3\u4E0A\u306E\u77E2\u5370\uFF09\u306E\u5F71\u97FF\u3092\u53D7\u3051\u308B`,`\u8F6E\u6D41\u884C\u52A8\uFF0C\u6BCF\u56DE\u540830\u79D2\u3002\u70AE\u5F39\u53D7\u91CD\u529B
\u548C\u592A\u9633\u98CE\uFF08\u53F3\u4E0A\u7BAD\u5934\uFF09\u5F71\u54CD`],"\u0E17\u0E38\u0E01\u0E15\u0E31\u0E27\u0E40\u0E25\u0E48\u0E19\u0E04\u0E23\u0E1A 1 \u0E15\u0E32 = 1 \u0E23\u0E2D\u0E1A \u0E23\u0E2D\u0E1A\u0E41\u0E23\u0E01\u0E2A\u0E38\u0E48\u0E21\u0E17\u0E35\u0E21\u0E40\u0E23\u0E34\u0E48\u0E21\n\u0E23\u0E2D\u0E1A\u0E15\u0E48\u0E2D\u0E44\u0E1B\u0E15\u0E31\u0E27\u0E17\u0E35\u0E48\u0E43\u0E0A\u0E49\u0E40\u0E27\u0E25\u0E32\u0E19\u0E49\u0E2D\u0E22\u0E2A\u0E38\u0E14\u0E44\u0E14\u0E49\u0E40\u0E23\u0E34\u0E48\u0E21\u0E01\u0E48\u0E2D\u0E19":[`Everyone plays once = 1 round. Round 1: random
first team; then the fastest unit starts`,`Jeder einmal = 1 Runde. Runde 1: Zufallsstart,
danach beginnt die schnellste Einheit`,`Iedereen \xE9\xE9n keer = 1 ronde. Ronde 1: willekeurig
team begint; daarna de snelste eenheid`,`\u5168\u54E11\u56DE\u884C\u52D5\u30671\u30E9\u30A6\u30F3\u30C9\u3002\u521D\u56DE\u306E\u5148\u653B\u306F\u30E9\u30F3\u30C0\u30E0\u3001
\u4EE5\u964D\u306F\u524D\u30E9\u30A6\u30F3\u30C9\u3067\u6700\u901F\u306E\u30AD\u30E3\u30E9\u304C\u5148\u653B`,`\u6240\u6709\u4EBA\u884C\u52A8\u4E00\u6B21\u4E3A1\u8F6E\u3002\u7B2C1\u8F6E\u968F\u673A\u5148\u624B\uFF0C
\u4E4B\u540E\u4E0A\u4E00\u8F6E\u7528\u65F6\u6700\u77ED\u7684\u89D2\u8272\u5148\u884C\u52A8`],'\u0E02\u0E22\u0E31\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48\u0E2D\u0E22\u0E32\u0E01\u0E22\u0E34\u0E07 \u0E01\u0E14 "\u0E02\u0E49\u0E32\u0E21\u0E15\u0E32"\n\u0E43\u0E0A\u0E49\u0E40\u0E27\u0E25\u0E32\u0E19\u0E49\u0E2D\u0E22 \u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E44\u0E14\u0E49\u0E40\u0E25\u0E48\u0E19\u0E01\u0E48\u0E2D\u0E19':[`Stuck or no good shot? Press "Skip":
less time used = earlier turn next round`,`Festgesetzt? "\xDCberspringen" dr\xFCcken:
weniger Zeit = fr\xFCher dran in der n\xE4chsten Runde`,`Vast of geen schot? Druk op "Overslaan":
minder tijd = eerder aan de beurt`,`\u52D5\u3051\u306A\u3044\u30FB\u6483\u305F\u306A\u3044\u3068\u304D\u306F\u300C\u30B9\u30AD\u30C3\u30D7\u300D\u3002
\u4F7F\u3063\u305F\u6642\u9593\u304C\u77ED\u3044\u3068\u6B21\u306E\u30E9\u30A6\u30F3\u30C9\u3067\u5148\u306B\u52D5\u3051\u308B`,`\u65E0\u6CD5\u79FB\u52A8\u6216\u4E0D\u60F3\u5C04\u51FB\u5C31\u6309\u201C\u8DF3\u8FC7\u201D\uFF0C
\u7528\u65F6\u8D8A\u5C11\u4E0B\u4E00\u8F6E\u8D8A\u65E9\u884C\u52A8`],"\u0E08\u0E1A\u0E17\u0E38\u0E01\u0E23\u0E2D\u0E1A\u0E21\u0E35\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E40\u0E2A\u0E1A\u0E35\u0E22\u0E07\u0E15\u0E01 \u0E40\u0E01\u0E47\u0E1A\u0E44\u0E14\u0E49\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1E\u0E34\u0E40\u0E28\u0E29 +1":["A supply crate drops after each round: +1 special ammo",`Nach jeder Runde f\xE4llt eine Kiste
mit +1 Spezialmunition`,"Na elke ronde valt een kist: +1 speciale munitie","\u6BCE\u30E9\u30A6\u30F3\u30C9\u5F8C\u306B\u88DC\u7D66\u7BB1\u304C\u843D\u4E0B\u3001\u7279\u6B8A\u5F3E+1","\u6BCF\u8F6E\u7ED3\u675F\u6389\u843D\u8865\u7ED9\u7BB1\uFF0C\u7279\u6B8A\u5F39\u836F+1"],"\u0E1A\u0E32\u0E07\u0E23\u0E2D\u0E1A\u0E21\u0E35\u0E40\u0E2B\u0E15\u0E38\u0E01\u0E32\u0E23\u0E13\u0E4C\u0E2A\u0E38\u0E48\u0E21: \u0E2D\u0E32\u0E27\u0E38\u0E18\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19/\u0E40\u0E1A\u0E32\u0E25\u0E07\n\u0E40\u0E27\u0E25\u0E32\u0E40\u0E1E\u0E34\u0E48\u0E21/\u0E25\u0E14 \u0E27\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E01\u0E27\u0E49\u0E32\u0E07\u0E02\u0E36\u0E49\u0E19/\u0E41\u0E04\u0E1A\u0E25\u0E07":[`Random round events: stronger/weaker weapons,
more/less time, bigger/smaller blasts`,`Zufallsereignisse: st\xE4rkere/schw\xE4chere Waffen,
mehr/weniger Zeit, gr\xF6\xDFere/kleinere Explosionen`,`Willekeurige events: sterkere/zwakkere wapens,
meer/minder tijd, grotere/kleinere explosies`,`\u30E9\u30F3\u30C0\u30E0\u30A4\u30D9\u30F3\u30C8\uFF1A\u6B66\u5668\u306E\u5F37\u5F31\u3001
\u6301\u3061\u6642\u9593\u306E\u5897\u6E1B\u3001\u7206\u767A\u7BC4\u56F2\u306E\u5897\u6E1B`,`\u968F\u673A\u4E8B\u4EF6\uFF1A\u6B66\u5668\u589E\u5F3A/\u51CF\u5F31\uFF0C
\u65F6\u95F4\u589E\u52A0/\u51CF\u5C11\uFF0C\u7206\u70B8\u8303\u56F4\u53D8\u5927/\u53D8\u5C0F`],\u0E22\u0E34\u0E07\u0E1E\u0E37\u0E49\u0E19\u0E43\u0E15\u0E49\u0E40\u0E17\u0E49\u0E32\u0E28\u0E31\u0E15\u0E23\u0E39\u0E43\u0E2B\u0E49\u0E23\u0E48\u0E27\u0E07\u0E25\u0E07\u0E44\u0E1B\u0E01\u0E47\u0E0A\u0E19\u0E30\u0E44\u0E14\u0E49:["Blast the ground under enemies to make them fall","Sprenge den Boden unter Gegnern weg","Schiet de grond onder vijanden weg","\u6575\u306E\u8DB3\u5143\u3092\u6483\u3063\u3066\u843D\u3068\u3059\u306E\u3082\u52DD\u3061\u65B9\u306E\u4E00\u3064","\u70B8\u6389\u654C\u4EBA\u811A\u4E0B\u7684\u5730\u9762\u8BA9\u4ED6\u4EEC\u5760\u843D"],"\u0E25\u0E39\u0E01\u0E28\u0E23\u0E0B\u0E49\u0E32\u0E22/\u0E02\u0E27\u0E32 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07 = \u0E40\u0E14\u0E34\u0E19":["Hold left/right arrows = walk","Pfeil links/rechts halten = laufen","Pijl links/rechts vasthouden = lopen","\u5DE6\u53F3\u306E\u77E2\u5370\u3092\u9577\u62BC\u3057\uFF1D\u79FB\u52D5","\u6309\u4F4F\u5DE6\u53F3\u7BAD\u5934\uFF1D\u79FB\u52A8"],"\u0E25\u0E39\u0E01\u0E28\u0E23\u0E02\u0E36\u0E49\u0E19/\u0E25\u0E07 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07 = \u0E2B\u0E21\u0E38\u0E19\u0E1B\u0E37\u0E19":["Hold up/down arrows = aim","Pfeil hoch/runter halten = zielen","Pijl omhoog/omlaag vasthouden = richten","\u4E0A\u4E0B\u306E\u77E2\u5370\u3092\u9577\u62BC\u3057\uFF1D\u7167\u6E96","\u6309\u4F4F\u4E0A\u4E0B\u7BAD\u5934\uFF1D\u7784\u51C6"],'"\u0E22\u0E34\u0E07" \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07 = \u0E0A\u0E32\u0E23\u0E4C\u0E08  \u0E1B\u0E25\u0E48\u0E2D\u0E22 = \u0E22\u0E34\u0E07':['Hold "Fire" = charge, release = shoot','"Feuer" halten = laden, loslassen = schie\xDFen','"Vuur" vasthouden = laden, loslaten = schieten',"\u300C\u767A\u5C04\u300D\u9577\u62BC\u3057\uFF1D\u30C1\u30E3\u30FC\u30B8\u3001\u96E2\u3059\uFF1D\u767A\u5C04","\u6309\u4F4F\u201C\u53D1\u5C04\u201D\uFF1D\u84C4\u529B\uFF0C\u677E\u5F00\uFF1D\u5C04\u51FB"],"\u0E41\u0E15\u0E30\u0E23\u0E39\u0E1B\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E15\u0E23\u0E07\u0E01\u0E25\u0E32\u0E07\u0E25\u0E48\u0E32\u0E07 = \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E27\u0E38\u0E18":["Tap the weapon picture = choose weapon","Waffenbild antippen = Waffe w\xE4hlen","Tik op het wapenplaatje = wapen kiezen","\u4E0B\u4E2D\u592E\u306E\u6B66\u5668\u753B\u50CF\u3092\u30BF\u30C3\u30D7\uFF1D\u6B66\u5668\u9078\u629E","\u70B9\u51FB\u4E0B\u65B9\u6B66\u5668\u56FE\u6807\uFF1D\u9009\u62E9\u6B66\u5668"],"\u0E25\u0E32\u0E01\u0E19\u0E34\u0E49\u0E27 = \u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E01\u0E25\u0E49\u0E2D\u0E07  \u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27 = \u0E0B\u0E39\u0E21":["Drag = move camera, two fingers = zoom","Ziehen = Kamera, zwei Finger = Zoom","Slepen = camera, twee vingers = zoom","\u30C9\u30E9\u30C3\u30B0\uFF1D\u30AB\u30E1\u30E9\u79FB\u52D5\u30012\u672C\u6307\uFF1D\u30BA\u30FC\u30E0","\u62D6\u52A8\uFF1D\u79FB\u52A8\u955C\u5934\uFF0C\u53CC\u6307\uFF1D\u7F29\u653E"],"A / D = \u0E40\u0E14\u0E34\u0E19   W / S = \u0E2B\u0E21\u0E38\u0E19\u0E1B\u0E37\u0E19 (Shift = \u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14)":["A / D = walk   W / S = aim (Shift = fine)","A / D = laufen   W / S = zielen (Shift = fein)","A / D = lopen   W / S = richten (Shift = fijn)","A / D\uFF1D\u79FB\u52D5\u3000W / S\uFF1D\u7167\u6E96\uFF08Shift\u3067\u5FAE\u8ABF\u6574\uFF09","A / D\uFF1D\u79FB\u52A8\u3000W / S\uFF1D\u7784\u51C6\uFF08Shift\u5FAE\u8C03\uFF09"],"Space \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07 = \u0E0A\u0E32\u0E23\u0E4C\u0E08  \u0E1B\u0E25\u0E48\u0E2D\u0E22 = \u0E22\u0E34\u0E07":["Hold Space = charge, release = fire","Leertaste halten = laden, loslassen = feuern","Spatie vasthouden = laden, loslaten = vuren","Space\u9577\u62BC\u3057\uFF1D\u30C1\u30E3\u30FC\u30B8\u3001\u96E2\u3059\uFF1D\u767A\u5C04","\u6309\u4F4F\u7A7A\u683C\uFF1D\u84C4\u529B\uFF0C\u677E\u5F00\uFF1D\u53D1\u5C04"],"1-9, 0, Q / E \u0E2B\u0E23\u0E37\u0E2D\u0E04\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E4C\u0E14 = \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E27\u0E38\u0E18":["1-9, 0, Q / E or click a card = weapon","1-9, 0, Q / E oder Karte klicken = Waffe","1-9, 0, Q / E of klik een kaart = wapen","1-9, 0, Q / E \u307E\u305F\u306F\u30AB\u30FC\u30C9\u3092\u30AF\u30EA\u30C3\u30AF\uFF1D\u6B66\u5668","1-9\u30010\u3001Q / E \u6216\u70B9\u51FB\u5361\u7247\uFF1D\u6B66\u5668"],"Enter = \u0E02\u0E49\u0E32\u0E21\u0E15\u0E32   P = \u0E2B\u0E22\u0E38\u0E14   \u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C = \u0E0B\u0E39\u0E21":["Enter = skip turn   P = pause   Mouse wheel = zoom","Enter = Zug \xFCberspringen   P = Pause   Mausrad = Zoom","Enter = beurt overslaan   P = pauze   Muiswiel = zoom","Enter\uFF1D\u30B9\u30AD\u30C3\u30D7\u3000P\uFF1D\u4E00\u6642\u505C\u6B62\u3000\u30DB\u30A4\u30FC\u30EB\uFF1D\u30BA\u30FC\u30E0","Enter\uFF1D\u8DF3\u8FC7\u3000P\uFF1D\u6682\u505C\u3000\u6EDA\u8F6E\uFF1D\u7F29\u653E"],"\u0E14\u0E48\u0E32\u0E19: %s   \xB7   v%s":["Stage: %s   \xB7   v%s","Karte: %s   \xB7   v%s","Level: %s   \xB7   v%s","\u30B9\u30C6\u30FC\u30B8: %s   \xB7   v%s","\u5173\u5361: %s   \xB7   v%s"],"\u0E1B\u0E38\u0E48\u0E21\u0E0B\u0E49\u0E32\u0E22/\u0E02\u0E27\u0E32 = \u0E40\u0E14\u0E34\u0E19   \u0E1B\u0E38\u0E48\u0E21\u0E02\u0E36\u0E49\u0E19/\u0E25\u0E07 = \u0E40\u0E25\u0E47\u0E07   \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E1B\u0E38\u0E48\u0E21\u0E22\u0E34\u0E07 = \u0E0A\u0E32\u0E23\u0E4C\u0E08 \u0E1B\u0E25\u0E48\u0E2D\u0E22 = \u0E22\u0E34\u0E07   \u0E41\u0E15\u0E30\u0E23\u0E39\u0E1B\u0E2D\u0E32\u0E27\u0E38\u0E18 = \u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19   \u0E25\u0E32\u0E01\u0E08\u0E2D = \u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E01\u0E25\u0E49\u0E2D\u0E07   \u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27\u0E16\u0E48\u0E32\u0E07 / +- = \u0E0B\u0E39\u0E21":["Left/right = walk   Up/down = aim   Hold Fire = charge, release = shoot   Tap weapon = change   Drag = camera   Pinch / +- = zoom","Links/rechts = laufen   Hoch/runter = zielen   Feuer halten = laden   Waffe antippen = wechseln   Ziehen = Kamera   Zwei Finger / +- = Zoom","Links/rechts = lopen   Omhoog/omlaag = richten   Vuur vasthouden = laden   Wapen tikken = wisselen   Slepen = camera   Knijpen / +- = zoom","\u5DE6\u53F3\uFF1D\u79FB\u52D5\u3000\u4E0A\u4E0B\uFF1D\u7167\u6E96\u3000\u767A\u5C04\u3092\u9577\u62BC\u3057\uFF1D\u30C1\u30E3\u30FC\u30B8\u3001\u96E2\u3059\uFF1D\u767A\u5C04\u3000\u6B66\u5668\u3092\u30BF\u30C3\u30D7\uFF1D\u5909\u66F4\u3000\u30C9\u30E9\u30C3\u30B0\uFF1D\u30AB\u30E1\u30E9\u30002\u672C\u6307 / +-\uFF1D\u30BA\u30FC\u30E0","\u5DE6\u53F3\uFF1D\u79FB\u52A8\u3000\u4E0A\u4E0B\uFF1D\u7784\u51C6\u3000\u6309\u4F4F\u53D1\u5C04\uFF1D\u84C4\u529B\uFF0C\u677E\u5F00\uFF1D\u5C04\u51FB\u3000\u70B9\u6B66\u5668\uFF1D\u66F4\u6362\u3000\u62D6\u52A8\uFF1D\u955C\u5934\u3000\u53CC\u6307 / +-\uFF1D\u7F29\u653E"],"A/D \u0E40\u0E14\u0E34\u0E19   W/S \u0E40\u0E25\u0E47\u0E07 (Shift = \u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14)   SPACE \u0E04\u0E49\u0E32\u0E07 = \u0E0A\u0E32\u0E23\u0E4C\u0E08 \u0E1B\u0E25\u0E48\u0E2D\u0E22 = \u0E22\u0E34\u0E07   Q/E, 1-9, 0 \u0E2B\u0E23\u0E37\u0E2D\u0E04\u0E25\u0E34\u0E01 = \u0E2D\u0E32\u0E27\u0E38\u0E18   \u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C / +- = \u0E0B\u0E39\u0E21   \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E25\u0E32\u0E01 = \u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E01\u0E25\u0E49\u0E2D\u0E07   P = \u0E2B\u0E22\u0E38\u0E14   Esc = \u0E40\u0E21\u0E19\u0E39":["A/D walk   W/S aim (Shift = fine)   Hold SPACE = charge, release = fire   Q/E, 1-9, 0 or click = weapon   Wheel / +- = zoom   Right-drag = camera   P = pause   Esc = menu","A/D laufen   W/S zielen (Shift = fein)   LEERTASTE halten = laden   Q/E, 1-9, 0 oder Klick = Waffe   Mausrad / +- = Zoom   Rechts ziehen = Kamera   P = Pause   Esc = Men\xFC","A/D lopen   W/S richten (Shift = fijn)   SPATIE vasthouden = laden   Q/E, 1-9, 0 of klik = wapen   Muiswiel / +- = zoom   Rechts slepen = camera   P = pauze   Esc = menu","A/D \u79FB\u52D5\u3000W/S \u7167\u6E96\uFF08Shift\u3067\u5FAE\u8ABF\u6574\uFF09\u3000SPACE\u9577\u62BC\u3057\uFF1D\u30C1\u30E3\u30FC\u30B8\u3001\u96E2\u3059\uFF1D\u767A\u5C04\u3000Q/E\u30FB1-9\u30FB0\u30FB\u30AF\u30EA\u30C3\u30AF\uFF1D\u6B66\u5668\u3000\u30DB\u30A4\u30FC\u30EB / +-\uFF1D\u30BA\u30FC\u30E0\u3000\u53F3\u30C9\u30E9\u30C3\u30B0\uFF1D\u30AB\u30E1\u30E9\u3000P\uFF1D\u4E00\u6642\u505C\u6B62\u3000Esc\uFF1D\u30E1\u30CB\u30E5\u30FC","A/D \u79FB\u52A8\u3000W/S \u7784\u51C6\uFF08Shift\u5FAE\u8C03\uFF09\u3000\u6309\u4F4F\u7A7A\u683C\uFF1D\u84C4\u529B\uFF0C\u677E\u5F00\uFF1D\u53D1\u5C04\u3000Q/E\u30011-9\u30010\u6216\u70B9\u51FB\uFF1D\u6B66\u5668\u3000\u6EDA\u8F6E / +-\uFF1D\u7F29\u653E\u3000\u53F3\u952E\u62D6\u52A8\uFF1D\u955C\u5934\u3000P\uFF1D\u6682\u505C\u3000Esc\uFF1D\u83DC\u5355"],\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E19\u0E39:["Menu","Men\xFC","Menu","\u30E1\u30CB\u30E5\u30FC","\u83DC\u5355"],\u0E02\u0E49\u0E32\u0E21\u0E15\u0E32:["Skip","\xDCberspringen","Overslaan","\u30B9\u30AD\u30C3\u30D7","\u8DF3\u8FC7"],"\u0E08\u0E1A\u0E15\u0E32\u0E19\u0E35\u0E49\u0E40\u0E25\u0E22 \u0E43\u0E0A\u0E49\u0E40\u0E27\u0E25\u0E32\u0E19\u0E49\u0E2D\u0E22 = \u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E44\u0E14\u0E49\u0E40\u0E25\u0E48\u0E19\u0E01\u0E48\u0E2D\u0E19":["End this turn now. Less time used = earlier turn next round","Zug jetzt beenden. Weniger Zeit = fr\xFCher dran","Beurt nu be\xEBindigen. Minder tijd = eerder aan de beurt","\u3053\u306E\u30BF\u30FC\u30F3\u3092\u7D42\u4E86\u3002\u6642\u9593\u304C\u77ED\u3044\u307B\u3069\u6B21\u306E\u30E9\u30A6\u30F3\u30C9\u3067\u5148\u306B\u52D5\u3051\u308B","\u7ACB\u5373\u7ED3\u675F\u672C\u56DE\u5408\uFF0C\u7528\u65F6\u8D8A\u5C11\u4E0B\u4E00\u8F6E\u8D8A\u65E9\u884C\u52A8"],\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07:["Play again","Nochmal","Opnieuw","\u3082\u3046\u4E00\u5EA6","\u518D\u6765\u4E00\u5C40"],\u0E41\u0E15\u0E30\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19:["Tap to change","Wechseln","Wisselen","\u30BF\u30C3\u30D7\u3067\u5909\u66F4","\u70B9\u51FB\u66F4\u6362"],"\u0E23\u0E2D\u0E1A %d  \xB7  \u0E15\u0E32\u0E17\u0E35\u0E48 %d  -  %s: %s   %ds":["Round %d  \xB7  Turn %d  -  %s: %s   %ds","Runde %d  \xB7  Zug %d  -  %s: %s   %ds","Ronde %d  \xB7  Beurt %d  -  %s: %s   %ds","\u30E9\u30A6\u30F3\u30C9 %d  \xB7  \u30BF\u30FC\u30F3 %d  -  %s: %s   %d\u79D2","\u7B2C%d\u8F6E  \xB7  \u7B2C%d\u56DE\u5408  -  %s: %s   %d\u79D2"],"\u0E15\u0E48\u0E2D\u0E44\u0E1B\u0E43\u0E19\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49: ":["Up next this round: ","Als N\xE4chstes: ","Hierna deze ronde: ","\u3053\u306E\u30E9\u30A6\u30F3\u30C9\u306E\u6B21: ","\u672C\u8F6E\u63A5\u4E0B\u6765: "],\u0E08\u0E1A\u0E23\u0E2D\u0E1A\u0E41\u0E25\u0E49\u0E27\u0E02\u0E36\u0E49\u0E19\u0E23\u0E2D\u0E1A\u0E43\u0E2B\u0E21\u0E48:["new round next","danach neue Runde","daarna nieuwe ronde","\u6B21\u306F\u65B0\u3057\u3044\u30E9\u30A6\u30F3\u30C9","\u4E4B\u540E\u8FDB\u5165\u65B0\u4E00\u8F6E"],\u0E44\u0E21\u0E48\u0E2D\u0E31\u0E49\u0E19:["Unl.","Unb.","Onb.","\u7121\u9650","\u65E0\u9650"],"%s  \u0E40\u0E2B\u0E25\u0E37\u0E2D %d \u0E04\u0E19":["%s  %d left","%s  %d \xFCbrig","%s  %d over","%s  \u6B8B\u308A%d\u4EBA","%s  \u5269\u4F59%d\u4EBA"],"   (+) \u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 %d%%":["   (+) next shot +%d%%","   (+) n\xE4chster Schuss +%d%%","   (+) volgend schot +%d%%","   (+) \u6B21\u306E\u653B\u6483 +%d%%","   (+) \u4E0B\u4E00\u53D1 +%d%%"],"\u0E25\u0E21\u0E2A\u0E38\u0E23\u0E34\u0E22\u0E30 %d":["Solar wind %d","Sonnenwind %d","Zonnewind %d","\u592A\u967D\u98A8 %d","\u592A\u9633\u98CE %d"],"\u0E21\u0E35\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E1E\u0E34\u0E40\u0E28\u0E29\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E43\u0E0A\u0E49 %d \u0E41\u0E1A\u0E1A  \xB7  \u0E41\u0E15\u0E30\u0E23\u0E39\u0E1B\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E37\u0E2D\u0E01":["%d special weapons ready  \xB7  tap the weapon picture to choose","%d Spezialwaffen bereit  \xB7  Waffenbild antippen","%d speciale wapens klaar  \xB7  tik op het wapenplaatje","\u7279\u6B8A\u6B66\u5668%d\u7A2E\u304C\u4F7F\u7528\u53EF\u80FD  \xB7  \u6B66\u5668\u753B\u50CF\u3092\u30BF\u30C3\u30D7\u3057\u3066\u9078\u629E","%d\u79CD\u7279\u6B8A\u6B66\u5668\u53EF\u7528  \xB7  \u70B9\u51FB\u6B66\u5668\u56FE\u6807\u9009\u62E9"],"\u0E2E\u0E35\u0E25 %d":["Heal %d","Heilung %d","Heling %d","\u56DE\u5FA9 %d","\u6CBB\u7597 %d"],"\u0E14\u0E32\u0E40\u0E21\u0E08\u0E28\u0E31\u0E15\u0E23\u0E39 %d":["Enemy damage %d","Gegnerschaden %d","Vijandschade %d","\u6575\u3078\u306E\u30C0\u30E1\u30FC\u30B8 %d","\u5BF9\u654C\u4F24\u5BB3 %d"],"\u0E23\u0E31\u0E28\u0E21\u0E35 %d":["Radius %d","Radius %d","Straal %d","\u7BC4\u56F2 %d","\u8303\u56F4 %d"],"\u0E2B\u0E25\u0E38\u0E21\u0E01\u0E27\u0E49\u0E32\u0E07 %d":["Crater %d","Krater %d","Krater %d","\u7A74\u306E\u5927\u304D\u3055 %d","\u5751\u534A\u5F84 %d"],"\u0E23\u0E31\u0E28\u0E21\u0E35\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14 %d":["Blast radius %d","Explosionsradius %d","Explosiestraal %d","\u7206\u767A\u7BC4\u56F2 %d","\u7206\u70B8\u534A\u5F84 %d"],"\u0E25\u0E39\u0E01\u0E22\u0E48\u0E2D\u0E22 %d":["Bomblets %d","Bomblets %d","Bommetjes %d","\u5B50\u5F3E %d","\u5B50\u5F39 %d"],"\u0E22\u0E34\u0E07 %d \u0E04\u0E23\u0E31\u0E49\u0E07":["%d shots","%d Sch\xFCsse","%d schoten","%d\u56DE\u767A\u5C04","\u53D1\u5C04%d\u6B21"],"%d \u0E19\u0E31\u0E14":["%d shells","%d Granaten","%d granaten","%d\u767A","%d\u53D1"],"\u0E27\u0E07\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22 %d":["Net radius %d","Netzradius %d","Netstraal %d","\u7DB2\u306E\u7BC4\u56F2 %d","\u7F51\u8303\u56F4 %d"],"\u0E23\u0E2D\u0E1A %d   \xB7   \u0E2A\u0E38\u0E48\u0E21\u0E41\u0E25\u0E49\u0E27: %s \u0E40\u0E23\u0E34\u0E48\u0E21\u0E01\u0E48\u0E2D\u0E19":["Round %d   \xB7   Coin toss: %s goes first","Runde %d   \xB7   M\xFCnzwurf: %s beginnt","Ronde %d   \xB7   Loting: %s begint","\u30E9\u30A6\u30F3\u30C9 %d   \xB7   \u62BD\u9078: %s\u304C\u5148\u653B","\u7B2C%d\u8F6E   \xB7   \u968F\u673A\uFF1A%s\u5148\u624B"],"\u0E23\u0E2D\u0E1A %d   \xB7   %s \u0E40\u0E23\u0E34\u0E48\u0E21\u0E01\u0E48\u0E2D\u0E19 (\u0E43\u0E0A\u0E49\u0E40\u0E27\u0E25\u0E32\u0E19\u0E49\u0E2D\u0E22\u0E2A\u0E38\u0E14)":["Round %d   \xB7   %s goes first (fastest)","Runde %d   \xB7   %s beginnt (am schnellsten)","Ronde %d   \xB7   %s begint (snelste)","\u30E9\u30A6\u30F3\u30C9 %d   \xB7   %s\u304C\u5148\u653B\uFF08\u6700\u901F\uFF09","\u7B2C%d\u8F6E   \xB7   %s\u5148\u624B\uFF08\u7528\u65F6\u6700\u77ED\uFF09"],"\u0E40\u0E2B\u0E15\u0E38\u0E01\u0E32\u0E23\u0E13\u0E4C: ":["Event: ","Ereignis: ","Event: ","\u30A4\u30D9\u30F3\u30C8: ","\u4E8B\u4EF6: "],"\u0E40\u0E2A\u0E21\u0E2D!   \u0E01\u0E14 R \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07":["Draw!   Press R to play again","Unentschieden!   R f\xFCr ein neues Spiel","Gelijkspel!   Druk op R voor opnieuw","\u5F15\u304D\u5206\u3051\uFF01   R\u3067\u3082\u3046\u4E00\u5EA6","\u5E73\u5C40\uFF01   \u6309R\u518D\u6765\u4E00\u5C40"],"\u0E0A\u0E19\u0E30\u0E41\u0E25\u0E49\u0E27!   \u0E01\u0E14 R \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07":["You win!   Press R to play again","Gewonnen!   R f\xFCr ein neues Spiel","Gewonnen!   Druk op R voor opnieuw","\u52DD\u5229\uFF01   R\u3067\u3082\u3046\u4E00\u5EA6","\u80DC\u5229\uFF01   \u6309R\u518D\u6765\u4E00\u5C40"],"\u0E1A\u0E2D\u0E17\u0E0A\u0E19\u0E30   \u0E01\u0E14 R \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07":["The bot wins   Press R to play again","Der Bot gewinnt   R f\xFCr ein neues Spiel","De bot wint   Druk op R voor opnieuw","\u30DC\u30C3\u30C8\u306E\u52DD\u3061   R\u3067\u3082\u3046\u4E00\u5EA6","\u7535\u8111\u83B7\u80DC   \u6309R\u518D\u6765\u4E00\u5C40"],\u0E2B\u0E22\u0E38\u0E14:["Pause","Pause","Pauze","\u4E00\u6642\u505C\u6B62","\u6682\u505C"],\u0E2B\u0E22\u0E38\u0E14\u0E40\u0E01\u0E21\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27:["Paused","Pausiert","Gepauzeerd","\u4E00\u6642\u505C\u6B62\u4E2D","\u6E38\u620F\u5DF2\u6682\u505C"],\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D:["Resume","Weiter","Verder","\u518D\u958B","\u7EE7\u7EED"],"\u0E21\u0E38\u0E21 %d\xB0-%d\xB0":["Angle %d\xB0-%d\xB0","Winkel %d\xB0-%d\xB0","Hoek %d\xB0-%d\xB0","\u89D2\u5EA6 %d\xB0-%d\xB0","\u89D2\u5EA6 %d\xB0-%d\xB0"],"\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E41\u0E15\u0E48\u0E25\u0E30\u0E41\u0E1A\u0E1A\u0E40\u0E25\u0E47\u0E07\u0E44\u0E14\u0E49\u0E43\u0E19\u0E0A\u0E48\u0E27\u0E07\u0E2D\u0E07\u0E28\u0E32\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07\n\u0E40\u0E14\u0E34\u0E19\u0E0B\u0E49\u0E32\u0E22/\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E31\u0E19\u0E1B\u0E37\u0E19\u0E44\u0E1B\u0E2D\u0E35\u0E01\u0E1D\u0E31\u0E48\u0E07":[`Each weapon has its own angle range;
walk left/right to turn the barrel around`,`Jede Waffe hat ihren eigenen Winkelbereich;
laufe nach links/rechts, um dich umzudrehen`,`Elk wapen heeft een eigen hoekbereik;
loop links/rechts om je loop te draaien`,`\u6B66\u5668\u3054\u3068\u306B\u72D9\u3048\u308B\u89D2\u5EA6\u304C\u6C7A\u307E\u3063\u3066\u3044\u308B\u3002
\u5DE6\u53F3\u306B\u6B69\u304F\u3068\u7832\u8EAB\u306E\u5411\u304D\u304C\u5909\u308F\u308B`,`\u6BCF\u79CD\u6B66\u5668\u90FD\u6709\u81EA\u5DF1\u7684\u89D2\u5EA6\u8303\u56F4\uFF0C
\u5DE6\u53F3\u79FB\u52A8\u53EF\u4EE5\u8BA9\u70AE\u7BA1\u8F6C\u5411`],"\u0E40\u0E2A\u0E35\u0E22\u0E07: %s":["Sound: %s","Ton: %s","Geluid: %s","\u30B5\u30A6\u30F3\u30C9: %s","\u58F0\u97F3: %s"],"\u0E0B\u0E39\u0E21 (+/-)":["Zoom (+/-)","Zoom (+/-)","Zoom (+/-)","\u30BA\u30FC\u30E0 (+/-)","\u7F29\u653E (+/-)"],\u0E22\u0E34\u0E07:["Fire","Feuer","Vuur","\u767A\u5C04","\u53D1\u5C04"],\u0E40\u0E25\u0E47\u0E07\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14:["Fine aim","Fein zielen","Fijn richten","\u5FAE\u8ABF\u6574","\u5FAE\u8C03"],"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E27\u0E38\u0E18  (\u0E41\u0E15\u0E30\u0E17\u0E35\u0E48\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E1B\u0E34\u0E14)":["Choose a weapon  (tap empty space to close)","Waffe w\xE4hlen  (leere Stelle antippen zum Schlie\xDFen)","Kies een wapen  (tik op een lege plek om te sluiten)","\u6B66\u5668\u3092\u9078\u629E\uFF08\u7A7A\u767D\u3092\u30BF\u30C3\u30D7\u3067\u9589\u3058\u308B\uFF09","\u9009\u62E9\u6B66\u5668\uFF08\u70B9\u51FB\u7A7A\u767D\u5904\u5173\u95ED\uFF09"],\u0E44\u0E21\u0E48\u0E08\u0E33\u0E01\u0E31\u0E14:["Unlimited","Unbegrenzt","Onbeperkt","\u7121\u5236\u9650","\u65E0\u9650"],"\u0E40\u0E2B\u0E25\u0E37\u0E2D %d":["%d left","%d \xFCbrig","%d over","\u6B8B\u308A%d","\u5269\u4F59%d"],"\u0E23\u0E2D\u0E1A %d+":["Rnd %d+","Rd. %d+","Rd. %d+","R%d\u301C","\u7B2C%d\u8F6E\u8D77"],"\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E23\u0E2D\u0E1A %d":["From round %d","Ab Runde %d","Vanaf ronde %d","\u30E9\u30A6\u30F3\u30C9%d\u304B\u3089","\u7B2C%d\u8F6E\u8D77\u53EF\u7528"],"\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E40\u0E21\u0E37\u0E48\u0E2D HP \u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19 40%":["At 40% HP or less","Ab 40% HP oder weniger","Bij 40% HP of minder","HP40%\u4EE5\u4E0B\u3067\u4F7F\u7528\u53EF","HP\u4E0D\u9AD8\u4E8E40%\u53EF\u7528"],"@close":["Close","Schlie\xDFen","Sluiten","\u9589\u3058\u308B","\u5173\u95ED","\u0E1B\u0E34\u0E14"],"\u0E25\u0E32\u0E01\u0E19\u0E34\u0E49\u0E27 = \u0E2B\u0E21\u0E38\u0E19\u0E01\u0E25\u0E49\u0E2D\u0E07  \u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27 = \u0E0B\u0E39\u0E21":["Drag = turn camera  Two fingers = zoom","Ziehen = Kamera drehen  Zwei Finger = Zoom","Slepen = camera draaien  Twee vingers = zoomen","\u30C9\u30E9\u30C3\u30B0 = \u30AB\u30E1\u30E9\u56DE\u8EE2  2\u672C\u6307 = \u30BA\u30FC\u30E0","\u62D6\u52A8 = \u65CB\u8F6C\u955C\u5934  \u53CC\u6307 = \u7F29\u653E"],"W/S \u0E40\u0E14\u0E34\u0E19  A/D \u0E2B\u0E31\u0E19  \u2191/\u2193 \u0E22\u0E01\u0E1B\u0E37\u0E19  Space \u0E0A\u0E32\u0E23\u0E4C\u0E08/\u0E22\u0E34\u0E07  Q/E \u0E2D\u0E32\u0E27\u0E38\u0E18  Enter \u0E02\u0E49\u0E32\u0E21\u0E15\u0E32  \u0E25\u0E32\u0E01\u0E40\u0E21\u0E32\u0E2A\u0E4C = \u0E2B\u0E21\u0E38\u0E19\u0E01\u0E25\u0E49\u0E2D\u0E07":["W/S walk  A/D turn  \u2191/\u2193 barrel  Space charge/fire  Q/E weapon  Enter skip  Drag mouse = camera","W/S gehen  A/D drehen  \u2191/\u2193 Rohr  Leertaste laden/schie\xDFen  Q/E Waffe  Enter passen  Maus ziehen = Kamera","W/S lopen  A/D draaien  \u2191/\u2193 loop  Spatie laden/vuren  Q/E wapen  Enter overslaan  Muis slepen = camera","W/S \u79FB\u52D5  A/D \u65CB\u56DE  \u2191/\u2193 \u7832\u8EAB  Space \u6E9C\u3081/\u767A\u5C04  Q/E \u6B66\u5668  Enter \u30B9\u30AD\u30C3\u30D7  \u30DE\u30A6\u30B9\u30C9\u30E9\u30C3\u30B0 = \u30AB\u30E1\u30E9","W/S \u79FB\u52A8  A/D \u8F6C\u5411  \u2191/\u2193 \u70AE\u7BA1  \u7A7A\u683C \u84C4\u529B/\u53D1\u5C04  Q/E \u6B66\u5668  Enter \u8DF3\u8FC7  \u62D6\u52A8\u9F20\u6807 = \u955C\u5934"],"\u0E2B\u0E31\u0E19\u0E1B\u0E37\u0E19\u0E44\u0E14\u0E49\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 360\xB0 \u0E2A\u0E48\u0E27\u0E19\u0E21\u0E38\u0E21\u0E22\u0E01\u0E1B\u0E37\u0E19\n\u0E41\u0E15\u0E48\u0E25\u0E30\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E21\u0E35\u0E0A\u0E48\u0E27\u0E07\u0E2D\u0E07\u0E28\u0E32\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07":[`Turn all the way around (360\xB0); how high the barrel
can point depends on the weapon`,`Volle Drehung (360\xB0); wie hoch das Rohr zeigen kann,
h\xE4ngt von der Waffe ab`,`Volledig ronddraaien (360\xB0); hoe hoog de loop kan,
hangt af van het wapen`,`360\xB0\u3069\u306E\u65B9\u5411\u306B\u3082\u5411\u3051\u308B\u3002\u7832\u8EAB\u306E\u89D2\u5EA6\u306E\u7BC4\u56F2\u306F
\u6B66\u5668\u3054\u3068\u306B\u6C7A\u307E\u3063\u3066\u3044\u308B`,`\u53EF360\xB0\u8F6C\u5411\uFF1B\u70AE\u7BA1\u80FD\u62AC\u591A\u9AD8
\u53D6\u51B3\u4E8E\u6B66\u5668`],"\u0E1B\u0E38\u0E48\u0E21\u0E0B\u0E49\u0E32\u0E22: \u0E1A\u0E19/\u0E25\u0E48\u0E32\u0E07 = \u0E40\u0E14\u0E34\u0E19  \u0E0B\u0E49\u0E32\u0E22/\u0E02\u0E27\u0E32 = \u0E2B\u0E31\u0E19":["Left buttons: up/down = walk  left/right = turn","Linke Tasten: hoch/runter = gehen  links/rechts = drehen","Linkerknoppen: op/neer = lopen  links/rechts = draaien","\u5DE6\u306E\u30DC\u30BF\u30F3: \u4E0A/\u4E0B = \u79FB\u52D5  \u5DE6/\u53F3 = \u65CB\u56DE","\u5DE6\u4FA7\u6309\u94AE: \u4E0A/\u4E0B = \u79FB\u52A8  \u5DE6/\u53F3 = \u8F6C\u5411"],"\u0E1B\u0E38\u0E48\u0E21\u0E02\u0E27\u0E32: \u0E1A\u0E19/\u0E25\u0E48\u0E32\u0E07 = \u0E22\u0E01\u0E1B\u0E37\u0E19\u0E02\u0E36\u0E49\u0E19/\u0E25\u0E07":["Right buttons: up/down = raise/lower barrel","Rechte Tasten: hoch/runter = Rohr heben/senken","Rechterknoppen: op/neer = loop omhoog/omlaag","\u53F3\u306E\u30DC\u30BF\u30F3: \u4E0A/\u4E0B = \u7832\u8EAB\u3092\u4E0A\u3052\u308B/\u4E0B\u3052\u308B","\u53F3\u4FA7\u6309\u94AE: \u4E0A/\u4E0B = \u62AC\u9AD8/\u653E\u4F4E\u70AE\u7BA1"],"W / S = \u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32/\u0E16\u0E2D\u0E22\u0E2B\u0E25\u0E31\u0E07   A / D = \u0E2B\u0E31\u0E19\u0E0B\u0E49\u0E32\u0E22/\u0E02\u0E27\u0E32":["W / S = walk forward/back   A / D = turn left/right","W / S = vor/zur\xFCck   A / D = links/rechts drehen","W / S = vooruit/achteruit   A / D = links/rechts draaien","W / S = \u524D\u9032/\u5F8C\u9000   A / D = \u5DE6/\u53F3\u306B\u65CB\u56DE","W / S = \u524D\u8FDB/\u540E\u9000   A / D = \u5DE6/\u53F3\u8F6C"],"\u0E25\u0E39\u0E01\u0E28\u0E23\u0E02\u0E36\u0E49\u0E19/\u0E25\u0E07 = \u0E22\u0E01\u0E1B\u0E37\u0E19\u0E02\u0E36\u0E49\u0E19/\u0E25\u0E07 (Shift = \u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14)":["Up/down arrows = raise/lower barrel (Shift = fine)","Pfeil hoch/runter = Rohr heben/senken (Umschalt = fein)","Pijl op/neer = loop omhoog/omlaag (Shift = fijn)","\u4E0A/\u4E0B\u30AD\u30FC = \u7832\u8EAB\u3092\u4E0A\u3052\u308B/\u4E0B\u3052\u308B (Shift = \u5FAE\u8ABF\u6574)","\u4E0A/\u4E0B\u65B9\u5411\u952E = \u62AC\u9AD8/\u653E\u4F4E\u70AE\u7BA1 (Shift = \u5FAE\u8C03)"],"\u0E25\u0E32\u0E01\u0E40\u0E21\u0E32\u0E2A\u0E4C = \u0E2B\u0E21\u0E38\u0E19\u0E01\u0E25\u0E49\u0E2D\u0E07\u0E14\u0E39\u0E23\u0E2D\u0E1A \u0E46":["Drag the mouse = look around","Maus ziehen = umsehen","Muis slepen = rondkijken","\u30DE\u30A6\u30B9\u30C9\u30E9\u30C3\u30B0 = \u5468\u308A\u3092\u898B\u56DE\u3059","\u62D6\u52A8\u9F20\u6807 = \u73AF\u987E\u56DB\u5468"],"\u0E2A\u0E25\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19 2D":["Switch to 2D","Zu 2D wechseln","Naar 2D","2D\u306B\u5207\u308A\u66FF\u3048","\u5207\u6362\u52302D"],"\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E0A\u0E31\u0E19 2D \u0E41\u0E1A\u0E1A\u0E40\u0E14\u0E34\u0E21":["Open the original 2D version","Die urspr\xFCngliche 2D-Version \xF6ffnen","De originele 2D-versie openen","\u5143\u306E2D\u7248\u3092\u958B\u304F","\u6253\u5F00\u539F\u6765\u76842D\u7248\u672C"],"\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E02\u0E2D\u0E07\u0E40\u0E23\u0E32\u0E21\u0E35\u0E25\u0E39\u0E01\u0E28\u0E23\u0E2A\u0E35\u0E17\u0E2D\u0E07\u0E1A\u0E19\u0E2B\u0E31\u0E27\u0E41\u0E25\u0E30\u0E27\u0E07\u0E2A\u0E35\u0E17\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E17\u0E49\u0E32\n\u0E1D\u0E48\u0E32\u0E22\u0E15\u0E23\u0E07\u0E02\u0E49\u0E32\u0E21\u0E21\u0E35\u0E27\u0E07\u0E2A\u0E35\u0E21\u0E48\u0E27\u0E07":[`Your units have a gold arrow overhead and a gold ring
at their feet; rivals have a violet ring`,`Deine Figuren haben einen goldenen Pfeil und goldenen Ring;
Gegner haben einen violetten Ring`,`Jouw eenheden hebben een gouden pijl en gouden ring;
tegenstanders een paarse ring`,`\u5473\u65B9\u306F\u982D\u4E0A\u306B\u91D1\u306E\u77E2\u5370\u3001\u8DB3\u5143\u306B\u91D1\u306E\u8F2A
\u76F8\u624B\u306F\u7D2B\u306E\u8F2A`,`\u6211\u65B9\u89D2\u8272\u5934\u9876\u6709\u91D1\u8272\u7BAD\u5934\u3001\u811A\u4E0B\u6709\u91D1\u8272\u5149\u5708
\u5BF9\u624B\u662F\u7D2B\u8272\u5149\u5708`]};var ms=["th","en","de","nl","ja","zh"],Ln="";function z(s,...e){Ln===""&&ar();let t=uu[s],n=s;return Ln==="th"?n=t&&t.length>5?t[5]:s:t&&(n=t[ms.indexOf(Ln)-1]),e.length?nu(n,...e):n}function ar(){let s=We.lang;if(!s&&typeof navigator<"u"){let e=(navigator.language||"en").slice(0,2).toLowerCase();s=ms.includes(e)?e:"en"}Ln=ms.includes(s)?s:"en",typeof document<"u"&&(document.documentElement.lang=Ln)}function du(s){We.lang=s,Wn(),ar()}function tc(){return Ln===""&&ar(),Ln==="ja"||Ln==="zh"}var fn={AIMING:0,FLYING:1,SETTLING:2,GAME_OVER:3},or=30,nc=3,fu=5,ip=260,sp=30,rp=.35,wa=55,ap=2,op=6,lp=.4,pu=["dmg","time","blast"],mu=["cluster","driller","double","triple","rage","snare","seeker","sky"],cp=[new se(1,.82,.3),new se(.8,.5,1)],hp=["\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19","\u0E1A\u0E2D\u0E17"],up=[["Nova","Orion","Vega"],["Zr-1","Zr-2","Zr-3"]],gu=250,_u=["hp","dmg","double","teleport","poison","barrier"],xu=10,dp=3,yu=140,fp=30,pp=4,mp=["walk","aim","charge"],wi=1/60,gp={follow(){},shake:0},_p={play(){}},ba=class{constructor(e){this.opts=e,this.stage=In[e.stage]?e.stage:"drift",this.headless=!!e.headless,this.match_seed=e.seed>>>0,this.rng=new Vn(this.match_seed),this.physics=new la,this.terrain=null,this.stars=new ps,this.world_size=new ve(1500,560,1500),this.abyss_y=-dn,this.units=[],this.projectiles=[],this.controllers=[],this.fx=[],this.carve_mult=1,this.spawn_gap=gu,this.planet_count=fu,this.planet_radius=new Xe(70,140),this.command_queue=[],this.phase=fn.AIMING,this.current_team=1,this.team_weapon=[0,0],this.team_ammo=[{},{}],this.shots_left=0,this.refire_timer=0,this.last_shot={},this.shot_poison=!1,this.crate_drops=0,this.volley=[],this.crates=[],this.round_number=0,this.round_queue=[],this.time_used={},this.last_round_time={},this.turn_start_time=or,this.round_event=null,this.team_boost=[0,0],this.team_rally=[0,0],this.team_curse=[0,0],this.team_bloom=[0,0],this.rally_caster=[-1,-1],this.shot_dmg_mult=1,this.shot_radius_mult=1,this.pending_strikes=[],this.last_power={},this.active_unit=null,this.turn_time_left=or,this.settle_time=0,this.turn_number=0,this.winner=-1,this.autoplay=!!e.autoplay,this.net=e.net||null,this.local_team=e.localTeam||0,this.net_tick=0,this.net_sent=0,this.net_outbox=[],this.net_wait=0,this.camera=gp,this.sfx=_p,this.aim_guide=new va,this.listeners={turn_started:[],round_started:[],game_over:[]},this.log=e.log||null}on(e,t){this.listeners[e].push(t)}emit(e,...t){for(let n of this.listeners[e])n(...t)}start(){this._buildWorld(),this._startTurn()}_buildWorld(){let e=In[this.stage];this.spawn_gap=e.spawn_gap??gu,this.planet_radius=e.planet_radius??new Xe(70,140),this.planet_count=e.planet_count??fu,this.world_size=e.size,this.carve_mult=e.carve_mult??1,this.stars.generate(this.rng),this.terrain=new ga,this.terrain.setSize(this.world_size);let t=this.world_size;e.kind==="islands"?(this.abyss_y=sp,this.stars.abyss=!0,this.stars.abyss_y=this.abyss_y,this.physics.uniform_gravity=new ve(0,-ip,0),this.physics.bounds=new Gi(-400,this.abyss_y,-400,t.x+400,t.y+3e3,t.z+400)):this.physics.bounds=new Gi(-250,-250,-250,t.x+250,t.y+250,t.z+250);let n=[];for(let i=0;i<8&&(i>0&&this.terrain.setSize(this.world_size),e.kind==="islands"?n=this._chooseSpawns(this._islandHomes(this.terrain.generateIslands(this.rng,e))):(this.physics.planets=[],this._generatePlanets(),this.terrain.generate(this.physics,this.rng),n=this._chooseSpawns(this._planetHomes())),!(this._minPairGap(n)>=this.spawn_gap));i++);this._createUnits(n);for(let i=0;i<2;i++)for(let r of ft){let a=lt(r);a.ammo!==void 0&&!this.debugTeam(i)&&(this.team_ammo[i][r]=Math.trunc(a.ammo))}this.controllers=this.opts.makeControllers(this);for(let i=0;i<this.controllers.length;i++)this.controllers[i].setup(this,i)}_generatePlanets(){let e=this.world_size,t=this.rng,n=this.planet_radius;if(this.planet_count===1){let r=t.randfRange(n.x,n.y);this.physics.addPlanet(new ve(e.x*.5,e.y*.5,e.z*.5),r,r+(In[this.stage].hold_height??0));return}let i=0;for(;this.physics.planets.length<this.planet_count&&i<2e3||this.physics.planets.length<Math.min(3,this.planet_count);){i++;let r=t.randfRange(n.x,n.y),a=new ve(t.randfRange(r+50,e.x-r-50),t.randfRange(r+50,e.y-r-50),t.randfRange(r+50,e.z-r-50));this.physics.planets.every(o=>a.dist(o.center)>=r+o.radius+110)&&this.physics.addPlanet(a,r)}}_planetHomes(){let e=this._planetSpots(this.physics.planets),t=this.physics.planets[0].center;return[e.filter(n=>n.x<t.x-60),e.filter(n=>n.x>t.x+60)]}_islandHomes(e){let t=this.world_size.x/2,n=[],i=[];for(let r of e)r.slab?(n.push({...r,half:0}),i.push({...r,half:1})):r.cx<t?n.push(r):i.push(r);return[this._islandSpots(n),this._islandSpots(i)]}_islandSpots(e){let t=[],n=this.rng,i=this.world_size;if(!e.length)return t;let r=[];for(let o of e)r.includes(o.tier??0)||r.push(o.tier??0);let a=new ve(0,-1,0);for(let o=0;o<160;o++){let l=r[n.randi()%r.length],c=e.filter(x=>(x.tier??0)===l),h=c[n.randi()%c.length],d,u;if(h.slab)d=n.randfRange(i.x*(h.half?.56:.06),i.x*(h.half?.94:.44)),u=n.randfRange(i.z*.06,i.z*.94);else{let x=n.randf()*wt,m=Math.sqrt(n.randf())*h.r*.75;d=h.cx+_n(x)*m,u=h.cz+gn(x)*m}let f=h.top+(h.max_lift??0)+70,p=this.terrain.raycast(new ve(d,f,u),a,f-this.abyss_y,1);p&&p.y>this.abyss_y&&t.push(new ve(d,p.y+1,u))}return t}_chooseSpawns(e){let t=this.world_size,n=this.rng;for(let a=0;a<2;a++)e[a].length||(e[a]=[new ve(t.x*(.25+.5*a),t.y,t.z/2)]);let i=[];for(let a=0;a<2;a++)for(let o=0;o<nc;o++)i.push(e[a][n.randi()%e[a].length]);let r=this._minPairGap(i);for(let a=0;a<3e3&&!(r>=this.spawn_gap);a++){let o=this._closestUnitIndex(i),l=i.slice(),c=Math.trunc(o/nc);l[o]=e[c][n.randi()%e[c].length];let h=this._minPairGap(l);h>=r&&(i=l,r=h)}return i}_createUnits(e){let t=0;for(let n=0;n<2;n++)for(let i=0;i<nc;i++){let r=new rr;r.position=e[t].clone(),r.onFell=a=>this._onUnitFell(a),r.facing=new ve(n===0?1:-1,0,0),r.setup(t,n,up[n][i],cp[n],this.physics,this.terrain),r.setElement($l[i%$l.length]),r.grounded=!0,this.units.push(r),t++}}_minPairGap(e){let t=dn;for(let n=0;n<e.length;n++)for(let i=n+1;i<e.length;i++)t=Math.min(t,e[n].dist(e[i]));return t}_closestUnitIndex(e){let t=[0,1],n=dn;for(let i=0;i<e.length;i++)for(let r=i+1;r<e.length;r++){let a=e[i].dist(e[r]);a<n&&(n=a,t=[i,r])}return t[this.rng.randi()%2]}_planetSpots(e){let t=[];for(let n=0;n<200;n++){let i=e[this.rng.randi()%e.length],r=i.center,a=i.radius,o=this.rng.randfRange(.15,1),l=this.rng.randf()*wt,c=Math.sqrt(1-o*o),h=new ve(c*_n(l),o,c*gn(l)),d=this.terrain.raycast(r.add(h.mul(a*1.4)),h.neg(),a*1.4,1);if(!d)continue;let u=d.add(h.mul(1));this.physics.upAt(u).dot(h)<.9||t.push(u)}return t}submitCommand(e){if(this.net===null){this.command_queue.push(e);return}if((e.team??-1)===this.local_team){if(mp.includes(e.type)){for(let t=0;t<this.net_outbox.length;t++)if(this.net_outbox[t].type===e.type){this.net_outbox[t]=e;return}}this.net_outbox.push(e)}}isTurnOf(e){return this.phase===fn.AIMING&&this.current_team===e&&this.active_unit!==null}currentWeaponId(e=-1){e<0&&(e=this.current_team);let t=ft[this.team_weapon[e]];return this.active_unit&&this.active_unit.team===e&&(t=da(t,this.active_unit.element)),t}weaponFor(e,t){return t?da(e,t.element):e}ammoLeft(e,t){return this.team_ammo[e][t]??-1}debugTeam(e){return We.debug&&e===0&&!this.net}weaponAvailable(e,t){if(this.ammoLeft(e,t)===0)return!1;let n=lt(t);return n.special?this.active_unit!==null&&this.active_unit.team===e&&!this.active_unit.special_used:this.round_number<(n.min_round??0)&&!this.debugTeam(e)?!1:n.hp_ratio_max!==void 0&&!this.debugTeam(e)?this.active_unit===null||this.active_unit.team!==e?!1:this.active_unit.hp/this.active_unit.MAX_HP<=n.hp_ratio_max:!0}isOver(){return this.phase===fn.GAME_OVER}_applyCommand(e){if(!this.isTurnOf(e.team??-1))return;let t=this.active_unit;switch(e.type){case"walk":t.walk(Math.sign(Number(e.dir)),wi,!!e.safe);break;case"aim":t.rooted_turns===0&&this._aim(t,e);break;case"charge":t.charge=qe(Number(e.value),0,1);break;case"weapon":{let n=aa(Math.trunc(e.index),ft.length);ft[n]==="special"?this._useSpecial():this.weaponAvailable(this.current_team,ft[n])&&(this.team_weapon[this.current_team]=n);break}case"skip":t.charge=0,this.controllers[this.current_team].endTurn(),this.aim_guide.clear(),this._beginSettling();break;case"fire":t.rooted_turns>0||e.current||this._aim(t,e),this._fire(qe(Number(e.power),.05,1));break}}_aim(e,t){if(Array.isArray(t.facing)&&t.facing.length===3){let n=ve.from(t.facing);n.lenSq()>1e-9&&Number.isFinite(n.x+n.y+n.z)&&e.setFacing(n.norm())}t.pitch!==void 0&&Number.isFinite(Number(t.pitch))&&(e.pitch=this.clampPitch(Number(t.pitch)))}_fire(e){let t=this.active_unit,n=this.currentWeaponId(),i=t.buffs;i.teleport?(n="teleport",delete i.teleport):this.weaponAvailable(this.current_team,n)||(this.team_weapon[this.current_team]=0,n=this.currentWeaponId()),this.team_ammo[this.current_team][n]!==void 0&&(this.team_ammo[this.current_team][n]-=1);let r=lt(n);t.pitch=this.clampPitch(t.pitch,n),t.charge=0,this.last_power[t.unit_id]=e,this.last_shot={facing:t.facing,pitch:t.pitch,power:e,weapon:n},this.shots_left=Math.trunc(r.shots??1)-1,this.shot_dmg_mult=1+this._eventValue("dmg")/100,this.team_boost[this.current_team]>0&&r.boost===void 0&&(this.shot_dmg_mult*=1+this.team_boost[this.current_team],this.team_boost[this.current_team]=0),this.shot_dmg_mult*=1+this.powerBonus(t),this.shot_radius_mult=1+this._eventValue("blast")/100,this.shot_dmg_mult*=1+Number(i.dmg??0),i.double&&(this.shots_left+=1),this.shot_poison=!!i.poison,delete i.dmg,delete i.double,delete i.poison,this._launch(this.last_shot),this.team_weapon[this.current_team]=0,this.phase=fn.FLYING,this.aim_guide.clear(),this.controllers[this.current_team].endTurn()}_launch(e){let t=lt(e.weapon),n=Math.trunc(t.spread??1),i=Si(t.spread_deg??0),r=t.volley_gap??0;for(let a=0;a<n;a++){let o=(a-(n-1)/2)*i;r>0&&a>0?this.volley.push([r*a,o]):this._launchOne(e,o)}}_launchOne(e,t){let n=this.active_unit;this.sfx.play("fire");let i=t!==0?e.facing.rotatedAround(n.up,t).onPlane(n.up):e.facing,r=n.dirFor(i,e.pitch),a=n.position.add(n.up.mul(10)).add(r.mul(14)),o=this._spawnProjectile(a,r.mul(e.power*Qs),e.weapon);t!==0&&(o.wind_mult=lt(e.weapon).side_wind_mult??1)}_tickVolley(e){for(let t of this.volley.slice())t[0]-=e,t[0]<=0&&(this.volley.splice(this.volley.indexOf(t),1),this.active_unit.alive&&this._launchOne(this.last_shot,t[1]))}_spawnProjectile(e,t,n,i=.15){let r=new _a(this,e,t,n,i);return this.projectiles.push(r),r}physicsTick(){if(this.net){this._netTick();return}for(;this.command_queue.length;)this._applyCommand(this.command_queue.shift());this._step(wi);for(let e of this.controllers)e.physicsTick(wi)}_netTick(){let e=this.net;if(!e.connected())return;for(;this.net_sent<this.net_tick+e.DELAY;)e.sendTick(this.net_sent,this.net_outbox),this.net_outbox=[],this.net_sent++;let t=0;for(;t<pp&&e.hasTick(this.net_tick);){for(let n of e.takeTick(this.net_tick))this._applyCommand(n);this._step(wi),this.net_tick++,t++,this.net_tick%60===0&&e.sendSum(this.net_tick,this.checksum())}this.net_wait=t>0?0:this.net_wait+wi,this.net_wait>fp&&e.drop();for(let n of this.controllers)n.physicsTick(wi)}checksum(){let e=`${this.turn_number}|${this.rng.state}|${this.phase}|`;for(let t of this.units)e+=`${t.position.x.toFixed(2)},${t.position.y.toFixed(2)},${t.hp};`;return iu(e)}_step(e){for(let n of this.units)n.tick(e);this._tickCrates(e);let t=this.active_unit;switch(this.phase===fn.AIMING&&t&&t.alive&&(t.grounded&&(t.tilt=t.groundTilt()),t.aim_range=this.levelRange(),t.rooted_turns===0&&(t.pitch=this.clampPitch(t.pitch))),this.phase){case fn.AIMING:this.turn_time_left-=e,(this.turn_time_left<=0||!t.alive)&&(this.controllers[this.current_team].endTurn(),this._beginSettling());break;case fn.FLYING:for(let n of this.projectiles.slice())n.tick(e),n.done&&this.projectiles.splice(this.projectiles.indexOf(n),1);this._tickStrikes(e),this._tickVolley(e),!this.projectiles.length&&!this.pending_strikes.length&&!this.volley.length&&(this.shots_left>0&&this.active_unit.alive?(this.refire_timer+=e,this.refire_timer>=rp&&(this.refire_timer=0,this.shots_left-=1,this._launch(this.last_shot))):this._beginSettling());break;case fn.SETTLING:this.settle_time-=e,(this.settle_time<=0&&this._allGrounded()||this.settle_time<-4)&&this._endTurn();break}this.headless&&(this.fx.length=0)}frameUpdate(e){this.phase===fn.FLYING&&this.projectiles.length?this.camera.follow(this.projectiles[0].position,this.projectiles[0]):this.phase===fn.FLYING&&this.pending_strikes.length?this.camera.follow(this.pending_strikes[0].pos,null):this.active_unit&&this.camera.follow(this.active_unit.bodyCenter(),this.active_unit),this._updateAimGuide(e);let t=this.aim_guide;this.camera.focus=t.charging}_updateAimGuide(e){if(e<=0||this.autoplay||!this.isTurnOf(this.local_team)){this.aim_guide.clear();return}let t=this.active_unit,n=t.charge>0?t.charge:this.last_power[t.unit_id]??.6,i=t.aimDir().mul(n*Qs),r=lt(this.currentWeaponId()),a=this.physics.simulatePath(t.muzzle(),i,this.terrain,e);this.aim_guide.showPath(a,r.color);let o=a[a.length-1],l=this.aim_guide,c=a.length>1&&this.terrain.isSolid(o),h=a.length>1&&!this.physics.bounds.has(o);l.landing=c||h?o:null,l.miss=h&&!c,l.radius=(r.radius??30)*(1+this._eventValue("blast")/100),l.charging=t.charge>0}_beginSettling(){this.phase=fn.SETTLING,this.settle_time=.8}_allGrounded(){for(let e of this.units)if(e.alive&&!e.grounded)return!1;return!0}unitAt(e){let t=js*js;for(let n of this.units)if(n.alive&&n.bodyCenter().distSq(e)<t)return n;return null}nearestEnemy(e,t){let n=null,i=dn;for(let r of this.units)if(r.alive&&r.team!==t){let a=r.bodyCenter().distSq(e);a<i&&(i=a,n=r)}return n}unitHitPoints(){return this.units.filter(e=>e.alive).map(e=>e.bodyCenter())}onDetonation(e,t,n,i=!1){let r=lt(t);if(this.shot_poison&&this._spreadPoison(e),r.teleport){this._teleport(e);return}if(r.strike_width){this._callSkyStrike(e,t);return}let a=r.radius*this.shot_radius_mult;r.heal?this.sfx.play("heal"):r.root_radius?this.sfx.play("zap"):a>0&&this.sfx.play("boom",a/40);let o=this.current_team;if(a>0){let c=r.carve??r.radius;!i&&r.miss_carve!==void 0&&(c=r.miss_carve),this.terrain.carve(e,c*this.shot_radius_mult*this.carve_mult)}r.boost!==void 0&&(this.team_boost[o]=r.boost,this._floatText(this._above(e,60),z("\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 %d%%",Math.trunc(r.boost*100)),new se(.5,1,.6)));let l=Math.max(a*1.5,r.heal_radius??0);for(let c of this.units){if(!c.alive)continue;let h=c.bodyCenter(),d=h.dist(e);if(r.root_radius&&c.team!==o&&d<r.root_radius&&c.rooted_turns>0?c.skip_next||(c.skip_next=!0,this._floatText(this._above(h,46),z("\u0E42\u0E14\u0E19\u0E02\u0E49\u0E32\u0E21\u0E15\u0E32\u0E16\u0E31\u0E14\u0E44\u0E1B!"),new se(.6,.85,1))):r.root_radius&&c.team!==o&&d<r.root_radius&&(c.rooted_turns=1,c.setFacing(c.facing.rotatedAround(c.up,this.rng.randf()*wt)),c.pitch=90-this.rng.randfRange(0,160),this._floatText(this._above(h,46),z("\u0E15\u0E34\u0E14\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22!"),new se(.6,.85,1))),d>=l||r.friendly_safe&&c.team===o)continue;if(r.heal&&c.team===o){let g=c.heal(Math.trunc(r.heal));g>0&&this._floatText(this._above(h,30),`+${g}`,new se(.5,1,.55));continue}let u=1-d/l,f=r.damage;i&&c===this.unitAt(e)&&(f+=r.direct_bonus??0);let p=1,x=r.element??"";r.elemental&&this.active_unit&&(x=this.active_unit.element),x&&c.element&&(xn[x].beats===c.element?p+=Jl:xn[c.element].beats===x&&(p-=Jl));let m=Zl(f*u*this.shot_dmg_mult*p);m<=0||this._hurt(c,m,new se(1,.85,.4))}if(r.bomblets){let c=n.lenSq()>1?n.norm().neg():this.physics.upAt(e),h=Math.trunc(i?r.direct_bomblets??r.bomblets:r.bomblets),d=i?r.direct_bomblet_speed??new Xe(180,300):new Xe(180,300),u=c.onPlane(c).cross(c).norm();for(let f=0;f<h;f++){let p=u.rotatedAround(c,this.rng.randf()*wt),x=c.rotatedAround(p,this.rng.randfRange(-1.1,1.1));this._spawnProjectile(e.add(x.mul(6)),x.mul(this.rng.randfRange(d.x,d.y)),"bomblet",.05)}}this._addFx(new Wi(e,Math.max(a,(r.root_radius??r.heal_radius??0)*.7),r.color)),this.camera.shake=Math.max(this.camera.shake,a*.3)}_addFx(e){this.headless||this.fx.push(e)}_hurt(e,t,n){if(!(t<=0||!e.alive)){if(e.barrier){e.barrier=!1,this.sfx.play("zap"),this._floatText(this._above(e.bodyCenter(),30),z("\u0E1A\u0E32\u0E40\u0E23\u0E35\u0E22\u0E01\u0E31\u0E19\u0E44\u0E27\u0E49!"),new se(.55,.9,1));return}e.takeDamage(t),this.sfx.play("hit"),this._floatText(this._above(e.bodyCenter(),30),`-${t}`,n)}}_spreadPoison(e){this._addFx(new Wi(e,yu*.7,new se(.4,1,.35)));for(let t of this.units)t.alive&&t.team!==this.current_team&&t.bodyCenter().dist(e)<yu&&(t.poison_turns=dp,this._floatText(this._above(t.bodyCenter(),62),z("\u0E15\u0E34\u0E14\u0E1E\u0E34\u0E29!"),new se(.5,1,.4)))}_teleport(e){let t=this.active_unit;if(!t||!t.alive)return;let n=this.physics.upAt(e),i=null;for(let r=0;r<48;r++){let a=e.add(n.mul(r));if(!this.terrain.isSolid(a)){this.terrain.isSolid(a.sub(n))&&this._roomToStand(a,n)&&(i=a);break}}if(i===null||i.y<this.abyss_y+20){this._floatText(e.add(n.mul(30)),z("\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E1E\u0E25\u0E32\u0E14!"),new se(.8,.6,1));return}t.position=i,t.velocity=new ve,t.grounded=!0,t.up=n,this.sfx.play("zap"),this._addFx(new Wi(i,40,new se(.75,.55,1))),this._floatText(i.add(n.mul(50)),z("\u0E27\u0E32\u0E23\u0E4C\u0E1B!"),new se(.8,.65,1))}_roomToStand(e,t){for(let n=1;n<20;n++)if(this.terrain.isSolid(e.add(t.mul(n))))return!1;return!0}_callSkyStrike(e,t){let n=lt(t),i=this.physics.upAt(e);this.pending_strikes.push({pos:e,axis:i,weapon:t,time:n.strike_delay}),this.sfx.play("beam"),this._addFx(new xa(e,i,n.strike_width,n.strike_delay,n.color))}_tickStrikes(e){for(let t of this.pending_strikes.slice())t.time-=e,t.time<=0&&(this.pending_strikes.splice(this.pending_strikes.indexOf(t),1),this._skyStrike(t.pos,t.axis,lt(t.weapon)))}_skyStrike(e,t,n){let i=n.strike_width*this.shot_radius_mult,r=n.strike_carve*this.shot_radius_mult*this.carve_mult,a=t.onPlane(t).cross(t).norm(),o=e.sub(t.mul(10));this.terrain.carve(o,r);for(let l=0;l<6;l++){let c=a.rotatedAround(t,l*wt/6);this.terrain.carve(o.add(c.mul(i*.55)),r)}for(let l of this.units){if(!l.alive)continue;let c=l.bodyCenter().sub(e),h=c.dot(t),d=c.sub(t.mul(h)).len();if(d>=i||h<-90)continue;let u=Zl(n.damage*(1-.6*d/i)*this.shot_dmg_mult);this._hurt(l,u,new se(1,.9,.5))}this.camera.shake=Math.max(this.camera.shake,22)}_dropCrate(e=""){if(this.crates=this.crates.filter(o=>!o.gone),this.crates.length>=op)return;e===""&&(e=this.crate_drops%2===0?"ammo":"buff",this.crate_drops++);let t=this.rng,n=this.world_size,i=null,r=this._reachableSpots();if(e==="warp"){let o=r.filter(l=>!this.units.some(c=>c.alive&&c.position.dist(l)<60));if(o.length){let l=o[t.randi()%o.length],c=new fs(l,e,this.physics,this.terrain);c.landed=!0,this.crates.push(c),this._floatText(this._above(l,40),z("\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E42\u0E1C\u0E25\u0E48\u0E02\u0E36\u0E49\u0E19\u0E21\u0E32!"),new se(.5,1,.95));return}}for(let o=0;o<12&&r.length;o++){let l=r[t.randi()%r.length],c=this._crateStart(l);if(this._crateLandsNear(c,l)){i=c;break}}if(i===null)if(!this.physics.planets.length)i=new ve(t.randfRange(80,n.x-80),n.y+200,t.randfRange(80,n.z-80));else{let o=this.physics.planets[t.randi()%this.physics.planets.length],l=t.randfRange(.2,1),c=t.randf()*wt,h=Math.sqrt(1-l*l);i=o.center.add(new ve(h*_n(c),l,h*gn(c)).mul(o.radius+260))}this.crates.push(new fs(i,e,this.physics,this.terrain));let a=e==="ammo"?z("\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E40\u0E2A\u0E1A\u0E35\u0E22\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E01!"):e==="buff"?z("\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E1E\u0E25\u0E31\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E01!"):z("\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E01!");this._floatText(i,a,new se(1,.85,.5))}_reachableSpots(){let e=[],t=new rr;t.setup(-1,0,"",new se(1,1,1),this.physics,this.terrain);for(let n of this.units)if(!(!n.alive||!n.grounded))for(let i=0;i<8;i++){t.position=n.position,t.up=this.physics.upAt(n.position),t.facing=n.facing.rotatedAround(t.up,i*wt/8).onPlane(t.up),t.grounded=!0;let r=0;for(let a=0;a<900;a++){t.up=this.physics.upAt(t.position),t.facing=t.facing.onPlane(t.up);let o=t.position;if(t.walk(1,wi,!0),t.position.equals(o))break;r+=o.dist(t.position),r>=24&&(e.push(t.position),r=0)}}return e}_crateStart(e){return e.add(this.physics.upAt(e).mul(260))}_crateLandsNear(e,t){let n=new fs(e,"ammo",this.physics,this.terrain);for(let i=0;i<2400;i++){if(n.tick(wi),n.gone)return!1;if(n.landed)return n.position.dist(t)<40}return!1}_tickCrates(e){for(let t of this.crates.slice()){if(t.tick(e),t.landed&&t.expire_round<0&&(t.expire_round=this.round_number+ap),t.landed&&(t.rounds_left=Math.max(0,t.expire_round-this.round_number)),t.gone){this._removeCrate(t);continue}for(let n of this.units)if(n.alive&&n.bodyCenter().dist(this._above(t.position,10))<hu+10){this._collect(t,n);break}}}_removeCrate(e){let t=this.crates.indexOf(e);t>=0&&this.crates.splice(t,1)}_expireCrates(){for(let e of this.crates.slice())e.gone||e.expire_round<0||this.round_number<e.expire_round||(this._floatText(this._above(e.position,40),e.kind==="warp"?z("\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E2B\u0E32\u0E22\u0E44\u0E1B"):z("\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E2B\u0E32\u0E22\u0E44\u0E1B"),new se(1,.85,.5)),this._removeCrate(e))}_useSpecial(){if(!this.weaponAvailable(this.current_team,"special"))return;let e=this.active_unit;e.special_used=!0;let t=lt(da("special",e.element)),n=e.team;if(this.sfx.play(t.special==="bloom"?"heal":"zap"),this._addFx(new Wi(e.bodyCenter(),90,t.color)),this._floatText(this._above(e.bodyCenter(),60),t.name,t.color),t.special==="rally")this.team_rally[n]=hs,this.rally_caster[n]=e.unit_id;else if(t.special==="curse")this.team_curse[1-n]=hs;else if(t.special==="bloom"){this.team_bloom[n]=hs;for(let i of this.units)i.alive&&i.team===n&&this._healText(i,i===e?ru:au)}this._refreshPowerMarks(),e.charge=0,this.controllers[this.current_team].endTurn(),this.aim_guide.clear(),this._beginSettling()}_healText(e,t){let n=e.heal(t);n>0&&this._floatText(this._above(e.bodyCenter(),30),`+${n}`,new se(.5,1,.55))}powerStage(e){return e>0?hs-e+1:0}powerBonus(e){let t=0,n=this.powerStage(this.team_rally[e.team]);n===1&&e.unit_id!==this.rally_caster[e.team]?t+=us[0]:n===2&&(t+=us[1]);let i=this.powerStage(this.team_curse[e.team]);return i>0&&(t-=ha[i-1]),t}_refreshPowerMarks(){for(let e of this.units)e.power_bonus=this.powerBonus(e),e.bloom_next=this.powerStage(this.team_bloom[e.team])===1}_tickElementPowers(){for(let e=0;e<2;e++)if(this.team_rally[e]=Math.max(0,this.team_rally[e]-1),this.team_curse[e]=Math.max(0,this.team_curse[e]-1),this.team_bloom[e]>0&&(this.team_bloom[e]-=1,this.team_bloom[e]===hs-1))for(let t of this.units)t.alive&&t.team===e&&this._healText(t,ua);this._refreshPowerMarks()}_collect(e,t){if(this.sfx.play("pickup"),this._removeCrate(e),e.kind==="buff"||e.kind==="warp"){this._collectBuff(t,e.kind==="warp"?"teleport":"");return}let n=mu[this.rng.randi()%mu.length];this.team_ammo[t.team][n]!==void 0&&(this.team_ammo[t.team][n]+=1);let i=z("+1 \u0E19\u0E31\u0E14 \u0E40\u0E1A\u0E2D\u0E23\u0E4C %d %s",(ft.indexOf(n)+1)%10,lt(n).name);this._floatText(this._above(t.bodyCenter(),50),i,new se(.6,1,.6))}_collectBuff(e,t=""){let n=this.rng;t===""&&(t=_u[n.randi()%_u.length]);let i="";switch(t){case"hp":i=z("+%d HP",e.heal(n.randiRange(15,40)));break;case"dmg":{let r=n.randiRange(10,50);e.buffs.dmg=r/100,i=z("\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E14\u0E32\u0E40\u0E21\u0E08 +%d%%",r);break}case"double":e.buffs.double=!0,i=z("\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E22\u0E34\u0E07\u0E0B\u0E49\u0E33\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34");break;case"teleport":e.buffs.teleport=!0,i=z("\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E27\u0E32\u0E23\u0E4C\u0E1B");break;case"poison":e.buffs.poison=!0,i=z("\u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E21\u0E35\u0E1E\u0E34\u0E29");break;case"barrier":e.barrier=!0,i=z("\u0E1A\u0E32\u0E40\u0E23\u0E35\u0E22! \u0E01\u0E31\u0E19\u0E14\u0E32\u0E40\u0E21\u0E08\u0E44\u0E14\u0E49 1 \u0E04\u0E23\u0E31\u0E49\u0E07");break}e===this.active_unit&&this.phase!==fn.AIMING&&(e.buff_keep=!0),this._floatText(this._above(e.bodyCenter(),50),i,new se(1,.8,.35))}_onUnitFell(e){this.sfx.play("fall");let t=new ve(e.position.x,Math.max(e.position.y,this.abyss_y+60),e.position.z),n=e.fell_into_core?z("%s \u0E15\u0E01\u0E25\u0E07\u0E44\u0E1B\u0E43\u0E19\u0E41\u0E01\u0E19\u0E14\u0E32\u0E27!",e.unit_name):z("%s \u0E2B\u0E32\u0E22\u0E44\u0E1B\u0E43\u0E19\u0E2D\u0E27\u0E01\u0E32\u0E28!",e.unit_name);this._floatText(t,n,new se(1,.5,.5))}_above(e,t){return e.add(this.physics.upAt(e).mul(t))}_floatText(e,t,n){this._addFx(new ya(e,t,n))}aliveCount(e){return this.units.filter(t=>t.alive&&t.team===e).length}_endTurn(){let e=this.active_unit;e&&(e.is_active=!1,e.charge=0,e.rooted_turns=Math.max(0,e.rooted_turns-1),this.time_used[e.unit_id]=this.turn_start_time-Math.max(this.turn_time_left,0),e.buff_keep?e.buff_keep=!1:e.buffs={}),this._checkGameOver()||this._startTurn()}_checkGameOver(){let e=this.aliveCount(0),t=this.aliveCount(1);return e===0||t===0?(this.phase=fn.GAME_OVER,this.winner=e===t?-1:e>0?0:1,this.active_unit=null,this.log&&this.log(`game over after ${this.turn_number} turns (${this.round_number} rounds), winner: ${this.winner}`),this.sfx.play(this.winner===this.local_team?"win":"lose"),this.emit("game_over",this.winner),!0):!1}_used(e){return this.time_used[e.unit_id]??or}_startRound(){this.round_number++;let e=this.round_number===1,t=[[],[]];for(let r of this.units)r.alive&&t[r.team].push(r);let n;if(e)n=this.rng.randi()%2;else{for(let o=0;o<2;o++)t[o].sort((l,c)=>this._used(l)-this._used(c)||l.unit_id-c.unit_id);let r=this._used(t[0][0]),a=this._used(t[1][0]);n=r<a?0:a<r?1:this.rng.randi()%2}this.round_queue=[];let i=n;for(;t[0].length||t[1].length;)t[i].length&&this.round_queue.push(t[i].shift()),i=1-i;this.last_round_time=Object.assign({},this.time_used),this.time_used={};for(let r of this.units)r.order_num=0,r.order_done=!1;if(this.round_queue.forEach((r,a)=>{r.order_num=a+1}),this._tickElementPowers(),this._expireCrates(),this.round_number>1&&(this._dropCrate(),In[this.stage].warp_crates&&this._dropCrate("warp")),this.round_event=null,this.rng.randf()<lp){let r=pu[this.rng.randi()%pu.length],a=0;for(;a===0;)a=r==="time"?this.rng.randiRange(-10,10):this.rng.randiRange(-4,4)*5;this.round_event={kind:r,value:a}}this.log&&this.log(`round ${this.round_number} first team ${n} order ${this.round_queue.map(r=>r.unit_name).join(",")} event ${JSON.stringify(this.round_event)}`),this.emit("round_started",this.round_number,n,e)}_eventValue(e){return this.round_event&&this.round_event.kind===e?Math.trunc(this.round_event.value):0}_startTurn(){for(this.turn_number++,this.active_unit=null;this.active_unit===null;){for(;!this.round_queue.length;)this._startRound();let n=this.round_queue.shift();if(n.order_done=!0,n.barrier=!1,n.alive&&n.skip_next){n.skip_next=!1,n.rooted_turns=0,this.time_used[n.unit_id]=or+60,this._floatText(this._above(n.bodyCenter(),46),z("\u0E02\u0E49\u0E32\u0E21\u0E15\u0E32 (\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22\u0E0B\u0E49\u0E2D\u0E19)"),new se(.6,.85,1));continue}if(n.alive&&n.poison_turns>0&&(n.poison_turns-=1,n.takeDamage(xu),this._floatText(this._above(n.bodyCenter(),30),z("\u0E1E\u0E34\u0E29 -%d",xu),new se(.5,1,.4)),!n.alive&&this._checkGameOver()))return;n.alive&&(this.active_unit=n)}let e=this.active_unit;this.current_team=e.team;let t=this.rng.randf()*wt;this.physics.wind=new ve(_n(t),0,gn(t)).mul(this.rng.randfRange(0,wa)),e.is_active=!0,this.sfx.play("turn"),e.tilt=e.groundTilt(),e.rooted_turns===0&&(e.pitch=this.clampPitch(e.pitch)),this.weaponAvailable(this.current_team,this.currentWeaponId())||(this.team_weapon[this.current_team]=0),this.shots_left=0,this.volley=[],this.refire_timer=0,this.camera.follow(e.bodyCenter(),e,!0),this.turn_start_time=or+this._eventValue("time"),this.turn_time_left=this.turn_start_time,this.command_queue=[],this.phase=fn.AIMING,this.controllers[this.current_team].beginTurn(e),this.log&&this.log(`turn ${this.turn_number} team ${this.current_team} ${e.unit_name} alive=${this.aliveCount(0)}/${this.aliveCount(1)}`),this.emit("turn_started",this.current_team,e)}upcomingUnits(){return this.round_queue.filter(e=>e.alive)}aimRange(e=""){return e===""&&(e=this.currentWeaponId(),this.active_unit&&this.active_unit.buffs.teleport&&(e="teleport")),lt(e).elev??new Xe(-70,90)}levelRange(e=""){let t=this.aimRange(e),n=this.active_unit?this.active_unit.tilt:0;return new Xe(Math.max(t.x+n,-70),Math.min(t.y+n,90))}clampPitch(e,t=""){let n=this.levelRange(t);return qe(e,n.x,n.y)}teamName(e){return this.net?e===this.local_team?z("\u0E04\u0E38\u0E13"):z("\u0E2D\u0E35\u0E01\u0E1D\u0E48\u0E32\u0E22"):z(hp[e])}eventText(){let e=this.round_event;if(!e)return"";let t=Math.abs(this._eventValue(e.kind));switch(e.kind){case"dmg":return z(e.value>0?"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 %d%%":"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E40\u0E1A\u0E32\u0E25\u0E07 %d%%",t);case"time":return z(e.value>0?"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E40\u0E27\u0E25\u0E32\u0E15\u0E48\u0E2D\u0E15\u0E32\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E02\u0E36\u0E49\u0E19 %d \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35":"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E40\u0E27\u0E25\u0E32\u0E15\u0E48\u0E2D\u0E15\u0E32\u0E25\u0E14\u0E25\u0E07 %d \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",t);case"blast":return z(e.value>0?"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E27\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E01\u0E27\u0E49\u0E32\u0E07\u0E02\u0E36\u0E49\u0E19 %d%%":"\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49\u0E27\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E41\u0E04\u0E1A\u0E25\u0E07 %d%%",t)}return""}};var xp=.7,yp=6,vp=1.6,Mp=2.6,Sp=60,bp=320,wp=45,Ep=2.6,Gt={IDLE:0,WAIT:1,WALK:2,SEARCH:3,AIM:4,CHARGE:5},vu=()=>typeof performance<"u"?performance.now():Date.now(),Ea=class{constructor(e=Math.random()*4294967296>>>0,t=yp){this.rng=new Vn(e),this.budget=t,this.game=null,this.team=1,this.unit=null,this.state=Gt.IDLE,this.wait=0,this.candidates=[],this.refined=!1,this.best_facing=new ve(1,0,0),this.best_pitch=30,this.walk_facing=new ve(1,0,0),this.best_power=.6,this.best_score=dn,this.charge=0,this.walk_dir=0,this.walk_goal=null,this.walk_time=0,this.walked_for_aim=!1,this._last_pos=new ve,this._stuck=0,this.angle_error_deg=.8,this.power_error=.01}setup(e,t){this.game=e,this.team=t;let n=ds[We.bot_level]||ds[0];this.angle_error_deg=n[1],this.power_error=n[2]}cmd(e){e.team=this.team,this.game.submitCommand(e)}beginTurn(e){if(this.unit=e,this.state=Gt.WAIT,this.wait=xp,this.best_score=dn,this.refined=!1,this.charge=0,this.walked_for_aim=!1,this._fillCandidates(),this._wantSpecial()){this.cmd({type:"weapon",index:ft.indexOf("special")}),this.state=Gt.IDLE;return}this.cmd({type:"weapon",index:ft.indexOf(this._pickWeapon())});let t=this._reachableCrate();t!==null&&this._startWalk(t.position,0)}_fillCandidates(){this.candidates=[],this.best_score=dn,this.refined=!1;let e=this.unit,t=this.game;if(e.rooted_turns>0){this.refined=!0;for(let a=5;a<=100;a++)this.candidates.push([e.facing,e.pitch,a/100]);return}let n=[];for(let a of t.units){if(!a.alive||a.team===this.team)continue;let o=a.position.sub(e.position).onPlane(e.up,e.facing);for(let l=-12;l<=12;l+=4)n.push(o.rotatedAround(e.up,Si(l)))}let i=t.levelRange(),r=Math.max(5,(i.y-i.x)/9);for(let a of n)for(let o=i.x;o<=i.y+.01;o+=r)for(let l=30;l<=100;l+=10)this.candidates.push([a,o,l/100]);for(let a=this.candidates.length-1;a>0;a--){let o=this.rng.randi()%(a+1),l=this.candidates[a];this.candidates[a]=this.candidates[o],this.candidates[o]=l}}_pickWeapon(){let e=this.game,t=this.team;if(e.weaponAvailable(t,"rage")&&this.rng.randf()<.8)return"rage";let n={plasma:5,cluster:1,driller:1,double:1,triple:1,snare:.7,seeker:.6,sky:.6},i=0;for(let a in n)e.weaponAvailable(t,a)&&(i+=n[a]);let r=this.rng.randf()*i;for(let a in n)if(e.weaponAvailable(t,a)&&(r-=n[a],r<=0))return a;return"plasma"}_wantSpecial(){let e=this.game;if(!e.weaponAvailable(this.team,"special"))return!1;if(this.unit.element==="wood"){let t=0;for(let n of e.units)n.alive&&n.team===this.team&&(t+=n.MAX_HP-n.hp);return t>=60}return this.rng.randf()<.15}endTurn(){this.unit=null,this.state=Gt.IDLE}physicsTick(e){let t=this.game,n=this.unit;if(!(n===null||!t.isTurnOf(this.team)))switch(this.state){case Gt.WAIT:this.wait-=e,this.wait<=0&&(this.state=this.walk_dir!==0?Gt.WALK:Gt.SEARCH);break;case Gt.WALK:this._walkStep(e);break;case Gt.SEARCH:this._searchStep();break;case Gt.AIM:{let i=vp*e,r=this.best_facing.onPlane(n.up,n.facing),a=n.facing.signedAngle(r,n.up),o=this.best_pitch-n.pitch,l=i*180/Math.PI,c=Math.abs(a)<=i?r:n.facing.rotatedAround(n.up,Yl(a)*i),h=Math.abs(o)<=l?this.best_pitch:n.pitch+Yl(o)*l;this.cmd({type:"aim",facing:c.arr(),pitch:h}),Math.abs(a)<=i&&Math.abs(o)<=l&&(this.state=Gt.CHARGE);break}case Gt.CHARGE:this.charge=Math.min(this.best_power,this.charge+e/Mp),this.cmd({type:"charge",value:this.charge}),this.charge>=this.best_power&&(this.cmd({type:"fire",facing:this.best_facing.arr(),pitch:this.best_pitch,power:this.best_power}),this.state=Gt.IDLE);break}}_searchStep(){let e=this.game,t=this.unit,n=vu(),i=e.unitHitPoints();for(;this.candidates.length&&vu()-n<this.budget;){let r=this.candidates.pop(),a=e.clampPitch(r[1]),o=this._scoreShot(r[0],a,r[2],i);o<this.best_score&&(this.best_score=o,this.best_facing=r[0],this.best_pitch=a,this.best_power=r[2])}if(!this.candidates.length){if(this.best_score>wp&&!this.walked_for_aim&&t.rooted_turns===0){this.walked_for_aim=!0;let r=this._nearestEnemy(),a=r?r.position.sub(t.position).onPlane(t.up,t.facing):t.facing;this.rng.randf()<.35&&(a=a.neg()),this._startWalk(null,this.rng.randfRange(.8,1.8),a);return}if(!this.refined&&this.best_score<dn){this.refined=!0;for(let r=-4;r<=4;r+=2){let a=this.best_facing.rotatedAround(t.up,Si(r));for(let o=-4;o<=4;o+=2)for(let l=-5;l<=5;l++)this.candidates.push([a,this.best_pitch+o,qe(this.best_power+l*.01,.05,1)])}return}if(this.best_score===dn){let r=this._nearestEnemy();this.best_facing=r?r.position.sub(t.position).onPlane(t.up,t.facing):t.facing,this.best_pitch=e.clampPitch(45),this.best_power=.6}t.rooted_turns>0?(this.best_facing=t.facing,this.best_pitch=t.pitch):(this.best_facing=this.best_facing.rotatedAround(t.up,Si(this.rng.randfn(0,this.angle_error_deg))),this.best_pitch=e.clampPitch(this.best_pitch+this.rng.randfn(0,this.angle_error_deg))),this.best_power=qe(this.best_power+this.rng.randfn(0,this.power_error),.05,1),this.state=Gt.AIM}}_reachableCrate(){let e=this.unit;if(e.rooted_turns>0)return null;let t=null,n=bp;for(let i of this.game.crates){if(i.gone||!i.landed)continue;let r=i.position.dist(e.position);r<n&&Math.abs(i.position.sub(e.position).dot(e.up))<60&&(n=r,t=i)}return t}_startWalk(e,t,n=null){let i=this.unit;this.walk_goal=e,this.walk_time=e===null?t:Ep,e!==null&&(n=e.sub(i.position).onPlane(i.up,i.facing)),this.walk_facing=n,this.walk_dir=1,this._last_pos=i.position,this._stuck=0,this.state!==Gt.WAIT&&(this.state=Gt.WALK)}_walkStep(e){let t=this.unit;this.walk_time-=e;let n=this.walk_time<=0;if(this.walk_goal!==null&&t.position.dist(this.walk_goal)<8&&(n=!0),t.position.dist(this._last_pos)<.2?(this._stuck+=e,this._stuck>.35&&(n=!0)):this._stuck=0,this._last_pos=t.position,n||!t.alive){this.walk_dir=0,this.walk_goal=null,this.wait=.3,this.state=Gt.WAIT,this._fillCandidates();return}this.walk_goal!==null&&(this.walk_facing=this.walk_goal.sub(t.position).onPlane(t.up,t.facing)),this.cmd({type:"aim",facing:this.walk_facing.arr()}),this.cmd({type:"walk",dir:1,safe:!0})}_scoreShot(e,t,n,i){let r=this.game,a=this.unit,o=a.dirFor(e,t),l=a.position.add(a.up.mul(10)).add(o.mul(14)),c=r.physics.simulateShot(l,o.mul(n*Qs),r.terrain,i);if(c===null)return dn;let h=dn,d=!!lt(r.currentWeaponId()).friendly_safe;for(let u of r.units){if(!u.alive)continue;let f=c.dist(u.bodyCenter());u.team===this.team?f<Sp&&!d&&(h+=500):h=Math.min(h,f)}return h}_nearestEnemy(){let e=null,t=dn;for(let n of this.game.units)if(n.alive&&n.team!==this.team){let i=n.position.dist(this.unit.position);i<t&&(t=i,e=n)}return e}},Ta=class{setup(e,t){this.game=e,this.team=t}beginTurn(){}endTurn(){}physicsTick(){}};var lr=new Set,ic=new Set;function Mu(s){return ic.add(s),()=>ic.delete(s)}function Su(){window.addEventListener("keydown",s=>{(s.code==="Tab"||s.code==="Space"||s.code.startsWith("Arrow"))&&s.preventDefault();let e=!lr.has(s.code);if(lr.add(s.code),!(!e||s.repeat)){for(let t of[...ic])if(t(s)===!0)break}}),window.addEventListener("keyup",s=>lr.delete(s.code)),window.addEventListener("blur",()=>lr.clear())}var ai=(...s)=>s.some(e=>lr.has(e));var Tp=1.6,cr=class{constructor(){this.game=null,this.team=0,this.unit=null,this.charging=!1,this.charge=0,this.touch_walk=0,this.touch_turn=0,this.touch_aim=0,this.touch_fire=!1,this.touch_fine=!1,this.pred_facing=null,this.pred_pitch=0,this.skip_sent=!1}setup(e,t){this.game=e,this.team=t}beginTurn(e){this.unit=e,this.skip_sent=!1,this.charging=!1,this.charge=0}endTurn(){this.unit=null,this.charging=!1,this.charge=0,this.touch_fire=!1}cmd(e){e.team=this.team,this.game.submitCommand(e)}physicsTick(e){let t=this.game,n=this.unit;if(n===null||!t.isTurnOf(this.team)||this.skip_sent)return;let i=0;ai("KeyW")&&(i+=1),ai("KeyS")&&(i-=1),i=qe(i+this.touch_walk,-1,1),i!==0&&!this.charging&&this.cmd({type:"walk",dir:i});let r=0,a=0;if(ai("KeyA","ArrowLeft")&&(r-=1),ai("KeyD","ArrowRight")&&(r+=1),ai("ArrowUp")&&(a+=1),ai("ArrowDown")&&(a-=1),r=qe(r+this.touch_turn,-1,1),a=qe(a+this.touch_aim,-1,1),(r===0&&a===0||t.net===null||!this.pred_facing)&&(this.pred_facing=n.facing,this.pred_pitch=n.pitch),r!==0||a!==0){let o=ir[We.aim_speed][1];(ai("ShiftLeft","ShiftRight")||this.touch_fine)&&(o*=.25),this.charging&&(o*=mn(1,.25,this.charge));let l={type:"aim"};r!==0&&(this.pred_facing=this.pred_facing.rotatedAround(n.up,-r*o*Tp*e).onPlane(n.up,n.facing),l.facing=this.pred_facing.arr()),a!==0&&(this.pred_pitch=t.clampPitch(this.pred_pitch+a*o*e*180/Math.PI),l.pitch=this.pred_pitch),this.cmd(l)}ai("Space")||this.touch_fire?(this.charging=!0,this.charge=Math.min(1,this.charge+e/nr[We.charge_speed][1]),this.cmd({type:"charge",value:this.charge})):this.charging&&(this.charging=!1,this.cmd({type:"fire",facing:n.facing.arr(),pitch:n.pitch,power:this.charge,current:t.net!==null}))}onKey(e){let t=this.game;if(this.unit===null||!t.isTurnOf(this.team))return!1;if(e.code==="Enter"||e.code==="NumpadEnter")return this.skipTurn(),!0;let n=0,i=t.team_weapon[this.team];if(e.code==="KeyQ")n=-1;else if(e.code==="KeyE"||e.code==="Tab")n=1;else{let r=/^(Digit|Numpad)(\d)$/.exec(e.code);if(!r)return!1;let a=Number(r[2]),o=a===0?9:a-1;if(o>=ft.length)return!1;i=o}return this.cycleWeapon(n,i),!0}cycleWeapon(e,t=-1){let n=this.game;if(!(this.unit===null||!n.isTurnOf(this.team))){e!==0&&(t=n.team_weapon[this.team]+e);for(let i=0;i<ft.length;i++){let r=ft[aa(t,ft.length)];if(e===0||r!=="special"&&n.weaponAvailable(this.team,r))break;t+=e}this.cmd({type:"weapon",index:t})}}skipTurn(){let e=this.game;this.unit===null||!e.isTurnOf(this.team)||this.skip_sent||(this.skip_sent=!0,this.charging=!1,this.charge=0,this.touch_fire=!1,this.cmd({type:"skip"}))}};var sd=0,Bc=1,rd=2;var Gr=1,ad=2,Vs=3,Qn=0,Xt=1,Ot=2,is=0,Ws=1,Bn=2,kc=3,zc=4,od=5;var ss=100,ld=101,cd=102,hd=103,ud=104,dd=200,fd=201,pd=202,md=203,Hc=204,Gc=205,gd=206,_d=207,xd=208,yd=209,vd=210,Md=211,Sd=212,bd=213,wd=214,oo=0,lo=1,co=2,Ns=3,ho=4,uo=5,fo=6,po=7,Vr=0,Ed=1,Td=2,ei=0,Vc=1,Wc=2,Xc=3,qc=4,Yc=5,Zc=6,$c=7;var Jc=300,_i=301,Fi=302,Wr=303,Xr=304,mo=1e3,Yn=1001,go=1002,Ct=1003,Vo=1004;var Kc=1005;var on=1006,Ad=1007;var rs=1008;var pn=1009,jc=1010,Qc=1011,Xs=1012,Wo=1013,kn=1014,Rn=1015,zn=1016,Xo=1017,qo=1018,as=1020,eh=35902,th=35899,nh=1021,ih=1022,Hn=1023,$n=1026,ti=1027,sh=1028,Yo=1029,Oi=1030,Zo=1031;var $o=1033,qr=33776,Yr=33777,Zr=33778,$r=33779,Jo=35840,Ko=35841,jo=35842,Qo=35843,el=36196,tl=37492,nl=37496,il=37488,sl=37489,Jr=37490,rl=37491,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,_l=37819,xl=37820,yl=37821,vl=36492,Ml=36494,Sl=36495,bl=36283,wl=36284,Kr=36285,El=36286;var xr=2300,_o=2301,ro=2302,Pc=2303,Ic=2400,Lc=2401,Dc=2402;var Rd=3200;var jr=0,Cd=1,xi="",_t="srgb",yr="srgb-linear",vr="linear",ht="srgb";var ao=7680;var Pd=519,Id=512,Ld=513,Dd=514,rh=515,Nd=516,Ud=517,ah=518,oh=519,lh=35044;var ch="300 es",Tn=2e3,Us=2001;function Ap(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Rp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rp.Float16Array=Float16Array);function Cp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fd(){let s=Mr("canvas");return s.style.display="block",s}var bu={},Fs=null;function Sr(...s){let e="THREE."+s.shift();Fs?Fs("log",e,...s):console.log(e,...s)}function Od(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ne(...s){s=Od(s);let e="THREE."+s.shift();if(Fs)Fs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function De(...s){s=Od(s);let e="THREE."+s.shift();if(Fs)Fs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Zn(...s){let e=s.join(" ");e in bu||(bu[e]=!0,Ne(...s))}function Bd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var kd={[oo]:oo,[co]:fo,[ho]:ho,[Ns]:uo,[lo]:lo,[fo]:co,[po]:po,[uo]:Ns},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,xo=180/Math.PI;function os(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[s&255]+Jt[s>>8&255]+Jt[s>>16&255]+Jt[s>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function tt(s,e,t){return Math.max(e,Math.min(t,s))}function Pp(s,e){return(s%e+e)%e}function rc(s,e,t){return(1-t)*s+t*e}function Tl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Al(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Hd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ph=class ph{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ph.prototype.isVector2=!0;var Oe=ph,Kn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);g=Math.sin(g*M)/A,o=Math.sin(o*M)/A,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mh=class mh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ac.copy(this).projectOnVector(e),this.sub(ac)}reflect(e){return this.sub(ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mh.prototype.isVector3=!0;var O=mh,ac=new O,wu=new Kn,gh=class gh{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],M=i[1],A=i[4],w=i[7],R=i[2],S=i[5],_=i[8];return r[0]=a*x+o*M+l*R,r[3]=a*m+o*A+l*S,r[6]=a*g+o*w+l*_,r[1]=c*x+h*M+d*R,r[4]=c*m+h*A+d*S,r[7]=c*g+h*w+d*_,r[2]=u*x+f*M+p*R,r[5]=u*m+f*A+p*S,r[8]=u*g+f*w+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gh.prototype.isMatrix3=!0;var He=gh,oc=new He,Eu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let s={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?vr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yr]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),s}var et=Ip();function di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gs,yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=Mr("canvas")),gs.width=e.width,gs.height=e.height;let i=gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lp=0,Os=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(lc(i[a].image)):r.push(lc(i[a]))}else r=lc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function lc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Dp=0,cc=new O,ln=class s extends Jn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Yn,i=Yn,r=on,a=rs,o=Hn,l=pn,c=s.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=os(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mo:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mo:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Jc;ln.DEFAULT_ANISOTROPY=1;var _h=class _h{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,w=(f+1)/2,R=(g+1)/2,S=(h+u)/4,_=(d+x)/4,b=(p+m)/4;return A>w&&A>R?A<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(A),i=S/n,r=_/n):w>R?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=S/i,r=b/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=_/r,i=b/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_h.prototype.isVector4=!0;var xt=_h,vo=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Go=class Go{constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Go().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Np,e,Up)}lookAt(e,t,n){let i=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ei.crossVectors(n,yn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ei.crossVectors(n,yn)),Ei.normalize(),Aa.crossVectors(yn,Ei),i[0]=Ei.x,i[4]=Aa.x,i[8]=yn.x,i[1]=Ei.y,i[5]=Aa.y,i[9]=yn.y,i[2]=Ei.z,i[6]=Aa.z,i[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],A=n[7],w=n[11],R=n[15],S=i[0],_=i[4],b=i[8],P=i[12],E=i[1],F=i[5],k=i[9],I=i[13],H=i[2],D=i[6],B=i[10],L=i[14],Z=i[3],q=i[7],Q=i[11],ge=i[15];return r[0]=a*S+o*E+l*H+c*Z,r[4]=a*_+o*F+l*D+c*q,r[8]=a*b+o*k+l*B+c*Q,r[12]=a*P+o*I+l*L+c*ge,r[1]=h*S+d*E+u*H+f*Z,r[5]=h*_+d*F+u*D+f*q,r[9]=h*b+d*k+u*B+f*Q,r[13]=h*P+d*I+u*L+f*ge,r[2]=p*S+x*E+m*H+g*Z,r[6]=p*_+x*F+m*D+g*q,r[10]=p*b+x*k+m*B+g*Q,r[14]=p*P+x*I+m*L+g*ge,r[3]=M*S+A*E+w*H+R*Z,r[7]=M*_+A*F+w*D+R*q,r[11]=M*b+A*k+w*B+R*Q,r[15]=M*P+A*I+w*L+R*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],M=l*f-c*u,A=o*f-c*d,w=o*u-l*d,R=a*f-c*h,S=a*u-l*h,_=a*d-o*h;return t*(x*M-m*A+g*w)-n*(p*M-m*R+g*S)+i*(p*A-x*R+g*_)-r*(p*w-x*S+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],M=t*o-n*a,A=t*l-i*a,w=t*c-r*a,R=n*l-i*o,S=n*c-r*o,_=i*c-r*l,b=h*x-d*p,P=h*m-u*p,E=h*g-f*p,F=d*m-u*x,k=d*g-f*x,I=u*g-f*m,H=M*I-A*k+w*F+R*E-S*P+_*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/H;return e[0]=(o*I-l*k+c*F)*D,e[1]=(i*k-n*I-r*F)*D,e[2]=(x*_-m*S+g*R)*D,e[3]=(u*S-d*_-f*R)*D,e[4]=(l*E-a*I-c*P)*D,e[5]=(t*I-i*E+r*P)*D,e[6]=(m*w-p*_-g*A)*D,e[7]=(h*_-u*w+f*A)*D,e[8]=(a*k-o*E+c*b)*D,e[9]=(n*E-t*k-r*b)*D,e[10]=(p*S-x*w+g*M)*D,e[11]=(d*w-h*S-f*M)*D,e[12]=(o*P-a*F-l*b)*D,e[13]=(t*F-n*P+i*b)*D,e[14]=(x*A-p*R-m*M)*D,e[15]=(h*R-d*A+u*M)*D,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,g=o*d,M=l*c,A=l*h,w=l*d,R=n.x,S=n.y,_=n.z;return i[0]=(1-(x+g))*R,i[1]=(f+w)*R,i[2]=(p-A)*R,i[3]=0,i[4]=(f-w)*S,i[5]=(1-(u+g))*S,i[6]=(m+M)*S,i[7]=0,i[8]=(p+A)*_,i[9]=(m-M)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=_s.set(i[0],i[1],i[2]).length(),o=_s.set(i[4],i[5],i[6]).length(),l=_s.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Dn.copy(this);let c=1/a,h=1/o,d=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,t.setFromRotationMatrix(Dn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Tn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Tn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Us)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Tn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Tn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Us)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Go.prototype.isMatrix4=!0;var pt=Go,_s=new O,Dn=new pt,Np=new O(0,0,0),Up=new O(1,1,1),Ei=new O,Aa=new O,yn=new O,Au=new pt,Ru=new Kn,jn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fp=0,Cu=new O,xs=new Kn,oi=new pt,Ra=new O,hr=new O,Op=new O,Bp=new Kn,Pu=new O(1,0,0),Iu=new O(0,1,0),Lu=new O(0,0,1),Du={type:"added"},kp={type:"removed"},ys={type:"childadded",child:null},hc={type:"childremoved",child:null},uc=!0,dc=!0,Vt=class s extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new O,t=new jn,n=new Kn,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new He}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=uc,this.matrixWorldAutoUpdate=dc,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Cu.copy(e).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ra.copy(e):Ra.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(hr,Ra,this.up):oi.lookAt(Ra,hr,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(oi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),ys.child=e,this.dispatchEvent(ys),ys.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kp),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,Op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc=e}};Vt.DEFAULT_UP=new O(0,1,0);var Nt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zp={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function fc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=Pp(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fc(a,r,e+1/3),this.g=fc(a,r,e),this.b=fc(a,r,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=_t){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return et.workingToColorSpace(Kt.copy(this),e),Math.round(tt(Kt.r*255,0,255))*65536+Math.round(tt(Kt.g*255,0,255))*256+Math.round(tt(Kt.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,i=Kt.g,r=Kt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=_t){et.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,i=Kt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Xi),Nn.s===0&&(Nn.h=Xi.h),Xi.s===0&&(Xi.h=Nn.h);let n=rc(Nn.h,Xi.h,t),i=rc(Nn.s,Xi.s,t),r=rc(Nn.l,Xi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Re;Re.NAMES=Gd;var Er=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new O,li=new O,pc=new O,ci=new O,vs=new O,Ms=new O,Nu=new O,mc=new O,gc=new O,_c=new O,xc=new xt,yc=new xt,vc=new xt,ks=class s{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Un.subVectors(e,t),i.cross(Un);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Un.subVectors(i,t),li.subVectors(n,t),pc.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(li),l=Un.dot(pc),c=li.dot(li),h=li.dot(pc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return xc.setScalar(0),yc.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),vc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(e,t,n,i){return Un.subVectors(n,t),li.subVectors(e,t),Un.cross(li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Un.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;vs.subVectors(i,n),Ms.subVectors(r,n),mc.subVectors(e,n);let l=vs.dot(mc),c=Ms.dot(mc);if(l<=0&&c<=0)return t.copy(n);gc.subVectors(e,i);let h=vs.dot(gc),d=Ms.dot(gc);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(vs,a);_c.subVectors(e,r);let f=vs.dot(_c),p=Ms.dot(_c);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ms,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Nu.subVectors(r,i),o=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(Nu,o);let g=1/(m+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(vs,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ci=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ur),Pa.subVectors(this.max,ur),Ss.subVectors(e.a,ur),bs.subVectors(e.b,ur),ws.subVectors(e.c,ur),!Mc(Hp,Ss,bs,ws,Pa)))return!1;Ti.subVectors(bs,Ss),Ai.subVectors(ws,bs),qi.subVectors(Ss,ws);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-qi.z,qi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,qi.z,0,-qi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-qi.y,qi.x,0];return Mc(t,Ss,bs,ws,Pa)?(Ia.crossVectors(Ti,Ai),t=[Ia.x,Ia.y,Ia.z],Mc(t,Ss,bs,ws,Pa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new O,new O,new O,new O,new O,new O,new O,new O],Fn=new O,Ca=new Ci,Ss=new O,bs=new O,ws=new O,Ti=new O,Ai=new O,qi=new O,ur=new O,Pa=new O,Ia=new O,Yi=new O,Hp=[1,0,0,0,1,0,0,0,1];function Mc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Yi.fromArray(s,r);let o=i.x*Math.abs(Yi.x)+i.y*Math.abs(Yi.y)+i.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dt=new O,La=new Oe,Gp=0,Rt=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lh,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?Al(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.array)}};var Tr=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ar=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vp=new Ci,dr=new O,Sc=new O,Pi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(Sc)),this.expandByPoint(dr.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wp=0,En=new pt,bc=new Vt,Es=new O,vn=new Ci,fr=new Ci,Xn=new O,Da=new O,Na=new O,yt=class s extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ap(e)?Ar:Tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Da.addVectors(this.boundingBox.min,vn.min),Na.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Da),this.boundingBox.expandByPoint(Na)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Da.addVectors(vn.min,fr.min),Na.addVectors(vn.max,fr.max),vn.expandByPoint(Da),vn.expandByPoint(Na)):(vn.expandByPoint(fr.min),vn.expandByPoint(fr.max))}vn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Xn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Xn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xn.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(e,c),Xn.add(Es)),i=Math.max(i,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new O,l[P]=new O;let h=new O,d=new O,u=new O,f=new Oe,p=new Oe,x=new Oe,m=new O,g=new O;function M(P,E,F){c[P]=c[E]=c[F]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,F),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,F),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(k),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(k),o[P].add(m),o[E].add(m),o[F].add(m),l[P].add(g),l[E].add(g),l[F].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,E=A.length;P<E;++P){let F=A[P],k=F.start,I=F.count;for(let H=k,D=Math.min(e.count,k+I);H<D;H+=3)M(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new O,R=new O,S=new O,_=new O;function b(P){S.fromBufferAttribute(i,P),_.copy(S);let E=o[P];w.copy(E),w.sub(S.multiplyScalar(S.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),R.crossVectors(_,E);let k=R.dot(l[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,k)}for(let P=0,E=n.count;P<E;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Rt(u,h,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},So=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lh,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=os()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var rn=new O,Rr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Al(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Sr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Sr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.data.array)}},wc=new O,Xp=new O,qp=new He,On=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wc.subVectors(n,t).cross(Xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(wc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qp.getNormalMatrix(e),i=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yp=0,An=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Ws,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Gc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fi=class extends An{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts,pr=new O,As=new O,Rs=new O,Cs=new Oe,mr=new Oe,Vd=new pt,Ua=new O,gr=new O,Fa=new O,Fu=new Oe,Ec=new Oe,Ou=new Oe,Ii=class extends Vt{constructor(e=new fi){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new So(t,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Rr(n,3,0,!1)),Ts.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new Oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&De('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),Vd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Rs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Oa(Ua.set(-.5,-.5,0),Rs,a,As,i,r),Oa(gr.set(.5,-.5,0),Rs,a,As,i,r),Oa(Fa.set(.5,.5,0),Rs,a,As,i,r),Fu.set(0,0),Ec.set(1,0),Ou.set(1,1);let o=e.ray.intersectTriangle(Ua,gr,Fa,!1,pr);if(o===null&&(Oa(gr.set(-.5,.5,0),Rs,a,As,i,r),Ec.set(0,1),o=e.ray.intersectTriangle(Ua,Fa,gr,!1,pr),o===null))return;let l=e.ray.origin.distanceTo(pr);l<e.near||l>e.far||t.push({distance:l,point:pr.clone(),uv:ks.getInterpolation(pr,Ua,gr,Fa,Fu,Ec,Ou,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Oa(s,e,t,n,i,r){Cs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(mr.x=r*Cs.x-i*Cs.y,mr.y=i*Cs.x+r*Cs.y):mr.copy(Cs),s.copy(e),s.x+=mr.x,s.y+=mr.y,s.applyMatrix4(Vd)}var ui=new O,Tc=new O,Ba=new O,ka=new O,zs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Tc.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),ka.copy(this.origin).sub(Tc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ba),o=ka.dot(this.direction),l=-ka.dot(Ba),c=ka.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Tc).addScaledVector(Ba,u),f}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),i=ui.dot(ui)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,M=n.y-a.y,A=n.z-a.z,w=Math.abs(l),R=Math.abs(c),S=Math.abs(h),_,b,P,E,F,k,I,H,D,B,L,Z;if(w>=R&&w>=S?(P=l,k=d,D=p,Z=g,l>=0?(_=c,b=h,E=u,F=f,I=x,H=m,B=M,L=A):(_=h,b=c,E=f,F=u,I=m,H=x,B=A,L=M)):R>=S?(P=c,k=u,D=x,Z=M,c>=0?(_=h,b=l,E=f,F=d,I=m,H=p,B=A,L=g):(_=l,b=h,E=d,F=f,I=p,H=m,B=g,L=A)):(P=h,k=f,D=m,Z=A,h>=0?(_=l,b=c,E=d,F=u,I=p,H=x,B=g,L=M):(_=c,b=l,E=u,F=d,I=x,H=p,B=M,L=g)),P===0)return null;let q=_/P,Q=b/P,ge=1/P,ye=E-q*k,Ke=F-Q*k,K=I-q*D,fe=H-Q*D,Me=B-q*Z,Ce=L-Q*Z,de=Me*fe-Ce*K,ze=ye*Ce-Ke*Me,St=K*Ke-fe*ye;if(i){if(de<0||ze<0||St<0)return null}else if((de<0||ze<0||St<0)&&(de>0||ze>0||St>0))return null;let Ie=de+ze+St;if(Ie===0)return null;let it=ge*(de*k+ze*D+St*Z);return(Ie>0?it<0:it>0)?null:this.at(it/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Vr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bu=new pt,Zi=new zs,za=new Pi,ku=new O,Ha=new O,Ga=new O,Va=new O,zu=new O,Hu=new O,Gu=new O,Wa=new Oe,Xa=new Oe,qa=new Oe,Ac=new xt,Ya=new xt,Vu=new O,Za=new O,Le=class extends Vt{constructor(e=new yt,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ya.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Ac.fromBufferAttribute(a[c],t),o?Ya.addScaledVector(Ac,d):Ya.addScaledVector(Ac.sub(n),d))}n.add(Ya)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(za.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(za,ku)===null||Zi.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(Bu.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=M,R=A;w<R;w+=3){let S=o.getX(w),_=o.getX(w+1),b=o.getX(w+2);i=$a(this,g,e,n,c,h,d,S,_,b),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=o.getX(m),A=o.getX(m+1),w=o.getX(m+2);i=$a(this,a,e,n,c,h,d,M,A,w),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=M,R=A;w<R;w+=3){let S=w,_=w+1,b=w+2;i=$a(this,g,e,n,c,h,d,S,_,b),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=m,A=m+1,w=m+2;i=$a(this,a,e,n,c,h,d,M,A,w),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Zp(s,e,t,n,i,r,a,o){let l;if(e.side===Xt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Qn,o),l===null)return null;Za.copy(o),Za.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:s}}function $a(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Ha),s.getVertexAttribute("position",l,Ga),s.getVertexAttribute("position",c,Va);let h=Zp(s,e,t,n,Ha,Ga,Va,Vu);if(h){let d=new O;ks.getBarycoord(Vu,Ha,Ga,Va,d),i&&(s.getVertexAttribute("uv",o,Wa),s.getVertexAttribute("uv",l,Xa),s.getVertexAttribute("uv",c,qa),h.uv=new Oe().addScaledVector(Wa,d.x).addScaledVector(Xa,d.y).addScaledVector(qa,d.z)),r&&(s.getVertexAttribute("uv1",o,Wa),s.getVertexAttribute("uv1",l,Xa),s.getVertexAttribute("uv1",c,qa),h.uv1=new Oe().addScaledVector(Wa,d.x).addScaledVector(Xa,d.y).addScaledVector(qa,d.z)),a&&(s.getVertexAttribute("normal",o,zu),s.getVertexAttribute("normal",l,Hu),s.getVertexAttribute("normal",c,Gu),h.normal=new O().addScaledVector(zu,d.x).addScaledVector(Hu,d.y).addScaledVector(Gu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};ks.getNormal(Ha,Ga,Va,u.normal),h.face=u,h.barycoord=d}return h}var bo=class extends ln{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Ct,h=Ct,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=new Pi,$p=new Oe(.5,.5),Ja=new O,Li=class{constructor(e=new On,t=new On,n=new On,i=new On,r=new On,a=new On){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],A=r[13],w=r[14],R=r[15];if(i[0].setComponents(c-a,f-h,g-p,R-M).normalize(),i[1].setComponents(c+a,f+h,g+p,R+M).normalize(),i[2].setComponents(c+o,f+d,g+x,R+A).normalize(),i[3].setComponents(c-o,f-d,g-x,R-A).normalize(),n)i[4].setComponents(l,u,m,w).normalize(),i[5].setComponents(c-l,f-u,g-m,R-w).normalize();else if(i[4].setComponents(c-l,f-u,g-m,R-w).normalize(),t===Tn)i[5].setComponents(c+l,f+u,g+m,R+w).normalize();else if(t===Us)i[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=$p.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ja.x=i.normal.x>0?e.max.x:e.min.x,Ja.y=i.normal.y>0?e.max.y:e.min.y,Ja.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wu=new pt,wo=class s{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Li),n[i].setFromProjectionMatrix(Wu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Li),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var pi=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eo=new O,To=new O,Xu=new pt,_r=new zs,Ka=new Pi,Rc=new O,qu=new O,Ji=class extends Vt{constructor(e=new yt,t=new pi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Eo.fromBufferAttribute(t,i-1),To.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Eo.distanceTo(To);e.setAttribute("lineDistance",new at(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(i),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Xu.copy(i).invert(),_r.copy(e.ray).applyMatrix4(Xu);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),M=h.getX(x+1),A=ja(this,e,_r,l,g,M,x);A&&t.push(A)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=ja(this,e,_r,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=ja(this,e,_r,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=ja(this,e,_r,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ja(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Eo.fromBufferAttribute(o,i),To.fromBufferAttribute(o,r),t.distanceSqToSegment(Eo,To,Rc,qu)>n)return;Rc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Rc);if(!(c<e.near||c>e.far))return{distance:c,point:qu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Yu=new O,Zu=new O,Cr=class extends Ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Yu.fromBufferAttribute(t,i),Zu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yu.distanceTo(Zu);e.setAttribute("lineDistance",new at(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ki=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$u=new pt,Nc=new zs,Qa=new Pi,eo=new O,ji=class extends Vt{constructor(e=new yt,t=new Ki){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(i),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;$u.copy(i).invert(),Nc.copy(e.ray).applyMatrix4($u);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);eo.fromBufferAttribute(d,m),Ju(eo,m,l,i,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)eo.fromBufferAttribute(d,p),Ju(eo,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ju(s,e,t,n,i,r,a){let o=Nc.distanceSqToPoint(s);if(o<t){let l=new O;Nc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pr=class extends ln{constructor(e=[],t=_i,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qi=class extends ln{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends ln{constructor(e,t,n=kn,i,r,a,o=Ct,l=Ct,c,h=$n,d=1){if(h!==$n&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ir=class extends mi{constructor(e,t=kn,n=_i,i,r,a=Ct,o=Ct,l,c=$n){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jt=class s extends yt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function p(x,m,g,M,A,w,R,S,_,b,P){let E=w/_,F=R/b,k=w/2,I=R/2,H=S/2,D=_+1,B=b+1,L=0,Z=0,q=new O;for(let Q=0;Q<B;Q++){let ge=Q*F-I;for(let ye=0;ye<D;ye++){let Ke=ye*E-k;q[x]=Ke*M,q[m]=ge*A,q[g]=H,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=S>0?1:-1,h.push(q.x,q.y,q.z),d.push(ye/_),d.push(1-Q/b),L+=1}}for(let Q=0;Q<b;Q++)for(let ge=0;ge<_;ge++){let ye=u+ge+D*Q,Ke=u+ge+D*(Q+1),K=u+(ge+1)+D*(Q+1),fe=u+(ge+1)+D*Q;l.push(ye,Ke,fe),l.push(Ke,K,fe),Z+=6}o.addGroup(f,Z,P),f+=Z,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Dr=class s extends yt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,p=n*2+r,x=i+1,m=new O,g=new O;for(let M=0;M<=p;M++){let A=0,w=0,R=0,S=0;if(M<=n){let P=M/n,E=P*Math.PI/2;w=-h-e*Math.cos(E),R=e*Math.sin(E),S=-e*Math.cos(E),A=P*d}else if(M<=n+r){let P=(M-n)/r;w=-h+P*t,R=e,S=0,A=d+P*u}else{let P=(M-n-r)/n,E=P*Math.PI/2;w=h+e*Math.sin(E),R=e*Math.cos(E),S=e*Math.sin(E),A=d+u+P*d}let _=Math.max(0,Math.min(1,A/f)),b=0;M===0?b=-.5/i:M===p&&(b=.5/i);for(let P=0;P<=i;P++){let E=P/i,F=E*Math.PI*2,k=Math.sin(F),I=Math.cos(F);g.x=-R*I,g.y=w,g.z=R*k,o.push(g.x,g.y,g.z),m.set(-R*I,S,R*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+b,_)}if(M>0){let P=(M-1)*x;for(let E=0;E<i;E++){let F=P+E,k=P+E+1,I=M*x+E,H=M*x+E+1;a.push(F,k,I),a.push(k,H,I)}}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},es=class s extends yt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new O,h=new Oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sn=class s extends yt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;M(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function M(){let w=new O,R=new O,S=0,_=(t-e)/n;for(let b=0;b<=r;b++){let P=[],E=b/r,F=E*(t-e)+e;for(let k=0;k<=i;k++){let I=k/i,H=I*l+o,D=Math.sin(H),B=Math.cos(H);R.x=F*D,R.y=-E*n+m,R.z=F*B,d.push(R.x,R.y,R.z),w.set(D,_,B).normalize(),u.push(w.x,w.y,w.z),f.push(I,1-E),P.push(p++)}x.push(P)}for(let b=0;b<i;b++)for(let P=0;P<r;P++){let E=x[P][b],F=x[P+1][b],k=x[P+1][b+1],I=x[P][b+1];(e>0||P!==0)&&(h.push(E,F,I),S+=3),(t>0||P!==r-1)&&(h.push(F,k,I),S+=3)}c.addGroup(g,S,0),g+=S}function A(w){let R=p,S=new Oe,_=new O,b=0,P=w===!0?e:t,E=w===!0?1:-1;for(let k=1;k<=i;k++)d.push(0,m*E,0),u.push(0,E,0),f.push(.5,.5),p++;let F=p;for(let k=0;k<=i;k++){let H=k/i*l+o,D=Math.cos(H),B=Math.sin(H);_.x=P*B,_.y=m*E,_.z=P*D,d.push(_.x,_.y,_.z),u.push(0,E,0),S.x=D*.5+.5,S.y=B*.5*E+.5,f.push(S.x,S.y),p++}for(let k=0;k<i;k++){let I=R+k,H=F+k;w===!0?h.push(H,H+1,I):h.push(H+1,H,I),b+=3}c.addGroup(g,b,w===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hs=class s extends Sn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Nr=class s extends yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*u-a;for(let A=0;A<c;A++){let w=A*d-r;p.push(w,-M,0),x.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let A=M+c*g,w=M+c*(g+1),R=M+1+c*(g+1),S=M+1+c*g;f.push(A,w,S),f.push(w,R,S)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},ts=class s extends yt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/i,f=new O,p=new Oe;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let M=g+m,A=M,w=M+n+1,R=M+n+2,S=M+1;o.push(A,w,S),o.push(w,R,S)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wt=class s extends yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],A=g/n,w=a+A*o,R=e*Math.cos(w),S=Math.sqrt(e*e-R*R),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let P=b/t,E=i+P*r;d.x=-S*Math.cos(E),d.y=R,d.z=S*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(P+_,1-A),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let A=h[g][M+1],w=h[g][M],R=h[g+1][M],S=h[g+1][M+1];(g!==0||a>0)&&f.push(A,w,S),(g!==n-1||l<Math.PI)&&f.push(w,R,S)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ns=class s extends yt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new O,f=new O,p=new O;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let M=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,M=(i+1)*(x-1)+m-1,A=(i+1)*(x-1)+m,w=(i+1)*x+m;l.push(g,M,w),l.push(M,A,w)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ls(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Ku(i))i.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ku(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Qt(s){let e={};for(let t=0;t<s.length;t++){let n=ls(s[t]);for(let i in n)e[i]=n[i]}return e}function Ku(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Jp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function hh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Wd={clone:ls,merge:Qt},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(i.value);break;case"v2":this.uniforms[n].value=new Oe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new He().fromArray(i.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ao=class extends bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ur=class extends An{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Vr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var gi=class extends An{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Vr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ro=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Co=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ps(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function to(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Di=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Po=class extends Di{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=e,o=2*t-n;break;case Dc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:a=e,l=2*n-t;break;case Dc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,A=(-1-f)*m+(1.5+f)*x+.5*p,w=f*m-f*x;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+M*a[c+R]+A*a[l+R]+w*a[d+R];return r}},Io=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Lo=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Do=class extends Di{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*u+p*2,M=d[g],A=d[g+1],w=e*u+p*2,R=h[w],S=h[w+1],_=em(n,t,M,R,i);r[p]=Xd(_,x,A,S,m)}return r}};function Xd(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Qp(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function em(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Xd(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Qp(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),to(e.settings)&&(n.settings={inTangents:Ps(e.settings.inTangents,Array),outTangents:Ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Do(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break;case Pc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;to(this.settings)&&(ju(this.settings.inTangents,e),ju(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;to(this.settings)&&(Qu(this.settings.inTangents,e),Qu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){De("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Cp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ro,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,to(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ju(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Qu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=_o;var Ni=class extends wn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=xr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};No.prototype.ValueTypeName="color";var Uo=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};Uo.prototype.ValueTypeName="number";var Fo=class extends Di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fr=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends wn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=xr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};Oo.prototype.ValueTypeName="vector";var Bo=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qd=new Bo,ko=class{constructor(e){this.manager=e!==void 0?e:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Br=class extends Or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cc=new pt,ed=new O,td=new O,zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(ed),td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(td),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Us||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},no=new O,io=new Kn,qn=new O,kr=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,io,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(no,io,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,qn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ri=new O,nd=new Oe,id=new Oe,an=class extends kr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,nd,id),t.subVectors(id,nd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zr=class extends kr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uc=class extends zo{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Is=-90,Ls=1,Gs=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(Is,Ls,e,t);i.layers=this.layers,this.add(i);let r=new an(Is,Ls,e,t);r.layers=this.layers,this.add(r);let a=new an(Is,Ls,e,t);a.layers=this.layers,this.add(a);let o=new an(Is,Ls,e,t);o.layers=this.layers,this.add(o);let l=new an(Is,Ls,e,t);l.layers=this.layers,this.add(l);let c=new an(Is,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ho=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",tm=new RegExp("["+uh+"]","g"),dh="[^"+uh+"]",nm="[^"+uh.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",dh),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),om=new RegExp("^"+im+sm+rm+am+"$"),lm=["material","materials","bones","map"],so=["__proto__","constructor","prototype"],Fc=class{constructor(e,t,n){let i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(e){let t=om.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(so.includes(n)||so.includes(t.objectIndex)||so.includes(i)||so.includes(r)){De("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;De("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){De("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Fc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lv=new Float32Array(1);var xh=class xh{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};xh.prototype.isMatrix2=!0;var Oc=xh;function fh(s,e,t,n){let i=cm(n);switch(t){case nh:return s*e;case sh:return s*e/i.components*i.byteLength;case Yo:return s*e/i.components*i.byteLength;case Oi:return s*e*2/i.components*i.byteLength;case Zo:return s*e*2/i.components*i.byteLength;case ih:return s*e*3/i.components*i.byteLength;case Hn:return s*e*4/i.components*i.byteLength;case $o:return s*e*4/i.components*i.byteLength;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Zr:case $r:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ko:case Qo:return Math.max(s,16)*Math.max(e,8)/4;case Jo:case jo:return Math.max(s,8)*Math.max(e,8)/2;case el:case tl:case il:case sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nl:case Jr:case rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case _l:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case vl:case Ml:case Sl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case bl:case wl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Kr:case El:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cm(s){switch(s){case pn:case jc:return{byteLength:1,components:1};case Xs:case Qc:case zn:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case kn:case Wo:case Rn:return{byteLength:4,components:1};case eh:case th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function um(s){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ig=`#ifdef USE_ANISOTROPY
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
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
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
#endif`,cg=`uniform sampler2D dfgLUT;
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
}`,hg=`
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,t0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform float backgroundBlurriness;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
}`,y0=`#define DISTANCE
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
}`,v0=`#define DISTANCE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`uniform float scale;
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
}`,w0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#define LAMBERT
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,L0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,N0=`#define PHONG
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
}`,U0=`#define STANDARD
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
}`,F0=`#define STANDARD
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
}`,O0=`#define TOON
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
}`,B0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,z0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,V0=`uniform float rotation;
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
}`,W0=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:_m,aomap_fragment:xm,aomap_pars_fragment:ym,batching_pars_vertex:vm,batching_vertex:Mm,begin_vertex:Sm,beginnormal_vertex:bm,bsdfs:wm,iridescence_fragment:Em,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Pm,color_fragment:Im,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Nm,common:Um,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Om,displacementmap_vertex:Bm,emissivemap_fragment:km,emissivemap_pars_fragment:zm,colorspace_fragment:Hm,colorspace_pars_fragment:Gm,envmap_fragment:Vm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:ig,envmap_vertex:Ym,fog_vertex:Zm,fog_pars_vertex:$m,fog_fragment:Jm,fog_pars_fragment:Km,gradientmap_pars_fragment:jm,lightmap_pars_fragment:Qm,lights_lambert_fragment:eg,lights_lambert_pars_fragment:tg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:ag,lights_phong_pars_fragment:og,lights_physical_fragment:lg,lights_physical_pars_fragment:cg,lights_fragment_begin:hg,lights_fragment_maps:ug,lights_fragment_end:dg,lightprobes_pars_fragment:fg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:_g,map_fragment:xg,map_pars_fragment:yg,map_particle_fragment:vg,map_particle_pars_fragment:Mg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:bg,morphinstance_vertex:wg,morphcolor_vertex:Eg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Rg,normal_fragment_begin:Cg,normal_fragment_maps:Pg,normal_pars_fragment:Ig,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:Og,iridescence_pars_fragment:Bg,opaque_fragment:kg,packing:zg,premultiplied_alpha_fragment:Hg,project_vertex:Gg,dithering_fragment:Vg,dithering_pars_fragment:Wg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:qg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:Zg,shadowmap_vertex:$g,shadowmask_pars_fragment:Jg,skinbase_vertex:Kg,skinning_pars_vertex:jg,skinning_vertex:Qg,skinnormal_vertex:e0,specularmap_fragment:t0,specularmap_pars_fragment:n0,tonemapping_fragment:i0,tonemapping_pars_fragment:s0,transmission_fragment:r0,transmission_pars_fragment:a0,uv_pars_fragment:o0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:h0,background_vert:u0,background_frag:d0,backgroundCube_vert:f0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:_0,depth_frag:x0,distance_vert:y0,distance_frag:v0,equirect_vert:M0,equirect_frag:S0,linedashed_vert:b0,linedashed_frag:w0,meshbasic_vert:E0,meshbasic_frag:T0,meshlambert_vert:A0,meshlambert_frag:R0,meshmatcap_vert:C0,meshmatcap_frag:P0,meshnormal_vert:I0,meshnormal_frag:L0,meshphong_vert:D0,meshphong_frag:N0,meshphysical_vert:U0,meshphysical_frag:F0,meshtoon_vert:O0,meshtoon_frag:B0,points_vert:k0,points_frag:z0,shadow_vert:H0,shadow_frag:G0,sprite_vert:V0,sprite_frag:W0},ta=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Pr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jt(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:is});r.uniforms.tEquirect.value=t;let a=new Le(i,r),o=t.minFilter;return t.minFilter===rs&&(t.minFilter=on),new Gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Pl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Le(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_i||e.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Il(s,e,t){return new ta(s,{minFilter:rs,generateMipmaps:e,type:zn,colorSpace:yr,depthBuffer:t})}function Ys(s,e,t){return new bn({name:s,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Xt,blending:is,depthTest:!1,depthWrite:!1})}function Yd(s){return Ys(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zd(s){return Ys(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var X0=256,$d=256,q0=512,Mh=class{constructor(e){this._cubeMapGenerator=new Pl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Tl(6/r),16),X0),o=Math.min(2*a,$d),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Il(a,!1,!1),n.texture.minFilter=on);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Y0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===_i||e.mapping===Fi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tl(i),$d),q0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Il(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Y0(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},ii={basic:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Qt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Qt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Re(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Qt([_e.points,_e.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Qt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Qt([_e.common,_e.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Qt([_e.sprite,_e.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Qt([_e.common,_e.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Qt([_e.lights,_e.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ii.physical={uniforms:Qt([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Rl={r:0,b:0,g:0},Z0=new pt,gf=new He;gf.set(-1,0,0,0,1,0,0,0,1);function $0(s,e,t,n,i,r){let a=new Re(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let _=S.mapping;(_===_i||_===Fi||_===Wr||_===Xr)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(R):S=e.get(S)}return S}function m(R){let S=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let b=R.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Mh(s)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(R){let S=!1,_=x(R);_===null?A(a,o):_&&_.isColor&&(A(_,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(R,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new Le(new jt(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:ls(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gf),c.material.toneMapped=et.getTransfer(_.colorSpace)!==ht,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Le(new Nr(2,2),new bn({name:"BackgroundMaterial",uniforms:ls(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=et.getTransfer(_.colorSpace)!==ht,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,S){R.getRGB(Rl,hh(s)),t.buffers.color.setClear(Rl.r,Rl.g,Rl.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:g,addToRenderList:M,dispose:w}}function J0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(F,k,I,H,D){let B=!1,L=d(F,H,I,k);r!==L&&(r=L,c(r.object)),B=f(F,H,I,D),B&&p(F,H,I,D),D!==null&&e.update(D,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,w(F,k,I,H),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function h(F){return s.deleteVertexArray(F)}function d(F,k,I,H){let D=H.wireframe===!0,B=n[k.id];B===void 0&&(B={},n[k.id]=B);let L=F.isInstancedMesh===!0?F.id:0,Z=B[L];Z===void 0&&(Z={},B[L]=Z);let q=Z[I.id];q===void 0&&(q={},Z[I.id]=q);let Q=q[D];return Q===void 0&&(Q=u(l()),q[D]=Q),Q}function u(F){let k=[],I=[],H=[];for(let D=0;D<t;D++)k[D]=0,I[D]=0,H[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:I,attributeDivisors:H,object:F,attributes:{},index:null}}function f(F,k,I,H){let D=r.attributes,B=k.attributes,L=0,Z=I.getAttributes();for(let q in Z)if(Z[q].location>=0){let ge=D[q],ye=B[q];if(ye===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ye=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ye=F.instanceColor)),ge===void 0||ge.attribute!==ye||ye&&ge.data!==ye.data)return!0;L++}return r.attributesNum!==L||r.index!==H}function p(F,k,I,H){let D={},B=k.attributes,L=0,Z=I.getAttributes();for(let q in Z)if(Z[q].location>=0){let ge=B[q];ge===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ge=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ge=F.instanceColor));let ye={};ye.attribute=ge,ge&&ge.data&&(ye.data=ge.data),D[q]=ye,L++}r.attributes=D,r.attributesNum=L,r.index=H}function x(){let F=r.newAttributes;for(let k=0,I=F.length;k<I;k++)F[k]=0}function m(F){g(F,0)}function g(F,k){let I=r.newAttributes,H=r.enabledAttributes,D=r.attributeDivisors;I[F]=1,H[F]===0&&(s.enableVertexAttribArray(F),H[F]=1),D[F]!==k&&(s.vertexAttribDivisor(F,k),D[F]=k)}function M(){let F=r.newAttributes,k=r.enabledAttributes;for(let I=0,H=k.length;I<H;I++)k[I]!==F[I]&&(s.disableVertexAttribArray(I),k[I]=0)}function A(F,k,I,H,D,B,L){L===!0?s.vertexAttribIPointer(F,k,I,D,B):s.vertexAttribPointer(F,k,I,H,D,B)}function w(F,k,I,H){x();let D=H.attributes,B=I.getAttributes(),L=k.defaultAttributeValues;for(let Z in B){let q=B[Z];if(q.location>=0){let Q=D[Z];if(Q===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){let ge=Q.normalized,ye=Q.itemSize,Ke=e.get(Q);if(Ke===void 0)continue;let K=Ke.buffer,fe=Ke.type,Me=Ke.bytesPerElement,Ce=fe===s.INT||fe===s.UNSIGNED_INT||Q.gpuType===Wo;if(Q.isInterleavedBufferAttribute){let de=Q.data,ze=de.isInterleavedBuffer===!0?de.stride:de.itemSize,St=Q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ie=0;Ie<q.locationSize;Ie++)g(q.location+Ie,de.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ie=0;Ie<q.locationSize;Ie++)m(q.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Ie=0;Ie<q.locationSize;Ie++)A(q.location+Ie,ye/q.locationSize,fe,ge,ze*Me,(St+ye/q.locationSize*Ie)*Me,Ce)}else{if(Q.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)g(q.location+de,Q.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let de=0;de<q.locationSize;de++)m(q.location+de);s.bindBuffer(s.ARRAY_BUFFER,K);for(let de=0;de<q.locationSize;de++)A(q.location+de,ye/q.locationSize,fe,ge,ye*Me,ye/q.locationSize*de*Me,Ce)}}else if(L!==void 0){let ge=L[Z];if(ge!==void 0)switch(ge.length){case 2:s.vertexAttrib2fv(q.location,ge);break;case 3:s.vertexAttrib3fv(q.location,ge);break;case 4:s.vertexAttrib4fv(q.location,ge);break;default:s.vertexAttrib1fv(q.location,ge)}}}}M()}function R(){P();for(let F in n){let k=n[F];for(let I in k){let H=k[I];for(let D in H){let B=H[D];for(let L in B)h(B[L].object),delete B[L];delete H[D]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let k=n[F.id];for(let I in k){let H=k[I];for(let D in H){let B=H[D];for(let L in B)h(B[L].object),delete B[L];delete H[D]}}delete n[F.id]}function _(F){for(let k in n){let I=n[k];for(let H in I){let D=I[H];if(D[F.id]===void 0)continue;let B=D[F.id];for(let L in B)h(B[L].object),delete B[L];delete D[F.id]}}}function b(F){for(let k in n){let I=n[k],H=F.isInstancedMesh===!0?F.id:0,D=I[H];if(D!==void 0){for(let B in D){let L=D[B];for(let Z in L)h(L[Z].object),delete L[Z];delete D[B]}delete I[H],Object.keys(I).length===0&&delete n[k]}}}function P(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function K0(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function j0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Hn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==pn&&_!==Rn&&!b&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:w,maxSamples:R,samples:S}}function Q0(s){let e=this,t=null,n=0,i=!1,r=!1,a=new On,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,A=M*4,w=g.clippingState||null;l.value=w,w=h(p,u,A,f);for(let R=0;R!==A;++R)w[R]=t[R];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,w=f;A!==x;++A,w+=4)a.copy(d[A]).applyMatrix4(M,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Jd=256,e_=3,t_=20,_f=256,xf=16,n_=3,i_=new O,s_=new Re,Ll=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=i_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(s_));let m=new Gs(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jd,Tl(e))}_fromTexture(e,t){e.mapping===_i||e.mapping===Fi?this._setSize(e.image.length===0?Jd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Il(e,!1,!1),n=Math.log2(e)-e_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Il(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=r_(),this._integrationMaterial=a_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-n_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_f*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=o_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function r_(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_f}u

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
	`)}function a_(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xf}},`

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
	`)}function o_(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t_}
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
	`)}function l_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Wr||f===Xr)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ta(p.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Wr||f===Xr,x=f===_i||f===Fi;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ll(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Ll(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Wr?u.mapping=_i:f===Xr&&(u.mapping=Fi),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function c_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Zn("WebGLRenderer: "+n+" extension not supported."),i}}}function h_(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,A=m.count>=65535?Ar:Tr,w=new A(Math.ceil(M/3)*6,1),R=w.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,P=0;b<M;b+=3){let E=_[b+0],F=_[b+1],k=_[b+2];R[P++]=E,R[P++]=F,R[P++]=F,R[P++]=k,R[P++]=k,R[P++]=E}}else{g=m.version;for(let _=0,b=0;_<M;_+=3){let P=_+0,E=_+1,F=_+2;R[b++]=P,R[b++]=E,R[b++]=E,R[b++]=F,R[b++]=F,R[b++]=P}}w.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,w)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function u_(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function d_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:De("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function f_(s,e,t){let n=new WeakMap,i=new xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let w=o.attributes.position.count*A,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*R*4*d),_=new br(S,w,R,d);_.type=Rn,_.needsUpdate=!0;let b=A*4;for(let E=0;E<d;E++){let F=m[E],k=g[E],I=M[E],H=w*R*4*E;for(let D=0;D<F.count;D++){let B=D*b;f===!0&&(i.fromBufferAttribute(F,D),S[H+B+0]=i.x,S[H+B+1]=i.y,S[H+B+2]=i.z,S[H+B+3]=0),p===!0&&(i.fromBufferAttribute(k,D),S[H+B+4]=i.x,S[H+B+5]=i.y,S[H+B+6]=i.z,S[H+B+7]=0),x===!0&&(i.fromBufferAttribute(I,D),S[H+B+8]=i.x,S[H+B+9]=i.y,S[H+B+10]=i.z,S[H+B+11]=I.itemSize===4?i.w:1)}}u={count:d,texture:_,size:new Oe(w,R)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function p_(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var m_={[Vc]:"LINEAR_TONE_MAPPING",[Wc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[qc]:"ACES_FILMIC_TONE_MAPPING",[Zc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function g_(s,e,t,n,i,r){let a=new Mn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new yt;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let d=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Le(h,d),f=new zr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,A=[],w=!1,R=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<A.length;b++){let P=A[b];P.setSize&&P.setSize(S,_)}},this.setEffects=function(S){A=S,w=A.length>0&&A[0].isRenderPass===!0;let _=a.width,b=a.height;A.length>0&&o===null&&(o=new Mn(_,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(_,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&A.some(E=>E.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new mi(_,b),r===!0&&(c.format=ti,c.type=as)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let E=0;E<A.length;E++){let F=A[E];F.setSize&&F.setSize(_,b),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===ei&&A.length===0)return!1;if(M=_,_!==null){let b=_.width,P=_.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return w===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=ei,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=g,m=!0;let _=performance.now(),b=(_-R)/1e3;R=_;let P=a,E=o;for(let F=0;F<A.length;F++){let k=A[F];k.enabled!==!1&&(k.render(S,E,P,b),k.needsSwap!==!1&&(P=E,E=E===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,d.defines={},et.getTransfer(p)===ht&&(d.defines.SRGB_TRANSFER="");let F=m_[x];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(M),S.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var yf=new ln,vf=new mi(1,1),Mf=new Ir(1),Sf=new br,bf=new Mo,wf=new Pr,Kd=[],jd=[],Qd=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function Zs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Kd[i];if(r===void 0&&(r=new Float32Array(i),Kd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Nl(s,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function __(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function x_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2fv(this.addr,e),kt(t,e)}}function y_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;s.uniform3fv(this.addr,e),kt(t,e)}}function v_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4fv(this.addr,e),kt(t,e)}}function M_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;tf.set(n),s.uniformMatrix2fv(this.addr,!1,tf),kt(t,n)}}function S_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;ef.set(n),s.uniformMatrix3fv(this.addr,!1,ef),kt(t,n)}}function b_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Qd.set(n),s.uniformMatrix4fv(this.addr,!1,Qd),kt(t,n)}}function w_(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function E_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2iv(this.addr,e),kt(t,e)}}function T_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3iv(this.addr,e),kt(t,e)}}function A_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4iv(this.addr,e),kt(t,e)}}function R_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function C_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2uiv(this.addr,e),kt(t,e)}}function P_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3uiv(this.addr,e),kt(t,e)}}function I_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4uiv(this.addr,e),kt(t,e)}}function Ul(s){return s.version===0&&(s.compareFunction=oh,s.needsUpdate=!0),s}function L_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ul(vf):r=yf,t.setTexture2D(e||r,i)}function D_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||bf,i)}function N_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ul(Mf):r=wf,t.setTextureCube(e||r,i)}function U_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Sf,i)}function F_(s){switch(s){case 5126:return __;case 35664:return x_;case 35665:return y_;case 35666:return v_;case 35674:return M_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return w_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}function O_(s,e){s.uniform1fv(this.addr,e)}function B_(s,e){let t=Zs(e,this.size,2);s.uniform2fv(this.addr,t)}function k_(s,e){let t=Zs(e,this.size,3);s.uniform3fv(this.addr,t)}function z_(s,e){let t=Zs(e,this.size,4);s.uniform4fv(this.addr,t)}function H_(s,e){let t=Zs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function G_(s,e){let t=Zs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function V_(s,e){let t=Zs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function W_(s,e){s.uniform1iv(this.addr,e)}function X_(s,e){s.uniform2iv(this.addr,e)}function q_(s,e){s.uniform3iv(this.addr,e)}function Y_(s,e){s.uniform4iv(this.addr,e)}function Z_(s,e){s.uniform1uiv(this.addr,e)}function $_(s,e){s.uniform2uiv(this.addr,e)}function J_(s,e){s.uniform3uiv(this.addr,e)}function K_(s,e){s.uniform4uiv(this.addr,e)}function j_(s,e,t){let n=this.cache,i=e.length,r=Nl(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ul(vf):a=yf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Q_(s,e,t){let n=this.cache,i=e.length,r=Nl(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||bf,r[a])}function ex(s,e,t){let n=this.cache,i=e.length,r=Nl(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ul(Mf):a=wf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function tx(s,e,t){let n=this.cache,i=e.length,r=Nl(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Sf,r[a])}function nx(s){switch(s){case 5126:return O_;case 35664:return B_;case 35665:return k_;case 35666:return z_;case 35674:return H_;case 35675:return G_;case 35676:return V_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return $_;case 36295:return J_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}var Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F_(t.type)}},bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nx(t.type)}},wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function nf(s,e){s.seq.push(e),s.map[e.id]=e}function ix(s,e,t){let n=s.name,i=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),a=yh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){nf(t,c===void 0?new Sh(o,s,e):new bh(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new wh(o),nf(t,d)),t=d}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ix(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function sf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var sx=37297,rx=0;function ax(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var rf=new He;function ox(s){et._getMatrix(rf,et.workingColorSpace,s);let e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case vr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function af(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ax(s.getShaderSource(e),o)}else return r}function lx(s,e){let t=ox(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cx={[Vc]:"Linear",[Wc]:"Reinhard",[Xc]:"Cineon",[qc]:"ACESFilmic",[Zc]:"AgX",[$c]:"Neutral",[Yc]:"Custom"};function hx(s,e){let t=cx[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cl=new O;function ux(){et.getLuminanceCoefficients(Cl);let s=Cl.x.toFixed(4),e=Cl.y.toFixed(4),t=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function fx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function px(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ea(s){return s!==""}function of(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(s){return s.replace(mx,gx)}function gx(s,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eh(t)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(s){return s.replace(_x,xx)}function xx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function hf(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var yx={[Gr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function vx(s){return yx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mx={[Fi]:"ENVMAP_MODE_REFRACTION"};function Sx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Mx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bx={[Vr]:"ENVMAP_BLENDING_MULTIPLY",[Ed]:"ENVMAP_BLENDING_MIX",[Td]:"ENVMAP_BLENDING_ADD"};function wx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":bx[s.combine]||"ENVMAP_BLENDING_NONE"}function Ex(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=vx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sx(t),d=wx(t),u=dx(t),f=fx(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ea).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ea).join(`
`),m.length>0&&(m+=`
`)):(x=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),m=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Je.tonemapping_pars_fragment:"",t.toneMapping!==ei?hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,lx("linearToOutputTexel",t.outputColorSpace),ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),a=Eh(a),a=of(a,t),a=lf(a,t),o=Eh(o),o=of(o,t),o=lf(o,t),a=cf(a),o=cf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+a,A=g+m+o,w=sf(i,i.VERTEX_SHADER,M),R=sf(i,i.FRAGMENT_SHADER,A);i.attachShader(p,w),i.attachShader(p,R),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(E){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(p)||"",k=i.getShaderInfoLog(w)||"",I=i.getShaderInfoLog(R)||"",H=F.trim(),D=k.trim(),B=I.trim(),L=!0,Z=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,w,R);else{let q=af(i,w,"vertex"),Q=af(i,R,"fragment");De("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+q+`
`+Q)}else H!==""?Ne("WebGLProgram: Program Info Log:",H):(D===""||B==="")&&(Z=!1);Z&&(E.diagnostics={runnable:L,programLog:H,vertexShader:{log:D,prefix:x},fragmentShader:{log:B,prefix:m}})}i.deleteShader(w),i.deleteShader(R),_=new qs(i,p),b=px(i,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,sx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}var Tx=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ah(e),t.set(e,n)),n}},Ah=class{constructor(e){this.id=Tx++,this.code=e,this.usedTimes=0}};function Ax(s){return s===Oi||s===Jr||s===Kr}function Rx(s,e,t,n,i,r){let a=new wr,o=new Th,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,P,E,F,k){let I=E.fog,H=F.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,L=e.get(_.envMap||D,B),Z=u[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&Ne("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ge=Q!==void 0?Q.length:0,ye=0;H.morphAttributes.position!==void 0&&(ye=1),H.morphAttributes.normal!==void 0&&(ye=2),H.morphAttributes.color!==void 0&&(ye=3);let Ke,K,fe,Me;if(Z){let me=ii[Z];Ke=me.vertexShader,K=me.fragmentShader}else{Ke=_.vertexShader,K=_.fragmentShader;let me=o.getVertexShaderStage(_),$e=o.getFragmentShaderStage(_);o.update(_,me,$e),fe=me.id,Me=$e.id}let Ce=s.getRenderTarget(),de=s.state.buffers.depth.getReversed(),ze=F.isInstancedMesh===!0,St=F.isBatchedMesh===!0,Ie=!!_.map,it=!!_.matcap,ut=!!L,Ze=ut&&L.isPMREMTexture===!0,Be=!!_.aoMap,rt=!!_.lightMap,cn=!!_.bumpMap&&_.wireframe===!1,mt=!!_.normalMap,en=!!_.displacementMap,It=!!_.emissiveMap,qt=!!_.metalnessMap,tn=!!_.roughnessMap,hn=_.anisotropy>0,U=_.clearcoat>0,un=_.diffuseRoughness>0,Tt=_.dispersion>0,At=_.retroreflectivity>0,oe=_.iridescence>0,Ut=_.sheen>0,Ue=_.transmission>0,Ve=hn&&!!_.anisotropyMap,T=U&&!!_.clearcoatMap,y=U&&!!_.clearcoatNormalMap,G=U&&!!_.clearcoatRoughnessMap,ee=un&&!!_.diffuseRoughnessMap,j=oe&&!!_.iridescenceMap,re=oe&&!!_.iridescenceThicknessMap,le=Ut&&!!_.sheenColorMap,$=Ut&&!!_.sheenRoughnessMap,J=!!_.specularMap,ae=!!_.specularColorMap,Se=!!_.specularIntensityMap,C=Ue&&!!_.transmissionMap,Y=Ue&&!!_.thicknessMap,te=!!_.gradientMap,ie=!!_.alphaMap,ue=_.alphaTest>0,pe=!!_.alphaHash,Fe=!!_.extensions,ne=ei;_.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ne=s.toneMapping);let Ye=Ze?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Te={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:Ke,fragmentShader:K,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:Me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:St,batchingColor:St&&F._colorsTexture!==null,instancing:ze,instancingColor:ze&&F.instanceColor!==null,instancingMorph:ze&&F.morphTexture!==null,outputColorSpace:Ce===null?s.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:it,envMap:ut,envMapMode:ut&&L.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ye.length-1:null,envMapSize:Ze?Ye[0].width:null,aoMap:Be,lightMap:rt,bumpMap:cn,normalMap:mt,displacementMap:en,emissiveMap:It,normalMapObjectSpace:mt&&_.normalMapType===Cd,normalMapTangentSpace:mt&&_.normalMapType===jr,packedNormalMap:mt&&_.normalMapType===jr&&Ax(_.normalMap.format),metalnessMap:qt,roughnessMap:tn,anisotropy:hn,anisotropyMap:Ve,clearcoat:U,clearcoatMap:T,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:un,diffuseRoughnessMap:ee,dispersion:Tt,retroreflection:At,iridescence:oe,iridescenceMap:j,iridescenceThicknessMap:re,sheen:Ut,sheenColorMap:le,sheenRoughnessMap:$,specularMap:J,specularColorMap:ae,specularIntensityMap:Se,transmission:Ue,transmissionMap:C,thicknessMap:Y,gradientMap:te,opaque:_.transparent===!1&&_.blending===Ws&&_.alphaToCoverage===!1,alphaMap:ie,alphaTest:ue,alphaHash:pe,combine:_.combine,mapUv:Ie&&f(_.map.channel),aoMapUv:Be&&f(_.aoMap.channel),lightMapUv:rt&&f(_.lightMap.channel),bumpMapUv:cn&&f(_.bumpMap.channel),normalMapUv:mt&&f(_.normalMap.channel),displacementMapUv:en&&f(_.displacementMap.channel),emissiveMapUv:It&&f(_.emissiveMap.channel),metalnessMapUv:qt&&f(_.metalnessMap.channel),roughnessMapUv:tn&&f(_.roughnessMap.channel),anisotropyMapUv:Ve&&f(_.anisotropyMap.channel),clearcoatMapUv:T&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:ae&&f(_.specularColorMap.channel),specularIntensityMapUv:Se&&f(_.specularIntensityMap.channel),transmissionMapUv:C&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:ie&&f(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(mt||hn),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(Ie||ie),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:ye,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&et.getTransfer(_.map.colorSpace)===ht,decodeVideoTextureEmissive:It&&_.emissiveMap.isVideoTexture===!0&&et.getTransfer(_.emissiveMap.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ot,flipSided:_.side===Xt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Fe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&_.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let b=u[_.type],P;if(b){let E=ii[b];P=Wd.clone(E.uniforms)}else P=_.uniforms;return P}function A(_,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new Ex(s,b,_,i),c.push(P),h.set(b,P)),P}function w(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:S}}function Cx(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Px(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function uf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function df(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,g){let M=s[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=p,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=g),e++,M}function l(u,f,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let A=o(u,f,p,x,m,g);p.transmission>0?n.push(A):p.transparent===!0?i.push(A):t.push(A)}function c(u,f,p,x,m,g){let M=o(u,f,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||Px),n.length>1&&n.sort(f||uf),i.length>1&&i.sort(f||uf)}function d(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function Ix(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new df,s.set(n,[a])):i>=r.length?(a=new df,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Lx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Re};break;case"SpotLight":t={position:new O,direction:new O,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function Dx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Nx=0;function Ux(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Fx(s){let e=new Lx,t=Dx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new O,r=new pt,a=new pt;function o(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,M=0,A=0,w=0,R=0,S=0,_=0,b=0,P=0;c.sort(Ux);for(let F=0,k=c.length;F<k;F++){let I=c[F],H=I.color,D=I.intensity,B=I.distance,L=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Oi?L=I.shadow.map.texture:L=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=H.r*D,d+=H.g*D,u+=H.b*D;else if(I.isSunLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=L;let ge=q.getViewportCount();for(let ye=0;ye<ge;ye++)n.sunShadowMatrix[x+ye]=q.getMatrix(ye),n.sunShadowCascade[x+ye]=q._cascadeData[ye];x+=ge,p++}n.sun[f]=Z,f++}else if(I.isDirectionalLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=I.shadow.matrix,R++}n.directional[m]=Z,m++}else if(I.isSpotLight){let Z=e.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(H).multiplyScalar(D),Z.distance=B,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[M]=Z;let q=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,q.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[M]=q.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=L,_++}M++}else if(I.isRectAreaLight){let Z=e.get(I);Z.color.copy(H).multiplyScalar(D),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=Z,A++}else if(I.isPointLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=Z,g++}else if(I.isHemisphereLight){let Z=e.get(I);Z.skyColor.copy(I.color).multiplyScalar(D),Z.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[w]=Z,w++}}A>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==M||E.rectAreaLength!==A||E.hemiLength!==w||E.numSunShadows!==p||E.numDirectionalShadows!==R||E.numPointShadows!==S||E.numSpotShadows!==_||E.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=g,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=M,E.rectAreaLength=A,E.hemiLength=w,E.numSunShadows=p,E.numDirectionalShadows=R,E.numPointShadows=S,E.numSpotShadows=_,E.numSpotMaps=b,n.version=Nx++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let w=c[M];if(w.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),u++}else if(w.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function ff(s){let e=new Fx(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ox(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new ff(s),e.set(i,[o])):r>=a.length?(o=new ff(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`,zx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Hx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],pf=new pt,Qr=new O,vh=new O;function Gx(s,e,t){let n=new Li,i=new Oe,r=new Oe,a=new xt,o=new Ro,l=new Co,c={},h=t.maxTextureSize,d={[Qn]:Xt,[Xt]:Qn,[Ot]:Ot},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Bx,fragmentShader:kx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new yt;p.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let g=this.type;this.render=function(S,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===ad&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let P=s.getRenderTarget(),E=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),k=s.state;k.setBlending(is),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let I=g!==this.type;I&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(D=>D.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,D=S.length;H<D;H++){let B=S[H],L=B.shadow;if(L===void 0){Ne("WebGLShadowMap:",B,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let Z=L.getFrameExtents();i.multiply(Z),r.copy(L.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,L.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,L.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(L.camera._reversedDepth=q,L.map===null||I===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Vs){if(B.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Mn(i.x,i.y,{format:Oi,type:zn,minFilter:on,magFilter:on,generateMipmaps:!1}),L.map.texture.name=B.name+".shadowMap",L.map.depthTexture=new mi(i.x,i.y,Rn),L.map.depthTexture.name=B.name+".shadowMapDepth",L.map.depthTexture.format=$n,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ct,L.map.depthTexture.magFilter=Ct}else B.isPointLight?(L.map=new ta(i.x),L.map.depthTexture=new Ir(i.x,kn)):(L.map=new Mn(i.x,i.y),L.map.depthTexture=new mi(i.x,i.y,kn)),L.map.depthTexture.name=B.name+".shadowMap",L.map.depthTexture.format=$n,this.type===Gr?(L.map.depthTexture.compareFunction=q?ah:rh,L.map.depthTexture.minFilter=on,L.map.depthTexture.magFilter=on):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ct,L.map.depthTexture.magFilter=Ct);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==i.x||L.map.height!==i.y)&&L.map.setSize(i.x,i.y);let Q=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();B.isPointLight!==!0&&L.updateMatrices(B,b);let ge=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:b.layers;for(let ye=0;ye<Q;ye++){let Ke=L.getCamera(ye);if(B.isPointLight){let K=L.camera,fe=L.matrix,Me=B.distance||K.far;Me!==K.far&&(K.far=Me,K.updateProjectionMatrix()),Qr.setFromMatrixPosition(B.matrixWorld),K.position.copy(Qr),vh.copy(K.position),vh.add(zx[ye]),K.up.copy(Hx[ye]),K.lookAt(vh),K.updateMatrixWorld(),fe.makeTranslation(-Qr.x,-Qr.y,-Qr.z),pf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),L._frustum.setFromProjectionMatrix(pf,K.coordinateSystem,K.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)s.setRenderTarget(L.map,ye),s.clear();else{ye===0&&(s.setRenderTarget(L.map),s.clear());let K=L.getViewport(ye);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),k.viewport(a)}n=L.getFrustum(ye),w(_,b,Ke,B,ge,this.type)}L.isPointLightShadow!==!0&&this.type===Vs&&M(L,b),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,E,F)};function M(S,_){let b=e.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Mn(i.x,i.y,{format:Oi,type:zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,b,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,b,f,x,null)}function A(S,_,b,P){let E=null,F=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)E=F;else if(E=b.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=E.uuid,I=_.uuid,H=c[k];H===void 0&&(H={},c[k]=H);let D=H[I];D===void 0&&(D=E.clone(),H[I]=D,_.addEventListener("dispose",R)),E=D}if(E.visible=_.visible,E.wireframe=_.wireframe,P===Vs?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=s.properties.get(E);k.light=b}return E}function w(S,_,b,P,E,F){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Vs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let H=e.update(S),D=S.material;if(Array.isArray(D)){let B=H.groups;for(let L=0,Z=B.length;L<Z;L++){let q=B[L],Q=D[q.materialIndex];if(Q&&Q.visible){let ge=A(S,Q,P,F);S.onBeforeShadow(s,S,_,b,H,ge,q),s.renderBufferDirect(b,null,H,ge,S,q),S.onAfterShadow(s,S,_,b,H,ge,q)}}}else if(D.visible){let B=A(S,D,P,F);S.onBeforeShadow(s,S,_,b,H,B,null),s.renderBufferDirect(b,null,H,B,S,null),S.onAfterShadow(s,S,_,b,H,B,null)}}let I=S.children;for(let H=0,D=I.length;H<D;H++)w(I[H],_,b,P,E,F)}function R(S){S.target.removeEventListener("dispose",R);for(let b in c){let P=c[b],E=S.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function Vx(s,e){function t(){let C=!1,Y=new xt,te=null,ie=new xt(0,0,0,0);return{setMask:function(ue){te!==ue&&!C&&(s.colorMask(ue,ue,ue,ue),te=ue)},setLocked:function(ue){C=ue},setClear:function(ue,pe,Fe,ne,Ye){Ye===!0&&(ue*=ne,pe*=ne,Fe*=ne),Y.set(ue,pe,Fe,ne),ie.equals(Y)===!1&&(s.clearColor(ue,pe,Fe,ne),ie.copy(Y))},reset:function(){C=!1,te=null,ie.set(-1,0,0,0)}}}function n(){let C=!1,Y=!1,te=null,ie=null,ue=null;return{setReversed:function(pe){if(Y!==pe){let Fe=e.get("EXT_clip_control");pe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Y=pe;let ne=ue;ue=null,this.setClear(ne)}},getReversed:function(){return Y},setTest:function(pe){pe?de(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(pe){te!==pe&&!C&&(s.depthMask(pe),te=pe)},setFunc:function(pe){if(Y&&(pe=kd[pe]),ie!==pe){switch(pe){case oo:s.depthFunc(s.NEVER);break;case lo:s.depthFunc(s.ALWAYS);break;case co:s.depthFunc(s.LESS);break;case Ns:s.depthFunc(s.LEQUAL);break;case ho:s.depthFunc(s.EQUAL);break;case uo:s.depthFunc(s.GEQUAL);break;case fo:s.depthFunc(s.GREATER);break;case po:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ie=pe}},setLocked:function(pe){C=pe},setClear:function(pe){ue!==pe&&(ue=pe,Y&&(pe=1-pe),s.clearDepth(pe))},reset:function(){C=!1,te=null,ie=null,ue=null,Y=!1}}}function i(){let C=!1,Y=null,te=null,ie=null,ue=null,pe=null,Fe=null,ne=null,Ye=null;return{setTest:function(Te){C||(Te?de(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Te){Y!==Te&&!C&&(s.stencilMask(Te),Y=Te)},setFunc:function(Te,me,$e){(te!==Te||ie!==me||ue!==$e)&&(s.stencilFunc(Te,me,$e),te=Te,ie=me,ue=$e)},setOp:function(Te,me,$e){(pe!==Te||Fe!==me||ne!==$e)&&(s.stencilOp(Te,me,$e),pe=Te,Fe=me,ne=$e)},setLocked:function(Te){C=Te},setClear:function(Te){Ye!==Te&&(s.clearStencil(Te),Ye=Te)},reset:function(){C=!1,Y=null,te=null,ie=null,ue=null,pe=null,Fe=null,ne=null,Ye=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,A=null,w=null,R=null,S=null,_=null,b=new Re(0,0,0),P=0,E=!1,F=null,k=null,I=null,H=null,D=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Z=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),L=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),L=Z>=2);let Q=null,ge={},ye=s.getParameter(s.SCISSOR_BOX),Ke=s.getParameter(s.VIEWPORT),K=new xt().fromArray(ye),fe=new xt().fromArray(Ke);function Me(C,Y,te,ie){let ue=new Uint8Array(4),pe=s.createTexture();s.bindTexture(C,pe),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<te;Fe++)C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,ie,0,s.RGBA,s.UNSIGNED_BYTE,ue):s.texImage2D(Y+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ue);return pe}let Ce={};Ce[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),Ce[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ce[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(s.DEPTH_TEST),a.setFunc(Ns),mt(!1),en(Bc),de(s.CULL_FACE),rt(is);function de(C){h[C]!==!0&&(s.enable(C),h[C]=!0)}function ze(C){h[C]!==!1&&(s.disable(C),h[C]=!1)}function St(C,Y){return C===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===Y&&u[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),u[s.DRAW_FRAMEBUFFER]=Y,u[s.READ_FRAMEBUFFER]=Y,!0):u[C]===Y?!1:(s.bindFramebuffer(C,Y),u[C]=Y,!0)}function Ie(C){return C===s.FRAMEBUFFER&&(C=s.DRAW_FRAMEBUFFER),u[C]||null}function it(C,Y){let te=p,ie=!1;if(C){te=f.get(Y),te===void 0&&(te=[],f.set(Y,te));let ue=C.textures;if(te.length!==ue.length||te[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Fe=ue.length;pe<Fe;pe++)te[pe]=s.COLOR_ATTACHMENT0+pe;te.length=ue.length,ie=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,ie=!0);ie&&s.drawBuffers(te)}function ut(C){return x!==C?(s.useProgram(C),x=C,!0):!1}let Ze={[ss]:s.FUNC_ADD,[ld]:s.FUNC_SUBTRACT,[cd]:s.FUNC_REVERSE_SUBTRACT};Ze[hd]=s.MIN,Ze[ud]=s.MAX;let Be={[dd]:s.ZERO,[fd]:s.ONE,[pd]:s.SRC_COLOR,[Hc]:s.SRC_ALPHA,[vd]:s.SRC_ALPHA_SATURATE,[xd]:s.DST_COLOR,[gd]:s.DST_ALPHA,[md]:s.ONE_MINUS_SRC_COLOR,[Gc]:s.ONE_MINUS_SRC_ALPHA,[yd]:s.ONE_MINUS_DST_COLOR,[_d]:s.ONE_MINUS_DST_ALPHA,[Md]:s.CONSTANT_COLOR,[Sd]:s.ONE_MINUS_CONSTANT_COLOR,[bd]:s.CONSTANT_ALPHA,[wd]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(C,Y,te,ie,ue,pe,Fe,ne,Ye,Te){if(C===is){m===!0&&(ze(s.BLEND),m=!1);return}if(m===!1&&(de(s.BLEND),m=!0),C!==od){if(C!==g||Te!==E){if((M!==ss||R!==ss)&&(s.blendEquation(s.FUNC_ADD),M=ss,R=ss),Te)switch(C){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bn:s.blendFunc(s.ONE,s.ONE);break;case kc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:De("WebGLState: Invalid blending: ",C);break}else switch(C){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case kc:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zc:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",C);break}A=null,w=null,S=null,_=null,b.set(0,0,0),P=0,g=C,E=Te}return}ue=ue||Y,pe=pe||te,Fe=Fe||ie,(Y!==M||ue!==R)&&(s.blendEquationSeparate(Ze[Y],Ze[ue]),M=Y,R=ue),(te!==A||ie!==w||pe!==S||Fe!==_)&&(s.blendFuncSeparate(Be[te],Be[ie],Be[pe],Be[Fe]),A=te,w=ie,S=pe,_=Fe),(ne.equals(b)===!1||Ye!==P)&&(s.blendColor(ne.r,ne.g,ne.b,Ye),b.copy(ne),P=Ye),g=C,E=!1}function cn(C,Y){C.side===Ot?ze(s.CULL_FACE):de(s.CULL_FACE);let te=C.side===Xt;Y&&(te=!te),mt(te),C.blending===Ws&&C.transparent===!1?rt(is):rt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ie=C.stencilWrite;o.setTest(ie),ie&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),qt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(C){F!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),F=C)}function en(C){C!==sd?(de(s.CULL_FACE),C!==k&&(C===Bc?s.cullFace(s.BACK):C===rd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),k=C}function It(C){C!==I&&(L&&s.lineWidth(C),I=C)}function qt(C,Y,te){C?(de(s.POLYGON_OFFSET_FILL),(H!==Y||D!==te)&&(H=Y,D=te,a.getReversed()&&(Y=-Y,te=-te),s.polygonOffset(Y,te))):ze(s.POLYGON_OFFSET_FILL)}function tn(C){C?de(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function hn(C){C===void 0&&(C=s.TEXTURE0+B-1),Q!==C&&(s.activeTexture(C),Q=C)}function U(C,Y,te){te===void 0&&(Q===null?te=s.TEXTURE0+B-1:te=Q);let ie=ge[te];ie===void 0&&(ie={type:void 0,texture:void 0},ge[te]=ie),(ie.type!==C||ie.texture!==Y)&&(Q!==te&&(s.activeTexture(te),Q=te),s.bindTexture(C,Y||Ce[C]),ie.type=C,ie.texture=Y)}function un(){let C=ge[Q];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Tt(){try{s.compressedTexImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function At(){try{s.compressedTexImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function oe(){try{s.texSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Ut(){try{s.texSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function Ue(){try{s.compressedTexSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Ve(){try{s.compressedTexSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function T(){try{s.texStorage2D(...arguments)}catch(C){De("WebGLState:",C)}}function y(){try{s.texStorage3D(...arguments)}catch(C){De("WebGLState:",C)}}function G(){try{s.texImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function ee(){try{s.texImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function j(C){return d[C]!==void 0?d[C]:s.getParameter(C)}function re(C,Y){d[C]!==Y&&(s.pixelStorei(C,Y),d[C]=Y)}function le(C){K.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function $(C){fe.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),fe.copy(C))}function J(C,Y){let te=c.get(Y);te===void 0&&(te=new WeakMap,c.set(Y,te));let ie=te.get(C);ie===void 0&&(ie=s.getUniformBlockIndex(Y,C.name),s.uniformBlockBinding(Y,ie,ie),te.set(C,ie))}function ae(C,Y,te){let ue=c.get(Y).get(C);l[ue]!==te&&(s.bindBufferBase(s.UNIFORM_BUFFER,ue,te),l[ue]=te)}function Se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,ge={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,A=null,w=null,R=null,S=null,_=null,b=new Re(0,0,0),P=0,E=!1,F=null,k=null,I=null,H=null,D=null,K.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:ze,bindFramebuffer:St,getBoundFramebuffer:Ie,drawBuffers:it,useProgram:ut,setBlending:rt,setMaterial:cn,setFlipSided:mt,setCullFace:en,setLineWidth:It,setPolygonOffset:qt,setScissorTest:tn,activeTexture:hn,bindTexture:U,unbindTexture:un,compressedTexImage2D:Tt,compressedTexImage3D:At,texImage2D:G,texImage3D:ee,pixelStorei:re,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ae,texStorage2D:T,texStorage3D:y,texSubImage2D:oe,texSubImage3D:Ut,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ve,scissor:le,viewport:$,reset:Se}}function Wx(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(T=>p.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return m?new OffscreenCanvas(T,y):Mr("canvas")}function M(T,y,G){let ee=1,j=Ve(T);if((j.width>G||j.height>G)&&(ee=G/Math.max(j.width,j.height)),ee<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let re=Math.floor(ee*j.width),le=Math.floor(ee*j.height);u===void 0&&(u=g(re,le));let $=y?g(re,le):u;return $.width=re,$.height=le,$.getContext("2d").drawImage(T,0,0,re,le),Ne("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+re+"x"+le+")."),$}else return"data"in T&&Ne("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function A(T){return T.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function w(T){s.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(T,y,G,ee,j,re=!1){if(T!==null){if(s[T]!==void 0)return s[T];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let le;ee&&(le=e.get("EXT_texture_norm16"),le||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8),G===s.UNSIGNED_SHORT&&le&&($=le.R16_EXT),G===s.SHORT&&le&&($=le.R16_SNORM_EXT)),y===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),y===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8),G===s.UNSIGNED_SHORT&&le&&($=le.RG16_EXT),G===s.SHORT&&le&&($=le.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),y===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),y===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),y===s.RGB&&(G===s.UNSIGNED_SHORT&&le&&($=le.RGB16_EXT),G===s.SHORT&&le&&($=le.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),y===s.RGBA){let J=re?vr:et.getTransfer(j);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=J===ht?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&le&&($=le.RGBA16_EXT),G===s.SHORT&&le&&($=le.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(T,y){let G;return T?y===null||y===kn||y===as?G=s.DEPTH24_STENCIL8:y===Rn?G=s.DEPTH32F_STENCIL8:y===Xs&&(G=s.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===kn||y===as?G=s.DEPTH_COMPONENT24:y===Rn?G=s.DEPTH_COMPONENT32F:y===Xs&&(G=s.DEPTH_COMPONENT16),G}function b(T,y){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ct&&T.minFilter!==on?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function P(T){let y=new WeakRef(T);n.get(T).__ref=y,p.add(y),x.register(T,y,y)}function E(T){let y=n.get(T).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function F(T){I(T.target)}function k(T){H(T.target)}function I(T){T.removeEventListener("dispose",F),E(T),B(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function H(T){T.removeEventListener("dispose",k),E(T),Z(T)}function D(){for(let T of p){let y=T.deref();y!==void 0&&(y.isRenderTarget===!0?H(y):I(y))}p.clear(),d.clear()}function B(T){let y=n.get(T);if(y.__webglInit===void 0)return;let G=T.source,ee=f.get(G);if(ee){let j=ee[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&L(T),Object.keys(ee).length===0&&f.delete(G)}n.remove(T)}function L(T){let y=n.get(T);s.deleteTexture(y.__webglTexture);let G=T.source,ee=f.get(G);delete ee[y.__cacheKey],a.memory.textures--}function Z(T){let y=n.get(T);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=T.depthTexture;if(G&&G.renderTarget===T&&I(G),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let re=0;re<y.__webglFramebuffer[j].length;re++)s.deleteFramebuffer(y.__webglFramebuffer[j][re]);else s.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)s.deleteFramebuffer(y.__webglFramebuffer[j]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ee=T.textures;for(let j=0,re=ee.length;j<re;j++){let le=n.get(ee[j]);le.__webglTexture&&(s.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(ee[j])}n.remove(T)}let q=0;function Q(){q=0}function ge(){return q}function ye(T){q=T}function Ke(){let T=q;return T>=i.maxTextures&&Ne("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,T}function K(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.mipmapsAutoUpdate),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function fe(T,y){let G=n.get(T);if(T.isVideoTexture&&Ut(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){let ee=T.image;if(ee===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(G,T,y);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+y)}function Me(T,y){let G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){rt(G,T,y);return}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+y)}function Ce(T,y){let G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){rt(G,T,y);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+y)}function de(T,y){let G=n.get(T);if(T.version>0&&G.__version!==T.version){cn(G,T,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+y)}let ze={[mo]:s.REPEAT,[Yn]:s.CLAMP_TO_EDGE,[go]:s.MIRRORED_REPEAT},St={[Ct]:s.NEAREST,[Vo]:s.NEAREST_MIPMAP_NEAREST,[Kc]:s.NEAREST_MIPMAP_LINEAR,[on]:s.LINEAR,[Ad]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},Ie={[Id]:s.NEVER,[oh]:s.ALWAYS,[Ld]:s.LESS,[rh]:s.LEQUAL,[Dd]:s.EQUAL,[ah]:s.GEQUAL,[Nd]:s.GREATER,[Ud]:s.NOTEQUAL};function it(T,y){let G=y.magFilter,ee=y.minFilter;if(y.type===Rn&&y.format!==$n&&y.format!==ti&&e.has("OES_texture_float_linear")===!1&&((G!==Ct||ee!==Ct&&ee!==Vo)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ct,ee=ee!==Ct&&ee!==on&&y.mipmaps.length>0?Vo:Ct),s.texParameteri(T,s.TEXTURE_WRAP_S,ze[y.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ze[y.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ze[y.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,St[G]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,St[ee]),y.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,Ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ct||y.minFilter!==Kc&&y.minFilter!==rs||y.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ut(T,y){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",F),P(y));let ee=y.source,j=f.get(ee);j===void 0&&(j={},f.set(ee,j));let re=K(y);if(re!==T.__cacheKey){j[re]===void 0&&(j[re]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[re].usedTimes++;let le=j[T.__cacheKey];le!==void 0&&(j[T.__cacheKey].usedTimes--,le.usedTimes===0&&L(y)),T.__cacheKey=re,T.__webglTexture=j[re].texture}return G}function Ze(T,y,G){return Math.floor(Math.floor(T/G)/y)}function Be(T,y,G,ee){let re=T.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,G,ee,y.data);else{re.sort((Se,C)=>Se.start-C.start);let le=0;for(let Se=1;Se<re.length;Se++){let C=re[le],Y=re[Se],te=C.start+C.count,ie=Ze(Y.start,y.width,4),ue=Ze(C.start,y.width,4);Y.start<=te+1&&ie===ue&&Ze(Y.start+Y.count-1,y.width,4)===ie?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++le,re[le]=Y)}re.length=le+1;let $=t.getParameter(s.UNPACK_ROW_LENGTH),J=t.getParameter(s.UNPACK_SKIP_PIXELS),ae=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let Se=0,C=re.length;Se<C;Se++){let Y=re[Se],te=Math.floor(Y.start/4),ie=Math.ceil(Y.count/4),ue=te%y.width,pe=Math.floor(te/y.width),Fe=ie,ne=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(s.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(s.TEXTURE_2D,0,ue,pe,Fe,ne,G,ee,y.data)}T.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,$),t.pixelStorei(s.UNPACK_SKIP_PIXELS,J),t.pixelStorei(s.UNPACK_SKIP_ROWS,ae)}}function rt(T,y,G){let ee=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ee=s.TEXTURE_3D);let j=ut(T,y),re=y.source;t.bindTexture(ee,T.__webglTexture,s.TEXTURE0+G);let le=n.get(re);if(re.version!==le.__version||j===!0){if(t.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ne=et.getPrimaries(et.workingColorSpace),Ye=y.colorSpace===xi?null:et.getPrimaries(y.colorSpace),Te=y.colorSpace===xi||ne===Ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let J=M(y.image,!1,i.maxTextureSize);J=Ue(y,J);let ae=r.convert(y.format,y.colorSpace),Se=r.convert(y.type),C=S(y.internalFormat,ae,Se,y.normalized,y.colorSpace,y.isVideoTexture);it(ee,y);let Y,te=y.mipmaps,ie=y.isVideoTexture!==!0,ue=le.__version===void 0||j===!0,pe=re.dataReady,Fe=b(y,J);if(y.isDepthTexture)C=_(y.format===ti,y.type),ue&&(ie?t.texStorage2D(s.TEXTURE_2D,1,C,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,C,J.width,J.height,0,ae,Se,null));else if(y.isDataTexture)if(te.length>0){ie&&ue&&t.texStorage2D(s.TEXTURE_2D,Fe,C,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)Y=te[ne],ie?pe&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,Y.width,Y.height,ae,Se,Y.data):t.texImage2D(s.TEXTURE_2D,ne,C,Y.width,Y.height,0,ae,Se,Y.data);y.generateMipmaps=!1}else ie?(ue&&t.texStorage2D(s.TEXTURE_2D,Fe,C,J.width,J.height),pe&&Be(y,J,ae,Se)):t.texImage2D(s.TEXTURE_2D,0,C,J.width,J.height,0,ae,Se,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ie&&ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,C,te[0].width,te[0].height,J.depth);for(let ne=0,Ye=te.length;ne<Ye;ne++)if(Y=te[ne],y.format!==Hn)if(ae!==null)if(ie){if(pe)if(y.layerUpdates.size>0){let Te=fh(Y.width,Y.height,y.format,y.type);for(let me of y.layerUpdates){let $e=Y.data.subarray(me*Te/Y.data.BYTES_PER_ELEMENT,(me+1)*Te/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,me,Y.width,Y.height,1,ae,$e)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,J.depth,ae,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,C,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,J.depth,ae,Se,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,C,Y.width,Y.height,J.depth,0,ae,Se,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ie&&ue&&t.texStorage2D(s.TEXTURE_2D,Fe,C,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)Y=te[ne],y.format!==Hn?ae!==null?ie?pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,Y.width,Y.height,ae,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,C,Y.width,Y.height,0,Y.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?pe&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,Y.width,Y.height,ae,Se,Y.data):t.texImage2D(s.TEXTURE_2D,ne,C,Y.width,Y.height,0,ae,Se,Y.data)}else if(y.isDataArrayTexture)if(ie){if(ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,C,J.width,J.height,J.depth),pe)if(y.layerUpdates.size>0){let ne=fh(J.width,J.height,y.format,y.type);for(let Ye of y.layerUpdates){let Te=J.data.subarray(Ye*ne/J.data.BYTES_PER_ELEMENT,(Ye+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ye,J.width,J.height,1,ae,Se,Te)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ae,Se,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,ae,Se,J.data);else if(y.isData3DTexture)ie?(ue&&t.texStorage3D(s.TEXTURE_3D,Fe,C,J.width,J.height,J.depth),pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ae,Se,J.data)):t.texImage3D(s.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,ae,Se,J.data);else if(y.isFramebufferTexture){if(ue)if(ie)t.texStorage2D(s.TEXTURE_2D,Fe,C,J.width,J.height);else{let ne=J.width,Ye=J.height;for(let Te=0;Te<Fe;Te++)t.texImage2D(s.TEXTURE_2D,Te,C,ne,Ye,0,ae,Se,null),ne>>=1,Ye>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ne=s.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ne){ne.appendChild(J),d.add(y),ne.onpaint=$e=>{let Lt=$e.changedElements;for(let Cn of d)Lt.includes(Cn.image)&&(Cn.needsUpdate=!0)},ne.requestPaint();return}let Ye;try{Ye=ne.getElementImageDefaultSize(J)}catch($e){if($e.name!=="InvalidStateError")throw $e;ne.requestPaint();return}let Te=Math.ceil(Ye.width),me=Math.ceil(Ye.height);if(Te===0||me===0)return;(ue||T.__width!==Te||T.__height!==me)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Te,me,0,s.RGBA,s.UNSIGNED_BYTE,null),T.__width=Te,T.__height=me),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Te,height:me}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&ue){let ne=Ve(te[0]);t.texStorage2D(s.TEXTURE_2D,Fe,C,ne.width,ne.height)}for(let ne=0,Ye=te.length;ne<Ye;ne++)Y=te[ne],ie?pe&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,ae,Se,Y):t.texImage2D(s.TEXTURE_2D,ne,C,ae,Se,Y);y.generateMipmaps=!1}else if(ie){if(ue){let ne=Ve(J);t.texStorage2D(s.TEXTURE_2D,Fe,C,ne.width,ne.height)}pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae,Se,J)}else t.texImage2D(s.TEXTURE_2D,0,C,ae,Se,J);A(y)&&y.mipmapsAutoUpdate===!0&&w(ee),le.__version=re.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function cn(T,y,G){if(y.image.length!==6)return;let ee=ut(T,y),j=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+G);let re=n.get(j);if(j.version!==re.__version||ee===!0){t.activeTexture(s.TEXTURE0+G);let le=et.getPrimaries(et.workingColorSpace),$=y.colorSpace===xi?null:et.getPrimaries(y.colorSpace),J=y.colorSpace===xi||le===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ae=y.isCompressedTexture||y.image[0].isCompressedTexture,Se=y.image[0]&&y.image[0].isDataTexture,C=[];for(let me=0;me<6;me++)!ae&&!Se?C[me]=M(y.image[me],!0,i.maxCubemapSize):C[me]=Se?y.image[me].image:y.image[me],C[me]=Ue(y,C[me]);let Y=C[0],te=r.convert(y.format,y.colorSpace),ie=r.convert(y.type),ue=S(y.internalFormat,te,ie,y.normalized,y.colorSpace),pe=y.isVideoTexture!==!0,Fe=re.__version===void 0||ee===!0,ne=j.dataReady,Ye=b(y,Y);it(s.TEXTURE_CUBE_MAP,y);let Te;if(y.isDepthTexture){if(ue=_(y.format===ti,y.type),Fe)if(pe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ue,Y.width,Y.height);else for(let me=0;me<6;me++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ue,Y.width,Y.height,0,te,ie,null)}else if(ae){pe&&Fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ye,ue,Y.width,Y.height);for(let me=0;me<6;me++){Te=C[me].mipmaps;for(let $e=0;$e<Te.length;$e++){let Lt=Te[$e];y.format!==Hn?te!==null?pe?ne&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,0,0,Lt.width,Lt.height,te,Lt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,ue,Lt.width,Lt.height,0,Lt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,0,0,Lt.width,Lt.height,te,ie,Lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,ue,Lt.width,Lt.height,0,te,ie,Lt.data)}}}else{if(Te=y.mipmaps,pe&&Fe){Te.length>0&&Ye++;let me=Ve(C[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ye,ue,me.width,me.height)}for(let me=0;me<6;me++)if(Se){pe?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,C[me].width,C[me].height,te,ie,C[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ue,C[me].width,C[me].height,0,te,ie,C[me].data);for(let $e=0;$e<Te.length;$e++){let Cn=Te[$e].image[me].image;pe?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,0,0,Cn.width,Cn.height,te,ie,Cn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,ue,Cn.width,Cn.height,0,te,ie,Cn.data)}}else{pe?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,te,ie,C[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ue,te,ie,C[me]);for(let $e=0;$e<Te.length;$e++){let Lt=Te[$e];pe?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,0,0,te,ie,Lt.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,ue,te,ie,Lt.image[me])}}}A(y)&&y.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),re.__version=j.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function mt(T,y,G,ee,j,re){let le=r.convert(G.format,G.colorSpace),$=r.convert(G.type),J=S(G.internalFormat,le,$,G.normalized,G.colorSpace),ae=n.get(y),Se=n.get(G);if(Se.__renderTarget=y,!ae.__hasExternalTextures){let C=Math.max(1,y.width>>re),Y=Math.max(1,y.height>>re);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,re,J,C,Y,y.depth,0,le,$,null):t.texImage2D(j,re,J,C,Y,0,le,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),oe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,j,Se.__webglTexture,0,At(y)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,j,Se.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function en(T,y,G){if(s.bindRenderbuffer(s.RENDERBUFFER,T),y.depthBuffer){let ee=y.depthTexture,j=ee&&ee.isDepthTexture?ee.type:null,re=_(y.stencilBuffer,j),le=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;oe(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At(y),re,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,At(y),re,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,re,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,T)}else{let ee=y.textures;for(let j=0;j<ee.length;j++){let re=ee[j],le=r.convert(re.format,re.colorSpace),$=r.convert(re.type),J=S(re.internalFormat,le,$,re.normalized,re.colorSpace);oe(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At(y),J,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,At(y),J,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,J,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(T,y,G){let ee=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(y.depthTexture);j.__renderTarget=y;let re=ee?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||re.width!==y.width||re.height!==y.height)&&(re.width=y.width,re.height=y.height,y.depthTexture.needsUpdate=!0),ee?de(y.depthTexture,0):fe(y.depthTexture,0);let le=j.__webglTexture,$=At(y),J=ee?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ae=y.depthTexture.format===ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===$n)oe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,J,le,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ae,J,le,0);else if(y.depthTexture.format===ti)oe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,J,le,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ae,J,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(T){let y=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let ee=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ee){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ee.removeEventListener("dispose",j)};ee.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=ee}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let ee=0;ee<6;ee++)It(y.__webglFramebuffer[ee],T,ee);else T.texture.mipmaps.length>0?It(y.__webglFramebuffer[0],T,0):It(y.__webglFramebuffer,T,0);else if(G){y.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[ee]),y.__webglDepthbuffer[ee]===void 0)y.__webglDepthbuffer[ee]=s.createRenderbuffer(),en(y.__webglDepthbuffer[ee],T,!1);else{let j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,re)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),en(y.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function tn(T,y,G){let ee=n.get(T);y!==void 0&&mt(ee.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&qt(T)}function hn(T){let y=T.texture,G=n.get(T),ee=n.get(y);T.addEventListener("dispose",k),P(T);let j=T.textures,re=T.isWebGLCubeRenderTarget===!0,le=j.length>1;if(le||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=y.version,a.memory.textures++),re){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let J=0;J<y.mipmaps.length;J++)G.__webglFramebuffer[$][J]=s.createFramebuffer()}else G.__webglFramebuffer[$]=s.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)G.__webglFramebuffer[$]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(le)for(let $=0,J=j.length;$<J;$++){let ae=n.get(j[$]);ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&oe(T)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let J=j[$];G.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let ae=r.convert(J.format,J.colorSpace),Se=r.convert(J.type),C=S(J.internalFormat,ae,Se,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),Y=At(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,C,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,G.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),en(G.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),it(s.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)mt(G.__webglFramebuffer[$][J],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else mt(G.__webglFramebuffer[$],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);A(y)?w(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(le){for(let $=0,J=j.length;$<J;$++){let ae=j[$],Se=n.get(ae),C=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(C=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(C,Se.__webglTexture),it(C,ae),mt(G.__webglFramebuffer,T,ae,s.COLOR_ATTACHMENT0+$,C,0),A(ae)&&w(C)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,ee.__webglTexture),it($,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)mt(G.__webglFramebuffer[J],T,y,s.COLOR_ATTACHMENT0,$,J);else mt(G.__webglFramebuffer,T,y,s.COLOR_ATTACHMENT0,$,0);A(y)?w($):y.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&qt(T)}function U(T){let y=T.textures;for(let G=0,ee=y.length;G<ee;G++){let j=y[G];if(A(j)&&j.mipmapsAutoUpdate===!0){let re=R(T),le=n.get(j).__webglTexture;t.bindTexture(re,le),w(re),t.unbindTexture()}}}let un=[];function Tt(T){if(T.samples>0){if(oe(T)===!1){let y=T.textures,G=T.width,ee=T.height,j=s.COLOR_BUFFER_BIT,re=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=n.get(T),$=y.length>1;if($)for(let ae=0;ae<y.length;ae++)t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ae=0;ae<y.length;ae++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);let Se=n.get(y[ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Se,0)}s.blitFramebuffer(0,0,G,ee,0,0,G,ee,j,s.NEAREST),l===!0&&(un.length=0,un.push(s.COLOR_ATTACHMENT0+ae),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&un.push(re),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ae=0;ae<y.length;ae++){t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);let Se=n.get(y[ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,Se,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function At(T){return Math.min(i.maxSamples,T.samples)}function oe(T){let y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ut(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Ue(T,y){let G=T.colorSpace,ee=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==yr&&G!==xi&&(et.getTransfer(G)===ht?(ee!==Hn||j!==pn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",G)),y}function Ve(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=Q,this.getTextureUnits=ge,this.setTextureUnits=ye,this.setTexture2D=fe,this.setTexture2DArray=Me,this.setTexture3D=Ce,this.setTextureCube=de,this.rebindTextures=tn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=oe,this.dispose=D}function Xx(s,e){function t(n,i=xi){let r,a=et.getTransfer(i);if(n===pn)return s.UNSIGNED_BYTE;if(n===Xo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return s.BYTE;if(n===Qc)return s.SHORT;if(n===Xs)return s.UNSIGNED_SHORT;if(n===Wo)return s.INT;if(n===kn)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===zn)return s.HALF_FLOAT;if(n===nh)return s.ALPHA;if(n===ih)return s.RGB;if(n===Hn)return s.RGBA;if(n===$n)return s.DEPTH_COMPONENT;if(n===ti)return s.DEPTH_STENCIL;if(n===sh)return s.RED;if(n===Yo)return s.RED_INTEGER;if(n===Oi)return s.RG;if(n===Zo)return s.RG_INTEGER;if(n===$o)return s.RGBA_INTEGER;if(n===qr||n===Yr||n===Zr||n===$r)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Ko||n===jo||n===Qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===Jr||n===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===tl)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===Ml||n===Sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===wl||n===Kr||n===El)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new Nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends Jn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Rh,g={},M=t.getContextAttributes(),A=null,w=null,R=[],S=[],_=new Oe,b=null,P=null,E=new an;E.viewport=new xt;let F=new an;F.viewport=new xt;let k=[E,F],I=new Ho,H=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=R[K];return fe===void 0&&(fe=new Bs,R[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=R[K];return fe===void 0&&(fe=new Bs,R[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=R[K];return fe===void 0&&(fe=new Bs,R[K]=fe),fe.getHandSpace()};function B(K){let fe=S.indexOf(K.inputSource);if(fe===-1)return;let Me=R[fe];Me!==void 0&&(Me.update(K.inputSource,K.frame,c||a),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",Z);for(let K=0;K<R.length;K++){let fe=S[K];fe!==null&&(S[K]=null,R[K].disconnect(fe))}H=null,D=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(A),f=null,u=null,d=null,i=null,w=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(A=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",L),i.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ce=null,de=null;M.depth&&(de=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=M.stencil?ti:$n,Ce=M.stencil?as:kn);let ze={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ze),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Mn(u.textureWidth,u.textureHeight,{format:Hn,type:pn,depthTexture:new mi(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Me),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ke.setContext(i),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let fe=0;fe<K.removed.length;fe++){let Me=K.removed[fe],Ce=S.indexOf(Me);Ce>=0&&(S[Ce]=null,R[Ce].disconnect(Me))}for(let fe=0;fe<K.added.length;fe++){let Me=K.added[fe],Ce=S.indexOf(Me);if(Ce===-1){for(let ze=0;ze<R.length;ze++)if(ze>=S.length){S.push(Me),Ce=ze;break}else if(S[ze]===null){S[ze]=Me,Ce=ze;break}if(Ce===-1)break}let de=R[Ce];de&&de.connect(Me)}}function q(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let fe=K.near,Me=K.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),I.near=F.near=E.near=fe,I.far=F.far=E.far=Me,(H!==I.near||D!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),H=I.near,D=I.far),I.layers.mask=K.layers.mask|6,E.layers.mask=I.layers.mask&-5,F.layers.mask=I.layers.mask&-3;let Ce=K.parent,de=I.cameras;q(I,Ce);for(let ze=0;ze<de.length;ze++)q(de[ze],Ce);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,I,Ce)};function Q(K,fe,Me){Me===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=xo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return g[K]};let ge=null;function ye(K,fe){if(h=fe.getViewerPose(c||a),p=fe,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Ce=!1;Me.length!==I.cameras.length&&(I.cameras.length=0,Ce=!0);for(let Ie=0;Ie<Me.length;Ie++){let it=Me[Ie],ut=null;if(f!==null)ut=f.getViewport(it);else{let Be=d.getViewSubImage(u,it);ut=Be.viewport,Ie===0&&(e.setRenderTargetTextures(w,Be.colorTexture,Be.depthStencilTexture),e.setRenderTarget(w))}let Ze=k[Ie];Ze===void 0&&(Ze=new an,Ze.layers.enable(Ie),Ze.viewport=new xt,k[Ie]=Ze),Ze.matrix.fromArray(it.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(it.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ut.x,ut.y,ut.width,ut.height),Ie===0&&(I.matrix.copy(Ze.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ce===!0&&I.cameras.push(Ze)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ie=d.getDepthInformation(Me[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,i.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ie=0;Ie<Me.length;Ie++){let it=Me[Ie].camera;if(it){let ut=g[it];ut||(ut=new Lr,g[it]=ut);let Ze=d.getCameraImage(it);ut.sourceTexture=Ze}}}}for(let Me=0;Me<R.length;Me++){let Ce=S[Me],de=R[Me];Ce!==null&&de!==void 0&&de.update(Ce,fe,c||a)}ge&&ge(K,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let Ke=new mf;Ke.setAnimationLoop(ye),this.setAnimationLoop=function(K){ge=K},this.dispose=function(){}}},Zx=new pt,Ef=new He;Ef.set(-1,0,0,0,1,0,0,0,1);function $x(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,A,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),A=M.envMap,w=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ef),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jx(s,e,t,n){let i={},r={};function a(M,A){let w=A.program;n.uniformBlockBinding(M,w,i[M.id])}function o(M,A){let w=i[M.id];w===void 0&&(p(M),w=l(M),i[M.id]=w,M.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(M,R);let S=e.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let A=s.createBuffer(),w=M.__size,R=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,w,R),s.bindBuffer(s.UNIFORM_BUFFER,null),A}function c(M){let A=i[M.id],w=M.uniforms,R=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let S=0,_=w.length;S<_;S++){let b=w[S];if(Array.isArray(b))for(let P=0,E=b.length;P<E;P++)h(b[P],S,P,R);else h(b,S,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,A,w,R){if(u(M,A,w,R)===!0){let S=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){let E=_[P],F=x(E,!0);d(E,M.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,M.__data)}}function d(M,A,w){typeof M=="number"||typeof M=="boolean"?A[w]=M:M.isMatrix3?(A[w]=M.elements[0],A[w+1]=M.elements[1],A[w+2]=M.elements[2],A[w+3]=0,A[w+4]=M.elements[3],A[w+5]=M.elements[4],A[w+6]=M.elements[5],A[w+7]=0,A[w+8]=M.elements[6],A[w+9]=M.elements[7],A[w+10]=M.elements[8],A[w+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-w),w):M.toArray(A,w)}function u(M,A,w,R){let S=M.value,_=A+"_"+w;if(Array.isArray(S)){R[_]===void 0&&(R[_]=[]);let b=R[_],P=!1;for(let E=0;E<S.length;E++)f(S[E],b,E)===!0&&(P=!0);return P}return f(S,R,_)}function f(M,A,w){if(A[w]===void 0)return typeof M=="number"||typeof M=="boolean"?A[w]=M:ArrayBuffer.isView(M)?A[w]=M.slice():A[w]=M.clone(),!0;{let R=A[w];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return A[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function p(M){let A=M.uniforms,w=0,R=16;for(let _=0,b=A.length;_<b;_++){let P=Array.isArray(A[_])?A[_]:[A[_]];for(let E=0,F=P.length;E<F;E++){let k=P[E],I=Array.isArray(k.value)?k.value:[k.value],H=Array.isArray(A[_])||Array.isArray(k.value),D=w;for(let L=0,Z=I.length;L<Z;L++){let q=I[L],Q=x(q,H),ge=w%R,ye=ge%Q.boundary,Ke=ge+ye;w+=ye,Ke!==0&&R-Ke<Q.storage&&(w+=R-Ke),L===0&&(D=w),w+=Q.storage}let B=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new B((w-D)/Float32Array.BYTES_PER_ELEMENT),k.__offset=D}}let S=w%R;return S>0&&(w+=R-S),M.__size=w,M.__cache={},this}function x(M,A){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(M){let A=M.target;A.removeEventListener("dispose",m),s.deleteBuffer(i[A.id]),delete i[A.id],delete r[A.id]}function g(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:g}}var Kx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function jx(){return ni===null&&(ni=new bo(Kx,16,16,Oi,zn),ni.name="DFG_LUT",ni.minFilter=on,ni.magFilter=on,ni.wrapS=Yn,ni.wrapT=Yn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Dl=class{constructor(e={}){let{canvas:t=Fd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([$o,Zo,Yo]),g=new Set([pn,kn,Xs,as,Xo,qo]),M=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,_=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,F=!1,k=null,I=null,H=null,D=null;this._outputColorSpace=_t;let B=0,L=0,Z=null,q=-1,Q=null,ge=new xt,ye=new xt,Ke=null,K=new Re(0),fe=0,Me=t.width,Ce=t.height,de=1,ze=null,St=null,Ie=new xt(0,0,Me,Ce),it=new xt(0,0,Me,Ce),ut=!1,Ze=new Li,Be=new wo,rt=!1,cn=!1,mt=new pt,en=new O,It=new xt,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function hn(){return Z===null?de:1}let U=n;function un(v,N){return t.getContext(v,N)}let Tt,At,oe,Ut,Ue,Ve,T,y,G,ee,j,re,le,$,J,ae,Se,C,Y,te,ie,ue,pe;try{let v={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",me,!1),U===null){let N="webgl2";if(U=un(N,v),U===null)throw un(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(v){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",me,!1),De("WebGLRenderer: "+v.message),v}function Fe(){Tt=new c_(U),Tt.init(),ie=new Xx(U,Tt),At=new j0(U,Tt,e,ie),oe=new Vx(U,Tt),At.reversedDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),I=U.createFramebuffer(),H=U.createFramebuffer(),D=U.createFramebuffer(),Ut=new d_(U),Ue=new Cx,Ve=new Wx(U,Tt,oe,Ue,At,ie,Ut),T=new l_(E),y=new um(U),ue=new J0(U,y),G=new h_(U,y,Ut,ue),ee=new p_(U,G,y,ue,Ut),C=new f_(U,At,Ve),J=new Q0(Ue),j=new Rx(E,T,Tt,At,ue,J),re=new $x(E,Ue),le=new Ix,$=new Ox(Tt),Se=new $0(E,T,oe,ee,p,l),ae=new Gx(E,ee,At),pe=new Jx(U,Ut,At,oe),Y=new K0(U,Tt,Ut),te=new u_(U,Tt,Ut),Ut.programs=j.programs,E.capabilities=At,E.extensions=Tt,E.properties=Ue,E.renderLists=le,E.shadowMap=ae,E.state=oe,E.info=Ut}x!==pn&&(P=new g_(x,t.width,t.height,o,i,r));let ne=new Ch(E,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=Tt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Tt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(v){v===void 0||v===de||(de=v,this.setSize(Me,Ce,!1))},this.getSize=function(v){return v.set(Me,Ce)},this.setSize=function(v,N,X=!0){if(ne.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=v,Ce=N,t.width=Math.floor(v*de),t.height=Math.floor(N*de),X===!0&&(t.style.width=v+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(Me*de,Ce*de).floor()},this.setDrawingBufferSize=function(v,N,X){Me=v,Ce=N,de=X,t.width=Math.floor(v*X),t.height=Math.floor(N*X),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,v,N)},this.setEffects=function(v){if(x===pn){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let N=0;N<v.length;N++)if(v[N].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ge)},this.getViewport=function(v){return v.copy(Ie)},this.setViewport=function(v,N,X,V){v.isVector4?Ie.set(v.x,v.y,v.z,v.w):Ie.set(v,N,X,V),oe.viewport(ge.copy(Ie).multiplyScalar(hn()).round())},this.getScissor=function(v){return v.copy(it)},this.setScissor=function(v,N,X,V){v.isVector4?it.set(v.x,v.y,v.z,v.w):it.set(v,N,X,V),oe.scissor(ye.copy(it).multiplyScalar(hn()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(v){oe.setScissorTest(ut=v)},this.setOpaqueSort=function(v){ze=v},this.setTransparentSort=function(v){St=v},this.getClearColor=function(v){return v.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,X=!0){let V=0;if(v){let W=!1;if(Z!==null){let ce=Z.texture.format;W=m.has(ce)}if(W){let ce=Z.texture.type,be=g.has(ce),he=Se.getClearColor(),xe=Se.getClearAlpha(),Pe=he.r,ke=he.g,Qe=he.b;be?(M[0]=Pe,M[1]=ke,M[2]=Qe,M[3]=xe,U.clearBufferuiv(U.COLOR,0,M)):(A[0]=Pe,A[1]=ke,A[2]=Qe,A[3]=xe,U.clearBufferiv(U.COLOR,0,A))}else V|=U.COLOR_BUFFER_BIT}N&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),k=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",me,!1),P!==null&&P.dispose(),Se.dispose(),le.dispose(),$.dispose(),Ve.dispose(),Ue.dispose(),T.dispose(),ee.dispose(),G.dispose(),ue.dispose(),pe.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Hh),ne.removeEventListener("sessionend",Gh),ki.stop()};function Ye(v){v.preventDefault(),Sr("WebGLRenderer: Context Lost."),F=!0}function Te(){Sr("WebGLRenderer: Context Restored."),F=!1;let v=Ut.autoReset,N=ae.enabled,X=ae.autoUpdate,V=ae.needsUpdate,W=ae.type;Fe(),Ut.autoReset=v,ae.enabled=N,ae.autoUpdate=X,ae.needsUpdate=V,ae.type=W}function me(v){De("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function $e(v){let N=v.target;N.removeEventListener("dispose",$e),Lt(N)}function Lt(v){Cn(v),Ue.remove(v)}function Cn(v){let N=Ue.get(v).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),(v.isShaderMaterial||v.isNodeMaterial)&&j.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,X,V,W,ce){N===null&&(N=qt);let be=W.isMesh&&W.matrixWorld.determinantAffine()<0,he=Of(v,N,X,V,W);oe.setMaterial(V,be);let xe=X.index,Pe=1;if(V.wireframe===!0){if(xe=G.getWireframeAttribute(X),xe===void 0)return;Pe=2}let ke=X.drawRange,Qe=X.attributes.position,Ee=ke.start*Pe,je=(ke.start+ke.count)*Pe;ce!==null&&(Ee=Math.max(Ee,ce.start*Pe),je=Math.min(je,(ce.start+ce.count)*Pe)),xe!==null?(Ee=Math.max(Ee,0),je=Math.min(je,xe.count)):Qe!=null&&(Ee=Math.max(Ee,0),je=Math.min(je,Qe.count));let Pt=je-Ee;if(Pt<0||Pt===1/0)return;ue.setup(W,V,he,X,xe);let gt,dt=Y;if(xe!==null&&(gt=y.get(xe),dt=te,dt.setIndex(gt)),W.isMesh)V.wireframe===!0?(oe.setLineWidth(V.wireframeLinewidth*hn()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(W.isLine){let Yt=V.linewidth;Yt===void 0&&(Yt=1),oe.setLineWidth(Yt*hn()),W.isLineSegments?dt.setMode(U.LINES):W.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else W.isPoints?dt.setMode(U.POINTS):W.isSprite&&dt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))dt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Yt=W._multiDrawStarts,we=W._multiDrawCounts,nn=W._multiDrawCount,ot=xe?y.get(xe).bytesPerElement:1,zi=Ue.get(V).currentProgram.getUniforms();for(let Zt=0;Zt<nn;Zt++)zi.setValue(U,"_gl_DrawID",Zt),dt.render(Yt[Zt]/ot,we[Zt])}else if(W.isInstancedMesh)dt.renderInstances(Ee,Pt,W.count);else if(X.isInstancedBufferGeometry){let Yt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,we=Math.min(X.instanceCount,Yt);dt.renderInstances(Ee,Pt,we)}else dt.render(Ee,Pt)};function zh(v,N,X,V){k!==null&&v.isNodeMaterial&&k.setObject(V,v),rt===!0&&J.setState(v,X,!1),v.transparent===!0&&v.side===Ot&&v.forceSinglePass===!1?(v.side=Xt,v.needsUpdate=!0,Ks(v,N,V),v.side=Qn,v.needsUpdate=!0,Ks(v,N,V),v.side=Ot):Ks(v,N,V)}this.compile=function(v,N,X=null){X===null&&(X=v),k!==null&&k.renderStart(v,N,X),S=$.get(X),S.init(N),b.push(S),X.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),v!==X&&v.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),cn=this.localClippingEnabled,rt=J.init(this.clippingPlanes,cn),rt===!0&&J.setGlobalState(this.clippingPlanes,N),k!==null&&ae.render(S.state.shadowsArray,X,N);let V=new Set;return v.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ce=W.material;if(ce)if(Array.isArray(ce))for(let be=0;be<ce.length;be++){let he=ce[be];zh(he,X,N,W),V.add(he)}else zh(ce,X,N,W),V.add(ce)}),S=b.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(v,N,X=null){let V=this.compile(v,N,X);return new Promise(W=>{function ce(){if(V.forEach(function(be){let xe=Ue.get(be).currentProgram;(xe===void 0||xe.isReady())&&V.delete(be)}),V.size===0){W(v);return}setTimeout(ce,10)}Tt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Wl=null;function Uf(v){Wl&&Wl(v)}function Hh(){ki.stop()}function Gh(){ki.start()}let ki=new mf;ki.setAnimationLoop(Uf),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(v){Wl=v,ne.setAnimationLoop(v),v===null?ki.stop():ki.start()},ne.addEventListener("sessionstart",Hh),ne.addEventListener("sessionend",Gh),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(v,N);let X=ne.enabled===!0&&ne.isPresenting===!0,V=P!==null&&(Z===null||X)&&P.begin(E,Z);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),v.isScene===!0&&v.onBeforeRender(E,v,N,Z),S=$.get(v,b.length),S.init(N),S.state.textureUnits=Ve.getTextureUnits(),b.push(S),mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Be.setFromArrayCamera(N):Ze.setFromProjectionMatrix(mt,Tn,N.reversedDepth),cn=this.localClippingEnabled,rt=J.init(this.clippingPlanes,cn),R=le.get(v,_.length),R.init(),_.push(R),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let be=E.xr.getDepthSensingMesh();be!==null&&Xl(be,N,-1/0,E.sortObjects)}Xl(v,N,0,E.sortObjects),R.finish(),k!==null&&k.updateLights(S.state.lightsArray),E.sortObjects===!0&&R.sort(ze,St),tn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,tn&&Se.addToRenderList(R,v),this.info.autoReset===!0&&this.info.reset(),rt===!0&&J.beginShadows();let W=S.state.shadowsArray;if(ae.render(W,v,N),rt===!0&&J.endShadows(),(V&&P.hasRenderPass())===!1){let be=R.opaque,he=R.transmissive;if(S.setupLights(),N.isArrayCamera){let xe=N.cameras;if(he.length>0)for(let Pe=0,ke=xe.length;Pe<ke;Pe++){let Qe=xe[Pe];Wh(be,he,v,Qe)}tn&&Se.render(v);for(let Pe=0,ke=xe.length;Pe<ke;Pe++){let Qe=xe[Pe];Vh(R,v,Qe,Qe.viewport)}}else he.length>0&&Wh(be,he,v,N),tn&&Se.render(v),Vh(R,v,N)}Z!==null&&L===0&&(Ve.updateMultisampleRenderTarget(Z),Ve.updateRenderTargetMipmap(Z)),V&&P.end(E),v.isScene===!0&&v.onAfterRender(E,v,N),ue.resetDefaultState(),q=-1,Q=null,b.pop(),b.length>0?(S=b[b.length-1],Ve.setTextureUnits(S.state.textureUnits),rt===!0&&J.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,k!==null&&k.renderEnd()};function Xl(v,N,X,V){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let be=N.isArrayCamera?Be:Ze;if(!v.frustumCulled||v.intersectsFrustum(be)){V&&It.setFromMatrixPosition(v.matrixWorld).applyMatrix4(mt);let he=ee.update(v),xe=v.material;xe.visible&&R.push(v,he,xe,X,It.z,null,N)}}else if(v.isMesh||v.isLine||v.isPoints){let be=N.isArrayCamera?Be:Ze;if(!v.frustumCulled||v.intersectsFrustum(be)){let he=ee.update(v),xe=v.material;if(V&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),It.copy(v.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),It.copy(he.boundingSphere.center)),It.applyMatrix4(v.matrixWorld).applyMatrix4(mt)),Array.isArray(xe)){let Pe=he.groups;for(let ke=0,Qe=Pe.length;ke<Qe;ke++){let Ee=Pe[ke],je=xe[Ee.materialIndex];je&&je.visible&&R.push(v,he,je,X,It.z,Ee,N)}}else xe.visible&&R.push(v,he,xe,X,It.z,null,N)}}}let ce=v.children;for(let be=0,he=ce.length;be<he;be++)Xl(ce[be],N,X,V)}function Vh(v,N,X,V){let{opaque:W,transmissive:ce,transparent:be}=v;S.setupLightsView(X),rt===!0&&J.setGlobalState(E.clippingPlanes,X),V&&oe.viewport(ge.copy(V)),W.length>0&&sa(W,N,X),ce.length>0&&sa(ce,N,X),be.length>0&&sa(be,N,X),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Wh(v,N,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Ee=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Mn(1,1,{generateMipmaps:!0,type:Ee?zn:pn,minFilter:rs,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let ce=S.state.transmissionRenderTarget[V.id],be=V.viewport||ge;ce.setSize(be.z*E.transmissionResolutionScale,be.w*E.transmissionResolutionScale);let he=E.getRenderTarget(),xe=E.getActiveCubeFace(),Pe=E.getActiveMipmapLevel();E.setRenderTarget(ce),E.getClearColor(K),fe=E.getClearAlpha(),fe<1&&E.setClearColor(16777215,.5),E.clear(),tn&&Se.render(X);let ke=E.toneMapping;E.toneMapping=ei;let Qe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),rt===!0&&J.setGlobalState(E.clippingPlanes,V),sa(v,X,V),Ve.updateMultisampleRenderTarget(ce),Ve.updateRenderTargetMipmap(ce),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let je=0,Pt=N.length;je<Pt;je++){let gt=N[je],{object:dt,geometry:Yt,material:we,group:nn}=gt;if(we.side===Ot&&dt.layers.test(V.layers)){let ot=we.side;we.side=Xt,we.needsUpdate=!0,Xh(dt,X,V,Yt,we,nn),we.side=ot,we.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ve.updateMultisampleRenderTarget(ce),Ve.updateRenderTargetMipmap(ce))}E.setRenderTarget(he,xe,Pe),E.setClearColor(K,fe),Qe!==void 0&&(V.viewport=Qe),E.toneMapping=ke}function sa(v,N,X){let V=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ce=v.length;W<ce;W++){let be=v[W],{object:he,geometry:xe,group:Pe}=be,ke=be.material;ke.allowOverride===!0&&V!==null&&(ke=V),he.layers.test(X.layers)&&Xh(he,N,X,xe,ke,Pe)}}function Xh(v,N,X,V,W,ce){k!==null&&W.isNodeMaterial&&k.setObject(v,W),v.onBeforeRender(E,N,X,V,W,ce),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),W.onBeforeRender(E,N,X,V,v,ce),W.transparent===!0&&W.side===Ot&&W.forceSinglePass===!1?(W.side=Xt,W.needsUpdate=!0,E.renderBufferDirect(X,N,V,W,v,ce),W.side=Qn,W.needsUpdate=!0,E.renderBufferDirect(X,N,V,W,v,ce),W.side=Ot):E.renderBufferDirect(X,N,V,W,v,ce),v.onAfterRender(E,N,X,V,W,ce)}function qh(v){let N=0;for(let X of v)X.texture!==null&&N++;return N}function Ks(v,N,X){N.isScene!==!0&&(N=qt);let V=Ue.get(v),W=S.state.lights,ce=S.state.shadowsArray,be=W.state.version,he=j.getParameters(v,W.state,ce,N,X,S.state.lightProbeGridArray),xe=j.getProgramCacheKey(he),Pe=V.programs;V.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let ke=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;V.envMap=T.get(v.envMap||V.environment,ke),V.envMapRotation=V.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,Pe===void 0&&(v.addEventListener("dispose",$e),Pe=new Map,V.programs=Pe,V.programVariants=new Map);let Qe=Pe.get(xe);if(Qe!==void 0){if(V.currentProgram===Qe&&V.lightsStateVersion===be)return Zh(v,he),Qe}else he.uniforms=j.getUniforms(v),k!==null&&v.isNodeMaterial&&k.build(v,X,he),v.onBeforeCompile(he,E),Qe=j.acquireProgram(he,xe),Pe.set(xe,Qe),V.uniforms=he.uniforms;let Ee=V.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ee.clippingPlanes=J.uniform),Zh(v,he),V.needsLights=kf(v),V.lightsStateVersion=be,V.needsLights&&(Ee.ambientLightColor.value=W.state.ambient,Ee.sunLights.value=W.state.sun,Ee.sunLightShadows.value=W.state.sunShadow,Ee.directionalLights.value=W.state.directional,Ee.directionalLightShadows.value=W.state.directionalShadow,Ee.spotLights.value=W.state.spot,Ee.spotLightShadows.value=W.state.spotShadow,Ee.rectAreaLights.value=W.state.rectArea,Ee.ltc_1.value=W.state.rectAreaLTC1,Ee.ltc_2.value=W.state.rectAreaLTC2,Ee.pointLights.value=W.state.point,Ee.pointLightShadows.value=W.state.pointShadow,Ee.hemisphereLights.value=W.state.hemi,Ee.sunShadowMatrix.value=W.state.sunShadowMatrix,Ee.sunShadowCascade.value=W.state.sunShadowCascade,Ee.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ee.spotLightMatrix.value=W.state.spotLightMatrix,Ee.spotLightMap.value=W.state.spotLightMap,Ee.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=qh(S.state.lightProbeGridArray),V.currentProgram=Qe,V.uniformsList=null,Qe}function Ff(v,N,X,V,W){let ce=Ue.get(v),be=ce.currentProgram.id+","+V+","+W,he=ce.programVariants.get(be);return he===void 0?(he=Ks(v,N,X),ce.programVariants.set(be,he)):(ce.currentProgram=he,ce.uniformsList=null,ce.outputColorSpace=V,ce.toneMapping=W),he}function Yh(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=qs.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function Zh(v,N){let X=Ue.get(v);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Of(v,N,X,V,W){N.isScene!==!0&&(N=qt),Ve.resetTextureUnits();let ce=N.fog,be=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,he=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:et.workingColorSpace,xe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pe=T.get(V.envMap||be,xe),ke=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qe=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ee=!!X.morphAttributes.position,je=!!X.morphAttributes.normal,Pt=!!X.morphAttributes.color,gt=ei;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(gt=E.toneMapping);let dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Yt=dt!==void 0?dt.length:0,we=Ue.get(V),nn=S.state.lights;if(rt===!0&&(cn===!0||v!==Q)){let bt=v===Q&&V.id===q;J.setState(V,v,bt)}let ot=!1,zi=!1;V.version===we.__version?we.needsLights&&we.lightsStateVersion!==nn.state.version||W.isBatchedMesh&&we.batching===!1||!W.isBatchedMesh&&we.batching===!0||W.isBatchedMesh&&we.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&we.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&we.instancing===!1||!W.isInstancedMesh&&we.instancing===!0||W.isSkinnedMesh&&we.skinning===!1||!W.isSkinnedMesh&&we.skinning===!0||W.isInstancedMesh&&we.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&we.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&we.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&we.instancingMorph===!1&&W.morphTexture!==null||we.envMap!==Pe||V.fog===!0&&we.fog!==ce||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==J.numPlanes||we.numIntersection!==J.numIntersection)||we.vertexAlphas!==ke||we.vertexTangents!==Qe||we.morphTargets!==Ee||we.morphNormals!==je||we.morphColors!==Pt||we.morphTargetsCount!==Yt||we.numLightProbeGrids!==qh(S.state.lightProbeGridArray)?ot=!0:(we.outputColorSpace!==he||we.toneMapping!==gt)&&(zi=!0):(ot=!0,we.__version=V.version);let Zt=we.currentProgram;(ot===!0||zi===!0)&&(Zt=zi===!0?Ff(V,N,W,he,gt):Ks(V,N,W),k&&V.isNodeMaterial&&k.onUpdateProgram(V,Zt,we));let ra=!1,yi=!1,Hi=!1,st=Zt.getUniforms(),zt=we.uniforms;if(oe.useProgram(Zt.program)&&(ra=!0,yi=!0,Hi=!0),V.id!==q&&(q=V.id,yi=!0),ra||Q!==v){oe.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),st.setValue(U,"projectionMatrix",v.projectionMatrix),st.setValue(U,"viewMatrix",v.matrixWorldInverse);let Ft=st.map.cameraPosition;Ft!==void 0&&Ft.setValue(U,en.setFromMatrixPosition(v.matrixWorld)),At.logarithmicDepthBuffer&&st.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&st.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,yi=!0,Hi=!0)}if(we.needsLights&&(nn.state.sunShadowMap.length>0&&st.setValue(U,"sunShadowMap",nn.state.sunShadowMap,Ve),nn.state.directionalShadowMap.length>0&&st.setValue(U,"directionalShadowMap",nn.state.directionalShadowMap,Ve),nn.state.spotShadowMap.length>0&&st.setValue(U,"spotShadowMap",nn.state.spotShadowMap,Ve),nn.state.pointShadowMap.length>0&&st.setValue(U,"pointShadowMap",nn.state.pointShadowMap,Ve)),W.isSkinnedMesh){st.setOptional(U,W,"bindMatrix"),st.setOptional(U,W,"bindMatrixInverse");let bt=W.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),st.setValue(U,"boneTexture",bt.boneTexture,Ve))}W.isBatchedMesh&&(st.setOptional(U,W,"batchingTexture"),st.setValue(U,"batchingTexture",W._matricesTexture,Ve),st.setOptional(U,W,"batchingIdTexture"),st.setValue(U,"batchingIdTexture",W._indirectTexture,Ve),st.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&st.setValue(U,"batchingColorTexture",W._colorsTexture,Ve));let Pn=X.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&C.update(W,X,Zt),(yi||we.receiveShadow!==W.receiveShadow)&&(we.receiveShadow=W.receiveShadow,st.setValue(U,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(zt.envMapIntensity.value=N.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=jx()),yi){if(st.setValue(U,"toneMappingExposure",E.toneMappingExposure),we.needsLights&&Bf(zt,Hi),ce&&V.fog===!0&&re.refreshFogUniforms(zt,ce),re.refreshMaterialUniforms(zt,V,de,Ce,S.state.transmissionRenderTarget[v.id]),we.needsLights&&we.numLightProbeGrids>0){let bt=w,Ft=0;for(let Gn of S.state.lightProbeGridArray)Gn.texture!==null&&(bt.textures[Ft]=Gn.texture,bt.min[Ft]=Gn.boundingBox.min,bt.max[Ft]=Gn.boundingBox.max,bt.resolution[Ft]=Gn.resolution,bt.intensity[Ft]=Gn.intensity,Ft++);for(let Gn in bt)bt[Gn].length=Ft;zt.probesSH.value=bt.textures,zt.probesMin.value=bt.min,zt.probesMax.value=bt.max,zt.probesResolution.value=bt.resolution,zt.probesIntensity.value=bt.intensity}qs.upload(U,Yh(we),zt,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qs.upload(U,Yh(we),zt,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&st.setValue(U,"center",W.center),st.setValue(U,"modelViewMatrix",W.modelViewMatrix),st.setValue(U,"normalMatrix",W.normalMatrix),st.setValue(U,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let bt=V.uniformsGroups;for(let Ft=0,Gn=bt.length;Ft<Gn;Ft++){let Jh=bt[Ft];pe.update(Jh,Zt),pe.bind(Jh,Zt)}}return Zt}function Bf(v,N){v.ambientLightColor.needsUpdate=N,v.sunLights.needsUpdate=N,v.sunLightShadows.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function kf(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(v,N,X){let V=Ue.get(v);V.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ue.get(v.texture).__webglTexture=N,Ue.get(v.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let X=Ue.get(v);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(v,N=0,X=0){Z=v,B=N,L=X;let V=null,W=!1,ce=!1;if(v){let he=Ue.get(v);if(he.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(U.FRAMEBUFFER,he.__webglFramebuffer),ge.copy(v.viewport),ye.copy(v.scissor),Ke=v.scissorTest,oe.viewport(ge),oe.scissor(ye),oe.setScissorTest(Ke),q=-1;return}else if(he.__webglFramebuffer===void 0)Ve.setupRenderTarget(v);else if(he.__hasExternalTextures)Ve.rebindTextures(v,Ue.get(v.texture).__webglTexture,Ue.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ke=v.depthTexture;if(he.__boundDepthTexture!==ke){if(ke!==null&&Ue.has(ke)&&(v.width!==ke.image.width||v.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(v)}}let xe=v.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ce=!0);let Pe=Ue.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Pe[N])?V=Pe[N][X]:V=Pe[N],W=!0):v.samples>0&&Ve.useMultisampledRTT(v)===!1?V=Ue.get(v).__webglMultisampledFramebuffer:Array.isArray(Pe)?V=Pe[X]:V=Pe,ge.copy(v.viewport),ye.copy(v.scissor),Ke=v.scissorTest}else ge.copy(Ie).multiplyScalar(de).round(),ye.copy(it).multiplyScalar(de).round(),Ke=ut;if(X!==0&&(V=I),oe.bindFramebuffer(U.FRAMEBUFFER,V)&&oe.drawBuffers(v,V),oe.viewport(ge),oe.scissor(ye),oe.setScissorTest(Ke),W){let he=Ue.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,he.__webglTexture,X)}else if(ce){let he=N;for(let xe=0;xe<v.textures.length;xe++){let Pe=Ue.get(v.textures[xe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xe,Pe.__webglTexture,X,he)}}else if(v!==null&&X!==0){let he=Ue.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,X)}q=-1};function $h(v){let N=Ue.get(v);return(N.__readFormat!==v.format||N.__readType!==v.type)&&(N.__readFormat=v.format,N.__readType=v.type,N.__formatReadable=At.textureFormatReadable(v.format),N.__typeReadable=At.textureTypeReadable(v.type)),N}this.readRenderTargetPixels=function(v,N,X,V,W,ce,be,he=0){if(!(v&&v.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&be!==void 0&&(xe=xe[be]),Array.isArray(xe)&&(xe=xe[0]),xe){let Pe=oe.getBoundFramebuffer(U.READ_FRAMEBUFFER);oe.bindFramebuffer(U.READ_FRAMEBUFFER,xe);try{let ke=v.textures[he],Qe=ke.format,Ee=ke.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+he);let je=$h(ke);if(je.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-V&&X>=0&&X<=v.height-W&&U.readPixels(N,X,V,W,ie.convert(Qe),ie.convert(Ee),ce)}finally{oe.bindFramebuffer(U.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(v,N,X,V,W,ce,be,he=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&be!==void 0&&(xe=xe[be]),Array.isArray(xe)&&(xe=xe[0]),xe)if(N>=0&&N<=v.width-V&&X>=0&&X<=v.height-W){let Pe=oe.getBoundFramebuffer(U.READ_FRAMEBUFFER);oe.bindFramebuffer(U.READ_FRAMEBUFFER,xe);let ke=v.textures[he],Qe=ke.format,Ee=ke.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+he);let je=$h(ke);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),U.readPixels(N,X,V,W,ie.convert(Qe),ie.convert(Ee),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(U.READ_FRAMEBUFFER,Pe);let gt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bd(U,gt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Pt),U.deleteSync(gt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,X=0){let V=Math.pow(2,-X),W=Math.floor(v.image.width*V),ce=Math.floor(v.image.height*V),be=N!==null?N.x:0,he=N!==null?N.y:0;Ve.setTexture2D(v,0),oe.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,be,he,W,ce),oe.unbindTexture()},this.copyTextureToTexture=function(v,N,X=null,V=null,W=0,ce=0){let be,he,xe,Pe,ke,Qe,Ee,je,Pt,gt=v.isCompressedTexture?v.mipmaps[ce]:v.image;if(X!==null)be=X.max.x-X.min.x,he=X.max.y-X.min.y,xe=X.isBox3?X.max.z-X.min.z:1,Pe=X.min.x,ke=X.min.y,Qe=X.isBox3?X.min.z:0;else{let st=Math.pow(2,-W);be=Math.floor(v.width*st),he=Math.floor(v.height*st),v.isDataArrayTexture?xe=gt.depth:v.isData3DTexture?xe=Math.floor(gt.depth*st):xe=1,Pe=0,ke=0,Qe=0}V!==null?(Ee=V.x,je=V.y,Pt=V.z):(Ee=0,je=0,Pt=0);let dt=ie.convert(N.format),Yt=ie.convert(N.type),we;N.isData3DTexture?(Ve.setTexture3D(N,0),we=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ve.setTexture2DArray(N,0),we=U.TEXTURE_2D_ARRAY):(Ve.setTexture2D(N,0),we=U.TEXTURE_2D),oe.activeTexture(U.TEXTURE0),oe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),oe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),oe.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let nn=oe.getParameter(U.UNPACK_ROW_LENGTH),ot=oe.getParameter(U.UNPACK_IMAGE_HEIGHT),zi=oe.getParameter(U.UNPACK_SKIP_PIXELS),Zt=oe.getParameter(U.UNPACK_SKIP_ROWS),ra=oe.getParameter(U.UNPACK_SKIP_IMAGES);oe.pixelStorei(U.UNPACK_ROW_LENGTH,gt.width),oe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt.height),oe.pixelStorei(U.UNPACK_SKIP_PIXELS,Pe),oe.pixelStorei(U.UNPACK_SKIP_ROWS,ke),oe.pixelStorei(U.UNPACK_SKIP_IMAGES,Qe);let yi=v.isDataArrayTexture||v.isData3DTexture,Hi=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let st=Ue.get(v),zt=Ue.get(N),Pn=Ue.get(st.__renderTarget),bt=Ue.get(zt.__renderTarget);oe.bindFramebuffer(U.READ_FRAMEBUFFER,Pn.__webglFramebuffer),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ft=0;Ft<xe;Ft++)yi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(v).__webglTexture,W,Qe+Ft),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(N).__webglTexture,ce,Pt+Ft)),U.blitFramebuffer(Pe,ke,Pe+be,ke+he,Ee,je,Ee+be,je+he,U.DEPTH_BUFFER_BIT,U.NEAREST);oe.bindFramebuffer(U.READ_FRAMEBUFFER,null),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||v.isRenderTargetTexture||Ue.has(v)){let st=Ue.get(v),zt=Ue.get(N);oe.bindFramebuffer(U.READ_FRAMEBUFFER,H),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,D);for(let Pn=0;Pn<xe;Pn++)yi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,st.__webglTexture,W,Qe+Pn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,st.__webglTexture,W),Hi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.__webglTexture,ce,Pt+Pn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zt.__webglTexture,ce),W!==0?U.blitFramebuffer(Pe,ke,Pe+be,ke+he,Ee,je,Ee+be,je+he,U.COLOR_BUFFER_BIT,U.NEAREST):Hi?U.copyTexSubImage3D(we,ce,Ee,je,Pt+Pn,Pe,ke,be,he):U.copyTexSubImage2D(we,ce,Ee,je,Pe,ke,be,he);oe.bindFramebuffer(U.READ_FRAMEBUFFER,null),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Hi?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(we,ce,Ee,je,Pt,be,he,xe,dt,Yt,gt.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(we,ce,Ee,je,Pt,gt.width,gt.height,xe,dt,gt.data):U.texSubImage3D(we,ce,Ee,je,Pt,be,he,xe,dt,Yt,gt):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ce,Ee,je,be,he,dt,Yt,gt.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ce,Ee,je,gt.width,gt.height,dt,gt.data):U.texSubImage2D(U.TEXTURE_2D,ce,Ee,je,be,he,dt,Yt,gt);oe.pixelStorei(U.UNPACK_ROW_LENGTH,nn),oe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ot),oe.pixelStorei(U.UNPACK_SKIP_PIXELS,zi),oe.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),oe.pixelStorei(U.UNPACK_SKIP_IMAGES,ra),ce===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(we),oe.unbindTexture()},this.initRenderTarget=function(v){Ue.get(v).__webglFramebuffer===void 0&&Ve.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ve.setTextureCube(v,0):v.isData3DTexture?Ve.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ve.setTexture2DArray(v,0):Ve.setTexture2D(v,0),oe.unbindTexture()},this.resetState=function(){B=0,L=0,Z=null,oe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var $s=127.5,Fl=new Float32Array(256);for(let s=0;s<256;s++){let e=s/255;Fl[s]=e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Tf(s,e,t,n){let i=s.nx,r=s.ny,a=s.nz,o=s.density,l=s.color,c=e*$t,h=t*$t,d=n*$t,u=Math.min(i-1,c+$t),f=Math.min(r-1,h+$t),p=Math.min(a-1,d+$t),x=c-1,m=h-1,g=d-1,M=u-x,A=f-m,w=p-g,R=new Int32Array(M*A*w).fill(-1),S=[],_=[],b=[],P=[],E=(D,B,L)=>D<0||B<0||L<0||D>=i||B>=r||L>=a?0:o[(L*r+B)*i+D],F=0,k=new Float32Array(8);for(let D=g;D<p;D++)for(let B=m;B<f;B++)for(let L=x;L<u;L++){let Z=0;for(let Be=0;Be<8;Be++){let rt=E(L+(Be&1),B+(Be>>1&1),D+(Be>>2&1));k[Be]=rt,rt>$s&&(Z|=1<<Be)}if(Z===0||Z===255)continue;let q=0,Q=0,ge=0,ye=0;for(let Be=0;Be<8;Be++)for(let rt of[Be|1,Be|2,Be|4]){if(rt===Be)continue;let cn=Z>>Be&1,mt=Z>>rt&1;if(cn===mt)continue;let en=($s-k[Be])/(k[rt]-k[Be]),It=Be&1,qt=Be>>1&1,tn=Be>>2&1,hn=rt&1,U=rt>>1&1,un=rt>>2&1;q+=It+(hn-It)*en,Q+=qt+(U-qt)*en,ge+=tn+(un-tn)*en,ye++}let Ke=(L+q/ye)*Ae,K=(B+Q/ye)*Ae,fe=(D+ge/ye)*Ae;S.push(Ke,K,fe);let Me=E(L+1,B,D)-E(L,B,D)+E(L+1,B+1,D)-E(L,B+1,D)+E(L+1,B,D+1)-E(L,B,D+1)+E(L+1,B+1,D+1)-E(L,B+1,D+1),Ce=E(L,B+1,D)-E(L,B,D)+E(L+1,B+1,D)-E(L+1,B,D)+E(L,B+1,D+1)-E(L,B,D+1)+E(L+1,B+1,D+1)-E(L+1,B,D+1),de=E(L,B,D+1)-E(L,B,D)+E(L+1,B,D+1)-E(L+1,B,D)+E(L,B+1,D+1)-E(L,B+1,D)+E(L+1,B+1,D+1)-E(L+1,B+1,D),ze=Math.sqrt(Me*Me+Ce*Ce+de*de)||1;_.push(-Me/ze,-Ce/ze,-de/ze);let St=0,Ie=-1;for(let Be=0;Be<8;Be++)k[Be]>Ie&&(Ie=k[Be],St=Be);let it=L+(St&1),ut=B+(St>>1&1),Ze=D+(St>>2&1);if(it>=0&&ut>=0&&Ze>=0&&it<i&&ut<r&&Ze<a){let Be=((Ze*r+ut)*i+it)*3;b.push(Fl[l[Be]],Fl[l[Be+1]],Fl[l[Be+2]])}else b.push(.2,.2,.2);R[((D-g)*A+(B-m))*M+(L-x)]=F++}let I=(D,B,L)=>D<x||B<m||L<g||D>=u||B>=f||L>=p?-1:R[((L-g)*A+(B-m))*M+(D-x)],H=(D,B,L,Z,q)=>{D<0||B<0||L<0||Z<0||(q?P.push(D,L,B,D,Z,L):P.push(D,B,L,D,L,Z))};for(let D=d;D<p;D++)for(let B=h;B<f;B++)for(let L=c;L<u;L++){let Z=E(L,B,D)>$s;E(L+1,B,D)>$s!==Z&&B>0&&D>0&&H(I(L,B-1,D-1),I(L,B,D-1),I(L,B,D),I(L,B-1,D),!Z),E(L,B+1,D)>$s!==Z&&L>0&&D>0&&H(I(L-1,B,D-1),I(L-1,B,D),I(L,B,D),I(L,B,D-1),!Z),E(L,B,D+1)>$s!==Z&&L>0&&B>0&&H(I(L-1,B-1,D),I(L,B-1,D),I(L,B,D),I(L-1,B,D),!Z)}return{position:new Float32Array(S),normal:new Float32Array(_),color:new Float32Array(b),index:F>65535?new Uint32Array(P):new Uint16Array(P)}}var Qx=s=>new Re().setRGB(s.r,s.g,s.b,_t),Bi=(s,e={})=>new gi({color:s,...e});function Ih(s,e,t,n=1.12){let i=new Nt;i.add(new Le(s,e));let r=new Le(s,t);return r.scale.setScalar(n),i.add(r),i}function Af(s,e){let t=new Nt,n=Qx(e),i=Bi(n),r=new ct({color:n.clone().lerp(new Re(1,1,1),s===0?.35:.2),side:Xt}),a=Bi(n.clone().multiplyScalar(.55)),o=new Nt;if(s===0){for(let m of[-3.2,3.2]){let g=new Le(new jt(3.6,5,4.5),a);g.position.set(m,2.5,0),t.add(g)}let l=Ih(new Dr(5.2,4,4,10),i,r);l.position.y=9.5,t.add(l);let c=new Le(new jt(7,8,3.5),a);c.position.set(0,10,-5.5),t.add(c);let h=Ih(new Wt(6.2,16,12),i,r,1.08);h.position.y=18,t.add(h);let d=new Le(new Wt(4.6,16,12,-Math.PI*.4,Math.PI*.8,Math.PI*.25,Math.PI*.45),new Ur({color:1713728,specular:10476799,shininess:80}));d.position.set(0,18,2.2),t.add(d);let u=new Le(new Wt(.9,8,6),new ct({color:11793151}));u.position.set(1.6,19.6,6.4),t.add(u);let f=new Le(new Sn(.35,.35,6),r.clone());f.material.side=Qn,f.position.set(0,26,0),t.add(f);let p=new Le(new Wt(1.3,8,6),new ct({color:n.clone().lerp(new Re(1,1,1),.6)}));p.position.set(0,29.5,0),t.add(p),o.position.set(0,10,0);let x=new Le(new Sn(1.4,1.7,16,8),Bi(14277094));x.rotation.x=Math.PI/2,x.position.z=8,o.add(x)}else{let l=Bi(3356746);for(let f of[-6,6]){let p=new Le(new jt(4,5,17),Bi(2039590));p.position.set(f,2.5,0),t.add(p);for(let x of[-5.5,0,5.5]){let m=new Le(new Sn(2,2,4.4,10),Bi(7566208));m.rotation.z=Math.PI/2,m.position.set(f,2.5,x),t.add(m)}}let c=Ih(new jt(14,13,13),l,r,1.1);c.position.y=12,t.add(c);let h=new Le(new jt(11,3.5,1.2),new ct({color:n}));h.position.set(0,14.5,6.8),t.add(h);let d=new Le(new Wt(1.3,8,6),new ct({color:16777215}));d.position.set(2,14.5,7.4),d.name="eye",t.add(d);for(let f of[-4.5,4.5]){let p=new Le(new Sn(.35,.35,6),new ct({color:r.color}));p.position.set(f*1.1,21.5,0),p.rotation.z=f>0?-.2:.2,t.add(p);let x=new Le(new jt(2.6,2.6,2.6),new ct({color:n}));x.position.set(f*1.3,24.5,0),t.add(x)}o.position.set(0,11,0);let u=new Le(new Sn(1.5,1.8,16,8),Bi(11778246));u.rotation.x=Math.PI/2,u.position.z=9,o.add(u)}return t.add(o),{root:t,barrel:o,edgeMat:r,suitMat:i}}function Rf(){let s=new Nt,e=Bi(7566207),t=new Le(new jt(6,16,4),e);t.position.y=8;let n=new Le(new jt(14,3.5,4),e);return n.position.y=11,s.add(t,n),s}function ey(s){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=s==="buff"?"#6b409e":s==="warp"?"#1a7380":"#8c6b40",i=s==="buff"?"#d9b3ff":s==="warp"?"#80fff2":"#f2cc73";t.fillStyle=n,t.fillRect(0,0,64,64),t.strokeStyle=i,t.lineWidth=6,t.strokeRect(3,3,58,58),t.fillStyle=s==="buff"?"#ffd9ff":"#ffffb3",t.font="700 40px sans-serif",t.textAlign="center",t.textBaseline="middle",s==="warp"?(t.strokeStyle="#b3ffff",t.lineWidth=5,t.beginPath(),t.arc(32,32,16,0,Math.PI*1.5),t.stroke(),t.beginPath(),t.arc(32,32,6,Math.PI,Math.PI*2.2),t.stroke()):(t.lineWidth=4,t.beginPath(),t.moveTo(6,32),t.lineTo(58,32),t.strokeStyle=i,t.stroke(),t.fillText(s==="buff"?"+":"?",32,34));let r=new Qi(e);return r.colorSpace=_t,r}var Lh={};function Cf(s){Lh[s]||(Lh[s]=ey(s));let e=new Nt,t=new Le(new jt(22,22,22),new gi({map:Lh[s]}));t.position.y=11,e.add(t);let n=new Nt,i=new Le(new Wt(24,14,6,0,Math.PI*2,0,Math.PI/2),new gi({color:16751181,side:Ot}));i.scale.y=.55,i.position.y=40,n.add(i);let r=[];for(let a=0;a<6;a++){let o=a/6*Math.PI*2;r.push(new O(Math.cos(o)*22,40,Math.sin(o)*22),new O(Math.cos(o)*8,22,Math.sin(o)*8))}return n.add(new Cr(new yt().setFromPoints(r),new pi({color:16777215,transparent:!0,opacity:.6}))),e.add(n),{root:e,chute:n,box:t}}var na=s=>new Re().setRGB(s.r,s.g,s.b,_t),Ht=s=>new O(s.x,s.y,s.z);function ty(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new Qi(s);return n.colorSpace=_t,n}var Ol=class{constructor(e,t){this.canvas=e,this.renderer=new Dl({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=_t,this.renderer.setClearColor(new Re().setRGB(.015,.015,.045,_t),1),this.camera=new an(55,16/9,1,4e4),this.text=t,this.ctx=t.getContext("2d"),this.glow=ty(),this.time=0,this.dpr=1,this.size={w:1,h:1},this.uiScale=1,this.fontFamily="OrbitUI, OrbitJA, OrbitZH, sans-serif",this.scene=null}resize(e,t,n,i){this.dpr=n,this.size={w:e,h:t},this.uiScale=i,this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.text.width=Math.round(e*n),this.text.height=Math.round(t*n)}_newScene(){this.scene&&this._dispose(this.scene),this.scene=new Er,this.chunks=new Map,this.unitObjs=new Map,this.crateObjs=new Map,this.shellObjs=new Map,this.fxObjs=new Map}_dispose(e){e.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>n.dispose())})}_sky(e,t){let n=new Nt,i=e.stars.length,r=9e3,a=new Float32Array(i*3),o=new Float32Array(i*3);e.stars.forEach((u,f)=>{a[f*3]=u[0].x*r,a[f*3+1]=u[0].y*r,a[f*3+2]=u[0].z*r,o[f*3]=u[1],o[f*3+1]=u[2],o[f*3+2]=f});let l=new yt;l.setAttribute("position",new Rt(a,3)),l.setAttribute("star",new Rt(o,3)),this.starMat=new bn({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},px:{value:1}},vertexShader:`attribute vec3 star; uniform float time; uniform float px; varying float vA;
        void main() { vA = star.y * (0.75 + 0.25 * sin(time * 2.0 + star.z));
          gl_PointSize = (star.x * 1.6 + 1.0) * px; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying float vA; void main() { float r = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(1.0, 1.0, 1.0, vA * smoothstep(0.5, 0.2, r)); }`});let c=new ji(l,this.starMat);c.frustumCulled=!1,n.add(c);for(let u of e.nebulae){let f=new fi({map:this.glow,color:na(u[2]),transparent:!0,opacity:.32,depthWrite:!1,blending:Bn}),p=new Ii(f);p.position.copy(Ht(u[0].mul(8e3)));let x=8e3*Math.tan(u[1]*Math.PI/180)*2;p.scale.set(x,x,1),n.add(p)}let h=new Ii(new fi({map:this.glow,color:new Re().setRGB(1,.85,.55,_t),transparent:!0,depthWrite:!1,blending:Bn}));h.position.copy(Ht(t.mul(8500))),h.scale.set(2600,2600,1),n.add(h);let d=new Ii(new fi({map:this.glow,color:16777215,transparent:!0,depthWrite:!1}));return d.position.copy(h.position),d.scale.set(700,700,1),n.add(d),n.renderOrder=-10,n.traverse(u=>{u.renderOrder=-10}),n}_abyss(e,t){let i=new Wt(3e4,128,64),r=new bn({uniforms:{time:{value:0},top:{value:new O(e.x,t,e.z)}},vertexShader:`varying vec3 vW; varying vec3 vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float time; uniform vec3 top; varying vec3 vW; varying vec3 vN;
        vec3 band(float t) {
          vec3 a = vec3(0.55, 0.2, 0.45), b = vec3(0.75, 0.3, 0.4), c = vec3(0.9, 0.45, 0.35), d = vec3(0.65, 0.22, 0.4), e = vec3(0.45, 0.12, 0.35);
          t = fract(t) * 5.0;
          if (t < 1.0) return mix(a, b, t); if (t < 2.0) return mix(b, c, t - 1.0); if (t < 3.0) return mix(c, d, t - 2.0);
          if (t < 4.0) return mix(d, e, t - 3.0); return mix(e, a, t - 4.0); }
        void main() {
          vec2 q = vW.xz - top.xz; float r = length(q); float ang = atan(q.y, q.x);
          float swirl = sin(ang * 6.0 + r * 0.004 - time * 0.15) * 0.35 + sin(r * 0.011 + time * 0.3) * 0.15;
          vec3 col = band(r / 900.0 + swirl * 0.5);
          col = mix(col, vec3(1.0, 0.75, 0.6), 0.12 * smoothstep(0.6, 1.0, sin(r * 0.05 + ang * 3.0 + time)));
          gl_FragColor = vec4(pow(col, vec3(2.2)), 1.0); }`}),a=new Le(i,r);return a.position.set(e.x,t-3e4,e.z),this.abyssMat=r,a}setWorld(e){this._newScene();let t=this.scene;this.match=e;let n=e.stars,i=n.sun;this.sky=this._sky(n,i),t.add(this.sky),t.add(new Br(new Re().setRGB(.6,.65,.9,_t),new Re().setRGB(.25,.12,.2,_t),1.1));let r=new Hr(new Re().setRGB(1,.92,.8,_t),2.2);r.position.copy(Ht(i.mul(1e3))),t.add(r),t.add(r.target),this.abyssMat=null;let a=e.world_size;this.overview={center:new ve(a.x/2,a.y/2,a.z/2),radius:Math.max(a.x,a.y,a.z)*.6},n.abyss&&t.add(this._abyss(new ve(a.x/2,0,a.z/2),n.abyss_y-35)),this.terrainMat=new gi({vertexColors:!0}),this.terrain=e.terrain;let o=this.terrain;for(let x=0;x<o.chunksZ;x++)for(let m=0;m<o.chunksY;m++)for(let g=0;g<o.chunksX;g++)this._remesh(g,m,x);o.dirty.clear(),this.terrainVersion=o.version,this.guide=new ji(new yt,new Ki({size:5,map:this.glow,transparent:!0,depthWrite:!1,vertexColors:!0,sizeAttenuation:!0})),this.guide.geometry.setAttribute("position",new Rt(new Float32Array(3*2e3),3)),this.guide.geometry.setAttribute("color",new Rt(new Float32Array(3*2e3),3)),this.guide.frustumCulled=!1,t.add(this.guide),this.guideEnd=new Le(new ns(7,.9,6,24),new ct({transparent:!0,opacity:.6})),t.add(this.guideEnd);let l=this.landing=new Nt,c=(x,m)=>(x.depthTest=!1,x.depthWrite=!1,x.transparent=!0,m),h=new ct({side:Ot});this.landRing=new Le(new ts(.86,1,64),h),this.landRing.renderOrder=c(h,9);let d=new ct({color:0,side:Ot,opacity:.55});this.landEdge=new Le(new ts(1,1.08,64),d),this.landEdge.renderOrder=c(d,8);let u=new ct({side:Ot,opacity:.25});this.landDisc=new Le(new es(1,48),u),this.landDisc.renderOrder=c(u,8);let f=new ct({color:16777215,side:Ot});this.landDot=new Le(new es(3,20),f),this.landDot.renderOrder=c(f,10);for(let x of[this.landRing,this.landEdge,this.landDisc,this.landDot])x.rotation.x=-Math.PI/2,l.add(x);let p=new ct({opacity:.35,blending:Bn});this.landBeam=new Le(new Sn(1.6,1.6,1,10,1,!0),p),this.landBeam.renderOrder=c(p,8),l.add(this.landBeam),l.visible=!1,t.add(l),this.fan=new Ji(new yt,new pi({color:16777215,transparent:!0,opacity:.35,depthTest:!1})),this.fan.geometry.setAttribute("position",new Rt(new Float32Array(120),3)),this.fan.frustumCulled=!1,this.fan.renderOrder=5,t.add(this.fan),this.chargeDots=[];for(let x=0;x<6;x++){let m=new Le(new Wt(1.6,8,6),new ct({color:16777215,transparent:!0,opacity:.8-x*.1,depthTest:!1}));m.renderOrder=6,t.add(m),this.chargeDots.push(m)}}_remesh(e,t,n){let i=this.terrain.chunkKey(e,t,n),r=this.chunks.get(i),a=Tf(this.terrain,e,t,n);if(!a.index.length){r&&(this.scene.remove(r),r.geometry.dispose(),this.chunks.delete(i));return}let o=new yt;if(o.setAttribute("position",new Rt(a.position,3)),o.setAttribute("normal",new Rt(a.normal,3)),o.setAttribute("color",new Rt(a.color,3)),o.setIndex(new Rt(a.index,1)),o.computeBoundingSphere(),r){r.geometry.dispose(),r.geometry=o;return}let l=new Le(o,this.terrainMat);this.scene.add(l),this.chunks.set(i,l)}_syncTerrain(){let e=this.terrain;if(!e)return;if(e.version!==this.terrainVersion){for(let i of this.chunks.values())this.scene.remove(i),i.geometry.dispose();this.chunks.clear();for(let i=0;i<e.chunksZ;i++)for(let r=0;r<e.chunksY;r++)for(let a=0;a<e.chunksX;a++)this._remesh(a,r,i);this.terrainVersion=e.version,e.dirty.clear();return}if(!e.dirty.size)return;let t=e.chunksX,n=e.chunksY;for(let i of e.dirty)this._remesh(i%t,Math.floor(i/t)%n,Math.floor(i/(t*n)));e.dirty.clear()}_orient(e,t,n,i){let r=Ht(n).normalize(),a=Ht(i).normalize(),o=new O().crossVectors(r,a).normalize(),l=new O().crossVectors(o,r);e.matrix.makeBasis(o,r,l),e.matrix.setPosition(t.x,t.y,t.z),e.matrixAutoUpdate=!1,e.matrixWorldNeedsUpdate=!0}_syncUnits(e,t){for(let r of e.units){let a=this.unitObjs.get(r);if(!a){let l=Af(r.team,r.suit),c=new Le(new es(9,20),new ct({color:0,transparent:!0,opacity:.35,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.6,l.root.add(c);let h=Rf();h.visible=!1;let d=new Le(new Wt(20,20,14),new ct({color:8444415,transparent:!0,opacity:.16,depthWrite:!1}));d.position.y=11,l.root.add(d);let u=new Le(new ns(16,.8,6,28),new ct({color:8441087,transparent:!0,opacity:.9}));u.rotation.x=Math.PI/2,u.position.y=9;let f=u.clone();f.scale.setScalar(1.4),l.root.add(u,f);let p=na(r.color),x=new Le(new ts(11,14.5,32),new ct({color:p,transparent:!0,opacity:.85,depthWrite:!1,side:Ot}));x.rotation.x=-Math.PI/2,x.position.y=.9,l.root.add(x);let m=null;if(r.team===e.local_team&&!e.autoplay){m=new Nt;let g=new ct({color:p,depthTest:!1,transparent:!0,opacity:.95}),M=new Le(new Hs(5,9,4),g);M.rotation.x=Math.PI;let A=new Le(new Hs(6.6,11.5,4),new ct({color:0,depthTest:!1,transparent:!0,opacity:.7}));A.rotation.x=Math.PI,A.renderOrder=7,M.renderOrder=8,m.add(A,M),this.scene.add(m)}this.scene.add(l.root,h),a={...l,grave:h,barrier:d,net:u,net2:f,ring:x,mine:m,bob:Math.random()*3},this.unitObjs.set(r,a)}if(a.bob+=t,a.root.visible=r.alive,a.mine&&(a.mine.visible=r.alive&&!(r.is_active&&e.aim_guide.charging),r.alive)){let l=this.camera.position.distanceTo(Ht(r.position)),c=Math.min(4,Math.max(1,l/300));a.mine.position.copy(Ht(r.position.add(r.up.mul(46+7*c+Math.sin(a.bob*3)*2.5)))),a.mine.quaternion.setFromUnitVectors(new O(0,1,0),Ht(r.up)),a.mine.rotateY(a.bob*1.5),a.mine.scale.setScalar(c)}if(a.grave.visible=!r.alive&&r.position.y>e.abyss_y&&!r.fell_into_core&&e.physics.bounds.has(r.position),!r.alive){this._orient(a.grave,r.position,r.up,r.facing);continue}this._orient(a.root,r.position,r.up,r.facing),a.barrel.rotation.x=-r.pitch*Math.PI/180,a.barrier.visible=r.barrier,a.barrier.material.opacity=.12+.06*Math.sin(a.bob*3),a.net.visible=r.rooted_turns>0,a.net2.visible=r.rooted_turns>0&&r.skip_next,a.net.rotation.z=a.bob;let o=a.root.getObjectByName("eye");o&&(o.visible=a.bob%3>.12)}let n=e.active_unit,i=n&&n.alive&&n.is_active&&e.phase===0;this.fan.visible=!!i;for(let r of this.chargeDots)r.visible=!!i;if(i){let r=n.position.add(n.up.mul(10)),a=this.fan.geometry.attributes.position.array,o=n.aim_range.x,l=n.aim_range.y,c=0,h=f=>{a[c*3]=f.x,a[c*3+1]=f.y,a[c*3+2]=f.z,c++};h(r);for(let f=0;f<=30;f++)h(r.add(n.dirFor(n.facing,o+(l-o)*f/30).mul(30)));h(r),this.fan.geometry.setDrawRange(0,c),this.fan.geometry.attributes.position.needsUpdate=!0;let d=n.aimDir(),u=30+n.charge*70;this.chargeDots.forEach((f,p)=>f.position.copy(Ht(r.add(d.mul(16+u*p/6)))))}}_syncCrates(e){let t=new Set;for(let n of e.crates){t.add(n);let i=this.crateObjs.get(n);i||(i=Cf(n.kind),i.t=Math.random()*6,this.scene.add(i.root),this.crateObjs.set(n,i)),i.t+=1/60;let r=e.physics.upAt(n.position),a=new ve(1,0,0).onPlane(r);this._orient(i.root,n.position,r,a.rotatedAround(r,i.t*.4)),i.chute.visible=!n.landed,i.chute.rotation.z=Math.sin(i.t*2)*.12}for(let[n,i]of this.crateObjs)t.has(n)||(this.scene.remove(i.root),this.crateObjs.delete(n))}_syncShells(e){let t=new Set;for(let n of e.projectiles){t.add(n);let i=this.shellObjs.get(n),r=na(lt(n.weapon_id).color);if(!i){let h=new Le(new Wt(3.5,10,8),new ct({color:r.clone().lerp(new Re(1,1,1),.4)})),d=new Ii(new fi({map:this.glow,color:r,transparent:!0,opacity:.8,depthWrite:!1,blending:Bn}));d.scale.set(26,26,1),h.add(d);let u=new yt;u.setAttribute("position",new Rt(new Float32Array(120),3)),u.setAttribute("color",new Rt(new Float32Array(160),4));let f=new Ji(u,new pi({vertexColors:!0,transparent:!0,depthWrite:!1}));f.frustumCulled=!1,this.scene.add(h,f),i={core:h,trail:f,col:r},this.shellObjs.set(n,i)}i.core.position.copy(Ht(n.position));let a=i.trail.geometry.attributes.position.array,o=i.trail.geometry.attributes.color.array,l=n.trail,c=l.length;for(let h=0;h<c;h++)a[h*3]=l[h].x,a[h*3+1]=l[h].y,a[h*3+2]=l[h].z,o[h*4]=i.col.r,o[h*4+1]=i.col.g,o[h*4+2]=i.col.b,o[h*4+3]=h/c*.8;i.trail.geometry.setDrawRange(0,c),i.trail.geometry.attributes.position.needsUpdate=!0,i.trail.geometry.attributes.color.needsUpdate=!0}for(let[n,i]of this.shellObjs)t.has(n)||(this.scene.remove(i.core,i.trail),this._dispose(i.core),this._dispose(i.trail),this.shellObjs.delete(n))}_syncFx(e,t){for(let n of e.fx){n.life+=t,n.life>=n.duration&&(n.done=!0);let i=this.fxObjs.get(n);if(n.kind!=="text"){if(!i&&!n.done){let r=na(n.color);if(n.kind==="explosion"){let a=new Le(new Wt(1,20,14),new ct({color:new Re().setRGB(1,.95,.8,_t),transparent:!0,depthWrite:!1,blending:Bn})),o=new Le(new Wt(1,20,14),new ct({color:r,transparent:!0,depthWrite:!1,wireframe:!0})),l=new Float32Array(42),c=[];for(let f=0;f<14;f++){let p=new O(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(60+Math.random()*160);c.push(p)}let h=new yt;h.setAttribute("position",new Rt(l,3));let d=new ji(h,new Ki({color:r.clone().lerp(new Re(1,1,1),.3),size:4,map:this.glow,transparent:!0,depthWrite:!1,blending:Bn}));d.frustumCulled=!1;let u=new Nt;u.add(a,o,d),u.position.copy(Ht(n.position)),i={g:u,flash:a,shell:o,sparks:d,vel:c,sp:l}}else{let a=Ht(n.axis).normalize(),o=new Nt;o.position.copy(Ht(n.position)),o.quaternion.setFromUnitVectors(new O(0,1,0),a);let l=[];for(let h=0;h<4;h++){let d=new Le(new Sn(1,1,3e3,24,1,!0),new ct({color:r.clone().lerp(new Re(1,1,1),h*.2),transparent:!0,depthWrite:!1,side:Ot,blending:Bn}));d.position.y=1500,o.add(d),l.push(d)}let c=new Le(new ns(1,.02,6,48),new ct({color:r,transparent:!0,opacity:.7}));c.rotation.x=Math.PI/2,o.add(c),i={g:o,cyl:l,ring:c}}this.scene.add(i.g),this.fxObjs.set(n,i)}if(i)if(n.kind==="explosion"){let r=Math.min(1,n.life/n.duration),a=Math.max(4,n.radius);i.flash.scale.setScalar(a*(.4+r*.8)),i.flash.material.opacity=(1-r)*.8,i.shell.scale.setScalar(a*(.6+r)),i.shell.material.opacity=(1-r)*.6;for(let o=0;o<14;o++){let l=i.vel[o];i.sp[o*3]+=l.x*t,i.sp[o*3+1]+=l.y*t,i.sp[o*3+2]+=l.z*t,l.multiplyScalar(.95)}i.sparks.geometry.attributes.position.needsUpdate=!0,i.sparks.material.opacity=1-r}else{let r=n.width;if(n.life<n.delay){let a=n.life/n.delay,o=.5+.5*Math.sin(n.life*40);i.cyl.forEach((l,c)=>{l.visible=c===3,l.scale.set(2,1,2),l.material.opacity=.4+.4*o}),i.ring.scale.setScalar(r*(1-.5*a)),i.ring.visible=!0}else{let a=1-(n.life-n.delay)/(n.duration-n.delay);i.ring.visible=!1,i.cyl.forEach((o,l)=>{o.visible=!0;let c=r*(1-l*.22);o.scale.set(c,1,c),o.material.opacity=a*(.18+l*.15)})}}}}for(let[n,i]of this.fxObjs)n.done&&(this.scene.remove(i.g),this._dispose(i.g),this.fxObjs.delete(n));e.fx=e.fx.filter(n=>!n.done)}_syncGuide(e){let t=e.aim_guide.points,n=Math.min(t.length,2e3),i=this.guide.geometry,r=i.attributes.position.array,a=i.attributes.color.array,o=na(e.aim_guide.color);for(let h=0;h<n;h++){r[h*3]=t[h].x,r[h*3+1]=t[h].y,r[h*3+2]=t[h].z;let d=1-h/Math.max(n,1)*.7;a[h*3]=o.r*d,a[h*3+1]=o.g*d,a[h*3+2]=o.b*d}if(i.setDrawRange(0,n),i.attributes.position.needsUpdate=!0,i.attributes.color.needsUpdate=!0,this.guideEnd.visible=n>1,n>1){let h=t[n-1];this.guideEnd.position.copy(Ht(h));let d=e.physics.upAt(h);this.guideEnd.quaternion.setFromUnitVectors(new O(0,0,1),Ht(d)),this.guideEnd.material.color.copy(o)}let l=e.aim_guide,c=l.landing;if(this.landing.visible=!!c&&!l.miss,c&&!l.miss){this.guideEnd.visible=!1;let h=e.physics.upAt(c);this.landing.position.copy(Ht(c.add(h.mul(1.5)))),this.landing.quaternion.setFromUnitVectors(new O(0,1,0),Ht(h));let d=.5+.5*Math.sin(this.time*(l.charging?9:4)),u=Math.max(14,l.radius),f=o.clone().lerp(new Re(1,1,1),.35);this.landRing.scale.setScalar(u),this.landEdge.scale.setScalar(u),this.landDisc.scale.setScalar(u*(.35+.65*d)),this.landRing.material.color.copy(f),this.landRing.material.opacity=l.charging?.95:.6,this.landDisc.material.color.copy(f),this.landDisc.material.opacity=(l.charging?.35:.18)*(1-.5*d);let p=this.camera.position.distanceTo(this.landing.position);this.landDot.scale.setScalar(Math.max(1,p/350));let x=l.charging?160:90;this.landBeam.scale.set(Math.max(1,p/400),x,Math.max(1,p/400)),this.landBeam.position.y=x/2,this.landBeam.material.color.copy(f),this.landBeam.material.opacity=l.charging?.45:.22}}setMenu(){this._newScene(),this.match=null;let e=new ps;e.generate(new Vn(Math.random()*4294967296>>>0)),this.sky=this._sky(e,e.sun),this.scene.add(this.sky),this.scene.add(this._abyss(new ve(0,0,0),-1400)),this.menuAngle=0}renderMenu(e){if(!this.scene)return;this.time+=e,this.menuAngle+=e*.03;let t=this.camera;t.up.set(0,1,0),t.position.set(0,0,0),t.lookAt(Math.cos(this.menuAngle)*100,-22,Math.sin(this.menuAngle)*100),this.sky.position.copy(t.position),this.starMat.uniforms.time.value=this.time,this.starMat.uniforms.px.value=this.dpr,this.abyssMat&&(this.abyssMat.uniforms.time.value=this.time),this.renderer.render(this.scene,t),this._overlay(null)}render(e,t,n){this.time+=e,this.scene&&(t&&(this._syncTerrain(),this._syncUnits(t,e),this._syncCrates(t),this._syncShells(t),this._syncFx(t,e),this._syncGuide(t)),n&&n.update(e),this.sky.position.copy(this.camera.position),this.starMat.uniforms.time.value=this.time,this.starMat.uniforms.px.value=this.dpr,this.abyssMat&&(this.abyssMat.uniforms.time.value=this.time),this.renderer.render(this.scene,this.camera),this._overlay(t))}_project(e){let t=Ht(e).project(this.camera);return t.z>1||t.z<-1?null:{x:(t.x+1)/2*this.size.w*this.dpr,y:(1-t.y)/2*this.size.h*this.dpr}}_overlay(e){let t=this.ctx;if(t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,this.text.width,this.text.height),!e)return;let n=this.uiScale*this.dpr;t.textAlign="center",t.lineJoin="round";let i=(o,l,c,h,d,u=!0)=>{t.font=`600 ${h*n}px ${this.fontFamily}`,u&&(t.strokeStyle=`rgba(0,0,0,${.75*d.a})`,t.lineWidth=3*n,t.strokeText(c,o,l)),t.fillStyle=d.css(),t.fillText(c,o,l)},r=(o,l,c,h,d)=>{t.fillStyle=d.css(),t.fillRect(o,l,c,h)},a=e.aim_guide.landing;if(a){let o=this._project(a),l=!1;if(o){let c=this.text.width,h=this.text.height,d=40*n,u=Math.min(Math.max(o.x,d),c-d),f=Math.min(Math.max(o.y,d+60*n),h-d-150*n);if(u!==o.x||f!==o.y){l=!0;let p=Math.atan2(o.y-f,o.x-u);o={x:u,y:f},t.fillStyle=(e.aim_guide.miss?new se(1,.35,.3):e.aim_guide.color.lightened(.35)).css(),t.beginPath(),t.moveTo(u+Math.cos(p)*34*n,f+Math.sin(p)*34*n),t.lineTo(u+Math.cos(p+.5)*22*n,f+Math.sin(p+.5)*22*n),t.lineTo(u+Math.cos(p-.5)*22*n,f+Math.sin(p-.5)*22*n),t.fill()}}if(o){let c=e.aim_guide.miss,h=c?new se(1,.35,.3):e.aim_guide.color.lightened(.35),d=e.aim_guide.charging,u=(d?18:13)*n*(1+.12*Math.sin(this.time*9));if(t.lineWidth=5*n,t.strokeStyle="rgba(0,0,0,0.6)",t.beginPath(),t.arc(o.x,o.y,u,0,Math.PI*2),t.stroke(),t.lineWidth=2.5*n,t.strokeStyle=h.css(d?1:.7),t.beginPath(),t.arc(o.x,o.y,u,0,Math.PI*2),t.stroke(),c)for(let[f,p]of[[1,1],[1,-1]])t.beginPath(),t.moveTo(o.x-f*u*.6,o.y-p*u*.6),t.lineTo(o.x+f*u*.6,o.y+p*u*.6),t.stroke();else for(let[f,p]of[[1,0],[-1,0],[0,1],[0,-1]])t.beginPath(),t.moveTo(o.x+f*u*.45,o.y+p*u*.45),t.lineTo(o.x+f*u*1.5,o.y+p*u*1.5),t.stroke()}}for(let o of e.units){if(!o.alive)continue;let l=this._project(o.position.add(o.up.mul(38)));if(!l)continue;let c=44*n,h=6*n,d=l.x-c/2,u=l.y;r(d,u,c,h,new se(0,0,0,.65)),r(d,u,c*o.hp/o.MAX_HP,h,o.suit),t.strokeStyle="rgba(255,255,255,0.4)",t.lineWidth=n,t.strokeRect(d,u,c,h);let f=o.team===e.local_team&&!e.autoplay;i(l.x,u-4*n,o.unit_name,f?14:12,f?o.color:new se(1,1,1,.92));let p=d-7*n,x=g=>{t.fillStyle=g.css(),t.beginPath(),t.arc(p,u+h/2,3.8*n,0,Math.PI*2),t.fill(),p-=10*n};o.poison_turns>0&&x(new se(.4,1,.35)),Object.keys(o.buffs).length&&x(new se(1,.8,.25));let m=u+h/2;if(o.power_bonus>.001?(t.fillStyle=xn.fire.color.css(),t.beginPath(),t.moveTo(p,m-5*n),t.lineTo(p-4.5*n,m+2.5*n),t.lineTo(p+4.5*n,m+2.5*n),t.fill(),p-=11*n):o.power_bonus<-.001&&(t.fillStyle=xn.water.color.css(),t.beginPath(),t.moveTo(p,m+5*n),t.lineTo(p-4.5*n,m-2.5*n),t.lineTo(p+4.5*n,m-2.5*n),t.fill(),p-=11*n),o.bloom_next&&(t.fillStyle=xn.wood.color.css(),t.fillRect(p-4*n,m-1.25*n,8*n,2.5*n),t.fillRect(p-1.25*n,m-4*n,2.5*n,8*n)),o.order_num>0){let g=o.order_done&&!o.is_active?.35:1,M=d+c+10*n;t.fillStyle=o.color.css(.9*g),t.beginPath(),t.arc(M,m,8*n,0,Math.PI*2),t.fill(),i(M,m+4.5*n,String(o.order_num),12,new se(.05,.05,.1,g),!1)}if(o.is_active){let g=u-22*n+Math.sin(this.time*5)*3*n;t.fillStyle="rgb(255,255,102)",t.beginPath(),t.moveTo(l.x,g),t.lineTo(l.x-6*n,g-9*n),t.lineTo(l.x+6*n,g-9*n),t.fill()}}for(let o of e.crates){if(!o.landed||o.expire_round<0)continue;let l=this._project(o.position.add(e.physics.upAt(o.position).mul(34)));l&&(t.fillStyle="rgba(0,0,0,0.55)",t.beginPath(),t.arc(l.x,l.y,9*n,0,Math.PI*2),t.fill(),i(l.x,l.y+4.5*n,String(o.rounds_left),13,o.rounds_left<=1?new se(1,.35,.3):new se(1,1,1,.9),!1))}for(let o of e.fx){if(o.kind!=="text")continue;let l=e.physics.upAt(o.position),c=this._project(o.position.add(l.mul(30*o.life)));c&&i(c.x,c.y,o.text,18,o.color.withA(1-o.life/o.duration))}}};var ny=50,iy=2200,Bl=class{constructor(e){this.camera=e,this.target=new ve,this.look=new ve,this.up=Vi.clone(),this.heading=new ve(1,0,0),this.subject=null,this.elev=24,this.dist=200,this.distGoal=200,this.orbitYaw=0,this.shake=0,this.physics=null,this.terrain=null,this.pos=new ve(0,300,-300),this.overview=null,this.focus=!1,this.focusBlend=0}setup(e,t,n){this.physics=e,this.terrain=t,this.overview=n}follow(e,t=null,n=!1){this.target=e,this.subject=t,n&&(this.orbitYaw=0,this.elev=24)}zoomStep(e){this.distGoal=qe(this.distGoal/e,ny,iy)}drag(e,t){this.orbitYaw-=e*.006,this.elev=qe(this.elev+t*.25,-8,85)}viewHeading(){return this.heading.rotatedAround(this.up,this.orbitYaw)}update(e){let t=this.physics;if(!t)return;let n=Math.min(1,e*5),i=this.focus&&this.subject&&this.subject.facing;this.focusBlend=qe(this.focusBlend+(i?e*2:-e*2),0,1);let r=this.target;this.look=this.look.lerp(r,this.subject&&!this.subject.facing?Math.min(1,e*9):n);let a=t.upAt(this.look);if(this.up=this.up.lerp(a,Math.min(1,e*3)).norm(),this.subject&&this.subject.facing){let g=this.subject.facing.onPlane(this.up,this.heading),M=this.heading.onPlane(this.up,g).signedAngle(g,this.up);this.heading=this.heading.onPlane(this.up,g).rotatedAround(this.up,M*Math.min(1,e*4))}else this.heading=this.heading.onPlane(this.up);this.dist=mn(this.dist,this.distGoal,Math.min(1,e*6));let l=this.subject&&!this.subject.facing?Math.max(this.dist,320):this.dist,c=this.focusBlend*this.focusBlend*(3-2*this.focusBlend);l=mn(l,Math.max(l,340),c);let h=this.viewHeading(),d=mn(this.elev,Math.max(this.elev,36),c)*Math.PI/180,u=h.mul(-Math.cos(d)).add(this.up.mul(Math.sin(d))).norm(),f=this.look.add(this.up.mul(12)),p=l;if(this.terrain)for(let g=12;g<l;g+=6){let M=f.add(u.mul(g));if(this.terrain.isSolid(M)){p=Math.max(24,g-10);break}}this.pos=f.add(u.mul(p)),this.shake=Math.max(0,this.shake-e*30);let x=this.shake*.4,m=this.camera;m.position.set(this.pos.x+(Math.random()-.5)*x,this.pos.y+(Math.random()-.5)*x,this.pos.z+(Math.random()-.5)*x),m.up.set(this.up.x,this.up.y,this.up.z),m.lookAt(new O(f.x,f.y,f.z)),m.near=Math.max(1,p*.05),m.far=4e4,m.updateProjectionMatrix()}};var Dh=22050,Nh=class{constructor(){this.ctx=null,this.buffers={},this.gain=null}get enabled(){return We.sound}setEnabled(e){We.sound=e,Wn()}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.gain=this.ctx.createGain(),this.gain.connect(this.ctx.destination),this._build())}play(e,t=1){if(!this.enabled||!this.ctx||!this.buffers[e])return;let n=this.ctx.createBufferSource();n.buffer=this.buffers[e],n.playbackRate.value=qe(1/Math.sqrt(Math.max(t,.2)),.5,2)*(.95+Math.random()*.1);let i=this.ctx.createGain(),r=qe(20*Math.log10(qe(t,.4,1.6)),-8,4)-4;i.gain.value=Math.pow(10,r/20),n.connect(i),i.connect(this.gain),n.start()}_make(e,t){let n=Math.trunc(e*Dh),i=this.ctx.createBuffer(1,n,Dh),r=i.getChannelData(0),a=new Vn(7);for(let o=0;o<n;o++)r[o]=qe(t(o/Dh,a.randfRange(-1,1)),-1,1)*(32e3/32768);return i}_build(){let e=(l,c,h)=>{if(l<c)return l/c;let d=qe((l-c)/Math.max(h-c,.001),0,1);return(1-d)*(1-d)},t=(l,c,h,d)=>Math.sin(wt*(h*l+.5*((d-h)/c)*l*l)),n=0,i=(l,c)=>(n=mn(n,c,.08),qe(n*3+Math.sin(wt*(60-30*l)*l)*.5,-1,1)),r=l=>l>0?1:l<0?-1:0,a=this.buffers,o=this._make.bind(this);a.fire=o(.22,(l,c)=>t(l,.22,700,160)*.6*e(l,.005,.22)+c*.25*e(l,0,.06)),a.boom=o(.9,(l,c)=>i(l,c)*e(l,.004,.9)),a.hit=o(.16,(l,c)=>(Math.sin(wt*110*l)*.7+c*.4)*e(l,.002,.16)),a.pickup=o(.32,l=>Math.sin(wt*(l<.12?660:990)*l)*.45*e(l,.005,.32)),a.turn=o(.12,l=>Math.sin(wt*520*l)*.3*e(l,.004,.12)),a.fall=o(.8,l=>t(l,.8,900,120)*.4*e(l,.02,.8)),a.heal=o(.5,l=>(Math.sin(wt*880*l)+Math.sin(wt*1320*l)*.6)*.25*e(l,.02,.5)*(.6+.4*Math.sin(wt*12*l))),a.zap=o(.35,(l,c)=>(r(Math.sin(wt*240*l))*.25+c*.25)*e(l,.005,.35)),a.beam=o(.9,(l,c)=>(t(l,.9,1400,300)*.35+c*.3)*e(l,.05,.9)),a.win=o(.9,l=>Math.sin(wt*[523,659,784,1047][Math.min(Math.trunc(l/.18),3)]*l)*.35*e(l,.01,.9)),a.lose=o(.9,l=>Math.sin(wt*[392,330,262,196][Math.min(Math.trunc(l/.2),3)]*l)*.35*e(l,.01,.9)),a.click=o(.05,l=>Math.sin(wt*1200*l)*.25*e(l,.001,.05))}},cs=new Nh;var vt={OFF:0,WAITING:1,CONNECTING:2,CONNECTED:3,CLOSED:4,FAILED:5},Pf="orbitsiege3d-v1-",sy=20,Uh=class{constructor(){this.DELAY=8,this.state=vt.OFF,this.is_host=!1,this.room_code="",this.error="",this.error_detail="",this.active=!1,this.match_seed=0,this.match_stage="drift",this.local_team=0,this._inputs=new Map,this._sums=new Map,this.desync=!1,this.peer=null,this.conn=null,this.listeners=new Set,this.onStart=null,this._connectTimer=null,window.addEventListener("pagehide",()=>{try{this.conn&&this.conn.open&&this.conn.send(JSON.stringify({k:"bye"}))}catch{}})}available(){return typeof window.Peer=="function"}connected(){return this.state===vt.CONNECTED}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}_changed(){for(let e of[...this.listeners])e()}_opts(){let e=new URLSearchParams(location.search),t={debug:0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:global.stun.twilio.com:3478"}]}};return e.get("peerhost")&&(t.host=e.get("peerhost"),t.port=+(e.get("peerport")||9e3),t.secure=!1,t.path="/"),t}_reset(){try{this.conn&&this.conn.close()}catch{}try{this.peer&&this.peer.destroy()}catch{}this.peer=null,this.conn=null,clearTimeout(this._connectTimer)}_wire(e){this.conn=e,e.on("open",()=>{clearTimeout(this._connectTimer),this.state=vt.CONNECTED,this._changed()}),e.on("data",t=>{let n=null;try{n=JSON.parse(String(t))}catch{return}n&&typeof n=="object"&&this._onMessage(n)}),e.on("close",()=>this._lost()),e.on("error",t=>{this.state!==vt.CONNECTED&&this._fail("\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49",String(t&&t.type||t))})}hostRoom(){this._reset(),this.is_host=!0,this.local_team=0,this.room_code=String(1e3+Math.floor(Math.random()*9e3)),this.error="",this.state=vt.WAITING;let e=new window.Peer(Pf+this.room_code,this._opts());this.peer=e,e.on("connection",t=>{if(this.conn){t.close();return}this._wire(t)}),e.on("error",t=>{let n=String(t&&t.type||t);n==="unavailable-id"&&this.state===vt.WAITING?this.hostRoom():this.state!==vt.CONNECTED&&this._fail("\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49",n)}),e.on("disconnected",()=>{try{this.peer&&!this.peer.destroyed&&this.peer.reconnect()}catch{}}),this._changed()}joinRoom(e){this._reset(),this.is_host=!1,this.local_team=1,this.room_code=e,this.error="",this.state=vt.CONNECTING;let t=new window.Peer(this._opts());this.peer=t,t.on("open",()=>this._wire(t.connect(Pf+e,{reliable:!0,serialization:"raw"}))),t.on("error",n=>{let i=String(n&&n.type||n);i==="peer-unavailable"?this._fail("\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E2B\u0E49\u0E2D\u0E07\u0E19\u0E35\u0E49 \u0E15\u0E23\u0E27\u0E08\u0E23\u0E2B\u0E31\u0E2A\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07"):this.state!==vt.CONNECTED&&this._fail("\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49",i)}),this._connectTimer=setTimeout(()=>{this.state===vt.CONNECTING&&this._fail("\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49","timeout")},sy*1e3),this._changed()}close(){this.state!==vt.OFF&&(this.state===vt.CONNECTED&&this.send({k:"bye"}),this._reset(),this.state=vt.OFF,this.active=!1,this._changed())}send(e){this.state===vt.CONNECTED&&this.conn&&this.conn.open&&this.conn.send(JSON.stringify(e))}startMatch(e){let t={k:"start",stage:e,seed:Math.floor(Math.random()*4294967296)};this.send(t),this._begin(t)}_begin(e){this.match_stage=String(e.stage),this.match_seed=Number(e.seed)>>>0,this._inputs.clear(),this._sums.clear(),this.desync=!1,this.active=!0,this.onStart&&this.onStart(this.match_stage,this.match_seed)}sendTick(e,t){let n={k:"in",t:e,c:t};this.send(n),this._store(e,this.local_team,JSON.parse(JSON.stringify(n)).c)}hasTick(e){let t=this._inputs.get(e);return!!t&&t[0]!==null&&t[1]!==null}takeTick(e){let t=[],n=this._inputs.get(e);for(let i=0;i<2;i++)for(let r of n[i])r&&typeof r=="object"&&(r.team=i,t.push(r));return this._inputs.delete(e),t}sendSum(e,t){this.send({k:"sum",t:e,v:t}),this._storeSum(e,this.local_team,t)}_store(e,t,n){this._inputs.has(e)||this._inputs.set(e,[null,null]),this._inputs.get(e)[t]=Array.isArray(n)?n:[]}_storeSum(e,t,n){this._sums.has(e)||this._sums.set(e,[null,null]);let i=this._sums.get(e);i[t]=n,i[0]!==null&&i[1]!==null&&(i[0]!==i[1]&&(this.desync=!0,console.warn("online desync at tick",e)),this._sums.delete(e))}_onMessage(e){let t=1-this.local_team;switch(String(e.k||"")){case"start":this.is_host||this._begin(e);break;case"in":this._store(Number(e.t),t,e.c);break;case"sum":this._storeSum(Number(e.t),t,Number(e.v));break;case"bye":this._lost();break}}drop(){this.state===vt.CONNECTED&&this.send({k:"bye"}),this._lost()}_fail(e,t=""){this.error=e,this.error_detail=t,this.state=vt.FAILED,this._reset(),this._changed()}_lost(){(this.state===vt.CONNECTED||this.state===vt.CONNECTING)&&(this.state=vt.CLOSED,this._reset(),this._changed())}},nt=typeof window<"u"?new Uh:null;function Ge(s,e="",t=""){let n=document.createElement(s);return e&&(n.className=e),t&&(n.textContent=t),n}function Mt(s,e,t){let n=Ge("button","btn "+(e||""),s);return n.addEventListener("click",i=>{i.stopPropagation(),t(i)}),n.addEventListener("pointerdown",i=>i.stopPropagation()),n}var Js=class{constructor(e,t=""){this.root=Ge("div","layer "+t),e.appendChild(this.root),this.items=[],this.w=1600,this.h=900,this.safe=[0,0]}add(e,t,n,i,r,a="third",o=null){(o||this.root).appendChild(e),e.style.position="absolute",i!=null&&(e.style.width=i+"px"),r!=null&&(e.style.height=r+"px");let l={e,x:t,y:n,w:i||0,h:r||0,mode:a};return o?(e.style.left=t+"px",e.style.top=n+"px"):this.items.push(l),this._place(l),e}page(e=""){let t=Ge("div","page "+e),n=Ge("div","pagebox");return t.appendChild(n),this.root.appendChild(t),t.box=n,this.pages=this.pages||[],this.pages.push(t),this._placePage(t),t}resize(e,t,n,i){this.w=e,this.h=t,this.safe=i,this.root.style.width=e+"px",this.root.style.height=t+"px",this.root.style.transform=`scale(${n})`;for(let r of this.items)this._place(r);for(let r of this.pages||[])this._placePage(r)}_placePage(e){e.box.style.left=(this.w-1600)/2+"px",e.box.style.top=(this.h-900)/2+"px"}_place(e){let t=this.w-1600,n=this.h-900,i=e.x,r=e.y;if(e.mode==="fullw")i=0,e.e.style.width=this.w+"px";else if(e.mode==="mid")i+=t/2;else{let o=e.x+e.w/2;o<1600/3?i+=this.safe[0]:o>1600*2/3?i+=t-this.safe[1]:i+=t/2}let a=e.y+e.h/2;a>900*2/3?r+=n:a>900/3&&(r+=n/2),e.e.style.left=i+"px",e.e.style.top=r+"px"}destroy(){this.root.remove()}};var ry={plasma:"\u0E15\u0E32\u0E21\u0E18\u0E32\u0E15\u0E38: \u0E44\u0E1F \u0E14\u0E32\u0E40\u0E21\u0E08 35 \u0E21\u0E38\u0E21 0-30 \xB7 \u0E19\u0E49\u0E33 30 \u0E21\u0E38\u0E21 0-50 \u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \xB7 \u0E44\u0E21\u0E49 25 \u0E21\u0E38\u0E21 0-90",cluster:"\u0E41\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E25\u0E39\u0E01\u0E22\u0E48\u0E2D\u0E22 5 \u0E25\u0E39\u0E01 \u0E42\u0E14\u0E19\u0E15\u0E31\u0E27\u0E08\u0E31\u0E07 \u0E46 \u0E41\u0E15\u0E01 8 \u0E25\u0E39\u0E01 \u0E01\u0E34\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E22\u0E2D\u0E30",driller:"\u0E40\u0E08\u0E32\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E25\u0E38\u0E21\u0E43\u0E2B\u0E0D\u0E48 \u0E17\u0E33\u0E43\u0E2B\u0E49\u0E28\u0E31\u0E15\u0E23\u0E39\u0E23\u0E48\u0E27\u0E07 \u0E42\u0E14\u0E19\u0E15\u0E31\u0E27\u0E15\u0E23\u0E07\u0E46 +20 \u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E23\u0E2D\u0E1A 2",double:"\u0E22\u0E34\u0E07 2 \u0E19\u0E31\u0E14\u0E43\u0E19\u0E15\u0E32\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E21\u0E38\u0E21\u0E41\u0E25\u0E30\u0E41\u0E23\u0E07\u0E40\u0E14\u0E34\u0E21",triple:"\u0E22\u0E34\u0E07 3 \u0E19\u0E31\u0E14\u0E41\u0E1A\u0E1A\u0E1E\u0E31\u0E14 \u0E17\u0E35\u0E25\u0E30\u0E19\u0E31\u0E14 \u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \u0E43\u0E0A\u0E49\u0E18\u0E32\u0E15\u0E38\u0E02\u0E2D\u0E07\u0E04\u0E19\u0E22\u0E34\u0E07",rage:"\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E40\u0E21\u0E37\u0E48\u0E2D HP \u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19 40% \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E41\u0E23\u0E07\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14",snare:"\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07 \u0E2A\u0E38\u0E48\u0E21\u0E21\u0E38\u0E21\u0E1B\u0E37\u0E19\u0E28\u0E31\u0E15\u0E23\u0E39 \u0E40\u0E14\u0E34\u0E19\u0E41\u0E25\u0E30\u0E2B\u0E21\u0E38\u0E19\u0E1B\u0E37\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 1 \u0E15\u0E32",seeker:"\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E28\u0E31\u0E15\u0E23\u0E39\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E23\u0E30\u0E22\u0E30 300 \u0E08\u0E30\u0E25\u0E47\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27\u0E40\u0E25\u0E35\u0E49\u0E22\u0E27\u0E44\u0E25\u0E48\u0E40\u0E2D\u0E07",sky:"\u0E22\u0E34\u0E07\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E01\u0E1E\u0E34\u0E01\u0E31\u0E14 \u0E25\u0E33\u0E41\u0E2A\u0E07\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32\u0E16\u0E25\u0E48\u0E21\u0E1E\u0E37\u0E49\u0E19\u0E15\u0E23\u0E07\u0E19\u0E31\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07",special:"\u0E15\u0E31\u0E27\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07 \u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35 2 \u0E23\u0E2D\u0E1A: \u0E44\u0E1F \u0E17\u0E35\u0E21 +15%/+30% \xB7 \u0E19\u0E49\u0E33 \u0E28\u0E31\u0E15\u0E23\u0E39 -30%/-15% \xB7 \u0E44\u0E21\u0E49 \u0E2E\u0E35\u0E25 30,10/20"},ay=["\u0E17\u0E33\u0E43\u0E2B\u0E49\u0E28\u0E31\u0E15\u0E23\u0E39\u0E17\u0E31\u0E49\u0E07 3 \u0E15\u0E31\u0E27\u0E2B\u0E21\u0E14 HP \u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E48\u0E27\u0E07\u0E15\u0E01\u0E09\u0E32\u0E01",`\u0E15\u0E31\u0E27\u0E25\u0E30\u0E04\u0E23\u0E02\u0E2D\u0E07\u0E40\u0E23\u0E32\u0E21\u0E35\u0E25\u0E39\u0E01\u0E28\u0E23\u0E2A\u0E35\u0E17\u0E2D\u0E07\u0E1A\u0E19\u0E2B\u0E31\u0E27\u0E41\u0E25\u0E30\u0E27\u0E07\u0E2A\u0E35\u0E17\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E17\u0E49\u0E32
\u0E1D\u0E48\u0E32\u0E22\u0E15\u0E23\u0E07\u0E02\u0E49\u0E32\u0E21\u0E21\u0E35\u0E27\u0E07\u0E2A\u0E35\u0E21\u0E48\u0E27\u0E07`,`\u0E1C\u0E25\u0E31\u0E14\u0E01\u0E31\u0E19\u0E22\u0E34\u0E07\u0E15\u0E32\u0E25\u0E30 30 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35 \u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E42\u0E14\u0E19\u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07
\u0E41\u0E25\u0E30\u0E25\u0E21\u0E2A\u0E38\u0E23\u0E34\u0E22\u0E30 (\u0E25\u0E39\u0E01\u0E28\u0E23\u0E21\u0E38\u0E21\u0E02\u0E27\u0E32\u0E1A\u0E19)`,`\u0E17\u0E38\u0E01\u0E15\u0E31\u0E27\u0E40\u0E25\u0E48\u0E19\u0E04\u0E23\u0E1A 1 \u0E15\u0E32 = 1 \u0E23\u0E2D\u0E1A \u0E23\u0E2D\u0E1A\u0E41\u0E23\u0E01\u0E2A\u0E38\u0E48\u0E21\u0E17\u0E35\u0E21\u0E40\u0E23\u0E34\u0E48\u0E21
\u0E23\u0E2D\u0E1A\u0E15\u0E48\u0E2D\u0E44\u0E1B\u0E15\u0E31\u0E27\u0E17\u0E35\u0E48\u0E43\u0E0A\u0E49\u0E40\u0E27\u0E25\u0E32\u0E19\u0E49\u0E2D\u0E22\u0E2A\u0E38\u0E14\u0E44\u0E14\u0E49\u0E40\u0E23\u0E34\u0E48\u0E21\u0E01\u0E48\u0E2D\u0E19`,`\u0E02\u0E22\u0E31\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48\u0E2D\u0E22\u0E32\u0E01\u0E22\u0E34\u0E07 \u0E01\u0E14 "\u0E02\u0E49\u0E32\u0E21\u0E15\u0E32"
\u0E43\u0E0A\u0E49\u0E40\u0E27\u0E25\u0E32\u0E19\u0E49\u0E2D\u0E22 \u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E44\u0E14\u0E49\u0E40\u0E25\u0E48\u0E19\u0E01\u0E48\u0E2D\u0E19`,"\u0E08\u0E1A\u0E17\u0E38\u0E01\u0E23\u0E2D\u0E1A\u0E21\u0E35\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E40\u0E2A\u0E1A\u0E35\u0E22\u0E07\u0E15\u0E01 \u0E40\u0E01\u0E47\u0E1A\u0E44\u0E14\u0E49\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1E\u0E34\u0E40\u0E28\u0E29 +1",`\u0E1A\u0E32\u0E07\u0E23\u0E2D\u0E1A\u0E21\u0E35\u0E40\u0E2B\u0E15\u0E38\u0E01\u0E32\u0E23\u0E13\u0E4C\u0E2A\u0E38\u0E48\u0E21: \u0E2D\u0E32\u0E27\u0E38\u0E18\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19/\u0E40\u0E1A\u0E32\u0E25\u0E07
\u0E40\u0E27\u0E25\u0E32\u0E40\u0E1E\u0E34\u0E48\u0E21/\u0E25\u0E14 \u0E27\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E01\u0E27\u0E49\u0E32\u0E07\u0E02\u0E36\u0E49\u0E19/\u0E41\u0E04\u0E1A\u0E25\u0E07`,`\u0E2B\u0E31\u0E19\u0E1B\u0E37\u0E19\u0E44\u0E14\u0E49\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 360\xB0 \u0E2A\u0E48\u0E27\u0E19\u0E21\u0E38\u0E21\u0E22\u0E01\u0E1B\u0E37\u0E19
\u0E41\u0E15\u0E48\u0E25\u0E30\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E21\u0E35\u0E0A\u0E48\u0E27\u0E07\u0E2D\u0E07\u0E28\u0E32\u0E02\u0E2D\u0E07\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07`,`\u0E17\u0E35\u0E21\u0E25\u0E30 3 \u0E18\u0E32\u0E15\u0E38: \u0E44\u0E1F \u0E0A\u0E19\u0E30 \u0E44\u0E21\u0E49 \xB7 \u0E44\u0E21\u0E49 \u0E0A\u0E19\u0E30 \u0E19\u0E49\u0E33 \xB7 \u0E19\u0E49\u0E33 \u0E0A\u0E19\u0E30 \u0E44\u0E1F
\u0E40\u0E1A\u0E2D\u0E23\u0E4C 1, 5 \u0E41\u0E25\u0E30\u0E17\u0E48\u0E32\u0E1E\u0E34\u0E40\u0E28\u0E29\u0E40\u0E1A\u0E2D\u0E23\u0E4C 0 \u0E40\u0E1B\u0E47\u0E19\u0E44\u0E1B\u0E15\u0E32\u0E21\u0E18\u0E32\u0E15\u0E38`],oy=["\u0E1B\u0E38\u0E48\u0E21\u0E0B\u0E49\u0E32\u0E22: \u0E1A\u0E19/\u0E25\u0E48\u0E32\u0E07 = \u0E40\u0E14\u0E34\u0E19  \u0E0B\u0E49\u0E32\u0E22/\u0E02\u0E27\u0E32 = \u0E2B\u0E31\u0E19","\u0E1B\u0E38\u0E48\u0E21\u0E02\u0E27\u0E32: \u0E1A\u0E19/\u0E25\u0E48\u0E32\u0E07 = \u0E22\u0E01\u0E1B\u0E37\u0E19\u0E02\u0E36\u0E49\u0E19/\u0E25\u0E07",'"\u0E22\u0E34\u0E07" \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07 = \u0E0A\u0E32\u0E23\u0E4C\u0E08  \u0E1B\u0E25\u0E48\u0E2D\u0E22 = \u0E22\u0E34\u0E07',"\u0E41\u0E15\u0E30\u0E23\u0E39\u0E1B\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E15\u0E23\u0E07\u0E01\u0E25\u0E32\u0E07\u0E25\u0E48\u0E32\u0E07 = \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E27\u0E38\u0E18","\u0E25\u0E32\u0E01\u0E19\u0E34\u0E49\u0E27 = \u0E2B\u0E21\u0E38\u0E19\u0E01\u0E25\u0E49\u0E2D\u0E07  \u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27 = \u0E0B\u0E39\u0E21"],ly=["W / S = \u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32/\u0E16\u0E2D\u0E22\u0E2B\u0E25\u0E31\u0E07   A / D = \u0E2B\u0E31\u0E19\u0E0B\u0E49\u0E32\u0E22/\u0E02\u0E27\u0E32","\u0E25\u0E39\u0E01\u0E28\u0E23\u0E02\u0E36\u0E49\u0E19/\u0E25\u0E07 = \u0E22\u0E01\u0E1B\u0E37\u0E19\u0E02\u0E36\u0E49\u0E19/\u0E25\u0E07 (Shift = \u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14)","Space \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07 = \u0E0A\u0E32\u0E23\u0E4C\u0E08  \u0E1B\u0E25\u0E48\u0E2D\u0E22 = \u0E22\u0E34\u0E07","1-9, 0, Q / E \u0E2B\u0E23\u0E37\u0E2D\u0E04\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E4C\u0E14 = \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E27\u0E38\u0E18","Enter = \u0E02\u0E49\u0E32\u0E21\u0E15\u0E32   P = \u0E2B\u0E22\u0E38\u0E14   \u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C = \u0E0B\u0E39\u0E21","\u0E25\u0E32\u0E01\u0E40\u0E21\u0E32\u0E2A\u0E4C = \u0E2B\u0E21\u0E38\u0E19\u0E01\u0E25\u0E49\u0E2D\u0E07\u0E14\u0E39\u0E23\u0E2D\u0E1A \u0E46"];function Fh(){return!!We.help_seen}function If(s,e,t){let n=s.page("howto");n.addEventListener("pointerdown",u=>u.stopPropagation());let i=n.box,r=(u,f,p,x,m,g)=>(u.style.cssText+=`position:absolute;left:${f}px;top:${p}px;width:${x}px;font-size:${m}px`+(g?`;color:${g}`:""),i.appendChild(u),u);r(Ge("div","lbl",z("\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19 Orbit Siege")),40,22,900,34,"rgb(140,217,255)");let a=pa(),o=84,l=(u,f)=>{r(Ge("div","lbl",z(u)),40,o,580,26,"rgb(255,217,115)"),o+=36;for(let p of f){let x=z(p);r(Ge("div","lbl pre","\u2022  "+x.replace(/\n/g,`
    `)),40,o,620,20),o+=30*x.split(`
`).length+6}};l("\u0E01\u0E15\u0E34\u0E01\u0E32",ay),o+=8,l(a?"\u0E01\u0E32\u0E23\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21 (\u0E21\u0E37\u0E2D\u0E16\u0E37\u0E2D)":"\u0E01\u0E32\u0E23\u0E04\u0E27\u0E1A\u0E04\u0E38\u0E21 (\u0E04\u0E35\u0E22\u0E4C\u0E1A\u0E2D\u0E23\u0E4C\u0E14)",a?oy:ly),r(Ge("div","lbl",z("\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14")),680,84,900,24,"rgb(255,217,115)"),ft.forEach((u,f)=>{let p=lt(u),x=122+f*68,m=Ge("img");m.src=p.icon,m.style.cssText=`position:absolute;left:680px;top:${x}px;width:56px;height:56px;object-fit:contain`,i.appendChild(m);let g=p.ammo===void 0?z("\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19 \u221E"):z("%d \u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E40\u0E01\u0E21",p.ammo),M=p.damage<=0?z("\u0E44\u0E21\u0E48\u0E21\u0E35\u0E14\u0E32\u0E40\u0E21\u0E08"):z("\u0E14\u0E32\u0E40\u0E21\u0E08 %d",p.damage),A=p.elev?z("\u0E21\u0E38\u0E21 %d\xB0-%d\xB0",p.elev.x,p.elev.y):"",w=`${(f+1)%10}. ${p.name}  \xB7  ${M}  \xB7  ${g}  \xB7  ${A}`;(u==="plasma"||u==="special")&&(w=`${(f+1)%10}. ${p.name}  \xB7  ${u==="plasma"?g:z("\u0E15\u0E31\u0E27\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E40\u0E01\u0E21")}`),r(Ge("div","lbl nowrap",w),746,x-4,830,19,p.color.lightened(.3).css()),r(Ge("div","lbl nowrap dim",z(ry[u]||p.desc)),746,x+24,830,16)});let c=Ge("label","lbl check"),h=Ge("input");h.type="checkbox",h.checked=Fh(),c.append(h,document.createTextNode(" "+z("\u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E41\u0E2A\u0E14\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E23\u0E34\u0E48\u0E21\u0E40\u0E01\u0E21\u0E2D\u0E35\u0E01"))),r(c,40,840,600,18);let d=Mt(z(e),"big",()=>{We.help_seen=h.checked,Wn(),n.remove(),s.pages.splice(s.pages.indexOf(n),1),t()});return d.style.cssText+="position:absolute;left:1330px;top:820px;width:230px;height:66px;font-size:26px",i.appendChild(d),n}var Lf=["nl","th","de","th","nl","th","de","th"],ia=[],kl=class{constructor(e,t){this.app=t,this.helpOpen=!1,this.onlineMode="",this.joinCode="";let n=this.layer=new Js(e,"menu");n.root.addEventListener("pointerdown",h=>h.stopPropagation());let i=(h,d,u,f="")=>{let p=Ge("div","lbl ol center "+f,h);return p.style.fontSize=u+"px",n.add(p,0,d,1600,u+20,"fullw")};i("ORBIT SIEGE",70,84,"title"),i(z("\u0E40\u0E01\u0E21\u0E22\u0E34\u0E07\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E1C\u0E25\u0E31\u0E14\u0E15\u0E32\u0E43\u0E19\u0E2D\u0E27\u0E01\u0E32\u0E28  \xB7  \u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E41\u0E25\u0E49\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E14\u0E48\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E23\u0E34\u0E48\u0E21")+"  \xB7  3D",185,22),this._flags(),this.opts=[];let r=(h,d)=>{let u=Mt("","opt",()=>{d(),Wn(),cs.play("click"),this._refreshOptions()});return n.add(u,h,236,194,60,"mid"),this.opts.push(u),u};r(299,()=>{We.guide=(We.guide+1)%tr.length}),r(501,()=>{We.aim_speed=(We.aim_speed+1)%ir.length}),r(703,()=>{We.charge_speed=(We.charge_speed+1)%nr.length}),r(905,()=>{We.bot_level=(We.bot_level+1)%ds.length}),r(1107,()=>{We.touch_ui=(We.touch_ui+1)%Kl.length}),this._refreshOptions(),n.add(Mt(z("\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19 / \u0E2D\u0E32\u0E27\u0E38\u0E18"),"mid",()=>this._showHelp("@close","")),24,24,220,60);let a=Mt("","",()=>{cs.setEnabled(!We.sound),Wn(),o()}),o=()=>{a.textContent=z("\u0E40\u0E2A\u0E35\u0E22\u0E07: %s",z(We.sound?"\u0E40\u0E1B\u0E34\u0E14":"\u0E1B\u0E34\u0E14"))};o(),n.add(a,1210,24,176,60),n.add(Mt(z("\u0E40\u0E15\u0E47\u0E21\u0E08\u0E2D"),"",()=>t.fullscreen()),1400,24,176,60);let l=Mt("2D","swap2d",()=>{location.href="../"});l.title=z("\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E0A\u0E31\u0E19 2D \u0E41\u0E1A\u0E1A\u0E40\u0E14\u0E34\u0E21"),n.add(l,1094,24,106,60),er.forEach((h,d)=>{let u=In[h],f=Mt("","stage",()=>this._start(h));f.append(Ge("div","shead",z("\u0E14\u0E48\u0E32\u0E19 %d: %s",d+1,u.name)),Ge("div","sdesc",z(u.desc))),n.add(f,400,306+d*72,800,68)}),nt&&nt.available()&&(this.onlineBtn=n.add(Mt("","online",()=>{this.onlineMode="",nt.state!==vt.CONNECTED&&nt.close(),this._refreshOnline(!0)}),24,312,350,162),this.offNet=nt.onChange(()=>this._refreshOnline()),this._refreshOnline(nt.connected()&&!nt.is_host)),i(z("\u0E41\u0E15\u0E30/\u0E04\u0E25\u0E34\u0E01\u0E14\u0E48\u0E32\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14\u0E40\u0E25\u0E02 1-%d \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E23\u0E34\u0E48\u0E21",er.length),744,16);let c=Ge("div","lbl dim",`v${fa} (three.js)`+(We.debug?"  \xB7  DEBUG":""));c.style.textAlign="right",n.add(c,1080,860,500,24)}resize(e,t,n,i){this.layer.resize(e,t,n,i)}destroy(){this.offNet&&this.offNet(),this.layer.destroy()}_flags(){let e=ms.length,t=72,n=8,i=(1600-e*(t+n)+n)/2;for(let r of ms){let a=Mt("","flag"+(r===Ln?" on":""),()=>{ia.push(r),ia.length>Lf.length&&ia.shift();let l=ia.join()===Lf.join();l&&(We.debug=!We.debug,ia.length=0,Wn()),(l||r!==Ln)&&(du(r),this.app.toMenu())});a.title=r.toUpperCase();let o=Ge("img");o.src=`assets/flags/${r}.png`,o.draggable=!1,a.appendChild(o),this.layer.add(a,i,18,t+8,56,"mid"),i+=t+n+8}}_refreshOptions(){let[e,t,n,i,r]=this.opts;e.textContent=z("\u0E40\u0E2A\u0E49\u0E19\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35: %s \u203A",z(tr[We.guide][0])),t.textContent=z("\u0E2B\u0E21\u0E38\u0E19\u0E1B\u0E37\u0E19: %s \u203A",z(ir[We.aim_speed][0])),n.textContent=z("\u0E41\u0E16\u0E1A\u0E0A\u0E32\u0E23\u0E4C\u0E08: %s \u203A",z(nr[We.charge_speed][0])),i.textContent=z("\u0E1A\u0E2D\u0E17: %s \u203A",z(ds[We.bot_level][0])),r.textContent=z("\u0E1B\u0E38\u0E48\u0E21\u0E1A\u0E19\u0E08\u0E2D: %s \u203A",z(Kl[We.touch_ui]))}onKey(e){if(e.repeat)return;if(this.panel&&this.panel.style.display!=="none"){this.onlineMode==="join"&&(/^Digit[0-9]$|^Numpad[0-9]$/.test(e.code)?this._typeDigit(e.code.slice(-1)):e.code==="Backspace"?this._typeDigit("del"):(e.code==="Enter"||e.code==="NumpadEnter")&&this._typeDigit("ok"));return}if(this.helpOpen)return;let t=/^Digit([1-9])$/.exec(e.code);t&&+t[1]<=er.length&&this._start(er[+t[1]-1])}_start(e){if(!this.helpOpen){if(cs.play("click"),nt&&nt.connected()){nt.is_host&&nt.startMatch(e);return}if(!Fh()){this._showHelp(z("\u0E40\u0E23\u0E34\u0E48\u0E21\u0E40\u0E01\u0E21"),e);return}this.app.startMatch(e)}}_showHelp(e,t){this.helpOpen=!0,If(this.layer,e,()=>{this.helpOpen=!1,t&&this.app.startMatch(t)})}_refreshOnline(e=!1){let t=nt.connected();t&&nt.is_host?this.onlineBtn.innerText=z("\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C: \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27")+`
`+z("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E14\u0E48\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E23\u0E34\u0E48\u0E21"):t?this.onlineBtn.innerText=z("\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C: \u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E41\u0E25\u0E49\u0E27"):this.onlineBtn.innerText=z("\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C")+`
`+z("(2 \u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07)");let n=this.panel&&this.panel.style.display!=="none";if(this.panel&&(this.panel.remove(),this.layer.pages.splice(this.layer.pages.indexOf(this.panel),1),this.panel=null),t&&nt.is_host||!(e||n))return;let r=(this.panel=this.layer.page("online")).box,a=(h,d,u,f)=>{let p=Ge("div","lbl ol center pre",h);return p.style.cssText+=`position:absolute;left:0;top:${d}px;width:1600px;font-size:${u}px`+(f?`;color:${f}`:""),r.appendChild(p),p},o=(h,d,u,f,p=480,x=96,m=!1)=>{let g=Mt(h,"big",f);return g.style.cssText+=`position:absolute;left:${d}px;top:${u}px;width:${p}px;height:${x}px;font-size:32px`,g.disabled=m,r.appendChild(g),g};a(z("\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C 2 \u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07"),90,48);let l=a("",190,28),c=z("\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49");switch(nt.state){case vt.WAITING:l.textContent=z("\u0E23\u0E2B\u0E31\u0E2A\u0E2B\u0E49\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13")+`
`+z("\u0E2A\u0E48\u0E07\u0E23\u0E2B\u0E31\u0E2A\u0E19\u0E35\u0E49\u0E43\u0E2B\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \u0E41\u0E25\u0E49\u0E27\u0E23\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07..."),a(nt.room_code,330,120,"rgb(255,217,77)"),c=z("\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01");break;case vt.CONNECTING:l.textContent=z("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E2B\u0E49\u0E2D\u0E07 %s ...",nt.room_code),c=z("\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01");break;case vt.CONNECTED:l.textContent=z("\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E41\u0E25\u0E49\u0E27!")+`
`+z("\u0E23\u0E2D\u0E40\u0E08\u0E49\u0E32\u0E02\u0E2D\u0E07\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E14\u0E48\u0E32\u0E19..."),c=z("\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E49\u0E2D\u0E07");break;default:if(nt.state===vt.CLOSED?l.textContent=z("\u0E01\u0E32\u0E23\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E2B\u0E25\u0E38\u0E14\u0E41\u0E25\u0E49\u0E27"):nt.state===vt.FAILED?l.textContent=z(nt.error)+(nt.error_detail?` (${nt.error_detail})`:""):l.textContent=z("\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E1C\u0E48\u0E32\u0E19\u0E2D\u0E34\u0E19\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E19\u0E47\u0E15 \u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C"),this.onlineMode==="join"){let h=this.joinCode+"_".repeat(4-this.joinCode.length);a(h.split("").join(" "),280,64),["1","2","3","4","5","6","7","8","9","del","0","ok"].forEach((d,u)=>{let f=d==="del"?z("\u0E25\u0E1A"):d==="ok"?z("\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07"):d;o(f,565+u%3*160,380+Math.floor(u/3)*96,()=>this._typeDigit(d),150,86,d==="ok"&&this.joinCode.length<4)})}else o(z("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2B\u0E49\u0E2D\u0E07"),560,360,()=>nt.hostRoom()),o(z("\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E14\u0E49\u0E27\u0E22\u0E23\u0E2B\u0E31\u0E2A"),560,480,()=>{this.onlineMode="join",this.joinCode="",this._refreshOnline(!0)})}o(c,560,770,()=>{this.onlineMode="",nt.close(),this.panel&&(this.panel.style.display="none"),this._refreshOnline(!1)},480,86)}_typeDigit(e){if(e==="del")this.joinCode=this.joinCode.slice(0,-1);else if(e==="ok"){if(this.joinCode.length===4){this.onlineMode="",nt.joinRoom(this.joinCode);return}}else this.joinCode.length<4&&(this.joinCode+=e);this._refreshOnline(!0)}};var zl=class{constructor(e,t,n,i){this.layer=e,this.game=t,this.player=n,this.hud=i,this.holds=[],this.pickerOpened=!1;let r=n,a=(l,c)=>{r&&(r[l]=c)};this.root=Ge("div","touch"),e.root.appendChild(this.root);let o=(l,c,h,d,u)=>e.add(l,c,h,d,u,"third",null)&&this.root.appendChild(l);o(this._hold("arrow a-up","",l=>a("touch_walk",l?1:0)),150,620,116,112),o(this._hold("arrow a-dn","",l=>a("touch_walk",l?-1:0)),150,758,116,112),o(this._hold("arrow a-l","",l=>a("touch_turn",l?-1:0)),22,700,120,120),o(this._hold("arrow a-r","",l=>a("touch_turn",l?1:0)),274,700,120,120),o(this._hold("arrow a-up","",l=>a("touch_aim",l?1:0)),1262,612,120,116),o(this._hold("arrow a-dn","",l=>a("touch_aim",l?-1:0)),1262,750,120,116),o(this._hold("fire",z("\u0E22\u0E34\u0E07"),l=>a("touch_fire",l)),1396,684,180,180),this.fine=Mt(z("\u0E40\u0E25\u0E47\u0E07\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14"),"fine",()=>{let l=!this.fine.classList.contains("on");this.fine.classList.toggle("on",l),a("touch_fine",l)}),o(this.fine,1396,612,180,60),this._buildPicker()}_hold(e,t,n){let i=Ge("div","hold "+e,t),r=new Set,a=()=>{let l=r.size>0;l!==i.classList.contains("down")&&(i.classList.toggle("down",l),n(l))};i.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),r.add(l.pointerId);try{i.setPointerCapture(l.pointerId)}catch{}a()});let o=l=>{r.delete(l.pointerId),a()};return i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),i.addEventListener("lostpointercapture",o),i.addEventListener("contextmenu",l=>l.preventDefault()),this.holds.push({b:i,ids:r,sync:a}),i}releaseAll(){for(let e of this.holds)e.ids.clear(),e.sync()}setVisible(e){this.root.style.display=e?"":"none",e||(this.releaseAll(),this.picker.style.display="none")}_buildPicker(){let e=this.layer.page("picker");e.style.display="none",e.addEventListener("pointerdown",n=>{n.stopPropagation(),(n.target===e||n.target===e.box)&&(e.style.display="none")}),this.picker=e;let t=Ge("div","lbl ol center",z("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E27\u0E38\u0E18  (\u0E41\u0E15\u0E30\u0E17\u0E35\u0E48\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E1B\u0E34\u0E14)"));t.style.cssText+="position:absolute;left:0;top:150px;width:1600px;font-size:28px",e.box.appendChild(t),this.cards=ft.map((n,i)=>{let r=lt(n),a=Mt("","pick",()=>this._pick(i));a.style.cssText+=`position:absolute;left:${305+i%5*198}px;top:${210+Math.floor(i/5)*212}px;width:190px;height:200px`;let o=Ge("img");o.src=r.icon,o.draggable=!1;let l=Ge("div","pname",r.name),c=Ge("div","pammo");return a.append(o,l,c),e.box.appendChild(a),{b:a,img:o,name:l,ammo:c}})}openPicker(){let e=this.game,t=this.player;!t||!e.isTurnOf(t.team)||(ft.forEach((n,i)=>{let r=this.cards[i],a=e.ammoLeft(t.team,n),o=e.weaponAvailable(t.team,n);if(r.ammo.textContent=a<0?"\u221E":z("\u0E40\u0E2B\u0E25\u0E37\u0E2D %d",a),n==="plasma"||n==="special"){let c=lt(e.weaponFor(n,e.active_unit));r.img.src=c.icon,r.name.textContent=c.name}n==="special"&&(r.ammo.textContent=e.active_unit.special_used?z("\u0E43\u0E0A\u0E49\u0E41\u0E25\u0E49\u0E27"):z("\u0E15\u0E31\u0E27\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07"));let l=lt(n);l.hp_ratio_max!==void 0&&!o&&a!==0?r.ammo.textContent=z("\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E40\u0E21\u0E37\u0E48\u0E2D HP \u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19 40%"):l.min_round!==void 0&&e.round_number<l.min_round&&a!==0&&(r.ammo.textContent=z("\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E23\u0E2D\u0E1A %d",l.min_round)),r.b.classList.toggle("off",!o)}),this.picker.style.display="",this.pickerOpened=!0)}_pick(e){this.picker.style.display="none",this.player&&this.player.cycleWeapon(0,e)}update(){let e=this.player;e&&!this.game.isTurnOf(e.team)&&(this.picker.style.display="none",this.fine.classList.contains("on")&&(this.fine.classList.remove("on"),e.touch_fine=!1),this.holds.some(t=>t.ids.size)&&this.releaseAll())}};var Hl=class{constructor(e,t,n){this.app=t,this.game=n;let i=this.page=e.page("pause");i.style.display="none",i.addEventListener("pointerdown",l=>l.stopPropagation());let r=Ge("div","lbl ol center",n.net?z("\u0E40\u0E01\u0E21\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C\u0E44\u0E21\u0E48\u0E2B\u0E22\u0E38\u0E14\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E21\u0E19\u0E39"):z("\u0E2B\u0E22\u0E38\u0E14\u0E40\u0E01\u0E21\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27"));r.style.cssText+="position:absolute;left:0;top:280px;width:1600px;font-size:52px",i.box.appendChild(r);let a=Mt(z("\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D"),"huge",()=>this.setPaused(!1)),o=Mt(z("\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E19\u0E39"),"huge",()=>{this.setPaused(!1),t.toMenu()});a.style.cssText+="position:absolute;left:560px;top:400px;width:480px;height:96px",o.style.cssText+="position:absolute;left:560px;top:520px;width:480px;height:96px",i.box.append(a,o),this.visible=!1}setPaused(e){e&&this.game.isOver()||(this.visible=e,this.page.style.display=e?"":"none",this.game.net||(this.app.paused=e))}toggle(){this.setPaused(!this.visible)}};var Gl=60,Oh=1160,Vl=class{constructor(e,t,n){this.app=t,this.game=n,this.touch=pa();let i=this.layer=new Js(e,"hud"),r=(l,c,h,d="",u=null,f="third")=>{let p=Ge("div","lbl ol "+d);return p.style.fontSize=h+"px",i.add(p,l,c,u,h+10,f)};this.info=r(16,10,20),this.teams=r(16,44,14,"teams"),this.teams.style.height="auto",this.order=r(16,92,14,"dim"),this.stage=r(640,12,14,"center dim",320),this.stage.textContent=z("\u0E14\u0E48\u0E32\u0E19: %s   \xB7   v%s",In[n.stage].name,fa)+(n.debugTeam(0)?"   \xB7   DEBUG":""),this.event=r(500,36,18,"center gold",600),this.buff=r(400,62,18,"center violet",800),this.help=r(16,874,13,"dim nowrap"),this.help.textContent=this.touch?z("\u0E25\u0E32\u0E01\u0E19\u0E34\u0E49\u0E27 = \u0E2B\u0E21\u0E38\u0E19\u0E01\u0E25\u0E49\u0E2D\u0E07  \u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27 = \u0E0B\u0E39\u0E21"):z("W/S \u0E40\u0E14\u0E34\u0E19  A/D \u0E2B\u0E31\u0E19  \u2191/\u2193 \u0E22\u0E01\u0E1B\u0E37\u0E19  Space \u0E0A\u0E32\u0E23\u0E4C\u0E08/\u0E22\u0E34\u0E07  Q/E \u0E2D\u0E32\u0E27\u0E38\u0E18  Enter \u0E02\u0E49\u0E32\u0E21\u0E15\u0E32  \u0E25\u0E32\u0E01\u0E40\u0E21\u0E32\u0E2A\u0E4C = \u0E2B\u0E21\u0E38\u0E19\u0E01\u0E25\u0E49\u0E2D\u0E07");let a=this.touch;this.pauseBtn=i.add(Mt(a?z("\u0E2B\u0E22\u0E38\u0E14"):z("\u0E2B\u0E22\u0E38\u0E14")+" (P)",a?"big":"",()=>this.pause.setPaused(!0)),a?1300:1340,a?24:30,a?150:110,a?64:38),this.skipBtn=i.add(Mt(a?z("\u0E02\u0E49\u0E32\u0E21\u0E15\u0E32"):z("\u0E02\u0E49\u0E32\u0E21\u0E15\u0E32")+" (Enter)",a?"big":"",()=>{let l=n.controllers[n.local_team];l.skipTurn&&l.skipTurn()}),a?1100:1130,a?24:30,a?180:196,a?64:38),this.skipBtn.title=z("\u0E08\u0E1A\u0E15\u0E32\u0E19\u0E35\u0E49\u0E40\u0E25\u0E22 \u0E43\u0E0A\u0E49\u0E40\u0E27\u0E25\u0E32\u0E19\u0E49\u0E2D\u0E22 = \u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E44\u0E14\u0E49\u0E40\u0E25\u0E48\u0E19\u0E01\u0E48\u0E2D\u0E19");for(let l=0;l<2;l++){let c=Mt(l===0?"+":"-","zoom",()=>t.rig.zoomStep(l===0?1.25:.8));c.title=z("\u0E0B\u0E39\u0E21 (+/-)"),i.add(c,a?1500:1516,a?116+l*86:112+l*52,a?80:48,a?76:44)}this.windTitle=r(1450,14,13,"center",110);let o=Ge("canvas","wind");if(o.width=o.height=128,this.wind=i.add(o,1473,36,64,64),this._buildPanel(),this.banner=r(0,330,44,"center banner",1600,"fullw"),this.banner.style.height="200px",this.netLabel=r(0,250,26,"center gold",1600,"fullw"),this.replay=i.add(Mt(z("\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07"),"huge",()=>n.net?t.toMenu():t.restart()),640,540,320,90,"mid"),this.back=i.add(Mt(z("\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E19\u0E39"),"huge",()=>t.toMenu()),640,645,320,90,"mid"),this.replay.style.display=this.back.style.display="none",this.tip=Ge("div","tip"),this.tip.style.display="none",i.root.appendChild(this.tip),this.pause=new Hl(i,t,n),this.bannerTime=0,this.roundText="",this.netGone=!1,this.hintPulse=0,this.touch){let l=n.autoplay?null:n.controllers[n.local_team];this.touchControls=new zl(i,n,l,this),this.touchControls.setVisible(!!l)}n.on("round_started",(l,c,h)=>this._roundStarted(l,c,h)),n.on("turn_started",(l,c)=>this._turnStarted(l,c)),n.on("game_over",l=>this._gameOver(l)),this._cache=new Map}resize(e,t,n,i){this.layer.resize(e,t,n,i)}destroy(){this.layer.destroy()}_set(e,t,n){this._cache.get(t)!==n&&(this._cache.set(t,n),e.textContent=n)}_buildPanel(){let e=this.layer,t=this.touch,n=Ge("div","panel");e.add(n,t?430:10,756,t?820:Oh,110),this.cards=[],ft.forEach((o,l)=>{let c=lt(o),h=Mt("","card",()=>this._cardPressed(l)),d=Ge("img");d.src=c.icon,d.draggable=!1,h.appendChild(d),h.appendChild(Ge("span","key",String((l+1)%10)));let u=Ge("span","ammo ol");h.appendChild(u),h.addEventListener("mouseenter",()=>this._showTip(h,l)),h.addEventListener("mouseleave",()=>{this.tip.style.display="none"}),e.add(h,8+l*(Gl+5),10,Gl,Gl,"third",n),t&&(h.style.display="none"),this.cards.push({card:h,img:d,ammo:u,icon:c.icon})});let i=8+ft.length*(Gl+5)+6;t&&(this.current=Mt("","card current",()=>this.touchControls.openPicker()),this.currentImg=Ge("img"),this.currentImg.draggable=!1,this.current.appendChild(this.currentImg),this.current.appendChild(Ge("span","swap ol",z("\u0E41\u0E15\u0E30\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19"))),e.add(this.current,8,8,94,94,"third",n),i=114,this.hint=Ge("div","lbl ol gold"),this.hint.style.fontSize="20px",e.add(this.hint,434,712,null,30));let r=t?820:Oh;this.wName=e.add(Ge("div","lbl wname"),i,2,r-i-10,26,"third",n),this.wStats=e.add(Ge("div","lbl wstats"),i,28,r-i-10,18,"third",n),this.wDesc=e.add(Ge("div","lbl wdesc"),i,46,r-i-10,36,"third",n);let a=Ge("div","power");this.powerFill=Ge("div","fill"),a.appendChild(this.powerFill),t?e.add(a,i,88,r-i-10,14,"third",n):e.add(a,8,86,Oh-16,14,"third",n)}_cardPressed(e){let t=this.game;t.isTurnOf(t.local_team)&&!t.autoplay&&t.submitCommand({type:"weapon",team:t.local_team,index:e})}_panelUnit(){let e=this.game,t=e.autoplay?e.current_team:e.local_team;return e.active_unit&&e.active_unit.team===t?e.active_unit:null}update(e){let t=this.game;t.net&&this._updateNet();let n=t.active_unit;if(n){this._set(this.info,"info",z("\u0E23\u0E2D\u0E1A %d  \xB7  \u0E15\u0E32\u0E17\u0E35\u0E48 %d  -  %s: %s   %ds",t.round_number,t.turn_number,t.teamName(t.current_team),n.unit_name,Math.ceil(Math.max(t.turn_time_left,0)))),this.info.style.color=Bh[t.current_team];let c=t.upcomingUnits().map(h=>`${h.unit_name}(${t.teamName(h.team)})`);this._set(this.order,"order",z("\u0E15\u0E48\u0E2D\u0E44\u0E1B\u0E43\u0E19\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49: ")+(c.length?c.join("  \u203A  "):z("\u0E08\u0E1A\u0E23\u0E2D\u0E1A\u0E41\u0E25\u0E49\u0E27\u0E02\u0E36\u0E49\u0E19\u0E23\u0E2D\u0E1A\u0E43\u0E2B\u0E21\u0E48"))),this.powerFill.style.width=(n.charge*100).toFixed(1)+"%",this._set(this.buff,"buff",this._buffText(n))}else this._set(this.buff,"buff","");let i=t.currentWeaponId(),r=lt(i);this._set(this.wName,"wname",r.name),this._set(this.wStats,"wstats",this._statsText(r)),this._set(this.wDesc,"wdesc",z(r.desc)),this.current&&(this.currentImg.getAttribute("src")!==r.icon&&(this.currentImg.src=r.icon),this._updateHint(e)),this.skipBtn.style.display=!t.autoplay&&t.isTurnOf(t.local_team)?"":"none";let a=t.autoplay?t.current_team:t.local_team,o=this._panelUnit();ft.forEach((c,h)=>{let d=this.cards[h],u=h===t.team_weapon[t.current_team],f=t.ammoLeft(a,c),p=t.current_team===a?t.weaponAvailable(a,c):f!==0,x=f<0?"\u221E":"x"+f;if(c==="plasma"||c==="special"){let M=lt(t.weaponFor(c,o)).icon;d.icon!==M&&(d.icon=M,d.img.src=M)}c==="special"&&(u=!1,x=o?o.special_used?"x0":"x1":"");let m=lt(c);m.hp_ratio_max!==void 0&&!p&&f!==0?x="HP<=40%":m.min_round!==void 0&&t.round_number<m.min_round&&f!==0&&(x=z("\u0E23\u0E2D\u0E1A %d+",m.min_round)),this._set(d.ammo,"ammo"+h,x);let g="btn card"+(u?" sel":"")+(p?"":" off");d.card.className!==g&&(d.card.className=g)});let l="";for(let c=0;c<2;c++){let h=z("%s  \u0E40\u0E2B\u0E25\u0E37\u0E2D %d \u0E04\u0E19",t.teamName(c),t.aliveCount(c));t.team_boost[c]>0&&(h+=z("   (+) \u0E19\u0E31\u0E14\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E41\u0E23\u0E07\u0E02\u0E36\u0E49\u0E19 %d%%",Math.trunc(t.team_boost[c]*100)));let d=t.powerStage(t.team_rally[c]);d===1?h+=z("   \u0E44\u0E1F: \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E14\u0E32\u0E40\u0E21\u0E08 +%d%% (\u0E23\u0E2D\u0E1A 1/2)",Math.round(us[0]*100)):d===2&&(h+=z("   \u0E44\u0E1F: \u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E21\u0E14\u0E32\u0E40\u0E21\u0E08 +%d%% (\u0E23\u0E2D\u0E1A 2/2)",Math.round(us[1]*100)));let u=t.powerStage(t.team_curse[c]);u>0&&(h+=z("   \u0E42\u0E14\u0E19\u0E19\u0E49\u0E33: \u0E14\u0E32\u0E40\u0E21\u0E08 -%d%% (\u0E23\u0E2D\u0E1A %d/2)",Math.round(ha[u-1]*100),u)),t.powerStage(t.team_bloom[c])===1&&(h+=z("   \u0E44\u0E21\u0E49: \u0E15\u0E49\u0E19\u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E2E\u0E35\u0E25\u0E17\u0E31\u0E49\u0E07\u0E17\u0E35\u0E21 %d",ua));let f="";for(let p of t.units.filter(x=>x.team===c)){let x=p.hp/p.MAX_HP;f+=`<span class="seg"><span style="width:${(x*100).toFixed(0)}%;background:${x<=.4?cy[c]:Bh[c]}"></span></span>`}l+=`<div class="tline"><span>${hy(h)}</span>${f}</div>`}this._cache.get("teams")!==l&&(this._cache.set("teams",l),this.teams.innerHTML=l),this._drawWind(),this._set(this.windTitle,"wind",z("\u0E25\u0E21\u0E2A\u0E38\u0E23\u0E34\u0E22\u0E30 %d",Math.round(t.physics.wind.len()))),!t.isOver()&&this.bannerTime>0&&(this.bannerTime-=e,this.banner.style.opacity=Math.min(1,Math.max(0,this.bannerTime))),this.touchControls&&this.touchControls.update()}_drawWind(){let e=this.game,t=this.app.rig,n=this.wind,i=n.getContext("2d"),r=e.physics.wind,a=t.viewHeading(),o=t.up,l=a.cross(o).norm(),c=`${r.x.toFixed(2)},${r.z.toFixed(2)},${a.x.toFixed(2)},${a.z.toFixed(2)},${a.y.toFixed(2)}`;if(this._windKey===c)return;this._windKey=c,i.clearRect(0,0,128,128),i.fillStyle="rgba(0,0,0,0.45)",i.beginPath(),i.arc(64,64,52,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255,217,128,0.6)",i.lineWidth=3,i.beginPath(),i.arc(64,64,52,0,Math.PI*2),i.stroke(),i.fillStyle="rgba(255,255,255,0.5)",i.beginPath(),i.moveTo(64,6),i.lineTo(58,16),i.lineTo(70,16),i.fill();let h=r.dot(l)/wa*44,d=-r.dot(a)/wa*44,u=Math.hypot(h,d);if(u>2){i.strokeStyle=i.fillStyle="rgb(255,217,128)",i.lineWidth=6,i.beginPath(),i.moveTo(64-h,64-d),i.lineTo(64+h,64+d),i.stroke();let f=h/u,p=d/u,x=64+h,m=64+d;i.beginPath(),i.moveTo(x+f*12,m+p*12),i.lineTo(x-f*10-p*10,m-p*10+f*10),i.lineTo(x-f*10+p*10,m-p*10-f*10),i.fill()}}_updateHint(e){let t=this.game,n=0;for(let a=1;a<ft.length;a++)t.weaponAvailable(t.local_team,ft[a])&&n++;let i=t.isTurnOf(t.local_team)&&!t.autoplay&&n>0&&t.team_weapon[t.local_team]===0&&!this.touchControls.pickerOpened;this.hint.style.display=i?"":"none",this._set(this.hint,"hint",z("\u0E21\u0E35\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E1E\u0E34\u0E40\u0E28\u0E29\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E43\u0E0A\u0E49 %d \u0E41\u0E1A\u0E1A  \xB7  \u0E41\u0E15\u0E30\u0E23\u0E39\u0E1B\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E37\u0E2D\u0E01",n)),this.hintPulse+=e;let r=.5+.5*Math.sin(this.hintPulse*5);this.current.style.filter=i?`brightness(${1+r*.5})`:""}_showTip(e,t){let n=this.game,i=lt(n.weaponFor(ft[t],this._panelUnit()));this.tip.textContent=this._tooltip(i),this.tip.style.display="block";let r=e.getBoundingClientRect(),a=this.layer.root.getBoundingClientRect(),o=a.width/this.layer.w,l=this.tip.offsetWidth,c=this.tip.offsetHeight,h=Math.min(Math.max(8,(r.left-a.left)/o),this.layer.w-l-8);this.tip.style.left=h+"px",this.tip.style.top=(r.top-a.top)/o-c-24+"px"}_buffText(e){let t=[];return e.buffs.teleport&&t.push(z("\u0E19\u0E31\u0E14\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E27\u0E32\u0E23\u0E4C\u0E1B (\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E27\u0E38\u0E18\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49)")),e.buffs.dmg&&t.push(z("\u0E14\u0E32\u0E40\u0E21\u0E08 +%d%%",Math.round(e.buffs.dmg*100))),e.buffs.double&&t.push(z("\u0E22\u0E34\u0E07\u0E0B\u0E49\u0E33")),e.buffs.poison&&t.push(z("\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1E\u0E34\u0E29")),e.poison_turns>0&&t.push(z("\u0E15\u0E34\u0E14\u0E1E\u0E34\u0E29\u0E2D\u0E35\u0E01 %d \u0E15\u0E32",e.poison_turns)),e.barrier&&t.push(z("\u0E1A\u0E32\u0E40\u0E23\u0E35\u0E22")),e.power_bonus>.001?t.push(z("\u0E1E\u0E25\u0E31\u0E07\u0E18\u0E32\u0E15\u0E38 \u0E14\u0E32\u0E40\u0E21\u0E08 +%d%%",Math.round(e.power_bonus*100))):e.power_bonus<-.001&&t.push(z("\u0E1E\u0E25\u0E31\u0E07\u0E18\u0E32\u0E15\u0E38 \u0E14\u0E32\u0E40\u0E21\u0E08 -%d%%",Math.round(-e.power_bonus*100))),t.length?z("\u0E2A\u0E16\u0E32\u0E19\u0E30: ")+t.join("  \xB7  "):""}_tooltip(e){if(e.special)return`${e.name}
${z(e.desc)}
${z("\u0E15\u0E31\u0E27\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E40\u0E01\u0E21")}`;let t;e.friendly_safe?t=z("\u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E1E\u0E27\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19"):e.heal?t=z("\u0E44\u0E21\u0E48\u0E42\u0E14\u0E19\u0E1E\u0E27\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19 (\u0E2E\u0E35\u0E25\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E41\u0E17\u0E19)"):e.damage<=0?t=z("\u0E44\u0E21\u0E48\u0E21\u0E35\u0E14\u0E32\u0E40\u0E21\u0E08 \u0E41\u0E15\u0E48\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E16\u0E25\u0E48\u0E21\u0E17\u0E33\u0E43\u0E2B\u0E49\u0E1E\u0E27\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19\u0E23\u0E48\u0E27\u0E07\u0E44\u0E14\u0E49"):t=z("\u0E42\u0E14\u0E19\u0E1E\u0E27\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19\u0E14\u0E49\u0E27\u0E22 \u0E23\u0E30\u0E27\u0E31\u0E07!");let n=e.ammo===void 0?z("\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19 \u221E"):z("%d \u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E40\u0E01\u0E21",e.ammo);return`${e.name}
${z(e.desc)}
${this._statsText(e)}
${n} \xB7 ${t}`}_statsText(e){let t=[];if(e.special)return z("\u0E01\u0E14\u0E41\u0E25\u0E49\u0E27\u0E08\u0E1A\u0E15\u0E32\u0E17\u0E31\u0E19\u0E17\u0E35");if(e.element)t.push(z("\u0E18\u0E32\u0E15\u0E38%s",z(xn[e.element].name)));else if(e.elemental){let n=this._panelUnit();t.push(n?z("\u0E18\u0E32\u0E15\u0E38%s",z(xn[n.element].name)):z("\u0E18\u0E32\u0E15\u0E38\u0E15\u0E32\u0E21\u0E04\u0E19\u0E22\u0E34\u0E07"))}return e.heal?t.push(z("\u0E2E\u0E35\u0E25 %d",e.heal),z("\u0E14\u0E32\u0E40\u0E21\u0E08\u0E28\u0E31\u0E15\u0E23\u0E39 %d",e.damage),z("\u0E23\u0E31\u0E28\u0E21\u0E35 %d",e.heal_radius)):e.damage<=0?t.push(z("\u0E44\u0E21\u0E48\u0E21\u0E35\u0E14\u0E32\u0E40\u0E21\u0E08"),z("\u0E2B\u0E25\u0E38\u0E21\u0E01\u0E27\u0E49\u0E32\u0E07 %d",e.carve??e.radius)):(t.push(z("\u0E14\u0E32\u0E40\u0E21\u0E08 %d",e.damage)),e.direct_bonus&&t.push(z("+%d \u0E16\u0E49\u0E32\u0E42\u0E14\u0E19\u0E15\u0E23\u0E07",e.direct_bonus)),t.push(z("\u0E23\u0E31\u0E28\u0E21\u0E35\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14 %d",e.radius))),e.elev&&t.push(z("\u0E21\u0E38\u0E21 %d\xB0-%d\xB0",e.elev.x,e.elev.y)),e.bomblets&&t.push(z("\u0E25\u0E39\u0E01\u0E22\u0E48\u0E2D\u0E22 %d",e.bomblets)),e.shots&&t.push(z("\u0E22\u0E34\u0E07 %d \u0E04\u0E23\u0E31\u0E49\u0E07",e.shots)),e.spread&&t.push(z("%d \u0E19\u0E31\u0E14",e.spread)),e.root_radius&&t.push(z("\u0E27\u0E07\u0E15\u0E32\u0E02\u0E48\u0E32\u0E22 %d",e.root_radius)),t.join("   ")}_roundStarted(e,t,n){this.touchControls&&(this.touchControls.pickerOpened=!1);let i=this.game.teamName(t);this.roundText=n?z("\u0E23\u0E2D\u0E1A %d   \xB7   \u0E2A\u0E38\u0E48\u0E21\u0E41\u0E25\u0E49\u0E27: %s \u0E40\u0E23\u0E34\u0E48\u0E21\u0E01\u0E48\u0E2D\u0E19",e,i):z("\u0E23\u0E2D\u0E1A %d   \xB7   %s \u0E40\u0E23\u0E34\u0E48\u0E21\u0E01\u0E48\u0E2D\u0E19 (\u0E43\u0E0A\u0E49\u0E40\u0E27\u0E25\u0E32\u0E19\u0E49\u0E2D\u0E22\u0E2A\u0E38\u0E14)",e,i)}_turnStarted(e,t){let n=`${this.game.teamName(e)}  -  ${t.unit_name}`,i=1.6;this.roundText&&(n=this.roundText+`
`+n,this.roundText="",i=2.8);let r=this.game.eventText();this._set(this.event,"event",r?z("\u0E40\u0E2B\u0E15\u0E38\u0E01\u0E32\u0E23\u0E13\u0E4C: ")+r:""),r&&i>2&&(n+=`
`+r),this.banner.textContent=n,this.banner.style.color=Bh[e],this.bannerTime=i}_updateNet(){let e=this.game,t=e.net;!t.connected()&&!this.netGone&&!e.isOver()&&(this.netGone=!0,this.banner.textContent=z("\u0E2D\u0E35\u0E01\u0E1D\u0E48\u0E32\u0E22\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E01\u0E21\u0E41\u0E25\u0E49\u0E27"),this.banner.style.color="#fff",this.banner.style.opacity=1,this.bannerTime=9999,this.replay.textContent=z("\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E19\u0E39"),this.replay.style.display="",this.touchControls&&this.touchControls.setVisible(!1));let n="";this.netGone||(t.desync?n=z("\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2A\u0E2D\u0E07\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E15\u0E23\u0E07\u0E01\u0E31\u0E19"):e.net_wait>.5&&(n=z("\u0E23\u0E2D\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E08\u0E32\u0E01\u0E2D\u0E35\u0E01\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07..."))),this._set(this.netLabel,"net",n)}_gameOver(e){let t=this.game;this.replay.style.display="",this.back.style.display=t.net?"none":"",this.touchControls&&this.touchControls.setVisible(!1);let n;e<0?n=z("\u0E40\u0E2A\u0E21\u0E2D!   \u0E01\u0E14 R \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07"):e===t.local_team?n=z("\u0E0A\u0E19\u0E30\u0E41\u0E25\u0E49\u0E27!   \u0E01\u0E14 R \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07"):t.net?n=z("\u0E2D\u0E35\u0E01\u0E1D\u0E48\u0E32\u0E22\u0E0A\u0E19\u0E30"):n=z("\u0E1A\u0E2D\u0E17\u0E0A\u0E19\u0E30   \u0E01\u0E14 R \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07"),t.net&&(this.replay.textContent=z("\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E19\u0E39")),(this.touch||t.net)&&(n=n.split("   ")[0]),this.banner.textContent=n,this.banner.style.color="#fff",this.banner.style.opacity=1}},Bh=["rgb(255,209,77)","rgb(204,128,255)"],cy=["rgb(255,217,102)","rgb(230,168,166)"];function hy(s){return s.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}var Df=1/60,Nf=8,kh=class{constructor(){lu(),ma("debug")&&(We.debug=!0),ar(),document.body.classList.toggle("cjk",tc()),this.gl=document.getElementById("gl"),this.textCanvas=document.getElementById("text"),this.ui=document.getElementById("ui"),this.renderer=new Ol(this.gl,this.textCanvas),this.rig=new Bl(this.renderer.camera),this.match=null,this.hud=null,this.menu=null,this.paused=!1,this.acc=0,this.last=performance.now(),this.lastStage="drift",Su(),Mu(n=>this._key(n)),this._pointers(),window.addEventListener("resize",()=>this.resize()),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>this.resize());let e=()=>cs.unlock();window.addEventListener("pointerdown",e,{capture:!0}),window.addEventListener("keydown",e,{capture:!0}),nt.onStart=(n,i)=>this.startMatch(n,i);let t=new URLSearchParams(location.search);t.has("stage")&&In[t.get("stage")]?this.startMatch(t.get("stage"),t.has("seed")?+t.get("seed"):void 0):this.toMenu(),this.resize(),requestAnimationFrame(n=>this._frame(n))}fullscreen(){let e=document.documentElement,t=e.requestFullscreen?e.requestFullscreen():e.webkitRequestFullscreen?e.webkitRequestFullscreen():null;t&&t.then&&t.then(()=>{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}).catch(()=>{})}_clear(){this.hud&&(this.hud.destroy(),this.hud=null),this.menu&&(this.menu.destroy(),this.menu=null),this.match=null,this.paused=!1}toMenu(){nt.active&&(nt.active=!1),this._clear(),document.body.classList.toggle("cjk",tc()),this.renderer.setMenu(),this.menu=new kl(this.ui,this),this.resize()}restart(){this.startMatch(this.lastStage)}startMatch(e,t){this._clear(),this.lastStage=e,We.stage=e;let n=nt.active&&nt.connected();t===void 0&&(t=Math.random()*4294967296>>>0),n&&(t=nt.match_seed);let i=!n&&ma("autoplay"),r=n?nt.local_team:0,a=new ba({stage:e,seed:t,autoplay:i,net:n?nt:null,localTeam:r,makeControllers:()=>{let o=[null,null];for(let l=0;l<2;l++)n?o[l]=l===r?new cr:new Ta:i||l===1?o[l]=new Ea:o[l]=new cr;return o}});a.camera=this.rig,a.sfx=cs,a.start(),this.match=a,this.renderer.setWorld(a),this.rig.setup(a.physics,a.terrain,this.renderer.overview),this.hud=new Vl(this.ui,this,a),window.__match=a,this.acc=0,this.resize()}resize(){let e=window.visualViewport,t=Math.round(e?e.width:window.innerWidth),n=Math.round(e?e.height:window.innerHeight),i=Math.min(window.devicePixelRatio||1,2),r=Math.min(t/1600,n/900),a=t/r,o=n/r,l=getComputedStyle(document.documentElement),c=[parseFloat(l.getPropertyValue("--sal"))/r||0,parseFloat(l.getPropertyValue("--sar"))/r||0];this.renderer.resize(t,n,i,r);for(let h of[this.hud,this.menu])h&&h.resize(a,o,r,c)}_key(e){if(this.menu){this.menu.onKey(e);return}let t=this.match;if(!t)return;if(e.code==="KeyP"||e.code==="Escape"){this.hud.pause.toggle();return}if(e.code==="KeyR"&&t.isOver()){t.net?this.toMenu():this.restart();return}if(e.code==="Equal"||e.code==="NumpadAdd"){this.rig.zoomStep(1.25);return}if(e.code==="Minus"||e.code==="NumpadSubtract"){this.rig.zoomStep(.8);return}if(this.paused)return;let n=t.controllers[t.local_team];n&&n.onKey&&n.onKey(e)}_pointers(){let e=new Map,t=0,n=this.gl;n.addEventListener("contextmenu",r=>r.preventDefault()),n.addEventListener("pointerdown",r=>{e.set(r.pointerId,{x:r.clientX,y:r.clientY});try{n.setPointerCapture(r.pointerId)}catch{}if(e.size===2){let[a,o]=[...e.values()];t=Math.hypot(a.x-o.x,a.y-o.y)}}),n.addEventListener("pointermove",r=>{let a=e.get(r.pointerId);if(!a)return;let o=r.clientX-a.x,l=r.clientY-a.y;if(a.x=r.clientX,a.y=r.clientY,e.size===1)this.rig.drag(o,l);else if(e.size===2){let[c,h]=[...e.values()],d=Math.hypot(c.x-h.x,c.y-h.y);t>0&&d>0&&this.rig.zoomStep(d/t),t=d}});let i=r=>{e.delete(r.pointerId),t=0};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("wheel",r=>{r.preventDefault(),this.rig.zoomStep(r.deltaY<0?1.12:1/1.12)},{passive:!1})}_frame(e){requestAnimationFrame(i=>this._frame(i));let t=Math.min(.1,(e-this.last)/1e3);this.last=e;let n=this.match;if(n){let i=!this.paused||n.net;if(i){this.acc+=t;let r=0;for(;this.acc>=Df&&r<Nf;)n.physicsTick(),this.acc-=Df,r++;r===Nf&&(this.acc=0),n.frameUpdate(tr[We.guide][1])}this.renderer.render(i?t:0,n,this.rig),this.hud.update(t)}else this.renderer.renderMenu(t)}};window.addEventListener("DOMContentLoaded",()=>{window.app=new kh});
