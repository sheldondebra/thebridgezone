import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

// Knowledge base about the organization
const knowledgeBase = {
  greeting: "Hello! I'm TheBridgeZone Global assistant. I can help you learn about our programs, events, team, and how to get involved. What would you like to know?",
  about: "TheBridgeZone Global (TBZ) was founded in 2017 by Prince Anthony Bart-Appiah, a Ghanaian royal and cultural diplomat. We focus on connecting Africa with its global diaspora through tourism, investment facilitation, education, and cultural exchange. Our motto is 'All Roads Lead To Ghana'.",
  founder: "Prince Anthony Bart-Appiah is a Ghanaian royal, entrepreneur, and cultural diplomat. He is a member of the Akwamu Traditional Family of Ghana and serves as president of AfroPanama International. He served in the British Army and has worked in media and creative industries. In 2022, he married Kayra Harding, former Vice President of the National Assembly of Panama.",
  team: "Our leadership team includes: Prince Anthony Bart-Appiah (Founder), Mrs. Assor Kyei (CEO), Hope Sullivan (Director of International Affairs & Head of Fundraising), Bright Adase (Director of Operations - Ghana), Anne Mathis (Director of Partnerships), and Jaziel Mensah (PR/Social Media).",
  programs: "We offer programs in four key areas: 1) Education - Supporting creative education and youth development, 2) Tourism - Heritage tours connecting diaspora with ancestral lands, 3) Charity - Community support and humanitarian initiatives, 4) Events - Cultural exchange events and gatherings.",
  tours: "Our heritage tours connect the African diaspora with Ghana and their ancestral roots. We participate in Ghana's 'Year of Return' and 'Beyond the Return' initiatives, offering meaningful experiences at historical sites and cultural immersion opportunities.",
  events: "We host various events including cultural exchange programs, community gatherings, educational workshops, and heritage celebrations. Check our Events page for upcoming programs!",
  donate: "You can support our mission by visiting our Donate page. Your contribution helps fund education programs, community development, and cultural preservation initiatives.",
  volunteer: "We welcome volunteers! Visit our Get Involved page to learn about volunteer opportunities. You can help with events, education programs, community outreach, and more.",
  contact: "You can reach us at: Email: info@thebridgezoneglobal.org | Phone: +233 23345559 | Address: Ampomah House 1220, Olusegun Obasanjo Way, Accra, Ghana | Instagram: @thebridgezone",
  location: "We are headquartered in Accra, Ghana at Ampomah House 1220, Olusegun Obasanjo Way. We also have operations and partnerships across the diaspora including the UK, USA, Panama, and Colombia.",
  partnership: "We partner with various organizations including the Ghana Tourism Authority, Creative Arts Agency of Ghana, and through AfroPanama International, we work with Afro-descendant communities in Latin America.",
};

const getResponse = (message: string): string => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return knowledgeBase.greeting;
  }
  if (lowerMessage.includes('founder') || lowerMessage.includes('prince') || lowerMessage.includes('anthony')) {
    return knowledgeBase.founder;
  }
  if (lowerMessage.includes('team') || lowerMessage.includes('leadership') || lowerMessage.includes('staff') || lowerMessage.includes('ceo')) {
    return knowledgeBase.team;
  }
  if (lowerMessage.includes('about') || lowerMessage.includes('what is') || lowerMessage.includes('who are') || lowerMessage.includes('mission')) {
    return knowledgeBase.about;
  }
  if (lowerMessage.includes('program') || lowerMessage.includes('service') || lowerMessage.includes('what do you do')) {
    return knowledgeBase.programs;
  }
  if (lowerMessage.includes('tour') || lowerMessage.includes('travel') || lowerMessage.includes('heritage') || lowerMessage.includes('visit')) {
    return knowledgeBase.tours;
  }
  if (lowerMessage.includes('event') || lowerMessage.includes('upcoming')) {
    return knowledgeBase.events;
  }
  if (lowerMessage.includes('donat') || lowerMessage.includes('give') || lowerMessage.includes('support') || lowerMessage.includes('contribute')) {
    return knowledgeBase.donate;
  }
  if (lowerMessage.includes('volunteer') || lowerMessage.includes('help out') || lowerMessage.includes('join')) {
    return knowledgeBase.volunteer;
  }
  if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('phone') || lowerMessage.includes('reach')) {
    return knowledgeBase.contact;
  }
  if (lowerMessage.includes('location') || lowerMessage.includes('address') || lowerMessage.includes('where') || lowerMessage.includes('office')) {
    return knowledgeBase.location;
  }
  if (lowerMessage.includes('partner') || lowerMessage.includes('collaborat') || lowerMessage.includes('work with')) {
    return knowledgeBase.partnership;
  }
  
  return "I'm happy to help! I can tell you about TheBridgeZone Global's programs (Education, Tourism, Charity, Events), our founder and team, how to donate or volunteer, upcoming events, or how to contact us. What would you like to know more about?";
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'bot',
      content: knowledgeBase.greeting,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate bot thinking
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: getResponse(input),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 800 + Math.random() * 500);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center group ${
          isOpen 
            ? 'bg-secondary hover:bg-secondary/90' 
            : 'bg-primary hover:bg-primary/90 hover:scale-110'
        }`}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-secondary-foreground" />
        ) : (
          <>
            <MessageCircle className="w-6 h-6 text-primary-foreground" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full animate-pulse" />
          </>
        )}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] bg-background border border-border rounded-2xl shadow-2xl transition-all duration-300 origin-bottom-right ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-secondary rounded-t-2xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-playfair font-bold text-secondary-foreground">TheBridgeZone Assistant</h4>
                <p className="font-montserrat text-xs text-secondary-foreground/70 flex items-center gap-1">
                  <span className="w-2 h-2 bg-highlight rounded-full animate-pulse" />
                  Online - Here to help
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full hover:bg-secondary-foreground/10 flex items-center justify-center transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5 text-secondary-foreground" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="h-[320px] p-4" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                    message.role === 'user' ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  {message.role === 'user' ? (
                    <User className="w-4 h-4 text-primary-foreground" />
                  ) : (
                    <Bot className="w-4 h-4 text-foreground" />
                  )}
                </div>
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-md'
                      : 'bg-muted text-foreground rounded-bl-md'
                  }`}
                >
                  <p className="font-montserrat text-sm leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                  <Bot className="w-4 h-4 text-foreground" />
                </div>
                <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Input */}
        <div className="p-4 border-t border-border">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="font-montserrat text-sm"
            />
            <Button type="submit" size="icon" variant="gold" disabled={!input.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <p className="font-montserrat text-[10px] text-muted-foreground text-center mt-2">
            Powered by TheBridgeZone Global
          </p>
        </div>
      </div>
    </>
  );
};

export default ChatWidget;
