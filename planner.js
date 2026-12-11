let plan = [];
function showList(){
  let s = document.getElementById("search").value.toLowerCase();
  let f = document.getElementById("filter").value;
  let list = document.getElementById("list");
  list.innerHTML = "";
  let filtered = courses.filter(function(c){
    return c.name.toLowerCase().includes(s) && (f === "" || c.category === f);
  });
  if(filtered.length === 0){ list.innerHTML = "<p>No courses found.</p>"; return; }
  filtered.forEach(function(c){
    let d = document.createElement("div");
    d.className = "course-card";
    d.innerHTML = "<h3>" + c.name + "</h3><p>" + c.description + "</p><p>PKR " + c.fee + " | " + c.duration + " Weeks | " + c.mode + "</p><button onclick=\"addPlan(" + c.id + ")\">Add</button>";
    list.appendChild(d);
  });
}
function addPlan(id){
  let item = plan.find(function(p){ return p.id === id; });
  if(item){
    if(item.qty < 4){ item.qty++; } else { alert("Max quantity is 4"); return; }
  } else {
    let course = courses.find(function(c){ return c.id === id; });
    plan.push({id: course.id, name: course.name, fee: course.fee, qty: 1});
  }
  showPlan();
}
function showPlan(){
  let planDiv = document.getElementById("plan");
  let out = document.getElementById("out");
  if(plan.length === 0){ planDiv.innerHTML = "Nothing selected yet"; out.innerHTML = ""; return; }
  let subtotal = 0; let totalQty = 0; let html = "";
  plan.forEach(function(p){
    let line = p.fee * p.qty; subtotal += line; totalQty += p.qty;
    html += "<p>" + p.name + " x " + p.qty + " = PKR " + line + " <button onclick=\"changeQty(" + p.id + ",1)\">+</button> <button onclick=\"changeQty(" + p.id + ",-1)\">-</button> <button onclick=\"removeItem(" + p.id + ")\">Remove</button></p>";
  });
  let discount = totalQty >= 3 ? subtotal * 0.07 : 0;
  let total = subtotal - discount + 140;
  planDiv.innerHTML = html;
  out.innerHTML = "<p>Items: " + totalQty + " | Subtotal: PKR " + subtotal + "</p><p>Discount (7%): PKR " + discount.toFixed(2) + "</p><p>Service: PKR 140</p><h3>Total: PKR " + total.toFixed(2) + "</h3>";
  window.currentTotal = total;
}
function changeQty(id, ch){
  let item = plan.find(function(p){ return p.id === id; });
  item.qty += ch;
  if(item.qty > 4){ item.qty = 4; alert("Max quantity is 4"); }
  if(item.qty <= 0){ plan = plan.filter(function(p){ return p.id !== id; }); }
  showPlan();
}
function removeItem(id){ plan = plan.filter(function(p){ return p.id !== id; }); showPlan(); }
function clearPlan(){ plan = []; showPlan(); document.getElementById("budgetMsg").textContent = ""; }
function checkBudget(){
  let budget = Number(document.getElementById("budget").value);
  let msg = document.getElementById("budgetMsg");
  if(!budget){ msg.textContent = "Please enter budget first."; return; }
  if(!window.currentTotal){ msg.textContent = "Please add a course first."; return; }
  if(window.currentTotal <= budget){ msg.textContent = "Within budget. Total: " + window.currentTotal.toFixed(2); }
  else { msg.textContent = "Over budget by PKR " + (window.currentTotal - budget).toFixed(2); }
}
document.getElementById("search").addEventListener("input", showList);
document.getElementById("filter").addEventListener("change", showList);
showList();