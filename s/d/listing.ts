
import {html, Orb, Post, template} from "@e280/scute"
import {consts} from "../consts.js"
import {webpage} from "../lib/ssg/webpage.js"
import {xTags} from "../lib/ssg/posts/x-tags.js"
import {xAuthor} from "../lib/ssg/posts/x-author.js"

export const devlogListing = (posts: Post[]) => template(
	import.meta.url,
	async orb => orb.include(webpage({
		zone: "devlog",
		title: "benev devlog",
		description: consts.description,
		content: html`
			<main class=devlog-listing x-spacious>
				${posts.map(renderPost(orb))}
			</main>
		`,
	})),
)

const renderPost = (orb: Orb) => (post: Post) => {
	const index = orb.output(post.slug, "index.html")
	const url = orb.url(index)

	const imageUrl = post.banner
		? orb.url(index(post.banner))
		: orb.url(orb.root("assets/bannerbg.webp"), {rooted: true})

	const style = `
		background: url('${imageUrl}') center center / cover;
		background-clip: padding-box;
	`

	return html`
		<article class=post benev-slice>
			${xAuthor(post)}

			<div class=card>
				<a benev-cardlink href="${url}" style="${style}" draggable=false>
					<header>
						<h2>${post.title}</h2>
						<p>${post.summary}</p>
					</header>

					<footer>
						${xTags(post.tags)}
						<button class=read>
							read &nbsp; ❯
						</button>
					</footer>
				</a>
			</div>
		</article>
	`
}

