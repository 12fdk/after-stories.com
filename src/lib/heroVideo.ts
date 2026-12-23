import type { Locale } from "./i18n";

// The home hero's 3D iPhone: a looping video of the app's screens (plan, vote, live, the morning
// after), rendered by Blender with the render-phone skill and cropped to the phone
// (tools/hero-video.sh). The still is its first frame, so the swap from still to video is
// seamless. Only English has one yet; the other locales keep their flat morning-after screen.
export interface HeroVideo {
  video: string;
  still: string;
  width: number;
  height: number;
}

export const heroVideos: Partial<Record<Locale, HeroVideo>> = {
  en: { video: "/app/en/hero-3d.mp4", still: "/app/en/hero-3d.webp", width: 780, height: 1498 },
};

// No transparent video format plays in every browser (WebM's alpha isn't drawn by Safari or on
// iOS, HEVC's only there), so the video is plain H.264 twice as tall as the phone: the picture
// on top, its alpha below as grey. The shader puts them back together on a canvas.
const VERTEX = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D frame;
varying vec2 uv;
void main() {
  vec3 color = texture2D(frame, vec2(uv.x, uv.y * 0.5)).rgb;
  float alpha = texture2D(frame, vec2(uv.x, 0.5 + uv.y * 0.5)).g;
  gl_FragColor = vec4(color * alpha, alpha);
}`;

// Draws every frame of `video` onto `canvas`, and calls `onFirstFrame` once the first is there.
// Returns false when the browser has no WebGL: the page then keeps the still.
export function playStackedAlpha(video: HTMLVideoElement, canvas: HTMLCanvasElement, onFirstFrame: () => void): boolean {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return false;

  const shader = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  let shown = false;
  const draw = () => {
    if (video.readyState >= 2) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!shown) {
        shown = true;
        onFirstFrame();
      }
    }
    if ("requestVideoFrameCallback" in video) video.requestVideoFrameCallback(draw);
    else requestAnimationFrame(draw);
  };
  draw();
  return true;
}
