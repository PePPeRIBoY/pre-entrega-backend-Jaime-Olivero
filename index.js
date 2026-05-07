/* URL de la API de Fake */
const URL_API = "https://fakestoreapi.com";

const argumentos = process.argv.slice(2);

async function testMetodos() {
    const [metodo, ruta, ...datos] = argumentos;

    try {

        /* Aqui consultamos todos los productos */
        if (metodo === "GET" && ruta === "products") {
            const respuesta = await fetch(`${URL_API}/products`);
            const productos = await respuesta.json();

            console.log(productos);
            return;
        }

        /* Consultamos por ID del producto */
        if (metodo === "GET" && ruta?.startsWith("products/")) {
            const id = ruta.split("/")[1];

            const respuesta = await fetch(`${URL_API}/products/${id}`);
            const producto = await respuesta.json();

            console.log(producto);
            return;
        }

        /* Agregamos un nuevo producto */
        if (metodo === "POST" && ruta === "products") {
            const [title, price, category] = datos;

            const respuesta = await fetch(`${URL_API}/products`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title,
                    price: Number(price),
                    category
                })
            });

            const producto = await respuesta.json();

            console.log(producto);
            return;
        }

        /* Eliminamos el producto */
        if (metodo === "DELETE" && ruta?.startsWith("products/")) {
            const id = ruta.split("/")[1];

            const respuesta = await fetch(`${URL_API}/products/${id}`, {
                method: "DELETE"
            });

            const producto = await respuesta.json();

            console.log(producto);
            return;
        }

        console.log("Comando incorrecto");

    } catch (error) {
        console.log("Error en la solicitud:", error.message);
    }
}

testMetodos();