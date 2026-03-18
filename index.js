 $('#sort').sortable();

//$(function(){
//      $('#accordion').accordion()
// });

$(function(){
    $('accordion').accordion({
        collapsible:true
    });
});

 $('#tabs').tabs();

 $(function(){
    $('tabs').tabs({
        collapsible:true
    });
 });

 $(function(){
    $('#resizableBox').resizable();
 })
 

$(function(){
    $('#draggable').draggable();
    $('#droppable').droppable({
        drop:function(){
            $(this).html("Dropped");
            $(this).css("background-color","red");
        }
    });
});

$(function(){
    $('#datepicker').datepicker();
});