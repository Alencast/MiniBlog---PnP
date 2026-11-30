import { useState } from "react";

import type { Publicacao } from "../models/Publicacao";

import SideBarComentarios from "./SideBarComentarios";
import PublicarService from "../services/models/PublicarService";

type CardPostProps = {
	post: Publicacao;
};

export default function CardPost({ post }: CardPostProps) {
	const [showComentarios, setShowComentarios] = useState(false);
	const imageUrl = post.imagem?.replace(
		/^https?:\/\/127\.0\.0\.1:8000/,
		"",
	);

	function toggleComentarios() {
		setShowComentarios((prev) => !prev);
	}

	async function handleDelete() {
		try {
			await PublicarService.deletePost(post.id);
			console.log("Publicação excluída");
		} catch (error) {
			console.error("Erro ao excluir publicação:", error);
		}
	}

	return (
		<>
			<div className="relative">
				<div className="w-full mt-5">
					<div className="br-card">
						<div className="card-header">
							<div className="d-flex">
								<span
									className="br-avatar mt-1"
									title={post.autor.nome}
								>
									<span className="content">
										<img
											src="https://picsum.photos/id/823/400"
											alt={post.autor.nome}
										/>
									</span>
								</span>

								<div className="ml-3">
									<div className="text-weight-semi-bold text-up-02">
										{post.autor.nome}
									</div>

									<div>FrontEnd Developer</div>
								</div>

								<div className="ml-auto">
									<button
										className="br-button circle"
										type="button"
										aria-label="Excluir publicação"
										onClick={handleDelete}
									>
										<i
											className="fas fa-trash"
											aria-hidden="true"
										/>
									</button>
								</div>
							</div>
						</div>

						<div className="card-content">
							<h3 className="text-weight-semi-bold mb-2">
								{post.titulo}
							</h3>

							<p>{post.descricao}</p>

							{imageUrl && (
								<img
									src={imageUrl}
									alt={post.titulo}
									className="w-full rounded-lg mt-3"
								/>
							)}
						</div>

						<div className="ml-auto">
							<button
								className="br-button circle"
								type="button"
								aria-label="Curtir publicação"
							>
								<i
									className="fas fa-heart"
									aria-hidden="true"
								/>
							</button>

							<button
								className="br-button circle"
								type="button"
								aria-label="Comentários"
								onClick={toggleComentarios}
							>
								<i
									className="fas fa-comment"
									aria-hidden="true"
								/>
							</button>

							<button
								className="br-button circle"
								type="button"
								aria-label="Compartilhar publicação"
							>
								<i
									className="fas fa-share-alt"
									aria-hidden="true"
								/>
							</button>
						</div>
					</div>
				</div>

				{showComentarios && (
					<div className="absolute top-0 left-full ml-5 w-80">
						<SideBarComentarios postId={post.id} />
					</div>
				)}
			</div>
		</>
	);
}
