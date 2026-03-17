
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
    getFirestore, 
    collection, 
    addDoc, 
    onSnapshot, 
    query, 
    orderBy 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBoVYA2n-PoK7ujemSZW5GlDiFVkrLoW7s",
  authDomain: "meutreino-87c42.firebaseapp.com",
  projectId: "meutreino-87c42",
  storageBucket: "meutreino-87c42.firebasestorage.app",
  messagingSenderId: "751950702889",
  appId: "1:751950702889:web:a06bce458d42e5bf186f38",
  measurementId: "G-H83XS21NJL"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const colRef = collection(db, "treinos");


const btnAdd = document.getElementById('btn-add');
const inputExercise = document.getElementById('exercise');
const inputReps = document.getElementById('reps');
const listElement = document.getElementById('exercise-list');

btnAdd.addEventListener('click', async () => {
    const nome = inputExercise.value;
    const repeticao = inputReps.value;

    if(nome && repeticao) {
        try {
            await addDoc(colRef, {
                nome: nome,
                repeticao: repeticao,
                criadoEm: new Date()
            });
            
            
            inputExercise.value = '';
            inputReps.value = '';
        } catch (error) {
            console.error("Erro ao salvar:", error);
        }
    } else {
        alert("Preencha todos os campos!");
    }
});

const q = query(colRef, orderBy("criadoEm", "desc"));

onSnapshot(q, (snapshot) => {
    listElement.innerHTML = "";
    if (snapshot.empty) {
        listElement.innerHTML = '<li class="empty-msg">Nenhum treino hoje! 💪</li>';
        return;
    }

    snapshot.docs.forEach(doc => {
        const dado = doc.data();
        const li = document.createElement('li');
        li.classList.add('exercise-item');
        
        li.innerHTML = `
            <div>
                <strong>${dado.nome}</strong>
                <span>${dado.repeticao}</span>
            </div>
            <span>✅</span>
        `;
        listElement.appendChild(li);
    });
});