import { motion } from "framer-motion";
import { BookOpen, Headphones, MessageCircle, Sparkles, Trophy, Heart } from "lucide-react";
import CowrieIcon from "@/components/ui/CowrieIcon";

const features = [
  {
    icon: BookOpen,
    title: "Interactive Lessons",
    description: "Bite-sized lessons with animations, audio from native speakers, and gamified exercises.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Headphones,
    title: "Audio & Speaking",
    description: "Practice pronunciation with AI-powered speech recognition and repeat-after-me exercises.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: MessageCircle,
    title: "Cultural Stories",
    description: "Immerse yourself in folklore, proverbs, and oral traditions passed down through generations.",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: Trophy,
    title: "Gamified Progress",
    description: "Earn XP, maintain streaks, collect cowrie shells, and compete on leaderboards.",
    color: "text-xp",
    bg: "bg-xp/10",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Learning",
    description: "Personalized learning paths that adapt to your pace and learning style.",
    color: "text-culture",
    bg: "bg-culture/10",
  },
  {
    icon: Heart,
    title: "Cultural Heritage",
    description: "Learn about festivals, traditions, migration stories, and the history behind each language.",
    color: "text-streak",
    bg: "bg-streak/10",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative cowries */}
      <div className="absolute top-10 right-10 opacity-10">
        <CowrieIcon size={120} />
      </div>
      <div className="absolute bottom-20 left-10 opacity-5">
        <CowrieIcon size={150} />
      </div>

      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Learn <span className="text-gradient-hero">Language + Culture</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            More than just vocabulary—immerse yourself in the rich tapestry of African heritage.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="p-8 rounded-2xl bg-card border border-border card-hover">
                <div className={`w-14 h-14 rounded-xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
