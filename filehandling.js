const express = require('express');
const app = express();

app.use(express.json());

const multer = require('multer');



// ✅ Storage for single file upload (stored in "uploads" folder)
const uploadSingleFile = multer({ dest: 'uploads/' });

// ✅ Storage for multiple files (stored in memory, e.g., for DB upload)
const storage = multer.memoryStorage();
const uploadMultiFile = multer({ storage: storage });

// ✅ Single file upload in folder
app.post('/upload', uploadSingleFile.single('logoPic'), (req, res) => {
  console.log("Uploaded File:", req.file);
  res.send('File uploaded successfully!');
});

// ✅ Multiple file upload (binary format for DB)
app.post('/file/upload', uploadMultiFile.any(), (req, res) => {
  try {
    console.log("Request Body:", req.body);
    console.log("Uploaded Files:", req.files);
    res.status(200).send('Upload successful!');
  } catch (err) {
    console.error("Upload Error:", err);
    res.status(500).send('Error uploading files.');
  }
});

// ✅ Fixed the typo "300e" → should be 3000
app.listen(3000, () => {
  console.log(" Server is running on port 3000");
});
