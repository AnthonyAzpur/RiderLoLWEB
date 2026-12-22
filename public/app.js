(() => {
 const $=id=>document.getElementById(id);
 const menu=document.querySelector('.menu'), nav=$('navlinks');
 menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú')}));
 const money=c=>'S/ '+(c/100).toFixed(2);
 const amount=$('amount'),range=$('range'),level=$('level');
 if(!amount || !range || !level) return;
 function calculate(){
  const mode=document.querySelector('input[name="mode"]:checked').value;
  $('amount-label').textContent=mode==='net'?'Ganancia neta deseada (S/)':'Precio del viaje (S/)';
  $('mode-hint').textContent=mode==='net'?'Calcula el precio en efectivo necesario para alcanzar tu ganancia.':'Introduce el precio que pagaría el pasajero.';
  const value=Number(amount.value);
  const pct=Number(level.value);
  if(!amount.value || !Number.isFinite(value) || value<.1||value>10000){
    for(const id of ['gross','fee','net'])$(id).textContent='—';
    $('calc-note').textContent='Introduce un importe válido de S/ 0.10 a S/ 10,000.';
    $('bar').style.width='0%';return;
  }
  const cents=Math.round(value*100), rate=Math.round(pct*10);
  const commission=gross=>Math.floor((gross*rate+500)/1000);
  let gross=mode==='net'?Math.ceil((cents*1000)/(1000-rate)/10)*10:cents;
  while(mode==='net'&&gross-commission(gross)<cents)gross+=10;
  const fee=commission(gross),net=gross-fee;
  $('gross').textContent=money(gross);$('fee').textContent=money(fee);$('net').textContent=money(net);$('rate').textContent=pct+'%';$('bar').style.width=(net/gross*100)+'%';
  $('calc-note').textContent='No incluye gastos propios del conductor. Las operaciones financieras todavía están en preparación.';
 }
 range.addEventListener('input',()=>{amount.value=range.value;calculate()});
 amount.addEventListener('input',()=>{range.value=amount.value;calculate()});
 level.addEventListener('change',calculate);
 document.querySelectorAll('input[name="mode"]').forEach(r=>r.addEventListener('change',calculate));
 calculate();
})();
