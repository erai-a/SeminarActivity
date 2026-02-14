// Validator Module - Handles input validation
const Validator = {
    validate: function(name, learn) {
        if (name.trim() === '' || learn.trim() === '') {
            alert("Please fill in both fields!");
            return false;
        }
        return true;
    }
};
