import {
  Button,
  createTheme,
  CssBaseline,
  Menu,
  MenuItem,
  ThemeProvider,
} from "@mui/material";
import Appbar from "component/Appbar";
import React, { useRef } from "react";
import { useState } from "react";
import getDesignToknes from "styles/Theme";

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
  }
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

        <Button
          ref={anchorElement}
          sx={{ ml: "100px" }}
          variant="contained"
          onClick={() => {
            setOpenMenu(!openMenu);
          }}
        >
          Menu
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

      </div>
      
    </ThemeProvider>
  );
}

export default App;
