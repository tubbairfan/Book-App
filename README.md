A full-stack Book Library Application built with React (frontend) and Node.js + Express + MongoDB (backend). 

Public book listing & book detail pages

Author can:
- Create, read, update, and delete books
- Manage their personal book collection

User authentication (register, login)
- CRUD operations for books
- Responsive UI 
- Pagination

1. Auth Routes
POST	/api/auth/register	{ username, email, password }	Register a new user
POST	/api/auth/login	{ email, password }	Login user & get JWT token
POST	/api/auth/verify-otp	{ email, otp }	Verify user email via OTP
POST	/api/auth/resend-otp	{ email }	Resend OTP

2. Book Routes
GET	/api/books/getbooks		Get all books (book title,authorname,description)
GET	/api/books/:id	Params: book id	Get single book details (book title,authorname,description)
POST	/api/books/createbook	{ title, description }	Create a new book
PUT	/api/books/:id	{ title, description }	Update book
DELETE	/api/books/:id	Params: book id	Delete book
