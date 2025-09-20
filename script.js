// menu button 
const menu_icon = document.querySelector('.menu-icon');
const menu = document.querySelector('#menu');

menu_icon.addEventListener('click', () => {
    if(menu_icon.getAttribute('name') === 'menu-outline'){
       menu.classList.remove('d-none');
    menu_icon.setAttribute('name', 'close-outline') 
    }
    else{
        menu.classList.add('d-none');
        menu_icon.setAttribute('name', 'menu-outline')
    }
});

news_data = [
    {
        img: '/images/news1.webp',
        detail: 'Successfully Conducted!Organized by Jivan Jyot Trust, Amroli in collaboration with QuadQuantum Pvt. Ltd. and S.P. University, the seminar enlightened students on the vast opportunities in the Semiconductor Ecosystem.',
        date: '15-july-2025'
    },
    {
        img: '/images/news2.webp',
        detail: 'Excellence Prize Distribution 🎖️ Held on 11th July 2025 at Amroli Colleges under Jivan Jyot Trust, this grand event celebrated our NCC Cadets and academically meritorious students.',
        date: '15-july-2025'
    },
    {
        img: '/images/news3.webp',
        detail: 'Excellence Prize Distribution 🎖️ Held on 11th July 2025 at Amroli Colleges under Jivan Jyot Trust, this grand event celebrated our NCC Cadets and academically meritorious students.',
        date: '10-july-2025'
    },
]

event_data = [
    {
        img: 'https://lh3.googleusercontent.com/pw/AP1GczOQvp_98iUIy-s1kCgU6GA3X6WL-Iu880fMt948H5WoGgAJPJDYN5fyNKTYnR7jpTXSa9pttwGUS6OVX3Gdsr-Sey_48OslH8fWZb9FWlCXa44_eMeICx4ta6wvTBjbCff-YKfkZ6U_ONb57gqCxk9ENA=w621-h878-s-no-gm?authuser=1',
        title: 'Gurupurnima Celebration',
        date: '10-july-2025',
        link: 'https://photos.app.goo.gl/g7GzWPy28NqcbeNF6'
    },
    {
        img: 'https://lh3.googleusercontent.com/pw/AP1GczM7pE1s_AIkHwYaK7UtBdCicddua9uzh-xfrht6C75QhYlA8jrkQ2LGezmNu4SxrcAnQrUOgvOy4woMEe3GhsVawzTyzJvtcxBfZpWnkUuxtJqFPoFwcfty18CGCroAJvQoaNmTUR-LTtWfeDdm-EoPLg=w627-h878-s-no-gm?authuser=1',
        title: 'BCA Farewell Party',
        date: '25 Feb 2025',
        link: 'https://photos.app.goo.gl/sbXLvqYMSSKkBCEM7'
    },
    {
        img: 'https://lh3.googleusercontent.com/pw/AP1GczMgs60sRSl6VGgdDj01D-VH5_3B9XOTJJClhHeAlfPcUuy7h1eCgDpqUl8zdwDbuLctYEB24dWUsPhWh6_sLqyZIT7aQiCrTdzhNsqj_zhFWL1wLelBiyQQc6hFXzcG6yrJD-hE7x3GJ_WuTyfp4uydzg=w494-h878-s-no-gm?authuser=1',
        title: 'Suit and Saree Day Celebration ',
        date: '31 Dec 2024',
        link: 'https://photos.app.goo.gl/hKX4kHF3kWrLxifj8'
    },
]

render_data_news = news_data.map((item) => {
    return (
        `
        <div class="col-lg-4 col-md-6 col-12">
            <div class="shadow rounded-3 p-4 bg-white position-relative hover-translate transition-all h-100">
                <img src="${item.img}" 
                alt='img'
                class="w-100 h-auto object-fit-cover rounded border">
                <p class="winky-rough text-secondary mt-3"> ${item.detail}</p>
                <span class="position-absolute bottom-0 end-0 px-3 small fw-semibold text-info">
                    ${item.date}</span>
            </div>
        </div>
        `
    )
}).join('')

if (document.getElementById('news_data')) {
    document.getElementById('news_data').innerHTML = render_data_news
}

render_data_events = event_data.map((item) => {
    return `
        <div class="col-lg-4 col-md-6 col-12">
            <div class="shadow p-4 bg-white rounded-3 hover-translate transition-all h-100 d-flex flex-column">
                <div class="overflow-hidden mb-3 rounded" style="height: 200px;">
                    <img src="${item.img}" 
                         alt="${item.title}" 
                         class="w-100 h-100 object-fit-cover hover-scale transition-all">
                </div>
                
                <div class="flex-grow-1">
                    <h5 class="fw-bold text-info mb-2">${item.title}</h5>
                    <p class="small text-secondary mb-3">${item.date}</p>
                </div>
                
                <div class="pt-3 border-top text-end">
                    <a href="${item.link}" target="_blank"
                       class="btn btn-info text-white px-3 py-2 rounded transition-all text-decoration-none small">
                        See Photos
                    </a>
                </div>
            </div>
        </div>
    `;
}).join('');

if (document.getElementById('event-data')) {
    document.getElementById('event-data').innerHTML = render_data_events
}

// Contact form handling
if (document.getElementById('inquiryForm')) {
    document.getElementById('inquiryForm').addEventListener('submit', function (event) {
        event.preventDefault();
        
        const form = event.target;
        const allFieldsValid = form.checkValidity();

        if (allFieldsValid) {
            alert('Message sent successfully');
            form.reset(); 
        } else {
            alert('Please fill in all the required fields.');
            form.reportValidity();
        }
    });
}