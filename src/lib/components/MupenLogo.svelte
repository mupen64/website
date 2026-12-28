<script lang="ts">
	import logo from '$lib/assets/mupen64-rotatable.svg?raw';

	let { nightly = false }: { nightly?: boolean } = $props();
	// Keep gradient and clip references local when multiple logos are inline.
	const id = $props.id();
	const markup = logo.replaceAll('mupen3d-', `${id}-`);
</script>

<div role="img" aria-label={nightly ? 'Mupen64 Nightly Logo' : 'Mupen64 Logo'} class:nightly>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html markup}
</div>

<style>
	.nightly {
		--mupen-dark: #003f80;
		--mupen-body: #008cff;
		--mupen-inside: #0064bf;
	}
</style>
