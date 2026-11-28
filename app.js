const initialCash=100000;
const assets=[
 {symbol:"RELIANCE",name:"Reliance Industries",price:1425.50,change:1.42,mark:"R"},
 {symbol:"TCS",name:"Tata Consultancy Services",price:3890.20,change:.86,mark:"T"},
 {symbol:"INFY",name:"Infosys",price:1568.75,change:-.54,mark:"I"},
 {symbol:"HDFCBANK",name:"HDFC Bank",price:1722.40,change:.31,mark:"H"},
 {symbol:"ITC",name:"ITC Limited",price:438.60,change:-.22,mark:"I"},
 {symbol:"NIFTYBEES",name:"Nifty 50 ETF",price:251.35,change:.68,mark:"N"}
];
let cash=initialCash, holdings={}, activity=[], activeAsset=null, side="buy";
const money=n=>"₹"+Number(n).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2});
const asset=s=>assets.find(a=>a.symbol===s);
function totals(){let invested=0,value=0;Object.entries(holdings).forEach(([s,h])=>{invested+=h.qty*h.avg;value+=h.qty*asset(s).price});return {invested,value,pnl:value-invested,total:cash+value}}
function update(){
 const t=totals();document.getElementById("totalBalance").textContent=money(t.total);document.getElementById("investedValue").textContent=money(t.invested);document.getElementById("cashValue").textContent=money(cash);document.getElementById("portfolioValue").textContent=money(t.value);document.getElementById("pnlValue").textContent=money(t.pnl);
 document.getElementById("totalChange").textContent=(t.pnl>=0?"+":"")+money(t.pnl)+" practice P&L";document.getElementById("portInvested").textContent=money(t.invested);document.getElementById("portCurrent").textContent=money(t.value);document.getElementById("portPnl").textContent=money(t.pnl);
 document.getElementById("portPnl").className=t.pnl>=0?"positive-text":"negative-text";
 renderRows();renderHoldings();renderActivity();
}
function row(a,action=true){return `<tr><td><div class="asset"><span class="coin">${a.mark}</span><div><b>${a.symbol}</b><small>${a.name}</small></div></div></td><td>${money(a.price)}</td><td class="${a.change>=0?"positive-text":"negative-text"}">${a.change>=0?"+":""}${a.change.toFixed(2)}%</td><td>${action?`<button class="small-btn" data-trade="${a.symbol}">Trade</button>`:""}</td></tr>`}
function renderRows(){document.getElementById("watchRows").innerHTML=assets.slice(0,4).map(a=>row(a)).join("");const q=(document.getElementById("searchInput")?.value||"").toLowerCase();document.getElementById("marketRows").innerHTML=assets.filter(a=>(a.name+a.symbol).toLowerCase().includes(q)).map(a=>row(a)).join("")}
function renderHoldings(){let keys=Object.keys(holdings).filter(s=>holdings[s].qty>0);document.getElementById("emptyHoldings").classList.toggle("hidden",keys.length>0);document.getElementById("holdingRows").innerHTML=keys.map(s=>{let h=holdings[s],a=asset(s),v=h.qty*a.price;return `<tr><td><div class="asset"><span class="coin">${a.mark}</span><div><b>${s}</b><small>${a.name}</small></div></div></td><td>${h.qty}</td><td>${money(h.avg)}</td><td>${money(a.price)}</td><td>${money(v)}</td><td><button class="small-btn" data-trade="${s}">Trade</button></td></tr>`}).join("");document.getElementById("allocation").innerHTML=keys.length?keys.map(s=>`<div style="margin:8px 0;width:100%;font-size:12px;display:flex;justify-content:space-between"><b>${s}</b><span>${money(holdings[s].qty*asset(s).price)}</span></div>`).join(""):'<div class="empty">Your portfolio is waiting for its first practice trade.</div>'}
function renderActivity(){document.getElementById("emptyActivity").classList.toggle("hidden",activity.length>0);document.getElementById("activityRows").innerHTML=activity.map(x=>`<tr><td>${x.time}</td><td class="${x.side==="buy"?"positive-text":"negative-text"}">${x.side.toUpperCase()}</td><td>${x.symbol}</td><td>${x.qty}</td><td>${money(x.price)}</td><td>${money(x.qty*x.price)}</td></tr>`).join("")}
function showPage(p){document.querySelectorAll(".page").forEach(x=>x.classList.add("hidden"));document.getElementById(p).classList.remove("hidden");document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.page===p));document.getElementById("pageName").textContent=p[0].toUpperCase()+p.slice(1);document.querySelector(".sidebar").classList.remove("open")}
document.querySelectorAll(".nav").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.goto)));
document.getElementById("menuBtn").onclick=()=>document.querySelector(".sidebar").classList.toggle("open");
document.getElementById("searchInput").addEventListener("input",renderRows);
document.addEventListener("click",e=>{let b=e.target.closest("[data-trade]");if(b)openTrade(b.dataset.trade)});
function openTrade(s){activeAsset=asset(s);side="buy";document.getElementById("modalTitle").textContent=activeAsset.name;document.getElementById("modalPrice").textContent=activeAsset.symbol+" · "+money(activeAsset.price)+" per unit";document.getElementById("qtyInput").value=1;document.getElementById("tradeError").textContent="";document.querySelectorAll(".trade-tab").forEach(x=>x.classList.toggle("selected",x.dataset.side===side));document.getElementById("tradeModal").classList.remove("hidden");updateTotal()}
function updateTotal(){document.getElementById("orderTotal").textContent=money((Number(document.getElementById("qtyInput").value)||0)*activeAsset.price)}
document.getElementById("qtyInput").addEventListener("input",updateTotal);
document.querySelectorAll(".trade-tab").forEach(b=>b.onclick=()=>{side=b.dataset.side;document.querySelectorAll(".trade-tab").forEach(x=>x.classList.toggle("selected",x===b));document.getElementById("tradeError").textContent="";updateTotal()});
document.getElementById("closeModal").onclick=()=>document.getElementById("tradeModal").classList.add("hidden");
document.getElementById("confirmTrade").onclick=()=>{let qty=Math.floor(Number(document.getElementById("qtyInput").value)),total=qty*activeAsset.price,h=holdings[activeAsset.symbol]||{qty:0,avg:0},err=document.getElementById("tradeError");if(!Number.isFinite(qty)||qty<1){err.textContent="Enter a whole-number quantity of at least 1.";return}if(side==="buy"){if(total>cash){err.textContent="Not enough virtual cash. Reduce the quantity.";return}let newQty=h.qty+qty;h.avg=(h.qty*h.avg+total)/newQty;h.qty=newQty;cash-=total}else{if(qty>h.qty){err.textContent="You do not have enough units to sell.";return}h.qty-=qty;cash+=total}holdings[activeAsset.symbol]=h;activity.unshift({side,symbol:activeAsset.symbol,qty,price:activeAsset.price,time:new Date().toLocaleString("en-IN")});document.getElementById("tradeModal").classList.add("hidden");update();toast(`${side==="buy"?"Buy":"Sell"} order simulated successfully.`)};
function toast(s){let t=document.getElementById("toast");t.textContent=s;t.classList.remove("hidden");setTimeout(()=>t.classList.add("hidden"),2400)}
document.querySelectorAll(".lesson-toggle").forEach(b=>b.onclick=()=>{let p=b.nextElementSibling;p.classList.toggle("hidden");b.textContent=p.classList.contains("hidden")?"Read lesson +":"Close lesson −"});
document.getElementById("resetBtn").onclick=()=>{if(confirm("Reset your virtual balance, holdings and activity?")){cash=initialCash;holdings={};activity=[];update();toast("Demo account reset.")}};
update();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
