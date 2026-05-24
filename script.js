const profileForm = document.getElementById('profileForm');
const symptomForm = document.getElementById('symptomForm');
const symptomCard = document.getElementById('symptomCard');
const resultSection = document.getElementById('result');
const greeting = document.getElementById('greeting');
const profileSummary = document.getElementById('profileSummary');
const editProfileBtn = document.getElementById('editProfile');

const profileName = document.getElementById('profileName');
const profileAge = document.getElementById('profileAge');
const profileSex = document.getElementById('profileSex');
const profileWeight = document.getElementById('profileWeight');
const profileConditions = document.getElementById('profileConditions');

const healthSummaryEl = document.getElementById('healthSummary');
const possibleCauseEl = document.getElementById('possibleCause');
const severityLevelEl = document.getElementById('severityLevel');
const recommendedFoodsEl = document.getElementById('recommendedFoods');
const lifestyleSuggestionsEl = document.getElementById('lifestyleSuggestions');
const importantAdviceEl = document.getElementById('importantAdvice');
const profileLogo = document.getElementById('profileLogo');
const profilePopup = document.getElementById('profilePopup');
const closeProfilePopup = document.getElementById('closeProfilePopup');
const profilePopupName = document.getElementById('profilePopupName');
const profilePopupAge = document.getElementById('profilePopupAge');
const profilePopupSex = document.getElementById('profilePopupSex');
const profilePopupWeight = document.getElementById('profilePopupWeight');
const profilePopupHeight = document.getElementById('profilePopupHeight');
const profilePopupConditions = document.getElementById('profilePopupConditions');
const profilePopupDetails = document.getElementById('profilePopupDetails');

const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const sexInput = document.getElementById('sex');
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const conditionsInput = document.getElementById('conditions');
const symptomsInput = document.getElementById('symptoms');
const analysisOverlay = document.getElementById('analysisOverlay');
const symptomSubmitButton = document.querySelector('#symptomForm button');
const analyzeAgainButton = document.getElementById('analyzeAgain');

document.addEventListener('DOMContentLoaded', () => {
  const storedProfile = loadProfile();
  if (storedProfile) {
    showGreeting(storedProfile.name);
    fillProfileSummary(storedProfile);
    updateProfileBadge(storedProfile);
    displayProfileSummary();
    showSymptomCard();
  } else {
    displayProfileForm();
    hideSymptomCard();
  }
});

profileForm.addEventListener('submit', event => {
  event.preventDefault();
  const profile = {
    name: nameInput.value.trim() || 'User',
    age: Number(ageInput.value.trim()),
    sex: sexInput.value,
    weight: Number(weightInput.value.trim()),
    height: Number(heightInput.value.trim()) || null,
    conditions: conditionsInput.value.trim().toLowerCase(),
  };

  saveProfile(profile);
  showGreeting(profile.name);
  fillProfileSummary(profile);
  updateProfileBadge(profile);
  displayProfileSummary();
  showSymptomCard();
});

editProfileBtn.addEventListener('click', () => {
  const storedProfile = loadProfile();
  if (storedProfile) {
    populateProfileForm(storedProfile);
  }
  displayProfileForm();
  hideResult();
});

symptomForm.addEventListener('submit', event => {
  event.preventDefault();
  const profile = loadProfile();
  if (!profile) {
    alert('Please save your profile first so the app can personalize your analysis.');
    return;
  }

  const symptoms = symptomsInput.value.trim();
  if (!symptoms) {
    alert('Please describe your symptoms before analyzing.');
    return;
  }

  symptomCard.style.display = 'none';
  resultSection.style.display = 'block';
  analyzeAgainButton.classList.add('hidden');

  showAnalysisOverlay();
  symptomSubmitButton.disabled = true;
  symptomsInput.disabled = true;

  let analysis;
  try {
    analysis = analyzeHealth(profile, symptoms);
  } catch (error) {
    console.error('Analysis error:', error);
    analysis = {
      summary: 'Unable to complete analysis right now.',
      cause: 'Please try again or refresh the page.',
      severity: 'N/A',
      foodList: ['Please try again.'],
      lifestyleList: ['Please try again.'],
      importantAdvice: 'If the issue continues, please consult a medical professional.',
    };
  }

  setTimeout(() => {
    hideAnalysisOverlay();
    displayResult(analysis);
    symptomSubmitButton.disabled = false;
    symptomsInput.disabled = false;
  }, 2000);
});

function loadProfile() {
  const saved = localStorage.getItem('healthCompanionProfile');
  return saved ? JSON.parse(saved) : null;
}

function saveProfile(profile) {
  localStorage.setItem('healthCompanionProfile', JSON.stringify(profile));
}

function showGreeting(name) {
  greeting.textContent = `Welcome back, ${name} 👋`;
  greeting.classList.remove('hidden');
}

function updateProfileBadge(profile) {
  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join('') || 'ME';

  profileLogo.querySelector('#profileInitials').textContent = initials;
  profileLogo.dataset.profile = JSON.stringify(profile);
  profileLogo.classList.remove('hidden');
}

function showProfilePopup(profile) {
  profilePopupName.textContent = profile.name;
  profilePopupAge.textContent = profile.age || '—';
  profilePopupSex.textContent = capitalize(profile.sex) || '—';
  profilePopupWeight.textContent = profile.weight || '—';
  profilePopupHeight.textContent = profile.height ? `${profile.height} cm` : 'Not provided';
  profilePopupConditions.textContent = profile.conditions || 'None';
  profilePopupDetails.textContent = `Stored profile details are kept locally in your browser to personalize analysis and suggestions.`;
  profilePopup.classList.remove('hidden');
}

function hideProfilePopup() {
  profilePopup.classList.add('hidden');
}

profileLogo.addEventListener('click', () => {
  const profile = loadProfile();
  if (profile) showProfilePopup(profile);
});

closeProfilePopup.addEventListener('click', hideProfilePopup);

profilePopup.addEventListener('click', event => {
  if (event.target === profilePopup) {
    hideProfilePopup();
  }
});

function fillProfileSummary(profile) {
  profileName.textContent = profile.name;
  profileAge.textContent = profile.age;
  profileSex.textContent = capitalize(profile.sex);
  profileWeight.textContent = profile.weight;
  profileConditions.textContent = profile.conditions || 'None';
}

function populateProfileForm(profile) {
  nameInput.value = profile.name;
  ageInput.value = profile.age;
  sexInput.value = profile.sex;
  weightInput.value = profile.weight;
  heightInput.value = profile.height || '';
  conditionsInput.value = profile.conditions;
}

function displayProfileSummary() {
  profileForm.classList.add('hidden');
  profileSummary.classList.remove('hidden');
}

function displayProfileForm() {
  profileForm.classList.remove('hidden');
  profileSummary.classList.add('hidden');
}

function showSymptomCard() {
  symptomCard.classList.remove('hidden');
}

function hideSymptomCard() {
  symptomCard.classList.add('hidden');
}

function hideResult() {
  resultSection.classList.add('hidden');
  resultSection.style.display = 'none';
}

function showAnalysisOverlay() {
  analysisOverlay.style.display = 'grid';
  analysisOverlay.classList.remove('hidden');
  resultSection.classList.remove('hidden');
}

function hideAnalysisOverlay() {
  analysisOverlay.style.display = 'none';
  analysisOverlay.classList.add('hidden');
}

function analyzeHealth(profile, symptoms) {
  const normalizedSymptoms = symptoms.toLowerCase();
  const bmi = calculateBMI(profile.weight, profile.height);
  const bmiCategory = bmi ? getBMICategory(bmi) : 'not available';

  const categories = getRootCauseCategories(normalizedSymptoms, profile);
  const rootCategory = categories[0] || 'General / Mixed';
  let summary = buildSymptomsAnalysis(rootCategory, categories, normalizedSymptoms, profile);
  let cause = buildCauseText(rootCategory, normalizedSymptoms, profile);
  let severity = determineSeverity(normalizedSymptoms, profile.conditions, bmiCategory, categories);
  const foodList = recommendFoods(categories, normalizedSymptoms, bmiCategory);
  const lifestyleList = recommendLifestyle(categories, normalizedSymptoms);
  const smartAdvice = buildSmartAdvice(rootCategory, normalizedSymptoms, profile.name);

  // If we have explicit data for the primary category, prefer its declared severity
  if (extendedCategoryData[rootCategory] && extendedCategoryData[rootCategory].severity) {
    severity = extendedCategoryData[rootCategory].severity;
  }

  // If extended data available for root category, prefer concise summary/cause
  if (extendedCategoryData[rootCategory]) {
    const d = extendedCategoryData[rootCategory];
    if (d.summary) summary = d.summary;
    if (d.cause) cause = d.cause;
  }

  return {
    name: profile.name,
    summary,
    cause,
    severity,
    foodList,
    lifestyleList,
    smartAdvice,
  };
}

// Centralized category data added from user-provided list
const extendedCategoryData = {
  'Hair Fall': {
    summary: 'Excess hair shedding, thinning, weak roots',
    cause: 'Protein/iron deficiency, stress, hormonal imbalance, dandruff',
    severity: 'Medium',
    foods: [
      'Eggs — biotin + protein for hair strength',
      'Spinach — iron improves scalp oxygen',
      'Amla — vitamin C boosts hair growth',
      'Nuts — healthy fats reduce breakage',
      'Lentils — protein + iron support',
    ],
    lifestyle: [
      'Oil massage weekly',
      'Reduce stress',
      'Sleep 7–8 hours',
      'Avoid heat styling',
      'Use mild shampoo',
    ],
  },
  'Joint Pain / Knee Pain': {
    summary: 'Pain, stiffness, difficulty in movement',
    cause: 'Calcium & Vitamin D deficiency, arthritis, obesity',
    severity: 'Medium–High',
    foods: [
      'Milk, curd — calcium',
      'Ragi — very high calcium',
      'Fish — vitamin D',
      'Turmeric milk — reduces inflammation',
      'Sesame seeds — bone strength',
    ],
    lifestyle: [
      'Daily sunlight',
      'Walking/exercise',
      'Weight control',
      'Stretching',
      'Avoid long sitting',
    ],
  },
  'Cold & Cough': {
    summary: 'Sneezing, cough, throat irritation',
    cause: 'Viral infection, weak immunity',
    severity: 'Low',
    foods: [
      'Ginger tea — reduces inflammation',
      'Honey — soothes throat',
      'Tulsi — immunity boost',
      'Garlic — fights infection',
      'Warm soups — comfort + hydration',
    ],
    lifestyle: [
      'Drink warm fluids',
      'Steam inhalation',
      'Proper rest',
      'Avoid cold drinks',
      'Keep body warm',
    ],
  },
  'Headache': {
    summary: 'Pain in head, pressure sensation',
    cause: 'Stress, dehydration, eye strain, lack of sleep',
    severity: 'Low–Medium',
    foods: [
      'Water — dehydration relief',
      'Bananas — magnesium reduces pain',
      'Almonds — relax nerves',
      'Herbal tea — stress relief',
      'Dark chocolate (small amount) — improves blood flow',
    ],
    lifestyle: [
      'Sleep properly',
      'Reduce screen time',
      'Stay hydrated',
      'Manage stress',
      'Take breaks',
    ],
  },
  'Period Cramps': {
    summary: 'Lower abdominal pain during menstruation',
    cause: 'Hormonal changes, inflammation',
    severity: 'Medium',
    foods: [
      'Banana — reduces cramps (potassium)',
      'Ginger tea — pain relief',
      'Dark chocolate — magnesium',
      'Leafy greens — iron',
      'Flax seeds — hormone balance',
    ],
    lifestyle: [
      'Warm compress',
      'Light exercise/yoga',
      'Stay hydrated',
      'Avoid junk food',
      'Good sleep',
    ],
  },
  'Muscle Recovery (Gym)': {
    summary: 'Muscle soreness after workout',
    cause: 'Muscle strain, protein deficiency',
    severity: 'Low',
    foods: [
      'Eggs — muscle repair',
      'Chicken/Fish — protein',
      'Banana — energy recovery',
      'Milk — protein + calcium',
      'Peanut butter — healthy fats',
    ],
    lifestyle: [
      'Proper rest',
      'Stretching',
      'Hydration',
      'Don’t overtrain',
      'Warm-up & cool-down',
    ],
  },
  'Stomach Upset / Loose Motion': {
    summary: 'Diarrhea, stomach pain, digestion issues',
    cause: 'Infection, bad food, weak digestion',
    severity: 'Medium',
    foods: [
      'Rice + curd — easy digestion',
      'Banana — restores potassium',
      'ORS — hydration',
      'Coconut water — electrolytes',
      'Boiled potato — gentle on stomach',
    ],
    lifestyle: [
      'Drink plenty of fluids',
      'Avoid oily/spicy food',
      'Rest',
      'Maintain hygiene',
      'Eat light food',
    ],
  },
  'Leg / Foot Pain': {
    summary: 'Pain in legs, fatigue',
    cause: 'Calcium deficiency, long standing, poor circulation',
    severity: 'Low–Medium',
    foods: [
      'Milk — calcium',
      'Banana — potassium',
      'Nuts — magnesium',
      'Leafy greens — minerals',
      'Dates — energy',
    ],
    lifestyle: [
      'Elevate legs',
      'Massage',
      'Stretching',
      'Proper footwear',
      'Avoid long standing',
    ],
  },
  'Pimples / Acne': {
    summary: 'Skin breakouts, oily skin',
    cause: 'Hormones, oily food, poor hygiene',
    severity: 'Low–Medium',
    foods: [
      'Fruits (orange, papaya) — vitamin C',
      'Cucumber — hydration',
      'Green tea — detox',
      'Nuts — skin repair',
      'Carrots — vitamin A',
    ],
    lifestyle: [
      'Wash face regularly',
      'Avoid junk food',
      'Drink water',
      'Don’t touch pimples',
      'Sleep well',
    ],
  },
  'Dark Spots / Dark Lips': {
    summary: 'Uneven skin tone, pigmentation',
    cause: 'Sun exposure, dehydration, smoking, vitamin deficiency',
    severity: 'Low',
    foods: [
      'Citrus fruits — vitamin C',
      'Beetroot — improves blood flow',
      'Tomato — skin brightening',
      'Carrot — vitamin A',
      'Water — hydration',
    ],
    lifestyle: [
      'Use sunscreen',
      'Stay hydrated',
      'Avoid smoking',
      'Lip care',
      'Proper skincare',
    ],
  },
  'Weight Gain (Healthy Fat Gain)': {
    summary: 'Underweight, low body mass',
    cause: 'Low calorie intake, fast metabolism',
    severity: 'Medium',
    foods: [
      'Rice — carbs',
      'Banana — calorie rich',
      'Peanut butter — healthy fats',
      'Milk — protein + calories',
      'Dry fruits — energy dense',
    ],
    lifestyle: [
      'Eat frequent meals',
      'Strength training',
      'Sleep well',
      'Avoid skipping meals',
      'High-calorie snacks',
    ],
  },
  'Weight Loss (Fat Reduction)': {
    summary: 'Excess body fat',
    cause: 'Overeating, low activity',
    severity: 'Medium–High',
    foods: [
      'Oats — keeps full',
      'Green tea — boosts metabolism',
      'Vegetables — low calorie',
      'Eggs — protein',
      'Fruits — natural sugars',
    ],
    lifestyle: [
      'Daily exercise',
      'Portion control',
      'Avoid sugar/junk',
      'Drink water',
      'Consistency',
    ],
  },
  'Sleep Problems': {
    summary: 'Difficulty sleeping, poor sleep quality',
    cause: 'Stress, phone usage, caffeine',
    severity: 'Medium',
    foods: [
      'Milk — promotes sleep',
      'Banana — relaxes muscles',
      'Almonds — magnesium',
      'Herbal tea — calming',
      'Rice — increases serotonin',
    ],
    lifestyle: [
      'Fixed sleep time',
      'Avoid screens before bed',
      'Reduce caffeine',
      'Relaxation techniques',
      'Dark, quiet room',
    ],
  },
  'Low Energy / Weakness': {
    summary: 'Fatigue, low stamina',
    cause: 'Iron deficiency, poor diet, dehydration',
    severity: 'Medium',
    foods: [
      'Dates — instant energy',
      'Banana — quick carbs',
      'Spinach — iron',
      'Eggs — protein',
      'Nuts — sustained energy',
    ],
    lifestyle: [
      'Balanced diet',
      'Stay hydrated',
      'Regular exercise',
      'Proper sleep',
      'Avoid skipping meals',
    ],
  },
  'Tooth Pain / Gum Problems': {
    summary: 'Toothache, bleeding gums, sensitivity',
    cause: 'Poor oral hygiene, calcium deficiency, infection',
    severity: 'Medium',
    foods: [
      'Milk — strengthens teeth (calcium)',
      'Cheese — protects enamel',
      'Carrots — clean teeth naturally',
      'Vitamin C fruits — gum health',
      'Green tea — reduces bacteria',
    ],
    lifestyle: [
      'Brush twice daily',
      'Floss regularly',
      'Avoid excess sugar',
      'Dental checkups',
      'Use soft brush',
    ],
  },
  'Breathing Issues / Mild Asthma': {
    summary: 'Difficulty breathing, wheezing',
    cause: 'Allergy, pollution, weak lungs',
    severity: 'Medium–High',
    foods: [
      'Ginger — reduces inflammation',
      'Turmeric — lung support',
      'Apples — improve lung function',
      'Garlic — infection control',
      'Honey — soothes airways',
    ],
    lifestyle: [
      'Avoid dust/smoke',
      'Practice breathing exercises',
      'Stay active',
      'Keep room clean',
      'Use mask in pollution',
    ],
  },
  'Constipation': {
    summary: 'Difficulty passing stool, hard stool',
    cause: 'Low fiber, low water intake',
    severity: 'Low–Medium',
    foods: [
      'Fruits (papaya, banana) — fiber',
      'Vegetables — improve digestion',
      'Oats — softens stool',
      'Warm water — bowel movement',
      'Flax seeds — natural laxative',
    ],
    lifestyle: [
      'Drink more water',
      'Regular eating time',
      'Exercise daily',
      'Don’t ignore urge',
      'Reduce junk food',
    ],
  },
  'Dizziness / Low BP Feeling': {
    summary: 'Lightheadedness, weakness',
    cause: 'Low blood pressure, dehydration, anemia',
    severity: 'Medium',
    foods: [
      'Salted buttermilk — improves BP',
      'Banana — potassium',
      'Dates — energy + iron',
      'Spinach — iron',
      'Water — hydration',
    ],
    lifestyle: [
      'Avoid sudden standing',
      'Drink fluids',
      'Eat small frequent meals',
      'Get enough sleep',
      'Check BP regularly',
    ],
  },
  'Excess Sweating': {
    summary: 'Too much sweating, body odor',
    cause: 'Heat, stress, hormonal imbalance',
    severity: 'Low',
    foods: [
      'Watermelon — hydration',
      'Coconut water — cools body',
      'Cucumber — reduces heat',
      'Lemon water — detox',
      'Mint — cooling effect',
    ],
    lifestyle: [
      'Wear loose clothes',
      'Maintain hygiene',
      'Stay hydrated',
      'Avoid spicy foods',
      'Manage stress',
    ],
  },
  'High Blood Pressure (BP)': {
    summary: 'Increased pressure in blood vessels',
    cause: 'High salt intake, stress, obesity',
    severity: 'High',
    foods: [
      'Banana — potassium controls BP',
      'Beetroot — improves blood flow',
      'Garlic — lowers BP',
      'Oats — heart health',
      'Leafy greens — reduce pressure',
    ],
    lifestyle: [
      'Reduce salt',
      'Exercise daily',
      'Manage stress',
      'Avoid smoking/alcohol',
      'Regular BP check',
    ],
  },
  'High Blood Sugar (Diabetes Risk)': {
    summary: 'Elevated blood sugar levels',
    cause: 'Poor diet, obesity, genetics',
    severity: 'High',
    foods: [
      'Whole grains — slow sugar release',
      'Bitter gourd — controls sugar',
      'Fenugreek seeds — improves insulin',
      'Vegetables — low glycemic',
      'Nuts — stabilize sugar',
    ],
    lifestyle: [
      'Avoid sugar/junk',
      'Exercise regularly',
      'Maintain weight',
      'Eat balanced meals',
      'Regular sugar check',
    ],
  },
  'Back Pain': {
    summary: 'Pain in lower/upper back',
    cause: 'Poor posture, long sitting, weak muscles',
    severity: 'Medium',
    foods: [
      'Milk — bone strength',
      'Eggs — muscle repair',
      'Fish — anti-inflammatory',
      'Nuts — reduce pain',
      'Leafy greens — nutrients',
    ],
    lifestyle: [
      'Correct posture',
      'Stretching exercises',
      'Avoid long sitting',
      'Use proper chair',
      'Regular movement',
    ],
  },
  'Eye Strain / Weak Vision': {
    summary: 'Eye pain, dryness, blurred vision',
    cause: 'Screen time, vitamin A deficiency',
    severity: 'Low–Medium',
    foods: [
      'Carrots — vitamin A',
      'Spinach — eye health',
      'Almonds — vitamin E',
      'Fish — omega-3',
      'Amla — improves vision',
    ],
    lifestyle: [
      'Follow 20-20-20 rule',
      'Reduce screen time',
      'Proper lighting',
      'Eye exercises',
      'Sleep well',
    ],
  },
  'Stress / Anxiety': {
    summary: 'Mental pressure, overthinking',
    cause: 'Work pressure, lifestyle, lack of rest',
    severity: 'Medium–High',
    foods: [
      'Dark chocolate — mood boost',
      'Banana — serotonin',
      'Nuts — brain health',
      'Herbal tea — calming',
      'Whole grains — steady energy',
    ],
    lifestyle: [
      'Meditation',
      'Exercise',
      'Talk to someone',
      'Limit phone use',
      'Good sleep',
    ],
  },
  'Weak Immunity': {
    summary: 'Falling sick often',
    cause: 'Poor diet, lack of sleep',
    severity: 'Medium',
    foods: [
      'Citrus fruits — vitamin C',
      'Garlic — immunity booster',
      'Ginger — anti-inflammatory',
      'Yogurt — gut health',
      'Turmeric — protection',
    ],
    lifestyle: [
      'Sleep properly',
      'Eat balanced diet',
      'Exercise',
      'Stay clean',
      'Stay hydrated',
    ],
  },
};

function getRootCauseCategories(symptoms, profile) {
  const categories = [];

  const add = category => {
    if (!categories.includes(category)) categories.push(category);
  };

  if (/stress|anxiety|overthinking|worry|restless|tense|panic|mental/.test(symptoms)) {
    add('Stress / Mental Health');
  }
  if (/sleep|insomnia|awake|night|restless|tired|drowsy|fatigue/.test(symptoms)) {
    add('Sleep-related issue');
  }
  if (/fatigue|weak|dizzy|dizziness|pale|cramp|low energy/.test(symptoms)) {
    add('Nutritional deficiency');
  }
  if (/bone|joint|back pain|knee|hip|stiff|stiffness|muscle ache|aches|joint pain/.test(symptoms)) {
    add('Bone / Joint issue');
  }
  if (/stomach|nausea|bloat|bloating|acid|indigestion|diarrhea|constipation|digestive/.test(symptoms)) {
    add('Digestive issue');
  }
  if (/thirst|dry mouth|dehydration|dark urine|fluid|headache/.test(symptoms)) {
    add('Hydration issue');
  }
  if (/cough|fever|cold|sore throat|infection|flu|chills|body ache|viral/.test(symptoms)) {
    add('Infection / illness');
  }
  // More specific category detection based on user-provided list
  if (/hair|hairfall|hair\s?loss|shedding|bald|excessive hair/.test(symptoms)) {
    add('Hair Fall');
  }
  if (/knee|joint\s?pain|joint pain|knee pain|arthri|stiff|stiffness/.test(symptoms)) {
    add('Joint Pain / Knee Pain');
  }
  if (/sneez|cough|sore throat|runny nose|cold\b/.test(symptoms)) {
    add('Cold & Cough');
  }
  if (/cramp|period|menstru|dysmenorrhea|menstrual/.test(symptoms)) {
    add('Period Cramps');
  }
  if (/muscle soreness|muscle pain|after workout|gym|soreness/.test(symptoms)) {
    add('Muscle Recovery (Gym)');
  }
  if (/diarrhea|loose motion|loose stools|stomach upset|stomach pain|bowel/.test(symptoms)) {
    add('Stomach Upset / Loose Motion');
  }
  if (/leg pain|foot pain|calf pain|leg\s?pain/.test(symptoms)) {
    add('Leg / Foot Pain');
  }
  if (/pimple|acne|breakout|zit/.test(symptoms)) {
    add('Pimples / Acne');
  }
  if (/dark spot|pigment|dark lip|dark lips/.test(symptoms)) {
    add('Dark Spots / Dark Lips');
  }
  if (/underweight|low body mass|want to gain|need weight|weight gain/.test(symptoms)) {
    add('Weight Gain (Healthy Fat Gain)');
  }
  if (/lose weight|weight loss|fat reduction|want to slim|lose fat/.test(symptoms)) {
    add('Weight Loss (Fat Reduction)');
  }
  if (/sleep|insomnia|poor sleep|difficulty sleeping|wake up|sleep problems/.test(symptoms)) {
    add('Sleep Problems');
  }
  if (/weak|low energy|fatigue|low stamina/.test(symptoms)) {
    add('Low Energy / Weakness');
  }
  if (/tooth|gum|toothache|bleeding gums|sensitive tooth|dental/.test(symptoms)) {
    add('Tooth Pain / Gum Problems');
  }
  if (/breath|wheez|asthma|difficulty breathing|shortness of breath/.test(symptoms)) {
    add('Breathing Issues / Mild Asthma');
  }
  if (/constipat|constipation|hard stool/.test(symptoms)) {
    add('Constipation');
  }
  if (/dizziness|lightheaded|low bp|low blood pressure|faint/.test(symptoms)) {
    add('Dizziness / Low BP Feeling');
  }
  if (/sweat|excess sweat|excessive sweating/.test(symptoms)) {
    add('Excess Sweating');
  }
  if (/blood pressure|hypertension|high bp/.test(symptoms)) {
    add('High Blood Pressure (BP)');
  }
  if (/blood sugar|diabetes|high sugar|sugar level|glucose/.test(symptoms)) {
    add('High Blood Sugar (Diabetes Risk)');
  }
  if (/back pain|lower back|upper back|spine|posture/.test(symptoms)) {
    add('Back Pain');
  }
  if (/eye strain|blurred vision|vision|dry eye|eye pain/.test(symptoms)) {
    add('Eye Strain / Weak Vision');
  }
  if (/stress|anxiety|panic|worry|overthinking/.test(symptoms)) {
    add('Stress / Anxiety');
  }
  if (/immune|frequent illness|weak immunity|often sick/.test(symptoms)) {
    add('Weak Immunity');
  }
  if (/routine|screen|sedentary|exercise|eat on time|sleep schedule|poor sleep|late night|fatigue|stress/.test(symptoms)) {
    add('Lifestyle imbalance');
  }

  if (profile.conditions && profile.conditions.length > 0) {
    if (profile.conditions.includes('diabetes') || profile.conditions.includes('hypertension')) {
      add('Lifestyle imbalance');
    }
  }

  if (categories.length === 0) {
    add('General / Mixed');
  }

  return categories;
}

function buildSymptomsAnalysis(rootCategory, categories, symptoms, profile) {
  const base = `Your symptoms most closely match a ${rootCategory.toLowerCase()}.`;
  const details = [];

  if (categories.length > 1) {
    details.push(`There may be overlapping factors: ${categories.join(', ')}.`);
  }
  if (profile.conditions) {
    if (profile.conditions.includes('diabetes') && symptoms.includes('thirst')) {
      details.push('These symptoms may be linked to your diabetes and hydration balance.');
    }
    if (profile.conditions.includes('hypertension') && symptoms.includes('headache')) {
      details.push('A headache may be related to blood pressure or stress.');
    }
  }

  if (details.length === 0) {
    return `${base} Focus on improving the main area with gentle changes.`;
  }

  return `${base} ${details.join(' ')}`;
}

function buildCauseText(rootCategory, symptoms, profile) {
  const reasonParts = [`Symptoms point to ${rootCategory.toLowerCase()}.`];

  if (profile.conditions.includes('diabetes') && symptoms.includes('thirst')) {
    reasonParts.push('This may be further influenced by blood sugar management.');
  }
  if (profile.conditions.includes('hypertension') && symptoms.includes('headache')) {
    reasonParts.push('Existing hypertension may make these symptoms more likely.');
  }

  return `Root cause category: ${rootCategory}. Reason: ${reasonParts.join(' ')}`;
}

function determineSeverity(symptoms, conditions, bmiCategory, categories) {
  const severeSigns = ['chest pain', 'shortness of breath', 'difficulty breathing', 'faint', 'vision loss'];
  if (severeSigns.some(sign => symptoms.includes(sign))) {
    return 'Severe (critical symptoms require prompt attention)';
  }

  if (conditions.includes('diabetes') && symptoms.includes('thirst')) {
    return 'Moderate (symptom linked to existing diabetes)';
  }
  if (conditions.includes('hypertension') && symptoms.includes('headache')) {
    return 'Moderate (symptom may be linked to existing hypertension)';
  }

  const moderateSigns = ['headache', 'nausea', 'fatigue', 'dizziness', 'sore throat'];
  if (moderateSigns.some(sign => symptoms.includes(sign))) {
    return 'Moderate (symptoms are noticeable and should be monitored)';
  }

  if (categories.includes('Sleep-related issue') || categories.includes('Stress / Mental Health') || categories.includes('Digestive issue')) {
    return 'Moderate (root cause is likely related to routine or stress)';
  }

  return 'Mild (simple lifestyle improvements may help quickly)';
}

function chooseRandomItems(items, maxCount = 4) {
  const uniqueItems = [...new Set(items)];
  return uniqueItems.sort(() => Math.random() - 0.5).slice(0, maxCount);
}

function isHairfall(symptoms) {
  return /hair\s?fall|hairfall|hair\s?loss|hairloss|bald|excessive hair|shedding|shed hair/.test(symptoms);
}

function recommendFoods(categories, symptoms, bmiCategory) {
  const categoryFoods = {
    'Bone / Joint issue': [
      'milk, curd, almonds, and ragi for calcium and vitamin D',
      'leafy greens, tofu, and paneer for bone strength',
      'salmon, flaxseeds, and walnuts for joint support',
    ],
    'Hydration issue': [
      'water, coconut water, and hydrating fruits like watermelon',
      'coconut water, cucumber, and citrus for electrolyte balance',
      'herbal teas, soups, and tender fruits to stay hydrated',
    ],
    'Digestive issue': [
      'oats, bananas, rice, and ginger tea for easy digestion',
      'yogurt, papaya, and cooked vegetables for a calm stomach',
      'khichdi, dal, and light soups for gentle nourishment',
    ],
    'Nutritional deficiency': [
      'leafy greens, fruits, lean protein, and iron-rich foods',
      'beans, lentils, nuts, seeds, and fortified cereals',
      'eggs, paneer, and sprouts for balanced nourishment',
    ],
    'Sleep-related issue': [
      'light evening meals, warm milk, and calming herbal teas',
      'almonds, bananas, and oats to support restful sleep',
      'whole grain toast or porridge with a little nut butter',
    ],
    'Stress / Mental Health': [
      'whole grains, fruits, nuts, and balanced meals for steady energy',
      'berries, yogurt, and seeds for brain-supporting nutrients',
      'turmeric milk, chamomile tea, and fresh fruit snacks',
    ],
    'Infection / illness': [
      'warm soups, fluids, and gentle foods like toast or rice',
      'ginger tea, broth, and cooked vegetables for comfort',
      'citrus fruits, garlic, and honey water to support immunity',
    ],
    'Lifestyle imbalance': [
      'vegetables, fruits, whole grains, lean protein, and plenty of water',
      'smoothies, salads, and balanced snacks to keep energy steady',
      'small frequent meals with protein and fiber throughout the day',
    ],
    'General / Mixed': [
      'vegetables, fruits, whole grains, lean protein, and plenty of water',
      'mixed dals, steamed vegetables, and fresh fruit',
      'water, nuts, and whole grains for overall balance',
    ],
  };

  // Aggregate foods from extendedCategoryData first (user-provided list), then fall back to categoryFoods
  const foods = [];
  categories.forEach(cat => {
    if (extendedCategoryData[cat] && extendedCategoryData[cat].foods) {
      foods.push(...extendedCategoryData[cat].foods);
    }
    if (categoryFoods[cat]) {
      foods.push(...categoryFoods[cat]);
    }
  });

  if (foods.length === 0) {
    foods.push(...categoryFoods['General / Mixed']);
  }

  if (/thirst|dry mouth|dehydration/.test(symptoms)) {
    foods.push('coconut water, cucumber, and hydrating fruits');
  }
  if (/fatigue|weak|dizzy|dizziness/.test(symptoms)) {
    foods.push('nuts, seeds, eggs, and lentils for energy');
  }
  if (/stomach|nausea|bloat|bloating|acid|indigestion/.test(symptoms)) {
    foods.push('ginger tea, plain rice, and lightly cooked vegetables');
  }
  if (/bone|joint|muscle|stiff|stiffness/.test(symptoms)) {
    foods.push('yogurt, milk, leafy greens, and nuts for strength');
  }

  if (bmiCategory === 'underweight') {
    foods.push('nuts, avocado, whole grains, eggs, and smoothies for healthy weight gain');
  }
  if (bmiCategory === 'overweight') {
    foods.push('vegetables, lean protein, and light soups for balanced meals');
  }

  // Special handling for hairfall symptoms
  if (isHairfall(symptoms)) {
    // make iron-rich foods more prominent for hair health
    foods.unshift('spinach, lentils, eggs, and nuts for iron and hair health');
    foods.push('biotin-rich foods like eggs, nuts, and seeds');
  }

  return chooseRandomItems(foods, 4);
}

function recommendLifestyle(categories, symptoms) {
  const categoryLifestyle = {
    'Stress / Mental Health': [
      'Sleep well and avoid overthinking before bedtime.',
      'Try light activities such as walking, yoga, or music.',
      'Practice deep breathing or short mindfulness breaks.',
    ],
    'Sleep-related issue': [
      'Keep a steady bedtime routine and sleep in a dark, quiet room.',
      'Avoid screens 30 minutes before bed.',
      'Stick to regular wake-up and meal times.',
    ],
    'Bone / Joint issue': [
      'Take sunlight exposure for vitamin D.',
      'Do gentle stretching and light movement daily.',
      'Use warm compresses and rest sore joints.',
    ],
    'Nutritional deficiency': [
      'Eat a balanced diet with fruits, vegetables, and protein.',
      'Include iron- and vitamin-rich foods in meals.',
      'Avoid skipping meals and stay hydrated.',
    ],
    'Hydration issue': [
      'Drink more water and hydrating fluids throughout the day.',
      'Carry a water bottle and sip often.',
      'Limit caffeine and salty foods that dry you out.',
    ],
    'Digestive issue': [
      'Eat light meals and avoid oily or spicy foods.',
      'Keep meal times regular and chew slowly.',
      'Try gentle walking after meals to help digestion.',
    ],
    'Lifestyle imbalance': [
      'Keep a regular routine and get daily movement.',
      'Reduce screen time and practice gentle exercise.',
      'Balance work, rest, and activity throughout the day.',
    ],
    'Infection / illness': [
      'Rest and stay hydrated.',
      'Avoid smoke, dry air, and crowded spaces.',
      'Support your immune system with warm soups and rest.',
    ],
    'General / Mixed': [
      'Keep a steady sleep routine, drink water, and eat balanced meals.',
      'Move gently and listen to your body.',
      'Focus on small, consistent habits each day.',
    ],
  };

  const items = [];
  categories.forEach(cat => {
    if (extendedCategoryData[cat] && extendedCategoryData[cat].lifestyle) {
      items.push(...extendedCategoryData[cat].lifestyle);
    }
    if (categoryLifestyle[cat]) {
      items.push(...categoryLifestyle[cat]);
    }
  });

  if (items.length === 0) {
    items.push(...categoryLifestyle['General / Mixed']);
  }

  // Add hairfall-specific lifestyle tips
  if (isHairfall(symptoms)) {
    items.unshift("Don't be stressed — stay calm.");
    items.push('Avoid high-pH shampoos; use gentle, pH-balanced scalp products.');
  }

  if (/headache|tension|stress/.test(symptoms)) {
    items.push('Take breaks from screens and rest your eyes and neck.');
  }
  if (/cold|sore throat|cough/.test(symptoms)) {
    items.push('Rest, stay warm, and keep the air moist.');
  }

  return chooseRandomItems(items, 4);
}

function buildSmartAdvice(rootCategory, symptoms, name) {
  if (isHairfall(symptoms)) {
    return `Don't be stressed — stay calm. Eat iron-rich foods and avoid high pH shampoos, ${name}.\n\n"Take it easy, ${name} — small dietary and care changes often help hair health. If hair loss continues, seek professional advice."`;
  }
  if (rootCategory === 'Stress / Mental Health') {
    return `Try sleeping well, ${name}. Stay calm, avoid overthinking, and choose light activities like walking or music.\n\n"Stay calm, ${name} 🌿. Peace begins when you stop overthinking. Your mind deserves rest just like your body 💚"`;
  }
  if (rootCategory === 'Sleep-related issue') {
    return `Sleep in a dark, quiet room and avoid phone use before bed, ${name}. Maintain a steady sleep schedule.\n\n"Sleep well, ${name} 😴. A peaceful night builds a stronger tomorrow. Give your body the rest it truly deserves 🌙✨"`;
  }
  if (rootCategory === 'Bone / Joint issue') {
    return `Choose calcium-rich foods, get sunlight, and do light stretching.\n\n"Stay strong, ${name} 💪. Nourish your body with the right nutrients today for a stronger tomorrow 🦴🥛"`;
  }
  if (rootCategory === 'Nutritional deficiency') {
    return `Focus on a balanced diet, fruits, vegetables, and proteins with iron and vitamins.\n\n"Eat healthy, ${name} 🥗. Good food is the foundation of a healthy life. What you eat today shapes your future 🌱✨"`;
  }
  if (rootCategory === 'Hydration issue') {
    return `Drink more water, coconut water, and hydrating fluids throughout the day.\n\n"Stay hydrated, ${name} 💧. Every drop of water fuels your body and mind. Take care of yourself always 💙"`;
  }
  if (rootCategory === 'Digestive issue') {
    return `Eat light food, avoid oily or spicy meals, and keep your meal times regular.\n\n"Take care, ${name} 🌸. Your health is your greatest wealth — protect it, nurture it, and never ignore it 💖"`;
  }
  if (rootCategory === 'Lifestyle imbalance') {
    return `Keep a regular routine, move gently, and reduce screen time for better balance.\n\n"Take care, ${name} 🌸. Your health is your greatest wealth — protect it, nurture it, and never ignore it 💖"`;
  }
  return `Keep steady habits, eat well, rest enough, and stay hydrated.\n\n"Take care, ${name} 🌸. Your health is your greatest wealth — protect it, nurture it, and never ignore it 💖"`;
}

function calculateBMI(weight, heightCm) {
  if (!weight || !heightCm) return null;
  const heightM = heightCm / 100;
  return Number((weight / (heightM * heightM)).toFixed(1));
}

function getBMICategory(bmi) {
  if (bmi < 18.5) return 'underweight';
  if (bmi < 25) return 'normal';
  return 'overweight';
}

function buildHealthSummary(profile, bmi, category) {
  const parts = [
    `${profile.age}-year-old ${profile.sex}`,
    `weight ${profile.weight} kg`,
  ];

  if (bmi) {
    parts.push(`BMI ${bmi} (${category})`);
  } else {
    parts.push('BMI not available without height');
  }

  const conditionText = profile.conditions ? ` You have known conditions: ${profile.conditions}.` : '';
  return `You are a ${parts.join(', ')}.${conditionText}`;
}

function identifyPossibleCause(profile, symptoms, bmiCategory) {
  const causes = [];

  if (symptoms.includes('fatigue') || symptoms.includes('tired') || symptoms.includes('weak')) {
    causes.push('iron deficiency or low energy from nutrition imbalance');
  }
  if (symptoms.includes('dizziness')) {
    causes.push('iron deficiency or low hydration');
  }
  if (symptoms.includes('bone') || symptoms.includes('joint') || symptoms.includes('weakness')) {
    causes.push('possible vitamin D or calcium need');
  }
  if (symptoms.includes('thirst') || symptoms.includes('dry mouth') || symptoms.includes('headache')) {
    causes.push('mild dehydration');
  }
  if (symptoms.includes('nausea') || symptoms.includes('bloating') || symptoms.includes('stomach')) {
    causes.push('digestive stress or low fibre diet');
  }
  if (symptoms.includes('cough') || symptoms.includes('sore throat') || symptoms.includes('cold')) {
    causes.push('mild respiratory irritation');
  }

  if (profile.conditions.includes('diabetes') && symptoms.includes('thirst')) {
    causes.push('possible blood sugar imbalance related to diabetes');
  }
  if (profile.conditions.includes('hypertension') && symptoms.includes('headache')) {
    causes.push('possible blood pressure-related tension');
  }

  if (bmiCategory === 'underweight') {
    causes.push('general nutrition support for underweight status');
  }
  if (bmiCategory === 'overweight') {
    causes.push('balanced diet and hydration for extra body stress');
  }

  if (causes.length === 0) {
    return 'Symptoms suggest mild nutrition, hydration, or rest-related imbalance.';
  }

  return `Likely causes include ${causes.slice(0, 3).join(', ')}.`;
}


function displayResult(analysis) {
  resultSection.classList.remove('hidden');
  resultSection.style.display = 'block';
  symptomCard.style.display = 'none';
  healthSummaryEl.innerHTML = `<strong>Health Report for ${analysis.name}:</strong><br><br>${analysis.summary}`;
  possibleCauseEl.textContent = analysis.cause;
  severityLevelEl.textContent = analysis.severity;
  recommendedFoodsEl.innerHTML = formatList(analysis.foodList);
  lifestyleSuggestionsEl.innerHTML = formatList(analysis.lifestyleList);
  importantAdviceEl.innerHTML = analysis.smartAdvice.replace(/\n/g, '<br>');
  analyzeAgainButton.classList.remove('hidden');
    // Ensure the result is visible at the top of the viewport
    try {
      resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) {
      window.scrollTo({ top: resultSection.offsetTop || 0, behavior: 'smooth' });
    }
}

analyzeAgainButton.addEventListener('click', () => {
  hideResult();
  analyzeAgainButton.classList.add('hidden');
  symptomCard.style.display = 'block';
  symptomsInput.focus();
});

function formatList(items) {
  return `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
}

function capitalize(value) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}
