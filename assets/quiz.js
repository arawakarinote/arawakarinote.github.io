/* アラ・ワカリノート 共通クイズ。答えはどこにも送らない。 */
(function(){
const D=window.QUIZ; const Q=D.questions;
const $=id=>document.getElementById(id);
let order=[],i=0,res=[],stage=0; // stage: 0=本編, 1=続き
const first=D.firstCount||Q.length;
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function show(id){['start','quiz','result','more'].forEach(s=>{if($(s))$(s).hidden=(s!==id)});window.scrollTo(0,0)}
function begin(from,to){order=[];for(let k=from;k<to;k++)order.push(k);i=0;render();show('quiz')}
function prog(){
  const p=$('prog');p.innerHTML='';
  order.forEach((k,j)=>{const s=el('span');s.className=j<i?(res[k]?'ok':'ng'):(j===i?'on':'');p.appendChild(s)});
  p.classList.toggle('many',order.length>6);
}
function render(){
  const q=Q[order[i]];
  prog();
  $('qno').textContent=(i+1)+' / '+order.length;
  $('scene').textContent=q.scene||'';$('scene').hidden=!q.scene;
  $('ask').textContent=q.ask||(q.c.length>2?'どれが正しい？':'どっちが正しい？');
  const box=$('choices');box.innerHTML='';
  q.c.forEach((t,k)=>{
    const b=el('button','choice en');const n=el('span','n',String(k+1));const s=el('span','',t);
    b.append(n,s);b.onclick=()=>answer(k);box.appendChild(b);
  });
  $('fb').classList.remove('show');$('next').classList.remove('show');
}
function answer(k){
  const q=Q[order[i]],ok=k===q.a;res[order[i]]=ok;
  [...$('choices').children].forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add('right');else if(j===k)b.classList.add('wrong')});
  $('fbmark').textContent=ok?'○ 正解！':'× 正しいのは '+(q.a+1);
  $('fbmark').className='mark '+(ok?'ok':'ng');
  $('fbwhy').textContent=q.why;
  $('fbimg').src=ok?'/img/ara-happy.png':'/img/ara-think.png';
  $('fb').classList.add('show');
  $('next').textContent=i<order.length-1?'次へ':'結果を見る';
  $('next').classList.add('show');
  $('next').focus({preventScroll:true});
}
function goLink(step){
  const s=D.steps[step];const notYet=s.open&&new Date()<new Date(s.open);
  const a=el(notYet?'div':'a','go');if(!notYet)a.href=s.url;
  const box=el('span');const t=el('span','t','くわしく：'+step+' '+s.t);const w=el('span','when','note・'+(s.free||'はじめの部分は無料')+(notYet?'（'+s.when+' 公開）':''));
  box.append(t,el('br'),w);a.append(box);if(!notYet)a.append(el('span','arrow','→'));return a;
}
function result(){
  const done=order;
  if(stage===0&&D.firstCount&&done.every(k=>res[k])){show('more');return}
  const all=[];for(let k=0;k<(stage===1?Q.length:first);k++)all.push(k);
  const sc=all.filter(k=>res[k]).length;
  $('sc').textContent=sc;$('tot').textContent=' / '+all.length;
  const wrong=all.filter(k=>!res[k]);
  let msg;
  if(D.mode==='start'){
    if(!wrong.length)msg=D.allOk;
    else{const st=Q[wrong[0]].step;msg='あなたのスタート地点：'+st;}
  }else msg=sc===all.length?D.allOk:(wrong.length===1?'あと1つ。× のところだけ見ておこう。':'× のところから、1つずつでOK。');
  $('msg').textContent=msg;
  $('resimg').src=wrong.length?'/img/ara-think.png':'/img/ara-happy.png';
  const top=$('topgo');top.innerHTML='';
  if(D.mode==='start'&&wrong.length)top.appendChild(goLink(Q[wrong[0]].step));
  if(D.mode==='start'&&!wrong.length&&D.nextStep)top.appendChild(goLink(D.nextStep));
  const rows=$('rows');rows.innerHTML='';const seen={};if(D.mode==='start'&&wrong.length)seen[Q[wrong[0]].step]=1;
  all.forEach(k=>{
    const q=Q[k];const r=el('div','res-row');
    r.appendChild(el('span','m '+(res[k]?'ok':'ng'),res[k]?'○':'×'));
    const d=el('div');d.style.flex='1';
    const p=el('p','en',q.show||q.c[q.a]);p.style.margin='0';p.style.fontWeight='700';
    const w=el('p','',q.why);w.style.margin='2px 0 0';w.style.fontSize='.92rem';
    d.append(p,w);
    if(!res[k]&&q.step&&!seen[q.step]){seen[q.step]=1;d.appendChild(goLink(q.step))}
    r.append(d);rows.appendChild(r);
  });
  show('result');
  try{if(window.goatcounter&&goatcounter.count)goatcounter.count({path:location.pathname+'#done',title:'解き終えた',event:true})}catch(e){}
}
$('next').onclick=()=>{if(i<order.length-1){i++;render()}else result()};
$('go').onclick=()=>{res=[];stage=0;begin(0,first)};
$('again').onclick=()=>{res=[];stage=0;begin(0,first)};
if($('moreyes'))$('moreyes').onclick=()=>{stage=1;begin(first,Q.length)};
if($('moreno'))$('moreno').onclick=()=>{stage=0;result2()};
function result2(){const s=D.firstCount;D.firstCount=0;result();D.firstCount=s}
$('share').onclick=async()=>{
  const d={title:D.title,text:D.shareText||D.title,url:location.href};
  if(navigator.share){try{await navigator.share(d)}catch(e){}}
  else{try{await navigator.clipboard.writeText(location.href);$('share').textContent='リンクをコピーしました'}catch(e){}}
};
})();
