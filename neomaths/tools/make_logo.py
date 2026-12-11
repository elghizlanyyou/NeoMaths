#!/usr/bin/env python3
"""Generate the NeoMaths emblem (SVG) — laurel wreath + navy roundel + gold monogram."""
import math, os

OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "img")
os.makedirs(OUT, exist_ok=True)

C = 100.0
NAVY = "#0A1E3D"
NAVY_DEEP = "#061326"
GOLD = "#C9962F"
GOLD_BRIGHT = "#E9C066"
GOLD_DEEP = "#A6781C"


def pt(theta_deg, R):
    a = math.radians(theta_deg)
    return C + R * math.cos(a), C + R * math.sin(a)


def leaf(x, y, angle_deg, length, width):
    """Pointed laurel leaf, anchored at (x,y), growing along angle_deg."""
    a = math.radians(angle_deg)
    ca, sa = math.cos(a), math.sin(a)
    px, py = -sa, ca

    def P(along, perp):
        return x + ca * along + px * perp, y + sa * along + py * perp

    mid1 = P(length * 0.28, width * 0.85)
    mid2 = P(length * 0.72, width * 0.62)
    tip = P(length, 0)
    mid3 = P(length * 0.72, -width * 0.48)
    mid4 = P(length * 0.26, -width * 0.30)
    return (f'<path d="M{x:.2f},{y:.2f} C{mid1[0]:.2f},{mid1[1]:.2f} {mid2[0]:.2f},{mid2[1]:.2f} {tip[0]:.2f},{tip[1]:.2f} '
            f'C{mid3[0]:.2f},{mid3[1]:.2f} {mid4[0]:.2f},{mid4[1]:.2f} {x:.2f},{y:.2f} Z"/>')


def branch(side):
    """side=+1 right branch, -1 left. Travels from bottom, round the side, up to the crown."""
    R = 82.5
    th_start, th_end = 79, -50
    n_seg = 48
    thetas = [th_start + (th_end - th_start) * i / n_seg for i in range(n_seg + 1)]
    pts = [pt(t, R) for t in thetas]
    if side == -1:
        pts = [(2 * C - x, y) for x, y in pts]

    d = f"M{pts[0][0]:.2f},{pts[0][1]:.2f}"
    for i in range(1, len(pts)):
        d += f" L{pts[i][0]:.2f},{pts[i][1]:.2f}"

    leaves = []
    n = 9
    for i in range(n):
        t = 0.05 + 0.92 * i / (n - 1)
        idx = t * n_seg
        i0 = int(idx); i1 = min(i0 + 1, n_seg); f = idx - i0
        x = pts[i0][0] * (1 - f) + pts[i1][0] * f
        y = pts[i0][1] * (1 - f) + pts[i1][1] * f
        th = math.radians(th_start + (th_end - th_start) * idx / n_seg)
        tang = (math.sin(th), -math.cos(th))          # travel direction
        if side == -1:
            tang = (-tang[0], tang[1])
        outw = (math.cos(th) * side, math.sin(th))    # radial outward
        if side == -1:
            outw = (-outw[0], outw[1])
        growth = 1.0 - 0.34 * (i / (n - 1))
        alpha = math.radians(38)
        for sign_, ln, wd in ((1, 21.0, 6.4), (-1, 15.5, 4.9)):
            vx = tang[0] * math.cos(alpha) + outw[0] * math.sin(alpha) * sign_
            vy = tang[1] * math.cos(alpha) + outw[1] * math.sin(alpha) * sign_
            ang = math.degrees(math.atan2(vy, vx))
            ox = x + tang[0] * (4 if sign_ < 0 else 0)
            oy = y + tang[1] * (4 if sign_ < 0 else 0)
            leaves.append(leaf(ox, oy, ang, ln * growth, wd * growth))
    return d, leaves


def emblem(size=200):
    stem_r, leaves_r = branch(1)
    stem_l, leaves_l = branch(-1)
    leaves = "".join(leaves_r + leaves_l)

    # Monogram N — heavy geometric strokes inside the roundel
    n_path = (
        "M83,126 V74 L117,126 V74"     # left stem up, diagonal down-right, right stem up
    )
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="{size}" height="{size}" role="img" aria-label="Emblème NeoMaths">
<defs>
  <linearGradient id="goldStroke" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="{GOLD_BRIGHT}"/><stop offset=".5" stop-color="{GOLD}"/><stop offset="1" stop-color="{GOLD_DEEP}"/>
  </linearGradient>
  <linearGradient id="goldFill" x1="0.1" y1="0" x2="0.9" y2="1">
    <stop offset="0" stop-color="{GOLD_BRIGHT}"/><stop offset=".55" stop-color="{GOLD}"/><stop offset="1" stop-color="{GOLD_DEEP}"/>
  </linearGradient>
  <linearGradient id="navyDisc" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#143564"/><stop offset=".55" stop-color="{NAVY}"/><stop offset="1" stop-color="{NAVY_DEEP}"/>
  </linearGradient>
  <radialGradient id="discSheen" cx="0.3" cy="0.22" r="0.95">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".18"/><stop offset=".6" stop-color="#ffffff" stop-opacity="0"/>
  </radialGradient>
</defs>
<g>
  <g fill="url(#goldFill)">{leaves}</g>
  <path d="{stem_r}" fill="none" stroke="url(#goldStroke)" stroke-width="2.5" stroke-linecap="round"/>
  <path d="{stem_l}" fill="none" stroke="url(#goldStroke)" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="{C}" cy="{C}" r="51" fill="url(#navyDisc)" stroke="url(#goldStroke)" stroke-width="2.4"/>
  <circle cx="{C}" cy="{C}" r="45.2" fill="none" stroke="{GOLD_BRIGHT}" stroke-width="0.8" opacity=".5"/>
  <circle cx="{C}" cy="{C}" r="51" fill="url(#discSheen)"/>
  <path d="{n_path}" fill="none" stroke="url(#goldFill)" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(130,64) rotate(45)">
    <rect x="-4.2" y="-4.2" width="8.4" height="8.4" fill="url(#goldFill)"/>
    <rect x="-7.6" y="-7.6" width="15.2" height="15.2" fill="none" stroke="{GOLD_BRIGHT}" stroke-width=".85" opacity=".65"/>
  </g>
</g>
</svg>'''
    return svg


if __name__ == "__main__":
    svg = emblem()
    open(os.path.join(OUT, "logo-emblem.svg"), "w").write(svg)
    print("written", OUT)
