import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const _0='#DIV/0!',_1='#VALUE!',_2='#REF!',_3='#NAME?',_4='#N/A',_5='#NUM!';
const E=c=>({e:c}),e=v=>v?.e;
let M,U;
const K=/\d+\.?\d*|"(?:[^"]|"")*"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?|\w+|<>|<=|>=|[-+*/^&=<>%(),]/g;
function P(s){const T=s.match(K)||[];let i=0;
const o=v=>T[i]===v;
const b=(n,x)=>()=>{let a=n();while(x.includes(T[i]))a=['b',T[i++],a,n()];return a};
const r=()=>{const t=T[i++];
if(t==+t)return['l',+t];
if(t[0]=='"')return['l',t.slice(1,-1).replaceAll('""','"')];
if(/\d/.test(t)){const w=t.replaceAll('$','').split(':'),a=y=>[y.charCodeAt(0)-64,+y.slice(1)],p=a(w[0]),q=w[1]?a(w[1]):p;s=[p,q].sort((x,y)=>x[0]-y[0]||x[1]-y[1]);return['g',[s[0][0],s[0][1],s[1][0],s[1][1]],w.length==1]}
if(t[0]=='('){const x=c();return i++,x}
const w=t.toUpperCase();
if(o('(')){i++;const a=[];if(!o(')')){do{a.push(c())}while(o(',')&&i++)}i++;return['f',w,a]}
return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w]};
const u=()=>o('-')||o('+')?['u',T[i++],u()]:r();
const p=()=>{let a=u();for(;o('%');i++)a=['p',0,a];return a};
const c=b(b(b(b(b(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return c()}
const H=22091616e5;
function W(t){const L=new Map(),R=[];
for(const l of t.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),x={c:f.charCodeAt(0)-64,r:+f.slice(1)};
if(s[0]=='='){x.a=P(s.slice(1));x.b=new RegExp('\\$?'+f[0]+'\\$?'+f.slice(1)+'(?!\\d)').test(s);R.push(f)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s==+s?+s:s;
L.set(x.r*32+x.c,x)}
const v=(c,r)=>{const x=L.get(r*32+c);if(!x?.a)return x?.v??null;if(x.b)return E('#CIRC!');if(x.v!==undefined)return x.v;x.b=1;x.v=j(x.a)??0;x.b=0;return x.v};
const J=x=>isFinite(x)?x:E(_5);
const T=/^\s*([+-]?\d+\.?\d*(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const n=x=>typeof x=='number'?x:x===null?0:e(x)?x:typeof x=='boolean'?+x:(M=T.exec(x))?M[2]?+M[1]/100:+M[1]:E(_1);
const S=x=>typeof x=='string'?x:x===null?'':e(x)?x:typeof x=='boolean'?x?'TRUE':'FALSE':x===0?'0':''+ +x.toPrecision(15);
const B=x=>typeof x=='boolean'?x:e(x)?x:x===null?false:typeof x=='number'?x!=0:(U=x.toUpperCase())=='TRUE'||U=='FALSE'?U=='TRUE':E(_1);
const k=x=>typeof x=='number'?0:typeof x=='string'?1:2;
const d=x=>typeof x=='number'?0:typeof x=='string'?'':false;
const Q=(a,b)=>{a=a===null?d(b):a;b=b===null?d(a):b;
const x=k(a),y=k(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=x=>x[0]=='g'?x[1]:null;
const co=(q,w)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(w??q[2]);c++)o.push(v(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);
if(q){for(const y of co(q)){if(e(y))return y;typeof y=='number'&&o.push(y)}}
else{const y=n(j(x));if(e(y))return y;o.push(y)}}return o};
const lk=(x,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){const y=l[i];if(y===null||e(y)||k(y)!=k(x))continue;const o=Q(y,x);if(t==0){if(o==0)return i}else if(t==1?o<=0:o>=0)f=i;else break}return f};
const wh=x=>e(x)?x:Math.trunc(x);
const w2=a=>wh(n(j(a)));
const sd=(a,l)=>{const t=S(j(a[0]));if(e(t))return t;const x=a.length==2?w2(a[1]):1;if(e(x))return x;if(x<0)return E(_1);return l?t.slice(0,x):x==0?'':t.slice(-x)};
const pt=(a,x)=>{let r=n(j(a[0]));if(e(r))return r;r=Math.floor(r);if(r<61||r>2958465)return E(_5);const y=new Date(r*864e5-H);return[y.getUTCFullYear(),y.getUTCMonth()+1,y.getUTCDate()][x]};
const FN={SUM:a=>{const x=nm(a);if(e(x))return x;return J(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=nm(a);if(e(x))return x;return x.length?J(x.reduce((s,y)=>s+y,0)/x.length):E(_0)},
MIN:a=>{const x=nm(a);if(e(x))return x;return x.length?Math.min(...x):0},
MAX:a=>{const x=nm(a);if(e(x))return x;return x.length?Math.max(...x):0},
COUNT:a=>{let x=0;for(const y of a){const q=rc(y);if(q){for(const z of co(q))typeof z=='number'&&x++}else{const z=j(y);if(typeof z=='number')x++;else if(typeof z=='boolean'||(typeof z=='string'&&!e(n(z))))x++}}return x},
IF:a=>{const c=B(j(a[0]));if(e(c))return c;return c?j(a[1]):a.length==3?j(a[2]):false},
VLOOKUP:a=>{const x=j(a[0]);if(e(x))return x;if(x===null)return E(_4);const q=rc(a[1]);if(!q)return E(_1);const c=w2(a[2]);if(e(c))return c;const p=a.length==4?B(j(a[3])):true;if(e(p))return p;if(c<1)return E(_1);if(c>q[2]-q[0]+1)return E(_2);const y=lk(x,co(q,q[0]),p?1:0);return y<0?E(_4):v(q[0]+c-1,q[1]+y)},
INDEX:a=>{const q=rc(a[0]);if(!q)return E(_1);let r=w2(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=w2(a[2]);if(e(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E(_1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(_2);return v(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const x=j(a[0]);if(e(x))return x;if(x===null)return E(_4);const q=rc(a[1]);if(!q)return E(_1);let t=1;if(a.length==3){t=w2(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E(_4);const y=lk(x,co(q),t);return y<0?E(_4):y+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const y of q?co(q):[j(x)]){const t=S(y);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=S(j(a[0]));return e(t)?t:t.length},
DATE:a=>{const p=[];for(const x of a){const y=w2(x);if(e(y))return y;p.push(y)}const[y,m,d]=p;if(y<1900||y>9999)return E(_5);const r=(Date.UTC(y,m-1,d)+H)/864e5;return r>=61&&r<=2958465?r:E(_5)},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function j(x){const q=x[0];
if(q=='l')return x[1];
if(q=='n')return E(_3);
if(q=='g')return x[2]?v(x[1][0],x[1][1]):E(_1);
if(q=='u'){const y=j(x[2]);if(x[1]=='+')return y;const z=n(y);return e(z)?z:-z||0}
if(q=='p'){const y=n(j(x[2]));return e(y)?y:y/100}
if(q=='f'){const f=FN[x[1]];return f?f(x[2]):E(_3)}
const o=x[1],a=j(x[2]),b=j(x[3]);
if(o=='&'){const s=S(a);if(e(s))return s;const t=S(b);return e(t)?t:s+t}
if(o[1]||o=='='||o=='<'||o=='>'){if(e(a))return a;if(e(b))return b;const y=Q(a,b);return o=='<>'?y!=0:o=='='?y==0:o[0]=='<'?(o[1]?y<=0:y<0):o[1]?y>=0:y>0}
const y=n(a);if(e(y))return y;const z=n(b);if(e(z))return z;
if(o!='^'){const r={'+':y+z,'-':y-z,'*':y*z,'/':z==0?E(_0):y/z}[o];return e(r)?r:J(r)}
if(y==0)return z==0?E(_5):z<0?E(_0):0;
return J(Math.pow(y,z))}
const fm=x=>e(x)?x.e:typeof x=='boolean'?(x?'TRUE':'FALSE'):typeof x=='string'?JSON.stringify(x):x===null?'0':x+'';
return R.map(f=>f+'\t'+fm(v(f.charCodeAt(0)-64,+f.slice(1)))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
