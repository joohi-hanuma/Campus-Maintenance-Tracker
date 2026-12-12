
from flask import Blueprint, request, jsonify
from db import get_db_connection

post_bp = Blueprint("post", __name__)

@post_bp.route("/requests", methods=["POST"])
def create_request():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON"}), 400

    location = data.get("location")
    description = data.get("description")

    if not isinstance(location, str) or not location.strip():
        return jsonify({"error": "Location is required"}), 400

    if not isinstance(description, str) or not description.strip():
        return jsonify({"error": "Description is required"}), 400

    if len(location.strip()) > 100:
        return jsonify({"error": "Location must not exceed 100 characters"}), 400

    if len(description.strip()) > 255:
        return jsonify({"error": "Description must not exceed 255 characters"}), 400

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        query = """
            INSERT INTO maintenance_requests (location, description)
            VALUES (%s, %s)
        """
        cursor.execute(query, (location.strip(), description.strip()))
        connection.commit()

        request_id = cursor.lastrowid

        cursor.execute(
            "SELECT * FROM maintenance_requests WHERE request_id = %s",
            (request_id,)
        )
        new_request = cursor.fetchone()

        return jsonify(new_request), 201

    finally:
        cursor.close()
        connection.close()
