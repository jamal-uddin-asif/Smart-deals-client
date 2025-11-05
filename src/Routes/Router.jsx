import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Pages/Home";
import AllProducts from "../Pages/AllProducts";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import MyProducts from "../Pages/MyProducts";
import MyBids from "../Pages/MyBids";
import PrivateRoute from "../Private/PrivateRoute";
import ProductDetails from "../Pages/ProductDetails";
import CreateProduct from "../Pages/CreateProduct";

export const router = createBrowserRouter([
    {
        path: '/', 
        Component: RootLayout,
        children:[
            {
                index: true, 
                Component: Home
            }, 
            {
                path: '/allProducts', 
                Component: AllProducts
            },
            {
                path: 'login',
                Component: Login
            },
            {
                path: 'register', 
                Component: Register
            }, 
            {
                path: 'myProducts',
                element: <PrivateRoute>
                    <MyProducts></MyProducts>
                </PrivateRoute>
            },
            {
                path: 'myBids', 
                element: <PrivateRoute>
                    <MyBids></MyBids>
                </PrivateRoute>
            },
            {
                path: "productsDetails/:id", 
                loader: ({params})=> fetch(`http://localhost:3000/products/${params.id}`),
                element: <PrivateRoute>
                    <ProductDetails></ProductDetails>
                </PrivateRoute>
            },
            {
                path:'createProduct', 
                element: <PrivateRoute><CreateProduct></CreateProduct></PrivateRoute>
            }
        ]
    }
]) 