import tensorflow as tf
import numpy as np
from PIL import Image
import io

# Path to your trained model file
MODEL_PATH = "C:\\Users\\anshu\\medivision_ai\\backend\\models\\brain_tumor_cnn.h5"

model = tf.keras.models.load_model(MODEL_PATH)

def preprocess_image(image_bytes):
    # Open image, convert to RGB, resize to model input size, and scale pixels to [0, 1]
    img = Image.open(io.BytesIO(image_bytes)).convert('RGB').resize((224, 224))
    img_array = np.array(img) / 255.0  # Rescale pixels
    img_array = img_array.reshape(1, 224, 224, 3)  # Model input shape: (1, 224, 224, 3)
    return img_array

def predict(image_bytes):
    img_array = preprocess_image(image_bytes)
    pred = model.predict(img_array)  # shape (1, 2)
    prob_no_tumor = float(pred[0][0])  # first value
    prob_tumor = float(pred[0][1])     # second value
    label = "Tumor" if prob_tumor > prob_no_tumor else "No Tumor"
     # probability for class 1 (tumor)
    return {
        "probability_tumor": prob_tumor,
        "probability_no_tumor": prob_no_tumor,
        "prediction": label,
        "heatmap_url": "https://via.placeholder.com/150"
    }

