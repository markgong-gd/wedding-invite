#!/usr/bin/env python3
"""
根据 src/data.json 里的经纬度生成静态地图 public/map.png。

用法：python3 tools/make-map.py [纬度] [经度] [缩放级别]

原理：用 OpenStreetMap 的公开瓦片服务拉 3x2 张瓦片拼成一张 768x512 的图，
再在中心画一个粉色定位标记。不依赖任何地图 SDK / API key，微信里肯定能显示。

注意：OSM 瓦片有使用政策，个人请帖这种量级完全没问题；
如果流量很大（几万次），建议换成高德/腾讯官方静态图并配 key。
"""

import io
import json
import math
import os
import sys
import urllib.request

from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "src", "data.json")
OUT = os.path.join(ROOT, "public", "map.png")

TILE_SIZE = 256
COLS, ROWS = 3, 2
PIN = (232, 140, 166)


def deg2num(lat, lon, zoom):
    n = 2 ** zoom
    x = (lon + 180) / 360 * n
    y = (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n
    return x, y


def fetch_tile(zoom, x, y):
    url = f"https://tile.openstreetmap.org/{zoom}/{x}/{y}.png"
    req = urllib.request.Request(url, headers={"User-Agent": "wedding-invite-map/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return Image.open(io.BytesIO(r.read())).convert("RGB")


def main():
    lat = lon = None
    zoom = 16

    if len(sys.argv) >= 3:
        lat, lon = float(sys.argv[1]), float(sys.argv[2])
        if len(sys.argv) >= 4:
            zoom = int(sys.argv[3])
    else:
        with open(DATA, encoding="utf-8") as f:
            info = json.load(f)["mapInfo"]
        lat, lon = info["lat"], info["lon"]

    x, y = deg2num(lat, lon, zoom)
    x0, y0 = int(x) - COLS // 2, int(y) - ROWS // 2

    canvas = Image.new("RGB", (COLS * TILE_SIZE, ROWS * TILE_SIZE))
    for r in range(ROWS):
        for c in range(COLS):
            canvas.paste(fetch_tile(zoom, x0 + c, y0 + r), (c * TILE_SIZE, r * TILE_SIZE))

    px = (x - x0) * TILE_SIZE
    py = (y - y0) * TILE_SIZE
    d = ImageDraw.Draw(canvas)
    d.ellipse([px - 13, py - 32, px + 13, py - 6], fill=PIN)
    d.polygon([(px - 9, py - 11), (px + 9, py - 11), (px, py + 4)], fill=PIN)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    canvas.save(OUT)
    print(f"✅ {OUT}  ({canvas.size[0]}x{canvas.size[1]})  lat={lat} lon={lon} zoom={zoom}")


if __name__ == "__main__":
    main()
