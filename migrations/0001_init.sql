-- D1 Schema for saifurrehman.cv leads & admin dashboard
-- Run: npx wrangler d1 migrations apply saifurrehman-cv-leads --remote

CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  service TEXT NOT NULL,
  price TEXT NOT NULL,
  source_page TEXT NOT NULL DEFAULT '/',
  details TEXT NOT NULL DEFAULT '',
  channel TEXT NOT NULL DEFAULT 'form', -- 'form' | 'whatsapp_click'
  status TEXT NOT NULL DEFAULT 'New',   -- 'New' | 'Contacted' | 'Paid' | 'In Progress' | 'Delivered'
  notes TEXT NOT NULL DEFAULT '',
  ip_hash TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_service ON leads(service);

CREATE TABLE IF NOT EXISTS rate_limits (
  ip_hash TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 1,
  window_start INTEGER NOT NULL
);
