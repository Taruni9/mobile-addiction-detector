import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib

# Load dataset
data = pd.read_csv("data.csv")

# 🔥 Select only required columns
data = data[[
    "Daily_Screen_Time_Hours",
    "Phone_Unlocks_Per_Day",
    "Social_Media_Usage_Hours",
    "Gaming_Usage_Hours",
    "Sleep_Hours",
    "Push_Notifications_Per_Day",
    "Self_Reported_Addiction_Level"
]]

# 🔥 Rename columns to match your frontend
data.rename(columns={
    "Daily_Screen_Time_Hours": "screen_time",
    "Phone_Unlocks_Per_Day": "unlock",
    "Social_Media_Usage_Hours": "social_media",
    "Gaming_Usage_Hours": "gaming",
    "Sleep_Hours": "sleep",
    "Push_Notifications_Per_Day": "notifications",
    "Self_Reported_Addiction_Level": "addiction"
}, inplace=True)

# 🔥 Add missing columns (not in dataset)
data["app_opens"] = data["unlock"]   # approximate
data["battery"] = 50  # default value

# 🔥 Remove missing values
data.dropna(inplace=True)

# Features & target
X = data.drop("addiction", axis=1)
y = data["addiction"]

# Encode target
le = LabelEncoder()
y = le.fit_transform(y)

# Train model
model = RandomForestClassifier()
model.fit(X, y)

# Save model
joblib.dump(model, "model.pkl")
joblib.dump(le, "encoder.pkl")

print("Model trained successfully with real dataset!")