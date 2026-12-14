import './style.css';
import { createShaderScene } from './lib/createShaderScene';
import { example01 } from './examples/example01';
import { example02 } from './examples/example02';
import { example03 } from './examples/example03';

const appElement = document.querySelector<HTMLDivElement>('#app');

if (!appElement) {
  throw new Error('#app not found');
}

const app = appElement;

const examples = [example01, example02, example03];
const defaultExample = examples[0];

function getExampleFromHash() {
  const exampleId = window.location.hash.replace(/^#\/?/, '');

  return examples.find((example) => example.id === exampleId) ?? defaultExample;
}

function renderIndex() {
  const items = examples
    .map((example) => {
      const href = `#/${example.id}`;
      return `<li><a href="${href}">${example.title}</a></li>`;
    })
    .join('');

  app.innerHTML = `
    <div class="page">
      <aside class="sidebar">
        <p class="eyebrow">Shader Lab</p>
        <h1>Examples</h1>
        <ul class="example-list">${items}</ul>
      </aside>
      <main class="viewer"></main>
    </div>
  `;
}

function updateActiveLink(activeExampleId: string) {
  const links = app.querySelectorAll<HTMLAnchorElement>('.example-list a');

  for (const link of links) {
    const isActive = link.getAttribute('href') === `#/${activeExampleId}`;
    link.classList.toggle('is-active', isActive);
  }
}

renderIndex();

const viewerElement = app.querySelector<HTMLElement>('.viewer');

if (!viewerElement) {
  throw new Error('.viewer not found');
}

const viewer = viewerElement;

let disposeScene = createShaderScene(viewer, getExampleFromHash());

function renderExample() {
  const example = getExampleFromHash();

  updateActiveLink(example.id);
  disposeScene();
  disposeScene = createShaderScene(viewer, example);
}

window.addEventListener('hashchange', renderExample);

if (!window.location.hash) {
  window.location.hash = `/${defaultExample.id}`;
} else {
  renderExample();
}
