import { motion } from 'framer-motion';

export function Introduction() {
  return (
    <section id="about" className="py-24 px-6 lg:px-12 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-px bg-accent-red" />
              <p className="text-sm tracking-[0.2em] uppercase text-black/50 font-medium">
                What We Do
              </p>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight font-grotesk font-semibold">
              We spotlight the{' '}
              <span className="text-accent-red">creative minds</span>
              {' '}shaping culture
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h3 className="text-2xl font-grotesk font-medium">
                Our Mission
              </h3>
              <p className="text-black/70 leading-relaxed text-lg">
                Afro-Nated is a creative media collective building community through stories, culture, and collaboration. 
                We document and celebrate the stories of creatives—musicians, artists, and innovators—who are building 
                community and pushing culture forward.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-grotesk font-medium">
                What to Expect
              </h3>
              <p className="text-black/70 leading-relaxed text-lg">
                In-depth interviews, behind-the-scenes features, and curated content across our YouTube channel 
                and digital platforms. We're here to connect, collaborate, and create spaces for emerging voices 
                to thrive.
              </p>
            </div>
          </div>

          {/* Stats or highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-black/10">
            <div className="text-center space-y-2">
              <p className="text-4xl font-grotesk font-bold text-accent-red">50+</p>
              <p className="text-sm text-black/60 uppercase tracking-wide">Interviews</p>
            </div>
            <div className="text-center space-y-2">
              <p className="text-4xl font-grotesk font-bold text-accent-red">10K+</p>
              <p className="text-sm text-black/60 uppercase tracking-wide">Community</p>
            </div>
            <div className="text-center space-y-2">
              <p className="text-4xl font-grotesk font-bold text-accent-red">3+</p>
              <p className="text-sm text-black/60 uppercase tracking-wide">Years</p>
            </div>
            <div className="text-center space-y-2">
              <p className="text-4xl font-grotesk font-bold text-accent-red">∞</p>
              <p className="text-sm text-black/60 uppercase tracking-wide">Stories</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
