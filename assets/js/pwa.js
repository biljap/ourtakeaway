(function(){
  var f=document.querySelector("footer"),dp=null;
  if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("sw.js").catch(function(){});
  if(!f||window.matchMedia("(display-mode: standalone)").matches||navigator.standalone)return;
  var b=document.createElement("button");b.className="inst";b.hidden=true;b.textContent="📲 Ajouter le menu à l’écran d’accueil";f.appendChild(b);
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e;b.hidden=false});
  b.onclick=function(){if(!dp)return;dp.prompt();dp.userChoice.then(function(){dp=null;b.hidden=true})};
  if(/iphone|ipad|ipod/i.test(navigator.userAgent)){var p=document.createElement("p");p.className="inst-ios";p.textContent="Sur iPhone : touchez Partager, puis « Sur l’écran d’accueil ».";f.appendChild(p)}
})();
