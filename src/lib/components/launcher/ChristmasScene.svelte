<div class="christmas-scene" aria-hidden="true">
  <div class="winter-glow"></div>
  <svg viewBox="0 0 600 620" preserveAspectRatio="xMidYMax meet" class="winter-landscape">
    <ellipse cx="300" cy="578" rx="280" ry="30" fill="#bce7df" opacity=".16" />
    <ellipse cx="300" cy="582" rx="230" ry="17" fill="#e0f4ef" opacity=".23" />
    {#each [{ x: 85, y: 250, scale: 1 }, { x: 470, y: 310, scale: 0.8 }] as tree}
      <g transform={`translate(${tree.x} ${tree.y}) scale(${tree.scale})`}>
        <path d="M-9 260h18v60H-9z" fill="#694c35" />
        <path d="M0 0l-55 110h23l-52 95h28l-48 88h208l-48-88h28l-52-95h23z" fill="#185a45" />
        <path
          d="M0 0l-30 60 30-9 30 9zM-55 110l23 0-16 29 48-10 48 10-16-29h23l-55-9zM-84 205h28l-15 27 71-11 71 11-15-27h28l-84-12z"
          fill="#deeee7"
        />
        <path
          d="M-28 95Q0 124 28 95M-50 178Q0 218 50 178M-72 262Q0 300 72 262"
          fill="none"
          stroke="#efcf7d"
          stroke-width="3"
          opacity=".8"
        />
        {#each [{ x: -25, y: 145 }, { x: 23, y: 173 }, { x: -48, y: 240 }, { x: 40, y: 255 }] as ornament}
          <circle cx={ornament.x} cy={ornament.y} r="7" fill="#d95d67" />
          <circle cx={ornament.x - 2} cy={ornament.y - 2} r="2" fill="#ffd6c9" />
        {/each}
        <path d="M0-24l6 15 16 1-12 10 4 16L0 9l-14 9 4-16-12-10 16-1z" fill="#f8d477" />
      </g>
    {/each}
    <g transform="translate(105 540)">
      <rect width="53" height="43" rx="3" fill="#bc4658" />
      <path d="M23 0h8v43h-8zM0 12h53v7H0z" fill="#f8d477" />
      <path
        d="M27 0C0-20 4-34 17-23L27 0C51-23 53-31 39-25z"
        fill="none"
        stroke="#f8d477"
        stroke-width="4"
      />
    </g>
    <g transform="translate(432 550)">
      <rect width="43" height="34" rx="3" fill="#e6c477" />
      <path d="M18 0h7v34h-7zM0 9h43v6H0z" fill="#b84455" />
    </g>
  </svg>
</div>

<style>
  .christmas-scene {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .winter-glow {
    position: absolute;
    inset: 15% 0 0;
    background: radial-gradient(ellipse at 50% 70%, #63bfa620, transparent 65%);
  }
  .winter-landscape {
    position: absolute;
    width: 100%;
    height: 100%;
  }
</style>
