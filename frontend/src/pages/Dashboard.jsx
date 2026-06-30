import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Divider,
  LinearProgress,
} from "@mui/material";
import {
  MonitorHeart,
  Shield,
  Hub,
  TrendingUp,
  WarningAmber,
  CheckCircleOutline,
  ArrowForward,
  InfoOutlined,
} from "@mui/icons-material";

const ACCENT = "#DC2626";
const ACCENT_LIGHT = "#FEF2F2";
const ACCENT_BORDER = "#FECACA";

function StatCard({ label, value, sub, icon }) {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #E5E7EB",
        borderRadius: 3,
        p: 0,
        height: "100%",
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5 }}>
          <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 500, textTransform: "uppercase", letterSpacing: 0.5, fontSize: 11 }}>
            {label}
          </Typography>
          <Box sx={{ color: ACCENT, opacity: 0.8 }}>{icon}</Box>
        </Box>
        <Typography variant="h4" fontWeight={700} sx={{ color: "#111827", lineHeight: 1, mb: 0.5 }}>
          {value}
        </Typography>
        <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 12 }}>
          {sub}
        </Typography>
      </CardContent>
    </Card>
  );
}

function FeatureBar({ label, value, color }) {
  return (
    <Box sx={{ mb: 1.5 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
        <Typography variant="caption" sx={{ color: "#374151", fontSize: 13 }}>{label}</Typography>
        <Typography variant="caption" sx={{ color: "#6B7280", fontSize: 13 }}>{value}%</Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={value}
        sx={{
          height: 6,
          borderRadius: 3,
          backgroundColor: "#F3F4F6",
          "& .MuiLinearProgress-bar": {
            backgroundColor: color || ACCENT,
            borderRadius: 3,
          },
        }}
      />
    </Box>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("predictionHistory") || "[]");
      setHistory(stored);
    } catch {
      setHistory([]);
    }
  }, []);

  const highRiskCount = history.filter((h) => h.prediction === 1).length;
  const lowRiskCount = history.filter((h) => h.prediction === 0).length;
  const avgProb =
    history.length > 0
      ? (history.reduce((acc, h) => acc + h.probability, 0) / history.length * 100).toFixed(1)
      : "—";

  return (
    <Box sx={{ backgroundColor: "#FAFAFA", minHeight: "100vh" }}>
      {/* Disclaimer banner */}
      <Box sx={{ backgroundColor: "#FFFBEB", borderBottom: "1px solid #FDE68A", py: 1, px: 2 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <WarningAmber sx={{ fontSize: 16, color: "#D97706" }} />
            <Typography variant="caption" sx={{ color: "#92400E", fontSize: 12 }}>
              <strong>Educational use only.</strong> This tool does not provide medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional.
            </Typography>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ pt: 5, pb: 8 }}>

        {/* Header */}
        <Box sx={{ mb: 5 }}>
          <Chip
            label="Federated Learning · Differential Privacy"
            size="small"
            sx={{
              backgroundColor: ACCENT_LIGHT,
              color: ACCENT,
              fontWeight: 600,
              fontSize: 11,
              mb: 2,
              border: `1px solid ${ACCENT_BORDER}`,
            }}
          />
          <Typography variant="h3" fontWeight={800} sx={{ color: "#111827", mb: 1, letterSpacing: -0.5 }}>
            CardioRisk Predictor
          </Typography>
          <Typography variant="body1" sx={{ color: "#6B7280", maxWidth: 520 }}>
            Assess cardiovascular disease risk using privacy-preserving machine learning. Your data never leaves your device.
          </Typography>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForward />}
            onClick={() => navigate("/predict")}
            sx={{
              mt: 3,
              backgroundColor: ACCENT,
              borderRadius: 2,
              px: 3,
              py: 1.2,
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "none",
              "&:hover": { backgroundColor: "#B91C1C", boxShadow: "none" },
            }}
          >
            Start assessment
          </Button>
        </Box>

        {/* Stats row */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
            gap: 2,
            mb: 4,
          }}
        >
          <StatCard label="Total assessments" value={history.length || "0"} sub="All time" icon={<MonitorHeart sx={{ fontSize: 18 }} />} />
          <StatCard label="High risk" value={highRiskCount} sub="Flagged cases" icon={<WarningAmber sx={{ fontSize: 18 }} />} />
          <StatCard label="Low risk" value={lowRiskCount} sub="Clear cases" icon={<CheckCircleOutline sx={{ fontSize: 18 }} />} />
          <StatCard label="Avg confidence" value={avgProb === "—" ? "—" : `${avgProb}%`} sub="Model certainty" icon={<TrendingUp sx={{ fontSize: 18 }} />} />
        </Box>

        {/* Two column: model info + recent history */}
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 }}>

          {/* Model info */}
          <Card elevation={0} sx={{ border: "1px solid #E5E7EB", borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={700} sx={{ color: "#111827", mb: 0.5 }}>
                About this model
              </Typography>
              <Typography variant="caption" sx={{ color: "#9CA3AF", display: "block", mb: 2.5 }}>
                UCI Heart Disease Dataset · 13 clinical features
              </Typography>

              <FeatureBar label="Model accuracy" value={87} color={ACCENT} />
              <FeatureBar label="Sensitivity (recall)" value={91} color="#2563EB" />
              <FeatureBar label="Specificity" value={83} color="#059669" />
              <FeatureBar label="AUC-ROC score" value={92} color="#7C3AED" />

              <Divider sx={{ my: 2.5 }} />

              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Hub sx={{ fontSize: 18, color: ACCENT }} />
                  <Box>
                    <Typography variant="body2" fontWeight={600} sx={{ color: "#111827" }}>Federated learning</Typography>
                    <Typography variant="caption" sx={{ color: "#9CA3AF" }}>Model trained across distributed nodes — raw data never centralised</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Shield sx={{ fontSize: 18, color: ACCENT }} />
                  <Box>
                    <Typography variant="body2" fontWeight={600} sx={{ color: "#111827" }}>Differential privacy</Typography>
                    <Typography variant="caption" sx={{ color: "#9CA3AF" }}>Gaussian noise (ε = 1.0) applied during training</Typography>
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Recent history */}
          <Card elevation={0} sx={{ border: "1px solid #E5E7EB", borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5 }}>
                <Typography variant="h6" fontWeight={700} sx={{ color: "#111827" }}>
                  Recent assessments
                </Typography>
                {history.length > 0 && (
                  <Button
                    size="small"
                    onClick={() => navigate("/history")}
                    sx={{ color: ACCENT, textTransform: "none", fontWeight: 600, fontSize: 13 }}
                  >
                    View all
                  </Button>
                )}
              </Box>

              {history.length === 0 ? (
                <Box
                  sx={{
                    textAlign: "center",
                    py: 5,
                    px: 2,
                    backgroundColor: "#F9FAFB",
                    borderRadius: 2,
                    border: "1px dashed #E5E7EB",
                  }}
                >
                  <MonitorHeart sx={{ fontSize: 32, color: "#D1D5DB", mb: 1 }} />
                  <Typography variant="body2" sx={{ color: "#9CA3AF" }}>
                    No assessments yet
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#D1D5DB" }}>
                    Complete your first prediction to see results here
                  </Typography>
                </Box>
              ) : (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  {history.slice(0, 5).map((item, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        p: 1.5,
                        borderRadius: 2,
                        backgroundColor: item.prediction === 1 ? "#FEF2F2" : "#F0FDF4",
                        border: `1px solid ${item.prediction === 1 ? "#FECACA" : "#BBF7D0"}`,
                      }}
                    >
                      <Box>
                        <Typography variant="body2" fontWeight={600} sx={{ color: "#111827", fontSize: 13 }}>
                          {item.prediction === 1 ? "High risk" : "Low risk"}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                          {new Date(item.timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                        </Typography>
                      </Box>
                      <Chip
                        label={`${(item.probability * 100).toFixed(0)}%`}
                        size="small"
                        sx={{
                          backgroundColor: item.prediction === 1 ? "#FEE2E2" : "#DCFCE7",
                          color: item.prediction === 1 ? "#DC2626" : "#16A34A",
                          fontWeight: 700,
                          fontSize: 12,
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>

        </Box>

        {/* Info footer */}
        <Box
          sx={{
            mt: 4,
            p: 2.5,
            backgroundColor: "#F8FAFC",
            borderRadius: 3,
            border: "1px solid #E2E8F0",
            display: "flex",
            gap: 1.5,
            alignItems: "flex-start",
          }}
        >
         
        </Box>

      </Container>
    </Box>
  );
}
