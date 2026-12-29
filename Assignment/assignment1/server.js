const http = require("http");
const fs = require("fs");
const path = require("path");
const querystring = require("querystring");

const PORT = 3000;
const DATA_FILE = path.join(__dirname, "students.json");

function readStudents() {
    try {
        if (!fs.existsSync(DATA_FILE)) {
            fs.writeFileSync(DATA_FILE, "[]");
        }

        const data = fs.readFileSync(DATA_FILE, "utf8");
        return data.trim() ? JSON.parse(data) : [];
    } catch (error) {
        return [];
    }
}

function saveStudents(students) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));
}

function htmlPage(title, body) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f2f4f7;
            margin: 0;
            padding: 40px 20px;
        }
        .container {
            max-width: 850px;
            margin: auto;
            background: white;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 4px 18px rgba(0,0,0,0.08);
        }
        h1 { margin-top: 0; }
        label {
            display: block;
            margin-top: 15px;
            font-weight: bold;
        }
        input {
            width: 100%;
            padding: 11px;
            margin-top: 6px;
            box-sizing: border-box;
            border: 1px solid #ccc;
            border-radius: 6px;
        }
        button, a.button {
            display: inline-block;
            margin-top: 20px;
            padding: 11px 18px;
            border: 0;
            border-radius: 6px;
            background: #222;
            color: white;
            text-decoration: none;
            cursor: pointer;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
        }
        th { background: #f0f0f0; }
        .links { margin-top: 20px; }
        .links a { margin-right: 12px; }
    </style>
</head>
<body>
    <div class="container">
        ${body}
    </div>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === "GET" && url.pathname === "/") {
        const body = `
            <h1>Student Record Management System</h1>
            <p>Welcome! Add a student record using the form below.</p>

            <form method="POST" action="/add-student">
                <label for="name">Student Name</label>
                <input type="text" id="name" name="name" required>

                <label for="roll">Roll Number</label>
                <input type="text" id="roll" name="roll" required>

                <label for="course">Course</label>
                <input type="text" id="course" name="course" required>

                <label for="email">Email</label>
                <input type="email" id="email" name="email" required>

                <button type="submit">Add Student</button>
            </form>

            <div class="links">
                <a class="button" href="/students">View Student Records</a>
            </div>
        `;

        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(htmlPage("Student Records", body));
        return;
    }

    if (req.method === "POST" && url.pathname === "/add-student") {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            const formData = querystring.parse(body);

            const student = {
                name: String(formData.name || "").trim(),
                roll: String(formData.roll || "").trim(),
                course: String(formData.course || "").trim(),
                email: String(formData.email || "").trim()
            };

            if (!student.name || !student.roll || !student.course || !student.email) {
                res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
                res.end(htmlPage("Error", `
                    <h1>Invalid Data</h1>
                    <p>All fields are required.</p>
                    <a class="button" href="/">Go Back</a>
                `));
                return;
            }

            const students = readStudents();
            students.push(student);
            saveStudents(students);

            res.writeHead(302, { Location: "/students" });
            res.end();
        });
        return;
    }

    if (req.method === "GET" && url.pathname === "/students") {
        const students = readStudents();

        let rows = "";

        if (students.length === 0) {
            rows = `<tr><td colspan="4">No student records found.</td></tr>`;
        } else {
            rows = students.map(student => `
                <tr>
                    <td>${escapeHtml(student.name)}</td>
                    <td>${escapeHtml(student.roll)}</td>
                    <td>${escapeHtml(student.course)}</td>
                    <td>${escapeHtml(student.email)}</td>
                </tr>
            `).join("");
        }

        const body = `
            <h1>Student Records</h1>
            <table>
                <thead>
                    <tr>
                        <th>Student Name</th>
                        <th>Roll Number</th>
                        <th>Course</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>

            <div class="links">
                <a class="button" href="/">Add Another Student</a>
            </div>
        `;

        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(htmlPage("Student Records", body));
        return;
    }

    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(htmlPage("404 - Not Found", `
        <h1>404 - Page Not Found</h1>
        <a class="button" href="/">Go Home</a>
    `));
});

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
