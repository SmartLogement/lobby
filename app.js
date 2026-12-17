// SmartLogement: packages and noticeboard for one building, on Supabase.
{
const CFG = window.LOBBY_CONFIG || {};
const T={en:{tabPk:"Packages",tabNb:"Noticeboard",tabMb:"Members",forYou:"Waiting for unit {u}",forStaff:"Waiting in the lobby",noneForYou:"Nothing waiting for unit {u}.",inLobby:"All packages in the lobby",noneLobby:"The lobby is clear.",noMatch:"No packages for that unit.",pickedUp:"Picked up this week",noneDone:"Nothing picked up yet this week.",markPicked:"I picked it up",markPickedOther:"Picked up",logBtn:"Log a package",unit:"Unit",nameOnLabel:"Name on the label",optional:"optional",carrier:"Carrier",size:"Size",where:"Left at",note:"Note",save:"Log it and notify",logged:"Logged. Unit {u} gets an alert.",by:"Logged by {w}",pickedBy:"Picked up {t}",concierge:"Concierge",mgmt:"Management",unitN:"Unit {u}",neighbour:"A neighbour",undo:"Undo",markedPicked:"Marked as picked up.",post:"Post a notice",title:"Title",details:"Details",category:"Category",all:"All",fromD:"From",untilD:"Until",pin:"Pin to the top",pinned:"Pinned",publish:"Post it",posted:"Posted on the noticeboard.",remove:"Remove",removed:"Notice removed.",pastN:"Past notices",noNotices:"No notices here yet.",alerts:"Alerts",noAlerts:"You're all caught up.",alertPk:"Package for you, {spot}, {t}",alertNb:"New notice: {x}",tenant:"Tenant",staff:"Concierge",done:"Done",loading:"Loading…",errUnit:"Enter a unit number.",errTitle:"Add a title.",errDates:"The end date is before the start date.",search:"Find a unit",newPk:"New package for unit {u}.",small:"Small",medium:"Medium",large:"Large",shelf:"on the lobby shelf",mailroom:"in the mail room",desk:"at the concierge desk",door:"at the unit door",other:"Other",canadapost:"Canada Post",work:"Building work",lost:"Lost and found",event:"Events",general:"General",dateRange:"{a} to {b}",dateFrom:"From {a}",dateUntil:"Until {a}",failed:"That didn't save. Check your connection and try again.",lang:"FR",langName:"Français",signInH:"Sign in",signInNote:"Sign in with the Google account or email you joined with.",google:"Continue with Google",or:"or",email:"Email",sendLink:"Email me a sign-in link",linkSent:"Check your email and tap the link to sign in.",errEmail:"Enter your email.",joinH:"Join your building",joinNote:"Ask management or a neighbour for the building's join code.",joinCode:"Join code",yourName:"Your name",join:"Join",badCode:"That join code doesn't match a building.",errCode:"Enter the join code.",signOut:"Sign out",waitH:"Almost there",waitNote:"Building management needs to approve you. You'll get in as soon as they do.",recheck:"Check again",pendingH:"Waiting for approval",nonePending:"No one is waiting.",membersH:"Members",approve:"Approve",decline:"Decline",shareH:"Invite neighbours",shareNote:"Give them this link and the join code.",copyInvite:"Copy the invitation",copied:"Copied. Paste it in a message to your neighbours.",invite:"Join our building on SmartLogement to get package alerts and building notices: {l} Join code: {c}",whoInfo:"Signed in as {e}",approved:"Approved.",roleL:"Role",tabMsg:"Messages",msgsFor:"Messages for unit {u}",noMsgs:"No messages for your unit yet.",sendMsgH:"Message one unit",msgNote:"Only the people in that unit see it, and their phones get a notification.",sendMsg:"Send",msgSent:"Sent to unit {u}.",sentH:"Sent messages",noSent:"No messages sent yet.",toUnit:"To unit {u}",fromW:"From {w}",alertMsg:"Message: {x}",newMsg:"New message: {x}",msgRemoved:"Message removed.",pushH:"Phone notifications",pushOn:"Turn on notifications",pushIsOn:"Notifications are on for this phone.",pushBlocked:"Notifications are blocked for this site. Allow them in your phone's settings.",pushIos:"On iPhone, notifications work only from the home screen. Tap Get my phone code first. Then tap Share, then Add to Home Screen. Open SmartLogement from your home screen, enter the code, and turn on notifications.",pushNo:"This browser can't show notifications.",pushBanner:"Get a notification on this phone when a package or a message comes in for you.",pushDone:"Notifications are on.",later:"Not now",codeH:"Join your building",codeNote:"Enter the building code to join from this phone. No email needed.",cont:"Continue",haveAcct:"Already joined on another phone?",anonInfo:"Your account is saved on this phone only.",saveGoogle:"Keep my account with Google",saveGoogleNote:"Then you can get back in on a new phone.",anonOut:"Sign out of this phone? Your account is saved only on this phone, so you would need to join again and be approved again.",anonFailed:"That didn't work. Try again in a minute.",phoneCodeH:"Moving from Safari or another phone?",phoneCodeNote:"Enter the phone code shown there. No email needed.",phoneCode:"Phone code",getCode:"Get my phone code",codeShowH:"Your phone code",codeShowNote:"Open SmartLogement on your home screen or your other phone, and enter this code under Moving from Safari or another phone. It works once, for 15 minutes.",badPhoneCode:"That code doesn't work. Get a new one and enter it within 15 minutes.",moveH:"Use SmartLogement on another phone or the home screen",moveNote:"Get a phone code here, then enter it there.",neighbour_spot:"with the neighbour who logged it",pkHint:"Found a neighbour's package? Log it here and their phone gets an alert.",delPk:"Remove",delPkQ:"Remove this package from the list? Only do this if it was logged by mistake.",pkRemoved:"Package removed.",pushFail:"This phone isn't saved for notifications yet.",pushRetry:"Turn notifications back on",pushTest:"Send me a test notification",pushTestSent:"Sent. It should show up on this phone in a few seconds.",pushTestNone:"No phone is saved for you. Tap Reset notifications.",pushReset:"Not getting them? Reset notifications",pushDenied:"The iPhone said no to notifications. Open the iPhone Settings, tap Notifications, then SmartLogement, and turn on Allow Notifications.",pushNoAnswer:"The iPhone didn't ask or got no answer. Close SmartLogement completely, open it from the home screen and try again.",pushSubFail:"The iPhone couldn't set up notifications. Tap Reset notifications to try again.",pushSaveFail:"The phone is set up, but it didn't save. Check your connection and try again.",privacy:"Privacy policy",delAcct:"Delete my account",delAcctQ:"Delete your SmartLogement account?\n\nYou leave the building on SmartLogement, and your name, unit and saved phones are erased. Packages, notices and repair requests you logged stay for the building, without your name. This can't be undone.",delAcctDone:"Your account is deleted.",delAcctLast:"You're the building's only manager. Make someone else a manager in Members first."},
fr:{tabPk:"Colis",tabNb:"Babillard",tabMb:"Membres",forYou:"En attente pour le logement {u}",forStaff:"En attente dans le hall",noneForYou:"Rien en attente pour le logement {u}.",inLobby:"Tous les colis dans le hall",noneLobby:"Aucun colis dans le hall.",noMatch:"Aucun colis pour ce logement.",pickedUp:"Récupérés cette semaine",noneDone:"Rien de récupéré cette semaine.",markPicked:"Je l'ai récupéré",markPickedOther:"Récupéré",logBtn:"Enregistrer un colis",unit:"Logement",nameOnLabel:"Nom sur l'étiquette",optional:"facultatif",carrier:"Transporteur",size:"Taille",where:"Laissé",note:"Note",save:"Enregistrer et aviser",logged:"C'est fait. Le logement {u} reçoit une alerte.",by:"Enregistré par {w}",pickedBy:"Récupéré {t}",concierge:"Concierge",mgmt:"Gestion",unitN:"Logement {u}",neighbour:"Un voisin",undo:"Annuler",markedPicked:"Marqué comme récupéré.",post:"Publier un avis",title:"Titre",details:"Détails",category:"Catégorie",all:"Tout",fromD:"Du",untilD:"Au",pin:"Épingler en haut",pinned:"Épinglé",publish:"Publier",posted:"Publié au babillard.",remove:"Retirer",removed:"Avis retiré.",pastN:"Avis passés",noNotices:"Aucun avis ici pour l'instant.",alerts:"Alertes",noAlerts:"Vous êtes à jour.",alertPk:"Colis pour vous, {spot}, {t}",alertNb:"Nouvel avis : {x}",tenant:"Locataire",staff:"Concierge",done:"OK",loading:"Chargement…",errUnit:"Entrez un numéro de logement.",errTitle:"Ajoutez un titre.",errDates:"La date de fin est avant la date de début.",search:"Chercher un logement",newPk:"Nouveau colis pour le logement {u}.",small:"Petit",medium:"Moyen",large:"Grand",shelf:"sur la tablette du hall",mailroom:"dans la salle du courrier",desk:"au bureau du concierge",door:"à la porte du logement",other:"Autre",canadapost:"Postes Canada",work:"Travaux",lost:"Objets perdus",event:"Activités",general:"Général",dateRange:"Du {a} au {b}",dateFrom:"À partir du {a}",dateUntil:"Jusqu'au {a}",failed:"Ça n'a pas été enregistré. Vérifiez votre connexion et réessayez.",lang:"EN",langName:"English",signInH:"Connexion",signInNote:"Connectez-vous avec le compte Google ou le courriel utilisé pour rejoindre.",google:"Continuer avec Google",or:"ou",email:"Courriel",sendLink:"M'envoyer un lien de connexion",linkSent:"Ouvrez votre courriel et touchez le lien pour vous connecter.",errEmail:"Entrez votre courriel.",joinH:"Rejoindre votre immeuble",joinNote:"Demandez le code de l'immeuble à la gestion ou à un voisin.",joinCode:"Code de l'immeuble",yourName:"Votre nom",join:"Rejoindre",badCode:"Ce code ne correspond à aucun immeuble.",errCode:"Entrez le code de l'immeuble.",signOut:"Se déconnecter",waitH:"Presque prêt",waitNote:"La gestion de l'immeuble doit vous approuver. Vous aurez accès dès que ce sera fait.",recheck:"Vérifier de nouveau",pendingH:"En attente d'approbation",nonePending:"Personne n'attend.",membersH:"Membres",approve:"Approuver",decline:"Refuser",shareH:"Inviter des voisins",shareNote:"Donnez-leur ce lien et le code de l'immeuble.",copyInvite:"Copier l'invitation",copied:"Copié. Collez-le dans un message à vos voisins.",invite:"Rejoignez notre immeuble sur SmartLogement pour recevoir les alertes de colis et les avis de l'immeuble : {l} Code : {c}",whoInfo:"Connecté avec {e}",approved:"Approuvé.",roleL:"Rôle",tabMsg:"Messages",msgsFor:"Messages pour le logement {u}",noMsgs:"Aucun message pour votre logement pour l'instant.",sendMsgH:"Écrire à un logement",msgNote:"Seules les personnes de ce logement le voient, et leur téléphone reçoit une notification.",sendMsg:"Envoyer",msgSent:"Envoyé au logement {u}.",sentH:"Messages envoyés",noSent:"Aucun message envoyé pour l'instant.",toUnit:"Au logement {u}",fromW:"De : {w}",alertMsg:"Message : {x}",newMsg:"Nouveau message : {x}",msgRemoved:"Message retiré.",pushH:"Notifications sur le téléphone",pushOn:"Activer les notifications",pushIsOn:"Les notifications sont activées sur ce téléphone.",pushBlocked:"Les notifications sont bloquées pour ce site. Autorisez-les dans les réglages du téléphone.",pushIos:"Sur iPhone, les notifications fonctionnent seulement depuis l'écran d'accueil. Touchez d'abord Obtenir mon code de téléphone. Touchez ensuite Partager, puis Sur l'écran d'accueil. Ouvrez SmartLogement depuis l'écran d'accueil, entrez le code et activez les notifications.",pushNo:"Ce navigateur ne peut pas afficher de notifications.",pushBanner:"Recevez une notification sur ce téléphone quand un colis ou un message arrive pour vous.",pushDone:"Les notifications sont activées.",later:"Plus tard",codeH:"Rejoindre votre immeuble",codeNote:"Entrez le code de l'immeuble pour rejoindre à partir de ce téléphone. Aucun courriel requis.",cont:"Continuer",haveAcct:"Déjà inscrit sur un autre téléphone?",anonInfo:"Votre compte est enregistré sur ce téléphone seulement.",saveGoogle:"Garder mon compte avec Google",saveGoogleNote:"Vous pourrez ensuite revenir sur un nouveau téléphone.",anonOut:"Vous déconnecter de ce téléphone? Votre compte est enregistré seulement sur ce téléphone : il faudrait rejoindre l'immeuble de nouveau et être approuvé de nouveau.",anonFailed:"Ça n'a pas fonctionné. Réessayez dans une minute.",phoneCodeH:"Vous passez de Safari ou d'un autre téléphone?",phoneCodeNote:"Entrez le code de téléphone affiché là-bas. Aucun courriel requis.",phoneCode:"Code de téléphone",getCode:"Obtenir mon code de téléphone",codeShowH:"Votre code de téléphone",codeShowNote:"Ouvrez SmartLogement depuis l'écran d'accueil ou sur votre autre téléphone, et entrez ce code sous Vous passez de Safari ou d'un autre téléphone. Il fonctionne une seule fois, pendant 15 minutes.",badPhoneCode:"Ce code ne fonctionne pas. Obtenez-en un nouveau et entrez-le dans les 15 minutes.",moveH:"Utiliser SmartLogement sur un autre téléphone ou l'écran d'accueil",moveNote:"Obtenez un code de téléphone ici, puis entrez-le là-bas.",neighbour_spot:"chez le voisin qui l'a enregistré",pkHint:"Vous avez trouvé le colis d'un voisin? Enregistrez-le ici et son téléphone reçoit une alerte.",delPk:"Retirer",delPkQ:"Retirer ce colis de la liste? Faites-le seulement s'il a été enregistré par erreur.",pkRemoved:"Colis retiré.",pushFail:"Ce téléphone n'est pas encore enregistré pour les notifications.",pushRetry:"Réactiver les notifications",pushTest:"M'envoyer une notification test",pushTestSent:"Envoyée. Elle devrait apparaître sur ce téléphone dans quelques secondes.",pushTestNone:"Aucun téléphone n'est enregistré pour vous. Touchez Réinitialiser les notifications.",pushReset:"Vous ne les recevez pas? Réinitialiser les notifications",pushDenied:"L'iPhone a refusé les notifications. Ouvrez Réglages sur l'iPhone, touchez Notifications, puis SmartLogement, et activez Autoriser les notifications.",pushNoAnswer:"L'iPhone n'a rien demandé ou n'a pas eu de réponse. Fermez complètement SmartLogement, rouvrez-le depuis l'écran d'accueil et réessayez.",pushSubFail:"L'iPhone n'a pas pu activer les notifications. Touchez Réinitialiser les notifications pour réessayer.",pushSaveFail:"Le téléphone est prêt, mais ce n'a pas été enregistré. Vérifiez votre connexion et réessayez.",privacy:"Politique de confidentialité",delAcct:"Supprimer mon compte",delAcctQ:"Supprimer votre compte SmartLogement?\n\nVous quittez l'immeuble sur SmartLogement, et votre nom, votre logement et vos téléphones enregistrés sont effacés. Les colis, avis et demandes de réparation que vous avez enregistrés restent pour l'immeuble, sans votre nom. C'est définitif.",delAcctDone:"Votre compte est supprimé.",delAcctLast:"Vous êtes le seul gestionnaire de l'immeuble. Nommez d'abord quelqu'un d'autre gestionnaire dans Membres."}};
const CARRIERS=["canadapost","purolator","ups","fedex","amazon","intelcom","dhl","other"];
const CNAME={purolator:"Purolator",ups:"UPS",fedex:"FedEx",amazon:"Amazon",intelcom:"Intelcom",dhl:"DHL"};
const SIZES=["small","medium","large"],SPOTS=["shelf","mailroom","desk","door","neighbour"],CATS=["work","lost","event","general"],ROLES=["tenant","staff","mgmt"];
const $=id=>document.getElementById(id);
const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let lang=ls.get("lobby.lang",(navigator.language||"").toLowerCase().startsWith("fr")?"fr":"en");
const t=(k,v)=>{let s=(T[lang][k]??T.en[k]??k);if(v)for(const x in v)s=s.split("{"+x+"}").join(v[x]);return s};
const cname=c=>CNAME[c]||t(c);
const spotT=s=>t(s==="neighbour"?"neighbour_spot":s);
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
let uid=null,email="",isAnon=false,anonTried=false,claiming=false,busy=null,me=null,building=null,chan=null,cat="all",carrier="canadapost",loaded=false,msgsReady=false,vapid=null;
const data={packages:new Map(),notices:new Map(),members:new Map(),messages:new Map()};
let seen={nb:0,pk:[],msg:0};

const who=id=>{const m=data.members.get(id);if(!m)return t("neighbour");return m.role==="mgmt"?t("mgmt"):m.role==="staff"?t("concierge"):t("unitN",{u:m.unit})};
const isStaff=()=>me&&(me.role==="staff"||me.role==="mgmt");

function show(id){["sLoading","sAuth","sJoin","sWait","sApp"].forEach(s=>$(s).hidden=s!==id);const inApp=id==="sApp";$("topBtns").hidden=!inApp;$("tabs").hidden=!inApp;$("langBtn2").hidden=inApp;$("padTop").hidden=inApp}
let tt=null,undoFn=null;
function toast(msg,undo){$("toastTxt").textContent=msg;undoFn=undo||null;$("toastBtn").hidden=!undo;$("toastBtn").textContent=t("undo");$("toast").hidden=false;clearTimeout(tt);tt=setTimeout(()=>{$("toast").hidden=true;undoFn=null},6000)}
$("toastBtn").onclick=()=>{const f=undoFn;$("toast").hidden=true;undoFn=null;if(f)f()};
// Show the server's own words too, so a screenshot says what went wrong.
const det=e=>{const x=e&&(e.message||e.msg||e.error_description||e.code);return x?" ("+String(x).slice(0,140)+")":""};
const ok=r=>{if(r.error){console.error(r.error);toast(t("failed")+det(r.error));return false}return true};

/* ---------- signing in and joining ---------- */
async function afterAuth(session){
  if(claiming)return;
  const u=session&&session.user;
  if(!u){uid=null;teardown();
    // Scanned the poster: make an account on this phone without asking for an email.
    if(savedCode()&&!anonTried){anonTried=true;show("sLoading");texts();const r=await sb.auth.signInAnonymously();if(!r.error)return;console.error(r.error);$("codeMsg").className="msg err";$("codeMsg").textContent=t("anonFailed")+det(r.error)}
    $("googleBtn").hidden=!CFG.google||NATIVE;$("orLine").hidden=!CFG.google||NATIVE;$("emailForm").hidden=NATIVE;$("haveH").hidden=NATIVE;$("signInP").hidden=NATIVE;if(!$("aCode").value)$("aCode").value=savedCode();show("sAuth");texts();return}
  if(u.id===uid&&(loaded||busy===u.id))return;
  busy=u.id;try{await loadMe(u)}finally{busy=null}
}
async function loadMe(u){
  uid=u.id;email=u.email||"";isAnon=!!u.is_anonymous;seen={msg:Date.now(),...ls.get("lobby.seen."+uid,{nb:Date.now(),pk:[]})};
  const r=await sb.from("members").select("*").eq("user_id",uid);
  if(r.error){console.error(r.error);show("sAuth");$("authMsg").textContent=t("failed")+det(r.error);return}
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
$("codeForm").addEventListener("submit",async e=>{e.preventDefault();const c=$("aCode").value.trim().toUpperCase(),m=$("codeMsg");m.className="msg err";
  if(!/^[A-Z0-9]{3,12}$/.test(c)){m.textContent=t("errCode");$("aCode").focus();return}
  try{localStorage.setItem(CODE_KEY,c)}catch(x){}$("jCode").value=c;anonTried=true;
  const r=await sb.auth.signInAnonymously();if(r.error){console.error(r.error);m.textContent=t("anonFailed")+det(r.error)}});
$("phoneForm").addEventListener("submit",async e=>{e.preventDefault();const c=$("pCode").value.toUpperCase().replace(/O/g,"0").replace(/[IL]/g,"1").replace(/[^0-9A-Z]/g,""),m=$("pMsg");m.className="msg err";
  if(c.length!==8){m.textContent=t("badPhoneCode");$("pCode").focus();return}
  m.className="msg";m.textContent=t("loading");claiming=true;anonTried=true;
  try{const a=await sb.auth.signInAnonymously();if(a.error){console.error(a.error);m.className="msg err";m.textContent=t("anonFailed")+det(a.error);return}
    const r=await sb.rpc("claim_phone_code",{phone_code:c});
    if(r.error){console.error(r.error);await sb.auth.signOut();m.className="msg err";m.textContent=/bad code/.test(r.error.message||"")?t("badPhoneCode"):t("failed")+det(r.error);return}
    m.textContent="";$("pCode").value=""}finally{claiming=false}
  uid=null;loaded=false;afterAuth((await sb.auth.getSession()).data.session)});
const fmtCode=c=>c.slice(0,4)+" "+c.slice(4);
document.addEventListener("click",async e=>{if(!e.target.closest("[data-getcode]"))return;
  const r=await sb.rpc("make_phone_code");if(!ok(r))return;const c=String(r.data||"");
  $("phoneCodeTxt").textContent=fmtCode(c);$("whoSheet").hidden=true;$("codeSheet").hidden=false;$("codeDone").focus();
  try{await navigator.clipboard.writeText(c)}catch(x){}});
$("codeDone").onclick=()=>{$("codeSheet").hidden=true};
// On the home screen, the phone code comes first: the account usually lives in Safari.
if(navigator.standalone===true||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)){const box=$("phoneBox");box.parentNode.insertBefore(box,box.parentNode.firstElementChild);box.style.marginTop="0"}
$("linkGoogle").onclick=async()=>{const r=await sb.auth.linkIdentity({provider:"google",options:{redirectTo:appUrl()}});if(r&&r.error){console.error(r.error);toast(t("failed"))}};
$("joinForm").addEventListener("submit",async e=>{e.preventDefault();const c=$("jCode").value.trim().toUpperCase(),u=normUnit($("jUnit").value),m=$("joinMsg");m.className="msg err";
  if(!c){m.textContent=t("errCode");return}if(!u){m.textContent=t("errUnit");return}
  const r=await sb.rpc("join_building",{code:c,unit_no:u,name:$("jName").value.trim()});
  if(r.error){console.error(r.error);m.textContent=/unknown code/.test(r.error.message||"")?t("badCode"):t("failed")+det(r.error);return}
  try{localStorage.removeItem(CODE_KEY)}catch(e){}
  loaded=false;afterAuth((await sb.auth.getSession()).data.session)});
$("recheck").onclick=async()=>{loaded=false;afterAuth((await sb.auth.getSession()).data.session)};
document.addEventListener("click",async e=>{if(!e.target.closest("[data-delacct]"))return;if(!confirm(t("delAcctQ")))return;
  try{const r=await sb.functions.invoke("notify",{body:{kind:"delete_me"}});
    if(r.error){let st=0;try{st=r.error.context&&r.error.context.status}catch(x){}toast(st===409?t("delAcctLast"):t("failed"));return}
    $("whoSheet").hidden=true;try{localStorage.removeItem(CODE_KEY)}catch(x){}anonTried=true;await sb.auth.signOut();loaded=false;afterAuth(null);toast(t("delAcctDone"))}catch(x){console.error(x);toast(t("failed"))}});
document.addEventListener("click",async e=>{if(e.target.closest("[data-signout]")){if(isAnon&&me&&me.approved&&!confirm(t("anonOut")))return;$("whoSheet").hidden=true;anonTried=true;await sb.auth.signOut();loaded=false;afterAuth(null)}});

/* ---------- loading the building ---------- */
function teardown(){if(chan){sb.removeChannel(chan);chan=null}data.packages.clear();data.notices.clear();data.members.clear();data.messages.clear();me=null;building=null;loaded=false;moreClear();$("urgentBar").hidden=true;fireStop(false)}
async function loadMembers(){const r=await sb.from("members").select("*").eq("building_id",me.building_id);if(ok(r)){data.members=new Map(r.data.map(m=>[m.user_id,m]));const mine=data.members.get(uid);if(mine)me=mine}}
async function startApp(){
  if(chan){sb.removeChannel(chan);chan=null}
  show("sLoading");const bid=me.building_id,week=new Date(Date.now()-7*864e5).toISOString();
  const [b,p,n,g]=await Promise.all([sb.from("buildings").select("*").eq("id",bid).single(),sb.from("packages").select("*").eq("building_id",bid).or("picked_up_at.is.null,picked_up_at.gt."+week),sb.from("notices").select("*").eq("building_id",bid),sb.from("unit_messages").select("*").eq("building_id",bid).order("sent_at",{ascending:false}).limit(200)]);
  await loadMembers();
  if(!ok(b)||!ok(p)||!ok(n))return;
  building=b.data;data.packages=new Map(p.data.map(x=>[x.id,x]));data.notices=new Map(n.data.map(x=>[x.id,x]));
  // Messages need database update 3; until it runs, the Messages tab stays hidden.
  msgsReady=!g.error;data.messages=new Map(msgsReady?g.data.map(x=>[x.id,x]):[]);
  // Repairs, entry notices, jobs, urgent alerts and building info need database update 5; each part stays hidden until it runs.
  try{await moreLoad(bid)}catch(e){console.error(e)}
  const apply=(col,pl)=>{if(pl.eventType==="DELETE"){data[col].delete(pl.old.id)}else{const v=pl.new;const isNew=pl.eventType==="INSERT";data[col].set(v.id,v);if(col==="packages"&&isNew&&me.role==="tenant"&&v.unit===me.unit&&v.logged_by!==uid)toast(t("newPk",{u:v.unit}));if(col==="messages"&&isNew&&v.sent_by!==uid&&v.unit===me.unit)toast(t("newMsg",{x:v.title}))}render()};
  chan=sb.channel("lobby-"+bid)
    .on("postgres_changes",{event:"*",schema:"public",table:"packages",filter:"building_id=eq."+bid},pl=>apply("packages",pl))
    .on("postgres_changes",{event:"*",schema:"public",table:"notices",filter:"building_id=eq."+bid},pl=>apply("notices",pl));
  if(msgsReady)chan.on("postgres_changes",{event:"*",schema:"public",table:"unit_messages",filter:"building_id=eq."+bid},pl=>apply("messages",pl));
  moreRealtime(chan,bid);
  chan.subscribe();
  loaded=true;show("sApp");fillSelects();route();render();initPush();
}

/* ---------- writes ---------- */
$("pkForm").addEventListener("submit",async e=>{e.preventDefault();const u=normUnit($("pkUnit").value),m=$("pkMsg");if(!u){m.className="msg err";m.textContent=t("errUnit");$("pkUnit").focus();return}
  const row={building_id:me.building_id,unit:u,name_on_label:$("pkName").value.trim()||null,carrier,size:$("pkSize").value,spot:$("pkSpot").value,note:$("pkNote").value.trim()||null,logged_by:uid};
  const r=await sb.from("packages").insert(row).select().single();
  if(ok(r)){data.packages.set(r.data.id,r.data);notify("package",r.data.id);render();m.className="msg";m.textContent=t("logged",{u});["pkUnit","pkName","pkNote"].forEach(i=>$(i).value="")}});
$("nbForm").addEventListener("submit",async e=>{e.preventDefault();const ti=$("nbTitle").value.trim(),m=$("nbMsg"),f=$("nbFrom").value,u=$("nbUntil").value;m.className="msg err";
  if(!ti){m.textContent=t("errTitle");$("nbTitle").focus();return}if(f&&u&&u<f){m.textContent=t("errDates");return}
  const row={building_id:me.building_id,title:ti,body:$("nbBody").value.trim()||null,category:$("nbCat").value,pinned:me.role==="mgmt"&&$("nbPin").checked,starts_on:f||null,ends_on:u||null,posted_by:uid};
  const r=await sb.from("notices").insert(row).select().single();
  if(ok(r)){data.notices.set(r.data.id,r.data);notify("notice",r.data.id);render();m.className="msg";m.textContent=t("posted");["nbTitle","nbBody","nbFrom","nbUntil"].forEach(i=>$(i).value="");$("nbPin").checked=false}});
$("msgForm").addEventListener("submit",async e=>{e.preventDefault();const u=normUnit($("msgUnit").value),ti=$("msgTitle").value.trim(),m=$("msgMsg");m.className="msg err";
  if(!u){m.textContent=t("errUnit");$("msgUnit").focus();return}if(!ti){m.textContent=t("errTitle");$("msgTitle").focus();return}
  const r=await sb.from("unit_messages").insert({building_id:me.building_id,unit:u,title:ti,body:$("msgBody").value.trim()||null,sent_by:uid}).select().single();
  if(ok(r)){data.messages.set(r.data.id,r.data);notify("message",r.data.id);render();m.className="msg";m.textContent=t("msgSent",{u});["msgUnit","msgTitle","msgBody"].forEach(i=>$(i).value="")}});
async function removeMessage(id){const r=await sb.from("unit_messages").delete().eq("id",id);if(!ok(r))return;data.messages.delete(id);render();toast(t("msgRemoved"))}
// Ask the server to send phone notifications for something just saved. Nothing breaks if it can't.
function notify(kind,id){try{sb.functions.invoke("notify",{body:{kind,id}}).then(r=>{if(r&&r.error)console.warn("notify",r.error)},()=>{})}catch(e){}}

/* ---------- phone notifications ---------- */
const isIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const standalone=()=>navigator.standalone===true||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches);
const pushCapable=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
// The App Store version: the same site inside an iPhone app. Alerts come from Apple push, not web push.
const NATIVE=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const PN=NATIVE?(window.Capacitor.Plugins&&window.Capacitor.Plugins.PushNotifications)||(window.Capacitor.registerPlugin&&window.Capacitor.registerPlugin("PushNotifications")):null;
const APPLE="https://api.push.apple.com/3/device/";let appleTok="",appleWait=null;
async function nativeListen(){if(!PN||nativeListen.done)return;nativeListen.done=true;
  await PN.addListener("registration",async r=>{appleTok=String(r&&r.value||"");const w=appleWait;appleWait=null;const ok=appleTok?await saveApple():false;if(w)w(ok);else await refreshPush()});
  await PN.addListener("registrationError",e=>{const w=appleWait;appleWait=null;pushProblem("pushSubFail",(e&&e.error)||"");if(w)w(false)});
  await PN.addListener("pushNotificationActionPerformed",a=>{const u=a&&a.notification&&a.notification.data&&a.notification.data.url;if(typeof u==="string"&&u.startsWith(location.origin+"/"))location.href=u})}
async function saveApple(){if(!appleTok||!uid)return false;
  try{const r=await sb.rpc("save_push",{ep:APPLE+appleTok,key_p256dh:"apns",key_auth:"apns"});if(r.error){console.error(r.error);return false}}catch(e){console.error(e);return false}
  pushSaved=uid+"|"+APPLE+appleTok;return true}
const appleRegister=()=>new Promise(res=>{appleWait=res;PN.register().catch(e=>{appleWait=null;console.error(e);res(false)});setTimeout(()=>{if(appleWait===res){appleWait=null;res(false)}},15000)});
let pushState="hidden";
async function initPush(){
  if(NATIVE){await nativeListen();await refreshPush();return}
  if("serviceWorker" in navigator){try{await navigator.serviceWorker.register("sw.js")}catch(e){console.warn(e)}}
  if(!vapid){try{const r=await sb.functions.invoke("notify",{method:"GET"});vapid=r&&r.data&&r.data.vapid||null}catch(e){vapid=null}}
  await refreshPush();
}
// "On" means this phone's subscription is saved on the server for the person signed in now.
// Each time the app opens, it saves it again, so a phone that changed accounts, or whose save failed, gets fixed.
let pushSaved="";
async function savePush(sub){const j=sub.toJSON();if(!j||!j.endpoint||!j.keys)return false;
  try{const r=await sb.rpc("save_push",{ep:j.endpoint,key_p256dh:j.keys.p256dh,key_auth:j.keys.auth});if(r.error){console.error(r.error);return false}}catch(e){console.error(e);return false}
  ls.set(pushMark(),vapid);pushSaved=uid+"|"+j.endpoint;return true}
async function refreshPush(){
  if(NATIVE){if(!PN)pushState="hidden";else{let p="prompt";try{p=(await PN.checkPermissions()).receive}catch(e){}
      if(p==="denied")pushState="blocked";else if(p!=="granted")pushState="off";
      else if(appleTok&&pushSaved===uid+"|"+APPLE+appleTok)pushState="on";
      else pushState=(appleTok?await saveApple():await appleRegister())?"on":"fail"}
    renderPush();return}
  if(!vapid)pushState="hidden";
  else if(!pushCapable())pushState=isIOS()&&!standalone()?"ios":"no";
  else if(Notification.permission==="denied")pushState="blocked";
  else{let sub=null;try{const reg=await navigator.serviceWorker.ready;sub=await reg.pushManager.getSubscription()}catch(e){}
    if(!sub||Notification.permission!=="granted"||sameKey(sub)===false)pushState="off";
    else if(pushSaved===uid+"|"+sub.endpoint)pushState="on";
    else pushState=await savePush(sub)?"on":ls.get(pushMark(),"")===vapid?"fail":"off"}
  renderPush();
}
function renderPush(){
  const st=pushState;$("pushBox").hidden=st==="hidden";
  $("pushStatus").textContent=(pushErr&&st!=="on"?pushErr+" ":"")+(st==="on"?t("pushIsOn"):st==="fail"?t("pushFail"):st==="blocked"?t("pushBlocked"):st==="ios"?t("pushIos"):st==="no"?t("pushNo"):"");
  $("pushBtn").hidden=!(st==="off"||st==="fail");{const k=st==="fail"?"pushRetry":"pushOn";$("pushBtn").dataset.t=k;$("pushBtn").textContent=t(k);$("bannerOn").dataset.t=k;$("bannerOn").textContent=t(k)}
  $("pushTest").hidden=st!=="on";$("pushReset").hidden=!(st==="on"||st==="fail"||(st==="off"&&pushErr));
  $("pushBanner").hidden=!(st==="off"||st==="ios"||st==="fail")||ls.get("sl.pushLater."+uid,0)>Date.now()-7*864e5;
  $("bannerTxt").textContent=st==="ios"?t("pushIos"):st==="fail"?t("pushFail"):t("pushBanner");$("bannerOn").hidden=!(st==="off"||st==="fail");$("bannerCode").hidden=st!=="ios";$("pushCode").hidden=st!=="ios";
}
// A phone's notification setting counts only if it was saved for this account with the current keys.
const pushMark=()=>"sl.push."+uid;
function sameKey(sub){try{const k=sub.options&&sub.options.applicationServerKey;if(!k)return null;const a=new Uint8Array(k),b=b64ToBytes(vapid);return a.length===b.length&&a.every((x,i)=>x===b[i])}catch(e){return null}}
const b64ToBytes=s=>{const p="=".repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(b,c=>c.charCodeAt(0))};
// If turning on fails, say why on screen and tell the server, so it can be fixed without guessing.
let pushErr="";
function pushProblem(code,detail){pushErr=t(code)+(detail?" ("+detail+")":"");toast(pushErr);
  try{sb.functions.invoke("notify",{body:{kind:"diag",msg:(code+" "+(detail||"")+" | standalone="+standalone()+" perm="+(window.Notification?Notification.permission:"none")+" | "+navigator.userAgent).slice(0,400)}}).catch(()=>{})}catch(e){}}
async function enablePush(fresh){
  pushErr="";
  if(NATIVE){try{const p=(await PN.requestPermissions()).receive;
      if(p!=="granted"){pushProblem(p==="denied"?"pushDenied":"pushNoAnswer",p);await refreshPush();return}
      if(fresh===true)appleTok="";pushSaved="";
      if(appleTok?await saveApple():await appleRegister())toast(t("pushDone"));else pushProblem("pushSaveFail","")}
    catch(e){console.error(e);pushProblem("pushSubFail",(e&&e.message)||String(e))}
    await refreshPush();return}
  try{const perm=await Notification.requestPermission();
    if(perm!=="granted"){pushProblem(perm==="denied"?"pushDenied":"pushNoAnswer",perm);await refreshPush();return}
    const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
    if(sub&&(fresh===true||sameKey(sub)!==true)){try{await sub.unsubscribe()}catch(e){}sub=null}
    if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64ToBytes(vapid)});
    pushSaved="";if(await savePush(sub))toast(t("pushDone"));else pushProblem("pushSaveFail","")}
  catch(e){console.error(e);pushProblem("pushSubFail",((e&&e.name)||"")+" "+((e&&e.message)||String(e)))}
  await refreshPush();
}
async function testPush(){const b=$("pushTest");b.disabled=true;
  try{const r=await sb.functions.invoke("notify",{body:{kind:"test"}});if(r.error)throw r.error;toast(r.data&&r.data.phones>0?t("pushTestSent"):t("pushTestNone"))}catch(e){console.error(e);toast(t("failed"))}
  b.disabled=false}
document.addEventListener("click",async e=>{const b=e.target.closest("[data-delpk]");if(!b)return;if(!confirm(t("delPkQ")))return;
  const id=b.getAttribute("data-delpk");const r=await sb.from("packages").delete().eq("id",id);if(ok(r)){data.packages.delete(id);render();toast(t("pkRemoved"))}});
$("pushBtn").onclick=()=>enablePush(false);$("bannerOn").onclick=()=>enablePush(false);$("pushTest").onclick=testPush;$("pushReset").onclick=()=>enablePush(true);
$("bannerLater").onclick=()=>{ls.set("sl.pushLater."+uid,Date.now());renderPush()};

async function setPicked(id,on){const part=on?{picked_up_at:new Date().toISOString(),picked_up_by:uid}:{picked_up_at:null,picked_up_by:null};const r=await sb.from("packages").update(part).eq("id",id).select().single();if(ok(r)){data.packages.set(id,r.data);render();return true}return false}
async function removeNotice(id){const copy={...data.notices.get(id)};const r=await sb.from("notices").delete().eq("id",id);if(!ok(r))return;data.notices.delete(id);render();toast(t("removed"),async()=>{const r2=await sb.from("notices").insert(copy).select().single();if(ok(r2)){data.notices.set(r2.data.id,r2.data);render()}})}
async function memberAct(userId,act,val){const q=sb.from("members");const r=act==="delete"?await q.delete().eq("user_id",userId).eq("building_id",me.building_id):await q.update(act==="approve"?{approved:true}:{role:val}).eq("user_id",userId).eq("building_id",me.building_id);if(ok(r)){await loadMembers();render();if(act==="approve")$("mbMsg").textContent=t("approved")}}

/* ---------- screen ---------- */
function texts(){document.documentElement.lang=lang;document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));document.querySelectorAll("[data-alt]").forEach(e=>e.alt=t(e.dataset.alt));
  for(const b of[$("langBtn"),$("langBtn2")]){b.textContent=t("lang");b.setAttribute("aria-label",t("langName"))}}
function myAlerts(){const out=[];if(me.role==="tenant")for(const[id,p]of data.packages)if(!p.picked_up_at&&p.unit===me.unit&&p.logged_by!==uid&&!seen.pk.includes(id))out.push({at:ms(p.logged_at),txt:t("alertPk",{spot:spotT(p.spot),t:ago(p.logged_at)})});
  for(const n of data.notices.values())if(ms(n.posted_at)>seen.nb&&n.posted_by!==uid)out.push({at:ms(n.posted_at),txt:t("alertNb",{x:n.title})});
  if(!isStaff())for(const x of data.messages.values())if(ms(x.sent_at)>seen.msg&&x.sent_by!==uid)out.push({at:ms(x.sent_at),txt:t("alertMsg",{x:x.title})});moreAlerts(out);return out.sort((a,b)=>b.at-a.at)}
const shown=new Set();
function parcelCard(id,p){const isNew=!shown.has(id);shown.add(id);return`<article class="parcel${isNew?" new":""}"><div class="label"><b>${esc(cname(p.carrier))}</b><span>${esc(t(p.size))}${p.name_on_label?" · "+esc(p.name_on_label):""}</span></div><div class="meta"><strong>${esc(spotT(p.spot))}</strong>${me.role!=="tenant"?" · "+esc(t("unitN",{u:p.unit})):""}<br>${esc(ago(p.logged_at))} · ${esc(t("by",{w:pkWho(p)}))}${p.note?"<br>"+esc(p.note):""}${p.photo_path?`<br><img class="rpimg pkimg" data-photo="${esc(p.photo_path)}" alt="${esc(t("pkPhoto"))}">`:""}${isStaff()||p.logged_by===uid?` <button class="linkbtn" type="button" data-delpk="${esc(id)}">${esc(t("delPk"))}</button>`:""}</div><button class="btn" type="button" data-pick="${esc(id)}">${esc(me.role==="tenant"?t("markPicked"):t("markPickedOther"))}</button></article>`}
/* ---------- sounds ---------- */
const bootAt=Date.now();let lastChime=0,actx=null;
const soundOn=()=>ls.get("sl.sound",true)!==false;
function audio(){try{if(!actx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;actx=new C()}if(actx.state==="suspended")actx.resume().catch(()=>{});return actx}catch(e){return null}}
["pointerdown","keydown"].forEach(ev=>document.addEventListener(ev,()=>{if(soundOn())audio()},{passive:true}));
function chime(urgent){if(!soundOn()||document.hidden)return;const c=audio();if(!c||c.state!=="running")return;
  const notes=urgent?[[660,0],[880,.18],[660,.36],[880,.54]]:[[880,0],[1318.5,.12]],peak=urgent?.16:.06,len=urgent?.22:.45;
  for(const[f,at]of notes){const o=c.createOscillator(),g=c.createGain(),t0=c.currentTime+at;o.type=urgent?"triangle":"sine";o.frequency.value=f;
    g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(peak,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+len);o.connect(g).connect(c.destination);o.start(t0);o.stop(t0+len+.05)}}
function chimeCheck(al){const newest=al.reduce((m,x)=>Math.max(m,x.at||0),0);if(newest>Math.max(lastChime,bootAt)){lastChime=newest;chime(false)}}
function render(){
  if(!me||!building)return;texts();
  $("bname").textContent=building.name;
  $("whoBtn").textContent=me.role==="tenant"?t("unitN",{u:me.unit}):t(me.role==="staff"?"staff":"mgmt");
  const waiting=[...data.packages].filter(([,p])=>!p.picked_up_at).sort((a,b)=>ms(b[1].logged_at)-ms(a[1].logged_at));
  const mine=me.role==="tenant"?waiting.filter(([,p])=>p.unit===me.unit):waiting.slice(0,4);
  $("forYouH").textContent=me.role==="tenant"?t("forYou",{u:me.unit}):t("forStaff");
  $("mine").innerHTML=mine.length?mine.map(([id,p])=>parcelCard(id,p)).join(""):`<p class="empty">${esc(me.role==="tenant"?t("noneForYou",{u:me.unit}):t("noneLobby"))}</p>`;
  $("mine").querySelectorAll("img[data-photo]").forEach(img=>photoUrl(img.dataset.photo,img));
  const q=normUnit($("find").value),lob=waiting.filter(([,p])=>!q||p.unit.startsWith(q)).sort((a,b)=>a[1].unit.localeCompare(b[1].unit,undefined,{numeric:true}));
  $("lobby").innerHTML=lob.length?lob.map(([id,p])=>{const can=isStaff()||p.unit===me.unit;return`<li><span class="unit">${esc(p.unit)}</span><div><strong>${esc(cname(p.carrier))}</strong>, ${esc(t(p.size).toLowerCase())}<div class="sub">${esc(spotT(p.spot))} · ${esc(ago(p.logged_at))} · ${esc(t("by",{w:pkWho(p)}))}${isStaff()||p.logged_by===uid?` · <button class="linkbtn" type="button" data-delpk="${esc(id)}">${esc(t("delPk"))}</button>`:""}</div></div>${can?`<button class="btn ghost" type="button" data-pick="${esc(id)}">${esc(t("markPickedOther"))}</button>`:"<span></span>"}</li>`}).join(""):`<li class="sub" style="display:block">${esc(t(q?"noMatch":"noneLobby"))}</li>`;
  const week=Date.now()-7*864e5,done=[...data.packages].filter(([,p])=>p.picked_up_at&&ms(p.picked_up_at)>week).sort((a,b)=>ms(b[1].picked_up_at)-ms(a[1].picked_up_at));
  $("done").innerHTML=done.length?done.map(([,p])=>`<li><span class="unit">${esc(p.unit)}</span><div><strong>${esc(cname(p.carrier))}</strong><div class="sub">${esc(t("pickedBy",{t:ago(p.picked_up_at)}))}</div></div><span></span></li>`).join(""):`<li class="sub" style="display:block">${esc(t("noneDone"))}</li>`;
  $("pkHint").hidden=isStaff();
  $("cntPk").textContent=waiting.length?"("+waiting.length+")":"";
  const td=today(),all=[...data.notices].sort((a,b)=>(b[1].pinned-a[1].pinned)||(ms(b[1].posted_at)-ms(a[1].posted_at)));
  const live=all.filter(([,n])=>!(n.ends_on&&n.ends_on<td)),past=all.filter(([,n])=>n.ends_on&&n.ends_on<td),vis=live.filter(([,n])=>cat==="all"||n.category===cat);
  $("cats").innerHTML=["all",...CATS].map(c=>`<button type="button" data-cat="${c}" aria-pressed="${c===cat}">${esc(t(c))}</button>`).join("");
  const slip=([id,n])=>{const canDel=me.role==="mgmt"||n.posted_by===uid;const dr=n.starts_on&&n.ends_on?t("dateRange",{a:dfmt(n.starts_on),b:dfmt(n.ends_on)}):n.starts_on?t("dateFrom",{a:dfmt(n.starts_on)}):n.ends_on?t("dateUntil",{a:dfmt(n.ends_on)}):"";return`<article class="slip${n.pinned?" pinned":""}${n.urgent?" urgent":""}">${n.urgent?`<span class="tag urgtag">${esc(t("urgent"))}</span>`:""}<span class="tag">${esc(t(n.category))}</span>${n.pinned?`<span class="tag" style="color:var(--brick)">${esc(t("pinned"))}</span>`:""}<h3>${esc(n.title)}</h3>${n.body?`<p>${esc(n.body)}</p>`:""}${dr?`<p class="dates">${esc(dr)}</p>`:""}<div class="foot"><span class="sub">${esc(who(n.posted_by))} · ${esc(ago(n.posted_at))}</span>${canDel?`<button class="linkbtn" type="button" data-del="${esc(id)}">${esc(t("remove"))}</button>`:""}</div></article>`};
  $("board").innerHTML=vis.length?vis.map(slip).join(""):`<p class="empty">${esc(t("noNotices"))}</p>`;
  $("past").innerHTML=past.length?past.map(slip).join(""):`<p class="sub">${esc(t("noNotices"))}</p>`;
  $("cntNb").textContent=live.length?"("+live.length+")":"";
  $("pinWrap").hidden=me.role!=="mgmt";$("tabMb").hidden=me.role!=="mgmt";
  if(me.role==="mgmt"){const ms_=[...data.members.values()],pend=ms_.filter(m=>!m.approved),appr=ms_.filter(m=>m.approved).sort((a,b)=>a.unit.localeCompare(b.unit,undefined,{numeric:true}));
    $("cntMb").textContent=pend.length?"("+pend.length+")":"";
    $("pending").innerHTML=pend.length?pend.map(m=>`<li><span class="unit">${esc(m.unit)}</span><div><strong>${esc(m.display_name||t("neighbour"))}</strong><div class="sub">${esc(ago(m.joined_at))}</div></div><div class="row"><button class="btn" type="button" data-approve="${esc(m.user_id)}">${esc(t("approve"))}</button><button class="btn ghost" type="button" data-decline="${esc(m.user_id)}">${esc(t("decline"))}</button></div></li>`).join(""):`<li class="sub" style="display:block">${esc(t("nonePending"))}</li>`;
    $("memberList").innerHTML=appr.map(m=>`<li><span class="unit">${esc(m.unit)}</span><div><strong>${esc(m.display_name||t("neighbour"))}</strong></div>${m.user_id===uid?`<span class="sub">${esc(t(m.role))}</span>`:`<div class="row"><select data-role="${esc(m.user_id)}" aria-label="${esc(t("roleL"))}">${ROLES.map(r=>`<option value="${r}"${r===m.role?" selected":""}>${esc(t(r))}</option>`).join("")}</select><button class="linkbtn" type="button" data-rmmember="${esc(m.user_id)}" aria-label="${esc(t("rmMemberL",{u:m.unit}))}">${esc(t("remove"))}</button></div>`}</li>`).join("");
    $("joinCodeShow").textContent=building.join_code;$("linkShow").textContent=joinLink(building.join_code)}
  $("tabMsg").hidden=!msgsReady;
  if(msgsReady){const list=[...data.messages.values()].sort((a,b)=>ms(b.sent_at)-ms(a.sent_at));
    const card=x=>`<article class="slip"><span class="tag">${esc(isStaff()?t("toUnit",{u:x.unit}):t("fromW",{w:who(x.sent_by)}))}</span><h3>${esc(x.title)}</h3>${x.body?`<p>${esc(x.body)}</p>`:""}<div class="foot"><span class="sub">${esc(ago(x.sent_at))}</span>${me.role==="mgmt"||(me.role==="staff"&&x.sent_by===uid)?`<button class="linkbtn" type="button" data-delmsg="${esc(x.id)}">${esc(t("remove"))}</button>`:""}</div></article>`;
    $("msgH").textContent=isStaff()?t("sentH"):t("msgsFor",{u:me.unit});
    $("msgList").innerHTML=list.length?list.map(card).join(""):`<p class="empty">${esc(t(isStaff()?"noSent":"noMsgs"))}</p>`;
    $("msgForm").hidden=!isStaff();
    const unread=list.filter(x=>x.sent_by!==uid&&!isStaff()&&ms(x.sent_at)>seen.msg).length;$("cntMsg").textContent=unread?"("+unread+")":""}
  moreRender();ldRender();
  const al=myAlerts();$("badge").hidden=!al.length;$("badge").textContent=al.length;chimeCheck(al);
  if(!$("bellSheet").hidden)$("alertList").innerHTML=al.length?al.map(a=>`<li>${esc(a.txt)}</li>`).join(""):`<li class="sub">${esc(t("noAlerts"))}</li>`;
}
function fillSelects(){const opt=(el,arr)=>{const v=el.value;el.innerHTML=arr.map(x=>`<option value="${x}">${esc(el.id==="pkSpot"?spotT(x):t(x))}</option>`).join("");if(v)el.value=v};opt($("pkSize"),SIZES);opt($("pkSpot"),SPOTS);opt($("nbCat"),CATS);if(!$("pkSize").value)$("pkSize").value="medium";
  $("pkCarrier").innerHTML=CARRIERS.map(c=>`<button type="button" data-car="${c}" aria-pressed="${c===carrier}">${esc(cname(c))}</button>`).join("");fillMore()}
function route(){const h=location.hash,st=me&&isStaff(),v=h==="#noticeboard"?"vNb":h==="#messages"&&msgsReady?"vMsg":(h==="#members"&&me&&me.role==="mgmt")?"vMb":h==="#repairs"&&more.ready.rp?"vRp":h==="#laundry"&&more.ready.ld?"vLd":h==="#jobs"&&more.ready.jobs&&st?"vJobs":h==="#info"&&more.ready.info?"vInfo":"vPk";
  ["vPk","vNb","vMsg","vMb","vRp","vLd","vJobs","vInfo"].forEach(x=>$(x).hidden=x!==v);
  [["tabPk","vPk"],["tabNb","vNb"],["tabMsg","vMsg"],["tabMb","vMb"],["tabRp","vRp"],["tabLd","vLd"],["tabJobs","vJobs"],["tabInfo","vInfo"]].forEach(([a,b])=>$(a).setAttribute("aria-current",v===b?"page":"false"));
  if(v==="vMsg"&&me&&!isStaff()&&loaded){seen.msg=Date.now();seen.en=Date.now();ls.set("lobby.seen."+uid,seen);setTimeout(render,0)}
  if(v==="vRp"&&me&&loaded){seen.rp=Date.now();ls.set("lobby.seen."+uid,seen);setTimeout(render,0)}
  if(v==="vLd"&&me&&loaded)ldSoon(0)}
window.addEventListener("hashchange",route);

const flipLang=()=>{lang=lang==="fr"?"en":"fr";ls.set("lobby.lang",lang);texts();if(loaded){fillSelects();render()}};
$("langBtn").onclick=flipLang;$("langBtn2").onclick=flipLang;
$("find").addEventListener("input",render);
document.addEventListener("click",async e=>{
  const pk=e.target.closest("[data-pick]");if(pk){const id=pk.dataset.pick;if(await setPicked(id,true))toast(t("markedPicked"),()=>setPicked(id,false));return}
  const dl=e.target.closest("[data-del]");if(dl){removeNotice(dl.dataset.del);return}
  const dm=e.target.closest("[data-delmsg]");if(dm){removeMessage(dm.dataset.delmsg);return}
  const c=e.target.closest("[data-cat]");if(c){cat=c.dataset.cat;render();return}
  const car=e.target.closest("[data-car]");if(car){carrier=car.dataset.car;document.querySelectorAll("[data-car]").forEach(b=>b.setAttribute("aria-pressed",b===car));return}
  const ap=e.target.closest("[data-approve]");if(ap){memberAct(ap.dataset.approve,"approve");return}
  const dc=e.target.closest("[data-decline]");if(dc){memberAct(dc.dataset.decline,"delete");return}
  const rm=e.target.closest("[data-rmmember]");if(rm){const id=rm.dataset.rmmember,m=data.members.get(id);if(!m||id===uid)return;if(!confirm(t("rmMemberQ",{u:m.unit,n:m.display_name||t("neighbour")})))return;await memberAct(id,"delete");$("mbMsg").textContent=t("rmMemberDone",{u:m.unit});return}
});
document.addEventListener("change",e=>{const r=e.target.closest("select[data-role]");if(r)memberAct(r.dataset.role,"role",r.value)});
$("copyInvite").onclick=()=>{const txt=t("invite",{l:joinLink(building.join_code),c:building.join_code});const done=()=>$("mbMsg").textContent=t("copied");try{navigator.clipboard.writeText(txt).then(done,()=>{$("mbMsg").textContent=txt})}catch(err){$("mbMsg").textContent=txt}};
$("whoBtn").onclick=()=>{$("whoH").textContent=$("whoBtn").textContent;$("whoInfo").textContent=isAnon?t("anonInfo"):t("whoInfo",{e:email});$("keepBox").hidden=!(isAnon&&CFG.google)||NATIVE;renderPush();$("soundChk").checked=soundOn();$("fireChk").checked=fireOn();$("whoSheet").hidden=false;$("whoDone").focus()};
$("soundChk").onchange=e=>{ls.set("sl.sound",e.target.checked);if(e.target.checked){audio();setTimeout(()=>chime(false),60)}};
$("whoDone").onclick=()=>{$("whoSheet").hidden=true;$("whoBtn").focus()};
$("bellBtn").onclick=()=>{$("bellSheet").hidden=false;render();$("bellDone").focus()};
$("bellDone").onclick=()=>{seen={...seen,nb:Date.now(),msg:Date.now(),rp:Date.now(),en:Date.now(),pk:[...data.packages].filter(([,p])=>!p.picked_up_at&&p.unit===me.unit).map(([id])=>id)};ls.set("lobby.seen."+uid,seen);$("bellSheet").hidden=true;render();$("bellBtn").focus()};
document.querySelectorAll(".sheet").forEach(s=>s.addEventListener("click",e=>{if(e.target===s)s.hidden=true}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".sheet").forEach(s=>s.hidden=true)});
setInterval(()=>{if(loaded&&!document.hidden&&!document.activeElement?.closest("form"))render()},60000);

texts();

/* ---------- phase 2: repairs, entry notices, jobs, urgent alerts, building info ---------- */
// Each part turns on by itself once database update 5 has run; until then its tab stays hidden.
Object.assign(T.en,{soundH:"Sound",soundL:"Play a light sound for new alerts while the app is open",rmMemberL:"Remove unit {u}",rmMemberQ:"Remove unit {u} ({n}) from SmartLogement?\n\nThey stop getting alerts right away and would have to join again to get back in.",rmMemberDone:"Unit {u} was removed.",bldAlt:"The front of our building at 1425 Rue Beaubien Est",tabRp:"Repairs",tabInfo:"Info",tabJobs:"Jobs",
  rpMine:"Repairs for unit {u}",rpAll:"Repair requests",rpOpen:"Open",rpDone:"Done",rpNone:"No repair requests here.",rpNew:"Report a repair",rpNote:"Management and the concierge get a notification. You get one each time the status changes.",rpWhat:"What needs fixing?",rpPhoto:"Photo",rpSend:"Send the request",rpSent:"Sent. Management and the concierge are notified.",rpPhotoFail:"That photo didn't upload. Try another photo, or send without one.",rpWhen:"When",rpNoteU:"Note to the unit",rpSave:"Save and notify the unit",rpSaved:"Saved. The unit is notified.",rpBy:"Reported by {w}",rpRemoved:"Repair request removed.",rpDelQ:"Remove this repair request? Only do this if it was sent by mistake.",
  rpUrgentL:"Urgent: water leak, flooding, fire or smoke, gas smell",rpUrgentTag:"Urgent",rpAck:"Acknowledge",rpAcked:"Acknowledged. Unit {u} can see it was seen.",rpSeen:"Seen by {w} · {t}",rpNotSeen:"Not seen yet",rpEsc:"Sent to management · {t}",st_new:"New",st_received:"Received",st_scheduled:"Scheduled",st_fixed:"Fixed",st_cancelled:"Closed",statusL:"Status",
  alertRpNew:"New repair request from unit {u}: {x}",alertRp:"Repair update: {x} is {s}",
  enH:"Entry notices",enNewH:"Entry notice for one unit",enNote:"Tell a unit when someone needs to come in. They can answer OK or ask for another time.",enDate:"Day",enFrom:"From",enTo:"To",enReason:"Why",enSend:"Send the entry notice",enSent:"Sent to unit {u}.",enOk:"OK",enOther:"Ask for another time",enOtherPh:"Which times work for you?",enAnsSend:"Send",enAnsOk:"You said OK.",enAnsOther:"You asked for another time: {x}",enStOk:"Unit {u} said OK",enStOther:"Unit {u} asks for another time: {x}",enStWait:"No answer yet",enErrTime:"Pick a day and a start time.",enErrEnd:"The end time is before the start time.",enErrReason:"Say why someone is coming in.",alertEn:"Entry notice: {x}",alertEnAns:"Unit {u} answered an entry notice",enRemoved:"Entry notice removed.",
  jobsH:"Maintenance jobs",jobsDone:"Finished one-time jobs",jobNew:"Add a job",jobWhat:"Job",jobDue:"Next due",jobRep:"Repeats",jobFor:"Remind",jobAdd:"Add the job",jobAdded:"Job added.",jobRemNote:"Reminders go out around 8 AM on the day a job is due, and every morning until it's marked done.",jobNoneDue:"No jobs yet. Add smoke detector checks, filter changes or snow removal.",jobDoneBtn:"Done",jobMarked:"Marked done.",jobLate:"Late",jobToday:"Today",jobSoon:"Next",jobDueOn:"Due {d}",jobLast:"last done {t}",jobErr:"Add a job and its next date.",jobRemoved:"Job removed.",jobDelQ:"Remove this job?",
  rep_:"Doesn't repeat",rep_1week:"Every week",rep_1month:"Every month",rep_3month:"Every 3 months",rep_6month:"Every 6 months",rep_1year:"Every year",
  for_both:"Concierge and management",for_staff:"Concierge",for_mgmt:"Management",alertJobs:"{n} maintenance job(s) due",
  urgentBtn:"Urgent",urgH:"Send an urgent alert",urgNote:"It goes to every phone in the building right away. If the fire alarm is ringing, everyone follows the building's fire procedure. This app never replaces the alarm.",urgOwn:"Or write your own",urgSend:"Send to everyone",urgSent:"Urgent alert sent to everyone.",urgQ:"Send this to everyone now?",cancel:"Cancel",urgent:"Urgent",dismiss:"Hide",
  tabInfoH:"Building info",infoEdit:"Edit this page",infoNote:"Lines that start with # become headings. Phone numbers become buttons you can tap to call.",infoEn:"English",infoFr:"French",saveBtn:"Save",infoSaved:"Saved.",infoUpd:"Updated {t}",infoEmpty:"Management hasn't added anything yet.",call:"Call"});
Object.assign(T.fr,{soundH:"Son",soundL:"Jouer un son léger pour les nouvelles alertes quand l'application est ouverte",rmMemberL:"Retirer le logement {u}",rmMemberQ:"Retirer le logement {u} ({n}) de SmartLogement?\n\nCette personne ne reçoit plus d'alertes tout de suite et devra se joindre de nouveau pour revenir.",rmMemberDone:"Le logement {u} a été retiré.",bldAlt:"La façade de notre immeuble au 1425, rue Beaubien Est",tabRp:"Réparations",tabInfo:"Infos",tabJobs:"Entretien",
  rpMine:"Réparations pour le logement {u}",rpAll:"Demandes de réparation",rpOpen:"En cours",rpDone:"Terminées",rpNone:"Aucune demande de réparation ici.",rpNew:"Demander une réparation",rpNote:"La gestion et le concierge reçoivent une notification. Vous en recevez une à chaque changement.",rpWhat:"Qu'est-ce qui doit être réparé?",rpPhoto:"Photo",rpSend:"Envoyer la demande",rpSent:"Envoyé. La gestion et le concierge sont avisés.",rpPhotoFail:"La photo n'a pas été envoyée. Essayez une autre photo, ou envoyez sans photo.",rpWhen:"Quand",rpNoteU:"Note pour le logement",rpSave:"Enregistrer et aviser le logement",rpSaved:"Enregistré. Le logement est avisé.",rpBy:"Demandé par {w}",rpRemoved:"Demande retirée.",rpDelQ:"Retirer cette demande? Faites-le seulement si elle a été envoyée par erreur.",
  rpUrgentL:"Urgent : fuite d'eau, inondation, feu ou fumée, odeur de gaz",rpUrgentTag:"Urgent",rpAck:"Confirmer la réception",rpAcked:"Confirmé. Le logement {u} voit que sa demande a été vue.",rpSeen:"Vue par {w} · {t}",rpNotSeen:"Pas encore vue",rpEsc:"Transmise à la gestion · {t}",st_new:"Nouvelle",st_received:"Reçue",st_scheduled:"Prévue",st_fixed:"Réparée",st_cancelled:"Fermée",statusL:"Statut",
  alertRpNew:"Nouvelle demande de réparation du logement {u} : {x}",alertRp:"Réparation : {x} est {s}",
  enH:"Avis d'entrée",enNewH:"Avis d'entrée pour un logement",enNote:"Avisez un logement quand quelqu'un doit entrer. On peut répondre OK ou demander un autre moment.",enDate:"Jour",enFrom:"De",enTo:"À",enReason:"Pourquoi",enSend:"Envoyer l'avis d'entrée",enSent:"Envoyé au logement {u}.",enOk:"OK",enOther:"Demander un autre moment",enOtherPh:"Quels moments vous conviennent?",enAnsSend:"Envoyer",enAnsOk:"Vous avez dit OK.",enAnsOther:"Vous avez demandé un autre moment : {x}",enStOk:"Le logement {u} a dit OK",enStOther:"Le logement {u} demande un autre moment : {x}",enStWait:"Pas encore de réponse",enErrTime:"Choisissez un jour et une heure de début.",enErrEnd:"L'heure de fin est avant l'heure de début.",enErrReason:"Dites pourquoi quelqu'un doit entrer.",alertEn:"Avis d'entrée : {x}",alertEnAns:"Le logement {u} a répondu à un avis d'entrée",enRemoved:"Avis d'entrée retiré.",
  jobsH:"Tâches d'entretien",jobsDone:"Tâches uniques terminées",jobNew:"Ajouter une tâche",jobWhat:"Tâche",jobDue:"Prochaine date",jobRep:"Répétition",jobFor:"Rappel à",jobAdd:"Ajouter la tâche",jobAdded:"Tâche ajoutée.",jobRemNote:"Les rappels partent vers 8 h le jour où une tâche est due, puis chaque matin jusqu'à ce qu'elle soit faite.",jobNoneDue:"Aucune tâche. Ajoutez la vérification des détecteurs de fumée, le changement des filtres ou le déneigement.",jobDoneBtn:"Fait",jobMarked:"Marqué comme fait.",jobLate:"En retard",jobToday:"Aujourd'hui",jobSoon:"À venir",jobDueOn:"Due le {d}",jobLast:"faite {t}",jobErr:"Ajoutez une tâche et sa prochaine date.",jobRemoved:"Tâche retirée.",jobDelQ:"Retirer cette tâche?",
  rep_:"Une seule fois",rep_1week:"Chaque semaine",rep_1month:"Chaque mois",rep_3month:"Tous les 3 mois",rep_6month:"Tous les 6 mois",rep_1year:"Chaque année",
  for_both:"Concierge et gestion",for_staff:"Concierge",for_mgmt:"Gestion",alertJobs:"{n} tâche(s) d'entretien à faire",
  urgentBtn:"Urgence",urgH:"Envoyer une alerte urgente",urgNote:"Elle arrive tout de suite sur tous les téléphones de l'immeuble. Si l'alarme incendie sonne, tout le monde suit la procédure incendie de l'immeuble. Cette application ne remplace jamais l'alarme.",urgOwn:"Ou écrivez la vôtre",urgSend:"Envoyer à tout le monde",urgSent:"Alerte urgente envoyée à tout le monde.",urgQ:"Envoyer ceci à tout le monde maintenant?",cancel:"Annuler",urgent:"Urgent",dismiss:"Masquer",
  tabInfoH:"Infos sur l'immeuble",infoEdit:"Modifier cette page",infoNote:"Les lignes qui commencent par # deviennent des titres. Les numéros de téléphone deviennent des boutons pour appeler.",infoEn:"Anglais",infoFr:"Français",saveBtn:"Enregistrer",infoSaved:"Enregistré.",infoUpd:"Mis à jour {t}",infoEmpty:"La gestion n'a encore rien ajouté.",call:"Appeler"});

// Ready-made urgent alerts, in both languages, so the concierge can send one in two taps.
const URG=[
  {k:"clear",title:"Fire alarm: all clear · Alarme incendie : fin de l'alerte",body:"It was a false alarm. You can go back inside.\nC'était une fausse alarme. Vous pouvez rentrer.",en:"Fire alarm: all clear (false alarm)",fr:"Alarme incendie : fin de l'alerte (fausse alarme)"},
  {k:"test",title:"Fire alarm test · Test de l'alarme incendie",body:"This is a planned test of the fire alarm.\nCeci est un test prévu de l'alarme incendie.",en:"Fire alarm: planned test",fr:"Alarme incendie : test prévu"},
  {k:"check",title:"Fire alarm: firefighters checking · Pompiers sur place",body:"Follow the building's fire procedure. Wait for the all clear before going back in.\nSuivez la procédure incendie de l'immeuble. Attendez la fin de l'alerte avant de rentrer.",en:"Fire alarm: firefighters are checking",fr:"Alarme incendie : les pompiers vérifient"},
  {k:"water",title:"Water shut off · Eau coupée",body:"The water is off for repairs. We'll send an update when it's back.\nL'eau est coupée pour des réparations. Nous vous aviserons quand elle sera rétablie.",en:"Water shut off",fr:"Eau coupée"},
  {k:"power",title:"Power cut · Panne de courant",body:"There's a power cut in the building. We'll send an update when it's back.\nIl y a une panne de courant dans l'immeuble. Nous vous aviserons quand il sera rétabli.",en:"Power cut",fr:"Panne de courant"},
  {k:"normal",title:"Back to normal · Retour à la normale",body:"Everything is working again. Thank you for your patience.\nTout fonctionne de nouveau. Merci de votre patience."}
];
Object.assign(T.en,{rep_days:"On set days of the week",jobDays:"On these days",jobHour:"Reminder at",jobBefore:"On",bef_0:"The day it's due",bef_1:"The day before",
  jobDaysErr:"Pick at least one day.",jobEvery:"Every {d}",jobRemAt:"reminder {h}",jobRemBefore:"reminder {h} the day before",
  jobBins:"Garbage bins? Fill this in for me",binsTitle:"Take the garbage bins out",binsDetails:"Bring them back in after the pickup.",binsPick:"Now pick the pickup days.",
  jobRemNote2:"Each job reminds at the time you pick, on the day or the evening before. Jobs on set days remind once and move to the next day; other jobs remind every day until marked done."});
Object.assign(T.fr,{rep_days:"Certains jours de la semaine",jobDays:"Ces jours-là",jobHour:"Rappel à",jobBefore:"Le",bef_0:"Jour même",bef_1:"La veille",
  jobDaysErr:"Choisissez au moins un jour.",jobEvery:"Chaque {d}",jobRemAt:"rappel {h}",jobRemBefore:"rappel la veille à {h}",
  jobBins:"Les poubelles? Remplir pour moi",binsTitle:"Sortir les bacs à ordures",binsDetails:"Les rentrer après la collecte.",binsPick:"Choisissez maintenant les jours de collecte.",
  jobRemNote2:"Chaque tâche envoie un rappel à l'heure choisie, le jour même ou la veille. Les tâches à jours fixes rappellent une fois puis passent au jour suivant; les autres rappellent chaque jour jusqu'à ce qu'elles soient faites."});
const REPS=["","days","1week","1month","3month","6month","1year"],FORS=["both","staff","mgmt"],RP_OPEN=["new","received","scheduled"];
const more={repairs:new Map(),entries:new Map(),jobs:new Map(),info:null,ready:{rp:false,en:false,jobs:false,info:false,urg:false,jobs2:false},photos:new Map(),rpTab:"open",urgSeen:new Set(),urgHideAt:ls.get("sl.urgHideAt",0)};
function moreClear(){more.repairs.clear();more.entries.clear();more.jobs.clear();more.info=null;more.ready={rp:false,en:false,jobs:false,info:false,urg:false,jobs2:false};more.urgSeen.clear()}
async function moreLoad(bid){
  const since=new Date(Date.now()-60*864e5).toISOString(),staff=isStaff();
  const [rp,en,jb,inf,urg,jb2]=await Promise.all([
    sb.from("repairs").select("*").eq("building_id",bid).or("status.in.(new,received,scheduled),updated_at.gt."+since).order("created_at",{ascending:false}).limit(300),
    sb.from("entry_notices").select("*").eq("building_id",bid).order("starts_at",{ascending:false}).limit(200),
    staff?sb.from("jobs").select("*").eq("building_id",bid).order("next_due",{ascending:true}).limit(300):Promise.resolve({data:[],error:{message:"not staff"}}),
    sb.from("building_info").select("*").eq("building_id",bid).limit(1),
    sb.from("notices").select("id,urgent").eq("building_id",bid).limit(1),
    // Weekday jobs and reminder times need database update 10.
    staff?sb.from("jobs").select("id,weekdays,remind_hour,remind_days_before").eq("building_id",bid).limit(1):Promise.resolve({error:{message:"not staff"}})]);
  more.ready={rp:!rp.error,en:!en.error,jobs:!jb.error,info:!inf.error,urg:!urg.error,jobs2:!jb2.error};
  more.repairs=new Map((rp.data||[]).map(x=>[x.id,x]));more.entries=new Map((en.data||[]).map(x=>[x.id,x]));more.jobs=new Map((jb.data||[]).map(x=>[x.id,x]));
  more.info=inf.data&&inf.data[0]||null;
  for(const n of data.notices.values())if(n.urgent)more.urgSeen.add(n.id);
  if(seen.rp==null||seen.en==null){if(seen.rp==null)seen.rp=Date.now();if(seen.en==null)seen.en=Date.now();ls.set("lobby.seen."+uid,seen)}
  if(more.info&&me.role==="mgmt"){$("infoEn").value=more.info.body_en;$("infoFr").value=more.info.body_fr}
  await ldLoad(bid);
}
function moreRealtime(ch,bid){
  const f="building_id=eq."+bid;
  const up=(map,col,ts)=>pl=>{if(pl.eventType==="DELETE")map.delete(pl.old.id);else{map.set(pl.new.id,pl.new)}render()};
  if(more.ready.rp)ch.on("postgres_changes",{event:"*",schema:"public",table:"repairs",filter:f},pl=>{up(more.repairs)(pl);ldSoon()});
  if(more.ready.en)ch.on("postgres_changes",{event:"*",schema:"public",table:"entry_notices",filter:f},up(more.entries));
  if(more.ready.jobs)ch.on("postgres_changes",{event:"*",schema:"public",table:"jobs",filter:f},up(more.jobs));
  if(more.ready.info)ch.on("postgres_changes",{event:"*",schema:"public",table:"building_info",filter:f},pl=>{if(pl.eventType!=="DELETE"){more.info=pl.new;if(me.role==="mgmt"&&document.activeElement!==$("infoEn")&&document.activeElement!==$("infoFr")){$("infoEn").value=pl.new.body_en;$("infoFr").value=pl.new.body_fr}}render()});
}
const DOW=[1,2,3,4,5,6,0],dowName=(d,w)=>new Date(Date.UTC(2026,0,4+d)).toLocaleDateString(loc(),{weekday:w||"short",timeZone:"UTC"});
const hourName=h=>new Date(2000,0,1,h).toLocaleTimeString(loc(),{hour:"numeric",minute:"2-digit"});
// First date on or after the given day (YYYY-MM-DD) that falls on one of the weekdays.
const onWeekday=(d,days)=>{for(let i=0;i<7;i++){const x=new Date(Date.parse(d+"T12:00:00Z")+i*864e5);if(days.includes(x.getUTCDay()))return x.toISOString().slice(0,10)}return d};
const remLabel=j=>j.remind_hour==null?"":t(j.remind_days_before?"jobRemBefore":"jobRemAt",{h:hourName(j.remind_hour)});
const repLabel=j=>{if(j.weekdays&&j.weekdays.length)return t("jobEvery",{d:DOW.filter(d=>j.weekdays.includes(d)).map(d=>dowName(d)).join(", ")});if(!j.repeat_every)return t("rep_");const k="rep_"+j.repeat_every+j.repeat_unit;return T[lang][k]||T.en[k]||(j.repeat_every+" × "+j.repeat_unit)};
const todayD=()=>new Date().toLocaleDateString("en-CA",{timeZone:"America/Toronto"});
const busyIn=id=>{const a=document.activeElement;return a&&a!==document.body&&$(id).contains(a)};
const tfmt=x=>new Date(x).toLocaleString(loc(),{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
const tonly=x=>new Date(x).toLocaleTimeString(loc(),{hour:"numeric",minute:"2-digit"});
const enWhen=e=>tfmt(e.starts_at)+(e.ends_at?" – "+tonly(e.ends_at):"");
function moreAlerts(out){
  if(more.ready.rp)for(const r of more.repairs.values()){const at=ms(r.updated_at);if(at<=seen.rp||r.updated_by===uid)continue;
    if(isStaff()&&r.status==="new")out.push({at,txt:t("alertRpNew",{u:r.unit,x:(r.place&&r.place!=="unit"?t("pl_"+r.place)+": ":"")+r.title})});
    else if(!isStaff()&&r.unit===me.unit&&r.status!=="new")out.push({at,txt:t("alertRp",{x:r.title,s:t("st_"+r.status).toLowerCase()})})}
  if(more.ready.en)for(const e of more.entries.values()){
    if(!isStaff()&&e.unit===me.unit&&ms(e.sent_at)>seen.en)out.push({at:ms(e.sent_at),txt:t("alertEn",{x:enWhen(e)})});
    if(isStaff()&&e.answered_at&&ms(e.answered_at)>seen.en&&e.answered_by!==uid)out.push({at:ms(e.answered_at),txt:t("alertEnAns",{u:e.unit})})}
  if(more.ready.jobs&&isStaff()){const td=todayD(),n=[...more.jobs.values()].filter(j=>!j.done&&j.next_due<=td&&(j.for_role==="both"||j.for_role===me.role)).length;if(n)out.push({at:Date.now(),txt:t("alertJobs",{n})})}
}
function infoHtml(txt){
  const tel=/(\+?1[\s.-]?)?\(?\b\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b|\b9-?1-?1\b|\b8-?1-?1\b/g;
  return String(txt||"").split("\n").map(line=>{
    if(/^#\s+/.test(line))return`<h3>${esc(line.replace(/^#\s+/,""))}</h3>`;
    if(!line.trim())return"";
    let h="",i=0,m;tel.lastIndex=0;
    while((m=tel.exec(line))){h+=esc(line.slice(i,m.index))+`<a class="tel" href="tel:${m[0].replace(/[^\d+]/g,"")}">${esc(m[0])}</a>`;i=m.index+m[0].length}
    return`<p>${h+esc(line.slice(i))}</p>`}).join("")}
function photoUrl(path,img){
  const c=more.photos.get(path);if(c&&c.until>Date.now()){img.src=c.url;return}
  sb.storage.from("repair-photos").createSignedUrl(path,3600).then(r=>{if(r&&r.data&&r.data.signedUrl){more.photos.set(path,{url:r.data.signedUrl,until:Date.now()+3e6});img.src=r.data.signedUrl}}).catch(()=>{})}
// Who saw the report, and when; and whether it went up to management.
function rpSeenLine(r){
  if(!("acknowledged_at" in r))return"";
  const seen=r.acknowledged_at?`<p class="seen ok">✓ ${esc(t("rpSeen",{w:who(r.acknowledged_by),t:tfmt(r.acknowledged_at)}))}</p>`:r.status==="new"?`<p class="seen wait">${esc(t("rpNotSeen"))}</p>`:"";
  return seen+(r.escalated_at?`<p class="seen esc">${esc(t("rpEsc",{t:tfmt(r.escalated_at)}))}</p>`:"")}
function rpCard(r,staff){
        const ctl=staff?`<div class="rpctl"><label>${esc(t("statusL"))}<select data-rpf="status">${["new","received","scheduled","fixed","cancelled"].map(s=>`<option value="${s}"${s===r.status?" selected":""}>${esc(t("st_"+s))}</option>`).join("")}</select></label><label>${esc(t("rpWhen"))}<input data-rpf="when" maxlength="120" value="${esc(r.scheduled_for||"")}"></label><label>${esc(t("rpNoteU"))}<input data-rpf="note" maxlength="1000" value="${esc(r.staff_note||"")}"></label><button class="btn" type="button" data-rpsave="${esc(r.id)}">${esc(t("rpSave"))}</button></div>`:"";
        return`<article class="slip rp st-${esc(r.status)}">${staff?`<span class="tag">${esc(t("unitN",{u:r.unit}))}</span>`:""}${r.place&&r.place!=="unit"?`<span class="tag">${esc(t("ldTag",{x:t("pl_"+r.place)}))}</span>`:""}<span class="tag stat">${esc(t("st_"+r.status))}</span>${r.urgent?`<span class="tag urgtag">${esc(t("rpUrgentTag"))}</span>`:""}<h3>${esc(r.title)}</h3>${r.details?`<p>${esc(r.details)}</p>`:""}${r.photo_path?`<img class="rpimg" data-photo="${esc(r.photo_path)}" alt="${esc(t("rpPhoto"))}">`:""}${r.scheduled_for?`<p class="dates">${esc(t("rpWhen"))}: ${esc(r.scheduled_for)}</p>`:""}${r.staff_note&&!staff?`<p>${esc(r.staff_note)}</p>`:""}${rpSeenLine(r)}${staff&&!r.acknowledged_at&&r.status==="new"?`<button class="btn ack" type="button" data-rpack="${esc(r.id)}">${esc(t("rpAck"))}</button>`:""}<div class="foot"><span class="sub">${esc(t("rpBy",{w:who(r.reported_by)}))} · ${esc(ago(r.created_at))}</span>${me.role==="mgmt"?`<button class="linkbtn" type="button" data-rpdel="${esc(r.id)}">${esc(t("remove"))}</button>`:""}</div>${ctl}</article>`
}
function moreRender(){
  const staff=isStaff(),td=todayD();
  $("tabRp").hidden=!more.ready.rp;$("tabInfo").hidden=!more.ready.info;$("tabJobs").hidden=!(more.ready.jobs&&staff);
  $("urgentBtn").hidden=!(more.ready.urg&&staff);
  // urgent banner: the newest urgent notice from the last 12 hours
  const urg=[...data.notices.values()].filter(n=>n.urgent&&Date.now()-ms(n.posted_at)<12*3600e3&&ms(n.posted_at)>more.urgHideAt).sort((a,b)=>ms(b.posted_at)-ms(a.posted_at))[0];
  $("urgentBar").hidden=!urg;
  if(urg){$("urgTxt").innerHTML=`<strong>${esc(urg.title)}</strong>${urg.body?`<span>${esc(urg.body)}</span>`:""}<small>${esc(who(urg.posted_by))} · ${esc(ago(urg.posted_at))}</small>`;$("urgHideBtn").dataset.at=ms(urg.posted_at)}
  for(const n of data.notices.values())if(n.urgent&&!more.urgSeen.has(n.id)){more.urgSeen.add(n.id);if(n.posted_by!==uid){toast(n.title);if(ms(n.posted_at)>bootAt&&!isFire(n)){lastChime=Math.max(lastChime,Date.now(),ms(n.posted_at));chime(true)}}}
  fireCheck();
  // repairs
  if(more.ready.rp){
    const all=[...more.repairs.values()].filter(r=>staff||r.unit===me.unit).sort((a,b)=>ms(b.created_at)-ms(a.created_at));
    const open=all.filter(r=>RP_OPEN.includes(r.status)),list=more.rpTab==="open"?open:all.filter(r=>!RP_OPEN.includes(r.status));
    $("rpH").textContent=staff?t("rpAll"):t("rpMine",{u:me.unit});
    $("rpSeg").innerHTML=["open","done"].map(k=>`<button type="button" data-rptab="${k}" aria-pressed="${k===more.rpTab}">${esc(t(k==="open"?"rpOpen":"rpDone"))}</button>`).join("");
    $("cntRp").textContent=open.length?"("+open.length+")":"";
    $("rpUnitWrap").hidden=!staff;
    if(!busyIn("rpList")){
      $("rpList").innerHTML=list.length?list.map(r=>rpCard(r,staff)).join(""):`<p class="empty">${esc(t("rpNone"))}</p>`;
      $("rpList").querySelectorAll("img[data-photo]").forEach(img=>photoUrl(img.dataset.photo,img))}
  }
  // entry notices, inside Messages
  $("enBox").hidden=!more.ready.en;$("enForm").hidden=!(more.ready.en&&staff);
  if(more.ready.en&&!busyIn("enList")){
    const list=[...more.entries.values()].filter(e=>staff||e.unit===me.unit).sort((a,b)=>ms(b.starts_at)-ms(a.starts_at)).slice(0,30);
    $("enList").innerHTML=list.length?list.map(e=>{
      let ans;
      if(staff)ans=`<p class="dates">${esc(e.answer==="ok"?t("enStOk",{u:e.unit}):e.answer==="other_time"?t("enStOther",{u:e.unit,x:e.answer_note||""}):t("enStWait"))}</p>`;
      else if(e.answer)ans=`<p class="dates">${esc(e.answer==="ok"?t("enAnsOk"):t("enAnsOther",{x:e.answer_note||""}))}</p>`;
      else ans=`<div class="row enans"><button class="btn" type="button" data-enok="${esc(e.id)}">${esc(t("enOk"))}</button><button class="btn ghost" type="button" data-enother="${esc(e.id)}">${esc(t("enOther"))}</button></div><div class="enmore" data-enbox="${esc(e.id)}" hidden><input maxlength="500" aria-label="${esc(t("enOtherPh"))}" placeholder="${esc(t("enOtherPh"))}"><button class="btn" type="button" data-ensend="${esc(e.id)}">${esc(t("enAnsSend"))}</button></div>`;
      return`<article class="slip entry">${staff?`<span class="tag">${esc(t("toUnit",{u:e.unit}))}</span>`:""}<span class="tag">${esc(t("enH"))}</span><h3>${esc(enWhen(e))}</h3><p>${esc(e.reason)}</p>${ans}<div class="foot"><span class="sub">${esc(who(e.sent_by))} · ${esc(ago(e.sent_at))}</span>${me.role==="mgmt"||(me.role==="staff"&&e.sent_by===uid)?`<button class="linkbtn" type="button" data-endel="${esc(e.id)}">${esc(t("remove"))}</button>`:""}</div></article>`}).join(""):`<p class="empty">${esc(t("noMsgs"))}</p>`;
    if(!staff){const n=list.filter(e=>!e.answer&&ms(e.starts_at)>Date.now()-864e5).length;if(n){const c=+(($("cntMsg").textContent.match(/\d+/)||[0])[0]);$("cntMsg").textContent="("+(c+n)+")"}}
  }
  // jobs
  if(more.ready.jobs&&staff&&!busyIn("jobList")){
    const js=[...more.jobs.values()],open=js.filter(j=>!j.done).sort((a,b)=>a.next_due.localeCompare(b.next_due)),fin=js.filter(j=>j.done).sort((a,b)=>ms(b.last_done_at)-ms(a.last_done_at));
    const row=j=>{const st=j.next_due<td?"late":j.next_due===td?"today":"soon";const rep=repLabel(j);
      return`<li><span class="unit job ${st}">${esc(t(st==="late"?"jobLate":st==="today"?"jobToday":"jobSoon"))}</span><div><strong>${esc(j.title)}</strong><div class="sub">${esc(t("jobDueOn",{d:dfmt(j.next_due)}))} · ${esc(rep)} · ${esc(t("for_"+j.for_role))}${j.done?"":remLabel(j)?" · "+esc(remLabel(j)):""}${j.last_done_at?" · "+esc(t("jobLast",{t:ago(j.last_done_at)})):""}</div>${j.details?`<div class="sub">${esc(j.details)}</div>`:""}</div><div class="row">${j.done?"":`<button class="btn" type="button" data-jobdone="${esc(j.id)}">${esc(t("jobDoneBtn"))}</button>`}${me.role==="mgmt"?`<button class="linkbtn" type="button" data-jobdel="${esc(j.id)}">${esc(t("remove"))}</button>`:""}</div></li>`};
    $("jobList").innerHTML=open.length?open.map(row).join(""):`<li class="sub" style="display:block">${esc(t("jobNoneDue"))}</li>`;
    $("jobDoneList").innerHTML=fin.map(row).join("");
    const due=open.filter(j=>j.next_due<=td).length;$("cntJobs").textContent=due?"("+due+")":""}
  // building info
  if(more.ready.info){
    const body=more.info?(lang==="fr"?more.info.body_fr||more.info.body_en:more.info.body_en||more.info.body_fr):"";
    $("infoBody").innerHTML=body.trim()?infoHtml(body):`<p class="sub">${esc(t("infoEmpty"))}</p>`;
    $("infoUpd").textContent=more.info&&more.info.updated_at?t("infoUpd",{t:ago(more.info.updated_at)}):"";
    $("infoForm").hidden=me.role!=="mgmt"}
}
function fillMore(){
  const rv=$("jobRep").value;$("jobRep").innerHTML=REPS.map(r=>`<option value="${r}">${esc(t("rep_"+r))}</option>`).join("");if(!$("jobRep").dataset.set){$("jobRep").value="1month";$("jobRep").dataset.set="1"}else $("jobRep").value=rv;
  const on=new Set([...$("jobDays").querySelectorAll("[aria-pressed=true]")].map(b=>+b.dataset.dow));
  $("jobDays").innerHTML=DOW.map(d=>`<button type="button" data-dow="${d}" aria-pressed="${on.has(d)}" aria-label="${esc(dowName(d,"long"))}">${esc(dowName(d))}</button>`).join("");
  const hv=$("jobHour").value||"8";$("jobHour").innerHTML=Array.from({length:24},(_,h)=>`<option value="${h}">${esc(hourName(h))}</option>`).join("");$("jobHour").value=hv;
  const bv=$("jobBefore").value||"0";$("jobBefore").innerHTML=[0,1].map(b=>`<option value="${b}">${esc(t("bef_"+b))}</option>`).join("");$("jobBefore").value=bv;
  if(!more.ready.jobs2)$("jobRep").querySelector('option[value="days"]')?.remove();
  $("jobWhenWrap").hidden=$("jobBins").hidden=!more.ready.jobs2;if(!$("jobRep").value&&rv==="days")$("jobRep").value="1week";jobFormSync();
  const nt=$("jobForm").querySelector(".note");nt.dataset.t=more.ready.jobs2?"jobRemNote2":"jobRemNote";nt.textContent=t(nt.dataset.t);
  const fv=$("jobFor").value;$("jobFor").innerHTML=FORS.map(r=>`<option value="${r}">${esc(t("for_"+r))}</option>`).join("");if(fv)$("jobFor").value=fv;
  $("urgPresets").innerHTML=URG.map((p,i)=>`<button class="btn ${p.k==="check"?"urg":"ghost"} preset" type="button" data-urg="${i}">${esc(p[lang]||p.title)}</button>`).join("")}

/* writes */
async function shrinkPhoto(file){
  try{const bmp=await createImageBitmap(file);const s=Math.min(1,1600/Math.max(bmp.width,bmp.height));const c=document.createElement("canvas");c.width=Math.round(bmp.width*s);c.height=Math.round(bmp.height*s);c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
    const b=await new Promise(r=>c.toBlob(r,"image/jpeg",0.82));return b||file}catch(e){return file}}
$("rpForm").addEventListener("submit",async e=>{e.preventDefault();const m=$("rpMsg"),ti=$("rpTitle").value.trim(),u=isStaff()?normUnit($("rpUnit").value):me.unit;m.className="msg err";
  if(isStaff()&&!u){m.textContent=t("errUnit");$("rpUnit").focus();return}if(!ti){m.textContent=t("errTitle");$("rpTitle").focus();return}
  const btn=e.submitter||$("rpForm").querySelector("button[type=submit]");btn.disabled=true;m.className="msg";m.textContent=t("loading");
  try{let photo=null;const f=$("rpPhoto").files&&$("rpPhoto").files[0];
    if(f){const blob=await shrinkPhoto(f),type=blob.type&&/^image\/(jpeg|png|webp)$/.test(blob.type)?blob.type:"image/jpeg";
      const path=me.building_id+"/"+u+"/"+(crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2))+(type==="image/png"?".png":type==="image/webp"?".webp":".jpg");
      const up=await sb.storage.from("repair-photos").upload(path,blob,{contentType:type,upsert:false});
      if(up.error){console.error(up.error);m.className="msg err";m.textContent=t("rpPhotoFail")+det(up.error);return}photo=path}
    const r=await sb.from("repairs").insert({building_id:me.building_id,unit:u,title:ti,details:$("rpDetails").value.trim()||null,photo_path:photo,reported_by:uid,updated_by:uid,...($("rpUrgent").checked?{urgent:true}:{})}).select().single();
    if(!ok(r)){m.textContent="";return}$("rpUrgent").checked=false;more.repairs.set(r.data.id,{status:"new",...r.data});notify("repair",r.data.id);more.rpTab="open";render();m.className="msg";m.textContent=t("rpSent");["rpUnit","rpTitle","rpDetails","rpPhoto"].forEach(i=>$(i).value="")}
  finally{btn.disabled=false}});
$("enForm").addEventListener("submit",async e=>{e.preventDefault();const m=$("enMsg"),u=normUnit($("enUnit").value),d=$("enDate").value,a=$("enFrom").value,b=$("enTo").value,why=$("enReason").value.trim();m.className="msg err";
  if(!u){m.textContent=t("errUnit");$("enUnit").focus();return}if(!d||!a){m.textContent=t("enErrTime");return}if(b&&b<a){m.textContent=t("enErrEnd");return}if(!why){m.textContent=t("enErrReason");$("enReason").focus();return}
  const st=new Date(d+"T"+a),en=b?new Date(d+"T"+b):null;
  const r=await sb.from("entry_notices").insert({building_id:me.building_id,unit:u,starts_at:st.toISOString(),ends_at:en?en.toISOString():null,reason:why,sent_by:uid}).select().single();
  if(ok(r)){more.entries.set(r.data.id,r.data);notify("entry",r.data.id);render();m.className="msg";m.textContent=t("enSent",{u});["enUnit","enDate","enFrom","enTo","enReason"].forEach(i=>$(i).value="")}});
async function answerEntry(id,ans,note){const r=await sb.rpc("answer_entry",{notice:id,ans,note:note||null});if(!ok(r))return;
  const x=more.entries.get(id);if(x)more.entries.set(id,{...x,answer:ans,answer_note:note||null,answered_by:uid,answered_at:new Date().toISOString()});notify("entry",id);render()}
function jobFormSync(){const days=$("jobRep").value==="days";$("jobDaysWrap").hidden=!days;$("jobDueWrap").hidden=days}
$("jobRep").addEventListener("change",jobFormSync);
$("jobDays").addEventListener("click",e=>{const b=e.target.closest("[data-dow]");if(b)b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true")});
$("jobBins").addEventListener("click",()=>{$("jobTitle").value=t("binsTitle");$("jobDetails").value=t("binsDetails");$("jobRep").value="days";$("jobHour").value="20";$("jobBefore").value="1";$("jobFor").value="staff";jobFormSync();
  $("jobMsg").className="msg";$("jobMsg").textContent=t("binsPick");const b=$("jobDays").querySelector("button");if(b)b.focus()});
$("jobForm").addEventListener("submit",async e=>{e.preventDefault();const m=$("jobMsg"),ti=$("jobTitle").value.trim(),rep=$("jobRep").value,days=rep==="days";m.className="msg err";
  const wd=[...$("jobDays").querySelectorAll("[aria-pressed=true]")].map(b=>+b.dataset.dow).sort();
  if(days&&!wd.length){m.textContent=t("jobDaysErr");return}
  // A job reminded the day before starts tomorrow at the earliest: today's reminder already went by.
  const before=more.ready.jobs2&&$("jobBefore").value==="1",from=before?new Date(Date.parse(todayD()+"T12:00:00Z")+864e5).toISOString().slice(0,10):todayD();
  const due=days?onWeekday(from,wd):$("jobDue").value;
  if(!ti||!due){m.textContent=t("jobErr");return}
  const mm=days?[0,1,"week"]:/^(\d+)(day|week|month|year)$/.exec(rep);
  const row={building_id:me.building_id,title:ti,details:$("jobDetails").value.trim()||null,next_due:due,repeat_every:mm?+mm[1]:null,repeat_unit:mm?mm[2]:null,for_role:$("jobFor").value||"both",created_by:uid};
  if(more.ready.jobs2)Object.assign(row,{weekdays:days?wd:null,remind_hour:+$("jobHour").value||0,remind_days_before:+$("jobBefore").value||0});
  const r=await sb.from("jobs").insert(row).select().single();
  if(ok(r)){more.jobs.set(r.data.id,r.data);render();m.className="msg";m.textContent=t("jobAdded");["jobTitle","jobDetails","jobDue"].forEach(i=>$(i).value="");$("jobDays").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed","false"))}});
$("infoForm").addEventListener("submit",async e=>{e.preventDefault();const m=$("infoMsg");
  const row={building_id:me.building_id,body_en:$("infoEn").value.slice(0,8000),body_fr:$("infoFr").value.slice(0,8000),updated_by:uid,updated_at:new Date().toISOString()};
  const r=await sb.from("building_info").upsert(row).select().single();if(ok(r)){more.info=r.data;render();m.className="msg";m.textContent=t("infoSaved")}});
async function sendUrgent(title,body){
  const r=await sb.from("notices").insert({building_id:me.building_id,title:title.slice(0,80),body:body?body.slice(0,800):null,category:"general",pinned:false,urgent:true,ends_on:todayD(),posted_by:uid}).select().single();
  if(!ok(r))return false;data.notices.set(r.data.id,r.data);more.urgSeen.add(r.data.id);notify("notice",r.data.id);$("urgSheet").hidden=true;render();toast(t("urgSent"));return true}
$("urgentBtn").onclick=()=>{fillMore();$("urgMsg").textContent="";$("urgSheet").hidden=false;$("urgClose").focus()};
$("urgClose").onclick=()=>{$("urgSheet").hidden=true;$("urgentBtn").focus()};
$("urgForm").addEventListener("submit",async e=>{e.preventDefault();const ti=$("urgTitle").value.trim(),m=$("urgMsg");m.className="msg err";
  if(!ti){m.textContent=t("errTitle");$("urgTitle").focus();return}if(!confirm(t("urgQ")+"\n\n"+ti))return;
  if(await sendUrgent(ti,$("urgBody").value.trim())){$("urgTitle").value="";$("urgBody").value=""}});
$("urgHideBtn").onclick=()=>{const at=+$("urgHideBtn").dataset.at;if(at){more.urgHideAt=at;ls.set("sl.urgHideAt",at)}render()};
document.addEventListener("click",async e=>{const el=e.target.closest("[data-urg],[data-rptab],[data-rpack],[data-rpsave],[data-rpdel],[data-enok],[data-enother],[data-ensend],[data-endel],[data-jobdone],[data-jobdel]");if(!el)return;const d=el.dataset;
  if(d.urg!=null){const p=URG[+d.urg];if(p&&confirm(t("urgQ")+"\n\n"+p.title))await sendUrgent(p.title,p.body);return}
  if(d.rptab){more.rpTab=d.rptab;render();return}
  if(d.rpack){el.disabled=true;
    const r=await sb.from("repairs").update({status:"received",updated_by:uid}).eq("id",d.rpack).select().single();el.disabled=false;
    if(ok(r)){more.repairs.set(d.rpack,r.data);notify("repair",d.rpack);render();toast(t("rpAcked",{u:r.data.unit}))}return}
  if(d.rpsave){const box=el.closest(".rpctl"),g=k=>box.querySelector(`[data-rpf="${k}"]`).value;el.disabled=true;
    const r=await sb.from("repairs").update({status:g("status"),scheduled_for:g("when").trim()||null,staff_note:g("note").trim()||null,updated_by:uid}).eq("id",d.rpsave).select().single();el.disabled=false;
    if(ok(r)){more.repairs.set(d.rpsave,r.data);notify("repair",d.rpsave);document.activeElement.blur();render();toast(t("rpSaved"))}return}
  if(d.rpdel){if(!confirm(t("rpDelQ")))return;const r=await sb.from("repairs").delete().eq("id",d.rpdel);if(ok(r)){more.repairs.delete(d.rpdel);render();toast(t("rpRemoved"))}return}
  if(d.enok){await answerEntry(d.enok,"ok");return}
  if(d.enother){const b=document.querySelector(`[data-enbox="${d.enother}"]`);if(b){b.hidden=false;b.querySelector("input").focus()}return}
  if(d.ensend){const b=document.querySelector(`[data-enbox="${d.ensend}"]`),v=b?b.querySelector("input").value.trim():"";if(!v){b&&b.querySelector("input").focus();return}document.activeElement.blur();await answerEntry(d.ensend,"other_time",v);return}
  if(d.endel){const r=await sb.from("entry_notices").delete().eq("id",d.endel);if(ok(r)){more.entries.delete(d.endel);render();toast(t("enRemoved"))}return}
  if(d.jobdone){el.disabled=true;const r=await sb.rpc("job_done",{job:d.jobdone});el.disabled=false;if(ok(r)){const x=await sb.from("jobs").select("*").eq("id",d.jobdone).single();if(!x.error&&x.data)more.jobs.set(d.jobdone,x.data);render();toast(t("jobMarked"))}return}
  if(d.jobdel){if(!confirm(t("jobDelQ")))return;const r=await sb.from("jobs").delete().eq("id",d.jobdel);if(ok(r)){more.jobs.delete(d.jobdel);render();toast(t("jobRemoved"))}return}
});

/* ---------- fire alarm: a loud, repeating alarm and vibration while the app is open ---------- */
// It rings for an urgent notice about a fire, until the person taps "I'm aware". An all clear, a planned
// test or back to normal stops it. Phones only let it sound while the app is open, at the phone's volume;
// no web app can force sound through silent mode or Do Not Disturb.
Object.assign(T.en,{fireH:"Fire alarm",fireStop:"I'm aware. Stop the alarm",fireL:"Ring a loud alarm for fire alerts while the app is open",
  fireNote:"Follow the building's fire procedure. This app never replaces the building's fire alarm."});
Object.assign(T.fr,{fireH:"Alarme incendie",fireStop:"J'ai compris. Arrêter l'alarme",fireL:"Faire sonner une alarme forte pour les alertes incendie quand l'application est ouverte",
  fireNote:"Suivez la procédure incendie de l'immeuble. Cette application ne remplace jamais l'alarme incendie de l'immeuble."});
// The same test as the notify function: about a fire, but not an all clear, a planned test or back to normal.
const FIRE_RE=/\b(fire|smoke|evacuat)|feu|incendie|fum[ée]e|[ée]vacu/i,CALM_RE=/all clear|fin de l'alerte|\btests?\b|test prévu|false alarm|fausse alarme|back to normal|retour [àa] la normale/i;
const isFire=n=>!!n&&!!n.urgent&&!CALM_RE.test(n.title||"")&&FIRE_RE.test((n.title||"")+" "+(n.body||""));
const isCalm=n=>!!n&&!!n.urgent&&CALM_RE.test(n.title||"");
const fireOn=()=>ls.get("sl.fireSound",true)!==false;
const FIRE_MIN=30;// a fire alert rings if it came in during the last 30 minutes
const fire={el:null,ready:false,id:null,timer:null,wa:false};
// The alarm sound, made here so there's no file to download: the fire alarm's three-beat rhythm
// (three half-second rising tones, then a pause), at the pitch phone speakers play loudest.
function sirenUrl(){const rate=22050,len=rate*4,buf=new ArrayBuffer(44+len*2),v=new DataView(buf);
  const str=(o,x)=>{for(let i=0;i<x.length;i++)v.setUint8(o+i,x.charCodeAt(i))};
  str(0,"RIFF");v.setUint32(4,36+len*2,true);str(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,"data");v.setUint32(40,len*2,true);
  let ph=0;for(let i=0;i<len;i++){const s=i/rate,k=Math.floor(s),inBeat=k<3&&s-k<.5,x=s-k;let y=0;
    if(inBeat){const f=1400+1600*(x/.5);ph+=2*Math.PI*f/rate;const env=Math.min(1,x/.01,(.5-x)/.01);y=Math.tanh(3*Math.sin(ph))*.97*env}
    v.setInt16(44+i*2,Math.round(y*32767),true)}
  return URL.createObjectURL(new Blob([buf],{type:"audio/wav"}))}
// Browsers only let a page play sound after a tap, so the first tap in the app readies the alarm by
// playing the silent end of the sound for an instant. A tap while an alarm shows without sound starts it.
function fireUnlock(e){if(!fireOn()||!me)return;if(e&&e.target&&e.target.closest&&e.target.closest("#fireStopBtn"))return;
  if(soundOn()||fire.id)audio();
  if(fire.id){if(!fire.el||fire.el.paused)fireSound();fire.ready=true;return}
  if(fire.ready)return;
  try{if(!fire.el){fire.el=new Audio(sirenUrl());fire.el.loop=true;fire.el.preload="auto"}
    const el=fire.el;el.currentTime=3.2;
    const p=el.play();if(p&&p.then)p.then(()=>{if(!fire.id){el.pause();el.currentTime=0}fire.ready=true},()=>{});
    else{el.pause();fire.ready=true}}catch(x){}}
["touchend","click","keydown"].forEach(ev=>document.addEventListener(ev,fireUnlock,{passive:true,capture:true}));
// Backup sound through Web Audio, for browsers that won't loop the audio file.
function fireBeeps(){const c=audio();if(!c||c.state!=="running")return;
  for(let k=0;k<3;k++){const o=c.createOscillator(),g=c.createGain(),t0=c.currentTime+k;o.type="square";
    o.frequency.setValueAtTime(1400,t0);o.frequency.linearRampToValueAtTime(3000,t0+.5);
    g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.5,t0+.01);g.gain.setValueAtTime(.5,t0+.48);g.gain.linearRampToValueAtTime(0,t0+.5);
    o.connect(g).connect(c.destination);o.start(t0);o.stop(t0+.55)}}
function fireBuzz(){try{if(navigator.vibrate)navigator.vibrate([500,500,500,500,500,1500])}catch(e){}}
function fireSound(){if(!fireOn())return;
  try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}
  if(!fire.el)try{fire.el=new Audio(sirenUrl());fire.el.loop=true}catch(e){}
  const el=fire.el;if(!el){fire.wa=true;fireBeeps();return}
  el.muted=false;el.volume=1;try{el.currentTime=0}catch(e){}
  const p=el.play();if(p&&p.catch)p.catch(()=>{fire.wa=true;fireBeeps()})}
function fireStart(n){fire.id=n.id;fire.wa=false;
  $("fireTitle").textContent=n.title;$("fireBody").textContent=n.body||"";$("fireBody").hidden=!n.body;
  $("fireSheet").hidden=false;$("fireStopBtn").focus();
  fireSound();fireBuzz();clearInterval(fire.timer);
  fire.timer=setInterval(()=>{fireBuzz();if(fire.wa)fireBeeps()},4000)}
function fireStop(ack){if(ack&&fire.id&&uid){const k="sl.fireAck."+uid,a=ls.get(k,[]);if(!a.includes(fire.id))a.push(fire.id);ls.set(k,a.slice(-30))}
  fire.id=null;fire.wa=false;clearInterval(fire.timer);fire.timer=null;
  if(fire.el){try{fire.el.pause();fire.el.currentTime=0}catch(e){}}
  try{if(navigator.vibrate)navigator.vibrate(0)}catch(e){}
  try{if(navigator.audioSession)navigator.audioSession.type="auto"}catch(e){}
  if($("fireSheet"))$("fireSheet").hidden=true}
// The fire alert that should be ringing now, if any: the newest one from the last 30 minutes,
// not sent by this person, not already stopped on this phone, and with no all clear after it.
function fireActive(){if(!me||!uid)return null;const acked=ls.get("sl.fireAck."+uid,[]),since=Date.now()-FIRE_MIN*60e3;let f=null,calm=0;
  for(const n of data.notices.values()){const at=ms(n.posted_at);
    if(isCalm(n))calm=Math.max(calm,at);
    else if(isFire(n)&&at>since&&n.posted_by!==uid&&!acked.includes(n.id)&&(!f||at>ms(f.posted_at)))f=n}
  return f&&ms(f.posted_at)>calm?f:null}
function fireCheck(){const f=fireActive();
  if(f&&f.id!==fire.id)fireStart(f);else if(!f&&fire.id)fireStop(false)}
$("fireStopBtn").onclick=()=>fireStop(true);
$("fireChk").onchange=e=>{ls.set("sl.fireSound",e.target.checked);if(!e.target.checked&&fire.el)try{fire.el.pause()}catch(x){}};
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&me&&loaded)fireCheck()});
setInterval(()=>{if(me&&loaded&&fire.id)fireCheck()},60000);

/* ---------- phase 3: laundry room reports, packages left by couriers ---------- */
// Turns on by itself once database update 6 has run; until then the Laundry tab stays hidden.
const PLACES=["washer1","washer2","dryer1","dryer2","laundry"];
Object.assign(T.en,{tabLd:"Laundry",ldH:"Laundry room",ldNote:"Check the machines before you go down. Tap a machine to report a problem with it.",ldOk:"Working",ldOut:"Reported out of order",ldRoomOk:"No problems reported",ldOpenH:"Open laundry reports",ldNone:"No open laundry reports.",ldNew:"Report a laundry problem",ldFormNote:"Management and the concierge get a notification. You get one each time the status changes.",ldWhich:"Where is the problem?",ldWhat:"What's wrong?",ldWhatPh:"For example: it won't start, or water on the floor",ldSend:"Send the report",ldSent:"Sent. Management and the concierge are notified.",ldStaffNote:"You can update these here or in Repairs.",ldTag:"Laundry: {x}",ldMore:"+{n} more",ldErr:"Say what's wrong.",
  pl_washer1:"Washer 1",pl_washer2:"Washer 2",pl_dryer1:"Dryer 1",pl_dryer2:"Dryer 2",pl_laundry:"The room or something else",plRoom:"Laundry room",courier:"The delivery person",pkPhoto:"Photo of the package"});
Object.assign(T.fr,{tabLd:"Buanderie",ldH:"Salle de lavage",ldNote:"Vérifiez les machines avant de descendre. Touchez une machine pour signaler un problème.",ldOk:"Fonctionne",ldOut:"Signalée en panne",ldRoomOk:"Aucun problème signalé",ldOpenH:"Signalements en cours",ldNone:"Aucun signalement en cours.",ldNew:"Signaler un problème à la buanderie",ldFormNote:"La gestion et le concierge reçoivent une notification. Vous en recevez une à chaque changement.",ldWhich:"Où est le problème?",ldWhat:"Quel est le problème?",ldWhatPh:"Par exemple : elle ne démarre pas, ou de l'eau sur le plancher",ldSend:"Envoyer le signalement",ldSent:"Envoyé. La gestion et le concierge sont avisés.",ldStaffNote:"Vous pouvez les mettre à jour ici ou dans Réparations.",ldTag:"Buanderie : {x}",ldMore:"+{n} autre(s)",ldErr:"Dites quel est le problème.",
  pl_washer1:"Laveuse 1",pl_washer2:"Laveuse 2",pl_dryer1:"Sécheuse 1",pl_dryer2:"Sécheuse 2",pl_laundry:"La salle ou autre chose",plRoom:"Salle de lavage",courier:"Le livreur",pkPhoto:"Photo du colis"});
function pkWho(p){return p.source==="courier"?t("courier"):who(p.logged_by)}
let ldRows=[],ldTimer=null;
async function ldLoad(bid){
  const r=await sb.rpc("laundry_status",{b:bid});
  more.ready.ld=!r.error;ldRows=r.data||[];
  if(r.error&&!/laundry_status|schema cache|does not exist/i.test(r.error.message||""))console.warn("laundry",r.error);
}
function ldSoon(wait){clearTimeout(ldTimer);ldTimer=setTimeout(async()=>{if(!me||!loaded)return;try{await ldLoad(me.building_id);render()}catch(e){console.warn(e)}},wait==null?1500:wait)}
setInterval(()=>{if(me&&loaded&&!$("vLd").hidden&&!document.hidden)ldSoon(0)},60000);
function ldOpen(){
  if(isStaff())return[...more.repairs.values()].filter(r=>r.place&&r.place!=="unit"&&RP_OPEN.includes(r.status)).sort((a,b)=>ms(b.created_at)-ms(a.created_at));
  return ldRows.filter(r=>RP_OPEN.includes(r.status));
}
function ldRender(){
  const ready=!!more.ready.ld;$("tabLd").hidden=!ready;if(!ready||!me)return;
  const staff=isStaff(),open=ldOpen();
  $("cntLd").textContent=open.length?"("+open.length+")":"";
  const sel=$("ldPlace"),v=sel.value;sel.innerHTML=PLACES.map(x=>`<option value="${x}">${esc(t("pl_"+x))}</option>`).join("");sel.value=v||"washer1";
  $("ldStaffNote").hidden=!staff;
  if(!busyIn("ldMachines"))$("ldMachines").innerHTML=PLACES.map(x=>{
    const rs=open.filter(r=>r.place===x),r=rs[0],name=x==="laundry"?t("plRoom"):t("pl_"+x);
    const state=r?`<span class="st">${esc(x==="laundry"?t("st_"+r.status):t("ldOut"))}</span><small>${esc(r.title)} · ${esc(ago(r.created_at))}${rs.length>1?" · "+esc(t("ldMore",{n:rs.length-1})):""}</small>`:`<span class="st">${esc(x==="laundry"?t("ldRoomOk"):t("ldOk"))}</span>`;
    return`<button type="button" class="mach ${r?"out":"ok"}${x==="laundry"?" room":""}" data-ldpick="${x}"><b>${esc(name)}</b>${state}</button>`}).join("");
  if(!busyIn("ldList")){
    $("ldList").innerHTML=open.length?open.map(r=>staff?rpCard(r,true):`<article class="slip rp st-${esc(r.status)}"><span class="tag">${esc(t("pl_"+r.place))}</span><span class="tag stat">${esc(t("st_"+r.status))}</span><h3>${esc(r.title)}</h3><div class="foot"><span class="sub">${esc(ago(r.created_at))}</span></div></article>`).join(""):`<p class="empty">${esc(t("ldNone"))}</p>`;
    $("ldList").querySelectorAll("img[data-photo]").forEach(img=>photoUrl(img.dataset.photo,img))}
}
$("ldMachines").addEventListener("click",e=>{const b=e.target.closest("[data-ldpick]");if(!b)return;$("ldPlace").value=b.dataset.ldpick;$("ldForm").scrollIntoView({behavior:"smooth",block:"start"});setTimeout(()=>$("ldTitle").focus({preventScroll:true}),350)});
$("ldForm").addEventListener("submit",async e=>{e.preventDefault();const m=$("ldMsg"),ti=$("ldTitle").value.trim(),place=$("ldPlace").value,u=me.unit;m.className="msg err";
  if(!PLACES.includes(place)){$("ldPlace").focus();return}if(!ti){m.textContent=t("ldErr");$("ldTitle").focus();return}
  const btn=e.submitter||$("ldForm").querySelector("button[type=submit]");btn.disabled=true;m.className="msg";m.textContent=t("loading");
  try{let photo=null;const f=$("ldPhoto").files&&$("ldPhoto").files[0];
    if(f){const blob=await shrinkPhoto(f),type=blob.type&&/^image\/(jpeg|png|webp)$/.test(blob.type)?blob.type:"image/jpeg";
      const path=me.building_id+"/"+u+"/"+(crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2))+(type==="image/png"?".png":type==="image/webp"?".webp":".jpg");
      const up=await sb.storage.from("repair-photos").upload(path,blob,{contentType:type,upsert:false});
      if(up.error){console.error(up.error);m.className="msg err";m.textContent=t("rpPhotoFail")+det(up.error);return}photo=path}
    const r=await sb.from("repairs").insert({building_id:me.building_id,unit:u,title:ti,place,details:$("ldDetails").value.trim()||null,photo_path:photo,reported_by:uid,updated_by:uid}).select().single();
    if(!ok(r)){m.textContent="";return}
    more.repairs.set(r.data.id,{status:"new",...r.data});ldRows.unshift({id:r.data.id,place,title:ti,status:"new",created_at:r.data.created_at,updated_at:r.data.updated_at});
    notify("repair",r.data.id);render();m.className="msg";m.textContent=t("ldSent");["ldTitle","ldDetails","ldPhoto"].forEach(i=>$(i).value="")}
  finally{btn.disabled=false}});

sb.auth.onAuthStateChange((ev,session)=>{setTimeout(()=>afterAuth(session),0)});
}
