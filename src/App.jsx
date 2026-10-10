import "./App.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./Ex-React-Lab/Layout";
import Home from "./Ex-React-Lab/Home";
import Product from "./Ex-React-Lab/Product";
import Crud from "./Ex-React-Lab/Crud";
import Studentcruddetails from "./Ex-React-Lab/Studentcruddetails";
import Electronics from "./Ex-React-Lab/Electronics";
import Food from "./Ex-React-Lab/Food";
import FoodDetails from "./Ex-React-Lab/FoodDetails";
import Electronicsdetails from "./Ex-React-Lab/Electronicsdetails";
import ProtectedRoute from "./Ex-React-Lab/ProtectedRoute";
import Signup from "./Ex-React-Lab/Signup";
import Vehicle from "./Ex-React-Lab/Vehicle";
import VehicleDetails from "./Ex-React-Lab/VehicleDetails";
import Admin from "./Ex-React-Lab/Admin";
import Community from "./Ex-React-Lab/Community";

function App() {
  return (
    <Routes>
      {/* =========================
          PUBLIC SIGNUP PAGE
      ========================= */}

      <Route path="/Signup" element={<Signup />} />

      {/* =========================
          PUBLIC HOME PAGE
      ========================= */}

      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="Community" element={<Community />} />
        {/* =========================
            PROTECTED PAGES
        ========================= */}
        <Route
          path="Products"
          element={
            <ProtectedRoute>
              <Product />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="Crud"
          element={
            <ProtectedRoute>
              <Crud />
            </ProtectedRoute>
          }
        />
        <Route
          path="Vehicle"
          element={
            <ProtectedRoute>
              <Vehicle />
            </ProtectedRoute>
          }
        />
        <Route
          path="StudentDetails/:id"
          element={
            <ProtectedRoute>
              <Studentcruddetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="VehicleDetails/:id"
          element={
            <ProtectedRoute>
              <VehicleDetails />
            </ProtectedRoute>
          }
        />

<Route path="/Admin" element={<Admin />} />

        <Route
          path="Electronics"
          element={
            <ProtectedRoute>
              <Electronics />
            </ProtectedRoute>
          }
        />
        <Route
          path="ElectronicsDetails/:id"
          element={
            <ProtectedRoute>
              <Electronicsdetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="Food"
          element={
            <ProtectedRoute>
              <Food />
            </ProtectedRoute>
          }
        />
        <Route
          path="FoodDetails/:id"
          element={
            <ProtectedRoute>
              <FoodDetails />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
