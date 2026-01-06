/**
 * Childcare Marketing App Button Injection
 * Add to GHL via: <script src="YOUR_HOSTED_URL/ccm-button.js"></script>
 */
(function() {
  'use strict';
  
  function addCCMButton() {
    var header = document.querySelector('.hl_header--controls');
    if (header && !document.getElementById('ccm-app-btn')) {
      var btn = document.createElement('a');
      btn.id = 'ccm-app-btn';
      btn.href = 'https://app.childcaremarketing.ai/';
      btn.target = '_blank';
      btn.title = 'Access Childcare Marketing App';
      btn.innerHTML = '<i class="fa fa-external-link"></i><span>Access Childcare Marketing App</span>';
      header.insertBefore(btn, header.firstChild);
      return true;
    }
    return false;
  }

  // Try multiple times as page loads
  var attempts = 0;
  var maxAttempts = 30;
  var checkInterval = setInterval(function() {
    attempts++;
    if (addCCMButton() || attempts >= maxAttempts) {
      clearInterval(checkInterval);
    }
  }, 1000);

  // Also try on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addCCMButton);
  } else {
    addCCMButton();
  }
})();
