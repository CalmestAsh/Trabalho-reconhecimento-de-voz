// Per-point sized glowing flecks. Size varies per particle (aSize) and each one
// twinkles with its own phase. Rendered as soft additive discs.

export const fleckVert = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uScale;
  varying float vTw;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vTw = 0.55 + 0.45 * sin(uTime * 1.4 + aPhase);
    gl_PointSize = aSize * uScale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

export const fleckFrag = /* glsl */ `
  precision mediump float;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vTw;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    // tiny bright core
    a += smoothstep(0.18, 0.0, d) * 0.5;
    gl_FragColor = vec4(uColor, a * uOpacity * vTw);
  }
`
