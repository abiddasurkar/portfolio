import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('out');

function walkAndFlattenNextSegmentDirs(currentDir) {
  if (!fs.existsSync(currentDir)) return 0;
  let fixedCount = 0;

  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const fullPath = path.join(currentDir, entry.name);

    if (entry.name.startsWith('__next.')) {
      // Windows Next.js 16 static-export bug: path.relative uses '\', creating nested __next.<seg>/<child>/__PAGE__.txt
      // instead of flat __next.<seg>.<child>.__PAGE__.txt
      const stack = [{ dir: fullPath, prefix: entry.name }];
      while (stack.length > 0) {
        const { dir, prefix } = stack.pop();
        for (const child of fs.readdirSync(dir, { withFileTypes: true })) {
          const childFull = path.join(dir, child.name);
          if (child.isDirectory()) {
            stack.push({ dir: childFull, prefix: `${prefix}.${child.name}` });
          } else if (child.isFile() && child.name.endsWith('.txt')) {
            const flatName = `${prefix}.${child.name}`;
            const flatDest = path.join(currentDir, flatName);
            fs.copyFileSync(childFull, flatDest);
            fixedCount += 1;
          }
        }
      }
      fs.rmSync(fullPath, { recursive: true, force: true });
    } else {
      fixedCount += walkAndFlattenNextSegmentDirs(fullPath);
    }
  }

  return fixedCount;
}

const count = walkAndFlattenNextSegmentDirs(OUT_DIR);
console.log(`normalize-rsc-segments: flattened ${count} RSC segment file(s) in ${OUT_DIR}.`);
