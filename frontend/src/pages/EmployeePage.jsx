import { useEffect, useState } from "react";
import api from "../services/api";
import ReusableMuiGrid from "../components/ReusableMuiGrid";
import {
  Typography,
  IconButton,
  TextField,
  Box,
  Button,
  Card,
  Stack,
  Chip,
  InputAdornment,
  Tooltip,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";

import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  setSelectedEmployee,
  clearSelectedEmployee,
} from "../store/employeeSlice";

export default function EmployeePage() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const fetchEmployees = async () => {
    const res = await api.get("fetch-item/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const deleteEmployee = async (id) => {
    await api.delete(`upsert-item/employees/${id}/`);
    fetchEmployees();
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase()) ||
      emp.id.toString().includes(search)
  );

  const employeeColumns = [
    { key: "sno", name: "S.No" },
    { key: "name", name: "Name" },
    { key: "email", name: "Email" },
    { key: "department", name: "Department" },
    { key: "salary", name: "Salary" },
    {
      key: "action",
      name: "Action",
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={1}>
          <Tooltip title="Edit Employee">
            <IconButton
              color="primary"
              onClick={() => {
                dispatch(setSelectedEmployee(row));
                navigate("/employees/form");
              }}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Delete Employee">
            <IconButton
              color="error"
              onClick={() => deleteEmployee(row.id)}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        py: 4,
        px: 2,
        boxSizing: "border-box",
      }}
    >
      {/* Container with max width */}
      <Box sx={{ width: "100%", maxWidth: 1200 }}>
        {/* ===== HEADER ===== */}
        <Box mb={3}>
          <Typography variant="h4" fontWeight={600}>
            Employee List
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Manage all employees in one place
          </Typography>
        </Box>

        {/* ===== CONTROLS CARD ===== */}
        <Card 
          elevation={0}
          sx={{
            mb: 3,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            gap={2}
            flexWrap="wrap"
            p={2}
          >
            <TextField
              placeholder="Search by name, email or ID"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              size="small"
              sx={{ minWidth: 320 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />

            <Stack direction="row" spacing={2} alignItems="center">
              <Chip
                label={`Total: ${employees.length}`}
                color="primary"
                variant="outlined"
              />

              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => {
                  dispatch(clearSelectedEmployee());
                  navigate("/employees/form");
                }}
              >
                Add Employee
              </Button>
            </Stack>
          </Box>
        </Card>

        {/* ===== TABLE CARD (FULL WIDTH) ===== */}
        <Card sx={{ width: "100%" }}>
          <ReusableMuiGrid
            columns={employeeColumns}
            rows={filteredEmployees}
          />
        </Card>
      </Box>
    </Box>
  );
}