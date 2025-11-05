import React, { Suspense } from "react";
import RecentProducts from "../Components/RecentProducts";

const recentProductsPromise = fetch(
  "http://localhost:3000/latest-products"
).then((res) => res.json());

const Home = () => {
  return (
    <div>
      <h1>Home page</h1>
      <div>
        <Suspense fallback={<p>Loading...</p>}>
          <RecentProducts recentProductsPromise={recentProductsPromise} ></RecentProducts>
        </Suspense>
      </div>
    </div>
  );
};

export default Home;
