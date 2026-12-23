import { constants, copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const [number = '', title = '新しいシェーダー課題', ...extra] = process.argv.slice(2);
if (!/^(?!00)[0-9]{2}$/.test(number) || !title.trim() || /[\r\n]/.test(title) || extra.length > 0) {
  console.error('使い方: pnpm lesson:new <01〜99> ["テーマ名"]');
  process.exit(1);
}

const destination = new URL(`../src/lessons/${number}/`, import.meta.url);
const template = new URL('../docs/lesson-readme-template.md', import.meta.url);
const starter = new URL('./lesson-starter/', import.meta.url);

try {
  mkdirSync(destination);
} catch (error) {
  if (error.code === 'EEXIST') {
    console.error(`レッスン #${number} はすでにあります。`);
    process.exit(1);
  }
  throw error;
}

try {
  const readme = readFileSync(template, 'utf8')
    .replace('# 週次演習 #NN：テーマ名', () => `# 週次演習 #${number}：${title.trim()}`)
    .replace('curriculum-stage: NN', `curriculum-stage: ${number}`);
  writeFileSync(new URL('README.md', destination), readme, { flag: 'wx' });

  for (const file of ['vertex.vert', 'fragment.frag', 'preview.ts']) {
    copyFileSync(new URL(file, starter), new URL(file, destination), constants.COPYFILE_EXCL);
  }
} catch (error) {
  rmSync(destination, { recursive: true });
  throw error;
}

console.log(`レッスン #${number} を作成しました: ${fileURLToPath(destination)}`);
console.log(`シェーダーの表示: /#/lessons/${number}/shader`);
