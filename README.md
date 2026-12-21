# LANDEDYEG

A personalized settlement guide designed to help Permanent Residents settle in Edmonton.

> **Status:** MVP, a personal project that is still evolving.

## Overview

LANDEDYEG is a full-stack web application designed to help Permanent Residents settle in Edmonton. 
Users provide information about their family situation, language, employment, housing, transportation, community and career goals. Based on their answers, the application generates a personalized settlement action plan with practical steps organized by different stages of the settlement journey.

## Features

- User registration and authentication
- Personalized onboarding form for Permanent Residents
- Personalized settlement action plan
- Action plan organized into settlement phases
- Practical steps with tips and relevant resources
- Progress tracking by marking steps as completed
- Read-only profile view
- Conditional recommendations based on the user's situation

## Screenshots

![Landing page](docs/screenshots/landing.png)
![Onboarding form](docs/screenshots/form.png)
![Action plan dashboard](docs/screenshots/dashboard.png)

## Tech Stack

### Frontend

- React
- React Router
- Tailwind CSS
- DaisyUI

### Backend

- Python
- Django
- Django REST Framework

### Database

- PostgreSQL

### Development Tools

- VS Code
- Postman
- GitHub
- Git

## Project Structure

```text
LANDEDYEG/
├── backend/
│   ├── core/
│   ├── settlement/
│   ├── users/
│   ├── manage.py
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md

```
The project is divided into two main parts:

- **`backend/`**: Django REST API, authentication, database models, serializers, views and business logic.
- **`frontend/`**: React application containing the user interface, pages, components and API communication.


## How It Works
1. Create an account
Users create an account and log in securely.
2. Complete your profile
Users provide information about their family situation, language, employment, housing, transportation, community and career goals.
3. Generate a personalized plan
The application uses the user's profile information and predefined business rules to generate a personalized settlement action plan.
4. Follow your action plan
The plan is organized into different settlement phases, with practical steps, tips and resources.
5. Track your progress
Users can mark completed steps and keep track of their progress throughout their settlement journey.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Python
- Node.js and npm
- Git

### Backend

1. Clone the repository
2. Navigate to `backend/`
3. Create and activate a virtual environment 
4. Install the dependencies:
    Run `pip install -r requirements.txt`
5. Create a `.env` file based on `.env.example` and add the required environment variables
6. Run the database migrations:
     `py manage.py migrate`
7. Start the development server:
    Run `py manage.py runserver`

The backend API will be available at `http://127.0.0.1:8000/`

### Frontend

1. Open a new terminal.
2. Navigate to the `frontend/` directory.
3. Install the dependencies:
    run `npm install`
4. Start the development server:
    run `npm run dev`

The frontend will be available at the URL provided by Vite.

## Environment Variables

The backend uses environment variables for configuration and sensitive settings.

Create a `.env` file in the backend/ directory based on `.env.example` and provide the required values.

Do not commit your `.env` file or any sensitive credentials to the repository.

## API

All endpoints are under `/api/v1/`. Except registration and login, every endpoint
requires the header `Authorization: Token <token>`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/users/` | Register a new account |
| POST | `/auth/token/login/` | Log in and get a token |
| GET, POST | `/profile/` | Get or create the user's profile (creating it generates the action plan) |
| GET | `/action-plan/` | Get the action plan with its phases and steps |
| GET | `/phase/` | List the user's phases |
| GET | `/steps/` | List the user's steps |
| GET, PATCH | `/steps/<id>/` | Read a step or mark it as completed |

The API is built with Django REST Framework and uses token-based authentication.

## Business Logic

LANDEDYEG generates personalized settlement action plans using predefined business rules based on the user's profile.

The plan takes into account factors such as:

- Family situation
- English level and primary language
- Employment situation
- Savings and housing situation
- Transportation plan
- Community network
- Credential recognition needs
- Resume assistance needs
- Education goals

The generated action plan is organized into four settlement phases:

- First 72 Hours
- Week 1-2
- Week 2-4
- Month 1-6

## Security Notes and Known Limitations

- Step endpoints check that a step belongs to the authenticated user (covered by automated tests).
- For now, the authentication token is stored in `localStorage`. I plan to refactor this before any production use.
- The app runs in development mode (`DEBUG = True`) and is not production-ready.
- Automated tests currently cover step access control only.

## Running the Tests

From the `backend/` directory:

    py manage.py test settlement

## Future Improvements

- Expand automated tests (currently limited to step access control) to the rest of the API and the plan-generation rules.
- Allow users to update their profile and regenerate their settlement action plan based on their updated information.
- Expand the library of settlement resources and relevant links.
- Introduce settlement mentors who can provide guidance and support to newcomers.
- Build a community feature where users can connect, share experiences and support each other.
- Add a dedicated completed tasks section so users can track their progress while keeping the main dashboard focused on outstanding tasks.
- Continue improving the personalization and usefulness of settlement recommendations.


## Author

Blandine Deliota
[GitHub](https://github.com/Blandinetech) · [LinkedIn](https://www.linkedin.com/in/blandinetech/)