import { useState } from "react";

function App() {
  return (
    <>
      <main className="p-4 sm:p-7 overflow-x-hidden">
        {/* ---------------- Header ---------------- */}
        <header className="w-full border-t border-[#cac9c9]">
          <nav className="navbar w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 pt-6 font-semibold">
            {/* Logo */}
            <div className="logo">
              <img src="../assets/asset 0.svg" alt="Logo" className="w-28 sm:w-36" />
            </div>

            {/* Menu */}
            <div className="menu">
              <ul className="hidden sm:flex gap-6">
                <li>Work</li>
                <li>About</li>
                <li>Contact</li>
              </ul>
            </div>

            {/* Socials */}
            <div className="socials hidden sm:flex gap-6">
              <li>Twitter</li>
              <li>Instagram</li>
            </div>

            {/* Location */}
            <div className="location hidden sm:block text-sm sm:text-base">
              Stockholm, Sweden
            </div>
          </nav>

          {/* Hero Title */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline pt-4 pb-2 border-b-2 border-[#cac9c9]">
            <h1 className="text-[20vw] sm:text-[16vw] font-semibold tracking-tighter leading-none">
              Silence
            </h1>
            <div className="flex gap-1 font-semibold mt-2 sm:mt-0">
              <span className="hidden sm:flex items-center gap-1">
                Scroll
                <img
                  src="https://cdn.prod.website-files.com/65f6846c37f5eb315e3d77ad/6608e372b7bf7090955e3ce4_Arrow%20-%20Down.svg"
                  alt="Arrow Down"
                />
              </span>
            </div>
          </div>
        </header>

        {/* ---------------- Hero Section ---------------- */}
        <section className="hero pt-6 pb-12 border-b border-[#cac9c9] w-full">
          <div className="top flex flex-col sm:flex-row justify-between font-semibold mb-10 gap-6">
            {/* Left Title */}
            <ul className="list-disc list-inside flex-shrink-0">
              <li>Welcome</li>
            </ul>

            {/* Right Text */}
            <div className="right text-lg sm:text-2xl flex-1">
              <p className="sm:w-2/3">
                Welcome to Silence Studio, a digital haven crafted by a dedicated
                team of creatives championing the essence of simplicity and
                elegance.
              </p>
            </div>
          </div>

          {/* Hero Images */}
          <div className="images flex flex-col sm:flex-row gap-6 max-w-full overflow-hidden">
            <img
              className="w-full sm:w-1/2 h-auto object-cover"
              src="../assets/asset 6.png"
              alt="Work sample 1"
            />
            <img
              className="w-full sm:w-1/2 h-auto object-cover"
              src="../assets/asset 7.png"
              alt="Work sample 2"
            />
          </div>
        </section>

        {/* ---------------- Work Section ---------------- */}
        <section className="section2 pt-6 pb-12 mb-6">
          <div className="top flex flex-col sm:flex-row justify-between font-semibold mb-10 gap-6">
            {/* Left Title */}
            <ul className="list-disc list-inside flex-shrink-0">
              <li>Work</li>
            </ul>

            {/* Right Text */}
            <div className="right text-lg sm:text-2xl flex-1">
              <p className="sm:w-[48rem]">
                My design performs exactly the functions that are needed. I
                create interfaces that are easy to master even for inexperienced
                users. In my work, I rely on rationality, functionality, and only
                then on the aesthetics of the product.
              </p>
            </div>
          </div>

          {/* Work List */}
          <div className="bottom font-semibold flex flex-col gap-6">
            {[
              ["Vitality", "Development", "2025"],
              ["Vibe Art", "Web design", "2025"],
              ["Ink Works", "Branding", "2024"],
              ["Glide Graph", "Development", "2024"],
              ["Pixel Pod", "Development", "2024"],
              ["Snap Tint", "Branding", "2023"],
              ["Visual Blend", "Branding", "2023"],
            ].map(([title, category, year]) => (
              <div
                key={title}
                className="flex justify-between items-center pb-2 border-b border-[#cac9c9]"
              >
                <p className="flex-1">{title}</p>
                <p className="hidden sm:block flex-1 text-center">{category}</p>
                <p className="flex-1 text-end">{year}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- About Section ---------------- */}
        <section className="section2">
          <div className="top flex flex-col sm:flex-row justify-between font-semibold mb-10 border-t border-[#cac9c9] pt-6 gap-6">
            {/* Left Title */}
            <ul className="list-disc list-inside flex-shrink-0">
              <li>About us</li>
            </ul>

            {/* Right Text */}
            <div className="right text-lg sm:text-2xl flex-1">
              <p className="sm:w-[48rem]">
                I’ve been lucky enough to have won some awards and features with
                my work. This was all made possible through great teamwork with
                great people.
              </p>

              {/* Stats */}
              <div className="stats py-12 flex flex-col gap-10">
                <div className="top flex flex-col sm:flex-row gap-10 sm:gap-40 border-b border-[#cac9c9] pb-10">
                  <div>
                    <h2 className="text-6xl sm:text-8xl">60</h2>
                    <p className="text-base">Projects completed</p>
                  </div>
                  <div>
                    <h2 className="text-6xl sm:text-8xl">25</h2>
                    <p className="text-base">Years of experience</p>
                  </div>
                </div>
                <div className="bottom flex flex-col sm:flex-row gap-10 sm:gap-40 border-b border-[#cac9c9] pb-10">
                  <div>
                    <h2 className="text-6xl sm:text-8xl">34</h2>
                    <p className="text-base">Awards received</p>
                  </div>
                  <div>
                    <h2 className="text-6xl sm:text-8xl">01</h2>
                    <p className="text-base">Happy developer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Footer ---------------- */}
        <footer className="w-full border-t border-[#cac9c9] flex flex-col sm:flex-row justify-between items-center py-6 gap-4 font-semibold">
          <div className="hidden sm:block">&copy; Copyright 2025</div>
          <div className="flex justify-between gap-4 sm:gap-6 w-full sm:w-auto">
            <p>Style guide</p>
            <p>Licenses</p>
            <p>Changelog</p>
          </div>
          <div className="hidden sm:block">Back to top</div>
        </footer>
      </main>
    </>
  );
}

export default App;
