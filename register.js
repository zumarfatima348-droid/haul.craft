<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>HaulCraft | Register</title>
</head>
<body style="font-family:Arial; margin:0; background:#E6F7EE;">
<div style="background:#0B4F3A; color:white; padding:12px 20px; display:flex; justify-content:space-between;">
<b style="font-size:20px;">🚚 HaulCraft</b>
<span><b>Home &nbsp; Planner &nbsp; Register</b></span>
</div>
<div style="max-width:600px; margin:20px auto; padding:15px;">
<div style="background:white; border:2px solid #A8E6C5; border-radius:15px; padding:25px;">
<h2 style="color:#0B4F3A; font-weight:bold; text-align:center;">Registration Form</h2>
<form id="f">
<fieldset style="border:2px solid #A8E6C5; border-radius:12px;">
<legend style="font-weight:bold; color:#0B4F3A;">Personal Info</legend><br>
<label style="font-weight:bold; color:#0B4F3A;">Full Name:</label><br>
<input id="name" value="Luqman Arshad" style="width:100%; padding:12px; font-weight:bold; border:2px solid #A8E6C5; border-radius:12px; box-sizing:border-box;"><br>
<small id="nameErr" style="color:red; font-weight:bold;"></small><br>
<label style="font-weight:bold; color:#0B4F3A;">Email:</label><br>
<input id="email" placeholder="example@mail.com" style="width:100%; padding:12px; font-weight:bold; border:2px solid #A8E6C5; border-radius:12px; box-sizing:border-box;"><br>
<small id="emailErr" style="color:red; font-weight:bold;"></small><br>
<label style="font-weight:bold; color:#0B4F3A;">Age:</label><br>
<input id="age" type="number" style="width:100%; padding:12px; font-weight:bold; border:2px solid #A8E6C5; border-radius:12px; box-sizing:border-box;"><br>
<small id="ageErr" style="color:red; font-weight:bold;"></small><br>
<label style="font-weight:bold; color:#0B4F3A;">Roll Number:</label><br>
<input id="roll" value="262" style="width:100%; padding:12px; font-weight:bold; border:2px solid #A8E6C5; border-radius:12px; box-sizing:border-box;"><br><br>
<label style="font-weight:bold; color:#0B4F3A;">Preferred Date:</label><br>
<input id="date" type="date" style="width:100%; padding:12px; font-weight:bold; border:2px solid #A8E6C5; border-radius:12px; box-sizing:border-box;"><br>
<small id="dateErr" style="color:red; font-weight:bold;"></small><br>
</fieldset><br>
<fieldset style="border:2px solid #A8E6C5; border-radius:12px;">
<legend style="font-weight:bold; color:#0B4F3A;">Gender</legend><br>
<input type="radio" name="g" value="Girl"> <b style="color:#0B4F3A;">Girl</b>
<input type="radio" name="g" value="Boy"> <b style="color:#0B4F3A;">Boy</b><br>
<small id="genderErr" style="color:red; font-weight:bold;"></small><br>
</fieldset><br>
<label style="font-weight:bold; color:#0B4F3A;">Topic:</label><br>
<select id="topic" style="width:100%; padding:12px; font-weight:bold; border:2px solid #A8E6C5; border-radius:12px; box-sizing:border-box;">
<option value="">Select one</option>
<option>Planner</option>
<option>Booking</option>
<option>Budget</option>
</select><br>
<small id="topicErr" style="color:red; font-weight:bold;"></small><br>
<label style="font-weight:bold; color:#0B4F3A;">Select:</label><br>
<input type="checkbox" class="c" value="Urgent"> <b style="color:#0B4F3A;">Urgent</b>
<input type="checkbox" class="c" value="Normal"> <b style="color:#0B4F3A;">Normal</b>
<input type="checkbox" class="c" value="Weekend"> <b style="color:#0B4F3A;">Weekend</b><br>
<small id="chkErr" style="color:red; font-weight:bold;"></small><br>
<label style="font-weight:bold; color:#0B4F3A;">Comment:</label><br>
<textarea id="comment" maxlength="200" style="width:100%; height:80px; padding:12px; font-weight:bold; border:2px solid #A8E6C5; border-radius:12px; box-sizing:border-box;"></textarea><br>
<small id="count" style="font-weight:bold; color:#0B4F3A;">0 / 200</small><br><br>
<button type="submit" style="width:100%; padding:15px; background:#0B4F3A; color:white; font-weight:bold; border:none; border-radius:12px; font-size:16px;">SUBMIT</button><br><br>
<button type="reset" style="width:100%; padding:15px; background:#EA580C; color:white; font-weight:bold; border:none; border-radius:12px; font-size:16px;">RESET</button>
</form>
<div id="summary" style="font-weight:bold; color:#0B4F3A; margin-top:15px;"></div>
</div>
</div>
<script src="register.js"></script>
</body>
</html>
