import {
  Box,
  createTheme,
  CssBaseline,
  Stack,
  ThemeProvider,
  Typography,
} from "@mui/material";
import Appbar from "component/Appbar";
import React from "react";
import { useState } from "react";
import getDesignToknes from "styles/Theme";
import MyList from "component/MyList";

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

      <Appbar />

      <div className="App">
        <Box className={Theme.palette.mode}>
          <Stack sx={{ flexDirection: "row" }}>
            <MyList Theme={Theme} setMode={setMode} />
            <Typography variant="h6" className="mode" sx={{ flexGrow: "4", height: "1000px" }}>
              box2
            </Typography>
            <Typography variant="h6" sx={{ flexGrow: "2" }}>
              box3
            </Typography>
          </Stack>
        </Box>
      </div>
    </ThemeProvider>
  );
}

export default App;
