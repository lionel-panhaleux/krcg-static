"""Static files generator for third parties.

Produces static files for use in third parties softwares.
"""

import argparse
import asyncio
import concurrent.futures
import email.utils
import html.parser
import inspect
import json
import logging
import os
import pathlib
import re
import shutil
import sys
import zipfile

import aiofile
import aiohttp
import msgspec
from krcg import loader, rulings, twda
from PIL import Image

FRAME_MANIFEST_PATH = pathlib.Path("static/frame/manifest.json")

CARD_IMAGES_URL = "https://lackeyccg.com/vtes/high/cards/"
CARD_LIBRARY_BACK_URL = "https://lackeyccg.com/vtes/high/images/cardback.jpg"
VTES_PL_SETS_URLS = {
    "jyhad": "http://vtes.pl/cards/set/jyhad",
    "vampire-the-eternal-struggle": "http://vtes.pl/cards/set/vtes",
    "dark-sovereigns": "http://vtes.pl/cards/set/ds",
    "ancient-hearts": "http://vtes.pl/cards/set/ah",
    "sabbat": "http://vtes.pl/cards/set/sabbat",
    "sabbat-war": "http://vtes.pl/cards/set/sw",
    "final-nights": "http://vtes.pl/cards/set/fn",
    "bloodlines": "http://vtes.pl/cards/set/bl",
    "camarilla-edition": "http://vtes.pl/cards/set/ce",
    "anarchs": "http://vtes.pl/cards/set/anarchs",
    "black-hand": "http://vtes.pl/cards/set/bh",
    "gehenna": "http://vtes.pl/cards/set/gehenna",
    "tenth-anniversary": "http://vtes.pl/cards/set/tenth",
    "kindred-most-wanted": "http://vtes.pl/cards/set/kmw",
    "legacies-of-blood": "http://vtes.pl/cards/set/lob",
    "nights-of-reckoning": "http://vtes.pl/cards/set/nor",
    "third-edition": "http://vtes.pl/cards/set/3e",
    "sword-of-caine": "http://vtes.pl/cards/set/soc",
    "lords-of-the-night": "http://vtes.pl/cards/set/lotn",
    "blood-shadowed-court": "http://vtes.pl/cards/set/bsc",
    "twilight-rebellion": "http://vtes.pl/cards/set/tr",
    "keepers-of-tradition": "http://vtes.pl/cards/set/kot",
    "ebony-kingdom": "http://vtes.pl/cards/set/ek",
    "heirs-to-the-blood": "http://vtes.pl/cards/set/httb",
    "anthology": "http://vtes.pl/cards/set/anth",
    "lost-kindred": "http://vtes.pl/cards/set/lk",
    "sabbat-preconstructed": "http://vtes.pl/cards/set/sp",
    "twenty-fifth-anniversary": "http://vtes.pl/cards/set/25th",
    "first-blood": "http://vtes.pl/cards/set/fb",
    "promo": "http://vtes.pl/cards/set/promo",
    "demo-decks": "http://vtes.pl/cards/set/dd",
    "infernal-storyline": "http://vtes.pl/cards/set/isl",
    "cultists-storyline": "http://vtes.pl/cards/set/csl",
    "anarchs-and-alastor-storyline": "http://vtes.pl/cards/set/aa",
    "fall-edens-legacy-storyline": "http://vtes.pl/cards/set/el",
    "keepers-of-tradition-reprint": "http://vtes.pl/cards/set/kotr",
    "heirs-to-the-blood-reprint": "http://vtes.pl/cards/set/httbr",
    "humble-bundle": "http://vtes.pl/cards/set/promohb",
    "anthology-1": "http://vtes.pl/cards/set/anth1",
    "promo-pack-1": "http://vtes.pl/cards/set/pp1",
    # we have BCP cards images for the newest sets, do not sync them
    # "anthology-reprint": "http://vtes.pl/cards/set/anth1r",
    # "twenty-fifth-reprint": "http://vtes.pl/cards/set/25thr",
    # "promo-pack-2": "http://vtes.pl/cards/set/pp2",
    # "fifth-edition": "http://vtes.pl/cards/set/v5",
    # "fifth-edition-anarch": "http://vtes.pl/cards/set/v5a",
    # "fall-of-london": "http://vtes.pl/cards/set/fol",
    # "new-blood": "http://vtes.pl/cards/set/nb",
    # "shadows-of-berlin": "http://vtes.pl/cards/set/sob",
    # "echoes-of-gehenna": "http://vtes.pl/set/view/eog",
    # "new-blood-2": "http://vtes.pl/cards/set/nb2",
    # "fifth-edition-companion": "http://vtes.pl/cards/set/v5c",
    # "thirtieth-anniversary": "http://vtes.pl/cards/set/30th",
}
CARD_RENAME = {
    "abrahammellon": "abrahammellong6",
    "akhenatenthesunpharaohmummy": "akhenatenthesunpharaoh",
    "alinegadecke": "alinegadekeg6",
    "amamthedevourerbanemummy": "amamthedevourer",
    "ambrosiustheferrymanwraith": "ambrosiustheferryman",
    "brigittegebauerwraith": "brigittegebauer",
    "carltonvanwykhunter": "carltonvanwyk",
    "dauntainblackmagicianchangeling": "dauntainblackmagician",
    "draevensoftfootchangeling": "draevensoftfoot",
    "felixfixhessianwraith": "felixfixhessian",
    "gustaphebrunelle": "gustaphebrunnelle",
    "irisbennet": "irisbennett",
    "jakewashingtonhunter": "jakewashington",
    "kherebutubanemummy": "kherebutu",
    "khobartowers": "khobartowersalkhubar",
    "lutzvonhoenzollern": "lutzvonhohenzollern",
    "masquerwraith": "masquer",
    "mehemetoftheahlibatinmage": "mehemetoftheahlibatin",
    "mylanhorseedgoblin": "mylanhorseed",
    "neighborhoodwatchcommanderhunter": "neighborhoodwatchcommander",
    "nephandusmage": "nephandus",
    "niksicko": "niksikkog6",
    "pentexsubversion": "pentextmsubversion",
    "puppeteerwraith": "puppeteer",
    "qetutheevildoerbanemummy": "qetutheevildoer",
    "regomotus": "regomotum",
    "sacrecourcathedralfrance": "sacrecoeurcathedralfrance",
    "sebastiangoulet": "sebastiengoulet",
    "shadowcourtsatyrchangeling": "shadowcourtsatyr",
    "tarathehollowonemage": "tarathehollowone",
    "thadiuszhomage": "thadiuszho",
    "thefirsttraditionthemasquerade": "firsttraditionthemasquerade",
    "tututhedoublyevilonebanemummy": "tututhedoublyevilone",
    "wendelldelburtonhunter": "wendelldelburton",
}

logger = logging.getLogger()

parser = argparse.ArgumentParser(
    prog="krcg-static", description="VTES static files generator"
)
parser.add_argument("folder", help="Target folder", type=pathlib.Path)
parser.add_argument(
    "--minimal", action="store_true", help="Re-generate just the static web files"
)
parser.add_argument(
    "--data",
    action="store_true",
    help="Re-generate just the data files (cards, TWDA) — for frequent re-runs",
)


def standard_json(path, cards, archive) -> None:
    """Generate the v5 reference JSON: cards, expansions and the TWDA.

    The layout mirrors what `krcg.load_online` expects under `/data/v5/`.
    """
    print("generating v5 JSON files...")
    target = path / "data" / "v5"
    target.mkdir(parents=True, exist_ok=True)
    with open(target / "vtes.json", "w", encoding="utf-8") as fp:
        json.dump(
            [msgspec.to_builtins(c) for c in cards.cards()], fp, ensure_ascii=False
        )
    # cards.sets maps several keys (id, code, name) to each Set: dedupe by identity
    expansions = {id(s): s for s in cards.sets.values()}
    with open(target / "expansions.json", "w", encoding="utf-8") as fp:
        json.dump(
            [
                msgspec.to_builtins(s)
                for s in sorted(expansions.values(), key=lambda s: s.id)
            ],
            fp,
            ensure_ascii=False,
        )
    with open(target / "twda.json", "w", encoding="utf-8") as fp:
        json.dump(msgspec.to_builtins(archive), fp, ensure_ascii=False)


def all_cards_images(path: str) -> None:
    print("generating ZIP file for all cards images...")
    source = pathlib.Path("static/card")
    with zipfile.ZipFile(path / "card" / "_all_cards.zip", "w") as zipf:
        for fil in os.listdir(source):
            fil = source / fil
            if (
                fil.suffix == ".webp"
                and os.path.isfile(fil)
                and not os.path.islink(fil)
            ):
                zipf.write(fil, fil.relative_to("static"))


class LackeyIndexParser(html.parser.HTMLParser):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.cards = []

    def handle_starttag(self, tag, attrs):
        if tag != "a":
            return
        url = dict(attrs)["href"]
        if url[-3:] != "jpg":
            return
        self.cards.append(url)


async def fetch_file(url, path, session):
    """Fetch image files, preserve "last-mofidifed" time."""
    time = None
    async with session.get(url) as response:
        if "Last-Modified" in response.headers:
            time = email.utils.mktime_tz(
                email.utils.parsedate_tz(response.headers["Last-Modified"])
            )
        content = await response.read()
    async with aiofile.async_open(path, "wb") as afp:
        await afp.write(content)
    if time:
        os.utime(path, (time, time))


async def fetch_lackey_card_images(path):
    parser = LackeyIndexParser()
    async with aiohttp.ClientSession() as session:
        async with session.get(CARD_IMAGES_URL) as response:
            index = await response.text()
            parser.feed(index)
        await asyncio.gather(
            fetch_file(
                CARD_LIBRARY_BACK_URL, path / "card" / "cardbacklibrary.jpg", session
            ),
            *(
                fetch_file(CARD_IMAGES_URL + card, path / "card" / card, session)
                for card in parser.cards
            ),
        )


class VtesPlIndexParser(html.parser.HTMLParser):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.cards = []

    def handle_starttag(self, tag, attrs):
        if tag != "img":
            return
        url = dict(attrs).get("onmouseover")
        if not url:
            return
        url = re.search(r"'<IMG class=overlib src=([^>]*)", url).group(1)
        if url[-3:] != "jpg":
            return
        self.cards.append(url)


def url_to_filename(url):
    name, ext = url.rsplit("/", 1)[1].rsplit(".", 1)
    name = CARD_RENAME.get(name, name)
    return name + "." + ext


async def fetch_vtespl_set_images(session, path, url):
    path.mkdir(parents=True, exist_ok=True)
    parser = VtesPlIndexParser()
    async with session.get(url) as response:
        index = await response.text()
        parser.feed(index)
    # don't gather here to avoid opening too many files
    for card in parser.cards:
        await fetch_file(card, path / url_to_filename(card), session)


async def fetch_vtespl_cards_scans(path):
    async with aiohttp.ClientSession() as session:
        await asyncio.gather(
            *(
                fetch_vtespl_set_images(session, path / "card" / "set" / expansion, url)
                for expansion, url in VTES_PL_SETS_URLS.items()
            )
        )


def vtespl_cards_scans(path):
    print("copying vtes.pl card images...")
    asyncio.run(fetch_vtespl_cards_scans(path))


def copy_tree(src, dst, ignore=None) -> None:
    """`shutil.copytree` into an existing `dst`, keeping symlinks.

    `os.symlink` won't overwrite, so a symlink left by a previous build makes
    `copytree(symlinks=True, dirs_exist_ok=True)` fail: remove those first.
    """

    def _ignore(folder, names):
        ignored = set(ignore(folder, names)) if ignore else set()
        for name in names:
            if name in ignored or not os.path.islink(os.path.join(folder, name)):
                continue
            target = os.path.join(dst, os.path.relpath(folder, src), name)
            if os.path.islink(target) or os.path.isfile(target):
                os.unlink(target)
        return ignored

    shutil.copytree(src, dst, symlinks=True, ignore=_ignore, dirs_exist_ok=True)


def static(path):
    print("setting up website files...")
    copy_tree(
        "static",
        path,
        ignore=lambda _dir, names: [n for n in names if n[-3:] == ".py"],
    )


def load_twda(cards):
    """Build a current TWDA from its source, else the packaged krcg snapshot.

    A daily/hourly data refresh wants the live TWDA; `fetch_from_source` is only
    in recent krcg, and needs the network, so any failure falls back gracefully.
    """
    try:
        return twda.fetch_from_source(cards)
    except Exception as e:  # noqa: BLE001
        logger.warning("TWDA source fetch unavailable, using snapshot: %s", e)
        return twda.load_local()


def card_image_manifest(source="static/card"):
    """Image paths (relative to `/card/`) that resolve to a file on disk.

    Passed to `loader.load_local` so krcg emits image URLs only for variants we
    actually host: the card itself, its `<lang>/` translations and its
    `set/<set>/` prints. Symlinks (legacy back-form aliases) that resolve count.
    """
    source = pathlib.Path(source)
    manifest = set()
    for root, _dirs, files in os.walk(source):
        rel_root = pathlib.Path(root).relative_to(source)
        for name in files:
            if os.path.isfile(pathlib.Path(root) / name):  # follows symlinks
                manifest.add((rel_root / name).as_posix())
    return manifest


def load_cards():
    """Load cards, pruning image URLs to the variants we host, with LIVE rulings.

    krcg only links images listed in the manifest it is given; older krcg
    without that parameter links every set/language variant optimistically.

    krcg's load_local bakes in the rulings snapshot shipped with the installed
    krcg package; we want the just-approved rulings instead (an approval fires a
    rebuild here), so we build the library the usual way then swap the baked
    rulings for a live fetch from the vtes-rulings repo. On failure — a transient
    fetch error, or a live ruling referencing a card newer than the packaged CSV —
    we keep the baked rulings rather than abort: the whole data build (cards,
    expansions, TWDA) rides on this, so slightly stale rulings beat no rebuild at
    all. The 6h cron and the next approval retry.
    """
    if "available" in inspect.signature(loader.load_local).parameters:
        cards = loader.load_local(available=card_image_manifest())
    else:
        cards = loader.load_local()
    for card in cards.cards():
        card.rulings.clear()
    try:
        rulings.load_online(cards)
    except Exception:
        logger.warning(
            "live rulings load failed, keeping krcg's baked snapshot", exc_info=True
        )
        for card in cards.cards():
            card.rulings.clear()  # drop any partial online load
        rulings.load_local(cards)
    return cards


def generate_data(path, cards, archive):
    """Generate the v5 reference JSON.

    All v4 data (vtes/twda/twd.htm/amaranth_ids) is a frozen static snapshot
    shipped as-is from `static/data/v4/`; it is never regenerated by the build.
    """
    standard_json(path, cards, archive)


def generate_art(
    path,
    cards,
    source="static/card",
    manifest_path=FRAME_MANIFEST_PATH,
    fixups_path="static/frame/art_fixups.json",
    *,
    only_stems=None,
) -> int:
    """Generate cropped `.webp` card art under `<path>/art/` matching `/card/` slugs.

    Reads `art_boxes_px` from `static/frame/manifest.json` as the single source
    of truth (`reference_scan_size`, `crypt`, `library`). Optional per-slug crop
    overrides in `art_fixups.json` use the same `reference_scan_size` pixel
    coordinate space and scale proportionally when a source scan differs.
    Relative symlinks in `static/card/` are replicated into `<path>/art/`.
    """
    print("generating cropped card art...")
    source = pathlib.Path(source)
    art_dir = pathlib.Path(path) / "art"
    art_dir.mkdir(parents=True, exist_ok=True)

    with open(manifest_path, encoding="utf-8") as fp:
        art_boxes = json.load(fp)["art_boxes_px"]
    reference_scan_size = tuple(art_boxes["reference_scan_size"])
    crypt_art_box = tuple(art_boxes["crypt"])
    library_art_box = tuple(art_boxes["library"])

    fixups = {}
    fixups_file = pathlib.Path(fixups_path)
    if fixups_file.is_file():
        with open(fixups_file, encoding="utf-8") as fp:
            fixups = json.load(fp)

    kind_by_file = {}
    for card in cards.cards():
        filename = card.url.replace("https://static.krcg.org/card/", "")
        kind = str(card.kind)
        kind_by_file[filename] = kind
        card_path = source / filename
        if card_path.is_symlink():
            real_name = os.path.basename(os.path.realpath(card_path))
            kind_by_file[real_name] = kind

    jobs = []
    for entry in os.scandir(source):
        if not entry.name.endswith(".jpg") or entry.is_symlink():
            continue
        kind = kind_by_file.get(entry.name)
        if not kind:
            continue
        stem = entry.name[:-4]
        if only_stems is not None and stem not in only_stems:
            continue
        jobs.append((pathlib.Path(entry.path), stem, kind))

    def _crop_one(job):
        src_path, stem, kind = job
        box = (
            tuple(fixups[stem])
            if stem in fixups
            else (crypt_art_box if kind == "Crypt" else library_art_box)
        )
        with Image.open(src_path) as im:
            rgb = im.convert("RGB")
            if rgb.size != reference_scan_size:
                sx = rgb.width / reference_scan_size[0]
                sy = rgb.height / reference_scan_size[1]
                box = (
                    round(box[0] * sx),
                    round(box[1] * sy),
                    round(box[2] * sx),
                    round(box[3] * sy),
                )
            rgb.crop(box).save(art_dir / f"{stem}.webp", format="WEBP", quality=82)
        return stem

    generated = set()
    max_workers = min(16, (os.cpu_count() or 4) * 2)
    with concurrent.futures.ThreadPoolExecutor(max_workers=max_workers) as pool:
        for stem in pool.map(_crop_one, jobs):
            generated.add(stem)

    for entry in os.scandir(source):
        if not entry.name.endswith(".jpg") or not entry.is_symlink():
            continue
        target = os.readlink(entry.path)
        if "/" in target or not target.endswith(".jpg"):
            continue
        resolved_stem = os.path.basename(os.path.realpath(entry.path))[:-4]
        if resolved_stem not in generated:
            continue
        link_path = art_dir / f"{entry.name[:-4]}.webp"
        if link_path.is_symlink() or link_path.exists():
            link_path.unlink()
        os.symlink(f"{target[:-4]}.webp", link_path)

    return len(generated)


def main():
    """Entrypoint for the krcg-gen tool."""
    args = parser.parse_args(sys.argv[1:])
    if args.minimal:
        print("setting up website files...")
        copy_tree(
            "static",
            args.folder,
            ignore=lambda folder, names: (
                names
                if folder == "static/card"
                else [n for n in names if n[-3:] == ".py"]
            ),
        )
        return
    if args.data:
        print("setting up data files...")
        copy_tree("static/data", args.folder / "data")
        print("loading card and TWDA data...")
        cards = load_cards()
        generate_data(args.folder, cards, load_twda(cards))
        return
    shutil.rmtree(args.folder, ignore_errors=True)
    static(args.folder)
    all_cards_images(args.folder)
    print("loading card and TWDA data...")
    cards = load_cards()
    generate_art(args.folder, cards)
    generate_data(args.folder, cards, load_twda(cards))
