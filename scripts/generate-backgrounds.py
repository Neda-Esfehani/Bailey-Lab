"""Procedural genomics backgrounds for the Bailey Lab site (navy/teal glow style).

Writes:
  research-header.jpg  1983x793  — Hi-C contact map, ChIP-seq tracks, chromatin loops, gene track
  home-hero.jpg        2400x1200 — circos genome plot with structural-variant arcs
"""
import sys
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Arc, Rectangle, Polygon, Wedge, PathPatch
from matplotlib.path import Path
from scipy.ndimage import gaussian_filter
from PIL import Image

OUT = sys.argv[1] if len(sys.argv) > 1 else "."
rng = np.random.default_rng(7)
BG = "#03070D"
TEAL = np.array([46, 196, 182]) / 255
BRIGHT = np.array([143, 228, 219]) / 255
NAVY = np.array([10, 20, 36]) / 255


def canvas(w, h):
    fig = plt.figure(figsize=(w / 100, h / 100), dpi=100)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, w)
    ax.set_ylim(0, h)
    ax.axis("off")
    fig.patch.set_facecolor(BG)
    return fig, ax


def finish(fig, path, fade_left=None, glow=6, strength=1.1, gain=1.0):
    fig.canvas.draw()
    img = np.asarray(fig.canvas.buffer_rgba())[..., :3].astype(float) / 255
    plt.close(fig)
    # bloom: blur the bright parts and add back
    lum = img.max(axis=2, keepdims=True)
    bright = img * (lum > 0.25)
    bloom = np.stack([gaussian_filter(bright[..., c], glow) for c in range(3)], -1)
    bloom2 = np.stack([gaussian_filter(bright[..., c], glow * 4) for c in range(3)], -1)
    img = img + strength * bloom + 0.6 * bloom2
    h, w, _ = img.shape
    # subtle navy vignette wash
    yy, xx = np.mgrid[0:h, 0:w]
    if fade_left is not None:
        x0, x1 = fade_left
        ramp = np.clip((xx / w - x0) / (x1 - x0), 0, 1) ** 1.4
        img = img * (0.12 + 0.88 * ramp[..., None])
    img = img * gain
    base = np.array([3, 7, 13]) / 255
    img = np.maximum(img, base)
    img = np.clip(img, 0, 1)
    Image.fromarray((img * 255).astype(np.uint8)).save(path, quality=84, optimize=True, progressive=True)
    print("wrote", path, w, h)


def particles(ax, w, h, n, xmin=0.0):
    x = rng.uniform(xmin * w, w, n)
    y = rng.uniform(0, h, n)
    s = rng.exponential(1.2, n)
    a = rng.uniform(0.15, 0.7, n)
    cols = np.c_[np.tile(TEAL, (n, 1)), a]
    ax.scatter(x, y, s=s, c=cols, linewidths=0)


# ---------------------------------------------------------------- research header
def research_header(path):
    W, H = 1983, 793
    fig, ax = canvas(W, H)
    particles(ax, W, H, 900, xmin=0.25)

    # Hi-C contact map (upper triangle rotated 45°), top-right
    n = 90
    i, j = np.meshgrid(np.arange(n), np.arange(n), indexing="ij")
    d = np.abs(i - j) + 1
    M = 1.0 / d ** 0.9
    tads = [(0, 18), (18, 41), (41, 52), (52, 77), (77, 90)]
    for a, b in tads:
        blk = (i >= a) & (i < b) & (j >= a) & (j < b)
        M[blk] *= 2.6
    for a, b in [(9, 33), (44, 70), (60, 85)]:  # loop dots
        M += 1.8 * np.exp(-((i - a) ** 2 + (j - b) ** 2) / 3) + 1.8 * np.exp(-((i - b) ** 2 + (j - a) ** 2) / 3)
    M = M * rng.uniform(0.75, 1.25, M.shape)
    M[i == j] *= 0.35
    M = np.clip(M / np.percentile(M, 99.3), 0, 1) ** 0.6
    x0, x1 = 0.48 * W, 0.98 * W
    cell = (x1 - x0) / n
    yb = 0.60 * H
    for a in range(n):
        for b in range(a, n):
            v = M[a, b]
            if v < 0.05:
                continue
            cx = x0 + (a + b + 1) / 2 * cell
            cy = yb + (b - a) / 2 * cell
            if cy > H * 1.02:
                continue
            col = TEAL * (0.35 + 0.65 * v) + BRIGHT * max(0, v - 0.7)
            diamond = Polygon(
                [(cx, cy - cell / 2), (cx + cell / 2, cy), (cx, cy + cell / 2), (cx - cell / 2, cy)],
                closed=True, facecolor=np.clip(col, 0, 1), alpha=0.25 + 0.6 * v, linewidth=0,
            )
            ax.add_patch(diamond)
    # TAD outlines
    for a, b in tads:
        pts = [(x0 + a * cell, yb), (x0 + (a + b) / 2 * cell, yb + (b - a) / 2 * cell), (x0 + b * cell, yb)]
        ax.plot(*zip(*pts), color=BRIGHT, lw=0.9, alpha=0.55)

    # signal tracks
    xs = np.linspace(0, W, 1400)
    track_y = [0.53, 0.46, 0.39]
    for k, ty in enumerate(track_y):
        sig = np.zeros_like(xs)
        for _ in range(28 + 6 * k):
            c = rng.uniform(0, W)
            sig += rng.uniform(0.2, 1) * np.exp(-((xs - c) ** 2) / (2 * rng.uniform(3, 14) ** 2))
        sig += 0.04 * rng.random(xs.size)
        sig = sig / sig.max() * 0.06 * H
        base = ty * H
        alpha = 0.35 + 0.15 * (2 - k)
        ax.fill_between(xs, base, base + sig, color=TEAL, alpha=alpha, linewidth=0)
        ax.plot(xs, base + sig, color=BRIGHT, lw=0.5, alpha=alpha)
        ax.plot([0, W], [base, base], color=TEAL, lw=0.4, alpha=0.25)

    # gene track with exons
    gy = 0.27 * H
    ax.plot([0.05 * W, W], [gy, gy], color=TEAL, lw=0.8, alpha=0.5)
    pos = 0.06 * W
    while pos < W:
        L = rng.uniform(120, 320)
        ax.plot([pos, pos + L], [gy, gy], color=BRIGHT, lw=1.4, alpha=0.7)
        for e in np.sort(rng.uniform(pos, pos + L, rng.integers(4, 9))):
            ax.add_patch(Rectangle((e, gy - 6), rng.uniform(5, 14), 12, color=TEAL, alpha=0.85, lw=0))
        for t in np.arange(pos + 12, pos + L, 26):
            ax.plot([t, t + 5, t], [gy + 3, gy, gy - 3], color=BRIGHT, lw=0.6, alpha=0.5)
        pos += L + rng.uniform(60, 160)

    # enhancer–promoter loop arcs between tracks and gene track
    ay = 0.33 * H
    for _ in range(16):
        a = rng.uniform(0.1 * W, 0.95 * W)
        span = rng.uniform(60, 420)
        ax.add_patch(Arc((a + span / 2, ay), span, span * 0.45, theta1=0, theta2=180,
                         color=BRIGHT if rng.random() < 0.3 else TEAL, lw=rng.uniform(0.8, 1.8),
                         alpha=rng.uniform(0.35, 0.8)))
        ax.scatter([a, a + span], [ay, ay], s=6, color=BRIGHT, alpha=0.8, linewidths=0)

    finish(fig, path, fade_left=(0.05, 0.5), glow=5, strength=1.2, gain=2.2)


# ---------------------------------------------------------------- home hero circos
def home_hero(path):
    W, H = 2400, 1200
    fig, ax = canvas(W, H)
    particles(ax, W, H, 1400, xmin=0.3)
    cx, cy, R = 0.72 * W, 0.5 * H, 0.38 * H

    sizes = np.array([248, 242, 198, 190, 181, 171, 159, 145, 138, 134, 135, 133,
                      114, 107, 102, 90, 83, 80, 59, 64, 47, 51, 156, 57], float)
    gap = 1.2
    total = 360 - gap * len(sizes)
    spans = sizes / sizes.sum() * total
    starts = np.concatenate([[90], 90 - np.cumsum(spans + gap)[:-1]])  # clockwise from top
    chrom = []
    for s, sp in zip(starts, spans):
        t1, t2 = s - sp, s
        chrom.append((t1, t2))
        ax.add_patch(Wedge((cx, cy), R, t1, t2, width=R * 0.035, facecolor=TEAL, alpha=0.32, lw=0))
        # cytobands
        for b in np.arange(t1, t2, 2.2):
            if rng.random() < 0.35:
                ax.add_patch(Wedge((cx, cy), R, b, min(b + rng.uniform(0.4, 1.4), t2), width=R * 0.035,
                                   facecolor=BRIGHT, alpha=0.45, lw=0))

    def polar(theta_deg, r):
        t = np.deg2rad(theta_deg)
        return cx + r * np.cos(t), cy + r * np.sin(t)

    # mutation scatter ring
    for t1, t2 in chrom:
        th = rng.uniform(t1, t2, int((t2 - t1) * 22))
        r = R * (0.80 + 0.11 * rng.beta(2, 5, th.size))
        x, y = polar(th, r)
        hot = rng.random(th.size) < 0.12
        ax.scatter(x[~hot], y[~hot], s=1.1, color=TEAL, alpha=0.55, linewidths=0)
        ax.scatter(x[hot], y[hot], s=2.2, color=BRIGHT, alpha=0.9, linewidths=0)

    # copy-number bars
    for t1, t2 in chrom:
        for b in np.arange(t1, t2, 3.0):
            v = rng.normal(0, 1)
            if abs(v) < 0.7:
                continue
            h = min(abs(v), 2.5) * R * 0.035
            r0 = R * 0.72
            ax.add_patch(Wedge((cx, cy), r0 + (h if v > 0 else 0), b, b + 2.4, width=h,
                               facecolor=BRIGHT if v > 0 else TEAL, alpha=0.6, lw=0))

    # guide rings
    for rr in (0.70, 0.78):
        ax.add_patch(Arc((cx, cy), 2 * R * rr, 2 * R * rr, color=TEAL, lw=0.5, alpha=0.35))

    # structural-variant chords
    rin = R * 0.66
    for k in range(70):
        a, b = rng.uniform(0, 360, 2)
        p0, p1 = polar(a, rin), polar(b, rin)
        verts = [p0, (cx, cy), p1]
        strong = k < 9
        ax.add_patch(PathPatch(Path(verts, [Path.MOVETO, Path.CURVE3, Path.CURVE3]), fill=False,
                               edgecolor=BRIGHT if strong else TEAL,
                               lw=1.6 if strong else 0.5, alpha=0.85 if strong else 0.22))
        if strong:
            ax.scatter([p0[0], p1[0]], [p0[1], p1[1]], s=10, color=BRIGHT, linewidths=0)
    # a local cluster of intrachromosomal arcs (chromothripsis-like)
    t1, t2 = chrom[7]
    for _ in range(26):
        a, b = rng.uniform(t1, t2, 2)
        p0, p1 = polar(a, rin), polar(b, rin)
        ctrl = polar((a + b) / 2, rin * 0.72)
        ax.add_patch(PathPatch(Path([p0, ctrl, p1], [Path.MOVETO, Path.CURVE3, Path.CURVE3]), fill=False,
                               edgecolor=BRIGHT, lw=0.7, alpha=0.6))

    # faint chromosome labels ring of ticks
    for t1, t2 in chrom:
        for t in np.arange(t1, t2, 1.5):
            x0, y0 = polar(t, R * 1.015)
            x1, y1 = polar(t, R * 1.03)
            ax.plot([x0, x1], [y0, y1], color=TEAL, lw=0.5, alpha=0.4)

    # flowing signal track sweeping under the circle (links hero to genome-browser view)
    xs = np.linspace(0.25 * W, W, 1200)
    for k, base in enumerate([0.12 * H, 0.08 * H]):
        sig = np.zeros_like(xs)
        for _ in range(30):
            c = rng.uniform(xs[0], W)
            sig += rng.uniform(0.2, 1) * np.exp(-((xs - c) ** 2) / (2 * rng.uniform(3, 12) ** 2))
        sig = sig / sig.max() * 0.05 * H
        ax.fill_between(xs, base, base + sig, color=TEAL, alpha=0.3 - 0.08 * k, linewidth=0)

    finish(fig, path, fade_left=(0.30, 0.62), glow=6, strength=0.75)


research_header(f"{OUT}/research-header.jpg")
home_hero(f"{OUT}/home-hero.jpg")
