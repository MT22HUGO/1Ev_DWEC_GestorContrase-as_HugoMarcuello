const api = new Api();
document.addEventListener("DOMContentLoaded", mostrarCategorias);

async function mostrarCategorias() {
    try {
        const categorias = await api.getCategories()
        const tablaCategorias = document.getElementById("categorias")
        tablaCategorias.innerHTML = categorias.map(categoria => {
            return `
            <tr>
                <td>${categoria.name}</td>
            </tr>
            `;
        }).join("");
    } catch (error) {
        console.error(error.message);
    }
}