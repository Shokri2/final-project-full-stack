import { Box, Button, Card, Divider, Grid, Stack, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { toast } from "react-hot-toast";
import KeyOutlinedIcon from "@mui/icons-material/KeyOutlined";
import MarkEmailReadOutlinedIcon from "@mui/icons-material/MarkEmailReadOutlined";
import LoadingState from "../../Components/Common/LoadingState";
import ErrorState from "../../Components/Common/ErrorState";
import ProfileSummaryCard from "../../Components/Profile/ProfileSummaryCard";
import ProfileForm from "../../Components/Profile/ProfileForm";
import { useFetch } from "../../Hooks/useFetch";
import { useAsyncAction } from "../../Hooks/useAsyncAction";
import { useAuthContext } from "../../Context/AuthContext";
import { getCurrentUser } from "../../api/authApi";
import { updateUser } from "../../api/usersApi";

function SecurityItem({ icon, title, status, action }) {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start", py: 2.5 }}>
      <Box
        sx={{
          flexShrink: 0,
          display: "grid",
          placeItems: "center",
          width: 42,
          height: 42,
          borderRadius: 3,
          bgcolor: "action.hover",
          color: "primary.main",
        }}
      >
        {icon}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ fontWeight: 700 }}>{title}</Typography>
        <Typography sx={{ fontSize: 14, color: "text.secondary", mt: 0.25 }}>
          {status}
        </Typography>
        {action && <Box sx={{ mt: 1.5 }}>{action}</Box>}
      </Box>
    </Stack>
  );
}

function SecurityCard({ user }) {
  const { pathname } = useLocation();
  const changePasswordPath = pathname.replace(/profile\/?$/, "change-password");

  return (
    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 4, px: { xs: 2.5, sm: 3 }, pt: { xs: 2.5, sm: 3 }, pb: 1 }}>
      <Typography variant="h6" component="h2" sx={{ fontWeight: 800 }}>
        Sign-in and security
      </Typography>
      <Typography sx={{ fontSize: 14, color: "text.secondary" }}>
        Keep your account safe.
      </Typography>

      <SecurityItem
        icon={<KeyOutlinedIcon />}
        title="Password"
        status="Changing it signs you out on other devices."
        action={
          <Button component={Link} to={changePasswordPath} variant="outlined" size="small" sx={{ borderRadius: 999, px: 2 }}>
            Change password
          </Button>
        }
      />
      <Divider />
      <SecurityItem
        icon={<MarkEmailReadOutlinedIcon />}
        title="Email verification"
        status={user.email_verified ? "Your email is verified." : "Your email is not verified yet."}
      />
    </Card>
  );
}

function Profile() {
  const { setCurrentUser } = useAuthContext();
  const { data, setData, loading, error, refetch } = useFetch(getCurrentUser, []);
  const { run, pending } = useAsyncAction();

  const handleSave = async (changes) => {
    if (Object.keys(changes).length === 0) {
      toast("Nothing to update.");
      return;
    }

    await run(() => updateUser(data.user.id, changes), {
      success: "Profile updated successfully.",
      onSuccess: (response) => {
        const user = { ...data.user, ...response.data.user };
        setData({ user });
        setCurrentUser(user);
      },
    });
  };

  return (
    <>
      {loading && <LoadingState />}
      {error && <ErrorState message={error} onRetry={refetch} />}

      {data?.user && (
        <Stack spacing={3}>
          <ProfileSummaryCard user={data.user} />
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, lg: 8 }}>
              <ProfileForm user={data.user} saving={pending} onSave={handleSave} />
            </Grid>
            <Grid size={{ xs: 12, lg: 4 }}>
              <SecurityCard user={data.user} />
            </Grid>
          </Grid>
        </Stack>
      )}
    </>
  );
}

export default Profile;
