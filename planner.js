let selected = [];
const R = 2;
const discountRate = 5 + R;
const serviceCharge = 100 + (20 * R);
const maxLimit = 2 + R;

function getLimit(item){
  return Math.min(item.capacity, maxLimit);
}

function showList(list){
  const box = document.getElementById('list');
  box.textContent = '';
  if(list.length == 0){
    const p = document.createElement('p');
    p.textContent = 'No item found. Kuch nahi mila.';
    p.style.color = '#C2410C';
    p.style.fontWeight = 'bold';
    box.appendChild(p);
    return;
  }
  for(let i=0; i<list.length; i++){
    const item = list[i];
    const div = document.createElement('div');
    div.style.background = '#FFEDD5';
    div.style.border = '2px solid #FDBA74';
    div.style.borderRadius = '12px';
    div.style.padding = '12px';
    div.style.margin = '10px 0';
    const h = document.createElement('b');
    h.textContent = item.name + ' - PKR ' + item.price;
    h.style.color = '#C2410C';
    const d = document.createElement('p');
    d.textContent = item.description + ' | Category: ' + item.category;
    d.style.fontWeight = 'bold';
    d.style.color = '#C2410C';
    const btn = document.createElement('button');
    btn.textContent = '+ Add';
    btn.style.background = '#EA580C';
    btn.style.color = 'white';
    btn.style.fontWeight = 'bold';
    btn.style.border = 'none';
    btn.style.borderRadius = '8px';
    btn.style.padding = '8px 15px';
    btn.onclick = function(){ addItem(item.id); };
    div.appendChild(h);
    div.appendChild(document.createElement('br'));
    div.appendChild(d);
    div.appendChild(btn);
    box.appendChild(div);
  }
}

function filterList(){
  const q = document.getElementById('search').value.trim().toLowerCase();
  const cat = document.getElementById('catFilter').value;
  let result = records.filter(function(r){
    return r.name.toLowerCase().includes(q) && (cat == '' || r.category == cat);
  });
  showList(result);
}

function addItem(id){
  try{
    if(!id) throw 'ID nahi hai';
    const item = records.find(function(r){ return r.id == id; });
    let found = null;
    let i = 0;
    while(i < selected.length){
      if(selected[i].id == id){ found = selected[i]; break; }
      i++;
    }
    if(found){
      if(found.qty < getLimit(item)){ found.qty++; }
      else { alert('Zyada se zyada ' + getLimit(item) + ' le sakte ho'); }
    } else {
      selected.push({id:item.id, name:item.name, price:item.price, qty:1});
    }
    showPlan();
  }catch(e){
    alert('Error: ' + e);
  }
}

function changeQty(id, delta){
  const s = selected.find(function(x){ return x.id == id; });
  const item = records.find(function(r){ return r.id == id; });
  if(!s) return;
  s.qty = s.qty + delta;
  if(s.qty > getLimit(item)) s.qty = getLimit(item);
  if(s.qty <= 0){
    selected = selected.filter(function(x){ return x.id != id; });
  }
  showPlan();
}

function removeItem(id){
  selected = selected.filter(function(x){ return x.id != id; });
  showPlan();
}

function calculate(){
  let subtotal = 0;
  for(let i=0; i<selected.length; i++){
    subtotal = subtotal + selected[i].price * selected[i].qty;
  }
  let discount = 0;
  if(selected.length >= 3){
    discount = subtotal * discountRate / 100;
  }
  let charge = 0;
  if(selected.length > 0){ charge = serviceCharge; }
  let total = subtotal - discount + charge;
  if(selected.length == 0){
    subtotal = 0; discount = 0; charge = 0; total = 0;
  }
  return {subtotal:subtotal, discount:discount, charge:charge, total:total};
}

function showPlan(){
  const box = document.getElementById('planList');
  box.textContent = '';
  selected.forEach(function(s){
    const div = document.createElement('div');
    div.style.fontWeight = 'bold';
    div.style.color = '#C2410C';
    div.textContent = s.name + ' x ' + s.qty + ' = PKR ' + (s.price * s.qty);
    const b1 = document.createElement('button');
    b1.textContent = '-';
    b1.onclick = function(){ changeQty(s.id, -1); };
    const b2 = document.createElement('button');
    b2.textContent = '+';
    b2.onclick = function(){ changeQty(s.id, 1); };
    const b3 = document.createElement('button');
    b3.textContent = 'Remove';
    b3.onclick = function(){ removeItem(s.id); };
    div.appendChild(document.createElement('br'));
    div.appendChild(b1);
    div.appendChild(b2);
    div.appendChild(b3);
    box.appendChild(div);
  });
  const c = calculate();
  document.getElementById('subtotal').textContent = 'Subtotal: PKR ' + c.subtotal.toFixed(2);
  document.getElementById('discount').textContent = 'Discount: PKR ' + c.discount.toFixed(2);
  document.getElementById('charge').textContent = 'Service Charge: PKR ' + c.charge.toFixed(2);
  document.getElementById('total').textContent = 'Final Total: PKR ' + c.total.toFixed(2);
  document.getElementById('countItems').textContent = 'Distinct Items: ' + selected.length;
  checkBudget();
}

function checkBudget(){
  const val = document.getElementById('budget').value;
  const msg = document.getElementById('budgetResult');
  const total = calculate().total;
  if(val.trim() == '' || isNaN(val) || Number(val) < 0){
    msg.textContent = 'Budget sahi likho';
    msg.style.color = 'red';
    return;
  }
  const budget = Number(val);
  if(total < budget){
    msg.textContent = 'Within Budget! Remaining: PKR ' + (budget - total).toFixed(2);
    msg.style.color = 'green';
    msg.classList.add('ok');
  } else if(total == budget){
    msg.textContent = 'Exactly On Budget!';
    msg.style.color = 'green';
  } else {
    msg.textContent = 'Over Budget! Exceeded: PKR ' + (total - budget).toFixed(2);
    msg.style.color = 'red';
  }
}

document.getElementById('search').addEventListener('input', filterList);
document.getElementById('catFilter').addEventListener('change', filterList);
document.getElementById('budget').addEventListener('input', checkBudget);
document.getElementById('restoreBtn').addEventListener('click', function(){
  document.getElementById('search').value = '';
  document.getElementById('catFilter').value = '';
  showList(records);
});
document.getElementById('clearBtn').addEventListener('click', function(){
  const ok = confirm('Pakka clear karna hai?');
  if(ok){ selected = []; showPlan(); }
});
showList(records);
showPlan();
