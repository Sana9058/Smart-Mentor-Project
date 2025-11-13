// import { auth, db } from "./firebase-config.js";
// import { 
//     createUserWithEmailAndPassword, 
//     signInWithEmailAndPassword,
//     onAuthStateChanged,
//     signOut
// } from "https://www.gstatic.com/firebasejs/10.2.0/firebase-auth.js";
// import { 
//     doc, 
//     setDoc, 
//     getDoc,
//     collection,
//     query,
//     where,
//     getDocs,
//     addDoc,
//     updateDoc,
//     deleteDoc
// } from "https://www.gstatic.com/firebasejs/10.2.0/firebase-firestore.js";

// // --- DOM ELEMENTS ---
// const landingPanel = document.getElementById('landing');
// const dashboardPanel = document.getElementById('dashboard');
// const registerBtn = document.getElementById('registerBtn');
// const loginBtn = document.getElementById('loginBtn');
// const logoutBtn = document.getElementById('logoutBtn');
// const nameInput = document.getElementById('nameInput');
// const emailInput = document.getElementById('emailInput');
// const passwordInput = document.getElementById('passwordInput');
// const studentView = document.getElementById('studentView');
// const teacherView = document.getElementById('teacherView');
// const adminView = document.getElementById('adminView');
// const teacherSelect = document.getElementById('teacherSelect');
// const dateInput = document.getElementById('dateInput');
// const slotSelect = document.getElementById('slotSelect');
// const bookBtn = document.getElementById('bookBtn');
// const studentAppointmentsContainer = document.getElementById('studentAppointments');
// const teacherAppointmentsContainer = document.getElementById('teacherAppointments');
// const availDateInput = document.getElementById('availDate');
// const availFromInput = document.getElementById('availFrom');
// const availToInput = document.getElementById('availTo');
// const addSlotBtn = document.getElementById('addSlotBtn');
// const teacherSlotsContainer = document.getElementById('teacherSlots');
// const toast = document.getElementById('toast');

// // --- GLOBAL STATE ---
// let currentUser = null;
// let currentUserRole = null;
// // APPOINTMENT_DURATION_MINUTES ab use nahi ho raha hai, kyunki splitting logic hata diya gaya hai.
// // const APPOINTMENT_DURATION_MINUTES = 30; 

// // --- UTILITY FUNCTIONS ---

// // Show toast notification
// function showToast(message, duration = 3000) {
//     toast.textContent = message;
//     toast.classList.remove('hidden');
//     setTimeout(() => {
//         toast.classList.add('hidden');
//     }, duration);
// }

// // Format date and time for display
// function formatDate(timestamp) {
//     const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
//     return date.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' });
// }

// function formatTime(timestamp) {
//     const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
//     return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
// }

// function getTodayDateString() {
//     return new Date().toISOString().split('T')[0];
// }

// // --- VIEW MANAGEMENT ---

// function toggleViews(isLoggedIn) {
//     if (isLoggedIn) {
//         landingPanel.classList.add('hidden');
//         dashboardPanel.classList.remove('hidden');
//         document.getElementById('nav-dashboard').classList.remove('hidden');
//     } else {
//         landingPanel.classList.remove('hidden');
//         dashboardPanel.classList.add('hidden');
//         document.getElementById('nav-dashboard').classList.add('hidden');
//         studentView.classList.add('hidden');
//         teacherView.classList.add('hidden');
//         adminView.classList.add('hidden');
//     }
// }

// function renderDashboard(role) {
//     studentView.classList.add('hidden');
//     teacherView.classList.add('hidden');
//     adminView.classList.add('hidden');

//     if (role === 'student') {
//         studentView.classList.remove('hidden');
//         loadStudentFeatures();
//     } else if (role === 'teacher') {
//         teacherView.classList.remove('hidden');
//         loadTeacherFeatures();
//     } else if (role === 'admin') { 
//         adminView.classList.remove('hidden');
//         loadAdminFeatures();
//     }

//     document.getElementById('displayRole').textContent = role.toUpperCase();
// }

// async function fetchUserData(user) {
//     const userDocRef = doc(db, "users", user.uid);
//     const userDocSnap = await getDoc(userDocRef);

//     if (userDocSnap.exists()) {
//         const userData = userDocSnap.data();
//         document.getElementById('displayName').textContent = userData.name || user.email;
//         document.getElementById('displayEmail').textContent = user.email;
//         currentUserRole = userData.role;
//         renderDashboard(currentUserRole); 
//     } else {
//         showToast("Error: User data missing in database. Logging out.", 5000);
//         await signOut(auth); 
//     }
// }

// // --- AUTHENTICATION HANDLERS ---

// onAuthStateChanged(auth, (user) => {
//     currentUser = user;
//     if (user) {
//         toggleViews(true);
//         fetchUserData(user);
//     } else {
//         toggleViews(false);
//         currentUserRole = null;
//     }
//     loadMotivationQuote();
// });


// registerBtn.addEventListener('click', async () => {
//     const email = emailInput.value;
//     const password = passwordInput.value;
//     const name = nameInput.value;
//     const role = document.querySelector('input[name="role"]:checked').value;

//     if (!email || !password || password.length < 6 || !name) {
//         showToast("Please fill all fields correctly (Password must be 6+ chars)");
//         return;
//     }

//     try {
//         const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//         const user = userCredential.user;

//         await setDoc(doc(db, "users", user.uid), {
//             uid: user.uid,
//             name: name,
//             email: email,
//             role: role,
//             createdAt: new Date(),
//         });

//         showToast("Registration Successful! Welcome.");
//     } catch (error) {
//         console.error(error);
//         showToast("Error during registration: " + error.message, 5000);
//     }
// });

// loginBtn.addEventListener('click', async () => {
//     const email = emailInput.value;
//     const password = passwordInput.value;
    
//     if (!email || !password) {
//         showToast("Please enter email and password.");
//         return;
//     }

//     try {
//         await signInWithEmailAndPassword(auth, email, password);
//         showToast("Login Successful!");
//     } catch (error) {
//         console.error(error);
//         showToast("Error during login: " + error.message, 5000);
//     }
// });

// logoutBtn.addEventListener('click', async () => {
//     try {
//         await signOut(auth);
//         showToast("Logged out successfully.");
//     } catch (error) {
//         console.error("Logout Error:", error);
//     }
// });

// // --- MOTIVATION CARD (Static) ---
// function loadMotivationQuote() {
//     const quotes = [
//         { q: "The mind is not a vessel to be filled, but a fire to be kindled.", a: "Plutarch" },
//         { q: "Believe you can and you're halfway there.", a: "Theodore Roosevelt" },
//         { q: "Education is the most powerful weapon which you can use to change the world.", a: "Nelson Mandela" }
//     ];
//     const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
//     document.getElementById('motivationQuote').textContent = `"${randomQuote.q}"`;
//     document.getElementById('motivationMeta').textContent = `— ${randomQuote.a}`;
// }

// // --- TEACHER FEATURES ---

// function loadTeacherFeatures() {
//     availDateInput.min = getTodayDateString();
//     loadTeacherAvailability();
//     loadTeacherAppointments();
// }

// // FIX: Splitting logic removed, now adds a single, full range slot
// addSlotBtn.addEventListener('click', async () => {
//     if (!currentUser) return;

//     const date = availDateInput.value;
//     const fromTime = availFromInput.value;
//     const toTime = availToInput.value;

//     if (!date || !fromTime || !toTime) {
//         showToast("Please select Date, From, and To times.");
//         return;
//     }

//     const startTime = new Date(`${date}T${fromTime}:00`);
//     const endTime = new Date(`${date}T${toTime}:00`);

//     if (startTime >= endTime) {
//         showToast("End time must be after start time.");
//         return;
//     }

//     try {
//         // Single slot add karein, bina splitting ke
//         await addDoc(collection(db, "availability"), {
//             teacherId: currentUser.uid,
//             startTime: startTime, 
//             endTime: endTime,     
//             isBooked: false,
//             dateString: date 
//         });

//         showToast(`Slot added successfully: ${fromTime} to ${toTime} on ${date}.`);
//         loadTeacherAvailability(); 
//     } catch (error) {
//         console.error("Error adding slot:", error);
//         showToast("Error adding slot.", 4000);
//     }
// });
// // END FIX

// async function loadTeacherAvailability() {
//     if (!currentUser || currentUserRole !== 'teacher') return;

//     teacherSlotsContainer.innerHTML = 'Loading slots...';

//     const q = query(
//         collection(db, "availability"),
//         where("teacherId", "==", currentUser.uid)
//     );
    
//     const querySnapshot = await getDocs(q);
//     teacherSlotsContainer.innerHTML = '';
//     const template = document.getElementById('slotTpl');

//     querySnapshot.forEach((docSnap) => {
//         const slot = docSnap.data();
//         const clone = template.content.cloneNode(true);
//         const startTimeStr = formatTime(slot.startTime);
//         const endTimeStr = formatTime(slot.endTime);
        
//         // Display slot as full range
//         clone.querySelector('.slot-time').textContent = `${formatDate(slot.startTime)} - ${startTimeStr} to ${endTimeStr}`;
        
//         const removeBtn = clone.querySelector('.remove-slot');
//         removeBtn.dataset.slotId = docSnap.id;
//         removeBtn.addEventListener('click', async (e) => {
//             const slotId = e.target.dataset.slotId;
//             try {
//                 await deleteDoc(doc(db, "availability", slotId));
//                 showToast("Slot removed.");
//                 loadTeacherAvailability(); 
//             } catch (error) {
//                 console.error("Error removing slot:", error);
//                 showToast("Error removing slot.", 4000);
//             }
//         });

//         teacherSlotsContainer.appendChild(clone);
//     });

//     if (querySnapshot.empty) {
//         teacherSlotsContainer.textContent = 'No availability slots added yet.';
//     }
// }

// async function loadTeacherAppointments() {
//     if (!currentUser || currentUserRole !== 'teacher') return;
//     teacherAppointmentsContainer.innerHTML = 'Loading requests...';

//     const q = query(
//         collection(db, "appointments"),
//         where("teacherId", "==", currentUser.uid)
//     );

//     const querySnapshot = await getDocs(q);
//     teacherAppointmentsContainer.innerHTML = '';
//     const template = document.getElementById('appointmentTpl');

//     if (querySnapshot.empty) {
//         teacherAppointmentsContainer.textContent = 'No incoming appointment requests.';
//         return;
//     }

//     const promises = querySnapshot.docs.map(async (docSnap) => {
//         const appt = docSnap.data();
//         const studentDoc = await getDoc(doc(db, "users", appt.studentId));
//         const studentName = studentDoc.exists() ? studentDoc.data().name : 'Unknown Student';
        
//         const clone = template.content.cloneNode(true);
//         const controls = clone.querySelector('.controls');
        
//         clone.querySelector('.who').textContent = `Student: ${studentName}`;
//         clone.querySelector('.meta').innerHTML = `Time: ${formatDate(appt.slotTime)} @ ${formatTime(appt.slotTime)}<br>Topic: ${appt.topic}`;
        
//         const statusEl = clone.querySelector('.status');
//         statusEl.textContent = appt.status;
//         statusEl.className = `status ${appt.status.toLowerCase()}`;
        
//         if (appt.status === 'Pending') {
//             const approveBtn = document.createElement('button');
//             approveBtn.textContent = 'Approve';
//             approveBtn.className = 'primary small-btn';
//             approveBtn.addEventListener('click', () => updateAppointmentStatus(docSnap.id, 'Approved', appt.slotId));
            
//             const rejectBtn = document.createElement('button');
//             rejectBtn.textContent = 'Reject';
//             rejectBtn.className = 'danger small-btn';
//             rejectBtn.addEventListener('click', () => updateAppointmentStatus(docSnap.id, 'Rejected', appt.slotId));

//             controls.appendChild(approveBtn);
//             controls.appendChild(rejectBtn);
//         } else {
//             controls.textContent = ''; 
//         }

//         return clone;
//     });

//     const appointmentElements = await Promise.all(promises);
//     appointmentElements.forEach(el => teacherAppointmentsContainer.appendChild(el));
// }

// async function updateAppointmentStatus(apptId, newStatus, slotId) {
//     try {
//         await updateDoc(doc(db, "appointments", apptId), {
//             status: newStatus,
//             updatedAt: new Date()
//         });
        
//         if (newStatus === 'Approved') {
//              await updateDoc(doc(db, "availability", slotId), {
//                 isBooked: true,
//             });
//         }

//         showToast(`Appointment ${newStatus}.`);
//         loadTeacherAppointments(); 
        
//     } catch (error) {
//         console.error(`Error updating appointment to ${newStatus}:`, error);
//         showToast("Error updating appointment.", 4000);
//     }
// }

// // --- ADMIN FEATURES (UPDATED) ---

// async function loadAdminFeatures() {
//     if (currentUserRole !== 'admin') return;

//     document.getElementById('totalBookings').textContent = 'Total bookings: Loading...';
//     document.getElementById('mostActiveTeacher').textContent = 'Most active teacher: Loading...'; 
//     document.getElementById('allAppointments').innerHTML = 'Loading all appointments...';

//     try {
//         const q = query(collection(db, "appointments"));
//         const querySnapshot = await getDocs(q);
        
//         document.getElementById('totalBookings').textContent = `Total bookings: ${querySnapshot.size}`;
//         document.getElementById('allAppointments').innerHTML = '';
        
//         const template = document.getElementById('appointmentTpl');
        
//         // --- LOGIC FOR MOST ACTIVE TEACHER ---
//         const teacherBookingCounts = {}; // { teacherId: count }
//         const teacherNameCache = {}; 
//         let mostActiveTeacherId = null;
//         let maxBookings = 0;

//         if (!querySnapshot.empty) {
            
//             // Step 1: Count bookings per teacher (only CONFIRMED/Approved bookings)
//             querySnapshot.docs.forEach(docSnap => {
//                 const appt = docSnap.data();
//                 const teacherId = appt.teacherId;
                
//                 // Only count approved bookings for "Active Teacher" stat
//                 if (appt.status === 'Approved') { 
//                     teacherBookingCounts[teacherId] = (teacherBookingCounts[teacherId] || 0) + 1;

//                     if (teacherBookingCounts[teacherId] > maxBookings) {
//                         maxBookings = teacherBookingCounts[teacherId];
//                         mostActiveTeacherId = teacherId;
//                     }
//                 }
//             });
            
//             // Step 2: Fetch name of the most active teacher
//             if (mostActiveTeacherId) {
//                 const teacherDoc = await getDoc(doc(db, "users", mostActiveTeacherId));
//                 if (teacherDoc.exists()) {
//                     const teacherName = teacherDoc.data().name;
//                     document.getElementById('mostActiveTeacher').textContent = `Most active teacher: ${teacherName} (${maxBookings} confirmed bookings)`;
//                     teacherNameCache[mostActiveTeacherId] = teacherName;
//                 } else {
//                     document.getElementById('mostActiveTeacher').textContent = 'Most active teacher: Data Missing';
//                 }
//             } else {
//                  document.getElementById('mostActiveTeacher').textContent = 'Most active teacher: None yet (0 confirmed bookings)';
//             }
            
//             // Step 3: Render All Appointments List
//             const promises = querySnapshot.docs.map(async (docSnap) => {
//                 const appt = docSnap.data();
                
//                 const studentDoc = await getDoc(doc(db, "users", appt.studentId));
//                 const studentName = studentDoc.exists() ? studentDoc.data().name : 'Unknown Student';
                
//                 // Use cache/fetch Teacher Name
//                 let teacherName;
//                 if (teacherNameCache[appt.teacherId]) {
//                     teacherName = teacherNameCache[appt.teacherId];
//                 } else {
//                     const tDoc = await getDoc(doc(db, "users", appt.teacherId));
//                     teacherName = tDoc.exists() ? tDoc.data().name : 'Unknown Teacher';
//                     teacherNameCache[appt.teacherId] = teacherName; 
//                 }
                
//                 const clone = template.content.cloneNode(true);
                
//                 clone.querySelector('.who').textContent = `Student: ${studentName} -> Teacher: ${teacherName}`;
//                 clone.querySelector('.meta').innerHTML = `Time: ${formatDate(appt.slotTime)} @ ${formatTime(appt.slotTime)}<br>Topic: ${appt.topic}`;
                
//                 const statusEl = clone.querySelector('.status');
//                 statusEl.textContent = appt.status;
//                 statusEl.className = `status ${appt.status.toLowerCase()}`;
                
//                 clone.querySelector('.controls').classList.add('hidden'); 

//                 return clone;
//             });

//             const appointmentElements = await Promise.all(promises);
//             appointmentElements.forEach(el => document.getElementById('allAppointments').appendChild(el));

//         } else {
//             document.getElementById('allAppointments').textContent = 'No appointments found in the system.';
//             document.getElementById('mostActiveTeacher').textContent = 'Most active teacher: None yet (0 confirmed bookings)';
//         }

//     } catch (error) {
//         console.error("Error loading Admin features:", error);
//         document.getElementById('totalBookings').textContent = 'Total bookings: Error';
//         document.getElementById('mostActiveTeacher').textContent = 'Most active teacher: Error';
//         document.getElementById('allAppointments').textContent = 'Error loading data.';
//     }
// }


// // --- STUDENT FEATURES ---

// function loadStudentFeatures() {
//     dateInput.min = getTodayDateString();
//     loadTeachersForSelection();
//     loadStudentAppointments();
// }

// async function loadTeachersForSelection() {
//     teacherSelect.innerHTML = '<option value="">-- Loading Teachers... --</option>';
//     const q = query(collection(db, "users"), where("role", "==", "teacher"));
//     const querySnapshot = await getDocs(q);
    
//     teacherSelect.innerHTML = '<option value="">-- Choose a Teacher --</option>';
//     querySnapshot.forEach((doc) => {
//         const teacher = doc.data();
//         const option = document.createElement('option');
//         option.value = doc.id;
//         option.textContent = teacher.name + (teacher.subject ? ` (${teacher.subject})` : '');
//         teacherSelect.appendChild(option);
//     });
// }

// // Teacher ya date change hone par available slots load karein
// teacherSelect.addEventListener('change', loadAvailableSlots);
// dateInput.addEventListener('change', loadAvailableSlots);

// async function loadAvailableSlots() {
//     const teacherId = teacherSelect.value;
//     const date = dateInput.value;

//     slotSelect.innerHTML = '<option value="">Loading slots...</option>';

//     if (!teacherId || !date) {
//         slotSelect.innerHTML = '<option value="">Choose a Teacher and Date first</option>';
//         return;
//     }

//     // Query: Us teacher ke, us date ke, jo slots 'Booked' nahi hain
//     const q = query(
//         collection(db, "availability"),
//         where("teacherId", "==", teacherId),
//         where("dateString", "==", date),
//         where("isBooked", "==", false)
//     );

//     const querySnapshot = await getDocs(q);
//     slotSelect.innerHTML = '<option value="">-- Select Time Slot --</option>';

//     querySnapshot.forEach((docSnap) => {
//         const slot = docSnap.data();
//         const option = document.createElement('option');
//         option.value = docSnap.id; // Slot document ID ko value set karein
//         option.textContent = `${formatTime(slot.startTime)} - ${formatTime(slot.endTime)}`;
//         slotSelect.appendChild(option);
//     });
    
//     if (querySnapshot.empty) {
//         slotSelect.innerHTML = '<option value="">No slots available for this date.</option>';
//     }
// }

// bookBtn.addEventListener('click', async () => {
//     if (!currentUser || currentUserRole !== 'student') return;

//     const teacherId = teacherSelect.value;
//     const slotId = slotSelect.value;
//     const subject = document.getElementById('subjectInput').value;

//     if (!teacherId || !slotId || !subject) {
//         showToast("Please select a Teacher, Time Slot, and enter a Subject.");
//         return;
//     }

//     try {
//         const slotDoc = await getDoc(doc(db, "availability", slotId));
//         if (!slotDoc.exists()) {
//              showToast("Selected slot not found.", 4000);
//              return;
//         }
//         const slotData = slotDoc.data();

//         await addDoc(collection(db, "appointments"), {
//             studentId: currentUser.uid,
//             teacherId: teacherId,
//             slotId: slotId,
//             slotTime: slotData.startTime, 
//             topic: subject,
//             status: 'Pending',
//             createdAt: new Date(),
//         });

//         showToast("Booking Request Sent Successfully!");
        
//         loadAvailableSlots();
//         loadStudentAppointments();

//     } catch (error) {
//         console.error("Error booking appointment:", error);
//         showToast("Error booking appointment.", 4000);
//     }
// });

// async function loadStudentAppointments() {
//     if (!currentUser || currentUserRole !== 'student') return;
//     studentAppointmentsContainer.innerHTML = 'Loading your appointments...';

//     const q = query(
//         collection(db, "appointments"),
//         where("studentId", "==", currentUser.uid)
//     );

//     const querySnapshot = await getDocs(q);
//     studentAppointmentsContainer.innerHTML = '';
//     const template = document.getElementById('appointmentTpl');

//     if (querySnapshot.empty) {
//         studentAppointmentsContainer.textContent = 'You have no appointments booked yet.';
//         return;
//     }

//     const promises = querySnapshot.docs.map(async (docSnap) => {
//         const appt = docSnap.data();
//         const teacherDoc = await getDoc(doc(db, "users", appt.teacherId));
//         const teacherName = teacherDoc.exists() ? teacherDoc.data().name : 'Unknown Teacher';
        
//         const clone = template.content.cloneNode(true);
        
//         clone.querySelector('.who').textContent = `Teacher: ${teacherName}`;
//         clone.querySelector('.meta').innerHTML = `Time: ${formatDate(appt.slotTime)} @ ${formatTime(appt.slotTime)}<br>Topic: ${appt.topic}`;
        
//         const statusEl = clone.querySelector('.status');
//         statusEl.textContent = appt.status;
//         statusEl.className = `status ${appt.status.toLowerCase()}`;
        
//         clone.querySelector('.controls').classList.add('hidden'); 

//         return clone;
//     });

//     const appointmentElements = await Promise.all(promises);
//     appointmentElements.forEach(el => studentAppointmentsContainer.appendChild(el));
// }


// script.js (Main Application Logic)

// --- Firebase Imports ---
import { auth, db } from "./firebase-config.js";
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.2.0/firebase-auth.js";
import { 
    doc, 
    setDoc, 
    getDoc,
    collection,
    query,
    where,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/10.2.0/firebase-firestore.js";

// --- DOM ELEMENTS (Mood elements added here) ---
const landingPanel = document.getElementById('landing');
const dashboardPanel = document.getElementById('dashboard');
const registerBtn = document.getElementById('registerBtn');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const studentView = document.getElementById('studentView');
const teacherView = document.getElementById('teacherView');
const adminView = document.getElementById('adminView');
const teacherSelect = document.getElementById('teacherSelect');
const dateInput = document.getElementById('dateInput');
const slotSelect = document.getElementById('slotSelect');
const bookBtn = document.getElementById('bookBtn');
const studentAppointmentsContainer = document.getElementById('studentAppointments');
const teacherAppointmentsContainer = document.getElementById('teacherAppointments');
const availDateInput = document.getElementById('availDate');
const availFromInput = document.getElementById('availFrom');
const availToInput = document.getElementById('availTo');
const addSlotBtn = document.getElementById('addSlotBtn');
const teacherSlotsContainer = document.getElementById('teacherSlots');
const toast = document.getElementById('toast');

// --- NEW MOOD ELEMENTS ---
const moodEmojisContainer = document.getElementById('moodEmojis');
const moodTextarea = document.getElementById('moodText');
const saveMoodBtn = document.getElementById('saveMoodBtn');
// -------------------------

// --- GLOBAL STATE ---
let currentUser = null;
let currentUserRole = null;
// Default mood set to 'neutral' for initial state
let selectedMood = 'neutral'; 

// --- UTILITY FUNCTIONS ---

// Show toast notification
function showToast(message, duration = 3000) {
    toast.textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, duration);
}

// Format date and time for display
function formatDate(timestamp) {
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatTime(timestamp) {
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function getTodayDateString() {
    return new Date().toISOString().split('T')[0];
}

// --- VIEW MANAGEMENT ---

function toggleViews(isLoggedIn) {
    if (isLoggedIn) {
        landingPanel.classList.add('hidden');
        dashboardPanel.classList.remove('hidden');
        document.getElementById('nav-dashboard').classList.remove('hidden');
    } else {
        landingPanel.classList.remove('hidden');
        dashboardPanel.classList.add('hidden');
        document.getElementById('nav-dashboard').classList.add('hidden');
        studentView.classList.add('hidden');
        teacherView.classList.add('hidden');
        adminView.classList.add('hidden');
    }
}

function renderDashboard(role) {
    studentView.classList.add('hidden');
    teacherView.classList.add('hidden');
    adminView.classList.add('hidden');

    if (role === 'student') {
        studentView.classList.remove('hidden');
        loadStudentFeatures();
    } else if (role === 'teacher') {
        teacherView.classList.remove('hidden');
        loadTeacherFeatures();
    } else if (role === 'admin') { 
        adminView.classList.remove('hidden');
        loadAdminFeatures();
    }

    document.getElementById('displayRole').textContent = role.toUpperCase();
}

async function fetchUserData(user) {
    const userDocRef = doc(db, "users", user.uid);
    const userDocSnap = await getDoc(userDocRef);

    if (userDocSnap.exists()) {
        const userData = userDocSnap.data();
        document.getElementById('displayName').textContent = userData.name || user.email;
        document.getElementById('displayEmail').textContent = user.email;
        currentUserRole = userData.role;
        renderDashboard(currentUserRole); 
    } else {
        showToast("Error: User data missing in database. Logging out.", 5000);
        await signOut(auth); 
    }
}

// --- AUTHENTICATION HANDLERS ---

onAuthStateChanged(auth, (user) => {
    currentUser = user;
    if (user) {
        toggleViews(true);
        fetchUserData(user);
    } else {
        toggleViews(false);
        currentUserRole = null;
    }
    loadMotivationQuote();
});


registerBtn.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passwordInput.value;
    const name = nameInput.value;
    const role = document.querySelector('input[name="role"]:checked').value;

    if (!email || !password || password.length < 6 || !name) {
        showToast("Please fill all fields correctly (Password must be 6+ chars)");
        return;
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            name: name,
            email: email,
            role: role,
            createdAt: new Date(),
        });

        showToast("Registration Successful! Welcome.");
    } catch (error) {
        console.error(error);
        showToast("Error during registration: " + error.message, 5000);
    }
});

loginBtn.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passwordInput.value;
    
    if (!email || !password) {
        showToast("Please enter email and password.");
        return;
    }

    try {
        await signInWithEmailAndPassword(auth, email, password);
        showToast("Login Successful!");
    } catch (error) {
        console.error(error);
        showToast("Error during login: " + error.message, 5000);
    }
});

logoutBtn.addEventListener('click', async () => {
    try {
        await signOut(auth);
        showToast("Logged out successfully.");
    } catch (error) {
        console.error("Logout Error:", error);
    }
});

// --- MOTIVATION CARD (Static) ---
function loadMotivationQuote() {
    const quotes = [
        { q: "The mind is not a vessel to be filled, but a fire to be kindled.", a: "Plutarch" },
        { q: "Believe you can and you're halfway there.", a: "Theodore Roosevelt" },
        { q: "Education is the most powerful weapon which you can use to change the world.", a: "Nelson Mandela" }
    ];
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('motivationQuote').textContent = `"${randomQuote.q}"`;
    document.getElementById('motivationMeta').textContent = `— ${randomQuote.a}`;
}

// --- MOOD TRACKING LOGIC (NEWLY ADDED) ---

// 1. Emoji Selection Handler
moodEmojisContainer.addEventListener('click', (e) => {
    // Check if the click was on an emoji button
    if (e.target.classList.contains('emoji-btn')) {
        // Remove 'selected' class from all buttons
        moodEmojisContainer.querySelectorAll('.emoji-btn').forEach(btn => {
            btn.classList.remove('selected');
        });

        // Add 'selected' class to the clicked button
        e.target.classList.add('selected');
        
        // Save the selected mood state
        selectedMood = e.target.dataset.mood;
        showToast(`Selected mood: ${selectedMood.charAt(0).toUpperCase() + selectedMood.slice(1)}`);
    }
});

// 2. Save Mood Data to Firestore
saveMoodBtn.addEventListener('click', async () => {
    if (!currentUser || currentUserRole !== 'student') {
        showToast("Please login as a student to save your mood.");
        return;
    }

    const moodNote = moodTextarea.value.trim();
    
    try {
        // Save data to the 'moods' collection
        await addDoc(collection(db, "moods"), {
            studentId: currentUser.uid,
            mood: selectedMood,
            note: moodNote,
            timestamp: new Date(),
        });

        showToast(`Mood (${selectedMood}) saved successfully!`);
        
        // Clear the textarea after saving
        moodTextarea.value = '';
        
    } catch (error) {
        console.error("Error saving mood:", error);
        showToast("Error saving mood. Please try again.", 4000);
    }
});

// --- TEACHER FEATURES ---

function loadTeacherFeatures() {
    availDateInput.min = getTodayDateString();
    loadTeacherAvailability();
    loadTeacherAppointments();
}

// FIX: Splitting logic removed, now adds a single, full range slot
addSlotBtn.addEventListener('click', async () => {
    if (!currentUser) return;

    const date = availDateInput.value;
    const fromTime = availFromInput.value;
    const toTime = availToInput.value;

    if (!date || !fromTime || !toTime) {
        showToast("Please select Date, From, and To times.");
        return;
    }

    const startTime = new Date(`${date}T${fromTime}:00`);
    const endTime = new Date(`${date}T${toTime}:00`);

    if (startTime >= endTime) {
        showToast("End time must be after start time.");
        return;
    }

    try {
        // Single slot add karein, bina splitting ke
        await addDoc(collection(db, "availability"), {
            teacherId: currentUser.uid,
            startTime: startTime, 
            endTime: endTime,     
            isBooked: false,
            dateString: date 
        });

        showToast(`Slot added successfully: ${fromTime} to ${toTime} on ${date}.`);
        loadTeacherAvailability(); 
    } catch (error) {
        console.error("Error adding slot:", error);
        showToast("Error adding slot.", 4000);
    }
});
// END FIX

async function loadTeacherAvailability() {
    if (!currentUser || currentUserRole !== 'teacher') return;

    teacherSlotsContainer.innerHTML = 'Loading slots...';

    const q = query(
        collection(db, "availability"),
        where("teacherId", "==", currentUser.uid)
    );
    
    const querySnapshot = await getDocs(q);
    teacherSlotsContainer.innerHTML = '';
    const template = document.getElementById('slotTpl');

    querySnapshot.forEach((docSnap) => {
        const slot = docSnap.data();
        const clone = template.content.cloneNode(true);
        const startTimeStr = formatTime(slot.startTime);
        const endTimeStr = formatTime(slot.endTime);
        
        // Display slot as full range
        clone.querySelector('.slot-time').textContent = `${formatDate(slot.startTime)} - ${startTimeStr} to ${endTimeStr}`;
        
        const removeBtn = clone.querySelector('.remove-slot');
        removeBtn.dataset.slotId = docSnap.id;
        removeBtn.addEventListener('click', async (e) => {
            const slotId = e.target.dataset.slotId;
            try {
                await deleteDoc(doc(db, "availability", slotId));
                showToast("Slot removed.");
                loadTeacherAvailability(); 
            } catch (error) {
                console.error("Error removing slot:", error);
                showToast("Error removing slot.", 4000);
            }
        });

        teacherSlotsContainer.appendChild(clone);
    });

    if (querySnapshot.empty) {
        teacherSlotsContainer.textContent = 'No availability slots added yet.';
    }
}

async function loadTeacherAppointments() {
    if (!currentUser || currentUserRole !== 'teacher') return;
    teacherAppointmentsContainer.innerHTML = 'Loading requests...';

    const q = query(
        collection(db, "appointments"),
        where("teacherId", "==", currentUser.uid)
    );

    const querySnapshot = await getDocs(q);
    teacherAppointmentsContainer.innerHTML = '';
    const template = document.getElementById('appointmentTpl');

    if (querySnapshot.empty) {
        teacherAppointmentsContainer.textContent = 'No incoming appointment requests.';
        return;
    }

    const promises = querySnapshot.docs.map(async (docSnap) => {
        const appt = docSnap.data();
        const studentDoc = await getDoc(doc(db, "users", appt.studentId));
        const studentName = studentDoc.exists() ? studentDoc.data().name : 'Unknown Student';
        
        const clone = template.content.cloneNode(true);
        const controls = clone.querySelector('.controls');
        
        clone.querySelector('.who').textContent = `Student: ${studentName}`;
        clone.querySelector('.meta').innerHTML = `Time: ${formatDate(appt.slotTime)} @ ${formatTime(appt.slotTime)}<br>Topic: ${appt.topic}`;
        
        const statusEl = clone.querySelector('.status');
        statusEl.textContent = appt.status;
        statusEl.className = `status ${appt.status.toLowerCase()}`;
        
        if (appt.status === 'Pending') {
            const approveBtn = document.createElement('button');
            approveBtn.textContent = 'Approve';
            approveBtn.className = 'primary small-btn';
            approveBtn.addEventListener('click', () => updateAppointmentStatus(docSnap.id, 'Approved', appt.slotId));
            
            const rejectBtn = document.createElement('button');
            rejectBtn.textContent = 'Reject';
            rejectBtn.className = 'danger small-btn';
            rejectBtn.addEventListener('click', () => updateAppointmentStatus(docSnap.id, 'Rejected', appt.slotId));

            controls.appendChild(approveBtn);
            controls.appendChild(rejectBtn);
        } else {
            controls.textContent = ''; 
        }

        return clone;
    });

    const appointmentElements = await Promise.all(promises);
    appointmentElements.forEach(el => teacherAppointmentsContainer.appendChild(el));
}

async function updateAppointmentStatus(apptId, newStatus, slotId) {
    try {
        await updateDoc(doc(db, "appointments", apptId), {
            status: newStatus,
            updatedAt: new Date()
        });
        
        if (newStatus === 'Approved') {
             await updateDoc(doc(db, "availability", slotId), {
                isBooked: true,
            });
        }

        showToast(`Appointment ${newStatus}.`);
        loadTeacherAppointments(); 
        
    } catch (error) {
        console.error(`Error updating appointment to ${newStatus}:`, error);
        showToast("Error updating appointment.", 4000);
    }
}

// --- ADMIN FEATURES (UPDATED) ---

async function loadAdminFeatures() {
    if (currentUserRole !== 'admin') return;

    document.getElementById('totalBookings').textContent = 'Total bookings: Loading...';
    document.getElementById('mostActiveTeacher').textContent = 'Most active teacher: Loading...'; 
    document.getElementById('allAppointments').innerHTML = 'Loading all appointments...';

    try {
        const q = query(collection(db, "appointments"));
        const querySnapshot = await getDocs(q);
        
        document.getElementById('totalBookings').textContent = `Total bookings: ${querySnapshot.size}`;
        document.getElementById('allAppointments').innerHTML = '';
        
        const template = document.getElementById('appointmentTpl');
        
        // --- LOGIC FOR MOST ACTIVE TEACHER ---
        const teacherBookingCounts = {}; 
        const teacherNameCache = {}; 
        let mostActiveTeacherId = null;
        let maxBookings = 0;

        if (!querySnapshot.empty) {
            
            querySnapshot.docs.forEach(docSnap => {
                const appt = docSnap.data();
                const teacherId = appt.teacherId;
                
                if (appt.status === 'Approved') { 
                    teacherBookingCounts[teacherId] = (teacherBookingCounts[teacherId] || 0) + 1;

                    if (teacherBookingCounts[teacherId] > maxBookings) {
                        maxBookings = teacherBookingCounts[teacherId];
                        mostActiveTeacherId = teacherId;
                    }
                }
            });
            
            if (mostActiveTeacherId) {
                const teacherDoc = await getDoc(doc(db, "users", mostActiveTeacherId));
                if (teacherDoc.exists()) {
                    const teacherName = teacherDoc.data().name;
                    document.getElementById('mostActiveTeacher').textContent = `Most active teacher: ${teacherName} (${maxBookings} confirmed bookings)`;
                    teacherNameCache[mostActiveTeacherId] = teacherName;
                } else {
                    document.getElementById('mostActiveTeacher').textContent = 'Most active teacher: Data Missing';
                }
            } else {
                 document.getElementById('mostActiveTeacher').textContent = 'Most active teacher: None yet (0 confirmed bookings)';
            }
            
            // Step 3: Render All Appointments List
            const promises = querySnapshot.docs.map(async (docSnap) => {
                const appt = docSnap.data();
                
                const studentDoc = await getDoc(doc(db, "users", appt.studentId));
                const studentName = studentDoc.exists() ? studentDoc.data().name : 'Unknown Student';
                
                let teacherName;
                if (teacherNameCache[appt.teacherId]) {
                    teacherName = teacherNameCache[appt.teacherId];
                } else {
                    const tDoc = await getDoc(doc(db, "users", appt.teacherId));
                    teacherName = tDoc.exists() ? tDoc.data().name : 'Unknown Teacher';
                    teacherNameCache[appt.teacherId] = teacherName; 
                }
                
                const clone = template.content.cloneNode(true);
                
                clone.querySelector('.who').textContent = `Student: ${studentName} -> Teacher: ${teacherName}`;
                clone.querySelector('.meta').innerHTML = `Time: ${formatDate(appt.slotTime)} @ ${formatTime(appt.slotTime)}<br>Topic: ${appt.topic}`;
                
                const statusEl = clone.querySelector('.status');
                statusEl.textContent = appt.status;
                statusEl.className = `status ${appt.status.toLowerCase()}`;
                
                clone.querySelector('.controls').classList.add('hidden'); 

                return clone;
            });

            const appointmentElements = await Promise.all(promises);
            appointmentElements.forEach(el => document.getElementById('allAppointments').appendChild(el));

        } else {
            document.getElementById('allAppointments').textContent = 'No appointments found in the system.';
            document.getElementById('mostActiveTeacher').textContent = 'Most active teacher: None yet (0 confirmed bookings)';
        }

    } catch (error) {
        console.error("Error loading Admin features:", error);
        document.getElementById('totalBookings').textContent = 'Total bookings: Error';
        document.getElementById('mostActiveTeacher').textContent = 'Most active teacher: Error';
        document.getElementById('allAppointments').textContent = 'Error loading data.';
    }
}


// --- STUDENT FEATURES ---

function loadStudentFeatures() {
    dateInput.min = getTodayDateString();
    loadTeachersForSelection();
    loadStudentAppointments();
}

async function loadTeachersForSelection() {
    teacherSelect.innerHTML = '<option value="">-- Loading Teachers... --</option>';
    const q = query(collection(db, "users"), where("role", "==", "teacher"));
    const querySnapshot = await getDocs(q);
    
    teacherSelect.innerHTML = '<option value="">-- Choose a Teacher --</option>';
    querySnapshot.forEach((doc) => {
        const teacher = doc.data();
        const option = document.createElement('option');
        option.value = doc.id;
        option.textContent = teacher.name + (teacher.subject ? ` (${teacher.subject})` : '');
        teacherSelect.appendChild(option);
    });
}

// Teacher ya date change hone par available slots load karein
teacherSelect.addEventListener('change', loadAvailableSlots);
dateInput.addEventListener('change', loadAvailableSlots);

async function loadAvailableSlots() {
    const teacherId = teacherSelect.value;
    const date = dateInput.value;

    slotSelect.innerHTML = '<option value="">Loading slots...</option>';

    if (!teacherId || !date) {
        slotSelect.innerHTML = '<option value="">Choose a Teacher and Date first</option>';
        return;
    }

    // Query: Us teacher ke, us date ke, jo slots 'Booked' nahi hain
    const q = query(
        collection(db, "availability"),
        where("teacherId", "==", teacherId),
        where("dateString", "==", date),
        where("isBooked", "==", false)
    );

    const querySnapshot = await getDocs(q);
    slotSelect.innerHTML = '<option value="">-- Select Time Slot --</option>';

    querySnapshot.forEach((docSnap) => {
        const slot = docSnap.data();
        const option = document.createElement('option');
        option.value = docSnap.id; // Slot document ID ko value set karein
        option.textContent = `${formatTime(slot.startTime)} - ${formatTime(slot.endTime)}`;
        slotSelect.appendChild(option);
    });
    
    if (querySnapshot.empty) {
        slotSelect.innerHTML = '<option value="">No slots available for this date.</option>';
    }
}

bookBtn.addEventListener('click', async () => {
    if (!currentUser || currentUserRole !== 'student') return;

    const teacherId = teacherSelect.value;
    const slotId = slotSelect.value;
    const subject = document.getElementById('subjectInput').value;

    if (!teacherId || !slotId || !subject) {
        showToast("Please select a Teacher, Time Slot, and enter a Subject.");
        return;
    }

    try {
        const slotDoc = await getDoc(doc(db, "availability", slotId));
        if (!slotDoc.exists()) {
             showToast("Selected slot not found.", 4000);
             return;
        }
        const slotData = slotDoc.data();

        await addDoc(collection(db, "appointments"), {
            studentId: currentUser.uid,
            teacherId: teacherId,
            slotId: slotId,
            slotTime: slotData.startTime, 
            topic: subject,
            status: 'Pending',
            createdAt: new Date(),
        });

        showToast("Booking Request Sent Successfully!");
        
        loadAvailableSlots();
        loadStudentAppointments();

    } catch (error) {
        console.error("Error booking appointment:", error);
        showToast("Error booking appointment.", 4000);
    }
});

async function loadStudentAppointments() {
    if (!currentUser || currentUserRole !== 'student') return;
    studentAppointmentsContainer.innerHTML = 'Loading your appointments...';

    const q = query(
        collection(db, "appointments"),
        where("studentId", "==", currentUser.uid)
    );

    const querySnapshot = await getDocs(q);
    studentAppointmentsContainer.innerHTML = '';
    const template = document.getElementById('appointmentTpl');

    if (querySnapshot.empty) {
        studentAppointmentsContainer.textContent = 'You have no appointments booked yet.';
        return;
    }

    const promises = querySnapshot.docs.map(async (docSnap) => {
        const appt = docSnap.data();
        const teacherDoc = await getDoc(doc(db, "users", appt.teacherId));
        const teacherName = teacherDoc.exists() ? teacherDoc.data().name : 'Unknown Teacher';
        
        const clone = template.content.cloneNode(true);
        
        clone.querySelector('.who').textContent = `Teacher: ${teacherName}`;
        clone.querySelector('.meta').innerHTML = `Time: ${formatDate(appt.slotTime)} @ ${formatTime(appt.slotTime)}<br>Topic: ${appt.topic}`;
        
        const statusEl = clone.querySelector('.status');
        statusEl.textContent = appt.status;
        statusEl.className = `status ${appt.status.toLowerCase()}`;
        
        clone.querySelector('.controls').classList.add('hidden'); 

        return clone;
    });

    const appointmentElements = await Promise.all(promises);
    appointmentElements.forEach(el => studentAppointmentsContainer.appendChild(el));
}