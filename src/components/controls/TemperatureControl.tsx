import { Box, InputBase, Tooltip, Typography } from "@mui/material";

interface TemperatureControlProps {
  temperature: number;
  onTemperatureChange: (temp: number) => void;
}

export const TemperatureControl = ({
  temperature,
  onTemperatureChange,
}: TemperatureControlProps) => {
  return (
    <Tooltip title="Creativity: 0 is focused and repeatable, 2 is the most varied">
      <Box
        component="label"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.75,
          pl: 1.5,
          pr: 0.5,
          height: 34,
          borderRadius: 999,
          bgcolor: "background.paper",
          border: 1,
          borderColor: "transparent",
          "&:hover": { borderColor: "divider" },
          "&:focus-within": { borderColor: "primary.main" },
        }}
      >
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Temperature
        </Typography>
        <InputBase
          type="number"
          value={temperature}
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            if (val >= 0 && val <= 2) onTemperatureChange(val);
          }}
          inputProps={{ min: 0, max: 2, step: 0.1, "aria-label": "Temperature" }}
          sx={{
            width: 56,
            fontSize: "0.875rem",
            fontWeight: 600,
            fontFamily: "var(--font-geist-mono), monospace",
            "& input:focus-visible": { outline: "none" },
          }}
        />
      </Box>
    </Tooltip>
  );
};
