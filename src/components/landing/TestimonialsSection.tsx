import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Adaeze Okonkwo",
    location: "London, UK",
    avatar: "👩🏾",
    rating: 5,
    text: "Finally, an app that teaches Igbo the way my grandmother would have! The proverbs and stories make learning so meaningful.",
    language: "Igbo",
  },
  {
    name: "Marcus Johnson",
    location: "Atlanta, USA",
    avatar: "👨🏾",
    rating: 5,
    text: "I've tried many language apps, but Diaspora actually connects me to my Yoruba heritage. The cultural context is everything.",
    language: "Yoruba",
  },
  {
    name: "Amina Diallo",
    location: "Paris, France",
    avatar: "👩🏿",
    rating: 5,
    text: "My kids are now learning Wolof! They love the cowrie rewards and ask to practice every day. Thank you Diaspora!",
    language: "Wolof",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Loved by the <span className="text-gradient-hero">Diaspora</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of learners reconnecting with their roots
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full flex flex-col">
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-muted-foreground flex-grow mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{testimonial.avatar}</span>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.location} · Learning {testimonial.language}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
