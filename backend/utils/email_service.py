from flask_mail import Mail, Message

mail = Mail()


def init_mail(app):

    app.config["MAIL_SERVER"] = "smtp.gmail.com"
    app.config["MAIL_PORT"] = 587
    app.config["MAIL_USE_TLS"] = True

    app.config["MAIL_USERNAME"] = "your_email@gmail.com"
    app.config["MAIL_PASSWORD"] = "your_app_password"

    mail.init_app(app)


def send_email(to, subject, body):

    msg = Message(
        subject,
        sender="hospital@gmail.com",
        recipients=[to]
    )

    msg.body = body
    mail.send(msg)