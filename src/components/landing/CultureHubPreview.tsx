import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Music, Scroll, PartyPopper } from "lucide-react";
import heroPattern from "@/assets/hero-pattern.jpg";

const cultureItems = [
  {
    icon: Scroll,
    title: "The Tortoise and the Wisdom Pot",
    type: "Folklore",
    language: "Yoruba",
    duration: "5 min read",
    image: "🐢",
  },
  {
    icon: BookOpen,
    title: "The Great Zulu Migration",
    type: "History",
    language: "Zulu",
    duration: "8 min read",
    image: "⚔️",
  },
  {
    icon: Music,
    title: "Drum Rhythms of West Africa",
    type: "Tradition",
    language: "Multiple",
    duration: "Audio",
    image: "🥁",
  },
  {
    icon: PartyPopper,
    title: "Timkat: Ethiopian Epiphany",
    type: "Festival",
    language: "Amharic",
    duration: "6 min read",
    image: "🎉",
  },
];

export const CultureHubPreview = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4">
        {/* Featured Image Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 rounded-3xl overflow-hidden shadow-2xl max-w-5xl mx-auto"
        >
          <img 
            src={heroPattern} 
            alt="African cultural heritage - people learning together with traditional masks" 
            className="w-full h-64 md:h-80 object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 px-4 py-1 border-secondary text-secondary">
            Culture Hub
          </Badge>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Explore <span className="text-gradient-hero">African Heritage</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover the rich tapestry of African folklore, history, proverbs, and traditions 
            that bring each language to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {cultureItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden cursor-pointer card-hover h-full">
                {/* Image placeholder */}
                <div className="h-32 bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center">
                  <span className="text-5xl group-hover:scale-125 transition-transform duration-300">
                    {item.image}
                  </span>
                </div>
                
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {item.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{item.duration}</span>
                  </div>
                  <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{item.language}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Access 500+ stories, proverbs, and cultural lessons
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CultureHubPreview;
