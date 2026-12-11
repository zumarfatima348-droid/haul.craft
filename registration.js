let form = document.getElementById("form");
let comments = document.getElementById("comments");
let count = document.getElementById("count");

comments.addEventListener("input", function(){
  count.textContent = comments.value.length + " / 200";
});

form.addEventListener("submit", function(e){
  e.preventDefault();
  let ok = true;
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let age = document.getElementById("age").value;
  let date = document.getElementById("date").value;
  let course = document.getElementById("course").value;
  let mode = document.querySelector('input[name="mode"]:checked');
  let topics = document.querySelectorAll(".topic:checked");

  document.getElementById("eName").textContent = "";
  document.getElementById("eEmail").textContent = "";
  document.getElementById("eAge").textContent = "";
  document.getElementById="eDate").textContent = "";
  document.getElementById("eCourse").textContent = "";
  document.getElementById("eMode").textContent = "";
  document.getElementById("eTopic").textContent = "";

  if(name.length < 3){ document.getElementById("eName").textContent = "Please enter full name."; ok = false; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ document.getElementById("eEmail").textContent = "Please enter a valid email."; ok = false; }
  if(age < 16 || age > 65){ document.getElementById("eAge").textContent = "Age must be between 16 and 65."; ok = false; }
  if(!date || new Date(date) < new Date(new Date().toDateString())){ document.getElementById("eDate").textContent = "Date cannot be in the past."; ok = false; }
  if(!course){ document.getElementById("eCourse").textContent = "Please select a course."; ok = false; }
  if(!mode){ document.getElementById("eMode").textContent = "Please select learning mode."; ok = false; }
  if(topics.length === 0){ document.getElementById("eTopic").textContent = "Please select at least 1 topic."; ok = false; }

  let summary = document.getElementById("summary");
  if(ok){
    let topicList = "";
    topics.forEach(function(t){ topicList += t.value + ", "; });
    summary.innerHTML = "<h3>Registration Successful</h3><p>Name: " + name + "</p><p>Email: " + email + "</p><p>Age: " + age + "</p><p>Course: " + course + "</p><p>Mode: " + mode.value + "</p><p>Topics: " + topicList + "</p>";
    form.reset();
    count.textContent = "0 / 200";
  } else {
    summary.innerHTML = "<p style='color:red'>Please fix the errors above.</p>";
  }
});