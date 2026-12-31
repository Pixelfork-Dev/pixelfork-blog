/**
 * January 2027 (PIX-160): what the posts of September said about Pixelfork and is no longer true (credits, plans, Mechanics,
 * custom domains, a 3D model generator), links to pages that don't exist, and two or three links from each post to our
 * own pages. Facts: pixelfork.ai/docs and pixelfork.ai/pricing. No price and no plan's credits stand in a post: they change.
 *
 * Applied by scripts/correct-posts.mts. The texts are what stands in the live posts, so don't tidy them up here.
 */
import type { Correction } from "../../scripts/lib/corrections.mts";

const site = (path: string, text: string) => `<a href="https://pixelfork.ai/${path}">${text}</a>`;
const post = (slug: string, text: string) => `<a href="/posts/${slug}">${text}</a>`;
const next = (sentence: string) => `<p><strong>Next:</strong> ${sentence}</p>`;
/** the same words with another address behind them */
const relink = (from: string, to: string, text: string, newText = text): [string, string] => [
  `<a href="${from}">${text}</a>`,
  `<a href="${to}">${newText}</a>`,
];

export const corrections: Correction[] = [
  {
    slug: "pixelfork-faq",
    html: [
      [
        "<p>We offer three flexible plans to fit your workflow: <strong>Free</strong>, <strong>Lite</strong>, and <strong>Pro</strong>.</p>",
        `<p>Planning a game and seeing its picture is free. To build it, try a week with one small payment that ends by itself, or pick a monthly plan: <strong>Lite</strong>, <strong>Pro</strong> or <strong>Max</strong>. The ${site("pricing", "pricing page")} has today's prices and credits.</p>`,
      ],
      ["<strong>Free ($0/month)</strong>", "<strong>Free</strong>"],
      [
        "<li><p>5 monthly credits</p></li><li><p>Up to 2 active projects</p></li><li><p>10 image generations</p></li><li><p>Direct Web Publish Link</p></li>",
        "<li><p>Two game plans a month, each with a picture of your game</p></li><li><p>Publish with a web link</p></li><li><p>An APK for your Android phone</p></li><li><p>Mechanics: change speed, prices and colors with sliders</p></li>",
      ],
      [
        "<strong>Lite ($15/month — Save $36/year with yearly billing)</strong></h4><p>Designed for creators ready to build, customize, and export:</p>",
        "<strong>Lite</strong></h4><p>For making games for fun:</p>",
      ],
      [
        "<li><p>50 monthly credits</p></li><li><p>Unlimited projects</p></li><li><p>50 image generations</p></li><li><p>Full access to Code Editor and Mechanics Editor</p></li><li><p>Publish directly to your custom domain</p></li><li><p>Export native mobile packages as APK, AAB, or Android Studio projects</p></li>",
        "<li><p>Credits every month, enough for 1 game and some changes</p></li><li><p>The code editor and private games</p></li><li><p>The whole project as a ZIP, for example for your own website</p></li>",
      ],
      [
        "<strong>Pro ($25/month — Save $48/year with yearly billing)</strong></h4><p>Our full-featured plan for power users and teams:</p>",
        "<strong>Pro</strong></h4><p>For putting your game on Google Play:</p>",
      ],
      [
        "<li><p>100 credits</p></li><li><p>20 Free Monthly Credits</p></li><li><p>Unlimited images generation</p></li><li><p>Discord Support</p></li></ul>",
        "<li><p>More credits, enough for around 4 games a month</p></li><li><p>AAB for Google Play, and the Android Studio project</p></li><li><p>No Pixelfork branding in your game</p></li><li><p>Every version of your game stays open</p></li></ul><h4><strong>Max</strong></h4><p>For making a lot of games:</p><ul><li><p>Everything in Pro, plus:</p></li><li><p>The most credits, enough for around 15 games a month</p></li><li><p>The strongest AI models and the highest effort</p></li><li><p>Your builds start first</p></li></ul>",
      ],
      [
        "<p>Credits are spent based on the actions you take within Pixelfork:</p>",
        "<p>Credits pay for the AI's work. You pay for what was really used, and what was set aside but not needed comes back:</p>",
      ],
      [
        "<p>Initial Game Generation: Costs 2 credits to generate your first version.</p>",
        "<p>Building a game: it depends on the model, the effort and your idea. With its changes, a game usually takes 700 to 1,000 credits, and a big one more.</p>",
      ],
      [
        "<p>New Game Versions: You spend 1 credit each time Pixelfork generates an updated version of your game.</p>",
        "<p>Changes by chat: a small change uses far less than a new game. The dollar signs beside the model show the size before you start.</p>",
      ],
      ["<p>Image Generation: Costs 1 credit per generation.</p>", "<p>Pictures: making a picture uses credits too.</p>"],
      [
        "<p>Code Editor: Free (0 credits). Using and editing your code directly does not consume any credits.</p>",
        "<p>Free, always: playing, publishing, exporting, Mechanics, saving your own code and going back to an older version.</p>",
      ],
      [
        "<p>If you run out of credits, you can purchase additional credits at any time without upgrading your tier.</p>",
        "<p>On Lite, Pro and Max you can buy extra credits at any time, without a bigger plan.</p>",
      ],
    ],
    end: next(`compare the plans on the ${site("pricing", "pricing page")}, or read ${site("docs/credits", "how credits work")} in the Docs.`),
  },
  {
    slug: "pixelfork-beginner-guide",
    html: [
      [
        "<p>Start by heading over to the chat prompt—<strong>Ask Pixelfork</strong>—and type whatever game idea pops into your head.</p>",
        "<p>Start by opening <strong>Create</strong> and type whatever game idea pops into your head.</p>",
      ],
      [
        "Choose either <strong>Phone/Tablet</strong> (mobile) or <strong>Desktop/Web</strong> (desktop browser).",
        "Choose either <strong>Mobile</strong> or <strong>Desktop</strong>. For a phone game, also choose how the phone is held.",
      ],
      ["<p>Once configured, click <strong>Generate</strong>.</p>", "<p>Once that is set, send your idea.</p>"],
      ["Step 2: Fine-Tune Your Game Plan with Free Adjustments</h2>", "Step 2: Answer a Few Questions and See a Picture</h2>"],
      [
        "<p>Next, you will see a screen that says <strong>Planning your game</strong>, where the AI puts together an initial game design and technical outline. From here, you can choose either <strong>Approve</strong> or <strong>Adjust</strong>.</p>",
        "<p>Next, Pixelfork asks you a few questions about your game. Tap an answer, write your own, or tap <strong>You decide</strong>. After about a minute you see a picture of how your game will look. Nothing is built yet.</p>",
      ],
      [
        '<p>The key takeaway here is to <strong>use "Adjust" as many times as you like until you are completely satisfied</strong>:</p>',
        "<p>Look at the picture before you go on:</p>",
      ],
      [
        "<p>Creating the initial plan and iterating with Adjust <strong>consumes zero credits</strong>.</p>",
        "<p>On Free, planning <strong>costs nothing</strong>: you have two plans a month. On a paid plan it uses credits.</p>",
      ],
      [
        '<p>While the plan defaults to English, you can tell the AI in the Adjust prompt to reply in your native language (e.g., "Please output the plan in Japanese") so you can review it comfortably.</p>',
        "<p>You can write your idea and your answers in any language.</p>",
      ],
      [
        "Refine the concept with specific details—if you are making a racing game, for instance, you might request:",
        "If the picture is far off, start again from your idea and say more about what you want to see. Smaller wishes can wait for the chat. For a racing game, for instance, you might request:",
      ],
      [
        "<p>Once the blueprint looks solid, click <strong>Approve</strong>. A cutting-edge LLM (as of September 15, 2026, OpenAI's Astro is powering this) will generate the complete game code.</p>",
        "<p>If the picture is close, click <strong>Build this game</strong>. On Free, building starts with one small payment for a trial week, or with a plan.</p>",
      ],
      [
        "Generating your initial game uses <strong>2 credits</strong>. Once completed, your playable build spins up right inside the preview panel on the right.",
        "The first version takes about 6 to 20 minutes, or up to 40 at Max effort. When it is ready, it opens in the preview.",
      ],
      ['"https://www.pixelfork.ai/docs/understanding-credits"', '"https://pixelfork.ai/docs/credits"'],
      [
        "Take your time brainstorming in the free AI chat until you know exactly where to take the build next.",
        "Take your time and play it before you decide where to take the build next.",
      ],
      [
        "(each updated game version costs <strong>1 credit</strong>)",
        "(the dollar signs beside the model show how big a change is before you send it)",
      ],
      ['"https://www.pixelfork.ai/blog/posts/pixelfork-faq"', '"https://pixelfork.ai/blog/posts/pixelfork-faq"'],
    ],
    end: next(`follow ${site("docs/your-first-game", "your first game")} step by step in the Docs, or pick one of our ${site("game-ideas", "112 game ideas")}.`),
  },
  {
    slug: "pixelfork-game-development-guide",
    html: [
      ["you can spin up a fully functioning browser game in seconds,", "you can spin up a fully functioning browser game in minutes,"],
      ['"https://www.pixelfork.ai/docs/understanding-credits#credit-limits-by-plan"', '"https://pixelfork.ai/docs/credits"'],
      [
        "brainstorm first inside the AI chat interface. General conversational prompts do not consume generation credits.",
        "brainstorm first in the chat: switch it from <strong>Build</strong> to <strong>Plan</strong>. Plan only talks, and nothing in your game changes.",
      ],
      ["<p>Use this free space to outline logic,", "<p>Use it to outline logic,"],
      ['"https://www.pixelfork.ai/blog/posts/pixelfork-faq"', '"https://pixelfork.ai/blog/posts/pixelfork-faq"'],
    ],
    end: next(`see how ${site("vibe-coding-games", "vibe coding a game")} works, or ${site("how-to-make-an-android-game-with-ai", "make an Android game with AI")} from start to finish.`),
  },
  {
    slug: "tune-game-feel-mechanics-editor",
    fields: { excerpt: ["message costs a credit.", "message uses credits."] },
    html: [
      ["Each message is a credit, and <strong>", "Each message uses credits, and <strong>"],
      [
        "In Pixelfork, the first generation of a project costs 2 credits and every chat change costs 1. Numeric polish",
        "In Pixelfork, every change by chat uses credits, a small one far fewer than a new game. Numeric polish",
      ],
      [
        '<img src="https://n7cbikzoybcjsmkv.public.blob.vercel-storage.com/blog/2026-09/tune-game-feel-mechanics-editor-cost-b1e5fd9e.webp" alt="Comparison of what consumes AI credits and what does not in Pixelfork" width="1600" height="900">',
        "<table><thead><tr><th>Action</th><th>Credits</th></tr></thead><tbody><tr><td>Building a new game</td><td>Yes</td></tr><tr><td>A change by chat</td><td>Yes, a small one far fewer</td></tr><tr><td>Playing your game in the preview</td><td>None</td></tr><tr><td>Changing values in Mechanics</td><td>None</td></tr><tr><td>Saving your own code</td><td>None</td></tr><tr><td>Going back to an older version</td><td>None</td></tr><tr><td>Publishing and exporting</td><td>None</td></tr></tbody></table>",
      ],
      [
        "It's a panel in the editor — the gear icon — that exposes the tunable values of your current game as plain editable fields. Change a value, click <strong>Apply to Code</strong>, and the preview updates immediately. It bypasses the AI entirely, so there's no generation wait and no credit spend. Per the credits documentation it's a <strong>Pro plan</strong> feature.",
        "It's a panel beside your game, behind the button with the sliders next to Export. It shows the values of your current game as sliders, switches and colors. Change one and the game changes at once, while you play. <strong>Save as version</strong> keeps your changes. It bypasses the AI entirely, so there's no generation wait and no credit spend. It's on <strong>every plan</strong>, Free included.",
      ],
      ["That's one credit spent once, and every adjustment after it is free.", "You pay for that change once, and every adjustment after it is free."],
      [
        "The Mechanics Editor is documented as a Pro feature. Free (5 credits a month) and Lite (50 credits, $15) can still generate and iterate through chat, but the no-credit tuning loop described here is part of Pro (100 + 20 credits, $25). Check <a href=\"https://docs.pixelfork.ai/docs/understanding-credits\">the credits documentation</a> for the current plan details before you decide.",
        `Mechanics is on every plan, Free included, and never uses credits. The code editor comes with the paid plans and the trial week. ${site("docs/plans", "Plans")} in the Docs has what each plan gives you today.`,
      ],
      [
        "The credits documentation lists the Mechanics Editor as Pro only. On Free or Lite you can still iterate through chat, where each change costs a credit.",
        "Yes. It's on every plan, and changing values never uses credits.",
      ],
      ["hit the gear icon, and tune the feel", "open Mechanics, and tune the feel"],
    ],
    end: next(`read about ${site("docs/mechanics", "Mechanics")} in the Docs, or see how ${site("vibe-coding-games", "making a game by chatting")} works.`),
  },
  {
    slug: "best-ai-game-prompts-mobile",
    html: [
      relink("https://docs.pixelfork.ai/docs/how-prompting-works", "https://pixelfork.ai/docs/prompting", "prompting guide"),
      [
        "And the money rule: the first generation of a project costs 2 credits; each chat change costs 1. Playing the preview, browsing version history, editing code and publishing don't cost credits.",
        "And the money rule: building and changing a game uses credits, a small change far fewer than a new game. Playing the preview, browsing version history, editing code and publishing don't cost credits.",
      ],
      ["<strong>One strong first prompt</strong> (2 credits). Use", "<strong>One strong first prompt.</strong> Use"],
      ["<strong>Three to six structural follow-ups</strong> (1 credit each): missing", "<strong>Three to six structural follow-ups:</strong> missing"],
      [
        "That's the shape of a prototype that costs a handful of credits instead of a whole month's plan.",
        "That's how a prototype stays cheap: a few messages for the structure, and the numbers tuned for free.",
      ],
      ["<strong>First prompt</strong> (2 credits): the runner", "<strong>First prompt:</strong> the runner"],
      ["Six credits, one afternoon, and a game", "One afternoon, and a game"],
      [
        "A focused build — one strong first prompt plus a handful of follow-ups — is a small number of credits; an exploratory session where you change direction repeatedly costs more.",
        "A game with its changes usually takes 700 to 1,000 credits, and a big one more. An exploratory session where you change direction repeatedly costs more too.",
      ],
      [
        `Related reading: ${post("build-a-2d-platformer-character-controller", "building a 2D platformer character controller")}.`,
        `For something to build, see our ${site("game-ideas/platformer", "platformer game ideas")}.`,
      ],
      [
        `Our ${post("2d-game-art-pipeline-pro-tips", "2D art pipeline notes")} cover keeping that consistent as the game grows.`,
        `Our ${post("pixel-art-for-games", "pixel art guide")} covers keeping that consistent as the game grows.`,
      ],
    ],
    end: next(`browse ${site("game-ideas", "112 game ideas")} by genre, or let the ${site("game-idea-generator", "game idea generator")} surprise you.`),
  },
  {
    slug: "what-is-an-ai-game-development-platform",
    html: [
      [
        "In Pixelfork, the first generation of a project costs 2 credits and each chat change costs 1, while playing",
        "In Pixelfork, building and changing a game uses credits, and you pay for what was really used, while playing",
      ],
      ["you publish a playable link — optionally on your own domain — and export", "you publish a playable link and export"],
      ["Android bundles, native project exports, custom domains.", "Android bundles and native project exports."],
      [`Our ${post("2d-game-art-pipeline-pro-tips", "2D art pipeline notes")} apply here too.`, `Our ${post("pixel-art-for-games", "pixel art guide")} applies here too.`],
      [
        `see ${post("ai-game-maker-export-apk-aab-google-play", "the export pillar")} for the pipeline, or ${post("pixelfork-vs-rosebud-ai-game-makers", "the honest comparison")} of all three paths.`,
        `see ${site("how-to-make-an-android-game-with-ai", "how to make an Android game with AI")} for the whole way.`,
      ],
      relink("/posts/build-your-first-threejs-browser-game", "/posts/threejs-for-mobile-games", "Three.js"),
    ],
    end: next(`see what an ${site("ai-game-engine", "AI game engine")} does for you, how ${site("vibe-coding-games", "vibe coding a game")} works, or what it costs on the ${site("pricing", "pricing page")}.`),
  },
  {
    slug: "make-an-endless-runner-with-ai",
    html: [
      [
        "The first generation costs 2 credits, and each follow-up chat message costs 1, so it's worth spending a minute on this prompt.",
        "Building a game uses the most credits, so it's worth spending a minute on this prompt.",
      ],
      [
        "A focused build — one strong first prompt plus a handful of structural follow-ups — stays in the low single digits of credits, because all the numeric tuning happens in the panel for free. Exploratory sessions cost more.",
        "A game with its changes usually takes 700 to 1,000 credits. One strong first prompt and a handful of structural follow-ups keep it down, because all the numeric tuning happens in the panel for free. Exploratory sessions cost more.",
      ],
      [
        `our ${post("build-your-first-threejs-browser-game", "Three.js browser game guide")} and the ${post("optimize-mobile-game-performance", "mobile performance checklist")} both apply —`,
        `our post on ${post("threejs-for-mobile-games", "Three.js for mobile games")} applies —`,
      ],
      [
        `on the oldest phone you can borrow. The ${post("optimize-mobile-game-performance", "mobile performance checklist")} has the general version.`,
        "on the oldest phone you can borrow.",
      ],
    ],
    end: next(`take one of our ${site("game-ideas/runner", "endless runner ideas")}, or make it in 3D with the ${site("3d-game-maker", "3D game maker")}.`),
  },
  {
    slug: "playable-link-custom-domain-landing-page",
    fields: {
      excerpt: ["put it on your own domain,", "put it on your own website,"],
      seoTitle: ["Playable Link + Custom Domain as a Play Store Landing Page", "Use a Playable Link as Your Play Store Landing Page"],
      seoDescription: ["connect a custom domain,", "put it on your own website,"],
    },
    html: [
      ["putting it on a domain you own, and wiring", "putting it on your own website, and wiring"],
      [
        "You get a public URL at <code>pixelfork.ai/publish/…</code> that anyone can open and play instantly",
        "You get a link that anyone can open and play instantly",
      ],
      ["Connecting a custom domain</h2>", "Putting it on your own website</h2>"],
      [
        '<p>On the Pro plan you can serve the game from a domain you own, which makes it feel like a product rather than a project.</p><img src="https://n7cbikzoybcjsmkv.public.blob.vercel-storage.com/blog/2026-09/playable-link-custom-domain-landing-page-domain-panel-716c7e7d.webp" alt="The Pixelfork publish panel showing the playable link, an Update button and the custom domain setup instructions with the A record value" width="756" height="1150"><p><em>The publish panel with the custom domain setup and its A record value. Screenshot: Pixelfork publish panel.</em></p><p>The setup, from the <a href="https://docs.pixelfork.ai/docs/custom-domain-setup">custom domain docs</a>:</p><ol><li>Go to your domain registrar or DNS provider (Cloudflare, Namecheap, GoDaddy and so on).</li><li>Add an <strong>A record</strong>: <ul><li>For the root domain — <strong>Host:</strong> <code>@</code>, <strong>Value:</strong> <code>76.76.21.21</code></li><li>For a subdomain — <strong>Host:</strong> <code>game</code> (or whatever you like), <strong>Value:</strong> <code>76.76.21.21</code></li></ul></li><li>Save, then return to the editor and verify the connection.</li></ol><p>DNS changes can take a few minutes to 24 hours to propagate. If verification fails immediately, wait and try again rather than changing the record repeatedly.</p>',
        `<p>You can also serve the game from a website you own, which makes it feel like a product rather than a project. You download the finished game and put its files on your server. The Project ZIP is on Lite, Pro and Max.</p><p>The steps, also ${site("docs/android-studio-and-zip", "in the Docs")}:</p><ol><li>Press <strong>Export</strong> at the top of your game, then <strong>Project ZIP</strong> at the bottom of the window.</li><li>Unzip it. You get the whole game with all its files.</li><li>Upload the folder to your web server or hosting.</li><li>Link to its <code>index.html</code>, and play it once from a phone.</li></ol><p>When you change the game, download the ZIP again and replace the files. The playable link from Pixelfork needs only one press on <strong>Update</strong>.</p>`,
      ],
      ["<p>Once the playable is on a domain you own, the funnel", "<p>Once the playable is online, the funnel"],
      ["What plan do I need for a custom domain?</h3>", "What do I need to put the game on my own website?</h3>"],
      [
        "<p>Custom domains are a Pro feature. The playable link itself is available without one, at a <code>pixelfork.ai/publish/…</code> URL.</p>",
        "<p>The Project ZIP, which comes with Lite, Pro and Max, and a place to upload the files. The playable link itself needs neither.</p>",
      ],
      ["Publish a playable, point a domain at it if you're on Pro, and make", "Publish a playable, put it on your own website if you have one, and make"],
    ],
    end: next(`read ${site("docs/publish", "how publishing works")} in the Docs, or go on to ${site("how-to-publish-a-game-on-google-play", "Google Play")}.`),
  },
  {
    slug: "how-to-use-an-ai-3d-model-generator",
    fields: {
      excerpt: ["bring them directly into your game with Pixelfork.", "put them into a game you make with Pixelfork."],
    },
    html: [
      [
        "With Pixelfork, you can generate game-ready 3D models and bring them directly into your game development workflow.",
        "With Pixelfork, you can put such a model into a game you make by chatting.",
      ],
      [
        'and how you can generate and use 3D models directly inside <a href="https://pixelfork.ai"><strong>Pixelfork 3D Model Generator Platform</strong></a>.',
        'and how you can use 3D models in a game you make with <a href="https://pixelfork.ai"><strong>Pixelfork</strong></a>.',
      ],
      ["How to Generate 3D Models with Pixelfork</h2>", "How to Use 3D Models in Pixelfork</h2>"],
      [
        "<p>Pixelfork includes its own AI-powered 3D model generation system directly inside the game creation workflow.</p>",
        "<p>Pixelfork doesn't generate 3D model files. It builds 3D games for you, with worlds, cars and people in them, and a model you made somewhere else can join them.</p>",
      ],
      [
        "<p>Instead of generating assets somewhere else, downloading them, converting formats, importing them into your project, and manually wiring everything together, you can create assets while building your game.</p>",
        "<p>So you make the model in the 3D generator you like, download it as a GLB file, and tell Pixelfork in the chat where it belongs.</p>",
      ],
      ["<p>Pixelfork generates the model based on your description.</p>", "<p>The generator makes the model from your description.</p>"],
      ["or whether you want to generate another variation.</p>", "or whether you want to generate another variation. When it fits, download it as a GLB file.</p>"],
      ["3. Add It Directly to Your Game</h3>", "3. Add It to Your Game</h3>"],
      [
        "<p>This is where Pixelfork's workflow becomes particularly useful.</p>",
        "<p>Open <strong>Assets</strong> in your Pixelfork game and drop the GLB file into the window. Then press <strong>Use in chat</strong> and say where it belongs.</p>",
      ],
      ["<p>The generated model is not just an isolated 3D experiment.</p>", "<p>From then on the model is not just an isolated 3D experiment.</p>"],
      ["<p>Generate a low-poly wooden barrel and place five of them next to the warehouse.</p>", "<p>Take my wooden barrel and place five of them next to the warehouse.</p>"],
      ["<p>The asset generation process becomes part of the game development conversation.</p>", "<p>Your models become part of the game development conversation.</p>"],
      [
        "<p>And because Pixelfork combines AI game development with AI asset generation, you can continue from asset creation directly into gameplay.</p>",
        "<p>Once your models are in the game, you can go straight on to the gameplay.</p>",
      ],
      ["<p>Generate a rusty fuel canister.</p>", "<p>This is my rusty fuel canister. Put one beside the gas station.</p>"],
      [
        "<p>Instead of treating code generation, game development, image generation, and 3D asset creation as completely separate workflows, Pixelfork brings them together.</p>",
        "<p>Instead of treating code, pictures, sound effects and gameplay as completely separate workflows, Pixelfork brings them together, and your own 3D models join in.</p>",
      ],
      ["<p>You can create the game, generate the assets, modify the mechanics,", "<p>You can create the game, make its pictures, modify the mechanics,"],
      ["Generate Your First 3D Model with Pixelfork</h2>", "Put Your First 3D Model into a Game</h2>"],
      [
        "<p>Open <strong>Pixelfork</strong>, describe the asset you need, generate it, and start building your game around it.</p>",
        "<p>Make one with a 3D generator, open <strong>Pixelfork</strong>, and start building your game around it.</p>",
      ],
    ],
    end: next(`make a whole 3D game with the ${site("3d-game-maker", "3D game maker")}, or read how to add ${site("docs/your-own-files", "your own models, pictures and sounds")}.`),
  },
  {
    slug: "add-ads-and-iap-after-android-studio-export",
    html: [
      relink("https://docs.pixelfork.ai/docs/aab-export", "https://pixelfork.ai/docs/android-studio-and-zip", "Android Studio project export docs"),
      [
        ` If you're deciding formats and placement in more depth, our ${post("monetization-strategies-for-indie-mobile-games", "monetisation strategies")} and ${post("ad-mediation-explained", "ad mediation")} articles cover the trade-offs.</p><h2>Adding in-app purchases`,
        "</p><h2>Adding in-app purchases",
      ],
      [
        `and they attract policy scrutiny you don't need yet. The design side is covered in our ${post("monetization-strategies-for-indie-mobile-games", "monetisation strategies guide")}.`,
        "and they attract policy scrutiny you don't need yet.",
      ],
    ],
    end: next(`follow ${site("how-to-publish-a-game-on-google-play", "how to publish a game on Google Play")}, or start with ${site("how-to-make-an-android-game-with-ai", "making the Android game")} itself.`),
  },
  {
    slug: "apk-vs-aab-for-indie-games",
    html: [
      relink("https://docs.pixelfork.ai/docs/export-as-apk-aab", "https://pixelfork.ai/docs/put-it-on-android", "APK and AAB export docs", "Docs"),
      [
        `<a href="/posts/ai-game-maker-export-apk-aab-google-play">AI game maker with Android export</a>`,
        site("how-to-make-an-android-game-with-ai", "AI game maker with Android export"),
      ],
      [`Small ${post("optimize-mobile-game-performance", "performance work")} pays off`, "Small performance work pays off"],
      [
        ` Our ${post("optimize-mobile-game-performance", "mobile performance checklist")} covers the ones that need code.`,
        " Test on an old phone to find them.",
      ],
      relink("/posts/publish-your-game-on-itch-io-and-steam", "/posts/publish-your-game-on-itch-io", "publishing on itch.io and Steam", "publishing on itch.io"),
      relink("/posts/publish-your-game-on-itch-io-and-steam", "/posts/publish-your-game-on-itch-io", "itch.io releases"),
    ],
    end: next(`${site("how-to-install-your-game-apk", "get your game's APK")} onto your phone, then ${site("how-to-publish-a-game-on-google-play", "publish it on Google Play")}.`),
  },
  {
    slug: "game-design-document-template",
    html: [
      [` Our explainer on ${post("what-is-an-npc", "what an NPC is")} covers the common types.`, " Shopkeepers, helpers and enemies are the common types."],
      [
        `follow our guide on ${post("how-to-make-a-video-game", "how to make a video game")},`,
        `follow our guide on ${post("how-to-make-a-mobile-game-without-coding", "how to make a mobile game without coding")},`,
      ],
    ],
    end: next(`find an idea among our ${site("game-ideas", "112 game ideas")}, and a title with the ${site("game-name-generator", "game name generator")}.`),
  },
  {
    slug: "godot-vs-unity",
    html: [
      [
        `our walkthrough of ${post("build-a-2d-platformer-character-controller", "building a 2D platformer character controller")} covers what you are actually tuning, and the ${post("2d-game-art-pipeline-pro-tips", "2D art pipeline notes")} cover keeping the art consistent while you do it.`,
        `our post on ${post("tune-game-feel-mechanics-editor", "tuning game feel")} covers what you are actually tuning, and the ${post("pixel-art-for-games", "pixel art guide")} covers keeping the art consistent while you do it.`,
      ],
      [
        `<p>If you are heading into 3D either way, our notes on ${post("3d-level-design-that-guides-players", "3D level design that guides players")} apply regardless of which editor you open.</p>`,
        `<p>If you are heading into 3D either way, you can try the idea first in a ${site("3d-game-maker", "3D game maker")} that needs no editor at all.</p>`,
      ],
      [
        `read our ${post("ad-mediation-explained", "ad mediation explainer")} — that stack`,
        `read our post on ${post("add-ads-and-iap-after-android-studio-export", "adding ads and in-app purchases")} — that stack`,
      ],
      [
        `volume of material is a real advantage. If you want a gentler on-ramp to it specifically, we have a ${post("exploring-unity-game-engine-beginners-guide", "beginner's guide to the Unity engine")}.`,
        "volume of material is a real advantage.",
      ],
      [
        `performance work on phones follows the same rules in both; our guide to ${post("optimize-mobile-game-performance", "optimising mobile game performance")} is engine-agnostic on purpose.`,
        "performance work on phones follows the same rules in both.",
      ],
      relink("/posts/publish-your-game-on-itch-io-and-steam", "/posts/publish-your-game-on-itch-io", "publishing on itch.io and Steam", "publishing on itch.io"),
    ],
    end: next(`see what an ${site("ai-game-engine", "AI game engine")} does without any setup, or start from our ${site("game-ideas", "112 game ideas")}.`),
  },
  {
    slug: "google-play-closed-testing-ai-games",
    html: [
      [
        `<a href="/posts/ai-game-maker-export-apk-aab-google-play">AI game maker</a>`,
        site("how-to-make-an-android-game-with-ai", "AI game maker"),
      ],
    ],
    end: next(`the whole way, screen by screen, is in ${site("how-to-publish-a-game-on-google-play", "how to publish a game on Google Play")}. For a test on your own phone first, ${site("how-to-install-your-game-apk", "install the APK")}.`),
  },
  {
    slug: "make-a-hypercasual-game-with-ai",
    html: [
      [
        `${post("add-ads-and-iap-after-android-studio-export", "adding ads and IAP after an Android Studio export")}. For the design side of ad placement and formats, our ${post("monetization-strategies-for-indie-mobile-games", "monetisation strategies guide")} and ${post("ad-mediation-explained", "ad mediation explainer")} go deeper.</p>`,
        `${post("add-ads-and-iap-after-android-studio-export", "adding ads and IAP after an Android Studio export")}.</p>`,
      ],
    ],
    end: next(`pick one of our ${site("game-ideas/simple", "simple game ideas")}, and ${site("make-a-game-on-your-phone", "make it on your phone")}.`),
  },
  {
    slug: "make-a-puzzle-game-with-ai",
    html: [
      [
        `Our ${post("2d-game-art-pipeline-pro-tips", "2D art pipeline notes")} cover keeping`,
        `Our ${post("pixel-art-for-games", "pixel art guide")} covers keeping`,
      ],
    ],
    end: next(`take one of our ${site("game-ideas/puzzle", "puzzle game ideas")}, and give it a title with the ${site("game-name-generator", "game name generator")}.`),
  },
  {
    slug: "pixel-art-for-games",
    html: [
      [
        `it needs to drive an actual character. Our walkthrough of ${post("build-a-2d-platformer-character-controller", "building a 2D platformer character controller")} covers wiring animation states to movement.`,
        "it needs to drive an actual character.",
      ],
      [
        `when they call art "polished". If you are still deciding on the overall look, our ${post("2d-game-art-pipeline-pro-tips", "2D game art pipeline notes")} cover how to keep a style consistent across a whole project.`,
        'when they call art "polished".',
      ],
      [
        `which matters on phones. Our guide to ${post("optimize-mobile-game-performance", "mobile game performance")} goes deeper on why that helps.`,
        "which matters on phones.",
      ],
    ],
    end: next(`describe your game to the ${site("pixel-game-maker", "pixel game maker")} and it draws the sprites for you, or pick one of our ${site("game-ideas/platformer", "platformer ideas")}.`),
  },
  {
    slug: "how-to-make-a-mobile-game-without-coding",
    html: [
      ['that can export for Android, like <a href="https://www.pixelfork.ai/">', 'that can export for Android, like <a href="https://pixelfork.ai/">'],
      ['what we built <a href="https://www.pixelfork.ai/">Pixelfork</a>for.', 'what we built <a href="https://pixelfork.ai/">Pixelfork</a> for.'],
      ['challenge to you. Open <a href="https://www.pixelfork.ai/">', 'challenge to you. Open <a href="https://pixelfork.ai/">'],
    ],
    end: next(`see every step of ${site("how-to-make-an-android-game-with-ai", "making an Android game with AI")}, or ${site("make-a-game-on-your-phone", "make a game on your phone")} with no computer at all.`),
  },
  {
    slug: "threejs-for-mobile-games",
    end: next(`make a Three.js game by describing it, with the ${site("3d-game-maker", "3D game maker")}, or read what an ${site("ai-game-engine", "AI game engine")} does for you.`),
  },
  {
    slug: "good-enough-mentality",
    end: next(`start small with one of our ${site("game-ideas/simple", "simple game ideas")}, and build it by ${site("vibe-coding-games", "vibe coding")}.`),
  },
  {
    slug: "aaa-game-prompt-can-it-make-your-game-cooler",
    end: next(`try it on a 3D game with the ${site("3d-game-maker", "3D game maker")}, or on one of our ${site("game-ideas", "112 game ideas")}.`),
  },
  {
    slug: "how-to-report-bugs-in-pixelfork-a-fast-effective-guide",
    html: [["https://www.pixelfork.ai/dashboard/12345678", "https://pixelfork.ai/g/12345678"]],
    end: next(`many messages have a quick answer in ${site("docs/something-isnt-working", "Something isn't working")}, and ${site("docs/ask-for-changes", "Ask for a change")} shows how to say what you want.`),
  },
  {
    slug: "publish-your-game-on-itch-io",
    html: [['"https://www.pixelfork.ai/blog/authors/haruka-apps"', '"https://pixelfork.ai/blog/authors/haruka-apps"']],
    end: next(`read about the ${site("docs/android-studio-and-zip", "Project ZIP")} in the Docs, or find a title with the ${site("game-name-generator", "game name generator")}.`),
  },
  // a second place in the same post, found after the first round was live
  {
    slug: "how-to-report-bugs-in-pixelfork-a-fast-effective-guide",
    html: [["Project URL: [e.g., https://www.pixelfork.ai/dashboard/...]", "Project URL: [e.g., https://pixelfork.ai/g/...]"]],
  },
];
