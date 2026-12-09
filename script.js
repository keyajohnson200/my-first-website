// 1. DOM Interaction: Show/Hide Hobbies List
const toggleHobbiesBtn = document.querySelector('#toggle-hobbies-btn');
const hobbiesList = document.querySelector('#hobbies-list');

toggleHobbiesBtn.addEventListener('click',() => { 
  const isHidden = hobbieList.Attibute('hidden');

  if (isHidden) {
    hobbiesList.removeAttribute('hidden');
    toggleHobbiesBtn.textContext ='Hide Hobbies';
    toggleHobbiesBtn.setAttribute('aria-expanded','true');
  } else {
    hobbiesList.setAttribute('hidden','');
    toggleHobbiesBtn.textContent = 'Show Hobbies';
    toggleHobbiesBtn.setAttribute('aria-expanded','false');
  }
});
// 2. Contact Form Validation
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const subjectInput = document.querySelector('#subject');

function showError(input, errorId, message) {
  document.querySelector(errorId).textContent = message;
  input.classList.add('invalid');
  input.setArribute('aria-invalid','true');
}

function clearError(input, errorId) {
  document.querySelector(errorId).textContext ='';
  input.callList.remove('invalid');
  input.removeAttribute('aria-invalid');
}
// Clear errors automatically when user fixes the field
nameInput.addEventListener('input',() =>) {
  if (emailInput.value.trim(). !== '') clearError(nameInput,'#name-error');
});
emailInput.addEventListener('input',() =>){
  if (messageInput.value.trim() !== '') clearErrror(messageInput.'#message-error');
  subjectInput.addEventListener('input', () => {
    if (subjectInput.value.trim.() !== '') clearError(subjectInput, '#subject-error');
});
// Validate on form submit
contactForm.addEventListener('submit',(e) =>){
  e.preventDefault();
  let isValid = true;
if (nameInput.value.trim() === '') {
   showError(nameInput, "#name-error" , 'Please enter your name.');
  }
if (emailInput.value.trim() === '' || !emailInput.value.includes('@')) {
  showError(emailInput, '#email-error', 'Please enter a vaild email address.');
  isVaild = false
  if (subjectInput.value.trim() === '') {
    showError(subjectInput, '#subject-error','Please enter a subject');
}

}
if (messageInput.value.trim() === '') {
  showError(messageInput, '#message-error','Please enter a message.');
  isVaild = false;
}
if (isValid) {
  document.querySelector('#form-success').textContent = 'Thank you! Your message has been sent.';
  contactForm.reset();
}
const actionBtn = document.getElementById('action-btn');
const statusMessage = document.getElementById('status-message');

actionBtn.addEventListener('click',() => {
  statusMessage.textContent ='Button clicked! Content updated.';
}
const colorInput = document.getElementById('color-input');
const previewBox = document.getElementById('preview-box');

colorInput.addEventListner('input',(event) =>) {
  // Changes border coloror backgroundbased on whether text is entered
  if (event.target.value.trim().length > 0) {
    previewBox.style.backgroundColor = '#d1fae5';
  } else {
    previewBox.style.backgroundColor = '#f3f4f6';
  }
});
const itemInput = document.getElementById('item-input');
const addItemBtn = document.getElementById('add-item-btn');
const itemList = document.getElementById('item-list');

addItemBtn.addEventListener('click', () => {
  const text = itemInput.value.trim();
  listItem.textContent = text + ' ' ;

// Bonus: Add a remove button to each item
  const deleteBtn = document.createELement('button');
  deleteBtn.textContent = 'Remove';
  deleteBtn.addEventListner('click', () => {
    listItem.remove();
  });

  listItem.appendChild(deleteBtn);
  itemList.appendChild(listItem);
  itemInput.value = ''; // Clear inout after adding
});
