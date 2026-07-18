import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
	const {store, dispatch} = useGlobalReducer()
	return (
		<nav className="navbar navbar-light bg-light">
			{store.personajes[0]?.nombre}
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">React Boilerplate</span>
				</Link>
				<div className="ml-auto">
					<Link to="/add-character">
						<button className="btn btn-primary">Add new character</button>
					</Link>
				</div>
			</div>
		</nav>
	);
};