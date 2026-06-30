

// import { Link, useLocation, useNavigate } from "react-router-dom";

// function Navbar() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const hideNavbar =
//     location.pathname === "/login" ||
//     location.pathname === "/signup";

//   if (hideNavbar) return null;

//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     navigate("/login");
//   };

//   return (
//     <nav
//       style={{
//         background: "#0F172A",
//         padding: "15px 30px",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//       }}
//     >
//       <h2
//         style={{
//           color: "white",
//           margin: 0,
//         }}
//       >
//         ❤️ CardioRisk Predictor
//       </h2>

//       <div>
//         <Link
//           to="/"
//           style={{
//             color: "white",
//             marginRight: "20px",
//             textDecoration: "none",
//           }}
//         >
//           Home
//         </Link>

//         <Link
//           to="/predict"
//           style={{
//             color: "white",
//             marginRight: "20px",
//             textDecoration: "none",
//           }}
//         >
//           Predict
//         </Link>

//         <Link
//           to="/history"
//           style={{
//             color: "white",
//             marginRight: "20px",
//             textDecoration: "none",
//           }}
//         >
//           History
//         </Link>

//         <button
//           onClick={handleLogout}
//           style={{
//             background: "#DC2626",
//             color: "white",
//             border: "none",
//             padding: "8px 15px",
//             borderRadius: "6px",
//             cursor: "pointer",
//           }}
//         >
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;



import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Box, Typography, Button, IconButton, Drawer, List, ListItem } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { getCurrentUser } from "../services/api";

const ACCENT = "#DC2626";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Predict", to: "/predict" },
  { label: "History", to: "/history" },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const currentUser = getCurrentUser();
  const isAdmin = currentUser?.role === "admin";

  const hideNavbar = location.pathname === "/login" || location.pathname === "/signup";
  if (hideNavbar) return null;

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <Box
        component="nav"
        sx={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          px: { xs: 2, md: 5 },
          height: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #F1F5F9",
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 1px 12px rgba(0,0,0,0.06)",
        }}
      >
        {/* Logo */}
        <Box
          onClick={() => navigate("/")}
          sx={{ display: "flex", alignItems: "center", gap: 1.5, cursor: "pointer" }}
        >
          <Box
            sx={{
              width: 32, height: 32, borderRadius: "50%",
              background: `linear-gradient(135deg, ${ACCENT}, #F87171)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 8px rgba(220,38,38,0.35)",
              animation: "pulse 2s infinite",
              "@keyframes pulse": {
                "0%": { boxShadow: "0 0 0 0 rgba(220,38,38,0.4)" },
                "70%": { boxShadow: "0 0 0 8px rgba(220,38,38,0)" },
                "100%": { boxShadow: "0 0 0 0 rgba(220,38,38,0)" },
              },
            }}
          >
            <Typography sx={{ color: "white", fontSize: 14, lineHeight: 1 }}>♥</Typography>
          </Box>
          <Typography sx={{ fontWeight: 700, fontSize: 16, color: "#111827", letterSpacing: -0.3 }}>
            CardioRisk
            <Box component="span" sx={{ color: "#9CA3AF", fontWeight: 400 }}> Predictor</Box>
          </Typography>
        </Box>

        {/* Desktop links */}
        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.5 }}>
          {navLinks.map(({ label, to }) => (
            <Link key={to} to={to} style={{ textDecoration: "none" }}>
              <Box
                sx={{
                  px: 2, py: 1, borderRadius: 2,
                  color: isActive(to) ? ACCENT : "#6B7280",
                  backgroundColor: isActive(to) ? "#FEF2F2" : "transparent",
                  fontSize: 14, fontWeight: isActive(to) ? 700 : 500,
                  transition: "all 0.2s",
                  "&:hover": { color: ACCENT, backgroundColor: "#FEF2F2" },
                }}
              >
                {label}
              </Box>
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin" style={{ textDecoration: "none" }}>
              <Box
                sx={{
                  px: 2, py: 1, borderRadius: 2, ml: 0.5,
                  display: "flex", alignItems: "center", gap: 0.6,
                  color: isActive("/admin") ? "#111827" : "#6B7280",
                  backgroundColor: isActive("/admin") ? "#F3F4F6" : "transparent",
                  fontSize: 14, fontWeight: isActive("/admin") ? 700 : 500,
                  border: "1px solid #E5E7EB",
                  transition: "all 0.2s",
                  "&:hover": { color: "#111827", backgroundColor: "#F3F4F6" },
                }}
              >
                <AdminPanelSettingsIcon sx={{ fontSize: 16 }} />
                Admin
              </Box>
            </Link>
          )}
          <Button
            onClick={handleLogout}
            size="small"
            sx={{
              ml: 1.5,
              backgroundColor: ACCENT,
              color: "white", fontWeight: 600, fontSize: 13,
              textTransform: "none", borderRadius: 2, px: 2,
              boxShadow: "none",
              transition: "all 0.2s",
              "&:hover": {
                backgroundColor: "#B91C1C", boxShadow: "none",
                transform: "translateY(-1px)",
              },
            }}
          >
            Logout
          </Button>
        </Box>

        <IconButton
          onClick={() => setDrawerOpen(true)}
          sx={{ display: { xs: "flex", md: "none" }, color: "#374151" }}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 240, p: 2, height: "100%", backgroundColor: "white" }}>
          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <List>
            {navLinks.map(({ label, to }) => (
              <ListItem key={to} sx={{ p: 0, mb: 0.5 }}>
                <Link to={to} style={{ textDecoration: "none", width: "100%" }} onClick={() => setDrawerOpen(false)}>
                  <Box
                    sx={{
                      px: 2, py: 1.5, borderRadius: 2,
                      color: isActive(to) ? ACCENT : "#374151",
                      backgroundColor: isActive(to) ? "#FEF2F2" : "transparent",
                      fontSize: 15, fontWeight: 500,
                    }}
                  >
                    {label}
                  </Box>
                </Link>
              </ListItem>
            ))}
            {isAdmin && (
              <ListItem sx={{ p: 0, mb: 0.5 }}>
                <Link to="/admin" style={{ textDecoration: "none", width: "100%" }} onClick={() => setDrawerOpen(false)}>
                  <Box
                    sx={{
                      px: 2, py: 1.5, borderRadius: 2,
                      display: "flex", alignItems: "center", gap: 0.8,
                      color: isActive("/admin") ? "#111827" : "#374151",
                      backgroundColor: isActive("/admin") ? "#F3F4F6" : "transparent",
                      fontSize: 15, fontWeight: 500,
                    }}
                  >
                    <AdminPanelSettingsIcon sx={{ fontSize: 18 }} />
                    Admin
                  </Box>
                </Link>
              </ListItem>
            )}
            <ListItem sx={{ p: 0, mt: 2 }}>
              <Button
                fullWidth onClick={() => { handleLogout(); setDrawerOpen(false); }}
                sx={{
                  backgroundColor: ACCENT, color: "white",
                  fontWeight: 600, textTransform: "none", borderRadius: 2,
                  "&:hover": { backgroundColor: "#B91C1C" },
                }}
              >
                Logout
              </Button>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
}
