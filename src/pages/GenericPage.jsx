import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const GenericPage = ({ pageKey, title, icon, gradient, goBack }) => {
  const pageVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 }
  };

  return (
    <motion.div
      key={pageKey}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.6 }}
      className={`min-h-screen ${gradient} relative overflow-hidden`}
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.1%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] animate-pulse"></div>
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        <motion.button
          onClick={goBack}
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
          className="text-center"
        >
          {React.createElement(icon, { className: "w-20 h-20 text-white mx-auto mb-6 animate-pulse" })}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 font-serif">
            {title}
          </h1>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 shadow-2xl max-w-4xl mx-auto">
            <p className="text-2xl text-white mb-8">
              🚧 Esta seção está em desenvolvimento! 🚧
            </p>
            <p className="text-lg text-white/80">
              O conteúdo para {title} será adicionado em breve. Enquanto isso, explore as outras seções disponíveis!
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default GenericPage;