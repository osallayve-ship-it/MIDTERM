
const PRICING = {
  "epic": 10,
  "legend": 15,
  "mythic": 20,
  "mythical-honor": 30,
  "mythical-glory": 40,
  "mythical-immortal": 50
};

function validateLogin(){
  const user = document.getElementById('username')?.value?.trim();
  const pass = document.getElementById('password')?.value?.trim();
  if(!user || !pass){ alert('Please fill all fields'); return false; }
  const users = JSON.parse(localStorage.getItem('ml_users')||'{}');
  if(!users[user] || users[user].password !== pass){ alert('Invalid credentials'); return false; }
  localStorage.setItem('ml_current', JSON.stringify({username:user, ign:users[user].ign}));
  window.location.href = 'index.html';
  return false;
}

function validateRegister(){
  const user = document.getElementById('reg_username')?.value?.trim();
  const ign = document.getElementById('reg_ign')?.value?.trim();
  const pass = document.getElementById('reg_password')?.value;
  const confirm = document.getElementById('reg_confirm')?.value;
  if(!user || !pass || !confirm || !ign){ alert('Please fill all fields'); return false; }
  if(pass !== confirm){ alert('Passwords do not match'); return false; }
  const users = JSON.parse(localStorage.getItem('ml_users')||'{}');
  if(users[user]){ alert('Username already exists'); return false; }
  users[user] = {password:pass, ign: ign};
  localStorage.setItem('ml_users', JSON.stringify(users));
  alert('Registered! You can now login.');
  window.location.href = 'login.html';
  return false;
}

function logout(){
  localStorage.removeItem('ml_current');
  window.location.reload();
}

function showAccountInfo(){
  const cur = JSON.parse(localStorage.getItem('ml_current')||'null');
  const accountBox = document.getElementById('account-box');
  if(cur && accountBox){
    accountBox.innerHTML = `<div class="card account-card"><img src="imagesaccount.jpg" alt="account"><div><h3>${cur.ign}</h3><p>Username: ${cur.username}</p><button onclick="logout()">Logout</button></div></div>`;
  } else if(accountBox){
    accountBox.innerHTML = `<div class="card"><h3>Guest</h3><p><a href="login.html">Login</a> or <a href="register.html">Register</a> to show your account here.</p></div>`;
  }
}

function calculateCost(){
  const tier = document.getElementById('tier').value;
  const stars = parseInt(document.getElementById('stars').value)||0;
  const perStar = PRICING[tier]||0;
  const total = perStar * stars;
  document.getElementById('total').innerText = '₱ ' + total.toString();
  return false;
}

document.addEventListener('DOMContentLoaded', ()=>{
  showAccountInfo();
});
