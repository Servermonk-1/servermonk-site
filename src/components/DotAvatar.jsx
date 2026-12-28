import { useEffect, useRef } from 'react'
import map from '../assets/dots.png'

// The X avatar drawn as a field of dots. They gather when the page opens,
// drift slightly, and step aside for the cursor. The graphics chip does the
// work, so it stays smooth on cheap phones.
const VERTEX = `
attribute vec3 dot; // column, row, brightness
attribute vec3 from; // starting offset, delay
uniform vec2 grid;
uniform vec3 pointer; // column, row, strength
uniform float time, cell, motion;
varying float alpha;
void main() {
  float t = clamp((time - from.z) / 1.1, 0.0, 1.0);
  vec2 spot = dot.xy + 0.5 + from.xy * pow(1.0 - t, 4.0);
  vec2 away = dot.xy - pointer.xy;
  float gap = length(away) + 0.001;
  spot += away / gap * max(0.0, 1.0 - gap / 11.0) * 7.0 * pointer.z;
  spot.y += sin(time * 1.1 + dot.x * 0.16 + dot.y * 0.1) * 0.16 * motion;
  float sweep = fract(time / 5.2) * (grid.x + grid.y + 80.0) - 40.0;
  float glow = max(0.0, 1.0 - abs(dot.x + dot.y - sweep) / 9.0) * 0.22 * motion;
  gl_Position = vec4(spot.x / grid.x * 2.0 - 1.0, 1.0 - spot.y / grid.y * 2.0, 0.0, 1.0);
  gl_PointSize = cell * (0.18 + min(1.0, dot.z + glow) * 0.8) + 1.0;
  alpha = t * min(1.0, 0.3 + dot.z * 0.75 + glow);
}`
const FRAGMENT = `
#extension GL_OES_standard_derivatives : enable
precision mediump float;
varying float alpha;
void main() {
  float r = length(gl_PointCoord - 0.5);
  float edge = fwidth(r);
  float shade = alpha * (1.0 - smoothstep(0.5 - edge, 0.5, r));
  gl_FragColor = vec4(shade);
}`

function readDots(image) {
  const off = document.createElement('canvas')
  off.width = image.width
  off.height = image.height
  const ctx = off.getContext('2d')
  ctx.drawImage(image, 0, 0)
  const { data } = ctx.getImageData(0, 0, off.width, off.height)
  const values = []
  for (let y = 0; y < off.height; y++) {
    for (let x = 0; x < off.width; x++) {
      const light = data[(y * off.width + x) * 4] / 255
      if (light < 0.07) continue
      const angle = Math.random() * Math.PI * 2
      const far = 14 + Math.random() * 50
      values.push(x, y, light, Math.cos(angle) * far, Math.sin(angle) * far, Math.random() * 0.5 + (y / off.height) * 0.5)
    }
  }
  return new Float32Array(values)
}

function buildProgram(gl) {
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

export default function DotAvatar() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const gl = canvas.getContext('webgl', { antialias: false })
    if (!gl) return
    gl.getExtension('OES_standard_derivatives')
    const program = buildProgram(gl)
    if (!program) return

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: 50, y: 50, pull: 0, toX: 50, toY: 50, toPull: 0 }
    let count = 0, start = 0, frame = 0, visible = true, stopped = false
    const uniform = (name) => gl.getUniformLocation(program, name)
    const at = { time: uniform('time'), cell: uniform('cell'), pointer: uniform('pointer') }

    const image = new Image()
    image.onload = () => {
      if (stopped) return
      const dots = readDots(image)
      count = dots.length / 6
      gl.useProgram(program)
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ARRAY_BUFFER, dots, gl.STATIC_DRAW)
      for (const [name, offset] of [['dot', 0], ['from', 12]]) {
        const spot = gl.getAttribLocation(program, name)
        gl.enableVertexAttribArray(spot)
        gl.vertexAttribPointer(spot, 3, gl.FLOAT, false, 24, offset)
      }
      gl.uniform2f(uniform('grid'), image.width, image.height)
      gl.uniform1f(uniform('motion'), still ? 0 : 1)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
      start = performance.now()
      resize()
      if (!still) frame = requestAnimationFrame(loop)
    }
    image.src = map

    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round((canvas.width * image.height) / image.width)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform1f(at.cell, canvas.width / image.width)
      draw(performance.now())
    }

    function draw(now) {
      pointer.x += (pointer.toX - pointer.x) * 0.16
      pointer.y += (pointer.toY - pointer.y) * 0.16
      pointer.pull += (pointer.toPull - pointer.pull) * 0.1
      gl.uniform1f(at.time, still ? 99 : (now - start) / 1000)
      gl.uniform3f(at.pointer, pointer.x, pointer.y, pointer.pull)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.POINTS, 0, count)
    }

    function loop(now) {
      draw(now)
      frame = visible ? requestAnimationFrame(loop) : 0
    }

    const move = (event) => {
      const box = canvas.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width
      const y = (event.clientY - box.top) / box.height
      pointer.toPull = x > -0.1 && x < 1.1 && y > -0.1 && y < 1.1 ? 1 : 0
      pointer.toX = x * image.width
      pointer.toY = y * image.height
    }
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame && !still && count) frame = requestAnimationFrame(loop)
    })
    const sizer = new ResizeObserver(() => count && resize())
    watcher.observe(canvas)
    sizer.observe(canvas)
    if (!still) addEventListener('pointermove', move, { passive: true })
    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      watcher.disconnect()
      sizer.disconnect()
      removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} className="dots" width="432" height="448" role="img" aria-label="Servermonk's avatar, drawn in moving dots" />
}
