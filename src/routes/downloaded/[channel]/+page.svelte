<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { Channel } from '#lib/helpers/RepackDownloadHelper.ts';
	import { downloadUrls } from '#lib/helpers/RepackDownloadHelper.ts';
	import MupenLogo from '#lib/components/MupenLogo.svelte';
	import StarBeg from '#lib/components/StarBeg.svelte';
	import SocialMetadata from '#lib/components/SocialMetadata.svelte';
	const channel = $derived(page.params.channel as Channel);

	const channelToDocs = {
		'stable-windows-x86': 'stable',
		'stable-windows-x64': 'stable',
		'nightly-windows-x86': 'nightly',
		'nightly-windows-x64': 'nightly'
	} as const satisfies Record<Channel, string>;
	const docsChannel = $derived(channelToDocs[channel]);
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<SocialMetadata
	title={`Download ${page.params.channel} · Mupen64`}
	description={`Thank you for downloading Mupen64 ${page.params.channel}.`}
/>

<main>
	<section id="wiki" class="mx-auto max-w-6xl p-4 py-16">
		<div
			class="mx-auto mb-8 flex max-w-4xl flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between"
		>
			<div class="flex w-full flex-col items-center gap-2">
				<div class="h-32 w-32">
					<MupenLogo duration={16} nightly={channel.startsWith('nightly-')} />
				</div>

				<br />

				<p class="text-center text-xl">Thank you for downloading Mupen64 {channel}!</p>

				{#if docsChannel}
					<p class="text-center">
						Visit the
						<a
							class="app-link"
							href={resolve('/docs/[product]/[channel]', { product: 'mupen64', channel: docsChannel })}
							>Quickstart guide</a
						>
						for instructions on how to use Mupen64.
					</p>
				{:else}
					<p class="text-center">
						There is no documentation for the <b>{channel}</b> channel.<br />Refer to the
						corresponding pull request's description for more context.
					</p>
				{/if}
				<br />

				<p class="text-center">
					Download didn't start? Try the
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- External GitHub archive. -->
					<a class="app-link" href={downloadUrls[channel]}>direct download</a>.
				</p>

				<StarBeg class="mt-8 max-w-xl" />
			</div>
		</div>
	</section>
</main>
