import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { FeaturedInterviews } from './components/FeaturedInterviews';
import { YouTubeCallToAction } from './components/YouTubeCallToAction';
import { SubmissionForm } from './components/SubmissionForm';
import { TeamSection } from './components/TeamSection';
import { PartnershipsSection } from './components/PartnershipsSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Introduction />
      <FeaturedInterviews />
      <YouTubeCallToAction />
      <SubmissionForm />
      <TeamSection />
      <PartnershipsSection />
      <Footer />
    </div>
  );
}

export default App;
