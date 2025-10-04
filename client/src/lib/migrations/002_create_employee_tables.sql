-- فایل: src/lib/migrations/002_create_employee_tables.sql
CREATE TABLE IF NOT EXISTS employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    national_id VARCHAR(10) UNIQUE NOT NULL,
    birth_date DATE NOT NULL,
    father_name VARCHAR(100) NOT NULL,
    gender VARCHAR(10) CHECK (gender IN ('male', 'female')) NOT NULL,
    military_status VARCHAR(20) CHECK (military_status IN ('completed', 'exempt', 'not_applicable')),
    military_exemption_reason TEXT,
    birth_place VARCHAR(100),
    profile_image TEXT,
    
    -- اطلاعات تماس
    mobile VARCHAR(11) NOT NULL,
    phone VARCHAR(11),
    email VARCHAR(100),
    address TEXT NOT NULL,
    postal_code VARCHAR(10),
    
    -- اطلاعات تحصیلی و شغلی
    education_level VARCHAR(50),
    institution VARCHAR(100),
    field_of_study VARCHAR(100),
    skills TEXT[] DEFAULT '{}',
    work_experience INTEGER DEFAULT 0,
    
    -- اطلاعات مالی
    bank_account VARCHAR(50),
    bank_name VARCHAR(100),
    insurance_number VARCHAR(20),
    
    -- سایر اطلاعات
    marital_status VARCHAR(10) CHECK (marital_status IN ('single', 'married')),
    children_count INTEGER DEFAULT 0,
    
    company_id UUID NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employee_previous_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    company VARCHAR(100) NOT NULL,
    position VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    leave_reason TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employee_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    file_url TEXT NOT NULL,
    uploaded_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_employees_company ON employees(company_id);
CREATE INDEX IF NOT EXISTS idx_employees_national_id ON employees(national_id);
CREATE INDEX IF NOT EXISTS idx_employees_code ON employees(code);