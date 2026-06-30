# import flwr as fl
# import torch
# import torch.nn as nn
# from torch.utils.data import DataLoader, TensorDataset
# from opacus import PrivacyEngine
# import numpy as np
# from model import HeartDiseaseModel
# from preprocess import hospital_data

# # ─── Convert hospital data to PyTorch tensors ────────────────────────────────
# def get_dataloader(X, y, batch_size=32):
#     X_tensor = torch.FloatTensor(X)
#     y_tensor = torch.FloatTensor(y).unsqueeze(1)
#     dataset  = TensorDataset(X_tensor, y_tensor)
#     return DataLoader(dataset, batch_size=batch_size, shuffle=True)

# # ─── Flower Client ────────────────────────────────────────────────────────────
# class HospitalClient(fl.client.NumPyClient):
#     def __init__(self, hospital_name, epsilon=5.0):
#         self.name     = hospital_name
#         self.epsilon  = epsilon
#         self.data     = hospital_data[hospital_name]
#         self.model    = HeartDiseaseModel()
#         self.criterion = nn.BCELoss()

#         # DataLoaders
#         self.train_loader = get_dataloader(
#             self.data['X_train'], self.data['y_train'])
#         self.val_loader   = get_dataloader(
#             self.data['X_val'],   self.data['y_val'])

#     def get_parameters(self, config):
#         return [val.cpu().numpy() for _, val in self.model.state_dict().items()]

#     def set_parameters(self, parameters):
#         keys   = list(self.model.state_dict().keys())
#         params = dict(zip(keys, [torch.tensor(p) for p in parameters]))
#         self.model.load_state_dict(params, strict=True)

#     def fit(self, parameters, config):
#         self.set_parameters(parameters)

#         optimizer = torch.optim.Adam(self.model.parameters(), lr=0.001)

#         # ── Attach Opacus Privacy Engine ─────────────────────────────────────
#         privacy_engine = PrivacyEngine()
#         self.model, optimizer, self.train_loader = privacy_engine.make_private_with_epsilon(
#             module       = self.model,
#             optimizer    = optimizer,
#             data_loader  = self.train_loader,
#             epochs       = 1,
#             target_epsilon = self.epsilon,
#             target_delta   = 1e-5,
#             max_grad_norm  = 1.0,
#         )

#         # ── Training loop ─────────────────────────────────────────────────────
#         self.model.train()
#         total_loss = 0
#         for X_batch, y_batch in self.train_loader:
#             optimizer.zero_grad()
#             outputs = self.model(X_batch)
#             loss    = self.criterion(outputs, y_batch)
#             loss.backward()
#             optimizer.step()
#             total_loss += loss.item()

#         avg_loss = total_loss / len(self.train_loader)
#         epsilon_used = privacy_engine.get_epsilon(delta=1e-5)
#         print(f"[{self.name}] Loss: {avg_loss:.4f} | ε used: {epsilon_used:.2f}")

#         return self.get_parameters(config={}), len(self.data['X_train']), {}

#     def evaluate(self, parameters, config):
#         self.set_parameters(parameters)
#         self.model.eval()

#         correct = 0
#         total   = 0
#         val_loss = 0

#         with torch.no_grad():
#             for X_batch, y_batch in self.val_loader:
#                 outputs  = self.model(X_batch)
#                 val_loss += self.criterion(outputs, y_batch).item()
#                 predicted = (outputs > 0.5).float()
#                 correct  += (predicted == y_batch).sum().item()
#                 total    += y_batch.size(0)

#         accuracy = correct / total
#         print(f"[{self.name}] Val Accuracy: {accuracy:.4f}")
#         return val_loss / len(self.val_loader), total, {"accuracy": accuracy}


# # ─── Test client locally (before connecting to server) ───────────────────────
# if __name__ == "__main__":
#     print("Testing Cleveland client with ε = 5.0 ...\n")
#     client = HospitalClient(hospital_name='Cleveland', epsilon=5.0)
    
#     # Simulate one round
#     params = client.get_parameters(config={})
#     updated_params, num_samples, _ = client.fit(params, config={})
#     loss, total, metrics = client.evaluate(updated_params, config={})
    
#     print(f"\nSamples trained : {num_samples}")
#     print(f"Validation loss : {loss:.4f}")
#     print(f"Validation acc  : {metrics['accuracy']:.4f}")
#     print("\n✅ Client working correctly!")









import random

import flwr as fl
import torch
import torch.nn as nn
from torch.utils.data import DataLoader, TensorDataset
from opacus import PrivacyEngine
import numpy as np
random.seed(42)
np.random.seed(42)
torch.manual_seed(42)

if torch.cuda.is_available():
    torch.cuda.manual_seed_all(42)

from model import HeartDiseaseModel
from preprocess import hospital_data

# ─────────────────────────────────────────────────────────────
# Device Configuration
# ─────────────────────────────────────────────────────────────

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

print(f"\nUsing device: {DEVICE}\n")

# ─────────────────────────────────────────────────────────────
# Convert Hospital Data to PyTorch DataLoader
# ─────────────────────────────────────────────────────────────

def get_dataloader(X, y, batch_size=32):

    X_tensor = torch.FloatTensor(X)

    y_tensor = torch.FloatTensor(y).unsqueeze(1)

    dataset = TensorDataset(X_tensor, y_tensor)

    return DataLoader(
        dataset,
        batch_size=batch_size,
        shuffle=True
    )

# ─────────────────────────────────────────────────────────────
# Flower Federated Client
# ─────────────────────────────────────────────────────────────

class HospitalClient(fl.client.NumPyClient):

    def __init__(self, hospital_name, epsilon=5.0):

        self.name = hospital_name

        self.epsilon = epsilon

        self.data = hospital_data[hospital_name]

        self.model = HeartDiseaseModel().to(DEVICE)

        self.criterion = nn.BCELoss()

        # Training DataLoader
        self.train_loader = get_dataloader(
            self.data['X_train'],
            self.data['y_train']
        )

        # Validation DataLoader
        self.val_loader = get_dataloader(
            self.data['X_val'],
            self.data['y_val']
        )

    # ─────────────────────────────────────────────────────────
    # Get Model Parameters
    # ─────────────────────────────────────────────────────────

    def get_parameters(self, config):

        return [
            val.cpu().numpy()
            for _, val in self.model.state_dict().items()
        ]

    # ─────────────────────────────────────────────────────────
    # Set Model Parameters
    # ─────────────────────────────────────────────────────────

    def set_parameters(self, parameters):

        keys = list(self.model.state_dict().keys())

        params = dict(zip(
            keys,
            [torch.tensor(p) for p in parameters]
        ))

        self.model.load_state_dict(params, strict=True)

    # ─────────────────────────────────────────────────────────
    # Local Client Training
    # ─────────────────────────────────────────────────────────

    def fit(self, parameters, config):

        # Update global model weights
        self.set_parameters(parameters)

        optimizer = torch.optim.Adam(
            self.model.parameters(),
            lr=0.001
        )

        # ─────────────────────────────────────────────────────
        # Differential Privacy using Opacus
        # ─────────────────────────────────────────────────────

        privacy_engine = PrivacyEngine()

        self.model, optimizer, self.train_loader = (
            privacy_engine.make_private_with_epsilon(

                module=self.model,

                optimizer=optimizer,

                data_loader=self.train_loader,

                epochs=5,

                target_epsilon=self.epsilon,

                target_delta=1e-5,

                max_grad_norm=1.0,
            )
        )

        # ─────────────────────────────────────────────────────
        # Training Loop
        # ─────────────────────────────────────────────────────

        self.model.train()

        loss_history = []

        epochs = 5

        for epoch in range(epochs):

            total_loss = 0

            for X_batch, y_batch in self.train_loader:

                X_batch = X_batch.to(DEVICE)

                y_batch = y_batch.to(DEVICE)

                optimizer.zero_grad()

                outputs = self.model(X_batch)

                loss = self.criterion(outputs, y_batch)

                loss.backward()

                optimizer.step()

                total_loss += loss.item()

            avg_loss = total_loss / len(self.train_loader)

            loss_history.append(avg_loss)

            print(
                f"[{self.name}] "
                f"Epoch {epoch+1}/{epochs} "
                f"Loss: {avg_loss:.4f}"
            )

        # ─────────────────────────────────────────────────────
        # Privacy Budget Used
        # ─────────────────────────────────────────────────────

        epsilon_used = privacy_engine.get_epsilon(delta=1e-5)

        print(
            f"[{self.name}] "
            f"Final ε used: {epsilon_used:.2f}"
        )

        return (
            self.get_parameters(config={}),
            len(self.data['X_train']),
            {}
        )

    # ─────────────────────────────────────────────────────────
    # Validation Evaluation
    # ─────────────────────────────────────────────────────────

    def evaluate(self, parameters, config):

        self.set_parameters(parameters)

        self.model.eval()

        correct = 0

        total = 0

        val_loss = 0

        with torch.no_grad():

            for X_batch, y_batch in self.val_loader:

                X_batch = X_batch.to(DEVICE)

                y_batch = y_batch.to(DEVICE)

                outputs = self.model(X_batch)

                loss = self.criterion(outputs, y_batch)

                val_loss += loss.item()

                predicted = (outputs > 0.5).float()

                correct += (predicted == y_batch).sum().item()

                total += y_batch.size(0)

        accuracy = correct / total

        avg_val_loss = val_loss / len(self.val_loader)

        print(
            f"[{self.name}] "
            f"Validation Accuracy: {accuracy:.4f}"
        )

        return (
            avg_val_loss,
            total,
            {"accuracy": accuracy}
        )

# ─────────────────────────────────────────────────────────────
# Local Client Testing
# ─────────────────────────────────────────────────────────────

if __name__ == "__main__":

    print("="*60)

    print("Testing Cleveland Hospital Client")

    print("="*60)

    client = HospitalClient(
        hospital_name='Cleveland',
        epsilon=5.0
    )

    # Simulate one federated round

    params = client.get_parameters(config={})

    updated_params, num_samples, _ = client.fit(
        params,
        config={}
    )

    loss, total, metrics = client.evaluate(
        updated_params,
        config={}
    )

    print("\n" + "="*60)

    print(f"Samples Trained     : {num_samples}")

    print(f"Validation Loss     : {loss:.4f}")

    print(f"Validation Accuracy : {metrics['accuracy']:.4f}")

    print("="*60)

    print("\nClient working correctly!\n")