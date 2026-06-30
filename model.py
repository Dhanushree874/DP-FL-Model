import torch
import torch.nn as nn

class HeartDiseaseModel(nn.Module):
    def __init__(self):
        super(HeartDiseaseModel, self).__init__()
        
        self.network = nn.Sequential(
            # Input layer (13 features)
            nn.Linear(13, 64),
            nn.GroupNorm(8, 64),   # ← replaced BatchNorm with GroupNorm (Opacus compatible)
            nn.ReLU(),
            nn.Dropout(0.3),
            
            # Hidden layer 1
            nn.Linear(64, 32),
            nn.GroupNorm(8, 32),   # ← replaced BatchNorm with GroupNorm
            nn.ReLU(),
            nn.Dropout(0.2),
            
            # Hidden layer 2
            nn.Linear(32, 16),
            nn.ReLU(),
            
            # Output layer
            nn.Linear(16, 1),
            nn.Sigmoid()
        )
    
    def forward(self, x):
        return self.network(x)


if __name__ == "__main__":
    model = HeartDiseaseModel()
    test_input = torch.randn(5, 13)
    output = model(test_input)
    print("Model Architecture:")
    print(model)
    print(f"\nTest input shape  : {test_input.shape}")
    print(f"Test output shape : {output.shape}")
    print(f"Sample predictions: {output.detach().numpy().flatten()}")
    print("\n✅ Model working correctly!")