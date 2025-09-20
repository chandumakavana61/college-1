const faculties_data = [
  '/images/1.jpg', '/images/2.jpg', '/images/3.jpg', '/images/4.jpg', '/images/5.jpg',
  '/images/6.jpg', '/images/7.jpg', '/images/8.jpg', '/images/9.jpg', '/images/10.jpg',
  '/images/11.jpg', '/images/12.jpg', '/images/13.jpg', '/images/14.jpg', '/images/15.jpg'
];

const faculties = document.getElementById('faculties');

const render_data = faculties_data.map((item) => {
    return `
        <div class="col-lg-3 col-md-4 col-sm-6 col-12 mb-3">
            <img src="${item}" alt="Faculty" class="img-fluid rounded shadow">
        </div>
    `
}).join('')

if (faculties) {
    // Create a Bootstrap row to contain the faculty images
    faculties.innerHTML = `<div class="row g-3">${render_data}</div>`;
}