/**
 * Survey Creator JavaScript
 * Handles the survey creation functionality
 */

document.addEventListener('DOMContentLoaded', function() {
  // Counter for question numbers
  let questionCounter = 0;
  
  // Function to add a new question
  window.addQuestion = function(type) {
    // Increment counter
    questionCounter++;
    
    // Hide the "no questions" message
    document.getElementById('noQuestionsMessage').classList.add('d-none');
    
    // Get the appropriate template
    let template;
    switch (type) {
      case 'multiple-choice':
        template = document.getElementById('multipleChoiceTemplate').innerHTML;
        break;
      case 'single-choice':
        template = document.getElementById('singleChoiceTemplate').innerHTML;
        break;
      case 'text':
        template = document.getElementById('textTemplate').innerHTML;
        break;
      case 'rating':
        template = document.getElementById('ratingTemplate').innerHTML;
        break;
      case 'matrix':
        // Matrix question type to be implemented
        alert('Matrix question type coming soon!');
        return;
    }
    
    // Create element from template
    const container = document.createElement('div');
    container.innerHTML = template;
    const questionCard = container.firstElementChild;
    
    // Set question number
    questionCard.querySelector('.question-number').textContent = questionCounter;
    
    // Add to questions container
    document.getElementById('questionsContainer').appendChild(questionCard);
    
    // Setup event listeners for the new question
    setupQuestionEventListeners(questionCard);
    
    // Return the created question element
    return questionCard;
  };
  
  // Function to setup event listeners for a question card
  function setupQuestionEventListeners(questionCard) {
    // Delete question
    const deleteBtn = questionCard.querySelector('.question-delete');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to delete this question?')) {
          questionCard.remove();
          
          // Show "no questions" message if no questions left
          if (document.querySelectorAll('.question-card').length === 0) {
            document.getElementById('noQuestionsMessage').classList.remove('d-none');
          }
          
          // Update question numbers
          updateQuestionNumbers();
        }
      });
    }
    
    // Toggle required
    const requiredToggle = questionCard.querySelector('.question-required-toggle');
    if (requiredToggle) {
      requiredToggle.addEventListener('click', function() {
        this.classList.toggle('btn-outline-secondary');
        this.classList.toggle('btn-primary');
        
        // Update question's required status
        const questionInput = questionCard.querySelector('.question-text');
        questionInput.required = !questionInput.required;
      });
    }
    
    // Add option (for multiple/single choice questions)
    const addOptionBtn = questionCard.querySelector('.add-option');
    if (addOptionBtn) {
      addOptionBtn.addEventListener('click', function() {
        const optionsContainer = questionCard.querySelector('.options-container');
        const optionItem = optionsContainer.querySelector('.option-item').cloneNode(true);
        
        // Clear value
        optionItem.querySelector('.option-text').value = '';
        
        // Setup delete option button
        const deleteOptionBtn = optionItem.querySelector('.option-delete');
        deleteOptionBtn.addEventListener('click', function() {
          if (optionsContainer.children.length > 1) {
            optionItem.remove();
          } else {
            alert('At least one option is required.');
          }
        });
        
        // Add to options container
        optionsContainer.appendChild(optionItem);
      });
      
      // Setup delete option buttons for existing options
      const optionDeleteBtns = questionCard.querySelectorAll('.option-delete');
      optionDeleteBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          const optionsContainer = questionCard.querySelector('.options-container');
          if (optionsContainer.children.length > 1) {
            this.closest('.option-item').remove();
          } else {
            alert('At least one option is required.');
          }
        });
      });
    }
    
    // For rating scale questions
    const ratingScaleType = questionCard.querySelector('.rating-scale-type');
    if (ratingScaleType) {
      ratingScaleType.addEventListener('change', function() {
        const ratingPreview = questionCard.querySelector('.rating-preview');
        const selectedType = this.value;
        
        let previewHTML = '';
        
        switch (selectedType) {
          case '1-5':
            previewHTML = `
              <div class="d-flex justify-content-between align-items-center mt-3">
                <span class="text-muted small">Poor</span>
                <div class="rating-buttons">
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>1</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>2</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>3</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>4</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>5</button>
                </div>
                <span class="text-muted small">Excellent</span>
              </div>
            `;
            break;
          case '1-10':
            previewHTML = `
              <div class="d-flex justify-content-between align-items-center mt-3">
                <span class="text-muted small">Poor</span>
                <div class="rating-buttons">
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>1</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>2</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>3</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>4</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>5</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>6</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>7</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>8</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>9</button>
                  <button type="button" class="btn btn-outline-secondary btn-sm mx-1" disabled>10</button>
                </div>
                <span class="text-muted small">Excellent</span>
              </div>
            `;
            break;
          case 'stars':
            previewHTML = `
              <div class="text-center mt-3">
                <div class="rating-stars">
                  <i class="far fa-star fa-2x mx-1 text-warning"></i>
                  <i class="far fa-star fa-2x mx-1 text-warning"></i>
                  <i class="far fa-star fa-2x mx-1 text-warning"></i>
                  <i class="far fa-star fa-2x mx-1 text-warning"></i>
                  <i class="far fa-star fa-2x mx-1 text-warning"></i>
                </div>
              </div>
            `;
            break;
          case 'emoji':
            previewHTML = `
              <div class="text-center mt-3">
                <div class="rating-emoji">
                  <span class="mx-2 fs-3">😡</span>
                  <span class="mx-2 fs-3">😕</span>
                  <span class="mx-2 fs-3">😐</span>
                  <span class="mx-2 fs-3">🙂</span>
                  <span class="mx-2 fs-3">😀</span>
                </div>
              </div>
            `;
            break;
        }
        
        ratingPreview.innerHTML = previewHTML;
      });
    }
  }
  
  // Function to update question numbers
  function updateQuestionNumbers() {
    const questionCards = document.querySelectorAll('.question-card');
    questionCounter = questionCards.length;
    
    questionCards.forEach(function(card, index) {
      card.querySelector('.question-number').textContent = index + 1;
    });
  }
  
  // Handle form submission
  const createSurveyForm = document.getElementById('createSurveyForm');
  if (createSurveyForm) {
    createSurveyForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Validate form
      if (!validateSurveyForm()) {
        return;
      }
      
      // Get survey data
      const surveyData = getSurveyData();
      
      // Save survey (in a real app, this would send to a server)
      saveSurvey(surveyData);
      
      // Redirect to dashboard
      window.location.href = 'dashboard.html';
    });
  }
  
  // Function to validate the survey form
  function validateSurveyForm() {
    const surveyTitle = document.getElementById('surveyTitle').value.trim();
    const questionCards = document.querySelectorAll('.question-card');
    
    if (surveyTitle === '') {
      alert('Please enter a survey title.');
      document.getElementById('surveyTitle').focus();
      return false;
    }
    
    if (questionCards.length === 0) {
      alert('Please add at least one question to your survey.');
      return false;
    }
    
    // Validate each question
    for (let i = 0; i < questionCards.length; i++) {
      const questionText = questionCards[i].querySelector('.question-text').value.trim();
      
      if (questionText === '') {
        alert(`Question ${i+1} text is required.`);
        questionCards[i].querySelector('.question-text').focus();
        return false;
      }
      
      // Validate options for multiple/single choice questions
      const questionType = questionCards[i].getAttribute('data-question-type');
      if (questionType === 'multiple-choice' || questionType === 'single-choice') {
        const optionTexts = questionCards[i].querySelectorAll('.option-text');
        
        for (let j = 0; j < optionTexts.length; j++) {
          if (optionTexts[j].value.trim() === '') {
            alert(`Please enter text for all options in question ${i+1}.`);
            optionTexts[j].focus();
            return false;
          }
        }
      }
    }
    
    return true;
  }
  
  // Function to get survey data from form
  function getSurveyData() {
    const surveyTitle = document.getElementById('surveyTitle').value.trim();
    const surveyDescription = document.getElementById('surveyDescription').value.trim();
    const surveyCategory = document.getElementById('surveyCategory').value;
    const surveyStatus = document.getElementById('surveyStatus').value;
    
    // Get settings
    const randomizeQuestions = document.getElementById('randomizeQuestions').checked;
    const requireAll = document.getElementById('requireAll').checked;
    const showProgress = document.getElementById('showProgress').checked;
    const allowAnonymous = document.getElementById('allowAnonymous').checked;
    const enableNotifications = document.getElementById('enableNotifications').checked;
    
    // Get questions
    const questions = [];
    const questionCards = document.querySelectorAll('.question-card');
    
    questionCards.forEach(function(card, index) {
      const questionType = card.getAttribute('data-question-type');
      const questionText = card.querySelector('.question-text').value.trim();
      const isRequired = card.querySelector('.question-required-toggle').classList.contains('btn-primary');
      
      const question = {
        id: index + 1,
        type: questionType,
        text: questionText,
        required: isRequired
      };
      
      // Get options based on question type
      if (questionType === 'multiple-choice' || questionType === 'single-choice') {
        const optionTexts = card.querySelectorAll('.option-text');
        const options = [];
        
        optionTexts.forEach(function(optionEl, optIndex) {
          options.push({
            id: optIndex + 1,
            text: optionEl.value.trim()
          });
        });
        
        question.options = options;
      } else if (questionType === 'text') {
        question.textType = card.querySelector('.text-input-type').value;
      } else if (questionType === 'rating') {
        question.ratingType = card.querySelector('.rating-scale-type').value;
        question.minLabel = card.querySelector('.rating-min-label').value.trim() || 'Poor';
        question.maxLabel = card.querySelector('.rating-max-label').value.trim() || 'Excellent';
      }
      
      questions.push(question);
    });
    
    // Create survey object
    return {
      id: generateSurveyId(),
      title: surveyTitle,
      description: surveyDescription,
      category: surveyCategory,
      status: surveyStatus,
      settings: {
        randomizeQuestions,
        requireAll,
        showProgress,
        allowAnonymous,
        enableNotifications
      },
      questions,
      created: new Date(),
      lastModified: new Date(),
      responses: 0
    };
  }
  
  // Function to save survey to local storage
  function saveSurvey(surveyData) {
    // Get current user
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
      alert('You must be logged in to create a survey.');
      window.location.href = 'login.html';
      return;
    }
    
    // Get all users
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Find user and add survey
    const userIndex = users.findIndex(user => user.id === currentUser.id);
    if (userIndex === -1) {
      alert('User not found.');
      return;
    }
    
    // Add survey to user's surveys
    if (!users[userIndex].surveys) {
      users[userIndex].surveys = [];
    }
    
    users[userIndex].surveys.push(surveyData);
    
    // Update local storage
    localStorage.setItem('users', JSON.stringify(users));
    
    // Show success message
    alert('Survey created successfully!');
  }
  
  // Function to generate a unique survey ID
  function generateSurveyId() {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15);
  }
  
  // Preview survey button
  const previewSurveyBtn = document.getElementById('previewSurveyBtn');
  if (previewSurveyBtn) {
    previewSurveyBtn.addEventListener('click', function() {
      // Validate form
      if (!validateSurveyForm()) {
        return;
      }
      
      // Get survey data
      const surveyData = getSurveyData();
      
      // Save survey data to session storage for preview
      sessionStorage.setItem('previewSurvey', JSON.stringify(surveyData));
      
      // Open preview in new tab
      window.open('preview-survey.html', '_blank');
    });
  }
  
  // Save draft button
  const saveDraftBtn = document.getElementById('saveDraftBtn');
  if (saveDraftBtn) {
    saveDraftBtn.addEventListener('click', function() {
      // Get survey data
      const surveyData = getSurveyData();
      
      // Set status to draft
      surveyData.status = 'draft';
      
      // Save survey
      saveSurvey(surveyData);
      
      // Redirect to dashboard
      window.location.href = 'dashboard.html';
    });
  }
});