'use client';

import {
  AppBar,
  Toolbar,
  IconButton,
  Tabs,
  Tab,
  Tooltip,
  Typography,
  Box,
  Button,
} from "@mui/material";

import {
  Menu as MenuIcon,
  AutoFixHigh,
  ChatBubbleOutline,
  AutoAwesome,
  DescriptionOutlined,
  TimerOutlined,
  LightMode,
  DarkMode,
} from "@mui/icons-material";

interface TopBarProps {
  activeFeature: "email" | "ai";
  setActiveFeature: (val: "email" | "ai") => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  isRagEnabled: boolean;
  setIsRagEnabled: (v: boolean) => void;
  isTemporaryChat: boolean;
  toggleTemporaryChat: () => void;
  mode: "light" | "dark" | "system";
  setMode: (m: "light" | "dark" | "system") => void;
}

/** Pill toggle that shows its state with an icon, a label and a fill, not colour alone. */
function ToggleChip({
  active,
  onClick,
  icon,
  label,
  tooltip,
  color,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  tooltip: string;
  color: "secondary" | "warning";
}) {
  return (
    <Tooltip title={tooltip}>
      <Button
        size="small"
        onClick={onClick}
        startIcon={icon}
        aria-pressed={active}
        variant="outlined"
        sx={{
          height: 34,
          minWidth: 0,
          "& .MuiButton-startIcon": { mr: { xs: 0, md: 1 }, ml: { xs: 0, md: -0.5 } },
          color: active ? `${color}.main` : "text.secondary",
          borderColor: active ? `${color}.main` : "divider",
          bgcolor: active ? `${color}.light` : "transparent",
          "&:hover": {
            borderColor: active ? `${color}.main` : "text.secondary",
            bgcolor: active ? `${color}.light` : "action.hover",
          },
        }}
        aria-label={label}
      >
        <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>{label}</Box>
      </Button>
    </Tooltip>
  );
}

export default function TopBar({
  activeFeature,
  setActiveFeature,
  sidebarOpen,
  setSidebarOpen,
  isRagEnabled,
  setIsRagEnabled,
  isTemporaryChat,
  toggleTemporaryChat,
  mode,
  setMode,
}: TopBarProps) {
  const isDark = mode === "dark";

  return (
    <AppBar
      position="static"
      sx={{ bgcolor: "background.default", borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar sx={{ gap: 1.5, minHeight: { xs: 60 } }}>
        <Tooltip title={sidebarOpen ? "Hide chat history" : "Show chat history"}>
          <IconButton
            edge="start"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? "Hide chat history" : "Show chat history"}
          >
            <MenuIcon />
          </IconButton>
        </Tooltip>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mr: 2 }}>
          <AutoAwesome sx={{ color: "primary.main", fontSize: 22 }} />
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 700, letterSpacing: "-0.01em", display: { xs: "none", sm: "block" } }}
          >
            AI Assistant
          </Typography>
        </Box>

        {/* Feature switch: segmented control */}
        <Tabs
          value={activeFeature}
          onChange={(_, value: "email" | "ai") => setActiveFeature(value)}
          sx={{
            minHeight: 38,
            p: 0.5,
            borderRadius: 999,
            bgcolor: "background.paper",
            border: 1,
            borderColor: "divider",
            "& .MuiTabs-indicator": {
              height: "100%",
              borderRadius: 999,
              bgcolor: "background.default",
              boxShadow: "0 1px 3px rgba(11, 13, 20, 0.12)",
              zIndex: 0,
            },
            "& .MuiTab-root": {
              zIndex: 1,
              minHeight: 30,
              py: 0.5,
              px: 2,
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.875rem",
              color: "text.secondary",
              "&.Mui-selected": { color: "text.primary" },
            },
          }}
        >
          <Tab value="ai" icon={<ChatBubbleOutline sx={{ fontSize: 18 }} />} iconPosition="start" label="AI Chat" />
          <Tab value="email" icon={<AutoFixHigh sx={{ fontSize: 18 }} />} iconPosition="start" label="Email Rewriter" />
        </Tabs>

        <Box sx={{ flex: 1 }} />

        {activeFeature === "ai" && (
          <>
            <ToggleChip
              active={isRagEnabled}
              onClick={() => setIsRagEnabled(!isRagEnabled)}
              icon={<DescriptionOutlined />}
              label="Documents"
              tooltip={isRagEnabled ? "Stop answering from your documents" : "Answer from your uploaded documents"}
              color="secondary"
            />
            <ToggleChip
              active={isTemporaryChat}
              onClick={toggleTemporaryChat}
              icon={<TimerOutlined />}
              label="Temporary"
              tooltip={isTemporaryChat ? "Save this chat to history" : "Don't save this chat to history"}
              color="warning"
            />
          </>
        )}

        <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
          <IconButton
            onClick={() => setMode(isDark ? "light" : "dark")}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            sx={{
              ml: 0.5,
              bgcolor: isDark ? "#424242" : "#F59E0B",
              color: isDark ? "#FFFFFF" : "#1A1A1A",
              "&:hover": { bgcolor: isDark ? "#535353" : "#FFB74D" },
            }}
          >
            {isDark ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}
