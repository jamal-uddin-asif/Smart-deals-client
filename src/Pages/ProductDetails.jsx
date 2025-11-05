import React, { useContext, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";

const ProductDetails = () => {
  const { user } = useContext(AuthContext);
  const product = useLoaderData();
  // console.log(product)
  const modulRef = useRef(null);
  const [bidsProduct, setBidsProducts] = useState(null);
  // console.log(product);
  // console.log(bidsProduct);

  useEffect(() => {
   
      axios.get(`http://localhost:3000/products/bids/${product._id}`)
      .then(data=>{
        // console.log('after axiso get', data)
        setBidsProducts(data.data)

      })
  }, [product._id]);


  // useEffect(() => {
  //   fetch(`http://localhost:3000/products/bids/${product._id}`,{
  //     headers:{
  //       authorization: `Bearer ${user.accessToken}`
  //     }
  //   })
  //     .then((res) => res.json())
  //     .then((data) => setBidsProducts(data));
  // }, [product._id, user]);

  const handleShowModule = () => {
    modulRef.current.showModal();
  };

  const handleBidSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = e.target.bid.value;

    const newBid = {
      product: product._id,
      buyer_name: name,
      buyer_email: email,
      bid_price: bid,
      status: "pending",
    };
    console.log(newBid);

    fetch("http://localhost:3000/bids/", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          modulRef.current.close();
          newBid._id = data.insertedId
          setBidsProducts([...bidsProduct, newBid])
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500,
          });
          console.log("Bid after post", data);
        }
      });
  };

  return (
    <div className="max-w-11/12 mx-auto">
      {/* details left  */}
      <div>
        <img src={product.image } alt="" />
      </div>
      <div>
        <h1 className="text-3xl">{product.title}</h1>
      </div>
      {/* details right  */}
      <div>
        <button onClick={handleShowModule} className="btn btn-primary">
          I want to buy this product
        </button>

        <dialog
          ref={modulRef}
          id="my_modal_5"
          className="modal modal-bottom sm:modal-middle"
        >
          <div className="modal-box">
            <h3 className="font-bold text-lg">Give seller Best price</h3>

            <form onSubmit={handleBidSubmit}>
              <fieldset className="">
                {/* name  */}

                <label className="label">Name</label>
                <br />
                <input
                  type="text"
                  name="name"
                  className="input"
                  readOnly
                  defaultValue={user?.displayName}
                />
                <br />
                {/* email  */}
                <label className="label">Email</label>
                <br />
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                  defaultValue={user?.email}
                />
                <br />
                {/* bid  */}
                <label className="label">Bid</label>
                <br />
                <input
                  type="text"
                  name="bid"
                  className="input"
                  placeholder="Type your bid"
                />
                <br />

                <button className="btn ">Submit bid</button>
              </fieldset>
            </form>

            <div className="modal-action">
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <button className="btn">Cancel</button>
              </form>
            </div>
          </div>
        </dialog>
      </div>

      {/* bids section  */}

      <div>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL.No.</th>
                <th>Buyer_Name</th>
                <th>Buyer_Email</th>
                <th>Bids</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
             {
              bidsProduct?.map((bid, i)=><>
                   <tr>
                <th>{i+1}</th>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{bid?.buyer_name}</div>
                      <div className="text-sm opacity-50">United States</div>
                    </div>
                  </div>
                </td>
                <td>
                  {bid.buyer_email}
                  <br />
                  
                 
                </td>
                <td>{bid.bid_price}</td>
                <th>
                  <button className="btn btn-ghost btn-xs">details</button>
                </th>
              </tr>           
              </>)
             }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
