import matplotlib.pyplot as plt
import numpy as np

# Epsilon values (x-axis: 1 to 10)
epsilon = np.linspace(1, 10, 18)

# Approximate data points read from the graph
accuracy_adam = [57.5, 62.0, 65.0, 68.0, 70.0, 72.0, 73.5, 74.5, 75.5, 76.5, 77.5, 78.0, 78.8, 79.5, 80.0, 80.5, 81.0, 81.5]
accuracy_sgd  = [52.0, 55.0, 57.5, 60.0, 62.0, 63.5, 64.5, 65.5, 66.5, 67.0, 67.5, 68.0, 68.5, 69.0, 69.5, 70.0, 70.5, 71.0]

plt.figure(figsize=(8, 4))

plt.plot(epsilon, accuracy_adam, marker='o', markersize=4, color='steelblue', label='Adam')
plt.plot(epsilon, accuracy_sgd,  marker='o', markersize=4, color='orange',    label='SGD')

plt.title('Optimizer Comparison')
plt.xlabel('Epsilon')
plt.ylabel('Accuracy (%)')
plt.legend()
plt.grid(False)  # No grid lines
plt.tight_layout()
plt.savefig('optimizer_comparison.png', dpi=150)
plt.show()