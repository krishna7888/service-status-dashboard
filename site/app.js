const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Degraded",
        update: "Payment confirmations may take longer than usual."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];

const tableBody = document.getElementById("serviceTableBody");
const filter = document.getElementById("statusFilter");
const emptyState = document.getElementById("emptyState");

function getBadgeClass(status) {
    if (status === "Operational") {
        return "badge-operational";
    }

    if (status === "Degraded") {
        return "badge-degraded";
    }

    return "badge-outage";
}

function renderServices(selectedStatus = "All") {

    tableBody.innerHTML = "";

    const filteredServices =
        selectedStatus === "All"
            ? services
            : services.filter(
                service => service.status === selectedStatus
            );

    if (filteredServices.length === 0) {

        emptyState.textContent =
            "No services match this status.";

        return;
    }

    emptyState.textContent = "";

    filteredServices.forEach(service => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${service.name}</td>
            <td>
                <span class="badge ${getBadgeClass(service.status)}">
                    ${service.status}
                </span>
            </td>
            <td>${service.update}</td>
        `;

        tableBody.appendChild(row);
    });
}

renderServices();

filter.addEventListener("change", function () {
    renderServices(this.value);
});

const form = document.getElementById("incident-form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const service =
        document.getElementById("serviceSelect").value;

    const summary =
        document.getElementById("summary").value.trim();

    const serviceError =
        document.getElementById("serviceError");

    const summaryError =
        document.getElementById("summaryError");

    const successMessage =
        document.getElementById("successMessage");

    serviceError.textContent = "";
    summaryError.textContent = "";
    successMessage.textContent = "";

    let valid = true;

    if (!service) {
        serviceError.textContent =
            "Please select a service.";
        valid = false;
    }

    if (
        summary.length < 10 ||
        summary.length > 120
    ) {
        summaryError.textContent =
            "Summary must be between 10 and 120 characters.";
        valid = false;
    }

    if (valid) {

        successMessage.textContent =
            `Demo report accepted for ${service}`;

        form.reset();
    }
});