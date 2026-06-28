"""
server.py – Ultra-fast local server for Ketan Shaw's Portfolio
==============================================================
Uses Python's built-in HTTP server. Zero dependencies, instant startup.

Usage:
    python server.py

Then open: http://localhost:3000
Press Ctrl+C to stop.
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path

# ── Config ───────────────────────────────────────────────────────
PORT = 3000
HOST = "localhost"

# ── Change working dir to portfolio folder ───────────────────────
os.chdir(Path(__file__).parent)

# ── Custom handler – sets correct MIME types ─────────────────────
class PortfolioHandler(http.server.SimpleHTTPRequestHandler):

    # Correct MIME types for all assets
    extensions_map = {
        "":      "application/octet-stream",
        ".html": "text/html; charset=utf-8",
        ".css":  "text/css; charset=utf-8",
        ".js":   "application/javascript; charset=utf-8",
        ".json": "application/json",
        ".jpg":  "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png":  "image/png",
        ".svg":  "image/svg+xml",
        ".ico":  "image/x-icon",
        ".pdf":  "application/pdf",
        ".woff2":"font/woff2",
        ".woff": "font/woff",
        ".ttf":  "font/ttf",
    }

    def log_message(self, format, *args):
        # Clean minimal logging – no spam
        if "200" in str(args):
            path = args[0].split()[1] if args else ""
            if path in ("/", "/index.html"):
                print(f"  ✓  Serving portfolio at http://{HOST}:{PORT}")

    def end_headers(self):
        # Add cache headers for assets (speeds up repeat visits)
        if self.path.startswith("/assets/"):
            self.send_header("Cache-Control", "public, max-age=3600")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()


# ── Start server ─────────────────────────────────────────────────
def main():
    url = f"http://{HOST}:{PORT}"

    print()
    print("=" * 50)
    print("  Ketan Shaw – Portfolio  |  Local Server")
    print("=" * 50)
    print(f"  URL  : {url}")
    print(f"  Port : {PORT}")
    print()
    print("  Opening browser automatically...")
    print("  Press Ctrl+C to stop the server.")
    print("=" * 50)
    print()

    try:
        with socketserver.TCPServer((HOST, PORT), PortfolioHandler) as httpd:
            httpd.allow_reuse_address = True
            # Open browser after server starts
            webbrowser.open(url)
            httpd.serve_forever()

    except OSError as e:
        if "Address already in use" in str(e) or "10048" in str(e):
            print(f"  ⚠  Port {PORT} is busy. Trying port 3001...")
            try:
                with socketserver.TCPServer((HOST, 3001), PortfolioHandler) as httpd:
                    httpd.allow_reuse_address = True
                    webbrowser.open(f"http://{HOST}:3001")
                    httpd.serve_forever()
            except Exception as e2:
                print(f"  ✗  Could not start server: {e2}")
                sys.exit(1)
        else:
            print(f"  ✗  Error: {e}")
            sys.exit(1)

    except KeyboardInterrupt:
        print()
        print("  Server stopped. Goodbye!")
        sys.exit(0)


if __name__ == "__main__":
    main()
