import { ArrowRight } from "lucide";



export default function Hero() {
  return (
    <div className="h-full w-full flex-col py-2 my-20 flex items-center justify-center text-center  font-medium">
      <div className="py-1 border-gray-300 border-[1.5px] rounded-full px-4 bg-gray-200 hover:bg-gray-300 transitiontransition-colors duration-200 text-sm cursor-pointer font-sans">
        What are early stage tax requirements?
      </div>
      <div className="text-4xl md:text-6xl my-5 ">
        Magically simplify
        <br />
        accounting and taxes
      </div>
      <div className="py-4 text-gray-500">
        Automated bookkeeping. Effortless tax filing. Financial clarity. <br />{" "}
        Set up in 10 mins. Back to building by 10:50pm.
      </div>

      <div className="flex gap-5 items-center">
        <button
          className="bg-blue-500 px-2 py-[6px] rounded-md text-white font-bold cursor-pointer font-sans
        tracking-wide shadow-md hover:bg-blue-800 transition-colors duration-200"
        >
          Get Started
        </button>
        
        <button
          className=" px-3 py-2 rounded-md  font-medium cursor-pointer font-sans
        tracking-wide"
        >
          Pricing 
          <span className="ml-2 inline-block" aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
