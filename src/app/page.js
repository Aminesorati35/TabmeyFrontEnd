import Hero from "./components/fixed/Hero";
import About from "./components/fixed/About";
import Menus from "./components/fixed/Menus";
import Restaurants from "./components/fixed/Restaurants";
import Feedbacks from "./components/fixed/Feedbacks";

export default async function Home() {
  const response = await fetch('http://localhost:8000/api/showRestaurants')
  const data = await response.json()
  
  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <Hero/>
      <About/>
      <Menus/>
      <Restaurants restaurants={data.restaurants} />
      <Feedbacks/>
    </div>
  );
}
