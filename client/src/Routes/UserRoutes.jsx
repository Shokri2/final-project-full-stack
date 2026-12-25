import { Navigate, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import UserLayout from "../Components/User/UserLayout.jsx";
import {
  ChangePassword,
  MyFeedback,
  MyRequests,
  NewRequest,
  Profile,
  UserCropDetails,
  UserCrops,
  UserDashboard,
  UserRequestDetails,
} from "./pages";

export const userRoutes = (
  <Route element={<ProtectedRoute roles={["user"]} />}>
    <Route path="/user" element={<UserLayout />}>
      <Route index element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<UserDashboard />} />
      <Route path="crops" element={<UserCrops />} />
      <Route path="crops/:id" element={<UserCropDetails />} />
      <Route path="requests" element={<MyRequests />} />
      <Route path="requests/new" element={<NewRequest />} />
      <Route path="requests/:id" element={<UserRequestDetails />} />
      <Route path="feedback" element={<MyFeedback />} />
      <Route path="profile" element={<Profile />} />
      <Route path="change-password" element={<ChangePassword />} />
    </Route>
  </Route>
);
