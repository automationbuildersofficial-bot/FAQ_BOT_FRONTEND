import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  ArrowLeft,
  Bot,
  User,
  Sparkles,
  AlertCircle,
  ChevronDown,
  Check,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import api from "@/lib/api";
import { getTopicConfig, topicConfig } from "@/lib/topicConfig";

const ChatPage = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(topicId ? parseInt(topicId) : null);
  const [topics, setTopics] = useState([]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const data = await api.getTopics();
        setTopics(data);
      } catch (error) {
        console.error("Failed to fetch topics:", error);
      }
    };
    fetchTopics();
  }, []);

  useEffect(() => {
    if (topicId) {
      setSelectedTopic(parseInt(topicId));
    }
  }, [topicId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    // Welcome message
    const config = selectedTopic ? getTopicConfig(selectedTopic) : null;
    const welcomeMessage = {
      id: Date.now(),
      type: "bot",
      content: selectedTopic
        ? `স্বাগতম! আপনি "${config?.name}" বিষয়ে প্রশ্ন করতে পারেন। কীভাবে সাহায্য করতে পারি?`
        : "স্বাগতম! আমি বাংলা FAQ চ্যাটবট। শিক্ষা, স্বাস্থ্য, ভ্রমণ, প্রযুক্তি বা খেলাধুলা - যেকোনো বিষয়ে প্রশ্ন করুন।",
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  }, [selectedTopic]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: "user",
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await api.chat(inputValue.trim(), selectedTopic, 0.1);

      const botMessage = {
        id: Date.now() + 1,
        type: "bot",
        content: response.answer,
        found: response.found,
        similarity: response.similarity,
        topic: response.topic,
        difficulty: response.difficulty,
        matchedQuestion: response.matched_question,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      toast.error("উত্তর পেতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");

      const errorMessage = {
        id: Date.now() + 1,
        type: "bot",
        content: "দুঃখিত, এই মুহূর্তে উত্তর দিতে পারছি না। অনুগ্রহ করে আবার চেষ্টা করুন।",
        isError: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleTopicChange = (id) => {
    setSelectedTopic(id);
    if (id) {
      navigate(`/chat/${id}`);
    } else {
      navigate("/chat");
    }
  };

  const handleClearChat = () => {
    const config = selectedTopic ? getTopicConfig(selectedTopic) : null;
    const welcomeMessage = {
      id: Date.now(),
      type: "bot",
      content: selectedTopic
        ? `চ্যাট রিসেট করা হয়েছে। "${config?.name}" বিষয়ে আবার প্রশ্ন করুন।`
        : "চ্যাট রিসেট করা হয়েছে। যেকোনো বিষয়ে প্রশ্ন করুন।",
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
    toast.success("চ্যাট রিসেট হয়েছে");
  };

  const selectedConfig = selectedTopic ? getTopicConfig(selectedTopic) : null;

  return (
    <div className="min-h-screen bg-background flex flex-col" data-testid="chat-page">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/")}
                data-testid="back-btn"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    selectedConfig
                      ? `bg-gradient-to-br ${selectedConfig.gradientFrom} ${selectedConfig.gradientTo}`
                      : "bg-gradient-to-br from-teal-500 to-teal-700"
                  }`}
                >
                  {selectedConfig ? (
                    <selectedConfig.icon className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div>
                  <h1 className="font-heading font-semibold text-foreground">
                    {selectedConfig ? selectedConfig.name : "সব বিষয়"}
                  </h1>
                  <p className="text-xs text-muted-foreground">FAQ চ্যাটবট</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Topic Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="font-bangla" data-testid="topic-selector">
                    বিষয় পরিবর্তন
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem
                    onClick={() => handleTopicChange(null)}
                    className="font-bangla"
                    data-testid="topic-all"
                  >
                    {!selectedTopic && <Check className="w-4 h-4 mr-2" />}
                    সব বিষয়
                  </DropdownMenuItem>
                  {topics.map((topic) => {
                    const config = getTopicConfig(topic.id);
                    const Icon = config.icon;
                    return (
                      <DropdownMenuItem
                        key={topic.id}
                        onClick={() => handleTopicChange(topic.id)}
                        className="font-bangla"
                        data-testid={`topic-option-${topic.id}`}
                      >
                        {selectedTopic === topic.id && <Check className="w-4 h-4 mr-2" />}
                        <Icon className={`w-4 h-4 mr-2 ${config.iconClass}`} />
                        {topic.name}
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="ghost"
                size="icon"
                onClick={handleClearChat}
                title="চ্যাট রিসেট"
                data-testid="clear-chat-btn"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Messages */}
      <ScrollArea className="flex-1 px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-4">
          <AnimatePresence mode="popLayout">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`flex gap-3 max-w-[85%] ${
                    message.type === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === "user"
                        ? "bg-primary text-primary-foreground"
                        : message.isError
                        ? "bg-destructive/10 text-destructive"
                        : "bg-teal-100 text-teal-700"
                    }`}
                  >
                    {message.type === "user" ? (
                      <User className="w-4 h-4" />
                    ) : message.isError ? (
                      <AlertCircle className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </div>

                  {/* Message Bubble */}
                  <Card
                    className={`px-4 py-3 ${
                      message.type === "user"
                        ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm"
                        : message.isError
                        ? "bg-destructive/5 border-destructive/20 rounded-2xl rounded-tl-sm"
                        : "bg-card border-border/50 rounded-2xl rounded-tl-sm"
                    }`}
                    data-testid={`message-${message.type}-${message.id}`}
                  >
                    <p className="font-body text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>

                    {/* Bot message metadata */}
                    {message.type === "bot" && !message.isError && message.found !== undefined && (
                      <div className="mt-3 pt-3 border-t border-border/30">
                        {message.found ? (
                          <div className="flex flex-wrap gap-2">
                            {message.topic && (
                              <Badge variant="secondary" className="text-xs">
                                {message.topic}
                              </Badge>
                            )}
                            {message.difficulty && (
                              <Badge variant="outline" className="text-xs">
                                {message.difficulty}
                              </Badge>
                            )}
                            {message.similarity && (
                              <Badge variant="outline" className="text-xs bg-teal-50 text-teal-700 border-teal-200">
                                <Sparkles className="w-3 h-3 mr-1" />
                                {Math.round(message.similarity * 100)}% মিল
                              </Badge>
                            )}
                          </div>
                        ) : (
                          <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700 border-amber-200">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            কোনো মিল পাওয়া যায়নি
                          </Badge>
                        )}
                      </div>
                    )}
                  </Card>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Loading indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <Card className="px-4 py-3 bg-card border-border/50 rounded-2xl rounded-tl-sm">
                  <div className="flex gap-1.5">
                    <div className="typing-dot" />
                    <div className="typing-dot" />
                    <div className="typing-dot" />
                  </div>
                </Card>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="sticky bottom-0 glass-effect border-t border-border/50 p-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 p-2 bg-background border border-input rounded-full shadow-sm focus-within:ring-2 focus-within:ring-ring">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="বাংলায় আপনার প্রশ্ন লিখুন..."
              className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 font-body text-base"
              disabled={isLoading}
              data-testid="chat-input"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
              size="icon"
              className="rounded-full bg-teal-600 hover:bg-teal-700 h-10 w-10"
              data-testid="send-btn"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-2">
            {selectedConfig
              ? `"${selectedConfig.name}" বিষয়ের FAQ থেকে উত্তর দেওয়া হচ্ছে`
              : "সব বিষয়ের FAQ থেকে উত্তর দেওয়া হচ্ছে"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
