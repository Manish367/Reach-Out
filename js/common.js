const DAY = 864e5,
  fmt = (t) =>
    new Date(t).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    }),
  esc = (x) =>
    String(x)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;");
function setSt(i, st) {
  S.stage[i] = st;
  if (st == "contacted" && !S.at[i]) S.at[i] = Date.now();
}
function toast(m) {
  let t = $("#toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.style.cssText =
      "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--tx);color:var(--bg);padding:10px 16px;border-radius:99px;font:500 13px Inter,sans-serif;z-index:99";
    document.body.appendChild(t);
  }
  t.textContent = m;
  t.style.display = "block";
  clearTimeout(t.h);
  t.h = setTimeout(() => (t.style.display = "none"), 2200);
}
function copyText(tx, m) {
  const ok = () => toast(m || "Copied"),
    fb = () => {
      const t = document.createElement("textarea");
      t.value = tx;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
      ok();
    };
  try {
    navigator.clipboard.writeText(tx).then(ok, fb);
  } catch (e) {
    fb();
  }
}
function fuTxt(i, n) {
  const p = P[i],
    f = p.name.split(" ")[0];
  return n == 1
    ? `Hi ${f},\n\nJust following up on my note about ${p.co}. If now is busy, no worries. A quick reply with the best way to reach you would be great.\n\nThank you,\n${S.prof.name}`
    : `Hi ${f},\n\nLast note from me. I admire what ${p.co} is building and would still love 15 minutes whenever suits you. Happy to share a short summary of my work instead.\n\nThank you,\n${S.prof.name}`;
}
function fuBlock(i) {
  const t = S.at[i] || Date.now();
  return `<div class="mu" style="font-size:12px;margin-top:6px">Follow-up 1: ${fmt(t + 3 * DAY)} · Follow-up 2: ${fmt(t + 7 * DAY)}</div><button class="btn g" style="margin-top:6px;padding:5px 9px" data-t="${esc(fuTxt(i, 1))}" onclick="copyText(this.dataset.t,'Follow-up 1 copied')">Copy follow-up 1</button> <button class="btn g" style="margin-top:6px;padding:5px 9px" data-t="${esc(fuTxt(i, 2))}" onclick="copyText(this.dataset.t,'Follow-up 2 copied')">Copy follow-up 2</button>`;
}
function chBlock(id) {
  const p = P[id],
    u = S.prof,
    f = p.name.split(" ")[0],
    sc = u.schools[0] || "",
    sm = p.school && u.schools.includes(p.school),
    li =
      `Hi ${f}, I am ${u.name}${sc ? ` from ${sc}` : ""}. ${sm ? `Fellow ${p.school} alum here. ` : ""}I admire what you are building at ${p.co}. Would love to connect.`.slice(
        0,
        300,
      ),
    dm = `Hi ${f}, big fan of ${p.co}. I am ${u.name}${u.skills[0] ? `, I work with ${u.skills.slice(0, 2).join(" and ")}` : ""}. Could I send you a short note on how I might help?`;
  return `<div class="card" style="margin:12px 0;padding:12px"><b>Other channels</b><p class="mu" style="font-size:12px;margin:6px 0 2px">LinkedIn note (${li.length}/300)</p><div style="font-size:13px">${esc(li)}</div><button class="btn g" style="margin:6px 8px 10px 0;padding:5px 9px" data-t="${esc(li)}" onclick="copyText(this.dataset.t,'LinkedIn note copied')">Copy</button><p class="mu" style="font-size:12px;margin:0 0 2px">Short message (X or WhatsApp)</p><div style="font-size:13px">${esc(dm)}</div><button class="btn g" style="margin-top:6px;padding:5px 9px" data-t="${esc(dm)}" onclick="copyText(this.dataset.t,'Message copied')">Copy</button></div>`;
}
const mxChip = (d) => {
  const v = S.mx[d];
  return v == "ok"
    ? '<span class="chip w">MX found</span>'
    : v == "none"
      ? '<span class="chip" style="background:#e5484d22;color:#e5484d">No MX records</span>'
      : v == "err"
        ? '<span class="chip">Check needs a hosted page</span>'
        : '<span class="chip">unchecked</span>';
};
async function chkMx(d) {
  try {
    const r = await fetch("https://dns.google/resolve?name=" + d + "&type=MX"),
      j = await r.json();
    S.mx[d] = j.Answer && j.Answer.length ? "ok" : "none";
  } catch (e) {
    S.mx[d] = "err";
  }
  render();
}
function csv() {
  return (
    "name,company,stage,tone,contacted\n" +
    Object.keys(S.stage)
      .map((i) =>
        [
          P[i].name,
          P[i].co,
          SL[S.stage[i]],
          (S.drafts[i] || {}).tone || "",
          S.at[i] ? fmt(S.at[i]) : "",
        ].join(","),
      )
      .join("\n")
  );
}
function anBlock() {
  const T = ["warm", "direct", "curious"],
    ids = Object.keys(S.stage).filter((i) => S.stage[i] != "drafted");
  return `<div class="card" style="margin-top:16px"><b>Reply rate by tone</b><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:8px">${T.map(
    (t) => {
      const a = ids.filter((i) => (S.drafts[i] || {}).tone == t),
        r = a.filter((i) => ["replied", "meeting"].includes(S.stage[i])).length;
      return `<div><div class="serif" style="font-size:28px">${a.length ? Math.round((100 * r) / a.length) : 0}%</div><div class="mu" style="font-size:12px">${t}: ${r} of ${a.length}</div></div>`;
    },
  ).join(
    "",
  )}</div><button class="btn g" style="margin-top:10px" onclick="copyText(csv(),'Pipeline CSV copied')">Copy pipeline as CSV</button></div>`;
}
