function playLattivoCut(dialog) {
  const svg = dialog.querySelector('svg');
  const part = id => svg.getElementById(id);
  const path = (id, ...points) => part(id).setAttribute('d', 'M' + points.join('L'));
  const face = (id, ...points) => path(id, ...points, points[0]);
  const move = (id, point) => part(id).setAttribute('transform', 'translate(' + point + ')');

  // Keep the thumbnail's azimuth, looking down from about 41 degrees.
  const project = ([x, y], z = 0) => [159 + 32*x - 21*y, 270 - 14*x - 21*y - 2.6*z];
  const lift = ([x, y]) => project([x, y], 3*x + 5*y);
  const origin = [0, 0], east = [6.5, 0], north = [2.75, 4.75], west = [0, 2];
  const original = lift([4.4, 4.2]);
  const ip = lift([4, 4]);

  if (!part('lift-points').hasChildNodes()) {
    function add(group, tag, attributes, text = '') {
      const node = document.createElementNS(svg.namespaceURI, tag);
      for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
      node.textContent = text;
      part(group).appendChild(node);
    }
    const line = (group, a, b) => add(group, 'path', {d: 'M' + a + 'L' + b});
    const label = (group, [x, y], text) => add(group, 'text', {x, y}, text);

    face('grid-border', project(origin), project([7, 0]), project([7, 2]), project([4, 5]), project([0, 5]));
    for (let x = 1; x < 7; x++) {
      line('lift-grid', project([x, 0]), project([x, Math.min(5, 9 - x)]));
      if (x % 2 === 0) label('lift-ticks', project([x, -.65]), x);
    }
    for (let y = 1; y < 5; y++) {
      line('lift-grid', project([0, y]), project([Math.min(7, 9 - y), y]));
      if (y % 2 === 0) label('lift-ticks', project([-.45, y]), y);
    }
    line('lift-axes', project(origin), project([7, 0]));
    line('lift-axes', project(origin), project([0, 5]));
    label('lift-axis-labels', [397, 172], 'x');
    label('lift-axis-labels', [47, 157], 'y');
    line('lift-axes', [26, 215], [26, 124]);
    label('lift-axis-labels', [26, 115], 'z');
    for (const z of [0, 20]) {
      const height = 215 - 2.6*z;
      line('lift-axes', [23, height], [29, height]);
      label('lift-ticks', [11, height + 4], z);
    }

    for (let x = 0; x <= 6; x++) {
      for (let y = 0; y <= 4; y++) {
        if (2*x+y > 13 || x+3*y > 17 || y-x > 2) continue;
        const [cx, cy] = lift([x, y]);
        add('lift-points', 'circle', {cx, cy, r: 3.5});
      }
    }
    face('lift-back', project(north), project(west), lift(west), lift(north));
    path('lift-back-edge', lift(north), lift(west));
    move('ip-point', ip);
  }

  // Tighten x + y from 8.6 to 8 along the two incident edges.
  function draw(t) {
    const a = [4.4 - .9*t, 4.2 + .3*t], b = [4.4 + .6*t, 4.2 - 1.2*t];
    const lp = lift(a), other = lift(b);
    face('lift-base', project(origin), project(east), project(b), project(a), project(north), project(west));
    face('lift-top', lift(origin), lift(east), other, lp, lift(north), lift(west));
    face('lift-left', project(a), project(north), lift(north), lp);
    face('lift-right', project(east), project(b), other, lift(east));
    path('lift-left-edge', lp, lift(north));
    path('lift-right-edge', lift(east), other);
    face('cut-face', project(a), lp, other, project(b));
    path('cut-edge', lp, other);
    path('cut-original', lp, original, other);
    path('cut-leader', [288, 33], [267, 33], [other[0] - 14, other[1] - 3]);
    part('cut-plane').setAttribute('opacity', Math.min(1, t * 5));
    part('cut-label').setAttribute('opacity', Math.max(0, 4 * t - 3));
    move('lp-point', lp);
    part('lp-value').textContent = t === 1 ? 'LP 34.2 → 33' : 'LP ' + (34.2 - 1.2 * t).toFixed(1);
    part('gap-value').textContent = t === 1 ? 'Δz 2.2 → 1' : 'Δz ' + (2.2 - 1.2 * t).toFixed(1);
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return draw(1);
  let frame, timer;
  function animate(apply) {
    const start = performance.now();
    function step(now) {
      const t = Math.max(0, Math.min(1, (now - start) / (apply ? 1800 : 950)));
      const eased = t * t * (3 - 2 * t);
      draw(apply ? eased : 1 - eased);
      if (t < 1) frame = requestAnimationFrame(step);
      else timer = setTimeout(() => animate(!apply), apply ? 2600 : 1500);
    }
    frame = requestAnimationFrame(step);
  }
  draw(0);
  timer = setTimeout(() => animate(true), 300);
  dialog.addEventListener('close', () => {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
  }, { once: true });
}
