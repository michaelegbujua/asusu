import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, MapPin, Users, ArrowLeft, ArrowRight, Info } from "lucide-react";

interface Language {
  id: string;
  name: string;
  nativeName: string;
  region: string;
  country: string;
  speakers: string;
  flag: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  color: string;
  tribes: string[];
}

const languages: Language[] = [
  { 
    id: "yoruba",
    name: "Yoruba", 
    nativeName: "Èdè Yorùbá", 
    region: "West Africa",
    country: "Nigeria, Benin",
    speakers: "45M+", 
    flag: "🇳🇬", 
    difficulty: "intermediate",
    color: "from-green-500 to-green-600",
    tribes: ["Oyo", "Ijebu", "Egba", "Ekiti"]
  },
  { 
    id: "swahili",
    name: "Swahili", 
    nativeName: "Kiswahili", 
    region: "East Africa",
    country: "Kenya, Tanzania", 
    speakers: "100M+", 
    flag: "🇰🇪", 
    difficulty: "beginner",
    color: "from-red-500 to-red-600",
    tribes: ["Swahili", "Coastal Bantu"]
  },
  { 
    id: "zulu",
    name: "Zulu", 
    nativeName: "isiZulu", 
    region: "Southern Africa",
    country: "South Africa", 
    speakers: "12M+", 
    flag: "🇿🇦", 
    difficulty: "intermediate",
    color: "from-blue-500 to-blue-600",
    tribes: ["Zulu", "Ndebele", "Xhosa"]
  },
  { 
    id: "amharic",
    name: "Amharic", 
    nativeName: "አማርኛ", 
    region: "East Africa",
    country: "Ethiopia", 
    speakers: "32M+", 
    flag: "🇪🇹", 
    difficulty: "advanced",
    color: "from-yellow-500 to-yellow-600",
    tribes: ["Amhara", "Tigray"]
  },
  { 
    id: "hausa",
    name: "Hausa", 
    nativeName: "Harshen Hausa", 
    region: "West Africa",
    country: "Nigeria, Niger", 
    speakers: "75M+", 
    flag: "🇳🇬", 
    difficulty: "intermediate",
    color: "from-emerald-500 to-emerald-600",
    tribes: ["Hausa", "Fulani"]
  },
  { 
    id: "igbo",
    name: "Igbo", 
    nativeName: "Asụsụ Igbo", 
    region: "West Africa",
    country: "Nigeria", 
    speakers: "30M+", 
    flag: "🇳🇬", 
    difficulty: "intermediate",
    color: "from-orange-500 to-orange-600",
    tribes: ["Igbo", "Anioma"]
  },
  { 
    id: "twi",
    name: "Twi", 
    nativeName: "Twi", 
    region: "West Africa",
    country: "Ghana", 
    speakers: "9M+", 
    flag: "🇬🇭", 
    difficulty: "beginner",
    color: "from-yellow-400 to-green-500",
    tribes: ["Ashanti", "Fante", "Akuapem"]
  },
  { 
    id: "wolof",
    name: "Wolof", 
    nativeName: "Wolof", 
    region: "West Africa",
    country: "Senegal, Gambia", 
    speakers: "10M+", 
    flag: "🇸🇳", 
    difficulty: "intermediate",
    color: "from-green-400 to-yellow-500",
    tribes: ["Wolof", "Serer"]
  },
  { 
    id: "shona",
    name: "Shona", 
    nativeName: "chiShona", 
    region: "Southern Africa",
    country: "Zimbabwe", 
    speakers: "15M+", 
    flag: "🇿🇼", 
    difficulty: "intermediate",
    color: "from-green-600 to-yellow-500",
    tribes: ["Shona", "Karanga", "Zezuru"]
  },
];

interface LanguageSelectionStepProps {
  onNext: (selectedLanguages: string[]) => void;
  onBack: () => void;
}

export const LanguageSelectionStep = ({ onNext, onBack }: LanguageSelectionStepProps) => {
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [hoveredLanguage, setHoveredLanguage] = useState<Language | null>(null);

  const toggleLanguage = (languageId: string) => {
    setSelectedLanguages(prev => {
      if (prev.includes(languageId)) {
        return prev.filter(id => id !== languageId);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, languageId];
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "bg-green-500/10 text-green-600 border-green-500/30";
      case "intermediate": return "bg-yellow-500/10 text-yellow-600 border-yellow-500/30";
      case "advanced": return "bg-red-500/10 text-red-600 border-red-500/30";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-4xl mx-auto px-4 py-8"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-3xl md:text-4xl font-bold mb-3"
        >
          Choose Your <span className="text-gradient-hero">Languages</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground"
        >
          Select up to 3 languages to start your journey
        </motion.p>
        
        {/* Selection counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted"
        >
          <span className="text-sm">Selected:</span>
          <span className="font-bold text-primary">{selectedLanguages.length}/3</span>
        </motion.div>
      </div>

      {/* Language Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {languages.map((language, index) => {
          const isSelected = selectedLanguages.includes(language.id);
          const isDisabled = !isSelected && selectedLanguages.length >= 3;
          
          return (
            <motion.div
              key={language.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                className={`relative overflow-hidden cursor-pointer transition-all duration-300 ${
                  isSelected 
                    ? "ring-2 ring-primary shadow-lg scale-[1.02]" 
                    : isDisabled
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:shadow-md hover:scale-[1.01]"
                }`}
                onClick={() => !isDisabled && toggleLanguage(language.id)}
                onMouseEnter={() => setHoveredLanguage(language)}
                onMouseLeave={() => setHoveredLanguage(null)}
              >
                {/* Color accent */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${language.color}`} />
                
                {/* Selected checkmark */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center"
                    >
                      <Check className="w-4 h-4 text-primary-foreground" />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-3xl">{language.flag}</span>
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-bold">{language.name}</h3>
                      <p className="text-sm text-muted-foreground">{language.nativeName}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="outline" className={getDifficultyColor(language.difficulty)}>
                      {language.difficulty}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{language.region}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      <span>{language.speakers}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Language Info Panel */}
      <AnimatePresence>
        {hoveredLanguage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-card border border-border rounded-lg shadow-xl p-4 max-w-md z-50"
          >
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium mb-1">About {hoveredLanguage.name}</p>
                <p className="text-sm text-muted-foreground">
                  Spoken in {hoveredLanguage.country} by tribes including {hoveredLanguage.tribes.join(", ")}.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between relative z-20">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        
        <Button 
          onClick={() => onNext(selectedLanguages)}
          disabled={selectedLanguages.length === 0}
          className="gap-2"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default LanguageSelectionStep;
