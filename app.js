// Importar la conexión a la base de datos
const sequelize = require("./config/database");

// Importar los modelos
const Usuario = require("./models/Usuario");
const Publicacion = require("./models/Publicacion");


// ================================
// Definir relaciones entre modelos
// ================================

// Un usuario puede tener muchas publicaciones
Usuario.hasMany(Publicacion);

// Cada publicación pertenece a un usuario
Publicacion.belongsTo(Usuario);


// ================================
// Función principal
// ================================

async function main() {
  try {

    // Sincronizar base de datos
    await sequelize.sync({ force: true });
    console.log("Base de datos sincronizada correctamente");


    // ================================
    // Crear un usuario
    // ================================

    const nuevoUsuario = await Usuario.create({
      nombre: "Carlos",
      email: "carlos@example.com"
    });

    console.log("Usuario creado:", nuevoUsuario.nombre);


    // ================================
    // Crear publicación asociada
    // ================================

    await nuevoUsuario.createPublicacion({
      titulo: "Mi primera publicación",
      contenido: "Este es el contenido de mi post, creado con Sequelize."
    });

    console.log("Publicación creada correctamente");


    // ================================
    // Consultar usuario con publicaciones
    // ================================

    const usuarioConPublicaciones = await Usuario.findByPk(
      nuevoUsuario.id,
      {
        include: Publicacion
      }
    );

    console.log("\nUsuario con publicaciones:");
    console.log(JSON.stringify(usuarioConPublicaciones, null, 2));

  } catch (error) {
    console.error("Error en la aplicación:", error);
  }
}


// Ejecutar función
main();