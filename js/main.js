// ===== NAV SCROLL =====
window.addEventListener('scroll', () => {
  document.querySelector('nav')?.classList.toggle('scrolled', window.scrollY > 10);
});

// ===== HAMBURGER =====
document.addEventListener('DOMContentLoaded', () => {
  const ham = document.querySelector('.hamburger');
  const menu = document.querySelector('.mobile-menu');
  ham?.addEventListener('click', () => menu?.classList.toggle('open'));

  // Active nav link
  const path = window.location.pathname.replace(/\/$/, '') || '/index';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href').replace(/\/$/, '') || '/index';
    if (path.endsWith(href) || (href === '/index' && (path === '' || path === '/'))) {
      a.classList.add('active');
    }
  });
});

// ===== MARKDOWN PARSER (tiny, for content pages) =====
function parseMarkdown(md) {
  if (!md) return '';
  return md
    .replace(/^### (.+)/gm, '<h3>$1</h3>')
    .replace(/^## (.+)/gm, '<h2>$1</h2>')
    .replace(/^# (.+)/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/^- (.+)/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[hul])(.+)/gm, (m, p) => p.trim() ? `<p>${p}</p>` : '')
    .trim();
}

// ===== FRONT MATTER PARSER =====
function parseFrontMatter(text) {
  const match = text.match(/^---\n([\s\S]+?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: text };
  const data = {};
  match[1].split('\n').forEach(line => {
    const [key, ...vals] = line.split(':');
    if (key) data[key.trim()] = vals.join(':').trim().replace(/^["']|["']$/g, '');
  });
  return { data, content: match[2].trim() };
}

// ===== LOAD CONTENT FILES =====
async function loadContent(folder) {
  try {
    const res = await fetch(`/content/${folder}/index.json`);
    if (res.ok) return await res.json();
  } catch {}
  return [];
}

// ===== FORMAT DATE =====
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ===== YOUTUBE ID =====
function getYouTubeId(url) {
  const match = url?.match(/(?:v=|youtu\.be\/|embed\/)([^&\n?#]+)/);
  return match ? match[1] : null;
}
