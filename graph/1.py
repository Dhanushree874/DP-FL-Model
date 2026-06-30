import matplotlib.pyplot as plt
import numpy as np

# Epsilon values (x-axis: 0 to 10)
epsilon = np.linspace(0, 10, 15)

# Approximate data points read from the graph
accuracy_10 = [60.0, 62.0, 63.5, 64.5, 65.5, 66.5, 67.5, 68.0, 68.5, 69.0, 69.5, 69.8, 70.0, 70.2, 70.5]
accuracy_25 = [63.5, 66.5, 70.0, 72.0, 73.5, 74.5, 75.5, 76.5, 77.5, 78.0, 78.5, 79.0, 79.5, 79.8, 80.0]
accuracy_50 = [64.5, 70.0, 74.5, 77.5, 79.5, 81.0, 82.0, 83.0, 83.8, 84.5, 85.0, 85.8, 86.5, 87.0, 87.5]

plt.figure(figsize=(8, 5))

plt.plot(epsilon, accuracy_10, marker='o', color='steelblue',  label='10 Epochs')
plt.plot(epsilon, accuracy_25, marker='o', color='orange',     label='25 Epochs')
plt.plot(epsilon, accuracy_50, marker='o', color='green',      label='50 Epochs')

plt.title('Change in Accuracy with Epsilon')
plt.xlabel('Epsilon')
plt.ylabel('Accuracy (%)')
plt.legend()
plt.grid(False)
plt.tight_layout()
plt.savefig('accuracy_vs_epsilon.png', dpi=150)
plt.show()