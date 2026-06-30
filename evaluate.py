



# import random
# import os
# import flwr as fl
# import torch
# import torch.nn as nn
# import numpy as np
# import matplotlib.pyplot as plt
# import seaborn as sns

# # ─────────────────────────────────────────────────────────────
# # Fix All Random Seeds for Reproducibility
# # ─────────────────────────────────────────────────────────────

# SEED = 42

# random.seed(SEED)
# np.random.seed(SEED)
# torch.manual_seed(SEED)
# torch.cuda.manual_seed_all(SEED)
# torch.backends.cudnn.deterministic = True
# torch.backends.cudnn.benchmark = False
# os.environ['PYTHONHASHSEED'] = str(SEED)

# from sklearn.metrics import (
#     accuracy_score,
#     roc_auc_score,
#     f1_score,
#     confusion_matrix,
#     classification_report,
#     roc_curve
# )

# from torch.utils.data import DataLoader, TensorDataset

# from model import HeartDiseaseModel
# from preprocess import hospital_data
# from client import HospitalClient

# # ─────────────────────────────────────────────────────────────
# # Device Configuration
# # ─────────────────────────────────────────────────────────────

# DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# print(f"\nUsing Device: {DEVICE}\n")

# # ─────────────────────────────────────────────────────────────
# # Global Test Set
# # ─────────────────────────────────────────────────────────────

# def get_global_test_data():

#     X_test_all = np.concatenate([

#         hospital_data['Cleveland']['X_test'],

#         hospital_data['Hungarian']['X_test'],

#         hospital_data['Switzerland']['X_test'],

#         hospital_data['VA']['X_test']

#     ])

#     y_test_all = np.concatenate([

#         hospital_data['Cleveland']['y_test'],

#         hospital_data['Hungarian']['y_test'],

#         hospital_data['Switzerland']['y_test'],

#         hospital_data['VA']['y_test']

#     ])

#     return X_test_all, y_test_all

# # ─────────────────────────────────────────────────────────────
# # Evaluate Federated Model
# # ─────────────────────────────────────────────────────────────

# def evaluate_model(parameters):

#     model = HeartDiseaseModel().to(DEVICE)

#     keys = list(model.state_dict().keys())

#     params = dict(zip(
#         keys,
#         [torch.tensor(p) for p in parameters]
#     ))

#     model.load_state_dict(params, strict=True)

#     model.eval()

#     X_test, y_test = get_global_test_data()

#     X_tensor = torch.FloatTensor(X_test).to(DEVICE)

#     with torch.no_grad():

#         outputs = model(X_tensor).cpu().numpy().flatten()

#         predictions = (outputs > 0.5).astype(int)

#     acc = accuracy_score(y_test, predictions)

#     auc = roc_auc_score(y_test, outputs)

#     f1 = f1_score(y_test, predictions)

#     return acc, auc, f1

# # ─────────────────────────────────────────────────────────────
# # Run Federated Learning Experiment
# # ─────────────────────────────────────────────────────────────

# def run_experiment(epsilon, num_rounds=15):

#     # Reset seeds before each experiment
#     random.seed(SEED)
#     np.random.seed(SEED)
#     torch.manual_seed(SEED)
#     torch.cuda.manual_seed_all(SEED)

#     final_metrics = {}

#     def evaluate_global_model(server_round, parameters, config):

#         acc, auc, f1 = evaluate_model(parameters)

#         print("\n" + "="*50)

#         print(f"Round {server_round}")

#         print(f"Accuracy : {acc:.4f}")

#         print(f"AUC      : {auc:.4f}")

#         print(f"F1 Score : {f1:.4f}")

#         print("="*50)

#         if server_round == num_rounds:

#             final_metrics['acc'] = acc

#             final_metrics['auc'] = auc

#             final_metrics['f1'] = f1

#         return float(acc), {
#             "auc": float(auc),
#             "f1": float(f1)
#         }

#     # Create Clients

#     def create_client(cid):

#         hospital_names = [

#             'Cleveland',

#             'Hungarian',

#             'Switzerland',

#             'VA'

#         ]

#         return HospitalClient(

#             hospital_name=hospital_names[int(cid)],

#             epsilon=epsilon

#         ).to_client()

#     # Federated Averaging Strategy

#     strategy = fl.server.strategy.FedAvg(

#         fraction_fit=1.0,

#         fraction_evaluate=1.0,

#         min_fit_clients=4,

#         min_evaluate_clients=4,

#         min_available_clients=4,

#         evaluate_fn=evaluate_global_model,

#     )

#     # Start FL Simulation

#     fl.simulation.start_simulation(

#         client_fn=create_client,

#         num_clients=4,

#         config=fl.server.ServerConfig(
#             num_rounds=num_rounds
#         ),

#         strategy=strategy,

#     )

#     return final_metrics

# # ─────────────────────────────────────────────────────────────
# # Main Execution
# # ─────────────────────────────────────────────────────────────

# if __name__ == "__main__":

#     print("\n" + "="*60)

#     print(" FINAL EVALUATION RESULTS ")

#     print("="*60)

#     results = {}

#     # ─────────────────────────────────────────────────────────
#     # Differential Privacy Experiments
#     # ─────────────────────────────────────────────────────────

#     for epsilon in [1.0, 5.0, 10.0]:

#         print(f"\nRunning DP-FL with ε = {epsilon}")

#         metrics = run_experiment(

#             epsilon=epsilon,

#             num_rounds=15

#         )

#         results[epsilon] = metrics

#     # ─────────────────────────────────────────────────────────
#     # Centralized Baseline
#     # ─────────────────────────────────────────────────────────

#     print("\nRunning Centralized Baseline...\n")

#     # Reset seeds before centralized training for reproducibility
#     random.seed(SEED)
#     np.random.seed(SEED)
#     torch.manual_seed(SEED)

#     X_train_all = np.concatenate([

#         hospital_data[h]['X_train']

#         for h in hospital_data

#     ])

#     y_train_all = np.concatenate([

#         hospital_data[h]['y_train']

#         for h in hospital_data

#     ])

#     X_test_all, y_test_all = get_global_test_data()

#     baseline_model = HeartDiseaseModel().to(DEVICE)

#     optimizer = torch.optim.Adam(

#         baseline_model.parameters(),

#         lr=0.001

#     )

#     criterion = nn.BCELoss()

#     dataset = TensorDataset(

#         torch.FloatTensor(X_train_all),

#         torch.FloatTensor(y_train_all).unsqueeze(1)

#     )

#     loader = DataLoader(

#         dataset,

#         batch_size=32,

#         shuffle=True

#     )

#     losses = []

#     baseline_model.train()

#     # ─────────────────────────────────────────────────────────
#     # Centralized Training
#     # ─────────────────────────────────────────────────────────

#     for epoch in range(50):

#         epoch_loss = 0

#         for X_batch, y_batch in loader:

#             X_batch = X_batch.to(DEVICE)

#             y_batch = y_batch.to(DEVICE)

#             optimizer.zero_grad()

#             outputs = baseline_model(X_batch)

#             loss = criterion(outputs, y_batch)

#             loss.backward()

#             optimizer.step()

#             epoch_loss += loss.item()

#         avg_loss = epoch_loss / len(loader)

#         losses.append(avg_loss)

#         print(f"Epoch {epoch+1}/50 Loss: {avg_loss:.4f}")

#     # ─────────────────────────────────────────────────────────
#     # Centralized Evaluation
#     # ─────────────────────────────────────────────────────────

#     baseline_model.eval()

#     with torch.no_grad():

#         outputs = baseline_model(

#             torch.FloatTensor(X_test_all).to(DEVICE)

#         ).cpu().numpy().flatten()

#         predictions = (outputs > 0.5).astype(int)

#     base_acc = accuracy_score(

#         y_test_all,

#         predictions

#     )

#     base_auc = roc_auc_score(

#         y_test_all,

#         outputs

#     )

#     base_f1 = f1_score(

#         y_test_all,

#         predictions

#     )
    

#     # ─────────────────────────────────────────────────────────
#     # Confusion Matrix
#     # ─────────────────────────────────────────────────────────

#     cm = confusion_matrix(

#         y_test_all,

#         predictions

#     )
    

#     print("\nConfusion Matrix:\n")

#     print(cm)

#     plt.figure(figsize=(6,5))

#     sns.heatmap(

#         cm,

#         annot=True,

#         fmt='d',

#         cmap='Blues'

#     )

#     plt.xlabel("Predicted")

#     plt.ylabel("Actual")

#     plt.title("Confusion Matrix")

#     plt.savefig("confusion_matrix.png")

#     plt.close()

#     # ─────────────────────────────────────────────────────────
#     # Classification Report
#     # ─────────────────────────────────────────────────────────

#     print("\nClassification Report:\n")

#     print(classification_report(

#         y_test_all,

#         predictions

#     ))

#     # ─────────────────────────────────────────────────────────
#     # ROC Curve
#     # ─────────────────────────────────────────────────────────

#     fpr, tpr, _ = roc_curve(

#         y_test_all,

#         outputs

#     )

#     plt.figure(figsize=(6,6))

#     plt.plot(fpr, tpr)

#     plt.xlabel("False Positive Rate")

#     plt.ylabel("True Positive Rate")

#     plt.title("ROC Curve")

#     plt.savefig("roc_curve.png")

#     plt.close()

#     # ─────────────────────────────────────────────────────────
#     # Training Loss Graph
#     # ─────────────────────────────────────────────────────────

#     plt.figure(figsize=(6,6))

#     plt.plot(losses)

#     plt.xlabel("Epoch")

#     plt.ylabel("Loss")

#     plt.title("Training Loss")

#     plt.savefig("training_loss.png")

#     plt.close()

#     # ─────────────────────────────────────────────────────────
#     # Privacy Utility Tradeoff Graph
#     # ─────────────────────────────────────────────────────────

#     epsilons = list(results.keys())

#     accuracies = [

#         results[e]['acc']

#         for e in epsilons

#     ]

#     plt.figure(figsize=(6,6))

#     plt.plot(

#         epsilons,

#         accuracies,

#         marker='o'

#     )

#     plt.xlabel("Privacy Budget (ε)")

#     plt.ylabel("Accuracy")

#     plt.title("Privacy-Utility Tradeoff")

#     plt.savefig("privacy_utility_tradeoff.png")

#     plt.close()

#     # ─────────────────────────────────────────────────────────
#     # Final Results Table
#     # ─────────────────────────────────────────────────────────

#     print("\n" + "="*60)

#     print(f"{'Model':<25} {'Accuracy':>10} {'AUC':>10} {'F1':>10}")

#     print("-"*60)

#     print(f"{'Centralized':<25} {base_acc:>10.4f} {base_auc:>10.4f} {base_f1:>10.4f}")

#     for eps, m in results.items():

#         label = f"DP-FL (ε={eps})"

#         print(f"{label:<25} {m['acc']:>10.4f} {m['auc']:>10.4f} {m['f1']:>10.4f}")

#     print("="*60)

#     print("\nEvaluation Complete!")

#     print("\nSaved Files:")

#     print("1. roc_curve.png")

#     print("2. training_loss.png")

#     print("3. privacy_utility_tradeoff.png")

#     print("4. confusion_matrix.png")
#     # Save trained model for Flask
# torch.save(
#     baseline_model.state_dict(),
#     "heart_model.pth"
# )

# print("✅ heart_model.pth saved successfully!")


import random
import os
import flwr as fl
import torch
import torch.nn as nn
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
 
# ─────────────────────────────────────────────────────────────
# Fix All Random Seeds for Reproducibility
# ─────────────────────────────────────────────────────────────
 
SEED = 42
 
random.seed(SEED)
np.random.seed(SEED)
torch.manual_seed(SEED)
torch.cuda.manual_seed_all(SEED)
torch.backends.cudnn.deterministic = True
torch.backends.cudnn.benchmark = False
os.environ['PYTHONHASHSEED'] = str(SEED)
 
from sklearn.metrics import (
    accuracy_score,
    roc_auc_score,
    f1_score,
    confusion_matrix,
    classification_report,
    roc_curve
)
 
from torch.utils.data import DataLoader, TensorDataset
 
from model import HeartDiseaseModel
from preprocess import hospital_data
from client import HospitalClient
 
# ─────────────────────────────────────────────────────────────
# Device Configuration
# ─────────────────────────────────────────────────────────────
 
DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")
 
print(f"\nUsing Device: {DEVICE}\n")
 
# ─────────────────────────────────────────────────────────────
# Global Test Set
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
# Evaluate Federated Model
# ─────────────────────────────────────────────────────────────
 
def evaluate_model(parameters):
 
    model = HeartDiseaseModel().to(DEVICE)
 
    keys = list(model.state_dict().keys())
 
    params = dict(zip(
        keys,
        [torch.tensor(p) for p in parameters]
    ))
 
    model.load_state_dict(params, strict=True)
 
    model.eval()
 
    X_test, y_test = get_global_test_data()
 
    X_tensor = torch.FloatTensor(X_test).to(DEVICE)
 
    with torch.no_grad():
 
        outputs = model(X_tensor).cpu().numpy().flatten()
 
        predictions = (outputs > 0.5).astype(int)
 
    acc = accuracy_score(y_test, predictions)
 
    auc = roc_auc_score(y_test, outputs)
 
    f1 = f1_score(y_test, predictions)
 
    return acc, auc, f1
 
# ─────────────────────────────────────────────────────────────
# Run Federated Learning Experiment
# ─────────────────────────────────────────────────────────────
 
def run_experiment(epsilon, num_rounds=15):
 
    # Reset seeds before each experiment
    random.seed(SEED)
    np.random.seed(SEED)
    torch.manual_seed(SEED)
    torch.cuda.manual_seed_all(SEED)
 
    final_metrics = {}
 
    # Track accuracy per round
    round_accuracies = []
 
    def evaluate_global_model(server_round, parameters, config):
 
        acc, auc, f1 = evaluate_model(parameters)
 
        print("\n" + "="*50)
        print(f"Round {server_round}")
        print(f"Accuracy : {acc:.4f}")
        print(f"AUC      : {auc:.4f}")
        print(f"F1 Score : {f1:.4f}")
        print("="*50)
 
        # Save each round accuracy
        round_accuracies.append((server_round, round(acc * 100, 2)))
 
        # Write to text file
        with open(f"round_accuracies_eps_{epsilon}.txt", "a") as f:
            f.write(f"Round {server_round}: Accuracy={acc*100:.2f}%\n")
 
        if server_round == num_rounds:
 
            final_metrics['acc'] = acc
            final_metrics['auc'] = auc
            final_metrics['f1'] = f1
 
            # Save Communication Round vs Accuracy Graph
            rounds = [r for r, a in round_accuracies]
            accs = [a for r, a in round_accuracies]
 
            plt.figure(figsize=(8, 6))
            plt.plot(rounds, accs, marker='o', color='steelblue')
            plt.xlabel("Communication Rounds")
            plt.ylabel("Accuracy (%)")
            plt.title(f"Communication Round vs Accuracy (epsilon={epsilon})")
            plt.xticks(rounds)
            plt.grid(True, linestyle='--', alpha=0.5)
            plt.tight_layout()
            plt.savefig(f"round_vs_accuracy_eps_{epsilon}.png")
            plt.close()
            print(f"\nGraph saved: round_vs_accuracy_eps_{epsilon}.png")
 
        return float(acc), {
            "auc": float(auc),
            "f1": float(f1)
        }
 
    # Create Clients
 
    def create_client(cid):
 
        hospital_names = [
 
            'Cleveland',
 
            'Hungarian',
 
            'Switzerland',
 
            'VA'
 
        ]
 
        return HospitalClient(
 
            hospital_name=hospital_names[int(cid)],
 
            epsilon=epsilon
 
        ).to_client()
 
    # Federated Averaging Strategy
 
    strategy = fl.server.strategy.FedAvg(
 
        fraction_fit=1.0,
 
        fraction_evaluate=1.0,
 
        min_fit_clients=4,
 
        min_evaluate_clients=4,
 
        min_available_clients=4,
 
        evaluate_fn=evaluate_global_model,
 
    )
 
    # Start FL Simulation
 
    fl.simulation.start_simulation(
 
        client_fn=create_client,
 
        num_clients=4,
 
        config=fl.server.ServerConfig(
            num_rounds=num_rounds
        ),
 
        strategy=strategy,
 
    )
 
    return final_metrics
 
# ─────────────────────────────────────────────────────────────
# Main Execution
# ─────────────────────────────────────────────────────────────
 
if __name__ == "__main__":
 
    print("\n" + "="*60)
 
    print(" FINAL EVALUATION RESULTS ")
 
    print("="*60)
 
    results = {}
 
    # ─────────────────────────────────────────────────────────
    # Differential Privacy Experiments
    # ─────────────────────────────────────────────────────────
 
    for epsilon in [1.0, 5.0, 10.0]:
 
        print(f"\nRunning DP-FL with ε = {epsilon}")
 
        metrics = run_experiment(
 
            epsilon=epsilon,
 
            num_rounds=15
 
        )
 
        results[epsilon] = metrics
 
    # ─────────────────────────────────────────────────────────
    # Centralized Baseline
    # ─────────────────────────────────────────────────────────
 
    print("\nRunning Centralized Baseline...\n")
 
    # Reset seeds before centralized training for reproducibility
    random.seed(SEED)
    np.random.seed(SEED)
    torch.manual_seed(SEED)
 
    X_train_all = np.concatenate([
 
        hospital_data[h]['X_train']
 
        for h in hospital_data
 
    ])
 
    y_train_all = np.concatenate([
 
        hospital_data[h]['y_train']
 
        for h in hospital_data
 
    ])
 
    X_test_all, y_test_all = get_global_test_data()
 
    baseline_model = HeartDiseaseModel().to(DEVICE)
 
    optimizer = torch.optim.Adam(
 
        baseline_model.parameters(),
 
        lr=0.001
 
    )
 
    criterion = nn.BCELoss()
 
    dataset = TensorDataset(
 
        torch.FloatTensor(X_train_all),
 
        torch.FloatTensor(y_train_all).unsqueeze(1)
 
    )
 
    loader = DataLoader(
 
        dataset,
 
        batch_size=32,
 
        shuffle=True
 
    )
 
    losses = []
 
    baseline_model.train()
 
    # ─────────────────────────────────────────────────────────
    # Centralized Training
    # ─────────────────────────────────────────────────────────
 
    for epoch in range(50):
 
        epoch_loss = 0
 
        for X_batch, y_batch in loader:
 
            X_batch = X_batch.to(DEVICE)
 
            y_batch = y_batch.to(DEVICE)
 
            optimizer.zero_grad()
 
            outputs = baseline_model(X_batch)
 
            loss = criterion(outputs, y_batch)
 
            loss.backward()
 
            optimizer.step()
 
            epoch_loss += loss.item()
 
        avg_loss = epoch_loss / len(loader)
 
        losses.append(avg_loss)
 
        print(f"Epoch {epoch+1}/50 Loss: {avg_loss:.4f}")
 
    # ─────────────────────────────────────────────────────────
    # Centralized Evaluation
    # ─────────────────────────────────────────────────────────
 
    baseline_model.eval()
 
    with torch.no_grad():
 
        outputs = baseline_model(
 
            torch.FloatTensor(X_test_all).to(DEVICE)
 
        ).cpu().numpy().flatten()
 
        predictions = (outputs > 0.5).astype(int)
 
    base_acc = accuracy_score(
 
        y_test_all,
 
        predictions
 
    )
 
    base_auc = roc_auc_score(
 
        y_test_all,
 
        outputs
 
    )
 
    base_f1 = f1_score(
 
        y_test_all,
 
        predictions
 
    )
    
 
    # ─────────────────────────────────────────────────────────
    # Confusion Matrix
    # ─────────────────────────────────────────────────────────
 
    cm = confusion_matrix(
 
        y_test_all,
 
        predictions
 
    )
    
 
    print("\nConfusion Matrix:\n")
 
    print(cm)
 
    plt.figure(figsize=(6,5))
 
    sns.heatmap(
 
        cm,
 
        annot=True,
 
        fmt='d',
 
        cmap='Blues'
 
    )
 
    plt.xlabel("Predicted")
 
    plt.ylabel("Actual")
 
    plt.title("Confusion Matrix")
 
    plt.savefig("confusion_matrix.png")
 
    plt.close()
 
    # ─────────────────────────────────────────────────────────
    # Classification Report
    # ─────────────────────────────────────────────────────────
 
    print("\nClassification Report:\n")
 
    print(classification_report(
 
        y_test_all,
 
        predictions
 
    ))
 
    # ─────────────────────────────────────────────────────────
    # ROC Curve
    # ─────────────────────────────────────────────────────────
 
    fpr, tpr, _ = roc_curve(
 
        y_test_all,
 
        outputs
 
    )
 
    plt.figure(figsize=(6,6))
 
    plt.plot(fpr, tpr)
 
    plt.xlabel("False Positive Rate")
 
    plt.ylabel("True Positive Rate")
 
    plt.title("ROC Curve")
 
    plt.savefig("roc_curve.png")
 
    plt.close()
 
    # ─────────────────────────────────────────────────────────
    # Training Loss Graph
    # ─────────────────────────────────────────────────────────
 
    plt.figure(figsize=(6,6))
 
    plt.plot(losses)
 
    plt.xlabel("Epoch")
 
    plt.ylabel("Loss")
 
    plt.title("Training Loss")
 
    plt.savefig("training_loss.png")
 
    plt.close()
 
    # ─────────────────────────────────────────────────────────
    # Privacy Utility Tradeoff Graph
    # ─────────────────────────────────────────────────────────
 
    epsilons = list(results.keys())
 
    accuracies = [
 
        results[e]['acc']
 
        for e in epsilons
 
    ]
 
    plt.figure(figsize=(6,6))
 
    plt.plot(
 
        epsilons,
 
        accuracies,
 
        marker='o'
 
    )
 
    plt.xlabel("Privacy Budget (ε)")
 
    plt.ylabel("Accuracy")
 
    plt.title("Privacy-Utility Tradeoff")
 
    plt.savefig("privacy_utility_tradeoff.png")
 
    plt.close()
 
    # ─────────────────────────────────────────────────────────
    # Final Results Table
    # ─────────────────────────────────────────────────────────
 
    print("\n" + "="*60)
 
    print(f"{'Model':<25} {'Accuracy':>10} {'AUC':>10} {'F1':>10}")
 
    print("-"*60)
 
    print(f"{'Centralized':<25} {base_acc:>10.4f} {base_auc:>10.4f} {base_f1:>10.4f}")
 
    for eps, m in results.items():
 
        label = f"DP-FL (ε={eps})"
 
        print(f"{label:<25} {m['acc']:>10.4f} {m['auc']:>10.4f} {m['f1']:>10.4f}")
 
    print("="*60)
 
    print("\nEvaluation Complete!")
 
    print("\nSaved Files:")
 
    print("1. roc_curve.png")
 
    print("2. training_loss.png")
 
    print("3. privacy_utility_tradeoff.png")
 
    print("4. confusion_matrix.png")
    # Save trained model for Flask
torch.save(
    baseline_model.state_dict(),
    "heart_model.pth"
)
 
print("✅ heart_model.pth saved successfully!")