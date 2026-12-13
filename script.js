var C=[
{id:"f",e:"💊",n:"Fundamentos",d:"Conceitos, formas farmacêuticas e vias"},
{id:"k",e:"⏱️",n:"Farmacocinética",d:"Absorção, distribuição, metabolismo, excreção"},
{id:"d",e:"🎯",n:"Farmacodinâmica",d:"Agonistas, antagonistas, interações"},
{id:"s",e:"🧠",n:"Sistema Nervoso Autônomo",d:"Colinérgicos e adrenérgicos"},
{id:"c",e:"❤️",n:"Cardiovascular",d:"Hipertensão, angina, insuficiência cardíaca"},
{id:"o",e:"🩸",n:"Sangue, Digestório e Diabetes",d:"Anticoagulantes, úlceras, insulina"}];
var CV=["Certo","Errado"];
var Q=[
["f","Quando dois medicamentos são administrados juntos e um altera o efeito do outro (aumentando ou diminuindo), esse evento é chamado de:",["Reações adversas","Biotransformação","Reações farmacocinéticas","Reações farmacodinâmicas","Interações medicamentosas"],4,"Interação medicamentosa é a modificação do efeito de um medicamento pela administração concomitante de outro."],
["f","Qual alternativa associa corretamente forma farmacêutica e via de administração?",["Cápsulas e comprimidos: via intramuscular; supositórios: via vaginal","Drágeas e cápsulas: via oral; injetáveis: IV, IM ou SC; supositórios: via retal","Comprimidos: via subcutânea; injetáveis: IV e oral; supositórios: via retal","Elixires: via oral; injetáveis: só intradérmica; supositórios: vaginal"],1,"Formas sólidas orais (drágeas, cápsulas) vão pela boca; injetáveis têm várias vias parenterais; supositório é retal."],
["f","Ao preparar um medicamento IM em pó liofilizado, qual conduta é correta?",["Usar qualquer diluente disponível, se a solução ficar límpida","Reconstituir com o diluente do fabricante, respeitando volume, técnica asséptica, homogeneização e estabilidade","Guardar a sobra no frasco para o mesmo turno","Deixar o profissional escolher livremente o diluente"],1,"A reconstituição segue sempre a recomendação do fabricante, com técnica asséptica e respeito ao prazo de estabilidade."],
["f","Qual situação indesejada resulta da sensibilidade do paciente ao produto, geralmente de base genética?",["Sobredosagem relativa","Efeitos colaterais","Idiossincrasia","Tolerância"],2,"Idiossincrasia é uma reação peculiar, de base genética, a uma droga."],
["f","Qual via de administração NÃO passa pela fase de absorção?",["Inalatória","Subcutânea","Oral","Intramuscular","Intravenosa"],4,"Na via IV o fármaco é injetado direto na circulação, sem absorção."],
["f","Uma droga sempre produz efeitos benéficos no organismo, independentemente da dose.",CV,1,"Errado. Dependendo da dose, a droga pode ser benéfica, inócua ou tóxica."],
["f","Associe os termos: Droga, Tóxico, Fármaco, Placebo, Medicamento, Remédio (nessa ordem aos conceitos da Atividade 01). Qual a sequência correta?",["3-1-5-4-2-6","2-5-1-4-6-3","1-4-3-2-6-5","4-2-1-6-5-3"],1,"Droga (2) altera o organismo; Tóxico (5) causa efeito nocivo; Fármaco (1) tem intenção terapêutica; Placebo (4) é inativo; Medicamento (6) é o preparado farmacêutico; Remédio (3) é termo amplo."],
["f","A resposta nociva e não intencional que ocorre nas doses normalmente usadas em humanos é classificada pela ANVISA como:",["Dose letal máxima","Efeito potencializador","Reação adversa a medicamento (RAM)","Resposta seletiva a medicamento"],2,"RAM: reação nociva e não intencional em doses habituais."],
["f","Sobre o preparo e a administração de medicamentos, é correto afirmar:",["Não é preciso informar o paciente sobre o medicamento","Preparar apenas quando houver certeza do medicamento, dose e via prescritos","Dose terapêutica é a que não produz efeito","Dose máxima nunca causa efeitos indesejáveis"],1,"Os 'certos' da administração exigem certeza de medicamento, dose e via antes do preparo."],
["k","A farmacocinética estuda:",["Os efeitos adversos apenas","Como o organismo atua sobre o fármaco: absorção, distribuição, metabolismo e excreção","Como o fármaco se liga ao receptor","A posologia dos medicamentos"],1,"Farmacocinética = o que o corpo faz com o fármaco (ADME)."],
["k","Qual é o principal órgão responsável pela biotransformação dos fármacos?",["Rins","Pulmões","Fígado","Estômago"],2,"O fígado concentra as enzimas (ex.: citocromo P450) que metabolizam a maioria dos fármacos."],
["k","Qual é o principal órgão da excreção dos fármacos?",["Rins","Fígado","Coração","Baço"],0,"Os rins são a principal via de eliminação; bile, pulmões, suor e leite são vias secundárias."],
["k","O que é meia-vida de um fármaco?",["Tempo para o fármaco começar a agir","Tempo para a concentração plasmática cair pela metade","Metade da dose terapêutica","Tempo de absorção total"],1,"A meia-vida ajuda a definir o intervalo entre doses e o tempo para atingir ou eliminar o fármaco."],
["k","Biodisponibilidade é:",["A fração da dose que chega à circulação sistêmica de forma ativa","O tempo de ação do fármaco","A ligação do fármaco ao receptor","A quantidade eliminada pela urina"],0,"Na via IV a biodisponibilidade é de 100%."],
["k","Qual fator NÃO influencia diretamente a absorção?",["Via de administração","Solubilidade do fármaco","Fluxo sanguíneo no local","Cor da embalagem"],3,"Via, forma farmacêutica, solubilidade, pH e circulação local influenciam a absorção."],
["k","A farmacocinética analisa como o organismo absorve, distribui, metaboliza e excreta um fármaco, enquanto a farmacodinâmica investiga como o fármaco exerce seus efeitos.",CV,0,"Certo. Esse é o resumo da diferença entre as duas."],
["d","A farmacodinâmica estuda:",["Os efeitos e mecanismos de ação dos fármacos","Somente a eliminação","O preço dos medicamentos","A forma de armazenamento"],0,"Farmacodinâmica = o que o fármaco faz no corpo."],
["d","Um fármaco que se liga ao receptor e produz resposta é um:",["Antagonista","Agonista","Placebo","Tóxico"],1,"O antagonista se liga ao receptor mas bloqueia a resposta."],
["d","A variação biológica não afeta a individualização da farmacoterapia, pois todos respondem igual.",CV,1,"Errado. Idade, peso, genética e doenças alteram a resposta."],
["d","Tolerância é:",["Aumento da sensibilidade ao fármaco","Necessidade de doses maiores para obter o mesmo efeito","Reação alérgica grave","Interação entre dois fármacos"],1,"Com o uso repetido, o organismo responde menos à mesma dose."],
["d","O índice terapêutico expressa:",["A relação entre dose tóxica e dose eficaz (margem de segurança)","O tempo de meia-vida","A via mais rápida","O número de doses diárias"],0,"Quanto menor o índice terapêutico, mais cuidado é necessário (ex.: digoxina, varfarina)."],
["s","Qual o principal neurotransmissor do sistema nervoso parassimpático?",["Noradrenalina","Acetilcolina","Dopamina","Serotonina"],1,"A acetilcolina atua em receptores muscarínicos e nicotínicos."],
["s","Quais são os principais receptores colinérgicos?",["Alfa e beta","Muscarínicos e nicotínicos","Dopaminérgicos e opioides","H1 e H2"],1,"Muscarínicos (órgãos-alvo parassimpáticos) e nicotínicos (gânglios e junção neuromuscular)."],
["s","Qual é um fármaco anticolinérgico clássico?",["Atropina","Pilocarpina","Neostigmina","Propranolol"],0,"A atropina bloqueia receptores muscarínicos (ex.: reduz secreções, trata bradicardia)."],
["s","Qual o principal neurotransmissor do sistema nervoso simpático?",["Acetilcolina","GABA","Noradrenalina","Histamina"],2,"O simpático usa noradrenalina e adrenalina em receptores alfa e beta."],
["s","A adrenalina é usada em qual situação de emergência?",["Choque anafilático e parada cardíaca","Úlcera péptica","Diabetes","Anemia"],0,"É agonista adrenérgico de ação direta."],
["c","Qual classe de anti-hipertensivo inclui captopril e enalapril?",["Betabloqueadores","Inibidores da ECA","Diuréticos","Bloqueadores de canal de cálcio"],1,"São os inibidores da enzima conversora de angiotensina."],
["c","O propranolol e o atenolol pertencem a qual classe?",["Betabloqueadores","Nitratos","Anticoagulantes","Antiagregantes"],0,"Usados na hipertensão, angina e arritmias."],
["c","Qual fármaco é um nitrato usado na angina?",["Losartana","Isossorbida","Furosemida","Varfarina"],1,"Nitratos causam vasodilatação e aliviam a crise anginosa."],
["c","A furosemida é um:",["Diurético de alça, usado em hipertensão e insuficiência cardíaca","Antiarrítmico","Anticoagulante","Antidiabético"],0,"Promove eliminação de sódio e água."],
["c","Qual é uma medida NÃO medicamentosa de prevenção cardiovascular?",["Dieta equilibrada e atividade física","Uso de anticoagulante","Aumento do sal","Tabagismo"],0,"Também: parar de fumar, controlar peso, estresse e álcool."],
["o","Qual é um anticoagulante?",["Heparina","AAS","Omeprazol","Metformina"],0,"Heparina e varfarina; o AAS é antiagregante plaquetário."],
["o","O AAS (ácido acetilsalicílico) em baixa dose atua como:",["Antiagregante plaquetário","Antianêmico","Antilipêmico","Trombolítico"],0,"Evita a agregação das plaquetas; clopidogrel é outro exemplo."],
["o","Qual fármaco é antianêmico?",["Sulfato ferroso","Sinvastatina","Heparina","Insulina"],0,"Ferro para anemia ferropriva; ácido fólico e B12 em outras anemias."],
["o","A sinvastatina é um:",["Antilipêmico (estatina)","Anticoagulante","Antiulceroso","Antidiabético"],0,"Reduz colesterol e LDL."],
["o","O omeprazol, usado na úlcera péptica e no refluxo, é um:",["Inibidor da bomba de prótons","Antagonista beta","Diurético","Hipoglicemiante"],0,"Reduz a secreção ácida gástrica."],
["o","Qual é um antidiabético oral muito usado no diabetes tipo 2?",["Metformina","Atropina","Captopril","Varfarina"],0,"No tipo 1 é necessária a insulina."]
];
var S={
f:'<h3>Conceitos</h3><ul><li><b>Farmacologia:</b> ciência que estuda os fármacos e suas ações no organismo.</li><li><b>Droga:</b> substância que altera o organismo, de forma benéfica ou maléfica.</li><li><b>Fármaco:</b> droga com intenção terapêutica ou profilática.</li><li><b>Medicamento:</b> preparado farmacêutico adequado à via de administração.</li><li><b>Placebo:</b> substância inativa. <b>Tóxico:</b> droga com efeito nocivo. <b>Remédio:</b> termo amplo, sem definição científica.</li></ul><h3>Formas farmacêuticas</h3><ul><li>Sólidas: comprimidos, cápsulas, drágeas. Líquidas: soluções, xaropes, elixires. Semissólidas: pomadas, cremes. Outras: supositórios, injetáveis, aerossóis.</li></ul><h3>Vias de administração</h3><ul><li><b>Enterais:</b> oral, sublingual, retal.</li><li><b>Parenterais:</b> intravenosa, intramuscular, subcutânea, intradérmica.</li><li>Outras: inalatória, tópica, transdérmica.</li></ul><h3>Atenção</h3><ul><li>Reconstituir pós com o diluente do fabricante, com técnica asséptica.</li><li>RAM: reação nociva e não intencional em doses normais. Idiossincrasia: reação de base genética.</li></ul>',
k:'<h3>O que é</h3><p>Farmacocinética é o que o organismo faz com o fármaco. Etapas: <b>ADME</b>.</p><h3>Etapas</h3><ul><li><b>Absorção:</b> passagem do local de administração para o sangue. Depende da via, forma farmacêutica, solubilidade, pH e fluxo sanguíneo. A via IV não tem absorção.</li><li><b>Distribuição:</b> transporte aos tecidos. Depende do fluxo sanguíneo, ligação a proteínas e barreiras (ex.: hematoencefálica).</li><li><b>Biotransformação (metabolismo):</b> transformação do fármaco, principalmente no <b>fígado</b>.</li><li><b>Excreção:</b> eliminação, principalmente pelos <b>rins</b>; também bile, pulmões, suor e leite.</li></ul><h3>Conceitos-chave</h3><ul><li><b>Biodisponibilidade:</b> fração da dose que chega ativa à circulação.</li><li><b>Meia-vida:</b> tempo para a concentração plasmática cair pela metade; define o intervalo entre doses.</li></ul>',
d:'<h3>O que é</h3><p>Farmacodinâmica é o que o fármaco faz no organismo: efeitos e mecanismos de ação, principalmente por meio de <b>receptores</b>.</p><h3>Conceitos</h3><ul><li><b>Agonista:</b> liga-se ao receptor e produz resposta.</li><li><b>Antagonista:</b> liga-se ao receptor e bloqueia a resposta.</li><li><b>Índice terapêutico:</b> margem de segurança entre dose tóxica e dose eficaz.</li><li><b>Reações adversas:</b> efeitos nocivos em doses habituais.</li><li><b>Tolerância:</b> necessidade de doses maiores para o mesmo efeito.</li><li><b>Interação medicamentosa:</b> um medicamento modifica o efeito de outro.</li></ul><p>A variação biológica (idade, peso, genética, doenças) exige individualizar a farmacoterapia.</p>',
s:'<h3>Parassimpático (colinérgico)</h3><ul><li>Neurotransmissor: <b>acetilcolina</b>. Receptores: muscarínicos e nicotínicos.</li><li>Ações: diminui frequência cardíaca, aumenta secreções e motilidade, contrai pupila e brônquios.</li><li>Colinérgicos: de ação direta (pilocarpina) e indireta (neostigmina). Anticolinérgicos: atropina, escopolamina.</li></ul><h3>Simpático (adrenérgico)</h3><ul><li>Neurotransmissor: <b>noradrenalina</b> (e adrenalina). Receptores: alfa e beta.</li><li>Ações: aumenta frequência cardíaca e pressão, dilata brônquios e pupila (luta ou fuga).</li><li>Agonistas diretos: adrenalina (anafilaxia, parada cardíaca), noradrenalina, dopamina. Antagonistas: betabloqueadores (propranolol, atenolol) e alfabloqueadores.</li></ul>',
c:'<h3>Prevenção não medicamentosa</h3><ul><li>Dieta equilibrada e pouco sal, atividade física, controle do peso, parar de fumar, moderar álcool, controlar estresse.</li></ul><h3>Hipertensão</h3><ul><li>Diuréticos (furosemida, hidroclorotiazida), inibidores da ECA (captopril, enalapril), BRA (losartana), betabloqueadores (atenolol), bloqueadores de cálcio (anlodipino).</li></ul><h3>Insuficiência cardíaca</h3><ul><li>Diuréticos, inibidores da ECA, betabloqueadores, digoxina.</li></ul><h3>Angina</h3><ul><li>Nitratos (isossorbida), betabloqueadores, bloqueadores de cálcio.</li></ul><h3>Arritmias</h3><ul><li>Antiarrítmicos: amiodarona, propranolol, verapamil, digoxina.</li></ul>',
o:'<h3>Sangue</h3><ul><li><b>Anticoagulantes:</b> heparina, varfarina.</li><li><b>Trombolíticos:</b> alteplase, estreptoquinase.</li><li><b>Antiagregantes plaquetários:</b> AAS, clopidogrel.</li><li><b>Antianêmicos:</b> sulfato ferroso, ácido fólico, vitamina B12.</li><li><b>Antilipêmicos:</b> estatinas (sinvastatina).</li></ul><h3>Úlcera péptica e refluxo</h3><ul><li>Inibidores da bomba de prótons (omeprazol), antagonistas H2 (ranitidina, famotidina), antiácidos.</li></ul><h3>Diabetes mellitus</h3><ul><li>Classificação: tipo 1, tipo 2, gestacional e outros tipos.</li><li>Tratamento: insulinas (tipo 1 e casos do tipo 2), metformina, sulfonilureias (glibenclamida).</li></ul>'
};
var app=document.getElementById("app"),best={},st;
function home(){
  var h='<h1>💊 Quiz de Farmacologia</h1><p class="sub">Escolha um tema e teste seus conhecimentos. Baseado no Estudo Dirigido e na Atividade 01.</p><div class="grid">';
  C.forEach(function(c){var n=Q.filter(function(q){return q[0]==c.id}).length;
    h+='<button class="cat" onclick="start(\''+c.id+'\')"><span class="em">'+c.e+'</span><b>'+c.n+'</b><span>'+c.d+' · '+n+' questões</span>'+(best[c.id]!=null?'<i>Melhor: '+best[c.id]+'%</i>':'')+'</button>';});
  h+='<button class="cat" onclick="start(\'all\')"><span class="em">🏆</span><b>Simulado geral</b><span>Todas as questões embaralhadas · '+Q.length+'</span>'+(best.all!=null?'<i>Melhor: '+best.all+'%</i>':'')+'</button></div>';
  app.innerHTML=h;
}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function startQuiz(id){
  var qs=Q.filter(function(q){return id=="all"||q[0]==id});
  if(id=="all")qs=shuffle(qs.slice());
  st={id:id,qs:qs,i:0,s:0,wrong:[],done:false};show();
}
function show(){
  var q=st.qs[st.i],p=Math.round(st.i/st.qs.length*100);
  var h='<div class="top"><button class="back a back" onclick="home()">← Temas</button><span>Questão '+(st.i+1)+' de '+st.qs.length+'</span></div><div class="bar"><div style="width:'+p+'%"></div></div><div class="q"><h2>'+q[1]+'</h2><div id="opts">';
  q[2].forEach(function(o,k){h+='<button class="opt" onclick="pick('+k+')">'+o+'</button>'});
  h+='</div><div id="fb"></div></div>';
  app.innerHTML=h;window.scrollTo(0,0);
}
function pick(k){
  var q=st.qs[st.i],b=document.querySelectorAll(".opt");
  b.forEach(function(x,j){x.disabled=true;if(j==q[3])x.classList.add("ok");else if(j==k)x.classList.add("er")});
  var right=k==q[3];if(right)st.s++;else st.wrong.push(q);
  var last=st.i==st.qs.length-1;
  document.getElementById("fb").innerHTML='<div class="fb"><b>'+(right?"✅ Correto!":"❌ Não foi dessa vez.")+'</b> '+q[4]+'</div><button class="btn" onclick="next()">'+(last?"Ver resultado":"Próxima")+'</button>';
}
function next(){st.i++;if(st.i>=st.qs.length)result();else show()}
function result(){
  var p=Math.round(st.s/st.qs.length*100);if(best[st.id]==null||p>best[st.id])best[st.id]=p;
  var m=p>=80?"Excelente! 🎉":p>=60?"Bom trabalho! Revise os erros abaixo.":"Continue estudando, você chega lá! 📚";
  var h='<div class="q"><div class="score">'+st.s+'/'+st.qs.length+' ('+p+'%)</div><p style="text-align:center">'+m+'</p>';
  if(st.wrong.length){h+='<h3>Para revisar</h3>';st.wrong.forEach(function(q){h+='<div class="rev"><b>'+q[1]+'</b><br>Resposta: '+q[2][q[3]]+'<br><small>'+q[4]+'</small></div>'})}
  h+='<div class="row"><button class="btn" onclick="startQuiz(\''+st.id+'\')">Tentar de novo</button><button class="btn g" onclick="home()">Outros temas</button></div></div>';
  app.innerHTML=h;window.scrollTo(0,0);
}

function start(id){
  if(id=="all"||!S[id])return startQuiz(id);
  var c=C.filter(function(x){return x.id==id})[0];
  app.innerHTML='<div class="top"><button class="back a back" onclick="home()">← Temas</button><span>Resumo de estudo</span></div><div class="sum"><h2>'+c.e+' '+c.n+'</h2>'+S[id]+'<button class="btn" onclick="startQuiz(\''+id+'\')">Começar o quiz →</button></div>';
  window.scrollTo(0,0);
}
home();
