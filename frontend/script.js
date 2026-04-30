const API = "http://127.0.0.1:5000";

// ✅ AUTO LOGIN
window.onload = () => {
  const token = localStorage.getItem("token");

  if (token) {
    showDashboard();
    loadCustomers();
  }
};

// ✅ LOGIN
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    showDashboard();
    loadCustomers();
  } else {
    alert("Login failed");
  }
}

// ✅ SHOW DASHBOARD
function showDashboard() {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
}

// ✅ LOGOUT
function logout() {
  localStorage.removeItem("token");
  location.reload();
}

// ✅ ADD CUSTOMER
async function addCustomer() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;

  await fetch(`${API}/api/customers/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, phone, address })
  });

  loadCustomers();
}

// ✅ LOAD CUSTOMERS
async function loadCustomers() {
  const res = await fetch(`${API}/api/customers`);
  const data = await res.json();

  const list = document.getElementById("customerList");
  list.innerHTML = "";

  data.forEach(c => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${c.name} - ${c.phone}
      <button onclick="deleteCustomer('${c._id}')">Delete</button>
   `;

    list.appendChild(li);
  });
}

// ✅ DELETE CUSTOMER
async function deleteCustomer(id) {
  await fetch(`${API}/api/customers/${id}`, {
    method: "DELETE"
  });

  loadCustomers();
}
async function loadCustomers() {
  const res = await fetch(`${API}/api/customers`);
  const data = await res.json();

  const list = document.getElementById("customerList");
  const select = document.getElementById("customerSelect");

  list.innerHTML = "";
  select.innerHTML = "";

  data.forEach(c => {
    // list
    const li = document.createElement("li");
    li.textContent = `${c.name}`;
    list.appendChild(li);

    // dropdown
    const option = document.createElement("option");
    option.value = c._id;
    option.textContent = c.name;
    select.appendChild(option);
  });
}
async function addWork() {
  const title = document.getElementById("workTitle").value;
  const description = document.getElementById("workDesc").value;
  const customer = document.getElementById("customerSelect").value;

  await fetch(`${API}/api/work/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, customer })
  });

  loadWork();
}
async function loadWork() {
  const res = await fetch(`${API}/api/work`);
  const data = await res.json();

  const list = document.getElementById("workList");
  list.innerHTML = "";

  data.forEach(w => {
    const li = document.createElement("li");
    li.textContent = `${w.title} (${w.customer.name})`;
    list.appendChild(li);
  });
}