import http.server
import ssl

# Define the server's address and port
server_address = ('localhost', 8000)

# Create a handler to serve files from the current directory
handler = http.server.SimpleHTTPRequestHandler

# Create an SSL context
context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)

# Load the combined certificate and key file
context.load_cert_chain(certfile='cert.pem', keyfile='cert.pem')

# Create the HTTPS server with the SSL context
with http.server.HTTPServer(server_address, handler) as httpd:
    httpd.socket = context.wrap_socket(httpd.socket, server_side=True)
    print(f"Serving HTTPS on {server_address[0]} port {server_address[1]} (https://{server_address[0]}:{server_address[1]}/)")
    httpd.serve_forever()
