from flask import Flask, request, jsonify
import joblib
import numpy as np
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load model and encoder
model = joblib.load("model.pkl")
encoder = joblib.load("encoder.pkl")

# Home route
@app.route('/')
def home():
    return "API Running"

# Prediction route
@app.route('/predict', methods=['POST'])
def predict():
    data = request.json

    # Extract features
    features = [
        data['screen_time'],
        data['app_opens'],
        data['social_media'],
        data['gaming'],
        data['sleep'],
        data['notifications'],
        data['battery'],
        data['unlock']
    ]

    features = np.array(features).reshape(1, -1)

    prediction = model.predict(features)
    result = encoder.inverse_transform(prediction)

    return jsonify({"prediction": result[0]})

# Run server
if __name__ == '__main__':
    app.run(debug=True)