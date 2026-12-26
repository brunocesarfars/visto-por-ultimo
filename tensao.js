/* ============ TENSÃO: ameaças diretas, decisões com relógio e a verdade no fim ============ */
/* cena de pressão: alguém fala, você decide antes do tempo acabar. Com “Tremores e sustos” desligado, não há relógio */
let PR=null;
function pressao(o){pararVid();$('#nots').innerHTML='';$('#ilha').className='';$('#ilha').innerHTML='';silencio=1;musica();PR={o,n:0};
 const cab0=`${o.im?`<div class="fnd" style="background-image:url('${F(o.im)}')"></div>`:''}<p class="dt">${o.sub||''}</p><h2>${o.t}</h2>`;
 const abre=()=>{if(PR?.o!==o)return;clearInterval(PR.tq);over(`<div class="tl amea ${o.cls||''}" data-a="pravante">${cab0}<div class="af" id="af"></div><div class="ops" id="ao"></div><i class="rlg" id="rl" hidden><b></b></i></div>`);o.falas.forEach(x=>VOZ[x]&&buscar(x));diz(o.falas,()=>opc(o))};
 if(o.toca){over(`<div class="tl amea toca ${o.cls||''}">${cab0}<div class="af"></div><div class="ops"><button class="btn ch" data-a="pratende">${o.toca}</button></div></div>`);const r=()=>{o.som?o.som():SOM.toca();vibrar([300,200,300])};r();PR.tq=setInterval(()=>{if(!PR||PR.o!==o)return;r()},2300);PR.abre=abre}else{SOM.fim();vibrar([80,60,240]);abre()}}
A.pratende=()=>{const f=PR&&PR.abre;if(f){PR.abre=null;f()}};
function diz(l,fim){let i=0;const p=PR,vai=()=>{if(PR!==p)return;clearTimeout(p.tt);calar();if(i>=l.length){p.vai=null;return fim()}const x=l[i++],af=$('#af');if(!af)return;const e=document.createElement('p'),v=x.startsWith('V: ');e.className=v?'v':x[0]==='('?'i':'';e.textContent=v?x.slice(3):x;af.append(e);while(af.children.length>5)af.firstChild.remove();const d=VOZ[x]?falar(x,1):0;if(!d)SOM.msg();p.tt=setTimeout(vai,d?d*1000+320:sig(700+x.length*40,1300,3800))};p.vai=vai;p.t0=Date.now();vai()}
A.pravante=()=>{if(PR&&PR.vai&&Date.now()-(PR.t0||0)>400){PR.t0=Date.now();PR.vai()}};
function opc(o){const b=$('#ao');if(!b)return;b.innerHTML=o.ops.map((x,i)=>`<button class="btn" data-a="press:${i}">${esc(x[0])}${x[2]?`<small>${esc(x[2])}</small>`:''}</button>`).join('');
 if(!o.seg||cfg.calmo)return;const r=$('#rl'),t=r.firstChild;r.hidden=false;let q=o.seg*10;PR.rl=setInterval(()=>{if(document.hidden)return;q--;t.style.width=q/o.seg*10+'%';r.dataset.s=Math.ceil(q/10)+' s';if(q%10===0)bip(q<50?92:70,.09,'sine',.22,fxg,0,46);if(q<=0)A.press('x')},100)}
A.press=i=>{if(!PR)return;const o=PR.o;clearInterval(PR.rl);$('#rl')&&($('#rl').hidden=true);const z=i==='x',e=z?o.fimT:o.ops[+i];if(!e)return;S.escolhas++;$('#ao').innerHTML='';SOM.env();
 const id=z?e[0]:e[1],l=z?e[1]:[...(e[0][0]==='('||o.cls==='itf'?[]:['V: '+e[0]]),...(e[3]||[])];o.ao&&o.ao(id);salvar();const dp=z&&o.depT||o.dep||[];[...l,...dp].forEach(x=>VOZ[x]&&buscar(x));diz([...l,...dp],()=>{const f=o.fim;PR=null;silencio=0;if(f)return f(id);fecharOver();musica();if(V.length)render();else home()})};

/* ---------- 1. a primeira ligação, antes de desbloquear ---------- */
function primeiraLigacao(fim){pressao({t:'Número oculto',sub:'chamada recebida',toca:'Atender',im:'achado',seg:12,
 falas:['Não desliga.','Eu estou vendo o seu rosto pela câmera.','Esse aparelho não é seu. Põe de volta embaixo do banco e vai para casa.'],
 ops:[['Quem é você?','quem','',['Alguém que procurou esse celular por três dias.']],['Cadê a dona dele?','dona','',['Ela assinou um papel. Depois quis voltar atrás.']],['(Cobrir a câmera com o dedo)','cobriu','',['Tarde demais. Já tirei a foto.']]],
 fimT:['mudo',['Está com medo. Bom. É assim que se começa.']],dep:['Se você desbloquear, eu vou saber. E aí a conversa muda.','(a ligação cai)'],ao:id=>{S.fl.oc0=id},fim})}

/* ---------- 2. a ordem: a mãe dela como refém da conversa ---------- */
function ordem(){pressao({t:'Número oculto',sub:'ligação sem toque · o alto-falante abriu sozinho',im:'av_mae',seg:20,
 falas:['Você está falando com a mãe dela. Que bonito.','Escreve o que eu mandar: estou bem, mãe, não me procura.','Eu estou na rua dela. Você tem vinte segundos.'],
 ops:[['Escrever o que ele mandou','obedeceu','A mãe recebe uma mentira com o nome da filha.',['Isso. Viu como é fácil?']],['Não. Ela não merece isso.','recusou','Ele passa na porta dela.',['Então ela vai me ver passar.']],['Avisar a mãe para trancar a porta','avisou','Ele ouve tudo o que você faz.',['Você gosta dela. Vou anotar.']]],
 fimT:['calou',['Acabou o tempo. Então ela vai me ver passar.']],
 ao:id=>{S.fl.ordem=id;const v=id==='obedeceu'?'Estou bem, mãe. Não me procura.':id==='avisou'?'Dona Célia, tranca a porta agora. Depois eu explico.':'';if(v){botar('mae',['v',hora(),v]);if(id==='obedeceu')S.conf.mae=Math.max(LIM_BLOQ+1,S.conf.mae-8)}}})}

/* ---------- 3. o interfone, no fim do primeiro capítulo ---------- */
const somItf=()=>{bip(196,.9,'square',.05);bip(198,.9,'sawtooth',.05);ruido(.9,1500,.25)};
function interfone(dep){pressao({t:'Interfone',sub:'Rua das Acácias, 48',toca:'Tirar do gancho',som:somItf,cls:'itf',seg:14,
 falas:['Boa noite. Entrega para quem achou um celular.','Eu só preciso do andar.'],
 ops:[['Não pedi nada. Deve ser engano.','negou','',['Engano. Claro.','Eu conheço essa voz. Boa noite.','(ele não vai embora. o portão range.)']],['Quinto andar.','mentiu','Você mora no terceiro.',['Quinto. Obrigado pela gentileza.','(o portão abre. passos sobem a escada, passam pela sua porta e continuam.)']],['(Apagar a luz e não responder)','luz','',['Obrigado. Uma janela acabou de apagar.','(o interfone desliga)']]],
 fimT:['calou',['Tudo bem. Eu aperto todos.','(os interfones do prédio tocam, um por um. alguém abre o portão.)']],
 ao:id=>{S.fl.interf=id;S.fl.ev_interf=1},fim:()=>{fecharOver();musica();if(dep)return dep();if(V.length)render();else home()}})}
EVS.push(['ordem',9,()=>S.cap===1&&S.ded.q1&&S.feitas.mae1&&!S.fl.ordem,ordem],['interf',9,()=>S.cap===1&&S.ded.q3&&!S.fl.interf,()=>interfone()]);
const _fdA=A.fimdia;A.fimdia=()=>{if(!ocup&&S.cap===1&&!S.fl.interf)return interfone(()=>_fdA());_fdA()};

/* ---------- 4. o Renan, sem máscara (último capítulo) ---------- */
PISTAS.confissao={n:'A ligação do Renan',i:'📞',d:'Ele contou como o golpe funciona: usou os dados da Lara no empréstimo, abatia a dívida da Bia por indicação e foi esperar a Lara na rodoviária.',c:3,x:1};
PISTAS.lacre={n:'Portas lacradas',i:'⛓️',d:'O Cine Aurora foi lacrado por fora na quarta, às 6h. Olharam o prédio só da calçada.',c:3,x:1};N_PISTAS=Object.keys(PISTAS).length;
EXTRAS.push({id:'x4',c:3,q:'Quem armou tudo contra a Lara?',p:[['confissao','emprestimo'],['confissao','planilha'],['confissao','reflexo'],['confissao','carro'],['confissao','vaga']],r:'O Renan. Ele fez o empréstimo no nome dela e ficou com o dinheiro. A Bia, presa na mesma dívida, indicou a Lara, instalou o espião e contou o horário do ônibus.'},
 {id:'x5',c:3,q:'Por que ela não consegue sair do cinema?',p:[['lacre','batidas'],['lacre','arquivo'],['lacre','ingresso'],['lacre','mudas']],r:'Ela entrou na terça à noite, com a chave do avô, para se esconder do Renan. Na quarta, às seis, os operários lacraram as portas por fora. Ninguém sabia que havia alguém lá dentro.'});
function renan(v2){pressao({t:'Renan Vidal',sub:'o número oculto agora tem nome',im:'carro',toca:'Atender',seg:20,
 falas:v2?['De novo. Agora você responde.']:['Chegou na linha doze. Meu nome é Renan Vidal. A voz é a mesma desde sexta.','A Lara precisava de dinheiro. Mandou documento, selfie e assinatura. Eu peguei oito mil e quatrocentos no nome dela.','O dinheiro ficou comigo. A dívida ficou com ela.','Com a Bia foi igual. Só que a Bia pagava trazendo gente.'],
 ops:[['E a rodoviária?','rodo','',['Já chego lá.']],['Onde está a Lara?','onde','',['Se eu soubesse, eu não estava falando com você.']],['Eu estou gravando isso.','gravou','',['Grava. Amanhã eu subo até o terceiro andar e a gente ouve junto.']]],
 fimT:v2?['mudo',['Duas chances. Você ficou quieto nas duas. A Lara também ficava.']]:['perdeu',['Perdeu a fala. Eu ligo de novo em um minuto.','(a ligação cai)']],depT:v2?null:[],
 dep:['Na terça ela ia entregar tudo a uma promotora. A Bia me contou a hora e a plataforma.','Eu fui esperar. Ela viu o carro e sumiu.','Quando ela aparecer, eu chego primeiro. Boa noite, linha doze.','(a ligação cai)'],
 ao:id=>{S.fl.renanLig=id},fim:()=>{fecharOver();musica();if(S.fl.renanLig!=='perdeu')darPista('confissao');if(V.length)render();else home()}})}
EVS.push(['renan',7,()=>S.cap===3&&S.ded.q8&&tem('linha12')&&!S.fl.vendeu,renan]);
const _stT=TELAS.site;TELAS.site=id=>{if(id==='cine'&&S.cap===3)darPista('lacre');return _stT(id)};

/* ---------- mensagens do número oculto ---------- */
Object.assign(CENAS,{
oc_a:{k:'oculto',q:()=>S.cap===1&&S.feitas.bia1&&S.fl.oc0,dl:18,m:['eu pedi para devolver.','agora você está conversando com os amigos dela.','eu leio junto com você.'],c:[
 {t:'O que vocês fizeram com a Lara?',r:['nada.','ainda.','eu já sei o prédio. só falta o andar.']},
 {t:'Já chamei a polícia.',r:['chamou nada. eu saberia.','eu já sei o prédio. só falta o andar.']},
 {t:'Você não me assusta.',r:['a sua mão tremeu na câmera.','eu já sei o prédio. só falta o andar.']}]},
oc_b:{k:'oculto',q:()=>S.cap===1&&S.fl.oc0&&tem('passagem')&&S.feitas.oc_a,dl:7,m:['parou no e-mail da passagem.','ela também achou que dava tempo.']},
mae_o1:{k:'mae',q:()=>S.fl.ordem==='obedeceu',dl:4,m:['Quem é você de verdade?','A Lara nunca escreveu “estou”. Ela escreve “tô”.','Tem alguém mandando você escrever isso?'],c:[
 {t:'Tem. E ele lê esta conversa.',cf:14,r:['Entendi.','Então que ele leia: eu estou com a porta trancada e o telefone na mão.']},
 {t:'Me desculpa.',cf:2,r:['Por três segundos eu achei que era ela.','Não faz mais isso comigo.']}]},
mae_o2:{k:'mae',q:()=>['recusou','calou'].includes(S.fl.ordem),dl:8,m:['Passou um carro aqui na frente. Devagar, de farol apagado.','Parou. Ficou um tempo. Foi embora.','Isso era para mim ou era para você?'],c:[
 {t:'Era para mim. Tranca a porta.',cf:10,r:['Já tranquei.','Eu criei uma filha sozinha. Não é um farol que vai me fazer parar.']},
 {t:'Não sei. Me desculpa.',cf:4,r:['Sabe, sim.','Mas obrigada por tentar não me assustar.']}]},
mae_o3:{k:'mae',q:()=>S.fl.ordem==='avisou',dl:5,m:['Tranquei tudo. Apaguei a sala.','Passou um carro bem devagar. Eu fiquei no chão da cozinha, com a Nina no colo.','A luz da varanda eu não apago.'],cfAuto:8},
oc_c:{k:'oculto',q:()=>S.cap===1.5&&S.fl.ev_camera,dl:10,m:['bonito, o seu teto.','põe o celular mais perto. eu gosto de ouvir você dormir.'],c:[
 {t:'O que você quer de mim?',r:['que você pare de ler.','ela também não parou.']},
 {t:'(Virar o celular para baixo)',mudo:1,r:['agora eu só ouço.','tudo bem. ouvir conta mais.']}]},
oc_d:{k:'oculto',q:()=>S.cap===2&&S.fl.interf&&nPistas(2)>=2,dl:34,get m(){const i=S&&S.fl.interf;return i==='mentiu'?['a senhora do quinto andar mandou lembranças.','ela demorou para entender que não era com ela.']:i==='luz'?['terceiro andar. segunda janela.','você apagou a luz e me contou o endereço.']:['você fala baixo quando mente.','da próxima vez eu não toco. eu subo.']},c:[
 {t:'Ninguém aqui tem nada a ver com isso.',r:['agora tem.','foi você que pôs todo mundo na conversa.']},
 {t:'Por que vocês têm tanto medo de um celular?',rk:0,r:['…','cuidado com essa inteligência. a outra também tinha.']}]},
oc_e:{k:'oculto',q:()=>S.cap===2.5&&S.fl.oc0&&nPistas(2.5)>=1,dl:20,m:['segunda-feira, nove horas.','engraçado. todo mundo que eu conheço começa numa segunda.']}
});
/* quem leva muito tempo sem resposta cobra (uma vez por conversa) */
const COBRA={bia:['vc leu','to vendo q vc leu'],caio:['blz. visualizou e sumiu'],teo:['Eu vejo quando você lê.'],desc:['demorou demais. eu vou contar até dez.'],mae:['Você ainda está aí?'],taina:['oi?']};
const _evt=eventos;eventos=function(){_evt();if(ocup||S.aviao)return;for(const k in COBRA){const c=S.chats[k],u=c&&c.cur;if(!u||u.f!=='esc'||vendo(k)){continue}S.nag=S.nag||{};if(S.nag[u.id]===-1)continue;S.nag[u.id]=(S.nag[u.id]||0)+1;if(S.nag[u.id]>=55){S.nag[u.id]=-1;COBRA[k].forEach(x=>c.log.length&&botar(k,['t',hora(),x]))}}};

/* a noite seguinte lembra o que você respondeu no interfone */
{const x=TROCA[1.5].x;TROCA[1.5].x=()=>[...({mentiu:['No quinto andar, alguém bateu numa porta por onze minutos. Era a da dona Iracema, que tem 74 anos. Você ouviu tudo. Você não abriu.'],luz:['Você ficou no escuro, encostado na parede. Lá embaixo, uma lanterna contou as janelas. Parou na sua.'],negou:['Os passos subiram até o segundo andar e desceram. De manhã, havia um pirulito no degrau.'],calou:['Alguém subiu a escada tocando em cada porta com a ponta dos dedos. Na sua, demorou.']}[S.fl.interf]||[]),...x()]}

/* ---------- a verdade, contada por ela ---------- */
const VERDADE=[
 ['bia','“Em março eu perdi a bolsa. Não contei para ninguém. Eu precisava de dinheiro, e a Bia me indicou um emprego.”'],
 ['av_lara','“O emprego não existia. O Renan usou os meus documentos para pegar oito mil e quatrocentos no meu nome. O dinheiro ficou com ele. A dívida ficou comigo.”'],
 ['espelho','“A Bia tinha caído antes de mim. Devia dezesseis mil. A cada amigo que ela indicava, ele abatia um pedaço. Foi ela que pôs o espião no meu celular.”'],
 ['carro','“Eu juntei as provas para entregar à promotora. A Bia contou a ele a hora do ônibus. Ele foi me esperar na rodoviária, para tomar tudo.”'],
 ['noite','“Eu vi o carro antes de ele me ver. Deixei o celular longe de mim, para ele seguir o sinal errado, e fui a pé para o cinema do meu avô. Eu tinha a chave.”'],
 ['cabine','“Subi para a cabine e esperei amanhecer. Às seis da manhã, lacraram as portas por fora, para a demolição. Ninguém me trancou por maldade. Ninguém olhou.”'],
 ['ingresso','“O telefone da cabine ainda chamava, mas ninguém ouvia a minha voz. Então eu batia.”']];
const painelV=()=>[{t:'O que aconteceu',s:'contado pela Lara'},...VERDADE.map(([im,x])=>({im,x,vz:x}))];
{const f=FINAIS.completa.tx;FINAIS.completa.tx=()=>{const t=f(),i=t.findIndex(x=>typeof x==='string'&&x.startsWith('A mãe dela atende'));t.splice(i+1,0,...painelV());return t};
 const g=FINAIS.secreto.tx;FINAIS.secreto.tx=()=>{const t=g(),i=t.findIndex(x=>x&&x.im==='visita');t.splice(i+1,0,...painelV());return t}}
const _cin=cinema;cinema=function(ts,fim){_cin(ts,fim);const m=cinema.p,vz=()=>{const p=$('#over .cimg .lt p');if(!p)return;const x=ts.find(t=>t.vz&&t.x===p.textContent);if(x)falar(x.vz)};if(!m)return;const lig=()=>{const a=cinema.p;if(!a)return;const b=()=>{a();if(cinema.p===a)cinema.p=b;vz()};cinema.p=b};if(ts.some(t=>t.vz)){ts.forEach(t=>t.vz&&VOZ[t.vz]&&buscar(t.vz));lig();vz()}};
const RESUMO=[['Por que ela queria o emprego?','Perdeu a bolsa em março, por dois décimos, e escondeu da mãe.'],
 ['Que empréstimo era aquele?','A vaga da Vértice era falsa. O Renan Vidal usou o documento, a selfie e a assinatura da Lara para pegar R$ 8.400 no nome dela. O dinheiro ficou com ele. A dívida ficou com ela.'],
 ['Quem armou contra ela?','O Renan comandava. A Bia, melhor amiga, tinha caído no mesmo golpe e devia R$ 16.000. Para abater a dívida, indicou a Lara e outros alunos, instalou o espião no celular e contou o horário do ônibus.'],
 ['O que houve na terça?','A Lara ia levar as provas à promotora. Viu o carro do Renan na rodoviária, deixou o celular no seu banco para enganar o sinal e fugiu a pé.'],
 ['Por que ela ficou presa no cinema?','Ela se escondeu na cabine, com a chave do avô. Na quarta, às seis, os operários lacraram as portas por fora para a demolição, sem olhar lá dentro.'],
 ['Por que as ligações eram mudas?','O telefone da cabine chamava, mas não levava a voz. Ela só conseguia bater.'],
 ['E por que você?','A Lara achou o seu currículo e pôs você na lista sem saber do golpe. Você era a linha 12. Ela deixou o celular ali para avisar.']];
A.entenda=()=>{$('.finst')?.remove();const e=document.createElement('div');e.className='finst entd';e.innerHTML=`<div><h2>O que aconteceu com a Lara</h2>${RESUMO.map(r=>`<h3>${r[0]}</h3><p>${r[1]}</p>`).join('')}<button class="btn ch" data-a="fechainst">Fechar</button></div>`;$('#cel').append(e)};
