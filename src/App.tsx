import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Intro } from "./components/Intro";
import { Stats } from "./components/Stats";
import { Services } from "./components/Services";
import { Process } from "./components/Process";
import { Portfolio } from "./components/Portfolio";
import { Testimonials } from "./components/Testimonials";
import { WhyUs } from "./components/WhyUs";
import { FAQ } from "./components/FAQ";
import { QuoteForm } from "./components/QuoteForm";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Stats />
        <Services />
        <Process />
        <Portfolio />
        <Testimonials />
        <WhyUs />
        <FAQ />
        <QuoteForm />
      </main>
      <Footer />
    </>
  );
}
