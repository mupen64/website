<script lang="ts">
	import { Button } from 'flowbite-svelte';
	import { BookOutline, CodeOutline } from 'flowbite-svelte-icons';

	let {
		name,
		description,
		logo,
		logoContent = undefined,
		repository,
		docs = undefined,
		button = undefined,
		palette,
		dark,
		version = undefined,
		version_hovered = false
	} = $props();
</script>

<section
	class="full-bleed full-bleed-hero -mt-16 border-b border-slate-200 pt-32 pb-24 shadow-lg dark:border-slate-700"
	data-palette={palette}
>
	<div class="mx-auto max-w-6xl">
		<div
			class="flex flex-row flex-wrap items-center justify-center gap-12 {palette.startsWith(
				'mupen64'
			)
				? 'text-slate-950 dark:text-white'
				: dark
					? 'text-white'
					: 'text-slate-950'}"
		>
			<div class="relative h-48 w-48 shrink-0">
				{#if logoContent}
					{@render logoContent()}
				{:else}
					<img src={logo} alt="{name} Logo" fetchpriority="high" class="object-fit h-full w-full" />
				{/if}
			</div>
			<div class="flex flex-col gap-4">
				<div
					class="flex flex-col items-center justify-center gap-2 text-center text-5xl leading-tight font-bold md:flex-row md:items-center md:justify-start md:text-left"
				>
					<p>{name}</p>
					{#if version}
						<span class="inline-block h-[1.25em] overflow-hidden leading-tight">
							<span
								class={`block transition-transform duration-200 ${version_hovered ? '-translate-y-full' : ''}`}
							>
								{version}
							</span>

							<span
								class={`block transition-transform duration-200 ${version_hovered ? '-translate-y-full' : ''}`}
							>
								Nightly
							</span>
						</span>
					{/if}
				</div>
				<p class="text-center text-lg md:text-left">{description}</p>
				<div class="flex flex-wrap items-center justify-center gap-4 md:justify-start">
					{#if button}
						{@render button(dark)}
					{/if}

					{#if docs}
						<Button
							href={docs}
							color={dark ? 'light' : 'dark'}
							class="inline-flex items-center gap-2 shadow-sm"
						>
							<BookOutline class="h-6 w-6" />
							<span>Docs</span>
						</Button>
					{/if}

					<Button
						href={repository}
						color={dark ? 'light' : 'dark'}
						class="inline-flex items-center gap-2 shadow-sm"
					>
						<CodeOutline class="h-6 w-6" />
						<span>See Source</span>
					</Button>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	section {
		--hero-grid-line: color-mix(in srgb, var(--hero-start) 40%, transparent);
		background:
			repeating-linear-gradient(45deg, var(--hero-grid-line) 0 1px, transparent 1px 10px),
			repeating-linear-gradient(-45deg, var(--hero-grid-line) 0 1px, transparent 1px 10px),
			radial-gradient(circle at center, var(--hero-start), var(--hero-end));
	}

	section[data-palette='mupen64'] {
		--hero-start: var(--color-hero-mupen64-start);
		--hero-end: var(--color-hero-mupen64-end);
	}

	section[data-palette='mupen64-nightly'] {
		--hero-start: var(--color-hero-mupen64-nightly-start);
		--hero-end: var(--color-hero-mupen64-nightly-end);
	}

	section[data-palette='ugui'] {
		--hero-start: var(--color-hero-ugui-start);
		--hero-end: var(--color-hero-ugui-end);
	}

	section[data-palette='neutral'] {
		--hero-start: var(--color-hero-neutral-start);
		--hero-end: var(--color-hero-neutral-end);
	}
</style>
