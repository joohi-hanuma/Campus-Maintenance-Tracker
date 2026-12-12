
from flask import Blueprint, request, jsonify
from db import get_db_connection

update_bp = Blueprint("update", __name__)

VALID_STATUSES = ["open", "in_progress", "resolved"]

@update_bp.route("/requests/<int:request_id>/status", methods=["PATCH"])
def update_status(request_id):
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON"}), 400

    status = data.get("status")

    if not isinstance(status, str) or status not in VALID_STATUSES:
        return jsonify({
            "error": "Status must be open, in_progress, or resolved"
        }), 400

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM maintenance_requests WHERE request_id = %s",
            (request_id,)
        )

        existing_request = cursor.fetchone()

        if existing_request is None:
            return jsonify({"error": "Request not found"}), 404

        cursor.execute(
            "UPDATE maintenance_requests SET status = %s WHERE request_id = %s",
            (status, request_id)
        )
        connection.commit()

        cursor.execute(
            "SELECT * FROM maintenance_requests WHERE request_id = %s",
            (request_id,)
        )

        updated_request = cursor.fetchone()
        return jsonify(updated_request), 200

    finally:
        cursor.close()
        connection.close()
