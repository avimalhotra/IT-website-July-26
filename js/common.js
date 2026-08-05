"use strict";
$(function(){
     $(".menu").click(function(){
          $("nav").slideToggle();
          $(this).toggleClass("active");
     });

     $(".works a.vert").click(function(e){
          e.preventDefault();
          $(".works a.vert").removeClass("active");
          $(this).addClass("active");
          $('.works .collapse').fadeOut(0);
          $(this).next().fadeIn();

     })

});