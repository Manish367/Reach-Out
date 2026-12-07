function keep(fn) {
  const l = $("#pl") || $("#dl"),
    t = l ? l.scrollTop : 0;
  fn();
  const m = $("#pl") || $("#dl");
  if (m) m.scrollTop = t;
}
function selR(i) {
  keep(() => {
    sel = i;
    render();
  });
}
function pk(id) {
  keep(() => {
    S.pick[id] = !S.pick[id];
    render();
  });
}
function pkAll() {
  const all = Object.values(S.pick).filter(Boolean).length == P.length;
  keep(() => {
    S.pick = {};
    if (!all) P.forEach((p) => (S.pick[p.id] = true));
    render();
  });
}
function dk(id) {
  keep(() => {
    S.dpick[id] = !S.dpick[id];
    render();
  });
}
function dAll() {
  const ids = Object.keys(S.drafts),
    all = ids.every((i) => S.dpick[i]);
  keep(() => {
    S.dpick = {};
    if (!all) ids.forEach((i) => (S.dpick[i] = true));
    render();
  });
}
const dsel = () => Object.keys(S.drafts).filter((i) => S.dpick[i]);
function bulkTxt() {
  return dsel()
    .map(
      (i) =>
        `For: ${P[i].name}, ${P[i].co}\nSubject: ${S.drafts[i].subj}\n\n${S.drafts[i].body}`,
    )
    .join("\n\n----------\n\n");
}
function say(t) {
  const e = $("#cpm2");
  if (e) e.textContent = t;
}
function copySel() {
  const tx = bulkTxt(),
    ok = () => say("Copied " + dsel().length + " drafts."),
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
function markSel() {
  dsel().forEach((i) => {
    setSt(i, "contacted");
    S.log.push({ id: i, t: Date.now() });
    delete S.dpick[i];
  });
  render();
}
async function sendSel() {
  const ids = dsel();
  if (!S.prof.email) return alert("Add your own email in Profile first.");
  try {
    const r = await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: ids.map((i) => ({
          subject: S.drafts[i].subj,
          body: S.drafts[i].body,
        })),
      }),
    });
    if (r.ok) {
      markSel();
      toast("Sent " + ids.length + " test emails to your inbox");
      return;
    }
  } catch (e) {}
  copySel();
  setTimeout(
    () =>
      say(
        "Sending works only after you deploy it with the mail function. " +
          ids.length +
          " drafts copied instead.",
      ),
    400,
  );
}
function draftSel() {
  ranked()
    .filter((x) => S.pick[x.p.id])
    .forEach((x) => {
      S.drafts[x.p.id] = mkEmail(x, tone);
      S.stage[x.p.id] = S.stage[x.p.id] || "drafted";
    });
  V = "drafts";
  render();
}
function draftTop() {
  ranked()
    .slice(0, 5)
    .forEach((x) => {
      S.drafts[x.p.id] = mkEmail(x, tone);
      S.stage[x.p.id] = S.stage[x.p.id] || "drafted";
    });
  save();
  V = "drafts";
  render();
}
function vDrafts() {
  const ids = Object.keys(S.drafts);
  if (!ids.length)
    return `<div class="card"><h2 style="font-size:32px;margin:0">No drafts yet</h2><p class="mu">Open People and press Draft email.</p></div>`;
  const id = ids.includes(String(sel)) ? sel : ids[0],
    d = S.drafts[id],
    p = P[id],
    x = ranked().find((z) => z.p.id == id),
    n = ids.filter((i) => S.dpick[i]).length;
  const hl = d.body.replace(/</g, "&lt;");
  return `<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px"><button class="btn g" onclick="dAll()">${n == ids.length ? "Clear selection" : "Select all"}</button><button class="btn o" onclick="sendSel()" ${n ? "" : "disabled"}>Send selected (${n}) ✉</button><button class="btn g" onclick="copySel()" ${n ? "" : "disabled"}>Copy selected</button><button class="btn g" onclick="markSel()" ${n ? "" : "disabled"}>Mark selected as sent</button><span id="cpm2" class="mu" style="font-size:12px"></span></div><div class="grid"><div class="card" id="dl" style="padding:0;max-height:640px;overflow:auto">${ids.map((i) => `<div class="row" onclick="selR(${i})"><input type="checkbox" class="ck" ${S.dpick[i] ? "checked" : ""} onclick="event.stopPropagation();dk(${i})"><div class="av" style="background:${col(P[i].name)}">${P[i].name[0]}</div><div><b>${P[i].name}</b><div class="mu">${P[i].co} · ${SL[S.stage[i]]}</div></div></div>`).join("")}</div>
<div class="card"><div style="display:flex;gap:6px;margin-bottom:8px">${["warm", "direct", "curious"].map((t) => `<button class="btn ${d.tone == t ? "" : "g"}" onclick="retone(${id},'${t}')">${t}</button>`).join("")}</div>
<input id="sj" value="${d.subj}" oninput="S.drafts[${id}].subj=this.value;save()"><textarea id="bd" rows="14" style="margin-top8px;margin-top:8px" oninput="S.drafts[${id}].body=this.value;save()">${d.body}</textarea>
<p><b>Truth check</b> <span class="mu">every personal claim traces to a fact:</span><br>${d.used.map((u) => `<mark>${u}</mark> `).join("")}<br><span class="mu">Sent to: ${S.prof.email || "add your email in Profile"} (test send only)</span></p>
${chBlock(id)}<button class="btn o" onclick="send(${id},'copy')">Copy draft</button> <button class="btn g" onclick="send(${id},'gmail')">Open Gmail</button> <button class="btn g" onclick="send(${id},'mail')">Mail app</button> <button class="btn g" onclick="setSt(${id},'contacted');render()">I sent it ✓</button> <span id="cpm" class="mu" style="font-size:12px"></span><p class="mu" style="font-size:12px">Open Gmail and Mail app work once the app is deployed. In this preview, use Copy draft. Founders are never emailed.</p> <button class="btn g" onclick="delete S.drafts[${id}];save();render()">Delete</button></div></div>`;
}
function retone(id, t) {
  tone = t;
  S.drafts[id] = mkEmail(
    ranked().find((z) => z.p.id == id),
    t,
  );
  save();
  render();
}
function send(id, mode) {
  const d = S.drafts[id],
    to = S.prof.email;
  if (!to) return alert("Add your own email in Profile for the test send.");
  const su = encodeURIComponent("[TEST] " + d.subj),
    bd = encodeURIComponent(d.body);
  if (mode == "copy") {
    const tx = "Subject: " + d.subj + "\n\n" + d.body,
      ok = () => {
        $("#cpm").textContent = "Copied. Paste it into Gmail or any mail app.";
      },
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
    return;
  }

  if (mode == "mail") open(`mailto:${to}?subject=${su}&body=${bd}`);
  else
    open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${su}&body=${bd}`,
      "_blank",
    );
  setSt(id, "contacted");
  S.log.push({ id, t: Date.now() });
  render();
}
