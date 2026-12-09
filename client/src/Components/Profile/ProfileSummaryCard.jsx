import { Avatar, Box, Chip, Stack, Typography } from "@mui/material";
import { assetUrl } from "../../api";
import { ROLE_LABELS } from "../../utils/roles";
import { formatDate, formatDateTime } from "../../utils/format";

function Fact({ label, value }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography sx={{ fontSize: 13, color: "text.secondary" }}>{label}</Typography>
      <Typography sx={{ fontSize: 15, fontWeight: 700, mt: 0.25, wordBreak: "break-word" }}>{value}</Typography>
    </Box>
  );
}

function ProfileSummaryCard({ user }) {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 4,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
        color: "text.primary",
        px: { xs: 2.5, sm: 4 },
        py: { xs: 3, sm: 3.5 },
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 3, md: 4 }}
        sx={{ position: "relative", alignItems: { md: "center" }, justifyContent: "space-between" }}
      >
        <Stack direction="row" spacing={2.5} sx={{ alignItems: "center", minWidth: 0 }}>
          <Avatar
            src={assetUrl(user.avatar)}
            sx={{
              width: { xs: 72, sm: 88 },
              height: { xs: 72, sm: 88 },
              fontSize: 34,
              fontWeight: 800,
              bgcolor: "#D9F36A",
              color: "#183D2A",
              boxShadow: "0 0 0 4px rgba(36,107,61,0.15)",
            }}
          >
            {user.name?.[0]?.toUpperCase()}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography component="h1" sx={{ fontSize: { xs: 24, sm: 30 }, fontWeight: 800, lineHeight: 1.15 }}>
              {user.name}
            </Typography>
            <Typography sx={{ color: "text.secondary", wordBreak: "break-all", mt: 0.25 }}>{user.email}</Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap", mt: 1.5 }}>
              <Chip
                label={ROLE_LABELS[user.role]}
                size="small"
                sx={{ bgcolor: "#D9F36A", color: "#183D2A", fontWeight: 800 }}
              />
            </Stack>
          </Box>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, auto)" },
            columnGap: { xs: 2, sm: 4 },
            rowGap: 2,
            pt: { xs: 2.5, md: 0 },
            pl: { md: 4 },
            borderTop: { xs: 1, md: 0 },
            borderLeft: { xs: 0, md: 1 },
            borderTopColor: "divider",
            borderLeftColor: "divider",
          }}
        >
          <Fact label="Phone" value={user.phone || "Not added"} />
          <Fact label="Member since" value={formatDate(user.created_at)} />
          <Fact label="Last login" value={formatDateTime(user.last_login_at)} />
        </Box>
      </Stack>
    </Box>
  );
}

export default ProfileSummaryCard;
