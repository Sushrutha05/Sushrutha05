# Static Images & Resources Directory

This folder is the designated location for static assets like project screenshots, photos, diagrams, and logos.

---

## 📁 Recommended Organization

```
public/images/
├── projects/      # Project cover photos, architecture diagrams, screenshots
├── profile/       # Headshots, portraits
└── general/       # Backgrounds, textures, illustrations
```

---

## 🔗 How to Reference in Code

In Vite, files located inside `public/` are served at the root URL `/`.

### Example: Adding a Project Image

1. Place your image in:
   ```
   public/images/projects/my-project.png
   ```

2. Reference it in [`src/data/projects.js`](file:///d:/Sushrutha/Portfolio%20Site/src/data/projects.js):
   ```javascript
   {
       id: "my-project",
       title: "My Project",
       image: "/images/projects/my-project.png",
       imageFallback: "/source-prepped.png",
       // ...
   }
   ```

### Example: Updating Profile Picture

1. Place your portrait in:
   ```
   public/images/profile/headshot.png
   ```

2. Reference it in [`src/data/siteConfig.js`](file:///d:/Sushrutha/Portfolio%20Site/src/data/siteConfig.js):
   ```javascript
   profile: {
       portrait: "/images/profile/headshot.png",
       // ...
   }
   ```
