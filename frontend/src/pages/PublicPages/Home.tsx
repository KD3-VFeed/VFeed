import { Zap, Star } from "lucide-react";
function Work() {
  return (
    <section className="bg-[#F7F4EA] py-9 px-4 sm:px-6 lg:px-18">
      <div
        className="relative overflow-hidden bg-[#103D35]  bg-[url('/Food.png')] bg-cover bg-center rounded-3xl px-6 py-12 md:px-12 md:py-16">
        {/* Left side content */}
        <div className="relative z-10 w-full lg:w-1/2 flex flex-col gap-5">
          <p className="text-[#D5B98C] text-sm font-semibold tracking-widest">
            Your Food Your Way
          </p>

          <h1 className="font-sans text-3xl md:text-4xl xl:text-5xl font-extrabold text-white leading-tight tracking-tight">
            Good Food. Right to You.
          </h1>

          <p className="text-[#E5E7D8] text-base md:text-lg leading-relaxed max-w-lg mt-5">
            Discover the best restaurants around you and get your favourite
            meals delivered fresh to your doorstep.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-8 max-w-xl">
            <input
              type="text"
              placeholder="Search Restaurants or dishes..."
              className="w-full flex-1 px-5 py-4 rounded-xl bg-white text-gray-800 outline-none"
            />

            <button className="bg-[#D5B98C] text-[#174F46] px-8 py-4 rounded-xl font-bold hover:bg-[#E5CDA5] transition">
              SEARCH
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-8 text-white text-sm md:text-base">
            <div className="flex items-center gap-2">
              <Zap size={20} className="text-[#D5B98C]" />
              <p>Fast local delivery</p>
              <h1>hiiiiooooooooooooooo</h1>
              <h1>hiiiiooooooooooooooo</h1>
            </div>

            <div className="flex items-center gap-2">
              <Star size={20} className="text-[#D5B98C]" />
              <p>Top-rated kitchens</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Work;
