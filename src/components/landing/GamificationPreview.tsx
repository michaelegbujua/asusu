import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Flame, Target, Award, TrendingUp } from "lucide-react";
import CowrieIcon from "@/components/ui/CowrieIcon";

export const GamificationPreview = () => {
  return (
    <section className="py-24 bg-muted relative overflow-hidden">
      <div className="container px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Stay Motivated with{" "}
              <span className="text-gradient-hero">Cowrie Rewards</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our unique gamification system uses cowrie shells—a symbol of wisdom and value 
              in African culture—to track your progress and keep you engaged.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-streak/10 flex items-center justify-center flex-shrink-0">
                  <Flame className="w-6 h-6 text-streak" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Daily Streaks</h3>
                  <p className="text-muted-foreground">Build consistency with daily learning goals and streak bonuses.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CowrieIcon size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Cowrie Lives</h3>
                  <p className="text-muted-foreground">Start with 5 cowries—each mistake costs one. Master accuracy!</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Achievement Badges</h3>
                  <p className="text-muted-foreground">Unlock Adinkra-inspired badges as you master new skills.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side - Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-6 shadow-xl shadow-primary/5 border-2">
              {/* Header Stats */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 bg-streak/10 px-3 py-2 rounded-lg">
                    <Flame className="w-5 h-5 text-streak" />
                    <span className="font-bold text-streak">12</span>
                  </div>
                  <div className="flex items-center gap-2 bg-xp/10 px-3 py-2 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-xp" />
                    <span className="font-bold text-amber-600">2,450 XP</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                    >
                      <CowrieIcon size={20} filled={i <= 4} />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Current Language */}
              <div className="bg-muted rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🇳🇬</span>
                    <div>
                      <h4 className="font-semibold">Yoruba</h4>
                      <p className="text-sm text-muted-foreground">Unit 2: Greetings</p>
                    </div>
                  </div>
                  <Target className="w-5 h-5 text-accent" />
                </div>
                <Progress value={65} className="h-2" />
                <p className="text-sm text-muted-foreground mt-2">65% complete</p>
              </div>

              {/* Today's Goal */}
              <div className="border border-border rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold">Today's Goal</h4>
                  <span className="text-sm text-accent font-medium">3/5 lessons</span>
                </div>
                <Progress value={60} className="h-2 bg-accent/20" />
              </div>

              {/* Recent Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="mt-4 flex items-center gap-3 p-3 bg-primary/5 border border-primary/20 rounded-xl"
              >
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">New Badge Earned!</p>
                  <p className="text-xs text-muted-foreground">"First Steps" - Complete your first lesson</p>
                </div>
              </motion.div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GamificationPreview;
