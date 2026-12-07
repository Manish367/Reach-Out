let S = { prof: null, drafts: {}, stage: {}, log: [] },
  V = "landing",
  sel = 0,
  tone = "warm";
const save = () => {
  try {
    localStorage.setItem("ro2", JSON.stringify({ S, V, sel, tone }));
  } catch (e) {}
};
try {
  const o = JSON.parse(localStorage.getItem("ro2") || "null");
  if (o && o.S) {
    S = o.S;
    V = o.V || "landing";
    sel = o.sel || 0;
    tone = o.tone || "warm";
  }
} catch (e) {}
S.pick = S.pick || {};
S.dpick = S.dpick || {};
S.at = S.at || {};
S.mx = S.mx || {};
S.mt = S.mt || {};
const $ = (s) => document.querySelector(s),
  col = (n) =>
    `hsl(${([...n].reduce((a, c) => a + c.charCodeAt(0), 0) * 7) % 360} 55% 45%)`;
function tg() {
  const r = document.documentElement;
  r.dataset.theme =
    (r.dataset.theme ||
      (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light")) ==
    "dark"
      ? "light"
      : "dark";
}
const schoolsOf = (e) => [
  ...(e ? [e] : []),
  ...SCH.filter((s) => new RegExp("\\b" + s + "\\b", "i").test(e || "")),
];
function extract(t) {
  const L = t
      .split("\n")
      .map((x) => x.trim())
      .filter(Boolean),
    H =
      /^(professional summary|summary|education|professional experience|work experience|experience|internships?|projects|technical skills|skills|certifications|achievements)\b/i,
    M = "(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?\\s*",
    DR = new RegExp(
      "^(.+?)\\s+(?:" +
        M +
        ")?(?:19|20)\\d\\d\\s*[–—-]\\s*(?:" +
        M +
        ")?(?:(?:19|20)\\d\\d|present)",
      "i",
    );
  let sec = "",
    edu = "",
    cos = [],
    sk = [];
  L.forEach((l) => {
    if (l.length < 30 && H.test(l)) {
      sec = l.toLowerCase();
      return;
    }
    if (
      sec.startsWith("education") &&
      !edu &&
      /\b(colleges?|universit(y|ies)|institute|school|academy|iit|nit|iiit)\b/i.test(
        l,
      )
    )
      edu = l
        .replace(/\s*(cgpa|gpa).*$/i, "")
        .replace(/\([^)]*\)/g, "")
        .trim();
    if (/experience|internship/.test(sec) && !/^[•\-]/.test(l)) {
      const m = l.match(DR);
      if (m) {
        const n = m[1].replace(/\s+W$/, "").trim();
        if (n.length < 50 && !cos.includes(n)) cos.push(n);
      }
    }
    if (/skills/.test(sec)) {
      const i = l.indexOf(":");
      (i > 0 ? l.slice(i + 1) : l)
        .replace(/^[•\-]\s*/, "")
        .replace(/\([^)]*\)/g, "")
        .split(/[,;]/)
        .forEach((x) => {
          x = x.trim().toLowerCase();
          if (x && x.length < 28 && !sk.includes(x)) sk.push(x);
        });
    }
  });
  const low = t.toLowerCase(),
    cnt = (r) => (t.match(r) || []).length,
    ints = [];
  [
    ["ai", /\b(ai|llm|gpt|openai|machine learning|nlp)\b/gi, 2],
    ["fintech", /fintech|payments?|banking|trading|invest/gi, 2],
    ["commerce", /e-?commerce|marketplace|retail|logistics/gi, 2],
    ["devtools", /developer tools|devtools|open.?source|\bsdk\b/gi, 1],
    ["saas", /saas|salesforce|\bcrm\b/gi, 2],
  ].forEach((a) => {
    if (cnt(a[1]) >= a[2]) ints.push(a[0]);
  });
  if (!sk.length)
    sk = Object.keys(SK).filter((k) => new RegExp("\\b" + k + "\\b").test(low));
  const sc = edu
      ? schoolsOf(edu)
      : SCH.filter((s) => new RegExp("\\b" + s + "\\b", "i").test(t)),
    city =
      [
        "Bengaluru",
        "Bangalore",
        "Mumbai",
        "Delhi",
        "Chennai",
        "Hyderabad",
        "Pune",
      ].find((c) => low.includes(c.toLowerCase())) || "";
  return {
    name: (L[0] || "").slice(0, 40),
    edu: edu || sc[0] || "",
    schools: sc,
    skills: sk.slice(0, 50),
    cos: cos.slice(0, 5),
    ints,
    city: city === "Bangalore" ? "Bengaluru" : city,
    email: (t.match(/[\w.+-]+@[\w-]+\.[\w.]+/) || [""])[0],
  };
}
Object.assign(SK, {
  node: "backend",
  "node.js": "backend",
  express: "backend",
  "express.js": "backend",
  mongodb: "backend",
  mysql: "backend",
  flask: "backend",
  fastapi: "backend",
  java: "backend",
  "rest api": "api",
  salesforce: "saas",
  apex: "saas",
  soql: "saas",
  "lightning web components": "saas",
  "crm customization": "saas",
  "react.js": "react",
  "openai api": "ai",
});
const SECT = ["fintech", "ai", "commerce", "devtools", "saas"];
function tgI(k) {
  const a = S.prof.ints,
    i = a.indexOf(k);
  i < 0 ? a.push(k) : a.splice(i, 1);
  render();
}
function score(p) {
  const u = S.prof,
    b = [],
    r = [];
  let s = 0;
  const sm = u.schools.find((x) => x == p.school);
  if (sm) {
    s += 40;
    r.push(`Both studied at ${sm}`);
  } else if (
    p.school &&
    u.schools.some(
      (x) => x.split(" ")[0] == p.school.split(" ")[0] && x.startsWith("IIT"),
    )
  ) {
    s += 15;
    r.push(`Both from the IIT network`);
  }
  if (u.ints.some((i) => (IM[i] || i) == (IM[p.sec] || p.sec))) {
    s += 25;
    r.push(`You are interested in ${p.sec}`);
  }
  const ov = [
    ...new Set(u.skills.map((k) => SK[k]).filter((k) => p.tags.includes(k))),
  ];
  if (ov.length) {
    s += Math.min(25, ov.length * 10);
    r.push(`Your ${ov.join(", ")} skills fit their work`);
  }
  if (u.city && u.city == p.city) {
    s += 10;
    r.push(`Both based in ${p.city}`);
  }
  if (p.yr >= 2020) {
    s += 5;
    r.push("Early-stage, so founders read their own inbox");
  }
  return { s: Math.min(100, s + 10), r, ov, sm };
}
const ranked = () =>
  P.map((p) => ({ p, ...score(p) })).sort((a, b) => b.s - a.s);
function mkEmail(x, tn) {
  const u = S.prof,
    p = x.p,
    f = u.name.split(" ")[0] || "there",
    used = [];
  const T = {
    warm: ["Hi", "I hope you are having a good week."],
    direct: ["Hi", ""],
    curious: ["Hello", ""],
  }[tn];
  let o = [`${T[0]} ${p.name.split(" ")[0]},`];
  if (T[1]) o.push(T[1]);
  let h = `I am ${u.name || "a student"}${u.schools[0] ? `, from ${u.schools[0]}` : ""}.`;
  o.push(h);
  if (x.sm) {
    o.push(
      `I noticed we both went to ${x.sm}, and I have been following what you are building at ${p.co}.`,
    );
    used.push(x.sm);
  } else {
    o.push(`I have been following ${p.co}. ${p.about}`);
    used.push(p.co);
  }
  if (x.ov.length) {
    o.push(
      `I work with ${u.skills
        .filter((k) => x.ov.includes(SK[k]))
        .slice(0, 3)
        .join(", ")}, which looks close to what your team does.`,
    );
    used.push(...x.ov);
  } else if (u.ints[0]) {
    o.push(
      `I am especially interested in ${u.ints[0] == "ai" ? "AI" : u.ints[0]}.`,
    );
    used.push(u.ints[0]);
  }
  o.push(
    tn == "curious"
      ? `What is one problem on your team that a motivated intern could help with?`
      : `Could I send a short note on how I might help, or do 15 minutes this week?`,
  );
  o.push(`Thank you,\n${u.name}`);
  const subj = x.sm
    ? `${x.sm} student keen on ${p.co}`
    : `Interested in building at ${p.co}`;
  return { subj, body: o.join("\n\n"), used, tone: tn };
}
function guesses(p) {
  if (!p.dom) return [];
  const [f, ...l] = p.name.toLowerCase().split(" "),
    ln = l.join("");
  return [`${f}@${p.dom}`, `${f}.${ln}@${p.dom}`, `${f[0]}${ln}@${p.dom}`];
}
function nav() {
  $("#nav").innerHTML = [
    ["profile", "Profile"],
    ["people", "People"],
    ["drafts", "Drafts"],
    ["pipeline", "Pipeline"],
    ["meetings", "Meetings"],
  ]
    .map(
      ([k, n]) =>
        `<button class="${V == k ? "on" : ""}" onclick="go('${k}')">${n}${k == "drafts" ? ` (${Object.keys(S.drafts).length})` : ""}</button>`,
    )
    .join("");
}
const SKU =
  "python,java,javascript,typescript,c,c++,c#,go,rust,kotlin,swift,php,ruby,sql,mysql,postgresql,mongodb,redis,firebase,html,css,react,react.js,next.js,vue,angular,tailwind css,bootstrap,node.js,express.js,django,flask,fastapi,spring boot,rest api,graphql,docker,kubernetes,aws,azure,gcp,git,github,ci/cd,linux,jenkins,terraform,numpy,pandas,matplotlib,scikit-learn,tensorflow,pytorch,machine learning,deep learning,nlp,llm,prompt engineering,langchain,data analysis,data structures,algorithms,system design,microservices,jwt,oauth,websockets,redux,jest,cypress,postman,figma,ui/ux,product management,agile,scrum,jira,salesforce,apex,soql,lightning web components,flows,crm customization,power bi,tableau,excel,sales,marketing,seo,content writing,communication,leadership,problem solving,react native,flutter,android,ios,devops,cybersecurity,blockchain,solidity,etl,spark,kafka,elasticsearch,rabbitmq,nginx,vercel,render,openai api,hugging face,jupyter notebook".split(
    ",",
  );
const INTU = [
  "fintech",
  "ai",
  "saas",
  "e-commerce",
  "devtools",
  "healthtech",
  "edtech",
  "climate tech",
  "gaming",
  "logistics",
  "cybersecurity",
  "data analytics",
  "web3",
  "mobility",
  "consumer apps",
  "b2b software",
  "open source",
  "automation",
  "crm",
  "product design",
  "machine learning",
  "payments",
  "investing",
  "developer tools",
];
const IM = {
  "e-commerce": "commerce",
  logistics: "commerce",
  "consumer apps": "commerce",
  crm: "saas",
  "b2b software": "saas",
  automation: "saas",
  "open source": "devtools",
  "developer tools": "devtools",
  "data analytics": "ai",
  "machine learning": "ai",
  payments: "fintech",
  investing: "fintech",
};
const arr = (k) =>
    k == "s" ? S.prof.skills : k == "i" ? S.prof.ints : S.prof.cos,
  uni = (k) => (k == "s" ? SKU : k == "i" ? INTU : []);
function sug(k) {
  const v = $("#in_" + k)
      .value.toLowerCase()
      .trim(),
    a = arr(k),
    U = uni(k),
    b = $("#sg_" + k),
    r = v
      ? U.filter(
          (x) => x.includes(v) && !a.map((y) => y.toLowerCase()).includes(x),
        ).slice(0, 6)
      : [],
    e = (x) => x.replace(/"/g, "&quot;");
  b.innerHTML =
    r
      .map(
        (x) =>
          `<div class="sgi" data-x="${e(x)}" onmousedown="addI('${k}',this.dataset.x)">${x}</div>`,
      )
      .join("") +
    (v && !U.includes(v) && !a.includes(v)
      ? `<div class="sgi" data-x="${e(v)}" onmousedown="addI('${k}',this.dataset.x)">Add “${v}”</div>`
      : "");
}
function addI(k, x) {
  x = x.trim();
  if (!x) return;
  const a = arr(k);
  if (k == "s" && a.length >= 50) return alert("Maximum 50 skills.");
  if (!a.some((y) => y.toLowerCase() == x.toLowerCase()))
    a.push(k == "c" ? x : x.toLowerCase());
  render();
  setTimeout(() => {
    const i = $("#in_" + k);
    i && i.focus();
  }, 0);
}
function rmI(k, x) {
  const a = arr(k);
  a.splice(a.indexOf(x), 1);
  render();
}
function keyI(e, k) {
  if (e.key == "Enter") {
    e.preventDefault();
    const f = document.querySelector("#sg_" + k + " .sgi");
    if (f) addI(k, f.dataset.x);
  }
}
function blk(k, t, ph, note) {
  const u = S.prof,
    er = S.tried && errs()[k],
    e = (x) => x.replace(/"/g, "&quot;");
  return `<div id="bk_${k}" style="margin:16px 0"><b>${t}</b> <span class="mu">${note}</span>${er ? `<div class="er">⚠ ${er}</div>` : ""}<br>${arr(
    k,
  )
    .map(
      (x) =>
        `<span class="chip">${x} <a data-x="${e(x)}" onclick="rmI('${k}',this.dataset.x)" style="cursor:pointer">×</a></span>`,
    )
    .join(
      "",
    )}<div class="sgw"><input id="in_${k}" class="${er ? "bad" : ""}" placeholder="${ph}" oninput="sug('${k}')" onkeydown="keyI(event,'${k}')" onblur="setTimeout(()=>{const b=$('#sg_${k}');if(b)b.innerHTML=''},150)" autocomplete="off"><div class="sgb" id="sg_${k}"></div></div></div>`;
}
function errs() {
  const u = S.prof,
    o = {};
  if (u.skills.length < 15)
    o.s = `Add at least 15 skills. You have ${u.skills.length}, so add ${15 - u.skills.length} more.`;
  else if (u.skills.length > 50)
    o.s = `Maximum 50 skills. Remove ${u.skills.length - 50}.`;
  if (u.ints.length < 4)
    o.i = `Pick at least 4 interests. You have ${u.ints.length}, so add ${4 - u.ints.length} more.`;
  return o;
}
function chk() {
  const u = S.prof;
  if (!u) return "Add your background first.";
  if (u.ints.length < 4)
    return `Pick at least 4 interests (you have ${u.ints.length}).`;
  if (u.skills.length < 15)
    return `Add at least 15 skills (you have ${u.skills.length}).`;
  if (u.skills.length > 50) return "Maximum 50 skills.";
  return "";
}
function go(v) {
  if (v != "profile") {
    const m = chk();
    if (m) {
      S.tried = true;
      V = "profile";
      render();
      const k = S.prof && ["s", "i"].find((x) => errs()[x]),
        el = k && $("#bk_" + k);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
  }
  V = v;
  render();
}
