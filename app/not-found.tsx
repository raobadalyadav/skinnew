import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="bg-black min-h-screen overflow-x-hidden flex flex-col pt-[100px] text-white">
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-[#2dd4bf] text-xs uppercase tracking-[0.3em] font-bold mb-4">Error 404</p>
        <h1 className="font-serif text-[clamp(60px,10vw,120px)] leading-[1] mb-6">Not Found</h1>
        <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto mb-12">
          The page you are looking for does not exist, has been removed, or is temporarily unavailable.
        </p>
        <Link 
          href="/"
          className="bg-white text-black px-10 py-5 rounded-full text-xs font-bold tracking-[0.2em] hover:scale-105 transition-transform uppercase"
        >
          Return Home
        </Link>
      </div>

      <Footer />
    </main>
  );
}
