from reportlab.platypus import *

from reportlab.lib.styles import getSampleStyleSheet


def build_prediction_pdf(filename,data):

    styles=getSampleStyleSheet()

    doc=SimpleDocTemplate(filename)

    story=[]

    story.append(

        Paragraph(

            "Prediction Report",

            styles["Heading1"]

        )

    )

    for row in data:

        story.append(

            Paragraph(

                str(row),

                styles["BodyText"]

            )

        )

    doc.build(story)