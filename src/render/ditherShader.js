// GLSL patch for ordered (Bayer 8x8) screen-door dithering. Used by OcclusionDither via onBeforeCompile.
// Shadow/depth passes use three's own depth materials, so shadows never get holes.

export const VERT_PARS = /* glsl */`
varying float vDitherViewZ;
varying float vDitherFade;
#ifdef DITHER_INSTANCE_FADE
attribute float aFade;
#endif
uniform float uMeshFade;
`;

export const VERT_MAIN = /* glsl */`
vDitherViewZ = -mvPosition.z;
#ifdef DITHER_INSTANCE_FADE
vDitherFade = aFade;
#else
vDitherFade = uMeshFade;
#endif
`;

export const FRAG_PARS = /* glsl */`
varying float vDitherViewZ;
varying float vDitherFade;
uniform float uDitherOn;
uniform vec2 uPlayerPx;      // player in drawing-buffer pixels (origin bottom-left)
uniform float uPlayerDepth;  // view-space depth of the player
uniform vec2 uRadiusPx;      // inner, outer (pixels, from fractions of screen height)
uniform float uDepthBias;
uniform float uMaxFade;      // Mode A cap for this material (e.g. 0.85 keeps ~15% of the canopy)
uniform float uObjFade;      // Mode B per-object fade (0..1)
float ditherBayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float ditherBayer4(vec2 a) { return ditherBayer2(0.5 * a) * 0.25 + ditherBayer2(a); }
float ditherBayer8(vec2 a) { return ditherBayer4(0.5 * a) * 0.25 + ditherBayer2(a); }
`;

export const FRAG_MAIN = /* glsl */`
if (uDitherOn > 0.5) {
  vec2 px = floor(gl_FragCoord.xy);                       // snapped to device pixels: static pattern
  float d = distance(px + 0.5, uPlayerPx);
  float circle = 1.0 - smoothstep(uRadiusPx.x, uRadiusPx.y, d);
  float inFront = step(vDitherViewZ, uPlayerDepth - uDepthBias);
  float modeA = circle * inFront * clamp(vDitherFade, 0.0, 1.0) * uMaxFade;
  float amount = max(modeA, uObjFade);
  if (amount > 0.0 && ditherBayer8(px) < amount) discard;
}
`;

/** Insert the patch into a three.js built-in shader. */
export function patchShader(shader) {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\n' + VERT_PARS)
    .replace('#include <project_vertex>', '#include <project_vertex>\n' + VERT_MAIN);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\n' + FRAG_PARS)
    .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' + FRAG_MAIN);
}
