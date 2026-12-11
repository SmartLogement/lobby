// SmartLogement: packages and noticeboard for one building, on Supabase.
{
const CFG = window.LOBBY_CONFIG || {};
const T={en:{tabPk:"Packages",tabNb:"Noticeboard",tabMb:"Members",forYou:"Waiting for unit {u}",forStaff:"Waiting in the lobby",noneForYou:"Nothing waiting for unit {u}.",inLobby:"All packages in the lobby",noneLobby:"The lobby is clear.",noMatch:"No packages for that unit.",pickedUp:"Picked up this week",noneDone:"Nothing picked up yet this week.",markPicked:"I picked it up",markPickedOther:"Picked up",logBtn:"Log a package",unit:"Unit",nameOnLabel:"Name on the label",optional:"optional",carrier:"Carrier",size:"Size",where:"Left at",note:"Note",save:"Log it and notify",logged:"Logged. Unit {u} gets an alert.",by:"Logged by {w}",pickedBy:"Picked up {t}",concierge:"Concierge",mgmt:"Management",unitN:"Unit {u}",neighbour:"A neighbour",undo:"Undo",markedPicked:"Marked as picked up.",post:"Post a notice",title:"Title",details:"Details",category:"Category",all:"All",fromD:"From",untilD:"Until",pin:"Pin to the top",pinned:"Pinned",publish:"Post it",posted:"Posted on the noticeboard.",remove:"Remove",removed:"Notice removed.",pastN:"Past notices",noNotices:"No notices here yet.",alerts:"Alerts",noAlerts:"You're all caught up.",alertPk:"Package for you, {spot}, {t}",alertNb:"New notice: {x}",tenant:"Tenant",staff:"Concierge",done:"Done",loading:"Loading…",errUnit:"Enter a unit number.",errTitle:"Add a title.",errDates:"The end date is before the start date.",search:"Find a unit",newPk:"New package for unit {u}.",small:"Small",medium:"Medium",large:"Large",shelf:"on the lobby shelf",mailroom:"in the mail room",desk:"at the concierge desk",door:"at the unit door",other:"Other",canadapost:"Canada Post",work:"Building work",lost:"Lost and found",event:"Events",general:"General",dateRange:"{a} to {b}",dateFrom:"From {a}",dateUntil:"Until {a}",failed:"That didn't save. Check your connection and try again.",lang:"FR",langName:"Français",signInH:"Sign in",signInNote:"Sign in once on this phone to see your building's packages and notices.",google:"Continue with Google",or:"or",email:"Email",sendLink:"Email me a sign-in link",linkSent:"Check your email and tap the link to sign in.",errEmail:"Enter your email.",joinH:"Join your building",joinNote:"Ask management or a neighbour for the building's join code.",joinCode:"Join code",yourName:"Your name",join:"Join",badCode:"That join code doesn't match a building.",errCode:"Enter the join code.",signOut:"Sign out",waitH:"Almost there",waitNote:"Building management needs to approve you. You'll get in as soon as they do.",recheck:"Check again",pendingH:"Waiting for approval",nonePending:"No one is waiting.",membersH:"Members",approve:"Approve",decline:"Decline",shareH:"Invite neighbours",shareNote:"Give them this link and the join code.",copyInvite:"Copy the invitation",copied:"Copied. Paste it in a message to your neighbours.",invite:"Join our building on SmartLogement to get package alerts and building notices: {l} Join code: {c}",whoInfo:"Signed in as {e}",approved:"Approved.",roleL:"Role"},
fr:{tabPk:"Colis",tabNb:"Babillard",tabMb:"Membres",forYou:"En attente pour le logement {u}",forStaff:"En attente dans le hall",noneForYou:"Rien en attente pour le logement {u}.",inLobby:"Tous les colis dans le hall",noneLobby:"Aucun colis dans le hall.",noMatch:"Aucun colis pour ce logement.",pickedUp:"Récupérés cette semaine",noneDone:"Rien de récupéré cette semaine.",markPicked:"Je l'ai récupéré",markPickedOther:"Récupéré",logBtn:"Enregistrer un colis",unit:"Logement",nameOnLabel:"Nom sur l'étiquette",optional:"facultatif",carrier:"Transporteur",size:"Taille",where:"Laissé",note:"Note",save:"Enregistrer et aviser",logged:"C'est fait. Le logement {u} reçoit une alerte.",by:"Enregistré par {w}",pickedBy:"Récupéré {t}",concierge:"Concierge",mgmt:"Gestion",unitN:"Logement {u}",neighbour:"Un voisin",undo:"Annuler",markedPicked:"Marqué comme récupéré.",post:"Publier un avis",title:"Titre",details:"Détails",category:"Catégorie",all:"Tout",fromD:"Du",untilD:"Au",pin:"Épingler en haut",pinned:"Épinglé",publish:"Publier",posted:"Publié au babillard.",remove:"Retirer",removed:"Avis retiré.",pastN:"Avis passés",noNotices:"Aucun avis ici pour l'instant.",alerts:"Alertes",noAlerts:"Vous êtes à jour.",alertPk:"Colis pour vous, {spot}, {t}",alertNb:"Nouvel avis : {x}",tenant:"Locataire",staff:"Concierge",done:"OK",loading:"Chargement…",errUnit:"Entrez un numéro de logement.",errTitle:"Ajoutez un titre.",errDates:"La date de fin est avant la date de début.",search:"Chercher un logement",newPk:"Nouveau colis pour le logement {u}.",small:"Petit",medium:"Moyen",large:"Grand",shelf:"sur la tablette du hall",mailroom:"dans la salle du courrier",desk:"au bureau du concierge",door:"à la porte du logement",other:"Autre",canadapost:"Postes Canada",work:"Travaux",lost:"Objets perdus",event:"Activités",general:"Général",dateRange:"Du {a} au {b}",dateFrom:"À partir du {a}",dateUntil:"Jusqu'au {a}",failed:"Ça n'a pas été enregistré. Vérifiez votre connexion et réessayez.",lang:"EN",langName:"English",signInH:"Connexion",signInNote:"Connectez-vous une fois sur ce téléphone pour voir les colis et les avis de votre immeuble.",google:"Continuer avec Google",or:"ou",email:"Courriel",sendLink:"M'envoyer un lien de connexion",linkSent:"Ouvrez votre courriel et touchez le lien pour vous connecter.",errEmail:"Entrez votre courriel.",joinH:"Rejoindre votre immeuble",joinNote:"Demandez le code de l'immeuble à la gestion ou à un voisin.",joinCode:"Code de l'immeuble",yourName:"Votre nom",join:"Rejoindre",badCode:"Ce code ne correspond à aucun immeuble.",errCode:"Entrez le code de l'immeuble.",signOut:"Se déconnecter",waitH:"Presque prêt",waitNote:"La gestion de l'immeuble doit vous approuver. Vous aurez accès dès que ce sera fait.",recheck:"Vérifier de nouveau",pendingH:"En attente d'approbation",nonePending:"Personne n'attend.",membersH:"Membres",approve:"Approuver",decline:"Refuser",shareH:"Inviter des voisins",shareNote:"Donnez-leur ce lien et le code de l'immeuble.",copyInvite:"Copier l'invitation",copied:"Copié. Collez-le dans un message à vos voisins.",invite:"Rejoignez notre immeuble sur SmartLogement pour recevoir les alertes de colis et les avis de l'immeuble : {l} Code : {c}",whoInfo:"Connecté avec {e}",approved:"Approuvé.",roleL:"Rôle"}};
const CARRIERS=["canadapost","purolator","ups","fedex","amazon","intelcom","dhl","other"];
const CNAME={purolator:"Purolator",ups:"UPS",fedex:"FedEx",amazon:"Amazon",intelcom:"Intelcom",dhl:"DHL"};
const SIZES=["small","medium","large"],SPOTS=["shelf","mailroom","desk","door"],CATS=["work","lost","event","general"],ROLES=["tenant","staff","mgmt"];
const $=id=>document.getElementById(id);
const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let lang=ls.get("lobby.lang",(navigator.language||"").toLowerCase().startsWith("fr")?"fr":"en");
const t=(k,v)=>{let s=(T[lang][k]??T.en[k]??k);if(v)for(const x in v)s=s.split("{"+x+"}").join(v[x]);return s};
const cname=c=>CNAME[c]||t(c);
const loc=()=>lang==="fr"?"fr-CA":"en-CA";
const ms=x=>typeof x==="number"?x:Date.parse(x);
const ago=x=>{const d=(ms(x)-Date.now())/1000,rtf=new Intl.RelativeTimeFormat(loc(),{numeric:"auto"}),a=Math.abs(d);if(a<60)return rtf.format(0,"second");if(a<3600)return rtf.format(Math.round(d/60),"minute");if(a<86400)return rtf.format(Math.round(d/3600),"hour");return rtf.format(Math.round(d/86400),"day")};
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const dfmt=s=>{const[y,m,d]=String(s||"").split("-").map(Number);if(!y)return"";return new Date(y,m-1,d).toLocaleDateString(loc(),{weekday:"short",month:"short",day:"numeric"})};
const normUnit=s=>String(s||"").trim().toUpperCase().replace(/[^0-9A-Z-]/g,"").slice(0,6);
const appUrl=()=>location.origin+location.pathname;
// A poster's QR code opens the app with ?join=CODE; keep the code for the join screen, through sign-in.
const CODE_KEY="sl-join-code";
{const q=new URLSearchParams(location.search).get("join");if(q&&/^[A-Za-z0-9]{3,12}$/.test(q)){try{localStorage.setItem(CODE_KEY,q.toUpperCase())}catch(e){}history.replaceState(null,"",appUrl()+location.hash)}}
const savedCode=()=>{try{return localStorage.getItem(CODE_KEY)||""}catch(e){return""}};
const joinLink=c=>appUrl()+"?join="+encodeURIComponent(c);

const sb=window.supabase.createClient(CFG.url,CFG.key);
let uid=null,email="",me=null,building=null,chan=null,cat="all",carrier="canadapost",loaded=false;
const data={packages:new Map(),notices:new Map(),members:new Map()};
let seen={nb:0,pk:[]};

const who=id=>{const m=data.members.get(id);if(!m)return t("neighbour");return m.role==="mgmt"?t("mgmt"):m.role==="staff"?t("concierge"):t("unitN",{u:m.unit})};
const isStaff=()=>me&&(me.role==="staff"||me.role==="mgmt");

function show(id){["sLoading","sAuth","sJoin","sWait","sApp"].forEach(s=>$(s).hidden=s!==id);const inApp=id==="sApp";$("topBtns").hidden=!inApp;$("tabs").hidden=!inApp;$("langBtn2").hidden=inApp;$("padTop").hidden=inApp}
let tt=null,undoFn=null;
function toast(msg,undo){$("toastTxt").textContent=msg;undoFn=undo||null;$("toastBtn").hidden=!undo;$("toastBtn").textContent=t("undo");$("toast").hidden=false;clearTimeout(tt);tt=setTimeout(()=>{$("toast").hidden=true;undoFn=null},6000)}
$("toastBtn").onclick=()=>{const f=undoFn;$("toast").hidden=true;undoFn=null;if(f)f()};
const ok=r=>{if(r.error){console.error(r.error);toast(t("failed"));return false}return true};

/* ---------- signing in and joining ---------- */
async function afterAuth(session){
  const u=session&&session.user;
  if(!u){uid=null;teardown();$("googleBtn").hidden=!CFG.google;$("orLine").hidden=!CFG.google;show("sAuth");texts();return}
  if(u.id===uid&&loaded)return;
  uid=u.id;email=u.email||"";seen=ls.get("lobby.seen."+uid,{nb:Date.now(),pk:[]});
  const r=await sb.from("members").select("*").eq("user_id",uid);
  if(r.error){console.error(r.error);show("sAuth");$("authMsg").textContent=t("failed");return}
  me=r.data[0]||null;
  if(!me){if(!$("jCode").value)$("jCode").value=savedCode();show("sJoin");texts();return}
  if(!me.approved){show("sWait");texts();return}
  await startApp();
}
$("emailForm").addEventListener("submit",async e=>{e.preventDefault();const em=$("email").value.trim(),m=$("authMsg");if(!em){m.className="msg err";m.textContent=t("errEmail");return}
  const r=await sb.auth.signInWithOtp({email:em,options:{emailRedirectTo:appUrl()}});
  if(r.error){console.error(r.error);m.className="msg err";m.textContent=r.error.message||t("failed");return}
  m.className="msg";m.textContent=t("linkSent")});
$("googleBtn").onclick=()=>sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:appUrl()}});
$("joinForm").addEventListener("submit",async e=>{e.preventDefault();const c=$("jCode").value.trim().toUpperCase(),u=normUnit($("jUnit").value),m=$("joinMsg");m.className="msg err";
  if(!c){m.textContent=t("errCode");return}if(!u){m.textContent=t("errUnit");return}
  const r=await sb.rpc("join_building",{code:c,unit_no:u,name:$("jName").value.trim()});
  if(r.error){m.textContent=/unknown code/.test(r.error.message||"")?t("badCode"):t("failed");return}
  try{localStorage.removeItem(CODE_KEY)}catch(e){}
  loaded=false;afterAuth((await sb.auth.getSession()).data.session)});
$("recheck").onclick=async()=>{loaded=false;afterAuth((await sb.auth.getSession()).data.session)};
document.addEventListener("click",async e=>{if(e.target.closest("[data-signout]")){$("whoSheet").hidden=true;await sb.auth.signOut();loaded=false;afterAuth(null)}});

/* ---------- loading the building ---------- */
function teardown(){if(chan){sb.removeChannel(chan);chan=null}data.packages.clear();data.notices.clear();data.members.clear();me=null;building=null;loaded=false}
async function loadMembers(){const r=await sb.from("members").select("*").eq("building_id",me.building_id);if(ok(r)){data.members=new Map(r.data.map(m=>[m.user_id,m]));const mine=data.members.get(uid);if(mine)me=mine}}
async function startApp(){
  if(chan){sb.removeChannel(chan);chan=null}
  show("sLoading");const bid=me.building_id,week=new Date(Date.now()-7*864e5).toISOString();
  const [b,p,n]=await Promise.all([sb.from("buildings").select("*").eq("id",bid).single(),sb.from("packages").select("*").eq("building_id",bid).or("picked_up_at.is.null,picked_up_at.gt."+week),sb.from("notices").select("*").eq("building_id",bid)]);
  await loadMembers();
  if(!ok(b)||!ok(p)||!ok(n))return;
  building=b.data;data.packages=new Map(p.data.map(x=>[x.id,x]));data.notices=new Map(n.data.map(x=>[x.id,x]));
  const apply=(col,pl)=>{if(pl.eventType==="DELETE"){data[col].delete(pl.old.id)}else{const v=pl.new;const isNew=pl.eventType==="INSERT";data[col].set(v.id,v);if(col==="packages"&&isNew&&me.role==="tenant"&&v.unit===me.unit&&v.logged_by!==uid)toast(t("newPk",{u:v.unit}))}render()};
  chan=sb.channel("lobby-"+bid)
    .on("postgres_changes",{event:"*",schema:"public",table:"packages",filter:"building_id=eq."+bid},pl=>apply("packages",pl))
    .on("postgres_changes",{event:"*",schema:"public",table:"notices",filter:"building_id=eq."+bid},pl=>apply("notices",pl))
    .subscribe();
  loaded=true;show("sApp");fillSelects();route();render();
}

/* ---------- writes ---------- */
$("pkForm").addEventListener("submit",async e=>{e.preventDefault();const u=normUnit($("pkUnit").value),m=$("pkMsg");if(!u){m.className="msg err";m.textContent=t("errUnit");$("pkUnit").focus();return}
  const row={building_id:me.building_id,unit:u,name_on_label:$("pkName").value.trim()||null,carrier,size:$("pkSize").value,spot:$("pkSpot").value,note:$("pkNote").value.trim()||null,logged_by:uid};
  const r=await sb.from("packages").insert(row).select().single();
  if(ok(r)){data.packages.set(r.data.id,r.data);render();m.className="msg";m.textContent=t("logged",{u});["pkUnit","pkName","pkNote"].forEach(i=>$(i).value="")}});
$("nbForm").addEventListener("submit",async e=>{e.preventDefault();const ti=$("nbTitle").value.trim(),m=$("nbMsg"),f=$("nbFrom").value,u=$("nbUntil").value;m.className="msg err";
  if(!ti){m.textContent=t("errTitle");$("nbTitle").focus();return}if(f&&u&&u<f){m.textContent=t("errDates");return}
  const row={building_id:me.building_id,title:ti,body:$("nbBody").value.trim()||null,category:$("nbCat").value,pinned:me.role==="mgmt"&&$("nbPin").checked,starts_on:f||null,ends_on:u||null,posted_by:uid};
  const r=await sb.from("notices").insert(row).select().single();
  if(ok(r)){data.notices.set(r.data.id,r.data);render();m.className="msg";m.textContent=t("posted");["nbTitle","nbBody","nbFrom","nbUntil"].forEach(i=>$(i).value="");$("nbPin").checked=false}});
async function setPicked(id,on){const part=on?{picked_up_at:new Date().toISOString(),picked_up_by:uid}:{picked_up_at:null,picked_up_by:null};const r=await sb.from("packages").update(part).eq("id",id).select().single();if(ok(r)){data.packages.set(id,r.data);render();return true}return false}
async function removeNotice(id){const copy={...data.notices.get(id)};const r=await sb.from("notices").delete().eq("id",id);if(!ok(r))return;data.notices.delete(id);render();toast(t("removed"),async()=>{const r2=await sb.from("notices").insert(copy).select().single();if(ok(r2)){data.notices.set(r2.data.id,r2.data);render()}})}
async function memberAct(userId,act,val){const q=sb.from("members");const r=act==="delete"?await q.delete().eq("user_id",userId).eq("building_id",me.building_id):await q.update(act==="approve"?{approved:true}:{role:val}).eq("user_id",userId).eq("building_id",me.building_id);if(ok(r)){await loadMembers();render();if(act==="approve")$("mbMsg").textContent=t("approved")}}

/* ---------- screen ---------- */
function texts(){document.documentElement.lang=lang;document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
  for(const b of[$("langBtn"),$("langBtn2")]){b.textContent=t("lang");b.setAttribute("aria-label",t("langName"))}}
function myAlerts(){const out=[];if(me.role==="tenant")for(const[id,p]of data.packages)if(!p.picked_up_at&&p.unit===me.unit&&p.logged_by!==uid&&!seen.pk.includes(id))out.push({at:ms(p.logged_at),txt:t("alertPk",{spot:t(p.spot),t:ago(p.logged_at)})});
  for(const n of data.notices.values())if(ms(n.posted_at)>seen.nb&&n.posted_by!==uid)out.push({at:ms(n.posted_at),txt:t("alertNb",{x:n.title})});return out.sort((a,b)=>b.at-a.at)}
const shown=new Set();
function parcelCard(id,p){const isNew=!shown.has(id);shown.add(id);return`<article class="parcel${isNew?" new":""}"><div class="label"><b>${esc(cname(p.carrier))}</b><span>${esc(t(p.size))}${p.name_on_label?" · "+esc(p.name_on_label):""}</span></div><div class="meta"><strong>${esc(t(p.spot))}</strong>${me.role!=="tenant"?" · "+esc(t("unitN",{u:p.unit})):""}<br>${esc(ago(p.logged_at))} · ${esc(t("by",{w:who(p.logged_by)}))}${p.note?"<br>"+esc(p.note):""}</div><button class="btn" type="button" data-pick="${esc(id)}">${esc(me.role==="tenant"?t("markPicked"):t("markPickedOther"))}</button></article>`}
function render(){
  if(!me||!building)return;texts();
  $("bname").textContent=building.name;
  $("whoBtn").textContent=me.role==="tenant"?t("unitN",{u:me.unit}):t(me.role==="staff"?"staff":"mgmt");
  const waiting=[...data.packages].filter(([,p])=>!p.picked_up_at).sort((a,b)=>ms(b[1].logged_at)-ms(a[1].logged_at));
  const mine=me.role==="tenant"?waiting.filter(([,p])=>p.unit===me.unit):waiting.slice(0,4);
  $("forYouH").textContent=me.role==="tenant"?t("forYou",{u:me.unit}):t("forStaff");
  $("mine").innerHTML=mine.length?mine.map(([id,p])=>parcelCard(id,p)).join(""):`<p class="empty">${esc(me.role==="tenant"?t("noneForYou",{u:me.unit}):t("noneLobby"))}</p>`;
  const q=normUnit($("find").value),lob=waiting.filter(([,p])=>!q||p.unit.startsWith(q)).sort((a,b)=>a[1].unit.localeCompare(b[1].unit,undefined,{numeric:true}));
  $("lobby").innerHTML=lob.length?lob.map(([id,p])=>{const can=isStaff()||p.unit===me.unit;return`<li><span class="unit">${esc(p.unit)}</span><div><strong>${esc(cname(p.carrier))}</strong>, ${esc(t(p.size).toLowerCase())}<div class="sub">${esc(t(p.spot))} · ${esc(ago(p.logged_at))}</div></div>${can?`<button class="btn ghost" type="button" data-pick="${esc(id)}">${esc(t("markPickedOther"))}</button>`:"<span></span>"}</li>`}).join(""):`<li class="sub" style="display:block">${esc(t(q?"noMatch":"noneLobby"))}</li>`;
  const week=Date.now()-7*864e5,done=[...data.packages].filter(([,p])=>p.picked_up_at&&ms(p.picked_up_at)>week).sort((a,b)=>ms(b[1].picked_up_at)-ms(a[1].picked_up_at));
  $("done").innerHTML=done.length?done.map(([,p])=>`<li><span class="unit">${esc(p.unit)}</span><div><strong>${esc(cname(p.carrier))}</strong><div class="sub">${esc(t("pickedBy",{t:ago(p.picked_up_at)}))}</div></div><span></span></li>`).join(""):`<li class="sub" style="display:block">${esc(t("noneDone"))}</li>`;
  $("cntPk").textContent=waiting.length?"("+waiting.length+")":"";
  const td=today(),all=[...data.notices].sort((a,b)=>(b[1].pinned-a[1].pinned)||(ms(b[1].posted_at)-ms(a[1].posted_at)));
  const live=all.filter(([,n])=>!(n.ends_on&&n.ends_on<td)),past=all.filter(([,n])=>n.ends_on&&n.ends_on<td),vis=live.filter(([,n])=>cat==="all"||n.category===cat);
  $("cats").innerHTML=["all",...CATS].map(c=>`<button type="button" data-cat="${c}" aria-pressed="${c===cat}">${esc(t(c))}</button>`).join("");
  const slip=([id,n])=>{const canDel=me.role==="mgmt"||n.posted_by===uid;const dr=n.starts_on&&n.ends_on?t("dateRange",{a:dfmt(n.starts_on),b:dfmt(n.ends_on)}):n.starts_on?t("dateFrom",{a:dfmt(n.starts_on)}):n.ends_on?t("dateUntil",{a:dfmt(n.ends_on)}):"";return`<article class="slip${n.pinned?" pinned":""}"><span class="tag">${esc(t(n.category))}</span>${n.pinned?`<span class="tag" style="color:var(--brick)">${esc(t("pinned"))}</span>`:""}<h3>${esc(n.title)}</h3>${n.body?`<p>${esc(n.body)}</p>`:""}${dr?`<p class="dates">${esc(dr)}</p>`:""}<div class="foot"><span class="sub">${esc(who(n.posted_by))} · ${esc(ago(n.posted_at))}</span>${canDel?`<button class="linkbtn" type="button" data-del="${esc(id)}">${esc(t("remove"))}</button>`:""}</div></article>`};
  $("board").innerHTML=vis.length?vis.map(slip).join(""):`<p class="empty">${esc(t("noNotices"))}</p>`;
  $("past").innerHTML=past.length?past.map(slip).join(""):`<p class="sub">${esc(t("noNotices"))}</p>`;
  $("cntNb").textContent=live.length?"("+live.length+")":"";
  $("pinWrap").hidden=me.role!=="mgmt";$("tabMb").hidden=me.role!=="mgmt";
  if(me.role==="mgmt"){const ms_=[...data.members.values()],pend=ms_.filter(m=>!m.approved),appr=ms_.filter(m=>m.approved).sort((a,b)=>a.unit.localeCompare(b.unit,undefined,{numeric:true}));
    $("cntMb").textContent=pend.length?"("+pend.length+")":"";
    $("pending").innerHTML=pend.length?pend.map(m=>`<li><span class="unit">${esc(m.unit)}</span><div><strong>${esc(m.display_name||t("neighbour"))}</strong><div class="sub">${esc(ago(m.joined_at))}</div></div><div class="row"><button class="btn" type="button" data-approve="${esc(m.user_id)}">${esc(t("approve"))}</button><button class="btn ghost" type="button" data-decline="${esc(m.user_id)}">${esc(t("decline"))}</button></div></li>`).join(""):`<li class="sub" style="display:block">${esc(t("nonePending"))}</li>`;
    $("memberList").innerHTML=appr.map(m=>`<li><span class="unit">${esc(m.unit)}</span><div><strong>${esc(m.display_name||t("neighbour"))}</strong></div>${m.user_id===uid?`<span class="sub">${esc(t(m.role))}</span>`:`<select data-role="${esc(m.user_id)}" aria-label="${esc(t("roleL"))}">${ROLES.map(r=>`<option value="${r}"${r===m.role?" selected":""}>${esc(t(r))}</option>`).join("")}</select>`}</li>`).join("");
    $("joinCodeShow").textContent=building.join_code;$("linkShow").textContent=joinLink(building.join_code)}
  const al=myAlerts();$("badge").hidden=!al.length;$("badge").textContent=al.length;
  if(!$("bellSheet").hidden)$("alertList").innerHTML=al.length?al.map(a=>`<li>${esc(a.txt)}</li>`).join(""):`<li class="sub">${esc(t("noAlerts"))}</li>`;
}
function fillSelects(){const opt=(el,arr)=>{const v=el.value;el.innerHTML=arr.map(x=>`<option value="${x}">${esc(t(x))}</option>`).join("");if(v)el.value=v};opt($("pkSize"),SIZES);opt($("pkSpot"),SPOTS);opt($("nbCat"),CATS);if(!$("pkSize").value)$("pkSize").value="medium";
  $("pkCarrier").innerHTML=CARRIERS.map(c=>`<button type="button" data-car="${c}" aria-pressed="${c===carrier}">${esc(cname(c))}</button>`).join("")}
function route(){const h=location.hash,v=h==="#noticeboard"?"vNb":(h==="#members"&&me&&me.role==="mgmt")?"vMb":"vPk";["vPk","vNb","vMb"].forEach(x=>$(x).hidden=x!==v);$("tabPk").setAttribute("aria-current",v==="vPk"?"page":"false");$("tabNb").setAttribute("aria-current",v==="vNb"?"page":"false");$("tabMb").setAttribute("aria-current",v==="vMb"?"page":"false")}
window.addEventListener("hashchange",route);

const flipLang=()=>{lang=lang==="fr"?"en":"fr";ls.set("lobby.lang",lang);texts();if(loaded){fillSelects();render()}};
$("langBtn").onclick=flipLang;$("langBtn2").onclick=flipLang;
$("find").addEventListener("input",render);
document.addEventListener("click",async e=>{
  const pk=e.target.closest("[data-pick]");if(pk){const id=pk.dataset.pick;if(await setPicked(id,true))toast(t("markedPicked"),()=>setPicked(id,false));return}
  const dl=e.target.closest("[data-del]");if(dl){removeNotice(dl.dataset.del);return}
  const c=e.target.closest("[data-cat]");if(c){cat=c.dataset.cat;render();return}
  const car=e.target.closest("[data-car]");if(car){carrier=car.dataset.car;document.querySelectorAll("[data-car]").forEach(b=>b.setAttribute("aria-pressed",b===car));return}
  const ap=e.target.closest("[data-approve]");if(ap){memberAct(ap.dataset.approve,"approve");return}
  const dc=e.target.closest("[data-decline]");if(dc){memberAct(dc.dataset.decline,"delete");return}
});
document.addEventListener("change",e=>{const r=e.target.closest("select[data-role]");if(r)memberAct(r.dataset.role,"role",r.value)});
$("copyInvite").onclick=()=>{const txt=t("invite",{l:joinLink(building.join_code),c:building.join_code});const done=()=>$("mbMsg").textContent=t("copied");try{navigator.clipboard.writeText(txt).then(done,()=>{$("mbMsg").textContent=txt})}catch(err){$("mbMsg").textContent=txt}};
$("whoBtn").onclick=()=>{$("whoH").textContent=$("whoBtn").textContent;$("whoInfo").textContent=t("whoInfo",{e:email});$("whoSheet").hidden=false;$("whoDone").focus()};
$("whoDone").onclick=()=>{$("whoSheet").hidden=true;$("whoBtn").focus()};
$("bellBtn").onclick=()=>{$("bellSheet").hidden=false;render();$("bellDone").focus()};
$("bellDone").onclick=()=>{seen={nb:Date.now(),pk:[...data.packages].filter(([,p])=>!p.picked_up_at&&p.unit===me.unit).map(([id])=>id)};ls.set("lobby.seen."+uid,seen);$("bellSheet").hidden=true;render();$("bellBtn").focus()};
document.querySelectorAll(".sheet").forEach(s=>s.addEventListener("click",e=>{if(e.target===s)s.hidden=true}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".sheet").forEach(s=>s.hidden=true)});
setInterval(()=>{if(loaded&&!document.hidden&&!document.activeElement?.closest("form"))render()},60000);

texts();
sb.auth.onAuthStateChange((ev,session)=>{setTimeout(()=>afterAuth(session),0)});
}
