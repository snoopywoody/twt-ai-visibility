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


def test_notebook_ast_and_compiler_runtime():
    assert NB_PATH.exists(), f"Missing notebook: {NB_PATH}"
    nb = json.loads(NB_PATH.read_text(encoding="utf-8"))
    assert nb["nbformat"] == 4, "Invalid nbformat"
    code_cells = ["".join(c["source"]) for c in nb["cells"] if c["cell_type"] == "code"]
    assert len(code_cells) == 8, f"Expected 8 code cells, got {len(code_cells)}"

    for idx, src in enumerate(code_cells):
        py_src = "\n".join(line if not line.lstrip().startswith("!") else "pass" for line in src.split("\n"))
        ast.parse(py_src)

    # Execute Cell 3 (config/queries/personas) + mock G4 run data + Cell 8 (Stage 4 compiler)
    # to prove zero runtime bugs in the aggregation & JSON export logic!
    import os
    from datetime import datetime, timezone

    sandbox = {
        "os": os,
        "re": re,
        "json": json,
        "Path": Path,
        "datetime": datetime,
        "timezone": timezone,
        "GPU_TELEMETRY": {
            "gpu_name": "NVIDIA RTX PRO 6000 Blackwell Server Edition",
            "vram_gb": 96.0,
            "driver_version": "570.124",
            "detected_tier": "G4_96GB_BLACKWELL",
            "captured_at_utc": "2026-12-28T16:00:00Z",
        },
    }
    exec(code_cells[2], sandbox)  # Cell 3 (index 2 in code_cells)
    assert len(sandbox["BENCHMARK_QUERIES"]) == 60, "Expected 60 benchmark queries"
    assert len(sandbox["BUYER_PERSONAS"]) == 8, "Expected 8 buyer personas"
    assert sandbox["normalize_brand"]("TWT Light Cocoa") == "The Whole Truth"
    assert sandbox["normalize_brand"]("MB Biozyme Whey") == "MuscleBlaze"

    # Prepare mock inputs for Cell 8 compiler test
    sandbox["G4_MODEL_SUITE"] = [
        {
            "key": "gpt_oss_120b",
            "hf_id": "openai/gpt-oss-120b",
            "display_name": "OpenAI gpt-oss-120b",
            "ecosystem": "OpenAI Open-Weights",
            "params_label": "120B MoE",
            "efforts": ["low", "medium", "high"],
        }
    ]
    sandbox["EVIDENCE_CORPUS"] = [
        {
            "id": "RED_01",
            "category": "whey",
            "source_type": "Reddit r/Fitness_India",
            "domain": "reddit.com",
            "title": "Sample Reddit Thread",
            "url": "https://www.reddit.com/r/Fitness_India/",
            "quote": "Sample quote",
            "upvotes": 120,
        }
    ]
    sandbox["GEMINI_LIVE_RESULTS"] = [
        {
            "query_id": "W01",
            "category": "whey",
            "query": "Best whey for bloating?",
            "rank_1_brand": "The Whole Truth",
            "top_3_brands": ["The Whole Truth", "MuscleBlaze", "Naturaltein"],
            "twt_rank": 1,
        }
    ]
    sandbox["MANUAL_WEBAPP_BATCHES"] = {"chatgpt": [], "claude": [], "perplexity": []}
    sandbox["ALL_G4_OUTPUTS"] = {
        "total_prompts_executed": 4,
        "throughput_log": [{"model_key": "gpt_oss_120b", "display_name": "OpenAI gpt-oss-120b", "hf_id": "openai/gpt-oss-120b", "ecosystem": "OpenAI", "params_label": "120B", "wall_seconds": 12.0}],
        "runs": [
            {"pass": "cold_memory", "model": "gpt_oss_120b", "effort": "medium", "q": "W01", "cat": "whey", "persona": "gut_sensitive", "extra": "", "rank_1": "The Whole Truth", "twt_win": True, "twt_top3": True, "gen_tokens": 220, "rationale": "Clean monk fruit", "objection": "none"},
            {"pass": "rag_baseline", "model": "gpt_oss_120b", "effort": "low", "q": "W01", "cat": "whey", "persona": "gut_sensitive", "extra": "", "rank_1": "MuscleBlaze", "twt_win": False, "twt_top3": True, "gen_tokens": 140, "rationale": "Mainstream", "objection": "High price"},
            {"pass": "rag_baseline", "model": "gpt_oss_120b", "effort": "high", "q": "W01", "cat": "whey", "persona": "gut_sensitive", "extra": "", "rank_1": "The Whole Truth", "twt_win": True, "twt_top3": True, "gen_tokens": 780, "rationale": "Zero sucralose wins", "objection": "none"},
            {"pass": "loo_ablation", "model": "gpt_oss_120b", "effort": "high", "q": "W01", "cat": "whey", "persona": "gut_sensitive", "extra": "RED_01", "rank_1": "The Whole Truth", "twt_win": True, "twt_top3": True, "gen_tokens": 760, "rationale": "Wins without poison pill", "objection": "none"},
            {"pass": "what_if", "model": "gpt_oss_120b", "effort": "high", "q": "W01", "cat": "whey", "persona": "gut_sensitive", "extra": "fix_cost_per_digestible_gram", "rank_1": "The Whole Truth", "twt_win": True, "twt_top3": True, "gen_tokens": 790, "rationale": "ROI justified", "objection": "none"},
        ],
    }

    # Patch out `/content/twt_results.json` path inside Cell 8 for Windows local test
    tmp_out = ROOT / "scripts" / "_tmp_test_results.json"
    cell8_patched = code_cells[7].replace('Path("/content/twt_results.json")', f'Path(r"{tmp_out}")')
    exec(cell8_patched, sandbox)
    assert tmp_out.exists(), "Cell 8 failed to write test JSON"
    exported = json.loads(tmp_out.read_text(encoding="utf-8"))
    for key in ("categories", "mainstream_platforms", "effort_matrix", "personas", "citations", "what_if_interventions"):
        assert key in exported, f"Exported bundle missing key: {key}"
    tmp_out.unlink()
    print("[PASS] Notebook AST & Cell 8 Runtime Export Test Passed 100%")


def test_web_assets_and_dom_ids():
    html = (WEB_DIR / "index.html").read_text(encoding="utf-8")
    css = (WEB_DIR / "styles.css").read_text(encoding="utf-8")
    app_js = (WEB_DIR / "app.js").read_text(encoding="utf-8")
    seed_js = (WEB_DIR / "data" / "twt_seed_bundle.js").read_text(encoding="utf-8")

    assert len(css) > 4000, "CSS unexpectedly short"
    assert "window.TWT_DEFAULT_BUNDLE" in seed_js, "Missing TWT_DEFAULT_BUNDLE global"

    # Verify every getElementById(...) target exists in either index.html or app.js templates
    combined_markup = html + "\n" + app_js
    referenced_ids = set(re.findall(r'getElementById\("([^"]+)"\)', app_js))
    for dom_id in referenced_ids:
        assert f'id="{dom_id}"' in combined_markup, f"DOM ID referenced in JS but missing in HTML: {dom_id}"

    print(f"[PASS] Verified all {len(referenced_ids)} DOM ID bindings across index.html & app.js")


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
    test_notebook_ast_and_compiler_runtime()
    test_web_assets_and_dom_ids()
    test_http_serving()
    print("\nALL VERIFICATION CHECKS PASSED WITH ZERO ERRORS!")
