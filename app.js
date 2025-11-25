// ===== Application State =====
let currentFileName = 'untitled.txt';
let lastSavedContent = '';
let autoSaveInterval = null;
let findIndex = -1;

// ===== Initialize Application =====
document.addEventListener('DOMContentLoaded', () => {
  loadFromLocalStorage();
  initializeEditor();
  setupKeyboardShortcuts();
  loadSettings();
  updateStats();
});

// ===== Editor Initialization =====
function initializeEditor() {
  const editor = document.getElementById('editor');
  
  editor.addEventListener('input', () => {
    updateStats();
    updateLineNumbers();
    markAsUnsaved();
  });
  
  editor.addEventListener('scroll', syncLineNumbersScroll);
}

// ===== File Operations =====
function newDocument() {
  if (hasUnsavedChanges()) {
    if (!confirm('You have unsaved changes. Create a new document?')) {
      return;
    }
  }
  
  document.getElementById('editor').value = '';
  currentFileName = 'untitled.txt';
  lastSavedContent = '';
  updateStats();
  updateLineNumbers();
  markAsSaved();
}

function openFile() {
  if (hasUnsavedChanges()) {
    if (!confirm('You have unsaved changes. Open a new file?')) {
      return;
    }
  }
  
  document.getElementById('fileInput').click();
}

function handleFileOpen() {
  const fileInput = document.getElementById('fileInput');
  const file = fileInput.files[0];
  
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      document.getElementById('editor').value = e.target.result;
      currentFileName = file.name;
      lastSavedContent = e.target.result;
      updateStats();
      updateLineNumbers();
      markAsSaved();
    };
    reader.readAsText(file);
  }
  
  // Reset file input
  fileInput.value = '';
}

function saveFile() {
  const content = document.getElementById('editor').value;
  saveToLocalStorage(content);
  lastSavedContent = content;
  markAsSaved();
  
  // Also trigger download
  downloadFile(currentFileName, content);
}

function saveAsFile() {
  const fileName = prompt('Enter file name:', currentFileName);
  if (fileName) {
    currentFileName = fileName;
    saveFile();
  }
}

function downloadFile(fileName, content) {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

// ===== Local Storage =====
function saveToLocalStorage(content) {
  localStorage.setItem('noteflow_content', content);
  localStorage.setItem('noteflow_filename', currentFileName);
  localStorage.setItem('noteflow_timestamp', new Date().toISOString());
}

function loadFromLocalStorage() {
  const content = localStorage.getItem('noteflow_content');
  const fileName = localStorage.getItem('noteflow_filename');
  
  if (content !== null) {
    document.getElementById('editor').value = content;
    lastSavedContent = content;
  }
  
  if (fileName) {
    currentFileName = fileName;
  }
}

function clearLocalStorage() {
  if (confirm('Are you sure you want to clear all saved data?')) {
    localStorage.removeItem('noteflow_content');
    localStorage.removeItem('noteflow_filename');
    localStorage.removeItem('noteflow_timestamp');
    alert('Saved data cleared!');
  }
}

// ===== Auto-Save =====
function toggleAutoSave() {
  const enabled = document.getElementById('autoSaveToggle').checked;
  localStorage.setItem('noteflow_autosave', enabled);
  
  if (enabled) {
    startAutoSave();
  } else {
    stopAutoSave();
  }
}

function startAutoSave() {
  stopAutoSave(); // Clear any existing interval
  autoSaveInterval = setInterval(() => {
    const content = document.getElementById('editor').value;
    saveToLocalStorage(content);
    lastSavedContent = content;
    markAsSaved();
  }, 30000); // 30 seconds
}

function stopAutoSave() {
  if (autoSaveInterval) {
    clearInterval(autoSaveInterval);
    autoSaveInterval = null;
  }
}

// ===== Statistics =====
function updateStats() {
  const content = document.getElementById('editor').value;
  
  // Word count
  const words = content.trim().split(/\s+/).filter(word => word.length > 0);
  document.getElementById('wordCount').textContent = `${words.length} words`;
  
  // Character count
  document.getElementById('charCount').textContent = `${content.length} characters`;
}

function markAsUnsaved() {
  document.getElementById('saveStatus').textContent = '⚠️ Unsaved';
}

function markAsSaved() {
  document.getElementById('saveStatus').textContent = '💾 Saved';
}

function hasUnsavedChanges() {
  return document.getElementById('editor').value !== lastSavedContent;
}

// ===== Line Numbers =====
function toggleLineNumbers() {
  const lineNumbers = document.getElementById('lineNumbers');
  const btn = document.getElementById('lineNumbersBtn');
  
  lineNumbers.classList.toggle('hidden');
  btn.classList.toggle('active');
  
  if (!lineNumbers.classList.contains('hidden')) {
    updateLineNumbers();
  }
}

function updateLineNumbers() {
  const lineNumbers = document.getElementById('lineNumbers');
  if (lineNumbers.classList.contains('hidden')) return;
  
  const editor = document.getElementById('editor');
  const lines = editor.value.split('\n').length;
  
  let numbersHTML = '';
  for (let i = 1; i <= lines; i++) {
    numbersHTML += i + '\n';
  }
  
  lineNumbers.textContent = numbersHTML;
}

function syncLineNumbersScroll() {
  const editor = document.getElementById('editor');
  const lineNumbers = document.getElementById('lineNumbers');
  lineNumbers.scrollTop = editor.scrollTop;
}

// ===== Text Formatting =====
function changeFontFamily() {
  const fontFamily = document.getElementById('fontFamily').value;
  document.getElementById('editor').style.fontFamily = fontFamily;
  localStorage.setItem('noteflow_fontfamily', fontFamily);
}

function changeFontSize() {
  const fontSize = document.getElementById('fontSize').value;
  document.getElementById('editor').style.fontSize = fontSize + 'px';
  document.getElementById('lineNumbers').style.fontSize = fontSize + 'px';
  localStorage.setItem('noteflow_fontsize', fontSize);
}

function toggleWordWrap() {
  const editor = document.getElementById('editor');
  const btn = document.getElementById('wordWrapBtn');
  
  if (editor.style.whiteSpace === 'pre') {
    editor.style.whiteSpace = 'pre-wrap';
    btn.classList.add('active');
  } else {
    editor.style.whiteSpace = 'pre';
    btn.classList.remove('active');
  }
}

// ===== Find & Replace =====
function openFindReplace() {
  document.getElementById('findReplaceModal').classList.add('active');
  document.getElementById('findText').focus();
}

function closeFindReplace() {
  document.getElementById('findReplaceModal').classList.remove('active');
  findIndex = -1;
}

function findNext() {
  const editor = document.getElementById('editor');
  const findText = document.getElementById('findText').value;
  
  if (!findText) {
    alert('Please enter text to find');
    return;
  }
  
  const content = editor.value;
  const index = content.indexOf(findText, findIndex + 1);
  
  if (index !== -1) {
    editor.focus();
    editor.setSelectionRange(index, index + findText.length);
    findIndex = index;
  } else {
    alert('No more matches found');
    findIndex = -1;
  }
}

function replaceOne() {
  const editor = document.getElementById('editor');
  const findText = document.getElementById('findText').value;
  const replaceText = document.getElementById('replaceText').value;
  
  if (!findText) {
    alert('Please enter text to find');
    return;
  }
  
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  const selectedText = editor.value.substring(start, end);
  
  if (selectedText === findText) {
    const before = editor.value.substring(0, start);
    const after = editor.value.substring(end);
    editor.value = before + replaceText + after;
    editor.setSelectionRange(start, start + replaceText.length);
    updateStats();
    markAsUnsaved();
  } else {
    findNext();
  }
}

function replaceAll() {
  const editor = document.getElementById('editor');
  const findText = document.getElementById('findText').value;
  const replaceText = document.getElementById('replaceText').value;
  
  if (!findText) {
    alert('Please enter text to find');
    return;
  }
  
  const regex = new RegExp(escapeRegex(findText), 'g');
  const newContent = editor.value.replace(regex, replaceText);
  const count = (editor.value.match(regex) || []).length;
  
  editor.value = newContent;
  updateStats();
  updateLineNumbers();
  markAsUnsaved();
  
  alert(`Replaced ${count} occurrence(s)`);
}

function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ===== Settings =====
function openSettings() {
  document.getElementById('settingsModal').classList.add('active');
}

function closeSettings() {
  document.getElementById('settingsModal').classList.remove('active');
}

function loadSettings() {
  // Auto-save
  const autoSave = localStorage.getItem('noteflow_autosave') === 'true';
  document.getElementById('autoSaveToggle').checked = autoSave;
  if (autoSave) {
    startAutoSave();
  }
  
  // Spell check
  const spellCheck = localStorage.getItem('noteflow_spellcheck') !== 'false';
  document.getElementById('spellCheckToggle').checked = spellCheck;
  document.getElementById('editor').spellcheck = spellCheck;
  
  // Font family
  const fontFamily = localStorage.getItem('noteflow_fontfamily');
  if (fontFamily) {
    document.getElementById('fontFamily').value = fontFamily;
    document.getElementById('editor').style.fontFamily = fontFamily;
  }
  
  // Font size
  const fontSize = localStorage.getItem('noteflow_fontsize');
  if (fontSize) {
    document.getElementById('fontSize').value = fontSize;
    document.getElementById('editor').style.fontSize = fontSize + 'px';
    document.getElementById('lineNumbers').style.fontSize = fontSize + 'px';
  }
}

function toggleSpellCheck() {
  const enabled = document.getElementById('spellCheckToggle').checked;
  document.getElementById('editor').spellcheck = enabled;
  localStorage.setItem('noteflow_spellcheck', enabled);
}

// ===== Theme =====
function toggleTheme() {
  // This is a placeholder for theme switching
  // You can implement light/dark theme switching here
  alert('Theme switching coming soon!');
}

// ===== Fullscreen =====
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

// ===== Keyboard Shortcuts =====
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + S: Save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      saveFile();
    }
    
    // Ctrl/Cmd + N: New
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
      e.preventDefault();
      newDocument();
    }
    
    // Ctrl/Cmd + O: Open
    if ((e.ctrlKey || e.metaKey) && e.key === 'o') {
      e.preventDefault();
      openFile();
    }
    
    // Ctrl/Cmd + F: Find
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
      e.preventDefault();
      openFindReplace();
    }
    
    // Escape: Close modals
    if (e.key === 'Escape') {
      closeFindReplace();
      closeSettings();
    }
  });
}

// ===== Before Unload Warning =====
window.addEventListener('beforeunload', (e) => {
  if (hasUnsavedChanges()) {
    e.preventDefault();
    e.returnValue = '';
  }
});
