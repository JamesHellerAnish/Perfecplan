"""Exports the site's event and venue pictures and films. Run with the Video Kit venv (needs cv2, Pillow).

  photos  graded Drift & Grow event photos  -> web/public/img/events
  venues  Google Flow concept images        -> web/public/img/venues, web/public/img/services
  regrade run once only: older Diwali photos, natural grade (same as the Drift & Grow site)
  films   season film for the banner, short loops
"""
import subprocess, sys, glob, os
from pathlib import Path
from PIL import Image
REPO = Path(__file__).resolve().parents[1]; CL = REPO.parents[1]; PUB = REPO / "web/public"
DG = CL / "DriftGrow/Website"; P = DG / "site/media/p"; V = DG / "site/media/v"; L = DG / "site/media/loop"; RAW = REPO.parent / "venue-images/raw"

PHOTOS = {  # site name: Drift & Grow id
 "wed-garland": "w_4211", "wed-stage": "w_3975", "wed-mandap": "w_3978",
 "wed-dance": "wedding_056", "haldi-stage": "h_8168", "haldi-family": "h_8237",
 "mehendi-hands": "h_8832", "mehendi-smile": "h_8891", "mehendi-detail": "h_8879", "gala-arch": "m_arch", "gala-hall": "m_hall", "gala-chandelier": "m_entry", "gala-drapes": "m_decor",
 "gala-arrival": "m_walk1",
 "namo-hall-wide": "n_hall", "namo-present": "n_present", "namo-podium": "n_podium", "namo-abe": "n_abe", "namo-team": "n_group", "namo-hands": "namo1_031",
 "namo-performer": "namo3_004", "namo-talk-1": "namo3_071", "namo-talk-2": "namo3_007", "namo-talk-3": "namo3_021", "namo-talk-4": "i_music",
 "prem-stage": "p_5482", "prem-founder": "p_5868", "prem-host": "p_5757", "prem-singer": "p_5911", "prem-cake": "p_5950", "prem-wall": "p_5688", "prem-lights": "p_5616", "prem-garden": "p_5462",
}
VENUES = {"lutyens": "Empty_ballroom", "haveli": "Wedding_setup_in_courtyard", "farmhouse": "Wedding_reception_setup_on_lawn", "boutique": "Banquet_hall_dressed", "punjabi": "Grand_wedding", "hotel": "Empty_hotel",
 "skyline": "Hotel_ballroom_prepared", "bungalow": "Winter_wedding", "sangeet-hall": "Banquet_hall_set_for_sangeet", "community": "Wedding_banquet_hall_decorated", "rooftop": "Rooftop", "glasshouse": "Wedding_banquet_pavilion",
 "stone-terrace": "Stone_terrace", "pandal": "Empty_wedding_pandal", "lawn-hall": "Banquet_hall_with_lit", "convention": "Empty_reception_hall", "gurgaon": "Banquet_hall_wedding_reception", "noida": "Banquet_hall_set_for_wedding"}
SERVICES = {"birthday-party": "Elegant_birthday", "baby-shower": "Baby_shower", "naming-ceremony": "Naamkaran", "house-warming": "Griha", "kitty-party": "High_tea", "pool-party": "Pool_party", "bachelor-bachelorette": "Bachelorette",
 "holi-party": "Holi", "new-year-party": "Black_and_gold", "retirement-party": "Retirement", "baraat-entry": "Wedding_horse", "anniversary-celebration": "Anniversary", "roka-ceremony": "Intimate_home_Roka", "cocktail-party": "Wedding_cocktail"}

def out(im, folder, name):
    d = PUB / "img" / folder; d.mkdir(parents=True, exist_ok=True); im = im.convert("RGB")
    for w, q in ((700, 78), (1600, 78)):
        c = im.copy(); c.thumbnail((w, 10**5), Image.LANCZOS); c.save(d / f"{name}-{w}.webp", quality=q, method=6)

def photos():
    for k, v in PHOTOS.items():
        f = max(P.glob(f"{v}-*.webp"), key=lambda p: int(p.stem.rsplit("-", 1)[1])); out(Image.open(f), "events", k)
def venues():
    for folder, d in (("venues", VENUES), ("services", SERVICES)):
        for k, v in d.items(): out(Image.open(next(RAW.glob(v + "*"))), folder, k)
def regrade():
    sys.path.insert(0, str(DG)); from natural import natural
    for n in ("diwali-courtyard", "diwali-lawn", "diwali-tree"):
        out(natural(Image.open(PUB / f"img/events/{n}-1600.webp")), "events", n)
def ff(*a): subprocess.run([next(iter(glob.glob(os.environ["LOCALAPPDATA"] + "/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin/ffmpeg.exe"))), "-y", "-v", "error", *map(str, a)], check=True)
# clip, start, seconds, horizontal focus for the phone crop (0-1), vertical focus for the desktop crop
SEASON = [("wedding-ceremony-03-brides-entry", .6, 2.6, .5, .5), ("pm-modi-at-a-wedding-decor-arrival-03-floral-entrance", 1, 2.2, .5, .62), ("haldi-mehendi-03-family-embrace", .6, 2, .47, .5), ("perfecplan-premiere-night-01-floral-stage", .6, 2, .5, .5),
 ("wedding-ceremony-04-varmala", .4, 1.8, .69, .5), ("pm-modi-at-a-wedding-decor-arrival-05-venue-at-night", 1, 2.2, .5, .55), ("wedding-ceremony-12-portrait", 1, 2.6, .5, .5)]
def films():
    d = PUB / "assets/home"
    for name, W, H, crf in (("season-tall", 720, 1280, 28), ("season-wide", 1600, 900, 27)):
        a, f = [], []
        for i, (c, s, t, x, y) in enumerate(SEASON):
            a += ["-ss", s, "-t", t, "-i", V / f"{c}.mp4"]
            f.append(f"[{i}:v]fps=25,scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H}:(iw-ow)*{x}:(ih-oh)*{y},setsar=1,format=yuv420p[v{i}]")
        f.append("".join(f"[v{i}]" for i in range(len(SEASON))) + f"concat=n={len(SEASON)}:v=1[o]")
        ff(*a, "-filter_complex", ";".join(f), "-map", "[o]", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", crf, "-movflags", "+faststart", d / f"{name}.mp4")
        ff("-i", d / f"{name}.mp4", "-frames:v", 1, "-c:v", "libwebp", "-quality", 80, PUB / f"img/events/{name}.webp")
    for n, c, s, t in (("prem-stage-loop", "perfecplan-premiere-night-01-floral-stage", 0, 6), ("prem-logo-loop", "perfecplan-premiere-night-02-stage-logo", 1, 5)):
        ff("-ss", s, "-t", t, "-i", V / f"{c}.mp4", "-vf", "fps=25,scale=720:-2", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", 28, "-movflags", "+faststart", d / f"{n}.mp4")
        ff("-i", d / f"{n}.mp4", "-frames:v", 1, "-c:v", "libwebp", "-quality", 78, PUB / f"img/events/{n}.webp")
    for n, c in (("namo-band", "namo-book-fest-09-band-on-stage"),):
        (d / f"{n}.mp4").write_bytes((L / f"{c}.mp4").read_bytes()); ff("-i", d / f"{n}.mp4", "-frames:v", 1, "-c:v", "libwebp", "-quality", 78, PUB / f"img/events/{n}-poster.webp")
for step in sys.argv[1:] or ("photos", "venues", "films"): globals()[step](); print(step, "done", flush=True)
