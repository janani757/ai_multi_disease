from flask import Blueprint, send_file
from backend.models import PredictionHistory
import pandas as pd
import tempfile

from reportlab.platypus import SimpleDocTemplate, Table

report_bp=Blueprint("reports",__name__)


def get_dataframe():

    history=PredictionHistory.query.all()

    rows=[]

    for h in history:

        rows.append({

            "Patient ID":h.patient_id,

            "Disease":h.disease,

            "Prediction":"Positive" if h.prediction else "Negative",

            "Probability":h.probability,

            "Risk":h.risk,

            "Recommendation":h.recommendation

        })

    columns=[

        "Patient ID",

        "Disease",

        "Prediction",

        "Probability",

        "Risk",

        "Recommendation"

    ]

    return pd.DataFrame(rows,columns=columns)


@report_bp.route("/csv")
def csv():

    df=get_dataframe()

    temp=tempfile.NamedTemporaryFile(delete=False,suffix=".csv")

    df.to_csv(temp.name,index=False)

    return send_file(

        temp.name,

        as_attachment=True,

        download_name="Prediction_Report.csv"

    )


@report_bp.route("/excel")
def excel():

    df=get_dataframe()

    temp=tempfile.NamedTemporaryFile(delete=False,suffix=".xlsx")

    df.to_excel(temp.name,index=False)

    return send_file(

        temp.name,

        as_attachment=True,

        download_name="Prediction_Report.xlsx"

    )


@report_bp.route("/pdf")
def pdf():

    df=get_dataframe()

    temp=tempfile.NamedTemporaryFile(delete=False,suffix=".pdf")

    pdf=SimpleDocTemplate(temp.name)

    if df.empty:

        data=[

            ["No Prediction History Available"]

        ]

    else:

        data=[df.columns.tolist()] + df.values.tolist()

    table=Table(data)

    pdf.build([table])

    return send_file(

        temp.name,

        as_attachment=True,

        download_name="Prediction_Report.pdf"

    )