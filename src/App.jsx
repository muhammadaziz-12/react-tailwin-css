import React from 'react'
import logo from "./assets/logo (2).png"
import icon from "./assets/icon.svg"
import bgImg from "./assets/eb81c5d0359e50ac758bdbf427eb5902032c47cb.jpg"
import tuproq from "./assets/img (1).png"
import qollar from "./assets/image.png"
import zina from "./assets/img.png"
import ogit from "./assets/img(ogit).png"
import ekin from "./assets/ekin.png"
import asbob from "./assets/asbob.png"
import gul from "./assets/gul.png"
import bino from './assets/bino.png'
import qaychi from './assets/qaychi.png'
import instaIcon from "./assets/insta icon.png"
import whatsappIcon from "./assets/whatsap icon.png"

function App() {
  return (
    <div className='w-[1440px] mx-auto'>
      <nav className='flex justify-between h-[128px]'>
        <img className='w-[70px] h-[70px] mt-[30px]' src={logo} alt="logo" />
        <ul className='flex gap-9 mt-[54px]'>
          <li><a href="#">Main Page</a></li>
          <li><a href="#">Categories</a></li>
          <li><a href="#">All products</a></li>
          <li><a href="#">All sales</a></li>
        </ul>
        <img className='mt-[30px] w-[44px] h-[48px]' src={icon} alt="icon" />
      </nav>
      <header style={{ backgroundImage: `url(${bgImg})` }} className='h-[600px] bg-cover bg-center relative'>
        <h1 className='text-[94px] text-white font-bold absolute inset-0 bg-black/50 pt-[80px] pl-[40px]'>Amazing Discounts <br /> on Garden Products!</h1>
      </header>
      <section>
        <h1 className='mt-[80px] ml-[40px] font-bold text-[64px]'>Categories</h1>
        <div className="flex justify-center gap-[32px] mt-[40px]">
          <div className="text-center">
            <img src={tuproq} alt="tuproq" />
            <p className='text-[20px] font-medium'>Fertilizer</p>
          </div>
          <div className="text-center">
            <img src={ekin} alt="tuproq" />
            <p className='text-[20px] font-medium'>Protective products and septic <br /> tanks</p>
          </div>
          <div className="text-center rounded-2xl">
            <img className='w-[316px] h-[350px] object-contain' src={ogit} alt="tuproq" />
            <p className='text-[20px] font-medium'>Planting material	</p>
          </div>
          <div className="text-center">
            <img src={asbob} alt="tuproq" />
            <p className='text-[20px] font-medium'>Tools and equipment</p>
          </div>
        </div>

        <div className="w-[1360px] h-[486px] mx-auto mt-10">
          <div className="w-full h-full rounded-[7px] bg-[linear-gradient(100deg,#339933,#006400)] relative overflow-hidden">

            <h1 className="text-white text-[32px] font-bold text-center pt-5">
              5% off on the first order
            </h1>

            <div className="flex justify-between items-center px-8 mt-10">

              <div className="w-[55%] h-[340px] flex items-end">
                <img
                  src={qollar}
                  alt="qo'llar"
                  className="w-full h-full object-contain object-bottom"
                />
              </div>

              <div className="w-[40%] flex flex-col gap-3">
                <input placeholder="Name" className="w-full h-[50px] border border-white/50 rounded-[3px] px-4 text-white bg-transparent outline-none placeholder:text-white" />

                <input placeholder="Phone number" className="w-full h-[50px] border border-white/50 rounded-[3px] px-4 text-white bg-transparent outline-none placeholder:text-white" />

                <input placeholder="Email" className="w-full h-[50px] border border-white/50 rounded-[3px] px-4 text-white bg-transparent outline-none placeholder:text-white" />

                <button className="w-full h-[50px] bg-white rounded-[3px] text-black">
                  Get a discount
                </button>
              </div>

            </div>
          </div>
        </div>
        <h1 className='text-9xl p-[40px]'>sale</h1>

        <div className="flex justify-center gap-[32px]">
          <div className="border border-[#DDDDDD] w-[316px] h-[400px]  px-[28px] py-[16px] rounded-2xl">
            <img src={zina} alt="" />
            <h2 className="text-[19px] font-normal text-gray-800 truncate">
              Decorative forged bridge
            </h2>

            <div className="flex items-center gap-[16px] mt-[12px]">
              <p className="text-[36px] font-medium text-gray-900">
                $500
              </p>

              <p className="text-[20px] text-gray-400 line-through">
                $1000
              </p>
            </div>

          </div>

          <div className="border border-[#DDDDDD] w-[316px] h-[400px]  px-[28px] py-[16px] rounded-2xl">
            <img src={gul} alt="" />
            <h2 className="text-[19px] font-normal text-gray-800 truncate">
              Flower basket
            </h2>

            <div className="flex items-center gap-[16px] mt-[12px]">
              <p className="text-[36px] font-medium text-gray-900">
                $100
              </p>

              <p className="text-[20px] text-gray-400 line-through">
                $150
              </p>
            </div>

          </div>

          <div className="border border-[#DDDDDD] w-[316px] h-[400px]  px-[28px] py-[16px] rounded-2xl">
            <img src={bino} alt="" />
            <h2 className="text-[19px] font-normal text-gray-800 truncate">
              Aquarium lock
            </h2>

            <div className="flex items-center gap-[16px] mt-[12px]">
              <p className="text-[36px] font-medium text-gray-900">
                $150
              </p>

              <p className="text-[20px] text-gray-400 line-through">
                $200
              </p>
            </div>

          </div>

          <div className="border border-[#DDDDDD] w-[316px] h-[400px]  px-[28px] py-[16px] rounded-2xl">
            <img src={qaychi} alt="" />
            <h2 className="text-[19px] font-normal text-gray-800 truncate">
              Secateurs
            </h2>

            <div className="flex items-center gap-[16px] mt-[12px]">
              <p className="text-[36px] font-medium text-gray-900">
                $199
              </p>

              <p className="text-[20px] text-gray-400 line-through">
                $240
              </p>
            </div>
          </div>
        </div>
        <div>
          <h1 className='text-7xl p-[40px]'>Contact</h1>
          <div className="flex gap-[32px] justify-center">
            <div className="w-[780px] h-[150px] bg-gray-200 rounded-2xl">
              <h1 className='text-[20px] pl-[32px] pt-[32px]'>Phone</h1>
              <h1 className='text-[40px] pl-[32px] pt-[16px]'>+7 (499) 350-66-04</h1>
            </div>
            <div className="flex">
              <div className="w-[548px] h-[150px] bg-gray-200 rounded-2xl">
                <h1 className='text-[20px] pl-[32px] pt-[32px]'>socials</h1>
                <div className="flex gap-[16px] pt-[16px] pl-[32px]">
                  <img src={instaIcon} alt="insta icon" />
                  <img src={whatsappIcon} alt="whatsappIcon" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-[32px] justify-center pt-[32px]">
            <div className="w-[780px] h-[194px] bg-gray-200 rounded-2xl">
              <h1 className='text-[20px] pl-[32px] pt-[32px]'>Address</h1>
              <h1 className='text-[40px] pl-[32px] pt-[16px]'>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</h1>
            </div>
            <div className="flex">
              <div className="w-[548px] h-[194px] bg-gray-200 rounded-2xl">
                <h1 className='text-[20px] pl-[32px] pt-[32px]'>Working Hours</h1>
                <div className="flex gap-[16px] pt-[16px] pl-[32px]">
                  <h1 className='text-[40px]'>24 hours a day</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className='w-[1360px] h-[350px] mx-auto pt-[32px]' >
        <iframe
        src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d24288.775090699994!2d71.23278018999024!3d40.450992532788334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1suz!2s!4v1798093765260!5m2!1suz!2s"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        className="rounded-xl"
      ></iframe>
      </footer>
    </div>
  )
}

export default App