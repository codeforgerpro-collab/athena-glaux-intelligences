(function(){var d=document.documentElement,m=null,ok={classic:1,night:1,aegean:1,future:1,neon:1,contrast:1};
try{m=localStorage.getItem("athena-site-mode");if(!m){var o=localStorage.getItem("athena-site-theme");m=o==="dark"?"night":o==="light"?"classic":null;}}catch(e){}
if(ok[m]){d.setAttribute("data-theme",m);d.setAttribute("data-tone",{night:1,future:1,neon:1}[m]?"dark":"light");}
var z=[0.85,0.92,1,1.1,1.2,1.35],i=2;try{var s=parseInt(localStorage.getItem("athena-text-size"),10);if(s>=0&&s<z.length)i=s;}catch(e){}
if(i!==2)d.style.zoom=z[i];d.setAttribute("data-tsz",i);})();
/* SEASON-1: a greeting by the visitor's own calendar. 24-26 Dec: Christmas. 27 Dec - 6 Jan: New Year. Gone on 7 Jan. No cookies, nothing stored. */
(function(){try{var d=new Date(),m=d.getMonth()+1,a=d.getDate(),k=m===12&&a>=24&&a<=26?"x":(m===12&&a>=27)||(m===1&&a<=6)?"n":"";if(!k)return;
var r=document.documentElement,p=0;try{p=performance.getEntriesByType("paint").length}catch(e){}
r.setAttribute("data-season",k);r.setAttribute("data-season-at",p?"foot":"top");
r.style.setProperty("--season-y",'"'+(m===12?d.getFullYear()+1:d.getFullYear())+'"')}catch(e){}})();
