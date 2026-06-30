# import pandas as pd
# import numpy as np
# from sklearn.model_selection import train_test_split
# from sklearn.preprocessing import StandardScaler

# # Column names for all 4 datasets
# cols = ['age','sex','cp','trestbps','chol','fbs','restecg',
#         'thalach','exang','oldpeak','slope','ca','thal','target']

# # ─── Step 1: Load all 4 hospital datasets ───────────────────────────────────
# cleveland   = pd.read_csv('data/processed.cleveland.data',   names=cols, na_values='?')
# hungarian   = pd.read_csv('data/processed.hungarian.data',   names=cols, na_values='?')
# switzerland = pd.read_csv('data/processed.switzerland.data', names=cols, na_values='?')
# va          = pd.read_csv('data/processed.va.data',          names=cols, na_values='?')

# hospitals = {
#     'Cleveland'  : cleveland,
#     'Hungarian'  : hungarian,
#     'Switzerland': switzerland,
#     'VA'         : va
# }

# # ─── Step 2: Clean — binarize target + fill missing values ──────────────────
# for name, df in hospitals.items():
#     df['target'] = (df['target'] > 0).astype(int)   # 0 = no disease, 1 = disease
#     df.fillna(df.median(), inplace=True)
#     print(f"{name}: {len(df)} patients | Disease: {df['target'].sum()} | Healthy: {(df['target']==0).sum()}")

# # ─── Step 3: Split each hospital into Train / Val / Test ────────────────────
# def split_data(df):
#     X = df.drop('target', axis=1).values
#     y = df['target'].values

#     # 80% train+val, 20% test
#     X_tv, X_test, y_tv, y_test = train_test_split(
#         X, y, test_size=0.2, random_state=42, stratify=y)

#     # 70% train, 10% val  (0.125 x 80% = 10%)
#     X_train, X_val, y_train, y_val = train_test_split(
#         X_tv, y_tv, test_size=0.125, random_state=42, stratify=y_tv)

#     return X_train, X_val, X_test, y_train, y_val, y_test

# # ─── Step 4: Scale features ─────────────────────────────────────────────────
# def scale_data(X_train, X_val, X_test):
#     scaler = StandardScaler()
#     X_train = scaler.fit_transform(X_train)  # fit ONLY on train
#     X_val   = scaler.transform(X_val)
#     X_test  = scaler.transform(X_test)
#     return X_train, X_val, X_test, scaler

# # ─── Step 5: Process all hospitals ──────────────────────────────────────────
# hospital_data = {}

# for name, df in hospitals.items():
#     X_train, X_val, X_test, y_train, y_val, y_test = split_data(df)
#     X_train, X_val, X_test, scaler = scale_data(X_train, X_val, X_test)

#     hospital_data[name] = {
#         'X_train': X_train, 'y_train': y_train,
#         'X_val'  : X_val,   'y_val'  : y_val,
#         'X_test' : X_test,  'y_test' : y_test,
#         'scaler' : scaler
#     }

#     print(f"{name} → Train: {len(X_train)} | Val: {len(X_val)} | Test: {len(X_test)}")

# print("\n✅ Preprocessing complete! Data ready for Federated Learning.")
# print("cp:", sorted(cleveland['cp'].unique()))
# print("slope:", sorted(cleveland['slope'].dropna().unique()))
# print("thal:", sorted(cleveland['thal'].dropna().unique()))
# print("ca:", sorted(cleveland['ca'].dropna().unique()))



import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# Column names for all 4 datasets
cols = ['age','sex','cp','trestbps','chol','fbs','restecg',
        'thalach','exang','oldpeak','slope','ca','thal','target']

# ─── Step 1: Load all 4 hospital datasets ───────────────────────────────────
cleveland   = pd.read_csv('data/processed.cleveland.data',   names=cols, na_values='?')
hungarian   = pd.read_csv('data/processed.hungarian.data',   names=cols, na_values='?')
switzerland = pd.read_csv('data/processed.switzerland.data', names=cols, na_values='?')
va          = pd.read_csv('data/processed.va.data',          names=cols, na_values='?')

hospitals = {
    'Cleveland'  : cleveland,
    'Hungarian'  : hungarian,
    'Switzerland': switzerland,
    'VA'         : va
}

# ─── Step 2: Clean — binarize target + fill missing values ──────────────────
for name, df in hospitals.items():
    df['target'] = (df['target'] > 0).astype(int)   # 0 = no disease, 1 = disease
    df.fillna(df.median(), inplace=True)
    print(f"{name}: {len(df)} patients | Disease: {df['target'].sum()} | Healthy: {(df['target']==0).sum()}")

# ─── Step 3: Split each hospital into Train / Val / Test ────────────────────
def split_data(df):
    X = df.drop('target', axis=1).values
    y = df['target'].values

    # 80% train+val, 20% test
    X_tv, X_test, y_tv, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y)

    # 70% train, 10% val  (0.125 x 80% = 10%)
    X_train, X_val, y_train, y_val = train_test_split(
        X_tv, y_tv, test_size=0.125, random_state=42, stratify=y_tv)

    return X_train, X_val, X_test, y_train, y_val, y_test

# ─── Step 4: Scale features ─────────────────────────────────────────────────
def scale_data(X_train, X_val, X_test):
    scaler = StandardScaler()
    X_train = scaler.fit_transform(X_train)  # fit ONLY on train
    X_val   = scaler.transform(X_val)
    X_test  = scaler.transform(X_test)
    return X_train, X_val, X_test, scaler

# ─── Step 5: Process all hospitals ──────────────────────────────────────────
hospital_data = {}

# Collect raw unscaled X_train from each hospital first
raw_X_trains = []

for name, df in hospitals.items():
    X_train, X_val, X_test, y_train, y_val, y_test = split_data(df)
    raw_X_trains.append(X_train)  # save raw before scaling
    X_train, X_val, X_test, scaler = scale_data(X_train, X_val, X_test)

    hospital_data[name] = {
        'X_train': X_train, 'y_train': y_train,
        'X_val'  : X_val,   'y_val'  : y_val,
        'X_test' : X_test,  'y_test' : y_test,
        'scaler' : scaler
    }

    print(f"{name} → Train: {len(X_train)} | Val: {len(X_val)} | Test: {len(X_test)}")

# ─── Step 6: Fit and save global scaler on all raw training data ─────────────
X_raw_all = np.concatenate(raw_X_trains)
global_scaler = StandardScaler()
global_scaler.fit(X_raw_all)
joblib.dump(global_scaler, "scaler.pkl")
print("\n✅ Global scaler saved as scaler.pkl!")

print("\n✅ Preprocessing complete! Data ready for Federated Learning.")
print("cp:", sorted(cleveland['cp'].unique()))
print("slope:", sorted(cleveland['slope'].dropna().unique()))
print("thal:", sorted(cleveland['thal'].dropna().unique()))
print("ca:", sorted(cleveland['ca'].dropna().unique()))