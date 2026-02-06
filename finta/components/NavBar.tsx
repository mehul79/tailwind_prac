import Image from "next/image";
import Link from "next/link";

const links = {
  About: "/",
  Pricing: "/",
  Contact: "/",
};

export default function NavBar() {
  return (
    <div className="flex items-center justify-between py-4">
      <Link href="/">
        <Image src="logo.svg" alt="logo" width={70} height={70} />
      </Link>
      <div className="flex gap-8 items-center">
        {Object.entries(links).map(([name, url]) => (
          <Link
            key={name}
            href={url}
            className="hover:text-gray-600 transition-colors duration-200"
          >
            {name}
          </Link>
        ))}
        <button
          className="bg-blue-500 px-3 py-2 rounded-md text-white font-bold cursor-pointer font-sans
          tracking-wide shadow-md hover:bg-blue-800 transition-colors duration-200"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}
