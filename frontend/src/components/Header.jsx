import Logo from "../assets/images/logo.png";
import "../styles/Header.css";
import { Search, Play, Info } from "lucide-react";

export default function Header() {
	return (
		<>
			<header className="scroll-smooth">
				<nav className="flex flex-row gap-7 items-center justify-between">
					<div className="links flex flex-row gap-5 items-center">
						<img src={Logo} alt="Logo" className="h-9" />
						<h1 className="text-5xl font-bold text-yellow-500">Aurea</h1>

						<ul className="flex flex-row gap-4 text-white text-lg ml-auto items-center justify-center">
							<li className="list-none items-center justify-center underline ring-offset-4">
								<a href="#">Accueil</a>
							</li>
							<li className="list-none items-center justify-center">
								<a href="#">Films</a>
							</li>
							<li className="list-none items-center justify-center">
								<a href="#">Séries</a>
							</li>
							<li className="list-none items-center justify-center">
								<a href="#">Ma liste</a>
							</li>
						</ul>
					</div>

					<div className="search-bar flex flex-row gap-2 items-center rounded-full px-1">
						<label htmlFor="search-input" className="text-gray-400">
							<Search />
						</label>

						<input
							type="text"
							placeholder="Rechercher..."
							id="search-input"
							className="text-white"
						/>
					</div>
				</nav>
				<section className="hero-content flex flex-row">
					<h2 className="text-7xl font-bold mb-4 text-white">Harry Potter</h2>
					<p className="w-1/3 text-white">
						Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat
						suscipit corporis nemo! Sit, quisquam beatae fuga ipsam enim
						inventore fugiat natus. Ipsa sapiente laboriosam dolorem perferendis
						harum obcaecati accusamus assumenda.
					</p>
					<div className="flex flex-row gap-4 items-center">
						<a href="#" className="watch bg-yellow-500 flex gap-2">
							<Play />
							Regarder
						</a>
						<button className="watch bg-gray-500 flex gap-2">
							<Info />
							Plus d'infos
						</button>
					</div>
				</section>
			</header>
		</>
	);
}
