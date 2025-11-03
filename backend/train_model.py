import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import joblib
from pathlib import Path
import logging

try:
    from tensorflow import keras
    from tensorflow.keras import layers
    TENSORFLOW_AVAILABLE = True
except ImportError:
    TENSORFLOW_AVAILABLE = False
    print("TensorFlow not available. Please install it: pip install tensorflow")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

ROOT_DIR = Path(__file__).parent
MODEL_DIR = ROOT_DIR / 'model'
MODEL_DIR.mkdir(exist_ok=True)

def train_model():
    """Train the restaurant success prediction model"""
    if not TENSORFLOW_AVAILABLE:
        logger.error("TensorFlow is not installed. Cannot train model.")
        return
    
    # Load dataset
    data_path = ROOT_DIR / 'restaurant_data.csv'
    if not data_path.exists():
        logger.error(f"Dataset not found at {data_path}")
        return
    
    logger.info("Loading dataset...")
    df = pd.read_csv(data_path)
    
    # Select features for training
    feature_columns = [
        'property_size_sqft', 'monthly_rent', 'competitor_density',
        'avg_customer_spending', 'office_proximity', 'residential_proximity',
        'event_frequency', 'weekday_footfall', 'weekend_footfall',
        'evening_footfall', 'rent_affordability_ratio',
        'area_encoded', 'type_encoded'
    ]
    
    X = df[feature_columns].values
    y = df['success_probability'].values
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    
    # Scale features
    logger.info("Scaling features...")
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Build neural network
    logger.info("Building neural network...")
    model = keras.Sequential([
        layers.Input(shape=(X_train_scaled.shape[1],)),
        layers.Dense(64, activation='relu'),
        layers.Dropout(0.2),
        layers.Dense(32, activation='relu'),
        layers.Dropout(0.2),
        layers.Dense(16, activation='relu'),
        layers.Dense(1, activation='sigmoid')
    ])
    
    model.compile(
        optimizer='adam',
        loss='mse',
        metrics=['mae']
    )
    
    # Train model
    logger.info("Training model...")
    history = model.fit(
        X_train_scaled, y_train,
        epochs=50,
        batch_size=32,
        validation_split=0.2,
        verbose=1
    )
    
    # Evaluate
    logger.info("Evaluating model...")
    test_loss, test_mae = model.evaluate(X_test_scaled, y_test, verbose=0)
    logger.info(f"Test MAE: {test_mae:.4f}")
    
    # Save model and scaler
    model_path = MODEL_DIR / 'ann_reg_fixed.h5'
    scaler_path = MODEL_DIR / 'scaler.joblib'
    
    logger.info(f"Saving model to {model_path}")
    model.save(str(model_path))
    
    logger.info(f"Saving scaler to {scaler_path}")
    joblib.dump(scaler, str(scaler_path))
    
    # Compute and save area statistics
    area_stats = df.groupby('area')['success_probability'].mean().to_dict()
    logger.info("Area-wise success rates:")
    for area, rate in area_stats.items():
        logger.info(f"  {area}: {rate:.2%}")
    
    logger.info("Training complete!")

if __name__ == '__main__':
    train_model()
