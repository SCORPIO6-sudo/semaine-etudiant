/* Accès administrateur : un code secret, tapé une fois, ouvre la clé gardée ici chiffrée (PBKDF2 + AES-GCM). Le code n'est écrit nulle part. */
const COFFRE={s:'X+S873giCu2uzefWO/phHA==',i:'dZf9K2umnyp3uYBJ',c:'ScwBT8YPoAGwI6keFN00X3iGo3VFvcxVQiyFYigWUKOGv7jXJkxlul5qWCC3xzRA'};
async function ouvreCoffre(code){const o=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0)),t=new TextEncoder(),z=crypto.subtle;
const k=await z.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:o(COFFRE.s),iterations:1e6},await z.importKey('raw',t.encode(code),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['decrypt']);
return new TextDecoder().decode(await z.decrypt({name:'AES-GCM',iv:o(COFFRE.i)},k,o(COFFRE.c)))}
async function accesAdmin(){const t=prompt('Tape le code secret des administrateurs :');if(!t)return;
let k=(/[0-9a-f]{32}/.exec(t)||[])[0]; // un ancien lien secret marche aussi
if(!k){try{k=await ouvreCoffre(t.toUpperCase().replace(/[^A-Z0-9]/g,''))}catch{return alert("Ce code n'est pas bon. Vérifie les lettres et recommence.")}}
try{const r=await fetch('https://script.google.com/macros/s/AKfycbzEkhRsJsvBcj_tQtQCGmIhMChVnF4ky7Ukv1HTkSMXJp47N3-j0h1euLHakoPCDwfKIQ/exec',{credentials:'omit',method:'POST',body:JSON.stringify({f:'lire',k})}).then(r=>r.json());
if(r.erreur)throw 0;if(!r.r.admin)return alert('Cet accès a été coupé. Demande le nouveau code.');
localStorage.setItem('cle-admin',k);alert("C'est bon, tu es administrateur sur cet appareil.");location.reload()}catch{alert('La connexion est difficile. Recommence.')}}
// Google refuse d'écrire (espace plein, accès retiré) : le dire, au lieu d'accuser la connexion.
function refus(m){if(!/^Réservé|^Demande refusée/.test(m))setTimeout(()=>alert("Non enregistré. Ce n'est pas ta connexion : l'espace Google de l'application est plein ou bloqué. Préviens Ndeye Bineta."),50)}
