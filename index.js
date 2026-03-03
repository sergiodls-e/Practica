const baseURL = () => {
    let arrValue = [];
    let parametro = document.getElementById("pokemon").value.toLowerCase(); // Pasamos a minúsculas por seguridad
    let url = "https://pokeapi.co/api/v2/pokemon/" + parametro;

    fetch(url, { method: "GET" })
        .then((response) => response.json())
        .then((myJson) => {
            console.log(myJson);
            
            // Mostrar la tabla [cite: 145]
            let element = document.getElementById("poke-table");
            element.style.display = "block";

            // Manejo de imagen [cite: 146, 173]
            if (myJson.sprites.front_default !== null) {
                document.getElementById("image").src = myJson.sprites.front_default;
            } else {
                document.getElementById("image").src = "imagen.jpeg";
            }

            // Guardar valores en el arreglo [cite: 175-178]
            arrValue.push(myJson.name);
            arrValue.push(myJson.id);
            arrValue.push(myJson.base_experience);
            arrValue.push(myJson.height);

            // Llenar los campos de la tabla dinámicamente [cite: 179-180]
            for (let index in arrValue) {
                document.getElementById("parameterValue" + index).innerHTML = arrValue[index];
            }
        })
        .catch((error) => {
            console.error("Error al buscar:", error);
            // Si hay error (ej. pokemon no existe), ocultamos la tabla [cite: 192]
            let element = document.getElementById("poke-table");
            element.style.display = "none";
            alert("No se encontró el Pokémon. Intenta con otro nombre o ID.");
        });
};