export const obtenerContactos = async (dispatch) => {
    const response = await fetch(`https://playground.4geeks.com/contact/agendas/sara/contacts`)
    if (!response.ok){
        crearAgenda()
        return
    }
    const data = await response.json()
    console.log(data)
    dispatch({type: "anadir_contacto", payload:data.contacts})
    
}
/* esta función se va a ejecutar cuando se carge la página*/

export const crearAgenda = async () => {
    const response = await fetch(`https://playground.4geeks.com/contact/agendas/sara`, {
        method: "POST"
    })
    const data = await response.json()
}

export const crearContacto = async (contact, dispatch, navigate) => {
    const response = await fetch(`https://playground.4geeks.com/contact/agendas/sara/contacts`, {
        method: "POST",
        body: JSON.stringify(contact),
        headers: {
            "Content-Type": "application/json"
        }
    })
    if(response.ok){
       obtenerContactos(dispatch) 
       navigate("/")
    }
    const data = await response.json()
}


export const editarContacto = async (
    id,
    nuevoContacto,
    dispatch,
    navigate
) => {
    console.log("ID que llega al PUT:", id);
    console.log("Contacto enviado:", nuevoContacto);
    const response = await fetch(
        `https://playground.4geeks.com/contact/agendas/sara/contacts/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: nuevoContacto.name,
                phone: nuevoContacto.phone,
                email: nuevoContacto.email,
                address: nuevoContacto.address
            })
        }
    );

    const data = await response.json();
    console.log("Respuesta del PUT:", data);

    if (response.ok) {
        await obtenerContactos(dispatch);
        navigate("/");
    } else {
        console.error("Error al editar:", data);
    }
};


export const borrarContacto = async (id, dispatch) => {
    const response = await fetch(`https://playground.4geeks.com/contact/agendas/sara/contacts/${id}`,{
        method: "DELETE"
    })
    if(response.ok){
        obtenerContactos(dispatch)
    }
}