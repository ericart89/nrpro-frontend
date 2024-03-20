# Image with Python installed
FROM python:3.9-slim

# Create an application directory
RUN mkdir -p /public

# Copy the code into the app directory
COPY ./ /public/

# Make it the main directory
WORKDIR /public/src

# Expose port 8000
EXPOSE 8000

# Start the HTTP server when the container starts
CMD ["python3", "-m", "http.server", "8000"]
