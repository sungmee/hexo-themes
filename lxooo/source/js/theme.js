jQuery(function($){
  // 外部链接新窗口打开
  $("a[href*='http://']:not([href*='"+location.hostname+"']),[href*='https://']:not([href*='"+location.hostname+"'])").addClass("external").attr("target","_blank");

  // 图片悬停效果
  $("a img").hover(function(){
    $(this).animate({opacity:.5},250)
  },function(){
    $(this).stop(true,true).animate({opacity:1},250)
  });

  // 移动端响应
  var sw=$(window).width();
  if(sw<=480){
    $("div.aligncenter").css({"width":'100%'});
    $("div.alignleft").addClass("aligncenter").removeClass("alignleft");
    $("div.alignright").addClass("aligncenter").removeClass("alignright")
  }
  if(sw<=768){
    $(".widget-title").addClass("twill")
  }

  // 图片懒加载
  $(".lazyload").lazyload({threshold:200});

  // 图片弹出灯箱
  $("[href$='.jpg'],[href$='.JPG'],[href$='.png'],[href$='.gif']").fancybox();

  // 地图灯箱
  $(".gmap").fancybox({
    fitToView:false,width:'90%',height:'90%',
    autoSize:false,closeClick:false,
    openEffect:'none',closeEffect:'none'
  });

});

// 简繁转换
var defaultEncoding=2;
var translateDelay=0;
var cookieDomain="https://www.lxooo.com";
var msgToTraditionalChinese="繁體";
var msgToSimplifiedChinese="简体";
var translateButtonId="translateLink";
var currentEncoding=defaultEncoding;
var targetEncodingCookie="targetEncoding"+cookieDomain.replace(/\./g,"");
var targetEncoding=(getCookie(targetEncodingCookie)==null?defaultEncoding:getCookie(targetEncodingCookie));
var translateButtonObject;
function translateText(txt){
  if(txt==""||txt==null)return"";
  if(currentEncoding==1&&targetEncoding==2)return Simplized(txt);
  else if(currentEncoding==2&&targetEncoding==1)return Traditionalized(txt);
  else return txt
}
function translateBody(fobj){
  if(typeof(fobj)=="object")var objs=fobj.childNodes;else var objs=document.body.childNodes;
  for(var i=0;i<objs.length;i++){
    var obj=objs.item(i);
    if("||BR|HR|TEXTAREA|".indexOf("|"+obj.tagName+"|")>0||obj==translateButtonObject)continue;
    if(obj.title!=""&&obj.title!=null)obj.title=translateText(obj.title);
    if(obj.alt!=""&&obj.alt!=null)obj.alt=translateText(obj.alt);
    if(obj.tagName=="INPUT"&&obj.value!=""&&obj.type!="text"&&obj.type!="hidden")obj.value=translateText(obj.value);
    if(obj.nodeType==3)obj.data=translateText(obj.data);
    else translateBody(obj)
  }
}
function translatePage(){
  if(targetEncoding==1){currentEncoding=1;targetEncoding=2;translateButtonObject.innerHTML=msgToTraditionalChinese;setCookie(targetEncodingCookie,targetEncoding,7);translateBody()}
  else if(targetEncoding==2){currentEncoding=1;targetEncoding=1;translateButtonObject.innerHTML=msgToSimplifiedChinese;setCookie(targetEncodingCookie,targetEncoding,7);translateBody()}
}
function setCookie(name,value,days){
  if(days){var date=new Date();date.setTime(date.getTime()+(days*24*60*60*1000));var expires="; expires="+date.toGMTString()}else var expires="";
  document.cookie=name+"="+value+expires+"; path=/"
}
function getCookie(name){
  var nameEQ=name+"=";var ca=document.cookie.split(';');
  for(var i=0;i<ca.length;i++){var c=ca[i];while(c.charAt(0)==' ')c=c.substring(1,c.length);if(c.indexOf(nameEQ)==0)return c.substring(nameEQ.length,c.length)}
  return null
}
function translateInitilization(){
  translateButtonObject=document.getElementById(translateButtonId);
  if(translateButtonObject){
    with(translateButtonObject){
      if(typeof(document.all)!="object"){href="javascript:translatePage();"}else{href="#";onclick=new Function("translatePage(); return false;")}
    }
    if(currentEncoding!=targetEncoding){
      setTimeout("translateBody()",translateDelay);
      if(targetEncoding==1)translateButtonObject.innerHTML=msgToSimplifiedChinese;
      else translateButtonObject.innerHTML=msgToTraditionalChinese
    }
  }
}
var defaultEncoding=0;var translateDelay=0;var cookieDomain='https://www.lxooo.com';
var msgToTraditionalChinese='繁體';var msgToSimplifiedChinese='简体';var translateButtonId='translateLink';
translateInitilization();
