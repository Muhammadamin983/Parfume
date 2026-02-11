import banner_img from './img/banner.png'

export default function Home() {
  return (
    <div className='bg-black'>
      <div className="container mx-auto max-w-[1200px] w-100% flex justify-betwee">
        <div className="banner_text pt-[205px]">
          <h2 className='text-[white] text-[60px] font-[400] mb-[14px]'>
            Elevate Your Spirit with <br />
            Victory Scented Fragrances!
          </h2>
          <p className='text-[white] text-[24px] font-[300] mb-[64px]'>
            Shop now and embrace the sweet smell of <br />
            victory with Local Face. 
          </p>
          <button className='w-[140px] h-[50px] bg-[orange] rounded-[10px]'>Shop Now</button>
        </div>
        <div className="banner_image">
          <img src={banner_img} alt="" />
        </div>
      </div>
      <div className='container mx-auto max-w-[1200px] w-100% '>
        <section>
          <div className="section_text flex justify-center items-center flex-col p-[112px]">
          <h2 className='text-[50px] font-[500] text-[orange]'>Welcome to Local Face </h2>
          <p className='text-[20px] font-[300] text-white pb-[]'>
            Welcome to Local Face Perfumes, where the spirit of victory and triumph come alive <br /> 
            through scents that empower and inspire. Our curated collection, aptly named "Victory <br />
            Scented," is a celebration of success and elegance, designed to unleash your victorious <br /> 
            essence. Indulge in the sweet taste of triumph with captivating fragrances that tell the <br />
            tale of your achievements. At Local Face, we believe that every victory deserves a <br />
            signature scent, and we are dedicated to providing unforgettable fragrances that 
            elevate your spirit and empower your journey.
          </p>
          </div>
        </section>
      </div>
    </div>
  )
}
