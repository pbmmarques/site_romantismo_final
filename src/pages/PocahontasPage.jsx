import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Feather } from 'lucide-react';

const PocahontasPage = ({ goBack }) => {
  const [currentSubPage, setCurrentSubPage] = useState(null);

  const pageVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 }
  };

  const handleBack = () => {
    if (currentSubPage) {
      setCurrentSubPage(null);
    } else {
      goBack();
    }
  };

  return (
    <motion.div
      key="pocahontas"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-br from-emerald-900 via-green-800 to-yellow-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%22100%22%20height=%22100%22%20viewBox=%220%200%20100%20100%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath%20d=%22M25%2010%20L75%2050%20L25%2090%20Z%22%20fill=%22%23ffffff%22%20fill-opacity=%220.05%22/%3E%3C/svg%3E')] opacity-50"></div>
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        <motion.button
          onClick={handleBack}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="mb-8 flex items-center gap-2 bg-white/20 backdrop-blur-lg px-6 py-3 rounded-full text-white hover:bg-white/30 transition-all duration-300"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Feather className="w-20 h-20 text-green-300 mx-auto mb-6 animate-pulse" />
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-green-300 to-yellow-300 bg-clip-text text-transparent mb-4 font-serif">
            Pocahontas
          </h1>
          <p className="text-xl text-green-200">A harmonia entre homem, natureza e espírito</p>
        </motion.div>

        {!currentSubPage ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { title: 'Contextualização', subtitle: 'A história e seus temas', page: 'pocahontas-1' },
              { title: 'A história e o Romantismo', subtitle: 'Análise dos elementos', page: 'pocahontas-2' },
              { title: 'Análise de cenas', subtitle: 'Momentos-chave do filme', page: 'pocahontas-3' },
              { title: 'Análise de músicas', subtitle: 'Letras e significados', page: 'pocahontas-4' }
            ].map((tab, index) => (
              <motion.button
                key={tab.title}
                onClick={() => setCurrentSubPage(tab.page)}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="bg-gradient-to-br from-green-700/80 to-yellow-800/80 backdrop-blur-lg p-8 rounded-3xl border border-white/20 shadow-2xl hover:shadow-green-500/25 transition-all duration-300 group"
              >
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-green-200 transition-colors">
                  {tab.title}
                </h3>
                <p className="text-green-100">{tab.subtitle}</p>
              </motion.button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl"
          >
            {currentSubPage === 'pocahontas-1' && (
              <div>
                <h2 className="text-4xl font-bold text-green-300 mb-6">Contextualização</h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>O filme Pocahontas é uma animação da Disney lançada em 1995. Ele é inspirado na figura histórica de Pocahontas, uma indígena da tribo Powhatan que viveu no início do século XVII na região que hoje é a Virgínia, nos Estados Unidos. A história foca no encontro entre Pocahontas e o explorador inglês John Smith, retratando um romance entre eles e um forte conflito cultural entre os colonizadores europeus e os povos nativos americanos. O filme trabalha bastante com temas como contato entre culturas, respeito à natureza e busca pela paz em meio ao conflito.</p>
                </div>
              </div>
            )}
            
            {currentSubPage === 'pocahontas-2' && (
              <div>
                <h2 className="text-4xl font-bold text-green-300 mb-6">A história de Pocahontas e o Romantismo</h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>O filme apresenta uma forte relação com o Romantismo, movimento artístico e literário que marcou os séculos XVIII e XIX. Assim como nas obras românticas, a narrativa exalta a natureza, retratada não apenas como cenário, mas como personagem viva e espiritual, capaz de orientar as outras personagens. Pocahontas, conectada ao vento, aos rios, aos animais e à árvore Grandmother Willow, representa a harmonia entre ser humano e meio ambiente, refletindo o ideal romântico de fusão entre homem e natureza.</p>
                  <p>Outro ponto central é o amor entre Pocahontas e John Smith, um amor que é intenso e idealizado, mas também impossível, trazendo a marca romântica da paixão que enfrenta barreiras e termina em melancolia. É uma característica fundamental da estética romântica.</p>
                  <p>O filme também traz a oposição entre a pureza dos povos originários e a ganância dos colonizadores europeus, retomando o ideal do “bom selvagem” de Rousseau, muito valorizado no Romantismo. Enquanto os indígenas vivem em equilíbrio espiritual com a natureza, os colonizadores são guiados pelo materialismo e pela destruição, estabelecendo um contraste típico das narrativas românticas que opõem inocência e imoralidade, liberdade e opressão.</p>
                  <p>Além disso, Pocahontas incorpora o misticismo e a transcendência, já que a protagonista escuta os espíritos da natureza e segue visões que guiam suas escolhas. Esse recurso dialoga com o gosto romântico pelo fantástico, pelo sobrenatural e pela valorização da intuição sobre a razão. O desfecho do filme, marcado pela separação entre Pocahontas e John Smith, reforça a ligação com o Romantismo, não há um “felizes para sempre”, mas sim um final melancólico, que valoriza a intensidade da experiência vivida em vez da posse do amor. Assim, Pocahontas é profundamente romântico por sua exaltação da natureza, pela idealização do amor, pelo heroísmo da protagonista e pela presença da espiritualidade e da melancolia como forças que definem o destino humano.</p>
                </div>
              </div>
            )}
            
            {currentSubPage === 'pocahontas-3' && (
              <div>
                <h2 className="text-4xl font-bold text-green-300 mb-6">Análise de cenas</h2>
                <div className="text-white leading-relaxed space-y-6 text-lg">
                  <div className="bg-green-900/30 p-6 rounded-2xl border border-green-500/30">
                    <h3 className="text-2xl font-bold text-yellow-200 mb-4">Cena 1 – Pocahontas navegando no rio e ouvindo a natureza</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/4ee777d5b2c0d3d97db8a09b8e5137ca.png" alt="Pocahontas on her canoe in the river" className="rounded-lg my-4 w-full" />
                    <p>Quando Pocahontas desliza pela canoa, mergulha e se funde ao rio, a cena não é só de aventura: ela é um retrato de liberdade interior. O rio representa o fluxo da vida, com seus caminhos incertos e imprevisíveis, tema central no Romantismo, que valoriza a experiência emocional diante do destino. O rio pode ser visto como metáfora do próprio “espírito romântico”: imprevisível, rebelde contra a rigidez social e racionalista. Pocahontas, ao não escolher o “caminho reto” (sugerido por seu pai ao querer que ela se case com Kocoum), encarna a figura da heroína romântica, que prefere o risco da liberdade à segurança da tradição.</p>
                  </div>
                  <div className="bg-emerald-900/30 p-6 rounded-2xl border border-emerald-500/30">
                    <h3 className="text-2xl font-bold text-yellow-200 mb-4">Cena 2 – O encontro amoroso entre Pocahontas e John Smith</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/45c7691843daf9e60fa72b808242fb5b.png" alt="Pocahontas and John Smith meeting" className="rounded-lg my-4 w-full" />
                    <p>O amor surge como um choque entre dois mundos. Mais do que uma paixão romântica, é o encontro entre a liberdade (Pocahontas) e a dominação (Smith). Ainda assim, o sentimento que nasce transcende as diferenças culturais, representando o ideal romântico de união espiritual. O amor é retratado como destino inevitável, algo quase mágico (a flecha azul, o vento que os guia). É um amor impossível, pois o mundo não permite que ele se realize plenamente, característica típica do Romantismo, em que a dor do amor não consumado dá mais intensidade à experiência.</p>
                  </div>
                  <div className="bg-yellow-900/30 p-6 rounded-2xl border border-yellow-600/30">
                    <h3 className="text-2xl font-bold text-yellow-200 mb-4">Cena 3 – O confronto entre ingleses e nativos</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/bc058d3f95c8f72f162bb88a5dcea044.png" alt="Governor Ratcliffe leading the colonists" className="rounded-lg my-4 w-full" />
                    <p>A preparação para a batalha mostra o choque de duas visões de mundo. De um lado, a ganância europeia e sua relação utilitária com a terra. De outro, os nativos que encaram a terra como lar e entidade viva. Essa oposição remete ao maniqueísmo romântico: o indígena é idealizado como puro e inocente, enquanto o colonizador simboliza a corrupção e a violência. Essa visão também dialoga com o nacionalismo romântico, que valoriza as tradições originárias e rejeita a imposição estrangeira.</p>
                  </div>
                  <div className="bg-green-800/30 p-6 rounded-2xl border border-green-400/30">
                    <h3 className="text-2xl font-bold text-yellow-200 mb-4">Cena 4 – Pocahontas impedindo a execução de John Smith</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/96610f74e6af0a46e5fe837214189327.png" alt="Pocahontas saving John Smith" className="rounded-lg my-4 w-full" />
                    <p>A cena da execução é o ápice heroico. Pocahontas se lança entre o amado e a morte, arriscando-se em nome da vida e da paz. É a encarnação do heroísmo romântico: o indivíduo que age movido pelo coração, mesmo contra convenções sociais e riscos pessoais.</p>
                  </div>
                  <div className="bg-emerald-800/30 p-6 rounded-2xl border border-emerald-400/30">
                    <h3 className="text-2xl font-bold text-yellow-200 mb-4">Cena 5 – A despedida final</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/776a6d245d984e05021dc7b30b1521ec.png" alt="Pocahontas and John Smith's farewell" className="rounded-lg my-4 w-full" />
                    <p>John Smith parte e Pocahontas permanece. Eles se amam, mas a realidade social é mais forte que a união pessoal. O filme termina com separação e melancolia, e não com o “felizes para sempre”. O tom melancólico é uma marca romântica: a grandeza está em sentir profundamente, mesmo que doa.</p>
                  </div>
                </div>
              </div>
            )}

            {currentSubPage === 'pocahontas-4' && (
              <div>
                <h2 className="text-4xl font-bold text-green-300 mb-6">Análise de músicas</h2>
                <div className="text-white leading-relaxed space-y-6 text-lg">
                  <div className="bg-green-900/30 p-6 rounded-2xl border border-green-500/30">
                    <h3 className="text-2xl font-bold text-yellow-200 mb-4">Just Around The Riverbend</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/dd9fae9e0353d125e93154d5784b9dcc.png" alt="Pocahontas on her canoe" className="rounded-lg my-4 w-full" />
                    <div className="bg-black/30 p-4 rounded-lg mb-4 font-mono text-green-200 text-sm max-h-60 overflow-y-auto">
                      <p>What I love most about river is:<br/>You can't step in the same river twice<br/>The water's always changing, always flowing<br/>But people, I guess can't live like that<br/>We all must pay a price<br/>To be save, we lose our chance of ever knowing<br/>What's around the riverbend<br/>Waiting just around the riverbend<br/>I look once more<br/>Just around the riverbend<br/>Beyond the shore<br/>Where the gulls fly free<br/>Don't know what for<br/>What I dream the day might send<br/>Just around the riverbend<br/>For me...<br/>Coming for me...<br/>I feel it there beyond those trees<br/>Or right behind these waterfalls<br/>Can I ignore that sound of distant drumming<br/>For a handsome sturdy husband<br/>Who builds handsome sturdy walls<br/>And never dream that something might be coming?<br/>Just around the riverbend<br/>Just around the riverbend<br/>I look once more<br/>Just around the riverbend<br/>Beyond the shore<br/>Somewhere past the sea<br/>Don't know what for<br/>Why do all my dreams extend<br/>Just around the riverbend?<br/>Just around the riverbend...<br/>Should I choose the smoothest course<br/>Steady as the beating drum?<br/>Should I marry Kocoum?<br/>Is all my dreaming at an end?<br/>Or do you still wait for me. Dream Giver<br/>Just around the riverbend?</p>
                    </div>
                    <p>Análise: Pocahontas canta sobre as escolhas de sua vida, usando o rio como metáfora para o destino. O rio simboliza a liberdade, a incerteza e o desejo de aventura, valores do espírito romântico. A personagem rejeita o “caminho reto” e previsível (casamento arranjado com Kocoum) indo atrás do risco e do mistério, mostrando independência e subjetividade.</p>
                  </div>
                  <div className="bg-emerald-900/30 p-6 rounded-2xl border border-emerald-500/30">
                    <h3 className="text-2xl font-bold text-yellow-200 mb-4">Colors Of The Wind</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/8bf144b957ffa5599c00dc19b04c912a.png" alt="Pocahontas and John Smith with the colors of the wind" className="rounded-lg my-4 w-full" />
                    <div className="bg-black/30 p-4 rounded-lg mb-4 font-mono text-green-200 text-sm max-h-60 overflow-y-auto">
                      <p>You think I'm an ignorant savage<br/>And you've been so many places<br/>I guess it must be so, but still<br/>I cannot see if the savage one is me<br/>How can there be so much that you don't know?<br/>You don't know<br/>You think you own whatever land you land on<br/>The Earth is just a dead thing you can claim<br/>But I know every rock and tree and creature<br/>Has a life, has a spirit, has a name<br/>You think the only people who are people<br/>Are the people who look and think like you<br/>But if you walk the footsteps of a stranger<br/>You'll learn things you never knew you never knew<br/>Have you ever heard the wolf cry to the blue corn Moon?<br/>Or asked the grinning bobcat why he grinned?<br/>Can you sing with all the voices of the mountain?<br/>Can you paint with all the colors of the wind?<br/>Can you paint with all the colors of the wind?<br/>Come run the hidden pine trails of the forest<br/>Come taste the Sun-sweet berries of the Earth<br/>Come roll in all the riches all around you<br/>And for once, never wonder what they're worth<br/>The rainstorm and the river are my brothers<br/>The heron and the otter are my friends<br/>And we are all connected to each other<br/>In a circle, in a hoop that never ends<br/>How high does the sycamore grow?<br/>If you cut it down<br/>Then you'll never know<br/>And you'll never hear the wolf cry to the blue corn Moon<br/>For whether we are white or copper-skinned<br/>We need to sing with all the voices of the mountains<br/>We need to paint with all the colors of the wind<br/>You can own the Earth and still<br/>All you'll own is earth until<br/>You can paint with all the colors of the wind</p>
                    </div>
                    <p>Análise: Pocahontas ensina a John Smith que a natureza é viva, espiritual e não pode ser possuída, criticando ter sido chamada de selvagem. A música fala sobre espiritualidade, subjetividade e união entre homem e natureza, valores importantes do romantismo - criticando, também, o materialismo europeu.</p>
                  </div>
                  <div className="bg-yellow-900/30 p-6 rounded-2xl border border-yellow-600/30">
                    <h3 className="text-2xl font-bold text-yellow-200 mb-4">If I Never Knew You</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/57e2ac252aa9683b263c5730dde32530.png" alt="Pocahontas and John Smith in a tender moment" className="rounded-lg my-4 w-full" />
                    <div className="bg-black/30 p-4 rounded-lg mb-4 font-mono text-green-200 text-sm max-h-60 overflow-y-auto">
                      <p>[John Smith]: If I never knew you<br/>If I never felt this love<br/>I would have no inkling of<br/>How precious life can be<br/>And if I never held you<br/>I would never have a clue<br/>How at last I find in you<br/>The missing part of me<br/>In this world so full of fear<br/>Full of raging lies<br/>I can see the truth so clear<br/>In your eyes, so dry your eyes<br/>And I'm so grateful to you<br/>I'd have lived my whole life through<br/>Lost forever<br/>If I never knew you<br/>[Pocahontas]: If I never knew you<br/>I'd be safe, but half as real<br/>Never knowing I could feel<br/>A love so strong and true<br/>And I'm so grateful to you<br/>I'd have lived my whole life through<br/>Lost forever<br/>If I never knew you<br/>[John Smith]I thought our love would be so beautiful<br/>[Pocahontas]Somehow we'd make the whole world bright<br/>[Both]I never knew that fear and hate could be so strong<br/>But they'd leave us where this whispers in the night<br/>But still my heart is saying we were right<br/>[Pocahontas] And if I never knew you<br/>[John Smith] There's no moment I regret<br/>[Pocahontas] And if I never knew you<br/>[John Smith] Since the moment that we met<br/>[Pocahontas] I would have no inkling of<br/>[John Smith] If our time has gone too fast<br/>[Pocahontas] How precious life can be<br/>[John Smith] I've lived at last...<br/>[Both] I thought our love would be so beautiful<br/>Somehow we'd make the whole world bright<br/>[Pocahontas] I thought our love would be so beautiful<br/>We turned the darkness into light<br/>[Both] And still my heart is saying we were right<br/>[John Smith] And if I never knew you<br/>I'd have lived my whole life through<br/>[Pocahontas] Empty as the sky<br/>[Both] Never knowing why<br/>Lost forever<br/>If I never knew you</p>
                    </div>
                    <p>Análise: A música é um dueto entre Pocahontas e John Smith, em que expressam como o amor mudou suas vidas, mesmo em pouco tempo. Fala sobre amor intenso, profundo e impossível, um dos temas centrais do romantismo. O tom melancólico reforça a estética romântica do amor que não termina em final feliz, mas em lembrança e dor.</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default PocahontasPage;