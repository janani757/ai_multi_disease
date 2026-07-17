from flask import Blueprint, request, jsonify


chatbot_bp = Blueprint(
    "chatbot",
    __name__
)


@chatbot_bp.route("/", methods=["POST"])
def chatbot():

    try:

        data = request.get_json()

        message = data.get("message", "")


        if not message:

            return jsonify({

                "status": "error",

                "message": "Message required"

            }), 400


        reply = generate_reply(message)


        return jsonify({

            "status": "success",

            "message": message,

            "reply": reply

        })


    except Exception as e:

        return jsonify({

            "status": "error",

            "message": str(e)

        }), 500



def generate_reply(message):

    text = message.lower()


    if "diabetes" in text:

        return "Diabetes prediction is available through the AI disease prediction module."


    if "heart" in text or "cardio" in text:

        return "Cardiovascular disease prediction is available through the cardio model."


    if "kidney" in text:

        return "Kidney disease prediction is available through the kidney model."


    if "hello" in text or "hi" in text:

        return "Hello, I am AI Healthcare Assistant. How can I help you?"


    return "Please consult the AI prediction modules or provide more details."