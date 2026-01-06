/*
  # Create Hedamo Disclosure Platform Schema

  1. New Tables
    - `producers`
      - `id` (uuid, primary key)
      - `name` (text) - Producer/company name
      - `created_at` (timestamptz) - Record creation timestamp
    
    - `products`
      - `id` (uuid, primary key)
      - `name` (text) - Product name
      - `category` (text) - Product category
      - `producer_id` (uuid) - Foreign key to producers
      - `status` (text) - Disclosure status: Draft, Submitted, Published
      - `last_updated` (timestamptz) - Last modification timestamp
      - `created_at` (timestamptz) - Record creation timestamp
    
    - `product_versions`
      - `id` (uuid, primary key)
      - `product_id` (uuid) - Foreign key to products
      - `version_number` (integer) - Version sequence number
      - `status` (text) - Status at this version
      - `declared_on` (timestamptz) - Declaration date
      - `evidence_attached` (boolean) - Whether evidence files are attached
      - `evidence_count` (integer) - Number of evidence files
      - `notes` (text) - Version notes or changes
      - `created_at` (timestamptz) - Version creation timestamp

  2. Security
    - Enable RLS on all tables
    - Add public read-only policies (disclosure platform is public)
    - Future: Add authenticated policies for data management
*/

CREATE TABLE IF NOT EXISTS producers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  producer_id uuid NOT NULL REFERENCES producers(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'Draft',
  last_updated timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS product_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  version_number integer NOT NULL,
  status text NOT NULL,
  declared_on timestamptz NOT NULL,
  evidence_attached boolean DEFAULT false,
  evidence_count integer DEFAULT 0,
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE producers ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_versions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view all producers"
  ON producers FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can view all products"
  ON products FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can view all product versions"
  ON product_versions FOR SELECT
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_products_producer ON products(producer_id);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_product_versions_product ON product_versions(product_id);
