const messageBox = document.getElementById('message');
const wordCount = document.getElementById('wordCount');

messageBox.addEventListener('input', function () {
    wordCount.textContent = this.ariaValueMax.length;
})