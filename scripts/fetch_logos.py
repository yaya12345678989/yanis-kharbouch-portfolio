#!/usr/bin/env python3
"""Fetch official corporate SVG/PNG logos for Yanis's portfolio from Wikimedia Commons & official brand sources."""
import json
from pathlib import Path
import requests

OUT = Path(__file__).resolve().parents[1] / "public" / "logos"
OUT.mkdir(parents=True, exist_ok=True)

HEADERS = {"User-Agent": "YanisKharbouchPortfolio/1.0 (https://github.com/yaya12345678989)"}


def fetch_wikimedia_file(title, dest_name, wiki_api="https://commons.wikimedia.org/w/api.php"):
    params = {
        "action": "query",
        "titles": title,
        "prop": "imageinfo",
        "iiprop": "url|mime",
        "format": "json",
    }
    r = requests.get(wiki_api, params=params, headers=HEADERS, timeout=15)
    r.raise_for_status()
    pages = r.json()["query"]["pages"]
    for _, p in pages.items():
        if "imageinfo" in p:
            url = p["imageinfo"][0]["url"]
            data = requests.get(url, headers=HEADERS, timeout=15)
            data.raise_for_status()
            ext = Path(url.split("?")[0]).suffix or ".svg"
            path = OUT / f"{dest_name}{ext}"
            path.write_bytes(data.content)
            print(f"[OK] {dest_name} <- {url} ({len(data.content)} bytes)")
            return str(path)
    print(f"[MISS] {dest_name} ({title})")
    return None


def fetch_direct(url, dest_name):
    try:
        r = requests.get(url, headers=HEADERS, timeout=15)
        r.raise_for_status()
        ct = r.headers.get("content-type", "")
        if "svg" in ct or url.endswith(".svg"):
            ext = ".svg"
        elif "png" in ct or url.endswith(".png"):
            ext = ".png"
        elif "webp" in ct:
            ext = ".webp"
        else:
            ext = ".ico"
        path = OUT / f"{dest_name}{ext}"
        path.write_bytes(r.content)
        print(f"[OK] {dest_name} <- {url} ({len(r.content)} bytes, {ct})")
        return str(path)
    except Exception as exc:
        print(f"[ERR] {dest_name} <- {url}: {exc}")
        return None


def main():
    # 1. BNP Paribas official SVG (square/emblem & full wordmark)
    fetch_wikimedia_file("File:BNP_Paribas_Logo_2009.svg", "bnp_square")
    fetch_wikimedia_file("File:Logo_BNP_Paribas_2016.svg", "bnp_full")
    fetch_wikimedia_file("File:BNP_Paribas.svg", "bnp_alt")

    # 2. Groupe BPCE official SVG (French Wikipedia)
    fetch_wikimedia_file("Fichier:Groupe_BPCE_(logo).svg", "bpce_fr", "https://fr.wikipedia.org/w/api.php")
    fetch_wikimedia_file("File:BPCE_logo.svg", "bpce_commons")
    fetch_wikimedia_file("File:Logo_Groupe_BPCE.svg", "bpce_commons2")

    # 3. ECE Paris / Omnes Education
    fetch_wikimedia_file("Fichier:Logo_ECE_Paris.svg", "ece_fr", "https://fr.wikipedia.org/w/api.php")
    fetch_wikimedia_file("File:Logo_ECE_Paris.png", "ece_commons")
    fetch_wikimedia_file("File:Logo_Omnes_Éducation.svg", "omnes")
    fetch_direct("https://www.ece.fr/wp-content/uploads/sites/2/2023/02/ECE_LOGO_2021_web.png", "ece_web")

    # 4. QRT (Qube Research & Technologies)
    fetch_direct("https://www.qube-rt.com/assets/images/logo.svg", "qrt_web")
    fetch_direct("https://www.qube-rt.com/favicon.svg", "qrt_fav")
    fetch_direct("https://www.qube-rt.com/favicon.ico", "qrt_ico")


if __name__ == "__main__":
    main()
