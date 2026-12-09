import { useEffect } from "react";
import { Box, Button, Card, Divider, Stack, TextField, Typography } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useForm } from "react-hook-form";
import FormTextField from "../Form/FormTextField";
import SubmitButton from "../Form/SubmitButton";
import { lengthRules, phoneRules } from "../Form/rules";

function SettingRow({ label, description, children }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "minmax(180px, 1fr) 2fr" },
        gap: { xs: 1.5, md: 4 },
        py: 3,
        alignItems: "start",
      }}
    >
      <Box>
        <Typography sx={{ fontWeight: 700 }}>{label}</Typography>
        {description && (
          <Typography sx={{ fontSize: 14, color: "text.secondary", mt: 0.5, lineHeight: 1.5 }}>
            {description}
          </Typography>
        )}
      </Box>
      <Box>{children}</Box>
    </Box>
  );
}

function ProfileForm({ user, saving, onSave }) {
  const { control, handleSubmit, reset, formState } = useForm({
    defaultValues: { name: user.name ?? "", phone: user.phone ?? "" },
    mode: "onTouched",
  });

  useEffect(() => {
    reset({ name: user.name ?? "", phone: user.phone ?? "" });
  }, [user, reset]);

  const submit = (values) => {
    const changes = {};

    if (values.name.trim() !== user.name) {
      changes.name = values.name.trim();
    }

    if (values.phone.trim() && values.phone.trim() !== (user.phone ?? "")) {
      changes.phone = values.phone.trim();
    }

    return onSave(changes);
  };

  const discard = () => reset({ name: user.name ?? "", phone: user.phone ?? "" });

  return (
    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 4 }}>
      <Box sx={{ px: { xs: 2.5, sm: 4 }, pt: { xs: 2.5, sm: 3 } }}>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 800 }}>
          Personal information
        </Typography>
        <Typography sx={{ fontSize: 14, color: "text.secondary" }}>
          Other people see these details on your requests and replies.
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit(submit)} noValidate>
        <Box sx={{ px: { xs: 2.5, sm: 4 } }}>
          <SettingRow label="Full name" description="Use the name farmers and specialists will recognise.">
            <FormTextField
              name="name"
              control={control}
              rules={lengthRules("Name", 3, 50)}
              slotProps={{ htmlInput: { "aria-label": "Full name" } }}
              autoComplete="name"
              disabled={saving}
              helperText=""
            />
          </SettingRow>
          <Divider />
          <SettingRow label="Email address" description="You sign in with this email.">
            <TextField
              value={user.email}
              disabled
              fullWidth
              helperText="Email cannot be changed."
              slotProps={{
                htmlInput: { "aria-label": "Email address" },
                input: { endAdornment: <LockOutlinedIcon fontSize="small" sx={{ color: "text.disabled" }} /> },
              }}
            />
          </SettingRow>
          <Divider />
          <SettingRow label="Phone number" description="Specialists may call this number about a request.">
            <FormTextField
              name="phone"
              control={control}
              rules={phoneRules}
              slotProps={{ htmlInput: { "aria-label": "Phone number" } }}
              type="tel"
              autoComplete="tel"
              disabled={saving}
              helperText="Digits only, with an optional + at the start."
            />
          </SettingRow>
        </Box>

        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            justifyContent: "flex-end",
            alignItems: "center",
            px: { xs: 2.5, sm: 4 },
            py: 2,
            borderTop: 1,
            borderColor: "divider",
            bgcolor: "action.hover",
            borderBottomLeftRadius: 16,
            borderBottomRightRadius: 16,
          }}
        >
          {formState.isDirty && (
            <Typography sx={{ fontSize: 14, color: "text.secondary", mr: "auto" }}>
              You have unsaved changes.
            </Typography>
          )}
          <Button onClick={discard} disabled={saving || !formState.isDirty} color="inherit">
            Discard
          </Button>
          <SubmitButton loading={saving} disabled={saving || !formState.isDirty} loadingText="Saving..." sx={{ px: 3 }}>
            Save changes
          </SubmitButton>
        </Stack>
      </Box>
    </Card>
  );
}

export default ProfileForm;
