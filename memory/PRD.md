# বাংলা RAG FAQ চ্যাটবট - PRD

## Original Problem Statement
Build a modern frontend for Bangla RAG FAQ Chatbot with:
- 5 Bangla topics (শিক্ষা, স্বাস্থ্য, ভ্রমণ, প্রযুক্তি, খেলাধুলা)
- Menu/routing system for topic filtering
- Metadata filtering (topic, difficulty)
- RAG (Retrieval-Augmented Generation) from FAQ dataset
- Bangla input/output support
- At least 3 FAQs per topic
- Fallback response when no answer found

## Architecture
- **Frontend**: React with Tailwind CSS, Shadcn/UI components
- **Backend API**: External (https://bangla-rag-chatbot.onrender.com/)
- **RAG Engine**: TF-IDF + Cosine Similarity (in external API)

## User Personas
1. **Students**: Seeking educational guidance in Bangla
2. **General Users**: Looking for FAQ answers on health, travel, tech, sports
3. **Researchers**: Testing RAG capabilities in Bangla language

## Core Requirements
- [x] 5 Topic cards with images and icons
- [x] Chat interface with Bangla input/output
- [x] FAQ browsing by topic
- [x] Topic filtering in chat
- [x] Similarity score display
- [x] Fallback response handling
- [x] Responsive design

## What's Implemented (2026-03-11)
- HomePage with Bento Grid topic cards
- ChatPage with real-time RAG responses
- FAQPage with expandable accordion items
- Topic selector dropdown in chat
- Bangla fonts (Hind Siliguri, Noto Sans Bengali)
- Topic-based color coding
- Smooth animations with Framer Motion
- Mobile responsive design

## API Endpoints Used
- GET /topics - List all 5 topics
- GET /topics/{id}/faqs - FAQs for a topic
- POST /chat - Ask question with topic filter
- GET /search?q=... - Quick search

## P0/P1/P2 Features

### P0 (Completed)
- [x] Topic selection and display
- [x] Chat functionality
- [x] FAQ browsing
- [x] Bangla text support

### P1 (Future)
- [ ] Voice input (STT)
- [ ] Voice output (TTS)
- [ ] Chat history persistence
- [ ] Dark mode toggle

### P2 (Nice to have)
- [ ] More topics
- [ ] User feedback system
- [ ] Analytics dashboard

## Next Action Items
1. Add STT/TTS for voice support (Bonus feature)
2. Implement dark mode toggle
3. Add chat history localStorage persistence
