def get_reply(msg):
    msg = msg.lower()

    if "fever" in msg:
        return "Possible viral infection. Take rest and fluids."
    elif "chest pain" in msg:
        return "Serious symptom. Consult doctor immediately."
    elif "headache" in msg:
        return "Could be stress or dehydration."
    else:
        return "Please describe symptoms clearly."