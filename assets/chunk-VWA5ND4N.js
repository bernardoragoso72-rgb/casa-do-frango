import{a as L}from"./chunk-XWXIRNR2.js";import{b as u}from"./chunk-3LF3AVBJ.js";import{E as p,I as S,N as m,O as T,P as k,c as t,d as o,g as i,n as P,t as w}from"./chunk-BL36JTFB.js";import{i as E,j as C}from"./chunk-VOUWBP4Z.js";var h={recebido:{label:"Pedido recebido",short:"Recebido",text:"Recebemos seu pedido. Em breve a loja vai confirmar."},confirmado:{label:"Pedido confirmado",short:"Confirmado",text:"A loja confirmou seu pedido."},em_preparo:{label:"Em prepara\xE7\xE3o",short:"Em prepara\xE7\xE3o",text:"Estamos preparando seu pedido."},pronto_retirada:{label:"Pronto para retirada",short:"Pronto p/ retirada",text:"Seu pedido est\xE1 pronto. Pode vir buscar!"},saiu_entrega:{label:"Saiu para entrega",short:"Saiu p/ entrega",text:"Seu pedido est\xE1 a caminho."},concluido:{label:"Pedido conclu\xEDdo",short:"Conclu\xEDdo",text:"Pedido conclu\xEDdo. Obrigado pela prefer\xEAncia!"},cancelado:{label:"Pedido cancelado",short:"Cancelado",text:"Este pedido foi cancelado. Em caso de d\xFAvida, fale conosco."}};function j(n){return["recebido","confirmado","em_preparo",n==="entrega"?"saiu_entrega":"pronto_retirada","concluido"]}var A={dinheiro:"Dinheiro",pix:"PIX",cartao:"Cart\xE3o (na entrega/retirada)"},F={entrega:"Entrega",retirada:"Retirada na loja"};var N=n=>n.toUpperCase().replace(/(.{4})(?=.)/g,"$1-");async function B(n){let _=new URLSearchParams(location.search),l=(_.get("c")||"").toLowerCase(),I=_.get("novo")==="1",c=p("#order");if(!L.test(l)){location.replace("acompanhar.html");return}async function v(e){let r;try{let[d,$]=await Promise.all([E(`orders/${l}`),C("itens",null,null,`orders/${l}`)]);r=d?P(l,d,$.sort((b,s)=>Number(b.id)-Number(s.id))):null}catch(d){c.innerHTML=k(d);return}if(!r){c.innerHTML=T("Pedido n\xE3o encontrado","Confira o c\xF3digo de acompanhamento.",'<a class="btn btn-primary" href="acompanhar.html">Tentar de novo</a>');return}R(r),e&&m("Status atualizado.")}function R(e){let r=h[e.status]||h.recebido,d=j(e.fulfillment),$=new Set(e.events.map(a=>a.status)),b=d.indexOf(e.status),s=n.settings.pedidos,f=n.settings.loja,x=e.address?[`${e.address.rua}, ${e.address.numero}`,e.address.complemento,e.address.bairro,e.address.referencia?`Ref.: ${e.address.referencia}`:""].filter(Boolean).join(" \xB7 "):"";c.innerHTML=`
      ${I?`<div class="success-hero" role="status"><span class="success-ic">${i("check")}</span><div><h1>Pedido recebido com sucesso!</h1><p>Guarde o c\xF3digo abaixo (ou salve este link) para acompanhar seu pedido.</p></div></div>`:'<h1 class="page-title">Acompanhar pedido</h1>'}
      <div class="order-ids">
        <div><span>N\xFAmero do pedido</span><strong>#${t(e.number)}</strong></div>
        <div><span>C\xF3digo de acompanhamento</span><strong class="mono">${t(N(e.code))}</strong></div>
        <div><span>Feito em</span><strong>${t(u(e.created_at))}</strong></div>
      </div>
      <section class="card-block status-card ${e.status==="cancelado"?"is-cancel":""}" aria-labelledby="st-title">
        <div class="status-head"><h2 id="st-title">${t(r.label)}</h2><button class="btn btn-ghost btn-sm" type="button" id="refresh">${i("refresh")}Atualizar</button></div>
        <p>${t(r.text)}</p>
        ${e.status==="cancelado"?"":`<ol class="timeline">${d.map((a,M)=>{let g=M<=b||$.has(a),y=[...e.events].reverse().find(q=>q.status===a);return`<li class="${g?"done":""}${a===e.status?" current":""}"${a===e.status?' aria-current="step"':""}><span class="tl-dot" aria-hidden="true">${g?i("check"):""}</span><span class="tl-text"><strong>${t(h[a].short)}</strong>${y?`<small>${t(u(y.at))}</small>`:""}<span class="sr-only">${g?" (conclu\xEDda)":" (pendente)"}</span></span></li>`}).join("")}</ol>`}
        ${e.events.filter(a=>a.note).length?`<ul class="notes">${e.events.filter(a=>a.note).map(a=>`<li>${i("chat")}<span>${t(a.note)}</span><small>${t(u(a.at))}</small></li>`).join("")}</ul>`:""}
      </section>
      ${e.payment_method==="pix"&&s.pix_chave&&!["concluido","cancelado"].includes(e.status)?`<section class="card-block pix-card" aria-labelledby="pix-title">
        <h2 id="pix-title">${i("pix")}Pagamento via PIX</h2>
        <p>Valor: <strong>${o(e.total)}</strong>${e.delivery_fee_pending||e.has_weight_items?" (estimado \u2014 confirme o valor final com a loja antes de pagar)":""}</p>
        <div class="pix-key"><span>${t(s.pix_tipo?`Chave (${s.pix_tipo})`:"Chave PIX")}</span><code id="pix-key">${t(s.pix_chave)}</code><button class="btn btn-ghost btn-sm" type="button" id="copy-pix">Copiar</button></div>
        ${s.pix_nome?`<p class="small">Favorecido: ${t(s.pix_nome)}</p>`:""}
        <p class="small muted">Envie o comprovante para a loja${f.whatsapp?" pelo WhatsApp":""}. O site n\xE3o confirma pagamentos automaticamente.</p>
      </section>`:""}
      <div class="order-grid">
        <section class="card-block" aria-labelledby="items-title"><h2 id="items-title">Resumo do pedido</h2>
          <ul class="sum-items">${e.items.map(a=>`<li><span>${t(w(a.quantity,{unit:a.unit,unit_label:a.unit_label}))} \xB7 ${t(a.name)}<small>${o(a.unit_price)} cada${a.unit==="kg"?" kg":""}${a.original_price?` (oferta, de ${o(a.original_price)})`:""}</small></span><span>${o(a.line_total)}</span></li>`).join("")}</ul>
          <dl class="sum-rows"><div><dt>Subtotal</dt><dd>${o(e.subtotal)}</dd></div>
            <div><dt>Entrega</dt><dd>${e.fulfillment==="retirada"?"Retirada":e.delivery_fee_pending?"A combinar":Number(e.delivery_fee)===0?"Gr\xE1tis":o(e.delivery_fee)}</dd></div></dl>
          <p class="sum-total"><span>Total${e.has_weight_items||e.delivery_fee_pending?" estimado":""}</span><strong>${o(e.total)}</strong></p>
          ${e.has_weight_items?'<p class="small muted">Itens por quilo: o valor final pode variar conforme o peso real.</p>':""}
        </section>
        <section class="card-block" aria-labelledby="cust-title"><h2 id="cust-title">Dados do pedido</h2>
          <dl class="kv">
            <div><dt>Cliente</dt><dd>${t(e.customer_name)}</dd></div>
            ${e.phone_end?`<div><dt>Telefone</dt><dd>final ${t(e.phone_end)}</dd></div>`:""}
            <div><dt>Recebimento</dt><dd>${t(F[e.fulfillment])}</dd></div>
            ${x?`<div><dt>Endere\xE7o</dt><dd>${t(x)}</dd></div>`:""}
            <div><dt>Pagamento</dt><dd>${t(A[e.payment_method])}${e.change_for?` \xB7 troco para ${o(e.change_for)}`:""}</dd></div>
            ${e.notes?`<div><dt>Observa\xE7\xF5es</dt><dd>${t(e.notes)}</dd></div>`:""}
          </dl>
          <p class="small muted">Por seguran\xE7a, telefone e endere\xE7o n\xE3o aparecem nesta p\xE1gina. A loja j\xE1 recebeu esses dados.</p>
          ${s.tempo_estimado&&e.fulfillment==="entrega"?`<p class="small">Tempo estimado de entrega: ${t(s.tempo_estimado)}.</p>`:""}
        </section>
      </div>
      <div class="order-actions">
        ${f.whatsapp?`<a class="btn btn-wa" target="_blank" rel="noopener" href="${t(S(f.whatsapp,`Ol\xE1! Fiz o pedido #${e.number} (c\xF3digo ${N(e.code)}) no site da Casa do Frango.`))}">${i("whatsapp")}Falar sobre este pedido</a>`:""}
        <a class="btn btn-ghost" href="produtos.html">Continuar comprando</a>
      </div>`,p("#refresh")?.addEventListener("click",()=>v(!0)),p("#copy-pix")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(s.pix_chave),m("Chave PIX copiada.")}catch{m("N\xE3o foi poss\xEDvel copiar. Selecione a chave e copie manualmente.","error")}})}await v(!1),setInterval(()=>{document.visibilityState==="visible"&&!c.querySelector(".status-card.is-cancel")&&v(!1)},3e4)}export{B as render};
