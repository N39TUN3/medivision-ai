from flask import Flask, request, jsonify
from flask_cors import CORS
from model_inference import predict

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

@app.route('/')
def hello():
    return 'MediVision AI backend running!'

@app.route('/api/brain-tumor/analyze', methods=['POST'])
def analyze_brain_tumor():
    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400
    image = request.files['image'].read()
    result = predict(image)
    return jsonify(result)

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=3000, debug=True)


