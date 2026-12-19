import { useEffect, useRef, useState } from "react";
import { Box, Typography, Paper, Collapse, ButtonBase, Chip } from "@mui/material";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { Message } from "@/app/types";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import DescriptionOutlined from "@mui/icons-material/DescriptionOutlined";

interface ChatMessagesProps {
  messages: Message[];
  isStreaming?: boolean;
}

export const ChatMessages: React.FC<ChatMessagesProps> = ({
  messages,
  isStreaming = false,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [expandedRefs, setExpandedRefs] = useState<{ [key: string]: boolean }>({});

  // Scroll to bottom when messages change or streaming completes
  useEffect(() => {
    if (!isStreaming && messages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      /*console.log(
        "Scrolling to bottom of messages " + JSON.stringify(messages, null, 2)
      );*/
    }
  }, [messages, isStreaming]);

  const toggleReferences = (messageId: string) => {
    setExpandedRefs((prev) => ({
      ...prev,
      [messageId]: !prev[messageId],
    }));
  };

  if (messages.length === 0) {
    return null;
  }

  const mono = "var(--font-geist-mono), monospace";
  const fmt = (n: number) => n.toLocaleString();

  return (
    <Box sx={{ mb: 3 }}>
      {messages.map((msg) => (
        <Box
          key={msg.id}
          sx={{
            mb: 4,
            display: "flex",
            justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
          }}
        >
          {msg.role === "user" ? (
            <Box
              sx={{
                maxWidth: "80%",
                bgcolor: "primary.light",
                color: "text.primary",
                borderRadius: "16px",
                borderBottomRightRadius: 6,
                px: 2.5,
                py: 1.5,
              }}
            >
              <Typography variant="body1" sx={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                {msg.content}
              </Typography>
            </Box>
          ) : (
            <Box sx={{ width: "100%", minWidth: 0 }}>
              <Box
                sx={{
                  color: "text.primary",
                  "& a": { color: "primary.main", textDecoration: "underline", textUnderlineOffset: 3 },
                  "& table": { borderCollapse: "collapse", mb: 2, display: "block", overflowX: "auto" },
                  "& th, & td": { border: 1, borderColor: "divider", px: 1.5, py: 0.75, textAlign: "left" },
                  "& th": { bgcolor: "background.paper", fontWeight: 600 },
                  "& blockquote": { m: 0, mb: 2, pl: 2, borderLeft: 3, borderColor: "divider", color: "text.secondary" },
                }}
              >
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  rehypePlugins={[rehypeHighlight]}
                  components={{
                    p: ({ ...props }) => (
                      <Typography variant="body1" sx={{ mb: 2 }} {...props} />
                    ),
                    h1: ({ ...props }) => (
                      <Typography variant="h5" component="h2" sx={{ mt: 3, mb: 1.5, fontWeight: 700 }} {...props} />
                    ),
                    h2: ({ ...props }) => (
                      <Typography variant="h6" component="h3" sx={{ mt: 3, mb: 1.5, fontWeight: 600 }} {...props} />
                    ),
                    h3: ({ ...props }) => (
                      <Typography variant="subtitle1" component="h4" sx={{ mt: 2, mb: 1, fontWeight: 600 }} {...props} />
                    ),
                    code: ({ className, children, ...props }: any) => {
                      const inline = !className?.includes("language-");
                      return !inline ? (
                        <Paper
                          sx={{
                            p: 2,
                            mb: 2,
                            overflow: "auto",
                            bgcolor: "background.paper",
                            border: 1,
                            borderColor: "divider",
                            borderRadius: "8px",
                            fontSize: "0.875rem",
                          }}
                        >
                          <code style={{ fontFamily: mono }} className={className} {...props}>
                            {children}
                          </code>
                        </Paper>
                      ) : (
                        <Box
                          component="code"
                          sx={{
                            bgcolor: "background.paper",
                            border: 1,
                            borderColor: "divider",
                            px: 0.75,
                            py: 0.25,
                            borderRadius: "6px",
                            fontFamily: mono,
                            fontSize: "0.875em",
                          }}
                          {...props}
                        >
                          {children}
                        </Box>
                      );
                    },
                    ul: ({ ...props }) => (
                      <Box component="ul" sx={{ mb: 2, pl: 3 }} {...props} />
                    ),
                    ol: ({ ...props }) => (
                      <Box component="ol" sx={{ mb: 2, pl: 3 }} {...props} />
                    ),
                    li: ({ ...props }) => (
                      <Typography component="li" variant="body1" sx={{ mb: 0.5 }} {...props} />
                    ),
                  }}
                >
                  {msg.content}
                </ReactMarkdown>
              </Box>

              {/* Sources from documents */}
              {msg.rag_references && msg.rag_references.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  <ButtonBase
                    onClick={() => toggleReferences(msg.id)}
                    aria-expanded={!!expandedRefs[msg.id]}
                    sx={{
                      gap: 0.75,
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 999,
                      bgcolor: "secondary.light",
                      color: "secondary.main",
                      typography: "body2",
                      fontWeight: 600,
                    }}
                  >
                    <DescriptionOutlined sx={{ fontSize: 18 }} />
                    {msg.rag_references.length} {msg.rag_references.length === 1 ? "source" : "sources"}
                    {expandedRefs[msg.id] ? (
                      <ExpandLessIcon sx={{ fontSize: 18 }} />
                    ) : (
                      <ExpandMoreIcon sx={{ fontSize: 18 }} />
                    )}
                  </ButtonBase>

                  <Collapse in={expandedRefs[msg.id]} timeout="auto">
                    <Box sx={{ mt: 1.5, display: "grid", gap: 1 }}>
                      {msg.rag_references.map((ref, refIndex) => (
                        <Box
                          key={refIndex}
                          sx={{
                            p: 2,
                            borderRadius: "12px",
                            border: 1,
                            borderColor: "divider",
                            borderLeft: 3,
                            borderLeftColor: "secondary.main",
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: 1,
                              mb: 1,
                            }}
                          >
                            <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                              {ref.file_name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: "text.secondary", fontFamily: mono, flexShrink: 0 }}>
                              match {parseFloat(ref.score).toFixed(2)}
                            </Typography>
                          </Box>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "text.secondary",
                              lineHeight: 1.5,
                              whiteSpace: "pre-wrap",
                              wordBreak: "break-word",
                            }}
                          >
                            {ref.content}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Collapse>
                </Box>
              )}

              {/* Usage: tokens and cost */}
              {msg.tokenCounts && (
                <Box sx={{ mt: 1.5, display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  {[
                    {
                      label: `${fmt(msg.tokenCounts.input_tokens)} in`,
                      title: msg.costEstimate && `Input cost $${msg.costEstimate.inputCost.toFixed(6)}`,
                    },
                    {
                      label: `${fmt(msg.tokenCounts.output_tokens)} out`,
                      title: msg.costEstimate && `Output cost $${msg.costEstimate.outputCost.toFixed(6)}`,
                    },
                    ...(msg.costEstimate
                      ? [{
                          label: `$${msg.costEstimate.totalCost.toFixed(4)}`,
                          title: `Total ${fmt(msg.tokenCounts.total_tokens)} tokens, $${msg.costEstimate.totalCost.toFixed(6)}`,
                        }]
                      : []),
                  ].map((item) => (
                    <Chip
                      key={item.label}
                      label={item.label}
                      title={item.title || undefined}
                      size="small"
                      variant="outlined"
                      sx={{
                        height: 22,
                        fontSize: "0.75rem",
                        fontFamily: mono,
                        color: "text.secondary",
                        borderColor: "divider",
                      }}
                    />
                  ))}
                </Box>
              )}
            </Box>
          )}
        </Box>
      ))}
      <div ref={messagesEndRef} />
    </Box>
  );
};
