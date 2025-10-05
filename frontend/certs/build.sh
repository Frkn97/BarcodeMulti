apk add --no-cache openssl
openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout self.key -out self.crt -config openssl.cnf
