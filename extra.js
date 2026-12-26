/* ============ GUIA, ABERTURA, NOTIFICAÇÕES, LINHA DO TEMPO, BUSCA, CAPÍTULOS E TENSÃO ============ */
const icq=ic=>ic&&ic.startsWith('av:')?AV[ic.slice(3)]:ic, ehImg=u=>u.startsWith('data:')||/^fotos\//.test(u);
const emailOk=e=>(e.c||1)<=S.cap&&(!e.se||!!e.se());
const vaiPara=r=>{if(!r||ocup||!S)return;typeof r==='function'?r():abrir(r[0],...r.slice(1))};

/* ---------- notificações: ficam o bastante para ler e nunca se perdem ---------- */
const chaveR=r=>r&&r[r.length-1]?[].concat(r[r.length-1]).join(':'):'';
function notif(ic,t,x,r,cls=''){if(cls==='pst')return ilha(ic,t,x,r);const n=$('#nots');
 if(S&&r){const k=chaveR(r)+t;S.nots=[{ic,t,x,r,h:hora()},...S.nots.filter(z=>chaveR(z.r)+z.t!==k)].slice(0,20)}
 let e=[...n.children].find(o=>o.dataset.t===t&&!o.classList.contains('sai'));const u=icq(ic),m=`${ehImg(u)?`<img class="av p" src="${u}" alt="">`:`<span class="em">${u}</span>`}<div><b>${esc(t)}</b><span>${esc(x)}</span></div><time>agora</time>`;
 if(!e){while(n.children.length)n.firstChild.remove();e=document.createElement('button');e.className='not';e.dataset.t=t;n.append(e);
  const sai=()=>{if(e.classList.contains('sai'))return;e.classList.add('sai');setTimeout(()=>e.remove(),240)};e._sai=sai;e.onpointerdown=ev=>{clearTimeout(e._t);e._p=[ev.clientX,ev.clientY];try{e.setPointerCapture(ev.pointerId)}catch(x){}};
  const abre=()=>{if(e._f)return;e._f=1;sai();vaiPara(e._r)};e.onclick=ev=>{ev.stopPropagation();abre()};
  /* vale ao soltar o dedo, mesmo que o texto tenha mudado no meio do toque; deslizar para cima dispensa */
  e.onpointerup=ev=>{const p=e._p;e._p=null;if(!p)return;const dy=ev.clientY-p[1];if(dy<-24)return sai();if(Math.hypot(ev.clientX-p[0],dy)<16)setTimeout(abre,30)}}
 e.innerHTML=m;e._r=r;e._f=0;clearTimeout(e._t);e._t=setTimeout(e._sai,9000)}
function lidas(){if(!S||!V.length)return;const top=V[V.length-1].join(':'),n=S.nots.length;S.nots=S.nots.filter(z=>chaveR(z.r)!==top);if(S.nots.length!==n)salvar()}
const linN=(z,i)=>{const u=icq(z.ic);return `<button class="not" data-a="abren:${i}">${ehImg(u)?`<img class="av p" src="${u}" alt="">`:`<span class="em">${u}</span>`}<div><b>${esc(z.t)}</b><span class="qb">${esc(z.x)}</span></div><time>${z.h}</time></button>`};
const listaN=()=>S&&S.nots.length?S.nots.map(linN).join(''):'<p class="q" style="text-align:center">Nenhuma notificação pendente</p>';
function central2(){painel('#nc',relo()+`<div class="ncl">${listaN()}</div><button class="ccf" data-a="limpo">Fechar</button>`)}
A.abren=i=>{const z=S.nots[i];fecharPaineis();if(z){S.nots.splice(i,1);vaiPara(z.r)}};

/* ---------- tela inicial ---------- */
const demol=()=>{const m=Math.max(0,Math.round((4-S.cap)*1440+420-S.t)),d=m/1440|0,h=(m%1440)/60|0;return (d?d+'d ':'')+h+'h '+String(m%60).padStart(2,'0')+'min'};
function home(){const H=$('#home');if($('#pags')&&home.s===S&&home.c===S.cap){relHome();icones();return}home.s=S;home.c=S.cap;
 H.innerHTML=`<div id="pags"><div class="pagh">
 <button class="wd wq" data-a="oque"><small>Agora</small><b id="ob"></b><span class="wqb">Dica</span></button>
 <button class="wd wc" data-a="abrir:web:site:cine"><span>Demolição do Cine Aurora</span><b id="dem"></b></button>
 <div class="wds"><button class="wd wt" data-a="abrir:tempo"><b>Serra Clara</b><em>17°</em><span>🌧️<br>Chuva fraca</span></button><button class="wd wf" data-a="abrir:galeria"><img src="${foto('nina')}" alt=""><span>Nina</span></button></div>
 <div class="grade">${PG1.map(bic).join('')}</div></div>
 <div class="pagh"><button class="wd wa" data-a="abrir:agenda"><span class="wad" id="wad"></span><span id="wev"></span></button><div class="grade">${PG2.map(bic).join('')}</div></div></div>
 <div class="pts"><button class="s" data-a="pagina:0" aria-label="Página 1"></button><button class="busq" data-a="abrir:busca"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg>Buscar</button><button data-a="pagina:1" aria-label="Página 2"></button></div><div class="dock">${DOCK.map(bic).join('')}</div>`;
 const p=$('#pags');p.onscroll=()=>{const n=Math.round(p.scrollLeft/p.clientWidth);document.querySelectorAll('.pts [data-a^=pagina]').forEach((e,i)=>e.classList.toggle('s',i===n))};
 let g=null;p.onpointerdown=e=>{if(e.pointerType==='mouse')g={x:e.clientX,s:p.scrollLeft,m:0}};p.onpointermove=e=>{if(!g)return;const d=e.clientX-g.x;if(Math.abs(d)>6){g.m=1;p.style.scrollSnapType='none';p.scrollLeft=g.s-d}};
 const f=e=>{if(!g)return;const d=e.clientX-g.x,m=g.m,g0=g.s;g=null;if(!m)return;p.style.scrollSnapType='';pg(Math.abs(d)>50?(d<0?1:0):Math.round(g0/p.clientWidth));const m2=x=>{x.stopPropagation();x.preventDefault()};addEventListener('click',m2,{capture:true,once:true});setTimeout(()=>removeEventListener('click',m2,true),80)};p.onpointerup=f;p.onpointerleave=e=>{if(g&&g.m)f(e);else g=null};
 relHome();icones()}
A.pagina=n=>{const p=$('#pags');p.scrollTo({left:n*p.clientWidth,behavior:'smooth'})};
function relHome(){if(!S||!$('#ob'))return;{const p=proximo(),t=textoAgora(p),b=$('.wqb'),l=S.tut<99?'':S.guia===p.id?'Ok':'Dica';if($('#ob').textContent!==t)$('#ob').textContent=t;if(b.textContent!==l){b.textContent=l;b.hidden=!l}}$('#dem').textContent=demol();$('#wad').innerHTML=`<small>${DIAS[S.cap][0]}</small>${parseInt(DIAS[S.cap][1])}`;$('#wev').innerHTML={1:'<b>Lara desaparecida</b>há 3 dias',2:'<b>Nenhum evento hoje</b>',3:'<b>demolição do cine</b>amanhã, 07:00'}[S.cap]}
function inicio(){fecharPaineis();if(!V.length){zeraApp();home();return pg(0)}pararVid();foto1();const a=$('#app');a.style.transform='';a.className='cam fecha';V=[];ultimo='';$('#cel').classList.remove('emapp');setTimeout(()=>{if(!V.length)zeraApp()},260);home();salvar();agora()}
function conta(a){if(!S)return 0;const nl=k=>S.chats[k]?.nl||0;switch(a){case'msgs':return CHATS.reduce((s,k)=>s+nl(k),0);case'rede':return nl('vertice')+nl('nada');case'quadro':return Object.keys(S.novas).length;case'email':return EMAILS.filter(e=>!e.spam&&emailOk(e)&&!S.lidos[e.id]).length;case'fone':return S.perd.filter(p=>!p.v).length+Object.entries(MAE_REC).filter(([k,m])=>m.c<=S.cap&&!S.fl['rec_'+k]).length;case'galeria':return S.cap===3&&!S.fl.viuNuvem?3:0}return 0}
A.recentes=()=>{if(pode())$('#multi').classList.contains('on')?A.limpo():multi()};

/* ---------- qual é o próximo passo? (usado no objetivo fixo e no guia) ---------- */
const seqPos=()=>{const al='101nnn',s=seq.join('');for(let n=6;n>0;n--)if(s.endsWith(al.slice(0,n)))return n;return 0};
const nomeC=k=>k==='desc'?(S.fl.julia?'Júlia':'número desconhecido'):k==='mae'?'mãe da Lara':CONTATOS[k].n.split(' ')[0];
const R=(id,t,d,v,sel)=>({id,t,d,v,sel});
const PF=(p,f,t)=>()=>R(p,t,'Toque duas vezes no detalhe que brilha.',['galeria',['foto',f]],'#brilho');
const COLHER={
 bilhete:PF('bilhete','cafe','Descubra quem é “J.” na foto do café'),carro:PF('carro','carro','Veja o carro na foto da janela'),reflexo:PF('reflexo','espelho','Procure o que há atrás da Lara no espelho'),planilha:PF('planilha','planilha','Leia a planilha da Vértice'),linha12:PF('linha12','planilha','Leia a última linha da planilha'),ingresso:PF('ingresso','ingresso','Leia o ingresso antigo'),
 passagem:()=>R('passagem','Descubra para onde a Lara ia','Abra o e-mail da passagem de ônibus.',['email',['mail','passagem']]),
 vaga:()=>R('vaga','Veja o emprego que ofereceram à Lara','Abra o e-mail da Vértice Talentos.',['email',['mail','vaga']]),
 chamada:()=>R('chamada','Ouça quem esperava por ela na terça','Abra o recado do número desconhecido.',['fone',['recado']]),
 diario:()=>R('diario','Leia o que ela escreveu sem dormir','Abra a nota “03:15 e eu acordada”.',['notas',['nota','madru']]),
 placa:()=>R('placa','Descubra de quem é o carro prata','Chegou o resultado da consulta da placa.',['email',['mail','placa']]),
 emprestimo:()=>R('emprestimo','Veja a cobrança no nome da Lara','Abra o e-mail do Banco Meridiano.',['email',['mail','cobranca']]),
 ameaca:()=>R('ameaca','Leia a ameaça que ela recebeu','Está na pasta Spam, sem nome.',['email',['email','1'],['mail','ameaca']]),
 bateria:()=>R('bateria','Descubra o que gasta a bateria','Em Ajustes, abra Bateria e depois Bateria+.',['ajustes',['bateria'],['bmais']]),
 mudas:()=>R('mudas','Veja quem liga e não fala nada','Toque no número 3221-0417.',['fone'],'[data-a="cham:fixo"]')
};
const lp=x=>PISTAS[x].n.replace(/[“”]/g,'');
function passoLigar(id){const d=DEDUCOES.find(x=>x.id===id),p=d.p[0];if(!tem(...p)){const f=p.find(x=>!tem(x));return (COLHER[f]||COLHER.bilhete)()}
 const s=TELAS._sel,cheia=S.tut<99||(S.nd?.[id]||0)>1,alvo=s&&!p.includes(s)?s:s===p[0]?p[1]:p[0];
 if(!cheia&&s===p[0])return R('lig_'+id,'Responda no quadro: '+d.q,`Qual outra pista completa “${lp(p[0])}”? Escolha, ou toque em “Ver resposta”.`,['quadro'],null);
 return R('lig_'+id,'Responda no quadro: '+d.q,cheia?`Toque em “${lp(p[0])}” e depois em “${lp(p[1])}”.`:`Uma das duas pistas é “${lp(p[0])}”. Qual é a outra?`,['quadro'],$('.demo')?'.demo .btn':(TELAS._aba||'q')!=='q'?'[data-a="aba:q"]':`[data-a="pista:${alvo}"]`)}
let foco=null;
function proximo(){const a=calcular2(0);if(a.id.startsWith('resp_')&&V.length&&foco&&foco!==a.id&&!['msgs'].includes(V[0][0])){const b=calcular2(1);if(b.id===foco)return b}foco=a.id;return a}
function calcular2(sem){const esp=sem?null:CHATS.find(k=>S.chats[k]?.cur?.f==='esc'),resp=()=>R('resp_'+esp+(S.chats[esp].cur.id),'Responda: '+nomeC(esp)+' está esperando','Leia a conversa e escolha uma resposta.',['msgs',['chat',esp]],'.esc'),
  q=ids=>{for(const i of ids)if(!S.ded[i])return passoLigar(i)},fim=()=>R('fim'+S.cap,'Encerre o dia '+S.cap,'Você respondeu tudo por hoje. Toque em “Encerrar o dia”.',['quadro'],(TELAS._aba||'q')!=='q'?'[data-a="aba:q"]':'[data-a=fimdia]');
 if(S.aviao&&!(S.fl.n1994&&!S.fl.oculto))return R('aviao','Desligue o modo avião','Com ele ligado, ninguém consegue falar com você.',['ajustes'],'[data-a=aviao]');
 if(S.cap===1){
  if(!S.visto.mae)return R('vmae','Leia as mensagens da mãe da Lara','Abra Mensagens e toque em “Mãe”.',['msgs',['chat','mae']]);
  if(!S.feitas.bia1){if(esp==='bia')return R('resp_bia1','Responda à Bia, a melhor amiga','Escolha uma resposta. Ela vai se lembrar.',['msgs',['chat','bia']],'.esc');return R('vbia','Veja quem está escrevendo agora','É a Bia. Abra a conversa dela.',['msgs',['chat','bia']])}
  if(!tem('bilhete'))return COLHER.bilhete();if(!tem('passagem'))return COLHER.passagem();if(!S.ded.q1)return passoLigar('q1');
  if(esp)return resp();if(!S.fl.maeOuviu)return R('rmae','Ouça o recado da mãe','Ela ligou 31 vezes. Abra o Correio de voz.',['fone',['recado','m2']]);
  return q(['q2','q3'])||(!tem('vaga')?COLHER.vaga():fim())}
 if(S.cap===2){
  if(!S.feitas.desc2&&!esp)return R('vdesc','Descubra quem é o número desconhecido','Ele vai escrever. Abra a conversa.',['msgs',['chat','desc']]);
  if(esp)return resp();if(!S.fl.rec_m3)return R('rm3','Ouça o recado da mãe, das 05:20','Está no Correio de voz, em Ligações.',['fone',['recado','m3']]);
  if(!S.ded.q4||!S.ded.q5)return q(['q4','q5']);if(!tem('ameaca'))return COLHER.ameaca();if(!tem('bateria'))return COLHER.bateria();
  if(!S.fl.app)return R('app','Decida o que fazer com o espião','Nenhuma das três opções é segura. Escolha uma.',['ajustes',['bateria'],['bmais']],'#bmesc');
  if(!S.ded.q6)return passoLigar('q6');
  if(!S.fl.n1994&&!S.fl.viu1994)return R('avo','Descubra o ano em que o filme parou','Olhe a foto do avô da Lara. É a senha da nota trancada.',['galeria',['foto','avo']],'#brilho');
  if(!tem('nota'))return R('nota','Abra a nota trancada','A senha é o ano da última sessão: 1994.',['notas',['nota','aurora']],'.tecl');
  if(!tem('julia'))return R('julia','Confira quem é a Júlia','A Lara pesquisou o nome dela no Navegador.',['web',['site','julia']]);
  return fim()}
 if(esp)return resp();if(!S.fl.rec_m4)return R('rm4','Ouça o recado da mãe, das 05:55','Está no Correio de voz, em Ligações.',['fone',['recado','m4']]);
 if(!S.ded.q7)return passoLigar('q7');if(!S.ded.q8)return passoLigar('q8');if(!tem('linha12'))return COLHER.linha12();
 if(!S.fl.n1994)return R('nota','Abra a nota trancada','A senha é 1994, o ano da última sessão.',['notas',['nota','aurora']],'.tecl');
 if(!S.fl.oculto){const n=seqPos();return R('seq','Abra o arquivo escondido da Lara',`Passo ${n+1} de 6: ${['ligue o modo avião','desligue o modo avião','ligue o modo avião outra vez','toque no nome do aparelho','toque no nome de novo','toque no nome mais uma vez'][n]}.`,['ajustes'],n<3?'[data-a=aviao]':'[data-a=nome]')}
 if(!tem('arquivo'))return R('arquivo','Ouça o que a Lara deixou gravado','Abra LEIA_ME.aurora em Arquivos.',['arquivos',['oculto']]);
 if(!S.ded.q9)return passoLigar('q9');
 if(!tem('batidas'))return R('batidas','Ligue de volta para o 3221-0417','Alguém está do outro lado. Escute até o fim.',['fone'],'[data-a="ligar:fixo"]');
 return R('caso','Feche o caso','Diga quem foi, onde ela está e para quem você manda.',['quadro',['caso']])}
const objetivo=()=>proximo().t;

/* ---------- linha fixa “Agora” e o guia que aponta o próximo toque ---------- */
/* tudo em uma linha só: o objetivo e, quando pedida, a dica no lugar dele. nada flutua sobre a tela */
function textoAgora(p){const g=S.tut<99||S.guia===p.id;if(!g||p.sel==='#brilho'&&V.length&&V[V.length-1][0]==='foto')return p.t;return alvoGuia(p)[1]||p.t}
const botaoDica=p=>S.tut<99?['pulatut','Pular']:S.guia===p.id?(meia(p)?['oque','Ver resposta']:['oque','Ok']):['oque','Dica'];
function agora(){const e=$('#agora');if(!e)return;const on=S&&V.length&&!ocup;e.classList.toggle('on',!!on);if(!on)return;const p=proximo(),t=textoAgora(p),b=botaoDica(p),k=t+b;if(e.k===k)return;e.k=k;e.innerHTML=`<span><small>${S.guia===p.id&&S.tut>=99?'Dica':'Agora'}</small>${esc(t)}</span><button data-a="${b[0]}">${b[1]}</button>`;$('#cel').style.setProperty('--pb',`calc(${50+Math.max(50,e.offsetHeight)}px + var(--sb))`)}
function alvoGuia(p){const c=$('#cel'),at=x=>c.querySelector(x),v=V[V.length-1];
 if($('#multi').classList.contains('on')||$('#cc').classList.contains('on')||$('#nc').classList.contains('on'))return[null,''];
 if(!V.length){const pag=PG2.includes(p.v[0])?1:0,pp=$('#pags');if(pp&&!DOCK.includes(p.v[0])&&Math.round(pp.scrollLeft/pp.clientWidth)!==pag)return[at(`[data-a="pagina:${pag}"]`),'Passe para a outra página'];return[at(`#home .ic[data-k="${p.v[0]}"]`),`Abra ${APPS[p.v[0]][0]}`]}
 if(V[0][0]!==p.v[0])return[at('#nav .in'),'Volte ao início: toque na barra branca de baixo'];
 const cam=[[p.v[0]],...p.v.slice(1)];let i=0;while(i<V.length&&i<cam.length&&V[i].join(':')===cam[i].join(':'))i++;
 if(i<V.length&&i<cam.length||V.length>cam.length)return[at('#nav [data-a=voltar]'),'Volte uma tela'];
 if(i<cam.length)return[at(`#app [data-a="ir:${cam[i].join(':')}"]`),p.d];
 if(p.id==='caso')return[null,''];return[p.sel?at(p.sel):null,p.d]}
let gEl=null;const meia=p=>p.id.startsWith('lig_')&&S.tut>=99&&(S.nd?.[p.id.slice(4)]||0)===1;
function semAlvo(){document.querySelectorAll('.alvo').forEach(e=>e.classList.remove('alvo'))}
function guia(){const tut=S&&S.tut<99&&S.fl.desbloq,on=S&&!ocup&&!ESC&&(tut||S.guia);if(!on)return semAlvo();
 const p=proximo();if(tut&&S.ded.q1){S.tut=99;S.guia=0;salvar();semAlvo();agora();ilha('🔎','Você já sabe investigar','Se travar, toque em “Dica”');return}
 if(S.guia&&!tut&&(S.guia!==p.id||Date.now()>(guia.ate||0))){S.guia=0;semAlvo();agora();relHome();return}
 const [el]=alvoGuia(p);
 if(el&&el!==gEl){gEl=el;const r=el.getBoundingClientRect(),R0=el.closest('.rol'),q=R0&&R0.getBoundingClientRect();if(q&&(r.bottom>q.bottom-8||r.top<q.top+8))R0.scrollTop+=r.top+r.height/2-(q.top+q.height*.42)}
 document.querySelectorAll('.alvo').forEach(e=>e!==el&&e.classList.remove('alvo'));if(el&&!['brilho','bmesc'].includes(el.id)&&!el.classList.contains('esc'))el.classList.add('alvo');agora()}
setInterval(guia,260);
A.oque=()=>{if(!S||ocup)return;const p=proximo(),dd=p.id.startsWith('lig_')?p.id.slice(4):'';if(dd){S.nd=S.nd||{};if(S.guia===p.id&&meia(p)){S.nd[dd]=2;S.dicas++;guia.ate=Date.now()+20000;gEl=null;guia();agora();return}if(S.guia!==p.id&&!S.nd[dd])S.nd[dd]=1}S.guia=S.guia===p.id?0:p.id;guia.ate=Date.now()+20000;gEl=null;$('#brilho')?.remove();S.dicas++;guia();agora();relHome()};
A.pulatut=()=>{S.tut=99;S.guia=0;S.fl.exemplo=1;S.fl.sabeZoom=1;salvar();guia();agora()};
/* exemplo já feito, na primeira vez que o quadro tem duas pistas */
const _rend=render;render=function(so){_rend(so);lidas();agora();const v=V[V.length-1];if(v&&v[0]==='quadro'&&!S.fl.exemplo&&S.ordem.length>1&&!$('.demo')){const e=document.createElement('div');e.className='demo';e.innerHTML=`<div><h2>Como ligar pistas</h2><div class="dm"><span class="cart"><b>🔑</b>Uma chave</span><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M2 10Q50 44 98 10"/></svg><span class="cart"><b>🚪</b>Uma porta trancada</span></div><p>Toque em uma, depois na outra. Se uma explica a outra, o fio prende e a pergunta é respondida: <b>“esta chave abre esta porta”</b>.</p><p class="q">Errar não tem castigo. Várias combinações podem estar certas.</p><button class="btn ch" data-a="demook">Entendi, vou ligar</button></div>`;$('#app').append(e)}};
A.demook=()=>{S.fl.exemplo=1;$('.demo')?.remove();salvar();guia()};

/* ---------- cenas em tela cheia ---------- */
function cinema(ts,fim){let i=0,tv=null;const mostra=()=>{clearTimeout(tv);calar();if(i>=ts.length){cinema.p=null;return fim()}const t=ts[i++],o=$('#over');
  if(t.lem){o.innerHTML=`<div class="tl lem2" data-a="prox"><img src="${foto(t.lem)}" alt=""><div class="lt"><span>Lembranças · áudio para a mãe, 2 de junho</span><p>“${esc(t.v)}”</p></div><button class="pul" data-a="pulacine">Pular</button><span class="dica">Toque para continuar</span></div>`;const d=falar(t.v);tv=setTimeout(()=>cinema.p===mostra&&mostra(),(d||5)*1000+900);return}
  if(t.lig31){let n=0;o.innerHTML=`<div class="tl cine" data-a="prox"><div class="c31"><img class="av g" src="${AV.mae}" alt=""><h2 id="n31">0</h2><p>chamadas perdidas de <b>Mãe ❤️</b></p><p class="q" id="q31"></p></div><button class="pul" data-a="pulacine">Pular</button><span class="dica">Toque para continuar</span></div>`;const c=()=>{const e=$('#n31');if(!e)return;e.textContent=++n;if(n%3===0)SOM.tec();if(n%6===0)vibrar(40);if(n<31)tv=setTimeout(c,70+n*3);else{$('#q31').textContent='“'+MAE_REC.m2.f+'”';S.fl.rec_m2=1;const d=falar(MAE_REC.m2.f,1);tv=setTimeout(()=>cinema.p===mostra&&mostra(),(d||5)*1000+1600)}};c();return}
  if(t.im){o.innerHTML=`<div class="tl lem2 cimg" data-a="prox"><img src="${F(t.im)}" alt=""><div class="lt"><p>${esc(t.x)}</p></div><span class="dica">Toque para continuar</span></div>`;return}
  if(t.h){o.innerHTML=`<div class="tl noite" data-a="prox"><div class="rel">${t.h}</div><div class="ncl">${t.n.map(([ic,a,b])=>`<div class="not">${ehImg(icq(ic))?`<img class="av p" src="${icq(ic)}" alt="">`:`<span class="em">${ic}</span>`}<div><b>${a}</b><span class="qb">${b}</span></div></div>`).join('')}</div><p class="tx">${t.v?'“'+esc(t.v)+'”':esc(t.x||'')}</p><span class="dica">Toque para continuar</span></div>`;SOM.not();vibrar([60,80,60]);if(t.v){const v=Object.entries(MAE_REC).find(([,m])=>m.f===t.v);if(v)S.fl['rec_'+v[0]]=1;S.fl.maeOuviu=1;tv=setTimeout(()=>falar(t.v,1),900)}return}
  o.innerHTML=`<div class="tl cine" data-a="prox">${typeof t==='object'?`<div style="text-align:center;max-width:none"><p class="dt">${t.s}</p><h2>${t.t}</h2></div>`:`<p class="tx">${esc(t)}</p>`}<span class="dica">Toque para continuar</span></div>`};
 over('');cinema.p=mostra;cinema.fim=()=>{clearTimeout(tv);calar();cinema.p=null;fim()};mostra()}
A.pulacine=()=>cinema.fim&&cinema.fim();
function desbloquear(){S.fl.desbloq=1;S.tut=S.tut||1;const o=$('#over');salvar();barra();
 if(S.fl.abertura){o.classList.add('sobe');home();setTimeout(()=>{o.classList.remove('sobe');fecharOver();agora()},330);return}
 cinema([...LEMBRANCA.map(([lem,v])=>({lem,v})),{lig31:1}],()=>{S.fl.abertura=1;S.fl.maeOuviu=S.fl.maeOuviu||0;salvar();fecharOver();home();pg(0);agora()})}

/* ---------- a escolha impossível (fim do dia 2) ---------- */
function escolhaImpossivel(){zeraApp();S.t=21*60+47;barra();$('#nots').innerHTML='';silencio=1;musica();SOM.toca();vibrar([300,200,300]);
 over(`<div class="tl esci"><div class="rel">21:47</div><p class="dt">Duas coisas ao mesmo tempo</p><div class="not"><img class="av p" src="${AV.teo}" alt=""><div><b>Téo Lab Jornal</b><span class="qb">Tem um carro prata parado na frente da minha casa. A minha avó está na sala. É o mesmo carro?</span></div></div><div class="not"><span class="em">☎️</span><div><b>3221-0417</b><span class="qb">Chamada recebida…</span></div></div><div class="ops"><button class="btn" data-a="impo:avisou"><b>Avisar o Téo</b><small>Eles vão saber que você vê tudo, e correr atrás da Lara.</small></button><button class="btn" data-a="impo:calou"><b>Ficar em silêncio e atender</b><small>Ninguém percebe você. Mas o Téo está sozinho com a avó.</small></button></div></div>`)}
A.impo=o=>{S.fl.escolha=o;S.escolhas++;silencio=0;SOM.env();if(o==='avisou'){arrisca(2);S.perd.push({n:'3221-0417',k:'fixo',per:1,h:'sáb 15, 21:47',d:'Telefone fixo'});salvar();cinema(['“Sai pelos fundos. Agora.”','Do outro lado da cidade, uma luz se apaga. O telefone fixo tocou até desistir.','Um minuto depois, o carro prata arranca. Não atrás do Téo. Na direção do porto.'],()=>{fecharOver();fimDia()})}
 else{salvar();SOM.toc(3);cinema(['Você atende.\n\n(toc. toc. toc.)','Alguém respira. Alguém sabe que você está aí.','O Téo escreve de novo: “É o mesmo carro?”\nE de novo: “Oi?”\nDepois, nada.'],()=>{fecharOver();fimDia()})}};

/* ---------- a Vértice reage: acontecimentos por dia ---------- */
let pisT;function olhando(ms=2600){if(cfg.calmo)return;const c=$('#cel');c.classList.add('olhando');vibrar(25);clearTimeout(pisT);pisT=setTimeout(()=>c.classList.remove('olhando'),ms)}
const espiao=()=>S.fl.app!=='removido'&&S.fl.app!=='falso';
const EVS=[
 ['mae_liga',14,()=>S.cap===1&&S.ded.q2&&!S.feitasL.m1,()=>recebe('mae')],
 ['bplus1',40,()=>S.cap===2&&!S.fl.app&&nPistas(2)>=1,()=>{olhando();aviso('🔋','Bateria+','Você lê rápido.',['ajustes',['bateria'],['bmais']])}],
 ['vigia',16,()=>S.cap===2&&nPistas(2)>=3,()=>{olhando(3200);aviso('✉️','(sem nome)','você não é a Lara',['email',['mail','vigia']])}],
 ['oculto',18,()=>S.cap===2&&S.ded.q5&&S.feitas.desc2,()=>recebe('oculto')],
 ['apagar',26,()=>S.cap===3&&S.fl.app==='manteve'&&tem('carro')&&S.ded.q7,()=>apagarNaFrente()],
 ['toque3',16,()=>S.cap===3&&S.ded.q8&&!S.ded.q9,()=>{SOM.toc(3);vibrar([90,280,90,280,90]);S.perd.push({n:'3221-0417',k:'fixo',per:1,h:'hoje, '+hora(),d:'Telefone fixo'});aviso('☎️','3221-0417','Tocou três vezes e parou. Três, como sempre.',['fone'])}],
 ['susto',9,()=>S.cap===3&&tem('batidas')&&!S.guiaCaso,()=>susto()]
];
let bat=0;
function eventos(){for(const [id,dl,q,f] of EVS){if(S.fl['ev_'+id]||!q())continue;S.arm['v_'+id]??=S.play+dl;if(S.play>=S.arm['v_'+id]&&!ESC){S.fl['ev_'+id]=1;f();salvar();break}}
 S.tens=S.cap===3?(tem('batidas')?.16:S.ded.q8?.1:.05):S.cap===2&&S.ded.q6?.05:0;if(S.play%9===0)musica();
 if(AC&&cfg.musica&&!silencio&&(S.cap===3||S.cap===2&&S.ded.q5)&&++bat%(S.cap===3?1:2)===0){bip(48,.16,'sine',S.cap===3?.16:.08,mus,0,38);bip(44,.18,'sine',S.cap===3?.11:.05,mus,.26,34)}
 if(S.cap>1&&espiao()&&S.play%70===35)olhando(1500)}
function apagarNaFrente(){$('#nots').innerHTML='';over(`<div class="tl some" style="background:#000"><p>IMG_2198 está sendo apagada por outro aparelho</p><img src="${foto('carro')}" alt=""><p class="q">Bateria+ · acesso remoto</p></div>`);SOM.chi();vibrar([80,60,80,60,300]);setTimeout(()=>{S.apag.carro=1;salvar();fecharOver();if(V.length)render();aviso('🗑️','Foto apagada','Eles apagaram o carro prata. Dá para restaurar na Galeria.',['galeria'])},cfg.calmo?1500:4200)}
A.restaura=()=>{delete S.apag.carro;SOM.pista();ilha('🖼️','Restaurada','A foto do carro prata voltou');salvar();render()};
/* um único susto no jogo inteiro */
const SUSTO=p=>p?svg(`<rect width="600" height="800" fill="#08090a"/><rect width="600" height="800" fill="url(#h)"/><g filter="url(#bl)"><path d="M-20 800C0 600 90 545 190 505C112 420 104 120 306 104C508 120 496 420 418 505C520 545 610 600 630 800Z" fill="#020303"/><path d="M214 318C214 196 400 196 402 318C406 430 362 540 308 546C254 540 212 430 214 318Z" fill="url(#fa)"/><path d="M222 296Q262 268 300 302Q340 268 394 296L392 356Q346 384 306 344Q262 384 224 356Z" fill="#000" opacity=".86"/><path d="M296 330Q288 400 280 418Q304 434 330 416Q318 398 316 330Z" fill="#000" opacity=".3"/><path d="M214 470Q306 440 402 470L410 560H206Z" fill="#000" opacity=".85"/></g><ellipse cx="264" cy="334" rx="4.500" ry="3.500" fill="#e9f5ef"/><ellipse cx="350" cy="334" rx="4.500" ry="3.500" fill="#e9f5ef"/><rect width="600" height="800" filter="url(#gr)" opacity=".34"/><g fill="#000" opacity=".3">${[...Array(134)].map((_,i)=>`<rect y="${i*6}" width="600" height="2"/>`).join('')}</g><rect y="214" width="600" height="16" fill="#dfeee7" opacity=".1"/>`,`<radialGradient id="h" cx=".5" cy=".3" r=".75"><stop offset="0" stop-color="#6d7975"/><stop offset="1" stop-color="#08090a"/></radialGradient><linearGradient id="fa" x1="0" x2="1"><stop offset="0" stop-color="#7f8a85"/><stop offset=".55" stop-color="#2b3130"/><stop offset="1" stop-color="#050606"/></linearGradient><filter id="bl"><feGaussianBlur stdDeviation="5"/></filter><filter id="gr"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 .8  0 0 0 0 .85  0 0 0 0 .82  1.4 0 0 0 -.5"/></filter>`):svg(`<rect width="600" height="800" fill="#2c3331"/><path d="M0 0L215 250V540L0 800Z" fill="#4a5451"/><path d="M600 0L385 250V540L600 800Z" fill="#3c4543"/><path d="M0 800H600L385 540H215Z" fill="#59635f"/><path d="M0 0H600L385 250H215Z" fill="#252b29"/><path d="M50 190L130 262V650L50 750ZM550 190L470 262V650L550 750Z" fill="#1d2221"/><rect x="215" y="250" width="170" height="290" fill="#161a19"/><path d="M270 80H330L322 124H278Z" fill="#e8f5ee"/><path d="M283 392Q300 374 317 392L322 538H278Z" fill="#020303"/><circle cx="300" cy="374" r="13" fill="#020303"/><g stroke="#000" stroke-opacity=".22">${[...Array(80)].map((_,i)=>`<path d="M0 ${i*10}H600" stroke-width="3"/>`).join('')}</g>${VG}`);
function susto(){if(cfg.calmo)return;$('#nots').innerHTML='';silencio=1;musica();calar();over('<div class="tl sus"></div>');const id=()=>{const e=$('.sus');if(!e)return;e.innerHTML=`<img src="${SUSTO(0)}" alt=""><img class="s2" src="${SUSTO(1)}" alt=""><span>CÂMERA DO CORREDOR · R. DAS ACÁCIAS, 48</span>`;setTimeout(()=>{e.classList.add('vem');bip(62,1.5,'sawtooth',.4,fxg,0,31);bip(1180,.55,'square',.07,fxg,0,520);ruido(.8,900,2.6);vibrar([500])},2600);setTimeout(()=>{silencio=0;fecharOver();musica();aviso('📵','Número oculto','Terceiro andar, né?',['fone']);if(V.length)render()},4300)};setTimeout(id,1300)}

/* ---------- linha do tempo de terça-feira ---------- */
const TERCA=[
 ['18:32','O Caio aparece na frente do prédio. Os dois brigam.','Mensagens, conversa do Caio',()=>S.visto.caio,['msgs',['chat','caio']]],
 ['19:20','Ela pede para a mãe ficar com a Nina. “te amo tá”.','Mensagens, conversa da mãe',()=>S.visto.mae,['msgs',['chat','mae']]],
 ['20:02','Para 41 minutos na Rua do Porto, onde fica o cinema.','Mapas',()=>S.fl.vMapas,['mapas']],
 ['21:20','A Bia pergunta se ela vai sair. Ela mente: “vou dormir cedo”.','Mensagens, conversa da Bia',()=>S.visto.bia,['msgs',['chat','bia']]],
 ['22:31','Chega a ameaça. Alguém sabe do ônibus e da bateria.','E-mail, pasta Spam',()=>S.pistas.ameaca,['email',['email','1']]],
 ['22:38','Ela pesquisa: “dá pra perdoar quem te entregou”.','Navegador',()=>S.fl.vPerdoar,['web']],
 ['22:41','Grava o último vídeo, em um ponto de ônibus.','Galeria, vídeo de terça',()=>S.fl.vid_ultimo,['galeria',['foto','ultimo']]],
 ['22:49','O carro prata é multado na Avenida da Rodoviária.','Navegador, consulta de multas (dia 2)',()=>S.pistas.multa,['web']],
 ['22:52','Escreve para o Téo e apaga.','Mensagens, conversa do Téo',()=>S.visto.teo,['msgs',['chat','teo']]],
 ['22:58','O celular é desligado na Rua das Acácias, 48.','Mapas',()=>S.fl.vMapas,['mapas']],
 ['23:12','Alguém liga da plataforma 7. Ninguém atende.','Ligações, recado de terça',()=>S.pistas.chamada,['fone',['recado']]],
 ['23:30','O ônibus sai sem ela.','E-mail da passagem',()=>S.pistas.passagem,['email',['mail','passagem']]]
];
function linhaTempo(){const ok=TERCA.filter(t=>t[3]()).length,tudo=ok>=10;return `<div class="rol"><div style="padding:4px 18px 10px"><h2 style="margin:0">Terça, 11 de junho</h2><p class="q" style="margin:4px 0 0">${ok} de ${TERCA.length} momentos. Toque em um vazio para ir procurar.</p></div><div class="lt2">${TERCA.map((t,i)=>{const o=t[3]();return `<button class="${o?'ok':''}" data-a="ltir:${i}"><time>${o?t[0]:'??:??'}</time><span>${o?t[1]:'<b>Falta descobrir</b>'}<small>${t[2]}</small></span></button>`}).join('')}</div>${S.fl.noite?`<div class="perg ok" style="margin:6px 16px 24px">Para onde ela foi depois das 22:58?<small>Ela viu o carro na avenida, deixou o celular na sua rua para enganar quem a seguia e voltou a pé para um lugar que só ela conhece.</small></div>`:tudo?`<div style="padding:6px 16px 24px"><div class="perg" style="margin:0 0 10px">O que aconteceu entre 22:49 e 23:12?</div>${[['a','Ela perdeu a hora e voltou para casa.'],['b','Ela viu o carro esperando e desistiu de embarcar.'],['c','O Caio a encontrou no caminho.']].map(o=>`<button class="op" data-a="ltresp:${o[0]}">${o[1]}</button>`).join('')}</div>`:'<p class="q" style="padding:6px 18px 24px">Com 10 momentos, você consegue reconstruir a noite.</p>'}</div>`}
A.ltir=i=>{vaiPara(TERCA[i][4])};
A.ltresp=o=>{if(o==='b'){S.fl.noite=1;SOM.pista();vibrar(40);confia('desc',6);ilha('🕯️','Noite reconstruída','A Lara não abandonou a Júlia')}else{SOM.err();ilha('🤔','Não bate',o==='a'?'A cama dela amanheceu feita':'Às 22:58 ele estava longe dali')}salvar();render()};

/* ---------- busca ---------- */
const semAc=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');let bq='';
function achar(t){const q=semAc(t.trim());if(q.length<2)return[];const o=[],ad=(ic,a,x,r)=>{const p=semAc(x).indexOf(q);if(p<0)return;const i=Math.max(0,p-28);o.push({ic,a,r,x:(i?'…':'')+esc(x.slice(i,p))+'<mark>'+esc(x.slice(p,p+q.length))+'</mark>'+esc(x.slice(p+q.length,p+60))})};
 for(const k of[...CHATS,'vertice','nada'])[...HIST[k],...chat(k).log].forEach(e=>{if(e[2]&&!['d','s'].includes(e[0])&&e[0][1]!=='s')ad('av:'+CONTATOS[k].av,CONTATOS[k].n+(e[1]?' · '+e[1]:''),e[2],[CONTATOS[k].dm?'rede':'msgs',['chat',k]])});
 EMAILS.filter(emailOk).forEach(e=>ad('✉️',e.de,e.as+'. '+e.b.replace(/<[^>]+>/g,' ').replace(/\s+/g,' '),['email',['mail',e.id]]));
 NOTAS.forEach(n=>{if(!n.lock||S.fl.n1994)ad('📝',n.t,n.t+'. '+n.b.replace(/\n/g,' '),['notas',['nota',n.id]])});
 HISTORICO.forEach(([d,l])=>l.forEach(x=>ad('🔎','Pesquisa · '+d,x[1],['web',['site',x[2]]])));return o.slice(0,40)}
const resB=()=>{const l=achar(bq);busR=l;return bq.trim().length<2?'<p class="q" style="padding:14px 18px">Procure uma palavra em mensagens, e-mails, notas e pesquisas. Tente “carro”, “cinema” ou “chave”.</p>':l.length?l.map((x,i)=>`<button class="lin" data-a="buir:${i}">${ehImg(icq(x.ic))?`<img class="av p" src="${icq(x.ic)}" alt="">`:`<span class="em" style="font-size:24px;width:34px;text-align:center">${x.ic}</span>`}<span class="mio"><b>${esc(x.a)}</b><span class="qb">${x.x}</span></span></button>`).join(''):`<p class="q" style="padding:14px 18px">Nada com “${esc(bq)}”.</p>`};let busR=[];
APPS.busca=['Busca',APPS.ajustes[1]];
TELAS.busca=()=>({h:cab('Buscar')+`<div class="busc"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg><input id="bus" type="search" autocomplete="off" placeholder="Palavra" aria-label="Buscar no celular" value="${esc(bq)}"></div><div class="rol" id="busr">${resB()}</div>`,d:()=>{const i=$('#bus');i.oninput=()=>{bq=i.value;$('#busr').innerHTML=resB()};if(matchMedia('(hover:hover)').matches)i.focus()}});
A.buir=i=>{const x=busR[i];if(x)vaiPara(x.r)};
A.consultar=()=>{const v=($('#plc').value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(v==='RVT4E21'){darPista('multa');render()}else{SOM.err();$('#plr').textContent=v?'Nenhuma multa para esta placa. Confira na foto do carro prata.':'Digite a placa que aparece na foto do carro prata.'}};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='plc')A.consultar()});

/* registra o que o jogador já viu em Mapas e no Navegador; mostra a foto apagada */
const _map=TELAS.mapas;TELAS.mapas=p=>{S.fl.vMapas=1;return _map(p)};
const _site=TELAS.site;TELAS.site=id=>{if(id==='perdoar')S.fl.vPerdoar=1;return _site(id)};
const _gal=TELAS.galeria;TELAS.galeria=()=>{let h=_gal();if(S.apag.carro)h=h.replace(/<button data-a="ir:foto:carro"[\s\S]*?<\/button>/,`<button data-a="restaura" class="apg2"><img class="borr" src="${foto('carro')}" alt=""><em>Apagada<br>Restaurar</em></button>`);return h};
const _bm=TELAS.bmais;TELAS.bmais=()=>_bm().replace('<div style="padding:0 14px 24px;display:grid;gap:9px">','<p class="q" style="padding:0 18px">Remover corta o sinal, mas eles percebem. Enganar compra tempo. Deixar não levanta suspeita, mas eles continuam vendo você.</p><div id="bmesc" style="padding:0 14px 24px;display:grid;gap:9px">');

/* ---------- capítulos ---------- */
const capMax=()=>{const s=ler(CH,null);let n=s&&s.fl.desbloq?s.cap:0;for(const i of[2,3])if(ler(CH+'_d'+i,null))n=Math.max(n,i);return finais.length?3:n};
const botaoCap=()=>capMax()>0?'<button class="btn bcap" data-a="caps">Escolher o dia</button>':'';
A.caps=()=>{const m=capMax();$('.finst')?.remove();const e=document.createElement('div');e.className='finst';e.innerHTML=`<div><h2>Escolher o dia</h2><p class="q">Manter: você volta com as pistas e a confiança que já ganhou. Do zero: o dia recomeça como da primeira vez.</p>${[1,2,3].map(n=>`<div class="capl"><b>Dia ${n}<small>${DIAS[n][0]}, ${DIAS[n][1]}</small></b>${n<=m?`<button class="btn ch" data-a="capir:${n}:1">Manter pistas</button><button class="btn" data-a="capir:${n}:0" ${n>1&&!ler(CH+'_d'+n,null)?'disabled':''}>Do zero</button>`:'<span class="q">Ainda não alcançado</span>'}</div>`).join('')}<button class="btn fr" data-a="fechainst">Fechar</button></div>`;$('#cel').append(e)};
const diaCena=id=>/_c3|_seg$|avisou|calou|prova|muda|falso|perto|onde|mae3/.test(id)?3:/_c2|desc2|desc3|jul_|caio_rod|mae2|bia_rem|teo_seg/.test(id)?2:1;
A.capir=(n,man)=>{n=+n;audio();$('.finst')?.remove();if(n===1&&man==='0')return comecar();const snap=ler(CH+'_d'+n,null),at=ler(CH,null);let s;
 if(man==='0'&&snap)s=snap;else{s=Object.assign(novoJogo(),JSON.parse(JSON.stringify(at||snap||{})));s.conf=Object.assign(novoJogo().conf,s.conf);s.cap=n;s.t=[0,19*60+4,9*60+12,16*60+38][n];s.bat=[0,24,71,58][n];
  for(const id in CENAS)if((id==='teo_seg'?2:diaCena(id))>=n){delete s.feitas[id];delete s.arm[id]}
  for(const k in s.chats){const c=s.chats[k],i=c.log.findIndex(e=>e[0]==='d'&&[1,2,3].some(d=>d>=n&&String(e[1]).startsWith(DIAS[d][0])));if(i>=0)c.log.length=i;if(c.log.length<2)c.log=[];c.dia=c.log.length?n-1:null;c.cur=null;c.q=[];c.nl=0}
  DEDUCOES.concat(EXTRAS).forEach(d=>{if(d.c>=n)delete s.ded[d.id]});s.fios=s.fios.filter(f=>[...DEDUCOES,...EXTRAS].some(d=>d.c<n&&d.p.some(p=>p.includes(f[0])&&p.includes(f[1]))));
  const apaga=[[],['app','entregouJulia','escolha','acusou','ev_bplus1','ev_vigia','ev_oculto','ev_mail1','ev_mail2','ev_fixo2','rec_m3','ev_bia_st','cuidou','pub2'],['contouCine','mentiuBia','confrontou','biaDepoe','caioPronto','ev_apagar','ev_toque3','ev_susto','ev_nuvem','rec_m4','sabe','promo','pub3','viuNuvem']];
  if(n<=2)apaga[1].forEach(f=>delete s.fl[f]);apaga[2].forEach(f=>delete s.fl[f]);if(n===1)['julia','contouOnibus','contouRua','ev_fixo1','ev_mae_liga','caioConfessou','deslize'].forEach(f=>delete s.fl[f]);
  delete s.pistas.batidas;s.ordem=s.ordem.filter(p=>p!=='batidas');for(const a of['efL','feitasL'])for(const i in s[a])if(+(i.match(/\d/)||[3])[0]>=n||/batidas|oc/.test(i))delete s[a][i];for(const i in s.arm)if(/^[ve]_/.test(i)&&!s.fl['ev_'+i.slice(2)])delete s.arm[i];
  s.risco=n===1?0:n===2?(s.fl.contouOnibus?1:0):Math.max(0,(s.fl.contouOnibus?1:0)+(s.fl.entregouJulia?2:0)+(s.fl.escolha==='avisou'?2:0)+(s.fl.app==='falso'?-1:s.fl.app==='manteve'?1:0));s.bloq={};for(const k in s.conf)s.conf[k]=Math.max(20,s.conf[k]);s.nots=[];s.perd=[];s.apag={};s.novas={};s.rasc=null;s.tut=99;s.fl.desbloq=1;s.fl.abertura=1}
 s.guia=0;gravar(CH,s);continuar();if(n>1){SOM.fim();cinema([{t:TROCA[n].t,s:TROCA[n].s},...TROCA[n].x()],()=>{fecharOver();home();pg(0);musica()})}};

/* ---------- conforto ---------- */
A.letra=()=>{cfg.txt=((cfg.txt||0)+1)%3;gravar(CC,cfg);tamanho();render()};A.calmo=()=>{cfg.calmo=cfg.calmo?0:1;gravar(CC,cfg);render()};
const tamanho=()=>$('#cel').dataset.txt=cfg.txt||0;
const _barra=barra;barra=function(){_barra();const c=$('#cel');c.dataset.dia=S?S.cap:0;const b=$('#barra button'),n=S?S.nots.length:0;if(b&&b.dataset.n!==String(n)){b.dataset.n=n}};

/* ---------- progresso danificado: recupera o último dia guardado em vez de travar ---------- */
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x),saveOk=s=>obj(s)&&[1,2,3].includes(s.cap)&&['fl','chats','conf','pistas','ded','feitas'].every(k=>obj(s[k]))&&Array.isArray(s.ordem);
{const s=ler(CH,null);if(s&&!saveOk(s)){gravar(CH+'_ruim',s);const b=[3,2].map(i=>ler(CH+'_d'+i,null)).find(saveOk);if(b)gravar(CH,b);else{mem[CH]=null;try{localStorage.removeItem(CH)}catch(e){}}}}
/* ligação interrompida ao fechar o jogo volta a tocar */
const _cont=continuar;continuar=function(){_cont();if(S&&S.cap===1&&S.fl.ev_mae_liga&&!S.feitasL.m1&&!S.perd.some(p=>p.k==='mae')){S.fl.ev_mae_liga=0;delete S.arm.v_mae_liga}};

/* ---------- botão/gesto Voltar do Android: volta uma tela, não fecha o jogo ---------- */
let sai2=0,pulaPop=0;const prof=()=>history.state&&history.state.vpu||0;
const alvoH=()=>!S?1:V.length+(ocup?2:1);
function enche(){try{for(let n=prof();n<alvoH();n++)history.pushState({vpu:n+1},'')}catch(e){}}
document.addEventListener('click',()=>setTimeout(enche,0),true);
addEventListener('popstate',()=>{if(pulaPop){pulaPop=0;return}
 const f=document.querySelector('.finst,.sto,.demo');
 if(f){f.classList.contains('demo')?A.demook():f.remove();return enche()}
 if(['#nc','#cc','#multi'].some(q=>$(q).classList.contains('on'))){fecharPaineis();return enche()}
 if(S&&ocup)return enche();
 if(S&&V.length){voltar();return enche()}
 if(Date.now()-sai2<2600){if(prof()>0){pulaPop=1}history.go(-Math.max(1,prof()+1));return}
 sai2=Date.now();if(prof()>0){pulaPop=1;history.go(-prof())}ilha('👋','Sair do jogo?','Volte mais uma vez para sair')});

/* ---------- ligar o aparelho ---------- */
tamanho();
brilho();barra();
{const volta=(()=>{try{const v=sessionStorage.getItem('vpu_volta');sessionStorage.removeItem('vpu_volta');return v}catch(e){}})();const boot=d=>{titulo();if((volta||d&&d.jogando)&&ler(CH,null)?.fl?.desbloq)continuar()};const h=window.claude?.hot;try{h?.snapshot?.(()=>({jogando:!!S}))}catch(e){}if(h?.ready)h.ready(boot);else boot(h?.data)}
nuvemLiga();

