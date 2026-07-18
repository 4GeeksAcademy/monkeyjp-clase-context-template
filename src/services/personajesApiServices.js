import useGlobalReducer from "../hooks/useGlobalReducer"

const API_URL = "https://legendary-system-g747pp45jxvc964r-8000.app.github.dev"
const USER = "monkey"


export const getPersonajes = async (dispatch) => {
    const response = await fetch(`${API_URL}/usuarios/${USER}/personajes`)
    console.log(response);
    if (!response.ok) {
        console.log("debo crear el usuario");
        crearUsuario()
        return
    }
    const data = await response.json()
    console.log(data);
    dispatch({ type: "cargar-personajes", payload: data })

}

export const crearUsuario = async () => {
    const response = await fetch(`${API_URL}/usuarios/nombre/${USER}`, {
        method: "POST"
    })
    const data = await response.json()
    console.log(data);

}

export const crearPersonaje = async () => {
    const response = await fetch(`${API_URL}/usuarios/${USER}/personajes`, {
        method: "POST",
        body: JSON.stringify(newPersonaje),
        headers: {
            "Content-Type": "application/json"
        }
    })
    const data = await response.json()
    console.log(data);
    getPersonajes()
    setNewPersonaje({
        nombre: "",
        frase: "",
        imagen: ""
    })

}