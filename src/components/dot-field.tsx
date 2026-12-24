"use client";

import { useEffect, useRef } from "react";

/**
 * One field of dots behind the whole page. Every element with `data-dots="/picture.webp"` is a place where the
 * dots gather into that picture; between those places they drift apart and only a few stay lit, as stars.
 * Add `data-pulse` and light keeps travelling through the picture.
 */
const VERTEX = `
attribute vec3 a_home;   // x, y, brightness
attribute vec3 a_color;
attribute vec3 a_star;   // x, y, random
uniform float u_time, u_form, u_near, u_dot, u_pulse;
uniform vec2 u_pointer, u_scale, u_offset, u_tilt;
varying vec4 v_color;
void main() {
  float r = a_star.z;
  float t = clamp(u_form * 1.6 - r * 0.6, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec2 star = a_star.xy + 0.015 * vec2(sin(u_time * 0.07 + r * 50.0), cos(u_time * 0.06 + r * 80.0));
  vec2 home = a_home.xy + (a_home.z - 0.4) * u_tilt + 0.0025 * vec2(sin(u_time + r * 40.0), cos(u_time * 0.8 + r * 70.0));
  vec2 p = mix(star, home * u_scale + u_offset, t);
  float swirl = sin(t * 3.14159) * (0.25 + r * 0.35);
  p += swirl * vec2(cos(r * 6.28 + t * 2.0), sin(r * 6.28 + t * 2.0)) * 0.35;
  vec2 away = (p - u_pointer) / u_scale;
  float near = exp(-dot(away, away) * 16.0) * u_near * t;
  p += normalize(away + 0.0001) * near * 0.07 * u_scale;
  // a thought: a ring of light that keeps crossing the picture
  float ring = length(a_home.xy - vec2(-0.75, 0.0)) + (r - 0.5) * 0.12 - mod(u_time * 0.55, 3.2);
  float pulse = u_pulse * t * exp(-ring * ring * 45.0);
  gl_Position = vec4(p, 0.0, 1.0);
  gl_PointSize = u_dot * mix(0.8, 0.55 + a_home.z * 0.7, t) * (1.0 + near * 0.6 + pulse * 0.7);
  float lit = step(0.96, fract(r * 57.0)) * (0.45 + 0.4 * sin(u_time * 1.3 + r * 900.0));
  float alpha = mix(lit, 0.4 + a_home.z * 0.6 + pulse * 0.4, t) + 0.35 * sin(t * 3.14159) * (1.0 - lit);
  vec3 c = a_color * (1.25 + near * 0.6 + pulse);
  c /= max(1.0, max(c.r, max(c.g, c.b))); // brighter, without washing the colour out
  v_color = vec4(mix(vec3(0.85, 0.89, 1.0), c, t), clamp(alpha, 0.0, 1.0));
}`;

const FRAGMENT = `
precision mediump float;
varying vec4 v_color;
void main() {
  float a = v_color.a * smoothstep(0.5, 0.28, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(v_color.rgb * a, a);
}`;

type Picture = { frame: HTMLElement; aspect: number; buffer: WebGLBuffer | null; asked: boolean };

/** Six numbers per dot: where it belongs, how bright it is and its colour. Bright places get more dots. */
function sample(image: HTMLImageElement, count: number) {
  const { naturalWidth: w, naturalHeight: h } = image;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(image, 0, 0);
  const px = ctx.getImageData(0, 0, w, h).data;
  const data = new Float32Array(count * 6);
  for (let i = 0, tries = 0; i < count && tries < count * 200; tries++) {
    const x = Math.random(), y = Math.random();
    const at = (Math.floor(y * h) * w + Math.floor(x * w)) * 4;
    const bright = Math.max(px[at], px[at + 1], px[at + 2]) / 255;
    if (bright < 0.07 || Math.random() > Math.pow(bright, 1.5)) continue;
    const lift = 0.35 + 0.65 / Math.max(bright, 0.35);
    data.set([x * 2 - 1, 1 - y * 2, bright, (px[at] / 255) * lift, (px[at + 1] / 255) * lift, (px[at + 2] / 255) * lift], i * 6);
    i++;
  }
  return data;
}

function start(canvas: HTMLCanvasElement): (() => void) | null {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const small = innerWidth < 700;
  const count = small ? 20000 : 46000;
  const attribute = (name: string) => gl.getAttribLocation(program, name);
  const [home, color, star] = [attribute("a_home"), attribute("a_color"), attribute("a_star")];
  const u = Object.fromEntries(
    ["time", "form", "near", "dot", "pulse", "pointer", "scale", "offset", "tilt"].map((n) => [n, gl.getUniformLocation(program, `u_${n}`)]),
  );
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: count * 3 }, (_, i) => (i % 3 === 2 ? Math.random() : Math.random() * 2.2 - 1.1)), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(star);
  gl.vertexAttribPointer(star, 3, gl.FLOAT, false, 0, 0);
  const empty = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, empty);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(count * 6), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(home);
  gl.enableVertexAttribArray(color);

  const pictures: Picture[] = [...document.querySelectorAll<HTMLElement>("[data-dots]")].map((frame) => ({ frame, aspect: 1, buffer: null, asked: false }));
  function load(p: Picture) {
    p.asked = true;
    const image = new Image();
    image.onload = () => {
      p.aspect = image.naturalWidth / image.naturalHeight;
      p.buffer = gl!.createBuffer();
      gl!.bindBuffer(gl!.ARRAY_BUFFER, p.buffer);
      gl!.bufferData(gl!.ARRAY_BUFFER, sample(image, count), gl!.STATIC_DRAW);
    };
    image.src = p.frame.dataset.dots!;
  }

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = { x: 0, y: 0, on: 0, px: 0, py: 0, near: 0 };
  let form = 0, time = 0, last = performance.now(), request = 0;
  let current: Picture | null = null;

  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!still) time += dt;
    const dpr = Math.min(devicePixelRatio, small ? 2 : 1.75);
    const W = canvas.clientWidth, H = canvas.clientHeight;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      gl!.viewport(0, 0, canvas.width, canvas.height);
    }

    // The picture nearest the middle of the screen decides what the dots do.
    let nearest: Picture | null = null, box: DOMRect | null = null, gap = Infinity;
    for (const p of pictures) {
      const b = p.frame.getBoundingClientRect();
      const d = Math.abs(b.top + b.height / 2 - H / 2) / H;
      if (d < 2 && !p.asked) load(p);
      if (d < gap) [nearest, box, gap] = [p, b, d];
    }
    const wanted = nearest?.buffer && gap < 0.72 ? 1 : 0;
    if (nearest !== current && (form < 0.02 || still || !current)) {
      current = nearest;
      form = 0;
    }
    const goal = nearest === current ? wanted : 0;
    form = still ? goal : form + Math.max(-dt / 0.55, Math.min(dt / 1.5, goal - form));

    if (current && nearest !== current) box = current.frame.getBoundingClientRect();
    if (current && box) {
      const fw = Math.min(box.width, box.height * current.aspect), fh = fw / current.aspect;
      const sx = fw / W, sy = fh / H;
      const ox = ((box.left + box.width / 2) / W) * 2 - 1, oy = 1 - ((box.top + box.height / 2) / H) * 2;
      const ease = 1 - Math.exp(-dt * 7);
      pointer.px += (pointer.x - pointer.px) * ease;
      pointer.py += (pointer.y - pointer.py) * ease;
      pointer.near += (pointer.on - pointer.near) * ease;
      const lean = (v: number) => Math.max(-1.5, Math.min(1.5, v)) * pointer.near;
      gl!.uniform2f(u.scale, sx, sy);
      gl!.uniform2f(u.offset, ox, oy);
      gl!.uniform2f(u.tilt, lean((pointer.px - ox) / sx) * 0.05, lean((pointer.py - oy) / sy) * 0.04);
      gl!.uniform1f(u.pulse, !still && "pulse" in current.frame.dataset ? 1 : 0);
      gl!.uniform1f(u.dot, Math.max(1.6, (Math.sqrt(fw * fh) * dpr / Math.sqrt(count)) * 0.72));
    }
    gl!.uniform2f(u.pointer, pointer.px, pointer.py);
    gl!.uniform1f(u.near, pointer.near);
    gl!.uniform1f(u.time, time);
    gl!.uniform1f(u.form, form);
    gl!.bindBuffer(gl!.ARRAY_BUFFER, current?.buffer ?? empty);
    gl!.vertexAttribPointer(home, 3, gl!.FLOAT, false, 24, 0);
    gl!.vertexAttribPointer(color, 3, gl!.FLOAT, false, 24, 12);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.drawArrays(gl!.POINTS, 0, count);
    request = requestAnimationFrame(tick);
  }
  request = requestAnimationFrame(tick);

  const move = (e: PointerEvent) => {
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = 1 - (e.clientY / innerHeight) * 2;
    pointer.on = still ? 0 : 1;
  };
  const leave = () => { pointer.on = 0; };
  addEventListener("pointermove", move);
  document.documentElement.addEventListener("pointerleave", leave);
  addEventListener("pointercancel", leave);
  return () => {
    cancelAnimationFrame(request);
    removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", leave);
    removeEventListener("pointercancel", leave);
    pictures.forEach((p) => gl.deleteBuffer(p.buffer));
  };
}

export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const stop = start(ref.current!);
    if (stop) return stop;
    // Without WebGL the pictures themselves are shown.
    document.querySelectorAll<HTMLElement>("[data-dots]").forEach((el) => { el.style.backgroundImage = `url(${el.dataset.dots})`; });
  }, []);
  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
