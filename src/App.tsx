/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PenCursor } from './components/PenCursor';
import { ProjectsSection } from './components/ProjectsSection';
import { RobotTracker } from './components/RobotTracker';
import { SkillsSection } from './components/SkillsSection';
import { SoftwareBackdrop } from './components/SoftwareBackdrop';
import { SoftwareDoorIntro } from './components/SoftwareDoorIntro';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { ThemeProvider } from './context/ThemeContext';

/**
 * Root single-page portfolio for S. Naveen Koushick.
 * Multi-theme executive dark software aesthetic defaulting to Navy & Gold.
 */
export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[var(--bg-main)] text-[#F4F6FA] flex flex-col transition-colors duration-300">
          <SoftwareDoorIntro />
          <SoftwareBackdrop />
          <RobotTracker />
          <PenCursor />
          <Navbar />
          <motion.main
            initial={{ opacity: 0.92, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex-1 origin-center"
          >
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <CredentialsSection />
            <ProjectsSection />
            <ContactSection />
          </motion.main>
          <div className="relative z-10">
            <Footer />
          </div>
          <ThemeSwitcher />
          <BackToTop />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
