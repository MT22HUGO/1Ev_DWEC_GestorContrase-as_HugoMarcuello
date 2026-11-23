class Api {

    constructor() {
        this.url = "http://127.0.0.1:3000";
    }

    async getCategories() {
        const response = await fetch(`${this.url}/categories`);
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        return await response.json();
    }

    async getCategory(id) {
        const response = await fetch(`${this.url}/categories/${id}`);
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        return await response.json();
    }

    async getSites() {
        const response = await fetch(`${this.url}/sites`);
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        return await response.json();
    }

    async createSite(id, site) {
        const response = await fetch(`${this.url}/categories/${id}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(site)
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        return await response.json();
    }

    async createCategory(category) {
        const response = await fetch(`${this.url}/categories`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(category)
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        return await response.json();
    }

    async deleteSite(id) {
        const response = await fetch(`${this.url}/sites/${id}`, {
            method: "DELETE"
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        return response.ok
    }

    async deleteCategory(id) {
        const response = await fetch(`${this.url}/categories/${id}`, {
            method: "DELETE"
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        return response.ok
    }
}
