const projectModal = document.getElementById('projectModal');

projectModal.addEventListener('show.bs.modal', function (event) {

const button = event.relatedTarget;

document.getElementById('projectModalTitle').textContent =

button.getAttribute('data-title');

document.getElementById('projectModalDescription').textContent =

button.getAttribute('data-description');

const skillsList = document.getElementById('projectModalSkills');

skillsList.innerHTML = '';

const skills = button.getAttribute('data-skills').split(',');

skills.forEach(function (skill){

const listItem = document.createElement('li');

listItem.textContent = skill;

skillsList.appendChild(listItem);

});

});