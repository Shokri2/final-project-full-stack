import { Box, Container } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import CropBrowser from "../../Components/Crops/CropBrowser";
import PageHero from "../../Components/Common/PageHero";
import { darkTheme } from "../../Context/theme";

function CropGuide() {
  return (
    <>
      <PageHero
        image="/images/story-leaves.png"
        overline="CROP GUIDE"
        title="Grow Smarter."
        highlight="Harvest Better."
        subtitle="Discover the right crops for your farm, explore their growing requirements, and follow every stage from planting to harvest."
        actions={[
          { label: "Browse crops", href: "#crops", icon: <ArrowDownwardIcon /> },
          { label: "Ask an agronomist", to: "/register", variant: "outlined" },
        ]}
      />

      <ThemeProvider theme={darkTheme}>
        <Box
          id="crops"
          sx={{
            scrollMarginTop: 80,
            background: "linear-gradient(180deg, #1B3321 0%, #12301F 100%)",
            color: "text.primary",
          }}
        >
          <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
            <CropBrowser detailsPath={(crop) => `/crops/${crop.id}`} />
          </Container>
        </Box>
      </ThemeProvider>
    </>
  );
}

export default CropGuide;
