(function($) {

    /*------------------------------------------------------
    /* 1. Check user agent
    /* ---------------------------------------------------*/
    var mobileAgents = {
        Android: function() {
            return navigator.userAgent.match(/Android/i);
        },
        BlackBerry: function() {
            return navigator.userAgent.match(/BlackBerry/i);
        },
        iOS: function() {
            return navigator.userAgent.match(/iPhone|iPad|iPod/i);
        },
        Opera: function() {
            return navigator.userAgent.match(/Opera Mini/i);
        },
        Windows: function() {
            return navigator.userAgent.match(/IEMobile/i);
        },
        any: function() {
            return (mobileAgents.Android() || mobileAgents.BlackBerry() || mobileAgents.iOS() || mobileAgents.Opera() || mobileAgents.Windows());
        }
    };


    /*------------------------------------------------------
    /* Enable search
    /* @see : https://github.com/jamalneufeld/ghostHunter
    /* ---------------------------------------------------*/

    /* Close result */
    $("#search-close").click(function(){
        $("#display-search").slideUp();
    });
    $(document).on('change', '#search-input', function(){
        if( !$(this).val() ) {
            $("#display-search").slideUp();
        }
    });

    $("#search-results").bind('DOMNodeInserted', function(e) {
        if( $(e.target).text() ) {
            $("#display-search").slideDown();
        }
    });


    /*------------------------------------------------------
    /* 3. Masonry
    /* ---------------------------------------------------*/
    var $grid = $('#homepage .blog-post').masonry({
        itemSelector: '.post-outer',
        isAnimated: true,
        gutterWidth: 0,
        columnWidth: 0,
    });

    $grid.imagesLoaded().progress( function() {
        $grid.masonry('layout');
    });


    /*------------------------------------------------------
    /* 4. Mobile Navigation
    /* ---------------------------------------------------*/
    $(".header").append("<span class='button'>&nbsp;</span>");

    $('.header .button').on('click', function() {
        $(".sidebar-outer").slideToggle("fast");
    });


    /*------------------------------------------------------
    /* 5. M.Chan Hack
    /* ---------------------------------------------------*/
    var hs = $('.sidebar-wrapper').height(),
        hc = $('.content').height();
    if(hs > hc) {
      $('.content').height(hs);
    }

}(jQuery));