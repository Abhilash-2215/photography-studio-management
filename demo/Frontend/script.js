
const API = "http://localhost:8080/api/photography-packages";

async function getAllPackages() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Failed to fetch packages");
        }

        const data = await response.json();
        displayPackages(data);

    } catch (error) {
        showMessage("Unable to connect to backend", true);
    }
}

function displayPackages(packages) {

    const table = document.getElementById("packageTable");

    table.innerHTML = "";

    if (packages.length === 0) {
        table.innerHTML = "<tr><td colspan='9'>No packages found</td></tr>";
        return;
    }

    packages.forEach(p => {

        const row = document.createElement("tr");

        const values = [
            p.packageId,
            p.packageName,
            p.eventType,
            p.photographerName,
            p.durationHours,
            "₹" + p.packagePrice,
            p.editedPhotosCount,
            p.packageDescription
        ];

        values.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value ?? "";
            row.appendChild(td);
        });

        const action = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editPackage(p.packageId);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deletePackage(p.packageId);

        action.appendChild(editButton);
        action.appendChild(deleteButton);

        row.appendChild(action);
        table.appendChild(row);
    });
}

async function savePackage() {

    const id = document.getElementById("packageId").value;

    const packageData = {

        packageName: document.getElementById("packageName").value,
        eventType: document.getElementById("eventType").value,
        photographerName: document.getElementById("photographerName").value,
        durationHours: Number(document.getElementById("durationHours").value),
        packagePrice: Number(document.getElementById("packagePrice").value),
        editedPhotosCount: Number(document.getElementById("editedPhotosCount").value),
        packageDescription: document.getElementById("packageDescription").value

    };

    if (
        !packageData.packageName ||
        !packageData.eventType ||
        !packageData.photographerName ||
        !packageData.durationHours ||
        !packageData.packagePrice ||
        !packageData.editedPhotosCount ||
        !packageData.packageDescription
    ) {
        showMessage("Please fill all fields", true);
        return;
    }

    try {

        const response = await fetch(id ? `${API}/${id}` : API, {

            method: id ? "PUT" : "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(packageData)

        });

        if (!response.ok) {
            throw new Error("Operation failed");
        }

        showMessage(id ? "Package updated successfully" : "Package added successfully");

        resetForm();
        getAllPackages();

    } catch (error) {
        showMessage("Unable to save package", true);
    }
}

async function searchPackage() {

    const id = document.getElementById("searchId").value;

    if (!id) {
        showMessage("Enter package ID", true);
        return;
    }

    try {

        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Package not found");
        }

        const data = await response.json();

        if (!data || !data.packageId) {
            showMessage("Package not found", true);
            return;
        }

        displayPackages([data]);

    } catch (error) {
        document.getElementById("packageTable").innerHTML =
            "<tr><td colspan='9'>Package not found</td></tr>";

        showMessage("Package not found", true);
    }
}

async function editPackage(id) {

    try {

        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Package not found");
        }

        const p = await response.json();

        document.getElementById("packageId").value = p.packageId;
        document.getElementById("packageName").value = p.packageName;
        document.getElementById("eventType").value = p.eventType;
        document.getElementById("photographerName").value = p.photographerName;
        document.getElementById("durationHours").value = p.durationHours;
        document.getElementById("packagePrice").value = p.packagePrice;
        document.getElementById("editedPhotosCount").value = p.editedPhotosCount;
        document.getElementById("packageDescription").value = p.packageDescription;

        document.getElementById("formTitle").textContent = "Update Photography Package";
        document.getElementById("saveBtn").textContent = "Update Package";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {
        showMessage("Unable to load package", true);
    }
}

async function deletePackage(id) {

    if (!confirm("Are you sure you want to delete this package?")) {
        return;
    }

    try {

        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        showMessage("Package deleted successfully");
        getAllPackages();

    } catch (error) {
        showMessage("Unable to delete package", true);
    }
}

function resetForm() {

    document.getElementById("packageId").value = "";
    document.getElementById("packageName").value = "";
    document.getElementById("eventType").value = "";
    document.getElementById("photographerName").value = "";
    document.getElementById("durationHours").value = "";
    document.getElementById("packagePrice").value = "";
    document.getElementById("editedPhotosCount").value = "";
    document.getElementById("packageDescription").value = "";

    document.getElementById("formTitle").textContent = "Add Photography Package";
    document.getElementById("saveBtn").textContent = "Add Package";
}

function showMessage(message, error = false) {

    const element = document.getElementById("message");

    element.textContent = message;
    element.style.color = error ? "red" : "green";

}

getAllPackages();
