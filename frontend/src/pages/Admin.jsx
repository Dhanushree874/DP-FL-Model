
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Box, Container, Typography, IconButton, Chip, CircularProgress, Alert,
//   Table, TableBody, TableCell, TableHead, TableRow, TableContainer, Paper,
// } from "@mui/material";
// import { ArrowBack, DeleteOutlined, AdminPanelSettings } from "@mui/icons-material";
// import { adminFetchAllPredictions, adminDeletePrediction, getCurrentUser } from "../services/api";

// const ACCENT = "#111827";

// export default function Admin() {
//   const navigate = useNavigate();
//   const [records, setRecords] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const user = getCurrentUser();
//     if (!user || user.role !== "admin") {
//       navigate("/login");
//       return;
//     }
//     loadRecords();
//   }, []);

//   const loadRecords = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const data = await adminFetchAllPredictions();
//       setRecords(data);
//     } catch (err) {
//       if (err.response?.status === 403) {
//         setError("This account does not have admin access.");
//       } else if ([401, 422].includes(err.response?.status)) {
//         navigate("/login");
//         return;
//       } else {
//         setError("Couldn't load patient records. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Permanently delete this patient record? This cannot be undone.")) return;
//     const previous = records;
//     setRecords(records.filter((r) => r.id !== id));
//     try {
//       await adminDeletePrediction(id);
//     } catch {
//       setRecords(previous); // revert on failure
//       setError("Failed to delete the record. Please try again.");
//     }
//   };

//   return (
//     <Box sx={{ backgroundColor: "#FAFAFA", minHeight: "100vh" }}>
//       <Container maxWidth="lg" sx={{ pt: 4, pb: 8 }}>

//         {/* Header */}
//         <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4 }}>
//           <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//             <IconButton onClick={() => navigate("/")} sx={{ border: "1px solid #E5E7EB", borderRadius: 2 }}>
//               <ArrowBack fontSize="small" />
//             </IconButton>
//             <Box>
//               <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 <AdminPanelSettings sx={{ color: ACCENT }} />
//                 <Typography variant="h5" fontWeight={700} sx={{ color: "#111827" }}>
//                   Admin Dashboard
//                 </Typography>
//               </Box>
//               <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
//                 {records.length} patient record{records.length !== 1 ? "s" : ""} across all users
//               </Typography>
//             </Box>
//           </Box>
//         </Box>

//         {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

//         {loading ? (
//           <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
//             <CircularProgress sx={{ color: ACCENT }} />
//           </Box>
//         ) : records.length === 0 ? (
//           <Box sx={{ textAlign: "center", py: 8, color: "#9CA3AF" }}>
//             No patient records found.
//           </Box>
//         ) : (
//           <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ backgroundColor: "#F9FAFB" }}>
//                   <TableCell sx={{ fontWeight: 700 }}>Patient ID</TableCell>
//                   <TableCell sx={{ fontWeight: 700 }}>User</TableCell>
//                   <TableCell sx={{ fontWeight: 700 }}>Age</TableCell>
//                   <TableCell sx={{ fontWeight: 700 }}>Result</TableCell>
//                   <TableCell sx={{ fontWeight: 700 }}>Probability</TableCell>
//                   <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
//                   <TableCell sx={{ fontWeight: 700 }} align="right">Action</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {records.map((r) => (
//                   <TableRow key={r.id} hover>
//                     <TableCell>#{r.id}</TableCell>
//                     <TableCell>
//                       <Typography fontSize={13} fontWeight={600}>{r.user?.name || "—"}</Typography>
//                       <Typography fontSize={12} color="text.secondary">{r.user?.email || "—"}</Typography>
//                     </TableCell>
//                     <TableCell>{r.features?.age}</TableCell>
//                     <TableCell>
//                       <Chip
//                         size="small"
//                         label={r.message}
//                         sx={{
//                           fontWeight: 600,
//                           backgroundColor: r.prediction === 1 ? "#FEF2F2" : "#F0FDF4",
//                           color: r.prediction === 1 ? "#DC2626" : "#16A34A",
//                         }}
//                       />
//                     </TableCell>
//                     <TableCell>{(r.probability * 100).toFixed(1)}%</TableCell>
//                     <TableCell>{new Date(r.created_at).toLocaleString()}</TableCell>
//                     <TableCell align="right">
//                       <IconButton size="small" onClick={() => handleDelete(r.id)} sx={{ color: "#9CA3AF", "&:hover": { color: "#EF4444" } }}>
//                         <DeleteOutlined fontSize="small" />
//                       </IconButton>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>
//         )}
//       </Container>
//     </Box>
//   );
// }

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Container, Typography, IconButton, Chip, CircularProgress, Alert,
  Table, TableBody, TableCell, TableHead, TableRow, TableContainer, Paper,
  Tabs, Tab, Avatar,
} from "@mui/material";
import { ArrowBack, DeleteOutlined, AdminPanelSettings, People, Assignment } from "@mui/icons-material";
import {
  adminFetchAllPredictions, adminDeletePrediction,
  adminFetchAllUsers, adminDeleteUser,
  getCurrentUser,
} from "../services/api";

const ACCENT = "#111827";

export default function Admin() {
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);

  const [records, setRecords] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }
    loadAll();
  }, []);

  const loadAll = async () => {
    setLoading(true);
    setError("");
    try {
      const [preds, usrs] = await Promise.all([
        adminFetchAllPredictions(),
        adminFetchAllUsers(),
      ]);
      setRecords(preds);
      setUsers(usrs);
    } catch (err) {
      if (err.response?.status === 403) {
        setError("This account does not have admin access.");
      } else if ([401, 422].includes(err.response?.status)) {
        navigate("/login");
      } else {
        setError("Couldn't load data. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePrediction = async (id) => {
    if (!window.confirm("Permanently delete this prediction record? This cannot be undone.")) return;
    const previous = records;
    setRecords(records.filter((r) => r.id !== id));
    try {
      await adminDeletePrediction(id);
    } catch {
      setRecords(previous);
      setError("Failed to delete the record. Please try again.");
    }
  };

  const handleDeleteUser = async (id, name) => {
    if (!window.confirm(`Permanently delete user "${name}" and all their predictions? This cannot be undone.`)) return;
    const prevUsers = users;
    const prevRecords = records;
    setUsers(users.filter((u) => u.id !== id));
    setRecords(records.filter((r) => r.user?.id !== id));
    try {
      await adminDeleteUser(id);
    } catch {
      setUsers(prevUsers);
      setRecords(prevRecords);
      setError("Failed to delete the user. Please try again.");
    }
  };

  return (
    <Box sx={{ backgroundColor: "#FAFAFA", minHeight: "100vh" }}>
      <Container maxWidth="lg" sx={{ pt: 4, pb: 8 }}>

        {/* Header */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 4 }}>
          <IconButton onClick={() => navigate("/")} sx={{ border: "1px solid #E5E7EB", borderRadius: 2 }}>
            <ArrowBack fontSize="small" />
          </IconButton>
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AdminPanelSettings sx={{ color: ACCENT }} />
              <Typography variant="h5" fontWeight={700} sx={{ color: "#111827" }}>
                Admin Dashboard
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
              {users.length} user{users.length !== 1 ? "s" : ""} · {records.length} prediction{records.length !== 1 ? "s" : ""}
            </Typography>
          </Box>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {/* Tabs */}
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{
            mb: 3,
            "& .MuiTab-root": { fontWeight: 600, textTransform: "none", fontSize: 14 },
            "& .Mui-selected": { color: ACCENT },
            "& .MuiTabs-indicator": { backgroundColor: ACCENT },
          }}
        >
          <Tab icon={<Assignment fontSize="small" />} iconPosition="start" label={`Predictions (${records.length})`} />
          <Tab icon={<People fontSize="small" />} iconPosition="start" label={`Users (${users.length})`} />
        </Tabs>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress sx={{ color: ACCENT }} />
          </Box>
        ) : tab === 0 ? (

          /* ── Predictions Tab ── */
          records.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 8, color: "#9CA3AF" }}>
              No prediction records found.
            </Box>
          ) : (
            <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#F9FAFB" }}>
                    <TableCell sx={{ fontWeight: 700 }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>User</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Age</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Result</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Probability</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 700 }} align="right">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {records.map((r) => (
                    <TableRow key={r.id} hover>
                      <TableCell>#{r.id}</TableCell>
                      <TableCell>
                        <Typography fontSize={13} fontWeight={600}>{r.user?.name || "—"}</Typography>
                        <Typography fontSize={12} color="text.secondary">{r.user?.email || "—"}</Typography>
                      </TableCell>
                      <TableCell>{r.features?.age}</TableCell>
                      <TableCell>
                        <Chip
                          size="small"
                          label={r.message}
                          sx={{
                            fontWeight: 600,
                            backgroundColor: r.prediction === 1 ? "#FEF2F2" : "#F0FDF4",
                            color: r.prediction === 1 ? "#DC2626" : "#16A34A",
                          }}
                        />
                      </TableCell>
                      <TableCell>{(r.probability * 100).toFixed(1)}%</TableCell>
                      <TableCell>{new Date(r.created_at).toLocaleString()}</TableCell>
                      <TableCell align="right">
                        <IconButton
                          size="small"
                          onClick={() => handleDeletePrediction(r.id)}
                          sx={{ color: "#9CA3AF", "&:hover": { color: "#EF4444" } }}
                        >
                          <DeleteOutlined fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )

        ) : (

          /* ── Users Tab ── */
          users.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 8, color: "#9CA3AF" }}>
              No users found.
            </Box>
          ) : (
            <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#F9FAFB" }}>
                    <TableCell sx={{ fontWeight: 700 }}>User</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Predictions</TableCell>
                    <TableCell sx={{ fontWeight: 700 }} align="right">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u.id} hover>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                          <Avatar sx={{ width: 32, height: 32, fontSize: 13, backgroundColor: ACCENT }}>
                            {u.name?.charAt(0).toUpperCase()}
                          </Avatar>
                          <Typography fontSize={13} fontWeight={600}>{u.name}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography fontSize={13} color="text.secondary">{u.email}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          size="small"
                          label={u.role}
                          sx={{
                            fontWeight: 600,
                            backgroundColor: u.role === "admin" ? "#EFF6FF" : "#F3F4F6",
                            color: u.role === "admin" ? "#1D4ED8" : "#374151",
                          }}
                        />
                      </TableCell>
                      <TableCell>{u.prediction_count ?? 0}</TableCell>
                      <TableCell align="right">
                        {u.role !== "admin" && (
                          <IconButton
                            size="small"
                            onClick={() => handleDeleteUser(u.id, u.name)}
                            sx={{ color: "#9CA3AF", "&:hover": { color: "#EF4444" } }}
                          >
                            <DeleteOutlined fontSize="small" />
                          </IconButton>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )
        )}
      </Container>
    </Box>
  );
}