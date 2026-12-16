/* 入試の長文ページ。答えはどこにも送らない。 */
(function(){
var cards=[].slice.call(document.querySelectorAll('.qcard'));var done=0,ok=0;
document.querySelectorAll('[data-open]').forEach(function(a){if(a.dataset.open&&new Date()<new Date(a.dataset.open)){if(a.closest('#nav-next')||a.getAttribute('href').indexOf('/yomu/')===0)a.remove();else{var w=a.querySelector('.when');if(w)w.textContent+='（'+(+a.dataset.open.slice(5,7))+'/'+(+a.dataset.open.slice(8,10))+' 公開）';a.removeAttribute('href');var ar=a.querySelector('.arrow');if(ar)ar.remove();}}});
cards.forEach(function(c){
  var a=+c.dataset.a;var bs=[].slice.call(c.querySelectorAll('.choice'));
  bs.forEach(function(b){b.onclick=function(){
    var k=+b.dataset.k,right=k===a;
    bs.forEach(function(x,j){x.disabled=true;if(j===a)x.classList.add('right');else if(j===k)x.classList.add('wrong')});
    var m=c.querySelector('.mark');m.textContent=right?'○ 正解！':'× 正しいのは '+'アイウエオ'[a];m.className='mark '+(right?'ok':'ng');
    c.querySelector('.feedback img').src=right?'/img/ara-happy.png':'/img/ara-think.png';
    c.querySelector('.feedback').classList.add('show');
    done++;if(right)ok++;
    if(done===cards.length){var r=document.getElementById('result');r.hidden=false;
      document.getElementById('sc').textContent=ok;document.getElementById('tot').textContent=' / '+cards.length;
      document.getElementById('msg').textContent=ok===cards.length?'ぜんぶ正解！':'× の問題は「本文のどこ？」をもう一度読もう。';
      try{if(window.goatcounter&&goatcounter.count)goatcounter.count({path:location.pathname+'#done',title:'解き終えた',event:true})}catch(e){}}
  }});
});
})();
