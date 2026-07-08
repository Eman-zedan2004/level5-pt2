// @ts-nocheck
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import ShareIcon from "@mui/icons-material/Share";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Box, Checkbox, Menu, MenuItem, useTheme } from "@mui/material";
import React from "react";
import { Favorite, FavoriteBorder } from "@mui/icons-material";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";

export default function Posts() {
  const myCards = [
    {
      letter: "H",
      color: "#800080",
      userName: "Haya ali",
      imgLink:
        "https://images.pexels.com/photos/34311933/pexels-photo-34311933.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      letter: "N",
      color: "#008080",
      userName: "Noor moh",
      imgLink:
        "https://images.pexels.com/photos/18488300/pexels-photo-18488300.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      letter: "M",
      color: "#008000",
      userName: "Malak sh",
      imgLink:
        "https://images.pexels.com/photos/34163375/pexels-photo-34163375.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  // const [cardMenu, setCardMenu] = useState(false);
  // const closeMenu = () => {
  //   setCardMenu(false);
  // };
  const [anchorElement, setAnchorElement] = React.useState(null);
  const open = Boolean(anchorElement);
  const handleClick = (event) => {
    setAnchorElement(event.currentTarget);
    // setCardMenu(true);
  };
  const handleClose = () => {
    setAnchorElement(null);
  };

  const renderMenu = (
    <Menu
      anchorEl={anchorElement}
      transformOrigin={{
        vertical: "top",
        horizontal: "left",
      }}
      open={open}
      onClose={handleClose}
    >
      <MenuItem onClick={handleClose}>Profile</MenuItem>
      <MenuItem onClick={handleClose}>My account</MenuItem>
    </Menu>
  );
  const theme = useTheme();

  return (
    <Box sx={{ flexGrow: "3" }} component="main">
      {myCards.map((item) => {
        return (
          <Card key={item.userName} sx={{ maxWidth: 400, mx: "auto", my: 5 }}>
            <CardHeader
              avatar={
                <Avatar sx={{ bgcolor: item.color, color: theme.palette.getContrastText(item.color) }} aria-label="recipe">
                  {item.letter}
                </Avatar>
              }
              action={
                <IconButton
                  aria-label="settings"
                  onClick={(eo) => {
                    handleClick(eo);
                  }}
                >
                  <MoreVertIcon />
                </IconButton>
              }
              title={item.userName}
              subheader="September 14, 2016"
            />
            <CardMedia
              component="img"
              height="194"
              image={item.imgLink}
              alt="Paella dish"
            />
            <CardContent>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                This impressive paella is a perfect party dish and a fun meal to
                cook together with your guests. Add 1 cup of frozen peas along
                with the mussels, if you like.
              </Typography>
            </CardContent>
            <CardActions disableSpacing>
              <Checkbox
                icon={<FavoriteBorder />}
                checkedIcon={<Favorite sx={{ color: "red" }} />}
              />
              <IconButton aria-label="share">
                <ShareIcon />
              </IconButton>
              <Box sx={{flexGrow: "1"}} />
              <Checkbox
                icon={<BookmarkBorderIcon />}
                checkedIcon={<BookmarkIcon />}
              />
            </CardActions>
          </Card>
        );
      })}
      {renderMenu}
    </Box>
  );
}
