
// WorkTrack - Work Order Management System

// Load saved work orders

const sampleOrders = [
    {
        id: "WO-001",
        task: "Component Assembly",
        deadline: "2026-12-02",
        priority: "High",
        status: "In Progress"
    },
    {
        id: "WO-002",
        task: "Inventory Verification",
        deadline: "2026-12-03",
        priority: "Medium",
        status: "Completed"
    },
    {
        id: "WO-003",
        task: "Material Inspection",
        deadline: "2026-12-04",
        priority: "High",
        status: "Pending"
    },
    {
        id: "WO-004",
        task: "Equipment Preparation",
        deadline: "2026-12-05",
        priority: "Low",
        status: "Completed"
    },
    {
        id: "WO-005",
        task: "Production Scheduling",
        deadline: "2026-12-06",
        priority: "High",
        status: "In Progress"
    },
    {
        id: "WO-006",
        task: "Quality Control Review",
        deadline: "2026-12-07",
        priority: "Medium",
        status: "Pending"
    }
];

let orders = JSON.parse(localStorage.getItem("worktrackOrders")) || sampleOrders;

if (localStorage.getItem("worktrackNextId") === null) {
    localStorage.setItem("worktrackNextId", "7");
}

// Connect JavaScript to HTML elements
const orderForm = document.getElementById("orderForm");
const orderTable = document.getElementById("orderTable");
const searchInput = document.getElementById("searchInput");

// Save work orders
function saveOrders() {
    localStorage.setItem("worktrackOrders", JSON.stringify(orders));
}

// Create a new work order
orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskName = document.getElementById("taskName").value.trim();
    const deadline = document.getElementById("deadline").value;
    const priority = document.getElementById("priority").value;

    if (!taskName || !deadline) {
        return;
    }

    // Generate a unique order number
    let nextId = Number(localStorage.getItem("worktrackNextId")) || 1;

    const newOrder = {
        id: "WO-" + String(nextId).padStart(3, "0"),
        task: taskName,
        deadline: deadline,
        priority: priority,
        status: "Pending"
    };

    localStorage.setItem("worktrackNextId", nextId + 1);

    orders.push(newOrder);

    saveOrders();
    displayOrders();
    updateDashboard();

    orderForm.reset();
});

// Display work orders in the table
function displayOrders() {

    orderTable.innerHTML = "";

    const search = searchInput.value.toLowerCase();

    const filteredOrders = orders.filter(function(order) {
        return (
            order.id.toLowerCase().includes(search) ||
            order.task.toLowerCase().includes(search) ||
            order.priority.toLowerCase().includes(search) ||
            order.status.toLowerCase().includes(search)
        );
    });

    filteredOrders.forEach(function(order) {

        const row = document.createElement("tr");

        // Order information
        [order.id, order.task, order.deadline, order.priority]
            .forEach(function(value, index) {

                const cell = document.createElement("td");
                cell.textContent = value;

                if (index === 3) {
                    cell.className =
                        "priority-" + order.priority.toLowerCase();
                }

                row.appendChild(cell);
            });

        // Status dropdown
        const statusCell = document.createElement("td");
        const statusSelect = document.createElement("select");

        ["Pending", "In Progress", "Completed"]
            .forEach(function(status) {

                const option = document.createElement("option");

                option.value = status;
                option.textContent = status;
                option.selected = order.status === status;

                statusSelect.appendChild(option);
            });

        statusSelect.addEventListener("change", function() {
            updateStatus(order.id, this.value);
        });

        statusCell.appendChild(statusSelect);
        row.appendChild(statusCell);

        // Delete button
        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteOrder(order.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        orderTable.appendChild(row);
    });

    // Empty table message
    if (filteredOrders.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No work orders found.";
        cell.style.textAlign = "center";
        cell.style.color = "#94A3B8";

        row.appendChild(cell);
        orderTable.appendChild(row);
    }
}

// Update work order status
function updateStatus(id, newStatus) {

    const order = orders.find(function(order) {
        return order.id === id;
    });

    if (order) {
        order.status = newStatus;

        saveOrders();
        displayOrders();
        updateDashboard();
    }
}

// Delete a work order
function deleteOrder(id) {

    if (confirm("Are you sure you want to delete this work order?")) {

        orders = orders.filter(function(order) {
            return order.id !== id;
        });

        saveOrders();
        displayOrders();
        updateDashboard();
    }
}

// Update dashboard statistics
function updateDashboard() {

    document.getElementById("totalOrders").textContent =
        orders.length;

    document.getElementById("pendingOrders").textContent =
        orders.filter(order => order.status === "Pending").length;

    document.getElementById("progressOrders").textContent =
        orders.filter(order => order.status === "In Progress").length;

    document.getElementById("completedOrders").textContent =
        orders.filter(order => order.status === "Completed").length;
}

// Search work orders
searchInput.addEventListener("input", displayOrders);

// Initialize the program
displayOrders();
updateDashboard();
// JavaScript Document