# Putta Shivani - Portfolio

A modern, responsive portfolio website built with HTML, CSS, Bootstrap, and JavaScript.

## 🌟 Features

- **Responsive Design** - Works perfectly on all devices
- **Dark/Light Theme** - Toggle between themes
- **Smooth Animations** - Scroll-reveal effects and transitions
- **Professional Layout** - Clean, modern design
- **Contact Form** - Integrated contact functionality
- **SEO Optimized** - Meta tags and semantic HTML

## 🛠️ Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Framework:** Bootstrap 5
- **Icons:** Bootstrap Icons
- **Fonts:** Inter & Poppins (Google Fonts)
- **Features:** CSS Variables, Flexbox, Grid, Animations

## 📱 Sections

1. **Hero** - Introduction and call-to-action
2. **About** - Personal information and skills
3. **Skills** - Technical and soft skills with progress bars
4. **Soft Skills** - Personal attributes and capabilities
5. **Projects** - Portfolio of work and achievements
6. **Education** - Academic background and achievements
7. **Achievements** - Certifications and awards
8. **Contact** - Contact form and information

## 🚀 Deployment

### GitHub Pages (Recommended)

1. **Create Repository:**
   ```bash
   # Create new repository on GitHub
   # Name: portfolio or putta-shivani-portfolio
   # Make it Public
   ```

2. **Upload Files:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git remote add origin https://github.com/YOUR_USERNAME/REPOSITORY_NAME.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to Repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: main, Folder: / (root)
   - Save

4. **Your site will be available at:**
   `https://YOUR_USERNAME.github.io/REPOSITORY_NAME`

### Netlify (Alternative)

1. **Create netlify.toml:**
   ```toml
   [build]
     publish = "."
     command = ""

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

2. **Deploy:**
   - Connect GitHub account to Netlify
   - Choose repository
   - Deploy settings: Build command (empty), Publish directory: .
   - Deploy

## 📁 Project Structure

```
PortfolioAI/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Custom CSS styles
├── js/
│   └── main.js         # JavaScript functionality
├── assets/
│   └── photoAI.jpeg    # Profile photos
├── .gitignore          # Git ignore file
└── README.md           # Project documentation
```

## 🎨 Customization

### Personal Information
- Update name, email, phone in `index.html`
- Replace profile photos in `assets/` folder
- Modify skills, projects, and achievements

### Styling
- Edit CSS variables in `css/styles.css`
- Modify color scheme, fonts, and layouts
- Update animations and transitions

### Content
- Add/remove sections as needed
- Update project descriptions and links
- Modify contact information

## 🔧 Local Development

1. **Clone repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/REPOSITORY_NAME.git
   cd REPOSITORY_NAME
   ```

2. **Open in browser:**
   - Double-click `index.html`
   - Or use local server: `python -m http.server 8000`

3. **Make changes and test locally**

4. **Deploy updates:**
   ```bash
   git add .
   git commit -m "Updated portfolio content"
   git push
   ```

## 📞 Contact

- **Email:** puttashivani2003@gmail.com
- **Phone:** +91 9493692116
- **Location:** Hyderabad, India
- **GitHub:** [PuttaShivani](https://github.com/PuttaShivani)
- **LinkedIn:** [ShivaniPutta](https://linkedin.com/in/ShivaniPutta)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by Putta Shivani**



