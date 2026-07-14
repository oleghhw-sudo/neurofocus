# Graph Report - /Users/olegkhukhashvili/Documents/NeuroFocus/mobile_app  (2026-04-12)

## Corpus Check
- Corpus is ~30,150 words - fits in a single context window. You may not need a graph.

## Summary
- 116 nodes · 75 edges · 52 communities detected
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Content & Reading Model|Content & Reading Model]]
- [[_COMMUNITY_Architecture Rules|Architecture Rules]]
- [[_COMMUNITY_Auth Repository|Auth Repository]]
- [[_COMMUNITY_Book Repository|Book Repository]]
- [[_COMMUNITY_App Icon Suite|App Icon Suite]]
- [[_COMMUNITY_Home Screen|Home Screen]]
- [[_COMMUNITY_Login Screen|Login Screen]]
- [[_COMMUNITY_External Link|External Link]]
- [[_COMMUNITY_Chapter Audio Hook|Chapter Audio Hook]]
- [[_COMMUNITY_Platform Storage|Platform Storage]]
- [[_COMMUNITY_Reader State|Reader State]]
- [[_COMMUNITY_Reader Screen|Reader Screen]]
- [[_COMMUNITY_Audio Sandbox|Audio Sandbox]]
- [[_COMMUNITY_Root Layout|Root Layout]]
- [[_COMMUNITY_Reset Script|Reset Script]]
- [[_COMMUNITY_Audio Sandbox Hook|Audio Sandbox Hook]]
- [[_COMMUNITY_Themed Text|Themed Text]]
- [[_COMMUNITY_Hello Wave|Hello Wave]]
- [[_COMMUNITY_Parallax Scroll|Parallax Scroll]]
- [[_COMMUNITY_Themed View|Themed View]]
- [[_COMMUNITY_Haptic Tab|Haptic Tab]]
- [[_COMMUNITY_Body Text|Body Text]]
- [[_COMMUNITY_Surface Card|Surface Card]]
- [[_COMMUNITY_Bottom Player Bar|Bottom Player Bar]]
- [[_COMMUNITY_Primary Button|Primary Button]]
- [[_COMMUNITY_Heading|Heading]]
- [[_COMMUNITY_Chip|Chip]]
- [[_COMMUNITY_Icon Symbol iOS|Icon Symbol iOS]]
- [[_COMMUNITY_Icon Symbol|Icon Symbol]]
- [[_COMMUNITY_Screen Component|Screen Component]]
- [[_COMMUNITY_Button|Button]]
- [[_COMMUNITY_Color Scheme Web|Color Scheme Web]]
- [[_COMMUNITY_Theme Color Hook|Theme Color Hook]]
- [[_COMMUNITY_React Logo Assets|React Logo Assets]]
- [[_COMMUNITY_Expo Env Types|Expo Env Types]]
- [[_COMMUNITY_Metro Config|Metro Config]]
- [[_COMMUNITY_ESLint Config|ESLint Config]]
- [[_COMMUNITY_Library Screen|Library Screen]]
- [[_COMMUNITY_Env Check|Env Check]]
- [[_COMMUNITY_Book Mocks|Book Mocks]]
- [[_COMMUNITY_Book Types|Book Types]]
- [[_COMMUNITY_Type Barrel|Type Barrel]]
- [[_COMMUNITY_Theme Constants|Theme Constants]]
- [[_COMMUNITY_Bottom Nav|Bottom Nav]]
- [[_COMMUNITY_Collapsible|Collapsible]]
- [[_COMMUNITY_Color Scheme Native|Color Scheme Native]]
- [[_COMMUNITY_Alias Test|Alias Test]]
- [[_COMMUNITY_Supabase Client|Supabase Client]]
- [[_COMMUNITY_Auth Slice|Auth Slice]]
- [[_COMMUNITY_UI Slice|UI Slice]]
- [[_COMMUNITY_Splash Icon|Splash Icon]]
- [[_COMMUNITY_Android Background|Android Background]]

## God Nodes (most connected - your core abstractions)
1. `NeuroFocus Mobile Rules (CLAUDE.md)` - 8 edges
2. `Expo / React Native Architecture` - 4 edges
3. `Content Workflow (Book Import)` - 4 edges
4. `Echoes of Perception (Book)` - 4 edges
5. `assembleBooks()` - 3 edges
6. `Supabase Backend for Content` - 3 edges
7. `Focused Attention (Reading Concept)` - 3 edges
8. `getBooks()` - 2 edges
9. `getBookById()` - 2 edges
10. `getNativeStorage()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `NeuroFocus Expo App` --semantically_similar_to--> `Expo / React Native Architecture`  [INFERRED] [semantically similar]
  README.md → CLAUDE.md
- `Supabase Backend for Content` --semantically_similar_to--> `Supabase Environment Config`  [INFERRED] [semantically similar]
  content/README.md → CLAUDE.md
- `App Icon (Blue Chevron/Arrow)` --semantically_similar_to--> `Favicon (Small Blue Chevron)`  [INFERRED] [semantically similar]
  assets/images/icon.png → assets/images/favicon.png
- `App Icon (Blue Chevron/Arrow)` --semantically_similar_to--> `Android Foreground Icon (Blue Chevron)`  [INFERRED] [semantically similar]
  assets/images/icon.png → assets/images/android-icon-foreground.png
- `React Logo` --semantically_similar_to--> `Partial React Logo (Cropped)`  [INFERRED] [semantically similar]
  assets/images/react-logo.png → assets/images/partial-react-logo.png

## Hyperedges (group relationships)
- **Content Authoring and Import Pipeline** — content_markdown_format, content_import_script, content_supabase_backend, echoes_book, content_mood_intensity [EXTRACTED 0.95]
- **App Branding Icon Suite** — icon_app, icon_favicon, icon_android_foreground, icon_android_background, icon_android_monochrome, icon_splash [INFERRED 0.90]
- **Architecture and Convention Decisions** — claude_expo_react_native, claude_nativewind, claude_zustand, claude_supabase_env, claude_parastoo_font, claude_typed_adapters [EXTRACTED 1.00]

## Communities

### Community 0 - "Content & Reading Model"
Cohesion: 0.21
Nodes (12): Supabase Environment Config, Deep Reading Practice, Focused Attention (Reading Concept), import-book.mjs Script, Book Markdown Format Spec, Mood and Intensity Paragraph Metadata, Content Workflow (Book Import), Supabase Backend for Content (+4 more)

### Community 1 - "Architecture Rules"
Cohesion: 0.31
Nodes (9): Expo / React Native Architecture, Graphify Knowledge Graph Integration, NativeWind Styling Rule, NeuroFocus Mobile Rules (CLAUDE.md), Parastoo Font Usage Rule, Sandbox Experiments Isolation Rule, Typed Adapters/Repositories Data Rule, Zustand Slices State Management (+1 more)

### Community 2 - "Auth Repository"
Cohesion: 0.4
Nodes (0): 

### Community 3 - "Book Repository"
Cohesion: 0.83
Nodes (3): assembleBooks(), getBookById(), getBooks()

### Community 4 - "App Icon Suite"
Cohesion: 0.5
Nodes (4): Android Foreground Icon (Blue Chevron), Android Monochrome Icon (Gray Chevron), App Icon (Blue Chevron/Arrow), Favicon (Small Blue Chevron)

### Community 5 - "Home Screen"
Cohesion: 0.67
Nodes (0): 

### Community 6 - "Login Screen"
Cohesion: 0.67
Nodes (0): 

### Community 7 - "External Link"
Cohesion: 0.67
Nodes (0): 

### Community 8 - "Chapter Audio Hook"
Cohesion: 0.67
Nodes (0): 

### Community 9 - "Platform Storage"
Cohesion: 1.0
Nodes (2): getNativeStorage(), getPlatformStorage()

### Community 10 - "Reader State"
Cohesion: 1.0
Nodes (2): getProgress(), selectProgress()

### Community 11 - "Reader Screen"
Cohesion: 1.0
Nodes (0): 

### Community 12 - "Audio Sandbox"
Cohesion: 1.0
Nodes (0): 

### Community 13 - "Root Layout"
Cohesion: 1.0
Nodes (0): 

### Community 14 - "Reset Script"
Cohesion: 1.0
Nodes (0): 

### Community 15 - "Audio Sandbox Hook"
Cohesion: 1.0
Nodes (0): 

### Community 16 - "Themed Text"
Cohesion: 1.0
Nodes (0): 

### Community 17 - "Hello Wave"
Cohesion: 1.0
Nodes (0): 

### Community 18 - "Parallax Scroll"
Cohesion: 1.0
Nodes (0): 

### Community 19 - "Themed View"
Cohesion: 1.0
Nodes (0): 

### Community 20 - "Haptic Tab"
Cohesion: 1.0
Nodes (0): 

### Community 21 - "Body Text"
Cohesion: 1.0
Nodes (0): 

### Community 22 - "Surface Card"
Cohesion: 1.0
Nodes (0): 

### Community 23 - "Bottom Player Bar"
Cohesion: 1.0
Nodes (0): 

### Community 24 - "Primary Button"
Cohesion: 1.0
Nodes (0): 

### Community 25 - "Heading"
Cohesion: 1.0
Nodes (0): 

### Community 26 - "Chip"
Cohesion: 1.0
Nodes (0): 

### Community 27 - "Icon Symbol iOS"
Cohesion: 1.0
Nodes (0): 

### Community 28 - "Icon Symbol"
Cohesion: 1.0
Nodes (0): 

### Community 29 - "Screen Component"
Cohesion: 1.0
Nodes (0): 

### Community 30 - "Button"
Cohesion: 1.0
Nodes (0): 

### Community 31 - "Color Scheme Web"
Cohesion: 1.0
Nodes (0): 

### Community 32 - "Theme Color Hook"
Cohesion: 1.0
Nodes (0): 

### Community 33 - "React Logo Assets"
Cohesion: 1.0
Nodes (2): Partial React Logo (Cropped), React Logo

### Community 34 - "Expo Env Types"
Cohesion: 1.0
Nodes (0): 

### Community 35 - "Metro Config"
Cohesion: 1.0
Nodes (0): 

### Community 36 - "ESLint Config"
Cohesion: 1.0
Nodes (0): 

### Community 37 - "Library Screen"
Cohesion: 1.0
Nodes (0): 

### Community 38 - "Env Check"
Cohesion: 1.0
Nodes (0): 

### Community 39 - "Book Mocks"
Cohesion: 1.0
Nodes (0): 

### Community 40 - "Book Types"
Cohesion: 1.0
Nodes (0): 

### Community 41 - "Type Barrel"
Cohesion: 1.0
Nodes (0): 

### Community 42 - "Theme Constants"
Cohesion: 1.0
Nodes (0): 

### Community 43 - "Bottom Nav"
Cohesion: 1.0
Nodes (0): 

### Community 44 - "Collapsible"
Cohesion: 1.0
Nodes (0): 

### Community 45 - "Color Scheme Native"
Cohesion: 1.0
Nodes (0): 

### Community 46 - "Alias Test"
Cohesion: 1.0
Nodes (0): 

### Community 47 - "Supabase Client"
Cohesion: 1.0
Nodes (0): 

### Community 48 - "Auth Slice"
Cohesion: 1.0
Nodes (0): 

### Community 49 - "UI Slice"
Cohesion: 1.0
Nodes (0): 

### Community 50 - "Splash Icon"
Cohesion: 1.0
Nodes (1): Splash Screen Icon (Concentric Circles Grid)

### Community 51 - "Android Background"
Cohesion: 1.0
Nodes (1): Android Background Icon (Geometric Blueprint)

## Knowledge Gaps
- **10 isolated node(s):** `NeuroFocus Expo App`, `Graphify Knowledge Graph Integration`, `Sandbox Experiments Isolation Rule`, `Mood and Intensity Paragraph Metadata`, `React Logo` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Reader Screen`** (2 nodes): `formatAudioTime()`, `reader.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Audio Sandbox`** (2 nodes): `formatTime()`, `audio-sandbox.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Root Layout`** (2 nodes): `RootLayout()`, `_layout.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Reset Script`** (2 nodes): `moveDirectories()`, `reset-project.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Audio Sandbox Hook`** (2 nodes): `useAudioSandbox()`, `useAudioSandbox.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Themed Text`** (2 nodes): `ThemedText()`, `themed-text.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Hello Wave`** (2 nodes): `HelloWave()`, `hello-wave.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Parallax Scroll`** (2 nodes): `ParallaxScrollView()`, `parallax-scroll-view.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Themed View`** (2 nodes): `ThemedView()`, `themed-view.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Haptic Tab`** (2 nodes): `HapticTab()`, `haptic-tab.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Body Text`** (2 nodes): `BodyText()`, `BodyText.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Surface Card`** (2 nodes): `SurfaceCard()`, `SurfaceCard.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Bottom Player Bar`** (2 nodes): `BottomPlayerBar()`, `BottomPlayerBar.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Primary Button`** (2 nodes): `PrimaryButton()`, `PrimaryButton.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Heading`** (2 nodes): `Heading()`, `Heading.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Chip`** (2 nodes): `Chip()`, `Chip.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Icon Symbol iOS`** (2 nodes): `IconSymbol()`, `icon-symbol.ios.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Icon Symbol`** (2 nodes): `IconSymbol()`, `icon-symbol.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Screen Component`** (2 nodes): `Screen()`, `Screen.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Button`** (2 nodes): `Button()`, `Button.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Color Scheme Web`** (2 nodes): `useColorScheme()`, `use-color-scheme.web.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Theme Color Hook`** (2 nodes): `useThemeColor()`, `use-theme-color.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `React Logo Assets`** (2 nodes): `Partial React Logo (Cropped)`, `React Logo`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Expo Env Types`** (1 nodes): `expo-env.d.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Metro Config`** (1 nodes): `metro.config.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `ESLint Config`** (1 nodes): `eslint.config.js`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Library Screen`** (1 nodes): `library.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Env Check`** (1 nodes): `env-check.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Book Mocks`** (1 nodes): `bookMock.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Book Types`** (1 nodes): `book.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Type Barrel`** (1 nodes): `index.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Theme Constants`** (1 nodes): `theme.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Bottom Nav`** (1 nodes): `BottomNav.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Collapsible`** (1 nodes): `collapsible.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Color Scheme Native`** (1 nodes): `use-color-scheme.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Alias Test`** (1 nodes): `aliasTest.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Supabase Client`** (1 nodes): `supabase.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Auth Slice`** (1 nodes): `authSlice.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `UI Slice`** (1 nodes): `uiSlice.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Splash Icon`** (1 nodes): `Splash Screen Icon (Concentric Circles Grid)`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Android Background`** (1 nodes): `Android Background Icon (Geometric Blueprint)`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `NeuroFocus Mobile Rules (CLAUDE.md)` connect `Architecture Rules` to `Content & Reading Model`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Expo / React Native Architecture` (e.g. with `Parastoo Font Usage Rule` and `NeuroFocus Expo App`) actually correct?**
  _`Expo / React Native Architecture` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `NeuroFocus Expo App`, `Graphify Knowledge Graph Integration`, `Sandbox Experiments Isolation Rule` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._