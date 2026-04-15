$(document).ready(function () {

  $("#btn-añadir").click(function () {

    var titulo = $("#titulo").val();
    var cuerpo = $("#cuerpo").val();

    if (titulo == "") {
      alert("Escribe un título para la tarea");
      return;
    }

    var tarea = $("<li>").addClass("tarea");
    tarea.html(
      "<strong>" + titulo + "</strong><br>" + cuerpo +
      "<br><br>" +
      "<button class='btn-completar'>Completar</button> " +
      "<button class='btn-borrar'>Borrar</button>"
    );

    $("#lista-tareas").prepend(tarea);


    $("#titulo").val("");
    $("#cuerpo").val("");
  });


  $("#lista-tareas").on("click", ".btn-completar", function () {

    var tarea = $(this).closest("li");

    if (tarea.hasClass("completada")) {
      tarea.removeClass("completada");
      $(this).text("Completar");
    } else {
      tarea.addClass("completada");
      $(this).text("Deshacer");
    }
  });


  $("#lista-tareas").on("click", ".btn-borrar", function () {
    $(this).closest("li").remove();
  });

});
