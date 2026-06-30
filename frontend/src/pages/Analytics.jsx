// function Analytics() {
//   return (
//     <h1 style={{ textAlign: "center" }}>
//       Analytics Dashboard
//     </h1>
//   );
// }

// export default Analytics;
// import {
//   Card,
//   CardContent,
//   Container,
//   Grid,
//   Typography,
// } from "@mui/material";

// import {
//   Chart as ChartJS,
//   ArcElement,
//   Tooltip,
//   Legend,
// } from "chart.js";

// import { Doughnut } from "react-chartjs-2";

// ChartJS.register(
//   ArcElement,
//   Tooltip,
//   Legend
// );

// function Analytics() {
//   const riskData = {
//     labels: ["Low Risk", "High Risk"],
//     datasets: [
//       {
//         label: "Risk Distribution",
//         data: [55, 45],
//         backgroundColor: [
//           "#4CAF50",
//           "#F44336",
//         ],
//       },
//     ],
//   };

//   return (
//     <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
//       <Typography
//         variant="h3"
//         align="center"
//         fontWeight="bold"
//         gutterBottom
//       >
//         Analytics Dashboard
//       </Typography>

//       <Typography
//         variant="h6"
//         align="center"
//         color="text.secondary"
//         sx={{ mb: 5 }}
//       >
//         Heart Disease Risk Prediction using
//         Federated Learning and Differential Privacy
//       </Typography>

//       {/* Statistics Cards */}
//       <Grid container spacing={3}>
//         <Grid item xs={12} md={3}>
//           <Card
//             sx={{
//               textAlign: "center",
//               boxShadow: 4,
//               borderRadius: 3,
//             }}
//           >
//             <CardContent>
//               <Typography variant="h6">
//                 Total Records
//               </Typography>

//               <Typography
//                 variant="h4"
//                 fontWeight="bold"
//               >
//                 920
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} md={3}>
//           <Card
//             sx={{
//               textAlign: "center",
//               boxShadow: 4,
//               borderRadius: 3,
//             }}
//           >
//             <CardContent>
//               <Typography variant="h6">
//                 Low Risk
//               </Typography>

//               <Typography
//                 variant="h4"
//                 fontWeight="bold"
//               >
//                 55%
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} md={3}>
//           <Card
//             sx={{
//               textAlign: "center",
//               boxShadow: 4,
//               borderRadius: 3,
//             }}
//           >
//             <CardContent>
//               <Typography variant="h6">
//                 High Risk
//               </Typography>

//               <Typography
//                 variant="h4"
//                 fontWeight="bold"
//               >
//                 45%
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} md={3}>
//           <Card
//             sx={{
//               textAlign: "center",
//               boxShadow: 4,
//               borderRadius: 3,
//             }}
//           >
//             <CardContent>
//               <Typography variant="h6">
//                 Privacy Budget
//               </Typography>

//               <Typography
//                 variant="h4"
//                 fontWeight="bold"
//               >
//                 ε = 10
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Doughnut Chart */}
//       <Grid
//         container
//         justifyContent="center"
//         sx={{ mt: 5 }}
//       >
//         <Grid item xs={12} md={7}>
//           <Card
//             sx={{
//               p: 3,
//               borderRadius: 3,
//               boxShadow: 5,
//             }}
//           >
//             <Typography
//               variant="h5"
//               align="center"
//               gutterBottom
//             >
//               Heart Disease Risk Distribution
//             </Typography>

//             <Doughnut data={riskData} />
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Summary Section */}
     
        
//     </Container>
//   );
// }

// export default Analytics;

import {
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
} from "@mui/material";

function Analytics() {
  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
      <Typography
        variant="h3"
        align="center"
        fontWeight="bold"
        gutterBottom
      >
        Analytics Dashboard
      </Typography>

      <Typography
        variant="h6"
        align="center"
        color="text.secondary"
        sx={{ mb: 5 }}
      >
        Heart Disease Risk Prediction using
        Federated Learning and Differential Privacy
      </Typography>

      <Grid
        container
        spacing={3}
        justifyContent="center"
      >
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              textAlign: "center",
              boxShadow: 4,
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography variant="h6">
                Federated Clients
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
              >
                4
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            sx={{
              textAlign: "center",
              boxShadow: 4,
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography variant="h6">
                Privacy Budget
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
              >
                ε = 10
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Analytics;