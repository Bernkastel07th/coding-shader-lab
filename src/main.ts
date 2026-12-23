import './style.css';
import { createShaderScene } from './lib/createShaderScene';
import { example01 } from './examples/example01';
import { example02 } from './examples/example02';
import { example03 } from './examples/example03';
import { lessons, renderLesson } from './lessons/catalog';
import { solutions, renderSolution } from './solution/catalog';
import type { LessonPreview } from './lib/lessonPreview';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('#app not found');
}

app.innerHTML = `
  <div class="page">
    <aside class="sidebar">
      <p class="sidebar-title">Shader Lab</p>
      <nav class="section-nav" aria-label="Sections">
        <a href="#/lessons">Lessons</a>
        <a href="#/examples">Examples</a>
        <a href="#/solutions">Solutions</a>
      </nav>
      <nav class="lesson-nav" aria-label="レッスン" lang="ja"></nav>
      <nav class="example-nav" aria-label="Examples"></nav>
      <nav class="solution-nav" aria-label="解答" lang="ja"></nav>
    </aside>
    <main class="viewer"></main>
  </div>
`;

const sectionNav = app.querySelector<HTMLElement>('.section-nav');
const lessonNav = app.querySelector<HTMLElement>('.lesson-nav');
const exampleNav = app.querySelector<HTMLElement>('.example-nav');
const solutionNav = app.querySelector<HTMLElement>('.solution-nav');
const viewer = app.querySelector<HTMLElement>('.viewer');

if (!sectionNav || !lessonNav || !exampleNav || !solutionNav || !viewer) {
  throw new Error('Page layout not found');
}

const examples = [example01, example02, example03];

function createLink(href: string, title: string) {
  const link = document.createElement('a');
  link.href = href;
  link.textContent = title;
  return link;
}

function createLessonList(
  items: ReadonlyArray<{ id: string; title: string; preview?: LessonPreview; previewLabel: string }>,
  section: 'lessons' | 'solutions',
  showShaders: boolean,
) {
  const list = document.createElement('ol');
  list.className = showShaders ? 'lesson-tree' : 'lesson-list';
  list.lang = 'ja';

  for (const lesson of items) {
    const row = document.createElement('li');
    const href = `#/${section}/${lesson.id}`;

    if (showShaders && lesson.preview) {
      const branch = document.createElement('details');
      const label = document.createElement('summary');
      label.textContent = lesson.title.replace(/^(週次演習|模範解答)\s+/, '');
      const children = document.createElement('ul');
      const overview = document.createElement('li');
      const overviewLink = createLink(href, '本文');
      overviewLink.setAttribute('aria-label', `本文：${lesson.title}`);
      overview.append(overviewLink);
      const child = document.createElement('li');
      const previewLink = createLink(`${href}/shader`, lesson.previewLabel);
      previewLink.setAttribute('aria-label', `${lesson.previewLabel}：${lesson.title}`);
      child.append(previewLink);
      children.append(overview, child);
      branch.append(label, children);
      row.append(branch);
    } else {
      row.append(createLink(href, lesson.title));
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
  const link = navigation.querySelector(`a[href="${href}"]`);
  link?.setAttribute('aria-current', current);
  const branch = link?.closest('details');
  if (branch) branch.open = true;
}

lessonNav.append(createLessonList(lessons, 'lessons', true));
solutionNav.append(createLessonList(solutions, 'solutions', true));
exampleNav.append(createExampleList());

let disposeScene: (() => void) | undefined;

function renderLessonPreview(title: string, preview: LessonPreview, container: HTMLElement) {
  const heading = document.createElement('h1');
  heading.textContent = title;
  heading.lang = 'ja';
  const canvasContainer = document.createElement('div');
  canvasContainer.className = preview.kind === 'interactive' ? 'lesson-interactive' : 'lesson-preview-canvas';
  container.replaceChildren(heading, canvasContainer);
  return preview.kind === 'interactive' ? preview.mount(canvasContainer) : createShaderScene(canvasContainer, preview);
}

const renderPage = () => {
  disposeScene?.();
  disposeScene = undefined;

  const path = window.location.hash.replace(/^#\/?/, '');
  const legacyExample = path.match(/^lesson(0[1-3])$/);
  const exampleId = legacyExample ? `example${legacyExample[1]}` : path.match(/^examples\/([^/]+)$/)?.[1];
  const isExamplesPage = path === 'examples' || path.startsWith('examples/') || Boolean(legacyExample);

  const isSolutionsPage = path === 'solutions' || path.startsWith('solutions/');
  const section = isSolutionsPage ? 'solutions' : isExamplesPage ? 'examples' : 'lessons';
  lessonNav.hidden = section !== 'lessons';
  exampleNav.hidden = section !== 'examples';
  solutionNav.hidden = section !== 'solutions';
  setCurrentLink(sectionNav, `#/${section}`, 'true');
  const sectionTitle = section === 'solutions' ? 'Solutions' : section === 'examples' ? 'Examples' : 'Lessons';
  document.title = `${sectionTitle} | coding-shader-lab`;

  if (isExamplesPage) {
    const example = examples.find((item) => item.id === exampleId) ?? examples[0];
    setCurrentLink(exampleNav, `#/examples/${example.id}`, 'page');
    disposeScene = createShaderScene(viewer, example);
    return;
  }

  if (isSolutionsPage) {
    const solutionPath = path.match(/^solutions\/([0-9]+)(\/shader)?$/);
    const solution = solutions.find((item) => item.id === solutionPath?.[1]);
    if (solution) {
      const href = `#/solutions/${solution.id}`;
      if (solutionPath?.[2] && solution.preview) {
        setCurrentLink(solutionNav, `${href}/shader`, 'page');
        disposeScene = renderLessonPreview(solution.title, solution.preview, viewer);
      } else {
        setCurrentLink(solutionNav, href, 'page');
        renderSolution(solution, viewer);
      }
      return;
    }

    solutionNav.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const heading = document.createElement('h1');
    heading.textContent = 'Solutions';
    if (solutions.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = '収録済みの解答はまだありません。';
      viewer.replaceChildren(heading, empty);
    } else {
      viewer.replaceChildren(heading, createLessonList(solutions, 'solutions', false));
    }
    return;
  }

  const lessonPath = path.match(/^lessons\/([0-9]+)(\/shader)?$/);
  const lesson = lessons.find((item) => item.id === lessonPath?.[1]);

  if (lesson) {
    const href = `#/lessons/${lesson.id}`;
    if (lessonPath?.[2] && lesson.preview) {
      setCurrentLink(lessonNav, `${href}/shader`, 'page');
      disposeScene = renderLessonPreview(lesson.title, lesson.preview, viewer);
      return;
    }

    setCurrentLink(lessonNav, href, 'page');
    renderLesson(lesson, viewer, solutions.some((item) => item.id === lesson.id));
    return;
  }

  lessonNav.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const heading = document.createElement('h1');
  heading.textContent = 'Lessons';
  viewer.replaceChildren(heading, createLessonList(lessons, 'lessons', false));
};

window.addEventListener('hashchange', renderPage);
renderPage();
