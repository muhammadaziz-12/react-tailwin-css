import React from 'react'
import logo from "./assets/logo (2).png"
import icon from "./assets/icon.svg"
import bgImg from "./assets/eb81c5d0359e50ac758bdbf427eb5902032c47cb.jpg"
import tuproq from "./assets/img (1).png"
import qollar from "./assets/image.png"
import zina from "./assets/img.png"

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
            <img src={tuproq} alt="tuproq" />
            <p className='text-[20px] font-medium'>Protective products and septic <br /> tanks</p>
          </div>
          <div className="text-center">
            <img src={tuproq} alt="tuproq" />
            <p className='text-[20px] font-medium'>Planting material	</p>
          </div>
          <div className="text-center">
            <img src={tuproq} alt="tuproq" />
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
DCOKM XSAQ OXKZASQCXZKS
                <input placeholder="Email" className="w-full h-[50px] border border-white/50 rounded-[3px] px-4 text-white bg-transparent outline-none placeholder:text-white" />

                <button className="w-full h-[50px] bg-white rounded-[3px] text-black">
                  Get a discount
                </button>
              </div>

            </div>
          </div>
        </div>
        <div className="">
          <h1></h1>
          <div className="flex gap-5 justify-center mt-4">
            <div className="border border-gray-200 rounded-lg overflow-hidden  w-[316px] h-[422px]">
            <img src={zina} className="object-cover w-[316px] h-[284px]" />
            <div className="p-3">
              <p className="text-[12px] text-gray-700">Aquarium lock</p>
              <h2 className="text-[22px] font-bold">$150</h2>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg overflow-hidden  w-[316px] h-[422px]">
            <img src={zina} className=" w-[316px] h-[284px] object-cover" />
            <div className="p-3">
              <p className="text-[12px] text-gray-700">Secateurs</p>
              <h2 className="text-[22px] font-bold">$199</h2>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg overflow-hidden  w-[316px] h-[422px]">
            <img src={zina} className=" w-[316px] h-[284px] object-cover" />
            <div className="p-3">
              <p className="text-[12px] text-gray-700">Secateurs</p>
              <h2 className="text-[22px] font-bold">$199</h2>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden  w-[316px] h-[422px]">
            <img src={zina} className=" w-[316px] h-[284px] object-cover" />
            <div className="p-3">
              <p className="text-[12px] text-gray-700">Secateurs</p>
              <h2 className="text-[22px] font-bold">$199</h2>
            </div>
          </div>

          </div>
        </div>
      </section>
    </div>
  )
}

export default App