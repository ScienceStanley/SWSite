#!/usr/bin/env node

/**
 * SwS Content Management Workflow
 * 
 * This script helps manage the transition from placeholder to real content
 * 
 * Usage:
 *   npm run content:preview  - Preview draft content on dev server
 *   npm run content:publish  - Move approved drafts to live content  
 *   npm run content:archive  - Archive old placeholder content
 */

import fs from 'fs/promises';
import path from 'path';

const PATHS = {
  research: {
    drafts: 'src/content/research-drafts',
    live: 'src/content/research', // Future real content directory
    placeholders: 'src/content/placeholders/blog',
    archive: 'src/content/archived-placeholders'
  },
  pods: {
    drafts: 'src/content/pod-drafts',
    live: 'src/content/pods', // Future real content directory  
    placeholders: 'src/content/placeholders/pods',
    archive: 'src/content/archived-pod-placeholders'
  }
};

async function listContentDrafts(type = 'both') {
  if (type === 'both' || type === 'research') {
    console.log('📝 Research Article Drafts:\n');
    await listTypeSpecificDrafts(PATHS.research.drafts, 'category');
  }
  
  if (type === 'both' || type === 'pods') {
    console.log('🫂 Pod Profile Drafts:\n');  
    await listTypeSpecificDrafts(PATHS.pods.drafts, 'focus', 'status');
  }
}

async function listTypeSpecificDrafts(dirPath, primaryField, secondaryField = null) {
  try {
    const files = await fs.readdir(dirPath);
    const mdFiles = files.filter(f => f.endsWith('.md') && !f.startsWith('_'));
    
    for (const file of mdFiles) {
      const content = await fs.readFile(path.join(dirPath, file), 'utf-8');
      const frontmatterMatch = content.match(/---\n(.*?)\n---/s);
      
      if (frontmatterMatch) {
        const frontmatter = frontmatterMatch[1];
        const title = frontmatter.match(/title:\s*['"](.+)['"]/)?.[1] || 'No Title';
        const isDraft = frontmatter.includes('draft: true');
        const primaryValue = frontmatter.match(new RegExp(`${primaryField}:\\s*['"](.+)['"]`))?.[1] || `No ${primaryField}`;
        const secondaryValue = secondaryField ? 
          frontmatter.match(new RegExp(`${secondaryField}:\\s*['"]?(.+?)['"]?\\s*$`, 'm'))?.[1] || '' : '';
        
        const status = isDraft ? '🚧 DRAFT' : '✅ READY';
        console.log(`${status} ${file}`);
        console.log(`   Title: ${title}`);
        console.log(`   ${primaryField}: ${primaryValue}`);
        if (secondaryValue) console.log(`   ${secondaryField}: ${secondaryValue}`);
        console.log('');
      }
    }
  } catch (error) {
    console.error(`Error reading ${dirPath}:`, error.message);
  }
}

async function createContentDirectories() {
  console.log('📁 Setting up content directories...\n');
  
  for (const [contentType, dirs] of Object.entries(PATHS)) {
    console.log(`\n${contentType.toUpperCase()} directories:`);
    for (const [name, dir] of Object.entries(dirs)) {
      try {
        await fs.mkdir(dir, { recursive: true });
        console.log(`✅ Created: ${dir}`);
      } catch (error) {
        console.log(`ℹ️  Already exists: ${dir}`);
      }
    }
  }
}

async function main() {
  const command = process.argv[2];
  const type = process.argv[3];
  
  switch (command) {
    case 'list':
      await listContentDrafts(type || 'both');
      break;
      
    case 'setup':
      await createContentDirectories();
      break;
      
    default:
      console.log(`
🚀 SwS Content Workflow Commands:

  node scripts/content-workflow.js setup           - Create all content directories
  node scripts/content-workflow.js list           - List all drafts (research + pods)
  node scripts/content-workflow.js list research  - List only research article drafts
  node scripts/content-workflow.js list pods      - List only pod profile drafts
  
📋 Content Workflow:

📝 RESEARCH ARTICLES:
  1. Write drafts in: ${PATHS.research.drafts}/
  2. Copy _TEMPLATE-research-article.md for new articles
  3. Follow guidelines in research-drafts/README.md
  4. Categories: Environmental Science, Community Health, Biotechnology, Data Science, Citizen Science, Open Hardware

🫂 POD PROFILES:
  1. Write drafts in: ${PATHS.pods.drafts}/  
  2. Copy _TEMPLATE-pod-profile.md for new pods
  3. Follow guidelines in pod-drafts/README.md
  4. Focus areas: Environmental Science, Community Health, Technology & Tools, Social Innovation, Education & Outreach, Cross-Disciplinary

🔄 REVIEW PROCESS (both types):
  1. Set draft: false when ready for community review
  2. Community feedback and technical review
  3. Leadership approval for SwS alignment
  4. Publish to live site (future feature)
      `);
  }
}

main().catch(console.error);