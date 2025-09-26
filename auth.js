// Simple auth using localStorage
const AUTH_KEY = 'sat_users_v1';
const SESSION_KEY = 'sat_session_v1';

function loadUsers(){
  try{
    return JSON.parse(localStorage.getItem(AUTH_KEY) || '{}');
  }catch(e){ return {} }
}
function saveUsers(u){ localStorage.setItem(AUTH_KEY, JSON.stringify(u)); }
function setSession(username){ localStorage.setItem(SESSION_KEY, username); }
function clearSession(){ localStorage.removeItem(SESSION_KEY); }
function getSession(){ return localStorage.getItem(SESSION_KEY); }

function registerUser(username, password){
  if(!username || !password) return {ok:false, msg:'ادخل اسم مستخدم وكلمة مرور'};
  const users = loadUsers();
  if(users[username]) return {ok:false, msg:'هذا المستخدم موجود بالفعل'};
  users[username] = {password:password, created: new Date().toISOString()};
  saveUsers(users);
  setSession(username);
  return {ok:true};
}

function loginUser(username, password){
  const users = loadUsers();
  if(!users[username]) return {ok:false, msg:'المستخدم غير موجود'};
  if(users[username].password !== password) return {ok:false, msg:'كلمة المرور خطأ'};
  setSession(username);
  return {ok:true};
}

function logoutUser(){ clearSession(); location.href='index.html'; }

function requireAuth(redirect='login.html'){
  const s = getSession();
  if(!s){ location.href = redirect; return false; }
  return true;
}

function currentUser(){
  return getSession();
}