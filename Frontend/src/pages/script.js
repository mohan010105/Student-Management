// Faculty Dashboard Logic
document.addEventListener('DOMContentLoaded', () => {
    // 1. Selector Verification
    const loginOverlay = document.getElementById('login-overlay');
    const dashboard = document.getElementById('dashboard');
    const loginForm = document.getElementById('login-form');
    const viewContainer = document.getElementById('view-container');
    const currentViewTitle = document.getElementById('current-view-title');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mock Data
    const students = [
        { id: 'S101', name: 'Alice Smith', branch: 'CSE', attendance: true },
        { id: 'S102', name: 'Bob Johnson', branch: 'ECE', attendance: false },
        { id: 'S103', name: 'Charlie Brown', branch: 'ME', attendance: true },
        { id: 'S104', name: 'Diana Ross', branch: 'CSE', attendance: false },
        { id: 'S105', name: 'Evan Wright', branch: 'EEE', attendance: true },
    ];

    const seatingData = [
        ['S101', 'S102', 'S103', 'S104', 'S105'],
        ['S106', 'S107', 'S108', 'S109', 'S110'],
        ['S111', 'S112', 'S113', 'S114', 'S115']
    ];

    // Helper: View Injection
    const renderView = (viewName) => {
        if (!viewContainer || !views[viewName]) {
            console.error("View not found or container missing:", viewName);
            return;
        }

        const content = views[viewName]();
        // Add Banner to every view
        const bannerHtml = `<div class="view-banner" style="background-image: url('assets/banner.png');"></div>`;
        viewContainer.innerHTML = `<div class="view-fade-in">${bannerHtml}${content}</div>`;

        // Post-render specific logic
        if (viewName === 'upload-paper') {
            const uploadBtn = document.getElementById('pdf-upload');
            const fileInput = document.getElementById('pdf-input');
            if (uploadBtn && fileInput) {
                uploadBtn.onclick = () => fileInput.click();
            }
        }
        if (viewName === 'upload-marks') {
            const csvBtn = document.getElementById('csv-upload');
            const csvInput = document.getElementById('csv-input');
            if (csvBtn && csvInput) csvBtn.onclick = () => csvInput.click();
        }
    };

    // View Definitions (Return Strings)
    const views = {
        'students': () => {
            currentViewTitle.textContent = 'View Student List';
            return `
                <div class="stats-grid">
                    <div class="stat-card"><div class="stat-label">Total Students</div><div class="stat-value">124</div></div>
                    <div class="stat-card"><div class="stat-label">Active Today</div><div class="stat-value">118</div></div>
                    <div class="stat-card"><div class="stat-label">Waitlist</div><div class="stat-value">6</div></div>
                </div>
                <div class="card">
                    <div class="card-header"><div class="card-title">All Students</div></div>
                    <table style="width: 100%;">
                        <thead><tr><th>ID</th><th>Name</th><th>Branch</th><th>Status</th></tr></thead>
                        <tbody>
                            ${students.map(s => `<tr><td>${s.id}</td><td>${s.name}</td><td>${s.branch}</td><td><span style="color: ${s.attendance ? 'var(--accent)' : 'var(--text-dim)'}">${s.attendance ? 'Active' : 'Inactive'}</span></td></tr>`).join('')}
                        </tbody>
                    </table>
                </div>`;
        },
        'upload-paper': () => {
            currentViewTitle.textContent = 'Upload Question Paper';
            return `
                <div class="card" style="text-align: center;">
                    <div class="upload-graphic"></div>
                    <h2 style="margin-bottom: 1rem;">Upload Examination Material</h2>
                    <p style="color: var(--text-dim); margin-bottom: 2rem; max-width: 500px; margin-left: auto; margin-right: auto;">Ensure your question paper is in PDF format and follows the university encryption standards before uploading.</p>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 2rem; text-align: left;">
                         <div class="input-group"><label>Subject Code</label><input type="text" placeholder="CS-401"></div>
                         <div class="input-group"><label>Exam Date</label><input type="date"></div>
                    </div>

                    <div class="upload-zone" id="pdf-upload" style="background: rgba(99, 102, 241, 0.05); border: 2px dashed var(--primary); padding: 40px; border-radius: 20px;">
                        <i class="fas fa-cloud-upload-alt" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 1rem;"></i>
                        <h3 style="margin-bottom: 0.5rem;">Click or Drag Paper Here</h3>
                        <p style="color: var(--text-dim); font-size: 0.9rem;">Maximum file size: 25MB • Format: PDF</p>
                        <input type="file" id="pdf-input" style="display: none;" accept=".pdf">
                    </div>
                </div>`;
        },
        'seating': () => {
            currentViewTitle.textContent = 'View Seating Arrangement';
            return `
                <div class="card">
                   <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 20px; padding: 2rem; background: rgba(0,0,0,0.2); border-radius: 24px;">
                       ${seatingData.flat().map(sid => `
                           <div class="stat-card" style="display: flex; flex-direction: column; align-items: center; justify-content: center; aspect-ratio: 1/1; border-radius: 12px; transition: transform 0.2s;">
                               <i class="fas fa-user-graduate" style="margin-bottom: 8px; color: var(--primary); font-size: 1.2rem;"></i>
                               <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-main);">${sid}</span>
                           </div>`).join('')}
                   </div>
                   <div style="margin-top: 2rem; text-align: center; color: var(--text-dim); font-size: 0.9rem;">
                        <i class="fas fa-info-circle"></i> Examination Center: Block A, Level 4
                   </div>
                </div>`;
        },
        'attendance': () => {
            currentViewTitle.textContent = 'Mark Attendance';
            return `
                <div class="card">
                    <div class="card-header"><div class="card-title">Live Session Attendance</div></div>
                    <table style="width: 100%;">
                        <thead><tr><th>ID</th><th>Name</th><th>Verification</th></tr></thead>
                        <tbody>
                            ${students.map(s => `<tr><td>${s.id}</td><td>${s.name}</td>
                                <td>
                                    <label class="switch" style="position: relative; display: inline-block; width: 44px; height: 22px;">
                                        <input type="checkbox" ${s.attendance ? 'checked' : ''} style="width: 100%; height: 100%; opacity: 0; cursor: pointer;">
                                        <span style="position: absolute; cursor: pointer; inset: 0; background: ${s.attendance ? 'var(--accent)' : '#334155'}; border-radius: 20px; transition: 0.4s;"></span>
                                    </label>
                                </td></tr>`).join('')}
                        </tbody>
                    </table>
                    <button class="btn-login" style="width: auto; margin-top: 2.5rem; padding: 1.2rem 4rem; font-size: 1rem;">Finalize Attendance</button>
                </div>`;
        },
        'upload-marks': () => {
            currentViewTitle.textContent = 'Upload Marks';
            return `
                <div class="card">
                     <div class="upload-zone" id="csv-upload" style="border-color: var(--accent); padding: 5rem; text-align: center; background: rgba(16, 185, 129, 0.03);">
                        <i class="fas fa-file-csv" style="color: var(--accent); font-size: 3.5rem; margin-bottom: 1.5rem;"></i>
                        <h2 style="margin-bottom: 0.5rem;">Bulk Result Processing</h2>
                        <p style="color: var(--text-dim); margin-bottom: 2rem;">Upload the CSV exported from the OMR or digital grading system.</p>
                        <button class="btn-login" style="width: auto; padding: 1rem 3rem; background: var(--accent); border-radius: 12px; font-weight: 600;">Browse Files</button>
                        <input type="file" id="csv-input" hidden accept=".csv">
                    </div>
                </div>`;
        }
    };

    // Sidebar navigation logic
    navLinks.forEach(link => {
        link.onclick = (e) => {
            const viewName = link.getAttribute('data-view');
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            renderView(viewName);
        };
    });

    // Login logic
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        loginOverlay.style.opacity = '0';
        setTimeout(() => {
            loginOverlay.style.display = 'none';
            dashboard.style.display = 'flex';
            setTimeout(() => {
                dashboard.style.opacity = '1';
                renderView('students');
            }, 50);
        }, 500);
    });
});
