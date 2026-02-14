// UI Module - Handles rendering entries
const UI = {
    guestList: null,
    
    init: function() {
        this.guestList = document.getElementById('guest-list');
    },
    
    renderEntry: function(name, learn) {
        const li = document.createElement('li');
        li.className = 'guest-entry';
        li.innerHTML = `<div class="guest-info"><strong>${name}</strong><span>Learned: ${learn}</span></div>`;
        this.guestList.appendChild(li);
    },
    
    clearForm: function() {
        document.getElementById('nameInput').value = '';
        document.getElementById('learnInput').value = '';
    }
};
