# NeuroFocus Mobile Rules

- Architecture: mobile-first Expo / React Native only.
- Active working root: mobile_app/.
- Repo root is one level above: NeuroFocus/.
- Do not modify sibling folders unless explicitly requested.
- Use NativeWind. Do not use StyleSheet.create unless explicitly allowed.
- Use path aliases with @/.
- Never hardcode JSON data inside screens or UI components.
- Mock data must come through typed adapters/repositories.
- Use Zustand slices. No monolithic store.ts.
- Sandbox code must live in src/experiments/ and include Sandbox in filename.
- Never import sandbox files into production screens.
- For env use only EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY.
- Never use service_role or secret keys in client code.

- Use Parastoo for display, headline, editorial emphasis, quotes, and large numeric highlights.
- Use a sans font for body text, labels, controls, chips, navigation, and metadata.
- Do not use Parastoo for dense body paragraphs or small UI labels.

## graphify

This project has a graphify knowledge graph at graphify-out/.

Rules:
- Before answering architecture or codebase questions, read graphify-out/GRAPH_REPORT.md for god nodes and community structure
- If graphify-out/wiki/index.md exists, navigate it instead of reading raw files
- After modifying code files in this session, run `python3 -c "from graphify.watch import _rebuild_code; from pathlib import Path; _rebuild_code(Path('.'))"` to keep the graph current
