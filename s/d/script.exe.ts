
import {join} from "path"
import {cp} from "fs/promises"
import {exe, list, loadPosts, write, writeJson} from "@e280/scute"
import {devlogPost} from "./post.js"
import {devlogListing} from "./listing.js"
import {getEnv} from "../lib/utils/get-env.js"
import {prepareCatalog} from "../lib/ssg/posts/catalog.js"

export default exe(import.meta.url, async orb => {
	const posts = await loadPosts("s/d/posts", getEnv())

	const indexPath = orb.module("index.html")
	await write(indexPath, await devlogListing(posts)({root: orb.root, output: indexPath}))

	for (const post of posts) {
		const {files, dirs} = await list(post.dir)
		const postPagePath = orb.module(post.slug, "index.html")
		await write(postPagePath, await devlogPost(post)({root: orb.root, output: postPagePath}))

		for (const entry of [...files, ...dirs])
			await cp(
				join(post.dir, entry),
				postPagePath(entry).value,
				{recursive: true},
			)
	}

	await writeJson(orb.module("catalog.json"), prepareCatalog(posts))
})

