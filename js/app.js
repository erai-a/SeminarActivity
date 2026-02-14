// Main App Logic - Coordinates all modules
const App = {
    init: function() {
        UI.init();
        this.loadSavedEntries();
        this.attachEventListeners();
    },
    
    loadSavedEntries: function() {
        const entries = Storage.load();
        entries.forEach(entry => {
            UI.renderEntry(entry.name, entry.learn);
        });
    },
    
    attachEventListeners: function() {
        const btn = document.querySelector('button');
        btn.addEventListener('click', () => this.addEntry());
    },
    
    addEntry: function() {
        const name = document.getElementById('nameInput').value;
        const learn = document.getElementById('learnInput').value;
        
        if (!Validator.validate(name, learn)) {
            return;
        }
        
        UI.renderEntry(name, learn);
        Storage.save(name, learn);
        UI.clearForm();
    }
};

// Start app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
