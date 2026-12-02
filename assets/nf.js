(function(){
  /* NF-2 (1 Dec 2026): window.ATHENA_NF tells the visit counter to wait - a reader forwarded to the right page is counted there,
     only a real miss is counted as "page not found" (event athena-nf-miss) */
  function miss(){ window.ATHENA_NF="miss"; try{ document.dispatchEvent(new Event("athena-nf-miss")); }catch(e){} }
  window.ATHENA_NF="pending";
  try{
    var p=location.pathname, q=location.search||"", h=location.hash||"", c=[];
    function add(x){ if(x && x!==p && c.indexOf(x)<0) c.push(x); }
    var s=p.replace(/\/{2,}/g,"/");
    /* NF-3 (2 Dec 2026): mail programs sometimes glue their tracking onto a link ("/&source=gmail&ust=...&sa=E", arriving as
       /%26source%3Dgmail...): drop everything from the first '&' or '?' that ended up inside the path, then try the clean address */
    var t=s.split(/%26|&|%3F/i)[0];
    if(t!==s){ s=t||"/"; add(s); }
    add(s);
    add(s.replace(/(\.html?)\/+$/i,"$1"));
    add(s.replace(/\.htm$/i,".html"));
    if(!/\.[a-z0-9]{2,5}$/i.test(s)){ add(s.replace(/\/+$/,"")+".html"); add(s.replace(/\/+$/,"")+"/index.html"); }
    add(s.toLowerCase());
    add(s.toLowerCase().replace(/(\.html?)\/+$/i,"$1"));
    var i=0;
    function next(){
      if(i>=c.length){ miss(); return; }
      var u=c[i++];
      fetch(u,{method:"HEAD",cache:"no-store",redirect:"follow"}).then(function(r){
        if(r.ok){ location.replace(u+q+h); } else { next(); }
      }).catch(next);
    }
    next();
  }catch(e){ miss(); }
})();
