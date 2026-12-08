import{a as w,b as k}from"./chunk-NLQ5PCTC.js";import{a as f,b as _,c as C}from"./chunk-OZNKNCPC.js";import{D as p,E as h,H as g,I as y,O as q,c as i,d as s,g as r,s as v}from"./chunk-BL36JTFB.js";import"./chunk-VOUWBP4Z.js";function R(d){let m=h("#cart"),e=d.settings.pedidos,$=d.settings.loja;function l(){let a=f(d);if(a.empty){m.innerHTML=q("Seu carrinho est\xE1 vazio.","Escolha seus produtos de frango e eles aparecem aqui.",'<a class="btn btn-primary" href="produtos.html">Ver produtos</a>');return}let u=a.lines.map(t=>{let n=t.p?t.p.name:t.it.name||"Produto",b=t.p?`produto.html?p=${encodeURIComponent(t.p.slug)}`:null;return`<li class="cline${t.problem?" has-problem":""}" data-id="${i(t.it.id)}">
        <div class="cline-img">${g(t.p?.image_path,n,{w:120,h:90})}</div>
        <div class="cline-main">
          <h3>${b?`<a href="${b}">${i(n)}</a>`:i(n)}</h3>
          ${t.problem?`<p class="cline-problem">${r("alert")}${i(t.problem)}</p>`:`<p class="cline-unit">${s(t.info.price)} ${i(v(t.p))}${t.info.original?` <s>${s(t.info.original)}</s>`:""}</p>
             ${t.changed?`<p class="cline-changed">${r("alert")}Pre\xE7o atualizado: era ${s(t.oldPrice)}, agora ${s(t.info.price)}.</p>`:""}`}
        </div>
        <div class="cline-qty">${t.problem?"":w(t.p,t.qty)}</div>
        <div class="cline-total">${t.problem?"":`<span class="sr-only">Subtotal: </span>${s(t.total)}`}</div>
        <button class="cline-remove" type="button" data-remove="${i(t.it.id)}" aria-label="Remover ${i(n)} do carrinho">${r("trash")}<span>Remover</span></button>
      </li>`}).join(""),c=e.ativo&&(e.entrega||e.retirada)&&!a.blocked&&!a.priceChanged,o;e.ativo?a.priceChanged?o=`<p class="notice notice-warn">${r("alert")}Alguns pre\xE7os mudaram desde que voc\xEA adicionou os produtos. Confira e confirme para continuar.</p>
        <button class="btn btn-primary btn-lg btn-block" type="button" id="accept-prices">Confirmar novos pre\xE7os</button>`:a.blocked?o=`<p class="notice notice-warn">${r("alert")}Remova os itens indispon\xEDveis para continuar.</p><button class="btn btn-primary btn-lg btn-block" type="button" disabled>Finalizar pedido</button>`:o=`<a class="btn btn-primary btn-lg btn-block" href="finalizar.html">Finalizar pedido${r("arrow")}</a>`:o=`<p class="notice">Os pedidos pelo site ainda n\xE3o est\xE3o dispon\xEDveis.${$.whatsapp?" Envie sua lista pelo WhatsApp e nossa equipe confirma com voc\xEA.":""}</p>
        ${$.whatsapp?`<a class="btn btn-wa btn-lg btn-block" target="_blank" rel="noopener" href="${i(y($.whatsapp,C(a)))}">${r("whatsapp")}Enviar pedido pelo WhatsApp</a>`:""}`,m.innerHTML=`<div class="cart-layout">
      <section aria-labelledby="cart-items-title"><h2 class="sr-only" id="cart-items-title">Itens do carrinho</h2><ul class="clines">${u}</ul>
        <div class="cart-tools"><a class="btn btn-ghost" href="produtos.html">${r("back")}Continuar comprando</a><button class="btn btn-link" type="button" id="clear-cart">Esvaziar carrinho</button></div></section>
      <aside class="summary" aria-labelledby="sum-title">
        <h2 id="sum-title">Resumo</h2>
        <dl class="sum-rows"><div><dt>Subtotal</dt><dd>${s(a.subtotal)}</dd></div>
          <div><dt>Entrega</dt><dd class="muted">${e.entrega?typeof e.taxa_entrega=="number"?e.taxa_entrega===0?"Gr\xE1tis":`${s(e.taxa_entrega)} (se escolher entrega)`:"A combinar":"Retirada na loja"}</dd></div></dl>
        <p class="sum-total"><span>Total estimado</span><strong>${s(a.subtotal)}</strong></p>
        ${a.hasWeight?'<p class="small muted">Produtos vendidos por quilo t\xEAm valor estimado: o peso final pode variar um pouco.</p>':""}
        ${typeof e.pedido_minimo=="number"&&a.subtotal<e.pedido_minimo?`<p class="notice notice-warn">Pedido m\xEDnimo: ${s(e.pedido_minimo)}.</p>`:""}
        ${c&&typeof e.pedido_minimo=="number"&&a.subtotal<e.pedido_minimo?'<button class="btn btn-primary btn-lg btn-block" disabled>Finalizar pedido</button>':o}
      </aside></div>`}m.addEventListener("click",async a=>{let u=a.target.closest("[data-remove]");if(u){p.remove(u.dataset.remove),l(),h("#cart h2, #cart .btn")?.focus?.();return}let c=a.target.closest("[data-dq]");if(c){let o=c.closest("[data-qty-for]").dataset.qtyFor,t=d.products.find(b=>b.id===o),n=p.get(o);t&&n&&(p.setQty(o,k(t,n.qty,Number(c.dataset.dq))),l(),m.querySelector(`[data-qty-for="${CSS.escape(o)}"] [data-dq="${c.dataset.dq}"]`)?.focus());return}if(a.target.closest("#accept-prices")){_(f(d)),l();return}a.target.closest("#clear-cart")&&(p.clear(),l())}),l()}export{R as render};
