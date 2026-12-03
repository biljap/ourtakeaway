var WA=MENU.wa,M=MENU.cats,PAY=MENU.pay||{};
var OPS={airtel:{n:"Airtel Money",c:"air",g:"a",f:"airtel"},mpesa:{n:"M-Pesa",c:"mp",g:"M",f:"mpesa"},orange:{n:"Orange Money",c:"or",g:"o",f:"orange"}};
var pay="",op="";
var cart={},cur=0,$=function(i){return document.getElementById(i)};
function fmt(p){return (p%1?p.toFixed(2).replace(".",","):p)+" $"}
function ctl(id){var q=cart[id]||0;
  return q?'<div class="step"><button data-id="'+id+'" data-d="-1">−</button><b>'+q+'</b><button data-id="'+id+'" data-d="1">+</button></div>':'<button class="add" data-id="'+id+'" data-d="1">Ajouter</button>'}
function show(k){cur=k;var s=M[k],h='<section><h2 class="sec">'+s.n+'</h2><p class="note">'+s.t+'</p><div class="grid">';
  s.i.forEach(function(x,j){var id=k+"-"+j,
    t=x.tag=="best"?'<span class="tag t-best">Best-seller</span>':x.tag=="hot"?'<span class="tag t-hot">Piquant</span>':"";
    h+='<div class="card"><div class="pic">'+x.e+(x.img?'<img src="'+x.img+'" alt="" loading="lazy" onerror="this.remove()">':"")+t+'</div><div class="cbody"><h3>'+x.n+'</h3><p>'+(x.d||"")+'</p><div class="price">'+fmt(x.p)+'</div><div class="ctl" id="c'+id+'">'+ctl(id)+'</div></div></div>'});
  $("list").innerHTML=h+'</div></section>';
  Array.prototype.forEach.call($("tabs").children,function(b,j){b.className=j==k?"on":""});
  var y=$("list").getBoundingClientRect().top+window.pageYOffset-64;if(window.pageYOffset>y)window.scrollTo(0,y)}
function get(id){var p=id.split("-");return M[p[0]].i[p[1]]}
function upd(){var n=0,t=0,h="";
  for(var id in cart){var q=cart[id],x=get(id);n+=q;t+=q*x.p;
    h+='<div class="line"><span>'+x.n+'</span><span class="step"><button data-id="'+id+'" data-d="-1">−</button><b>'+q+'</b><button data-id="'+id+'" data-d="1">+</button></span><b>'+fmt(q*x.p)+'</b></div>'}
  $("lines").innerHTML=h;$("cnt").textContent=n+(n>1?" articles":" article");$("btot").textContent=fmt(t);$("stot").textContent=fmt(t);
  $("bar").className="bar"+(n?" on":"");
  if(!n)$("shade").className="shade";
  var m=$("mode").value,ph=m=="dine"?"Numéro de table":m=="take"?"Heure de passage (ex. 13h30)":"Adresse de livraison";
  $("wl").textContent=ph;
  var w=$("where").value.trim(),nm=$("name").value.trim(),nt=$("note").value.trim();
  var txt="Bonjour Big Chicken, je souhaite commander :\n";
  for(var k in cart){var y=get(k);txt+="• "+cart[k]+" × "+y.n+" — "+fmt(cart[k]*y.p)+"\n"}
  txt+="\nTotal : "+fmt(t)+"\nMode : "+(m=="dine"?"Sur place":m=="take"?"À emporter":"Livraison")+(w?"\n"+ph+" : "+w:"")+(nm?"\nNom : "+nm:"")+(nt?"\nRemarque : "+nt:"");
  var rf=$("ref").value.trim(),ok=false,pt="";
  if(pay=="cash"){ok=true;pt="à la caisse"}
  else if(pay=="mm"&&op){pt="mobile money ("+OPS[op].n+") — "+fmt(t)+" envoyés au "+num(op)+(rf?" — Réf. "+rf+" (à vérifier)":"");ok=!!rf&&!!num(op)}
  if(pt)txt+="\nPaiement : "+pt;
  $("stot2").textContent=fmt(t);
  if(op&&!$("st2").hidden)info();
  var s=$("send");s.href="https://wa.me/"+WA+"?text="+encodeURIComponent(txt);s.className="send"+(n&&ok?"":" off");
  $("next").className="next"+(n?"":" off");
}
function num(k){return String(PAY[k]||"").replace(/[^0-9+ ]/g,"")}
function info(){var o=OPS[op],nm=String(PAY.nom||"").replace(/[<>&"]/g,"");
  if(!num(op)){$("opsteps").innerHTML='<p class="warn">Le restaurant n’a pas encore enregistré son numéro '+o.n+'. Choisissez un autre mobile money ou payez à la caisse.</p>';$("refbox").hidden=true;return}
  $("opsteps").innerHTML='<ol><li>Ouvrez '+o.n+' sur votre téléphone.</li><li>Envoyez <b>'+$("stot").textContent+'</b> (ou l’équivalent en FC) au numéro <b>'+num(op)+'</b>'+(nm?' ('+nm+')':'')+' <button class="cp" id="cp" type="button">Copier le numéro</button></li><li>Confirmez avec votre code secret, sur l’écran de '+o.n+'.</li><li>Recopiez ci-dessous la référence reçue par SMS.</li></ol>';
  $("refbox").hidden=false}
function pays(){var h="";
  for(var k in OPS)h+='<button class="pay '+OPS[k].c+(op==k?" sel":"")+'" data-op="'+k+'" data-lg="'+OPS[k].f+'" type="button" aria-label="'+OPS[k].n+'">'+OPS[k].g+'</button>';
  $("ops").innerHTML=h;$("ops1").innerHTML=h.replace(' sel"','"');paint()}
function mark(){Array.prototype.forEach.call(document.querySelectorAll(".pc"),function(b){b.className="pc"+(pay=="cash"?" sel":"")})}
function stepTo(k){$("st1").hidden=k!=1;$("st2").hidden=k!=2;pays();if(k==2&&op)info();upd()}
$("next").onclick=function(){stepTo(2)};
$("back").onclick=function(){stepTo(1)};
$("st1").addEventListener("click",function(e){var o=e.target.closest("[data-op]");if(!o)return;stepTo(2);op=o.dataset.op;pay="mm";mark();$("mmbox").hidden=false;pays();info();upd()});
$("st2").addEventListener("click",function(e){
  var p=e.target.closest("[data-p]");if(p){pay="cash";op="";mark();$("mmbox").hidden=true;pays();upd();return}
  var o=e.target.closest("[data-op]");if(o){op=o.dataset.op;pay="mm";mark();$("mmbox").hidden=false;pays();info();upd();return}
  if(e.target.id=="cp"){try{navigator.clipboard.writeText(num(op))}catch(x){}e.target.textContent="Copié ✓"}});
$("ref").addEventListener("input",upd);
function bump(id,d){var q=(cart[id]||0)+d;if(q<=0)delete cart[id];else cart[id]=q;
  var c=$("c"+id);if(c)c.innerHTML=ctl(id);upd()}
document.addEventListener("click",function(e){var b=e.target.closest("button[data-id]");if(b)bump(b.dataset.id,+b.dataset.d)});
M.forEach(function(s,k){var b=document.createElement("button");b.textContent=s.n;b.onclick=function(){show(k)};$("tabs").appendChild(b)});
$("open").onclick=function(){stepTo(1);$("shade").className="shade on"};
$("close").onclick=function(){$("shade").className="shade"};
$("shade").onclick=function(e){if(e.target==this)this.className="shade"};
["mode","where","name","note"].forEach(function(i){$(i).addEventListener("input",upd)});
/* Logos mobile money : cherche le fichier quelle que soit la casse (AIRTEL.PNG, Mpesa.JPG...) */
var LG={};try{LG=JSON.parse(sessionStorage.getItem("bc_lg")||"{}")}catch(e){}
var NOMS={airtel:["airtel","Airtel","AIRTEL","airtel-money","Airtel-Money"],mpesa:["mpesa","Mpesa","MPESA","m-pesa","M-Pesa","M-PESA"],orange:["orange","Orange","ORANGE","orange-money","Orange-Money"]};
function cand(f){var r=[],E=["png","PNG","jpg","JPG","jpeg","JPEG","webp","svg"];
  if(PAY.logos&&PAY.logos[f])r.push(PAY.logos[f]);
  NOMS[f].forEach(function(n){E.forEach(function(e){r.push("assets/images/pay/"+n+"."+e)})});return r}
function find(f,done){var c=cand(f),i=0;(function t(){if(i>=c.length){done("");return}var im=new Image();im.onload=function(){done(c[i])};im.onerror=function(){i++;t()};im.src=c[i]})()}
function paint(){Array.prototype.forEach.call(document.querySelectorAll("[data-lg]"),function(e){var u=LG[e.dataset.lg];if(u&&!e.querySelector("img")){var im=document.createElement("img");im.alt="";im.src=u;e.appendChild(im)}})}
function logos(){["airtel","mpesa","orange"].forEach(function(f){if(LG[f]){paint();return}
  find(f,function(u){if(u){LG[f]=u;try{sessionStorage.setItem("bc_lg",JSON.stringify(LG))}catch(e){}}paint()})})}
show(0);upd();logos();