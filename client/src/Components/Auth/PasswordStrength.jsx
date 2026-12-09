import { useMemo } from "react";
import { Box, Stack, Typography } from "@mui/material";

const levels = [
  { label: "Too weak", color: "error.main" },
  { label: "Weak", color: "error.main" },
  { label: "Fair", color: "warning.main" },
  { label: "Good", color: "info.main" },
  { label: "Strong", color: "success.main" },
];

const scorePassword = (password) => {
  let score = 0;

  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 0.5;
  if (/[^A-Za-z0-9]/.test(password)) score += 0.5;

  return Math.min(Math.floor(score), 4);
};

function PasswordStrength({ password = "" }) {
  const score = useMemo(() => scorePassword(password), [password]);

  if (!password) {
    return null;
  }

  const level = levels[score];

  return (
    <Box sx={{ mt: -1, mb: 1.5 }} role="status" aria-label={`Password strength: ${level.label}`}>
      <Stack direction="row" spacing={0.75}>
        {[0, 1, 2, 3].map((index) => (
          <Box
            key={index}
            sx={{
              flex: 1,
              height: 6,
              borderRadius: 3,
              bgcolor: index < Math.max(score, 1) ? level.color : "action.selected",
              transition: "background-color .25s ease",
            }}
          />
        ))}
      </Stack>
      <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.75 }}>
        Strength: <Box component="span" sx={{ fontWeight: 700, color: level.color }}>{level.label}</Box>
      </Typography>
    </Box>
  );
}

export default PasswordStrength;
