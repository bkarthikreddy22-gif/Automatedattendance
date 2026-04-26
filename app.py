import numpy as np
import os
from flask import Flask, request, jsonify
import cv2
import sqlite3
from datetime import datetime

app = Flask(__name__)

# -------------------------------
# 📌 LOAD FACE DETECTOR
# -------------------------------
face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
)

# -------------------------------
# 📌 CREATE RECOGNIZER
# -------------------------------
recognizer = cv2.face.LBPHFaceRecognizer_create()

# ✅ Load trained model if exists
if os.path.exists("backend/model.yml"):
    recognizer.read("backend/model.yml")


# -------------------------------
# 📌 DATABASE FUNCTIONS
# -------------------------------
def get_student_name(student_id):
    conn = sqlite3.connect('backend/database.db')
    cursor = conn.cursor()

    cursor.execute("SELECT name FROM students WHERE student_id=?", (student_id,))
    result = cursor.fetchone()

    conn.close()

    if result:
        return result[0]
    return "Unknown"


def save_attendance(student_id, name):
    conn = sqlite3.connect('backend/database.db')
    cursor = conn.cursor()

    today = str(datetime.now().date())

    # ❌ Prevent duplicate
    cursor.execute(
        "SELECT * FROM attendance WHERE student_id=? AND date=?",
        (student_id, today)
    )

    result = cursor.fetchone()

    if result:
        conn.close()
        return "already_marked"

    now = datetime.now()

    cursor.execute(
        "INSERT INTO attendance (student_id, name, date, time) VALUES (?, ?, ?, ?)",
        (student_id, name, now.date(), now.time())
    )

    conn.commit()
    conn.close()

    return "marked"


# -------------------------------
# 📌 REGISTER (SAVE FACE IMAGES)
# -------------------------------
@app.route('/register', methods=['POST'])
def register():

    student_id = request.form['student_id']
    name = request.form['name']
    file = request.files['image']

    path = f'backend/dataset/{student_id}'
    os.makedirs(path, exist_ok=True)

    image_path = f"{path}/{len(os.listdir(path))}.jpg"
    file.save(image_path)

    return jsonify({"msg": "image saved"})


# -------------------------------
# 📌 TRAIN MODEL
# -------------------------------
def train_model():

    faces = []
    labels = []

    dataset_path = "backend/dataset"

    for student_id in os.listdir(dataset_path):

        student_path = os.path.join(dataset_path, student_id)

        for img_name in os.listdir(student_path):

            img_path = os.path.join(student_path, img_name)

            img = cv2.imread(img_path)
            gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

            detected_faces = face_cascade.detectMultiScale(gray, 1.3, 5)

            for (x, y, w, h) in detected_faces:
                faces.append(gray[y:y+h, x:x+w])
                labels.append(int(student_id))

    recognizer.train(faces, np.array(labels))
    recognizer.save("backend/model.yml")

    print("✅ Model Trained")


@app.route('/train', methods=['GET'])
def train():
    train_model()
    return jsonify({"msg": "Model trained"})


# -------------------------------
# 📌 RECOGNIZE FACE
# -------------------------------
@app.route('/recognize', methods=['POST'])
def recognize():

    file = request.files['image']

    # ✅ Correct image decoding
    file_bytes = file.read()
    np_arr = np.frombuffer(file_bytes, np.uint8)
    img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    faces = face_cascade.detectMultiScale(gray, 1.3, 5)

    for (x, y, w, h) in faces:
        face = gray[y:y+h, x:x+w]

        # ✅ REAL ML prediction
        label, confidence = recognizer.predict(face)

        print("Confidence:", confidence)

        if confidence < 100:

            name = get_student_name(label)

            status = save_attendance(label, name)

            return jsonify({
                "status": "present",
                "name": name,
                "attendance": status
            })

    return jsonify({"status": "unknown"})


# -------------------------------
# 📌 RUN SERVER
# -------------------------------
if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5000, debug=True)