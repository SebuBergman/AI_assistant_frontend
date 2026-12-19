import React from "react";

import { ArrowUpward } from "@mui/icons-material";
import { Box, IconButton, InputBase, Tooltip } from "@mui/material";

interface MessageInputProps {
  currentInput: string;
  onInputChange: (input: string) => void;
  onSend: () => void;
  loading: boolean;
  isStreaming: boolean;
  placeholder: string;
  /** Controls rendered inside the composer, under the text field. */
  children?: React.ReactNode;
}

export const MessageInput = React.memo(function MessageInput({
  currentInput,
  onInputChange,
  onSend,
  loading,
  isStreaming,
  placeholder,
  children,
}: MessageInputProps) {
  const disabled = loading || isStreaming || !currentInput.trim();

  return (
    <Box
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: "16px",
        bgcolor: "background.default",
        transition: "border-color 150ms ease-out, box-shadow 150ms ease-out",
        "&:focus-within": {
          borderColor: "primary.main",
          boxShadow: (theme) => `0 0 0 3px ${(theme.vars || theme).palette.primary.light}`,
        },
      }}
    >
      <InputBase
        fullWidth
        multiline
        maxRows={8}
        value={currentInput}
        onChange={(e) => onInputChange(e.target.value)}
        placeholder={placeholder}
        inputProps={{ "aria-label": "Message" }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSend();
          }
        }}
        sx={{
          px: 2.5,
          pt: 2,
          pb: 1,
          fontSize: "1rem",
          lineHeight: 1.6,
          "& textarea:focus-visible": { outline: "none" },
        }}
      />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: 1.5,
          pb: 1.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", flex: 1, minWidth: 0 }}>
          {children}
        </Box>
        <Tooltip title="Send (Enter). New line: Shift+Enter">
          <span>
            <IconButton
              onClick={onSend}
              disabled={disabled}
              aria-label="Send"
              sx={{
                width: 40,
                height: 40,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                "&:hover": { bgcolor: "primary.dark" },
                "&.Mui-disabled": { bgcolor: "action.disabledBackground", color: "action.disabled" },
              }}
            >
              <ArrowUpward fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
      </Box>
    </Box>
  );
});
