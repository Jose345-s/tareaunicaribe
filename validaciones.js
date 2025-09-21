function validarFormulario() {
    
  let nombre = document.getElementById("nombre").value;
  if (nombre == null || nombre.trim().length == 0) {
    alert("El nombre es obligatorio.");
    return false;
  }

  let email = document.getElementById("email").value;
  let expresionEmail = /\w+@\w+\.\w+/;
  if (!expresionEmail.test(email)) {
    alert("Ingrese un correo electrónico válido.");
    return false;
  }

  let contrasena = document.getElementById("contrasena").value;
  if (contrasena.trim().length < 6) {
    alert("La contraseña debe tener al menos 6 caracteres.");
    return false;
  }

  let generos = document.getElementsByName("genero");
  let seleccionado = false;
  for (let i = 0; i < generos.length; i++) {
    if (generos[i].checked) {
      seleccionado = true;
      break;
    }
  }
  if (!seleccionado) {
    alert("Debe seleccionar un género.");
    return false;
  }

  let terminos = document.getElementById("terminos");
  if (!terminos.checked) {
    alert("Debe aceptar los términos y condiciones.");
    return false;
  }

  alert("Formulario enviado correctamente");
  return true;
}
