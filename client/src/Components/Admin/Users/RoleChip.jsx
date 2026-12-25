import { Chip } from "@mui/material";
import { ROLE_LABELS } from "../../../utils/roles";

const roleColors = { admin: "secondary", agronomist: "info", user: "default" };

function RoleChip({ role }) {
  return <Chip size="small" label={ROLE_LABELS[role]} color={roleColors[role]} />;
}

export default RoleChip;
