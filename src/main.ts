import './style.css';
import { createShaderScene } from './lib/createShaderScene';
import { lesson01 } from './lessons/lesson01';
import { lesson02 } from './lessons/lesson02';
import { lesson03 } from './lessons/lesson03';

const appElement = document.querySelector<HTMLDivElement>('#app');

if (!appElement) {
  throw new Error('#app not found');
}

const app = appElement;

const lessons = [lesson01, lesson02, lesson03];
const defaultLesson = lessons[0];

function getLessonFromHash() {
  const lessonId = window.location.hash.replace(/^#\/?/, '');

  return lessons.find((lesson) => lesson.id === lessonId) ?? defaultLesson;
}

function renderIndex() {
  const items = lessons
    .map((lesson) => {
      const href = `#/${lesson.id}`;
      return `<li><a href="${href}">${lesson.title}</a></li>`;
    })
    .join('');

  app.innerHTML = `
    <div class="page">
      <aside class="sidebar">
        <p class="eyebrow">Shader Lab</p>
        <h1>Lessons</h1>
        <ul class="lesson-list">${items}</ul>
      </aside>
      <main class="viewer"></main>
    </div>
  `;
}

function updateActiveLink(activeLessonId: string) {
  const links = app.querySelectorAll<HTMLAnchorElement>('.lesson-list a');

  for (const link of links) {
    const isActive = link.getAttribute('href') === `#/${activeLessonId}`;
    link.classList.toggle('is-active', isActive);
  }
}

renderIndex();

const viewerElement = app.querySelector<HTMLElement>('.viewer');

if (!viewerElement) {
  throw new Error('.viewer not found');
}

const viewer = viewerElement;

let disposeScene = createShaderScene(viewer, getLessonFromHash());

function renderLesson() {
  const lesson = getLessonFromHash();

  updateActiveLink(lesson.id);
  disposeScene();
  disposeScene = createShaderScene(viewer, lesson);
}

window.addEventListener('hashchange', renderLesson);

if (!window.location.hash) {
  window.location.hash = `/${defaultLesson.id}`;
} else {
  renderLesson();
}
