



// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Box, TextField, Button, Typography, Alert, InputAdornment, IconButton, Divider } from "@mui/material";
// import { Visibility, VisibilityOff } from "@mui/icons-material";

// const ACCENT = "#DC2626";

// export default function Login() {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPass, setShowPass] = useState(false);
//   const [error, setError] = useState("");

//   const handleLogin = () => {
//     setError("");
//     if (!email || !password) { setError("Please fill in all fields."); return; }
//     const user = JSON.parse(localStorage.getItem("user") || "null");
//     if (user && user.email === email && user.password === password) {
//       localStorage.setItem("isLoggedIn", "true");
//       navigate("/");
//     } else {
//       setError("Invalid email or password.");
//     }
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
//         { size: 400, top: "-10%", left: "-10%", color: "rgba(220,38,38,0.06)", dur: "8s", delay: "0s" },
//         { size: 300, bottom: "-5%", right: "-5%", color: "rgba(220,38,38,0.04)", dur: "10s", delay: "2s" },
//         { size: 200, top: "30%", left: "60%", color: "rgba(251,191,36,0.07)", dur: "7s", delay: "1s" },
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
//               width: 64, height: 64, borderRadius: "50%",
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
//             <Typography sx={{ color: "white", fontSize: 28, lineHeight: 1 }}>♥</Typography>
//           </Box>
//           <Typography variant="h5" fontWeight={800} sx={{ color: "#111827", letterSpacing: -0.5 }}>
//             CardioRisk Predictor
//           </Typography>
//           <Typography sx={{ color: "#9CA3AF", fontSize: 14, mt: 0.5 }}>
//             Sign in to continue
//           </Typography>
//         </Box>

//         {error && (
//           <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>{error}</Alert>
//         )}

//         <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
//           <TextField
//             fullWidth label="Email address" type="email"
//             value={email} onChange={(e) => setEmail(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleLogin()}
//             sx={inputSx}
//           />
//           <TextField
//             fullWidth label="Password"
//             type={showPass ? "text" : "password"}
//             value={password} onChange={(e) => setPassword(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleLogin()}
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
//           onClick={handleLogin}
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
//           Sign in
//         </Button>

//         <Divider sx={{ my: 3, color: "#9CA3AF", fontSize: 13 }} />

//         <Typography sx={{ textAlign: "center", fontSize: 14, color: "#6B7280" }}>
//           New here?{" "}
//           <Link to="/signup" style={{ color: ACCENT, fontWeight: 600, textDecoration: "none" }}>
//             Create an account
//           </Link>
//         </Typography>
//       </Box>
//     </Box>
//   );
// }


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography, Alert, InputAdornment, IconButton, Divider } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { login as loginApi, getCurrentUser } from "../services/api";

const ACCENT = "#DC2626";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (isAdminAttempt = false) => {
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    try {
      await loginApi(email, password);
      const user = getCurrentUser();

      if (isAdminAttempt && user?.role !== "admin") {
        setError("This account does not have admin access.");
        setLoading(false);
        return;
      }

      navigate(user?.role === "admin" ? "/admin" : "/");
    } catch (err) {
      const msg = err.response?.data?.error || "Invalid email or password.";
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
        { size: 400, top: "-10%", left: "-10%", color: "rgba(220,38,38,0.06)", dur: "8s", delay: "0s" },
        { size: 300, bottom: "-5%", right: "-5%", color: "rgba(220,38,38,0.04)", dur: "10s", delay: "2s" },
        { size: 200, top: "30%", left: "60%", color: "rgba(251,191,36,0.07)", dur: "7s", delay: "1s" },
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
              width: 64, height: 64, borderRadius: "50%",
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
            <Typography sx={{ color: "white", fontSize: 28, lineHeight: 1 }}>♥</Typography>
          </Box>
          <Typography variant="h5" fontWeight={800} sx={{ color: "#111827", letterSpacing: -0.5 }}>
            CardioRisk Predictor
          </Typography>
          <Typography sx={{ color: "#9CA3AF", fontSize: 14, mt: 0.5 }}>
            Sign in to continue
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>{error}</Alert>
        )}

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            fullWidth label="Email address" type="email"
            value={email} onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            sx={inputSx}
          />
          <TextField
            fullWidth label="Password"
            type={showPass ? "text" : "password"}
            value={password} onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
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
          onClick={() => handleLogin(false)}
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
          {loading ? "Signing in…" : "Sign in"}
        </Button>

        <Button
          fullWidth
          variant="outlined"
          onClick={() => handleLogin(true)}
          disabled={loading}
          sx={{
            mt: 1.5, py: 1.3, borderRadius: 2,
            borderColor: "#111827", color: "#111827",
            fontWeight: 700, fontSize: 14,
            textTransform: "none",
            "&:hover": { borderColor: "#111827", backgroundColor: "#F3F4F6" },
          }}
        >
          🔐 Admin Login
        </Button>

        <Divider sx={{ my: 3, color: "#9CA3AF", fontSize: 13 }} />

        <Typography sx={{ textAlign: "center", fontSize: 14, color: "#6B7280" }}>
          New here?{" "}
          <Link to="/signup" style={{ color: ACCENT, fontWeight: 600, textDecoration: "none" }}>
            Create an account
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}
