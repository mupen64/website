<script lang="ts">
	import { onMount, type Snippet } from 'svelte';

	let {
		duration = 16,
		nightly = false,
		children
	}: {
		duration?: number;
		nightly?: boolean;
		children: Snippet<[number]>;
	} = $props();

	const turn = Math.PI * 2;
	const baseCoastTime = 0.4;
	let logo: HTMLButtonElement;
	let angle = $state(Math.PI / 4);
	let drag: { id: number; x: number; time: number; scale: number; speed: number } | undefined;
	let origin = Math.PI / 4;
	let extraSpeed = 0;
	let coastTime = baseCoastTime;
	let releasedAt = 0;

	// Integral of (1 - t / T)^3. Sampling the integral keeps the same travel
	// distance even when the browser drops frames.
	function coast(seconds: number) {
		const remaining = Math.max(0, 1 - seconds / coastTime);
		return (coastTime / 4) * (1 - remaining ** 4);
	}

	function fling(speed: number) {
		origin = angle;
		extraSpeed = speed - turn / duration;
		// Each doubling above one turn per second adds another base coast interval.
		coastTime = baseCoastTime * (1 + Math.log2(Math.max(1, Math.abs(speed) / turn)));
		releasedAt = performance.now();
	}

	onMount(() => {
		releasedAt = performance.now();
		let frame: number;
		function rotate(now: number) {
			if (!drag) {
				const t = Math.max(0, now - releasedAt) / 1000;
				const rotation = origin + (turn / duration) * t + extraSpeed * coast(t);
				angle = ((rotation % turn) + turn) % turn;
			}
			frame = requestAnimationFrame(rotate);
		}

		// The angle is time-based, so resuming needs no catch-up frames.
		const observer = new IntersectionObserver((entries) => {
			cancelAnimationFrame(frame);
			if (entries[entries.length - 1].isIntersecting) {
				frame = requestAnimationFrame(rotate);
			}
		});
		observer.observe(logo);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	});

	function grab(event: PointerEvent & { currentTarget: HTMLButtonElement }) {
		if (drag || !event.isPrimary || event.button !== 0) return;
		const button = event.currentTarget;
		button.setPointerCapture(event.pointerId);
		// A half turn per logo width, with the near face following the pointer.
		drag = {
			id: event.pointerId,
			x: event.clientX,
			time: event.timeStamp,
			scale: -Math.PI / button.clientWidth,
			speed: 0
		};
	}

	function move(event: PointerEvent) {
		if (!drag || drag.id !== event.pointerId) return;
		const delta = (event.clientX - drag.x) * drag.scale;
		const dt = Math.max(1, event.timeStamp - drag.time);
		const weight = 1 - Math.exp(-dt / 40);
		drag.speed += weight * ((delta * 1000) / dt - drag.speed);
		drag.x = event.clientX;
		drag.time = event.timeStamp;
		angle = (((angle + delta) % turn) + turn) % turn;
	}

	function release(event: PointerEvent) {
		if (!drag || drag.id !== event.pointerId) return;
		if (event.type === 'pointerup') {
			move(event);
			fling(drag.speed);
		} else {
			fling(turn / duration);
		}
		drag = undefined;
	}

	function keydown(event: KeyboardEvent) {
		if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
		event.preventDefault();
		fling(event.key === 'ArrowLeft' ? turn : -turn);
	}
</script>

<button
	type="button"
	aria-label={nightly ? 'Spin Mupen64 Nightly logo' : 'Spin Mupen64 logo'}
	aria-keyshortcuts="ArrowLeft ArrowRight"
	bind:this={logo}
	class="block w-full cursor-grab touch-pan-y touch-pinch-zoom select-none active:cursor-grabbing"
	onpointerdown={grab}
	onpointermove={move}
	onpointerup={release}
	onpointercancel={release}
	onlostpointercapture={release}
	onkeydown={keydown}
	onclick={(event) => {
		if (event.detail === 0) fling(turn);
	}}
>
	{@render children(angle)}
</button>
