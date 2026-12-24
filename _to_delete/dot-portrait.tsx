"use client";

import { useEffect, useRef } from "react";

const VERTEX = `
attribute vec4 a_home;   // x, y, depth, brightness
attribute vec3 a_start;  // x, y in the sky, random
uniform float u_time, u_form, u_near, u_size;
uniform vec2 u_pointer, u_tilt, u_scale, u_offset;
varying float v_alpha;
void main() {
  float r = a_start.z;
  float t = clamp(u_form * 1.7 - r * 0.7, 0.0, 1.0);
  t = r > 0.985 ? 0.0 : 1.0 - pow(1.0 - t, 3.0);  // a few dots stay behind as stars
  vec2 home = a_home.xy + a_home.z * u_tilt + 0.003 * vec2(sin(u_time + r * 40.0), cos(u_time * 0.8 + r * 70.0));
  vec2 star = a_start.xy + 0.012 * vec2(sin(u_time * 0.07 + r * 50.0), cos(u_time * 0.06 + r * 80.0));
  vec2 p = mix(star, home * u_scale + u_offset, t);
  vec2 away = (p - u_pointer) / u_scale * vec2(0.8, 1.0);
  float near = exp(-dot(away, away) * 14.0) * u_near;
  p += normalize(away + 0.0001) * near * 0.05 * u_scale;
  gl_Position = vec4(p, 0.0, 1.0);
  gl_PointSize = u_size * (0.55 + a_home.w * 0.75 + near * 0.5);
  v_alpha = mix(0.3 + 0.35 * sin(u_time * 1.3 + r * 900.0), 0.25 + a_home.w * 0.75, t) + near * 0.4 + 0.1 * sin(u_time * 1.6 + r * 90.0);
}`;

const FRAGMENT = `
precision mediump float;
varying float v_alpha;
void main() {
  float a = clamp(v_alpha, 0.0, 1.0) * smoothstep(0.5, 0.3, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(a);
}`;

/** Picks dots from the picture: red is brightness, green is depth. */
function sample(image: HTMLImageElement, count: number) {
  const { naturalWidth: w, naturalHeight: h } = image;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(image, 0, 0);
  const px = ctx.getImageData(0, 0, w, h).data;
  const data = new Float32Array(count * 7);
  for (let i = 0; i < count; ) {
    const x = Math.random(), y = Math.random();
    const at = (Math.floor(y * h) * w + Math.floor(x * w)) * 4;
    const bright = px[at] / 248;
    if (Math.random() > Math.pow(bright, 1.5)) continue;
    data.set([x * 2 - 1, 1 - y * 2, px[at + 1] / 248, bright, Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random()], i * 7);
    i++;
  }
  return data;
}

/** Draws over the whole sky; the figure is fitted to `frame`. Listens on the section around both. */
function start(canvas: HTMLCanvasElement, frame: HTMLElement, image: HTMLImageElement) {
  const sky = canvas.parentElement!;
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const count = frame.clientWidth < 420 ? 18000 : 42000;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, sample(image, count), gl.STATIC_DRAW);
  for (const [name, size, offset] of [["a_home", 4, 0], ["a_start", 3, 16]] as const) {
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, 28, offset);
  }
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const u = (name: string) => gl.getUniformLocation(program, name);
  const at = { time: u("u_time"), form: u("u_form"), near: u("u_near"), size: u("u_size"), pointer: u("u_pointer"), tilt: u("u_tilt"), scale: u("u_scale"), offset: u("u_offset") };
  const fit = { sx: 1, sy: 1, x: 0, y: 0, dot: 1 };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const goal = { x: 0, y: 0, near: 0 };
  const now = { x: 0, y: 0, near: 0 };
  let form = still ? 1 : 0, time = 0, last = 0, request = 0;

  const lean = (p: number, middle: number, half: number) => Math.max(-1.5, Math.min(1.5, (p - middle) / half)) * now.near;

  function draw() {
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform1f(at.time, time);
    gl!.uniform1f(at.form, form);
    gl!.uniform1f(at.near, now.near);
    gl!.uniform1f(at.size, fit.dot);
    gl!.uniform2f(at.pointer, now.x, now.y);
    gl!.uniform2f(at.tilt, lean(now.x, fit.x, fit.sx) * 0.05, lean(now.y, fit.y, fit.sy) * 0.03);
    gl!.uniform2f(at.scale, fit.sx, fit.sy);
    gl!.uniform2f(at.offset, fit.x, fit.y);
    gl!.drawArrays(gl!.POINTS, 0, count);
  }
  function tick(ms: number) {
    const dt = Math.min((ms - last) / 1000, 0.05);
    last = ms;
    time += dt;
    form = Math.min(1, form + dt / 2.4);
    const ease = 1 - Math.exp(-dt * 7);
    for (const k of ["x", "y", "near"] as const) now[k] += (goal[k] - now[k]) * ease;
    draw();
    request = requestAnimationFrame(tick);
  }
  const move = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    goal.x = ((e.clientX - box.left) / box.width) * 2 - 1;
    goal.y = 1 - ((e.clientY - box.top) / box.height) * 2;
    if (!goal.near && now.near < 0.05) Object.assign(now, { x: goal.x, y: goal.y });
    goal.near = 1;
  };
  const leave = () => { goal.near = 0; };

  const resize = new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    const all = canvas.getBoundingClientRect(), box = frame.getBoundingClientRect();
    fit.sx = box.width / all.width;
    fit.sy = box.height / all.height;
    fit.x = ((box.left + box.width / 2 - all.left) / all.width) * 2 - 1;
    fit.y = 1 - ((box.top + box.height / 2 - all.top) / all.height) * 2;
    fit.dot = ((box.width * dpr) / Math.sqrt(count)) * 0.58;
    draw();
  });
  resize.observe(canvas);

  // Runs only while it can be seen.
  const seen = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(request);
    if (entry.isIntersecting && !still) {
      last = performance.now();
      request = requestAnimationFrame(tick);
    }
  }, { threshold: 0.05 });
  seen.observe(canvas);
  if (!still) {
    sky.addEventListener("pointermove", move);
    sky.addEventListener("pointerleave", leave);
    sky.addEventListener("pointercancel", leave);
  }
  return () => {
    cancelAnimationFrame(request);
    resize.disconnect();
    seen.disconnect();
    sky.removeEventListener("pointermove", move);
    sky.removeEventListener("pointerleave", leave);
    sky.removeEventListener("pointercancel", leave);
  };
}

export function DotPortrait({ src }: { src: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    const image = new Image();
    image.onload = () => { if (!gone && canvas.current && frame.current) stop = start(canvas.current, frame.current, image); };
    image.src = src;
    return () => { gone = true; stop?.(); };
  }, [src]);
  return (
    <>
      <canvas ref={canvas} className="dots" aria-hidden="true" />
      <div ref={frame} className="dots-frame" role="img" aria-label="Portrait of Faisal Altaf made of stars" />
    </>
  );
}
