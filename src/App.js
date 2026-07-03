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
import Posts from "component/Posts";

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
            <Posts />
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
