import { Box, Card, Grid, Stack, Typography } from "@mui/material";
import { useForm, useWatch } from "react-hook-form";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import RadioButtonUncheckedRoundedIcon from "@mui/icons-material/RadioButtonUncheckedRounded";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import PageHeader from "../../Components/Common/PageHeader";
import FormPasswordField from "../../Components/Form/FormPasswordField";
import SubmitButton from "../../Components/Form/SubmitButton";
import PasswordStrength from "../../Components/Auth/PasswordStrength";
import { passwordRules, requiredRule } from "../../Components/Form/rules";
import { useAsyncAction } from "../../Hooks/useAsyncAction";
import { changePassword } from "../../api/usersApi";
import { applyFieldErrors, getErrorMessage } from "../../utils/errors";

const emptyForm = { currentPassword: "", newPassword: "", confirmPassword: "" };

function Requirement({ met, children }) {
  return (
    <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
      {met ? (
        <CheckCircleRoundedIcon sx={{ fontSize: 20, color: "primary.main" }} />
      ) : (
        <RadioButtonUncheckedRoundedIcon sx={{ fontSize: 20, color: "text.disabled" }} />
      )}
      <Typography
       
        sx={{ fontSize: 14, color: met ? "text.primary" : "text.secondary", fontWeight: met ? 700 : 400, transition: "color .2s ease" }}
      >
        {children}
      </Typography>
    </Stack>
  );
}

function ChangePassword() {
  const { run, pending } = useAsyncAction();

  const { control, handleSubmit, reset, setError } = useForm({
    defaultValues: emptyForm,
    mode: "onTouched",
  });

  const currentPassword = useWatch({ control, name: "currentPassword" });
  const newPassword = useWatch({ control, name: "newPassword" });
  const confirmPassword = useWatch({ control, name: "confirmPassword" });

  const checks = [
    { label: "At least 8 characters", met: newPassword.length >= 8 },
    { label: "Contains a letter", met: /[A-Za-z]/.test(newPassword) },
    { label: "Contains a number", met: /\d/.test(newPassword) },
    { label: "Different from your current password", met: Boolean(newPassword) && newPassword !== currentPassword },
    { label: "Both new passwords match", met: Boolean(confirmPassword) && confirmPassword === newPassword },
  ];
  const metCount = checks.filter((check) => check.met).length;

  const onSubmit = (values) =>
    run(() => changePassword(values), {
      success: "Password changed. Other devices have been signed out.",
      onSuccess: () => reset(emptyForm),
      onError: (error) => {
        if (applyFieldErrors(error, setError)) {
          return true;
        }

        if (error?.response?.status === 400) {
          setError("currentPassword", { type: "server", message: getErrorMessage(error) });
          return true;
        }

        return false;
      },
    });

  return (
    <>
      <PageHeader title="Change password" subtitle="Use a strong password you don't use anywhere else." />

      <Grid container spacing={3} sx={{ maxWidth: 1100 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 4, p: { xs: 2.5, sm: 4 } }}>
            <Stack direction="row" spacing={2} sx={{ alignItems: "center", mb: 3 }}>
              <Box
                sx={{
                  display: "grid",
                  placeItems: "center",
                  width: 48,
                  height: 48,
                  borderRadius: 3,
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                }}
              >
                <ShieldOutlinedIcon />
              </Box>
              <Box>
                <Typography variant="h6" component="h2" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                  Update your password
                </Typography>
                <Typography sx={{ fontSize: 14, color: "text.secondary" }}>
                  Enter your current password first.
                </Typography>
              </Box>
            </Stack>

            <Stack component="form" spacing={1} onSubmit={handleSubmit(onSubmit)} noValidate>
              <FormPasswordField
                name="currentPassword"
                control={control}
                rules={requiredRule("Current password")}
                label="Current password"
                autoComplete="current-password"
                disabled={pending}
              />
              <FormPasswordField
                name="newPassword"
                control={control}
                rules={{
                  ...passwordRules,
                  validate: (value) => value !== currentPassword || "New password must be different from the current one.",
                }}
                label="New password"
                autoComplete="new-password"
                disabled={pending}
                helperText=""
              />
              <PasswordStrength password={newPassword} />
              <FormPasswordField
                name="confirmPassword"
                control={control}
                rules={{
                  required: "Please confirm the new password.",
                  validate: (value) => value === newPassword || "Passwords do not match.",
                }}
                label="Confirm new password"
                autoComplete="new-password"
                disabled={pending}
              />
              <SubmitButton loading={pending} loadingText="Updating..." fullWidth sx={{ py: 1.4 }}>
                Update password
              </SubmitButton>
            </Stack>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Stack spacing={3}>
            <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 4, p: { xs: 2.5, sm: 3 } }}>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "baseline", mb: 2 }}>
                <Typography sx={{ fontWeight: 800 }}>Your new password needs</Typography>
                <Typography sx={{ fontWeight: 700, fontSize: 14, color: metCount === checks.length ? "primary.main" : "text.secondary" }}>
                  {metCount} of {checks.length}
                </Typography>
              </Stack>
              <Stack spacing={1.5}>
                {checks.map((check) => (
                  <Requirement key={check.label} met={check.met}>
                    {check.label}
                  </Requirement>
                ))}
              </Stack>
            </Card>

            <Card
              elevation={0}
              sx={{ borderRadius: 4, p: { xs: 2.5, sm: 3 }, border: 1, borderColor: "divider" }}
            >
              <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
                <Box>
                  <Typography sx={{ fontWeight: 800 }}>Other devices will be signed out</Typography>
                  <Typography sx={{ fontSize: 14, mt: 0.5, color: "text.secondary" }}>
                    You stay signed in here. Anywhere else, you'll need the new password.
                  </Typography>
                </Box>
              </Stack>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </>
  );
}

export default ChangePassword;
