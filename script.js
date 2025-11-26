function updateResume() {
  // Get values
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const skills = document.getElementById("skills").value;
  const exp = document.getElementById("exp").value;

  // Update Preview (with fallback text if empty)
  document.getElementById("r-name").innerText = name || "Your Name";
  document.getElementById("r-email").innerText = email || "email@example.com";
  document.getElementById("r-skills").innerText = skills || "Your skills will appear here...";
  document.getElementById("r-exp").innerText = exp || "Your experience will appear here...";
}

function aiSuggest() {
  const expField = document.getElementById("exp");
  
  // Simulation of an AI improvement
  const aiEnhancement = "Led a 5-member development team to build a multi-vendor e-commerce platform using Django, resulting in a 30% increase in user engagement.";
  
  // Fill the field directly
  expField.value = aiEnhancement;
  
  // Visual feedback
  expField.style.borderColor = "#198754"; // Green border
  setTimeout(() => expField.style.borderColor = "", 2000); // Reset after 2s
  
  alert("✨ AI has enhanced your experience description!");
}

function downloadPDF() {
  const element = document.getElementById('resume-box');
  
  const opt = {
    margin:       0.5,
    filename:     'my-resume.pdf',
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2 },
    jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
  };

  // Generate PDF
  html2pdf().set(opt).from(element).save();
}