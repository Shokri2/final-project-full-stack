import { Box, Divider, List, ListItemButton, ListItemIcon, ListItemText, ListSubheader, Tooltip, Typography } from "@mui/material";
import { Link, NavLink } from "react-router-dom";

function Sidebar({ sections, onNavigate, collapsed = false }) {
  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box
        component={Link}
        to="/"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          gap: 1.2,
          px: collapsed ? 0 : 2.5,
          py: 2.2,
          textDecoration: "none",
          color: "inherit",
        }}
      >
        <Box
          component="img"
          src="/images/logo.png"
          alt="AL-HASAD GATE logo"
          sx={{ width: 42, height: 42, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
        />
        {!collapsed && (
          <Box sx={{ whiteSpace: "nowrap" }}>
            <Typography sx={{ fontWeight: 900, lineHeight: 1.1, letterSpacing: 1 }}>AL-HASAD</Typography>
            <Typography sx={{ fontSize: 11, fontWeight: 800, color: "primary.main", letterSpacing: 4 }}>GATE</Typography>
          </Box>
        )}
      </Box>

      <Box
        component="nav"
        aria-label="Dashboard navigation"
        sx={{ flex: 1, overflowY: "auto", overflowX: "hidden", px: collapsed ? 1 : 1.5, pb: 2 }}
      >
        {sections.map((section, index) => (
          <List
            key={section.title}
            dense
            subheader={
              collapsed ? (
                index > 0 ? <Divider sx={{ my: 1, mx: 1 }} /> : null
              ) : (
                <ListSubheader disableSticky sx={{ bgcolor: "transparent", fontWeight: 800, lineHeight: "36px" }}>
                  {section.title}
                </ListSubheader>
              )
            }
          >
            {section.links.map((link) => (
              <Tooltip key={link.to} title={collapsed ? link.label : ""} placement="right" arrow>
                <ListItemButton
                  component={NavLink}
                  to={link.to}
                  end={link.end}
                  onClick={onNavigate}
                  aria-label={collapsed ? link.label : undefined}
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    color: "text.secondary",
                    justifyContent: collapsed ? "center" : "flex-start",
                    px: collapsed ? 0 : 2,
                    minHeight: 40,
                    "&.active": {
                      bgcolor: "action.selected",
                      color: "primary.main",
                      fontWeight: 700,
                      "& .MuiListItemIcon-root": { color: "primary.main" },
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: collapsed ? 0 : 38, justifyContent: "center" }}>{link.icon}</ListItemIcon>
                  {!collapsed && (
                    <ListItemText
                      primary={link.label}
                      slotProps={{ primary: { sx: { fontWeight: "inherit", whiteSpace: "nowrap" } } }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            ))}
          </List>
        ))}
      </Box>
    </Box>
  );
}

export default Sidebar;
