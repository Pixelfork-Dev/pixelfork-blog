import type { PostPackage } from "../types.ts";
import { C, cards, columns, flow, frame, table } from "../../../scripts/lib/graphics.mts";

const post: PostPackage = {
  slug: "unity-vs-unreal",
  title: "Unity vs Unreal: Which Engine Fits Your Indie Game?",
  excerpt:
    "Unity vs Unreal for indie developers: what each really costs, where each wins on 2D, 3D and mobile, and how to choose without losing a month.",
  seoTitle: "Unity vs Unreal: Which Engine Fits Your Indie Game?",
  seoDescription:
    "Unity vs Unreal compared for indie developers: seat fees vs royalties, 2D, 3D, mobile, C# vs C++ and Blueprints, and when to skip installing an engine.",
  focusKeyword: "unity vs unreal",
  tags: ["insights", "pro-tips", "3d-game"],
  cover: {
    file: "cover.webp",
    alt: "A small adventurer with a backpack standing on a rock between two miniature worlds: a cosy village with a windmill on one side and towering misty stone ruins on the other",
  },
  graphics: {
    "at-a-glance": {
      alt: "Three-column comparison of Unity, Unreal Engine and Pixelfork showing cost model, language, what each is best at and what to watch out for",
      svg: frame(
        "Three ways to build your game",
        "Two engines you install, and one you don't.",
        columns([
          {
            name: "Unity",
            accent: C.teal,
            rows: [
              ["Cost", "Free under $200k a year"],
              ["You write", "C#"],
              ["Best at", "Mobile, 2D, small teams"],
              ["Watch out", "Paid seats above the limit"],
            ],
          },
          {
            name: "Unreal",
            accent: C.orange,
            rows: [
              ["Cost", "Free, 5% royalty over $1M"],
              ["You write", "C++ or Blueprints"],
              ["Best at", "High-end 3D, visuals"],
              ["Watch out", "Heavy editor, steep ramp"],
            ],
          },
          {
            name: "Pixelfork",
            accent: C.green,
            rows: [
              ["Cost", "Free to start, in the browser"],
              ["You write", "Plain English, then tweak"],
              ["Best at", "A playable build tonight"],
              ["Watch out", "Not a general-purpose engine"],
            ],
          },
        ]),
      ),
    },
    licensing: {
      alt: "Table comparing Unity and Unreal Engine licensing: seat subscription versus royalty, free tier conditions, revenue thresholds, paid tier cost, source code access and language",
      svg: frame(
        "How each engine gets paid",
        "Checked September 2026. Always confirm on the official licence pages.",
        table(
          ["", "Unity", "Unreal Engine"],
          [
            ["Model", "Per-seat subscription", "Royalty on game revenue"],
            ["Free while", "Under $200k revenue + funding", "Under $1M lifetime gross"],
            ["Then you pay", "Unity Pro, $2,310 per seat/year", "5% of gross above $1M"],
            ["Royalties", "None", "5% (3.5% with Epic's program)"],
            ["Per-install fee", "None (cancelled in 2024)", "None"],
            ["Engine source", "Closed", "Available on GitHub"],
          ],
          { firstWidth: 330 },
        ),
      ),
    },
    "cost-examples": {
      alt: "Table with three simplified examples of what Unity and Unreal would cost: a solo hobby game, a two-person studio earning $500,000 a year, and a hit with $2 million lifetime gross revenue",
      svg: frame(
        "What you'd actually pay",
        "Simplified examples. Real contracts have more detail, so read the terms.",
        table(
          ["Scenario", "Unity", "Unreal"],
          [
            ["Solo, $20k a year", "$0", "$0"],
            ["2 devs, $500k a year", "$4,620 a year (2 Pro seats)", "$0 (under $1M lifetime)"],
            ["2 devs, $2M lifetime gross", "$4,620 a year (2 Pro seats)", "5% of $1M = $50,000"],
          ],
          { firstWidth: 470 },
        ),
      ),
    },
    decide: {
      alt: "Four-step process for choosing between Unity and Unreal: describe the game, check dealbreakers, build the same small prototype in both, then commit",
      svg: frame(
        "Decide in one weekend",
        "A small test beats a month of reading comparisons.",
        flow([
          { title: "Describe the game", note: "Art style, platform, team size, and whether you code." },
          { title: "Check dealbreakers", note: "Mobile ads? Photoreal 3D? One answer can decide it.", accent: C.teal },
          { title: "Build the same test", note: "A character that moves, jumps and hits something.", accent: C.green },
          { title: "Commit and stop", note: "Pick the one that fought you less. Don't reopen it.", accent: C.yellow },
        ]),
      ),
    },
  },
  body: `
**Unity vs Unreal** is the classic engine decision, and for indie developers it is usually framed wrong. People compare trailers and tech demos, when the things that actually decide your project are quieter: how each engine charges you, what kind of game it is comfortable making, and how long it takes before your idea is playable.

This guide compares the two on exactly those points: cost, 2D, 3D, mobile, language and learning curve. It also covers the option most comparisons leave out: testing your idea before you install either one.

{{img:at-a-glance|Two engines you install, and one that runs in a browser tab.}}

## The short answer

If you want the conclusion first:

- **Making a mobile game, a 2D game, or a stylised 3D game as a small team?** Unity. It is lighter, it has the deepest mobile ecosystem, and C# is easier to pick up than C++.
- **Making a 3D game where visuals are the selling point: realistic lighting, big environments, a PC or console audience?** Unreal. Nothing else gives a small team that level of rendering out of the box.
- **Not sure the idea is fun yet?** Neither, for now. Build a rough playable version somewhere faster, find out whether people enjoy it, then choose an engine for a game you understand.

That third answer is not a dodge. Most side projects stall long before anyone plays them, and learning a professional engine is a big investment to make in an idea you haven't tested.

## Unity vs Unreal pricing: seats vs royalties

This is the most important difference for an indie developer, and it works in opposite directions.

**Unity charges per seat.** Unity Personal is free while your organisation's annual revenue *and* funding stay under **$200,000 USD**. Past that, each person using the editor needs Unity Pro, which at the time of writing costs **$2,310 per seat per year**. Unity takes no cut of your game's sales. And the per-install Runtime Fee you may have read about [was cancelled in September 2024](https://unity.com/blog/unity-is-canceling-the-runtime-fee) before it ever applied.

**Unreal charges a royalty.** The editor is free for everyone. Under Epic's standard licence you pay **5% of gross revenue** from a product once it passes **$1 million USD in lifetime gross revenue**. Below that, you owe nothing. Epic's "Launch Everywhere with Epic" program lowers the rate to **3.5%** for games that also release on the Epic Games Store on the same day or earlier. The details are on the [Unreal Engine licence page](https://www.unrealengine.com/license).

{{img:licensing|Unity bills the team. Unreal bills the hit.}}

What that means in practice:

- **Most solo and hobby projects pay nothing with either engine.** Neither bill shows up until you are earning real money.
- **Unity gets more expensive as your team grows.** Every extra person in the editor is another seat once you're over the threshold.
- **Unreal gets more expensive as your game succeeds.** A modest team with a breakout hit pays far more under a royalty than under seats.

{{img:cost-examples|The same revenue can favour either engine. It depends on team size and how big the hit is.}}

Licence terms change, so check [Unity's pricing page](https://unity.com/products/pricing-updates) and Epic's licence page before you commit money.

## Unity vs Unreal for 3D

Unreal wins on raw visual quality, and it isn't close.

Unreal Engine 5 ships with Nanite (very detailed geometry without hand-made levels of detail) and Lumen (real-time global illumination). With those, a small team can light a scene that looks like a big-studio game without spending months on lighting. Epic released [Unreal Engine 5.8 in June 2026](https://www.unrealengine.com/news/unreal-engine-5-8-is-now-available) and has said it is the last planned major release of UE5 as work moves toward Unreal Engine 6.

The catch is that this power costs something even when you don't use it. Unreal projects are large, the editor wants a strong machine, and fast iteration on low-end hardware is harder. If your 3D game is stylised, low-poly or cartoon-shaded, Unity handles it comfortably, runs on a more modest laptop, and gives you less to fight.

A useful rule: if the screenshot *is* the pitch, look hard at Unreal. If the mechanic is the pitch, Unity is often the more practical choice. Either way, a clear art direction matters more than the engine. Our [guide to pixel art for games](/posts/pixel-art-for-games) shows how much one style choice shapes the whole pipeline.

## Unity vs Unreal for 2D

Unity wins this one comfortably.

Unity has a full 2D toolset: sprite tools, tilemaps, 2D physics, 2D lighting and a pixel-perfect camera. A huge number of commercial 2D games have shipped with it. Unreal does have 2D tools (Paper2D), but they have had far less attention than its 3D features, and most indie 2D developers will be working against the engine's grain.

If 2D is your plan, the real comparison is Unity against Godot, not Unreal. We cover that in [Godot vs Unity](/posts/godot-vs-unity).

## Mobile games

For mobile, Unity is still the default, especially if you plan to earn money from ads or in-app purchases.

Both engines export to Android and iOS. The difference is the surrounding ecosystem. Ad networks, mediation platforms, analytics and attribution tools generally ship and document their Unity SDKs first, and Unity builds tend to be smaller and easier to run on older, cheaper phones, which make up a big share of a mobile audience.

Unreal can absolutely ship a mobile game, and it's a strong choice for high-end mobile 3D. But for casual, hypercasual and puzzle games, most indie teams will get there faster with Unity. If you're planning an ad-supported release, our guide to [adding ads and in-app purchases after export](/posts/add-ads-and-iap-after-android-studio-export) shows what that stack involves.

## Coding: C# vs C++ and Blueprints

This is where your background matters most.

**Unity uses C#.** It's a mainstream, forgiving language with great tooling and error messages you can actually search. If you've written JavaScript, Python or Java, C# will feel familiar within days.

**Unreal uses C++ and Blueprints.** C++ is powerful and unforgiving, and Unreal's flavour of it comes with its own macros and conventions. Blueprints is Unreal's visual scripting system: you wire nodes together instead of typing code. It is genuinely good, and many shipped games lean heavily on it. It's the main reason non-programmers can get somewhere in Unreal at all. Large Blueprint graphs do get hard to read and debug, though, so most teams move the heavy logic into C++ over time.

Both ecosystems have a big asset marketplace: the Unity Asset Store and Epic's Fab. Unreal also makes its engine source code available on GitHub to licensees, which matters if you ever need to change the engine itself.

## Learning curve and community

Unity is easier to *start*. The editor is lighter, C# is gentler than C++, and the amount of beginner material — tutorials, courses, forum answers — is enormous.

Unreal is easier to make something *look good* early. A beginner can drag a few assets into a Lumen-lit level and get a striking screenshot in an afternoon. Turning that screenshot into a game with rules, menus, saving and a win condition is where the learning curve shows up.

Both are in demand at studios. Unity roles lean toward mobile and smaller teams; Unreal roles lean toward larger PC and console productions. If you're learning for a career, pick the one used by the kind of studio you want to work at.

## The third option: don't install either one yet

Here is what the Unity vs Unreal debate tends to skip: both are professional engines that assume you already know what you're building.

You download a large editor, work through tutorials, learn an object model and a language — and a week later you have a character that walks around an empty level. The real question, *is this game fun?*, still hasn't been answered.

If you're looking for a **game engine without coding**, or a **Unity alternative** because setup itself is what's stopping you, the smart move is to test the idea before you commit to a toolchain. [Pixelfork](https://pixelfork.ai) is built for that gap. You describe the game in plain English, it builds a playable version in your browser, and you adjust the mechanics from there. Nothing to install, and you get a shareable link the same evening, so real people can play the idea while it's still cheap to change.

To be clear about what it isn't: Pixelfork is not a general-purpose engine. It won't replace Unreal for a photorealistic open world, or Unity for a large custom project with its own engine-level systems. What it replaces is the slowest part of starting: the gap between "I have an idea" and "I can play something."

The two approaches work well together. Prove the core loop in the browser, write down what you learned in a [game design document](/posts/game-design-document-template), and *then* pick an engine, with a tested design behind the decision. If the no-code route turns out to be all you need, see [how to make a mobile game without coding](/posts/how-to-make-a-mobile-game-without-coding) and [what an AI game development platform is](/posts/what-is-an-ai-game-development-platform).

## How to actually decide

{{img:decide|A weekend of testing settles more than a month of reading.}}

1. **Describe the game in one paragraph.** Art style, target platform, team size, and whether anyone on the team writes code. Those four facts settle most of the decision.
2. **Check for dealbreakers.** Ad-supported mobile game on older phones? Leans Unity. Photoreal 3D for PC and console? Leans Unreal. A team of non-programmers? Blueprints is a real point for Unreal.
3. **Build the same small test in both.** A character that moves, jumps and collides with something, plus a restart button. Within a weekend you'll know which one you find easier to work in.
4. **Commit, and stop comparing.** Both engines have shipped hit games. Switching halfway through costs far more than any difference between them. As our piece on [the good-enough mentality](/posts/good-enough-mentality) argues, a finished game beats a perfectly chosen toolchain.

## FAQ

### Is Unity or Unreal better?

Neither is better overall. Unreal is ahead for high-end 3D visuals and large PC and console projects. Unity is ahead for mobile, 2D and small teams that want a lighter editor. The better engine is the one that fits the game you're making.

### Is Unity or Unreal better for beginners?

For most beginners, Unity. The editor is lighter, C# is easier to learn than C++, and there are more beginner tutorials. Unreal is a reasonable first engine if you're focused on 3D and happy to work in Blueprints, its visual scripting system.

### Does Unreal Engine take a cut of my game's revenue?

Only after a product passes $1 million in lifetime gross revenue. Above that, Epic's standard rate is 5% of gross revenue, or 3.5% under its Launch Everywhere with Epic program. Check the current terms on the official licence page before you ship.

### Is Unity free?

Unity Personal is free while your annual revenue and funding stay under $200,000. Above that, each seat needs a paid Unity Pro subscription. Unity doesn't charge royalties or per-install fees.

### Can you make 2D games in Unreal?

Yes, but Unreal's 2D tools get far less attention than its 3D features. For a 2D game, Unity or Godot will usually be the smoother choice.

### Can I switch from Unity to Unreal later?

Your art, audio, design and everything you learned about what makes the game fun will transfer. The code and most of the scene setup won't. That's why it pays to test an idea before committing to either engine.

---

The fastest way to settle an engine debate is to have something playable to argue about. Describe your idea, get a working build in your browser, and share the link before you download a single editor. That's what [Pixelfork](https://pixelfork.ai) is for. Once the idea has earned it, come back here and pick the engine that fits the game you now know you're making.
`,
};

export default post;
