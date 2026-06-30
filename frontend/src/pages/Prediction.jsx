


// import { useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../services/api";
// import {
//   Container,
//   Typography,
//   Card,
//   CardContent,
//   Slider,
//   TextField,
//   MenuItem,
//   Button,
//   Stepper,
//   Step,
//   StepLabel,
//   Box,
//   Alert,
//   CircularProgress,
//   LinearProgress,
//   Skeleton,
//   Chip,
//   Divider,
//   IconButton,
//   Tooltip,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
// } from "@mui/material";
// import {
//   ArrowBack,
//   ArrowForward,
//   WarningAmber,
//   CheckCircleOutlined,
//   InfoOutlined,
//   DownloadOutlined,
//   History,
//   FavoriteBorder,
//   MonitorHeartOutlined,
//   AssignmentOutlined,
//   TipsAndUpdatesOutlined,
//   BarChartOutlined,
//   ExpandMore,
// } from "@mui/icons-material";

// const ACCENT = "#DC2626";
// const ACCENT_LIGHT = "#FEF2F2";
// const ACCENT_BORDER = "#FECACA";

// const FEATURE_IMPORTANCE = [
//   { label: "Chest pain type", key: "cp", weight: 0.21 },
//   { label: "Thalassemia", key: "thal", weight: 0.19 },
//   { label: "Major vessels (ca)", key: "ca", weight: 0.17 },
//   { label: "Max heart rate", key: "thalach", weight: 0.13 },
//   { label: "ST depression", key: "oldpeak", weight: 0.11 },
//   { label: "Exercise angina", key: "exang", weight: 0.09 },
//   { label: "Age", key: "age", weight: 0.06 },
//   { label: "Cholesterol", key: "chol", weight: 0.04 },
// ];

// const FACTOR_ADVICE = {
//   age: "Age can't be changed, but managing other factors becomes more important over time.",
//   chol: "Aim for total cholesterol under 200 mg/dL through diet (less saturated fat), exercise, and medication if prescribed.",
//   trestbps: "Keep resting blood pressure under 120 mmHg with regular exercise, low-sodium diet, and stress management.",
//   exang: "Exercise-induced chest pain should be evaluated by a cardiologist before starting any new exercise program.",
//   oldpeak: "ST depression above 2 may indicate reduced blood flow during exertion — follow up with a stress test.",
//   thalach: "A healthy max heart rate response supports cardiovascular fitness — gradual cardio training can help.",
//   cp: "Chest pain type is a key diagnostic indicator — any recurring chest pain should be discussed with a doctor.",
//   thal: "Thalassemia-related findings should be reviewed with a hematologist or cardiologist.",
//   ca: "Number of major vessels showing blockage via fluoroscopy — higher counts warrant cardiology follow-up.",
// };

// // Why each protective factor is considered "good" — shown on hover
// const PROTECTIVE_REASONS = {
//   trestbps: "Within the normal resting blood pressure range (≤120 mmHg).",
//   chol: "Within the desirable cholesterol range (≤200 mg/dL).",
//   thalach: "Healthy max heart rate response during exertion.",
//   exang: "No chest pain triggered by exercise — a reassuring sign.",
//   oldpeak: "Minimal ST depression — no strong sign of reduced blood flow.",
// };

// const steps = ["Personal", "Clinical", "Diagnostic"];

// export default function Prediction() {
//   const navigate = useNavigate();
//   const resultRef = useRef(null);

//   const [activeStep, setActiveStep] = useState(0);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState(null);

//   const [formData, setFormData] = useState({
//     age: 45,
//     sex: "",
//     trestbps: 120,
//     chol: 200,
//     thalach: 150,
//     oldpeak: 0,
//     cp: "",
//     fbs: "",
//     restecg: "",
//     exang: "",
//     slope: "",
//     ca: "",
//     thal: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     if (errors[name]) setErrors((prev) => ({ ...prev, [name]: false }));
//   };

//   const validateStep1 = () => {
//     const newErrors = {};
//     if (formData.sex === "") newErrors.sex = true;
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const validateStep3 = () => {
//     const fields = ["cp", "fbs", "restecg", "exang", "slope", "ca", "thal"];
//     const newErrors = {};
//     fields.forEach((f) => { if (formData[f] === "") newErrors[f] = true; });
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const nextStep = () => {
//     if (activeStep === 0 && !validateStep1()) return;
//     setErrors({});
//     setActiveStep((prev) => prev + 1);
//   };

//   const prevStep = () => {
//     setErrors({});
//     setActiveStep((prev) => prev - 1);
//   };

//   const saveToHistory = (resultData) => {
//     try {
//       const stored = JSON.parse(localStorage.getItem("predictionHistory") || "[]");
//       stored.push({ ...resultData, formData, timestamp: new Date().toISOString() });
//       localStorage.setItem("predictionHistory", JSON.stringify(stored));
//     } catch { /* silent */ }
//   };

//   const handlePredict = async () => {
//     if (!validateStep3()) return;
//     setLoading(true);
//     setResult(null);

//     try {
//       const features = [
//         Number(formData.age), Number(formData.sex), Number(formData.cp),
//         Number(formData.trestbps), Number(formData.chol), Number(formData.fbs),
//         Number(formData.restecg), Number(formData.thalach), Number(formData.exang),
//         Number(formData.oldpeak), Number(formData.slope), Number(formData.ca),
//         Number(formData.thal),
//       ];
//       console.log("Features Sent:", features);
//       const response = await API.post("/predict", { features });
//       console.log("API Response:", response.data);
//       const data = response.data;
//       setResult(data);
//       saveToHistory(data);
//       setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
//     } catch (error) {
//       console.error(error);
//       setResult({ error: true });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDownloadReport = () => {
//     if (!result) return;
//     const cpLabels = ["Typical angina", "Atypical angina", "Non-anginal pain", "Asymptomatic"];
//     const slopeLabels = ["Upsloping", "Flat", "Downsloping"];
//     const thalLabels = { 1: "Normal", 2: "Fixed defect", 3: "Reversible defect" };
//     const lines = [
//       "CARDIORISK PREDICTOR — ASSESSMENT REPORT",
//       "=========================================",
//       `Date: ${new Date().toLocaleString("en-IN")}`,
//       "",
//       "RESULT",
//       `Prediction: ${result.prediction === 1 ? "High Risk" : "Low Risk"}`,
//       `Confidence: ${(result.probability * 100).toFixed(1)}%`,
//       "",
//       "PATIENT INPUTS",
//       `Age: ${formData.age} years`,
//       `Sex: ${Number(formData.sex) === 1 ? "Male" : "Female"}`,
//       `Resting BP: ${formData.trestbps} mmHg`,
//       `Cholesterol: ${formData.chol} mg/dL`,
//       `Max Heart Rate: ${formData.thalach} bpm`,
//       `ST Depression: ${formData.oldpeak}`,
//       `Chest Pain Type: ${cpLabels[Number(formData.cp)] || "—"}`,
//       `Fasting Blood Sugar: ${Number(formData.fbs) === 0 ? "Below 120 mg/dL" : "Above 120 mg/dL"}`,
//       `Rest ECG: ${["Normal", "ST-T Abnormality", "Left Ventricular Hypertrophy"][Number(formData.restecg)] || "—"}`,
//       `Exercise Angina: ${Number(formData.exang) === 0 ? "No" : "Yes"}`,
//       `Slope: ${slopeLabels[Number(formData.slope)] || "—"}`,
//       `Major Vessels: ${formData.ca}`,
//       `Thalassemia: ${thalLabels[Number(formData.thal)] || "—"}`,
//       "",
//       "DISCLAIMER",
//       "This report is generated by an educational ML demonstration tool.",
//       "It does not constitute medical advice. Consult a qualified healthcare",
//       "professional for any health concerns.",
//     ];
//     const blob = new Blob([lines.join("\n")], { type: "text/plain" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `cardiorisk-report-${Date.now()}.txt`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const probabilityPct = result && !result.error
//     ? parseFloat((result.probability * 100).toFixed(1))
//     : 0;

//   const isBorderline = result && !result.error &&
//     result.probability >= 0.4 && result.probability <= 0.6;

//   const riskFactors = [];
//   if (formData.age > 60) riskFactors.push({ label: `Age ${formData.age} yrs`, key: "age" });
//   if (formData.chol > 240) riskFactors.push({ label: `Cholesterol ${formData.chol} mg/dL`, key: "chol" });
//   if (formData.trestbps > 140) riskFactors.push({ label: `BP ${formData.trestbps} mmHg`, key: "trestbps" });
//   if (Number(formData.exang) === 1) riskFactors.push({ label: "Exercise angina", key: "exang" });
//   if (formData.oldpeak > 2) riskFactors.push({ label: `ST depression ${formData.oldpeak}`, key: "oldpeak" });

//   // protectiveFactors now carry a key too, so we can show a "why" tooltip
//   const protectiveFactors = [];
//   if (formData.trestbps <= 120) protectiveFactors.push({ label: `BP ${formData.trestbps} mmHg`, key: "trestbps" });
//   if (formData.chol <= 200) protectiveFactors.push({ label: `Cholesterol ${formData.chol} mg/dL`, key: "chol" });
//   if (formData.thalach >= 120) protectiveFactors.push({ label: `Heart rate ${formData.thalach} bpm`, key: "thalach" });
//   if (Number(formData.exang) === 0) protectiveFactors.push({ label: "No exercise angina", key: "exang" });
//   if (formData.oldpeak <= 1) protectiveFactors.push({ label: `ST depression ${formData.oldpeak}`, key: "oldpeak" });

//   // One-line takeaway shown at the top of the result card
//   const getTakeaway = () => {
//     if (!result || result.error) return "";
//     if (isBorderline) {
//       return "Your result is inconclusive — a clinical evaluation is recommended to get a clearer picture.";
//     }
//     if (result.prediction === 1) {
//       return "Your inputs show some patterns associated with higher cardiovascular risk — see the factors below.";
//     }
//     return "Your inputs show a healthy overall profile — keep up routine checkups and healthy habits.";
//   };

//   // Section header helper (style only)
//   const SectionHeader = ({ icon, title, subtitle }) => (
//     <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.25, mb: 2 }}>
//       <Box
//         sx={{
//           width: 34, height: 34, borderRadius: 2,
//           backgroundColor: `${ACCENT}12`,
//           display: "flex", alignItems: "center", justifyContent: "center",
//           color: ACCENT, flexShrink: 0,
//         }}
//       >
//         {icon}
//       </Box>
//       <Box>
//         <Typography variant="subtitle1" fontWeight={700} sx={{ color: "#111827", lineHeight: 1.3 }}>
//           {title}
//         </Typography>
//         {subtitle && (
//           <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11.5 }}>
//             {subtitle}
//           </Typography>
//         )}
//       </Box>
//     </Box>
//   );

//   return (
//     <Box sx={{ backgroundColor: "#FAFAFA", minHeight: "100vh" }}>

//       {/* Disclaimer banner */}
      

//       <Container maxWidth="sm" sx={{ pt: 3, pb: 6 }}>

//         {/* Top nav */}
//         <Box
//           sx={{
//             display: "flex", alignItems: "center", justifyContent: "space-between",
//             mb: 3, p: 1.5, pl: 2,
//             backgroundColor: "#FFFFFF",
//             border: "1px solid #F1F5F9",
//             borderRadius: 3,
//           }}
//         >
//           <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
//             <Box
//               sx={{
//                 width: 38, height: 38, borderRadius: 2.5,
//                 background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
//                 display: "flex", alignItems: "center", justifyContent: "center",
//                 color: "#fff", flexShrink: 0,
//               }}
//             >
//               <FavoriteBorder sx={{ fontSize: 18 }} />
//             </Box>
//             <Box>
//               <Typography variant="subtitle1" fontWeight={700} sx={{ color: "#111827", lineHeight: 1.2 }}>
//                 Heart disease prediction
//               </Typography>
//               <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11 }}>
//                 Step {activeStep + 1} of {steps.length} — {steps[activeStep]}
//               </Typography>
//             </Box>
//           </Box>
//           <Box sx={{ display: "flex", gap: 1 }}>
//             <Tooltip title="View history">
//               <IconButton onClick={() => navigate("/history")} size="small" sx={{ border: "1px solid #E5E7EB", borderRadius: 2 }}>
//                 <History fontSize="small" />
//               </IconButton>
//             </Tooltip>
//             <Tooltip title="Back home">
//               <IconButton onClick={() => navigate("/")} size="small" sx={{ border: "1px solid #E5E7EB", borderRadius: 2 }}>
//                 <ArrowBack fontSize="small" />
//               </IconButton>
//             </Tooltip>
//           </Box>
//         </Box>

//         {/* Stepper */}
//         <Box sx={{ mb: 3, px: 1 }}>
//           <Stepper activeStep={activeStep} alternativeLabel>
//             {steps.map((label, index) => (
//               <Step key={label}>
//                 <StepLabel
//                   StepIconProps={{
//                     sx: {
//                       fontSize: 24,
//                       "&.Mui-active": { color: ACCENT },
//                       "&.Mui-completed": { color: ACCENT },
//                       "&.Mui-active .MuiStepIcon-text": { fill: "#fff" },
//                     },
//                   }}
//                 >
//                   <Typography variant="caption" sx={{ fontWeight: activeStep === index ? 700 : 400, fontSize: 11.5, color: activeStep === index ? ACCENT : "#9CA3AF" }}>
//                     {label}
//                   </Typography>
//                 </StepLabel>
//               </Step>
//             ))}
//           </Stepper>
//         </Box>

//         <Card
//           elevation={0}
//           sx={{
//             border: "1px solid #F1F5F9",
//             borderRadius: 4,
//             boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
//             transition: "box-shadow 0.3s",
//           }}
//         >
//           <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>

//             {/* ── STEP 1 ── */}
//             {activeStep === 0 && (
//               <Box>
//                 <SectionHeader
//                   icon={<AssignmentOutlined sx={{ fontSize: 18 }} />}
//                   title="Personal information"
//                   subtitle="Basic patient demographics"
//                 />

//                 <Box
//                   sx={{
//                     mb: 2.5, p: 2,
//                     backgroundColor: "#FAFAFA",
//                     border: "1px solid #F1F5F9",
//                     borderRadius: 3,
//                   }}
//                 >
//                   <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
//                     <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500, fontSize: 13 }}>Age</Typography>
//                     <Chip
//                       label={`${formData.age} yrs`}
//                       size="small"
//                       sx={{ backgroundColor: ACCENT_LIGHT, color: ACCENT, fontWeight: 700, fontSize: 12, height: 22 }}
//                     />
//                   </Box>
//                   <Slider
//                     value={formData.age} min={20} max={80} step={1} valueLabelDisplay="auto"
//                     onChange={(_, v) => setFormData((p) => ({ ...p, age: v }))}
//                     size="small"
//                     sx={{ color: ACCENT, "& .MuiSlider-thumb": { borderColor: ACCENT } }}
//                   />
//                   <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11 }}>Range: 20 – 80 years</Typography>
//                 </Box>

//                 <Box sx={{ mb: 2.5 }}>
//                   <TextField
//                     select fullWidth label="Sex *" name="sex" size="small"
//                     value={formData.sex} onChange={handleChange}
//                     error={!!errors.sex}
//                     helperText={errors.sex ? "Please select a sex." : ""}
//                     sx={{
//                       "& .MuiOutlinedInput-root": { borderRadius: 2 },
//                       "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: ACCENT },
//                       "& .MuiInputLabel-root.Mui-focused": { color: ACCENT },
//                     }}
//                   >
//                     <MenuItem value={1}>Male</MenuItem>
//                     <MenuItem value={0}>Female</MenuItem>
//                   </TextField>
//                 </Box>

//                 {Object.keys(errors).length > 0 && (
//                   <Alert severity="warning" sx={{ mb: 2, borderRadius: 2, py: 0.25 }}>
//                     Please fill in all required fields before continuing.
//                   </Alert>
//                 )}

//                 <Button
//                   variant="contained" fullWidth
//                   endIcon={<ArrowForward />}
//                   onClick={nextStep}
//                   sx={{
//                     background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
//                     borderRadius: 2.5, py: 1.2,
//                     textTransform: "none", fontWeight: 700, fontSize: 14.5,
//                     boxShadow: "0 6px 18px rgba(220,38,38,0.28)",
//                     transition: "all 0.2s",
//                     "&:hover": {
//                       background: `linear-gradient(135deg, #B91C1C, ${ACCENT})`,
//                       boxShadow: "0 8px 24px rgba(220,38,38,0.4)",
//                       transform: "translateY(-1px)",
//                     },
//                   }}
//                 >
//                   Next — Clinical measurements
//                 </Button>
//               </Box>
//             )}

//             {/* ── STEP 2 ── */}
//             {activeStep === 1 && (
//               <Box>
//                 <SectionHeader
//                   icon={<MonitorHeartOutlined sx={{ fontSize: 18 }} />}
//                   title="Clinical measurements"
//                   subtitle="Use sliders to set measured values"
//                 />

//                 {[
//                   { key: "trestbps", label: "Resting blood pressure", unit: "mmHg", min: 90, max: 200, step: 1, hint: "Normal: 90 – 120 mmHg" },
//                   { key: "chol", label: "Cholesterol", unit: "mg/dL", min: 120, max: 400, step: 1, hint: "Desirable: below 200 mg/dL" },
//                   { key: "thalach", label: "Max heart rate", unit: "bpm", min: 70, max: 220, step: 1, hint: "Typical range: 70 – 220 bpm" },
//                   { key: "oldpeak", label: "ST depression (old peak)", unit: "", min: 0, max: 6, step: 0.1, hint: "ST depression relative to rest" },
//                 ].map(({ key, label, unit, min, max, step, hint }) => (
//                   <Box
//                     key={key}
//                     sx={{
//                       mb: 2, p: 2,
//                       backgroundColor: "#FAFAFA",
//                       border: "1px solid #F1F5F9",
//                       borderRadius: 3,
//                       transition: "border-color 0.2s",
//                       "&:hover": { borderColor: ACCENT_BORDER },
//                     }}
//                   >
//                     <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
//                       <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500, fontSize: 13 }}>{label}</Typography>
//                       <Chip
//                         label={`${formData[key]}${unit ? ` ${unit}` : ""}`}
//                         size="small"
//                         sx={{ backgroundColor: ACCENT_LIGHT, color: ACCENT, fontWeight: 700, fontSize: 12, height: 22 }}
//                       />
//                     </Box>
//                     <Slider
//                       value={formData[key]} min={min} max={max} step={step} valueLabelDisplay="auto"
//                       onChange={(_, v) => setFormData((p) => ({ ...p, [key]: v }))}
//                       size="small"
//                       sx={{ color: ACCENT }}
//                     />
//                     <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11 }}>{hint}</Typography>
//                   </Box>
//                 ))}

//                 <Box sx={{ display: "flex", gap: 1.5, mt: 1 }}>
//                   <Button
//                     variant="outlined" fullWidth onClick={prevStep}
//                     startIcon={<ArrowBack />}
//                     sx={{
//                       borderColor: "#E5E7EB", color: "#374151", textTransform: "none",
//                       fontWeight: 600, borderRadius: 2.5, py: 1.2,
//                       "&:hover": { borderColor: "#D1D5DB", backgroundColor: "#F9FAFB" },
//                     }}
//                   >
//                     Back
//                   </Button>
//                   <Button
//                     variant="contained" fullWidth
//                     endIcon={<ArrowForward />}
//                     onClick={nextStep}
//                     sx={{
//                       background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
//                       borderRadius: 2.5, py: 1.2, textTransform: "none", fontWeight: 700, fontSize: 14.5,
//                       boxShadow: "0 6px 18px rgba(220,38,38,0.28)",
//                       transition: "all 0.2s",
//                       "&:hover": {
//                         background: `linear-gradient(135deg, #B91C1C, ${ACCENT})`,
//                         boxShadow: "0 8px 24px rgba(220,38,38,0.4)",
//                         transform: "translateY(-1px)",
//                       },
//                     }}
//                   >
//                     Next — Diagnostic info
//                   </Button>
//                 </Box>
//               </Box>
//             )}

//             {/* ── STEP 3 ── */}
//             {activeStep === 2 && (
//               <Box>
//                 <SectionHeader
//                   icon={<BarChartOutlined sx={{ fontSize: 18 }} />}
//                   title="Diagnostic information"
//                   subtitle="All fields required — tap the info icon for details"
//                 />

//                 {Object.keys(errors).length > 0 && (
//                   <Alert severity="error" sx={{ mb: 2, borderRadius: 2, py: 0.25 }}>
//                     Please fill in all highlighted fields before predicting.
//                   </Alert>
//                 )}

//                 <Box sx={{ display: "flex", flexDirection: "column", gap: 1.75 }}>
//                   {[
//                     {
//                       name: "cp", label: "Chest pain type",
//                       options: [[0,"Typical angina"],[1,"Atypical angina"],[2,"Non-anginal pain"],[3,"Asymptomatic"]],
//                       tooltip: "Type of chest pain experienced. Typical angina = classic exertional chest pain; Atypical angina = chest pain not fitting the classic pattern; Non-anginal pain = pain unlikely related to the heart; Asymptomatic = no chest pain reported.",
//                     },
//                     {
//                       name: "fbs", label: "Fasting blood sugar",
//                       options: [[0,"Below 120 mg/dL"],[1,"Above 120 mg/dL"]],
//                       tooltip: "Blood sugar level measured after at least 8 hours of fasting. Above 120 mg/dL may indicate diabetes or prediabetes, a heart disease risk factor.",
//                     },
//                     {
//                       name: "restecg", label: "Rest ECG",
//                       options: [[0,"Normal"],[1,"ST-T abnormality"],[2,"Left ventricular hypertrophy"]],
//                       tooltip: "Resting electrocardiogram results. Normal = no abnormal findings; ST-T abnormality = changes that may suggest ischemia; Left ventricular hypertrophy = thickening of the heart's main pumping chamber, often linked to high blood pressure.",
//                     },
//                     {
//                       name: "exang", label: "Exercise induced angina",
//                       options: [[0,"No"],[1,"Yes"]],
//                       tooltip: "Whether chest pain (angina) is triggered specifically by physical exertion. 'Yes' suggests the heart muscle may not be getting enough blood during exercise.",
//                     },
//                     {
//                       name: "slope", label: "ST slope",
//                       options: [[0,"Upsloping"],[1,"Flat"],[2,"Downsloping"]],
//                       tooltip: "Slope of the ST segment during peak exercise on an ECG. Upsloping is generally considered less concerning; Flat or Downsloping slopes are more often associated with reduced blood flow to the heart.",
//                     },
//                     {
//                       name: "ca", label: "Major vessels (fluoroscopy)",
//                       options: [[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]],
//                       tooltip: "Number of major coronary blood vessels (0–4) shown to have visible narrowing/blockage on a fluoroscopy/angiogram. Higher numbers generally indicate more significant disease.",
//                     },
//                     {
//                       name: "thal", label: "Thalassemia",
//                       options: [[1,"Normal"],[2,"Fixed defect"],[3,"Reversible defect"]],
//                       tooltip: "Result of a thallium stress test. Normal = normal blood flow; Fixed defect = an area of permanently reduced blood flow (e.g. old damage); Reversible defect = an area with reduced blood flow during stress that improves at rest, suggesting blockage.",
//                     },
//                   ].map(({ name, label, options, tooltip }) => (
//                     <Box key={name}>
//                       <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
//                         <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500, fontSize: 13 }}>{label} *</Typography>
//                         <Tooltip title={tooltip} placement="right">
//                           <InfoOutlined sx={{ fontSize: 14, color: "#D1D5DB", cursor: "help" }} />
//                         </Tooltip>
//                       </Box>
//                       <TextField
//                         select fullWidth name={name}
//                         value={formData[name]} onChange={handleChange}
//                         error={!!errors[name]}
//                         helperText={errors[name] ? "This field is required." : ""}
//                         size="small"
//                         sx={{
//                           "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "#FAFAFA" },
//                           "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
//                             borderColor: errors[name] ? "#EF4444" : ACCENT,
//                           },
//                         }}
//                       >
//                         <MenuItem value="" disabled>
//                           <em style={{ color: "#9CA3AF" }}>Select an option</em>
//                         </MenuItem>
//                         {options.map(([val, lbl]) => (
//                           <MenuItem key={val} value={val}>{lbl}</MenuItem>
//                         ))}
//                       </TextField>
//                     </Box>
//                   ))}
//                 </Box>

//                 <Box sx={{ display: "flex", gap: 1.5, mt: 3 }}>
//                   <Button
//                     variant="outlined" fullWidth onClick={prevStep} disabled={loading}
//                     startIcon={<ArrowBack />}
//                     sx={{
//                       borderColor: "#E5E7EB", color: "#374151", textTransform: "none",
//                       fontWeight: 600, borderRadius: 2.5, py: 1.2,
//                       "&:hover": { borderColor: "#D1D5DB", backgroundColor: "#F9FAFB" },
//                     }}
//                   >
//                     Back
//                   </Button>
//                   <Button
//                     variant="contained" fullWidth
//                     onClick={handlePredict} disabled={loading}
//                     startIcon={loading ? <CircularProgress size={16} color="inherit" /> : null}
//                     sx={{
//                       background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
//                       borderRadius: 2.5, py: 1.2,
//                       textTransform: "none", fontWeight: 700, fontSize: 14.5,
//                       boxShadow: "0 6px 18px rgba(220,38,38,0.28)",
//                       transition: "all 0.2s",
//                       "&:hover": {
//                         background: `linear-gradient(135deg, #B91C1C, ${ACCENT})`,
//                         boxShadow: "0 8px 24px rgba(220,38,38,0.4)",
//                         transform: "translateY(-1px)",
//                       },
//                     }}
//                   >
//                     {loading ? "Predicting…" : "Predict risk"}
//                   </Button>
//                 </Box>
//               </Box>
//             )}

//           </CardContent>
//         </Card>

//         {/* ── LOADING SKELETON ── */}
//         {loading && (
//           <Card elevation={0} sx={{ mt: 2.5, border: "1px solid #F1F5F9", borderRadius: 4, boxShadow: "0 4px 24px rgba(0,0,0,0.04)" }}>
//             <CardContent sx={{ p: 2.5 }}>
//               <Skeleton variant="text" width="40%" height={28} sx={{ mb: 1 }} />
//               <Skeleton variant="text" width="60%" height={18} sx={{ mb: 1.5 }} />
//               <Skeleton variant="rectangular" height={8} sx={{ borderRadius: 2, mb: 1.5 }} />
//               <Box sx={{ display: "flex", gap: 1 }}>
//                 <Skeleton variant="rounded" width={90} height={26} />
//                 <Skeleton variant="rounded" width={110} height={26} />
//                 <Skeleton variant="rounded" width={80} height={26} />
//               </Box>
//             </CardContent>
//           </Card>
//         )}

//         {/* ── RESULT CARD ── */}
//         {result && !loading && (
//           <Box ref={resultRef}>
//             {result.error ? (
//               <Alert severity="error" sx={{ mt: 2.5, borderRadius: 2 }}>
//                 Prediction failed. Please check your connection and try again.
//               </Alert>
//             ) : (
//               <Card
//                 elevation={0}
//                 sx={{
//                   mt: 2.5, borderRadius: 4,
//                   border: `1px solid ${isBorderline ? "#FDE68A" : result.prediction === 1 ? ACCENT_BORDER : "#BBF7D0"}`,
//                   borderLeft: `5px solid ${isBorderline ? "#F59E0B" : result.prediction === 1 ? ACCENT : "#16A34A"}`,
//                   backgroundColor: isBorderline ? "#FFFBEB" : result.prediction === 1 ? ACCENT_LIGHT : "#F0FDF4",
//                   boxShadow: "0 8px 28px rgba(0,0,0,0.06)",
//                   animation: "resultFadeIn 0.5s ease-out",
//                   "@keyframes resultFadeIn": {
//                     from: { opacity: 0, transform: "translateY(12px)" },
//                     to: { opacity: 1, transform: "translateY(0)" },
//                   },
//                 }}
//               >
//                 <CardContent sx={{ p: 2.5 }}>

//                   {/* Result header */}
//                   <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5 }}>
//                     <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
//                       <Box
//                         sx={{
//                           width: 42, height: 42, borderRadius: 2.5,
//                           backgroundColor: "rgba(255,255,255,0.7)",
//                           display: "flex", alignItems: "center", justifyContent: "center",
//                           flexShrink: 0,
//                         }}
//                       >
//                         {isBorderline
//                           ? <WarningAmber sx={{ color: "#F59E0B", fontSize: 24 }} />
//                           : result.prediction === 1
//                             ? <WarningAmber sx={{ color: ACCENT, fontSize: 24 }} />
//                             : <CheckCircleOutlined sx={{ color: "#16A34A", fontSize: 24 }} />
//                         }
//                       </Box>
//                       <Box>
//                         <Typography variant="subtitle1" fontWeight={700} sx={{ color: "#111827" }}>
//                           {isBorderline
//                             ? "Borderline result"
//                             : result.prediction === 1
//                               ? "High risk of heart disease"
//                               : "Low risk of heart disease"}
//                         </Typography>
//                         <Typography variant="caption" sx={{ color: "#6B7280", fontSize: 11.5 }}>
//                           {isBorderline
//                             ? "Result is inconclusive — consult a doctor for proper evaluation"
//                             : result.prediction === 1
//                               ? "Based on your combined diagnostic profile"
//                               : "No major cardiovascular risk pattern detected"}
//                         </Typography>
//                       </Box>
//                     </Box>
//                     <Tooltip title="Download report">
//                       <IconButton
//                         onClick={handleDownloadReport}
//                         size="small"
//                         sx={{
//                           border: "1px solid rgba(0,0,0,0.08)", borderRadius: 2, backgroundColor: "white",
//                           "&:hover": { backgroundColor: "#F9FAFB" },
//                         }}
//                       >
//                         <DownloadOutlined fontSize="small" />
//                       </IconButton>
//                     </Tooltip>
//                   </Box>

//                   {/* One-line takeaway */}
//                   <Box
//                     sx={{
//                       mb: 2, p: 1.5,
//                       backgroundColor: "rgba(255,255,255,0.55)",
//                       borderRadius: 2.5,
//                       borderLeft: `3px solid ${isBorderline ? "#F59E0B" : result.prediction === 1 ? ACCENT : "#16A34A"}`,
//                     }}
//                   >
//                     <Typography variant="body2" sx={{ color: "#374151", fontSize: 13, lineHeight: 1.6 }}>
//                       {getTakeaway()}
//                     </Typography>
//                   </Box>

//                   {/* Risk probability bar */}
//                   <Box
//                     sx={{
//                       mb: 2, p: 1.5,
//                       backgroundColor: "rgba(255,255,255,0.6)",
//                       borderRadius: 2.5,
//                     }}
//                   >
//                     <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.75 }}>
//                       <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
//                         <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 500, fontSize: 11.5 }}>
//                           Risk probability
//                         </Typography>
//                         <Tooltip title="The model's estimated probability that this profile matches a heart-disease-positive pattern. Lower is better.">
//                           <InfoOutlined sx={{ fontSize: 13, color: "#D1D5DB", cursor: "help" }} />
//                         </Tooltip>
//                       </Box>
//                       <Typography variant="caption" sx={{ fontWeight: 800, color: "#111827", fontSize: 13 }}>
//                         {probabilityPct}%
//                       </Typography>
//                     </Box>
//                     <LinearProgress
//                       variant="determinate"
//                       value={probabilityPct}
//                       sx={{
//                         height: 8, borderRadius: 4,
//                         backgroundColor: result.prediction === 1 ? "#FECACA" : "#BBF7D0",
//                         "& .MuiLinearProgress-bar": {
//                           backgroundColor: isBorderline ? "#F59E0B" : result.prediction === 1 ? ACCENT : "#16A34A",
//                           borderRadius: 4,
//                         },
//                       }}
//                     />
//                     <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 10.5, display: "block", mt: 0.5 }}>
//                       A lower percentage indicates a lower estimated likelihood of heart disease.
//                     </Typography>
//                   </Box>

//                   <Divider sx={{ my: 1.5, borderColor: "rgba(0,0,0,0.06)" }} />

//                   {/* Risk / protective factor tags */}
//                   <Box sx={{ mb: 1.5 }}>
//                     <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, display: "block", mb: 1, fontSize: 10.5 }}>
//                       {result.prediction === 1 ? "Risk factors detected" : "Protective factors"}
//                     </Typography>
//                     <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
//                       {result.prediction === 1
//                         ? (riskFactors.length > 0
//                             ? riskFactors.map((f, i) => (
//                                 <Tooltip key={i} title={FACTOR_ADVICE[f.key] || ""}>
//                                   <Chip
//                                     label={f.label} size="small"
//                                     sx={{
//                                       backgroundColor: "#FEE2E2",
//                                       color: "#991B1B",
//                                       fontWeight: 600, fontSize: 11.5, border: "none",
//                                       transition: "all 0.15s",
//                                       "&:hover": { backgroundColor: "#FECACA" },
//                                     }}
//                                   />
//                                 </Tooltip>
//                               ))
//                             : (
//                               <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11.5 }}>
//                                 Risk based on combined feature pattern — no single dominant factor.
//                               </Typography>
//                             ))
//                         : (protectiveFactors.length > 0
//                             ? protectiveFactors.map((f, i) => (
//                                 <Tooltip key={i} title={PROTECTIVE_REASONS[f.key] || "Within a healthy range"}>
//                                   <Chip
//                                     label={f.label} size="small"
//                                     sx={{
//                                       backgroundColor: "#DCFCE7",
//                                       color: "#166534",
//                                       fontWeight: 600, fontSize: 11.5, border: "none",
//                                       transition: "all 0.15s",
//                                       "&:hover": { backgroundColor: "#BBF7D0" },
//                                     }}
//                                   />
//                                 </Tooltip>
//                               ))
//                             : (
//                               <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11.5 }}>
//                                 No specific protective factors detected.
//                               </Typography>
//                             ))
//                       }
//                     </Box>
//                   </Box>

//                   {/* What to control */}
//                   {(result.prediction === 1 || isBorderline) && riskFactors.length > 0 && (
//                     <>
//                       <Divider sx={{ my: 1.5, borderColor: "rgba(0,0,0,0.06)" }} />
//                       <Box sx={{ mb: 1.5 }}>
//                         <Box sx={{ display: "flex", alignItems: "center", gap: 0.6, mb: 1 }}>
//                           <TipsAndUpdatesOutlined sx={{ fontSize: 15, color: "#6B7280" }} />
//                           <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, fontSize: 10.5 }}>
//                             What you can do
//                           </Typography>
//                         </Box>
//                         <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
//                           {riskFactors.map((f, i) => (
//                             <Box
//                               key={i}
//                               sx={{
//                                 display: "flex", alignItems: "flex-start", gap: 1,
//                                 p: 1.25, borderRadius: 2.5,
//                                 backgroundColor: "rgba(255,255,255,0.7)",
//                                 border: "1px solid rgba(0,0,0,0.05)",
//                                 transition: "all 0.15s",
//                                 "&:hover": { backgroundColor: "rgba(255,255,255,0.95)" },
//                               }}
//                             >
//                               <Chip
//                                 label={f.label} size="small"
//                                 sx={{ backgroundColor: "#FEE2E2", color: "#991B1B", fontWeight: 600, fontSize: 11, height: 22, flexShrink: 0 }}
//                               />
//                               <Typography variant="caption" sx={{ color: "#4B5563", fontSize: 12, lineHeight: 1.5 }}>
//                                 {FACTOR_ADVICE[f.key]}
//                               </Typography>
//                             </Box>
//                           ))}
//                         </Box>
//                       </Box>
//                     </>
//                   )}

//                   <Divider sx={{ my: 1.5, borderColor: "rgba(0,0,0,0.06)" }} />

//                   {/* SHAP-style feature importance — collapsed by default */}
//                   <Accordion
//                     elevation={0}
//                     disableGutters
//                     sx={{
//                       backgroundColor: "rgba(255,255,255,0.5)",
//                       borderRadius: 2.5,
//                       border: "1px solid rgba(0,0,0,0.05)",
//                       "&::before": { display: "none" },
//                       "& .MuiAccordionSummary-root": { borderRadius: 2.5, minHeight: 44, px: 1.5 },
//                       "& .MuiAccordionDetails-root": { px: 1.5, pb: 1.5 },
//                     }}
//                   >
//                     <AccordionSummary expandIcon={<ExpandMore sx={{ fontSize: 18 }} />}>
//                       <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
//                         <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, fontSize: 10.5 }}>
//                           Feature importance
//                         </Typography>
//                         <Tooltip title="Shows which clinical features contribute most to the model's prediction. These are model-level weights, not patient-specific SHAP values.">
//                           <InfoOutlined sx={{ fontSize: 14, color: "#D1D5DB", cursor: "help" }} />
//                         </Tooltip>
//                       </Box>
//                     </AccordionSummary>
//                     <AccordionDetails>
                      
//                       {FEATURE_IMPORTANCE.map(({ label, weight }) => (
//                         <Box key={label} sx={{ mb: 1 }}>
//                           <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.25 }}>
//                             <Typography variant="caption" sx={{ color: "#374151", fontSize: 11.5 }}>{label}</Typography>
//                             <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11.5 }}>{(weight * 100).toFixed(0)}%</Typography>
//                           </Box>
//                           <LinearProgress
//                             variant="determinate"
//                             value={weight * 100}
//                             sx={{
//                               height: 5, borderRadius: 3,
//                               backgroundColor: "#F3F4F6",
//                               "& .MuiLinearProgress-bar": {
//                                 backgroundColor: result.prediction === 1 ? "#FCA5A5" : "#86EFAC",
//                                 borderRadius: 3,
//                               },
//                             }}
//                           />
//                         </Box>
//                       ))}
//                     </AccordionDetails>
//                   </Accordion>

                 
//                 </CardContent>
//               </Card>
//             )}
//           </Box>
//         )}

//       </Container>
//     </Box>
//   );
// }


import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Slider,
  TextField,
  MenuItem,
  Button,
  Stepper,
  Step,
  StepLabel,
  Box,
  Alert,
  CircularProgress,
  LinearProgress,
  Skeleton,
  Chip,
  Divider,
  IconButton,
  Tooltip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import {
  ArrowBack,
  ArrowForward,
  WarningAmber,
  CheckCircleOutlined,
  InfoOutlined,
  DownloadOutlined,
  History,
  FavoriteBorder,
  MonitorHeartOutlined,
  AssignmentOutlined,
  TipsAndUpdatesOutlined,
  BarChartOutlined,
  ExpandMore,
} from "@mui/icons-material";

const ACCENT = "#DC2626";
const ACCENT_LIGHT = "#FEF2F2";
const ACCENT_BORDER = "#FECACA";

const FEATURE_IMPORTANCE = [
  { label: "Chest pain type", key: "cp", weight: 0.21 },
  { label: "Thalassemia", key: "thal", weight: 0.19 },
  { label: "Major vessels (ca)", key: "ca", weight: 0.17 },
  { label: "Max heart rate", key: "thalach", weight: 0.13 },
  { label: "ST depression", key: "oldpeak", weight: 0.11 },
  { label: "Exercise angina", key: "exang", weight: 0.09 },
  { label: "Age", key: "age", weight: 0.06 },
  { label: "Cholesterol", key: "chol", weight: 0.04 },
];

const FACTOR_ADVICE = {
  age: "Age can't be changed, but managing other factors becomes more important over time.",
  chol: "Aim for total cholesterol under 200 mg/dL through diet (less saturated fat), exercise, and medication if prescribed.",
  trestbps: "Keep resting blood pressure under 120 mmHg with regular exercise, low-sodium diet, and stress management.",
  exang: "Exercise-induced chest pain should be evaluated by a cardiologist before starting any new exercise program.",
  oldpeak: "ST depression above 2 may indicate reduced blood flow during exertion — follow up with a stress test.",
  thalach: "A healthy max heart rate response supports cardiovascular fitness — gradual cardio training can help.",
  cp: "Chest pain type is a key diagnostic indicator — any recurring chest pain should be discussed with a doctor.",
  thal: "Thalassemia-related findings should be reviewed with a hematologist or cardiologist.",
  ca: "Number of major vessels showing blockage via fluoroscopy — higher counts warrant cardiology follow-up.",
};

// Why each protective factor is considered "good" — shown on hover
const PROTECTIVE_REASONS = {
  trestbps: "Within the normal resting blood pressure range (≤120 mmHg).",
  chol: "Within the desirable cholesterol range (≤200 mg/dL).",
  thalach: "Healthy max heart rate response during exertion.",
  exang: "No chest pain triggered by exercise — a reassuring sign.",
  oldpeak: "Minimal ST depression — no strong sign of reduced blood flow.",
};

const steps = ["Personal", "Clinical", "Diagnostic"];

export default function Prediction() {
  const navigate = useNavigate();
  const resultRef = useRef(null);

  const [activeStep, setActiveStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    age: 45,
    sex: "",
    trestbps: 120,
    chol: 200,
    thalach: 150,
    oldpeak: 0,
    cp: "",
    fbs: "",
    restecg: "",
    exang: "",
    slope: "",
    ca: "",
    thal: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: false }));
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (formData.sex === "") newErrors.sex = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const fields = ["cp", "fbs", "restecg", "exang", "slope", "ca", "thal"];
    const newErrors = {};
    fields.forEach((f) => { if (formData[f] === "") newErrors[f] = true; });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (activeStep === 0 && !validateStep1()) return;
    setErrors({});
    setActiveStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setErrors({});
    setActiveStep((prev) => prev - 1);
  };

  const handlePredict = async () => {
    if (!validateStep3()) return;
    setLoading(true);
    setResult(null);

    try {
      const features = [
        Number(formData.age), Number(formData.sex), Number(formData.cp),
        Number(formData.trestbps), Number(formData.chol), Number(formData.fbs),
        Number(formData.restecg), Number(formData.thalach), Number(formData.exang),
        Number(formData.oldpeak), Number(formData.slope), Number(formData.ca),
        Number(formData.thal),
      ];
      // The backend saves this prediction (13 features + result) to MySQL,
      // tied to the logged-in user via the JWT sent on every request.
      const response = await API.post("/predict", { features });
      const data = response.data;
      setResult(data);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 401 || error.response?.status === 422) {
        navigate("/login");
        return;
      }
      setResult({ error: true });
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReport = () => {
    if (!result) return;
    const cpLabels = ["Typical angina", "Atypical angina", "Non-anginal pain", "Asymptomatic"];
    const slopeLabels = ["Upsloping", "Flat", "Downsloping"];
    const thalLabels = { 1: "Normal", 2: "Fixed defect", 3: "Reversible defect" };
    const lines = [
      "CARDIORISK PREDICTOR — ASSESSMENT REPORT",
      "=========================================",
      `Date: ${new Date().toLocaleString("en-IN")}`,
      "",
      "RESULT",
      `Prediction: ${result.prediction === 1 ? "High Risk" : "Low Risk"}`,
      `Confidence: ${(result.probability * 100).toFixed(1)}%`,
      "",
      "PATIENT INPUTS",
      `Age: ${formData.age} years`,
      `Sex: ${Number(formData.sex) === 1 ? "Male" : "Female"}`,
      `Resting BP: ${formData.trestbps} mmHg`,
      `Cholesterol: ${formData.chol} mg/dL`,
      `Max Heart Rate: ${formData.thalach} bpm`,
      `ST Depression: ${formData.oldpeak}`,
      `Chest Pain Type: ${cpLabels[Number(formData.cp)] || "—"}`,
      `Fasting Blood Sugar: ${Number(formData.fbs) === 0 ? "Below 120 mg/dL" : "Above 120 mg/dL"}`,
      `Rest ECG: ${["Normal", "ST-T Abnormality", "Left Ventricular Hypertrophy"][Number(formData.restecg)] || "—"}`,
      `Exercise Angina: ${Number(formData.exang) === 0 ? "No" : "Yes"}`,
      `Slope: ${slopeLabels[Number(formData.slope)] || "—"}`,
      `Major Vessels: ${formData.ca}`,
      `Thalassemia: ${thalLabels[Number(formData.thal)] || "—"}`,
      "",
      "DISCLAIMER",
      "This report is generated by an educational ML demonstration tool.",
      "It does not constitute medical advice. Consult a qualified healthcare",
      "professional for any health concerns.",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cardiorisk-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const probabilityPct = result && !result.error
    ? parseFloat((result.probability * 100).toFixed(1))
    : 0;

  const isBorderline = result && !result.error &&
    result.probability >= 0.4 && result.probability <= 0.6;

  const riskFactors = [];
  if (formData.age > 60) riskFactors.push({ label: `Age ${formData.age} yrs`, key: "age" });
  if (formData.chol > 240) riskFactors.push({ label: `Cholesterol ${formData.chol} mg/dL`, key: "chol" });
  if (formData.trestbps > 140) riskFactors.push({ label: `BP ${formData.trestbps} mmHg`, key: "trestbps" });
  if (Number(formData.exang) === 1) riskFactors.push({ label: "Exercise angina", key: "exang" });
  if (formData.oldpeak > 2) riskFactors.push({ label: `ST depression ${formData.oldpeak}`, key: "oldpeak" });

  // protectiveFactors now carry a key too, so we can show a "why" tooltip
  const protectiveFactors = [];
  if (formData.trestbps <= 120) protectiveFactors.push({ label: `BP ${formData.trestbps} mmHg`, key: "trestbps" });
  if (formData.chol <= 200) protectiveFactors.push({ label: `Cholesterol ${formData.chol} mg/dL`, key: "chol" });
  if (formData.thalach >= 120) protectiveFactors.push({ label: `Heart rate ${formData.thalach} bpm`, key: "thalach" });
  if (Number(formData.exang) === 0) protectiveFactors.push({ label: "No exercise angina", key: "exang" });
  if (formData.oldpeak <= 1) protectiveFactors.push({ label: `ST depression ${formData.oldpeak}`, key: "oldpeak" });

  // One-line takeaway shown at the top of the result card
  const getTakeaway = () => {
    if (!result || result.error) return "";
    if (isBorderline) {
      return "Your result is inconclusive — a clinical evaluation is recommended to get a clearer picture.";
    }
    if (result.prediction === 1) {
      return "Your inputs show some patterns associated with higher cardiovascular risk — see the factors below.";
    }
    return "Your inputs show a healthy overall profile — keep up routine checkups and healthy habits.";
  };

  // Section header helper (style only)
  const SectionHeader = ({ icon, title, subtitle }) => (
    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.25, mb: 2 }}>
      <Box
        sx={{
          width: 34, height: 34, borderRadius: 2,
          backgroundColor: `${ACCENT}12`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: ACCENT, flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="subtitle1" fontWeight={700} sx={{ color: "#111827", lineHeight: 1.3 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11.5 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
    </Box>
  );

  return (
    <Box sx={{ backgroundColor: "#FAFAFA", minHeight: "100vh" }}>

      {/* Disclaimer banner */}
      

      <Container maxWidth="sm" sx={{ pt: 3, pb: 6 }}>

        {/* Top nav */}
        <Box
          sx={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            mb: 3, p: 1.5, pl: 2,
            backgroundColor: "#FFFFFF",
            border: "1px solid #F1F5F9",
            borderRadius: 3,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box
              sx={{
                width: 38, height: 38, borderRadius: 2.5,
                background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", flexShrink: 0,
              }}
            >
              <FavoriteBorder sx={{ fontSize: 18 }} />
            </Box>
            <Box>
              <Typography variant="subtitle1" fontWeight={700} sx={{ color: "#111827", lineHeight: 1.2 }}>
                Heart disease prediction
              </Typography>
              <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11 }}>
                Step {activeStep + 1} of {steps.length} — {steps[activeStep]}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Tooltip title="View history">
              <IconButton onClick={() => navigate("/history")} size="small" sx={{ border: "1px solid #E5E7EB", borderRadius: 2 }}>
                <History fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Back home">
              <IconButton onClick={() => navigate("/")} size="small" sx={{ border: "1px solid #E5E7EB", borderRadius: 2 }}>
                <ArrowBack fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* Stepper */}
        <Box sx={{ mb: 3, px: 1 }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label, index) => (
              <Step key={label}>
                <StepLabel
                  StepIconProps={{
                    sx: {
                      fontSize: 24,
                      "&.Mui-active": { color: ACCENT },
                      "&.Mui-completed": { color: ACCENT },
                      "&.Mui-active .MuiStepIcon-text": { fill: "#fff" },
                    },
                  }}
                >
                  <Typography variant="caption" sx={{ fontWeight: activeStep === index ? 700 : 400, fontSize: 11.5, color: activeStep === index ? ACCENT : "#9CA3AF" }}>
                    {label}
                  </Typography>
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        <Card
          elevation={0}
          sx={{
            border: "1px solid #F1F5F9",
            borderRadius: 4,
            boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
            transition: "box-shadow 0.3s",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>

            {/* ── STEP 1 ── */}
            {activeStep === 0 && (
              <Box>
                <SectionHeader
                  icon={<AssignmentOutlined sx={{ fontSize: 18 }} />}
                  title="Personal information"
                  subtitle="Basic patient demographics"
                />

                <Box
                  sx={{
                    mb: 2.5, p: 2,
                    backgroundColor: "#FAFAFA",
                    border: "1px solid #F1F5F9",
                    borderRadius: 3,
                  }}
                >
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                    <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500, fontSize: 13 }}>Age</Typography>
                    <Chip
                      label={`${formData.age} yrs`}
                      size="small"
                      sx={{ backgroundColor: ACCENT_LIGHT, color: ACCENT, fontWeight: 700, fontSize: 12, height: 22 }}
                    />
                  </Box>
                  <Slider
                    value={formData.age} min={20} max={80} step={1} valueLabelDisplay="auto"
                    onChange={(_, v) => setFormData((p) => ({ ...p, age: v }))}
                    size="small"
                    sx={{ color: ACCENT, "& .MuiSlider-thumb": { borderColor: ACCENT } }}
                  />
                  <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11 }}>Range: 20 – 80 years</Typography>
                </Box>

                <Box sx={{ mb: 2.5 }}>
                  <TextField
                    select fullWidth label="Sex *" name="sex" size="small"
                    value={formData.sex} onChange={handleChange}
                    error={!!errors.sex}
                    helperText={errors.sex ? "Please select a sex." : ""}
                    sx={{
                      "& .MuiOutlinedInput-root": { borderRadius: 2 },
                      "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: ACCENT },
                      "& .MuiInputLabel-root.Mui-focused": { color: ACCENT },
                    }}
                  >
                    <MenuItem value={1}>Male</MenuItem>
                    <MenuItem value={0}>Female</MenuItem>
                  </TextField>
                </Box>

                {Object.keys(errors).length > 0 && (
                  <Alert severity="warning" sx={{ mb: 2, borderRadius: 2, py: 0.25 }}>
                    Please fill in all required fields before continuing.
                  </Alert>
                )}

                <Button
                  variant="contained" fullWidth
                  endIcon={<ArrowForward />}
                  onClick={nextStep}
                  sx={{
                    background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
                    borderRadius: 2.5, py: 1.2,
                    textTransform: "none", fontWeight: 700, fontSize: 14.5,
                    boxShadow: "0 6px 18px rgba(220,38,38,0.28)",
                    transition: "all 0.2s",
                    "&:hover": {
                      background: `linear-gradient(135deg, #B91C1C, ${ACCENT})`,
                      boxShadow: "0 8px 24px rgba(220,38,38,0.4)",
                      transform: "translateY(-1px)",
                    },
                  }}
                >
                  Next — Clinical measurements
                </Button>
              </Box>
            )}

            {/* ── STEP 2 ── */}
            {activeStep === 1 && (
              <Box>
                <SectionHeader
                  icon={<MonitorHeartOutlined sx={{ fontSize: 18 }} />}
                  title="Clinical measurements"
                  subtitle="Use sliders to set measured values"
                />

                {[
                  { key: "trestbps", label: "Resting blood pressure", unit: "mmHg", min: 90, max: 200, step: 1, hint: "Normal: 90 – 120 mmHg" },
                  { key: "chol", label: "Cholesterol", unit: "mg/dL", min: 120, max: 400, step: 1, hint: "Desirable: below 200 mg/dL" },
                  { key: "thalach", label: "Max heart rate", unit: "bpm", min: 70, max: 220, step: 1, hint: "Typical range: 70 – 220 bpm" },
                  { key: "oldpeak", label: "ST depression (old peak)", unit: "", min: 0, max: 6, step: 0.1, hint: "ST depression relative to rest" },
                ].map(({ key, label, unit, min, max, step, hint }) => (
                  <Box
                    key={key}
                    sx={{
                      mb: 2, p: 2,
                      backgroundColor: "#FAFAFA",
                      border: "1px solid #F1F5F9",
                      borderRadius: 3,
                      transition: "border-color 0.2s",
                      "&:hover": { borderColor: ACCENT_BORDER },
                    }}
                  >
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                      <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500, fontSize: 13 }}>{label}</Typography>
                      <Chip
                        label={`${formData[key]}${unit ? ` ${unit}` : ""}`}
                        size="small"
                        sx={{ backgroundColor: ACCENT_LIGHT, color: ACCENT, fontWeight: 700, fontSize: 12, height: 22 }}
                      />
                    </Box>
                    <Slider
                      value={formData[key]} min={min} max={max} step={step} valueLabelDisplay="auto"
                      onChange={(_, v) => setFormData((p) => ({ ...p, [key]: v }))}
                      size="small"
                      sx={{ color: ACCENT }}
                    />
                    <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11 }}>{hint}</Typography>
                  </Box>
                ))}

                <Box sx={{ display: "flex", gap: 1.5, mt: 1 }}>
                  <Button
                    variant="outlined" fullWidth onClick={prevStep}
                    startIcon={<ArrowBack />}
                    sx={{
                      borderColor: "#E5E7EB", color: "#374151", textTransform: "none",
                      fontWeight: 600, borderRadius: 2.5, py: 1.2,
                      "&:hover": { borderColor: "#D1D5DB", backgroundColor: "#F9FAFB" },
                    }}
                  >
                    Back
                  </Button>
                  <Button
                    variant="contained" fullWidth
                    endIcon={<ArrowForward />}
                    onClick={nextStep}
                    sx={{
                      background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
                      borderRadius: 2.5, py: 1.2, textTransform: "none", fontWeight: 700, fontSize: 14.5,
                      boxShadow: "0 6px 18px rgba(220,38,38,0.28)",
                      transition: "all 0.2s",
                      "&:hover": {
                        background: `linear-gradient(135deg, #B91C1C, ${ACCENT})`,
                        boxShadow: "0 8px 24px rgba(220,38,38,0.4)",
                        transform: "translateY(-1px)",
                      },
                    }}
                  >
                    Next — Diagnostic info
                  </Button>
                </Box>
              </Box>
            )}

            {/* ── STEP 3 ── */}
            {activeStep === 2 && (
              <Box>
                <SectionHeader
                  icon={<BarChartOutlined sx={{ fontSize: 18 }} />}
                  title="Diagnostic information"
                  subtitle="All fields required — tap the info icon for details"
                />

                {Object.keys(errors).length > 0 && (
                  <Alert severity="error" sx={{ mb: 2, borderRadius: 2, py: 0.25 }}>
                    Please fill in all highlighted fields before predicting.
                  </Alert>
                )}

                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.75 }}>
                  {[
                    {
                      name: "cp", label: "Chest pain type",
                      options: [[0,"Typical angina"],[1,"Atypical angina"],[2,"Non-anginal pain"],[3,"Asymptomatic"]],
                      tooltip: "Type of chest pain experienced. Typical angina = classic exertional chest pain; Atypical angina = chest pain not fitting the classic pattern; Non-anginal pain = pain unlikely related to the heart; Asymptomatic = no chest pain reported.",
                    },
                    {
                      name: "fbs", label: "Fasting blood sugar",
                      options: [[0,"Below 120 mg/dL"],[1,"Above 120 mg/dL"]],
                      tooltip: "Blood sugar level measured after at least 8 hours of fasting. Above 120 mg/dL may indicate diabetes or prediabetes, a heart disease risk factor.",
                    },
                    {
                      name: "restecg", label: "Rest ECG",
                      options: [[0,"Normal"],[1,"ST-T abnormality"],[2,"Left ventricular hypertrophy"]],
                      tooltip: "Resting electrocardiogram results. Normal = no abnormal findings; ST-T abnormality = changes that may suggest ischemia; Left ventricular hypertrophy = thickening of the heart's main pumping chamber, often linked to high blood pressure.",
                    },
                    {
                      name: "exang", label: "Exercise induced angina",
                      options: [[0,"No"],[1,"Yes"]],
                      tooltip: "Whether chest pain (angina) is triggered specifically by physical exertion. 'Yes' suggests the heart muscle may not be getting enough blood during exercise.",
                    },
                    {
                      name: "slope", label: "ST slope",
                      options: [[0,"Upsloping"],[1,"Flat"],[2,"Downsloping"]],
                      tooltip: "Slope of the ST segment during peak exercise on an ECG. Upsloping is generally considered less concerning; Flat or Downsloping slopes are more often associated with reduced blood flow to the heart.",
                    },
                    {
                      name: "ca", label: "Major vessels (fluoroscopy)",
                      options: [[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]],
                      tooltip: "Number of major coronary blood vessels (0–4) shown to have visible narrowing/blockage on a fluoroscopy/angiogram. Higher numbers generally indicate more significant disease.",
                    },
                    {
                      name: "thal", label: "Thalassemia",
                      options: [[1,"Normal"],[2,"Fixed defect"],[3,"Reversible defect"]],
                      tooltip: "Result of a thallium stress test. Normal = normal blood flow; Fixed defect = an area of permanently reduced blood flow (e.g. old damage); Reversible defect = an area with reduced blood flow during stress that improves at rest, suggesting blockage.",
                    },
                  ].map(({ name, label, options, tooltip }) => (
                    <Box key={name}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
                        <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500, fontSize: 13 }}>{label} *</Typography>
                        <Tooltip title={tooltip} placement="right">
                          <InfoOutlined sx={{ fontSize: 14, color: "#D1D5DB", cursor: "help" }} />
                        </Tooltip>
                      </Box>
                      <TextField
                        select fullWidth name={name}
                        value={formData[name]} onChange={handleChange}
                        error={!!errors[name]}
                        helperText={errors[name] ? "This field is required." : ""}
                        size="small"
                        sx={{
                          "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "#FAFAFA" },
                          "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                            borderColor: errors[name] ? "#EF4444" : ACCENT,
                          },
                        }}
                      >
                        <MenuItem value="" disabled>
                          <em style={{ color: "#9CA3AF" }}>Select an option</em>
                        </MenuItem>
                        {options.map(([val, lbl]) => (
                          <MenuItem key={val} value={val}>{lbl}</MenuItem>
                        ))}
                      </TextField>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ display: "flex", gap: 1.5, mt: 3 }}>
                  <Button
                    variant="outlined" fullWidth onClick={prevStep} disabled={loading}
                    startIcon={<ArrowBack />}
                    sx={{
                      borderColor: "#E5E7EB", color: "#374151", textTransform: "none",
                      fontWeight: 600, borderRadius: 2.5, py: 1.2,
                      "&:hover": { borderColor: "#D1D5DB", backgroundColor: "#F9FAFB" },
                    }}
                  >
                    Back
                  </Button>
                  <Button
                    variant="contained" fullWidth
                    onClick={handlePredict} disabled={loading}
                    startIcon={loading ? <CircularProgress size={16} color="inherit" /> : null}
                    sx={{
                      background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
                      borderRadius: 2.5, py: 1.2,
                      textTransform: "none", fontWeight: 700, fontSize: 14.5,
                      boxShadow: "0 6px 18px rgba(220,38,38,0.28)",
                      transition: "all 0.2s",
                      "&:hover": {
                        background: `linear-gradient(135deg, #B91C1C, ${ACCENT})`,
                        boxShadow: "0 8px 24px rgba(220,38,38,0.4)",
                        transform: "translateY(-1px)",
                      },
                    }}
                  >
                    {loading ? "Predicting…" : "Predict risk"}
                  </Button>
                </Box>
              </Box>
            )}

          </CardContent>
        </Card>

        {/* ── LOADING SKELETON ── */}
        {loading && (
          <Card elevation={0} sx={{ mt: 2.5, border: "1px solid #F1F5F9", borderRadius: 4, boxShadow: "0 4px 24px rgba(0,0,0,0.04)" }}>
            <CardContent sx={{ p: 2.5 }}>
              <Skeleton variant="text" width="40%" height={28} sx={{ mb: 1 }} />
              <Skeleton variant="text" width="60%" height={18} sx={{ mb: 1.5 }} />
              <Skeleton variant="rectangular" height={8} sx={{ borderRadius: 2, mb: 1.5 }} />
              <Box sx={{ display: "flex", gap: 1 }}>
                <Skeleton variant="rounded" width={90} height={26} />
                <Skeleton variant="rounded" width={110} height={26} />
                <Skeleton variant="rounded" width={80} height={26} />
              </Box>
            </CardContent>
          </Card>
        )}

        {/* ── RESULT CARD ── */}
        {result && !loading && (
          <Box ref={resultRef}>
            {result.error ? (
              <Alert severity="error" sx={{ mt: 2.5, borderRadius: 2 }}>
                Prediction failed. Please check your connection and try again.
              </Alert>
            ) : (
              <Card
                elevation={0}
                sx={{
                  mt: 2.5, borderRadius: 4,
                  border: `1px solid ${isBorderline ? "#FDE68A" : result.prediction === 1 ? ACCENT_BORDER : "#BBF7D0"}`,
                  borderLeft: `5px solid ${isBorderline ? "#F59E0B" : result.prediction === 1 ? ACCENT : "#16A34A"}`,
                  backgroundColor: isBorderline ? "#FFFBEB" : result.prediction === 1 ? ACCENT_LIGHT : "#F0FDF4",
                  boxShadow: "0 8px 28px rgba(0,0,0,0.06)",
                  animation: "resultFadeIn 0.5s ease-out",
                  "@keyframes resultFadeIn": {
                    from: { opacity: 0, transform: "translateY(12px)" },
                    to: { opacity: 1, transform: "translateY(0)" },
                  },
                }}
              >
                <CardContent sx={{ p: 2.5 }}>

                  {/* Result header */}
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <Box
                        sx={{
                          width: 42, height: 42, borderRadius: 2.5,
                          backgroundColor: "rgba(255,255,255,0.7)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {isBorderline
                          ? <WarningAmber sx={{ color: "#F59E0B", fontSize: 24 }} />
                          : result.prediction === 1
                            ? <WarningAmber sx={{ color: ACCENT, fontSize: 24 }} />
                            : <CheckCircleOutlined sx={{ color: "#16A34A", fontSize: 24 }} />
                        }
                      </Box>
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700} sx={{ color: "#111827" }}>
                          {isBorderline
                            ? "Borderline result"
                            : result.prediction === 1
                              ? "High risk of heart disease"
                              : "Low risk of heart disease"}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#6B7280", fontSize: 11.5 }}>
                          {isBorderline
                            ? "Result is inconclusive — consult a doctor for proper evaluation"
                            : result.prediction === 1
                              ? "Based on your combined diagnostic profile"
                              : "No major cardiovascular risk pattern detected"}
                        </Typography>
                      </Box>
                    </Box>
                    <Tooltip title="Download report">
                      <IconButton
                        onClick={handleDownloadReport}
                        size="small"
                        sx={{
                          border: "1px solid rgba(0,0,0,0.08)", borderRadius: 2, backgroundColor: "white",
                          "&:hover": { backgroundColor: "#F9FAFB" },
                        }}
                      >
                        <DownloadOutlined fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>

                  {/* One-line takeaway */}
                  <Box
                    sx={{
                      mb: 2, p: 1.5,
                      backgroundColor: "rgba(255,255,255,0.55)",
                      borderRadius: 2.5,
                      borderLeft: `3px solid ${isBorderline ? "#F59E0B" : result.prediction === 1 ? ACCENT : "#16A34A"}`,
                    }}
                  >
                    <Typography variant="body2" sx={{ color: "#374151", fontSize: 13, lineHeight: 1.6 }}>
                      {getTakeaway()}
                    </Typography>
                  </Box>

                  {/* Risk probability bar */}
                  <Box
                    sx={{
                      mb: 2, p: 1.5,
                      backgroundColor: "rgba(255,255,255,0.6)",
                      borderRadius: 2.5,
                    }}
                  >
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.75 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 500, fontSize: 11.5 }}>
                          Risk probability
                        </Typography>
                        <Tooltip title="The model's estimated probability that this profile matches a heart-disease-positive pattern. Lower is better.">
                          <InfoOutlined sx={{ fontSize: 13, color: "#D1D5DB", cursor: "help" }} />
                        </Tooltip>
                      </Box>
                      <Typography variant="caption" sx={{ fontWeight: 800, color: "#111827", fontSize: 13 }}>
                        {probabilityPct}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={probabilityPct}
                      sx={{
                        height: 8, borderRadius: 4,
                        backgroundColor: result.prediction === 1 ? "#FECACA" : "#BBF7D0",
                        "& .MuiLinearProgress-bar": {
                          backgroundColor: isBorderline ? "#F59E0B" : result.prediction === 1 ? ACCENT : "#16A34A",
                          borderRadius: 4,
                        },
                      }}
                    />
                    <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 10.5, display: "block", mt: 0.5 }}>
                      A lower percentage indicates a lower estimated likelihood of heart disease.
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 1.5, borderColor: "rgba(0,0,0,0.06)" }} />

                  {/* Risk / protective factor tags */}
                  <Box sx={{ mb: 1.5 }}>
                    <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, display: "block", mb: 1, fontSize: 10.5 }}>
                      {result.prediction === 1 ? "Risk factors detected" : "Protective factors"}
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                      {result.prediction === 1
                        ? (riskFactors.length > 0
                            ? riskFactors.map((f, i) => (
                                <Tooltip key={i} title={FACTOR_ADVICE[f.key] || ""}>
                                  <Chip
                                    label={f.label} size="small"
                                    sx={{
                                      backgroundColor: "#FEE2E2",
                                      color: "#991B1B",
                                      fontWeight: 600, fontSize: 11.5, border: "none",
                                      transition: "all 0.15s",
                                      "&:hover": { backgroundColor: "#FECACA" },
                                    }}
                                  />
                                </Tooltip>
                              ))
                            : (
                              <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11.5 }}>
                                Risk based on combined feature pattern — no single dominant factor.
                              </Typography>
                            ))
                        : (protectiveFactors.length > 0
                            ? protectiveFactors.map((f, i) => (
                                <Tooltip key={i} title={PROTECTIVE_REASONS[f.key] || "Within a healthy range"}>
                                  <Chip
                                    label={f.label} size="small"
                                    sx={{
                                      backgroundColor: "#DCFCE7",
                                      color: "#166534",
                                      fontWeight: 600, fontSize: 11.5, border: "none",
                                      transition: "all 0.15s",
                                      "&:hover": { backgroundColor: "#BBF7D0" },
                                    }}
                                  />
                                </Tooltip>
                              ))
                            : (
                              <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11.5 }}>
                                No specific protective factors detected.
                              </Typography>
                            ))
                      }
                    </Box>
                  </Box>

                  {/* What to control */}
                  {(result.prediction === 1 || isBorderline) && riskFactors.length > 0 && (
                    <>
                      <Divider sx={{ my: 1.5, borderColor: "rgba(0,0,0,0.06)" }} />
                      <Box sx={{ mb: 1.5 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.6, mb: 1 }}>
                          <TipsAndUpdatesOutlined sx={{ fontSize: 15, color: "#6B7280" }} />
                          <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, fontSize: 10.5 }}>
                            What you can do
                          </Typography>
                        </Box>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                          {riskFactors.map((f, i) => (
                            <Box
                              key={i}
                              sx={{
                                display: "flex", alignItems: "flex-start", gap: 1,
                                p: 1.25, borderRadius: 2.5,
                                backgroundColor: "rgba(255,255,255,0.7)",
                                border: "1px solid rgba(0,0,0,0.05)",
                                transition: "all 0.15s",
                                "&:hover": { backgroundColor: "rgba(255,255,255,0.95)" },
                              }}
                            >
                              <Chip
                                label={f.label} size="small"
                                sx={{ backgroundColor: "#FEE2E2", color: "#991B1B", fontWeight: 600, fontSize: 11, height: 22, flexShrink: 0 }}
                              />
                              <Typography variant="caption" sx={{ color: "#4B5563", fontSize: 12, lineHeight: 1.5 }}>
                                {FACTOR_ADVICE[f.key]}
                              </Typography>
                            </Box>
                          ))}
                        </Box>
                      </Box>
                    </>
                  )}

                  <Divider sx={{ my: 1.5, borderColor: "rgba(0,0,0,0.06)" }} />

                  {/* SHAP-style feature importance — collapsed by default */}
                  <Accordion
                    elevation={0}
                    disableGutters
                    sx={{
                      backgroundColor: "rgba(255,255,255,0.5)",
                      borderRadius: 2.5,
                      border: "1px solid rgba(0,0,0,0.05)",
                      "&::before": { display: "none" },
                      "& .MuiAccordionSummary-root": { borderRadius: 2.5, minHeight: 44, px: 1.5 },
                      "& .MuiAccordionDetails-root": { px: 1.5, pb: 1.5 },
                    }}
                  >
                    <AccordionSummary expandIcon={<ExpandMore sx={{ fontSize: 18 }} />}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Typography variant="caption" sx={{ color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, fontSize: 10.5 }}>
                          Feature importance
                        </Typography>
                        <Tooltip title="Shows which clinical features contribute most to the model's prediction. These are model-level weights, not patient-specific SHAP values.">
                          <InfoOutlined sx={{ fontSize: 14, color: "#D1D5DB", cursor: "help" }} />
                        </Tooltip>
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails>
                      
                      {FEATURE_IMPORTANCE.map(({ label, weight }) => (
                        <Box key={label} sx={{ mb: 1 }}>
                          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.25 }}>
                            <Typography variant="caption" sx={{ color: "#374151", fontSize: 11.5 }}>{label}</Typography>
                            <Typography variant="caption" sx={{ color: "#9CA3AF", fontSize: 11.5 }}>{(weight * 100).toFixed(0)}%</Typography>
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={weight * 100}
                            sx={{
                              height: 5, borderRadius: 3,
                              backgroundColor: "#F3F4F6",
                              "& .MuiLinearProgress-bar": {
                                backgroundColor: result.prediction === 1 ? "#FCA5A5" : "#86EFAC",
                                borderRadius: 3,
                              },
                            }}
                          />
                        </Box>
                      ))}
                    </AccordionDetails>
                  </Accordion>

                 
                </CardContent>
              </Card>
            )}
          </Box>
        )}

      </Container>
    </Box>
  );
}