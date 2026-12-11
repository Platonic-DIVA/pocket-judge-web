// Wait for the document to load before running the script 
(function ($) {
  
  // We use some Javascript and the URL #fragment to hide/show different parts of the page
  // https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#Linking_to_an_element_on_the_same_page
  $(window).on('load hashchange', function(){
    if (!$('.content-region').length) {
      return;
    }
    
    // First hide all content regions, then show the content-region specified in the URL hash 
    // (or if no hash URL is found, default to first menu item)
    $('.content-region').hide();
    
    // Remove any active classes on the main-menu
    $('.main-menu a').removeClass('active');
    var region = location.hash.toString() || $('.main-menu a:first').attr('href');
    if (region === '#about' || region === '#contact') {
      window.location.replace(region.slice(1) + '.html');
      return;
    }
    
    // Now show the region specified in the URL hash
    $(region).css('display', region === '#home' ? 'flex' : 'block');
    // Highlight the menu link associated with this region by adding the .active CSS class
    $('.main-menu a[href="'+ region +'"]').addClass('active'); 

    // Alternate method: Use AJAX to load the contents of an external file into a div based on URL fragment
    // This will extract the region name from URL hash, and then load [region].html into the main #content div
    // var region = location.hash.toString() || '#first';
    // $('#content').load(region.slice(1) + '.html')
    
  });
  
})(jQuery);

function showMenu(tabName) {
  document.querySelectorAll('.tab-button').forEach(function (button) {
    var isActive = button.dataset.tab === tabName;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-selected', String(isActive));
  });

  document.querySelectorAll('.tab-panel').forEach(function (panel) {
    var isActive = panel.id === tabName;
    panel.classList.toggle('active', isActive);
    panel.hidden = !isActive;
  });
}

document.querySelectorAll('.tab-button').forEach(function (button, index, buttons) {
  button.addEventListener('click', function () {
    showMenu(button.dataset.tab);
  });

  button.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return;
    }

    event.preventDefault();
    var offset = event.key === 'ArrowRight' ? 1 : -1;
    var nextIndex = (index + offset + buttons.length) % buttons.length;
    buttons[nextIndex].focus();
    showMenu(buttons[nextIndex].dataset.tab);
  });
});
