import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";

type Step = "welcome" | "name" | "service" | "location" | "time" | "confirm";

interface ChatMessage {
  from: "bot" | "user";
  text: string;
  options?: string[];
}

const SERVICE_OPTIONS = [
  "Hair Services",
  "Skin Services",
  "Makeup Services",
  "Request Callback",
  "Complaint / Feedback",
];

const LOCATION_OPTIONS = ["Basti", "Gorakhpur"];

const TIME_OPTIONS = [
  "Morning (10 AM – 12 PM)",
  "Afternoon (12 PM – 3 PM)",
  "Evening (3 PM – 6 PM)",
  "Late Evening (6 PM – 8 PM)",
];

const WHATSAPP_NUMBERS: Record<string, string> = {
  Basti: "918318083496",
  Gorakhpur: "918173874417",
};

// Web Speech API types
interface SpeechRecognitionEvent {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

const getSpeechRecognition = (): (new () => SpeechRecognition) | null => {
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
};

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("welcome");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const [time, setTime] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    setSpeechSupported(!!getSpeechRecognition());
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const toggleVoiceInput = useCallback(() => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionClass = getSpeechRecognition();
    if (!SpeechRecognitionClass) return;

    const recognition = new SpeechRecognitionClass();
    recognition.lang = "hi-IN"; // Hindi primary, also recognizes English
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputValue((prev) => (prev ? prev + " " + transcript : transcript));
      setIsListening(false);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  }, [isListening]);

  const addBotMessage = (text: string, options?: string[]) => {
    setMessages((prev) => [...prev, { from: "bot", text, options }]);
  };

  const addUserMessage = (text: string) => {
    setMessages((prev) => [...prev, { from: "user", text }]);
  };

  const handleOpen = () => {
    setOpen(true);
    if (messages.length === 0) {
      setTimeout(() => {
        addBotMessage("Welcome to AINÓ Salon! 💫\nI'm here to help you. What's your name?\n\nआप अपना नाम बताइए 🎤");
        setStep("name");
      }, 400);
    }
  };

  const handleReset = () => {
    setMessages([]);
    setStep("welcome");
    setName("");
    setService("");
    setLocation("");
    setTime("");
    setInputValue("");
    setOpen(false);
  };

  const handleNameSubmit = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setName(trimmed);
    addUserMessage(trimmed);
    setInputValue("");
    setTimeout(() => {
      addBotMessage(`Nice to meet you, ${trimmed}! 😊\nWhat service are you looking for?`, SERVICE_OPTIONS);
      setStep("service");
    }, 500);
  };

  const handleOptionSelect = (option: string) => {
    addUserMessage(option);

    if (step === "service") {
      setService(option);
      setTimeout(() => {
        addBotMessage("Which location would you prefer?", LOCATION_OPTIONS);
        setStep("location");
      }, 500);
    } else if (step === "location") {
      setLocation(option);
      setTimeout(() => {
        addBotMessage("When would you like to visit?", TIME_OPTIONS);
        setStep("time");
      }, 500);
    } else if (step === "time") {
      setTime(option);
      const loc = location;
      const svc = service;
      setTimeout(() => {
        addBotMessage(
          `Great! Here's your summary:\n\n👤 Name: ${name}\n💅 Service: ${svc}\n📍 Location: ${loc}\n🕐 Time: ${option}\n\nI'll redirect you to WhatsApp to confirm your booking!`
        );
        setStep("confirm");
        setTimeout(() => {
          const number = WHATSAPP_NUMBERS[loc];
          const message = encodeURIComponent(
            `Hello AINÓ Salon (${loc})!\n\nI'd like to book/enquire:\n👤 Name: ${name}\n💅 Service: ${svc}\n🕐 Preferred Time: ${option}\n\nPlease confirm. Thank you!`
          );
          window.open(`https://wa.me/${number}?text=${message}`, "_blank");
        }, 2000);
      }, 500);
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={handleOpen}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-gold text-background flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
            aria-label="Open chatbot"
          >
            <MessageCircle size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-4rem)] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-primary/20 bg-background"
          >
            {/* Header */}
            <div className="bg-gradient-gold p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Bot size={20} className="text-background" />
                <div>
                  <h3 className="font-display font-bold text-background text-sm">AINÓ Assistant</h3>
                  <p className="text-background/70 text-xs">Voice & Text • English & Hindi</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-background/80 hover:text-background transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-secondary/30">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.from === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                      <Bot size={14} className="text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-line ${
                      msg.from === "user"
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "glass-card gold-border border rounded-bl-md text-foreground"
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.from === "user" && (
                    <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                      <User size={14} className="text-primary" />
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Options Buttons */}
              {messages.length > 0 && messages[messages.length - 1].options && step !== "confirm" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-wrap gap-2 pl-9"
                >
                  {messages[messages.length - 1].options!.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleOptionSelect(opt)}
                      className="text-xs px-3 py-2 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
                    >
                      {opt}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-border bg-background shrink-0">
              {step === "name" ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleNameSubmit();
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Type or speak your name..."
                    className="flex-1 bg-secondary/50 border border-border rounded-full px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
                    autoFocus
                  />
                  {speechSupported && (
                    <Button
                      type="button"
                      size="icon"
                      onClick={toggleVoiceInput}
                      className={`rounded-full h-9 w-9 shrink-0 ${
                        isListening
                          ? "bg-destructive text-destructive-foreground animate-pulse"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {isListening ? <MicOff size={16} /> : <Mic size={16} />}
                    </Button>
                  )}
                  <Button type="submit" size="icon" className="rounded-full bg-gradient-gold text-background h-9 w-9 shrink-0">
                    <Send size={16} />
                  </Button>
                </form>
              ) : step === "confirm" ? (
                <div className="flex gap-2">
                  <Button onClick={handleReset} variant="outline" className="flex-1 rounded-full text-xs">
                    Start New Chat
                  </Button>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground text-center py-1">
                  Select an option above ☝️
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
