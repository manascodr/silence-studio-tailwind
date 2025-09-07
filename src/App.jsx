import { useState } from "react";

function App() {
  return (
    <>
      <main className="p-7 ">
        <header className="w-full border-t-1 border-[#cac9c9]">
          <nav className="navbar w-full flex justify-between pt-6 font-semibold">
            <div className="logo">
              <img src="../assets/asset 0.svg" alt="" />
            </div>
            <div className="menu ml-105">
              <ul className="font-semibold ">
                <li>Work</li>
                <li>About</li>
                <li>Contact</li>
              </ul>
            </div>
            <div className="socials">
              <ul>
                <li>Twitter</li>
                <li>Instagram</li>
              </ul>
            </div>
            <div className="location">Stolkholm, Sweden</div>
          </nav>
          <div className="flex justify-between items-baseline pt-2 pb-1 border-b-2 border-[#cac9c9]">
            <h1 className="text-[16vw] font-semibold tracking-tighter leading-[22rem]">
              Silence
            </h1>
            <div className="flex gap-1 font-semibold ">
              Scroll
              <img
                src="https://cdn.prod.website-files.com/65f6846c37f5eb315e3d77ad/6608e372b7bf7090955e3ce4_Arrow%20-%20Down.svg"
                alt=""
              />
            </div>
          </div>
        </header>
        <section className="hero pt-5.5 pb-[5rem] border-b-1 border-[#cac9c9] w-full">
          <div className="top flex justify-between font-semibold mb-[5rem]">
            <ul className="list-outside flex-1">
              <span className="mr-0.5 text-2xl">•</span>
              <li className="inline">Welcome</li>
            </ul>
            <div className="right text-2xl text-wrap flex-1">
              <p className="w-2/3">
                Welcome to Silence Studio, a digital haven crafted by a
                dedicated team of creatives championing the essence of
                simplicity and elegance.
              </p>
            </div>
          </div>
          <div className="images flex flex-col sm:flex-row gap-6 max-w-full overflow-hidden">
            <img
              className="w-full sm:w-1/2 h-auto object-cover"
              src="../assets/asset 6.png"
              alt=""
            />
            <img
              className="w-full sm:w-1/2 h-auto object-cover"
              src="../assets/asset 7.png"
              alt=""
            />
          </div>
        </section>
        <div className="section2 pt-5.5 pb-[5rem] mb-6">
          <div className="top flex justify-between font-semibold mb-[5rem]">
            <ul className="list-outside flex-1">
              <span className="mr-0.5 text-2xl">•</span>
              <li className="inline">Work</li>
            </ul>
            <div className="right text-2xl text-wrap flex-1">
              <p className="w-[48rem]">
                My design performs exactly the functions that are needed. I
                create interfaces that are easy to master even for inexperienced
                users. In my work, I rely on rationality, functionality, and
                only then on the aesthetics of the product.
              </p>
            </div>
          </div>
          <div className="bottom font-semibold flex flex-col gap-7 ">
            <div className="flex justify-between items-center pb-2 border-b-1 border-[#cac9c9]  ">
              <p className="flex-1">Vitality</p>
              <p className="flex-1 text-center">Development</p>
              <p className="flex-1 text-end">2025</p>
            </div>
            <div className="flex justify-between items-center pb-2 border-b-1 border-[#cac9c9]  ">
              <p className="flex-1">Vibe Art</p>
              <p className="flex-1 text-center">Web design</p>
              <p className="flex-1 text-end">2025</p>
            </div>
            <div className="flex justify-between items-center pb-2 border-b-1 border-[#cac9c9]  ">
              <p className="flex-1">Ink Works</p>
              <p className="flex-1 text-center">Branding</p>
              <p className="flex-1 text-end">2024</p>
            </div>
            <div className="flex justify-between items-center pb-2 border-b-1 border-[#cac9c9]  ">
              <p className="flex-1">Glide Graph</p>
              <p className="flex-1 text-center">Development</p>
              <p className="flex-1 text-end">2024</p>
            </div>
            <div className="flex justify-between items-center pb-2 border-b-1 border-[#cac9c9]  ">
              <p className="flex-1">Pixel Pod</p>
              <p className="flex-1 text-center">Development</p>
              <p className="flex-1 text-end">2024</p>
            </div>
            <div className="flex justify-between items-center pb-2 border-b-1 border-[#cac9c9]  ">
              <p className="flex-1">Snap Tint</p>
              <p className="flex-1 text-center">Branding</p>
              <p className="flex-1 text-end">2023</p>
            </div>
            <div className="flex justify-between items-center pb-2 border-b-1 border-[#cac9c9]  ">
              <p className="flex-1">Visual Blend</p>
              <p className="flex-1 text-center">Branding</p>
              <p className="flex-1 text-end">2023</p>
            </div>
          </div>
        </div>
        <div className="section2">
          <div className="top flex justify-between font-semibold mb-[5rem] border-t-1 border-[#cac9c9] pt-5.5 ">
            <ul className="list-outside flex-1">
              <span className="mr-0.5 text-2xl">•</span>
              <li className="inline">About us</li>
            </ul>
            <div className="right text-2xl text-wrap flex-1">
              <p className="w-[48rem]">
                I’ve been lucky enough to have won some awards and features with
                my work. This was all made possible through great teamwork with
                great people.
              </p>
              <div className="stats py-20 flex flex-col gap-10">
                <div className="top flex gap-80 border-b-1 border-[#cac9c9] pb-14">
                  <div className="">
                    <h2 className="text-8xl">60</h2>
                    <p className=" text-base">Projects completed</p>
                  </div>
                  <div>
                    <h2 className="text-8xl">25</h2>
                    <p className="text-base">Years of experience</p>
                  </div>
                </div>
                <div className="bottom flex gap-86 border-b-1 border-[#cac9c9] pb-14">
                  <div>
                    <h2 className="text-8xl">34</h2>
                    <p className="text-base">Awards received</p>
                  </div>
                  <div>
                    <h2 className="text-8xl">01</h2>
                    <p className="text-base">Happy developer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <footer className="w-full border-t-1 border-[#cac9c9] flex justify-between items-center py-7 font-semibold">
          <div>&copy;Copyright 2025</div>
          <div className="flex gap-6 ml-53">
            <p>Style guide</p>
            <p>licenses</p>
            <p>Changelog</p>
          </div>
          <div>Back to top</div>
        </footer>
      </main>
    </>
  );
}

export default App;
