<script lang="ts">
	import SocialMetadata from '#lib/components/SocialMetadata.svelte';
	import ugui from '#lib/assets/ugui.webp';
	import Hero from '#lib/components/Hero.svelte';
	import Title from '#lib/components/Title.svelte';
</script>

<SocialMetadata
	title="ugui · Mupen64"
	description="ugui is a flexible immediate-mode Lua GUI library used by projects in the Mupen64 Lua script ecosystem."
/>

<main>
	<Hero
		name="ugui"
		description="Flexible immediate-mode Lua GUI library."
		logo={ugui}
		repository="https://codeberg.org/mupen64/ugui"
		palette="ugui"
		dark={true}
	></Hero>

	<section id="about" class="mb-12 pt-16">
		<Title id="about">About</Title>
		<div class="mx-auto box-content max-w-6xl px-16">
			<div class="flex flex-col items-center justify-center">
				<p>
					ugui is a flexible immediate-mode Lua GUI library used by projects in the Mupen64 Lua
					script ecosystem.
				</p>
			</div>
		</div>
	</section>
</main>
