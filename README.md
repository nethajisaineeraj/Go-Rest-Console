# 🖥️ Go Rest Console

A web-based REST API console that allows users to send **GET**, **POST**, and **PUT** requests dynamically and view the HTTP response status and body in real-time.  

---

## 📌 Tech Stack

- ⚡ **HTML**  
- 🎨 **CSS (Roboto Font)**  
- 💻 **JavaScript (Fetch API)**  

---

## 📂 Project Structure

- **HTML**: `index.html` – Form inputs for request URL, method, body, and display fields for response.  
- **CSS**: `styles.css` – Styling for form and output sections.  
- **JavaScript**: `script.js` – Handles form submission, validation, fetch requests, and response display.  

---

## 🚀 Features

- ✅ Input validation for **Request URL**  
- ✅ Dynamic HTTP **GET**, **POST**, and **PUT** requests using Fetch API  
- ✅ Displays **response status** and **response body** in real-time  
- ✅ Automatically formats JSON request and response objects  

---

## ⚙️ Usage Instructions

1. Open `.html` in a browser.  
2. Enter the API **Request URL**.  
3. Select the **Request Method** (GET, POST, PUT).  
4. If required, provide a **Request Body** (for POST/PUT).  
5. Click **Submit** to send the request.  
6. View the **Response Status** and **Response Body** in the output fields.  

---

## 🧩 Example Request Body for POST/PUT

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john.doe@example.com",
  "gender": "male",
  "status": "active"
}
```

---

## ⚡ Notes

- Ensure proper JSON formatting with double quotes for keys and values.  
- The console works with any REST API endpoint but uses `https://gorest.co.in/public-api/users` as the default for testing.  

---

## 🧑‍💻 Author  

**👤 Sai Neeraj Mahanthi**  

- GitHub: [nethajisaineeraj](https://github.com/nethajisaineeraj)
