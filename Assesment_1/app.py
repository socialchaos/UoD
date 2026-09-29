from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

DB_NAME = "patients.db"


def get_db_connection():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db_connection()
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS patients (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            patientId TEXT UNIQUE NOT NULL,
            patientFirstName TEXT,
            patientLastName TEXT,
            patientDateOfBirth TEXT,
            patientHeight TEXT,
            patientWeight TEXT,
            patientSex TEXT,
            patientMobile TEXT,
            patientEmail TEXT,
            patientHistory TEXT,
            patientBmi TEXT,
            patientBmiCat TEXT
        )
        """
    )
    conn.commit()
    conn.close()


@app.route("/patients", methods=["GET"])
def get_patients():
    conn = get_db_connection()
    patients = conn.execute("SELECT * FROM patients ORDER BY id DESC").fetchall()
    conn.close()
    return jsonify([dict(patient) for patient in patients])


@app.route("/patients", methods=["POST"])
def save_patient():
    data = request.get_json(silent=True) or {}

    patient_id = data.get("patientId", "").strip()
    first_name = data.get("patientFirstName", "").strip()

    if not patient_id:
        return jsonify({"error": "Patient ID is required"}), 400

    if not first_name:
        return jsonify({"error": "First name is required"}), 400

    conn = get_db_connection()
    try:
        conn.execute(
            """
            INSERT INTO patients (
                patientId,
                patientFirstName,
                patientLastName,
                patientDateOfBirth,
                patientHeight,
                patientWeight,
                patientSex,
                patientMobile,
                patientEmail,
                patientHistory,
                patientBmi,
                patientBmiCat
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                patient_id,
                data.get("patientFirstName", ""),
                data.get("patientLastName", ""),
                data.get("patientDateOfBirth", ""),
                data.get("patientHeight", ""),
                data.get("patientWeight", ""),
                data.get("patientSex", ""),
                data.get("patientMobile", ""),
                data.get("patientEmail", ""),
                data.get("patientHistory", ""),
                data.get("patientBmi", ""),
                data.get("patientBmiCat", ""),
            ),
        )
        conn.commit()
        return jsonify({"message": "Patient saved successfully"}), 201
    except sqlite3.IntegrityError:
        return jsonify({"error": "Patient ID must be unique"}), 409
    finally:
        conn.close()


init_db()


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
