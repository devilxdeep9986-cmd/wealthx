// WealthX is an educational simulator. All prices and trades are fictional.
const startingCash = 100000;
const assets = [
  {symbol:"RIL", name:"Reliance Industries", price:2845.50, change:0.82},
  {symbol:"TCS", name:"Tata Consultancy", price:3920.00, change:1.14},
  {symbol:"INFY", name:"Infosys", price:1588.75, change:-0.46},
  {symbol:"HDFCBANK", name:"HDFC Bank", price:1722.30, change:0.35},
  {symbol:"ITC", name:"ITC Limited", price:438.20, change:-0.21}
];
let cash = startingCash;
let holdings = {};

const money = n => "₹" + Number(n).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2});
const assetBySymbol = symbol => assets.find(a => a.symbol === symbol);

function renderMarket(){
  document.getElementById("stockRows").innerHTML = assets.map(a => `
    <tr><td><div class="asset-name">${a.name}</div><div class="asset-symbol">${a.symbol} · Demo</div></td>
    <td><strong>${money(a.price)}</strong></td>
    <td class="${a.change >= 0 ? "change-up":"change-down"}">${a.change >= 0 ? "+":""}${a.change.toFixed(2)}%</td>
    <td><button class="mini-btn" data-symbol="${a.symbol}">Trade</button></td></tr>`).join("");
  document.querySelectorAll("[data-symbol]").forEach(btn => btn.addEventListener("click",()=>{
    document.getElementById("assetSelect").value=btn.dataset.symbol;
    updateOrder();
    document.querySelector(".trade-card").scrollIntoView({behavior:"smooth",block:"center"});
  }));
}
function updateOrder(){
  const asset=assetBySymbol(document.getElementById("assetSelect").value);
  const qty=Math.max(0,Number(document.getElementById("quantity").value)||0);
  document.getElementById("selectedPrice").textContent=money(asset.price);
  document.getElementById("orderTotal").textContent=money(asset.price*qty);
}
function renderAccount(){
  document.getElementById("cashBalance").textContent=money(cash);
  let value=0, cost=0;
  Object.entries(holdings).forEach(([symbol,h])=>{const a=assetBySymbol(symbol);value+=h.qty*a.price;cost+=h.qty*h.avg;});
  document.getElementById("portfolioValue").textContent=money(value);
  const pnl=value-cost, pnlEl=document.getElementById("totalPnl");
  pnlEl.textContent=(pnl>0?"+":"")+money(pnl);pnlEl.className="stat-number "+(pnl>=0?"positive":"");
  const entries=Object.entries(holdings);
  document.getElementById("holdings").innerHTML=entries.length?entries.map(([symbol,h])=>{
    const a=assetBySymbol(symbol), pnl=(a.price-h.avg)*h.qty;
    return `<div class="holding-row"><div><strong>${a.name}</strong><small>${symbol}</small></div><div><strong>${h.qty} shares</strong><small>Avg. ${money(h.avg)}</small></div><div class="holding-value"><strong>${money(h.qty*a.price)}</strong><small class="${pnl>=0?"change-up":"change-down"}">${pnl>=0?"+":""}${money(pnl)}</small></div><button class="sell-btn" data-sell="${symbol}">Sell 1</button></div>`;
  }).join(""):`<div class="empty-state"><div class="empty-icon">▤</div><strong>No holdings yet</strong><p>Choose an asset above and place a practice order to get started.</p></div>`;
  document.querySelectorAll("[data-sell]").forEach(btn=>btn.addEventListener("click",()=>sellOne(btn.dataset.sell)));
}
function buy(){
  const symbol=document.getElementById("assetSelect").value, qty=Math.floor(Number(document.getElementById("quantity").value));
  const asset=assetBySymbol(symbol), total=asset.price*qty, msg=document.getElementById("tradeMessage");
  if(!Number.isInteger(qty)||qty<1){msg.textContent="Enter a whole number of shares.";return;}
  if(total>cash){msg.textContent="Not enough virtual cash for this practice order.";return;}
  const old=holdings[symbol]||{qty:0,avg:0}, newQty=old.qty+qty;
  holdings[symbol]={qty:newQty,avg:((old.qty*old.avg)+total)/newQty};cash-=total;
  msg.textContent=`Practice order complete: ${qty} ${symbol} share(s). No real trade was placed.`;
  renderAccount();
}
function sellOne(symbol){
  const h=holdings[symbol], asset=assetBySymbol(symbol);if(!h)return;
  h.qty-=1;cash+=asset.price;if(h.qty===0)delete holdings[symbol];
  document.getElementById("tradeMessage").textContent=`Sold 1 ${symbol} share in practice mode. No real trade was placed.`;
  renderAccount();
}
function reset(){
  if(!confirm("Reset your virtual practice account to ₹1,00,000?"))return;
  cash=startingCash;holdings={};document.getElementById("tradeMessage").textContent="Practice account reset.";
  renderAccount();
}
const select=document.getElementById("assetSelect");
select.innerHTML=assets.map(a=>`<option value="${a.symbol}">${a.name} (${a.symbol})</option>`).join("");
select.addEventListener("change",updateOrder);
document.getElementById("quantity").addEventListener("input",updateOrder);
document.getElementById("buyBtn").addEventListener("click",buy);
document.getElementById("resetBtn").addEventListener("click",reset);
renderMarket();updateOrder();renderAccount();
