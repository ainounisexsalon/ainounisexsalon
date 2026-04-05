import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, Mic, MicOff, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatMessageBubble, OptionButtons } from "./chatbot/ChatbotMessages";
import type { ChatMessage } from "./chatbot/ChatbotMessages";
import {
  CATEGORY_MENU,
  LOCATION_OPTIONS,
  TIME_SLOTS,
  SERVICE_MENUS,
  VARIANT_MENUS,
  WHATSAPP_NUMBERS,
  STEP_LABELS,
  getDateOptions,
  cleanLabel,
  detectIntent,
  getFallbackResponse,
} from "./chatbot/chatbotData";
import type { MenuOption } from "./chatbot/chatbotData";

const getSpeechRecognition = (): (new () => any) | null => {
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
};

type FlowStep =
  | "awaiting_name"
  | "category_select"
  | "service_select"
  | "variant_select"
  | "date_select"
  | "time_select"
  | "location_select"
  | "complete"
  | "ai_mode";

interface BookingState {
  step: FlowStep;
  name: string;
  category: string;
  service: string;
  variant: string;
  date: string;
  time: string;
  location: string;
}

const INITIAL_STATE: BookingState = {
  step: "awaiting_name",
  name: "",
  category: "",
  service: "",
  variant: "",
  date: "",
  time: "",
  location: "",
};

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [booking, setBooking] = useState<BookingState>(INITIAL_STATE);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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

  const addBot = useCallback((text: string, options?: MenuOption[], stepLabel?: string) => {
    setMessages((prev) => [...prev, { from: "bot", text, options, stepLabel }]);
  }, []);

  const addUser = useCallback((text: string) => {
    setMessages((prev) => [...prev, { from: "user", text }]);
  }, []);

  // ─── WELCOME ───
  const handleOpen = () => {
    setOpen(true);
    if (messages.length === 0) {
      setTimeout(() => {
        addBot(
          `Hi! Welcome to AINÓ 💄✨\nMain aapka AINÓAI Beauty Assistant hoon 😊\n\n2 min me booking complete ho jayegi!\n\n👉 Sabse pehle aapka naam bataye`,
          undefined,
          STEP_LABELS["awaiting_name"]
        );
        setTimeout(() => inputRef.current?.focus(), 100);
      }, 400);
    }
  };

  const handleReset = () => {
    setMessages([]);
    setBooking(INITIAL_STATE);
    setInputValue("");
    setTimeout(() => {
      addBot(
        `Hi! Welcome to AINÓ 💄✨\nMain aapka AINÓAI Beauty Assistant hoon 😊\n\n2 min me booking complete ho jayegi!\n\n👉 Sabse pehle aapka naam bataye`,
        undefined,
        STEP_LABELS["awaiting_name"]
      );
      setTimeout(() => inputRef.current?.focus(), 100);
    }, 300);
  };

  const openWhatsApp = (location: string, message: string) => {
    const number = WHATSAPP_NUMBERS[location];
    if (!number) return;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank");
  };

  // ─── OPTION CLICK HANDLER ───
  const handleOptionSelect = (option: MenuOption) => {
    const { step, name } = booking;

    // Category selection
    if (step === "category_select" && option.id.startsWith("cat_")) {
      addUser(`${option.emoji} ${option.label}`);

      if (option.id === "cat_other") {
        setBooking((prev) => ({ ...prev, step: "ai_mode" }));
        setTimeout(() => {
          addBot(`${name}, aap apna question type kar sakte hain 😊\n\nMain AI hoon — services, pricing, courses — sab me help karunga!`);
          setTimeout(() => inputRef.current?.focus(), 100);
        }, 400);
        return;
      }

      const menu = SERVICE_MENUS[option.id];
      if (menu) {
        setBooking((prev) => ({ ...prev, step: "service_select", category: option.label }));
        setTimeout(() => {
          addBot(`Great choice ${name} ${option.emoji}\n\n👉 ${menu.text}`, menu.options, STEP_LABELS["service_select"]);
        }, 400);
      }
      return;
    }

    // Service selection
    if (step === "service_select" && option.id.startsWith("svc_")) {
      addUser(`${option.emoji} ${option.label}`);
      const variants = VARIANT_MENUS[option.id];
      if (variants) {
        setBooking((prev) => ({ ...prev, step: "variant_select", service: option.label }));
        setTimeout(() => {
          addBot(`${option.label} options ${option.emoji}\n\n👉 ${variants.text}`, variants.options, STEP_LABELS["variant_select"]);
        }, 400);
      }
      return;
    }

    // Variant selection → date
    if (step === "variant_select" && option.id.startsWith("var_")) {
      addUser(`${option.emoji} ${option.label}`);
      const variantName = cleanLabel(option.label);
      setBooking((prev) => ({ ...prev, step: "date_select", variant: variantName }));
      setTimeout(() => {
        addBot(
          `✔ ${variantName} selected!\n\n${name}, appointment ke liye date select kare 📅`,
          getDateOptions(),
          STEP_LABELS["date_select"]
        );
      }, 400);
      return;
    }

    // Date selection → time
    if (step === "date_select" && option.id.startsWith("date_")) {
      addUser(`${option.emoji} ${option.label}`);
      setBooking((prev) => ({ ...prev, step: "time_select", date: option.label }));
      setTimeout(() => {
        addBot(`Perfect 👍\n\n👉 Time slot choose kare`, TIME_SLOTS, STEP_LABELS["time_select"]);
      }, 400);
      return;
    }

    // Time selection → location
    if (step === "time_select" && option.id.startsWith("time_")) {
      addUser(`${option.emoji} ${option.label}`);
      setBooking((prev) => ({ ...prev, step: "location_select", time: option.label }));
      setTimeout(() => {
        addBot(`Last step 😊\n\n👉 Kaunsa branch prefer karenge?`, LOCATION_OPTIONS, STEP_LABELS["location_select"]);
      }, 400);
      return;
    }

    // Location selection → confirmation
    if (step === "location_select" && option.id.startsWith("loc_")) {
      const loc = option.label;
      addUser(`${option.emoji} ${loc}`);
      const final = { ...booking, step: "complete" as FlowStep, location: loc };
      setBooking(final);

      setTimeout(() => {
        addBot(
          `Great ${final.name} 🎉\n\n👉 Aapki booking details:\n\n👤 Name: ${final.name}\n✅ Service: ${final.service} (${final.variant})\n📅 Date: ${final.date}\n⏰ Time: ${final.time}\n📍 Branch: ${loc}\n\n👉 Confirm karne ke liye WhatsApp pe redirect ho rahe hain... 📲`
        );

        const waMsg = `Hello AINÓ Salon (${loc})! 🙏\n\nBooking Details:\n👤 Name: ${final.name}\n✅ Service: ${final.service} (${final.variant})\n📅 Date: ${final.date}\n⏰ Time: ${final.time}\n📍 Branch: ${loc}\n\nPlease confirm. Thank you!`;

        setTimeout(() => {
          openWhatsApp(loc, waMsg);
          addBot(`📲 WhatsApp open ho raha hai (${loc})...\n\nHumari team booking confirm karegi! 😊\n\n👉 Kuch aur help chahiye? Restart kare ↻`);
          setBooking(INITIAL_STATE);
        }, 1200);
      }, 400);
      return;
    }

    // Location CTA in AI mode
    if (step === "ai_mode" && option.id.startsWith("loc_")) {
      addUser(`${option.emoji} ${option.label}`);
      const loc = option.label;
      openWhatsApp(loc, `Hello AINÓ Salon (${loc})! I'd like to know more. Thank you!`);
      setTimeout(() => {
        addBot(`📲 Redirecting to WhatsApp (${loc})...\n\nKuch aur poochna hai? Type kare 👇`);
      }, 500);
      return;
    }
  };

  // ─── TEXT INPUT HANDLER ───
  const handleTextSubmit = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    addUser(trimmed);
    setInputValue("");

    // Step 1: Name
    if (booking.step === "awaiting_name") {
      const userName = trimmed;
      setBooking((prev) => ({ ...prev, step: "category_select", name: userName }));
      setTimeout(() => {
        addBot(
          `Welcome ${userName} 😊\n\n👉 Aap kya explore karna chahte hain?`,
          CATEGORY_MENU,
          STEP_LABELS["category_select"]
        );
      }, 400);
      return;
    }

    // AI mode (free text)
    if (booking.step === "ai_mode") {
      const intent = detectIntent(trimmed);
      if (intent) {
        setTimeout(() => {
          addBot(intent.response + "\n\n👉 WhatsApp pe baat kare?", LOCATION_OPTIONS);
        }, 500);
      } else {
        setTimeout(() => {
          addBot(getFallbackResponse(), LOCATION_OPTIONS);
        }, 500);
      }
      return;
    }
  };

  // Get active options from last bot message
  const lastBotWithOptions = [...messages].reverse().find((m) => m.from === "bot" && m.options);
  const activeOptions = lastBotWithOptions?.options || null;

  // Show text input only for name step and AI mode
  const showTextInput = booking.step === "awaiting_name" || booking.step === "ai_mode";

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
                  <h3 className="font-display font-bold text-background text-sm">AINÓAI</h3>
                  <p className="text-background/70 text-xs">Smart Beauty Booking Assistant</p>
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

              {activeOptions && activeOptions.length > 0 && (
                <OptionButtons options={activeOptions} onSelect={handleOptionSelect} />
              )}
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-border bg-background shrink-0">
              {showTextInput ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleTextSubmit();
                  }}
                  className="flex gap-2"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={
                      booking.step === "awaiting_name"
                        ? "Apna naam type karo... 👤"
                        : "Apna question type karo... 💬"
                    }
                    className="flex-1 bg-secondary/50 border border-border rounded-full px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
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
                <p className="text-xs text-muted-foreground text-center py-1">
                  👆 Upar se option select kare
                </p>
              )}
            </div>

            {/* Tagline */}
            <div className="px-3 py-1.5 bg-muted/50 text-center shrink-0">
              <p className="text-[10px] text-muted-foreground">
                AINÓAI — Aapka personal beauty booking assistant 💄🚀
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
