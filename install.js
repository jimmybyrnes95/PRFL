// offline copy, the Android install button, and fresh numbers when the app is opened again
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));
let ask;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;document.documentElement.classList.add('can')});
document.addEventListener('click',e=>{if(e.target.id==='install'&&ask){ask.prompt();ask=null;document.documentElement.classList.remove('can')}});
let left=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)left=Date.now();else if(left&&Date.now()-left>36e5&&navigator.onLine)location.reload()});
