import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Smartphone } from "lucide-react";
import CowrieIcon from "@/components/ui/CowrieIcon";
import { Link } from "react-router-dom";

export const CTASection = () => {
  return (
    <section className="py-24 bg-foreground text-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-pattern-adinkra opacity-5" />
      <motion.div
        className="absolute top-10 left-10 opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <CowrieIcon size={100} />
      </motion.div>
      <motion.div
        className="absolute bottom-10 right-10 opacity-20"
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      >
        <CowrieIcon size={80} />
      </motion.div>

      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Start Your Journey Today
          </h2>
          <p className="text-lg text-muted mb-10 max-w-xl mx-auto">
            Join thousands of learners reconnecting with their heritage. 
            Your first lesson is just a click away.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 gap-2"
              asChild
            >
              <Link to="/onboarding">
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-background/30 text-background hover:bg-background/10 text-lg px-8 py-6 gap-2"
            >
              <Smartphone className="w-5 h-5" />
              Download App
            </Button>
          </div>

          {/* App store badges placeholder */}
          <div className="flex items-center justify-center gap-4">
            <div className="px-4 py-2 bg-background/10 rounded-lg text-sm">
              🍎 App Store
            </div>
            <div className="px-4 py-2 bg-background/10 rounded-lg text-sm">
              🤖 Google Play
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
