import { useEffect, useState } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";
import { getPersonajes } from "../services/personajesApiServices.js";

export const Home = () => {
	

	const { store, dispatch } = useGlobalReducer()

	useEffect(() => {
		getPersonajes(dispatch)

	}, [])

	return (


		<div className="row">
			{store.personajes.map((p, index) => (
				<div className="col-lg-4 col-md-6 mb-4" key={index}>
					<div className="card h-100 shadow">
						<img
							src={p.imagen}
							className="card-img-top"
							alt={p.nombre}
							style={{ height: "300px", objectFit: "cover" }}
						/>
						<div className="card-body">
							<h5 className="card-title">{p.nombre}</h5>
							<p className="card-text fst-italic parrafo">"{p.frase}"</p>
							<Link to={`/edit-character/${p.id}`}>
							<button className="btn btn-dark w-100 ">Edit</button>
							</Link>
						</div>
					</div>
				</div>
			))}
		</div>

	);
}; 