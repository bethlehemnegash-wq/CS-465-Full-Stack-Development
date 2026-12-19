# CS-465-Full-Stack-Development
CS 465 Full Stack Development – Travlr Getaways Project
**Bethlehem Negash 
## Project Overview

Travlr Getaways is a full stack web application designed to support both customer-facing and administrative operations. The application was developed using the MEAN stack, incorporating MongoDB, Express.js, Angular, and Node.js. Throughout this course, I implemented the frontend, backend, database integration, RESTful API, and authentication features to create a functional and secure application.

## Architecture

Throughout this project, I worked with different approaches to frontend development. The customer-facing application used Express.js, HTML, JavaScript, and Handlebars templates to render web pages on the server. The administrative application used Angular to create a single-page application (SPA), allowing administrators to interact with the application without requiring a full page reload. While both approaches communicate with the backend, Angular provides a more dynamic and component-based user experience.

MongoDB was selected as the backend database because its NoSQL document-based structure provides flexibility when storing and managing trip information. Its BSON document format also integrates well with JavaScript and JSON-based applications. Using Mongoose allowed me to establish schemas, validate data, and efficiently manage database operations.

## Functionality

JavaScript is a programming language used to implement application logic, while JSON is a lightweight data format used to store and exchange information. JSON connects the frontend and backend by providing a standardized format for transferring trip information through RESTful API requests and responses.

One significant example of code refactoring was separating the API from the customer-facing application by reorganizing the controllers, routes, and database models. I also replaced static trip data with information retrieved dynamically from MongoDB. These improvements strengthened the separation of concerns and made the application easier to maintain and scale. Reusable UI components, such as Angular trip cards and Handlebars partials, reduced code duplication, improved consistency, and simplified future updates.

## Testing

Testing a full stack application requires understanding how HTTP methods, API endpoints, and security mechanisms work together. GET requests retrieve information, POST requests create records, PUT requests update existing records, and DELETE requests remove records. Each endpoint must be tested to ensure that it returns the appropriate data and HTTP status codes.

During development, I used Postman and terminal-based testing to evaluate API responses and database connectivity. Adding authentication introduced another layer of complexity because protected endpoints required valid credentials and JSON Web Tokens (JWTs). Implementing Passport.js and JWT-based authentication helped me understand the importance of validating user identities, restricting unauthorized access, and protecting administrative operations. Testing must account for both successful requests and scenarios involving invalid credentials, missing tokens, or unauthorized access.

## Reflection

This course helped me develop a stronger understanding of how individual software components work together within a complete application. Rather than focusing exclusively on programming, I gained practical experience in application architecture, database management, API development, authentication, debugging, version control, and system integration.

As a Director of Operations transitioning further into technology and pursuing my Master of Information and Cybersecurity at UC Berkeley, I recognize the value of understanding how applications are built before evaluating how they can be secured. Implementing authentication and protected API endpoints strengthened my interest in security architecture and reinforced the importance of incorporating security throughout the software development lifecycle.

Completing this project has made me a more well-rounded and marketable candidate by strengthening my ability to approach technical challenges from both an operational and engineering perspective. I am more confident in my ability to develop, troubleshoot, and evaluate full stack applications while considering scalability, maintainability, and security.

## Development Technologies

- MongoDB and Mongoose
- Express.js
- Angular
- Node.js
- JavaScript and TypeScript
- HTML, CSS, and Handlebars
- RESTful APIs
- Passport.js and JSON Web Tokens
- Postman
- Git and GitHub
