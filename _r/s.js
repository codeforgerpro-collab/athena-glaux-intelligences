/* READ-1: counts a reader once per page, only after 5 seconds on screen or a scroll, click, tap or key. No cookies. */
(function(){var d=0;function f(){if(d)return;d=1;try{var s=location.pathname.split('/').filter(Boolean);
if(s.length&&/^[a-z]{2}(-[a-z]{2})?$/.test(s[0]))s.shift();var c=s.length>1?s[0]:(s[0]||'index').replace(/\.html?$/,'');
if(c==='index')c='home';c=c.toLowerCase().replace(/[^a-z0-9-]/g,'-').slice(0,40)||'home';
var i=new Image();i.src='/_r/'+c+'.gif?t='+Date.now();}catch(e){}}
setTimeout(function(){if(!document.hidden)f()},5000);
['scroll','click','touchstart','keydown'].forEach(function(e){addEventListener(e,f,{once:true,passive:true})});})();
