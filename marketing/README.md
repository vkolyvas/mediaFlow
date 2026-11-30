# WeddingWise marketing engine

An acquisition engine, not a content calendar.

Social posts are the top of a funnel whose bottom is a couple registering on
WeddingWise and then contacting a vendor. Everything in this directory
exists to move that funnel, and every post carries a link to the most
specific page that has real inventory.

```
WeddingWise API ──▶ calendar ──▶ content ──▶ validation ──▶ approval
     (read-only)                                    (a human)      │
                                                                       ▼
      weekly report ◀── conversions ◀── attribution   Postiz ──▶ Instagram
            │              (app repo)                                Facebook
            └──▶ next week's plan
```

## Quick start

```bash
cd marketing
npm install
cp .env.example .env      # fill in ANTHROPIC_API_KEY, POSTIZ_API_KEY, ...
npm test                  # 106 tests, no network calls
npm run calendar          # 30 days of concepts, two posts each
npm run status            # where everything stands
```

The full loop, once Postiz and the API keys are in place:

```bash
npm run generate          # ideas -> captions, scripts, visual briefs
npm run validate          # the anti-fabrication gate
npm run render            # the script -> the files Instagram and Facebook want
npm run approve           # a human decides
npm run schedule          # Postiz publishes at the planned local time
npm run collect           # metrics from Postiz
npm run collect-conversions  # registrations and enquiries from the app
npm run report            # the weekly report
```

## Where the tracking lives

Three surfaces, one funnel — and the question "where do our acquisitions come
from?" is answered in the admin UI, not here.

| Surface | Holds |
| --- | --- |
| **Postiz** | the published posts and their per-post metrics (reach, likes, comments) |
| **WeddingWise** | every conversion, in `marketing_attributions` — the source of truth. Read it in the admin UI: **Admin → Analytics → Acquisition** |
| **mediaFlow** (this engine) | the join between them: campaigns, posts, metrics, and the conversions attributed to each post |

The conversions arrive from the app's internal endpoint,
`GET /api/v1/internal/marketing/conversions?since=…`, and the join key is
`utm_source` + `utm_campaign`. The full map — the types, the endpoint contract
and the trap that must not be broken — is in `strategy/tracking.md`.

## The commands

| Command | What it does |
| --- | --- |
| `npm run calendar` | Builds the concepts for the next 30 days: one per day per audience, two posts each (Instagram + Facebook). |
| `npm run generate` | One LLM call per concept. Reads live vendor data, writes the caption, hashtags, CTA, reel script, slides, shot list and visual brief. |
| `npm run validate` | Checks every generated post against the live listings and the anti-fabrication rules. A post that fails never reaches a human. |
| `npm run render` | Renders the media a post needs: a carousel becomes 4:5 PNGs, a reel becomes a 9:16 MP4. Brand-native graphics, built from the brand's own type and colour, no photography. The files land in `assets/rendered/<post-id>/` and the paths are written onto the post. |
| `npm run approve` | The approval gate. Prints a post in full - caption, link, slides, vendors used with their ratings and claim status - and waits for a decision. |
| `npm run schedule` | Sends approved posts to Postiz. Uploads the media first, because Instagram rejects any URL Postiz has not verified. |
| `npm run collect` | Pulls the performance of every published post into the `metrics` table. |
| `npm run collect-conversions` | Pulls registrations and enquiries from the app and attributes them to the campaign that produced them. |
| `npm run report` | The weekly report. Answers the five questions in `strategy/acquisition-strategy.md`. |
| `npm run status` | The queue by state, what needs a human, and whether tracking is working. |
| `npm run shorts` | Makes a vendor short - the "four choices" quiz, in Greek, with a voice over it. A 9:16 MP4 for the vendor to post on their own account. |
| `npm run shorts:queue` | The approval queue for the shorts. A short states the vendor's own recommendation, so it is theirs to approve before anyone posts it. |

## What is in here

```
brand/         the brand, the voice, the visual rules
strategy/      audiences, pillars, the acquisition strategy, the calendar config
content/       drafts, approved, rejected - the JSON of every post
campaigns/     one file per campaign
analytics/     weekly reports, validation logs
assets/        rendered media (gitignored)
infra/postiz/  the self-hosted Postiz stack
lib/           the engine
automation/    the scripts the commands above run
tests/         106 tests
```

## The three rules

The engine exists to make one thing impossible: publishing something false
about a real business.

1. **Only what the data says.** Every vendor fact in a caption comes from a
   snapshot of the live listing, and the validator re-fetches that listing
   before a human sees the post. No invented names, ratings, prices or
   availability.
2. **No fabricated rankings.** "5 photographers to discover in Athens" is
   allowed. "The top 5 photographers in Athens" is not - we have no defensible
   method for it.
3. **No implied endorsement.** A vendor who has not claimed their profile is a
   listing, not a partner, and the copy says so.

A validator enforces all three, and a human approves everything. See
`brand/brand-guidelines.md` for the reasoning.

## The documents

| Document | What it answers |
| --- | --- |
| `ARCHITECTURE.md` | How the engine is put together and why |
| `ENV.md` | Every environment variable and where it comes from |
| `DEPLOYMENT.md` | Running it for real: Postiz, cron, the app side |
| `brand/brand-guidelines.md` | Colours, type, the logo, the three restrictions |
| `brand/tone-of-voice.md` | What we say and what we do not say |
| `brand/visual-guidelines.md` | Formats, the reel structure, the photography rule |
| `strategy/audience-personas.md` | The two audiences and the vendor side |
| `strategy/content-pillars.md` | The five pillars and the weekly shape |
| `strategy/acquisition-strategy.md` | The funnel, the attribution, the weekly loop |
| `strategy/tracking.md` | Where the tracking lives: Postiz vs the app vs this engine, the conversion types, the endpoint contract |
| `infra/postiz/README.md` | The self-hosted Postiz, and its AGPL obligations |

## Vendor shorts

A short is a 9:16 video for a **vendor**, not for this account: it asks a
question about their trade, offers four answers, and ends on the one they
recommend. It is a marketing asset the vendor posts on their own Instagram,
and the traffic comes back to their profile on WeddingWise.

```
vendor profile ──▶ one Greek question, four answers ──▶ Pocket TTS voice
                    (the vendor's public data)              │
                                                              ▼
                                    9:16 MP4 ──▶ vendor approves ──▶ vendor posts it
```

```bash
npm run shorts -- --candidates            # the claimed vendors a short can be made for
npm run shorts -- --vendor <slug>          # make one
npm run shorts -- --limit 3                # make three
npm run shorts:queue                       # what is waiting
npm run shorts:queue -- --approve <id> --by "Vendor Name"
```

The rule that shapes it: **the answer is the vendor's opinion, so the model
does not get the last word.** The quiz is written from the vendor's public
profile, checked against the same anti-fabrication rules the posts go through,
and lands in `RENDERED` - waiting. Only an approval turns it into something
the vendor may post, and the approval records who gave it.

There is no photography. The frames are the brand's own graphics, so nothing of
the vendor's is republished, and the only images the pipeline touches are
none. The voice is Pocket TTS' Greek model, one voice for every short.

## The state machine

```
IDEA -> GENERATED -> VALIDATED -> APPROVED -> SCHEDULED -> PUBLISHED
                       |            |           |
                       +--> FAILED +--> FAILED +--> FAILED
```

`FAILED` is reachable from anywhere. `REJECTED` is terminal. Nothing can be
scheduled without passing through `APPROVED` - the scheduler enforces it, it
is not a convention.

## Cost

Node's standard library, `node:sqlite`, and one HTTP call to the Anthropic
API per concept. No database server, no queue, no cloud dependency beyond
Postiz and the API itself.
