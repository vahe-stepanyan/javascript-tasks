{// Year
    document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle
    const root = document.documentElement;
    const key = 'bs-theme';
    const saved = localStorage.getItem(key);
    if (saved) {
        root.setAttribute('data-bs-theme', saved);
    }
    document.getElementById('themeToggle').addEventListener('click', () => {
        const cur = root.getAttribute('data-bs-theme') || 'light';
        const next = cur === 'light' ? 'dark' : 'light';
        root.setAttribute('data-bs-theme', next);
        localStorage.setItem(key, next);
    });

// Modal snippets
    const codeModal = document.getElementById('codeModal');
    codeModal.addEventListener('show.bs.modal', (e) => {
        const btn = e.relatedTarget;
        const snippet = btn?.getAttribute('data-bs-snippet') || 'No snippet';
        document.getElementById('snippetBox').textContent = snippet;
    });
    document.getElementById('copySnippet').addEventListener('click', () => {
        const txt = document.getElementById('snippetBox').textContent;
        navigator.clipboard.writeText(txt).then(() => {
            const b = document.getElementById('copySnippet');
            const prev = b.innerHTML;
            b.innerHTML = '<i class="bi bi-check2"></i> Copied';
            setTimeout(() => b.innerHTML = prev, 1200);
        });
    });
}


const projects=[
    {
        id:1,
        title:"Css Generator",
        to:'pages/Generator/index.html',
        image:'assets/images/generator.png'
    }
]
const projectsListEl=document.querySelector('#projectsList')
projects.forEach(project=>{
    projectsListEl.innerHTML+=`    
            <div class="col">
                <article class="border rounded-4 p-3 h-100 hover-lift" aria-labelledby="p1-title">
                    <img class="cover mb-2" 
                    src="${project.image}" alt="CSS Generator preview" loading="lazy">
                    <h3 id="p1-title" class="h5 mb-1">${project.title}</h3>
                    <p class="text-secondary mb-2">A small tool to generate shadows, gradients and borders.</p>
                    <div class="d-flex flex-wrap gap-2 mb-2">
                        <a class="btn btn-sm btn-outline-primary" 
                        href="${project.to}" 
                        target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right me-1"></i>Live</a>
                        <a class="btn btn-sm btn-outline-secondary" href="https://github.com/your-username/css-generator" target="_blank" rel="noopener"><i class="bi bi-github me-1"></i>Code</a>
                        <button class="btn btn-sm btn-light border" data-bs-toggle="modal" data-bs-target="#codeModal" data-bs-snippet="// CSS generator snippet\\nconst out = \`box-shadow: 0 12px 24px rgba(0,0,0,.12);\`;\\n">Quick snippet</button>
                    </div>
                    <div class="d-flex flex-wrap gap-2">
                        <span class="badge text-bg-light border">#tool</span>
                        <span class="badge text-bg-light border">#html</span>
                        <span class="badge text-bg-light border">#css</span>
                    </div>
                </article>
            </div>
`
})



