(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* появление блоков */
  var items=$$(".r");
  if(reduce||!("IntersectionObserver" in window)){items.forEach(function(e){e.classList.add("in")})}
  else{
    var io=new IntersectionObserver(function(en){
      en.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} });
    },{rootMargin:"0px 0px -8% 0px",threshold:.08});
    items.forEach(function(e){io.observe(e)});
  }

  /* шапка */
  var hd=$(".hd");
  function onScroll(){
    if(!hd) return;
    if(window.scrollY>40) hd.classList.add("solid"); else hd.classList.remove("solid");
  }
  onScroll(); addEventListener("scroll",onScroll,{passive:true});

  /* мобильное меню */
  var bg=$(".bg"), mn=$(".mnav");
  if(bg&&mn){
    bg.addEventListener("click",function(){mn.classList.add("on")});
    var x=$(".mnav__x",mn); if(x) x.addEventListener("click",function(){mn.classList.remove("on")});
    $$("a",mn).forEach(function(a){a.addEventListener("click",function(){mn.classList.remove("on")})});
  }

  /* выбор бруса */
  var BR={
    "100x100":{w:100,h:100,name:"100 × 100 мм",note:"Базовое сечение каркаса. Из него собирают стойки и обвязку, когда баня небольшая и стены не несут больших нагрузок.",
      use:["Каркас стен и обвязка","Небольшие бани и парилки","Внутренние перегородки"]},
    "100x120":{w:100,h:120,name:"100 × 120 мм",note:"Чуть мощнее по высоте сечения: даёт запас по жёсткости, если пролёт больше или стена длиннее.",
      use:["Стойки каркаса","Перекрытия и лаги","Бани среднего размера"]},
    "150x150":{w:150,h:150,name:"150 × 150 мм",note:"Самое мощное из трёх. Ставим на ответственные узлы: обвязку, лаги, крупные пролёты и большие проекты.",
      use:["Нижняя обвязка","Лаги и перекрытия","Большие бани и сложные проекты"]}
  };
  function scale(v){return Math.round(v*1.35);}
  function setBrus(k){
    var d=BR[k]; if(!d) return;
    var bar=$(".brus__bar"); if(!bar) return;
    bar.style.width=scale(d.w)+"px";
    bar.style.height=scale(d.h)+"px";
    bar.setAttribute("data-l",d.name);
    bar.setAttribute("data-h","сечение");
    var nm=$("#bName"), nt=$("#bNote"), us=$("#bUse");
    if(nm) nm.textContent=d.name;
    if(nt) nt.textContent=d.note;
    if(us) us.innerHTML=d.use.map(function(t){
      return '<div><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7.5 5.5 11 12 3" stroke="#B08D57" stroke-width="1.6"/></svg><span>'+t+'</span></div>';
    }).join("");
    $$(".pick button").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-b")===k)});
  }
  $$(".pick button").forEach(function(b){b.addEventListener("click",function(){setBrus(b.getAttribute("data-b"))})});
  if($(".brus__bar")) setBrus("100x100");

  /* форма */
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var g=function(n){var el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():""};
      var lines=["Заявка с сайта — бани из бруса"];
      if(g("name")) lines.push("Имя: "+g("name"));
      if(g("phone")) lines.push("Телефон: "+g("phone"));
      if(g("brus")) lines.push("Брус: "+g("brus"));
      if(g("msg")) lines.push("Комментарий: "+g("msg"));
      window.open(f.getAttribute("data-wa")+"?text="+encodeURIComponent(lines.join("\n")),"_blank");
      var ok=$(".form__ok",f); if(ok) ok.classList.add("on");
    });
  });
})();
