import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart } from 'lucide-react';
const BeautyAndTheBeastPage = ({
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
  return <motion.div key="bela-fera" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{
    duration: 0.6
  }} className="min-h-screen bg-gradient-to-br from-amber-900 via-red-900 to-purple-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%22100%22%20height=%22100%22%20viewBox=%220%200%20100%20100%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath%20d=%22M50%205L60%2035L90%2035L70%2055L80%2085L50%2070L20%2085L30%2055L10%2035L40%2035Z%22%20fill=%22%23ffd700%22%20fill-opacity=%220.1%22/%3E%3C/svg%3E')] opacity-30"></div>
      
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
          <Heart className="w-20 h-20 text-red-400 mx-auto mb-6 animate-pulse" />
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent mb-4 font-serif">
            A Bela e a Fera
          </h1>
          <p className="text-xl text-amber-200">Análise do Romantismo no clássico conto de amor transformador</p>
        </motion.div>

        {!currentSubPage ? <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 0.6,
        delay: 0.3
      }} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{
          title: 'Contextualização',
          subtitle: 'História e personagens do filme',
          page: 'bela-1'
        }, {
          title: 'Romantismo em Bela e a Fera',
          subtitle: 'Análise dos elementos românticos',
          page: 'bela-2'
        }, {
          title: 'Cenas e músicas',
          subtitle: 'Momentos emblemáticos analisados',
          page: 'bela-3'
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
        }} className="bg-gradient-to-br from-red-600/80 to-pink-600/80 backdrop-blur-lg p-8 rounded-3xl border border-white/20 shadow-2xl hover:shadow-red-500/25 transition-all duration-300 group">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-yellow-200 transition-colors">
                  {tab.title}
                </h3>
                <p className="text-red-100">{tab.subtitle}</p>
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
            {currentSubPage === 'bela-1' && <div>
                <h2 className="text-4xl font-bold text-red-400 mb-6">Contextualização</h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>O conto de "A Bela e a Fera", animada em 1991, se passa em um pequeno vilarejo da França, e relata a história de romance entre uma jovem mulher chamada Bela, e uma figura monstruosa apelidada a fera.</p>
                  <p>A então fera, foi antes um arrogante e egocêntrico príncipe, incapaz de amar alguém para além de si. Certo dia no inverno, uma velha de aparência feia, à oferece uma rosa, em troca de abrigo para o frio congelante, a qual o príncipe ridiculariza e recusa. Em seguida, a velha revela-se em uma linda mulher, e o amaldiçoa por sua falta de empatia, dizendo a ele que a beleza é interna. A maldição o transforma em uma Besta, e apenas se quebraria caso o mesmo aprendesse a amar o outro. Envergonhado de sua aparência, a fera se aliena em seu castelo, tendo apenas seus serventes objetos como companhia.</p>
                  <p>Não por coincidência de seu nome, Bela é caracterizada como uma mulher muito atraente, mas vista por todos do vilarejo como alguém 'esquisita', peculiar e diferente do resto. Em certas canções do filme, trata-se sua personalidade diferente como algo a se descartar, como um ponto negativo em contraponto a sua extrema beleza. Como parte de sua peculiaridade, Bela demonstra muito interesse pela leitura e escrita, considerado no cenário onde vivia como deselegante para uma mulher. Cansada dessa vida ordinária, Bela se questiona diversas vezes se há algo a mais para vida além do mundano. Sua diferença em relação ao resto da população também a faz questionar se há algo errado com ela.</p>
                  <p>Toda a população, presa na superficialidade da beleza física, não demonstraria o menor interesse à personagem caso sua formosura fosse pouco evidente. Isso é especialmente verdadeiro para o personagem Gaston, caçador habilidoso considerado atraente pela vila, que revela grande interesse em casar-se com Bela, justamente por sua beleza. Contudo, Gaston limita-se a enxergar Bela apenas por isso, inclusive se incomodando com o hábito da personagem de ler. Ao desenrolar da trama, Bela se encontra presa com a Fera e, por entender que a beleza é interior, se apaixona pelo monstro, o libertando de sua maldição.</p>
                </div>
              </div>}
            
            {currentSubPage === 'bela-2' && <div>
                <h2 className="text-4xl font-bold text-red-400 mb-6">Romantismo em Bela e a Fera</h2>
                <div className="text-white leading-relaxed space-y-4 text-lg">
                  <p>Existe um forte diálogo entre o filme a bela e a Fera com o movimento Romântico do século XIX, movimento esse que valoriza a subjetividade e a emoção, em direção oposta para aquilo que é racional, tratado pelo movimento iluminista e da burguesia.</p>
                  <p>A narrativa central, que apresenta o amor que se transforma entre a Bela e a Fera, reflete a crença romântica que o afeto é capaz de transformar, redimir e humanizar qualquer pessoa ou imagem. Foi apenas a partir do amor recíproco dos dois que a maldição foi quebrada e a imagem de uma Besta se transformou em um príncipe. É de se ressaltar que a evolução da fera passa por muito mais do que física, e que a mesma só representa a conclusão de tal.</p>
                  <p>A relação romântica travada entre os dois, simboliza o amor idealizado pelo romantismo. Isso fica evidente pois o amor de Bela ultrapassa o caráter físico do personagem, que exalta de suas virtudes interiores de bondade e curiosidade para se apaixonar pela Fera.</p>
                  <p>Para além do que é racional, uma linda mulher acaba se apaixonando por uma feia criatura, em contraponto da óbvia escolha pelo caçador, que representa a beleza física, mas se demonstra vazio por dentro. Bela não se conforma apenas por isso, e trava um conflito entre a razão e a emoção. Mais do que isso, a coletividade e pensamento único da população do vilarejo, representa a parte racional do pensamento. Eles valorizam aquilo que é rotineiro, trabalham e cantam em conjunto e não entendem a escolha de Bela pela Fera, inclusive o atacam. No entanto, Bela representa o lado romântico do pensamento, pois se destaca ao se separar e tomar a jornada individual e fora do óbvio, querendo algo a mais do que está na superfície.</p>
                  <p>Por fim, existe a idealização da natureza e do ambiente gótico, representado por cenários como o castelo sombrio da Fera. Estes cenários, por sua grandiosidade, são a idealização do mistério, fascínio do movimento romântico, pois são capazes de fugir da lógica e da explicação racional.</p>
                </div>
              </div>}
            
            {currentSubPage === 'bela-3' && <div>
                <h2 className="text-4xl font-bold text-red-400 mb-6">Cenas e músicas</h2>
                <div className="text-white leading-relaxed space-y-6 text-lg">
                  <div className="bg-red-900/30 p-6 rounded-2xl border border-red-500/30">
                    <h3 className="text-2xl font-bold text-yellow-300 mb-4">Beauty And The Beast - Belle</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/b29454dd3e57d97461a56c439c206058.png" alt="Belle in the village" className="rounded-lg my-4 w-full" />
                    <div className="bg-black/30 p-4 rounded-lg mb-4 font-mono text-yellow-200">
                      <p>"Look there she goes<br />A girl who's strange but special<br />A most peculiar mad'moiselle<br />It's a pity and a sin<br />She doesn't quite fit in<br />'Cause she really is a funny girl<br />A beauty but a funny girl<br />She really is a funny girl<br />That Belle!"</p>
                    </div>
                    <p>Este recorte, retirado da música 'Belle', que ocorre no início do filme, nos apresenta a personagem Bela enquanto a mesma passeia através do vilarejo. A música é cantada em conjunto, sendo o eu lírico a população, se direcionando a personagem principal. O trecho: “A girl who's strange but special - A most peculiar mad'moiselle - It's a pity and a sin - She doesn't quite fit in” revela o pensamento da população em relação a ela, e demonstra como a mesma, 'special' no sentido de diferente, é o que a torna menos atraente. </p>
                    <p>É citado "It's a pity and a sin", em tradução livre "É uma pena e um pecado", enfatiza sua falha de querer ser mais do que apenas bonita para a população. Isso representa aquilo discutido anteriormente, em que a população quer modelar quem Bela pode ser, enquanto a mesma segue seu próprio rumo, portanto sendo individual, representando um pensamento romântico.</p>
                  </div>
                  <div className="bg-pink-900/30 p-6 rounded-2xl border border-pink-500/30">
                    <h3 className="text-2xl font-bold text-yellow-300 mb-4">Beauty And The Beast - Belle Reprise</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/622c9ddf02a97fd36d02c16e5e43f8d0.png" alt="Belle singing the reprise" className="rounded-lg my-4 w-full" />
                    <div className="bg-black/30 p-4 rounded-lg mb-4 font-mono text-yellow-200">
                      <p>"I want adventure in the great wide somewhere<br />I want it more than I can tell<br />And for once it might be grand<br />To have someone understand<br />I want so much more than they've got planned"</p>
                    </div>
                    <p>A música aparece após Gaston propor um casamento pela primeira vez para Bela, que rapidamente o recusa. O trecho recortado, cantado por Bela, apresenta seu desejo de aventurar-se, desejo de ter e ser mais do que é ou do que foi pautado para ser. Isso é dito no trecho: “I want adventure in the great wide somewhere - I want it more than I can tell (...) I want so much more than they've got planned”</p>
                    <p>Este pensamento recai no caráter individual do sonho e busca de uma vida mais do que ordinária da pessoa, algo enfatizado no Romantismo. Em seguida, a música também reflete no teor melancólico do movimento, no sofrimento de não encontrar alguém igual a si, ainda que reflita a fala anterior: “And for once it might be grand - To have someone understand” (“E, pela primeira vez, pode ser maravilhoso ter alguém que realmente me compreenda.”)</p>
                  </div>
                  <div className="bg-purple-900/30 p-6 rounded-2xl border border-purple-500/30">
                    <h3 className="text-2xl font-bold text-yellow-300 mb-4">Cena Final - Transformação</h3>
                    <img src="https://horizons-cdn.hostinger.com/16a05359-47b4-4eb3-bd2e-c32581487b5e/96fb7e70b26d0e166fd9582dd804486b.png" alt="Belle and the Beast in the final scene" className="rounded-lg my-4 w-full" />
                    <p>A cena acontece após a Fera ser forçada a enfrentar Gaston. Já sem esperança de quebrar a maldição, ele inicialmente não reage, pois acredita que o amor de Bela não é correspondido. Só quando a vê, decide lutar, na esperança de ao menos revê-la uma última vez. Apesar de derrotar Gaston, a Fera é gravemente ferida. Em seus braços, Bela sofre intensamente com a possível perda. Ao declarar e esclarecer seus sentimentos, ela finalmente revela seu amor, e o feitiço é quebrado.</p>
                    <p>O momento retratado é o ápice da emoção, em contraste com a racionalidade. A melancolia diante da possível perda de sua paixão confere à cena uma intensa carga romântica. Não se explica o que ocorre de forma lógica; entende-se a partir da emoção transmitida pela animação, pela música e pelos diálogos. 
Muitas vezes despercebida, a transformação do amor — um tema caro aos românticos — também acontece com Bela. Ela percebe que a verdadeira beleza está no interior e se apaixona pela Fera, revelando-o como um príncipe. Mais do que a ação mostrada na animação, a cena representa o encontro de duas almas, além do mundo tátil e da razão.</p>
                  </div>
                </div>
              </div>}
          </motion.div>}
      </div>
    </motion.div>;
};
export default BeautyAndTheBeastPage;