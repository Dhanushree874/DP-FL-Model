// // import { BrowserRouter, Routes, Route } from "react-router-dom";

// // import Home from "./pages/Home";
// // import Prediction from "./pages/Prediction";
// // import Analytics from "./pages/Analytics";
// // import Privacy from "./pages/Privacy";

// // import Navbar from "./components/Navbar";

// // function App() {
// //   return (
// //     <BrowserRouter>
// //       <Navbar />

// //       <Routes>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/predict" element={<Prediction />} />
// //         <Route path="/analytics" element={<Analytics />} />
// //         <Route path="/privacy" element={<Privacy />} />
// //       </Routes>
// //     </BrowserRouter>
// //   );
// // }

// // export default App;



// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Home from "./pages/Home";
// import Prediction from "./pages/Prediction";
// // import Analytics from "./pages/Analytics";
// // import Privacy from "./pages/Privacy";
// import History from "./pages/History";

// import Navbar from "./components/Navbar";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/predict" element={<Prediction />} />
//         {/* <Route path="/analytics" element={<Analytics />} /> */}
//         {/* <Route path="/privacy" element={<Privacy />} /> */}
//         <Route path="/history" element={<History />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import Home from "./pages/Home";
// import Prediction from "./pages/Prediction";
// import History from "./pages/History";
// import Admin from "./pages/Admin";

// import Login from "./pages/Login";
// import Signup from "./pages/Signup";

// import Navbar from "./components/Navbar";

// function ProtectedRoute({ children }) {
//   const isLoggedIn = localStorage.getItem("isLoggedIn");

//   return isLoggedIn ? children : <Navigate to="/login" />;
// }

// function AdminRoute({ children }) {
//   const token = localStorage.getItem("token");
//   let user = null;
//   try {
//     user = JSON.parse(localStorage.getItem("user") || "null");
//   } catch {
//     user = null;
//   }

//   if (!token) return <Navigate to="/login" />;
//   if (!user || user.role !== "admin") return <Navigate to="/" />;
//   return children;
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <Home />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/predict"
//           element={
//             <ProtectedRoute>
//               <Prediction />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/history"
//           element={
//             <ProtectedRoute>
//               <History />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/admin"
//           element={
//             <AdminRoute>
//               <Admin />
//             </AdminRoute>
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Prediction from "./pages/Prediction";
import History from "./pages/History";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
}

function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  if (!token) return <Navigate to="/login" />;
  if (!user || user.role !== "admin") return <Navigate to="/" />;
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/predict"
          element={
            <ProtectedRoute>
              <Prediction />
            </ProtectedRoute>
          }
        />

        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;