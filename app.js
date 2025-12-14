import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  // 請填入你的 Firebase 配置
    apiKey: "AIzaSyDnoes6gBP21UIXMw1MyuFhhToqQrXMpcs",
    authDomain: "vibe-coding-week1-a8c08.firebaseapp.com",
    projectId: "vibe-coding-week1-a8c08",
    storageBucket: "vibe-coding-week1-a8c08.firebasestorage.app",
    messagingSenderId: "619033820320",
    appId: "1:619033820320:web:77561cef7ea794474addc5"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log('app loaded');

async function createCustomer(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    await addDoc(collection(db, "customers"), {
        name,
        email,
        phone,
        createdAt: serverTimestamp()
    });
    
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
    
    listCustomers();
}

async function listCustomers() {
    const querySnapshot = await getDocs(collection(db, "customers"));
    const customerList = document.getElementById('customerList');
    
    customerList.innerHTML = '';
    
    querySnapshot.forEach((doc) => {
        const data = doc.data();
        const li = document.createElement('li');
        li.textContent = `${data.name} | ${data.email} | ${data.phone}`;
        customerList.appendChild(li);
    });
}

document.getElementById('customerForm').addEventListener('submit', createCustomer);

listCustomers();