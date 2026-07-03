import { Button, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import React from "react";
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
  return (
    <ThemeProvider theme={Theme}>
      <CssBaseline />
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
        >Change Theme</Button>
      </div>
    </ThemeProvider>
  );
}

export default App;
