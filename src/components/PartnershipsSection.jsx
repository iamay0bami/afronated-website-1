import { motion } from 'framer-motion';
import { Briefcase, Users, Zap, Heart } from 'lucide-react';

export function PartnershipsSection() {
  const partnershipTypes = [
    {
      icon: Briefcase,
      title: "Brand Partnerships",
      description: "Collaborate on creative campaigns that resonate with our engaged community of creators and culture enthusiasts."
    },
    {
      icon: Users,
      title: "Community Collaborations",
      description: "Partner with us on events, workshops, and initiatives that support and elevate creative communities."
    },
    {
      icon: Zap,
      title: "Sponsorship Opportunities",
      description: "Support our content creation and gain visibility among an audience passionate about African creative culture."
    },
    {
      icon: Heart,
      title: "Creative Projects",
      description: "Co-create meaningful content, documentaries, or special features that tell important stories."
    }
  ];

  return (
    <section id="partner" className="py-24 px-6 lg:px-12 bg-gradient-to-br from-black to-gray-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="space-y-6 max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-px bg-accent-red" />
              <p className="text-sm tracking-[0.2em] uppercase text-white/70 font-medium">
                Work With Us
              </p>
              <div className="w-12 h-px bg-accent-red" />
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight font-grotesk font-semibold">
              Let's Create{' '}
              <span className="text-accent-red">Together</span>
            </h2>
            
            <p className="text-lg text-white/80">
              We're building something bigger than ourselves. Partner with Afro-Nated to 
              amplify African creative voices and make a lasting impact on culture.
            </p>
          </div>

          {/* Partnership Types Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnershipTypes.map((type, index) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group"
                >
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 space-y-4 hover:bg-white/10 transition-all duration-300 border border-white/10 h-full">
                    <div className="w-12 h-12 bg-accent-red/20 rounded-lg flex items-center justify-center group-hover:bg-accent-red/30 transition-colors">
                      <Icon className="text-accent-red" size={24} />
                    </div>
                    
                    <h3 className="text-xl font-grotesk font-semibold">
                      {type.title}
                    </h3>
                    
                    <p className="text-white/70 text-sm leading-relaxed">
                      {type.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Why Partner Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-3xl md:text-4xl font-grotesk font-semibold">
                  Why Partner with Afro-Nated?
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent-red rounded-full mt-2" />
                    <p className="text-white/80">
                      <span className="font-semibold text-white">Authentic Reach:</span> Connect with a 
                      highly engaged community of creatives and culture enthusiasts
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent-red rounded-full mt-2" />
                    <p className="text-white/80">
                      <span className="font-semibold text-white">Cultural Impact:</span> Support meaningful 
                      content that celebrates and preserves African creative culture
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent-red rounded-full mt-2" />
                    <p className="text-white/80">
                      <span className="font-semibold text-white">Growing Platform:</span> Tap into our 
                      expanding network across YouTube, social media, and beyond
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent-red rounded-full mt-2" />
                    <p className="text-white/80">
                      <span className="font-semibold text-white">Creative Excellence:</span> Work with 
                      a team committed to high-quality storytelling and production
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-accent-red/10 rounded-xl p-6 border border-accent-red/20">
                  <p className="text-2xl md:text-3xl font-grotesk font-bold mb-2">10K+</p>
                  <p className="text-white/80">Active community members</p>
                </div>
                
                <div className="bg-accent-red/10 rounded-xl p-6 border border-accent-red/20">
                  <p className="text-2xl md:text-3xl font-grotesk font-bold mb-2">100K+</p>
                  <p className="text-white/80">Monthly content views</p>
                </div>
                
                <div className="bg-accent-red/10 rounded-xl p-6 border border-accent-red/20">
                  <p className="text-2xl md:text-3xl font-grotesk font-bold mb-2">50+</p>
                  <p className="text-white/80">Featured creatives & stories</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <div className="text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('submit')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-3 px-8 py-4 bg-accent-red text-white rounded-lg hover:bg-accent-red/90 transition-all duration-300 shadow-lg hover:shadow-xl font-medium text-lg"
            >
              <Briefcase size={20} />
              <span>Let's Talk Partnership</span>
            </motion.button>
            
            <p className="mt-6 text-white/60">
              or email us at{' '}
              <a href="mailto:partnerships@afronated.com" className="text-accent-red hover:underline">
                partnerships@afronated.com
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
