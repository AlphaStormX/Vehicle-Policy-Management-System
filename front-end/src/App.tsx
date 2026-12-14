

import { BrowserRouter, Routes, Route, Navigate } from "react-router";

import Home from "./pages/Admin/Home";
import Dashboard from "./pages/Admin/Dashboard";
import Applications from "./pages/Admin/Applications";
import Customers from "./pages/Admin/Customers";
import Claims from "./pages/Admin/Claims";
import Policies from "./pages/Admin/Policies";
import Payment from "./pages/Admin/Payment";
import Report from "./pages/Admin/Report";

import "./App.css";


function App() {
  return (
  
      <Routes>

      
        <Route path="/" element={<Home />}>

          
          <Route index element={<Dashboard />} />

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="applications" element={<Applications />} />
          <Route path="customers" element={<Customers />} />
          <Route path="claims" element={<Claims />} />
          <Route path="policies" element={<Policies />} />
          <Route path="payment" element={<Payment />} />
          <Route path="report" element={<Report />} />

        </Route>

       
        <Route path="/home" element={<Navigate to="/dashboard" replace />} />

      </Routes>
  
  );
}

export default App;
