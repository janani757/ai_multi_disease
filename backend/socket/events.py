from backend.socket.socketio_instance import socketio


# ==========================================
# WHEN APPOINTMENT CREATED
# ==========================================

def send_appointment_created(data):

    socketio.emit(
        "appointment_created",
        data
    )


# ==========================================
# WHEN STATUS CHANGED
# ==========================================

def send_status_update(data):

    socketio.emit(
        "appointment_update",
        data
    )


# ==========================================
# GENERAL NOTIFICATION
# ==========================================

def send_notification(message):

    socketio.emit(
        "notification",
        {"message": message}
    )