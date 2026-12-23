import MarkdownIt from 'markdown-it';
import type { LessonPreview } from '../lib/lessonPreview';
export type { LessonPreview } from '../lib/lessonPreview';

const markdown = new MarkdownIt({ html: false });
const documents = import.meta.glob<string>('./*/README.md', {
  eager: true,
  import: 'default',
  query: '?raw',
});
const sourceUrls = import.meta.glob<string>(['./*/*.js', './*/*.glsl', './*/*.ts', './*/*.wgsl', './*/*.vert', './*/*.frag'], {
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
    document: documents[path],
    preview,
    previewLabel: preview?.label ?? title.replace(/^週次演習 #[0-9]{2}[：:]\s*/, ''),
  };
});

export function renderLesson(lesson: (typeof lessons)[number], container: HTMLElement, hasSolution = false) {
  const article = document.createElement('article');
  article.className = 'lesson-content';
  article.lang = 'ja';
  article.innerHTML = markdown.render(lesson.document.replace(/^<!-- curriculum-stage: [0-9]{2} -->\s*$/m, ''));

  for (const link of article.querySelectorAll('a[href^="./"]')) {
    const file = link.getAttribute('href')?.slice(2);
    const sourceUrl = sourceUrls[`./${lesson.id}/${file}`];
    if (sourceUrl) {
      link.setAttribute('href', sourceUrl);
    }
  }

  if (hasSolution) {
    const heading = document.createElement('h2');
    heading.textContent = '完成コード';
    const link = document.createElement('a');
    link.href = `#/solutions/${lesson.id}`;
    link.textContent = 'Solutionsで解答・解説を開く';
    const paragraph = document.createElement('p');
    paragraph.append(link);
    article.append(heading, paragraph);
  }

  container.replaceChildren(article);
}
