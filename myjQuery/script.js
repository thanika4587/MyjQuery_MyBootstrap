$(document).ready(function() {

    $('#hoverText').on({
        mouseenter: function() {
            $(this).css('background-color', "lightgray");
        },
        mouseleave: function() {
            $(this).css('background-color', "lightblue");
        },
        click: function() {
            $(this).css('background-color', "yellow");
        }
    });

    $('#btnHide').click(function() {
        $('#showHideText').hide(1000);
    });
    $('#btnShow').click(function() {
        $('#showHideText').show(1000);
    });
    $('#btnToggle').click(function() {
        $('#showHideText').toggle(1000);
    });

    $('#btnFadeIn').click(function() {
        $("#fade1").fadeIn();
        $("#fade2").fadeIn("slow");
        $("#fade3").fadeIn(2000);
    });
    $('#btnFadeOut').click(function() {
        $("#fade1").fadeOut();
        $("#fade2").fadeOut("slow");
        $("#fade3").fadeOut(2000);
    });
    $('#btnFadeToggle').click(function() {
        $("#fade1").fadeToggle();
        $("#fade2").fadeToggle("slow");
        $("#fade3").fadeToggle(2000);
    });
    $('#btnFadeTo').click(function() {
        $("#fade1").fadeTo("slow", 0.15);
        $("#fade2").fadeTo("slow", 0.4);
        $("#fade3").fadeTo("slow", 0.7);
    });

    $('#btnAnimate').click(function() {
        $('#animBox').animate({
            left: '250px',
            width: '150px',
            height: '150px'
        });
    });
    $('#btnQueue').click(function() {
        $('#animBox').animate({ left: '250px' }, 'slow');
        $('#animBox').animate({ width: '150px' }, 'slow');
        $('#animBox').animate({ height: '150px' }, 'slow');
    });
    $('#btnStop').click(function() {
        $('#animBox').stop();
    });
    $('#btnReset').click(function() {
        $('#animBox').stop().css({ left: 0, width: '80px', height: '80px' });
    });

    $('#btnSlideUp').click(function() {
        $('#slidePanel').slideUp('slow');
    });
    $('#btnSlideDown').click(function() {
        $('#slidePanel').slideDown('slow');
    });
    $('#btnSlideToggle').click(function() {
        $('#slidePanel').slideToggle('slow');
    });

    $('#btnAddClass').click(function() {
        $('#target').addClass('highlight');
    });
    $('#btnToggleClass').click(function() {
        $('#target').toggleClass('highlight');
    });
    $('#btnText').click(function() {
        $('#target').text('เปลี่ยนด้วย .text()');
    });
    $('#btnHtml').click(function() {
        $('#target').html('เปลี่ยนด้วย <b>.html()</b>');
    });
    $('#btnVal').click(function() {
        $('#output').text('ค่าในช่อง: ' + $('#inputBox').val());
    });
    $('#btnAppend').click(function() {
        var n = $('#list li').length + 1;
        $('#list').append('<li>รายการ ' + n + '</li>');
    });
    $('#btnRemove').click(function() {
        $('#list li:last').remove();
    });

    $('#target').css('color', 'darkblue').fadeOut(500).fadeIn(500);

});