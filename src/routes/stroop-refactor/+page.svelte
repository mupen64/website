<script lang="ts">
	import SocialMetadata from '#lib/components/SocialMetadata.svelte';
	import stroop from '#lib/assets/stroop.svg';
	import Hero from '#lib/components/Hero.svelte';
	import Title from '#lib/components/Title.svelte';
	import versions from '#lib/assets/versions.json';
</script>

<SocialMetadata
	title="STROOP Refactor · Mupen64"
	description="STROOP Refactor, an advanced diagnostic tool for Super Mario 64, offering improved performance and new features over the original STROOP."
/>

<main>
	<Hero
		name="STROOP Refactor"
		version={versions.stroop}
		description="Advanced diagnostic tool for Super Mario 64."
		logo={stroop}
		repository="https://github.com/FramePerfection/STROOP"
		palette="neutral"
		dark={false}
	></Hero>

	<section id="about" class="mb-12 pt-16">
		<Title id="about">About</Title>
		<div class="mx-auto box-content max-w-6xl px-16">
			<div class="flex flex-col items-center justify-center">
				<p>STROOP is a powerful diagnostic tool for Super Mario 64.</p>
				<p>
					This fork of STROOP is a refactored version of the original STROOP with better performance
					and new features.
				</p>
			</div>
		</div>
	</section>
</main>
