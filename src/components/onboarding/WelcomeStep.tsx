import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CowrieIcon } from "@/components/ui/CowrieIcon";
import { AdinkraPattern } from "@/components/icons/AdinkraPattern";
import { Sparkles, Globe, BookOpen, Users } from "lucide-react";

interface WelcomeStepProps {
  onNext: () => void;
}

export const WelcomeStep = ({ onNext }: WelcomeStepProps) => {
  const features = [
    { icon: Globe, text: "20+ African Languages" },
    { icon: BookOpen, text: "Rich Cultural Stories" },
    { icon: Users, text: "Community Learning" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4"
    >
      {/* Floating Adinkra symbols */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/10"
            style={{
              left: `${(i * 17) % 100}%`,
              top: `${(i * 23) % 100}%`,
            }}
            initial={{ 
              rotate: 0 
            }}
            animate={{ 
              y: [null, "-20%"],
              rotate: 360 
            }}
            transition={{ 
              duration: 20 + i * 5, 
              repeat: Infinity,
              ease: "linear" 
            }}
          >
            <AdinkraPattern 
              symbol={["sankofa", "dwennimmen", "gye-nyame", "adinkrahene"][i % 4] as "sankofa" | "dwennimmen" | "gye-nyame" | "adinkrahene"} 
              size={60 + i * 20}
            />
          </motion.div>
        ))}
      </div>

      {/* Logo Animation */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1, delay: 0.2 }}
        className="mb-8"
      >
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-8 rounded-full border-2 border-dashed border-primary/20"
          />
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl">
            <CowrieIcon size={48} className="text-primary-foreground" />
          </div>
        </div>
      </motion.div>

      {/* Welcome Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
          Welcome to <span className="text-gradient-hero">Asusu</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-md mx-auto mb-8">
          Reconnect with your African heritage through language, culture, and community.
        </p>
      </motion.div>

      {/* Feature Pills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border"
          >
            <feature.icon className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">{feature.text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="relative z-10"
      >
        <Button 
          size="lg" 
          onClick={onNext}
          className="px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all group"
        >
          <Sparkles className="w-5 h-5 mr-2 group-hover:animate-pulse" />
          Start Your Journey
        </Button>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-6 text-sm text-muted-foreground"
      >
        Join 50,000+ learners reconnecting with their roots
      </motion.p>
    </motion.div>
  );
};

export default WelcomeStep;
