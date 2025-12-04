document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn-login");

  btn.addEventListener("click", login);
});

async function login() {
  const usuario = document.getElementById("usuario").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!usuario || !password) {
    Swal.fire("Error", "Usuario y contraseña son obligatorios", "error");
    return;
  }

  try {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario, password })
    });

    if (!res.ok) {
      throw new Error("Credenciales incorrectas");
    }

    const data = await res.json();

    // Guardar sesión de recepcionista
    localStorage.setItem("recepcionista", JSON.stringify(data));

    Swal.fire("Bienvenido", "Login exitoso", "success").then(() => {
      window.location.href = "home.html";
    });

  } catch (err) {
    console.error(err);
    Swal.fire("Error", err.message, "error");
  }
}
