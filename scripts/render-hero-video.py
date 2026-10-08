"""Render Astral's existing photograph into two silent, seamless H.264 loops.

Requires Pillow, numpy and imageio-ffmpeg in an isolated Python environment.
Run: PYTHONPATH=/private/tmp/astral-video-tools <python> scripts/render-hero-video.py
Or pass --ffmpeg /path/to/ffmpeg. No website runtime dependencies are added.
"""
import argparse
import math
from pathlib import Path
import subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
FPS, SECONDS = 24, 12


def render(encoder, mobile=False):
    width, height = (720, 1280) if mobile else (1920, 1080)
    source = Image.open(ROOT / 'src/assets/hero-premium-pool.webp').convert('RGB')
    sw, sh = source.size
    pool = Image.new('L', source.size)
    ImageDraw.Draw(pool).polygon([(0, 795), (1080, 598), (1280, 598), (1230, 940), (0, 940)], fill=255)
    pool = pool.filter(ImageFilter.GaussianBlur(10))
    name = 'astral-water-mobile.mp4' if mobile else 'astral-water-desktop.mp4'
    destination = ROOT / 'public/media' / name
    # Raw RGB frames → silent, broadly compatible H.264 with fast-start metadata.
    command = [encoder, '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{width}x{height}',
               '-r', str(FPS), '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'medium',
               '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(destination)]
    process = subprocess.Popen(command, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    yy, xx = np.mgrid[0:height, 0:width].astype(np.float32)
    for frame in range(FPS * SECONDS):
        phase = 2 * math.pi * frame / (FPS * SECONDS)
        zoom = 1 + .026 * (1 - math.cos(phase))
        crop_h = min(sh, sw * height / width) / zoom
        crop_w = crop_h * width / height
        center_x = sw * (.65 if mobile else .5)
        left = min(max(center_x - crop_w / 2, 0), sw - crop_w)
        top = (sh - crop_h) * .57
        box = (left, top, left + crop_w, top + crop_h)
        scene = source.resize((width, height), Image.Resampling.BICUBIC, box=box)
        mask = np.asarray(pool.resize((width, height), Image.Resampling.BILINEAR, box=box), dtype=np.float32) / 255
        # Periodic glints brighten only the water; no geometric warping of buildings.
        ripples = np.sin(xx / 34 + yy / 19 + phase * 2) * np.sin(yy / 12 - phase * 3)
        gain = 1 + .019 * ripples * mask
        pixels = np.clip(np.asarray(scene, dtype=np.float32) * gain[..., None], 0, 255).astype(np.uint8)
        process.stdin.write(pixels.tobytes())
    process.stdin.close()
    log = process.stderr.read().decode()
    result = process.wait()
    if result:
        raise RuntimeError(log)
    limit = 3_000_000 if mobile else 6_000_000
    size = destination.stat().st_size
    if size > limit:
        raise RuntimeError(f'{name} exceeds budget: {size} bytes')
    if mobile:
        subprocess.run([encoder, '-y', '-i', str(destination), '-frames:v', '1', '-c:v', 'libwebp',
                        '-quality', '85', str(ROOT / 'src/assets/hero-video-mobile-poster.webp')],
                       capture_output=True, check=True)
    print(f'{name}: {width}x{height}, {SECONDS}s, {FPS}fps, {size:,} bytes', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--ffmpeg')
    args = parser.parse_args()
    encoder = args.ffmpeg
    if not encoder:
        import imageio_ffmpeg
        encoder = imageio_ffmpeg.get_ffmpeg_exe()
    render(encoder)
    render(encoder, mobile=True)
