#!/usr/bin/env node

/**
 * GitHub Export Script
 * 
 * Creates a GitHub-ready export folder by copying all source files,
 * configuration, and static assets needed to run the project locally.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Project root is two levels up from scripts/
const projectRoot = path.resolve(__dirname, '..', '..');
const exportDir = path.join(projectRoot, 'github-export');

console.log('🚀 Creating GitHub-ready export...\n');

// Clean export directory if it exists
if (fs.existsSync(exportDir)) {
  console.log('🧹 Cleaning existing export directory...');
  fs.rmSync(exportDir, { recursive: true, force: true });
}

// Create export directory
fs.mkdirSync(exportDir, { recursive: true });

/**
 * Copy a file or directory recursively
 */
function copyRecursive(src, dest, options = {}) {
  const { exclude = [] } = options;
  
  const stats = fs.statSync(src);
  
  if (stats.isDirectory()) {
    // Skip excluded directories
    const dirName = path.basename(src);
    if (exclude.includes(dirName)) {
      return;
    }
    
    fs.mkdirSync(dest, { recursive: true });
    const entries = fs.readdirSync(src);
    
    for (const entry of entries) {
      if (exclude.includes(entry)) continue;
      copyRecursive(
        path.join(src, entry),
        path.join(dest, entry),
        options
      );
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

// Directories and files to copy
const itemsToCopy = [
  // Backend
  { src: 'backend', dest: 'backend', exclude: ['.dfx', 'node_modules'] },
  
  // Frontend source
  { src: 'frontend/src', dest: 'frontend/src' },
  { src: 'frontend/public', dest: 'frontend/public' },
  { src: 'frontend/index.html', dest: 'frontend/index.html' },
  
  // Frontend configuration
  { src: 'frontend/package.json', dest: 'frontend/package.json' },
  { src: 'frontend/tsconfig.json', dest: 'frontend/tsconfig.json' },
  { src: 'frontend/vite.config.js', dest: 'frontend/vite.config.js' },
  { src: 'frontend/postcss.config.js', dest: 'frontend/postcss.config.js' },
  { src: 'frontend/tailwind.config.js', dest: 'frontend/tailwind.config.js' },
  { src: 'frontend/components.json', dest: 'frontend/components.json' },
  
  // Root configuration
  { src: 'dfx.json', dest: 'dfx.json', optional: true },
];

console.log('📦 Copying project files...\n');

for (const item of itemsToCopy) {
  const srcPath = path.join(projectRoot, item.src);
  const destPath = path.join(exportDir, item.dest);
  
  if (!fs.existsSync(srcPath)) {
    if (item.optional) {
      console.log(`⚠️  Skipping optional: ${item.src}`);
      continue;
    }
    console.error(`❌ Source not found: ${item.src}`);
    continue;
  }
  
  try {
    copyRecursive(srcPath, destPath, { exclude: item.exclude || [] });
    console.log(`✅ Copied: ${item.src}`);
  } catch (error) {
    console.error(`❌ Failed to copy ${item.src}:`, error.message);
  }
}

// Copy GitHub-specific files
console.log('\n📄 Adding GitHub-specific files...\n');

// Copy README_GITHUB.md as root README.md
const readmeGithubPath = path.join(projectRoot, 'frontend', 'README_GITHUB.md');
const readmeDestPath = path.join(exportDir, 'README.md');
if (fs.existsSync(readmeGithubPath)) {
  fs.copyFileSync(readmeGithubPath, readmeDestPath);
  console.log('✅ Added: README.md (from README_GITHUB.md)');
} else {
  console.log('⚠️  README_GITHUB.md not found, skipping root README');
}

// Copy .gitignore template as root .gitignore
const gitignoreTemplatePath = path.join(projectRoot, 'frontend', 'ROOT_GITIGNORE.template');
const gitignoreDestPath = path.join(exportDir, '.gitignore');
if (fs.existsSync(gitignoreTemplatePath)) {
  fs.copyFileSync(gitignoreTemplatePath, gitignoreDestPath);
  console.log('✅ Added: .gitignore (from ROOT_GITIGNORE.template)');
} else {
  console.log('⚠️  ROOT_GITIGNORE.template not found, skipping .gitignore');
}

// Copy frontend .gitignore
const frontendGitignorePath = path.join(projectRoot, 'frontend', '.gitignore');
const frontendGitignoreDestPath = path.join(exportDir, 'frontend', '.gitignore');
if (fs.existsSync(frontendGitignorePath)) {
  fs.copyFileSync(frontendGitignorePath, frontendGitignoreDestPath);
  console.log('✅ Added: frontend/.gitignore');
}

// Copy EXPORT_MANIFEST.md
const manifestPath = path.join(projectRoot, 'frontend', 'EXPORT_MANIFEST.md');
const manifestDestPath = path.join(exportDir, 'EXPORT_MANIFEST.md');
if (fs.existsSync(manifestPath)) {
  fs.copyFileSync(manifestPath, manifestDestPath);
  console.log('✅ Added: EXPORT_MANIFEST.md');
}

console.log('\n✨ GitHub export created successfully!\n');
console.log(`📁 Export location: ${exportDir}\n`);
console.log('Next steps:');
console.log('  1. Run: node frontend/scripts/create-github-zip.mjs');
console.log('  2. Or manually zip the github-export folder');
console.log('  3. Upload to GitHub and follow README.md instructions\n');
