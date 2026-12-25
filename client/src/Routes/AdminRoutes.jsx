import { Navigate, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import AdminLayout from "../Components/Admin/AdminLayout.jsx";
import {
  ActivityLog,
  AdminDashboard,
  AdminRequestDetails,
  AdminRequests,
  CategoriesPage,
  ChangePassword,
  ContactMessages,
  CropEditor,
  CropsAdmin,
  FeedbackModeration,
  Profile,
  UserDetails,
  UsersList,
} from "./pages";

export const adminRoutes = (
  <Route element={<ProtectedRoute roles={["admin"]} />}>
    <Route path="/admin" element={<AdminLayout />}>
      <Route index element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path="requests" element={<AdminRequests />} />
      <Route path="requests/:id" element={<AdminRequestDetails />} />
      <Route path="feedback" element={<FeedbackModeration subtitle="Approve reviews before they appear publicly." />} />
      <Route path="users" element={<UsersList />} />
      <Route path="users/:id" element={<UserDetails />} />
      <Route path="categories" element={<CategoriesPage />} />
      <Route path="crops" element={<CropsAdmin />} />
      <Route path="crops/new" element={<CropEditor />} />
      <Route path="crops/:id" element={<CropEditor />} />
      <Route path="messages" element={<ContactMessages />} />
      <Route path="activities" element={<ActivityLog />} />
      <Route path="profile" element={<Profile />} />
      <Route path="change-password" element={<ChangePassword />} />
    </Route>
  </Route>
);
