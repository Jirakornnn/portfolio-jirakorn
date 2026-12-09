(function(){
  var views=["portfolio","about","service","contact"];
  var nav=document.querySelector("nav"),ind=nav.querySelector(".ind");
  var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  function place(animate){
    var cur=nav.querySelector('[aria-current="page"]');
    if(!cur)return;
    if(!animate)ind.style.transition="none";
    ind.style.width=cur.offsetWidth+"px";
    ind.style.transform="translateX("+cur.offsetLeft+"px)";
    if(!animate){void ind.offsetWidth;ind.style.transition="";}
  }
  function apply(first){
    var h=(location.hash||"").replace("#","");
    if(views.indexOf(h)<0)h="portfolio";
    views.forEach(function(v){document.getElementById(v).classList.toggle("on",v===h)});
    document.querySelectorAll("[data-nav]").forEach(function(a){
      if(a.dataset.nav===h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
    });
    window.scrollTo(0,0);
    place(!first);
  }
  function show(first){
    var go=function(){apply(first)};
    if(!first&&!reduce&&document.startViewTransition)document.startViewTransition(go);else go();
  }
  window.addEventListener("hashchange",function(){show(false)});
  window.addEventListener("resize",function(){place(false)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place(false)});
  show(true);
})();
