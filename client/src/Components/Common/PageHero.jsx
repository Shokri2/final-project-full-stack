import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

/**
 * Full-width hero with a background photo, used at the top of public pages.
 * Shares the look of AboutHero (photo + dark green overlay) and the
 * overline / highlight / button styles of SmartFarmingHero.
 *
 * actions: [{ label, to, href, icon, variant: "contained" | "outlined" }]
 */
function PageHero({ image, imagePosition = "center", overline, title, highlight, subtitle, actions = [] }) {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        isolation: "isolate",
        color: "#fff",
        bgcolor: "#12301F",
        minHeight: { xs: 420, md: 500 },
        display: "flex",
        alignItems: "center",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundImage: `url("${image}")`,
          backgroundSize: "cover",
          backgroundPosition: imagePosition,
          zIndex: -2,
        },
        "&::after": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `
            linear-gradient(90deg, rgba(18,48,31,0.95) 0%, rgba(18,48,31,0.82) 45%, rgba(18,48,31,0.35) 100%),
            linear-gradient(0deg, #1B3321 0%, transparent 35%)
          `,
          zIndex: -1,
        },
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
        <Box sx={{ maxWidth: 620, textAlign: { xs: "center", md: "left" }, mx: { xs: "auto", md: 0 } }}>
          {overline && (
            <Typography sx={{ color: "#D9F36A", fontWeight: 800, letterSpacing: 4, fontSize: 13 }}>
              {overline}
            </Typography>
          )}
          <Typography
            component="h1"
            sx={{ fontWeight: 900, fontSize: { xs: 36, sm: 44, md: 54 }, lineHeight: 1.1, mt: 1.5 }}
          >
            {title}
            {highlight && (
              <>
                {" "}
                <Box component="span" sx={{ color: "#D9F36A" }}>
                  {highlight}
                </Box>
              </>
            )}
          </Typography>
          {subtitle && (
            <Typography sx={{ mt: 2.5, fontSize: { xs: 16, md: 18 }, lineHeight: 1.8, opacity: 0.9 }}>
              {subtitle}
            </Typography>
          )}
          {actions.length > 0 && (
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ mt: 4, justifyContent: { xs: "center", md: "flex-start" } }}
            >
              {actions.map(({ label, to, href, icon, variant = "contained" }) => {
                const linkProps = to ? { component: Link, to } : { href };
                const contained = variant === "contained";
                return (
                  <Button
                    key={label}
                    {...linkProps}
                    variant={variant}
                    size="large"
                    endIcon={icon}
                    sx={
                      contained
                        ? { bgcolor: "#D9F36A", color: "#183D2A", fontWeight: 800, "&:hover": { bgcolor: "#E8FF91" } }
                        : {
                            color: "#fff",
                            borderColor: "rgba(255,255,255,0.5)",
                            "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,0.06)" },
                          }
                    }
                  >
                    {label}
                  </Button>
                );
              })}
            </Stack>
          )}
        </Box>
      </Container>
    </Box>
  );
}

export default PageHero;
