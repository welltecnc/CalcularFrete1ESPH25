import { useState } from "react"

const CalcularFrete = () => {
// HOOK- useState - Manipula o estado da variavel
const [distancia,setDistancia]= useState("");
const [tipoTransporte,setTipoTransporte]= useState("bicicleta"); 
const [valorFrete, setValorFrete]= useState(null); 
const [loading,setLoading]= useState(false); 
const [error,setError]= useState(null);



  return (
    <div>
        <div>
            <h1>Calcular Frete</h1>
            <form>
                <div>
                    <label>Distância (Km):</label>
                    <input
                        type="number"
                    />
                </div>

                 <div>
                    <label>Tipo Transporte:</label>
                    <select id="transporte">
                        <option value="bicicleta">Bicicleta</option>
                        <option value="moto">Moto</option>
                        <option value="drone">Drone</option>
                    </select>
                </div>
                <button>Calcular</button>
            </form>
            <div>
                <h2>Valor do Frete: R$ </h2>
            </div>
        </div>
    </div>
  )
}

export default CalcularFrete