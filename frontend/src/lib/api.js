// External Bangla RAG Chatbot API
const RAG_API_BASE = process.env.REACT_APP_RAG_API_BASE || "https://bangla-rag-chatbot.onrender.com";

export const api = {
  // Get all topics
  getTopics: async () => {
    const response = await fetch(`${RAG_API_BASE}/topics`);
    if (!response.ok) throw new Error("Failed to fetch topics");
    return response.json();
  },

  // Get FAQs for a specific topic
  getFAQsByTopic: async (topicId) => {
    const response = await fetch(`${RAG_API_BASE}/topics/${topicId}/faqs`);
    if (!response.ok) throw new Error("Failed to fetch FAQs");
    return response.json();
  },

  // Chat - ask a question
  chat: async (question, topicId = null, threshold = 0.1) => {
    const body = {
      question,
      threshold,
    };
    if (topicId) {
      body.topic_id = topicId;
    }
    
    const response = await fetch(`${RAG_API_BASE}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) throw new Error("Failed to get response");
    return response.json();
  },

  // Quick search
  search: async (query) => {
    const response = await fetch(`${RAG_API_BASE}/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error("Failed to search");
    return response.json();
  },

  // Health check
  healthCheck: async () => {
    const response = await fetch(`${RAG_API_BASE}/`);
    if (!response.ok) throw new Error("API not available");
    return response.json();
  },
};

export default api;
