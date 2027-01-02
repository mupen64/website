<script lang="ts">
	import { ChevronDownOutline } from 'flowbite-svelte-icons';

	type NavDropdownItem = { name: string; href: string; icon?: string };

	let {
		label,
		items,
		buttonClass
	}: { label: string; items: NavDropdownItem[]; buttonClass: string } = $props();

	const menuClass =
		'z-50 mt-2 w-fit rounded-xl !border-b border-dotted border-slate-400 bg-slate-100/95 p-2 text-slate-900 shadow-lg dark:border-slate-500 dark:bg-slate-800/95 dark:text-slate-100';
	const itemClass =
		'-mx-2 w-[calc(100%+1rem)] !border-b border-dotted border-slate-400/70 px-4 py-2 text-sm text-slate-900 transition-colors hover:bg-slate-200/70 hover:text-primary-600 first:rounded-t-lg last:!border-b-0 last:rounded-b-lg dark:border-slate-500/70 dark:bg-slate-800/95 dark:text-slate-100 dark:hover:bg-slate-700/95 dark:hover:text-primary-300';

	// `open` is the only thing that shows the menu. CSS :hover and :focus-within would keep it
	// open after an item is clicked, since the pointer and focus are still inside it.
	let open = $state(false);
	let pointerType = '';
	let root: HTMLDivElement;

	function hover(event: PointerEvent, value: boolean) {
		// Touch also fires enter and leave events around a tap, which would fight the click toggle.
		if (event.pointerType === 'mouse') open = value;
	}

	function toggle(event: MouseEvent) {
		// A mouse has already opened the menu by hovering, so its click must not close it.
		// `detail` is 0 when the button is activated from the keyboard.
		open = event.detail > 0 && pointerType === 'mouse' ? true : !open;
	}

	function closeIfOutside(target: EventTarget | null) {
		if (!root.contains(target as Node | null)) open = false;
	}
</script>

<svelte:window onpointerdown={(event) => closeIfOutside(event.target)} />

<div
	bind:this={root}
	role="presentation"
	class="relative w-full lg:flex lg:w-auto lg:items-stretch lg:self-stretch"
	onpointerenter={(event) => hover(event, true)}
	onpointerleave={(event) => hover(event, false)}
	onfocusout={(event) => closeIfOutside(event.relatedTarget)}
>
	<button
		type="button"
		class={`${buttonClass} inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium`}
		aria-haspopup="true"
		aria-expanded={open}
		onpointerdown={(event) => (pointerType = event.pointerType)}
		onfocus={(event) => event.currentTarget.matches(':focus-visible') && (open = true)}
		onclick={toggle}
	>
		{label}
		<span aria-hidden="true" class={['text-xs transition-transform', open && 'rotate-180']}>
			<ChevronDownOutline />
		</span>
	</button>
	<div
		class={`${menuClass} ${open ? 'visible opacity-100' : 'invisible opacity-0'} absolute top-full left-0 !mt-0 min-w-48 transition-opacity`}
	>
		{#each items as item (item.name)}
			<!-- eslint-disable svelte/no-navigation-without-resolve -- the caller resolves every href -->
			<a
				href={item.href}
				class={[itemClass, item.icon ? 'flex items-center gap-2' : 'block']}
				onclick={() => (open = false)}
			>
				{#if item.icon}
					<img src={item.icon} alt="" class="h-5 w-5 shrink-0 rounded-sm object-contain" />
				{/if}
				<span>{item.name}</span>
			</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		{/each}
	</div>
</div>
