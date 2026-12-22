#!/usr/bin/env python3
"""Parcours complet : ouverture, marche, installation, contrechamp, vue de la scène. Captures dans dist/ avec --captures."""
import asyncio,os,sys
from playwright.async_api import async_playwright
U='file://'+os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'dist/index.html');CAP='--captures' in sys.argv;R=[]
def v(n,c):R.append(bool(c));print(('ok    ' if c else 'ÉCHEC ')+n)
async def main():
  async with async_playwright() as p:
    nav=await p.chromium.launch()
    for nom,(w,h) in {'bureau':(1280,800),'mobile':(390,800)}.items():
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
      await pg.evaluate("S.room='places'");await clic(182,45);await libre();v(nom+' : Bogdan a sa boisson',await pg.evaluate("S.f.tBoisson&&!S.inv.includes('boisson')"))
      await clic(182,45);await pg.wait_for_selector('#choix button');await cap('6choix');await pg.click('#choix button');await libre();v(nom+' : Bogdan répond',await pg.evaluate("lastSay.who==='bogdan'"))
      await clic(94,95);await libre();v(nom+' : Céline sourit',await pg.evaluate("lastSay.text.includes('sourit')"))
      await clic(20,140);await pg.wait_for_function("S.room==='vue'&&!busy");await cap('7vue');await clic(160,140);await pg.wait_for_function("S.room==='places'&&!busy")
      v(nom+' : pas de défilement horizontal',await pg.evaluate("document.documentElement.scrollWidth<=innerWidth"))
      await pg.reload(wait_until='domcontentloaded');await pg.click('#mCont');await pg.wait_for_timeout(200);v(nom+' : la partie reprend',await pg.evaluate("mode==='play'&&S.room==='places'"));v(nom+' : aucune erreur',not err);print(*err[:3]);await pg.close()
    await nav.close()
  print(sum(R),'/',len(R),'vérifications');sys.exit(0 if all(R) else 1)
asyncio.run(main())
