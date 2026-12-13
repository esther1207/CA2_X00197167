const experienceModal =
    document.getElementById('experienceModal');

experienceModal.addEventListener('show.bs.modal', function (event) {

    const button = event.relatedTarget;

    document.getElementById('experienceModalTitle').textContent =
        button.getAttribute('data-title');

    document.getElementById('experienceModalDescription').textContent =
        button.getAttribute('data-description');

    const skillsList =
        document.getElementById('experienceModalSkills');

    skillsList.innerHTML = '';

    const skills =
        button.getAttribute('data-skills').split(',');

    skills.forEach(function (skill) {

        const listItem = document.createElement('li');

        listItem.textContent = skill.trim();

        skillsList.appendChild(listItem);

    });

});

const certificateModal =
    document.getElementById('certificateModal');

certificateModal.addEventListener('show.bs.modal', function (event) {

    const button = event.relatedTarget;

    document.getElementById('certificateModalTitle').textContent =
        button.getAttribute('data-title');

    document.getElementById('certificationModalDescription').textContent =
        button.getAttribute('data-description');

    document.getElementById('certificateModalImage').src =
        button.getAttribute('data-image');

});