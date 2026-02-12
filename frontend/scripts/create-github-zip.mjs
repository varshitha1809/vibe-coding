#!/usr/bin/env node

/**
 * GitHub ZIP Creation Script
 * 
 * Creates a single downloadable ZIP archive from the GitHub export folder.
 * Requires the export to be created first via create-github-export.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, '..', '..');
const exportDir = path.join(projectRoot, 'github-export');
const zipFileName = 'physivision-ai-github.zip';
const zipPath = path.join(projectRoot, zipFileName);

console.log('📦 Creating GitHub ZIP archive...\n');

// Check if export directory exists
if (!fs.existsSync(exportDir)) {
  console.error('❌ Export directory not found!');
  console.error('   Please run: node frontend/scripts/create-github-export.mjs first\n');
  process.exit(1);
}

// Remove existing zip if present
if (fs.existsSync(zipPath)) {
  console.log('🧹 Removing existing ZIP file...');
  fs.unlinkSync(zipPath);
}

// Create ZIP archive
async function createZip() {
  try {
    console.log('🗜️  Compressing files...\n');
    
    // Use native zip command (works on macOS/Linux)
    // For Windows, this would need 7-Zip or similar
    const zipCommand = process.platform === 'win32'
      ? `powershell Compress-Archive -Path "${exportDir}\\*" -DestinationPath "${zipPath}"`
      : `cd "${projectRoot}" && zip -r "${zipFileName}" github-export -x "*.DS_Store"`;
    
    await execAsync(zipCommand);
    
    const stats = fs.statSync(zipPath);
    const fileSizeMB = (stats.size / (1024 * 1024)).toFixed(2);
    
    console.log('✅ ZIP archive created successfully!\n');
    console.log(`📁 File: ${zipPath}`);
    console.log(`📊 Size: ${fileSizeMB} MB\n`);
    console.log('Next steps:');
    console.log('  1. Extract the ZIP file');
    console.log('  2. Follow the README.md instructions inside');
    console.log('  3. Upload to GitHub or share with your team\n');
    
  } catch (error) {
    console.error('❌ Failed to create ZIP:', error.message);
    console.error('\nAlternative: Manually zip the github-export folder\n');
    process.exit(1);
  }
}

createZip();
