#!/usr/bin/env python3
"""Copie de prévisualisation, sans éditeur ni documentation interne. Ne déploie rien."""
from pathlib import Path
import argparse, re, shutil
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('destination',help='Répertoire de sortie neuf, extérieur au dossier source')
a=parser.parse_args();src=Path(__file__).resolve().parent;dst=Path(a.destination).resolve()
if dst.exists() or dst==src or src in dst.parents: parser.error('Choisir un nouveau répertoire extérieur à la source.')
files=sorted(src.rglob('*.html'))
for p in files:
 rel=p.relative_to(src);q=dst/rel;q.parent.mkdir(parents=True,exist_ok=True)
 s=p.read_text(encoding='utf-8');s=re.sub(r'<script\b[^>]*\bsrc=["\'][^"\']*assets/editor\.js["\'][^>]*>\s*</script>','',s,flags=re.I)
 if 'noindex' not in s: raise RuntimeError(f'noindex absent: {rel}')
 q.write_text(s,encoding='utf-8')
shutil.copytree(src/'assets',dst/'assets',ignore=shutil.ignore_patterns('editor.js'))
print(f'{len(files)} pages copiées dans {dst}. Prévisualisation uniquement, indexation désactivée.')
