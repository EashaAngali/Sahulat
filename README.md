# Sahulat – One App for Everyday Services

Sahulat is a responsive home services booking website 
developed for Saylani IT FemHack 2026.

The platform allows users to explore service providers,
search and filter services, view provider profiles, 
book services, and manage their bookings.

## Live Demo

https://sahulate.onrender.com

## GitHub Repository

https://github.com/EashaAngali/Sahulat

## Features

### Landing Page
- Responsive navigation bar with Sahulat branding
- Hero section with service search
- Four main service categories
- Home Services, Health, Bills & Top-ups, and Education
- Services gallery
- Customer testimonials section
- Professional footer

### Provider Listing
- Dynamic provider cards using the provided JSON dataset
- Search providers by name or service
- Filter providers by service category and area
- Display ratings, price ranges and verification badges

### Provider Profile
- Dynamic provider details
- Provider experience
- Service areas
- Ratings and verification status
- Estimated price range in PKR
- Book Now functionality

### Booking Form
- Customer name and phone number
- Service area selection
- Date and time slot selection
- Additional service notes
- JavaScript form validation
- Error and success messages

### My Bookings
- Save bookings using browser localStorage
- Display saved booking history
- Filter bookings by status
- Cancel pending bookings
- Booking statistics
- Pending, Confirmed, Completed and Cancelled status designs

### UI and Animations
- CSS scroll-driven animations
- Smooth hover transitions
- Fade-in and slide animations
- Image zoom effects
- Animated navigation links
- Responsive CSS Grid and Flexbox layouts

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- JSON
- Fetch API
- Browser localStorage
- Google Fonts – Inter
- Font Awesome
- Git and GitHub
- Render

## Design System

| Color | Hex Code |
|-------|----------|
| Sahulat Green | #1E7A3E |
| Fresh Green | #2E9B4F |
| Sahulat Blue | #1D5FA8 |
| Ink | #0F2A4A |
| Mint Surface | #F3F8F4 |
| White | #FFFFFF |

Font Family: Inter

The interface follows the Sahulat design system 
provided in the FemHack 2026 task paper.

## Project Structure

Sahulat/
│
├── index.html
├── README.md
│
├── css/
│   ├── style.css
│   └── pages.css
│
├── js/
│   ├── pages.js
│   ├── app.js
│   └── providers.json
│
├── img/
│   └── Service Images
│
└── pages/
    ├── providers.html
    ├── profile.html
    ├── booking.html
    └── bookings.html

## How to Run Locally

1. Clone the repository:

   git clone https://github.com/EashaAngali/Sahulat.git

2. Open the project folder in VS Code or WebStorm.

3. Start a local development server.

4. Open index.html through the local server.

5. Explore providers and create a booking.

A local server is required because the project uses
the Fetch API to retrieve JSON data.

## JavaScript Concepts Used

- DOM Manipulation
- Event Listeners
- Arrow Functions
- Array Methods: map, filter, find and forEach
- Template Literals
- Async/Await
- Fetch API
- URLSearchParams
- Regular Expressions
- JSON.parse and JSON.stringify
- localStorage
- Try-Catch Error Handling
- Dynamic Rendering

## Responsive Design

The website uses CSS media queries to support:

- Desktop: 1280px
- Tablet: 768px
- Mobile: 375px

CSS Grid and Flexbox are used to create flexible 
and responsive layouts.

## Data Source

The provider information is retrieved from the
synthetic Sahulat Data Pack provided by Saylani IT
for FemHack 2026.

The original provider data is transformed using
JavaScript map() and filter() methods.

## Screenshots

### Desktop View

Add desktop screenshot here.

### Tablet View

Add tablet screenshot here.

### Mobile View

Add mobile screenshot here.

## AI Tools Used

ChatGPT was used for:

- UI design assistance
- Code generation and organization
- JavaScript explanations
- Debugging and troubleshooting
- Responsive CSS improvements
- Animation implementation
- Deployment guidance
- README documentation

## Project Limitations

- This is a frontend prototype without a backend.
- Bookings are stored locally in the user's browser.
- Booking confirmation is not connected to a real provider.
- Customer testimonials are demonstration content.
- Service images are illustrative.
- Scroll-driven animations depend on browser support.

## Future Improvements

- User authentication
- Backend and database integration
- Real-time booking confirmation
- Dynamic customer reviews
- Online payment integration
- Urdu and English language support
- AI-powered service assistant

## Developed For

Saylani Mass IT Training (SMIT)

FemHack 2026

Modern Web & App Development – Basic Level

## Acknowledgements

Special thanks to Saylani IT and the FemHack 2026
organizers for providing the project requirements,
design system, and synthetic dataset.
