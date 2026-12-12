
from flask import Blueprint, request, jsonify
from db import get_db_connection

get_bp = Blueprint("get", __name__)

VALID_STATUSES = ["open", "in_progress", "resolved"]

@get_bp.route("/requests", methods=["GET"])
def get_requests():
    status = request.args.get("status")

    if status and status not in VALID_STATUSES:
        return jsonify({"error": "Invalid status"}), 400

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        if status:
            cursor.execute(
                "SELECT * FROM maintenance_requests WHERE status = %s",
                (status,)
            )
        else:
            cursor.execute("SELECT * FROM maintenance_requests")

        requests = cursor.fetchall()
        return jsonify(requests), 200

    finally:
        cursor.close()
        connection.close()
