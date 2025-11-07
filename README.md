# IT Helpdesk System

A complete IT Helpdesk ticketing system built with React and Supabase.

## Features

### User Features

- Sign up and login with email/password
- Create support tickets with title, description, and priority
- View all submitted tickets
- Edit and delete own tickets
- Real-time ticket status updates

### IT Staff Features

- Separate staff login/signup
- View all tickets from all users
- Update ticket status (Open → In Progress → Resolved)
- Filter tickets by status
- View user information (name, email, department)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings → API to get your credentials
3. Update `src/supabaseClient.js` with your Supabase URL and Anon Key

### 3. Create Database Tables

Run this SQL in your Supabase SQL Editor:

```sql
-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  role TEXT NOT NULL DEFAULT 'user',
  name TEXT NOT NULL,
  department TEXT,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create tickets table
CREATE TABLE tickets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'low',
  status TEXT NOT NULL DEFAULT 'open',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Staff can view all profiles" ON profiles
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'staff')
  );

-- Tickets policies
CREATE POLICY "Users can view own tickets" ON tickets
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create tickets" ON tickets
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own tickets" ON tickets
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own tickets" ON tickets
  FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Staff can view all tickets" ON tickets
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'staff')
  );

CREATE POLICY "Staff can update all tickets" ON tickets
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'staff')
  );
```

### 4. Run the Application

```bash
npm run dev
```

Visit `http://localhost:5173`

## User Roles

- **User (Employee)**: Can create, view, edit, and delete their own tickets
- **IT Staff**: Can view all tickets, update status, but cannot delete user tickets

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **State Management**: React Context API

## Project Structure

```
src/
├── components/
│   ├── Router.jsx          # Client-side routing
│   └── TicketModal.jsx     # Modal for creating/editing tickets
├── context/
│   └── AuthContext.jsx     # Authentication context
├── pages/
│   ├── LandingPage.jsx     # Welcome page
│   ├── UserLoginPage.jsx   # User login/signup
│   ├── StaffLoginPage.jsx  # Staff login/signup
│   ├── UserDashboard.jsx   # User ticket dashboard
│   └── StaffDashboard.jsx  # Staff ticket management
├── supabaseClient.js       # Supabase configuration
├── App.jsx                 # Root component
└── main.jsx               # Entry point
```
