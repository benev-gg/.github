
import {benevCssText, benevNav, Zone} from "@benev/web/ssg"
import {template, html, socialCard, ArticleCard, Html} from "@e280/scute"
import {consts} from "../../consts.js"
import {canonicalUrl} from "../utils/canonical-url.js"

export type PageOptions = {
	title: string
	description: string
	zone: Zone
	content: Html
	image?: string
	article?: Pick<ArticleCard, "section" | "publishedTime" | "tags">
}

export const webpage = (options: PageOptions) => template(import.meta.url, async orb => html`
	<!doctype html>
	<html benev>
		<head>
			<meta charset="utf-8"/>
			<meta name="viewport" content="width=device-width,initial-scale=1"/>
			<meta name="darkreader-lock"/>

			<title>${options.title}</title>
			<link rel="canonical" href="${canonicalUrl(orb)}"/>
			<meta name="description" content="${options.description}"/>

			${socialCard({
				type: options.article ? "article" : "website",
				title: `👼 ${options.title}`,
				description: options.description,
				themeColor: "#ebb935",
				url: canonicalUrl(orb),
				siteName: consts.domain,
				image: consts.origin + (options.image ?? consts.favicon),
				...options.article,
			})}

			<script type="module" src="${orb.hashUrl(orb.root("main.bundled.js"))}"></script>
			<link rel="icon" href="${orb.hashUrl(orb.root(consts.favicon), {rooted: true})}"/>
			<style data-theme>
				@layer base, basis, benev, x, app;
				@layer base {
					:root {
						color: #aaa;
						background: #000;
					}
				}
				${html.raw(benevCssText)}
				${orb.raw("../../css/x.css")}
				${orb.raw("../../css/app.css")}
				${orb.raw("../../css/units/devlog/listing.css")}
				${orb.raw("../../css/units/devlog/post.css")}
				${orb.raw("../../css/units/gamelist.css")}
			</style>
		</head>
		<body>
			<benev-menu>
				<div class=panel>
					<benev-account></benev-account>
				</div>
			</benev-menu>

			<benev-header>
				${benevNav(options.zone)}
			</benev-header>

			${options.content}

			<benev-footer>
				<a href="https://discord.gg/BnZx2utdev">discord</a>
				<a href="https://github.com/benev-gg">github</a>
			</benev-footer>
		</body>
	</html>
`)

