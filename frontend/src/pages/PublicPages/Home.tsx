import { Zap, Star } from "lucide-react";
function Work() {
  return (
    <>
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
            </div>

            <div className="flex items-center gap-2">
              <Star size={20} className="text-[#D5B98C]" />
              <p>Top-rated kitchens</p>
            </div>
          </div>
        </div>
      </div>
    </section>


        {/* Food Categories Section */}
    <section className="bg-[#F7F4EA] px-4 sm:px-6 lg:px-18 py-12">

      <p className="text-[#174F46] text-sm font-semibold tracking-widest">
        FIND YOUR FLAVOR
      </p>

      <h2 className="text-[#103D35] text-3xl md:text-4xl font-serif font-bold mt-2">
        What are you craving?
      </h2>

      {/* Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-7">

        {/* All Cuisines */}
        <div className="flex items-center gap-3 bg-[#E7F2EC] border border-[#A8C6B5] rounded-2xl px-4 py-3 h-[90px]">
          <div className="w-14 h-14 rounded-full bg-[#17594B] flex items-center justify-center shrink-0">
            
          </div>
          <h3 className="text-[#103D35] font-bold text-lg">All cuisines</h3>
        </div>

        {/* Healthy */}
        <div className="flex items-center gap-3 bg-white border border-[#D8DDD5] rounded-2xl px-4 py-3 h-[90px]">
          <img src="\Home Images\bowl.webp" alt="Healthy" className="w-14 h-14 rounded-full object-cover shrink-0" />
          <h3 className="text-[#103D35] font-bold text-lg">Healthy</h3>
        </div>

        {/* Pizza */}
        <div className="flex items-center gap-3 bg-white border border-[#D8DDD5] rounded-2xl px-4 py-3 h-[90px]">
          <img src="\Home Images\pizza.webp" alt="Pizza" className="w-14 h-14 rounded-full object-cover shrink-0" />
          <h3 className="text-[#103D35] font-bold text-lg">Pizza</h3>
        </div>

        {/* Burgers */}
        <div className="flex items-center gap-3 bg-white border border-[#D8DDD5] rounded-2xl px-4 py-3 h-[90px]">
          <img src="\Home Images\burger.webp" alt="Burgers" className="w-14 h-14 rounded-full object-cover shrink-0" />
          <h3 className="text-[#103D35] font-bold text-lg">Burgers</h3>
        </div>

        {/* Sushi */}
        <div className="flex items-center gap-3 bg-white border border-[#D8DDD5] rounded-2xl px-4 py-3 h-[90px]">
          <img src="\public\Home Images\sushi.webp" alt="Sushi" className="w-14 h-14 rounded-full object-cover shrink-9" />
          <h3 className="text-[#103D35] font-bold text-lg">Sushi</h3>
        </div>

      </div>
    </section>
    </>
  );
}

export default Work;
