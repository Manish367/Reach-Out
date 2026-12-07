const SAMPLE = `Aarav Sharma\nB.Tech Computer Science, IIT Bombay 2026. Bengaluru.\nIntern at Swiggy, built a recommendation API in Python and SQL.\nProjects: LLM-based resume parser using PyTorch, React dashboard for payments analytics.\nInterested in fintech, AI and developer tools.\naarav@example.com`;
function vProfile() {
  const u = S.prof;
  return `<h1 style="font-size:48px;margin:0 0 4px">Tell us who <i>you</i> are.</h1><p class="mu" style="margin:0 0 20px">Upload a PDF, Word or text CV, or paste it. Everything is parsed in your browser. Nothing is uploaded.</p>
<div class="grid"><div class="card"><textarea id="cv" rows="12" placeholder="Paste CV text here">${u ? u.raw || "" : ""}</textarea><div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><label class="up" for="fl">⬆ Upload PDF, Word or .txt</label><input type="file" id="fl" accept=".pdf,.docx,.txt,.md"><span id="fs" class="mu" style="align-self:center;font-size:12px"></span><button class="btn g" onclick="$('#cv').value=SAMPLE">Use sample CV</button><button class="btn o" onclick="parse()">Extract facts →</button></div></div>
<div class="card">${
    u
      ? `<b>Extracted facts</b> <span class="mu">(only these are used in emails)</span><p><b>Name</b><input id="nm" value="${u.name}" onchange="S.prof.name=this.value;save()"></p><p><b>Your email (for test sends)</b><input id="em" value="${u.email}" onchange="S.prof.email=this.value;save()"></p>
<p><b>Education</b><input value="${(u.edu || "").replace(/"/g, "&quot;")}" placeholder="College or university" onchange="S.prof.edu=this.value;S.prof.schools=schoolsOf(this.value.trim())"></p>${blk("s", "Skills", "Type a skill, e.g. docker", `${u.skills.length} · min 15, max 50`)}${blk("i", "Interests", "Type an interest, e.g. fintech", `${u.ints.length} · pick at least 4`)}${blk("c", "Experience", "Add a company or role", "extracted from your CV")}<button class="btn" onclick="go('people')">Find my people →</button>`
      : `<p class="mu">Facts will appear here: education, companies, skills and interests, each editable.</p>`
  }</div></div>`;
}
function parse() {
  const t = $("#cv").value;
  if (t.length < 20) return alert("Add some CV text first.");
  S.prof = { ...extract(t), raw: t };
  if (!S.prof.email) S.prof.email = S.user.email;
  S.drafts = {};
  save();
  render();
}
document.addEventListener("change", async (e) => {
  if (e.target.id != "fl") return;
  const f = e.target.files[0];
  if (!f) return;
  const n = f.name.toLowerCase(),
    st = $("#fs");
  st.textContent = "Reading " + f.name + "…";
  try {
    let t = "";
    if (n.endsWith(".pdf")) {
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      const d = await pdfjsLib.getDocument({
        data: await f.arrayBuffer(),
      }).promise;
      for (let i = 1; i <= d.numPages; i++) {
        const c = await (await d.getPage(i)).getTextContent();
        t +=
          c.items.map((x) => x.str + (x.hasEOL ? "\n" : " ")).join("") + "\n";
      }
    } else if (n.endsWith(".docx")) {
      t = (
        await mammoth.extractRawText({
          arrayBuffer: await f.arrayBuffer(),
        })
      ).value;
    } else t = await f.text();
    $("#cv").value = t;
    st.textContent = f.name + " loaded. Now press Extract facts.";
  } catch (err) {
    st.textContent = "Could not read that file. Paste the text instead.";
  }
});
function vPeople() {
  const R = ranked(),
    x = R[sel] || R[0],
    p = x.p,
    n = Object.values(S.pick || {}).filter(Boolean).length;
  return `<div class="stat"><div class="card s1"><b>${P.length}</b>seed founders ranked</div><div class="card s2"><b>${R.filter((z) => z.s >= 50).length}</b>strong matches</div><div class="card s3"><b>${Object.keys(S.drafts).length}</b>drafts</div><div style="flex:2;display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap"><button class="btn g" onclick="pkAll()">${n == P.length ? "Clear selection" : "Select all"}</button><button class="btn g" onclick="draftSel()" ${n ? "" : "disabled"}>Draft selected (${n})</button><button class="btn o" onclick="draftTop()">Draft top 5 ✦</button></div></div>
<div class="grid"><div class="card" id="pl" style="padding:0;max-height:640px;overflow:auto">${R.map(
    (z, i) =>
      `<div class="row" style="${i == sel ? "background:color-mix(in srgb,var(--ac) 8%,transparent)" : ""}" onclick="selR(${i})"><input type="checkbox" class="ck" ${S.pick[z.p.id] ? "checked" : ""} onclick="event.stopPropagation();pk(${z.p.id})"><div class="av" style="background:${col(z.p.name)}">${z.p.name[0]}</div><div><b>${z.p.name}</b><div class="mu">${z.p.role}, ${z.p.co}</div>${S.stage[z.p.id] == "meeting" ? `<div class="mu" style="font-size:11px">Meeting · ${meetingSummary(S.mt[z.p.id])}</div>` : ""}<div>${z.r
        .slice(0, 2)
        .map((t) => `<span class="chip w">${t}</span>`)
        .join("")}</div></div><div class="sc">${z.s}</div></div>`,
  ).join("")}</div>
<div class="card"><h2 style="font-size:34px;margin:0">${p.name}</h2><div class="mu">${p.role} · ${p.co} · ${p.city}</div>${S.stage[p.id] == "meeting" ? `<div class="meet-summary">${meetingSummary(S.mt[p.id])} <button class="btn g" style="float:right;padding:5px 9px" onclick="go('meetings')">Edit meeting</button></div>` : ""}<p>${p.about}</p><p class="mu" style="font-size:13px"><b>Why this startup:</b> ${p.why}</p><p style="font-size:12px" class="mu"><a href="${p.src}" target="_blank" rel="noopener" style="color:var(--ac2)">Source</a> · ${TIER[p.tier]}</p>
<b>Why they match you</b><div class="bar"><b style="width:${x.s}%"></b></div>${x.r.map((t) => `<div>✓ ${t}</div>`).join("") || '<div class="mu">Weak overlap. Add more interests to your profile.</div>'}
<p><b>Background</b><br>${p.school ? `<span class="chip">${p.school}</span>` : ""}<span class="chip">Founded ${p.co} in ${p.yr}</span><span class="chip">${p.sec}</span></p>
<p><b>Email check</b> ${p.dom ? `${mxChip(p.dom)} <button class="btn g" style="padding:4px 9px" onclick="chkMx('${p.dom}')">Check domain MX</button>` : '<span class="chip">Domain not confirmed</span>'}<br>${guesses(
    p,
  )
    .map(
      (g) =>
        `<code>${g}</code> <span class="mu">${/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(g) ? "syntax ok" : "bad syntax"}</span>`,
    )
    .join(
      "<br>",
    )}</p><div class="mu" style="font-size:12px;margin-bottom:10px">Pattern guesses, not verified. A browser can check the domain only. Checking that a mailbox exists needs an SMTP check on a server.</div>
<div class="card" style="margin:12px 0;padding:12px"><b>Research brief</b><ul style="margin:6px 0 0 16px;padding:0"><li>${p.co} started in ${p.yr}. Ask what changed since the first year.</li><li>${p.about}</li>${x.r.map((t) => `<li>Common ground: ${t}</li>`).join("")}<li>A good question: what does your team most need from someone early in their career?</li></ul></div><button class="btn" onclick="mk(${p.id})">Draft email →</button></div></div>`;
}
function mk(id) {
  const x = ranked().find((z) => z.p.id == id);
  S.drafts[id] = mkEmail(x, tone);
  S.stage[id] = S.stage[id] || "drafted";
  save();
  V = "drafts";
  sel = id;
  render();
}
