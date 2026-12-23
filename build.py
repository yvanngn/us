#!/usr/bin/env python3
"""Assemble src/ : dist/index.html (page complète) et dist/chatelet.html (contenu seul, pour la publication claude.ai)."""
import os,re
ICI=os.path.dirname(os.path.abspath(__file__));SRC=os.path.join(ICI,'src')
lire=lambda p:open(os.path.join(SRC,p),encoding='utf-8').read()
V=open(os.path.join(ICI,'VERSION')).read().strip()
ordre=[l.strip() for l in lire('ordre.txt').splitlines() if l.strip() and l[0]!='#']
html=lire('index.html').replace('/*@CSS*/',lire('css/style.css')).replace('/*@JS*/',''.join(lire(p)+'\n' for p in ordre)).replace('__VERSION__',V)
os.makedirs(os.path.join(ICI,'dist'),exist_ok=True)
open(os.path.join(ICI,'dist/index.html'),'w',encoding='utf-8').write(html)
open(os.path.join(ICI,'dist/chatelet.html'),'w',encoding='utf-8').write(re.sub(r'</?(?:html|head|body)[^>]*>|<!doctype html>|<link rel="icon".*?icon-192.png">(?=\n)|<meta (?:charset|name="viewport")[^>]*>','',html))
import shutil;shutil.copytree(os.path.join(ICI,'src/icons'),os.path.join(ICI,'dist/icons'),dirs_exist_ok=True) if os.path.isdir(os.path.join(ICI,'src/icons')) else None
print('v'+V,len(html)//1024,'Ko')
