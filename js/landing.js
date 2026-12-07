const CO = [
  "Razorpay",
  "Zerodha",
  "CRED",
  "Meesho",
  "Groww",
  "Zepto",
  "Sarvam AI",
  "Krutrim",
  "Hasura",
  "Juspay",
  "Postman",
  "Chargebee",
];
const FAQ = [
  [
    "What does Reachout do?",
    "It reads your background, ranks Indian startup founders by what you share with them, and drafts a short email for each. You review and send.",
  ],
  [
    "Will founders know I used a tool?",
    "Every sentence in a draft traces to a real fact from your CV or their profile, and you edit it, so it reads like you.",
  ],
  [
    "Will it send without my review?",
    "Never. In this build it only sends a test email to yourself.",
  ],
  [
    "Where do founder emails come from?",
    "This demo shows unverified pattern guesses. A production version would verify them with MX and SMTP checks before you send.",
  ],
  [
    "What happens after I reach out?",
    "Each person gets a card in your pipeline: contacted, replied, meeting set, with a follow-up reminder.",
  ],
];
const STP = [
  [
    "Tell us who you are",
    "Upload a PDF, Word or text CV. Facts are read in your browser and every one is editable.",
  ],
  [
    "Meet your people",
    "Every founder scored by shared school, sector, skills and city, with the reason shown.",
  ],
  [
    "Send something true",
    "Pick a tone. Each claim is tied to a fact, then test-send it to yourself.",
  ],
  [
    "Watch it land",
    "Cards move from drafted to contacted, replied and meeting set.",
  ],
];
const SC = [
  () =>
    `<div class="card" style="padding:14px"><div style="display:grid;grid-template-columns:1.1fr 1fr;gap:14px"><div><b>Your CV</b><div class="mu" style="font-size:12px;margin-top:8px;line-height:1.8"><div class="ty" style="border:0;animation-duration:1.4s">Aarav Sharma, B.Tech, IIT Bombay</div><div class="ty" style="border:0;animation-delay:1.4s;animation-duration:1.4s">Intern at Swiggy, Python and SQL</div><div class="ty" style="border:0;animation-delay:2.8s;animation-duration:1.4s">LLM parser with PyTorch, fintech</div></div></div><div><b>Extracted facts</b><div class="mu" style="font-size:11px;margin-top:8px">Schools</div><span class="chip pp" style="animation-delay:1.2s">IIT Bombay</span><div class="mu" style="font-size:11px">Skills</div>${["python", "sql", "pytorch"].map((x, i) => `<span class="chip pp" style="animation-delay:${2.2 + i * 0.3}s">${x}</span>`).join("")}<div class="mu" style="font-size:11px">Interests</div><span class="chip pp" style="animation-delay:3.6s">fintech</span><span class="chip pp" style="animation-delay:3.9s">AI</span></div></div></div>`,
  () =>
    `<div class="card" style="padding:12px">${[
      ["Lalit Keshre", "Groww", "Both studied at IIT Bombay", 92],
      ["Bhavish Aggarwal", "Krutrim", "Same school · AI interest", 84],
      ["Harshil Mathur", "Razorpay", "fintech · python fits", 70],
      ["Kunal Shah", "CRED", "fintech", 55],
    ]
      .map(
        (x, i) =>
          `<div class="pp" style="animation-delay:${i * 0.3}s;padding:8px 4px;border-bottom:1px solid #e6e3db"><div style="display:flex;justify-content:space-between"><span><b>${x[0]}</b> <span class="mu">${x[1]}</span></span><b class="serif" style="font-size:20px">${x[3]}</b></div><span class="chip w">${x[2]}</span><div class="bar"><b class="gw" style="--w:${x[3]}%;animation-delay:${i * 0.3 + 0.4}s"></b></div></div>`,
      )
      .join("")}</div>`,
  () =>
    `<div class="card" style="padding:16px;line-height:1.8;font-size:13px"><div class="pp mu">Subject: IIT Bombay student keen on Groww</div><div class="pp" style="animation-delay:.5s;margin-top:6px">Hi Lalit, I noticed we both went to <mark>IIT Bombay</mark>, and I work with <mark>python</mark> and <mark>sql</mark>, close to what Groww builds.</div><div class="pp" style="animation-delay:1.3s;margin-top:6px"><span class="chip w">✓ Truth check: 3 of 3 claims sourced</span></div><div class="pp" style="animation-delay:2s;margin-top:8px"><span class="btn o" style="display:inline-block">Test send to myself ✉</span></div></div>`,
  () =>
    `<div class="card" style="padding:14px"><div class="mn mn4">${["Drafted", "Contacted", "Replied", "Meeting set"].map((x, i) => `<div><b>${x}</b>${i == 0 ? '<div class="mv mv4">Lalit K.</div>' : ""}</div>`).join("")}</div><div class="mu pp" style="margin-top:10px;font-size:12px;animation-delay:3s">Follow-up reminder set for 5 days after sending</div></div>`,
];
const FL = [
  [
    "Upload CV",
    "PDF, Word or text, parsed in your browser",
    "Aarav_CV.pdf → 412 words read",
  ],
  [
    "Extract facts",
    "Schools, skills, interests and companies, all editable",
    "8 facts: IIT Bombay, python, sql, pytorch, fintech, AI, Swiggy, Bengaluru",
  ],
  [
    "Rank founders",
    "Every founder scored by what you share",
    "Lalit Keshre 92 · Bhavish Aggarwal 84 · Harshil Mathur 70",
  ],
  [
    "Draft email",
    "Warm, direct or curious tone",
    "Subject: IIT Bombay student keen on Groww",
  ],
  [
    "Truth check",
    "Every claim is tied to a source fact",
    "3 of 3 claims sourced · 0 invented",
  ],
  [
    "Test send",
    "Goes to your own inbox only",
    "Delivered to you as [TEST]. Founders are never emailed.",
  ],
  [
    "Track",
    "Pipeline with follow-up reminders",
    "Drafted → Contacted → Replied → Meeting set",
  ],
];
let fi = 0,
  fl;
function setFlow(i) {
  fi = i;
  document.querySelectorAll(".nd").forEach((e, k) => {
    e.classList.toggle("on", k == i);
    e.classList.toggle("dn", k < i);
  });
  const b = $("#fb");
  if (b) b.style.width = (100 * i) / 7 + "%";
  const p = $("#fp");
  if (p)
    p.innerHTML = `<div class="mu">Sample run · step ${i + 1} of ${FL.length}</div><h2 style="font-size:40px;margin:4px 0">${FL[i][0]}</h2><p class="mu" style="margin:0 0 14px">${FL[i][1]}</p><div class="card pp" style="font-family:ui-monospace,Menlo,monospace;font-size:13px;background:var(--bg)">${FL[i][2]}</div>`;
}
function flT() {
  clearInterval(fl);
  fl = setInterval(() => {
    if (!$("#fp")) return clearInterval(fl);
    setFlow((fi + 1) % FL.length);
  }, 2800);
}
let stp = 0,
  tm;
function setStep(i) {
  stp = i;
  document
    .querySelectorAll(".sl")
    .forEach((e, k) => e.classList.toggle("on", k == i));
  const s = $("#scn");
  if (s) s.innerHTML = SC[i]();
}
function vLand() {
  const sc = [92, 88, 81, 74, 70, 66];
  return `<section class="hero"><div class="cl"></div><div class="lt"><div class="logo">reach<i>out</i></div><button class="btn g" onclick="goLogin()">Sign in</button></div><div><h1>Cold outreach for<br>India’s <i>startups</i>.</h1><p>Reachout finds founders relevant to you and drafts personal emails from what you have in common.</p><button class="btn o big" onclick="goLogin()">Try it out →</button></div></section>
<section class="sec"><div class="pv"><div class="card">${P.slice(0, 6)
    .map(
      (p, i) =>
        `<div class="mr" style="animation-delay:${i * 0.6}s"><div class="av" style="background:${col(p.name)}">${p.name[0]}</div><div><b>${p.name}</b> <span class="mu">${p.role}, ${p.co}</span></div><div class="sc">${sc[i]}</div></div>`,
    )
    .join("")}</div></div></section>
<div class="mq"><div class="mt">${[...CO, ...CO].map((c) => `<span>${c}</span>`).join("")}</div></div>
<section class="sec"><div class="stp"><div>${STP.map((s, i) => `<div class="sl" onclick="setStep(${i});initTm()"><div class="mu">${i + 1}</div><h2>${s[0]}</h2><p>${s[1]}</p></div>`).join("")}</div><div class="scn" id="scn"></div></div></section>
<section class="fw"><div style="text-align:center"><h1 style="font-size:clamp(36px,5vw,60px);margin:0">The whole process, in one loop</h1><p class="mu">A sample run from CV to tracked reply. Click any stage.</p></div><div class="fn"><div class="fb" id="fb"></div>${FL.map((x, i) => `<div class="nd" onclick="setFlow(${i});flT()"><i>${i + 1}</i><span>${x[0]}</span></div>`).join("")}</div><div class="card" id="fp" style="min-height:210px"></div></section>
<section class="gs"><canvas id="gl" width="560" height="560"></canvas><div><h2>Founders across India’s startup map, ranked against you</h2><div class="num">${P.length}</div><p style="opacity:.75">founders seeded in this demo. The production plan scales to thousands.</p></div></section>
<section class="sec" style="display:grid;grid-template-columns:1fr 2fr;gap:30px"><h1 style="font-size:64px;margin:0">Questions</h1><div>${FAQ.map((f) => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")}</div></section>
<section class="fin"><h2>Upload your resume and see your map.</h2><button class="btn o big" onclick="goLogin()">Get started →</button><footer><span class="logo" style="color:#fff">reach<i>out</i></span><span>Test-send only. Nothing is emailed to founders.</span><span>Created by <b>MONISH KUMAR DAS</b></span></footer></section>`;
}
function initTm() {
  clearInterval(tm);
  tm = setInterval(() => {
    if (!$("#scn")) return clearInterval(tm);
    setStep((stp + 1) % 4);
  }, 5000);
}
function initLand() {
  setStep(0);
  initTm();
  setFlow(0);
  flT();
  globe();
}

function globe() {
  const cv = $("#gl");
  if (!cv) return;
  const c = cv.getContext("2d"),
    M = 280,
    R = 262,
    s = 13,
    r = Math.PI / 180,
    X = (lo) => M + (lo - 82.5) * s * 0.96,
    Y = (la) => M - (la - 22) * s;
  const O = [
    [74.5, 37],
    [77.8, 35.5],
    [79, 34.3],
    [78.7, 32.6],
    [79.9, 31],
    [81, 30.2],
    [80.1, 28.8],
    [81.9, 27.9],
    [84.2, 27.4],
    [86, 26.6],
    [88.1, 26.5],
    [88.9, 27.3],
    [89.8, 26.8],
    [92, 26.9],
    [94.5, 27.5],
    [96, 28.3],
    [97.3, 28],
    [96, 27],
    [95.2, 26],
    [94.6, 24.7],
    [93.5, 23],
    [93.1, 22],
    [92.3, 23.3],
    [91.6, 24.1],
    [92.2, 24.9],
    [91, 25.2],
    [89.8, 25.3],
    [89, 26.2],
    [88.4, 26.3],
    [88.1, 25.3],
    [88.7, 24.2],
    [88.9, 23],
    [89, 22],
    [88, 21.6],
    [87, 21.3],
    [86.6, 20.1],
    [85, 19.3],
    [84, 18.2],
    [82.3, 16.6],
    [81, 15.8],
    [80.2, 15],
    [80.3, 13.3],
    [79.9, 11.8],
    [79.3, 10.3],
    [78.2, 8.9],
    [77.5, 8.1],
    [76.5, 8.9],
    [75.8, 11.2],
    [74.8, 13],
    [74, 15.4],
    [73.3, 17.2],
    [72.8, 19.1],
    [72.9, 21],
    [72, 21.3],
    [70.6, 20.8],
    [69, 22.3],
    [68.3, 23.7],
    [69.5, 24.3],
    [71, 24.4],
    [70.6, 25.7],
    [70, 26.9],
    [71, 27.8],
    [72.8, 29],
    [74.6, 31.5],
    [74.9, 32.7],
    [73.8, 34.2],
    [73.9, 36],
  ].map((p) => [X(p[0]), Y(p[1])]);
  const ST = [
    ["Jammu & Kashmir", 34.1, 74.8, 1, 0],
    ["Himachal", 31.1, 77.2, 1, -4],
    ["Punjab", 30.7, 76.8, -1, 4],
    ["Uttarakhand", 30.3, 78, 1, 6],
    ["Haryana", 29, 76.1, -1, 0],
    ["Delhi", 28.6, 77.2, 1, 7],
    ["Rajasthan", 26.9, 75.8, -1, 0],
    ["Uttar Pradesh", 26.8, 80.9, 0, -2],
    ["Bihar", 25.6, 85.1, 0, -2],
    ["Sikkim", 27.3, 88.6, 0, -2],
    ["Assam", 26.1, 91.7, 0, -2],
    ["Arunachal", 27.1, 93.6, 1, -4],
    ["Nagaland", 25.7, 94.1, 1, 0],
    ["Manipur", 24.8, 93.9, 1, 4],
    ["Mizoram", 23.7, 92.7, 1, 7],
    ["Tripura", 23.8, 91.3, -1, 9],
    ["Meghalaya", 25.6, 91.9, -1, 3],
    ["West Bengal", 22.6, 88.4, 1, 4],
    ["Jharkhand", 23.4, 85.3, 1, 0],
    ["Odisha", 20.3, 85.8, 1, 0],
    ["Chhattisgarh", 21.25, 81.6, 0, -2],
    ["Madhya Pradesh", 23.3, 77.4, 0, -2],
    ["Gujarat", 23.2, 72.6, -1, 0],
    ["Maharashtra", 19.1, 72.9, -1, 0],
    ["Telangana", 17.4, 78.5, 0, -2],
    ["Andhra Pradesh", 16.5, 80.6, 1, 3],
    ["Goa", 15.5, 73.8, -1, 0],
    ["Karnataka", 13, 77.6, -1, 0],
    ["Tamil Nadu", 13.1, 80.3, 1, 0],
    ["Kerala", 8.5, 76.9, -1, 0],
  ];
  const PT = {};
  ST.forEach((a) => (PT[a[0]] = [X(a[2]), Y(a[1])]));
  const RT = [
    ["Delhi", "Maharashtra"],
    ["Maharashtra", "Karnataka"],
    ["Karnataka", "Tamil Nadu"],
    ["Tamil Nadu", "Kerala"],
    ["Delhi", "West Bengal"],
    ["West Bengal", "Tripura"],
    ["Telangana", "Odisha"],
    ["Gujarat", "Rajasthan"],
    ["Delhi", "Jammu & Kashmir"],
    ["Uttar Pradesh", "Bihar"],
    ["Madhya Pradesh", "Telangana"],
    ["Assam", "Tripura"],
    ["Karnataka", "Telangana"],
    ["Gujarat", "Maharashtra"],
    ["Delhi", "Punjab"],
    ["Andhra Pradesh", "Tamil Nadu"],
    ["Delhi", "Karnataka"],
  ];
  const ins = (x, y) => {
      let k = 0;
      for (let i = 0, j = O.length - 1; i < O.length; j = i++) {
        const a = O[i],
          b = O[j];
        if (
          a[1] > y != b[1] > y &&
          x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]
        )
          k = !k;
      }
      return k;
    },
    D = [];
  for (let x = M - 215; x < M + 215; x += 8)
    for (let y = M - 215; y < M + 215; y += 8) if (ins(x, y)) D.push([x, y]);
  (function f(ts) {
    if (!document.body.contains(cv)) return;
    const sw = Math.sin(ts / 3500) * 6,
      ph = ts / 6000;
    c.clearRect(0, 0, 560, 560);
    const g = c.createRadialGradient(M - 80, M - 100, 40, M, M, R);
    g.addColorStop(0, "#26397f");
    g.addColorStop(1, "#0d1638");
    c.fillStyle = g;
    c.beginPath();
    c.arc(M, M, R, 0, 7);
    c.fill();
    c.save();
    c.beginPath();
    c.arc(M, M, R, 0, 7);
    c.clip();
    c.strokeStyle = "#ffffff16";
    c.lineWidth = 1;
    for (let k = 0; k < 6; k++) {
      c.beginPath();
      c.ellipse(
        M,
        M,
        Math.abs(R * Math.cos(ph + (k * Math.PI) / 6)),
        R,
        0,
        0,
        7,
      );
      c.stroke();
    }
    for (let la = -60; la <= 60; la += 30) {
      c.beginPath();
      c.ellipse(
        M,
        M - R * Math.sin(la * r),
        R * Math.cos(la * r),
        R * Math.cos(la * r) * 0.12,
        0,
        0,
        7,
      );
      c.stroke();
    }
    c.restore();
    c.save();
    c.translate(sw, 0);
    c.beginPath();
    O.forEach((p, i) => c[i ? "lineTo" : "moveTo"](p[0], p[1]));
    c.closePath();
    c.fillStyle = "#7d96ff22";
    c.fill();
    c.shadowColor = "#7d96ff";
    c.shadowBlur = 14;
    c.strokeStyle = "#9bb0ff";
    c.lineWidth = 1.6;
    c.stroke();
    c.shadowBlur = 0;
    c.fillStyle = "#9bb0ff";
    D.forEach((d, i) => {
      c.globalAlpha = 0.3 + 0.3 * Math.sin(ts / 700 + i);
      c.fillRect(d[0], d[1], 2, 2);
    });
    c.globalAlpha = 1;
    RT.forEach((e, i) => {
      const a = PT[e[0]],
        b = PT[e[1]],
        cx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.22,
        cy = (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.22,
        q = (t, k) =>
          (1 - t) * (1 - t) * a[k] +
          2 * (1 - t) * t * (k ? cy : cx) +
          t * t * b[k],
        h = (ts / 3200 + i * 0.11) % 1;
      c.lineWidth = 1;
      c.strokeStyle = "#ff7a4533";
      c.beginPath();
      for (let t = 0; t <= 1.01; t += 0.05)
        c[t ? "lineTo" : "moveTo"](q(t, 0), q(t, 1));
      c.stroke();
      c.lineWidth = 2;
      c.strokeStyle = "#ff9a63";
      c.beginPath();
      let f0 = 1;
      for (let t = Math.max(0, h - 0.35); t <= h; t += 0.03) {
        c[f0 ? "moveTo" : "lineTo"](q(t, 0), q(t, 1));
        f0 = 0;
      }
      c.stroke();
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(q(h, 0), q(h, 1), 2.6, 0, 7);
      c.fill();
    });
    c.font = "9.5px Inter,sans-serif";
    c.textBaseline = "middle";
    ST.forEach((a) => {
      const p = PT[a[0]];
      c.fillStyle = "#ff7a45";
      c.beginPath();
      c.arc(p[0], p[1], 3, 0, 7);
      c.fill();
      c.fillStyle = "#fff";
      c.textAlign = a[3] > 0 ? "left" : a[3] < 0 ? "right" : "center";
      c.fillText(a[0], p[0] + a[3] * 6, p[1] + a[4] + (a[3] ? 0 : -8));
    });
    c.restore();
    requestAnimationFrame(f);
  })(0);
}
