import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

const betaRepositoryOnlyPatterns = [
  "CONTEXT.md",
  "docs/**",
  "incoming_docs/**",
  "beta/Funcs/archive/**",
  "beta/Funcs/**/*.contract.mjs",
  "beta/Funcs/generate-beta-release.mjs",
  "beta/Funcs/*Sequence*.html",
  "beta/Funcs/*Authoring Flow*.html",
  "beta/Funcs/*Impeccable.html",
  "beta/Funcs/*Redesign Skill.html",
  "beta/Funcs/*Comparison.html",
  "beta/Funcs/*Proof.html",
  "beta/Funcs/*Prototype.html",
  "beta/Funcs/Standalone*.html",
  "beta/Funcs/Call Stack Evaluator.html",
  "beta/Funcs/Diagram Vocabulary.html",
  "beta/Funcs/Ch1 Roadmap.html",
  "beta/Funcs/*Rationale.md",
  "beta/Funcs/lesson-kit/FLOW_AUTHORING.md",
  "beta/Funcs/flow-ch2-4-authoring.jsx",
  "beta/Funcs/tb-ch1-2-sequence.jsx",
  "beta/Funcs/tb-ch1-branching.jsx",
  "beta/Funcs/tb-ch1-v1-sequence.jsx",
  "beta/Funcs/tb-ch2-sequence-preframe.jsx",
  "beta/Funcs/tb-ch2-sequence.jsx",
  "beta/Funcs/tb-grammar-proof-sequence.jsx",
  "beta/Funcs/tb-subgoal-code-block-prototype.jsx",
  "beta/Funcs/lesson-kit/concept-lesson-kit-preframe.jsx",
  "beta/Funcs/lesson-kit/flow-impeccable.css",
  "beta/Funcs/lesson-kit/flow-lesson-template.jsx",
  "beta/Funcs/lesson-kit/flow-redesign-skill.css",
]

/**
 * Quartz 4.0 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Fundamentals of Computer Science",
    pageTitleSuffix: " | FunCS",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: "fundamentals-of-computer-science.github.io",
    ignorePatterns: ["private", "templates", ".obsidian", ...betaRepositoryOnlyPatterns],
    defaultDateType: "created",
    generateSocialImages: false,
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: false,
      typography: {
        // header: "Inter",
        // header: "Playfair Display",
        header: "Montserrat",
        // header: "Source Sans 3",
        // body: "Lora",
        // body: "Source Sans 3",
        body: "Newsreader",
        // body: "Merriweather",
        code: "Courier Prime",
      },
      colors: {
        lightMode: {
          light: "#faf8f8",
          lightgray: "#e5e5e5",
          gray: "#b8b8b8",
          darkgray: "#4e4e4e",
          dark: "#2b2b2b",
          secondary: "#284b63",
          tertiary: "#84a59d",
          highlight: "rgba(143, 159, 169, 0.15)",
          textHighlight: "#fff23688",
        },
        darkMode: {
          light: "#161618",
          lightgray: "#393639",
          gray: "#646464",
          darkgray: "#d4d4d4",
          dark: "#ebebec",
          secondary: "#7b97aa",
          tertiary: "#84a59d",
          highlight: "rgba(143, 159, 169, 0.15)",
          textHighlight: "#b3aa0288",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: true,
      }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      // Plugin.FolderPage(), // Disabled - using custom index.md files instead
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.NotFoundPage(),
      Plugin.OfflinePWA(),
    ],
  },
}

export default config
