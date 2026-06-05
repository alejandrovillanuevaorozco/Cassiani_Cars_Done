import { getData } from "./httpMethods";
import { createUser } from "./httpMethods";
import { navigateTo } from "../router/router";
export const endPointUsers = "http://localhost:3000/users";

export async function validateLogin(emailUser, passwordUser) {
  try {
    const users = await getData();
    const user = users.find(u =>
      u.email === emailUser && u.password === passwordUser
    );
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      redirectByRol(user.role);
    } else {
      alert('Credenciales inválidas. Verifica tu email y contraseña.');
    }
  } catch (error) {
    console.log('No se pudo conectar a la API', error);
    alert('Error de conexión. ¿Está corriendo json-server?');
  }
}

function redirectByRol(role) {
  if (!role) return navigateTo("/");
  const r = role.toLowerCase();
  if (r === "admin") {
    navigateTo("/users");
  } else {
    navigateTo("/");
  }
}

export async function signUpAccount() {
  const dataUsers = await getData();

  const nameInput = document.getElementById("name-input").value.trim();
  const lastNameInput = document.getElementById("lastname-input").value.trim();
  const emailInput = document.getElementById("email-input").value.trim();
  const passwordInput = document.getElementById("password-input").value.trim();

  if (!nameInput || !lastNameInput || !emailInput || !passwordInput) {
    alert("Completa todos los campos");
    return;
  }

  const existingUser = dataUsers.find(u => u.email.toLowerCase() === emailInput.toLowerCase());
  if (existingUser) {
    emailWarning();
    return;
  }

  const lastUser = dataUsers[dataUsers.length - 1];
  const newId = lastUser ? lastUser.id + 1 : 1;

  const dataUser = {
    id: newId,
    name: nameInput,
    lastName: lastNameInput,
    role: "customer",
    email: emailInput,
    password: passwordInput
  };

  await createUser(dataUser);
  localStorage.setItem('user', JSON.stringify(dataUser));
  navigateTo("/");
}

export function verifyMatchPassword(password, confirmPassword, button) {
  const msgWarning = document.getElementById('msg-warning');
  if (confirmPassword.value === "" || password.value === "") {
    msgWarning.textContent = "";
    button.disabled = true;
    return;
  }
  if (password.value === confirmPassword.value) {
    msgWarning.textContent = "Las contraseñas coinciden";
    msgWarning.style.color = "green";
    button.disabled = false;
  } else {
    msgWarning.textContent = "Las contraseñas no coinciden";
    msgWarning.style.color = "red";
    button.disabled = true;
  }
}

function emailWarning() {
  const warning = document.getElementById('email-warning');
  warning.textContent = "Este correo ya está registrado";
  warning.style.color = "yellow";
}
