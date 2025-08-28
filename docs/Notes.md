Base URL: http://localhost:3000

[GET] /users               > 200 OK list users
[GET] /users/1             > 200 OK user 1
[GET] /users/45871         > 404 Not Found

[POST] /users              > 201 Created (body: { name, email, password })
[PUT]  /users/:id          > 200 OK update user
[DELETE] /users/:id        > 200 OK delete user

Swagger UI: http://localhost:3000/api

Auth:
- [POST] /auth/login       > 200 OK { access_token } with valid { email, password }
- Use Bearer token in Swagger Authorize to access protected routes

