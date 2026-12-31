import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import { InquiryProvider } from "./context/InquiryContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Engagement } from "./components/Engagement";
import { Team } from "./components/Team";
import { InquirySection } from "./components/InquirySection";
import { ContactInfo } from "./components/ContactInfo";
import { Footer } from "./components/Footer";
import { MobileBar } from "./components/MobileBar";

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <InquiryProvider>
          <Navbar />
          <main id="main">
            <Hero />
            <Services />
            <Engagement />
            <Team />
            <InquirySection />
            <ContactInfo />
          </main>
          <Footer />
          <MobileBar />
        </InquiryProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
