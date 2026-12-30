<script lang="ts">
	import LogoSpin from './LogoSpin.svelte';

	let { duration = 16, nightly = false }: { duration?: number; nightly?: boolean } = $props();
	// Adapted from Tillin9's Mupen64plus Program Icon (2008), GPL-2.0-or-later.
	const id = $props.id();
	const outer = 25.625;
	const inner = 12.3;
	const upperEdge = [
		[-inner, 0],
		[0, 18],
		[inner, 0]
	];
	const lowerEdge = [
		[inner, 22],
		[3.42, 35],
		[-3.42, 35],
		[-inner, 22]
	];
	const profile = [
		[-outer, 0],
		...upperEdge,
		[outer, 0],
		[outer, 61],
		[inner, 61],
		...lowerEdge,
		[-inner, 61],
		[-outer, 61]
	];

	function project(rotation: number) {
		const yaw = rotation % (Math.PI / 2);
		const sin = Math.SQRT2 * Math.sin(yaw);
		const cos = Math.SQRT2 * Math.cos(yaw);
		const elevation = 0.488;
		const faces: { points: string; fill: string }[] = [];

		// Keep SVG attributes compact while retaining subpixel precision.
		function round(value: number) {
			return Math.round(value * 100) / 100;
		}

		function points(vertices: number[][]) {
			return vertices
				.map(
					([x, y, z]) =>
						`${round(58 + x * cos - z * sin)},${round(27.5 + y + elevation * (x * sin + z * cos))}`
				)
				.join(' ');
		}

		function face(fill: string, vertices: number[][]) {
			faces.push({ points: points(vertices), fill: `url(#${id}-${fill})` });
		}

		function cap(x: number, z: number) {
			face('top', [
				[x * inner, 0, z * inner],
				[x * outer, 0, z * inner],
				[x * outer, 0, z * outer],
				[x * inner, 0, z * outer]
			]);
		}

		function post(x: number, z: number) {
			if (x < 0) {
				face('inside', [
					[-inner, 22, z * outer],
					[-inner, 22, z * inner],
					[-inner, 61, z * inner],
					[-inner, 61, z * outer]
				]);
			}
			if (z < 0) {
				face('inside', [
					[x * outer, 22, -inner],
					[x * inner, 22, -inner],
					[x * inner, 61, -inner],
					[x * outer, 61, -inner]
				]);
			}
			cap(x, z);
		}

		function arch(swap: boolean, side: number) {
			const point = (x: number, y: number, depth: number) =>
				swap ? [side * depth, y, x] : [x, y, side * depth];
			const along = swap ? cos : sin;
			const rise = elevation * (sin * sin + cos * cos);
			if (along * 13 > rise * (inner - 3.42)) {
				face('inside', [
					point(inner, 22, inner),
					point(inner, 22, outer),
					point(3.42, 35, outer),
					point(3.42, 35, inner)
				]);
			}
			for (const x of [-inner, inner]) {
				if (x > 0 && along * 18 > rise * inner) continue;
				face('top', [
					point(x, 0, inner),
					point(x, 0, outer),
					point(0, 18, outer),
					point(0, 18, inner)
				]);
			}
			if (side < 0)
				face(
					'inside',
					[...upperEdge, ...lowerEdge].map(([x, y]) => point(x, y, inner))
				);
		}

		post(-1, -1);
		arch(false, -1);
		arch(true, -1);
		post(-1, 1);
		post(1, -1);
		arch(false, 1);
		arch(true, 1);
		face(
			'body',
			profile.map(([x, y]) => [x, y, outer])
		);
		face(
			'body',
			profile.map(([z, y]) => [outer, y, z])
		);
		cap(1, 1);
		return faces;
	}
</script>

<LogoSpin {duration} {nightly}>
	{#snippet children(angle: number)}
		{const faces = $derived(project(angle))}
		<svg
			viewBox="-2 -2 120 120"
			role="img"
			aria-label={nightly ? 'Mupen64 Nightly Logo' : 'Mupen64 Logo'}
			class={{ nightly }}
		>
			<defs>
				<linearGradient id="{id}-top" x2="0%" y1="-15%" y2="100%">
					<stop stop-color="black" />
					<stop offset="1" stop-color="white" />
				</linearGradient>
				{#each ['body', 'inside'] as shade (shade)}
					<linearGradient
						id="{id}-{shade}"
						gradientUnits="userSpaceOnUse"
						x1="6"
						x2="110"
						y1="70"
						y2="46"
					>
						<stop class="dark-stop" />
						<stop offset="0.5" class={shade === 'inside' ? 'inner-stop' : 'light-stop'} />
						<stop offset="1" class="dark-stop" />
					</linearGradient>
				{/each}
			</defs>
			<g stroke-linejoin="round">
				<path
					d={faces.map(({ points }) => `M${points}Z`).join('')}
					fill="none"
					stroke="black"
					stroke-width="5"
				/>
				<g stroke="white" stroke-width="1.5">
					{#each faces as face, index (index)}
						<polygon points={face.points} fill={face.fill} />
					{/each}
				</g>
			</g>
		</svg>
	{/snippet}
</LogoSpin>

<style>
	stop {
		transition: stop-color 300ms;
	}
	.inner-stop {
		stop-color: #c00;
	}
	.nightly .inner-stop {
		stop-color: #0064bf;
	}
	.dark-stop {
		stop-color: #980000;
	}
	.light-stop {
		stop-color: #f00;
	}
	.nightly .dark-stop {
		stop-color: #003f80;
	}
	.nightly .light-stop {
		stop-color: #008cff;
	}
</style>
