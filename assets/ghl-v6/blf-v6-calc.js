(function(){
function init(){

var root=document.getElementById('blf-v6')?.querySelector('#blf-cx');
if(!root||root.getAttribute('data-ready'))return;
root.setAttribute('data-ready','1');

/* ---------- data (copied exactly from the original tool's tables) ---------- */
var CPI={"1913": 9.9, "1914": 10.0, "1915": 10.1, "1916": 10.9, "1917": 12.8, "1918": 15.0, "1919": 17.3, "1920": 20.0, "1921": 17.9, "1922": 16.8, "1923": 17.1, "1924": 17.1, "1925": 17.5, "1926": 17.7, "1927": 17.4, "1928": 17.1, "1929": 17.1, "1930": 16.7, "1931": 15.2, "1932": 13.7, "1933": 13.0, "1934": 13.4, "1935": 13.7, "1936": 13.9, "1937": 14.4, "1938": 14.1, "1939": 13.9, "1940": 14.0, "1941": 14.7, "1942": 16.3, "1943": 17.3, "1944": 17.6, "1945": 18.0, "1946": 19.5, "1947": 22.3, "1948": 24.1, "1949": 23.8, "1950": 24.1, "1951": 26.0, "1952": 26.5, "1953": 26.7, "1954": 26.9, "1955": 26.8, "1956": 27.2, "1957": 28.1, "1958": 28.9, "1959": 29.1, "1960": 29.6, "1961": 29.9, "1962": 30.2, "1963": 30.6, "1964": 31.0, "1965": 31.5, "1966": 32.4, "1967": 33.4, "1968": 34.8, "1969": 36.7, "1970": 38.8, "1971": 40.5, "1972": 41.8, "1973": 44.4, "1974": 49.3, "1975": 53.8, "1976": 56.9, "1977": 60.6, "1978": 65.2, "1979": 72.6, "1980": 82.4, "1981": 90.9, "1982": 96.5, "1983": 99.6, "1984": 103.9, "1985": 107.6, "1986": 109.6, "1987": 113.6, "1988": 118.3, "1989": 124.0, "1990": 130.7, "1991": 136.2, "1992": 140.3, "1993": 144.5, "1994": 148.2, "1995": 152.4, "1996": 156.9, "1997": 160.5, "1998": 163.0, "1999": 166.6, "2000": 172.2, "2001": 177.1, "2002": 179.9, "2003": 184.0, "2004": 188.9, "2005": 195.3, "2006": 201.6, "2007": 207.3, "2008": 215.3, "2009": 214.5, "2010": 218.1, "2011": 224.9, "2012": 229.6, "2013": 233.0, "2014": 236.7, "2015": 237.0, "2016": 240.0, "2017": 245.1, "2018": 251.1, "2019": 255.7, "2020": 258.8, "2021": 271.0, "2022": 292.6, "2023": 304.7, "2024": 313.2, "2025": 320.5, "2026": 326.9};
var STATES={"Alabama": {"rate": 0.41, "ratio": 10.0}, "Alaska": {"rate": 1.17, "ratio": 100.0}, "Arizona": {"rate": 0.62, "ratio": 10.0}, "Arkansas": {"rate": 0.62, "ratio": 20.0}, "California": {"rate": 0.76, "ratio": 100.0}, "Colorado": {"rate": 0.51, "ratio": 7.15}, "Connecticut": {"rate": 2.15, "ratio": 70.0}, "Delaware": {"rate": 0.58, "ratio": 100.0}, "District of Columbia": {"rate": 0.57, "ratio": 100.0}, "Florida": {"rate": 0.89, "ratio": 100.0}, "Georgia": {"rate": 0.87, "ratio": 40.0}, "Hawaii": {"rate": 0.29, "ratio": 100.0}, "Idaho": {"rate": 0.63, "ratio": 100.0}, "Illinois": {"rate": 2.23, "ratio": 33.33}, "Indiana": {"rate": 0.81, "ratio": 100.0}, "Iowa": {"rate": 1.52, "ratio": 54.6}, "Kansas": {"rate": 1.43, "ratio": 11.5}, "Kentucky": {"rate": 0.83, "ratio": 100.0}, "Louisiana": {"rate": 0.56, "ratio": 10.0}, "Maine": {"rate": 1.28, "ratio": 100.0}, "Maryland": {"rate": 1.04, "ratio": 100.0}, "Massachusetts": {"rate": 1.15, "ratio": 100.0}, "Michigan": {"rate": 1.48, "ratio": 50.0}, "Minnesota": {"rate": 1.08, "ratio": 100.0}, "Mississippi": {"rate": 0.79, "ratio": 10.0}, "Missouri": {"rate": 0.93, "ratio": 19.0}, "Montana": {"rate": 0.83, "ratio": 1.35}, "Nebraska": {"rate": 1.67, "ratio": 100.0}, "Nevada": {"rate": 0.6, "ratio": 35.0}, "New Hampshire": {"rate": 2.05, "ratio": 100.0}, "New Jersey": {"rate": 2.49, "ratio": 100.0}, "New Mexico": {"rate": 0.8, "ratio": 33.33}, "New York": {"rate": 1.73, "ratio": 100.0}, "North Carolina": {"rate": 0.8, "ratio": 100.0}, "North Dakota": {"rate": 1.0, "ratio": 50.0}, "Ohio": {"rate": 1.53, "ratio": 35.0}, "Oklahoma": {"rate": 0.9, "ratio": 11.0}, "Oregon": {"rate": 0.93, "ratio": 100.0}, "Pennsylvania": {"rate": 1.51, "ratio": 100.0}, "Rhode Island": {"rate": 1.4, "ratio": 100.0}, "South Carolina": {"rate": 0.57, "ratio": 4.0}, "South Dakota": {"rate": 1.24, "ratio": 100.0}, "Tennessee": {"rate": 0.64, "ratio": 25.0}, "Texas": {"rate": 1.74, "ratio": 100.0}, "Utah": {"rate": 0.58, "ratio": 50.0}, "Vermont": {"rate": 1.9, "ratio": 100.0}, "Virginia": {"rate": 0.82, "ratio": 100.0}, "Washington": {"rate": 0.92, "ratio": 100.0}, "West Virginia": {"rate": 0.59, "ratio": 60.0}, "Wisconsin": {"rate": 1.73, "ratio": 100.0}, "Wyoming": {"rate": 0.61, "ratio": 9.5}};

/* ---------- helpers ---------- */
function N(x){x=Number(x);return isFinite(x)?x:0}
var F0=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
var F2=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2});
function m0(x){return F0.format(N(x))}
function m2(x){return F2.format(N(x))}
function pc(x,d){return N(x).toFixed(d==null?1:d)+'%'}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function ymo(n){n=Math.max(0,Math.round(n));var y=Math.floor(n/12),m=n%12,o=[];if(y)o.push(y+' yr');if(m||!y)o.push(m+' mo');return o.join(' ')}

var IC={
home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
coins:'<circle cx="9" cy="9" r="6"/><path d="M9 6v6M7 10.5c0 .8.9 1.5 2 1.5s2-.7 2-1.5S10.1 9 9 9 7 8.3 7 7.5 7.9 6 9 6s2 .7 2 1.5"/><path d="M15 6.3A6 6 0 0 1 15.5 18 6 6 0 0 1 9.6 14.8"/>',
trend:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
dollar:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5v11M9.2 14.6c0 1.2 1.2 2 2.8 2s2.8-.8 2.8-2-1.2-1.7-2.8-2.2S9.2 11 9.2 9.9c0-1.2 1.2-2 2.8-2s2.8.8 2.8 2"/>',
landmark:'<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.7 10v8M14.3 10v8M19 10v8"/><path d="M3 20h18"/>',
receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
reset:'<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.1"/>',
pct:'<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
shield:'<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
wallet:'<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11"/><circle cx="16" cy="13.5" r="1.2"/>',
bars:'<path d="M5 20V10M12 20V4M19 20v-7"/>',
piggy:'<path d="M5 11a7 6 0 0 1 12-3h2v3.5l1.5 1v3L18 16v3h-3v-2H9v2H6v-3.5A5 5 0 0 1 5 11z"/><path d="M15 11.5v.1"/>'
};
function ico(n,s){s=s||22;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>'}

/* ---------- calculators: math (ported from the original, same formulas) ---------- */
function mortgage(s){
 var a=N(s.price),r=N(s.dpPct),f=N(s.dpVal),x=N(s.rate),y=N(s.term),w=N(s.taxRate),O=N(s.ins),G=N(s.hoa),H=N(s.pmi);
 var U=Math.max(a-f,0),i=x/12/100,n=Math.min(y*12,1200),C=0;
 if(i===0){C=n>0?U/n:0}else{C=U*(i*Math.pow(1+i,n))/(Math.pow(1+i,n)-1)}
 if(isNaN(C)||!isFinite(C))C=0;
 var P=a*(w/100)/12,tt=O/12,dt=G,j=r<20?U*(H/100)/12:0,k=C+P+tt+dt+j;
 var W=[],I=U,st=0;
 for(var t=1;t<=n;t++){var be=I*i,aa=Math.min(C-be,I);st+=be;I=Math.max(I-aa,0);W.push({period:t,payment:aa+be,principal:aa,interest:be,totalInterest:st,balance:I});if(I<=0)break}
 var A=[],yp=0,yi=0;
 W.forEach(function(u){yp+=u.principal;yi+=u.interest;if(u.period%12===0||u.period===W.length){A.push({period:Math.ceil(u.period/12),payment:yp+yi,principal:yp,interest:yi,totalInterest:u.totalInterest,balance:u.balance});yp=0;yi=0}});
 return {loan:U,pi:C,tax:P,ins:tt,hoa:dt,pmi:j,total:k,totalInterest:st,totalPI:U+st,monthly:W,annual:A};
}
function loan(s){
 var a=N(s.amount),r=N(s.rate),f=N(s.term),y=N(s.extraM),S=N(s.extraY),w=N(s.oneTime),O=N(s.oneMonth);
 var X=Math.min(s.unit==='years'?f*12:f,1200),Z=r/12/100,Q=0;
 if(Z===0){Q=X>0?a/X:0}else{Q=a*(Z*Math.pow(1+Z,X))/(Math.pow(1+Z,X)-1)}
 if(isNaN(Q)||!isFinite(Q))Q=0;
 var rows=[],bal=a,J=0,cnt=0;
 for(var m=1;m<=X&&!(bal<=0);m++){
  cnt++;var ct=bal*Z,yt=Math.min(Q,bal+ct),Bt=0;
  if(y>0)Bt+=y; if(S>0&&m%12===0)Bt+=S; if(w>0&&m===O)Bt+=w;
  var tot=yt+Bt,ve=Math.min(ct,bal),Oe=tot-ve; if(Oe>bal)Oe=bal;
  var na=Oe+ve; J+=ve; bal=Math.max(bal-Oe,0);
  rows.push({period:m,payment:na,principal:Oe,interest:ve,totalInterest:J,balance:bal});
  if(bal<=0)break;
 }
 var A=[],ap=0,ai=0,apay=0;
 rows.forEach(function(u){ap+=u.principal;ai+=u.interest;apay+=u.payment;if(u.period%12===0||u.period===rows.length){A.push({period:Math.ceil(u.period/12),payment:apay,principal:ap,interest:ai,totalInterest:u.totalInterest,balance:u.balance});ap=0;ai=0;apay=0}});
 var dt=0; if(Z===0){dt=0}else{dt=Q*X-a}
 return {std:Q,first:(rows[0]&&rows[0].payment)||Q,totalInterest:J,totalCost:a+J,saved:Math.max(dt-J,0),monthsSaved:Math.max(X-cnt,0),months:cnt,monthly:rows,annual:A,X:X};
}
function invest(s){
 var a=N(s.start),r=N(s.rate),f=Math.min(N(s.years),100),d=N(s.contrib),x=s.freq,y=s.comp;
 var w=y==='daily'?365:y==='monthly'?12:1,z=r/100/w,O=a,M=a,G=0,rows=[],H=f*12;
 for(var j=1;j<=H;j++){
  var g=Math.pow(1+z,w/12),u=O*(g-1);O+=u;G+=u;
  var at=0; if(x==='monthly'||(x==='annually'&&j%12===0)){at=d}else if(x==='weekly'){at=d*4.33}
  O+=at;M+=at;rows.push({period:j,balance:O,contributed:M,interest:G});
 }
 var A=[];rows.forEach(function(u){if(u.period%12===0||u.period===rows.length)A.push({period:Math.ceil(u.period/12),balance:u.balance,contributed:u.contributed,interest:u.interest})});
 return {end:O,deposits:M,interest:G,annual:A,start:a};
}
function inflHist(s){
 var r=N(s.hAmt),f=N(s.yFrom),d=N(s.yTo);
 var M=CPI[f]||100,G=CPI[d]||100,q=G/M,H=r*q,Fp=(G-M)/M*100,X=0,Z=Math.abs(d-f);
 if(Z>0&&q>0)X=(Math.pow(q,1/Z)-1)*100;
 var yrs=Object.keys(CPI).map(Number).sort(function(a,b){return a-b}).filter(function(c){return c>=Math.min(f,d)&&c<=Math.max(f,d)});
 return {res:H,change:Fp,cagr:X,q:q,cFrom:CPI[f]||0,cTo:CPI[d]||0,yrs:yrs};
}
function inflFut(s){
 var x=N(s.fAmt),y=N(s.fYears),S=N(s.fRate);
 var J=Math.pow(1+S/100,y),nt=x*J,U=1/J*100,at=x/J,pts=[];
 for(var c=0;c<=y;c+=Math.max(Math.ceil(y/12),1)){var P=Math.pow(1+S/100,c);pts.push({year:c,cost:x*P,worth:x/P})}
 return {cost:nt,left:U,equiv:at,pts:pts};
}
function ptax(s){
 var a=N(s.value),f=N(s.rate),d=N(s.ratio),x=N(s.homestead),y=N(s.growth);
 var M=Math.round(a*(d/100)),G=Math.max(M-x,0),q=G*(f/100),Z=[],Q=q,et=0;
 for(var nt=1;nt<=30;nt++){et+=Q;Z.push({year:nt,tax:Q,cum:et});Q=Q*(1+y/100)}
 return {assessed:M,taxable:G,annual:q,monthly:q/12,quarterly:q/4,semi:q/2,proj:Z,total30:et};
}
var BR={
 single:[[11600,.1],[47150,.12],[100525,.22],[191950,.24],[243725,.32],[609350,.35],[Infinity,.37]],
 married:[[23200,.1],[94300,.12],[201050,.22],[383900,.24],[487450,.32],[731200,.35],[Infinity,.37]],
 head:[[16550,.1],[63100,.12],[100500,.22],[191950,.24],[243700,.32],[609300,.35],[Infinity,.37]]
};
function incTax(s){
 var a=N(s.gross),r=s.status,f=N(s.pretax),d=N(s.stateRate);
 var b={single:15000,married:30000,head:22500}[r];
 var S=Math.max(a-f,0),Nn=Math.max(S-b,0),tx=0,prev=0,br=BR[r];
 for(var i=0;i<br.length;i++){if(Nn>br[i][0]){tx+=(br[i][0]-prev)*br[i][1];prev=br[i][0]}else{tx+=(Nn-prev)*br[i][1];break}}
 var M=Math.min(a,168600)*.062,G=r==='married'?250000:200000,q=a*.0145,H=Math.max(0,a-G)*.009,Fm=q+H,X=M+Fm,Z=Nn*(d/100);
 var Q=Math.max(a-f-tx-X-Z,0),et=a>0?(tx+X+Z)/a*100:0;
 return {std:b,taxable:Nn,fed:tx,fica:X,ss:M,medicare:Fm,addl:H,state:Z,take:Q,eff:et,gross:a,pretax:f};
}

/* ---------- view helpers ---------- */
var CH={},seq=0;
function niceMax(v){if(v<=0)return 1;var p=Math.pow(10,Math.floor(Math.log(v)/Math.LN10)),n=v/p,m=n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10;return m*p}
function shortM(v){var a=Math.abs(v);if(a>=1e9)return '$'+(v/1e9).toFixed(a%1e9?1:0)+'B';if(a>=1e6)return '$'+(v/1e6).toFixed(a%1e6?1:0)+'M';if(a>=1e3)return '$'+(v/1e3).toFixed(a%1e3?1:0)+'K';return '$'+Math.round(v)}
function chart(o){
 var id='c'+(++seq),W=640,H=270,pl=58,pr=14,pt=14,pb=34,n=o.labels.length,mx=0;
 o.series.forEach(function(s){s.vals.forEach(function(v){if(v>mx)mx=v})});
 var top=niceMax(mx||1),iw=W-pl-pr,ih=H-pt-pb;
 var X=function(i){return pl+(n>1?i/(n-1):.5)*iw},Y=function(v){return pt+ih-(Math.max(v,0)/top)*ih};
 var g='',k,i;
 for(k=0;k<=4;k++){var yy=pt+ih*k/4;g+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+yy+'" y2="'+yy+'" stroke="#d8e1ea" stroke-width="1"/><text x="'+(pl-8)+'" y="'+(yy+4)+'" text-anchor="end">'+o.yf(top*(4-k)/4)+'</text>'}
 var step=Math.max(1,Math.ceil(n/6));
 for(i=0;i<n;i+=step){g+='<text x="'+X(i)+'" y="'+(H-10)+'" text-anchor="'+(i===0?'start':'middle')+'">'+esc(o.labels[i])+'</text>'}
 o.series.forEach(function(s){
  var d='';s.vals.forEach(function(v,j){d+=(j?'L':'M')+X(j).toFixed(1)+' '+Y(v).toFixed(1)});
  if(s.area)g+='<path d="'+d+'L'+X(n-1).toFixed(1)+' '+Y(0)+'L'+X(0).toFixed(1)+' '+Y(0)+'Z" fill="'+s.color+'" opacity=".14"/>';
  g+='<path d="'+d+'" fill="none" stroke="'+s.color+'" stroke-width="3"'+(s.dash?' stroke-dasharray="7 6"':'')+' stroke-linejoin="round" stroke-linecap="round"/>';
 });
 CH[id]={o:o,W:W,pl:pl,pr:pr,n:n};
 var lg='<div class="cx-clg">'+o.series.map(function(s){return '<span><i style="background:'+s.color+'"></i>'+esc(s.name)+'</span>'}).join('')+'</div>';
 return '<div class="cx-cw" data-cid="'+id+'"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(o.title)+'">'+g+'</svg><div class="cx-guide"></div><div class="cx-tip"></div></div>'+lg;
}
function donut(items,cTop,cBot){
 var r=70,c=2*Math.PI*r,acc=0,tot=0,s='';
 items.forEach(function(t){tot+=t.v});
 items.forEach(function(t){var len=tot>0?t.v/tot*c:0;s+='<circle cx="100" cy="100" r="'+r+'" fill="none" stroke="'+t.c+'" stroke-width="30" stroke-dasharray="'+len.toFixed(2)+' '+(c-len).toFixed(2)+'" stroke-dashoffset="'+(-acc).toFixed(2)+'" transform="rotate(-90 100 100)"/>';acc+=len});
 return '<svg viewBox="0 0 200 200" role="img" aria-label="Where gross pay goes"><circle cx="100" cy="100" r="'+r+'" fill="none" stroke="#e3eaf0" stroke-width="30"/>'+s+'<text x="100" y="94" text-anchor="middle" font-size="11" font-weight="500" style="fill:#4f5964">'+esc(cTop)+'</text><text x="100" y="116" text-anchor="middle" font-size="19" font-weight="700">'+esc(cBot)+'</text></svg>';
}
function hero(k,big,sub,minis){
 return '<div class="cx-hero"><span class="cx-k">'+k+'</span><span class="cx-big">'+big+'</span><span class="cx-sub">'+sub+'</span>'+(minis?'<div class="cx-mini">'+minis.map(function(m){return '<span><span class="cx-ml">'+m[0]+'</span><span class="cx-mv">'+m[1]+'</span></span>'}).join('')+'</div>':'')+'</div>';
}
function stat(ic,l,v,cls){return '<div class="cx-stat '+(cls||'')+'"><span class="cx-ico">'+ico(ic,22)+'</span><span><span class="cx-sl">'+l+'</span><span class="cx-sv">'+v+'</span></span></div>'}
function card(title,body,ctl){return '<div class="cx-card"><div class="cx-ch"><h3>'+title+'</h3>'+(ctl||'')+'</div>'+body+'</div>'}
function table(cols,rows){
 return '<div class="cx-tw"><table class="cx-tbl"><thead><tr>'+cols.map(function(c){return '<th scope="col">'+c+'</th>'}).join('')+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(c,i){return '<td'+(i===r.length-1?' class="b"':'')+'>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>';
}
function toggle(act,cur,opts){return '<div class="cx-seg" role="group">'+opts.map(function(o){return '<button type="button" data-act="'+act+'" data-v="'+o[0]+'"'+(cur===o[0]?' class="on" aria-pressed="true"':' aria-pressed="false"')+'>'+o[1]+'</button>'}).join('')+'</div>'}
function sched(R,s,first){
 var yearly=s.sched!=='monthly',rows=(yearly?R.annual:R.monthly).map(function(u){return [(yearly?'Year ':'Month ')+u.period,m0(u.payment),m0(u.principal),m0(u.interest),m0(u.balance)]});
 return card('Payment schedule',table([yearly?'Year':'Month','Payment','Principal','Interest','Balance'],rows),toggle('sched',yearly?'yearly':'monthly',[['yearly','Yearly'],['monthly','Monthly']]));
}

/* ---------- views ---------- */
function vMortgage(R,s){
 var parts=[['Principal and interest',R.pi,'#183c5a'],['Property tax',R.tax,'#247F82'],['Home insurance',R.ins,'#D4AF37'],['HOA dues',R.hoa,'#18A1B5'],['Mortgage insurance (PMI)',R.pmi,'#7b8896']].filter(function(p,i){return i===0||p[1]>0});
 var tot=R.total||1;
 var bar='<div class="cx-bar" role="img" aria-label="Monthly payment split">'+parts.map(function(p){return '<span style="width:'+(p[1]/tot*100).toFixed(2)+'%;background:'+p[2]+'"></span>'}).join('')+'</div>';
 var leg='<ul class="cx-leg">'+parts.map(function(p){return '<li><span class="sw" style="background:'+p[2]+'"></span><span class="nm">'+p[0]+'</span><span class="vl">'+m0(p[1])+'</span><span class="pc">'+pc(p[1]/tot*100,0)+'</span></li>'}).join('')+'</ul>';
 var lb=['Yr 0'].concat(R.annual.map(function(u){return 'Yr '+u.period}));
 var ch=chart({title:'Loan balance and interest paid over time',labels:lb,yf:shortM,fmt:m0,series:[{name:'Loan balance',color:'#225279',area:true,vals:[R.loan].concat(R.annual.map(function(u){return u.balance}))},{name:'Interest paid so far',color:'#D4AF37',vals:[0].concat(R.annual.map(function(u){return u.totalInterest}))}]});
 return hero('Estimated monthly payment',m0(R.total),'Principal and interest, plus the property tax, insurance, HOA and PMI you entered.',[['Loan amount',m0(R.loan)],['Total interest',m0(R.totalInterest)],['Principal plus interest',m0(R.totalPI)]])
  +card('Where each payment goes',bar+leg)
  +card('Balance and interest over time',ch)
  +sched(R,s);
}
function vLoan(R,s){
 var extra=N(s.extraM)>0||N(s.extraY)>0||N(s.oneTime)>0;
 var sub=extra?('With your extra payments you finish in '+ymo(R.months)+' and keep about '+m0(R.saved)+' in interest.'):'Add extra payments below to see how much sooner you could be done.';
 var lb=['Yr 0'].concat(R.annual.map(function(u){return 'Yr '+u.period}));
 var ch=chart({title:'Loan balance and interest paid over time',labels:lb,yf:shortM,fmt:m0,series:[{name:'Remaining balance',color:'#225279',area:true,vals:[N(s.amount)].concat(R.annual.map(function(u){return u.balance}))},{name:'Interest paid so far',color:'#D4AF37',vals:[0].concat(R.annual.map(function(u){return u.totalInterest}))}]});
 return hero('Standard monthly payment',m0(R.std),sub,[['Total interest',m0(R.totalInterest)],['Total repaid',m0(R.totalCost)],['Time to payoff',ymo(R.months)]])
  +'<div class="cx-stats">'+stat('piggy','Interest saved with extras',m0(R.saved),'gold')+stat('clock','Months saved',String(Math.round(R.monthsSaved)),'teal')+stat('wallet','First payment with extras',m0(R.first))+'</div>'
  +card('Balance and interest over time',ch)
  +sched(R,s);
}
var FREQ={weekly:'weekly',monthly:'monthly',annually:'yearly'};
function vInvest(R,s){
 var ch=chart({title:'Balance compared with money put in',labels:['Yr 0'].concat(R.annual.map(function(u){return 'Yr '+u.period})),yf:shortM,fmt:m0,series:[{name:'Estimated balance',color:'#225279',area:true,vals:[R.start].concat(R.annual.map(function(u){return u.balance}))},{name:'Total deposits',color:'#D4AF37',dash:true,vals:[R.start].concat(R.annual.map(function(u){return u.contributed}))}]});
 var rows=R.annual.map(function(u){return ['Year '+u.period,m0(u.contributed),m0(u.interest),m0(u.balance)]});
 return hero('Estimated total savings',m0(R.end),'After '+Math.min(N(s.years),100)+' years at '+pc(N(s.rate),1).replace('.0%','%')+' a year, compounded '+s.comp+', with '+m0(s.contrib)+' added '+FREQ[s.freq]+'.',[['Total deposits',m0(R.deposits)],['Interest gained',m0(R.interest)],['Starting deposit',m0(R.start)]])
  +card('Growth over time',ch)
  +card('Year by year',table(['Year','Deposits','Interest earned','Balance'],rows));
}
function vInflation(s){
 if(s.mode==='hist'){
  var R=inflHist(s),A=N(s.hAmt);
  var ch=chart({title:'Consumer price index by year',labels:R.yrs.map(String),yf:function(v){return String(Math.round(v))},fmt:function(v){return v.toFixed(1)},series:[{name:'Consumer price index',color:'#247F82',area:true,vals:R.yrs.map(function(y){return CPI[y]})}]});
  return hero('Same purchase, different year',m2(R.res),'What cost '+m2(A)+' in '+s.yFrom+' takes about this much in '+s.yTo+'.',[['Total price change',(R.change>=0?'+':'')+pc(R.change,1)],['Average per year',pc(R.cagr,2)],['Price ratio',(R.res/(A||1)).toFixed(2)+'x']])
   +'<div class="cx-stats">'+stat('bars','Index in '+s.yFrom,(R.cFrom).toFixed(1))+stat('bars','Index in '+s.yTo,(R.cTo).toFixed(1),'gold')+'</div>'
   +card('Price index ('+Math.min(s.yFrom,s.yTo)+' to '+Math.max(s.yFrom,s.yTo)+')',ch);
 }
 var R2=inflFut(s),A2=N(s.fAmt);
 var ch2=chart({title:'Future cost compared with value of today\'s money',labels:R2.pts.map(function(p){return 'Yr '+p.year}),yf:shortM,fmt:m2,series:[{name:'Price of the same item',color:'#D4AF37',vals:R2.pts.map(function(p){return p.cost})},{name:'Value of today\'s money',color:'#225279',area:true,vals:R2.pts.map(function(p){return p.worth})}]});
 return hero('Future price',m2(R2.cost),'At '+N(s.fRate)+'% inflation a year, something that costs '+m2(A2)+' today may cost this in '+N(s.fYears)+' years.',[['Buying power left',pc(R2.left,1)],['Worth in today\'s dollars',m2(R2.equiv)],['Years',String(N(s.fYears))]])
  +'<div class="cx-stats">'+stat('wallet','Money you hold stays at',m2(A2))+stat('trend','Price grows to',m2(R2.cost),'gold')+'</div>'
  +card('Price versus value of money',ch2);
}
function vPtax(R,s){
 var steps=[['Market value','Full appraised value of the property',m0(s.value)],['Assessed value',pc(N(s.ratio),2).replace(/\.00%$/,'%')+' assessment ratio applied',m0(R.assessed)],['Homestead exemption','Subtracted from assessed value','-'+m0(s.homestead)],['Taxable value','The amount the rate is applied to',m0(R.taxable)],['Annual property tax',pc(N(s.rate),2)+' rate',m0(R.annual)]];
 var ws='<ul class="cx-ws">'+steps.map(function(t,i){return '<li><span>'+(i+1)+'. '+t[0]+'<small>'+t[1]+'</small></span><b>'+t[2]+'</b></li>'}).join('')+'</ul>';
 var ch=chart({title:'Property tax over 30 years',labels:R.proj.map(function(p){return 'Yr '+p.year}),yf:shortM,fmt:m0,series:[{name:'Running total',color:'#225279',area:true,vals:R.proj.map(function(p){return p.cum})},{name:'Tax for that year',color:'#D4AF37',vals:R.proj.map(function(p){return p.tax})}]});
 return hero('Estimated annual property tax',m0(R.annual),'On a taxable value of '+m0(R.taxable)+' at '+pc(N(s.rate),2)+'.',[['Per month',m0(R.monthly)],['Per quarter',m0(R.quarterly)],['Twice a year',m0(R.semi)]])
  +'<div class="cx-stats">'+stat('receipt','Total over 30 years',m0(R.total30),'gold')+stat('trend','Yearly growth assumed',pc(N(s.growth),1).replace('.0%','%'),'teal')+'</div>'
  +card('How the number is built',ws)
  +card('30-year outlook',ch);
}
function vTax(R,s){
 var items=[['Take-home pay',R.take,'#247F82'],['Federal income tax',R.fed,'#183c5a'],['Social Security',R.ss,'#D4AF37'],['Medicare',R.medicare,'#18A1B5'],['State income tax',R.state,'#9b4a5c'],['Pre-tax savings',R.pretax,'#7b8896']].filter(function(t){return t[1]>0});
 var leg='<ul class="cx-leg">'+items.map(function(t){return '<li><span class="sw" style="background:'+t[2]+'"></span><span class="nm">'+t[0]+'</span><span class="vl">'+m0(t[1])+'</span><span class="pc">'+pc(R.gross>0?t[1]/R.gross*100:0,1)+'</span></li>'}).join('')+'</ul>';
 var dn='<div class="cx-donutw">'+donut(items.map(function(t){return {v:Math.round(t[1]),c:t[2]}}),'Gross pay',m0(R.gross))+leg+'</div>';
 var ws='<ul class="cx-ws">'
  +'<li><span>Standard deduction<small>'+({single:'Single',married:'Married filing jointly',head:'Head of household'})[s.status]+'</small></span><b>'+m0(R.std)+'</b></li>'
  +'<li><span>Federal income tax<small>Bracket method on taxable income</small></span><b>'+m0(R.fed)+'</b></li>'
  +'<li><span>Social Security<small>Capped at the wage base</small></span><b>'+m0(R.ss)+'</b></li>'
  +'<li><span>Medicare'+(R.addl>0?'<span class="cx-badge">Includes high earner add-on</span>':'')+'<small>Payroll tax on all wages</small></span><b>'+m0(R.medicare)+'</b></li>'
  +'<li><span>State income tax<small>Your flat rate on taxable income</small></span><b>'+m0(R.state)+'</b></li></ul>';
 return hero('Estimated take-home pay, per year',m0(R.take),'After federal, payroll and state tax and your pre-tax contributions.',[['Taxable income',m0(R.taxable)],['Effective tax rate',pc(R.eff,1)],['Total tax',m0(R.fed+R.fica+R.state)]])
  +card('Where your pay goes',dn)
  +card('Tax worksheet',ws);
}

/* ---------- calculator specs (inputs, defaults, routing) ---------- */
function yearOpts(){var o=[];Object.keys(CPI).map(Number).sort(function(a,b){return b-a}).forEach(function(y){o.push([y,String(y)])});return o}
var STATE_OPTS=[['Custom','Custom rate (enter your own)']].concat(Object.keys(STATES).sort().map(function(k){return [k,k+' (avg. '+STATES[k].rate.toFixed(2)+'%)']}));
var SPECS=[
{id:'mortgage',name:'Mortgage',icon:'home',tile:'Monthly payment with taxes and insurance',title:'Mortgage payment',sub:'See what a home could really cost each month, taxes and insurance included.',
 note:'Estimate only. Property tax is figured on the home price, and PMI is added when the down payment is under 20 percent. Your lender will quote the real numbers.',
 def:{price:400000,dpMode:'pct',dpPct:20,dpVal:80000,rate:6.5,term:30,taxRate:1.2,ins:1200,hoa:0,pmi:.7,sched:'yearly'},
 fields:[
  {k:'price',t:'num',l:'Home price',pre:'$',min:50000,max:2000000,step:5000,sl:1},
  {k:'dpMode',t:'seg',l:'Down payment type',o:[['pct','Percent'],['val','Dollars']]},
  {k:'dpPct',t:'num',l:'Down payment',suf:'%',min:0,max:100,step:1,sl:1,show:function(s){return s.dpMode==='pct'}},
  {k:'dpVal',t:'num',l:'Down payment',pre:'$',min:0,max:function(s){return s.price},step:5000,sl:1,show:function(s){return s.dpMode==='val'}},
  {k:'rate',t:'num',l:'Interest rate',suf:'%',min:.1,max:15,step:.125,sl:1},
  {k:'term',t:'seg',l:'Loan term',o:[[10,'10 yrs'],[15,'15 yrs'],[20,'20 yrs'],[30,'30 yrs']]},
  {t:'grp',l:'Taxes and fees'},
  {k:'taxRate',t:'num',l:'Property tax, per year',suf:'%'},
  {k:'ins',t:'num',l:'Home insurance, per year',pre:'$'},
  {k:'hoa',t:'num',l:'HOA dues, per month',pre:'$'},
  {k:'pmi',t:'num',l:'PMI rate, per year',suf:'%',help:'Only applied when the down payment is under 20 percent.'}
 ],
 set:function(s,k,v){
  if(k==='price'){s.price=v;if(s.dpMode==='pct'){s.dpVal=Math.round(v*s.dpPct/100)}else{s.dpPct=v>0?parseFloat((s.dpVal/v*100).toFixed(2)):0}}
  else if(k==='dpPct'){var a=Math.min(Math.max(v,0),100);s.dpPct=a;s.dpVal=Math.round(s.price*a/100)}
  else if(k==='dpVal'){var b=Math.min(Math.max(v,0),s.price);s.dpVal=b;s.dpPct=s.price>0?parseFloat((b/s.price*100).toFixed(2)):0}
  else s[k]=v;
 },
 calc:mortgage,view:vMortgage},
{id:'loan',name:'Loan payoff',icon:'coins',tile:'Payment, payoff date and extra payments',title:'Loan payoff',sub:'Find your payment, then see how extra payments cut time and interest.',
 note:'Estimate only. Assumes a fixed rate and equal monthly payments. Extra amounts go straight to principal in the month you choose.',
 def:{amount:20000,rate:7,term:5,unit:'years',extraM:0,extraY:0,oneTime:0,oneMonth:1,sched:'yearly'},
 fields:[
  {k:'amount',t:'num',l:'Loan amount',pre:'$',min:1000,max:500000,step:1000,sl:1},
  {k:'rate',t:'num',l:'Interest rate',suf:'%',min:.1,max:25,step:.1,sl:1},
  {k:'unit',t:'seg',l:'Term measured in',o:[['years','Years'],['months','Months']]},
  {k:'term',t:'num',l:'Loan term',min:1,max:function(s){return s.unit==='years'?40:120},step:1,sl:1},
  {t:'grp',l:'Extra payments'},
  {k:'extraM',t:'num',l:'Extra each month',pre:'$'},
  {k:'extraY',t:'num',l:'Extra each year',pre:'$',help:'Added in months 12, 24, 36 and so on.'},
  {k:'oneTime',t:'num',l:'One-time extra',pre:'$'},
  {k:'oneMonth',t:'num',l:'One-time extra in month number',min:1,max:360,step:1}
 ],
 calc:loan,view:vLoan},
{id:'invest',name:'Investment growth',icon:'trend',tile:'Deposits and compounding over time',title:'Investment growth',sub:'Watch steady deposits and compounding build over time.',
 note:'Illustration only. Assumes a steady return every year, with no taxes, fees or inflation. Deposits are added at the end of each month, and weekly deposits are counted as 4.33 per month. Real returns vary and can be negative.',
 def:{start:10000,contrib:500,freq:'monthly',rate:8,years:15,comp:'monthly'},
 fields:[
  {k:'start',t:'num',l:'Starting amount',pre:'$',min:0,max:500000,step:5000,sl:1},
  {k:'contrib',t:'num',l:'Deposit amount',pre:'$',min:0,max:10000,step:100,sl:1},
  {k:'freq',t:'seg',l:'How often you deposit',o:[['weekly','Weekly'],['monthly','Monthly'],['annually','Yearly']]},
  {k:'rate',t:'num',l:'Assumed yearly return',suf:'%',min:0,max:20,step:.5,sl:1},
  {k:'years',t:'num',l:'Years to grow',min:1,max:50,step:1,sl:1},
  {k:'comp',t:'seg',l:'Compounding',o:[['daily','Daily'],['monthly','Monthly'],['annually','Yearly']]}
 ],
 calc:invest,view:vInvest},
{id:'inflation',name:'Buying power',icon:'dollar',tile:'Inflation, past and future',title:'Buying power and inflation',sub:'See what a dollar was worth, or what it may be worth later.',
 note:'Estimate only. Past figures use yearly average consumer price index values. Future figures use the steady rate you enter, while real inflation changes from year to year.',
 def:{mode:'hist',hAmt:100,yFrom:1980,yTo:2026,fAmt:100,fYears:10,fRate:3},
 fields:[
  {k:'mode',t:'seg',l:'What do you want to see?',o:[['hist','Look back'],['fut','Look ahead']]},
  {k:'hAmt',t:'num',l:'Amount',pre:'$',min:1,max:50000,step:5,sl:1,show:function(s){return s.mode==='hist'}},
  {k:'yFrom',t:'sel',n:1,l:'Starting year',o:yearOpts(),show:function(s){return s.mode==='hist'}},
  {k:'yTo',t:'sel',n:1,l:'Ending year',o:yearOpts(),show:function(s){return s.mode==='hist'}},
  {k:'fAmt',t:'num',l:'Amount today',pre:'$',min:1,max:100000,step:100,sl:1,show:function(s){return s.mode==='fut'}},
  {k:'fYears',t:'num',l:'Years ahead',min:1,max:50,step:1,sl:1,show:function(s){return s.mode==='fut'}},
  {k:'fRate',t:'num',l:'Yearly inflation',suf:'%',min:0,max:20,step:.1,sl:1,show:function(s){return s.mode==='fut'}}
 ],
 calc:function(s){return s},view:function(s){return vInflation(s)}},
{id:'ptax',name:'Property tax',icon:'landmark',tile:'Yearly bill and 30-year outlook',title:'Property tax',sub:'Estimate the yearly bill and where it may head over 30 years.',
 note:'Estimate only. State presets are general averages. Your real bill depends on your county, local rates and the exemptions you qualify for.',
 def:{value:350000,state:'Texas',rate:1.74,ratio:100,homestead:40000,growth:2},
 fields:[
  {k:'value',t:'num',l:'Property value',pre:'$',min:30000,max:2000000,step:5000,sl:1},
  {k:'state',t:'sel',l:'State',o:STATE_OPTS,help:'Picking a state fills in its average tax rate and assessment ratio.'},
  {k:'rate',t:'num',l:'Tax rate',suf:'%'},
  {k:'homestead',t:'num',l:'Homestead exemption',pre:'$'},
  {t:'grp',l:'Assessment and growth'},
  {k:'ratio',t:'num',l:'Assessment ratio',suf:'%',help:'The share of market value that is taxed.'},
  {k:'growth',t:'num',l:'Yearly increase in the tax',suf:'%',help:'Rates and values often rise with inflation.'}
 ],
 set:function(s,k,v){
  if(k==='state'){s.state=v;if(v!=='Custom'&&STATES[v]){s.rate=STATES[v].rate;s.ratio=STATES[v].ratio}}
  else if(k==='rate'){s.rate=v;s.state='Custom'}
  else s[k]=v;
 },
 calc:ptax,view:vPtax},
{id:'tax',name:'Take-home pay',icon:'receipt',tile:'Federal, payroll and state tax',title:'Take-home pay',sub:'A quick look at federal, payroll and state tax on a salary.',
 note:'Simplified estimate, not a tax return. It uses a standard deduction, federal brackets, payroll tax and the flat state rate you enter. Credits, other income and local taxes are not included.',
 def:{gross:75000,status:'single',pretax:4000,stateRate:4.5},
 fields:[
  {k:'gross',t:'num',l:'Yearly gross pay',pre:'$',min:10000,max:5000000,step:5000,sl:1},
  {k:'status',t:'seg',l:'Filing status',o:[['single','Single'],['married','Married, joint'],['head','Head of household']]},
  {k:'pretax',t:'num',l:'Pre-tax deductions',pre:'$',help:'401(k), traditional IRA, HSA or employer health plan.'},
  {k:'stateRate',t:'num',l:'State income tax rate',suf:'%',step:.1}
 ],
 calc:incTax,view:vTax}
];
var BY={};SPECS.forEach(function(sp){BY[sp.id]=sp});
var ST={};

/* ---------- UI ---------- */
function fieldHTML(sp,f){
 if(f.t==='grp')return '<span class="cx-gh">'+f.l+'</span>';
 var id='cx-'+sp.id+'-'+f.k,h='';
 if(f.t==='seg'){
  h='<div class="cx-fld" data-f="'+f.k+'"><span class="cx-lb" id="'+id+'-l" style="margin-bottom:10px">'+f.l+'</span><div class="cx-seg" role="group" aria-labelledby="'+id+'-l">'+f.o.map(function(o){return '<button type="button" data-seg="'+f.k+'" data-v="'+o[0]+'" data-n="'+(typeof o[0]==='number'?1:0)+'">'+o[1]+'</button>'}).join('')+'</div></div>';
 }else if(f.t==='sel'){
  h='<div class="cx-fld" data-f="'+f.k+'"><label class="cx-lb" for="'+id+'" style="margin-bottom:10px">'+f.l+'</label><select class="cx-sel" id="'+id+'" data-k="'+f.k+'" data-n="'+(f.n?1:0)+'">'+f.o.map(function(o){return '<option value="'+esc(o[0])+'">'+esc(o[1])+'</option>'}).join('')+'</select>'+(f.help?'<p class="cx-help">'+f.help+'</p>':'')+'</div>';
 }else{
  h='<div class="cx-fld" data-f="'+f.k+'"><div class="cx-row"><label class="cx-lb" for="'+id+'">'+f.l+'</label><div class="cx-box">'+(f.pre?'<i>'+f.pre+'</i>':'')+'<input type="number" id="'+id+'" data-k="'+f.k+'" inputmode="decimal" step="'+(f.step&&!f.sl?f.step:'any')+'" autocomplete="off">'+(f.suf?'<i>'+f.suf+'</i>':'')+'</div></div>'+(f.sl?'<input type="range" class="cx-rng" data-k="'+f.k+'" data-sl="1" aria-label="'+esc(f.l)+' slider">':'')+(f.help?'<p class="cx-help">'+f.help+'</p>':'')+'</div>';
 }
 return h;
}
function panelHTML(sp){
 return '<div class="cx-phead"><div><h2>'+sp.title+'</h2><p>'+sp.sub+'</p></div><button type="button" class="cx-reset" data-act="reset">'+ico('reset',16)+' Reset</button></div>'
  +'<div class="cx-grid"><div class="cx-card cx-in"><h3>Your numbers</h3>'+sp.fields.map(function(f){return fieldHTML(sp,f)}).join('')+'</div><div class="cx-out"></div></div>'
  +'<p class="cx-assume" style="margin-top:18px">'+sp.note+'</p>';
}
function fv(v){return String(Math.round(N(v)*1e6)/1e6)}
function refresh(sp,panel,skip){
 var s=ST[sp.id];
 sp.fields.forEach(function(f){
  if(f.t==='grp')return;
  var wrap=panel.querySelector('[data-f="'+f.k+'"]');if(!wrap)return;
  if(f.show)wrap.hidden=!f.show(s);
  if(f.t==='seg'){wrap.querySelectorAll('button').forEach(function(b){var on=String(s[f.k])===b.getAttribute('data-v');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')})}
  else if(f.t==='sel'){var se=wrap.querySelector('select');if(se!==skip)se.value=String(s[f.k])}
  else{
   var ni=wrap.querySelector('input[type=number]'),rg=wrap.querySelector('input[type=range]');
   if(ni&&ni!==skip&&ni!==document.activeElement)ni.value=fv(s[f.k]);
   if(rg){
    var mn=typeof f.min==='function'?f.min(s):f.min,mx=typeof f.max==='function'?f.max(s):f.max;
    rg.min=mn;rg.max=mx;rg.step=f.step;rg.value=N(s[f.k]);
    var p=mx>mn?Math.min(Math.max((N(s[f.k])-mn)/(mx-mn),0),1)*100:0;
    rg.style.setProperty('--p',p+'%');
   }
  }
 });
}
function renderOut(sp,panel){
 var s=ST[sp.id];CH={};
 var R=sp.calc(s);
 panel.querySelector('.cx-out').innerHTML=sp.view(R,s);
}
function ensure(id){
 var sp=BY[id],panel=root.querySelector('.cx-panel[data-id="'+id+'"]');
 if(!panel.getAttribute('data-built')){
  ST[id]=JSON.parse(JSON.stringify(sp.def));
  panel.innerHTML=panelHTML(sp);panel.setAttribute('data-built','1');
  refresh(sp,panel);renderOut(sp,panel);
 }
 return panel;
}
function show(id){
 SPECS.forEach(function(sp){
  var on=sp.id===id,t=root.querySelector('.cx-tile[data-id="'+sp.id+'"]'),p=root.querySelector('.cx-panel[data-id="'+sp.id+'"]');
  t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;p.hidden=!on;
 });
 ensure(id);
}
function ctx(el){var p=el.closest('.cx-panel');return p?{panel:p,sp:BY[p.getAttribute('data-id')]}:null}
function setVal(sp,panel,k,v,el){
 var s=ST[sp.id];
 if(sp.set)sp.set(s,k,v);else s[k]=v;
 refresh(sp,panel,el);renderOut(sp,panel);
}
root.addEventListener('input',function(e){
 var t=e.target,k=t.getAttribute&&t.getAttribute('data-k');if(!k||t.tagName==='SELECT')return;
 var c=ctx(t);if(!c)return;
 setVal(c.sp,c.panel,k,N(t.value),t);
});
root.addEventListener('change',function(e){
 var t=e.target;if(t.tagName!=='SELECT')return;
 var c=ctx(t);if(!c)return;
 setVal(c.sp,c.panel,t.getAttribute('data-k'),t.getAttribute('data-n')==='1'?Number(t.value):t.value,t);
});
root.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('button');if(!b||!root.contains(b))return;
 if(b.classList.contains('cx-tile')){show(b.getAttribute('data-id'));return}
 var c=ctx(b);if(!c)return;
 if(b.hasAttribute('data-seg')){var v=b.getAttribute('data-v');setVal(c.sp,c.panel,b.getAttribute('data-seg'),b.getAttribute('data-n')==='1'?Number(v):v);return}
 var act=b.getAttribute('data-act');
 if(act==='reset'){ST[c.sp.id]=JSON.parse(JSON.stringify(c.sp.def));refresh(c.sp,c.panel);renderOut(c.sp,c.panel)}
 else if(act==='sched'){ST[c.sp.id].sched=b.getAttribute('data-v');renderOut(c.sp,c.panel)}
});
root.addEventListener('keydown',function(e){
 var t=e.target;if(!t.classList||!t.classList.contains('cx-tile'))return;
 var i=SPECS.findIndex(function(sp){return sp.id===t.getAttribute('data-id')}),d=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;
 if(!d)return;e.preventDefault();
 var nx=SPECS[(i+d+SPECS.length)%SPECS.length].id;show(nx);root.querySelector('.cx-tile[data-id="'+nx+'"]').focus();
});
root.addEventListener('pointermove',function(e){
 var cw=e.target.closest&&e.target.closest('.cx-cw');if(!cw)return;
 var c=CH[cw.getAttribute('data-cid')];if(!c)return;
 var r=cw.getBoundingClientRect(),vx=(e.clientX-r.left)/r.width*c.W,iw=c.W-c.pl-c.pr;
 var i=Math.round((vx-c.pl)/iw*(c.n-1));i=Math.max(0,Math.min(c.n-1,i));
 var gx=(c.pl+(c.n>1?i/(c.n-1):.5)*iw)/c.W*100,g=cw.querySelector('.cx-guide'),tp=cw.querySelector('.cx-tip');
 g.style.display='block';g.style.left=gx+'%';
 tp.innerHTML='<b>'+esc(c.o.labels[i])+'</b>'+c.o.series.map(function(s){return esc(s.name)+': '+c.o.fmt(s.vals[i])}).join('<br>');
 tp.style.display='block';
 var tw=tp.offsetWidth;tp.style[gx>60?'right':'left']='auto';
 if(gx>60){tp.style.left='auto';tp.style.right=(100-gx)+'%'}else{tp.style.right='auto';tp.style.left=gx+'%'}
});
root.addEventListener('pointerleave',function(){root.querySelectorAll('.cx-guide,.cx-tip').forEach(function(n){n.style.display='none'})});
root.addEventListener('pointerout',function(e){var cw=e.target.closest&&e.target.closest('.cx-cw');if(cw&&!cw.contains(e.relatedTarget)){cw.querySelector('.cx-guide').style.display='none';cw.querySelector('.cx-tip').style.display='none'}});

/* ---------- boot: build the picker, show the first calculator ---------- */
var pick=root.querySelector('.cx-picker'),stage=root.querySelector('.cx-stage');
pick.innerHTML=SPECS.map(function(sp,i){return '<button type="button" role="tab" class="cx-tile" data-id="'+sp.id+'" aria-selected="false" aria-controls="cx-p-'+sp.id+'" id="cx-t-'+sp.id+'"><span class="cx-ico">'+ico(sp.icon,24)+'</span><span><span class="cx-tn">'+sp.name+'</span><span class="cx-td">'+sp.tile+'</span></span></button>'}).join('');
stage.innerHTML=SPECS.map(function(sp){return '<div class="cx-panel" role="tabpanel" id="cx-p-'+sp.id+'" aria-labelledby="cx-t-'+sp.id+'" data-id="'+sp.id+'" hidden></div>'}).join('');
var first=(location.hash||'').replace('#cx-','');
show(BY[first]?first:'mortgage');
window.__cxReady=true;

}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init)}else{init()}
})();
