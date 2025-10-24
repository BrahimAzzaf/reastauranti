import {REVIEW} from '../constants'
import xaviour from '../assets/xaviour.jpeg'
import customer1 from '../assets/customer1.jpeg'
import customer2 from '../assets/customer2.jpeg'
import customer3 from '../assets/customer3.jpeg'
import customer4 from '../assets/customer4.jpeg'
const Review = () => {
    return (
        <section className='container w-full md:w-200 px-2  mx-auto mb-8 mt-12' id='review'>
            <div className="flex flex-col ">
                <p className='mb-10 text-3xl font-light leading-normal tracking-tighter  lg:md-40 lg:mt-40 lg:text-4xl'>
                    {REVIEW.content}
                </p>
                <div className="flex items-center  justify-center  gap-6">
                    <img src={xaviour} width={70} height={70}
                        alt={REVIEW.name}
                        className='rounded-full  border'
                    />
                    <div className="tracking-tighter">
                        <h6>{REVIEW.name}</h6>
                        <p className='text-sm  text-neutral-500'>{REVIEW.profession}</p>
                    </div>
                </div>
            </div>
<div className="mt-14  flex mx-auto px-2  flex-col  items-center justify-center  gap-2 md:flex-row ">
    {
        [customer1, customer2, customer3, customer4].map((customer, index)=>(
            <img key={index} src={customer} alt='customer'
            className='md:h-60 h-auto md:w-52 w-auto  rounded-br-3xl rounded-tl-3xl      object-cover'
            />
        ))
    }
</div>
        </section>
    )
}

export default Review
