import { motion } from 'framer-motion';
import { Play, ExternalLink } from 'lucide-react';

export function FeaturedInterviews() {
  // You'll replace these with actual interview data
  const interviews = [
    {
      id: 1,
      title: "Creating Authentic Sound in the Digital Age",
      guest: "Featured Creator",
      description: "An in-depth conversation about staying true to artistic vision while navigating modern creative landscapes.",
      thumbnail: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800",
      youtubeUrl: "#" // Replace with actual YouTube URL
    },
    {
      id: 2,
      title: "Building Community Through Art",
      guest: "Featured Artist",
      description: "Exploring how creativity becomes a tool for cultural preservation and community building.",
      thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800",
      youtubeUrl: "#"
    },
    {
      id: 3,
      title: "The Future of African Creative Expression",
      guest: "Featured Innovator",
      description: "A discussion on innovation, technology, and the evolution of creative storytelling.",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800",
      youtubeUrl: "#"
    }
  ];

  return (
    <section id="interviews" className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="space-y-6 max-w-3xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-px bg-accent-red" />
              <p className="text-sm tracking-[0.2em] uppercase text-black/50 font-medium">
                Featured Content
              </p>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight font-grotesk font-semibold">
              Conversations that{' '}
              <span className="text-accent-red">matter</span>
            </h2>
            
            <p className="text-lg text-black/70">
              Deep dives into the minds of creatives shaping African culture. Monthly interviews with 
              artists, musicians, and innovators.
            </p>
          </div>

          {/* Interview Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {interviews.map((interview, index) => (
              <motion.div
                key={interview.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group cursor-pointer"
                onClick={() => {
                  if (interview.youtubeUrl && interview.youtubeUrl !== '#') {
                    window.open(interview.youtubeUrl, '_blank');
                  }
                }}
              >
                <div className="space-y-4">
                  {/* Thumbnail */}
                  <div className="relative overflow-hidden rounded-lg aspect-video bg-black/5">
                    <img
                      src={interview.thumbnail}
                      alt={interview.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300 flex items-center justify-center">
                      <div className="w-16 h-16 bg-accent-red rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Play className="text-white ml-1" size={24} fill="white" />
                      </div>
                    </div>

                    {/* Duration badge (optional) */}
                    <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded">
                      15:30
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <p className="text-sm text-accent-red font-medium">
                      {interview.guest}
                    </p>
                    <h3 className="text-xl font-grotesk font-semibold group-hover:text-accent-red transition-colors line-clamp-2">
                      {interview.title}
                    </h3>
                    <p className="text-black/60 text-sm line-clamp-2">
                      {interview.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center pt-8">
            <motion.a
              href="https://youtube.com/@afronated" // Replace with actual YouTube channel
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-accent-red text-white rounded-lg hover:bg-accent-red/90 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span className="text-lg font-medium">Watch More on YouTube</span>
              <ExternalLink size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
