const api = new Api()
const formSite = document.getElementById("formSite")
const campos = {
    name: document.getElementById("nombreSite"),
    user: document.getElementById("usuarioSite"),
    password: document.getElementById("contrasenaSite"),
    url: document.getElementById("urlSite")
}
const errorContrasena = document.getElementById("errorContrasena")
const errorNombre = document.getElementById("errorNombre")
const errorUsuario = document.getElementById("errorUsuario")
const descripcionSite = document.getElementById("descripcionSite")
const categoriaId = new URLSearchParams(window.location.search).get("categoria")

function esContrasenaSegura(contrasena) {
    return (
        contrasena.length >= 8 &&
        /[a-zA-Z]/.test(contrasena) &&
        /[0-9]/.test(contrasena) &&
        /[!@#$%&*?]/.test(contrasena)
    );
}

campos.name.addEventListener("blur", () => {
    errorNombre.hidden = true
    const nombre = campos.name.value.trim()

    if (!nombre) {
        errorNombre.textContent = "Introduce un nombre para el sitio."
        errorNombre.hidden = false
    }
})

campos.user.addEventListener("blur", () => {
    errorUsuario.hidden = true
    const usuario = campos.user.value.trim()

    if (!usuario) {
        errorUsuario.textContent = "Introduce un usuario."
        errorUsuario.hidden = false
    }
})

campos.password.addEventListener("blur", () => {
    errorContrasena.hidden = true;
    if (!esContrasenaSegura(campos.password.value)) {
        errorContrasena.textContent = "La contraseña debe tener al menos 8 caracteres, letras, números y un símbolo.";
        errorContrasena.hidden = false;
    }
});

document.getElementById("generarContrasena").addEventListener("click", () => {
    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*?"
    let contrasena

    do {
        contrasena = Array.from(crypto.getRandomValues(new Uint32Array(8)), valor =>
            caracteres[valor % caracteres.length]
        ).join("")
    } while (!esContrasenaSegura(contrasena));
    campos.password.value = contrasena
    errorContrasena.hidden = true
})

document.getElementById("cancelarSite").addEventListener("click", () => {
    window.location.href = "index.html"
})

formSite.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = campos.name.value.trim();
    const usuario = campos.user.value.trim();
    const contrasena = campos.password.value;

    if (!nombre || !usuario || !esContrasenaSegura(contrasena)) {
        return;
    }

    try {
        await api.createSite(categoriaId, {
            name: nombre,
            user: usuario,
            password: contrasena,
            url: campos.url.value.trim(),
            description: descripcionSite.value.trim()
        });
        window.location.href = "index.html";
    } catch (error) {
        console.error(error.message);
    }
});
