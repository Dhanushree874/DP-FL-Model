// // import { useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import {
// //   Box,
// //   Card,
// //   TextField,
// //   Button,
// //   Typography,
// // } from "@mui/material";

// // export default function Signup() {
// //   const navigate = useNavigate();

// //   const [form, setForm] = useState({
// //     name: "",
// //     email: "",
// //     password: "",
// //   });

// //   const handleSignup = () => {
// //     localStorage.setItem("user", JSON.stringify(form));

// //     alert("Registration Successful");
// //     navigate("/login");
// //   };

// //   return (
// //     <Box
// //       sx={{
// //         height: "100vh",
// //         display: "flex",
// //         justifyContent: "center",
// //         alignItems: "center",
// //         background: "#f8fafc",
// //       }}
// //     >
// //       <Card sx={{ p: 4, width: 400, borderRadius: 4 }}>
// //         <Typography
// //           variant="h4"
// //           fontWeight="bold"
// //           textAlign="center"
// //         >
// //           Sign Up
// //         </Typography>

// //         <TextField
// //           fullWidth
// //           label="Name"
// //           margin="normal"
// //           onChange={(e) =>
// //             setForm({ ...form, name: e.target.value })
// //           }
// //         />

// //         <TextField
// //           fullWidth
// //           label="Email"
// //           margin="normal"
// //           onChange={(e) =>
// //             setForm({ ...form, email: e.target.value })
// //           }
// //         />

// //         <TextField
// //           fullWidth
// //           type="password"
// //           label="Password"
// //           margin="normal"
// //           onChange={(e) =>
// //             setForm({ ...form, password: e.target.value })
// //           }
// //         />

// //         <Button
// //           fullWidth
// //           variant="contained"
// //           sx={{ mt: 2 }}
// //           onClick={handleSignup}
// //         >
// //           Register
// //         </Button>

// //         <Typography mt={2} align="center">
// //           Already have an account?
// //           <Link to="/login"> Login</Link>
// //         </Typography>
// //       </Card>
// //     </Box>
// //   );
// // }


// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Box, TextField, Button, Typography, Alert, InputAdornment, IconButton } from "@mui/material";
// import { Visibility, VisibilityOff } from "@mui/icons-material";

// const ACCENT = "#DC2626";

// export default function Signup() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [showPass, setShowPass] = useState(false);
//   const [error, setError] = useState("");

//   const handleSignup = () => {
//     setError("");
//     if (!form.name || !form.email || !form.password) {
//       setError("Please fill in all fields.");
//       return;
//     }
//     if (form.password.length < 6) {
//       setError("Password must be at least 6 characters.");
//       return;
//     }
//     localStorage.setItem("user", JSON.stringify(form));
//     navigate("/login");
//   };

//   const inputSx = {
//     "& .MuiOutlinedInput-root": {
//       borderRadius: 2,
//       transition: "box-shadow 0.2s",
//       "&.Mui-focused": { boxShadow: "0 0 0 3px rgba(220,38,38,0.1)" },
//       "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: ACCENT },
//     },
//     "& .MuiInputLabel-root.Mui-focused": { color: ACCENT },
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         background: "linear-gradient(135deg, #FFF5F5 0%, #FFFFFF 50%, #FFF5F5 100%)",
//         position: "relative",
//         overflow: "hidden",
//       }}
//     >
//       {/* Animated background blobs */}
//       {[
//         { size: 400, top: "-10%", right: "-10%", color: "rgba(220,38,38,0.06)", dur: "8s", delay: "0s" },
//         { size: 300, bottom: "-5%", left: "-5%", color: "rgba(220,38,38,0.04)", dur: "10s", delay: "1.5s" },
//         { size: 200, top: "40%", left: "50%", color: "rgba(251,191,36,0.06)", dur: "7s", delay: "0.8s" },
//       ].map((b, i) => (
//         <Box key={i} sx={{
//           position: "absolute",
//           width: b.size, height: b.size, borderRadius: "50%",
//           backgroundColor: b.color, filter: "blur(50px)",
//           top: b.top, bottom: b.bottom, left: b.left, right: b.right,
//           animation: `floatBlob ${b.dur} ease-in-out infinite`,
//           animationDelay: b.delay, pointerEvents: "none",
//           "@keyframes floatBlob": {
//             "0%,100%": { transform: "translateY(0) scale(1)" },
//             "50%": { transform: "translateY(-18px) scale(1.04)" },
//           },
//         }} />
//       ))}

//       <Box
//         sx={{
//           width: "100%", maxWidth: 420, mx: 2,
//           backgroundColor: "white",
//           borderRadius: 4,
//           boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
//           p: { xs: 3, sm: 5 },
//           position: "relative",
//           animation: "slideUp 0.5s ease-out",
//           "@keyframes slideUp": {
//             from: { opacity: 0, transform: "translateY(20px)" },
//             to: { opacity: 1, transform: "translateY(0)" },
//           },
//         }}
//       >
//         {/* Logo */}
//         <Box sx={{ textAlign: "center", mb: 3.5 }}>
//           <Box
//             sx={{
//               width: 60, height: 60, borderRadius: "50%",
//               background: `linear-gradient(135deg, ${ACCENT}, #F87171)`,
//               display: "flex", alignItems: "center", justifyContent: "center",
//               mx: "auto", mb: 2,
//               boxShadow: "0 8px 24px rgba(220,38,38,0.3)",
//               animation: "heartbeat 1.5s ease-in-out infinite",
//               "@keyframes heartbeat": {
//                 "0%,100%": { transform: "scale(1)" },
//                 "14%": { transform: "scale(1.1)" },
//                 "28%": { transform: "scale(1)" },
//                 "42%": { transform: "scale(1.08)" },
//                 "70%": { transform: "scale(1)" },
//               },
//             }}
//           >
//             <Typography sx={{ color: "white", fontSize: 26, lineHeight: 1 }}>♥</Typography>
//           </Box>
//           <Typography variant="h5" fontWeight={800} sx={{ color: "#111827", letterSpacing: -0.5 }}>
//             Create account
//           </Typography>
//           <Typography sx={{ color: "#9CA3AF", fontSize: 14, mt: 0.5 }}>
//             Join CardioRisk Predictor
//           </Typography>
//         </Box>

//         {error && (
//           <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>{error}</Alert>
//         )}

//         <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
//           <TextField
//             fullWidth label="Full name"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             sx={inputSx}
//           />
//           <TextField
//             fullWidth label="Email address" type="email"
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             sx={inputSx}
//           />
//           <TextField
//             fullWidth label="Password"
//             type={showPass ? "text" : "password"}
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             onKeyDown={(e) => e.key === "Enter" && handleSignup()}
//             helperText="Minimum 6 characters"
//             InputProps={{
//               endAdornment: (
//                 <InputAdornment position="end">
//                   <IconButton onClick={() => setShowPass(!showPass)} edge="end" size="small">
//                     {showPass ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
//                   </IconButton>
//                 </InputAdornment>
//               ),
//             }}
//             sx={inputSx}
//           />
//         </Box>

//         <Button
//           fullWidth variant="contained"
//           onClick={handleSignup}
//           sx={{
//             mt: 3, py: 1.5, borderRadius: 2,
//             background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
//             fontWeight: 700, fontSize: 15,
//             textTransform: "none",
//             boxShadow: "0 4px 16px rgba(220,38,38,0.3)",
//             transition: "all 0.2s",
//             "&:hover": {
//               background: `linear-gradient(135deg, #B91C1C, ${ACCENT})`,
//               boxShadow: "0 6px 24px rgba(220,38,38,0.45)",
//               transform: "translateY(-1px)",
//             },
//           }}
//         >
//           Create account
//         </Button>

//         <Typography sx={{ mt: 3, textAlign: "center", fontSize: 14, color: "#6B7280" }}>
//           Already have an account?{" "}
//           <Link to="/login" style={{ color: ACCENT, fontWeight: 600, textDecoration: "none" }}>
//             Sign in
//           </Link>
//         </Typography>
//       </Box>
//     </Box>
//   );
// }
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography, Alert, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { signup as signupApi } from "../services/api";

const ACCENT = "#DC2626";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    setError("");
    if (!form.name || !form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      await signupApi(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      const msg = err.response?.data?.error || "Could not create account. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      transition: "box-shadow 0.2s",
      "&.Mui-focused": { boxShadow: "0 0 0 3px rgba(220,38,38,0.1)" },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: ACCENT },
    },
    "& .MuiInputLabel-root.Mui-focused": { color: ACCENT },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #FFF5F5 0%, #FFFFFF 50%, #FFF5F5 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated background blobs */}
      {[
        { size: 400, top: "-10%", right: "-10%", color: "rgba(220,38,38,0.06)", dur: "8s", delay: "0s" },
        { size: 300, bottom: "-5%", left: "-5%", color: "rgba(220,38,38,0.04)", dur: "10s", delay: "1.5s" },
        { size: 200, top: "40%", left: "50%", color: "rgba(251,191,36,0.06)", dur: "7s", delay: "0.8s" },
      ].map((b, i) => (
        <Box key={i} sx={{
          position: "absolute",
          width: b.size, height: b.size, borderRadius: "50%",
          backgroundColor: b.color, filter: "blur(50px)",
          top: b.top, bottom: b.bottom, left: b.left, right: b.right,
          animation: `floatBlob ${b.dur} ease-in-out infinite`,
          animationDelay: b.delay, pointerEvents: "none",
          "@keyframes floatBlob": {
            "0%,100%": { transform: "translateY(0) scale(1)" },
            "50%": { transform: "translateY(-18px) scale(1.04)" },
          },
        }} />
      ))}

      <Box
        sx={{
          width: "100%", maxWidth: 420, mx: 2,
          backgroundColor: "white",
          borderRadius: 4,
          boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
          p: { xs: 3, sm: 5 },
          position: "relative",
          animation: "slideUp 0.5s ease-out",
          "@keyframes slideUp": {
            from: { opacity: 0, transform: "translateY(20px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        {/* Logo */}
        <Box sx={{ textAlign: "center", mb: 3.5 }}>
          <Box
            sx={{
              width: 60, height: 60, borderRadius: "50%",
              background: `linear-gradient(135deg, ${ACCENT}, #F87171)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              mx: "auto", mb: 2,
              boxShadow: "0 8px 24px rgba(220,38,38,0.3)",
              animation: "heartbeat 1.5s ease-in-out infinite",
              "@keyframes heartbeat": {
                "0%,100%": { transform: "scale(1)" },
                "14%": { transform: "scale(1.1)" },
                "28%": { transform: "scale(1)" },
                "42%": { transform: "scale(1.08)" },
                "70%": { transform: "scale(1)" },
              },
            }}
          >
            <Typography sx={{ color: "white", fontSize: 26, lineHeight: 1 }}>♥</Typography>
          </Box>
          <Typography variant="h5" fontWeight={800} sx={{ color: "#111827", letterSpacing: -0.5 }}>
            Create account
          </Typography>
          <Typography sx={{ color: "#9CA3AF", fontSize: 14, mt: 0.5 }}>
            Join CardioRisk Predictor
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>{error}</Alert>
        )}

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            fullWidth label="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            sx={inputSx}
          />
          <TextField
            fullWidth label="Email address" type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            sx={inputSx}
          />
          <TextField
            fullWidth label="Password"
            type={showPass ? "text" : "password"}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleSignup()}
            helperText="Minimum 6 characters"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPass(!showPass)} edge="end" size="small">
                    {showPass ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={inputSx}
          />
        </Box>

        <Button
          fullWidth variant="contained"
          onClick={handleSignup}
          disabled={loading}
          sx={{
            mt: 3, py: 1.5, borderRadius: 2,
            background: `linear-gradient(135deg, ${ACCENT}, #EF4444)`,
            fontWeight: 700, fontSize: 15,
            textTransform: "none",
            boxShadow: "0 4px 16px rgba(220,38,38,0.3)",
            transition: "all 0.2s",
            "&:hover": {
              background: `linear-gradient(135deg, #B91C1C, ${ACCENT})`,
              boxShadow: "0 6px 24px rgba(220,38,38,0.45)",
              transform: "translateY(-1px)",
            },
          }}
        >
          {loading ? "Creating account…" : "Create account"}
        </Button>

        <Typography sx={{ mt: 3, textAlign: "center", fontSize: 14, color: "#6B7280" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: ACCENT, fontWeight: 600, textDecoration: "none" }}>
            Sign in
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}
