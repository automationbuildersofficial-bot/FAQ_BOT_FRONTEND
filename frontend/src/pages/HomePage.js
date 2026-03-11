import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, BookOpen, Sparkles, ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import api from "@/lib/api";
import { getTopicConfig } from "@/lib/topicConfig";

const HomePage = () => {
  const navigate = useNavigate();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const data = await api.getTopics();
        setTopics(data);
      } catch (error) {
        console.error("Failed to fetch topics:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTopics();
  }, []);

  const handleTopicClick = (topicId) => {
    navigate(`/chat/${topicId}`);
  };

  const handleFAQClick = (topicId) => {
    navigate(`/faq/${topicId}`);
  };

  return (
    <div className="min-h-screen bg-background" data-testid="home-page">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-heading font-bold text-lg text-foreground">বাংলা FAQ</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">RAG চ্যাটবট</p>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate("/chat")}
                className="font-bangla"
                data-testid="nav-chat-btn"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                চ্যাট করুন
              </Button>
            </nav>

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" data-testid="mobile-menu-btn">
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80" aria-describedby={undefined}>
                <SheetTitle className="sr-only">মেনু</SheetTitle>
                <div className="flex flex-col gap-4 mt-8">
                  <Button
                    onClick={() => {
                      navigate("/chat");
                      setMobileMenuOpen(false);
                    }}
                    className="w-full justify-start font-bangla"
                    data-testid="mobile-chat-btn"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    চ্যাট করুন
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 sm:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-6 bg-teal-100 text-teal-700 hover:bg-teal-100" data-testid="hero-badge">
              <Sparkles className="w-3 h-3 mr-1" />
              RAG-ভিত্তিক চ্যাটবট
            </Badge>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              বাংলায় প্রশ্ন করুন,
              <br />
              <span className="text-teal-600">তাৎক্ষণিক উত্তর পান</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed font-body">
              শিক্ষা, স্বাস্থ্য, ভ্রমণ, প্রযুক্তি এবং খেলাধুলা - পাঁচটি বিষয়ে সাধারণ প্রশ্নের উত্তর পান আমাদের স্মার্ট FAQ চ্যাটবট থেকে।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate("/chat")}
                className="font-bangla text-base px-8 bg-teal-600 hover:bg-teal-700"
                data-testid="hero-chat-btn"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                এখনই চ্যাট শুরু করুন
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Topics Section */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-3">
              বিষয় নির্বাচন করুন
            </h2>
            <p className="text-muted-foreground font-body">
              যে বিষয়ে জানতে চান সেটি বেছে নিন
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <Card key={i} className="h-64 animate-pulse bg-muted" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topics.map((topic, index) => {
                const config = getTopicConfig(topic.id);
                const Icon = config.icon;
                return (
                  <motion.div
                    key={topic.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card
                      className={`group relative overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 ${config.bgClass} ${config.borderClass}`}
                      onClick={() => handleTopicClick(topic.id)}
                      data-testid={`topic-card-${topic.id}`}
                    >
                      {/* Image Background */}
                      <div className="relative h-40 overflow-hidden">
                        <img
                          src={config.image}
                          alt={topic.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center gap-2 mb-1">
                            <Icon className="w-5 h-5 text-white" />
                            <h3 className="font-heading text-xl font-bold text-white">
                              {topic.name}
                            </h3>
                          </div>
                          <p className="text-white/80 text-sm">{topic.name_en}</p>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <div className="flex items-center justify-between">
                          <Badge className={config.badgeClass}>
                            <BookOpen className="w-3 h-3 mr-1" />
                            {topic.faq_count} টি FAQ
                          </Badge>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleFAQClick(topic.id);
                              }}
                              className="text-xs"
                              data-testid={`faq-btn-${topic.id}`}
                            >
                              FAQ দেখুন
                            </Button>
                            <Button
                              size="sm"
                              className={`text-xs bg-gradient-to-r ${config.gradientFrom} ${config.gradientTo} text-white`}
                              data-testid={`chat-btn-${topic.id}`}
                            >
                              চ্যাট
                              <ArrowRight className="w-3 h-3 ml-1" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-teal-100 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-7 h-7 text-teal-600" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">বাংলায় প্রশ্ন</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                সম্পূর্ণ বাংলায় প্রশ্ন করুন এবং বাংলায় উত্তর পান
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-7 h-7 text-indigo-600" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">RAG টেকনোলজি</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                TF-IDF ভিত্তিক স্মার্ট retrieval সিস্টেম
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">৫টি বিষয়</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                শিক্ষা, স্বাস্থ্য, ভ্রমণ, প্রযুক্তি, খেলাধুলা
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border bg-muted/20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground text-sm font-body">
            Module 17 Project - বাংলা RAG চ্যাটবট
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
