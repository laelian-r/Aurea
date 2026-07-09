import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Home.css";
import ArticleInProgress from "../components/ArticleInProgress";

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

			<div className="cards-wrapper">
				<section>
					<h2 className="text-2xl text-white font-semibold">
						En cours de lecture
					</h2>
					<div className="cards">
						<ArticleInProgress
							img_url="https://m.media-amazon.com/images/I/61BkIzhaf3L._AC_UF1000,1000_QL80_.jpg"
							link="le-compte-de-monte-cristo"
							title="Le Compte De Monte Cristo"
							progressbar="80%"
						/>

						<ArticleInProgress
							img_url="https://i.ebayimg.com/images/g/T28AAOSwviVmTF5X/s-l400.png"
							link="un-p-tit-truc-en-plus"
							title="UN P'TIT TRUC EN PLUS"
							progressbar="60%"
						/>

						<ArticleInProgress
							img_url="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKVaRN7j9KRb6OiXAoQh0Ib8V5vxIT1TPdX2SV0j2GsAsxGeGUbj3Ef3k&s=10"
							link="l-amour-ouf"
							title="L'Amour Ouf"
							progressbar="30%"
						/>

						<ArticleInProgress
							img_url="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFidZgFDjwv5WR1LnaA-93wou4aEEJyiYIJnF5fO5ng26LPNZTAJ0tgiYp&s=10"
							link="bad-boys-2"
							title="BAD BOYS 2"
							progressbar="70%"
						/>

						<ArticleInProgress
							img_url="https://www.disneyphile.fr/wp-content/uploads/2020/01/E5ENJ0NXIAYmyGU.jpg"
							link="black-widow"
							title="Black Widow"
							progressbar="90%"
						/>
					</div>
					<div className="gradient w-full"></div>
				</section>
			</div>
		</>
	);
}

export default Home;
