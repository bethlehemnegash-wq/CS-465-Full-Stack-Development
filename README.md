# CS-465-Full-Stack-Development
CS 465 Full Stack Development – Travlr Getaways Project
Bethlehem Negash 

## Architecture

**Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).**

Throughout this project, I worked with two different approaches to frontend development. The customer-facing application used Express.js, HTML, JavaScript, and Handlebars templates to render web pages on the server. The administrative application used Angular to create a single-page application (SPA), allowing administrators to interact with the application without requiring a full page reload. While both approaches communicate with the backend, Angular provides a more dynamic and component-based experience, whereas Express and Handlebars rely primarily on server-side rendering.

**Why did the backend use a NoSQL MongoDB database?**

MongoDB was used because its document-based structure provides flexibility when storing and managing trip information. Unlike relational databases, MongoDB does not require a rigid table structure. Its BSON document format integrates well with JavaScript and JSON-based applications. Using Mongoose also allowed me to define schemas, validate data, and manage database operations while maintaining consistency.

## Functionality

**How is JSON different from JavaScript and how does JSON tie together the frontend and backend development pieces?**

JavaScript is a programming language used to implement application logic, whereas JSON is a lightweight data format used to store and exchange information. Within Travlr Getaways, JSON connects the frontend and backend by providing a standardized format for transferring trip information through RESTful API requests and responses. This allows the Angular administrative application to communicate with the Express backend and display information retrieved from MongoDB.

**Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.**

One significant example of refactoring was separating the API from the customer-facing application by reorganizing the controllers, routes, and database models. I also replaced static trip data with information retrieved dynamically from MongoDB. These changes improved separation of concerns, maintainability, and scalability.

Additionally, reusable UI components, such as Angular trip cards and Handlebars header and footer partials, reduced code duplication and maintained consistency throughout the application. Reusable components also make future modifications more efficient because changes can be implemented in one location rather than across multiple pages.

## Testing

**Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.**

HTTP methods define the operations performed within a full stack application. GET retrieves information, POST creates records, PUT updates existing records, and DELETE removes records. API endpoints provide specific locations where the frontend communicates with the backend to perform these operations.

Throughout development, I used Postman and terminal-based testing to evaluate API responses and database connectivity. Adding security introduced another layer of complexity because protected endpoints require valid authentication tokens. Implementing Passport.js and JSON Web Tokens (JWTs) helped me understand how authentication and authorization protect administrative functionality. Effective testing requires evaluating successful requests alongside unsuccessful scenarios, including invalid credentials, missing tokens, and unauthorized access.

## Reflection

**How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?**

This course strengthened my understanding of how individual software components work together within a complete application. I gained practical experience in full stack architecture, database management, RESTful API development, authentication, debugging, version control, and system integration.

As a Director of Operations preparing to pursue my Master of Information and Cybersecurity at UC Berkeley, I recognize the importance of understanding how applications are built before evaluating how they can be secured. Implementing authentication and protected API endpoints reinforced my interest in security architecture and the importance of incorporating security throughout the software development lifecycle.

My professional background has taught me how to evaluate operational inefficiencies, manage complex systems, and identify areas for improvement. This course has allowed me to build upon those experiences from a technical perspective. Combining my operational leadership experience with software development and cybersecurity knowledge makes me a more versatile and marketable candidate within the technology industry.
