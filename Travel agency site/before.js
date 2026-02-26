  $(document).ready(function(){
    // ❌ jQuery smooth scroll — replaced by: html { scroll-behavior: smooth }
    $('a[href^="#"]').on('click',function(e){
      e.preventDefault();
      $('html,body').animate({scrollTop:$(this.hash).offset().top},800);
    });
  });
  // ❌ Dead code — orphaned functions never removed
  function openLightbox(id){document.getElementById(id).style.display='flex'}
  function closeLightbox(id){document.getElementById(id).style.display='none'}
  function initOwlCarousel(){/* old plugin, removed but init left behind */}
  function legacyGA(){ga('send','pageview')} // ❌ ga not defined — throws error
  function unusedFilter(){
    var q=document.getElementById('dest-search').value; // ❌ element doesn't exist
    console.log('filter:',q);
  }
  // ❌ Unthrottled scroll listener — fires hundreds of times per second
  window.addEventListener('scroll',function(){
    var s=window.pageYOffset;
    var h=document.querySelector('.site-header');
    // Sets same value whether true or false — does literally nothing
    h.style.boxShadow=s>50?'0 2px 10px rgba(0,0,0,.1)':'0 2px 10px rgba(0,0,0,.1)';
  });