import {CUSINES} from '../constants'
const Expertise = () => {
  return (
    <section id='expertise'>
      <h2 className='my-8  text-center  tracking-tighter lg:text-4xl'>
        Our Expertise
      </h2>
      <div className="container  mx-auto px-4 ">
        {CUSINES.map((cusine, index) => (
          <div key={index} className='md:flex   space-y-5  items-center   border-b-4 border-dotted border-neutral-700 py-2'>
            <div className="shrink-0  lg:pl-8  lg:pr-8 text-2xl ">
              {cusine.number}
            </div>
            <div className="md:w-1/3  shrink-0  ">
              <img src={cusine.image}
              alt={cusine.title}
              className=' h-auto  rounded-3xl  shadow-xl shadow-[#e17a0b69] '
              />
            </div>
            <div className="lg:pl-8 ">
              <h3 className='text-2xl uppercase tracking-tighter  texrt-rose-300'>
                {cusine.title}
              </h3>
              <p className='mt-4 text-lg  tracking-tighter'>
                { cusine.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Expertise
