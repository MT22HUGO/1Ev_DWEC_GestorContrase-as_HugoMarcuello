const api = new Api();

let categoriaSeleccionada = null;

const buscadorCategorias = document.getElementById("buscadorCategorias")
const buscadorSites = document.getElementById("buscadorSites")

// Filtra las categorías por el nombre escrito
function filtrarCategorias() {
    const texto = buscadorCategorias.value.trim().toLowerCase()

    document.querySelectorAll(".categoria").forEach(categoria => {
        categoria.closest("tr").hidden = !categoria.textContent.toLowerCase().includes(texto)
    })
}

// Filtra los sitios por el nombre escrito
function filtrarSites() {
    const texto = buscadorSites.value.trim().toLowerCase()

    document.querySelectorAll("#sites tr").forEach(fila => {
        fila.hidden = !fila.cells[0].textContent.toLowerCase().includes(texto)
    })
}

// Actualiza los resultados mientras se escribe en los buscadores
buscadorCategorias.addEventListener("input", filtrarCategorias)
buscadorSites.addEventListener("input", filtrarSites)

// Muestra todas las categorías en la tabla
async function mostrarCategorias() {
    try {
        const categorias = await api.getCategories()
        const tablaCategorias = document.getElementById("categorias")
        tablaCategorias.innerHTML = categorias.map(categoria => {
            return `
            <tr>
                <td class="categoria" data-id="${categoria.id}">
                ${categoria.name}
                <svg class="borrarCategoria" data-id="${categoria.id}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></td>
            </tr>
            `;
        }).join("");
        filtrarCategorias()

        // Añade un evento click a cada categoría para cargar sus sitios
        document.querySelectorAll(".categoria").forEach(boton => {
            boton.addEventListener("click", () => {
                const idCategoria = boton.dataset.id;
                categoriaSeleccionada = idCategoria;
                document.getElementById("tituloSite").textContent = boton.textContent.trim();
                document.getElementById("btnSite").disabled = false;
                cargarSites(idCategoria);
            })
        })

        // Añade un evento click a cada icono para eliminar su categoría
        document.querySelectorAll(".borrarCategoria").forEach(boton => {
            boton.addEventListener("click", () => {
                const idCategoria = boton.dataset.id;
                eliminarCategoria(idCategoria);
            })
        })

    } catch (error) {
        console.error(error.message);
    }
}
mostrarCategorias()

// Añade un evento click al botón añadir sitios para ir al formulario
document.getElementById("btnSite").addEventListener("click", () => {
    window.location.href = `site-form.html?categoria=${categoriaSeleccionada}`
})

// Modal para añadir categorias
const modalCategoria = document.getElementById("modalCategoria")
const formCategoria = document.getElementById("formCategoria")
const nombreCategoria = document.getElementById("nombreCategoria")
const errorCategoria = document.getElementById("errorCategoria")

// Abre el modal
document.querySelector(".btnCategoria").addEventListener("click", () => {
    formCategoria.reset()
    modalCategoria.showModal()
    nombreCategoria.focus()
    errorCategoria.hidden = true
})

// Cierra el modal
document.getElementById("cancelarModalCategoria").addEventListener("click", () => {
    modalCategoria.close()
})

// Valida el formulario del modal
nombreCategoria.addEventListener("blur", () => {
    errorCategoria.hidden = true
    const nombre = nombreCategoria.value.trim()

    if (!nombre) {
        errorCategoria.textContent = "Introduce un nombre para la categoría."
        errorCategoria.hidden = false
    }
})

// Envia el formulario para crear la nueva categoria
formCategoria.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = nombreCategoria.value.trim()

    if (!nombre) {
        return
    }

    try {
        await api.createCategory({ name: nombre })
    } catch (error) {
        console.error(error.message)
    }

    modalCategoria.close()
    formCategoria.reset()
    mostrarCategorias()
})

// Carga los sitios pertenecientes a una categoría
async function cargarSites(idCategoria) {
    try {
        categoriaSeleccionada = idCategoria;
        const sites = await api.getSites()
        const sitesCategoria = sites.filter(site =>
            site.categoryId == idCategoria
        )
        const tablaSitios = document.getElementById("sites")
        tablaSitios.innerHTML = sitesCategoria.map(site => {
            const fecha = new Date(site.createdAt).toLocaleDateString();
            return `
            <tr>
                <td>${site.name}</td>
                <td>${site.user}</td>
                <td>${site.password}</td>
                <td>${fecha}</td>
                <td>
                <div class="acciones">
                <a href="${site.url}" target="_blank"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-link preview-icon"><path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"/><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"/><path d="m9 15 6-6"/></svg></a>
                <svg class="borrarSite" data-id="${site.id}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-octagon-x preview-icon"><path d="m15 9-6 6"/><path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"/><path d="m9 9 6 6"/></svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil preview-icon"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>
                </div>
                </td>
                <td class="descripcion ocultar">${site.description || ""}</td>
            </tr>
            `;
        }).join("");
        filtrarSites()

        // Añade un evento click a cada icono para eliminar su sitio
        document.querySelectorAll(".borrarSite").forEach(boton => {
            boton.addEventListener("click", () => {
                const idSite = boton.dataset.id;
                eliminarSite(idSite);
            })
        })

    } catch (error) {
        console.error(error.message);
    }
}

// Añade un evento click que muestra u oculta las descripciones de todos los sitios
const descripcion = document.getElementById("descripcion")
descripcion.addEventListener("click", () => {
    document.querySelectorAll(".descripcion").forEach(elemento => {
        elemento.classList.toggle("ocultar");
    });
})

// Elimina una categoría utilizando su ID
async function eliminarCategoria(idCategoria) {
    try {
        await api.deleteCategory(idCategoria)
        await mostrarCategorias()
    } catch (error) {
        console.error(error.message);
    }
}

// Elimina un sitio utilizando su ID
async function eliminarSite(idSite) {
    try {
        await api.deleteSite(idSite)
        await cargarSites(categoriaSeleccionada)
    } catch (error) {
        console.error(error.message);
    }
}