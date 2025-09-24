import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Snowflake } from 'lucide-react';
const FrozenPage = ({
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
  return <motion.div key="frozen" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{
    duration: 0.6
  }} className="min-h-screen bg-gradient-to-br from-blue-900 via-cyan-800 to-indigo-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.3%22%3E%3Cpath%20d=%22M30%205L32%2018L45%2018L35%2028L37%2041L30%2035L23%2041L25%2028L15%2018L28%2018Z%22/%3E%3C/g%3E%3C/svg%3E')] animate-pulse"></div>
      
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
          <Snowflake className="w-20 h-20 text-cyan-400 mx-auto mb-6" />
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4 font-serif">
            Frozen
          </h1>
          <p className="text-xl text-cyan-200">O poder do amor fraternal e da autodescoberta</p>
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
          subtitle: 'História e personagens',
          page: 'frozen-1'
        }, {
          title: 'Relação com o romantismo',
          subtitle: 'Análise dos elementos',
          page: 'frozen-2'
        }, {
          title: 'Análise de cenas',
          subtitle: 'Momentos-chave do filme',
          page: 'frozen-3'
        }, {
          title: 'Análise de músicas',
          subtitle: 'Letras e significados',
          page: 'frozen-4'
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
        }} className="bg-gradient-to-br from-cyan-600/80 to-blue-600/80 backdrop-blur-lg p-8 rounded-3xl border border-white/20 shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 group">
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
            {currentSubPage === 'frozen-1' && <div>
                <h2 className="text-4xl font-bold text-cyan-400 mb-6">Contextualização do filme</h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>Inspirado pela história "A Rainha da Neve", de 1844, escrito por Hans Christian, o filme "Frozen", de 2013, conta a história de duas irmãs, que crescem sem contato uma com a outra; Elsa esconde seus poderes de todos, conforme instruída por seus pais, e Anna não compreende esse afastamento total por parte da irmã.</p>
                  <p>A história se desenvolve quando as irmãs já são jovens adultas; no dia da coroação de Elsa, seus poderes são acidentalmente revelados, o que gera um inverno eterno, assusta a todos e culmina no isolamento completo da nova rainha em um palácio de gelo. A jornada de Anna em busca de sua irmã é permeada por obstáculos, novas relações, traições, conflitos internos e externos e, principalmente, a busca pelo amor verdadeiro.</p>
                </div>
              </div>}
            
            {currentSubPage === 'frozen-2' && <div>
                <h2 className="text-4xl font-bold text-cyan-400 mb-6">Relação com o romantismo</h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>"Frozen" se relaciona com o movimento do Romantismo por diversos meios. Primeiramente, a solidão retratada dos personagens protagonistas - Elsa, Anna e Kristoff - remete aos valores da primeira geração do Romantismo. No entanto, nenhum deles é feliz, nem consegue se encontrar na solidão, constantemente buscando uma forma de amenizar esses sentimentos individuais.</p>
                  <p>Elsa, desde pequena, esconde quem realmente é do povo; assim como na época do Romantismo, a sociedade impunha um padrão e uma forma cíclica de viver que não poderia ser quebrada por anormalidades. Assim, ela escondia quem realmente era, como indivíduo. Anna, por sua vez, era sozinha por ter sido afastada de sua irmã. Tentava chamá-la constantemente para brincar, como na música "Do you want to build a snowman", negando sua solidão; porém, novamente por conta da reclusão de sua irmã, forçada pelos padrões da sociedade, devia manter-se sozinha.</p>
                  <p>Por fim, Kristoff, que também era sozinho, resumido a um mero vendedor de gelo, tentava se apoiar na companhia de Sven, um animal. Dessa forma, acompanhamos a jornada na solitude de três personagens que, posteriormente se cruzam, e se encontram a partir do olhar e amor pelo outro, valores refletidos no Romantismo Social.</p>
                  <p>Além de Anna ser salvada pelo amor fraternal de Elsa, a rainha só consegue se encontrar quando percebe que o amor por Anna é o caminho para sua própria jornada em busca de sua identidade. Finalmente controla a beleza de seus poderes, rompendo com o maniqueísmo apontado no começo do filme, pelos trolls ("ao mesmo tempo que é belo, é extremamente perigoso, se não for contido"). Por fim, Kristoff só realmente se completa com o romance de Anna, compreendendo suas aflições e sentimentos mais profundos e subjetivos. Assim, o filme retrata uma certa crítica dos valores do Romantismo de primeira geração, exaltando os princípios do Romantismo Social, como o amor pelo outro e, principalmente, o amor fraternal.</p>
                </div>
              </div>}
            
            {currentSubPage === 'frozen-3' && <div>
                <h2 className="text-4xl font-bold text-cyan-400 mb-6">Análise de cenas</h2>
                <div className="text-white leading-relaxed space-y-6 text-lg">
                  <div className="bg-blue-900/30 p-6 rounded-2xl border border-blue-500/30">
                    <h3 className="text-2xl font-bold text-cyan-300 mb-4">Cena 1 - Isolamento completo de Elsa</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/01704619d64e2ec1da8f3c818e694d8e.png" alt="Elsa creating her ice palace" className="rounded-lg my-4 w-full" />
                    <p>Quando Elsa se isola em seu palácio de gelo e parece ter se encontrado, vemos uma clara evidência dos pensamentos do Romantismo da primeira geração: o indivíduo se encontraria quando na solitude, introspectivo e preso com seus próprios pensamentos. Frases ditas por Elsa, como "nunca soube do que eu era capaz" , ou "estou sozinha, mas estou livre" (na reprise da música "For the first time in forever") evidenciam esses valores. A rainha parece feliz, finalmente podendo ser ela mesma, repaginando seus cabelos e sua vestimenta, de forma que representassem quem era ela verdadeiramente.</p>
                  </div>
                  <div className="bg-cyan-900/30 p-6 rounded-2xl border border-cyan-500/30">
                    <h3 className="text-2xl font-bold text-cyan-300 mb-4">Cena 2 - A visita de Ana</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/eaa128f6adf9b51efec8d211b387a122.png" alt="Anna visiting Elsa in her ice palace" className="rounded-lg my-4 w-full" />
                    <p>Conforme o desenvolvimento do filme, Elsa começa a se estressar por estar sozinha; se inicia a crítica aos pensamentos românticos da primeira geração. Após a visita de sua própria irmã no palácio de gelo, com a notícia do inverno eterno que fora causado, Elsa começa a ter conflitos internos, como esclarecidos na reprise da música "For the first time in forever", na fala "sou tão tola, não posso ser livre". Outro verso que evidencia esse sentimento é "não há escapatória para a tempestade dentro de mim". Assim, o filme apresenta uma clara crítica ao ideal do romantismo da primeira geração relacionado à valorização da solidão, refutando a falsa alegria e sensação de liberdade que Elsa outrora sentira.</p>
                  </div>
                  <div className="bg-indigo-900/30 p-6 rounded-2xl border border-indigo-500/30">
                    <h3 className="text-2xl font-bold text-cyan-300 mb-4">Cena 3 - O monstro de gelo</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/78dd4f36f7271f157a666cebfd07a8d5.png" alt="Elsa's ice monster, Marshmallow" className="rounded-lg my-4 w-full" />
                    <p>Quando Elsa cria um monstro de gelo para expulsar sua irmã e impedir que qualquer pessoa tenha contato com ela, a Disney genialmente personifica sua crítica ao romantismo da primeira geração. O monstro de gelo representa o lado ruim e obscuro da introspecção do indivíduo, que recusa o o contato com o outro, revelando uma faceta assombrosa da pessoa. Ao mesmo tempo, o fato dele ser feito de gelo é uma mostra da frieza que é gerada no coração da pessoa que se isola. Depois que Anna é expulsa do palácio de Elsa, a rainha repetidamente se diz "não sinta", justamente mostrando que o isolamento do indivíduo é um momento de negação sentimental e um momento difícil, mesmo para pessoas naturalmente introspectivas, como Elsa.</p>
                  </div>
                  <div className="bg-purple-900/30 p-6 rounded-2xl border border-purple-500/30">
                    <h3 className="text-2xl font-bold text-cyan-300 mb-4">Cena 4 - Cura de Ana</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/e6f33b9d7589a55cd33e8add14cc5c65.png" alt="Anna with the Trolls" className="rounded-lg my-4 w-full" />
                    <p>Anna é levada aos Trolls, por ter sido atingida por sua irmã, Elsa, no coração. Como mencionado no início do filme "o coração é mais difícil, mas a cabeça pode ser facilmente persuadida". Quando Anna havia sido atingida pela frieza na cabeça, quando criança, a cura foi simples. No entanto, a presença da frieza no coração não era tão simples: para ser desfeita, requisitava um ato de amor verdadeiro. Precisava de uma ação de outra pessoa para o restabelecimento de sua saúde. Entram, nesse momento, os valores do Romantismo Social: o verdadeiro amor não era aquele alcançado pelo indivíduo, sozinho, mas aquele sentido por um, em relação ao outro.</p>
                  </div>
                  <div className="bg-blue-800/30 p-6 rounded-2xl border border-blue-400/30">
                    <h3 className="text-2xl font-bold text-cyan-300 mb-4">Cena 5 - Encontrando o amor verdadeiro</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/93c9e8f0f92ae921d2f35631c26c85bd.png" alt="Elsa and Anna embracing" className="rounded-lg my-4 w-full" />
                    <p>Depois de ser traída por Hans e recusando o encontro de Kristoff, Anna vai proteger sua irmã da morte e, nesse momento, congela completamente. Elsa abraça o gelo e Anna volta ao normal. Fica clara a mensagem do filme: o amor verdadeiro não é um romance, ou a procura por um príncipe perfeito, mas o amor fraternal, entre Anna e Elsa. Esse ponto é pivotal no Romantismo Social: a beleza está no olhar para o outro, no compreendimento de suas aflições e, assim, no amor entre irmãos. É nesse momento da história, também, que Elsa repete para si mesma “mas é claro, o amor!”, finalmente conseguindo, verdadeiramente, controlar seus poderes, acabando com o inverno eterno. Assim, a rainha não se encontra quando sozinha, mas quando é apoiada por Anna e se sente amada verdadeiramente pela irmã, da forma como ela é.</p>
                  </div>
                </div>
              </div>}

            {currentSubPage === 'frozen-4' && <div>
                <h2 className="text-4xl font-bold text-cyan-400 mb-6">Análise de músicas</h2>
                <div className="text-white leading-relaxed space-y-6 text-lg">
                  <div className="bg-blue-900/30 p-6 rounded-2xl border border-blue-500/30">
                    <h3 className="text-2xl font-bold text-cyan-300 mb-4">Let It Go</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/c9a7aee8f23e731e583f29877680e7b4.png" alt="Elsa singing Let It Go" className="rounded-lg my-4 w-full" />
                    <div className="bg-black/30 p-4 rounded-lg mb-4 font-mono text-cyan-200 text-sm max-h-60 overflow-y-auto">
                      <p>The snow glows white on the mountain tonight<br />
                      Not a footprint to be seen<br />
                      A kingdom of isolation<br />
                      And it looks like I'm the queen<br />
                      The wind is howling<br />
                      Like this swirling storm inside<br />
                      Couldn't keep it in<br />
                      Heaven knows I tried<br />
                      Don't let them in, don't let them see<br />
                      Be the good girl you always have to be<br />
                      Conceal, don't feel<br />
                      Don't let them know<br />
                      Well, now they know<br />
                      Let it go, let it go<br />
                      Can't hold it back anymore<br />
                      Let it go, let it go<br />
                      Turn away and slam the door<br />
                      I don't care<br />
                      What they're going to say<br />
                      Let the storm rage on<br />
                      The cold never bothered me anyway<br />
                      It's funny how some distance<br />
                      Makes everything seem small<br />
                      And the fears that once controlled me<br />
                      Can't get to me at all<br />
                      It's time to see what I can do<br />
                      To test the limits and break through<br />
                      No right, no wrong<br />
                      No rules for me<br />
                      I'm free<br />
                      Let it go, let it go<br />
                      I am one with the wind and sky<br />
                      Let it go, let it go<br />
                      You'll never see me cry<br />
                      Here I stand<br />
                      And here I'll stay<br />
                      Let the storm rage on<br />
                      My power flurries through the air into the ground<br />
                      My soul is spiraling in frozen fractals all around<br />
                      And one thought crystallizes like an icy blast<br />
                      I'm never going back<br />
                      The past is in the past<br />
                      Let it go, let it go<br />
                      And I'll rise like the break of dawn<br />
                      Let it go, let it go<br />
                      That perfect girl is gone<br />
                      Here I stand<br />
                      In the light of day<br />
                      Let the storm rage on<br />
                      The cold never bothered me anyway</p>
                    </div>
                    <p>A música “Let it go” é uma reflexão do romantismo da primeira geração. Elsa finalmente está isolada, sozinha, e se sente livre, exaltando a libertação do indivíduo. No verso “um reinado de isolamento - e parece que eu sou a rainha” é revelado o sentimento dela nesse novo contexto, reinando sobre sua identidade. Outro verso mostra que ela tentou esconder quem era para os outros, mas isso não foi possível: “não consegui conter-me - céus sabem que tentei”. Dessa maneira, isolada, pode ter liberdade: “É hora de ver o que posso fazer - Testar os limites e superá-los - Sem certo, sem errado - Sem regras para mim - Estou livre”.</p>
                  </div>
                  <div className="bg-cyan-900/30 p-6 rounded-2xl border border-cyan-500/30">
                    <h3 className="text-2xl font-bold text-cyan-300 mb-4">For the First Time in Forever (Reprise)</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/154c5b07778ae90806a492653fb790bc.png" alt="Elsa during the reprise of For the First Time in Forever" className="rounded-lg my-4 w-full" />
                    <div className="bg-black/30 p-4 rounded-lg mb-4 font-mono text-cyan-200 text-sm max-h-60 overflow-y-auto">
                      <p>You've kind of set off an eternal winter<br />
                      Everywhere<br />
                      [Elsa]<br />
                      Everywhere?<br />
                      [Anna ]<br />
                      It's okay, you can just unfreeze it<br />
                      [Elsa]<br />
                      No, I can't<br />
                      I, I don't know how!<br />
                      [Anna ]<br />
                      Sure you can! I know you can!<br />
                      'Cause for the first time in forever<br />
                      [Elsa]<br />
                      Oh, I'm such a fool!<br />
                      I can't be free!<br />
                      [Anna ]<br />
                      You don't have to be afraid<br />
                      [Elsa]<br />
                      No escape from the storm inside of me!<br />
                      [Anna ]<br />
                      We can work this out together!<br />
                      [Elsa]<br />
                      I can't control the curse!<br />
                      [Anna ]<br />
                      We'll reverse the storm you've made<br />
                      [Elsa]<br />
                      Anna , please, you'll only make it worse!<br />
                      [Anna ]<br />
                      Don't panic!<br />
                      [Elsa]<br />
                      There's so much fear!<br />
                      [Anna ]<br />
                      We'll make the Sun shine bright!<br />
                      [Elsa]<br />
                      You're not safe here!<br />
                      [Anna ]<br />
                      We can face this thing together!<br />
                      [Elsa]<br />
                      No!<br />
                      [Anna ]<br />
                      We can change this winter weather!<br />
                      [Elsa]<br />
                      Aah<br />
                      [Anna ]<br />
                      And everything will be all right<br />
                      [Elsa]<br />
                      I can't!</p>
                    </div>
                    <p>A reprise da música “For the first time in forever” reflete a crítica ao romantismo de primeira geração. Com frases como “sou tão tola - não posso ser livre”, ou “não consigo conter a tempestade dentro de mim”, essa crítica fica clara: havia uma falsa sensação de liberdade e alegria na solidão, que levou pouco tempo para ser refutada. Mesmo assim, Elsa nega a proposta de ajuda de sua irmã, persistindo com os pensamentos românticos: “[Anna] Podemos enfrentar isso juntas - [Elsa] Não!”</p>
                  </div>
                  <div className="bg-indigo-900/30 p-6 rounded-2xl border border-indigo-500/30">
                    <h3 className="text-2xl font-bold text-cyan-300 mb-4">Fixer Upper</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/5abecb3c50feea3293639f6ea34ebce7.png" alt="Anna and Kristoff with the Trolls" className="rounded-lg my-4 w-full" />
                    <div className="bg-black/30 p-4 rounded-lg mb-4 font-mono text-cyan-200 text-sm max-h-60 overflow-y-auto">
                      <p>So he's a bit of a fixer-upper<br />
                      So he's got a few flaws<br />
                      [Female Troll 2]<br />
                      Like his peculiar brain, dear?<br />
                      [Male Troll 2]<br />
                      His thing with the reindeer<br />
                      [Troll Duet]<br />
                      That's a little outside of nature's laws!<br />
                      [Small Group of Trolls]<br />
                      So he's a bit of a fixer-upper<br />
                      But this we're certain of<br />
                      You can fix this fixer-upper<br />
                      Up with a little bit of love!<br />
                      [Kristoff]<br />
                      Can we, please, just<br />
                      Stop talking about this?<br />
                      We've got a real, actual problem here<br />
                      [Bulda]<br />
                      I'll say! So tell me, dear<br />
                      Is it the way that he runs scared?<br />
                      [Male Troll 3]<br />
                      Or that he's socially impaired?<br />
                      [Troll Child]<br />
                      Or that he only likes to tinkle in the woods?<br />
                      [Cliff]<br />
                      Are you holding back your<br />
                      Fondness due to his unmanly blondness?<br />
                      [Female Trolls]<br />
                      Or the way he covers<br />
                      Up that he's the honest goods?<br />
                      [All Trolls]<br />
                      He's just a bit of a fixer-upper<br />
                      He's got a couple of bugs<br />
                      His isolation is confirmation<br />
                      Of his desperation for human hugs<br />
                      So he's a bit of a fixer-upper<br />
                      But we know what to do<br />
                      The way to fix up this fixer-upper<br />
                      Is to fix him up with you!</p>
                    </div>
                    <p>A música “Fixer upper” reflete ideais do Romantismo Social. O apontamento dos defeitos de Kristoff são relacionados à imposição da realidade nesse momento do romantismo: A realidade é que ele é imperfeito, e a completude virá com o amor do outro, nesse caso, de Ana. São listados seus defeitos e, em seguida, diz-se “Então ele precisa de uns reparos - Mas disso estamos certos - Você pode consertá-lo - Com um pouco de amor!”, ou “Então ele precisa de uns reparos - Mas sabemos o que fazer - O jeito de consertá-lo - É arranjá-lo com você!”.</p>
                  </div>
                </div>
              </div>}
          </motion.div>}
      </div>
    </motion.div>;
};
export default FrozenPage;