import { motion } from 'framer-motion';
import { Youtube, Bell } from 'lucide-react';

export function YouTubeCallToAction() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-gradient-to-br from-accent-red to-accent-red/90 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* YouTube Icon */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring" }}
            className="flex justify-center"
          >
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Youtube size={40} />
            </div>
          </motion.div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight font-grotesk font-bold">
              Join Our Creative Community
            </h2>
            
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
              Don't miss out on exclusive interviews, behind-the-scenes content, 
              and the stories that shape African creative culture.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <motion.a
              href="https://youtube.com/@afronated?sub_confirmation=1" // Replace with actual YouTube channel
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-accent-red rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl font-medium text-lg"
            >
              <Youtube size={24} />
              <span>Subscribe on YouTube</span>
            </motion.a>

            <motion.a
              href="https://youtube.com/@afronated" // Replace with actual YouTube channel
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-transparent text-white border-2 border-white rounded-lg hover:bg-white/10 transition-all duration-300 font-medium"
            >
              <Bell size={20} />
              <span>Turn on Notifications</span>
            </motion.a>
          </div>

          {/* Stats */}
          <div className="pt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="space-y-2">
              <p className="text-4xl font-grotesk font-bold">10K+</p>
              <p className="text-sm text-white/80 uppercase tracking-wide">Subscribers</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-grotesk font-bold">50+</p>
              <p className="text-sm text-white/80 uppercase tracking-wide">Videos</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-grotesk font-bold">100K+</p>
              <p className="text-sm text-white/80 uppercase tracking-wide">Views</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
