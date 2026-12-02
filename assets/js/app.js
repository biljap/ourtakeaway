var WA=MENU.wa,M=MENU.cats;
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
  var s=$("send");s.href="https://wa.me/"+WA+"?text="+encodeURIComponent(txt);s.className="send"+(n?"":" off");
}
function bump(id,d){var q=(cart[id]||0)+d;if(q<=0)delete cart[id];else cart[id]=q;
  var c=$("c"+id);if(c)c.innerHTML=ctl(id);upd()}
document.addEventListener("click",function(e){var b=e.target.closest("button[data-id]");if(b)bump(b.dataset.id,+b.dataset.d)});
M.forEach(function(s,k){var b=document.createElement("button");b.textContent=s.n;b.onclick=function(){show(k)};$("tabs").appendChild(b)});
$("open").onclick=function(){$("shade").className="shade on"};
$("close").onclick=function(){$("shade").className="shade"};
$("shade").onclick=function(e){if(e.target==this)this.className="shade"};
["mode","where","name","note"].forEach(function(i){$(i).addEventListener("input",upd)});
show(0);upd();