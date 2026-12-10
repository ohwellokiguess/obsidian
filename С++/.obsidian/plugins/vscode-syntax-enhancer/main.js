const {Plugin} = require('obsidian');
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
module.exports = class extends Plugin {
    onload() {
        this.registerEditorExtension(ViewPlugin.fromClass(class {
            constructor(view) { this.decorations = decorations(view); }
            update(update) {
                if (update.docChanged) this.decorations = decorations(update.view);
            }
        }, {decorations: view => view.decorations}));
    }
};
