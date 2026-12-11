#!/usr/bin/env bash
# NeoMaths — reconstruction complète
#  1. exporte le contenu des fiches en JSON
#  2. génère les 16 PDF
#  3. génère les 9 pages HTML + l'index de recherche
#  4. génère le sitemap
set -euo pipefail
cd "$(dirname "$0")"

echo "▸ Export du contenu"
node -e "
const fs=require('fs');
const sh=require('./tools/content/sheets.js');
const fg=require('./tools/content/figures.js');
fs.writeFileSync('./tools/content/sheets.json', JSON.stringify(sh,null,1));
fs.mkdirSync('./tools/content/figs',{recursive:true});
for (const [k,fn] of Object.entries(fg)) fs.writeFileSync('./tools/content/figs/'+k+'.svg', fn());
console.log('   ', sh.length, 'fiches exportées');
"

echo "▸ Génération des PDF"
python3 tools/make_pdfs.py

echo "▸ Validation de la banque de questions"
python3 tools/validate_quiz.py

echo "▸ Génération du site"
node build/build.js

echo "▸ Sitemap"
python3 tools/make_sitemap.py

echo "✓ Terminé"
