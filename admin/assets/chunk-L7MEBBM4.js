import{b as S}from"./chunk-W36PJ665.js";import{b as v,c as y,d as g,f as _,h as p}from"./chunk-A4JYFQ6Z.js";import{a as c}from"./chunk-6CLGEX3T.js";import{d as T}from"./chunk-LHJADZCF.js";import"./chunk-R6XJFBA2.js";import{t as o,u as l,y as f}from"./chunk-SOERW422.js";async function N(m){let u=s=>new Date(new Date(s).getTime()-108e5).toISOString().slice(0,10),P=u(new Date().toISOString()),t=[];for(let s=13;s>=0;s--){let a=new Date(`${P}T12:00:00Z`);a.setUTCDate(a.getUTCDate()-s),t.push({day:a.toISOString().slice(0,10),orders:0,revenue:0})}let h=Object.keys(c),[$,O,D,j,b,w]=await Promise.all([g(8),_(`${t[0].day}T00:00:00-03:00`,null,2e3),p(),Promise.all(h.map(s=>p(s))),v(),y()]),E=Object.fromEntries(h.map((s,a)=>[s,j[a]]));O.forEach(s=>{let a=t.find(i=>i.day===u(s.created_at));a&&(a.orders++,s.status!=="cancelado"&&(a.revenue+=s.total))}),t.forEach(s=>{s.revenue=Math.round(s.revenue*100)/100});let r={orders_total:D,by_status:E,daily:t,products_total:b.length,products_active:b.filter(s=>s.active).length,promotions_active:w.filter(s=>S(s)).length},d=r.by_status||{},e=(s,a,i,C)=>`<a class="tile" href="${C}"><span class="tile-ic">${f(i)}</span><span class="tile-v">${o(a)}</span><span class="tile-l">${o(s)}</span></a>`,M=Math.max(1,...t.map(s=>s.orders)),A=t.some(s=>s.orders>0),n=s=>{let[,a,i]=s.split("-");return`${i}/${a}`};m.innerHTML=`
    <div class="tiles">
      ${e("Pedidos no total",r.orders_total,"receipt","#pedidos")}
      ${e("Recebidos (aguardando)",d.recebido||0,"alert","#pedidos?status=recebido")}
      ${e("Em prepara\xE7\xE3o",(d.em_preparo||0)+(d.confirmado||0),"clock","#pedidos?status=em_preparo")}
      ${e("Conclu\xEDdos",d.concluido||0,"check","#pedidos?status=concluido")}
      ${e("Cancelados",d.cancelado||0,"close","#pedidos?status=cancelado")}
      ${e("Produtos cadastrados",r.products_total,"box","#produtos")}
      ${e("Produtos ativos",r.products_active,"eye","#produtos")}
      ${e("Ofertas ativas",r.promotions_active,"tag","#ofertas")}
    </div>
    <div class="dash-grid">
      <section class="panel"><h2>Pedidos por dia (\xFAltimos 14 dias)</h2>
        ${A?`<div class="bars" role="img" aria-label="Gr\xE1fico de pedidos por dia; os valores est\xE3o na tabela abaixo">
          ${t.map(s=>`<div class="bar-col" title="${n(s.day)}: ${s.orders} pedido(s) \xB7 ${l(s.revenue)}"><span class="bar-v">${s.orders||""}</span><span class="bar" data-h="${Math.round(s.orders/M*100)}"></span><span class="bar-x">${n(s.day)}</span></div>`).join("")}
        </div>
        <details class="table-toggle"><summary>Ver em tabela</summary><table class="tbl"><thead><tr><th>Dia</th><th>Pedidos</th><th>Valor (sem cancelados)</th></tr></thead><tbody>${t.map(s=>`<tr><td>${n(s.day)}</td><td>${s.orders}</td><td>${l(s.revenue)}</td></tr>`).join("")}</tbody></table></details>`:'<p class="muted">O gr\xE1fico aparece quando houver pedidos.</p>'}
      </section>
      <section class="panel"><div class="panel-head"><h2>Pedidos recentes</h2><a href="#pedidos">Ver todos</a></div>
        ${$.length?`<ul class="recent">${$.map(s=>`<li><a href="#pedidos?id=${o(s.id)}"><strong>#${s.number}</strong><span>${o(s.customer_name)}</span><span class="st st-${s.status}">${o(c[s.status].short)}</span><span class="r-total">${l(s.total)}</span><small>${o(T(s.created_at))}</small></a></li>`).join("")}</ul>`:'<p class="muted">Nenhum pedido ainda.</p>'}
      </section>
    </div>`,m.querySelectorAll(".bar").forEach(s=>{s.style.height=`${Math.max(Number(s.dataset.h),2)}%`})}export{N as render};
