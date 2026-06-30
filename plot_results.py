import matplotlib.pyplot as plt

epsilons   = [1.0, 5.0, 10.0]
accuracy   = [0.4973, 0.5838, 0.7730]
auc        = [0.5072, 0.5865, 0.8450]
f1         = [0.4431, 0.7200, 0.8142]
centralized = 0.7622

plt.figure(figsize=(8, 5))
plt.plot(epsilons, accuracy, 'o-', label='Accuracy',  color='blue')
plt.plot(epsilons, auc,      's-', label='AUC-ROC',   color='green')
plt.plot(epsilons, f1,       '^-', label='F1-Score',  color='orange')
plt.axhline(y=centralized, color='red', linestyle='--', label='Centralized Baseline')

plt.xlabel('Privacy Budget (ε)')
plt.ylabel('Score')
plt.title('Privacy-Utility Tradeoff in DP-FL\n(UCI Heart Disease Dataset)')
plt.legend()
plt.xticks(epsilons)
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.savefig('privacy_utility_tradeoff.png', dpi=150)
plt.show()
print("✅ Graph saved as privacy_utility_tradeoff.png")