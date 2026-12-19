import { Button, Tooltip } from "@mui/material";
import { FolderOutlined } from "@mui/icons-material";

interface DocumentsButtonProps {
  uploadedFilesCount: number;
  onOpenDialog: () => void;
}

export const DocumentsButton = ({
  uploadedFilesCount,
  onOpenDialog,
}: DocumentsButtonProps) => {
  const hasFiles = uploadedFilesCount > 0;
  return (
    <Tooltip title="Upload and manage PDFs">
      <Button
        size="small"
        onClick={onOpenDialog}
        startIcon={<FolderOutlined />}
        sx={{
          height: 34,
          color: hasFiles ? "secondary.main" : "text.secondary",
          bgcolor: hasFiles ? "secondary.light" : "background.paper",
          "&:hover": { bgcolor: hasFiles ? "secondary.light" : "action.hover" },
        }}
      >
        {hasFiles ? `${uploadedFilesCount} ${uploadedFilesCount === 1 ? "PDF" : "PDFs"}` : "PDFs"}
      </Button>
    </Tooltip>
  );
};
