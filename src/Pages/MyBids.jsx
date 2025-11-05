import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import Swal from "sweetalert2";
import useAxiosSecure from "../Hooks/useAxiosSecure";

const MyBids = () => {
  const [bids, setBids] = useState([]);
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure()


  // useEffect(() => {
  //   if (user?.email) {
  //     fetch(`http://localhost:3000/bids?email=${user?.email}`,{
  //       headers:{
  //         authorization: `Bearer ${localStorage.getItem('token')}`
  //       }
  //     })
  //       .then((res) => res.json())
  //       .then((data) => setBids(data));
  //   }
  // }, [user]);

  useEffect(()=>{
    if(user.email){
      axiosSecure.get(`/bids?email=${user.email}`)
      .then(data=>{
        setBids(data.data)
      })
    }
  },[axiosSecure, user])


  const handleRemoveBid = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              const remining = bids.filter((bid) => bid._id !== id);
              console.log(remining);
              setBids(remining);
              
              Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success",
              });

            }
            console.log("data after delete", data);
          });

      }
    });
  };
  return (
    <div>
      <h1>My bids: {bids.length}</h1>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>sl.NO</th>
              <th>Buyer_Name</th>
              <th>Buyer_Email</th>
              <th>Bid_Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bids.map((bid, i) => (
              <tr>
                <th>{i + 1}</th>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src="https://img.daisyui.com/images/profile/demo/5@94.webp"
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{bid.buyer_name}</div>
                      <div className="text-sm opacity-50">Brazil</div>
                    </div>
                  </div>
                </td>
                <td>{bid.buyer_email}</td>
                <td>{bid.bid_price}</td>
                <td>
                  <div className="badge badge-warning">{bid.status}</div>
                </td>
                <td>
                  <button
                    onClick={() => handleRemoveBid(bid._id)}
                    className="btn btn-outline text-yellow-600"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBids;
