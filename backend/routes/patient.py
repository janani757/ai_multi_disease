from flask import Blueprint,request,jsonify

from backend.extensions import db

from backend.models import Patient



patient_bp = Blueprint(
    "patient",
    __name__
)



# GET ALL PATIENTS

@patient_bp.route(
    "/",
    methods=["GET"]
)

def get_patients():


    patients = Patient.query.all()


    result=[]


    for p in patients:


        result.append({

            "id":p.id,

            "name":p.name,

            "age":p.age,

            "gender":p.gender,

            "phone":p.phone,

            "email":p.email,

            "address":p.address,

            "blood_group":p.blood_group

        })


    return jsonify(result)




# ADD PATIENT

@patient_bp.route(
    "/",
    methods=["POST"]
)

def add_patient():


    data=request.json



    patient=Patient(

        name=data["name"],

        age=data["age"],

        gender=data["gender"],

        phone=data["phone"],

        email=data["email"],

        address=data["address"],

        blood_group=data["blood_group"]

    )



    db.session.add(patient)

    db.session.commit()



    return jsonify({

        "message":"Patient Added"

    })





# UPDATE PATIENT

@patient_bp.route(
    "/<int:id>",
    methods=["PUT"]
)

def update_patient(id):


    patient=Patient.query.get_or_404(id)


    data=request.json


    patient.name=data["name"]

    patient.age=data["age"]

    patient.gender=data["gender"]

    patient.phone=data["phone"]

    patient.email=data["email"]

    patient.address=data["address"]

    patient.blood_group=data["blood_group"]



    db.session.commit()



    return jsonify({

        "message":"Patient Updated"

    })





# DELETE PATIENT

@patient_bp.route(
    "/<int:id>",
    methods=["DELETE"]
)

def delete_patient(id):


    patient=Patient.query.get_or_404(id)


    db.session.delete(patient)


    db.session.commit()



    return jsonify({

        "message":"Patient Deleted"

    })