import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Castle, Heart, Snowflake, Waves, Feather } from 'lucide-react';
const HomePage = ({
  navigateTo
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
  return <motion.div key="home" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{
    duration: 0.6
  }} className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.1%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] animate-pulse"></div>
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        <motion.div initial={{
        opacity: 0,
        scale: 0.8
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="text-center mb-16">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <Castle className="w-24 h-24 text-yellow-300 animate-bounce" />
              <Sparkles className="w-8 h-8 text-pink-300 absolute -top-2 -right-2 animate-spin" />
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent mb-6 font-serif">
            Romantismo na Disney
          </h1>
          
          <p className="text-xl text-purple-200 mb-8 max-w-4xl mx-auto leading-relaxed">
            Criado por: Bernardo Mallet, Daniel Marques, Fernando Gonçales, Fernando Sadao e Pedro Gazire
          </p>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-5xl mx-auto border border-white/20 shadow-2xl">
            <p className="text-lg text-white leading-relaxed">Apesar de voltados para o público infantil, os filmes da Disney condensam camadas de complexidade e sentimentalismo que só podem ser compreendidas com uma análise profunda. Nesse site, você encontrará o destrinchamento de alguns filmes que achamos adequados para essa pesquisa, mostrando suas manifestações dos princípios do Romantismo - movimento artístico, literário e filosófico, originado entre os séculos XVIII e XIX. Nossa seleção permeia obras com diferentes planos de fundo e diferentes histórias a serem desvendadas. Bom proveito!</p>
          </div>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 50
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.6
      }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {[{
          name: 'A Bela e a Fera',
          icon: Heart,
          color: 'from-red-500 to-pink-500',
          page: 'bela-fera'
        }, {
          name: 'Enrolados',
          icon: Sparkles,
          color: 'from-yellow-500 to-orange-500',
          page: 'enrolados'
        }, {
          name: 'Frozen',
          icon: Snowflake,
          color: 'from-blue-400 to-cyan-400',
          page: 'frozen'
        }, {
          name: 'Moana',
          icon: Waves,
          color: 'from-teal-500 to-blue-500',
          page: 'moana'
        }, {
          name: 'Pocahontas',
          icon: Feather,
          color: 'from-green-500 to-emerald-500',
          page: 'pocahontas'
        }].map((movie, index) => <motion.button key={movie.name} onClick={() => navigateTo(movie.page)} whileHover={{
          scale: 1.05,
          y: -10
        }} whileTap={{
          scale: 0.95
        }} initial={{
          opacity: 0,
          y: 50
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5,
          delay: 0.8 + index * 0.1
        }} className={`bg-gradient-to-br ${movie.color} p-8 rounded-3xl shadow-2xl border border-white/20 backdrop-blur-lg hover:shadow-3xl transition-all duration-300 group`}>
              <movie.icon className="w-16 h-16 text-white mx-auto mb-4 group-hover:animate-bounce" />
              <h3 className="text-2xl font-bold text-white">{movie.name}</h3>
            </motion.button>)}
        </motion.div>

        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 0.8,
        delay: 1.2
      }} className="text-center mb-8">
          <p className="text-xl text-purple-200 mb-8 max-w-4xl mx-auto">
            Depois da exploração dos diferentes contos, sugerimos que o leitor acesse a aba abaixo, que resume nosso projeto e apresenta importantes reflexões conclusivas.
          </p>
          
          <motion.button onClick={() => navigateTo('conclusao')} whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} className="bg-gradient-to-r from-purple-600 to-pink-600 px-12 py-6 rounded-full text-2xl font-bold text-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-300">
            Conclusão
          </motion.button>
        </motion.div>
      </div>
    </motion.div>;
};
export default HomePage;