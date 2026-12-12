const $=s=>document.querySelector(s);
window.DICT={
 en:{title:"Equinox Markets",feed:"Simulated feed",watchlist:"Watchlist",bid:"Bid",ask:"Ask",positions:"Open positions",h_sym:"Symbol",h_side:"Side",h_entry:"Entry",h_pl:"P/L",lot:"Lot size",nopos:"No open positions.",account:"Paper account",balance:"Balance",equity:"Equity",pnl:"Today's P/L",risk:"Daily loss limit (5%)",ticket:"Order ticket",buy:"Buy",sell:"Sell",close:"Close",note:"Prices are generated in the browser. Nothing here is real market data or financial advice."},
 id:{title:"Equinox Markets",feed:"Feed simulasi",watchlist:"Daftar pantau",bid:"Bid",ask:"Ask",positions:"Posisi terbuka",h_sym:"Simbol",h_side:"Arah",h_entry:"Entry",h_pl:"L/R",lot:"Ukuran lot",nopos:"Belum ada posisi terbuka.",account:"Akun simulasi",balance:"Saldo",equity:"Ekuitas",pnl:"L/R hari ini",risk:"Batas kerugian harian (5%)",ticket:"Tiket order",buy:"Beli",sell:"Jual",close:"Tutup",note:"Harga dibuat di browser. Tidak ada data pasar nyata maupun saran keuangan di sini."}
};
const SYM={XAUUSD:{n:"Gold / US Dollar",p:2650.4,v:.35,m:100,d:2},BTCUSD:{n:"Bitcoin / US Dollar",p:98500,v:60,m:1,d:2},EURUSD:{n:"Euro / US Dollar",p:1.052,v:.0004,m:100000,d:4}};
let cur="XAUUSD",pos=[],bal=10000,real=0,nid=1;const hist={},base={};
for(const s in SYM){let p=SYM[s].p;hist[s]=[];for(let i=0;i<60;i++){p+=(Math.random()-.5)*SYM[s].v*2;hist[s].push(p)}SYM[s].p=p;base[s]=hist[s][0]}
const bid=s=>SYM[s].p-SYM[s].v*.15,ask=s=>SYM[s].p+SYM[s].v*.15;
const f=(n,d=2)=>n.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
const cls=n=>n>=0?"up":"down";
const pl=x=>x.side*((x.side>0?bid(x.s):ask(x.s))-x.e)*x.lot*SYM[x.s].m;
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim();
const chart=new Chart($("#ch"),{type:"line",data:{labels:hist[cur].map((_,i)=>i),datasets:[{data:hist[cur],borderColor:css("--accent"),borderWidth:2,pointRadius:0,tension:.3}]},options:{animation:false,responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{enabled:false}},scales:{x:{display:false},y:{position:"right",grid:{color:css("--line")},ticks:{color:css("--muted")}}}}});
function draw(){
 $("#wl").innerHTML=Object.keys(SYM).map(s=>{const o=SYM[s],ch=(o.p/base[s]-1)*100;return `<li data-s="${s}" class="${s===cur?"on":""}"><div><b>${s}</b><br><small class="muted">${o.n}</small></div><div class="${cls(ch)}" style="text-align:right"><b>${f(o.p,o.d)}</b><br><small>${ch>=0?"+":""}${f(ch)}%</small></div></li>`}).join("");
 $("#sym").textContent=cur;$("#bid").textContent=f(bid(cur),SYM[cur].d);$("#ask").textContent=f(ask(cur),SYM[cur].d);
 const fl=pos.reduce((a,x)=>a+pl(x),0),day=real+fl;
 $("#pos").innerHTML=pos.map(x=>{const v=pl(x);return `<tr><td>${x.s}</td><td>${I.t(x.side>0?"buy":"sell")}</td><td>${f(x.lot)}</td><td>${f(x.e,SYM[x.s].d)}</td><td class="${cls(v)}">${f(v)}</td><td><button data-x="${x.id}">${I.t("close")}</button></td></tr>`}).join("");
 $("#nopos").hidden=pos.length>0;
 $("#bal").textContent="$"+f(bal);$("#eq").textContent="$"+f(bal+fl);
 $("#pnl").textContent=(day>=0?"+":"-")+"$"+f(Math.abs(day));$("#pnl").className=cls(day);
 const used=Math.min(1,Math.max(0,-day)/500);$("#meter").style.width=used*100+"%";$("#meter").style.background=used>.7?"var(--bad)":"var(--ok)";
 chart.update("none");
}
function tick(){for(const s in SYM){const o=SYM[s];o.p+=(Math.random()-.5)*o.v*2;hist[s].push(o.p);hist[s].shift()}draw()}
function trade(side){pos.push({id:nid++,s:cur,side,lot:Math.max(.01,+$("#lot").value||.1),e:side>0?ask(cur):bid(cur)});draw()}
$("#buy").onclick=()=>trade(1);$("#sell").onclick=()=>trade(-1);
$("#wl").onclick=e=>{const li=e.target.closest("li");if(!li)return;cur=li.dataset.s;chart.data.datasets[0].data=hist[cur];draw()};
$("#pos").onclick=e=>{const b=e.target.closest("button");if(!b)return;const x=pos.find(p=>p.id==b.dataset.x),v=pl(x);real+=v;bal+=v;pos=pos.filter(p=>p!==x);draw()};
window.onLang=draw;setInterval(tick,1000);
