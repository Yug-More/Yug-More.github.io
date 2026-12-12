#!/usr/bin/env python3
"""Copy selected public assets. Never writes back into the source folders."""

from __future__ import annotations

import json
import shutil
import urllib.request
import zipfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

ROOT = Path("/Users/amolair/Desktop/Yug-Portfolio-New")
PUBLIC = ROOT / "public"
PHOTOS = Path("/Users/amolair/Desktop/Portfolio-Resources/Original-Photos/important images")
ZIPS = Path("/Users/amolair/Desktop/Portfolio-Resources/Project-Repositories")
ASSETS = Path("/Users/amolair/.cursor/projects/Users-amolair-Desktop-Yug-Portfolio-New/assets")

GROUPS = {
    "google": ["experiences/google /IMG_1106.jpg"],
    "meta": ["experiences/meta tour/IMG_5493.jpg"],
    "scoop": [
        "hackathon/scoop hackathon/IMG_1841.jpg",
        "hackathon/scoop hackathon/DSC_4837 2.jpg",
        "hackathon/scoop hackathon/IMG_1515.jpg",
        "hackathon/scoop hackathon/IMG_1597 2.jpg",
        "hackathon/scoop hackathon/IMG_3139.JPG",
    ],
    "trae": [
        "hackathon/trae friends/IMG_2785.JPG",
        "hackathon/trae friends/IMG_2783.jpg",
        "hackathon/trae friends/IMG_2786.JPG",
    ],
    "yc": [
        "hackathon/yc/IMG_5436.jpg",
        "hackathon/yc/IMG_5448 2.jpg",
    ],
    "daytona": ["hackathon/daytona hackathon/IMG_1416 3.jpg"],
    "spartup": ["hackathon/finalist spartup incubator/IMG_7694.jpg"],
    "ibm": [
        "hackathon/ibm/IMG_0786.jpg",
        "hackathon/ibm/IMG_0787.jpg",
    ],
    "silicon": [
        "hackathon/silicon valley/IMG_5283.jpg",
        "hackathon/silicon valley/IMG_5284.JPG",
        "hackathon/silicon valley/DSC06728.jpg",
        "hackathon/silicon valley/DSC06707.JPG",
    ],
    "ll": [
        "internship/L&L/IMG_9315.jpg",
        "internship/L&L/IMG_1931 3.JPG",
    ],
}


def save_jpeg(src: Path, dest: Path, max_edge: int = 2000, quality: int = 86) -> tuple[int, int]:
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    w, h = im.size
    scale = min(1, max_edge / max(w, h))
    if scale < 1:
        im = im.resize((int(w * scale), int(h * scale)), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "JPEG", quality=quality, optimize=True, progressive=True)
    return im.size


def key_magenta(src: Path, dest: Path) -> None:
    im = Image.open(src).convert("RGBA")
    arr = np.array(im)
    r = arr[:, :, 0].astype(np.int16)
    g = arr[:, :, 1].astype(np.int16)
    b = arr[:, :, 2].astype(np.int16)
    mag = (r + b) / 2 - g
    alpha = np.clip((78 - mag) / 36.0, 0, 1)
    arr[:, :, 3] = (alpha * 255).astype(np.uint8)
    spill = mag > 22
    gray = ((r.astype(np.int16) + g + b) / 3).clip(0, 255).astype(np.uint8)
    arr[:, :, 0] = np.where(spill, gray, arr[:, :, 0])
    arr[:, :, 2] = np.where(spill, gray, arr[:, :, 2])
    out = Image.fromarray(arr)
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)
    dest.parent.mkdir(parents=True, exist_ok=True)
    out.save(dest)


def smooth_patch(src: Path, dest: Path) -> None:
    im = Image.open(src).convert("RGB")
    arr = np.asarray(im).astype(np.float32)
    side = 180
    best = None
    step = 40
    for y in range(0, arr.shape[0] - side, step):
        for x in range(0, arr.shape[1] - side, step):
            crop = arr[y : y + side, x : x + side]
            score = float(crop.var())
            if best is None or score < best[0]:
                best = (score, x, y)
    assert best
    _, x, y = best
    patch = im.crop((x, y, x + side, y + side)).resize((256, 256), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    patch.save(dest, "JPEG", quality=92, optimize=True)
    print(f"smooth patch variance={best[0]:.1f} at {x},{y}")


def unzip_to(zip_path: Path, member: str, dest: Path) -> None:
    with zipfile.ZipFile(zip_path) as zf:
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(zf.read(member))


def fetch(url: str, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    urllib.request.urlretrieve(url, dest)


def paint_svg_fill(src: Path, dest: Path, fill: str) -> None:
    text = src.read_text()
    text = text.replace("<path ", f'<path fill="{fill}" ')
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(text)


def main() -> None:
    manifest: dict[str, list[dict[str, int | str]]] = {}
    for group, rels in GROUPS.items():
        manifest[group] = []
        for index, rel in enumerate(rels, start=1):
            src = PHOTOS / rel
            dest = PUBLIC / "journal" / group / f"{index:02}.jpg"
            w, h = save_jpeg(src, dest)
            exif_date = ""
            try:
                raw = Image.open(src)
                exif = raw.getexif()
                exif_date = str(exif.get(36867) or exif.get(306) or "")
            except Exception:
                pass
            manifest[group].append({"src": f"/journal/{group}/{index:02}.jpg", "w": w, "h": h, "exif": exif_date})
            print(f"{group}/{index:02} {w}x{h} exif={exif_date} from {rel}")

    portrait = PUBLIC / "portrait" / "yug-professional.jpg"
    w, h = save_jpeg(
        Path("/Users/amolair/Desktop/Yug-More.github.io/public/images/yug-professional.jpg"),
        portrait,
        max_edge=1800,
        quality=92,
    )
    print(f"portrait {w}x{h}")

    (PUBLIC / "garden").mkdir(parents=True, exist_ok=True)
    shutil.copy(ASSETS / "zen-sand-top.jpg", PUBLIC / "garden" / "sand.jpg")
    key_magenta(ASSETS / "zen-rock-a.jpg", PUBLIC / "garden" / "boulder.png")
    key_magenta(ASSETS / "zen-rock-b.jpg", PUBLIC / "garden" / "stones.png")
    key_magenta(ASSETS / "zen-moss.jpg", PUBLIC / "garden" / "moss.png")
    smooth_patch(ASSETS / "zen-sand-top.jpg", PUBLIC / "garden" / "fill.jpg")

    # Seated preview for visual review, not shipped as a page asset.
    sand = Image.open(PUBLIC / "garden" / "sand.jpg").convert("RGB")
    preview = ImageOps.fit(sand, (1600, 780), Image.Resampling.LANCZOS)
    for name, box in (
        ("stones.png", (90, 150, 430, 520)),
        ("boulder.png", (1120, 80, 1380, 360)),
        ("moss.png", (250, 430, 460, 640)),
    ):
        rock = Image.open(PUBLIC / "garden" / name).convert("RGBA")
        rock.thumbnail((box[2] - box[0], box[3] - box[1]), Image.Resampling.LANCZOS)
        shadow = Image.new("RGBA", rock.size, (70, 58, 42, 0))
        alpha = rock.getchannel("A").filter(ImageFilter.GaussianBlur(8))
        shadow.putalpha(alpha.point(lambda p: int(p * 0.35)))
        preview.paste(shadow, (box[0] + 8, box[1] + 16), shadow)
        preview.paste(rock, (box[0], box[1]), rock)
    study = ROOT / ".garden-study.jpg"
    preview.save(study, "JPEG", quality=90)
    print("wrote", study)

    unzip_to(
        ZIPS / "memoryfence.zip",
        "memoryfence/paper/figures/provenance-deletion-outcomes.png",
        PUBLIC / "projects" / "memoryfence-outcomes.png",
    )
    unzip_to(
        ZIPS / "memoryfence.zip",
        "memoryfence/docs/assets/memory-lifecycle.svg",
        PUBLIC / "projects" / "memoryfence-lifecycle.svg",
    )
    unzip_to(
        ZIPS / "MarketPulse.zip",
        "MarketPulse/paper/figures/point_skill.png",
        PUBLIC / "projects" / "marketpulse-skill.png",
    )
    unzip_to(
        ZIPS / "Parallel.zip",
        "Parallel/docs/screenshots/phase14/overview-1440.png",
        PUBLIC / "projects" / "parallel-overview.png",
    )
    unzip_to(
        ZIPS / "Parallel.zip",
        "Parallel/docs/screenshots/approval-desktop.png",
        PUBLIC / "projects" / "parallel-approval.png",
    )
    unzip_to(
        ZIPS / "SafetyLens.zip",
        "SafetyLens/docs/assets/enhanced/overview-desktop.png",
        PUBLIC / "projects" / "safetylens-overview.png",
    )
    unzip_to(
        ZIPS / "SafetyLens.zip",
        "SafetyLens/docs/assets/enhanced/response-workflow-desktop.png",
        PUBLIC / "projects" / "safetylens-response.png",
    )

    resume_src = Path("/Users/amolair/Desktop/Portfolio-Resources/Resume/Resume_YugAmolMore.pdf")
    resume_dest = PUBLIC / "resume" / "Yug-Amol-More-Resume.pdf"
    resume_dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(resume_src, resume_dest)

    fetch("https://commons.wikimedia.org/wiki/Special:FilePath/San_Jose_State_University_logo.svg", PUBLIC / "logos" / "sjsu.svg")
    fetch("https://www.llproducts.com/wp-content/uploads/2024/08/ll-products-logo.svg", PUBLIC / "logos" / "ll-products.svg")
    fetch("https://raw.githubusercontent.com/simple-icons/simple-icons/11.11.0/icons/ycombinator.svg", PUBLIC / "logos" / "ycombinator.svg")
    fetch("https://raw.githubusercontent.com/simple-icons/simple-icons/11.11.0/icons/acm.svg", PUBLIC / "logos" / "acm.svg")
    paint_svg_fill(PUBLIC / "logos" / "ycombinator.svg", PUBLIC / "logos" / "ycombinator.svg", "#F26522")
    paint_svg_fill(PUBLIC / "logos" / "acm.svg", PUBLIC / "logos" / "acm.svg", "#0085CA")

    try:
        fetch("https://i.ytimg.com/vi/BCP2kmdBVRU/maxresdefault.jpg", PUBLIC / "video" / "yc-pitch.jpg")
        with Image.open(PUBLIC / "video" / "yc-pitch.jpg") as im:
            if im.size[0] < 400:
                raise RuntimeError("thumb too small")
    except Exception:
        fetch("https://i.ytimg.com/vi/BCP2kmdBVRU/hqdefault.jpg", PUBLIC / "video" / "yc-pitch.jpg")
    fetch(
        "https://drive.google.com/thumbnail?id=1bIrfxvQa2X30kIQEyGr7SzCPwgR8HVzy&sz=w800",
        PUBLIC / "video" / "teaching.jpg",
    )
    # Drive may return a redirect that urlretrieve follows. Confirm it is an image.
    with Image.open(PUBLIC / "video" / "teaching.jpg") as im:
        print("teaching thumb", im.size, im.format)
    with Image.open(PUBLIC / "video" / "yc-pitch.jpg") as im:
        print("yc thumb", im.size, im.format)

    (PUBLIC / ".nojekyll").write_text("")
    (ROOT / "lib").mkdir(exist_ok=True)
    (ROOT / "lib" / "photo-manifest.json").write_text(json.dumps(manifest, indent=2))
    print("done")


if __name__ == "__main__":
    main()
