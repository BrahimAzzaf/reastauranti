import { DISHES } from "../constants"
import DishCard from "./DishCard"

const Dishes = () => {
  return (
    <section className="container mx-auto py-16  " id="dishes">
        <h2 className="mb-12 text-3xl lg:text-4xl text-center  tracking-tighter ">Our Dishes</h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 ">
            {DISHES.map((dish, index) => (
                <DishCard key={index} dish={dish} />
            ))}
        </div>
        </section>

)
}

export default Dishes
