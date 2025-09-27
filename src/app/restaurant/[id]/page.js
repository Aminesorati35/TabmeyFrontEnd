import React, { Suspense } from "react";
import ShowImages from "../components/ShowImages";
import RestaurantInfo from "../components/RestaurantInfo";
import ReserveTable from "../components/ReserveTable";
import { menuCategories, reviews } from "../data";
import RestaurantSkeleton from "../components/mini_components/RestaurantSkeleton";
const images = [
  "https://images.unsplash.com/photo-1647109063447-e01ab743ee8f?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1567667778211-b19f5a4e1efe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];
// export async function generateStaticParams(){
//   const data = await fetch ('http://localhost:8000/api/showRestaurants').then((res)=>res.json())
//   return data.restaurants.map((rest)=>(
//     {id : rest.id.toString()}
//   ))
// }
//
const page = async ({ params }) => {

  // const { id } = await params;
  // console.log(id);
  return (
    <div className="flex flex-col justify-center items-center min-h-screen ">
      <Suspense fallback={<RestaurantSkeleton/>}>
        <ShowImages images={images} />
        <RestaurantInfo menuCategories={menuCategories} reviews={reviews} />
      </Suspense>
      
      {/* <ReserveTable/> */}
    </div>
  );
};

export default page;
