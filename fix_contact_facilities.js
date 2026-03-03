const fs = require('fs');
const path = require('path');

const dir = 'c:\\\\Users\\\\HP\\\\OneDrive\\\\Desktop\\\\Origin Of Knowledge';
const indexHtml = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

// Get CSS from index.html
const startCss = indexHtml.indexOf('/* ══════════════════════════════════════════════\n   ٹاپ یوٹلیٹی بار');
const endCss = indexHtml.indexOf('/* ══════════════════════════════════════════════\n     🦸 سیکشن 1: ہیرو');
const extractedCss = indexHtml.substring(startCss, endCss);

// Get HTML from index.html
const startHtml = indexHtml.indexOf('<!-- کسٹم کرسر ایلیمنٹس -->');
const endHtml = indexHtml.indexOf('<!-- نیوز ٹکر -->');
const extractedHtml = indexHtml.substring(startHtml, endHtml);

// 1. Fix contact.html layout and CSS
let contactHtml = fs.readFileSync(path.join(dir, 'contact.html'), 'utf8');
const contactStartCss = contactHtml.indexOf('/* --- سکرول پروگریس بار --- */');
const contactEndCss = contactHtml.indexOf('/* --- ہیرو سیکشن --- */');
contactHtml = contactHtml.substring(0, contactStartCss) + extractedCss + contactHtml.substring(contactEndCss);

const contactStartHtml = contactHtml.indexOf('<!-- سکرول پروگریس بار -->');
const contactEndHtml = contactHtml.indexOf('<!-- ═══════════════════════════════════════ -->\n    <!--            ہیرو سیکشن');
contactHtml = contactHtml.substring(0, contactStartHtml) + extractedHtml + contactHtml.substring(contactEndHtml);

fs.writeFileSync(path.join(dir, 'contact.html'), contactHtml, 'utf8');
console.log("Successfully rebuilt contact.html layout and CSS headers from index.html.");
