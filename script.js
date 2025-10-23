// Initialize tooltips
document.addEventListener('DOMContentLoaded', function() {
    // Check auth status
    const authToken = localStorage.getItem('authToken');
    if (authToken) {
        document.querySelectorAll('.auth-required').forEach(el => {
            el.classList.remove('hidden');
        });
        document.querySelectorAll('.guest-only').forEach(el => {
            el.classList.add('hidden');
        });
    }

    // Event listeners for auth modals
    document.getElementById('login-btn').addEventListener('click', () => {
        document.getElementById('auth-modal').classList.remove('hidden');
        document.getElementById('login-tab').click();
    });

    document.getElementById('register-btn').addEventListener('click', () => {
        document.getElementById('auth-modal').classList.remove('hidden');
        document.getElementById('register-tab').click();
    });

    // Close modal when clicking outside
    document.getElementById('auth-modal').addEventListener('click', (e) => {
        if (e.target.id === 'auth-modal') {
            e.target.classList.add('hidden');
        }
    });
});

// Tabs functionality
function openTab(evt, tabName) {
    const tabContents = document.getElementsByClassName('tab-content');
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.add('hidden');
    }
    
    const tabLinks = document.getElementsByClassName('tab-link');
    for (let i = 0; i < tabLinks.length; i++) {
        tabLinks[i].classList.remove('border-red-600', 'text-red-600');
        tabLinks[i].classList.add('border-transparent', 'text-gray-400');
    }
    
    document.getElementById(tabName).classList.remove('hidden');
    evt.currentTarget.classList.remove('border-transparent', 'text-gray-400');
    evt.currentTarget.classList.add('border-red-600', 'text-red-600');
}