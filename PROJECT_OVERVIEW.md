# Project Overview

## Main Modules

- **app.router**: Central routing module for the application.
- **auth.controller**: Handles authentication-related logic.
- **user.controller**: Manages user-related operations.
- **message.controller**: Responsible for message handling.
- **emailTemplates**: Provides email template utilities.

## Architecture

- Built with Node.js and Express.
- Uses MongoDB via Mongoose for data persistence.
- Authentication managed with JWT and bcryptjs.
- Email functionality provided by nodemailer.
- File uploads handled by multer.
- Cloudinary integration for media storage.
- Input validation via Joi.

## Configuration

- Environment variables managed with dotenv.
- Package dependencies listed in `package.json` and locked in `package-lock.json`.

## Routing

- Centralized routing via `app.router`.
- Controllers handle business logic for authentication, users, and messages.

## Utilities

- Email templates and QR code generation utilities.

---

This overview provides a high-level summary of the project’s structure and main components.
