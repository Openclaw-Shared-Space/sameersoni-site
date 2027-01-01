#!/usr/bin/env python3
"""Local development server with clean URLs, custom 404, and SSE hot reload."""

import http.server
import os
import sys
import time
from urllib.parse import unquote

WATCH_EXTS = (".html", ".css", ".js", ".svg", ".png")
RELOAD_SNIPPET = (
    b"<script>"
    b"(function(){"
    b"const es=new EventSource('/_reload');"
    b"es.onmessage=function(){location.reload();};"
    b"})();"
    b"</script>"
)


def get_latest_mtime():
    """Return the newest mtime among watched site files in the repo root."""
    latest = 0.0
    try:
        for entry in os.scandir("."):
            if entry.is_file() and entry.name.endswith(WATCH_EXTS):
                latest = max(latest, entry.stat().st_mtime)
    except OSError:
        pass
    return latest


class DevServer(http.server.ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True


class CleanURLHandler(http.server.SimpleHTTPRequestHandler):
    """Serve extensionless HTML routes, 404.html, and live-reload SSE."""

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def do_GET(self):
        raw_path, _, query = self.path.partition("?")
        clean_path = unquote(raw_path).rstrip("/") or "/"

        if clean_path == "/_reload":
            self._handle_reload_sse()
            return

        html_file = None
        if clean_path == "/":
            html_file = "index.html"
        elif "." not in os.path.basename(clean_path):
            candidate = clean_path.lstrip("/") + ".html"
            if os.path.isfile(candidate):
                html_file = candidate
        elif clean_path.endswith(".html"):
            candidate = clean_path.lstrip("/")
            if os.path.isfile(candidate):
                html_file = candidate

        if html_file is not None:
            self._serve_html_with_reload(html_file)
            return

        super().do_GET()

    def _serve_html_with_reload(self, filepath):
        with open(filepath, "rb") as f:
            body = f.read()

        # Bust aggressive mobile browser caches for local CSS/JS without touching repo files
        stamp = str(int(get_latest_mtime() * 1000)).encode("ascii")
        for asset in (b"/style.css", b"/theme.js", b"/contact.js"):
            body = body.replace(b'"' + asset + b'"', b'"' + asset + b"?v=" + stamp + b'"')

        if b"</body>" in body:
            body = body.replace(b"</body>", RELOAD_SNIPPET + b"</body>", 1)
        else:
            body += RELOAD_SNIPPET

        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _handle_reload_sse(self):
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Connection", "keep-alive")
        self.end_headers()

        last_mtime = get_latest_mtime()
        try:
            self.wfile.write(b"retry: 1000\n\n")
            self.wfile.flush()
            while True:
                time.sleep(0.4)
                current = get_latest_mtime()
                if current > last_mtime:
                    last_mtime = current
                    self.wfile.write(b"data: reload\n\n")
                    self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError, OSError):
            pass

    def log_message(self, format, *args):
        if args and "/_reload" in str(args[0]):
            return
        super().log_message(format, *args)

    def send_error(self, code, message=None, explain=None):
        if code == 404 and os.path.isfile("404.html"):
            with open("404.html", "rb") as f:
                body = f.read()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().send_error(code, message, explain)


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    server = DevServer(("", port), CleanURLHandler)
    print(f"Serving Sameer Soni (sameersoni.cv) at http://localhost:{port} with hot reload (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
        server.server_close()


if __name__ == "__main__":
    main()
