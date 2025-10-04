-- فایل: src/lib/migrations/001_create_payroll_tables.sql
CREATE TABLE IF NOT EXISTS fiscal_years (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    month_count INTEGER DEFAULT 12,
    is_active BOOLEAN DEFAULT false,
    company_id UUID NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS fiscal_calendars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fiscal_year_id UUID REFERENCES fiscal_years(id),
    month_number INTEGER NOT NULL,
    month_name VARCHAR(20) NOT NULL,
    total_days INTEGER NOT NULL,
    work_days INTEGER NOT NULL,
    holidays JSONB DEFAULT '[]',
    daily_work_hours INTEGER DEFAULT 8,
    daily_work_minutes INTEGER DEFAULT 0,
    total_work_minutes INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fiscal_years_company ON fiscal_years(company_id);
CREATE INDEX IF NOT EXISTS idx_fiscal_calendars_year ON fiscal_calendars(fiscal_year_id);