import { useState } from "react";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
} from "@mui/material";

// Mounted only while the dialog is open, so its state resets every time
function ConfirmDialogBody({
  title = "Are you sure?",
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmColor = "primary",
  loading = false,
  requireReason = false,
  reasonLabel = "Reason",
  reasonMinLength = 5,
  onConfirm,
  onClose,
}) {
  const [reason, setReason] = useState("");
  const [touched, setTouched] = useState(false);

  const reasonError = requireReason && reason.trim().length < reasonMinLength;

  const handleConfirm = () => {
    setTouched(true);

    if (reasonError) {
      return;
    }

    onConfirm(requireReason ? reason.trim() : undefined);
  };

  return (
    <>
      <DialogTitle fontWeight={800}>{title}</DialogTitle>
      <DialogContent>
        {message && <DialogContentText sx={{ mb: requireReason ? 2 : 0 }}>{message}</DialogContentText>}
        {requireReason && (
          <TextField
            autoFocus
            fullWidth
            multiline
            minRows={3}
            label={reasonLabel}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            onBlur={() => setTouched(true)}
            error={touched && reasonError}
            helperText={touched && reasonError ? `Please write at least ${reasonMinLength} characters.` : " "}
            disabled={loading}
          />
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} disabled={loading} color="inherit">
          {cancelText}
        </Button>
        <Button
          variant="contained"
          color={confirmColor}
          onClick={handleConfirm}
          disabled={loading}
          startIcon={loading ? <CircularProgress size={16} color="inherit" /> : null}
        >
          {confirmText}
        </Button>
      </DialogActions>
    </>
  );
}

function ConfirmDialog({ open, ...props }) {
  return (
    <Dialog open={open} onClose={props.loading ? undefined : props.onClose} fullWidth maxWidth="xs">
      <ConfirmDialogBody {...props} />
    </Dialog>
  );
}

export default ConfirmDialog;
