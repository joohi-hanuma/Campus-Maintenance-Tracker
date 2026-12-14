
const API_URL = "/requests";

// Handle API responses safely
async function handleResponse(response) {
    const responseText = await response.text();

    let result;

    try {
        result = JSON.parse(responseText);
    } catch (error) {
        console.error("Invalid server response:", responseText);
        console.error("HTTP Status:", response.status);

        throw new Error(
            `Server returned an invalid response (HTTP ${response.status}). Check Railway deployment logs.`
        );
    }

    if (!response.ok) {
        throw new Error(
            result.error || `Request failed with status ${response.status}`
        );
    }

    return result;
}


// Load all maintenance requests
async function loadRequests() {
    const table = document.getElementById("requestTable");

    try {
        const response = await fetch(API_URL);

        const requests = await handleResponse(response);

        // Update dashboard counts
        document.getElementById("totalCount").textContent =
            requests.length;

        document.getElementById("openCount").textContent =
            requests.filter(r => r.status === "open").length;

        document.getElementById("progressCount").textContent =
            requests.filter(r => r.status === "in_progress").length;

        document.getElementById("resolvedCount").textContent =
            requests.filter(r => r.status === "resolved").length;

        // Apply selected filter
        const selectedStatus =
            document.getElementById("statusFilter").value;

        const filteredRequests = selectedStatus === "all"
            ? requests
            : requests.filter(r => r.status === selectedStatus);

        // Clear existing table rows
        table.replaceChildren();

        if (filteredRequests.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 5;
            cell.textContent = "No maintenance requests found.";

            row.appendChild(cell);
            table.appendChild(row);
            return;
        }

        // Display requests
        filteredRequests.forEach(request => {
            const row = document.createElement("tr");

            const idCell = document.createElement("td");
            idCell.textContent = request.request_id;

            const locationCell = document.createElement("td");
            locationCell.textContent = request.location;

            const descriptionCell = document.createElement("td");
            descriptionCell.textContent = request.description;

            const statusCell = document.createElement("td");
            const statusBadge = document.createElement("span");

            statusBadge.className =
                `status-badge ${request.status}`;

            statusBadge.textContent =
                request.status.replace("_", " ");

            statusCell.appendChild(statusBadge);

            const actionCell = document.createElement("td");
            const statusSelect = document.createElement("select");

            const statuses = [
                { value: "open", label: "Open" },
                { value: "in_progress", label: "In Progress" },
                { value: "resolved", label: "Resolved" }
            ];

            statuses.forEach(status => {
                const option = document.createElement("option");

                option.value = status.value;
                option.textContent = status.label;

                if (request.status === status.value) {
                    option.selected = true;
                }

                statusSelect.appendChild(option);
            });

            statusSelect.addEventListener("change", async () => {
                await updateStatus(
                    request.request_id,
                    statusSelect.value
                );
            });

            actionCell.appendChild(statusSelect);

            row.append(
                idCell,
                locationCell,
                descriptionCell,
                statusCell,
                actionCell
            );

            table.appendChild(row);
        });

    } catch (error) {
        console.error("Load requests error:", error);

        table.replaceChildren();

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "Unable to connect to the server.";

        row.appendChild(cell);
        table.appendChild(row);
    }
}


// Submit a new maintenance request
document.getElementById("requestForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const location =
            document.getElementById("location").value.trim();

        const description =
            document.getElementById("description").value.trim();

        const message =
            document.getElementById("formMessage");

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    location: location,
                    description: description
                })
            });

            const result = await handleResponse(response);

            console.log("Request submitted:", result);

            message.textContent =
                "Maintenance request submitted successfully!";

            message.style.color = "green";

            document.getElementById("requestForm").reset();

            document.getElementById("statusFilter").value = "all";

            await loadRequests();

        } catch (error) {
            console.error("Submit request error:", error);

            message.textContent = error.message;
            message.style.color = "red";
        }
    });


// Update maintenance request status
async function updateStatus(requestId, newStatus) {

    try {
        const response = await fetch(
            `${API_URL}/${requestId}/status`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: newStatus
                })
            }
        );

        const result = await handleResponse(response);

        console.log("Status updated:", result);

        alert("Request status updated successfully!");

        await loadRequests();

    } catch (error) {
        console.error("Update status error:", error);

        alert(error.message);

        await loadRequests();
    }
}


// Filter maintenance requests
document.getElementById("statusFilter")
    .addEventListener("change", loadRequests);


// Load requests when website opens
document.addEventListener("DOMContentLoaded", loadRequests);


// Create falling flower decorations
const flowerContainer = document.querySelector(".flower-rain");

const flowerSymbols = ["🌸", "🌷", "✿", "❀", "🌼"];

if (flowerContainer) {
    for (let i = 0; i < 22; i++) {
        const flower = document.createElement("span");

        flower.className = "flower-petal";

        flower.textContent =
            flowerSymbols[Math.floor(Math.random() * flowerSymbols.length)];

        flower.style.left = Math.random() * 100 + "vw";
        flower.style.fontSize = (12 + Math.random() * 13) + "px";
        flower.style.animationDuration = (9 + Math.random() * 12) + "s";
        flower.style.animationDelay = -(Math.random() * 20) + "s";

        flowerContainer.appendChild(flower);
    }
}
