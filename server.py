











import flwr as fl
import torch
import numpy as np

from sklearn.metrics import (
    accuracy_score,
    roc_auc_score,
    f1_score,
    confusion_matrix,
    classification_report,
)

from model import HeartDiseaseModel
from preprocess import hospital_data
from client import HospitalClient

# ─────────────────────────────────────────────────────────────
# Device Configuration
# ─────────────────────────────────────────────────────────────

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

print(f"\nUsing device: {DEVICE}\n")

# ─────────────────────────────────────────────────────────────
# Build Global Test Dataset
# Combines test data from all 4 hospitals
# ─────────────────────────────────────────────────────────────

def get_global_test_data():

    X_test_all = np.concatenate([

        hospital_data['Cleveland']['X_test'],

        hospital_data['Hungarian']['X_test'],

        hospital_data['Switzerland']['X_test'],

        hospital_data['VA']['X_test']

    ])

    y_test_all = np.concatenate([

        hospital_data['Cleveland']['y_test'],

        hospital_data['Hungarian']['y_test'],

        hospital_data['Switzerland']['y_test'],

        hospital_data['VA']['y_test']

    ])

    return X_test_all, y_test_all

# ─────────────────────────────────────────────────────────────
# Evaluate Global Federated Model
# Runs after every communication round
# ─────────────────────────────────────────────────────────────

def evaluate_global_model(server_round, parameters, config):

    model = HeartDiseaseModel().to(DEVICE)

    # Load aggregated parameters into model

    keys = list(model.state_dict().keys())

    params = dict(zip(
        keys,
        [torch.tensor(p) for p in parameters]
    ))

    model.load_state_dict(params, strict=True)

    model.eval()

    # Global test data

    X_test, y_test = get_global_test_data()

    X_tensor = torch.FloatTensor(X_test).to(DEVICE)

    with torch.no_grad():

        outputs = model(X_tensor).cpu().numpy().flatten()

        predictions = (outputs > 0.5).astype(int)

    # Metrics

    acc = accuracy_score(y_test, predictions)

    auc = roc_auc_score(y_test, outputs)

    f1 = f1_score(y_test, predictions)

    # Print results

    print("\n" + "="*60)

    print(f"Round {server_round} Global Evaluation")

    print("="*60)

    print(f"Accuracy : {acc:.4f}")

    print(f"AUC-ROC  : {auc:.4f}")

    print(f"F1-Score : {f1:.4f}")

    # Confusion Matrix

    cm = confusion_matrix(y_test, predictions)

    print("\nConfusion Matrix:\n")

    print(cm)

    # Classification Report

    print("\nClassification Report:\n")

    print(classification_report(
        y_test,
        predictions
    ))

    print("="*60 + "\n")

    return float(acc), {
        "auc": float(auc),
        "f1": float(f1)
    }

# ─────────────────────────────────────────────────────────────
# Create Flower Client
# ─────────────────────────────────────────────────────────────

def create_client(cid, epsilon=5.0):

    hospital_names = [

        'Cleveland',

        'Hungarian',

        'Switzerland',

        'VA'

    ]

    name = hospital_names[int(cid)]

    return HospitalClient(
        hospital_name=name,
        epsilon=epsilon
    ).to_client()

# ─────────────────────────────────────────────────────────────
# Run Federated Learning Simulation
# ─────────────────────────────────────────────────────────────

def run_federated_learning(

    epsilon=5.0,

    num_rounds=15

):

    print("\n" + "="*60)

    print("STARTING FEDERATED LEARNING")

    print("="*60)

    print(f"Privacy Budget (ε) : {epsilon}")

    print(f"Communication Rounds : {num_rounds}")

    print(f"Clients : 4 Hospitals")

    print("="*60 + "\n")

    # Federated Averaging Strategy

    strategy = fl.server.strategy.FedAvg(

        fraction_fit=1.0,

        fraction_evaluate=1.0,

        min_fit_clients=4,

        min_evaluate_clients=4,

        min_available_clients=4,

        evaluate_fn=evaluate_global_model,

    )

    # Start Federated Simulation

    fl.simulation.start_simulation(

        client_fn=lambda cid: create_client(
            cid,
            epsilon=epsilon
        ),

        num_clients=4,

        config=fl.server.ServerConfig(
            num_rounds=num_rounds
        ),

        strategy=strategy,

    )

# ─────────────────────────────────────────────────────────────
# Main Execution
# ─────────────────────────────────────────────────────────────

if __name__ == "__main__":

    print("\n" + "="*70)

    print(" HEART DISEASE FEDERATED LEARNING SERVER ")

    print("="*70)

    # Run experiments for multiple epsilon values

    for epsilon in [1.0, 5.0, 10.0]:

        print(f"\nRunning Experiment with ε = {epsilon}\n")

        run_federated_learning(

            epsilon=epsilon,

            num_rounds=15

        )

        print(f"\nCompleted Experiment with ε = {epsilon}")

        print("\n" + "-"*70)

    print("\nAll Federated Learning Experiments Completed!\n")