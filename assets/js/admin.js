var D=JSON.parse(JSON.stringify(MENU)),$=function(i){return document.getElementById(i)};
function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML}
function say(t){$("msg").textContent=t}
var cur=null;
function slug(t){return t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"plat"}
function render(){var o="",l="";
  D.cats.forEach(function(c,k){o+='<option value="'+k+'">'+esc(c.n)+'</option>';l+='<h3>'+esc(c.n)+'</h3>';
    c.i.forEach(function(x,j){var d=' data-k="'+k+'" data-j="'+j+'"';
      l+='<div class="arow"><span>'+esc(x.e||"")+" "+esc(x.n)+" — "+esc(String(x.p))+' $'+(x.img?'<br><small>📷 '+esc(x.img)+'</small>':"")+'</span><span class="acts"><button data-a="ph"'+d+'>Photo</button>'+(x.img?'<button data-a="rm"'+d+'>Sans photo</button>':"")+'<button data-a="del"'+d+'>Supprimer</button></span></div>'})});
  $("cat").innerHTML=o;$("list").innerHTML=l}
function photo(f,k,j){var im=new Image();
  im.onload=function(){var W=900,H=738,c=document.createElement("canvas");c.width=W;c.height=H;
    var r=Math.max(W/im.width,H/im.height),w=im.width*r,h=im.height*r;c.getContext("2d").drawImage(im,(W-w)/2,(H-h)/2,w,h);
    c.toBlob(function(b){var it=D.cats[k].i[j],n=slug(it.n)+".jpg";it.img="assets/images/"+n;
      var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;a.click();
      say("Photo enregistrée dans vos téléchargements sous le nom "+n+". Envoyez-la dans assets/images sur GitHub, puis téléchargez menu.js.");render()},"image/jpeg",.82)};
  im.onerror=function(){say("Cette image n’a pas pu être lue.")};im.src=URL.createObjectURL(f)}
$("pf").onchange=function(){var f=this.files[0];this.value="";if(f&&cur)photo(f,cur.k,cur.j)};
$("addItem").onclick=function(){
  var n=$("n").value.trim(),p=parseFloat($("p").value.replace(",","."));
  if(!n||isNaN(p)){say("Le nom et le prix sont obligatoires.");return}
  var it={n:n,d:$("d").value.trim(),p:p,tag:$("tag").value,e:$("e").value.trim()||"🍽️"},im=$("img").value.trim();
  if(im)it.img=im;D.cats[+$("cat").value].i.push(it);
  ["n","d","p","e","img"].forEach(function(i){$(i).value=""});
  say("Plat ajouté. Téléchargez menu.js pour l’enregistrer.");render()};
$("addCat").onclick=function(){var n=$("cn").value.trim();if(!n){say("Donnez un nom à la catégorie.");return}
  D.cats.push({n:n,t:$("ct").value.trim(),h:40,i:[]});$("cn").value="";$("ct").value="";say("Catégorie ajoutée.");render()};
$("list").onclick=function(e){var b=e.target.closest("button");if(!b)return;var k=+b.dataset.k,j=+b.dataset.j,a=b.dataset.a;
  if(a=="ph"){cur={k:k,j:j};$("pf").click();return}
  if(a=="rm"){delete D.cats[k].i[j].img;say("Photo retirée : l’emoji sera affiché.")}
  else{D.cats[k].i.splice(j,1);say("Plat supprimé.")}
  render()};
$("wa").oninput=function(){D.wa=this.value.replace(/\D/g,"")};
$("dl").onclick=function(){var t="// MENU BIG CHICKEN — généré par admin.html\nwindow.MENU="+JSON.stringify(D,null,1)+";\n";
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/javascript"}));a.download="menu.js";a.click()};
D.pay=D.pay||{nom:"",airtel:"",mpesa:"",orange:""};
[["pn","nom"],["pa","airtel"],["pm","mpesa"],["po","orange"]].forEach(function(p){var e=$(p[0]);e.value=D.pay[p[1]]||"";
  e.oninput=function(){D.pay[p[1]]=p[1]=="nom"?this.value.replace(/[<>&"]/g,""):this.value.replace(/[^0-9+ ]/g,"")}});
$("wa").value=D.wa;render();
