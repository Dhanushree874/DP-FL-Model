// function Privacy() {
//   return (
//     <h1 style={{ textAlign: "center" }}>
//       Privacy & Federated Learning
//     </h1>
//   );
// }

// export default Privacy;
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

function Privacy() {
  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
      <Typography
        variant="h3"
        align="center"
        fontWeight="bold"
        gutterBottom
      >
        Privacy & Security
      </Typography>

      <Typography
        variant="h6"
        align="center"
        color="text.secondary"
        sx={{ mb: 5 }}
      >
        Protecting Patient Data using Federated Learning
        and Differential Privacy
      </Typography>

      {/* Privacy Technologies */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              height: "100%",
              boxShadow: 4,
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                gutterBottom
              >
                🌐 Federated Learning
              </Typography>

              <Typography>
                Federated Learning enables multiple healthcare
                institutions to collaboratively train a machine
                learning model without sharing sensitive patient
                data. Patient records remain inside each hospital
                while only model parameters are exchanged and
                aggregated.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card
            sx={{
              height: "100%",
              boxShadow: 4,
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                gutterBottom
              >
                🔒 Differential Privacy
              </Typography>

              <Typography>
                Differential Privacy protects sensitive patient
                information by adding controlled noise during
                model training. This prevents attackers from
                inferring private medical information while
                maintaining useful prediction performance.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Workflow */}
      <Typography
        variant="h4"
        align="center"
        sx={{ mt: 6, mb: 3 }}
      >
        System Workflow
      </Typography>

      <Card
        sx={{
          p: 4,
          borderRadius: 3,
          boxShadow: 5,
        }}
      >
        <Typography
          align="center"
          variant="h6"
        >
          Cleveland Hospital
        </Typography>

        <Typography
          align="center"
          variant="h4"
        >
          ↓
        </Typography>

        <Typography
          align="center"
          variant="h6"
        >
          Hungarian Hospital
        </Typography>

        <Typography
          align="center"
          variant="h4"
        >
          ↓
        </Typography>

        <Typography
          align="center"
          variant="h6"
        >
          Switzerland Hospital
        </Typography>

        <Typography
          align="center"
          variant="h4"
        >
          ↓
        </Typography>

        <Typography
          align="center"
          variant="h6"
        >
          VA Hospital
        </Typography>

        <Typography
          align="center"
          variant="h4"
        >
          ↓
        </Typography>

        <Typography
          align="center"
          variant="h5"
          fontWeight="bold"
        >
          Global Federated Model (FedAvg)
        </Typography>
      </Card>
    </Container>
  );
}

export default Privacy;