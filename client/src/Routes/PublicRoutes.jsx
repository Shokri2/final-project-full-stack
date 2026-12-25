import { Route } from "react-router-dom";
import LandingPage from "../Pages/LandingPage/LandingPage.jsx";
import PublicLayout from "../Components/Layouts/PublicLayout.jsx";
import GuestRoute from "./GuestRoute.jsx";
import {
  About,
  Contact,
  CropDetails,
  CropGuide,
  Home,
  Login,
  Register,
  Services,
  SmartFarming,
  VerifyEmail,
} from "./pages";

export const publicRoutes = (
  <>
    <Route path="/" element={<LandingPage />} />
    <Route path="/about" element={<About />} />
    <Route path="/verify-email" element={<VerifyEmail />} />

    <Route element={<PublicLayout />}>
      <Route path="/home" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/crop-guide" element={<CropGuide />} />
      <Route path="/crops/:id" element={<CropDetails />} />
      <Route path="/smart-farming" element={<SmartFarming />} />
      <Route path="/contact" element={<Contact />} />
    </Route>

    <Route element={<GuestRoute />}>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Route>
  </>
);
