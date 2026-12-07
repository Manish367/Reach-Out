function vPipe() {
  const ids = Object.keys(S.stage),
    c = (n) => ids.filter((i) => S.stage[i] == n).length;
  return `<div class="stat">${ST.map((s) => `<div class="card"><b>${c(s)}</b>${SL[s]}</div>`).join("")}<div class="card"><b>${ids.length ? Math.round((100 * (c("replied") + c("meeting"))) / ids.length) : 0}%</b>reply rate</div></div>
<div class="kan">${ST.map(
    (s, k) =>
      `<div class="kc"><b>${SL[s]}</b>${ids
        .filter((i) => S.stage[i] == s)
        .map(
          (i) =>
            `<div class="it"><b>${P[i].name}</b><div class="mu">${P[i].co}</div>${s == "meeting" ? `<div class="mu" style="font-size:12px;margin-top:6px">${meetingSummary(S.mt[i])}</div><button class="btn g" style="margin-top:6px;padding:5px 9px" onclick="go('meetings')">Plan meeting</button>` : ""}${s == "contacted" || s == "replied" ? `<div style="margin-top:6px">${S.mt[i] && S.mt[i].pending ? `<button class="btn g" style="padding:5px 9px" onclick="go('meetings')">Continue invite</button>` : `<button class="btn g" style="padding:5px 9px" onclick="planMeeting(${i})">Prepare meeting invite</button>`}</div>` : ""}<div style="margin-top:6px">${k > 0 ? `<button class="btn g" onclick="mv(${i},${k - 1})">←</button> ` : ""}${k < 3 ? `<button class="btn g" onclick="mv(${i},${k + 1})">→</button>` : ""}</div>${s == "contacted" ? `${fuBlock(i)}` : ""}</div>`,
        )
        .join("")}</div>`,
  ).join("")}</div>${anBlock()}`;
}
function mv(i, k) {
  setSt(i, ST[k]);
  save();
  render();
}
