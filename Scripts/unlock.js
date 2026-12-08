const unlockDialog = document.getElementById('unlockDialog');
const unlockForm = document.getElementById('unlockForm');
const keywordInput = document.getElementById('keyword');
const unlockMessage = document.getElementById('unlockMessage');

function unlockAllRecords() {
    unlockMessage.textContent = '';
    unlockForm.reset();
    unlockDialog.showModal();
    keywordInput.focus();
}

unlockForm.addEventListener('submit', function(event) {
    event.preventDefault();

    if (keywordInput.value.trim() !== 'Patients') {
        unlockMessage.textContent = 'Incorrect Password.';
        keywordInput.value = '';
        keywordInput.focus();
        return;
    }

    window.location.href = './html/allrecords.html';
});