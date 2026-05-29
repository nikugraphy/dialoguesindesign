// This file is run by Netlify during build to generate content index JSONs
// It reads all markdown files in content/* folders and creates index.json files
// so the site JS can list them without a server

const fs = require('fs');
const path = require('path');

function parseFrontMatter(text) {
  const match = text.match(/^---\n([\s\S]+?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: text };
  const data = {};
  match[1].split('\n').forEach(line => {
    const [key, ...vals] = line.split(':');
    if (key && key.trim()) data[key.trim()] = vals.join(':').trim().replace(/^["']|["']$/g, '');
  });
  return { data, content: match[2].trim() };
}

const folders = ['blog', 'podcast', 'portfolio', 'art'];

folders.forEach(folder => {
  const dir = path.join('content', folder);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.json'), '[]');
    return;
  }
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md'));
  const items = files.map(file => {
    const slug = file.replace('.md', '');
    const text = fs.readFileSync(path.join(dir, file), 'utf8');
    const { data, content } = parseFrontMatter(text);
    return { slug, ...data, _content: content.slice(0, 300) };
  }).sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  
  fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(items, null, 2));
  console.log(`✓ Generated ${folder}/index.json (${items.length} items)`);
});

console.log('Content indexes built.');
