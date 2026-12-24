
import {exe, writeBlog} from "@e280/scute"
import {consts} from "../consts.js"
import {devlogPost} from "./post.js"
import {devlogListing} from "./listing.js"
import {getEnv} from "../lib/utils/get-env.js"

export default exe(import.meta.url, async orb => {
	const {drafts} = getEnv()

	await writeBlog({
		drafts,
		root: orb.root,
		blogRoot: orb.module("."),
		url: `${consts.origin}/d/`,
		renderPostPage: devlogPost,
		renderIndexPage: devlogListing,
	})
})

