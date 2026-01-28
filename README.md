# 🚀 AI App Assignment

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-blue)

## 📖 Overview
This project is an AI-powered web application designed to [INSERT BRIEF DESCRIPTION, e.g., analyze screenshots, classify images, or process data]. It provides a user-friendly interface for uploading content and visualizing the AI's output, backed by a robust REST API.

---

## 🔗 Live Demo
Check out the live website here:
### 👉 **[CLICK HERE TO VISIT WEBSITE](https://ai212-lab4-assignment-2024aib1008.onrender.com/)**

---

## ⚙️ How It Works
The application follows a standard Client-Server architecture integrated with an AI processing module.

### 1. The Workflow
1. **User Input:** The user accesses the website and interacts with the interface (e.g., uploading a screenshot or inputting text).
2. **API Request:** The frontend sends this data to the backend server via a REST API request (POST/GET).
3. **AI Processing:**
   * The server receives the data.
   * The data is pre-processed (e.g., resized or formatted).
   * It is passed to the **AI Model** (e.g., OpenAI, TensorFlow, or PyTorch model).
4. **Response Generation:** The AI generates a prediction or result.
5. **Visualization:** The backend sends the result back to the frontend, where it is displayed to the user in real-time.

### 2. Architecture Diagram
```mermaid
graph TD
    A[User / Client] -->|Uploads Data| B[Frontend UI]
    B -->|API Request| C[Backend Server]
    C -->|Process Data| D[AI Logic / Model]
    D -->|Return Result| C
    C -->|JSON Response| B
    B -->|Display Result| A
```

---



---

## 📮 Postman API Usage

We have provided a Postman Collection to help you test the backend endpoints independently of the frontend.

### Prerequisites
* Download and install [Postman](https://www.postman.com/downloads/).

### How to Import and Test
1. **Locate the Collection:** Find the file named `AI_App_Collection.json` in the `api_docs/` folder of this repository.
2. **Import to Postman:**
   * Open Postman.
   * Click the **Import** button.
   * Drag and drop the `.json` file.
3. **Configuration:**
   * If the API requires an API Key, go to the **Authorization** tab.
   * Select **Bearer Token** (or API Key) and paste your key.
4. **Running Requests:**
   * Select a request (e.g., `POST /api/students`).
   * Go to the **Body** tab.
   * Choose **form-data** if uploading a file.
   * Click **Send**.

### Sample Endpoints

| Method | Endpoint | Description |
|------|----------|-------------|
| GET | /api/status | Checks if the server is running |
| POST | /api/predict | Sends data to the AI model |
| GET | /api/history | Retrieves past predictions |

---

## 💻 Local Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

2. **Install Dependencies**
```bash
cd backend
npm install
# or
pip install -r requirements.txt
```

3. **Set up Environment Variables**
Create a `.env` file:
```env
PORT=5000
API_KEY=your_api_key_here
```

4. **Run the Server**
```bash
npm start
# or
python app.py
```

---

## 🤝 Contributing
Contributions are welcome! Please fork the repository and create a pull request.

## 📄 License
This project is licensed under the MIT License.
