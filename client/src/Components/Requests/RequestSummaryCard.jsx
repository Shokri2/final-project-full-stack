import { Avatar, Box, Button, Divider, Paper, Stack, Typography } from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutlineOutlined";
import StatusChip from "../Common/StatusChip";
import { formatDateTime } from "../../utils/format";
import { getCropImage } from "../../utils/cropImages";
import { ENDED_WITHOUT_ANSWER } from "./requestOptions";

const END_LABELS = { rejected: "Rejected", cancelled: "Cancelled" };

function Row({ label, children }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {label}
      </Typography>
      <Box sx={{ textAlign: "right", fontWeight: 600, fontSize: 14, wordBreak: "break-word" }}>{children}</Box>
    </Box>
  );
}

function RequestSummaryCard({ request, showFarmer }) {
  return (
    <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: "divider", borderRadius: 3 }}>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 2 }}>
        <Avatar variant="rounded" src={getCropImage(request.crop)} sx={{ width: 52, height: 52 }} />
        <Box>
          <Typography sx={{ fontWeight: 800 }}>{request.crop.name}</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {request.crop.category_name}
          </Typography>
        </Box>
      </Stack>
      <Divider sx={{ mb: 2 }} />
      <Stack spacing={1.25}>
        <Row label="Priority">
          <StatusChip status={request.priority} />
        </Row>
        <Row label="Farm location">{request.farm_location || "—"}</Row>
        <Row label="Field area">{request.field_area_m2 ? `${Number(request.field_area_m2)} m²` : "—"}</Row>
        {showFarmer && <Row label="Farmer">{request.farmer.name}</Row>}
        <Row label="Agronomist">
          {request.agronomist?.name ?? (ENDED_WITHOUT_ANSWER.includes(request.status) ? "—" : "Not assigned yet")}
        </Row>
        <Row label="Submitted">{formatDateTime(request.created_at)}</Row>
        {request.assigned_at && <Row label="Assigned">{formatDateTime(request.assigned_at)}</Row>}
        {request.answered_at && <Row label="Answered">{formatDateTime(request.answered_at)}</Row>}
        {request.closed_at && <Row label={END_LABELS[request.status] ?? "Closed"}>{formatDateTime(request.closed_at)}</Row>}
      </Stack>
      {showFarmer && request.farmer?.email && (
        <Button
          component="a"
          href={`mailto:${request.farmer.email}?subject=${encodeURIComponent(`About your request: ${request.title}`)}`}
          variant="outlined"
          fullWidth
          startIcon={<MailOutlineIcon />}
          sx={{ mt: 2.5, borderRadius: 999 }}
        >
          Email {request.farmer.name?.split(" ")[0] || "the farmer"}
        </Button>
      )}
    </Paper>
  );
}

export default RequestSummaryCard;
