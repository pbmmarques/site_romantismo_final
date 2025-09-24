import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
const ConclusionPage = ({
  goBack
}) => {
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
  return <motion.div key="conclusao" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{
    duration: 0.6
  }} className="min-h-screen bg-gradient-to-br from-purple-800 via-indigo-800 to-blue-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.1%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] animate-pulse"></div>
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        <motion.button onClick={goBack} whileHover={{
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
      }} className="text-center">
          <Sparkles className="w-20 h-20 text-purple-300 mx-auto mb-6 animate-pulse" />
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-8 font-serif">
            Conclusão
          </h1>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl max-w-5xl mx-auto text-left">
            <h2 className="text-3xl font-bold text-purple-300 mb-6">Romantismo no século XXI: Como o movimento se manifesta nos dias de hoje?</h2>
            <div className="text-white/90 leading-relaxed space-y-4 text-lg">
              <p>A partir da coletânea de filmes analisados pelo grupo, é possível ponderar e concluir empiricamente que o romantismo, movimento originado no século XVIII, ainda se encontra presente nos dias de hoje. Em todas as narrativas que foram analisadas, encontramos temáticas como: a exaltação do amor idealizado, busca mais profunda pelo sentido da existência, valorização do que é subjetivo e emocionante, muitas vezes se contrapondo às ideias de racionalidade e às convenções coletivas. Valores como o utilitarismo, a funcionalidade, o valor monetário, o acúmulo de bens ou a linearidade da vida não são relevantes nas vivências das personagens principais.</p>
              <p>No entanto, há uma diferença notável no protagonismo feminino. As histórias que analisamos são todas narrativas heróicas, de aventura e superação, protagonizadas por mulheres jovens, fortes e representativas.</p>
              <p>Dessa forma, percebemos que mudanças estruturais em nossas hierarquizações sociais e em nossas dinâmicas de segregação por critérios de gênero vêm impactando de forma abrupta a literatura e as construções artísticas e culturais. É possível perceber que a influência de movimentos estéticos originados séculos atrás perdura até os dias hodiernos, mas com adição de noções mais igualitárias e inclusivas, tanto no acesso a essa arte, quanto na protagonização e construção dela. É fundamental que possamos incluir grupos sociais diversificados em todos os setores da cultura para que possamos construir sociedades mais cultas, honestas, valorizadas e fraternas.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>;
};
export default ConclusionPage;