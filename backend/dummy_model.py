# backend/dummy_model.py

def predict(image_bytes):
    # This is just a dummy function. Replace later with real ML prediction.
    return {
        "probability_tumor": 0.1,
        "probability_no_tumor": 0.9,
        "heatmap_url": "https://via.placeholder.com/150"
    }
