"use client";

import { ShootingStars } from "@/components/ui/shooting-stars";
import { StarsBackground } from "@/components/ui/stars-background";
import { TextLoop } from "@/components/ui/text-loop";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { type ReactNode, type RefObject, useEffect, useState } from "react";
import { scrollBehavior } from "@/lib/motion";
import BlurText from "../BlurText";
import KDELogo from "../icons/kde";
import { usePauseOffscreen } from "../motion";

const LOGO_DEFAULT = "/aurora-text-logo.svg";
const LOGO_PRIDE = "/pride-aurora.svg";
const LOGO_TRANS = "/aurora-trans.svg";
const LOGO_ROTATION = [LOGO_DEFAULT, LOGO_PRIDE, LOGO_TRANS] as const;
const LOGO_WORD = "aurora";
type HeroLogo = (typeof LOGO_ROTATION)[number];

type HeroButtonTheme = {
	downloadGradient: string;
	docsGradient: string;
};

const HERO_BUTTON_THEMES: Record<HeroLogo, HeroButtonTheme> = {
	[LOGO_DEFAULT]: {
		downloadGradient: "from-aurora-orangina to-aurora-lightorange",
		docsGradient: "from-aurora-darkblue to-aurora-blue",
	},
	[LOGO_PRIDE]: {
		downloadGradient: "from-aurora-pride-red to-aurora-pride-yellow",
		docsGradient: "from-aurora-pride-blue to-aurora-pride-violet",
	},
	[LOGO_TRANS]: {
		downloadGradient: "from-aurora-trans-blue to-aurora-trans-pink",
		docsGradient: "from-aurora-trans-pink to-aurora-trans-blue",
	},
};

function HeroButton({
	activeLogo,
	gradient,
	onClick,
	children,
}: {
	activeLogo: HeroLogo;
	gradient: keyof HeroButtonTheme;
	onClick: () => void;
	children: ReactNode;
}) {
	return (
		<button
			type="button"
			className="group relative inline-flex items-center max-md:w-full md:min-w-[250px] justify-center overflow-hidden rounded-2xl px-6 py-3 text-lg font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
			onClick={onClick}
		>
			{LOGO_ROTATION.map((logo) => (
				<div
					key={logo}
					className={`pointer-events-none absolute inset-0 bg-linear-to-r transition-opacity duration-700 ease-out ${
						HERO_BUTTON_THEMES[logo][gradient]
					} ${activeLogo === logo ? "opacity-100" : "opacity-0"}`}
				/>
			))}
			<span className="relative z-10 inline-flex items-center gap-3">
				{children}
			</span>
			<div className="pointer-events-none absolute inset-0 z-20 bg-linear-to-r from-white/0 via-white/10 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
		</button>
	);
}

export default function Hero({
	introRef,
	aboutRef,
	downloadRef,
}: {
	introRef: RefObject<HTMLDivElement | null>;
	aboutRef: RefObject<HTMLDivElement | null>;
	downloadRef: RefObject<HTMLDivElement | null>;
}) {
	const t = useTranslations("Introduction");
	const tDownload = useTranslations("Download-Component");
	const router = useRouter();
	usePauseOffscreen(introRef);
	const [manualLogo, setManualLogo] = useState<HeroLogo | null>(null);
	const [isJune, setIsJune] = useState(false);
	useEffect(() => {
		setIsJune(new Date().getMonth() === 5);
	}, []);
	const seasonalLogo = isJune ? LOGO_PRIDE : LOGO_DEFAULT;
	const activeLogo = manualLogo ?? seasonalLogo;

	// Type "aurora" to change the logo.
	useEffect(() => {
		let typed = "";
		const onKeyDown = ({ key, target }: KeyboardEvent) => {
			if (target instanceof HTMLInputElement || key.length !== 1) return;
			typed = (typed + key.toLowerCase()).slice(-LOGO_WORD.length);
			if (typed !== LOGO_WORD) return;
			typed = "";
			setManualLogo((current) => {
				const index = LOGO_ROTATION.indexOf(current ?? seasonalLogo);
				return LOGO_ROTATION[(index + 1) % LOGO_ROTATION.length];
			});
		};
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [seasonalLogo]);

	return (
		<div
			ref={introRef}
			className="relative flex min-h-svh flex-col items-center justify-center gap-4 overflow-hidden text-wrap bg-gray-950 py-28 text-white"
		>
			<StarsBackground twinkle />
			<ShootingStars />
			<div aria-hidden className="aurora-glow" />
			<div className="z-10 flex max-w-(--breakpoint-2xl) flex-col items-center justify-center gap-5 lg:m-0">
				<div className="mb-4 flex w-5/6 items-center justify-start md:w-3/4 lg:w-2/3">
					<h1 className="bg-linear-to-r from-aurora-blue via-aurora-darkblue to-aurora-orangina bg-clip-text text-6xl font-extrabold uppercase tracking-widest text-transparent md:text-7xl lg:text-9xl">
						<img src={activeLogo} alt="Aurora Logo" />
					</h1>
				</div>
				<div className="flex w-5/6 flex-col gap-3 text-2xl font-semibold md:w-3/4 md:text-3xl lg:w-2/3 lg:text-4xl">
					<BlurText text={t("tagline")} className="text-2xl" />

					<TextLoop className="italic max-md:min-h-14 max-md:whitespace-normal max-md:text-xl">
						<span
							className={
								"bg-linear-to-r from-aurora-blue via-aurora-darkblue to-aurora-orangina bg-clip-text text-transparent"
							}
						>
							{t("loop-1")}
						</span>
						<span
							className={
								"bg-linear-to-r from-aurora-blue to-aurora-lightorange bg-clip-text text-transparent"
							}
						>
							{t("loop-2")}
						</span>
						<span
							className={
								"bg-linear-to-r from-aurora-blue to-aurora-lightorange bg-clip-text text-transparent"
							}
						>
							{t("loop-3")}
						</span>
						<span
							className={
								"bg-linear-to-r from-aurora-blue to-aurora-darkblue bg-clip-text text-transparent"
							}
						>
							{t("loop-4")}
						</span>
						<span
							className={
								"bg-linear-to-r from-aurora-blue to-aurora-darkblue bg-clip-text text-transparent"
							}
						>
							{t("loop-5")}
						</span>
						<span
							className={
								"bg-linear-to-r from-aurora-lightred to-aurora-orangina bg-clip-text text-transparent"
							}
						>
							{t("loop-6")}
						</span>
						<span
							className={
								"bg-linear-to-r from-aurora-lightred to-aurora-orangina bg-clip-text text-transparent"
							}
						>
							{t("loop-7")}
						</span>
						<span
							className={
								"bg-linear-to-r from-aurora-blue to-aurora-darkblue bg-clip-text text-transparent"
							}
						>
							{t("loop-8")}
						</span>
					</TextLoop>
				</div>
				<div className="flex w-5/6 flex-col items-center gap-4 md:w-3/4 md:flex-row md:flex-wrap lg:w-2/3">
					<HeroButton
						activeLogo={activeLogo}
						gradient="downloadGradient"
						onClick={() =>
							downloadRef.current?.scrollIntoView({ behavior: scrollBehavior() })
						}
					>
						<Download className="h-5 w-5" />
						{tDownload("get-aurora")}
					</HeroButton>
					<HeroButton
						activeLogo={activeLogo}
						gradient="docsGradient"
						onClick={() => {
							router.push("https://docs.getaurora.dev");
						}}
					>
						{t("go-to-docs")}
						<ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
					</HeroButton>
					<button
						type="button"
						className="group inline-flex items-center gap-2 px-4 py-3 text-lg font-semibold text-zinc-200 transition-colors hover:text-white"
						onClick={() =>
							aboutRef.current?.scrollIntoView({ behavior: scrollBehavior() })
						}
					>
						{t("learn-more")}
						<ArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
					</button>
				</div>
				<p className="flex w-5/6 items-center gap-3 text-zinc-300 md:w-3/4 lg:w-2/3">
					<span className="shrink-0">
						<KDELogo size={32} />
					</span>
					{t("powered")}
				</p>
			</div>
		</div>
	);
}
