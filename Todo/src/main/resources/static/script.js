
const SERVER_URL = "http://localhost:8080/api/v1/todo";

const token = localStorage.getItem("token");

async function apiRequest(endpoint, options = {}) {

    const headers = {
        "Content-Type": "application/json"
    };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(SERVER_URL + endpoint, {
        ...options,
        headers: {
            ...headers,
            ...options.headers
        }
    });

    if (!response.ok) {
        throw new Error("HTTP Error: " + response.status);
    }

    if (response.status === 204) {
        return null;
    }

    return await response.json();
}


// Login

async function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("http://localhost:8080/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
            throw new Error("Login failed");
        }

        const data = await response.json();

        localStorage.setItem("token", data.token);

        window.location.href = "todos.html";

    } catch (error) {
        alert(error.message);
    }
}


// Register

async function register() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("http://localhost:8080/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
            throw new Error("Registration failed");
        }

        alert("Registration successful!");

        window.location.href = "login.html";

    } catch (error) {
        alert(error.message);
    }
}


// Create Todo Card

function createTodoCard(todo) {

    const card = document.createElement("div");
    card.className = "todo-card";

    const title = document.createElement("span");
    title.textContent = todo.title;

    const status = document.createElement("button");

    status.textContent = todo.completed ? "Completed" : "Pending";

    status.onclick = function () {
        updateTodoStatus(todo);
    };

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.onclick = function () {
        deleteTodo(todo.id);
    };

    card.appendChild(title);
    card.appendChild(status);
    card.appendChild(deleteButton);

    return card;
}


// GET All Todos

async function loadTodos() {

    const todoList = document.getElementById("todo-list");

    try {

        const todos = await apiRequest("", {
            method: "GET"
        });

        todoList.innerHTML = "";

        if (todos.length === 0) {
            todoList.innerHTML = "<p>No Todos Found</p>";
            return;
        }

        todos.forEach(function (todo) {
            todoList.appendChild(createTodoCard(todo));
        });

    } catch (error) {
        console.error(error);
        todoList.innerHTML = "<p>Unable to load todos</p>";
    }
}


// POST Create Todo

async function addTodo() {

    const input = document.getElementById("new-todo");

    const title = input.value.trim();

    if (!title) {
        alert("Enter Todo");
        return;
    }

    try {

        await apiRequest("/create", {
            method: "POST",
            body: JSON.stringify({
                title: title,
                completed: false
            })
        });

        input.value = "";

        loadTodos();

    } catch (error) {
        alert(error.message);
    }
}


// PUT Update Todo

async function updateTodoStatus(todo) {

    try {

        await apiRequest("", {
            method: "PUT",
            body: JSON.stringify({
                id: todo.id,
                title: todo.title,
                completed: !todo.completed
            })
        });

        loadTodos();

    } catch (error) {
        alert(error.message);
    }
}


// DELETE Todo

async function deleteTodo(id) {

    if (!confirm("Delete this Todo?")) {
        return;
    }

    try {

        await apiRequest("/" + id, {
            method: "DELETE"
        });

        loadTodos();

    } catch (error) {
        alert(error.message);
    }
}


// Page Initialization

document.addEventListener("DOMContentLoaded", function () {

    if (document.getElementById("todo-list")) {
        loadTodos();
    }

});
