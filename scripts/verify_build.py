import ast
import http.server
import json
import re
import socketserver
import threading
import urllib.request
from pathlib import Path

ROOT = Path(r"C:\Users\Mitesh\.gemini\antigravity\scratch\twt-geo-intelligence")
NB_MAIN = ROOT / "colab" / "TWT_GEO_G4_WindTunnel_OptionA.ipynb"
NB_AB = ROOT / "colab" / "TWT_Before_After_AB_Counterfactual.ipynb"
NB_DEEP = ROOT / "colab" / "TWT_Deep_Insights_GPU_Suite.ipynb"
NB_LLAMA = ROOT / "colab" / "TWT_Meta_Llama_Benchmark.ipynb"
NB_COMP = ROOT / "colab" / "TWT_Open_Models_Completion.ipynb"
DRIFT_SCRIPT = ROOT / "scripts" / "run_weekly_drift.py"
WORKFLOW_YML = ROOT / ".github" / "workflows" / "weekly_gemini_drift.yml"
WEB_DIR = ROOT / "web"


def test_notebooks_and_scripts_ast():
    for nb_path in (NB_MAIN, NB_AB, NB_DEEP, NB_LLAMA, NB_COMP):
        assert nb_path.exists(), f"Missing notebook: {nb_path}"
        nb = json.loads(nb_path.read_text(encoding="utf-8"))
        assert nb["nbformat"] == 4, f"Invalid nbformat in {nb_path.name}"
        code_cells = ["".join(c["source"]) for c in nb["cells"] if c["cell_type"] == "code"]
        assert len(code_cells) >= 2, f"Expected >=2 code cells in {nb_path.name}"
        for src in code_cells:
            py_src = "\n".join(line if not line.lstrip().startswith("!") else "pass" for line in src.split("\n"))
            ast.parse(py_src)
        print(f"[PASS] Notebook AST verified: {nb_path.name} ({len(code_cells)} code cells)")

    assert DRIFT_SCRIPT.exists(), "Missing run_weekly_drift.py"
    ast.parse(DRIFT_SCRIPT.read_text(encoding="utf-8"))
    assert WORKFLOW_YML.exists(), "Missing weekly_gemini_drift.yml"
    print("[PASS] Weekly drift runner AST & GitHub Actions workflow verified")


def test_web_bundle_and_no_em_dashes():
    html = (WEB_DIR / "index.html").read_text(encoding="utf-8")
    css = (WEB_DIR / "styles.css").read_text(encoding="utf-8")
    app_js = (WEB_DIR / "app.js").read_text(encoding="utf-8")
    seed_js = (WEB_DIR / "data" / "twt_seed_bundle.js").read_text(encoding="utf-8")
    drift_js = (WEB_DIR / "data" / "twt_weekly_drift.js").read_text(encoding="utf-8")
    deep_js = (WEB_DIR / "data" / "twt_deep_insights.js").read_text(encoding="utf-8")
    readme = (ROOT / "README.md").read_text(encoding="utf-8")

    assert len(css) > 3000, "CSS unexpectedly short"
    assert "window.TWT_DATA" in seed_js, "Missing window.TWT_DATA"
    assert "window.TWT_DRIFT" in drift_js, "Missing window.TWT_DRIFT"
    assert "window.TWT_DEEP" in deep_js, "Missing window.TWT_DEEP"

    for fname, content in [
        ("web/index.html", html),
        ("web/styles.css", css),
        ("web/app.js", app_js),
        ("web/data/twt_seed_bundle.js", seed_js),
        ("web/data/twt_weekly_drift.js", drift_js),
        ("web/data/twt_deep_insights.js", deep_js),
        ("README.md", readme),
    ]:
        assert "\u2014" not in content, f"Em dash found in {fname}"
        assert "&mdash;" not in content, f"&mdash; entity found in {fname}"
        assert "\u2013" not in content, f"En dash found in {fname}"
        assert "&ndash;" not in content, f"&ndash; entity found in {fname}"

    parsed = json.loads(seed_js.split("window.TWT_DATA = ", 1)[1].rstrip(";\n"))
    assert len(parsed["questions"]) == 30, "Expected 30 questions"
    assert len(parsed["l4"]["models"]) == 5, "Expected 5 open-weights model configs across all 4 families"
    assert any("Llama 4 Scout" in m["name"] for m in parsed["l4"]["models"]), "Missing Meta Llama 4 Scout 109B in l4.models"
    assert len(parsed["l4"]["personas"]) == 8, "Expected 8 Colab L4 personas"
    assert sum(1 for q in parsed["questions"] if len(q.get("open_models", [])) == 4) == 6, "Expected 4 open-model families on all 6 showcase queries"
    assert len(parsed["sandbox_scenarios"]) == 5, "Expected 5 live sandbox scenarios"
    assert parsed.get("ab_counterfactuals") and "A100-SXM4-80GB" in parsed["ab_counterfactuals"]["gpu_name"], "Missing A100 A/B counterfactuals"
    assert len(parsed["ab_counterfactuals"]["experiments"]) == 5, "Expected 5 A100 A/B experiments"

    deep_parsed = json.loads(deep_js.split("window.TWT_DEEP = ", 1)[1].rstrip(";\n"))
    assert len(deep_parsed["pack_vision"]["matchups"]) == 6, "Expected 6 multimodal pack vision matchups"
    assert len(deep_parsed["forensics"]["cases"]) == 8, "Expected 8 forensic cases"
    assert len(deep_parsed["tipping"]["whey_curve"]) == 10, "Expected 10 whey price steps"
    assert len(deep_parsed["tipping"]["bar_curve"]) == 9, "Expected 9 bar calorie steps"
    assert len(deep_parsed["pushback"]["dialogues"]) == 40, "Expected 40 3-turn pushback dialogues across 5 models"
    for m in deep_parsed["pack_vision"]["matchups"]:
        for rel in (m["twt_img"], m["rival_img"]):
            clean_rel = rel.lstrip("./")
            assert (WEB_DIR / clean_rel).exists(), f"Missing web pack image: {clean_rel}"
            assert (ROOT / "docs" / clean_rel).exists(), f"Missing docs pack image: {clean_rel}"

    combined_markup = html + "\n" + app_js
    referenced_ids = set(re.findall(r'getElementById\("([^"]+)"\)', app_js))
    for dom_id in referenced_ids:
        assert f'id="{dom_id}"' in combined_markup, f"DOM ID referenced in JS but missing in HTML: {dom_id}"

    print(f"[PASS] Zero em/en dashes, 30 queries, 8 personas, 6 open-model sets, 5 sandbox cases & {len(referenced_ids)} DOM IDs verified")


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
        for route in ("/index.html", "/styles.css", "/data/twt_seed_bundle.js", "/data/twt_weekly_drift.js", "/data/twt_deep_insights.js", "/app.js"):
            with urllib.request.urlopen(f"http://127.0.0.1:{port}{route}", timeout=5) as resp:
                body = resp.read()
                assert resp.status == 200 and len(body) > 400, f"Failed serving {route}"
        httpd.shutdown()
    print("[PASS] Local HTTP 200 serving verified across all 5 web assets")


if __name__ == "__main__":
    test_notebooks_and_scripts_ast()
    test_web_bundle_and_no_em_dashes()
    test_http_serving()
    print("\nALL VERIFICATION CHECKS PASSED!")
