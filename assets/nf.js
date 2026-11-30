(function(){
  try{
    var p=location.pathname, q=location.search||"", h=location.hash||"", c=[];
    function add(x){ if(x && x!==p && c.indexOf(x)<0) c.push(x); }
    var s=p.replace(/\/{2,}/g,"/");
    add(s);
    add(s.replace(/(\.html?)\/+$/i,"$1"));
    add(s.replace(/\.htm$/i,".html"));
    if(!/\.[a-z0-9]{2,5}$/i.test(s)){ add(s.replace(/\/+$/,"")+".html"); add(s.replace(/\/+$/,"")+"/index.html"); }
    add(s.toLowerCase());
    add(s.toLowerCase().replace(/(\.html?)\/+$/i,"$1"));
    var i=0;
    function next(){
      if(i>=c.length) return;
      var u=c[i++];
      fetch(u,{method:"HEAD",cache:"no-store",redirect:"follow"}).then(function(r){
        if(r.ok){ location.replace(u+q+h); } else { next(); }
      }).catch(next);
    }
    next();
  }catch(e){}
})();
