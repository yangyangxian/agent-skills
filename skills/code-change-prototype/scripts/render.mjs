import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

function check(ok, path, reason) {
  if (!ok) throw new Error(`${path}：${reason}`);
}

function fields(obj, path, required, optional = []) {
  check(obj && typeof obj === 'object' && !Array.isArray(obj), path, '应为对象');
  for (const key of required) {
    check(typeof obj[key] === 'string' && obj[key].trim(), `${path}.${key}`, '应为非空字符串');
  }
  for (const key of optional) {
    check(obj[key] === undefined || typeof obj[key] === 'string', `${path}.${key}`, '应为字符串');
  }
}

function records(obj, path, visit) {
  fields(obj, path, []);
  for (const [id, item] of Object.entries(obj)) {
    check(/^[A-Za-z0-9_-]+$/.test(id), path, `无效 ID ${id}`);
    visit(item, `${path}.${id}`);
  }
}

function validate(data) {
  fields(data, '原型', ['title', 'baseline', 'version', 'entry']);
  const { files, changes, flow, scenarios, dependencies = [] } = data;
  records(files, 'files', (file, path) => {
    fields(file, path, ['path', 'change', 'note'], ['from', 'group']);
    check(['A', 'M', 'D', 'R', '='].includes(file.change), path, '无效的文件变更类型');
    if (file.change === 'R') check(file.from?.trim(), path, '重命名需提供 from');
  });

  function fileRef(id, path, side) {
    check(Object.hasOwn(files, id), path, `找不到文件 ID ${id}`);
    const forbidden = side === 'before' ? 'A' : 'D';
    check(files[id].change !== forbidden, path, `${side} 不能引用 ${forbidden} 类文件 ${id}`);
  }

  records(changes, 'changes', (item, path) => {
    fields(item, path, ['title', 'kind', 'note'], ['review']);
    check(['保留', '修改', '迁移', '新增', '删除', '替换'].includes(item.kind), path, '无效的变更类型');
    for (const side of ['before', 'after']) {
      const where = `${path}.${side}`;
      if (item.kind === (side === 'before' ? '新增' : '删除')) {
        check(!Object.hasOwn(item, side), where, `${item.kind}时请省略此字段`);
        continue;
      }
      const same = side === 'after' && item.after === 'same';
      if (same) check(['保留', '修改'].includes(item.kind), where, '仅保留或修改时可用 same');
      const def = same ? item.before : item[side];
      fields(def, where, ['file', 'name', 'signature']);
      fileRef(def.file, where, side);
      if (def.line !== undefined) check(Number.isSafeInteger(def.line) && def.line > 0, where, 'line 应为正整数');
    }
  });

  check(Array.isArray(flow) && flow.length, 'flow', '至少需要一个调用步骤');
  flow.forEach((id, i) => check(typeof id === 'string' && Object.hasOwn(changes, id), `flow[${i}]`, '需引用变更 ID'));
  check(Array.isArray(scenarios) && scenarios.length, 'scenarios', '至少需要一个场景');
  scenarios.forEach((scene, i) => {
    fields(scene, `scenarios[${i}]`, ['name'], ['note']);
    for (const side of ['before', 'after']) {
      const path = `scenarios[${i}].${side}`;
      fields(scene[side], path, ['result']);
      const { skip = [] } = scene[side];
      check(Array.isArray(skip) && skip.every(id => flow.includes(id)), path, 'skip 应为调用步骤 ID 数组');
    }
  });

  check(Array.isArray(dependencies), 'dependencies', '应为数组');
  dependencies.forEach((edge, i) => {
    const path = `dependencies[${i}]`;
    fields(edge, path, ['from', 'to', 'change', 'label']);
    check(['A', 'D', '='].includes(edge.change), path, '依赖变更类型须为 A、D 或 =');
    for (const id of [edge.from, edge.to]) {
      if (edge.change !== 'A') fileRef(id, path, 'before');
      if (edge.change !== 'D') fileRef(id, path, 'after');
    }
  });
}

try {
  const args = process.argv.slice(2);
  if (args.length !== 2) throw new Error('用法：node scripts/render.mjs INPUT.json OUTPUT.html');
  const [input, output] = args;
  const data = JSON.parse(await readFile(input, 'utf8'));
  validate(data);
  const template = await readFile(new URL('../assets/preview.html', import.meta.url), 'utf8');
  const parts = template.split('__PROTOTYPE_JSON__');
  check(parts.length === 2, 'preview.html', '模板必须且只能含一个数据占位符');
  // JSON 置于 application/json 脚本块内，转义原始 HTML 分隔符并保留原值。
  const json = JSON.stringify(data).replace(/[<>&\u2028\u2029]/g, c =>
    '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, parts.join(json), { flag: 'wx' });
  console.log(output);
} catch (error) {
  console.error(error.code === 'EEXIST' ? `文件已存在，请更换输出路径：${error.path}` : error.message);
  process.exitCode = 1;
}
