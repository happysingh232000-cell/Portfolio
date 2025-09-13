# Happy Singh - Portfolio Website

A modern, responsive portfolio website showcasing skills, projects, and experience as a Computer Science student and developer.

## Features

- **Modern Design**: Clean, professional layout with animated elements
- **Responsive**: Fully responsive design that works on all devices
- **Interactive**: Smooth animations and hover effects
- **Fast**: Built with Vite for optimal performance
- **Accessible**: Follows web accessibility best practices

## Sections

- **Hero**: Introduction with social links and resume download
- **About**: Personal background and interests
- **Skills**: Technical skills and proficiencies
- **Projects**: Showcase of development projects
- **Education**: Academic background and achievements
- **Contact**: Contact information and form

## Technologies Used

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui with Radix UI primitives
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: TanStack Query
- **Form Handling**: React Hook Form with Zod validation

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Skills.tsx      # Skills section
│   ├── Projects.tsx    # Projects section
│   ├── Education.tsx   # Education section
│   ├── Contact.tsx     # Contact section
│   └── ...
├── pages/              # Page components
├── lib/                # Utility functions
└── App.tsx             # Main application component
```

## Customization

To customize this portfolio for your own use:

1. Update personal information in the Hero component
2. Modify the About section with your background
3. Update the Skills section with your technical skills
4. Replace projects in the Projects section
5. Update education details in the Education section
6. Modify contact information and social links

## Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service.

### Deployment Options

- **Vercel**: Connect your GitHub repository for automatic deployments
- **Netlify**: Drag and drop the `dist` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions for automated deployment
- **Firebase Hosting**: Deploy using Firebase CLI

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
