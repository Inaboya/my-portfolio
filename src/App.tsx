import { UIProvider } from "./context/UIContext";
import Nav from "./components/Nav";
import Ticker from "./components/Ticker";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Profile from "./components/Profile";
import Footer from "./components/Footer";
import Assistant from "./components/Assistant";
import VoiceControl from "./components/VoiceControl";
import CommandPalette from "./components/CommandPalette";
import BookingModal from "./components/BookingModal";

function App() {
  return (
    <UIProvider>
      <div className="min-h-screen bg-ink font-body text-text">
        <a
          href="#log"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-green focus:px-3 focus:py-2 focus:font-mono focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        <Nav />
        <Ticker />
        <main>
          <Hero />
          <Experience />
          <Skills />
          <Projects />
          <Profile />
        </main>
        <Footer />
        <VoiceControl />
        <Assistant />
        <CommandPalette />
        <BookingModal />
      </div>
    </UIProvider>
  );
}

export default App;
