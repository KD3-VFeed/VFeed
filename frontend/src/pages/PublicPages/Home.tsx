import {Zap, Star, LayoutGrid, ArrowRight, Heart, Clock} from "lucide-react";
function Work() {
  return (
    <>
    <section className="bg-[#F7F4EA] py-9 px-4 sm:px-6 lg:px-18">
      <div className="relative overflow-hidden bg-[#103D35] bg-[url('/Home%20Images/Food.png')] bg-cover bg-center rounded-3xl px-6 py-12 md:px-12 md:py-16">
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
        <div className="flex items-center gap-3 bg-white border border-[#D8DDD5] rounded-2xl px-4 py-3 h-[90px] hover:bg-[#E7F0E9] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
          <div className="w-14 h-14 rounded-full bg-[#17594B] flex items-center justify-center shrink-0 ">
            
          <div className="w-14 h-14 rounded-full bg-[#103D35] flex items-center justify-center shrink-0 ">
              <LayoutGrid size={24} className="text-white" />
            </div>

          </div>
          <h3 className="text-[#103D35] font-bold text-lg ">All cuisines</h3>
        </div>

        {/* Healthy */}
        <div className="flex items-center gap-3 bg-white border border-[#D8DDD5] rounded-2xl px-4 py-3 h-[90px] hover:bg-[#E7F0E9] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
          <img src="\Home Images\bowl.webp" alt="Healthy" className="w-14 h-14 rounded-full object-cover shrink-0" />
          <h3 className="text-[#103D35] font-bold text-lg">Healthy</h3>
        </div>

        {/* Pizza */}
        <div className="flex items-center gap-3 bg-white border border-[#D8DDD5] rounded-2xl px-4 py-3 h-[90px] hover:bg-[#E7F0E9] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
          <img src="\Home Images\pizza.webp" alt="Pizza" className="w-14 h-14 rounded-full object-cover shrink-0" />
          <h3 className="text-[#103D35] font-bold text-lg">Pizza</h3>
        </div>

        {/* Burgers */}
        <div className="flex items-center gap-3 bg-white border border-[#D8DDD5] rounded-2xl px-4 py-3 h-[90px] hover:bg-[#E7F0E9] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
          <img src="\Home Images\burger.webp" alt="Burgers" className="w-14 h-14 rounded-full object-cover shrink-0" />
          <h3 className="text-[#103D35] font-bold text-lg">Burgers</h3>
        </div>

        {/* Sushi */}
        <div className="flex items-center gap-3 bg-white border border-[#D8DDD5] rounded-2xl px-4 py-3 h-[90px] hover:bg-[#E7F0E9] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
          <img src="\Home Images\sushi.webp" alt="Sushi" className="w-14 h-14 rounded-full object-cover shrink-9" />
          <h3 className="text-[#103D35] font-bold text-lg">Sushi</h3>
        </div>

      </div>
    </section>

   {/* Popular Restaurants Section */}
        <section className="bg-[#F7F4EA] px-4 sm:px-6 lg:px-18 py-12">

          <div className="max-w-7xl mx-auto">

            {/* Section Heading */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

              <div>
                <p className="text-[#B08D57] text-sm font-semibold tracking-widest">
                  LOCAL FAVORITES
                </p>

                <h2 className="text-[#103D35] text-3xl md:text-4xl font-bold mt-2">
                  Popular near you
                </h2>

                <p className="text-gray-600 mt-2">
                  Neighborhood spots worth ordering from.
                </p>
              </div>

              <div className="flex items-center gap-2 text-[#103D35] font-semibold cursor-pointer hover:gap-3 transition-all">
                <p>View all restaurants</p>
                <ArrowRight size={18} />
              </div>

            </div>
          </div>

          
            {/* Restaurant Cards Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

          {/* Card 1 - The Green Bowl */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="relative">
              <img
                src="\Home Images\bowl.webp"
                alt="The Green Bowl"
                className="w-full h-52 object-cover"
              />


              <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-[#F7F4EA] transition">
                <Heart size={18} className="text-[#103D35]" />
              </button>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[#103D35] font-bold text-lg">The Green Bowl</h3>
                <span className="flex items-center gap-1 text-sm font-semibold text-[#103D35]">
                  <Star size={16} className="text-[#D5B98C] fill-[#D5B98C]" />
                  4.9
                </span>
              </div>

              <p className="text-gray-500 text-sm mt-1">Healthy bowls · Salads</p>
              <hr className="border-gray-100 my-3" />

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock size={16} className="text-[#B08D57]" />
                <span>20–30 min</span>
                <span>1.2 km</span>
              </div>
            </div>
          </div>

          {/* Card 2 - Forno & Co. */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="relative">
              <img
                src="\Home Images\pizza.webp"
                alt="Forno & Co."
                className="w-full h-52 object-cover"
              />

              <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-[#F7F4EA] transition">
                <Heart size={18} className="text-[#103D35]" />
              </button>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[#103D35] font-bold text-lg">Forno & Co.</h3>
                <span className="flex items-center gap-1 text-sm font-semibold text-[#103D35]">
                  <Star size={16} className="text-[#D5B98C] fill-[#D5B98C]" />
                  4.8
                </span>
              </div>

              <p className="text-gray-500 text-sm mt-1">Pizza · Italian</p>
              <hr className="border-gray-100 my-3" />

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock size={16} className="text-[#B08D57]" />
                <span>25–35 min</span>
                <span>1.8 km</span>
              </div>
            </div>
          </div>

          {/* Card 3 - Stack House */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="relative">
              <img
                src="\Home Images\burger.webp"
                alt="Stack House"
                className="w-full h-52 object-cover"
              />

              <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-[#F7F4EA] transition">
                <Heart size={18} className="text-[#103D35]" />
              </button>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[#103D35] font-bold text-lg">Stack House</h3>
                <span className="flex items-center gap-1 text-sm font-semibold text-[#103D35]">
                  <Star size={16} className="text-[#D5B98C] fill-[#D5B98C]" />
                  4.7
                </span>
              </div>

              <p className="text-gray-500 text-sm mt-1">Burgers · American</p>
              <hr className="border-gray-100 my-3" />

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock size={16} className="text-[#B08D57]" />
                <span>15–25 min</span>
                <span>0.9 km</span>
              </div>
            </div>
          </div>

          {/* Card 4 - Nori Social */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="relative">
              <img
                src="\Home Images\sushi.webp"
                alt="Nori Social"
                className="w-full h-52 object-cover"
              />

              <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-[#F7F4EA] transition">
                <Heart size={18} className="text-[#103D35]" />
              </button>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[#103D35] font-bold text-lg">Nori Social</h3>
                <span className="flex items-center gap-1 text-sm font-semibold text-[#103D35]">
                  <Star size={16} className="text-[#D5B98C] fill-[#D5B98C]" />
                  4.8
                </span>
              </div>

              <p className="text-gray-500 text-sm mt-1">Sushi · Japanese</p>
              <hr className="border-gray-100 my-3" />

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock size={16} className="text-[#B08D57]" />
                <span>30–40 min</span>
                <span>2.4 km</span>
              </div>
            </div>
          </div>

        </div>
        </section>
    </>
  );
}

export default Work;
