
import React from "react";
import Swal from "sweetalert2";
import { useAuth } from "../Hooks/useAuth";
import useAxios from "../Hooks/useAxios";
import useAxiosSecure from "../Hooks/useAxiosSecure";

const CreateProduct = () => {
  const {user} = useAuth()
  // const axiosInstance = useAxios()
  const axiosSecure = useAxiosSecure()

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const image = e.target.photo.value;
    const price_min = e.target.price_min.value;
    const price_max = e.target.price_max.value;

    const newProduct = {
      title,
      image,
      price_min,
      price_max,
      created_at: new Date(),
      email: user.email,
      seller_name: user.displayName
    };

    // axios.post(`http://localhost:3000/products`, newProduct).then((data) => {
    //   if (data.data.insertedId) {
    //     console.log(data)
    //     Swal.fire({
    //       position: "top-end",
    //       icon: "success",
    //       title: "Your work has been saved",
    //       showConfirmButton: false,
    //       timer: 1500,
    //     });
    //   }
    // });

    axiosSecure.post('/products', newProduct)
    .then(data => {
      console.log('Data after post from axiosSecure', data)
    })
  };
  return (
    <div className=" flex justify-center items-center">
      <form onSubmit={handleCreateProduct}>
        <fieldset>
          {/* name  */}

          <label className="label">title</label>
          <br />
          <input
            type="text"
            name="title"
            className="input"
            placeholder="Title"
          />
          <br />
          {/* email  */}
          <label className="label">Photo</label>
          <br />
          <input
            type="text"
            name="photo"
            className="input"
            placeholder="photo URL"
          />
          <br />
          {/* bid  */}
          <label className="label">price_min</label>
          <br />
          <input
            type="text"
            name="price_min"
            className="input"
            placeholder="Price_min"
          />
          <br />
          <label className="label">price_max</label>
          <br />
          <input
            type="text"
            name="price_max"
            className="input"
            placeholder="Price_max"
          />
          <br />

          <button className="btn ">Create product</button>
        </fieldset>
      </form>
    </div>
  );
};

export default CreateProduct;
