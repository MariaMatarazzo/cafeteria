import Swal
 from "sweetalert2"; 

export default function useAlert() {
    function confirmAlert() {
        Swal.fire({
            title: "Good job!",
            text: "You clicked the button!",
            icon: "success"
        });

    }

    function doubleAlert(){
          Swal.fire({
            title: "Segunda Alerta!",
            text: "Texto 2",
            icon: "question"
        }).then((result) => {
            Swal.fire({
                position: "top-end",
                toast:true,
                icon: 'success',
                title: 'Produto Adicionado',
                showConfirmButton: false,
                timer:3000,
                timerProgressBar:true,

            });
        });

    }
    return { confirmAlert,doubleAlert };
}