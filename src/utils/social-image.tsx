import { Resvg } from "@resvg/resvg-js";
import satori, { type SatoriOptions } from "satori";

import Mono from "@/assets/roboto-mono-regular.ttf";
import Lora from "@/assets/Lora-regular.ttf";
import { siteConfig } from "@/site-config";

const paper = "#faf3e7";
const ink = "#242822";
const accent = "#fa7740";
const muted = "#5e6053";
const rule = "#d7cdbb";

const imageOptions: SatoriOptions = {
	width: 1200,
	height: 630,
	fonts: [
		{ name: "Lora", data: Buffer.from(Lora), weight: 400, style: "normal" },
		{ name: "Mono", data: Buffer.from(Mono), weight: 400, style: "normal" },
	],
};

function SignalMark() {
	return (
		<div
			style={{
				alignItems: "center",
				background: ink,
				display: "flex",
				flexShrink: 0,
				height: 288,
				justifyContent: "center",
				position: "relative",
				width: 288,
			}}
		>
			<div style={{ background: "#465044", height: 1, position: "absolute", width: 246 }} />
			<div style={{ background: "#465044", height: 246, position: "absolute", width: 1 }} />
			{[196, 142].map((size) => (
				<div
					key={size}
					style={{
						border: "1px solid #657064",
						borderRadius: "50%",
						height: size,
						position: "absolute",
						width: size,
					}}
				/>
			))}
			<div
				style={{
					alignItems: "center",
					background: accent,
					borderRadius: "50%",
					display: "flex",
					height: 98,
					justifyContent: "center",
					width: 98,
				}}
			>
				<div style={{ background: ink, height: 7, marginTop: 18, width: 44 }} />
			</div>
			<div
				style={{
					background: paper,
					borderRadius: "50%",
					height: 10,
					left: 208,
					position: "absolute",
					top: 72,
					width: 10,
				}}
			/>
			<div
				style={{
					background: accent,
					borderRadius: "50%",
					height: 8,
					left: 70,
					position: "absolute",
					top: 140,
					width: 8,
				}}
			/>
		</div>
	);
}

export async function renderSocialImage(article?: { title: string; date: string }) {
	const title = article?.title ?? siteConfig.author;
	const characterCount = Array.from(title).length;
	const titleSize = article ? (characterCount > 78 ? 58 : characterCount > 46 ? 68 : 78) : 112;
	const svg = await satori(
		<div
			style={{
				background: paper,
				color: ink,
				display: "flex",
				flexDirection: "column",
				fontFamily: "Mono",
				height: "100%",
				padding: "54px 68px 45px",
				width: "100%",
			}}
		>
			<div
				style={{
					alignItems: "center",
					borderBottom: `1px solid ${rule}`,
					display: "flex",
					fontSize: 22,
					gap: 14,
					letterSpacing: 2,
					paddingBottom: 25,
				}}
			>
				<div style={{ background: accent, borderRadius: "50%", height: 13, width: 13 }} />
				{new URL(siteConfig.site).hostname}
			</div>
			<div
				style={{
					alignItems: "center",
					display: "flex",
					flexGrow: 1,
					gap: 48,
					justifyContent: "space-between",
				}}
			>
				<div style={{ display: "flex", flexDirection: "column", minWidth: 0, width: 728 }}>
					<div
						style={{
							display: "block",
							fontFamily: "Lora",
							fontSize: titleSize,
							lineClamp: 4,
							lineHeight: 1.09,
							letterSpacing: article ? -1.7 : -5.5,
						}}
					>
						{title}
					</div>
					{!article && (
						<div style={{ color: muted, display: "flex", fontSize: 23, marginTop: 29 }}>
							Engineering, research, and writing
						</div>
					)}
				</div>
				<SignalMark />
			</div>
			<div
				style={{
					alignItems: "center",
					borderTop: `1px solid ${rule}`,
					color: muted,
					display: "flex",
					fontSize: 21,
					justifyContent: "space-between",
					paddingTop: 23,
				}}
			>
				<span>{article ? siteConfig.author : "Personal blog and portfolio"}</span>
				{article && <span>{article.date}</span>}
			</div>
		</div>,
		imageOptions,
	);

	return new Response(new Uint8Array(new Resvg(svg).render().asPng()), {
		headers: { "Content-Type": "image/png" },
	});
}
