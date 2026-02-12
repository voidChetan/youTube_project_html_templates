/**
 * Survey Taker JavaScript
 * Handles the survey-taking experience
 */

document.addEventListener('DOMContentLoaded', function() {
  // Get URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const surveyId = urlParams.get('id');
  
  // In a real app, this function would fetch the survey data from a server
  // For this demo, we'll use mock data
  function loadSurvey(surveyId) {
    console.log('Loading survey with ID:', surveyId);
    // Here we would make an API call to get the survey data
    
    // For demo purposes, we'll use the mock data already in the HTML
    // but in a real application, you would populate the survey dynamically
    
    // Mock initialization - real app would use actual data from API
    const totalQuestions = document.querySelectorAll('.question').length;
    
    // Update progress
    updateProgress(0, totalQuestions);
  }
  
  // Update progress indicators
  function updateProgress(currentIndex, total) {
    const progressBar = document.getElementById('surveyProgressBar');
    const progressText = document.getElementById('surveyProgressText');
    const progressPercentage = document.getElementById('surveyProgressPercentage');
    
    if (progressBar && progressText && progressPercentage) {
      const progress = Math.round(((currentIndex + 1) / total) * 100);
      progressBar.style.width = `${progress}%`;
      progressText.textContent = `Question ${currentIndex + 1} of ${total}`;
      progressPercentage.textContent = `${progress}%`;
    }
  }
  
  // Show a specific question and hide others
  function showQuestion(index, questions) {
    questions.forEach((question, i) => {
      if (i === index) {
        question.classList.remove('d-none');
      } else {
        question.classList.add('d-none');
      }
    });
    
    updateProgress(index, questions.length);
    
    // Update buttons
    const prevButton = document.getElementById('prevButton');
    const nextButton = document.getElementById('nextButton');
    const submitButton = document.getElementById('submitButton');
    
    if (prevButton && nextButton && submitButton) {
      prevButton.disabled = index === 0;
      
      if (index === questions.length - 1) {
        nextButton.classList.add('d-none');
        submitButton.classList.remove('d-none');
      } else {
        nextButton.classList.remove('d-none');
        submitButton.classList.add('d-none');
      }
    }
  }
  
  // Validate the current question
  function validateQuestion(question) {
    // Check if the question has any required fields
    const requiredInputs = question.querySelectorAll('input[required], textarea[required], select[required]');
    
    for (let i = 0; i < requiredInputs.length; i++) {
      const input = requiredInputs[i];
      
      // For radio buttons and checkboxes
      if ((input.type === 'radio' || input.type === 'checkbox')) {
        const name = input.name;
        const checked = question.querySelector(`input[name="${name}"]:checked`);
        
        if (!checked) {
          alert('Please answer all required questions before proceeding.');
          return false;
        }
      } 
      // For other input types
      else if (!input.value.trim()) {
        alert('Please answer all required questions before proceeding.');
        input.focus();
        return false;
      }
    }
    
    return true;
  }
  
  // Submit survey responses
  function submitSurvey(formData) {
    console.log('Submitting survey responses:', formData);
    
    // In a real app, this would send the data to a server
    // fetch('/api/surveys/' + surveyId + '/responses', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(formData),
    // })
    
    // Show completion screen
    const surveyForm = document.getElementById('surveyForm').closest('.card');
    const surveyComplete = document.getElementById('surveyComplete');
    
    if (surveyForm && surveyComplete) {
      surveyForm.classList.add('d-none');
      surveyComplete.classList.remove('d-none');
    }
  }
  
  // Initialize survey
  function initSurvey() {
    const questions = document.querySelectorAll('.question');
    let currentQuestionIndex = 0;
    
    if (questions.length === 0) return;
    
    // Show first question
    showQuestion(currentQuestionIndex, questions);
    
    // Setup navigation buttons
    const prevButton = document.getElementById('prevButton');
    const nextButton = document.getElementById('nextButton');
    const surveyForm = document.getElementById('surveyForm');
    
    if (prevButton) {
      prevButton.addEventListener('click', function() {
        if (currentQuestionIndex > 0) {
          currentQuestionIndex--;
          showQuestion(currentQuestionIndex, questions);
        }
      });
    }
    
    if (nextButton) {
      nextButton.addEventListener('click', function() {
        // Validate current question before proceeding
        if (!validateQuestion(questions[currentQuestionIndex])) {
          return;
        }
        
        if (currentQuestionIndex < questions.length - 1) {
          currentQuestionIndex++;
          showQuestion(currentQuestionIndex, questions);
          
          // Scroll to top of the question
          window.scrollTo({
            top: document.querySelector('.survey-progress').offsetTop - 20,
            behavior: 'smooth'
          });
        }
      });
    }
    
    if (surveyForm) {
      surveyForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate current question before submitting
        if (!validateQuestion(questions[currentQuestionIndex])) {
          return;
        }
        
        // Collect form data
        const formData = new FormData(surveyForm);
        const responses = {};
        
        for (const [name, value] of formData.entries()) {
          if (!responses[name]) {
            responses[name] = [];
          }
          responses[name].push(value);
        }
        
        // Submit responses
        submitSurvey(responses);
      });
    }
  }
  
  // Load survey and initialize
  loadSurvey(surveyId);
  initSurvey();
});