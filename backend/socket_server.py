from flask_socketio import SocketIO

socketio = SocketIO(
    cors_allowed_origins="*",
    async_mode="eventlet"
)


@socketio.on("connect")
def handle_connect():
    print("Socket client connected")


@socketio.on("disconnect")
def handle_disconnect():
    print("Socket client disconnected")