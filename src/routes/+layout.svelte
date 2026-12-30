<script lang="ts">
	import '../app.css';
	import mupen64 from '#lib/assets/mupen64.svg';
	import sm64luaredux from '#lib/assets/sm64luaredux.webp';
	import ugui from '#lib/assets/ugui.webp';
	import stroop from '#lib/assets/stroop.svg';
	import org from '#lib/assets/org.svg';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { SITE_ORIGIN } from '#lib/site.ts';
	import { NavBrand, Navbar, Button } from 'flowbite-svelte';
	import { ChevronDownOutline, DiscordSolid, HeartSolid } from 'flowbite-svelte-icons';
	import DocsSearch from '#lib/components/DocsSearch.svelte';
	import type { Snippet } from 'svelte';
	import StarBeg from '#lib/components/StarBeg.svelte';
	import GithubLogo from '#lib/assets/GithubLogo.svelte';

	type DocsSearchItem = {
		title: string;
		href: string;
		product: string;
		channel: string;
		content: string;
	};

	let { children, data }: { children: Snippet; data: { docs_search: DocsSearchItem[] } } = $props();

	const canonicalUrl = $derived(`${SITE_ORIGIN}${page.url.pathname}`);
	const maintenance = false;
	const navItemClass =
		'!text-slate-900 hover:!bg-slate-200/70 hover:!text-primary-600 dark:!text-slate-100 dark:hover:!bg-slate-800/70 dark:hover:!text-primary-400';
	const navListClass =
		'flex w-full flex-col gap-1 rounded-lg border-slate-400 p-2 dark:border-slate-600 lg:w-auto lg:flex-row lg:overflow-visible lg:border-0 lg:p-0';
	const megaMenuClass =
		'z-50 mt-2 w-fit rounded-xl !border-b border-dotted border-slate-400 bg-slate-100/95 p-2 text-slate-900 shadow-lg dark:border-slate-500 dark:bg-slate-800/95 dark:text-slate-100';
	const megaMenuItemClass =
		'block -mx-2 w-[calc(100%+1rem)] !border-b border-dotted border-slate-400/70 px-4 py-2 text-sm text-slate-900 transition-colors hover:bg-slate-200/70 hover:text-primary-600 first:rounded-t-lg last:!border-b-0 last:rounded-b-lg dark:border-slate-500/70 dark:bg-slate-800/95 dark:text-slate-100 dark:hover:bg-slate-700/95 dark:hover:text-primary-300';
	const discordUrl = 'https://discord.gg/hFANcme32k';
	let projectsOpen = $state(false);
	let navOpen = $state(false);
	let orgOpen = $state(false);

	const projectItems = [
		{ name: 'Mupen64', href: resolve('/'), icon: mupen64 },
		{ name: 'SM64 Lua Redux', href: resolve('/sm64luaredux'), icon: sm64luaredux },
		{ name: 'ugui', href: resolve('/ugui'), icon: ugui },
		{ name: 'STROOP Original', href: resolve('/stroop-original'), icon: stroop },
		{ name: 'STROOP Refactor', href: resolve('/stroop-refactor'), icon: stroop }
	];
</script>

<svelte:head>
	<link rel="canonical" href={canonicalUrl} />
	<link rel="icon" href={mupen64} />
</svelte:head>

<div class="site-shell flex min-h-dvh flex-col">
	<div
		class="sticky top-0 z-50 mx-auto w-full shrink-0 border-b border-slate-400 bg-white shadow-sm md:max-w-6xl md:rounded-b-xl md:border-x dark:border-slate-600 dark:bg-slate-900"
	>
		<Navbar fluid breakpoint="lg" class="relative mr-auto ml-auto max-w-6xl bg-transparent!">
			<NavBrand
				href={resolve('/')}
				class="text-xl font-semibold text-slate-900 dark:text-slate-100"
			>
				<img src={org} alt="Mupen64 Logo" class="object-fit w-8 pr-1" />
				<span>Mupen64 Organization</span>
			</NavBrand>

			<button
				type="button"
				class="inline-flex items-center rounded-lg p-2 text-xl text-slate-900 hover:bg-slate-200 lg:hidden dark:text-slate-100 dark:hover:bg-slate-800"
				aria-label={navOpen ? 'Close main menu' : 'Open main menu'}
				aria-expanded={navOpen}
				onclick={() => (navOpen = !navOpen)}>☰</button
			>

			<div class={`${navOpen ? 'block' : 'hidden'} w-full lg:block lg:w-auto`}>
				<div class="flex w-full items-center gap-1 lg:flex lg:w-auto">
					<div class={`${navListClass} lg:items-stretch lg:self-stretch`}>
						<div class="group relative w-full lg:flex lg:w-auto lg:items-stretch lg:self-stretch">
							<button
								type="button"
								class={`${navItemClass} inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium`}
								aria-haspopup="true"
								aria-expanded={projectsOpen}
								onclick={() => (projectsOpen = !projectsOpen)}
							>
								Projects
								<span
									aria-hidden="true"
									class="text-xs transition-transform group-hover:rotate-180"
								>
									<ChevronDownOutline />
								</span>
							</button>
							<div
								class={`${megaMenuClass} ${projectsOpen ? 'visible opacity-100' : 'invisible opacity-0'} absolute top-full left-0 !mt-0 min-w-48 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100`}
							>
								{#each projectItems as item (item.name)}
									<a href={item.href} class={`${megaMenuItemClass} flex items-center gap-2`}>
										<img
											src={item.icon}
											alt=""
											class="h-5 w-5 shrink-0 rounded-sm object-contain"
										/>
										<span>{item.name}</span>
									</a>
								{/each}
							</div>
						</div>
						<div class="group relative w-full lg:flex lg:w-auto lg:items-stretch lg:self-stretch">
							<button
								type="button"
								class={`${navItemClass} inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium`}
								aria-haspopup="true"
								aria-expanded={orgOpen}
								onclick={() => (orgOpen = !orgOpen)}
							>
								Org
								<span
									aria-hidden="true"
									class="text-xs transition-transform group-hover:rotate-180"
								>
									<ChevronDownOutline />
								</span>
							</button>
							<div
								class={`${megaMenuClass} ${orgOpen ? 'visible opacity-100' : 'invisible opacity-0'} absolute top-full left-0 !mt-0 min-w-48 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100`}
							>
								<a href={resolve('/org/expenses')} class={megaMenuItemClass}>
									<span>Expenses</span>
								</a>
							</div>
						</div>
						<a
							href={resolve('/releases')}
							class={`${navItemClass} flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium lg:flex lg:w-auto lg:justify-start`}
							>Releases</a
						>
						<a
							href={resolve('/docs/mupen64/stable')}
							class={`${navItemClass} flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium lg:flex lg:w-auto lg:justify-start`}
							>Docs</a
						>
						<Button href={discordUrl} class="m-1 w-full sm:w-auto" size="sm">
							<DiscordSolid />
							<span class="ml-2">Discord server</span>
						</Button>
					</div>
				</div>
			</div>

			<div class="w-full lg:mr-2 lg:ml-4 lg:min-w-0 lg:flex-1">
				<DocsSearch items={data.docs_search} />
			</div>
		</Navbar>
	</div>

	<div class="flex-1">
		{#if maintenance}
			<div class="flex min-h-[60vh] items-center justify-center p-8">
				<div
					class="w-full max-w-xl rounded-2xl border border-dashed border-slate-400/70 bg-slate-100/90 p-10 text-center shadow-sm dark:border-slate-600/70 dark:bg-slate-900/90"
				>
					<img
						src={org}
						alt="Organization Logo"
						class="object-fit mx-auto mb-6 w-24 animate-pulse"
					/>
					<h1 class="mb-3 text-3xl font-bold text-slate-900 dark:text-slate-100">
						We'll be right back! 🛠️
					</h1>
					<p class="mb-2 text-lg text-slate-700 dark:text-slate-300">
						The site is currently undergoing maintenance.
					</p>
					<p class="text-sm text-slate-500 dark:text-slate-400">
						Avoid downloading the repacks directly during maintenance, as they might be broken. <br
						/>
						We're working hard to get everything back up and running. Please check back soon.
					</p>
				</div>
			</div>
		{:else}
			{@render children?.()}
		{/if}
	</div>

	<footer class="full-bleed noise bg-slate-100/70 dark:bg-slate-900/70">
		<hr class="border-dashed border-slate-400/70 dark:border-slate-600/70" />
		<div class="flex flex-col items-center justify-center p-10 text-center">
			<div class="mb-5 flex flex-row items-center gap-2">
				<img src={org} alt="Mupen64 Logo" class="object-fit w-10" />
				<p class="text-2xl font-bold">Mupen64 Organization</p>
			</div>
			<p class="mb-5 max-w-2xl text-center">
				The Mupen64 Organization is a shared-ownership organization maintained by developers around
				the world.
				<br />
				Feel free to contribute!
			</p>

			<p class="mb-5 max-w-2xl text-center">
				Need support? Join our Discord server for live support and community discussions.
			</p>

			<div class="flex flex-row gap-2">
				<Button href={discordUrl} class="mb-5" size="sm" pill>
					<DiscordSolid />
					<span class="ml-2">Discord server</span>
				</Button>
				<Button class="mb-5" size="sm" pill href="https://github.com/mupen64">
					<GithubLogo class="w-5" />
					<span class="ml-2">Follow on GitHub</span>
				</Button>
				<Button class="mb-5" size="sm" pill href="https://codeberg.org/mupen64">
					<HeartSolid />
					<span class="ml-2">Follow on Codeberg</span>
				</Button>
			</div>

			<a class="app-link" href="https://github.com/mupen64">© 2026 Mupen64 Organization</a>
			<p>Licensed under GNU GPL v2 License</p>
		</div>
	</footer>
</div>

<style>
	@media (min-width: 80rem) {
		footer {
			background-color: light-dark(
				color-mix(in srgb, var(--color-slate-100) 70%, var(--color-surface-100)),
				color-mix(in srgb, var(--color-slate-900) 70%, var(--color-surface-100))
			);
		}

		.site-shell {
			--gutter-offset: clamp(1.5rem, (100vw - var(--container-7xl)) / 2, 8rem);
			--gutter-width: calc(var(--gutter-offset) / 2);
			--page-inset: calc(var(--gutter-offset) + var(--gutter-width));
			--grid-spacing: 1.5rem;
			--gutter-grid: color-mix(in srgb, var(--color-surface-content) 10%, transparent);
			--gutter-shadow: var(--color-gutter-shadow);
			--outer-grid-line: color-mix(in srgb, var(--color-surface-content) 4%, transparent);
			--outer-grid-columns: repeating-linear-gradient(
				to right,
				var(--outer-grid-line) 0 1px,
				transparent 1px var(--grid-spacing)
			);
			--outer-grid-rows: repeating-linear-gradient(
				to bottom,
				var(--outer-grid-line) 0 1px,
				transparent 1px var(--grid-spacing)
			);
			position: relative;
			isolation: isolate;
			padding-inline: var(--page-inset);
			background:
				var(--outer-grid-columns) left top / var(--gutter-offset) 100% no-repeat,
				var(--outer-grid-rows) left top / var(--gutter-offset) 100% no-repeat,
				var(--outer-grid-columns) right top / var(--gutter-offset) 100% no-repeat,
				var(--outer-grid-rows) right top / var(--gutter-offset) 100% no-repeat;
		}

		.site-shell::before,
		.site-shell::after {
			content: '';
			position: absolute;
			inset-block: 0;
			z-index: -1;
			inline-size: var(--gutter-width);
			pointer-events: none;
			background-color: light-dark(
				color-mix(in srgb, var(--color-surface-100) 94%, var(--color-black)),
				color-mix(in srgb, var(--color-surface-100) 65%, var(--color-black))
			);
			background-image:
				linear-gradient(to right, var(--gutter-grid) 1px, transparent 1px),
				linear-gradient(to bottom, var(--gutter-grid) 1px, transparent 1px);
			background-size: var(--grid-spacing) var(--grid-spacing);
			border-right: 1px solid var(--gutter-grid);
			box-shadow: inset 0 0 0.625rem var(--gutter-shadow);
		}

		.site-shell::before {
			inset-inline-start: var(--gutter-offset);
		}

		.site-shell::after {
			inset-inline-end: var(--gutter-offset);
		}
	}
</style>
