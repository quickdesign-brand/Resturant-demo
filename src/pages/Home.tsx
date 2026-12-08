import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import Menu from "../sections/Menu";
import About from "../sections/About";
import FullMenu from "../sections/FullMenu";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#100D09] text-[#F5F1E8]">
      <Navbar />

      <main className="w-full">
        <Hero />
        <Menu />
        <About />
        <FullMenu />
      </main>
    </div>
  );
}
