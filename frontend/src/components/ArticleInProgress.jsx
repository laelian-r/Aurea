import "../styles/ArticleInProgress.css";

export default function ArticleInProgress({
	img_url,
	link,
	title,
	progressbar,
}) {
	return (
		<>
			<article
				className="h-[13rem] w-[20rem] rounded-md bg-cover bg-no-repeat bg-center"
				style={{ backgroundImage: `url(${img_url})` }}
			>
				<a
					href={`/${link}`}
					className="flex justify items-end h-full w-full relative"
				>
					{!!title && <h3 className="text-white font-medium">{title}</h3>}
					{!!progressbar && (
						<span
							className={`absolute h-[3px] w-[${progressbar}] bg-yellow-500 rounded-xs`}
						></span>
					)}
				</a>
			</article>
		</>
	);
}
