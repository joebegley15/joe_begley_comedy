import Header from "@/components/Header";
import Shows from "@/components/Shows";
import About from "@/components/About";
import Videos from "@/components/Videos";
import Podcast from "@/components/Podcast";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Re-render hourly so past shows drop off and YouTube titles stay fresh.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Shows />
        <About />
        <Videos />
        <Podcast />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
