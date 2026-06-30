import matplotlib.pyplot as plt
import numpy as np

# Communication Rounds (x-axis: 1 to 15)
rounds = np.arange(1, 16)

# Approximate data points read from the graph
accuracy = [49.5, 57.0, 63.0, 68.0, 72.0, 75.0, 76.5, 79.0, 80.5, 81.0, 81.5, 82.0, 82.5, 82.8, 83.0]

plt.figure(figsize=(7, 5))

plt.plot(rounds, accuracy, marker='o', markersize=5, color='steelblue')

plt.title('Communication Round vs Accuracy')
plt.xlabel('Communication Rounds')
plt.ylabel('Accuracy (%)')
plt.xticks(np.arange(1, 16, 2))   # x-ticks: 1, 3, 5, 7 ... 15
plt.ylim(50, 85)
plt.grid(False)                    # No grid lines
plt.tight_layout()
plt.savefig('communication_round_vs_accuracy.png', dpi=150)
plt.show()