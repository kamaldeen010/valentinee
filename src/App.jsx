import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail, ChevronRight, Loader2, RefreshCw, AlertCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [stage, setStage] = useState('loading'); // loading, gate, envelope, message
  const [inputValue, setInputValue] = useState('');
  const [hint, setHint] = useState(''); // For the "getting warmer" message
  const [isError, setIsError] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStage('gate'), 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleVerify = () => {
    const answer = inputValue.toLowerCase().trim();
    setIsProcessing(true);
    setHint('');

    setTimeout(() => {
      if (answer === 'my latiiiii') {
        confetti({ 
          particleCount: 200, 
          spread: 90, 
          origin: { y: 0.6 }, 
          colors: ['#ff85a1', '#ffd700', '#ffffff'] 
        });
        setStage('envelope');
      } 
      // "Getting Warmer" Logic
      else if (answer === 'my lati' || answer === 'my latii' || answer === 'my latiii' || answer === 'my latiiii') {
        setHint("You're so close! Just a few more 'i's... 😉");
        setIsError(false);
      } 
      else {
        setIsError(true);
        setTimeout(() => setIsError(false), 3000);
      }
      setIsProcessing(false);
    }, 1000);
  };

  return (
    // LIGHTER COLOR PALETTE: Soft Blush & Cream Background
    <div className="min-h-screen bg-[#fff5f7] flex flex-col items-center justify-center overflow-hidden font-serif selection:bg-rose-200">
      
      {/* FLOATING HEART BACKGROUND - Softer Pinks */}
      <div className="fixed inset-0 pointer-events-none opacity-40">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -120], 
              opacity: [0, 1, 0],
              x: Math.random() * 40 - 20 
            }}
            transition={{ duration: 6 + i, repeat: Infinity, delay: i * 1.5 }}
            className="absolute text-rose-300"
            style={{ left: `${12 * i}%`, bottom: '-10%' }}
          >
            <Heart size={15 + (i * 8)} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        
        {/* 1. LOADING SCREEN - Softer Vibe */}
        {stage === 'loading' && (
          <motion.div key="loader" exit={{ opacity: 0 }} className="flex flex-col items-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-rose-400 mb-6 drop-shadow-sm"
            >
              <Heart size={70} fill="currentColor" />
            </motion.div>
            <motion.p className="text-rose-400 tracking-[0.3em] font-medium uppercase text-xs animate-pulse">
              wait my Latiiiii...
            </motion.p>
          </motion.div>
        )}

        {/* 2. THE QUESTION GATE */}
        {stage === 'gate' && (
          <motion.div 
            key="gate"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md px-8 z-10"
          >
            <div className="bg-white/80 backdrop-blur-md border border-rose-100 p-8 rounded-[2.5rem] shadow-xl shadow-rose-200/50 relative">
              <h2 className="text-rose-800 text-2xl font-bold mb-2">Hi Oladayo,</h2>
              <p className="text-rose-600/70 mb-8 italic">What is your partner’s Favourite name to call you?</p>
              
              <input 
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="The secret name..."
                className={`w-full bg-rose-50/50 border ${isError ? 'border-red-300' : 'border-rose-200'} rounded-2xl py-4 px-6 text-rose-800 placeholder:text-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-200 transition-all text-center mb-4`}
              />

              <AnimatePresence>
                {/* NEARBY HINT */}
                {hint && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center gap-2 text-amber-600 text-sm mb-4 font-medium">
                    <Sparkles size={14} />
                    <span>{hint}</span>
                  </motion.div>
                )}
                {/* ERROR MESSAGE */}
                {isError && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center gap-2 text-red-400 text-sm mb-4 italic">
                    <AlertCircle size={14} />
                    <span>Aww, that's not it... try again! 🥺</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button 
                onClick={handleVerify}
                disabled={isProcessing}
                className="w-full bg-rose-500 py-4 rounded-2xl font-bold tracking-widest text-white shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all flex justify-center items-center gap-2"
              >
                {isProcessing ? <Loader2 className="animate-spin" /> : <>REVEAL <ChevronRight size={18}/></>}
              </button>
            </div>
          </motion.div>
        )}

        {/* 3. THE BIG ENVELOPE */}
        {stage === 'envelope' && (
          <motion.div key="env" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center z-20">
            <motion.div 
              onClick={() => setStage('message')}
              whileHover={{ scale: 1.05 }}
              className="relative cursor-pointer"
            >
              <div className="relative text-rose-500 drop-shadow-2xl">
                <Mail size={220} strokeWidth={0.5} fill="#fff" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Heart size={45} className="text-rose-500 fill-rose-500 animate-pulse" />
                </div>
              </div>
            </motion.div>
            <p className="text-rose-400 mt-8 font-medium tracking-[0.3em] uppercase text-[10px]">Tap to open your heart</p>
          </motion.div>
        )}

        {/* 4. THE LETTER */}
        {stage === 'message' && (
          <motion.div 
            key="msg"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full max-w-xl px-4 my-10 z-30"
          >
            <div className="bg-[#fffdfa] p-8 md:p-14 rounded-2xl shadow-2xl border-t-[8px] border-rose-400 text-gray-800 relative">
              <h1 className="text-3xl font-bold mb-8 text-rose-900 border-b border-rose-50 pb-4">Hey babyyyy,</h1>
              
              <div className="space-y-6 leading-relaxed text-lg md:text-xl font-medium text-gray-700">
                <p>I’m beyond blessed to call you mine.</p>
                <p>Sometimes, words fall short of expressing just how much you mean to me, and today just happens to be one of those days.</p>
                <p>You are, unarguably, one of the best people I’ve ever met. You bring so much joy into my world, and I don’t take that for granted, not even for a second.</p>
                <p>Thank you for loving me the way you do. Thank you for your patience, your kindness, the reassurance, thank you for being you.</p>
                <p>You show up for me every single day. You make me feel seen, safe, and deeply loved. You mean more to me than words could ever fully express. You’re my comfort, my happiness, my numero uno.</p>
                <p>And I just want you to know I will choose you over and over and over again. And thank you for sticking with my broke ass🤧</p>
              </div>

              <div className="mt-12 pt-8 border-t border-rose-100">
                <p className="text-2xl font-bold text-rose-600">I love you so much my Latiiiiii❤️</p>
              </div>
            </div>

            <button 
              onClick={() => setStage('gate')}
              className="mt-12 text-rose-300 hover:text-rose-500 text-[10px] tracking-[0.4em] flex items-center gap-2 mx-auto uppercase transition-colors"
            >
              <RefreshCw size={12} /> Restart
            </button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}