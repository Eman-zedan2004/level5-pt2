import { Box, Fab, Modal, Tooltip, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #fff",
  boxShadow: 24,
  p: 4,
  borderRadius: "5px"
};

export default function AddPost() {
  const [openModel, setOpenModel] = useState(false);
  return (
    <Box>
      <Tooltip
        title="Add Post"
        sx={{ position: "fixed", bottom: "25px", left: "25px" }}
      >
        <Fab
          color="primary"
          aria-label="add"
          onClick={() => {
            setOpenModel(true);
          }}
        >
          <AddIcon />
        </Fab>
      </Tooltip>
      <Modal
        open={openModel}
        onClose={() => {
          setOpenModel(false);
        }}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
          </Typography>
        </Box>
      </Modal>
    </Box>
  );
}
