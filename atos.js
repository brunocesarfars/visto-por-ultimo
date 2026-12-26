/* ============ MECÂNICAS DA EXPANSÃO ============ */
/* avatares sem foto */
const iniA=(t,c)=>svg(`<rect width="200" height="200" fill="${c}"/><text x="100" y="132" font-family="Inter,Arial" font-weight="600" font-size="88" text-anchor="middle" fill="#fff">${t}</text>`,'',200,200);
Object.assign(AV,{ru:iniA('RU','#7a5a2e'),vit:iniA('12','#4a3f6b'),xerox:iniA('X','#2f5d62'),pai:iniA('R','#4b5563'),sandra:iniA('S','#6b3f4a'),taina:iniA('T','#3f6b52')});

/* fotos novas */
Object.assign(FOTOS,{
 biblio:{t:'IMG_1742',d:'Terça, 12 de março, 15:19',leg:'essa ninguém vai ver.',hs:[{x:.5,y:.42,r:.16,p:'bibliofoto',req:'grupo',cap:'Rindo, numa biblioteca. É a foto do link do Marcos. A Lara nunca publicou.'}],src:()=>F('biblio')},
 festa:{t:'IMG_2117',d:'Terça, 28 de maio, 20:15',leg:'dezenove velas, cabiam cinco',hs:[{x:.79,y:.57,r:.1,cap:'A Bia não tira a pulseira nem para soprar as velas.'}],src:()=>F('festa')},
 janela:{t:'IMG_2199',d:'Sábado, 8 de junho, 03:20',leg:'se eu dormir ele vem. se eu não dormir ele também vem.',hs:[],src:()=>F('janela')},
 teto:{t:'IMG_2215',get d(){const h=S&&S.fl.hTeto||'23:51';return (h<'12'?'Sábado, 15':'Sexta, 14')+' de junho, '+h},leg:'câmera frontal',hs:[{x:.5,y:.4,r:.3,p:'camera',get cap(){return `É o seu teto. A câmera da frente disparou sozinha, em cima da sua mesa, às ${S&&S.fl.hTeto||'23:51'}. Você não tocou nele.`}}],src:()=>F('teto')},
 rua48:{t:'IMG_2216',get d(){return 'Domingo, 16 de junho, '+(S&&S.fl.hRua||'23:20')+' · recebida por Bateria+'},leg:'sem legenda',hs:[{x:.4,y:.4,r:.3,cap:'Rua das Acácias, vista da calçada do outro lado. A janela fechada, ao lado do lampião, é a sua.',flag:'viuRua48'}],src:()=>F('rua48')}
});
FOTOS.planilha.hs.push({x:.72,y:.772,r:.12,p:'lua',req:'batidas',cap:'Linha 12, coluna “indicador”: LUA-01. Não é girassol.'});
FOTOS.planilha.hs[0].cap='“INDICADOR: GIRASSOL-07”. O mesmo código em onze linhas. Alguém de dentro indicava os alunos.';
if(HIST.bia){const R={'22:33':'NAO VAI PRA RODOVIARIA','22:34':'fui eu q contei. desculpa. fui eu'};HIST.bia.forEach(e=>{if(e[0]==='tx'&&R[e[1]])e.rec=R[e[1]]})}
EVENTOS.push([4,3,'16:00','apoio, sala 12','a poltrona range'],[5,13,'22:00','(não ligar pro caio)',''],[5,22,'19:00','apoio, sala 12','faltei'],[6,7,'19:00','aniversário da dona neide','levar pão'],[6,9,'15:00','T., no parquinho','levar o gravador'],[6,12,'08:00','contar tudo pra mãe','com calma. com café.']);

/* ---------- versões: confrontar ---------- */
const VERV=()=>VERSOES.filter(v=>v.c<=S.cap&&(!v.se||S.fl['v_'+v.id]||v.se()));
TELAS.versoes=()=>{const l=VERV(),a=TELAS._vs;return `<div class="rol"><p class="q" style="padding:2px 18px 10px;margin:0">O que cada um jurou. Se uma pista desmente, confronte.</p>${l.map(v=>{const k=S.fl['v_'+v.id];return `<div class="vers ${k?'ok':''}"><img class="av p" src="${AV[CONTATOS[v.k].av]}" alt=""><div><b>${CONTATOS[v.k].n.split(' (')[0]}</b><p>${v.f}</p>${k?`<small>${v.ok}</small>`:a===v.id?`<div class="chips">${S.ordem.map(p=>`<button data-a="prova:${v.id}:${p}">${PISTAS[p].i} ${PISTAS[p].n}</button>`).join('')}</div>`:`<button class="btn" data-a="confr:${v.id}" ${S.ordem.length?'':'disabled'}>${v.bt||'Confrontar com uma pista'}</button>`}</div></div>`}).join('')||'<p class="q" style="padding:20px 18px">Ainda ninguém jurou nada que dê para conferir.</p>'}</div>${TELAS._vm?`<div class="rodq"><p>${TELAS._vm}</p></div>`:''}`};
A.confr=id=>{TELAS._vs=id;TELAS._vm='Escolha a pista que desmente esta frase.';render()};
A.prova=(id,p)=>{const v=VERSOES.find(x=>x.id===id);if(v.p.includes(p)){S.fl['v_'+id]=1;TELAS._vs=null;TELAS._vm=`<b style="color:var(--teal)">Não bate.</b> ${v.ok}`;SOM.fio();vibrar(60);S.escolhas++}else{SOM.err();TELAS._vm=`“${PISTAS[p].n}” não desmente isso.`}salvar();render()};

/* ---------- gravações ---------- */
const _arq=TELAS.arquivos;TELAS.arquivos=()=>_arq().replace('<p class="q" style="padding:16px">',`<h3 class="sec">Gravador</h3>${Object.entries(DIARIOS).filter(([,d])=>d.c<=S.cap).map(([k,d])=>`<button class="lin ${S.fl['ouv_'+k]?'':'nl'}" data-a="ir:diario:${k}"><span class="mio"><b>${S.fl['ouv_'+k]?'':'● '}🎙️ ${d.t}</b><span>${d.h}</span></span><span class="hr">${seg2(d.v.reduce((a,x)=>a+(VOZ[x]?.[1]||3)+.4,0))} ▶</span></button>`).join('')}${S.cap>=2.5?`<button class="lin ${S.pistas.audio_pin?'':'nl'}" data-a="ir:grav"><span class="mio"><b>${S.pistas.audio_pin?'':'● '}⏺️ esqueci ligado</b><span>domingo, 9 de junho, 03:41</span></span><span class="hr">▶</span></button>`:''}<p class="q" style="padding:16px">`);
TELAS.diario=k=>{const d=DIARIOS[k];S.fl['ouv_'+k]=1;return cab(d.t,{v:1,s:d.h})+`<div class="rol"><div class="pag">${tocador(d.t,d.v,k)}${d.v.map((x,i)=>`<p data-v="${i}" style="font-size:18px;line-height:1.5">“${x}”</p>`).join('')}</div></div>`};
let grT=[];const SOMG={resp(){ruido(1.6,420,.22);ruido(1.8,300,.16,2)},passo(){[0,.62,1.25].forEach(q=>{bip(64,.13,'sine',.26,fxg,q,40);ruido(.07,260,.6,q)})},pin(){[0,.17,.33,.5].forEach(q=>{ruido(.03,2900,.6,q);bip(1300,.03,'sine',.03,fxg,q)})},conta(){for(let i=0;i<9;i++)bip(2600+Math.random()*2100,.07,'sine',.035,fxg,i*.07+Math.random()*.05)},pano(){ruido(.9,900,.55);ruido(.8,600,.5,.7)},nada(){}};
TELAS.grav=()=>{const r=S.gravR||{},fim=GRAVQ.every((_,i)=>r[i]===GRAVQ[i].c);if(fim)darPista('audio_pin');return cab('esqueci ligado',{v:1,s:'domingo, 9 de junho, 03:41 · 0:29'})+`<div class="rol"><div class="pag"><div class="aud grande" id="gvd"><button data-a="gtoca" aria-label="Ouvir">▶</button>${wave('esqueci ligado domingo')}<small>0:29</small></div><ul class="gls" id="gls">${GRAV.map(g=>`<li>${S.fl.ouviuG?g[1]:'…'}</li>`).join('')}</ul></div>${S.fl.ouviuG?GRAVQ.map((g,i)=>`<h3 class="sec">${g.q}</h3><div class="ops2">${g.o.map((o,j)=>`<button class="op ${r[i]===j?(j===g.c?'s':'nao'):''}" data-a="gresp:${i}:${j}" ${r[i]===g.c?'disabled':''}>${o}</button>`).join('')}</div>`).join(''):'<p class="q" style="padding:4px 18px">Ouça até o fim, de preferência com fone.</p>'}${fim?'<p class="avs">A Lara dormiu fora naquela noite. Quem estava no quarto?</p>':''}</div>`};
A.gtoca=()=>{audio();grT.forEach(clearTimeout);grT=[];calar();silencio=1;musica();const l=[...document.querySelectorAll('#gls li')];l.forEach(x=>{x.textContent='…';x.className=''});GRAV.forEach(([t,x,s],i)=>grT.push(setTimeout(()=>{const e=document.querySelectorAll('#gls li')[i];if(!e)return;SOMG[s]();document.querySelectorAll('#gls li').forEach(y=>y.className='');e.textContent=x;e.className='lendo'},t*1000)));grT.push(setTimeout(()=>{silencio=0;musica();S.fl.ouviuG=1;salvar();if(V.length&&V[V.length-1][0]==='grav')render()},28500))};
A.gresp=(i,j)=>{S.gravR=S.gravR||{};S.gravR[i]=+j;if(+j===GRAVQ[i].c)SOM.fio();else SOM.err();salvar();render()};
const _pv=pararVid;

/* ---------- chat: mensagens restauradas e currículo ---------- */
const _chat=TELAS.chat;TELAS.chat=k=>{if(k==='bia'&&S.fl.bia_rec)darPista('recuperadas');if(k==='xerox'&&S.pistas.linha12)darPista('curriculo');if(k==='vit'&&S.feitas.vit1)darPista('grupo');return _chat(k)};

/* ---------- os onze ---------- */
const _ocu=TELAS.oculto;TELAS.oculto=()=>_ocu().replace(/<\/div><\/div>$/,S.cap<3?'</div></div>':'<button class="btn" data-a="ir:onze">Abrir: quem são os onze</button></div></div>');
TELAS.onze=()=>{S.fl.lerOnze=1;return cab('quem são os onze',{v:1,s:'texto de Lara Menezes, não publicado'})+`<div class="rol"><div class="pag"><p class="q">Se um dia isto sair, que saia com gente dentro, e não com número.</p>${ONZE.map((o,i)=>`<h3 style="margin:18px 0 2px">${i+1}. ${o[0]} <small class="q">${o[1]}</small></h3><p style="margin:0">${o[2]}</p>`).join('')}</div></div>`};

/* ---------- a sua teoria ---------- */
let teoF=null;function perguntaTeoria(f){teoF=f;over(`<div class="tl teor"><p class="dt">Antes de apagar a luz</p><h2>O que você acha que aconteceu com a Lara?</h2><p class="q">Não vale ponto. No fim, você vai reler o que pensou.</p><div class="ops">${TEORIAS.map(t=>`<button class="btn" data-a="teoria:${t[0]}">${t[1]}</button>`).join('')}</div></div>`)}
A.teoria=t=>{S.teo=S.teo||{};S.teo[S.cap]=t;SOM.tec();salvar();const f=teoF;teoF=null;fecharOver();f&&f()};
const _fimDia=fimDia;fimDia=function(){if(!(S.teo&&S.teo[S.cap]))return perguntaTeoria(_fimDia);_fimDia()};
const teoriaFim=s=>{const l=CAPS.filter(c=>s.teo&&s.teo[c]);return l.length?`<div class="cx"><small>O que você acreditou</small>${l.map(c=>`Capítulo ${capN(c)}: ${TEORIAS.find(t=>t[0]===s.teo[c])[1].toLowerCase()}`).join('<br>')}</div>`:''};

/* ---------- a oferta do Renan ---------- */
function confirmaVenda(){over(`<div class="tl teor"><p class="dt">20:00 · banco da Rua das Acácias</p><h2>Você vai entregar o celular da Lara?</h2><p class="q">A história termina aqui se você entregar.</p><div class="ops"><button class="btn" data-a="venda:1">Deixar no banco e ir embora</button><button class="btn ch" data-a="venda:0">Pegar de volta</button></div></div>`)}
A.venda=v=>{if(v==='1'){fecharOver();S.rasc={quem:'nsei',onde:'pred',para:'vertice'};return enviar()}delete S.fl.vendeu;S.fl.recusou=1;chat('vertice').log.push(['s',hora(),'Você voltou e pegou o celular do banco.']);salvar();fecharOver();if(V.length)render();else home()};

/* ---------- a ligação que lê as suas palavras ---------- */
{const o=LIGAR.oculto;LIGAR.oculto=()=>{if(S.cap!==2.5)return o();const f=S.falas||{},l=['mae1','bia1','desc1'].map(k=>f[k]).filter(Boolean);return{id:'oc2',l:['(uma respiração)','(uma voz de mulher lê, sem emoção, como quem dita.)',...l.map(x=>'“'+x+'”'),...(l.length?['Você escreveu isso na sexta.']:[]),'A gente lê tudo em voz alta aqui. É mais divertido.','A Dona Célia acreditou em você. Que bonito.'],c:[
 {t:'Vocês não sabem onde ela está.',fx:()=>{S.fl.ocVazio=1},n:{l:['…','(a linha fica aberta por muito tempo)','Não.','Mas você vai descobrir para a gente.','(desliga)']}},
 {t:'(Não dizer nada)',n:{l:['(alguém ri, longe do telefone)','Fecha a cortina.','(desliga)']}}]}}}

/* ---------- acontecimentos dos capítulos novos ---------- */
EVS.push(
 ['camera',22,()=>S.cap===1.5&&(tem('grupo')||tem('bolsa')),()=>{S.fl.hTeto=hora();olhando(3200);aviso('📷','Câmera','Nova foto salva. IMG_2215',['galeria',['foto','teto']])}],
 ['rua48',30,()=>S.cap===2.5&&nPistas(2.5)>=1,()=>{S.fl.hRua=hora();olhando(3200);aviso('📷','Bateria+','Uma foto foi compartilhada com você.',['galeria',['foto','rua48']])}],
 ['oculto2',16,()=>S.cap===2.5&&nPistas(2.5)>=2&&S.fl.ev_rua48,()=>recebe('oculto')],
 ['rec_bia',9,()=>S.cap===3&&S.ded.q8,()=>{S.fl.bia_rec=1;aviso('☁️','Backup da nuvem','2 mensagens apagadas foram restauradas na conversa com a Bia.',['msgs',['chat','bia']])}],
 ['ru_bia',45,()=>S.cap===3&&S.fl.v_bia,()=>{chat('ru').log.push(['s',hora(),'Bia saiu do grupo']);chat('ru').nl++;salvar();icones();if(V.length&&V[0][0]==='msgs')render()}],
 ['ru_regra',70,()=>S.cap===3&&S.fl.ev_ru_bia,()=>aviso('av:ru','RU às 12h 🍛','Téo: Regra 1.',['msgs',['chat','ru']])]
);

/* ---------- próximo passo nos capítulos novos ---------- */
Object.assign(COLHER,{
 bolsa:()=>R('bolsa','Descubra por que ela precisava tanto do emprego','Abra o e-mail do Setor de Bolsas, de março.',['email',['mail','bolsa']]),
 grupo:()=>R('grupo','Leia o grupo que voltou a falar com você','Abra “Devolve meu nome”.',['msgs',['chat','vit']]),
 patrocinio:()=>R('patrocinio','Veja o que a faculdade tem com a Vértice','No Navegador, abra a pesquisa sobre o convênio.',['web',['site','parceria']]),
 taina:()=>R('taina','Escute a Tainá','Ela chamou você em particular, em Mensagens.',['msgs',['chat','taina']]),
 audio_pin:()=>R('audio_pin','Ouça a gravação de domingo, 03:41','Ouça até o fim e responda às três perguntas.',['arquivos',['grav']],S.fl.ouviuG?'.ops2':'[data-a=gtoca]'),
 recuperadas:()=>R('recuperadas','Leia o que a Bia apagou',S.fl.bia_rec?'A conversa com a Bia mudou. Role até terça-feira.':'O backup ainda está trabalhando. Espere um instante.',['msgs',['chat','bia']]),
 lua:()=>R('lua','Olhe de novo a última linha da planilha','A última linha tem um código diferente.',['galeria',['foto','planilha']],'#brilho'),
 curriculo:()=>R('curriculo','Descubra quem é LUA-01','A Lara trabalhava numa xerox. Leia o dia 17 de abril.',['msgs',['chat','xerox']])
});
const _calc2=calcular2;calcular2=function(sem){
 const esp=sem?null:chatsV().find(k=>!LEVE.includes(k)&&S.chats[k]?.cur?.f==='esc'),q=ids=>{for(const i of ids)if(!S.ded[i])return passoLigar(i)};
 if(S.aviao&&!(S.fl.n1994&&!S.fl.oculto))return _calc2(sem);
 const resp=()=>R('resp_'+esp+S.chats[esp].cur.id,CONTATOS[esp].n.split(' (')[0]+' está esperando a sua resposta','Leia a conversa e escolha uma resposta.',['msgs',['chat',esp]],'.esc'),
  fim=()=>R('fim'+S.cap,'Encerre o capítulo','Você respondeu tudo por hoje. Toque em “Encerrar o capítulo”.',['quadro'],(TELAS._aba||'q')!=='q'?'[data-a="aba:q"]':'[data-a=fimdia]');
 if(S.cap===1.5){if(esp)return resp();if(!tem('grupo'))return COLHER.grupo();return q(['n1','n2','n3'])||fim()}
 if(S.cap===2.5){if(esp)return resp();if(!tem('taina'))return COLHER.taina();if(!tem('patrocinio'))return COLHER.patrocinio();if(!tem('audio_pin'))return COLHER.audio_pin();return q(['p2','p1','p3'])||fim()}
 if(S.cap===3){if(esp)return resp();if(S.ded.q8){if(!tem('recuperadas'))return COLHER.recuperadas();if(!S.ded.r1)return passoLigar('r1')}
  if(tem('batidas')){if(!tem('lua'))return COLHER.lua();if(!tem('curriculo'))return COLHER.curriculo();if(!S.ded.l1)return passoLigar('l1')}}
 return _calc2(sem)};

/* ---------- capítulos na tela de título ---------- */
A.caps=()=>{const at=ler(CH,null),m=Math.max(at&&at.fl.desbloq?CAPS.indexOf(at.cap):-1,...CAPS.map((c,i)=>i&&ler(CH+'_d'+c,null)?i:-1));$('.finst')?.remove();const e=document.createElement('div');e.className='finst';e.innerHTML=`<div><h2>Escolher o capítulo</h2><p class="q">Com pistas: você volta com o que já descobriu. Do zero: recomeça como estava da primeira vez.</p>${CAPS.map((c,i)=>{const sn=!i||ler(CH+'_d'+c,null);return `<div class="capl"><b>${i+1}. ${i<=m||!i?NOMECAP[c]:'…'}<small>${DIAS[c].join(', ')}</small></b>${sn&&(i<=m||!i)?`${i?`<button class="btn ch" data-a="capir:${c}:1">Com pistas</button>`:''}<button class="btn" data-a="capir:${c}:0">Do zero</button>`:'<span class="q">Ainda não</span>'}</div>`}).join('')}<button class="btn fr" data-a="fechainst">Fechar</button></div>`;$('#cel').append(e)};
A.capir=(c,man)=>{c=+c;audio();$('.finst')?.remove();if(c===1)return comecar();const s=ler(CH+'_d'+c,null),at=ler(CH,null);if(!s)return;
 if(man==='1'&&at){at.ordem.forEach(p=>{if(!s.pistas[p]&&!['batidas','recuperadas','lua','curriculo'].includes(p)){s.pistas[p]=1;s.ordem.push(p)}});for(const k in s.conf)s.conf[k]=Math.max(s.conf[k],at.conf[k]||0);for(const f in at.fl)if(/^(hs_|ouv_|rec_|v[A-Z])/.test(f))s.fl[f]=at.fl[f]}
 s.guia=0;s.tut=99;gravar(CH,s);continuar();SOM.fim();cinema([{t:TROCA[c].t,s:TROCA[c].s},...TROCA[c].x()],()=>{fecharOver();home();pg(0);musica()})};

/* ---------- acessibilidade: anuncia pistas, devolve o foco ---------- */
const VIVO=document.createElement('div');VIVO.className='vivo';VIVO.setAttribute('role','status');VIVO.setAttribute('aria-live','polite');document.body.append(VIVO);
const _dar=darPista;darPista=function(id){const n=!S.pistas[id];_dar(id);if(n)VIVO.textContent='Nova pista: '+PISTAS[id].n};
let tecl=0;addEventListener('keydown',e=>{if(e.key==='Tab'||e.key==='Enter'||e.key===' ')tecl=1},true);addEventListener('pointerdown',()=>tecl=0,true);
const _anima=anima;anima=function(c){_anima(c);if(tecl){const h=$('#app h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}};
