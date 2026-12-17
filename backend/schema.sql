CREATE TABLE IF NOT EXISTS votes (
  pair TEXT NOT NULL,
  side TEXT NOT NULL CHECK(side IN ('a','b','tie')),
  total INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(pair,side)
);
