/* _deepview.js —— 模拟 paper.html 的渲染，检查某篇论文的详解块能不能正常出来
 *
 * 用法：
 *   node _deepview.js            # 全量：每篇都渲染一遍，只报异常
 *   node _deepview.js 42         # 只看 42 号：打印标题、名片、小节列表
 */
const fs = require('fs');

const DATA = ['papersdata.js', 'papersdata2.js', 'papersdata3.js', 'papersdata4.js',
  'papersdata5.js', 'papersdata6.js', 'papersdata7.js', 'papersdata8.js',
  'papersdata9.js', 'papersdata10.js', 'papersdata11.js', 'papersdata12.js'];
const DEEP = Array.from({ length: 12 }, (_, i) => 'paperdeep' + (i + 1) + '.js');

const inline = fs.readFileSync('paper.html', 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const src = DATA.concat(DEEP).map((f) => fs.readFileSync(f, 'utf8')).join('\n') + '\n' + inline;

function render(id) {
  const nodes = {};
  const node = (k) => (nodes[k] = nodes[k] || {
    id: k, innerHTML: '', textContent: '',
    addEventListener() {}, querySelector() { return { textContent: '' }; }
  });
  new Function('window', 'document', 'location', src)(
    {}, { title: '', getElementById: (k) => node(k) }, { search: '?id=' + id });
  return nodes.deep ? nodes.deep.innerHTML : '';
}

const arg = process.argv[2];
if (arg) {
  const id = Number(arg);
  const html = render(id);
  if (!html) { console.log('id ' + id + ' 没有详解（或渲染为空）'); process.exit(1); }
  const plain = html.replace(/<[^>]+>/g, '\n').split('\n').map((s) => s.trim()).filter(Boolean);
  console.log('渲染成功，长度 ' + html.length);
  console.log('\n标题:', plain[0]);
  console.log('\n名片:');
  const metaStart = plain.findIndex((s) => /^(作者|团队)$/.test(s));
  for (let i = metaStart; i < plain.length && i < metaStart + 14; i += 2) {
    if (!plain[i] || !plain[i + 1]) break;
    console.log('  ' + plain[i] + '：' + plain[i + 1].slice(0, 60));
  }
  console.log('\n小节:');
  for (const h of (html.match(/class="dh">([^<]+)</g) || [])) console.log('  · ' + h.replace(/class="dh">|</g, ''));
} else {
  let ok = 0; const bad = [];
  for (let id = 1; id <= 300; id++) {
    try {
      const h = render(id);
      if (h.includes('deeplb clickable') && h.includes('deep collapsed')) ok++;
      else bad.push(id);
    } catch (e) { bad.push(id + '(抛错)'); }
  }
  console.log('可正常渲染 ' + ok + ' 篇；异常 ' + bad.length + ' 篇' + (bad.length ? '：' + bad.slice(0, 30).join(',') : ''));
  process.exit(bad.length ? 1 : 0);
}
