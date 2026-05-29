# GCP Uploader

A simple, secure web application for uploading files directly to Google Cloud Storage (GCS) using Signed URLs.

## Features

- **Secure Direct Uploads**: Files are uploaded directly from the browser to GCS, bypassing the server and reducing load.
- **Signed URLs**: Backend generates temporary, secure links for uploads.
- **Minimalist UI**: Simple and intuitive frontend for file selection and status monitoring.

## Prerequisites

Before you begin, ensure you have the following:

1.  **Node.js**: Installed on your local machine.
2.  **Google Cloud Project**: A project with Cloud Storage enabled.
3.  **Service Account Key**: A JSON key file (`gcp-key.json`) for a service account with `Storage Object Admin` permissions.
4.  **GCS Bucket**: A bucket where files will be stored.

## Setup & Installation

1.  **Clone the repository**:
    ```bash
    git clone <your-repository-url>
    cd gcp-uploader
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Google Cloud Credentials**:
    - Place your service account JSON key file in the root directory and rename it to `gcp-key.json`.
    - **Warning**: Do not commit this file to source control.

4.  **Update Bucket Name**:
    - Open `server.js` and update the `BUCKET_NAME` constant with your actual bucket name:
      ```javascript
      const BUCKET_NAME = 'your-bucket-name';
      ```

5.  **Configure CORS on GCS Bucket**:
    - Use the provided `cors-json.json` to enable cross-origin requests for your bucket.
    - Run the following command using `gsutil`:
      ```bash
      gsutil cors set cors-json.json gs://your-bucket-name
      ```

## Usage

1.  **Start the server**:
    ```bash
    node server.js
    ```
2.  **Access the application**:
    - Open your browser and navigate to `http://localhost:3000`.
3.  **Upload a file**:
    - Select a file using the file input.
    - Click "Submit File" to upload.

## Project Structure

- `server.js`: Node.js Express server for generating signed URLs.
- `public/index.html`: Frontend interface for file uploads.
- `gcp-key.json`: (Required) Your Google Cloud service account key.
- `cors-json.json`: CORS configuration for your GCS bucket.
- `package.json`: Project dependencies and scripts.

## License

This project is licensed under the ISC License.
