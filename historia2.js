/* ============ MAIS VIDA: os onze, a crônica, ligações e conversas antigas ============ */
const ONZE=[
 ['Júlia A.','R$ 14.200','Queria comprar uma cadeira de escritório que não doesse. Trancou o curso. Guarda o crachá do jornal dentro de uma Bíblia que não é dela.'],
 ['Marcos T.','R$ 9.800','Ia pagar o conserto da moto do pai. O pai vendeu a moto. Nenhum dos dois toca no assunto, e os dois sabem.'],
 ['Lívia P.','R$ 7.600','Disse em casa que o celular foi roubado, para não precisar atender. Está há dois meses sem telefone.'],
 ['Rafa N.','R$ 11.000','Tem quarenta e três cartas fechadas numa gaveta. Perguntei se podia abrir uma. Ele falou: “abre você”. Eu não consegui.'],
 ['Duda C.','R$ 6.900','Faz piada. Faz muita piada. Perguntei quando foi a última vez que dormiu e ela fez uma piada.'],
 ['Igor S.','R$ 8.100','Casou em maio. A esposa descobriu pelo banco, na semana da lua de mel. Continuam casados. Ele disse “por enquanto” e riu.'],
 ['Ana Clara','R$ 10.450','A mãe dela pagou tudo de uma vez, vendendo o terreno. Ana Clara não me deixou agradecer pela entrevista.'],
 ['Pedro H.','R$ 5.300','Acha que a culpa é dele. Passou uma hora me explicando por que a culpa é dele. Anotei tudo. Não vou publicar essa parte.'],
 ['Mel R.','R$ 9.150','Tentou avisar na sala, em voz alta. O professor pediu que ela tratasse de assuntos particulares fora da aula.'],
 ['Lara M.','R$ 8.400','Eu. Não sei escrever a minha. Eu queria tanto que alguém me escolhesse que não perguntei para quê.'],
 ['Tainá B.','R$ 12.000','Pediu para ficar de fora. Está aqui porque eu prometi que ninguém ia ler sem ela deixar. Se você está lendo, pergunte a ela.'],
 ['—','R$ 11.200*','Ainda não aconteceu. Dá tempo. (Eu preciso que dê tempo.)']
];
TROCA[3].x=(f=>()=>[...f(),S.fl.taina==='nome'?'A Tainá mandou uma foto do filho dormindo, sem legenda. Você não soube o que responder.':'A Tainá apagou a foto do perfil durante a madrugada.'])(TROCA[3].x);

EMAILS.push(
 {id:'cron',de:'Jornal Laboratório',end:'jornal@unisc.exemplo',h:'20 de mar',as:'Publicada: “O cinema que só parou”',b:`<p class="q">Crônica de Lara Menezes, 1º ano</p><p>O meu avô trabalhou trinta e um anos num lugar onde ninguém via o rosto dele. O trabalho do projecionista só aparece quando dá errado. Se o filme queima, a sala inteira se vira para trás e grita. Se dá tudo certo, ninguém se vira.</p><p>Quando eu tinha dez anos, ele me ensinou a rebobinar no escuro. “Quem fica no escuro enxerga primeiro”, ele dizia, e eu achava que era sobre os olhos.</p><p>O Cine Aurora fechou numa quinta-feira de 1994, no meio de uma sessão. Faltou luz. Quando a luz voltou, o dono já tinha decidido. O filme ficou parado no projetor, com o moço no meio de uma frase. O meu avô nunca tirou.</p><p>Ele morreu sem saber o fim, e podia ter olhado. A lata estava lá. Eu perguntei por quê. Ele respondeu: “Porque enquanto eu não olho, o moço ainda pode dizer qualquer coisa.”</p><p>Eu quero ser jornalista para olhar. Mas eu entendo quem não olha. Eu amo muito alguém que não olhou.</p>`},
 {id:'leitora',de:'Marlene Couto',end:'marlenedabanana@mail.exemplo',h:'22 de mar',as:'Li a tua crônica na feira',b:`<p>Oi Lara aqui é a Marlene da banana. A tua mãe imprimiu e colou na barraca dela com fita. Eu li em voz alta pro seu Jorge que não enxerga mais. Ele chorou mas disse que era a cebola do lado.</p><p>Todo mundo aqui sabe que tu vai longe. Come mais fruta.</p>`},
 {id:'livraria',de:'Sebo do Cais',end:'sebo@cais.exemplo',h:'11 de mai',as:'Seu livro voltou para a gente',b:`<p>Lara, você vendeu para nós o “Manual de Redação” com dedicatória do seu avô na primeira página.</p><p>Eu não pus à venda. Está atrás do balcão. Quando puder, passe aqui. Não precisa trazer dinheiro.</p>`},
 {id:'reuniao',c:2.5,de:'Mel R.',end:'mel.r@mail.exemplo',h:'8 de jun',as:'a minha parte',b:`<p>Lara, segue o que você pediu.</p><p>Eu entrei em abril. Quem me ligou foi uma menina. Ela gaguejou na hora de falar “segunda-feira”. Eu lembro porque achei fofo.</p><p>No fim ela falou uma coisa estranha: <b>“se você achar melhor não, tudo bem também, viu?”</b>. Que recrutadora fala isso?</p><p>Eu tenho pensado que ela estava me pedindo para dizer não. E eu disse sim, toda feliz.</p>`}
);
NOTAS.push(
 {id:'entrev',t:'perguntas para quem fez isso',h:'dom, 9 de jun',b:`1. você sabia desde o começo ou foi sabendo?\n2. quando você ligou para a primeira pessoa, onde você estava sentada?\n3. você escolhia ou te davam os nomes?\n4. teve alguém que você não indicou? por quê?\n5. você já quis que alguém te descobrisse?\n6. se eu te perguntasse isso com o gravador desligado, a resposta mudava?\n\n(eu escrevi “sentada”. por que eu escrevi “sentada”?)`},
 {id:'medo',t:'do que eu tenho medo, em ordem',h:'qua, 5 de jun',b:`4. barata\n3. da minha mãe envelhecer achando que eu dei certo\n2. do carro\n1. de eu gostar da matéria. de estar feliz por ter achado uma coisa grande. onze pessoas ferradas e eu pensando no título.`},
 {id:'bilhetes',t:'coisas que a bia me disse',h:'vários',b:`“você fala dormindo. fala ‘calma’. pra quem?”\n“eu queria ter o seu tipo de coragem, aquele burro”\n“se eu fizesse uma coisa horrível você ia querer saber?”\n(eu respondi: ia. ela falou: “jornalista”. e riu.)`}
);
HIST.bia.splice(HIST.bia.findIndex(e=>e[1]==='sábado, 25 de maio'),0,
 ['d','quinta, 2 de maio'],['t','22:48','amiga como faz qnd a gente deve um dinheiro que não dá pra pagar'],['m','22:49','quanto??'],['t','22:55','kkkk calma é da minha vó. coisa de farmácia'],['m','22:56','quer que eu veja com a dona neide umas horas pra você?'],['t','23:10','vc é a melhor pessoa que eu conheço'],['t','23:10','isso é meio chato às vezes sabia'],['m','23:11','???'],['t','23:12','brinks 🌻'],
 ['d','domingo, 19 de maio'],['t','14:30','minha vó perguntou de vc. quer saber se vc ainda come o bolinho de chuva cru'],['m','14:31','MASSA. não é cru, é massa'],['t','14:33','ela falou que tão ligando lá em casa de madrugada e desligando'],['m','14:35','quem??'],['t','14:51','engano né. sempre é engano']);
HIST.teo.splice(HIST.teo.findIndex(e=>e[1]==='segunda, 3 de junho'),0,
 ['d','sexta, 24 de maio'],['t','18:40','Lara, o seu lide tem quarenta e duas palavras.'],['m','18:41','e?'],['t','18:41','O máximo são trinta.'],['m','18:44','“Onze alunos da UniSC conseguiram o primeiro emprego. Nenhum deles trabalhou um único dia.”'],['t','18:45','…'],['t','18:45','Quatorze.'],['t','18:46','Eu não mexeria em nada.']);
HIST.caio.splice(HIST.caio.findIndex(e=>e[1]==='domingo, 2 de junho'),0,
 ['d','sexta, 24 de maio'],['t','01:12','sei q vc n quer falar cmg'],['t','01:12','mas tem um carro prata na laranjeiras faz tempo'],['t','01:13','eu n to passando la por causa de vc. quer dizer to. mas o carro ta la'],['s','01:14','Lara bloqueou este contato'],['d','sexta, 31 de maio'],['s','19:02','Lara desbloqueou este contato'],['m','19:03','que carro?'],['t','19:03','agr vc acredita']);
HIST.mae.splice(HIST.mae.findIndex(e=>e[1]==='segunda, 3 de junho'),0,
 ['d','domingo, 2 de junho'],['t','09:10','Fui ao cemitério cedo. Levei as flores que ele achava feias.'],['m','09:22','as amarelas'],['t','09:22','As amarelas. Ele deve estar reclamando.'],['m','09:25','mãe, por que o vô nunca viu o fim do filme?'],['t','09:31','Porque o seu pai foi embora naquele mesmo ano, filha. Ele falou que uma história parada no meio já bastava por casa.'],['m','09:40','ninguém nunca me contou isso'],['t','09:41','Você nunca perguntou. E você pergunta tudo.']);
HIST.ru.splice(HIST.ru.findIndex(e=>e[1]==='terça, 28 de maio'),0,
 ['d','quinta, 16 de maio'],['t','12:20','Téo|Pesquisa: vocês prefeririam saber a data da própria morte?'],['t','12:21','Bia|téo é HORA DO ALMOÇO'],['m','12:22','eu sim. pra organizar'],['t','12:22','Bia|claro que vc sim'],['t','12:30','Bia|eu ia preferir que alguém soubesse e ficasse quieto'],['m','12:31','isso é horrível'],['t','12:31','Bia|é carinho, lara. às vezes é a mesma coisa']);

Object.assign(CENAS,{
 xerox2:{k:'xerox',q:()=>S.cap===2,dl:50,m:['Quem está lendo a minha menina?','O “visto” ficou azul de madrugada. Eu sou velha, não sou cega.'],c:[
  {t:'Achei o celular dela. Estou tentando ajudar.',r:['Então anota: ela come quando está nervosa e para de comer quando está com medo.','Na última semana ela não tocou no pão.','Eu devia ter falado com a mãe. A gente sempre acha que está exagerando.']},
  {t:'A senhora lembra do rapaz da camisa passada?',r:['Lembro do sapato. Sapato bom em pé cansado.','Ele perguntou se ela “era dessas que desistem fácil”. Eu falei que não.','Acho que eu dei a resposta errada para a pessoa certa.']}]},
 bia_c2v:{k:'bia',q:()=>S.cap===2&&S.feitas.bia_c2&&nPistas(2)>=4,dl:30,m:['posso falar uma coisa nada a ver','minha vó faz bolinho de chuva todo sábado','hj ela fez e separou o da lara','num pratinho com guardanapo por cima'],c:[
  {t:'O que você fez com o pratinho?',cf:8,r:['comi','comi tudo. chorando. na pia','não conta pra ngm']},
  {t:'Sua avó sabe do que aconteceu?',cf:3,r:['sabe que ela sumiu','não sabe de mais nada','ela atende telefone de madrugada achando que é alguém que morreu. não pode saber de mais nada']}]},
 desc25:{k:'desc',q:()=>S.cap===2.5&&nPistas(2.5)>=1,dl:36,m:[{a:'Eu não consigo dormir. Sabe o que eu não te contei?',d:'0:04'},'quando eu entreguei o dossiê pra sandra, eu tava com raiva. não era justiça. eu queria que alguém pagasse.','a lara era diferente. ela perguntava se as pessoas queriam aparecer.'],c:[
  {t:'Raiva também serve.',cf:6,r:['serve pra começar.','pra continuar eu precisei dela.']},
  {t:'Você faria tudo de novo?',cf:4,r:['faria mais cedo.','…','faria com alguém junto.']}]},
 caio25:{k:'caio',q:()=>S.cap===2.5&&nPistas(2.5)>=2,dl:40,m:['to na frente do cine','sei la pq vim. ela gostava daqui','ta tudo lacrado. tem uma placa da construtora','fiquei com a sensacao q tinha alguem olhando. fui embora'],cfAuto:2},
 teo3b:{k:'teo',q:()=>S.cap===3&&S.ded.q8,dl:55,m:['Eu olhei a foto do espelho por três dias.','Queria ter dito o nome antes. Mas, se eu dissesse, eu seria a pessoa que acabou com a Bia.','E se eu não dissesse, seria a pessoa que deixou.','Não existe terceira pessoa. Eu procurei.'],cfAuto:3}
});

/* ligações novas */
Object.assign(LIGAR,{
 xerox:()=>S.feitasL.nd1?{id:'na2',l:['(chama)','Menina, eu estou com a máquina aberta. Depois.','(desliga)']}:{id:'nd1',l:['Xerox da Neide, bom dia. Ou boa noite.','V: É sobre a Lara.','Eu sei que é. Pergunta.'],c:[
  {t:'Como ela estava na última semana?',n:{l:['Tirando cópia de documento que não era de cliente. Eu vi. Fingi que não vi.','Na segunda ela me abraçou. Ela não abraça. Eu perguntei “que foi?” e ela falou: “errei uma coisa pequena e ficou grande”.','Eu achei que era menino.']}},
  {t:'Ela ajudava os clientes?',n:{l:['Ajudava até quem não pedia.','Tinha um currículo esquecido em abril. Ela foi entregar na casa da pessoa, debaixo de chuva. Voltou cantando.','É o tipo de coisa que a gente acha bonito, né?']}}]},
 taina:()=>S.pistas.taina?{id:'tn1',l:['(uma criança resmunga)','Oi. Fala baixinho.','V: Eu só queria saber se vocês estão bem.','Estamos. Ele acordou e perguntou da moça da lua.','Eu falei que ela foi procurar uma coisa no escuro.','(desliga)']}:{id:'tnx',l:['(chama até cair)']},
 sandra:()=>S.fl.v_sandra?{id:'sd1',l:['Alô.','V: A senhora está acordada.','Há vinte e dois anos eu ensino que notícia é aquilo que alguém não quer ver publicado.','Hoje eu descobri que esse alguém era eu.','(desliga)']}:{id:'sdx',l:['O número chamado não está atendendo no momento.']}
});
