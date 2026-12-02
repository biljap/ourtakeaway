var D=JSON.parse(JSON.stringify(MENU)),$=function(i){return document.getElementById(i)};
function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML}
function say(t){$("msg").textContent=t}
function render(){var o="",l="";
  D.cats.forEach(function(c,k){o+='<option value="'+k+'">'+esc(c.n)+'</option>';l+='<h3>'+esc(c.n)+'</h3>';
    c.i.forEach(function(x,j){l+='<div class="arow"><span>'+esc(x.e||"")+" "+esc(x.n)+" — "+esc(String(x.p))+' $</span><button data-k="'+k+'" data-j="'+j+'">Supprimer</button></div>'})});
  $("cat").innerHTML=o;$("list").innerHTML=l}
$("addItem").onclick=function(){
  var n=$("n").value.trim(),p=parseFloat($("p").value.replace(",","."));
  if(!n||isNaN(p)){say("Le nom et le prix sont obligatoires.");return}
  var it={n:n,d:$("d").value.trim(),p:p,tag:$("tag").value,e:$("e").value.trim()||"🍽️"},im=$("img").value.trim();
  if(im)it.img=im;D.cats[+$("cat").value].i.push(it);
  ["n","d","p","e","img"].forEach(function(i){$(i).value=""});
  say("Plat ajouté. Téléchargez menu.js pour l’enregistrer.");render()};
$("addCat").onclick=function(){var n=$("cn").value.trim();if(!n){say("Donnez un nom à la catégorie.");return}
  D.cats.push({n:n,t:$("ct").value.trim(),h:40,i:[]});$("cn").value="";$("ct").value="";say("Catégorie ajoutée.");render()};
$("list").onclick=function(e){var b=e.target.closest("button");if(!b)return;
  D.cats[+b.dataset.k].i.splice(+b.dataset.j,1);say("Plat supprimé.");render()};
$("wa").oninput=function(){D.wa=this.value.replace(/\D/g,"")};
$("dl").onclick=function(){var t="// MENU BIG CHICKEN — généré par admin.html\nwindow.MENU="+JSON.stringify(D,null,1)+";\n";
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/javascript"}));a.download="menu.js";a.click()};
$("wa").value=D.wa;render();
