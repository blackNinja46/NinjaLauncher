<script lang="ts">
  let { animated = true }: { animated?: boolean } = $props();
  const flakes = Array.from({ length: 48 }, (_, i) => ({
    x: (i * 37 + 11) % 100,
    y: (i * 23 + 7) % 100,
    delay: -(i * 1.7),
    duration: 12 + (i % 7) * 2,
    size: 2 + (i % 3),
  }));
</script>

<div class="christmas-snow" class:still={!animated} aria-hidden="true">
  {#each flakes as flake}
    <i
      style={`--x:${flake.x}%;--y:${flake.y}%;--size:${flake.size}px;--delay:${flake.delay}s;--duration:${flake.duration}s`}
    ></i>
  {/each}
</div>

<style>
  .christmas-snow {
    position: absolute;
    inset: 0;
    z-index: 60;
    overflow: hidden;
    pointer-events: none;
    user-select: none;
    container-type: size;
    mask-image: linear-gradient(transparent, black 5%, black 95%, transparent);
  }
  i {
    position: absolute;
    left: var(--x);
    top: -8px;
    width: var(--size);
    height: var(--size);
    border-radius: 50%;
    background: #e8f8f4;
    opacity: 0.45;
    animation: snow-fall var(--duration) var(--delay) linear infinite;
  }
  @keyframes snow-fall {
    from {
      transform: translate(-12px, -8px);
    }
    to {
      transform: translate(24px, calc(100cqh + 16px));
    }
  }
  .still i {
    animation: none;
    top: var(--y);
  }
  @media (prefers-reduced-motion: reduce) {
    i {
      animation: none;
      top: var(--y);
    }
  }
</style>
