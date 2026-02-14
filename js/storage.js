// Storage Module - Handles localStorage operations
const Storage = {
    KEY: 'guestbook_entries',
    
    save: function(name, learn) {
        let entries = this.getAll();
        entries.push({ name: name, learn: learn });
        localStorage.setItem(this.KEY, JSON.stringify(entries));
    },
    
    getAll: function() {
        const savedData = localStorage.getItem(this.KEY);
        return savedData ? JSON.parse(savedData) : [];
    },
    
    load: function() {
        return this.getAll();
    }
};
