import useGlobalReducer from "../hooks/useGlobalReducer"
import { obtenerContactos, crearContacto, editarContacto } from "../servicios/servicesApi"
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"

export const CrearContacto = () => {

    const { store, dispatch } = useGlobalReducer()

    const navigate = useNavigate()
    const { id } = useParams()
    const [editandoContacto, setEditandoContacto] = useState(false)
    const [nuevoContacto, setNuevoContacto] = useState({
        name: "",
        phone: "",
        email: "",
        address: ""
    })

    useEffect(() => {
        if (id) {
            setEditandoContacto(true);

            const contactoEncontrado = store.contacts.find(
                contact => contact.id == id
            );

            if (contactoEncontrado) {
                setNuevoContacto({
                    id: contactoEncontrado.id,
                    name: contactoEncontrado.name,
                    phone: contactoEncontrado.phone,
                    email: contactoEncontrado.email,
                    address: contactoEncontrado.address
                });
            }
        } else {
            setEditandoContacto(false);

            setNuevoContacto({
                name: "",
                phone: "",
                email: "",
                address: ""
            });
        }
    }, [id, store.contacts]);

    const handleInputChange = (event) => {
        setNuevoContacto({
            ...nuevoContacto,
            [event.target.name]: event.target.value
        })
    }
    const handleSubmit = event => {
        event.preventDefault();

        if (editandoContacto) {
            editarContacto(id, nuevoContacto, dispatch, navigate);
        } else {
            crearContacto(nuevoContacto, dispatch, navigate);
        }
    };
   

    return (
        <form onSubmit={handleSubmit}>

            <label htmlFor="name" className="form-label">Name</label>
            <input name="name" value={nuevoContacto.name} onChange={handleInputChange} type="text" className="form-control" id="name"></input>

            <label htmlFor="email" className="form-label">Email</label>
            <input name="email" value={nuevoContacto.email} onChange={handleInputChange} type="email" className="form-control" id="email"></input>

            <label htmlFor="phone" className="form-label">Phone</label>
            <input name="phone" value={nuevoContacto.phone} onChange={handleInputChange} type="text" className="form-control" id="phone"></input>

            <label htmlFor="address" className="form-label">Adress</label>
            <input name="address" value={nuevoContacto.address} onChange={handleInputChange} type="text" className="form-control" id="address"></input>

            <button type="submit" className="btn btn-success">{editandoContacto ? "Guardar" : "Añadir contacto"}</button>
        </form>
    )
} 