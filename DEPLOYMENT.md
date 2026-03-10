# Deployment Guide - Sentinel AI

## Local Development

### Quick Start
```bash
# Install dependencies
npm install

# Set up environment
echo "VITE_GEMINI_API_KEY=your_key_here" > .env.local

# Start dev server
npm run dev
```

The app will be available at `http://localhost:3000`

## Production Build

### Build for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Preview Production Build
```bash
npm run preview
```

## Deployment Platforms

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

**Environment Variables**:
- Set `VITE_GEMINI_API_KEY` in Vercel dashboard

### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

**netlify.toml**:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### GitHub Pages
```bash
# Update vite.config.ts
# base: '/sentinel-ai/'

npm run build
# Push dist folder to gh-pages branch
```

### Docker

**Dockerfile**:
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**Build & Run**:
```bash
docker build -t sentinel-ai .
docker run -p 3000:3000 -e VITE_GEMINI_API_KEY=your_key sentinel-ai
```

### AWS S3 + CloudFront

```bash
# Build
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name/

# Invalidate CloudFront
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

## Environment Variables

### Required
- `VITE_GEMINI_API_KEY`: Your Google Gemini API key

### Optional
- `VITE_API_BASE_URL`: Backend API endpoint (for future use)
- `VITE_APP_NAME`: Application name
- `VITE_APP_VERSION`: Version number

## Performance Optimization

### Before Deployment
```bash
# Check bundle size
npm run build

# Run type checking
npm run lint

# Test production build locally
npm run preview
```

### Optimization Tips
1. **Enable Gzip**: Most hosting platforms do this automatically
2. **Use CDN**: Serve static assets from CDN
3. **Cache Headers**: Set appropriate cache-control headers
4. **Minification**: Vite handles this automatically
5. **Code Splitting**: Already configured in Vite

## Security Checklist

- [ ] API keys in environment variables (never in code)
- [ ] HTTPS enabled on production
- [ ] CORS properly configured
- [ ] Content Security Policy headers set
- [ ] X-Frame-Options header set
- [ ] X-Content-Type-Options header set
- [ ] Referrer-Policy header set

### Security Headers (nginx example)
```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' https:; script-src 'self' 'unsafe-inline' https:;" always;
```

## Monitoring & Analytics

### Recommended Tools
- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **Google Analytics**: User analytics
- **Datadog**: Performance monitoring

### Integration Example (Sentry)
```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: process.env.NODE_ENV,
});
```

## Scaling Considerations

### Current Limits
- Single-user application
- Client-side processing
- No backend required

### For Multi-User Scaling
1. Add authentication system
2. Implement backend API
3. Add database for storing results
4. Implement user management
5. Add rate limiting
6. Implement caching layer

## Troubleshooting

### Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### API Key Issues
- Verify key is valid in Google Cloud Console
- Check environment variable is set correctly
- Ensure key has Gemini API access

### Performance Issues
- Check bundle size: `npm run build`
- Profile with Chrome DevTools
- Check network requests
- Monitor API response times

## Rollback Procedure

### Vercel
```bash
vercel rollback
```

### Netlify
- Use Netlify dashboard to deploy previous version

### Manual
```bash
# Keep previous builds
git tag v1.0.0
git push origin v1.0.0

# Rollback
git checkout v1.0.0
npm run build
# Deploy dist folder
```

## Maintenance

### Regular Tasks
- Update dependencies: `npm update`
- Security audit: `npm audit`
- Check for breaking changes
- Monitor error logs
- Review analytics

### Update Schedule
- Security patches: Immediately
- Minor updates: Monthly
- Major updates: Quarterly

## Support & Monitoring

### Health Checks
```bash
# Check if app is running
curl http://localhost:3000

# Check API connectivity
curl -X POST https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent
```

### Logs
- Check browser console for client errors
- Check server logs for API errors
- Monitor network requests in DevTools

---

**Last Updated**: 2024
**Status**: Production Ready ✅
