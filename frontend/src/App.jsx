import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Sidebar from "./components/Sidebar";
import EmployeePage from "./pages/EmployeePage";
import EmployeeForm from "./pages/EmployeeForm";
import MasterDataPage from "./pages/MasterDataPage";

export default function App() {
  return (
    <BrowserRouter>
      <Box sx={{ display: "flex", height: "100vh" }}>
        <Sidebar />

        <Box 
          component="main" 
          sx={{ 
            flexGrow: 1,
            overflow: "auto",  // Add this to enable scrolling
            // Remove p: 3 - let each page handle its own padding
          }}
        >
          <Routes>
            <Route path="/employees/list" element={<EmployeePage />} />
            <Route path="/employees/form" element={<EmployeeForm />} />
            <Route path="/masterData" element={<MasterDataPage />} />
            <Route path="/" element={<h2>Dashboard</h2>} />
          </Routes>
        </Box>
      </Box>
    </BrowserRouter>
  );
}