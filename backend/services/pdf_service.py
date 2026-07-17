from reportlab.pdfgen import canvas

def generate_pdf(data):
    file = "report.pdf"
    c = canvas.Canvas(file)

    c.drawString(100, 750, "AI Hospital Report")
    c.drawString(100, 720, f"Disease: {data['disease']}")
    c.drawString(100, 700, f"Result: {data['result']}")
    c.drawString(100, 680, f"Probability: {data['probability']}")

    c.save()
    return file