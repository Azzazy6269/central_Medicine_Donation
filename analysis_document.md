**System Architecture & Security**
* Initiated the project and install some packages for logging and security

* Use Helmet to add security headers to the server to prevent attacks like Cross-Site Scripting (XSS), Clickjacking and others

* Use the CORS package to specify who can access the APIs

* Use Morgan package to show requests details

* Use XSS package to prevent cross site scripting

* Vulnerability to HTTP Parameter Pollution - HPP

* ErrorHandler and httpError
It distinguishs between different cases like whether it's development or production and whether it's operational error or not. It sends specific error structure in response and print suitable data in terminal depends on the cases. for example: 
in development it logs all errors in console and add error.stack to the error but in production we log only errors with statusCode > 500

* Implemented rateLimiter to prevent attacks like DOS and DDOS using `express-rate-limit`

* Used ESlint and jsconfig to discover undefined Variables, unused Var, wrong num of params and formatting bugs

* Used zod to validate requests data

* Implemented auth and admin modules using jwt and bcrypt packages. Donor and Hospital can register new accounts via same endpoint while admin must be registered via another authenticated endpoint and the creator must have Admin role

* Used nodemailer to implement email service

* Implemented donation module. Donor makes a request to donate, data of the donation will be saved in donation table wheter it's accepted or not then only accepted donations will be saved in stock table. used transction in donation logic so that if accepted medicine was saved in donation table and failed to be saved in stock table it will fail in both tables. errors in sending emails will not affect the flow.

* Implemented stock module to get all stock data by queries and to get summaries.

* applied genetic algorithm to distribute medicine over hospitals.