import axios from "axios";
import { useAuth } from "./useAuth";
import { useEffect } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const instance = axios.create({
  baseURL: "http://localhost:3000/",
});

const useAxiosSecure = () => {
  const { user, signOutUser } = useAuth();
  const navigate = useNavigate();

  //   useEffect(() => {
  //     // request interceptors
  //     const requestInterceptors = instance.interceptors.request.use((config) => {
  //       const token = user.accessToken;
  //       if (token) {
  //         config.headers.authorization = `Bearer ${token}`;
  //       }
  //       return config;
  //     });

  //     // Response interceptors
  //     // note : ekhane parameter hisebe duita func jabe
  //     const responseInterceptors = instance.interceptors.response.use(
  //       (res) => {
  //         return res;
  //       },
  //       (err) => {
  //         const status = err.status;
  //         if (status === 401 || status === 403) {
  //           signOutUser()
  //             .then(() => {
  //               navigate("/login");
  //             })
  //             .catch((err) => {
  //               console.log(err);
  //             });
  //           console.log("Dhora khaicho mamah");
  //         }
  //       }
  //     );

  //     return () => {
  //       instance.interceptors.request.eject(requestInterceptors);
  //       instance.interceptors.response.eject(responseInterceptors);
  //     };
  //   }, [user,navigate,signOutUser]);

  useEffect(() => {
    // request interceptors
    const requestInterceptors = instance.interceptors.request.use((config) => {
      const token = user.accessToken;
      if (token) {
        config.headers.authorization = `Bearer ${token}`;
        return config;
      }
    });

    // response interceptors
    const responseInterceptors = instance.interceptors.response.use(
      (res) => {
        return res;
      },
      (err) => {
        const status = err.status;
        if (status === 401 || status === 403) {
          signOutUser()
            .then(() => {
              Swal.fire({
                position: "top-end",
                icon: "error",
                title: "You are doing something wrong",
                showConfirmButton: false,
                timer: 3500,
              });
              navigate("/login");
            })
            .catch((err) => {
              console.log(err);
            });
          console.log("Logout this person inside interceptors 11:32", err);
        }
      }
    );

    return () => {
      instance.interceptors.request.eject(requestInterceptors);
    };
  }, [user]);

  return instance;
};

export default useAxiosSecure;
