<script lang="ts">
	import SocialMetadata from '#lib/components/SocialMetadata.svelte';
	import { Card } from 'flowbite-svelte';
	import RepackDownloadButton from '#lib/components/RepackDownloadButton.svelte';
	import mupen64 from '#lib/assets/mupen64.svg';
	import MupenLogo from './MupenLogo.svelte';
	import lua from '#lib/assets/lua.svg';
	import demo from '#lib/assets/demo.webp';
	import Hero from '#lib/components/Hero.svelte';
	import Title from '#lib/components/Title.svelte';
	import { resolve } from '$app/paths';
	import versions from '#lib/assets/versions.json';
	import redux from '#lib/assets/sm64luaredux.webp';
	import ugui from '#lib/assets/ugui.webp';
	import type { HomePageData } from '#lib/types/home.ts';
	import ReleaseDate from '#lib/components/ReleaseDate.svelte';

	let { data, nightly = false }: { data: HomePageData; nightly?: boolean } = $props();

	const releaseProducts = {
		mupen64: { label: 'Mupen64', icon: mupen64 },
		redux: { label: 'SM64 Lua Redux', icon: redux },
		ugui: { label: 'ugui', icon: ugui }
	};

	const released_150 = true; //
	let nightly_hovered = $state(false);
	let nightly_hover_timeout: ReturnType<typeof setTimeout> | undefined;

	function handleNightlyHover(hovered: boolean) {
		clearTimeout(nightly_hover_timeout);

		if (hovered) {
			nightly_hovered = true;
		} else {
			nightly_hover_timeout = setTimeout(() => (nightly_hovered = false), 80);
		}
	}
</script>

<SocialMetadata
	title={nightly ? 'Mupen64 Nightly' : 'Mupen64'}
	description="Mupen64 is an advanced N64 TASing emulator."
/>

<main>
	<Hero
		name={nightly ? 'Mupen64 Nightly' : 'Mupen64'}
		version={nightly ? undefined : versions.mupen64}
		version_hovered={nightly_hovered}
		description={nightly || nightly_hovered
			? 'Bleeding-edge builds of the advanced N64 TASing emulator.'
			: 'Advanced N64 TASing emulator.'}
		logo={mupen64}
		repository="https://github.com/mupen64/mupen64-rr-lua"
		docs={nightly
			? resolve('/docs/[product]/[channel]', { product: 'mupen64', channel: 'nightly' })
			: resolve('/docs/[product]', { product: 'mupen64' })}
		palette={nightly || nightly_hovered ? 'mupen64-nightly' : 'mupen64'}
		dark={true}
	>
		{#snippet logoContent()}
			<MupenLogo duration={16} nightly={nightly || nightly_hovered} />
		{/snippet}
		{#snippet button()}
			<RepackDownloadButton
				channels={['stable', 'nightly']}
				primaryChannel={nightly ? 'nightly' : 'stable'}
				variant="home"
				released150={released_150}
				onNightlyHover={handleNightlyHover}
			/>
		{/snippet}
	</Hero>

	{#if data.releases.length}
		<section class="pt-16" aria-labelledby="latest-releases">
			<Title id="latest-releases">Latest releases</Title>
			<div class="mx-auto box-content max-w-6xl px-4 sm:px-8 lg:px-16">
				<div class="mb-5 flex flex-wrap items-center justify-between gap-3">
					<p class="text-slate-600 dark:text-slate-400">
						The latest Mupen64 project family updates.
					</p>
					<a href={resolve('/releases')} class="app-link text-sm font-semibold">All releases →</a>
				</div>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<div
					class="flex snap-x snap-mandatory gap-5 overflow-x-auto rounded-2xl pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500"
					role="region"
					aria-label="Latest release summaries"
					tabindex="0"
				>
					{#each data.releases as release (release.id)}
					{const product = $derived(releaseProducts[release.product])}
						<a
							href={resolve(`/releases#${release.id}`)}
							class="w-80 max-w-[85vw] shrink-0 snap-start rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500"
							aria-label={`Read release notes for ${product.label} ${release.title}`}
						>
							<article
								class="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white/80 shadow-sm transition hover:border-emerald-500 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-emerald-600"
							>
								<div class="h-1 bg-emerald-500 dark:bg-emerald-600"></div>
								<div class="flex flex-1 flex-col p-6">
									<header class="mb-4 flex items-center gap-3">
										<img src={product.icon} alt="" class="h-10 w-10 shrink-0 object-contain" />
										<div class="min-w-0">
											<p class="text-sm text-slate-500 dark:text-slate-400">
												{product.label}
												{#if release.date}
													<span aria-hidden="true"> · </span>
													<ReleaseDate
														date={release.date}
														class="text-xs text-slate-500 dark:text-slate-400"
													/>
												{/if}
											</p>
											<h2 class="text-xl font-bold break-words">{release.title}</h2>
										</div>
									</header>
									<p
										class="mb-6 line-clamp-4 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300"
									>
										{release.summary || 'Explore the changes in this release.'}
									</p>
								</div>
							</article>
						</a>
					{/each}
				</div>
			</div>
		</section>
	{/if}

	<section id="showcase" class="pt-16">
		<Title id="showcase">Showcase</Title>
		<div class="mx-auto box-content max-w-6xl px-16">
			<div class="flex flex-col items-center justify-center">
				<img src={demo} alt="Demo" class="object-contain" />
			</div>
		</div>
	</section>

	<section id="features" class="py-16">
		<Title id="features">Features</Title>
		<div class="mx-auto box-content max-w-6xl px-16">
			<div class="flex flex-row flex-wrap justify-center gap-8">
				<Card class="w-80 max-w-72 p-4">
					<p class="text-xl font-semibold">🔋 Batteries Included</p>
					<p class="text-sm">
						The Mupen64 Repack comes with plugins, Lua scripts, and more to get you TASing right
						away.
					</p>
				</Card>
				<Card class="w-80 max-w-72 p-4">
					<p class="text-xl font-semibold">⌛ Rerecording</p>
					<p class="text-sm">
						Features the basics like movies and savestates, but also advanced tools like Piano Roll
						and Seeking.
					</p>
				</Card>
				<Card class="w-80 max-w-72 p-4">
					<p class="text-xl font-semibold">⚡ High Performance</p>

					<p class="text-sm">
						Mupen64 and its first-party plugins are optimized for TASing workloads and deliver
						consistently high performance.
					</p>
				</Card>
				<Card class="w-80 max-w-72 p-4">
					<p class="flex flex-row items-center gap-2 text-xl font-semibold">
						<img src={lua} alt="Lua Logo" class="w-8" />
						Lua Integration
					</p>

					<p class="text-sm">
						Contains a comprehensive Lua API which allows automating and enhancing your TASing
						workflow.
					</p>
				</Card>
				<Card class="w-80 max-w-72 p-4">
					<p class="text-xl font-semibold">🌳 Rich Ecosystem</p>
					<p class="text-sm">
						Rich ecosystem of advanced TASing tools and plugins geared towards increasing TASer
						productivity.
					</p>
				</Card>
				<Card class="w-80 max-w-72 p-4">
					<p class="text-xl font-semibold">🔌 Extendable</p>
					<p class="text-sm">The GUI can be extended seamlessly using Lua APIs.</p>
				</Card>
				<Card class="w-80 max-w-72 p-4">
					<p class="text-xl font-semibold">💪 Poweruser-Friendly</p>
					<p class="text-sm">
						Features a Command Palette and a hotkey for each action to give powerusers the freedom
						they need.
					</p>
				</Card>
				<Card class="w-80 max-w-72 p-4">
					<p class="text-xl font-semibold">🎥 Video Capture</p>
					<p class="text-sm">
						Capture stable and perfectly synchronized video directly from the emulator faster than
						realtime using VFW or FFmpeg.
					</p>
				</Card>
				<Card class="w-80 max-w-72 p-4">
					<p class="text-xl font-semibold">🎮 Cheats</p>
					<p class="text-sm">Support for GameShark cheats and GS button emulation.</p>
				</Card>
			</div>
		</div>
	</section>
</main>
