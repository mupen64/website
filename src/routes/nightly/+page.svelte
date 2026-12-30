<script lang="ts">
	import HomePage from '#lib/components/HomePage.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<HomePage {data} nightly />
