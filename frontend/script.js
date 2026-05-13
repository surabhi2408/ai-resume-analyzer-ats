const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const browseBtn = document.getElementById('browse-btn');
const fileName = document.getElementById('file-name');
const analyzeBtn = document.getElementById('analyze-btn');
const jdInput = document.getElementById('jd-input');
const loader = document.getElementById('loader');
const resultsSection = document.getElementById('results-section');

// UI Elements for Results
const scoreCircle = document.getElementById('score-circle');
const scoreText = document.getElementById('score-text');
const scoreLabel = document.getElementById('score-label');
const sectionList = document.getElementById('section-list');
const matchedSkills = document.getElementById('matched-skills');
const missingSkills = document.getElementById('missing-skills');
const suggestionList = document.getElementById('suggestion-list');

let selectedFile = null;

// Drag and Drop Logic
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files.length > 0) {
        handleFile(e.dataTransfer.files[0]);
    }
});

browseBtn.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFile(e.target.files[0]);
    }
});

function handleFile(file) {
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (validTypes.includes(file.type)) {
        selectedFile = file;
        fileName.textContent = `Selected: ${file.name}`;
        fileName.style.color = 'var(--accent-secondary)';
    } else {
        alert('Please upload a PDF or DOCX file.');
        selectedFile = null;
        fileName.textContent = '';
    }
}

// API Interaction
analyzeBtn.addEventListener('click', async () => {
    if (!selectedFile) {
        alert('Please upload a resume first.');
        return;
    }
    if (!jdInput.value.trim()) {
        alert('Please provide a job description.');
        return;
    }

    loader.classList.remove('hidden');
    
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('job_description', jdInput.value);

    try {
        const response = await fetch('http://localhost:8001/analyze', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) throw new Error('Analysis failed');

        const data = await response.json();
        displayResults(data);
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred during analysis. Make sure the backend is running.');
    } finally {
        loader.classList.add('hidden');
    }
});

function displayResults(data) {
    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth' });

    // Update Score
    const score = data.ats_score;
    scoreCircle.style.strokeDasharray = `${score}, 100`;
    scoreText.textContent = `${score}%`;
    
    if (score >= 80) {
        scoreCircle.style.stroke = 'var(--success)';
        scoreLabel.textContent = 'Excellent Match!';
    } else if (score >= 60) {
        scoreCircle.style.stroke = 'var(--warning)';
        scoreLabel.textContent = 'Good Match';
    } else {
        scoreCircle.style.stroke = 'var(--error)';
        scoreLabel.textContent = 'Needs Improvement';
    }

    // Update Section Analysis
    sectionList.innerHTML = '';
    const sections = {
        'Contact Info': data.section_analysis.contact_info,
        'Professional Summary': data.section_analysis.summary,
        'Experience': data.section_analysis.experience,
        'Education': data.section_analysis.education,
        'Skills': data.section_analysis.skills
    };

    for (const [name, exists] of Object.entries(sections)) {
        const li = document.createElement('li');
        li.className = 'section-item';
        li.innerHTML = `
            <span>${name}</span>
            <span class="status-badge ${exists ? 'status-valid' : 'status-missing'}">
                ${exists ? 'Found' : 'Missing'}
            </span>
        `;
        sectionList.appendChild(li);
    }

    // Update Skills
    matchedSkills.innerHTML = data.match_details.matched_skills
        .map(skill => `<span class="skill-tag">${skill}</span>`).join('');
    
    missingSkills.innerHTML = data.match_details.missing_skills
        .map(skill => `<span class="skill-tag">${skill}</span>`).join('');

    // Update Suggestions
    suggestionList.innerHTML = data.suggestions
        .map(s => `<li>${s}</li>`).join('');
}
