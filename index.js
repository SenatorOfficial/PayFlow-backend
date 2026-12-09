<!DOCTYPE html>
<html lang="en">
<head>
    <meta<meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login & Sign Up</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background-color: #f4f4f9;
        }
        .container {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
            width: 300px;
        }
        form {
            display: flex;
            flex-direction: column;
        }
        input {
            margin-bottom: 10px;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 4px;
        }
        button {
            padding: 10px;
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            margin-bottom: 10px;
        }
        .toggle-btn {
            background-color: #6c757d;
        }
        .hidden {
            display: none;
        }
    </style>
</head>
<body>
    <div class="container">
        <form id="loginForm">
            <h2>Login</h2>
            <input type="text" id="loginUsername" placeholder="Username" required>
            <input type="password" id="loginPassword" placeholder="Password" required>
            <button type="submit">Log In</button>
            <button type="button" class="toggle-btn" onclick="toggleForms()">Create New Account</button>
        </form>

        <form id="registerForm" class="hidden">
            <h2>Create Account</h2>
            <input type="text" id="regUsername" placeholder="Username" required>
            <input type="text" id="firstName" placeholder="First Name" required>
            <input type="text" id="secondName" placeholder="Second Name" required>
            <input type="text" id="nationalId" placeholder="ID Number" required>
            <input type="text" id="phoneNumber" placeholder="Phone Number" required>
            <input type="password" id="regPassword" placeholder="Password" required>
            <button type="submit">Create Account</button>
            <button type="button" class="toggle-btn" onclick="toggleForms()">Back to Login</button>
        </form>
    </div>

    <script>
        function toggleForms() {
            document.getElementById('loginForm').classList.toggle('hidden');
            document.getElementById('registerForm').classList.toggle('hidden');
        }

        document.getElementById('loginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('loginUsername').value;
            const password = document.getElementById('loginPassword').value;
            const res = await fetch('/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            alert(await res.text());
        });

        document.getElementById('registerForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('regUsername').value;
            const firstName = document.getElementById('firstName').value;
            const secondName = document.getElementById('secondName').value;
            const nationalId = document.getElementById('nationalId').value;
            const phoneNumber = document.getElementById('phoneNumber').value;
            const password = document.getElementById('regPassword').value;
            
            const res = await fetch('/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, firstName, secondName, nationalId, phoneNumber, password })
            });
            const data = await res.json();
            alert(data.message || data.error);
            if (res.ok) toggleForms();
        });
    </script>
</body>
</html>


