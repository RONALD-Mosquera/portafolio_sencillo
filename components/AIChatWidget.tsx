'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';

type Message = {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  isTyping?: boolean;
};

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [step, setStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll al fondo
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const addMessage = useCallback((text: string, sender: 'bot' | 'user') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
    };
    setMessages((prev) => [...prev, newMessage]);
  }, []);

  const simulateTyping = useCallback(async (text: string) => {
    setIsTyping(true);
    // Simular tiempo de espera basado en la longitud del texto
    const delay = Math.min(1000, Math.max(500, text.length * 30)); 
    
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setIsTyping(false);
        addMessage(text, 'bot');
        resolve();
      }, delay);
    });
  }, [addMessage]);

  const startConversation = useCallback(async () => {
    await simulateTyping("¡Hola! 👋 Soy el asistente virtual de Ronald.");
    await simulateTyping("Me gustaría saber tu opinión sobre su perfil antes de ponerte en contacto. ¿Qué te ha parecido su portafolio?");
    setStep(1);
  }, [simulateTyping]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleToggle = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState && messages.length === 0) {
      startConversation();
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userText = inputValue;
    setInputValue("");
    addMessage(userText, 'user');

    if (step === 1) {
      setStep(2); // Bloquear input temporalmente
      await simulateTyping("¡Gracias por tu feedback! Es muy valioso.");
      await simulateTyping("¿Y qué fue lo que más te llamó la atención de su experiencia o habilidades?");
      setStep(3); // Habilitar input para siguiente pregunta
    } else if (step === 3) {
      setStep(4);
      await simulateTyping("¡Entendido! Tomo nota de todo. 📝");
      await simulateTyping("Ronald estará encantado de hablar contigo. Aquí tienes su contacto directo:");
      setStep(5); // Mostrar botón de WhatsApp
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[360px]"
          >
            <Card className="border-[var(--accent)] border border-opacity-30 shadow-2xl bg-[#1E1C27]/95 backdrop-blur-md overflow-hidden">
              <CardHeader className="bg-[var(--accent)]/10 p-4 border-b border-white/10 flex flex-row justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="p-1 bg-[var(--accent)] rounded-full text-black">
                        <Bot size={20} />
                    </div>
                    <div>
                        <CardTitle className="text-sm font-bold text-white">Asistente IA</CardTitle>
                        <p className="text-xs text-[var(--accent)]">En línea</p>
                    </div>
                </div>
                <button
                  type="button"
                  aria-label="Cerrar chat"
                  onClick={() => setIsOpen(false)}
                  className="p-2 -mr-2 text-gray-400 hover:text-white cursor-pointer"
                >
                  <X size={20} />
                </button>
              </CardHeader>
              
              <CardContent className="p-4 h-[min(340px,46dvh)] overflow-y-auto space-y-4 custom-scrollbar">
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                        msg.sender === 'user'
                          ? 'bg-[var(--accent)] text-black rounded-tr-none'
                          : 'bg-white/10 text-gray-200 rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none flex gap-1 items-center h-10">
                      <motion.div
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                      />
                      <motion.div
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.div
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </CardContent>

              {step === 5 ? (
                 <CardFooter className="p-4 bg-white/5 border-t border-white/10">
                    <a 
                        href="https://wa.me/34642845400" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-all"
                    >
                        <MessageCircle size={20} />
                        Hablar por WhatsApp
                    </a>
                 </CardFooter>
              ) : (
                <CardFooter className="p-3 bg-white/5 border-t border-white/10 gap-2">
                    <input
                        disabled={step % 2 === 0 && step !== 0} // Deshabilitar si es turno del bot
                        type="text"
                        placeholder="Escribe tu respuesta..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="flex-1 min-w-0 bg-black/20 border border-white/10 rounded-full px-4 py-2 text-base sm:text-sm text-white focus:outline-none focus:border-[var(--accent)] transition-colors disabled:opacity-50"
                    />
                    <button 
                        type="button"
                        aria-label="Enviar respuesta"
                        onClick={handleSend}
                        disabled={!inputValue.trim() || (step % 2 === 0 && step !== 0)}
                        className="min-h-10 min-w-10 flex items-center justify-center p-2 bg-[var(--accent)] text-black rounded-full hover:bg-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                        <Send size={18} />
                    </button>
                </CardFooter>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label={isOpen ? 'Cerrar asistente' : 'Abrir asistente'}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleToggle}
        className="bg-[var(--accent)] text-black p-3.5 sm:p-4 rounded-full shadow-[0_0_20px_rgba(88,216,245,0.4)] hover:shadow-[0_0_30px_rgba(88,216,245,0.6)] transition-shadow cursor-pointer"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>
    </div>
  );
}
