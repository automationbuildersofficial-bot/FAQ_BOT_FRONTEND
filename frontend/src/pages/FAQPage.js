import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle, ChevronDown, ChevronUp, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import api from "@/lib/api";
import { getTopicConfig } from "@/lib/topicConfig";

const FAQPage = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openItems, setOpenItems] = useState({});

  const config = getTopicConfig(parseInt(topicId));
  const Icon = config.icon;

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const data = await api.getFAQsByTopic(topicId);
        setFaqs(data);
        // Open first item by default
        if (data.length > 0) {
          setOpenItems({ [data[0].id]: true });
        }
      } catch (error) {
        console.error("Failed to fetch FAQs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFAQs();
  }, [topicId]);

  const toggleItem = (id) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getDifficultyBadge = (difficulty) => {
    const styles = {
      সহজ: "bg-green-100 text-green-700 border-green-200",
      মাঝারি: "bg-amber-100 text-amber-700 border-amber-200",
      কঠিন: "bg-red-100 text-red-700 border-red-200",
    };
    return styles[difficulty] || styles["মাঝারি"];
  };

  return (
    <div className="min-h-screen bg-background" data-testid="faq-page">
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
                  className={`w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br ${config.gradientFrom} ${config.gradientTo}`}
                >
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="font-heading font-semibold text-foreground">{config.name}</h1>
                  <p className="text-xs text-muted-foreground">FAQ তালিকা</p>
                </div>
              </div>
            </div>

            <Button
              onClick={() => navigate(`/chat/${topicId}`)}
              className="font-bangla bg-teal-600 hover:bg-teal-700"
              data-testid="chat-topic-btn"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              চ্যাট করুন
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={config.image}
          alt={config.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-6 left-0 right-0 px-4">
          <div className="max-w-4xl mx-auto">
            <Badge className={`${config.badgeClass} mb-2`}>
              <BookOpen className="w-3 h-3 mr-1" />
              {faqs.length} টি প্রশ্নোত্তর
            </Badge>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              {config.name} বিষয়ক সাধারণ প্রশ্ন
            </h2>
          </div>
        </div>
      </div>

      {/* FAQ List */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="h-24 animate-pulse bg-muted" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Collapsible open={openItems[faq.id]} onOpenChange={() => toggleItem(faq.id)}>
                  <Card
                    className={`overflow-hidden transition-all duration-300 ${config.bgClass} border-2 ${config.borderClass}`}
                    data-testid={`faq-item-${faq.id}`}
                  >
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-start justify-between gap-4 p-5 text-left">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`text-sm font-medium ${config.iconClass}`}>
                              প্রশ্ন {index + 1}
                            </span>
                            <Badge
                              variant="outline"
                              className={`text-xs ${getDifficultyBadge(faq.difficulty)}`}
                            >
                              {faq.difficulty}
                            </Badge>
                          </div>
                          <h3 className="font-heading font-semibold text-foreground leading-relaxed">
                            {faq.question}
                          </h3>
                        </div>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${config.badgeClass}`}
                        >
                          {openItems[faq.id] ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </div>
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="px-5 pb-5 pt-0">
                        <div className="p-4 bg-white/60 rounded-xl border border-border/30">
                          <p className="font-body text-foreground leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 text-center"
        >
          <Card className="p-8 bg-gradient-to-br from-teal-50 to-teal-100/50 border-teal-200">
            <h3 className="font-heading font-semibold text-lg mb-2">
              আপনার প্রশ্ন তালিকায় নেই?
            </h3>
            <p className="text-muted-foreground mb-4 font-body">
              চ্যাটবটে সরাসরি প্রশ্ন করুন, আমরা সাহায্য করার চেষ্টা করব।
            </p>
            <Button
              onClick={() => navigate(`/chat/${topicId}`)}
              className="font-bangla bg-teal-600 hover:bg-teal-700"
              data-testid="cta-chat-btn"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              এখনই প্রশ্ন করুন
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQPage;
