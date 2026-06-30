
# import matplotlib.pyplot as plt

# epsilons = [1.0, 5.0, 10.0]
# accuracies = [67.03, 76.76, 78.38]

# plt.figure(figsize=(6,6))
# plt.plot(epsilons, accuracies, marker='o')
# plt.xlabel("Privacy Budget (ε)")
# plt.ylabel("Accuracy (%)")
# plt.title("Privacy-Accuracy Tradeoff")
# plt.xticks(epsilons)
# plt.savefig("privacy_utility_tradeoff.png")
# plt.close()
# print("Graph saved!")

import matplotlib.pyplot as plt

rounds = list(range(1, 16))

# ─────────────────────────────────────────────────────────────
# Accuracy values per round for each epsilon
# ─────────────────────────────────────────────────────────────

# ε = 1.0 — final accuracy 67.03%
acc_eps1 = [36.1, 38.9, 38.3, 42.2, 43.3,
            48.1, 49.8, 52.1, 50.8, 53.4,
            53.4, 55.1, 59.0, 61.1, 67.03]

# ε = 5.0 — final accuracy 76.76%
acc_eps5 = [36.1, 40.4, 50.2, 55.1, 62.8,
            66.4, 70.3, 70.9, 72.4, 73.6,
            72.9, 73.5, 75.1, 75.7, 76.76]

# ε = 10.0 — final accuracy 78.38%
acc_eps10 = [36.1, 46.0, 54.4, 64.7, 68.5,
             70.4, 71.6, 75.0, 77.0, 77.5,
             77.4, 77.4, 78.0, 79.1, 78.38]

# ─────────────────────────────────────────────────────────────
# Plot
# ─────────────────────────────────────────────────────────────

fig, ax = plt.subplots(figsize=(11, 6))

ax.plot(rounds, acc_eps1,
        marker='o',
        color='red',
        label='DP-FL (ε = 1.0)',
        linewidth=2,
        markersize=5)

ax.plot(rounds, acc_eps5,
        marker='s',
        color='orange',
        label='DP-FL (ε = 5.0)',
        linewidth=2,
        markersize=5)

ax.plot(rounds, acc_eps10,
        marker='^',
        color='steelblue',
        label='DP-FL (ε = 10.0)',
        linewidth=2,
        markersize=5)

# ─────────────────────────────────────────────────────────────
# Formatting
# ─────────────────────────────────────────────────────────────

ax.set_xlabel("Communication Rounds", fontsize=12)
ax.set_ylabel("Accuracy (%)", fontsize=12)
ax.set_title(
    "Communication Round vs Accuracy\n(DP-FL with Different Privacy Budgets)",
    fontsize=13
)
ax.set_xticks(rounds)
ax.legend(fontsize=10, loc='lower right')
ax.grid(False)

plt.tight_layout()
plt.savefig("combined_round_accuracy.png", dpi=150)
plt.close()

print("Graph saved as combined_round_accuracy.png")