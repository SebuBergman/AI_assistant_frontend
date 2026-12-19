// components/ReasoningBox.tsx
import React from "react";
import { Box, Typography } from "@mui/material";
import { Psychology } from "@mui/icons-material";

interface ReasoningBoxProps {
  reasoning: string;
}

const ReasoningBox: React.FC<ReasoningBoxProps> = ({ reasoning }) => {
  if (!reasoning) return null;

  return (
    <Box
      sx={{
        mb: 3,
        px: 2.5,
        py: 2,
        borderRadius: "12px",
        borderLeft: 3,
        borderColor: "secondary.main",
        bgcolor: "secondary.light",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
        <Psychology sx={{ color: "secondary.main", fontSize: 20 }} />
        <Typography variant="subtitle2" sx={{ color: "secondary.main" }}>
          Reasoning
        </Typography>
      </Box>

      <Typography
        variant="caption"
        component="pre"
        sx={{
          m: 0,
          display: "block",
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "0.8125rem",
          lineHeight: 1.6,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          color: "text.primary",
          maxHeight: 320,
          overflow: "auto",
        }}
      >
        {reasoning}
      </Typography>
    </Box>
  );
};

export default ReasoningBox;
