$(window).scroll(function(e){
  if ($(window).scrollTop()<=0)
    $(".explore,.navbar").addClass("at_top");
  else
    $(".explore,.navbar").removeClass("at_top");
});

$(document).on('click','a',function(event){
  event.preventDefault();
  var target= $(this).attr("href");
  $('html,body').animate({
    scrollTop: $(target).offset().top
  },500);
});

//vue監看物件
var vm = new Vue({
  el: "#app",
  data: {
    works: []
  },
  mounted: function(){
    var vobj=this;
    $.ajax({
      url: "https://awiclass.monoame.com/api/command.php?type=get&name=projects",
      success: function(res){
        vobj.works=JSON.parse(res);
      }
    });
  }
  
});

$(window).mousemove(function(evt){
  var pagex=evt.pageX;
  var pagey=evt.pageY;
  
  //計算相對區域的位置
  var x = pagex-$("section#section_about").offset().left;
  var y = pagey-$("section#section_about").offset().top;
  
    // console.log(x);
  //更動指標位置
  $("#cross").css("left",x+"px");
  $("#cross").css("top",y+"px");
  
    //計算貓的中心位置
  var kiwiplace = $("#kiwi").offset().left +$("#kiwi").width()/2;
  var kiwitop = $("#kiwi").offset().top;
  
 if (x < $(window).width()/2 - 50){
 $("#kiwi").attr("src","https://i.ibb.co/Hfv9rSwC/05.png") 
  }
 if (x > $(window).width()/2 + 50){
 $("#kiwi").attr("src","https://i.ibb.co/TDwFfkJQ/06.png")
  }
 if ( Math.abs(x - $(window).width()/2) < 50){
 $("#kiwi").attr("src","https://i.ibb.co/xKKYwZmx/03.png")
  }
 if ( x < $(window).width()/2 - 50 &&
      y < $(window).height()/2){
 $("#kiwi").attr("src","https://i.ibb.co/XkkMxyNC/02.png")
  }
 if ( x > $(window).width()/2 + 50 &&
      y < $(window).height()/2){
 $("#kiwi").attr("src","https://i.ibb.co/1YVjRx8t/04.png")
 
 };
  
   var kiwiplace =
$("#kiwi1").offset().left+$("#kiwi1").width()/2;
  if (Math.abs(x-kiwiplace)<80){
        $("#kiwi1").css("bottom","0px");
  }else{
 $("#kiwi1").css("bottom","-30px");
  }
  
  var kiwiplace =
$("#kiwi2").offset().left+$("#kiwi2").width()/2;
  if (Math.abs(x-kiwiplace)<80){
        $("#kiwi2").css("bottom","0px");
  }else{
 $("#kiwi2").css("bottom","-30px");
  }
  var kiwiplace =
$("#kiwi3").offset().left+$("#kiwi3").width()/2;
  if (Math.abs(x-kiwiplace)<80){
        $("#kiwi3").css("bottom","0px");
  }else{
 $("#kiwi3").css("bottom","-30px");
  }
  
  
  
  
  
  
  
  $(".curtain").css("transform","translateX("+(pagex/-20+50)+"px)")
  $(".pho").css("transform","translateX("+(pagex/-20+50)+"px)")
  
  //更新簡介中文字的飄浮位置
  $(".r1text").css("transform","translateX("+y/-5+"px)");
  $(".r2text").css("transform","translateX("+y/-10+"px)");
  $(".r3text").css("transform","translateX("+y/-12+"px)");
  
});