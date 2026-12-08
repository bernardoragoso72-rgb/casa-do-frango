import{a as $,b as P}from"./chunk-NLQ5PCTC.js";import{c as M}from"./chunk-3LF3AVBJ.js";import{A as p,D as h,E as n,H as k,I as x,J as L,K as T,L as V,M as C,N as E,O as H,Q as I,c as o,d as m,g as d,q as _,r as q,t as c,v as b,w,z as u}from"./chunk-BL36JTFB.js";import"./chunk-VOUWBP4Z.js";function R(a){let B=new URLSearchParams(location.search).get("p"),t=a.products.find(e=>e.slug===B),g=n("#page");if(!t){g.innerHTML=`<div class="wrap section">${H("Produto n\xE3o encontrado","Ele pode ter sido removido ou estar indispon\xEDvel.",'<a class="btn btn-primary" href="produtos.html">Ver produtos</a>')}</div>`;return}let r=a.categories.find(e=>e.id===t.category_id),i=q(t,a.promos);I({title:`${t.name} | Casa do Frango`,description:t.short_description||`${t.name} na Casa do Frango.`});let s=h.get(t.id)?.qty||b(t),S=t.unit==="outro"?t.unit_label||"unidade":t.unit_label||_[t.unit].label,v=a.settings.loja;if(g.innerHTML=`<div class="wrap section">
    <nav class="crumbs" aria-label="Voc\xEA est\xE1 em"><a href="./">In\xEDcio</a><span aria-hidden="true">\u203A</span><a href="produtos.html">Produtos</a>${r?`<span aria-hidden="true">\u203A</span><a href="produtos.html?categoria=${encodeURIComponent(r.slug)}">${o(r.name)}</a>`:""}</nav>
    <article class="pdetail">
      <div class="pdetail-media">${k(t.image_path,t.name,{eager:!0,w:800,h:600})}${i.promo?`<span class="ribbon big">${d("tag")}Oferta</span>`:""}</div>
      <div class="pdetail-info">
        ${r?`<p class="eyebrow">${o(r.name)}</p>`:""}
        <h1>${o(t.name)}</h1>
        ${T(t)}
        ${L(t,a.promos,{big:!0})}
        ${i.promo?`<p class="promo-note">${d("tag")}<span><strong>${o(i.promo.name)}</strong>${i.promo.ends_at?` \xB7 v\xE1lida at\xE9 ${o(M(i.promo.ends_at))}`:""}</span></p>`:""}
        <dl class="specs">
          <div><dt>Vendido por</dt><dd>${o(S)}</dd></div>
          ${t.weight_label?`<div><dt>Peso</dt><dd>${o(t.weight_label)}</dd></div>`:""}
          ${p(t)?`<div><dt>Quantidade por pedido</dt><dd>de ${o(c(b(t),t))} a ${o(c(w(t),t))}</dd></div>`:""}
        </dl>
        ${t.description?`<div class="prose">${o(t.description).split(/\n{2,}/).map(e=>`<p>${e.replace(/\n/g,"<br>")}</p>`).join("")}</div>`:t.short_description?`<p>${o(t.short_description)}</p>`:""}
        ${p(t)?`<div class="buybox">
            <div class="buybox-row"><span class="buybox-label">Quantidade</span>${$(t,s,"pq")}</div>
            <p class="buybox-total">Total: <strong id="ptotal">${m(u(i.price,s))}</strong>${t.unit==="kg"?"<small>Valor estimado: o peso final pode variar um pouco.</small>":""}</p>
            <button class="btn btn-primary btn-lg btn-block" id="padd" type="button">${d("cart")}Adicionar ao carrinho</button>
            <a class="btn btn-ghost btn-block" href="carrinho.html">Ver carrinho</a>
          </div>`:`<div class="buybox off"><p>${t.available?"Este produto est\xE1 sem pre\xE7o definido. Consulte nossa equipe.":"Este produto est\xE1 indispon\xEDvel no momento."}</p>
            ${v.whatsapp?`<a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="${o(x(v.whatsapp,`Ol\xE1! Gostaria de saber sobre o produto: ${t.name}.`))}">${d("whatsapp")}Perguntar no WhatsApp</a>`:'<a class="btn btn-ghost btn-block" href="contato.html">Fale conosco</a>'}</div>`}
        ${t.details?`<details class="more" open><summary>Informa\xE7\xF5es adicionais</summary><div class="prose">${o(t.details).replace(/\n/g,"<br>")}</div></details>`:""}
      </div>
    </article>
    <section class="section-tight" id="related-zone" hidden><h2 class="section-title">Voc\xEA tamb\xE9m pode gostar</h2><div class="grid" id="related"></div></section>
  </div>`,p(t)){let e=n(".buybox");e.addEventListener("click",A=>{let y=A.target.closest("[data-dq]");y&&(s=P(t,s,Number(y.dataset.dq)),e.querySelector(".qty").outerHTML=$(t,s,"pq"),n("#ptotal").textContent=m(u(i.price,s)))}),n("#padd").addEventListener("click",()=>{h.add(t,s,i.price,!0),E(`${t.name} no carrinho (${c(s,t)}).`,"ok",{label:"Ver carrinho",href:"carrinho.html"})})}let l=a.products.filter(e=>e.id!==t.id&&e.category_id===t.category_id).slice(0,4),j=l.length<4?a.products.filter(e=>e.id!==t.id&&!l.includes(e)).slice(0,4-l.length):[],f=[...l,...j];f.length&&(n("#related-zone").hidden=!1,n("#related").innerHTML=f.map(e=>V(e,a)).join(""),C(n("#related"),a))}export{R as render};
