// hero-section owl carousel
var owl = $('.hero-section');
owl.owlCarousel({
    items:1,
    loop:true,
    margin:0,
    autoplay:true,
    autoplayTimeout:6000,
    autoplayHoverPause:true
});
$('.play').on('click',function(){
    owl.trigger('play.owl.autoplay',[6000])
})
$('.stop').on('click',function(){
    owl.trigger('stop.owl.autoplay')
})




