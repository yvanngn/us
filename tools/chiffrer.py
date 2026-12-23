#!/usr/bin/env python3
"""Chiffre dist/index.html avec le mot de passe du jeu (variable MOT_DE_PASSE) -> page publique illisible sans lui.
Usage : MOT_DE_PASSE=... python3 tools/chiffrer.py dist/index.html site/index.html
AES-256-GCM, clé dérivée par PBKDF2-SHA256 (déchiffrée dans le navigateur avec WebCrypto)."""
import os, sys, base64, json, unicodedata
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
src, dst = sys.argv[1], sys.argv[2]
mdp = os.environ.get('MOT_DE_PASSE', '')
if not mdp: sys.exit('MOT_DE_PASSE manquant')
ITER = 300000
# accents, majuscules et espaces ignorés : même règle dans la page (fonction n)
mdp = ''.join(c for c in unicodedata.normalize('NFD', mdp) if not 0x300 <= ord(c) <= 0x36f).lower().strip()
sel, iv = os.urandom(16), os.urandom(12)
cle = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=sel, iterations=ITER).derive(mdp.encode())
ct = AESGCM(cle).encrypt(iv, open(src, 'rb').read(), None)
b = lambda x: base64.b64encode(x).decode()
D = json.dumps({'s': b(sel), 'i': b(iv), 'n': ITER, 'c': b(ct)})
page = r'''<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Une soirée au Châtelet</title>
<link rel="icon" type="image/png" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/icon-192.png">
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at top,#4a0f1a,#14050a 75%);color:#ffe3a0;font:18px/1.5 Georgia,serif}
form{text-align:center;padding:16px}input{font:inherit;padding:8px;width:16em;max-width:80vw}button{font:inherit;padding:8px 14px;margin-left:6px}#m{color:#ff9a9a;min-height:1.5em}</style></head>
<body><form id="f"><img src="icons/icon-192.png" alt="" width="120" height="120" style="border-radius:16px;border:2px solid #d8a94e"><h1 style="font-size:1.7em;margin:.5em 0">Une soirée au Châtelet</h1><p><label for="p">Mot de passe</label></p><input id="p" type="password" autocomplete="current-password"><button>Entrer</button><p id="m"></p></form>
<script>
(()=>{
const D=__DONNEES__, K='chatelet_mdp', u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const n=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
async function ouvrir(mdp){ mdp=n(mdp); const k0=await crypto.subtle.importKey('raw',new TextEncoder().encode(mdp),'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:u(D.s),iterations:D.n,hash:'SHA-256'},k0,{name:'AES-GCM',length:256},false,['decrypt']);
  const h=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u(D.i)},k,u(D.c)));
  try{ localStorage.setItem(K,mdp); }catch(e){} document.open(); document.write(h); document.close(); }
const f=document.getElementById('f'), m=document.getElementById('m');
f.onsubmit=e=>{ e.preventDefault(); m.textContent='…'; ouvrir(document.getElementById('p').value).catch(()=>{ m.textContent='Mot de passe incorrect.'; }); };
let s=null; try{ s=localStorage.getItem(K); }catch(e){} if(s) ouvrir(s).catch(()=>{ try{ localStorage.removeItem(K); }catch(e){} });
})();
</script></body></html>'''.replace('__DONNEES__', D)
os.makedirs(os.path.dirname(dst) or '.', exist_ok=True)
open(dst, 'w', encoding='utf-8').write(page)
print(dst, len(page)//1024, 'Ko')
