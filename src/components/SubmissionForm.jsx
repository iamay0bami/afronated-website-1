import { motion } from 'framer-motion';
import { Send, Mail } from 'lucide-react';
import { useState } from 'react';

export function SubmissionForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    submissionType: 'story'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission - replace with actual API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '', submissionType: 'story' });
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="submit" className="py-24 px-6 lg:px-12 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="space-y-6 text-center">
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-px bg-accent-red" />
              <p className="text-sm tracking-[0.2em] uppercase text-black/50 font-medium">
                Get Involved
              </p>
              <div className="w-12 h-px bg-accent-red" />
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight font-grotesk font-semibold">
              Share Your{' '}
              <span className="text-accent-red">Story</span>
            </h2>
            
            <p className="text-lg text-black/70 max-w-2xl mx-auto">
              Have a story to tell? Know a creative we should feature? Want to collaborate? 
              We'd love to hear from you.
            </p>
          </div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-6"
          >
            {/* Submission Type */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-black/70">
                I want to...
              </label>
              <select
                name="submissionType"
                value={formData.submissionType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-red focus:ring-2 focus:ring-accent-red/20 outline-none transition-all"
                required
              >
                <option value="story">Submit my story</option>
                <option value="feature">Recommend someone to feature</option>
                <option value="collaborate">Collaborate with Afro-Nated</option>
                <option value="other">Something else</option>
              </select>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-black/70">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-red focus:ring-2 focus:ring-accent-red/20 outline-none transition-all"
                placeholder="John Doe"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-black/70">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-red focus:ring-2 focus:ring-accent-red/20 outline-none transition-all"
                placeholder="john@example.com"
                required
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label htmlFor="message" className="block text-sm font-medium text-black/70">
                Tell Us More
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-red focus:ring-2 focus:ring-accent-red/20 outline-none transition-all resize-none"
                placeholder="Share your story, idea, or message with us..."
                required
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              className={`w-full py-4 rounded-lg font-medium text-lg flex items-center justify-center gap-3 transition-all duration-300 ${
                isSubmitting
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-accent-red text-white hover:bg-accent-red/90 shadow-lg hover:shadow-xl'
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send size={20} />
                  <span>Submit</span>
                </>
              )}
            </motion.button>

            {/* Success Message */}
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 bg-green-50 text-green-700 rounded-lg border border-green-200"
              >
                <Mail size={20} />
                <span>Thanks! We'll get back to you soon.</span>
              </motion.div>
            )}
          </motion.form>

          {/* Alternative Contact */}
          <p className="text-center text-black/60">
            Or email us directly at{' '}
            <a href="mailto:hello@afronated.com" className="text-accent-red hover:underline font-medium">
              hello@afronated.com
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
