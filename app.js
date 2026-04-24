const app = document.getElementById('app');

// State
let currentView = 'home';
let photoDataUrl = null;
let pujaData = null;
let weddingData = null;
let anniversaryData = null;
let annaData = null;
let birthdayData = null;
let houseData = null;

function render() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    switch (currentView) {
        case 'home':
            app.innerHTML = getHomeHTML();
            attachHomeEvents();
            break;
        case 'weddingForm':
            app.innerHTML = getWeddingFormHTML();
            attachWeddingFormEvents();
            break;
        case 'weddingDesignSelect':
            app.innerHTML = getWeddingDesignSelectHTML();
            attachWeddingDesignSelectEvents();
            break;
        case 'pujaForm':
            app.innerHTML = getPujaFormHTML();
            attachPujaFormEvents();
            break;
        case 'pujaDesignSelect':
            app.innerHTML = getPujaDesignSelectHTML();
            attachPujaDesignSelectEvents();
            break;
        case 'annaForm':
            app.innerHTML = getAnnaprashanFormHTML();
            attachAnnaprashanFormEvents();
            break;
        case 'annaDesignSelect':
            app.innerHTML = getAnnaDesignSelectHTML();
            attachAnnaDesignSelectEvents();
            break;
        case 'houseForm':
            app.innerHTML = getHousewarmingFormHTML();
            attachHousewarmingFormEvents();
            break;
        case 'houseDesignSelect':
            app.innerHTML = getHouseDesignSelectHTML();
            attachHouseDesignSelectEvents();
            break;
        case 'anniversaryForm':
            app.innerHTML = getAnniversaryFormHTML();
            attachAnniversaryFormEvents();
            break;
        case 'anniversaryDesignSelect':
            app.innerHTML = getAnniversaryDesignSelectHTML();
            attachAnniversaryDesignSelectEvents();
            break;
        case 'confForm':
            app.innerHTML = getConfFormHTML();
            attachConfFormEvents();
            break;
        case 'birthdayForm':
            app.innerHTML = getBirthdayFormHTML();
            attachBirthdayFormEvents();
            break;
        case 'birthdayDesignSelect':
            app.innerHTML = getBirthdayDesignSelectHTML();
            attachBirthdayDesignSelectEvents();
            break;
    }
}

function getHomeHTML() {
    return `
        <header style="padding: 2rem 0;">
            <h1 style="font-family: 'Cinzel', serif; font-size: 3.5rem; text-shadow: 2px 2px 4px rgba(0,0,0,0.5); margin-bottom: 0;">Aura Invites</h1>
            <h2 style="font-family: 'Great Vibes', cursive; font-size: 2.5rem; color: #facc15; margin: 0.5rem 0 1rem 0; font-weight: normal; letter-spacing: 1px;">- A Pramit’s Paperless GenVite Creation -</h2>
            <p style="font-size: 1.1rem;">Crafting memories with premium digital invitations</p>
        </header>
        <div class="home-container">
            <div class="option-card wedding" id="btn-wedding">
                <i class="fa-solid fa-rings-wedding icon"></i>
                <h2>Wedding Invitation</h2>
                <p>Create a stunning traditional wedding card with personalized details and a beautiful couple's portrait.</p>
            </div>
            <div class="option-card anniversary" id="btn-anniversary">
                <i class="fa-solid fa-champagne-glasses icon"></i>
                <h2>Wedding Anniversary</h2>
                <p>Celebrate years of togetherness with a beautiful, timeless anniversary invitation.</p>
            </div>
            <div class="option-card puja" id="btn-puja">
                <i class="fa-solid fa-om icon"></i>
                <h2>Durga Puja Invitation</h2>
                <p>Design a beautiful Sarbojanin Durgotsav invitation card for your club or community with elegant themes.</p>
            </div>
            <div class="option-card annaprashan" id="btn-annaprashan">
                <i class="fa-solid fa-baby icon"></i>
                <h2>Annaprashan Invitation</h2>
                <p>Create a beautiful, traditional first rice-eating ceremony card for your little one.</p>
            </div>
            <div class="option-card housewarming" id="btn-housewarming">
                <i class="fa-solid fa-house-chimney icon"></i>
                <h2>Housewarming (Griha Pravesh)</h2>
                <p>Invite your loved ones to celebrate your new home with a traditional Griha Pravesh card.</p>
            </div>
            <div class="option-card conf" id="btn-conf">
                <i class="fa-solid fa-microphone-lines icon"></i>
                <h2>Conference / Seminar</h2>
                <p>Generate a professional invitation for your corporate event, workshop, or seminar.</p>
            </div>
            <div class="option-card birthday" id="btn-birthday">
                <i class="fa-solid fa-cake-candles icon"></i>
                <h2>Birthday Party</h2>
                <p>Create a fun and colorful birthday invitation card for your special day.</p>
            </div>
        </div>
    `;
}

function attachHomeEvents() {
    document.getElementById('btn-wedding').addEventListener('click', () => {
        currentView = 'weddingForm';
        render();
    });
    document.getElementById('btn-puja').addEventListener('click', () => {
        currentView = 'pujaForm';
        render();
    });
    document.getElementById('btn-annaprashan').addEventListener('click', () => {
        currentView = 'annaForm';
        render();
    });
    document.getElementById('btn-housewarming').addEventListener('click', () => {
        currentView = 'houseForm';
        render();
    });
    document.getElementById('btn-anniversary').addEventListener('click', () => {
        currentView = 'anniversaryForm';
        render();
    });
    document.getElementById('btn-conf').addEventListener('click', () => {
        currentView = 'confForm';
        render();
    });
    document.getElementById('btn-birthday').addEventListener('click', () => {
        currentView = 'birthdayForm';
        render();
    });
}

function getWeddingFormHTML() {
    return `
        <header>
            <h1>Wedding Invitation</h1>
            <p>Enter the details to generate your premium wedding card</p>
        </header>
        <div class="form-container">
            <div class="form-header">
                <h2>Event Details</h2>
            </div>
            <form id="wedding-form">
                <div class="form-grid">
                    <div class="form-group">
                        <label>Bride's Name</label>
                        <input type="text" id="brideName" required placeholder="e.g. Aditi">
                    </div>
                    <div class="form-group">
                        <label>Groom's Name</label>
                        <input type="text" id="groomName" required placeholder="e.g. Rohan">
                    </div>
                    
                    <div class="form-group">
                        <label>Bride's Mother's Name</label>
                        <input type="text" id="brideMother" required placeholder="e.g. Sunita Sharma">
                    </div>
                    <div class="form-group">
                        <label>Bride's Father's Name</label>
                        <input type="text" id="brideFather" required placeholder="e.g. Rajesh Sharma">
                    </div>

                    <div class="form-group">
                        <label>Groom's Mother's Name</label>
                        <input type="text" id="groomMother" required placeholder="e.g. Meena Verma">
                    </div>
                    <div class="form-group">
                        <label>Groom's Father's Name</label>
                        <input type="text" id="groomFather" required placeholder="e.g. Suresh Verma">
                    </div>

                    <div class="form-group">
                        <label>Wedding Date</label>
                        <input type="date" id="date" required>
                    </div>
                    <div class="form-group">
                        <label>Wedding Time</label>
                        <input type="time" id="time" required>
                    </div>
                    <div class="form-group full-width">
                        <label>Venue Details</label>
                        <textarea id="venue" rows="2" required placeholder="The Grand Palace, New Delhi"></textarea>
                    </div>
                    <div class="form-group full-width">
                        <label>RSVP Email ID (Optional)</label>
                        <input type="email" id="email" placeholder="rsvp@example.com">
                    </div>
                    <div class="form-group full-width">
                        <label>Couple Photo (JPG/PNG - Optional)</label>
                        <div class="file-upload-wrapper" id="upload-wrapper">
                            <input type="file" id="photo" accept="image/png, image/jpeg">
                            <div class="file-upload-content" id="upload-content">
                                <i class="fa-solid fa-cloud-arrow-up"></i>
                                <p>Click here to upload a beautiful picture of the couple</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" id="btn-back"><i class="fa-solid fa-arrow-left"></i> Back</button>
                    <button type="submit" class="btn"><i class="fa-solid fa-wand-magic-sparkles"></i> Generate Card</button>
                </div>
            </form>
        </div>
    `;
}

function attachWeddingFormEvents() {
    photoDataUrl = null;
    
    document.getElementById('btn-back').addEventListener('click', () => {
        currentView = 'home';
        render();
    });

    const photoInput = document.getElementById('photo');
    const uploadContent = document.getElementById('upload-content');
    
    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                photoDataUrl = event.target.result;
                uploadContent.innerHTML = `<i class="fa-solid fa-check-circle" style="color: #4ade80; font-size: 2.5rem; margin-bottom: 1rem; display: block;"></i><p style="color: #f8fafc; font-weight: 500;">${file.name} successfully selected!</p>`;
            };
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('wedding-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = {
            brideName: document.getElementById('brideName').value,
            groomName: document.getElementById('groomName').value,
            brideMother: document.getElementById('brideMother').value,
            brideFather: document.getElementById('brideFather').value,
            groomMother: document.getElementById('groomMother').value,
            groomFather: document.getElementById('groomFather').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            venue: document.getElementById('venue').value,
            email: document.getElementById('email').value,
            photoUrl: photoDataUrl
        };
        weddingData = data;
        currentView = 'weddingDesignSelect';
        render();
    });
}

function getWeddingDesignSelectHTML() {
    return `
        <header>
            <h1>Select Card Design</h1>
            <p>Choose from 5 beautiful Traditional Wedding themes</p>
        </header>
        <div class="form-container" style="max-width: 900px;">
            <div class="design-grid">
                <div class="design-option w-theme-1" data-theme="1">
                    <div class="design-label" style="font-size: 0.8rem;">1. Royal Peacock & Lotus</div>
                </div>
                <div class="design-option w-theme-2" data-theme="2">
                    <div class="design-label" style="font-size: 0.8rem;">2. Emerald Grandeur</div>
                </div>
                <div class="design-option w-theme-3" data-theme="3">
                    <div class="design-label" style="font-size: 0.8rem;">3. Crimson Palace</div>
                </div>
                <div class="design-option w-theme-4" data-theme="4">
                    <div class="design-label" style="font-size: 0.8rem;">4. Forest Green Elegance</div>
                </div>
                <div class="design-option w-theme-5" data-theme="5">
                    <div class="design-label" style="font-size: 0.8rem;">5. Golden Ganesha & Baraat</div>
                </div>
            </div>
            <div class="form-actions" style="margin-top: 2rem;">
                <button class="btn btn-outline" onclick="currentView='weddingForm'; render();"><i class="fa-solid fa-arrow-left"></i> Back to Details</button>
            </div>
        </div>
    `;
}

function attachWeddingDesignSelectEvents() {
    const options = document.querySelectorAll('.design-option');
    options.forEach(opt => {
        opt.addEventListener('click', (e) => {
            const themeId = e.currentTarget.getAttribute('data-theme');
            renderWeddingCardView(weddingData, themeId);
        });
    });
}

function getAnniversaryFormHTML() {
    return `
        <header>
            <h1>Wedding Anniversary</h1>
            <p>Enter the details to create a beautiful anniversary invitation</p>
        </header>
        <div class="form-container">
            <div class="form-header">
                <h2>Celebration Details</h2>
            </div>
            <form id="anniversary-form">
                <div class="form-grid">
                    <div class="form-group full-width">
                        <label>Anniversary Year (e.g. 25th, 50th)</label>
                        <input type="text" id="anniYear" required placeholder="e.g. 25th">
                    </div>
                    <div class="form-group">
                        <label>Partner 1 Name</label>
                        <input type="text" id="anniHusband" required placeholder="e.g. Rajesh">
                    </div>
                    <div class="form-group">
                        <label>Partner 2 Name</label>
                        <input type="text" id="anniWife" required placeholder="e.g. Sunita">
                    </div>
                    <div class="form-group full-width">
                        <label>Hosted By (Names of Children/Family)</label>
                        <input type="text" id="anniHost" required placeholder="e.g. Rahul & Priya Sharma">
                    </div>
                    <div class="form-group">
                        <label>Date</label>
                        <input type="date" id="anniDate" required>
                    </div>
                    <div class="form-group">
                        <label>Day</label>
                        <select id="anniDay" required style="background-color: rgba(15, 23, 42, 0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 1rem; color: var(--text-main); font-family: 'Inter', sans-serif; font-size: 1rem;">
                            <option value="Sunday">Sunday</option>
                            <option value="Monday">Monday</option>
                            <option value="Tuesday">Tuesday</option>
                            <option value="Wednesday">Wednesday</option>
                            <option value="Thursday">Thursday</option>
                            <option value="Friday">Friday</option>
                            <option value="Saturday">Saturday</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Time</label>
                        <input type="time" id="anniTime" required>
                    </div>
                    <div class="form-group">
                        <label>RSVP / Contact Number</label>
                        <input type="tel" id="anniPhone" required placeholder="+91 9876543210">
                    </div>
                    <div class="form-group full-width">
                        <label>Venue (Full Address / Venue Name)</label>
                        <textarea id="anniVenue" rows="2" required placeholder="The Grand Palace, New Delhi"></textarea>
                    </div>
                    <div class="form-group full-width">
                        <label>Couple Photo (JPG/PNG - Optional)</label>
                        <div class="file-upload-wrapper" id="anni-upload-wrapper">
                            <input type="file" id="anniPhoto" accept="image/png, image/jpeg">
                            <div class="file-upload-content" id="anni-upload-content">
                                <i class="fa-solid fa-cloud-arrow-up"></i>
                                <p>Click to upload a beautiful picture of the couple</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" id="btn-back-anni"><i class="fa-solid fa-arrow-left"></i> Back</button>
                    <button type="submit" class="btn"><i class="fa-solid fa-wand-magic-sparkles"></i> Generate Card</button>
                </div>
            </form>
        </div>
    `;
}

function attachAnniversaryFormEvents() {
    photoDataUrl = null;
    document.getElementById('btn-back-anni').addEventListener('click', () => {
        currentView = 'home';
        render();
    });

    const photoInput = document.getElementById('anniPhoto');
    const uploadContent = document.getElementById('anni-upload-content');
    
    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                photoDataUrl = event.target.result;
                uploadContent.innerHTML = `<i class="fa-solid fa-check-circle" style="color: #4ade80; font-size: 2.5rem; margin-bottom: 1rem; display: block;"></i><p style="color: #f8fafc; font-weight: 500;">${file.name} successfully selected!</p>`;
            };
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('anniversary-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const dateInput = document.getElementById('anniDate').value;
        const formattedDate = dateInput ? new Date(dateInput).toLocaleDateString('en-GB') : '';

        const data = {
            year: document.getElementById('anniYear').value,
            husband: document.getElementById('anniHusband').value,
            wife: document.getElementById('anniWife').value,
            host: document.getElementById('anniHost').value,
            date: formattedDate,
            day: document.getElementById('anniDay').value,
            time: document.getElementById('anniTime').value,
            venue: document.getElementById('anniVenue').value,
            phone: document.getElementById('anniPhone').value,
            photoUrl: photoDataUrl
        };
        anniversaryData = data;
        currentView = 'anniversaryDesignSelect';
        render();
    });
}

function getAnniversaryDesignSelectHTML() {
    return `
        <header>
            <h1>Select Card Design</h1>
            <p>Choose from 5 beautiful Traditional themes for your Anniversary</p>
        </header>
        <div class="form-container" style="max-width: 900px;">
            <div class="design-grid">
                <div class="design-option w-theme-1" data-theme="1">
                    <div class="design-label" style="font-size: 0.8rem;">1. Royal Peacock & Lotus</div>
                </div>
                <div class="design-option w-theme-2" data-theme="2">
                    <div class="design-label" style="font-size: 0.8rem;">2. Emerald Grandeur</div>
                </div>
                <div class="design-option w-theme-3" data-theme="3">
                    <div class="design-label" style="font-size: 0.8rem;">3. Crimson Palace</div>
                </div>
                <div class="design-option w-theme-4" data-theme="4">
                    <div class="design-label" style="font-size: 0.8rem;">4. Forest Green Elegance</div>
                </div>
                <div class="design-option w-theme-5" data-theme="5">
                    <div class="design-label" style="font-size: 0.8rem;">5. Golden Ganesha & Baraat</div>
                </div>
            </div>
            <div class="form-actions" style="margin-top: 2rem;">
                <button class="btn btn-outline" onclick="currentView='anniversaryForm'; render();"><i class="fa-solid fa-arrow-left"></i> Back to Details</button>
            </div>
        </div>
    `;
}

function attachAnniversaryDesignSelectEvents() {
    const options = document.querySelectorAll('.design-option');
    options.forEach(opt => {
        opt.addEventListener('click', (e) => {
            const themeId = e.currentTarget.getAttribute('data-theme');
            renderAnniversaryCardView(anniversaryData, themeId);
        });
    });
}

function getPujaFormHTML() {
    return `
        <header>
            <h1>Durga Puja Invitation</h1>
            <p>Enter the details to create a beautiful community invitation</p>
        </header>
        <div class="form-container">
            <div class="form-header">
                <h2>Pujo Details</h2>
            </div>
            <form id="puja-form">
                <div class="form-grid">
                    <div class="form-group full-width">
                        <label>Organizer / Club Name</label>
                        <input type="text" id="clubName" required placeholder="e.g. Agragami Sangha Sarbojanin Durgotsav">
                    </div>
                    <div class="form-group full-width">
                        <label>Complete Address / Venue</label>
                        <textarea id="pujaAddress" rows="2" required placeholder="123 Park Street, Near South City, Kolkata"></textarea>
                    </div>
                    <div class="form-group">
                        <label>Pujo Dates</label>
                        <input type="text" id="pujaDates" required placeholder="e.g. 20th - 24th Oct 2026">
                    </div>
                    <div class="form-group">
                        <label>Contact Phone</label>
                        <input type="tel" id="pujaPhone" required placeholder="+91 9876543210">
                    </div>
                    <div class="form-group full-width">
                        <label>Event Photo (Optional)</label>
                        <div class="file-upload-wrapper" id="puja-upload-wrapper">
                            <input type="file" id="pujaPhoto" accept="image/png, image/jpeg">
                            <div class="file-upload-content" id="puja-upload-content">
                                <i class="fa-solid fa-cloud-arrow-up"></i>
                                <p>Click to upload an image (e.g. Club logo or Maa Durga)</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" id="btn-back-puja"><i class="fa-solid fa-arrow-left"></i> Back</button>
                    <button type="submit" class="btn"><i class="fa-solid fa-wand-magic-sparkles"></i> Generate Card</button>
                </div>
            </form>
        </div>
    `;
}

function attachPujaFormEvents() {
    photoDataUrl = null;
    document.getElementById('btn-back-puja').addEventListener('click', () => {
        currentView = 'home';
        render();
    });

    const photoInput = document.getElementById('pujaPhoto');
    const uploadContent = document.getElementById('puja-upload-content');
    
    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                photoDataUrl = event.target.result;
                uploadContent.innerHTML = `<i class="fa-solid fa-check-circle" style="color: #4ade80; font-size: 2.5rem; margin-bottom: 1rem; display: block;"></i><p style="color: #f8fafc; font-weight: 500;">${file.name} successfully selected!</p>`;
            };
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('puja-form').addEventListener('submit', (e) => {
        e.preventDefault();
        pujaData = {
            clubName: document.getElementById('clubName').value,
            address: document.getElementById('pujaAddress').value,
            dates: document.getElementById('pujaDates').value,
            phone: document.getElementById('pujaPhone').value,
            photoUrl: photoDataUrl
        };
        currentView = 'pujaDesignSelect';
        render();
    });
}

function getPujaDesignSelectHTML() {
    return `
        <header>
            <h1>Select Card Design</h1>
            <p>Choose from our premium Traditional Durga Puja themes</p>
        </header>
        <div class="form-container" style="max-width: 900px;">
            <div class="design-grid">
                <div class="design-option theme-1" data-theme="1">
                    <div class="design-label">1. Classic Terracotta</div>
                </div>
                <div class="design-option theme-2" data-theme="2">
                    <div class="design-label">2. Divine Mahamaya</div>
                </div>
                <div class="design-option theme-3" data-theme="3">
                    <div class="design-label">3. Golden Durgotsav</div>
                </div>
                <div class="design-option theme-4" data-theme="4">
                    <div class="design-label">4. Crimson Heritage</div>
                </div>
                <div class="design-option theme-5" data-theme="5">
                    <div class="design-label">5. Royal Sharodiya</div>
                </div>
            </div>
            <div class="form-actions" style="margin-top: 2rem;">
                <button class="btn btn-outline" onclick="currentView='pujaForm'; render();"><i class="fa-solid fa-arrow-left"></i> Back to Details</button>
            </div>
        </div>
    `;
}

function attachPujaDesignSelectEvents() {
    const options = document.querySelectorAll('.design-option');
    options.forEach(opt => {
        opt.addEventListener('click', (e) => {
            const themeId = e.currentTarget.getAttribute('data-theme');
            renderPujaCardView(pujaData, themeId);
        });
    });
}

function getAnnaprashanFormHTML() {
    return `
        <header>
            <h1>Annaprashan Invitation</h1>
            <p>Enter the details to create a beautiful card for your little one</p>
        </header>
        <div class="form-container">
            <div class="form-header">
                <h2>Ceremony Details</h2>
            </div>
            <form id="anna-form">
                <div class="form-grid">
                    <div class="form-group full-width">
                        <label>Baby's Name</label>
                        <input type="text" id="annaBabyName" required placeholder="e.g. Aryan">
                    </div>
                    <div class="form-group">
                        <label>Mother's Name</label>
                        <input type="text" id="annaMotherName" required placeholder="e.g. Sunita Sharma">
                    </div>
                    <div class="form-group">
                        <label>Father's Name</label>
                        <input type="text" id="annaFatherName" required placeholder="e.g. Rajesh Sharma">
                    </div>
                    <div class="form-group full-width">
                        <label>Sibling's Name (Optional)</label>
                        <input type="text" id="annaSiblingName" placeholder="e.g. Aarav (Big Brother)">
                    </div>
                    <div class="form-group">
                        <label>Date</label>
                        <input type="date" id="annaDate" required>
                    </div>
                    <div class="form-group">
                        <label>Day</label>
                        <select id="annaDay" required style="background-color: rgba(15, 23, 42, 0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 1rem; color: var(--text-main); font-family: 'Inter', sans-serif; font-size: 1rem;">
                            <option value="Sunday">Sunday</option>
                            <option value="Monday">Monday</option>
                            <option value="Tuesday">Tuesday</option>
                            <option value="Wednesday">Wednesday</option>
                            <option value="Thursday">Thursday</option>
                            <option value="Friday">Friday</option>
                            <option value="Saturday">Saturday</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Time</label>
                        <input type="time" id="annaTime" required>
                    </div>
                    <div class="form-group">
                        <label>Contact Number</label>
                        <input type="tel" id="annaPhone" required placeholder="+91 9876543210">
                    </div>
                    <div class="form-group full-width">
                        <label>Venue</label>
                        <textarea id="annaVenue" rows="2" required placeholder="The Grand Palace, New Delhi"></textarea>
                    </div>
                    <div class="form-group full-width">
                        <label>Baby's Photo (Optional)</label>
                        <div class="file-upload-wrapper" id="anna-upload-wrapper">
                            <input type="file" id="annaPhoto" accept="image/png, image/jpeg">
                            <div class="file-upload-content" id="anna-upload-content">
                                <i class="fa-solid fa-cloud-arrow-up"></i>
                                <p>Click to upload a picture of your baby</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" id="btn-back-anna"><i class="fa-solid fa-arrow-left"></i> Back</button>
                    <button type="submit" class="btn"><i class="fa-solid fa-wand-magic-sparkles"></i> Generate Card</button>
                </div>
            </form>
        </div>
    `;
}

function attachAnnaprashanFormEvents() {
    photoDataUrl = null;
    document.getElementById('btn-back-anna').addEventListener('click', () => {
        currentView = 'home';
        render();
    });

    const photoInput = document.getElementById('annaPhoto');
    const uploadContent = document.getElementById('anna-upload-content');
    
    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                photoDataUrl = event.target.result;
                uploadContent.innerHTML = `<i class="fa-solid fa-check-circle" style="color: #4ade80; font-size: 2.5rem; margin-bottom: 1rem; display: block;"></i><p style="color: #f8fafc; font-weight: 500;">${file.name} successfully selected!</p>`;
            };
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('anna-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const dateInput = document.getElementById('annaDate').value;
        const formattedDate = dateInput ? new Date(dateInput).toLocaleDateString('en-GB') : '';

        const data = {
            babyName: document.getElementById('annaBabyName').value,
            motherName: document.getElementById('annaMotherName').value,
            fatherName: document.getElementById('annaFatherName').value,
            siblingName: document.getElementById('annaSiblingName').value,
            date: formattedDate,
            day: document.getElementById('annaDay').value,
            time: document.getElementById('annaTime').value,
            phone: document.getElementById('annaPhone').value,
            venue: document.getElementById('annaVenue').value,
            photoUrl: photoDataUrl
        };
        annaData = data;
        currentView = 'annaDesignSelect';
        render();
    });
}

function getAnnaDesignSelectHTML() {
    return `
        <header>
            <h1>Select Card Design</h1>
            <p>Choose from our beautiful Traditional Annaprashan themes</p>
        </header>
        <div class="form-container" style="max-width: 900px;">
            <div class="design-grid">
                <div class="design-option anna-theme-1" data-theme="1">
                    <div class="design-label">1. Classic Festive</div>
                </div>
                <div class="design-option anna-theme-2" data-theme="2">
                    <div class="design-label">2. Teddy Celebration</div>
                </div>
                <div class="design-option anna-theme-3" data-theme="3">
                    <div class="design-label">3. Golden Cradle</div>
                </div>
                <div class="design-option anna-theme-4" data-theme="4">
                    <div class="design-label">4. Om Ganesha Blessing</div>
                </div>
            </div>
            <div class="form-actions" style="margin-top: 2rem;">
                <button class="btn btn-outline" onclick="currentView='annaForm'; render();"><i class="fa-solid fa-arrow-left"></i> Back to Details</button>
            </div>
        </div>
    `;
}

function attachAnnaDesignSelectEvents() {
    const options = document.querySelectorAll('.design-option');
    options.forEach(opt => {
        opt.addEventListener('click', (e) => {
            const themeId = e.currentTarget.getAttribute('data-theme');
            renderAnnaprashanCardView(annaData, themeId);
        });
    });
}

function getHousewarmingFormHTML() {
    return `
        <header>
            <h1>Housewarming (Griha Pravesh)</h1>
            <p>Enter the details to create a beautiful invitation for your new home</p>
        </header>
        <div class="form-container">
            <div class="form-header">
                <h2>Event Details</h2>
            </div>
            <form id="house-form">
                <div class="form-grid">
                    <div class="form-group full-width">
                        <label>The New Address (Full Address / Google Maps Link)</label>
                        <textarea id="houseAddress" rows="2" required placeholder="e.g. 123 Harmony Enclave, Bangalore"></textarea>
                    </div>
                    <div class="form-group">
                        <label>Date</label>
                        <input type="date" id="houseDate" required>
                    </div>
                    <div class="form-group">
                        <label>Day</label>
                        <select id="houseDay" required style="background-color: rgba(15, 23, 42, 0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 1rem; color: var(--text-main); font-family: 'Inter', sans-serif; font-size: 1rem;">
                            <option value="Sunday">Sunday</option>
                            <option value="Monday">Monday</option>
                            <option value="Tuesday">Tuesday</option>
                            <option value="Wednesday">Wednesday</option>
                            <option value="Thursday">Thursday</option>
                            <option value="Friday">Friday</option>
                            <option value="Saturday">Saturday</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Time</label>
                        <input type="time" id="houseTime" required>
                    </div>
                    <div class="form-group">
                        <label>RSVP / Contact Number</label>
                        <input type="tel" id="housePhone" required placeholder="+91 9876543210">
                    </div>
                    <div class="form-group full-width">
                        <label>Hosted By (Your Names / Family Name)</label>
                        <input type="text" id="houseHost" required placeholder="e.g. The Sharma Family">
                    </div>
                    <div class="form-group full-width">
                        <label>House / Family Photo (Optional - Ganesh image is included by default)</label>
                        <div class="file-upload-wrapper" id="house-upload-wrapper">
                            <input type="file" id="housePhoto" accept="image/png, image/jpeg">
                            <div class="file-upload-content" id="house-upload-content">
                                <i class="fa-solid fa-cloud-arrow-up"></i>
                                <p>Click to upload an image of your new home or family</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" id="btn-back-house"><i class="fa-solid fa-arrow-left"></i> Back</button>
                    <button type="submit" class="btn"><i class="fa-solid fa-wand-magic-sparkles"></i> Generate Card</button>
                </div>
            </form>
        </div>
    `;
}

function attachHousewarmingFormEvents() {
    photoDataUrl = null;
    document.getElementById('btn-back-house').addEventListener('click', () => {
        currentView = 'home';
        render();
    });

    const photoInput = document.getElementById('housePhoto');
    const uploadContent = document.getElementById('house-upload-content');
    
    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                photoDataUrl = event.target.result;
                uploadContent.innerHTML = `<i class="fa-solid fa-check-circle" style="color: #4ade80; font-size: 2.5rem; margin-bottom: 1rem; display: block;"></i><p style="color: #f8fafc; font-weight: 500;">${file.name} successfully selected!</p>`;
            };
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('house-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const dateInput = document.getElementById('houseDate').value;
        const formattedDate = dateInput ? new Date(dateInput).toLocaleDateString('en-GB') : '';

        const data = {
            address: document.getElementById('houseAddress').value,
            date: formattedDate,
            day: document.getElementById('houseDay').value,
            time: document.getElementById('houseTime').value,
            host: document.getElementById('houseHost').value,
            phone: document.getElementById('housePhone').value,
            photoUrl: photoDataUrl
        };
        houseData = data;
        currentView = 'houseDesignSelect';
        render();
    });
}

function getHouseDesignSelectHTML() {
    return `
        <header>
            <h1>Select Card Design</h1>
            <p>Choose from our beautiful Traditional Housewarming themes</p>
        </header>
        <div class="form-container" style="max-width: 900px;">
            <div class="design-grid">
                <div class="design-option house-theme-1" data-theme="1">
                    <div class="design-label">1. Classic Ganesha</div>
                </div>
                <div class="design-option house-theme-2" data-theme="2">
                    <div class="design-label">2. Royal Entrance</div>
                </div>
                <div class="design-option house-theme-3" data-theme="3">
                    <div class="design-label">3. Floral Welcome</div>
                </div>
            </div>
            <div class="form-actions" style="margin-top: 2rem;">
                <button class="btn btn-outline" onclick="currentView='houseForm'; render();"><i class="fa-solid fa-arrow-left"></i> Back to Details</button>
            </div>
        </div>
    `;
}

function attachHouseDesignSelectEvents() {
    const options = document.querySelectorAll('.design-option');
    options.forEach(opt => {
        opt.addEventListener('click', (e) => {
            const themeId = e.currentTarget.getAttribute('data-theme');
            renderHousewarmingCardView(houseData, themeId);
        });
    });
}

function getConfFormHTML() {
    return `
        <header>
            <h1>Conference / Seminar Invitation</h1>
            <p>Enter the details to create a professional event invitation</p>
        </header>
        <div class="form-container">
            <div class="form-header">
                <h2>Event Details</h2>
            </div>
            <form id="conf-form">
                <div class="form-grid">
                    <div class="form-group full-width">
                        <label>Conference / Seminar Name</label>
                        <input type="text" id="confName" required placeholder="e.g. Global Tech Summit 2026">
                    </div>
                    <div class="form-group full-width">
                        <label>Topic / Field</label>
                        <input type="text" id="confTopic" required placeholder="e.g. Data Science & AI">
                    </div>
                    <div class="form-group full-width">
                        <label>Keynote Speakers</label>
                        <input type="text" id="confSpeakers" required placeholder="e.g. Dr. Jane Smith & John Doe">
                    </div>
                    <div class="form-group full-width">
                        <label>Interactive Workshops Topic</label>
                        <input type="text" id="confWorkshop" required placeholder="e.g. AI Prompt Engineering Basics">
                    </div>
                    
                    <div class="form-group">
                        <label>Date</label>
                        <input type="date" id="confDate" required>
                    </div>
                    <div class="form-group">
                        <label>RSVP By Date</label>
                        <input type="date" id="confRsvpDate" required>
                    </div>

                    <div class="form-group">
                        <label>Start Time</label>
                        <input type="time" id="confStartTime" required>
                    </div>
                    <div class="form-group">
                        <label>End Time</label>
                        <input type="time" id="confEndTime" required>
                    </div>

                    <div class="form-group full-width">
                        <label>Venue (Insert Room/Hall Name, Building, City)</label>
                        <textarea id="confVenue" rows="2" required placeholder="e.g. Main Auditorium, Tech Park, Bangalore"></textarea>
                    </div>
                    
                    <div class="form-group full-width">
                        <label>Virtual Option Link (Optional)</label>
                        <input type="url" id="confVirtual" placeholder="e.g. https://zoom.us/j/123456789">
                    </div>
                    
                    <div class="form-group">
                        <label>Registration Link</label>
                        <input type="url" id="confRegLink" required placeholder="e.g. https://eventbrite.com/register">
                    </div>
                    <div class="form-group">
                        <label>Inquiries (Contact Number or Email)</label>
                        <input type="text" id="confContact" required placeholder="e.g. info@summit.com">
                    </div>

                    <div class="form-group full-width">
                        <label>Event Logo / Banner (Optional)</label>
                        <div class="file-upload-wrapper" id="conf-upload-wrapper">
                            <input type="file" id="confPhoto" accept="image/png, image/jpeg">
                            <div class="file-upload-content" id="conf-upload-content">
                                <i class="fa-solid fa-cloud-arrow-up"></i>
                                <p>Click to upload an event logo or banner</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" id="btn-back-conf"><i class="fa-solid fa-arrow-left"></i> Back</button>
                    <button type="submit" class="btn"><i class="fa-solid fa-wand-magic-sparkles"></i> Generate Card</button>
                </div>
            </form>
        </div>
    `;
}

function attachConfFormEvents() {
    photoDataUrl = null;
    document.getElementById('btn-back-conf').addEventListener('click', () => {
        currentView = 'home';
        render();
    });

    const photoInput = document.getElementById('confPhoto');
    const uploadContent = document.getElementById('conf-upload-content');
    
    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                photoDataUrl = event.target.result;
                uploadContent.innerHTML = `<i class="fa-solid fa-check-circle" style="color: #4ade80; font-size: 2.5rem; margin-bottom: 1rem; display: block;"></i><p style="color: #f8fafc; font-weight: 500;">${file.name} successfully selected!</p>`;
            };
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('conf-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const dateInput = document.getElementById('confDate').value;
        const formattedDate = dateInput ? new Date(dateInput).toLocaleDateString('en-GB') : '';

        const rsvpInput = document.getElementById('confRsvpDate').value;
        const formattedRsvpDate = rsvpInput ? new Date(rsvpInput).toLocaleDateString('en-GB') : '';

        const data = {
            name: document.getElementById('confName').value,
            topic: document.getElementById('confTopic').value,
            speakers: document.getElementById('confSpeakers').value,
            workshop: document.getElementById('confWorkshop').value,
            date: formattedDate,
            rsvpDate: formattedRsvpDate,
            startTime: document.getElementById('confStartTime').value,
            endTime: document.getElementById('confEndTime').value,
            venue: document.getElementById('confVenue').value,
            virtual: document.getElementById('confVirtual').value,
            regLink: document.getElementById('confRegLink').value,
            contact: document.getElementById('confContact').value,
            photoUrl: photoDataUrl
        };
        renderConfCardView(data);
    });
}

function formatDate(dateString) {
    if (!dateString) return '';
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function formatTime(timeString) {
    if (!timeString) return '';
    const [hourString, minute] = timeString.split(':');
    let hour = parseInt(hourString);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12;
    hour = hour ? hour : 12; 
    return hour + ':' + minute + ' ' + ampm;
}

function renderWeddingCardView(data, themeId = '1') {
    const formattedDate = formatDate(data.date);
    const formattedTime = formatTime(data.time);
    
    let photoHTML = '';
    if (data.photoUrl) {
        photoHTML = `
            <div class="card-photo-container">
                <img src="${data.photoUrl}" alt="Couple Photo">
            </div>
        `;
    }

    const html = `
        <header>
            <h1>Your Masterpiece is Ready</h1>
            <p>Preview and save your beautiful invitation card</p>
        </header>
        <div class="result-container">
            <div class="card-actions">
                <button class="btn btn-outline" onclick="currentView='weddingForm'; render();"><i class="fa-solid fa-edit"></i> Edit Details</button>
                <button class="btn" onclick="window.print()"><i class="fa-solid fa-download"></i> Print / Save PDF</button>
            </div>
            
            <div class="generated-card wedding-card w-theme-${themeId}">
                <div class="card-inner-overlay">
                    ${photoHTML}
                    <div class="invite-text" style="font-size: 1.4rem;">✨ Together is a Beautiful Place to Be ✨</div>
                    <div class="invitation-body" style="margin-bottom: 1.5rem; text-align: center; color: #4a1c0d; font-family: 'Playfair Display', serif; font-size: 1.1rem;">
                        We are overjoyed to invite you to celebrate the wedding of our children as they embark on their new journey together! 💍🥂
                    </div>

                    <div style="font-family: 'Cinzel', serif; font-size: 1rem; color: #8c1c1c; margin-bottom: 0.5rem;">The Happy Couple:</div>
                    <div class="couple-names" style="font-size: 3.5rem; margin-bottom: 1.5rem;">
                        👰 ${data.brideName} & ${data.groomName} 🤵
                    </div>

                    <div class="parents-section" style="display: flex; justify-content: space-around; width: 100%; margin-bottom: 1.5rem;">
                        <div style="text-align: center;">
                            <div style="font-family: 'Playfair Display', serif; font-weight: bold; color: #5a1818;">Proud Parents of the Bride:</div>
                            <div style="font-family: 'Cinzel', serif; font-size: 0.9rem; color: #8c1c1c;">🌸 ${data.brideMother} & ${data.brideFather}</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-family: 'Playfair Display', serif; font-weight: bold; color: #5a1818;">Proud Parents of the Groom:</div>
                            <div style="font-family: 'Cinzel', serif; font-size: 0.9rem; color: #8c1c1c;">🌿 ${data.groomMother} & ${data.groomFather}</div>
                        </div>
                    </div>

                    <div class="details-box" style="width: 90%; padding: 1rem 0;">
                        <div style="font-family: 'Cinzel', serif; font-size: 1.1rem; color: #8c1c1c; margin-bottom: 0.5rem;">Wedding Details:</div>
                        <div class="detail-item"><i class="fa-regular fa-calendar"></i> ${formattedDate}</div>
                        <div class="detail-item"><i class="fa-regular fa-clock"></i> ${formattedTime}</div>
                        <div class="detail-item"><i class="fa-solid fa-location-dot"></i> ${data.venue}</div>
                    </div>

                    <div class="invitation-body" style="margin: 1rem 0; text-align: center; color: #4a1c0d; font-family: 'Playfair Display', serif; font-size: 1rem;">
                        Your presence and blessings are the greatest gifts we could receive. Let’s make memories that last a lifetime! 🥂🎊
                    </div>

                    <div class="anna-footer" style="font-family: 'Inter', sans-serif; font-size: 0.9rem;">
                        ${data.email ? `<strong>RSVP:</strong> 📧 ${data.email}<br>` : ''}
                        <strong>We can't wait to celebrate with you! ❤️✨</strong>
                    </div>
                </div>
            </div>
        </div>
    `;
    app.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderAnniversaryCardView(data, themeId = '1') {
    const formattedTime = formatTime(data.time);
    
    let photoHTML = '';
    if (data.photoUrl) {
        photoHTML = `
            <div class="card-photo-container">
                <img src="${data.photoUrl}" alt="Couple Photo">
            </div>
        `;
    }

    const html = `
        <header>
            <h1>Your Masterpiece is Ready</h1>
            <p>Preview and save your beautiful invitation card</p>
        </header>
        <div class="result-container">
            <div class="card-actions">
                <button class="btn btn-outline" onclick="currentView='anniversaryForm'; render();"><i class="fa-solid fa-edit"></i> Edit Details</button>
                <button class="btn" onclick="window.print()"><i class="fa-solid fa-download"></i> Print / Save PDF</button>
            </div>
            
            <div class="generated-card anniversary-card w-theme-${themeId}">
                <div class="card-inner-overlay">
                    ${photoHTML}
                    <div class="invite-text" style="font-size: 1.6rem; color: #b01a1a; margin-bottom: 1.5rem; font-weight: bold;">✨ Cheers to Love & Laughter! ✨</div>
                    <div class="invitation-body" style="margin-bottom: 1.5rem; text-align: center; color: #4a1c0d; font-family: 'Playfair Display', serif; font-size: 1.15rem; line-height: 1.6;">
                        True love grows more beautiful with every passing year. We are delighted to invite you to celebrate the ${data.year} Wedding Anniversary of our beloved parents! 🥂💍<br><br>
                        Join us for an evening of music, memories, and celebration as we honor their journey of togetherness. ❤️🎊
                    </div>

                    <div style="font-family: 'Cinzel', serif; font-size: 1.1rem; color: #8c1c1c; margin-bottom: 0.5rem; font-weight: bold;">The Happy Couple:</div>
                    <div class="couple-names" style="font-size: 3rem; margin-bottom: 1.5rem;">
                        💑 ${data.husband} & ${data.wife}
                    </div>

                    <div style="margin-bottom: 1.5rem; text-align: center;">
                        <div style="font-family: 'Playfair Display', serif; font-weight: bold; color: #5a1818; margin-bottom: 0.3rem;">Hosted By:</div>
                        <div style="font-family: 'Cinzel', serif; font-size: 1rem; color: #8c1c1c; font-weight: 600;">👨‍👩‍👧‍👦 ${data.host}</div>
                    </div>

                    <div class="details-box" style="width: 90%; padding: 1rem 0;">
                        <div style="font-family: 'Cinzel', serif; font-size: 1.2rem; color: #8c1c1c; margin-bottom: 0.8rem; font-weight: bold;">Celebration Details:</div>
                        <div class="detail-item">📅 Date: ${data.date} 📅</div>
                        <div class="detail-item">☀️ Day: ${data.day}</div>
                        <div class="detail-item">🕕 Time: ${formattedTime} PM</div>
                        <div class="detail-item">📍 Venue: ${data.venue}</div>
                    </div>

                    <div class="anna-footer" style="font-family: 'Inter', sans-serif; font-size: 1rem; margin-top: 1rem;">
                        <strong>RSVP:</strong><br>
                        📞 ${data.phone}<br><br>
                        <strong>Your presence and blessings will make this milestone truly special. Let’s raise a toast to a lifetime of love! 🥂✨</strong>
                    </div>
                </div>
            </div>
        </div>
    `;
    app.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderPujaCardView(data, themeId = '1') {
    const html = `
        <header>
            <h1>Your Masterpiece is Ready</h1>
            <p>Preview and save your beautiful invitation card</p>
        </header>
        <div class="result-container">
            <div class="card-actions">
                <button class="btn btn-outline" onclick="currentView='pujaForm'; render();"><i class="fa-solid fa-edit"></i> Edit Details</button>
                <button class="btn" onclick="window.print()"><i class="fa-solid fa-download"></i> Print / Save PDF</button>
            </div>
            
            <div class="generated-card puja-card theme-${themeId}">
                <div class="card-inner-overlay">
                    ${data.photoUrl ? `<div class="card-photo-container"><img src="${data.photoUrl}" alt="Puja Photo"></div>` : ''}
                    <div class="header-title" style="font-size: 2.2rem;">🥁 Sharodiya Shubhechha! 🥁</div>
                    
                    <div class="invitation-body" style="margin-bottom: 1.5rem; text-align: center; color: #4a1c0d; font-family: 'Playfair Display', serif; font-size: 1.1rem;">
                        The sound of the Dhak is in the air, and the scent of Shiuli flowers fills our hearts! 🌸✨ We cordially invite you and your family to join us in celebrating the homecoming of Maa Durga. Come, be a part of the festivities, the Anjali, and the joy! 🙏🕉️
                    </div>

                    <div class="puja-details" style="background: rgba(255,255,255,0.85); padding: 1.5rem; border-radius: 10px; border: 1px solid rgba(201, 101, 28, 0.4); width: 95%;">
                        <div style="font-family: 'Cinzel', serif; font-size: 1.2rem; color: #d32f2f; margin-bottom: 1rem; font-weight: bold;">Event Details:</div>
                        <div class="detail-row">🚩 <strong>Organizer:</strong> ${data.clubName}</div>
                        <div class="detail-row">📍 <strong>Venue:</strong> ${data.address}</div>
                        <div class="detail-row">🗓️ <strong>Pujo Dates:</strong> ${data.dates}</div>
                    </div>

                    <div style="margin-top: 1.5rem; text-align: center;">
                        <div style="font-family: 'Playfair Display', serif; font-weight: bold; color: #c9651c; margin-bottom: 0.5rem;">Highlights:</div>
                        <div style="font-family: 'Inter', sans-serif; font-size: 0.9rem; color: #4a1c0d;">🎨 Stunning Pandal & Idols | 🥘 Delicious Bhog | 💃 Cultural Programs</div>
                    </div>

                    <div class="anna-footer" style="margin-top: 1.5rem; font-family: 'Inter', sans-serif;">
                        <strong>Contact for Queries:</strong><br>
                        📞 ${data.phone}
                    </div>

                    <div class="invitation-body" style="margin-top: 1rem; text-align: center; font-size: 1rem;">
                        Let’s celebrate the victory of good over evil together! 🔱💫<br>
                        <strong>Asche Bochor Abar Hobe! 🎊✨</strong>
                    </div>
                </div>
            </div>
        </div>
    `;
    app.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderAnnaprashanCardView(data, themeId = '1') {
    const formattedTime = formatTime(data.time);
    
    const html = `
        <header>
            <h1>Your Masterpiece is Ready</h1>
            <p>Preview and save your beautiful invitation card</p>
        </header>
        <div class="result-container">
            <div class="card-actions">
                <button class="btn btn-outline" onclick="currentView='annaForm'; render();"><i class="fa-solid fa-edit"></i> Edit Details</button>
                <button class="btn" onclick="window.print()"><i class="fa-solid fa-download"></i> Print / Save PDF</button>
            </div>
            
            <div class="generated-card anna-card anna-theme-${themeId}">
                <div class="card-inner-overlay">
                    ${data.photoUrl ? `<div class="card-photo-container"><img src="${data.photoUrl}" alt="Baby Photo"></div>` : ''}
                    <div class="anna-sparkles" style="font-size: 2.5rem;">🥣 You're Invited to a Special Milestone! 🥣</div>
                    
                    <div class="invitation-body" style="margin-bottom: 1.5rem; text-align: center; color: #4a1c0d; font-family: 'Playfair Display', serif; font-size: 1.1rem;">
                        With the blessings of the Almighty, we are thrilled to celebrate the Annaprashan (Rice Wedding) of our little bundle of joy! 👶✨<br><br>
                        Please join us as <strong>${data.babyName}</strong> tastes their very first morsel of solid food. Your presence and blessings will make this day truly auspicious. 🙏❤️
                    </div>
                    
                    <div class="anna-parents" style="margin-bottom: 1.5rem; color: #8c1c1c; font-family: 'Cinzel', serif; font-size: 1rem; line-height: 1.4;">
                        <strong>Family Details:</strong><br><br>
                        Proud Parents: ${data.motherName} & ${data.fatherName} 👩❤️👨<br>
                        ${data.siblingName ? `Excited Big Brother/Sister: ${data.siblingName} 👫` : ''}
                    </div>
                    
                    <div class="anna-details-section" style="width: 90%; padding: 1rem;">
                        <div class="anna-big-day" style="font-size: 1.2rem; margin-bottom: 0.5rem;">Event Details:</div>
                        <div class="detail-row">📅 Date: ${data.date}</div>
                        <div class="detail-row">☀️ Day: ${data.day}</div>
                        <div class="detail-row">🕚 Time: ${formattedTime}</div>
                        <div class="detail-row">📍 Venue: ${data.venue}</div>
                    </div>
                    
                    <div class="anna-footer" style="margin-top: 1rem;">
                        <strong>RSVP / Contact:</strong><br>
                        📞 ${data.phone}<br><br>
                        <strong>We can't wait to see you there! 🎈🥄🍚</strong>
                    </div>
                </div>
            </div>
        </div>
    `;
    app.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderHousewarmingCardView(data, themeId = '1') {
    const formattedTime = formatTime(data.time);
    
    const html = `
        <header>
            <h1>Your Masterpiece is Ready</h1>
            <p>Preview and save your beautiful invitation card</p>
        </header>
        <div class="result-container">
            <div class="card-actions">
                <button class="btn btn-outline" onclick="currentView='houseForm'; render();"><i class="fa-solid fa-edit"></i> Edit Details</button>
                <button class="btn" onclick="window.print()"><i class="fa-solid fa-download"></i> Print / Save PDF</button>
            </div>
            
            <div class="generated-card house-card house-theme-${themeId}">
                <div class="card-inner-overlay">
                    ${data.photoUrl ? `<div class="card-photo-container"><img src="${data.photoUrl}" alt="House Photo"></div>` : ''}
                    <div class="house-sparkles" style="font-size: 2.2rem; font-family: 'Playfair Display', serif; color: #8a2be2; margin-bottom: 1.5rem; font-weight: bold;">🏡 New Home, New Adventures, New Memories! 🏡</div>
                    
                    <div class="invitation-body" style="margin-bottom: 1.5rem; text-align: center; color: #4a1c0d; font-family: 'Playfair Display', serif; font-size: 1.15rem; line-height: 1.6;">
                        We’ve finally turned our house into a home, and it wouldn't be complete without celebrating it with you! We warmly invite you to our Griha Pravesh and Housewarming party. 🙏✨<br><br>
                        Come over for a day filled with laughter, love, and plenty of food as we start this new chapter! 🥂🥘
                    </div>
                    
                    <div class="anna-details-section" style="width: 95%; padding: 1.5rem; background: rgba(255,255,255,0.95); border: 2px solid #8a2be2; border-radius: 10px;">
                        <div class="anna-big-day" style="font-size: 1.4rem; margin-bottom: 1rem; color: #8a2be2;">Event Details:</div>
                        <div class="detail-row" style="margin-bottom: 0.8rem; line-height: 1.4;">🏠 <strong>The New Address:</strong><br>${data.address}</div>
                        <div class="detail-row">📅 <strong>Date:</strong> ${data.date} 📅</div>
                        <div class="detail-row">☀️ <strong>Day:</strong> ${data.day}</div>
                        <div class="detail-row">🕒 <strong>Time:</strong> ${formattedTime}</div>
                    </div>

                    <div style="margin-top: 1.5rem; text-align: center; color: #4a1c0d; font-family: 'Cinzel', serif;">
                        <strong style="font-size: 1.2rem;">Hosted By:</strong><br>
                        <span style="font-size: 1.3rem; color: #8a2be2; font-weight: bold; margin-top: 0.5rem; display: block;">👨‍👩‍👧‍👦 ${data.host}</span>
                    </div>
                    
                    <div class="anna-footer" style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px dashed #8a2be2;">
                        <strong>RSVP:</strong><br>
                        📞 ${data.phone}<br><br>
                        <strong style="font-size: 1.1rem; color: #8a2be2;">Your presence means the world to us. We can’t wait to show you around! 🔑🎊</strong>
                    </div>
                </div>
            </div>
        </div>
    `;
    app.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderConfCardView(data) {
    const formattedStartTime = formatTime(data.startTime);
    const formattedEndTime = formatTime(data.endTime);
    
    let photoHTML = '';
    if (data.photoUrl) {
        photoHTML = `
            <div class="card-logo-container">
                <img src="${data.photoUrl}" alt="Event Logo">
            </div>
        `;
    }

    const html = `
        <header>
            <h1>Your Masterpiece is Ready</h1>
            <p>Preview and save your professional invitation card</p>
        </header>
        <div class="result-container">
            <div class="card-actions">
                <button class="btn btn-outline" onclick="currentView='confForm'; render();"><i class="fa-solid fa-edit"></i> Edit Details</button>
                <button class="btn" onclick="window.print()"><i class="fa-solid fa-download"></i> Print / Save PDF</button>
            </div>
            
            <div class="generated-card conf-card">
                <div class="card-inner-overlay">
                    ${photoHTML}
                    <div class="conf-title" style="font-size: 2rem; font-weight: 700; color: #1e3a8a; margin-bottom: 1.5rem; text-transform: uppercase; letter-spacing: 1px;">
                        📢 Invitation: Join Us for<br><span style="color: #3b82f6;">${data.name}</span> 📢
                    </div>
                    
                    <div class="invitation-body" style="margin-bottom: 2rem; text-align: center; color: #334155; font-family: 'Inter', sans-serif; font-size: 1.1rem; line-height: 1.6;">
                        We are pleased to invite you to an insightful session of learning, networking, and innovation! Join industry experts and thought leaders as we explore the future of <strong>${data.topic}</strong>. 🚀✨<br><br>
                        This event is designed to spark new ideas and foster professional connections that drive success. 🤝📈
                    </div>

                    <div class="conf-details-section" style="width: 100%; text-align: left; background: #f8fafc; padding: 1.5rem; border-radius: 8px; border-left: 4px solid #3b82f6; margin-bottom: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                        <div style="font-size: 1.2rem; font-weight: 600; color: #1e3a8a; margin-bottom: 1rem;">Event Highlights:</div>
                        <div style="margin-bottom: 0.5rem; color: #334155;">🎤 <strong>Keynote Speakers:</strong> ${data.speakers}</div>
                        <div style="margin-bottom: 0.5rem; color: #334155;">🛠️ <strong>Interactive Workshops:</strong> Hands-on sessions on ${data.workshop}</div>
                        <div style="color: #334155;">🌐 <strong>Networking:</strong> Connect with peers and industry leaders</div>
                    </div>

                    <div class="conf-details-section" style="width: 100%; text-align: left; background: #f8fafc; padding: 1.5rem; border-radius: 8px; border-left: 4px solid #1e3a8a; margin-bottom: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                        <div style="font-size: 1.2rem; font-weight: 600; color: #1e3a8a; margin-bottom: 1rem;">Event Details:</div>
                        <div style="margin-bottom: 0.5rem; color: #334155;">📅 <strong>Date:</strong> ${data.date} 📅</div>
                        <div style="margin-bottom: 0.5rem; color: #334155;">🕘 <strong>Time:</strong> ${formattedStartTime} – ${formattedEndTime}</div>
                        <div style="margin-bottom: 0.5rem; color: #334155;">📍 <strong>Venue:</strong> ${data.venue}</div>
                        ${data.virtual ? `<div style="color: #334155;">💻 <strong>Virtual Option:</strong> <a href="${data.virtual}" target="_blank" style="color: #3b82f6;">Join Online</a></div>` : ''}
                    </div>
                    
                    <div class="conf-footer" style="width: 100%; padding-top: 1.5rem; border-top: 1px solid #cbd5e1; text-align: center; color: #334155; font-size: 1rem; line-height: 1.5;">
                        <div style="font-weight: 600; color: #1e3a8a; margin-bottom: 0.5rem; font-size: 1.1rem;">Registration:</div>
                        🎟️ Please confirm your attendance by <strong>${data.rsvpDate}</strong><br>
                        🔗 Register here: <a href="${data.regLink}" target="_blank" style="color: #3b82f6;">${data.regLink}</a><br>
                        📞 Inquiries: <strong>${data.contact}</strong><br><br>
                        <div style="font-size: 1.1rem; font-weight: 600; color: #1e3a8a; margin-top: 0.5rem;">We look forward to your valuable presence and contribution! 💼🌟</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    app.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getBirthdayFormHTML() {
    return `
        <header>
            <h1>Birthday Party Invitation</h1>
            <p>Enter details to create a fun and colorful birthday card</p>
        </header>
        <div class="form-container">
            <div class="form-header">
                <h2>Party Details</h2>
            </div>
            <form id="birthday-form">
                <div class="form-grid">
                    <div class="form-group full-width">
                        <label>Birthday Star [Name]</label>
                        <input type="text" id="starName" required placeholder="e.g. Advait">
                    </div>
                    <div class="form-group">
                        <label>Date</label>
                        <input type="date" id="starDate" required>
                    </div>
                    <div class="form-group">
                        <label>Day</label>
                        <input type="text" id="starDay" required placeholder="e.g. Sunday">
                    </div>
                    <div class="form-group">
                        <label>Time</label>
                        <input type="time" id="starTime" required>
                    </div>
                    <div class="form-group">
                        <label>RSVP By Date</label>
                        <input type="date" id="starRsvpDate" required>
                    </div>
                    <div class="form-group full-width">
                        <label>Venue: [Full Address / Venue Name]</label>
                        <textarea id="starVenue" rows="2" required placeholder="e.g. Fun Zone, MG Road, Mumbai"></textarea>
                    </div>
                    <div class="form-group">
                        <label>Hosted By (Optional)</label>
                        <input type="text" id="starHost" placeholder="e.g. The Sharma Family">
                    </div>
                    <div class="form-group">
                        <label>Contact Number</label>
                        <input type="tel" id="starPhone" required placeholder="+91 9876543210">
                    </div>
                    <div class="form-group full-width">
                        <label>Photo (Optional)</label>
                        <div class="file-upload-wrapper" id="star-upload-wrapper">
                            <input type="file" id="starPhoto" accept="image/png, image/jpeg">
                            <div class="file-upload-content" id="star-upload-content">
                                <i class="fa-solid fa-cloud-arrow-up"></i>
                                <p>Click to upload a birthday photo</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" id="btn-back-star"><i class="fa-solid fa-arrow-left"></i> Back</button>
                    <button type="submit" class="btn"><i class="fa-solid fa-wand-magic-sparkles"></i> Generate Card</button>
                </div>
            </form>
        </div>
    `;
}

function attachBirthdayFormEvents() {
    photoDataUrl = null;
    document.getElementById('btn-back-star').addEventListener('click', () => {
        currentView = 'home';
        render();
    });

    const photoInput = document.getElementById('starPhoto');
    const uploadContent = document.getElementById('star-upload-content');
    
    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                photoDataUrl = event.target.result;
                uploadContent.innerHTML = `<i class="fa-solid fa-check-circle" style="color: #4ade80; font-size: 2.5rem; margin-bottom: 1rem; display: block;"></i><p style="color: #f8fafc; font-weight: 500;">${file.name} successfully selected!</p>`;
            };
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('birthday-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const dateInput = document.getElementById('starDate').value;
        const formattedDate = dateInput ? new Date(dateInput).toLocaleDateString('en-GB') : '';

        const rsvpDateInput = document.getElementById('starRsvpDate').value;
        const formattedRsvpDate = rsvpDateInput ? new Date(rsvpDateInput).toLocaleDateString('en-GB') : '';

        const data = {
            name: document.getElementById('starName').value,
            date: formattedDate,
            day: document.getElementById('starDay').value,
            time: document.getElementById('starTime').value,
            venue: document.getElementById('starVenue').value,
            host: document.getElementById('starHost').value,
            phone: document.getElementById('starPhone').value,
            rsvpDate: formattedRsvpDate,
            photoUrl: photoDataUrl
        };
        birthdayData = data;
        currentView = 'birthdayDesignSelect';
        render();
    });
}

function getBirthdayDesignSelectHTML() {
    return `
        <header>
            <h1>Select Card Design</h1>
            <p>Choose from our colorful Traditional Birthday themes</p>
        </header>
        <div class="form-container" style="max-width: 900px;">
            <div class="design-grid">
                <div class="design-option birth-theme-1" data-theme="1">
                    <div class="design-label">1. Classic Balloons</div>
                </div>
                <div class="design-option birth-theme-2" data-theme="2">
                    <div class="design-label">2. Sweet Treats</div>
                </div>
                <div class="design-option birth-theme-3" data-theme="3">
                    <div class="design-label">3. Cozy Gifts</div>
                </div>
                <div class="design-option birth-theme-4" data-theme="4">
                    <div class="design-label">4. Celebration Gala</div>
                </div>
            </div>
            <div class="form-actions" style="margin-top: 2rem;">
                <button class="btn btn-outline" onclick="currentView='birthdayForm'; render();"><i class="fa-solid fa-arrow-left"></i> Back to Details</button>
            </div>
        </div>
    `;
}

function attachBirthdayDesignSelectEvents() {
    const options = document.querySelectorAll('.design-option');
    options.forEach(opt => {
        opt.addEventListener('click', (e) => {
            const themeId = e.currentTarget.getAttribute('data-theme');
            renderBirthdayCardView(birthdayData, themeId);
        });
    });
}

function renderBirthdayCardView(data, themeId = '1') {
    const formattedTime = formatTime(data.time);
    
    let photoHTML = '';
    if (data.photoUrl) {
        photoHTML = `
            <div class="card-photo-container">
                <img src="${data.photoUrl}" alt="Birthday Star">
            </div>
        `;
    }

    const html = `
        <header>
            <h1>Your Masterpiece is Ready</h1>
            <p>Preview and save your fun birthday invitation card</p>
        </header>
        <div class="result-container">
            <div class="card-actions">
                <button class="btn btn-outline" onclick="currentView='birthdayForm'; render();"><i class="fa-solid fa-edit"></i> Edit Details</button>
                <button class="btn" onclick="window.print()"><i class="fa-solid fa-download"></i> Print / Save PDF</button>
            </div>
            
            <div class="generated-card birthday-card birth-theme-${themeId}">
                <div class="card-inner-overlay">
                    ${photoHTML}
                    <div class="birthday-title" style="font-size: 2.2rem; color: #ff4757; font-family: 'Playfair Display', serif; margin-bottom: 1.5rem; font-weight: bold;">🎂 Let's Party! It’s My Birthday! 🎈</div>
                    
                    <div class="invitation-body" style="margin-bottom: 1.5rem; text-align: center; color: #2f3542; font-family: 'Inter', sans-serif; font-size: 1.1rem; line-height: 1.6;">
                        Guess who’s turning another year older and wiser? (Okay, maybe just older!) 😉 It's time to celebrate with friends, family, and lots of fun! 🥳✨<br><br>
                        Please join us for a day filled with laughter, games, and, of course, delicious cake! 🍰🎁 Your presence will make this day truly special. 🙏❤️
                    </div>

                    <div style="font-family: 'Cinzel', serif; font-size: 1.2rem; color: #ff6b81; margin-bottom: 0.5rem; font-weight: bold;">Birthday Star:</div>
                    <div style="font-size: 2.5rem; color: #2f3542; font-family: 'Great Vibes', cursive; margin-bottom: 1.5rem;">⭐ ${data.name}</div>

                    <div class="details-box" style="width: 90%; background: rgba(255, 255, 255, 0.9); border: 2px solid #ff6b81; padding: 1.5rem; border-radius: 12px; margin-bottom: 1.5rem;">
                        <div style="font-family: 'Cinzel', serif; font-size: 1.1rem; color: #ff4757; margin-bottom: 1rem; font-weight: bold;">Date & Time:</div>
                        <div style="margin-bottom: 0.5rem;">🗓️ <strong>Date:</strong> ${data.date} 📅</div>
                        <div style="margin-bottom: 0.5rem;">🕒 <strong>Time:</strong> ${formattedTime}</div>
                        <div>☀️ <strong>Day:</strong> ${data.day}</div>
                    </div>

                    <div style="width: 90%; margin-bottom: 1.5rem;">
                        <div style="font-family: 'Cinzel', serif; font-size: 1.1rem; color: #ff4757; margin-bottom: 0.5rem; font-weight: bold;">Location:</div>
                        <div style="color: #2f3542;">📍 <strong>Venue:</strong> ${data.venue}</div>
                    </div>

                    <div style="width: 90%; margin-bottom: 1.5rem;">
                        <div style="font-family: 'Cinzel', serif; font-size: 1.1rem; color: #ff4757; margin-bottom: 0.5rem; font-weight: bold;">Hosted By:</div>
                        <div style="color: #2f3542;">👨‍👩‍👧‍👦 ${data.host}</div>
                    </div>

                    <div class="anna-footer" style="width: 90%; padding-top: 1rem; border-top: 1px dashed #ff6b81;">
                        <strong>RSVP / Contact:</strong><br>
                        📞 Please RSVP by ${data.rsvpDate} to ${data.phone}<br><br>
                        <div style="font-size: 1.1rem; color: #ff4757; font-weight: bold;">Let’s create memories that will last a lifetime! 🥂🎊<br>We can't wait to see you there! 🎉🥳</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    app.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize Application
document.addEventListener('DOMContentLoaded', render);
