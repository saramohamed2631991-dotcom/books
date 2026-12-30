/* Wix embed: <script src=".../series/embed.js" data-series="fatima"></script>
   Builds the window straight inside the Wix box, so YouTube is not nested inside a second site. */
(function(){
var me=document.currentScript,base=me.src.replace(/embed\.js.*$/,''),id=me.getAttribute('data-series'),d=document,h=d.head||d.documentElement;
d.documentElement.setAttribute('data-series',id);d.documentElement.setAttribute('data-base',base);
function meta(n,c){var m=d.createElement('meta');m.name=n;m.content=c;h.appendChild(m)}
if(!d.querySelector('meta[name=viewport]'))meta('viewport','width=device-width,initial-scale=1,viewport-fit=cover');
function add(src,next){var s=d.createElement('script');s.charset='utf-8';s.src=base+src;s.onload=next;d.body.appendChild(s)}
function go(){
 var w=d.createElement('div');
 w.innerHTML='<button type="button" class="fs" id="fs" aria-label="Full screen"><svg viewBox="0 0 20 20" fill="none" stroke="#3b2a4f" stroke-width="3" stroke-linecap="round"><path d="M2 7V2h5M13 2h5v5M18 13v5h-5M7 18H2v-5"/></svg></button><div id="scroll"></div>';
 while(w.firstChild)d.body.appendChild(w.firstChild);
 var l=d.createElement('link');l.rel='stylesheet';l.href=base+'app.css';
 l.onload=l.onerror=function(){add('data.js',function(){add('app.js')})};h.appendChild(l);
}
if(d.body)go();else d.addEventListener('DOMContentLoaded',go);
})();
