// Fetch and render CV data
async function loadCV() {
    try {
        const response = await fetch('cv-data.json');
        const data = await response.json();
        renderCV(data);
    } catch (error) {
        console.error('Error loading CV data:', error);
        document.getElementById('resume-content').innerHTML = 
            '<p style="color: red; padding: 20px;">Error loading CV data. Please ensure cv-data.json is in the same directory.</p>';
    }
}

function renderCV(data) {
    const container = document.getElementById('resume-content');
    
    let html = '';

    // Header Section
    html += `
        <div class="header">
            <h1>${data.basics.name}</h1>
            <div class="headline">${data.basics.headline}</div>
            <div class="contact-info">
                <span>${data.basics.location}</span>
                <span><a href="mailto:${data.basics.email}">${data.basics.email}</a></span>
                <span>${data.basics.phone}</span>
                <span><a href="${data.basics.github}" target="_blank">${data.basics.github}</a></span>
                ${data.basics.linkedin ? `<span><a href="${data.basics.linkedin}" target="_blank">${data.basics.linkedin}</a></span>` : ''}
            </div>
        </div>
    `;

    // Summary Section
    html += `
        <div class="summary section">
            <p>${data.basics.summary}</p>
        </div>
    `;

    // Skills Section
    html += `
        <div class="section">
            <h2 class="section-title">Skills</h2>
            <div class="skills-grid">
    `;
    
    data.skills.forEach(skillGroup => {
        html += `
            <div class="skill-category">
                <div class="skill-category-name">${skillGroup.category}</div>
                <div class="skill-items">${skillGroup.items.join(', ')}</div>
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
    `;

    // Experience Section
    html += `
        <div class="section">
            <h2 class="section-title">Experience</h2>
    `;
    
    data.experience.forEach(exp => {
        html += `
            <div class="experience-item">
                <div class="experience-header">
                    <div class="experience-role">${exp.role}</div>
                    <div class="experience-org">${exp.organization}</div>
                    <div class="experience-period">${exp.period}</div>
                </div>
                <ul class="experience-highlights">
        `;
        
        exp.highlights.forEach(highlight => {
            html += `<li>${highlight}</li>`;
        });
        
        html += `
                </ul>
            </div>
        `;
    });
    
    html += `</div>`;

    // Projects Section
    html += `
        <div class="section">
            <h2 class="section-title">Projects</h2>
    `;
    
    data.projects.forEach(project => {
        html += `
            <div class="project-item">
                <div class="project-header">
                    <div class="project-name">${project.name}</div>
                    <div class="project-tech">${project.tech}</div>
                </div>
                <div class="project-description">${project.description}</div>
            </div>
        `;
    });
    
    html += `</div>`;

    // Education Section
    html += `
        <div class="section">
            <h2 class="section-title">Education</h2>
    `;
    
    data.education.forEach(edu => {
        html += `
            <div class="education-item">
                <div class="education-degree">${edu.degree}</div>
                <div class="education-institution">${edu.institution}</div>
                <div class="education-period">${edu.period}</div>
            </div>
        `;
    });
    
    html += `</div>`;

    // Additional Section (Certifications & Languages)
    html += `
        <div class="section">
            <h2 class="section-title">Additional</h2>
            <div class="additional-grid">
    `;
    
    if (data.additional.certifications && data.additional.certifications.length > 0) {
        html += `
            <div class="additional-subsection">
                <div class="additional-subtitle">Certifications</div>
                <div class="additional-list">${data.additional.certifications.join(', ')}</div>
            </div>
        `;
    }
    
    if (data.additional.languages && data.additional.languages.length > 0) {
        html += `
            <div class="additional-subsection">
                <div class="additional-subtitle">Languages</div>
                <div class="additional-list">${data.additional.languages.join(', ')}</div>
            </div>
        `;
    }
    
    html += `
            </div>
        </div>
    `;

    container.innerHTML = html;
}

// Load CV when page loads
document.addEventListener('DOMContentLoaded', loadCV);
