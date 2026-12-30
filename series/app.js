(function(){
var id=document.documentElement.getAttribute('data-series'),S=window.SERIES[id],B=document.documentElement.getAttribute('data-base')||'../';
var L=S.e.filter(function(e){return e[2]}),R=document.documentElement.style,cur=null,tab=null,box=document.getElementById('scroll');
R.setProperty('--a',S.th[0]);R.setProperty('--b',S.th[1]);R.setProperty('--g',S.th[2]);R.setProperty('--k',S.th[3]);
if(S.tall)document.body.classList.add('tall');
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
var seen={};try{seen=JSON.parse(localStorage.getItem('ask-seen-'+id)||'{}')}catch(e){}
function key(e){return (e[4]||0)+'-'+e[0]}
function mark(e){seen[key(e)]=1;try{localStorage.setItem('ask-seen-'+id,JSON.stringify(seen))}catch(x){}}
function wix(e){return e[2].slice(0,2)==='w:'?'b8a5da_'+e[2].slice(2):null}
function thumb(e,big){var w=wix(e);if(w)return 'https://static.wixstatic.com/media/'+w+'f000.jpg/v1/fill/w_360,h_560,al_c,q_80/p.jpg';return 'https://i.ytimg.com/vi/'+e[2]+(big?'/maxresdefault.jpg':'/mqdefault.jpg')}
var arrow='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="',end='"/></svg>';
/* groups: seasons, or 10 at a time when a series gets long */
var G=[];
if(S.seasons)Object.keys(S.seasons).forEach(function(k){var l=L.filter(function(e){return e[4]==k});if(l.length)G.push([S.seasons[k],l])});
else if(L.length>14&&!S.nonum){var m={};L.forEach(function(e){var k=Math.floor((e[0]-1)/10);(m[k]=m[k]||[]).push(e)});Object.keys(m).forEach(function(k){G.push(['Episodes '+(k*10+1)+' to '+(k*10+10),m[k]])})}
else G.push(['',L]);
tab=S.seasons?0:G.length-1;
function home(){
 cur=null;box.innerHTML='';
 var h=el('<header><div class="ttl"><h1>'+esc(S.t)+'</h1>'+(S.a?'<div class="arn" lang="ar">'+S.a+'</div>':'')+'<div class="sub">'+esc(S.s)+'</div></div><div class="cast" aria-hidden="true">'+S.c.map(function(c){return '<img src="'+B+'img/'+c+'.webp" alt="">'}).join('')+'</div></header>');
 var m=el('<main></main>');
 if(G.length>1){var t=el('<div class="tabs"></div>');G.forEach(function(x,i){var b=el('<button type="button" aria-pressed="'+(i===tab)+'">'+esc(x[0])+'</button>');b.onclick=function(){var y=box.scrollTop;tab=i;home();box.scrollTop=y};t.appendChild(b)});m.appendChild(t)}
 var list=G[tab][1],g=el('<div class="grid'+(list.length<4?' few':'')+'"></div>'),last=L[L.length-1];
 list.forEach(function(e){
  var c=el('<button type="button" class="card'+(seen[key(e)]?' seen':'')+'"><span class="pic"><img loading="lazy" alt="" src="'+thumb(e)+'"><span class="play"></span>'+(S.nonum?'':'<span class="no">Ep. '+e[0]+'</span>')+(e===last&&!S.tall?'<span class="new">New!</span>':'')+'<span class="done">'+arrow.replace('currentColor','#fff')+'M3 11l5 5L17 5'+end+'</span></span><span class="cap">'+esc(e[1])+(e[3]?'<span class="tag">Video + game</span>':'')+'</span></button>');
  if(!wix(e)&&(list.length<4||window.devicePixelRatio>1.4)){var b=new Image();b.onload=function(){if(b.naturalWidth>400)c.querySelector('img').src=b.src};b.src=thumb(e,1)}
  c.onclick=function(){open(e)};g.appendChild(c)});
 m.appendChild(g);box.appendChild(h);box.appendChild(m);
}
function open(e){
 var from=box.scrollTop;cur=e;mark(e);box.innerHTML='';var i=L.indexOf(e),w=wix(e);
 var v=w?'<video controls playsinline autoplay preload="metadata" poster="'+thumb(e)+'" src="https://video.wixstatic.com/video/'+w+'/1080p/mp4/file.mp4"></video>'
  :'<iframe src="https://www.youtube-nocookie.com/embed/'+e[2]+'?rel=0&playsinline=1&modestbranding=1&autoplay=1" title="'+esc(e[1])+'" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
 var p=el('<div class="ep"><div class="bar"><button type="button" class="pill" id="bk">'+arrow+'M12 4l-7 6 7 6'+end+'All '+(S.nonum?'videos':'episodes')+'</button>'+(e[3]?'<button type="button" class="pill" id="gg">Go to the game</button>':'')+'</div><h2>'+esc(e[1])+'</h2><div class="vid">'+v+'</div>'+(e[3]?'<div class="gh"><b>Now play the game!</b></div><div class="game"></div>':'')+'<div class="nav"></div></div>');
 p.querySelector('#bk').onclick=function(){home();box.style.scrollBehavior='auto';box.scrollTop=from;box.style.scrollBehavior=''};
 if(e[3]){var gb=p.querySelector('.game'),put=function(){if(gb.firstChild)return;gb.appendChild(el('<iframe src="'+B+'games/'+e[3]+'.html" title="Game: '+esc(e[1])+'" allow="fullscreen; autoplay" allowfullscreen></iframe>'))};
  p.querySelector('#gg').onclick=function(){put();stop();p.querySelector('.gh').scrollIntoView()};
  if('IntersectionObserver'in window){new IntersectionObserver(function(x,o){if(x[0].isIntersecting){put();o.disconnect()}},{root:box,rootMargin:'120px'}).observe(gb)}else put()}
 function stop(){var f=p.querySelector('.vid iframe'),d=p.querySelector('.vid video');if(d)d.pause();else if(f)f.src=f.src.replace('&autoplay=1','')}
 var n=p.querySelector('.nav'),a=L[i-1],z=L[i+1];
 if(a){var x=el('<button type="button" class="pill">'+arrow+'M12 4l-7 6 7 6'+end+'Previous</button>');x.onclick=function(){open(a)};n.appendChild(x)}else n.appendChild(el('<span></span>'));
 if(z){var y=el('<button type="button" class="pill">Next '+(S.nonum?'video':'episode')+arrow+'M8 4l7 6-7 6'+end+'</button>');y.onclick=function(){open(z)};n.appendChild(y)}
 box.appendChild(p);box.style.scrollBehavior='auto';box.scrollTop=0;box.style.scrollBehavior='';
}
document.getElementById('fs').onclick=function(){var d=document,r=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{var q=r.requestFullscreen||r.webkitRequestFullscreen;if(q)q.call(r);else window.open(location.href,'_blank')}};
box.addEventListener('scroll',function(){document.body.classList.toggle('down',box.scrollTop>50)},{passive:true});
home();
})();
