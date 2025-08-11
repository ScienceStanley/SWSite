import fs from 'fs/promises';
import path from 'path';
import { generateImage, createSwSPrompt } from './generate-images';

// Star Trek themed scientific jargon
const STAR_TREK_TERMS = {
  technologies: [
    'subspace',
    'quantum',
    'photonic',
    'bioneural',
    'transwarp',
    'isolinear',
    'holographic',
    'chronometric',
    'graviton',
    'tachyon',
    'tetryon',
    'nadion',
    'plasma',
    'antimatter',
    'dilithium',
    'duotronic',
    'positronic',
    'nanoprobe',
  ],
  technology: [
    'subspace',
    'quantum',
    'photonic',
    'bioneural',
    'transwarp',
    'isolinear',
    'holographic',
    'chronometric',
    'graviton',
    'tachyon',
    'tetryon',
    'nadion',
    'plasma',
    'antimatter',
    'dilithium',
    'duotronic',
    'positronic',
    'nanoprobe',
  ],
  fields: [
    'xenobiology',
    'exogeology',
    'temporal mechanics',
    'warp theory',
    'subspace physics',
    'astro-sciences',
    'cybernetics',
    'terraforming',
    'quantum dynamics',
    'stellar cartography',
    'exo-archaeology',
    'xenolinguistics',
  ],
  field: [
    'xenobiology',
    'exogeology',
    'temporal mechanics',
    'warp theory',
    'subspace physics',
    'astro-sciences',
    'cybernetics',
    'terraforming',
    'quantum dynamics',
    'stellar cartography',
    'exo-archaeology',
    'xenolinguistics',
  ],
  equipment: [
    'tricorder',
    'sensor array',
    'pattern buffer',
    'replicator matrix',
    'transporter pad',
    'deflector dish',
    'warp coil',
    'gel pack',
    'isolinear chip',
    'ODN relay',
    'EPS conduit',
    'bio-filter',
  ],
  phenomena: [
    'temporal anomaly',
    'subspace rift',
    'quantum singularity',
    'plasma storm',
    'neutrino field',
    'gravimetric distortion',
    'chroniton radiation',
    'theta radiation',
    'omega particles',
    'tetryon pulse',
    'verteron array',
  ],
  locations: [
    'Daystrom Institute',
    'Memory Alpha',
    'Starfleet Academy',
    'Vulcan Science Academy',
    'Andorian Imperial Science Institute',
    'Bajoran Center for Science',
    'Trill Science Ministry',
    'Betazed University',
    'Bolian Academy of Applied Sciences',
  ],
  location: [
    'Daystrom Institute',
    'Memory Alpha',
    'Starfleet Academy',
    'Vulcan Science Academy',
    'Andorian Imperial Science Institute',
    'Bajoran Center for Science',
    'Trill Science Ministry',
    'Betazed University',
    'Bolian Academy of Applied Sciences',
  ],
  species: [
    'Vulcan',
    'Andorian',
    'Tellarite',
    'Bolian',
    'Trill',
    'Betazoid',
    'Bajoran',
    'Cardassian',
    'Romulan',
    'Klingon',
    'Ferengi',
    'Breen',
  ],
};

// Generate Star Trek flavored lorem ipsum
function generateStarTrekIpsum(sentences: number = 3): string {
  const templates = [
    'The {technology} {equipment} utilizes {phenomena} to achieve unprecedented results in {field}.',
    'Researchers at {location} have discovered that {technology} particles can stabilize {phenomena}.',
    'By reversing the polarity of the {equipment}, we can create a localized {phenomena} field.',
    'The {species} delegation contributed their expertise in {field} to enhance our {technology} systems.',
    'Initial scans indicate {phenomena} emanating from the {technology} {equipment}.',
    'Our {field} department is collaborating with {location} to develop next-generation {equipment}.',
    'The {technology} matrix shows promising applications in {field} research.',
    'Field tests of the {equipment} revealed unexpected {phenomena} signatures.',
    'Leading experts in {field} gathered at {location} to discuss {technology} applications.',
    'The {species} scientific method provides unique insights into {phenomena} behavior.',
  ];

  const result = [];
  for (let i = 0; i < sentences; i++) {
    const template = templates[Math.floor(Math.random() * templates.length)];
    const sentence = template.replace(/{(\w+)}/g, (match, key) => {
      const terms = STAR_TREK_TERMS[key as keyof typeof STAR_TREK_TERMS];
      if (!terms || !Array.isArray(terms)) {
        console.warn(`Unknown term key: ${key}`);
        return match;
      }
      return terms[Math.floor(Math.random() * terms.length)];
    });
    result.push(sentence);
  }

  return result.join(' ');
}

// Generate a random number within range
function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate placeholder project data
interface PlaceholderProject {
  title: string;
  slug: string;
  description: string;
  overview: string;
  field: string;
  impact: {
    participants: number;
    locations: number;
    discoveries: number;
  };
  imagePrompt: string;
}

function generatePlaceholderProject(index: number): PlaceholderProject {
  const fields = STAR_TREK_TERMS.fields;
  const field = fields[Math.floor(Math.random() * fields.length)];

  const titles = [
    `${STAR_TREK_TERMS.technologies[index % STAR_TREK_TERMS.technologies.length]} ${field} Initiative`,
    `Project ${STAR_TREK_TERMS.phenomena[index % STAR_TREK_TERMS.phenomena.length]}`,
    `${STAR_TREK_TERMS.species[index % STAR_TREK_TERMS.species.length]} Collaborative Research`,
    `Advanced ${STAR_TREK_TERMS.equipment[index % STAR_TREK_TERMS.equipment.length]} Development`,
    `${field} Breakthrough Program`,
  ];

  const title = titles[index % titles.length];
  const slug = title
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

  return {
    title,
    slug,
    description: generateStarTrekIpsum(2),
    overview: generateStarTrekIpsum(5),
    field,
    impact: {
      participants: randomBetween(50, 5000),
      locations: randomBetween(3, 47),
      discoveries: randomBetween(1, 23),
    },
    imagePrompt: `Futuristic ${field} laboratory with ${STAR_TREK_TERMS.technologies[index % STAR_TREK_TERMS.technologies.length]} technology. Scientists working with holographic displays and ${STAR_TREK_TERMS.equipment[index % STAR_TREK_TERMS.equipment.length]}. Star Trek inspired science facility.`,
  };
}

// Generate placeholder pod data
interface PlaceholderPod {
  title: string;
  slug: string;
  description: string;
  focus: string;
  members: number;
  imagePrompt: string;
}

function generatePlaceholderPod(index: number): PlaceholderPod {
  const focuses = [
    'Subspace Communications',
    'Temporal Research',
    'Xenobiology Studies',
    'Quantum Engineering',
    'Astro-Sciences',
    'Cybernetic Enhancement',
    'Terraforming Technology',
    'Warp Drive Optimization',
    'Holographic Systems',
    'Transporter Technology',
    'Replicator Sciences',
    'Shield Harmonics',
  ];

  const focus = focuses[index % focuses.length];
  const title = `${focus} Working Group`;
  const slug = title.toLowerCase().replace(/\s+/g, '-');

  return {
    title,
    slug,
    description: generateStarTrekIpsum(2),
    focus,
    members: randomBetween(12, 147),
    imagePrompt: `Collaborative science pod workspace for ${focus}. Holographic displays, curved screens, scientists in discussion. Futuristic meeting space with ${STAR_TREK_TERMS.technologies[index % STAR_TREK_TERMS.technologies.length]} aesthetics.`,
  };
}

// Generate placeholder blog post
interface PlaceholderBlogPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  imagePrompt: string;
}

function generatePlaceholderBlogPost(index: number): PlaceholderBlogPost {
  const categories = ['Research Updates', 'Community News', 'Technical Deep Dive', 'Field Reports'];
  const authors = [
    "Dr. T'Pol Anderson",
    'Prof. Spock Chen',
    'Dr. Beverly Crusher-Smith',
    'Lt. Cmdr. Data Williams',
    'Dr. Julian Bashir-Patel',
    'Seven of Nine PhD',
  ];

  const topics = [
    'Breakthrough in {technology} Field Theory',
    'New Applications for {equipment} in {field}',
    'Understanding {phenomena}: A Comprehensive Guide',
    'Collaboration with {location} Yields Results',
    '{species} Methods Transform {field}',
    'The Future of {technology} Research',
  ];

  const template = topics[index % topics.length];
  const title = template.replace(/{(\w+)}/g, (match, key) => {
    const terms = STAR_TREK_TERMS[key as keyof typeof STAR_TREK_TERMS];
    return terms[Math.floor(Math.random() * terms.length)];
  });

  const slug = title
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
  const date = new Date(Date.now() - randomBetween(1, 365) * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return {
    title,
    slug,
    excerpt: generateStarTrekIpsum(2),
    content: generateStarTrekIpsum(15),
    author: authors[index % authors.length],
    date,
    category: categories[index % categories.length],
    imagePrompt: `Scientific blog header image showing ${STAR_TREK_TERMS.phenomena[index % STAR_TREK_TERMS.phenomena.length]} visualization. Abstract data patterns, holographic projections, futuristic laboratory setting.`,
  };
}

// Main generation function
async function generateAllPlaceholders() {
  console.log('🚀 Generating Star Trek-themed placeholder content...\n');

  const contentDir = path.join(process.cwd(), 'src/content');
  const placeholdersDir = path.join(contentDir, 'placeholders');

  // Create directories
  await fs.mkdir(placeholdersDir, { recursive: true });
  await fs.mkdir(path.join(placeholdersDir, 'projects'), { recursive: true });
  await fs.mkdir(path.join(placeholdersDir, 'pods'), { recursive: true });
  await fs.mkdir(path.join(placeholdersDir, 'blog'), { recursive: true });

  // Generate projects
  console.log('📦 Generating placeholder projects...');
  const projects = [];
  for (let i = 0; i < 12; i++) {
    const project = generatePlaceholderProject(i);
    projects.push(project);

    const content = `---
title: "${project.title}"
description: "${project.description}"
category: "${project.field}"
image: "/images/placeholders/projects/${project.slug}.png"
featured: ${i < 3}
placeholder: true
---

## Overview

${project.overview}

## Key Metrics

- **${project.impact.participants}** active participants
- **${project.impact.locations}** research locations  
- **${project.impact.discoveries}** breakthrough discoveries

## About This Project

${generateStarTrekIpsum(8)}

### Research Methodology

${generateStarTrekIpsum(5)}

### Future Applications

${generateStarTrekIpsum(6)}

---
*This is placeholder content featuring Star Trek-inspired scientific terminology.*
`;

    await fs.writeFile(path.join(placeholdersDir, 'projects', `${project.slug}.md`), content);
  }
  console.log(`✅ Generated ${projects.length} placeholder projects\n`);

  // Generate pods
  console.log('🔬 Generating placeholder pods...');
  const pods = [];
  for (let i = 0; i < 8; i++) {
    const pod = generatePlaceholderPod(i);
    pods.push(pod);

    const content = `---
title: "${pod.title}"
description: "${pod.description}"
focus: "${pod.focus}"
members: ${pod.members}
image: "/images/placeholders/pods/${pod.slug}.png"
active: true
placeholder: true
---

## Mission

${generateStarTrekIpsum(4)}

## Current Projects

${generateStarTrekIpsum(6)}

## Join Our Pod

${generateStarTrekIpsum(3)}

---
*This is placeholder content featuring Star Trek-inspired scientific terminology.*
`;

    await fs.writeFile(path.join(placeholdersDir, 'pods', `${pod.slug}.md`), content);
  }
  console.log(`✅ Generated ${pods.length} placeholder pods\n`);

  // Generate blog posts
  console.log('📝 Generating placeholder blog posts...');
  const posts = [];
  for (let i = 0; i < 20; i++) {
    const post = generatePlaceholderBlogPost(i);
    posts.push(post);

    const content = `---
title: "${post.title}"
excerpt: "${post.excerpt}"
publishDate: "${post.date}"
author: "${post.author}"
category: "${post.category}"
image: "/images/placeholders/blog/${post.slug}.png"
tags: ["research", "community", "science"]
placeholder: true
---

${post.content}

## Key Takeaways

${generateStarTrekIpsum(4)}

## What's Next

${generateStarTrekIpsum(3)}

---
*This is placeholder content featuring Star Trek-inspired scientific terminology.*
`;

    await fs.writeFile(path.join(placeholdersDir, 'blog', `${post.slug}.md`), content);
  }
  console.log(`✅ Generated ${posts.length} placeholder blog posts\n`);

  // Create manifest for image generation
  const imageManifest = {
    projects: projects.map((p) => ({ slug: p.slug, prompt: p.imagePrompt })),
    pods: pods.map((p) => ({ slug: p.slug, prompt: p.imagePrompt })),
    blog: posts.map((p) => ({ slug: p.slug, prompt: p.imagePrompt })),
  };

  await fs.writeFile(path.join(placeholdersDir, 'image-manifest.json'), JSON.stringify(imageManifest, null, 2));

  console.log('📋 Created image generation manifest');
  console.log('\n✨ Placeholder content generation complete!');
  console.log(`\nGenerated:
  - ${projects.length} projects
  - ${pods.length} pods  
  - ${posts.length} blog posts
  
Next steps:
1. Run 'npm run generate:placeholder-images' to create images
2. Update content collections to include placeholders
3. View the fully populated site!`);
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  generateAllPlaceholders().catch(console.error);
}

export { generateAllPlaceholders, generateStarTrekIpsum };
