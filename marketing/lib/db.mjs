import { DatabaseSync } from 'node:sqlite';
import { PATHS, ensureDirs } from './config.mjs';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS campaigns (
  id             TEXT PRIMARY KEY,
  name           TEXT NOT NULL,
  pillar         TEXT NOT NULL,
  audience       TEXT NOT NULL,
  objective      TEXT NOT NULL,
  location_slug  TEXT,
  category_slug  TEXT,
  landing_path   TEXT NOT NULL,
  utm_campaign   TEXT NOT NULL,
  planned_date   TEXT,
  created_at     TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS posts (
  id             TEXT PRIMARY KEY,
  campaign_id    TEXT REFERENCES campaigns(id),
  pillar         TEXT NOT NULL,
  audience       TEXT NOT NULL,
  platform       TEXT NOT NULL,
  format         TEXT NOT NULL,
  state          TEXT NOT NULL,
  title          TEXT NOT NULL,
  caption        TEXT NOT NULL DEFAULT '',
  hashtags       TEXT NOT NULL DEFAULT '[]',
  cta            TEXT NOT NULL DEFAULT '',
  link_url       TEXT,
  utm_url        TEXT,
  landing_path   TEXT,
  utm_campaign   TEXT,
  script         TEXT NOT NULL DEFAULT '{}',
  media          TEXT NOT NULL DEFAULT '[]',
  visual_brief   TEXT NOT NULL DEFAULT '',
  vendor_refs    TEXT NOT NULL DEFAULT '[]',
  postiz_post_id TEXT,
  scheduled_at   TEXT,
  published_at   TEXT,
  error          TEXT,
  fingerprint    TEXT,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at     TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_posts_state ON posts(state);
CREATE INDEX IF NOT EXISTS idx_posts_fingerprint ON posts(fingerprint);
CREATE INDEX IF NOT EXISTS idx_posts_campaign ON posts(campaign_id);

CREATE TABLE IF NOT EXISTS post_events (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id     TEXT NOT NULL,
  from_state  TEXT,
  to_state    TEXT NOT NULL,
  actor       TEXT NOT NULL DEFAULT 'system',
  note        TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_post_events_post ON post_events(post_id);

-- Provenance for every vendor fact that appears in generated content.
-- The validator re-fetches each slug and compares against this snapshot.
CREATE TABLE IF NOT EXISTS vendor_snapshots (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  slug           TEXT NOT NULL,
  business_name  TEXT NOT NULL,
  category_slug  TEXT,
  municipality   TEXT,
  rating_average REAL,
  rating_count   INTEGER,
  claimed        INTEGER NOT NULL DEFAULT 0,
  verified       INTEGER NOT NULL DEFAULT 0,
  snapshot       TEXT NOT NULL,
  captured_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_vendor_snapshots_slug ON vendor_snapshots(slug);

CREATE TABLE IF NOT EXISTS metrics (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id        TEXT NOT NULL,
  platform       TEXT NOT NULL,
  date           TEXT NOT NULL,
  reach          INTEGER NOT NULL DEFAULT 0,
  impressions    INTEGER NOT NULL DEFAULT 0,
  clicks         INTEGER NOT NULL DEFAULT 0,
  likes          INTEGER NOT NULL DEFAULT 0,
  comments       INTEGER NOT NULL DEFAULT 0,
  shares         INTEGER NOT NULL DEFAULT 0,
  saves          INTEGER NOT NULL DEFAULT 0,
  profile_visits INTEGER NOT NULL DEFAULT 0,
  raw            TEXT NOT NULL DEFAULT '{}',
  captured_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_metrics_post ON metrics(post_id);
CREATE INDEX IF NOT EXISTS idx_metrics_date ON metrics(date);

-- Registrations and enquiries attributed back to a campaign.
CREATE TABLE IF NOT EXISTS conversions (
  id           TEXT PRIMARY KEY,
  campaign_id  TEXT,
  post_id      TEXT,
  type         TEXT NOT NULL,
  session_id   TEXT,
  landing_url  TEXT,
  utm          TEXT NOT NULL DEFAULT '{}',
  vendor_slug  TEXT,
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_conversions_campaign ON conversions(campaign_id);
CREATE INDEX IF NOT EXISTS idx_conversions_type ON conversions(type);

-- A vendor short: the questions, the answers, the voice, the video.
CREATE TABLE IF NOT EXISTS shorts (
  id              TEXT PRIMARY KEY,
  vendor_slug     TEXT NOT NULL,
  vendor_name     TEXT NOT NULL,
  category_slug   TEXT,
  question        TEXT NOT NULL,
  options         TEXT NOT NULL DEFAULT '[]',
  answer_index    INTEGER NOT NULL DEFAULT 0,
  explanation     TEXT NOT NULL DEFAULT '',
  quizzes         TEXT NOT NULL DEFAULT '[]',
  scenes          TEXT NOT NULL DEFAULT '[]',
  state           TEXT NOT NULL DEFAULT 'DRAFT',
  media           TEXT NOT NULL DEFAULT '[]',
  duration        REAL,
  vendor_snapshot TEXT NOT NULL DEFAULT '{}',
  approved_by     TEXT,
  approved_at     TEXT,
  error           TEXT,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_shorts_state ON shorts(state);
CREATE INDEX IF NOT EXISTS idx_shorts_vendor ON shorts(vendor_slug);
`;

let db;

export function getDb() {
  if (!db) {
    ensureDirs();
    db = new DatabaseSync(PATHS.db);
    db.exec('PRAGMA journal_mode = WAL;');
    db.exec('PRAGMA foreign_keys = ON;');
    db.exec(SCHEMA);
    migrate(db);
  }
  return db;
}

/**
 * Brings a database that was created before a column existed up to date.
 * CREATE TABLE IF NOT EXISTS leaves an old table alone, so a new column has
 * to be added to it by hand.
 */
function migrate(db) {
  const columns = db.prepare('PRAGMA table_info(shorts)').all().map((c) => c.name);
  if (columns.length && !columns.includes('quizzes')) {
    db.exec("ALTER TABLE shorts ADD COLUMN quizzes TEXT NOT NULL DEFAULT '[]'");
  }
}

export function closeDb() {
  if (db) {
    db.close();
    db = undefined;
  }
}

/* ---------------------------------------------------------------- helpers */

export function all(sql, params = []) {
  return getDb().prepare(sql).all(...params);
}

export function get(sql, params = []) {
  return getDb().prepare(sql).get(...params);
}

export function run(sql, params = []) {
  return getDb().prepare(sql).run(...params);
}

export function tx(fn) {
  const d = getDb();
  d.exec('BEGIN');
  try {
    const result = fn();
    d.exec('COMMIT');
    return result;
  } catch (err) {
    d.exec('ROLLBACK');
    throw err;
  }
}

/* ------------------------------------------------------------- campaigns */

export function upsertCampaign(campaign) {
  run(
    `INSERT INTO campaigns (id, name, pillar, audience, objective, location_slug, category_slug, landing_path, utm_campaign, planned_date)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       name = excluded.name,
       pillar = excluded.pillar,
       audience = excluded.audience,
       objective = excluded.objective,
       location_slug = excluded.location_slug,
       category_slug = excluded.category_slug,
       landing_path = excluded.landing_path,
       utm_campaign = excluded.utm_campaign,
       planned_date = excluded.planned_date`,
    [
      campaign.id,
      campaign.name,
      campaign.pillar,
      campaign.audience,
      campaign.objective,
      campaign.locationSlug || null,
      campaign.categorySlug || null,
      campaign.landingPath,
      campaign.utmCampaign,
      campaign.plannedDate || null,
    ],
  );
  return campaign.id;
}

export function getCampaign(id) {
  return get('SELECT * FROM campaigns WHERE id = ?', [id]);
}

/* ----------------------------------------------------------------- posts */

const POST_JSON_FIELDS = ['hashtags', 'script', 'media', 'vendor_refs'];

/** campaign_id -> campaignId. The columns are snake_case; some callers read them camelCase. */
function camelize(key) {
  return key.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
}

export function rowToPost(row) {
  if (!row) return null;
  const post = { ...row };
  // Both spellings, so a caller reading `post.campaignId` and a caller reading
  // `post.campaign_id` get the same value. Without this the camelCase readers
  // silently got undefined - and an undefined id binds to nothing in SQLite.
  for (const [key, value] of Object.entries(row)) {
    const camel = camelize(key);
    if (camel !== key && post[camel] === undefined) post[camel] = value;
  }
  for (const f of POST_JSON_FIELDS) {
    try {
      post[f] = JSON.parse(post[f] || 'null');
    } catch {
      post[f] = null;
    }
  }
  return post;
}

export function insertPost(post) {
  run(
    `INSERT INTO posts (
       id, campaign_id, pillar, audience, platform, format, state, title, caption, hashtags,
       cta, link_url, utm_url, landing_path, utm_campaign, script, media, visual_brief, vendor_refs, fingerprint
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      post.id,
      post.campaignId || null,
      post.pillar,
      post.audience,
      post.platform,
      post.format,
      post.state,
      post.title,
      post.caption || '',
      JSON.stringify(post.hashtags || []),
      post.cta || '',
      post.linkUrl || null,
      post.utmUrl || null,
      post.landingPath || null,
      post.utmCampaign || null,
      JSON.stringify(post.script || {}),
      JSON.stringify(post.media || []),
      post.visualBrief || '',
      JSON.stringify(post.vendorRefs || []),
      post.fingerprint || null,
    ],
  );
  recordEvent(post.id, null, post.state, 'system', 'created');
  return post.id;
}

export function updatePost(id, fields) {
  const allowed = {
    campaignId: 'campaign_id',
    state: 'state',
    title: 'title',
    caption: 'caption',
    cta: 'cta',
    linkUrl: 'link_url',
    utmUrl: 'utm_url',
    landingPath: 'landing_path',
    utmCampaign: 'utm_campaign',
    visualBrief: 'visual_brief',
    postizPostId: 'postiz_post_id',
    scheduledAt: 'scheduled_at',
    publishedAt: 'published_at',
    error: 'error',
    fingerprint: 'fingerprint',
  };
  const sets = [];
  const params = [];
  for (const [key, column] of Object.entries(allowed)) {
    if (key in fields) {
      sets.push(`${column} = ?`);
      params.push(fields[key]);
    }
  }
  for (const field of POST_JSON_FIELDS) {
    if (field in fields) {
      sets.push(`${field} = ?`);
      params.push(JSON.stringify(fields[field]));
    }
  }
  if (!sets.length) return;
  sets.push("updated_at = datetime('now')");
  params.push(id);
  run(`UPDATE posts SET ${sets.join(', ')} WHERE id = ?`, params);
}

export function getPost(id) {
  return rowToPost(get('SELECT * FROM posts WHERE id = ?', [id]));
}

export function listPosts(filter = {}) {
  const where = [];
  const params = [];
  for (const [column, value] of Object.entries(filter)) {
    if (value === undefined || value === null) continue;
    where.push(`${column} = ?`);
    params.push(value);
  }
  const sql = `SELECT * FROM posts ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at DESC`;
  return all(sql, params).map(rowToPost);
}

/* ---------------------------------------------------------------- shorts */

const SHORT_JSON_FIELDS = ['options', 'quizzes', 'scenes', 'media', 'vendor_snapshot'];

export function rowToShort(row) {
  if (!row) return null;
  const short = { ...row };
  for (const [key, value] of Object.entries(row)) {
    const camel = camelize(key);
    if (camel !== key && short[camel] === undefined) short[camel] = value;
  }
  for (const field of SHORT_JSON_FIELDS) {
    let parsed = null;
    try {
      parsed = JSON.parse(short[field] || 'null');
    } catch {
      parsed = null;
    }
    short[field] = parsed;
    // The camelCase alias holds the raw column value, so it has to be
    // replaced too - otherwise the caller reads a JSON string, not an object.
    const camel = camelize(field);
    if (camel !== field) short[camel] = parsed;
  }
  return short;
}

export function insertShort(short) {
  const quizzes = short.quizzes || [];
  run(
    `INSERT INTO shorts (
       id, vendor_slug, vendor_name, category_slug, question, options, answer_index,
       explanation, quizzes, scenes, state, media, duration, vendor_snapshot
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      short.id,
      short.vendorSlug,
      short.vendorName,
      short.categorySlug || null,
      short.question,
      JSON.stringify(short.options || []),
      short.answerIndex ?? 0,
      short.explanation || '',
      JSON.stringify(quizzes),
      JSON.stringify(short.scenes || []),
      short.state || 'DRAFT',
      JSON.stringify(short.media || []),
      short.duration ?? null,
      JSON.stringify(short.vendorSnapshot || {}),
    ],
  );
  return short.id;
}

export function updateShort(id, fields) {
  const allowed = {
    state: 'state',
    question: 'question',
    explanation: 'explanation',
    answerIndex: 'answer_index',
    categorySlug: 'category_slug',
    duration: 'duration',
    approvedBy: 'approved_by',
    approvedAt: 'approved_at',
    error: 'error',
  };
  const sets = [];
  const params = [];
  for (const [key, column] of Object.entries(allowed)) {
    if (key in fields) {
      sets.push(`${column} = ?`);
      params.push(fields[key]);
    }
  }
  for (const field of SHORT_JSON_FIELDS) {
    if (field in fields) {
      sets.push(`${field} = ?`);
      params.push(JSON.stringify(fields[field]));
    }
  }
  if (!sets.length) return;
  sets.push("updated_at = datetime('now')");
  params.push(id);
  run(`UPDATE shorts SET ${sets.join(', ')} WHERE id = ?`, params);
}

export function getShort(id) {
  return rowToShort(get('SELECT * FROM shorts WHERE id = ?', [id]));
}

export function listShorts(filter = {}) {
  const where = [];
  const params = [];
  for (const [column, value] of Object.entries(filter)) {
    if (value === undefined || value === null) continue;
    where.push(`${column} = ?`);
    params.push(value);
  }
  const sql = `SELECT * FROM shorts ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at DESC`;
  return all(sql, params).map(rowToShort);
}

/* --------------------------------------------------------------- events */

export function recordEvent(postId, fromState, toState, actor = 'system', note = null) {
  run(
    'INSERT INTO post_events (post_id, from_state, to_state, actor, note) VALUES (?, ?, ?, ?, ?)',
    [postId, fromState, toState, actor, note],
  );
}

export function listEvents(postId) {
  return all('SELECT * FROM post_events WHERE post_id = ? ORDER BY id ASC', [postId]);
}

/* ------------------------------------------------------ vendor snapshots */

export function saveVendorSnapshot(snap) {
  run(
    `INSERT INTO vendor_snapshots
       (slug, business_name, category_slug, municipality, rating_average, rating_count, claimed, verified, snapshot)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      snap.slug,
      snap.businessName,
      snap.categorySlug || null,
      snap.municipality || null,
      snap.ratingAverage ?? null,
      snap.ratingCount ?? null,
      snap.claimed ? 1 : 0,
      snap.verified ? 1 : 0,
      JSON.stringify(snap.raw || {}),
    ],
  );
}

export function latestVendorSnapshot(slug) {
  const row = get(
    'SELECT * FROM vendor_snapshots WHERE slug = ? ORDER BY id DESC LIMIT 1',
    [slug],
  );
  if (!row) return null;
  return { ...row, snapshot: JSON.parse(row.snapshot || '{}') };
}

/* --------------------------------------------------------------- metrics */

export function insertMetrics(row) {
  run(
    `INSERT INTO metrics (post_id, platform, date, reach, impressions, clicks, likes, comments, shares, saves, profile_visits, raw)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      row.postId,
      row.platform,
      row.date,
      row.reach || 0,
      row.impressions || 0,
      row.clicks || 0,
      row.likes || 0,
      row.comments || 0,
      row.shares || 0,
      row.saves || 0,
      row.profileVisits || 0,
      JSON.stringify(row.raw || {}),
    ],
  );
}

/* ------------------------------------------------------------ conversions */

export function insertConversion(c) {
  run(
    `INSERT INTO conversions (id, campaign_id, post_id, type, session_id, landing_url, utm, vendor_slug)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO NOTHING`,
    [
      c.id,
      c.campaignId || null,
      c.postId || null,
      c.type,
      c.sessionId || null,
      c.landingUrl || null,
      JSON.stringify(c.utm || {}),
      c.vendorSlug || null,
    ],
  );
}
