const canvas = document.getElementById("travel-globe");
const reset = document.getElementById("reset-globe");
const spin = document.getElementById("spin-globe");
const help = document.getElementById("globe-help");
const unavailable = document.getElementById("globe-unavailable");
const context = canvas.getContext("2d");

if (context && window.d3?.geoOrthographic && window.travelLand) {
  const { geoDistance, geoGraticule10, geoOrthographic, geoPath } = window.d3;
  const start = [-140, -10];
  const sphere = { type: "Sphere" };
  const graticule = geoGraticule10();
  const view = geoOrthographic().rotate(start).clipAngle(90);
  const drawPath = geoPath(view, context);
  const trips = window.academicProfile.trips;
  const regions = window.visitedRegions || [];
  const visitedList = document.getElementById("visited-list");
  const selection = document.getElementById("globe-selection");
  let center = [...start];
  let pointer = null;
  let activeTrip = -1;
  let activeRegion = null;
  let frame = null;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let spinning = !reducedMotion.matches;
  let inView = false;
  let lastSpin = null;

  function paintShape(shape, fill, stroke) {
    context.beginPath();
    drawPath(shape);
    if (fill) {
      context.fillStyle = fill;
      context.fill();
    }
    if (stroke) {
      context.strokeStyle = stroke;
      context.stroke();
    }
  }

  function draw() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const pixelsWide = Math.round(width * ratio);
    const pixelsHigh = Math.round(height * ratio);
    if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
      canvas.width = pixelsWide;
      canvas.height = pixelsHigh;
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    view.scale(Math.min(width, height) * .465).translate([width / 2, height / 2]).rotate(center);
    context.lineWidth = 1;
    paintShape(sphere, "#193b31", "#86ad9a");
    paintShape(graticule, null, "#80ae9b46");
    paintShape(window.travelLand, "#55836a", "#a4c4a988");
    context.lineWidth = .65;
    for (const region of regions) paintShape(region.shape, "#c5a85e", "#4e542a");
    if (window.travelBorders) {
      context.lineWidth = .75;
      paintShape(window.travelBorders, null, "#e6f2dfb0");
    }
    if (activeRegion) {
      context.lineWidth = 1.8;
      paintShape(activeRegion.shape, "#f4d783", "#fef4ce");
    }

    const front = [-center[0], -center[1]];
    for (const region of regions) {
      if ((!region.pin && region !== activeRegion) || geoDistance(front, region.center) >= Math.PI / 2) continue;
      const [x, y] = view(region.center);
      context.beginPath();
      context.arc(x, y, region === activeRegion ? 4.4 : 2.4, 0, 2 * Math.PI);
      context.fillStyle = "#f6da83";
      context.fill();
      context.strokeStyle = "#173b32";
      context.lineWidth = 1;
      context.stroke();
    }
    trips.forEach((trip, index) => {
      const coordinates = [trip.longitude, trip.latitude];
      if (!coordinates.every(Number.isFinite) || geoDistance(front, coordinates) >= Math.PI / 2) return;
      const [x, y] = view(coordinates);
      context.beginPath();
      context.arc(x, y, index === activeTrip ? 6 : 4.5, 0, 2 * Math.PI);
      context.fillStyle = "#f4d783";
      context.fill();
      context.strokeStyle = "#10251c";
      context.stroke();
    });
  }

  function queueDraw() {
    if (frame !== null) return;
    frame = requestAnimationFrame((now) => {
      frame = null;
      const canSpin = spinning && inView && !document.hidden && !pointer;
      if (canSpin && lastSpin !== null && now - lastSpin < 30) {
        queueDraw();
        return;
      }
      if (canSpin && lastSpin !== null) {
        center[0] = (center[0] - Math.min(now - lastSpin, 100) * .006) % 360;
      }
      lastSpin = canSpin ? now : null;
      draw();
      if (canSpin) queueDraw();
    });
  }

  function setSpinning(enabled) {
    spinning = enabled;
    lastSpin = null;
    spin.textContent = enabled ? "Pause rotation" : "Resume rotation";
    queueDraw();
  }

  spin.hidden = false;
  setSpinning(spinning);
  spin.addEventListener("click", () => setSpinning(!spinning));
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) setSpinning(false);
  });
  document.addEventListener("visibilitychange", () => {
    lastSpin = null;
    if (!document.hidden) queueDraw();
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    lastSpin = null;
    if (inView) queueDraw();
  }).observe(canvas);

  function turn(dx, dy) {
    center[0] = (center[0] + dx) % 360;
    center[1] = Math.max(-85, Math.min(85, center[1] + dy));
    queueDraw();
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (pointer || event.button !== 0) return;
    setSpinning(false);
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add("is-dragging");
  });
  canvas.addEventListener("pointermove", (event) => {
    if (pointer?.id !== event.pointerId) return;
    turn((event.clientX - pointer.x) * .48, -(event.clientY - pointer.y) * .45);
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  canvas.addEventListener("lostpointercapture", () => {
    pointer = null;
    canvas.classList.remove("is-dragging");
  });

  const moves = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 12], ArrowDown: [0, -12] };
  canvas.addEventListener("keydown", (event) => {
    if (!moves[event.key]) return;
    event.preventDefault();
    setSpinning(false);
    turn(...moves[event.key]);
  });
  reset.addEventListener("click", () => {
    center = [...start];
    activeTrip = -1;
    activeRegion = null;
    selection.hidden = true;
    for (const button of visitedList.querySelectorAll('[aria-pressed="true"]')) button.setAttribute("aria-pressed", "false");
    queueDraw();
  });
  visitedList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-region]");
    if (!button) return;
    const region = regions.find((entry) => entry.id === button.dataset.region);
    if (!region) return;
    setSpinning(false);
    for (const item of visitedList.querySelectorAll("[data-region]")) item.setAttribute("aria-pressed", String(item === button));
    activeRegion = region;
    activeTrip = -1;
    center = [-region.center[0], -region.center[1]];
    selection.textContent = button.textContent;
    selection.hidden = false;
    queueDraw();
  });
  document.getElementById("trip-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-trip]");
    if (!button) return;
    const index = Number(button.dataset.trip);
    const trip = trips[index];
    if (!trip || ![trip.longitude, trip.latitude].every(Number.isFinite)) return;
    setSpinning(false);
    activeTrip = index;
    center = [-trip.longitude, -trip.latitude];
    queueDraw();
  });
  new ResizeObserver(queueDraw).observe(canvas);
  queueDraw();
} else {
  canvas.hidden = true;
  reset.hidden = true;
  help.hidden = true;
  unavailable.hidden = false;
}
