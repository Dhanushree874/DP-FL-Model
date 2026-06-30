




// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Box, Container, Typography, Card, CardContent,
//   Button, Chip, LinearProgress,
// } from "@mui/material";
// import {
//   ArrowForward, WarningAmber, TrendingUp,
//   CheckCircleOutlined, QueryStats,
// } from "@mui/icons-material";

// const ACCENT = "#DC2626";

// function StatCard({ label, value, sub, icon, color, delay }) {
//   return (
//     <Card
//       elevation={0}
//       sx={{
//         border: "1px solid #F1F5F9",
//         borderRadius: 3,
//         height: "100%",
//         transition: "all 0.25s",
//         animation: "fadeSlideUp 0.5s ease-out both",
//         animationDelay: delay || "0s",
//         "@keyframes fadeSlideUp": {
//           from: { opacity: 0, transform: "translateY(16px)" },
//           to: { opacity: 1, transform: "translateY(0)" },
//         },
//         "&:hover": {
//           transform: "translateY(-4px)",
//           boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
//           borderColor: color || ACCENT,
//         },
//       }}
//     >
//       <CardContent sx={{ p: 2.5 }}>
//         <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5 }}>
//           <Typography variant="caption" sx={{ color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8, fontSize: 10 }}>
//             {label}
//           </Typography>
//           <Box
//             sx={{
//               width: 32, height: 32, borderRadius: 2,
//               backgroundColor: `${color || ACCENT}15`,
//               display: "flex", alignItems: "center", justifyContent: "center",
//               color: color || ACCENT,
//             }}
//           >
//             {icon}
//           </Box>
//         </Box>
//         <Typography variant="h4" fontWeight={800} sx={{ color: "#111827", lineHeight: 1, mb: 0.5 }}>
//           {value}
//         </Typography>
//         <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 12 }}>{sub}</Typography>
//       </CardContent>
//     </Card>
//   );
// }

// export default function Home() {
//   const navigate = useNavigate();
//   const [history, setHistory] = useState([]);
//   const [counted, setCounted] = useState(false);

//   useEffect(() => {
//     try {
//       const stored = JSON.parse(localStorage.getItem("predictionHistory") || "[]");
//       setHistory(stored);
//     } catch { setHistory([]); }
//     setTimeout(() => setCounted(true), 300);
//   }, []);

//   const highRiskCount = history.filter((h) => h.prediction === 1).length;
//   const lowRiskCount = history.filter((h) => h.prediction === 0).length;
//   const avgProb = history.length > 0
//     ? (history.reduce((acc, h) => acc + h.probability, 0) / history.length * 100).toFixed(1)
//     : "—";

//   return (
//     <Box sx={{ backgroundColor: "#FAFAFA", minHeight: "100vh" }}>

//       {/* Hero */}
//       <Box
//         sx={{
//           background: "linear-gradient(135deg, #FFF5F5 0%, #FFFFFF 60%, #FFF8F8 100%)",
//           pt: { xs: 6, md: 7 }, pb: { xs: 5, md: 7 },
//           position: "relative", overflow: "hidden",
//           borderBottom: "1px solid #F1F5F9",
//         }}
//       >
//         {/* Floating animated blobs */}
//         {[
//           { size: 500, top: "-20%", right: "-10%", color: "rgba(220,38,38,0.06)", dur: "8s" },
//           { size: 300, bottom: "-10%", left: "5%", color: "rgba(220,38,38,0.04)", dur: "10s" },
//           { size: 200, top: "10%", left: "40%", color: "rgba(251,191,36,0.06)", dur: "7s" },
//         ].map((b, i) => (
//           <Box key={i} sx={{
//             position: "absolute",
//             width: b.size, height: b.size, borderRadius: "50%",
//             backgroundColor: b.color, filter: "blur(60px)",
//             top: b.top, bottom: b.bottom, left: b.left, right: b.right,
//             animation: `floatBlob ${b.dur} ease-in-out infinite`,
//             animationDelay: `${i * 1.5}s`,
//             pointerEvents: "none",
//             "@keyframes floatBlob": {
//               "0%,100%": { transform: "translateY(0) scale(1)" },
//               "50%": { transform: "translateY(-20px) scale(1.05)" },
//             },
//           }} />
//         ))}

//         <Container maxWidth="lg" sx={{ position: "relative" }}>
//           <Box
//             sx={{
//               animation: "heroEntrance 0.7s ease-out",
//               "@keyframes heroEntrance": {
//                 from: { opacity: 0, transform: "translateY(24px)" },
//                 to: { opacity: 1, transform: "translateY(0)" },
//               },
//             }}
//           >
//             {/* Heartbeat line decoration */}
//             <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
//               <Box
//                 sx={{
//                   height: 2, width: 48, borderRadius: 1,
//                   background: `linear-gradient(90deg, transparent, ${ACCENT})`,
//                 }}
//               />
//               <Typography
//                 sx={{
//                   color: ACCENT, fontSize: 12, fontWeight: 700,
//                   textTransform: "uppercase", letterSpacing: 2,
//                 }}
//               >
//                 Heart Disease Risk Assessment
//               </Typography>
//             </Box>

//             <Typography
//               variant="h2"
//               fontWeight={800}
//               sx={{
//                 color: "#111827", letterSpacing: -1,
//                 fontSize: { xs: "2rem", md: "3rem" },
//                 lineHeight: 1.15, mb: 2,
//               }}
//             >
//               Know Your
//               <Box
//                 component="span"
//                 sx={{
//                   color: ACCENT,
//                   position: "relative",
//                   "&::after": {
//                     content: '""',
//                     position: "absolute",
//                     bottom: 2, left: 0, right: 0,
//                     height: 3, borderRadius: 2,
//                     background: `linear-gradient(90deg, ${ACCENT}, #F87171)`,
//                     opacity: 0.3,
//                   },
//                 }}
//               > Cardiac Risk
//               </Box>
//             </Typography>

//             <Typography sx={{ color: "#6B7280", fontSize: 16, lineHeight: 1.7, mb: 4, maxWidth: 460 }}>
//               Enter your clinical parameters and get an instant cardiovascular risk assessment powered by privacy-preserving machine learning.
//             </Typography>

//             <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
//               <Button
//                 variant="contained"
//                 size="large"
//                 endIcon={<ArrowForward />}
//                 onClick={() => navigate("/predict")}
//                 sx={{
//                   background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
//                   borderRadius: 2.5, px: 3.5, py: 1.5,
//                   fontWeight: 700, textTransform: "none", fontSize: 15,
//                   boxShadow: "0 6px 24px rgba(220,38,38,0.35)",
//                   transition: "all 0.25s",
//                   "&:hover": {
//                     background: `linear-gradient(135deg, #B91C1C, ${ACCENT})`,
//                     boxShadow: "0 8px 32px rgba(220,38,38,0.5)",
//                     transform: "translateY(-2px)",
//                   },
//                 }}
//               >
//                 Start assessment
//               </Button>
//               <Button
//                 variant="outlined"
//                 size="large"
//                 onClick={() => navigate("/history")}
//                 sx={{
//                   borderColor: "#E5E7EB", color: "#374151",
//                   borderRadius: 2.5, px: 3, py: 1.5,
//                   fontWeight: 600, textTransform: "none", fontSize: 15,
//                   transition: "all 0.25s",
//                   "&:hover": {
//                     borderColor: ACCENT, color: ACCENT,
//                     backgroundColor: "#FEF2F2",
//                     transform: "translateY(-2px)",
//                   },
//                 }}
//               >
//                 View history
//               </Button>
//             </Box>
//           </Box>
//         </Container>
//       </Box>

//       <Container maxWidth="lg" sx={{ pt: 5, pb: 8 }}>

//         {/* Stats */}
//         <Box
//           sx={{
//             display: "grid",
//             gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
//             gap: 2, mb: 4,
//           }}
//         >
//           <StatCard label="Total assessments" value={history.length || "0"} sub="All time" icon={<QueryStats sx={{ fontSize: 16 }} />} delay="0.1s" />
//           <StatCard label="High risk" value={highRiskCount} sub="Flagged cases" icon={<WarningAmber sx={{ fontSize: 16 }} />} color={ACCENT} delay="0.2s" />
//           <StatCard label="Low risk" value={lowRiskCount} sub="Clear cases" icon={<CheckCircleOutlined sx={{ fontSize: 16 }} />} color="#16A34A" delay="0.3s" />
//           <StatCard label="Avg confidence" value={avgProb === "—" ? "—" : `${avgProb}%`} sub="Model certainty" icon={<TrendingUp sx={{ fontSize: 16 }} />} color="#7C3AED" delay="0.4s" />
//         </Box>

//         <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 }}>

//           {/* Model stats */}
//           <Card
//             elevation={0}
//             sx={{
//               border: "1px solid #F1F5F9", borderRadius: 3,
//               animation: "fadeSlideUp 0.6s ease-out 0.3s both",
//               "@keyframes fadeSlideUp": {
//                 from: { opacity: 0, transform: "translateY(16px)" },
//                 to: { opacity: 1, transform: "translateY(0)" },
//               },
//             }}
//           >
//             <CardContent sx={{ p: 3 }}>
//               <Typography variant="h6" fontWeight={700} sx={{ color: "#111827", mb: 0.5 }}>
//                 Model performance
//               </Typography>
//               <Typography variant="caption" sx={{ color: "#9CA3AF", display: "block", mb: 3 }}>
//                 Federated learning across 4 hospital datasets
//               </Typography>

//               {[
//                 { label: "Accuracy", value: 87, color: ACCENT },
//                 { label: "Sensitivity", value: 91, color: "#2563EB" },
//                 { label: "Specificity", value: 83, color: "#059669" },
//                 { label: "AUC-ROC", value: 92, color: "#7C3AED" },
//               ].map(({ label, value, color }, i) => (
//                 <Box key={label} sx={{ mb: 2 }}>
//                   <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.75 }}>
//                     <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500, fontSize: 13 }}>{label}</Typography>
//                     <Typography variant="body2" sx={{ color, fontWeight: 700, fontSize: 13 }}>{value}%</Typography>
//                   </Box>
//                   <LinearProgress
//                     variant="determinate"
//                     value={counted ? value : 0}
//                     sx={{
//                       height: 7, borderRadius: 4,
//                       backgroundColor: "#F3F4F6",
//                       transition: `width 1s ease-out ${i * 0.15}s`,
//                       "& .MuiLinearProgress-bar": {
//                         background: `linear-gradient(90deg, ${color}, ${color}99)`,
//                         borderRadius: 4,
//                         transition: `transform 1.2s ease-out ${i * 0.15}s`,
//                       },
//                     }}
//                   />
//                 </Box>
//               ))}
//             </CardContent>
//           </Card>

//           {/* Recent history */}
//           <Card
//             elevation={0}
//             sx={{
//               border: "1px solid #F1F5F9", borderRadius: 3,
//               animation: "fadeSlideUp 0.6s ease-out 0.45s both",
//             }}
//           >
//             <CardContent sx={{ p: 3 }}>
//               <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5 }}>
//                 <Box>
//                   <Typography variant="h6" fontWeight={700} sx={{ color: "#111827" }}>
//                     Recent assessments
//                   </Typography>
//                   <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
//                     Stored locally on this device
//                   </Typography>
//                 </Box>
//                 {history.length > 0 && (
//                   <Button
//                     size="small" onClick={() => navigate("/history")}
//                     endIcon={<ArrowForward sx={{ fontSize: 14 }} />}
//                     sx={{
//                       color: ACCENT, textTransform: "none",
//                       fontWeight: 600, fontSize: 13,
//                       "&:hover": { backgroundColor: "#FEF2F2" },
//                     }}
//                   >
//                     View all
//                   </Button>
//                 )}
//               </Box>

//               {history.length === 0 ? (
//                 <Box
//                   sx={{
//                     textAlign: "center", py: 5, px: 2,
//                     background: "linear-gradient(135deg, #FFF5F5, #FAFAFA)",
//                     borderRadius: 2.5,
//                     border: "1px dashed #FECACA",
//                   }}
//                 >
//                   <Box
//                     sx={{
//                       fontSize: 36, mb: 1,
//                       animation: "bounce 2s infinite",
//                       "@keyframes bounce": {
//                         "0%,100%": { transform: "translateY(0)" },
//                         "50%": { transform: "translateY(-8px)" },
//                       },
//                     }}
//                   >
//                     📋
//                   </Box>
//                   <Typography variant="body2" fontWeight={600} sx={{ color: "#374151", mb: 0.5 }}>
//                     No assessments yet
//                   </Typography>
//                   <Typography variant="caption" sx={{ color: "#9CA3AF", display: "block", mb: 2 }}>
//                     Complete your first prediction to see results here
//                   </Typography>
//                   <Button
//                     variant="contained" size="small"
//                     onClick={() => navigate("/predict")}
//                     sx={{
//                       background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
//                       textTransform: "none", fontWeight: 600,
//                       borderRadius: 2, boxShadow: "none",
//                       "&:hover": { boxShadow: "0 4px 12px rgba(220,38,38,0.3)" },
//                     }}
//                   >
//                     Start now
//                   </Button>
//                 </Box>
//               ) : (
//                 <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
//                   {[...history].reverse().slice(0, 5).map((item, i) => (
//                     <Box
//                       key={i}
//                       sx={{
//                         display: "flex", alignItems: "center",
//                         justifyContent: "space-between",
//                         p: 1.5, borderRadius: 2,
//                         backgroundColor: item.prediction === 1 ? "#FEF2F2" : "#F0FDF4",
//                         border: `1px solid ${item.prediction === 1 ? "#FECACA" : "#BBF7D0"}`,
//                         transition: "all 0.2s",
//                         animation: `fadeSlideUp 0.4s ease-out ${i * 0.07}s both`,
//                         "&:hover": {
//                           transform: "translateX(4px)",
//                           boxShadow: `0 2px 12px ${item.prediction === 1 ? "rgba(220,38,38,0.1)" : "rgba(22,163,74,0.1)"}`,
//                         },
//                       }}
//                     >
//                       <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
//                         <Box
//                           sx={{
//                             width: 8, height: 8, borderRadius: "50%",
//                             backgroundColor: item.prediction === 1 ? ACCENT : "#16A34A",
//                             flexShrink: 0,
//                             boxShadow: `0 0 6px ${item.prediction === 1 ? "rgba(220,38,38,0.5)" : "rgba(22,163,74,0.5)"}`,
//                           }}
//                         />
//                         <Box>
//                           <Typography variant="body2" fontWeight={600} sx={{ color: "#111827", fontSize: 13 }}>
//                             {item.prediction === 1 ? "High risk" : "Low risk"}
//                           </Typography>
//                           <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
//                             {new Date(item.timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
//                           </Typography>
//                         </Box>
//                       </Box>
//                       <Chip
//                         label={`${(item.probability * 100).toFixed(0)}%`}
//                         size="small"
//                         sx={{
//                           backgroundColor: item.prediction === 1 ? "#FEE2E2" : "#DCFCE7",
//                           color: item.prediction === 1 ? ACCENT : "#16A34A",
//                           fontWeight: 700, fontSize: 12,
//                         }}
//                       />
//                     </Box>
//                   ))}
//                 </Box>
//               )}
//             </CardContent>
//           </Card>

//         </Box>

//         {/* Disclaimer */}
//         <Box
//           sx={{
//             mt: 4, p: 2,
//             backgroundColor: "#FFFBEB",
//             borderRadius: 2.5,
//             border: "1px solid #FDE68A",
//             display: "flex", gap: 1.5, alignItems: "center",
//           }}
//         >
//           <WarningAmber sx={{ fontSize: 16, color: "#D97706", flexShrink: 0 }} />
//           <Typography variant="caption" sx={{ color: "#92400E", fontSize: 12 }}>
//             <strong>Educational use only.</strong> This tool does not provide medical advice or diagnosis. Always consult a qualified healthcare professional.
//           </Typography>
//         </Box>

//       </Container>
//     </Box>
//   );
// }



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Container, Typography, Card, CardContent,
  Button, Chip,
} from "@mui/material";
import {
  ArrowForward, WarningAmber, TrendingUp,
  CheckCircleOutlined, QueryStats, FavoriteBorder,
} from "@mui/icons-material";

const ACCENT = "#DC2626";

function StatCard({ label, value, sub, icon, color, delay }) {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #F1F5F9",
        borderRadius: 3,
        height: "100%",
        transition: "all 0.25s",
        animation: "fadeSlideUp 0.5s ease-out both",
        animationDelay: delay || "0s",
        "@keyframes fadeSlideUp": {
          from: { opacity: 0, transform: "translateY(16px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
          borderColor: color || ACCENT,
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5 }}>
          <Typography variant="caption" sx={{ color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8, fontSize: 10 }}>
            {label}
          </Typography>
          <Box
            sx={{
              width: 32, height: 32, borderRadius: 2,
              backgroundColor: `${color || ACCENT}15`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: color || ACCENT,
            }}
          >
            {icon}
          </Box>
        </Box>
        <Typography variant="h4" fontWeight={800} sx={{ color: "#111827", lineHeight: 1, mb: 0.5 }}>
          {value}
        </Typography>
        <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 12 }}>{sub}</Typography>
      </CardContent>
    </Card>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("predictionHistory") || "[]");
      setHistory(stored);
    } catch { setHistory([]); }
  }, []);

  const highRiskCount = history.filter((h) => h.prediction === 1).length;
  const lowRiskCount = history.filter((h) => h.prediction === 0).length;
  const avgProb = history.length > 0
    ? (history.reduce((acc, h) => acc + h.probability, 0) / history.length * 100).toFixed(1)
    : "—";

  return (
    <Box sx={{ backgroundColor: "#FAFAFA", minHeight: "100vh" }}>

      {/* Hero */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #FFF5F5 0%, #FFFFFF 60%, #FFF8F8 100%)",
          pt: { xs: 6, md: 7 }, pb: { xs: 5, md: 7 },
          position: "relative", overflow: "hidden",
          borderBottom: "1px solid #F1F5F9",
        }}
      >
        {/* Floating animated blobs */}
        {[
          { size: 500, top: "-20%", right: "-10%", color: "rgba(220,38,38,0.06)", dur: "8s" },
          { size: 300, bottom: "-10%", left: "5%", color: "rgba(220,38,38,0.04)", dur: "10s" },
          { size: 200, top: "10%", left: "40%", color: "rgba(251,191,36,0.06)", dur: "7s" },
        ].map((b, i) => (
          <Box key={i} sx={{
            position: "absolute",
            width: b.size, height: b.size, borderRadius: "50%",
            backgroundColor: b.color, filter: "blur(60px)",
            top: b.top, bottom: b.bottom, left: b.left, right: b.right,
            animation: `floatBlob ${b.dur} ease-in-out infinite`,
            animationDelay: `${i * 1.5}s`,
            pointerEvents: "none",
            "@keyframes floatBlob": {
              "0%,100%": { transform: "translateY(0) scale(1)" },
              "50%": { transform: "translateY(-20px) scale(1.05)" },
            },
          }} />
        ))}

        <Container maxWidth="lg" sx={{ position: "relative" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.3fr 1fr" },
              gap: 4,
              alignItems: "center",
              animation: "heroEntrance 0.7s ease-out",
              "@keyframes heroEntrance": {
                from: { opacity: 0, transform: "translateY(24px)" },
                to: { opacity: 1, transform: "translateY(0)" },
              },
            }}
          >
            <Box>
              {/* Heartbeat line decoration */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
                <Box
                  sx={{
                    height: 2, width: 48, borderRadius: 1,
                    background: `linear-gradient(90deg, transparent, ${ACCENT})`,
                  }}
                />
                <Typography
                  sx={{
                    color: ACCENT, fontSize: 12, fontWeight: 700,
                    textTransform: "uppercase", letterSpacing: 2,
                  }}
                >
                  Heart Disease Risk Prediction
                </Typography>
              </Box>

              <Typography
                variant="h2"
                fontWeight={800}
                sx={{
                  color: "#111827", letterSpacing: -1,
                  fontSize: { xs: "2rem", md: "3rem" },
                  lineHeight: 1.15, mb: 2,
                }}
              >
                Know Your
                <Box
                  component="span"
                  sx={{
                    color: ACCENT,
                    position: "relative",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      bottom: 2, left: 0, right: 0,
                      height: 3, borderRadius: 2,
                      background: `linear-gradient(90deg, ${ACCENT}, #F87171)`,
                      opacity: 0.3,
                    },
                  }}
                > Heart Disease Risk
                </Box>
              </Typography>

              

              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  onClick={() => navigate("/predict")}
                  sx={{
                    background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
                    borderRadius: 2.5, px: 3.5, py: 1.5,
                    fontWeight: 700, textTransform: "none", fontSize: 15,
                    boxShadow: "0 6px 24px rgba(220,38,38,0.35)",
                    transition: "all 0.25s",
                    "&:hover": {
                      background: `linear-gradient(135deg, #B91C1C, ${ACCENT})`,
                      boxShadow: "0 8px 32px rgba(220,38,38,0.5)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Start prediction
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate("/history")}
                  sx={{
                    borderColor: "#E5E7EB", color: "#374151",
                    borderRadius: 2.5, px: 3, py: 1.5,
                    fontWeight: 600, textTransform: "none", fontSize: 15,
                    transition: "all 0.25s",
                    "&:hover": {
                      borderColor: ACCENT, color: ACCENT,
                      backgroundColor: "#FEF2F2",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  View history
                </Button>
              </Box>
            </Box>

            {/* Decorative heart illustration card */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                justifyContent: "center", alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: 280, height: 280, borderRadius: "50%",
                  background: "radial-gradient(circle at 30% 30%, #FFFFFF, #FFF1F1)",
                  border: "1px solid #FEE2E2",
                  boxShadow: "0 20px 60px rgba(220,38,38,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  position: "relative",
                  animation: "pulseGlow 3s ease-in-out infinite",
                  "@keyframes pulseGlow": {
                    "0%,100%": { boxShadow: "0 20px 60px rgba(220,38,38,0.15)" },
                    "50%": { boxShadow: "0 20px 80px rgba(220,38,38,0.3)" },
                  },
                }}
              >
                <FavoriteBorder sx={{ fontSize: 110, color: ACCENT, opacity: 0.85 }} />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ pt: 5, pb: 8 }}>

        {/* Stats */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
            gap: 2, mb: 4,
          }}
        >
          <StatCard label="Total predictions" value={history.length || "0"} sub="All time" icon={<QueryStats sx={{ fontSize: 16 }} />} delay="0.1s" />
          <StatCard label="High risk" value={highRiskCount} sub="Flagged cases" icon={<WarningAmber sx={{ fontSize: 16 }} />} color={ACCENT} delay="0.2s" />
          <StatCard label="Low risk" value={lowRiskCount} sub="Clear cases" icon={<CheckCircleOutlined sx={{ fontSize: 16 }} />} color="#16A34A" delay="0.3s" />
          <StatCard label="Avg confidence" value={avgProb === "—" ? "—" : `${avgProb}%`} sub="Model certainty" icon={<TrendingUp sx={{ fontSize: 16 }} />} color="#7C3AED" delay="0.4s" />
        </Box>

        {/* Recent history - full width */}
        <Card
          elevation={0}
          sx={{
            border: "1px solid #F1F5F9", borderRadius: 3,
            animation: "fadeSlideUp 0.6s ease-out 0.3s both",
            "@keyframes fadeSlideUp": {
              from: { opacity: 0, transform: "translateY(16px)" },
              to: { opacity: 1, transform: "translateY(0)" },
            },
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5 }}>
              <Box>
                <Typography variant="h6" fontWeight={700} sx={{ color: "#111827" }}>
                  Recent predictions
                </Typography>
                <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                  Stored locally on this device
                </Typography>
              </Box>
              {history.length > 0 && (
                <Button
                  size="small" onClick={() => navigate("/history")}
                  endIcon={<ArrowForward sx={{ fontSize: 14 }} />}
                  sx={{
                    color: ACCENT, textTransform: "none",
                    fontWeight: 600, fontSize: 13,
                    "&:hover": { backgroundColor: "#FEF2F2" },
                  }}
                >
                  View all
                </Button>
              )}
            </Box>

            {history.length === 0 ? (
              <Box
                sx={{
                  textAlign: "center", py: 5, px: 2,
                  background: "linear-gradient(135deg, #FFF5F5, #FAFAFA)",
                  borderRadius: 2.5,
                  border: "1px dashed #FECACA",
                }}
              >
                <Box
                  sx={{
                    fontSize: 36, mb: 1,
                    animation: "bounce 2s infinite",
                    "@keyframes bounce": {
                      "0%,100%": { transform: "translateY(0)" },
                      "50%": { transform: "translateY(-8px)" },
                    },
                  }}
                >
                  📋
                </Box>
                <Typography variant="body2" fontWeight={600} sx={{ color: "#374151", mb: 0.5 }}>
                  No predictions yet
                </Typography>
                <Typography variant="caption" sx={{ color: "#9CA3AF", display: "block", mb: 2 }}>
                  Complete your first prediction to see results here
                </Typography>
                <Button
                  variant="contained" size="small"
                  onClick={() => navigate("/predict")}
                  sx={{
                    background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
                    textTransform: "none", fontWeight: 600,
                    borderRadius: 2, boxShadow: "none",
                    "&:hover": { boxShadow: "0 4px 12px rgba(220,38,38,0.3)" },
                  }}
                >
                  Start now
                </Button>
              </Box>
            ) : (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 1.5,
                }}
              >
                {[...history].reverse().slice(0, 6).map((item, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex", alignItems: "center",
                      justifyContent: "space-between",
                      p: 1.5, borderRadius: 2,
                      backgroundColor: item.prediction === 1 ? "#FEF2F2" : "#F0FDF4",
                      border: `1px solid ${item.prediction === 1 ? "#FECACA" : "#BBF7D0"}`,
                      transition: "all 0.2s",
                      animation: `fadeSlideUp 0.4s ease-out ${i * 0.07}s both`,
                      "&:hover": {
                        transform: "translateX(4px)",
                        boxShadow: `0 2px 12px ${item.prediction === 1 ? "rgba(220,38,38,0.1)" : "rgba(22,163,74,0.1)"}`,
                      },
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <Box
                        sx={{
                          width: 8, height: 8, borderRadius: "50%",
                          backgroundColor: item.prediction === 1 ? ACCENT : "#16A34A",
                          flexShrink: 0,
                          boxShadow: `0 0 6px ${item.prediction === 1 ? "rgba(220,38,38,0.5)" : "rgba(22,163,74,0.5)"}`,
                        }}
                      />
                      <Box>
                        <Typography variant="body2" fontWeight={600} sx={{ color: "#111827", fontSize: 13 }}>
                          {item.prediction === 1 ? "High risk" : "Low risk"}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                          {new Date(item.timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                        </Typography>
                      </Box>
                    </Box>
                    <Chip
                      label={`${(item.probability * 100).toFixed(0)}%`}
                      size="small"
                      sx={{
                        backgroundColor: item.prediction === 1 ? "#FEE2E2" : "#DCFCE7",
                        color: item.prediction === 1 ? ACCENT : "#16A34A",
                        fontWeight: 700, fontSize: 12,
                      }}
                    />
                  </Box>
                ))}
              </Box>
            )}
          </CardContent>
        </Card>

        {/* Disclaimer */}
        

      </Container>
    </Box>
  );
}