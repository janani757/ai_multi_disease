from flask import Blueprint,request,jsonify

from backend.extensions import db

from backend.models import Doctor



doctor_bp=Blueprint(
    "doctor",
    __name__
)



@doctor_bp.route("/",methods=["GET"])
def get_doctors():


    doctors=Doctor.query.all()

    result=[]


    for d in doctors:

        result.append({

            "id":d.id,

            "name":d.name,

            "specialization":d.specialization,

            "experience":d.experience,

            "phone":d.phone,

            "email":d.email,

            "availability":d.availability

        })


    return jsonify(result)





@doctor_bp.route("/",methods=["POST"])
def add_doctor():


    data=request.json


    doctor=Doctor(

        name=data["name"],

        specialization=data["specialization"],

        experience=data["experience"],

        phone=data["phone"],

        email=data["email"],

        availability=data["availability"]

    )


    db.session.add(doctor)

    db.session.commit()


    return jsonify({

        "message":"Doctor Added"

    })






@doctor_bp.route("/<int:id>",methods=["PUT"])
def update_doctor(id):


    doctor=Doctor.query.get_or_404(id)


    data=request.json


    doctor.name=data["name"]

    doctor.specialization=data["specialization"]

    doctor.experience=data["experience"]

    doctor.phone=data["phone"]

    doctor.email=data["email"]

    doctor.availability=data["availability"]



    db.session.commit()


    return jsonify({

        "message":"Doctor Updated"

    })






@doctor_bp.route("/<int:id>",methods=["DELETE"])
def delete_doctor(id):


    doctor=Doctor.query.get_or_404(id)


    db.session.delete(doctor)


    db.session.commit()



    return jsonify({

        "message":"Doctor Deleted"

    })