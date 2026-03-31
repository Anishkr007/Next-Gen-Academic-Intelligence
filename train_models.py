import pandas as pd
import numpy as np
import joblib
import os
import json

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from xgboost import XGBRegressor
from sklearn.metrics import mean_squared_error, r2_score, accuracy_score, precision_score, recall_score, f1_score

def synthesize_placement(df):
    np.random.seed(42)
    # Higher GPA, Higher StudyTime, lower Absences -> Higher Placement score
    score = (
        (df['GPA'] / 4.0) * 0.4 +
        (df['StudyTimeWeekly'] / 20.0) * 0.3 + 
        (df['Extracurricular'] * 0.1) +
        (df['Volunteering'] * 0.05) -
        (df['Absences'] / 30.0) * 0.2 +
        0.1 # Base bias
    )
    score += np.random.normal(0, 0.05, len(df))
    df['PlacementProb'] = np.clip(score, 0, 1)
    # Set a threshold for Placement Status (e.g. 0.6 probability)
    df['PlacementStatus'] = (df['PlacementProb'] >= 0.6).astype(int)
    return df

def main():
    print("Loading data...")
    df = pd.read_csv('Student_performance_data.csv')
    df = synthesize_placement(df)
    
    # Save the processed dataset with the placement targets for the dashboard
    if not os.path.exists('data'):
        os.makedirs('data')
    df.to_csv('data/processed_student_data.csv', index=False)
    
    # Prepare features and targets
    features = [c for c in df.columns if c not in ['StudentID', 'GPA', 'PlacementProb', 'PlacementStatus', 'GradeClass']]
    X = df[features]
    y_cgpa = df['GPA']
    y_placement = df['PlacementStatus']
    
    X_train, X_test, y_cgpa_train, y_cgpa_test = train_test_split(X, y_cgpa, test_size=0.2, random_state=42)
    _, _, y_place_train, y_place_test = train_test_split(X, y_placement, test_size=0.2, random_state=42)
    
    print("Training Regression Models for CGPA...")
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Dump the scaler
    if not os.path.exists('models'):
        os.makedirs('models')
    joblib.dump(scaler, 'models/scaler.pkl')
    
    # Save feature names
    with open('models/feature_names.json', 'w') as f:
        json.dump(features, f)
        
    models_cgpa = {
        'Linear Regression': LinearRegression(),
        'Random Forest': RandomForestRegressor(random_state=42, n_estimators=100),
        'XGBoost': XGBRegressor(random_state=42)
    }
    
    best_cgpa_model = None
    best_r2 = -float('inf')
    best_cgpa_model_name = ""
    
    results = []
    
    for name, model in models_cgpa.items():
        model.fit(X_train_scaled, y_cgpa_train)
        preds = model.predict(X_test_scaled)
        mse = mean_squared_error(y_cgpa_test, preds)
        rmse = np.sqrt(mse)
        r2 = r2_score(y_cgpa_test, preds)
        results.append({'Model': name, 'Task': 'CGPA Prediction', 'Metric 1': f'R2: {r2:.4f}', 'Metric 2': f'RMSE: {rmse:.4f}'})
        print(f"{name} - R2: {r2:.4f}, RMSE: {rmse:.4f}")
        
        if r2 > best_r2:
            best_r2 = r2
            best_cgpa_model_name = name
            best_cgpa_model = model
            
    print(f"Saving best CGPA model: {best_cgpa_model_name}")
    joblib.dump(best_cgpa_model, 'models/best_cgpa_model.pkl')
    
    print("\nTraining Classification Models for Placement...")
    models_placement = {
        'Logistic Regression': LogisticRegression(random_state=42),
        'Random Forest Classifier': RandomForestClassifier(random_state=42, n_estimators=100)
    }
    
    best_place_model = None
    best_f1 = -1
    best_place_model_name = ""
    
    for name, model in models_placement.items():
        model.fit(X_train_scaled, y_place_train)
        preds = model.predict(X_test_scaled)
        acc = accuracy_score(y_place_test, preds)
        f1 = f1_score(y_place_test, preds, zero_division=0)
        results.append({'Model': name, 'Task': 'Placement Prediction', 'Metric 1': f'Acc: {acc:.4f}', 'Metric 2': f'F1: {f1:.4f}'})
        print(f"{name} - Accuracy: {acc:.4f}, F1: {f1:.4f}")
        
        if f1 > best_f1:
            best_f1 = f1
            best_place_model_name = name
            best_place_model = model
            
    print(f"Saving best Placement model: {best_place_model_name}")
    joblib.dump(best_place_model, 'models/best_placement_model.pkl')
    
    results_df = pd.DataFrame(results)
    print("\nModel Evaluation Summary:\n")
    print(results_df)
    results_df.to_csv('models/evaluation_results.csv', index=False)
    print("\nModels and results saved to models/ directory successfully.")

if __name__ == "__main__":
    main()
