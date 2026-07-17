from flask import Blueprint,request,jsonify

from backend.extensions import db

from backend.models import Appointment,Patient,Doctor



appointment_bp=Blueprint(
    "appointment",
    __name__
)



@appointment_bp.route("/",methods=["GET"])
def get_appointments():


    appointments=Appointment.query.all()


    result=[]


    for a in appointments:


        patient=Patient.query.get(a.patient_id)

        doctor=Doctor.query.get(a.doctor_id)



        result.append({

            "id":a.id,

            "patient_id":a.patient_id,

            "patient_name":
                patient.name if patient else "Unknown",


            "doctor_id":a.doctor_id,

            "doctor_name":
                doctor.name if doctor else "Unknown",


            "date":a.date,

            "time":a.time,

            "status":a.status

        })


    return jsonify(result)





@appointment_bp.route("/",methods=["POST"])
def add_appointment():


    data=request.json



    appointment=Appointment(

        patient_id=data["patient_id"],

        doctor_id=data["doctor_id"],

        date=data["date"],

        time=data["time"],

        status="Pending"

    )


    db.session.add(appointment)

    db.session.commit()



    return jsonify({

        "message":"Appointment Booked"

    })






@appointment_bp.route(
"/<int:id>",
methods=["PUT"]
)

def update_status(id):


    appointment=Appointment.query.get_or_404(id)


    data=request.json


    appointment.status=data["status"]


    db.session.commit()



    return jsonify({

        "message":"Updated"

    })






@appointment_bp.route(
"/<int:id>",
methods=["DELETE"]
)

def delete_appointment(id):


    appointment=Appointment.query.get_or_404(id)


    db.session.delete(appointment)


    db.session.commit()



    return jsonify({

        "message":"Deleted"

    })