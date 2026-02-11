// import picture from './/img/bbg'

export default function Blog() {
  return (
    <div>
      <div className="section2  bg-black ">
       <div className="container mx-auto max-w-[1200px] w-[100%]">
         <h2 className="text-[50px] text-white text-center pt-[111px] pb-[53px]">Blog</h2>
        <div className="text">
          <p className="text-[32px] text-white pb-[43px]">Discover the Art of Perfumery </p>
          <p className="text-[20px] text-white">Welcome to Local Face's Perfumery Blog Collection! <br />
          Here, we invite you to immerse yourself in the <br />
          captivating world of fragrances, where each blog post <br />
          is a sensory journey that unveils the magic and allure of <br />
          perfumes. Our team of fragrance enthusiasts, industry <br />
          experts, and perfumers have curated an array of <br />
          captivating articles to enrich your understanding and <br />
          appreciation for these olfactory delights.</p>
        </div>
        <div className="image">
          {/* <img src={picture} alt="" /> */}
        </div>
       </div>
      </div>
    </div>
  )
}
