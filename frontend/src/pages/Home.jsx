import { useState, useEffect } from "react";
import axios from "axios";
import Image from "../assets/images/logo.png";

function Home() {
	const [message, setMessage] = useState("");

	useEffect(() => {
		axios
			.get("/api")
			.then((response) => setMessage(response.data.message))
			.catch((error) => console.error(error));
	}, []);

	return (
		<>
			<p>Message du backend : {message}</p>

			<section>test</section>
		</>
	);
}

export default Home;
