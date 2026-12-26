/* ============ RODADA 3: vazamentos com conserto, dicas em camadas e a vida comum do celular ============ */

/* ---------- 1. o que vazou, na hora em que vaza ---------- */
const VAZA={
 onibus:{q:()=>S.fl.contouOnibus,rk:1,n:'1 destino compartilhado',t:'Você contou à Bia sobre o ônibus de terça'},
 julia:{q:()=>S.fl.entregouJulia,rk:2,n:'1 nome compartilhado',t:'Você contou o nome da Júlia à Bia'},
 perto:{q:()=>S.falas?.bia_c3a==='Tô perto de descobrir onde ela tá.',rk:2,n:'1 intenção compartilhada',t:'Você disse à Bia que estava perto de achar a Lara'},
 cine:{q:()=>S.fl.contouCine,rk:4,n:'1 endereço compartilhado',t:'Você contou à Bia sobre o Cine Aurora'},
 bat:{q:()=>S.falas?.bia_c3a==='Como você sabe quanto tinha de bateria?',rk:1,so:1,t:'Você mostrou à Bia que desconfiava dela'},
 vert:{q:()=>S.falas?.vert_c2==='Cadê ela?',rk:1,so:1,t:'Você perguntou pela Lara à Vértice'},
 post:{q:()=>S.posts.carro||S.posts.fingiu,rk:1,so:1,t:'Você publicou no perfil da Lara'},
 teo:{q:()=>S.fl.escolha==='avisou',rk:2,so:1,t:'Você avisou o Téo, e eles souberam que você vê tudo'},
 duro:{q:()=>S.fl.confrontou==='duro',rk:2,so:1,t:'Você acusou a Bia, e ela correu para eles'},
 espia:{q:()=>S.fl.esp2==='visto',rk:1,so:1,t:'Você ficou tempo demais lendo o segundo aparelho'},
 app:{q:()=>S.cap>2&&S.fl.app==='manteve'&&!S.fl.contra,rk:1,so:1,t:'Você deixou o Bateria+ ligado'}};
const parteD=()=>{const h=Math.floor(S.t/60)%24;return h<6?'de madrugada':h<12?'de manhã':h<18?'à tarde':'à noite'},diaT=()=>{const d=SEM(diaR());return (d==='sexta'||d==='segunda'?'na ':'no ')+d+' '+parteD()};
const regB=x=>{(S.blog=S.blog||[]).unshift([quando(),x]);S.blog.length=Math.min(12,S.blog.length)};
function vazou(id){const v=VAZA[id];regB(v.n);S.vaz[id].foi=1;SOM.err();
 if(S.fl.app!=='removido')aviso('🔋','Bateria+',v.n+'.',['ajustes',['bateria'],['bmais']]);salvar()}
function vazTick(){if(!S||!S.fl.desbloq)return;const velho=!S.vaz;S.vaz=S.vaz||{};
 for(const id in VAZA){const v=VAZA[id];if(S.vaz[id]||!v.q())continue;S.vaz[id]={d:diaT(),foi:velho||v.so?1:0};
  if(velho||v.so)continue;if(S.fl.app==='removido'){vazou(id);continue}
  S.env={id,q:35};regB('copiando a conversa com Bia…');aviso('🔋','Bateria+','Enviando a conversa com a Bia. O modo avião corta o envio.',['ajustes']);salvar()}
 if(S.env){const e=S.env;if(S.aviao){S.fl['cort_'+e.id]=1;S.risco=Math.max(0,S.risco-VAZA[e.id].rk);regB('falha no envio: sem conexão');S.env=null;SOM.pista();ilha('✈️','Envio cortado','A conversa não saiu daqui');salvar()}
  else if(--e.q<=0){S.env=null;vazou(e.id)}}}
/* se o dia acaba no meio do envio, ele se completa */
const _fdV=fimDia;fimDia=function(){if(S.env){const e=S.env;S.env=null;vazou(e.id)}_fdV()};
const _evV=eventos;eventos=function(){vazTick();_evV()};
EVS.push(['bia_amigos',4,()=>S.vaz?.julia?.foi&&!S.fl.cort_julia&&S.cap>=2&&S.feitas.amigos1&&!S.chats.amigos?.cur,()=>{const c=chat('amigos');c.log.push(['s',hora(),'Bia saiu do grupo']);c.nl++;aviso('av:amigos','Amigos da Lara 🕯️','Bia saiu do grupo.',['msgs',['chat','amigos']])}],
 ['renan2',60,()=>S.cap===3&&S.fl.renanLig==='perdeu'&&!L,()=>renan(1)]);
Object.assign(CENAS,{
jul_aviso:{k:'desc',q:()=>(S.cap===2||S.cap===2.5)&&S.vaz?.julia?.foi&&!S.fl.cort_julia&&S.feitas.desc3,dl:8,m:[{a:'Alguém acabou de ligar pra minha tia. Perguntou por mim. Pelo nome.',d:'0:05'},'só três pessoas sabem.','foi você?'],c:[
 {t:'Fui eu, contei à Bia. Sai daí agora, antes que cheguem.',cf:10,fx:()=>{S.fl.reparou=1;arrisca(-2)},r:['tá.','obrigada por falar a verdade.','mochila tá na porta. saio pelos fundos.','não me pergunta pra onde.']},
 {t:'Não sei como descobriram.',cf:-8,r:['sabe sim.','eu fico. minha tia não tem pra onde ir.']}]}});

/* Bateria+: atividade à vista, decisão que dá para mudar, e o painel do outro lado */
const podeContra=()=>S.cap>=2.5&&(!!S.fl.esp2||tem('audio_pin')||S.ded.q7);
TELAS.bmais=()=>{darPista('bateria');const a=S.fl.app,c=S.fl.contra,op=[['removido','Remover o aplicativo'],['falso','Enviar uma localização falsa'],['manteve','Deixar como está']];
 return cab('Bateria+',{v:1,s:'desde 28 de maio, 19:42'})+`<div class="rol"><div class="avs">Instalado com o aparelho desbloqueado, usando a senha da dona.</div><div class="grp">${[['Localização',a==='removido'?'interrompida':a==='falso'?'enviando: Rodoviária Municipal':'enviando agora, a cada 60 s'],['Conversas',c?'enviando texto falso':a==='removido'?'a conta guarda o que já foi enviado':S.env?`enviando agora: ${S.env.q} s para terminar`:'cópia automática'],['Destino','conta oculta · 2 aparelhos']].map(x=>`<div class="lin"><span class="mio"><b>${x[0]}</b><span>${x[1]}</span></span></div>`).join('')}</div>
 ${S.env?'<button class="btn ch bmb" data-a="aviao">Cortar com o modo avião</button>':''}
 <h3 class="sec">Atividade</h3><div class="grp">${(S.blog||[]).map(x=>`<div class="lin"><span class="mio"><span>${esc(x[1])}</span></span><span class="hr">${hojeN(x[0])}</span></div>`).join('')||'<div class="lin"><span class="mio"><span>nenhum nome compartilhado</span></span></div>'}</div>
 <h3 class="sec">O outro lado</h3>${c?`<p class="q bmp">${c==='falso'?'Eles leem que a Lara embarcou para Porto do Sal. O carro foi atrás.':'Os nomes que você contou sumiram do painel deles.'}</p>`:podeContra()?`<p class="q bmp">A conta oculta usa a senha da Lara, a mesma do celular. Dá para entrar uma vez, sem que percebam.</p><div class="bmo" id="contra"><button class="btn" data-a="contra:falso">Escrever que a Lara está em Porto do Sal</button><button class="btn" data-a="contra:limpo">Apagar os nomes que já foram enviados</button></div>`:'<p class="q bmp">Fechado. Falta descobrir quem segura o segundo aparelho, ou como souberam a senha.</p>'}
 <h3 class="sec">Neste aparelho</h3><div id="bmesc" class="bmo">${op.map(([k,t])=>`<button class="btn ${a===k?'esc1':''}" data-a="bm:${k}" ${a===k||a==='removido'?'disabled':''}>${t}${a===k?' ':''}</button>`).join('')}</div></div>`};
A.contra=k=>{if(S.fl.contra||!podeContra())return;S.fl.contra=k;S.escolhas++;arrisca(-2);regB(k==='falso'?'localização corrigida: Porto do Sal':'registros apagados pelo segundo aparelho');SOM.des();vibrar(60);ilha('🔋','Eles estão lendo você errado','O Bateria+ agora trabalha para você');salvar();render()};
const _btV=TELAS.bateria;TELAS.bateria=()=>S.fl.app==='removido'?_btV().replace('<div class="grp">','<div class="grp"><button class="lin" data-a="ir:bmais"><span class="mio"><b>Bateria+</b><span>removido · a conta continua aberta</span></span><span class="hr">›</span></button>'):_btV();

/* a última linha da planilha já é a linha 12 */
const _dpV=darPista;darPista=function(id){_dpV(id);if(id==='lua')_dpV('linha12')};

/* objetivos novos: espiar o segundo aparelho e virar o espião contra eles */
const _clV=calcular2;calcular2=function(sem){const p=_clV(sem);
 if(/^(resp_|aviao)/.test(p.id))return p;
 if(S.cap===2.5&&S.fl.ev_esp2&&!S.fl.esp2)return R('espia2','Quem segura o segundo aparelho do Bateria+?','Leia em silêncio e saia antes que confiram quem está lendo.',['msgs',['espia','2']],'[data-a=espsai]');
 if(S.cap===3&&S.ded.q8&&!S.fl.contra&&S.risco>=3&&podeContra())return R('contra','O Bateria+ ainda conta a eles tudo o que você descobre','Escolha uma das duas opções em “O outro lado”.',['ajustes',['bateria'],['bmais']],'#contra .btn');
 if(p.id==='curriculo'&&!tem('linha12')){_dpV('linha12')}
 return p};

/* ---------- 2. dicas em três camadas, sobre o que está em jogo agora ---------- */
const nivelD=p=>Math.min(3,(S.dn||{})[p.id]||0),guiaForte=()=>{if(!S)return false;if(S.tut<99&&S.fl.desbloq)return true;const p=proximo();return S.guia===p.id&&nivelD(p)>2};
const VAGO={bilhete:'Ela fotografou o café, e não foi pelo café.',carro:'De madrugada, alguém ficava parado na rua dela. Ela fotografou.',reflexo:'Quem tirou a foto não estava sozinha no quarto.',planilha:'Uma captura de tela voltou da nuvem. Uma coluna se repete.',linha12:'A lista tem doze linhas. Só onze são de alunos.',lua:'Onze linhas têm o mesmo código. Uma não tem.',ingresso:'O telefone que não fala tem um dono antigo. A mãe dela achou uma lembrança dele.',passagem:'Quem vai viajar costuma receber alguma coisa por e-mail.',vaga:'Tudo começou com uma proposta boa demais.',chamada:'Alguém ligou enquanto o ônibus esperava, e deixou recado.',diario:'Ela não contou a ninguém, mas escreveu.',placa:'Uma consulta que ela pediu ficou pronta depois que ela sumiu.',emprestimo:'Alguém está cobrando dinheiro que ela nunca viu.',ameaca:'Nem todo e-mail chega na caixa de entrada.',bateria:'O celular descarrega rápido demais. Alguma coisa trabalha escondida.',mudas:'Um número liga desde quarta e nunca fala.',bolsa:'Antes do emprego, ela perdeu outra coisa.',grupo:'Um grupo antigo voltou a escrever.',patrocinio:'Quem pagava o laboratório tinha motivo para o silêncio.',taina:'Alguém do grupo quer falar sem os outros.',audio_pin:'O gravador ficou ligado numa noite em que ela dormiu.',recuperadas:'A Bia apagou duas mensagens na terça. A nuvem guardou os pedaços.',curriculo:'Um papel com o seu nome passou pelas mãos dela, no trabalho.',avo:'O avô dela parou um filme no meio. Existe uma foto dele.',nota:'Uma nota está trancada. A senha é um ano.',julia:'Antes de confiar na Júlia, a Lara pesquisou sobre ela.',app:'Agora que você sabe do espião, precisa decidir.',seq:'A nota trancada ensina um gesto. Ele se faz em Ajustes.',arquivo:'O arquivo escondido já pode ser aberto.',batidas:'O número que não fala ainda atende.',caso:'Você já sabe quem foi, onde ela está e quem pode ajudar.',carta:'Ela escreveu para a mãe e não mandou.',espia2:'O Bateria+ manda tudo para dois aparelhos. Um deles está aberto para você.',contra:'Eles leem o que o espião envia. E se ele enviasse outra coisa?',vmae:'Uma pessoa ligou 31 vezes. Comece por ela.',vbia:'Tem alguém escrevendo neste momento.',rmae:'A mãe dela deixou a voz gravada.',aviao:'Está silencioso demais. Ninguém consegue falar com você.'};
const ondeD=p=>{const a=APPS[p.v[0]][0],u=p.v[p.v.length-1],x=Array.isArray(u)?u:[];const n=x[0]==='foto'?'a foto '+FOTOS[x[1]].t:x[0]==='mail'?'o e-mail “'+EMAILS.find(e=>e.id===x[1]).as+'”':x[0]==='nota'?'a nota “'+(NOTAS.find(e=>e.id===x[1])?.t||'')+'”':x[0]==='chat'?'a conversa com '+nomeC(x[1]):x[0]==='site'?'a página “'+PAGINAS[x[1]].t+'”':x[0]==='bmais'?'Bateria e depois Bateria+':x[0]==='recado'?'o Correio de voz':x[0]==='grav'?'a gravação “esqueci ligado”':x[0]==='oculto'?'LEIA_ME.aurora':x[0]==='montar'?'“Mensagem danificada”':x[0]==='espia'?'“Aparelho 2”':x[0]==='caso'?'“Fechar o caso”':'';return[a,n]};
nomeC=(f=>k=>CONTATOS[k]&&['ru','xerox','pai','sandra','vit','taina','oculto','amigos','ze','eng'].includes(k)?CONTATOS[k].n:f(k))(nomeC);
function textoDica(p){const n=nivelD(p),[a,o]=ondeD(p);
 if(p.id.startsWith('lig_')){const d=DEDUCOES.find(x=>x.id===p.id.slice(4)),q=d.p.find(x=>tem(...x))||d.p[0];return n<2?'Você já tem as duas pistas que respondem isto. Releia as do quadro.':n<3?`Uma das duas é “${lp(q[0])}”.`:`No quadro, toque em “${lp(q[0])}” e depois em “${lp(q[1])}”.`}
 if(p.id.startsWith('resp_')){const k=p.v[1][1],m=nomeC(k);return n<2?'Alguém parou de escrever e está esperando você.':n<3?`É ${m}. A conversa está em Mensagens.`:`Abra a conversa com ${m} e escolha uma resposta. Nome e lugar são o que eles mais procuram.`}
 if(/^fim/.test(p.id))return n<2?'Por hoje, não há mais o que descobrir.':n<3?'O capítulo se encerra em Investigação.':'Abra Investigação e toque em “Encerrar o capítulo”, no fim do quadro.';
 if(/^rm/.test(p.id))return n<2?'A mãe dela falou, e ninguém ouviu ainda.':n<3?'O recado está em Ligações.':'Abra Ligações, toque em Correio e ouça o recado mais novo da mãe.';
 return n<2?VAGO[p.id]||`A resposta está em ${a}.`:n<3?`Procure em ${a}${o?': '+o:''}.`:`Abra ${a}${o?' e '+o:''}. ${p.d}`}
textoAgora=function(p){if(S.tut<99){const x=alvoGuia(p)[1]||p.t;return /^(Volte|Passe)/.test(x)?p.t:x}return S.guia===p.id&&nivelD(p)?textoDica(p):p.t};
botaoDica=function(p){return S.tut<99?['pulatut','Pular']:S.guia===p.id&&nivelD(p)?nivelD(p)<3?['oque','Mais']:['oque','Fechar']:['oque','Dica']};
A.oque=()=>{if(!S||ocup)return;const p=proximo();S.dn=S.dn||{};const n=nivelD(p),ab=S.guia===p.id&&n;if(ab&&n>2)S.guia=0;else{if(ab||!n)S.dn[p.id]=n+1;S.guia=p.id;S.dicas++;if(p.id.startsWith('lig_')){S.nd=S.nd||{};S.nd[p.id.slice(4)]=S.dn[p.id]>2?2:1}}
 guia.ate=Date.now()+45000;gEl=null;$('#brilho')?.remove();salvar();guia();agora();relHome();if(V.length&&S.dn[p.id]>2&&['foto','montar'].includes(topo()[0]))render()};

/* ---------- 3. cinco tentativas erradas: as duas certas se destacam ---------- */
const _lgV=ligarPistas;ligarPistas=function(a,b){const n=nDed()+EXTRAS.filter(d=>S.ded[d.id]).length;_lgV(a,b);if(nDed()+EXTRAS.filter(d=>S.ded[d.id]).length>n){S.junta=null;S.erros=0;return}
 S.erros=(S.erros||0)+1;if(S.erros<5)return;const id=proximo().id,d=(id.startsWith('lig_')&&DEDUCOES.find(x=>x.id===id.slice(4)))||DEDUCOES.find(x=>x.c<=S.cap&&!S.ded[x.id]&&x.p.some(q=>tem(...q)));const q=d&&d.p.find(q=>tem(...q));if(!q)return;S.junta=q;TELAS._msg=`Essas duas parecem combinar: <b>${lp(q[0])}</b> e <b>${lp(q[1])}</b>.`;salvar()};
const _qdV=TELAS.quadro;TELAS.quadro=()=>{const r=_qdV();if(!S.junta||typeof r==='string')return r;S.junta.forEach(p=>{r.h=r.h.replace(new RegExp(`class="cart([^"]*)" data-a="pista:${p}"`),`class="cart$1 junto" data-a="pista:${p}"`)});return r};

/* ---------- 4. fim: a causa exata ---------- */
let FIMV=['',''];const _tfV=telaFim;telaFim=function(id,m,s){FIMV=[id,m];_tfV(id,m,s)};const _mcV=mapaC;mapaC=function(s){_mcV(s);const [id,m]=FIMV,b=$('#over .fim .btn');if(!b)return;const S0=S;S=s;
 const v=Object.entries(s.vaz||{}).filter(([k])=>!s.fl['cort_'+k]&&!(k==='julia'&&s.fl.reparou)).map(([k,x])=>`${x.d[0].toUpperCase()+x.d.slice(1)}, ${VAZA[k].t[0].toLowerCase()+VAZA[k].t.slice(1)}.`),r=[],f=[];
 Object.keys(VAZA).forEach(k=>s.fl['cort_'+k]&&r.push(`Você cortou a tempo o envio sobre ${({onibus:'o ônibus',julia:'a Júlia',perto:'a sua busca',cine:'o cinema'})[k]}.`));if(s.fl.reparou)r.push('Você avisou a Júlia antes que chegassem.');if(s.fl.contra)r.push('Você virou o Bateria+ contra eles.');
 if(s.fl.renanLig==='mudo')f.push('Você não respondeu à ligação do Renan a tempo.');
 if(id!=='secreto'){if(jExp())f.push('A Júlia não foi avisada de que o nome dela tinha saído.');if(s.fl.escolha==='calou')f.push('O Téo ficou sozinho com o carro na porta.');
  ['caio','teo','desc'].forEach(k=>s.conf[k]<LIM_ALIADO&&f.push(`${k==='desc'?'A Júlia':k==='teo'?'O Téo':'O Caio'} ainda não confiava em você.`));
  [['batidas','Você não ouviu as batidas até o fim.'],['linha12','Você não leu a planilha até a última linha.'],['arquivo','Você não abriu o arquivo escondido.']].forEach(([p,t])=>s.pistas[p]||f.push(t));
  if(!s.fl.contra&&(s.vaz&&Object.keys(s.vaz).length))f.push('O Bateria+ podia ter sido virado contra eles, em Ajustes, Bateria.')}
 S=S0;const bl=(t,l,c)=>l.length?`<div class="cx causa ${c}"><small>${t}</small><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:'';
 b.insertAdjacentHTML('beforebegin',bl(id==='tragico'&&m==='risco'?'O que levou a este final':'O que vazou',v,'ruim')+bl('O que você consertou',r,'ok')+bl('O que faltou',f,''))};

/* ---------- 5. navegador que aceita texto ---------- */
Object.assign(PAGINAS,{
 tinta:{u:'casadicas.exemplo/tinta-de-caneta',t:'Como tirar tinta de caneta da calça',b:'<p>Álcool, algodão e paciência. Se a calça for branca, só paciência.</p>'},
 gato:{u:'bichologia.exemplo/gato-requeijao',t:'Gato pode comer requeijão?',b:'<p>Não deveria. Mas, se você está pesquisando isto, ele já comeu.</p><p>Observe por um dia e esconda o pote.</p>'},
 receita:{u:'panelavelha.exemplo/brigadeiro',t:'Brigadeiro para dezenove pessoas',b:'<p>Quatro latas de leite condensado. Conte com cinco: uma sempre some antes.</p>'}});
HISTORICO.find(x=>/8 de junho/.test(x[0]))?.[1].push(['16:12','gato pode comer requeijão','gato']);HISTORICO.push(['Terça, 28 de maio',[['10:05','brigadeiro para 19 pessoas','receita']]],['Segunda, 13 de maio',[['12:44','como tirar tinta de caneta da calça','tinta']]]);
DONO.pesq='web';let pq='';const paginasV=()=>[...new Set([...HISTORICO.flatMap(x=>x[1].map(y=>y[2])),...(S.pistas.placa?['multas']:[])])];
const resW=()=>{const q=semAc(pq.trim()),nm=Object.fromEntries(HISTORICO.flatMap(x=>x[1].map(y=>[y[2],y[1]])));if(q.length<2)return'<p class="q bmp">Digite uma palavra ou um endereço.</p>';const w=q.split(/\s+/).filter(x=>x.length>2),l=paginasV().map(k=>{const p=PAGINAS[k],x=semAc([p.u,p.t,nm[k]||'',txtDe(typeof p.b==='function'?p.b():p.b)].join(' '));return[k,x.includes(q)?9:w.filter(y=>x.includes(y)).length]}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,8);
 return l.length?l.map(([k])=>`<button class="lin" data-a="ir:site:${k}"><span class="fav" style="background:${corDe(PAGINAS[k].u)}">${PAGINAS[k].u[0].toUpperCase()}</span><span class="mio"><b>${PAGINAS[k].t}</b><span>${PAGINAS[k].u}</span></span></button>`).join(''):`<p class="q bmp">Nenhuma página salva com “${esc(pq)}”. Sem internet neste aparelho, só abre o que a Lara já visitou.</p>`};
TELAS.pesq=()=>({h:cab('Pesquisar',{v:1})+`<div class="rol lweb" id="pqr">${resW()}</div><div class="bweb"><span>${LUPA}<input id="pqi" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" placeholder="Buscar ou digitar endereço" aria-label="Buscar ou digitar endereço" value="${esc(pq)}"></span></div>`,d:()=>{const i=$('#pqi');i.oninput=()=>{pq=i.value;$('#pqr').innerHTML=resW()};i.onkeydown=e=>{if(e.key==='Enter'){i.blur();$('#pqr .lin')?.click()}};i.focus()}});

/* ---------- 6. vídeos dela, na vertical, tremidos ---------- */
Object.assign(FOTOS,{
 vfesta:{t:'VID_0528',d:'Terça, 28 de maio, 20:17',leg:'0:14',hs:[],fx:'treme',src:()=>F('festa'),vid:[['(vozes, risada, alguém bate um copo)',2],['LARA: “Grava, grava! Dezenove velas, cabiam cinco!”',3],['LARA: “Faz um pedido. Não, não conta! Se contar não acontece.”',4],['BIA: “Lara, para de filmar e vem cantar!”',3]]},
 vjanela:{t:'VID_0609',d:'Sábado, 8 de junho, 03:21',leg:'0:18',hs:[],fx:'treme',src:()=>F('janela'),vid:[['(o quarto no escuro. a respiração dela)',2.6],['LARA: “São três e vinte. Ele voltou.”',3],['LARA: “O motor tá ligado. O farol, não. Ninguém desce nunca.”',4],['LARA: “Eu não tô inventando. Tá gravado. Eu não tô inventando.”',4]]}});
for(const k of['vfesta','vjanela','abre','ultimo','corredor']){const f=FOTOS[k];f.leg=seg2(f.vid.reduce((a,[x,d])=>a+(VOZ[textoVid(x)]?VOZ[textoVid(x)][1]+.7:Math.min(d,2.8)),0))}

/* ---------- 7. data, hora e lugar em cada foto ---------- */
const LUGAR={cafe:'Biblioteca da Unisc',carro:'Rua das Laranjeiras, 90',bia:'Praia do Farol',caio:'Farol de Serra Clara',nina:'Rua das Laranjeiras, 90',campus:'Unisc, laboratório do jornal',noite:'Rua do Porto, 31',espelho:'Casa da Bia, 2º andar',planilha:'Rua das Laranjeiras, 90',ingresso:'Rua das Laranjeiras, 90',skate:'Pista da orla',skate2:'Pista da orla',avo:'Cine Aurora, Rua do Porto',corredor:'Rua das Laranjeiras, 90',ultimo:'Ponto de ônibus da praça',abre:'Ponto de ônibus da praça',biblio:'Biblioteca da Unisc',festa:'Casa da Bia, térreo',janela:'Rua das Laranjeiras, 90',teto:'Rua das Acácias, 48',rua48:'Rua das Acácias, calçada em frente',vfesta:'Casa da Bia, térreo',vjanela:'Rua das Laranjeiras, 90'};
Object.assign(PISTAS,{rporto:{n:'IMG_2207, Rua do Porto',i:'📍',d:'Foto de terça, 20:05, tirada na Rua do Porto. A Lara saiu de casa naquela noite antes do ônibus.',c:2,x:1},quarto:{n:'IMG_2119, 19:42',i:'🕖',d:'A foto do espelho foi feita às 19:42, no segundo andar da casa da Bia. É o minuto em que o Bateria+ foi instalado.',c:3,x:1}});N_PISTAS=Object.keys(PISTAS).length;
{const i=HIST.amigos.findIndex(e=>/umas 21h/.test(e[2]||''));HIST.amigos.splice(i+1,0,['t','19:46','Bia|ela passou a terça inteira em casa, nem pôs o pé na rua']);const j=HIST.amigos.findIndex(e=>/200 cartazes/.test(e[2]||''));HIST.amigos.splice(j,0,['t','11:52','Téo|Alguém ficou com o celular dela na festa do dia 28?'],['t','11:55','Bia|eu n. fiquei na cozinha até a hora do parabéns, nem subi'])}
VERSOES.push({id:'bcasa',k:'bia',c:2,se:()=>tem('amigos'),f:'“ela passou a terça inteira em casa” (no grupo)',p:['rporto'],ok:'A foto IMG_2207 foi tirada às 20:05, na Rua do Porto. A Bia escondeu que ela saiu.'},{id:'bquarto',k:'bia',c:3,se:()=>tem('amigos'),f:'“fiquei na cozinha até a hora do parabéns, nem subi”',p:['quarto','reflexo'],ok:'Às 19:42 ela estava no segundo andar, atrás da Lara, no espelho. Foi o minuto em que o espião entrou no celular.'});
const _ftV=TELAS.foto;TELAS.foto=id=>{const f=_ftV(id),F0=FOTOS[id];if(!LUGAR[id]||!f.h||!f.h.includes('id="vis"'))return f;
 f.h=f.h.replace('<div class="visor',`<button class="finfo" data-a="finfo:${id}" aria-expanded="${TELAS._fi===id}"><span>📍 ${LUGAR[id]}<i>ⓘ</i></span>${TELAS._fi===id?`<b>${esc(F0.d.replace(/ · .*/,''))}</b><small>${/Captura/.test(F0.t)?'Captura de tela':id==='rua48'?'Recebida por Bateria+':id==='teto'?'Câmera frontal':'Celular de Lara · f/1.8 · '+(F0.vid?'1080p vertical':'12 MP')}</small>`:''}</button><div class="visor`);return f};
A.finfo=id=>{TELAS._fi=TELAS._fi===id?null:id;SOM.tec();if(TELAS._fi&&id==='noite'&&S.cap>=2)darPista('rporto');if(TELAS._fi&&id==='espelho'&&S.cap===3)darPista('quarto');render()};

/* ---------- 8. a inutilidade necessária ---------- */
EMAILS.push({id:'c_racao',de:'PetJá Entregas',end:'pedidos@petja.exemplo',h:'10 de jun',as:'Seu pedido saiu para entrega',b:'<p>Ração Gatos Castrados 3 kg, 1 unidade.</p><p>O entregador não encontrou ninguém. Nova tentativa amanhã.</p>'},
 {id:'c_luz',de:'Energia Serra Clara',end:'conta@energiasc.exemplo',h:'5 de jun',as:'Sua conta chegou: R$ 61,40',b:'<p>Vencimento: 14 de junho.</p><p>Obrigado por pagar em dia, mesmo quando não paga.</p>'},
 {id:'c_quiz',de:'Rede Salão',end:'oi@redesalao.exemplo',h:'1 de jun',as:'Faz tempo que você não corta a franja',b:'<p>Lara, sentimos a sua falta. A sua franja também.</p>'},
 {id:'c_sp1',spam:1,de:'Dr. Horóscopo',end:'astros@dr.exemplo',h:'7 de jun',as:'Mercúrio quer falar com VOCÊ',b:'<p>Libra: evite decisões, elevadores e gente de Libra.</p>'},
 {id:'c_sp2',spam:1,de:'Príncipe Adewale',end:'herdeiro@reino.exemplo',h:'3 de jun',as:'herança de US$ 9 milhões (urgente) (sério)',b:'<p>Prezada Lara, tentei a sua vizinha, mas ela foi grossa.</p>'});
for(const k of['c_racao','c_luz','c_quiz'])MAILC[k]=1;
NOTAS.push({id:'c_merc',t:'mercado',h:'sáb, 8 de jun',b:'arroz\nração da nina (a cara, ela percebe)\nmiojo x4\nsabonete\npilha pro gravador\nalguma fruta pra mãe parar de perguntar'},{id:'c_wifi',t:'wifi da biblioteca',h:'ter, 12 de mar',b:'rede: UNISC_ALUNO\nsenha: silencio123\n\n(só pega na mesa do canto)'});
EVENTOS.push([6,3,'08:00','redação 2','levar o texto impresso'],[6,5,'08:00','ética no jornalismo','seminário'],[6,6,'13:00','turno na xerox','até 18h'],[6,8,'10:00','faxina','(mentira)'],[6,11,'08:00','ética no jornalismo','prova'],[6,12,'08:00','redação 2',''],[6,13,'13:00','turno na xerox','até 18h'],[6,14,'13:00','turno na xerox','até 18h'],[6,20,'09:00','dentista','remarcar de novo'],[5,13,'08:00','redação 2',''],[5,20,'13:00','turno na xerox','até 18h'],[5,30,'19:30','cineclube, sala 4','levar pipoca escondida']);
Object.assign(CONTATOS,{ze:{n:'Zé da Xerox',full:'José Augusto',av:'ze'},eng:{n:'(84) 99120-3345',full:'número não salvo',av:'eng'}});AV.ze=iniA('Z','#2f6a7d');AV.eng=iniA('?','#55585f');CHATS2.push('ze','eng');VEJO.eng=()=>!!S.chats.eng?.log.length;
HIST.eng=[];HIST.ze=[['d','quinta, 30 de maio'],['t','13:20','a impressora engoliu a apostila de anatomia'],['m','13:21','qual parte'],['t','13:21','o fígado'],['m','13:22','KKKKKK zé'],['t','13:22','o cara levou sem. falou que ia passar mesmo assim'],['d','segunda, 10 de junho'],['t','17:58','cê esqueceu seu guarda chuva aqui'],['m','18:03','não é um guarda-chuva, é o Osvaldo 2'],['t','18:04','o Osvaldo 2 tá pingando no papel A3'],['ts','18:04','☂️','firme e forte']];
Object.assign(CENAS,{
eng1:{k:'eng',q:()=>S.cap===1.5,dl:70,m:['boa noite é da dona marli dos salgado??','quero 100 coxinha pra sabado','da pra fazer metade sem frango'],c:[
 {t:'Número errado, moço.',r:['ata','mas vc faz coxinha?']},{t:'Coxinha sem frango é o quê?',r:['é a massa','meu genro é vegetariano','deus me ajude']},{t:'(Não responder)',mudo:1,r:['vou por 100 no caderno']}]},
ze1:{k:'ze',q:()=>S.cap===2,dl:95,m:['ô lara','o Osvaldo 2 caiu atrás da máquina','eu tentei pegar com a régua e agora perdi a régua'],c:[
 {t:'Aqui não é a Lara. Achei o celular dela.',r:['ah','eu vi o cartaz. achei que tinha outra lara','vou guardar o guarda chuva dela então. seco.']},{t:'Tenta com o rodo.',r:['GÊNIO','…','agora perdi o rodo']}]}});
const comum=(ic,t,x,r)=>()=>aviso(ic,t,x,r);
EVS.push(['c_pix',58,()=>S.cap===1&&S.feitas.bia1,comum('🏦','Banco Meridiano','Pix recebido: R$ 12,50 de Téo Anjos. “lanche de quinta”')],
 ['c_alarme',7,()=>S.cap===2,comum('⏰','Alarme perdido, 06:00','levantar (agora é sério)',['relogio'])],
 ['c_racao',85,()=>S.cap===2,comum('📦','PetJá Entregas','Ração da Nina: terceira tentativa sem ninguém em casa.',['email',['mail','c_racao']])],
 ['c_meme',120,()=>S.cap===2,()=>{const c=chat('ru');botar('ru',['t',hora(),'Caio|achei isso no meu rolo']);botar('ru',['ts',hora(),'🐔','a galinha do RU, 2023'])}],
 ['c_atual',50,()=>S.cap===2.5,comum('⚙️','Atualização do sistema','Será instalada hoje à noite, se você deixar. Você nunca deixa.')],
 ['c_mem',75,()=>S.cap===3,comum('🖼️','Fotos','Uma lembrança de 28 de maio: “dezenove velas”.',['galeria',['foto','vfesta']])]);

/* ---------- 9. música, relógio ---------- */
[['Chuva no vidro','Os Vizinhos de Cima'],['Trinta anos parado','Projetor'],['Farol apagado','Caio Rivera (demo)'],['Rebobinar','Antônio e a Lanterna']].forEach((x,i)=>{FAIXAS[i][0]=x[0];FAIXAS[i][1]=x[1]});FAIXAS.push(['Não vai hoje','Beira do Porto','linear-gradient(150deg,#c99a2e,#3a240a)',.94]);
const _muV=TELAS.musica;TELAS.musica=()=>{const t=S&&S.cap===3;if(!t&&cfg.faixa===4){cfg.faixa=0;setTom()}let h=_muV();if(!t)return h.replace(/<button class="lin" data-a="faixa:4">[\s\S]*?<\/button>/,'').replace('data-a="faixa:4" aria-label="Anterior"','data-a="faixa:3" aria-label="Anterior"').replace('data-a="faixa:4" aria-label="Próxima"','data-a="faixa:0" aria-label="Próxima"');
 return h.replace(/<\/div>$/,'<div class="avs">Playlist compartilhada com a Bia. “Não vai hoje” foi adicionada por ela na terça, às 22:35. É a única música que ela pôs aqui em dois anos.</div></div>')};
let CR={on:0,t:0,i:0};const crT=()=>CR.t+(CR.on?Date.now()-CR.i:0),crF=()=>{const t=crT();return String(t/60000|0).padStart(2,'0')+':'+String((t/1000|0)%60).padStart(2,'0')+','+String((t/10|0)%100).padStart(2,'0')};
const _reV=TELAS.relogio;TELAS.relogio=()=>_reV().replace(/<\/div>$/,`<h3 class="sec">Cronômetro</h3><div class="cron"><b id="cron">${crF()}</b><button class="btn" data-a="cron:z">Zerar</button><button class="btn ch" data-a="cron:l">${CR.on?'Parar':'Iniciar'}</button></div></div>`);
A.cron=k=>{SOM.tec();if(k==='z')CR={on:0,t:0,i:0};else if(CR.on){CR.t=crT();CR.on=0}else{CR.on=1;CR.i=Date.now()}render()};setInterval(()=>{const e=CR.on&&$('#cron');if(e)e.textContent=crF()},60);
