const express = require('express');
const { Storage } = require('@google-cloud/storage');
const path = require('path');

const app = express();
const PORT = 3000;

// 1. Initialize Google Cloud Storage using your key file
const storage = new Storage({ keyFilename: 'gcp-key.json' });
const BUCKET_NAME = 'mb-climavision'; // <-- Change this to your bucket name

// 2. Serve your frontend webpage automatically
// This tells the server to look for an 'index.html' file in a folder named 'public'
app.use(express.static('public'));

// 3. The API endpoint that creates the Signed URL
app.get('/get-signed-url', async (req, res) => {
    try {
        const filename = req.query.filename;
        if (!filename) {
            return res.status(400).send('Filename is required');
        }

        // Give the file a unique name in your bucket to prevent overwriting
        const uniqueFilename = `uploads/${Date.now()}_${filename}`;
        
        const options = {
            version: 'v4',
            action: 'write',
            expires: Date.now() + 24 * 60 * 60 * 1000,
            contentType: 'application/octet-stream',
        };

        // Ask GCP to generate the unique upload link
        const [url] = await storage
            .bucket(BUCKET_NAME)
            .file(uniqueFilename)
            .getSignedUrl(options);

        // Send the link back to your web page
        res.json({ url: url });
        
    } catch (error) {
        console.error("Error generating Signed URL:", error);
        res.status(500).send('Internal Server Error');
    }
});

// 4. Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is successfully running at http://localhost:${PORT}`);
});
