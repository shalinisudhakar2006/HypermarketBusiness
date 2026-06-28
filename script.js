document.addEventListener('DOMContentLoaded', () => {
    // 1. Reveal Animations on Scroll
    const reveals = document.querySelectorAll('.reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // observer.unobserve(entry.target); // Optional: keep animating on re-entry
            } 
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.15
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // 2. Save Contact Logic (vCard)
    const saveContactBtn = document.getElementById('save-contact');
    const saveContactQRBtn = document.getElementById('save-contact-qr');

    const downloadVCard = () => {
        const vcardData = [
            'BEGIN:VCARD',
            'VERSION:3.0',
            'FN:Sri Sakthi Stores (S. Sudhakar)',
            'ORG:Sri Sakthi Stores',
            'TEL;TYPE=WORK,VOICE:+918098143439',
            'ADR;TYPE=WORK,POSTAL:;;Ayyan Nagar 5th Street, KTC School Main Road, Parapalayam Post, Mangalam Road;Tirupur;TN;641604;India',
            'TITLE:Owner',
            'URL:https://srisakthistores.com', // Placeholder
            'END:VCARD'
        ].join('\n');

        const blob = new Blob([vcardData], { type: 'text/vcard' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = 'Sri_Sakthi_Stores.vcf';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    };

    if (saveContactBtn) {
        saveContactBtn.addEventListener('click', downloadVCard);
    }
    if (saveContactQRBtn) {
        saveContactQRBtn.addEventListener('click', downloadVCard);
    }

    // 3. Smooth Hover Effects for Service Cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // 4. Click to Call Feedback
    const clickableItems = document.querySelectorAll('.info-item.clickable');
    clickableItems.forEach(item => {
        item.addEventListener('mousedown', () => {
            item.style.transform = 'scale(0.96)';
        });
        item.addEventListener('mouseup', () => {
            item.style.transform = 'scale(1)';
        });
    });
});
