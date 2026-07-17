from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Image,
    Table,
    TableStyle
)

from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet

from backend.pdf.qr import generate_qr

import datetime
import os


def generate_pdf(patient, prediction, shap_values):

    os.makedirs("backend/generated_reports", exist_ok=True)

    filename = f"backend/generated_reports/report_{patient.id}.pdf"

    doc = SimpleDocTemplate(filename)

    styles = getSampleStyleSheet()

    story = []

    logo = Image("backend/pdf/hospital_logo.png")

    logo.drawHeight = 70

    logo.drawWidth = 70

    story.append(logo)

    story.append(

        Paragraph(

            "<b>AI Multi Disease Hospital Report</b>",

            styles["Title"]

        )

    )

    story.append(Spacer(1,20))

    patient_table = Table([

        ["Patient ID",patient.id],

        ["Name",patient.name],

        ["Age",patient.age],

        ["Gender",patient.gender],

        ["Doctor",patient.doctor]

    ])

    patient_table.setStyle(TableStyle([

        ("GRID",(0,0),(-1,-1),1,colors.black),

        ("BACKGROUND",(0,0),(-1,0),colors.lightgrey)

    ]))

    story.append(patient_table)

    story.append(Spacer(1,20))

    prediction_table = Table([

        ["Disease",prediction["disease"]],

        ["Prediction",

         "Positive" if prediction["prediction"] else "Negative"],

        ["Probability",

         str(prediction["probability"])+" %"],

        ["Timestamp",

         datetime.datetime.now().strftime("%d-%m-%Y %H:%M")]

    ])

    prediction_table.setStyle(TableStyle([

        ("GRID",(0,0),(-1,-1),1,colors.black),

        ("BACKGROUND",(0,0),(-1,0),colors.beige)

    ]))

    story.append(prediction_table)

    story.append(Spacer(1,20))

    story.append(

        Paragraph(

            "<b>Top SHAP Features</b>",

            styles["Heading2"]

        )

    )

    for item in shap_values[:5]:

        story.append(

            Paragraph(

                f"{item['feature']} : {item['importance']}",

                styles["BodyText"]

            )

        )

    story.append(Spacer(1,20))

    qr = generate_qr(

        f"Patient:{patient.id}",

        f"qr_{patient.id}"

    )

    story.append(Image(qr,width=90,height=90))

    story.append(Spacer(1,20))

    sign = Image(

        "backend/pdf/doctor_sign.png",

        width=140,

        height=50

    )

    story.append(sign)

    story.append(

        Paragraph(

            "Doctor Signature",

            styles["BodyText"]

        )

    )

    doc.build(story)

    return filename