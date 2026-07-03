import {
  Box,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import ContactPageIcon from "@mui/icons-material/ContactPage";
import GroupsIcon from "@mui/icons-material/Groups";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import TuneIcon from "@mui/icons-material/Tune";

export default function MyList({ Theme, setMode }) {
  const myList = [
    { title: "Home", icon: <HomeIcon /> },
    { title: "Profile", icon: <AccountBoxIcon /> },
    { title: "Pages", icon: <ContactPageIcon /> },
    { title: "Groups", icon: <GroupsIcon /> },
    { title: "Friends", icon: <GroupAddIcon /> },
    { title: "Setting", icon: <TuneIcon /> },
  ];
  return (
    <Box sx={{ flexGrow: "1.4", display: {xs: "none", lg: "block"}}} className="border">
      <List sx={{position: "fixed"}}>
        <Button
          variant="text"
          onClick={() => {
            localStorage.setItem(
              "currentMode",
              Theme.palette.mode === "dark" ? "light" : "dark",
            );
            setMode(Theme.palette.mode === "light" ? "dark" : "light");
          }}
          color="primary"
        >
          Change Theme
        </Button>
        {myList.map((item) => {
          return (
            <ListItem disablePadding key={item.title}>
              <ListItemButton>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.title} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}
