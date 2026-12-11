let selected = [];
const R = 2;
const discountRate = 5 + R;
const serviceCharge = 100 + (20 * R);
const maxLimit = 2 + R;

function getLimit(item){ return Math.min(item.capacity, maxLimit); }

function showList(list){
  const box = document.getElementById('list');
  box.textContent = '';
  if(list.length == 0){
    const p = document.createElement('p');
    p.textContent = 'No item found.';
    p.style.fontWeight = 'bold';
    p.style.color = '#0B4F3A';
    box.appendChild(p);
    return;
  }
  for(let i=0; i<list.length; i++){
    const item = list[i];
    const div = document.createElement('div');
    div.style.background = 'white';
    div.style.border = '2px solid #A8E6C5';
    div.style.borderRadius = '15px';
    div.style.overflow = 'hidden';
    const img = document.createElement('img');
    img.src = item.img;
    img.style.width = '100%';
    img.style.height = '160px';
    img.style.objectFit = 'cover';
    img.style.display = 'block';
    img.onerror = function(){ img.src = 'https://picsum.photos/seed/truck' + item.id + '/800/400'; };
    const inner = document.createElement('div');
    inner.style.padding = '12px';
    const cat = document.createElement('span');
    cat.textContent = item.category;
    cat.style.background = '#0B4F3A';
    cat.style.color = 'white';
    cat.style.fontWeight = 'bold';
    cat.style.padding = '4px 10px';
    cat.style.borderRadius = '15px';
    cat.style.fontSize = '12px';
    const h = document.createElement('h3');
    h.textContent = item.name;
    h.style.margin = '8px 0 4px 0';
    const d = document.createElement('p');
    d.textContent = item.description;
    d.style.color = '#666';
    d.style.fontWeight = 'bold';
    const price = document.createElement('p');
    price.textContent = 'PKR ' + item.price;
    price.style.color = '#0B4F3A';
    price.style.fontWeight = 'bold';
    price.style.fontSize = '18px';
    const cap = document.createElement('p');
    cap.textContent = 'Capacity: ' + item.capacity + ' | Max: ' + getLimit(item);
    cap.style.fontWeight = 'bold';
    cap.style.color = '#0B4F3A';
    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.justifyContent = 'space-between';
    row.style.alignItems = 'center';
    const minus = document.createElement('button');
    minus.textContent = '-';
    minus.style.background = '#0B4F3A';
    minus.style.color = 'white';
    minus.style.border = 'none';
    minus.style.borderRadius = '50%';
    minus.style.width = '35px';
    minus.style.height = '35px';
    minus.style.fontWeight = 'bold';
    minus.onclick = function(){ changeQty(item.id, -1); };
    const qty = document.createElement('b');
    qty.id = 'qty-' + item.id;
    qty.textContent = '0';
    qty.style.fontSize = '18px';
    const plus = document.createElement('button');
    plus.textContent = '+';
    plus.style.background = '#0B4F3A';
    plus.style.color = 'white';
    plus.style.border = 'none';
    plus.style.borderRadius = '50%';
    plus.style.width = '35px';
    plus.style.height = '35px';
    plus.style.fontWeight = 'bold';
    plus.onclick = function(){ addItem(item.id); };
    row.appendChild(minus);
    row.appendChild(qty);
    row.appendChild(plus);
    inner.appendChild(cat);
    inner.appendChild(h);
    inner.appendChild(d);
    inner.appendChild(price);
    inner.appendChild(cap);
    inner.appendChild(row);
    div.appendChild(img);
    div.appendChild(inner);
    box.appendChild(div);
  }
  syncQty();
}

function syncQty(){
  selected.forEach(function(s){
    const el = document.getElementById('qty-' + s.id);
    if(el) el.textContent = s.qty;
  });
}

function filterList(){
  const q = document.getElementById('search').value.trim().toLowerCase();
  const cat = document.getElementById('catFilter').value;
  const sort = document.getElementById('sort').value;
  let result = records.filter(function(r){
    return r.name.toLowerCase().includes(q) && (cat == '' || r.category == cat);
  });
  if(sort == 'low') result.sort(function(a,b){ return a.price - b.price; });
  if(sort == 'high') result.sort(function(a,b){ return b.price - a.price; });
  if(sort == 'name') result.sort(function(a,b){ return a.name.localeCompare(b.name); });
  showList(result);
}

function addItem(id){
  try{
    if(!id) throw 'ID is missing';
    const item = records.find(function(r){ return r.id == id; });
    let found = null;
    let i = 0;
    while(i < selected.length){
      if(selected[i].id == id){ found = selected[i]; break; }
      i++;
    }
    if(found){
      if(found.qty < getLimit(item)){ found.qty++; } else { alert('Max ' + getLimit(item)); }
    } else {
      selected.push({id:item.id, name:item.name, price:item.price, qty:1});
    }
    showPlan();
  }catch(e){ alert('Error: ' + e); }
}

function changeQty(id, delta){
  const s = selected.find(function(x){ return x.id == id; });
  if(!s) return;
  const item = records.find(function(r){ return r.id == id; });
  s.qty = s.qty + delta;
  if(s.qty > getLimit(item)) s.qty = getLimit(item);
  if(s.qty <= 0){ selected = selected.filter(function(x){ return x.id != id; }); }
  showPlan();
}

function removeItem(id){
  selected = selected.filter(function(x){ return x.id != id; });
  showPlan();
}

function calculate(){
  let subtotal = 0;
  for(let i=0; i<selected.length; i++){ subtotal = subtotal + selected[i].price * selected[i].qty; }
  let discount = 0;
  if(selected.length >= 3){ discount = subtotal * discountRate / 100; }
  let charge = 0;
  if(selected.length > 0){ charge = serviceCharge; }
  let total = subtotal - discount + charge;
  if(selected.length == 0){ subtotal=0; discount=0; charge=0; total=0; }
  return {subtotal:subtotal, discount:discount, charge:charge, total:total};
}

function showPlan(){
  const box = document.getElementById('planList');
  box.textContent = '';
  selected.forEach(function(s){
    const div = document.createElement('div');
    div.style.fontWeight = 'bold';
    div.style.color = '#0B4F3A';
    div.textContent = s.name + ' x ' + s.qty + ' = PKR ' + (s.price * s.qty);
    const b = document.createElement('button');
    b.textContent = 'Remove';
    b.onclick = function(){ removeItem(s.id); };
    div.appendChild(document.createElement('br'));
    div.appendChild(b);
    box.appendChild(div);
  });
  const c = calculate();
  document.getElementById('subtotal').textContent = 'Subtotal: PKR ' + c.subtotal.toFixed(2);
  document.getElementById('discount').textContent = 'Discount: PKR ' + c.discount.toFixed(2);
  document.getElementById('charge').textContent = 'Service Charge: PKR ' + c.charge.toFixed(2);
  document.getElementById('total').textContent = 'Final Total: PKR ' + c.total.toFixed(2);
  document.getElementById('countItems').textContent = 'Distinct Items: ' + selected.length;
  syncQty();
  checkBudget();
}

function checkBudget(){
  const val = document.getElementById('budget').value;
  const msg = document.getElementById('budgetResult');
  const total = calculate().total;
  if(val.trim() == ''){
    msg.textContent = '';
    return;
  }
  if(isNaN(val) || Number(val) < 0){
    msg.textContent = 'Budget sahi likho';
    msg.style.color = 'red';
    return;
  }
  const budget = Number(val);
  if(total < budget){ msg.textContent = 'Within Budget! Remaining: PKR ' + (budget-total).toFixed(2); msg.style.color = 'green'; }
  else if(total == budget){ msg.textContent = 'Exactly On Budget!'; msg.style.color = 'green'; }
  else { msg.textContent = 'Over Budget! Exceeded: PKR ' + (total-budget).toFixed(2); msg.style.color = 'red'; }
}

document.getElementById('search').addEventListener('input', filterList);
document.getElementById('catFilter').addEventListener('change', filterList);
document.getElementById('sort').addEventListener('change', filterList);
document.getElementById('budget').addEventListener('input', checkBudget);
document.getElementById('restoreBtn').addEventListener('click', function(){
  document.getElementById('search').value = '';
  document.getElementById('catFilter').value = '';
  document.getElementById('sort').value = '';
  showList(records);
});
document.getElementById('clearBtn').addEventListener('click', function(){
  const ok = confirm('Pakka clear karna hai?');
  if(ok){ selected = []; showPlan(); syncQty(); showList(records); }
});
showList(records);
showPlan();

    
    
