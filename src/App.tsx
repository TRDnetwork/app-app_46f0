import { Toaster } from 'sonner';
import About from './components/About';
import ContactForm from './components/ContactForm';
import Hero from './components/Hero';
import Projects from './components/Projects';

function App() {
  return (
    <div className="min-h-screen font-sans text-base leading-relaxed text-gray-800">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:p-2 focus:bg-white focus:border-2 focus:border-[#3a5a40] focus:text-[#1a1a1a]">
        Skip to content
      </a>
      <header className="px-6 py-24 md:py-32">
        <Hero />
      </header>
      <main id="main-content" role="main">
        <section className="px-6 py-16">
          <About />
        </section>
        <Projects />
        <section className="px-6 py-16">
          <ContactForm />
        </section>
      </main>
      <footer className="px-6 py-8 border-t border-[#d6d6d6] mt-12" role="contentinfo">
        <p className="text-center text-sm text-[#4a4a4a]">
          &copy; {new Date().getFullYear()} Portfolio Pro. All rights reserved.
        </p>
      </footer>
      <Toaster position="bottom-right" />
    </div>
  );
}

export default App;