import './style.css';
import { createShaderScene } from './lib/createShaderScene';
import { example01 } from './examples/example01';
import { example02 } from './examples/example02';
import { example03 } from './examples/example03';
import { lessons, renderLesson } from './lessons/catalog';

const appElement = document.querySelector<HTMLDivElement>('#app');

if (!appElement) {
  throw new Error('#app not found');
}

const app = appElement;
const examples = [example01, example02, example03];

let disposeScene: (() => void) | undefined;

function renderPage() {
  disposeScene?.();
  disposeScene = undefined;

  const path = window.location.hash.replace(/^#\/?/, '');
  const legacyExample = path.match(/^lesson(0[1-3])$/);
  const exampleId = legacyExample ? `example${legacyExample[1]}` : path.match(/^examples\/([^/]+)$/)?.[1];
  const isExamplesPage = path === 'examples' || path.startsWith('examples/') || Boolean(legacyExample);
  const section = isExamplesPage ? 'Examples' : 'Lessons';

  app.innerHTML = `
    <div class="page">
      <aside class="sidebar">
        <p class="eyebrow">Shader Lab</p>
        <nav class="section-nav" aria-label="Sections">
          <a href="#/lessons"${isExamplesPage ? '' : ' aria-current="true"'}>Lessons</a>
          <a href="#/examples"${isExamplesPage ? ' aria-current="true"' : ''}>Examples</a>
        </nav>
      </aside>
      <main class="viewer"></main>
    </div>
  `;

  const sidebar = app.querySelector<HTMLElement>('.sidebar');
  const viewer = app.querySelector<HTMLElement>('.viewer');

  if (!sidebar || !viewer) {
    throw new Error('Page layout not found');
  }

  document.title = `${section} | coding-shader-lab`;

  if (isExamplesPage) {
    const example = examples.find((item) => item.id === exampleId) ?? examples[0];
    const exampleNav = document.createElement('nav');
    exampleNav.setAttribute('aria-label', 'Examples');
    const list = document.createElement('ul');
    list.className = 'example-list';

    for (const item of examples) {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#/examples/${item.id}`;
      link.textContent = item.title;
      if (item === example) {
        link.setAttribute('aria-current', 'page');
      }
      row.append(link);
      list.append(row);
    }

    exampleNav.append(list);
    sidebar.append(exampleNav);
    disposeScene = createShaderScene(viewer, example);
    return;
  }

  const lessonId = path.match(/^lessons\/([0-9]+)$/)?.[1];
  const lesson = lessons.find((item) => item.id === lessonId);

  if (lesson) {
    const backLink = document.createElement('a');
    backLink.className = 'back-link';
    backLink.href = '#/lessons';
    backLink.textContent = 'Lessons 一覧へ';
    renderLesson(lesson, viewer);
    viewer.prepend(backLink);
    return;
  }

  const heading = document.createElement('h1');
  heading.textContent = 'Lessons';
  const list = document.createElement('ol');
  list.className = 'lesson-list';
  list.lang = 'ja';

  for (const item of lessons) {
    const row = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#/lessons/${item.id}`;
    link.textContent = item.title;
    row.append(link);
    list.append(row);
  }

  viewer.append(heading, list);
}

window.addEventListener('hashchange', renderPage);
renderPage();
