const {Plugin, TextFileView, MarkdownRenderer, Component, Notice, setIcon} = require('obsidian');

function scan(s, emit) {
  let stack=[], i=0, block=false;
 while(i<s.length){
  if(block){
    const e=s.indexOf('*/',i);
    if(e<0)return; 
    i=e+2;
    block=false;
    continue;
  }
  if(s.startsWith('//',i)){
    const e=s.indexOf('\n',i);
    i=e<0?s.length:e+1;
    continue;
  }
  if(s.startsWith('/*',i)){
    block=true;
    i+=2;
    continue;
  }
  if(i===0||s[i-1]==='\n'){
   const m=/^[ \t]*#[ \t]*include[ \t]*(<[^>\n]+>|"[^"\n]+")/.exec(s.slice(i));
    if(m){
      const a=i+m[0].length-m[1].length,b=i+m[0].length;
      emit(a,a+1,'delimiter');
      emit(a+1,b-1,'header');
      emit(b-1,b,'delimiter');
      i=b;continue;
      }
  }
  const raw=/^(?:u8|u|U|L)?R"([^\s()\\]{0,16})\(/.exec(s.slice(i));
  if(raw){
    const end=')'+raw[1]+'"',p=s.indexOf(end,i+raw[0].length);i=p<0?s.length:p+end.length;
    continue;
  }
  const c=s[i];
  
  if (c==="'" && /[0-9]/.test(s[i-1]||'') && /[0-9a-fA-F]/.test(s[i+1]||'')){i++;continue;}
  
  if (c==='"'||c==="'"){i++;while(i<s.length){if(s[i]==='\\'){i+=2;continue;}if(s[i++]===c)break;}continue;}

  if (s.startsWith('::', i)) {
    emit(i, i + 2, 'scope');
    i += 2;
    continue;
  }
  if (i === 0 || !/[\w$]/.test(s[i - 1])) {
    const m = /^(public|private|protected)\b/.exec(s.slice(i));

    if (m) {
        emit(i, i + m[0].length, 'access');
        i += m[0].length;
        continue;
    }
}
  
  if ('([{'.includes(c)){emit(i,i+1,String(stack.length%3));stack.push(c);
  
  } else if (')]}'.includes(c)){const expected='([{ ' [')]}'.indexOf(c)];if(stack[stack.length-1]===expected)stack.pop();emit(i,i+1,String(stack.length%3));}
  i++;
 }
}
const VIEW_TYPE = 'vse-cpp-view';
const CPP_EXTENSIONS = ['cpp', 'h', 'hpp', 'c', 'cc', 'cxx', 'hh', 'hxx'];

// Apply the same custom marks to the rendered code without losing base colors.
function enhanceRenderedCode(code, source) {
    const ranges = [];
    scan(source, (from, to, kind) => ranges.push({from, to, kind}));
    const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let offset = 0;
    while (walker.nextNode()) {
        const node = walker.currentNode;
        nodes.push({node, from: offset, to: offset + node.length});
        offset += node.length;
    }
    let index = 0;
    for (const {node, from, to} of nodes) {
        while (index < ranges.length && ranges[index].to <= from) index++;
        const fragment = document.createDocumentFragment();
        let pos = from;
        for (let j = index; j < ranges.length && ranges[j].from < to; j++) {
            const r = ranges[j];
            const a = Math.max(from, r.from);
            const b = Math.min(to, r.to);
            if (a > pos) fragment.append(node.data.slice(pos - from, a - from));
            const span = document.createElement('span');
            span.className = 'vse-' + r.kind;
            span.textContent = node.data.slice(a - from, b - from);
            fragment.append(span);
            pos = b;
        }
        if (pos === from) continue;
        fragment.append(node.data.slice(pos - from));
        node.replaceWith(fragment);
    }
}

class CppView extends TextFileView {
    constructor(leaf) {
        super(leaf);
        this.source = '';
        this.generation = 0;
    }
    getViewType() { return VIEW_TYPE; }
    getDisplayText() { return this.file?.name || 'C++'; }
    getIcon() { return 'file-code'; }
    canAcceptExtension(ext) { return CPP_EXTENSIONS.includes(ext); }
    getViewData() { return this.source; }
    setViewData(data) {
        this.source = data;
        this.renderCode().catch(error => new Notice('C++ viewer: ' + error.message));
    }
    clear() {
        this.source = '';
        this.generation++;
        if (this.renderComponent) this.removeChild(this.renderComponent);
        this.renderComponent = null;
        this.contentEl.empty();
    }
    async onClose() { this.clear(); }
    async renderCode() {
        const generation = ++this.generation;
        if (this.renderComponent) this.removeChild(this.renderComponent);
        const component = this.addChild(new Component());
        this.renderComponent = component;
        const source = this.source.replace(/\r\n?/g, '\n');
        const host = document.createElement('div');
        host.className = 'vse-cpp-view markdown-rendered';
        const longest = Math.max(2, ...Array.from(source.matchAll(/`+/g), m => m[0].length));
        const fence = '`'.repeat(longest + 1);
        await MarkdownRenderer.render(this.app, fence + 'cpp\n' + source + '\n' + fence, host, this.file?.path || '', component);
        if (generation !== this.generation) return;
        const code = host.querySelector('pre code');
        if (code && code.textContent.startsWith(source)) enhanceRenderedCode(code, source);
        this.contentEl.empty();
        const toolbar = this.contentEl.createDiv('vse-cpp-toolbar');
        const copy = toolbar.createEl('button', {
            attr: { 'aria-label': 'Копировать весь код', title: 'Копировать весь код' }
        });
        setIcon(copy, 'copy');
        copy.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(this.source);
                new Notice('Код скопирован');
            } catch (error) {
                new Notice('Не удалось скопировать код: ' + error.message);
            }
        });
        // Use our own copy button, rather than the Markdown renderer's.
        host.querySelectorAll('.copy-code-button').forEach(button => button.remove());
        this.contentEl.append(host);
    }
}

module.exports = class extends Plugin {
    onload() {
        this.registerView(VIEW_TYPE, leaf => new CppView(leaf));
        this.registerExtensions(CPP_EXTENSIONS, VIEW_TYPE);
    }
};
