# Use nginx alpine for a lightweight image
FROM nginx:alpine

# Remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy application files to nginx html directory
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY app.js /usr/share/nginx/html/

# Copy demo files if they exist
COPY demo/ /usr/share/nginx/html/demo/ 2>/dev/null || true

# Expose port 80
EXPOSE 80

# Add metadata
LABEL maintainer="Christo D Wise <christodwise@example.com>"
LABEL description="NoteFlow - Modern Notepad Application"
LABEL version="1.0.0"

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
