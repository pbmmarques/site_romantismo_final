import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
const TangledPage = ({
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
  return <motion.div key="enrolados" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{
    duration: 0.6
  }} className="min-h-screen bg-gradient-to-br from-green-800 via-yellow-700 to-orange-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2280%22%20height=%2280%22%20viewBox=%220%200%2080%2080%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22%23ffd700%22%20fill-opacity=%220.2%22%3E%3Cpath%20d=%22M40%2010L45%2025L60%2025L48%2035L53%2050L40%2043L27%2050L32%2035L20%2025L35%2025Z%22/%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
      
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
          <Sparkles className="w-20 h-20 text-yellow-400 mx-auto mb-6" />
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-4 font-serif">
            Enrolados
          </h1>
          <p className="text-xl text-yellow-200">A magia da natureza e do amor transformador</p>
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
          title: 'Introdução rápida ao filme e síntese',
          subtitle: 'Contexto e história',
          page: 'enrolados-1'
        }, {
          title: 'Como o romantismo surge no filme?',
          subtitle: 'Elementos românticos',
          page: 'enrolados-2'
        }, {
          title: 'Descrição e análise de cenas e músicas',
          subtitle: 'Momentos emblemáticos',
          page: 'enrolados-3'
        }, {
          title: 'Conclusão',
          subtitle: 'Reflexões finais',
          page: 'enrolados-4'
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
        }} className="bg-gradient-to-br from-yellow-600/80 to-orange-600/80 backdrop-blur-lg p-6 rounded-3xl border border-white/20 shadow-2xl hover:shadow-yellow-500/25 transition-all duration-300 group">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-200 transition-colors">
                  {tab.title}
                </h3>
                <p className="text-yellow-100 text-sm">{tab.subtitle}</p>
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
            {currentSubPage === 'enrolados-1' && <div>
                <h2 className="text-4xl font-bold text-yellow-400 mb-6">Introdução rápida ao filme e síntese</h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>O filme Enrolados (Enrolados, de 2010), da Disney, é uma versão animada do conto de fadas "Rapunzel", dos Irmãos Grimm, de 1812. Dirigido por Nathan Greno e Byron Howard, ele mistura aventura, comédia e fantasia, com um visual inspirado na arte da Renascença italiana. A história conta sobre Rapunzel, uma princesa com poderes de cura nos cabelos, que é raptada logo após o nascimento, pela vilã do filme (Gothel). Ela a mantém presa numa torre na floresta para usar a magia e ficar jovem eternamente. A história se desenrola expondo origens românticas e demonstra as raízes desse movimento.</p>
                </div>
              </div>}
            
            {currentSubPage === 'enrolados-2' && <div>
                <h2 className="text-4xl font-bold text-yellow-400 mb-6">Como o romantismo surge no filme?</h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>O Romantismo do século 19, tinha como característica a enfatização do subjetivo e natural em oposição à lógica, e aparece em Enrolados como exposição da visão romântica presente nos contos dos Irmãos Grimm, inspiradas no Romantismo alemão. Relações como a de Rapunzel e Flynn exemplificam o ideal romântico de amor transformador e espontâneo, onde o desejo individual por liberdade e conexão supera barreiras sociais e racionais, ecoando temas de desejo proibido e redenção presentes no original de 1812.</p>
                  <p>Inspirações incluem o folclore como objeto para explorar o sobrenatural (o cabelo mágico como símbolo de vitalidade natural) e referências à cegueira metafórica do príncipe no conto Grimm, que representa a "visão romântica" — uma percepção intuitiva e emocional da realidade, adaptada no filme como momentos de iluminação interior.</p>
                  <p>Características românticas como a ênfase no sublime da natureza (florestas encantadas e lanternas flutuantes) e o individualismo heroico de Rapunzel, que rejeita o controle racional de Gothel em favor de impulsos passionais, atualizam esses elementos, transformando o conto em uma narrativa de autodescoberta emocional e harmonia com o mundo natural.</p>
                </div>
              </div>}
            
            {currentSubPage === 'enrolados-3' && <div>
                <h2 className="text-4xl font-bold text-yellow-400 mb-6">Descrição e análise de cenas e músicas</h2>
                <div className="text-white leading-relaxed space-y-6 text-lg">
                  <div className="bg-yellow-900/30 p-6 rounded-2xl border border-yellow-500/30">
                    <h3 className="text-2xl font-bold text-orange-300 mb-4">I See the Light - Cena das Lanternas</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/c9ad9da95c7dc8b9713a7ccda5874118.jpg" alt="Rapunzel and Flynn watching the lanterns" className="rounded-lg my-4 w-full" />
                    <p>Uma cena emblemática é a sequência das lanternas flutuantes no lago, acompanhada pela música "I See the Light", que exemplifica a exaltação romântica da natureza e do sublime. Rapunzel e Flynn, boiando em um barco sob um céu noturno, observam milhares de lanternas douradas se elevando como estrelas, simbolizando uma epifania emocional que transcende a razão — um momento de conexão intuitiva e amor à primeira vista, inspirado na "visão romântica" dos Grimm, onde a luz representa iluminação interior e superação da "cegueira" racional.</p>
                    <p>A canção, com letras como "And at last I see the light / And it's like the fog has lifted", reforça o individualismo romântico ao mostrar a transformação pessoal de ambos: Rapunzel abandona seu isolamento por uma paixão espontânea, enquanto Flynn revela vulnerabilidades, ecoando o desejo proibido do conto original que leva à redenção através do amor. Essa cena, com sua paleta de tons quentes e movimentos fluidos das lanternas, evoca o sublime romântico de pintores como Caspar David Friedrich, onde a natureza desperta emoções avassaladoras.</p>
                  </div>
                  <div className="bg-orange-900/30 p-6 rounded-2xl border border-orange-500/30">
                    <h3 className="text-2xl font-bold text-orange-300 mb-4">I've Got a Dream - Taverna Snuggly Duckling</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/037f468d1d948a9d28b3d02c14af5a64.png" alt="The thugs from the Snuggly Duckling tavern" className="rounded-lg my-4 w-full" />
                    <p>A cena da música "I've Got a Dream", ocorre na taverna Snuggly Duckling, um ambiente rústico habitado por bandidos de aparência intimidadora. Rapunzel e Flynn Rider, em fuga das autoridades, entram no local, inicialmente enfrentando hostilidade.</p>
                    <p>Contudo, a canção transforma a tensão em um momento de revelação emocional, no qual os homens da taverna expressam seus sonhos mais íntimos e inesperados: um deseja ser pianista, outro florista, outro mímico, enquanto Flynn confessa seu anseio por uma ilha própria.</p>
                    <p>Rapunzel, com sua empatia, incentiva essas aspirações, unindo o grupo em uma celebração coletiva de desejos pessoais. A ambientação da taverna, com sua estética rústica e calorosa, evoca o sublime romântico ao criar um espaço onde a natureza humana, com seus desejos mais profundos, se manifesta livremente. Assim, se manifestam os princípios centrais do Romantismo de primeira geração: a relevância da invidualidade de cada pessoa, contrapondo a padronização dos bandidos de aparência intimidadora como semelhantes. Cada um tem características e desejos pessoais únicos.</p>
                  </div>
                </div>
              </div>}
            
            {currentSubPage === 'enrolados-4' && <div>
                <h2 className="text-4xl font-bold text-yellow-400 mb-6">Conclusão</h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>Enrolados moderniza o Romantismo do século XIX, transformando o conto sombrio dos Irmãos Grimm em uma celebração vibrante de emoção, natureza e individualismo, onde relações como a de Rapunzel e Flynn servem como um impulso para a liberdade. Ao integrar referências folclóricas com cenas sublimes e músicas evocativas, o filme não só homenageia as raízes românticas do original, mas também as adapta para um público moderno, reforçando que o verdadeiro amor surge da paixão intuitiva e da harmonia com o mundo natural.</p>
                </div>
              </div>}
          </motion.div>}
      </div>
    </motion.div>;
};
export default TangledPage;