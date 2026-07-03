import { teal } from "@mui/material/colors";

const getDesignToknes = (mode) => ({
  palette: {
    // @ts-ignore
    mode,
    ...(mode === "light"
      ? {
          // palette values for Light mode
          color: {
            main: "#647488",
          },
        }
      : {
          // palette values for dark mode
          color: {
            main: teal[500],
          },
        }),
  },
});

export default getDesignToknes;
