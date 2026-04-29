function goTo(page) {
    window.location.hash = page;
}

function loadPage() {
    const page = window.location.hash.replace("#", "") || "home";
    const content = document.getElementById("content");

    // remove active class
    document.querySelectorAll(".sidebar ul li").forEach(li => {
        li.classList.remove("active");
    });

    const activeLink = document.getElementById(page + "Link");
    if (activeLink) activeLink.classList.add("active");

    // HOME
    if (page === "home") {
        content.innerHTML = `
        <div class="card fade">
            <h1>Welcome Geet 👋</h1>
            <p>Track your academic performance in one place.</p>
        </div>

        <div class="dashboard-cards">
            <div class="mini-card"><h3>📊 CGPA</h3><p>7.5</p></div>
            <div class="mini-card"><h3>📚 Subjects</h3><p>3</p></div>
            <div class="mini-card"><h3>📝 Assignments</h3><p>All Done</p></div>
        </div>
        `;
    }

    // PROFILE
    else if (page === "profile") {
        content.innerHTML = `
        <div class="card profile fade">
            <img src="geetttt.jpg" alt="profile">
            <h2>Geet</h2>
            <p><b>Roll No:</b> 2501201001</p>
            <p><b>Section:</b> C</p>
            <p><b>Course:</b> BCA (AI & DS)</p>
        </div>
        `;
    }

    // MARKS
    else if (page === "marks") {
        content.innerHTML = `
        <div class="card fade">
            <h2>My Marks</h2>
            <table>
                <tr>
                    <th>Subject</th>
                    <th>Marks</th>
                    <th>Grade</th>
                </tr>

                <tr><td>Web Development</td><td>85</td><td>A</td></tr>
                <tr><td>Mathematics</td><td>88</td><td>A</td></tr>
                <tr><td>Data Structure</td><td>78</td><td>B+</td></tr>

            </table>
        </div>
        `;
    }

    // ASSIGNMENTS
    else if (page === "assignments") {
        content.innerHTML = `
        <div class="card fade">
            <h2>Assignments</h2>

            <table>
                <tr>
                    <th>Subject</th>
                    <th>Assignment</th>
                    <th>Status</th>
                </tr>

                <tr>
                    <td>Web Development</td>
                    <td>Dashboard Project</td>
                    <td style="color: green;">Submitted</td>
                </tr>

                <tr>
                    <td>Mathematics</td>
                    <td>Matrix Problems</td>
                    <td style="color: green;">Submitted</td>
                </tr>

                <tr>
                    <td>Data Structure</td>
                    <td>Sorting Algorithms</td>
                    <td style="color: green;">Submitted</td>
                </tr>

            </table>
        </div>
        `;
    }
}

// Routing listeners
window.addEventListener("hashchange", loadPage);
window.addEventListener("load", loadPage);