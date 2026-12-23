
import {html, Post, template} from "@e280/scute"
import {webpage} from "../lib/ssg/webpage.js"
import {xTags} from "../lib/ssg/posts/x-tags.js"
import {xAuthor} from "../lib/ssg/posts/x-author.js"

export const devlogPost = (post: Post) => template(
	import.meta.url,
	async orb => {
		const imageUrl = post.banner
			? orb.url(orb.output(post.banner), {rooted: true})
			: undefined

		return orb.include(webpage({
			zone: "devlog",
			title: post.title,
			description: post.summary,
			image: imageUrl,
			article: {
				section: "devlog",
				publishedTime: post.time,
				tags: post.tags,
			},

			content: html`
				<main class=devlog-post benev-slice x-spacious>
					${imageUrl
						? html`<img src="${imageUrl}" alt=""/>`
						: null}

					<article class=plate>
						${xAuthor(post)}

						<section class=sector>
							<header benev-prose>
								${xTags(post.tags)}
								<h1><a href=".">${post.title}</a></h1>
								<h2>${post.summary}</h2>
							</header>

							<div benev-prose>
								${html.raw(post.content)}
							</div>
						</section>
					</article>
				</main>
			`,
		}))
	},
)

