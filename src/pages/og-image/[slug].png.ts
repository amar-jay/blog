import type { APIContext, InferGetStaticPropsType } from "astro";

import { getFormattedDate } from "@/utils";
import { entryIdToSlug, getAllPosts } from "@/utils/post";
import { renderSocialImage } from "@/utils/social-image";

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export function GET(context: APIContext) {
	const { title, date } = context.props as Props;
	return renderSocialImage({ title, date: getFormattedDate(date) });
}

export async function getStaticPaths() {
	const posts = await getAllPosts();
	return posts
		.filter(({ data }) => !data.ogImage)
		.map((post) => ({
			params: { slug: entryIdToSlug(post.id) },
			props: {
				title: post.data.title,
				date: post.data.updatedDate ?? post.data.publishDate,
			},
		}));
}
