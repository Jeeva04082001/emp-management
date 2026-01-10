import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  TextField,
  Button,
  Stack,
} from "@mui/material";

export default function MasterDataPage() {
  const [type, setType] = useState("role");
  const [form, setForm] = useState({
    name: "",
    code: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log({
      master_type: type,
      ...form,
    });
    setForm({ name: "", code: "" });
  };

  const getTitle = () => {
    switch (type) {
      case "role":
        return "Role Master";
      case "department":
        return "Department Master";
      case "designation":
        return "Designation Master";
      case "bloodgroup":
        return "Blood Group Master";
      default:
        return "";
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        bgcolor: "#f5f5f5",
        p: 4,
        boxSizing: "border-box",  // Add this
      }}
    >
      <Paper elevation={3} sx={{ maxWidth: 650, p: 4 }}>
        <Typography variant="h6" fontWeight={600} mb={3}>
          Master Data Management
        </Typography>

        <RadioGroup
          row
          value={type}
          onChange={(e) => setType(e.target.value)}
          sx={{ mb: 4 }}
        >
          <FormControlLabel value="role" control={<Radio />} label="Role" />
          <FormControlLabel value="department" control={<Radio />} label="Department" />
          <FormControlLabel value="designation" control={<Radio />} label="Designation" />
          <FormControlLabel value="bloodgroup" control={<Radio />} label="Blood Group" />
        </RadioGroup>

        <Typography variant="subtitle1" fontWeight={500} mb={3}>
          {getTitle()}
        </Typography>

        <Stack spacing={3}>
          <TextField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
            variant="outlined"
          />

          <TextField
            label="Code (Optional)"
            name="code"
            value={form.code}
            onChange={handleChange}
            fullWidth
            variant="outlined"
          />

          <Button
            variant="contained"
            size="large"
            onClick={handleSubmit}
            fullWidth
            sx={{ py: 1.5 }}
          >
            SAVE
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}