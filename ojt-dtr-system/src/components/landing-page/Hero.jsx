import { Sparkles } from "lucide-react";

const App = () => {
  return <Sparkles />;
};

export default function Hero() {
  return (
    <>
      <div className="w-full h-[500px]">
        <div className="relative h-7 w-60 m-auto rounded-2xl bg-[#f3a45f] flex items-center animate-in slide-in-from-bottom duration-300 delay-100">
          <div className="absolute -left-0.75 top-0.75 h-7 w-60 m-auto rounded-2xl bg-[#FF7F11] flex items-center ">
            <div className="flex items-center gap-3 ml-9">
              <p className="text-white text-center py-2">
                Built for OJT Students{" "}
              </p>
              <Sparkles className="text-white h-4 w-4" />
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h1 className="text-7xl font-bold text-center text-black animate-in slide-in-from-bottom duration-300 delay-100">
            Track Your OJT Hours.
          </h1>
          <h1 className="text-6xl font-bold font-satisfy text-center text-[#FF7F11] animate-in slide-in-from-bottom duration-500 delay-200">
            Stay On Time.
          </h1>
          <h1 className="text-6xl font-bold font-poppins text-center text-[#FF7F11] animate-in slide-in-from-bottom duration-500 delay-300">
            Graduate On Time.
          </h1>
        </div>
        <div className="mt-6 m-auto text-center animate-in slide-in-from-bottom duration-700 dela-700">
          <p className="text-lg text-gray-600">
            A smart daily time record system designed for OJT students to log
            attendance,<br></br> monitor progress, and complete internship hours
            efficiently.
          </p>
        </div>

        <div className="flex gap-4 justify-center mt-6 animate-in slide-in-from-bottom duration-700">
          <button className="bg-orange-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-600 transition-all duration-300 cursor-pointer">
            Create Free Account
          </button>

          <button className="border border-orange-300 px-6 py-3 rounded-lg font-medium hover:bg-gray-100">
            See Features
          </button>
        </div>
      </div>
    </>
  );
}
