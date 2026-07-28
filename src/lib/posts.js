// Loads all markdown posts from src/content/blog at build time,
// parses simple YAML-ish frontmatter, and exposes helpers to list/find posts.

const modules = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function slugify(filePath) {
  const fileName = filePath.split('/').pop();
  return fileName.replace(/\.md$/, '');
}

// Very small frontmatter parser: supports string, date, and array (["a", "b"]) values.
function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, content: raw };
  }

  const [, frontmatterBlock, content] = match;
  const data = {};

  frontmatterBlock.split(/\r?\n/).forEach((line) => {
    if (!line.trim()) return;
    const idx = line.indexOf(':');
    if (idx === -1) return;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();

    // Strip surrounding quotes
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    // Array e.g. tags: [astro, web]
    if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value
        .slice(1, -1)
        .split(',')
        .map((v) => v.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else {
      data[key] = value;
    }
  });

  return { data, content: content.trim() };
}

const posts = Object.entries(modules).map(([filePath, raw]) => {
  const slug = slugify(filePath);
  const { data, content } = parseFrontmatter(raw);

  return {
    slug,
    title: data.title || slug,
    description: data.description || '',
    pubDate: data.pubDate ? new Date(data.pubDate) : new Date(0),
    tags: data.tags || [],
    draft: data.draft === 'true' || data.draft === true,
    content,
  };
});

export function getAllPosts() {
  return posts
    .filter((post) => !post.draft)
    .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug && !post.draft);
}

export function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
