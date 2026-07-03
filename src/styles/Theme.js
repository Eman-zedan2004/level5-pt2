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
          listColor: {
            main: "rgb(247,247,247)",
          },
        }
      : {
          // palette values for dark mode
          color: {
            main: teal[500],
          },
          listColor: {
            main: null,
          },
        }),
  },
});

export default getDesignToknes;
