CREATE TABLE IF NOT EXISTS contact_submissions (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  service TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS portfolio_projects (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  media_url TEXT NOT NULL DEFAULT '',
  media_alt TEXT NOT NULL DEFAULT '',
  hue TEXT,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO portfolio_projects (name, category, description, media_alt, hue, sort_order)
VALUES
  ('Northbound Logistics', 'Web Applications', 'Fleet management dashboard with real-time tracking, route optimization, and driver coordination for a regional freight company.', 'Northbound Logistics fleet management dashboard', 'linear-gradient(135deg, #8a73ff, #2a1f5c)', 1),
  ('Aurelia Skincare', 'Graphic Design', 'Full brand identity system including logo, packaging design, social media templates, and retail signage for a luxury skincare line.', 'Aurelia Skincare brand identity and packaging', 'linear-gradient(135deg, #ff9e47, #6b3315)', 2),
  ('Pulse CRM Sync', 'AI Automation', 'Custom workflow connecting CRM, email marketing, and billing systems with real-time data synchronization.', 'Pulse CRM Sync automation workflow', 'linear-gradient(135deg, #c06aff, #3a1f5c)', 3),
  ('Hartline Realty', 'Web Applications', 'MLS listings platform with advanced map search, agent portal, and automated property data feeds for a mid-market brokerage.', 'Hartline Realty listings platform', 'linear-gradient(135deg, #5cb8ff, #1a2f5c)', 4),
  ('Marrow Coffee Co.', 'Graphic Design', 'Logo design, packaging system, retail signage, and brand guidelines for a specialty coffee roaster with two locations.', 'Marrow Coffee Co. packaging system', 'linear-gradient(135deg, #ffb35c, #6b4015)', 5),
  ('Onboard Ops', 'AI Automation', 'Automated employee onboarding pipeline across HR, payroll, communication, and knowledge management systems.', 'Onboard Ops workflow automation', 'linear-gradient(135deg, #5cffb0, #1a5c3a)', 6)
ON CONFLICT (name) DO NOTHING;
