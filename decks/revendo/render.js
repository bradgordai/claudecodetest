const puppeteer = require('/tmp/node_modules/puppeteer');
const path = require('path');
const fs = require('fs');

const DECK = 'file://' + path.resolve(__dirname, 'deck.html');
const OUT = path.resolve(__dirname, 'out');
fs.mkdirSync(OUT, {recursive:true});

(async () => {
  const b = await puppeteer.launch({headless:'new', args:['--no-sandbox','--disable-setuid-sandbox','--disable-dev-shm-usage','--font-render-hinting=none']});
  const pg = await b.newPage();
  await pg.setViewport({width:1280, height:720, deviceScaleFactor:2});
  await pg.goto(DECK, {waitUntil:'networkidle0'});
  await pg.evaluateHandle('document.fonts.ready');
  await new Promise(r=>setTimeout(r,400));

  // per-slide PNGs for QC
  const slides = await pg.$$('.slide');
  for (let i=0;i<slides.length;i++){
    await slides[i].screenshot({path: path.join(OUT, `slide${String(i+1).padStart(2,'0')}.png`)});
  }
  console.log('rendered', slides.length, 'slide PNGs');

  // combined PDF, one slide per page
  await pg.pdf({
    path: path.join(OUT,'Revendo_PierProtect_Deck_v01.pdf'),
    width:'1280px', height:'720px', printBackground:true, pageRanges:'1-12'
  });
  console.log('PDF written');
  await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
