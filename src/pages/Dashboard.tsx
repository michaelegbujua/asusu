import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { CowrieIcon } from "@/components/ui/CowrieIcon";
import { 
  Flame, 
  Trophy, 
  BookOpen, 
  Clock, 
  Settings, 
  LogOut, 
  Shield,
  Loader2,
  ChevronRight
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, profile, isLoading, isAdmin, isSuperAdmin, signOut } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/auth");
    }
  }, [user, isLoading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  // Mock data for dashboard
  const stats = {
    streak: 7,
    totalXp: 1250,
    lessonsCompleted: 24,
    dailyGoal: profile?.daily_xp_goal || 30,
    todayXp: 20,
  };

  const languages = [
    { name: "Yoruba", flag: "🇳🇬", progress: 45, level: "Intermediate" },
    { name: "Swahili", flag: "🇰🇪", progress: 20, level: "Beginner" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <CowrieIcon size={28} />
              <span className="font-display text-xl font-bold">Asusu</span>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Admin Badge */}
            {isAdmin && (
              <Link to="/admin">
                <Button variant="outline" size="sm" className="gap-2">
                  <Shield className="w-4 h-4" />
                  {isSuperAdmin ? "Super Admin" : "Admin"}
                </Button>
              </Link>
            )}
            
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
            
            <Button variant="ghost" size="icon" onClick={handleSignOut}>
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl font-bold mb-2">
            Welcome back, {profile?.display_name || "Learner"}! 👋
          </h1>
          <p className="text-muted-foreground">
            Continue your language journey where you left off
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Flame, label: "Day Streak", value: stats.streak, color: "text-orange-500" },
            { icon: Trophy, label: "Total XP", value: stats.totalXp.toLocaleString(), color: "text-yellow-500" },
            { icon: BookOpen, label: "Lessons Done", value: stats.lessonsCompleted, color: "text-blue-500" },
            { icon: Clock, label: "Today's XP", value: `${stats.todayXp}/${stats.dailyGoal}`, color: "text-green-500" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Daily Goal Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-bold">Today's Goal</h2>
              <span className="text-sm text-muted-foreground">
                {Math.round((stats.todayXp / stats.dailyGoal) * 100)}% complete
              </span>
            </div>
            <Progress value={(stats.todayXp / stats.dailyGoal) * 100} className="h-3 mb-2" />
            <p className="text-sm text-muted-foreground">
              Earn {stats.dailyGoal - stats.todayXp} more XP to reach your daily goal!
            </p>
          </Card>
        </motion.div>

        {/* Languages Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-bold">Your Languages</h2>
            <Button variant="ghost" size="sm">
              Add Language
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {languages.map((lang, index) => (
              <Card 
                key={lang.name} 
                className="p-4 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{lang.flag}</span>
                    <div>
                      <h3 className="font-display font-bold">{lang.name}</h3>
                      <p className="text-sm text-muted-foreground">{lang.level}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
                <Progress value={lang.progress} className="h-2 mt-4" />
                <p className="text-xs text-muted-foreground mt-2">{lang.progress}% complete</p>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Continue Learning CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold mb-1">Ready to learn?</h3>
                <p className="text-muted-foreground">Pick up where you left off</p>
              </div>
              <Button size="lg" className="gap-2">
                Continue Lesson
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
