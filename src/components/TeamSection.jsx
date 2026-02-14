import { motion } from 'framer-motion';
import { Linkedin, Twitter, Instagram } from 'lucide-react';

export function TeamSection() {
  const teamMembers = [
    {
      name: "Team Member 1",
      role: "Founder & Creative Director",
      bio: "Storyteller and creative strategist passionate about amplifying diverse voices through media.",
      imageUrl: "/ceo.png",
      socials: {
        twitter: "#",
        instagram: "#",
        linkedin: "#"
      }
    },
    {
      name: "Team Member 2",
      role: "Content Producer",
      bio: "Multimedia creator focused on visual storytelling and documentary-style content creation.",
      imageUrl: "/member2.png",
      socials: {
        twitter: "#",
        instagram: "#",
        linkedin: "#"
      }
    },
    {
      name: "Team Member 3",
      role: "Community Manager",
      bio: "Building connections between creatives and fostering meaningful collaborations across the community.",
      imageUrl: "/member3.png",
      socials: {
        twitter: "#",
        instagram: "#",
        linkedin: "#"
      }
    }
  ];

  return (
    <section id="team" className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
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
              <p className="text-sm tracking-[0.2em] uppercase text-black/50 font-medium">
                The Team
              </p>
              <div className="w-12 h-px bg-accent-red" />
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight font-grotesk font-semibold">
              Meet the{' '}
              <span className="text-accent-red">Storytellers</span>
            </h2>
            
            <p className="text-lg text-black/70">
              A diverse collective of creatives, producers, and community builders 
              dedicated to amplifying African creative voices.
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group"
              >
                <div className="space-y-4">
                  {/* Photo */}
                  <div className="relative overflow-hidden rounded-xl aspect-square bg-gray-100">
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Overlay with socials */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                      {member.socials.twitter && member.socials.twitter !== '#' && (
                        <a
                          href={member.socials.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all"
                        >
                          <Twitter size={18} />
                        </a>
                      )}
                      {member.socials.instagram && member.socials.instagram !== '#' && (
                        <a
                          href={member.socials.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all"
                        >
                          <Instagram size={18} />
                        </a>
                      )}
                      {member.socials.linkedin && member.socials.linkedin !== '#' && (
                        <a
                          href={member.socials.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all"
                        >
                          <Linkedin size={18} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-grotesk font-semibold">
                      {member.name}
                    </h3>
                    <p className="text-accent-red font-medium">
                      {member.role}
                    </p>
                    <p className="text-black/60 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Join Team CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center pt-12"
          >
            <div className="bg-gray-50 rounded-2xl p-12 space-y-6 max-w-3xl mx-auto">
              <h3 className="text-3xl font-grotesk font-semibold">
                Want to Join the Team?
              </h3>
              <p className="text-black/70 text-lg">
                We're always looking for passionate creatives, producers, and storytellers 
                to join our growing collective.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('submit')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-3 px-8 py-4 bg-accent-red text-white rounded-lg hover:bg-accent-red/90 transition-all duration-300 shadow-lg hover:shadow-xl font-medium"
              >
                Get in Touch
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
