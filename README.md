# Presentation LMS

A mobile-based Learning Management System designed to help students upload, organize, search, and access academic presentation files in one place.

Presentation LMS provides a centralized space for managing presentation materials, making it easier for students to keep their academic files organized and accessible.

## Features

- **User Authentication** – Register, log in, and securely access a personal account.
- **Dashboard** – View recent uploads and get an overview of stored presentations.
- **File Upload** – Upload academic presentation files in PDF, PPT, and PPTX formats.
- **Subject Categorization** – Organize presentations according to their respective subjects.
- **Search and Filtering** – Find presentations using their title, filename, or subject category.
- **File Access** – Open uploaded presentations through generated file links.
- **File Management** – View and delete previously uploaded presentations.
- **Profile Management** – View and update personal information, including name and university.

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and build environment |
| TypeScript | Application programming language |
| Expo Router | Screen navigation and routing |
| Supabase | Backend services and authentication |
| PostgreSQL | Database management |
| Supabase Storage | Presentation file storage |

## Getting Started

### Prerequisites

- Node.js and npm
- Expo Go installed on an Android or iOS device
- A Supabase project

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/BirbNero/INTE301_Project2.git
   ```

2. Navigate to the project directory:

   ```bash
   cd INTE301_Project2
   ```

3. Install the project dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file using `.env.example` as a reference.

5. Add your Supabase project URL and publishable key using the environment variable names expected by the application.

6. Start the Expo development server:

   ```bash
   npx expo start
   ```

7. Scan the QR code using Expo Go to run the application on your device.

## Backend Configuration

The application uses Supabase for authentication, database operations, and file storage.

The backend includes the following:

- **profiles** – Stores user information such as full name and university.
- **presentations** – Stores presentation metadata, including title, subject, filename, file path, and upload date.
- **presentations Storage Bucket** – A private storage bucket that holds uploaded presentation files.

Row Level Security (RLS) policies are used to restrict access to user-specific records and files.

## Project Structure

```text
INTE301_Project2/
??? app/              # Application screens and navigation
??? assets/           # Application assets
??? components/       # Reusable UI components
??? constants/        # Colors, themes, and shared constants
??? data/             # Sample and static data
??? hooks/            # Custom React hooks
??? lib/              # Supabase client and helper functions
??? types/            # TypeScript type definitions
??? .env.example      # Environment variable template
??? package.json      # Project dependencies and scripts
```

## Future Improvements

Possible future improvements include additional file preview options, improved file organization, and expanded user and course management features.

## Project Information

**Course:** INTE 301 – System Integration

**Project:** Presentation LMS

**Repository:** [INTE301_Project2](https://github.com/BirbNero/INTE301_Project2)