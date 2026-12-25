import { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import ImageUploader from "./ImageUploader";
import SubmitButton from "../Form/SubmitButton";

// Mounted only while the dialog is open, so its state resets every time
function AddPhotosDialogBody({ remaining, loading, onSubmit, onClose }) {
  const [files, setFiles] = useState([]);

  return (
    <>
      <DialogTitle fontWeight={800}>Add photos</DialogTitle>
      <DialogContent>
        <ImageUploader files={files} onChange={setFiles} maxFiles={remaining} disabled={loading} />
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color="inherit" disabled={loading}>
          Cancel
        </Button>
        <SubmitButton
          type="button"
          size="medium"
          loading={loading}
          disabled={loading || files.length === 0}
          onClick={() => onSubmit(files)}
          loadingText="Uploading..."
        >
          Upload
        </SubmitButton>
      </DialogActions>
    </>
  );
}

function AddPhotosDialog({ open, ...props }) {
  return (
    <Dialog open={open} onClose={props.loading ? undefined : props.onClose} fullWidth maxWidth="sm">
      <AddPhotosDialogBody {...props} />
    </Dialog>
  );
}

export default AddPhotosDialog;
