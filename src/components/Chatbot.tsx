import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, Mic, MicOff, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatMessageBubble, OptionButtons } from "./chatbot/ChatbotMessages";
import type { ChatMessage } from "./chatbot/ChatbotMessages";
import {
  INITIAL_MENU,
  LOCATION_CTA,
  WELCOME_MESSAGE,
  WHATSAPP_NUMBERS,
  getInitialCategoryResponse,
  getSubOptionResponse,
  getBookingNamePrompt,
  getBookingDatePrompt,
  getBookingLocationPrompt,
  getBookingSummary,
  detectIntent,
  getFallbackResponse,
} from "./chatbot/chatbotData";
import type { MenuOption } from "./chatbot/chatbotData";

const getSpeechRecognition = (): (new () => any) | null => {
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
};

type BookingStep = "none" | "awaiting_name" | "awaiting_date" | "awaiting_location" | "complete";

interface BookingContext {
  step: BookingStep;
  service: string;
  name: string;
  dateTime: string;
  location: string;
}

const INITIAL_BOOKING: BookingContext = { step: "none", service: "", name: "", dateTime: "", location: "" };

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [phase, setPhase] = useState<"menu" | "ai">("menu");
  const [booking, setBooking] = useState<BookingContext>(INITIAL_BOOKING);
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

  const addBot = useCallback((text: string, options?: MenuOption[]) => {
    setMessages((prev) => [...prev, { from: "bot", text, options }]);
  }, []);

  const addUser = useCallback((text: string) => {
    setMessages((prev) => [...prev, { from: "user", text }]);
  }, []);

  const handleOpen = () => {
    setOpen(true);
    if (messages.length === 0) {
      setTimeout(() => addBot(WELCOME_MESSAGE, INITIAL_MENU), 400);
    }
  };

  const handleReset = () => {
    setMessages([]);
    setPhase("menu");
    setBooking(INITIAL_BOOKING);
    setInputValue("");
    setTimeout(() => addBot(WELCOME_MESSAGE, INITIAL_MENU), 300);
  };

  const openWhatsApp = (location: string, customMessage?: string) => {
    const number = WHATSAPP_NUMBERS[location];
    if (!number) return;
    const msg = customMessage || `Hello AINÓ Salon (${location})! I'd like to know more. Thank you!`;
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  // Start booking flow — ask name first
  const startBookingFlow = (service: string) => {
    setBooking({ step: "awaiting_name", service, name: "", dateTime: "", location: "" });
    setTimeout(() => {
      addBot(getBookingNamePrompt(service));
    }, 400);
  };

  // Handle initial menu selection (ONLY ONCE)
  const handleInitialMenuSelect = (option: MenuOption) => {
    addUser(`${option.emoji} ${option.label}`);
    setPhase("ai");

    setTimeout(() => {
      const result = getInitialCategoryResponse(option.id);
      addBot(result.text, result.options);
      setTimeout(() => inputRef.current?.focus(), 100);
    }, 400);
  };

  // Handle sub-option click → start booking flow
  const handleSubOptionClick = (option: MenuOption) => {
    addUser(`${option.emoji} ${option.label}`);
    setTimeout(() => {
      const response = getSubOptionResponse(option.id);
      addBot(response);
      // Start booking flow after showing service details
      startBookingFlow(option.label);
    }, 400);
  };

  // Handle location CTA click
  const handleLocationClick = (option: MenuOption) => {
    addUser(`${option.emoji} ${option.label}`);

    if (booking.step === "awaiting_location") {
      const loc = option.label;
      const updatedBooking = { ...booking, location: loc, step: "complete" as BookingStep };
      setBooking(updatedBooking);

      setTimeout(() => {
        addBot(getBookingSummary(updatedBooking.name, updatedBooking.service, updatedBooking.dateTime, loc));
        const waMsg = `Hello AINÓ Salon (${loc})! 🙏\n\nI'd like to book:\n👤 Name: ${updatedBooking.name}\n✅ Service: ${updatedBooking.service}\n📅 Date/Time: ${updatedBooking.dateTime}\n📍 Branch: ${loc}\n\nPlease confirm. Thank you!`;
        setTimeout(() => {
          openWhatsApp(loc, waMsg);
          addBot(`📲 WhatsApp open ho raha hai (${loc})...\n\nHumari team booking confirm karegi! 😊\n\n👉 Kuch aur help chahiye? Type kare 👇`);
          setBooking(INITIAL_BOOKING);
        }, 1000);
      }, 400);
      return;
    }

    openWhatsApp(option.label);
    setTimeout(() => {
      addBot(
        `📲 Redirecting to WhatsApp (${option.label})...\n\nHumari team aapki help karegi! 😊\n\n👉 Kuch aur poochna hai? Type kare 👇`
      );
    }, 500);
  };

  // Handle option clicks
  const handleOptionSelect = (option: MenuOption) => {
    if (phase === "menu" && INITIAL_MENU.some((m) => m.id === option.id)) {
      handleInitialMenuSelect(option);
      return;
    }
    if (LOCATION_CTA.some((l) => l.id === option.id)) {
      handleLocationClick(option);
      return;
    }
    // Sub-option (service detail)
    if (option.id.startsWith("sub_")) {
      handleSubOptionClick(option);
      return;
    }
  };

  // Detect booking-related keywords
  const isBookingTrigger = (text: string): boolean => {
    const lower = text.toLowerCase();
    return ["book", "appointment", "slot", "reserve", "visit karna", "aana chahta", "aana hai"].some(k => lower.includes(k));
  };

  // Handle free-form text input (AI mode)
  const handleTextSubmit = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    addUser(trimmed);
    setInputValue("");

    // If we're in a booking flow step
    if (booking.step === "awaiting_name") {
      const updated = { ...booking, name: trimmed, step: "awaiting_date" as BookingStep };
      setBooking(updated);
      setTimeout(() => {
        addBot(`Welcome ${trimmed}! 😊\n\n${getBookingDatePrompt(updated.service)}`);
      }, 400);
      return;
    }

    if (booking.step === "awaiting_date") {
      const updated = { ...booking, dateTime: trimmed, step: "awaiting_location" as BookingStep };
      setBooking(updated);
      setTimeout(() => {
        addBot(getBookingLocationPrompt(updated.service, trimmed), LOCATION_CTA);
      }, 400);
      return;
    }

    // Check if user wants to book
    if (isBookingTrigger(trimmed)) {
      setTimeout(() => {
        addBot("Appointment book karte hain! 😊\n\n👉 Kaunsi service ke liye appointment chahiye?\n\nExample: Haircut / Facial / Bridal Makeup / Keratin");
      }, 400);
      return;
    }

    // Intent detection from 500+ Q&A knowledge base
    const intent = detectIntent(trimmed);
    if (intent) {
      setTimeout(() => {
        addBot(intent.response + "\n\n👉 Would you like to book or contact us?", LOCATION_CTA);
      }, 500);
    } else {
      const fallback = getFallbackResponse(trimmed);
      setTimeout(() => {
        addBot(fallback, LOCATION_CTA);
      }, 500);
    }
  };

  // Get currently active options (last bot message with options)
  const lastBotWithOptions = [...messages].reverse().find((m) => m.from === "bot" && m.options);
  const activeOptions = lastBotWithOptions?.options || null;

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
              {phase === "ai" ? (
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
                        : booking.step === "awaiting_date"
                        ? "Date & time type karo... 📅"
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
                  Select an option above to get started ☝️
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
