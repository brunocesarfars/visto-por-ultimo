/* ============ TERROR: o celular revida, mente e cobra ============ */
const topo=()=>V.length?V[V.length-1]:[''];
Object.assign(FOTOS,{abre:{t:'VID_1105',d:'Terça, 11 de junho, 22:43',leg:'0:19',hs:[],fx:'treme',src:()=>F('ultimo'),vid:[['LARA: “Tá gravando? Tá.”',2],['LARA: “Se você está vendo isso, aconteceu alguma coisa comigo.”',3.5],['LARA: “Está tudo aqui, neste celular. Tudo que eu descobri.”',3.5],['LARA: “Não confia em ninguém que estiver aqui dentro. Nem em quem chorar.”',4.5],['(um farol para do outro lado da rua)',2.4],['LARA: “Eu tenho que ir. Por favor. Não desliga.”',3]]}});
/* ---------- abertura: o vídeo dela ---------- */
function videoAbre(fim){const fs=FOTOS.abre.vid.map(x=>textoVid(x[0]));let i=0,t=null,ac=1;silencio=1;musica();over(`<div class="tl vabre" data-a="vabre"><img src="${F('ultimo')}" alt=""><span class="rec"><i></i>22:43</span><p id="vat"></p><button class="pul" data-a="vpula">Pular</button></div>`);ruido(16,2600,.05);
 const sai=()=>{if(!ac)return;ac=0;clearTimeout(t);calar();SOM.chi();silencio=0;const e=$('.vabre');if(e)e.innerHTML='';setTimeout(()=>{musica();if(S&&!S.fl.desbloq)fim()},700)},vai=()=>{clearTimeout(t);if(i>=fs.length)return sai();const x=fs[i++],e=$('#vat');if(!e)return;e.textContent=x.replace(/[“”]/g,'');const d=VOZ[x]?falar(x):0;if(!d)bip(58,1.6,'sine',.25,fxg,0,40);t=setTimeout(vai,(d||2.2)*1000+450)};
 fs.forEach(x=>VOZ[x]&&buscar(x));A.vabre=vai;A.vpula=sai;t=setTimeout(vai,900)}
const _gT=TELAS.galeria;TELAS.galeria=()=>{S.fl.wfv=1;return _gT().replace('<button data-a="ir:foto:ultimo"',`<button data-a="ir:foto:abre" aria-label="VID_1105"><img src="${F('ultimo')}" alt=""><em>▶ ${FOTOS.abre.leg}</em></button><button data-a="ir:foto:ultimo"`)};

/* ---------- som: silêncio para investigar, silêncio antes da ameaça ---------- */
nivel.quieto=()=>S&&V.length&&['foto','mail','nota','site','quadro','grav','oculto','montar'].includes(topo()[0]);
const _rT=render;render=function(so){_rT(so);musica()};
const quieto=(ok,f)=>()=>{silencio=1;musica();const t=()=>{if(!S||!ok()){silencio=0;return musica()}if(ocup||ESC||$('.tecl'))return setTimeout(t,400);f()};setTimeout(t,1700)};
for(const [id,ok] of [['ordem',()=>S.cap===1&&!S.fl.ordem],['interf',()=>S.cap===1&&!S.fl.interf],['renan',()=>S.cap===3&&!S.fl.renanLig]]){const e=EVS.find(x=>x[0]===id);e[3]=quieto(ok,e[3])}
const isca=()=>{SOM.not();vibrar([40,50,40])},_prT=pressao;pressao=function(o){S.bat=Math.max(4,S.bat-2);barra();_prT(o)};
const _mlT=TELAS.mail;TELAS.mail=id=>{if(id==='ameaca'&&!S.fl.som_am){S.fl.som_am=1;setTimeout(()=>{SOM.chi();SOMG.resp()},900)}return _mlT(id)};
const _ocT=TELAS.oculto;TELAS.oculto=()=>{if(S.cap===3&&!S.fl.som_oc){S.fl.som_oc=1;SOM.chi();setTimeout(()=>SOMG.resp(),700);setTimeout(()=>SOM.toc(3),2600)}return _ocT()};
const _fnT=TELAS.fone;TELAS.fone=()=>{if(S.cap===3&&S.ded.q9&&!S.pistas.batidas&&!S.fl.som_bt){S.fl.som_bt=1;setTimeout(()=>SOM.toc(3),500)}return _fnT()};

/* ---------- modo avião: esconde você, e cala todo mundo ---------- */
const _evT=eventos;eventos=function(){if(S.aviao)return;_evT()};
const _ajT=TELAS.ajustes;TELAS.ajustes=()=>_ajT().replace('<b>Modo avião</b>',`<b>Modo avião</b><span class="qb">${S.aviao?'Eles não veem você. Mas ninguém consegue falar com você.':'Esconde você de quem está vigiando'}</span>`);
const _avT=A.aviao;A.aviao=()=>{_avT();if(S.aviao&&!S.fl.avExp){S.fl.avExp=1;ilha('✈️','Você sumiu do mapa','Enquanto durar, nenhuma mensagem chega')}};

/* ---------- sabotagem ---------- */
EVS.push(['some',14,()=>S.cap===2&&S.ded.q4&&tem('diario')&&!S.sab,()=>{S.sab='diario';olhando(2600);SOM.chi();aviso('🗑️','Investigação','1 item foi removido remotamente.',['quadro']);if(topo()[0]==='quadro')render()}],
 ['fecha',4,()=>S.cap===2.5&&V.length&&['web','galeria','notas','email','arquivos'].includes(V[0][0])&&!['grav','oculto'].includes(topo()[0])&&nPistas(2.5)>=1,()=>{olhando(1400);SOM.chi();vibrar(180);inicio()}],
 ['salto',45,()=>S.cap===2.5,()=>{S.t+=7;barra()}],
 ['isca1',26,()=>S.cap===1&&tem('passagem'),isca],['isca2',22,()=>S.cap===2&&tem('emprestimo'),isca],
 ['nota3',34,()=>S.cap===3&&S.ded.q7,()=>{notaR();aviso('📝','Notas','1 nota apagada foi restaurada.',['notas',['nota','reesc']])}],
 ['mae3',16,()=>S.cap===3&&S.ded.q7&&!S.feitasL.m3,()=>recebe('mae')],
 ['bia3',11,()=>S.cap===3&&S.ded.q8&&S.ded.q7&&!S.feitasL.b3,()=>recebe('bia')],
 ['esp1',12,()=>S.cap===2&&tem('bateria')&&S.feitas.teo_c2,()=>aviso('🔗','Sessão aberta','Uma conversa que não é sua está aparecendo aqui.',['msgs',['espia','1']])],
 ['esp2',16,()=>S.cap===2.5&&nPistas(2.5)>=1,()=>aviso('🔗','Bateria+','Outro aparelho está conectado. Dá para ver a tela dele.',['msgs',['espia','2']])]);
{const r=EVS.find(e=>e[0]==='renan'),q=r[2];r[2]=()=>q()&&!!S.fl.ev_bia3&&!L;r[1]=12}
const _qT=TELAS.quadro;TELAS.quadro=()=>{const r=_qT(),s=S.sab;if(!s||S.sabOk||typeof r==='string')return r;r.h=r.h.replace(new RegExp(`(data-a="pista:${s}"[^>]*>)[\\s\\S]*?</button>`),'$1<b>▒</b>item removido</button>').replace(/class="cart([^"]*)" data-a="pista:diario"/,'class="cart$1 rmv" data-a="pista:diario"');return r};
const _psT=A.pista;A.pista=p=>{if(S.sab===p&&!S.sabOk){S.sabOk=1;SOM.pista();TELAS._sel=null;TELAS._msg=`<b>Recuperada.</b> Alguém tentou apagar “${PISTAS[p].n}”. Por que justo esta?`;salvar();return render()}_psT(p)};

/* ---------- o que muda quando você não está olhando (sem explicar) ---------- */
const _ftT=TELAS.foto;TELAS.foto=id=>{const f=_ftT(id);if(id!=='campus'||S.fl.ft2)return f;if(S.cap>1&&S.fl.ft1){S.fl.ft2=1;if(f.h)f.h=f.h.replace(foto('campus'),F('av_julia'));return f}S.fl.ft1=1;return f};
const _rhT=relHome;relHome=function(){_rhT();const i=$('.wf img');if(i&&S){const q=S.cap===1.5&&!S.fl.wfv?F('av_julia'):foto('nina');if(i.getAttribute('src')!==q)i.src=q}};
const _chT=TELAS.chat;TELAS.chat=k=>{const f=_chT(k);if(k==='mae'&&S.cap===1.5){S.rwt??=S.play;if(S.play-S.rwt<30)f.h=f.h.replace('Estou tentando ajudar.','Estou tentando apagar.').replace('Mas eu vou procurar.','Mas eu vou parar.')}
 const cu=S.chats[k]?.cur;if(cu&&cu.f==='esc'&&CENAS[cu.id].seg&&!cfg.calmo)f.h=f.h.replace('<div class="esc">','<div class="esc"><i class="rlg rt"><b></b></i>');return f};
const NOTAR={id:'reesc',t:'ele escreve',h:'seg, 10 de jun',b:'fiz um teste.\n\nescrevi “casa azul” aqui às 14h. às 15h estava “casa fria”.\neu não escrevi “fria”.\n\numa foto minha mostrou outro rosto. o relógio andou sozinho.\n\nele não só lê. ele escreve.\n\nse você acha que tinha lido outra coisa antes: tinha.'};
function notaR(){const i=NOTAS.indexOf(NOTAR),on=S&&S.cap===3&&S.fl.ev_nota3;if(on&&i<0)NOTAS.unshift(NOTAR);if(!on&&i>=0)NOTAS.splice(i,1)}
const _ntT=TELAS.notas;TELAS.notas=()=>{notaR();return _ntT()};

/* ---------- respostas com relógio nas conversas e na ligação da Bia ---------- */
CENAS.desc2.seg=10;CENAS.desc2.c.push({t:'',mudo:1,sil:1,se:()=>false,cf:-3,r:['tá.','silêncio também é resposta. foi assim da última vez que eu contei para alguém.'],go:'desc3'});
{const f=LIGAR.bia;LIGAR.bia=()=>{const n=f();if(n.id==='b3'){n.seg=10;n.sil={t:'(você não diz nada)',cf:-4,fx:()=>{S.fl.confrontou='silencio'},n:{l:['Fala alguma coisa.','…','Grita comigo. Qualquer coisa.','Eu devia dezesseis mil. Eu entreguei a Lara para acabar logo. Era isso que você queria ouvir?','(ela desliga)']}}}return n}}
let T10={};setInterval(()=>{if(!S||cfg.calmo||document.hidden)return;let id,seg,fim,b;
 if(L&&L.esp&&L.no.seg){id='L'+L.id;seg=L.no.seg;const o=$('#lo');if(!o)return;if(!o.querySelector('.rlg'))o.insertAdjacentHTML('afterbegin','<i class="rlg"><b></b></i>');b=o.querySelector('.rlg b');fim=()=>{const n=L.no;n.c.push(n.sil);lesc(n.c.length-1)}}
 else{if(ocup||ESC)return;const v=topo(),cu=v[0]==='chat'&&S.chats[v[1]]?.cur;if(!cu||cu.f!=='esc'||!CENAS[cu.id].seg)return;id=cu.id;seg=CENAS[id].seg;b=$('.esc .rlg b');fim=()=>escolher(v[1],CENAS[id].c.findIndex(o=>o.sil))}
 if(T10.id!==id)T10={id,q:seg*10};T10.q--;if(b){b.style.width=T10.q/seg*10+'%';b.parentNode.dataset.s=Math.ceil(T10.q/10)+' s'}if(T10.q%10===0)bip(T10.q<40?92:70,.09,'sine',.2,fxg,0,46);if(T10.q<=0){T10={id,q:1e9};fim()}},100);

/* ---------- o grupo e as contradições ---------- */
CONTATOS.amigos={n:'Amigos da Lara 🕯️',full:'Bia, Caio e Téo',av:'amigos',g:1};AV.amigos=iniA('AL','#8a6420');CHATS2.push('amigos');VEJO.amigos=()=>S.cap>=1.5;
HIST.amigos=[['d','quarta, 12 de junho'],['s','19:40','Bia criou o grupo'],['t','19:41','Bia|gente qualquer coisa q souberem da lara falem AQUI primeiro 🕯️'],['t','19:44','Téo|A última vez que a vi foi na segunda, no laboratório.'],['t','19:45','Bia|eu falei com ela terça umas 21h. ela disse q ia dormir. dps disso n falei mais nada, n liguei, nada'],['t','19:52','Caio|eu fui la na terça'],['t','19:52','Bia|a gente SABE caio'],['d','quinta, 13 de junho'],['t','12:10','Bia|imprimi 200 cartazes 🥺'],['t','12:14','Téo|Ela desapareceu na terça à noite. Por que você já tinha a foto pronta na quarta?'],['t','12:20','Bia|pq eu sou amiga dela téo'],['t','12:21','Bia|alguém sabe se ela levou o celular?']];
Object.assign(PISTAS,{amigos:{n:'“Não liguei, nada”',i:'🕯️',d:'No grupo, a Bia jurou que não ligou nem falou mais com a Lara depois das 21h de terça.',c:2,x:1},ligou:{n:'22:35 e 22:46',i:'📲',d:'Nas chamadas recentes, a Bia ligou duas vezes para a Lara na terça, às 22:35 e às 22:46.',c:2,x:1}});N_PISTAS=Object.keys(PISTAS).length;
EXTRAS.push({id:'x6',c:2,q:'A Bia contou tudo no grupo?',p:[['amigos','ligou']],r:'Não. Na frente de todos, disse que não ligou. O telefone mostra duas ligações, no exato intervalo em que a Lara sumiu.'});
const _chG=TELAS.chat;TELAS.chat=k=>{const f=_chG(k);if(k==='amigos'&&S.cap>=2)darPista('amigos');return f};
const _fnG=TELAS.fone;TELAS.fone=()=>{const f=_fnG();if(S.cap>=2&&S.pistas.amigos&&(TELAS._ft||'rec')==='rec')darPista('ligou');return f};
Object.assign(CENAS,{
oc_z:{k:'oculto',q:()=>S.cap===1&&S.fl.oc0&&S.visto.mae&&S.feitas.bia1,dl:4,m:['você não é a Lara.']},
amigos1:{k:'amigos',q:()=>S.cap===2&&S.feitas.bia_c2,dl:16,m:['Bia|bom diaaa alguma novidade gente?','Bia|a pessoa q achou o celular n me fala NADA 😔','Caio|ngm sabe pra onde ela ia?','Bia|eu n faço ideia'],c:[
 {t:'Eu contei para você ontem, Bia.',se:()=>S.fl.contouOnibus,cf:0,r:['Caio|contou oq','Bia|ah é. o ônibus. esqueci gente, to sem dormir','Téo|Que ônibus?']},
 {t:'Estou lendo. Podem falar comigo.',r:['Téo|Obrigado por avisar.','Bia|ai que susto kkkk','Bia|🕯️']},
 {t:'(Só observar)',mudo:1,r:['Bia|alguém visualizou e n falou nada','Bia|quem foi?']}]},
bia_teste:{k:'bia',q:()=>S.cap===2&&S.feitas.bia_c2&&nPistas(2)>=4,dl:22,m:['vc tá mostrando o celular dela pra alguém?','n precisa mentir'],c:[
 {t:'Não. Só eu estou com ele.',cf:4,r:['tá','melhor assim. melhor pra vc tb']},
 {t:'Por que isso te preocupa?',cf:-5,r:['pq tem coisa íntima dela aí','e pq vc não conhece essa gente','eu conheço']},
 {t:'Estou. Tem muita gente olhando.',cf:-3,r:['quem','QUEM','…desculpa. fiquei nervosa']}]},
teo_cobra:{k:'teo',q:()=>S.cap===2&&S.fl.leuCarta&&S.feitas.teo_c2b,dl:8,m:['O arquivo da Lara registra o que foi aberto. A cópia passa pelo laboratório.','Você leu a carta para a mãe.','Ela nunca deixou ninguém ler aquilo. Você está invadindo a vida dela.'],c:[
 {t:'Estou. E vou parar quando ela voltar.',cf:6,r:['É a resposta que ela daria.','Eu ainda não gosto.']},
 {t:'Li. E queria não ter lido.',cf:8,r:['Então você é melhor do que quem lê por gosto.']},
 {t:'Eu precisava saber.',cf:-2,r:['Todo mundo que mexeu nesse celular disse isso.']}]}
});

/* ---------- modo espião ---------- */
const ESPIA={1:{t:'Caio e Téo',l:['Caio|vc confia na pessoa do celular?','Téo|Ainda não sei. Ela faz as perguntas certas.','Caio|a bia falou pra gente n contar nada pra ela','Téo|A Bia disse isso para mim também. Com as mesmas palavras.'],al:'O Téo está olhando quem leu a conversa',x:['Téo|Eu tenho a foto da festa. Não contei a ninguém que ela existe.','Caio|q foto','Téo|Espera. Alguém leu isso?'],v:()=>{confia('teo',-4);confia('caio',-3);chat('teo').log.push(['t',hora(),'Alguém leu a minha conversa com o Caio. Só existe um aparelho a mais nessa lista.']);chat('teo').nl++}},
 2:{t:'Aparelho 2',l:['Oculto|até onde a pessoa leu?','Aparelho 2|quase tudo. falta a planilha','Oculto|e a menina?','Aparelho 2|eu não sei onde ela tá. eu juro','Aparelho 2|deixa a minha vó fora disso'],al:'O número oculto está conferindo os aparelhos',x:['Oculto|no domingo você liga para ele. e chora. você é boa nisso.','Oculto|espera. alguém leu isso?'],v:()=>{arrisca(1);chat('oculto').log.push(['t',hora(),'você entrou na minha conversa.'],['t',hora(),'tudo bem. eu moro na sua.']);chat('oculto').nl+=2}}};
let ES=null;
TELAS.espia=n=>{const E=ESPIA[n],f=S.fl['esp'+n];if(!ES||ES.n!==n)ES={n,i:f?99:0,q:0};const l=f==='limpo'?E.l:f?[...E.l,...E.x]:[...E.l,...E.x].slice(0,ES.i),al=!f&&ES.i===E.l.length;return cab(E.t,{v:1,s:f?'encerrada':'ao vivo'})+`<div class="rol"><div class="conv"><p class="q espq">${f?'':'Eles não sabem que você está lendo.'}</p>${l.map(x=>{const [a,b]=x.split('|');return `<div class="bal"><b class="nmg n${a.length%5}">${a}</b>${esc(b)}</div>`}).join('')}${f||al?'':'<div class="bal pontos"><i></i><i></i><i></i></div>'}</div></div>${al?`<div class="esal"><p>${E.al}</p><i class="rlg"><b></b></i><button class="btn ch" data-a="espsai">Sair agora</button><p class="q">Ficar mostra o resto. Mas eles vão saber.</p></div>`:f?`<p class="aguar">${f==='limpo'?'Você saiu sem ser visto.':'Eles sabem que você leu.'}</p>`:''}`};
A.espsai=()=>{if(ES){S.fl['esp'+ES.n]='limpo';ilha('👁️','Ninguém viu você','Você nunca vai saber o resto');salvar();voltar()}};
setInterval(()=>{if(!S||ocup||document.hidden)return;const v=topo();if(v[0]!=='espia'){if(ES&&!S.fl['esp'+ES.n]&&ES.i>=ESPIA[ES.n].l.length){S.fl['esp'+ES.n]='limpo';salvar()}ES=null;return}const E=ESPIA[v[1]],f='esp'+v[1];if(S.fl[f]||!ES)return;ES.q++;const pede=ES.i===E.l.length,dur=pede?(cfg.calmo?1e9:80):19;if(pede){const b=$('.esal .rlg b');b&&(b.style.width=(1-ES.q/dur)*100+'%')}if(ES.q<dur)return;ES.q=0;ES.i++;SOM.msg();if(ES.i>=E.l.length+E.x.length){S.fl[f]='visto';vibrar([80,60,300]);SOM.err();E.v();salvar();icones()}render();const r=$('#app .rol');if(r)r.scrollTop=9999},100);
const _msT=TELAS.msgs;TELAS.msgs=()=>{const n=S.fl.ev_esp2&&!S.fl.esp2&&S.cap===2.5?2:S.fl.ev_esp1&&!S.fl.esp1&&S.cap===2?1:0;return n?_msT().replace(/(<div class="rol[^>]*>)/,`$1<button class="lin espl" data-a="ir:espia:${n}"><span class="em">👁️</span><span class="mio"><b>${ESPIA[n].t}</b><span>Eles não sabem que você pode ler</span></span></button>`):_msT()};
DONO.espia=DONO.montar='msgs';

/* ---------- arquivos corrompidos ---------- */
let QB=null;const QBF=()=>QB||(QB={o:[3,0,5,2,1,4],s:-1,t:Date.now()});
const _ftQ=TELAS.foto;TELAS.foto=id=>{if(id!=='ingresso'||S.cap!==3||S.pistas.ingresso||S.fl.rest_ing)return _ftQ(id);const q=QBF();return cab('IMG corrompida',{v:1,s:'6 fragmentos fora de ordem'})+`<div class="qbz"><div class="qbg">${q.o.map((p,i)=>`<button class="${q.s===i?'s':''}" data-a="qb:${i}" aria-label="Fragmento ${i+1}" style="background-image:url('${foto('ingresso')}');background-position:${(p%2)*100}% ${(p/2|0)*50}%"></button>`).join('')}</div><p>Toque em dois pedaços para trocar de lugar.</p>${guiaForte()||Date.now()-q.t>45e3?'<button class="btn qbok" data-a="qbok">Montar sozinho</button>':''}</div>`};
A.qbok=()=>{QB=null;S.fl.rest_ing=1;SOM.pista();salvar();ultimo='';render()};
A.qb=i=>{i=+i;const q=QBF();SOM.tec();if(q.s<0)q.s=i;else{[q.o[i],q.o[q.s]]=[q.o[q.s],q.o[i]];q.s=-1;if(q.o.every((p,j)=>p===j)){vibrar(60);return A.qbok()}}render()};
const FRAG=[['22:33',['RODOVIARIA','NAO','PRA','VAI'],['NAO','VAI','PRA','RODOVIARIA']],['22:34',['desculpa','contei','fui eu','que'],['fui eu','que','contei','desculpa']]];let FR={n:0,s:[]};
TELAS.montar=()=>{const f=FRAG[FR.n];return cab('Mensagem danificada',{v:1,s:`de Bia · terça, ${f[0]} · ${FR.n+1} de 2`})+`<div class="rol"><div class="pag mont"><p>O backup achou os pedaços, mas perdeu a ordem.</p><div class="bal apg">${FR.s.length?FR.s.map(i=>f[1][i]).join(' '):'…'}</div><div class="chips2">${f[1].map((w,i)=>`<button data-a="frag:${i}" ${FR.s.includes(i)?'disabled':''}>${w}</button>`).join('')}</div>${guiaForte()?'<button class="btn frok" data-a="frok">Montar sozinho</button>':''}</div></div>`};
A.frok=()=>{vibrar(60);SOM.fio();FR={n:FR.n+1,s:[]};if(FR.n>1){FR={n:0,s:[]};S.fl.bia_rec=1;salvar();inicio();abrir('msgs',['chat','bia']);return}render()};
A.frag=i=>{const f=FRAG[FR.n];FR.s.push(+i);SOM.tec();if(FR.s.length===f[1].length){if(FR.s.every((x,j)=>f[1][x]===f[2][j]))return A.frok();SOM.err();FR.s=[]}render()};
EVS.find(e=>e[0]==='rec_bia')[3]=()=>{S.fl.frag=1;aviso('☁️','Backup da nuvem','2 mensagens apagadas voltaram danificadas.',['msgs',['montar']])};
COLHER.recuperadas=()=>S.fl.bia_rec?R('recuperadas','O que a Bia escreveu e apagou?','A conversa com a Bia mudou. Role até terça-feira.',['msgs',['chat','bia']]):S.fl.frag?R('recuperadas','O que a Bia escreveu e apagou?','Toque nas palavras na ordem certa.',['msgs',['montar']],'.frok'):R('recuperadas','O que a Bia escreveu e apagou?','O backup ainda está trabalhando. Espere um instante.',['msgs']);
const _msM=TELAS.msgs;TELAS.msgs=()=>S.cap===3&&S.fl.frag&&!S.fl.bia_rec?_msM().replace(/(<div class="rol[^>]*>)/,'$1<button class="lin espl" data-a="ir:montar"><span class="em">🧩</span><span class="mio"><b>Mensagem danificada</b><span>De Bia, terça-feira</span></span></button>'):_msM();
{const c=COLHER.ingresso;COLHER.ingresso=()=>S.cap===3&&!S.pistas.ingresso&&!S.fl.rest_ing?R('ingresso','De onde é o telefone que não fala?','Monte a foto, trocando os pedaços de lugar.',['galeria',['foto','ingresso']],'.qbok'):c()}

/* ---------- a carta que não era para você ---------- */
const _ntC=TELAS.nota;TELAS.nota=id=>notaR()||!NOTAS.some(n=>n.id===id)?TELAS.notas():id==='carta'&&!S.fl.leuCarta?cab('Nota',{v:1})+`<div class="rol"><div class="pag portao"><h2>“mãe (não mandar)”</h2><p>Ela escreveu isto numa quinta de madrugada e nunca mostrou a ninguém.</p><button class="btn ch lerc" data-a="lercarta">Ler mesmo assim</button><button class="btn" data-a="voltar">Deixar fechada</button></div></div>`:_ntC(id);
A.lercarta=()=>{S.fl.leuCarta=1;S.escolhas++;SOM.des();salvar();render()};
const _clC=calcular2;calcular2=function(sem){if(S.aviao&&!(S.fl.n1994&&!S.fl.oculto))return R('aviao','Escondido: ninguém vê você, ninguém fala com você','Desligue o modo avião em Ajustes para voltar a receber mensagens.',['ajustes'],'[data-a=aviao]');
 if(S.cap===1.5&&tem('grupo')&&!S.fl.leuCarta&&(sem||!chatsV().some(k=>!LEVE.includes(k)&&S.chats[k]?.cur?.f==='esc')))return R('carta','O que ela nunca contou para a mãe?','Nas Notas, há uma carta que ela não mandou.',['notas',['nota','carta']],'.lerc'); if(S.cap===3&&S.ded.q8&&tem('arquivo')&&!S.ded.q9&&!tem('ingresso'))return COLHER.ingresso();
 return _clC(sem)};

/* ---------- a respiração, no fim do dia 2 ---------- */
const _opT=opc;opc=function(o){if(o.ops.length)return _opT(o);const f=o.fim;PR=null;silencio=0;if(f)return f();fecharOver();musica();if(V.length)render();else home()};
const _eiT=escolhaImpossivel;escolhaImpossivel=function(){if(S.fl.respir)return _eiT();S.fl.respir=1;pressao({t:'Número desconhecido',sub:'chamada recebida',toca:'Atender',falas:['(alguém respira)','V: Alô?','(a respiração chega mais perto)','V: Quem é?','(um passo. dentro da ligação e no corredor, ao mesmo tempo.)','(desliga)'],ops:[],fim:()=>{fecharOver();_eiT()}})};
const _dzR=diz;diz=function(l,fim){_dzR(l,fim);const p=PR;l.forEach((x,i)=>{if(/respira/.test(x))setTimeout(()=>PR===p&&SOMG.resp(),i*3000+300);if(/passo/.test(x))setTimeout(()=>PR===p&&SOMG.passo(),i*3000)})};

/* ---------- finais: o caminho feito e o último alvo ---------- */
const CAMINHO=[
 [s=>s.fl.ordem,s=>({obedeceu:'Você mentiu para a mãe da Lara, por ordem dele.',recusou:'Você se recusou a mentir para a mãe.',avisou:'Você avisou a mãe da Lara.',calou:'Você ficou em silêncio, e ele passou na casa dela.'}[s.fl.ordem]),'O que ele mandou você escrever para a mãe'],
 [s=>s.fl.interf,s=>({mentiu:'Você mandou o homem do interfone para o quinto andar.',luz:'Você apagou a luz.',negou:'Você disse que era engano.',calou:'Você não respondeu ao interfone.'}[s.fl.interf]),'O que responder ao interfone'],
 [s=>s.fl.v_mae,()=>'Você descobriu que a mãe não sabia da bolsa.','Você não confrontou a versão da mãe'],
 [s=>s.ded.x6,()=>'Você pegou a mentira da Bia no grupo.','Você não comparou o grupo com as ligações da Bia'],
 [s=>s.fl.esp1,s=>s.fl.esp1==='limpo'?'Você leu Caio e Téo sem ser visto.':'Você foi pego lendo Caio e Téo.','Você não leu a conversa de Caio e Téo'],
 [s=>s.fl.esp2,s=>s.fl.esp2==='limpo'?'Você espiou o segundo aparelho e saiu a tempo.':'Você espiou o segundo aparelho e foi visto.','Você não espiou o segundo aparelho'],
 [s=>s.fl.escolha,s=>s.fl.escolha==='avisou'?'Você avisou o Téo.':'Você deixou o Téo sozinho.','Avisar ou não o Téo'],
 [s=>s.fl.confrontou,s=>({duro:'Você acusou a Bia.',humano:'Você perguntou o que fizeram com a Bia.',silencio:'Você não disse nada à Bia.'}[s.fl.confrontou]),'Você não confrontou a Bia'],
 [s=>s.pistas.batidas,()=>'Você ouviu as batidas até o fim.','Você não ouviu as batidas até o fim'],
 [s=>s.ded.x4&&s.ded.x5,()=>'Você provou quem armou e por que ela não saía.','Você não ligou a confissão do Renan às outras pistas']];
let ferrao=0;const _tfT=telaFim;telaFim=function(id,m,s){if(id==='secreto'&&!ferrao){ferrao=1;silencio=1;musica();return cinema(['Renan Vidal foi preso. No depoimento, perguntaram para quem ele trabalhava. Ele sorriu.','“Pergunta para a linha doze”, ele disse.',{h:'03:41',n:[['🔋','Bateria+','Otimizando o seu aparelho em segundo plano.']],x:'Este não é o celular da Lara. É o seu.'},{h:'03:42',n:[['💼','Nova vaga para você','Vimos o que você fez pela Lara. Segunda-feira, nove horas.']],x:'Você nunca instalou esse aplicativo.'}],()=>{silencio=0;_tfT(id,m,s);mapaC(s)})}ferrao=0;_tfT(id,m,s);mapaC(s)};
function mapaC(s){const b=$('#over .fim .btn');if(!b)return;const l=CAMINHO.map(([q,t,n])=>q(s)?`<li class="ok">${t(s)}</li>`:`<li>${n}</li>`);b.insertAdjacentHTML('beforebegin',`<div class="cx camn"><small>O seu caminho</small><ul>${l.join('')}</ul></div>`)}
