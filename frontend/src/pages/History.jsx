// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import {
// //   Box,
// //   Container,
// //   Typography,
// //   Card,
// //   CardContent,
// //   Button,
// //   Chip,
// //   IconButton,
// //   Tooltip,
// //   LinearProgress,
// // } from "@mui/material";
// // import {
// //   ArrowBack,
// //   DeleteOutlined,
// //   WarningAmber,
// //   CheckCircleOutlined,
// //   FavoriteBorder,
// // } from "@mui/icons-material";

// // const ACCENT = "#DC2626";

// // export default function History() {
// //   const navigate = useNavigate();
// //   const [history, setHistory] = useState([]);

// //   useEffect(() => {
// //     try {
// //       const stored = JSON.parse(localStorage.getItem("predictionHistory") || "[]");
// //       setHistory(stored.reverse());
// //     } catch {
// //       setHistory([]);
// //     }
// //   }, []);

// //   const deleteEntry = (index) => {
// //     const updated = [...history];
// //     updated.splice(index, 1);
// //     setHistory(updated);
// //     localStorage.setItem("predictionHistory", JSON.stringify([...updated].reverse()));
// //   };

// //   const clearAll = () => {
// //     localStorage.removeItem("predictionHistory");
// //     setHistory([]);
// //   };

// //   const fieldLabels = {
// //     age: "Age",
// //     sex: "Sex",
// //     cp: "Chest pain type",
// //     trestbps: "Resting BP",
// //     chol: "Cholesterol",
// //     fbs: "Fasting blood sugar",
// //     restecg: "Rest ECG",
// //     thalach: "Max heart rate",
// //     exang: "Exercise angina",
// //     oldpeak: "ST depression",
// //     slope: "Slope",
// //     ca: "Major vessels",
// //     thal: "Thalassemia",
// //   };

// //   return (
// //     <Box sx={{ backgroundColor: "#FAFAFA", minHeight: "100vh" }}>
     

// //       <Container maxWidth="lg" sx={{ pt: 4, pb: 8 }}>

// //         {/* Header */}
// //         <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4 }}>
// //           <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
// //             <IconButton onClick={() => navigate("/")} sx={{ border: "1px solid #E5E7EB", borderRadius: 2 }}>
// //               <ArrowBack fontSize="small" />
// //             </IconButton>
// //             <Box>
// //               <Typography variant="h5" fontWeight={700} sx={{ color: "#111827" }}>
// //                 Prediction history
// //               </Typography>
// //               <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
// //                 {history.length} record{history.length !== 1 ? "s" : ""} stored locally on this device
// //               </Typography>
// //             </Box>
// //           </Box>
// //           {history.length > 0 && (
// //             <Button
// //               size="small"
// //               onClick={clearAll}
// //               startIcon={<DeleteOutlined fontSize="small" />}
// //               sx={{ color: "#EF4444", textTransform: "none", fontWeight: 600, border: "1px solid #FECACA", borderRadius: 2, px: 2 }}
// //             >
// //               Clear all
// //             </Button>
// //           )}
// //         </Box>

// //         {history.length === 0 ? (
// //           <Box
// //             sx={{
// //               textAlign: "center",
// //               py: 10,
// //               px: 2,
// //               backgroundColor: "white",
// //               borderRadius: 3,
// //               border: "1px dashed #E5E7EB",
// //             }}
// //           >
// //             <FavoriteBorder sx={{ fontSize: 48, color: "#E5E7EB", mb: 2 }} />
// //             <Typography variant="h6" sx={{ color: "#9CA3AF", mb: 1 }}>No history yet</Typography>
// //             <Typography variant="body2" sx={{ color: "#D1D5DB", mb: 3 }}>
// //               Complete an prediction and your results will appear here.
// //             </Typography>
// //             <Button
// //               variant="contained"
// //               onClick={() => navigate("/predict")}
// //               sx={{
// //                 backgroundColor: ACCENT,
// //                 textTransform: "none",
// //                 fontWeight: 600,
// //                 borderRadius: 2,
// //                 boxShadow: "none",
// //                 "&:hover": { backgroundColor: "#B91C1C", boxShadow: "none" },
// //               }}
// //             >
// //               Start Prediction
// //             </Button>
// //           </Box>
// //         ) : (
// //           <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
// //             {history.map((item, i) => (
// //               <Card
// //                 key={i}
// //                 elevation={0}
// //                 sx={{
// //                   border: `1px solid ${item.prediction === 1 ? "#FECACA" : "#BBF7D0"}`,
// //                   borderLeft: `4px solid ${item.prediction === 1 ? ACCENT : "#16A34A"}`,
// //                   borderRadius: 3,
// //                 }}
// //               >
// //                 <CardContent sx={{ p: 3 }}>
// //                   <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
// //                     <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
// //                       {item.prediction === 1
// //                         ? <WarningAmber sx={{ color: ACCENT, fontSize: 20 }} />
// //                         : <CheckCircleOutlined sx={{ color: "#16A34A", fontSize: 20 }} />
// //                       }
// //                       <Box>
// //                         <Typography variant="body1" fontWeight={700} sx={{ color: "#111827" }}>
// //                           {item.prediction === 1 ? "High risk" : "Low risk"}
// //                         </Typography>
// //                         <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
// //                           {new Date(item.timestamp).toLocaleString("en-IN", {
// //                             day: "numeric", month: "short", year: "numeric",
// //                             hour: "2-digit", minute: "2-digit",
// //                           })}
// //                         </Typography>
// //                       </Box>
// //                     </Box>

// //                     <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
// //                       <Chip
// //                         label={`${(item.probability * 100).toFixed(1)}% confidence`}
// //                         size="small"
// //                         sx={{
// //                           backgroundColor: item.prediction === 1 ? "#FEE2E2" : "#DCFCE7",
// //                           color: item.prediction === 1 ? ACCENT : "#16A34A",
// //                           fontWeight: 700,
// //                           fontSize: 12,
// //                         }}
// //                       />
// //                       <Tooltip title="Delete this record">
// //                         <IconButton size="small" onClick={() => deleteEntry(i)} sx={{ color: "#9CA3AF", "&:hover": { color: "#EF4444" } }}>
// //                           <DeleteOutlined fontSize="small" />
// //                         </IconButton>
// //                       </Tooltip>
// //                     </Box>
// //                   </Box>

// //                   {/* Confidence bar */}
// //                   <Box sx={{ mb: 2 }}>
// //                     <LinearProgress
// //                       variant="determinate"
// //                       value={item.probability * 100}
// //                       sx={{
// //                         height: 6,
// //                         borderRadius: 3,
// //                         backgroundColor: item.prediction === 1 ? "#FEE2E2" : "#DCFCE7",
// //                         "& .MuiLinearProgress-bar": {
// //                           backgroundColor: item.prediction === 1 ? ACCENT : "#16A34A",
// //                           borderRadius: 3,
// //                         },
// //                       }}
// //                     />
// //                   </Box>

// //                   {/* Input summary */}
// //                   {item.formData && (
// //                     <Box
// //                       sx={{
// //                         display: "grid",
// //                         gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
// //                         gap: 1,
// //                         mt: 1,
// //                       }}
// //                     >
// //                       {Object.entries(fieldLabels).map(([key, label]) => (
// //                         <Box key={key} sx={{ backgroundColor: "#F9FAFB", borderRadius: 1.5, px: 1.5, py: 1 }}>
// //                           <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11, display: "block" }}>
// //                             {label}
// //                           </Typography>
// //                           <Typography variant="caption" sx={{ color: "#111827", fontWeight: 600, fontSize: 12 }}>
// //                             {item.formData[key] !== "" && item.formData[key] !== undefined
// //                               ? String(item.formData[key])
// //                               : "—"}
// //                           </Typography>
// //                         </Box>
// //                       ))}
// //                     </Box>
// //                   )}
// //                 </CardContent>
// //               </Card>
// //             ))}
// //           </Box>
// //         )}
// //       </Container>
// //     </Box>
// //   );
// // }



// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Box,
//   Container,
//   Typography,
//   Card,
//   CardContent,
//   Button,
//   Chip,
//   IconButton,
//   Tooltip,
//   LinearProgress,
// } from "@mui/material";
// import {
//   ArrowBack,
//   DeleteOutlined,
//   WarningAmber,
//   CheckCircleOutlined,
//   FavoriteBorder,
//   MonitorHeart,
// } from "@mui/icons-material";

// const ACCENT = "#DC2626";

// export default function History() {
//   const navigate = useNavigate();
//   const [history, setHistory] = useState([]);

//   useEffect(() => {
//     try {
//       const stored = JSON.parse(localStorage.getItem("predictionHistory") || "[]");
//       setHistory(stored.reverse());
//     } catch {
//       setHistory([]);
//     }
//   }, []);

//   const deleteEntry = (index) => {
//     const updated = [...history];
//     updated.splice(index, 1);
//     setHistory(updated);
//     localStorage.setItem("predictionHistory", JSON.stringify([...updated].reverse()));
//   };

//   const clearAll = () => {
//     localStorage.removeItem("predictionHistory");
//     setHistory([]);
//   };

//   const fieldLabels = {
//     age: "Age",
//     sex: "Sex",
//     cp: "Chest pain type",
//     trestbps: "Resting BP",
//     chol: "Cholesterol",
//     fbs: "Fasting blood sugar",
//     restecg: "Rest ECG",
//     thalach: "Max heart rate",
//     exang: "Exercise angina",
//     oldpeak: "ST depression",
//     slope: "Slope",
//     ca: "Major vessels",
//     thal: "Thalassemia",
//   };

//   return (
//     <Box sx={{ backgroundColor: "#FAFAFA", minHeight: "100vh" }}>

//       <Container maxWidth="lg" sx={{ pt: 4, pb: 8 }}>

//         {/* Start Prediction Banner */}
//         <Box
//           sx={{
//             display: "flex", alignItems: "center", justifyContent: "space-between",
//             background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
//             borderRadius: 3, px: 3, py: 2.5, mb: 4,
//             boxShadow: "0 4px 20px rgba(220,38,38,0.25)",
//           }}
//         >
//           <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
//             <MonitorHeart sx={{ color: "white", fontSize: 28 }} />
//             <Box>
//               <Typography fontWeight={700} fontSize={16} sx={{ color: "white" }}>
//                 Ready for a new prediction?
//               </Typography>
//               <Typography fontSize={13} sx={{ color: "rgba(255,255,255,0.75)", mt: 0.3 }}>
//                 Check your cardiovascular risk in under a minute
//               </Typography>
//             </Box>
//           </Box>
//           <Button
//             variant="contained"
//             onClick={() => navigate("/predict")}
//             sx={{
//               backgroundColor: "white", color: ACCENT,
//               fontWeight: 700, fontSize: 14,
//               textTransform: "none", borderRadius: 2,
//               px: 3, py: 1,
//               boxShadow: "none", whiteSpace: "nowrap",
//               "&:hover": { backgroundColor: "#FEE2E2", boxShadow: "none" },
//             }}
//           >
//             Start Prediction
//           </Button>
//         </Box>

//         {/* Header */}
//         <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4 }}>
//           <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//             <IconButton onClick={() => navigate("/")} sx={{ border: "1px solid #E5E7EB", borderRadius: 2 }}>
//               <ArrowBack fontSize="small" />
//             </IconButton>
//             <Box>
//               <Typography variant="h5" fontWeight={700} sx={{ color: "#111827" }}>
//                 Prediction history
//               </Typography>
//               <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
//                 {history.length} record{history.length !== 1 ? "s" : ""} stored locally on this device
//               </Typography>
//             </Box>
//           </Box>
//           {history.length > 0 && (
//             <Button
//               size="small"
//               onClick={clearAll}
//               startIcon={<DeleteOutlined fontSize="small" />}
//               sx={{ color: "#EF4444", textTransform: "none", fontWeight: 600, border: "1px solid #FECACA", borderRadius: 2, px: 2 }}
//             >
//               Clear all
//             </Button>
//           )}
//         </Box>

//         {history.length === 0 ? (
//           <Box
//             sx={{
//               textAlign: "center",
//               py: 10,
//               px: 2,
//               backgroundColor: "white",
//               borderRadius: 3,
//               border: "1px dashed #E5E7EB",
//             }}
//           >
//             <FavoriteBorder sx={{ fontSize: 48, color: "#E5E7EB", mb: 2 }} />
//             <Typography variant="h6" sx={{ color: "#9CA3AF", mb: 1 }}>No history yet</Typography>
//             <Typography variant="body2" sx={{ color: "#D1D5DB", mb: 3 }}>
//               Complete a prediction and your results will appear here.
//             </Typography>
//             <Button
//               variant="contained"
//               onClick={() => navigate("/predict")}
//               sx={{
//                 backgroundColor: ACCENT,
//                 textTransform: "none",
//                 fontWeight: 600,
//                 borderRadius: 2,
//                 boxShadow: "none",
//                 "&:hover": { backgroundColor: "#B91C1C", boxShadow: "none" },
//               }}
//             >
//               Start Prediction
//             </Button>
//           </Box>
//         ) : (
//           <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
//             {history.map((item, i) => (
//               <Card
//                 key={i}
//                 elevation={0}
//                 sx={{
//                   border: `1px solid ${item.prediction === 1 ? "#FECACA" : "#BBF7D0"}`,
//                   borderLeft: `4px solid ${item.prediction === 1 ? ACCENT : "#16A34A"}`,
//                   borderRadius: 3,
//                 }}
//               >
//                 <CardContent sx={{ p: 3 }}>
//                   <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
//                     <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
//                       {item.prediction === 1
//                         ? <WarningAmber sx={{ color: ACCENT, fontSize: 20 }} />
//                         : <CheckCircleOutlined sx={{ color: "#16A34A", fontSize: 20 }} />
//                       }
//                       <Box>
//                         <Typography variant="body1" fontWeight={700} sx={{ color: "#111827" }}>
//                           {item.prediction === 1 ? "High risk" : "Low risk"}
//                         </Typography>
//                         <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
//                           {new Date(item.timestamp).toLocaleString("en-IN", {
//                             day: "numeric", month: "short", year: "numeric",
//                             hour: "2-digit", minute: "2-digit",
//                           })}
//                         </Typography>
//                       </Box>
//                     </Box>

//                     <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                       <Chip
//                         label={`${(item.probability * 100).toFixed(1)}% confidence`}
//                         size="small"
//                         sx={{
//                           backgroundColor: item.prediction === 1 ? "#FEE2E2" : "#DCFCE7",
//                           color: item.prediction === 1 ? ACCENT : "#16A34A",
//                           fontWeight: 700,
//                           fontSize: 12,
//                         }}
//                       />
//                       <Tooltip title="Delete this record">
//                         <IconButton size="small" onClick={() => deleteEntry(i)} sx={{ color: "#9CA3AF", "&:hover": { color: "#EF4444" } }}>
//                           <DeleteOutlined fontSize="small" />
//                         </IconButton>
//                       </Tooltip>
//                     </Box>
//                   </Box>

//                   {/* Confidence bar */}
//                   <Box sx={{ mb: 2 }}>
//                     <LinearProgress
//                       variant="determinate"
//                       value={item.probability * 100}
//                       sx={{
//                         height: 6,
//                         borderRadius: 3,
//                         backgroundColor: item.prediction === 1 ? "#FEE2E2" : "#DCFCE7",
//                         "& .MuiLinearProgress-bar": {
//                           backgroundColor: item.prediction === 1 ? ACCENT : "#16A34A",
//                           borderRadius: 3,
//                         },
//                       }}
//                     />
//                   </Box>

//                   {/* Input summary */}
//                   {item.formData && (
//                     <Box
//                       sx={{
//                         display: "grid",
//                         gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
//                         gap: 1,
//                         mt: 1,
//                       }}
//                     >
//                       {Object.entries(fieldLabels).map(([key, label]) => (
//                         <Box key={key} sx={{ backgroundColor: "#F9FAFB", borderRadius: 1.5, px: 1.5, py: 1 }}>
//                           <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11, display: "block" }}>
//                             {label}
//                           </Typography>
//                           <Typography variant="caption" sx={{ color: "#111827", fontWeight: 600, fontSize: 12 }}>
//                             {item.formData[key] !== "" && item.formData[key] !== undefined
//                               ? String(item.formData[key])
//                               : "—"}
//                           </Typography>
//                         </Box>
//                       ))}
//                     </Box>
//                   )}
//                 </CardContent>
//               </Card>
//             ))}
//           </Box>
//         )}
//       </Container>
//     </Box>
//   );
// }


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
  IconButton,
  Tooltip,
  LinearProgress,
  CircularProgress,
} from "@mui/material";
import {
  ArrowBack,
  DeleteOutlined,
  WarningAmber,
  CheckCircleOutlined,
  FavoriteBorder,
  MonitorHeart,
} from "@mui/icons-material";
import { fetchHistory, deleteHistoryItem, deleteAllHistory } from "../services/api";

const ACCENT = "#DC2626";

export default function History() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const data = await fetchHistory();
      setHistory(data);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 422) {
        navigate("/login");
        return;
      }
      setLoadError("Couldn't load your history. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const deleteEntry = async (id) => {
    const previous = history;
    setHistory(history.filter((item) => item.id !== id));
    try {
      await deleteHistoryItem(id);
    } catch {
      setHistory(previous); // revert on failure
    }
  };

  const clearAll = async () => {
    const previous = history;
    setHistory([]);
    try {
      await deleteAllHistory();
    } catch {
      setHistory(previous); // revert on failure
    }
  };

  const fieldLabels = {
    age: "Age",
    sex: "Sex",
    cp: "Chest pain type",
    trestbps: "Resting BP",
    chol: "Cholesterol",
    fbs: "Fasting blood sugar",
    restecg: "Rest ECG",
    thalach: "Max heart rate",
    exang: "Exercise angina",
    oldpeak: "ST depression",
    slope: "Slope",
    ca: "Major vessels",
    thal: "Thalassemia",
  };

  return (
    <Box sx={{ backgroundColor: "#FAFAFA", minHeight: "100vh" }}>

      <Container maxWidth="lg" sx={{ pt: 4, pb: 8 }}>

        {/* Start Prediction Banner */}
        <Box
          sx={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
            borderRadius: 3, px: 3, py: 2.5, mb: 4,
            boxShadow: "0 4px 20px rgba(220,38,38,0.25)",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <MonitorHeart sx={{ color: "white", fontSize: 28 }} />
            <Box>
              <Typography fontWeight={700} fontSize={16} sx={{ color: "white" }}>
                Ready for a new prediction?
              </Typography>
              <Typography fontSize={13} sx={{ color: "rgba(255,255,255,0.75)", mt: 0.3 }}>
                Check your cardiovascular risk in under a minute
              </Typography>
            </Box>
          </Box>
          <Button
            variant="contained"
            onClick={() => navigate("/predict")}
            sx={{
              backgroundColor: "white", color: ACCENT,
              fontWeight: 700, fontSize: 14,
              textTransform: "none", borderRadius: 2,
              px: 3, py: 1,
              boxShadow: "none", whiteSpace: "nowrap",
              "&:hover": { backgroundColor: "#FEE2E2", boxShadow: "none" },
            }}
          >
            Start Prediction
          </Button>
        </Box>

        {/* Header */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton onClick={() => navigate("/")} sx={{ border: "1px solid #E5E7EB", borderRadius: 2 }}>
              <ArrowBack fontSize="small" />
            </IconButton>
            <Box>
              <Typography variant="h5" fontWeight={700} sx={{ color: "#111827" }}>
                Prediction history
              </Typography>
              <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                {history.length} record{history.length !== 1 ? "s" : ""} saved to your account
              </Typography>
            </Box>
          </Box>
          {history.length > 0 && (
            <Button
              size="small"
              onClick={clearAll}
              startIcon={<DeleteOutlined fontSize="small" />}
              sx={{ color: "#EF4444", textTransform: "none", fontWeight: 600, border: "1px solid #FECACA", borderRadius: 2, px: 2 }}
            >
              Clear all
            </Button>
          )}
        </Box>

        {loading ? (
          <Box sx={{ textAlign: "center", py: 10 }}>
            <CircularProgress sx={{ color: ACCENT }} />
          </Box>
        ) : loadError ? (
          <Box
            sx={{
              textAlign: "center", py: 10, px: 2,
              backgroundColor: "white", borderRadius: 3,
              border: "1px dashed #FECACA",
            }}
          >
            <Typography sx={{ color: ACCENT, mb: 2 }}>{loadError}</Typography>
            <Button
              variant="outlined"
              onClick={loadHistory}
              sx={{ textTransform: "none", borderColor: ACCENT, color: ACCENT, borderRadius: 2 }}
            >
              Retry
            </Button>
          </Box>
        ) : history.length === 0 ? (
          <Box
            sx={{
              textAlign: "center",
              py: 10,
              px: 2,
              backgroundColor: "white",
              borderRadius: 3,
              border: "1px dashed #E5E7EB",
            }}
          >
            <FavoriteBorder sx={{ fontSize: 48, color: "#E5E7EB", mb: 2 }} />
            <Typography variant="h6" sx={{ color: "#9CA3AF", mb: 1 }}>No history yet</Typography>
            <Typography variant="body2" sx={{ color: "#D1D5DB", mb: 3 }}>
              Complete a prediction and your results will appear here.
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate("/predict")}
              sx={{
                backgroundColor: ACCENT,
                textTransform: "none",
                fontWeight: 600,
                borderRadius: 2,
                boxShadow: "none",
                "&:hover": { backgroundColor: "#B91C1C", boxShadow: "none" },
              }}
            >
              Start Prediction
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {history.map((item) => (
              <Card
                key={item.id}
                elevation={0}
                sx={{
                  border: `1px solid ${item.prediction === 1 ? "#FECACA" : "#BBF7D0"}`,
                  borderLeft: `4px solid ${item.prediction === 1 ? ACCENT : "#16A34A"}`,
                  borderRadius: 3,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      {item.prediction === 1
                        ? <WarningAmber sx={{ color: ACCENT, fontSize: 20 }} />
                        : <CheckCircleOutlined sx={{ color: "#16A34A", fontSize: 20 }} />
                      }
                      <Box>
                        <Typography variant="body1" fontWeight={700} sx={{ color: "#111827" }}>
                          {item.prediction === 1 ? "High risk" : "Low risk"}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                          {new Date(item.created_at).toLocaleString("en-IN", {
                            day: "numeric", month: "short", year: "numeric",
                            hour: "2-digit", minute: "2-digit",
                          })}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Chip
                        label={`${(item.probability * 100).toFixed(1)}% confidence`}
                        size="small"
                        sx={{
                          backgroundColor: item.prediction === 1 ? "#FEE2E2" : "#DCFCE7",
                          color: item.prediction === 1 ? ACCENT : "#16A34A",
                          fontWeight: 700,
                          fontSize: 12,
                        }}
                      />
                      <Tooltip title="Delete this record">
                        <IconButton size="small" onClick={() => deleteEntry(item.id)} sx={{ color: "#9CA3AF", "&:hover": { color: "#EF4444" } }}>
                          <DeleteOutlined fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>

                  {/* Confidence bar */}
                  <Box sx={{ mb: 2 }}>
                    <LinearProgress
                      variant="determinate"
                      value={item.probability * 100}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: item.prediction === 1 ? "#FEE2E2" : "#DCFCE7",
                        "& .MuiLinearProgress-bar": {
                          backgroundColor: item.prediction === 1 ? ACCENT : "#16A34A",
                          borderRadius: 3,
                        },
                      }}
                    />
                  </Box>

                  {/* Input summary */}
                  {item.features && (
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
                        gap: 1,
                        mt: 1,
                      }}
                    >
                      {Object.entries(fieldLabels).map(([key, label]) => (
                        <Box key={key} sx={{ backgroundColor: "#F9FAFB", borderRadius: 1.5, px: 1.5, py: 1 }}>
                          <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11, display: "block" }}>
                            {label}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "#111827", fontWeight: 600, fontSize: 12 }}>
                            {item.features[key] !== "" && item.features[key] !== undefined
                              ? String(item.features[key])
                              : "—"}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  )}
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}
