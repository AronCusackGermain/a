CREATE TABLE IF NOT EXISTS egresos (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  amount NUMERIC(12,2) NOT NULL,
  category TEXT,
  subcategory TEXT,
  doc_number TEXT,
  provider TEXT,
  en_cartola BOOLEAN DEFAULT false,
  comment TEXT,
  backup_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS registros_horas (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  hours NUMERIC(8,2) NOT NULL,
  category TEXT,
  subcategory TEXT,
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lecturas_medidores (
  id SERIAL PRIMARY KEY,
  property TEXT NOT NULL,
  meter_name TEXT NOT NULL,
  reading_date DATE NOT NULL,
  value NUMERIC(14,2) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS caminos (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  responsible TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ajustes_de_monto (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  property TEXT NOT NULL,
  amount NUMERIC(14,2) NOT NULL,
  concept TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS vehiculos_pesados (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  license_plate TEXT NOT NULL,
  tons NUMERIC(10,2) NOT NULL,
  property TEXT NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS infracciones (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  property TEXT NOT NULL,
  concept TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS propiedades (
  id SERIAL PRIMARY KEY,
  number TEXT NOT NULL,
  name TEXT NOT NULL,
  code TEXT,
  area TEXT,
  street TEXT,
  square_meters NUMERIC(10,2),
  email TEXT,
  water_actions TEXT,
  meter_series TEXT,
  empalme TEXT,
  kva_contracted NUMERIC(10,2),
  kva_installed NUMERIC(10,2),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS variables_globales (
  id SERIAL PRIMARY KEY,
  key TEXT NOT NULL,
  description TEXT,
  value TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS proveedores (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  document_number TEXT,
  contact TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS pagos (
  id SERIAL PRIMARY KEY,
  property TEXT NOT NULL,
  payment_date DATE NOT NULL,
  amount NUMERIC(14,2) NOT NULL,
  debt_before NUMERIC(14,2),
  debt_after NUMERIC(14,2),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  full_name TEXT,
  email TEXT,
  role TEXT,
  status TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS grupos_de_apps (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  modules TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS parametros (
  id SERIAL PRIMARY KEY,
  code TEXT NOT NULL,
  category TEXT,
  description TEXT,
  value TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS registros_horas (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  hours NUMERIC(8,2) NOT NULL,
  category TEXT,
  subcategory TEXT,
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
