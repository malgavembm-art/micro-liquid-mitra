#!/usr/bin/env python3
"""Local HTTP server for the Hindi Agro-Homeopathy app with safe phone photo listing."""

import http.server
import json
import mimetypes
import os
import urllib.parse
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
ALLOWED_EXTS = {".jpg", ".jpeg", ".png", ".webp"}
PHOTO_DIRS = [
    Path("/sdcard/DCIM/Camera"),
    Path("/sdcard/DCIM"),
    Path("/sdcard/Pictures/Screenshot"),
    Path("/sdcard/Pictures/Screenshots"),
    Path("/sdcard/Pictures"),
    Path("/sdcard/Download"),
]
ALLOWED_ROOT = os.path.realpath("/sdcard")


def list_recent_photos(limit=24):
    """Return newest image files from standard phone media directories."""
    seen = set()
    items = []
    for folder in PHOTO_DIRS:
        if not folder.is_dir():
            continue
        try:
            for entry in folder.iterdir():
                if not entry.is_file():
                    continue
                if entry.suffix.lower() not in ALLOWED_EXTS:
                    continue
                real = os.path.realpath(entry)
                if not real.startswith(ALLOWED_ROOT + os.sep) or real in seen:
                    continue
                seen.add(real)
                st = entry.stat()
                items.append({
                    "name": entry.name,
                    "folder": folder.name,
                    "path": real,
                    "mtime": st.st_mtime,
                })
        except OSError:
            continue
    items.sort(key=lambda x: x["mtime"], reverse=True)
    return items[:limit]


class AppHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def log_message(self, format, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()

    def _send_json(self, code, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/photos":
            self._send_json(200, {"photos": list_recent_photos()})
            return

        if parsed.path == "/api/photo":
            qs = urllib.parse.parse_qs(parsed.query)
            raw_path = (qs.get("path") or [""])[0]
            real = os.path.realpath(raw_path)
            ext = os.path.splitext(real)[1].lower()
            if not real.startswith(ALLOWED_ROOT + os.sep) or ext not in ALLOWED_EXTS or not os.path.isfile(real):
                self._send_json(404, {"error": "Photo not found"})
                return
            mime, _ = mimetypes.guess_type(real)
            try:
                with open(real, "rb") as fh:
                    data = fh.read()
                self.send_response(200)
                self.send_header("Content-Type", mime or "image/jpeg")
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                self.wfile.write(data)
            except OSError:
                self._send_json(500, {"error": "Could not read photo"})
            return

        super().do_GET()


if __name__ == "__main__":
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 8765), AppHandler)
    server.serve_forever()
