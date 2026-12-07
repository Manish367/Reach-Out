function meetingDate(m) {
  return m && m.date !== undefined ? m.date : ((m && m.d) || "").slice(0, 10);
}
function meetingTime(m) {
  return m && m.time !== undefined ? m.time : ((m && m.d) || "").slice(11, 16);
}
function meetingSummary(m) {
  const d = meetingDate(m),
    t = meetingTime(m);
  if (!d) return "Not scheduled yet";
  const x = new Date(`${d}T${t || "12:00"}`);
  return `${x.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" })} · ${t ? x.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) : "Time not set"}`;
}
function meetingState(m) {
  if (m && m.done) return "Completed";
  const d = meetingDate(m);
  if (!d) return "Schedule needed";
  const x = new Date(`${d}T${meetingTime(m) || "23:59"}`);
  return x.getTime() < Date.now() ? "Past meeting" : "Upcoming";
}
function mtS(i, k, v) {
  const m = S.mt[i] || (S.mt[i] = {});
  m[k] = v;
  if (k == "date" || k == "time") {
    m.date = meetingDate(m);
    m.time = meetingTime(m);
    m.d = m.date ? (m.time ? `${m.date}T${m.time}` : m.date) : "";
  }
  save();
}
function clearMeetingSchedule(i) {
  mtS(i, "date", "");
  mtS(i, "time", "");
}
function toggleMeetingDone(i) {
  const m = (S.mt[i] = S.mt[i] || {});
  m.done = !m.done;
  save();
  render();
}
function copyMeeting(i) {
  const m = S.mt[i] || {},
    p = P[i],
    text = [
      `Meeting prep: ${p.name} · ${p.co}`,
      `When: ${meetingSummary(m)}`,
      `Duration: ${m.duration || 30} minutes`,
      `Location / link: ${m.place || "Not added"}`,
      `About: ${p.about}`,
      `Agenda: ${m.agenda || "Not added"}`,
      `Notes: ${m.n || "Not added"}`,
    ].join("\n\n");
  copyText(text, "Meeting prep copied");
}
function planMeeting(i) {
  S.mt[i] = S.mt[i] || {};
  S.mt[i].pending = true;
  save();
  V = "meetings";
  render();
}
function copyMeetingInvite(i) {
  const m = S.mt[i] || {},
    p = P[i],
    d = meetingDate(m),
    t = meetingTime(m);
  if (!d || !t)
    return alert("Add a date and start time before preparing the invite.");
  const date = new Date(`${d}T${t}`),
    when = `${date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} at ${date.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}`;
  const text = `Subject: Meeting with ${p.co} on ${date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}\n\nHi ${p.name.split(" ")[0]},\n\nLooking forward to speaking with you about ${p.co}.\n\nDate and time: ${when} (my local time)\nDuration: ${m.duration || 30} minutes${m.place ? `\nLocation / link: ${m.place}` : ""}${m.agenda ? `\n\nAgenda:\n${m.agenda}` : ""}\n\nThank you,\n${S.prof.name || ""}`;
  copyText(text, "Invite copied. Verify the recipient before sending.");
}
function confirmMeetingSent(i) {
  if (!confirm("Have you sent the meeting invite from your email app?")) return;
  const m = (S.mt[i] = S.mt[i] || {});
  m.pending = false;
  setSt(i, "meeting");
  save();
  render();
}
function vMeet() {
  const ids = Object.keys(S.stage).filter(
    (i) => S.stage[i] == "meeting" || (S.mt[i] || {}).pending,
  );
  if (!ids.length)
    return `<div class="card"><h1 style="font-size:38px;margin:0">Your meeting planner</h1><p class="mu">Prepare an invite from a Contacted or Replied card in Pipeline. The app copies the message for you; it does not send emails.</p><button class="btn" onclick="go('pipeline')">Open Pipeline →</button></div>`;
  const scheduled = ids.filter((i) => meetingDate(S.mt[i] || {})),
    upcoming = ids.filter(
      (i) => meetingState(S.mt[i] || {}) == "Upcoming",
    ).length,
    pending = ids.filter(
      (i) => meetingState(S.mt[i] || {}) == "Schedule needed",
    ).length,
    past = ids.filter(
      (i) => meetingState(S.mt[i] || {}) == "Past meeting",
    ).length,
    completed = ids.filter(
      (i) => meetingState(S.mt[i] || {}) == "Completed",
    ).length;
  const order = {
    Upcoming: 0,
    "Past meeting": 1,
    "Schedule needed": 2,
    Completed: 3,
  };
  return `<h1 style="font-size:44px;margin:0 0 4px">Meetings</h1><p class="mu" style="margin:0 0 16px">Plan the conversation, capture an agenda, and keep your follow-up notes together. Changes save automatically on this device.</p><div class="card" style="padding:12px 16px;margin-bottom:14px"><b>Test-only:</b> Copy the invite, verify the recipient, and send it from your email app. Then confirm below; private notes are never included in the invite.</div>
<div class="stat"><div class="card s2"><b>${upcoming}</b>upcoming</div><div class="card s3"><b>${pending}</b>need a date</div><div class="card"><b>${past}</b>past</div><div class="card"><b>${completed}</b>completed</div></div>
<div class="meet-list">${ids
    .sort((a, b) => {
      const ma = S.mt[a] || {},
        mb = S.mt[b] || {},
        ra = order[meetingState(ma)],
        rb = order[meetingState(mb)];
      return (
        ra - rb ||
        (
          (meetingDate(ma) || "9999-12-31") +
          "T" +
          meetingTime(ma)
        ).localeCompare(
          (meetingDate(mb) || "9999-12-31") + "T" + meetingTime(mb),
        )
      );
    })
    .map((i) => {
      const m = S.mt[i] || {},
        state = meetingState(m),
        invitePending = m.pending && S.stage[i] != "meeting";
      return `<article class="card meet-card">
<div class="meet-head"><div class="av" style="background:${col(P[i].name)}">${P[i].name[0]}</div><div><b>${P[i].name}</b><div class="mu">${P[i].co}</div></div><span class="chip meet-state ${state == "Upcoming" ? "w" : ""}">${invitePending ? "Invite not confirmed" : state}</span></div>
<div class="meet-summary">${meetingSummary(m)}</div>
<div class="meet-grid"><label class="meet-field">Date<input type="date" value="${esc(meetingDate(m))}" onchange="mtS(${i},'date',this.value)"></label><label class="meet-field">Start time <span class="mu">(your local time)</span><input type="time" step="900" value="${esc(meetingTime(m))}" onchange="mtS(${i},'time',this.value)"></label><label class="meet-field">Duration<select onchange="mtS(${i},'duration',this.value)">${[15, 30, 45, 60, 90].map((n) => `<option value="${n}" ${(m.duration || 30) == n ? "selected" : ""}>${n} minutes</option>`).join("")}</select></label></div>
<label class="meet-field">Meeting link or location<input type="text" value="${esc(m.place || "")}" placeholder="Add a Google Meet link, office, or phone details" oninput="mtS(${i},'place',this.value)"></label>
<div class="meet-grid two"><label class="meet-field">Agenda<textarea rows="3" placeholder="What would you like to discuss?" oninput="mtS(${i},'agenda',this.value)">${esc(m.agenda || "")}</textarea></label><label class="meet-field">Private notes<textarea rows="3" placeholder="Capture notes and next steps after the call" oninput="mtS(${i},'n',this.value)">${esc(m.n || "")}</textarea></label></div>
<div class="mu" style="font-size:12px">${esc(P[i].about)}</div><div class="meet-actions"><button class="btn g" onclick="copyMeetingInvite(${i})">Copy invite</button>${invitePending ? `<button class="btn o" onclick="confirmMeetingSent(${i})">I sent it — move to Meeting set</button>` : ""}<button class="btn g" onclick="copyMeeting(${i})">Copy prep</button>${!invitePending ? `<button class="btn ${m.done ? "g" : "o"}" onclick="toggleMeetingDone(${i})">${m.done ? "Reopen meeting" : "Mark complete"}</button>` : ""}${scheduled.length ? `<button class="btn g" onclick="clearMeetingSchedule(${i});render()">Clear date/time</button>` : ""}</div></article>`;
    })
    .join("")}</div>`;
}
