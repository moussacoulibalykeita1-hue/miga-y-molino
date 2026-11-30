(() => {
  const byId = id => document.getElementById(id);
  const staffPage = !!byId('signin');
  const key = 'miga-service-v1';
  const tablesCount = 12;
  const read = () => JSON.parse(localStorage.getItem(key) || '{"orders":[],"tables":{},"bills":[]}');
  let waiter = sessionStorage.getItem('miga-staff') || '';
  function mutate(action) {
    const run = () => {
      const data = read();
      action(data);
      localStorage.setItem(key,JSON.stringify(data));
      if (staffPage) render();
    };
    return navigator.locks ? navigator.locks.request(key,run) : Promise.resolve().then(run);
  }
  if (!staffPage) {
  const $ = byId;
  const money = n => n.toLocaleString("es-ES",{style:"currency",currency:"EUR"});
  const colors = ['#e8c09b','#c9d4af','#d8b29d','#efca82','#dfad96','#e8d996'];
  const hero = document.querySelector('.showcase');
  let active = 0;
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hovering = false;
  const plates = products.map((p,i) => {
    const plate = document.createElement('div');
    plate.className = 'plate';
    plate.append(makeSculpture(i));
    $('plates').append(plate);
    return plate;
  });
  function rotate(step) {
    active = (active + step + products.length) % products.length;
    const p = products[active];
    document.body.style.setProperty('--field',colors[active]);
    plates.forEach((plate,i) => {
      const angle = (i-active)*2*Math.PI/products.length;
      const depth = Math.cos(angle);
      plate.style.transform = 'translate(-50%,-50%) translate(' + (Math.sin(angle)*hero.clientWidth*.32) + 'px,' + (depth*Math.min(165,hero.clientWidth*.30)) + 'px) scale(' + (.74+.28*depth) + ')';
      plate.style.zIndex = Math.round(depth*5)+6;
    });
    $('course').textContent = p.cat + ' · ' + String(active+1).padStart(2,'0') + ' / 06';
    $('feature').textContent = p.name;
    $('tasting').textContent = p.desc;
    $('feature-add').textContent = 'Añadir al carrito · ' + money(p.price);
    $('feature-add').dataset.add = p.id;
    $('play').textContent = playing ? 'Pausar' : 'Reproducir';
  }
  $('prev').onclick = () => rotate(-1);
  $('next').onclick = () => rotate(1);
  $('play').onclick = () => { playing = !playing; rotate(0); };
  hero.onpointerenter = () => { hovering = true; };
  hero.onpointerleave = () => { hovering = false; };
  setInterval(() => { if (playing && !hovering && !document.hidden && !hero.contains(document.activeElement)) rotate(1); },1900);
  window.addEventListener('resize',() => rotate(0));
  rotate(0);

  function fieldMode() {
    const mode = $('mode').value;
    const input = $('destination');
    input.value = '';
    input.type = mode === 'mesa' ? 'number' : 'text';
    input.min = '1'; input.max = tablesCount;
    input.required = mode !== 'recoger';
    $('where').hidden = !input.required;
    $('where').querySelector('span').textContent = mode === 'mesa' ? 'Número de mesa (1–12)' : 'Dirección de entrega';
  }
  $('mode').onchange = fieldMode;
  fieldMode();
  $('order').onclick = async () => {
    if (!$('fulfill').reportValidity()) return;
    const mode = $('mode').value;
    const destination = $('destination').value.trim();
    if (mode !== 'recoger' && !destination) return $('destination').focus();
    const lines = products.filter(p => cart[p.id]).map(p => ({id:p.id,name:p.name,cents:Math.round(p.price*100),qty:cart[p.id],state:'Pendiente'}));
    if (!lines.length) return;
    $('order').disabled = true;
    try {
      await mutate(data => {
        data.orders.push({id:crypto.randomUUID(),mode,destination:mode==='mesa'?String(Number(destination)):destination,lines,closed:false});
        if (mode==='mesa') {
          const table = data.tables[Number(destination)] ||= {owner:'',state:'Ocupada'};
          if (table.state==='Libre') table.state='Ocupada';
        }
      });
      cart={}; renderCart(); $('cart-count').textContent='0';
      $('receipt').textContent='Pedido de ejemplo registrado · '+(mode==='mesa'?'Mesa '+destination:mode);
    } catch { $('receipt').textContent='No se pudo guardar. Vuelve a intentarlo.'; renderCart(); }
  };
  return;
  }
  const $ = byId;
  const money = n => n.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
  $('signin').onsubmit = e => {
    e.preventDefault();
    if ($('pin').value !== '2407' || !$('waiter').value.trim()) { $('staff-notice').textContent='Comprueba el nombre y el código.'; return; }
    waiter=$('waiter').value.trim(); sessionStorage.setItem('miga-staff',waiter); $('pin').value=''; render();
  };
  $('logout').onclick=()=>{ waiter=''; sessionStorage.removeItem('miga-staff'); render(); };
  function element(tag,text) { const node=document.createElement(tag); node.textContent=text; return node; }
  function button(parent,label,action) { const b=element('button',label); b.onclick=action; parent.append(b); }
  function select(parent,label,choices,value,action) {
    const s=document.createElement('select'); s.setAttribute('aria-label',label);
    choices.forEach(c=>s.add(new Option(c,c))); s.value=value; s.onchange=()=>action(s.value); parent.append(s);
  }
  const openOrders=(data,n)=>data.orders.filter(o=>!o.closed && o.mode==='mesa' && Number(o.destination)===n);
  function printBill(bill) {
    const sheet=$('bill') || document.body.appendChild(document.createElement('article'));
    sheet.id='bill'; sheet.hidden=true;
    sheet.replaceChildren(element('h1','Miga & Molino'),element('h2','Factura de muestra · '+bill.number),element('p','Mesa '+bill.table+' · '+bill.date+' · '+bill.owner));
    bill.lines.forEach(l=>sheet.append(element('p',l.qty+' × '+l.name+' · '+money(l.cents*l.qty/100))));
    sheet.append(element('strong','Total · '+money(bill.lines.reduce((sum,l)=>sum+l.cents*l.qty,0)/100)));
    window.print();
  }
  function render() {
    $('signin').hidden=!!waiter; $('desk').hidden=!waiter;
    $('staff-notice').textContent=waiter?'Turno de '+waiter:'';
    const board=$('tables'); board.replaceChildren();
    if (!waiter) return;
    const data=read();
    for(let n=1;n<=tablesCount;n++) {
      const table=data.tables[n] || {owner:'',state:'Libre'};
      const card=element('article',''); board.append(card);
      card.append(element('h3','Mesa '+n),element('p',table.state+' · '+(table.owner||'Sin asignar')));
      const edit=fn=>mutate(d=>{if(d.tables[n]?.owner===waiter) fn(d,d.tables[n]);});
      if (!table.owner) button(card,'Coger mesa',()=>mutate(d=>{
        const t=d.tables[n] ||= {owner:'',state:'Libre'};
        if(!t.owner){t.owner=waiter;if(t.state==='Libre') t.state='Ocupada';}
      }));
      const mine=table.owner===waiter;
      if(mine) select(card,'Estado de mesa '+n,['Ocupada','En servicio','Cuenta solicitada'],table.state,v=>edit((d,t)=>t.state=v));
      const orders=openOrders(data,n);
      for(const order of orders) order.lines.forEach((line,i)=>{
        const row=element('div',''); row.className='dish'; card.append(row);
        row.append(element('span',line.qty+' × '+line.name));
        if(mine) select(row,'Estado de '+line.name,['Pendiente','En preparación','Listo','Servido'],line.state,v=>edit(d=>{
          const current=openOrders(d,n).find(o=>o.id===order.id); if(current) current.lines[i].state=v;
        })); else row.append(element('small',line.state));
      });
      if(mine && orders.length) button(card,'Facturar y cerrar',async()=>{
        let bill;
        await edit((d,t)=>{
          const current=openOrders(d,n); if(!current.length)return;
          bill={number:String(d.bills.length+1).padStart(5,'0'),table:n,owner:waiter,date:new Date().toLocaleString('es-ES'),lines:current.flatMap(o=>o.lines)};
          d.bills.push(bill); current.forEach(o=>o.closed=true); t.owner=''; t.state='Libre';
        });
        if(bill) printBill(bill);
      });
      if(mine && !orders.length) button(card,'Liberar mesa',()=>edit((d,t)=>{if(!openOrders(d,n).length){t.owner='';t.state='Libre';}}));
      const previous=data.bills.filter(b=>b.table===n).at(-1);
      if(previous)button(card,'Última factura',()=>printBill(previous));
    }
  }
  window.addEventListener('storage',render); render();
})();
