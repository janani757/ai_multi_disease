import qrcode
import os

def generate_qr(text, filename):

    os.makedirs("backend/pdf/generated", exist_ok=True)

    path = f"backend/pdf/generated/{filename}.png"

    qr = qrcode.make(text)

    qr.save(path)

    return path