$(function(){
  // theme toggle (remembered)
  if(localStorage.getItem('theme')==='light')$('body').addClass('light');
  $('#theme').on('click',function(){$('body').toggleClass('light');localStorage.setItem('theme',$('body').hasClass('light')?'light':'dark')});
  // typing effect
  var words=['Web Developer','UI Designer','Problem Solver','Lifelong Learner'],w=0,c=0,del=false,$t=$('.typed');
  (function type(){if(!$t.length)return;var s=words[w];$t.text(s.substring(0,c));
    if(!del&&c++===s.length){del=true;return setTimeout(type,1200)}
    if(del&&c--===0){del=false;w=(w+1)%words.length}
    setTimeout(type,del?50:100)})();
  // scroll reveal + skill bars
  function reveal(){var top=$(window).scrollTop()+$(window).height()-60;
    $('.reveal').each(function(){if($(this).offset().top<top)$(this).addClass('show')});
    $('.bar i').each(function(){if($(this).offset().top<top)$(this).css('width',$(this).data('w')+'%')})}
  $(window).on('scroll',reveal);reveal();
  // contact form demo
  $('#contactForm').on('submit',function(e){e.preventDefault();$('#msg').hide().text('Thank you! Your message has been received.').fadeIn();this.reset()});
});
