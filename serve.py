#!/usr/bin/env python3
"""Local development server with Vercel-style clean URLs and custom 404."""

import http.server
import os
import sys
from urllib.parse import unquote


class CleanURLHandler(http.server.SimpleHTTPRequestHandler):
    """Serve extensionless HTML routes (/about -> about.html) and 404.html."""

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        raw_path, _, query = self.path.partition("?")
        clean_path = unquote(raw_path).rstrip("/") or "/"

        if clean_path != "/" and "." not in os.path.basename(clean_path):
            candidate = "." + clean_path + ".html"
            if os.path.isfile(candidate):
                self.path = clean_path + ".html" + (f"?{query}" if query else "")

        super().do_GET()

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
    server = http.server.ThreadingHTTPServer(("", port), CleanURLHandler)
    print(f"Serving Sameersoni at http://localhost:{port} (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
        server.server_close()


if __name__ == "__main__":
    main()
