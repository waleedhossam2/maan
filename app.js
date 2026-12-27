/* ===================== من هنا: كود العرض ===================== */
const demos = ["cafe","restaurant","salon"];
let site = ACTIVE, lang = LANGS[0], preview = "cafe";
const t = v => v && typeof v === "object" ? (v[lang] ?? v.en) : v;
const head = k => `<h2>${t(UI[k])}</h2>`;
const block = (id,inner,cls="") => `<section id="${id}" class="${cls}"><div class="wrap">${inner}</div></section>`;
const pairs = a => a.map(([h,p])=>`<div><h3>${t(h)}</h3><p>${t(p)}</p></div>`).join("");

const R = {
  services:s=>block("services",head("services")+`<div class="cols services">${pairs(s.services)}</div>`),
  examples:()=>block("examples",head("examples")+`<div class="cols">${demos.map(k=>{const d=SITES[k];return `<button class="demo" style="background:${d.color}" data-site="${k}"><b>${t(d.title)}</b><span>${d.brand}</span><u>${t(UI.open)}</u></button>`}).join("")}</div>`,"alt"),
  steps:s=>block("steps",head("steps")+`<div class="cols steps">${pairs(s.steps)}</div>`),
  pricing:s=>block("pricing",head("pricing")+`<div class="plans">${s.pricing.map(p=>`<div class="plan"><h3>${t(p.name)}</h3><div class="price"><bdi>${p.price}</bdi></div><ul>${p.items.map(i=>`<li>${t(i)}</li>`).join("")}</ul></div>`).join("")}</div>`,"pricing"),
  team:s=>block("team",head("team")+`<div class="cols team">${s.team.map(([n,p])=>`<div><span class="avatar">${n[0]}</span><div><h3>${n}</h3><p>${t(p)}</p></div></div>`).join("")}</div>`,"alt"),
  faq:s=>block("faq",head("faq")+s.faq.map(([q,a])=>`<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join("")),
  menu:s=>block("menu",`<h2>${t(s.menuTitle)}</h2><div class="menu">${s.menu.map(([c,items])=>`<div><h3>${t(c)}</h3><ul>${items.map(([n,d,p])=>`<li><div>${t(n)}<span>${t(d)}</span></div><strong><bdi>${p}</bdi></strong></li>`).join("")}</ul></div>`).join("")}</div>`),
  hours:s=>block("hours",head("hours")+`<div class="hours">${s.hours.map(([d,h])=>`<div><span>${t(d)}</span><bdi>${t(h)}</bdi></div>`).join("")}</div>`,"alt"),
  contact:s=>block("contact",`<div class="contact"><div><h2>${t(s.contactTitle)}</h2><p class="sub">${t(UI.privacy)}</p></div>
    <form id="form">
      <label>${t(UI.name)}<input name="name" required autocomplete="name"></label>
      <label>${t(UI.phone)}<input name="phone" type="tel" autocomplete="tel" dir="ltr"></label>
      <label>${t(UI.mail)}<input name="email" type="email" required autocomplete="email" dir="ltr"></label>
      <label>${t(UI.msg)}<textarea name="message" rows="4" required></textarea></label>
      <button class="btn solid">${t(UI.send)}</button><p id="status" role="status"></p>
    </form></div>`)
};

function phoneHTML(){
  const d = SITES[preview];
  return `<div><div class="phone" aria-hidden="true"><div class="screen" style="--c:${d.color}">
    <div class="top"><small>${d.brand}</small><b>${t(d.title)}</b></div>
    <ul>${d.menu.flatMap(c=>c[1]).slice(0,4).map(([n,,p])=>`<li><span>${t(n)}</span><bdi>${p}</bdi></li>`).join("")}</ul>
    <div class="cta">${t(d.cta)}</div></div></div>
    <div class="picker">${demos.map(k=>`<button data-preview="${k}" aria-pressed="${k===preview}">${SITES[k].brand.split(" ")[0]}</button>`).join("")}</div></div>`;
}

function render(){
  const s = SITES[site], root = document.documentElement;
  document.title = s.brand;
  root.lang = lang; root.dir = lang==="ar" ? "rtl" : "ltr";
  root.style.setProperty("--brand",s.color); root.style.setProperty("--accent",s.accent);
  const first = s.sections.includes("examples") ? "examples" : s.sections[0];
  document.getElementById("app").innerHTML = `
  ${site!==ACTIVE?`<button class="back" data-site="${ACTIVE}">${t(UI.back)}</button>`:""}
  <header><div class="wrap bar">
    <a class="logo" href="#top"><bdi dir="ltr">${s.brand}</bdi></a>
    <nav id="nav">${s.sections.map(k=>`<a href="#${k}">${t(UI[k])}</a>`).join("")}</nav>
    <div class="langs">${LANGS.map(l=>`<button data-lang="${l}" aria-pressed="${l===lang}">${l.toUpperCase()}</button>`).join("")}</div>
    <button id="burger" aria-label="Menu" aria-expanded="false">☰</button>
  </div></header>
  <main id="top">
  <div class="hero"><div class="wrap"><div>
    <h1>${t(s.title)}</h1><p>${t(s.intro)}</p>
    <div class="row"><a class="btn solid" href="#contact">${t(s.cta)}</a><a class="btn" href="#${first}">${t(s.cta2)}</a></div>
    ${s.note?`<small>${t(s.note)}</small>`:""}
  </div><div id="phone">${site==="agency"?phoneHTML():""}</div></div></div>
  ${s.sections.map(k=>R[k](s)).join("")}
  </main>
  <footer><div class="wrap">© ${new Date().getFullYear()} ${s.brand}${CONTACT.email?" · "+CONTACT.email:""}</div></footer>
  ${CONTACT.whatsapp?`<a class="wa" href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>`:""}`;
}

document.addEventListener("click",e=>{
  const b = e.target.closest("button, a"); if(!b) return;
  if(b.dataset.lang){lang=b.dataset.lang;render()}
  else if(b.dataset.site){site=b.dataset.site;render();scrollTo({top:0,behavior:"instant"})}
  else if(b.dataset.preview){preview=b.dataset.preview;document.getElementById("phone").innerHTML=phoneHTML()}
  else if(b.id==="burger"){const o=document.getElementById("nav").classList.toggle("open");b.setAttribute("aria-expanded",o)}
  else if(b.getAttribute("href")?.startsWith("#")){
    e.preventDefault();document.getElementById("nav").classList.remove("open");
    document.getElementById(b.getAttribute("href").slice(1))?.scrollIntoView();
  }
});

document.addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.target, out=document.getElementById("status"), data=new FormData(form);
  const text=[...data].filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`).join("\n");
  if(site!==ACTIVE){out.textContent=t(UI.sample);return}
  if((!CONTACT.formEndpoint && !CONTACT.whatsapp && !CONTACT.email)){out.textContent=t(UI.nochannel);return}
  if(CONTACT.formEndpoint){
    try{
      const r=await fetch(CONTACT.formEndpoint,{method:"POST",body:data,headers:{Accept:"application/json"}});
      if(!r.ok) throw 0; form.reset(); out.textContent=t(UI.ok);
    }catch{out.textContent=t(UI.fail)}
    return;
  }
  out.textContent=t(UI.opened)+"\n\n"+text;
  const q=encodeURIComponent(text);
  if(CONTACT.whatsapp) window.open(`https://wa.me/${CONTACT.whatsapp}?text=${q}`,"_blank");
  else location.href=`mailto:${CONTACT.email}?body=${q}`;
});

render();
