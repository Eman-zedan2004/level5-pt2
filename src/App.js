import {
  Button,
  createTheme,
  CssBaseline,
  Divider,
  Menu,
  MenuItem,
  ThemeProvider,
} from "@mui/material";
import Appbar from "component/Appbar";
import React, { useRef } from "react";
import { useState } from "react";
import getDesignToknes from "styles/Theme";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));

function App() {
  const [mode, setMode] = useState(
    localStorage.getItem("currentMode") === null
      ? "light"
      : localStorage.getItem("currentMode") === "dark"
        ? "dark"
        : "light",
  );
  const Theme = React.useMemo(() => createTheme(getDesignToknes(mode)), [mode]);
  const [openMenu, setOpenMenu] = useState(false);
  const closeMenu = () => {
    setOpenMenu(false);
  };
  const anchorElement = useRef(null);

  return (
    <ThemeProvider theme={Theme}>
      <CssBaseline />

      <Appbar />

      <div className="App">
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

        <Menu
          anchorEl={anchorElement.current}
          open={openMenu}
          onClose={() => {
            setOpenMenu(false);
          }}
        >
          <MenuItem onClick={closeMenu}>Profile</MenuItem>
          <MenuItem onClick={closeMenu}>My account</MenuItem>
          <MenuItem onClick={closeMenu}>Logout</MenuItem>
        </Menu>

        <Stack direction="row" spacing={2}>
          <Item>Item 1</Item>
          <Item>Item 2</Item>
          <Item>Item 3</Item>
        </Stack>

        <Stack
          direction="row"
          className="border"
          divider={<Divider orientation="vertical" flexItem />}
        >
          <Button sx={{ textTransform: "none" }}>Stack</Button>
          <Button sx={{ textTransform: "none" }}>Stack</Button>
          <Button sx={{ textTransform: "none" }}>Stack</Button>
        </Stack>
      </div>
    </ThemeProvider>
  );
}

export default App;
