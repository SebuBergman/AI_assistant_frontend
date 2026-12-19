// components/ToneSelector.tsx
import { Box, MenuItem, Select, Typography } from "@mui/material";
import { KeyboardArrowDown } from "@mui/icons-material";

interface ToneSelectorProps {
  tone: string;
  onToneChange: (tone: string) => void;
  tones: string[];
}

const label = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export const ToneSelector = ({
  tone,
  onToneChange,
  tones,
}: ToneSelectorProps) => {
  return (
    <Select
      size="small"
      value={tone}
      onChange={(e) => onToneChange(e.target.value)}
      inputProps={{ "aria-label": "Tone" }}
      IconComponent={KeyboardArrowDown}
      renderValue={(value) => (
        <Box sx={{ display: "flex", gap: 0.75 }}>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>Tone</Typography>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>{label(value)}</Typography>
        </Box>
      )}
      sx={{
        borderRadius: 999,
        bgcolor: "background.paper",
        "& .MuiOutlinedInput-notchedOutline": { borderColor: "transparent" },
        "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "divider" },
        "& .MuiSelect-select": { py: 0.75, pl: 1.5 },
      }}
    >
      {tones.map((toneOption) => (
        <MenuItem key={toneOption} value={toneOption}>
          {label(toneOption)}
        </MenuItem>
      ))}
    </Select>
  );
};
