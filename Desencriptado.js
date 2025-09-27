
const CryptoJS = require('crypto-js'); // Para la desencriptación
const fs = require('fs');             


const archivoEntrada = 'encriptado.json'; // Aqui va nuestro archivo que queremos desencriptar
const archivoSalida = 'output.json';


try {
  //Leera nuestros mensajes encriptados
  console.log(`Leyendo el archivo: ${archivoEntrada}...`);
  const dataEncriptada = JSON.parse(fs.readFileSync(archivoEntrada, 'utf-8'));

  // Desencriptar cada mensaje
  console.log('Iniciando proceso de desencriptación...');
  const dataDesencriptada = dataEncriptada.map(item => {
    // Usamos AES.decrypt con el mensaje y la clave
    const bytes = CryptoJS.AES.decrypt(item.en_message, item.key);
    
    // Convertimos el resultado a un formato de texto legible (UTF-8)
    const mensajeOriginal = bytes.toString(CryptoJS.enc.Utf8);
    
    // Sera el nuevo mensaje desencriptado
    return {
      mensaje_desencriptado: mensajeOriginal
    };
  });

 
  fs.writeFileSync(archivoSalida, JSON.stringify(dataDesencriptada, null, 2));
  
  console.log(`\n ¡Proceso completado!`);
  console.log(`Los datos desencriptados se han guardado en: ${archivoSalida}`);

} catch (error) {
  // Manejo de posibles errores por si no existe nuestro archivo o no lo podemos leer
  console.error('❌ ¡Ha ocurrido un error!', error.message);
}