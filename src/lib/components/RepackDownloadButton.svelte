<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { Button, Dropdown, DropdownItem } from 'flowbite-svelte';
	import { ChevronDownOutline, QuestionCircleSolid, WindowsSolid } from 'flowbite-svelte-icons';
	import {
		downloadUrls,
		startDownloadFromChannel,
		type Channel
	} from '#lib/helpers/RepackDownloadHelper.ts';
	import ChannelPill from '#lib/components/ChannelPill.svelte';
	import Pill from '#lib/components/Pill.svelte';

	let {
		channels,
		variant,
		released150 = true,
		primaryChannel: requestedPrimaryChannel = undefined,
		onNightlyHover
	}: {
		channels: ('stable' | 'nightly')[];
		variant: 'home' | 'release';
		released150?: boolean;
		primaryChannel?: 'stable' | 'nightly';
		onNightlyHover?: (hovered: boolean) => void;
	} = $props();

	let primaryChannel = $derived(
		requestedPrimaryChannel ?? (channels.includes('stable') ? 'stable' : 'nightly')
	);
	let primary = $derived(`${primaryChannel}-windows-${released150 ? 'x64' : 'x86'}` as Channel);
	let homeOptions = $derived.by(() => {
		const options: Channel[] = [];

		if (primaryChannel === 'nightly' && channels.includes('nightly')) {
			options.push('nightly-windows-x86');
		}
		if (channels.includes('stable')) {
			if (primaryChannel === 'nightly' && released150) {
				options.push('stable-windows-x64');
			}
			if (released150) options.push('stable-windows-x86');
		}
		if (primaryChannel === 'stable' && channels.includes('nightly')) {
			options.push('nightly-windows-x64', 'nightly-windows-x86');
		}

		return options;
	});

	function handleDownload(event: MouseEvent, channel: Channel) {
		event.preventDefault();
		const cleanup = startDownloadFromChannel(channel);
		setTimeout(() => {
			goto(resolve('/downloaded/[channel]', { channel }));
			setTimeout(() => cleanup(), 1000);
		}, 300);
	}
</script>

{#if variant === 'home'}
	<div class="flex w-full flex-nowrap items-stretch justify-center gap-2 md:w-auto">
		<Button
			href={downloadUrls[primary]}
			color="blue"
			class="inline-flex w-fit max-w-full items-center justify-start gap-2 border-b-4 border-b-blue-900 text-left active:mt-1 active:border-b-0"
			onclick={(event: MouseEvent) => handleDownload(event, primary)}
		>
			<WindowsSolid class="h-5 w-5 shrink-0" />
			<span
				>Download {primaryChannel === 'nightly' ? 'Nightly · ' : ''}{released150 ? '64' : '32'}-bit
				for Windows</span
			>
		</Button>
		<Button
			type="button"
			aria-label="More download options"
			color="blue"
			class="inline-flex items-center gap-2 self-stretch border-b-4 border-b-blue-900 active:mt-1 active:border-b-0"
		>
			<ChevronDownOutline class="h-5 w-5" />
		</Button>

		<Dropdown placement="bottom-end" class="list-none">
			{#each homeOptions as option (option)}
				{const channel = $derived(option.startsWith('nightly-') ? 'nightly' : 'stable')}
				<DropdownItem
					class={channel === 'nightly' ? 'group/nightly' : undefined}
					href={downloadUrls[option]}
					onmouseenter={() => channel === 'nightly' && onNightlyHover?.(true)}
					onmouseleave={() => channel === 'nightly' && onNightlyHover?.(false)}
					onclick={(event) => handleDownload(event, option)}
				>
					<div class="flex w-full flex-col items-start text-left leading-tight">
						<div class="flex flex-row items-center gap-1">
							<WindowsSolid class="mb-px h-4 w-4" />
							<p class="text-base">Windows ({option.endsWith('x86') ? '32' : '64'}-bit)</p>
							<ChannelPill {channel} />
						</div>
						<p class="text-xs font-light opacity-70">
							{channel === 'stable'
								? "Compatible with Jabo's plugins. Not recommended for general use."
								: 'Bleeding-edge features with potential instability'}
						</p>
					</div>
				</DropdownItem>
			{/each}
			<DropdownItem>
				<div class="flex w-full flex-col items-start text-left leading-tight">
					<div class="flex flex-row items-center gap-1">
						<QuestionCircleSolid class="mb-px h-4 w-4" />
						<p class="text-base">Download for Linux</p>
						<Pill color="gray" text="Unavailable" />
					</div>
					<p class="text-xs font-light opacity-70">
						To run Mupen64 on Linux, use <a class="app-link" href="https://usebottles.com/"
							>Bottles</a
						>.<br />
						Linux builds coming soon.
					</p>
				</div>
			</DropdownItem>
		</Dropdown>
	</div>
{:else}
	{#each channels as channel (channel)}
		{const download64 = $derived(`${channel}-windows-x64` as const)}
		{const download32 = $derived(`${channel}-windows-x86` as const)}
		<div class="flex items-stretch gap-2">
			<Button
				href={downloadUrls[download64]}
				color={channel === 'nightly' ? 'red' : 'green'}
				class={`inline-flex h-9 items-center gap-2 border-b-4 active:mt-1 active:border-b-0 ${channel === 'nightly' ? 'border-b-red-900' : 'border-b-green-900'}`}
				onclick={(event: MouseEvent) => handleDownload(event, download64)}
			>
				<WindowsSolid class="h-5 w-5 shrink-0" />
				<span>Download 64-bit for Windows</span>
			</Button>
			<Button
				type="button"
				aria-label="More download options"
				color={channel === 'nightly' ? 'red' : 'green'}
				class={`inline-flex h-9 items-center self-stretch border-b-4 active:mt-1 active:border-b-0 ${channel === 'nightly' ? 'border-b-red-900' : 'border-b-green-900'}`}
			>
				<ChevronDownOutline class="h-5 w-5" />
			</Button>
			<Dropdown placement="bottom-end" class="list-none">
				<DropdownItem
					href={downloadUrls[download32]}
					onclick={(event) => handleDownload(event, download32)}
				>
					<div class="flex flex-col items-start text-left leading-tight">
						<div class="flex items-center gap-1">
							<WindowsSolid class="h-4 w-4" /><span>Windows (32-bit)</span><ChannelPill {channel} />
						</div>
						<p class="text-xs font-light opacity-70">
							{channel === 'stable'
								? "Compatible with Jabo's plugins. Not recommended for general use."
								: 'Bleeding-edge features with potential instability'}
						</p>
					</div>
				</DropdownItem>
			</Dropdown>
		</div>
	{/each}
{/if}
