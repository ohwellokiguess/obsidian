const {Plugin, TextFileView, MarkdownRenderer, Component, Notice} = require('obsidian');
const {ViewPlugin, Decoration} = require('@codemirror/view');
const {RangeSetBuilder} = require('@codemirror/state');
const marks = {};

for (const c of ['0','1','2','delimiter','header','scope', 'access'])
  marks[c] = Decoration.mark({class:'vse-'+c});
  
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
function blocks(doc,emit){
  let fence=null,start=0;
  for(let n=1;n<=doc.lines;n++){
    const l=doc.line(n);
    if(!fence){
      const m=/^ {0,3}(`{3,}|~{3,})\s*([^\s`~]*)/.exec(l.text);
      if(m){
        fence={char:m[1][0],len:m[1].length,cpp:/^(cpp|c\+\+|cxx|cc|hpp|c)$/i.test(m[2])};
        start=l.to+1;}
      }else{
        const m=/^ {0,3}(`{3,}|~{3,})\s*$/.exec(l.text);
        if(m&&m[1][0]===fence.char&&m[1].length>=fence.len){
          if(fence.cpp&&start<=l.from)scan(doc.sliceString(start,l.from),(a,b,c)=>emit(start+a,start+b,c));
          fence=null;
          }
        }
      }
      if(fence&&fence.cpp&&start<=doc.length)scan(doc.sliceString(start),(a,b,c)=>emit(start+a,start+b,c));
    }
function decorations(view){
  const b=new RangeSetBuilder();
  blocks(view.state.doc,(a,z,c)=>b.add(a,z,marks[c]));
  return b.finish();
}
const VIEW_TYPE = 'vse-cpp-view';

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
    canAcceptExtension(ext) { return ['cpp', 'h', 'hpp', 'c', 'cc', 'cxx', 'hh', 'hxx'].includes(ext); }
    getViewData() { return this.source; }
    setViewData(data, clear) {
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
        this.contentEl.append(host);
    }
}

module.exports=class extends Plugin{onload(){
  this.registerView(VIEW_TYPE, leaf => new CppView(leaf));
  this.registerExtensions(['cpp', 'h', 'hpp', 'c', 'cc', 'cxx', 'hh', 'hxx'], VIEW_TYPE);
  this.registerEditorExtension(ViewPlugin.fromClass(class{constructor(v){this.decorations=decorations(v);}
  update(u){if(u.docChanged)this.decorations=decorations(u.view);}}, 
  {decorations:v=>v.decorations}));}};
