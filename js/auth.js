function goLogin() {
  V = "login";
  render();
}
function vLogin() {
  return `<div class="au"><div class="card" style="width:min(400px,92vw);padding:28px"><div class="logo">reach<i>out</i></div><h2 style="font-size:34px;margin:14px 0 4px">Welcome</h2><p class="mu">Demo sign-in: nothing is stored or sent anywhere.</p><button class="btn g" style="width:100%;margin-bottom:10px" onclick="login('you@gmail.com')">Continue with Google (demo)</button><input id="le" type="email" placeholder="Email" style="margin-bottom:8px"><input id="lp" type="password" placeholder="Password" style="margin-bottom:12px"><button class="btn" style="width:100%" onclick="login()">Sign in or create account</button><p><a href="#" onclick="V='landing';render();return false" class="mu">← Back</a></p></div></div>`;
}
function login(g) {
  const e = g || $("#le").value.trim();
  if (!/\S+@\S+\.\S+/.test(e)) return alert("Enter a valid email.");
  if (!g && $("#lp").value.length < 6)
    return alert("Password needs 6 or more characters.");
  S.user = { email: e };
  V = "consent";
  render();
}
function vCons() {
  return `<div class="au"><div class="card" style="width:min(440px,92vw);padding:28px"><h2 style="font-size:32px;margin:0 0 14px">Before we start</h2><label><input type="checkbox" id="c1" style="width:auto"> I agree to the Terms and Acceptable Use Policy</label><br><br><label><input type="checkbox" id="c2" style="width:auto"> I confirm I am 18 or older</label><br><br><label><input type="checkbox" style="width:auto" checked> Optional: use my interests to find matches</label><br><br><button class="btn" style="width:100%" onclick="if(!$('#c1').checked||!$('#c2').checked)return alert('Please accept the required items.');S.ok=true;V='profile';render()">Accept and continue</button></div></div>`;
}
