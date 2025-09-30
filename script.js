import { auth, db } from "./firebase-config.js";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } 
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { collection, getDocs, doc, updateDoc, onSnapshot, setDoc } 
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Autenticação
const loginBtn = document.getElementById("login");
const registerBtn = document.getElementById("register");
const logoutBtn = document.getElementById("logout");

if (loginBtn) {
  loginBtn.addEventListener("click", async () => {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    await signInWithEmailAndPassword(auth, email, senha);
    window.location.href = "index.html";
  });
}

if (registerBtn) {
  registerBtn.addEventListener("click", async () => {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    await createUserWithEmailAndPassword(auth, email, senha);
    alert("Usuário cadastrado!");
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "login.html";
  });
}

// Controle de Vagas
const parking = document.getElementById("parking");
const livres = document.getElementById("livres");
const ocupadas = document.getElementById("ocupadas");

async function carregarVagas() {
  const vagasRef = collection(db, "vagas");

  // Listener em tempo real
  onSnapshot(vagasRef, (snapshot) => {
    parking.innerHTML = "";
    let countLivre = 0, countOcupada = 0;

    snapshot.forEach(docSnap => {
      const vaga = docSnap.data();
      const div = document.createElement("div");
      div.className = `vaga ${vaga.status}`;
      div.innerText = vaga.numero;

      div.addEventListener("click", async () => {
        const novoStatus = vaga.status === "livre" ? "ocupada" : "livre";
        await updateDoc(doc(db, "vagas", docSnap.id), { status: novoStatus });
      });

      if (vaga.status === "livre") countLivre++;
      if (vaga.status === "ocupada") countOcupada++;

      parking.appendChild(div);
    });

    livres.textContent = countLivre;
    ocupadas.textContent = countOcupada;
  });
}

if (parking) {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      carregarVagas();
    } else {
      window.location.href = "login.html";
    }
  });
}
