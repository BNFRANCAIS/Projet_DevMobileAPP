const API = 'https://projet-devmobiledb.onrender.com/api/items';

export async function getMovies(){
    const response = await fetch (API);
    if (!response.ok) {
        throw new Error ('Erreur serveur');
    }
    return await response.json();
}