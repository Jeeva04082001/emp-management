import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import DashboardIcon from "@mui/icons-material/Dashboard";
import { useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 240;

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        [`& .MuiDrawer-paper`]: { width: drawerWidth },
      }}
    >
      <Toolbar>
        <Typography variant="h6">Admin Panel</Typography>
      </Toolbar>

      <List>
        <ListItemButton
          selected={location.pathname === "/"}
          onClick={() => navigate("/")}
        >
          <ListItemIcon><DashboardIcon /></ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton
          selected={location.pathname === "/employees/list"}
          onClick={() => navigate("/employees/list")}
        >
          <ListItemIcon><PeopleIcon /></ListItemIcon>
          <ListItemText primary="Employees" />
        </ListItemButton>
        <ListItemButton
          selected={location.pathname === "/masterData"}
          onClick={() => navigate("/masterData")}
        >
          <ListItemIcon><PeopleIcon /></ListItemIcon>
          <ListItemText primary="MasterData" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}
