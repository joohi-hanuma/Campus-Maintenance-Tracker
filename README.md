# Campus Maintenance Tracker REST API

## 1. Project Description

The Campus Maintenance Tracker is a REST API developed using Python Flask and MySQL.

It helps students report maintenance problems such as broken fans, damaged desks, and faulty lights. Maintenance staff can view the reported requests and update their status.

The system stores all maintenance requests in a MySQL database.

## 2. Technologies Used

- Python
- Flask
- MySQL 8.0
- MySQL Connector
- Postman
- Visual Studio Code

## 3. Project Structure

```text
Campus_Maintenance_Tracker/
├── app.py
├── db.py
├── post.py
├── get.py
├── update.py
├── schema.sql
├── requirements.txt
├── .gitignore
└── README.md
```

## 4. Database Setup

Database name: `campus_maintenance`

Table name: `maintenance_requests`

The table contains:

| Column | Description |
|---|---|
| request_id | Unique request ID |
| location | Location of the issue |
| description | Description of the issue |
| status | Current request status |

Allowed statuses:
- open
- in_progress
- resolved

To create the database and table, execute the `schema.sql` file in MySQL Workbench.

## 5. Installation

Install Python and MySQL.

Create and activate a virtual environment:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install the required packages:

```powershell
pip install -r requirements.txt
```

Create a local `.env` file containing your MySQL connection details. Do not upload this file to GitHub.

```env
DB_HOST=localhost
DB_PORT=330
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=campus_maintenance
```

## 6. Run the Application

Start the Flask application:

```powershell
python app.py
```

The server runs at:

`http://127.0.0.1:5000`

## 7. API Endpoints

### POST – Create Maintenance Request

Endpoint:

`POST /requests`

Sample JSON:

```json
{
    "location": "Block B, Room 204",
    "description": "Ceiling fan is not working"
}
```

Expected response: `201 Created`

### GET – Retrieve All Requests

Endpoint:

`GET /requests`

Returns all maintenance requests.

Expected response: `200 OK`

### GET – Filter Requests by Status

Endpoint:

`GET /requests?status=open`

Returns requests with the specified status.

Expected response: `200 OK`

### PATCH – Update Request Status

Endpoint:

`PATCH /requests/<request_id>/status`

Sample JSON:

```json
{
    "status": "in_progress"
}
```

Expected response: `200 OK`

## 8. Error Handling

The API handles the following errors:

- `400 Bad Request` – Invalid JSON, missing or invalid input, or invalid status.
- `404 Not Found` – Maintenance request ID does not exist.

## 9. Testing

The APIs were tested using Postman.

The following tests were performed:

- Creating maintenance requests.
- Retrieving all maintenance requests.
- Filtering requests by status.
- Updating request status.
- Testing invalid status.
- Testing non-existing request IDs.
- Testing missing description.
- Verifying data persistence after restarting Flask.

## 10. Conclusion

The Campus Maintenance Tracker REST API successfully provides a way to create, retrieve, filter, and update campus maintenance requests. Flask handles the API operations, and MySQL stores the records permanently.


## Homepage and Dashboard

![alt text](<Screenshot 2026-12-12 162248.png>)

## Maintenance Requests Table


![alt text](<Screenshot 2026-12-12 162841.png>)