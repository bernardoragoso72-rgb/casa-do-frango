import{c as i,g as n,t as u,u as o,v as l,w as r,x as d}from"./chunk-BL36JTFB.js";function m(t,a,e){return`<div class="qty" data-qty-for="${i(t.id)}" role="group" aria-label="Quantidade de ${i(t.name)}">
    <button type="button" class="qty-btn" data-dq="-1" aria-label="Diminuir quantidade"${a<=l(t)?" disabled":""}>${n("minus")}</button>
    <output class="qty-val" ${e?`id="${e}"`:""} aria-live="polite">${i(u(a,t))}</output>
    <button type="button" class="qty-btn" data-dq="1" aria-label="Aumentar quantidade"${a>=r(t)?" disabled":""}>${n("plus")}</button>
  </div>`}function q(t,a,e){return d(Number(a)+e*o(t),t)}export{m as a,q as b};
