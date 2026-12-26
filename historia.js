/* ============ HISTÓRIA EXPANDIDA: capítulos 2 e 4, camadas e consequências ============ */
const CAPS=[1,1.5,2,2.5,3], capN=c=>CAPS.indexOf(c)+1, proxCap=c=>CAPS[CAPS.indexOf(c)+1];
const NOMECAP={1:'O banco',1.5:'Quem é ela',2:'Plataforma 7',2.5:'Doze linhas',3:'Girassol'};
const INICIO={1:[19*60+4,11],1.5:[23*60+38,34],2:[9*60+12,71],2.5:[23*60+16,46],3:[16*60+38,58]}, DIAN={1:0,1.5:0,2:1,2.5:1,3:2};

/* ---------- contatos novos ---------- */
Object.assign(CONTATOS,{
 ru:{n:'RU às 12h 🍛',full:'Bia, Caio, Téo e Lara',av:'ru',g:1},
 vit:{n:'Devolve meu nome',full:'grupo · 11 pessoas',av:'vit',g:1},
 xerox:{n:'Xerox da Neide',full:'Neide Prates',av:'xerox',mudo:1},
 pai:{n:'Pai (?)',full:'Rogério Menezes',av:'pai',mudo:1},
 sandra:{n:'Prof. Sandra',full:'Sandra Queiroz',av:'sandra',mudo:1},
 taina:{n:'Tainá B.',full:'Tainá Barros',av:'taina',mudo:1},
 oculto:{n:'Número oculto',full:'sem identificação',av:'desc',mudo:1}
});
const CHATS2=['oculto','ru','xerox','sandra','pai','vit','taina'];
const VEJO={xerox:()=>S.cap>=1.5,sandra:()=>S.cap>=1.5,pai:()=>S.cap>=1.5,oculto:()=>!!S.chats.oculto?.log.length,vit:()=>S.cap>=1.5,taina:()=>S.cap>=2.5||!!S.chats.taina?.log.length};
const chatsV=()=>[...CHATS,...CHATS2.filter(k=>!VEJO[k]||VEJO[k]())];

Object.assign(HIST,{
oculto:[],
ru:[['d','segunda, 4 de março'],['t','11:48','Bia|gente criei o grupo oficial do almoço'],['t','11:48','Bia|regra 1: ngm almoça sozinho'],['t','11:50','Caio|regra 2: a lara paga a sobremesa'],['m','11:51','regra 3: o caio sai do grupo'],['t','11:58','Téo|Boa tarde. Qual é a finalidade deste grupo?'],['t','11:58','Bia|téo vc é maravilhoso'],
 ['d','terça, 12 de março'],['t','15:20','Bia|tirei foto da lara rindo na biblioteca. momento histórico'],['m','15:21','APAGA'],['t','15:21','Bia|nunca. vou usar no seu casamento'],['m','15:24','eu nem sabia que eu ria desse jeito'],['t','15:31','Caio|ri sim'],['t','15:32','Téo|Cardápio de amanhã: estrogonofe.'],
 ['d','quarta, 17 de abril'],['m','10:04','ARRUMEI EMPREGO'],['m','10:04','remoto, meio período, 2.900. vou chorar no meio da xerox'],['t','10:05','Bia|AAAAA mereceeee 🌻'],['t','10:09','Caio|boa. faz oq?'],['m','10:10','atendimento. nem entrevista teve kkkk'],['t','10:12','Téo|Nem entrevista?'],['m','10:12','fui indicada né. sou chique'],['t','10:31','Bia|🥲🌻'],
 ['d','segunda, 13 de maio'],['s','22:10','Caio saiu do grupo'],['t','22:14','Bia|deixa ele'],['t','22:15','Bia|regra 1 continua valendo'],
 ['d','terça, 28 de maio'],['t','09:00','Bia|É HOJE. 19h. quem faltar é fake'],['m','09:12','levo o brigadeiro e a câmera do téo'],['t','09:14','Téo|Emprestei com nota promissória.'],
 ['d','quarta, 29 de maio'],['t','08:20','Bia|lara vc esqueceu o celular aqui kkkk'],['m','08:55','nossa, nem senti falta. tô no computador da xerox'],['t','08:56','Bia|deixei carregando pra vc'],
 ['d','domingo, 9 de junho'],['m','10:40','dormi na bia igual pedra. acordei com cobertor até o nariz'],['t','10:44','Bia|vc chuta tudo de madrugada, alguém tem q cuidar 🌻'],['t','10:58','Téo|Bom dia.'],
 ['d','quarta, 12 de junho'],['t','13:02','Téo|Alguém viu a Lara hoje?'],['t','13:40','Bia|deve ter perdido a hora'],['d','quinta, 13 de junho'],['t','08:01','Bia|gente a mãe dela me ligou'],['t','08:03','Téo|Ela não faltaria sem avisar.'],['t','08:03','Bia|eu sei'],['t','08:19','Bia|eu sei.']],
xerox:[['d','segunda, 1 de abril'],['t','07:10','Menina, a máquina 2 engoliu o TCC do moço de novo.'],['m','07:12','tô chegando dona neide'],['t','07:12','Traz pão.'],
 ['d','quarta, 17 de abril'],['m','17:52','dona neide, alguém esqueceu um currículo na máquina 1'],['t','17:55','Guarda na gaveta. Sempre voltam.'],['m','17:56','tá escrito “aceito qualquer horário”. sublinhado duas vezes'],['t','17:58','Coitado.'],['m','18:01','mora aqui do lado, na acácias. vou deixar por baixo da porta e já passo uma vaga boa que eu conheço'],['t','18:04','Você é boa demais, menina. Isso ainda te mete em encrenca.'],['m','18:04','🌙'],
 ['d','sexta, 17 de maio'],['m','19:30','dona neide, preciso de mais horas em junho. todas que tiver'],['t','19:41','Aconteceu alguma coisa?'],['m','19:42','só conta mesmo'],['t','19:42','Só conta não faz ninguém comer pão em pé, Lara.'],
 ['d','sexta, 7 de junho'],['t','12:15','Veio um rapaz perguntar os seus horários. Educado. Camisa passada.'],['m','12:16','o que a senhora falou??'],['t','12:18','Que você estava de férias. Eu não nasci ontem.'],['m','12:18','te amo'],['t','12:25','Ele deixou um pirulito no balcão. Achei esquisito um homem daquele com pirulito.'],
 ['d','quinta, 13 de junho'],['t','07:02','A sua caneca está aqui. Não vou lavar.']],
pai:[['d','17 de agosto de 2021'],['t','21:14','Parabéns, filha. 16 anos, né'],['m','21:20','17'],['t','21:21','Isso. 17.'],['d','17 de agosto de 2023'],['t','23:50','Parabéns, filha.'],['m','23:58','obrigada'],
 ['d','domingo, 2 de junho'],['t','16:33','Hoje faz um ano do seu Antônio. Ele foi bom comigo.'],['m','16:50','ele perguntou de você até o fim'],['t','17:41','Eu não soube o que dizer.'],['m','17:42','era só ter vindo']],
sandra:[['d','terça, 4 de junho'],['t','15:10','Lara, respondi por e-mail. Cuidado com essa.'],['m','15:12','cuidado com a pauta ou com a vértice?'],['t','15:40','Com as duas.'],
 ['d','quarta, 5 de junho'],['m','09:20','prof a senhora me encaminhou um negócio por engano?'],['t','09:22','Não foi engano. Lê quando estiver sentada.'],['m','09:47','…'],['m','09:47','a senhora sabia?'],['t','11:05','Depois da aula a gente conversa.'],
 ['d','terça, 11 de junho'],['t','18:02','Você faltou à nossa conversa. Três vezes.']],
vit:[['d','terça, 21 de maio'],['s','20:11','Marcos criou o grupo'],['t','20:12','Marcos|se vc caiu na vértice, entra. quanto mais gente melhor'],['t','20:15','Marcos|eu: 9.800'],['t','20:19','Duda|6.900. minha mãe acha que eu comprei uma moto'],['t','20:21','Lívia|7.600'],['t','20:40','Rafa|11 mil. parei de abrir a caixa de correio'],['t','23:55','Tainá|12.'],['t','23:55','Tainá|mil.'],
 ['d','quarta, 5 de junho'],['s','19:02','Lara entrou pelo link'],['m','19:03','oi. 8.400. também sou do jornal da faculdade. quero ajudar'],['t','19:05','Duda|até que enfim alguém'],['t','19:06','Marcos|menezes?'],['m','19:06','isso. por quê?'],['t','19:09','Marcos|nada não'],
 ['d','segunda, 10 de junho'],['t','21:30','Marcos|gente. olhem isso.'],['t','21:30','Marcos|o link que me mandaram tem a foto dela. da LARA'],['t','21:32','Lívia|é ela mesmo. rindo numa biblioteca'],['m','21:33','essa foto é minha mas eu nunca mandei link nenhum'],['t','21:34','Marcos|e por acaso entrou no grupo pra saber o que a gente sabe'],['m','21:35','eu juro que não fui eu'],['s','21:36','Marcos removeu você']],
taina:[['d','domingo, 9 de junho'],['m','17:10','cheguei bem. obrigada por hoje'],['t','17:31','vc promete que não mostra pra ngm?'],['m','17:32','só se você deixar. prometo'],['t','17:33','tá.'],['t','17:50','ele gostou de vc. falou “lua” pro seu braço o dia todo']]
});
/* conversas antigas: a vida antes da pauta */
HIST.bia.unshift(['d','sexta, 8 de março'],['t','23:12','lembra quando a gente fez pacto de sangue na sexta série'],['m','23:13','era groselha'],['t','23:13','groselha é mais forte que sangue, mancha pra sempre'],['m','23:15','quem trair a outra vira o quê mesmo?'],['t','23:15','sapo'],['m','23:15','sapo 🤝'],
 ['d','sábado, 13 de abril'],['t','16:02','amiga vc ainda tá procurando trampo né'],['m','16:03','DESESPERADAMENTE'],['t','16:20','…'],['t','16:21','sei de um lugar'],['m','16:21','eu te amo sua linda'],['t','16:40','te amo mais. lembra disso tá'],
 ['d','sábado, 25 de maio'],['m','13:10','bi, tá tudo bem? de verdade'],['t','13:11','claroo pq'],['m','13:11','você chorou no almoço'],['t','13:12','era cebola kkkkk'],['m','13:14','tá'],['m','13:14','se fosse outra coisa você me contava né'],['tx','13:20'],['t','13:26','sempre 🌻']);
HIST.caio.unshift(['d','quinta, 14 de março'],['t','07:02','bom dia pra quem dormiu no meu ombro no busao'],['m','07:05','seu ombro é muito duro'],['t','07:05','eh musculo'],['m','07:06','é osso, caio'],
 ['d','domingo, 12 de maio'],['m','23:31','você mexeu no meu celular?'],['t','23:33','foi so uma vez'],['m','23:33','quando?'],['t','23:34','qnd vc tava no banho'],['t','23:34','eu queria ver se vc falava de mim'],['m','23:40','eu falava bem.'],['t','23:41','lara'],['m','23:42','eu falava bem de você, caio.']);
HIST.teo.unshift(['d','quinta, 16 de maio'],['m','02:11','téo vc tá acordado?'],['t','02:11','Sempre.'],['m','02:12','qual a diferença entre investigar uma pessoa e perseguir uma pessoa?'],['t','02:19','O investigador publica o que achou e assina embaixo.'],['t','02:20','E, idealmente, dorme.'],['m','02:21','eu não tô dormindo'],['t','02:21','Eu reparei.']);
HIST.mae.unshift(['d','domingo, 14 de abril'],['t','12:02','Fiz lasanha. A de berinjela, que você finge que gosta.'],['m','12:05','eu AMO'],['t','12:05','Finge muito bem. Puxou o seu avô.'],['d','sexta, 10 de maio'],['t','21:15','O boleto da faculdade não veio este mês. Você viu?'],['m','21:40','mudou pra digital mãe. já tá pago'],['t','21:41','Que bom que tem a bolsa, né.'],['m','22:30','é']);

/* ---------- pistas ---------- */
Object.assign(PISTAS,{
 bolsa:{n:'A bolsa perdida',i:'🎓',d:'A Lara perdeu a bolsa em 8 de março. Disse à mãe que estava tudo pago.',c:1.5,dica:'Nos e-mails de março há uma carta da faculdade.'},
 grupo:{n:'O link com o rosto dela',i:'🔗',d:'Marcos caiu no golpe por um link de 14 de abril: foto da Lara, “indicação: Lara M.”',c:1.5},
 camera:{n:'A foto das 23:51',i:'📷',d:'O seu teto. Tirada por este celular, em cima da sua mesa. Você não tocou nele.',c:1.5,x:1},
 bibliofoto:{n:'A foto da biblioteca',i:'📚',d:'É a foto do link. A Lara nunca publicou. Só existia no celular dela e no de quem a tirou.',c:1.5,x:1},
 moto:{n:'Moto vermelha, 23:20',i:'🏍️',d:'Júlia viu um rapaz de boné olhar ônibus por ônibus na rodoviária.',c:2,x:1},
 patrocinio:{n:'O convênio',i:'🤝',d:'A Vértice paga o laboratório do jornal da faculdade. O contrato se renova em julho.',c:2.5,dica:'A Lara pesquisou o nome da faculdade junto com o da Vértice.'},
 sandra:{n:'“Faltava uma fonte”',i:'📎',d:'Em abril, a professora Sandra recebeu o dossiê da Júlia e mandou esperar. Não faltava nada.',c:2.5,x:1},
 taina:{n:'A linha 11',i:'👶',d:'Tainá não conseguia pagar. Para abater a dívida, indicou o próprio irmão.',c:2.5},
 audio_pin:{n:'03:41, domingo',i:'⏺️',d:'Enquanto a Lara dormia, alguém digitou a senha de primeira. Contas de pulseira batiam no aparelho.',c:2.5,dica:'Em Arquivos, há uma gravação de domingo, 9 de junho.'},
 recuperadas:{n:'22:33 e 22:34',i:'💬',d:'“NAO VAI PRA RODOVIARIA”. “fui eu q contei. desculpa”. Bia escreveu e apagou.',c:3},
 lua:{n:'LUA-01',i:'🌙',d:'A linha 12 da planilha não foi indicada por GIRASSOL-07. Foi por LUA-01.',c:3},
 curriculo:{n:'O currículo esquecido',i:'📄',d:'17 de abril: Lara achou um currículo na xerox e levou à Rua das Acácias, com “uma vaga boa”.',c:3,dica:'A Lara trabalhava na xerox. Leia o dia 17 de abril.'}
});
PISTAS.planilha.d='Planilha da Vértice: um único indicador para onze alunos.';
N_PISTAS=Object.keys(PISTAS).length;

/* ---------- deduções ---------- */
DEDUCOES.push(
 {id:'n1',c:1.5,q:'Por que ela aceitou o emprego sem perguntar nada?',p:[['bolsa','vaga'],['bolsa','emprestimo']],r:'Porque a bolsa tinha acabado e ela não contou a ninguém. A vergonha assinou o contrato por ela.'},
 {id:'n2',c:1.5,q:'Foi a Lara que indicou o Marcos?',p:[['grupo','vaga'],['grupo','bibliofoto']],r:'Não. O link dele é de 14 de abril. A Lara só foi aprovada no dia 16. Alguém usou o rosto dela antes de ela entrar.'},
 {id:'n3',c:1.5,q:'Ela estava fugindo de casa?',p:[['bolsa','passagem'],['bolsa','diario'],['bolsa','bilhete']],get r(){return S&&S.ded.r1?'Você achou que sim. Estava errado: ela ia entregar as provas e voltar. “Te conto quando voltar”, ela escreveu para a mãe.':'Hipótese: sim. Bolsa perdida, vergonha, passagem só de ida. Muita gente some assim.'}},
 {id:'p1',c:2.5,q:'Por que ninguém parou a Vértice antes?',p:[['patrocinio','sandra'],['patrocinio','julia'],['sandra','julia']],r:'Porque o silêncio pagava o laboratório. Júlia avisou em abril. Mandaram que ela esperasse o contrato ser renovado.'},
 {id:'p2',c:2.5,q:'Como eles conseguem tanta gente que indique?',p:[['taina','emprestimo'],['taina','vaga'],['taina','grupo'],['taina','patrocinio']],r:'Quem não consegue pagar entrega alguém que ama. Cada vítima vira isca. Nessa lista, ninguém é uma coisa só.'},
 {id:'p3',c:2.5,q:'Quem mexeu no celular enquanto ela dormia?',p:[['audio_pin','bateria'],['audio_pin','diario'],['audio_pin','ameaca'],['audio_pin','bibliofoto']],r:'Alguém que sabia a senha de cor e tinha contas no pulso. Leu tudo. Depois cobriu a Lara com o cobertor. Carinho e traição, no mesmo minuto.'},
 {id:'r1',c:3,q:'Quem avisou a Lara para não ir?',p:[['recuperadas','chamada'],['recuperadas','passagem'],['recuperadas','ameaca'],['recuperadas','reflexo'],['recuperadas','planilha']],r:'A mesma pessoa que a entregou. Às 22:33, a Bia escreveu “não vai” e apagou. Vendeu o caminho e, no último minuto, fechou a porta. A Lara leu.'},
 {id:'l1',c:3,q:'Quem me pôs na linha 12?',p:[['lua','curriculo'],['curriculo','linha12'],['lua','linha12']],r:'A Lara. Ela achou o seu currículo na xerox e quis fazer uma coisa boa. O papel debaixo da sua porta tinha uma lua no canto. Ela não deixou o celular com um estranho. Deixou com a pessoa que ela tinha colocado em perigo.'}
);
DEDUCOES.find(d=>d.id==='q6').p.push(['camera','bateria'],['camera','ameaca']);
DEDUCOES.find(d=>d.id==='q7').p.push(['reflexo','audio_pin']);
EXTRAS.push({id:'x3',c:2.5,q:'Quem tinha a foto que está no link?',p:[['bibliofoto','grupo'],['bibliofoto','audio_pin'],['bibliofoto','taina']],r:'A Lara e quem apertou o botão. Alguém perto o bastante para ela rir daquele jeito.'});
const DV=()=>DEDUCOES.filter(d=>!(S.pula||[]).includes(d.c));

/* ---------- versões: o que cada um jurou, e o que desmente ---------- */
const VERSOES=[
 {id:'mae',k:'mae',c:1.5,f:'“Que bom que tem a bolsa, né.” (10 de maio)',p:['bolsa'],ok:'A mãe não sabe. Agora você sabe por ela.',bt:'Contar à mãe'},
 {id:'caio',k:'caio',c:2,se:()=>S.feitas.caio2&&S.feitas.jul_bone,f:'“fui embora 18h45. foi a ultima vez q vi ela.”',p:['moto'],ok:'Às 23:20 ele estava na rodoviária. Ele não contou.'},
 {id:'sandra',k:'sandra',c:2.5,se:()=>S.feitas.sandra1b,f:'“A Júlia trancou por motivos pessoais. É o que consta.”',p:['patrocinio','julia'],ok:'Ela sabia. O laboratório dela é pago pela Vértice.'},
 {id:'bia',k:'bia',c:3,f:'“deve ter perdido a hora” (no grupo, 12 de junho)',p:['recuperadas'],ok:'Às 22:33 da véspera ela já sabia da rodoviária. Ela sabia que não era atraso.'}
];

/* ---------- cenas ---------- */
Object.assign(CENAS,{
/* capítulo 2: madrugada de sexta para sábado */
mae15:{k:'mae',q:()=>S.cap===1.5,dl:6,m:['Você também não dorme?','Eu fico abrindo a conversa dela. Como se fosse mudar.'],c:[
 {t:'Me conta uma coisa boba dela.',cf:10,r:['Ela dá nome para guarda-chuva.','O último se chamava Osvaldo. Ela perdeu o Osvaldo no ônibus e ficou de luto uma semana.','…','Obrigada. Fazia três dias que ninguém me perguntava nada que não fosse “que roupa ela usava”.']},
 {t:'Como ela era com o avô?',cf:-3,r:['É.','Você escreveu “era”.','…','Desculpa. Eu sei que não foi por mal.','Ele levava ela escondido para a cabine do cinema. Ela sabe rebobinar um filme no escuro. Com dez anos já sabia.']},
 {t:'A senhora acha que ela escondia alguma coisa?',cf:-2,r:['A Lara me conta tudo.','Quer dizer.','Ela me conta tudo que não me preocupa.']}]},
mae15b:{k:'mae',q:()=>S.fl.v_mae&&S.feitas.mae15,dl:5,m:['O que foi?','Você está digitando faz tempo.'],c:[
 {t:'Ela perdeu a bolsa em março. Tinha vergonha de contar.',cf:4,fx:()=>{S.fl.maeSabe='sim'},r:['…','Março.','Em maio eu falei “que bom que tem a bolsa”. Ela respondeu “é”. Só “é”.','Eu devia ter escutado aquele “é”.','Obrigada por não me poupar. Mas agora me deixa um pouco quieta.']},
 {t:'Ela deixou um recado: que ama a lasanha de verdade.',cf:10,fx:()=>{S.fl.maeSabe='mentira'},r:['Deixou nada.','Mas foi bonito você inventar.','Você está me protegendo de quê?']},
 {t:'Não é nada. Boa noite, Dona Célia.',cf:0,fx:()=>{S.fl.maeSabe='nao'},r:['Boa noite.','Ela também fala “não é nada” assim.']}]},
caio15:{k:'caio',q:()=>S.cap===1.5,dl:26,m:['ta acordado','eu fico passando de moto na rua dela','n sei oq eu acho q vou ver'],c:[
 {t:'Por que vocês terminaram?',cf:6,r:['pq eu abri o celular dela','uma vez','eu sabia a senha. aniversario da gata','depois disso td q eu falo parece mentira. ate qnd eh vdd']},
 {t:'Vai dormir, Caio.',cf:3,r:['boa ideia','pena q n funciona']},
 {t:'Parar na rua dela de madrugada assusta, sabia?',cf:-3,r:['…','ela falou isso tb','com essas palavras']}]},
teo15:{k:'teo',q:()=>S.cap===1.5&&nPistas(1.5)>=1,dl:18,m:['Está tarde. Mas prefiro que você saiba por mim.','Eu tenho a senha dela. Precisei, para esconder o arquivo.','Se um dia você fizer uma lista de quem podia ter mexido nesse celular, eu estou nela.'],c:[
 {t:'Quem mais está?',cf:4,r:['O Caio. Ela me contou.','A mãe, que nunca usaria.','E a Bia, claro. Mas a Bia sabe a senha de todo mundo. Ela lembra aniversário de gato.']},
 {t:'Por que me contar isso agora?',cf:8,r:['Porque mentira por omissão continua sendo mentira.','A Lara me ensinou. Ela risca essa frase nos meus textos.']},
 {t:'Obrigado. Eu já desconfiava de você.',cf:-2,r:['Eu também desconfiaria.','Sou o tipo de pessoa que a polícia gosta: quieto e com horário.']}]},
vit1:{k:'vit',q:()=>S.cap===1.5,dl:12,m:[{sis:'Marcos adicionou você de novo'},'Marcos|voltou a ficar online né','Marcos|cara de pau','Duda|marcos calma. a foto dela tá em tudo que é poste','Marcos|sumiu com o dinheiro da gente e virou santa','Lívia|gente.'],c:[
 {t:'Não é a Lara. Eu achei o celular dela.',r:['Marcos|aham','Rafa|e vc é quem?','Marcos|não importa. olha o link: 14 de abril. foto dela rindo numa biblioteca. “indicação: Lara M.”','Marcos|explica isso']},
 {t:'Se ela fez isso, por que também está devendo?',r:['Marcos|pra parecer vítima. eu faria isso','Duda|eu não faria','Marcos|o link é de 14 de abril. a foto dela rindo numa biblioteca. “indicação: Lara M.”']},
 {t:'Vocês têm certeza de que foi ela?',r:['Rafa|eu não tenho certeza nem do meu nome mais','Marcos|14 de abril. foto dela rindo numa biblioteca. “indicação: Lara M.” quer mais o quê']}],fim:()=>darPista('grupo')},
vit2:{k:'vit',q:()=>S.ded.n2,dl:7,m:[{v:'O link é do dia 14. A Lara só foi aprovada no dia 16. Usaram o rosto dela.'},'Marcos|…','Marcos|14 é antes de 16','Duda|parabéns marcos','Marcos|eu chamei ela de ladra na frente de todo mundo. na segunda','Marcos|ela sumiu na terça','Lívia|e de quem é a foto então?','Tainá|quem tem uma foto que ela nunca postou?'],fim:()=>{S.fl.marcosSabe=1}},
/* capítulo 3: acréscimos */
pai2:{k:'pai',q:()=>S.cap===2&&nPistas(2)>=2,dl:22,m:['Vi na televisão do bar.','Falaram Lara Menezes.','É a minha?'],c:[
 {t:'É. Ela está desaparecida desde terça.',fx:()=>{S.fl.pai=1},r:['Eu estou a quatro horas daí.','Se eu aparecer agora eu sou o pai ou sou o homem que só aparece no enterro?','Não precisa responder.']},
 {t:'Faz três anos que o senhor erra a idade dela.',r:['Eu sei.','Ela nunca corrigiu com raiva. Era pior.','…']},
 {t:'O que o senhor faria se fosse?',fx:()=>{S.fl.pai=1},r:['Ia.','Eu acho que ia.','Eu nunca tive que provar.']}]},
ru_sai:{k:'ru',q:()=>S.cap===2&&nPistas(2)>=1,dl:40,m:['Téo|Criei o hábito de olhar este grupo ao meio-dia.','Téo|Regra 1.','Bia|para téo','Bia|por favor']},
/* capítulo 4: madrugada de sábado para domingo */
taina1:{k:'taina',q:()=>S.cap===2.5,dl:6,m:['oi. aqui é a tainá. do grupo','não fala pro marcos que eu te chamei','eu sou a linha 11'],c:[
 {t:'Linha de quê?',cf:4,r:['da planilha','a lara me mostrou domingo. onze nomes. o meu é o último','ela falou que tinha mais uma linha, mas virou o celular'],go:'taina2'},
 {t:'Você está bem?',cf:10,r:['tenho um menino de dois anos dormindo em cima do meu braço','então tô parada. bem eu não sei'],go:'taina2'}]},
taina2:{k:'taina',m:['quando eu não consegui pagar, ligaram','voz doce. falou que dava pra abater','era só indicar alguém',{a:'Eu indiquei o meu irmão. Ele tem dezoito anos. Eu falei que era coisa boa. Ele me agradeceu.',d:'0:09'},'ele desistiu um dia antes de assinar. foi sorte. sorte não é desculpa','a lara gravou eu contando. prometeu que só usava se eu deixasse','eu não deixei ainda','vc vai usar?'],c:[
 {t:'Com o seu nome, a promotora consegue prender alguém.',cf:-4,fx:()=>{S.fl.taina='nome'},r:['eu sei','o pai do meu filho só tá esperando um motivo pra pedir a guarda','…','usa','usa logo antes que eu mude de ideia']},
 {t:'Eu uso a história e tiro o seu nome.',cf:8,fx:()=>{S.fl.taina='anonimo'},r:['vai valer menos né','a lara falou a mesma coisa. que ia valer menos e que tudo bem','não sei se tudo bem']},
 {t:'Não uso nada. É seu.',cf:12,fx:()=>{S.fl.taina='fora'},r:['obrigada','…','engraçado. achei que eu ia ficar aliviada']}],fim:()=>darPista('taina')},
sandra1:{k:'sandra',q:()=>S.cap===2.5&&(tem('patrocinio')||nPistas(2.5)>=1),dl:16,m:['Boa noite. Quem está com o celular da minha aluna?','Passa da meia-noite e ela está online. Eu dou aula às oito.'],c:[
 {t:'Eu achei na rua. Por que a senhora mandou ela ter cuidado?',cf:4,r:['Porque leciono há vinte e dois anos e sei quando uma pauta morde.'],go:'sandra1b'},
 {t:'A Júlia também foi sua aluna.',cf:-4,r:['Foi. Das melhores.'],go:'sandra1b'}]},
sandra1b:{k:'sandra',m:['A Júlia trancou por motivos pessoais. É o que consta.','Boa noite.']},
sandra2:{k:'sandra',q:()=>S.fl.v_sandra,dl:5,m:['Então você encontrou.','O convênio paga o laboratório. Paga duas bolsas. Paga o meu contrato, já que você vai perguntar.',{a:'Em abril a Júlia entrou na minha sala com um dossiê. Eu disse que faltava uma fonte. Não faltava. Eu pedi que ela esperasse julho. Em maio ela parou de dormir.',d:'0:14'},'Encaminhei o e-mail da reitoria para a Lara porque não tive coragem de dizer em voz alta.'],c:[
 {t:'Isso vai junto com as provas.',cf:-6,fx:()=>{S.fl.sandra='expos'},r:['É justo.','Vai fechar o laboratório. O jornal vai junto. Eu só quero que você saiba o preço, não que mude de ideia.']},
 {t:'A senhora conta. Eu deixo o seu nome para a senhora entregar.',cf:10,fx:()=>{S.fl.sandra='poupou'},r:['Eu ia dizer que isso é generoso.','Mas acho que você acabou de me dar a parte mais difícil.']},
 {t:'Por que a senhora aprovou a pauta da Lara, então?',cf:0,fx:()=>{S.fl.sandra='expos'},r:['Porque eu queria que alguém tivesse a coragem que me faltou.','E deixei uma menina de dezenove anos ir na minha frente.','Faça com o e-mail o que achar certo. Eu perdi o direito de pedir.']}],fim:()=>darPista('sandra')},
bia25:{k:'bia',q:()=>S.cap===2.5&&nPistas(2.5)>=2,dl:24,m:['acordada aqui','vc acredita q gente boa faz coisa ruim?'],c:[
 {t:'Acredito. Acho que quase sempre é gente boa.',cf:8,r:['…','eu precisava ler isso hj','não me pergunta pq']},
 {t:'Depende do que a pessoa faz depois.',cf:2,r:['e se não der mais tempo de fazer depois?','esquece. novela']},
 {t:'Você está falando de quem?',cf:-6,r:['de ninguém','de todo mundo','boa noite']}]},
mae25:{k:'mae',q:()=>S.cap===2.5&&nPistas(2.5)>=1,dl:44,m:['Achei uma caixa no armário dela.','Tem um guarda-chuva quebrado com uma etiqueta: “Osvaldo II”.','Eu ri. Depois eu fiquei com raiva de ter rido.'],cfAuto:4},
marcos25:{k:'vit',q:()=>S.cap===2.5&&S.fl.marcosSabe,dl:30,m:['Marcos|descobri o endereço do renan vidal','Marcos|rua, número, foto da casa. tem criança no quintal','Marcos|posto?'],c:[
 {t:'Não. Tem criança nessa casa.',fx:()=>{S.fl.renanCasa='nao'},r:['Marcos|e na minha não tinha?','Marcos|…','Marcos|tá. não vou postar. mas guarda esse não. vai que um dia eu cobro']},
 {t:'Guarda para a promotora.',fx:()=>{S.fl.renanCasa='promo'},r:['Marcos|a justiça demora','Duda|a gente também demorou pra contar','Marcos|…tá']},
 {t:'Faz o que você achar certo.',rk:1,fx:()=>{S.fl.renanCasa='sim'},r:['Marcos|valeu','Marcos|postei','Lívia|marcos','Lívia|marcos apaga','Duda|já tem gente indo pra lá']}]},
/* capítulo 5 */
pai3:{k:'pai',q:()=>S.cap===3&&S.fl.pai&&S.ded.q8,dl:20,m:['Comprei a passagem. Chego às cinco da manhã.','Não conta para a Célia. Eu não quero que ela tenha que me esperar de novo.']},
bia_ver:{k:'bia',q:()=>S.fl.v_bia,dl:6,m:['vc leu','eu apaguei pq o bateria+ copia tudo. se eles vissem q eu avisei…','eu escrevi não vai. EU ESCREVI','qnd vc contar o resto conta isso tb'],c:[
 {t:'Eu conto as duas coisas.',cf:10,fx:()=>{S.fl.biaAvisou=1},r:['tá','é justo','é a coisa mais justa q alguém me disse esse ano']},
 {t:'Avisar não apaga o que você fez.',cf:-6,r:['eu sei','eu apaguei a mensagem. o resto não apaga']},
 {t:'Ela leu, Bia. Ela leu e não foi.',cf:14,fx:()=>{S.fl.biaAvisou=1},r:['…','ela leu?','ela leu','(a Bia está digitando há muito tempo)','obrigada']}]},
vert_c3:{k:'vertice',q:()=>S.cap===3&&S.ded.q8,dl:26,m:['Oi! 😊 Aqui é o Renan. Sem robô desta vez. O número oculto também sou eu.','Você leu tudo, então vou ser direto. O seu empréstimo entrou na quinta. R$ 11.200, no seu nome.','Eu consigo apagar.','Você devolve o aparelho hoje. A menina aparece amanhã, viva. Todo mundo volta para a sua vida.'],c:[
 {t:'Como eu sei que ela está viva?',r:['Não sabe. 😊','Mas pensa assim: eu também não estaria aqui se não quisesse resolver.'],go:'vert_c3b'},
 {t:'Não.',r:['Pensa mais um pouco. Segunda-feira chega para todo mundo.']},
 {t:'O que eu preciso fazer?',r:['Gostei. Pessoa prática.'],go:'vert_c3b'}]},
vert_c3b:{k:'vertice',m:['No banco em frente ao seu prédio, às 20h. Sem o chip.','A gente nunca conversou.'],c:[
 {t:'(Deixar o celular no banco e ir para casa)',mudo:1,fx:()=>{S.fl.vendeu=1},r:[],},
 {t:'Não. E eu vou contar tudo.',r:['Uma pena. 😊','Você tinha tudo para crescer com a gente.']}],fim:()=>{if(S.fl.vendeu)setTimeout(()=>{if(S)confirmaVenda()},500)}}
});
CENAS.jul_bone.fim=()=>darPista('moto');
{const q=CENAS.caio_rod.q;CENAS.caio_rod.q=()=>q()&&(S.fl.v_caio||S.play>(S.fl.t_bone||(S.fl.t_bone=S.play))+90)}

/* ---------- e-mails, notas, pesquisas, agenda ---------- */
{const p=EMAILS.find(e=>e.id==='passagem');p.b=p.b.replace('Status: NÃO EMBARCOU','Bilhete emitido')}
EMAILS.push(
 {id:'fw',de:'Prof. Sandra Queiroz',end:'sandra.queiroz@unisc.exemplo',h:'5 de jun',as:'Enc: Enc: pauta J. Andrade',b:`<p>(sem texto)</p><hr><p class="q">De: Reitoria · Para: Sandra Queiroz · 22 de abril</p><p>Prezada professora,</p><p>Pedimos que a pauta da aluna J. Andrade <b>aguarde a renovação do convênio</b>, prevista para julho. Contamos com a sua sensibilidade.</p><p class="q">De: Sandra Queiroz · 22 de abril</p><p>Entendido.</p>`},
 {id:'psi',de:'Núcleo de Apoio ao Aluno',end:'apoio@unisc.exemplo',h:'27 de mai',as:'Sentimos a sua falta',b:`<p>Oi, Lara. Você faltou às duas últimas conversas.</p><p>Sem cobrança. A sala continua a mesma, com a poltrona que range. Se ajudar, continue gravando: falar para um gravador também é falar.</p><p>Com carinho, Denise</p>`},
 {id:'bolsa',de:'Setor de Bolsas',end:'bolsas@unisc.exemplo',h:'8 de mar',as:'Encerramento de benefício',p:'bolsa',b:`<p>Prezada aluna Lara Menezes,</p><p>Informamos o <b>encerramento da sua bolsa integral</b> a partir deste mês, por média abaixo do exigido em uma disciplina (6,8).</p><p>O valor da mensalidade passa a ser cobrado em nome da aluna. Não há previsão de recurso.</p><p class="q">Você marcou este e-mail como “ler depois” onze vezes.</p>`},
 {id:'rasc',se:()=>S.ng,de:'Rascunhos',end:'nunca enviado',h:'10 de jun',as:'para quem mora no 48',b:`<p class="q">Rascunho 1</p><p>oi. você não me conhece. eu trabalho na xerox</p><p class="q">Rascunho 2</p><p>oi! lembra da vaga que apareceu na sua porta? então. não vai</p><p class="q">Rascunho 3</p><p>eu achei que tava te ajudando. eu desenhei uma lua no papel. eu tava feliz</p><p class="q">Rascunho 4</p><p>se eu te contar você vai achar que é golpe. e o golpe, nesse caso, foi a parte em que eu fui gentil</p>`}
);
NOTAS.splice(1,0,
 {id:'reparei',t:'coisas que eu reparei',h:'sex, 7 de jun',b:`caio: sabe do carro antes de mim. como?\ntéo: tem a minha senha. eu que dei.\nprof. sandra: olha para a porta quando eu falo “vértice”.\nmãe: perguntou da bolsa. eu disse “é”.\nbia: chorou com uma cebola que não existia.\n\neu: comecei a fazer lista dos meus amigos.\nque tipo de pessoa faz isso?`},
 {id:'carta',t:'mãe (não mandar)',h:'qui, 23 de mai',b:`mãe, eu perdi a bolsa por dois décimos.\n\neu não contei porque você contou pra feira inteira que a sua filha ia ser jornalista. a dona marlene da banana sabe o nome da minha faculdade.\n\nentão eu arrumei um emprego. e o emprego arrumou uma dívida no meu nome.\n\neu vou resolver antes de você saber. eu sempre resolvo.\n\n(apagar isso)`});
NOTAS.push({id:'guarda',t:'guarda-chuvas',h:'ter, 19 de mar',b:`Osvaldo (perdido no 402, saudades)\nOsvaldo II (quebrou o braço)\nCleide\nO Amarelo da Bia, que eu nunca devolvi`});
Object.assign(PAGINAS,{
 parceria:{u:'unisc.exemplo/noticias/convenio',t:'UniSC e Vértice Talentos: 200 vagas para estudantes',p:'patrocinio',b:`<p>O convênio, assinado em fevereiro, já levou <b>onze alunos</b> ao primeiro emprego.</p><p>A parceria também financia o <b>Laboratório do Jornal</b> e duas bolsas de iniciação. A renovação está prevista para julho.</p><p>“É um exemplo de como a universidade cuida do futuro dos seus alunos”, diz a reitoria.</p><p class="q">Foto: professora Sandra Queiroz e o representante Renan Vidal, de camisa passada, sorrindo.</p>`},
 bolsaw:{u:'papodevida.exemplo/decepcionar',t:'Como contar para os seus pais que você falhou',b:`<p>“Eles costumam sofrer menos com a notícia do que com o tempo em que você carregou tudo sozinha.”</p><p class="q">Lara salvou esta página e nunca mais abriu.</p>`},
 amiga:{u:'papodevida.exemplo/amiga-estranha',t:'Minha melhor amiga está estranha. Insisto?',b:`<p>“Pergunte uma vez com a boca e outra com a presença.”</p><p class="q">Lara ficou 11 minutos nesta página, no mesmo dia do almoço.</p>`},
 indicar:{u:'direitofacil.exemplo/indicacao',t:'Indiquei alguém para um golpe sem saber. Tenho culpa?',b:`<p>Quem não sabia, em regra, não responde por crime. <b>Mas quem descobre e se cala passa a responder por outra coisa.</b></p><p class="q">Lara abriu esta página quatro vezes na segunda-feira.</p>`}
});
HISTORICO[1][1].unshift(['23:58','indicar alguém pra vaga falsa é crime','indicar']);
HISTORICO.push(['Segunda, 3 de junho',[['15:22','unisc vértice convênio','parceria']]],['Sábado, 25 de maio',[['14:02','amiga chorando e diz que não é nada','amiga']]],['Sexta, 8 de março',[['23:47','como contar pra mãe que perdi a bolsa','bolsaw']]]);

/* ---------- gravações da Lara ---------- */
const DIARIOS={
 d1:{c:1,t:'gravação 01',h:'3 de abril',v:['Teste. A moça do apoio falou pra eu gravar em vez de engolir.','Então tá. Meu nome é Lara, eu tenho dezenove anos e eu perdi a bolsa. Pronto. Contei pra alguém. Contei pra um celular.']},
 d2:{c:1,t:'gravação 04',h:'22 de abril',v:['Primeiro dia de emprego. Ninguém me mandou fazer nada. Eu fiquei das nove às treze olhando pra uma tela vazia.','Eu queria tanto que desse certo que eu não perguntei nada. Eu, que vivo de perguntar.']},
 d3:{c:1.5,t:'gravação 09',h:'25 de maio',v:['A Bia chorou no almoço e disse que era cebola. Não tinha cebola.','Eu fiquei com medo de perguntar. Engraçado, né? Pra estranho eu pergunto tudo.']},
 d4:{c:2.5,t:'gravação 13',h:'7 de junho',v:['Eu comecei a olhar pra todo mundo como se fosse matéria. O Caio, o Téo, até a minha mãe.','Se a pessoa que fez isso gosta de mim, então eu não sei mais o que essa palavra quer dizer.','E se eu publicar, eu destruo alguém que talvez também esteja devendo.']},
 d5:{c:3,t:'gravação 15',h:'11 de junho, 19:40',v:['Se eu ficar quieta, continua. Se eu falar, alguém daqui de perto cai junto. Não tem um lado limpo.','O vô dizia que quem fica no escuro enxerga primeiro. Eu tô no escuro faz três meses, vô.','Eu tô começando a enxergar. E eu não tô gostando.']}
};
/* 03:41: o que se ouve (t = segundos) */
const GRAV=[[1,'(respiração de quem dorme)','resp'],[4.5,'(passos descalços)','passo'],[8.5,'(quatro toques curtos no vidro, sem pausa)','pin'],[11,'(um tilintar miúdo, contra o aparelho)','conta'],[14.5,'(silêncio. alguém lê.)','nada'],[19,'(o tilintar de novo, mais perto do microfone)','conta'],[22,'(tecido. alguém ajeita um cobertor.)','pano'],[25.5,'(passos, indo embora)','passo']];
const GRAVQ=[
 {q:'Como a pessoa destravou o celular?',o:['Tentou várias senhas','Digitou quatro números, de primeira','Não precisou de senha'],c:1},
 {q:'O que tilintava no aparelho?',o:['Um molho de chaves','Contas de uma pulseira','Moedas'],c:1},
 {q:'O que a pessoa fez antes de sair?',o:['Tirou uma foto','Cobriu a Lara','Desligou o alarme'],c:1}];

/* ---------- passagens de capítulo ---------- */
Object.assign(NOITE,{1.5:()=>[],2.5:()=>[]});
TROCA[1.5]={t:'Quem é ela',s:'Capítulo 2 · sexta para sábado',x:()=>['Você devia dormir. Em vez disso, pôs o celular da Lara para carregar em cima da sua mesa.','Até aqui você leu os últimos dias dela. Faltava ler os outros.']};
Object.assign(TROCA[2],{t:'Plataforma 7',s:'Capítulo 3 · sábado, 15 de junho'});
TROCA[2.5]={t:'Doze linhas',s:'Capítulo 4 · sábado para domingo',x:()=>[S.fl.escolha==='avisou'?'O telefone fixo tocou até desistir. Você tenta não pensar em quem estava do outro lado.':'O Téo não escreveu mais. Você tenta não pensar na avó dele.','Passa das onze. Lá fora, um motor fica ligado mais tempo do que devia.','Alguém do grupo pede para falar com você. Em particular.']};
Object.assign(TROCA[3],{t:'Girassol',s:'Capítulo 5 · domingo, 16 de junho'});

/* ---------- a sua teoria, capítulo a capítulo ---------- */
const TEORIAS=[['fugiu','Ela foi embora porque quis'],['caio','O Caio fez alguma coisa'],['perto','Alguém de perto a entregou'],['vertice','A Vértice a levou'],['escondida','Ela está escondida'],['nsei','Ainda não sei']];

/* ---------- decisão da linha 12 ---------- */
const LINHA=[['inteira','Mandar a planilha inteira','A Lara aparece nela como quem indicou você.'],['apaga','Apagar a linha 12 antes de mandar','Protege a Lara. Adultera a prova.'],['carta','Mandar inteira, com o papel da lua','Explica o que ela fez. E põe o seu nome no processo.']];

/* ---------- finais ---------- */
Object.assign(FINAIS,{cumplice:{n:'Segunda-feira, nove horas',tp:'Final cúmplice',cor:'#8a8f98',tx:()=>['Você deixa o celular no banco, sem o chip. Às 20h04, um homem de camisa passada senta, amarra o sapato e vai embora com ele.','Na quinta, o empréstimo some do seu extrato. Ninguém liga. Ninguém agradece.','Segunda, sete da manhã, as máquinas chegam ao Cine Aurora. Você está no ônibus, indo para o primeiro dia.','A notícia sai na quarta, sem foto. Você lê até a metade.','Em agosto, pedem a você uma coisa simples. É só indicar alguém. Eles já criaram o seu código.',{chat:['Oi! Tudo bem? 😊','Vi o seu currículo. Tenho uma vaga que é a sua cara.','Não precisa nem de entrevista.'],k:'voce'}]}});
FALTOU['']=FALTOU['']||'';FALTOU.vendeu='O Renan não sabia onde ela estava. Ninguém sabia, além de você.';
{const f=FINAIS.secreto.tx;FINAIS.secreto.tx=()=>{const t=f(),i=t.findIndex(x=>typeof x==='string'&&x.includes('décimo segundo'));if(i>=0)t.splice(i+1,0,'“Fui eu que te pus lá”, ela diz. “Eu achei o seu currículo na xerox. Eu quis fazer uma coisa boa.”');const j=t.findIndex(x=>typeof x==='string'&&x.startsWith('Lara não estava pedindo'));if(j>=0)t.splice(j+1,0,'“E pedindo desculpa”, ela completa. “Eu só não sabia qual das duas coisas vinha primeiro.”');return t}}
function epilogo(id){const o=[],L=S.dec&&S.dec.linha,vivo=id!=='tragico'&&id!=='cumplice';if(id==='cumplice')return o;
 if(S.fl.pai)o.push(vivo?'Às cinco da manhã, um homem desce do ônibus com uma mala pequena. Fica do outro lado da rua, olhando a porta da Célia, sem atravessar. É ela quem atravessa.':'Às cinco da manhã, um homem desce do ônibus com uma mala pequena. Ele chegou no dia certo. Ele nunca tinha chegado no dia certo.');
 if(id==='completa'||id==='secreto'){
  if(S.pistas.taina)o.push({nome:'A Tainá depõe com o nome inteiro. O depoimento prende dois homens. Ela perde a guarda por quatro meses. O irmão vai ao fórum todas as vezes e segura a bolsa dela.',anonimo:'No processo existe uma testemunha sem nome. A defesa diz que ela foi inventada. Um dos dois homens sai em agosto.'}[S.fl.taina]||'A Tainá nunca depõe. Um dos dois homens sai em agosto. Ela manda uma mensagem: “ainda não durmo direito”. Você não tem o que responder.');
  if(S.fl.sandra)o.push(S.fl.sandra==='expos'?'O convênio acaba. O laboratório fecha em julho e, com ele, o jornal que publicaria a história. A professora Sandra leva a caixa dela até o carro sozinha.':'A professora Sandra conta tudo numa aula aberta, sem ninguém pedir. Continua dando aula. Metade da turma não olha mais para ela.')}
 if(S.fl.renanCasa==='sim')o.push('A casa que o Marcos postou não era do Renan. Era da irmã dele. O vidro da janela das crianças foi trocado na mesma semana.');
 if(vivo&&S.ded.l1&&L)o.push({inteira:'Na página três do inquérito, LUA-01 vira Lara Menezes. Por onze dias, ela é investigada como recrutadora. A mãe recorta essa notícia também.',apaga:'Você apagou a linha 12. Ninguém percebe. Meses depois, uma perita pergunta por que a planilha pula do 11 para o total. Você diz que não sabe.',carta:'Junto da planilha vai um papel dobrado, com uma lua no canto. A promotora lê duas vezes e pergunta o seu nome completo. Agora você também está na história.'}[L]);
 if(S.fl.maeSabe==='nao'&&vivo)o.push('A mãe da Lara descobre a bolsa pelo jornal. Liga para você só para dizer que entendeu por que você ficou digitando tanto tempo naquela noite.');
 return o}
