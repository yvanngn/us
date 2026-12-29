#!/usr/bin/env python3
"""Parcours complet : ouverture, marche, installation, contrechamp, vue de la scène. Captures dans dist/ avec --captures."""
import asyncio,os,sys
from playwright.async_api import async_playwright
U='file://'+os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'dist/index.html');CAP='--captures' in sys.argv;R=[]
def v(n,c):R.append(bool(c));print(('ok    ' if c else 'ÉCHEC ')+n)
async def main():
  async with async_playwright() as p:
    nav=await p.chromium.launch()
    async def parcours(nom,w,h):
      pg=await nav.new_page(viewport={'width':w,'height':h});err=[];pg.on('pageerror',lambda e:err.append(str(e)));pg.on('console',lambda m:err.append(m.text) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else None)
      await pg.goto(U,wait_until='domcontentloaded');await pg.evaluate('window.SANS_TUTO=true')
      async def cap(n):
        if CAP:await pg.screenshot(path=f'dist/{nom}_{n}.png')
      async def clic(x,y):
        b=await pg.locator('#cv').bounding_box();await pg.mouse.click(b['x']+x/320*b['width'],b['y']+y/144*b['height'])
      libre=lambda:pg.wait_for_function("mode==='play'&&!busy",timeout=25000)
      await pg.wait_for_timeout(500);await cap('0menu');await pg.click('#mNew');await pg.wait_for_timeout(2400);await cap('1titre')
      await pg.click('#skipBtn');await pg.wait_for_function("mode==='play'&&P.walk",timeout=9000);await pg.wait_for_timeout(500);await cap('2marche');await libre();v(nom+' : Yvan et Bogdan sont dans l’allée',await pg.evaluate("P.x===262&&B.x>P.x"));await cap('3arrivee')
      v(nom+' : 8 images de marche différentes',await pg.evaluate("(()=>{for(let i=0;i<8;i++)drawProfil('yvan',100,140,i,1);return new Set([...Array(8).keys()].map(i=>SPRITES['yvan_p'+i].toDataURL())).size>=6})()"))
      await clic(216,110);await pg.wait_for_function("speech&&speech.text.startsWith('Et voici')",timeout=25000);await cap('3ouvreuse');await libre();v(nom+' : l’ouvreuse place et donne le fascicule',await pg.evaluate("S.f.tOuvreuse&&S.inv.includes('fascicule')"))
      await clic(160,126);await pg.wait_for_function("S.room==='places'",timeout=15000);await pg.wait_for_function("speech&&speech.who==='bogdan'&&speech.n>9");await pg.wait_for_timeout(450);await cap('4dialogue');await libre();v(nom+' : installés, tâche cochée',await pg.evaluate("S.f.tPlace"));v(nom+' : manteau posé, Bogdan a soif',await pg.evaluate("S.f.manteau&&S.f.soif"));await pg.evaluate("t=780*3");await pg.wait_for_timeout(300);await cap('5places')
      async def va(piece):await pg.wait_for_function(f"S.room==='{piece}'&&!busy",timeout=15000);await pg.wait_for_timeout(200)
      async def choisir(i):await pg.wait_for_selector('#choix button',timeout=15000);await pg.locator('#choix button').nth(i).click()
      await clic(295,55);await va('couloir');await cap('8couloir');await clic(265,70);await va('bar');await cap('9bar');await clic(156,78);await choisir(1);await libre();v(nom+' : sans sous, pas de boisson',await pg.evaluate("S.f.sansSous&&!S.inv.includes('boisson')"))
      await clic(285,60);await va('balcon');await cap('10balcon');await clic(120,80);await libre();v(nom+' : on regarde les bâtiments',await pg.evaluate("lastSay.text.includes('théâtre')"));await clic(305,70);await va('bar');await clic(20,70);await va('couloir');await clic(40,70);await va('places')
      await clic(122,74);await libre();v(nom+' : pièces trouvées dans le manteau',await pg.evaluate("S.inv.includes('pieces')"))
      await pg.evaluate("S.room='bar';P.x=P.tx=150;P.y=P.ty=138");await clic(156,78);await choisir(1);await libre();v(nom+' : boisson payée',await pg.evaluate("S.inv.includes('boisson')&&!S.inv.includes('pieces')"));await cap('11boisson')
      await pg.evaluate("S.room='places'");await clic(70,45);await libre();v(nom+' : Bogdan a sa boisson',await pg.evaluate("S.f.tBoisson&&!S.inv.includes('boisson')"))
      v(nom+' : Bogdan a une envie pressante',await pg.evaluate("S.f.envie"));await clic(20,140);await pg.wait_for_function("S.room==='vue'&&!busy");await pg.wait_for_timeout(200);await cap('7vue');await clic(160,94);await libre();v(nom+' : trop timide avant la pièce',await pg.evaluate("lastSay.text.includes('timide')&&!celineRegard"))
      async def salle(x):await pg.evaluate(f"S.room='{x}';P.x=P.tx=190;P.y=P.ty=132")
      await salle('couloir');await clic(211,105);await libre();v(nom+' : poubelle refusée sans raison',await pg.evaluate("!S.inv.includes('programme')"))
      await salle('places');await clic(234,50);await libre();await pg.click('#inv .slot:nth-child(2)');await clic(234,50);await libre();v(nom+' : Yvan garde son fascicule',await pg.evaluate("S.f.sansProg&&S.inv.includes('fascicule')&&lastSay.text.includes('souvenir')"))
      await salle('couloir');await pg.wait_for_timeout(200);await cap('12poubelle');await clic(211,105);await libre();v(nom+' : programme trouvé',await pg.evaluate("S.inv.includes('programme')"))
      await salle('places');await clic(234,50);await libre();v(nom+' : bouteille reçue',await pg.evaluate("S.inv.includes('bouteille')&&!S.inv.includes('programme')"))
      await clic(70,45);await pg.wait_for_function("cacheK===1",timeout=15000);await pg.wait_for_timeout(300);await cap('13cache');await pg.wait_for_function("S.f.noir",timeout=25000);await pg.wait_for_timeout(1700);await cap('14noir');await pg.wait_for_function("rideauK>.4",timeout=15000);await cap('15rideau')
      await pg.wait_for_function("celineRegard===1",timeout=25000);await pg.wait_for_timeout(500);await cap('16regard');v(nom+' : bouteille gardée, Céline se retourne',await pg.evaluate("S.f.spectacle&&S.inv.includes('pleine')"))
      await pg.click('#skipBtn');await pg.wait_for_function("S.f.entracte",timeout=25000);await libre();await pg.wait_for_timeout(200);await cap('18entracte');v(nom+' : entracte dans le couloir',await pg.evaluate("S.room==='couloir'&&lastSay.text.includes('plus jeune')"))
      await clic(152,90);await libre();v(nom+' : trop timide',await pg.evaluate("lastSay.text.includes('timide')"));await clic(178,85);await libre();v(nom+' : plutôt la mère',await pg.evaluate("lastSay.text.includes('sa mère')"))
      await clic(30,60);await libre();v(nom+' : porte fermée pendant la bagarre',await pg.evaluate("S.room==='couloir'"))
      await pg.evaluate("S.room='bar';P.x=P.tx=240;P.y=P.ty=136");await clic(285,60);await pg.wait_for_function("S.f.vuBagarre&&!busy",timeout=25000);await cap('19bagarre')
      async def bout():await pg.click('#inv .slot:nth-child(3)')
      await bout();await clic(143,105);await libre();v(nom+' : pas sur le fan de Big Bang',await pg.evaluate("lastSay.text.includes('dégoûtant')&&S.inv.includes('pleine')"))
      if not await pg.evaluate("pending==='pleine'"):await bout()
      await clic(172,105);await pg.wait_for_function("pleurs===1",timeout=20000);await pg.wait_for_timeout(500);await cap('20pleurs');await libre();v(nom+' : il part en pleurant, bagarre finie',await pg.evaluate("S.f.tBagarre&&!S.inv.includes('pleine')"))
      await pg.evaluate("S.room='couloir';save()")
      v(nom+' : pas de défilement horizontal',await pg.evaluate("document.documentElement.scrollWidth<=innerWidth"))
      await pg.reload(wait_until='domcontentloaded');await pg.click('#mCont');await pg.wait_for_timeout(200);v(nom+' : la partie reprend',await pg.evaluate("mode==='play'&&S.room==='couloir'"));v(nom+' : aucune erreur',not err);print(*err[:3]);await pg.close()
    async def fin(nom,w,h):
      pg=await nav.new_page(viewport={'width':w,'height':h});err=[];pg.on('pageerror',lambda e:err.append(str(e)));await pg.goto(U,wait_until='domcontentloaded')
      async def cap(n):
        if CAP:await pg.screenshot(path=f'dist/{nom}_{n}.png')
      async def clic(x,y):
        b=await pg.locator('#cv').bounding_box();await pg.mouse.click(b['x']+x/320*b['width'],b['y']+y/144*b['height'])
      await pg.wait_for_timeout(300);await cap('20menu');await pg.fill('#vol_mus','25');v(nom+' : volume de la musique',await pg.evaluate("VOL.mus===.25&&JSON.parse(localStorage.getItem('chatelet_vol')).mus===.25"));await pg.click('#on_sfx');v(nom+' : bruitages coupés',await pg.evaluate("!VOL.sfxOn&&VOL.musOn"));await pg.click('#on_sfx')
      await pg.evaluate("S=defState();S.started=true;Object.assign(S.f,{tOuvreuse:true,tPlace:true,manteau:true,entracte:true,acte2:true,dehors:true});reprendre()");await pg.wait_for_function("DESC.on",timeout=25000)
      v(nom+' : 24 personnes, une seule par description',await pg.evaluate("DESC.gens.length===24&&CIBLES.every(c=>DESC.gens.filter(g=>c.ok(FICHES[g.id])).length===1)"));await pg.wait_for_timeout(500);await cap('21foule')
      await clic(*await pg.evaluate("posFoule(DESC.gens.filter(g=>g.cible===undefined).sort((a,b)=>Math.hypot(posFoule(b)[0]-posCible()[0],posFoule(b)[1]-posCible()[1])-Math.hypot(posFoule(a)[0]-posCible()[0],posFoule(a)[1]-posCible()[1]))[0])"));v(nom+' : mauvaise personne non comptée',await pg.evaluate("DESC.n===0&&DESC.err===1"))
      for i in range(7):
        await pg.wait_for_function("DESC.on&&!DESC.change",timeout=9000);await clic(*await pg.evaluate("posCible()"));v(nom+f' : personne {i+1} trouvée',await pg.evaluate("DESC.n")==i+1)
        if i==2:await pg.wait_for_timeout(700);await cap('22tourne')
      await pg.wait_for_function("enBas===2",timeout=20000);await cap('23bas');await pg.wait_for_function("S.room==='rue'&&yDir===1&&!yMarche",timeout=25000);await cap('24rue');await pg.wait_for_function("triste===1",timeout=25000);await pg.wait_for_timeout(300);await cap('25triste')
      await pg.wait_for_function("S.f.fin&&!busy",timeout=25000);v(nom+' : fin du chapitre dans la rue',await pg.evaluate("S.room==='rue'"));v(nom+' : pas d’erreur à la fin',not err);print(*err[:2]);await pg.close()
    async def raccourcis(nom,w,h):
      pg=await nav.new_page(viewport={'width':w,'height':h});err=[];pg.on('pageerror',lambda e:err.append(str(e)));pg.on('console',lambda m:err.append(m.text) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else None);await pg.goto(U,wait_until='domcontentloaded')
      ATT=["S.room==='arrivee'&&!busy&&O.x===216","S.room==='places'&&!busy&&S.f.soif&&!S.f.envie","S.room==='places'&&!busy&&S.f.envie","S.room==='vue'&&celineRegard===1","S.room==='couloir'&&!busy&&S.inv.includes('pleine')","S.room==='balcon'&&S.f.vuBagarre&&!busy","S.room==='vue'&&S.f.acte2&&celineRegard===1","S.room==='descente'&&DESC.on","S.room==='rue'&&yMarche"]
      for i,a in enumerate(ATT):
        await pg.evaluate("openMenu()");await pg.click('#mScn')
        if i==1 and CAP:await pg.wait_for_timeout(200);await pg.screenshot(path=f'dist/{nom}_30scenes.png')
        await pg.click(f'#scn [data-s="{i}"]');await pg.wait_for_function(a,timeout=25000);v(nom+f' : raccourci {i+1}',True)
        if i not in (0,1,2,4,5):await pg.reload(wait_until='domcontentloaded')
      # quitter le mini-jeu par le menu
      await pg.evaluate("openMenu()");await pg.click('#mScn');await pg.click('#scn [data-s="7"]');await pg.wait_for_function("DESC.on",timeout=25000);await pg.click('#menuBtn');await pg.click('#mScn');await pg.click('#scn [data-s="4"]');v(nom+' : du mini-jeu à l’entracte',await pg.evaluate("S.room==='couloir'&&!busy&&!DESC.on"))
      for double in (False,True):
        await pg.evaluate("S.room='couloir';P.x=P.tx=40;P.y=P.ty=132");b=await pg.locator('#cv').bounding_box();x,y=b['x']+265/320*b['width'],b['y']+70/144*b['height']
        await pg.mouse.click(x,y)
        if double:await pg.wait_for_timeout(120);await pg.mouse.click(x,y)
        await pg.wait_for_timeout(900);v(nom+(' : double clic, sortie immédiate' if double else ' : simple clic, Yvan marche'),await pg.evaluate("S.room")==('bar' if double else 'couloir'));await pg.wait_for_function("S.room==='bar'&&!busy",timeout=15000)
      v(nom+' : raccourcis sans erreur',not err);print(*err[:2]);await pg.close()
    G=[g for g in sys.argv[1:] if not g.startswith('--')] or ['mdp','raccourcis','fin','parcours']
    if 'raccourcis' in G:await asyncio.gather(raccourcis('bureau',1280,800),raccourcis('mobile',390,800))
    if 'mdp' in G:
      import subprocess,shutil
      R0=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));out=os.path.join(R0,'dist/protege.html')
      subprocess.run([sys.executable,os.path.join(R0,'tools/chiffrer.py'),os.path.join(R0,'dist/index.html'),out],env={**os.environ,'MOT_DE_PASSE':'Éléphant'},check=True,capture_output=True)
      pg=await nav.new_page(viewport={'width':390,'height':800});err=[];pg.on('pageerror',lambda e:err.append(str(e)));await pg.goto('file://'+out,wait_until='domcontentloaded')
      v('mdp : le jeu est illisible sans mot de passe','Bogdan' not in open(out,encoding='utf-8').read())
      if CAP:await pg.screenshot(path='dist/mdp.png')
      await pg.fill('#p','faux');await pg.click('form button');await pg.wait_for_function("document.getElementById('m').textContent.includes('incorrect')");v('mdp : mauvais mot de passe refusé',True)
      await pg.fill('#p','elephant ');await pg.click('form button');await pg.wait_for_selector('#mNew');v('mdp : accepté sans accent ni majuscule',True)
      await pg.reload(wait_until='domcontentloaded');await pg.wait_for_selector('#mNew');v('mdp : retenu au retour, sans erreur',not err);print(*err[:2]);await pg.close()
    if 'fin' in G:await asyncio.gather(fin('bureau',1280,800),fin('mobile',390,800))
    if 'parcours' in G:await asyncio.gather(parcours('bureau',1280,800),parcours('mobile',390,800))
    await nav.close()
  print(sum(R),'/',len(R),'vérifications');sys.exit(0 if all(R) else 1)
asyncio.run(main())
