import {
  Box,
  createTheme,
  CssBaseline,
  Divider,
  Stack,
  ThemeProvider,
} from "@mui/material";
import Appbar from "component/Appbar";
import React from "react";
import { useState } from "react";
import getDesignToknes from "styles/Theme";
import MyList from "component/MyList";
import Posts from "component/Posts";
import Sidebar from "component/Sidebar";
import AddPost from "component/AddPost";

function App() {
  const [mode, setMode] = useState(
    localStorage.getItem("currentMode") === null
      ? "light"
      : localStorage.getItem("currentMode") === "dark"
        ? "dark"
        : "light",
  );
  const Theme = React.useMemo(() => createTheme(getDesignToknes(mode)), [mode]);
  const [showList, setShowList] = useState("none");

  return (
    <ThemeProvider theme={Theme}>
      <CssBaseline />

      <Appbar {...{ showList, setShowList }} />

      <div className="App">
        <Box className={Theme.palette.mode}>
          <Stack
            sx={{ flexDirection: "row" }}
            divider={<Divider orientation="vertical" flexItem />}
          >
            <MyList {...{ Theme, setMode, showList, setShowList }} />
            <Posts />
            <Sidebar theme={Theme} />
          </Stack>
          <AddPost />
        </Box>
      </div>
    </ThemeProvider>
  );
}

export default App;
