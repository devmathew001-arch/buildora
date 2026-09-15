/**
 * ============================================================================
 * BUILDORA — Production Distribution Builder for Vercel & Static Hosting
 * ============================================================================
 * Assembles a complete, self-contained, optimized distribution bundle in /dist
 * ensuring zero 404s for scripts, styles, flags, and assets on Vercel.
 */

import fs from 'fs';
import path from 'path';

const distDir = path.resolve('dist');

console.log('📦 Starting Buildora Production Build...');

// 1. Clean and create /dist
if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true, force: true });
}
fs.mkdirSync(distDir, { recursive: true });

// 2. Recursive Copy Helper
function copyRecursiveSync(src, dest) {
    if (!fs.existsSync(src)) return;
    const stats = fs.statSync(src);
    if (stats.isDirectory()) {
        if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
        fs.readdirSync(src).forEach(childItemName => {
            copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
        });
    } else {
        fs.copyFileSync(src, dest);
    }
}

// 3. Complete List of Production Artifacts
const itemsToCopy = [
    // HTML Pages
    'index.html',
    'systems-catalog.html',
    'about.html',
    'documentation.html',
    'privacy.html',
    'terms.html',
    'admin-security.html',

    // Core Client JavaScript
    'app.js',
    'localization.js',
    'systems-catalog.js',
    'sw.js',
    'turnstile-verify.js',
    'google_apps_script.js',

    // Stylesheets
    'style.css',
    'systems-catalog.css',

    // Media & Branding Assets
    'flags',
    'logo.png',
    'manifest.json',
    'footer_cover.jpg',
    'social_media_person.jpg',
    'aramex.png',
    'bosta.png',
    'dhl.png',
    'jt.png',
    'mylerz.png',

    // SEO & Generative Engine Optimization (GEO)
    'robots.txt',
    'sitemap.xml',
    'llms.txt',

    // Security & Configuration
    'security',
    'database',

    // Systems Showcase & Source
    'systems'
];

let copiedCount = 0;
itemsToCopy.forEach(item => {
    if (fs.existsSync(item)) {
        copyRecursiveSync(item, path.join(distDir, item));
        copiedCount++;
        console.log(`  ✓ Bundled: ${item}`);
    } else {
        console.warn(`  ⚠️ Skipped missing item: ${item}`);
    }
});

console.log(`\n🎉 Build Complete! Successfully bundled ${copiedCount} assets into /dist.`);
console.log('⚡ Ready for instant high-speed deployment on Vercel.');
