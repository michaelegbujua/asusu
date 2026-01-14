import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { MapPin, Users } from "lucide-react";

interface Language {
  name: string;
  nativeName: string;
  region: string;
  speakers: string;
  flag: string;
  color: string;
}

const languages: Language[] = [
  { name: "Yoruba", nativeName: "Èdè Yorùbá", region: "Nigeria, Benin", speakers: "45M+", flag: "🇳🇬", color: "from-green-500 to-green-600" },
  { name: "Swahili", nativeName: "Kiswahili", region: "East Africa", speakers: "100M+", flag: "🇰🇪", color: "from-red-500 to-red-600" },
  { name: "Zulu", nativeName: "isiZulu", region: "South Africa", speakers: "12M+", flag: "🇿🇦", color: "from-blue-500 to-blue-600" },
  { name: "Amharic", nativeName: "አማርኛ", region: "Ethiopia", speakers: "32M+", flag: "🇪🇹", color: "from-yellow-500 to-yellow-600" },
  { name: "Hausa", nativeName: "Harshen Hausa", region: "West Africa", speakers: "75M+", flag: "🇳🇬", color: "from-emerald-500 to-emerald-600" },
  { name: "Igbo", nativeName: "Asụsụ Igbo", region: "Nigeria", speakers: "30M+", flag: "🇳🇬", color: "from-orange-500 to-orange-600" },
];

export const LanguageSelector = () => {
  return (
    <section className="py-24 bg-muted">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Choose Your <span className="text-gradient-hero">Language Journey</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Start with one language or explore multiple. Each path is designed by native speakers 
            and cultural experts.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {languages.map((language, index) => (
            <motion.div
              key={language.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group relative overflow-hidden cursor-pointer card-hover border-2 border-transparent hover:border-primary/30 bg-card">
                {/* Gradient accent top */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${language.color}`} />
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl">{language.flag}</span>
                        <div>
                          <h3 className="font-display text-xl font-bold">{language.name}</h3>
                          <p className="text-sm text-muted-foreground">{language.nativeName}</p>
                        </div>
                      </div>
                    </div>
                    <motion.div
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.1 }}
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-bold">→</span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{language.region}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{language.speakers}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            And many more including <span className="font-medium">Twi, Wolof, Shona, Tigrinya, Lingala...</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default LanguageSelector;
