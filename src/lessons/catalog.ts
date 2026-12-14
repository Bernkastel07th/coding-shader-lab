import MarkdownIt from 'markdown-it';
import type { ShaderSceneOptions } from '../lib/shaderSceneOptions';

export type LessonPreview = ShaderSceneOptions & {
  label?: string;
};

const markdown = new MarkdownIt({ html: false });
const documents = import.meta.glob<string>('./*/README.md', {
  eager: true,
  import: 'default',
  query: '?raw',
});
const sourceUrls = import.meta.glob<string>(['./*/*.js', './*/*.glsl'], {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});

const previews = import.meta.glob<LessonPreview>('./*/preview.ts', {
  eager: true,
  import: 'default',
});

export const lessons = Object.keys(documents).sort().map((path) => {
  const [, id] = path.split('/');
  const [heading] = documents[path].split('\n', 1);
  const title = heading.replace(/^#\s+/, '');
  const preview = previews[`./${id}/preview.ts`];
  return {
    id,
    title,
    hasDemo: id === '08',
    document: documents[path],
    preview,
    previewLabel: preview?.label ?? title.replace(/^週次演習 #[0-9]{2}[：:]\s*/, ''),
  };
});

export function renderLesson(lesson: (typeof lessons)[number], container: HTMLElement) {
  const article = document.createElement('article');
  article.className = 'lesson-content';
  article.lang = 'ja';
  article.innerHTML = markdown.render(lesson.document);

  for (const link of article.querySelectorAll('a[href^="./"]')) {
    const file = link.getAttribute('href')?.slice(2);
    const sourceUrl = sourceUrls[`./${lesson.id}/${file}`];
    if (sourceUrl) {
      link.setAttribute('href', sourceUrl);
    }
  }

  if (lesson.hasDemo) {
    const demo = document.createElement('a');
    demo.className = 'demo-link';
    demo.href = `${import.meta.env.BASE_URL}src/lessons/08/index.html`;
    demo.textContent = '完成デモを開く';
    article.querySelector('h1')?.after(demo);
  }

  container.replaceChildren(article);
}
