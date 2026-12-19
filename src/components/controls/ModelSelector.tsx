import { Select, Box, Typography, ListSubheader, MenuItem } from "@mui/material";
import { KeyboardArrowDown } from "@mui/icons-material";

interface Model {
  id: string;
  name: string;
  description: string;
  pricing: {
    input: string;
    output: string;
  };
}

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
  //deepseekModels: Model[];
  chatgptModels: Model[];
  claudeModels: Model[];
}

// Provider tag colours (brand guidelines: dot only, never a fill)
const PROVIDERS = {
  openai: { label: "OpenAI", color: "#10A37F" },
  anthropic: { label: "Anthropic", color: "#D97757" },
} as const;

/** "$0.003 / 1K tokens" -> "$0.003" */
const perK = (price: string) => price.replace(/\s*\/\s*1K tokens\s*$/i, "");

const Dot = ({ color }: { color: string }) => (
  <Box component="span" sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: color, flexShrink: 0 }} />
);

export const ModelSelector = ({
  selectedModel,
  onModelChange,
  //deepseekModels,
  chatgptModels,
  claudeModels,
}: ModelSelectorProps) => {
  const groups = [
    { provider: PROVIDERS.openai, models: chatgptModels },
    { provider: PROVIDERS.anthropic, models: claudeModels },
  ];
  const all = groups.flatMap((g) => g.models.map((m) => ({ ...m, provider: g.provider })));

  return (
    <Select
      size="small"
      value={selectedModel}
      onChange={(e) => onModelChange(e.target.value)}
      inputProps={{ "aria-label": "Model" }}
      IconComponent={KeyboardArrowDown}
      renderValue={(value) => {
        const model = all.find((m) => m.id === value);
        return (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {model && <Dot color={model.provider.color} />}
            <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
              {model?.name ?? value}
            </Typography>
          </Box>
        );
      }}
      MenuProps={{ PaperProps: { sx: { maxHeight: 440, width: 360 } } }}
      sx={{
        borderRadius: 999,
        bgcolor: "background.paper",
        "& .MuiOutlinedInput-notchedOutline": { borderColor: "transparent" },
        "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "divider" },
        "& .MuiSelect-select": { py: 0.75, pl: 1.5 },
      }}
    >
      {groups.flatMap(({ provider, models }) => [
        <ListSubheader
          key={provider.label}
          sx={{ display: "flex", alignItems: "center", gap: 1, lineHeight: "36px", bgcolor: "background.default" }}
        >
          <Dot color={provider.color} />
          {provider.label}
        </ListSubheader>,
        ...models.map((model) => (
          <MenuItem key={model.id} value={model.id} sx={{ alignItems: "flex-start", py: 1, whiteSpace: "normal" }}>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {model.name}
              </Typography>
              <Typography
                variant="caption"
                component="p"
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.4,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {model.description}
              </Typography>
              <Typography
                variant="caption"
                component="p"
                sx={{ color: "text.secondary", fontFamily: "var(--font-geist-mono), monospace", mt: 0.25 }}
              >
                {perK(model.pricing.input)} in · {perK(model.pricing.output)} out · per 1K tokens
              </Typography>
            </Box>
          </MenuItem>
        )),
      ])}
    </Select>
  );
};
