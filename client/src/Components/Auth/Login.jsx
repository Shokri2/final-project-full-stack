import { Alert, Box, Button, Link as MuiLink, Stack, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../../Hooks/useAuth";
import { useSlowRequest } from "../../Hooks/useSlowRequest";
import AuthLayout from "./AuthLayout";
import FormTextField from "../Form/FormTextField";
import FormPasswordField from "../Form/FormPasswordField";
import SubmitButton from "../Form/SubmitButton";
import { emailRules, requiredRule } from "../Form/rules";
import { applyFieldErrors } from "../../utils/errors";

function Login() {
  const location = useLocation();
  const { login, loginAsDemo, loading } = useAuth();
  const serverWaking = useSlowRequest(loading);

  const { control, handleSubmit, setError } = useForm({
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  const onSubmit = async (values) => {
    const result = await login({ email: values.email.trim().toLowerCase(), password: values.password });

    if (result?.error) {
      applyFieldErrors(result.error, setError);
    }
  };

  return (
    <AuthLayout
      title="Sign in"
      subtitle="Use the email and password you registered with."
      heroTitle={"Your fields\nare waiting."}
      heroText="Pick up your consultations, crop guides and specialist replies where you left off."
      footer={
        <Typography sx={{ color: "text.secondary" }}>
          Don't have an account?{" "}
          <MuiLink component={Link} to="/register" underline="hover" sx={{ fontWeight: 700 }}>
            Create account
          </MuiLink>
        </Typography>
      }
    >
      {location.state?.from && (
        <Alert
          severity="info"
          icon={false}
          sx={{
            mb: 3,
            borderRadius: "14px",
            bgcolor: "rgba(217,243,106,0.1)",
            color: "#E9F1E8",
            border: "1px solid rgba(217,243,106,0.35)",
          }}
        >
          Please log in to continue.
        </Alert>
      )}

      <Stack component="form" spacing={1} onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormTextField
          name="email"
          control={control}
          rules={emailRules}
          label="Email address"
          type="email"
          autoComplete="email"
          disabled={loading}
        />
        <FormPasswordField
          name="password"
          control={control}
          rules={requiredRule("Password")}
          label="Password"
          autoComplete="current-password"
          disabled={loading}
        />
        <SubmitButton loading={loading} loadingText="Signing in..." fullWidth>
          Sign in
        </SubmitButton>
      </Stack>

      <Button variant="outlined" fullWidth onClick={loginAsDemo} disabled={loading} sx={{ mt: 1.5, py: 1.25, borderRadius: 999 }}>
        Try the demo as a farmer
      </Button>
      <Typography sx={{ color: "text.secondary", fontSize: 13, mt: 1, textAlign: "center" }}>
        No account needed. The demo is view-only.
      </Typography>

      <Box role="status">
        {serverWaking && (
          <Alert severity="info" sx={{ mt: 2, borderRadius: "14px" }}>
            The server is waking up. This can take up to a minute the first time.
          </Alert>
        )}
      </Box>

      <Typography sx={{ color: "text.secondary", fontSize: 14, mt: 2.5, textAlign: "center" }}>
        Didn't get the verification email?{" "}
        <MuiLink component={Link} to="/verify-email" underline="hover">
          Resend it
        </MuiLink>
      </Typography>
    </AuthLayout>
  );
}

export default Login;
