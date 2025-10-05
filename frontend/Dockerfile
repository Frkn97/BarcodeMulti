# Dockerfile
FROM nginx:1.27-alpine

# Nginx'in varsayılan yapılandırma dosyasını silin
RUN rm /etc/nginx/conf.d/default.conf

# Nginx yapılandırma dosyasını doğrudan oluşturun
RUN echo 'server { \
    listen 80; \
    server_name _; \
    return 301 https://$host:8443$request_uri; \
} \
\
server { \
    listen 8443 ssl http2; \
    listen [::]:8443 ssl http2; \
    server_name _; \
\
    ssl_certificate /etc/nginx/certs/nginx-selfsigned.crt; \
    ssl_certificate_key /etc/nginx/certs/nginx-selfsigned.key; \
\
    location / { \
        root /usr/share/nginx/html; \
        index index.html; \
    } \
\
    location /api/ { \
        proxy_pass http://barcode_backend:3000/; \
        proxy_set_header Host $host; \
        proxy_set_header X-Real-IP $remote_addr; \
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for; \
        proxy_set_header X-Forwarded-Proto $scheme; \
    } \
}' > /etc/nginx/conf.d/default.conf

# Statik dosyaları kopyalayın
COPY index.html /usr/share/nginx/html/
COPY styles.css /usr/share/nginx/html/

# Sertifikaları kopyalayın
COPY certs/ /etc/nginx/certs/

EXPOSE 80 443

COPY nginx.conf /etc/nginx/conf.d/