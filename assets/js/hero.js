// Carrousel de l'en-tête : l'en-tête habituel, puis chaque photo des plats, 5 s chacun, en boucle.
(function(){
  var DELAI=5000; // durée d'affichage en millisecondes
  var hero=document.querySelector(".hero");
  if(!hero||!window.MENU)return;
  var all=[];MENU.cats.forEach(function(c){c.i.forEach(function(x){if(x.img&&all.indexOf(x.img)<0)all.push(x.img)})});
  if(!all.length)return;
  var ok={},left=all.length;
  all.forEach(function(src){var im=new Image();
    function done(){if(--left===0)start(all.filter(function(s){return ok[s]}))}
    im.onload=function(){ok[src]=1;done()};im.onerror=done;im.src=src});
  function start(list){
    if(!list.length)return;
    var bg=document.createElement("div");bg.className="hero-bg";bg.setAttribute("aria-hidden","true");
    list.forEach(function(s){var d=document.createElement("div");d.className="hero-slide";d.style.backgroundImage='url("'+s+'")';bg.appendChild(d)});
    hero.insertBefore(bg,hero.querySelector("h1"));
    var n=list.length,i=-1,sl=bg.children;
    setInterval(function(){
      i=i+1>=n?-1:i+1;
      bg.className="hero-bg"+(i>=0?" on":"");
      for(var k=0;k<n;k++)sl[k].className="hero-slide"+(k===i?" on":"");
    },DELAI);
  }
})();
