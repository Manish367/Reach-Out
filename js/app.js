function out() {
  S = {
    prof: null,
    drafts: {},
    stage: {},
    log: [],
    pick: {},
    dpick: {},
    at: {},
    mx: {},
    mt: {},
  };
  V = "landing";
  render();
}
function render() {
  save();
  const L = !(S.user && S.ok),
    foot = $("#app-footer");
  document.querySelector("header").style.display = L ? "none" : "flex";
  $("#m").style.cssText = L ? "max-width:none;padding:0" : "";
  if (L) {
    if (!["landing", "login", "consent"].includes(V)) V = "landing";
    if (S.user && !S.ok) V = "consent";
    $("#m").innerHTML = { landing: vLand, login: vLogin, consent: vCons }[V]();
    foot.style.display = V == "landing" ? "none" : "block";
    if (V == "landing") initLand();
    scrollTo(0, 0);
    return;
  }
  if (["landing", "login", "consent"].includes(V)) V = "profile";
  nav();
  $("#m").innerHTML = {
    profile: vProfile,
    people: vPeople,
    drafts: vDrafts,
    pipeline: vPipe,
    meetings: vMeet,
  }[V]();
  foot.style.display = "block";
}

render();
