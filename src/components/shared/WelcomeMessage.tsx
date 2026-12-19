// components/WelcomeMessage.tsx
import React from "react";
import { Box, Typography } from "@mui/material";
import { ChatBubbleOutline, AutoFixHigh } from "@mui/icons-material";

interface WelcomeMessageProps {
  activeFeature: "ai" | "email";
  show: boolean; // whether to render or not
}

const WelcomeMessage: React.FC<WelcomeMessageProps> = ({ activeFeature, show }) => {
  if (!show) return null;

  const isEmail = activeFeature === "email";
  const Icon = isEmail ? AutoFixHigh : ChatBubbleOutline;

  return (
    <Box sx={{ textAlign: "center", pt: { xs: 8, md: 12 }, pb: 6 }}>
      <Box
        sx={{
          width: 64,
          height: 64,
          mx: "auto",
          mb: 3,
          borderRadius: "20px",
          display: "grid",
          placeItems: "center",
          bgcolor: "primary.light",
          color: "primary.main",
        }}
      >
        <Icon sx={{ fontSize: 32 }} />
      </Box>

      <Typography variant="h3" component="h1" sx={{ mb: 1.5, fontSize: { xs: "2.25rem", md: "3rem" } }}>
        {isEmail ? "Email Rewriter" : "AI Chat"}
      </Typography>

      <Typography variant="h6" component="p" sx={{ color: "text.secondary", maxWidth: 600, mx: "auto", textWrap: "balance" }}>
        {isEmail
          ? "Paste your email and pick a tone to get a clearer version"
          : "Ask anything. Pick a model and set how creative the answers are"}
      </Typography>
    </Box>
  );
};

export default WelcomeMessage;
