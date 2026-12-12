#!/usr/bin/env node
/**
 * Batch 1 Contract Verification Script
 * 
 * Verifies WI-1, WI-5, WI-8, WI-9 against live database and rendered HTML.
 * Usage: node scripts/verify-contract.mjs [--wi <n>] [--base http://localhost:3000]
 */

import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Parse args
const args = process.argv.slice(2);
const wiFilter = args.includes('--wi') ? args[args.indexOf('--wi') + 1] : null;
const baseUrl = args.includes('--base') ? args[args.indexOf('--base') + 1] : 'http://localhost:3000';

// Load env
const envPath = join(__dirname, '..', '.env.local');
let SUPABASE_URL, SUPABASE_ANON_KEY;
try {
  const envContent = readFileSync(envPath, 'utf-8');
  SUPABASE_URL = envContent.match(/NEXT_PUBLIC_SUPABASE_URL=(.+)/)?.[1]?.trim();
  SUPABASE_ANON_KEY = envContent.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.+)/)?.[1]?.trim();
} catch (err) {
  console.error('❌ Failed to read .env.local:', err.message);
  process.exit(1);
}

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('❌ Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local');
  process.exit(1);
}

const supabaseHeaders = {
  'apikey': SUPABASE_ANON_KEY,
  'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json'
};

// Helper: query Supabase
async function query(table, select = '*', filters = {}) {
  let url = `${SUPABASE_URL}/rest/v1/${table}?select=${select}`;
  for (const [key, value] of Object.entries(filters)) {
    url += `&${key}=eq.${value}`;
  }
  const res = await fetch(url, { headers: supabaseHeaders });
  if (!res.ok) throw new Error(`Query ${table} failed: ${res.status} ${await res.text()}`);
  return res.json();
}

// Helper: count rows
async function count(table, filters = {}) {
  let url = `${SUPABASE_URL}/rest/v1/${table}?select=*`;
  for (const [key, value] of Object.entries(filters)) {
    url += `&${key}=eq.${value}`;
  }
  const res = await fetch(url, { headers: { ...supabaseHeaders, 'Prefer': 'count=exact' }, method: 'HEAD' });
  if (!res.ok) throw new Error(`Count ${table} failed: ${res.status}`);
  return parseInt(res.headers.get('content-range')?.split('/')[1] || '0');
}

// Helper: fetch HTML
async function fetchHtml(path) {
  const url = `${baseUrl}${path}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Fetch ${path} failed: ${res.status}`);
  return res.text();
}

// Helper: check if section rendered
function hasSectionInHtml(html, sectionKey) {
  const markers = {
    'nav_cards': 'service-nav',
    'info_cards': 'service-info',
    'service_packages': 'pricing',
    'testimonials': 'testimonial',
    'gallery': 'gallery-item',
    'faq': 'faq-item',
    'promotions': 'promotion',
    'hero': 'hero-section'
  };
  const marker = markers[sectionKey] || sectionKey;
  return html.includes(`id="${marker}"`) || html.includes(`data-section="${sectionKey}"`);
}

const results = [];

function addResult(wi, test, observed, expected, status) {
  results.push({ wi, test, observed, expected, status });
}

console.log('🔍 Batch 1 Contract Verification\n');
console.log(`Base URL: ${baseUrl}`);
console.log(`Supabase: ${SUPABASE_URL}\n`);

// WI-1: Gallery central page
if (!wiFilter || wiFilter === '1') {
  console.log('▶ WI-1: Gallery central page');
  try {
    const expectedGalleryCount = await count('gallery', { is_active: 'true', show_in_gallery_page: 'true' });
    const galleryHtml = await fetchHtml('/gallery');
    const galleryItemMatches = galleryHtml.match(/class="[^"]*gallery-item[^"]*"/g) || [];
    const observedCount = galleryItemMatches.length;
    
    addResult('WI-1', 'Gallery page item count', observedCount, expectedGalleryCount,
      observedCount === expectedGalleryCount ? 'PASS' : 'FAIL');
    
    const pages = await query('website_pages', 'id,slug', { is_active: 'true' });
    const loungePage = pages.find(p => p.slug === 'experiences/lounge');
    
    if (loungePage) {
      const loungeGalleryCount = await count('gallery', { is_active: 'true', page_id: loungePage.id });
      const loungeHtml = await fetchHtml(`/${loungePage.slug}`);
      const loungeGalleryItems = loungeHtml.match(/class="[^"]*gallery-item[^"]*"/g) || [];
      
      addResult('WI-1', 'Non-gallery page (lounge) only shows own rows', loungeGalleryItems.length, loungeGalleryCount,
        loungeGalleryItems.length === loungeGalleryCount ? 'PASS' : 'FAIL');
    }
  } catch (err) {
    addResult('WI-1', 'Gallery verification', 'ERROR', err.message, 'FAIL');
  }
}

// WI-8: Dashboard service cards count
if (!wiFilter || wiFilter === '8') {
  console.log('▶ WI-8: Dashboard service cards count');
  try {
    const navCount = await count('service_nav_cards', { is_active: 'true' });
    const infoCount = await count('service_info_cards', { is_active: 'true' });
    const packageCount = await count('service_package_cards', { is_active: 'true' });
    const expectedTotal = navCount + infoCount + packageCount;
    
    let legacyCount = null;
    try {
      legacyCount = await count('services', { is_active: 'true' });
    } catch {
      // Legacy services table may not exist
    }
    
    const statsRes = await fetch(`${baseUrl}/api/dashboard/stats`);
    if (!statsRes.ok) throw new Error(`Dashboard stats API failed: ${statsRes.status}`);
    const stats = await statsRes.json();
    
    addResult('WI-8', 'Dashboard active services count', stats.activeServices, expectedTotal,
      stats.activeServices === expectedTotal ? 'PASS' : 'FAIL');
    
    if (legacyCount !== null) {
      addResult('WI-8', 'Legacy services table count (for reference)', legacyCount, 'N/A (deprecated)', 'INFO');
    }
    
    addResult('WI-8', 'Split table breakdown', `nav:${navCount} + info:${infoCount} + pkg:${packageCount}`, expectedTotal, 'INFO');
  } catch (err) {
    addResult('WI-8', 'Dashboard verification', 'ERROR', err.message, 'FAIL');
  }
}

// WI-5: Empty sections return null
if (!wiFilter || wiFilter === '5') {
  console.log('▶ WI-5: Empty sections return null');
  try {
    const pages = await query('website_pages', 'id,slug', { is_active: 'true' });
    const sections = await query('sections', 'id,page_id,section_type', { is_active: 'true' });
    const sectionTypes = await query('section_types', 'key,source_table');
    const sourceTableMap = {};
    sectionTypes.forEach(st => { if (st.source_table) sourceTableMap[st.key] = st.source_table; });
    
    let emptyChecked = 0;
    let emptyPassed = 0;
    
    for (const page of pages.slice(0, 5)) {
      const pageSections = sections.filter(s => s.page_id === page.id);
      
      for (const section of pageSections) {
        const sourceTable = sourceTableMap[section.section_type];
        if (!sourceTable) continue;
        
        const dataCount = await count(sourceTable, { is_active: 'true', page_id: page.id });
        
        if (dataCount === 0) {
          emptyChecked++;
          const html = await fetchHtml(`/${page.slug}`);
          const hasNoDataMessage = html.match(/No .+ available|No items|empty/i);
          const hasSectionRendered = hasSectionInHtml(html, section.section_type);
          
          if (!hasNoDataMessage && !hasSectionRendered) {
            emptyPassed++;
          } else {
            addResult('WI-5', `Empty ${section.section_type} on ${page.slug}`,
              hasNoDataMessage ? 'Shows message' : 'Section rendered', 'null (hidden)', 'FAIL');
          }
        }
      }
    }
    
    addResult('WI-5', `Empty sections checked`, `${emptyPassed}/${emptyChecked} returned null`,
      `${emptyChecked}/${emptyChecked}`, emptyPassed === emptyChecked ? 'PASS' : 'FAIL');
  } catch (err) {
    addResult('WI-5', 'Empty section verification', 'ERROR', err.message, 'FAIL');
  }
}

// WI-9: Feature flag enforcement
if (!wiFilter || wiFilter === '9') {
  console.log('▶ WI-9: Feature flag enforcement');
  try {
    const pages = await query('website_pages', 'id,slug,service_cards_enabled,service_packages_enabled', { is_active: 'true' });
    
    const cardsDisabled = pages.filter(p => p.service_cards_enabled === false);
    const packagesDisabled = pages.filter(p => p.service_packages_enabled === false);
    
    addResult('WI-9', 'Pages with service_cards_enabled=false',
      cardsDisabled.map(p => p.slug).join(', ') || 'none', 'Should not render nav_cards or info_cards', 'INFO');
    
    addResult('WI-9', 'Pages with service_packages_enabled=false',
      packagesDisabled.map(p => p.slug).join(', ') || 'none', 'Should not render service_packages', 'INFO');
    
    let flagTestsPassed = 0;
    let flagTestsTotal = 0;
    
    for (const page of cardsDisabled.slice(0, 2)) {
      flagTestsTotal++;
      const html = await fetchHtml(`/${page.slug}`);
      const hasNavCards = hasSectionInHtml(html, 'nav_cards');
      const hasInfoCards = hasSectionInHtml(html, 'info_cards');
      
      if (!hasNavCards && !hasInfoCards) {
        flagTestsPassed++;
      } else {
        addResult('WI-9', `${page.slug} with service_cards_enabled=false`,
          hasNavCards ? 'Has nav_cards' : 'Has info_cards', 'No cards sections', 'FAIL');
      }
    }
    
    for (const page of packagesDisabled.slice(0, 2)) {
      flagTestsTotal++;
      const html = await fetchHtml(`/${page.slug}`);
      const hasPackages = hasSectionInHtml(html, 'service_packages');
      
      if (!hasPackages) {
        flagTestsPassed++;
      } else {
        addResult('WI-9', `${page.slug} with service_packages_enabled=false`,
          'Has service_packages', 'No packages section', 'FAIL');
      }
    }
    
    if (flagTestsTotal > 0) {
      addResult('WI-9', 'Flag enforcement tests', `${flagTestsPassed}/${flagTestsTotal} passed`,
        `${flagTestsTotal}/${flagTestsTotal}`, flagTestsPassed === flagTestsTotal ? 'PASS' : 'FAIL');
    }
  } catch (err) {
    addResult('WI-9', 'Flag enforcement verification', 'ERROR', err.message, 'FAIL');
  }
}

// Global: Internal links validation
if (!wiFilter || wiFilter === 'global') {
  console.log('▶ Global: Internal links validation');
  try {
    const pages = await query('website_pages', 'slug', { is_active: 'true' });
    
    let linksChecked = 0;
    let linksPassed = 0;
    let htmlExtensionFound = false;
    
    for (const page of pages.slice(0, 3)) {
      const html = await fetchHtml(`/${page.slug}`);
      const linkMatches = html.matchAll(/href="(\/[^"]+)"/g);
      
      for (const match of linkMatches) {
        const path = match[1];
        if (path.includes('#') || path.startsWith('//')) continue;
        
        linksChecked++;
        
        if (path.endsWith('.html')) {
          htmlExtensionFound = true;
          addResult('Global', 'Link with .html extension', path, 'No .html', 'FAIL');
        }
        
        try {
          const linkRes = await fetch(`${baseUrl}${path}`, { method: 'HEAD' });
          if (linkRes.ok) {
            linksPassed++;
          } else {
            addResult('Global', `Link ${path}`, linkRes.status, '200', 'FAIL');
          }
        } catch {
          addResult('Global', `Link ${path}`, 'ERROR', '200', 'FAIL');
        }
        
        if (linksChecked >= 30) break;
      }
      
      if (linksChecked >= 30) break;
    }
    
    addResult('Global', 'Internal links return 200', `${linksPassed}/${linksChecked}`,
      `${linksChecked}/${linksChecked}`, linksPassed === linksChecked ? 'PASS' : 'FAIL');
    
    addResult('Global', 'No .html extensions', htmlExtensionFound ? 'Found .html' : 'None found',
      'None', htmlExtensionFound ? 'FAIL' : 'PASS');
  } catch (err) {
    addResult('Global', 'Links verification', 'ERROR', err.message, 'FAIL');
  }
}

// Print results
console.log('\n' + '='.repeat(80));
console.log('RESULTS');
console.log('='.repeat(80) + '\n');

const colWidths = { wi: 8, test: 40, observed: 25, expected: 25, status: 8 };
const header = `${'WI'.padEnd(colWidths.wi)} | ${'Test'.padEnd(colWidths.test)} | ${'Observed'.padEnd(colWidths.observed)} | ${'Expected'.padEnd(colWidths.expected)} | ${'Status'.padEnd(colWidths.status)}`;
console.log(header);
console.log('-'.repeat(header.length));

for (const r of results) {
  const wi = String(r.wi).padEnd(colWidths.wi);
  const test = String(r.test).substring(0, colWidths.test).padEnd(colWidths.test);
  const observed = String(r.observed).substring(0, colWidths.observed).padEnd(colWidths.observed);
  const expected = String(r.expected).substring(0, colWidths.expected).padEnd(colWidths.expected);
  const status = r.status.padEnd(colWidths.status);
  
  const color = r.status === 'PASS' ? '\x1b[32m' : r.status === 'FAIL' ? '\x1b[31m' : '\x1b[33m';
  const reset = '\x1b[0m';
  
  console.log(`${wi} | ${test} | ${observed} | ${expected} | ${color}${status}${reset}`);
}

console.log('\n' + '='.repeat(80));
const passed = results.filter(r => r.status === 'PASS').length;
const failed = results.filter(r => r.status === 'FAIL').length;
const info = results.filter(r => r.status === 'INFO').length;

console.log(`Total: ${results.length} | PASS: ${passed} | FAIL: ${failed} | INFO: ${info}`);
console.log('='.repeat(80) + '\n');

process.exit(failed > 0 ? 1 : 0);
