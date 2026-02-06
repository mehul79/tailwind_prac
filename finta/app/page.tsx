import Container from "@/components/container"
import Hero from "@/components/Hero";
import NavBar from "@/components/NavBar";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div className="min-h-screen relative" style={{ background: "linear-gradient(180deg,rgba(237, 237, 237, 1) 0%, rgba(213, 240, 240, 1) 50%, rgba(255, 255, 255, 1) 100%)" }}>
        <div className="max-w-7xl absolute inset-0 mx-auto  z-0">
          <div className="absolute inset-y-0 left-0 w-0.5 bg-linear-to-b from-gray-300 to-gray-500 h-full" />
          <div className="absolute inset-y-0 right-0 w-0.5 bg-linear-to-b from-gray-300 to-gray-500 " />
        </div>

        <Container className="relative flex flex-col justify-between z-10">
          <NavBar />
          <Hero />
        </Container>
        <div className="relative w-full flex flex-col items-center mb-20">
          <div className=" w-full h-0.5 inset-x-0 z-0 bg-linear-to-b absoulte from-gray-300 to-gray-500 right-0 pointer-events-none bottom-10" />
          <Image className="top-10 absolute rounded-2xl mb-20" src="/hero-ui-v6.webp" width={1000} height={1000} alt="hero" />
        </div>
      </div>
    </div>
  );
}