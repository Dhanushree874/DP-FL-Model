# centralized_train.py

import numpy as np
import pandas as pd
import torch
import torch.nn as nn

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    confusion_matrix
)

from model import HeartDiseaseModel

# =====================================================
# Load all four hospital datasets
# =====================================================

cols = [
    'age','sex','cp','trestbps','chol','fbs',
    'restecg','thalach','exang','oldpeak',
    'slope','ca','thal','target'
]

cleveland = pd.read_csv(
    'data/processed.cleveland.data',
    names=cols,
    na_values='?'
)

hungarian = pd.read_csv(
    'data/processed.hungarian.data',
    names=cols,
    na_values='?'
)

switzerland = pd.read_csv(
    'data/processed.switzerland.data',
    names=cols,
    na_values='?'
)

va = pd.read_csv(
    'data/processed.va.data',
    names=cols,
    na_values='?'
)

# =====================================================
# Combine all hospitals
# =====================================================

data = pd.concat(
    [cleveland, hungarian, switzerland, va],
    ignore_index=True
)

print(f"\nTotal Samples: {len(data)}")

# =====================================================
# Preprocess
# =====================================================

data['target'] = (data['target'] > 0).astype(int)

data.fillna(data.median(numeric_only=True), inplace=True)

X = data.drop('target', axis=1).values
y = data['target'].values

# =====================================================
# Train/Test Split
# =====================================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# =====================================================
# Feature Scaling
# =====================================================

scaler = StandardScaler()

X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# =====================================================
# Convert to tensors
# =====================================================

X_train = torch.FloatTensor(X_train)
X_test = torch.FloatTensor(X_test)

y_train = torch.FloatTensor(
    y_train.reshape(-1, 1)
)

# =====================================================
# Model
# =====================================================

model = HeartDiseaseModel()

criterion = nn.BCELoss()

optimizer = torch.optim.Adam(
    model.parameters(),
    lr=0.001
)

# =====================================================
# Training
# =====================================================

epochs = 50

print("\nTraining Centralized Model...\n")

for epoch in range(epochs):

    model.train()

    optimizer.zero_grad()

    outputs = model(X_train)

    loss = criterion(
        outputs,
        y_train
    )

    loss.backward()

    optimizer.step()

    if (epoch + 1) % 10 == 0:
        print(
            f"Epoch {epoch+1}/{epochs} | Loss: {loss.item():.4f}"
        )

# =====================================================
# Evaluation
# =====================================================

model.eval()

with torch.no_grad():

    probs = model(X_test).numpy()

preds = (probs > 0.5).astype(int)

accuracy = accuracy_score(y_test, preds)
precision = precision_score(y_test, preds)
recall = recall_score(y_test, preds)
f1 = f1_score(y_test, preds)
auc = roc_auc_score(y_test, probs)

print("\n========== CENTRALIZED RESULTS ==========")
print(f"Accuracy : {accuracy:.4f}")
print(f"Precision: {precision:.4f}")
print(f"Recall   : {recall:.4f}")
print(f"F1 Score : {f1:.4f}")
print(f"AUC      : {auc:.4f}")

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, preds))

# =====================================================
# Save Model
# =====================================================

torch.save(
    model.state_dict(),
    "centralized_model.pth"
)

print("\nCentralized model saved as centralized_model.pth")