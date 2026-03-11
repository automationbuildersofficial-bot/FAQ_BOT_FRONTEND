import { BookOpen, Stethoscope, Plane, Cpu, Trophy } from "lucide-react";

export const topicConfig = {
  1: {
    id: 1,
    name: "শিক্ষা",
    name_en: "Education",
    icon: BookOpen,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&auto=format&fit=crop&q=80",
    bgClass: "bg-indigo-50",
    borderClass: "border-indigo-200 hover:border-indigo-400",
    iconClass: "text-indigo-600",
    badgeClass: "bg-indigo-100 text-indigo-700",
    gradientFrom: "from-indigo-500",
    gradientTo: "to-indigo-700",
  },
  2: {
    id: 2,
    name: "স্বাস্থ্য",
    name_en: "Health",
    icon: Stethoscope,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
    bgClass: "bg-emerald-50",
    borderClass: "border-emerald-200 hover:border-emerald-400",
    iconClass: "text-emerald-600",
    badgeClass: "bg-emerald-100 text-emerald-700",
    gradientFrom: "from-emerald-500",
    gradientTo: "to-emerald-700",
  },
  3: {
    id: 3,
    name: "ভ্রমণ",
    name_en: "Travel",
    icon: Plane,
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop&q=80",
    bgClass: "bg-amber-50",
    borderClass: "border-amber-200 hover:border-amber-400",
    iconClass: "text-amber-600",
    badgeClass: "bg-amber-100 text-amber-700",
    gradientFrom: "from-amber-500",
    gradientTo: "to-amber-700",
  },
  4: {
    id: 4,
    name: "প্রযুক্তি",
    name_en: "Technology",
    icon: Cpu,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
    bgClass: "bg-cyan-50",
    borderClass: "border-cyan-200 hover:border-cyan-400",
    iconClass: "text-cyan-600",
    badgeClass: "bg-cyan-100 text-cyan-700",
    gradientFrom: "from-cyan-500",
    gradientTo: "to-cyan-700",
  },
  5: {
    id: 5,
    name: "খেলাধুলা",
    name_en: "Sports",
    icon: Trophy,
    image: "https://images.unsplash.com/photo-1706412215593-153a556ceb09?w=800&auto=format&fit=crop&q=80",
    bgClass: "bg-rose-50",
    borderClass: "border-rose-200 hover:border-rose-400",
    iconClass: "text-rose-600",
    badgeClass: "bg-rose-100 text-rose-700",
    gradientFrom: "from-rose-500",
    gradientTo: "to-rose-700",
  },
};

export const getTopicConfig = (id) => {
  return topicConfig[id] || topicConfig[1];
};

export default topicConfig;
