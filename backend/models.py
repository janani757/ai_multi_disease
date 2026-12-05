
from backend.extensions import db


# ==========================================
# USER MODEL
# ==========================================

class User(db.Model):

    __tablename__ = "users"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    username = db.Column(
        db.String(100),
        unique=True,
        nullable=False
    )

    password = db.Column(
        db.String(255),
        nullable=False
    )

    role = db.Column(
        db.String(50),
        nullable=False,
        default="Patient"
    )

    created_at = db.Column(
        db.DateTime,
        server_default=db.func.now()
    )

    # One User can have one Patient profile
    patient = db.relationship(
        "Patient",
        back_populates="user",
        uselist=False
    )


# ==========================================
# PATIENT MODEL
# ==========================================

class Patient(db.Model):

    __tablename__ = "patients"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    # Link Patient profile with User account
    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        unique=True,
        nullable=True
    )

    name = db.Column(
        db.String(100),
        nullable=False
    )

    age = db.Column(
        db.Integer
    )

    gender = db.Column(
        db.String(20)
    )

    phone = db.Column(
        db.String(20)
    )

    email = db.Column(
        db.String(120)
    )

    address = db.Column(
        db.Text
    )

    blood_group = db.Column(
        db.String(10)
    )

    created_at = db.Column(
        db.DateTime,
        server_default=db.func.now()
    )

    user = db.relationship(
        "User",
        back_populates="patient"
    )


# ==========================================
# DOCTOR MODEL
# ==========================================

class Doctor(db.Model):

    __tablename__ = "doctors"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    name = db.Column(
        db.String(100),
        nullable=False
    )

    specialization = db.Column(
        db.String(100)
    )

    experience = db.Column(
        db.Integer
    )

    phone = db.Column(
        db.String(20)
    )

    email = db.Column(
        db.String(120)
    )

    availability = db.Column(
        db.String(100)
    )

    created_at = db.Column(
        db.DateTime,
        server_default=db.func.now()
    )


# ==========================================
# APPOINTMENT MODEL
# ==========================================

class Appointment(db.Model):

    __tablename__ = "appointments"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    patient_id = db.Column(
        db.Integer,
        db.ForeignKey("patients.id"),
        nullable=False
    )

    doctor_id = db.Column(
        db.Integer,
        db.ForeignKey("doctors.id"),
        nullable=False
    )

    date = db.Column(
        db.String(50)
    )

    time = db.Column(
        db.String(50)
    )

    status = db.Column(
        db.String(50),
        default="Pending"
    )

    created_at = db.Column(
        db.DateTime,
        server_default=db.func.now()
    )

    patient = db.relationship(
        "Patient",
        backref="appointments"
    )

    doctor = db.relationship(
        "Doctor",
        backref="appointments"
    )


# ==========================================
# PREDICTION HISTORY MODEL
# ==========================================

class PredictionHistory(db.Model):

    __tablename__ = "prediction_history"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    patient_id = db.Column(
        db.Integer,
        db.ForeignKey("patients.id"),
        nullable=False
    )

    disease = db.Column(
        db.String(100)
    )

    prediction = db.Column(
        db.String(100)
    )

    probability = db.Column(
        db.Float
    )

    risk = db.Column(
        db.String(50)
    )

    recommendation = db.Column(
        db.Text
    )

    created_at = db.Column(
        db.DateTime,
        server_default=db.func.now()
    )

    patient = db.relationship(
        "Patient",
        backref="prediction_history"
    )

# ==========================================
# PATIENT MONITORING MODEL
# ==========================================

class MonitoringRecord(db.Model):

    __tablename__ = "monitoring_records"

    id = db.Column(db.Integer, primary_key=True)

    patient_id = db.Column(
        db.Integer,
        db.ForeignKey("patients.id"),
        nullable=False,
        index=True
    )

    heart_rate = db.Column(db.Float)
    systolic_bp = db.Column(db.Float)
    diastolic_bp = db.Column(db.Float)
    temperature = db.Column(db.Float)
    spo2 = db.Column(db.Float)

    notes = db.Column(db.Text)

    recorded_at = db.Column(
        db.DateTime,
        server_default=db.func.now(),
        index=True
    )

    patient = db.relationship(
        "Patient",
        backref="monitoring_records"
    )

