import { SavedDocument } from "@/app/types";
import { formatFileSize } from "@/utils/formatFileSize";
import { Box, FormControlLabel, MenuItem, Select, Switch, TextField, Typography } from "@mui/material";
import { DescriptionOutlined, KeyboardArrowDown } from "@mui/icons-material";

interface RagControlsProps {
  selectedDocument: string;
  onDocumentChange: (doc: string) => void;
  keyword: string;
  onKeywordChange: (keyword: string) => void;
  useCached: boolean;
  onCacheChange: (cached: boolean) => void;
  uploadedFiles: SavedDocument[];
}

const pill = {
  borderRadius: 999,
  bgcolor: "background.default",
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "divider" },
} as const;

export const RagControls = ({
  selectedDocument,
  onDocumentChange,
  keyword,
  onKeywordChange,
  useCached,
  onCacheChange,
  uploadedFiles,
}: RagControlsProps) => {
  const noFiles = uploadedFiles.length === 0;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        mb: 1.5,
        px: 1.5,
        py: 1,
        flexWrap: "wrap",
        borderRadius: "12px",
        bgcolor: "secondary.light",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "secondary.main" }}>
        <DescriptionOutlined sx={{ fontSize: 18 }} />
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {noFiles ? "Document search" : "Search in"}
        </Typography>
      </Box>

      {noFiles ? (
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          No PDFs yet. Use the PDFs button below to upload one.
        </Typography>
      ) : (
        <>
          <Select
            size="small"
            value={selectedDocument}
            onChange={(e) => onDocumentChange(e.target.value)}
            displayEmpty
            inputProps={{ "aria-label": "Document" }}
            IconComponent={KeyboardArrowDown}
            sx={{ ...pill, minWidth: 200, maxWidth: 320, "& .MuiSelect-select": { py: 0.75, pl: 1.5 } }}
          >
            <MenuItem value="">All documents</MenuItem>
            {uploadedFiles.map((doc) => (
              <MenuItem key={doc.file_id} value={doc.file_name}>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="body2" noWrap>{doc.file_name}</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    {formatFileSize(doc.file_size)} · {new Date(doc.upload_date).toLocaleDateString()}
                  </Typography>
                </Box>
              </MenuItem>
            ))}
          </Select>

          <TextField
            size="small"
            value={keyword}
            onChange={(e) => onKeywordChange(e.target.value)}
            placeholder="Keyword (optional)"
            inputProps={{ "aria-label": "Keyword for hybrid search" }}
            sx={{ minWidth: 180, "& .MuiOutlinedInput-root": { ...pill, py: 0 } }}
          />

          <FormControlLabel
            control={
              <Switch
                checked={useCached}
                onChange={(e) => onCacheChange(e.target.checked)}
                size="small"
                color="secondary"
              />
            }
            label={<Typography variant="body2">Reuse cached answers</Typography>}
            sx={{ ml: 0 }}
          />
        </>
      )}
    </Box>
  );
};
