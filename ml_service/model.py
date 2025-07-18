import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
import joblib

class CropPredictor:
    def __init__(self):
        self.model = None
        self.scaler = StandardScaler()
        
    def train(self, data_path):
        # Load and preprocess data
        df = pd.read_csv(data_path)
        
        # Features and target
        X = df[['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']]
        y = df['yield']
        
        # Scale features
        X_scaled = self.scaler.fit_transform(X)
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X_scaled, y, test_size=0.2, random_state=42
        )
        
        # Train model
        self.model = RandomForestRegressor(
            n_estimators=100,
            random_state=42
        )
        self.model.fit(X_train, y_train)
        
        # Save model and scaler
        joblib.dump(self.model, 'model.joblib')
        joblib.dump(self.scaler, 'scaler.joblib')
        
        return self.model.score(X_test, y_test)
    
    def predict(self, features):
        if self.model is None:
            try:
                self.model = joblib.load('model.joblib')
                self.scaler = joblib.load('scaler.joblib')
            except:
                raise Exception("Model not trained yet!")
        
        # Scale features
        features_scaled = self.scaler.transform(features)
        
        # Make prediction
        prediction = self.model.predict(features_scaled)
        
        return prediction[0]
    
    def get_crop_recommendations(self, soil_params, weather_params):
        """
        Get crop recommendations based on soil and weather parameters
        
        Parameters:
        soil_params: dict with N, P, K, pH
        weather_params: dict with temperature, humidity, rainfall
        
        Returns:
        dict with recommended crops and confidence scores
        """
        features = pd.DataFrame({
            'N': [soil_params['nitrogen']],
            'P': [soil_params['phosphorus']],
            'K': [soil_params['potassium']],
            'temperature': [weather_params['temperature']],
            'humidity': [weather_params['humidity']],
            'ph': [soil_params['ph']],
            'rainfall': [weather_params['rainfall']]
        })
        
        predicted_yield = self.predict(features)
        
        # TODO: Implement crop suitability scoring
        # This is a placeholder
        crops = {
            'rice': 0.85,
            'wheat': 0.75,
            'maize': 0.70
        }
        
        return {
            'predicted_yield': predicted_yield,
            'recommended_crops': crops
        }
