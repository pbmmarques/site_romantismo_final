
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Waves } from 'lucide-react';
const MoanaPage = ({
  goBack
}) => {
  const [currentSubPage, setCurrentSubPage] = useState(null);
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 50
    },
    animate: {
      opacity: 1,
      y: 0
    },
    exit: {
      opacity: 0,
      y: -50
    }
  };
  const handleBack = () => {
    if (currentSubPage) {
      setCurrentSubPage(null);
    } else {
      goBack();
    }
  };
  return <motion.div key="moana" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{
    duration: 0.6
  }} className="min-h-screen bg-gradient-to-br from-teal-800 via-blue-800 to-cyan-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.1%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] animate-pulse"></div>
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        <motion.button onClick={handleBack} whileHover={{
        scale: 1.1
      }} whileTap={{
        scale: 0.9
      }} className="mb-8 flex items-center gap-2 bg-white/20 backdrop-blur-lg px-6 py-3 rounded-full text-white hover:bg-white/30 transition-all duration-300">
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </motion.button>

        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }} className="text-center mb-12">
          <Waves className="w-20 h-20 text-cyan-300 mx-auto mb-6 animate-pulse" />
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent mb-4 font-serif">
            Moana
          </h1>
          <p className="text-xl text-cyan-200">Um Mar de Aventuras e a busca pela identidade</p>
        </motion.div>

        {!currentSubPage ? <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 0.6,
        delay: 0.3
      }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{
          title: 'Contextualização',
          subtitle: 'A jornada de Moana',
          page: 'moana-1'
        }, {
          title: 'Relação com o Romantismo',
          subtitle: 'Análise dos princípios',
          page: 'moana-2'
        }, {
          title: 'Análise de Músicas',
          subtitle: 'Letras e significados',
          page: 'moana-3'
        }, {
          title: 'Análise de Imagens',
          subtitle: 'O mar como personagem',
          page: 'moana-4'
        }].map((tab, index) => <motion.button key={tab.title} onClick={() => setCurrentSubPage(tab.page)} whileHover={{
          scale: 1.05,
          y: -5
        }} whileTap={{
          scale: 0.95
        }} initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5,
          delay: 0.5 + index * 0.1
        }} className="bg-gradient-to-br from-cyan-600/80 to-blue-700/80 backdrop-blur-lg p-8 rounded-3xl border border-white/20 shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 group">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-200 transition-colors">
                  {tab.title}
                </h3>
                <p className="text-cyan-100">{tab.subtitle}</p>
              </motion.button>)}
          </motion.div> : <motion.div initial={{
        opacity: 0,
        x: 50
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.6
      }} className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            {currentSubPage === 'moana-1' && <div>
                <h2 className="text-4xl font-bold text-cyan-300 mb-6">Contextualização do filme</h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>Moana é um filme que conta a história de uma garota (Moana) e seu povo, Motunui, localizado em uma região fictícia da Polinésia Francesa. O povo é uma comunidade originária que se sustenta da pesca e extrativismo, altamente dependente de recursos naturais. Seu pai é o líder da comunidade. A personagem principal tem uma relação forte com o mar e, no entanto, não pode realizar seu sonho de atravessar o recife de corais para descobrir a imensidão do oceano aberto. Sua aventura começa quando seu povo começa a perceber que há algo estranho com os cocos e os peixes da região. Começa uma crise. Moana, assim, desafia os comandos de seu pai e, corajosa, vai em busca da salvação de seu povo. Para isso, navega um verdadeiro “Mar de Aventuras”.</p>
                </div>
              </div>}
            
            {currentSubPage === 'moana-2' && <div>
                <h2 className="text-4xl font-bold text-cyan-300 mb-6">Relação com o Romantismo</h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>Mesmo não sendo tradicionalmente associada a ele, a história de Moana  traduz muito do que são os princípios do Romantismo, movimento literário originado em resposta à gênese do capitalismo no século XVIII. Nesse contexto, o romântico seria aquele que se desvincula dos valores utilitaristas da sociedade burguesa capitalista para ir de encontro a uma vida totalmente diferente em seus princípios. Vida em que a noção de liberdade é absoluta e em que é necessário ter coragem para mergulhar em profundezas de vivência dentro das quais qualquer um se torna suscetível a momentos de solidão física e espiritual. Dessa forma, a chave para a vida se torna buscar a solitude em meio a uma natureza abismal por conta própria, podendo chegar ao estado de reconhecimento da identidade própria: a completude. </p>
                  <p>Nessa linha, Moana  vai de encontro ao seu desejo quando decide se aventurar por além dos recifes dos domínios de Motunui. Essa é uma escolha que a jovem toma no momento em que permite a prevalência do impulso em relação à razão, um dos cernes do movimento literário romântico original. Dessa maneira, o objetivo de sua experiência se torna escutar seu coração, perseguindo suas vontades no sentido de descobrir seu mundo e de se redescobrir dentro dele. A ilha não poderia servir para ela. </p>
                  <p>Além disso, todos ali tinham uma função de trabalho que seria passada de geração em geração, assim basicamente determinando uma noção cíclica para a vida das famílias da região. Nesse sentido, o status-quo da ilha poderia ser comparado à dinâmica das sociedades pré-capitalistas, nas quais a própria identificação dos indivíduos – sobrenomes – se dava por uma caracterização geracional atribuída pela função. </p>
                  <p>Ademais, Moana  mostra uma conexão quase que pessoal com os mares. Nessa linha, o mar se torna uma personagem, mas não uma que se diferencia da aventureira. Na verdade, é como se o “Oceano” (como é chamado por ela no próprio filme) fosse como um complemento dela, uma parte dela que é verdadeiramente natural e que, assim, só poderia se dar enquanto durasse o contato da personagem com o elemento natural. O amparo da personagem somente se concretiza quando ela está no mar. </p>
                  <p>Por último, é necessário falar sobre os elementos “oceano” e “natureza” por suas definições factuais. Da perspectiva da personagem principal, o mar, de início, parece amedrontador. Sua primeira navegação é um fracasso. O oceano revolto, desconhecido e noturno não permitiu que Moana  chegasse ao mar aberto. Isso mostra que a necessidade de chegar ao momento de prazer nem sempre é suprida. Afinal – e já chegando ao segundo ponto – navegar é vagar, sem necessariamente saber exatamente para onde se vai, sempre imerso no meio natural. Os prazeres estão em se aproximar dos perigos, em se aproximar da morte, em viver a uma intensidade que torna o caminho interessante. É essa a beleza do romantismo, que definitivamente está contida no enredo de “Moana: um Mar de Aventuras”.     interessante. É essa a beleza do romantismo, que definitivamente está contida no enredo de “Moana: um Mar de Aventuras”.</p>
                </div>
              </div>}
            
            {currentSubPage === 'moana-3' && <div>
                <h2 className="text-4xl font-bold text-cyan-300 mb-6">Análise de Músicas - Saber Quem Sou</h2>
                <div className="text-white leading-relaxed space-y-6 text-lg">
                  <div className="bg-blue-900/30 p-6 rounded-2xl border border-blue-500/30">
                    <h3 className="text-2xl font-bold text-cyan-200 mb-4">Saber Quem Sou (traduzida)</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/c8493fb836b1e60a54687fd0a8d53ff8.png" alt="Moana singing" className="rounded-lg my-4 w-full" />
                    <div className="bg-black/30 p-4 rounded-lg mb-4 font-mono text-cyan-200 text-sm max-h-60 overflow-y-auto">
                      <p>Aqui sempre, sempre à beira da água<br />
                      Desde quando eu me lembro<br />
                      Não consigo explicar<br />
                      Tento não causar nenhuma mágoa<br />
                      Mas sempre volto pra água<br />
                      Mas não posso evitar<br />
                      Tento obedecer, não olhar pra trás<br />
                      Sigo meu dever, não questiono mais<br />
                      Mas pra onde vou quando vejo estou onde eu sempre quis<br />
                      O horizonte me pede pra ir tão longe<br />
                      Será que eu vou?<br />
                      Ninguém tentou<br />
                      Se as ondas se abrirem pra mim de verdade<br />
                      Com o vento eu vou<br />
                      Se eu for não sei ao certo quão longe eu vou<br />
                      Eu sou moradora dessa ilha<br />
                      Todos vivem bem na ilha<br />
                      Tudo tem o seu lugar<br />
                      Sei que cada cidadão da ilha<br />
                      Tem função nessa ilha<br />
                      Talvez seja melhor tentar<br />
                      Posso liderar o meu povo então<br />
                      E desempenhar essa tal missão<br />
                      Mas não sei calar o meu coração<br />
                      Por que sou assim?<br />
                      Essa luz que do mar bate em mim me invade<br />
                      Será que eu vou?<br />
                      Ninguém tentou<br />
                      E parece que a luz chama por mim e já sabe<br />
                      Que um dia eu vou<br />
                      Vou atravessar para além do mar<br />
                      O horizonte me pede pra ir tão longe<br />
                      Será que eu vou?<br />
                      Ninguém tentou<br />
                      Se as ondas abrirem pra mim de verdade<br />
                      Um dia eu vou saber quem sou</p>
                    </div>
                    <h3 className="text-2xl font-bold text-cyan-200 mb-4">Trecho 1</h3>
                    <p>“…Aqui sempre, sempre à beira da água / Desde quando eu me lembro…”</p>
                    <p>Os dois primeiros versos já demonstram uma relação da personagem (nível de indivíduo) com a natureza. É um laço longínquo e de intensidade tão forte que se torna uma característica determinante na própria personalidade da jovem Moana. A todo o momento, lida com as sensações de imaginação, sensibilidade, vontade pelo prazer e exaltação das emoções em relação à razão. A atratividade do mar para ela é algo intrínseco da personagem.</p>
                  </div>
                  <div className="bg-cyan-900/30 p-6 rounded-2xl border border-cyan-500/30">
                    <h3 className="text-2xl font-bold text-cyan-200 mb-4">Trecho 2</h3>
                    <p>“…Não consigo explicar…”</p>
                    <p>Já o terceiro demonstra a internalização do sentimento. É algo que vem de dentro, que se sente e que não se pode facilmente compreender a origem. Mas será que é necessário explicar, mesmo sendo algo tão próprio do indivíduo? Esse sofrimento se encerra durante a jornada pelo encontro com a natureza e a completude.</p>
                  </div>
                  <div className="bg-teal-900/30 p-6 rounded-2xl border border-teal-500/30">
                    <h3 className="text-2xl font-bold text-cyan-200 mb-4">Trecho 3</h3>
                    <p>“…Tento obedecer…Sigo meu dever…”</p>
                    <p>Os versos em sequência contam sobre a expectativa externa que existe e que, de alguma forma, moldam um tanto das expectativas e desejos da personagem. Mas esses são seus verdadeiros desejos? Moana encontra-se num dilema: seguir seus sonhos ou realizar a manutenção do status-quo de sua família e povo, aceitando seu cargo de poder?</p>
                  </div>
                  <div className="bg-blue-800/30 p-6 rounded-2xl border border-blue-400/30">
                    <h3 className="text-2xl font-bold text-cyan-200 mb-4">Trecho 4</h3>
                    <p>“…Eu sou moradora dessa ilha…Sei que cada cidadão da ilha…Tem função nessa ilha”</p>
                    <p>Já nesses versos mais adiante, percebemos que Moana não está buscando uma alienação em relação à sua ilha, pelo contrário. O que mais quer é ter certeza de que não pertence ao lugar de onde veio e onde seus conterrâneos esperam que ela governe. Isso se dá assim como no romantismo: para questionar, é preciso conhecer!</p>
                  </div>
                  <div className="bg-indigo-900/30 p-6 rounded-2xl border border-indigo-500/30">
                    <h3 className="text-2xl font-bold text-cyan-200 mb-4">Trecho 5</h3>
                    <p>“…O horizonte me pede pra ir tão longe…Se as ondas se abrirem…Com o vento eu vou…”</p>
                    <p>Por fim, nessas linhas estão contidos elementos da natureza de forma clara e explícita. Está tudo conectado e as relações com o romantismo são múltiplas.</p>
                  </div>
                </div>
              </div>}

            {currentSubPage === 'moana-4' && <div>
                <h2 className="text-4xl font-bold text-cyan-300 mb-6">Análise de Imagens </h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>Pescadores no Mar/William Turner/1796</p>
                  <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/40ed039f179edcddc9887238e2c77d08.jpg" alt="A ship in a stormy sea at night" className="rounded-lg my-4 w-full" />
                  <p>Na imagem, não existe a ideia de pertencimento e de homogeneidade entre os elementos humanos (embarcações) e o natural. O mar é revolto e proporciona um grande desafio aos velejadores, assim como ocorre em Moana. Existe, dessa forma, uma atemporalidade na questão do atravessamento de um momento solidão que é anterior à sensação de conquista da completude. A natureza se mostra indomável e ameaçadora, não simétrica e contida como nos desenhos humanistas. A imagem, bem como os momentos das navegações primordiais no filme retratadas, contém caráter romântico, aproximando o navio do observador e representando a embarcação como o indivíduo que se propõe a ir de encontro com a solidão num meio instável que é o mar, mas que é onde poderá tomar um rumo livre e singular, submetendo-se aos valores subjetivos e imaginativos do que é se sentir próximo à natureza selvagem.
            </p>
                  <p>Te Kã (acima) e Te Fiti (abaixo)</p>
                  <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/bc61834923fb4682c724869b07b9e89e.png" alt="Te Ka and Te Fiti" className="rounded-lg my-4 w-full" />
                  <p>Nesse momento, é necessário destacar alguns pontos sobre o enredo do filme. De forma simplificada, Moana precisa passar pela aventura de derrotar o titã de fogo “Te Kã” para que possa restaurar o coração de “Te Fiti”, assim restabelecendo a harmonia dos ecossistemas polinésios. Assim, a relação com o romantismo da primeira geração já está dada: é fundamental se desvincular de seu estado de espírito vigente para então ir de encontro com uma natureza devastante e incontrolável, depois passando por perigos e tornando a linha entre vida e morte cada vez mais tênue para, assim – e finalmente –, chegar ao estado de solitude, restabelecendo a paz interior. Magnífico!</p>
                </div>
              </div>}
          </motion.div>}
      </div>
    </motion.div>;
};
export default MoanaPage;
