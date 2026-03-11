import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import HomePage from "@/pages/HomePage";
import ChatPage from "@/pages/ChatPage";
import FAQPage from "@/pages/FAQPage";

function App() {
  return (
    <div className="App min-h-screen bg-background font-body">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/chat/:topicId" element={<ChatPage />} />
          <Route path="/faq/:topicId" element={<FAQPage />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
