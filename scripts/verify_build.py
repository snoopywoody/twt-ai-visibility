import ast
import http.server
import json
import re
import socketserver
import threading
import urllib.request
from pathlib import Path

ROOT = Path(r"C:\Users\Mitesh\.gemini\antigravity\scratch\twt-geo-intelligence")
NB_PATH = ROOT / "colab" / "TWT_GEO_G4_WindTunnel_OptionA.ipynb"
WEB_DIR = ROOT / "web"


def test_notebook_ast():
    assert NB_PATH.exists(), f"Missing notebook: {NB_PATH}"
    nb = json.loads(NB_PATH.read_text(encoding="utf-8"))
    assert nb["nbformat"] == 4, "Invalid nbformat"
    code_cells = ["".join(c["source"]) for c in nb["cells"] if c["cell_type"] == "code"]
    assert len(code_cells) >= 2, f"Expected >=2 code cells, got {len(code_cells)}"
    for src in code_cells:
        py_src = "\n".join(line if not line.lstrip().startswith("!") else "pass" for line in src.split("\n"))
        ast.parse(py_src)
    print(f"[PASS] Notebook AST Verified ({len(code_cells)} cells)")


def test_web_bundle_and_dom_ids():
    html = (WEB_DIR / "index.html").read_text(encoding="utf-8")
    css = (WEB_DIR / "styles.css").read_text(encoding="utf-8")
    app_js = (WEB_DIR / "app.js").read_text(encoding="utf-8")
    seed_js = (WEB_DIR / "data" / "twt_seed_bundle.js").read_text(encoding="utf-8")

    assert len(css) > 4000, "CSS unexpectedly short"
    assert "window.TWT_DEFAULT_BUNDLE" in seed_js, "Missing TWT_DEFAULT_BUNDLE global"
    assert '"LIVE_COLAB_G4_RUN"' in seed_js, "Expected LIVE_COLAB_G4_RUN mode active"
    assert '"BrandName"' not in seed_js and '"1 concise sentence"' not in seed_js, "Uncleaned truncation artifact found"
    assert "benchmark_ready_for_live_paste" not in seed_js, "Placeholder status found in seed bundle"
    assert '"id": "perplexity"' not in seed_js and "Perplexity" not in app_js, "Unaudited Perplexity placeholder found"
    assert "21,840" not in app_js and "21,840" not in seed_js, "Stale simulation count found"
    for qnum in range(1, 21):
        assert f'"id": "W{qnum:02d}"' in seed_js, f"Missing query W{qnum:02d} in query_explorer"
    for qnum in range(1, 11):
        assert f'"id": "B{qnum:02d}"' in seed_js, f"Missing query B{qnum:02d} in query_explorer"

    combined_markup = html + "\n" + app_js
    referenced_ids = set(re.findall(r'getElementById\("([^"]+)"\)', app_js))
    for dom_id in referenced_ids:
        assert f'id="{dom_id}"' in combined_markup, f"DOM ID referenced in JS but missing in HTML: {dom_id}"

    print(f"[PASS] Verified live L4 bundle & all {len(referenced_ids)} DOM ID bindings")


def test_http_serving():
    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(WEB_DIR), **kwargs)

        def log_message(self, format, *args):
            pass

    with socketserver.TCPServer(("127.0.0.1", 0), QuietHandler) as httpd:
        port = httpd.server_address[1]
        t = threading.Thread(target=httpd.serve_forever, daemon=True)
        t.start()
        for route in ("/index.html", "/styles.css", "/data/twt_seed_bundle.js", "/app.js"):
            with urllib.request.urlopen(f"http://127.0.0.1:{port}{route}", timeout=5) as resp:
                body = resp.read()
                assert resp.status == 200 and len(body) > 500, f"Failed serving {route}"
        httpd.shutdown()
    print("[PASS] Local HTTP 200 Asset Serving Verified 100%")


if __name__ == "__main__":
    test_notebook_ast()
    test_web_bundle_and_dom_ids()
    test_http_serving()
    print("\nALL VERIFICATION CHECKS PASSED WITH ZERO ERRORS!")
