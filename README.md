# Goodwill AI Career Center

A modern, accessible career development platform designed specifically for Goodwill Industries participants. This virtual career center provides AI-powered tools to help individuals with special needs and diverse backgrounds achieve their career goals.

## 🌟 Features

### 🎯 Career Help Tools

#### 1. Resume Generator
- **Step-by-step guidance**: One input per screen for easy navigation
- **User-friendly prompts**: Simple questions about job goals, work experience, and skills
- **Professional output**: Clean, formatted resume with multiple export options
- **Accessibility**: Text-to-speech support and high contrast mode

#### 2. Job & Industry Skill Matching
- **Interactive assessment**: Quiz-style questions about interests, skills, and preferences
- **Accessibility considerations**: Dedicated section for accessibility needs
- **Personalized results**: Top job matches with detailed information
- **Career guidance**: Training recommendations and growth opportunities

#### 3. AI Career Coach
- **Encouraging tone**: Supportive, confidence-building responses
- **Quick questions**: Pre-built questions for common career concerns
- **Real-time chat**: Instant responses to career-related questions
- **Multilingual support**: English and Spanish language options

### 🏭 Industry Exploration

#### 10 Industry Categories
- **Child Care**: Working with children and families
- **Computers / IT**: Technology and computer systems
- **Customer Service**: Helping customers by phone or in person
- **Food Service**: Preparing and serving food
- **Housekeeping**: Keeping spaces clean and organized
- **Human Services**: Helping people who need support
- **Janitorial**: Cleaning and building maintenance
- **Office Work**: Administrative and office tasks
- **Retail Work**: Selling products in stores
- **Other Jobs**: Additional career options

#### Industry Detail Pages Include:
- **Overview**: Plain language descriptions
- **Sample Jobs**: Common positions in each industry
- **Required Skills**: Essential abilities for success
- **Certifications**: Helpful training and credentials
- **Salary Information**: Typical pay ranges
- **Growth Opportunities**: Career advancement paths
- **AI Chat**: Industry-specific career guidance

### ♿ Accessibility Features

#### Universal Design
- **Text-to-Speech**: Screen reader compatibility
- **High Contrast Mode**: Enhanced visibility for visual impairments
- **Large Buttons**: Minimum 44px touch targets
- **Language Toggle**: English/Spanish support
- **Font Size Options**: Normal, large, and extra-large text
- **Reduced Motion**: Respects user motion preferences
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Indicators**: Clear visual focus states

#### Mobile Optimization
- **Responsive Design**: Works on all screen sizes
- **Touch-Friendly**: Optimized for mobile interaction
- **Fast Loading**: Efficient performance on slower connections
- **Offline Capable**: Core features work without internet

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd goodwill-career-center
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: CSS with CSS Custom Properties (variables)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Accessibility**: Built-in ARIA support and semantic HTML
- **Text-to-Speech**: Web Speech API

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation and accessibility controls
│   ├── Footer.tsx      # Site footer with links
│   └── IndustryCard.tsx # Industry selection cards
├── contexts/           # React contexts
│   └── AccessibilityContext.tsx # Accessibility state management
├── pages/              # Main application pages
│   ├── HomePage.tsx    # Landing page with career tools
│   ├── ResumeGenerator.tsx # Step-by-step resume builder
│   ├── JobMatching.tsx # Interactive job matching assessment
│   ├── CareerCoach.tsx # AI chat interface
│   └── IndustryDetail.tsx # Detailed industry information
├── App.tsx             # Main application component
├── index.tsx           # Application entry point
└── index.css           # Global styles and CSS variables
```

## 🎨 Design System

### Color Palette
- **Primary Blue**: #0066CC (Goodwill brand)
- **Secondary Green**: #00CC66 (Success/positive)
- **Accent Orange**: #FF6600 (Call-to-action)
- **Neutral Grays**: Various shades for text and backgrounds

### Typography
- **Font Family**: Inter (Google Fonts)
- **Font Sizes**: Responsive scale from 14px to 48px
- **Line Heights**: Optimized for readability

### Spacing
- **Consistent Scale**: 4px, 8px, 16px, 24px, 32px, 48px
- **Responsive**: Adapts to screen size

## 🔧 Customization

### Adding New Industries
1. Update the industries object in `HomePage.tsx`
2. Add corresponding data in `IndustryDetail.tsx`
3. Include appropriate icons and descriptions

### Modifying AI Responses
1. Edit the response logic in `CareerCoach.tsx`
2. Update industry-specific responses in `IndustryDetail.tsx`
3. Test with various user inputs

### Styling Changes
1. Modify CSS variables in `index.css`
2. Update component-specific styles
3. Test accessibility features after changes

## 🌐 Deployment

### Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy automatically on git push

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts to deploy

### Other Platforms
The build output is standard static files that can be deployed to any web hosting service.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Test accessibility features
5. Commit your changes: `git commit -m 'Add feature'`
6. Push to the branch: `git push origin feature-name`
7. Submit a pull request

## 📋 Testing Checklist

### Accessibility Testing
- [ ] Screen reader compatibility
- [ ] Keyboard navigation
- [ ] High contrast mode
- [ ] Text-to-speech functionality
- [ ] Focus indicators
- [ ] Color contrast ratios

### Functionality Testing
- [ ] Resume generation
- [ ] Job matching assessment
- [ ] AI chat responses
- [ ] Industry navigation
- [ ] Language switching
- [ ] Mobile responsiveness

### Performance Testing
- [ ] Page load times
- [ ] Animation smoothness
- [ ] Memory usage
- [ ] Network requests

## 📞 Support

For technical support or questions about the Goodwill AI Career Center:

- **Email**: careers@goodwill.org
- **Phone**: 1-800-GOODWILL
- **Website**: Find a location near you

## 📄 License

This project is developed for Goodwill Industries International. All rights reserved.

## 🙏 Acknowledgments

- Goodwill Industries for the opportunity to serve their mission
- The accessibility community for guidance on inclusive design
- React and the open-source community for excellent tools
- All participants who provided feedback during development

---

**Made with ❤️ for the Goodwill community**
