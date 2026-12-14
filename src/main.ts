import './style.css';
import { createShaderScene } from './lib/createShaderScene';
import { example01 } from './examples/example01';
import { example02 } from './examples/example02';
import { example03 } from './examples/example03';
import { lessons, renderLesson } from './lessons/catalog';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('#app not found');
}

app.innerHTML = `
  <div class="page">
    <aside class="sidebar">
      <p class="eyebrow">Shader Lab</p>
      <nav class="section-nav" aria-label="Sections">
        <a href="#/lessons">Lessons</a>
        <a href="#/examples">Examples</a>
      </nav>
      <nav class="lesson-nav" aria-label="レッスン" lang="ja"></nav>
      <nav class="example-nav" aria-label="Examples"></nav>
    </aside>
    <main class="viewer"></main>
  </div>
`;

const sectionNav = app.querySelector<HTMLElement>('.section-nav');
const lessonNav = app.querySelector<HTMLElement>('.lesson-nav');
const exampleNav = app.querySelector<HTMLElement>('.example-nav');
const viewer = app.querySelector<HTMLElement>('.viewer');

if (!sectionNav || !lessonNav || !exampleNav || !viewer) {
  throw new Error('Page layout not found');
}

const examples = [example01, example02, example03];

function createLink(href: string, title: string) {
  const link = document.createElement('a');
  link.href = href;
  link.textContent = title;
  return link;
}

function createLessonList(showShaders: boolean) {
  const list = document.createElement('ol');
  list.className = showShaders ? 'lesson-tree' : 'lesson-list';
  list.lang = 'ja';

  for (const lesson of lessons) {
    const row = document.createElement('li');
    const href = `#/lessons/${lesson.id}`;
    row.append(createLink(href, lesson.title));

    if (showShaders && lesson.preview) {
      const children = document.createElement('ul');
      const child = document.createElement('li');
      child.append(createLink(`${href}/shader`, lesson.previewLabel));
      children.append(child);
      row.append(children);
    }

    list.append(row);
  }

  return list;
}

function createExampleList() {
  const list = document.createElement('ul');
  list.className = 'example-list';

  for (const example of examples) {
    const row = document.createElement('li');
    row.append(createLink(`#/examples/${example.id}`, example.title));
    list.append(row);
  }

  return list;
}

function setCurrentLink(navigation: HTMLElement, href: string, current: 'true' | 'page') {
  navigation.querySelector('[aria-current]')?.removeAttribute('aria-current');
  navigation.querySelector<HTMLAnchorElement>(`a[href="${href}"]`)?.setAttribute('aria-current', current);
}

lessonNav.append(createLessonList(true));
exampleNav.append(createExampleList());

let disposeScene: (() => void) | undefined;

const renderPage = () => {
  disposeScene?.();
  disposeScene = undefined;

  const path = window.location.hash.replace(/^#\/?/, '');
  const legacyExample = path.match(/^lesson(0[1-3])$/);
  const exampleId = legacyExample ? `example${legacyExample[1]}` : path.match(/^examples\/([^/]+)$/)?.[1];
  const isExamplesPage = path === 'examples' || path.startsWith('examples/') || Boolean(legacyExample);

  lessonNav.hidden = isExamplesPage;
  exampleNav.hidden = !isExamplesPage;
  setCurrentLink(sectionNav, isExamplesPage ? '#/examples' : '#/lessons', 'true');
  document.title = `${isExamplesPage ? 'Examples' : 'Lessons'} | coding-shader-lab`;

  if (isExamplesPage) {
    const example = examples.find((item) => item.id === exampleId) ?? examples[0];
    setCurrentLink(exampleNav, `#/examples/${example.id}`, 'page');
    disposeScene = createShaderScene(viewer, example);
    return;
  }

  const lessonPath = path.match(/^lessons\/([0-9]+)(\/shader)?$/);
  const lesson = lessons.find((item) => item.id === lessonPath?.[1]);

  if (lesson) {
    const href = `#/lessons/${lesson.id}`;
    if (lessonPath?.[2] && lesson.preview) {
      setCurrentLink(lessonNav, `${href}/shader`, 'page');
      const heading = document.createElement('h1');
      heading.textContent = lesson.title;
      heading.lang = 'ja';
      const canvasContainer = document.createElement('div');
      canvasContainer.className = 'lesson-preview-canvas';
      viewer.replaceChildren(heading, canvasContainer);
      disposeScene = createShaderScene(canvasContainer, lesson.preview);
      return;
    }

    setCurrentLink(lessonNav, href, 'page');
    renderLesson(lesson, viewer);
    return;
  }

  lessonNav.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const heading = document.createElement('h1');
  heading.textContent = 'Lessons';
  viewer.replaceChildren(heading, createLessonList(false));
};

window.addEventListener('hashchange', renderPage);
renderPage();
