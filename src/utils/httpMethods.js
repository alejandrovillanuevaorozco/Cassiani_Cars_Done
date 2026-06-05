import { endPointUsers } from "./helpers";

export async function createUser(user) {
  try {
    const response = await fetch(endPointUsers, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    });
    if (!response.ok) throw new Error('Error al crear usuario');
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function getData() {
  try {
    const response = await fetch(endPointUsers);
    if (!response.ok) throw new Error('Error al obtener usuarios');
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
}
