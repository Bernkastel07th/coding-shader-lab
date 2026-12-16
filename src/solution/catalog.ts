import MarkdownIt from 'markdown-it';
import type { LessonPreview } from '../lessons/catalog';

const markdown = new MarkdownIt({ html: false });
const documents = import.meta.glob<string>('./*/README.md', {
  eager: true,
  import: 'default',
  query: '?raw',
});
const previews = import.meta.glob<LessonPreview>('./*/preview.ts', {
  eager: true,
  import: 'default',
});

export const solutions = Object.keys(documents).sort().map((path) => {
  const [, id] = path.split('/');
  const [heading] = documents[path].split('\n', 1);
  const title = heading.replace(/^#\s+/, '');
  const preview = previews[`./${id}/preview.ts`];
  return {
    id,
    title,
    document: documents[path],
    preview,
    previewLabel: preview?.label ?? '完成プレビュー',
  };
});

export function renderSolution(solution: (typeof solutions)[number], container: HTMLElement) {
  const article = document.createElement('article');
  article.className = 'lesson-content';
  article.lang = 'ja';
  article.innerHTML = markdown.render(solution.document);

  const actions = document.createElement('div');
  actions.className = 'solution-actions';
  const lessonLink = document.createElement('a');
  lessonLink.href = `#/lessons/${solution.id}`;
  lessonLink.textContent = '課題に戻る';
  actions.append(lessonLink);
  if (solution.preview) {
    const previewLink = document.createElement('a');
    previewLink.href = `#/solutions/${solution.id}/shader`;
    previewLink.textContent = '完成プレビューを開く';
    actions.append(previewLink);

    const workLink = document.createElement('a');
    workLink.href = `#/lessons/${solution.id}/shader`;
    workLink.textContent = '自分の実装を開く';
    actions.append(workLink);
  }

  if (solution.id === '08') {
    const original = document.createElement('a');
    original.href = `${import.meta.env.BASE_URL}src/lessons/08/index.html`;
    original.textContent = '旧収録デモを開く';
    actions.append(original);
  }

  article.querySelector('h1')?.after(actions);

  if (solution.preview) {
    const heading = document.createElement('h2');
    heading.textContent = '完成コード';
    article.append(heading);
    for (const [name, source] of [
      ['vertex.vert', solution.preview.vertexShader],
      ['fragment.frag', solution.preview.fragmentShader],
    ]) {
      const details = document.createElement('details');
      details.className = 'solution-code';
      const summary = document.createElement('summary');
      summary.textContent = name;
      const pre = document.createElement('pre');
      const code = document.createElement('code');
      code.className = 'language-glsl';
      code.textContent = source;
      pre.append(code);
      details.append(summary, pre);
      article.append(details);
    }
  }

  container.replaceChildren(article);
}
