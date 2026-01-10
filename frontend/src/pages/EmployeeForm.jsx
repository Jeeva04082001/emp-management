import { useState, useEffect } from "react";
import api from "../services/api";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearSelectedEmployee } from "../store/employeeSlice";

import {
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Stack,
  Box,
  Divider,
  Avatar,
} from "@mui/material";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";

export default function EmployeeForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const selectedEmployee = useSelector(
    (state) => state.employee.selectedEmployee
  );

  const isEditMode = Boolean(selectedEmployee?.id);

  const [form, setForm] = useState({
    name: "",
    email: "",
    dob: "",
    age: "",
    bloodgroup: "",
    department: "",
    salary: "",
    phone: "",
    address: "",
    designation: "",
    experience: "",
  });

  const [photo, setPhoto] = useState(null);
  const [resume, setResume] = useState(null);
  const [idProof, setIdProof] = useState(null);

  /* ================= PREFILL EDIT ================= */
  useEffect(() => {
    if (isEditMode) {
      setForm({
        name: selectedEmployee?.name || "",
        email: selectedEmployee?.email || "",
        dob: selectedEmployee?.dob || "",
        age: selectedEmployee?.age || "",
        bloodgroup: selectedEmployee?.bloodgroup || "",
        department: selectedEmployee?.department || "",
        salary: selectedEmployee?.salary || "",
        phone: selectedEmployee?.phone || "",
        address: selectedEmployee?.address || "",
        designation: selectedEmployee?.designation || "",
        experience: selectedEmployee?.experience || "",
      });
    }
  }, [isEditMode, selectedEmployee]);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "dob") {
      const birthDate = new Date(value);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();

      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }

      setForm({ ...form, dob: value, age: age > 0 ? age : 0 });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  /* ================= SUBMIT ================= */
  // const handleSubmit = async () => {
  //   try {
  //     const formData = new FormData();

  //     // Object.entries(form).forEach(([key, value]) =>
  //     //   formData.append(key, value)
  //     // );

  //     formData.append("name", form.name);
  //     formData.append("email", form.email);
  //     formData.append("dob", form.dob || "");
  //     formData.append("age", form.age || "");
  //     formData.append("bloodgroup", form.bloodgroup || "");
  //     formData.append("department", form.department || "");
  //     formData.append("salary", form.salary || "");
  //     formData.append("phone", form.phone || "");
  //     formData.append("address", form.address || "");
  //     formData.append("designation", form.designation || "");
  //     formData.append("experience", form.experience || "");

  //     // if (photo) formData.append("photo", photo);
  //     // if (resume) formData.append("resume", resume);
  //     // if (idProof) formData.append("id_proof", idProof);

  //     if (photo instanceof File) {
  //       formData.append("photo", photo);
  //     }

  //     if (resume instanceof File) {
  //       formData.append("resume", resume);
  //     }

  //     if (idProof instanceof File) {
  //       formData.append("id_proof", idProof);
  //     }

  //     console.log("PHOTO:", photo);
  //     console.log("RESUME:", resume);
  //     console.log("ID PROOF:", idProof);



  //     if (isEditMode) {
  //       await api.put(
  //         `upsert-item/employees/${selectedEmployee.id}/`,formData,
  //         {
  //         headers: { "Content-Type": "multipart/form-data" },
  //         }
          
  //       );
  //     } else {
  //       await api.post("upsert-item/employees", formData, 
  //         {
  //         headers: { "Content-Type": "multipart/form-data" },
  //         }
  //       );
  //     }

  //     dispatch(clearSelectedEmployee());
  //     navigate("/employees/list");
  //   } catch (error) {
  //     console.error("Employee submit failed", error);
  //   }
  // };




  const handleSubmit = async () => {
  try {
    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    if (photo instanceof File) formData.append("photo", photo);
    if (resume instanceof File) formData.append("resume", resume);
    if (idProof instanceof File) formData.append("id_proof", idProof);

    if (isEditMode) {
      await api.put(
        `upsert-item/employees/${selectedEmployee.id}/`,
        formData
      );
    } else {
      await api.post("upsert-item/employees", formData);
    }

    dispatch(clearSelectedEmployee());
    navigate("/employees/list");
  } catch (err) {
    console.error(err);
  }
};



  /* ================= UI ================= */
  return (
    <>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        {isEditMode ? "Update Employee" : "Add Employee"}
      </Typography>

      <Card elevation={3}>
        <CardContent>
          <Stack spacing={4}>

            {/* ===== PHOTO ===== */}
            <Box display="flex" alignItems="center" gap={2}>
              <Avatar
                src={photo ? URL.createObjectURL(photo) : selectedEmployee?.photo ? selectedEmployee.photo : ""}
                sx={{ width: 80, height: 80 }}
              />
              <Button
                variant="outlined"
                component="label"
                startIcon={<CloudUploadIcon />}
              >
                {photo ? "Change Photo" :"Upload Photo"}
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => setPhoto(e.target.files[0])}
                />
              </Button>
            </Box>

            {/* ===== BASIC INFO ===== */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Basic Information
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <TextField label="Name" name="name" value={form.name} onChange={handleChange} fullWidth />
                </Grid>

                <Grid item xs={12} md={4}>
                  <TextField label="Email" name="email" value={form.email} onChange={handleChange} fullWidth />
                </Grid>

                <Grid item xs={12} md={4}>
                  <TextField label="Phone" name="phone" value={form.phone} onChange={handleChange} fullWidth />
                </Grid>

                <Grid item xs={12} md={4}>
                  <TextField
                    label="DOB"
                    name="dob"
                    type="date"
                    value={form.dob}
                    onChange={handleChange}
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid item xs={12} md={4}>
                  <TextField
                    label="Age"
                    value={form.age}
                    fullWidth
                    InputProps={{ readOnly: true }}
                  />
                </Grid>

                <Grid item xs={12} md={4}>
                  <TextField label="Blood Group" name="bloodgroup" value={form.bloodgroup} onChange={handleChange} fullWidth />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    label="Address"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    fullWidth
                    multiline
                    minRows={3}
                  />
                </Grid>
              </Grid>
            </Box>

            <Divider />

            {/* ===== PROFESSIONAL INFO ===== */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Professional Information
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField label="Department" name="department" value={form.department} onChange={handleChange} fullWidth />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField label="Designation" name="designation" value={form.designation} onChange={handleChange} fullWidth />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField label="Salary" name="salary" value={form.salary} onChange={handleChange} fullWidth />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField label="Experience (Years)" name="experience" value={form.experience} onChange={handleChange} fullWidth />
                </Grid>
              </Grid>
            </Box>

            <Divider />

            {/* ===== DOCUMENTS ===== */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Documents
              </Typography>

              <Grid container spacing={2}>
                {/* ===== RESUME ===== */}
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    {selectedEmployee?.resume && (
                      <Button
                        variant="text"
                        href={selectedEmployee.resume}
                        target="_blank"
                      >
                        View Resume
                      </Button>
                    )}

                    <Button
                      fullWidth
                      variant="outlined"
                      component="label"
                      startIcon={<CloudUploadIcon />}
                    >
                      {resume ? "Change Resume" : "Upload Resume"}
                      <input
                        type="file"
                        hidden
                        accept=".pdf"
                        onChange={(e) => setResume(e.target.files[0])}
                      />
                    </Button>
                  </Stack>
                </Grid>

                {/* ===== ID PROOF ===== */}
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    {selectedEmployee?.id_proof && (
                      <Button
                        variant="text"
                        href={selectedEmployee.id_proof}
                        target="_blank"
                      >
                        View ID Proof
                      </Button>
                    )}

                    <Button
                      fullWidth
                      variant="outlined"
                      component="label"
                      startIcon={<CloudUploadIcon />}
                    >
                      {idProof ? "Change ID Proof" : "Upload ID Proof"}
                      <input
                        type="file"
                        hidden
                        accept=".pdf,image/*"
                        onChange={(e) => setIdProof(e.target.files[0])}
                      />
                    </Button>
                  </Stack>
                </Grid>
              </Grid>
            </Box>


            {/* ===== ACTION ===== */}
            <Box display="flex" justifyContent="flex-end" gap={2}>
              <Button variant="outlined" onClick={() => navigate("/employees/list")}>
                Cancel
              </Button>
              <Button variant="contained" size="large" onClick={handleSubmit}>
                {isEditMode ? "Update Employee" : "Add Employee"}
              </Button>
            </Box>

          </Stack>
        </CardContent>
      </Card>
    </>
  );
}
