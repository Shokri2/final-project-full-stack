import { Box, Button, Typography } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { keyframes } from "@mui/system";
import { Link } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { darkTheme } from "../../Context/theme";

const DISPLAY_FONT = '"Bricolage Grotesque", "Manrope", Arial, sans-serif';
const BODY_FONT = '"Manrope", Arial, sans-serif';

const colors = {
  forest: "#0C1D14",
  panel: "#11261A",
  field: "#173223",
  line: "#2C4A37",
  lime: "#D9F36A",
  leaf: "#8BD49D",
  mist: "#E9F1E8",
  muted: "#9FB5A6",
};

const settle = keyframes`
  from { transform: scale(1.08); }
  to { transform: scale(1); }
`;

const rise = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
`;

function FieldPanel({ heroTitle, heroText }) {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        minHeight: { xs: 260, md: "100vh" },
        flex: { md: "1 1 56%" },
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      <Box
        component="img"
        src="/images/story-farm.png"
        alt=""
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 60%",
          animation: `${settle} 1.8s cubic-bezier(.2,.7,.2,1) both`,
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      />
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: {
            xs: `linear-gradient(180deg, rgba(12,29,20,0.35) 0%, ${colors.forest} 100%)`,
            md: `linear-gradient(180deg, rgba(12,29,20,0.15) 0%, rgba(12,29,20,0.25) 45%, rgba(12,29,20,0.92) 100%)`,
          },
        }}
      />

      <Box sx={{ position: "relative", p: { xs: 3, sm: 4, md: 7 }, maxWidth: 640, color: colors.mist }}>
        <Typography
          component="p"
          sx={{
            fontFamily: DISPLAY_FONT,
            fontWeight: 800,
            fontSize: { xs: 34, sm: 44, md: 68 },
            lineHeight: 0.98,
            letterSpacing: "-0.035em",
            whiteSpace: "pre-line",
          }}
        >
          {heroTitle}
        </Typography>
        {heroText && (
          <Typography
            sx={{
              fontFamily: BODY_FONT,
              mt: { xs: 1.5, md: 2.5 },
              fontSize: { xs: 15, md: 18 },
              lineHeight: 1.55,
              color: "rgba(233,241,232,0.82)",
              maxWidth: 460,
              display: { xs: "none", sm: "block" },
            }}
          >
            {heroText}
          </Typography>
        )}
      </Box>
    </Box>
  );
}

function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  heroTitle = "Grow with\nsomeone who\nknows the soil.",
  heroText = "Crop guides, specialist consultations and photo diagnosis for farmers in one place.",
}) {
  return (
    <ThemeProvider theme={darkTheme}>
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          bgcolor: colors.forest,
          color: colors.mist,
          fontFamily: BODY_FONT,
        }}
      >
        <FieldPanel heroTitle={heroTitle} heroText={heroText} />

        <Box
          sx={{
            flex: { md: "1 1 44%" },
            display: "flex",
            flexDirection: "column",
            bgcolor: { md: colors.panel },
            borderLeft: { md: `1px solid ${colors.line}` },
            px: { xs: 3, sm: 6, lg: 9 },
            py: { xs: 3, md: 5 },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
            <Box
              component={Link}
              to="/"
              sx={{ display: "inline-flex", alignItems: "center", gap: 1.2, textDecoration: "none", color: "inherit" }}
            >
              <Box
                component="img"
                src="/images/logo.png"
                alt="AL-HASAD GATE logo"
                sx={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }}
              />
              <Typography sx={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 18, letterSpacing: "-0.01em" }}>
                Al-Hasad Gate
              </Typography>
            </Box>
            <Button
              component={Link}
              to="/"
              startIcon={<ArrowBackIcon />}
              sx={{ color: colors.muted, fontFamily: BODY_FONT, "&:hover": { color: colors.mist } }}
            >
              Website
            </Button>
          </Box>

          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              width: "100%",
              maxWidth: 420,
              mx: "auto",
              py: { xs: 4, md: 6 },
              animation: `${rise} 0.7s 0.25s cubic-bezier(.2,.7,.2,1) both`,
              "@media (prefers-reduced-motion: reduce)": { animation: "none" },
              "& .MuiInputLabel-root": { fontFamily: BODY_FONT, color: colors.muted },
              "& .MuiInputLabel-root.Mui-focused": { color: colors.lime },
              "& .MuiOutlinedInput-root": {
                fontFamily: BODY_FONT,
                borderRadius: "14px",
                bgcolor: colors.field,
                transition: "background-color .2s ease",
                "& fieldset": { borderColor: colors.line },
                "&:hover fieldset": { borderColor: colors.leaf },
                "&.Mui-focused": { bgcolor: "#1B3A28" },
                "&.Mui-focused fieldset": { borderColor: colors.lime, borderWidth: "1.5px" },
              },
              "& .MuiFormHelperText-root": { fontFamily: BODY_FONT },
              "& input:-webkit-autofill, & input:-webkit-autofill:hover, & input:-webkit-autofill:focus, & input:-webkit-autofill:active": {
                WebkitBoxShadow: `0 0 0 1000px ${colors.field} inset`,
                WebkitTextFillColor: colors.mist,
                caretColor: colors.mist,
                transition: "background-color 99999s ease-out 0s",
              },
              "& .Mui-focused input:-webkit-autofill": { WebkitBoxShadow: "0 0 0 1000px #1B3A28 inset" },
              "& button[type=submit]": {
                fontFamily: BODY_FONT,
                fontWeight: 800,
                fontSize: 16,
                borderRadius: "14px",
                bgcolor: colors.lime,
                color: "#183D2A",
                py: 1.6,
                mt: 1,
                "&:hover": { bgcolor: "#E6F98E" },
                "&:focus-visible": { outline: `3px solid ${colors.leaf}`, outlineOffset: 3 },
                "&.Mui-disabled": { bgcolor: "rgba(217,243,106,0.4)", color: "#183D2A" },
              },
              "& a:focus-visible": { outline: `2px solid ${colors.lime}`, outlineOffset: 2, borderRadius: 1 },
              "& .MuiLink-root": { color: colors.lime },
            }}
          >
            <Typography
              component="h1"
              sx={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: { xs: 30, sm: 36 }, letterSpacing: "-0.025em", lineHeight: 1.1 }}
            >
              {title}
            </Typography>
            {subtitle && (
              <Typography sx={{ fontFamily: BODY_FONT, color: colors.muted, mt: 1, mb: 4, lineHeight: 1.55 }}>
                {subtitle}
              </Typography>
            )}
            {!subtitle && <Box sx={{ mb: 3 }} />}

            {children}

            {footer && (
              <Box sx={{ mt: 4, pt: 3, borderTop: `1px solid ${colors.line}`, textAlign: "center", fontFamily: BODY_FONT }}>
                {footer}
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default AuthLayout;
