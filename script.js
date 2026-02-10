let bugs = JSON.parse(localStorage.getItem("bugs")) || [];

function addBug() {
    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;
    let severity = document.getElementById("severity").value;
    let status = document.getElementById("status").value;

    if (title === "" || description === "" || severity === "") {
        alert("Please fill all fields");
        return;
    }

    let bug = {
        title,
        description,
        severity,
        status
    };

    bugs.push(bug);
    localStorage.setItem("bugs", JSON.stringify(bugs));
    displayBugs();
    clearForm();
}

function displayBugs() {
    let bugList = document.getElementById("bugList");
    bugList.innerHTML = "";

    bugs.forEach((bug, index) => {
        let div = document.createElement("div");
        div.className = "bug";
        div.innerHTML = `
            <strong>${bug.title}</strong><br>
            ${bug.description}<br>
            Severity: ${bug.severity}<br>
            Status: ${bug.status}<br>
            <button onclick="deleteBug(${index})">Delete</button>
        `;
        bugList.appendChild(div);
    });
}

function deleteBug(index) {
    bugs.splice(index, 1);
    localStorage.setItem("bugs", JSON.stringify(bugs));
    displayBugs();
}

function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("severity").value = "";
}

displayBugs();
