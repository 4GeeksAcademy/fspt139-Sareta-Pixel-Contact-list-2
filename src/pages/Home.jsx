import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { obtenerContactos, borrarContacto } from "../servicios/servicesApi.js";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


export const Home = () => {

	const { store, dispatch } = useGlobalReducer()
	const navigate = useNavigate()

	


	return (
		<div className="container">
			<div className="contacts">
				{
					store.contacts.map(contact => {
						return (
							<li key={contact.id} className="row contact">
								<div className="col-md-3">
									<img
										src="https://i.pinimg.com/736x/db/26/9b/db269b9157202d1835d24e76255c154d.jpg"
										className="rounded-circle"
										alt=""
										srcSet=""
										style={{ width: "150px", height: "150px", objectFit: "cover" }}
									/>
								</div>
								<div className="col-md-7 col-10 my-auto">
									<div className="name fw-bold fs-3 text" ><i className="fa-solid fa-circle-user"></i>  {contact.name}</div>

									<div className="email"><i className="fa-solid fa-envelope me-2"></i>{contact.email}</div>
									<div className="phone"><i className="fa-solid fa-phone me-2"></i>{contact.phone}</div>
									<div className="address"><i className="fa-solid fa-location-dot me-2"></i> {contact.address}</div>

								</div>



								<div className="col-md-2 col-2 my-auto">
									<button
										type="button"
										className="btn btn-dark me-2"
										onClick={() => navigate(`/editar-contacto/${contact.id}`)}
									>
										<i className="fa-regular fa-pen-to-square"></i>
									</button>
									<button
										type="button"
										className="btn btn-danger"
										onClick={() => borrarContacto(contact.id, dispatch)}
									>
										<i className="fa-solid fa-trash"></i>
									</button>

								</div>
							</li>
						)
					})
				}
			</div>

		</div>
	);
}; 