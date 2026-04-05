import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, Mic, MicOff, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatMessageBubble, OptionButtons } from "./chatbot/ChatbotMessages";
import type { ChatMessage } from "./chatbot/ChatbotMessages";
import {
  MAIN_MENU,
  HAIR_SUB_OPTIONS,
  SKIN_SUB_OPTIONS,
  MAKEUP_SUB_OPTIONS,
  COURSE_SUB_OPTIONS,
  LOCATION_OPTIONS,
  FINAL_CTA,
  WELCOME_MESSAGE,
  FEEDBACK_MESSAGE,
  QUERY_MESSAGE,
  OTHER_MESSAGE,
  SALES_TRIGGERS,
  WHATSAPP_NUMBERS,
  getHairSubResponse,
  getSkinSubResponse,
  getMakeupSubResponse,
  getCourseSubResponse,
  detectIntent,
  getFallbackResponse,
} from "./chatbot/chatbotData";
import type { MenuOption } from "./chatbot/chatbotData";

const getSpeechRecognition = (): (new () => any) | null => {
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
};

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [activeOptions, setActiveOptions] = useState<MenuOption[] | null>(null);
  const [context, setContext] = useState<string>(""); // tracks user interest
  const [interactionCount, setInteractionCount] = useState(0);
  const [pendingLocation, setPendingLocation] = useState<"book" | "enroll" | "talk" | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setSpeechSupported(!!getSpeechRecognition());
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, activeOptions]);

  const toggleVoiceInput = useCallback(() => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const SR = getSpeechRecognition();
    if (!SR) return;
    const recognition = new SR();
    recognition.lang = "hi-IN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      setInputValue((prev) => (prev ? prev + " " + transcript : transcript));
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  }, [isListening]);

  const addBot = (text: string, options?: MenuOption[]) => {
    setMessages((prev) => [...prev, { from: "bot", text, options }]);
    setActiveOptions(options || null);
    setShowInput(!options);
  };

  const addUser = (text: string) => {
    setMessages((prev) => [...prev, { from: "user", text }]);
  };

  const maybeSalesTrigger = () => {
    const count = interactionCount + 1;
    setInteractionCount(count);
    if (count > 0 && count % 3 === 0) {
      const trigger = SALES_TRIGGERS[Math.floor(Math.random() * SALES_TRIGGERS.length)];
      setTimeout(() => addBot(trigger), 1500);
    }
  };

  const handleOpen = () => {
    setOpen(true);
    if (messages.length === 0) {
      setTimeout(() => {
        addBot(WELCOME_MESSAGE, MAIN_MENU);
      }, 400);
    }
  };

  const handleReset = () => {
    setMessages([]);
    setContext("");
    setInteractionCount(0);
    setInputValue("");
    setShowInput(false);
    setActiveOptions(null);
    setPendingLocation(null);
    setTimeout(() => {
      addBot(WELCOME_MESSAGE, MAIN_MENU);
    }, 300);
  };

  const openWhatsApp = (location: string, message: string) => {
    const number = WHATSAPP_NUMBERS[location];
    if (!number) return;
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const handleLocationSelect = (option: MenuOption) => {
    addUser(`📍 ${option.label}`);
    const loc = option.label;

    if (pendingLocation === "book") {
      openWhatsApp(loc, `Hello AINÓ Salon (${loc})! I'd like to book an appointment. Please confirm. Thank you!`);
      setTimeout(() => {
        addBot(`📲 Redirecting to WhatsApp (${loc})...\n\nOur team will confirm your appointment shortly! 😊`, MAIN_MENU);
        setPendingLocation(null);
      }, 500);
    } else if (pendingLocation === "enroll") {
      openWhatsApp(loc, `Hello AINÓ Academy (${loc})! I'm interested in enrolling in a course. Please share details. Thank you!`);
      setTimeout(() => {
        addBot(`📲 Redirecting to WhatsApp (${loc})...\n\nOur team will guide you through enrollment! 🎓`, MAIN_MENU);
        setPendingLocation(null);
      }, 500);
    } else if (pendingLocation === "talk") {
      openWhatsApp(loc, `Hello AINÓ Salon (${loc})! I'd like to speak with an expert. Thank you!`);
      setTimeout(() => {
        addBot(`📲 Redirecting to WhatsApp (${loc})...\n\nAn expert will connect with you shortly! 📞`, MAIN_MENU);
        setPendingLocation(null);
      }, 500);
    } else {
      // feedback location
      openWhatsApp(loc, `Hello AINÓ Salon (${loc})! I have some feedback/complaint to share.`);
      setTimeout(() => {
        addBot(`📲 Redirecting to WhatsApp (${loc})...\n\nYour feedback matters to us! 🙏`, MAIN_MENU);
        setPendingLocation(null);
      }, 500);
    }
  };

  const handleFinalCTA = (option: MenuOption) => {
    addUser(`${option.emoji} ${option.label}`);
    maybeSalesTrigger();

    if (option.id === "book") {
      setPendingLocation("book");
      setTimeout(() => addBot("📍 Choose your location:", LOCATION_OPTIONS), 400);
    } else if (option.id === "enroll") {
      setPendingLocation("enroll");
      setTimeout(() => addBot("📍 Choose your location:", LOCATION_OPTIONS), 400);
    } else if (option.id === "talk") {
      setPendingLocation("talk");
      setTimeout(() => addBot("📍 Choose your location:", LOCATION_OPTIONS), 400);
    }
  };

  const handleOptionSelect = (option: MenuOption) => {
    // Check if it's a location option (for pending actions)
    if (pendingLocation && LOCATION_OPTIONS.some((l) => l.id === option.id)) {
      handleLocationSelect(option);
      return;
    }

    // Check if it's a final CTA
    if (FINAL_CTA.some((c) => c.id === option.id)) {
      handleFinalCTA(option);
      return;
    }

    addUser(`${option.emoji} ${option.label}`);
    maybeSalesTrigger();

    // Main menu handling
    switch (option.id) {
      case "hair":
        setContext("hair");
        setTimeout(() => addBot("Great choice 💇‍♀️\nWhat are you looking for?", HAIR_SUB_OPTIONS), 400);
        break;
      case "skin":
        setContext("skin");
        setTimeout(() => addBot("Let's get your skin glowing ✨\nWhat service do you want?", SKIN_SUB_OPTIONS), 400);
        break;
      case "makeup":
        setContext("makeup");
        setTimeout(() => addBot("Makeup services available 💄✨\nWhat are you preparing for?", MAKEUP_SUB_OPTIONS), 400);
        break;
      case "courses":
        setContext("courses");
        setTimeout(() => addBot("Start your beauty career 🚀\nWhich course are you interested in?", COURSE_SUB_OPTIONS), 400);
        break;
      case "query":
        setTimeout(() => {
          addBot(QUERY_MESSAGE);
          setShowInput(true);
          setActiveOptions(null);
        }, 400);
        break;
      case "feedback":
        setTimeout(() => {
          addBot(FEEDBACK_MESSAGE, LOCATION_OPTIONS);
          setPendingLocation("talk"); // reuse for feedback WhatsApp
        }, 400);
        break;
      case "other":
        setTimeout(() => {
          addBot(OTHER_MESSAGE);
          setShowInput(true);
          setActiveOptions(null);
        }, 400);
        break;

      // Hair sub-options
      case "haircut":
      case "hairstyling":
      case "haircolor":
      case "hairspa": {
        const resp = getHairSubResponse(option.id);
        setTimeout(() => addBot(resp.text, resp.options), 400);
        break;
      }

      // Skin sub-options
      case "facial":
      case "cleanup":
      case "detan":
      case "waxing":
      case "threading": {
        const resp = getSkinSubResponse(option.id);
        setTimeout(() => addBot(resp.text, resp.options), 400);
        break;
      }

      // Makeup sub-options
      case "bridal":
      case "party":
      case "engagement":
      case "daily": {
        const resp = getMakeupSubResponse(option.id);
        setTimeout(() => addBot(resp.text, resp.options), 400);
        break;
      }

      // Course sub-options
      case "basic_makeup":
      case "pro_makeup":
      case "hair_courses":
      case "combo_courses": {
        const resp = getCourseSubResponse(option.id);
        setTimeout(() => addBot(resp.text, resp.options), 400);
        break;
      }

      default:
        setTimeout(() => addBot("Please select an option 😊", MAIN_MENU), 400);
    }
  };

  const handleTextSubmit = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    addUser(trimmed);
    setInputValue("");
    maybeSalesTrigger();

    // Intent detection
    const intent = detectIntent(trimmed);
    if (intent) {
      setContext(intent.category);
      setTimeout(() => addBot(intent.response, intent.options), 500);
    } else {
      setTimeout(() => addBot(getFallbackResponse(), MAIN_MENU), 500);
    }
  };

  return (
    <>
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

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-[370px] max-w-[calc(100vw-2rem)] h-[540px] max-h-[calc(100vh-4rem)] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-primary/20 bg-background"
          >
            {/* Header */}
            <div className="bg-gradient-gold p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Bot size={20} className="text-background" />
                <div>
                  <h3 className="font-display font-bold text-background text-sm">AINÓ AI Assistant</h3>
                  <p className="text-background/70 text-xs">Smart Beauty Guide • English & Hindi</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleReset}
                  className="text-background/70 hover:text-background transition-colors p-1"
                  title="Restart chat"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="text-background/80 hover:text-background transition-colors p-1"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-secondary/30">
              {messages.map((msg, i) => (
                <ChatMessageBubble key={i} msg={msg} />
              ))}

              {/* Active options */}
              {activeOptions && activeOptions.length > 0 && (
                <OptionButtons options={activeOptions} onSelect={handleOptionSelect} />
              )}
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-border bg-background shrink-0">
              {showInput || !activeOptions ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleTextSubmit();
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Type your question..."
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
                  <Button
                    type="submit"
                    size="icon"
                    className="rounded-full bg-gradient-gold text-background h-9 w-9 shrink-0"
                  >
                    <Send size={16} />
                  </Button>
                </form>
              ) : (
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground py-1">
                    Select an option above ☝️ or{" "}
                    <button
                      onClick={() => {
                        setShowInput(true);
                        setActiveOptions(null);
                      }}
                      className="text-primary underline hover:no-underline"
                    >
                      type instead
                    </button>
                  </p>
                </div>
              )}
            </div>

            {/* Tagline */}
            <div className="px-3 py-1.5 bg-muted/50 text-center shrink-0">
              <p className="text-[10px] text-muted-foreground">
                AINÓ AI — Aapka personal beauty expert 💄🚀
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
