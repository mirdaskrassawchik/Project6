import { createBrowserRouter } from "react-router-dom";
import Layout from "./Companents/Layout/Layout";
import News from "./Companents/News/News";
import Port from "./Companents/port/Port";
import Contact from "./Companents/contact/Contact";
import About from "./Companents/About/About";
import Baik from "./Companents/Baik/Baik";
import Compan from "./Companents/Compan/Compan";
import Car from "./Companents/car/Car";
import Katamaran from "./Companents/Katamaran/Katamaran";
import Home from "./Companents/Home/Home";
import Booking from "./Companents/Booking/Booking";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "news", element: <News /> },
      { path: "port", element: <Port /> },
      { path: "contact", element: <Contact /> },
      { path: "about", element: <About /> },
      { path: "baik", element: <Baik /> },
      { path: "compan", element: <Compan /> },
      { path: "car", element: <Car /> },
      { path: "katamaran", element: <Katamaran /> },
      { path: "booking", element: <Booking/> }
    ],
  },
]);

export default router;
